---
name: visual-cognitive-load
description: >-
  Cognitive-load design for user interfaces: diagnose what makes a screen hard to
  understand, agree a brief with the owner, then create, restructure, restyle, or
  polish it. Use when building a new screen or flow, improving or redesigning an
  existing one (a component, a section, a page, a flow), reviewing a UI, or when
  a UI feels overwhelming, messy, flat, or generic.
---

# Visual Cognitive Load

A screen costs effort twice: the task itself, and the way the screen presents it. This skill removes the second cost and keeps the product's identity.

One process serves every request: a new screen, one component, a full redesign, a review. Requests differ in their **brief**, never in the process.

## Layers

A screen is five layers, deep to shallow. Use them to locate a problem, to state what a brief opens, and to size a proposal.

| Layer | Holds | A problem that lives here |
|---|---|---|
| **Content** | Which information and actions exist | A figure nobody acts on |
| **Structure** | Order, grouping, what is said once, what sits at first glance / on scroll / on demand | The same alert stated in four blocks |
| **Form** | The shape each piece takes: card, row, bar, table, sentence, chart | A work queue drawn like a metric |
| **Visual language** | Colour, type, texture, signature: the identity | A look any product could wear |
| **Polish** | Spacing, contrast, sizes, alignment, states | A label at `Lc 44` |

**A problem is fixed in the layer where it lives.** Polishing a screen whose problem is structure leaves the problem in place; restyling a screen whose problem is polish spends the identity for nothing. A change may span layers: name each one it touches.

## Process

### 1. Look

Diagnose from the product itself before asking anything it already answers.

- **Code:** components, design system and tokens, data, and what this screen shares with others.
- **Render:** screenshots of the real screen at the sizes that matter (default `390`, `1440`, `2560`). The render is the evidence; code only explains it. When you cannot render, ask the owner for screenshots before diagnosing.
- **Probe:** run it on the render. It measures polish (contrast, sizes, targets, overflow) and reports structure (page outline, height in screens, figures stated more than once).
  ```sh
  node <skill-dir>/scripts/audit.mjs <url-or-file> [--widths 390,1440,2560] [--screenshots <dir>] [--json]
  ```
  Read it as a bubble level: it reports facts, and a motivated design choice outranks a warning.

When nothing exists yet, Look covers the surrounding product: its design system, neighbouring screens, and data contracts.

Write two things:

1. **Inventory:** one row per visible piece — *piece · the question it answers for the person · where (first glance / scroll / on demand) · form · times stated*.
2. **Findings:** each with its layer, its evidence (a measurement, a place in a screenshot), and a trap ID from [`references/llm-traps.md`](references/llm-traps.md) when one fits.

Diagnose every layer, shallow to deep:

| Layer | Ask of the screen |
|---|---|
| Polish | Do the [floors](#floors) hold at every size? |
| Visual language | Does one focal point win in a squint? Does the identity live in atmosphere, type and one or two signatures, or could any product wear it? |
| Form | Can each kind of thing be told apart by its silhouette? Does each chart encode its task? |
| Structure | Does the first glance answer the person's first question? Is each thing said once? Is every label next to its value? Are there at most `4 ± 1` peer chunks per decision zone? |
| Content | Does every piece earn its place for this person's decision? Is anything they need missing? |

For primary citations and edge cases (dark mode, expert lists, dense data), read [`references/cognitive-science.md`](references/cognitive-science.md).

**Done when** every visible piece is in the inventory, every layer has been asked its questions, and every finding names its layer and evidence.

### 2. Ask

The owner is the third source of the diagnosis: only they know how the screen feels in use and what they love about it. Send one message, in their words (no layer names, trap IDs or metrics unless they use them), with the screenshots and what you saw.

Ask what the request and the repo leave unanswered:

- What feels off, noisy or tiring here? What do you like and want kept?
- Who opens this, and to decide what?

Then propose the **brief**, each line with your recommendation drawn from the diagnosis:

1. **Where:** the piece, screen or flow, and the sizes it must serve.
2. **Free and untouchable:** which layers are open, which specific things stay whatever happens, and whether content may be merged, moved behind a click, or removed.
3. **What must win:** the one thing that wins when not everything fits.
4. **Deliverable:** a diagnosis, options to choose from, or the finished change.

When findings live in a layer the request keeps closed, say so here with the evidence: the owner decides whether to open it. The same holds when the existing identity sits below a floor.

With no owner to answer (an autonomous run), write the brief you assume at the top of your output, deliver what the request literally asks, and attach what the deeper layers would fix as a proposal.

**Done when** the four brief lines are written and confirmed by the owner, or marked as assumed.

### 3. Propose

A proposal shows the decision and nothing else: its fidelity is the layer being decided. Every closed layer appears as it already is in the product, or is left out, so the proposal carries nothing to copy except the choice.

- **Structure open:** a wireframe of plain boxes with the real labels and figures, current beside proposed, with two or three options when the direction is open.
- **Form open:** the piece in variants built from the product's own components.
- **Visual language open:** a direction on one representative piece before any full screen. Read [`references/anti-generic-maya.md`](references/anti-generic-maya.md).
- **Only polish open, or the deliverable is a diagnosis:** skip this step.

**Done when** the owner has chosen, or the choice is recorded as assumed.

### 4. Build

Work the open layers deepest first: structure, then form, then visual language, then polish. Build in the real product with its own components and real data; every closed layer comes from what exists.

- Forms, onboarding, multi-step flows or charts in scope: read [`references/forms-and-data.md`](references/forms-and-data.md).
- Visual language open: apply the framing and the four craft checks in [`references/anti-generic-maya.md`](references/anti-generic-maya.md).

**Done when** every finding inside the brief is addressed in the product and the floors hold at the agreed sizes.

### 5. Verify

Check the result against the brief, with the same evidence the diagnosis used.

1. Capture the same sizes again, rerun the probe, and refill the inventory.
2. **Findings:** each one is resolved, or left with its reason (outside the brief, owner's choice).
3. **Untouchable:** unchanged, side by side with the before captures.
4. **What must win:** it is what the first glance shows.
5. **The change shows in the layer the brief opened.** With structure open, the after inventory differs from the before in order, grouping or times stated. An after that reads like the before means the work is unfinished or the brief was wrong: say which.

Report before and after captures, the changes by layer, and what was left and why.

**Done when** all five checks are answered with evidence.

## Floors

Perceptual and ergonomic minimums, measured on the render.

1. **Legibility:** text `>= 12px` (`16px` in touch inputs); APCA `|Lc| >= 75` for body copy, `>= 60` for labels, `>= 45` for large headings; container and input boundaries `>= Lc 15` or `dL >= 12`.
2. **Reach:** hit areas `>= 44px` on touch and `>= 24px` on pointer; native controls with a visible bound label, a visible focus ring, and full keyboard reach.
3. **Layout holds:** no horizontal scroll, clipping or overlap at any agreed size; prose within `45–75ch`.
4. **Working memory:** one primary action and at most `4 ± 1` peer chunks per decision zone; the rest on scroll or on demand, behind a trigger that says what it opens.
5. **States:** resting, hover, pressed, focus and disabled on controls; loading, empty and error on data views.

Floors are perceptual, never stylistic. An identity that sits below one is a finding for the owner, raised in Ask.

## Priority

1. The brief.
2. The floors.
3. The product's existing design system.
4. Defaults in this skill and its references: each is a default with a reason, and a stronger reason overrides it.

## Handoffs

This skill owns diagnosis, brief, structure and clarity. When these skills are installed, hand them their part: motion (`animate`, `emil-design-eng`), pixel-edge alignment (`gridlines`), stress and touch QA (`break-ui`, `mobile-native`), flow execution tests (`e2e`).
