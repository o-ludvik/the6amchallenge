import type { FreezeAnimation } from './types';

const stars = Array.from({ length: 26 }, (_, i) => {
  const x = (i * 137) % 720;
  const y = 20 + ((i * 89) % 200);
  return `<circle cx="${x}" cy="${y}" r="${i % 4 ? 1.6 : 2.6}"/>`;
}).join('');
const rays = Array.from(
  { length: 14 },
  (_, i) => `<polygon points="0,0 -26,-420 26,-420" transform="rotate(${(i * 360) / 14})"/>`,
).join('');
const flare = [
  [440, 230, 18, 0.5],
  [520, 170, 30, 0.25],
  [580, 125, 12, 0.6],
  [650, 70, 44, 0.18],
]
  .map(([x, y, r, o]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity="${o}"/>`)
  .join('');

export const sunrise: FreezeAnimation = {
  id: 'sunrise',
  svg: () => `
<svg class="fz-svg fz-sunrise" viewBox="0 0 720 420" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="sr-night" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050a24"/><stop offset="1" stop-color="#1a2a6c"/></linearGradient>
    <linearGradient id="sr-day" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#0b2a6f"/><stop offset=".35" stop-color="#1f5fc4"/><stop offset=".7" stop-color="#6fb4ea"/><stop offset="1" stop-color="#f3e6c8"/>
    </linearGradient>
    <radialGradient id="sr-sun"><stop offset="0" stop-color="#fffdf0"/><stop offset=".6" stop-color="#ffe08a"/><stop offset="1" stop-color="#ffc24d"/></radialGradient>
    <linearGradient id="sr-hill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd34f"/><stop offset=".5" stop-color="#5bb236"/><stop offset="1" stop-color="#3a8f28"/></linearGradient>
  </defs>
  <rect width="720" height="420" fill="url(#sr-night)"/>
  <rect class="sr-day" width="720" height="420" fill="url(#sr-day)"/>
  <g class="sr-stars" fill="#fff">${stars}</g>
  <g transform="translate(360 300)"><g class="sr-rays-in"><g class="sr-rays" fill="#ffe08a" opacity=".35">${rays}</g></g></g>
  <circle class="sr-sun" cx="360" cy="300" r="72" fill="url(#sr-sun)"/>
  <path d="M0 320 C200 250 480 250 720 320 V420 H0 Z" fill="url(#sr-hill)"/>
  <path class="sr-night-hill" d="M0 320 C200 250 480 250 720 320 V420 H0 Z" fill="#0a1a3a"/>
  <path d="M0 320 C200 250 480 250 720 320" fill="none" stroke="#c8f08a" stroke-width="4" opacity=".7"/>
  <g class="sr-flare">${flare}</g>
</svg>`,
};
