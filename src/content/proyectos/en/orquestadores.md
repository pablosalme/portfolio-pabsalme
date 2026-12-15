---
titulo: "Orchestrator system and Supervisor"
subtitulo: "One coordinating agent per project and a daily audit"
hallazgo: "A rule banned an expensive reasoning mode and switched it on just by naming it."
resumen: "I had one AI orchestrator per project, a single rules file and a Supervisor that ran daily audits. Only decisions I had to make reached me."
orden: 6
fecha: 2026-11-16
cronica:
  antes: "I banned it."
  trazo: "It turned on."
  entrada: "I set a rule to keep agents from using an expensive reasoning mode. Just reading its name switched it on. And I’d put the name in the rule."
  apertura:
    margen: "The rules"
    titulo: "The instruction was the bug."
  cierre:
    margen: "Retirement"
    titulo: "Back to delegating directly."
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
  - "I kept playing messenger between agents. With so many conversations open, I had to start each new session by explaining what we’d decided in the last one."
  - "I designed a system with a coordinator for each project and a Supervisor to review them daily. I decided on the rules, which model did each job and which projects were in or out."
  - "The Supervisor spotted the word that activated the expensive mode. The rule was rewritten and twelve files were cleaned up that same day. The next search returned zero matches."
papel:
  - "I designed the system and its rules."
  - "I made the decisions that changed the outcome, from which model did each job to which projects entered or left the system."
  - "The agents only asked me about secrets, product or voice decisions and anything irreversible or public."
autoria: "The agents coordinated, executed, audited and corrected themselves. I designed the rules and made the decisions."
figura: orquestadores
decisiones:
  - titulo: "The orchestrator coordinated and did not execute"
    texto: "Since it did not do the work itself, any model could fill that role."
  - titulo: "Neutral rules in one place"
    texto: "A single Markdown file, linked from the four tools that used it."
  - titulo: "One orchestrator per project"
    texto: "I kept a single thread per project."
  - titulo: "An independent Supervisor"
    texto: "It audited every orchestrator daily, with reviewers from a different provider."
  - titulo: "Lessons with an identifier"
    texto: "Each lesson had its own ID and was re-read on every turn."
  - titulo: "Only Claude wrote code"
    texto: "Grok provided a second opinion and never gave orders."
  - titulo: "Archive and reuse"
    texto: "Threads were archived and reused instead of being deleted or created again."
  - titulo: "The agent handled reversible decisions"
    texto: "I was only asked about irreversible choices or ones that changed the outcome."
fallos:
  intro: "Three failures of the system itself, told without internal data."
  lista:
    - titulo: "A rule that broke itself"
      texto: "It banned an expensive reasoning mode by writing out its keyword, and that same keyword switched the mode on every time the rule was loaded."
      deteccion: "The Supervisor caught it."
      cambio: "The rule was rewritten and 12 files were cleaned up that same day. A later search returned 0 matches."
    - titulo: "Agents pinning themselves to my list"
      texto: "They kept pinning themselves back to my thread list without being asked."
      cambio: "The cause was in the onboarding rule and it was fixed there, not agent by agent."
    - titulo: "An orchestrator that did not re-read its state"
      texto: "It skipped re-reading it at the start of each turn, and did it again."
      deteccion: "The repeat offences were logged."
      cambio: "The lesson was tightened each time. That was why the audit ran daily."
evidencia:
  fecha: "2026-12-06"
  lista:
    - valor: "13"
      etiqueta: "active orchestrators"
      nota: "Plus the Supervisor."
      mide: "How many projects the system coordinated on that date."
      noMide: "How much work each one did."
    - valor: "123"
      etiqueta: "lessons recorded"
      nota: "121 of them confirmed."
      mide: "Errors that were caught and written down so they would not be repeated."
      noMide: "That they would not happen again. One orchestrator repeatedly skipped reading its state at the start of a turn."
    - valor: "13"
      etiqueta: "days audited"
      nota: "From 2026-11-20 to 2026-12-05, out of 21 days running (since 2026-11-16)."
      mide: "The days on which an audit was done."
      noMide: "The number of Supervisor runs, which was not checked."
    - valor: "~30"
      etiqueta: "rules"
      nota: "In a single file shared by 4 tools."
      mide: "The size of the rulebook."
      noMide: "That the rules were followed. That was the purpose of the audit."
limites:
  - "The exact number of Supervisor runs was not checked."
  - "The Supervisor’s reviewers ran on Codex until 2026-12-06, then switched to Claude and Grok."
  - "Only the outline and anonymised examples are shown here. The actual rules and state files are not public."
enlaces:
  - etiqueta: "Why I retired the orchestrators (in Spanish)"
    url: "https://x.com/pabsalme/status/2131864169008034074"
  - etiqueta: "What I learned from delegating directly"
    url: "https://x.com/pabsalme/status/2132176621146657244"
---

On 6 December I had thirteen orchestrators and a Supervisor. A one-line request took 220.6 seconds and 24 calls, 11 from the coordinator and 13 from the agent doing the work.

I retired the system on 12 December. When I asked directly that day, it took 164.0 seconds and 12 calls. I had one run per setup, different conversation histories and a slow search in one of the runs. That leaves me with too little to pin the difference on the coordinator or estimate a daily saving.

I still delegate. I now go straight to the agent doing the work.
