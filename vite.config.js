import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  // Load environment variables from the `client` folder where you placed your .env
  // (this lets you keep a separate `client/.env` instead of project root)
  envDir: 'client',
  plugins: [
    tailwindcss(),
    react()
  ],
})
