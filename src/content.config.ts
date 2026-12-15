import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Cada caso práctico es un fichero por idioma: src/content/proyectos/<idioma>/<clave>.md.
// La clave (nombre del fichero) une las dos traducciones; el slug de cada idioma está en src/i18n/rutas.ts.

const dato = z.object({
  /** Valor tal y como se muestra, con su unidad si la lleva: "484", "8 ms", "−14 LUFS". */
  valor: z.string().min(1),
  /** Valor anterior, si el dato es un antes y después: se pinta «antes → valor». */
  antes: z.string().min(1).optional(),
  /** Nombre del dato. */
  etiqueta: z.string().min(1),
  /** Fecha, periodo o detalle que acompaña al dato. */
  nota: z.string().min(1).optional(),
  /** Qué mide. Obligatorio. */
  mide: z.string().min(1),
  /** Qué no mide. Obligatorio: ningún dato se publica sin su límite. */
  noMide: z.string().min(1),
  /** Origen, solo si en un mismo caso conviven datos comprobados y datos de la documentación. */
  origen: z.enum(['comprobado', 'documentado']).optional(),
});

const capitulo = z.object({
  margen: z.string().min(1),
  titulo: z.string().min(1),
});

const proyectos = defineCollection({
  loader: glob({ pattern: '{es,en}/*.md', base: './src/content/proyectos' }),
  schema: z.object({
    /** Nombre del proyecto. */
    titulo: z.string().min(1),
    /** Qué es, en pocas palabras. */
    subtitulo: z.string().min(1),
    /** Lo que se descubrió al hacerlo, para el índice, el caso siguiente y la tarjeta OG. */
    hallazgo: z.string().min(1).max(110),
    /** Resumen de una línea: entradilla, meta description e imagen OG. */
    resumen: z.string().min(1).max(160),
    /** El titular admite un solo trazo. La apertura usa «problema» y el cierre, el cuerpo Markdown. */
    cronica: z.object({
      antes: z.string().min(1),
      trazo: z.string().min(1),
      entrada: z.string().min(1).optional(),
      apertura: capitulo,
      cierre: capitulo,
    }),
    /** Repositorio en GitHub, si el proyecto tiene uno. */
    repo: z.url().optional(),
    /** El enlace al repositorio solo se pinta (en la portada y en el caso) si es público. */
    repoPublico: z.boolean().default(false),
    /** Tecnologías o piezas del sistema. */
    stack: z.array(z.string().min(1)).min(1),
    /** Un párrafo de apertura por elemento. Permite marcar fragmentos **en negrita**. */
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
    /** Lo que falló. Opcional: solo si hay un fallo documentado que contar. */
    fallos: z
      .object({
        intro: z.string().min(1).optional(),
        lista: z
          .array(
            z.object({
              titulo: z.string().min(1),
              texto: z.string().min(1),
              /** Cómo se detectó, si consta. */
              deteccion: z.string().min(1).optional(),
              /** Qué cambió después. */
              cambio: z.string().min(1).optional(),
            }),
          )
          .min(1),
      })
      .optional(),
    /** Evidencia: datos reales, cada uno con qué mide y qué no. */
    evidencia: z.object({
      /** Fecha de medición común (AAAA-MM-DD), si todos comparten una. */
      fecha: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
      intro: z.string().min(1).optional(),
      lista: z.array(dato).min(1),
    }),
    /** Lo que sigue sin verificar. Obligatorio. */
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
