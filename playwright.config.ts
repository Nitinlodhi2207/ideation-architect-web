import { defineConfig, devices } from '@playwright/test'

const PORT = 3100
const BASE_URL = `http://localhost:${PORT}`

/** Test-only secret passed to the e2e server; never used outside tests. */
export const E2E_WEBHOOK_SECRET = 'e2e-only-webhook-secret-0123456789'

/**
 * End-to-end tests run against a real production build (`next build && next start`).
 * Responsive projects are added with the design system (Phase 2/4).
 */
export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? 'github' : 'list',
  use: {
    baseURL: BASE_URL,
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'mobile-chromium', use: { ...devices['Pixel 7'] } },
    { name: 'desktop-chromium', use: { ...devices['Desktop Chrome'] } },
  ],
  webServer: {
    command: `npm run build && npm run start -- --port ${PORT}`,
    url: BASE_URL,
    timeout: 300_000,
    reuseExistingServer: !process.env.CI,
    env: {
      // Lets the smoke tests exercise the signed webhook (401 unsigned, 200 signed).
      SANITY_REVALIDATE_SECRET: E2E_WEBHOOK_SECRET,
    },
  },
})
