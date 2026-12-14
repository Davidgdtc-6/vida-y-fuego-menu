import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // Rutas relativas: funciona en local (raíz) y en GitHub Pages
  // (https://davidgdtc-6.github.io/vida-y-fuego-menu/).
  base: './',
  plugins: [react()],
  server: {
    // Allow the temporary Cloudflare Tunnel used for phone/demo previews.
    allowedHosts: ['.trycloudflare.com'],
  },
})
