import { existsSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

/**
 * Build-time clean-up for Markdown posts, so authors can keep writing plain Markdown:
 *  - images get width/height (no layout shift), lazy loading and async decoding
 *  - tables are wrapped in a scroll container, so wide ones never push the page sideways on phones
 *  - task list checkboxes get a label for screen readers
 *  - internal page links get the trailing slash GitHub Pages would otherwise redirect to
 */
const PUBLIC_DIR = path.resolve('public');
const sizes = new Map();

async function imageSize(src) {
  if (!src?.startsWith('/')) return null;
  if (sizes.has(src)) return sizes.get(src);
  const file = path.join(PUBLIC_DIR, decodeURIComponent(src.split(/[?#]/)[0]));
  let size = null;
  if (existsSync(file) && statSync(file).isFile()) {
    if (file.endsWith('.svg')) {
      const tag = /<svg[^>]*>/.exec(readFileSync(file, 'utf8'))?.[0] ?? '';
      const box = /viewBox="[\d.-]+[ ,]+[\d.-]+[ ,]+([\d.]+)[ ,]+([\d.]+)"/.exec(tag);
      if (box) size = { width: Math.round(+box[1]), height: Math.round(+box[2]) };
    } else {
      const meta = await sharp(file).metadata();
      size = { width: meta.width, height: meta.pageHeight ?? meta.height };
    }
  }
  sizes.set(src, size);
  return size;
}

function withSlash(href) {
  const match = /^(\/[^?#]*)([?#].*)?$/.exec(href ?? '');
  if (!match || match[1].endsWith('/') || path.extname(match[1])) return href;
  return `${match[1]}/${match[2] ?? ''}`;
}

/** Raw HTML inside Markdown is still a string at this stage. */
async function fixRaw(html) {
  let out = html.replace(/(<a\s[^>]*href=")(\/[^"]*)(")/g, (_, a, href, z) => a + withSlash(href) + z);
  for (const tag of html.match(/<img\s[^>]*>/g) ?? []) {
    const size = await imageSize(/\ssrc="([^"]+)"/.exec(tag)?.[1]);
    let extra = '';
    if (size && !/\swidth=/.test(tag)) extra += ` width="${size.width}" height="${size.height}"`;
    if (!/\sloading=/.test(tag)) extra += ' loading="lazy"';
    if (!/\sdecoding=/.test(tag)) extra += ' decoding="async"';
    if (extra) out = out.replace(tag, tag.replace(/<img/, `<img${extra}`));
  }
  return out;
}

export default function rehypeContent() {
  return async (tree) => {
    const walk = async (node) => {
      if (!node.children) return;
      for (let i = 0; i < node.children.length; i++) {
        const child = node.children[i];
        if (child.type === 'raw') {
          child.value = await fixRaw(child.value);
        } else if (child.tagName === 'img') {
          const size = await imageSize(child.properties.src);
          child.properties = { ...size, loading: 'lazy', decoding: 'async', ...child.properties };
        } else if (child.tagName === 'a') {
          child.properties.href = withSlash(child.properties.href);
        } else if (child.tagName === 'input') {
          // Only GitHub-style task lists produce inputs here: read-only checkboxes.
          child.properties.ariaLabel = child.properties.checked ? 'Done' : 'Not done';
        } else if (child.tagName === 'table') {
          node.children[i] = {
            type: 'element',
            tagName: 'div',
            // Focusable so keyboard users can scroll it.
            properties: { className: ['table-scroll'], tabIndex: 0, role: 'region', ariaLabel: 'Table' },
            children: [child],
          };
        }
        await walk(child);
      }
    };
    await walk(tree);
  };
}
