---
titulo: "t3-autopilot"
subtitulo: "Qué modelo usar para cada subtarea"
hallazgo: "Me fundí la cuota de un plan en tres minutos."
resumen: "Quería que los agentes eligieran el modelo adecuado para cada tarea. Tuve que distinguir entre agotar la cuota y un fallo del proveedor."
repo: "https://github.com/pablosalme/t3-autopilot"
repoPublico: true
orden: 7
fecha: 2026-11-19
cronica:
  antes: "Me duró"
  trazo: "tres minutos."
  entrada: "Eso tardé en fundirme la cuota de un plan pequeño. Quería que el agente eligiera bien el modelo. Para eso hacía falta que supiera qué plan tenía."
  apertura:
    margen: "La elección"
    titulo: "¿Se ha caído o me he quedado sin cuota?"
  cierre:
    margen: "La entrega"
    titulo: "¿Y acertaba con el modelo?"
stack:
  - "TypeScript"
  - "Servidor MCP por stdio (@modelcontextprotocol/sdk)"
  - "Node 22 y 24"
  - "Vitest, e2e con node:test y golden tests"
  - "Biome"
  - "GitHub Actions en Linux, macOS y Windows"
  - "npm"
problema:
  - "Cada vez que delegaba una tarea tenía que decidir qué modelo usar y cuánto dejarle razonar. Me hice un servidor MCP que me recomendaba las dos cosas."
  - "Si el proveedor fallaba, tenía un problema. Si ya me había gastado la cuota del plan, tenía otro. A raíz de aquellos tres minutos, el recomendador empezó a tener en cuenta mis perfiles de suscripción y a distinguir «no disponible» de «fallo»."
papel:
  - "Identifiqué el problema: elegir a ojo el modelo y el esfuerzo de cada subtarea."
  - "Definí el producto y lo que queda fuera."
  - "Dirigí a los agentes de IA que escribieron, revisaron y probaron el código, y validé cada entrega."
  - "Lo publiqué como código abierto en npm."
  - "Lo amplié a tres hosts: T3 Code, herdr y Orca."
autoria: "El código lo escribieron, revisaron y probaron agentes de IA. Yo decidí qué se construía y validé cada entrega."
figura: autopilot
decisiones:
  - titulo: "Servidor MCP propio en lugar de parchear el host"
    texto: "Así funcionaba con cualquier orquestador que hablara MCP, y cada host entraba por un HostAdapter sin tocar el motor."
  - titulo: "Perfiles de suscripción, y «no disponible» separado de «fallo»"
    texto: "La recomendación distinguía entre quedarse sin cuota y fallar. Ese cambio vino del fallo que cuento abajo."
  - titulo: "Publicación sin tokens"
    texto: "Lo publiqué sin tokens mediante trusted publishing por OIDC, con procedencia SLSA y 2FA."
fallos:
  lista:
    - titulo: "Un plan con cuota mínima se agotó en 3 minutos"
      texto: "Fue un error real, no un caso de prueba."
      cambio: "De ahí salieron los perfiles de suscripción. «No disponible» dejó de contar como «fallo»."
evidencia:
  lista:
    - valor: "484"
      etiqueta: "tests"
      nota: "98,86 % de cobertura de líneas. CI en verde en Linux, macOS y Windows."
      mide: "Que el código hacía lo que sus tests esperaban en los tres sistemas."
      noMide: "Que las recomendaciones acertaran con el modelo."
    - valor: "96"
      etiqueta: "delegaciones reales"
      nota: "214 eventos registrados, del 2026-11-19 al 2026-11-23."
      mide: "Las delegaciones de trabajo real que registró el servidor esos días."
      noMide: "Si cada recomendación fue buena."
    - valor: "101"
      etiqueta: "problemas en la revisión externa"
      nota: "2026-11-22, con 6 revisores. Ninguno crítico."
      mide: "Lo que encontraron seis revisores en esa versión."
      noMide: "Que estuvieran resueltos. Los arreglos previstos para la 0.2.1 quedaron pendientes."
    - valor: "1.183"
      etiqueta: "descargas en npm"
      nota: "Del 2026-11-06 al 2026-12-05."
      mide: "Descargas del paquete, con CI y espejos incluidos."
      noMide: "Usuarios."
    - valor: "5"
      etiqueta: "versiones en npm en 3 días"
      nota: "Desde el 2026-11-19. La versión publicada entonces era la 0.2.0."
      mide: "El ritmo de publicación de esos días."
      noMide: "La madurez del proyecto."
limites:
  - "Los tres minutos son lo que me pasó con aquel plan. El incidente no se cronometró en una prueba independiente."
  - "El adaptador de Orca quedó sin verificar. La prueba con un modelo real no llegó a terminar."
  - "Los arreglos de la revisión externa, previstos para la 0.2.1, quedaron sin aplicar."
enlaces:
  - etiqueta: "Paquete en npm"
    url: "https://www.npmjs.com/package/t3-autopilot"
  - etiqueta: "Release v0.2.0"
    url: "https://github.com/pablosalme/t3-autopilot/releases/tag/v0.2.0"
---

Definí el producto, dirigí a los agentes que escribieron, revisaron y probaron el código, y validé cada entrega. Lo publiqué en npm y lo amplié a T3 Code, herdr y Orca. La prueba con un modelo real en Orca quedó sin terminar.

El servidor registró 96 delegaciones reales entre el 19 y el 23 de noviembre. Sé cuántas veces lo usé. Para saber si eligió bien en cada una habría que comprobar el resultado de esas recomendaciones.

Lo desconecté el 23 de noviembre de 2026. El código sigue en GitHub y el paquete en npm.
