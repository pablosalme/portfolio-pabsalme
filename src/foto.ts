// Retrato de la portada. Es opcional: si no hay fichero, ni se pinta ni se genera su trama.
import { existsSync } from 'node:fs';
import { join } from 'node:path';

const CARPETA = 'media/foto';
const CANDIDATAS = ['pablo.webp', 'pablo.jpg'];
const fichero = CANDIDATAS.find((nombre) => existsSync(join(process.cwd(), 'public', CARPETA, nombre)));

export const FOTO = fichero
  ? {
      /** Ruta pública del retrato. */
      url: `/${CARPETA}/${fichero}`,
      /** Ruta en disco, para tramarlo al construir. */
      ruta: join(process.cwd(), 'public', CARPETA, fichero),
      /** Ruta pública de la máscara tramada (src/pages/media/foto/[trama].png.ts). */
      trama: `/${CARPETA}/trama.png`,
    }
  : null;
