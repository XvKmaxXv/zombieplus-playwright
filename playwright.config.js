import { defineConfig, devices } from '@playwright/test'
import dotenv from 'dotenv'

dotenv.config({ quiet: true })

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: 1,
  timeout: 60000,
  reporter: [['html', { open: 'never' }], ['list']],
  use: {
    baseURL: process.env.BASE_URL,
    viewport: { width: 1440, height: 900 },
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure'
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } }
  ],
  webServer: [
    {
      command: 'yarn api',
      url: 'http://localhost:3333/companies',
      reuseExistingServer: !process.env.CI
    },
    {
      command: 'yarn web',
      url: 'http://localhost:3000',
      reuseExistingServer: !process.env.CI
    }
  ]
})
