import { spawn } from 'node:child_process';
import fs from 'node:fs';
import net from 'node:net';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const HTML_PATH = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), 'index.html');
const FILE_URL = pathToFileURL(HTML_PATH).href;

function getFreePort() {
  return new Promise((resolve, reject) => {
    const srv = net.createServer();
    srv.unref();
    srv.on('error', reject);
    srv.listen(0, '127.0.0.1', () => {
      const { port } = srv.address();
      srv.close(() => resolve(port));
    });
  });
}

async function waitForPageTarget(port, timeoutMs = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json/list`);
      if (res.ok) {
        const targets = await res.json();
        const page = targets.find((t) => t.type === 'page' && t.webSocketDebuggerUrl);
        if (page) return page;
      }
    } catch {
      // Retry until Chrome debugging endpoint is ready
    }
    await new Promise((r) => setTimeout(r, 120));
  }
  throw new Error(`Chrome CDP endpoint on port ${port} did not become ready within ${timeoutMs}ms`);
}

class CDPClient {
  constructor(wsUrl) {
    this.wsUrl = wsUrl;
    this.ws = null;
    this.id = 0;
    this.pending = new Map();
    this.listeners = new Map();
  }

  async connect() {
    this.ws = new WebSocket(this.wsUrl);
    await new Promise((resolve, reject) => {
      this.ws.addEventListener('open', resolve, { once: true });
      this.ws.addEventListener('error', (err) => reject(err), { once: true });
    });
    this.ws.addEventListener('message', (evt) => {
      const msg = JSON.parse(evt.data);
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(`CDP ${msg.error.code}: ${msg.error.message}`));
        else resolve(msg.result);
      } else if (msg.method && this.listeners.has(msg.method)) {
        for (const fn of this.listeners.get(msg.method)) fn(msg.params);
      }
    });
  }

  on(method, fn) {
    if (!this.listeners.has(method)) this.listeners.set(method, []);
    this.listeners.get(method).push(fn);
  }

  send(method, params = {}) {
    const id = ++this.id;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  async eval(expression) {
    const res = await this.send('Runtime.evaluate', {
      expression: `(async () => { ${expression} })()`,
      awaitPromise: true,
      returnByValue: true
    });
    if (res.exceptionDetails) {
      throw new Error(`Eval exception: ${res.exceptionDetails.text || JSON.stringify(res.exceptionDetails)}`);
    }
    return res.result ? res.result.value : undefined;
  }

  async close() {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      this.ws.close();
    }
  }
}

function assert(cond, msg) {
  if (!cond) throw new Error(`Assertion failed: ${msg}`);
}

async function setViewport(cdp, width, height, mobile = false) {
  await cdp.send('Emulation.setDeviceMetricsOverride', {
    width,
    height,
    deviceScaleFactor: mobile ? 2 : 1,
    mobile
  });
  await cdp.eval(`window.dispatchEvent(new Event('resize')); await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));`);
}

async function navigateFresh(cdp) {
  const loadDone = new Promise((resolve) => {
    const handler = () => resolve();
    cdp.on('Page.loadEventFired', handler);
  });
  await cdp.send('Page.navigate', { url: FILE_URL });
  await loadDone;
  await cdp.eval(`await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));`);
}

async function run() {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'dm-e2e-'));
  const port = await getFreePort();
  const chrome = spawn(CHROME_PATH, [
    '--headless=new',
    `--remote-debugging-port=${port}`,
    `--user-data-dir=${tmpDir}`,
    '--no-first-run',
    '--no-default-browser-check',
    '--disable-extensions',
    '--disable-background-networking',
    '--window-size=1440,900',
    'about:blank'
  ], { stdio: 'ignore' });

  const consoleErrors = [];
  const pageErrors = [];
  const results = [];
  let cdp = null;

  async function testCase(id, name, fn) {
    try {
      await fn();
      results.push({ id, name, ok: true });
      console.log(`PASS  ${id} — ${name}`);
    } catch (err) {
      results.push({ id, name, ok: false, error: err.message });
      console.error(`FAIL  ${id} — ${name}\n      ${err.message}`);
    }
  }

  try {
    const target = await waitForPageTarget(port);
    cdp = new CDPClient(target.webSocketDebuggerUrl);
    await cdp.connect();
    await cdp.send('Page.enable');
    await cdp.send('Runtime.enable');
    await cdp.send('Emulation.enable').catch(() => {});

    cdp.on('Runtime.consoleAPICalled', (evt) => {
      if (evt.type === 'error') {
        consoleErrors.push(evt.args.map((a) => a.value ?? a.description).join(' '));
      }
    });
    cdp.on('Runtime.exceptionThrown', (evt) => {
      pageErrors.push(evt.exceptionDetails?.text || 'Uncaught exception');
    });

    await setViewport(cdp, 1440, 900, false);
    await navigateFresh(cdp);

    // SC-01: Above-fold orientation, pace instrument, single primary CTA, zero overflow
    await testCase('SC-01', 'Above-fold pace, single primary CTA & zero overflow (390/1440/2560)', async () => {
      const data = await cdp.eval(`
        const paceText = document.getElementById('section-pace').innerText;
        const decEl = document.getElementById('section-decisions');
        const primaryBtns = decEl.querySelectorAll('.btn-primary');
        const focalTitle = decEl.querySelector('.decision-focal-title')?.innerText || '';
        const focalMetric = decEl.querySelector('.decision-focal-metric')?.innerText || '';
        return {
          paceText,
          primaryCount: primaryBtns.length,
          primaryText: primaryBtns[0]?.innerText.trim() || '',
          focalTitle,
          focalMetric
        };
      `);
      assert(data.paceText.includes('€84.600'), 'Missing €84.600 in pace');
      assert(data.paceText.includes('56,4 %'), 'Missing 56,4 % in pace');
      assert(data.paceText.includes('€90.000'), 'Missing €90.000 expected');
      assert(data.paceText.includes('60,0 %'), 'Missing 60,0 % expected');
      assert(data.paceText.includes('5.400') && data.paceText.includes('3,6 pts'), 'Missing pace gap −€5.400 / −3,6 pts');
      assert(data.primaryCount === 1, `Expected 1 primary CTA in decisions, found ${data.primaryCount}`);
      assert(data.primaryText.includes('Revisar desvío'), `Unexpected primary CTA text: ${data.primaryText}`);
      assert(data.focalTitle.includes('CPA de VSL') && data.focalMetric.includes('€742'), 'Focal decision not CPA de VSL €742');

      for (const [w, h, mob] of [[390, 844, true], [1440, 900, false], [2560, 1440, false]]) {
        await setViewport(cdp, w, h, mob);
        const ov = await cdp.eval(`return { sw: document.documentElement.scrollWidth, iw: window.innerWidth };`);
        assert(ov.sw <= ov.iw, `Horizontal overflow at ${w}px: scrollWidth=${ov.sw} > innerWidth=${ov.iw}`);
      }
      await setViewport(cdp, 1440, 900, false);
    });

    // SC-02: Period switcher (Oct 2026 calm state + 7d critical state + back to Nov)
    await testCase('SC-02', 'Period switching recalculates entire screen (Oct 2026 & Últimos 7 días)', async () => {
      await cdp.eval(`document.querySelector('[data-period="oct"]').click();`);
      const oct = await cdp.eval(`
        return {
          pace: document.getElementById('section-pace').innerText,
          dec: document.getElementById('section-decisions').innerText,
          kpis: document.getElementById('section-kpis').innerText,
          spread: document.getElementById('section-spread').innerText,
          health: document.getElementById('top-health-label').innerText
        };
      `);
      assert(oct.pace.includes('€142.800') && oct.pace.includes('98,5 %'), 'Oct pace mismatch');
      assert(oct.health.includes('13/16'), `Oct health expected 13/16, got ${oct.health}`);
      assert(oct.dec.includes('Estado calmo'), 'Oct should render calm state');
      assert(oct.kpis.includes('€139.200') && oct.kpis.includes('Completo') && oct.kpis.includes('€68.400'), 'Oct KPIs mismatch');
      assert(oct.spread.includes('4.100') && oct.spread.includes('Cero real'), 'Oct Tech €4.100 or Cero real missing');

      await cdp.eval(`document.querySelector('[data-period="7d"]').click();`);
      const w7 = await cdp.eval(`
        return {
          pace: document.getElementById('section-pace').innerText,
          dec: document.getElementById('section-decisions').innerText,
          kpis: document.getElementById('section-kpis').innerText
        };
      `);
      assert(w7.pace.includes('€28.900'), '7d facturación missing');
      assert(w7.dec.includes('€860') && w7.dec.includes('11 citas') && w7.dec.includes('4 ventas'), '7d decisions mismatch');
      assert(w7.kpis.includes('3,00×') && w7.kpis.includes('€803'), '7d ROAS/CPA red lines missing');

      await cdp.eval(`document.querySelector('[data-period="nov"]').click();`);
      const novRestored = await cdp.eval(`return document.getElementById('kpi-facturacion').innerText;`);
      assert(novRestored.includes('€84.600'), 'Returning to 1-18 Nov did not restore €84.600');
    });

    // SC-03: Deviation detail, silence 7d, reactivate, Escape focus restore
    await testCase('SC-03', 'Deviation detail, silence 7d, reactivate & Escape restores focus', async () => {
      await cdp.eval(`
        const btn = document.querySelector('[data-focus-id="focal-dev-btn"]');
        btn.focus();
        btn.click();
      `);
      const detail = await cdp.eval(`return document.getElementById('drawer-body').innerText;`);
      assert(detail.includes('retargeting') && detail.includes('12 nov'), 'Missing root cause explanation in CPA VSL detail');

      await cdp.eval(`document.querySelector('[data-action="silence-dev"][data-days="7"]').click();`);
      const afterSilence = await cdp.eval(`
        return {
          decText: document.getElementById('section-decisions').innerText,
          drawerText: document.getElementById('drawer-body').innerText
        };
      `);
      assert(!afterSilence.decText.includes('quema ~€3.550'), 'CPA VSL should leave active Decidir hoy after silence');
      assert(afterSilence.drawerText.includes('CPL Perfil') && afterSilence.drawerText.includes('Agendas de domingo') && afterSilence.drawerText.includes('CPA de VSL'), 'Silenced tab missing expected items');

      await cdp.eval(`document.querySelector('[data-silenced-id="cpa-vsl"] [data-action="reactivate-dev"]').click();`);
      const afterReactivate = await cdp.eval(`return document.getElementById('section-decisions').innerText;`);
      assert(afterReactivate.includes('CPA de VSL') && afterReactivate.includes('€742'), 'CPA VSL not restored after reactivate');

      await cdp.send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 });
      const closedState = await cdp.eval(`
        return {
          hidden: document.getElementById('drawer-backdrop').hidden,
          activeFocusId: document.activeElement?.getAttribute('data-focus-id') || null
        };
      `);
      assert(closedState.hidden === true, 'Escape did not close drawer');
      assert(closedState.activeFocusId === 'focal-dev-btn', `Focus not restored to focal-dev-btn, got ${closedState.activeFocusId}`);
    });

    // SC-04: Unmarked appointments queue (23 -> filter VSL 9 -> mark -> 22 live -> Undo -> 23)
    await testCase('SC-04', 'Unmarked appointments queue updates counters live + Undo', async () => {
      await cdp.eval(`document.querySelector('[data-focus-id="dec-appts-btn"]').click();`);
      const initialRows = await cdp.eval(`return document.querySelectorAll('.queue-item[data-appt-id]').length;`);
      assert(initialRows === 23, `Expected 23 pending appointments, got ${initialRows}`);

      await cdp.eval(`document.querySelector('[data-appt-filter="VSL"]').click();`);
      const vslRows = await cdp.eval(`return document.querySelectorAll('.queue-item[data-appt-id]').length;`);
      assert(vslRows === 9, `Expected 9 VSL appointments, got ${vslRows}`);

      await cdp.eval(`document.querySelector('[data-action="mark-appt"][data-outcome="Asistió"]').click();`);
      const afterMark = await cdp.eval(`
        return {
          decCount: document.getElementById('decision-appts-count')?.innerText || '',
          kpiNote: document.getElementById('kpi-appts-note')?.innerText || '',
          drawerTitle: document.getElementById('drawer-title')?.innerText || ''
        };
      `);
      assert(afterMark.decCount.includes('22 citas'), `Expected 22 citas in decisions, got ${afterMark.decCount}`);
      assert(afterMark.kpiNote.includes('22'), `Expected 22 in KPI agendas note, got ${afterMark.kpiNote}`);
      assert(afterMark.drawerTitle.includes('(22)'), `Expected (22) in drawer title, got ${afterMark.drawerTitle}`);

      await cdp.eval(`document.getElementById('btn-toast-undo').click();`);
      const afterUndo = await cdp.eval(`return document.getElementById('decision-appts-count').innerText;`);
      assert(afterUndo.includes('23 citas'), `Undo did not restore 23 citas, got ${afterUndo}`);
      await cdp.eval(`document.getElementById('drawer-close-btn').click();`);
    });

    // SC-05: Unpaid charges queue + NN/g blur-first validation + live Cobrado / ROAS unlock
    await testCase('SC-05', 'Pending payments NN/g blur-first validation & live recalculation', async () => {
      await cdp.eval(`document.querySelector('[data-focus-id="dec-payments-btn"]').click();`);
      const payRows = await cdp.eval(`return document.querySelectorAll('[data-pay-row]').length;`);
      assert(payRows === 7, `Expected 7 unpaid sales, got ${payRows}`);

      // Open manual form on pay-1 (Estudio Nexo €5.400) & test blur validation
      await cdp.eval(`document.querySelector('[data-action="open-manual-pay"][data-pay-id="pay-1"]').click();`);
      const invalidCheck = await cdp.eval(`
        const inp = document.getElementById('payment-amount-input');
        inp.value = '99999';
        inp.dispatchEvent(new Event('blur'));
        return {
          invalid: inp.getAttribute('aria-invalid'),
          preservedVal: inp.value,
          errHidden: document.getElementById('payment-amount-error').hidden,
          errText: document.getElementById('payment-amount-error').innerText
        };
      `);
      assert(invalidCheck.invalid === 'true', 'Blur validation did not set aria-invalid="true"');
      assert(invalidCheck.preservedVal === '99999', 'Validation cleared user input!');
      assert(invalidCheck.errHidden === false && invalidCheck.errText.includes('5.400'), 'Inline error missing guidance');

      // Now register full €5.400 via quick pay on pay-1
      await cdp.eval(`document.querySelector('[data-action="quick-pay"][data-pay-id="pay-1"]').click();`);
      const afterOne = await cdp.eval(`
        return {
          cobrado: document.getElementById('kpi-cobrado').innerText,
          cobradoPct: document.getElementById('kpi-cobrado-pct').innerText,
          pendingTotal: document.getElementById('pending-total-val').innerText,
          b1: document.getElementById('aging-b1').innerText,
          decPay: document.getElementById('decision-payments-count').innerText
        };
      `);
      assert(afterOne.cobrado.includes('€65.500'), `Cobrado expected €65.500, got ${afterOne.cobrado}`);
      assert(afterOne.cobradoPct.includes('77,4 %'), `Cobrado % expected 77,4 %, got ${afterOne.cobradoPct}`);
      assert(afterOne.pendingTotal.includes('€19.100'), `Pending expected €19.100, got ${afterOne.pendingTotal}`);
      assert(afterOne.b1.includes('€10.800'), `0-30d expected €10.800, got ${afterOne.b1}`);
      assert(afterOne.decPay.includes('6 ventas'), `Expected 6 ventas left, got ${afterOne.decPay}`);

      // Pay remaining 6 sales to verify Parcial disappears and ROAS sobre cobrado unlocks
      await cdp.eval(`
        for (let i = 0; i < 6; i++) {
          const btn = document.querySelector('[data-action="quick-pay"]');
          if (btn) btn.click();
        }
      `);
      const afterAll = await cdp.eval(`
        return {
          kpisText: document.getElementById('section-kpis').innerText,
          drawerText: document.getElementById('drawer-body').innerText
        };
      `);
      assert(afterAll.kpisText.includes('€84.600') && afterAll.kpisText.includes('Completo · 0 sin cargar') && afterAll.kpisText.includes('ROAS cobrado 3,76×'), 'Full payment did not remove Parcial or unlock ROAS sobre cobrado');
      assert(afterAll.drawerText.includes('Cobertura 100 %'), 'Drawer did not show complete state');

      // Reload fresh for clean baseline on remaining tests
      await navigateFresh(cdp);
    });

    // SC-06: 16 controls drawer filter & sort
    await testCase('SC-06', '16 controls matrix filters by status and sorts cleanly', async () => {
      await cdp.eval(`document.getElementById('btn-open-controls-top').click();`);
      const allCount = await cdp.eval(`return document.querySelectorAll('[data-control-status]').length;`);
      assert(allCount === 16, `Expected 16 controls, got ${allCount}`);

      await cdp.eval(`document.querySelector('[data-ctrl-filter="red"]').click();`);
      const redInfo = await cdp.eval(`
        const rows = [...document.querySelectorAll('[data-control-status]')];
        return { count: rows.length, text: rows.map(r => r.innerText).join(' | ') };
      `);
      assert(redInfo.count === 2 && redInfo.text.includes('CPA de VSL') && redInfo.text.includes('CPA global'), `Red filter mismatch: ${redInfo.text}`);

      await cdp.eval(`document.querySelector('[data-ctrl-filter="unevaluated"]').click();`);
      const unevalText = await cdp.eval(`return document.getElementById('controls-list-container').innerText;`);
      assert(unevalText.includes('ROAS sobre cobrado') && unevalText.includes('7 ventas'), 'Unevaluated control missing');

      await cdp.eval(`
        document.querySelector('[data-ctrl-filter="all"]').click();
        const sel = document.getElementById('controls-sort-select');
        sel.value = 'name';
        sel.dispatchEvent(new Event('change'));
      `);
      const firstSorted = await cdp.eval(`return document.querySelector('[data-control-status]').innerText;`);
      assert(firstSorted.startsWith('Agendas totales'), `A-Z sort expected Agendas totales first, got ${firstSorted}`);
      await cdp.eval(`document.getElementById('drawer-close-btn').click();`);
    });

    // SC-07: 9 KPIs & Data Honesty (— vs Parcial vs Cero real)
    await testCase('SC-07', '9 KPIs in 3 columns & Data Honesty (Tech — never €0)', async () => {
      const check = await cdp.eval(`
        const cols = document.querySelectorAll('.ledger-col').length;
        const entries = document.querySelectorAll('.kpi-entry').length;
        const techRow = document.querySelector('[data-waterfall="tech-missing"]');
        return {
          cols,
          entries,
          techText: techRow ? techRow.innerText : '',
          hasZeroEurTech: techRow ? /€\s*0\b|\b0\s*€/.test(techRow.querySelector('.wf-amount')?.innerText || '') : true
        };
      `);
      assert(check.cols === 3 && check.entries === 9, `Expected 3 columns and 9 KPIs, got ${check.cols}/${check.entries}`);
      assert(check.techText.includes('—') && check.techText.includes('Sin cargar'), 'Tech missing slot invalid');
      assert(check.hasZeroEurTech === false, 'Tech missing amount must never show €0');

      await cdp.eval(`document.querySelector('[data-focus-id="wf-tech-btn"]').click();`);
      const honestyText = await cdp.eval(`return document.getElementById('drawer-body').innerText;`);
      assert(honestyText.includes('Sin dato (—) ≠ Cero real'), 'Data honesty drawer explanation missing');
      await cdp.eval(`document.getElementById('drawer-close-btn').click();`);
    });

    // SC-08: Embudos Resumen vs Tabla detalle
    await testCase('SC-08', 'Embudos Perfil vs VSL summary and detail table toggle', async () => {
      const summary = await cdp.eval(`return document.getElementById('section-funnels').innerText;`);
      assert(summary.includes('€51.100') && summary.includes('4,82×') && summary.includes('+1.420'), 'Perfil summary data missing');
      assert(summary.includes('€29.900') && summary.includes('€742') && summary.includes('2,52×'), 'VSL summary data missing');
      assert(summary.includes('€3.600') && summary.includes('2 ventas sin embudo'), 'Unattributed strip missing');

      await cdp.eval(`document.querySelector('[data-funnel-view="table"]').click();`);
      const tableCheck = await cdp.eval(`
        const tbl = document.getElementById('funnels-detail-table');
        return { exists: !!tbl, text: tbl ? tbl.innerText : '' };
      `);
      assert(tableCheck.exists && tableCheck.text.includes('€51.100') && tableCheck.text.includes('€29.900') && tableCheck.text.includes('€3.600'), 'Detail table missing exact figures');
      await cdp.eval(`document.querySelector('[data-funnel-view="summary"]').click();`);
    });

    // SC-09: Evolución diaria metric switching & event annotations
    await testCase('SC-09', 'Evolución diaria switches 4 series and annotates 2 events', async () => {
      const init = await cdp.eval(`
        return {
          text: document.getElementById('section-evolution').innerText,
          pathD: document.getElementById('evolution-current-path')?.getAttribute('d') || '',
          total: document.getElementById('chart-total-label')?.innerText || ''
        };
      `);
      assert(init.text.includes('8 nov: Creativo VSL-04') && init.text.includes('12 nov: Subida ticket Perfil'), 'Missing business event annotations');
      assert(init.total.includes('€84.600'), `Expected €84.600 total, got ${init.total}`);

      const seenPaths = new Set([init.pathD]);
      for (const [metric, expectedTotal] of [['inversion', '€22.480'], ['ventas', '36 ventas'], ['agendas', '148 citas']]) {
        await cdp.eval(`document.querySelector('[data-chart-metric="${metric}"]').click();`);
        const cur = await cdp.eval(`
          return {
            pathD: document.getElementById('evolution-current-path')?.getAttribute('d') || '',
            total: document.getElementById('chart-total-label')?.innerText || ''
          };
        `);
        assert(cur.total.includes(expectedTotal), `Metric ${metric} expected ${expectedTotal}, got ${cur.total}`);
        assert(!seenPaths.has(cur.pathD) && cur.pathD.length > 10, `Metric ${metric} did not redraw SVG path`);
        seenPaths.add(cur.pathD);
      }
    });

    // SC-10: Agendas por procedencia + Quién creó la cita disclosure
    await testCase('SC-10', 'Agendas por procedencia bars & Quién creó la cita disclosure', async () => {
      const before = await cdp.eval(`
        return {
          text: document.getElementById('section-spread').innerText,
          expanded: document.getElementById('btn-toggle-creator').getAttribute('aria-expanded')
        };
      `);
      assert(before.text.includes('148 citas') && before.text.includes('Ads Perfil') && before.text.includes('Autosetter'), 'Agendas sources missing');
      assert(before.expanded === 'false', 'Creator breakdown should start collapsed');

      await cdp.eval(`document.getElementById('btn-toggle-creator').click();`);
      const after = await cdp.eval(`
        return {
          expanded: document.getElementById('btn-toggle-creator').getAttribute('aria-expanded'),
          panel: document.getElementById('creator-breakdown-panel')?.innerText || ''
        };
      `);
      assert(after.expanded === 'true', 'Creator disclosure did not expand');
      assert(after.panel.includes('94') && after.panel.includes('46') && after.panel.includes('8'), 'Creator breakdown figures 94/46/8 missing');
    });

    // SC-11: Theme switch (Grafito / Papel) & 390px touch targets
    await testCase('SC-11', 'Theme switch Grafito/Papel & mobile 390px touch target hygiene', async () => {
      const darkBg = await cdp.eval(`return getComputedStyle(document.body).backgroundColor;`);
      await cdp.eval(`document.getElementById('btn-theme-toggle').click();`);
      const lightInfo = await cdp.eval(`
        return {
          theme: document.documentElement.getAttribute('data-theme'),
          bg: getComputedStyle(document.body).backgroundColor
        };
      `);
      assert(lightInfo.theme === 'light' && lightInfo.bg !== darkBg, 'Light theme Papel did not apply');

      // Switch back to dark default and verify 390px touch targets on ALL visible interactive controls
      await cdp.eval(`document.getElementById('btn-theme-toggle').click();`);
      await setViewport(cdp, 390, 844, true);
      const touchCheck = await cdp.eval(`
        const btns = [...document.querySelectorAll('main button, header button')];
        const tooSmall = btns.filter(b => {
          const r = b.getBoundingClientRect();
          return r.width > 0 && r.height > 0 && (r.height < 44 || r.width < 44);
        }).map(b => ({ text: b.innerText.trim(), w: Math.round(b.getBoundingClientRect().width), h: Math.round(b.getBoundingClientRect().height) }));
        return { count: btns.length, tooSmall, sw: document.documentElement.scrollWidth, iw: window.innerWidth };
      `);
      assert(touchCheck.tooSmall.length === 0, `Touch targets < 44px on 390px: ${JSON.stringify(touchCheck.tooSmall)}`);
      assert(touchCheck.sw <= touchCheck.iw, `Overflow at 390px: ${touchCheck.sw} > ${touchCheck.iw}`);
      assert(consoleErrors.length === 0 && pageErrors.length === 0, `Console/page errors detected: ${JSON.stringify([...consoleErrors, ...pageErrors])}`);
    });

    const passed = results.filter((r) => r.ok).length;
    console.log(`\nE2E SUMMARY: ${passed}/${results.length} passed (${consoleErrors.length} console errors, ${pageErrors.length} page errors)`);
    if (passed !== results.length) process.exitCode = 1;
  } finally {
    if (cdp) await cdp.close().catch(() => {});
    chrome.kill();
    await new Promise((r) => setTimeout(r, 250));
    for (let attempt = 0; attempt < 5; attempt++) {
      try {
        fs.rmSync(tmpDir, { recursive: true, force: true });
        break;
      } catch {
        await new Promise((r) => setTimeout(r, 200));
      }
    }
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
