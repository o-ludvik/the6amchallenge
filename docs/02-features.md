# 02 — Features & Functional Spec

All user-facing copy is **Czech** and lives in `src/content/` (`copy.ts`, `quotes.ts`, `diplomas.ts`, `legal.ts`). Values such as the domain, e-mail, operator name, IBAN and gift amount live in `src/content/config.ts`. The strings below are quoted for reference. If this file and `src/content/` disagree, the code is the source of truth.

---

## 1. Global behaviour

- `<html lang="cs">`. The brand name "The 6am Challenge" stays English: in the hero, the sheet titles and the diploma header.
- **Dates use the visitor's local time zone** and `Intl` with `cs-CZ`:
  - Month: `prosinec 2026` (nominative, lowercase). It's capitalised where it starts a line: in menus, the `<select>` and sheet headings (`Prosinec 2026`).
  - Sheet day: `pondělí 1.` (weekday + day + dot).
  - Diploma date: `8. prosince 2026` (genitive; it's what `Intl` returns for `{ day, month: 'long', year }`).
- Money: `20 Kč`, formatted by `formatCzk()` with `cs-CZ` / `CZK` and no decimals.
- **Nothing is persisted.** No cookies, `localStorage`, `sessionStorage` or IndexedDB. The only in-memory state: the sound mute flag, `giftSent`, and the last freeze animation.
- Only one modal or menu is open at a time. Opening a modal from another keeps the original opener for focus return.
- Everything works by keyboard, with visible focus. Every font renders Czech diacritics (`latin-ext` subsets). The blackletter font is used only for the word "Diplom", which has no diacritics.

---

## 2. Page copy (see `copy.ts`)

| Element | Copy |
|---|---|
| Intro | Nemusíš dělat nic zvláštního. Prostě vstaň v šest a už si nelehej. |
| Buttons, row 1 | `Připravený rozvrh ▼` · `Vlastní rozvrh` · `Zmrazit sérii` |
| Captions | `Zdarma · dobrovolný dar 20 Kč potěší` / `Zaspal/a jsi? Stává se. · dobrovolný dar 20 Kč potěší` |
| Diploma button | `Diplom za 10denní sérii` |
| Gift button | `Poslat dar 🎁` + caption `Líbí se ti výzva? Můžeš mi poslat dobrovolný dar 20 Kč.` |
| Footer | `The 6am Challenge · © {rok}` / `Žádné cookies. Žádné sledování. Nic se neukládá. Jen ty a tvůj budík.` / `Kontakt: {email} · Informace o darech a soukromí · [Zvuky zapnuty]` |

The words **"cena", "koupit", "zaplatit"** (and anything else implying a purchase) must never appear.

---

## 3. Připravený rozvrh (preset schedule)

- Click, Enter, Space or ArrowDown on the button opens a classic context menu under it (it flips above if there's no room). The menu lists the **current month + the next 5**, regenerated on every open. The current month shows the hint `od dneška`, and a separator follows it.
- Menu keyboard: ↑/↓, Home/End, Enter/Space, Esc (returns focus to the button), Tab (closes). Typing a letter jumps to the next month starting with it.
- Choosing a month opens the modal `Připravený rozvrh — {měsíc}` with the A4 portrait preview, `Tisk…` / `Zavřít`, and the tip `Tip: v dialogu tisku zvol A4 a vypni „Záhlaví a zápatí“.`
- Date range: the current month runs **from today**; other months run from the 1st; both end on the true last day.
- Sheet: title, month, `Jméno:` line, a table `Den | Vstal/a jsem v 6` with grey weekend rows, then a random quote from `quotes.ts` and the domain. Row height = `min(12 mm, 190 mm / rows)`. It always fits one page.

---

## 4. Diplom za 10denní sérii

- Form modal: `Diplom za 10denní sérii`, intro `Gratulujeme, ranní ptáče! Na čí jméno bude diplom?`, fields `Jméno nebo přezdívka:` (required, max 40, trimmed, whitespace collapsed) and `Datum dokončení:` (defaults to today, `max` = today). Buttons: `Vytvořit diplom` / `Zrušit`.
- Validation balloons: `Chybí jméno` / `Napiš své jméno nebo přezdívku.`; `Chybí datum` / `Vyber den, kdy jsi sérii dokončil/a.`; `Cestovatel časem?` / `Datum dokončení nemůže být v budoucnosti.`
- On success: fanfare, then the modal `Tvůj diplom` (A4 landscape preview) with `Tisk…` / `Upravit údaje` / `Zavřít`.
- The diploma copy is gender-neutral (see `copy.diploma`): `Tímto se uděluje` · {Jméno} · `za úspěšné zvládnutí desetidenní série: / deset rán po sobě s budíkem v 6:00 / bez jediného návratu do postele.` · `Desetidenní série` · `Uděleno dne 8. prosince 2026`. Signatures: `Kohout — Vrchní budič` and `Slunce — Ředitel východu`. Seal: `THE 6AM CHALLENGE • RANNÍ PTÁČE •`, with `10 DNÍ` in the centre.
- It's driven by `DiplomaDefinition` (`diplomas.ts`). A 30-day diploma would need only a new entry.
- The name is inserted via `textContent` and auto-shrinks (44 → min 26 pt) to fit 70 % of the width. Test name: `Řehoř Žluťoučký`.

---

## 5. Voluntary gift (shared)

### 5.1 Step 1: the question (`askForGift(featureName, openFeature)`)

- Shown when `Vlastní rozvrh` or `Zmrazit sérii` is clicked. Skipped for the rest of the visit once `giftSent` is true.
- Title `Zvaž dobrovolný dar 🎁`. Text: **`{Vlastní rozvrh | Zmrazení série} je zdarma.`** `The 6am Challenge je malý projekt pro radost. Chceš mi poslat dobrovolný dar 20 Kč?`
- `Ano, pošlu dar 🎁` → step 2. `Ne, díky — pokračovat` → chime, then the feature opens. **No QR code is shown.** × → closes, opens nothing.

### 5.2 Step 2 / standalone: the QR window (`openGiftQr({ cancelLabel, onSent, onCancel })`)

- Title `Dobrovolný dar 🎁`. On the left, a white inset panel with the QR code (SPAYD), the label `QR Platba` (plain text, not the official logo), and selectable details: IBAN `CZ87 2070 0000 0000 5825 5137` with a `Kopírovat` button (balloon `Zkopírováno`; if the Clipboard API fails, the IBAN is selected instead), `Částka: 20 Kč`, `Zpráva: DAR 6AM CHALLENGE`. On the right: `Naskenuj QR kód v aplikaci své banky. Díky moc! 🧡`
- Phones (< 640 px): the QR code sits above the text, plus `Na mobilu: podrž QR kód a ulož ho, nebo zkopíruj číslo účtu.` The QR code is a PNG `<img>` so it can be long-pressed and saved.
- Buttons: `Dar jsem poslal/a 🎁` (primary) · `{cancelLabel}`. In the feature flow it's `Nakonec ne — pokračovat`, which opens the feature. Standalone, it's `Zavřít`.
- **Sent:** set `giftSent`, play the `gift` jingle, and launch fireworks at the click point (or at the button centre for keyboard). After 600 ms: open the feature (in the flow) or show the message box `Děkuju! 🧡 / Ať se ti ráno daří. Zítra v šest!` (standalone). The fireworks keep playing over the next modal.
- Payment is never verified (honour system).

### 5.3 SPAYD

`SPD*1.0*ACC:CZ8720700000000058255137*AM:20.00*CC:CZK*MSG:DAR 6AM CHALLENGE`, built by `lib/spayd.ts`. It escapes `*` as `%2A`, forces uppercase ASCII and ≤ 60 characters in MSG, formats AM with 2 decimals, and validates the IBAN with mod-97 (unit-tested against `config.GIFT`).

### 5.4 Fireworks (`lib/fireworks.ts`)

- A canvas in the top layer (`popover="manual"`), so it draws above modal dialogs. It re-raises itself when a new modal opens (the `modal-open` event).
- 3 bursts, ±40 px around the origin, 150 ms apart, 40–60 particles each, with gravity, fading trails and twinkle. Colours: `#0058EE #3A93FF #5FBF3F #F6D365 #FF7A00 #FFFFFF`.
- Reduced motion: no particles. Instead, a static 🎉 balloon shows for 1 s.

---

## 6. Vlastní rozvrh (custom schedule builder)

- A large XP window `Vlastní rozvrh`: the builder panel (320 px) on the left, the live A4 preview on the right. Below 640 px they stack and the window is fullscreen.
- **Měsíc:** a `<select>` with the same 6 months as the preset (the current month starts today). **Orientace:** `Na výšku` / `Na šířku`.
- **Sloupce:** `Den` is always first and fixed (note: `První sloupec „Den“ je vždy pevný.`). The default list holds one checkbox column, `Vstal/a jsem v 6`. Each row has a drag handle `⋮⋮` (pointer events: mouse and touch), a type glyph, a name input (max 30), and ▲ / ▼ / ✕ buttons. Moves, additions and removals are announced via `aria-live` (`Sloupec „…“ přesunut na pozici N`).
- `+ Přidat sloupec` opens a menu: `☑ Zaškrtávátko` (default name `Nový úkol`), `✎ Prázdné pole` (`Denní cíl`), `☺ Nálada` (`Nálada`). The new column's name input is focused and selected.
- `Nápady:` links (`Vyčištěné zuby · Sklenice vody · Cvičení · Bez mobilu do 7:00 · Čtení`) each add a checkbox column. `Obnovit výchozí` resets the columns and the orientation. The note says `Nic se neukládá — před zavřením si rozvrh vytiskni.`
- **Sheet:** the same header, quote and footer as the preset; landscape uses a compact one-line header and footer. Checkbox and mood headers are rotated (bottom-to-top). Base widths: Den 34 mm, checkbox 9 mm (4.5 mm square), mood 20 mm (three original faces), blank field 62 mm (with a baseline). Widths scale up to fill the usable width (178 mm portrait / 265 mm landscape).
- **Fit checks** (`features/custom/layout.ts`, unit-tested). If one fails, `Tisk…` is disabled and a warning shows:
  - too wide for portrait, fits landscape → `Na A4 na výšku se už nevejde. Přepni na šířku nebo odeber sloupec.`
  - too wide even for landscape → `Ani na šířku se to nevejde — odeber prosím některý sloupec.`
  - rows would drop below **4 mm** (long rotated names plus many days, mostly in landscape) → `Řádky by byly moc nízké — zkrať …`. Rows otherwise shrink as needed; the checkbox shrinks with the row (owner decision, 2026-12-08: the original 5.5 mm minimum cannot fit 31 rows plus headers on landscape A4).
- Column names are inserted via `textContent`.

---

## 7. Zmrazit sérii (streak freeze)

- After the gift step: an XP window `Zmrazení série` (ice-cube icon; about 760 px wide, fullscreen on phones). It plays **one of 5 original SVG + CSS animations**, picked at random and never the same one twice in a row in a visit: **Ledová kostka**, **Kohout**, **Budík**, **Východ slunce**, **Nabíjení**. See `01-aesthetics.md` §13.
- Each lasts about 3.4 s, with the climax at about 2.4 s, then holds the final frame. At the climax: overlay `SÉRIE OBNOVENA!` slams in, then `Jeden zaspaný den tě nezastaví. Zítra v šest!`. The `restore` sound (a whoosh + thump) plays.
- Buttons: `Ještě jednou` (a different random animation) · `Zavřít`.
- Reduced motion: only the static final frame, with no shake, flash or sound.
- The module is lazy-loaded (`import('./features/freeze/freeze')`).

---

## 8. Informace o darech a soukromí (`/informace/`)

- A static second page (Vite multi-page input `informace/index.html`): one XP window, max 760 px, on `--xp-face`, with the button `← Zpět na výzvu`. The footer link points here.
- The text lives in `src/content/legal.ts`. `OPERATOR_NAME`, `CONTACT_EMAIL` and `LEGAL_UPDATED` come from `config.ts`. It links to GitHub's general privacy statement.

---

## 9. Meta & assets

- Favicons and `og-image.png` are generated by `npm run assets` from SVG.
- CSP (in both HTML files): `default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; font-src 'self'; script-src 'self'; connect-src 'none'; object-src 'none'; base-uri 'self'; form-action 'none'`. The QR code is a `data:` PNG generated locally.

---

## 10. QA checklist (before each release)

- [ ] Chrome, Firefox and Safari (desktop): look, cursors, sounds, Czech diacritics in every font (UI, sheet, diploma, freeze overlay).
- [ ] Print preview: preset December (from today), January (31), February 2027 (28); custom portrait and landscape; the diploma. One page each, correct orientation.
- [ ] Scan the QR code with a Czech banking app (e.g. George, Moneta Smart Banka, Air Bank). It prefills the IBAN, 20 Kč and the message.
- [ ] `Ne, díky — pokračovat` opens the feature without ever showing the QR code. `Ano, pošlu dar` shows the QR code; both of its buttons open the feature. × opens nothing.
- [ ] The standalone `Poslat dar 🎁` opens the QR window directly. "Sent" → fireworks + thank-you box. After a gift, the features skip the question for the rest of the visit.
- [ ] Fireworks appear at the cursor and also when using the keyboard. Reduced motion shows the static 🎉.
- [ ] Custom schedule: add 8 checkbox columns + 1 blank field + 1 mood. Rotated headers are readable. The fit warning appears correctly. Prints on one A4 page in both orientations.
- [ ] Drag-and-drop and ▲/▼ both reorder; a screen reader announces moves.
- [ ] All 5 freeze animations play, rotate randomly, and the overlay text is readable on each. Reduced motion shows the final frame only.
- [ ] Mobile width 375 px: layout stacks; the builder and freeze windows are fullscreen; previews scale.
- [ ] Keyboard-only walkthrough of every feature. A screen reader announces the hero once, menu items and dialog titles.
- [ ] DevTools Network tab: zero requests to other domains. Application tab: no cookies, no storage.
