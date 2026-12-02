// Static file server for the built Astro site.
// Runs from dist/server/entry.mjs; the site's files sit in the directory
// above it. The port comes from the service declaration, never from
// process.env.
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import service from '../service.mjs';

const root = fileURLToPath(new URL('..', import.meta.url)).replace(/[/\\]+$/, '');

const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.avif': 'image/avif',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.otf': 'font/otf',
  '.wasm': 'application/wasm',
  '.map': 'application/json',
  '.webmanifest': 'application/manifest+json',
  '.pf_fragment': 'application/json',
  '.pf_meta': 'application/json',
  '.pf_index': 'application/octet-stream',
};

function notFound(res) {
  return readFile(join(root, '404.html'))
    .then(
      (body) => {
        res.writeHead(404, { 'Content-Type': mimeTypes['.html'] });
        res.end(body);
      },
      () => {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Not found');
      },
    );
}

async function serveFile(res, filePath) {
  const body = await readFile(filePath);
  const type = mimeTypes[extname(filePath).toLowerCase()] ?? 'application/octet-stream';
  const immutable = filePath.startsWith(join(root, '_astro') + sep);
  res.writeHead(200, {
    'Content-Type': type,
    'Cache-Control': immutable
      ? 'public, max-age=31536000, immutable'
      : 'public, max-age=0, must-revalidate',
  });
  res.end(body);
}

async function handle(req, res) {
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(req.url ?? '/', 'http://localhost').pathname);
  } catch {
    res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Bad request');
    return;
  }
  if (pathname.includes('\0')) {
    res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Bad request');
    return;
  }

  const filePath = resolve(root, '.' + pathname);
  if (filePath !== root && !filePath.startsWith(root + sep)) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Forbidden');
    return;
  }

  try {
    const stats = await stat(filePath);
    if (stats.isDirectory()) {
      // Astro's default "directory" build format: /blog/ -> /blog/index.html
      const index = join(filePath, 'index.html');
      await stat(index);
      await serveFile(res, index);
      return;
    }
    await serveFile(res, filePath);
    return;
  } catch (error) {
    if (error?.code !== 'ENOENT') throw error;
  }

  // /blog/tags/x (no trailing slash) or an extensionless path: try the
  // directory, then a sibling .html file, before falling back to 404.
  try {
    const index = join(filePath, 'index.html');
    await stat(index);
    await serveFile(res, index);
    return;
  } catch (error) {
    if (error?.code !== 'ENOENT') throw error;
  }
  try {
    const asHtml = filePath + '.html';
    await stat(asHtml);
    await serveFile(res, asHtml);
    return;
  } catch (error) {
    if (error?.code !== 'ENOENT') throw error;
  }
  await notFound(res);
}

const server = createServer((req, res) => {
  handle(req, res).catch(() => {
    if (!res.headersSent) {
      res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    }
    res.end('Internal server error');
  });
});

server.listen(service.port(), '0.0.0.0');
