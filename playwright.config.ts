import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './tests',
  // Without a graphics card, drawing the 3D toy can freeze the page for more than the default 5 seconds.
  expect: { timeout: 15_000 },
  snapshotPathTemplate: '{arg}{ext}',
  // A port of its own, so the tests never run against another project or an old server.
  use: { baseURL: 'http://localhost:5199' },
  webServer: { command: 'pnpm dev --port 5199 --strictPort', url: 'http://localhost:5199', reuseExistingServer: false },
})
