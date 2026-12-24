import path from 'node:path';
import sharp from 'sharp';
import { BASE_URL } from './url';

/** Real pixel size of a file under `public/`, read at build time so pages never hard-code it. */
export async function imageSize(src: string): Promise<{ width: number; height: number }> {
  const { width, height } = await sharp(path.join(process.cwd(), 'public', src)).metadata();
  return { width: width!, height: height! };
}

/** Card-sized variants written by `scripts/optimize-images.mjs` (400px and 800px wide). */
export function cardImage(src: string) {
  const variant = (width: number) => `${BASE_URL}${src.replace(/\.\w+$/, `-${width}.webp`)}`;
  return { src: variant(400), srcset: `${variant(400)} 400w, ${variant(800)} 800w` };
}
