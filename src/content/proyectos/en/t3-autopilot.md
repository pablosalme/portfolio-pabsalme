---
titulo: "t3-autopilot"
subtitulo: "Which model to use for each subtask"
hallazgo: "I burned through a plan’s quota in three minutes."
resumen: "I wanted agents to pick a model for each task. The system had to tell the difference between running out of quota and a provider failure."
repo: "https://github.com/pablosalme/t3-autopilot"
repoPublico: true
orden: 7
fecha: 2026-11-19
cronica:
  antes: "My quota lasted"
  trazo: "three minutes."
  entrada: "That’s how fast I burned through a small plan’s quota. I wanted the agent to choose the right model. First it needed to know which plan I was on."
  apertura:
    margen: "The choice"
    titulo: "Is the provider down or am I out of quota?"
  cierre:
    margen: "The release"
    titulo: "Did it pick the right model?"
stack:
  - "TypeScript"
  - "MCP server over stdio (@modelcontextprotocol/sdk)"
  - "Node 22 and 24"
  - "Vitest, e2e with node:test, golden tests"
  - "Biome"
  - "GitHub Actions on Linux, macOS and Windows"
  - "npm"
problema:
  - "Every time I delegated a task, I had to pick a model and decide how much reasoning effort to give it. I built an MCP server to recommend both."
  - "A provider going down was one problem. Me hitting my plan’s limit was another. Those three minutes prompted a change to the tool. It gained subscription profiles. The recommendation could now distinguish “unavailable” from “failed”."
papel:
  - "I identified the problem: picking the model and effort level for every subtask by eye."
  - "I defined the product and what stays out of it."
  - "I directed the AI agents that wrote, reviewed and tested the code, and I validated every delivery."
  - "I published it as open source on npm."
  - "I extended it to three hosts: T3 Code, herdr and Orca."
autoria: "The code was written, reviewed and tested by AI agents. I decided what got built and validated every delivery."
figura: autopilot
decisiones:
  - titulo: "A standalone MCP server instead of patching the host"
    texto: "It worked with any orchestrator that spoke MCP, and each host plugged in through a HostAdapter without touching the engine."
  - titulo: "Subscription profiles, and “unavailable” kept apart from “failed”"
    texto: "The recommendation distinguished between running out of quota and failing. This came from the failure described below."
  - titulo: "Publishing without tokens"
    texto: "I published it without tokens using trusted publishing over OIDC, with SLSA provenance and 2FA."
fallos:
  lista:
    - titulo: "A plan with a minimal quota ran out in 3 minutes"
      texto: "It was a real failure, not a test case."
      cambio: "That was where subscription profiles came from. “Unavailable” stopped counting as “failed”."
evidencia:
  lista:
    - valor: "484"
      etiqueta: "tests"
      nota: "98.86% line coverage. CI green on Linux, macOS and Windows."
      mide: "That the code did what its tests expected on all three systems."
      noMide: "That the recommendations picked the right model."
    - valor: "96"
      etiqueta: "real delegations"
      nota: "214 logged events, from 2026-11-19 to 2026-11-23."
      mide: "The real-work delegations the server logged over those days."
      noMide: "Whether each recommendation was a good one."
    - valor: "101"
      etiqueta: "issues found in the external review"
      nota: "2026-11-22, with 6 reviewers. None critical."
      mide: "What six reviewers found in that version."
      noMide: "That they were fixed. The fixes planned for 0.2.1 were still pending."
    - valor: "1,183"
      etiqueta: "npm downloads"
      nota: "From 2026-11-06 to 2026-12-05."
      mide: "Downloads of the package, CI and mirrors included."
      noMide: "Users."
    - valor: "5"
      etiqueta: "npm versions in 3 days"
      nota: "Starting 2026-11-19. The published version at the time was 0.2.0."
      mide: "The release pace over those days."
      noMide: "The maturity of the project."
limites:
  - "The three minutes are my account of what happened with that plan. The incident wasn’t timed in an independent test."
  - "The Orca adapter remained unverified. The test against a real model never finished."
  - "The fixes from the external review, planned for 0.2.1, had not been applied."
enlaces:
  - etiqueta: "Package on npm"
    url: "https://www.npmjs.com/package/t3-autopilot"
  - etiqueta: "Release v0.2.0"
    url: "https://github.com/pablosalme/t3-autopilot/releases/tag/v0.2.0"
---

I defined the product, directed the agents who wrote, reviewed and tested the code, and validated each release. I published it on npm and extended it to T3 Code, herdr and Orca. The test with a real model on Orca never finished.

The server logged 96 real delegations between 19 and 23 November. I know how often I used it. To know how well it chose, I’d have to check the outcome of each recommendation.

I disconnected it on 23 November 2026. The code is still on GitHub and the package is on npm.
