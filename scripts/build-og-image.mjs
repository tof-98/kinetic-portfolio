/**
 * Generates public/og-image.png — the link-preview card for og:image.
 *
 * Deliberately not a photo: without an og:image the Facebook/Instagram crawler
 * scrapes the page and picks the first large <img> it finds, which is the gym
 * photo from the interests grid. This card takes that slot back.
 *
 * Square and under 600px wide on purpose — Facebook and Instagram render a
 * compact card with a small thumbnail below that threshold instead of a
 * full-width banner. Keep it above 200px: smaller images are discarded and the
 * crawler falls back to scraping the page again.
 *
 * Run after changing the palette or the mark:
 *   node scripts/build-og-image.mjs
 *
 * sharp comes in as a transitive dependency of Astro's image pipeline.
 */
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

// Mirrors src/styles/tokens.css — keep in sync with --bg / --ink / --accent.
const BG = '#0b0b0d';
const INK = '#f3f1ec';
const ACCENT = '#eab600';

const SIZE = 400;
const MARK_HEIGHT = 168; // 42% of the canvas, leaving a generous margin

// Geometry lifted verbatim from public/th-ascendant-favicon.svg so the card and
// the favicon stay the same mark.
const STROKE = 13;

// Bounds of the inked area, not of the viewBox: the mark does not fill its own
// viewBox evenly, so centering on the viewBox leaves it visibly off to the
// right. Caps are butt, so the verticals end exactly on their endpoints and
// only the right edge picks up half a stroke width.
const INK_X1 = 16; // left end of the top bar
const INK_X2 = 112 + STROKE / 2; // outer edge of the right vertical
const INK_Y1 = 10; // top of the verticals
const INK_Y2 = 120; // bottom of the verticals

const scale = MARK_HEIGHT / (INK_Y2 - INK_Y1);
const tx = (SIZE - (INK_X2 - INK_X1) * scale) / 2 - INK_X1 * scale;
const ty = (SIZE - MARK_HEIGHT) / 2 - INK_Y1 * scale;

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${SIZE}" height="${SIZE}" viewBox="0 0 ${SIZE} ${SIZE}">
  <rect width="${SIZE}" height="${SIZE}" fill="${BG}"/>
  <g transform="translate(${tx} ${ty}) scale(${scale})" fill="none" stroke-linecap="butt">
    <g stroke="${INK}" stroke-width="${STROKE}">
      <line x1="56" y1="10" x2="56" y2="120"/>
      <line x1="112" y1="10" x2="112" y2="120"/>
      <line x1="16" y1="20" x2="96" y2="20"/>
    </g>
    <line x1="56" y1="46" x2="112" y2="46" stroke="${ACCENT}" stroke-width="${STROKE}"/>
  </g>
</svg>`;

const out = fileURLToPath(new URL('../public/og-image.png', import.meta.url));
const { width, height, size } = await sharp(Buffer.from(svg))
  .png({ compressionLevel: 9 })
  .toFile(out);

console.log(`og-image.png — ${width}x${height}, ${(size / 1024).toFixed(1)} KB`);
console.log(out);
