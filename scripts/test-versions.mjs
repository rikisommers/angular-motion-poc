// Switches the workspace to other Angular and motion versions, so CI can run the
// library tests against what users install rather than only the lockfile's versions.
//
//   node scripts/test-versions.mjs --angular 21 --motion 15
//   npm install --no-audit --no-fund --legacy-peer-deps
//
// Each option is optional: leave one out to keep that package's current range.
// It rewrites package.json and deletes package-lock.json, so use it in CI only.
import { readFileSync, writeFileSync, rmSync } from 'node:fs';
import { parseArgs } from 'node:util';

const { values } = parseArgs({ options: { angular: { type: 'string' }, motion: { type: 'string' } } });
const file = new URL('../package.json', import.meta.url);
const pkg = JSON.parse(readFileSync(file, 'utf8'));

for (const deps of [pkg.dependencies, pkg.devDependencies]) {
  for (const name of Object.keys(deps)) {
    if (values.angular && name.startsWith('@angular/')) deps[name] = `^${values.angular}.0.0`;
    if (values.motion && name === 'motion') deps[name] = `^${values.motion}.0.0`;
  }
}
// Angular 21's compiler supports TypeScript up to 6.0; 5.9 is what most Angular 21 apps use
if (values.angular === '21') pkg.devDependencies.typescript = '~5.9.0';

writeFileSync(file, JSON.stringify(pkg, null, 2) + '\n');
rmSync(new URL('../package-lock.json', import.meta.url), { force: true });
console.log(`test-versions: Angular ${values.angular ?? '(unchanged)'}, motion ${values.motion ?? '(unchanged)'}`);
