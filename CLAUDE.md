# CLAUDE.md — The 6am Challenge

This file is read by Claude Code at the start of every session. Keep it short; details live in `docs/`.

## What this is

A small, playful, single-page website in **Czech**, **The 6am Challenge** (the brand name stays English), that dares visitors to wake up at 6 am every day.
The page has an outrun-neon banner, classic-grey page buttons and **Windows XP (Luna blue)** dialogs. Visitors can print a preset monthly sheet, build a **custom schedule**, play a **streak freeze** "Série obnovena!" animation and print a **10-day streak diploma**.
Everything is **free, paper and honour system**: no accounts, no backend, no tracking, no cookies, nothing stored. Visitors may send a **voluntary gift of 20 Kč** by bank transfer (QR Platba). Nothing is sold, and no payment provider is involved.

## Read these before writing code

1. `docs/00-overview.md` — scope, principles, page anatomy
2. `docs/01-aesthetics.md` — visual design system (banner, hero, buttons, XP dialogs, cursors, sound, animations, print look)
3. `docs/02-features.md` — exact behaviour and acceptance criteria for every feature (copy lives in `src/content/`)
4. `docs/03-codebase.md` — stack, folder structure, conventions, print engine, deployment
5. `docs/04-roadmap-m2.md` — milestone 2 as built: Czech UI, gift dialog, custom schedule, streak freeze, info page

## Hard rules

- **Czech UI only** (`lang="cs"`, `cs-CZ` dates). No language switch. All copy lives in `src/content/` (`copy.ts`, `quotes.ts`, `diplomas.ts`, `legal.ts`). Config (domain, e-mail, operator name, IBAN, gift amount) lives in `src/content/config.ts`.
- **Gifts are voluntary.** Every feature works without one. Never use the words "cena", "koupit", "zaplatit", or anything that implies a purchase. No payment provider, no verification.
- **Zero third-party requests at runtime.** No CDNs, no Google Fonts, no analytics, no external QR services, no cookies, no localStorage/sessionStorage/IndexedDB. Fonts and all assets are self-hosted and bundled. The CSP lives only in the two HTML files.
- **No copyrighted assets.** No Bliss photo, no Windows logo, no XP cursor/sound files, no Microsoft font files, no existing anime/cartoon characters or GIFs. Everything is drawn or synthesized originally.
- **Never inject user input with `innerHTML`.** Always `textContent` / DOM APIs. `innerHTML` is only for static SVG strings from our own code.
- Vanilla **TypeScript + Vite**, no UI framework. Small, readable modules. Lazy-load heavy features (`import()`).
- Accessibility matters: keyboard-operable menus/modals/builder, visible focus, `aria-live` announcements, `prefers-reduced-motion` respected, no more than 3 flashes per second.

## Commands

- `npm run dev` — local dev server
- `npm run build` — type-check + production build to `dist/` (two pages: `/` and `/informace/`)
- `npm run test` — Vitest unit tests
- `npm run lint` / `npm run format`
- `npm run assets` — regenerate cursor/favicon/OG PNGs from SVG

## Definition of done for any task

Builds without TS errors, lint clean, tests pass, keyboard works, and every printable sheet prints on exactly one A4 page in Chrome and Firefox print preview.
