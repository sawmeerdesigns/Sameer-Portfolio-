import { defineConfig, devices } from '@playwright/test';

// Runs against the production build: `pnpm test:e2e` builds first, then starts the server on 3100.
export default defineConfig({
  testDir: 'tests',
  use: { baseURL: 'http://localhost:3100' },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
  webServer: { command: 'pnpm start -p 3100', url: 'http://localhost:3100', reuseExistingServer: true },
});
