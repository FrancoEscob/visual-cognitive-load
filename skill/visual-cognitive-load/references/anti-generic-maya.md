# Anti-Generic Craft & MAYA (Low Cognitive Load Without SaaS Slop)

Read this reference when the brief opens **visual language** (a new product, a restyle), or when a screen reads as generic or theatrical. When visual language is closed, the product's existing system outranks every default here.

## Core Thesis: Separate Clarity from Generic Templates

LLMs conflate two independent axes:
- **Extraneous Cognitive Load -> drive to zero** (speed of comprehension, focal salience, crisp boundaries, effortless controls).
- **Brand Identity & Spatial Character -> push to the MAYA edge** (atmosphere, light, materials, typography voice, spatial architecture, 1–2 functional signatures).

**MAYA Rule (Hekkert et al., 2003):** Keep **atomic interactions** familiar (buttons act like buttons, inputs clearly accept text, calendars look like calendars, keyboard shortcuts work as expected) while making **spatial architecture, atmosphere, and domain signature** unmistakably original.

---

## 1. Abduction-2 Domain Framing (Before Choosing Any Layout)

Never jump from *"task type -> default template"*. Spend deliberate *Potential Load* reframing the problem around the product's world:

```text
Domain:     [3–5 tangible concepts, objects, materials, or rhythms from this world]
Color world:[natural surfaces, light source, and 1 intentional accent — OKLCH ramps]
Signature:  [1 visual or spatial element that could ONLY belong to this product AND aids comprehension]
Rejecting:  [Default 1 -> Domain alternative], [Default 2 -> Alternative], [Default 3 -> Alternative]
```

**Litmus test:** Remove the brand name from your framing. Could a reader still tell what product this is? If not, deepen the framing.

**Tone calibration guardrail:** Translate domain metaphors into **materials, light, proportion, and structure** — never literal cosplay copy (e.g., an executive accelerator named *Astral* gets obsidian surfaces, optical light horizon, and a 12-week trajectory arc — *not* "Pre-Flight Launchpad" or sci-fi spaceship labels).

---

## 2. Visual Hierarchy: Grayscale-First & De-Emphasis

Design structure in grayscale first; add accent color last (~60% dominant surface, ~30% secondary structural surfaces, ~10% intentional accent).

- **Emphasize by de-emphasizing:** Quiet secondary labels, metadata, and chrome so the single focal point dominates effortlessly.
- **Combine three levers together (never size alone):**
  - *Primary focal / value:* largest scale + semibold/bold (`600–700`) + highest APCA luminance (`Lc 85–95`).
  - *Supporting copy:* base size (`14–16px`) + regular (`400`) + `Lc 75–85`.
  - *Labels & metadata:* medium (`500`), either `14px` and up at `Lc 60` or `12–13px` at `Lc 75`: small text is quieted by size and weight, since it needs the contrast to stay legible.
  - *Disabled / whisper chrome:* `Lc 30–40`.
- **Modular type scale:** Pick a real ratio (`1.2` dense tool, `1.25` product app, `1.333` editorial) and round to whole pixels. Tighten tracking slightly on large headings (`-0.02em` to `-0.035em`), keep `text-wrap: balance` on headlines, `text-wrap: pretty` on prose, and `font-variant-numeric: tabular-nums` on every counter, price, date, or KPI.
- **Vary spatial rhythm:** Group tightly related items (`4–8px`), separate sub-blocks (`16–24px`), separate major regions (`32–64px`). Monotone identical gaps everywhere signal zero hierarchy.

---

## 3. Structural Separation Without Carditis *or* Invisible Hairlines

Solve both sides of the container paradox (Palmer & Rock, 1994):

1. **Inside a group -> Proximity first.** Never wrap every small item or stat inside its own bordered box.
2. **Between distinct modules -> One clear boundary strategy, committed consistently:**
   - *Light mode:* subtle tonal canvas shift (`#F6F6F4` canvas + `#FFFFFF` raised object) OR crisp layered elevation shadow (`0 0 0 1px rgba(0,0,0,.06), 0 2px 6px rgba(0,0,0,.04)`).
   - *Dark mode:* **3 distinct stepped lightness planes** (e.g., canvas `#07070A` -> panel `#111117` -> interactive control/input `#191922`) paired with readable borders (`>= Lc 15–25`, never invisible 6–8% white on near-black).
3. **One separation method per boundary:** Avoid stacking a heavy border *and* a large drop shadow on the same surface.
4. **Concentric radii:** For nested rounded elements, keep `outerRadius = innerRadius + padding`.

---

## 4. Purpose-Shaped Visual Grammar (Kill Cloning Across All UI Types)

Every section or domain entity must be recognizable **by silhouette and composition before reading a single word** — never repeat the same card template block after block:
- **Dashboards & SaaS:** A **decision alert** reads as an urgent actionable block; a **task queue** reads as checkable rows with owner/status; a **recorded meeting** reads as a media/decision item (play/duration); a **calendar** reads as a real spatial time grid; a **metric** reads as a hero tabular figure + delta or trajectory strip. Secondary utilities (help chat, quick actions, long queues) live as **on-demand** floating triggers or drawers.
- **Landing pages & marketing webs:** A **hero** leads with one clear proposition + 1 dominant CTA + a tangible product/brand visual; a **how-it-works** reads as a real visual sequence or interactive preview; a **comparison** reads as a sharp side-by-side; **social proof** reads with real typography/metrics; **pricing** highlights the recommended tier clearly — replacing the generic "3 identical icon-in-tinted-square cards" repeated down the page.
- **Forms, onboarding & e-commerce:** Product imagery or current step owns the stage, selectors show clear active state, and persistent summaries/progress stay visible without competing with the active input.

### 3-Layer Progressive Disclosure (Viewport Discipline)
1. **First glance (decide and orient):** Only the primary message, focal visual/status, and 1 dominant next step (`<= 4 +/- 1` chunks).
2. **On scroll (depth):** Supporting KPIs, full metrics, explanations, proof, or comparisons — each scroll band holds its own clear focus without echoing the first glance.
3. **On demand (detail):** Secondary queues (*"67 pending"*), settings, help chat, advanced filters, and raw tables live inside drawers, popovers, accordions, or subviews with clear *information scent*.

---

## 5. Multi-Viewport Scale Discipline (`390px` / `1440px` / `2560px`)

- **390px (mobile):** Primary navigation and core CTA sit within thumb reach; inputs `>= 16px` font; horizontal padding `16–20px`; zero horizontal overflow; reflow by priority.
- **1440px (laptop desktop):** Standard executive density (`14–15px` body, `40–44px` controls, `1120–1280px` content frame).
- **2560px (27" 2K monitor):** Let atmospheric canvas/signature breathe full-bleed, while scaling the work container gracefully (`1320–1560px` max-width, `15–16px` base body) so UI neither shrinks into a postage stamp nor stretches text into 160ch lines.
- **Never copy poster scale from image references:** Image generators inflate headlines to ~60px and buttons to ~75px; extract *palette, lighting, materials, and composition* from references, then calibrate pixel sizes strictly in real browser CSS.

---

## 6. Four Pre-Delivery Craft Checks

Run all four before presenting work:

1. **Swap Test:** Replace your typeface with system default and your layout with a sidebar + card grid. If the product's soul doesn't break, you defaulted — sharpen the signature and spatial framing.
2. **Squint Test (Blur):** Blur your eyes (or apply `filter: blur(4px)`). The single focal point, major module boundaries, and CTA must remain unmistakable; nothing decorative should scream louder than the task.
3. **Signature Test:** Point to 3–5 concrete UI places where your domain signature lives and *helps the user orient* (not wallpaper).
4. **What-is-NOT-Slop Filter:** Never flatten a clearly motivated bold choice (high contrast, asymmetric balance, dramatic display headline, single accent wash, intentional non-sidebar navigation). Remove **unmotivated defaults**, never deliberate craft.
