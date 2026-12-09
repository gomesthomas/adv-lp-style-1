import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs/promises';
import path from 'node:path';
import { defineConfig, type Plugin } from 'vite';

/**
 * Em desenvolvimento (npm run dev), gera cada página no servidor a cada
 * requisição, igual ao que o build estático (scripts/prerender.mjs) produz.
 */
function paginasEstaticasDev(): Plugin {
  return {
    name: 'paginas-estaticas-dev',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const url = (req.originalUrl ?? '/').split('?')[0];
        const ehPagina = req.method === 'GET' && (req.headers.accept ?? '').includes('text/html');
        if (!ehPagina || (path.extname(url) && !url.endsWith('.html'))) return next();
        try {
          const mod = await server.ssrLoadModule('/src/render.tsx');
          const pagina = mod.encontrarPagina(url, { rascunhos: true });
          const template = await server.transformIndexHtml(url, await fs.readFile('index.html', 'utf8'));
          res.statusCode = pagina ? 200 : 404;
          res.setHeader('Content-Type', 'text/html; charset=utf-8');
          res.end(mod.montarHtml(template, pagina ?? mod.pagina404));
        } catch (e) {
          server.ssrFixStacktrace(e as Error);
          next(e);
        }
      });
    },
  };
}

export default defineConfig({
  // Site de várias páginas: sem "fallback" de SPA, URLs inexistentes respondem 404 (como na Vercel).
  appType: 'mpa',
  plugins: [react(), tailwindcss(), paginasEstaticasDev()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
    },
  },
  build: {
    modulePreload: { polyfill: false },
  },
  server: {
    // HMR is disabled in AI Studio via DISABLE_HMR env var.
    hmr: process.env.DISABLE_HMR !== 'true',
  },
});
