---
titulo: "Editor de vídeo"
subtitulo: "De la grabación en bruto al MP4 final, sin borradores"
hallazgo: "Los tiempos por palabra de la transcripción erraban 43,2\u00A0ms; con un alineador, 19,1\u00A0ms"
resumen: "Motor que convierte cada grabación en bruto de OBS en un único MP4 final, en vertical o en horizontal, con subtítulos y autorrevisión."
estadoTipo: en-uso
estadoCorto: "En uso"
estado: "En uso, solo por mí. No tiene repositorio público ni control de versiones."
orden: 4
fecha: 2026-11-23
stack:
  - "Python"
  - "ffmpeg con libass y VideoToolbox"
  - "ElevenLabs Scribe"
  - "Montreal Forced Aligner 3.4.4"
  - "Apple Vision"
  - "HyperFrames sobre Node, con 16 efectos"
problema:
  - "De cada grabación en bruto de OBS quiero un único MP4 final, en reel (1080×1920) o en formato YouTube (1920×1080), sin borradores intermedios."
  - "El kit de edición ajeno que usaba era lento, desfasaba los subtítulos y no tenía mi estilo."
papel:
  - "Definí los requisitos, la marca (2026-11-23) y cuatro estilos propios."
  - "Dirigí la investigación previa: 7 informes y una síntesis."
  - "Monté la grabación en OBS: cámara 4K, captura de pantalla y micrófono."
  - "Mis correcciones a cada montaje pasan a ser reglas permanentes."
autoria: "El código lo escribieron agentes de Claude Code dirigidos por mí. El proyecto no tiene control de versiones, así que esa autoría no se puede comprobar en un historial."
flujo:
  pie: "Esquema simplificado del motor: de la grabación al MP4 final."
  pasos:
    - titulo: "Grabación de OBS"
      detalle: "Cámara, pantalla y micrófono."
    - titulo: "Alineación por audio"
      detalle: "Corrige la deriva cada 30 s."
    - titulo: "Texto y tiempos"
      detalle: "Scribe transcribe; MFA fija los tiempos."
    - titulo: "Un pase de ffmpeg"
      detalle: "Codifica con VideoToolbox."
    - titulo: "Autorrevisión"
      detalle: "A/V, sincronía, chasquidos, LUFS y zonas seguras."
    - titulo: "MP4 final"
      detalle: "Reel o YouTube."
decisiones:
  - titulo: "Scribe para el texto, MFA para los tiempos"
    texto: "ElevenLabs Scribe transcribe y Montreal Forced Aligner fija cuándo suena cada palabra. Los tiempos que da el transcriptor no bastan para subtítulos palabra a palabra: es el dato que titula este caso."
  - titulo: "Un solo pase de ffmpeg con VideoToolbox"
    texto: "Todo el montaje sale de una única codificación por hardware, sin ficheros intermedios."
  - titulo: "Alinear cámara, pantalla y micro por el audio"
    texto: "Las tres fuentes se sincronizan por su sonido, con corrección de deriva cada 30 s."
  - titulo: "Autorrevisión en cada montaje"
    texto: "Cada montaje pasa una revisión automática de A/V, sincronía, chasquidos, sonoridad (LUFS) y zonas seguras."
evidencia:
  intro: "Hay dos orígenes. «Comprobado»: lo medí el 2026-12-06, al preparar este caso. «Documentado»: sale de la documentación del propio proyecto y no se ha vuelto a medir."
  lista:
    - antes: "43,2 ms"
      valor: "19,1 ms"
      etiqueta: "error medio de los tiempos por palabra"
      nota: "Con los tiempos de ElevenLabs Scribe y con Montreal Forced Aligner, en una toma real de YouTube."
      mide: "Cuánto se aparta de la voz el tiempo de cada palabra, en esa toma."
      noMide: "Otras tomas, voces o idiomas: es una sola grabación."
      origen: documentado
    - valor: "128"
      etiqueta: "tests"
      nota: "Pasan en 76,5 s."
      mide: "Que el motor hace lo que sus tests esperan."
      noMide: "Que un montaje quede bien: eso lo reviso yo."
      origen: comprobado
    - antes: "62,16 s"
      valor: "45,76 s"
      etiqueta: "duración, de la grabación en bruto al MP4 final"
      nota: "Es un reel. En otro vídeo, horizontal, de 117,92 s a 92,64 s."
      mide: "Cuánto recorta el montaje en dos vídeos distintos."
      noMide: "Una mejora frente al sistema anterior, ni el tiempo que tarda en procesarlos."
      origen: comprobado
    - valor: "20,4 s"
      etiqueta: "para codificar 118 s de vídeo a 1080p"
      nota: "12,8 s de CPU, frente a 117 s con x264."
      mide: "La codificación por hardware en mi equipo."
      noMide: "El rendimiento en otro equipo, ni la calidad de imagen frente a x264."
      origen: documentado
    - valor: "25,6–41,6 s"
      etiqueta: "de máquina por vídeo"
      nota: "Sin contar MFA ni la revisión."
      mide: "El tiempo de proceso del motor."
      noMide: "El tiempo total hasta publicar: faltan la alineación y mi revisión."
      origen: documentado
    - valor: "14–31 ms"
      etiqueta: "error de sincronía de los subtítulos"
      mide: "Cuánto se separa cada subtítulo de la voz en el montaje final."
      noMide: "Que el texto del subtítulo sea correcto."
      origen: documentado
    - valor: "0,00 ms"
      etiqueta: "diferencia entre audio y vídeo"
      mide: "La sincronía de las dos pistas del MP4 final."
      noMide: "La sincronía de labios tal como se percibe."
      origen: documentado
    - valor: "−14 LUFS"
      etiqueta: "sonoridad de salida"
      nota: "Pico real de −1,1 dBTP."
      mide: "El nivel de audio del MP4 final."
      noMide: "La calidad de la voz o de la grabación."
      origen: documentado
limites:
  - "Las cifras marcadas como «documentado» salen de la documentación del proyecto: no las ha medido nadie externo."
  - "No hay cifras fiables del sistema anterior, así que no cuantifico la mejora."
  - "No hay repositorio público ni historial de versiones."
  - "Todavía no hay vídeos de muestra publicados."
---
