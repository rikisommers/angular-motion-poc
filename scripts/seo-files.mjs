// Writes sitemap.xml, robots.txt and llms.txt into the built site, from the
// pre-rendered pages themselves (their paths, titles, descriptions and robots
// tags), so new routes are picked up without editing anything here.
// The site and repo URLs come from SITE_URL / REPO_URL in src/app/seo.strategy.ts.
// Runs after `npm run build` (the "postbuild" script).
import { readFileSync, readdirSync, statSync, writeFileSync, existsSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const out = join(root, 'dist/angular-motion-poc/browser');
if (!existsSync(out)) {
  console.error(`seo-files: ${out} not found; run the app build first`);
  process.exit(1);
}

const seo = readFileSync(join(root, 'src/app/seo.strategy.ts'), 'utf8');
const constant = name => {
  const m = seo.match(new RegExp(`export const ${name} = '([^']+)'`));
  if (!m) throw new Error(`seo-files: ${name} not found in seo.strategy.ts`);
  return m[1].replace(/\/$/, '');
};
const SITE = constant('SITE_URL');
const REPO = constant('REPO_URL');

// Route order as written in app.routes.ts, so lists follow the site's own order
const routesSrc = readFileSync(join(root, 'src/app/app.routes.ts'), 'utf8');
const order = [...routesSrc.matchAll(/path: '([^']*)'/g)].map(m => '/' + m[1]);
/** Position of the most specific route that matches the path. */
const rank = path => {
  let best = order.length, len = -1;
  order.forEach((p, i) => {
    if (p !== '/' && (path === p || path.startsWith(p + '/')) && p.length > len) { best = i; len = p.length; }
  });
  return path === '/' ? -1 : best;
};

const decode = s => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const escapeXml = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Every pre-rendered page: path, title (without the site suffix) and description. */
function pages(dir, list = []) {
  for (const name of readdirSync(dir)) {
    const file = join(dir, name);
    if (statSync(file).isDirectory()) pages(file, list);
    else if (name === 'index.html') {
      const html = readFileSync(file, 'utf8');
      // Skip noindex pages and the redirect stubs pre-rendering writes for redirectTo routes
      if (/<meta name="robots" content="noindex/.test(html) || /http-equiv="refresh"/i.test(html)) continue;
      const rel = relative(out, dir).split(sep).join('/');
      const title = decode(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? '').replace(/ · ngx-motion for Angular$/, '');
      const description = decode(html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '');
      list.push({ path: rel ? '/' + rel : '/', title, description });
    }
  }
  return list;
}

const all = pages(out).sort((a, b) => rank(a.path) - rank(b.path) || a.path.localeCompare(b.path));
const url = p => SITE + (p === '/' ? '/' : p);

writeFileSync(join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${all.map(p => `  <url><loc>${escapeXml(url(p.path))}</loc></url>`).join('\n')}
</urlset>
`);

writeFileSync(join(out, 'robots.txt'), `User-agent: *
Allow: /

Sitemap: ${SITE}/sitemap.xml
`);

const line = p => `- [${p.title}](${url(p.path)}): ${p.description}`;
/** One entry per title: sub-pages of one example (overview, activity, …) share it. */
const unique = list => list.filter((p, i) => list.findIndex(q => q.title === p.title) === i);
const examples = unique(all.filter(p => p.path.startsWith('/examples/')));
// Templates: the gallery and each template's front page, not every sub-page
const templates = all.filter(p => p.path === '/templates' || /^\/templates\/[^/]+$/.test(p.path));

writeFileSync(join(out, 'llms.txt'), `# ngx-motion

> ngx-motion (npm: @hilux/ngx-motion) is an Angular animation library with a Framer Motion-style declarative API. Add the \`motionone\` directive to any element and set \`[initial]\`, \`[animate]\` and \`[exit]\` states as plain objects. It supports spring physics, hover/tap/focus gestures (\`whileHover\`, \`whileTap\`, \`whileFocus\`), staggered children (\`staggerChildren\`), scroll-triggered animation (\`runInView\`, \`whileInView\`), exit animations (\`*motionIf\`, \`*motionPresence\`), variants and timelines. It also has scroll-linked values (\`motionScroll\`), pointer effects (\`motionMagnetic\`, \`motionTilt\`, \`motionFollowPointer\`), drag (\`motionDrag\`), pan and swipe (\`motionPan\`), drag-to-reorder lists (\`motionReorderGroup\`, \`motionReorderItem\`) and layout animations (\`motionLayout\`, \`motionLayoutId\`). Built on Motion (motion.dev). Requires Angular 22+ and motion 12–14; use @hilux/ngx-motion@1 for Angular 19.

Install: \`npm install @hilux/ngx-motion motion\`, then add \`MotionOneDirective\` to a standalone component's \`imports\`.

\`\`\`html
<div motionone
  [initial]="{ opacity: 0, y: 40 }"
  [animate]="{ opacity: 1, y: 0 }"
  [whileHover]="{ scale: 1.05 }"
  [transition]="{ type: 'spring', stiffness: 300, damping: 20 }">
  Hello
</div>
\`\`\`

## Docs

- [Documentation](${SITE}/docs): installation, inputs, transitions, variants, stagger, timelines, exit animations, scroll, pointer, drag, pan, reorder and layout animations, and when plain CSS is enough
- [README](${REPO}/blob/main/README.md): full API reference, FAQ, Framer Motion comparison, CSS comparison and upgrade notes
- [npm package](https://www.npmjs.com/package/@hilux/ngx-motion)

## Examples

${examples.map(line).join('\n')}

## Templates

${templates.map(line).join('\n')}

## Optional

- [Source code](${REPO})
- [Motion documentation](https://motion.dev/)
`);

console.log(`seo-files: ${all.length} pages in sitemap.xml, ${examples.length} examples and ${templates.length} templates in llms.txt (${SITE})`);
