import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import { test } from 'node:test';
import { parse } from 'ultrahtml';
import { querySelector as uno, querySelectorAll as todos } from 'ultrahtml/selector';
import { LOCALES, PAGINAS, SLUGS, alternativasProyecto } from '../src/i18n/rutas.ts';

// Probar lo que recibirá el navegador, incluidas las 404 que mueve astro.config.mjs.
const origen = 'https://pabsalme.com';
const salida = new URL('../dist/', import.meta.url);
const leer = (ruta) => readFileSync(new URL('.' + ruta, salida), 'utf8');
const texto = (nodo) => nodo.value ?? nodo.children.map(texto).join('');
const sitemap = leer('/sitemap-0.xml');
const paginas = new Map();
const ordenPortada = [
  'kindle', 'sumakey', 'panel-agentes', 'editor-video',
  'suscripciones-ia', 'orquestadores', 't3-autopilot',
];
const empresas = ['caredesk', 'phonecloud', 'siemens', 'sumakey', 'soltec'];
const rutas = [
  ...Object.values(PAGINAS),
  ...Object.keys(SLUGS).map(alternativasProyecto),
  { es: '/404.html', en: '/en/404.html' },
];

for (const par of rutas) {
  for (const idioma of LOCALES) {
    const ruta = par[idioma];
    const error = ruta.endsWith('/404.html');
    const html = leer(error ? ruta : ruta + 'index.html');
    const doc = parse(html);
    const ids = todos(doc, '[id]').map((n) => n.attributes.id);
    assert(!paginas.has(ruta), 'Ruta duplicada ' + ruta);
    paginas.set(ruta, new Set(ids));

    test(ruta, () => {
      assert.equal(uno(doc, 'html').attributes.lang, idioma);
      assert.equal(todos(doc, 'main h1').length, 1);
      assert.equal(paginas.get(ruta).size, ids.length, 'Hay identificadores duplicados');
      const destinos = ordenPortada.map((clave) => alternativasProyecto(clave)[idioma]);
      const posicion = destinos.indexOf(ruta);
      const proyecto = ordenPortada[posicion];
      if (ruta === PAGINAS.inicio[idioma]) {
        const teclas = uno(doc, 'teclas-vivas');
        const boton = uno(teclas, 'button');
        assert(teclas.attributes['data-video']?.startsWith('/media/'), 'Vídeo local de las teclas');
        assert(!uno(teclas, 'video'), 'No precargar el vídeo sin saber si se admite movimiento');
        assert(uno(teclas, 'img[src]'), 'Falta la ilustración estática');
        assert('hidden' in boton.attributes, 'El botón necesita JavaScript');
        assert(boton.attributes['aria-label']?.trim(), 'Falta el nombre accesible de la acción');
        const fichas = todos(doc, '#casos article');
        assert.deepEqual(Object.keys(SLUGS).sort(), [...ordenPortada].sort());
        assert.deepEqual(fichas.map((n) => n.attributes.id), ordenPortada);
        assert.deepEqual(fichas.map((n) => uno(n, 'h3 a').attributes.href), destinos);
        assert.doesNotMatch(html, /#breves\b|id="breves"|>\s*(En breve|In brief)\s*</i);
      }

      if (posicion !== -1) {
        const siguiente = destinos[(posicion + 1) % destinos.length];
        assert.equal(uno(doc, 'a.adelante')?.attributes.href, siguiente, 'Orden de las crónicas');
        assert.equal(uno(doc, 'a.al-indice')?.attributes.href, PAGINAS.inicio[idioma] + '#casos');
      }
      if (ruta === PAGINAS.inicio[idioma] || proyecto === 'sumakey') {
        const tarjeta = uno(doc, 'tarjeta-sellos');
        assert('hidden' in uno(tarjeta, 'button').attributes, 'Sellar requiere JavaScript');
        assert.equal(uno(tarjeta, 'output').attributes['aria-live'], 'polite');
        assert.equal(texto(uno(tarjeta, '[data-cuenta]')), tarjeta.attributes['data-inicial']);
        assert.equal(todos(tarjeta, '.sello.tinta').length, 3);
        assert.equal(todos(tarjeta, '.sello').length, 5);
      }
      if (proyecto === 'panel-agentes') {
        // Diez ficheros distintos, nueve copias y nueve ediciones distintas del mismo fichero.
        const series = todos(doc, '.papeles');
        const distintos = (selector) => series.map((grupo) => new Set(todos(grupo, selector).map(texto)).size);
        assert.deepEqual(series.map((grupo) => todos(grupo, '.cara-b').length), [10, 9, 9]);
        assert.deepEqual(distintos('.cara-b span'), [10, 1, 1]);
        assert.deepEqual(distintos('.cara-b code'), [10, 1, 9]);
      }
      if (proyecto === 'editor-video') {
        const tabla = uno(doc, '#palabras table');
        assert(uno(doc, '#' + tabla.attributes['aria-describedby']), 'Falta la unidad de los tiempos');
        const pares = todos(tabla, 'tbody tr').map((fila) =>
          todos(fila, 'td').map((celda) => Number.parseInt(texto(celda), 10)),
        );
        assert.equal(pares.length, 21);
        assert.deepEqual(pares[6], [147, 3]);
        assert.deepEqual(pares[13], [5, 35]);
        const totales = pares.reduce(([a, b], [x, y]) => [a + x, b + y], [0, 0]);
        assert.deepEqual(totales, [907, 401], 'Suma de errores absolutos en milisegundos');
      }
      if (proyecto === 'suscripciones-ia') {
        const video = uno(doc, 'main video');
        assert.equal(video.attributes.preload, 'none', 'La carrera solo se carga a petición');
        assert.equal(video.attributes.poster, '/media/proyectos/plano-820.jpg');
        assert(!('autoplay' in video.attributes));
        assert('controls' in video.attributes && 'muted' in video.attributes);
        assert.equal(uno(video, 'source').attributes.src, '/media/proyectos/carrera.mp4');
      }

      const marcas = todos(doc, '[data-empresa]');
      if (ruta === PAGINAS.trayectoria[idioma]) {
        assert(uno(doc, '#empresas'), 'Falta el destino de las etapas profesionales');
        assert.deepEqual(marcas.map((n) => n.attributes['data-empresa']), empresas);
        assert(!uno(doc, 'details [data-empresa]'), 'Los logotipos deben verse sin abrir las notas');
        for (const empresa of marcas) {
          const { src, width, height, alt } = uno(empresa, 'img').attributes;
          const nombre = empresa.attributes['data-empresa'];
          assert(src.startsWith(`/media/empresas/${nombre}.`), 'Logotipo incorrecto para ' + nombre);
          assert(Number(width) > 0 && Number(height) > 0, 'Reserva espacio para el logotipo');
          assert(alt?.trim() || uno(empresa, 'b'), 'El nombre de la empresa debe ser accesible');
        }
        assert.match(html, /Software &(?:amp;)? Validation Engineer/);
      } else {
        assert.equal(marcas.length, 0, 'Las empresas solo figuran en Trayectoria');
      }
      if (error) {
        assert.match(uno(doc, 'meta[name=robots]').attributes.content, /noindex/);
        assert(!uno(doc, 'link[rel=canonical]'), 'La 404 no tiene URL canónica');
        assert(!uno(doc, 'meta[property="og:url"]'), 'La 404 no tiene URL para compartir');
        const base = origen + ruta.slice(0, -'.html'.length);
        for (const sufijo of ['', '/', '.html']) {
          assert(!sitemap.includes('<loc>' + base + sufijo + '</loc>'), '404 en el sitemap');
        }
      } else {
        assert(sitemap.includes('<loc>' + origen + ruta + '</loc>'), 'Falta en el sitemap');
        assert.equal(uno(doc, 'link[rel=canonical]').attributes.href, origen + ruta);
        for (const [lang, destino] of Object.entries({ ...par, 'x-default': par.es })) {
          const enlace = uno(doc, `link[hreflang="${lang}"]`);
          assert.equal(enlace?.attributes.href, origen + destino, 'Traducción ' + lang);
          if (lang !== idioma && lang !== 'x-default') {
            const selector = uno(doc, `a[hreflang="${lang}"]`);
            assert.equal(selector?.attributes.href, destino, 'Selector de idioma');
          }
        }
      }

      const imagen = new URL(uno(doc, 'meta[property="og:image"]').attributes.content);
      assert.equal(imagen.origin, origen);
      const recursos = [
        ...todos(doc, '[src]').map((n) => n.attributes.src),
        ...todos(doc, '[poster]').map((n) => n.attributes.poster),
        ...todos(doc, '[data-video]').map((n) => n.attributes['data-video']),
        ...todos(doc, '[srcset]').flatMap((n) =>
          n.attributes.srcset.split(',').map((entrada) => entrada.trim().split(/\s+/)[0]),
        ),
      ];
      for (const recurso of recursos) {
        assert.equal(new URL(recurso, origen + ruta).origin, origen, 'Recurso externo ' + recurso);
      }
      const referencias = [imagen.href, ...todos(doc, '[href]').map((n) => n.attributes.href), ...recursos];
      for (const ref of referencias) {
        const { origin, pathname, hash } = new URL(ref, origen + ruta);
        if (origin !== origen) continue;
        if (paginas.has(pathname)) {
          if (hash) assert(paginas.get(pathname).has(decodeURIComponent(hash.slice(1))), ref);
        } else {
          const archivo = statSync(new URL('.' + pathname, salida), { throwIfNoEntry: false });
          assert(archivo?.isFile(), ref);
        }
      }
    });
  }
}
