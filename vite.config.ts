import path from "path";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    port: 3000,
    open: true
  },
  build: {
    target: 'esnext',
    manifest: true // used by scripts/prerender.mjs to preload each page's own chunk
  },
  ssr: {
    // Bundled into the prerender build: these packages use import styles plain Node can't load.
    noExternal: []
  }
});
