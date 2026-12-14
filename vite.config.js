import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Keep the dev overlay out of the way while reviewing the site.
    enabled: false,
  },
  plugins: [react(), tailwindcss()],
})
