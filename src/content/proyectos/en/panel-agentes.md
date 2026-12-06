---
titulo: "panel-agentes"
subtitulo: "Local monitor for AI agents"
resumen: "A local, read-only dashboard that shows live which AI agents are working, which are waiting and which are stuck."
estadoCorto: "Private repository"
estado: "Private repository. It only runs locally and it only monitors."
orden: 3
fecha: 2026-11-24
stack:
  - "Node 24 and uncompiled TypeScript"
  - "node:sqlite, no runtime dependencies"
  - "Custom HTTP server with SSE"
  - "Framework-free JavaScript"
  - "macOS LaunchAgent"
  - "tsc, Biome and node --test"
problema:
  - "Anyone running many AI agents at once in T3 Code, with one orchestrator per project, child agents and subagents, loses track of what is working, what is waiting for an answer and what is stuck or has failed."
  - "The dashboard shows it live, at a glance and read-only."
papel:
  - "I defined the product and its limits: it only monitors, only locally, with a private repository."
  - "I directed and prioritised every iteration."
  - "I asked other models for independent reviews."
autoria: "The code was written by AI agents (Claude Opus and Claude Fable) coordinated by orchestrators, with review from other models. It is not code I wrote by hand."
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
  - titulo: "Read the database, not the API"
    texto: "The dashboard reads T3 Code's SQLite database read-only instead of its RPC API, which is undocumented, changes and asks for credentials. The schema is versioned: if it changes, the dashboard keeps working where it can and warns by naming the missing table or column."
  - titulo: "Minimal footprint"
    texto: "It detects changes with stat, only opens the connection while recomputing and sends just what changed over SSE, with backpressure."
  - titulo: "Local security"
    texto: "It only listens on 127.0.0.1, rejects foreign Host headers to stop DNS rebinding and only accepts GET and HEAD. The page ships a strict CSP and always writes text with textContent. It masks secrets and launches notifications with execFile and separate arguments."
cifras:
  fecha: "2026-11-24"
  lista:
    - antes: "119"
      valor: "217"
      etiqueta: "tests"
      nota: "All green."
      portada: true
    - antes: "27 ms"
      valor: "8 ms"
      etiqueta: "recompute time"
      portada: true
    - antes: "543 KB"
      valor: "57 KB"
      etiqueta: "default payload"
    - antes: "60"
      valor: "0"
      etiqueta: "times the cards were rebuilt in 20 s"
    - antes: "210"
      valor: "0"
      etiqueta: "texts below WCAG AA contrast"
    - valor: "21"
      etiqueta: "issues found in the independent review"
      nota: "2 of them high. 20 were real and were fixed with a test."
limites:
  - "There are no usage metrics."
  - "Only tested in headless Chrome, not in other browsers."
  - "Not tested with a screen reader."
  - "Not tested after a Mac restart."
  - "The repository is private: there is no link, demo or video."
---
