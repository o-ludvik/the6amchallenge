# 04 — Milestone 2 (as built)

Milestone 2 changed the site's direction in four ways. This file records what was built and why. The behaviour spec lives in `02-features.md`.

## 1. Czech localisation

- The whole UI is Czech (`lang="cs"`). The brand "The 6am Challenge" stays English. There is no language switch.
- Dates use `Intl` with `cs-CZ` (`lib/dates.ts`): `prosinec 2026`, `pondělí 1.`, `8. prosince 2026`. The English ordinal logic is gone.
- The diploma copy is gender-neutral (no slashes on a certificate). Copy elsewhere uses `/a` where Czech needs a gendered ending (`Vstal/a jsem v 6`).
- Fonts load `latin-ext` subsets. UnifrakturMaguntia (latin only) is used only for "Diplom".

## 2. Voluntary gift instead of payments

- **No payment provider.** The planned paid features and online payments were dropped. Every feature is free.
- A visitor may send a **voluntary 20 Kč gift** by bank transfer. The site shows a locally generated **QR Platba (SPAYD)** code plus the IBAN, the amount and a message. The payment is never verified (honour system). The in-memory `giftSent` flag skips the gift question for the rest of the visit.
- Wording rule: a gift, never a price ("cena", "koupit", "zaplatit" are banned).
- Implementation:
  - `features/gift/gift.ts`: `askForGift()`, `openGiftQr()`, `createGiftButton()`
  - `lib/spayd.ts`: the SPAYD builder with IBAN mod-97 validation
  - `lib/fireworks.ts`: a top-layer canvas
  - the `gift` jingle in `lib/sound.ts`
  - the `qrcode` package (MIT), lazy-loaded; it renders a PNG data URL
- Why a PNG and not inline SVG: phones can long-press and save an `<img>` into the gallery, which banking apps can import.

## 3. Custom schedule builder

- `features/custom/`:
  - `layout.ts`: pure width, header and row-height maths (unit-tested)
  - `customSheet.ts`: the A4 DOM
  - `builder.ts`: the UI
- Column types: checkbox, blank field and mood. Checkbox and mood headers are rotated. Portrait and landscape are both supported. The preset sheet's header and footer are shared (`sheetHeader()` / `sheetFooter()`).
- **Owner decision (2026-12-08):** rows shrink as needed (with a compact landscape header and footer), and printing is disabled with a warning only if rows would go below 4 mm. The original spec's 5.5 mm minimum cannot fit 31 days plus headers on landscape A4.

## 4. Streak freeze animations

- `features/freeze/`: five original SVG + CSS animations in `animations/`, a shared effects layer (speed lines, one flash, sparkles, zoom, shake), the overlay text and the `restore` sound. Lazy-loaded.
- CSS convention: an element's plain style **is its final frame**, and the keyframes describe how it gets there. So `prefers-reduced-motion` simply removes the animations.
- `pick.ts`: random choice that is never the same twice in a row (unit-tested).

## 5. Info page

- `/informace/` (`informace/index.html` + `src/info.ts` + `content/legal.ts`): who runs the site, how voluntary gifts work, and privacy. It is linked from the footer.

## 6. Legal note (not legal advice)

The site is run by a private individual for fun, with voluntary gifts and no counter-performance, so no shop, terms of sale or VAT handling were built. If that changes (selling something, regular income, a business ID), have the info page and the setup checked by a professional first.

## 7. Seams for later

- More diplomas: add a `DiplomaDefinition` in `content/diplomas.ts`.
- More freeze animations: add a module to `features/freeze/animations/` and list it in `index.ts`.
- New custom column types: extend `ColumnType`, `BASE_WIDTH_MM` and `cell()` in `customSheet.ts`.
- The print engine stays generic: `printDocument(el, orientation)`.
