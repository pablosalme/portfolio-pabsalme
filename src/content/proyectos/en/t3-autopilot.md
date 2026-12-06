---
titulo: "t3-autopilot"
subtitulo: "Which model to use for each subtask"
hallazgo: "A plan ran out in 3\u00A0minutes: running out of quota is not failing"
resumen: "Open-source MCP server that recommends a provider, model and effort level for each subtask of an AI orchestrator. I stopped using it on 2026-11-23."
estadoTipo: retirado
estadoCorto: "Retired on 2026-11-23"
estado: "Retired: I stopped using it on 2026-11-23. It is still published on npm (0.2.0) as open source."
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
    texto: "Running out of quota is not the same as failing, and the recommendation treats them differently. It comes from the failure described below."
  - titulo: "Publishing without tokens"
    texto: "It is published without tokens: trusted publishing over OIDC, with SLSA provenance and 2FA."
fallos:
  lista:
    - titulo: "A plan with a minimal quota ran out in 3 minutes"
      texto: "It was a real failure, not a test case."
      deteccion: "In real use."
      cambio: "That is where subscription profiles come from, and why “unavailable” does not count as “failed”."
evidencia:
  lista:
    - valor: "484"
      etiqueta: "tests"
      nota: "98.86% line coverage. CI green on Linux, macOS and Windows."
      mide: "That the code does what its tests expect on all three systems."
      noMide: "That the recommendations pick the right model."
    - valor: "96"
      etiqueta: "real delegations"
      nota: "214 logged events, from 2026-11-19 to 2026-11-23."
      mide: "My own real use over those days."
      noMide: "Use by other people, or whether each recommendation was a good one."
    - valor: "101"
      etiqueta: "issues found in the external review"
      nota: "2026-11-22, with 6 reviewers. None critical."
      mide: "What six reviewers found in that version."
      noMide: "That they are fixed: the fixes planned for 0.2.1 have not been applied."
    - valor: "1,183"
      etiqueta: "npm downloads"
      nota: "From 2026-11-06 to 2026-12-05."
      mide: "Downloads of the package, CI and mirrors included."
      noMide: "Users."
    - valor: "5"
      etiqueta: "npm versions in 3 days"
      nota: "Starting 2026-11-19. The published one is 0.2.0."
      mide: "The release pace over those days."
      noMide: "Maturity: I stopped using it afterwards."
limites:
  - "The Orca adapter is not verified: the test against a real model never finished."
  - "The fixes from the external review, planned for 0.2.1, have not been applied."
enlaces:
  - etiqueta: "Repository on GitHub"
    url: "https://github.com/pablosalme/t3-autopilot"
  - etiqueta: "Package on npm"
    url: "https://www.npmjs.com/package/t3-autopilot"
  - etiqueta: "Release v0.2.0"
    url: "https://github.com/pablosalme/t3-autopilot/releases/tag/v0.2.0"
---
