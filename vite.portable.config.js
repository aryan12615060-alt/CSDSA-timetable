import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  define: {
    'window.__DISCIPLINE_PORTABLE__': 'true',
  },
  build: {
    outDir: 'dist-portable',
    emptyOutDir: true,
    cssCodeSplit: false,
    rollupOptions: {
      output: {
        format: 'iife',
        name: 'DisciplineOS',
        inlineDynamicImports: true,
        entryFileNames: 'app.js',
        assetFileNames: (info) => (info.name && info.name.endsWith('.css') ? 'style.css' : '[name][extname]'),
      },
    },
  },
});
