import { scatter, type FreezeAnimation } from './types';

const COLORS = ['#0058EE', '#3A93FF', '#5FBF3F', '#F6D365', '#FF7A00', '#d23a2a', '#fff'];
const confetti = scatter(28, 11)
  .map(({ dx, dy, r, rnd }, i) => {
    const w = 8 + Math.round(rnd() * 8);
    return `<rect class="ck-confetti" x="${360 - w / 2}" y="205" width="${w}" height="${Math.round(w / 2)}" fill="${COLORS[i % COLORS.length]}" style="--dx:${dx.toFixed(0)}px;--dy:${(dy * 0.8 + 40).toFixed(0)}px;--r:${r}deg"/>`;
  })
  .join('');
const ticks = Array.from(
  { length: 12 },
  (_, i) =>
    `<line x1="0" y1="-80" x2="0" y2="${i % 3 ? -72 : -64}" transform="rotate(${i * 30})"/>`,
).join('');

export const clock: FreezeAnimation = {
  id: 'clock',
  svg: () => `
<svg class="fz-svg fz-clock" viewBox="0 0 720 420" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="ck-bg" cx=".5" cy=".5" r=".7"><stop offset="0" stop-color="#6a2ca0"/><stop offset="1" stop-color="#1a0b3d"/></radialGradient>
    <radialGradient id="ck-bell" cx=".35" cy=".3"><stop offset="0" stop-color="#fff6c8"/><stop offset=".5" stop-color="#f6d365"/><stop offset="1" stop-color="#8a6a12"/></radialGradient>
  </defs>
  <rect width="720" height="420" fill="url(#ck-bg)"/>
  <g transform="translate(360 220)">
    <g class="ck-clock">
      <path d="M-70 95 L-95 135 M70 95 L95 135" stroke="#7a1a10" stroke-width="12" stroke-linecap="round"/>
      <circle cx="-62" cy="-100" r="34" fill="url(#ck-bell)" stroke="#8a6a12" stroke-width="3"/>
      <circle cx="62" cy="-100" r="34" fill="url(#ck-bell)" stroke="#8a6a12" stroke-width="3"/>
      <path d="M0 -112 V-132 M-14 -134 H14" stroke="#555" stroke-width="6" stroke-linecap="round"/>
      <circle r="112" fill="#d23a2a" stroke="#7a1a10" stroke-width="6"/>
      <circle r="90" fill="#fffdf6" stroke="#7a1a10" stroke-width="3"/>
      <g stroke="#333" stroke-width="3" stroke-linecap="round">${ticks}</g>
      <g font-family="'Libre Franklin', Arial, sans-serif" font-weight="800" font-size="20" text-anchor="middle" fill="#333">
        <text y="-46">12</text><text x="52" y="7">3</text><text y="60">6</text><text x="-52" y="7">9</text>
      </g>
      <rect class="ck-hand-h" x="-4" y="-48" width="8" height="48" rx="4" fill="#111"/>
      <rect class="ck-hand-m" x="-3" y="-72" width="6" height="72" rx="3" fill="#111"/>
      <circle r="7" fill="#d23a2a" stroke="#111" stroke-width="2"/>
    </g>
  </g>
  <g>${confetti}</g>
</svg>`,
};
