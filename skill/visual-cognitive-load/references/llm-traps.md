# Empirical LLM UI Traps (`cog/*`)

Stable trap IDs combining cognitive-science failures, `badesign` / `design.how` behavioral traps, and empirical failure modes observed in real LLM-generated apps. Cite exact IDs during Branch B audits.

---

## Perception & Surface Traps (Pyramid Tier 1)

| ID | Smell / Symptom | Cognitive Failure | Positive Fix |
|---|---|---|---|
| `cog/flat-hierarchy` | Headings, values, labels, and body sit within 1–2px or similar gray shades; nothing wins the squint test. | Zero pre-attentive entry point (Treisman / Ware). | Separate tiers across 3 levers at once: modular size ratio (`>= 1.2x`), weight (`600` vs `400`), and 4-step APCA luminance ramp. |
| `cog/carditis` | Every section and sub-item sits inside bordered/shadowed cards nested 3+ levels deep. | High edge density & contour congestion (Rosenholtz / Miniukovich); Common Region noise. | Group internal items by proximity (`4–16px`), separate outer regions with generous whitespace (`32–64px`) or single surface steps. |
| `cog/invisible-boundaries` | Over-correction against carditis: 6–8% borders on dark surfaces (`< Lc 15`) or zero tonal contrast between panels and inputs. | Broken Figure-Ground & Common Region (Palmer & Rock); modules melt together and inputs vanish. | Use 3 clearly stepped surface lightness planes (`>= Lc 15–25` border/edge contrast) and distinct inset/elevated fills for controls. |
| `cog/dark-halation` | Pure `#FFFFFF` text on `#000000` canvas, or tiny `11–12px` light-on-dark body copy. | Retinal blooming & lower acuity in negative polarity (Piepenbrock et al.; APCA). | Use soft off-white (`#F0EFEA`) on deep charcoal/obsidian (`#08080C`), body `>= 14–15px` (`16px` on 2K), and relaxed line-height (`1.55`). |
| `cog/competing-salience` | Multiple filled bright buttons, neon badges, animated dots, or decorative starfields/grids competing behind active content. | Conjunction search & attention dilution (*"if everything pops, nothing does"*). | Commit to **1 dominant primary CTA** and **~10% accent budget**; keep backgrounds behind forms/tables calm and clean. |
| `cog/viewport-scale-drift` | Poster-sized 60px headings copied from image-gen mockups, OR tiny shrunk content lost inside a 2560px 2K monitor. | Disrupted reading measure (`< 30ch` or `> 75ch`) and disproportionate density. | Cap prose at `45–75ch`; scale work frames intentionally (`390px` full-bleed thumb-safe, `1440px` `1120–1280px`, `2560px` `1360–1560px` with `15–16px` base). |
| `cog/optical-misalignment` | Labels, icons, or toolbar buttons miss their container's dominant edge or horizontal center by `>= 2px`, or tiny raw Unicode arrows (`→`) sit inside buttons. | Extra alignment points raise visual entropy (Miniukovich; `gridlines`). | Measure ink edges, align containers via shared inset tokens (never single-item `ml-px` nudges), and use consistent SVG icon sets sized to text. |

---

## Coherence, Memory & Flow Traps (Pyramid Tier 2)

| ID | Smell / Symptom | Cognitive Failure | Positive Fix |
|---|---|---|---|
| `cog/feature-homogenization` | Distinct product objects (e.g., team tasks, recorded meetings, calendar schedule, metrics) rendered with the identical list/card component. | Forces conscious reading to tell entities apart; breaks mental models (Norman). | Give each entity class a distinct visual grammar (calendar = real grid, recording = play/duration card, task = status/owner row, metric = tabular figure). |
| `cog/volume-anxiety` | Greeting users with raw overwhelming counts (*"51 pending questions"*, 20 ungrouped metrics, 30-field form wall). | Working-memory overload (`> 4 +/- 1` chunks, Cowan) triggers immediate abandonment. | Surface the **1 concrete next step** with time estimate and progressive disclosure (`3–5` chunks per step) while keeping overview accessible on demand. |
| `cog/widget-squatting` | Secondary on-demand utilities (support chat, feedback form, long history) occupy permanent grid columns on the main workspace. | Hijacks single *locus of attention* (Raskin) and inflates viewport clutter. | Move secondary utilities to a contextual floating trigger, popover, or slide-over drawer with clear *information scent*. |
| `cog/recolor-redesign` | "Redesign" keeps the exact broken layout/list hierarchy of the old screen and only swaps palette tokens. | Leaves structural extraneous load untouched. | Re-architect around the user's real mental model and primary verb before touching colors. |
| `cog/placeholder-trap` | Input relies on placeholder as label/instructions, shows errors on the first keystroke, puts errors in a distant top banner, or clears input on failure. | Recall over recognition + Split-Attention (Sweller; NN/g 2025). | Persistent visible `<label>`, helper text outside input, blur-first inline error beside field (`aria-describedby`), preserve user input. |
| `cog/self-explaining-ui` | Paragraphs beneath every heading explaining how the screen works, uppercase micro-kickers stacked above every title, or redundant duplicate progress bars. | Redundancy Effect (Sweller) + Banner Blindness; slows Layer-Cake scanning (NN/g). | Let clear labels, affordances, and one single progress indicator speak; cut filler explanations and kicker clutter. |

---

## Identity & Slop Traps (Pyramid Tiers 3–4)

| ID | Smell / Symptom | Cognitive / Brand Failure | Positive Fix |
|---|---|---|---|
| `cog/left-stripe-slop` | Colored vertical bar on the left edge of cards, rows, or callouts; purple-blue AI gradients; icon-in-tinted-square 3-card rows; emoji as UI icons. | Unmistakable generic AI tell; undermines trust and perceived craft (`badesign`). | Use full subtle perimeter borders, clean surface elevation shifts, calibrated SVG icons, and domain-derived palettes. |
| `cog/theme-cosplay` | Literal sci-fi/playful terminology or screensaver backgrounds (*"Pre-Flight Launchpad"*, starfields behind inputs) in a serious tool. | Breaks MAYA typicality and professional trust; adds decorative noise. | Express the domain through physical light, materials, typography, and 1 functional signature while keeping copy crisp and executive. |
| `cog/interaction-dead-ends` | `<div onClick>` without keyboard/focus, missing hover/pressed/loading/empty states, or buttons that look disabled/static. | Breaks the *Act* and *Learn* stages of the Interaction Feedback Loop (Norman). | Native `<button>`/`<a>`, `< 100ms` pressed feedback (`scale(0.97)`), visible focus rings, and designed loading/empty/error states. |
