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

// OG image: banner + hero title with the same "difference" blend as the page.
const W = 1200,
  H = 630;
const banner = (
  await readFile(new URL('../src/components/bannerArt.svg', import.meta.url), 'utf8')
).replace('<svg ', `<svg width="${W}" height="${H}" `);
const title = (fill, stroke) => `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <g font-family="Libre Franklin, Arial, sans-serif" font-style="italic" font-weight="800" fill="${fill}" stroke="${stroke}" stroke-width="${stroke === 'none' ? 0 : 4}">
    <text x="180" y="270" font-size="56">The</text>
    <text x="170" y="380" font-size="128" letter-spacing="-2">6am Challenge</text>
  </g></svg>`;
await sharp(Buffer.from(banner))
  .resize(W, H)
  .composite([
    { input: Buffer.from(title('#fff', 'none')), blend: 'difference' },
    { input: Buffer.from(title('none', '#000')) },
  ])
  .png()
  .toFile(pub('og-image.png'));

console.log('assets exported');
