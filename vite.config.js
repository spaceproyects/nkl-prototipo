import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    watch: {
      usePolling: true,
      interval: 1000,
    },
  },
  // Vista previa: permite abrirla con un enlace provisional de Cloudflare.
  preview: {
    allowedHosts: ['.trycloudflare.com'],
  },
})
