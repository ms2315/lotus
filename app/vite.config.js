import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// GitHub Pages serves the root of the main branch, so the build is written there.
// Paths are relative because the site lives under /lotus/.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    outDir: '..',
    emptyOutDir: false, // the repository root also holds the source and .git
    rollupOptions: {
      output: { manualChunks: { three: ['three'], react: ['react', 'react-dom/client'] } },
    },
    chunkSizeWarningLimit: 600, // three.js is one 500 kB chunk
  },
});
