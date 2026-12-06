import { getCollection, type CollectionEntry } from 'astro:content';
import type { Locale } from './i18n/rutas';

export interface Proyecto {
  /** Nombre del fichero sin extensión: une las traducciones y da el slug (src/i18n/rutas.ts). */
  clave: string;
  entrada: CollectionEntry<'proyectos'>;
}

/** Proyectos de un idioma, en el orden de los listados. */
export const proyectosDe = async (locale: Locale): Promise<Proyecto[]> => {
  const entradas = await getCollection('proyectos', ({ id }) => id.startsWith(`${locale}/`));
  return entradas
    .sort((a, b) => a.data.orden - b.data.orden)
    .map((entrada) => ({ clave: entrada.id.slice(locale.length + 1), entrada }));
};

/** Número de orden con dos cifras: 01, 02… */
export const dosCifras = (n: number): string => String(n).padStart(2, '0');
