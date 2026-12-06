import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Cada fichero src/content/proyectos/<slug>.md es un caso práctico.
// El nombre del fichero (sin .md) es el slug de /proyectos/<slug>/.
const proyectos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/proyectos' }),
  schema: z.object({
    /** Título del proyecto. */
    titulo: z.string().min(1),
    /** Resumen de una línea: tarjeta de portada, meta description e imagen OG. */
    resumen: z.string().min(1).max(160),
    /** Qué problema resuelve. */
    problema: z.string().min(1),
    /** Qué hizo Pablo exactamente. */
    papel: z.string().min(1),
    /** Tecnologías usadas. */
    stack: z.array(z.string().min(1)).min(1),
    /** Decisiones técnicas, una por elemento. */
    decisiones: z.array(z.string().min(1)).min(1),
    /** Resultado o cifras. Opcional: si no hay datos reales, se omite. */
    resultado: z.string().min(1).optional(),
    /** Enlaces opcionales. Solo URLs reales y completas. */
    enlaces: z
      .object({
        codigo: z.url().optional(),
        demo: z.url().optional(),
        video: z.url().optional(),
      })
      .default({}),
    /** Si sale en la portada. */
    destacado: z.boolean().default(false),
    /** Orden ascendente en los listados. */
    orden: z.number().int(),
    /** Fecha del proyecto (AAAA-MM-DD). */
    fecha: z.coerce.date(),
  }),
});

export const collections = { proyectos };
