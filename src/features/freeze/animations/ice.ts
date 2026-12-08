import { scatter, type FreezeAnimation } from './types';

const shards = scatter(12, 7)
  .map(({ dx, dy, r }, i) => {
    const x = 330 + (i % 4) * 20;
    const y = 180 + Math.floor(i / 4) * 30;
    return `<polygon class="ice-shard" points="${x},${y} ${x + 26},${y + 6} ${x + 8},${y + 30}" style="--dx:${dx.toFixed(0)}px;--dy:${dy.toFixed(0)}px;--r:${r}deg"/>`;
  })
  .join('');

export const ice: FreezeAnimation = {
  id: 'ice',
  svg: () => `
<svg class="fz-svg fz-ice" viewBox="0 0 720 420" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="ice-bg" cx=".5" cy=".55" r=".75">
      <stop offset="0" stop-color="#1f5fc4"/><stop offset="1" stop-color="#0a1a4a"/>
    </radialGradient>
    <radialGradient id="ice-glow"><stop offset="0" stop-color="#ffb347" stop-opacity=".9"/><stop offset="1" stop-color="#ff7a00" stop-opacity="0"/></radialGradient>
    <linearGradient id="ice-fill" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#e8f8ff" stop-opacity=".85"/><stop offset="1" stop-color="#7cc6f0" stop-opacity=".6"/>
    </linearGradient>
  </defs>
  <rect width="720" height="420" fill="url(#ice-bg)"/>
  <circle class="ice-glow" cx="360" cy="230" r="170" fill="url(#ice-glow)"/>
  <g class="ice-flame">
    <path d="M360 140 C330 180 300 210 310 260 C318 300 345 315 360 315 C375 315 402 300 410 260 C420 210 390 180 360 140 Z" fill="#ff7a00"/>
    <path class="ice-flame-inner" d="M360 195 C345 220 335 245 340 272 C344 293 352 300 360 300 C368 300 376 293 380 272 C385 245 375 220 360 195 Z" fill="#ffe08a"/>
  </g>
  <g class="ice-cube">
    <rect x="260" y="130" width="200" height="200" rx="20" fill="url(#ice-fill)" stroke="#e8f8ff" stroke-width="4"/>
    <path d="M280 150 L330 150 L282 200 Z" fill="#fff" opacity=".6"/>
    <g class="ice-cracks" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
      <polyline class="ice-crack" style="--i:0" points="360,135 352,180 370,205 355,240"/>
      <polyline class="ice-crack" style="--i:1" points="455,200 415,215 400,250 370,262"/>
      <polyline class="ice-crack" style="--i:2" points="265,250 300,240 318,212 345,206"/>
      <polyline class="ice-crack" style="--i:3" points="330,325 342,290 330,270 352,248"/>
    </g>
  </g>
  <g class="ice-shards" fill="#d8f3ff" stroke="#fff" stroke-width="1.5">${shards}</g>
</svg>`,
};
