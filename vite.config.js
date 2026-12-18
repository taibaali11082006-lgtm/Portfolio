import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// On GitHub Pages the site lives at https://<user>.github.io/<repository-name>/
// The deploy workflow passes that path in BASE_PATH, so any repository name works.
// Without BASE_PATH the build uses relative paths ('./'), and the dev server runs at '/'.
export default defineConfig(({ command }) => ({
  plugins: [react()],
  base: command === 'build' ? process.env.BASE_PATH || './' : '/',
}));
