// Writes public/template-code/<id>.json: the complete source of each template,
// for the code viewer at /templates/code/<id>. A template's files are
// everything in src/app/kit/templates/<id>/ plus every kit file they import,
// followed transitively, plus the design tokens (kit-theme.scss) and a SETUP.md
// with the install steps and the routes to add. Runs before `ng serve` and
// `ng build` (the "prestart" and "prebuild" scripts); the output is not committed.
import { readFileSync, readdirSync, statSync, writeFileSync, mkdirSync, rmSync, existsSync } from 'node:fs';
import { dirname, join, relative, resolve, sep, extname } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const kit = join(root, 'src/app/kit');
const out = join(root, 'public/template-code');
const posix = p => p.split(sep).join('/');

const list = readFileSync(join(kit, 'templates.list.ts'), 'utf8');
const templates = [...list.matchAll(/id: '([^']+)', title: '([^']+)'/g)].map(m => ({ id: m[1], title: m[2] }));
if (!templates.length) throw new Error('template-code: no templates found in templates.list.ts');

const walk = dir => readdirSync(dir).flatMap(f => {
  const p = join(dir, f);
  return statSync(p).isDirectory() ? walk(p) : [p];
});

/** A relative import, resolved to a file inside the kit (or null). */
function resolveImport(from, spec) {
  if (!spec.startsWith('.')) return null;
  const base = resolve(dirname(from), spec);
  for (const p of [base, base + '.ts', join(base, 'index.ts')]) {
    if (existsSync(p) && statSync(p).isFile()) return p.startsWith(kit) ? p : null;
  }
  return null;
}

function dependencies(file) {
  const src = readFileSync(file, 'utf8');
  const specs = [
    ...src.matchAll(/(?:from|import)\s*\(?\s*'([^']+)'/g),
    ...src.matchAll(/(?:templateUrl|styleUrl)\s*:\s*'([^']+)'/g),
    ...src.matchAll(/styleUrls\s*:\s*\[([^\]]*)\]/g),
  ].flatMap(m => m[1].includes("'") ? [...m[1].matchAll(/'([^']+)'/g)].map(x => x[1]) : [m[1]]);
  return specs.map(s => resolveImport(file, s)).filter(Boolean);
}

/** The route objects for a template, cut out of app.routes.ts by brace matching. */
function routeSnippet(id) {
  const src = readFileSync(join(root, 'src/app/app.routes.ts'), 'utf8');
  const at = src.indexOf(`path: 'templates/${id}'`);
  if (at === -1) return '';
  let start = src.lastIndexOf('{', at), depth = 0, end = start;
  for (; end < src.length; end++) {
    if (src[end] === '{') depth++;
    else if (src[end] === '}' && --depth === 0) break;
  }
  return src.slice(start, end + 1)
    .replace(/^ {2}/gm, '')
    .replace(/'\.\/kit\//g, "'./kit/")
    .replace(/\n\s*data: \{.*\},/, '');
}

const lang = f => ({ '.ts': 'typescript', '.html': 'html', '.scss': 'scss', '.css': 'css', '.json': 'json', '.md': 'markdown' })[extname(f)] ?? 'text';

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

const pkg = JSON.parse(readFileSync(join(root, 'projects/ngx-motion/package.json'), 'utf8'));
let total = 0;

for (const t of templates) {
  const dir = join(kit, 'templates', t.id);
  if (!existsSync(dir)) throw new Error(`template-code: ${posix(relative(root, dir))} not found`);
  const seen = new Set();
  const queue = [...walk(dir), join(kit, 'shared/kit-theme.scss')];
  while (queue.length) {
    const f = queue.shift();
    if (seen.has(f)) continue;
    seen.add(f);
    if (f.endsWith('.ts')) queue.push(...dependencies(f));
  }

  const files = [...seen].sort((a, b) => {
    // The template's own folder first, then the shared pieces
    const own = f => f.startsWith(dir) ? 0 : 1;
    return own(a) - own(b) || a.localeCompare(b);
  }).map(f => ({ path: posix(relative(root, f)), lang: lang(f), code: readFileSync(f, 'utf8') }));

  const routes = routeSnippet(t.id);
  const usesCurtain = routes.includes('studioCurtain');
  const setup = `# ${t.title} template

Complete source for the ${t.title} template, built with [ngx-motion](https://www.npmjs.com/package/${pkg.name}).
Every file keeps its path from the repo, so copy \`src/app/kit\` into your Angular app as is.

## 1. Install

\`\`\`bash
npm install ${pkg.name} motion
\`\`\`

Angular ${pkg.peerDependencies['@angular/core'].match(/\d+/)[0]} or later. The components are signal-based and OnPush, so they run in zoneless apps
(\`provideZonelessChangeDetection()\`, no zone.js) as well as zone-based ones.

## 2. Add the design tokens

In \`angular.json\`, add the tokens to your global styles:

\`\`\`json
"styles": ["src/styles.scss", "src/app/kit/shared/kit-theme.scss"]
\`\`\`

## 3. Add the route${routes.includes('children') ? 's' : ''}

In \`src/app/app.routes.ts\`${usesCurtain ? ", with `import { studioCurtain } from './kit/templates/studio/studio-transition';`" : ''}:

\`\`\`ts
${routes}
\`\`\`

## Files

${files.map(f => `- \`${f.path}\``).join('\n')}
`;

  files.unshift({ path: 'SETUP.md', lang: 'markdown', code: setup });
  writeFileSync(join(out, `${t.id}.json`), JSON.stringify({ id: t.id, title: t.title, files }));
  total += files.length;
}

console.log(`template-code: ${templates.length} templates, ${total} files → ${posix(relative(root, out))}`);
