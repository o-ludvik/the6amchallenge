# 00 — Overview & Scope

## 1. Concept

**The 6am Challenge** is a just-for-fun website that challenges the reader to wake up at 6 am every day and keep the streak going. There is nothing to sign up for. The site gives you two printable things:

1. **A monthly schedule sheet**: one row per day with a checkbox. You tick it when you got up at 6 and didn't go back to sleep.
2. **A "10 days streak diploma"**: a mock-formal certificate you print once you've done 10 days in a row.

The tone is nostalgic, cheeky and warm. The whole page is styled like **Windows XP (classic blue Luna theme)**, opening with a big sunrise-over-a-meadow banner.

## 2. Principles

| Principle                     | Meaning in practice                                                                                              |
| ----------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| Paper & honour                | No accounts, no backend, no database, no tracking. Progress lives on paper.                                      |
| Privacy by construction       | No cookies, no web storage, no analytics, no third-party requests. The site can truthfully say "nothing stored". |
| XP nostalgia, original assets | Look and feel of XP, but every image, cursor, icon and sound is our own (or MIT `xp.css`).                       |
| Lightweight but growable      | Vite + TypeScript, no framework. npm packages allowed when they earn their place.                                |
| Print is a first-class output | Printed sheets and diplomas must fit exactly one A4 page and look great.                                         |
| English UI, EUR prices        | All copy in English. The prices shown for future paid features are **€1**.                                       |

## 3. Page anatomy (top to bottom)

1. **Banner**: 50% of viewport height. An original illustrated meadow with rolling green hills, a cool morning-gradient sky and the sun rising in the bottom-left.
2. **Hero title**: "The 6am Challenge", centred both ways on the banner. Black outline; the letters' fill is the **inverted colour** of whatever banner pixel is behind them. Font with an XP-logo feel.
3. **Intro paragraph**: "You don't have to do anything. Just wake up at 6 and don't go back to sleep."
4. **Button row 1**: `Preset schedule` · `Custom schedule` (caption: costs €1) · `Buy a streak freeze` (caption: costs €1)
5. **Button row 2** (left-aligned): `10 days streak diploma`. A shiny, gold-ish showpiece button with a trophy icon.
6. **Footer**: reserved space with a privacy line, a contact placeholder, a "Terms & privacy, coming soon" placeholder and a sound on/off toggle.

## 4. Scope

### Milestone 1 (build now)

- Banner + hero title (inverted-colour effect)
- XP-styled UI elements: buttons, context menu, modal windows, message box, inputs, balloon tooltips
- Custom XP-style cursors (arrow / hand on clickable / I-beam on text inputs)
- Synthesized UI sounds (Web Audio, no audio files) with a mute toggle
- **Preset schedule**: month context menu (current + next 5 months) → modal with A4 portrait B&W sheet → Print
- **10 days streak diploma**: form modal (name + completion date) → A4 landscape diploma → Print. Built as a template so 30/100-day diplomas can be added later via config.
- **Custom schedule** and **Streak freeze** buttons: visible, with €1 captions. Clicking opens an XP message box saying "coming soon".
- Footer with reserved legal/contact space
- Static deployment to **GitHub Pages with a custom domain**

### Milestone 2 (later, see `04-roadmap-m2.md`)

- Custom schedule (paid, €1)
- Streak freeze (paid, €1)
- Payment via PayPal
- Real Terms & Privacy pages and operator details

### Out of scope (all milestones unless revisited)

Accounts, streak tracking online, notifications, alarms, social sharing, analytics, i18n (but copy is centralised so Czech could be added later).

## 5. Build order for Claude Code

Work in this order. Each step ends in a working, committed state.

1. **Scaffold**: Vite + TS, lint/format/test tooling, folder structure, GitHub Actions deploy workflow, `CNAME`. (`03-codebase.md`)
2. **Design tokens & base styles**: xp.css import, Luna tokens, page background, fonts self-hosted, cursors. (`01-aesthetics.md` §2–4, §9)
3. **Banner + hero title**: SVG meadow, inverted-colour title with outline. (`01-aesthetics.md` §5–6)
4. **Core components**: button variants, context menu, modal window, message box, balloon tooltip, sound engine. (`01-aesthetics.md` §7–8, §10)
5. **Preset schedule feature** + date logic + unit tests + print engine. (`02-features.md` §3)
6. **Diploma feature**: form, validation, diploma document, seal, guilloche, print. (`02-features.md` §4)
7. **Paid placeholders + footer + meta** (favicon, OG image, title/description, CSP). (`02-features.md` §5–6)
8. **QA pass**: keyboard, screen reader labels, reduced motion, print preview in Chrome/Firefox/Safari, mobile layout. (`02-features.md` §8)

## 6. Open values the owner must fill in

- `SITE_DOMAIN` (e.g. `6amchallenge.com`): used in `public/CNAME`, the sheet footer URL and meta tags. Use the placeholder `6amchallenge.example` until set.
- `CONTACT_EMAIL` placeholder in `src/content/config.ts`.
