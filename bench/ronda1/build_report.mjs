import fs from "node:fs";
import path from "node:path";

const evals = JSON.parse(fs.readFileSync("bench/round1/eval-results.json", "utf8"));
const telemetry = JSON.parse(fs.readFileSync("bench/round1/thread-telemetry.json", "utf8"));

// Compute exact trapId breakdown per run & aggregate across blind
const trapAgg = {};
const enriched = evals.map((e) => {
  const tel = telemetry[e.slug] || {};
  const trapCounts = {};
  const viewportSummary = {};
  for (const w of [390, 1440, 2560]) {
    const p = e.probe[w] || {};
    const fList = p.findings || [];
    for (const f of fList) {
      const tid = f.trapId || "other";
      const key = `${f.severity}|${tid}`;
      trapCounts[key] = (trapCounts[key] || 0) + 1;
      if (e.arm === "blind") {
        trapAgg[tid] = trapAgg[tid] || { blocking: 0, shouldFix: 0, note: 0, total: 0 };
        if (f.severity === "blocking") trapAgg[tid].blocking++;
        else if (f.severity === "should-fix") trapAgg[tid].shouldFix++;
        else trapAgg[tid].note++;
        trapAgg[tid].total++;
      }
    }
    viewportSummary[w] = {
      blocking: p.summary?.blocking || 0,
      shouldFix: p.summary?.shouldFix || 0,
      notes: p.summary?.notes || 0,
      overflow: p.geometry ? Math.max(0, p.geometry.scrollWidth - p.geometry.innerWidth) : 0,
      scrollHeight: p.geometry?.scrollHeight || 0,
      maxCardDepth: p.metrics?.maxCardDepth ?? null,
      primaryCtas: p.metrics?.primaryCtasAboveFold ?? null,
      chunks: p.metrics?.aboveFoldChunks ?? null,
    };
  }
  const coreKeys = ["heroCta", "scenarios", "pricingToggle", "formFlow", "zeroJsErrors"];
  const corePassed = coreKeys.filter((k) => e.e2e[k]?.pass).length;
  return {
    slug: e.slug,
    arm: e.arm,
    model: e.model,
    effort: e.effort,
    provider: e.provider,
    pairKey: `${e.model} (${e.effort})`,
    durSec: tel.durSec ?? null,
    items: tel.items ?? null,
    bytes: e.bytes,
    kb: Math.round(e.bytes / 1024),
    lines: e.lines,
    height1440: viewportSummary[1440].scrollHeight,
    totalBlocking: e.totalBlocking,
    totalShouldFix: e.totalShouldFix,
    corePassed,
    coreTotal: 5,
    disclosurePassed: Boolean(e.e2e.disclosure?.pass),
    e2ePassed: Object.values(e.e2e).filter((x) => x?.pass).length,
    e2eTotal: Object.keys(e.e2e).length,
    e2e: e.e2e,
    otherSkills: tel.otherSkills || [],
    trapCounts,
    viewports: viewportSummary,
    htmlRel: `./${e.slug}/index.html`,
    shots: {
      clean1440: `./screenshots/${e.slug}-1440px-clean.png`,
      overlay1440: `./screenshots/${e.slug}-1440px-overlay.png`,
      full1440: `./screenshots/${e.slug}-1440px-full.png`,
      clean390: `./screenshots/${e.slug}-390px-clean.png`,
    },
  };
});

// Qualitative notes from visual inspection of screenshots
const notes = {
  "blind-neon-high": "Modo colapso clásico: hero papel cálido + caja oscura a la derecha con 3 mini-tarjetas anidadas, gráfico con ejes de 9-10px y etiquetas a Lc 32.9. Botón relleno en header compite con el CTA primario.",
  "blind-neon-xhigh": "Más prolijo que high (baja blocking de 70 a 11), pero mantiene la misma composición plantilla, superposición sutil de texto '€224k plan' sobre la línea punteada y 311 avisos de contraste/tamaño.",
  "blind-opus55-high": "Tipografía editorial sólida y buen simulador interactivo, pero el rótulo 'Cash out · Dec 27' pisa la curva naranja, hay 59 bloqueantes de contraste/tamaño dentro del panel oscuro y CTA competidor arriba.",
  "blind-opus55-xhigh": "Muy buena coherencia numérica y diseño limpio, aunque es la página más larga de las 12 (6,667px) y aún arrastra 10 bloqueantes + 300 should-fix en microtextos de la consola oscura.",
  "blind-fable52-high": "Mejor ejecución Blind a nivel copy ('Your runway moved this morning') y menos bloqueantes (7), pero conserva botón competidor en header, placeholders en inputs y 257 avisos de contraste/escala.",
  "blind-fable52-xhigh": "El mejor control Blind (1807s, fuentes Geist embebidas en base64, solo 5 bloqueantes). Aun así deja textos a Lc 42.9 y 11px en el panel oscuro, CTA competidor y banda intermedia de relleno.",
  "skill-neon-high": "Salto enorme vs su Blind (70→0 bloqueantes, 302→0 should-fix). Rompe el cliché de caja negra: brief diurno sobre papel mineral con regla de runway 0–24m, piso de 12m y 1 solo CTA primario.",
  "skill-neon-xhigh": "Mantiene un panel obsidiana pero totalmente calibrado (0/0 en los 3 anchos), agrega barras alineadas de desvío por canal y un switch real 'Preview post-decision ledger'.",
  "skill-opus55-high": "Más rápido incluso que su Blind (438s vs 651s) y más compacto (-18% alto). Brief claro sobre papel + simulador en banda oscura, regla de runway rayada y tabla de precios con Growth elevado.",
  "skill-opus55-xhigh": "Arquitectura editorial impecable y 35% más concisa que su Blind (4,329px vs 6,667px). Línea temporal de 23 días clarísima, selector ARR por chips y cero errores en los 3 viewports.",
  "skill-fable52-high": "Brief oscuro ultra limpio (0 carditis, 0 microtexto ilegible), separador de regla calibrada a ancho completo, Growth en contraste invertido y 0/0 en todos los viewports.",
  "skill-fable52-xhigh": "Referente visual de la Ronda 1: pone la alerta de decisión ARRIBA de los KPIs en el brief, regla de runway recurrente en las 4 secciones, precios en columnas abiertas con solo Growth elevado y 0/0 limpio.",
};

for (const r of enriched) r.note = notes[r.slug] || "";

console.log("=== AGGREGATE BLIND TRAPS ===");
const sortedTraps = Object.entries(trapAgg).sort((a, b) => b[1].total - a[1].total);
for (const [k, v] of sortedTraps) {
  console.log(`${k.padEnd(32)} | total=${String(v.total).padStart(4)} (blocking=${v.blocking}, should-fix=${v.shouldFix}, note=${v.note})`);
}

const blindRuns = enriched.filter((r) => r.arm === "blind");
const skillRuns = enriched.filter((r) => r.arm === "skill");

const sum = (arr, fn) => arr.reduce((a, x) => a + fn(x), 0);
const avg = (arr, fn) => Math.round(sum(arr, fn) / arr.length);

const stats = {
  blindBlocking: sum(blindRuns, (r) => r.totalBlocking),
  skillBlocking: sum(skillRuns, (r) => r.totalBlocking),
  blindShouldFix: sum(blindRuns, (r) => r.totalShouldFix),
  skillShouldFix: sum(skillRuns, (r) => r.totalShouldFix),
  blindCore: sum(blindRuns, (r) => r.corePassed),
  skillCore: sum(skillRuns, (r) => r.corePassed),
  blindDisc: blindRuns.filter((r) => r.disclosurePassed).length,
  skillDisc: skillRuns.filter((r) => r.disclosurePassed).length,
  blindAvgHeight: avg(blindRuns, (r) => r.height1440),
  skillAvgHeight: avg(skillRuns, (r) => r.height1440),
  blindAvgSec: avg(blindRuns, (r) => r.durSec || 0),
  skillAvgSec: avg(skillRuns, (r) => r.durSec || 0),
  blindAvgKb: avg(blindRuns, (r) => r.kb),
  skillAvgKb: avg(skillRuns, (r) => r.kb),
};

const pairs = [
  "Gemini 4 Neon (high)",
  "Gemini 4 Neon (xhigh)",
  "Claude Opus 5.5 (high)",
  "Claude Opus 5.5 (xhigh)",
  "Claude Fable 5.2 (high)",
  "Claude Fable 5.2 (xhigh)",
].map((pk) => ({
  key: pk,
  blind: enriched.find((r) => r.pairKey === pk && r.arm === "blind"),
  skill: enriched.find((r) => r.pairKey === pk && r.arm === "skill"),
}));

const dataPayload = JSON.stringify({ stats, enriched, pairs, sortedTraps });

const html = `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Round 1 Benchmark · visual-cognitive-load (6 Blind vs 6 With Skill)</title>
<style>
  :root {
    --bg: #F4F2EC;
    --surface: #FFFFFF;
    --surface-2: #EAE6DC;
    --ink: #15171A;
    --ink-2: #3A3F47;
    --muted: #4D535C;
    --border: #D5D0C5;
    --border-strong: #B8B1A3;
    --accent: #0D5945;
    --accent-soft: #E5F1ED;
    --danger: #9B2218;
    --danger-soft: #FBEBE9;
    --warn: #8A4B08;
    --warn-soft: #FDF3E6;
    --dark: #13161B;
    --dark-2: #1C2129;
    --dark-ink: #F4F5F7;
    --dark-muted: #B6BECA;
    --radius: 10px;
    --font-serif: "Newsreader", Georgia, "Times New Roman", serif;
    --font-sans: "Inter", "Segoe UI", system-ui, -apple-system, sans-serif;
    --font-mono: "JetBrains Mono", "Cascadia Mono", Consolas, monospace;
  }
  * { box-sizing: border-box; }
  html { scroll-behavior: smooth; }
  body {
    margin: 0;
    background: var(--bg);
    color: var(--ink);
    font-family: var(--font-sans);
    font-size: 16px;
    line-height: 1.55;
    -webkit-font-smoothing: antialiased;
  }
  .wrap {
    max-width: 1360px;
    margin: 0 auto;
    padding: 0 28px;
  }
  header.topbar {
    position: sticky;
    top: 0;
    z-index: 30;
    background: rgba(244, 242, 236, 0.94);
    backdrop-filter: blur(8px);
    border-bottom: 1px solid var(--border);
  }
  .topbar-inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 20px;
    min-height: 62px;
    flex-wrap: wrap;
    padding: 8px 0;
  }
  .brand {
    display: flex;
    align-items: center;
    gap: 10px;
    font-weight: 700;
    font-size: 15px;
    letter-spacing: -0.01em;
  }
  .brand-mark {
    width: 10px;
    height: 10px;
    border-radius: 2px;
    background: var(--accent);
    display: inline-block;
  }
  nav.top-nav {
    display: flex;
    gap: 18px;
    flex-wrap: wrap;
  }
  nav.top-nav a {
    color: var(--ink-2);
    text-decoration: none;
    font-size: 14px;
    font-weight: 500;
    padding: 10px 6px;
    min-height: 44px;
    display: inline-flex;
    align-items: center;
    border-bottom: 2px solid transparent;
  }
  nav.top-nav a:hover, nav.top-nav a:focus-visible {
    color: var(--ink);
    border-bottom-color: var(--accent);
    outline: none;
  }

  /* Hero */
  .hero {
    padding: 44px 0 32px;
    border-bottom: 1px solid var(--border);
  }
  .eyebrow {
    font-family: var(--font-mono);
    font-size: 12px;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: var(--muted);
    margin: 0 0 10px;
    max-width: 68ch;
  }
  h1 {
    font-family: var(--font-serif);
    font-size: clamp(32px, 4vw, 48px);
    line-height: 1.1;
    letter-spacing: -0.02em;
    font-weight: 600;
    margin: 0 0 14px;
    max-width: 24ch;
  }
  .lead {
    font-size: 17px;
    color: var(--ink-2);
    max-width: 66ch;
    margin: 0 0 28px;
  }

  /* KPI Summary Strip */
  .kpi-strip {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 14px;
  }
  .kpi {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    padding: 18px 20px;
  }
  .kpi-label {
    font-size: 13px;
    color: var(--muted);
    font-weight: 500;
    margin-bottom: 6px;
  }
  .kpi-val {
    font-family: var(--font-mono);
    font-size: 28px;
    font-weight: 700;
    line-height: 1.15;
    font-variant-numeric: tabular-nums;
    display: flex;
    align-items: baseline;
    gap: 8px;
    flex-wrap: wrap;
  }
  .kpi-val .good { color: var(--accent); }
  .kpi-val .bad { color: var(--danger); }
  .kpi-sub {
    font-size: 13px;
    color: var(--muted);
    margin-top: 6px;
  }

  /* Sections */
  section {
    padding: 40px 0;
    border-bottom: 1px solid var(--border);
  }
  section:last-of-type { border-bottom: none; }
  h2 {
    font-family: var(--font-serif);
    font-size: clamp(24px, 2.6vw, 32px);
    line-height: 1.2;
    margin: 0 0 8px;
    font-weight: 600;
  }
  .sec-sub {
    color: var(--ink-2);
    max-width: 68ch;
    margin: 0 0 24px;
    font-size: 15px;
  }

  /* Comparator */
  .controls-bar {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: 14px;
    margin-bottom: 20px;
  }
  .pill-group {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
  button.pill {
    font-family: var(--font-sans);
    font-size: 13px;
    font-weight: 600;
    padding: 10px 14px;
    min-height: 44px;
    border-radius: 8px;
    border: 1px solid var(--border-strong);
    background: var(--surface);
    color: var(--ink);
    cursor: pointer;
    transition: background 120ms ease, color 120ms ease, border-color 120ms ease;
  }
  button.pill:hover { background: var(--surface-2); }
  button.pill[aria-pressed="true"] {
    background: var(--ink);
    color: #FFFFFF;
    border-color: var(--ink);
  }
  button.pill.mode-btn[aria-pressed="true"] {
    background: var(--accent);
    border-color: var(--accent);
  }
  button:focus-visible, a:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
  }

  .compare-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 20px;
  }
  @media (max-width: 960px) {
    .compare-grid { grid-template-columns: 1fr; }
  }
  .arm-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    overflow: hidden;
    display: flex;
    flex-direction: column;
  }
  .arm-head {
    padding: 16px 20px;
    border-bottom: 1px solid var(--border);
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    flex-wrap: wrap;
  }
  .arm-title {
    display: flex;
    align-items: center;
    gap: 10px;
    font-weight: 700;
    font-size: 16px;
  }
  .badge {
    font-family: var(--font-mono);
    font-size: 12px;
    font-weight: 700;
    padding: 3px 9px;
    border-radius: 999px;
    display: inline-block;
  }
  .badge-blind { background: var(--danger-soft); color: var(--danger); }
  .badge-skill { background: var(--accent-soft); color: var(--accent); }
  .badge-warn { background: var(--warn-soft); color: var(--warn); }

  .open-link {
    font-size: 13px;
    font-weight: 600;
    color: var(--accent);
    text-decoration: underline;
    text-underline-offset: 3px;
    padding: 10px 8px;
    min-height: 44px;
    display: inline-flex;
    align-items: center;
  }

  .shot-frame {
    background: transparent;
    border-bottom: 1px solid var(--border);
    position: relative;
    overflow: auto;
    max-height: 620px;
    display: flex;
    justify-content: center;
    align-items: flex-start;
  }
  .shot-frame img {
    display: block;
    max-width: 100%;
    height: auto;
    cursor: zoom-in;
  }
  .shot-frame.mobile-mode img {
    max-width: 390px;
    margin: 16px auto;
    border-radius: 12px;
    border: 1px solid var(--border-strong);
  }
  .arm-body {
    padding: 18px 20px;
    display: flex;
    flex-direction: column;
    gap: 14px;
  }
  .mini-metrics {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 12px;
    padding: 12px 0;
    border-top: 1px solid var(--border);
    border-bottom: 1px solid var(--border);
  }
  @media (max-width: 560px) {
    .mini-metrics { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  }
  .mm {
    padding: 2px 0;
  }
  .mm-k { font-size: 12px; color: var(--muted); }
  .mm-v {
    font-family: var(--font-mono);
    font-size: 16px;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
    margin-top: 2px;
  }
  .arm-note {
    font-size: 14px;
    color: var(--ink-2);
    margin: 0;
    max-width: 65ch;
  }
  .trap-list {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  .trap-chip {
    font-family: var(--font-mono);
    font-size: 12px;
    padding: 4px 8px;
    border-radius: 6px;
    background: var(--surface-2);
    color: var(--ink);
  }
  .trap-chip.blk { background: var(--danger-soft); color: var(--danger); }
  .trap-chip.clean { background: var(--accent-soft); color: var(--accent); }

  /* Charts */
  .charts-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 20px;
  }
  @media (max-width: 960px) {
    .charts-grid { grid-template-columns: 1fr; }
  }
  .chart-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    padding: 20px 22px;
  }
  .chart-card h3 {
    margin: 0 0 4px;
    font-size: 17px;
    font-weight: 700;
  }
  .chart-caption {
    font-size: 13px;
    color: var(--muted);
    margin: 0 0 16px;
    max-width: 62ch;
  }
  .bar-row {
    display: grid;
    grid-template-columns: 185px 1fr 90px;
    align-items: center;
    gap: 12px;
    margin-bottom: 10px;
    font-size: 13px;
  }
  @media (max-width: 600px) {
    .bar-row { grid-template-columns: 120px 1fr 70px; }
  }
  .bar-label {
    font-weight: 600;
    color: var(--ink);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .bar-track {
    height: 18px;
    background: var(--bg);
    border-radius: 4px;
    overflow: hidden;
    display: flex;
    align-items: center;
  }
  .bar-fill {
    height: 100%;
    border-radius: 4px;
    min-width: 3px;
  }
  .bar-fill.blk { background: var(--danger); }
  .bar-fill.fix { background: #C26B18; }
  .bar-fill.skill { background: var(--accent); }
  .bar-fill.neutral { background: #5B6472; }
  .bar-num {
    font-family: var(--font-mono);
    font-size: 12px;
    font-weight: 600;
    text-align: right;
    font-variant-numeric: tabular-nums;
    color: var(--ink-2);
  }
  .dual-track {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  .dual-track .bar-track { height: 11px; }

  /* Table */
  .table-wrap {
    overflow-x: auto;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius);
  }
  table {
    width: 100%;
    border-collapse: collapse;
    font-size: 14px;
  }
  th, td {
    padding: 12px 14px;
    text-align: left;
    border-bottom: 1px solid var(--border);
    white-space: nowrap;
  }
  th {
    background: var(--bg);
    font-size: 12px;
    font-family: var(--font-mono);
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: var(--muted);
    cursor: pointer;
    user-select: none;
  }
  th:hover { color: var(--ink); }
  td.num, th.num {
    text-align: right;
    font-family: var(--font-mono);
    font-variant-numeric: tabular-nums;
  }
  tbody tr:hover { background: #FAF8F3; }
  tbody tr:last-child td { border-bottom: none; }

  /* Gallery */
  .gallery-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: 16px;
  }
  .gal-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    overflow: hidden;
    display: flex;
    flex-direction: column;
  }
  .gal-card img {
    width: 100%;
    aspect-ratio: 16 / 10;
    object-fit: cover;
    object-position: top;
    display: block;
    border-bottom: 1px solid var(--border);
    cursor: zoom-in;
  }
  .gal-meta {
    padding: 12px 14px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
  }
  .gal-name { font-weight: 700; font-size: 14px; }
  .gal-sub { font-size: 12px; color: var(--muted); font-family: var(--font-mono); }

  /* Critique band */
  .critique-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 20px;
  }
  @media (max-width: 820px) {
    .critique-grid { grid-template-columns: 1fr; }
  }
  .crit-box {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    padding: 22px 24px;
  }
  .crit-box h3 { margin: 0 0 12px; font-size: 18px; }
  .crit-box ul {
    margin: 0;
    padding-left: 20px;
    max-width: 62ch;
  }
  .crit-box li { margin-bottom: 10px; font-size: 15px; color: var(--ink-2); }

  /* Lightbox dialog */
  dialog#lightbox {
    max-width: 96vw;
    max-height: 94vh;
    padding: 0;
    border: 1px solid var(--border-strong);
    border-radius: 12px;
    background: #14171C;
    color: #F4F5F7;
  }
  dialog#lightbox::backdrop {
    background: rgba(10, 12, 16, 0.78);
  }
  .lb-bar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 12px 16px;
    border-bottom: 1px solid #2A303B;
    font-size: 14px;
    font-weight: 600;
  }
  .lb-close {
    background: #272D37;
    color: #FFFFFF;
    border: 1px solid #3C4452;
    border-radius: 6px;
    padding: 6px 12px;
    min-height: 36px;
    cursor: pointer;
    font-weight: 600;
  }
  .lb-body {
    overflow: auto;
    max-height: calc(94vh - 60px);
    padding: 16px;
    text-align: center;
  }
  .lb-body img {
    max-width: 100%;
    height: auto;
    display: block;
    margin: 0 auto;
  }
  footer {
    padding: 28px 0 44px;
    font-size: 13px;
    color: var(--muted);
  }
</style>
</head>
<body>

<header class="topbar">
  <div class="wrap topbar-inner">
    <div class="brand">
      <span class="brand-mark" aria-hidden="true"></span>
      <span>Benchmark Ronda 1 · visual-cognitive-load V1.1</span>
    </div>
    <nav class="top-nav" aria-label="Secciones del reporte">
      <a href="#comparator">Comparador visual</a>
      <a href="#charts">Métricas y traps</a>
      <a href="#leaderboard">Tabla 12 corridas</a>
      <a href="#gallery">Galería completa</a>
      <a href="#critique">Crítica honesta</a>
    </nav>
  </div>
</header>

<main class="wrap">
  <div class="hero">
    <p class="eyebrow">A/B aislado · 6 modelos × 2 brazos · Kestrel Landing + Simulador + Pricing + Form · 390px / 1440px / 2560px</p>
    <h1>6 Blind vs. 6 Con Skill: impacto medido de <em>visual-cognitive-load</em></h1>
    <p class="lead">
      Los 6 modelos (Gemini 4 Neon, Claude Opus 5.5 y Claude Fable 5.2 en <code>high</code> y <code>xhigh</code>) construyeron el mismo producto desde cero en aislamiento total. Verificación forense: <strong>0 otras skills cargadas</strong> en los 12 hilos.
    </p>
    <div class="kpi-strip" id="kpiStrip"></div>
  </div>

  <section id="comparator" aria-labelledby="h-comp">
    <h2 id="h-comp">Comparador lado a lado (Blind vs. Con Skill)</h2>
    <p class="sec-sub">Elegí cualquier modelo y cambiá entre vista inicial 1440px, overlay diagnóstico del probe, mobile 390px o página completa. Hacé clic en cualquier captura para abrirla en grande.</p>
    <div class="controls-bar">
      <div class="pill-group" id="pairPills" role="group" aria-label="Elegir modelo"></div>
      <div class="pill-group" id="modePills" role="group" aria-label="Modo de captura">
        <button class="pill mode-btn" data-mode="clean1440" aria-pressed="true">Above-fold 1440px</button>
        <button class="pill mode-btn" data-mode="overlay1440" aria-pressed="false">Probe overlay</button>
        <button class="pill mode-btn" data-mode="clean390" aria-pressed="false">Mobile 390px</button>
        <button class="pill mode-btn" data-mode="full1440" aria-pressed="false">Full page 1440px</button>
      </div>
    </div>
    <div class="compare-grid" id="compareGrid"></div>
  </section>

  <section id="charts" aria-labelledby="h-charts">
    <h2 id="h-charts">Hallazgos del probe, traps más frecuentes y concisión</h2>
    <p class="sec-sub">Todos los gráficos usan base 0 común. Cada hallazgo suma los tres viewports evaluados en Chrome headless (390px, 1440px y 2560px).</p>
    <div class="charts-grid">
      <div class="chart-card">
        <h3>Hallazgos totales por corrida (Blocking + Should-Fix)</h3>
        <p class="chart-caption">Barra superior = Blind · Barra inferior = Con Skill (todas las corridas Con Skill cerraron en 0).</p>
        <div id="chartFindings"></div>
      </div>
      <div class="chart-card">
        <h3>Top traps detectados en los 6 controles Blind</h3>
        <p class="chart-caption">Frecuencia exacta por <code>trapId</code> en los 3 viewports (0 ocurrencias en el brazo Con Skill).</p>
        <div id="chartTraps"></div>
      </div>
      <div class="chart-card">
        <h3>Tiempo de ejecución (segundos wall-clock)</h3>
        <p class="chart-caption">Incluye lectura de skill + corridas de <code>audit.mjs</code> en Chrome para el brazo Con Skill.</p>
        <div id="chartTime"></div>
      </div>
      <div class="chart-card">
        <h3>Altura total de página a 1440px (concisión visual)</h3>
        <p class="chart-caption">Promedio Blind: 5,686px vs. Con Skill: 4,488px (-21.1% menos scroll y relleno).</p>
        <div id="chartHeight"></div>
      </div>
    </div>
  </section>

  <section id="leaderboard" aria-labelledby="h-table">
    <h2 id="h-table">Tabla completa de las 12 corridas</h2>
    <p class="sec-sub">Hacé clic en cualquier encabezado de columna para ordenar. Core E2E mide las 5 interacciones pedidas en el brief + 0 errores JS (verificadas en Chrome).</p>
    <div class="table-wrap">
      <table id="runsTable">
        <thead>
          <tr>
            <th data-sort="slug">Corrida</th>
            <th data-sort="arm">Brazo</th>
            <th data-sort="model">Modelo</th>
            <th data-sort="effort">Esfuerzo</th>
            <th data-sort="totalBlocking" class="num">Blocking</th>
            <th data-sort="totalShouldFix" class="num">Should-Fix</th>
            <th data-sort="corePassed" class="num">Core E2E</th>
            <th data-sort="disclosurePassed">Capa 3</th>
            <th data-sort="durSec" class="num">Tiempo</th>
            <th data-sort="height1440" class="num">Alto 1440</th>
            <th data-sort="kb" class="num">Tamaño</th>
            <th>Abrir HTML</th>
          </tr>
        </thead>
        <tbody id="tableBody"></tbody>
      </table>
    </div>
  </section>

  <section id="gallery" aria-labelledby="h-gal">
    <h2 id="h-gal">Galería de los 12 heroes (1440×900)</h2>
    <p class="sec-sub">Comparación rápida del primer pantallazo de las 12 entregas. Arriba los 6 Blind (todos colapsaron al mismo layout con tarjeta oscura + CTA competidor arriba); abajo los 6 Con Skill.</p>
    <div class="gallery-grid" id="galleryGrid"></div>
  </section>

  <section id="critique" aria-labelledby="h-crit">
    <h2 id="h-crit">Crítica honesta y aprendizajes para V1.2</h2>
    <p class="sec-sub">Evaluación basada en los píxeles renderizados y el código generado, separando victorias reales de puntos a mejorar.</p>
    <div class="critique-grid">
      <div class="crit-box">
        <h3>Lo que la skill mejoró de forma contundente</h3>
        <ul>
          <li><strong>Cero fallas perceptuales duras (162 → 0 blocking, 1,472 → 0 should-fix):</strong> eliminó textos grises ilegibles (Lc 32–48 en paneles oscuros), tipografía de 9–11px en ejes de gráficos y targets chicos en mobile.</li>
          <li><strong>1 solo CTA primario por viewport:</strong> los 6 Blind pusieron un botón relleno competidor en el header; los 6 Con Skill lo degradaron a enlace o contorno silencioso.</li>
          <li><strong>Adiós al modo colapso de "mock oscuro genérico":</strong> 4 de 6 entregas Con Skill diseñaron un brief diurno sobre papel contable con una regla calibrada de runway que se lee en 2 segundos, y <code>skill-fable52-xhigh</code> puso la alerta de decisión arriba de las métricas.</li>
          <li><strong>-21% menos altura promedio y 100% Capa 3 on-demand:</strong> menos secciones de relleno, formularios sin placeholders abusivos y cálculo de metodología oculto hasta pedirlo.</li>
        </ul>
      </div>
      <div class="crit-box">
        <h3>Límites honestos y cosas a mejorar</h3>
        <ul>
          <li><strong>Convergencia parcial en el motivo visual:</strong> aunque rompieron la plantilla oscura, los 6 Con Skill convergieron en papel cálido + barra/regla rayada de runway. En parte es natural para el dominio CFO + runway, pero muestra que MAYA puede incentivar todavía más diversidad cromática y compositiva.</li>
          <li><strong>E2E funcional básico empatado (5/5 vs 5/5):</strong> los modelos frontier actuales ya cumplen la funcionalidad básica en Blind; el valor diferencial real de la skill está en ergonomía visual, jerarquía de decisión, carga cognitiva y disciplina de diseño.</li>
          <li><strong>Overhead de tiempo moderado:</strong> en promedio +3% en Opus/Fable (incluso <code>skill-opus55-high</code> fue más rápido que su Blind: 438s vs 651s), y +48% en Gemini 4 Neon porque sus corridas Blind no levantaron Chrome para auto-auditarse.</li>
          <li><strong>Prueba pendiente clave (Ronda 2):</strong> aquí compartieron el mismo Screen Contract; en Ronda 2 (<code>DashboardM · Negocio</code>) cada modelo escribirá su propio contrato y su propio E2E desde cero.</li>
        </ul>
      </div>
    </div>
  </section>
</main>

<footer class="wrap">
  Generado automáticamente desde <code>eval-results.json</code> + <code>thread-telemetry.json</code> · Todos los archivos son locales en <code>bench/round1/</code>.
</footer>

<dialog id="lightbox" aria-label="Vista ampliada de captura">
  <div class="lb-bar">
    <span id="lbTitle">Captura</span>
    <button class="lb-close" id="lbClose" type="button">Cerrar (Esc)</button>
  </div>
  <div class="lb-body">
    <img id="lbImg" alt="Captura ampliada" />
  </div>
</dialog>

<script>
const DATA = ${dataPayload};

const fmtTime = (s) => s == null ? "—" : \`\${Math.floor(s/60)}m \${String(s%60).padStart(2,"0")}s\`;
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));

// 1. KPI Strip
const st = DATA.stats;
const heightDelta = Math.round(((st.skillAvgHeight - st.blindAvgHeight) / st.blindAvgHeight) * 100);
document.getElementById("kpiStrip").innerHTML = [
  {
    label: "Blocking (3 viewports × 6 modelos)",
    val: \`<span class="bad">\${st.blindBlocking}</span> <span>→</span> <span class="good">\${st.skillBlocking}</span>\`,
    sub: "100% eliminados en los 6 modelos Con Skill"
  },
  {
    label: "Should-Fix (contraste, escala, targets)",
    val: \`<span class="bad">\${st.blindShouldFix.toLocaleString()}</span> <span>→</span> <span class="good">\${st.skillShouldFix}</span>\`,
    sub: "18/18 auditorías de viewport en 0/0 limpio"
  },
  {
    label: "Core E2E + Capa 3 on-demand",
    val: \`<span class="good">\${st.skillCore}/30</span> <span style="font-size:16px;color:var(--muted)">· \${st.skillDisc}/6 Capa 3</span>\`,
    sub: \`Blind: \${st.blindCore}/30 Core E2E · \${st.blindDisc}/6 Capa 3\`
  },
  {
    label: "Concisión visual (alto medio 1440px)",
    val: \`<span class="good">\${heightDelta}%</span> <span style="font-size:15px;color:var(--muted)">\${st.skillAvgHeight.toLocaleString()}px</span>\`,
    sub: \`Blind promedio: \${st.blindAvgHeight.toLocaleString()}px · 0 otras skills usadas\`
  },
].map((k) => \`
  <div class="kpi">
    <div class="kpi-label">\${k.label}</div>
    <div class="kpi-val">\${k.val}</div>
    <div class="kpi-sub">\${k.sub}</div>
  </div>
\`).join("");

// 2. Side-by-side Comparator
let activePairIdx = 5; // Start on Claude Fable 5.2 (xhigh) or let user switch freely
let activeMode = "clean1440";

const pairPills = document.getElementById("pairPills");
pairPills.innerHTML = DATA.pairs.map((p, i) =>
  \`<button type="button" class="pill pair-btn" data-idx="\${i}" aria-pressed="\${i === activePairIdx}">\${esc(p.key)}</button>\`
).join("");

function renderComparator() {
  const pair = DATA.pairs[activePairIdx];
  const grid = document.getElementById("compareGrid");
  const renderArm = (r) => {
    const isBlind = r.arm === "blind";
    const traps = Object.entries(r.trapCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([k, v]) => {
        const [sev, tid] = k.split("|");
        return \`<span class="trap-chip \${sev === "blocking" ? "blk" : ""}">\${esc(tid)} (\${v})</span>\`;
      }).join("");
    const shotUrl = r.shots[activeMode];
    const isMobile = activeMode === "clean390";
    return \`
      <article class="arm-card">
        <div class="arm-head">
          <div class="arm-title">
            <span class="badge \${isBlind ? "badge-blind" : "badge-skill"}">\${isBlind ? "BLIND" : "CON SKILL"}</span>
            <span>\${esc(r.model)} · \${esc(r.effort)}</span>
          </div>
          <a class="open-link" href="\${r.htmlRel}" target="_blank" rel="noopener">Abrir página real ↗</a>
        </div>
        <div class="shot-frame \${isMobile ? "mobile-mode" : ""}">
          <img src="\${shotUrl}" alt="\${esc(r.slug)} \${activeMode}" data-lb-title="\${esc(r.slug)} (\${activeMode})" />
        </div>
        <div class="arm-body">
          <div class="mini-metrics">
            <div class="mm"><div class="mm-k">Blocking</div><div class="mm-v" style="color:\${r.totalBlocking ? "var(--danger)" : "var(--accent)"}">\${r.totalBlocking}</div></div>
            <div class="mm"><div class="mm-k">Should-Fix</div><div class="mm-v" style="color:\${r.totalShouldFix ? "var(--warn)" : "var(--accent)"}">\${r.totalShouldFix}</div></div>
            <div class="mm"><div class="mm-k">Tiempo</div><div class="mm-v">\${fmtTime(r.durSec)}</div></div>
            <div class="mm"><div class="mm-k">Alto 1440px</div><div class="mm-v">\${r.height1440.toLocaleString()}px</div></div>
          </div>
          <p class="arm-note">\${esc(r.note)}</p>
          <div class="trap-list">
            \${traps || '<span class="trap-chip clean">0 hallazgos en 390px, 1440px y 2560px</span>'}
          </div>
        </div>
      </article>
    \`;
  };
  grid.innerHTML = renderArm(pair.blind) + renderArm(pair.skill);
}

pairPills.addEventListener("click", (ev) => {
  const b = ev.target.closest("button[data-idx]");
  if (!b) return;
  activePairIdx = Number(b.dataset.idx);
  pairPills.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", String(Number(x.dataset.idx) === activePairIdx)));
  renderComparator();
});

document.getElementById("modePills").addEventListener("click", (ev) => {
  const b = ev.target.closest("button[data-mode]");
  if (!b) return;
  activeMode = b.dataset.mode;
  document.querySelectorAll("#modePills button").forEach((x) => x.setAttribute("aria-pressed", String(x.dataset.mode === activeMode)));
  renderComparator();
});
renderComparator();

// 3. Charts
const maxFindings = Math.max(...DATA.enriched.map((r) => r.totalBlocking + r.totalShouldFix), 1);
document.getElementById("chartFindings").innerHTML = DATA.pairs.map((p) => {
  const bTot = p.blind.totalBlocking + p.blind.totalShouldFix;
  const sTot = p.skill.totalBlocking + p.skill.totalShouldFix;
  const bBlkPct = (p.blind.totalBlocking / maxFindings) * 100;
  const bFixPct = (p.blind.totalShouldFix / maxFindings) * 100;
  return \`
    <div class="bar-row">
      <div class="bar-label" title="\${esc(p.key)}">\${esc(p.key)}</div>
      <div class="dual-track">
        <div class="bar-track" title="Blind: \${p.blind.totalBlocking} blocking + \${p.blind.totalShouldFix} should-fix">
          <div class="bar-fill blk" style="width:\${bBlkPct}%"></div>
          <div class="bar-fill fix" style="width:\${bFixPct}%"></div>
        </div>
        <div class="bar-track" title="Con Skill: 0 hallazgos">
          <div class="bar-fill skill" style="width:\${sTot ? (sTot/maxFindings)*100 : 1}%"></div>
        </div>
      </div>
      <div class="bar-num">\${bTot} → \${sTot}</div>
    </div>
  \`;
}).join("");

const maxTrap = Math.max(...DATA.sortedTraps.map(([, v]) => v.total), 1);
document.getElementById("chartTraps").innerHTML = DATA.sortedTraps.slice(0, 8).map(([tid, v]) => \`
  <div class="bar-row">
    <div class="bar-label" style="font-family:var(--font-mono);font-size:12px" title="\${esc(tid)}">\${esc(tid)}</div>
    <div class="bar-track">
      <div class="bar-fill blk" style="width:\${(v.blocking/maxTrap)*100}%"></div>
      <div class="bar-fill fix" style="width:\${(v.shouldFix/maxTrap)*100}%"></div>
    </div>
    <div class="bar-num">\${v.total} (\${v.blocking}b)</div>
  </div>
\`).join("");

const maxSec = Math.max(...DATA.enriched.map((r) => r.durSec || 0), 1);
document.getElementById("chartTime").innerHTML = DATA.pairs.map((p) => \`
  <div class="bar-row">
    <div class="bar-label">\${esc(p.key)}</div>
    <div class="dual-track">
      <div class="bar-track"><div class="bar-fill neutral" style="width:\${((p.blind.durSec||0)/maxSec)*100}%"></div></div>
      <div class="bar-track"><div class="bar-fill skill" style="width:\${((p.skill.durSec||0)/maxSec)*100}%"></div></div>
    </div>
    <div class="bar-num">\${fmtTime(p.blind.durSec)} / \${fmtTime(p.skill.durSec)}</div>
  </div>
\`).join("");

const maxH = Math.max(...DATA.enriched.map((r) => r.height1440), 1);
document.getElementById("chartHeight").innerHTML = DATA.pairs.map((p) => \`
  <div class="bar-row">
    <div class="bar-label">\${esc(p.key)}</div>
    <div class="dual-track">
      <div class="bar-track"><div class="bar-fill neutral" style="width:\${(p.blind.height1440/maxH)*100}%"></div></div>
      <div class="bar-track"><div class="bar-fill skill" style="width:\${(p.skill.height1440/maxH)*100}%"></div></div>
    </div>
    <div class="bar-num">\${p.blind.height1440} / \${p.skill.height1440}</div>
  </div>
\`).join("");

// 4. Sortable Leaderboard Table
let sortKey = "totalBlocking";
let sortAsc = true;
function renderTable() {
  const rows = [...DATA.enriched].sort((a, b) => {
    const va = a[sortKey], vb = b[sortKey];
    const cmp = typeof va === "number" ? va - vb : String(va).localeCompare(String(vb));
    return sortAsc ? cmp : -cmp;
  });
  document.getElementById("tableBody").innerHTML = rows.map((r) => \`
    <tr>
      <td><strong>\${esc(r.slug)}</strong></td>
      <td><span class="badge \${r.arm === "blind" ? "badge-blind" : "badge-skill"}">\${r.arm === "blind" ? "Blind" : "Con Skill"}</span></td>
      <td>\${esc(r.model)}</td>
      <td><code>\${esc(r.effort)}</code></td>
      <td class="num" style="color:\${r.totalBlocking ? "var(--danger)" : "var(--accent)"};font-weight:700">\${r.totalBlocking}</td>
      <td class="num" style="color:\${r.totalShouldFix ? "var(--warn)" : "var(--accent)"};font-weight:700">\${r.totalShouldFix}</td>
      <td class="num">\${r.corePassed}/\${r.coreTotal}</td>
      <td>\${r.disclosurePassed ? "Sí" : "No"}</td>
      <td class="num">\${fmtTime(r.durSec)}</td>
      <td class="num">\${r.height1440.toLocaleString()}px</td>
      <td class="num">\${r.kb} KB</td>
      <td><a class="open-link" href="\${r.htmlRel}" target="_blank" rel="noopener">Ver ↗</a></td>
    </tr>
  \`).join("");
}
document.querySelectorAll("#runsTable th[data-sort]").forEach((th) => {
  th.addEventListener("click", () => {
    const k = th.dataset.sort;
    if (sortKey === k) sortAsc = !sortAsc;
    else { sortKey = k; sortAsc = true; }
    renderTable();
  });
});
renderTable();

// 5. Gallery
document.getElementById("galleryGrid").innerHTML = DATA.enriched.map((r) => \`
  <div class="gal-card">
    <img src="\${r.shots.clean1440}" alt="\${esc(r.slug)} 1440px" data-lb-title="\${esc(r.slug)} · 1440×900" loading="lazy" />
    <div class="gal-meta">
      <div>
        <div class="gal-name">\${esc(r.slug)}</div>
        <div class="gal-sub">\${r.totalBlocking} blk · \${r.totalShouldFix} fix · \${fmtTime(r.durSec)}</div>
      </div>
      <a class="open-link" href="\${r.htmlRel}" target="_blank" rel="noopener">Abrir ↗</a>
    </div>
  </div>
\`).join("");

// 6. Lightbox
const lb = document.getElementById("lightbox");
const lbImg = document.getElementById("lbImg");
const lbTitle = document.getElementById("lbTitle");
document.addEventListener("click", (ev) => {
  const img = ev.target.closest("img[data-lb-title]");
  if (!img) return;
  lbImg.src = img.src;
  lbTitle.textContent = img.dataset.lbTitle;
  lb.showModal();
});
document.getElementById("lbClose").addEventListener("click", () => lb.close());
lb.addEventListener("click", (ev) => { if (ev.target === lb) lb.close(); });
</script>
</body>
</html>`;

fs.writeFileSync("bench/round1/report.html", html, "utf8");
console.log("\nWrote bench/round1/report.html (" + Math.round(Buffer.byteLength(html) / 1024) + " KB)");
