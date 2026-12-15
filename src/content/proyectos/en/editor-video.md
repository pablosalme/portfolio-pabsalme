---
titulo: "Video editor"
subtitulo: "From raw recording to final MP4, with no drafts"
hallazgo: "Mean absolute timing error fell from 43.2 to 19.1\u00A0ms. It got worse for 7 of the 21 words."
resumen: "I built an editor to turn OBS recordings into subtitled MP4s. To improve sync, I tried using one tool for the transcript and another for the timing."
orden: 4
fecha: 2026-11-23
cronica:
  antes: "What about"
  trazo: "word 14?"
  entrada: "On the seventh word, the timing error fell from 147 to 3 ms. Pick that one example and the aligner looks great. There were twenty other words."
  apertura:
    margen: "Subtitles"
    titulo: "One tool for each job."
  cierre:
    margen: "The edit"
    titulo: "I get the last pass."
stack:
  - "Python"
  - "ffmpeg with libass and VideoToolbox"
  - "ElevenLabs Scribe"
  - "Montreal Forced Aligner 3.4.4"
  - "Apple Vision"
  - "HyperFrames on Node, with 16 effects"
problema:
  - "The editing kit I tried was slow, put my subtitles out of sync and didn’t feel like me. When I set out to build my own editor, I split the problem in two. What word did I say? When did I start saying it?"
  - "I left transcription to ElevenLabs Scribe. Then I fed the transcript and audio to Montreal Forced Aligner to time each word. I compared both sets of timings against an automatic acoustic reference."
  - "On word fourteen, the error went from 5 to 35 ms. Across the take, the mean fell from 43.2 to 19.1 ms. The error dropped on twelve words, stayed the same on two and rose on seven."
papel:
  - "I defined the requirements, the brand (2026-11-23) and four styles of my own."
  - "I directed the preliminary research: 7 reports and a synthesis."
  - "I set up the OBS recording: 4K camera, screen capture and microphone."
  - "My corrections to each edit become permanent rules."
autoria: "I directed the Claude Code agents that wrote the code. I started tracking changes in Git on 13 December 2026, when the editor was already working."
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
    texto: "I let ElevenLabs Scribe transcribe the audio and Montreal Forced Aligner locate the start of each word. For one word, the error fell from 147 to 3 ms. For another, it jumped from 5 to 35 ms. I'd have missed the second one if I'd only looked at the mean."
  - titulo: "A single ffmpeg pass with VideoToolbox"
    texto: "The whole edit comes out of one hardware encode, with no intermediate files."
  - titulo: "Align camera, screen and microphone by audio"
    texto: "The three sources are synchronised by their sound, with drift correction every 30 s."
  - titulo: "Self-review on every edit"
    texto: "Every edit goes through an automatic review of A/V, sync, clicks, loudness (LUFS) and safe zones."
evidencia:
  intro: "The averages and counts were recalculated on 14 December 2026 using the timings saved from the 24 November recording. The other checks date from 6 December. Figures marked “Documented” come from project reports."
  lista:
    - antes: "43.2 ms"
      valor: "19.1 ms"
      etiqueta: "mean absolute error in word start times"
      nota: "I compared Scribe and the aligner on the same 21 words in one take. The aligner did better on 12, tied on 2 and did worse on 7."
      mide: "How far each tool's start time was from the onset automatically detected in the audio."
      noMide: "How the subtitles look in the final video or how well this works for another speaker. The reference itself is automated."
      origen: comprobado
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
  - "The repository is private and its history doesn't cover the initial development."
  - "No sample videos have been published yet."
---

I set up OBS to record a 4K camera, my screen and my mic. I wanted one finished MP4, either a vertical reel (1080×1920) or a horizontal YouTube video (1920×1080), with no intermediate drafts.

I defined four styles and directed the Claude Code agents who wrote the editor. The engine checks sync, audio clicks and even how close the text gets to the edge of the frame. Then I watch the result. Each correction I make becomes a rule for the next edit.
