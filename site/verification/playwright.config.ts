// Le navigateur de la vérification du site, lancé par `pnpm site:verifier` sur le site construit et
// servi. Pas de capture : un
// rendu ne se compare jamais par image.
import { cpus } from 'node:os'
import { defineConfig, devices } from '@playwright/test'

export default defineConfig({
  testDir: '.',
  testMatch: '*.spec.ts',
  outputDir: '../../node_modules/.cache/site-verification',
  fullyParallel: true,
  forbidOnly: true,
  retries: 0,
  // La moitié des cœurs, quatre au plus : d'autres étapes tournent à côté.
  workers: Math.max(1, Math.min(4, Math.floor(cpus().length / 2))),
  reporter: process.env.CI ? 'dot' : [['list', { printSteps: false }]],
  timeout: 30_000,
  use: {
    ...devices['Desktop Chrome'],
    baseURL: process.env.SITE_ORIGIN,
    viewport: { width: 1440, height: 900 },
    reducedMotion: 'reduce',
  },
})
