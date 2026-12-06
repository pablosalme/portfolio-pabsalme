// Mejoras que necesitan JavaScript y no son imprescindibles: conmutador de tema y hora del pie.
// Lo imprescindible (tema antes de pintar y apariciones) va en línea en BaseLayout.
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

const iniciar = () => {
  pintarTema();
  iniciarHora();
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
