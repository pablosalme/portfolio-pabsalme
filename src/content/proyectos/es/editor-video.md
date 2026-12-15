---
titulo: "Editor de vídeo"
subtitulo: "De la grabación en bruto al MP4 final, sin borradores"
hallazgo: "El error absoluto medio bajó de 43,2 a 19,1\u00A0ms. En 7 de las 21 palabras subió."
resumen: "Me hice un editor para pasar de OBS a un MP4 con subtítulos. Probé una herramienta para transcribir y otra para decidir cuándo sale cada palabra."
orden: 4
fecha: 2026-11-23
cronica:
  antes: "¿Y la palabra"
  trazo: "catorce?"
  entrada: "En la séptima palabra, el error de sincronía bajó de 147 a 3 ms. Si te enseño solo esa, el alineador sale estupendo. Quedan otras veinte."
  apertura:
    margen: "Los subtítulos"
    titulo: "Una herramienta para cada cosa."
  cierre:
    margen: "El montaje"
    titulo: "El último pase me toca a mí."
stack:
  - "Python"
  - "ffmpeg con libass y VideoToolbox"
  - "ElevenLabs Scribe"
  - "Montreal Forced Aligner 3.4.4"
  - "Apple Vision"
  - "HyperFrames sobre Node, con 16 efectos"
problema:
  - "Probé un kit de edición que iba lento, me desfasaba los subtítulos y no tenía mi estilo. Al hacerme mi propio editor separé dos preguntas. ¿Qué palabra he dicho? ¿En qué momento he empezado a decirla?"
  - "Dejé la transcripción en manos de ElevenLabs Scribe. Luego pasé el texto y el audio a Montreal Forced Aligner para que situara cada palabra. Comparé los tiempos de ambos con una referencia acústica automática."
  - "En la palabra catorce, el error pasó de 5 a 35 ms. En el conjunto de la toma, la media bajó de 43,2 a 19,1 ms. Bajó en doce palabras, se quedó igual en dos y subió en siete."
papel:
  - "Definí los requisitos, la marca (2026-11-23) y cuatro estilos propios."
  - "Dirigí la investigación previa: 7 informes y una síntesis."
  - "Monté la grabación en OBS: cámara 4K, captura de pantalla y micrófono."
  - "Mis correcciones a cada montaje pasan a ser reglas permanentes."
autoria: "Dirigí a los agentes de Claude Code que escribieron el código. Empecé a guardar el historial en Git el 13 de diciembre de 2026, cuando el editor ya funcionaba."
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
    texto: "Dejé que ElevenLabs Scribe transcribiera el audio y que Montreal Forced Aligner buscara el inicio de cada palabra. En una, el error pasó de 147 a 3 ms. En otra, de 5 a 35 ms. Si solo miro la media, me pierdo la segunda."
  - titulo: "Un solo pase de ffmpeg con VideoToolbox"
    texto: "Todo el montaje sale de una única codificación por hardware, sin ficheros intermedios."
  - titulo: "Alinear cámara, pantalla y micro por el audio"
    texto: "Las tres fuentes se sincronizan por su sonido, con corrección de deriva cada 30 s."
  - titulo: "Autorrevisión en cada montaje"
    texto: "Cada montaje pasa una revisión automática de A/V, sincronía, chasquidos, sonoridad (LUFS) y zonas seguras."
evidencia:
  intro: "El 14 de diciembre de 2026 se recalcularon las medias y los recuentos con los tiempos guardados de la toma del 24 de noviembre. Las otras comprobaciones son del 6 de diciembre. Los datos marcados como «documentado» proceden de informes del proyecto."
  lista:
    - antes: "43,2 ms"
      valor: "19,1 ms"
      etiqueta: "error absoluto medio al marcar el inicio de cada palabra"
      nota: "Comparé Scribe y el alineador en las mismas 21 palabras de una toma. Con el alineador, el error bajó en 12, se mantuvo en 2 y subió en 7."
      mide: "La distancia entre el inicio que marcó cada herramienta y el que detectó automáticamente el análisis del audio."
      noMide: "Cómo se ve el subtítulo en el vídeo terminado ni qué pasaría con otra voz. La referencia también es automática."
      origen: comprobado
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
  - "El repositorio es privado y el historial no cubre el desarrollo inicial."
  - "Todavía no hay vídeos de muestra publicados."
---

Monté la grabación en OBS con una cámara 4K, la pantalla y el micro. Quería que el editor me devolviera un único MP4, en vertical para un reel (1080×1920) o en horizontal para YouTube (1920×1080), sin borradores intermedios.

Definí cuatro estilos y dirigí a los agentes de Claude Code que escribieron el editor. El motor revisa la sincronía, los chasquidos y hasta dónde puede llegar el texto. Luego veo el resultado. Cada corrección que hago pasa a ser una regla para el siguiente montaje.
