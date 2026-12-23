// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import vercel from '@astrojs/vercel';
import { TRAPS } from './src/lib/traps.ts';

// https://astro.build/config
export default defineConfig({
  site: 'https://pcliment.is-a.dev',
  // Como en Astro 5: el modo nuevo ('jsx') se come espacios entre elementos
  compressHTML: true,
  // Redirección del propio servidor: sin página intermedia
  redirects: { '/': { status: 307, destination: '/en/' }, '/guardian': { status: 307, destination: '/en/guardian/' } },
  adapter: vercel({
    webAnalytics: { enabled: true }
  }),
  // Honeypot: una misma página para todas las rutas trampa
  integrations: [{ name: 'honeypot', hooks: { 'astro:config:setup': ({ injectRoute }) => TRAPS.forEach(pattern => injectRoute({ pattern, entrypoint: './src/lib/trap.astro', prerender: false })) } }],
  vite: {
    plugins: [tailwindcss()]
  }
});