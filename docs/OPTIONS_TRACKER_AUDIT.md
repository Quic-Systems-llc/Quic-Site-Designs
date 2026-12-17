# `options_tracker` Functional Audit & `options.vision` (V3 Warm) Architecture Mapping

**Audited Source Repository (Read-Only):** `Quic-Systems-llc/options_tracker` (Rails 7.1 + PostgreSQL + Sidekiq)  
**Target Upgrade Deliverable:** `mockups/options.vision/v3-warm/` (`index.html` Public Storefront + `app.html` Interactive Application Suite)  
**Design System & Behavioral Standard:** Canonical **V3 Warm** (`mockups/shared/v3-warm-tokens.css`) + `psychological-web-design` (Mode A)

---

## 1. Executive Summary of `options_tracker` Audit

`Quic-Systems-llc/options_tracker` is a functional Rails derivatives portfolio and tax-lot tracker connecting to **Robinhood** (`RobinhoodClient` with Pathfinder device approval / MFA) and **Charles Schwab** (`SchwabClient` OAuth 2.0). It implements genuine domain capabilities—`TaxLot` cost-basis tracking, `RollChainService` backwards order-traversal lineage, `PositionService` covered-call locked-share collateral detection, `PortfolioAnalyzer` multi-account concentration overlap checks, dual `Cashflow` vs. `Taxable P&L` accounting lenses, and daily trading calendars.

However, the legacy `options_tracker` UI and controller layer exhibit **four critical architectural and cognitive UX defects** that **Options Vision 2.0 (`options.vision`)** eliminates:

1. **Legacy Manual CSV Import Anti-Pattern (ELIMINATED):**
   - `options_tracker` exposes `GET /trades/new_import`, `POST /trades/import`, `CsvImportService`, and prominent `"Import Trades"` buttons in both `_sidebar.html.erb` and `trades/index.html.erb`.
   - **`options.vision` Guardrail:** **ZERO CSV upload screens, dropzones, or import buttons exist anywhere.** 100% of trade, dividend, expiration, assignment, and ACH events enter through automated read-only brokerage API streams hashed into immutable `RawBrokerageEvent` (`SHA-256`) payloads.
2. **Mutable Row-Edit, Manual Merge & Float Drift Hacks (ELIMINATED):**
   - `options_tracker` allows mutable CRUD overrides (`strategies#edit`, `strategies#update`, `POST /strategies/merge`, `POST /trades/bulk_group`, `POST /trades/expire_all`, `accounts#edit`, `accounts#destroy`, and Avo admin table edits) and converts monetary amounts via `.to_f` in several view/controller aggregations.
   - **`options.vision` Guardrail:** **ZERO mutable trade row-edit/delete controls.** Every execution posts immutable `decimal(15,6)` / integer-cent double-entry `LedgerEntry` rows via `quic-ledger` (`SUM(debits) == SUM(credits)`), with deterministic `RollChain` DAG attribution and auditable adjustment entries rather than destructive database mutations.
3. **Working-Memory Overload ("AI Slop" 5-to-8 Card Grids — FIXED):**
   - `portfolio/index.html.erb` renders a **5-column** Account Summary bar immediately above an **8-card (`4x2`)** Realized P&L grid (`Today`, `This Month`, `1M`, `3M`, `6M`, `YTD`, `1Y`, `All Time`), overloading working memory.
   - **`options.vision` Upgrade:** Strictly caps every KPI strip and feature grid at **3 to 4 items maximum**, moving secondary time horizons (`MTD`, `YTD`, `1Y`, `All-Time`) into a crisp progressive-disclosure segmented control.
4. **Inconsistent Visual Chrome (Blue/Purple Gradients & Cold Gray Dark Mode — FIXED):**
   - `pages/home.html.erb` uses a generic Tailwind UI blue-indigo polygon hero with two competing buttons (`Get started` + `Log in`), while `symbols/show.html.erb` uses saturated purple/indigo/emerald/rose gradients (`from-indigo-600 via-indigo-700 to-purple-800`).
   - **`options.vision` Upgrade:** Unified 100% under **V3 Warm Light** (`#FBF8F3` warm paper canvas, `Fraunces` editorial serif, `Plus Jakarta Sans` prose, `JetBrains Mono` `tabular-nums`, `1px` warm stone hairlines, single `emerald-800` primary CTA) with a **V3 Warm Dark** (`#141210` warm espresso-stone) toggle inside `app.html` for extended analytical sessions.

---

## 2. Complete Route, View & Workflow Mapping (`options_tracker` -> `options.vision` V3 Warm)

| Legacy `options_tracker` Route & View | Legacy Functionality & Tables/Charts | Upgraded `options.vision` V3 Warm Destination | Key UX, Cognitive & Architectural Upgrades |
| :--- | :--- | :--- | :--- |
| `GET /` (`pages#home`, `pages/home.html.erb`) | Generic hero (`Get started` + `Log in`), 2x2 feature list (Multi-Custodian Sync, Tax Lot Accounting). | **`mockups/options.vision/v3-warm/index.html`** (Public Product Storefront) | Full `Empathy -> Proof -> 3-Pillar Offer -> Risk Reversal -> Zero-Friction Action` arc; single dominant CTA paired with *"Read-only trade events · We can never place orders or move funds"*. |
| `GET /dashboard` (`dashboard#index`, `_account_summary`, `trades/_charts`, `trades/_calendar`) | Custodian cards (Net Liquidity, Month/Day P&L, YTD P&L), Cashflow vs. Taxable toggle, YTD line chart, Win/Loss donut, P&L by Symbol bar chart, Month Calendar, ACH net contributions. | **`app.html` -> Tab 1: Executive Portfolio & Cashflow Dashboard** | 4-KPI summary strip (`Net Liquidity`, `Period Premium / Realized P&L`, `Campaign Win Rate`, `Net ACH & Settled Cash`); `Cashflow` vs. `Taxable P&L` segmented lens; 3-up chart & interactive monthly cashflow calendar. |
| `GET /trades/day/:date` (`trades#day_detail`, `day_detail.html.erb`) | Daily breakdown of Equity Buys/Sells, Option Opens (`BTO`/`STO`), Option Closes (`BTC`/`STC`), Lifecycle Events (`OEXP`/`OASGN`/`DIV`), and ACH Transfers. | **`app.html` -> Tab 1: Interactive Calendar Day Inspector** | Clicking any active calendar session expands the exact categorized daily ledger breakdown (`STO`/`BTC`/`OEXP`/`OASGN`/`DIV`/`ACH`) in place without losing context. |
| `GET /portfolio` (`portfolio#index`, `_summary`, `_equities`, `_positions`) & `GET /portfolio/history` | Equity curve (`1W`–`ALL`), 5-stat Account Summary, 8-card Realized P&L grid, Equities table with `locked_shares` Covered Call collateral, Open Option positions (`Strike`, `Exp`, `DTE`, `Net Basis`, `Breakeven`, `Mark`, `Return`). | **`app.html` -> Tab 2: Open Positions & Wheel Tracker** | Collapses 5+8 KPI clutter into a 4-KPI strip + period segmented control; dedicated **Open Option Legs & DTE** table and **Wheel / Covered Call Equity Collateral** view showing exact locked vs. uncovered shares. |
| `GET /portfolio/overlaps` (`portfolio#overlaps`, `overlaps.html.erb`) | `PortfolioAnalyzer#overlaps` detecting active strategies on the same underlying ticker across multiple brokerage accounts. | **`app.html` -> Tab 2: Cross-Account Concentration Risk Sub-View** | Clean warm-amber concentration callouts highlighting multi-custodian underlying overlap (`NVDA` across Schwab `••••6070` & Robinhood `••••4182`) with combined delta/notional exposure. |
| `GET /strategies` & `GET /strategies/:id` (`strategies#index`, `show`, `trades/_rolls`, `RollChainService`) | Active/Closed strategy list, Strategy Intent badges (`Income`, `Conviction`, `Hedge`, `Speculation`, `Repair`), Tags, `RollChainService` backwards order-traversal roll history, net credit, adjusted breakeven. *(Legacy had mutable `edit` & `POST /strategies/merge`.)* | **`app.html` -> Tab 3: Multi-Leg Roll-Chain Lineage** | Interactive `RollChain` DAG timeline (`Leg 1 STO -> Roll 1 BTC/STO -> Roll 2 BTC/STO -> Active / Assigned`); preserves Intent & Tag filters while **removing** all manual merge/edit mutations in favor of deterministic order-graph lineage. |
| `GET /symbols/:symbol` (`symbols#show`, `symbols/show.html.erb`) & `POST /trades/expire_all` | Ticker Equity holdings (`Shares`, `Avg Cost`, `Cost Basis`, `Market Value`), Unrealized P&L, Realized P&L across periods, cumulative P&L chart, symbol trade table. *(Legacy had manual `Process Expirations` button.)* | **`app.html` -> Tab 4: Ticker & Expiration Drilldown** | Interactive symbol switcher (`NVDA`, `SPY`, `MSFT`, `AAPL`), 4-KPI ticker strip (Wheel-adjusted basis + option harvest), automated **DTE Expiration Ladder** (`0–7d`, `8–21d`, `22–45d`, `46+d`), and IRS § 1091 30-day wash-sale status (**zero manual expire button**). |
| `GET /api_credentials` (`index`, `new`, `mfa`, `schwab_callback`), `GET /accounts`, `GET /trades` (`index`, `show`) & ~~`GET /trades/new_import`~~ | Robinhood MFA & Schwab OAuth connections, Account activation, paginated Trade Ledger (`Date`, `Account`, `Trans`, `Symbol`, `Strategy`, `Exp`, `Qty`, `Price`, `Amount`), Trade Detail DL. *(Legacy had CSV Import screen & mutable account/trade actions.)* | **`app.html` -> Tab 5: Read-Only Brokerage Sync & Immutable Ledger** + **Slide-Over `quic-ledger` Audit Drawer** | **100% replaces CSV upload UI** with Read-Only Brokerage Feed & Sync Health (`Schwab OAuth 2.0` + `Robinhood Read-Only`), SHA-256 `RawBrokerageEvent` stream, `$0.000000` balance parity proof, and click-any-trade **Immutable Double-Entry Receipt Drawer** (`SUM(dr) == SUM(cr)` + FIFO `TaxLot` IDs). |

---

## 3. Hard Guardrail Verification Checklist (Pre-Build Gate)

- [x] **Zero CSV Upload UI:** Neither `index.html` nor `app.html` contains `<input type="file">`, CSV upload dropzones, or `"Import CSV / Import Trades"` buttons.
- [x] **Read-Only Microcopy Present:** Brokerage connection CTAs explicitly display *"Read-only trade events · We can never place orders or move funds"*.
- [x] **Zero Mutable Trade Row-Edit / Delete Hacks:** Trade ledger rows, roll chains, and tax lots expose **Inspect SHA-256 Receipt** (read-only audit drawer) with zero inline edit, delete, manual merge, or manual expiration buttons.
- [x] **Strict `tabular-nums` & Chunking (`<= 4`):** All monetary values, strikes, DTE counters, Greeks, and percentages enforce `JetBrains Mono` / `tabular-nums`, and every KPI strip or pillar grid contains 3–4 items maximum.
