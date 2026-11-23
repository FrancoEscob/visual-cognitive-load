---
name: visual-cognitive-load
description: >-
  Cognitive-load design for user interfaces: apps, dashboards, landings, forms,
  onboarding. Use when building a new screen or flow, improving an existing UI,
  reviewing a UI, or when a UI feels overwhelming or generic.
---

# Visual Cognitive Load

A screen costs its reader effort twice: once for the task itself, and once for the way the screen presents it. This skill is about removing the second cost while the product stays recognizably itself.

Read it as a way of working, not a procedure. You already know how to design and build interfaces. What follows is what tends to go wrong when an agent does it, a vocabulary that prevents it, and the few numbers worth measuring.

Scale all of it to the request. Someone who asks for one label to be easier to read wants that label fixed and checked. Someone who says a screen feels like too much is asking for everything below. When unsure how much applies, weigh what a wrong call would cost: a change that is cheap to see and undo can simply be made, and one that moves what people rely on deserves evidence, a conversation and something to look at first.

## Why interface work goes wrong

Four failures account for most bad outcomes. The rest of this guide exists to avoid them.

- **Judging from code.** How hard a screen is to read only shows when it is rendered, at the sizes and in the states people actually meet.
- **Fixing in the wrong layer.** Re-spacing or recoloring a screen whose trouble is its organization leaves the trouble intact. Restyling a screen whose trouble is small spends its identity for nothing.
- **Deciding what belongs to the owner.** What the product must keep, what matters most on a screen, and what may be removed are theirs to say. An agent that guesses either rebuilds what the owner loved or polishes what they wanted rethought.
- **Showing more than the decision.** A mockup that redraws the product gets built literally, approximations included.

## Layers

A screen is five layers, deep to shallow. They give you a place to put each problem and a way to say what a change may touch.

| Layer | Holds | A problem that lives here |
|---|---|---|
| **Content** | Which information and actions exist, and the words they use | A price with nothing to compare it to |
| **Structure** | Order, grouping, emphasis, what is said once, what waits behind a scroll or a click | A checkout that asks for the card before showing the total |
| **Form** | The shape and behavior of each piece: card, row, table, chart, control | A to-do queue drawn like a statistic |
| **Visual language** | The identity: palette, typefaces, texture, signature | A look any product could wear |
| **Polish** | Spacing, contrast, sizes, alignment | Helper text too faint to read |

A problem is fixed at its cause, which is the deepest layer it lives in. Work from there outward, because polishing something that is about to move is wasted.

Emphasis belongs to structure. What a screen puts first is a decision about order, drawn with the scale, weight and color the product already has. That keeps hierarchy fixable when the owner wants the look left alone.

## Look first

The render is the evidence, and code only explains it. Capture the real screen at the sizes and in the states that matter for this request, and say what you could not see instead of inferring it.

- At phone widths, emulate touch. Many products size their targets only for touch, so a desktop browser narrowed to a phone measures the wrong thing.
- A capture can mislead: an animation caught halfway, a fixed bar stamped over content, a blank tail. Confirm in the page before calling something a finding.
- Check each theme the product offers, since contrast problems often live in only one.

The probe takes the mechanical measuring off your hands. It reports contrast grouped by color pair, text sizes, hit areas, overflow, the page outline, its height in screens, figures stated more than once, and what is loud in the first screenful.

```sh
node <skill-dir>/scripts/audit.mjs <url-or-file> [--widths 390,1440] [--screenshots <dir>] [--scope "<selector>"] [--json]
```

For a page behind a login, pass the session with `--cookie name=value` or `--storage-state <file>`, or inject the probe into a browser you have already signed in to:

```js
await page.addScriptTag({ path: "<skill-dir>/scripts/cognitive-probe.js" });
const report = await page.evaluate(() => window.__cognitiveProbe({ scope: "main" }));
```

It measures; it does not judge. A motivated design choice outranks any note it prints, and it sees polish far better than structure, so what the screen puts first is still yours to read from the captures.

For anything larger than a single piece, write down what is on the screen: each piece, the question it answers for the reader, and where else the same fact is told. Structural problems stay invisible until they are listed.

## What costs a reader effort

These are the mechanisms. Each one shows up differently on a form, a dashboard or a landing page, and you can recognize the instances yourself.

- **Hunting.** Nothing wins the first glance, or several things compete for it, so the reader has to work out where to start.
- **Holding.** The reader must keep something in mind to make sense of something else: too many unfamiliar options at one level, a label far from its value, a legend far from its line, a step that depends on remembering an earlier one.
- **Re-checking.** The same fact told in several places makes the reader verify that the copies agree. Repetition the design intends is different: a headline that states the key figure, or a status word that backs up a color, is doing a job.
- **Decoding.** Jargon, a figure with nothing to judge it against, different kinds of things drawn alike, a chart whose encoding does not match the question.
- **Guessing.** A control that does not say what it does or whether it worked, or a trigger that hides what it opens.
- **Straining.** Text too faint or too small, targets too small to hit, a layout that breaks at some size.

For forms, onboarding, multi-step flows and charts, [`references/forms-and-data.md`](references/forms-and-data.md) holds the specifics. For sources and edge cases (dark mode, expert lists, dense data), see [`references/cognitive-science.md`](references/cognitive-science.md).

## The brief

Four things belong to the owner. A request usually settles some of them, the product settles others, and the rest you ask.

1. **Where.** The piece, screen or flow, and the sizes it must serve.
2. **What is free and what stays.** Which layers may change, which specific things stay whatever happens, and whether content may be merged, moved behind a click or removed.
3. **What comes first.** What the reader should see first and do next. Often these are a pair, such as a figure that says how bad and the action that fixes it.
4. **How far.** A diagnosis, options to choose from, or the finished change.

Ask after you have looked, so the owner answers about something concrete. Send one message in their everyday words, with the captures and the few findings that matter most, and word each recommendation so that "yes" accepts it. When the owner or the repository already has a format for agreements, write the brief in that format.

Two questions only the owner can answer, and they are worth asking openly: what feels off or tiring here, and which things about how this looks or works are not negotiable. A guess at the second is how identities get broken.

Recommend from what you found. Open the layers where the causes are. Leave the identity, every piece of information, and whatever other screens share (the shell, shared components) as they are unless the request names them. When your strongest finding sits somewhere the request did not open, whether a closed layer, a neighboring section or a shared piece, say so with the evidence and let the owner decide.

Promise numbers only after measuring. "It fits in the first screen" or "half as long" is a target to take from a measured proposal.

The brief stays live. When the owner corrects course, even after seeing the result, change the line it touches and go back to whatever depended on it.

When the request and the product already settle the brief, go to work. When the diagnosis finds nothing serious, say so: leaving a screen alone is a valid recommendation. With no owner to answer, your recommended brief stands, limited to what you actually saw rendered; record it at the top of your output as assumed.

## The proposal

A proposal shows the decision and nothing else. Whatever is not being decided appears exactly as the product has it, or is left out. A redrawn approximation of the product's look is new visual language that nobody asked for, and it is what gets copied into the build.

When you have the product's code, the cheapest faithful proposal is usually the product itself: its real pieces rearranged behind a temporary switch, or the live page rearranged in the browser, captured at real size and measured. When there is no product yet, plain blocks sized to their real content serve the same purpose. Offer two or three options when the direction is open, with your pick and its cost.

Show a proposal before building whenever the structure or form of something people rely on is changing, even if the finished change was requested, because a rebuild after "this is not what I meant" costs more than a look. Skip it when only polish is in play.

## Build and check

Build in the real product, with its own components and data, deepest layer first. Remove whatever scaffolding the proposal needed.

The work is done when:

- the same captures, taken again, show the change;
- what should come first does, in a squint of the first screenful;
- what was to stay is unchanged, side by side with the before;
- the change is visible in the layers the brief opened, and if the after reads like the before, you say whether the work is unfinished or the brief was wrong;
- the product's own checks pass, or you say which you could not run;
- your report tells the owner what changed, what you left and why, including findings that fell outside the brief.

## Minimums worth measuring

These are roughly where reading and tapping start to fail for many people. Use them as the bar for what you add or change, and as findings about what already exists.

- **Text size:** 12px and up; 16px in touch inputs, since iOS zooms the page below that.
- **Contrast (APCA):** `Lc 75` for running text and for anything under 14px, `Lc 60` for larger labels and headings, `Lc 45` for large headings (24px bold or 36px). Container and input edges `Lc 15`, or a lightness step of 12.
- **Color is never the only carrier** of a state: pair it with a word, an icon or a shape.
- **Hit areas:** 44px on touch, 24px with a pointer.
- **Layout:** no horizontal scroll or overlap at any size in play; running text 45 to 75 characters wide.

They bend in three situations, and each time the decision is the owner's.

- **Rank.** Contrast is also how a screen says what is secondary. When reaching a minimum would lift a secondary text to the brightness of a primary one, do not take that step on your own. Offer the choice: a larger or heavier text at the lower contrast, or the smaller step as a recorded exception.
- **The product's own rules.** When the product validates contrast or type with another model (WCAG ratios per token, a fixed type scale), keep the role it gives each token and report the gap once, per color pair, as a finding about the whole product.
- **An identity below a minimum.** That is a finding for the owner. Change it when they open it, and record the exception when they keep it.

## Opening the visual language

When the brief opens the look itself, for a new product or a restyle, read [`references/anti-generic-maya.md`](references/anti-generic-maya.md) before choosing anything.

## Handoffs

This skill covers diagnosis, the brief, structure and clarity. Where these skills are installed, hand them their part: motion (`animate`, `emil-design-eng`), pixel-edge alignment (`gridlines`), stress and touch QA (`break-ui`, `mobile-native`), flow tests (`e2e`).
