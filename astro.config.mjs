// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// NOTE: `site` es un placeholder hasta tener dominio definitivo.
export default defineConfig({
  site: 'https://www.rodrigofaure.es',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
