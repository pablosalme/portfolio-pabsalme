import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Cada caso práctico es un fichero por idioma: src/content/proyectos/<idioma>/<clave>.md.
// La clave (nombre del fichero) une las dos traducciones; el slug de cada idioma está en src/i18n/rutas.ts.

const cifra = z.object({
  /** Valor tal y como se muestra, con su unidad si la lleva: "484", "8 ms", "−14 LUFS". */
  valor: z.string().min(1),
  /** Valor anterior, si la cifra es un antes y después: se pinta «antes → valor». */
  antes: z.string().min(1).optional(),
  /** Qué mide. */
  etiqueta: z.string().min(1),
  /** Fecha, periodo o matiz que hace falta para leer bien la cifra. */
  nota: z.string().min(1).optional(),
  /** Origen del dato, solo si en un mismo caso conviven cifras comprobadas y cifras de la documentación. */
  origen: z.enum(['comprobado', 'documentado']).optional(),
  /** Si sale en la fila del proyecto en la portada. */
  portada: z.boolean().default(false),
});

const proyectos = defineCollection({
  loader: glob({ pattern: '{es,en}/*.md', base: './src/content/proyectos' }),
  schema: z.object({
    /** Nombre del proyecto. */
    titulo: z.string().min(1),
    /** Qué es, en pocas palabras. */
    subtitulo: z.string().min(1),
    /** Resumen de una línea: portada, meta description e imagen OG. */
    resumen: z.string().min(1).max(160),
    /** Estado en dos o tres palabras, para la portada. */
    estadoCorto: z.string().min(1),
    /** Estado real del proyecto, con fecha si hace falta. */
    estado: z.string().min(1),
    /** Tecnologías o piezas del sistema. */
    stack: z.array(z.string().min(1)).min(1),
    /** Qué problema resuelve, un párrafo por elemento. */
    problema: z.array(z.string().min(1)).min(1),
    /** Qué hizo Pablo, una acción por elemento. */
    papel: z.array(z.string().min(1)).min(1),
    /** Quién escribió el código. Obligatorio: la autoría se dice siempre. */
    autoria: z.string().min(1),
    /** Diagrama de flujo opcional: pasos en orden. */
    flujo: z
      .object({
        pie: z.string().min(1),
        pasos: z.array(z.object({ titulo: z.string().min(1), detalle: z.string().min(1) })).min(2),
      })
      .optional(),
    /** Figura propia del caso, si no basta con un flujo. */
    figura: z.enum(['orquestadores', 'autopilot']).optional(),
    /** Decisiones técnicas, cada una con su porqué. */
    decisiones: z.array(z.object({ titulo: z.string().min(1), texto: z.string().min(1) })).min(1),
    /** Cifras reales. Toda cifra lleva su fecha, aquí o en su nota. */
    cifras: z.object({
      /** Fecha de medición común (AAAA-MM-DD), si todas comparten una. */
      fecha: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
      intro: z.string().min(1).optional(),
      lista: z.array(cifra).min(1),
    }),
    /** Apartado extra opcional, con ejemplos numerados. */
    ejemplos: z
      .object({
        titulo: z.string().min(1),
        intro: z.string().min(1).optional(),
        lista: z.array(z.object({ titulo: z.string().min(1), texto: z.string().min(1) })).min(1),
      })
      .optional(),
    /** Lo que no está verificado o conviene leer con cuidado. Obligatorio. */
    limites: z.array(z.string().min(1)).min(1),
    /** Enlaces públicos. Solo URLs reales y completas. */
    enlaces: z.array(z.object({ etiqueta: z.string().min(1), url: z.url() })).default([]),
    /** Orden ascendente en los listados. */
    orden: z.number().int(),
    /** Fecha del proyecto (AAAA-MM-DD). */
    fecha: z.coerce.date(),
  }),
});

export const collections = { proyectos };
