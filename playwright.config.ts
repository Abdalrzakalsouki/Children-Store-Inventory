import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './tests',
  // Without a graphics card, drawing the 3D toy can freeze the page for more than the default 5 seconds.
  expect: { timeout: 15_000 },
  snapshotPathTemplate: 'design-references/{arg}{ext}',
  use: { baseURL: 'http://localhost:5173' },
  webServer: { command: 'pnpm dev --port 5173 --strictPort', url: 'http://localhost:5173', reuseExistingServer: true },
})
