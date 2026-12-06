import { defineConfig, devices } from '@playwright/test';

/**
 * Page checks for the demo site: every pre-rendered page loads without errors,
 * and the examples behave (enter, hover, exit, drag, presence modes…).
 * Runs against the production build: `npm run build`, then `npm run test:e2e`.
 */
export default defineConfig({
  testDir: 'e2e',
  timeout: 60_000,
  expect: { timeout: 5_000 },
  fullyParallel: true,
  forbidOnly: !!process.env['CI'],
  retries: process.env['CI'] ? 1 : 0,
  reporter: process.env['CI'] ? [['github'], ['html', { open: 'never' }]] : 'list',
  use: {
    baseURL: 'http://localhost:4300/angular-motion-poc/',
    viewport: { width: 1280, height: 800 },
    trace: 'retain-on-failure',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'], viewport: { width: 1280, height: 800 } } }],
  webServer: {
    command: 'node e2e/serve.mjs',
    url: 'http://localhost:4300/angular-motion-poc/',
    reuseExistingServer: !process.env['CI'],
  },
});
