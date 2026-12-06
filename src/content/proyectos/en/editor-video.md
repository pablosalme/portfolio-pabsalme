---
titulo: "Video editor"
subtitulo: "From raw recording to final MP4, with no drafts"
hallazgo: "The transcript's word timings were off by 43.2\u00A0ms; with a forced aligner, 19.1\u00A0ms"
resumen: "An engine that turns each raw OBS recording into a single final MP4, vertical or horizontal, with subtitles and a self-review pass."
estadoTipo: en-uso
estadoCorto: "In use"
estado: "In use, by me only. It has no public repository and no version control."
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
    texto: "ElevenLabs Scribe transcribes and Montreal Forced Aligner sets when each word is spoken. The timings the transcriber returns are not enough for word-by-word subtitles: that is the figure in the title of this case."
  - titulo: "A single ffmpeg pass with VideoToolbox"
    texto: "The whole edit comes out of one hardware encode, with no intermediate files."
  - titulo: "Align camera, screen and microphone by audio"
    texto: "The three sources are synchronised by their sound, with drift correction every 30 s."
  - titulo: "Self-review on every edit"
    texto: "Every edit goes through an automatic review of A/V, sync, clicks, loudness (LUFS) and safe zones."
evidencia:
  intro: "There are two sources. “Checked”: I measured it on 2026-12-06, while preparing this case. “Documented”: it comes from the project's own documentation and has not been measured again."
  lista:
    - antes: "43.2 ms"
      valor: "19.1 ms"
      etiqueta: "mean error of the per-word timings"
      nota: "With ElevenLabs Scribe's own timings and with Montreal Forced Aligner, on one real YouTube take."
      mide: "How far each word's timing is from the voice, on that take."
      noMide: "Other takes, voices or languages: it is a single recording."
      origen: documentado
    - valor: "128"
      etiqueta: "tests"
      nota: "They pass in 76.5 s."
      mide: "That the engine does what its tests expect."
      noMide: "That an edit looks right: I review that myself."
      origen: comprobado
    - antes: "62.16 s"
      valor: "45.76 s"
      etiqueta: "duration, from raw recording to final MP4"
      nota: "This one is a reel. In another, horizontal video, from 117.92 s to 92.64 s."
      mide: "How much the edit trims, in two different videos."
      noMide: "An improvement over the previous setup, or the time it takes to process them."
      origen: comprobado
    - valor: "20.4 s"
      etiqueta: "to encode 118 s of 1080p video"
      nota: "12.8 s of CPU, against 117 s with x264."
      mide: "Hardware encoding on my machine."
      noMide: "Performance on another machine, or image quality against x264."
      origen: documentado
    - valor: "25.6–41.6 s"
      etiqueta: "of machine time per video"
      nota: "Not counting MFA or the review."
      mide: "The engine's processing time."
      noMide: "The total time until publishing: alignment and my own review are missing."
      origen: documentado
    - valor: "14–31 ms"
      etiqueta: "subtitle sync error"
      mide: "How far each subtitle is from the voice in the final edit."
      noMide: "That the subtitle text is correct."
      origen: documentado
    - valor: "0.00 ms"
      etiqueta: "difference between audio and video"
      mide: "The sync of the two tracks in the final MP4."
      noMide: "Lip sync as it is perceived."
      origen: documentado
    - valor: "−14 LUFS"
      etiqueta: "output loudness"
      nota: "True peak of −1.1 dBTP."
      mide: "The audio level of the final MP4."
      noMide: "The quality of the voice or of the recording."
      origen: documentado
limites:
  - "The figures marked “documented” come from the project's documentation: nobody external has measured them."
  - "There are no reliable figures for the previous setup, so I do not quantify the improvement."
  - "There is no public repository and no version history."
  - "No sample videos have been published yet."
---
