import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  base: "/Romio/",
  plugins: [react()],
  scripts: {
    dev: "vite",
    build: "vite build",
    preview: "vite preview",
    predeploy: "npm run build",
    deploy: "gh-pages -d dist",
  },
});
