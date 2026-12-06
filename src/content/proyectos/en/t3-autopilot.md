---
titulo: "t3-autopilot"
subtitulo: "Which model to use for each subtask"
resumen: "Open-source MCP server that recommends a provider, model and effort level for each subtask an AI agent orchestrator delegates."
estadoCorto: "Open source"
estado: "Published on npm (0.2.0) as open source. I disconnected it from my own setup on 2026-11-23 and have not used it since."
orden: 1
fecha: 2026-11-19
stack:
  - "TypeScript"
  - "MCP server over stdio (@modelcontextprotocol/sdk)"
  - "Node 22 and 24"
  - "Vitest, e2e with node:test, golden tests"
  - "Biome"
  - "GitHub Actions on Linux, macOS and Windows"
  - "npm"
problema:
  - "An orchestrator that spreads work across several model providers has to pick a model and an effort level for every subtask. Done by eye, it either burns more quota than it needs or picks the wrong model."
  - "t3-autopilot recommends a provider, model and effort level based on the kind of work, the models available and the subscriptions in place, and it learns from the results."
papel:
  - "I spotted the problem in my own use."
  - "I defined the product and what stays out of it."
  - "I directed the AI agents that wrote, reviewed and tested the code, and I validated every delivery."
  - "I published it as open source on npm."
  - "I extended it to three hosts: T3 Code, herdr and Orca."
autoria: "The code was written, reviewed and tested by AI agents. I decided what got built and validated every delivery."
figura: autopilot
decisiones:
  - titulo: "A standalone MCP server instead of patching the host"
    texto: "It works with any orchestrator that speaks MCP, and each host plugs in through a HostAdapter without touching the engine."
  - titulo: "Subscription profiles, and “unavailable” kept apart from “failed”"
    texto: "This comes from a real failure: a plan with a minimal quota ran out in 3 minutes. Running out of quota is not the same as failing, and the recommendation treats them differently."
  - titulo: "Publishing without tokens"
    texto: "Trusted publishing over OIDC, with SLSA provenance and 2FA. No npm token is stored anywhere."
cifras:
  lista:
    - valor: "484"
      etiqueta: "tests"
      nota: "98.86% line coverage. CI green on Linux, macOS and Windows."
      portada: true
    - valor: "96"
      etiqueta: "real delegations"
      nota: "214 logged events, from 2026-11-19 to 2026-11-23."
      portada: true
    - valor: "5"
      etiqueta: "npm versions in 3 days"
      nota: "Starting 2026-11-19. The published one is 0.2.0."
    - valor: "1,183"
      etiqueta: "npm downloads"
      nota: "From 2026-11-06 to 2026-12-05. They include CI and mirrors: they are not users."
    - valor: "101"
      etiqueta: "issues found in the external review"
      nota: "2026-11-22, with 6 reviewers. None critical."
limites:
  - "It is not in use: I disconnected it from my setup on 2026-11-23. The real delegations are from the days before that."
  - "The fixes from the external review, planned for 0.2.1, have not been applied."
  - "The Orca adapter is not verified: the test against a real model never finished."
  - "npm downloads do not measure users."
enlaces:
  - etiqueta: "Repository on GitHub"
    url: "https://github.com/pablosalme/t3-autopilot"
  - etiqueta: "Package on npm"
    url: "https://www.npmjs.com/package/t3-autopilot"
  - etiqueta: "Release v0.2.0"
    url: "https://github.com/pablosalme/t3-autopilot/releases/tag/v0.2.0"
---
