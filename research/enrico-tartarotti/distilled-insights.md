# Distilled UX / Cognitive-Load Principles — Enrico Tartarotti (30 Videos)

Synthesized from 30 curated videos of `@enricotartarotti` (~99,000 transcript words, filtered strictly for non-obvious, operational cognitive-load mechanisms; sponsors, company history, business strategy, and generic truisms discarded).

> **Extra video evaluated & discarded:** *Your Design Looks AI Generated. Here's How Kevin Cannon (Superhuman) Can Tell* (`TWP1c_m1Wpg`) — **Verdict: Discard.** Every concrete visual/copy tell mentioned (delve, "Not X, but Y", em dashes, eyebrows, left-edge borders, purple-blue gradients, "defend every decision") is already operationalized with sharper grounding in V5; the rest is conference storytelling or counter-productive novelty/typo advice.

---

## 1. Content Layer (Words, Information & Input Framing)

1. **Strict 1:1 Domain-Noun Consistency** (`ZoVLS-Wxr1s`, Lovable)
   - Never mix synonyms for the same container or scope across flows (e.g., `"team"` vs. `"workspace"`). Synonym drift forces users to spend working memory checking whether two labels imply different billing or permission boundaries.
2. **Icon Decoding Penalty (`~500ms`) -> Text Fallback for Non-Universal Metaphors** (`7nnyv4yJGJc`)
   - Universal icons (bell, thumbs-up) scan faster than text, but unfamiliar or visually similar icons (multiple Share icons, paperclip vs. link) add ~500ms of decoding latency and misclicks. Use plain text labels wherever no universal metaphor exists.
3. **Middle Truncation for Versioned/Suffixed Names** (`FQVRfadJkJk`)
   - End truncation (`project_final_...`) destroys differentiating suffixes (`v1`, `v2`, file extensions). Truncating from the middle (`project..._v2.pdf`) preserves both identity and discriminator without hover-to-read.
4. **Input Geometry Shapes Output Signal** (`icRjQePEa_A`, Linear)
   - Sizing a Project Update composer like a compact comment field (instead of a document editor) and pairing it with a 3-state health pill (`on track` / `at risk` / `off track`) nudges terse high-signal updates and lets readers triage 100+ items pre-attentively.
5. **Smoothed Predictive Readouts & Noise-Filtered Counts** (`-YVtZV4DjCE`, `icRjQePEa_A`)
   - Smooth jittery raw telemetry (battery voltage) into a stable readout, and show meaningful delta counts (e.g., code changes excluding generated boilerplate) grouped by *intent* rather than alphabetical dumps.
6. **Concrete Specificity Over Token Personalization** (`Dx2yPk0FsGM`)
   - `"[Name], check your memories"` trips mental spam filters. Self-contained contextual specifics let users judge relevance in one glance without an extra tap-and-load cycle.
7. **Human-Day Temporal Grouping & Silent Input Normalization** (`qSQZ8B-2nU0`, `4HWPFd8CQo8`)
   - Group late-night activity under the human evening rather than midnight cutoffs, and silently normalize harmless slips (`June 31` -> `July 1`; auto-corrected search with subtle override) instead of scolding with red errors.
8. **Ghost-Row Scaffolding on Empty Structural Canvases** (`b00sgRR_Vc0`, Notion)
   - Rendering ~5 subtle placeholder ghost rows in an empty table/database immediately externalizes the mental model so newcomers don't have to imagine how populated data behaves.

---

## 2. Structure Layer (Architecture, Disclosure & Choice)

1. **Unified Structural Ontology ("Everything Is One Primitive")** (`FQVRfadJkJk`, `b00sgRR_Vc0`)
   - Collapse overlapping verbs (`starred`, `pinned`, `flagged`, `important`, `folders` -> composable `label`; Slack channels; Notion pages; Flask universal tags) so users learn *one* mental model and filter bar instead of per-feature chrome.
2. **Tiered Complexity Stratification & Contextual Disclosure Over Customizable Panels** (`b00sgRR_Vc0`, `5t8dh3DSdBk`, `0jze5RbyoW4`, `GypAKofWGBk`)
   - Don't design for an "average user" or dump dockable/customizable panels onto users (turning them into UI administrators). Keep the resting workspace calm for the ~70% daily default workflow, disclose specialist controls strictly inside the active selection inspector (collapsing on deselect), and quarantine long-tail tools into zero-install command palettes/plugins.
3. **Deliberate Friction on Anxiety-Inducing / Low-Leverage Fields** (`icRjQePEa_A`, Linear)
   - Every visible input implies obligation ("fill me"). Burying `due date` one step deeper and hiding it unless set prevents artificial deadline stress and clutter across thousands of items.
4. **Input-Device-Matched IA & Single-Job Entry** (`7EVZpW9Rdwk`, `1O1u0UO99NE`)
   - Match simultaneous option density to the primary input axis (pointer supports dense grids; touch supports 1–4 spatial axes; D-pad breaks on pointer grids). Anchor first-run screens to one clear job rather than super-app bloat.
5. **Three-Zone Temporal Attention Triage** (`Dx2yPk0FsGM`)
   - Route updates into three distinct horizons: **Immediate (~1 min)** interruptive alerts (direct messages/critical breaches), **Near-Term (~1 hr)** notification tray, and **Async Pile (1+ day)** persistent in-app inbox. Deliver non-urgent prompts inside revealed user availability windows with quiet-hour caps.
6. **Constraint-Based Zero-Text Onboarding ("Sunflower Cost = 50")** (`GypAKofWGBk`)
   - Instead of tutorial modals users rage-click past, constrain the initial state so the single right first move is self-evident through action (e.g., starting currency = 50, economy unit = 50, combat unit = 100 disabled; or dropping directly into an editable canvas/prompt).
7. **Muscle-Memory Preservation & Marginal-User Guardrail in Redesigns** (`-51ocAD6zBI`, `BQLVgmhgtpQ`)
   - Breaking spatial anchors triggers acute loss aversion even if the new layout is "theoretically cleaner." And optimizing strictly for uncommitted marginal users degrades core workflows (either burying power tools in consumer apps or accumulating "thousand-toggle" enterprise bloat).
8. **Intentional Stopping Cues vs. Autopilot Loops** (`7EVZpW9Rdwk`, `-YVtZV4DjCE`)
   - Cut *mechanical* friction within a task, but keep honest decision checkpoints instead of erasing boundaries with infinite-scroll/pull-to-refresh autopilot loops.

---

## 3. Form & Interaction Layer (Behavior, Latency & Recovery)

1. **Decouple Status from Action (Two-State Toggle Ambiguity)** (`qSQZ8B-2nU0`)
   - Single-icon toggles (e.g., mic icon) force micro-hesitation: *"does this show current state or what clicking will do?"* Separate state readout from action button, or pair unmistakable color + shape + text label.
2. **Non-Punitive Recovery Stack (Replace "Are You Sure?" Modals)** (`4HWPFd8CQo8`, `7nnyv4yJGJc`, `5t8dh3DSdBk`, `GypAKofWGBk`)
   - Match friction strictly to reversibility (**Consequentiality-Scaled Interruption**):
     - *Routine actions:* zero modal interruption + **optimistic updates** + **press-to-arm / release-to-commit / drag-away-to-cancel** + **undoable transient selections** (`Cmd+Z` recovers accidental deselections).
     - *Reversible deletions/sends:* **silent recovery buffers** (Gmail 5–30s Undo Send) and **auto-expiring limbo** (30–60 day trash) instead of confirmation nag modals.
     - *Irreversible destruction:* explicit action-blocking friction (typing the resource name to unlock `Delete`).
3. **Stakes-Calibrated Latency & Perceived Speed** (`XqhduyTnEM8`, `z3Lo5QT7nME`, `rAVV4kAYlI8`)
   - *Low-stakes frequent edits:* optimistic local-first updates + speculative pre-execution on pre-commit intent.
   - *High-stakes irreversible actions (payments/transfers):* never flash to completion in `< 200ms` (feels like a dropped click); show a brief reassurance state (~1s) or clear arrival confirmation.
   - *Waits > 400ms:* **structural skeleton pre-parsing** (pre-loads spatial hierarchy before data arrives), **occupied-time stage transparency**, and **rolling-window (~10s) progress estimation** with goal-gradient pacing so bars never stall at 99%.
4. **Zero-Enter / Subtle-Exit Rule & Origin-Anchored Interruptible Motion** (`z3Lo5QT7nME`, `icRjQePEa_A`, `rAVV4kAYlI8`)
   - Suppress entrance animations on keyboard-invoked commands (`Cmd+K`) and high-frequency menus (instant open, subtle exit confirmation). Anchor spatial transitions to their exact trigger origin, keep them mid-flight interruptible, and use bistable snap thresholds so drawers/sheets never stall half-open.
5. **Precision Menu & Picker Ergonomics** (`icRjQePEa_A`, `b00sgRR_Vc0`, `5t8dh3DSdBk`, `qSQZ8B-2nU0`, `4HWPFd8CQo8`)
   - **Safe-triangle hover geometry** so diagonal pointer movement toward submenus doesn't collapse them.
   - **Deferred re-sorting inside active pickers** (don't jump selected rows to the top while the menu is still open — prevents misclick chaos).
   - **Pre-focused filter inputs**, clean keyboard/pointer handoff, **stationary collapse toggles** anchored above expanded lists, and **forgiving invisible hitboxes**.
   - **Perceptual curve calibration:** map logarithmic human senses (volume, brightness) exponentially to linear slider travel.
   - **No silent mode-trap triggers** (`Insert` / `Scroll Lock` anti-pattern) without unmistakable persistent mode state.
6. **Just-in-Time Intent-Mismatch & Hidden-Gesture Discovery** (`GypAKofWGBk`, `-YVtZV4DjCE`)
   - Surface helper prompts only when user behavior signals a slip (*"You wrote 'attached' without a file"*) or a clumsy fallback (teaching a one-handed shortcut only when struggling with two-hand pinch).
7. **AI-Era Hybrid UX ("Fuzzy Input, Spatial Control")** (`7DN3Ectm6UY`, `f32W5BEzWN0`, `KG4ONHqF1qg`, `b00sgRR_Vc0`, `5t8dh3DSdBk`, `ZoVLS-Wxr1s`)
   - Direct manipulation wins on habitual low-complexity actions (visible anchors + muscle memory) until controls collapse into nested menus/submenus.
   - Natural language lowers *input* friction (tolerant of typos/imprecision), but pure chat walls fail at *output* for complex/parallel workflows (linear reading + verification anxiety).
   - **Anchored Hybrid UI:** keep a familiar spatial scaffold for overview and verification, anchor AI entry points to selected objects (using existing patterns), favor clickable examples and 2–3 visual options over blank prompt boxes (recognition over recall), stream reasoning outputs (effort heuristic), and land AI results as directly editable native primitives.

---

## 4. Visual Language Layer (Identity, Signifiers & Craft)

1. **Container Grammar & Semantic Shape Integrity** (`qSQZ8B-2nU0`, `FQVRfadJkJk`)
   - Container geometry communicates semantics in ~100ms (segmented pill = exclusive switcher; isolated pill = action; small inline pill = read-only tag; switch = independent boolean). Never distort canonical control shapes for aesthetic styling (e.g., round multi-select checkboxes collide with radio-button mental models).
2. **Safe-Surface Ornamentation & Self-Terminating Micro-Rewards** (`DYdLq9icgrI`, `icRjQePEa_A`, `HdozqSVF-VM`)
   - Put personality, warmth, and playful craft strictly in zero-risk moments — post-action confirmations, state-communicating micro-interactions (like hover tool shadows), or self-terminating milestone rewards — never adjacent to primary or destructive buttons (Gmail "Mic Drop" lesson).
3. **Controlled Imperfection & Calm Scan Density** (`q1SWw7i9LQc`, `b00sgRR_Vc0`)
   - In an era of sterile AI templates, subtle domain-native texture and human-toned copy signal real authorship without adding structural clutter. Meanwhile, high-throughput triage tools benefit from calm, compact scan density rather than inflated airy spacing that forces endless scrolling.
4. **Affordance Guardrail Against Over-Minimalism** (`rAVV4kAYlI8`, `HdozqSVF-VM`)
   - Flat/invisible controls work only for universal platform habits (vertical scroll, tap). Any non-standard gesture or interactive surface needs minimal directional affordances (peeked edges, grab handles, subtle depth).

---

## 5. Polish Layer (Optical & Sensory Micro-Friction)

1. **Tooltip Warm-Up + Zero-Delay Scrubbing** (`z3Lo5QT7nME`, `icRjQePEa_A`): dwell delay on first hover (longer on familiar chrome, shorter on unfamiliar icons), then `0ms` delay across adjacent toolbar buttons once open.
2. **Pure `#000000` OLED Smearing & Dark-Gradient Banding** (`qSQZ8B-2nU0`): avoid pure black in scrolling dark UIs (OLED pixel wake lag smears against dark grays) and dither/layer smooth dark gradients.
3. **State-Aware Caret & High-Frequency Noise Suppression** (`qSQZ8B-2nU0`, `7DN3Ectm6UY`): blink text cursors when idle for fast visual search, hold solid while typing; suppress repetitive visual popups on large, high-frequency controls.
4. **End-of-Page State Anchoring** (`FQVRfadJkJk`): ultra-minimal screens need a subtle terminal anchor so users know rendering finished rather than wondering if content is still loading.
5. **Easing, Concentric G2 Curves & Zero-Latency Materiality** (`z3Lo5QT7nME`, `wLIgrGAIRsE`, `HdozqSVF-VM`): ease-out for enters/exits, ease-in-out for on-screen moves; concentric corner nesting; never ship heavy glass/blur effects that drop frames and turn polish into lag.
