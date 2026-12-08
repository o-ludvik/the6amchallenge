# CLAUDE.md — The 6am Challenge

This file is read by Claude Code at the start of every session. Keep it short; details live in `docs/`.

## What this is

A small, playful, single-page website — **The 6am Challenge** — that dares visitors to wake up at 6 am every day.
It has a full-on **Windows XP (Luna blue)** look. Visitors can print a monthly check-off sheet and a "10 days streak diploma".
Everything is **paper and honour system**: no accounts, no backend, no tracking, no cookies, nothing stored.

## Read these before writing code

1. `docs/00-overview.md` — scope, principles, milestones, build order
2. `docs/01-aesthetics.md` — visual design system (banner, header, XP components, cursors, sound, print look)
3. `docs/02-features.md` — exact behaviour, copy and acceptance criteria for every feature
4. `docs/03-codebase.md` — stack, folder structure, conventions, print engine, deployment
5. `docs/04-roadmap-m2.md` — paid features planned for milestone 2 (do NOT build yet, just don't block them)

## Hard rules

- **Milestone 1 only.** Paid features (Custom schedule, Streak freeze) are visible but show a "coming soon" message box.
- **Zero third-party requests at runtime.** No CDNs, no Google Fonts, no analytics, no cookies, no localStorage/sessionStorage. Fonts and all assets are self-hosted and bundled.
- **No copyrighted Microsoft assets.** No Bliss photo, no Windows logo, no original XP cursor files, no XP sound files. Everything is drawn or synthesized originally _in the spirit of_ XP. The `xp.css` npm package (MIT) is allowed and encouraged.
- **Never inject user input with `innerHTML`.** Always `textContent` / DOM APIs.
- Vanilla **TypeScript + Vite**, no UI framework. Small, readable modules.
- All user-facing copy lives in `src/content/`. All prices/config live in `src/content/config.ts`.
- Accessibility matters: keyboard operable menus/modals, visible focus, `prefers-reduced-motion` respected.

## Commands

- `npm run dev` — local dev server
- `npm run build` — type-check + production build to `dist/`
- `npm run test` — Vitest unit tests
- `npm run lint` / `npm run format`

## Definition of done for any task

Builds without TS errors, lint clean, tests pass, keyboard works, prints correctly (one A4 page) in Chrome and Firefox print preview.
