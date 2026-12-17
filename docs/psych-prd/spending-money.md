# Psychological PRD: `spending.money` — Canonical V3 Warm Storefront (`mockups/spending.money/v3-warm-minimalist/`)

## 1. Target Visitor & Emotional State
- **Audience Segment:** Intentional households, couples, and former YNAB 4 / Monarch / Quicken budgeters tired of $109/year cloud subscriptions, broken bank-sync balances, and surveillance-prone web apps.
- **Incoming Anxiety / Friction:** Subscription fatigue ("paying monthly rent just to count our own money"), privacy anxiety over storing years of family transactions on third-party servers, and credit-card overspending confusion.
- **3-Second Hero Validation:** *"A calm, private home for every dollar you earn."* — Pairs the tactile calm of paper envelopes with local-first ownership on the family's own computer.

## 2. Single Psychological Goal
- **Primary Conversion Action:** **`Download Free 34-Day Trial`** (zero-risk native desktop download for macOS, Windows, or Linux).
- **Explicit Non-Goals / Demoted Actions:** Demote direct license purchase above the fold to a quiet secondary text/ghost link (`Or own lifetime v2 for $79 once ->`) so two equal-weight solid buttons never compete for attention.

## 3. Friction Points & Trust Triggers
| Moment of Friction | Visitor Skepticism / Fear | Adjacent Trust Trigger / Risk Reversal |
| :--- | :--- | :--- |
| Hero Trial Download CTA | *"Will this ask for a credit card or lock my data in a proprietary cloud?"* | Microcopy directly under CTA: *"No credit card or cloud signup · Plain `.sqlite` file stays on your Mac, Windows, or Linux computer"* |
| Credit card envelope math | *"How do I stop accidentally spending money already swiped on a Visa?"* | Interactive hero envelope card demonstrating **Family Visa Payment Reserve** (`$1,120.00` automatically set aside) |
| Lifetime `$79` Pricing CTA | *"What happens if Quic Systems goes offline years from now?"* | Offline Ed25519 cryptographic license key verification + 34-day unconditional trial & refund guarantee |

## 4. Editorial Tone & Token Mapping
- **Mood Descriptors (3–4):** Warm, Tactile, Calm, Grounded.
- **Selected Token Profile:** Canonical **V3 Warm** (*Calm, Grounded & High-Trust* + strict `tabular-nums` envelope balances — the north-star source of `mockups/shared/v3-warm-tokens.css`).
- **80/20 Viewport Focal Target:**
  - **80% Dominant Element:** `Fraunces` hero headline + single `emerald-800` pill CTA (`Download Free 34-Day Trial`) + interactive Household Envelope Card.
  - **20% Receded Elements:** Header anchor links, quiet lifetime price link, 3-item trust footer strip.

## 5. Cognitive Section Plan (Max 3–4 Chunks per Group)
1. **Above the Fold (First Friend — Safety):** Warm `#FBF8F3` split hero with craft pill, `Fraunces` headline, single dominant `emerald-800` CTA + privacy microcopy, and interactive **November Household Plan** card (`Available: $0.00 ✓`).
2. **MAYA Delight Element (Second Friend — Dopamine):** Tactile one-click **`Move $25 from Dining -> Groceries`** envelope rebalance button updating tabular balances and progress bars with zero layout shift.
3. **Core Offer (Third Friend — Logic, 3 Chunked Pillars):**
   1. *True Zero-Based Envelopes* (budget only real cash on hand).
   2. *Balanced Double-Entry Core* (powered by `quic-ledger` integer cents).
   3. *Yours on Your Computer* (native Go + Wails + SQLite shared via iCloud, Dropbox, Syncthing, or LAN).
4. **Proof / Comparison Matrix:** Calm 4-competitor tabular comparison (`spending.money` vs. `Lunch Money`, `Monarch`, `YNAB`) across 3 decisive rows (`Pricing`, `Local-First Desktop`, `Double-Entry Journal`).
5. **Risk Reversal & Final Action:** Deep forest (`emerald-900`) single-CTA lifetime ownership card (`Buy Lifetime v2 License — $79` + quiet trial link + offline Ed25519 microcopy) followed by **3 objection-handling FAQs** (Partner sync without cloud rent, Why zero subscriptions, Exporting your SQLite ledger anytime).
