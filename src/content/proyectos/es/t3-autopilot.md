---
titulo: "t3-autopilot"
subtitulo: "Qué modelo usar para cada subtarea"
hallazgo: "Un plan se agotó en 3\u00A0minutos: quedarse sin cuota no es fallar"
resumen: "Servidor MCP de código abierto que recomienda proveedor, modelo y esfuerzo para cada subtarea de un orquestador de IA. Dejé de usarlo el 2026-11-23."
estadoTipo: retirado
estadoCorto: "Retirado el 2026-11-23"
estado: "Retirado: dejé de usarlo el 2026-11-23. Sigue publicado en npm (0.2.0) como código abierto."
orden: 1
fecha: 2026-11-19
stack:
  - "TypeScript"
  - "Servidor MCP por stdio (@modelcontextprotocol/sdk)"
  - "Node 22 y 24"
  - "Vitest, e2e con node:test y golden tests"
  - "Biome"
  - "GitHub Actions en Linux, macOS y Windows"
  - "npm"
problema:
  - "Un orquestador que reparte trabajo entre varios proveedores de modelos tiene que elegir modelo y esfuerzo para cada subtarea. Si lo hace a ojo, gasta cuota de más o elige mal el modelo."
  - "t3-autopilot recomienda proveedor, modelo y esfuerzo según el tipo de trabajo, los modelos disponibles y las suscripciones, y aprende de los resultados."
papel:
  - "Detecté el problema en mi propio uso."
  - "Definí el producto y lo que queda fuera."
  - "Dirigí a los agentes de IA que escribieron, revisaron y probaron el código, y validé cada entrega."
  - "Lo publiqué como código abierto en npm."
  - "Lo amplié a tres hosts: T3 Code, herdr y Orca."
autoria: "El código lo escribieron, revisaron y probaron agentes de IA. Yo decidí qué se construía y validé cada entrega."
figura: autopilot
decisiones:
  - titulo: "Servidor MCP propio en lugar de parchear el host"
    texto: "Así funciona con cualquier orquestador que hable MCP, y cada host entra por un HostAdapter sin tocar el motor."
  - titulo: "Perfiles de suscripción, y «no disponible» separado de «fallo»"
    texto: "Quedarse sin cuota no es lo mismo que fallar, y la recomendación los trata distinto. Sale del fallo que cuento abajo."
  - titulo: "Publicación sin tokens"
    texto: "Se publica sin tokens: trusted publishing por OIDC, con procedencia SLSA y 2FA."
fallos:
  lista:
    - titulo: "Un plan con cuota mínima se agotó en 3 minutos"
      texto: "Fue un error real, no un caso de prueba."
      deteccion: "En uso real."
      cambio: "De ahí salen los perfiles de suscripción y que «no disponible» no cuente como «fallo»."
evidencia:
  lista:
    - valor: "484"
      etiqueta: "tests"
      nota: "98,86 % de cobertura de líneas. CI en verde en Linux, macOS y Windows."
      mide: "Que el código hace lo que sus tests esperan en los tres sistemas."
      noMide: "Que las recomendaciones acierten con el modelo."
    - valor: "96"
      etiqueta: "delegaciones reales"
      nota: "214 eventos registrados, del 2026-11-19 al 2026-11-23."
      mide: "Mi uso real durante esos días."
      noMide: "Uso por otras personas, ni si cada recomendación fue buena."
    - valor: "101"
      etiqueta: "problemas en la revisión externa"
      nota: "2026-11-22, con 6 revisores. Ninguno crítico."
      mide: "Lo que encontraron seis revisores en esa versión."
      noMide: "Que estén resueltos: los arreglos previstos para la 0.2.1 siguen sin aplicar."
    - valor: "1.183"
      etiqueta: "descargas en npm"
      nota: "Del 2026-11-06 al 2026-12-05."
      mide: "Descargas del paquete, con CI y espejos incluidos."
      noMide: "Usuarios."
    - valor: "5"
      etiqueta: "versiones en npm en 3 días"
      nota: "Desde el 2026-11-19. La publicada es la 0.2.0."
      mide: "El ritmo de publicación de esos días."
      noMide: "Madurez: después dejé de usarlo."
limites:
  - "El adaptador de Orca no está verificado: la prueba con un modelo real no llegó a terminar."
  - "Los arreglos de la revisión externa, previstos para la 0.2.1, están sin aplicar."
enlaces:
  - etiqueta: "Repositorio en GitHub"
    url: "https://github.com/pablosalme/t3-autopilot"
  - etiqueta: "Paquete en npm"
    url: "https://www.npmjs.com/package/t3-autopilot"
  - etiqueta: "Release v0.2.0"
    url: "https://github.com/pablosalme/t3-autopilot/releases/tag/v0.2.0"
---
