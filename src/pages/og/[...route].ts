// Imágenes Open Graph generadas en build con astro-og-canvas (CanvasKit, sin servicios externos).
// Salida, por idioma: /og/<idioma>/portada.png, metodo.png, trayectoria.png y <clave>.png (1200×630).
import { OGImageRoute } from 'astro-og-canvas';
import { SITIO } from '../../consts';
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
    titulo: SITIO.nombre,
    descripcion: t.portada.frases[1],
  };
  paginas[`${locale}/metodo`] = { titulo: t.metodo.tituloPagina, descripcion: t.metodo.titulo };
  paginas[`${locale}/trayectoria`] = {
    titulo: t.trayectoria.tituloPagina,
    descripcion: t.trayectoria.titulo,
  };
  // En los casos, el nombre del proyecto y lo que se descubrió.
  for (const { clave, entrada } of await proyectosDe(locale)) {
    paginas[`${locale}/${clave}`] = {
      titulo: entrada.data.titulo,
      descripcion: entrada.data.hallazgo,
    };
  }
}

// Fuentes locales (Inter, OFL): sin ellas, astro-og-canvas descarga una fuente de internet.
const FUENTES = ['./src/assets/fonts/Inter_400Regular.ttf', './src/assets/fonts/Inter_700Bold.ttf'];

export const { getStaticPaths, GET } = await OGImageRoute({
  pages: paginas,
  getImageOptions: (_ruta, pagina: PaginaOg) => ({
    title: pagina.titulo,
    description: pagina.descripcion,
    // Mismos colores que el tema oscuro del sitio.
    bgGradient: [[19, 20, 18]],
    border: { color: [140, 192, 224], width: 12, side: 'inline-start' },
    padding: 80,
    fonts: FUENTES,
    font: {
      title: { families: ['Inter'], weight: 'Bold', size: 68, color: [236, 235, 230], lineHeight: 1.15 },
      description: { families: ['Inter'], weight: 'Normal', size: 36, color: [168, 165, 156], lineHeight: 1.4 },
    },
  }),
});
