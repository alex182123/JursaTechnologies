import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// base './' permite servir el build desde cualquier ruta (GitHub Pages: usuario.github.io/repo/)
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: './',
})
