// Textos de interfaz y de portada en cada idioma. Los casos prácticos están en src/content/proyectos/.
import type { Locale } from './rutas';

const es = {
  /** Frase de presentación, partida en dos para dar énfasis a la segunda mitad. */
  lema: ['Dirijo agentes de IA para construir software real,', 'y compruebo que funciona.'],
  descripcion:
    'Portfolio de Pablo Salmerón, Software & Validation Engineer: cuatro casos de software construido con agentes de IA, con decisiones, cifras y límites.',
  saltar: 'Saltar al contenido',
  irAlInicio: 'Ir al inicio',
  idioma: 'Idioma',
  idiomas: { es: 'Español', en: 'English' },
  tema: { aOscuro: 'Cambiar a modo oscuro', aClaro: 'Cambiar a modo claro' },
  portada: {
    intro: [
      'Aquí hay cuatro proyectos hechos así. En todos, el código lo escribieron agentes de IA. Yo definí qué había que construir, tomé las decisiones, revisé cada entrega y validé el resultado.',
      'Cada caso cuenta el problema, las decisiones con su porqué, las cifras con su fecha y lo que sigue sin verificar.',
    ],
    proyectos: 'Proyectos',
    metodo: 'Cómo trabajo',
    metodoIntro:
      'El reparto es el mismo en los cuatro proyectos. Los agentes hacen el trabajo de escribir y probar; las decisiones y la validación son mías.',
    metodoPie: 'Quién hace qué en cada entrega.',
    actores: { yo: 'Yo', agentes: 'Agentes de IA' },
    pasos: [
      {
        actor: 'yo',
        titulo: 'Defino',
        texto: 'El problema, el producto y lo que queda fuera.',
      },
      {
        actor: 'agentes',
        titulo: 'Escriben',
        texto: 'El código y sus tests, coordinados por un orquestador.',
      },
      {
        actor: 'agentes',
        titulo: 'Revisan',
        texto: 'Otro modelo revisa por separado. Sus hallazgos son información, no órdenes.',
      },
      {
        actor: 'yo',
        titulo: 'Decido y valido',
        texto: 'Qué se arregla, qué se publica y si las cifras se sostienen.',
      },
    ],
    principios: [
      {
        titulo: 'Autoría clara',
        texto: 'No presento como mío el código que escribieron los agentes.',
      },
      {
        titulo: 'Cifras con fecha',
        texto: 'Cada número lleva su fecha y su matiz. Si no mide lo que parece, lo digo.',
      },
      {
        titulo: 'Límites a la vista',
        texto: 'Cada caso termina con lo que no está verificado.',
      },
    ],
    contacto: 'Contacto',
    contactoTexto: 'Escríbeme por LinkedIn. El código público está en GitHub.',
  },
  caso: {
    volver: 'Proyectos',
    caso: 'Caso',
    de: 'de',
    estado: 'Estado',
    stack: 'Stack',
    enlaces: 'Enlaces',
    sinEnlaces: 'Sin enlaces públicos.',
    problema: 'Problema',
    papel: 'Mi papel',
    comoFunciona: 'Cómo funciona',
    decisiones: 'Decisiones',
    cifras: 'Cifras',
    medidoEl: 'Medidas el',
    limites: 'Límites',
    limitesIntro: 'Lo que no está verificado o conviene leer con cuidado.',
    origen: { comprobado: 'Comprobado', documentado: 'Documentado' },
    deA: (antes: string, valor: string) => `de ${antes} a ${valor}`,
    siguiente: 'Siguiente caso',
    otrosCasos: 'Otros casos',
  },
  autopilot: {
    pie: 'Animación del repositorio público, 18 s. El agente pregunta qué modelo usar; t3-autopilot descarta el modelo del propio agente para una revisión, deja al final el proveedor sin cuota y responde con una lista ordenada.',
    etiqueta: 'Cómo funciona t3-autopilot: pregunta, decide y responde',
  },
  orquestadores: {
    pie: 'Esquema del sistema. Yo hablo con un orquestador por proyecto; el Supervisor los audita a todos.',
    yo: { titulo: 'Yo', texto: 'Decido lo irreversible y lo que cambia el resultado.' },
    hablo: 'una conversación por proyecto',
    orquestador: { titulo: 'Orquestador', texto: 'Uno por proyecto. Coordina y no ejecuta.' },
    delega: 'delega y revisa',
    hijos: { titulo: 'Agentes hijo', texto: 'Ejecutan el trabajo y entregan un informe.' },
    supervisor: {
      titulo: 'Supervisor',
      texto: 'Independiente. Sus revisores son de otro proveedor.',
    },
    audita: 'audita a diario',
    base: [
      { titulo: 'Reglas', texto: 'Un único fichero que leen todas las herramientas.' },
      { titulo: 'Estado y lecciones', texto: 'Un fichero por orquestador, releído en cada turno.' },
    ],
  },
  noEncontrada: {
    titulo: 'Página no encontrada',
    texto: 'La dirección no existe o se ha movido.',
    volver: 'Volver al inicio',
  },
  pie: {
    nota: 'El código de este sitio también lo escribieron agentes de IA, dirigidos y revisados por mí.',
  },
};

type Textos = typeof es;

const en: Textos = {
  lema: ['I direct AI agents to build real software,', 'and I verify that it works.'],
  descripcion:
    'Portfolio of Pablo Salmerón, Software & Validation Engineer: four case studies of software built with AI agents, with decisions, figures and limits.',
  saltar: 'Skip to content',
  irAlInicio: 'Go to the home page',
  idioma: 'Language',
  idiomas: { es: 'Español', en: 'English' },
  tema: { aOscuro: 'Switch to dark mode', aClaro: 'Switch to light mode' },
  portada: {
    intro: [
      'Here are four projects built that way. In all of them the code was written by AI agents. I defined what had to be built, made the decisions, reviewed every delivery and validated the result.',
      'Each case study covers the problem, the decisions and the reasons behind them, the figures with their dates, and what is still unverified.',
    ],
    proyectos: 'Projects',
    metodo: 'How I work',
    metodoIntro:
      'The split is the same across all four projects. The agents do the writing and the testing; the decisions and the validation are mine.',
    metodoPie: 'Who does what in each delivery.',
    actores: { yo: 'Me', agentes: 'AI agents' },
    pasos: [
      {
        actor: 'yo',
        titulo: 'I define',
        texto: 'The problem, the product and what stays out.',
      },
      {
        actor: 'agentes',
        titulo: 'They write',
        texto: 'The code and its tests, coordinated by an orchestrator.',
      },
      {
        actor: 'agentes',
        titulo: 'They review',
        texto: 'Another model reviews separately. Its findings are information, not orders.',
      },
      {
        actor: 'yo',
        titulo: 'I decide and validate',
        texto: 'What gets fixed, what ships and whether the figures hold up.',
      },
    ],
    principios: [
      {
        titulo: 'Clear authorship',
        texto: 'I do not present code written by agents as my own.',
      },
      {
        titulo: 'Dated figures',
        texto: 'Every number carries its date and its caveat. If it does not measure what it seems to, I say so.',
      },
      {
        titulo: 'Limits in plain sight',
        texto: 'Every case study ends with what has not been verified.',
      },
    ],
    contacto: 'Contact',
    contactoTexto: 'Message me on LinkedIn. The public code is on GitHub.',
  },
  caso: {
    volver: 'Projects',
    caso: 'Case',
    de: 'of',
    estado: 'Status',
    stack: 'Stack',
    enlaces: 'Links',
    sinEnlaces: 'No public links.',
    problema: 'Problem',
    papel: 'My role',
    comoFunciona: 'How it works',
    decisiones: 'Decisions',
    cifras: 'Figures',
    medidoEl: 'Measured on',
    limites: 'Limits',
    limitesIntro: 'What has not been verified or should be read with care.',
    origen: { comprobado: 'Checked', documentado: 'Documented' },
    deA: (antes: string, valor: string) => `from ${antes} to ${valor}`,
    siguiente: 'Next case',
    otrosCasos: 'Other cases',
  },
  autopilot: {
    pie: "Animation from the public repository, 18 s. The agent asks which model to use; t3-autopilot rules out the agent's own model for a review, moves the provider with no quota left to the end and answers with a ranked list.",
    etiqueta: 'How t3-autopilot works: ask, decide and answer',
  },
  orquestadores: {
    pie: 'Outline of the system. I talk to one orchestrator per project; the Supervisor audits all of them.',
    yo: { titulo: 'Me', texto: 'I decide what is irreversible and what changes the outcome.' },
    hablo: 'one thread per project',
    orquestador: { titulo: 'Orchestrator', texto: 'One per project. It coordinates and does not execute.' },
    delega: 'delegates and reviews',
    hijos: { titulo: 'Child agents', texto: 'They do the work and hand back a report.' },
    supervisor: {
      titulo: 'Supervisor',
      texto: 'Independent. Its reviewers come from a different provider.',
    },
    audita: 'audits daily',
    base: [
      { titulo: 'Rules', texto: 'A single file read by every tool.' },
      { titulo: 'State and lessons', texto: 'One file per orchestrator, re-read on every turn.' },
    ],
  },
  noEncontrada: {
    titulo: 'Page not found',
    texto: 'This address does not exist or has moved.',
    volver: 'Back to the home page',
  },
  pie: {
    nota: 'The code for this site was also written by AI agents, directed and reviewed by me.',
  },
};

export const UI: Record<Locale, Textos> = { es, en };

export const textos = (locale: Locale): Textos => UI[locale];
