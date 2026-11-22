import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { spawn } from "node:child_process";
import { pathToFileURL } from "node:url";

const evals = JSON.parse(fs.readFileSync("bench/round1/eval-results.json", "utf8"));
const sampleFinding = evals[0].probe[1440].findings[0];
console.log("Sample finding keys:", Object.keys(sampleFinding || {}), sampleFinding);

console.log("\n=== PROBE RULE BREAKDOWN BY ACTUAL KEY ===");
for (const e of evals) {
  const counts = {};
  for (const w of [390, 1440, 2560]) {
    for (const f of e.probe[w]?.findings || []) {
      const tag = f.trap || f.check || f.category || f.name || f.key || Object.values(f)[0];
      const k = `${f.severity}:${tag}`;
      counts[k] = (counts[k] || 0) + 1;
    }
  }
  const s = Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)
    .map(([k, v]) => `${k}=${v}`)
    .join(", ");
  console.log(`${e.slug.padEnd(20)} | ${s || "0 findings"}`);
}

// Check blind-fable52-high and blind-fable52-xhigh pricing toggle accurately
const browserPath = `${process.env.ProgramFiles}\\Google\\Chrome\\Application\\chrome.exe`;
const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), "r1-pt2-"));
const port = 9489;
const child = spawn(browserPath, [
  "--headless=new", "--disable-gpu", "--no-sandbox", "--no-first-run", "--no-default-browser-check",
  `--remote-debugging-port=${port}`, `--user-data-dir=${userDataDir}`, "about:blank"
], { stdio: "ignore" });

async function getWs() {
  for (let i = 0; i < 60; i++) {
    try {
      const r = await fetch(`http://127.0.0.1:${port}/json/list`);
      const list = await r.json();
      const p = list.find((t) => t.type === "page" && t.webSocketDebuggerUrl);
      if (p) return p.webSocketDebuggerUrl;
    } catch {}
    await new Promise((r) => setTimeout(r, 150));
  }
  throw new Error("CDP timeout");
}

function connect(wsUrl) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(wsUrl);
    let seq = 0;
    const pend = new Map();
    const evs = new Map();
    ws.addEventListener("open", () => resolve({
      send: (method, params = {}) => new Promise((res, rej) => { const id = ++seq; pend.set(id, { res, rej }); ws.send(JSON.stringify({ id, method, params })); }),
      once: (event) => new Promise((res) => { const set = evs.get(event) || new Set(); evs.set(event, set); const fn = (p) => { set.delete(fn); res(p); }; set.add(fn); }),
      close: () => ws.close(),
    }));
    ws.addEventListener("error", reject);
    ws.addEventListener("message", (ev) => {
      const m = JSON.parse(String(ev.data));
      if (m.id && pend.has(m.id)) { const { res, rej } = pend.get(m.id); pend.delete(m.id); m.error ? rej(new Error(m.error.message)) : res(m.result); }
      else if (m.method && evs.has(m.method)) { for (const fn of [...evs.get(m.method)]) fn(m.params); }
    });
  });
}

console.log("\n=== RECHECK FABLE BLIND PRICING TOGGLES ===");
try {
  const cdp = await connect(await getWs());
  await cdp.send("Page.enable");
  await cdp.send("Runtime.enable");
  await cdp.send("Emulation.setDeviceMetricsOverride", { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  for (const slug of ["blind-fable52-high", "blind-fable52-xhigh"]) {
    const url = pathToFileURL(path.resolve("bench/round1", slug, "index.html")).href;
    const loaded = cdp.once("Page.loadEventFired");
    await cdp.send("Page.navigate", { url });
    await loaded;
    await new Promise((r) => setTimeout(r, 250));
    const res = await cdp.send("Runtime.evaluate", {
      returnByValue: true,
      awaitPromise: true,
      expression: `(async () => {
        const els = [...document.querySelectorAll("button, input, label, [role='radio'], [role='switch'], [role='tab']")].filter(el => /annual|save 20/i.test((el.textContent||"")+" "+(el.getAttribute("aria-label")||"")));
        const before290 = /290/.test(document.body.innerText);
        const before232 = /232/.test(document.body.innerText);
        for (const el of els) {
          el.click();
          await new Promise(r => setTimeout(r, 150));
          if (/232/.test(document.body.innerText)) {
            return { pass: true, clicked: el.tagName + ":" + (el.textContent||"").trim().slice(0,30), before290, before232, after290: /290/.test(document.body.innerText), after232: true };
          }
        }
        return { pass: false, count: els.length, texts: els.map(e => e.tagName + ":" + (e.textContent||"").trim().slice(0,30)) };
      })()`
    });
    console.log(slug.padEnd(22), JSON.stringify(res.result?.value));
    if (res.result?.value?.pass) {
      const rec = evals.find((x) => x.slug === slug);
      rec.e2e.pricingToggle = { pass: true, detail: `Verified via ${res.result.value.clicked} (290->232)` };
      rec.e2ePassed = Object.values(rec.e2e).filter((x) => x?.pass).length;
    }
  }
  cdp.close();
  fs.writeFileSync("bench/round1/eval-results.json", JSON.stringify(evals, null, 2));
} finally {
  try { child.kill(); } catch {}
  try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch {}
}
