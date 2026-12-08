# 00 — Overview & Scope

## 1. Concept

**The 6am Challenge** is a just-for-fun Czech website that challenges the reader to wake up at 6 am every day and keep the streak going. There is nothing to sign up for. The site gives you:

1. **Připravený rozvrh** (preset schedule): a monthly A4 sheet with one row per day and a checkbox.
2. **Vlastní rozvrh** (custom schedule): a builder for your own sheet with checkbox, blank-field and mood columns, in portrait or landscape.
3. **Zmrazit sérii** (streak freeze): overslept? Play one of five original anime-style "SÉRIE OBNOVENA!" animations.
4. **Diplom za 10denní sérii**: a mock-formal certificate to print once you've done 10 days in a row.
5. **Poslat dar 🎁**: an optional, voluntary 20 Kč gift by bank transfer (QR Platba).

The tone is nostalgic, cheeky and warm. The page mixes an outrun-neon banner, classic-grey page buttons and Windows XP (Luna blue) dialogs.

## 2. Principles

| Principle | Meaning in practice |
|---|---|
| Paper & honour | No accounts, no backend, no database, no tracking. Progress lives on paper. |
| Free, gifts voluntary | Every feature is free. A 20 Kč gift is optional, never verified, and never framed as a price. |
| Privacy by construction | No cookies, no web storage, no analytics, no third-party requests. The site can truthfully say "Nic se neukládá". |
| Original assets | XP look and feel, but every image, cursor, icon, animation and sound is our own. |
| Lightweight but growable | Vite + TypeScript, no framework. Heavy features are lazy-loaded. |
| Print is a first-class output | Every sheet and the diploma fit exactly one A4 page. |
| Czech UI, CZK | All copy is in Czech (the brand name stays English). Amounts are shown as `20 Kč`. |

## 3. Page anatomy (top to bottom)

1. **Banner** (50 vh): outrun neon sunrise with a striped sun, neon-rimmed hills and a glowing grid floor.
2. **Hero title**: "The 6am Challenge" in chrome with a neon glow.
3. **Intro**: „Nemusíš dělat nic zvláštního. Prostě vstaň v šest a už si nelehej.“
4. **Row 1**: `Připravený rozvrh ▼` · `Vlastní rozvrh` · `Zmrazit sérii`, the last two with captions about the voluntary gift.
5. **Row 2** (left-aligned): the trophy and the gold showpiece button `Diplom za 10denní sérii`.
6. **Row 3** (left-aligned): `Poslat dar 🎁` with its caption.
7. **Footer**: privacy line, contact e-mail, the link `Informace o darech a soukromí`, and the sound toggle.

A second static page, **`/informace/`**, explains how gifts work and states the privacy rules.

## 4. Scope

### Done (milestones 1 + 2)

- Banner, hero, page buttons, XP dialogs, balloons, original cursors, synthesized sounds with a mute toggle
- Preset schedule, diploma, custom schedule builder, streak freeze animations
- Voluntary gift dialog (question → QR Platba), standalone gift button, fireworks and jingle
- Czech localisation; the info page; static deployment to GitHub Pages with a custom domain

### Out of scope (unless revisited)

Accounts, online streak tracking, notifications, alarms, social sharing, analytics, payment providers, other languages.

## 5. Open values the owner must fill in

- `OPERATOR_NAME` in `src/content/config.ts` (currently `DOPLNIT JMÉNO`, shown on `/informace/`).
- `LEGAL_UPDATED`: update it whenever the info page text changes.
- `SITE_DOMAIN`, `CONTACT_EMAIL` and `GIFT` (IBAN, amount, message) are set in the same file. A unit test checks that the IBAN is valid.
