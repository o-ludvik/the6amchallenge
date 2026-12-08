// Deterministic guilloche frame for an A4 landscape diploma, in mm units (viewBox 297 × 210).

const NAVY = '#0A246A';
const GOLD = '#C9A227';
const f = (n: number) => n.toFixed(2);

function curve(
  fn: (t: number) => [number, number],
  from: number,
  to: number,
  steps: number,
): string {
  let d = '';
  for (let i = 0; i <= steps; i++) {
    const [x, y] = fn(from + ((to - from) * i) / steps);
    d += `${i ? 'L' : 'M'}${f(x)} ${f(y)}`;
  }
  return d;
}

const TILE = 8; // wave period along the band
const BAND = 7; // band thickness

/** Interlaced sine waves, phase-shifted; `vertical` swaps axes for the side bands. */
function wavePaths(vertical: boolean): string {
  const waves: { amp: number; k: number; phase: number; color: string; w: number }[] = [
    ...[0, 1, 2, 3].map((j) => ({
      amp: 2.9,
      k: 1,
      phase: (j * Math.PI) / 2,
      color: j % 2 ? GOLD : NAVY,
      w: 0.3,
    })),
    ...[0, 1].map((j) => ({ amp: 1.3, k: 2, phase: j * Math.PI, color: GOLD, w: 0.25 })),
  ];
  return waves
    .map(({ amp, k, phase, color, w }) => {
      const d = curve(
        (x) => {
          const y = BAND / 2 + amp * Math.sin((2 * Math.PI * k * x) / TILE + phase);
          return vertical ? [y, x] : [x, y];
        },
        0,
        TILE,
        48,
      );
      return `<path d="${d}" stroke="${color}" stroke-width="${w}"/>`;
    })
    .join('');
}

/** Hypotrochoid rosette centred on 0,0 with the given outer radius. */
function rosette(radius: number): string {
  const R = 5,
    r = 3,
    dd = 2.8;
  const s = radius / (R - r + dd);
  return curve(
    (t) => [
      s * ((R - r) * Math.cos(t) + dd * Math.cos(((R - r) / r) * t)),
      s * ((R - r) * Math.sin(t) - dd * Math.sin(((R - r) / r) * t)),
    ],
    0,
    6 * Math.PI,
    480,
  );
}

const FLOURISH =
  'M0 0 C12 0 18 4 18 12 C18 17 13 19 10.5 16 C8.5 13.5 10.5 11 12.5 12.2 ' +
  'M0 0 C0 12 4 18 12 18 C17 18 19 13 16 10.5 C13.5 8.5 11 10.5 12.2 12.5 ' +
  'M0 0 Q8 3 9 9 Q3 8 0 0 Z';

function watermark(): string {
  return `<g opacity=".05" fill="${NAVY}" transform="translate(148.5 108)">
    <clipPath id="gq-wm"><circle r="52"/></clipPath>
    <circle r="56" fill="none" stroke="${NAVY}" stroke-width="2"/>
    <g clip-path="url(#gq-wm)">
      <circle cx="-16" cy="14" r="20"/>
      <path d="M-60 24 C-30 -2 20 -6 60 14 V60 H-60 Z"/>
    </g>
  </g>`;
}

export function guillocheFrame(): string {
  const W = 297,
    H = 210;
  const o = 7.25; // band outer edge
  const corners: [number, number][] = [
    [o + BAND / 2, o + BAND / 2],
    [W - o - BAND / 2, o + BAND / 2],
    [o + BAND / 2, H - o - BAND / 2],
    [W - o - BAND / 2, H - o - BAND / 2],
  ];
  const flourishAt = (x: number, y: number, sx: number, sy: number) =>
    `<g transform="translate(${x} ${y}) scale(${sx} ${sy})"><path d="${FLOURISH}"/></g>`;
  const fi = 17.5;

  return `<svg class="diploma__frame" viewBox="0 0 ${W} ${H}" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <pattern id="gq-h" width="${TILE}" height="${BAND}" patternUnits="userSpaceOnUse"><g fill="none">${wavePaths(false)}</g></pattern>
    <pattern id="gq-v" width="${BAND}" height="${TILE}" patternUnits="userSpaceOnUse"><g fill="none">${wavePaths(true)}</g></pattern>
    <path id="gq-ros" d="${rosette(3.1)}" fill="none" stroke="${NAVY}" stroke-width=".22"/>
  </defs>
  ${watermark()}
  <rect x="6" y="6" width="${W - 12}" height="${H - 12}" fill="none" stroke="${NAVY}" stroke-width="2.5"/>
  <g stroke="${NAVY}" stroke-width=".2">
    <g transform="translate(${o} ${o})"><rect width="${W - 2 * o}" height="${BAND}" fill="url(#gq-h)"/></g>
    <g transform="translate(${o} ${H - o - BAND})"><rect width="${W - 2 * o}" height="${BAND}" fill="url(#gq-h)"/></g>
    <g transform="translate(${o} ${o + BAND})"><rect width="${BAND}" height="${H - 2 * (o + BAND)}" fill="url(#gq-v)"/></g>
    <g transform="translate(${W - o - BAND} ${o + BAND})"><rect width="${BAND}" height="${H - 2 * (o + BAND)}" fill="url(#gq-v)"/></g>
  </g>
  ${corners
    .map(
      ([x, y]) =>
        `<g transform="translate(${f(x)} ${f(y)})"><circle r="3.5" fill="#FFFDF6" stroke="${GOLD}" stroke-width=".3"/><use href="#gq-ros"/></g>`,
    )
    .join('')}
  <rect x="15.2" y="15.2" width="${W - 30.4}" height="${H - 30.4}" fill="none" stroke="${GOLD}" stroke-width=".6"/>
  <g fill="none" stroke="${NAVY}" stroke-width=".4" stroke-linecap="round">
    ${flourishAt(fi, fi, 1, 1)}${flourishAt(W - fi, fi, -1, 1)}${flourishAt(fi, H - fi, 1, -1)}${flourishAt(W - fi, H - fi, -1, -1)}
  </g>
</svg>`;
}
