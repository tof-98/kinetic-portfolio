/**
 * Generates the CV PDFs from their HTML sources:
 *   cv/cv.html         → public/cv.pdf          (English, source of truth)
 *   cv/lebenslauf.html → public/lebenslauf.pdf  (German mirror of cv.html)
 *
 * The HTML is the source of truth — edit it, never the PDF. Headless Chrome
 * does the rendering so no extra dependency is needed; the page uses system
 * fonts only, so the output does not depend on network access.
 *
 * Each CV must stay on one A4 page. Overflow spills onto a second page instead
 * of being clipped, and this script fails when that happens.
 *
 * Run after editing the CV:
 *   npm run build:cv
 *
 * Set CHROME_PATH if Chrome is not in the default macOS location.
 */
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';

const CHROME =
  process.env.CHROME_PATH ??
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

const CVS = [
  { src: '../cv/cv.html', out: '../public/cv.pdf' },
  { src: '../cv/lebenslauf.html', out: '../public/lebenslauf.pdf' },
];

let failed = false;

for (const cv of CVS) {
  const src = fileURLToPath(new URL(cv.src, import.meta.url));
  const out = fileURLToPath(new URL(cv.out, import.meta.url));

  // Chrome logs harmless display/GPU errors on every headless run, so its
  // output is only shown when the render actually fails.
  try {
    execFileSync(
      CHROME,
      [
        '--headless',
        '--disable-gpu',
        '--no-pdf-header-footer',
        `--print-to-pdf=${out}`,
        pathToFileURL(src).href,
      ],
      { stdio: 'pipe' },
    );
  } catch (err) {
    console.error(`${cv.src}: ${err.stderr?.toString() || err.message}`);
    failed = true;
    continue;
  }

  // Counts page objects, not the /Pages tree node.
  const pages =
    readFileSync(out, 'latin1').match(/\/Type\s*\/Page(?!s)/g)?.length ?? 0;
  if (pages !== 1) {
    console.error(`${out} has ${pages} pages — trim ${src} back to one page.`);
    failed = true;
    continue;
  }
  console.log(`Wrote ${out} (1 page)`);
}

if (failed) process.exit(1);
