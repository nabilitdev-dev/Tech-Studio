import { defineConfig, devices } from '@playwright/test';
import { existsSync } from 'node:fs';
const channel = existsSync('C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe') ? 'msedge' : undefined;

export default defineConfig({
  testDir: './tests',
  workers: 1,
  timeout: 20000,
  use: { baseURL: 'http://127.0.0.1:4437', channel },
  projects: [
    { name: 'Desktop', use: { viewport: { width: 1440, height: 940 } } },
    { name: 'Smartphone', use: { ...devices['Pixel 7'], defaultBrowserType: 'chromium', channel } }
  ],
  webServer: {
    command: 'node dist/server/entry.mjs',
    url: 'http://127.0.0.1:4437',
    reuseExistingServer: false,
    env: { HOST:'127.0.0.1', PORT:'4437', SMTP_HOST:'127.0.0.1', SMTP_PORT:'4547', SMTP_SECURE:'false', SMTP_USER:'', CONTACT_FROM:'studio@example.test', CONTACT_TO:'anfragen@example.test' }
  }
});

