// Serves the pre-rendered demo (dist/angular-motion-poc/browser) under its
// base href, /angular-motion-poc/, for the Playwright checks. Pages are the
// pre-rendered index.html files; unknown paths fall back to the client app.
import { createServer } from 'node:http';
import { createReadStream, existsSync, statSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';

const root = new URL('../dist/angular-motion-poc/browser/', import.meta.url).pathname;
const base = '/angular-motion-poc';
const port = Number(process.env.PORT ?? 4300);
const types = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css',
  '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.webp': 'image/webp', '.avif': 'image/avif', '.gif': 'image/gif', '.ico': 'image/x-icon', '.woff2': 'font/woff2',
  '.woff': 'font/woff', '.txt': 'text/plain', '.xml': 'application/xml', '.mp4': 'video/mp4', '.webm': 'video/webm',
};

if (!existsSync(root)) {
  console.error(`serve: ${root} not found; run "npm run build" first`);
  process.exit(1);
}

const file = path => {
  const full = normalize(join(root, path));
  if (!full.startsWith(root)) return null;
  if (existsSync(full) && statSync(full).isFile()) return full;
  const index = join(full, 'index.html');
  return existsSync(index) ? index : null;
};

createServer((req, res) => {
  const url = decodeURIComponent((req.url ?? '/').split(/[?#]/)[0]);
  if (url === '/' || url === base) {
    res.writeHead(302, { location: `${base}/` });
    return res.end();
  }
  if (!url.startsWith(`${base}/`)) {
    res.writeHead(404);
    return res.end('not found');
  }
  const path = url.slice(base.length);
  const found = file(path) ?? (extname(path) ? null : file('/index.csr.html') ?? file('/index.html'));
  if (!found) {
    res.writeHead(404);
    return res.end('not found');
  }
  res.writeHead(200, { 'content-type': types[extname(found)] ?? 'application/octet-stream' });
  createReadStream(found).pipe(res);
}).listen(port, () => console.log(`serving ${root} at http://localhost:${port}${base}/`));
