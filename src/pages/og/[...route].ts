// Imágenes Open Graph generadas en build con astro-og-canvas (CanvasKit, sin servicios externos).
// Una tarjeta local de 1200×630 por página indexable e idioma.
import { OGImageRoute } from 'astro-og-canvas';
import { LOCALES } from '../../i18n/rutas';
import { textos } from '../../i18n/ui';
import { proyectosDe } from '../../proyectos';

interface PaginaOg {
  titulo: string;
  descripcion: string;
}

const paginas: Record<string, PaginaOg> = {};
for (const locale of LOCALES) {
  const t = textos(locale);
  paginas[`${locale}/portada`] = {
    titulo: t.portada.frase,
    descripcion: 'pabsalme.com',
  };
  for (const pagina of ['metodo', 'trayectoria', 'contacto'] as const) {
    paginas[`${locale}/${pagina}`] = { titulo: t[pagina].titulo, descripcion: t[pagina].tituloPagina };
  }
  // En los casos, el nombre del proyecto y lo que se descubrió.
  for (const { clave, entrada } of await proyectosDe(locale)) {
    paginas[`${locale}/${clave}`] = {
      titulo: entrada.data.hallazgo,
      descripcion: entrada.data.titulo,
    };
  }
}

// Fuentes locales (Inter, OFL): sin ellas, astro-og-canvas descarga una fuente de internet.
const FUENTES = ['./src/assets/fonts/Inter_400Regular.ttf', './src/assets/fonts/Inter_700Bold.ttf'];

export const { getStaticPaths, GET } = await OGImageRoute({
  pages: paginas,
  getImageOptions: (_ruta, pagina: PaginaOg) => ({
    // Evita dejar la última palabra o una cifra con su unidad solas en una línea.
    title: pagina.titulo.replace(/ ([^ ]+)$/, '\u00a0$1'),
    description: pagina.descripcion,
    // La franja es una exportación de la firma y el nombre a tamaño final. Solo se distribuyen píxeles.
    logo: { path: './src/assets/firma-og.png' },
    bgGradient: [[250, 245, 232]],
    padding: 60,
    fonts: FUENTES,
    font: {
      title: {
        families: ['Inter'],
        weight: 'Bold',
        size: 54,
        lineHeight: 1.07,
        color: [25, 42, 175],
      },
      description: {
        families: ['Inter'],
        weight: 'Normal',
        size: 31,
        lineHeight: 1.2,
        color: [18, 23, 53],
      },
    },
  }),
});
