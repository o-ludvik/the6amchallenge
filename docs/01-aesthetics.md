# 01 — Aesthetics & Design System

Goal: anyone who used a PC in 2003 smiles within one second. The page itself is **not** wrapped in an XP window and has **no taskbar or Start menu**. Only the _elements_ (buttons, menus, modals, inputs, tooltips, cursors) are XP-styled. The banner provides the "Bliss" vibe without copying it.

> **Owner override (2026-12-08), takes precedence over §2, §5, §6, §7.1 and §7.3 below:**
> - **Banner:** outrun-style neon sunrise. Deep purple → magenta → neon red → orange sky, a striped sun on the horizon (bottom-left), dark rolling hills with neon rims, and a glowing pink perspective grid floor.
> - **Hero title:** chrome gradient fill (sky-blue top, pink bottom) with a neon-pink glow and a dark outline. "The" is in white neon with a pink outline. This replaces the inverted-colour effect.
> - **Page buttons and the month dropdown:** classic grey (pre-Luna) look: `#C0C0C0` face, 3D bevel, navy `#000080` highlight, underlined first-letter mnemonic (with `accesskey` and menu type-ahead), etched separators. The page background is classic silver.
> - **Unchanged:** XP Luna modals and message boxes, the gold showpiece diploma button, and the sounds.
> - `xp.css` is not used: it is over the CSS budget and bundles MS Sans Serif font files. The widgets are hand-written in `src/styles/xp.css`. Read every "xp.css" below as "our own XP-style CSS".
> - **Milestone 2 additions:** the gift dialogs, fireworks and the custom schedule builder (§7.8–7.10), the freeze animations (§13), the custom sheet print look (§12.3), and the `gift` / `restore` sounds (§10). All visible text is Czech.

---

## 1. IP guardrails (important)

- Do **not** use or trace the Bliss photograph, the Windows flag logo, Microsoft fonts' files, original XP cursor files or XP sound files.
- Draw everything originally (SVG / CSS), "in the spirit of" XP.
- No existing anime or cartoon characters, GIFs or videos (freeze animations are our own SVG drawings).
- Never write "Windows" or "Microsoft" anywhere on the site.

---

## 2. Colour tokens

Define in `src/styles/tokens.css` as CSS custom properties.

| Token            | Value     | Use                                             |
| ---------------- | --------- | ----------------------------------------------- |
| `--xp-face`      | `#ECE9D8` | Page background below banner, dialog bodies     |
| `--xp-blue-dark` | `#0A246A` | Text accents, diploma ink accent                |
| `--xp-title-1`   | `#0058EE` | Title bar gradient start                        |
| `--xp-title-2`   | `#3A93FF` | Title bar gradient mid                          |
| `--xp-title-3`   | `#0043CF` | Title bar gradient end                          |
| `--xp-select`    | `#316AC5` | Menu hover / selection                          |
| `--xp-border`    | `#ACA899` | Menu and field borders                          |
| `--xp-green-1`   | `#3C9C2C` | Start-button-style green (diploma seal accents) |
| `--xp-green-2`   | `#5FBF3F` | Green highlight                                 |
| `--xp-balloon`   | `#FFFFE1` | Balloon tooltip background                      |
| `--gold-1`       | `#F6D365` | Diploma button / seal gold light                |
| `--gold-2`       | `#C9A227` | Gold mid                                        |
| `--gold-3`       | `#8A6A12` | Gold dark / outline                             |
| `--ink`          | `#111111` | Print black                                     |
| `--text`         | `#000000` | Body text                                       |

Banner colours are listed in §5.

---

## 3. Typography

All fonts are **self-hosted** via `@fontsource/*` npm packages. Never load from Google Fonts: that would leak visitor IPs and break the no-third-party rule.

| Role                               | Font                                                                    | Notes                                                                                                                                                            |
| ---------------------------------- | ----------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| UI (buttons, menus, dialogs, body) | `Tahoma, "Segoe UI", Verdana, sans-serif` (system stack)                | XP's UI font. Tahoma ships with Windows and macOS; fallbacks are fine. Base size 15px on page, 13px inside menus/dialogs. Follow xp.css defaults inside widgets. |
| Title bars                         | `"Trebuchet MS", Tahoma, sans-serif`, bold                              | As in XP.                                                                                                                                                        |
| **Hero title**                     | **Libre Franklin**, weight 800, _italic_ (`@fontsource/libre-franklin`) | Evokes the XP wordmark (Franklin Gothic italic) and is free (OFL).                                                                                               |
| Diploma display ("Diploma")        | **UnifrakturMaguntia** (`@fontsource/unifrakturmaguntia`)               | Blackletter = maximum diploma energy.                                                                                                                            |
| Diploma recipient name             | **Pinyon Script** (`@fontsource/pinyon-script`)                         | Formal calligraphy.                                                                                                                                              |
| Diploma body                       | **EB Garamond** (`@fontsource/eb-garamond`)                             | Classic certificate serif, regular + italic + small caps.                                                                                                        |
| Schedule sheet                     | Libre Franklin (title) + Tahoma stack (table)                           | Print-friendly.                                                                                                                                                  |

Only import the weights/styles actually used, to keep the bundle small.

---

## 4. Page layout

- `body` background: `--xp-face`. No outer window chrome.
- Banner: full-width, `height: 50vh; min-height: 320px; max-height: 640px`.
- Below the banner, a content column: `max-width: 880px; margin: 0 auto; padding: 32px 20px 48px`.
- The intro paragraph is centred, 20px, Tahoma, colour `#1a1a1a`, with a subtle white text-shadow (`0 1px 0 #fff`) for a slightly embossed XP feel.
- Button row 1: three buttons in a row (flex, `gap: 24px`, aligned to top). Each paid button has its caption _directly underneath it_ (small, 12px, `#555`).
- Button row 2: the diploma button alone, **left-aligned** with the start of row 1, `margin-top: 32px`.
- Thin separator between banner and content: a 3px horizontal bar using the Luna title-bar gradient (`--xp-title-1 → --xp-title-2 → --xp-title-3`). It's a small XP signature.
- **Mobile (< 640px):** rows stack vertically, buttons full-width (max 360px), captions under their buttons, the hero title wraps onto two lines.

---

## 5. Banner (original SVG illustration)

A single inline SVG component (`src/components/banner.ts`, or an imported `.svg` string). `viewBox="0 0 1600 800"`, `preserveAspectRatio="xMinYMax slice"` so the bottom-left sun stays visible on narrow screens.

**Mood:** early morning over a meadow. _Cool_ colours dominate (deep blue to azure to pale cyan), with only a narrow warm glow around the sun near the horizon. Clean and smooth, like a 2001 desktop wallpaper: soft gradients, no texture noise, no outlines.

**Layers (back to front):**

1. **Sky**: vertical `linearGradient`:
   `0% #0B2A6F` → `30% #1F5FC4` → `60% #6FB4EA` → `82% #CDEBF7` → `100% #F3E6C8`.
2. **Sun glow**: `radialGradient` centred near `(230, 700)`, radius about 650: `#FFF3C4` at 0.9 opacity fading to transparent by 100%. It warms only the bottom-left quadrant.
3. **Clouds**: 3–4 soft cumulus groups built from overlapping ellipses, white at 0.8–0.9 opacity, light `feGaussianBlur` (stdDeviation about 2). Placed in the upper half, mostly right of centre, so they don't sit behind the sun.
4. **Sun disc**: circle `cx=230 cy=690 r=95`, radial fill `#FFFDF0 → #FFE08A → #FFC24D`. Partially hidden behind the hills (only the top half to two-thirds visible), so it reads as _rising_.
5. **Back hill**: a long, low, gentle wave across the full width, crest at about y=600. Fill gradient `#4E9A45 → #2E7A33` with a slight bluish haze (overlay `#9CC7E8` at 0.2 opacity) for depth.
6. **Front hill**: one big, smooth, rounded meadow hill in the Bliss spirit but our own shape. It rises from the left edge, crests around x=700, y=560, and rolls down off the right edge. Fill gradient top-to-bottom `#8FD34F → #5BB236 → #3A8F28`. Add a 6–10px lighter **rim light** (`#C8F08A`, 0.6 opacity) along the crest on the sun-facing side.
7. **Morning mist**: a horizontal band at the hill bases, white gradient 0.35 → 0 opacity.
8. _(Optional, nice touch)_ 2–3 tiny bird silhouettes ("v" shapes) in dark blue, top-right.

**Static.** No animation on the banner.

---

## 6. Hero title ("The 6am Challenge")

**Look:**

- Layout: small "The" on its own line, offset left like the small "Microsoft" above the XP wordmark, at about 40% of the main size. Below it, **"6am Challenge"** large.
- Font: Libre Franklin 800 _italic_, `letter-spacing: -0.02em`, `line-height: 0.95`.
- Size: `clamp(2.75rem, 8.5vw, 8rem)` for the main line.
- **Black outline**, about `clamp(2px, 0.35vw, 4px)`.
- **Fill = inverted colour of the banner behind each pixel.** Over blue sky the letters turn orange or yellow; over green hills they turn magenta or pink. This effect is intentional; keep it.
- Centred horizontally and vertically on the banner.

**Implementation (follow exactly, there's a stacking-context pitfall):**

```html
<section class="banner">
  <!-- position:relative; isolation:isolate; overflow:hidden; display:grid; place-items:center -->
  <svg class="banner__art">…</svg>
  <!-- position:absolute; inset:0; width:100%; height:100% -->
  <h1 class="hero">
    <!-- position:relative; display:grid; NO transform / opacity / filter / z-index -->
    <span class="sr-only">The 6am Challenge</span>
    <span class="hero__fill" aria-hidden="true"
      ><span class="hero__the">The</span>6am Challenge</span
    >
    <span class="hero__stroke" aria-hidden="true"
      ><span class="hero__the">The</span>6am Challenge</span
    >
  </h1>
</section>
```

- Both visual spans sit in the same grid cell (`grid-area: 1 / 1`), so they overlap exactly.
- `.hero__fill { color: #fff; mix-blend-mode: difference; }`. White with `difference` gives the exact inverse of the backdrop.
- `.hero__stroke { color: transparent; -webkit-text-stroke: var(--hero-stroke) #000; }`. It is painted **after** the fill, with **normal** blending, so the outline stays pure black.
- `.banner` has `isolation: isolate` so the blend only sees the banner.
- ⚠️ Don't put `transform`, `opacity < 1`, `filter`, `will-change` or `z-index` on `.hero` or its ancestors inside the banner. That creates a new stacking context, and the blend would stop seeing the SVG. Centre with grid/flex, not `translate(-50%,-50%)`.
- Add a soft drop shadow by placing a third span _behind_ the fill (before it in DOM) with `color: transparent; text-shadow: 3px 3px 0 rgba(0,0,0,.25)`. This is optional; check it doesn't muddy the inversion.

---

## 7. XP components

Base: `xp.css` (import its CSS once in `main.ts`). Override or extend in `src/styles/xp-overrides.css`. Scale components up slightly for the page (buttons about 1.25× xp.css default) so they feel like a landing page, not a tiny dialog.

### 7.1 Standard button (`Preset schedule`, `Custom schedule`, `Buy a streak freeze`)

- xp.css button look: rounded 3px, light gradient face, blue-ish border, orange hover glow, pressed state.
- Min-width 200px, height 40px, font 15px Tahoma.
- `Preset schedule` shows a small ▼ arrow on the right (it opens a menu).
- `Vlastní rozvrh` and `Zmrazit sérii` carry gift captions under them (12px). They open the gift question first (§7.8).

### 7.2 Showpiece button (`10 days streak diploma`)

"Cool and sumptuous."

- Larger: height 56px, padding 0 28px, font 18px bold Tahoma, rounded 8px.
- Face: gold gradient `--gold-1 → --gold-2 → --gold-3` (top to bottom), 1px dark-gold border, inner highlight (`inset 0 1px 0 rgba(255,255,255,.7)`), soft outer shadow.
- Text: dark brown `#3B2A00` with a 1px light text-shadow (engraved look).
- **Shine animation:** a diagonal white gradient streak (`::after`, rotated 20°, 40% width) sweeps left to right across the button, taking 0.9s, every 4s. Clip with `overflow: hidden`.
- Hover: brighter gold and an XP-orange focus glow. Active: pressed (inner shadow, 1px down).
- **Trophy icon**: an original SVG trophy (gold cup with handles, small star on the cup) about 44px tall, placed immediately to the **left** of the button, vertically centred. Add a tiny sparkle that twinkles in sync with the shine.
- `prefers-reduced-motion: reduce` → no shine and no sparkle animation (static highlight instead).

### 7.3 Context menu (month picker)

Classic XP right-click-menu look, anchored under the `Preset schedule` button:

- Background `#fff`, 1px `--xp-border` border, `box-shadow: 2px 2px 4px rgba(0,0,0,.35)`, padding 2px.
- Left icon gutter, 24px wide, very light grey (`#F2F1EC`). The current month's item shows a small original calendar icon in the gutter.
- Items: 13px Tahoma, padding `4px 24px 4px 30px`, min-width 220px.
- Hover / keyboard focus: background `--xp-select`, white text.
- Current month item: shows a grey hint on the right: "from today". It turns white when highlighted.
- Opening: 100ms fade + 4px slide down (none under reduced motion).

### 7.4 Modal window

Built on `<dialog>` + xp.css `.window`:

- Title bar: Luna blue gradient, white bold Trebuchet title, a small original 16px icon on the left (calendar for schedule, trophy for diploma). Only the red **Close (×)** control on the right; no minimise/maximise.
- Body: `--xp-face` background.
- Document preview area: inset panel with a mid-grey background (`#8E8E8E`, like a print preview), with the white A4 "paper" centred, a drop shadow, and scaled to fit (see `03-codebase.md` §6).
- Footer: right-aligned XP buttons. The primary one (`Print…` / `Create diploma`) has the default-button thicker blue outline.
- Backdrop: `rgba(0, 0, 0, 0.35)`.
- Size: `min(1100px, 94vw)` × `min(92vh, 900px)` for document previews. The diploma form modal is small (420px wide).
- Open: 120ms scale-from-0.97 + fade (none under reduced motion).

### 7.5 Message box

A small XP dialog: title "The 6am Challenge", an original **info icon** (blue circle with a white "i") on the left, the message on the right, a single centred `OK` button. Plays the "ding" sound.

### 7.6 Form controls

xp.css text input and date input. Labels in Tahoma 13px, above the field.

### 7.7 Balloon tooltip (validation)

For form errors, use the XP balloon: `--xp-balloon` background, 1px black border, 8px radius, a tail pointing to the field, a bold title line with a small warning icon, then the message. Dismiss on input or after 6s.

---

### 7.8 Gift dialogs

- Question: a small window (420px) with the title `Zvaž dobrovolný dar 🎁` and an original gift icon (red box, gold ribbon). A bold first line, then the question. Primary button `Ano, pošlu dar 🎁`.
- QR window (560px): on the left, a white inset panel (sunken bevel) with the QR code at 220px (crisp `image-rendering: pixelated`), the plain bold label `QR Platba`, and the details as a small definition list (IBAN in a monospace font, with a tiny `Kopírovat` button). The thank-you text is on the right. Below 640px the panel stacks above the text.

### 7.9 Fireworks

Canvas particles in the XP palette + gold, drawn with additive blending and fading trails, above every dialog. Reduced motion: a small static 🎉 balloon instead.

### 7.10 Custom schedule builder

- The builder sits inside a large XP window. The panel uses 12px text, an XP `<select>`, radios in an etched fieldset, and a white list box with a 1px `#7F9DB9` border.
- Column rows: `⋮⋮` handle (grab cursor), type glyph, text field, tiny ▲ ▼ ✕ buttons. A row being dragged gets a light-blue fill and a dotted outline.
- The fit warning is a balloon-yellow box. The idea links are small underlined blue buttons.

## 8. Cursors (original, XP-style)

Draw three original cursors as **32×32 SVG**, plus PNG fallbacks exported at 32×32. Put them in `public/cursors/`.

| File             | Look                                                                                       | Hotspot                       | Used on                                                                                            |
| ---------------- | ------------------------------------------------------------------------------------------ | ----------------------------- | -------------------------------------------------------------------------------------------------- |
| `arrow.svg/.png` | Classic white arrow with a 1px black outline, slim tail, faint 1px grey drop shadow        | `0 0`                         | Default everywhere                                                                                 |
| `hand.svg/.png`  | White pointing-hand glove, black outline, index finger up, three folded fingers, cuff line | tip of index finger (≈ `9 1`) | `a`, `button`, `[role="menuitem"]`, `summary`, `label[for]`, `.is-clickable`, `input[type="date"]` |
| `ibeam.svg/.png` | Thin black I-beam with small serifs                                                        | centre (≈ `16 16`)            | `input[type="text"]`, `textarea`                                                                   |

```css
html {
  cursor:
    url('/cursors/arrow.svg') 0 0,
    url('/cursors/arrow.png') 0 0,
    default;
}
a,
button,
[role='menuitem'],
label[for],
.is-clickable {
  cursor:
    url('/cursors/hand.svg') 9 1,
    url('/cursors/hand.png') 9 1,
    pointer;
}
input[type='text'],
textarea {
  cursor:
    url('/cursors/ibeam.svg') 16 16,
    url('/cursors/ibeam.png') 16 16,
    text;
}
@media (pointer: coarse) {
  html,
  a,
  button {
    cursor: auto;
  }
}
```

Pixel-art style: crisp edges (`shape-rendering="crispEdges"`), drawn on a pixel grid.

---

## 9. Icons (all original SVG, 16px and 32px where needed)

Calendar (menu gutter + schedule title bar), trophy (diploma button + diploma title bar), info (message box), warning (balloon), sun-over-hill (favicon, sheet footer mark), speaker on/off (footer sound toggle). Style: XP-era icons with soft gradients, a 1px darker outline and a top-left light source.

---

## 10. Sound design (synthesized, no audio files)

All sounds are generated with the **Web Audio API** in `src/lib/sound.ts`. There are no audio files and no copyright issues. They should be quiet (master gain about 0.08), short, and evoke the XP era without copying it.

| Event                          | Sound                                                                 |
| ------------------------------ | --------------------------------------------------------------------- |
| Any button press               | Soft tick: square wave 1800 Hz, 12 ms, fast decay                     |
| Context menu opens             | Quick "pop": sine 600 → 900 Hz glide, 50 ms                           |
| Menu item chosen / modal opens | Two-note chime: sine E5 then B5, 80 ms each, gentle release           |
| Message box                    | "Ding": sine 880 Hz + 1320 Hz partial, 400 ms exponential decay       |
| Diploma created                | Mini fanfare: triangle C5–E5–G5–C6, 90 ms each, last note held 300 ms |
| Validation error               | Low "bonk": sine 220 Hz, 120 ms                                       |
| Gift sent                      | Jingle: triangle G5–B5–D6–G6, 70 ms each, then a held G6+B6 chord for 400 ms through a short feedback-delay reverb |
| Freeze climax                  | Bandpass noise sweep 300 → 3200 Hz (whoosh, 0.35 s), then a sine thump 95 → 40 Hz |

Rules:

- Create the `AudioContext` lazily on the first user gesture (browsers block autoplay). No sound ever plays on page load.
- No hover sounds (too noisy).
- **Sound toggle** in the footer: "🔊 Sounds on" / "🔇 Sounds off" with original speaker icons. Default **on**. The state is kept **in memory only**, not persisted, since nothing is stored.
- If Web Audio is unavailable, fail silently.

---

## 11. Motion

Allowed: diploma-button shine and sparkle, menu and modal open transitions, button press states. Everything is disabled under `prefers-reduced-motion: reduce`. The banner is static.

---

## 12. Print aesthetics

### 12.1 Schedule sheet (A4 portrait, **black & white**)

See `02-features.md` §3.5 for content. Visual rules:

- Pure black ink on white; greys only as light fills (`#EEE`) or hairlines (`#999`).
- Title "The 6am Challenge": Libre Franklin 800 italic, 28pt, with a 1.5pt black rule under it.
- Month/year: Libre Franklin 700, 18pt.
- Table: Tahoma stack 11pt, header bold with a 1.5pt bottom border, 0.5pt `#999` row lines, weekend rows (Sat/Sun) lightly filled `#EEE`.
- Checkbox: a drawn 5mm square with a 1pt black border, centred. It's a printed square, not an `<input>`.
- A small sun-over-hill line icon in the footer, drawn in black outline only.
- It should still feel XP: the title row has a thin black double rule echoing a title bar, and the table header has a subtle 3D bevel made with two hairlines. Keep it minimal and ink-friendly.

### 12.2 Diploma (A4 landscape, colour, "as diplomy as possible")

It prints in colour but must stay readable in B&W.

- **Border:** an outer 2.5mm navy (`--xp-blue-dark`) rule, then a ~7mm **guilloche band** (generated SVG pattern of interlaced sine/rosette curves, thin navy + gold lines), then an inner 0.6mm gold rule. Ornamental flourishes in all four corners (original SVG scrollwork).
- **Watermark:** a very faint (6% opacity) large sun-over-meadow emblem centred behind the text.
- **Header:** small caps "THE 6AM CHALLENGE" (EB Garamond, letter-spaced 0.3em, navy), then **"Diploma"** in UnifrakturMaguntia about 54pt, navy.
- **Body text:** EB Garamond, centred, see `02-features.md` §4.4 for copy.
- **Name:** Pinyon Script about 44pt, black, with a thin gold rule underneath spanning about 60% of the width.
- **Seal:** bottom-centre or bottom-right, about 45mm. Original SVG rosette: scalloped gold edge, a green (`--xp-green-1`) inner disc with a mini sun-over-hill, circular text "THE 6AM CHALLENGE • EARLY RISER •", centre "10 DAYS". Two ribbon tails hanging below in Luna blue (`--xp-title-1`).
- **Signatures:** two signature lines left and right of the seal, each with a script "signature" (Pinyon Script) above a thin line and a small-caps role below. See copy.
- XP nods: Luna-blue ribbon tails, green Start-button-like seal centre, the meadow emblem.
- Set `print-color-adjust: exact` / `-webkit-print-color-adjust: exact` on the diploma.

### 12.3 Custom schedule (A4 portrait or landscape, black & white)

- Same visual language as §12.1. Landscape uses a compact one-line header (title · month · `Jméno:` line, with a double rule under it) and a one-line footer.
- Checkbox and mood headers are rotated to read bottom-to-top, 8.5pt bold. The header row height follows the longest rotated name.
- Mood cells: three hairline faces (happy, neutral, sad), our own drawing. Blank-field cells: a light grey baseline.

---

## 13. Streak freeze animations ("SÉRIE OBNOVENA!")

Original SVG + CSS animations (viewBox 720×420). Each lasts about 3.4 s with the climax at about 70 %.

| Animation | Build-up | Climax / final frame |
|---|---|---|
| Ledová kostka | A small flame inside a translucent ice cube; white cracks draw in; the cube jitters | The cube shatters into shards; the flame bursts up big and bright with an orange glow |
| Kohout | A chibi rooster (white body, red comb, blue/green tail) on the meadow hill puffs up | Its beak opens, a `KIKIRIKÍ!` bubble pops, and the sun jumps up behind it |
| Budík | A red retro alarm clock with gold bells shakes harder and harder | Confetti explodes out; the hands snap to 6:00 |
| Východ slunce | The meadow at night with stars | The sun bursts over the hill with rotating rays and a lens flare; the sky sweeps to morning |
| Nabíjení | An XP progress dialog `Obnovuji sérii…` fills faster and faster | The bar overflows the track, the window shakes, lightning sparks fly, `100 %` appears |

- Shared effects at the climax: white radial manga speed lines, a single white impact flash (≤ 1 per play), four-point sparkles, a zoom (1 → 1.1 → 1) and a 0.45 s screen shake.
- Overlay: `SÉRIE OBNOVENA!` in Libre Franklin 900 italic, white with a thick black stroke and a hard drop shadow, rotated −4°. It slams in from 2.5× with a bounce. The sub-line follows 0.45 s later.
- CSS convention: plain styles are the final frame. Under `prefers-reduced-motion: reduce` every animation is removed, so the final frame shows statically.
