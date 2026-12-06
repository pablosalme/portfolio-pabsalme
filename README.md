# Portfolio · pabsalme.com

Portfolio profesional de Pablo. Proyecto independiente: no comparte marca, repo ni despliegue con pabloinpublic.com.

Astro 7 (estático) + TypeScript + CSS propio, en español (`/`) e inglés (`/en/`). Imágenes OG generadas en build con `astro-og-canvas`. Las fuentes son locales (Inter e IBM Plex Mono, OFL): nada se pide a servidores externos.

## Comandos

```sh
npm install
npm run dev        # desarrollo en http://localhost:4321
npm run build      # genera dist/
npm run preview    # sirve dist/ en local (se para con `npx astro preview stop`)
npm run check      # astro check (tipos y diagnósticos)
npm run deploy:dry # build + wrangler deploy --dry-run (no publica)
npm run deploy     # build + wrangler deploy (publica en Cloudflare)
```

`deploy` usa `npx wrangler@4` (no hay wrangler instalado en el proyecto) y necesita sesión de wrangler (`npx wrangler@4 login`; la de `cf` no le sirve). Publica en `pabsalme.com` y `www.pabsalme.com` como dominios personalizados del Worker, sin `workers.dev`. La redirección de www al apex es una regla de redirección de la zona, no del proyecto.

## Estructura

- `src/consts.ts`: nombre, puesto y enlaces de contacto (GitHub y LinkedIn; el email no es público).
- `src/i18n/rutas.ts`: idiomas, rutas de las páginas fijas (`PAGINAS`) y slug de cada caso en cada idioma (`SLUGS`).
- `src/i18n/ui.ts`: textos de interfaz y de las páginas fijas en los dos idiomas: el subtítulo de la portada (una línea), los datos en pares, el bloque «Ahora» (con su fecha), las reglas de «Cómo trabajo» y las etapas de «Trayectoria».
- `src/actualizado.ts`: fecha de «Última actualización» del pie y commit del que sale, leídos de git al construir.
- `src/content.config.ts`: esquema de la colección `proyectos`.
- `src/content/proyectos/<idioma>/<clave>.md`: un caso por fichero y por idioma.
- `src/vistas/`: portada, caso, «Cómo trabajo», «Trayectoria» y 404, iguales en los dos idiomas (el idioma sale de la URL con `Astro.currentLocale`).
- `src/pages/`: rutas finas que montan las vistas, `og/[...route].ts` (imágenes OG) y `robots.txt.ts`.
- `src/components/`: fila de caso de la portada (`LineaCaso`), viñeta de cada caso (`Vineta`), evidencia (`Evidencia`), retrato (`Foto`), diagramas (`Flujo`, `Metodo`, `DiagramaOrquestadores`), selector de idioma y conmutador de tema.
- `src/styles/global.css`: variables de diseño, temas claro/oscuro y, al final, todo el movimiento.
- `src/scripts/sitio.ts`: lo que necesita JavaScript y no es imprescindible (conmutador de tema y hora del pie).
- `public/media/t3-autopilot/`: animación «cómo funciona», convertida a MP4 desde los GIF públicos del repositorio de t3-autopilot.
- `wrangler.jsonc`: Cloudflare Workers Static Assets sobre `dist/` y dominios personalizados (apex y www).

## Páginas e idiomas

| | Español | Inglés |
|---|---|---|
| Portada | `/` | `/en/` |
| Caso | `/proyectos/<slug>/` | `/en/projects/<slug>/` |
| Cómo trabajo | `/como-trabajo/` | `/en/how-i-work/` |
| Trayectoria | `/trayectoria/` | `/en/background/` |
| 404 | `/404.html` | `/en/404.html` |
| Imagen OG | `/og/es/<clave>.png` | `/og/en/<clave>.png` |

Cada página declara su equivalente con `hreflang` (también en el sitemap) y el selector de idioma lleva a la misma página en el otro idioma. Astro solo emite `404.html` en la raíz; una integración de `astro.config.mjs` mueve la inglesa a `/en/404.html` para que Cloudflare la sirva bajo `/en/`.

La portada es un índice de pantalla y media: el rol, el nombre en grande y una línea de hechos junto al retrato, datos en pares, «Ahora» sobre el color de acento, los casos con una línea y una viñeta cada uno y los enlaces a «Cómo trabajo», «Trayectoria» y contacto. No hay más páginas que estas: nada de secciones vacías ni «próximamente».

## Retrato

El retrato de la portada está en `public/media/foto/pablo.webp` (también vale `pablo.jpg`). `src/components/Foto.astro` lo pinta solo si el fichero existe; sin foto, la portada se compone igual. Mejor de 640 px de lado o más; se recorta a 4:5 centrada.

Al cargar la portada se descubre de arriba abajo mientras se enfoca (recorte y desenfoque, 900 ms, en `Foto.astro`). Solo ocurre en una carga completa (`html.carga`), no al volver desde otra página; con movimiento reducido o sin JavaScript sale estática.

## Piezas visuales

- **Viñeta de cada caso** (`src/components/Vineta.astro`): el hallazgo del caso dibujado con sus datos, en SVG y con los colores del tema. Sale en su fila de la portada y en la cabecera de su página. Las cifras están escritas en el componente: si cambian en el contenido del caso, hay que cambiarlas también ahí. Un caso nuevo sin viñeta se pinta sin ella.
- **Barras de la evidencia** (`Evidencia.astro`): los datos «antes → después» con la misma unidad llevan dos barras a escala. Son decorativas (`aria-hidden`): las cifras están en el texto.
- No hay capturas de los proyectos: solo se pondrían de repositorios públicos y sin nada privado a la vista.

## Movimiento

- **Transiciones de página**: `<ClientRouter />` de Astro en `BaseLayout`. La línea de un caso en la portada, el titular de su página y el «siguiente caso» comparten `transition:name` (`hallazgo-<clave>`), así que uno se convierte en el otro. La marca de la sección actual del menú se desliza de un enlace a otro. Sin View Transitions el cambio de página es instantáneo.
- **Apariciones**: lo que lleva `data-aparece` sube 12 px y gana opacidad al entrar en pantalla, una sola vez; en un `.bloque` además se dibuja su filete. Solo se oculta algo si `<html>` tiene la clase `mov`, que pone el script en línea de `BaseLayout` cuando hay JavaScript, `IntersectionObserver` y no se ha pedido menos movimiento. Lo que ya está en pantalla al cargar entra escalonado solo en la primera página de la sesión; lo que queda por encima tras un salto se da por visto.
- **Trazos**: el signo de la cabecera y las marcas de «Mi papel» son SVG con `pathLength="1"` (clase `.tic`) y se dibujan con `stroke-dashoffset`.
- **Resumen desplegable** de cada caso en la portada: `<details>` nativo; la altura se anima solo donde el navegador sabe (`interpolate-size`).
- **Contador de apartado** en los casos y en «Cómo trabajo»: va en el rótulo de cada sección («03 / 07 Evidencia»), sin JavaScript. En pantallas anchas el rótulo se queda fijo en su columna mientras se lee la sección; en móvil va encima del contenido. **Hora en España** en el pie y **cursor** tras el nombre en la portada.
- Todo el CSS de movimiento está al final de `global.css`, dentro de `prefers-reduced-motion: no-preference`. Con movimiento reducido o sin JavaScript el sitio es estático y completo. No hay librerías de animación.

## Añadir un caso

1. Da de alta la clave y sus slugs en `SLUGS` (`src/i18n/rutas.ts`).
2. Crea `src/content/proyectos/es/<clave>.md` y `src/content/proyectos/en/<clave>.md`. Todo va en el frontmatter (el build falla si falta algo obligatorio):

   | Campo | Tipo | Obligatorio |
   |---|---|---|
   | `titulo`, `subtitulo` | nombre del proyecto y qué es | sí |
   | `hallazgo` | lo que se descubrió, máx. 110: es el titular del caso y su línea en la portada | sí |
   | `resumen` | texto, máx. 160 | sí |
   | `repo` | URL del repositorio en GitHub | no |
   | `repoPublico` | `true` si el repositorio es público: solo entonces se enlaza, en la portada y en el caso | no (`false`) |
   | `stack` | lista de textos | sí |
   | `problema` | lista de párrafos | sí |
   | `papel` | lista de acciones | sí |
   | `autoria` | texto: quién escribió el código | sí |
   | `flujo` | `pie` y `pasos` (`titulo`, `detalle`) | no |
   | `figura` | `orquestadores` o `autopilot` | no |
   | `decisiones` | lista de `titulo` y `texto` | sí |
   | `fallos` | `intro` y `lista` (`titulo`, `texto`, `deteccion`, `cambio`) | no: solo si hay un fallo documentado |
   | `evidencia` | `fecha`, `intro` y `lista` (`valor`, `antes`, `etiqueta`, `nota`, `mide`, `noMide`, `origen`) | sí; `mide` y `noMide` son obligatorios en cada dato |
   | `limites` | lista de textos: lo que sigue sin verificar | sí |
   | `enlaces` | lista de `etiqueta` y `url` completa (sin el repositorio, que va en `repo`) | no |
   | `orden` | entero (orden ascendente) | sí |
   | `fecha` | `AAAA-MM-DD` | sí |

3. `npm run build`: genera las dos páginas, sus imágenes OG y las entradas del sitemap.

## Reglas de contenido

- El código de los proyectos lo escribieron agentes de IA dirigidos por Pablo. Se dice así en `autoria`; nunca «escribí el código».
- Cada caso se titula con lo que se descubrió (`hallazgo`), no con el nombre del proyecto.
- El sitio es un escaparate de lo construido: no se dice si un proyecto está en uso, retirado o es privado. Un caso cuenta el problema, las decisiones, la evidencia y lo que falló.
- Todo dato lleva su fecha y, a su lado, qué mide y qué no mide.
- Un fallo solo se cuenta si está documentado; si no lo está, el caso no lleva `fallos`.
- `limites` es obligatorio: lo que no está verificado se cuenta.
- Sin nombres de clientes ni de empresas, rutas, identificadores o capturas con datos reales.
- Soltec aparece solo en «Trayectoria», como empleo actual: sin caso, sin detalles internos y fuera de la portada y del resto de páginas.
- En «Trayectoria» no entra nada que no esté en LinkedIn o en el CV: una línea por etapa, sin adornos. Si no coinciden, manda LinkedIn.
