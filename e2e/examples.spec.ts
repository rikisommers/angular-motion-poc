import { Page } from '@playwright/test';
import { test, expect, state } from './fixtures';

/**
 * Behaviour of the demo examples: what a visitor would see go wrong. End
 * states are polled rather than read after a fixed wait, so a slower machine
 * only makes them take longer, not fail.
 */

/** motionone elements inside the example's content area. */
const M = '[content] [motionone], [content][motionone]';

const poll = (fn: () => Promise<number | boolean | string>, timeout = 4000) => expect.poll(fn, { timeout });

async function open(page: Page, example: string) {
  await page.goto(`examples/${example}`);
  await page.waitForLoadState('networkidle');
}

test.afterEach(async ({ problems }) => {
  expect(problems).toEqual([]);
});

test('basic: fades and scales in', async ({ page }) => {
  await open(page, 'basic');
  await poll(async () => (await state(page, M)).opacity).toBeGreaterThan(0.99);
  await poll(async () => (await state(page, M)).scaleX).toBeCloseTo(1, 1);
});

test('hover: each box changes on hover and returns on leave', async ({ page }) => {
  await open(page, 'hover');
  for (let i = 0; i < 3; i++) {
    const box = page.locator(M).nth(i);
    await box.scrollIntoViewIfNeeded();
    await page.waitForTimeout(300);
    const rest = await state(page, M, i);
    await box.hover();
    await poll(async () => JSON.stringify(await state(page, M, i))).not.toBe(JSON.stringify(rest));
    await page.mouse.move(2, 2);
    await poll(async () => {
      const s = await state(page, M, i);
      return Math.abs(s.scaleX - rest.scaleX) < 0.05 && Math.abs(s.y - rest.y) < 2 && Math.abs(s.rotate - rest.rotate) < 3;
    }).toBe(true);
  }
});

test('variants: hover variant applies, then back to idle', async ({ page }) => {
  await open(page, 'variants');
  await page.locator(M).first().hover();
  await poll(async () => (await state(page, M)).scaleX).toBeGreaterThan(1.8);
  await expect.poll(async () => (await state(page, M)).bg).toMatch(/239, 68, 68/);
  await page.mouse.move(2, 2);
  await poll(async () => (await state(page, M)).scaleX).toBeCloseTo(1, 1);
});

test('focus & tap: focus and press animate, blur and release return', async ({ page }) => {
  await open(page, 'focus-tap');
  await page.locator(M).nth(0).focus();
  await poll(async () => (await state(page, M, 0)).scaleX).toBeGreaterThan(1.1);
  await page.locator('body').click({ position: { x: 2, y: 2 } });
  await poll(async () => (await state(page, M, 0)).scaleX).toBeCloseTo(1, 1);

  const box = (await page.locator(M).nth(1).boundingBox())!;
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await poll(async () => (await state(page, M, 1)).scaleX).toBeGreaterThan(1.1);
  await page.mouse.up();
  await poll(async () => (await state(page, M, 1)).scaleX).toBeCloseTo(1, 1);
});

test('repeat: keeps animating', async ({ page }) => {
  await open(page, 'repeat');
  const sample = () => page.locator(M).evaluateAll(els => els.map(e => getComputedStyle(e).transform).join('|'));
  const a = await sample();
  await page.waitForTimeout(500);
  expect(await sample()).not.toBe(a);
});

test('stagger: every child ends visible', async ({ page }) => {
  await open(page, 'stagger');
  const kids = page.locator('[content] [motionone] [motionone]');
  await poll(() => kids.evaluateAll(els => els.every(e => +getComputedStyle(e).opacity > 0.99))).toBe(true);
});

test('spring: overshoots, settles, and replays from the start', async ({ page }) => {
  await open(page, 'spring');
  let max = 0;
  for (let t = 0; t < 30; t++) {
    max = Math.max(max, (await state(page, '.spring-box', 0)).x);
    await page.waitForTimeout(30);
  }
  expect(max).toBeGreaterThan(280);
  await poll(async () => (await state(page, '.spring-box', 0)).x).toBeCloseTo(278, 0);
  await page.click('.replay');
  await poll(async () => (await state(page, '.spring-box', 2)).x).toBeLessThan(200);
  await poll(async () => (await state(page, '.spring-box', 2)).x).toBeCloseTo(278, 0);
});

test('presence: exit animates then removes; shown again mid-exit it stays', async ({ page }) => {
  await open(page, 'presence');
  const card = page.locator('.presence-card');
  await poll(async () => (await state(page, '.presence-card')).opacity).toBeGreaterThan(0.99);
  await page.click('.toggle');
  await page.waitForTimeout(150);
  await expect(card).toHaveCount(1);
  await expect(card).toHaveCount(0, { timeout: 3000 });
  await page.click('.toggle');
  await poll(async () => (await state(page, '.presence-card')).opacity).toBeGreaterThan(0.99);
  await page.click('.toggle');
  await page.waitForTimeout(150);
  await page.click('.toggle');
  await page.waitForTimeout(1200);
  await expect(card).toHaveCount(1);
  await poll(async () => (await state(page, '.presence-card')).opacity).toBeGreaterThan(0.99);
});

test('presence modes: wait shows one step at a time; back mid-exit returns', async ({ page }) => {
  await open(page, 'presence-modes');
  const slides = page.locator('.slide');
  await page.click('.forward');
  await page.waitForTimeout(60);
  await expect(slides).toHaveCount(1);
  await expect(slides.first()).toContainText('Account');
  await expect(slides.first()).toContainText('Workspace', { timeout: 3000 });
  await page.click('.forward');
  await page.click('.back');
  await page.waitForTimeout(800);
  await expect(slides).toHaveCount(1);
  await expect(slides.first()).toContainText('Workspace');
  await poll(async () => (await state(page, '.slide')).opacity).toBeGreaterThan(0.99);
});

test('presence modes: sync overlaps; popLayout lets the list move up at once', async ({ page }) => {
  await open(page, 'presence-modes');
  await page.click('.modes button:has-text("sync")');
  await page.click('.forward');
  await expect(page.locator('.slide')).toHaveCount(2);
  await expect(page.locator('.slide')).toHaveCount(1, { timeout: 3000 });

  const notes = page.locator('.note');
  const second = await notes.nth(1).evaluate(e => e.getBoundingClientRect().top);
  const first = await notes.nth(0).evaluate(e => e.getBoundingClientRect().top);
  await page.locator('.dismiss').first().click();
  await expect(notes.first()).toHaveCSS('position', 'absolute');
  // The next note glides up to where the first one was, while it's still leaving
  await poll(() => notes.nth(1).evaluate(e => Math.round(e.getBoundingClientRect().top))).toBeLessThan(second - 10);
  await expect(notes).toHaveCount(3, { timeout: 3000 });
  await poll(() => notes.nth(0).evaluate(e => Math.round(e.getBoundingClientRect().top))).toBeCloseTo(first, 0);
  await page.click('.restore');
  await expect(notes).toHaveCount(4);
});

test('presence modes: the counter swaps with popLayout', async ({ page }) => {
  await open(page, 'presence-modes');
  await page.click('.jump');
  await expect(page.locator('.price')).toHaveCount(2);
  await expect(page.locator('.price').first()).toHaveCSS('position', 'absolute');
  await expect(page.locator('.price')).toHaveCount(1, { timeout: 3000 });
  await expect(page.locator('.price')).toHaveText('153');
});

test('dynamic list: items enter, added items animate in', async ({ page }) => {
  await open(page, 'dynamic-list');
  const items = page.locator('.list-item');
  await poll(() => items.evaluateAll(els => els.every(e => +getComputedStyle(e).opacity > 0.99))).toBe(true);
  const n = await items.count();
  await page.click('.add');
  await expect(items).toHaveCount(n + 1);
  await poll(async () => (await state(page, '.list-item', n)).opacity).toBeGreaterThan(0.99);
});

test('drag: follows the pointer; whileDrag lifts it and lets go where dropped', async ({ page }) => {
  await open(page, 'drag');
  const free = page.locator('.free');
  const box = (await free.boundingBox())!;
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  for (let i = 1; i <= 10; i++) {
    await page.mouse.move(box.x + box.width / 2 + i * 6, box.y + box.height / 2 + i * 2);
    await page.waitForTimeout(16);
  }
  await poll(async () => (await state(page, '.free')).scaleX).toBeGreaterThan(1.1);
  // Held still before letting go, so it isn't thrown
  await page.waitForTimeout(150);
  await page.mouse.up();
  await poll(async () => (await state(page, '.free')).scaleX).toBeCloseTo(1, 1);
  const s = await state(page, '.free');
  expect(s.x).toBeCloseTo(60, 0);
  expect(s.y).toBeCloseTo(20, 0);
});

test('drag: the track snaps to a card; whileDrag shrinks the cards meanwhile', async ({ page }) => {
  await open(page, 'drag');
  const track = page.locator('.track');
  const cards = page.locator('.track > div');
  const box = (await track.boundingBox())!;
  await page.mouse.move(box.x + 80, box.y + 60);
  await page.mouse.down();
  for (let i = 1; i <= 8; i++) {
    await page.mouse.move(box.x + 80 - i * 15, box.y + 60);
    await page.waitForTimeout(16);
  }
  await poll(async () => (await state(page, '.track > div', 0)).scaleX).toBeCloseTo(0.92, 2);
  await page.mouse.up();
  await poll(async () => (await state(page, '.track')).x).toBe(-176);
  await poll(() => cards.evaluateAll(els => els.every(e => new DOMMatrix(getComputedStyle(e).transform).a > 0.99))).toBe(true);
});

test('drag: the window moves only by its title bar', async ({ page }) => {
  await open(page, 'drag');
  const win = page.locator('.window');
  const offset = async () => { const s = await state(page, '.window'); return [s.x, s.y]; };
  const dragFrom = async (selector: string, dx: number, dy: number) => {
    const b = (await page.locator(selector).boundingBox())!;
    await page.mouse.move(b.x + 20, b.y + 15);
    await page.mouse.down();
    for (let i = 1; i <= 8; i++) {
      await page.mouse.move(b.x + 20 + (dx * i) / 8, b.y + 15 + (dy * i) / 8);
      await page.waitForTimeout(16);
    }
    await page.waitForTimeout(150);
    await page.mouse.up();
  };
  await dragFrom('.window-body', 60, 30);
  await page.waitForTimeout(300);
  expect(await offset()).toEqual([0, 0]);
  await dragFrom('.titlebar', 50, 40);
  await poll(async () => (await offset()).join()).toBe('50,40');
  await expect(win).toBeVisible();
});

test('reduced motion: movement is skipped, content still shows', async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: 'reduce', baseURL: 'http://localhost:4300/angular-motion-poc/' });
  const page = await context.newPage();
  await page.goto('examples/basic');
  await page.waitForLoadState('networkidle');
  await poll(async () => (await state(page, M)).opacity).toBeGreaterThan(0.99);
  expect((await state(page, M)).scaleX).toBeCloseTo(1, 1);
  await context.close();
});
