import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// Which pictures hang in the museum: 'demo' (drawings, safe to publish) or 'private'
// (the real photos, kept out of git). Everything in a build is public once pushed.
const gallery = process.env.GALLERY === 'private' ? 'private' : 'demo';

// GitHub Pages serves the root of the main branch, so the build is written there.
// Paths are relative because the site lives under /lotus/.
export default defineConfig({
  base: './',
  plugins: [react()],
  resolve: {
    alias: { '@gallery': fileURLToPath(new URL(`./gallery/${gallery}`, import.meta.url)) },
  },
  build: {
    outDir: '..',
    emptyOutDir: false, // the repository root also holds the source and .git
    rollupOptions: {
      output: { manualChunks: { three: ['three'], react: ['react', 'react-dom/client'] } },
    },
    chunkSizeWarningLimit: 600, // three.js is one 500 kB chunk
  },
});
