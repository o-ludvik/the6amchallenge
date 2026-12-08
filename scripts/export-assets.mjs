// SVG → PNG: cursors, favicons, og-image. Run with `npm run assets`, commit the output.
import sharp from 'sharp';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const pub = (p) => fileURLToPath(new URL(`../public/${p}`, import.meta.url));

for (const name of ['arrow', 'hand', 'ibeam']) {
  await sharp(pub(`cursors/${name}.svg`))
    .resize(32, 32)
    .png()
    .toFile(pub(`cursors/${name}.png`));
}

const favicon = await readFile(pub('favicon.svg'));
await sharp(favicon, { density: 300 }).resize(32, 32).png().toFile(pub('favicon-32.png'));
await sharp(favicon, { density: 600 })
  .resize(180, 180)
  .flatten({ background: '#3a93ff' })
  .png()
  .toFile(pub('apple-touch-icon.png'));

// OG image: banner + outrun chrome title (same look as the page hero).
const W = 1200,
  H = 630;
const banner = (
  await readFile(new URL('../src/components/bannerArt.svg', import.meta.url), 'utf8')
).replace('<svg ', `<svg width="${W}" height="${H}" `);
const title = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <linearGradient id="chrome" x1="0" y1="290" x2="0" y2="390" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="#fff"/><stop offset=".3" stop-color="#bfe6ff"/>
      <stop offset=".49" stop-color="#4aa8ff"/><stop offset=".5" stop-color="#1a0b3d"/>
      <stop offset=".53" stop-color="#ff5fb8"/><stop offset=".8" stop-color="#ffd0ec"/><stop offset="1" stop-color="#fff"/>
    </linearGradient>
    <filter id="glow" x="-10%" y="-30%" width="120%" height="160%">
      <feGaussianBlur in="SourceAlpha" stdDeviation="8"/><feFlood flood-color="#ff2a6d"/>
      <feComposite operator="in" in2="SourceAlpha"/><feGaussianBlur stdDeviation="6" result="g"/>
      <feMerge><feMergeNode in="g"/><feMergeNode in="g"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
  </defs>
  <g font-family="Libre Franklin, Arial, sans-serif" font-style="italic" font-weight="800" filter="url(#glow)">
    <text x="190" y="270" font-size="60" fill="#fff" stroke="#ff2a6d" stroke-width="2" transform="rotate(-6 190 270)">The</text>
    <text x="170" y="380" font-size="128" letter-spacing="-2" fill="url(#chrome)" stroke="#1a0533" stroke-width="3">6am Challenge</text>
  </g></svg>`;
await sharp(Buffer.from(banner))
  .resize(W, H)
  .composite([{ input: Buffer.from(title) }])
  .png()
  .toFile(pub('og-image.png'));

console.log('assets exported');
