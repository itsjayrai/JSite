import { defineConfig } from 'vite'
import { copyFileSync } from 'node:fs'
import vue from '@vitejs/plugin-vue'
import { projects } from './src/content/projects.js'

export default defineConfig({
  plugins: [vue()],
  build: {
    // Keep sourcemaps out of production so source isn't published.
    sourcemap: false,
  },
  ssgOptions: {
    script: 'async',
    formatting: 'none',
    dirStyle: 'nested',
    // Pre-render every case study, not just static routes.
    includedRoutes(paths) {
      return paths
        .filter((p) => !p.includes(':'))
        .concat(projects.map((p) => `/work/${p.slug}`), '/404')
    },
    // Static hosts serve /404.html for unknown paths with a real 404 status.
    onFinished() {
      copyFileSync('dist/404/index.html', 'dist/404.html')
    },
  },
})
