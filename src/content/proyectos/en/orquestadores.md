---
titulo: "Orchestrator system and Supervisor"
subtitulo: "One coordinating agent per project and a daily audit"
resumen: "One AI orchestrator per project, rules in a single file and a Supervisor that audits daily. Only what is mine to decide reaches me."
estadoCorto: "Running"
estado: "Running since 2026-11-16. It is a system for my own use."
orden: 2
fecha: 2026-11-16
stack:
  - "T3 Code with MCP tools: delegate_task, t3_thread_send, t3_thread_list and t3_pending_request"
  - "Opus 5.5 by default"
  - "Fable 5.2 for creative work, UI and video"
  - "Sonnet and Haiku for sweeps"
  - "Grok 4.7 as a second opinion, read-only"
  - "A single Markdown rules file, linked from 4 tools"
  - "One state and lessons file per orchestrator"
  - "Supervisor with a dashboard and a scheduled daily audit"
problema:
  - "Around 13 areas of work, many open threads with agents and several model providers. I ended up as the messenger between agents, with no control and no memory from one session to the next."
papel:
  - "I design the system and its rules."
  - "I make the decisions that change the outcome: which models are used and which projects are opened or retired."
  - "Only what is mine gets escalated to me: secrets, product or voice decisions, and anything irreversible or public."
autoria: "The agents coordinate, execute, audit and correct themselves. I design the rules and decide."
figura: orquestadores
decisiones:
  - titulo: "The orchestrator coordinates and does not execute"
    texto: "Since it does not do the work itself, any model can fill that role."
  - titulo: "Neutral rules in one place"
    texto: "A single Markdown file, linked from the four tools that read it."
  - titulo: "One orchestrator per project"
    texto: "I talk to a single thread per project."
  - titulo: "An independent Supervisor"
    texto: "It audits every orchestrator daily, with reviewers from a different provider."
  - titulo: "Lessons with an identifier"
    texto: "Each lesson has its own id and is re-read on every turn."
  - titulo: "Only Claude writes code"
    texto: "Grok provides information as a second opinion, never orders."
  - titulo: "Archive and reuse"
    texto: "Threads are archived and reused instead of being deleted or created again."
  - titulo: "The agent decides what is reversible"
    texto: "I am only asked about what is irreversible or what changes the outcome."
cifras:
  fecha: "2026-12-06"
  lista:
    - valor: "13"
      etiqueta: "active orchestrators"
      nota: "Plus the Supervisor."
      portada: true
    - valor: "123"
      etiqueta: "lessons recorded"
      nota: "121 of them confirmed."
      portada: true
    - valor: "21"
      etiqueta: "days running"
      nota: "Since 2026-11-16."
    - valor: "13"
      etiqueta: "days audited"
      nota: "From 2026-11-20 to 2026-12-05."
    - valor: "~30"
      etiqueta: "rules"
      nota: "In a single file shared by 4 tools."
ejemplos:
  titulo: "Self-correction"
  intro: "Three corrections the system made on its own, told without internal data."
  lista:
    - titulo: "A rule that broke itself"
      texto: "A rule banned an expensive reasoning mode by naming its keyword, and that same keyword switched the mode on every time the rule was loaded. The Supervisor caught it, the rule was rewritten and 12 files were cleaned up that same day. A later search returns 0 matches."
    - titulo: "Fix the cause, not each agent"
      texto: "Agents kept pinning themselves back to my thread list without being asked. The cause was in the onboarding rule and it was fixed there, not agent by agent."
    - titulo: "Why the audit is daily"
      texto: "One orchestrator was not re-reading its state at the start of each turn. The repeat offences were logged and the lesson was tightened each time."
limites:
  - "The exact number of Supervisor runs has not been checked."
  - "Until 2026-12-06 the Supervisor's reviewers used Codex; since then, only Claude and Grok."
  - "Only the outline and anonymised examples are shown here: the actual rules and state files are not public."
---
