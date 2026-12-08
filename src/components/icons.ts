// Original XP-era style icons. Static strings from our own code; flat fills, no ids.

export const calendarIcon = (size = 16): string => `
<svg class="icon" width="${size}" height="${size}" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
  <rect x="1.5" y="2.5" width="13" height="12" rx="1.5" fill="#fff" stroke="#1d4fa6"/>
  <rect x="2" y="3" width="12" height="3.5" fill="#d23a2a"/>
  <rect x="2" y="3" width="12" height="1.2" fill="#f07a5c"/>
  <rect x="4" y="1" width="1.6" height="3.2" rx=".6" fill="#555"/>
  <rect x="10.4" y="1" width="1.6" height="3.2" rx=".6" fill="#555"/>
  <g fill="#1d4fa6"><rect x="3.5" y="8" width="2" height="1.6"/><rect x="7" y="8" width="2" height="1.6"/><rect x="10.5" y="8" width="2" height="1.6"/><rect x="3.5" y="11" width="2" height="1.6"/><rect x="7" y="11" width="2" height="1.6"/></g>
  <rect x="10.5" y="11" width="2" height="1.6" fill="#3c9c2c"/>
</svg>`;

export const trophyIcon = (size = 16): string => `
<svg class="icon" width="${size}" height="${size}" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
  <path d="M8 6 C2 6 2 15 10 16 M24 6 C30 6 30 15 22 16" fill="none" stroke="#8a6a12" stroke-width="2.4"/>
  <path d="M8 6 C2 6 2 15 10 16 M24 6 C30 6 30 15 22 16" fill="none" stroke="#f6d365" stroke-width="1"/>
  <path d="M7 3 H25 V9 C25 16 20 19 16 19 C12 19 7 16 7 9 Z" fill="#c9a227" stroke="#8a6a12"/>
  <path d="M9 4.5 H13 V10 C13 13 14 15 15 16 C11 15 9 12 9 9 Z" fill="#f6d365" opacity=".9"/>
  <path d="M16 6.5 l1.2 2.5 2.7 .3 -2 1.8 .6 2.6 -2.5 -1.4 -2.5 1.4 .6 -2.6 -2 -1.8 2.7 -.3 Z" fill="#fff6c8" stroke="#8a6a12" stroke-width=".5"/>
  <rect x="14" y="19" width="4" height="5" fill="#c9a227" stroke="#8a6a12"/>
  <rect x="9.5" y="24" width="13" height="5" rx="1" fill="#8a6a12"/>
  <rect x="10.5" y="25" width="11" height="1.2" fill="#c9a227"/>
</svg>`;

export const infoIcon = `
<svg class="icon" width="32" height="32" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
  <circle cx="16" cy="16" r="14" fill="#1d5fd0" stroke="#0a246a"/>
  <ellipse cx="13" cy="10" rx="8" ry="5" fill="#fff" opacity=".28"/>
  <circle cx="16" cy="9" r="2.2" fill="#fff"/>
  <path d="M13 13 H18 V22 H20 V24 H12 V22 H14 V15 H13 Z" fill="#fff"/>
</svg>`;

export const warningIcon = `
<svg class="icon" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
  <path d="M8 1 L15.2 14.5 H.8 Z" fill="#f8c81c" stroke="#8a6a12" stroke-linejoin="round"/>
  <rect x="7.1" y="5" width="1.8" height="5.2" fill="#000"/>
  <rect x="7.1" y="11.4" width="1.8" height="1.8" fill="#000"/>
</svg>`;

export const sunHillIcon = (size = 16, outline = false): string =>
  outline
    ? `<svg class="icon" width="${size}" height="${size}" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
  <g fill="none" stroke="#000" stroke-width="1.6" stroke-linecap="round">
    <path d="M5 20 A6 6 0 0 1 17 20"/><path d="M11 10 V7 M4.5 13.5 L2.5 11.5 M17.5 13.5 L19.5 11.5"/>
    <path d="M1 26 C9 18 18 17 31 24"/><path d="M1 30 H31"/>
  </g></svg>`
    : `<svg class="icon" width="${size}" height="${size}" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
  <rect width="32" height="32" rx="6" fill="#3a93ff"/>
  <rect width="32" height="14" rx="6" fill="#1f5fc4"/>
  <circle cx="10" cy="21" r="7" fill="#ffc24d"/><circle cx="10" cy="21" r="4.5" fill="#ffe08a"/>
  <path d="M0 26 C8 17 19 15 32 21 V26 A6 6 0 0 1 26 32 H6 A6 6 0 0 1 0 26 Z" fill="#5bb236"/>
  <path d="M0 26 C8 17 19 15 32 21" fill="none" stroke="#c8f08a" stroke-width="1.4"/>
</svg>`;

export const speakerIcon = (on: boolean): string => `
<svg class="icon" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
  <path d="M2 6 H5 L9 2.5 V13.5 L5 10 H2 Z" fill="#d9d6c6" stroke="#333" stroke-linejoin="round"/>
  ${
    on
      ? '<path d="M11 5.5 Q12.6 8 11 10.5 M12.8 3.8 Q15.4 8 12.8 12.2" fill="none" stroke="#1d5fd0" stroke-width="1.3" stroke-linecap="round"/>'
      : '<path d="M11 5.5 L15 10.5 M15 5.5 L11 10.5" stroke="#c0291b" stroke-width="1.6" stroke-linecap="round"/>'
  }
</svg>`;

export const giftIcon = (size = 16): string => `
<svg class="icon" width="${size}" height="${size}" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
  <rect x="1.5" y="6.5" width="13" height="8" rx="1" fill="#d23a2a" stroke="#7a1a10"/>
  <rect x="1" y="4.5" width="14" height="3" rx="1" fill="#f0584a" stroke="#7a1a10"/>
  <rect x="7" y="4.5" width="2" height="10" fill="#f6d365" stroke="#8a6a12" stroke-width=".6"/>
  <path d="M8 4.5 C6 1 3 1.5 3.5 3.3 C4 4.6 6.5 4.5 8 4.5 C9.5 4.5 12 4.6 12.5 3.3 C13 1.5 10 1 8 4.5 Z" fill="#f6d365" stroke="#8a6a12" stroke-width=".7"/>
  <rect x="2.5" y="7.5" width="4" height="1" fill="#fff" opacity=".35"/>
</svg>`;

export const iceIcon = (size = 16): string => `
<svg class="icon" width="${size}" height="${size}" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
  <path d="M3 4.5 L8 2 L13 4.5 V11 L8 14 L3 11 Z" fill="#bfe9ff" stroke="#1d5fd0"/>
  <path d="M3 4.5 L8 7 L13 4.5 M8 7 V14" fill="none" stroke="#1d5fd0" stroke-width=".8"/>
  <path d="M4 5.6 L7.2 7.2 V12" fill="none" stroke="#fff" stroke-width=".9" opacity=".9"/>
  <path d="M8 9.2 C7 10.2 7.2 11.6 8 12 C8.8 11.6 9.1 10.4 8 9.2 Z" fill="#ff7a00"/>
</svg>`;
