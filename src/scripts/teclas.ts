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
  const fuente = escena.dataset.video;
  if (!fuente) return;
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
  let solicitado = false;
  let fotograma = 0;
  let espera = 0;
  const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } };
  let jugando = !saludoVisto && !connection?.saveData;
  const eventos = new AbortController();
  const { signal } = eventos;
  let repeticion: AbortController | undefined;
  let chispa: (() => void) | undefined;
  const finChispa = 44 / 24;
  let venceChispa = 0;

  const cancelarPintado = () => {
    video.cancelVideoFrameCallback(fotograma);
    window.clearTimeout(espera);
  };

  const reposo = () => {
    jugando = false;
    chispa = undefined;
    cancelarPintado();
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
    repeticion?.abort();
    observador.disconnect();
    reposo();
    escena.removeAttribute('data-lienzo');
    boton.hidden = true;
    video.pause();
    if (video.src) URL.revokeObjectURL(video.src);
    video.removeAttribute('src');
    video.load();
  };

  const pintar = (mediaTime: number) => {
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
      fotograma = video.requestVideoFrameCallback(alRecibirFotograma);
    } catch {
      return desmontar();
    }

    // La estrella llega a la punta del dedo en el fotograma 39. Si la red o el
    // decodificador tardan demasiado, dejar que se apague dentro del vídeo.
    if (chispa && !video.seeking && mediaTime >= 39 / 24) {
      const lanzar = chispa;
      chispa = undefined;
      if (mediaTime < finChispa && performance.now() < venceChispa) lanzar();
    }
  };

  const alRecibirFotograma: VideoFrameRequestCallback = (_, { mediaTime }) => {
    const actual = video.currentTime;
    // Al reanudar, el reloj del vídeo puede recuperar unos milisegundos de
    // retraso. Adelantar el límite si procede sin prolongar nunca la ventana.
    venceChispa = Math.min(venceChispa, performance.now() + (finChispa - actual) * 1000);
    const adelanto = mediaTime - actual;
    if (adelanto >= 1 / 24) {
      // Firefox a veces anuncia una pose varios fotogramas por delante de la
      // que drawImage puede leer. Ese aviso no debe disparar ni descartar la chispa.
      pintar(actual);
    } else if (adelanto > 0) {
      // Para la pose siguiente basta esperar a su instante de presentación.
      espera = window.setTimeout(() => pintar(mediaTime), Math.ceil(adelanto * 1000) + 2);
    } else {
      pintar(mediaTime);
    }
  };

  // El alojamiento entrega siempre el MP4 entero, incluso si el reproductor
  // pide solo unos bytes. Una URL local permite repetirlo sin volver a pedirlo.
  const cargar = async (url: string) => {
    solicitado = true;
    try {
      const respuesta = await fetch(url, { signal });
      if (!respuesta.ok) return desmontar();
      const archivo = await respuesta.blob();
      if (signal.aborted) return;
      video.src = URL.createObjectURL(archivo);
      actualizar();
    } catch {
      desmontar();
    }
  };

  const actualizar = () => {
    if (!enPantalla || document.hidden) {
      cancelarPintado();
      video.pause();
      return;
    }
    if (!jugando || !video.paused) return;
    if (!video.src) {
      if (!solicitado) void cargar(fuente);
      return;
    }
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
      cancelarPintado();
      // Una tarea larga puede congelar currentTime y retrasar los avisos mientras
      // el vídeo avanza. Acotar el vuelo también por el tiempo desde cada reanudación.
      venceChispa = performance.now() + (finChispa - video.currentTime) * 1000;
      fotograma = video.requestVideoFrameCallback(alRecibirFotograma);
    },
    { signal },
  );
  boton.addEventListener(
    'click',
    () => {
      repeticion?.abort();
      chispa = undefined;
      const firma = escena.closest('.presentacion')?.querySelector<HTMLElement>('.firma');
      if (firma) {
        const intento = new AbortController();
        repeticion = intento;
        // El saludo inicial solo necesita el vídeo. Cada toque puede cancelar el anterior.
        void import('./chispa')
          .then(({ lanzarChispa }) => {
            if (!intento.signal.aborted && jugando) {
              chispa = () => lanzarChispa(escena, firma, intento.signal);
            }
          })
          .catch(() => {
            // Sigue disponible el choque de manos aunque falle este módulo opcional.
          });
      }
      jugando = true;
      // Al principio basta con dejar seguir el gesto. Después, reiniciar desde
      // el mismo archivo local. Un salto a currentTime = 0 en plena reproducción
      // puede dejar a WebKit sin avisos de fotograma hasta el final del vídeo.
      if (video.currentTime >= 3 / 24) {
        cancelarPintado();
        video.load();
      }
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
