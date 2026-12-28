import { defineConfig } from 'vitest/config'
import { translated } from './i18n-plugin.ts'

export default defineConfig({
  // Relative addresses, so that the build also works in a folder of a site.
  base: './',
  plugins: [translated()],
  // The data folder is served as it is, and copied into the build.
  publicDir: 'public',
  build: { chunkSizeWarningLimit: 800 },
  test: { testTimeout: 30_000 },
})
