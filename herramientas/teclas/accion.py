"""Dirección y poses. Ejes de Blender: x derecha, y fondo, z altura."""

import argparse
from math import atan, degrees
from pathlib import Path

import bpy
import numpy as np
from bpy_extras.object_utils import world_to_camera_view
from mathutils import Matrix, Vector
from PIL import Image
from taller import (
    bezier,
    cara,
    casco,
    chispa,
    estudio,
    giro,
    guante,
    leyenda,
    marco,
    paleta,
    tubo,
    zapato,
)


def pose(f, *claves):
    """Hermite por canales, sin pasar de los extremos de una pose a otra."""

    def tangente(anterior, actual, siguiente):
        if anterior[0] == actual[0] or actual[0] == siguiente[0]:
            return 0
        a = (actual[1] - anterior[1]) / (actual[0] - anterior[0])
        b = (siguiente[1] - actual[1]) / (siguiente[0] - actual[0])
        return 2 * a * b / (a + b) if a * b > 0 else 0

    if f <= claves[0][0]:
        return claves[0][1:]
    if f >= claves[-1][0]:
        return claves[-1][1:]
    i = next(i for i, c in enumerate(claves) if c[0] >= f)
    a, b = claves[i - 1 : i + 1]
    d = b[0] - a[0]
    t = (f - a[0]) / d
    pre = claves[max(i - 2, 0)]
    pos = claves[min(i + 1, len(claves) - 1)]
    salida = []
    for j in range(1, len(a)):
        c0, c1, c2, c3 = [(c[0], c[j]) for c in (pre, a, b, pos)]
        entrada = tangente(c0, c1, c2)
        fin = tangente(c1, c2, c3)
        salida.append(
            a[j]
            + (b[j] - a[j]) * t * t * (3 - 2 * t)
            + d * t * (1 - t) * ((1 - t) * entrada - t * fin)
        )
    return salida


# Fotograma, desplazamiento lateral, elevación del cuerpo, inclinación, cabeceo, giro.
AZUL = (
    (0, 0, 0, 13, 5, 11),
    (3, -0.041, -0.078, 6, 8, 8),
    (7, 0.049, 0.072, 16, 2, 17),
    (9, 0.044, 0.049, 14, 3, 17),
    (13, -0.09, -0.214, -3, 9, 8),
    (15, -0.034, -0.070, 2, 7, 9),
    (19, -0.009, 0.295, 12, 1, 11),
    (21, -0.012, 0.328, 10, 0, 10),
    (24, -0.091, 0.182, -5, -2, 7),
    (27, -0.078, -0.211, -3, 8, 4),
    (31, 0.038, 0.064, 9, 1, 15),
    (35, 0.010, 0.013, 8, 0, 16),
    (39, 0.041, 0.030, 12, 4, 17),
    (44, -0.021, -0.066, 6, 7, 10),
    (48, 0.010, 0.022, 15, 4, 12),
    (53, 0, 0, 13, 5, 11),
)
NARANJA = (
    (0, 0, 0, -8, 5, -11),
    (5, 0.033, 0.043, 0, 0, -8),
    (9, -0.043, -0.035, -12, 6, -14),
    (12, 0.055, -0.187, 1, 9, -5),
    (14, 0.051, -0.112, 4, 7, -5),
    (18, 0.018, 0.315, -12, 0, -11),
    (20, 0.012, 0.400, -10, -2, -10),
    (24, 0.096, 0.263, 6, -3, -6),
    (28, 0.095, -0.172, 2, 9, -6),
    (32, -0.017, 0.081, -8, 0, -14),
    (36, -0.011, 0.023, -7, -1, -14),
    (41, -0.062, 0.008, -12, 3, -18),
    (46, 0.027, -0.051, -3, 7, -9),
    (50, -0.006, 0.012, -9, 4, -12),
    (53, 0, 0, -8, 5, -11),
)

# Fotograma, centro del guante (x, z), rotación, apertura de dedos.
# El encuentro se mantiene dos fotogramas, con las palmas de perfil.
CHOCAR_AZUL = (
    (0, -0.19, 1.676, 2, 0),
    (3, -0.264, 1.523, -19, 0),
    (7, -0.127, 1.917, 12, 0.09),
    (9, -0.133, 1.867, 6, 0),
    (13, -0.456, 1.157, -17, 0.12),
    (15, -0.463, 1.417, -15, 0.83),
    (17, -0.436, 1.94, -10, 1),
    (19, -0.268, 2.305, 0, 1),
    (20, -0.269, 2.33, 0, 1),
    (23, -0.477, 1.98, 16, 1),
    (27, -0.478, 0.886, 88, 0.37),
    (31, -0.321, 1.376, 21, 0.49),
    (35, -0.236, 1.464, 14, 0.22),
    (40, -0.156, 1.723, 5, 0),
    (44, -0.226, 1.579, -11, 0),
    (48, -0.183, 1.716, 5, 0),
    (53, -0.19, 1.676, 2, 0),
)
CHOCAR_NARANJA = (
    (0, 0.192, 0.742, -152, 0),
    (5, 0.13, 0.872, -130, 0.07),
    (9, 0.334, 1.148, -28, 0.51),
    (12, 0.321, 1.04, 13, 0.78),
    (14, 0.291, 1.251, 19, 1),
    (17, 0.204, 1.948, 8, 1),
    (19, -0.016, 2.305, 0, 1),
    (20, -0.015, 2.33, 0, 1),
    (23, 0.213, 1.93, -20, 1),
    (28, 0.304, 0.723, -134, 0.14),
    (32, 0.201, 1.025, -130, 0.35),
    (36, 0.159, 0.914, -135, 0.34),
    (42, 0.21, 0.835, -153, 0.0),
    (46, 0.17, 0.691, -162, 0.0),
    (51, 0.199, 0.755, -149, 0),
    (53, 0.192, 0.742, -152, 0),
)
APOYO_AZUL = (
    (0, -2.623, 0.96, 224, 0),
    (7, -2.56, 1.04, 235, 0),
    (13, -2.53, 0.709, 211, 0.13),
    (19, -2.824, 1.15, 207, 0.78),
    (23, -2.910, 1.544, 253, 1),
    (27, -2.813, 0.693, 203, 0.25),
    (32, -2.626, 1.054, 223, 0.09),
    (42, -2.583, 1.006, 231, 0),
    (46, -2.66, 0.902, 216, 0),
    (53, -2.623, 0.96, 224, 0),
)
APOYO_NARANJA = (
    (0, 2.77, 0.755, -188, 0),
    (6, 2.785, 0.909, -169, 0.13),
    (12, 2.541, 0.765, -221, 0),
    (18, 2.863, 1.086, -212, 0.81),
    (22, 2.882, 1.465, -255, 1),
    (28, 2.850, 0.796, -214, 0.53),
    (33, 2.641, 1.028, -209, 0),
    (42, 2.744, 0.781, -182, 0),
    (48, 2.784, 0.774, -191, 0),
    (53, 2.77, 0.755, -188, 0),
)


def expresion(f, azul):
    if azul:
        mirada = pose(
            f,
            (0, 0.80, 0.05),
            (5, 0.80, 0.0),
            (7, 1, 0.80),
            (10, 0.97, 0.38),
            (15, 1, 0.07),
            (19, 0.93, 0.73),
            (23, 0.8, 1.18),
            (34, 0.68, 1.16),
            (39, 0.94, 0.64),
            (43, 0.76, 0.12),
            (53, 0.80, 0.05),
        )
        (ojo,) = pose(
            f, (0, 1), (11, 1), (13, 0), (14, 0), (16, 1), (25, 1), (27, 0), (28, 0), (30, 1)
        )
        (boca,) = pose(
            f,
            (0, 1),
            (6, 1.12),
            (12, 0.10),
            (16, 1.14),
            (22, 1.17),
            (23, -1),
            (26, -1),
            (27, 0),
            (29, 0),
            (30, -0.83),
            (35, -0.8),
            (37, 1.20),
            (43, 0.74),
            (53, 1),
        )
        return mirada, (ojo, ojo), boca
    mirada = pose(
        f,
        (0, -0.8, 0.05),
        (4, -0.94, 0.78),
        (8, -0.89, 0.65),
        (12, -0.77, 0.23),
        (17, -0.98, 0.72),
        (24, -0.81, 1.14),
        (33, -0.74, 1.13),
        (40, -0.92, 0.42),
        (47, -0.68, 0.15),
        (53, -0.8, 0.05),
    )
    (ojo,) = pose(
        f,
        (0, 1),
        (2, 0),
        (3, 0),
        (5, 1),
        (17, 1),
        (19, 0),
        (21, 0),
        (23, 1),
        (26, 1),
        (28, 0),
        (30, 1),
    )
    (guino,) = pose(f, (0, 1), (40, 1), (42, 0), (44, 0), (46, 1))
    (boca,) = pose(
        f,
        (0, 0),
        (4, 0),
        (5, -0.8),
        (7, -0.8),
        (9, 0),
        (13, 0),
        (17, 1.25),
        (23, 0.95),
        (24, -0.92),
        (27, -0.9),
        (28, 0),
        (30, 1),
        (37, 1),
        (42, 0.1),
        (53, 0),
    )
    return mirada, (ojo, ojo * guino), boca


def brazo(f, azul, s, base, x, h, m):
    # El hombro acompaña al cuerpo. La mano tiene su propio recorrido para que
    # las palmas coincidan en el espacio aunque cada personaje salte a su ritmo.
    dentro = s == (1 if azul else -1)
    if dentro:
        claves = CHOCAR_AZUL if azul else CHOCAR_NARANJA
        fondo = -0.962 if azul else -1.051
    else:
        claves = APOYO_AZUL if azul else APOYO_NARANJA
        fondo = -0.992 if azul else -0.974
    u, z, angulo, abrir = pose(f, *claves)
    (palma,) = pose(f, (0, 0), (12, 0), (17, 1), (21, 1), (26, 0)) if dentro else (0,)
    (indice,) = pose(f, (0, 1), (8, 1), (12, 0), (32, 0), (38, 1)) if dentro and azul else (0,)
    mano = (
        marco((u, fondo - (1 + fondo) * palma, z), y=angulo)
        @ giro(z=-s * 67 * palma)
        @ Matrix.Diagonal((s, 1, 1, 1))
    )
    a = base @ Vector((s * (x - 0.149), -0.198, (0.37 if dentro and not azul else 0.47) * h))
    b = mano @ Vector((0, 0, -0.124))
    if dentro:
        c1 = a + Vector((s * (0.473 - 0.169 * palma), -0.443, -0.148 + 0.53 * palma))
        c2 = b + Vector(
            (
                s * (0.133 - 0.141 * palma),
                -0.152 + 0.247 * palma,
                max(-0.48, min(0.28, a.z - b.z - 0.21)),
            )
        )
    else:
        c1 = a + Vector((s * (0.62 - 0.09 * abrir), -0.084, -0.12))
        c2 = b + Vector((s * (0.224 - 0.324 * abrir), 0.148, 0.248 - 0.315 * abrir))
    tubo(Matrix.Identity(4), bezier(a, c1, c2, b), 0.071, m['tinta'])
    guante(mano, m, abrir, indice)


def pierna(f, azul, s, cx, x, base, sombras, m, tono):
    # Pies plantados hasta el despegue, con una parábola distinta para cada apoyo.
    lado = 1 if azul else -1
    dentro = s == lado
    desde = (16 if azul else 15) - (0 if dentro else 1)
    hasta = (26 if azul else 27) + (0 if dentro else 1)
    t = max(0, min(1, (f - desde) / (hasta - desde)))
    salto = 4 * t * (1 - t)
    altura = salto * (0.246 if dentro else 0.392)
    px = cx + s * (x * 0.442 + salto * (0.037 if dentro else 0.205))
    py = -0.51 + 0.087 * s * lado + salto * (-0.18 if dentro else 0.31)
    tobillo = (px, py, altura)
    a = base @ Vector((s * x * 0.392, -0.324, 0.079))
    b = Vector(tobillo) + Vector((0, 0.068, 0.215))
    tubo(Matrix.Identity(4), [a, b], 0.082, m['tinta'])
    zapato(
        marco(tobillo, x=salto * (-17 if dentro else 20), y=salto * s * 17, z=s * 12 + lado * 7),
        m,
        tono,
    )
    apoyo = (1 - salto) ** 2
    sombras.extend(
        [
            ((px, py - 0.175, 0), 0.163, 0.16, 0.43 * apoyo),
            ((px, py, 0), 0.192, 0.237, 0.42 * apoyo),
            ((px, py, 0), 0.335 + 0.12 * salto, 0.328, 0.19 - 0.09 * salto),
        ]
    )


def personaje(azul, m, f, sombras):
    x, y, h = (1.01, 0.902, 1.41) if azul else (1.214, 0.875, 1.196)
    tono = m['azul' if azul else 'naranja']
    cx = -1.584 if azul else 1.35
    cz = 0.698 if azul else 0.652
    dx, dz, ladeo, cabeceo, rot = pose(f, *(AZUL if azul else NARANJA))
    base = marco((cx + dx, 0, cz + dz + h * 0.5), cabeceo, ladeo, rot) @ marco((0, 0, -h * 0.5))
    casco(base, x, y, h, tono)
    leyenda(base @ marco((0, 0, h)), azul, m['crema'])
    z = h * 0.509
    pendiente = 0.117 / (h - 0.350)
    frente = base @ marco((0, -y + 0.016 + (z - 0.228) * pendiente, z), x=-degrees(atan(pendiente)))
    cara(frente, azul, m, *expresion(f, azul))
    sombras.append(((cx + dx, -0.254, 0), x * 0.72, 0.465, 0.165 - 0.12 * dz))
    for s in (-1, 1):
        pierna(f, azul, s, cx, x, base, sombras, m, tono)
        brazo(f, azul, s, base, x, h, m)


def chispas(f, m):
    if not 19 <= f <= 40:
        return
    x, z, r, rot = pose(
        f,
        (19, -0.141, 2.67, 0.091, -33),
        (22, -0.154, 2.995, 0.409, -17),
        (25, -0.16, 3.036, 0.342, 10),
        (29, -0.033, 3.045, 0.381, 27),
        (33, -0.012, 2.874, 0.265, 39),
        (36, -0.063, 2.645, 0.192, 78),
        (38, -0.045, 2.252, 0.115, 97),
        (39, -0.026, 2.198, 0.168, 109),
        (41, -0.037, 2.084, 0, 135),
    )
    chispa(marco((x, -1.016, z), x=66) @ giro(y=rot * 0.177, z=rot), r, m['estrella'])
    for signo, inicio, fin in [(1, 20, 33), (-1, 21, 30)]:
        t = (f - inicio) / (fin - inicio)
        if 0 < t < 1:
            centro = (x + signo * (0.336 + 0.28 * t), -1.066, z + signo * 0.168 + 0.21 * t)
            chispa(marco(centro, x=66) @ giro(z=rot - 32 * t), 0.151 * (4 * t * (1 - t)), m['miel'])


def dibujar(f, escena, destino):
    m = paleta()
    bpy.ops.mesh.primitive_plane_add(size=200)
    papel = bpy.context.object
    papel.data.materials.append(m['papel'])
    papel.visible_camera = False
    sombras = []
    personaje(True, m, f, sombras)
    personaje(False, m, f, sombras)
    chispas(f, m)
    escena.render.filepath = str(destino / f'{f:02d}.png')
    bpy.ops.render.render(write_still=True)
    sombras_contacto(escena, sombras)


def sombras_contacto(escena, sombras):
    # Proyección de los apoyos sobre el plano, con penumbra sin ruido.
    imagen = Image.open(escena.render.filepath)
    w, h = imagen.size
    escala = w / escena.camera.data.ortho_scale
    y, x = np.ogrid[:h, :w]
    alfa = np.zeros((h, w))
    for pos, rx, ry, opacidad in sombras:
        centro = world_to_camera_view(escena, escena.camera, Vector(pos))
        d = ((x - w * centro.x) / (rx * escala)) ** 2 + (
            (y - h * (1 - centro.y)) / (ry * escala * 0.407)
        ) ** 2
        alfa += opacidad * np.exp(-0.5 * d)
    limite = np.minimum(np.minimum(x, w - x - 1), np.minimum(y, h - y - 1))
    alfa *= np.clip(limite / (0.035 * w), 0, 1)
    sombra = Image.new('RGBA', (w, h), '#402949')
    sombra.putalpha(Image.fromarray((255 * np.clip(alfa, 0, 1)).astype('uint8')))
    Image.alpha_composite(sombra, imagen).save(escena.render.filepath)


if __name__ == '__main__':
    args = argparse.ArgumentParser()
    args.add_argument('--salida', type=Path, default=Path('mockups/teclas/render'))
    args.add_argument('--ancho', type=int, default=960)
    args.add_argument('--muestras', type=int, default=40)
    args.add_argument('--metal', action='store_true')
    args.add_argument(
        'fotos',
        nargs='*',
        type=int,
        default=range(54),
        help='Fotogramas del 0 al 53. Por defecto se renderizan todos.',
    )
    op = args.parse_args()
    op.salida.mkdir(parents=True, exist_ok=True)
    for f in op.fotos:
        escena = estudio(op.ancho, op.ancho // 2, op.muestras, op.metal)
        dibujar(f, escena, op.salida.resolve())
