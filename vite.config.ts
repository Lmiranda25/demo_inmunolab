import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'node:url'

// El base debe coincidir con el nombre del repo en GitHub Pages:
// https://lmiranda25.github.io/demo_inmunolab/  ->  base: '/demo_inmunolab/'
export default defineConfig({
  plugins: [react()],
  base: '/demo_inmunolab/',
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
