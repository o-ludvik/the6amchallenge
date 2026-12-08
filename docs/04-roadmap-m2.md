# 04 — Roadmap: Milestone 2 (paid features)

**Do not build any of this in Milestone 1.** It's here so M1 code leaves the right seams:

- `src/features/paid/*.ts` with a single `open()` entry point each
- prices in `config.ts`
- the `footer__legal` slot

## 1. Features (to be specified before building)

### 1.1 Custom schedule (€1)

Open questions for the owner:

- What can be customised? Ideas: a custom start/end date or range longer than one month; your own wake-up time (5:30, 7:00…); your name pre-printed; a custom goal/title line; extra columns (mood, notes); choice of a colour XP theme instead of B&W; landscape layout.
- Is the result a printable sheet (same print engine) or a downloadable PDF?
- One-time purchase per sheet, or unlocks customisation for a period?

### 1.2 Streak freeze (€1)

With no tracking, a freeze is a printable **voucher** that the honour system respects. Open questions:

- Is it a printable "Streak Freeze Certificate" or "ice-cube ticket" with a unique code and the buyer's name, stuck onto the sheet on the missed day?
- One freeze = one day? Any limits (e.g. at most 1 per 10-day diploma)?
- Should the diploma text acknowledge freezes ("…with one well-earned freeze")?

## 2. Payments: PayPal

- Use the PayPal JavaScript SDK (Smart Buttons) with **EUR**.
- **Trust trade-off:** a purely client-side PayPal flow can be bypassed by a determined user. For a €1 fun product that may be acceptable (honour system again). For real verification, add a tiny serverless function (e.g. Cloudflare Workers / Netlify Functions) that creates and captures orders with the secret key and returns a signed unlock token. GitHub Pages cannot run server code, so this means one extra service. **Owner decision needed.**
- **Privacy impact:** the PayPal SDK loads from PayPal's domain and sets cookies. Plan: load it **only after the user clicks a paid button** and explicitly confirms ("Continue to PayPal"), update the CSP for PayPal domains, update the footer line from "No cookies" to an accurate statement, and add a privacy notice.

## 3. Legal & business (check with a professional, not legal advice)

Selling to consumers (even at €1) usually requires:

- operator identification (name, address, business ID e.g. IČO for Czech sole traders, contact email)
- Terms of sale, a privacy policy and information on the right of withdrawal for digital content (and the consumer's consent to immediate delivery)
- VAT handling where applicable (EU digital services and OSS rules)
- invoices/receipts

The `footer__legal` slot becomes links to `/terms` and `/privacy` pages (static Vite multi-page inputs).

## 4. Technical seams M1 must keep

- The print engine is generic (`printDocument(el, orientation)`).
- Document builders are pure functions of their inputs (month, name, date, definition), so paid variants are just new inputs.
- No global CSP assumptions hard-coded in JS; the CSP lives in `index.html` only.
- Diploma variants are config-driven (`DIPLOMAS`).
