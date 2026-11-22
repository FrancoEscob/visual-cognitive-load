# Screen Contract — DashboardM · «Negocio» (Nivel 0 ejecutivo)

Branch A · Gear 0 (brief is explicit: goal, data, interactions and order of questions are fixed). Contract authored autonomously, then used as the source of truth for `e2e.mjs` (every row below has an `R#` that the E2E prints as PASS/FAIL).

## 1. 1.5-second goal

Dirección opens the screen and, before reading anything else, sees **the one thing that needs a decision today** (the top-ranked item, enclosed and carrying the only filled button on the screen). Next to it, one sentence says **how far ahead or behind plan** the month is, in euros.

## 2. MAYA framing (4 lines)

```text
Domain:      el «orden del día» de dirección · la regla del mes (día 18 de 30) · líneas rojas · colas de citas y cobros · embudos Perfil y VSL
Color world: Grafito cálido (obsidiana #0E0D0C → panel #1A1917 → control #272522, tinta marfil #EEEBE4) y Papel (#F2EFE7 / #FFFFFF, tinta #1A1916); un único rojo para línea roja, ámbar para atención, verde musgo para a favor; acento ≤ 10 % de la superficie
Signature:   «La regla del mes»: barra de ritmo de 30 días con el tic de «hoy · día 18», el tramo de retraso en ámbar y la cifra en euros; más las marcas de honestidad del dato (— sin dato con «Por qué», contorno discontinuo para lo no cargado, «Parcial · faltan N»)
Rejecting:   rejilla de 9 tarjetas KPI iguales → 3 columnas por pregunta (Dinero / Anuncios / Actividad) con filas por proximidad · alertas con franja lateral, badges y fondo rayado → orden del día numerado, un verbo por fila, solo la primera con botón relleno · tabla de 16 controles siempre visible → tira de 16 unidades «9 de 16» + cajón bajo demanda
```

Tone: an economic paper's front page, not a cockpit. Serif only for section headlines and the pace sentence; sans + tabular numerals for every figure.

## 3. Progressive-disclosure map (3 layers)

| Layer | What lives here | Why here |
|---|---|---|
| **Above the fold** (≤ 4 chunks: header · Hoy hay que decidir · Ritmo frente al plan · salud 9/16 inside Ritmo) | Period selector + theme; ranked decision list (top 4, critical item enclosed, 1 primary CTA); pace sentence + «regla del mes» + projection; 16-unit health strip with «Ver los 16 controles» | Answers question 1 and question 2 in that order. On 390 px the decision list comes first in the DOM and on screen. |
| **Below the fold** | «Las 9 cifras del periodo» in 3 groups; «Dónde está pasando»: Embudos (compare/table), Evolución diaria (SVG, series switch), Agendas por procedencia (bars + «Quién creó la cita»), Dinero (cascada + pendiente de cobro) | Answers question 3. Each block has its own silhouette: columns of figures, paired comparison, line chart, horizontal bars, waterfall. |
| **On demand** (one `<dialog>` drawer, Esc closes and focus returns to the opener) | Desvío detail + silence 7/30 d · lista completa de desvíos (activos / silenciados / sin evaluar) · cola de citas sin marcar · cola de cobros sin cargar (inline form) · tabla de 16 controles (filter + sort) · «1 más de menor prioridad» (inline disclosure) · «Por qué» of each sin-dato | Work queues, raw tables and secondary deviations: heavy, rarely needed, but always one labelled click away (count in the trigger = information scent). |

## 4. Screen Contract Table

Default period 1–18 nov 2026 unless the row says otherwise. «Observable outcome» is exactly what `e2e.mjs` asserts.

| # | Feature / user story (Actor → goal → benefit) | Layer | Visual form | Entry (< 1.5 s or trigger scent) | Observable outcome (E2E check) | Error / empty / partial state |
|---|---|---|---|---|---|---|
| R1 | Dirección → see what needs a decision first → acts before reading anything else | Focal | Numbered «orden del día»; critical item enclosed in a full red-tinted border | First block in the DOM and top-left at 1440; first block under the header at 390 | `#decList` items in order: `crit (CPA de VSL €742)`, `aten (23 citas)`, `aten (7 ventas · €24.500)`, `favor (Ticket medio en Perfil €3.650)`; first item top < viewport height at 390, 1440 and 2560 | Oct → empty state «Nada que decidir hoy» with «Ver los 16 controles» (R18) |
| R2 | Dirección → one dominant next step → no CTA competition | Focal | Single filled button (ink on paper) | Inside item 1 | Exactly 1 `.btn--primary` visible in the page; it reads «Abrir detalle del desvío» and belongs to item 1; true in 7d too, with 2 critical items | — |
| R3 | Dirección → minor deviations without noise | Above-fold, inline disclosure | «1 más de menor prioridad» button with `aria-expanded` | Footer of the list | Item «Tasa de asistencia VSL 61 %» hidden at load; visible after click; `aria-expanded` flips to `true` | — |
| R4 | Dirección → see the deviation in depth and decide → understands cause | On-demand | Right drawer (`<dialog>`) with value, thresholds, cause, before/after bars | Primary CTA of item 1 | Dialog opens with «€742», «+38 %», «2 anuncios»/«retargeting» text; Esc (real key event) closes it and focus returns to the same button | — |
| R5 | Paid media → silence a deviation 7 d and undo it later → focus list stays honest | On-demand | Silence buttons in drawer; toast with «Deshacer»; «Reactivar» in full list | Drawer «Silenciar 7 días» | CPA de VSL leaves `#decList`; toast says «hasta 25 nov»; full list shows it under «Silenciados» with «hasta 25 nov»; «Reactivar» puts it back as item 1 | Empty silenced list → «No hay desvíos silenciados» |
| R6 | Dirección → see what is muted or not judged today → nothing hidden silently | On-demand | Full list grouped Activos / Silenciados / Sin evaluar hoy | «Lista completa de desvíos» (count in label) | Silenciados lists «CPL Perfil · hasta 25 nov» and «Agendas de domingo · hasta 30 nov», each with «Reactivar»; «Sin evaluar hoy» lists «ROAS sobre cobrado» with motive «faltan 7 ventas» | — |
| R7 | Comercial → mark past appointments → real conversion stops being distorted | On-demand | Queue of checkable rows: name · funnel · date · closer + Asistió / No-show / Cerrada; filter Todas/Perfil/VSL | Item 2 «Abrir cola de citas sin marcar» (and Agendas block, Agendas figure) | Drawer shows 23 rows (14 Perfil, 9 VSL); marking 1 as «Asistió» → drawer counter 22, decision item «22 citas», Agendas figure «22 citas sin marcar», Agendas block button «22»; «Deshacer» brings back 23 | Oct → «0 citas sin marcar» (real zero) with worked next step |
| R8 | Finanzas → register a payment → Cobrado and coverage update live | On-demand | Queue of receivable rows; inline form with bound labels (importe, fecha, método) | Item 3 «Abrir cola de cobros pendientes» | Register Marcos R. €3.400 → Cobrado figure €63.500, «75,1 %», «Parcial · faltan 6 ventas»; decision item «6 ventas · €21.100»; Pendiente €21.100 and 0–30 d bucket €12.800 | Last payment → Cobrado «Completo», ROAS sobre cobrado evaluated (R9b) |
| R9 | Finanzas → can't save a wrong amount → errors are recoverable | On-demand | Blur-first inline error under the field, `aria-invalid`, text preserved | Inline form | Typing «99999» then blur → error «entre €1 y €3.400», `aria-invalid=true`, value still «99999»; Guardar keeps the form open; fixing the value clears the error | Inline error state |
| R9b | Dirección → health count reacts when data becomes complete | Above-fold | 16-unit strip | Registering all 7 payments | Health goes from «9 de 16» to «10 de 16»; «sin juzgar» count 0; Cobrado tag «Completo» | Partial → complete transition |
| R10 | Dirección → read the 9 figures grouped by question → no hunting | Below-fold | 3 columns (Dinero / Anuncios / Actividad), figure rows | Scroll | Exact values: €84.600 · €60.100 · €34.820 · €22.480 ($24.278 USD) · 3,76× · €624 · 36 · €2.350 · 148; Cobrado «Parcial · faltan 7 ventas» and «71,0 %»; Resultado «Parcial · falta Tech»; CPA tagged «Línea roja» | Partial states shown with partial icon + text |
| R11 | Dirección → never mistake a missing load for zero → honest decisions | Below-fold + on-demand | Tech row = dashed placeholder + «—» + «Por qué» | Cascada | Tech value is «—» (no «€0»/«0 €» in that row), placeholder bar has dashed border; «Por qué» reveals text with «no lo contamos como €0»; Oct shows «−€4.100» | Sin dato vs parcial vs cero real |
| R12 | Dirección → consult the 16 controls by status → audit without clutter | On-demand | Sortable table, filter Todos / Línea roja / Atención / En objetivo | «Ver los 16 controles» | 16 rows; Línea roja → 2 rows (CPA, CPA de VSL); Atención → 4; En objetivo → 9; clicking «Número» sets `aria-sort` to ascending then descending | Filter with 0 rows → empty message (Oct · Línea roja) |
| R13 | Paid media → compare Perfil vs VSL → see where money is lost | Below-fold | Share strip + paired columns; toggle to full table | Embudos block | Summary shows Perfil €51.100 / 60,4 %, VSL €29.900 / 35,3 %, VSL CPA €742 tagged línea roja, Seguidores +1.420 (980 Ads · 440 estimada); «Tabla» shows a table including «Sin embudo» €3.600 | `?fallo=embudos` → inline error + «Reintentar» (R21) |
| R14 | Dirección → see the trend vs last period and its causes | Below-fold | Pixel-exact SVG: solid current line, dashed comparison, 2 numbered event markers | Evolución block (series switch) | SVG has 1 solid + 1 dashed path and 2 markers; event list «8 nov · Creativo VSL-04», «12 nov · Subida de ticket en Perfil»; switching to Ventas → `aria-pressed`, title «Ventas acumuladas: 36 frente a 34»; all SVG text ≥ 12 px | — |
| R15 | Comercial → know where appointments come from | Below-fold | Horizontal bars on a common scale, sorted | Agendas block | Bars 52/44/26/18/8 in that order, total 148; «Sin rastro» bar dashed; «Quién creó la cita» reveals 94 / 46 / 8 | — |
| R16 | Dirección → understand money from billing to result and what is owed | Below-fold | Horizontal waterfall + aging bars + top debtors | Dinero block | Cascada values −€22.480, −€24.100, −€3.200, Resultado €34.820 «Parcial»; Pendiente €24.500; buckets €16.200 / €5.800 / €2.500; debtors Estudio Nexo €9.200, Marcos R. €6.800, Agencia Veloz €4.500 | Oct → «0 cobros sin cargar» |
| R17 | Dirección → orient on pace vs plan in one sentence | Above-fold | Pace sentence + «regla del mes» (signature) | Ritmo block | Text «€5.400 por detrás del plan», legend 56,4 % / €90.000 · 60,0 % / −3,6 pts; fill width 56.4 %, tick at 60 %; projection «~€141.000» | Oct: closed month, no projection |
| R18 | Dirección → switch to the closed month → calm state | All | Same layout, recalculated | Period selector «Oct 2026» | `aria-busy` true then false; sentence «Octubre cerró al 98,5 %»; empty decision state; Facturación €142.800, Cobrado «Completo», Tech −€4.100, «13 de 16», 0 citas sin marcar | Empty decision list |
| R19 | Dirección → switch to last 7 days → stress case with several reds | All | Same layout, recalculated | Period selector «Últimos 7 días» | Facturación €28.900; ROAS 3,00× and CPA €803 tagged «Línea roja»; item 1 «CPA de VSL €860» and a second critical; 11 citas; «faltan 4 ventas»; still exactly 1 primary button | Multiple red alerts |
| R20 | Any user → read comfortably in either theme | Global | Grafito / Papel tokens | Theme button | Toggle flips `data-theme` and `aria-pressed`; body text APCA ≥ 75 and meta text ≥ 60 in both themes; panel borders dL ≥ 12 in both | — |
| R21 | Dirección → a failed source doesn't break the screen | Below-fold | Inline error panel with retry | `?fallo=embudos` | Embudos shows `role=alert` with «No se pudieron cargar los embudos» + «Reintentar»; retry shows loading then the summary; rest of the page renders normally | Inline error + loading state |
| R22 | Any device → no layout failure | Global | Responsive frames: 390 full-bleed · 1440 → 1280 frame · 2560 → 1480 frame | Load | 0 px horizontal overflow and 0 console errors at 390 / 1440 / 2560; every visible control ≥ 44×44 at 390; no visible text < 12 px; frame width ≤ 1480 at 2560 | — |
| R23 | Keyboard user → reach and see every control | Global | Native buttons, visible focus ring | Tab | Tab moves focus into the page and the focused control shows an outline ≥ 2 px; all clickable elements are `button`/`a`/`input`/`select` (no clickable divs) | — |

## 5. Legacy `DESIGN.md` (v3 «Grafito») — kept vs overridden

| Legacy rule | Decision | Why |
|---|---|---|
| Dual theme: «Grafito» dark + «Papel» light | **Kept**, but the default now follows the OS preference (saved choice wins) | Identity is worth keeping; forcing dark on a daytime office tool fights positive-polarity legibility. |
| Warm black / paper palette, editorial publication tone, serif headlines | **Kept** (serif only for section titles and the pace sentence) | It is the product's MAYA signature; it costs no legibility at ≥ 21 px. |
| One semantic red | **Kept and tightened**: red only for «línea roja»; costs in the cascade are neutral ink, not red | Red on costs would cause alert fatigue and false alarms. |
| European number format, `tabular-nums` | **Kept** everywhere (manual grouping, because `es-ES` skips the separator on 4-digit numbers) | Correct reading of €5.400 vs 5400. |
| Sin dato / parcial / cero real distinction | **Kept and made visible**: «—» + «Por qué», «Parcial · faltan N», dashed placeholders, explicit «0» | Core honesty rule of the business. |
| `text-stamp` 10 px and `text-meta` 11 px | **Overridden** → minimum 12 px; meta 13 px; body 15 px (16 px on 2K) | Hard limit 1; small light-on-dark text loses acuity (negative polarity). |
| Hatched `.superficie-estado` fills for alerts | **Overridden** → full-perimeter red border + flat 13 % tint, only on critical items | Texture adds feature congestion and lowers text contrast; enclosure + one hue pops pre-attentively. |
| Condensed numerals for KPIs | **Overridden** → regular-width sans, weight 600, tabular | Condensed digits blur at small sizes in dark mode; width aids discrimination of 3/8, 5/6. |
| KPI cards with several layers / badges | **Overridden** → 9 figures in 3 question columns, rows split by proximity and hairlines, one status line each | Carditis and badge noise; 9 identical cards is a flat peer set above the working-memory budget. |
| Many long sections stacked at the same level | **Overridden** → 3 layers: decide + pace above the fold, depth below, queues and tables on demand | ≤ 4 ± 1 chunks per decision zone; brief demands strict question order. |
| Dim dark borders (≈ 6–8 % white) | **Overridden** → borders with CIE dL ≥ 20 against the panel, 3 stepped surfaces | Invisible boundaries break figure-ground. |
| Alerts with status badges + colored side stripe | **Overridden** → severity word + shape icon (triangle / circle / arrow) + color; full border only | Left-stripe slop; color must not be the only channel. |
