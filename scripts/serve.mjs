/* Serves dist with the headers from vercel.json, so tests run under the real security policy. */
import { createServer } from 'node:http';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import { brotliCompressSync, constants } from 'node:zlib';
const root = join(import.meta.dirname, '../dist'), port = Number(process.argv[2] ?? 4173);
const { headers } = JSON.parse(readFileSync(join(import.meta.dirname, '../vercel.json'), 'utf8'));
const type = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2', '.txt': 'text/plain' };
const cache = new Map();
createServer((q, r) => {
  const path = normalize(decodeURIComponent(new URL(q.url, 'http://x').pathname)); const f = join(root, path === '/' ? 'index.html' : path);
  if (!f.startsWith(root) || !existsSync(f) || statSync(f).isDirectory()) { r.writeHead(404).end('Not found'); return; }
  // Local test servers have no HTTPS, so the upgrade rule is left out here.
  for (const h of headers) if (new RegExp(`^${h.source}$`).test(path)) for (const { key, value } of h.headers) r.setHeader(key, value.replace('; upgrade-insecure-requests', ''));
  const ext = extname(f); r.setHeader('Content-Type', type[ext] ?? 'application/octet-stream');
  let body = readFileSync(f);
  if (!['.png', '.woff2'].includes(ext) && /\bbr\b/.test(q.headers['accept-encoding'] ?? '')) { const k = f + statSync(f).mtimeMs; if (!cache.has(k)) cache.set(k, brotliCompressSync(body, { params: { [constants.BROTLI_PARAM_QUALITY]: 6 } })); body = cache.get(k); r.setHeader('Content-Encoding', 'br'); }
  r.end(body);
}).listen(port, () => console.log(`http://localhost:${port}`));
