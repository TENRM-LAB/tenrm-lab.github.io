import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
// BASE_PATH is set by the deploy workflow: "/" for the tenrm-lab.github.io repository,
// "/<repo-name>/" for any other repository on GitHub Pages;
// local dev and builds default to "/".
export default defineConfig({
  base: process.env.BASE_PATH ?? '/',
  plugins: [react()],
})
