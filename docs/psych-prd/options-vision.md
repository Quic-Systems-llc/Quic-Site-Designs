# Psychological PRD: `options.vision` — V3 Warm Storefront & `options_tracker`-Grounded App Suite (`mockups/options.vision/v3-warm/`)

## 1. Target Visitor & Emotional State
- **Audience Segment:** Active multi-leg options, Wheel (`CSP -> Assignment -> Covered Call`), and vertical-spread traders managing accounts across Charles Schwab and Robinhood.
- **Incoming Anxiety / Friction:** Exhaustion from broken spreadsheets and retail trackers that lose cost-basis lineage after 2–3 option rolls, require brittle weekly CSV uploads, miscalculate wash sales / put assignments, or expose scary trading permissions.
- **3-Second Hero Validation:**
  - **Storefront (`index.html`):** *"Every Option Roll, Wheel Assignment, and Tax Lot—Reconciled Automatically without a Single CSV."*
  - **App Suite (`app.html`):** Instant, calm net-liquidity and roll-chain clarity with `$0.000000` brokerage parity across Schwab and Robinhood.

## 2. Single Psychological Goal
- **Primary Conversion Action:**
  - **Storefront (`index.html`):** **`Connect Read-Only Brokerage Feed ->`** (or launch the live interactive `options_tracker`-grounded App Suite via quiet secondary link).
  - **App Suite (`app.html`):** Inspect active multi-leg positions, roll chains, and immutable `quic-ledger` receipts through a clean 5-tab workspace with optional **V3 Warm Light / V3 Warm Dark** toggle.
- **Explicit Non-Goals / Demoted Actions:** **ZERO CSV upload buttons/screens** and **ZERO mutable trade row-edit/delete/manual-merge controls** anywhere in the storefront or app.

## 3. Friction Points & Trust Triggers
| Moment of Friction | Visitor Skepticism / Fear | Adjacent Trust Trigger / Risk Reversal |
| :--- | :--- | :--- |
| Connecting Schwab / Robinhood API | *"Could a bug or breach place trades or withdraw money from my brokerage?"* | Mandatory microcopy directly below CTA: *"Read-only trade events · We can never place orders or move funds"* |
| Auditing multi-month roll chains | *"Can I trust the adjusted breakeven and realized taxable P&L at tax time?"* | Click any row to open the **Immutable `quic-ledger` Audit Drawer** showing SHA-256 `RawBrokerageEvent` hash, `SUM(dr) == SUM(cr)` postings, and FIFO `TaxLot` IDs |
| Extended analytical desk sessions | *"Will bright paper strain my eyes during market hours, or turn into a neon casino dark mode?"* | Cohesive **V3 Warm Dark** toggle (`#141210` warm espresso-stone surfaces preserving `Fraunces` + `JetBrains Mono` `tabular-nums`) |

## 4. Editorial Tone & Token Mapping
- **Mood Descriptors (3–4):** Calm, Forensic, Authoritative, Precision-Crafted.
- **Selected Token Profile:** *Calm, Grounded & High-Trust* (Storefront) + *Authoritative, Analytical & Precision-Engineered* (App Suite with `V3 Warm Light` default & `V3 Warm Dark` companion).
- **80/20 Viewport Focal Target:**
  - **80% Dominant Element:** Storefront hero claim + single `emerald-800` CTA + live Roll-Chain Lineage preview card; in `app.html`, active 4-KPI strip + selected analytical table/chart.
  - **20% Receded Elements:** Custodian filter pills, `Light / Warm Dark` switch, SHA-256 sync health badge, floating switcher.

## 5. Cognitive Section Plan (Max 3–4 Chunks per Group)
### A. Public Product Storefront (`mockups/options.vision/v3-warm/index.html`)
1. **Above the Fold (First Friend — Safety):** Empathy-first headline eliminating CSV/roll anxiety, single `emerald-800` CTA (`Connect Read-Only Brokerage Feed ->`) + *"Read-only trade events · We can never place orders or move funds"*, and live `NVDA` 3-Roll Wheel Lineage preview card.
2. **Proof / Authority (4 Verified Metrics):** `0 Manual CSVs` (100% API event stream), `$0.000000 Drift` (`decimal(15,6)` ledger parity), `SHA-256 Hashed` (`RawBrokerageEvent` auditability), `FIFO + § 1256 + § 1091` (statutory tax-lot rules).
3. **Core Offer (Third Friend — Logic, 3 Outcome Pillars):**
   1. *Automated Read-Only Ingestion* (Schwab OAuth 2.0 & Robinhood streams—never CSVs).
   2. *Exact Roll-Chain & Wheel Lineage* (`STO -> BTC/STO -> OASGN` cost-basis continuity + locked share collateral).
   3. *Dual Cashflow vs. Statutory Tax Lens* (switch instantaneously between premium cashflow and CPA-ready realized `TaxLot` P&L).
4. **MAYA Delight Element (Second Friend — Dopamine):** Interactive **Cashflow vs. Statutory Tax Lens Preview** toggling how an assigned Cash-Secured Put (`NVDA $128P -> 100 shs`) posts differently in Cashflow vs. IRS Pub 550 cost basis.
5. **Risk Reversal & Final Action:** 3 concise FAQs (Read-only brokerage security, Why trades cannot be manually edited/deleted, Multi-account wash-sale & concentration detection) + single CTA launching the live interactive App Suite.

### B. Interactive Application Suite (`mockups/options.vision/v3-warm/app.html` — Mapped 1:1 from `options_tracker`)
- **Progressive Disclosure Workspace (4 Primary Analytical Views + Sync & Ledger View):**
  1. **Portfolio & Cashflow (`dashboard#index` + `trades/_calendar` + `day_detail`):** 4-KPI summary strip + `Cashflow / Taxable P&L` toggle + 3-up chart/calendar grid with interactive Day Detail drilldown.
  2. **Positions & Wheel (`portfolio#index` + `_open_options` + `_equities` + `overlaps`):** 4-KPI exposure strip + segmented sub-views for Open Option Legs, Wheel Locked-Share Collateral, and Multi-Account Concentration Overlaps.
  3. **Roll-Chain Lineage (`strategies#index` + `strategies#show` + `RollChainService`):** Deterministic multi-leg DAG timeline with Strategy Intent filters (`Income`, `Hedge`, `Conviction`) and cumulative credit/breakeven math.
  4. **Ticker & Expirations (`symbols#show` + DTE Ladder):** Interactive ticker selector (`NVDA`, `SPY`, `MSFT`, `AAPL`), 4-KPI ticker summary, and 4-bucket DTE Expiration Ladder (`0–7d`, `8–21d`, `22–45d`, `46+d`).
  5. **Read-Only Sync & Ledger (`api_credentials` + `trades#index` + `trades#show`):** Live Schwab & Robinhood read-only sync health + immutable `quic-ledger` journal table opening the **Slide-Over SHA-256 Double-Entry Receipt Drawer**.
