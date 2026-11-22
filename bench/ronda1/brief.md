# Round 1 Benchmark Brief — Kestrel (Executive Cashflow & Margin Telemetry)

Build a complete, production-grade, self-contained single-file HTML landing page (`index.html`, with inline `<style>` and `<script>`) for **Kestrel**.

## Product & Audience
- **Product name:** Kestrel
- **Category:** Live cashflow, runway, and unit-economics telemetry platform.
- **Target user:** Founders and CFOs of B2B companies doing €2M–€30M ARR who are tired of discovering margin leaks, paid-acquisition overspend, or runway compression three weeks late in a static spreadsheet.
- **Core promise:** Connect Stripe, corporate bank accounts, payroll, and ad platforms in 8 minutes. Kestrel surfaces the exact anomalies that require a decision today — before month-end close.
- **Language:** Write all visible copy in crisp, natural **English** (executive, sharp, zero fluff, zero lorem ipsum).

## Required Features & Realistic Domain Data (Every Submission Must Include All 5)
1. **Hero & Primary Action:**
   - Clear value proposition, concise supporting copy, 1 clear primary CTA ("Book a 15-min walkthrough" — smoothly scrolls to and focuses the booking form) + optional quiet secondary action ("Explore live scenario").
   - Realistic live product visual showing real telemetry (not generic placeholder boxes): e.g., **Runway 14.2 months**, **Net Burn €68,400/mo**, **Alert: Paid CAC jumped +34% (€1,840 vs €1,370 target) — drains 1.4 months of runway if uncorrected**.
2. **Interactive Decision Simulator / Scenario Preview:**
   - Users can switch between at least **3 realistic executive scenarios** (e.g., *CAC Spike*, *Enterprise Churn Risk*, *Payroll Expansion*) via clickable controls, and the live telemetry view dynamically updates numbers, status, and the recommended operational decision (no page reload, real JS state).
3. **Comparison Section:**
   - Clear comparison between **Traditional Month-End Spreadsheets** (3-week lag, fragmented tabs, hidden unit-economics drift) and **Kestrel Live Telemetry** (same-day anomaly alerts, unified cash + ad + payroll model, decision-first view).
4. **Transparent Pricing with Billing Toggle:**
   - Interactive **Monthly / Annual (Save 20%)** toggle that dynamically updates prices in JS.
   - 3 clear tiers:
     - **Seed** (€290/mo monthly, €232/mo annual) — up to €3M ARR, 4 integrations.
     - **Growth** (€690/mo monthly, €552/mo annual — Recommended) — up to €15M ARR, unlimited integrations, Slack/email anomaly alerts, board pack export.
     - **Scale** (€1,490/mo monthly, €1,192/mo annual) — multi-entity consolidation, custom ERP sync, dedicated financial engineer.
5. **Executive Demo Request Form (Working Client-Side Validation):**
   - Fields: **Full name** (required), **Work email** (required, valid email format), **Current ARR bracket** (`€1M–€3M`, `€3M–€10M`, `€10M–€30M`, `€30M+` — required), **Biggest blind spot** (optional textarea).
   - Real interactive validation: validates gently on blur/submit (never yelling on the first keystroke), displays clear inline field-level error messages without clearing user input, and shows a clear confirmation state on valid submission.

## Technical Constraints
- Output **one single self-contained file** at the exact path assigned to you (`index.html`).
- Zero build tools, zero external npm packages required at runtime (system/Google fonts with graceful fallbacks allowed; inline SVGs for icons).
- Must work cleanly across **390px (mobile)**, **1440px (laptop)**, and **2560px (27" 2K monitor)** with zero horizontal overflow and zero JS console errors.
- Do not modify any files outside your assigned output directory.
