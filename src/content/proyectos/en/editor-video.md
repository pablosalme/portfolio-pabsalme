---
titulo: "Video editor"
subtitulo: "From raw recording to final MP4, with no drafts"
resumen: "An engine that turns each raw OBS recording into a single final MP4, vertical or horizontal, with subtitles and a self-review pass."
estadoCorto: "Own use"
estado: "For my own use. It has no public repository and no version control."
orden: 4
fecha: 2026-11-23
stack:
  - "Python"
  - "ffmpeg with libass and VideoToolbox"
  - "ElevenLabs Scribe"
  - "Montreal Forced Aligner 3.4.4"
  - "Apple Vision"
  - "HyperFrames on Node, with 16 effects"
problema:
  - "From each raw OBS recording I want a single final MP4, as a reel (1080×1920) or in YouTube format (1920×1080), with no intermediate drafts."
  - "The third-party editing kit I was using was slow, drifted the subtitles out of sync and did not have my style."
papel:
  - "I defined the requirements, the brand (2026-11-23) and four styles of my own."
  - "I directed the preliminary research: 7 reports and a synthesis."
  - "I set up the OBS recording: 4K camera, screen capture and microphone."
  - "My corrections to each edit become permanent rules."
autoria: "The code was written by Claude Code agents directed by me. The project has no version control, so that authorship cannot be checked against a history."
flujo:
  pie: "Simplified outline of the engine: from the recording to the final MP4."
  pasos:
    - titulo: "OBS recording"
      detalle: "Camera, screen and microphone."
    - titulo: "Audio alignment"
      detalle: "Corrects drift every 30 s."
    - titulo: "Text and timing"
      detalle: "Scribe transcribes; MFA sets the timings."
    - titulo: "One ffmpeg pass"
      detalle: "Encodes with VideoToolbox."
    - titulo: "Self-review"
      detalle: "A/V, sync, clicks, LUFS and safe zones."
    - titulo: "Final MP4"
      detalle: "Reel or YouTube."
decisiones:
  - titulo: "Scribe for the text, MFA for the timing"
    texto: "Scribe transcribes and Montreal Forced Aligner sets when each word is spoken. On a real YouTube take, the mean error of the per-word timings is 19.1 ms with Montreal Forced Aligner, against 43.2 ms with ElevenLabs Scribe's own timings."
  - titulo: "A single ffmpeg pass with VideoToolbox"
    texto: "118 s of 1080p video encode in 20.4 s, using 12.8 s of CPU against 117 s with x264."
  - titulo: "Align camera, screen and microphone by audio"
    texto: "The three sources are synchronised by their sound, with drift correction every 30 s."
  - titulo: "Self-review on every edit"
    texto: "Every edit goes through an automatic review of A/V, sync, clicks, loudness (LUFS) and safe zones."
cifras:
  intro: "There are two sources. “Checked” means measurements repeated on 2026-12-06. “Documented” means figures from the project's own documentation, not measured again."
  lista:
    - valor: "128"
      etiqueta: "tests"
      nota: "They pass in 76.5 s."
      origen: comprobado
      portada: true
    - valor: "7,927"
      etiqueta: "lines in the engine"
      nota: "Plus 1,778 lines of tests."
      origen: comprobado
      portada: true
    - antes: "62.16 s"
      valor: "45.76 s"
      etiqueta: "from raw recording to final edit"
      nota: "In another video, from 117.92 s to 92.64 s."
      origen: comprobado
    - valor: "25.6–41.6 s"
      etiqueta: "of machine time per video"
      nota: "Not counting MFA or the review."
      origen: documentado
    - valor: "14–31 ms"
      etiqueta: "subtitle offset"
      origen: documentado
    - valor: "0.00 ms"
      etiqueta: "offset between audio and video"
      origen: documentado
    - valor: "−14 LUFS"
      etiqueta: "output loudness"
      nota: "True peak of −1.1 dBTP."
      origen: documentado
limites:
  - "The figures marked “documented”, and those in the decisions, come from the project's documentation: nobody external has measured them."
  - "There are no reliable figures for the previous setup, so I do not quantify the improvement."
  - "There is no public repository and no version history."
  - "No sample videos have been published yet."
---
