# 02 — Features & Functional Spec (Milestone 1)

All copy below is final for M1 and must live in `src/content/` (not hard-coded in components).

---

## 1. Page copy

| Element          | Copy                                                                                            |
| ---------------- | ----------------------------------------------------------------------------------------------- |
| `<title>`        | The 6am Challenge                                                                               |
| Meta description | Wake up at 6 am. Don't go back to sleep. Print your schedule, tick the boxes, earn the diploma. |
| Hero             | The 6am Challenge                                                                               |
| Intro paragraph  | You don't have to do anything. Just wake up at 6 and don't go back to sleep.                    |
| Button 1         | Preset schedule                                                                                 |
| Button 2         | Custom schedule                                                                                 |
| Caption 2        | Creating a custom schedule costs €1                                                             |
| Button 3         | Buy a streak freeze                                                                             |
| Caption 3        | A streak freeze costs €1                                                                        |
| Button 4         | 10 days streak diploma                                                                          |

Prices come from `config.ts` (`PRICE_CUSTOM_SCHEDULE_EUR = 1`, `PRICE_STREAK_FREEZE_EUR = 1`) and are formatted as `€1` (use `Intl.NumberFormat('en-IE', { style: 'currency', currency: 'EUR', minimumFractionDigits: 0 })`).

---

## 2. Global behaviour

- **Dates use the visitor's local time zone** (`new Date()`), never UTC.
- **Nothing is persisted.** No cookies, `localStorage`, `sessionStorage` or IndexedDB.
- Only one modal or menu is open at a time.
- All interactive elements are reachable and operable by keyboard, with visible focus (XP dotted focus rectangle inside buttons, as xp.css does).

---

## 3. Preset schedule

### 3.1 Trigger

Clicking `Preset schedule` (or pressing Enter/Space/ArrowDown while it's focused) opens an **XP context menu** directly beneath the button (left edges aligned). If there isn't room below, it flips above. Plays the "pop" sound.

### 3.2 Menu contents

Six items: the **current month and the next 5**, regenerated each time the menu opens (so a tab left open over midnight stays correct).

Label format: `December 2026`, `January 2027`, … (`Intl.DateTimeFormat('en-GB', { month: 'long', year: 'numeric' })`).
The current month item also shows a grey right-aligned hint: `from today`.

### 3.3 Menu behaviour

- ARIA: button has `aria-haspopup="menu"` and `aria-expanded`. The list is `role="menu"`, items are `role="menuitem"`.
- Keyboard: ↑/↓ move, Home/End jump, Enter/Space select, Esc closes and returns focus to the button, Tab closes.
- Closes on outside click, on selection and on window resize/scroll.
- On select: close the menu and open the **Schedule modal** for that month. Plays the chime.

### 3.4 Date range rules

- **Current month:** from **today** (even late in the evening) to the last day of the month.
- **Future months:** from the **1st** to the last day of that month.
- Last day = `new Date(year, monthIndex + 1, 0).getDate()` (handles 28/29/30/31 and leap years).
- Example (today = Tue 8 Dec 2026): December sheet = Tuesday 8th … Thursday 31st (24 rows).
- If today is the last day of the month, the sheet has 1 row. That's valid.

### 3.5 Sheet content (A4 portrait, black & white)

Top to bottom:

1. **Title:** The 6am Challenge
2. **Subtitle:** `December 2026`
3. **Name line:** `Name:` followed by a blank writing line (about 90mm)
4. **Table**, two columns:
   | Day           | Woken up at six |
   | ------------- | --------------- |
   | Tuesday 8th   | ☐               |
   | Wednesday 9th | ☐               |
   | …             | …               |
   - Day format: full English weekday + day number with ordinal suffix: `Monday 1st`, `Tuesday 2nd`, `Wednesday 3rd`, `Thursday 4th`, `Friday 11th`, `Saturday 12th`, `Sunday 13th`, `Monday 21st`, `Tuesday 22nd`, `Wednesday 23rd`, `Thursday 31st`.
   - Column widths: Day 68%, checkbox 32% (centred).
   - Saturday and Sunday rows get a light grey fill.
   - **Row height adapts** so the table always fills the available space and never overflows: `rowHeight = min(12mm, tableAreaHeight / rowCount)`. With 31 rows it's about 6.5mm. Set it as a CSS variable from TS.
5. **Footer:** a thin rule, then a **random motivational quote** (italic, centred, 11pt) picked when the modal opens. Beneath it, small and right-aligned: the site domain (`config.SITE_DOMAIN`). The small sun-over-hill mark sits on the left.

The whole sheet **must fit on exactly one A4 page** for any month (1 to 31 rows).

### 3.6 Modal

- Title bar: calendar icon + `Preset schedule — December 2026`
- Body: print-preview panel with the scaled A4 sheet.
- Footer buttons: `Print…` (primary) · `Close`
- `Print…` calls the print engine (see `03-codebase.md` §6), which opens the OS/browser print dialog with only the sheet, A4 portrait.
- A small hint line under the preview, 11px grey: `Tip: in the print dialog choose A4 and turn off "Headers and footers".`
- Esc / × / Close closes the modal and returns focus to the `Preset schedule` button.
- Each time the modal opens, a new random quote is picked (but it stays the same between preview and print).

### 3.7 Motivational quotes

Original lines (do not attribute them to anyone). Store in `src/content/quotes.ts`. Pick uniformly at random.

1. The snooze button is not your friend.
2. 6:00 is a time, not a suggestion.
3. The sun gets up early. Keep it company.
4. Future you is already proud of today you.
5. Every tick is a tiny trophy.
6. Your bed will still be there tonight.
7. Win the morning, win the day.
8. The world is quiet at six. Enjoy the head start.
9. One more day. Then one more.
10. Coffee tastes better when you earned the sunrise.
11. Feet on the floor before the doubts arrive.
12. Streaks are built one alarm at a time.
13. Don't negotiate with the pillow.
14. Early is a habit, not a personality.
15. Rise first, think later.
16. The best part of the day is the part nobody else has seen yet.
17. You are stronger than five more minutes.
18. Small mornings make big years.
19. Open the curtains. Say hi to the sun.
20. Discipline is just remembering what you want.
21. Today's checkbox is yesterday's promise kept.
22. The early bird doesn't have to be loud about it.
23. Get up. The meadow is waiting.
24. Morning person is a skill. You are practising.
25. Done is better than snoozed.
26. Get up before the excuses do.
27. Six o'clock club: no membership fee.
28. Make the bed. Make the day.
29. You've already done the hardest part: getting up.
30. Tomorrow at six. Same place. Same you, but better.

### 3.8 Acceptance criteria

- [ ] Menu shows exactly 6 months starting with the current one, with correct year rollover (Dec 2026 → Jan 2027).
- [ ] Current month starts today; other months start on the 1st; all end on the true last day.
- [ ] Weekday names and ordinals are correct (unit-tested, including 11th/12th/13th and leap-year February 2028).
- [ ] The sheet prints on one A4 portrait page in Chrome and Firefox, with nothing else from the page printed.
- [ ] The menu and modal work by keyboard alone.

---

## 4. 10 days streak diploma

### 4.1 Trigger

Clicking the showpiece `10 days streak diploma` button opens the **Diploma form modal** (small, 420px).

### 4.2 Form

- Title bar: trophy icon + `10 days streak diploma`
- Intro line: `Congratulations, early riser! Who gets the diploma?`
- Field 1: label `Your name or nickname:`, text input, required, `maxlength=40`, trimmed. Any Unicode letters allowed (Czech diacritics, emoji fine). Collapse inner whitespace.
- Field 2: label `Date of completion:`, `<input type="date">`, default **today** (local), `max` = today. Future dates are not allowed.
- Buttons: `Create diploma` (primary, Enter submits) · `Cancel`
- Validation (on submit):
  - Empty name → balloon on the name field: title `Name required`, text `Please type your name or nickname.` Plays "bonk".
  - Missing/invalid date → balloon: `Date required` / `Please pick the day you completed your streak.`
  - Future date → balloon: `Time traveller?` / `The completion date can't be in the future.`

### 4.3 Diploma modal

On valid submit, play the fanfare and replace the form modal with a large document modal:

- Title bar: trophy icon + `Your diploma`
- Body: print-preview panel with the scaled **A4 landscape** diploma.
- Footer buttons: `Print…` (primary) · `Edit details` (back to the form, values kept) · `Close`
- `Print…` opens the print dialog with only the diploma, A4 landscape, colours exact.

### 4.4 Diploma copy

```
THE 6AM CHALLENGE
Diploma

This is to certify that

{Name}

has risen at six o'clock in the morning
for ten consecutive days, without once returning to sleep,
and is hereby awarded the honour of

The 10-Day Streak

Awarded on the {8th} of {December} {2026}

[signature]                     [SEAL: 10 DAYS]                     [signature]
"The Rooster"                                                        "The Sun"
Chief Wake-Up Officer                                                Head of Sunrise
```

- Date format: `the 8th of December 2026` (ordinal day + full month + year), from the date entered.
- Signatures are rendered in Pinyon Script as "The Rooster" and "The Sun" above the lines, with the roles in small caps below.
- Long names: auto-shrink the name font size so it fits on one line within 70% of the width (minimum 26pt). Measure in TS after render.

### 4.5 Diploma as a template (future 30/100-day diplomas)

Define diplomas in `src/content/diplomas.ts`:

```ts
export interface DiplomaDefinition {
  id: string; // '10-days'
  days: number; // 10
  buttonLabel: string; // '10 days streak diploma'
  formTitle: string; // '10 days streak diploma'
  achievement: string; // 'The 10-Day Streak'
  daysInWords: string; // 'ten'
  sealText: string; // '10 DAYS'
}
export const DIPLOMAS: DiplomaDefinition[] = [/* only 10-days in M1 */];
```

The diploma renderer, seal and form must be driven entirely by a `DiplomaDefinition`. M1 renders one button for the single entry. Adding a 30-day diploma later should only need a new config entry (plus a button placement decision).

### 4.6 Acceptance criteria

- [ ] The name is inserted via `textContent` only (test with `<script>`-like input; nothing executes or renders as HTML).
- [ ] The default date is today; a future date is rejected with a balloon.
- [ ] The diploma prints on exactly one A4 landscape page with colours (border, seal, ribbons) visible.
- [ ] A 40-character name fits on one line.
- [ ] `Edit details` returns to the form with the values preserved.

---

## 5. Paid placeholders (Custom schedule, Streak freeze)

- Buttons look and act enabled. Captions are shown under each one (see §1).
- On click: play "ding", open the **message box**:
  - Title: `The 6am Challenge`
  - Icon: info
  - Text (Custom schedule): `Custom schedules are coming soon. Until then, grab a preset schedule and get up at six!`
  - Text (Streak freeze): `Streak freezes are coming soon. Until then, no excuses: see you at six!`
  - Button: `OK` (focused; Enter/Esc closes)
- Code structure: each paid feature has its own module in `src/features/paid/` with a single `open()` entry point. In M1 it shows the message box; M2 replaces the implementation.

---

## 6. Footer (reserved space)

A slim footer, centred, 12px, grey `#555`, above a thin Luna-gradient line:

```
The 6am Challenge · © 2026
No cookies. No tracking. Nothing stored. Just you and your alarm clock.
Contact: hello@6amchallenge.example · Terms & Privacy (coming soon) · [🔊 Sounds on]
```

- The contact email comes from `config.CONTACT_EMAIL` and is a `mailto:` link.
- "Terms & Privacy (coming soon)" is plain text for now (not a dead link). Leave a clearly named slot (`footer__legal`) for M2.
- The sound toggle is a real `<button aria-pressed>`; it switches between the "on" and "off" labels/icons.
- The © year comes from the current date.

---

## 7. Meta & assets

- `favicon.svg`: original sun-over-green-hill icon. Also provide `favicon-32.png` and `apple-touch-icon.png` (180px).
- Open Graph / Twitter card: `og-image.png` (1200×630), a static render of the banner with the hero title. Generate it once with a script and commit it.
- `<meta name="theme-color" content="#0058EE">`
- `robots.txt` allowing all.
- Content Security Policy via `<meta http-equiv>`: `default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; font-src 'self'; script-src 'self'; connect-src 'none'; object-src 'none'; base-uri 'self'; form-action 'none'`.

---

## 8. QA checklist (before each release)

- [ ] Chrome, Firefox and Safari (desktop): page look, hero inversion effect, cursors, sounds.
- [ ] Print preview of the December sheet (24 rows), the January sheet (31 rows), the February 2027 sheet (28 rows) and the diploma: one page each, correct orientation.
- [ ] Mobile width 375px: layout stacks, modals usable, preview scales, print still produces full A4.
- [ ] Keyboard-only walkthrough of every feature.
- [ ] Screen reader announces the hero title once (not three times), menu items, and dialog titles.
- [ ] `prefers-reduced-motion`: no shine, sparkle or open animations.
- [ ] DevTools Network tab: zero requests to any domain other than our own. Application tab: no cookies, no storage.
- [ ] Lighthouse: Performance ≥ 95, Accessibility ≥ 95, Best Practices ≥ 95.
