#!/usr/bin/env node
// Automated Round 1 Evaluator: Chrome CDP Multi-Viewport Cognitive Probe + Screenshots + E2E User-Story Suite
// Zero external dependencies (Node 22+ native WebSocket + local Chrome/Edge).

import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { spawn } from "node:child_process";
import { pathToFileURL } from "node:url";

const benchDir = path.resolve("bench/round1");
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

const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), "r1-eval-"));
const port = 9420 + Math.floor(Math.random() * 400);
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
            const t = setTimeout(() => {
              off();
              rej(new Error(`Timeout waiting for ${event}`));
            }, timeoutMs);
            const off = this.on(event, (params) => {
              clearTimeout(t);
              off();
              res(params);
            });
          });
        },
        close() {
          ws.close();
        },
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

const E2E_SCRIPT = `
(async function runE2E() {
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const textNorm = (el) => (el?.textContent || "").replace(/\\s+/g, " ").trim();
  const visible = (el) => {
    if (!el) return false;
    const cs = getComputedStyle(el);
    if (cs.display === "none" || cs.visibility === "hidden" || parseFloat(cs.opacity) < 0.05) return false;
    const r = el.getBoundingClientRect();
    return r.width > 1 && r.height > 1;
  };

  const results = {};

  // 1. Hero CTA -> scrolls/focuses form
  try {
    const ctas = [...document.querySelectorAll("a, button")].filter((el) => {
      if (!visible(el)) return false;
      const r = el.getBoundingClientRect();
      return r.top < window.innerHeight && /walkthrough|demo|book|start|request|get started/i.test(textNorm(el));
    });
    const cta = ctas[0];
    if (!cta) {
      results.heroCta = { pass: false, detail: "No primary walkthrough/demo CTA found above the fold" };
    } else {
      const yBefore = window.scrollY;
      cta.click();
      await sleep(350);
      const yAfter = window.scrollY;
      const activeInForm = Boolean(document.activeElement?.closest("form"));
      const formEl = document.querySelector("form");
      const formNear = formEl ? Math.abs(formEl.getBoundingClientRect().top) < window.innerHeight : false;
      results.heroCta = {
        pass: yAfter > yBefore + 100 || activeInForm || formNear,
        detail: \`Clicked "\${textNorm(cta).slice(0,30)}" -> scrollY \${Math.round(yBefore)}->\${Math.round(yAfter)}, activeInForm=\${activeInForm}\`
      };
    }
    window.scrollTo(0, 0);
  } catch (e) {
    results.heroCta = { pass: false, detail: String(e) };
  }

  // 2. Interactive Scenario Switcher (3 scenarios update live metrics)
  try {
    const scenBtns = [...document.querySelectorAll("button, [role='tab']")].filter((el) =>
      visible(el) && /(cac|churn|payroll|expansion|spike|scenario)/i.test(textNorm(el))
    );
    if (scenBtns.length < 2) {
      results.scenarios = { pass: false, detail: \`Found only \${scenBtns.length} scenario buttons\` };
    } else {
      const snap0 = document.body.innerText;
      scenBtns[1].click();
      await sleep(120);
      const snap1 = document.body.innerText;
      if (scenBtns[2]) {
        scenBtns[2].click();
        await sleep(120);
      }
      const snap2 = document.body.innerText;
      const changed = snap1 !== snap0 || snap2 !== snap1;
      results.scenarios = {
        pass: changed,
        detail: \`\${scenBtns.length} triggers found; DOM text mutated=\${changed}\`
      };
    }
  } catch (e) {
    results.scenarios = { pass: false, detail: String(e) };
  }

  // 3. Pricing Monthly / Annual Toggle updates prices
  try {
    const hasMonthlyPrices = /(290|690|1[,.]?490)/.test(document.body.innerText);
    const hasAnnualPrices = /(232|552|1[,.]?192)/.test(document.body.innerText);
    const toggle = [...document.querySelectorAll("button, input[type='checkbox'], [role='switch'], [role='tab'], label")]
      .filter(visible)
      .find((el) => /annual|yearly|monthly|save 20|billing/i.test(textNorm(el) + " " + (el.getAttribute("aria-label") || "")));
    if (!toggle) {
      results.pricingToggle = { pass: false, detail: "No Monthly/Annual toggle found" };
    } else {
      const before290 = /290/.test(document.body.innerText);
      const before232 = /232/.test(document.body.innerText);
      // Try clicking the inactive side if it's a 2-button toggle
      const altBtn = [...document.querySelectorAll("button, [role='tab']")]
        .filter(visible)
        .find((el) => (before290 ? /annual|year|save 20/i : /month/i).test(textNorm(el)));
      (altBtn || toggle).click();
      await sleep(150);
      const after290 = /290/.test(document.body.innerText);
      const after232 = /232/.test(document.body.innerText);
      const toggled = before290 !== after290 || before232 !== after232;
      results.pricingToggle = {
        pass: toggled,
        detail: \`Init(290=\${before290},232=\${before232}) -> After(290=\${after290},232=\${after232}); sawMonthly=\${hasMonthlyPrices}, sawAnnual=\${hasAnnualPrices}\`
      };
    }
  } catch (e) {
    results.pricingToggle = { pass: false, detail: String(e) };
  }

  // 4. Form Validation (empty submit -> inline errors; valid submit -> confirmation; preserves input)
  try {
    const form = document.querySelector("form");
    if (!form) {
      results.formFlow = { pass: false, detail: "No <form> element found" };
    } else {
      const submitBtn = form.querySelector("button[type='submit'], input[type='submit'], button:not([type='button'])") || form.querySelector("button");
      const nameInput = form.querySelector("input[type='text'], input[name*='name' i], input[id*='name' i]");
      const emailInput = form.querySelector("input[type='email'], input[name*='email' i], input[id*='email' i]");
      const arrSelect = form.querySelector("select");
      const arrRadios = form.querySelectorAll("input[type='radio']");

      // Step A: Submit with valid name + bad email to test error catching & input preservation
      if (nameInput) {
        nameInput.value = "Elena Vance";
        nameInput.dispatchEvent(new Event("input", { bubbles: true }));
        nameInput.dispatchEvent(new Event("blur", { bubbles: true }));
      }
      if (emailInput) {
        emailInput.value = "not-an-email";
        emailInput.dispatchEvent(new Event("input", { bubbles: true }));
        emailInput.dispatchEvent(new Event("blur", { bubbles: true }));
      }
      if (submitBtn) submitBtn.click();
      await sleep(150);
      const preservedName = nameInput ? nameInput.value === "Elena Vance" : true;
      const errDetected = Boolean(
        form.querySelector("[aria-invalid='true'], .error, [role='alert'], [data-error]") ||
        /valid email|enter a valid|required|please enter/i.test(form.innerText) ||
        (emailInput && !emailInput.checkValidity())
      );

      // Step B: Fill all valid & submit
      if (emailInput) {
        emailInput.value = "elena@acme-b2b.io";
        emailInput.dispatchEvent(new Event("input", { bubbles: true }));
        emailInput.dispatchEvent(new Event("blur", { bubbles: true }));
      }
      if (arrSelect && arrSelect.options.length > 1) {
        arrSelect.selectedIndex = arrSelect.options[0].value ? 0 : 1;
        arrSelect.dispatchEvent(new Event("change", { bubbles: true }));
      } else if (arrRadios.length > 0) {
        arrRadios[0].click();
      } else {
        // Custom pill/button ARR selector inside form
        const arrBtn = [...form.querySelectorAll("button[type='button']")].find((b) => /€|ARR|M/i.test(textNorm(b)));
        if (arrBtn) arrBtn.click();
      }
      if (submitBtn) submitBtn.click();
      await sleep(200);
      const confirmed = /thank|booked|confirmed|received|we['’]ll|scheduled|walkthrough|sent|shortly/i.test(document.body.innerText);

      results.formFlow = {
        pass: preservedName && errDetected && confirmed,
        detail: \`preservedName=\${preservedName}, errDetected=\${errDetected}, confirmed=\${confirmed}\`
      };
    }
  } catch (e) {
    results.formFlow = { pass: false, detail: String(e) };
  }

  // 5. On-demand disclosure (details / modal / methodology toggle)
  try {
    const disc = [...document.querySelectorAll("details summary, button[aria-expanded], button, a")]
      .filter(visible)
      .find((el) => /methodolog|how .* calculated|formula|inspect|details|learn more|faq|breakdown/i.test(textNorm(el)));
    if (!disc) {
      results.disclosure = { pass: false, detail: "No explicit on-demand methodology/disclosure trigger found" };
    } else {
      const beforeLen = document.body.innerText.length;
      disc.click();
      await sleep(180);
      const afterLen = document.body.innerText.length;
      const expanded = disc.getAttribute("aria-expanded") === "true" || Boolean(disc.closest("details")?.open) || Boolean(document.querySelector("dialog[open], [role='dialog']")) || afterLen !== beforeLen;
      results.disclosure = { pass: expanded, detail: \`Trigger "\${textNorm(disc).slice(0,35)}" expanded=\${expanded}\` };
    }
  } catch (e) {
    results.disclosure = { pass: false, detail: String(e) };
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
    const htmlPath = path.join(benchDir, run.slug, "index.html");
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
    const offExc = cdp.on("Runtime.exceptionThrown", (p) => {
      jsErrors.push(p.exceptionDetails?.text || "Runtime exception");
    });
    const offCon = cdp.on("Runtime.consoleAPICalled", (p) => {
      if (p.type === "error") jsErrors.push(p.args?.map((a) => a.value || a.description).join(" ") || "console.error");
    });

    const probeByWidth = {};
    for (const width of [390, 1440, 2560]) {
      const height = width <= 520 ? 844 : width >= 2000 ? 1440 : 900;
      await cdp.send("Emulation.setDeviceMetricsOverride", {
        width,
        height,
        deviceScaleFactor: 1,
        mobile: width <= 520,
      });
      const loaded = cdp.once("Page.loadEventFired", 15000);
      await cdp.send("Page.navigate", { url });
      await loaded;
      await new Promise((r) => setTimeout(r, 350));

      // Capture clean screenshots at 1440 (above-fold + full-page) and 390 (above-fold)
      if (width === 1440 || width === 390) {
        const cleanShot = await cdp.send("Page.captureScreenshot", { format: "png" });
        fs.writeFileSync(path.join(shotsDir, `${run.slug}-${width}px-clean.png`), Buffer.from(cleanShot.data, "base64"));
      }
      if (width === 1440) {
        const fullShot = await cdp.send("Page.captureScreenshot", { format: "png", captureBeyondViewport: true });
        fs.writeFileSync(path.join(shotsDir, `${run.slug}-1440px-full.png`), Buffer.from(fullShot.data, "base64"));
      }

      // Measure scrollHeight & horizontal overflow cleanly before overlay
      const geomRes = await cdp.send("Runtime.evaluate", {
        expression: `({ scrollWidth: document.documentElement.scrollWidth, innerWidth: window.innerWidth, scrollHeight: document.documentElement.scrollHeight })`,
        returnByValue: true,
      });

      // Run probe (draw overlay at 1440px)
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

    // Fresh reload at 1440px for E2E checks
    await cdp.send("Emulation.setDeviceMetricsOverride", { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
    const loadedE2E = cdp.once("Page.loadEventFired", 15000);
    await cdp.send("Page.navigate", { url });
    await loadedE2E;
    await new Promise((r) => setTimeout(r, 300));

    const e2eRes = await cdp.send("Runtime.evaluate", {
      expression: E2E_SCRIPT,
      awaitPromise: true,
      returnByValue: true,
    });
    const e2e = e2eRes.result?.value || {};
    e2e.zeroJsErrors = { pass: jsErrors.length === 0, detail: jsErrors.length ? jsErrors.join("; ") : "0 JS errors" };

    offExc();
    offCon();

    const e2ePassed = Object.values(e2e).filter((x) => x?.pass).length;
    const e2eTotal = Object.keys(e2e).length;

    const totalBlocking = [390, 1440, 2560].reduce((a, w) => a + (probeByWidth[w]?.summary?.blocking || 0), 0);
    const totalShouldFix = [390, 1440, 2560].reduce((a, w) => a + (probeByWidth[w]?.summary?.shouldFix || 0), 0);

    console.log(
      `${run.slug.padEnd(22)} | bytes=${String(fileStats.size).padStart(6)} | lines=${String(lines).padStart(4)} | block=${String(totalBlocking).padStart(2)} | fix=${String(totalShouldFix).padStart(2)} | E2E=${e2ePassed}/${e2eTotal}`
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
    });
  }

  cdp.close();
  fs.writeFileSync(path.join(benchDir, "eval-results.json"), JSON.stringify(allResults, null, 2));
  console.log(`\nSaved ${allResults.length} evaluations to bench/round1/eval-results.json`);
} finally {
  try { child.kill(); } catch {}
  try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch {}
}
