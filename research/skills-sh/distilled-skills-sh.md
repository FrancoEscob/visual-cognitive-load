# Audit of Top `skills.sh` Skills (Keep vs. Discard)

Evaluated ~20 popular `skills.sh` skills across UX, UI design, cognitive load, polish, copywriting, dashboards, and Knaflic / data visualization. Everything was filtered ruthlessly against our V5 architecture; generic 101 material, bloated pipelines, and duplicates were discarded.

## Verdicts

| Source (`skills.sh`) | Verdict | Rationale |
|---|---|---|
| `anthropics/knowledge-work-plugins/data-visualization` | **High value** | Value-based category sorting, line-chart non-zero baseline exception vs. bar zero-baseline, bullet charts over gauges, `2:1–3:1` time-series ratio, sequential vs. diverging ramps, red/green CVD trap + blue/orange defaults, scope subtitles. |
| `miqdadbadjuber/anti-slop/antislop-copywriting` | **High value** | Never fabricate specifics, cluster-based detection + anti-over-sterilization, high-signal structural AI tells (mind-verbs on inanimate UI, deferred subjects, colon-reveal headings, bullets-for-an-argument). |
| `coreyhaines31/marketingskills/copywriting` | **High value** | 3-mode copy triage (Blank/Slop vs. Real Voice vs. Point Edit), Leave-It-Alone test, Decline-with-Unlock for unsupported claims, Ration the Punch, banning negation lists. |
| `leonxlnx/taste-skill` (`copy-tells`, `copy-voice`, `copy-moves`, `SKILL.md`) | **High value (copy & craft gems; pipeline discarded)** | Gen-2 copy tells (virtue words, default cast names, invented specifics, stat strips), Over-Correction table, Category+Buyer hero, Plain Zone rule, copy cut-order, behaviors over value pillars, single autonomous motion loop + pause > 5s, one accent per micro-fragment, no textures behind live UI text, real domain artifact over filler mockups, fade-crop / anti-shrink hygiene. |
| `pbakaus/impeccable` (`impeccable`, `clarify`, `polish`, `critique-rubric`) | **Selective gems (`distill` discarded)** | Surface intent calibration (`Operate / Read / Persuade / Experience`), 5-cause empty states, destructive naming + Undo priority, honest error/loading rules, 5-step Polish triage order, 4-way drift classification, `cog/context-switch` cross-screen decision fragmentation, expert over-scaffolding check. |
| `wshobson/agents/kpi-dashboard-design` | **1–2 gems** | Inline metric formula transparency, pairing system proxies with user-perceived outcomes, matching granularity to decision horizon, rolling-baseline anomaly alerts. |
| `anthropics/knowledge-work-plugins/build-dashboard` | **1–2 gems** | Visual cardinality caps, instant cross-filter updates (disable enter animations), `"Data as of"` freshness stamp. |
| `ryanthedev/design-for-ai/data-viz` | **1–2 gems** | Don't stack competing preattentive cues across unrelated targets; flag cherry-picked date ranges. |
| `content-designer/ux-writing-skill/ux-writing` | **1–2 gems** | `Delete` vs. `Remove` verb precision, `<= 14`-word microcopy ceiling coupled to field labels, terse routine confirmations. |
| `wondelai/skills/ux-heuristics` | **1–2 gems** | Effort per click beats click count; Undo beats routine "Are you sure?" modals; no hover-only critical info. |
| `cursor/plugins/principle-redesign-from-first-principles` | **1–2 gems** | Anti-bolt-on rule: re-triage Structure when adding a new feature rather than bolting it onto the margin. |
| `anthropics/knowledge-work-plugins/ux-copy` | **Discard** | Basic UX writing 101 already covered more tightly in `ui-copy-unslop.md`. |
| `ingeleyton/storytelling-with-data-skill/storytelling-with-data` | **Discard** | Thin book-chapter index; every concrete Knaflic rule already captured sharper in `dashboards-and-tables.md`. |
| `wshobson/agents/data-storytelling` | **Discard** | Generic presentation platitudes with no concrete UI/dashboard rules. |
| `mastepanoski/claude-skills/cognitive-walkthrough` | **Discard** | Heavy waterfall ceremony duplicating our *Guessing* mechanism, *scent*, and *5-Stage Loop*. |
| `pbakaus/impeccable` (`distill`) | **Discard** | 100% covered more precisely by our 5 Layers, 6 Mechanisms, and Screen Contract deltas. |
