import { esLocale, LOCALE_POR_DEFECTO, type Locale } from './rutas';

/** Idioma de la página a partir de `Astro.currentLocale` (i18n nativo de Astro). */
export const localeActual = (currentLocale: string | undefined): Locale =>
  esLocale(currentLocale) ? currentLocale : LOCALE_POR_DEFECTO;
