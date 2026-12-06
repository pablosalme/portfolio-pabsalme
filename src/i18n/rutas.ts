// Idiomas y rutas del sitio. Sin imports de Astro: lo usan las páginas y también astro.config.mjs (sitemap).
// Español en la raíz (/), inglés bajo /en/.

export const LOCALES = ['es', 'en'] as const;
export type Locale = (typeof LOCALES)[number];
export const LOCALE_POR_DEFECTO: Locale = 'es';

/** Valor de `hreflang` y de `lang` de cada idioma. */
export const HREFLANG: Record<Locale, string> = { es: 'es', en: 'en' };

/** Valor de `og:locale` de cada idioma. */
export const OG_LOCALE: Record<Locale, string> = { es: 'es_ES', en: 'en_US' };

/**
 * Slug de cada proyecto en cada idioma. La clave es el nombre del fichero
 * `src/content/proyectos/<idioma>/<clave>.md`. Un proyecto nuevo se da de alta aquí.
 */
export const SLUGS: Record<string, Record<Locale, string>> = {
  't3-autopilot': { es: 't3-autopilot', en: 't3-autopilot' },
  orquestadores: { es: 'orquestadores', en: 'orchestrators' },
  'panel-agentes': { es: 'panel-agentes', en: 'panel-agentes' },
  'editor-video': { es: 'editor-video', en: 'video-editor' },
};

const BASE_PROYECTOS: Record<Locale, string> = { es: '/proyectos/', en: '/en/projects/' };

export const esLocale = (valor: string | undefined): valor is Locale =>
  LOCALES.includes(valor as Locale);

export const rutaInicio = (locale: Locale): string => (locale === 'es' ? '/' : '/en/');

export const slugDe = (clave: string, locale: Locale): string => {
  const slugs = SLUGS[clave];
  if (!slugs) throw new Error(`Falta el proyecto «${clave}» en SLUGS (src/i18n/rutas.ts).`);
  return slugs[locale];
};

export const rutaProyecto = (clave: string, locale: Locale): string =>
  `${BASE_PROYECTOS[locale]}${slugDe(clave, locale)}/`;

const rutasPorIdioma = (ruta: (locale: Locale) => string): Record<Locale, string> => ({
  es: ruta('es'),
  en: ruta('en'),
});

export const alternativasInicio = (): Record<Locale, string> => rutasPorIdioma(rutaInicio);

export const alternativasProyecto = (clave: string): Record<Locale, string> =>
  rutasPorIdioma((locale) => rutaProyecto(clave, locale));

/** Dada una ruta del sitio, devuelve su equivalente en cada idioma, o `null` si no tiene. */
export const alternativasDe = (pathname: string): Record<Locale, string> | null => {
  const ruta = pathname.endsWith('/') ? pathname : `${pathname}/`;
  if (LOCALES.some((locale) => rutaInicio(locale) === ruta)) return alternativasInicio();
  for (const clave of Object.keys(SLUGS)) {
    const rutas = alternativasProyecto(clave);
    if (LOCALES.some((locale) => rutas[locale] === ruta)) return rutas;
  }
  return null;
};
