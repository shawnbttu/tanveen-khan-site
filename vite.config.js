import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    allowedHosts: ['tanveenkhan.com', 'www.tanveenkhan.com'],
  },
  preview: {
    allowedHosts: ['tanveenkhan.com', 'www.tanveenkhan.com'],
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  },
});
