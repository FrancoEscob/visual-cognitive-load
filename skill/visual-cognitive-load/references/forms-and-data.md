# Forms, Flows, Onboarding & Data Dashboards

Read this reference whenever forms, multi-step onboarding, complex workflows, or analytics/KPI dashboards are in scope, in diagnosis as much as in building.

---

## Part 1: Forms & Transactional Flows (NN/g 4 Principles, Wang 2025)

Every form field costs interpretation, memory retrieval, formatting, and decision effort. Apply all 4 principles:

### 1. Structure (Clear Path, Zero Scan Ambiguity)
- **Single-column layout by default:** Vertical scanning keeps visual order, Tab order, and screen-reader order identical (only pair tightly coupled micro-fields like `City / State / ZIP` or `MM / YY` when culturally inseparable).
- **Chunk related fields with clear headings:** Group fields retrieved from the same mental schema (e.g., *Identity*, *Business Metrics*, *Tool Access*) with tighter internal gaps (`12–16px`) and wider section gaps (`32–40px`).
- **Logical conversational order:** Sequence questions by *Familiarity* (easy wins first) -> *Priority* -> *Dependency* (e.g., ZIP before auto-filled City/State) -> *Complexity* -> *Sensitivity* (ask personal/financial numbers after trust is built).
- **Progressive disclosure & branching:** Split long flows (>6 fields) into focused steps or *"one topic per screen"* wizards, showing conditional fields only when prior answers make them relevant.

### 2. Transparency (Eliminate Uncertainty)
- **Set expectations upfront:** Before starting any multi-minute flow, state estimated time, required documents/accesses, and whether progress auto-saves.
- **Mark the rarer field type:** Remove unnecessary optional fields first. For remaining ones, explicitly mark `(optional)` when most fields are required (or mark required when most are optional) so users never guess.
- **Persistent progress overview:** Display total steps and current location (`Step 2 of 4` or interactive milestone bar) without duplicating progress indicators in two places on the same screen.

### 3. Clarity (Zero Guesswork)
- **Plain, user-world language:** Write labels at 6th–8th grade reading level. Replace internal jargon or shorthand formulas (e.g., `margin > 45%`) with plain terms or an inline expandable *"How is this calculated?"* cue.
- **Positive wording only:** Write checkboxes and toggles affirmatively (*"Send me weekly updates"*, never *"Check here to NOT receive emails"*).
- **One ask per question:** Split double-barreled questions (*"Helpful and easy?"* -> two distinct questions).
- **Explicit format examples & proportional input width:** Show expected formats outside the input (`DD/MM/YYYY`, `€ / month`) and size field width to expected input length (short for ZIP/percentage, wide for address/notes) as a natural affordance.
- **Keep atomic form controls conventional:** Radios = single choice, checkboxes = multi-choice, switches = instant effect (never require Save after a switch).

### 4. Support (Prevent First, Recover Inline)
- **Visible labels + persistent helper text outside inputs:** Never use disappearing placeholders as labels or format instructions (they vanish on focus, force recall, have low contrast, and mimic prefilled values).
- **Proactive constraints:** Constrain formats via input masks, pickers, steppers, or `inputmode="numeric"` so invalid data cannot be entered in the first place.
- **Blur-first validation (never premature):** Validate after the user leaves the field (`onBlur`) or on submit, then switch to live feedback as they fix it. Use real-time validation while typing only when it prevents failure (e.g., password rules, username availability).
- **Spatially contiguous inline errors:** Place constructive errors directly below/beside the failing field with `aria-invalid` + `aria-describedby`, explaining *how to fix it*, and **never clear the user's entered text**.

---

## Part 2: Onboarding, Flows & The 5-Stage Interaction Loop

### Onboarding Rules
- **3–4 core tasks maximum:** Teach only what unlocks first value; defer advanced features to contextual first-encounter cues.
- **Worked-example empty states:** Populate empty workspaces with sample items, clear visual previews, or one prominent action — never a dead blank slate.
- **Kill volume anxiety:** Never greet new users with raw daunting totals (*"51 pending questions"*). Show the **1 concrete next block** with time estimate (*"Your numbers · ~5 min"*) while keeping the full map accessible via progressive disclosure.
- **Integrated input ergonomics:** Keep related input modes inside one unified composer (e.g., voice dictation button inside the input bar rather than floating above it as an unrelated button).

### The 5-Stage Interaction Feedback Loop (Audit Every Flow)
Walk every user action through all 5 stages; a break at any stage spikes extraneous load:
1. **Perceive (*"What am I seeing?"*):** Current location, active filters/selections, and loading status are visible.
2. **Interpret (*"What does this mean?"*):** Plain labels, units, domain context, and unmistakable visual object type.
3. **Decide (*"What can I do next?"*):** 1 dominant primary CTA, `<= 4` peer choices, clear consequence for destructive actions.
4. **Act (*"How do I do it?"*):** Obvious signifiers, visible input bounds, `>= 44px` touch / `>= 24px` pointer targets, keyboard Enter/Escape support.
5. **Learn (*"Did it work?"*):** Press feedback `< 100ms`, inline state transition or persistent confirmation, undo where reversible, actionable error recovery.

---

## Part 3: Dashboards & Data Visualization (Cleveland & McGill + Tufte)

### 1. Perceptual Encoding Hierarchy (Most Accurate -> Least Accurate)
Match visual encoding to the user's analytical task:
1. **Position on a common aligned scale** *(best)* -> Bar charts, dot plots, scatterplots, aligned sparklines.
2. **Length / direction** -> Stacked bars (baseline series), line trends over time.
3. **Angle / slope** -> Line slope trends *(avoid pie charts for > 3–4 slices or close comparisons)*.
4. **Area / volume** -> Treemaps, bubble charts *(never 3D bars or 3D pies — perspective foreshortening distorts values)*.
5. **Color saturation / lightness** -> Quantitative heatmaps (light-to-dark single hue, never rainbow scales).
6. **Color hue** -> Nominal categories only (`<= 5–6` distinct hues, always paired with text/shape/pattern for colorblind accessibility).

### 2. Four-Criteria Visualization Audit (All 4 Must Pass)
- **Clarity (< 5s takeaway):** Descriptive title stating the insight or exact metric, labeled axes with units, direct data labels on series instead of eye-zippering back to distant legends.
- **Efficiency (Data-Ink Ratio):** Strip heavy gridlines, background textures, decorative 3D, and repeated caption chrome; highlight the 1 target series in accent while muting comparison series in neutral gray.
- **Integrity (Zero Misleads):** Start bar-chart baselines at `0`; use uniform scale intervals; show absolute + relative numbers together (`+500%` without `$10k -> $50k` creates false anchoring); avoid cherry-picked date ranges or biased framing.
- **Aesthetics & Emotional Calibration:** Reserve red strictly for genuine threshold violations or errors (prevent alert fatigue); pair status colors with icons or explicit labels.
