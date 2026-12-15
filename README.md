# Portfolio · pabsalme.com

Sitio personal de Pablo Salmerón en [español](https://pabsalme.com/) e [inglés](https://pabsalme.com/en/). Astro genera páginas estáticas con TypeScript y CSS. Los textos, los enlaces y los proyectos se pueden consultar sin JavaScript. Todos los recursos de la página se sirven desde el propio dominio.

## Desarrollo y comprobaciones

Usa Node.js a partir de la versión indicada en `package.json` y npm.

```sh
npm ci
npm run dev         # desarrollo en http://localhost:4321
npm run check       # tipos y diagnósticos de Astro
npm test            # compila y comprueba el HTML, los recursos y el sitemap
npm run build       # genera dist/
npm run preview     # sirve dist/ en local
npm run deploy:dry  # simula el despliegue de una nueva compilación
```

Antes de publicar, recorre la portada y un caso en los dos idiomas, con teclado, en móvil y escritorio. Comprueba los temas claro y noche, la preferencia de movimiento reducido y el regreso al índice. Las pruebas de `tests/sitio.test.mjs` leen los archivos finales y comprueban enlaces, anclas, idiomas, metadatos, imágenes y las dos páginas de error.

Con la revisión aprobada, `npm run deploy` reconstruye el sitio y ejecuta `npx wrangler@4 deploy`. Requiere una sesión de Wrangler con acceso al proyecto. Cloudflare Workers Static Assets publica el contenido de `dist/` en los dos dominios definidos en `wrangler.jsonc`. La redirección de www al dominio principal se gestiona en la zona de Cloudflare.

## Rutas y contenido

| Página | Español | Inglés |
|---|---|---|
| Portada | `/` | `/en/` |
| Caso | `/proyectos/<slug>/` | `/en/projects/<slug>/` |
| Cómo trabajo | `/como-trabajo/` | `/en/how-i-work/` |
| Trayectoria | `/trayectoria/` | `/en/background/` |
| Contacto | `/contacto/` | `/en/contact/` |
| 404 | `/404.html` | `/en/404.html` |
| Imagen OG | `/og/es/<clave>.png` | `/og/en/<clave>.png` |

Las vistas de `src/vistas/` se comparten entre idiomas. El selector abre la traducción de la página actual. Las páginas indexables declaran sus equivalentes en `hreflang` y en el sitemap. Después de compilar, `astro.config.mjs` mueve la página de error inglesa a `/en/404.html` para que Cloudflare la sirva bajo `/en/`.

- `src/consts.ts` contiene el nombre, la presentación breve, los tamaños del retrato y los enlaces de contacto.
- `src/i18n/rutas.ts` reúne idiomas, páginas fijas y rutas de los casos. `src/i18n/ui.ts` reúne los textos de interfaz y las traducciones de `src/i18n/perfil.ts` para Trayectoria, Cómo trabajo y Contacto.
- `src/layouts/BaseLayout.astro` añade cabecera, navegación, pie, metadatos y `ClientRouter`. `src/scripts/sitio.ts` gestiona el tema. Por defecto sigue al sistema. La elección manual se guarda si hay almacenamiento disponible.
- `src/pages/og/[...route].ts` genera las tarjetas de presentación con `astro-og-canvas`, una firma en PNG y las fuentes Inter locales. El navegador usa Helvetica Neue o Arial para titulares, Georgia para lectura e IBM Plex Mono local para cifras y etiquetas.

## Portada e ilustraciones

La firma «era solo por probar» de `Firma.astro` combina texto seleccionable y trazos SVG en azul y naranja. Conserva el fondo crema con ambos temas. La paleta y las reglas compartidas están en `src/styles/global.css`. Cada componente define su composición y sus gestos.

El índice «Doble página» de `src/vistas/Inicio.astro` presenta siete casos. `FILAS_INICIO` en `src/i18n/indice.ts` organiza las dos columnas por orden de lectura, con una fila completa para Suscripciones IA. `INDICE` contiene los titulares y las entradillas de cada idioma. En la fila de SumaKey se puede sellar una tarjeta de ejemplo. La tarjeta empieza con tres sellos, invita a un café al llegar a cinco y se reinicia a petición.

`src/components/TarjetaSellos.astro` gestiona el contador y el movimiento de las dos tarjetas de SumaKey. `SellosInicio.astro` dibuja la versión pequeña y `casos/Sellos.astro` la de la crónica. Cada tarjeta conserva su propia cuenta mientras se lee la página. Sin JavaScript se ve el ejemplo y se oculta el botón.

`Foto.astro` mantiene el encuadre cuadrado de `public/media/foto/pablo.webp` (960 × 960). La ruta estática `src/pages/media/foto/pablo-[ancho].webp.ts` genera cinco tamaños con Sharp. El navegador elige mediante `srcset` y `sizes`.

Las dos teclas de `Teclas.astro` se modelan y animan en Blender. En la web basta con un WebP transparente y un MP4 silencioso. El saludo se reproduce una vez al entrar en pantalla y se pausa si se pierde de vista. Al volver al índice con el router o con el ahorro de datos activo, espera al toque. Sin JavaScript o con movimiento reducido queda la ilustración fija.

Un clic, un toque, Intro o Espacio repiten el gesto. Solo entonces `src/scripts/teclas.ts` importa `chispa.ts` y Motion mini. La estrella sale del dedo y el portátil reacciona al recibirla. Si el tramo queda fuera de pantalla o la carga tarda demasiado, el choque de manos termina por sí solo. La [guía de las teclas](herramientas/teclas/README.md) explica cómo regenerar la escena.

## Empresas de la trayectoria

`src/components/Empresas.astro` coloca el logotipo y los años de cada empresa junto al relato. Las marcas permanecen visibles cuando se cierran las notas. Los nombres, los puestos y las fechas se pueden leer aunque fallen las imágenes. Los archivos de `public/media/empresas/` se sirven localmente y mantienen los colores de cada marca sobre el papel crema.

| Empresa | Procedencia del recurso |
| --- | --- |
| CareDesk Soluciones | [Logotipo de 2019 en el archivo de la empresa](https://caredesk.es/wp-content/uploads/2019/04/CAREDESK-LOGO-pq.png) |
| PhoneCloud | [Marca española M-3074833 de PhoneCloud, S.L.](https://www.empresia.es/distintivo/phone-cloud/oepm/m-3074833/) |
| Siemens | [Logotipo de la sala de prensa](https://press.siemens.com/profiles/c2_base/modules/c2cms_instance_logo/assets/sag-logo.png) |
| SumaKey | [Icono de SumaKey Scanner en la ficha de Pablo Salmerón](https://apps.apple.com/es/app/sumakey-scanner/id6758524114), sin los metadatos EXIF |
| Soltec | [Logotipo en color de la cabecera de Soltec](https://soltec.com/wp-content/uploads/2026/06/logo2-1.svg) |

## Crónicas ilustradas

`src/vistas/Proyecto.astro` compone cada caso a partir de sus datos y el cuerpo Markdown. La portada de la crónica, las notas, las ilustraciones y los ejemplos interactivos están en `src/components/casos/`. Las dos versiones del detector usan controles de formulario que se pueden probar sin JavaScript. La tabla del editor muestra los errores de las 21 palabras, sin el audio ni la transcripción.

La carrera de Suscripciones IA usa un corte local de 12 segundos sin sonido, con controles y `preload="none"`. La crónica incluye una descripción escrita del vídeo, el crédito y el enlace al tráiler completo. Los demás casos enlazan a sus fuentes públicas cuando las hay. El último proyecto devuelve al primero.

### Añadir un caso

1. Añade la clave y los dos nombres de ruta en `SLUGS` en `src/i18n/rutas.ts`.
2. Crea `src/content/proyectos/es/<clave>.md` y `src/content/proyectos/en/<clave>.md`. Usa los campos de cabecera definidos en `src/content.config.ts` y escribe el cierre después del bloque de datos.
3. Añade el proyecto a `FILAS_INICIO` y a ambas traducciones de `INDICE`. Comprueba que `orden` en las fichas y `ordenPortada` en `tests/sitio.test.mjs` coinciden con la secuencia elegida.
4. Ejecuta `npm run check` y `npm test`. Comprueba las dos páginas y sus tarjetas OG.

| Campo | Contenido | Obligatorio |
|---|---|---|
| `titulo`, `subtitulo` | Nombre y descripción del proyecto | Sí |
| `hallazgo` | Texto de la tarjeta OG y del enlace al caso siguiente, hasta 110 caracteres | Sí |
| `resumen` | Entradilla y descripción, hasta 160 caracteres | Sí |
| `cronica` | Titular dividido en `antes` y `trazo`, `entrada` opcional y dos capítulos, `apertura` y `cierre`, con `margen` y `titulo` | Sí |
| `repo`, `repoPublico` | URL y permiso para enlazar el repositorio público | No, por defecto se omite el enlace |
| `stack`, `problema`, `papel` | Listas de tecnologías, párrafos y acciones de Pablo | Sí |
| `autoria` | Quién escribió el código | Sí |
| `flujo` | `pie` y al menos dos `pasos` con `titulo` y `detalle` | No |
| `figura` | `orquestadores` o `autopilot` | No |
| `decisiones` | Lista con `titulo` y `texto` | Sí |
| `fallos` | Lista de fallos documentados y, si consta, cómo se detectaron y corrigieron | No |
| `evidencia` | Introducción, fecha si es común y lista de datos con `valor`, `etiqueta`, `mide` y `noMide`. Admite `antes`, `nota` y `origen` | Sí |
| `limites` | Lo que queda por verificar | Sí |
| `enlaces` | Lista con `etiqueta` y URL pública completa | No |
| `orden`, `fecha` | Entero ascendente y fecha en formato `AAAA-MM-DD` | Sí |

## Criterios editoriales

- Titula con lo que se aprendió. Cuenta qué decidió Pablo, qué implementaron los agentes, qué se comprobó y qué falló. Atribuye cada acción a quien la hizo.
- Da la fecha, la procedencia y los límites de cada dato. Distingue una comprobación propia del relato de un tercero. Cuenta en pasado los proyectos retirados y conserva las fechas de las pruebas originales.
- Publica solo material autorizado. Evita información de clientes, identificadores, rutas privadas, contactos personales y capturas con datos sensibles. Un enlace oculto en el HTML no protege un dato guardado en un repositorio público.
- El puesto de Soltec figura en Trayectoria. El contacto profesional se hace por GitHub y LinkedIn.
