#!/usr/bin/env node
// Zero-dependency multi-viewport runner for `cognitive-probe.js` using local Chrome/Edge CDP.
// Usage:
//   node audit.mjs <url-or-html-file> [--widths 390,1440,2560] [--screenshots <dir>] [--json]
//
// Requires Node 22+ (native WebSocket) and Chrome/Edge/Chromium installed locally.

import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { spawn } from "node:child_process";
import { pathToFileURL } from "node:url";

const args = process.argv.slice(2);
const targetArg = args.find((a) => !a.startsWith("--"));
if (!targetArg) {
  console.error("Usage: node audit.mjs <url-or-file> [--widths 390,1440,2560] [--screenshots <dir>] [--json]");
  process.exit(1);
}

const jsonOnly = args.includes("--json");
const widthsFlagIdx = args.indexOf("--widths");
const widths =
  widthsFlagIdx !== -1 && args[widthsFlagIdx + 1]
    ? args[widthsFlagIdx + 1].split(",").map((w) => parseInt(w, 10)).filter(Boolean)
    : [390, 1440, 2560];
const shotsFlagIdx = args.indexOf("--screenshots");
const shotsDir = shotsFlagIdx !== -1 && args[shotsFlagIdx + 1] ? path.resolve(args[shotsFlagIdx + 1]) : null;
if (shotsDir) fs.mkdirSync(shotsDir, { recursive: true });

const targetUrl = /^https?:|^file:/i.test(targetArg)
  ? targetArg
  : pathToFileURL(path.resolve(targetArg)).href;

const probePath = path.join(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1")), "cognitive-probe.js");
const probeSource = fs.readFileSync(probePath, "utf8");

function findBrowser() {
  if (process.env.CHROMIUM_PATH && fs.existsSync(process.env.CHROMIUM_PATH)) return process.env.CHROMIUM_PATH;
  const candidates =
    process.platform === "win32"
      ? [
          `${process.env.ProgramFiles}\\Google\\Chrome\\Application\\chrome.exe`,
          `${process.env["ProgramFiles(x86)"]}\\Google\\Chrome\\Application\\chrome.exe`,
          `${process.env.LOCALAPPDATA}\\Google\\Chrome\\Application\\chrome.exe`,
          `${process.env.ProgramFiles}\\Microsoft\\Edge\\Application\\msedge.exe`,
          `${process.env["ProgramFiles(x86)"]}\\Microsoft\\Edge\\Application\\msedge.exe`,
        ]
      : process.platform === "darwin"
        ? [
            "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
            "/Applications/Chromium.app/Contents/MacOS/Chromium",
          ]
        : ["/usr/bin/chromium", "/usr/bin/chromium-browser", "/usr/bin/google-chrome"];
  return candidates.find((p) => p && fs.existsSync(p)) || null;
}

const browserPath = findBrowser();
if (!browserPath) {
  console.error("No local Chrome/Edge/Chromium found. Set CHROMIUM_PATH or paste cognitive-probe.js in browser console.");
  process.exit(2);
}

const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), "cog-probe-"));
const port = 9300 + Math.floor(Math.random() * 500);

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

async function waitForWsUrl(timeoutMs = 12000) {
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
  throw new Error("Timed out waiting for Chrome CDP endpoint");
}

function connectCdp(wsUrl) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(wsUrl);
    let seq = 0;
    const pending = new Map();
    const listeners = new Map();

    ws.addEventListener("open", () => {
      resolve({
        send(method, params = {}) {
          const id = ++seq;
          return new Promise((res, rej) => {
            pending.set(id, { res, rej });
            ws.send(JSON.stringify({ id, method, params }));
          });
        },
        once(event, timeoutMs = 10000) {
          return new Promise((res, rej) => {
            const t = setTimeout(() => rej(new Error(`Timeout waiting for ${event}`)), timeoutMs);
            listeners.set(event, (params) => {
              clearTimeout(t);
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
      } else if (msg.method && listeners.has(msg.method)) {
        const cb = listeners.get(msg.method);
        listeners.delete(msg.method);
        cb(msg.params);
      }
    });
  });
}

try {
  const wsUrl = await waitForWsUrl();
  const cdp = await connectCdp(wsUrl);
  await cdp.send("Page.enable");
  await cdp.send("Runtime.enable");

  const reports = [];
  for (const width of widths) {
    const height = width <= 520 ? 844 : width >= 2000 ? 1440 : 900;
    await cdp.send("Emulation.setDeviceMetricsOverride", {
      width,
      height,
      deviceScaleFactor: 1,
      mobile: width <= 520,
    });
    // Phone widths behave as a touch device, so `(pointer: coarse)` styles apply.
    await cdp.send("Emulation.setTouchEmulationEnabled", { enabled: width <= 520, maxTouchPoints: 5 });
    const loaded = cdp.once("Page.loadEventFired", 15000);
    await cdp.send("Page.navigate", { url: targetUrl });
    await loaded;
    await new Promise((r) => setTimeout(r, 250));
    // Walk the whole scroll once so content that renders on entry is present.
    await cdp.send("Runtime.evaluate", {
      expression: `(async () => { const h = () => document.documentElement.scrollHeight; for (let y = 0; y < h(); y += innerHeight) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 80)); } scrollTo(0, 0); })()`,
      awaitPromise: true,
    });

    const evalRes = await cdp.send("Runtime.evaluate", {
      expression: `${probeSource}\n;window.__cognitiveProbe({ draw: ${Boolean(shotsDir)} });`,
      returnByValue: true,
    });
    if (evalRes.exceptionDetails) {
      throw new Error(`Probe error at ${width}px: ${evalRes.exceptionDetails.text}`);
    }
    const report = evalRes.result.value;
    if (shotsDir) {
      await new Promise((r) => setTimeout(r, 100));
      const base = path.basename(targetArg).replace(/[^a-z0-9._-]+/gi, "_").replace(/\.html?$/i, "") || "page";
      // First screenful, then the whole scroll.
      const shot = await cdp.send("Page.captureScreenshot", { format: "png" });
      const shotFile = path.join(shotsDir, `${base}-${width}px.png`);
      fs.writeFileSync(shotFile, Buffer.from(shot.data, "base64"));
      const { cssContentSize } = await cdp.send("Page.getLayoutMetrics");
      const full = await cdp.send("Page.captureScreenshot", {
        format: "png",
        captureBeyondViewport: true,
        clip: { x: 0, y: 0, width, height: Math.min(Math.ceil(cssContentSize.height), 16000), scale: 1 },
      });
      const fullFile = path.join(shotsDir, `${base}-${width}px-full.png`);
      fs.writeFileSync(fullFile, Buffer.from(full.data, "base64"));
      report.screenshot = shotFile;
      report.screenshotFull = fullFile;
    }
    reports.push(report);
  }

  cdp.close();

  if (jsonOnly) {
    console.log(JSON.stringify({ url: targetUrl, reports }, null, 2));
  } else {
    console.log(`\nCognitive Probe Report — ${targetUrl}`);
    console.log("=".repeat(64));
    for (const r of reports) {
      const s = r.summary;
      console.log(
        `\n[${r.viewport.width}x${r.viewport.height}${r.viewport.isTouch ? " touch" : ""}] blocking=${s.blocking} | should-fix=${s.shouldFix} | notes=${s.notes} | overflow=${s.overflowPx}px | maxCardDepth=${s.maxCardDepth} | CTAs=${s.aboveFoldPrimaryCtas} | chunks=${s.aboveFoldPeerChunks} | h/body=${s.headingToBodyRatio ?? "n/a"} | screens=${s.screens}`
      );
      if (r.findings.length === 0) {
        console.log("  PASS — 0 findings.");
      } else {
        for (const f of r.findings.slice(0, 18)) {
          console.log(`  - [${f.severity.toUpperCase()}] (${f.trapId}, ${f.layer}) ${f.element}: ${f.message}`);
        }
        if (r.findings.length > 18) console.log(`  ... +${r.findings.length - 18} more findings (pass --json for full list)`);
      }
      const st = r.structure;
      if (st.outline.length) {
        console.log("  Outline: " + st.outline.map((h) => `H${h.level} ${h.text} (screen ${h.screen})`).join(" | "));
      }
      if (st.repeated.length) {
        console.log("  Stated more than once: " + st.repeated.map((f) => `${f.value} x${f.times}`).join(", "));
      }
    }
    console.log(`\nNote: ${reports[0]?.bubbleLevelNote || ""}\n`);
  }
} finally {
  try { child.kill(); } catch {}
  try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch {}
}
