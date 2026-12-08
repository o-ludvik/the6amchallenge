import { copy } from '../../../content/copy';
import type { FreezeAnimation } from './types';

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);

export const rooster: FreezeAnimation = {
  id: 'rooster',
  svg: () => `
<svg class="fz-svg fz-rooster" viewBox="0 0 720 420" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="ro-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#1f5fc4"/><stop offset=".7" stop-color="#9fd3f5"/><stop offset="1" stop-color="#ffe7b0"/>
    </linearGradient>
    <radialGradient id="ro-sun"><stop offset="0" stop-color="#fffdf0"/><stop offset=".6" stop-color="#ffe08a"/><stop offset="1" stop-color="#ffc24d"/></radialGradient>
    <linearGradient id="ro-hill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd34f"/><stop offset="1" stop-color="#3a8f28"/></linearGradient>
  </defs>
  <rect width="720" height="420" fill="url(#ro-sky)"/>
  <circle class="ro-sun" cx="560" cy="250" r="80" fill="url(#ro-sun)"/>
  <path d="M0 330 C180 270 380 250 720 300 V420 H0 Z" fill="url(#ro-hill)"/>
  <g transform="translate(330 225)">
    <g class="ro-body">
      <g fill="none" stroke-linecap="round" stroke-width="14">
        <path d="M-60 -10 C-120 -60 -110 -110 -80 -120" stroke="#1d4fa6"/>
        <path d="M-62 0 C-135 -30 -140 -80 -120 -95" stroke="#3c9c2c"/>
        <path d="M-60 12 C-125 10 -145 -30 -140 -50" stroke="#0a246a"/>
      </g>
      <path d="M-15 55 V95 M15 55 V95 M-25 95 H-5 M5 95 H25" stroke="#e58a00" stroke-width="6" stroke-linecap="round" fill="none"/>
      <ellipse rx="72" ry="60" fill="#fff" stroke="#333" stroke-width="3"/>
      <path d="M-35 0 C-20 30 20 32 30 5 C10 15 -15 12 -35 0 Z" fill="#eee" stroke="#333" stroke-width="2"/>
      <g transform="translate(48 -58)">
        <circle cx="-8" cy="-42" r="13" fill="#d23a2a"/><circle cx="8" cy="-46" r="15" fill="#d23a2a"/><circle cx="24" cy="-38" r="12" fill="#d23a2a"/>
        <circle r="40" fill="#fff" stroke="#333" stroke-width="3"/>
        <ellipse cx="44" cy="28" rx="8" ry="14" fill="#d23a2a"/>
        <path d="M36 2 L64 14 L36 20 Z" fill="#f6b400" stroke="#8a6a12" stroke-width="2"/>
        <path class="ro-beak-top" d="M36 2 L68 4 L36 -10 Z" fill="#ffcf3a" stroke="#8a6a12" stroke-width="2"/>
        <circle cx="16" cy="-8" r="6" fill="#111"/><circle cx="18" cy="-10" r="2" fill="#fff"/>
        <path d="M6 -22 L26 -16" stroke="#111" stroke-width="4" stroke-linecap="round"/>
      </g>
    </g>
    <g transform="translate(150 -150)"><g class="ro-bubble">
      <path d="M-90 -30 H90 A20 20 0 0 1 110 -10 V20 A20 20 0 0 1 90 40 H-40 L-70 70 L-60 40 H-90 A20 20 0 0 1 -110 20 V-10 A20 20 0 0 1 -90 -30 Z" fill="#fff" stroke="#111" stroke-width="4"/>
      <text y="18" text-anchor="middle" font-family="'Libre Franklin', Arial, sans-serif" font-style="italic" font-weight="900" font-size="38" fill="#d23a2a">${esc(copy.freeze.crow)}</text>
    </g></g>
  </g>
</svg>`,
};
