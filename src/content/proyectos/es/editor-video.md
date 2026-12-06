---
titulo: "Editor de vídeo"
subtitulo: "De la grabación en bruto al MP4 final, sin borradores"
resumen: "Motor que convierte cada grabación en bruto de OBS en un único MP4 final, en vertical o en horizontal, con subtítulos y autorrevisión."
estadoCorto: "Uso propio"
estado: "De uso propio. No tiene repositorio público ni control de versiones."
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
    texto: "Scribe transcribe y Montreal Forced Aligner fija cuándo suena cada palabra. En una toma real de YouTube, el error medio de los tiempos por palabra es de 19,1 ms con Montreal Forced Aligner, frente a 43,2 ms con los tiempos de ElevenLabs Scribe."
  - titulo: "Un solo pase de ffmpeg con VideoToolbox"
    texto: "118 s de vídeo a 1080p se codifican en 20,4 s, con 12,8 s de CPU frente a 117 s con x264."
  - titulo: "Alinear cámara, pantalla y micro por el audio"
    texto: "Las tres fuentes se sincronizan por su sonido, con corrección de deriva cada 30 s."
  - titulo: "Autorrevisión en cada montaje"
    texto: "Cada montaje pasa una revisión automática de A/V, sincronía, chasquidos, sonoridad (LUFS) y zonas seguras."
cifras:
  intro: "Hay dos orígenes. «Comprobado» son mediciones repetidas el 2026-12-06. «Documentado» son cifras de la documentación del propio proyecto, sin volver a medir."
  lista:
    - valor: "128"
      etiqueta: "tests"
      nota: "Pasan en 76,5 s."
      origen: comprobado
      portada: true
    - valor: "7.927"
      etiqueta: "líneas en el motor"
      nota: "Más 1.778 líneas de tests."
      origen: comprobado
      portada: true
    - antes: "62,16 s"
      valor: "45,76 s"
      etiqueta: "de la grabación en bruto al montaje final"
      nota: "En otro vídeo, de 117,92 s a 92,64 s."
      origen: comprobado
    - valor: "25,6–41,6 s"
      etiqueta: "de máquina por vídeo"
      nota: "Sin contar MFA ni la revisión."
      origen: documentado
    - valor: "14–31 ms"
      etiqueta: "desfase de los subtítulos"
      origen: documentado
    - valor: "0,00 ms"
      etiqueta: "desfase entre audio y vídeo"
      origen: documentado
    - valor: "−14 LUFS"
      etiqueta: "sonoridad de salida"
      nota: "Pico real de −1,1 dBTP."
      origen: documentado
limites:
  - "Las cifras marcadas como «documentado», y las de las decisiones, salen de la documentación del proyecto: no las ha medido nadie externo."
  - "No hay cifras fiables del sistema anterior, así que no cuantifico la mejora."
  - "No hay repositorio público ni historial de versiones."
  - "Todavía no hay vídeos de muestra publicados."
---
