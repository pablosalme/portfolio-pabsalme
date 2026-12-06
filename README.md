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
- `src/i18n/rutas.ts`: idiomas, rutas y slug de cada proyecto en cada idioma.
- `src/i18n/ui.ts`: textos de interfaz y de portada en los dos idiomas, incluida la frase de presentación (`lema`).
- `src/content.config.ts`: esquema de la colección `proyectos`.
- `src/content/proyectos/<idioma>/<clave>.md`: un caso práctico por fichero y por idioma.
- `src/vistas/`: portada, caso y 404, iguales en los dos idiomas (el idioma sale de la URL con `Astro.currentLocale`).
- `src/pages/`: rutas finas que montan las vistas, `og/[...route].ts` (imágenes OG) y `robots.txt.ts`.
- `src/components/`: diagramas (`Flujo`, `Metodo`, `DiagramaOrquestadores`), cifras, selector de idioma y conmutador de tema.
- `src/styles/global.css`: variables de diseño y temas claro/oscuro.
- `public/media/t3-autopilot/`: animación «cómo funciona», convertida a MP4 desde los GIF públicos del repositorio de t3-autopilot.
- `wrangler.jsonc`: Cloudflare Workers Static Assets sobre `dist/` y dominios personalizados (apex y www).

## Idiomas

| | Español | Inglés |
|---|---|---|
| Portada | `/` | `/en/` |
| Caso | `/proyectos/<slug>/` | `/en/projects/<slug>/` |
| 404 | `/404.html` | `/en/404.html` |
| Imagen OG | `/og/es/<clave>.png` | `/og/en/<clave>.png` |

Cada página declara su equivalente con `hreflang` (también en el sitemap) y el selector de idioma lleva a la misma página en el otro idioma. Astro solo emite `404.html` en la raíz; una integración de `astro.config.mjs` mueve la inglesa a `/en/404.html` para que Cloudflare la sirva bajo `/en/`.

## Añadir un proyecto

1. Da de alta la clave y sus slugs en `SLUGS` (`src/i18n/rutas.ts`).
2. Crea `src/content/proyectos/es/<clave>.md` y `src/content/proyectos/en/<clave>.md`. Todo va en el frontmatter (el build falla si falta algo obligatorio):

   | Campo | Tipo | Obligatorio |
   |---|---|---|
   | `titulo`, `subtitulo` | texto | sí |
   | `resumen` | texto, máx. 160 | sí |
   | `estadoCorto`, `estado` | texto | sí |
   | `stack` | lista de textos | sí |
   | `problema` | lista de párrafos | sí |
   | `papel` | lista de acciones | sí |
   | `autoria` | texto: quién escribió el código | sí |
   | `flujo` | `pie` y `pasos` (`titulo`, `detalle`) | no |
   | `figura` | `orquestadores` o `autopilot` | no |
   | `decisiones` | lista de `titulo` y `texto` | sí |
   | `cifras` | `fecha`, `intro` y `lista` (`valor`, `antes`, `etiqueta`, `nota`, `origen`, `portada`) | sí |
   | `ejemplos` | `titulo`, `intro` y `lista` (`titulo`, `texto`) | no |
   | `limites` | lista de textos | sí |
   | `enlaces` | lista de `etiqueta` y `url` completa | no |
   | `orden` | entero (orden ascendente) | sí |
   | `fecha` | `AAAA-MM-DD` | sí |

3. `npm run build`: genera las dos páginas, sus imágenes OG y las entradas del sitemap.

## Reglas de contenido

- El código de los proyectos lo escribieron agentes de IA dirigidos por Pablo. Se dice así en `autoria`; nunca «escribí el código».
- Toda cifra lleva su fecha y su matiz. Las dos cifras marcadas con `portada: true` salen en la portada.
- `limites` es obligatorio: lo que no está verificado se cuenta.
- Sin nombres de clientes ni de empresas, rutas, identificadores o capturas con datos reales.
