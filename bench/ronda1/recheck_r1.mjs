import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { spawn } from "node:child_process";
import { pathToFileURL } from "node:url";

const evals = JSON.parse(fs.readFileSync("bench/round1/eval-results.json", "utf8"));

console.log("=== EXACT PROBE RULE BREAKDOWN (390 + 1440 + 2560) ===");
for (const e of evals) {
  const counts = {};
  for (const w of [390, 1440, 2560]) {
    for (const f of e.probe[w]?.findings || []) {
      const code = f.code || f.rule || f.type || "unknown";
      const k = `${f.severity}:${code}`;
      counts[k] = (counts[k] || 0) + 1;
    }
  }
  const s = Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .map(([k, v]) => `${k}=${v}`)
    .join(", ");
  console.log(`${e.slug.padEnd(20)} | ${s || "CLEAN (0 findings)"}`);
}

// Re-verify pricingToggle specifically on the 4 Blind runs where initial generic heuristic missed
const recheckSlugs = ["blind-neon-high", "blind-neon-xhigh", "blind-fable52-high", "blind-fable52-xhigh"];
const browserPath = `${process.env.ProgramFiles}\\Google\\Chrome\\Application\\chrome.exe`;
const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), "r1-pt-"));
const port = 9485;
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

console.log("\n=== RE-VERIFY PRICING TOGGLE IN PRICING SECTION ===");
try {
  const cdp = await connect(await getWs());
  await cdp.send("Page.enable");
  await cdp.send("Runtime.enable");
  await cdp.send("Emulation.setDeviceMetricsOverride", { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  for (const slug of recheckSlugs) {
    const url = pathToFileURL(path.resolve("bench/round1", slug, "index.html")).href;
    const loaded = cdp.once("Page.loadEventFired");
    await cdp.send("Page.navigate", { url });
    await loaded;
    await new Promise((r) => setTimeout(r, 250));
    const res = await cdp.send("Runtime.evaluate", {
      returnByValue: true,
      awaitPromise: true,
      expression: `(async () => {
        const pricing = document.querySelector("#pricing, [id*='pricing' i], [aria-labelledby*='pricing' i]") || [...document.querySelectorAll("section")].find(s => /seed/i.test(s.innerText) && /scale/i.test(s.innerText));
        if (!pricing) return { pass: false, detail: "No pricing section" };
        const txtBefore = pricing.innerText;
        const btns = [...pricing.querySelectorAll("button, input[type='checkbox'], [role='switch'], [role='radio'], [role='tab']")].filter(el => /annual|month|billing|save 20|switch/i.test((el.textContent||"")+" "+(el.getAttribute("aria-label")||"")+" "+(el.id||"")+" "+(el.className||"")));
        let changed = false;
        let clicked = "";
        for (const b of btns) {
          b.click();
          await new Promise(r => setTimeout(r, 120));
          if (pricing.innerText !== txtBefore) {
            changed = true;
            clicked = b.tagName + ":" + (b.textContent||b.getAttribute("aria-label")||b.id).trim().slice(0,30);
            break;
          }
        }
        const txtAfter = pricing.innerText;
        return {
          pass: changed && (/232/.test(txtAfter) || /290/.test(txtAfter)),
          candidates: btns.length,
          clicked,
          before290: /290/.test(txtBefore), before232: /232/.test(txtBefore),
          after290: /290/.test(txtAfter), after232: /232/.test(txtAfter),
        };
      })()`
    });
    console.log(slug.padEnd(22), JSON.stringify(res.result?.value));
    if (res.result?.value?.pass) {
      const rec = evals.find((x) => x.slug === slug);
      rec.e2e.pricingToggle = { pass: true, detail: `Verified in #pricing via ${res.result.value.clicked} (290:${res.result.value.before290}->${res.result.value.after290}, 232:${res.result.value.before232}->${res.result.value.after232})` };
      rec.e2ePassed = Object.values(rec.e2e).filter((x) => x?.pass).length;
    }
  }
  cdp.close();
  fs.writeFileSync("bench/round1/eval-results.json", JSON.stringify(evals, null, 2));
  console.log("Updated eval-results.json with accurate pricingToggle verification.");
} finally {
  try { child.kill(); } catch {}
  try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch {}
}
