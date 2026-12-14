import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// `base: './'` keeps asset paths relative so the build works from any
// static host or sub-path (e.g. GitHub Pages project sites).
export default defineConfig({
  base: './',
  plugins: [react()],
  server: { host: true },
});
