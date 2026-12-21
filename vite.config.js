import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';

function rootPagesCompatPlugin() {
  return {
    name: 'root-pages-compat',
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        if (req.url === '/' || req.url === '/index.html') {
          req.url = '/app.html';
        }
        next();
      });
    },
    closeBundle() {
      const distDir = path.resolve(__dirname, 'dist');
      const appHtml = path.join(distDir, 'app.html');
      const indexHtml = path.join(distDir, 'index.html');
      if (fs.existsSync(appHtml)) {
        fs.renameSync(appHtml, indexHtml);
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), rootPagesCompatPlugin()],
  base: process.env.VITE_BASE_PATH || '/',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
    minify: 'esbuild',
    rollupOptions: {
      input: path.resolve(__dirname, 'app.html'),
    },
  },
});
