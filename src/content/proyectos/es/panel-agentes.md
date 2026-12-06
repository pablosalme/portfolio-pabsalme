---
titulo: "panel-agentes"
subtitulo: "Monitor local de agentes de IA"
resumen: "Panel local y de solo lectura que muestra en vivo qué agentes de IA trabajan, cuáles esperan y cuáles se han atascado."
estadoCorto: "Repositorio privado"
estado: "Repositorio privado. Solo se ejecuta en local y solo monitoriza."
orden: 3
fecha: 2026-11-24
stack:
  - "Node 24 y TypeScript sin compilar"
  - "node:sqlite, sin dependencias en runtime"
  - "Servidor HTTP propio con SSE"
  - "JavaScript sin framework"
  - "LaunchAgent de macOS"
  - "tsc, Biome y node --test"
problema:
  - "Quien trabaja con muchos agentes de IA a la vez en T3 Code, con un orquestador por proyecto, agentes hijo y subagentes, pierde de vista qué está trabajando, qué espera una respuesta y qué se ha atascado o ha fallado."
  - "El panel lo muestra en vivo, de un vistazo y en solo lectura."
papel:
  - "Definí el producto y sus límites: solo monitoriza, solo en local y con repositorio privado."
  - "Dirigí y prioricé cada iteración."
  - "Pedí revisiones independientes a otros modelos."
autoria: "El código lo escribieron agentes de IA (Claude Opus y Claude Fable) coordinados por orquestadores, con revisión de otros modelos. No es código escrito a mano por mí."
flujo:
  pie: "Del cambio en la base de datos a la pantalla. La conexión solo existe durante el recálculo."
  pasos:
    - titulo: "SQLite de T3 Code"
      detalle: "Se lee en solo lectura."
    - titulo: "stat"
      detalle: "Detecta que el fichero ha cambiado."
    - titulo: "Recálculo"
      detalle: "Abre la conexión, calcula y la cierra."
    - titulo: "SSE"
      detalle: "Envía solo los cambios, con contrapresión."
    - titulo: "Navegador"
      detalle: "En 127.0.0.1, con CSP estricta."
decisiones:
  - titulo: "Leer la base de datos, no la API"
    texto: "El panel lee la SQLite de T3 Code en solo lectura y no su API RPC, que no está documentada, cambia y pide credenciales. El esquema está versionado: si cambia, el panel sigue funcionando en lo que puede y avisa nombrando la tabla o la columna que falta."
  - titulo: "Huella mínima"
    texto: "Detecta los cambios con stat, solo abre la conexión mientras recalcula y envía por SSE solo lo que ha cambiado, con contrapresión."
  - titulo: "Seguridad local"
    texto: "Solo escucha en 127.0.0.1, rechaza cabeceras Host ajenas para frenar el DNS rebinding y solo acepta GET y HEAD. La página lleva una CSP estricta y escribe el texto siempre con textContent. Enmascara los secretos y lanza las notificaciones con execFile y argumentos separados."
cifras:
  fecha: "2026-11-24"
  lista:
    - antes: "119"
      valor: "217"
      etiqueta: "tests"
      nota: "Todos en verde."
      portada: true
    - antes: "27 ms"
      valor: "8 ms"
      etiqueta: "recálculo"
      portada: true
    - antes: "543 KB"
      valor: "57 KB"
      etiqueta: "datos por defecto"
    - antes: "60"
      valor: "0"
      etiqueta: "veces que se rehacían las fichas en 20 s"
    - antes: "210"
      valor: "0"
      etiqueta: "textos por debajo del contraste AA de WCAG"
    - valor: "21"
      etiqueta: "problemas en la revisión independiente"
      nota: "2 de ellos altos. 20 eran reales y se arreglaron con test."
limites:
  - "No hay métricas de uso."
  - "Solo está probado en Chrome sin interfaz, no en otros navegadores."
  - "Sin probar con lector de pantalla."
  - "Sin probar tras un reinicio del Mac."
  - "El repositorio es privado: no hay enlace, demo ni vídeo."
---
