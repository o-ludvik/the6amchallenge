import type { DiplomaDefinition } from '../../content/diplomas';
import { copy } from '../../content/copy';

const f = (n: number) => n.toFixed(2);

function scallops(radius: number, bumps: number): string {
  const pt = (i: number) => {
    const a = (2 * Math.PI * i) / bumps - Math.PI / 2;
    return [radius * Math.cos(a), radius * Math.sin(a)];
  };
  const chord = 2 * radius * Math.sin(Math.PI / bumps);
  const r = f(chord * 0.62);
  let d = `M${pt(0).map(f).join(' ')}`;
  for (let i = 1; i <= bumps; i++) d += ` A${r} ${r} 0 0 1 ${pt(i).map(f).join(' ')}`;
  return `${d} Z`;
}

/** Original rosette seal with ribbon tails; driven by the diploma definition. Static markup only. */
export function sealSvg(def: DiplomaDefinition): string {
  const [big, ...rest] = def.sealText.split(' ');
  const esc = (s: string) => s.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
  return `<svg class="seal" viewBox="-25 -24 50 58" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="seal-gold" cx=".4" cy=".35" r=".75">
      <stop offset="0" stop-color="#FFF1B0"/><stop offset=".45" stop-color="#F6D365"/>
      <stop offset=".8" stop-color="#C9A227"/><stop offset="1" stop-color="#8A6A12"/>
    </radialGradient>
    <radialGradient id="seal-green" cx=".4" cy=".3" r=".8">
      <stop offset="0" stop-color="#5FBF3F"/><stop offset="1" stop-color="#2E7A22"/>
    </radialGradient>
    <clipPath id="seal-disc"><circle r="11.6"/></clipPath>
    <path id="seal-ring" d="M0 -15.4 A15.4 15.4 0 1 1 -0.01 -15.4"/>
  </defs>
  <g>
    <polygon points="-9,8 -16,33 -11.5,30 -8,34.5 -2,12" fill="#0058EE"/>
    <polygon points="-9,8 -2,12 -4,17 -10,13" fill="#0043CF"/>
    <polygon points="9,8 16,33 11.5,30 8,34.5 2,12" fill="#0058EE"/>
    <polygon points="9,8 2,12 4,17 10,13" fill="#0043CF"/>
  </g>
  <path d="${scallops(21.5, 44)}" fill="url(#seal-gold)" stroke="#8A6A12" stroke-width=".35"/>
  <circle r="19" fill="none" stroke="#8A6A12" stroke-width=".35"/>
  <circle r="12.6" fill="none" stroke="#8A6A12" stroke-width=".35"/>
  <text font-family="'EB Garamond', Georgia, serif" font-size="3.1" font-weight="600" fill="#5A4205">
    <textPath href="#seal-ring" textLength="95" lengthAdjust="spacing">${esc(copy.diploma.sealRing)}</textPath>
  </text>
  <circle r="11.8" fill="url(#seal-green)" stroke="#1F5E17" stroke-width=".3"/>
  <g clip-path="url(#seal-disc)">
    <circle cx="-5" cy="7.5" r="4.2" fill="#FFC24D"/>
    <path d="M-12 9 C-5 3 4 2.5 12 6 V12 H-12 Z" fill="#8FD34F"/>
    <path d="M-12 9 C-5 3 4 2.5 12 6" fill="none" stroke="#C8F08A" stroke-width=".5"/>
  </g>
  <text text-anchor="middle" font-family="'EB Garamond', Georgia, serif" font-weight="700" fill="#fff" stroke="#1F5E17" stroke-width=".25" paint-order="stroke">
    <tspan x="0" y="${rest.length ? 0.5 : 2}" font-size="${rest.length ? 9 : 6}">${esc(big)}</tspan>
    ${rest.length ? `<tspan x="0" y="4.6" font-size="3.6" letter-spacing=".4">${esc(rest.join(' '))}</tspan>` : ''}
  </text>
</svg>`;
}
