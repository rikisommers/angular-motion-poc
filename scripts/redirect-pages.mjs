// The site moved from GitHub Pages (rikisommers.github.io/angular-motion-poc) to
// SITE_URL. This writes what GitHub Pages serves now: one page per old URL that
// sends visitors (and search engines) to the same page at the new address, so
// old links, posts and search results keep working.
//
// - Every page in the new sitemap gets a redirect page at its old path, with an
//   instant meta refresh and a canonical link (search engines treat these as
//   moved permanently).
// - 404.html catches any other old path and sends it to the same path on SITE_URL.
// - llms.txt, llms-full.txt and ai/SKILL.md are copied as they are: text files
//   can't redirect, and published READMEs link to them at the old address.
//
// Runs after `npm run build`; writes dist/redirects/ (deployed by publish.yml).
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, rmSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const site = join(root, 'dist/angular-motion-poc/browser');
const out = join(root, 'dist/redirects');
if (!existsSync(join(site, 'sitemap.xml'))) {
  console.error('redirect-pages: sitemap.xml not found; run "npm run build" first');
  process.exit(1);
}

const seo = readFileSync(join(root, 'src/app/seo.strategy.ts'), 'utf8');
const SITE = seo.match(/export const SITE_URL = '([^']+)'/)[1].replace(/\/$/, '');
const OLD_BASE = '/angular-motion-poc';

const escape = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const page = target => `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>ngx-motion has moved to ${escape(SITE.replace(/^https?:\/\//, ''))}</title>
  <link rel="canonical" href="${escape(target)}">
  <meta http-equiv="refresh" content="0; url=${escape(target)}">
  <script>location.replace(${JSON.stringify(target)} + location.search + location.hash)</script>
</head>
<body>
  <p>ngx-motion has moved to <a href="${escape(target)}">${escape(target)}</a>.</p>
</body>
</html>
`;

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

const urls = [...readFileSync(join(site, 'sitemap.xml'), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1].replace(/&amp;/g, '&'));
for (const url of urls) {
  const path = url.slice(SITE.length).replace(/^\//, '');
  const file = join(out, path, 'index.html');
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, page(url));
}

// Any other old path: same path at the new address
writeFileSync(join(out, '404.html'), `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>ngx-motion has moved</title>
  <script>
    var path = location.pathname.replace(new RegExp(${JSON.stringify('^' + OLD_BASE + '(?=/|$)')}), '') || '/';
    location.replace(${JSON.stringify(SITE)} + path + location.search + location.hash);
  </script>
</head>
<body>
  <p>ngx-motion has moved to <a href="${escape(SITE)}">${escape(SITE)}</a>.</p>
</body>
</html>
`);

for (const text of ['llms.txt', 'llms-full.txt', 'ai/SKILL.md']) {
  mkdirSync(dirname(join(out, text)), { recursive: true });
  copyFileSync(join(site, text), join(out, text));
}

// Serve files as they are (no Jekyll processing)
writeFileSync(join(out, '.nojekyll'), '');
console.log(`redirect-pages: ${urls.length} pages redirect to ${SITE}`);
