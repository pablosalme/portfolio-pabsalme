---
titulo: "Sistema de orquestadores y Supervisor"
subtitulo: "Un agente coordinador por proyecto y una auditoría diaria"
hallazgo: "Una regla prohibía un modo de razonamiento caro y, al nombrarlo, lo activaba."
resumen: "Tenía un orquestador de IA por proyecto, un fichero de reglas y un Supervisor que auditaba a diario. Solo me llegaba lo que me tocaba decidir."
orden: 6
fecha: 2026-11-16
cronica:
  antes: "Lo prohibí."
  trazo: "Se activó."
  entrada: "Puse una regla para que los agentes evitaran un modo de razonamiento caro. Bastaba con leer su nombre para activarlo. Y lo había puesto en la regla."
  apertura:
    margen: "Las reglas"
    titulo: "El fallo estaba en la instrucción."
  cierre:
    margen: "La retirada"
    titulo: "Volví a delegar directamente."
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
  - "Acababa haciendo de mensajero entre agentes. Con tantas conversaciones abiertas, al empezar una sesión nueva ya tocaba volver a explicar lo que habíamos decidido en la anterior."
  - "Diseñé un sistema con un coordinador por proyecto y un Supervisor que los revisaba a diario. Yo decidía las reglas, qué modelo hacía cada trabajo y qué proyectos entraban o salían."
  - "El Supervisor detectó la palabra que activaba el modo caro. Se reescribió la regla y se limpiaron doce ficheros ese mismo día. La siguiente búsqueda dio cero coincidencias."
papel:
  - "Diseñé el sistema y sus reglas."
  - "Tomé las decisiones que cambiaban el resultado, desde qué modelo hacía cada trabajo hasta qué proyectos entraban o salían del sistema."
  - "Solo me consultaban sobre secretos, decisiones de producto o de voz y asuntos irreversibles o públicos."
autoria: "Los agentes coordinaban, ejecutaban, auditaban y se corregían. Yo diseñaba las reglas y decidía."
figura: orquestadores
decisiones:
  - titulo: "El orquestador coordinaba y no ejecutaba"
    texto: "Como no ejecutaba el trabajo, cualquier modelo servía para ese papel."
  - titulo: "Reglas neutras y en un solo sitio"
    texto: "Un único fichero en Markdown, enlazado desde las cuatro herramientas que lo leían."
  - titulo: "Un orquestador por proyecto"
    texto: "Mantenía una sola conversación por proyecto."
  - titulo: "Un Supervisor independiente"
    texto: "Auditaba a diario a todos los orquestadores, con revisores de otro proveedor."
  - titulo: "Lecciones con identificador"
    texto: "Cada lección tenía su identificador y se releía en cada turno."
  - titulo: "Solo Claude escribía el código"
    texto: "Grok daba una segunda opinión. Nunca daba órdenes."
  - titulo: "Archivar y reutilizar"
    texto: "Las conversaciones se archivaban y se reutilizaban, en lugar de borrarlas o crear otras nuevas."
  - titulo: "El agente decidía lo reversible"
    texto: "Solo me preguntaban por lo irreversible o lo que cambiaba el resultado."
fallos:
  intro: "Tres errores del propio sistema, contados sin datos internos."
  lista:
    - titulo: "Una regla que se incumplía a sí misma"
      texto: "Prohibía un modo de razonamiento caro escribiendo su palabra clave, y esa misma palabra lo activaba cada vez que se cargaba la regla."
      deteccion: "Lo detectó el Supervisor."
      cambio: "Se reescribió la regla y se limpiaron 12 ficheros ese mismo día. Una búsqueda posterior dio 0 coincidencias."
    - titulo: "Agentes que se fijaban solos en mi lista"
      texto: "Volvían a fijarse en mi lista de conversaciones sin que yo lo pidiera."
      cambio: "La causa estaba en la regla de alta y se corrigió ahí, no agente por agente."
    - titulo: "Un orquestador que no releía su estado"
      texto: "No lo releía al empezar cada turno, y reincidió."
      deteccion: "Las reincidencias quedaron registradas."
      cambio: "La lección se fue endureciendo. Por eso la auditoría era diaria."
evidencia:
  fecha: "2026-12-06"
  lista:
    - valor: "13"
      etiqueta: "orquestadores activos"
      nota: "Más el Supervisor."
      mide: "Cuántos proyectos coordinaba el sistema en esa fecha."
      noMide: "Cuánto trabajo hacía cada uno."
    - valor: "123"
      etiqueta: "lecciones registradas"
      nota: "121 de ellas confirmadas."
      mide: "Errores detectados y escritos para no repetirlos."
      noMide: "Que no se repitieran. Un orquestador volvió a saltarse la lectura de su estado al empezar el turno."
    - valor: "13"
      etiqueta: "días auditados"
      nota: "Del 2026-11-20 al 2026-12-05, de 21 días en marcha (desde el 2026-11-16)."
      mide: "Los días con auditoría hecha."
      noMide: "El número de ejecuciones del Supervisor, que quedó sin comprobar."
    - valor: "~30"
      etiqueta: "reglas"
      nota: "En un único fichero que compartían 4 herramientas."
      mide: "El tamaño del reglamento."
      noMide: "Que se cumplieran. Para eso estaba la auditoría."
limites:
  - "El número exacto de ejecuciones del Supervisor quedó sin comprobar."
  - "Hasta el 2026-12-06 los revisores del Supervisor eran de Codex. Después pasaron a ser de Claude y Grok."
  - "Aquí solo se muestran el esquema y ejemplos anonimizados. Las reglas y los estados reales no son públicos."
enlaces:
  - etiqueta: "Leer por qué retiré los orquestadores"
    url: "https://x.com/pabsalme/status/2131864169008034074"
  - etiqueta: "Lo que aprendí al delegar directamente"
    url: "https://x.com/pabsalme/status/2132176621146657244"
---

El 6 de diciembre tenía trece orquestadores y un Supervisor. Una petición de una sola línea tardó 220,6 s. Hubo 24 llamadas, 11 del coordinador y 13 del agente que hizo el trabajo.

El 12 de diciembre retiré el sistema. Ese día probé a pedir el trabajo directamente. Fueron 164,0 s y 12 llamadas. Tengo una sola observación de cada tipo. Los historiales eran distintos y en una prueba hubo una búsqueda lenta. Con esos datos no puedo atribuirle la diferencia al coordinador ni calcular un ahorro diario.

Sigo delegando. Ahora hablo directamente con el agente que va a hacer el trabajo.
