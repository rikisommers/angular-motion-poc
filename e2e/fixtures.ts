import { test as base, expect, Page } from '@playwright/test';

/**
 * Collects what went wrong on the page: uncaught errors, console errors,
 * failed requests to the site itself, and ngx-motion / Angular warnings.
 * Each test ends by expecting the list to be empty.
 */
export const test = base.extend<{ problems: string[] }>({
  problems: async ({ page }, use) => {
    const problems: string[] = [];
    const origin = 'http://localhost:4300';
    page.on('pageerror', e => problems.push(`page error: ${e.message.split('\n')[0]}`));
    page.on('console', m => {
      const text = m.text().split('\n')[0].slice(0, 200);
      // Requests are checked below; this repeats them without the URL
      if (/^Failed to load resource/.test(text)) return;
      if (m.type() === 'error') problems.push(`console error: ${text}`);
      else if (m.type() === 'warning' && /ngx-motion|NG0\d{3}/.test(text)) problems.push(`warning: ${text}`);
    });
    page.on('response', r => {
      if (r.status() >= 400 && r.url().startsWith(origin)) problems.push(`HTTP ${r.status()} ${r.url().slice(origin.length)}`);
    });
    await use(problems);
  },
});

export { expect };

/** The element's opacity and transform, as numbers. */
export async function state(page: Page, selector: string, index = 0) {
  return page.locator(selector).nth(index).evaluate(el => {
    const cs = getComputedStyle(el);
    const m = new DOMMatrix(cs.transform === 'none' ? undefined : cs.transform);
    return {
      opacity: +parseFloat(cs.opacity).toFixed(3),
      scaleX: +Math.hypot(m.a, m.b).toFixed(3),
      scaleY: +Math.hypot(m.c, m.d).toFixed(3),
      rotate: +((Math.atan2(m.b, m.a) * 180) / Math.PI).toFixed(1),
      x: +m.e.toFixed(1),
      y: +m.f.toFixed(1),
      bg: cs.backgroundColor,
    };
  });
}
