# 03 — Codebase & Architecture

## 1. Stack

| Concern       | Choice                                                                                                                 | Why                                                                            |
| ------------- | ---------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| Build         | **Vite** (latest stable)                                                                                               | Fast, tiny output, easy to add packages later                                  |
| Language      | **TypeScript**, `strict: true`                                                                                         | Safety without a framework                                                     |
| UI            | **Vanilla DOM** + a tiny `h()` helper                                                                                  | Lightweight; the page is small. A framework can be added later if M2 needs it. |
| XP widgets    | `xp.css` (npm, MIT)                                                                                                    | Proven XP look for buttons, windows and inputs                                 |
| Fonts         | `@fontsource/libre-franklin`, `@fontsource/unifrakturmaguntia`, `@fontsource/pinyon-script`, `@fontsource/eb-garamond` | Self-hosted, no third-party requests                                           |
| Tests         | **Vitest** (+ `jsdom` environment for DOM tests)                                                                       | Same toolchain as Vite                                                         |
| Lint/format   | ESLint (flat config) + `typescript-eslint` + Prettier                                                                  | Consistency                                                                    |
| Asset scripts | `sharp` (devDependency only)                                                                                           | Export cursor PNGs, favicons and the OG image from SVG                         |
| Runtime       | Node 22 LTS for development                                                                                            |                                                                                |
| Hosting       | **GitHub Pages** via GitHub Actions, custom domain                                                                     | Free, static                                                                   |

Verify package names and current versions at install time. Pin with a lockfile (`package-lock.json`).
Runtime dependencies should stay to: `xp.css` + the fontsource packages. Anything else must justify itself.

## 2. Folder structure

```
/
├─ CLAUDE.md
├─ docs/                         # these spec documents
├─ index.html                    # page shell, meta, CSP, <div id="app">, <div id="print-root">
├─ public/
│  ├─ CNAME                      # custom domain (one line)
│  ├─ robots.txt
│  ├─ favicon.svg, favicon-32.png, apple-touch-icon.png
│  ├─ og-image.png
│  └─ cursors/ arrow.svg arrow.png hand.svg hand.png ibeam.svg ibeam.png
├─ scripts/
│  └─ export-assets.mjs          # sharp: SVG → PNG (cursors, favicons, og-image)
├─ src/
│  ├─ main.ts                    # imports styles, renders page, wires features
│  ├─ content/
│  │  ├─ config.ts               # SITE_DOMAIN, CONTACT_EMAIL, prices, currency formatter
│  │  ├─ copy.ts                 # all UI strings
│  │  ├─ quotes.ts               # motivational quotes
│  │  └─ diplomas.ts             # DiplomaDefinition[]
│  ├─ lib/
│  │  ├─ dom.ts                  # h(), qs(), focus helpers
│  │  ├─ dates.ts                # month list, day ranges, ordinals, formatting (pure functions)
│  │  ├─ random.ts               # pickRandom (injectable RNG for tests)
│  │  ├─ sound.ts                # Web Audio synth + mute state (in memory)
│  │  ├─ print.ts                # print engine (see §6)
│  │  └─ fitPreview.ts           # scales A4 paper into the modal preview
│  ├─ components/
│  │  ├─ banner.ts               # SVG meadow + hero title
│  │  ├─ button.ts               # standard + showpiece variants
│  │  ├─ contextMenu.ts          # generic accessible XP menu
│  │  ├─ modal.ts                # generic XP <dialog> window
│  │  ├─ messageBox.ts           # info message box built on modal
│  │  ├─ balloon.ts              # XP validation balloon
│  │  ├─ footer.ts
│  │  └─ icons.ts                # original inline SVG icons
│  ├─ features/
│  │  ├─ schedule/
│  │  │  ├─ monthPicker.ts       # button + context menu wiring
│  │  │  └─ scheduleSheet.ts     # builds the A4 sheet DOM
│  │  ├─ diploma/
│  │  │  ├─ diplomaForm.ts
│  │  │  ├─ diplomaDocument.ts   # builds the A4 landscape diploma DOM
│  │  │  ├─ seal.ts              # SVG seal from DiplomaDefinition
│  │  │  └─ guilloche.ts         # generated SVG border pattern
│  │  └─ paid/
│  │     ├─ customSchedule.ts    # open() → "coming soon" in M1
│  │     └─ streakFreeze.ts      # open() → "coming soon" in M1
│  └─ styles/
│     ├─ tokens.css  base.css  xp-overrides.css  cursors.css
│     ├─ banner.css  buttons.css  menu.css  modal.css  balloon.css  footer.css
│     ├─ sheet.css   diploma.css
│     └─ print.css
├─ tests/ (or colocated *.test.ts)
├─ .github/workflows/deploy.yml
├─ vite.config.ts  tsconfig.json  eslint.config.js  .prettierrc  package.json
```

## 3. Conventions

- Each component exports a `create…()` function that returns an `HTMLElement` (plus an optional `destroy()`). No global mutable state, except the sound mute flag and the single "currently open overlay" registry.
- **Security:** never assign user input to `innerHTML`. Static SVG strings from our own code may be inserted with `innerHTML`.
- Pure logic (dates, ordinals, random picking, name normalisation) lives in `lib/` and is unit-tested. Pass `now: Date` and `rng: () => number` in as parameters so tests are deterministic.
- CSS: plain CSS files, BEM-ish class names (`.hero__fill`), tokens via custom properties. No CSS framework apart from xp.css.
- Physical print sizes use `mm` / `pt` units inside `.sheet` and `.diploma`.
- Copy and config come only from `src/content/`.
- Commits: small, conventional-ish messages (`feat: schedule sheet`, `fix: ordinal 11th`).

## 4. Key modules

### 4.1 `lib/dates.ts` (must be unit-tested)

```ts
export interface MonthOption {
  year: number;
  monthIndex: number;
  label: string;
  isCurrent: boolean;
}
export function getMonthOptions(now: Date, count = 6): MonthOption[];
export interface DayRow {
  date: Date;
  label: string;
  isWeekend: boolean;
} // label: "Monday 1st"
export function getScheduleDays(year: number, monthIndex: number, now: Date): DayRow[];
export function ordinal(n: number): string; // 1→"1st", 11→"11th", 22→"22nd"
export function formatDiplomaDate(d: Date): string; // "the 8th of December 2026"
export function parseLocalDate(value: string): Date | null; // "2026-12-08" → local midnight (NOT new Date(str), which is UTC)
export function toDateInputValue(d: Date): string; // local "YYYY-MM-DD"
```

Test cases: Dec 2026 → Jan 2027 rollover; current month starts today; Feb 2027 (28) and Feb 2028 (29); ordinals 1, 2, 3, 4, 11, 12, 13, 21, 22, 23, 31, 111; last day of month gives 1 row; weekend flags.

### 4.2 `components/contextMenu.ts`

A generic, accessible menu: `openMenu({ anchor, items: {label, hint?, icon?, onSelect}[] })`. It handles positioning, flipping, roving focus, Esc/Tab/outside click, `aria-expanded` on the anchor and the "pop" sound.

### 4.3 `components/modal.ts`

Wraps `<dialog>` + `showModal()`: `openModal({ title, icon, body, buttons, size, onClose })`. It handles the focus trap (native), Esc, the × button, restoring focus to the opener, body scroll lock and the open animation. Only one modal at a time (opening a new one closes the current one).

### 4.4 `lib/sound.ts`

`playSound(name: 'tick' | 'pop' | 'chime' | 'ding' | 'fanfare' | 'bonk')`, `setMuted(b)`, `isMuted()`. Lazy `AudioContext`, master gain 0.08, every sound uses short envelopes to avoid clicks. Fails silently.

## 5. Hero inverted-colour title

See `01-aesthetics.md` §6. Pitfall: no stacking context on `.hero`.

## 6. Print engine (`lib/print.ts`)

The browser prints the page, so we control exactly what gets printed:

1. `index.html` has an empty `<div id="print-root" aria-hidden="true"></div>` as a direct child of `<body>`, next to `#app`.
2. `printDocument(el: HTMLElement, orientation: 'portrait' | 'landscape')`:
   - **Clone** the document element (the full-size A4 node, not the scaled preview) into `#print-root`.
   - Insert or replace a `<style id="page-size">` with `@page { size: A4 ${orientation}; margin: 0; }`. A zero margin also removes browser headers/footers in Chromium.
   - Add the class `is-printing` to `<html>`.
   - Wait one animation frame and `document.fonts.ready`, then call `window.print()`.
   - On `afterprint`: empty `#print-root` and remove `is-printing`.
3. `print.css` (`@media print`):
   - `html.is-printing #app, html.is-printing dialog { display: none !important; }`
   - `#print-root` is shown only in print. The paper is `width: 210mm; height: 297mm` (portrait) or `297mm × 210mm` (landscape), `overflow: hidden`, `break-inside: avoid`, `page-break-after: avoid`.
   - Diploma: `print-color-adjust: exact; -webkit-print-color-adjust: exact;`
4. Each paper is built at **real physical size** in mm. The on-screen preview is the same node scaled with `transform: scale(s)` inside a fixed-size wrapper (`fitPreview.ts` uses a `ResizeObserver`: `s = min(availW / paperW, availH / paperH, 1)`). The clone for print has no transform.
5. If the user presses Ctrl/Cmd+P without the button, printing the plain page is acceptable. Bonus: while a document modal is open, intercept `beforeprint` and fill `#print-root` the same way.

## 7. Diploma generators

- `guilloche.ts`: generate an SVG `<pattern>` or path strings from parametric curves (e.g. several phase-shifted sine waves `y = A·sin(kx + φ)`, plus small hypotrochoid rosettes at the corners). It's deterministic, so the same design every time. Use thin strokes (0.25–0.4mm) in navy and gold.
- `seal.ts`: SVG with a scalloped outer edge (polygon of 36–48 bumps), gold radial gradient, inner green disc with a mini meadow and sun, `<textPath>` circular text, and centre text from `DiplomaDefinition.sealText`. Ribbon tails are two polygons in Luna blue with a darker fold.
- Name auto-fit: after render, while `scrollWidth > maxWidth` and size > 26pt, reduce the font size by 1pt.

## 8. index.html essentials

- `lang="en"`, viewport meta, CSP meta (see `02-features.md` §7), title/description/OG/theme-color, favicon links.
- `<noscript>`: a short XP-styled message: "Please enable JavaScript to print your schedule."

## 9. Deployment: GitHub Pages + custom domain

- `vite.config.ts`: `base: '/'` (the custom domain serves from the root).
- `public/CNAME` contains the domain (placeholder `6amchallenge.example` until the owner sets it).
- `.github/workflows/deploy.yml`: on push to `main`, run `npm ci`, `npm run lint`, `npm run test -- --run`, `npm run build`, then `actions/upload-pages-artifact` (path `dist`) and `actions/deploy-pages`. Permissions: `pages: write`, `id-token: write`. Concurrency group `pages`.
- Repo settings (manual, the owner does this): Settings → Pages → Source: **GitHub Actions**; Custom domain: set the domain; enable **Enforce HTTPS** once the certificate is issued.
- DNS (at the registrar, manual): apex domain → `A` records `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` (+ `AAAA` `2606:50c0:8000::153`, `…8001::153`, `…8002::153`, `…8003::153`). `www` → `CNAME <username>.github.io`. Verify the current values in GitHub's Pages docs.
- Privacy note: GitHub, as the host, may keep server logs. The site itself sets no cookies and makes no third-party requests.

## 10. package.json scripts

```json
{
  "dev": "vite",
  "build": "tsc --noEmit && vite build",
  "preview": "vite preview",
  "test": "vitest",
  "lint": "eslint .",
  "format": "prettier --write .",
  "assets": "node scripts/export-assets.mjs"
}
```

## 11. Performance budget

- Initial JS ≤ 40 KB gzipped, CSS ≤ 30 KB gzipped (excluding fonts).
- Fonts: only the subsets and weights used (latin + latin-ext for Czech names), `font-display: swap`. The diploma fonts can be loaded lazily the first time the diploma modal opens (dynamic `import()` of the fontsource CSS).
- The banner is inline SVG with no raster images.
