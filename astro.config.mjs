// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Sitio estático para pabsalme.com, servido con Cloudflare Workers Static Assets.
export default defineConfig({
  site: 'https://pabsalme.com',
  output: 'static',
  trailingSlash: 'ignore',
  build: {
    format: 'directory',
  },
  integrations: [
    sitemap({
      // La 404 no debe indexarse.
      filter: (page) => !page.includes('/404'),
    }),
  ],
});
