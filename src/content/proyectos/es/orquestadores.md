---
titulo: "Sistema de orquestadores y Supervisor"
subtitulo: "Un agente coordinador por proyecto y una auditoría diaria"
resumen: "Un orquestador de IA por proyecto, reglas en un único fichero y un Supervisor que audita a diario. A mí solo me llega lo que me toca decidir."
estadoCorto: "En marcha"
estado: "En marcha desde el 2026-11-16. Es un sistema de uso propio."
orden: 2
fecha: 2026-11-16
stack:
  - "T3 Code con herramientas MCP: delegate_task, t3_thread_send, t3_thread_list y t3_pending_request"
  - "Opus 5.5 por defecto"
  - "Fable 5.2 para lo creativo, la interfaz y el vídeo"
  - "Sonnet y Haiku para barridos"
  - "Grok 4.7 como segunda opinión, en solo lectura"
  - "Un único fichero de reglas en Markdown, enlazado desde 4 herramientas"
  - "Un fichero de estado y lecciones por orquestador"
  - "Supervisor con panel y auditoría diaria programada"
problema:
  - "Unos 13 ámbitos de trabajo, muchas conversaciones abiertas con agentes y varios proveedores de modelos. Acababa haciendo de mensajero entre agentes, sin control y sin memoria entre una sesión y la siguiente."
papel:
  - "Diseño el sistema y sus reglas."
  - "Tomo las decisiones que cambian el resultado: qué modelos se usan y qué proyectos se abren o se retiran."
  - "Solo se me escala lo que me toca: secretos, decisiones de producto o de voz, y lo irreversible o público."
autoria: "Los agentes coordinan, ejecutan, auditan y se corrigen. Yo diseño las reglas y decido."
figura: orquestadores
decisiones:
  - titulo: "El orquestador coordina y no ejecuta"
    texto: "Como no ejecuta el trabajo, cualquier modelo sirve para ese papel."
  - titulo: "Reglas neutras y en un solo sitio"
    texto: "Un único fichero en Markdown, enlazado desde las cuatro herramientas que lo leen."
  - titulo: "Un orquestador por proyecto"
    texto: "Hablo con una sola conversación por proyecto."
  - titulo: "Un Supervisor independiente"
    texto: "Audita a diario a todos los orquestadores, con revisores de otro proveedor."
  - titulo: "Lecciones con identificador"
    texto: "Cada lección lleva su id y se relee en cada turno."
  - titulo: "El código lo escribe solo Claude"
    texto: "Grok aporta información como segunda opinión, nunca órdenes."
  - titulo: "Archivar y reutilizar"
    texto: "Las conversaciones se archivan y se reutilizan, en lugar de borrarlas o crear otras nuevas."
  - titulo: "Lo reversible lo decide el agente"
    texto: "A mí solo se me pregunta lo irreversible o lo que cambia el resultado."
cifras:
  fecha: "2026-12-06"
  lista:
    - valor: "13"
      etiqueta: "orquestadores activos"
      nota: "Más el Supervisor."
      portada: true
    - valor: "123"
      etiqueta: "lecciones registradas"
      nota: "121 de ellas confirmadas."
      portada: true
    - valor: "21"
      etiqueta: "días en marcha"
      nota: "Desde el 2026-11-16."
    - valor: "13"
      etiqueta: "días auditados"
      nota: "Del 2026-11-20 al 2026-12-05."
    - valor: "~30"
      etiqueta: "reglas"
      nota: "En un único fichero que comparten 4 herramientas."
ejemplos:
  titulo: "Autocorrección"
  intro: "Tres correcciones que hizo el propio sistema, contadas sin datos internos."
  lista:
    - titulo: "Una regla que se incumplía a sí misma"
      texto: "Una regla prohibía un modo de razonamiento caro nombrando su palabra clave, y esa misma palabra lo activaba cada vez que se cargaba la regla. El Supervisor lo detectó, se reescribió la regla y se limpiaron 12 ficheros ese mismo día. Una búsqueda posterior da 0 coincidencias."
    - titulo: "Arreglar la causa, no cada agente"
      texto: "Los agentes volvían a fijarse en mi lista de conversaciones sin que yo lo pidiera. La causa estaba en la regla de alta y se corrigió ahí, no agente por agente."
    - titulo: "Por qué se audita a diario"
      texto: "Un orquestador no releía su estado al empezar cada turno. Las reincidencias quedaron registradas y la lección se fue endureciendo."
limites:
  - "El número exacto de ejecuciones del Supervisor está sin comprobar."
  - "Hasta el 2026-12-06 los revisores del Supervisor usaban Codex; desde entonces, solo Claude y Grok."
  - "Aquí solo se enseña el esquema y ejemplos anonimizados: las reglas y los estados reales no son públicos."
---
