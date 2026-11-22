# UI Traps (`cog/*`)

Stable IDs for failures seen in real LLM-generated and hand-built interfaces. Cite the exact ID in a finding. Each trap sits under the layer where it is fixed.

---

## Polish

| ID | Symptom | Cognitive failure | Fix |
|---|---|---|---|
| `cog/low-contrast` | Text below its APCA floor (`Lc 75` body, `60` labels, `45` large headings). | Lower acuity raises reading effort, most in negative polarity (Piepenbrock et al.). | Raise the text token one luminance step. When the token is global, report it as one finding for the whole product. |
| `cog/small-text` | Readable text below `12px`, or touch inputs below `16px`. | Acuity limit; iOS zooms inputs under `16px`. | Raise to the floor; move whisper-level metadata on demand. |
| `cog/small-target` | Hit area below `44px` on touch or `24px` on pointer. | Fitts's Law: small, close targets cost time and errors. | Enlarge the hit area (padding or an invisible extension), keeping the visual size. |
| `cog/invisible-boundaries` | `6–8%` borders on dark surfaces (`< Lc 15`), or no tonal step between panels and inputs. | Broken figure-ground and common region (Palmer & Rock): modules melt, inputs vanish. | Three stepped surface planes with `>= Lc 15` edges; distinct fills for controls. |
| `cog/dark-halation` | Pure `#FFFFFF` on `#000000`, or small light-on-dark body copy. | Retinal blooming in negative polarity. | Soft off-white on deep charcoal; body `>= 14px`; line-height near `1.55`. |
| `cog/optical-misalignment` | Labels, icons or buttons miss their container's dominant edge by `>= 2px`. | More alignment axes raise visual entropy (Miniukovich). | Align through shared inset tokens, never single-item nudges. |
| `cog/viewport-scale-drift` | Horizontal overflow, prose beyond `75ch`, poster-scale headings, or content lost in a wide monitor. | Broken reading measure and density. | Cap prose at `45–75ch`; scale the work frame per size. |
| `cog/interaction-dead-ends` | `<div onClick>` without keyboard or focus; missing hover, pressed, loading, empty or error states. | Breaks *Act* and *Learn* in the interaction loop (Norman). | Native controls, `< 100ms` press feedback, visible focus, designed states. |

---

## Visual language

| ID | Symptom | Cognitive failure | Fix |
|---|---|---|---|
| `cog/flat-hierarchy` | Headings, values, labels and body within `1–2px` or similar greys; nothing wins a squint. | No pre-attentive entry point (Treisman; Ware). | Separate tiers on three levers at once: size ratio `>= 1.2x`, weight, and a four-step luminance ramp. |
| `cog/competing-salience` | Several filled buttons, bright badges, animated dots or decorative backgrounds behind active content. | Conjunction search: when everything pops, nothing does. | One dominant primary action and about `10%` accent budget. |
| `cog/left-stripe-slop` | Coloured bar on one edge of cards or callouts, purple-blue gradients, icon-in-tinted-square rows, emoji as icons. | A generic tell that lowers perceived craft. Applies to unmotivated defaults, never to a product's deliberate signature. | Full subtle borders or surface steps, a calibrated SVG icon set, a domain-derived palette. |
| `cog/theme-cosplay` | Literal themed vocabulary or screensaver backgrounds in a serious tool. | Breaks MAYA typicality and trust; adds decorative noise. | Express the domain through light, material, type and one functional signature. |

---

## Form

| ID | Symptom | Cognitive failure | Fix |
|---|---|---|---|
| `cog/feature-homogenization` | Different kinds of things (tasks, meetings, metrics, alerts) drawn with one card or list component. | Forces reading to tell entities apart (Norman). | Give each kind its own grammar: a calendar is a grid, a task is a status row, a metric is a figure with its delta. |
| `cog/carditis` | Bordered or shadowed cards nested three or more deep. | Edge density and contour congestion (Rosenholtz). | Proximity inside groups; one boundary method between regions. |
| `cog/placeholder-trap` | Placeholder as label, errors on first keystroke or in a distant banner, input cleared on failure. | Recall over recognition; split attention (Sweller; NN/g). | Visible bound label, helper text outside the input, blur-first inline error, input preserved. |

---

## Structure

| ID | Symptom | Cognitive failure | Fix |
|---|---|---|---|
| `cog/echo` | The same figure, alert, period or status stated in several blocks of one page. | Redundancy effect (Sweller): the reader re-verifies that the copies agree. | State it once where the decision happens; elsewhere link to it or leave it out. |
| `cog/label-value-gap` | A label far from its value, a legend far from its series, an error far from its field. | Split-attention effect: the eye bridges the gap and holds one end in memory. | Put the label against the value; label series directly. |
| `cog/volume-anxiety` | Raw overwhelming counts on arrival, ungrouped metrics, a wall of fields. | More than `4 ± 1` chunks in working memory (Cowan). | Show the one next step; keep the overview on demand. |
| `cog/widget-squatting` | Secondary utilities (chat, feedback, long history) holding permanent space in the main workspace. | Splits the single locus of attention (Raskin). | Move them behind a trigger that says what it opens. |
| `cog/self-explaining-ui` | Paragraphs explaining how the screen works, a kicker above every title. | Redundancy effect; slows layer-cake scanning (NN/g). | Let labels and affordances carry it; cut the explanation. |

---

## Process

| ID | Symptom | Failure | Fix |
|---|---|---|---|
| `cog/wrong-layer-fix` | The change lands in a different layer than the finding it answers: a recolour or re-spacing for a structural problem, or a restyle for a polish problem. | The extraneous load stays where it was, or the identity is spent for nothing. | Fix each finding in its own layer; when the brief keeps that layer closed, tell the owner. |
