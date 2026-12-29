// @ts-check
import { readFile, writeFile } from 'node:fs/promises';
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import vercel from '@astrojs/vercel';
import { TRAPS } from './src/lib/traps.ts';

// En local, las claves de .env.local se leen con process.env, como en Vercel.
try { process.loadEnvFile('.env.local'); } catch { /* en Vercel no existe */ }

// El adaptador manda guardar un año todo /assets/, también los 404: quien pidiera un CSS a mitad de
// una publicación se quedaba con la web sin estilos. Aquí la respuesta 404 pide no guardarse.
const no404Cache = {
  name: 'no-404-cache',
  hooks: {
    'astro:build:done': async () => {
      const file = new URL('./.vercel/output/config.json', import.meta.url);
      const config = JSON.parse(await readFile(file, 'utf8'));
      const notFound = config.routes.find(r => r.dest === '/404.html');
      if (!notFound) throw new Error('no-404-cache: el adaptador ya no genera la ruta 404');
      notFound.headers = { ...notFound.headers, 'cache-control': 'public, max-age=0, must-revalidate' };
      await writeFile(file, JSON.stringify(config));
    },
  },
};

// https://astro.build/config
export default defineConfig({
  site: 'https://pcliment.is-a.dev',
  // No es «_astro» para que nadie siga usando un 404 ya guardado
  build: { assets: 'assets' },
  // Como en Astro 5: el modo nuevo ('jsx') se come espacios entre elementos
  compressHTML: true,
  // Redirección del propio servidor: sin página intermedia
  redirects: { '/': { status: 307, destination: '/en/' }, '/guardian': { status: 307, destination: '/en/guardian/' } },
  adapter: vercel({
    webAnalytics: { enabled: true }
  }),
  // Honeypot: una misma página para todas las rutas trampa
  integrations: [no404Cache, { name: 'honeypot', hooks: { 'astro:config:setup': ({ injectRoute }) => TRAPS.forEach(pattern => injectRoute({ pattern, entrypoint: './src/lib/trap.astro', prerender: false })) } }],
  vite: {
    plugins: [tailwindcss()]
  }
});