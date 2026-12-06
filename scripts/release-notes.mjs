// Prints the release notes for one version, taken from the library README's
// changelog: node scripts/release-notes.mjs 2.7.0
import { readFileSync } from 'node:fs';

const version = (process.argv[2] ?? '').replace(/^v/, '');
const readme = readFileSync(new URL('../projects/ngx-motion/README.md', import.meta.url), 'utf8');
const log = readme.slice(readme.indexOf('## Changelog'), readme.indexOf('\n## ', readme.indexOf('## Changelog') + 1));
const match = log.match(new RegExp(`\\*\\*${version.replace(/\./g, '\\.')}\\*\\*\\n([\\s\\S]*?)(?=\\n\\*\\*\\d|$)`));
if (!match) {
  console.error(`No changelog entry for ${version}`);
  process.exit(1);
}
const base = 'https://github.com/rikisommers/angular-motion-poc/blob/main/projects/ngx-motion/README.md';
const body = match[1].trim().replace(/\]\(#([a-z0-9-]+)\)/g, `](${base}#$1)`);
console.log(`${body}

---
\`npm install @hilux/ngx-motion@${version}\` · [Docs and examples](https://rikisommers.github.io/angular-motion-poc/) · [npm](https://www.npmjs.com/package/@hilux/ngx-motion/v/${version})`);
