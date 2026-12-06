import { existsSync, readFileSync } from 'node:fs';
import { test, expect } from './fixtures';

// Every page the build pre-rendered (examples, docs, templates, blog…)
const manifest = 'dist/angular-motion-poc/prerendered-routes.json';
if (!existsSync(manifest)) throw new Error(`${manifest} not found; run "npm run build" first`);
const routes = Object.keys(JSON.parse(readFileSync(manifest, 'utf8')).routes)
  // Keys carry the base href (/angular-motion-poc/…) in a production build
  .map(r => r.replace(/^\/angular-motion-poc\/?/, '').replace(/^\//, ''));

for (const route of routes) {
  test(`/${route} loads without errors`, async ({ page, problems }) => {
    const res = await page.goto(route, { waitUntil: 'load' });
    expect(res?.status()).toBe(200);
    // Let enter animations, lazy chunks and in-view observers run
    await page.waitForTimeout(600);
    await expect(page.locator('body')).not.toBeEmpty();
    expect(problems).toEqual([]);
  });
}
