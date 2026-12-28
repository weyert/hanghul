import { defineConfig, devices } from '@playwright/test'

const PORT = Number(process.env.PORT ?? 3000)

export default defineConfig({
  testDir: './tests/e2e',
  timeout: 30_000,
  expect: {
    timeout: 10_000,
  },
  fullyParallel: true,
  reporter: process.env.CI ? [['list'], ['html', { open: 'never' }]] : 'list',
  use: {
    baseURL: `http://127.0.0.1:${PORT}`,
    colorScheme: 'dark',
    trace: 'on-first-retry',
  },
  webServer: {
    // The dev server can hang on requests that arrive while Nitro is starting.
    command: process.env.CI
      ? 'pnpm build && pnpm start'
      : `pnpm dev --host 127.0.0.1 --port ${PORT}`,
    url: `http://127.0.0.1:${PORT}`,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
})
