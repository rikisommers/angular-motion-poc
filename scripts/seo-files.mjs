// Writes sitemap.xml, robots.txt, llms.txt, llms-full.txt, ai/SKILL.md and 404.html
// into the built site. sitemap and llms.txt come from
// the pre-rendered pages themselves (their paths, titles, descriptions and robots
// tags), so new routes are picked up without editing anything here. llms-full.txt
// is the library README without its contributor sections; ai/SKILL.md is the
// AI-assistant guide shipped in the npm package (projects/ngx-motion/ai).
// The site and repo URLs come from SITE_URL / REPO_URL in src/app/seo.strategy.ts.
// Runs after `npm run build` (the "postbuild" script).
import { readFileSync, readdirSync, statSync, writeFileSync, existsSync, mkdirSync, copyFileSync } from 'node:fs';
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

> ngx-motion (npm: @hilux/ngx-motion) is an Angular animation library with a Framer Motion-style declarative API. Add the \`motionone\` directive to any element and set \`[initial]\`, \`[animate]\` and \`[exit]\` states as plain objects. It supports spring physics, hover/tap/focus/drag gestures (\`whileHover\`, \`whileTap\`, \`whileFocus\`, \`whileDrag\`), variants that pass down to children, staggered children (\`staggerChildren\`), scroll-triggered animation (\`runInView\`, \`whileInView\`), exit animations (\`*motionIf\`, \`*motionPresence\`) and content swaps with presence modes (\`*motionKey\` with \`wait\`, \`sync\` or \`popLayout\`). It also has layout and shared-element animations (\`motionLayout\`, \`motionLayoutId\`), drag with constraints, snap points and handles (\`motionDrag\`, \`motionDragHandle\`), pan and swipe (\`motionPan\`), drag-to-reorder lists (\`motionReorderGroup\`, \`motionReorderItem\`), scroll-linked values (\`motionScroll\`), pointer effects (\`motionMagnetic\`, \`motionTilt\`, \`motionFollowPointer\`), signals that animate (\`motionSignal\`, \`springSignal\`, \`mapSignal\`, bound with \`[motionStyle]\`), SVG line drawing (\`pathLength\`) and \`injectAnimate()\` for animations from code. Reduced motion is handled, and it is SSR-safe. Built on Motion (motion.dev). Requires Angular 21 or 22 and motion 12–15; use @hilux/ngx-motion@1 for Angular 19.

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

- [Full reference (markdown)](${SITE}/llms-full.txt): the complete API in one file: every directive, input, output and function, with examples, the Framer Motion mapping and the FAQ
- [Guide for AI coding assistants](${SITE}/ai/SKILL.md): imports, patterns and rules for writing ngx-motion code; also shipped in the package at node_modules/@hilux/ngx-motion/ai/SKILL.md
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

// llms-full.txt: the library README, minus what only contributors need
const DROP = ['Changelog', 'Upgrading from 1.x', 'Development Setup', 'Project Structure', 'Contributing'];
const readme = readFileSync(join(root, 'projects/ngx-motion/README.md'), 'utf8');
const sections = readme.split(/^(?=## )/m).filter(part => !DROP.some(d => part.startsWith(`## ${d}\n`)));
const full = sections.join('')
  // Relative links point into the repo
  .replace(/\]\((?!https?:|#|mailto:)([^)]+)\)/g, `](${REPO}/blob/main/$1)`);
writeFileSync(join(out, 'llms-full.txt'), full.trimEnd() + '\n');

mkdirSync(join(out, 'ai'), { recursive: true });
copyFileSync(join(root, 'projects/ngx-motion/ai/SKILL.md'), join(out, 'ai/SKILL.md'));

// Unknown URLs get the client-side app, which shows its own not-found page (the
// host serves 404.html with a 404 status)
copyFileSync(join(out, 'index.csr.html'), join(out, '404.html'));

console.log(`seo-files: ${all.length} pages in sitemap.xml, ${examples.length} examples and ${templates.length} templates in llms.txt, llms-full.txt ${Math.round(full.length / 1024)} KB, ai/SKILL.md (${SITE})`);
