// Cognitive Load Bubble-Level DOM Probe (Zero Dependencies)
// Inject into any live page or run via `scripts/audit.mjs` and call:
//   window.__cognitiveProbe({ draw: false })
//
// Purpose: Objective telemetry, tagged by the layer where each finding is fixed.
// - Polish: APCA contrast, text size, effective hit areas, invisible boundaries,
//   ink alignment, reading measure, overflow.
// - Form: nesting depth, unlabeled controls.
// - Structure: heading scale, CTA competition, page outline, height in screens,
//   figures stated more than once.
// Never treats deliberate, motivated creative choices as errors — it acts strictly
// as a carpenter's bubble level to offload mechanical checks.

window.__cognitiveProbe = function (opts = {}) {
  const draw = opts.draw === true;
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const isTouch = window.matchMedia("(pointer: coarse)").matches || vw <= 520;
  const startScroll = { x: window.scrollX, y: window.scrollY };

  document.querySelectorAll("[data-cog-overlay]").forEach((n) => n.remove());

  // --- Color & APCA-W3 (0.0.98G-4g) Perceptual Contrast ---
  const parseRgba = (str) => {
    if (!str || str === "transparent") return { r: 0, g: 0, b: 0, a: 0 };
    const m = str.match(/rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)(?:[\s,/]+([\d.]+))?\s*\)/i);
    if (!m) return null;
    return { r: +m[1], g: +m[2], b: +m[3], a: m[4] === undefined ? 1 : +m[4] };
  };

  const composite = (fg, bg) => {
    const a = fg.a;
    return {
      r: fg.r * a + bg.r * (1 - a),
      g: fg.g * a + bg.g * (1 - a),
      b: fg.b * a + bg.b * (1 - a),
      a: 1,
    };
  };

  const effectiveBg = (el) => {
    const layers = [];
    for (let cur = el; cur && cur.nodeType === 1; cur = cur.parentElement) {
      const c = parseRgba(getComputedStyle(cur).backgroundColor);
      if (c && c.a > 0) {
        layers.push(c);
        if (c.a >= 0.999) break;
      }
    }
    let acc = { r: 255, g: 255, b: 255, a: 1 };
    for (let i = layers.length - 1; i >= 0; i--) acc = composite(layers[i], acc);
    return acc;
  };

  const srgbToY = ({ r, g, b }) => {
    const lin = (v) => Math.pow(v / 255, 2.4);
    let y = 0.2126729 * lin(r) + 0.7151522 * lin(g) + 0.072175 * lin(b);
    if (y < 0.022) y += Math.pow(0.022 - y, 1.414);
    return y;
  };

  // CIE L* (0..100) for dark-surface elevation steps where APCA loClip zeroes out
  const srgbToLstar = ({ r, g, b }) => {
    const lin = (v) => {
      const s = v / 255;
      return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    };
    const Y = 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
    return Y > 0.008856 ? 116 * Math.cbrt(Y) - 16 : 903.3 * Y;
  };

  const chroma = ({ r, g, b }) => Math.max(r, g, b) - Math.min(r, g, b);

  // Returns signed Lc (positive = dark text on light bg, negative = light text on dark bg)
  const apcaLc = (fg, bg) => {
    const f = fg.a < 1 ? composite(fg, bg) : fg;
    const Ytxt = srgbToY(f);
    const Ybg = srgbToY(bg);
    if (Math.abs(Ybg - Ytxt) < 0.0005) return 0;
    let sapc;
    if (Ybg > Ytxt) {
      sapc = (Math.pow(Ybg, 0.56) - Math.pow(Ytxt, 0.57)) * 1.14;
      if (sapc < 0.1) return 0;
      return +((sapc - 0.027) * 100).toFixed(1);
    } else {
      sapc = (Math.pow(Ybg, 0.65) - Math.pow(Ytxt, 0.62)) * 1.14;
      if (sapc > -0.1) return 0;
      return +((sapc + 0.027) * 100).toFixed(1);
    }
  };

  const boundaryContrast = (fg, bg) => {
    const f = fg.a < 1 ? composite(fg, bg) : fg;
    return {
      lc: Math.abs(apcaLc(f, bg)),
      dL: +Math.abs(srgbToLstar(f) - srgbToLstar(bg)).toFixed(1),
    };
  };

  const shown = (el) => {
    if (!el || el.nodeType !== 1) return false;
    if (el.closest('[aria-hidden="true"], .sr-only, [data-cog-overlay]')) return false;
    const cs = getComputedStyle(el);
    if (cs.display === "none" || cs.visibility === "hidden" || parseFloat(cs.opacity) <= 0.01) return false;
    const r = el.getBoundingClientRect();
    return r.width > 1 && r.height > 1;
  };

  const describe = (el) => {
    const tag = el.tagName.toLowerCase();
    const role = el.getAttribute("role");
    const label = (
      el.getAttribute("aria-label") ||
      el.getAttribute("placeholder") ||
      el.textContent ||
      ""
    )
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 36);
    return `${tag}${role ? `[role=${role}]` : ""}${label ? ` "${label}"` : ""}`;
  };

  const hasVisibleBorder = (cs) =>
    ["Top", "Right", "Bottom", "Left"].some((s) => {
      const w = parseFloat(cs[`border${s}Width`]);
      const c = parseRgba(cs[`border${s}Color`]);
      return w >= 0.5 && c && c.a > 0.01;
    });

  const hasVisibleSurface = (el, cs) => {
    const bg = parseRgba(cs.backgroundColor);
    const parentBg = el.parentElement ? effectiveBg(el.parentElement) : { r: 255, g: 255, b: 255, a: 1 };
    const fill = bg && bg.a > 0.02 ? boundaryContrast(bg, parentBg) : { lc: 0, dL: 0 };
    const shadow = cs.boxShadow && cs.boxShadow !== "none";
    return fill.dL >= 3.5 || fill.lc >= 6 || hasVisibleBorder(cs) || shadow;
  };

  const findings = [];
  const overlayTargets = [];
  const push = (severity, trapId, layer, message, el, extra = {}) => {
    findings.push({ severity, trapId, layer, element: el ? describe(el) : "page", message, ...extra });
    if (el && severity !== "note") overlayTargets.push({ el, severity, trapId, shortTag: extra.shortTag || trapId });
  };

  // --- 1. Horizontal Overflow ---
  const overflowPx = Math.round(document.documentElement.scrollWidth - vw);
  if (overflowPx > 2) {
    push("blocking", "cog/viewport-scale-drift", "polish", `Horizontal overflow of ${overflowPx}px at ${vw}px width.`, null, { overflowPx });
  }

  // --- 2. APCA Text Legibility, Halation, Typography Scale & Reading Measure ---
  const fontSizes = { headings: [], body: [] };
  const checkedText = new Set();
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    const txt = node.textContent.trim();
    if (txt.length < 2) continue;
    const el = node.parentElement;
    if (!el || checkedText.has(el) || !shown(el)) continue;
    checkedText.add(el);

    const cs = getComputedStyle(el);
    const fs = parseFloat(cs.fontSize);
    const fw = parseInt(cs.fontWeight, 10) || 400;
    const fg = parseRgba(cs.color);
    const bg = effectiveBg(el);
    if (!fg) continue;
    const lc = apcaLc(fg, bg);
    const absLc = Math.abs(lc);
    const isHeading = /^H[1-6]$/.test(el.tagName) || el.getAttribute("role") === "heading";
    const isDarkBg = srgbToY(bg) < 0.15;

    if (isHeading) fontSizes.headings.push(fs);
    else if (txt.length >= 25) fontSizes.body.push(fs);

    if (fs < 12) {
      push("should-fix", "cog/small-text", "polish", `Readable text below 12px (${fs.toFixed(1)}px).`, el, { fontSize: fs, shortTag: `${fs.toFixed(0)}px <12px` });
    }
    // Floors from SKILL.md: Lc 45 for large headings (24px bold or 36px), 75 for body
    // copy and any text under 14px, 60 for other labels and headings.
    const isUiLabel = Boolean(el.closest("nav, header, button, a, label")) || txt.length < 40;
    const isLarge = (fs >= 24 && fw >= 600) || fs >= 36;
    const minLc = isLarge ? 45 : fs < 14 ? 75 : isHeading || isUiLabel ? 60 : 75;
    if (absLc < minLc && txt.length >= 3) {
      push(
        absLc < 35 ? "blocking" : "should-fix",
        "cog/low-contrast",
        "polish",
        `Low APCA contrast |Lc|=${absLc} (target >=${minLc} for ${fs.toFixed(0)}px/${fw}).`,
        el,
        { lc, absLc, minLc, fontSize: fs, shortTag: `Lc ${absLc} <${minLc}` }
      );
    }
    if (isDarkBg && fg.r >= 252 && fg.g >= 252 && fg.b >= 252 && bg.r <= 5 && bg.g <= 5 && bg.b <= 5 && txt.length >= 40) {
      push("note", "cog/dark-halation", "polish", `Pure #FFF text on #000 dark surface may trigger halation on long copy.`, el, { shortTag: "halation" });
    }

    // Reading measure (ch) for multi-sentence prose blocks
    if (txt.length >= 90 && /^(P|DIV|LI|BLOCKQUOTE|DD)$/.test(el.tagName)) {
      const r = el.getBoundingClientRect();
      const approxCh = Math.round(r.width / (fs * 0.52));
      if (approxCh > 82) {
        push("should-fix", "cog/viewport-scale-drift", "polish", `Prose line width ~${approxCh}ch exceeds comfortable 45–75ch range.`, el, { approxCh, shortTag: `~${approxCh}ch >75ch` });
      }
    }
  }

  const maxHeading = fontSizes.headings.length ? Math.max(...fontSizes.headings) : null;
  const medianBody = fontSizes.body.length
    ? fontSizes.body.sort((a, b) => a - b)[Math.floor(fontSizes.body.length / 2)]
    : 14;
  if (maxHeading && maxHeading / medianBody < 1.44) {
    push(
      "should-fix",
      "cog/flat-hierarchy",
      "structure",
      `Weak heading-to-body scale ratio (${maxHeading}px / ${medianBody}px = ${(maxHeading / medianBody).toFixed(2)}x; aim for two 1.2x steps, >= 1.44x).`,
      null
    );
  }

  // --- 3. Invisible Boundaries, Left-Stripe Slop & Carditis Nesting Depth ---
  let maxCardDepth = 0;
  let invisibleBorders = 0;
  let leftStripes = 0;
  const surfaceCandidates = document.querySelectorAll("section, article, aside, div, form, fieldset");
  surfaceCandidates.forEach((el) => {
    if (!shown(el)) return;
    const cs = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    if (r.width < 80 || r.height < 36) return;

    // Detect left accent stripe AI slop (e.g., border-left >= 3px colored while other borders are 0)
    const blw = parseFloat(cs.borderLeftWidth);
    const btw = parseFloat(cs.borderTopWidth);
    const brw = parseFloat(cs.borderRightWidth);
    const bbw = parseFloat(cs.borderBottomWidth);
    const blc = parseRgba(cs.borderLeftColor);
    if (blw >= 2.5 && btw < 1 && brw < 1 && bbw < 1 && blc && blc.a > 0.3) {
      leftStripes++;
      push("should-fix", "cog/left-stripe-slop", "visual language",`Single-side left accent stripe (${blw}px) detected.`, el, { shortTag: "left-stripe slop" });
    }

    // Detect invisible borders (both APCA and CIE L* too faint, with no real surface step)
    if (hasVisibleBorder(cs)) {
      const parentBg = el.parentElement ? effectiveBg(el.parentElement) : { r: 255, g: 255, b: 255, a: 1 };
      const ownBg = parseRgba(cs.backgroundColor);
      const fill = ownBg && ownBg.a > 0.02 ? boundaryContrast(ownBg, parentBg) : { lc: 0, dL: 0 };
      const bColor = parseRgba(cs.borderTopColor) || parseRgba(cs.borderLeftColor);
      const border = bColor ? boundaryContrast(bColor, parentBg) : { lc: 0, dL: 0 };
      if (border.lc < 15 && border.dL < 12 && fill.dL < 4 && r.width > 160 && r.height > 60) {
        invisibleBorders++;
        if (invisibleBorders <= 6) {
          push(
            "should-fix",
            "cog/invisible-boundaries",
            "polish",
            `Near-invisible container boundary (border |Lc|=${border.lc}/dL=${border.dL}, surface step dL=${fill.dL}).`,
            el,
            { borderLc: border.lc, borderDL: border.dL, fillDL: fill.dL, shortTag: `faint boundary (dL ${border.dL})` }
          );
        }
      }
    }

    // Count nested visible box depth (carditis)
    if (hasVisibleSurface(el, cs) && r.width < vw * 0.96) {
      let depth = 1;
      for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
        const pr = p.getBoundingClientRect();
        if (pr.width < vw * 0.96 && hasVisibleSurface(p, getComputedStyle(p))) depth++;
      }
      if (depth > maxCardDepth) maxCardDepth = depth;
      if (depth >= 3) {
        push("should-fix", "cog/carditis", "form",`Nested surface/card depth ${depth} (card-in-card clutter).`, el, { depth, shortTag: `carditis (x${depth})` });
      }
    }
  });

  // --- 4. Interactive Controls, Inputs, Form Labels, Hit Targets & CTA Competition ---
  const interactiveSel = 'a[href], button, input:not([type="hidden"]), select, textarea, [role="button"], [tabindex="0"]';
  const interactives = [...document.querySelectorAll(interactiveSel)].filter(shown);
  const aboveFoldPrimaryCtas = [];

  // Effective hit area: the box plus however far beyond it the control still
  // receives the pointer (a padded wrapper, a pseudo-element extension, a label).
  // Returns null when the control cannot be sampled (covered or unreachable).
  const hitArea = (el) => {
    el.scrollIntoView({ block: "center", inline: "nearest", behavior: "instant" });
    const r = el.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    const label = el.closest("label");
    const owns = (x, y) => {
      if (x < 0 || y < 0 || x >= vw || y >= vh) return false;
      const hit = document.elementFromPoint(x, y);
      return Boolean(hit) && (hit === el || el.contains(hit) || (label !== null && label.contains(hit)));
    };
    if (!owns(cx, cy)) return null;
    const reach = (dx, dy, from) => {
      let d = 0;
      while (d < 30 && owns(cx + dx * (from + d + 1), cy + dy * (from + d + 1))) d++;
      return d;
    };
    return {
      width: Math.round(r.width + reach(-1, 0, r.width / 2) + reach(1, 0, r.width / 2)),
      height: Math.round(r.height + reach(0, -1, r.height / 2) + reach(0, 1, r.height / 2)),
    };
  };

  interactives.forEach((el) => {
    const cs = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    const minTarget = isTouch ? 44 : 24;
    if (r.width < minTarget || r.height < minTarget) {
      const hit = hitArea(el) || { width: Math.round(r.width), height: Math.round(r.height) };
      if (hit.width < minTarget || hit.height < minTarget) {
        push(
          isTouch ? "blocking" : "note",
          "cog/small-target",
          "polish",
          `Small hit area ${hit.width}x${hit.height}px (min ${minTarget}px).`,
          el,
          { shortTag: `target ${Math.min(hit.width, hit.height)}px <${minTarget}px` }
        );
      }
    }

    // Check input visibility & label binding
    if (/^(INPUT|SELECT|TEXTAREA)$/.test(el.tagName)) {
      const id = el.getAttribute("id");
      const hasForLabel = id && document.querySelector(`label[for="${CSS.escape(id)}"]`);
      const hasWrapLabel = el.closest("label");
      const hasAria = el.getAttribute("aria-label") || el.getAttribute("aria-labelledby");
      if (!hasForLabel && !hasWrapLabel && !hasAria) {
        push("blocking", "cog/placeholder-trap", "form", `Form control lacks a bound visible <label> or accessible name.`, el, { shortTag: "no <label>" });
      }
      if (isTouch && parseFloat(cs.fontSize) < 16) {
        push("should-fix", "cog/small-text", "polish", `Mobile input font-size ${cs.fontSize} (<16px triggers iOS zoom).`, el, { shortTag: "input <16px" });
      }
      const parentBg = el.parentElement ? effectiveBg(el.parentElement) : { r: 255, g: 255, b: 255, a: 1 };
      const ownBg = parseRgba(cs.backgroundColor);
      const bColor = parseRgba(cs.borderBottomColor) || parseRgba(cs.borderTopColor);
      const fill = ownBg && ownBg.a > 0.02 ? boundaryContrast(ownBg, parentBg) : { lc: 0, dL: 0 };
      const border = bColor && hasVisibleBorder(cs) ? boundaryContrast(bColor, parentBg) : { lc: 0, dL: 0 };
      if (Math.max(fill.lc, border.lc) < 15 && Math.max(fill.dL, border.dL) < 12) {
        push(
          "blocking",
          "cog/invisible-boundaries",
          "polish",
          `Input control blends into background (fill dL=${fill.dL}, border |Lc|=${border.lc}/dL=${border.dL}).`,
          el,
          { shortTag: "faint input" }
        );
      }
    }

    // Check clickable non-semantic div/span
    if ((el.tagName === "DIV" || el.tagName === "SPAN") && el.getAttribute("role") === "button") {
      push("should-fix", "cog/interaction-dead-ends", "form", `Non-semantic <${el.tagName.toLowerCase()} role="button"> used instead of <button>.`, el, { shortTag: "div role=button" });
    }

    // Track salient filled buttons in the first screenful (luminance pop OR strong chromatic fill)
    if ((el.tagName === "BUTTON" || el.tagName === "A") && r.top >= 0 && r.bottom <= vh && r.width >= 72 && r.height >= 30) {
      const bg = parseRgba(cs.backgroundColor);
      const parentBg = el.parentElement ? effectiveBg(el.parentElement) : { r: 255, g: 255, b: 255, a: 1 };
      const pop = bg && bg.a > 0.5 ? boundaryContrast(bg, parentBg) : { lc: 0, dL: 0 };
      const chromaPop = bg && bg.a > 0.5 ? chroma(bg) - chroma(parentBg) : 0;
      if (pop.lc >= 30 || pop.dL >= 28 || chromaPop >= 65) {
        aboveFoldPrimaryCtas.push({ el, popLc: pop.lc, popDL: pop.dL, chromaPop, text: describe(el) });
      }
    }
  });
  window.scrollTo(startScroll.x, startScroll.y);

  if (aboveFoldPrimaryCtas.length > 2) {
    push(
      "should-fix",
      "cog/competing-salience",
      "structure",
      `${aboveFoldPrimaryCtas.length} high-salience CTA buttons compete in the first screenful (aim for 1 dominant primary).`,
      null,
      { ctas: aboveFoldPrimaryCtas.map((c) => c.text) }
    );
  }

  // --- 5. First-Screenful Peer Chunk Count ---
  const mainRoot = document.querySelector("main") || document.body;
  const peerChunks = [...mainRoot.querySelectorAll(":scope > section, :scope > article, :scope > div > section, :scope > div > article, [data-chunk]")]
    .filter((el) => {
      if (!shown(el)) return false;
      const r = el.getBoundingClientRect();
      return r.top < vh && r.bottom > 40 && r.width > 120 && r.height > 60;
    });
  if (peerChunks.length > 5) {
    push(
      "should-fix",
      "cog/volume-anxiety",
      "structure",
      `${peerChunks.length} visible peer regions in the first screenful exceed the working-memory sweet spot (<= 4 +/- 1; ordered lists and expert tables are exempt).`,
      null,
      { peerChunkCount: peerChunks.length }
    );
  }

  // --- 6. Lightweight Optical Ink-Edge Alignment Check (inspired by gridlines) ---
  const alignmentMisses = [];
  const containers = [...document.querySelectorAll("aside, nav, header, section, article, form")].filter((c) => {
    if (!shown(c)) return false;
    const r = c.getBoundingClientRect();
    return r.width > 140 && r.height > 40;
  });
  containers.forEach((c) => {
    const cr = c.getBoundingClientRect();
    const leads = [];
    c.querySelectorAll(":scope > *").forEach((child) => {
      if (!shown(child)) return;
      const r = child.getBoundingClientRect();
      if (r.width > 10 && r.height > 8) {
        leads.push({ left: Math.round(r.left - cr.left), el: child });
      }
    });
    if (leads.length < 3) return;
    const hist = {};
    leads.forEach((l) => (hist[l.left] = (hist[l.left] || 0) + 1));
    const sorted = Object.entries(hist).sort((a, b) => b[1] - a[1]);
    const dominantLeft = +sorted[0][0];
    const dominantCount = sorted[0][1];
    if (dominantCount < 2) return;
    leads.forEach((l) => {
      const diff = Math.abs(l.left - dominantLeft);
      if (diff >= 2 && diff <= 12) {
        alignmentMisses.push({ container: describe(c), item: describe(l.el), leftPx: l.left, dominantPx: dominantLeft, diffPx: diff });
      }
    });
  });
  alignmentMisses.slice(0, 8).forEach((m) => {
    push(
      "note",
      "cog/optical-misalignment",
      "polish",
      `Possible accidental edge drift of ${m.diffPx}px (${m.leftPx}px vs dominant ${m.dominantPx}px in ${m.container}).`,
      null,
      m
    );
  });

  // --- 7. Structure: outline, height in screens, figures stated more than once ---
  const docHeight = Math.max(document.documentElement.scrollHeight, document.body.scrollHeight);
  const screenOf = (el) => +((el.getBoundingClientRect().top + window.scrollY) / vh + 1).toFixed(1);
  const outline = [...document.querySelectorAll('h1, h2, h3, [role="heading"]')]
    .filter(shown)
    .slice(0, 40)
    .map((h) => ({
      level: /^H[1-6]$/.test(h.tagName) ? +h.tagName[1] : +(h.getAttribute("aria-level") || 2),
      text: h.textContent.replace(/\s+/g, " ").trim().slice(0, 60),
      screen: screenOf(h),
    }));

  // A figure counts with 3+ digits, or 2+ digits and a unit; bare years are skipped.
  const figureRe = /(\d{1,3}(?:[.,  ]\d{3})+(?:[.,]\d+)?|\d+(?:[.,]\d+)?)(\s?[%€$£])?/g;
  const figures = new Map();
  const figureWalker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let textNode;
  while ((textNode = figureWalker.nextNode())) {
    const host = textNode.parentElement;
    if (!host || !shown(host) || host.closest("script, style, time")) continue;
    const text = textNode.textContent;
    const unitAfter = /^\s*[%€$£]/.test(host.nextElementSibling?.textContent || "");
    for (const m of text.matchAll(figureRe)) {
      const value = m[1].replace(/[  ]/g, ".");
      const digits = value.replace(/\D/g, "");
      const hasUnit = Boolean(m[2]) || unitAfter;
      const isYear = /^(19|20)\d{2}$/.test(value);
      if (isYear || digits.length < (hasUnit ? 2 : 3)) continue;
      if (!figures.has(value)) figures.set(value, []);
      const seen = figures.get(value);
      if (seen.some((s) => s.el === host)) continue;
      seen.push({ el: host, screen: screenOf(host), context: text.replace(/\s+/g, " ").trim().slice(0, 48) });
    }
  }
  const repeated = [...figures.entries()]
    .filter(([, seen]) => seen.length >= 2)
    .sort((a, b) => b[1].length - a[1].length)
    .slice(0, 15)
    .map(([value, seen]) => ({
      value,
      times: seen.length,
      where: seen.slice(0, 6).map((s) => ({ screen: s.screen, context: s.context })),
    }));
  repeated
    .filter((f) => f.times >= 3)
    .slice(0, 5)
    .forEach((f) => {
      push("note", "cog/echo", "structure", `"${f.value}" is stated ${f.times} times on this page.`, null, { value: f.value, times: f.times });
    });

  // Optional visual highlight overlay with inline diagnostic pill tags per element
  if (draw) {
    // Group multiple findings per DOM element so one clean box + combined pill tag renders
    const byEl = new Map();
    for (const item of overlayTargets) {
      if (!byEl.has(item.el)) byEl.set(item.el, { severity: item.severity, tags: [] });
      const entry = byEl.get(item.el);
      if (item.severity === "blocking") entry.severity = "blocking";
      if (!entry.tags.includes(item.shortTag)) entry.tags.push(item.shortTag);
    }

    let drawn = 0;
    for (const [el, info] of byEl.entries()) {
      if (drawn >= 60) break;
      drawn++;
      const r = el.getBoundingClientRect();
      const color = info.severity === "blocking" ? "#ff4d4f" : "#f5a623";
      const box = document.createElement("div");
      box.dataset.cogOverlay = "";
      Object.assign(box.style, {
        position: "absolute",
        left: `${r.left + window.scrollX}px`,
        top: `${r.top + window.scrollY}px`,
        width: `${r.width}px`,
        height: `${r.height}px`,
        border: `2px dashed ${color}`,
        zIndex: "2147483645",
        pointerEvents: "none",
      });
      document.documentElement.appendChild(box);

      const tag = document.createElement("div");
      tag.dataset.cogOverlay = "";
      const tagTop = Math.max(4, r.top + window.scrollY - 18);
      Object.assign(tag.style, {
        position: "absolute",
        left: `${Math.min(Math.max(4, r.left), vw - 180)}px`,
        top: `${tagTop}px`,
        padding: "1px 6px",
        borderRadius: "4px",
        background: color,
        color: "#0a0a0d",
        font: "700 10px/1.4 ui-monospace, SFMono-Regular, monospace",
        whiteSpace: "nowrap",
        zIndex: "2147483646",
        pointerEvents: "none",
      });
      tag.textContent = info.tags.slice(0, 2).join(" + ");
      document.documentElement.appendChild(tag);
    }
    const badge = document.createElement("div");
    badge.dataset.cogOverlay = "";
    const blockers = findings.filter((f) => f.severity === "blocking").length;
    const fixes = findings.filter((f) => f.severity === "should-fix").length;
    Object.assign(badge.style, {
      position: "fixed",
      top: "12px",
      right: "12px",
      zIndex: "2147483647",
      padding: "8px 12px",
      borderRadius: "8px",
      background: "rgba(12,12,16,0.92)",
      color: "#F2F0EB",
      font: "600 12px/1.4 ui-monospace, SFMono-Regular, monospace",
      border: "1px solid rgba(255,255,255,0.22)",
      pointerEvents: "none",
    });
    badge.textContent = `cognitive-probe (${vw}x${vh}) · blocking: ${blockers} · should-fix: ${fixes}`;
    document.body.appendChild(badge);
  }

  // Deduplicate noisy repeated messages
  const dedup = [];
  const seenKey = new Set();
  for (const f of findings) {
    const k = `${f.trapId}|${f.element}|${f.message}`;
    if (!seenKey.has(k)) {
      seenKey.add(k);
      dedup.push(f);
    }
  }

  return {
    viewport: { width: vw, height: vh, isTouch },
    summary: {
      blocking: dedup.filter((f) => f.severity === "blocking").length,
      shouldFix: dedup.filter((f) => f.severity === "should-fix").length,
      notes: dedup.filter((f) => f.severity === "note").length,
      overflowPx,
      maxCardDepth,
      aboveFoldPrimaryCtas: aboveFoldPrimaryCtas.length,
      aboveFoldPeerChunks: peerChunks.length,
      alignmentMisses: alignmentMisses.length,
      headingToBodyRatio: maxHeading ? +(maxHeading / medianBody).toFixed(2) : null,
      screens: +(docHeight / vh).toFixed(1),
      repeatedFigures: repeated.length,
    },
    structure: { screens: +(docHeight / vh).toFixed(1), outline, repeated },
    bubbleLevelNote:
      "Objective ergonomic telemetry only — intentional, motivated creative choices override warnings.",
    findings: dedup,
  };
};
