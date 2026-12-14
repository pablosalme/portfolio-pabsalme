// El primer color ya se ha aplicado en <head>. El módulo se ejecuta una sola vez con ClientRouter.
const raiz = document.documentElement;
const sistema = window.matchMedia('(prefers-color-scheme: dark)');
let eleccion = raiz.dataset.theme;

const pintarTema = () => {
  // Al cambiar de página, Astro sustituye los atributos de <html> y el botón.
  if (eleccion) raiz.dataset.theme = eleccion;
  else delete raiz.dataset.theme;

  const oscuro = eleccion ? eleccion === 'dark' : sistema.matches;
  const boton = document.querySelector<HTMLButtonElement>('[data-tema-boton]');
  if (boton) {
    boton.hidden = false;
    boton.setAttribute('aria-pressed', String(oscuro));
    boton.title = (oscuro ? boton.dataset.aClaro : boton.dataset.aOscuro) ?? '';
  }
  for (const meta of document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]')) {
    meta.content = oscuro ? '#121735' : '#faf5e8';
  }
};

document.addEventListener('click', (evento) => {
  const boton = evento.target instanceof Element && evento.target.closest('[data-tema-boton]');
  if (!boton) return;
  eleccion = boton.getAttribute('aria-pressed') === 'true' ? 'light' : 'dark';
  try {
    localStorage.setItem('tema', eleccion);
  } catch {
    // Con el almacenamiento bloqueado se mantiene la elección mientras navega el router.
  }
  pintarTema();
});

window.addEventListener('storage', ({ key, newValue }) => {
  if (key !== 'tema' && key !== null) return;
  eleccion = newValue === 'light' || newValue === 'dark' ? newValue : undefined;
  pintarTema();
});

sistema.addEventListener('change', pintarTema);
document.addEventListener('astro:after-swap', pintarTema);
pintarTema();
