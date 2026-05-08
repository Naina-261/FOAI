import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    watch: {
      ignored: ['**/node_modules/**', '**/node_modules_corrupt_*/**'],
    },
  },
  optimizeDeps: {
    entries: ['src/main.jsx'],
  },
  build: {
    commonjsOptions: {
      transformMixedEsModules: true
    }
  }
})
