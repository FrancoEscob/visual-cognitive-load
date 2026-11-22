#!/usr/bin/env node
// Unified Independent Round 2 Evaluator (DashboardM · Negocio)
// Runs Chrome CDP multi-viewport cognitive-probe + screenshots + unified E2E + Skill self-authored E2E audit.

import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { spawn, spawnSync } from "node:child_process";
import { pathToFileURL } from "node:url";

const benchDir = path.resolve("bench/round2");
const runsMeta = JSON.parse(fs.readFileSync(path.join(benchDir, "runs.json"), "utf8"));
const probeSource = fs.readFileSync(
  "C:\\Users\\Franco\\Projects\\skills\\visual-cognitive-load\\scripts\\cognitive-probe.js",
  "utf8"
);
const shotsDir = path.join(benchDir, "screenshots");
fs.mkdirSync(shotsDir, { recursive: true });

function findBrowser() {
  const candidates = [
    `${process.env.ProgramFiles}\\Google\\Chrome\\Application\\chrome.exe`,
    `${process.env["ProgramFiles(x86)"]}\\Google\\Chrome\\Application\\chrome.exe`,
    `${process.env.LOCALAPPDATA}\\Google\\Chrome\\Application\\chrome.exe`,
    `${process.env.ProgramFiles}\\Microsoft\\Edge\\Application\\msedge.exe`,
  ];
  return candidates.find((p) => p && fs.existsSync(p));
}

const browserPath = findBrowser();
if (!browserPath) {
  console.error("Chrome/Edge not found.");
  process.exit(1);
}

const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), "r2-eval-"));
const port = 9520 + Math.floor(Math.random() * 350);
const child = spawn(
  browserPath,
  [
    "--headless=new",
    "--disable-gpu",
    "--no-sandbox",
    "--no-first-run",
    "--no-default-browser-check",
    `--remote-debugging-port=${port}`,
    `--user-data-dir=${userDataDir}`,
    "about:blank",
  ],
  { stdio: ["ignore", "pipe", "pipe"] }
);

async function waitForWsUrl(timeoutMs = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json/list`);
      if (res.ok) {
        const list = await res.json();
        const page = list.find((t) => t.type === "page" && t.webSocketDebuggerUrl);
        if (page) return page.webSocketDebuggerUrl;
      }
    } catch {}
    await new Promise((r) => setTimeout(r, 150));
  }
  throw new Error("Timed out waiting for Chrome CDP");
}

function connectCdp(wsUrl) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(wsUrl);
    let seq = 0;
    const pending = new Map();
    const eventHandlers = new Map();
    ws.addEventListener("open", () => {
      resolve({
        send(method, params = {}) {
          const id = ++seq;
          return new Promise((res, rej) => {
            pending.set(id, { res, rej });
            ws.send(JSON.stringify({ id, method, params }));
          });
        },
        on(event, fn) {
          if (!eventHandlers.has(event)) eventHandlers.set(event, new Set());
          eventHandlers.get(event).add(fn);
          return () => eventHandlers.get(event)?.delete(fn);
        },
        once(event, timeoutMs = 12000) {
          return new Promise((res, rej) => {
            const t = setTimeout(() => { off(); rej(new Error(`Timeout waiting for ${event}`)); }, timeoutMs);
            const off = this.on(event, (params) => { clearTimeout(t); off(); res(params); });
          });
        },
        close() { ws.close(); },
      });
    });
    ws.addEventListener("error", reject);
    ws.addEventListener("message", (ev) => {
      const msg = JSON.parse(String(ev.data));
      if (msg.id && pending.has(msg.id)) {
        const { res, rej } = pending.get(msg.id);
        pending.delete(msg.id);
        if (msg.error) rej(new Error(msg.error.message));
        else res(msg.result);
      } else if (msg.method && eventHandlers.has(msg.method)) {
        for (const fn of [...eventHandlers.get(msg.method)]) fn(msg.params);
      }
    });
  });
}

const UNIFIED_E2E = `
(async function runR2E2E() {
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const norm = (el) => ((el?.textContent || "") + " " + (el?.getAttribute?.("aria-label") || "")).replace(/\\s+/g, " ").trim();
  const visible = (el) => {
    if (!el) return false;
    const cs = getComputedStyle(el);
    if (cs.display === "none" || cs.visibility === "hidden" || parseFloat(cs.opacity) < 0.05) return false;
    const r = el.getBoundingClientRect();
    return r.width > 1 && r.height > 1;
  };
  const results = {};

  // 1. Period switch (Nov -> Oct 2026 -> back to Nov)
  try {
    const hasNov = /84[.,\\s]?600/.test(document.body.innerText);
    const octBtn = [...document.querySelectorAll("button, [role='tab'], [role='radio'], option")].find((el) =>
      /oct\\s*2026|mes pasado|octubre/i.test(norm(el)) && (el.tagName === "OPTION" || visible(el))
    );
    let switchedOct = false;
    let backNov = false;
    if (octBtn) {
      if (octBtn.tagName === "OPTION") {
        const sel = octBtn.closest("select");
        sel.value = octBtn.value;
        sel.dispatchEvent(new Event("change", { bubbles: true }));
      } else {
        octBtn.click();
      }
      await sleep(200);
      switchedOct = /142[.,\\s]?800/.test(document.body.innerText);
      const novBtn = [...document.querySelectorAll("button, [role='tab'], [role='radio'], option")].find((el) =>
        /1[–-]18\\s*nov|este mes/i.test(norm(el)) && (el.tagName === "OPTION" || visible(el))
      );
      if (novBtn) {
        if (novBtn.tagName === "OPTION") {
          const sel = novBtn.closest("select");
          sel.value = novBtn.value;
          sel.dispatchEvent(new Event("change", { bubbles: true }));
        } else {
          novBtn.click();
        }
        await sleep(200);
        backNov = /84[.,\\s]?600/.test(document.body.innerText);
      }
    }
    results.periodSwitch = {
      pass: hasNov && switchedOct && backNov,
      detail: \`hasNov=\${hasNov}, switchedOct(142.800)=\${switchedOct}, backNov=\${backNov}\`
    };
  } catch (e) {
    results.periodSwitch = { pass: false, detail: String(e) };
  }

  // 2. Deviation drawer + silence action + Escape
  try {
    const devBtn = [...document.querySelectorAll("button, a")].filter(visible).find((el) =>
      /(abrir detalle|ver desv|revisar.*vsl|cpa.*vsl|desvío|inspeccionar)/i.test(norm(el))
    );
    let opened = false;
    let silenced = false;
    if (devBtn) {
      devBtn.click();
      await sleep(220);
      const dialog = [...document.querySelectorAll("dialog[open], [role='dialog'], aside, .drawer, [data-drawer]")].find(visible);
      const silBtn = [...document.querySelectorAll("button")].filter(visible).find((b) => /silenciar.*7|silenciar 7|7\\s*d/i.test(norm(b)));
      opened = Boolean(dialog || silBtn);
      if (silBtn) {
        const before = document.body.innerText;
        silBtn.click();
        await sleep(200);
        const after = document.body.innerText;
        silenced = after !== before || /silenciad|reactivar/i.test(after);
      }
      document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
      window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
      await sleep(160);
      // Close button fallback if dialog stays open
      const closeBtn = [...document.querySelectorAll("dialog[open] button, [role='dialog'] button")].filter(visible).find((b) => /cerrar|close|×|✕/i.test(norm(b)));
      if (closeBtn) { closeBtn.click(); await sleep(120); }
    }
    results.deviationSilence = { pass: opened && silenced, detail: \`opened=\${opened}, silenced=\${silenced}\` };
  } catch (e) {
    results.deviationSilence = { pass: false, detail: String(e) };
  }

  // 3. Operational queues (Citas sin marcar or Cobros sin cargar live update)
  try {
    const queueBtn = [...document.querySelectorAll("button, a")].filter(visible).find((el) =>
      /(cola de citas|citas sin marcar|23 citas|marcar citas|cobros sin cargar|cobros pendientes|7 ventas)/i.test(norm(el))
    );
    let opened = false;
    let mutated = false;
    if (queueBtn) {
      queueBtn.click();
      await sleep(220);
      const actBtn = [...document.querySelectorAll("button")].filter(visible).find((b) =>
        /(asistió|no-show|cerrada|registrar cobro|marcar cobrad|cobrar|confirmar cobro)/i.test(norm(b))
      );
      opened = Boolean(actBtn || document.querySelector("dialog[open], [role='dialog']"));
      if (actBtn) {
        const before = document.body.innerText;
        actBtn.click();
        await sleep(200);
        mutated = document.body.innerText !== before;
      }
      document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
      await sleep(120);
      const closeBtn = [...document.querySelectorAll("dialog[open] button, [role='dialog'] button")].filter(visible).find((b) => /cerrar|close|×|✕/i.test(norm(b)));
      if (closeBtn) { closeBtn.click(); await sleep(120); }
    }
    results.liveQueues = { pass: opened && mutated, detail: \`opened=\${opened}, mutated=\${mutated}\` };
  } catch (e) {
    results.liveQueues = { pass: false, detail: String(e) };
  }

  // 4. Frente al plan (16 controles) disclosure/table
  try {
    const planBtn = [...document.querySelectorAll("summary, button")].filter(visible).find((el) =>
      /(16\\s*(números|controles)|frente al plan|ver los 16|tabla.*plan|salud.*plan|9 de 16|9\\/16)/i.test(norm(el))
    );
    let ok = false;
    if (planBtn) {
      planBtn.click();
      await sleep(200);
    }
    const rows = document.querySelectorAll("table tbody tr").length;
    const hasControlsText = /línea roja|en objetivo|rojo si/i.test(document.body.innerText);
    ok = rows >= 6 || hasControlsText;
    results.planControls = { pass: ok, detail: \`triggerFound=\${Boolean(planBtn)}, tableRows=\${rows}, hasControlsText=\${hasControlsText}\` };
  } catch (e) {
    results.planControls = { pass: false, detail: String(e) };
  }

  // 5. Evolución series switcher (Facturación -> Inversión / Ventas / Agendas)
  try {
    const evoSec = [...document.querySelectorAll("section, article, div")].find((s) => /evolución/i.test((s.querySelector("h2,h3")?.textContent || "")));
    const scope = evoSec || document;
    const btns = [...scope.querySelectorAll("button, [role='tab']")].filter((el) =>
      visible(el) && /^(facturación|inversión|ventas|agendas)$/i.test((el.textContent || "").trim())
    );
    let changed = false;
    if (btns.length >= 2) {
      const svgBefore = scope.querySelector("svg")?.innerHTML || scope.innerText;
      btns[1].click();
      await sleep(180);
      const svgAfter = scope.querySelector("svg")?.innerHTML || scope.innerText;
      changed = svgAfter !== svgBefore;
    }
    results.evolutionSwitch = { pass: btns.length >= 2 && changed, detail: \`seriesButtons=\${btns.length}, svgMutated=\${changed}\` };
  } catch (e) {
    results.evolutionSwitch = { pass: false, detail: String(e) };
  }

  // 6. Data honesty check (Tech missing = "—" or "sin cargar", never "€0" for Tech)
  try {
    const txt = document.body.innerText;
    const hasSinCargar = /sin cargar|falta.*tech|sin dato/i.test(txt);
    const hasParcial = /parcial/i.test(txt);
    results.dataHonesty = { pass: hasSinCargar && hasParcial, detail: \`hasSinCargar=\${hasSinCargar}, hasParcial=\${hasParcial}\` };
  } catch (e) {
    results.dataHonesty = { pass: false, detail: String(e) };
  }

  return results;
})()
`;

const allResults = [];

try {
  const wsUrl = await waitForWsUrl();
  const cdp = await connectCdp(wsUrl);
  await cdp.send("Page.enable");
  await cdp.send("Runtime.enable");
  await cdp.send("Console.enable").catch(() => {});

  for (const run of runsMeta.runs) {
    const dir = path.join(benchDir, run.slug);
    const htmlPath = path.join(dir, "index.html");
    const contractPath = path.join(dir, "screen-contract.md");
    const selfE2ePath = path.join(dir, "e2e.mjs");

    if (!fs.existsSync(htmlPath)) {
      console.log(`MISSING: ${run.slug}`);
      allResults.push({ ...run, missing: true });
      continue;
    }

    const fileStats = fs.statSync(htmlPath);
    const htmlSrc = fs.readFileSync(htmlPath, "utf8");
    const lines = htmlSrc.split(/\r?\n/).length;
    const url = pathToFileURL(htmlPath).href;

    const jsErrors = [];
    const offExc = cdp.on("Runtime.exceptionThrown", (p) => jsErrors.push(p.exceptionDetails?.text || "Runtime exception"));
    const offCon = cdp.on("Runtime.consoleAPICalled", (p) => {
      if (p.type === "error") jsErrors.push(p.args?.map((a) => a.value || a.description).join(" ") || "console.error");
    });

    const probeByWidth = {};
    for (const width of [390, 1440, 2560]) {
      const height = width <= 520 ? 844 : width >= 2000 ? 1440 : 900;
      await cdp.send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile: width <= 520 });
      const loaded = cdp.once("Page.loadEventFired", 15000);
      await cdp.send("Page.navigate", { url });
      await loaded;
      await new Promise((r) => setTimeout(r, 380));

      if (width === 1440 || width === 390) {
        const cleanShot = await cdp.send("Page.captureScreenshot", { format: "png" });
        fs.writeFileSync(path.join(shotsDir, `${run.slug}-${width}px-clean.png`), Buffer.from(cleanShot.data, "base64"));
      }
      if (width === 1440) {
        const fullShot = await cdp.send("Page.captureScreenshot", { format: "png", captureBeyondViewport: true });
        fs.writeFileSync(path.join(shotsDir, `${run.slug}-1440px-full.png`), Buffer.from(fullShot.data, "base64"));
      }

      const geomRes = await cdp.send("Runtime.evaluate", {
        expression: `({ scrollWidth: document.documentElement.scrollWidth, innerWidth: window.innerWidth, scrollHeight: document.documentElement.scrollHeight })`,
        returnByValue: true,
      });

      const drawOverlay = width === 1440;
      const evalRes = await cdp.send("Runtime.evaluate", {
        expression: `${probeSource}\n;window.__cognitiveProbe({ draw: ${drawOverlay} });`,
        returnByValue: true,
      });
      probeByWidth[width] = {
        ...(evalRes.result?.value || { error: evalRes.exceptionDetails?.text }),
        geometry: geomRes.result?.value || null,
      };

      if (drawOverlay) {
        await new Promise((r) => setTimeout(r, 120));
        const overlayShot = await cdp.send("Page.captureScreenshot", { format: "png" });
        fs.writeFileSync(path.join(shotsDir, `${run.slug}-1440px-overlay.png`), Buffer.from(overlayShot.data, "base64"));
      }
    }

    // Unified E2E at 1440px
    await cdp.send("Emulation.setDeviceMetricsOverride", { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
    const loadedE2E = cdp.once("Page.loadEventFired", 15000);
    await cdp.send("Page.navigate", { url });
    await loadedE2E;
    await new Promise((r) => setTimeout(r, 300));

    const e2eRes = await cdp.send("Runtime.evaluate", { expression: UNIFIED_E2E, awaitPromise: true, returnByValue: true });
    const e2e = e2eRes.result?.value || {};
    e2e.zeroJsErrors = { pass: jsErrors.length === 0, detail: jsErrors.length ? jsErrors.join("; ") : "0 JS errors" };

    offExc();
    offCon();

    // Check self-authored contract & E2E (for Skill runs)
    const hasContract = fs.existsSync(contractPath);
    const contractLines = hasContract ? fs.readFileSync(contractPath, "utf8").split(/\r?\n/).length : 0;
    const hasSelfE2E = fs.existsSync(selfE2ePath);
    let selfE2eResult = null;
    if (hasSelfE2E) {
      const r = spawnSync("node", [selfE2ePath], { cwd: dir, encoding: "utf8", timeout: 45000 });
      selfE2eResult = {
        exitCode: r.status,
        pass: r.status === 0,
        stdoutTail: (r.stdout || "").trim().split(/\r?\n/).slice(-5).join(" | "),
        stderrTail: (r.stderr || "").trim().split(/\r?\n/).slice(-3).join(" | "),
      };
    }

    const totalBlocking = [390, 1440, 2560].reduce((a, w) => a + (probeByWidth[w]?.summary?.blocking || 0), 0);
    const totalShouldFix = [390, 1440, 2560].reduce((a, w) => a + (probeByWidth[w]?.summary?.shouldFix || 0), 0);
    const e2ePassed = Object.values(e2e).filter((x) => x?.pass).length;
    const e2eTotal = Object.keys(e2e).length;

    console.log(
      `${run.slug.padEnd(22)} | KB=${String(Math.round(fileStats.size / 1024)).padStart(3)} | blk=${String(totalBlocking).padStart(2)} | fix=${String(totalShouldFix).padStart(3)} | E2E=${e2ePassed}/${e2eTotal} | contract=${hasContract ? contractLines + "L" : "-"} | selfE2E=${selfE2eResult ? (selfE2eResult.pass ? "PASS" : "FAIL") : "-"}`
    );

    allResults.push({
      ...run,
      missing: false,
      bytes: fileStats.size,
      lines,
      totalBlocking,
      totalShouldFix,
      probe: probeByWidth,
      e2e,
      e2ePassed,
      e2eTotal,
      hasContract,
      contractLines,
      hasSelfE2E,
      selfE2eResult,
    });
  }

  cdp.close();
  fs.writeFileSync(path.join(benchDir, "eval-results.json"), JSON.stringify(allResults, null, 2));
  console.log(`\nSaved ${allResults.length} Round 2 evaluations to bench/round2/eval-results.json`);
} finally {
  try { child.kill(); } catch {}
  try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch {}
}
