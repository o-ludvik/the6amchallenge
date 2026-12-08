import { copy } from '../../../content/copy';
import type { FreezeAnimation } from './types';

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
const sparks = [
  [40, -60],
  [70, -20],
  [80, 30],
  [50, 70],
  [10, -80],
  [20, 85],
]
  .map(
    ([dx, dy], i) =>
      `<polyline class="ch-spark" style="--i:${i}" points="0,0 ${dx * 0.4},${dy * 0.3} ${dx * 0.5},${dy * 0.6} ${dx},${dy}"/>`,
  )
  .join('');

export const charging: FreezeAnimation = {
  id: 'charging',
  svg: () => `
<svg class="fz-svg fz-charging" viewBox="0 0 720 420" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="ch-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a6ea5"/><stop offset="1" stop-color="#16345e"/></linearGradient>
    <linearGradient id="ch-title" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0997ff"/><stop offset=".1" stop-color="#0058ee"/><stop offset=".9" stop-color="#06f"/><stop offset="1" stop-color="#003dd7"/></linearGradient>
    <linearGradient id="ch-block" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b6f39b"/><stop offset=".5" stop-color="#37b51d"/><stop offset="1" stop-color="#2a8f16"/></linearGradient>
    <pattern id="ch-blocks" width="12" height="22" patternUnits="userSpaceOnUse"><rect x="1" width="9" height="22" fill="url(#ch-block)"/></pattern>
  </defs>
  <rect width="720" height="420" fill="url(#ch-bg)"/>
  <g class="ch-window">
    <rect x="150" y="125" width="420" height="170" rx="8" fill="#0831d9"/>
    <rect x="153" y="155" width="414" height="137" fill="#ece9d8"/>
    <rect x="153" y="128" width="414" height="28" rx="6" fill="url(#ch-title)"/>
    <text x="168" y="148" font-family="'Trebuchet MS', Tahoma, sans-serif" font-weight="bold" font-size="15" fill="#fff">${esc(copy.freeze.charging)}</text>
    <rect x="540" y="132" width="21" height="21" rx="3" fill="#dc6527" stroke="#fff"/>
    <path d="M545 137 L556 148 M556 137 L545 148" stroke="#fff" stroke-width="2.5"/>
    <rect x="180" y="200" width="360" height="30" rx="3" fill="#fff" stroke="#7f9db9" stroke-width="2"/>
    <g transform="translate(183 204)"><rect class="ch-bar" width="354" height="22" fill="url(#ch-blocks)"/></g>
    <text class="ch-done" x="360" y="268" text-anchor="middle" font-family="Tahoma, sans-serif" font-size="18" font-weight="bold" fill="#0a246a">100 %</text>
  </g>
  <g transform="translate(560 215)" fill="none" stroke="#ffe14d" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">${sparks}</g>
</svg>`,
};
