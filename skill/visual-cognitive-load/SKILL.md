---
name: visual-cognitive-load
description: >-
  Design, redesign, or audit user interfaces (SaaS, dashboards, landings, websites,
  forms, onboarding) for minimal extraneous cognitive load without generic templates.
  Use when designing new screens or flows, auditing an existing UI for clutter,
  visual hierarchy, dark-mode legibility, or comprehension speed, or when a UI feels
  overwhelming, flat, or AI-generated.
---

# Visual Cognitive Load

Eliminate **extraneous cognitive load** (visual noise, flat hierarchy, unclear affordances, working-memory overflow) so users orient and act in under **1.5 seconds**, while protecting **creative identity** across SaaS apps, dashboards, landing pages, websites, and forms.

## Priority Ladder

When considerations pull in different directions, resolve them in this order:

1. **Explicit user instructions** and domain requirements.
2. **Existing project design system** (tokens, components, ratified `.interface-design/system.md`).
3. **Hard limits** below — objective visual/ergonomic physics, zero exceptions.
4. **The user's primary task** on this screen (one dominant verb or decision per view).
5. **The creative direction** (*Abduction-2* + *MAYA*: domain-native atmosphere, spatial architecture, typography, signature).
6. **Defaults in this skill** — every rule outside Hard Limits is a default with a reason; override it whenever your visual idea gives a stronger reason.

Creative direction (palette mood, spatial metaphor, typography voice, signature) is **divergent by design** — never flatten it into a fixed template. Ergonomic clarity is **objective** — verify it rigorously.

## Hard Limits (Zero Exceptions)

1. **Perceptual legibility (APCA):** Readable text is `>= 12px` (body `14–16px` desktop, `16px` inputs on mobile to prevent zoom) with APCA perceptual contrast `>= Lc 75` for body copy, `>= Lc 60` for UI labels, `>= Lc 45` for large headings, and `>= Lc 15` (or CIE `dL >= 12`) for structural boundaries/inputs. In dark mode, pair soft off-white (`#F0EFEA`–`#EAEAEA`) with deep charcoal/obsidian (`#08080C`–`#121318`) so text stays sharp without halation.
2. **Reachable controls:** Interactive hit areas are `>= 44x44px` on touch (`390px`) and `>= 24x24px` (target `36–44px` height) on pointer; native `<button>`, `<a>`, `<input>` with bound visible `<label>`, visible `:focus-visible` ring, and full keyboard reach.
3. **Zero layout failure:** Zero horizontal scroll, clipping, or text overlap across `390px`, `1440px`, and `2560px` (2K); cap readable prose at `45–75ch` and constrain work containers on 2K monitors so layouts scale comfortably.
4. **Working-memory budget:** At most **1 primary CTA** and **<= 4 +/- 1 simultaneous peer chunks** per decision zone; distribute complexity across 3 progressive-disclosure layers (*above-the-fold focus -> below-the-fold depth -> on-demand overlays*) with clear *information scent*.
5. **Complete states:** Implement resting, hover (pointer-guarded), pressed (`< 100ms`), focus-visible, and disabled on controls; implement loading, empty (with worked example/next action), and inline error states on data views.
6. **Hard craft guardrails (positive replacements):** Use full perimeter borders or stepped tonal surfaces (instead of single-side colored accent stripes), bound labels + external helper text (instead of placeholder-only inputs), calibrated SVG icon sets (instead of emoji), and realistic domain data (instead of lorem ipsum).

---

## Choose Your Branch

Load **only** the reference file(s) required for the active branch.

### Branch A — Design or Redesign Before Coding

Read [`references/anti-generic-maya.md`](references/anti-generic-maya.md) for framing and craft rules. If the screen includes forms, onboarding, or data charts, also read [`references/forms-and-data.md`](references/forms-and-data.md).

Execute in order:

1. **Inspect facts first (never ask what the repo already holds):** Read existing routes, components, data contracts, and tokens before asking the user anything.
2. **Adaptive Cognitive Alignment (choose gear by ambiguity):**
   - **Gear 0 (Clear / small edit):** Goal, features, and hierarchy are already clear -> skip questions and go straight to Step 3.
   - **Gear 1 (New screen or redesign with open trade-offs — default):** Ask **one concise round** in design-tree frontier format (numbered questions, each with a `-> recommended answer` worded so "yes" accepts it). Cover only what is unsettled:
     1. *1.5s goal:* the single decision, message, or action upon landing.
     2. *3-layer feature triage:* what earns **Above-the-fold** (`<= 4` chunks), what flows **Below-the-fold** (scroll depth), what moves **On-demand** (drawer/popover/subpage), and what is redundant/cut.
     3. *Purpose-shaped form:* distinct visual form per feature/section (matching its job across landings, SaaS, dashboards, or flows).
     4. *MAYA boundary:* which conventions stay familiar vs. which generic defaults we break, plus emotional tone.
     5. *Real-world stress cases:* edge states that usually break the screen (empty/zero data, multiple red alerts, long text, 390px / 2K 27").
   - **Gear 2 (Full product / major greenfield / user asks to grill):** Run multi-round design-tree grilling until the frontier is empty.
3. **Screen Contract & MAYA Brief (context-sized, before coding):**
   Write a dynamic **Screen Contract Table** (as many rows as the screen genuinely needs — never hardcoded) plus the 4 MAYA lines (`Domain / Color world / Signature / Rejecting 3 defaults`). On Gear 1–2, get a fast thumbs-up before building; reuse the approved table for E2E/QA checks:

   | # | Feature / User Story (Actor -> Goal -> Benefit) | Layer (`Focal` / `Above-fold` / `Below-fold` / `On-demand`) | Visual Form | Entry (`<1.5s` or trigger *scent*) | Observable Outcome (E2E check) |
   |---|---|---|---|---|---|

4. **Grayscale-first build & ~10% accent:** Establish spacing scale (`4/8/16/24/32/48/64`), 4-level type/luminance hierarchy, and stepped surfaces so the layout passes the **squint test** before applying brand accent. Build with realistic messy data and verify `390px`, `1440px`, and `2560px`.
5. **Pre-delivery craft checks:** Pass all 4 checks in [`references/anti-generic-maya.md`](references/anti-generic-maya.md) (*Swap*, *Squint*, *Signature*, *What-is-NOT-slop*) and scan against [`references/llm-traps.md`](references/llm-traps.md).

**Completion criterion (Branch A):** Facts inspected; Screen Contract Table + MAYA 4 lines complete; every feature placed in its progressive-disclosure layer with a distinct visual form; all 6 Hard Limits met; passes Swap, Squint, Signature, and multi-viewport check (`390px / 1440px / 2560px`).

---

### Branch B — Audit or Critique an Existing UI

Read [`references/llm-traps.md`](references/llm-traps.md) for trap IDs (`cog/*`). Read [`references/cognitive-science.md`](references/cognitive-science.md) when you need primary citations or edge-case exceptions (e.g., Hick-Hyman exceptions, dark-mode polarity, visual clutter metrics).

Execute in order:

1. **Inspect the render first (never judge from CSS alone):** View the live page or screenshots at target widths (`390px`, `1440px`, and `2560px` for desktop tools).
2. **Optional Bubble-Level DOM Probe (recommended on local builds):** Run [`scripts/audit.mjs`](scripts/audit.mjs) (zero-dependency Chrome CDP) or inject [`scripts/cognitive-probe.js`](scripts/cognitive-probe.js) and call `window.__cognitiveProbe()`.
   ```sh
   node <skill-dir>/scripts/audit.mjs <url-or-file> [--widths 390,1440,2560] [--screenshots .cog-audit]
   ```
   Treat probe output strictly as a **bubble level** — it surfaces objective ergonomic faults (APCA contrast, invisible dark/light boundaries, carditis depth, `>= 2px` optical alignment drift, `> 78ch` lines, `< 44px` touch targets, CTA/chunk crowding) with inline diagnostic pill tags on captures. Deliberate creative choices with a clear reason override any warning.
3. **Score the 6 Axes (bottom-up using the Cognitive Design Pyramid):**
   Prioritize fixes foundation-first: **Tier 1 Perceptual Efficiency -> Tier 2 Cognitive Coherence -> Tier 3 Emotional Engagement -> Tier 4 Behavioral Alignment**.

   | Axis | Core Check (`pass` / `minor` / `major`) |
   |---|---|
   | **1. 1.5s Fluency & Entry Point** | Purpose and primary action clear in `<= 1.5s` without reading explanatory copy? |
   | **2. Pre-Attentive Saliency & Hierarchy** | One focal point wins in grayscale/squint via scale + weight + APCA contrast? |
   | **3. 3-Layer Disclosure & Chunk Budget** | `<= 4 +/- 1` peer groups per decision zone, clean above-fold vs. below-fold vs. on-demand split, strong *scent*? |
   | **4. Structural Separation & Purpose-Shaped Forms** | Zero carditis AND zero invisible boundaries; distinct features/sections look structurally distinct? |
   | **5. Optical Alignment, Scale & Ergonomics** | Edges align (`< 2px` accidental drift), comfortable scale on `390px / 1440px / 2560px`, visible dark/light controls, NN/g form hygiene? |
   | **6. MAYA Identity vs. Friction** | Character lives in atmosphere, typography, and 1–2 functional signatures — neither generic template slop nor theme cosplay? |

4. **Check the 5-Stage Interaction Loop** (and Screen Contract rows if present): *Perceive* -> *Interpret* -> *Decide* -> *Act* -> *Learn*.
5. **Report findings with exact evidence:** Each finding cites **axis + trap ID (`cog/*`) + element location + viewport + concrete positive fix**. Drop taste-only nitpicks and respect intentional design decisions.

**Completion criterion (Branch B):** Every axis scored (`pass / minor / major`); every finding carries location, evidence (measurement or visual observation), trap ID when applicable, and an exact fix ordered by pyramid tier (Perceptual -> Behavioral); probe run or reason omitted explicitly noted.

---

### Branch C — Forms, Onboarding, or Data Dashboards

Read [`references/forms-and-data.md`](references/forms-and-data.md) before designing or editing any multi-field form, onboarding wizard, or analytics dashboard, and apply its rules as the single source of truth for:
- **Forms & onboarding:** NN/g's 4 Principles (*Structure, Transparency, Clarity, Support*), progressive disclosure with *scent*, worked-example empty states, and the 5-Stage Interaction Loop.
- **Dashboards & charts:** Cleveland & McGill's encoding hierarchy, direct data labels, honest baselines, and the 4-Criteria Visualization Audit (*Clarity, Efficiency, Integrity, Aesthetics*).

**Completion criterion (Branch C):** Every field has a visible bound label and blur-first inline error handling; multi-step flows state expectations upfront with one progress indicator; every chart matches its task's perceptual encoding and passes all 4 audit criteria.

---

## Integration Boundaries

- Run **`visual-cognitive-load`** first for cognitive alignment, Screen Contract, hierarchy, anti-slop direction, and form/data clarity.
- Hand off specialized work without duplicating it: brand marks (`make-logo`), reference extraction (`anydesign`), headless primitives & transitions (`ui-sdk`, `react-view-transitions`), micro-motion polish (`emil-design-eng`, `animate`), pixel-edge alignment passes (`gridlines`), live E2E flow execution (`e2e` using the Screen Contract Table), and deep accessibility/stress QA (`ui-review`, `web-design-guidelines`, `break-ui`, `mobile-native`).
