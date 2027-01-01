/// <reference types="vitest/config" />
import path from 'node:path'
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin'
import react from '@vitejs/plugin-react'
import { playwright } from '@vitest/browser-playwright'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  test: {
    projects: [
      {
        extends: true,
        // Runs every story as a test.
        plugins: [storybookTest({ configDir: path.join(import.meta.dirname, '.storybook') })],
        // Found too late otherwise: Vite then reloads mid-run with a second copy of React.
        optimizeDeps: { include: ['recharts', '@google/model-viewer'] },
        test: {
          name: 'storybook',
          browser: {
            enabled: true,
            headless: true,
            provider: playwright({}),
            instances: [{ browser: 'chromium' }],
          },
        },
      },
    ],
  },
})
