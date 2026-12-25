import { defineConfig, devices } from '@playwright/test';
import { existsSync } from 'node:fs';
const channel = existsSync('C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe') ? 'msedge' : undefined;

export default defineConfig({
  testDir: './tests',
  workers: 1,
  timeout: 20000,
  use: { baseURL: process.env.TEST_URL || 'http://127.0.0.1:4437', channel },
  projects: [
    { name: 'Desktop', use: { viewport: { width: 1440, height: 940 } } },
    { name: 'Smartphone', use: { ...devices['Pixel 7'], defaultBrowserType: 'chromium', channel } }
  ],
  // TEST_URL points to a running server with PHP and also enables the PHP tests (see README).
  webServer: process.env.TEST_URL ? undefined : {
    command: 'npx astro preview --host 127.0.0.1 --port 4437',
    url: 'http://127.0.0.1:4437',
    reuseExistingServer: false
  }
});
