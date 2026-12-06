// Mejoras que necesitan JavaScript y no son imprescindibles: conmutador de tema, hora del pie y contador
// de apartado. Lo imprescindible (tema antes de pintar y apariciones) va en línea en BaseLayout.
// El módulo se ejecuta una vez; con el router de Astro cada página nueva llega por `astro:page-load`.

const raiz = document.documentElement;

/* Tema: un único manejador delegado, porque la cabecera se sustituye en cada navegación. */
const CLAVE_TEMA = 'tema';
const sistemaOscuro = window.matchMedia('(prefers-color-scheme: dark)');

const temaEfectivo = (): 'light' | 'dark' => {
  const elegido = raiz.dataset.theme;
  if (elegido === 'light' || elegido === 'dark') return elegido;
  return sistemaOscuro.matches ? 'dark' : 'light';
};

const pintarTema = () => {
  const actual = temaEfectivo();
  document.querySelectorAll<HTMLButtonElement>('[data-tema-boton]').forEach((boton) => {
    const etiqueta = actual === 'dark' ? boton.dataset.aClaro : boton.dataset.aOscuro;
    if (etiqueta) boton.setAttribute('aria-label', etiqueta);
  });
};

document.addEventListener('click', (evento) => {
  const boton = evento.target instanceof Element ? evento.target.closest('[data-tema-boton]') : null;
  if (!boton) return;
  const nuevo = temaEfectivo() === 'dark' ? 'light' : 'dark';
  raiz.dataset.theme = nuevo;
  try {
    localStorage.setItem(CLAVE_TEMA, nuevo);
  } catch {
    /* almacenamiento no disponible: el cambio dura hasta recargar */
  }
  pintarTema();
});

sistemaOscuro.addEventListener('change', pintarTema);

/* Pie: hora actual en España. */
let reloj: number | undefined;

const iniciarHora = () => {
  window.clearInterval(reloj);
  const caja = document.querySelector<HTMLElement>('[data-hora]');
  const valor = caja?.querySelector<HTMLTimeElement>('[data-hora-valor]');
  if (!caja || !valor) return;
  let formato: Intl.DateTimeFormat;
  try {
    formato = new Intl.DateTimeFormat(raiz.lang || 'es', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      timeZone: 'Europe/Madrid',
    });
  } catch {
    return;
  }
  const pintar = () => {
    const ahora = new Date();
    valor.textContent = formato.format(ahora);
    valor.dateTime = ahora.toISOString();
  };
  pintar();
  caja.hidden = false;
  reloj = window.setInterval(pintar, 20_000);
};

/* Contador de apartado: «03 / 07 Decisiones» mientras se lee una página larga. */
let observadorApartados: IntersectionObserver | undefined;

const iniciarContador = () => {
  observadorApartados?.disconnect();
  const contador = document.querySelector<HTMLElement>('[data-contador]');
  if (!contador || !('IntersectionObserver' in window)) return;
  const apartados = [...document.querySelectorAll<HTMLElement>('main section.bloque[aria-labelledby]')];
  const n = contador.querySelector<HTMLElement>('[data-contador-n]');
  const total = contador.querySelector<HTMLElement>('[data-contador-total]');
  const rotulo = contador.querySelector<HTMLElement>('[data-contador-rotulo]');
  if (apartados.length < 2 || !n || !total || !rotulo) return;

  const dos = (numero: number) => String(numero).padStart(2, '0');
  total.textContent = dos(apartados.length);
  contador.hidden = false;
  const dentro = new Set<HTMLElement>();

  const pintar = () => {
    // Si la línea de lectura toca dos apartados a la vez, manda el último.
    const actual = apartados.findLast((apartado) => dentro.has(apartado));
    contador.classList.toggle('contador-activo', Boolean(actual));
    if (!actual) return;
    const titulo = document.getElementById(actual.getAttribute('aria-labelledby') ?? '');
    const texto = [...(titulo?.childNodes ?? [])]
      .filter((nodo) => nodo.nodeType === Node.TEXT_NODE)
      .map((nodo) => nodo.textContent ?? '')
      .join('')
      .trim();
    const numero = dos(apartados.indexOf(actual) + 1);
    if (n.textContent !== numero) {
      n.textContent = numero;
      rotulo.textContent = texto;
      // Reinicia la animación de cambio (global: .contador-cambia).
      contador.classList.remove('contador-cambia');
      void contador.offsetWidth;
      contador.classList.add('contador-cambia');
    }
  };

  // La «línea de lectura» está al 40 % de la altura de la ventana.
  observadorApartados = new IntersectionObserver(
    (entradas) => {
      for (const { isIntersecting, target } of entradas) {
        if (isIntersecting) dentro.add(target as HTMLElement);
        else dentro.delete(target as HTMLElement);
      }
      pintar();
    },
    { rootMargin: '-40% 0px -60% 0px' },
  );
  apartados.forEach((apartado) => observadorApartados?.observe(apartado));
};

const iniciar = () => {
  pintarTema();
  iniciarHora();
  iniciarContador();
};

// `astro:page-load` salta en la primera carga y tras cada navegación. Si el router no llegara a cargar,
// el sitio funciona como páginas sueltas y basta con la llamada directa.
let iniciada = false;
document.addEventListener('astro:page-load', () => {
  iniciada = true;
  iniciar();
});
window.addEventListener('load', () => {
  if (!iniciada) iniciar();
});
