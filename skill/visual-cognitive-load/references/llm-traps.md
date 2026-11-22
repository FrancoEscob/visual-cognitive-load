# UI Traps (`cog/*`)

Stable IDs for failures seen in real LLM-generated and hand-built interfaces. Cite the exact ID in a finding. Each trap sits under the layer where it is fixed, deep to shallow.

---

## Content

| ID | Symptom | Cognitive failure | Fix |
|---|---|---|---|
| `cog/unanchored-figure` | A figure with no target, period, threshold or base beside it; a `+500%` with no absolute value. | The reader cannot judge it, so it costs attention and returns nothing; relative-only numbers anchor falsely. | Pair every figure with what it is judged against; show absolute and relative together. |
| `cog/jargon` | Internal names, acronyms or raw formulas as labels. | Forces decoding before meaning (recall over recognition). | The person's own words; the formula on demand. |
| `cog/self-explaining-ui` | Paragraphs explaining how the screen works, a kicker above every title. | Redundancy effect (Sweller); slows layer-cake scanning (NN/g). | Let labels and affordances carry it; cut the explanation or move it on demand. |

---

## Structure

| ID | Symptom | Cognitive failure | Fix |
|---|---|---|---|
| `cog/echo` | The same figure, alert, period or status stated in several blocks of one page. | Redundancy effect (Sweller): the reader re-verifies that the copies agree. | State it once where the decision happens; elsewhere link to it or leave it out. |
| `cog/label-value-gap` | A label far from its value, a legend far from its series, an error far from its field. | Split-attention effect: the eye bridges the gap and holds one end in memory. | Put the label against the value; label series directly. |
| `cog/flat-hierarchy` | Headings, values, labels and body within `1–2px` or similar greys; nothing wins a squint. | No pre-attentive entry point (Treisman; Ware). | Rank the pieces, then separate the ranks on three levers at once: size (`>= 1.2x` per step), weight, luminance. |
| `cog/competing-salience` | Several filled buttons, bright badges, animated dots or loud surfaces at one level. | Conjunction search: when everything pops, nothing does. | One dominant primary action per decision zone; quiet the rest with the tokens that exist. |
| `cog/false-grouping` | Pieces grouped by where they fit the grid or by data source, so one decision needs several blocks. | Breaks the mental model; the reader assembles the answer across regions. | Group by the decision each set of pieces supports. |
| `cog/volume-anxiety` | Raw overwhelming counts on arrival, ungrouped metrics, a wall of fields. | More than `4 ± 1` unfamiliar chunks in working memory (Cowan). Ordered lists and expert tables are exempt (Seow). | Show the one next step; keep the overview on demand. |
| `cog/mystery-trigger` | A `…` menu, bare icon or vague tab hiding primary content or actions. | No information scent (Pirolli & Card): costly pogo-sticking. | A trigger that says what it opens: label, count or preview. |
| `cog/widget-squatting` | Secondary utilities (chat, feedback, long history) holding permanent space in the main workspace. | Splits the single locus of attention (Raskin). | Move them behind a trigger that says what it opens. |

---

## Form

| ID | Symptom | Cognitive failure | Fix |
|---|---|---|---|
| `cog/feature-homogenization` | Different kinds of things (tasks, meetings, metrics, alerts) drawn with one card or list component. | Forces reading to tell entities apart (Norman). | Give each kind its own grammar: a calendar is a grid, a task is a status row, a metric is a figure with its delta. |
| `cog/carditis` | Bordered or shadowed cards nested three or more deep. | Edge density and contour congestion (Rosenholtz). | Proximity inside groups; one boundary method between regions. |
| `cog/placeholder-trap` | Placeholder as label, errors on first keystroke or in a distant banner, input cleared on failure. | Recall over recognition; split attention (Sweller; NN/g). | Visible bound label, helper text outside the input, blur-first inline error, input preserved. |
| `cog/interaction-dead-ends` | `<div onClick>` without keyboard or focus; a switch that needs Save; missing hover, pressed, loading, empty or error states. | Breaks *Act* and *Learn* in the interaction loop (Norman). | Native controls, `< 100ms` press feedback, visible focus, designed states. |

---

## Visual language

| ID | Symptom | Cognitive failure | Fix |
|---|---|---|---|
| `cog/left-stripe-slop` | Coloured bar on one edge of cards or callouts, purple-blue gradients, icon-in-tinted-square rows, emoji as icons. | A generic tell that lowers perceived craft. Applies to unmotivated defaults, never to a product's deliberate signature. | Full subtle borders or surface steps, a calibrated SVG icon set, a domain-derived palette. |
| `cog/theme-cosplay` | Literal themed vocabulary or screensaver backgrounds in a serious tool. | Breaks MAYA typicality and trust; adds decorative noise. | Express the domain through light, material, type and one functional signature. |

---

## Polish

| ID | Symptom | Cognitive failure | Fix |
|---|---|---|---|
| `cog/low-contrast` | Text below its APCA floor (`Lc 75` body and any text under `14px`, `60` larger labels, `45` large headings). | Lower acuity raises reading effort, most for small text in negative polarity (Piepenbrock et al.). | Raise the text token one luminance step. When the token is global, report it as one finding for the whole product. |
| `cog/small-text` | Readable text below `12px`, or touch inputs below `16px`. | Acuity limit; iOS zooms inputs under `16px`. | Raise to the floor; move whisper-level metadata on demand. |
| `cog/small-target` | Hit area below `44px` on touch or `24px` on pointer. | Fitts's Law: small, close targets cost time and errors. | Enlarge the hit area (padding or an invisible extension), keeping the visual size. |
| `cog/colour-only` | A state, category or alert told apart by colour alone. | Invisible to colour-blind readers; forces colour-to-meaning recall for everyone. | Add text, an icon or a shape to the colour. |
| `cog/invisible-boundaries` | `6–8%` borders on dark surfaces (`< Lc 15`), or no tonal step between panels and inputs. | Broken figure-ground and common region (Palmer & Rock): modules melt, inputs vanish. | Three stepped surface planes with `>= Lc 15` edges; distinct fills for controls. |
| `cog/dark-halation` | Pure `#FFFFFF` on `#000000`, or small light-on-dark body copy. | Retinal blooming in negative polarity. | Soft off-white on deep charcoal; body `>= 14px`; line-height near `1.55`. |
| `cog/optical-misalignment` | Labels, icons or buttons miss their container's dominant edge by `>= 2px`. | More alignment axes raise visual entropy (Miniukovich). | Align through shared inset tokens, never single-item nudges. |
| `cog/viewport-scale-drift` | Horizontal overflow, overlap, prose beyond `75ch`, poster-scale headings, or content lost in a wide monitor. | Broken reading measure and density. | Cap prose at `45–75ch`; scale the work frame per size. |

---

## Process

| ID | Symptom | Failure | Fix |
|---|---|---|---|
| `cog/wrong-layer-fix` | The change lands in a different layer than the cause of the finding it answers: a recolour or re-spacing for a structural problem, or a restyle for a polish problem. | The extraneous load stays where it was, or the identity is spent for nothing. | Fix each finding at its cause; when the brief keeps that layer closed, tell the owner. |
