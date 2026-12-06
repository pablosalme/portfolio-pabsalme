// @ts-check
import { rename, rm } from 'node:fs/promises';
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { alternativasDe, HREFLANG, LOCALE_POR_DEFECTO, LOCALES } from './src/i18n/rutas.ts';

const SITIO = 'https://pabsalme.com';

/**
 * Cloudflare (`not_found_handling: "404-page"`) sirve el 404.html más cercano a la ruta pedida.
 * Astro solo emite 404.html en la raíz, así que la 404 en inglés se mueve a /en/404.html tras el build.
 * @returns {import('astro').AstroIntegration}
 */
const pagina404PorIdioma = () => ({
  name: 'portfolio:404-por-idioma',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      await rename(new URL('en/404/index.html', dir), new URL('en/404.html', dir));
      await rm(new URL('en/404/', dir), { recursive: true });
    },
  },
});

// Sitio estático para pabsalme.com, servido con Cloudflare Workers Static Assets.
export default defineConfig({
  site: SITIO,
  output: 'static',
  trailingSlash: 'ignore',
  build: {
    format: 'directory',
  },
  // Español en la raíz, inglés bajo /en/.
  i18n: {
    locales: [...LOCALES],
    defaultLocale: LOCALE_POR_DEFECTO,
    routing: {
      prefixDefaultLocale: false,
    },
  },
  // Fuentes locales (paquetes de Fontsource): nada se pide a servidores externos.
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Inter',
      cssVariable: '--fuente-inter',
      fallbacks: ['system-ui', 'sans-serif'],
      options: {
        variants: [
          {
            src: ['@fontsource-variable/inter/files/inter-latin-wght-normal.woff2'],
            weight: '100 900',
            style: 'normal',
          },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'IBM Plex Mono',
      cssVariable: '--fuente-plex-mono',
      fallbacks: ['ui-monospace', 'monospace'],
      options: {
        variants: [
          {
            src: ['@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2'],
            weight: 400,
            style: 'normal',
          },
          {
            src: ['@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff2'],
            weight: 500,
            style: 'normal',
          },
        ],
      },
    },
  ],
  integrations: [
    sitemap({
      // Las 404 no deben indexarse.
      filter: (page) => !page.includes('/404'),
      // Cada URL declara su equivalente en el otro idioma (las rutas no coinciden: /proyectos/ y /en/projects/).
      serialize(item) {
        const alternativas = alternativasDe(new URL(item.url).pathname);
        if (alternativas) {
          item.links = [
            ...LOCALES.map((locale) => ({
              lang: HREFLANG[locale],
              url: new URL(alternativas[locale], SITIO).href,
            })),
            { lang: 'x-default', url: new URL(alternativas[LOCALE_POR_DEFECTO], SITIO).href },
          ];
        }
        return item;
      },
    }),
    pagina404PorIdioma(),
  ],
});
