// Imágenes Open Graph generadas en build con astro-og-canvas (CanvasKit, sin servicios externos).
// Salida: /og/portada.png y /og/proyectos/<slug>.png (1200×630).
import { getCollection } from 'astro:content';
import { OGImageRoute } from 'astro-og-canvas';
import { SITIO } from '../../consts';

interface PaginaOg {
  titulo: string;
  descripcion: string;
}

const proyectos = await getCollection('proyectos');

const paginas: Record<string, PaginaOg> = {
  portada: { titulo: SITIO.nombre, descripcion: SITIO.lema },
  ...Object.fromEntries(
    proyectos.map((p) => [`proyectos/${p.id}`, { titulo: p.data.titulo, descripcion: p.data.resumen }]),
  ),
};

// Fuentes locales (Inter, OFL): sin ellas, astro-og-canvas descarga una fuente de internet.
const FUENTES = ['./src/assets/fonts/Inter_400Regular.ttf', './src/assets/fonts/Inter_700Bold.ttf'];

export const { getStaticPaths, GET } = await OGImageRoute({
  pages: paginas,
  getImageOptions: (_ruta, pagina: PaginaOg) => ({
    title: pagina.titulo,
    description: pagina.descripcion,
    bgGradient: [[17, 17, 16]],
    border: { color: [147, 180, 255], width: 12, side: 'inline-start' },
    padding: 80,
    fonts: FUENTES,
    font: {
      title: { families: ['Inter'], weight: 'Bold', size: 68, color: [245, 245, 244], lineHeight: 1.15 },
      description: { families: ['Inter'], weight: 'Normal', size: 36, color: [168, 162, 158], lineHeight: 1.4 },
    },
  }),
});
