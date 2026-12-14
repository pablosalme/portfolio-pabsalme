// El MP4 lleva el color sobre crema arriba y la opacidad abajo. Así se conserva la
// transparencia con un único decodificador H.264, también en navegadores sin VP9 alfa.
function componer(pixeles: Uint8ClampedArray) {
  const mitad = pixeles.length / 2;
  for (let i = 0; i < mitad; i += 4) {
    const alfa = pixeles[i + mitad];
    // Elimina el ruido de compresión de las zonas transparentes y opacas.
    pixeles[i + 3] = alfa < 5 ? 0 : alfa > 250 ? 255 : alfa;
    if (alfa < 5 || alfa > 250) continue;
    const escala = 255 / alfa;
    pixeles[i] = 250 + (pixeles[i] - 250) * escala;
    pixeles[i + 1] = 245 + (pixeles[i + 1] - 245) * escala;
    pixeles[i + 2] = 232 + (pixeles[i + 2] - 232) * escala;
  }
}

// ClientRouter conserva el módulo. Al volver al índice, el saludo queda a un toque.
let saludoVisto = false;

function montar(escena: HTMLElement) {
  const cartel = escena.querySelector('img')!;
  const boton = escena.querySelector('button')!;
  const lienzo = escena.querySelector('canvas')!;
  const video = document.createElement('video');
  if (!('requestVideoFrameCallback' in video) || !('IntersectionObserver' in window)) return;
  if (!video.canPlayType('video/mp4')) return;

  const salida = lienzo.getContext('2d');
  const banda = document.createElement('canvas');
  const lectura = banda.getContext('2d', { willReadFrequently: true });
  if (!salida || !lectura) return;

  const { width, height } = lienzo;
  banda.width = width;
  banda.height = height * 2;
  video.preload = 'auto';
  video.muted = true;
  video.playsInline = true;

  let enPantalla = false;
  let fotograma = 0;
  const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } };
  let jugando = !saludoVisto && !connection?.saveData;
  const eventos = new AbortController();
  const { signal } = eventos;

  const reposo = () => {
    jugando = false;
    video.cancelVideoFrameCallback(fotograma);
    // Si el cartel no llegó, conservar la última pose dibujada en lugar de una imagen rota.
    if (cartel.naturalWidth) escena.removeAttribute('data-lienzo');
  };

  const mostrarCartel = () => {
    if (jugando || !cartel.naturalWidth) return;
    escena.removeAttribute('data-lienzo');
    boton.hidden = false;
  };
  cartel.addEventListener('load', mostrarCartel, { signal });
  mostrarCartel();

  const desmontar = () => {
    if (signal.aborted) return;
    eventos.abort();
    observador.disconnect();
    reposo();
    escena.removeAttribute('data-lienzo');
    boton.hidden = true;
    video.pause();
    video.removeAttribute('src');
    video.load();
  };

  const pintar = () => {
    if (!jugando || video.paused) return;
    try {
      lectura.drawImage(video, 0, 0);
      const imagen = lectura.getImageData(0, 0, width, height * 2);
      componer(imagen.data);
      salida.putImageData(imagen, 0, 0, 0, 0, width, height);
      if (!escena.hasAttribute('data-lienzo')) {
        saludoVisto = true;
        escena.setAttribute('data-lienzo', '');
        boton.hidden = false;
      }
      fotograma = video.requestVideoFrameCallback(pintar);
    } catch {
      desmontar();
    }
  };

  const actualizar = () => {
    if (!enPantalla || document.hidden) {
      video.pause();
      return;
    }
    if (!jugando || !video.paused) return;
    if (!video.src) video.src = '/media/teclas/choque.mp4';
    video.play().catch((error: DOMException) => {
      if (signal.aborted || error.name === 'AbortError') return;
      if (error.name !== 'NotAllowedError' || !boton.hidden) return desmontar();
      // Si solo se admite el inicio manual, el propio cartel sirve de botón.
      reposo();
      mostrarCartel();
    });
  };

  const observador = new IntersectionObserver(([entrada]) => {
    enPantalla = entrada.isIntersecting;
    actualizar();
  });
  observador.observe(escena);
  document.addEventListener('visibilitychange', actualizar, { signal });
  banda.addEventListener('contextlost', desmontar, { signal });
  lienzo.addEventListener('contextlost', desmontar, { signal });
  video.addEventListener(
    'loadedmetadata',
    () => {
      if (video.videoWidth !== width || video.videoHeight !== height * 2) desmontar();
    },
    { signal },
  );
  video.addEventListener('error', desmontar, { signal });
  video.addEventListener('ended', reposo, { signal });
  video.addEventListener(
    'playing',
    () => {
      video.cancelVideoFrameCallback(fotograma);
      fotograma = video.requestVideoFrameCallback(pintar);
    },
    { signal },
  );
  boton.addEventListener(
    'click',
    () => {
      jugando = true;
      if (video.src) video.currentTime = 0;
      actualizar();
    },
    { signal },
  );

  return desmontar;
}

// Cada instancia es dueña de sus eventos y recursos, también al navegar con ClientRouter.
class TeclasVivas extends HTMLElement {
  private limpiar?: () => void;

  connectedCallback() {
    const reducir = matchMedia('(prefers-reduced-motion: reduce)');
    let desmontar: (() => void) | undefined;
    const configurar = () => {
      desmontar?.();
      desmontar = reducir.matches ? undefined : montar(this);
    };
    configurar();
    reducir.addEventListener('change', configurar);
    this.limpiar = () => {
      reducir.removeEventListener('change', configurar);
      desmontar?.();
    };
  }

  disconnectedCallback() {
    this.limpiar?.();
  }
}

if (!customElements.get('teclas-vivas')) customElements.define('teclas-vivas', TeclasVivas);
