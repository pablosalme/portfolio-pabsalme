"""Modelado y estudio de sobremesa. Todas las dimensiones están en unidades de escena."""

from math import cos, pi, radians, sin

import bpy
from mathutils import Euler, Matrix, Vector


def color(hexadecimal):
    def lineal(valor):
        v = int(valor, 16) / 255
        return v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4

    return tuple(lineal(hexadecimal[i : i + 2]) for i in (0, 2, 4)) + (1,)


def material(nombre, tono, rugosidad=0.35, brillo=0.35, laca=0.0, luz=0.0):
    m = bpy.data.materials.new(nombre)
    m.use_nodes = True
    p = m.node_tree.nodes.get('Principled BSDF').inputs
    p['Base Color'].default_value = color(tono)
    p['Roughness'].default_value = rugosidad
    p['Specular IOR Level'].default_value = brillo
    p['Coat Weight'].default_value = laca
    p['Coat Roughness'].default_value = 0.24
    p['Emission Color'].default_value = color(tono)
    p['Emission Strength'].default_value = luz
    return m


def paleta():
    guante = material('Marfil', 'F9F2E6', 0.40, luz=0.038)
    nodos = guante.node_tree.nodes
    enlaces = guante.node_tree.links
    canto = nodos.new('ShaderNodeFresnel')
    canto.inputs['IOR'].default_value = 1.59
    tinte = nodos.new('ShaderNodeMixRGB')
    tinte.inputs[1].default_value = color('FFF4DF')
    tinte.inputs[2].default_value = color('82453A')
    enlaces.new(canto.outputs[0], tinte.inputs[0])
    enlaces.new(tinte.outputs[0], nodos.get('Principled BSDF').inputs['Base Color'])
    return {
        'azul': material('Cobalto', '0F20C2', 0.315, 0.245, 0.11),
        'naranja': material('Mandarina', 'FF5016', 0.32, 0.28, 0.14),
        'suela': material('Goma', 'F9EED6', 0.53),
        'guante': guante,
        'crema': material('Leyenda', 'FFF8E7', 0.36, luz=0.09),
        'ojo': material('Esmalte', 'FFFDF2', 0.28),
        'pupila': material('Pupila', '090D23', 0.20, 0.17, 0.05),
        'destello': material('Punto de luz', 'FFFFFF', 0.28, luz=1.5),
        'tinta': material('Tinta', '101535', 0.38, 0.20),
        'boca': material('Boca', '080B25', 0.55, 0.08),
        'lengua': material('Lengua', 'FF755E', 0.42, luz=0.14),
        'coral': material('Rubor', 'FF856F', 0.46),
        'teja': material('Rubor intenso', 'DA301F', 0.46),
        'estrella': material('Chispa', 'FF5E17', 0.245, 0.37, 0.30, 0.11),
        'miel': material('Miel', 'FFA222', 0.24, 0.38, 0.32, 0.09),
        'papel': material('Papel', 'DCD1C2', 0.78, 0.08),
    }


def giro(x=0, y=0, z=0):
    return Euler(tuple(map(radians, (x, y, z))), 'XYZ').to_matrix().to_4x4()


def marco(pos, x=0, y=0, z=0):
    return Matrix.Translation(Vector(pos)) @ giro(x, y, z)


def situar(objeto, sistema, acabado):
    objeto.matrix_world = sistema
    objeto.data.materials.append(acabado)
    return objeto


def malla(nombre, puntos, caras, sistema, acabado, suave=True):
    datos = bpy.data.meshes.new(nombre)
    datos.from_pydata(puntos, [], caras)
    datos.update()
    if suave:
        datos.polygons.foreach_set('use_smooth', [True] * len(datos.polygons))
    obj = bpy.data.objects.new(nombre, datos)
    bpy.context.collection.objects.link(obj)
    return situar(obj, sistema, acabado)


def bola(sistema, pos, radios, acabado, giro_y=0):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=32, ring_count=20)
    obj = bpy.context.object
    obj.data.polygons.foreach_set('use_smooth', [True] * len(obj.data.polygons))
    return situar(obj, sistema @ marco(pos, y=giro_y) @ Matrix.Diagonal((*radios, 1)), acabado)


def tubo(sistema, puntos, radio, acabado):
    datos = bpy.data.curves.new('Trazo', 'CURVE')
    datos.dimensions = '3D'
    datos.bevel_depth = radio
    datos.bevel_resolution = 5
    datos.use_fill_caps = True
    spline = datos.splines.new('POLY')
    spline.points.add(len(puntos) - 1)
    for v, p in zip(spline.points, puntos):
        v.co = (*p, 1)
    obj = bpy.data.objects.new('Trazo', datos)
    bpy.context.collection.objects.link(obj)
    return situar(obj, sistema, acabado)


def bezier(a, b, c, d, pasos=24):
    a, b, c, d = map(Vector, (a, b, c, d))
    return [
        a * (1 - t) ** 3 + b * (3 * t * (1 - t) ** 2) + c * (3 * t * t * (1 - t)) + d * t**3
        for t in (i / pasos for i in range(pasos + 1))
    ]


def secciones(nombre, sistema, aros, acabado):
    """Une perfiles horizontales, recorridos en sentido antihorario desde arriba."""
    n = len(aros[0])
    puntos = [v for aro in aros for v in aro]
    caras = [tuple(reversed(range(n)))]
    for j in range(len(aros) - 1):
        for i in range(n):
            a = j * n + i
            b = j * n + (i + 1) % n
            caras.append((a, b, b + n, a + n))
    caras.append(tuple(range(len(puntos) - n, len(puntos))))
    return malla(nombre, puntos, caras, sistema, acabado)


def contorno(x, y, r, z, hueco=0):
    puntos = []
    for sx, sy, k in ((1, 1, 0), (-1, 1, 1), (-1, -1, 2), (1, -1, 3)):
        for i in range(13):
            a = (k + i / 12) * pi / 2
            puntos.append((sx * (x - r) + r * cos(a), sy * (y - r) + r * sin(a)))
        for i in range(1, 12):
            t = 1 - i / 6
            puntos.append((sx * x, sy * t * (y - r)) if k % 2 else (sx * t * (x - r), sy * y))
    return [(u, v, z + hueco * v * v) for u, v in puntos]


def casco(base, x, y, h, acabado):
    # Pie redondeado, paredes inclinadas, hombro continuo y cuna cóncava.
    perfiles = [
        (0.105, 0.105, 0.195, 0.000, 0.0),
        (0.065, 0.065, 0.222, 0.008, 0.0),
        (0.027, 0.027, 0.253, 0.032, 0.0),
        (0.005, 0.005, 0.271, 0.069, 0.0),
        (0.000, 0.000, 0.278, 0.107, 0.0),
        (0.004, 0.004, 0.279, 0.151, 0.0),
        (0.018, 0.016, 0.280, 0.228, 0.0),
        (0.179, 0.133, 0.256, h - 0.152, 0.06),
        (0.192, 0.142, 0.251, h - 0.102, 0.077),
        (0.213, 0.163, 0.245, h - 0.058, 0.086),
        (0.245, 0.195, 0.236, h - 0.026, 0.09),
        (0.283, 0.233, 0.217, h - 0.006, 0.09),
        (0.327, 0.277, 0.193, h, 0.09),
        (0.360, 0.310, 0.175, h, 0.09),
    ]
    aros = [contorno(x - dx, y - dy, r, z, curva) for dx, dy, r, z, curva in perfiles]
    for i in range(1, 10):
        k = 1 - i / 10
        aros.append(contorno((x - 0.36) * k, (y - 0.31) * k, 0.175 * k, h, 0.09))
    secciones('Tecla', base, aros, acabado)


def trazo_plano(base, puntos, radio, acabado):
    """Trazo redondo en relieve, fundido sobre la concavidad de la tecla."""
    puntos = list(map(Vector, puntos))
    tangentes = [
        (puntos[min(i + 1, len(puntos) - 1)] - puntos[max(i - 1, 0)]).normalized()
        for i in range(len(puntos))
    ]
    filas = []
    for p, t in zip(puntos, tangentes):
        n = Vector((t.y, -t.x))
        filas.append([p + n * (radio * k) for k in (-1, 1)])
    vertices = [(*v, 0.009 + 0.09 * v.y**2) for fila in filas for v in fila]
    caras = [(i, i + 1, i + 3, i + 2) for i in range(0, len(vertices) - 2, 2)]
    obj = malla('Leyenda', vertices, caras, base, acabado)
    obj.modifiers.new('Altura', 'SOLIDIFY').thickness = 0.012
    for p in (puntos[0], puntos[-1]):
        bola(base, (p.x, p.y, 0.008 + 0.09 * p.y**2), (radio, radio, 0.011), acabado)


def leyenda(base, azul, acabado):
    if azul:
        curva = bezier((-0.252, 0.204), (-0.237, 0.498), (0.253, 0.491), (0.253, 0.228))
        curva += bezier((0.253, 0.228), (0.253, 0.037), (-0.013, 0.070), (-0.013, -0.091))[1:]
        trazo_plano(base, curva, 0.093, acabado)
        bola(base, (-0.013, -0.421, 0.024), (0.105, 0.105, 0.020), acabado)
    else:
        for a, b in [
            ((0.54, 0.33), (0.54, -0.135)),
            ((0.54, -0.135), (-0.53, -0.135)),
            ((-0.53, -0.135), (-0.217, 0.168)),
            ((-0.53, -0.135), (-0.217, -0.438)),
        ]:
            trazo_plano(base, bezier(a, a, b, b, 12), 0.096, acabado)


def cara(base, azul, m, mirada, parpado, sonrisa):
    mx, mz = mirada
    for signo, apertura in zip((-1, 1), parpado):
        x = signo * (0.296 if azul else 0.334)
        ojo = base @ marco((x, 0, 0.068))
        if apertura < 0.59:
            arco = bezier(
                (-0.129, -0.058, -0.017),
                (-0.070, -0.058, 0.106),
                (0.07, -0.058, 0.106),
                (0.129, -0.058, -0.017),
            )
            tubo(ojo, arco, 0.039, m['boca'])
        else:
            ojo = ojo @ Matrix.Diagonal((1, 1, apertura, 1))
            bola(ojo, (0, -0.025, 0), (0.170, 0.090, 0.235), m['ojo'])
            pupila = ojo @ marco((0.054 * mx - signo * 0.012, -0.097, 0.058 * mz))
            bola(pupila, (0, 0, 0), (0.108, 0.061, 0.160), m['pupila'])
            bola(pupila, (-0.030, -0.060, 0.063), (0.035, 0.013, 0.035), m['destello'])
        for i in range(2):
            bola(
                base,
                (x + signo * (0.17 + i * 0.075), -0.010, -0.135 + 0.014 * i),
                (0.025, 0.017, 0.051),
                m['coral' if azul else 'teja'],
                24,
            )

    boca = base @ marco((0, -0.025, -0.211 if 0 <= sonrisa < 0.25 else -0.184), y=0 if azul else -7)
    ancho = 0.161 if azul else 0.178
    curva = bezier(
        (-ancho + 0.017, 0, 0.006),
        (-0.082, -0.007, -0.130),
        (0.091, -0.007, -0.130),
        (ancho - 0.017, 0, 0.006),
    )
    if sonrisa < -0.01:
        bola(boca, (0, 0, -0.048), (0.070, 0.035, 0.074 - 0.033 * sonrisa), m['boca'])
    elif sonrisa < 0.25:
        tubo(boca, curva, 0.032, m['boca'])
        for p in (curva[0], curva[-1]):
            bola(boca, p, (0.032, 0.032, 0.032), m['boca'])
    else:
        puntos = []
        for i in range(33):
            t = i / 16 - 1
            r = (1 - t * t) ** 0.68
            puntos.extend(
                [(t * ancho, 0, -0.016 * r), (t * ancho, 0, -(0.08 + 0.111 * sonrisa) * r)]
            )
        obj = malla(
            'Sonrisa', puntos, [(i, i + 1, i + 3, i + 2) for i in range(0, 64, 2)], boca, m['boca']
        )
        obj.modifiers.new('Fondo', 'SOLIDIFY').thickness = 0.021
        bola(
            boca,
            (0, -0.008, -(0.06 + 0.08 * sonrisa)),
            (0.088, 0.011, 0.035 * sonrisa),
            m['lengua'],
        )


def zapato(base, m, acabado):
    # Suela redondeada y puntera acolchada.
    aros = [
        contorno(0.241 * k, 0.321 * k, 0.221 * k, z)
        for z, k in [
            (0, 0.78),
            (0.009, 0.92),
            (0.035, 0.99),
            (0.070, 1.0),
            (0.088, 0.96),
            (0.102, 0.88),
        ]
    ]
    secciones('Suela', base, aros, m['suela'])
    bola(base, (0, 0, 0.143), (0.231, 0.310, 0.140), acabado)
    bola(base, (0, 0.118, 0.193), (0.205, 0.192, 0.143), acabado)
    for y in (-0.128, -0.059):
        arco = bezier(
            (-0.103, y, 0.254),
            (-0.060, y - 0.014, 0.294),
            (0.060, y - 0.014, 0.294),
            (0.103, y, 0.254),
        )
        tubo(base, arco, 0.016, m['suela'])


def guante(base, m, abrir, indice=0):
    # La mano se modela desde la muñeca hacia los dedos en su +Z local.
    guante = m['guante']
    bola(base, (0, 0, -0.137), (0.144, 0.125, 0.081), m['suela'])
    bola(base, (0, 0, 0.013), (0.171, 0.134, 0.164), guante)
    for i in (-1, 0, 1):
        s = max(indice, abrir) if i == 1 else abrir
        bola(
            base,
            (i * (0.087 + 0.021 * s), -0.053 + 0.041 * s, 0.098 + 0.083 * s - abs(i) * 0.017),
            (0.077, 0.091, 0.099 + 0.064 * s),
            guante,
            i * (5 + 7 * s),
        )
    bola(
        base, (0.141 + 0.032 * abrir, -0.062, 0.009), (0.088, 0.091, 0.128), guante, 32 + 28 * abrir
    )


def chispa(base, radio, acabado):
    """Cuatro puntas curvas con vientre abombado, como la estrella de la firma."""
    perfil = []
    for i in range(80):
        a = i * pi / 40
        perfil.append((0.90 * cos(a) ** 3, sin(a) ** 3))
    aros = [
        [(x * s, y * s, z) for x, y in perfil]
        for s, z in (
            (0.21, -0.18),
            (0.70, -0.13),
            (0.97, -0.055),
            (1, 0),
            (0.97, 0.055),
            (0.70, 0.13),
            (0.21, 0.18),
        )
    ]
    secciones('Chispa', base @ Matrix.Scale(radio, 4), aros, acabado)


def estudio(ancho, alto, muestras, metal):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    escena = bpy.context.scene
    escena.render.engine = 'CYCLES'
    escena.render.threads_mode = 'FIXED'
    escena.render.threads = 7
    escena.cycles.max_bounces = 5
    escena.cycles.samples = muestras
    escena.cycles.use_denoising = True
    escena.cycles.use_adaptive_sampling = False
    if metal:
        prefs = bpy.context.preferences.addons['cycles'].preferences
        prefs.compute_device_type = 'METAL'
        prefs.get_devices()
        for d in prefs.devices:
            d.use = d.type == 'METAL'
        escena.cycles.device = 'GPU'

    escena.render.resolution_x = ancho
    escena.render.resolution_y = alto
    escena.render.resolution_percentage = 100
    escena.render.film_transparent = True
    escena.render.image_settings.file_format = 'PNG'
    escena.render.image_settings.color_mode = 'RGBA'
    escena.view_settings.view_transform = 'Standard'
    escena.world = bpy.data.worlds.new('Estudio')
    escena.world.use_nodes = True
    fondo = escena.world.node_tree.nodes.get('Background')
    fondo.inputs['Color'].default_value = (0.86, 0.90, 1, 1)
    fondo.inputs['Strength'].default_value = 0.365

    def softbox(pos, energia, tam, tono, alto=None):
        bpy.ops.object.light_add(type='AREA', location=pos)
        luz = bpy.context.object
        luz.rotation_euler = (Vector((0, 0, 1)) - Vector(pos)).to_track_quat('-Z', 'Y').to_euler()
        luz.data.energy = energia
        luz.data.color = color(tono)[:3]
        luz.data.size = tam
        if alto:
            luz.data.shape = 'RECTANGLE'
            luz.data.size_y = alto
        else:
            luz.data.shape = 'DISK'

    softbox((-3.9, -4.1, 7.3), 415, 4.4, 'FFF2E5', 3.4)
    softbox((5.1, -3.2, 3.8), 129, 4.1, 'E4EDFF')
    softbox((0.4, 3.6, 6.4), 345, 5, 'FFF3DF', 2)
    softbox((4.8, 2.5, 2.7), 96, 1.0, 'FFE3D9', 3.6)
    bpy.ops.object.camera_add()
    camara = bpy.context.object
    camara.data.type = 'ORTHO'
    camara.data.ortho_scale = 6.76
    camara.matrix_world = marco((0, 0, 1.27), x=66) @ marco((0, 0, 12))
    escena.camera = camara
    return escena
