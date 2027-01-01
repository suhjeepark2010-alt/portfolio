import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Relative paths, so the build works under /portfolio/ on GitHub Pages
  base: './',
  plugins: [react(), tailwindcss()],
})
