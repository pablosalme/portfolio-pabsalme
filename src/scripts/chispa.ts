import { animate } from 'motion/mini';

const SVG = 'http://www.w3.org/2000/svg';
let cancelarActual: (() => void) | undefined;

// El ancho del párrafo incluye el espacio en blanco al final de las líneas.
// Medir su contenido permite abrir el arco tanto como deje el texto de cada idioma.
function bordeDelTexto(entrada?: Element | null) {
  if (!entrada) return;
  const rango = document.createRange();
  rango.selectNodeContents(entrada);
  const lineas = rango.getClientRects();
  if (lineas.length) return Math.max(...Array.from(lineas, (linea) => linea.right));
}

function trazarVuelo(teclas: DOMRect, firma: DOMRect, portatil: SVGSVGElement) {
  const { left, top, width, height, bottom } = firma;
  const x = teclas.left + teclas.width / 2;
  // En el fotograma 39 la estrella se posa sobre el dedo de la tecla azul.
  const y = teclas.top + teclas.height * 0.37;
  const matriz = portatil.getScreenCTM();
  if (!matriz || !portatil.clientWidth || !portatil.clientHeight) return;
  if (!width || !height || !teclas.width || !teclas.height) return;

  // En B9, los puntos de contacto son la esquina de la tapa y el canto del teclado.
  // La matriz incluye tanto el giro de la firma como su escala en cada composición.
  const arriba = x > left + width * 0.7 && height < width * 0.38 && top > 32;
  const contacto = arriba ? new DOMPoint(339, 62) : new DOMPoint(300, 248);
  const { x: finX, y: finY } = contacto.matrixTransform(matriz);
  const distancia = Math.hypot(finX - x, finY - y);
  const tamano = Math.min(arriba ? 26 : 16, Math.max(11, width * 0.035));
  // Con zoom táctil solo se ve una parte de la ventana de composición.
  const vista = window.visualViewport;
  const inicioX = vista?.offsetLeft ?? 0;
  const inicioY = vista?.offsetTop ?? 0;
  const derecha = inicioX + (vista?.width ?? window.innerWidth);
  const abajo = inicioY + (vista?.height ?? window.innerHeight);
  const visible = (px: number, py: number) =>
    px > inicioX && px < derecha && py > inicioY && py < abajo;
  if (!visible(x, y) || !visible(finX, finY) || distancia < 40 || distancia > 1050) return;
  if (!arriba && y <= bottom) return;

  const seccion = portatil.closest('.presentacion');
  const retrato = seccion?.querySelector('.retrato')?.getBoundingClientRect();
  const ruta = ['M', x, y];
  if (arriba) {
    // Salir entre «probar» y los destellos, luego coronar el rótulo.
    const alto = Math.max(tamano, top - height * 0.31);
    ruta.push(
      'C', left + width * 0.98, bottom - height * 0.1,
      left + width * 0.9, top + height * 0.55, left + width * 0.84, top + height * 0.25,
      'C', left + width * 0.73, alto, left + width * 0.45, alto, finX, finY,
    );
  } else if (retrato && retrato.top >= teclas.bottom) {
    // En una columna la frase ocupa todo el ancho y la foto está debajo.
    // Doblar antes de llegar al texto y subir por el margen izquierdo.
    const lado = left / 2;
    const paso = bottom + Math.min(7, (y - bottom) * 0.05);
    const radio = Math.min(tamano, (x - lado) / 2, (y - paso) / 3);
    ruta.push(
      'C', x - radio, y - radio, lado, y + radio, lado, y - radio,
      'L', lado, paso + radio,
      'Q', lado, paso, lado + radio, paso,
      'Q', finX, paso, finX, finY,
    );
  } else {
    // Junto a la última línea, aprovechar primero el margen entre texto y retrato.
    const texto = bordeDelTexto(seccion?.querySelector('.frase, .entrada'));
    const margen = retrato?.width ? retrato.left - tamano * 0.6 : left + width * 0.59;
    const lado = Math.max(x, Math.min(margen, left + width * 0.63));
    const paso = bottom + Math.min(5, (y - bottom) * 0.045);
    // Cuanto más ancha es la línea, más cerrado debe ser el giro en su esquina.
    const hueco = lado - (texto ?? lado);
    const radio = Math.min(width * 0.1, (y - paso) * 0.44, Math.max(tamano, hueco));
    const libre = Math.max(0, hueco - tamano * 1.25);
    const arco = Math.min(radio, lado - x, libre);
    const giro = paso + radio + arco / 2;
    if (lado > x) {
      // Alcanzar el margen antes de subir si la última línea es la más larga.
      ruta.push(
        'C', lado - arco, y - radio * 0.12,
        lado, y + radio * 0.65 - arco * 0.82, lado, Math.max(giro, y - radio - arco),
      );
    }
    ruta.push(
      'L', lado, giro,
      'Q', lado, paso, lado - radio - arco, paso,
      'C', finX + width * 0.08, paso, finX - width * 0.025, paso - width * 0.05, finX, finY,
    );
  }
  return { ruta: ruta.join(' '), tamano, arriba, duracion: Math.min(650, 310 + distancia / 2) };
}

function crearChispa(tamano: number, ruta: string) {
  const svg = document.createElementNS(SVG, 'svg');
  svg.setAttribute('viewBox', '1215 118 97 105');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  const estrella = document.createElementNS(SVG, 'path');
  estrella.setAttribute('d', 'M1250 120 q27 45 60 39 q-42 14 -33 62 q-20 -44 -60 -40 q41 -14 33 -61Z');
  estrella.setAttribute('fill', '#ff572c');
  svg.append(estrella);
  Object.assign(svg.style, {
    position: 'fixed', top: '0', left: '0', width: `${tamano}px`, height: `${tamano}px`,
    pointerEvents: 'none', userSelect: 'none', zIndex: '2',
    offsetPath: `path("${ruta}")`, offsetRotate: '0deg', offsetAnchor: 'center',
  });
  return svg;
}

// El último tramo se encoge ya en contacto con el portátil.
const IMPACTO = 0.95;

function saltar(chispa: SVGSVGElement, duracion: number) {
  const duration = duracion / 1000;
  return animate(chispa, {
    offsetDistance: ['0%', '2.5%', '100%', '100%'],
    transform: [
      'rotate(34deg) scale(0)', 'rotate(15deg) scale(1.09)', 'rotate(-18deg) scale(0.93)',
      'rotate(-46deg) scale(1.05)', 'rotate(-58deg) scale(0)',
    ],
  }, {
    offsetDistance: {
      duration, times: [0, 0.08, IMPACTO, 1], ease: ['easeIn', [0.22, 0.29, 0.8, 0.78], 'linear'],
    },
    transform: {
      duration, times: [0, 0.11, 0.5, 0.92, 1], ease: ['easeOut', 'linear', 'linear', 'easeIn'],
    },
  });
}

function trazos(portatil: SVGSVGElement, parte: 'ojos' | 'rayos', alternativa: string) {
  const marcados = portatil.querySelectorAll(`[data-chispa-${parte}]`);
  return marcados.length ? marcados : portatil.querySelectorAll(alternativa);
}

function responder(portatil: SVGSVGElement, delay: number, arriba: boolean) {
  // El SVG tiene posición absoluta. Animar su margen y los trazos internos
  // evita que Chromium rasterice también las letras de la firma girada.
  const gesto = portatil.animate([
    { marginTop: '0%', easing: 'ease-out' },
    { marginTop: arriba ? '0.4%' : '-0.8%', offset: 0.22, easing: 'ease-in-out' },
    { marginTop: arriba ? '-0.5%' : '0.4%', offset: 0.6, easing: 'ease-out' },
    { marginTop: '0%' },
  ], { duration: 290, delay, composite: 'add' });
  const detalles: SVGAnimateTransformElement[] = [];
  function mover(
    elemento: Element,
    tipo: 'rotate' | 'scale' | 'translate',
    valores: string[],
    duracion: number,
    desfase = 0,
  ) {
    const efecto = document.createElementNS(SVG, 'animateTransform');
    if (!efecto.beginElementAt) return;
    efecto.setAttribute('attributeName', 'transform');
    efecto.setAttribute('additive', 'sum');
    efecto.setAttribute('type', tipo);
    efecto.setAttribute('values', valores.join(';'));
    efecto.setAttribute('dur', `${duracion}ms`);
    efecto.setAttribute('begin', 'indefinite');
    elemento.append(efecto);
    efecto.beginElementAt((delay + desfase) / 1000);
    detalles.push(efecto);
  }

  const cuerpo = portatil.querySelector('g');
  if (cuerpo) {
    const angulo = arriba ? -2.6 : 3;
    const giro = [0, 0.8, 1, 0.35, -0.37, -0.6, -0.28, -0.06, 0];
    mover(cuerpo, 'rotate', giro.map((t) => `${angulo * t} 110 100`), 290);
  }
  // Firma.astro centra la transformación de .ojos en el trazo. Una
  // segunda traslación al parpadear desplazaría los ojos sobre la sonrisa.
  for (const ojos of trazos(portatil, 'ojos', '.ojos')) {
    const apertura = [1, 0.74, 0.23, 0.18, 0.56, 0.91, 1];
    mover(ojos, 'scale', apertura.map((t) => `1 ${t}`), 124, 12);
  }
  for (const rayo of trazos(portatil, 'rayos', 'path[stroke="var(--naranja)"], path[stroke="#ff572c"]')) {
    const pulso = [0, 0.72, 1, 0.84, 0.47, 0.14, 0];
    mover(rayo, 'translate', pulso.map((t) => `${-11 * t} ${-10 * t}`), 226, 42);
    mover(rayo, 'scale', pulso.map((t) => String(1 + 0.14 * t)), 226, 42);
  }
  return { gesto, detalles };
}

/**
 * Llamar desde la activación de las teclas. La señal opcional permite cancelar
 * incluso si se desmontó la escena mientras se importaba este módulo.
 * origen es la caja física de las teclas y firma es el contenedor de B9.
 * Dentro, el SVG con viewBox="105 -15 405 320" lleva el atributo
 * data-chispa-portatil o la clase portatil de A+B. Los trazos
 * admiten data-chispa-ojos y data-chispa-rayos, opcionales con el dibujo original.
 * La frase y el retrato de .presentacion acotan el arco en móvil.
 */
export function lanzarChispa(origen: HTMLElement, firma: HTMLElement, externa?: AbortSignal): void {
  if (externa?.aborted || !origen.isConnected || !firma.isConnected || document.hidden) return;
  cancelarActual?.();
  const reducir = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (reducir.matches || !window.CSS?.supports('offset-path', 'path("M0 0 L1 1")')) return;
  const portatil = firma.querySelector<SVGSVGElement>('svg[data-chispa-portatil], svg.portatil');
  if (!portatil?.animate) return;
  const vuelo = trazarVuelo(origen.getBoundingClientRect(), firma.getBoundingClientRect(), portatil);
  if (!vuelo) return;

  const { ruta, tamano, duracion, arriba } = vuelo;
  const chispa = crearChispa(tamano, ruta);
  const salto = saltar(chispa, duracion);
  const { gesto, detalles } = responder(portatil, duracion * IMPACTO, arriba);
  document.body.append(chispa);

  const vida = new AbortController();
  const { signal } = vida;
  const limpiar = () => {
    if (signal.aborted) return;
    vida.abort();
    salto.cancel();
    gesto.cancel();
    for (const efecto of detalles) efecto.remove();
    chispa.remove();
    cancelarActual = undefined;
  };
  cancelarActual = limpiar;
  gesto.onfinish = gesto.oncancel = limpiar;
  reducir.addEventListener('change', limpiar, { signal });
  externa?.addEventListener('abort', limpiar, { signal });
  document.addEventListener('astro:before-preparation', limpiar, { signal });
  document.addEventListener('astro:before-swap', limpiar, { signal });
  document.addEventListener('visibilitychange', limpiar, { signal });
  window.addEventListener('pagehide', limpiar, { signal });
  window.addEventListener('resize', limpiar, { signal });
  window.addEventListener('scroll', limpiar, { signal, capture: true, passive: true });
  window.visualViewport?.addEventListener('resize', limpiar, { signal });
  window.visualViewport?.addEventListener('scroll', limpiar, { signal });
  screen.orientation?.addEventListener('change', limpiar, { signal });
}
