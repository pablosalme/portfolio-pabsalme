// Máscara tramada del retrato: /media/foto/trama.png. Se genera al construir a partir de la foto, así
// que cambiar la foto la cambia sola. Sin foto no se emite nada.
import type { APIRoute, GetStaticPaths } from 'astro';
import { FOTO } from '../../../foto';
import { tramar } from '../../../trama';

export const getStaticPaths: GetStaticPaths = () => (FOTO ? [{ params: { trama: 'trama' } }] : []);

export const GET: APIRoute = async () => {
  if (!FOTO) return new Response(null, { status: 404 });
  const png = await tramar(FOTO.ruta);
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
