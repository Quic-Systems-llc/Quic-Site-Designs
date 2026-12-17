# Quic Financial Ecosystem — Canonical V3 Warm Design Token Reference

**Canonical Source:** [`mockups/spending.money/v3-warm-minimalist/index.html`](../mockups/spending.money/v3-warm-minimalist/index.html)  
**Shared Stylesheet:** [`mockups/shared/v3-warm-tokens.css`](../mockups/shared/v3-warm-tokens.css)  
**Shared Switcher:** [`mockups/shared/v3-warm-switcher.js`](../mockups/shared/v3-warm-switcher.js)  
**Behavioral Governance:** `psychological-web-design` (Mode A — Tone-to-Tokens Lookup)

---

## 1. Design Philosophy & Emotional Temperature

Every storefront, institutional portal, gallery index, and analytical ledger in the Quic Financial ecosystem (`quic.financial`, `spending.money`, `options.vision`, `quic-ledger`, and `quic.trading`) inherits a single coherent visual language: **V3 Warm**.

- **Tone Profile Hybrid:** *Calm, Grounded & High-Trust* (storefronts, narrative arcs, household & ecosystem orientation) paired with *Authoritative, Analytical & Precision-Engineered* (strict tabular numeric ledgers, SHA-256 receipts, Greeks, and risk caps).
- **Hard Bans (Anti-"AI Slop"):**
  - Zero cold blue/cyberpunk slate chrome (`#020617` / `#0F172A` neon dark templates).
  - Zero multi-stop SaaS neon gradients or glowing colored drop-shadows.
  - Zero equal-weight solid CTA button pairs side by side.
  - Zero 6+ uniform card walls (all KPI strips, pillars, and feature rows are strictly chunked at **3 to 4 items maximum**).

---

## 2. Surfaces, Borders & Color Tokens (`V3 Warm Light` — Universal Default)

| Token | Value | Tailwind Equivalent | Usage |
| :--- | :--- | :--- | :--- |
| `--v3-bg-canvas` | `#FBF8F3` | `bg-[#FBF8F3]` | Primary warm paper / alabaster page canvas |
| `--v3-bg-surface` | `#FFFFFF` | `bg-white` | Elevated card & table container surface |
| `--v3-bg-subtle` | `#F5F1EA` | `bg-[#F5F1EA]` / `stone-100` | Recessed wells, segmented controls, table headers |
| `--v3-border-hairline` | `#E7E5E4` | `border-stone-200` | Crisp `1px` structural hairline borders |
| `--v3-border-strong` | `#D6D3D1` | `border-stone-300` | Interactive inputs, ghost controls, floating switcher |
| `--v3-ink-primary` | `#1C1917` | `text-stone-900` | Primary editorial headlines & table figures |
| `--v3-ink-secondary` | `#57534E` | `text-stone-600` | Humanist body copy (`16px–18px`, `max-w-2xl`) |
| `--v3-ink-muted` | `#78716C` | `text-stone-500` | Risk-lowering microcopy & column headers |
| `--v3-accent` | `#065F46` | `bg-emerald-800` | Single high-contrast primary CTA & active pill |
| `--v3-accent-hover` | `#047857` | `bg-emerald-700` | Primary CTA hover state |
| `--v3-bg-accent-soft` | `#ECFDF5` | `bg-emerald-50` | Balanced ledger & verified status badges |
| `--v3-bg-craft-soft` | `#FEF3C7` | `bg-amber-100/90` | Editorial craft eyebrow pills & warm interactive cues |
| `--v3-data-positive` | `#065F46` | `text-emerald-800` | Semantic credit / realized harvest / healthy reserve |
| `--v3-data-warning` | `#92400E` | `text-amber-800` | Semantic DTE watch / threshold proximity |
| `--v3-data-negative` | `#9F1239` | `text-rose-800` | Semantic debit / loss / hard risk ceiling |

---

## 3. Typography & Precision Tabular Data

1. **Editorial Display (`--v3-font-display` — `Fraunces`):**
   - Optical-size serif (`opsz 9..144`, weights `500`, `600`, `700`, plus `400 italic`) with `-0.02em` tight tracking (`leading-[1.08]`) for calm, unmistakable human craft.
2. **Humanist Body (`--v3-font-sans` — `Plus Jakarta Sans`):**
   - Warm, legible UI and prose face (`16px–18px` body scale, `leading-relaxed`) constrained to `max-w-prose` / `max-w-2xl`.
3. **Tabular Financial Precision (`--v3-font-mono` — `JetBrains Mono` + `.tabular-nums`):**
   - Enforced `font-variant-numeric: tabular-nums; font-feature-settings: "tnum" 1, "zero" 1;` on **every** dollar amount, integer `_cents` / `decimal(15,6)` ledger posting, option strike, expiration/DTE counter, Greek (`Δ`, `Θ`, `IV`), and percentage so columns never jitter.

---

## 4. `V3 Warm Dark` Companion (Dense Analytical Views Only)

- **Scope Restriction:** Storefronts, the `quic.financial` Ecosystem Portal, `spending.money`, `quic-ledger`, and all Gallery / Hub pages default strictly to **V3 Warm Light**.
- **Analytical App Toggle (`[data-v3-theme="dark"]`):** Available exclusively inside the **`options.vision` Interactive Application Suite** and the **`quic.trading` Quantitative Desk** for extended multi-hour analytical sessions.
- **Warm Espresso-Stone Surfaces (Zero Cold Blue/Slate):**
  - Canvas: `#141210` (warm espresso-obsidian)
  - Elevated Card: `#1C1917` (`stone-900`)
  - Nested Well / Header: `#24201D` (warm basalt)
  - Hairline Border: `#2E2925` (`1px` warm stone border)
  - Primary Ink: `#F5F5F4` (`stone-100` warm alabaster)
  - Preserves `Fraunces`, `Plus Jakarta Sans`, `JetBrains Mono` (`tabular-nums`), and deep emerald primary accents (`#047857` / `#6EE7B7`).
