---
titulo: "panel-agentes"
subtitulo: "Monitor local de agentes de IA"
hallazgo: "Una revisión independiente encontró 21 problemas. 20 eran reales."
resumen: "Me hice un panel para saber qué agente esperaba una respuesta mía. Por el camino descubrí que diez cambios distintos parecían un bucle."
repo: "https://github.com/pablosalme/panel-agentes"
repoPublico: true
orden: 3
fecha: 2026-11-24
cronica:
  antes: "¿Y si lo que se repite es"
  trazo: "el título?"
  entrada: "Mi panel vio un bucle en diez cambios distintos. Luego le pasaron por delante nueve idénticos y ni se inmutó."
  apertura:
    margen: "El aviso"
    titulo: "¿Alguien me espera?"
  cierre:
    margen: "El panel"
    titulo: "Un aviso no para al agente."
stack:
  - "Node 24 y TypeScript sin compilar"
  - "node:sqlite, sin dependencias en runtime"
  - "Servidor HTTP propio con SSE"
  - "JavaScript sin framework"
  - "LaunchAgent de macOS"
  - "tsc, Biome y node --test"
problema:
  - "Iba abriendo mis conversaciones de T3 Code una a una para saber si algún agente me había hecho una pregunta. Monté un panel para verlo de un vistazo. Ya que estaba, quería saber también si un agente se había quedado en bucle."
  - "En la primera prueba, las diez ediciones se llamaban «Changed files». El detector miraba el título y se daba por satisfecho. Dentro de la carpeta había diez ficheros distintos."
papel:
  - "Definí el producto y sus límites: solo monitoriza y solo en local."
  - "Dirigí y prioricé cada iteración."
  - "Pedí revisiones independientes a otros modelos."
autoria: "Yo decidí qué tenía que mostrar el panel y qué revisar primero. Claude Opus y Claude Fable escribieron el código bajo la coordinación de los orquestadores. Otros modelos lo revisaron."
flujo:
  pie: "Del cambio en la base de datos a la pantalla. La conexión solo existe durante el recálculo."
  pasos:
    - titulo: "SQLite de T3 Code"
      detalle: "La conexión solo permite leer."
    - titulo: "stat"
      detalle: "Detecta que el fichero ha cambiado."
    - titulo: "Recálculo"
      detalle: "Abre la conexión, calcula y la cierra."
    - titulo: "SSE"
      detalle: "Envía solo los cambios, con contrapresión."
    - titulo: "Navegador"
      detalle: "En 127.0.0.1, con CSP estricta."
decisiones:
  - titulo: "Qué cuenta como repetir un cambio"
    texto: "Diez cambios en diez ficheros distintos tenían el mismo título, «Changed files». El panel avisó de un bucle. En otra prueba, el mismo cambio se repitió nueve veces sin título y se le escapó. Ahora el detector compara el fichero, la longitud del cambio y cómo empieza y termina. Al repetir las dos pruebas, solo avisó en la segunda."
  - titulo: "Abrir la base de datos en modo de solo lectura"
    texto: "La API RPC de T3 Code cambiaba, pedía credenciales y carecía de documentación. Elegí leer su base de datos SQLite. Si falta una tabla o una columna, el panel avisa de cuál es y sigue mostrando lo que puede leer."
  - titulo: "Huella mínima"
    texto: "Detecta los cambios con stat, solo abre la conexión mientras recalcula y envía por SSE solo lo que ha cambiado, con contrapresión."
  - titulo: "Seguridad local"
    texto: "Solo escucha en 127.0.0.1, rechaza cabeceras Host ajenas para frenar el DNS rebinding y solo acepta GET y HEAD. La página lleva una CSP estricta y escribe el texto siempre con textContent. Enmascara los secretos y lanza las notificaciones con execFile y argumentos separados."
fallos:
  lista:
    - titulo: "21 problemas que yo no había visto"
      texto: "2 de ellos altos. De los 21, 20 eran reales."
      deteccion: "En una revisión independiente hecha por otros modelos."
      cambio: "Los 20 reales se arreglaron, cada uno con su test."
    - titulo: "Las fichas se rehacían 60 veces en 20 s"
      texto: "La página rehacía las fichas una y otra vez."
      cambio: "El 2026-11-24 la cuenta es 0."
    - titulo: "210 textos por debajo del contraste AA"
      texto: "No llegaban al contraste mínimo de WCAG AA."
      cambio: "El 2026-11-24 la cuenta es 0."
evidencia:
  fecha: "2026-11-24"
  lista:
    - antes: "119"
      valor: "217"
      etiqueta: "tests"
      nota: "Todos en verde."
      mide: "Que el código hace lo que sus tests esperan."
      noMide: "El comportamiento con datos que los tests no cubren."
    - valor: "21"
      etiqueta: "problemas en la revisión independiente"
      nota: "2 altos. 20 reales, arreglados con test."
      mide: "Lo que encontraron otros modelos en esa revisión."
      noMide: "Que no queden más."
    - antes: "27 ms"
      valor: "8 ms"
      etiqueta: "recálculo"
      mide: "El tiempo de recalcular el estado, en mi equipo."
      noMide: "El rendimiento en otro equipo ni con otro volumen de datos."
    - antes: "543 KB"
      valor: "57 KB"
      etiqueta: "datos por defecto"
      mide: "El tamaño de lo que se envía por defecto a la página."
      noMide: "El tamaño con todos los detalles desplegados."
    - antes: "60"
      valor: "0"
      etiqueta: "veces que se rehacían las fichas en 20 s"
      mide: "Las fichas que la página rehace en una ventana de 20 s."
      noMide: "La fluidez en otros navegadores: solo está probado en Chrome sin interfaz."
    - antes: "210"
      valor: "0"
      etiqueta: "textos por debajo del contraste AA de WCAG"
      mide: "El contraste de color de los textos."
      noMide: "La accesibilidad completa: no está probado con lector de pantalla."
limites:
  - "El aviso salta con ocho coincidencias entre las últimas veinte llamadas. Puede que un agente esté consultando si ya ha terminado una tarea. Hace falta mirar qué ocurre antes de pararlo."
  - "Solo está probado en Chrome sin interfaz, no en otros navegadores."
  - "Sin probar con lector de pantalla."
  - "Sin probar tras un reinicio del Mac."
  - "No hay demo ni vídeo del panel real. Las secuencias de esta página son ficticias."
enlaces:
  - etiqueta: "Ver los tres ejemplos de la prueba en GitHub"
    url: "https://github.com/pablosalme/panel-agentes/blob/f3bd0536896fae4ff2538105738eebd1d08440e9/test/metrics.test.ts#L137-L148"
---

Decidí qué tenía que mostrar el panel y qué revisar primero. Puse dos límites. Solo podía observar y todo se quedaba en mi Mac.

Claude Opus y Claude Fable escribieron el código con los orquestadores que usaba entonces. Pedí a otros modelos que lo revisaran por separado.
