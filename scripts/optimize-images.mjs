// Regenerates the responsive image variants committed under public/images.
// Run after replacing a source image: bun run images
//
// Every entry lists the widths the layout really uses (1x and 2x), so the browser never decodes
// a 1919px screenshot to paint a 360px card. Existing full-size files stay as fallbacks.
import { existsSync, statSync } from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const root = path.resolve('public/images');

/** [source, output widths, quality] */
const jobs = [
  ['flora/hero-banner.webp', [640, 960, 1376], 72],
  ['flora/floral-corner.webp', [400, 720], 62],
  ['flora/floral-left.webp', [272, 480], 62],
  ['flora/floral-bloom.webp', [112, 224], 62],
  ['projects/nm/numeric-methods-main.webp', [400, 800], 80],
  ['projects/three-buta/three-buta-bush.webp', [400, 800], 82],
  ['projects/forest/forest-scene.webp', [400, 800], 78],
  ['projects/yolnoma-app/yolnoma-brand.webp', [400, 800], 78],
  ['projects/agents-md/agents-md-readme.webp', [400, 800], 80],
  ['projects/izgara/izgara-admin-dashboard.webp', [400, 800], 80],
];

let before = 0;
let after = 0;
for (const [file, widths, quality] of jobs) {
  const source = path.join(root, file);
  if (!existsSync(source)) throw new Error(`Missing source image: ${file}`);
  before += statSync(source).size;
  for (const width of widths) {
    const target = source.replace(/\.\w+$/, `-${width}.webp`);
    await sharp(source).resize({ width, withoutEnlargement: true }).webp({ quality, effort: 6, smartSubsample: true }).toFile(target);
    const { size } = statSync(target);
    after += size;
    console.log(`${path.relative(root, target)}  ${(size / 1024).toFixed(1)} KB`);
  }
}
console.log(`Sources ${(before / 1024).toFixed(0)} KB, all variants ${(after / 1024).toFixed(0)} KB`);
