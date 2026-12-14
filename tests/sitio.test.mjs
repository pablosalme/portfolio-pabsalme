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
const sitemap = leer('/sitemap-0.xml');
const paginas = new Map();
const rutas = [
  ...Object.values(PAGINAS),
  ...Object.keys(SLUGS).map(alternativasProyecto),
  { es: '/404.html', en: '/en/404.html' },
];

for (const par of rutas) {
  for (const idioma of LOCALES) {
    const ruta = par[idioma];
    const error = ruta.endsWith('/404.html');
    const doc = parse(leer(error ? ruta : ruta + 'index.html'));
    const ids = todos(doc, '[id]').map((n) => n.attributes.id);
    assert(!paginas.has(ruta), 'Ruta duplicada ' + ruta);
    paginas.set(ruta, new Set(ids));

    test(ruta, () => {
      assert.equal(uno(doc, 'html').attributes.lang, idioma);
      assert.equal(todos(doc, 'main h1').length, 1);
      assert.equal(paginas.get(ruta).size, ids.length, 'Hay identificadores duplicados');
      if (ruta === PAGINAS.inicio[idioma]) {
        const teclas = uno(doc, 'teclas-vivas');
        const boton = uno(teclas, 'button');
        assert(teclas.attributes['data-video']?.startsWith('/media/'), 'Vídeo local de las teclas');
        assert(!uno(teclas, 'video'), 'No precargar el vídeo sin saber si se admite movimiento');
        assert(uno(teclas, 'img[src]'), 'Falta la ilustración estática');
        assert('hidden' in boton.attributes, 'El botón necesita JavaScript');
        assert(boton.attributes['aria-label']?.trim(), 'Falta el nombre accesible de la acción');
        for (const clave of Object.keys(SLUGS)) {
          const enlace = alternativasProyecto(clave)[idioma];
          assert(uno(doc, `main a[href="${enlace}"]`), 'Falta un proyecto en el índice ' + enlace);
        }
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
      const referencias = [
        imagen.href,
        ...todos(doc, '[href]').map((n) => n.attributes.href),
        ...todos(doc, '[src]').map((n) => n.attributes.src),
        ...todos(doc, '[poster]').map((n) => n.attributes.poster),
        ...todos(doc, '[data-video]').map((n) => n.attributes['data-video']),
        ...todos(doc, 'img[srcset]').flatMap((n) =>
          n.attributes.srcset.split(',').map((entrada) => entrada.trim().split(/\s+/)[0]),
        ),
      ];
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
