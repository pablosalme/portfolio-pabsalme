# Portfolio · pabsalme.com

Portfolio profesional de Pablo. Proyecto independiente: no comparte marca, repo ni despliegue con pabloinpublic.com.

Astro 7 (estático) + TypeScript + CSS propio. Imágenes OG generadas en build con `astro-og-canvas` y fuentes locales (Inter, OFL), sin servicios externos.

## Comandos

```sh
npm install
npm run dev        # desarrollo en http://localhost:4321
npm run build      # genera dist/
npm run preview    # sirve dist/ en local
npm run check      # astro check (tipos y diagnósticos)
npm run deploy:dry # build + wrangler deploy --dry-run (no publica)
npm run deploy     # build + wrangler deploy (publica en Cloudflare)
```

`deploy` usa `npx wrangler@4` (no hay wrangler instalado en el proyecto) y necesita sesión de wrangler (`npx wrangler@4 login`; la de `cf` no le sirve). Publica en `pabsalme.com` y `www.pabsalme.com` como dominios personalizados del Worker, sin `workers.dev`. La redirección de www al apex es una regla de redirección de la zona, no del proyecto.

## Estructura

- `src/consts.ts`: nombre, lema, descripción, enlaces de contacto y email (apagado por defecto).
- `src/content.config.ts`: esquema de la colección `proyectos`.
- `src/content/proyectos/<slug>.md`: un caso práctico por fichero.
- `src/pages/`: portada, `proyectos/[slug]`, 404, `og/[...route].ts` (imágenes OG) y `robots.txt.ts`.
- `src/styles/global.css`: variables de diseño y temas claro/oscuro.
- `wrangler.jsonc`: Cloudflare Workers Static Assets sobre `dist/` y dominios personalizados (apex y www).

## Añadir un proyecto

1. Crea `src/content/proyectos/<slug>.md`; el nombre del fichero es la URL `/proyectos/<slug>/`.
2. Rellena el frontmatter (el build falla si falta algo obligatorio):

   | Campo | Tipo | Obligatorio |
   |---|---|---|
   | `titulo` | texto | sí |
   | `resumen` | texto, máx. 160 | sí |
   | `problema` | texto | sí |
   | `papel` | texto | sí |
   | `stack` | lista de textos | sí |
   | `decisiones` | lista de textos | sí |
   | `resultado` | texto | no |
   | `enlaces.codigo` / `.demo` / `.video` | URL completa | no |
   | `destacado` | booleano (sale en portada) | no, `false` |
   | `orden` | entero (orden ascendente) | sí |
   | `fecha` | `AAAA-MM-DD` | sí |

3. El cuerpo Markdown es opcional y se pinta bajo las secciones fijas.
4. `npm run build`: genera la página, su imagen OG (`/og/proyectos/<slug>.png`) y la entrada del sitemap.

Cualquier texto que contenga `TODO` se marca en pantalla como pendiente.
