// Tramado (dithering) del retrato de la portada, hecho al construir con sharp, que ya trae Astro.
// La salida es una máscara PNG: píxel blanco opaco donde la foto es clara y transparente donde es oscura.
// La pinta src/components/Foto.astro con dos colores del tema, así que vale para claro y oscuro.
import sharp from 'sharp';

/** Tamaño de la trama en píxeles. El retrato se enseña a este tamaño o a la mitad, nunca a escalas raras. */
export const TRAMA = { ancho: 176, alto: 220 } as const;

/**
 * Tramado de Atkinson: reparte seis octavos del error de cada píxel entre sus vecinos. Deja más
 * blanco y más negro limpios que Floyd-Steinberg, y a este tamaño la cara se lee mejor.
 */
export const tramar = async (rutaFoto: string): Promise<Buffer> => {
  const { ancho, alto } = TRAMA;
  const gris = await sharp(rutaFoto)
    .resize(ancho, alto, { fit: 'cover', position: 'centre' })
    .greyscale()
    .normalise()
    .raw()
    .toBuffer();

  // La foto es oscura: se aclaran las sombras para que el pelo y los hombros tengan trama y no sean una mancha.
  const luz = Float32Array.from(gris, (v) => 255 * (v / 255) ** 0.85);
  const salida = Buffer.alloc(ancho * alto * 4);
  const vecinos = [
    [1, 0],
    [2, 0],
    [-1, 1],
    [0, 1],
    [1, 1],
    [0, 2],
  ] as const;

  for (let y = 0; y < alto; y++) {
    for (let x = 0; x < ancho; x++) {
      const i = y * ancho + x;
      const valor = luz[i] ?? 0;
      const claro = valor >= 128;
      const error = (valor - (claro ? 255 : 0)) / 8;
      for (const [dx, dy] of vecinos) {
        const nx = x + dx;
        const ny = y + dy;
        if (nx >= 0 && nx < ancho && ny < alto) luz[ny * ancho + nx] = (luz[ny * ancho + nx] ?? 0) + error;
      }
      if (claro) salida.fill(255, i * 4, i * 4 + 4);
    }
  }

  return sharp(salida, { raw: { width: ancho, height: alto, channels: 4 } })
    .png({ palette: true, colours: 2, compressionLevel: 9 })
    .toBuffer();
};
