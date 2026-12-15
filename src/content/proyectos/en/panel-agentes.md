---
titulo: "panel-agentes"
subtitulo: "Local monitor for AI agents"
hallazgo: "An independent review found 21 issues. 20 were real."
resumen: "I built a dashboard to see which agent was waiting for my reply. Along the way I found that ten different edits looked like a loop."
repo: "https://github.com/pablosalme/panel-agentes"
repoPublico: true
orden: 3
fecha: 2026-11-24
cronica:
  antes: "What if only the"
  trazo: "title repeats?"
  entrada: "My dashboard saw a loop in ten different edits. Then nine identical ones went by and it didn’t bat an eye."
  apertura:
    margen: "The alert"
    titulo: "Is anyone waiting for me?"
  cierre:
    margen: "The dashboard"
    titulo: "An alert doesn’t stop the agent."
stack:
  - "Node 24 and uncompiled TypeScript"
  - "node:sqlite, no runtime dependencies"
  - "Custom HTTP server with SSE"
  - "Framework-free JavaScript"
  - "macOS LaunchAgent"
  - "tsc, Biome and node --test"
problema:
  - "I’d open my T3 Code conversations one at a time to see if any agents had asked me a question. I wanted a dashboard that would tell me at a glance. While I was at it, I wanted to know if any of them had got stuck in a loop."
  - "In the first test, all ten edits had the same title, “Changed files”. That was enough for the detector. Inside the folder were ten different files."
papel:
  - "I defined the product and its limits: it only monitors, and only locally."
  - "I directed and prioritised every iteration."
  - "I asked other models for independent reviews."
autoria: "I decided what the dashboard should show and what to review first. Claude Opus and Claude Fable wrote the code, coordinated by the orchestrators. Other models reviewed it."
flujo:
  pie: "From a change in the database to the screen. The connection only exists while recomputing."
  pasos:
    - titulo: "T3 Code SQLite"
      detalle: "Opened read-only."
    - titulo: "stat"
      detalle: "Detects that the file has changed."
    - titulo: "Recompute"
      detalle: "Opens the connection, computes, closes it."
    - titulo: "SSE"
      detalle: "Sends only the changes, with backpressure."
    - titulo: "Browser"
      detalle: "On 127.0.0.1, with a strict CSP."
decisiones:
  - titulo: "What counts as repeating an edit?"
    texto: "Ten edits to ten different files shared the title “Changed files”. The dashboard flagged a loop. In another test, it missed nine identical edits with no title. The detector now compares the file, the length of the change and how it starts and ends. With that change, only the second example triggered a warning."
  - titulo: "Open the database in read-only mode"
    texto: "T3 Code's RPC API kept changing, required credentials and had no documentation. I chose to read its SQLite database. If a table or column is missing, the dashboard identifies it and keeps showing whatever it can still read."
  - titulo: "Minimal footprint"
    texto: "It detects changes with stat, only opens the connection while recomputing and sends just what changed over SSE, with backpressure."
  - titulo: "Local security"
    texto: "It only listens on 127.0.0.1, rejects foreign Host headers to stop DNS rebinding and only accepts GET and HEAD. The page ships a strict CSP and always writes text with textContent. It masks secrets and launches notifications with execFile and separate arguments."
fallos:
  lista:
    - titulo: "21 issues I had not seen"
      texto: "2 of them high. Of the 21, 20 were real."
      deteccion: "In an independent review carried out by other models."
      cambio: "The 20 real ones were fixed, each with its own test."
    - titulo: "The cards were rebuilt 60 times in 20 s"
      texto: "The page kept rebuilding the cards over and over."
      cambio: "As of 2026-11-24 the count is 0."
    - titulo: "210 texts below AA contrast"
      texto: "They did not reach the WCAG AA minimum contrast."
      cambio: "As of 2026-11-24 the count is 0."
evidencia:
  fecha: "2026-11-24"
  lista:
    - antes: "119"
      valor: "217"
      etiqueta: "tests"
      nota: "All green."
      mide: "That the code does what its tests expect."
      noMide: "Behaviour with data the tests do not cover."
    - valor: "21"
      etiqueta: "issues found in the independent review"
      nota: "2 high. 20 real, fixed with a test."
      mide: "What other models found in that review."
      noMide: "That there are none left."
    - antes: "27 ms"
      valor: "8 ms"
      etiqueta: "recompute time"
      mide: "The time it takes to recompute the state, on my machine."
      noMide: "Performance on another machine or with a different volume of data."
    - antes: "543 KB"
      valor: "57 KB"
      etiqueta: "default payload"
      mide: "The size of what is sent to the page by default."
      noMide: "The size with every detail expanded."
    - antes: "60"
      valor: "0"
      etiqueta: "times the cards were rebuilt in 20 s"
      mide: "The cards the page rebuilds in a 20 s window."
      noMide: "Smoothness in other browsers: it has only been tested in headless Chrome."
    - antes: "210"
      valor: "0"
      etiqueta: "texts below WCAG AA contrast"
      mide: "The colour contrast of the texts."
      noMide: "Full accessibility: it has not been tested with a screen reader."
limites:
  - "Eight matches in the last twenty calls trigger a warning. The agent might just be checking whether a task has finished. I need to see what's happening before stopping it."
  - "Only tested in headless Chrome, not in other browsers."
  - "Not tested with a screen reader."
  - "Not tested after a Mac restart."
  - "There is no demo or video of the actual dashboard. The sequences on this page are fictional."
enlaces:
  - etiqueta: "See the three detector test cases on GitHub"
    url: "https://github.com/pablosalme/panel-agentes/blob/f3bd0536896fae4ff2538105738eebd1d08440e9/test/metrics.test.ts#L137-L148"
---

I decided what the dashboard should show and what to review first. I set two ground rules. The dashboard could only observe, and everything stayed on my Mac.

Claude Opus and Claude Fable wrote the code with the orchestrators I used at the time. I asked other models to review it independently.
