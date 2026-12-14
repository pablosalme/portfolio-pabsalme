import type { APIRoute } from 'astro';
import sharp from 'sharp';
import { ANCHOS_RETRATO } from '../../../consts';

export const getStaticPaths = () =>
  ANCHOS_RETRATO.map((ancho) => ({ params: { ancho: String(ancho) } }));

// Solo se generan al compilar. El WebP sin pérdida mantiene el crema idéntico al fondo de la portada.
export const GET: APIRoute = async ({ params }) => {
  const imagen = await sharp('public/media/foto/pablo.webp')
    .resize({ width: Number(params.ancho) })
    .webp({ lossless: true })
    .toBuffer();

  return new Response(new Uint8Array(imagen), { headers: { 'Content-Type': 'image/webp' } });
};
