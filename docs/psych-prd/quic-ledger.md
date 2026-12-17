# Psychological PRD: `quic-ledger` — Dual-SDK Double-Entry Engine (`mockups/quic-ledger/v3-warm/`)

## 1. Target Visitor & Emotional State
- **Audience Segment:** Staff systems engineers, fintech CTOs, quantitative developers, and technical auditors evaluating the accounting substrate beneath `spending.money`, `options.vision`, and `quic.trading`.
- **Incoming Anxiety / Friction:** Deep skepticism caused by floating-point rounding drift (`0.1 + 0.2 != 0.3`), mutable `UPDATE accounts SET balance = ...` race conditions, FIFO lot discrepancies between backend services (Go desktop vs. Ruby/Rails cloud), and unverified ledger migrations.
- **3-Second Hero Validation:** *"One Immutable Double-Entry State Machine. Identical Execution in Go and Ruby."* — Speaks directly to engineering rigor without flashy dev-tool dark-mode gimmicks.

## 2. Single Psychological Goal
- **Primary Conversion Action:** **`Run Interactive Golden Vector Verifier ->`** (scrolls directly to / activates the live Go + Ruby Golden JSON Test Vector harness and architectural specification).
- **Explicit Non-Goals / Demoted Actions:** No competing cloud SaaS signup buttons (`quic-ledger` is Quic Financial's foundational dual-SDK accounting kernel); secondary links to consumer/trading consumers (`spending.money`, `options.vision`) remain quiet inline links.

## 3. Friction Points & Trust Triggers
| Moment of Friction | Visitor Skepticism / Fear | Adjacent Trust Trigger / Risk Reversal |
| :--- | :--- | :--- |
| Evaluating dual-language parity | *"How do a Go desktop binary and a Rails PostgreSQL cluster never diverge on FIFO or fee rounding?"* | Adjacent proof microcopy: *"10/10 shared Golden JSON State Vectors · Byte-identical integer `_cents` & `BigDecimal` post-states enforced in CI"* |
| Inspecting journal immutability | *"How are broker corrections or option assignments handled if rows can never be updated?"* | Live **Append-Only Reversal & Adjustment Entry** demonstration (`ImmutableRecord` + cryptographic `SHA-256` event idempotency) |
| Auditing FIFO & multi-leg cost basis | *"Does it handle partial lot closes, IRS Pub 550 put assignment basis folding, and § 1256 splits?"* | Interactive Golden Vector selector testing *Zero-Based Envelope Transfer*, *Multi-Leg Option Roll*, and *Put Assignment Basis Fold* |

## 4. Editorial Tone & Token Mapping
- **Mood Descriptors (3–4):** Architectural, Mathematical, Editorial, Deterministic.
- **Selected Token Profile:** *Calm, Grounded & High-Trust* warm paper editorial surface (`#FBF8F3`) + *Authoritative, Analytical & Precision-Engineered* `1px` hairline specification tables and `JetBrains Mono` `tabular-nums`.
- **80/20 Viewport Focal Target:**
  - **80% Dominant Element:** `Fraunces` engineering headline + single `emerald-800` CTA + balanced Debit/Credit invariant proof card (`SUM(debits) == SUM(credits)`).
  - **20% Receded Elements:** Top ecosystem ribbon, quiet runtime tags (`Go 1.23+`, `Ruby 3.3+ / Rails 8`), footer links.

## 5. Cognitive Section Plan (Max 3–4 Chunks per Group)
1. **Above the Fold (First Friend — Safety):** Warm `#FBF8F3` editorial split hero with `Fraunces` headline, single `emerald-800` CTA + CI invariant microcopy, and a crisp balanced journal posting card (`17,800 _cents == 17,800 _cents`).
2. **Proof / Authority (4 Kernel Invariants):** `SUM(dr) == SUM(cr)` (atomic transaction enforcement), `0 Floats Allowed` (`int64 _cents` & `decimal(15,6)`), `10 / 10 Golden Vectors` (Go + Ruby cross-SDK parity), `Append-Only Journal` (zero mutable balance columns).
3. **Core Offer (Third Friend — Logic, 3 Architectural Pillars):**
   1. *Append-Only Double-Entry Invariants* (balances derived strictly from immutable postings; corrections post explicit contra-entries).
   2. *Zero-Float Fixed-Precision Arithmetic* (compile/lint-enforced ban on `Float` / `.to_f` across currencies, contracts, and per-contract fees).
   3. *Deterministic FIFO & Option Lot Lineage* (unified state machine for equity lots, option rolls, and IRS Pub 550 assignment basis folding).
4. **MAYA Delight Element (Second Friend — Dopamine):** Interactive **Dual-SDK Golden JSON Vector Runner** where clicking 1 of 3 canonical vectors (*Vector 01: Envelope Allocation*, *Vector 04: Credit Spread 50% Harvest*, *Vector 08: CSP Assignment -> FIFO Equity Lot*) renders the input JSON, identical Go struct & Ruby `BigDecimal` ledger postings, and `PASS · 0¢ Drift` digest.
5. **Risk Reversal & Final Action:** 3 technical FAQs (Handling upstream broker restatements without `UPDATE`/`DELETE`, SQLite vs. PostgreSQL serialization guarantees, Integrating `quic-ledger` across the Quic Financial suite) + single CTA to explore `options.vision` and `spending.money` live on top of the kernel.
