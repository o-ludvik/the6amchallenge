# 03 — Codebase & Architecture

## 1. Stack

| Concern | Choice | Why |
|---|---|---|
| Build | **Vite**, multi-page (`index.html`, `informace/index.html`) | Fast, tiny output, code-splitting for lazy features |
| Language | **TypeScript**, `strict: true` | Safety without a framework |
| UI | **Vanilla DOM** + a tiny `h()` helper | The site is small |
| XP widgets | Hand-written CSS in `src/styles/xp.css` | `xp.css` was dropped: over the CSS budget and it bundles MS Sans Serif font files |
| Fonts | `@fontsource/libre-franklin`, `unifrakturmaguntia`, `pinyon-script`, `eb-garamond` | Self-hosted, `latin-ext` for Czech |
| QR code | `qrcode` (MIT), lazy-loaded | Local QR Platba rendering, no external service |
| Tests | **Vitest** (+ `jsdom` for DOM tests) | Same toolchain as Vite |
| Lint/format | ESLint (flat config) + `typescript-eslint` + Prettier (`CLAUDE.md` and `docs/` are ignored) | Consistency |
| Asset scripts | `sharp` (dev only) | Cursor PNGs, favicons and the OG image from SVG |
| Hosting | **GitHub Pages** via GitHub Actions, custom domain | Free, static |

Runtime dependencies: the fontsource packages + `qrcode`. Anything else must justify itself.

## 2. Folder structure

```
/
├─ CLAUDE.md, docs/
├─ index.html                    # main page: meta, CSP, #app, #print-root
├─ informace/index.html          # info page (second Vite input)
├─ public/                       # CNAME, robots.txt, favicons, og-image.png, cursors/
├─ scripts/export-assets.mjs     # sharp: SVG → PNG
├─ src/
│  ├─ main.ts                    # main page: styles, layout, feature wiring (lazy imports)
│  ├─ info.ts                    # info page renderer
│  ├─ content/
│  │  ├─ config.ts               # SITE_DOMAIN, CONTACT_EMAIL, OPERATOR_NAME, LEGAL_UPDATED, GIFT, formatCzk
│  │  ├─ copy.ts                 # all UI strings (Czech)
│  │  ├─ quotes.ts               # motivational quotes
│  │  ├─ diplomas.ts             # DiplomaDefinition[]
│  │  └─ legal.ts                # info page content
│  ├─ lib/
│  │  ├─ dom.ts                  # h(), svg() for static markup, mnemonic()
│  │  ├─ dates.ts                # cs-CZ month list, day rows, diploma date (pure)
│  │  ├─ random.ts, text.ts      # pickRandom (injectable rng), normalizeName
│  │  ├─ spayd.ts                # QR Platba string + IBAN mod-97
│  │  ├─ sound.ts                # Web Audio synth + mute flag (in memory)
│  │  ├─ fireworks.ts            # top-layer canvas fireworks
│  │  ├─ print.ts                # print engine (§6)
│  │  └─ fitPreview.ts           # scales A4 paper into the preview
│  ├─ components/                # banner, contextMenu, modal, messageBox, balloon, docPreview, footer, icons
│  ├─ features/
│  │  ├─ schedule/               # monthPicker.ts, scheduleSheet.ts (+ shared sheetHeader/sheetFooter)
│  │  ├─ diploma/                # diplomaForm.ts, diplomaDocument.ts, seal.ts, guilloche.ts
│  │  ├─ gift/gift.ts            # askForGift, openGiftQr, createGiftButton, in-memory giftSent
│  │  ├─ custom/                 # layout.ts (pure), customSheet.ts, builder.ts  — lazy
│  │  └─ freeze/                 # freeze.ts, freeze.css, pick.ts, animations/*.ts — lazy
│  └─ styles/                    # tokens, base, xp (widgets + builder + gift + info), banner, sheet, diploma, print
├─ tests/                        # Vitest: dates, spayd, customLayout, freeze, misc, documents (jsdom)
├─ .github/workflows/deploy.yml
└─ vite.config.ts  tsconfig.json  eslint.config.js  .prettierrc  package.json
```

## 3. Conventions

- Components and features export `create…()` / `open…()` functions. Global mutable state is limited to: the sound mute flag, the open-overlay registries (modal, menu, balloon), `giftSent`, and the last freeze animation. All of it is in memory only.
- **Security:** never assign user input to `innerHTML`. Static SVG strings from our own code may go through `svg()`. Any text interpolated into those strings comes from `src/content/` and is escaped.
- Pure logic lives in `lib/` or `features/*/layout.ts` / `pick.ts` and is unit-tested. Pass `now: Date` and `rng: () => number` in, so tests are deterministic.
- CSS: plain files, BEM-ish class names, tokens via custom properties. Physical print sizes are in `mm` / `pt` inside `.paper`.
- Heavy features (`qrcode`, the custom builder, the freeze animations) are loaded with dynamic `import()`.
- Modals: `openModal()` dispatches a `modal-open` event on `document` (fireworks use it to stay on top). A context menu opened from inside a dialog is appended to that dialog, so the top layer doesn't hide it.
- Commits: small, conventional-ish messages.

## 4. Key modules

### 4.1 `lib/dates.ts`
```ts
getMonthOptions(now, count = 6): MonthOption[]   // label: "prosinec 2026" (lowercase)
getScheduleDays(year, monthIndex, now): DayRow[] // label: "pondělí 1."; current month starts today
formatDiplomaDate(d): string                     // "8. prosince 2026"
capitalize(s): string                            // "Prosinec 2026"
parseLocalDate("2026-12-08"): Date | null        // local midnight, rejects 2026-02-31
toDateInputValue(d), startOfDay(d)
```

### 4.2 `features/custom/layout.ts`
`layoutColumns(columns, orientation) → { widthsMm, fits, totalMm, usableMm, headerHeightMm }` and `rowHeight(orientation, headerHeightMm, rowCount) → { rowMm, tooSmall }`. `TABLE_AREA_MM` must match the fixed header/footer heights in `sheet.css`.

### 4.3 `components/contextMenu.ts`, `components/modal.ts`
`openMenu({ anchor, items: { label, hint?, icon?, glyph?, separatorAfter?, onSelect }[] })` handles positioning and flipping, roving focus, type-ahead, Esc/Tab/outside click and `aria-expanded`.
`openModal({ title, icon, body, buttons, size, initialFocus, onClose }) → { dialog, buttons, close }` wraps `<dialog>`: Esc and ×, focus return to the original opener, scroll lock, one modal at a time.

### 4.4 `lib/sound.ts`
`playSound('tick' | 'pop' | 'chime' | 'ding' | 'fanfare' | 'bonk' | 'gift' | 'restore')`, `setMuted()`, `isMuted()`. A lazy `AudioContext` with master gain 0.08. `gift` goes through a short feedback-delay reverb; `restore` is a noise-sweep whoosh plus a sine thump at +0.35 s. Fails silently.

## 5. Hero title
Chrome `background-clip: text` gradient on `.hero__main`, a neon glow via `filter: drop-shadow` on `.hero__fill`, and a dark outline on `.hero__stroke` (see `01-aesthetics.md`).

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

- Both HTML files: `lang="cs"`, viewport meta, the CSP meta (see `02-features.md` §9), title/description/theme-color and favicon links. `index.html` also has the OG tags and `#print-root`.
- `<noscript>`: a short Czech message (`Pro tisk rozvrhu si prosím zapni JavaScript.`).

## 9. Deployment: GitHub Pages + custom domain

- `vite.config.ts`: `base: '/'` (the custom domain serves from the root), with `build.rollupOptions.input` = `index.html` + `informace/index.html`.
- `public/CNAME` contains the domain (`6am.oliverova-informatika.cz`).
- `.github/workflows/deploy.yml`: on push to `main`, run `npm ci`, `npm run lint`, `npm run test -- --run`, `npm run build`, then `actions/upload-pages-artifact` (path `dist`) and `actions/deploy-pages`. Permissions: `pages: write`, `id-token: write`. Concurrency group `pages`.
- Repo settings (manual, the owner does this): Settings → Pages → Source: **GitHub Actions**; Custom domain: set the domain; enable **Enforce HTTPS** once the certificate is issued.
- DNS: the subdomain `6am` has a `CNAME` to `o-ludvik.github.io` (at Websupport).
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
- Fonts: only the weights used; `latin-ext` is included for Czech. The diploma fonts are loaded lazily when the diploma form opens, and Libre Franklin 900 italic when the freeze window opens.
- Lazy chunks: `qrcode` (about 9 KB gz), the custom builder (about 3 KB gz) and the freeze animations (about 7 KB gz JS+CSS). The initial JS is about 17 KB gz.
- The banner is inline SVG with no raster images.
