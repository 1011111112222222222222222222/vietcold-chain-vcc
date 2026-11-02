import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './testQA/QC',
  outputDir: './testQA/results',
  timeout: 30 * 1000,
  expect: {
    timeout: 5000,
  },
  fullyParallel: false,
  reporter: 'list',
  use: {
    baseURL: 'http://localhost:3000',
    trace: 'on-first-retry',
    channel: 'chrome',
    headless: true,
  },
  projects: [
    {
      name: 'Google Chrome',
      use: { 
        channel: 'chrome',
        viewport: { width: 1280, height: 800 },
      },
    },
  ],
});
