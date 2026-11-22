#!/usr/bin/env node
// Zero-dependency Chrome CDP E2E verification for DashboardM «Negocio»
// Verifies every Screen Contract row SC-01 .. SC-12 from screen-contract.md

import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { spawn } from "node:child_process";
import { pathToFileURL } from "node:url";

const here = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1"));
const htmlPath = path.join(here, "index.html");
const targetUrl = pathToFileURL(htmlPath).href;

const chromePath =
  process.env.CHROMIUM_PATH && fs.existsSync(process.env.CHROMIUM_PATH)
    ? process.env.CHROMIUM_PATH
    : "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";

if (!fs.existsSync(chromePath)) {
  console.error(`Chrome executable not found at: ${chromePath}`);
  process.exit(2);
}

const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), "dashm-e2e-"));
const port = 9400 + Math.floor(Math.random() * 450);

const chrome = spawn(
  chromePath,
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
  throw new Error("Timed out waiting for Chrome CDP endpoint");
}

function connectCdp(wsUrl) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(wsUrl);
    let seq = 0;
    const pending = new Map();
    const listeners = new Map();
    const persistent = new Map();

    ws.addEventListener("open", () => {
      resolve({
        send(method, params = {}) {
          const id = ++seq;
          return new Promise((res, rej) => {
            pending.set(id, { res, rej });
            ws.send(JSON.stringify({ id, method, params }));
          });
        },
        once(event, timeoutMs = 15000) {
          return new Promise((res, rej) => {
            const t = setTimeout(() => rej(new Error(`Timeout waiting for ${event}`)), timeoutMs);
            listeners.set(event, (params) => {
              clearTimeout(t);
              res(params);
            });
          });
        },
        on(event, fn) {
          if (!persistent.has(event)) persistent.set(event, []);
          persistent.get(event).push(fn);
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
      } else if (msg.method) {
        if (listeners.has(msg.method)) {
          const cb = listeners.get(msg.method);
          listeners.delete(msg.method);
          cb(msg.params);
        }
        if (persistent.has(msg.method)) {
          for (const fn of persistent.get(msg.method)) fn(msg.params);
        }
      }
    });
  });
}

const results = [];
function assert(cond, msg) {
  if (!cond) throw new Error(msg);
}

async function runCase(id, label, fn) {
  try {
    await fn();
    results.push({ id, label, ok: true });
    console.log(`  PASS  ${id} — ${label}`);
  } catch (err) {
    results.push({ id, label, ok: false, error: err.message });
    console.error(`  FAIL  ${id} — ${label}: ${err.message}`);
  }
}

try {
  const wsUrl = await waitForWsUrl();
  const cdp = await connectCdp(wsUrl);
  await cdp.send("Page.enable");
  await cdp.send("Runtime.enable");
  await cdp.send("Log.enable");

  const jsErrors = [];
  cdp.on("Runtime.exceptionThrown", (p) => {
    jsErrors.push(p.exceptionDetails?.text || "Runtime exception");
  });
  cdp.on("Runtime.consoleAPICalled", (p) => {
    if (p.type === "error") {
      jsErrors.push((p.args || []).map((a) => a.value ?? a.description).join(" "));
    }
  });

  const evalJs = async (expression) => {
    const res = await cdp.send("Runtime.evaluate", {
      expression: `(async () => { ${expression} })()`,
      awaitPromise: true,
      returnByValue: true,
    });
    if (res.exceptionDetails) {
      throw new Error(res.exceptionDetails.exception?.description || res.exceptionDetails.text);
    }
    return res.result.value;
  };

  const setViewport = async (width, height) => {
    await cdp.send("Emulation.setDeviceMetricsOverride", {
      width,
      height,
      deviceScaleFactor: 1,
      mobile: width <= 520,
    });
  };

  const loadPage = async () => {
    const loaded = cdp.once("Page.loadEventFired");
    await cdp.send("Page.navigate", { url: targetUrl });
    await loaded;
    await new Promise((r) => setTimeout(r, 150));
  };

  await setViewport(1440, 900);
  await loadPage();

  console.log(`\nDashboardM «Negocio» E2E Suite (${targetUrl})`);
  console.log("=".repeat(64));

  await runCase("SC-01", "Ritmo frente al plan del mes por defecto (1–18 Nov 2026)", async () => {
    const data = await evalJs(`
      return {
        h1: document.getElementById("h-ritmo").textContent,
        pace: document.getElementById("pace-panel").textContent,
        planSummary: document.getElementById("plan-health-summary").textContent,
      };
    `);
    assert(data.h1.includes("1–18 Nov 2026"), `Unexpected H1: ${data.h1}`);
    assert(data.pace.includes("€84.600") && data.pace.includes("€150.000"), "Missing hero billing or monthly goal");
    assert(data.pace.includes("56,4 %") && data.pace.includes("60,0 %"), "Missing expected/actual percentages");
    assert(data.pace.includes("€90.000") && data.pace.includes("−€5.400"), "Missing expected EUR or gap");
    assert(data.planSummary.includes("9 de 16"), `Unexpected plan summary: ${data.planSummary}`);
  });

  await runCase("SC-02", "Decisiones de hoy: 4 prioridades + 1 CTA primario + aviso menor/silenciados/sin evaluar", async () => {
    const data = await evalJs(`
      const panel = document.getElementById("decisions-panel");
      const rows = panel.querySelectorAll(".decision-row");
      const primaryCtas = document.querySelectorAll("main .btn-primary");
      const text = panel.textContent;
      document.getElementById("toggle-minor-btn").click();
      const textAfterMinor = document.getElementById("decisions-panel").textContent;
      document.getElementById("toggle-minor-btn").click();
      return {
        rowCount: rows.length,
        primaryCtaCount: primaryCtas.length,
        text,
        textAfterMinor,
      };
    `);
    assert(data.rowCount === 4, `Expected 4 top decision rows, got ${data.rowCount}`);
    assert(data.primaryCtaCount === 1, `Expected 1 primary CTA, got ${data.primaryCtaCount}`);
    assert(data.text.includes("CPA de VSL") && data.text.includes("€742"), "Missing CPA VSL critical item");
    assert(data.text.includes("23 citas"), "Missing 23 unmarked appointments");
    assert(data.text.includes("7 ventas") && data.text.includes("€24.500"), "Missing 7 pending payments");
    assert(data.text.includes("Ticket medio en Perfil") && data.text.includes("€3.650"), "Missing favorable ticket item");
    assert(data.text.includes("ROAS sobre cobrado"), "Missing unevaluated KPI notice");
    assert(data.textAfterMinor.includes("Tasa de asistencia VSL") && data.textAfterMinor.includes("61 %"), "Minor alert did not expand");
  });

  await runCase("SC-03", "Detalle de desvío CPA VSL + silenciar 7d + reactivar + Esc devuelve foco", async () => {
    const res = await evalJs(`
      const trigger = document.querySelector('[data-open-dev="cpa-vsl"]');
      trigger.focus();
      trigger.click();
      const detailText = document.getElementById("drawer-body").textContent;
      document.getElementById("btn-silence-7").click();
      const afterSilenceDecisions = document.getElementById("decisions-panel").textContent;
      const allBtn = document.getElementById("open-all-alerts-btn");
      allBtn.focus();
      allBtn.click();
      const listText = document.getElementById("drawer-body").textContent;
      document.querySelector('[data-reactivate-id="cpa-vsl"]').click();
      const afterReactivateDecisions = document.getElementById("decisions-panel").textContent;
      document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
      return {
        detailText,
        afterSilenceDecisions,
        listText,
        afterReactivateDecisions,
        drawerOpen: document.getElementById("drawer-backdrop").classList.contains("is-open"),
        focusedId: document.activeElement?.id || "",
      };
    `);
    assert(res.detailText.includes("retargeting") && res.detailText.includes("12 nov"), "Missing root cause in detail drawer");
    assert(!res.afterSilenceDecisions.includes("CPA de VSL"), "CPA VSL should leave active list when silenced");
    assert(res.listText.includes("CPL Perfil") && res.listText.includes("Agendas de domingo") && res.listText.includes("CPA de VSL"), "Missing silenced items in full list");
    assert(res.afterReactivateDecisions.includes("CPA de VSL"), "CPA VSL did not return after reactivation");
    assert(!res.drawerOpen, "Escape did not close drawer");
    assert(res.focusedId === "open-all-alerts-btn", `Focus not returned to trigger, got: ${res.focusedId}`);
  });

  await runCase("SC-04", "Cola de citas sin marcar: marcar cita baja contador en vivo y Deshacer restaura", async () => {
    const res = await evalJs(`
      document.querySelector('[data-open-queue="citas"]').click();
      const beforeTitle = document.getElementById("drawer-title").textContent;
      document.querySelector('[data-mark-cita][data-status="Asistió"]').click();
      const afterTitle = document.getElementById("drawer-title").textContent;
      const decisionCount = document.getElementById("decision-citas-count").textContent;
      const kpiBadge = document.getElementById("kpi-citas-badge").textContent;
      const agendasBtn = document.getElementById("agendas-open-citas-btn").textContent;
      document.getElementById("toast-undo-btn").click();
      const restoredCount = document.getElementById("decision-citas-count").textContent;
      document.getElementById("drawer-close").click();
      return { beforeTitle, afterTitle, decisionCount, kpiBadge, agendasBtn, restoredCount };
    `);
    assert(res.beforeTitle.includes("23"), `Expected 23 initially, got ${res.beforeTitle}`);
    assert(res.afterTitle.includes("22"), `Expected 22 in drawer, got ${res.afterTitle}`);
    assert(res.decisionCount.includes("22"), `Expected 22 in decision row, got ${res.decisionCount}`);
    assert(res.kpiBadge.includes("22"), `Expected 22 in KPI badge, got ${res.kpiBadge}`);
    assert(res.agendasBtn.includes("22"), `Expected 22 in agendas panel, got ${res.agendasBtn}`);
    assert(res.restoredCount.includes("23"), `Undo did not restore 23, got ${res.restoredCount}`);
  });

  await runCase("SC-05", "Cola de cobros sin cargar: validación blur-first + registro actualiza Cobrado y Pendiente", async () => {
    const res = await evalJs(`
      document.querySelector('[data-open-queue="cobros"]').click();
      document.querySelector('[data-pay-edit="p-201"]').click();
      const inp = document.getElementById("manual-pay-input");
      inp.value = "-50";
      inp.dispatchEvent(new Event("input", { bubbles: true }));
      inp.dispatchEvent(new Event("blur", { bubbles: true }));
      const errText = document.getElementById("manual-pay-error")?.textContent || "";
      const keptValue = document.getElementById("manual-pay-input")?.value || "";
      const invalidAttr = document.getElementById("manual-pay-input")?.getAttribute("aria-invalid");

      // Register quick payment for Estudio Nexo (€9.200)
      document.querySelector('[data-pay-quick="p-201"]').click();
      const cobradoAfter = document.getElementById("kpi-cobrado").textContent;
      const pendingAfter = document.getElementById("money-pending-eur").textContent;
      const decisionAfter = document.getElementById("decision-cobros-count").textContent;

      // Undo to keep dataset clean for later checks
      document.getElementById("toast-undo-btn").click();
      const cobradoRestored = document.getElementById("kpi-cobrado").textContent;
      document.getElementById("drawer-close").click();
      return { errText, keptValue, invalidAttr, cobradoAfter, pendingAfter, decisionAfter, cobradoRestored };
    `);
    assert(res.errText.includes("mayor a €0"), `Expected blur-first validation error, got: ${res.errText}`);
    assert(res.keptValue === "-50", `Input should preserve user text, got: ${res.keptValue}`);
    assert(res.invalidAttr === "true", "aria-invalid should be true");
    assert(res.cobradoAfter === "€69.300", `Expected Cobrado €69.300, got ${res.cobradoAfter}`);
    assert(res.pendingAfter === "€15.300", `Expected Pendiente €15.300, got ${res.pendingAfter}`);
    assert(res.decisionAfter.includes("6 ventas"), `Expected 6 ventas remaining, got ${res.decisionAfter}`);
    assert(res.cobradoRestored === "€60.100", `Undo failed to restore €60.100, got ${res.cobradoRestored}`);
  });

  await runCase("SC-06", "Frente al plan (16 controles): filtro por estado y ordenación", async () => {
    const res = await evalJs(`
      document.getElementById("open-plan-btn").click();
      const allCount = document.querySelectorAll("#plan-controls-table tbody tr").length;
      document.querySelector('[data-plan-filter="Línea roja"]').click();
      const redRows = [...document.querySelectorAll("#plan-controls-table tbody tr")].map(r => r.textContent);
      document.querySelector('[data-plan-filter="Sin juzgar"]').click();
      const unjudgedRows = [...document.querySelectorAll("#plan-controls-table tbody tr")].map(r => r.textContent);
      document.querySelector('[data-plan-filter="Todos"]').click();
      document.querySelector('[data-plan-sort="status"]').click();
      const firstAfterSort = document.querySelector("#plan-controls-table tbody tr")?.textContent || "";
      document.getElementById("drawer-close").click();
      return { allCount, redCount: redRows.length, redText: redRows.join(" | "), unjudgedCount: unjudgedRows.length, unjudgedText: unjudgedRows.join(" | "), firstAfterSort };
    `);
    assert(res.allCount === 16, `Expected 16 controls, got ${res.allCount}`);
    assert(res.redCount === 2 && res.redText.includes("CPA VSL"), `Expected 2 red controls, got ${res.redCount}`);
    assert(res.unjudgedCount === 1 && res.unjudgedText.includes("ROAS sobre cobrado"), `Expected 1 unjudged control, got ${res.unjudgedCount}`);
    assert(res.firstAfterSort.includes("Línea roja"), `Expected priority sort to put Línea roja first, got ${res.firstAfterSort}`);
  });

  await runCase("SC-07", "Las 9 cifras del periodo agrupadas (Dinero / Anuncios / Actividad) con marcas parciales", async () => {
    const text = await evalJs(`return document.getElementById("kpi-strip").textContent;`);
    for (const token of ["Dinero", "Anuncios", "Actividad", "€84.600", "€60.100", "Parcial · faltan 7 ventas", "€34.820", "Parcial · falta Tech", "€22.480", "$24.278 USD", "3,76×", "€624", "36", "€2.350", "148"]) {
      assert(text.includes(token), `Missing KPI token: ${token}`);
    }
  });

  await runCase("SC-08", "Embudos Perfil vs VSL + Sin embudo y conmutador Resumen / Tabla detalle", async () => {
    const res = await evalJs(`
      const summaryText = document.getElementById("funnels-panel").textContent;
      document.getElementById("funnel-view-table").click();
      const hasTable = Boolean(document.getElementById("funnels-detail-table"));
      const tableRows = document.querySelectorAll("#funnels-detail-table tbody tr").length;
      document.getElementById("funnel-view-summary").click();
      return { summaryText, hasTable, tableRows };
    `);
    for (const token of ["€51.100", "€530", "4,82×", "+1.420 netos", "€29.900", "€742", "2,52×", "€3.600"]) {
      assert(res.summaryText.includes(token), `Missing funnel token: ${token}`);
    }
    assert(res.hasTable && res.tableRows === 3, `Expected 3-row detail table, got hasTable=${res.hasTable}, rows=${res.tableRows}`);
  });

  await runCase("SC-09", "Evolución diaria SVG interactiva (4 series + 2 eventos anotados)", async () => {
    const res = await evalJs(`
      const read = () => ({
        total: document.getElementById("chart-total-val").textContent,
        svgText: document.querySelector("#chart-panel svg").textContent,
      });
      const sFact = read();
      document.querySelector('[data-series="inversion"]').click();
      const sInv = read();
      document.querySelector('[data-series="ventas"]').click();
      const sVen = read();
      document.querySelector('[data-series="agendas"]').click();
      const sAge = read();
      document.querySelector('[data-series="facturacion"]').click();
      return { sFact, sInv, sVen, sAge };
    `);
    assert(res.sFact.total === "€84.600", `Facturación chart total mismatch: ${res.sFact.total}`);
    assert(res.sFact.svgText.includes("8 nov: Creativo VSL-04") && res.sFact.svgText.includes("12 nov: Subida ticket Perfil"), "Missing annotated events");
    assert(res.sInv.total === "€22.480", `Inversión chart total mismatch: ${res.sInv.total}`);
    assert(res.sVen.total === "36", `Ventas chart total mismatch: ${res.sVen.total}`);
    assert(res.sAge.total === "148", `Agendas chart total mismatch: ${res.sAge.total}`);
  });

  await runCase("SC-10", "Agendas por procedencia (+ Quién creó) y Cascada con Tech sin cargar (nunca €0)", async () => {
    const res = await evalJs(`
      const agendasBefore = document.getElementById("agendas-panel").textContent;
      document.getElementById("toggle-creator-btn").click();
      const creatorText = document.getElementById("creator-breakdown")?.textContent || "";
      document.getElementById("toggle-creator-btn").click();

      const techText = document.getElementById("wf-tech-row").textContent;
      document.getElementById("toggle-tech-why").click();
      const moneyText = document.getElementById("money-panel").textContent;
      document.getElementById("toggle-tech-why").click();
      return { agendasBefore, creatorText, techText, moneyText };
    `);
    for (const token of ["Ads Perfil", "52", "Ads VSL", "44", "Autosetter", "26", "Directo", "18", "Sin rastro", "8"]) {
      assert(res.agendasBefore.includes(token), `Missing agendas origin token: ${token}`);
    }
    assert(res.creatorText.includes("94") && res.creatorText.includes("46") && res.creatorText.includes("8"), `Creator breakdown mismatch: ${res.creatorText}`);
    assert(res.techText.includes("Sin cargar") && res.techText.includes("—"), `Tech row must show missing state, got: ${res.techText}`);
    for (const token of ["€84.600", "€22.480", "€24.100", "€3.200", "€34.820", "€24.500", "Estudio Nexo", "Marcos R.", "Agencia Veloz"]) {
      assert(res.moneyText.includes(token), `Missing money token: ${token}`);
    }
  });

  await runCase("SC-11", "Cambio de periodo (Oct 2026 estado calmo + Últimos 7 días alerta severa)", async () => {
    const res = await evalJs(`
      document.querySelector('[data-period="oct-2026"]').click();
      const oct = {
        fact: document.getElementById("kpi-facturacion").textContent,
        cob: document.getElementById("kpi-cobrado").textContent,
        res: document.getElementById("kpi-resultado").textContent,
        plan: document.getElementById("plan-health-summary").textContent,
        dec: document.getElementById("decisions-panel").textContent,
        tech: document.getElementById("wf-tech-row").textContent,
      };
      document.querySelector('[data-period="last-7d"]').click();
      const d7 = {
        fact: document.getElementById("kpi-facturacion").textContent,
        roas: document.getElementById("kpi-roas").textContent,
        cpa: document.getElementById("kpi-cpa").textContent,
        dec: document.getElementById("decisions-panel").textContent,
      };
      document.querySelector('[data-period="nov-1-18"]').click();
      return { oct, d7 };
    `);
    assert(res.oct.fact === "€142.800" && res.oct.cob === "€139.200" && res.oct.res === "€68.400", `Oct KPIs mismatch: ${JSON.stringify(res.oct)}`);
    assert(res.oct.plan.includes("13 de 16"), `Oct plan mismatch: ${res.oct.plan}`);
    assert(res.oct.dec.includes("Estado calmo") && res.oct.tech.includes("€4.100"), "Oct calm state or Tech €4.100 missing");
    assert(res.d7.fact === "€28.900" && res.d7.roas === "3,00×" && res.d7.cpa === "€803", `7d KPIs mismatch: ${JSON.stringify(res.d7)}`);
    assert(res.d7.dec.includes("€860") && res.d7.dec.includes("11 citas"), "7d CPA VSL €860 or 11 citas missing");
  });

  await runCase("SC-12", "Tema Claro/Oscuro + 0px overflow en 390/1440/2560 + 0 errores JS", async () => {
    const themeToggle = await evalJs(`
      const before = document.documentElement.getAttribute("data-theme");
      document.getElementById("theme-toggle").click();
      const after = document.documentElement.getAttribute("data-theme");
      document.getElementById("theme-toggle").click();
      const back = document.documentElement.getAttribute("data-theme");
      return { before, after, back };
    `);
    assert(themeToggle.before === "dark" && themeToggle.after === "light" && themeToggle.back === "dark", `Theme toggle failed: ${JSON.stringify(themeToggle)}`);

    for (const [w, h] of [[390, 844], [1440, 900], [2560, 1440]]) {
      await setViewport(w, h);
      await new Promise((r) => setTimeout(r, 100));
      const overflow = await evalJs(`return Math.round(document.documentElement.scrollWidth - window.innerWidth);`);
      assert(overflow <= 0, `Horizontal overflow of ${overflow}px at ${w}px`);
    }
    assert(jsErrors.length === 0, `Console/runtime JS errors detected: ${jsErrors.join(" ; ")}`);
  });

  cdp.close();

  const passed = results.filter((r) => r.ok).length;
  const total = results.length;
  console.log("=".repeat(64));
  console.log(`E2E SUMMARY: ${passed}/${total} passed · JS errors: ${jsErrors.length}\n`);
  if (passed !== total) process.exit(1);
} finally {
  try { chrome.kill(); } catch {}
  try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch {}
}
