"""Empaqueta el cartel WebP y la secuencia de color y opacidad sincronizados."""

import argparse
import subprocess
from pathlib import Path

from PIL import Image

ANCHO = 480
ALTO = ANCHO // 2
PAPEL = '#FAF5E8'
FOTOGRAMAS = 54
ENTREGA = range(39, 44)
MARCA = (0, 0, 16, 16)


def comprobar_entrega(video):
    """Comprobar el color y la transparencia de la señal después de comprimir."""
    banda = subprocess.run([
        'ffmpeg', '-loglevel', 'error', '-i', str(video),
        '-vf', f'crop=16:{ALTO+16}:0:0', '-pix_fmt', 'rgb24', '-f', 'rawvideo', '-',
    ], check=True, stdout=subprocess.PIPE).stdout
    paso = 16 * (ALTO + 16) * 3
    if len(banda) != FOTOGRAMAS * paso:
        raise ValueError('Número de fotogramas inesperado en el vídeo.')
    for f in range(FOTOGRAMAS):
        pose = banda[f * paso:(f + 1) * paso]
        centro = (8 * 16 + 8) * 3
        azul = pose[centro + 2] - pose[centro] > 128
        if azul != (f in ENTREGA) or max(pose[ALTO * 16 * 3::3]) >= 5:
            raise ValueError(f'La señal de la estrella es incorrecta o visible en la pose {f}.')


def exportar(origen, salida):
    salida.mkdir(parents=True, exist_ok=True)
    datos = bytearray()
    for f in range(FOTOGRAMAS):
        with Image.open(origen / f'{f:02d}.png') as archivo:
            if archivo.width != 2 * archivo.height or archivo.mode != 'RGBA':
                raise ValueError(f'El fotograma {f} debe ser RGBA con proporción 2:1.')
            pose = archivo.resize((ANCHO, ALTO), Image.Resampling.LANCZOS)
            alfa = pose.getchannel('A').point(lambda a: 0 if a < 2 else 255 if a > 251 else a)
            pose.putalpha(alfa)
        if f == 0:
            pose.save(salida / 'reposo.webp', quality=87, method=6)
        # El mate crema evita grandes saltos de color bajo los bordes transparentes.
        color = Image.alpha_composite(Image.new('RGBA', pose.size, PAPEL), pose)
        # La esquina transparente lleva la señal de entrega en el color, sin tocar el alfa.
        if alfa.crop(MARCA).getbbox():
            raise ValueError(f'La pose {f} ocupa la esquina reservada a la señal.')
        if f in ENTREGA:
            color.paste((0, 0, 255, 255), MARCA)
        datos.extend(color.convert('RGB').tobytes())
        datos.extend(alfa.convert('RGB').tobytes())

    # fmt: off
    subprocess.run([
        'ffmpeg', '-hide_banner', '-loglevel', 'error', '-y',
        '-f', 'rawvideo', '-s', f'{ANCHO}x{ALTO*2}', '-pix_fmt', 'rgb24', '-r', '24',
        '-i', '-', '-an', '-c:v', 'libx264', '-threads', '4',
        '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p',
        '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709',
        '-preset', 'veryslow', '-crf', '22', '-movflags', '+faststart',
        str(salida / 'choque.mp4'),
    ], input=datos, check=True)
    # fmt: on
    comprobar_entrega(salida / 'choque.mp4')


if __name__ == '__main__':
    args = argparse.ArgumentParser()
    args.add_argument('--origen', type=Path, default=Path('mockups/teclas/render'))
    args.add_argument('--salida', type=Path, default=Path('public/media/teclas'))
    op = args.parse_args()
    exportar(op.origen, op.salida)
