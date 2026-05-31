import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // Base path for GitHub Pages: https://<user>.github.io/DemoWebsites/AuraEstates/
  base: '/DemoWebsites/AuraEstates/',
  plugins: [
    tailwindcss(),
    react(),
  ],
})
