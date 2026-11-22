---
name: visual-cognitive-load
description: >-
  Cognitive-load design for user interfaces: apps, dashboards, landings, forms,
  onboarding. Use when building a new screen or flow, improving an existing UI,
  reviewing a UI, or when a UI feels overwhelming or generic.
---

# Visual Cognitive Load

Remove the effort a screen adds on top of the task itself, and keep the product's identity.

## How to use this guide

The process below is the full path for an open request such as "improve this screen". A request arrives with part of the **brief** already written, and each step does only the work the request leaves open. "Raise this label's contrast" names the piece, the layer and the change: look at that piece, change it, check it. Judge how much applies by what a wrong call would cost: a change that is cheap to see and undo needs little process; one that moves what people rely on needs all of it.

The brief is live. When the owner corrects course at any point, including after seeing the result, update the line it touches and return to the earliest step that line feeds.

## Layers

A screen is five layers, deep to shallow.

| Layer | Holds | A problem that lives here |
|---|---|---|
| **Content** | Which information and actions exist, and the words they use | A figure with nothing to judge it against |
| **Structure** | Order, grouping, emphasis, what is said once, what sits at first glance / on scroll / on demand | The same alert stated in four blocks |
| **Form** | The shape and behavior of each piece: card, row, bar, table, chart, control | A work queue drawn like a metric |
| **Visual language** | The identity: palette, typefaces, texture, signature | A look any product could wear |
| **Polish** | Spacing, contrast, sizes, alignment | A label at `Lc 44` |

**Fix a problem at its cause: the deepest layer it lives in.** Polishing a screen whose problem is structure leaves the problem in place; restyling a screen whose problem is polish spends the identity for nothing.

**Emphasis is structure.** What wins the first glance is decided in structure and drawn with the scale, weight and color the visual language already has, so it stays open when the identity is closed.

## Process

### 1. Look

Gather the evidence that exists before asking anything it already answers. Cover the area the request names and what surrounds it; the whole screen when it names none.

- **Code,** where you have it: components, design system and tokens, data, and what this screen shares with others.
- **Render:** screenshots of the real screen at the sizes that matter (default `390`, `1440`, `2560`), through its whole scroll, and in the states that stress it: empty, overloaded, long text. The render is the evidence; code only explains it. Mark whatever you could read only in code, and ask the owner for those captures in step 2.
- **Probe:** run it on the render. It measures polish (contrast, sizes, hit areas, overflow) and reports structure (page outline, height in screens, figures stated more than once).
  ```sh
  node <skill-dir>/scripts/audit.mjs <url-or-file> [--widths 390,1440,2560] [--screenshots <dir>] [--json]
  ```
  For a page behind a login, inject [`scripts/cognitive-probe.js`](scripts/cognitive-probe.js) into your own signed-in browser session and call `window.__cognitiveProbe()`.
  Read it as a bubble level: it reports facts, and a motivated design choice outranks a warning.

When the screen does not exist yet, the evidence is the task, the domain, the data it will show and whatever product surrounds it (design system, neighboring screens); the inventory lists the pieces the screen will need.

Write two things:

1. **Inventory:** one row per piece the person meets in that area, shell included; for a flow, one block of rows per step — *piece · the question it answers for the person · where (first glance / scroll / on demand) · form · times the same fact is stated across the area*.
2. **Findings:** each with its layer, its evidence (a measurement, a place in a capture), and a trap ID from [`references/llm-traps.md`](references/llm-traps.md) when one fits.

Ask each layer its questions. For a request that names its layer, ask that layer and the ones below it, where the cause may sit.

| Layer | Ask of the screen |
|---|---|
| Polish | Do the [floors](#floors) hold at every size? |
| Visual language | Does the identity live in atmosphere, type and one or two signatures, or could any product wear it? |
| Form | Can each kind of thing be told apart by its silhouette? Does each control show what it does and confirm that it worked? Does each chart encode its task? |
| Structure | In a squint of the first screenful, does one thing win, and is it the answer to the person's first question? Is each thing said once? Is every label against its value? Is each group built around one decision? Does every trigger say what it opens? Does any decision zone ask a newcomer to weigh more than `4 ± 1` unfamiliar peer chunks (ordered lists and expert tables are exempt)? |
| Content | Does every piece, and every step of a flow, earn its place for this person's decision? Can every figure be judged against a target, a period or a threshold? Are the words the person's own? Is anything they need missing? |

- Forms, onboarding, multi-step flows or charts in scope: read [`references/forms-and-data.md`](references/forms-and-data.md) before diagnosing, and apply it again when building.
- For primary citations and edge cases (dark mode, expert lists, dense data): read [`references/cognitive-science.md`](references/cognitive-science.md).

**Done when** the captures, the probe run and the inventory cover the area and sizes in play, what you could not get is listed to request from the owner, and every finding names its layer and evidence.

### 2. Ask

Send the owner one message in their everyday words, describing what they will see: the captures, the findings that matter most (five at most), and the questions below. Layers and trap IDs stay in your notes. When the diagnosis finds nothing serious, say so: leaving the screen as it is is a valid recommendation.

Ask what the request and the repo leave unanswered:

- What feels off, noisy or tiring here? What do you like and want kept?
- Who opens this, and to decide what?

Then propose the **brief**. A line the request already settles is stated; every other line carries your recommendation, worded so that "yes" accepts it.

1. **Where:** the piece, screen or flow, and the sizes it must serve.
2. **Free and untouchable:** which layers are open, which specific things stay whatever happens, and whether content may be merged, moved behind a click, or removed.
3. **What must win:** the one thing that wins when not everything fits.
4. **Deliverable:** a diagnosis, options to choose from, or the finished change.

Recommend from the diagnosis: open the layers where the findings live; keep the identity, every piece of information reachable, and whatever is shared with other screens (the shell, shared components) as it is, unless the request names them. When findings live in a layer the request keeps closed, say so with the evidence: the owner decides whether to open it.

When the request settles all four lines and the diagnosis agrees, go straight to the work. When the deliverable is a diagnosis, this message is the deliverable, and it ends with the brief you would recommend for the fix.

In an autonomous run with no owner present, your recommended brief stands, with Where limited to what you saw rendered: record it at the top of your output as assumed.

**Done when** the owner has confirmed the four lines or handed you the choice. "Assumed" is valid only in an autonomous run.

### 3. Propose

A proposal renders only the open layers, true to scale, so the decision is the one thing on the page. A closed layer is shown by the product itself (its own components, or crops of its captures) or left out as plain blocks: a hand-drawn approximation of the identity is new visual language, which the brief has not opened.

- **Content open:** the inventory with each piece marked keep, merge, move behind a click or remove, plus what is added.
- **Structure open:** the real pieces rearranged, or plain blocks sized to their real volume (a twelve-row table reads as twelve rows) with the real labels and figures; current beside proposed, with what moved or merged marked; two or three options when the direction is open.
- **Form open:** the piece in variants built from the product's own components.
- **Visual language open:** a direction on one representative piece before any full screen. Read [`references/anti-generic-maya.md`](references/anti-generic-maya.md).
- **Only polish open, or the deliverable is a diagnosis:** skip this step.

**Done when** the owner has chosen or handed you the choice. In an autonomous run, record your choice and its reason.

### 4. Build

Work the open layers deepest first: content, structure, form, visual language, polish. Build in the real product with its own components and real data; every closed layer comes from what exists.

With visual language open, apply the framing and the four craft checks in [`references/anti-generic-maya.md`](references/anti-generic-maya.md).

**Done when** every finding inside the brief is implemented in the product, and the product builds and renders without errors.

### 5. Verify

1. Capture the same sizes and states again, rerun the probe, and refill the inventory.
2. **Floors:** they hold at every agreed size; any the owner chose to keep below is listed as an accepted exception.
3. **Findings:** each one is resolved, or left with its reason (outside the brief, owner's choice).
4. **Untouchable:** unchanged, side by side with the before captures.
5. **What must win:** it wins a squint of the first screenful.
6. **The change shows in the layers the brief opened.** With structure open, the after inventory differs from the before in order, grouping or times stated. An after that reads like the before means the work is unfinished or the brief was wrong: say which.

Report the before and after captures, the changes by layer, and what was left and why.

**Done when** every check above is answered with evidence.

## Floors

Perceptual and ergonomic minimums, measured on the render. Your own changes always meet them. An identity that already sits below one is the owner's call: raise it as a finding, change it only when they open it, and record the exception when they keep it.

1. **Legibility:** text `>= 12px` (`16px` in touch inputs); APCA `|Lc| >= 75` for body copy and for any text under `14px`, `>= 60` for larger labels and headings, `>= 45` for large headings (`24px` bold or `36px`); container and input boundaries `>= Lc 15` or CIE `dL* >= 12`.
2. **Signal:** every state carried by color is also carried by text, an icon or a shape.
3. **Reach:** hit areas `>= 44px` on touch and `>= 24px` on pointer; native controls with a visible bound label, a visible focus ring, and full keyboard reach.
4. **Layout holds:** no horizontal scroll, clipping or overlap at any agreed size; prose within `45–75ch`.
5. **States:** resting, hover, pressed, focus and disabled on controls; loading, empty and error on data views.

## Priority

1. The brief.
2. The floors, unless the brief excepts one by name.
3. The product's existing design system.
4. Defaults in this skill and its references: each is a default with a reason, and a stronger reason overrides it.

## Handoffs

This skill owns diagnosis, brief, structure and clarity. When these skills are installed, hand them their part: motion (`animate`, `emil-design-eng`), pixel-edge alignment (`gridlines`), stress and touch QA (`break-ui`, `mobile-native`), flow execution tests (`e2e`).
