import { defineConfig, devices } from '@playwright/test';

// Runs against the production build: `pnpm test:e2e` builds first, then starts the server on 3160 (not 3100, which other local apps use: K-012). No reuse, so a busy port fails loudly instead of testing the wrong site.
export default defineConfig({
  testDir: 'tests',
  use: { baseURL: 'http://localhost:3160' },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
  webServer: { command: 'pnpm start -p 3160', url: 'http://localhost:3160', reuseExistingServer: false },
});
