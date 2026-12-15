// Textos de interfaz y de las páginas fijas en cada idioma. Los casos están en src/content/proyectos/.
import type { Locale, Pagina } from './rutas';

type Actor = 'yo' | 'agentes';

interface Paso {
  actor: Actor;
  titulo: string;
  texto: string;
}

interface Regla {
  titulo: string;
  texto: string;
  /** Clave del caso que la respalda (src/content/proyectos/<idioma>/<clave>.md). */
  caso: string;
}

interface Etapa {
  /** Inicio, en AAAA-MM (o solo AAAA si la fuente no da el mes). */
  desde: string;
  /** Fin, en AAAA-MM. Si falta, la etapa sigue abierta. */
  hasta?: string;
  titulo: string;
  texto?: string;
  /** Enlaces públicos de la etapa, junto al título. */
  enlaces?: { etiqueta: string; url: string }[];
}

/** La trayectoria enlaza al mismo perfil en ambos idiomas. */
const PABLOINPUBLIC = [
  { etiqueta: 'Instagram', url: 'https://www.instagram.com/pabloinpublic' },
];

interface EnlacePagina {
  pagina: Exclude<Pagina, 'inicio'>;
  titulo: string;
  texto: string;
}

const es = {
  descripcion:
    'Soy Pablo Salmerón, software engineer. Aquí cuento qué he montado con IA, qué se me ha roto por el camino y cómo lo he comprobado.',
  saltar: 'Saltar al contenido',
  irAlInicio: 'Ir al inicio',
  idioma: 'Idioma',
  idiomas: { es: 'Español', en: 'English' },
  tema: { oscuro: 'Tema oscuro', aOscuro: 'Cambiar a modo oscuro', aClaro: 'Cambiar a modo claro' },
  nav: {
    etiqueta: 'Secciones',
    casos: 'Proyectos',
    metodo: 'Cómo trabajo',
    trayectoria: 'Trayectoria',
  },
  portada: {
    frase: 'Probablemente esté montando algo con IA ahora mismo.',
    fotoAlt: 'Pablo Salmerón sonriendo en su silla',
    leer: 'Leer el caso',
    repoDe: (proyecto: string) => `Repositorio de ${proyecto} en GitHub`,
    mas: 'Más',
    masLista: [
      {
        pagina: 'metodo',
        titulo: 'Cómo trabajo',
        texto: 'Qué compruebo cuando un agente me dice que ya está.',
      },
      {
        pagina: 'trayectoria',
        titulo: 'Trayectoria',
        texto: 'De dar soporte informático a validar software.',
      },
    ] satisfies EnlacePagina[] as EnlacePagina[],
    contacto: 'Contacto',
  },
  caso: {
    volver: 'Proyectos',
    volverIndice: 'Volver a proyectos',
    ruta: 'Ubicación',
    ficha: 'Ficha técnica',
    codigo: 'Ver el código',
    caso: 'Caso',
    de: 'de',
    stack: 'Stack',
    enlaces: 'Enlaces',
    repo: 'Repositorio en GitHub',
    sinEnlaces: 'Sin enlaces públicos.',
    problema: 'Problema',
    papel: 'Mi papel',
    comoFunciona: 'Cómo funciona',
    comoFuncionaba: 'Cómo funcionaba',
    decisiones: 'Decisiones',
    fallos: 'Qué falló',
    deteccion: 'Cómo se detectó',
    cambio: 'Qué cambió',
    evidencia: 'Evidencia',
    medidoEl: 'Datos del',
    dato: 'Dato',
    mide: 'Qué mide',
    noMide: 'Qué no mide',
    limites: 'Sin verificar',
    limitesIntro: 'Lo que no está comprobado o conviene leer con cuidado.',
    origen: { comprobado: 'Comprobado', documentado: 'Documentado' },
    deA: (antes: string, valor: string) => `de ${antes} a ${valor}`,
    siguiente: 'Siguiente caso',
    otrosCasos: 'Otros casos',
  },
  metodo: {
    tituloPagina: 'Cómo trabajo',
    descripcion:
      'Cómo valido lo que hacen los agentes de IA en mis proyectos: quién hace qué y seis reglas, cada una con el caso que la respalda.',
    titulo: 'Los agentes escriben el código. Nada se da por bueno sin probarlo.',
    entrada:
      'En estos cuatro proyectos decidí qué construir y qué dar por bueno. Los agentes escribieron el código y las pruebas.',
    reparto: 'Reparto',
    repartoPie: 'Quién hace qué en cada entrega.',
    actores: { yo: 'Yo', agentes: 'Agentes de IA' },
    pasos: [
      { actor: 'yo', titulo: 'Defino', texto: 'El problema, el producto y lo que queda fuera.' },
      {
        actor: 'agentes',
        titulo: 'Escriben',
        texto: 'El código y sus tests.',
      },
      {
        actor: 'agentes',
        titulo: 'Revisan',
        texto: 'Un segundo agente revisa el cambio por su cuenta. Compruebo lo que encuentra.',
      },
      {
        actor: 'yo',
        titulo: 'Decido y valido',
        texto: 'Qué se arregla, qué se publica y si los datos se sostienen.',
      },
    ] satisfies Paso[] as Paso[],
    reglas: 'Validación',
    reglasIntro: 'Seis reglas. Cada una sale de un caso, y ahí está el dato que la respalda.',
    lista: [
      {
        titulo: 'Un agente no revisa su propio trabajo',
        texto:
          'Pido una revisión independiente. En t3-autopilot, seis revisores señalaron 101 problemas. Ninguno era crítico.',
        caso: 't3-autopilot',
      },
      {
        titulo: 'Un arreglo sin test no cuenta',
        texto:
          'En panel-agentes, cada uno de los 20 fallos confirmados se corrigió con una prueba que lo reproducía.',
        caso: 'panel-agentes',
      },
      {
        titulo: 'Un dato sin fecha no se publica',
        texto:
          'En el editor de vídeo, los tiempos de 21 palabras salen de una toma del 24 de noviembre. Marco aparte las cifras que solo constan en los informes.',
        caso: 'editor-video',
      },
      {
        titulo: 'Un error se convierte en regla',
        texto:
          'Cada fallo detectado se escribía como lección y se releía en cada turno. A 2026-12-06 había 123 registradas y 121 confirmadas.',
        caso: 'orquestadores',
      },
      {
        titulo: 'Lo que no se ha probado, se dice',
        texto:
          'En cada caso cuento qué quedó sin verificar. En t3-autopilot, la prueba del adaptador de Orca con un modelo real no llegó a terminar.',
        caso: 't3-autopilot',
      },
      {
        titulo: 'Lo irreversible lo decido yo',
        texto:
          'Los agentes decidían lo reversible. Me consultaban lo que no tenía vuelta atrás, lo público y lo que cambiaba el resultado.',
        caso: 'orquestadores',
      },
    ] satisfies Regla[] as Regla[],
    verCaso: 'Caso',
    alcance: 'Alcance',
    alcanceTexto:
      'Estas reglas salen de mis proyectos personales. Las voy cambiando según lo que falla.',
  },
  trayectoria: {
    tituloPagina: 'Trayectoria',
    descripcion:
      'Trayectoria de Pablo Salmerón, de soporte de IT a Software & Validation Engineer en Soltec, con una línea por etapa.',
    titulo: 'De soporte de IT a validar software.',
    entrada: 'Una línea por etapa, de la más reciente a la más antigua.',
    etapasTitulo: 'Etapas',
    hoy: 'hoy',
    etapas: [
      {
        desde: '2026-08',
        titulo: 'Soltec · Software & Validation Engineer',
      },
      {
        desde: '2026',
        titulo: 'PabloInPublic',
        enlaces: PABLOINPUBLIC,
      },
      {
        desde: '2025',
        hasta: '2026-08',
        titulo: 'SumaKey · Cofundador y desarrollador',
        texto: 'Hicimos tarjetas de fidelización para Wallet. Cerramos el 20 de agosto de 2026.',
      },
      {
        desde: '2024-09',
        hasta: '2025-09',
        titulo: '42 Madrid · Estudiante',
        texto: 'Programación de sistemas en C, Shell y Python, con aprendizaje entre pares.',
      },
      {
        desde: '2024-06',
        hasta: '2025-05',
        titulo: 'Proyectos freelance de IT y datos',
        texto:
          'Un proyecto de eCommerce propio de principio a fin: infraestructura, web, campañas y análisis de sus métricas con Power BI y Python.',
      },
      {
        desde: '2023-09',
        hasta: '2024-06',
        titulo: 'Siemens, Madrid · Junior Data Scientist',
        texto:
          'Formación dual: cuadros de mando en Power BI y automatización con Python para el sector ferroviario. Dentro del máster en Data and Process Analysis (Big Data & AWS) del CES Juan Pablo II, de 2023-09 a 2024-05.',
      },
      {
        desde: '2021-04',
        hasta: '2021-06',
        titulo: 'PhoneCloud, Madrid · Especialista IT',
        texto:
          'Soporte técnico de nivel 1 y 2 a clientes de empresa: VoIP, telefonía IP y equipos de red Cisco.',
      },
      {
        desde: '2020-12',
        hasta: '2021-03',
        titulo: 'CareDesk Soluciones, Madrid · Técnico de IT',
        texto:
          'Helpdesk para más de 50 usuarios: cuentas en Active Directory, incidencias de hardware y software y mantenimiento de red.',
      },
    ] satisfies Etapa[] as Etapa[],
    nota: 'Nota',
    notaTexto:
      'Los cuatro casos de esta web son proyectos propios. De mi trabajo en Soltec no cuento detalles.',
  },
  autopilot: {
    pie: 'Animación sin sonido del repositorio público, 18 s. El agente preguntaba qué modelo usar. Para una revisión, t3-autopilot descartaba el modelo del propio agente, dejaba al final el proveedor sin cuota y devolvía una lista ordenada.',
    etiqueta: 'Cómo funcionaba t3-autopilot',
  },
  orquestadores: {
    pie: 'Hablaba con un orquestador por proyecto. El Supervisor los auditaba a todos.',
    yo: { titulo: 'Yo', texto: 'Decidía lo irreversible y lo que cambiaba el resultado.' },
    hablo: 'una conversación por proyecto',
    orquestador: { titulo: 'Orquestador', texto: 'Uno por proyecto. Coordinaba sin ejecutar.' },
    delega: 'delegaba y revisaba',
    hijos: { titulo: 'Agentes hijo', texto: 'Hacían el trabajo y entregaban un informe.' },
    supervisor: {
      titulo: 'Supervisor',
      texto: 'Independiente. Sus revisores eran de otro proveedor.',
    },
    audita: 'auditaba a diario',
    base: [
      { titulo: 'Reglas', texto: 'Un único fichero que leían todas las herramientas.' },
      { titulo: 'Estado y lecciones', texto: 'Un fichero por orquestador, releído en cada turno.' },
    ],
  },
  noEncontrada: {
    tituloPagina: 'Página no encontrada',
    ilustracion: 'Dos cuatros intentan orientar a un cero despistado.',
    titulo: '¿Tú también?',
    texto: 'Son tres y tampoco han encontrado la página.',
    volver: 'Volver al inicio',
    proyectos: 'Ver proyectos',
  },
  pie: { volver: 'Volver arriba' },
};

type Textos = typeof es;

const en: Textos = {
  descripcion:
    'I’m Pablo Salmerón, a software engineer. Here’s what I’ve built with AI, what broke along the way and how I tested it.',
  saltar: 'Skip to content',
  irAlInicio: 'Go to the home page',
  idioma: 'Language',
  idiomas: { es: 'Español', en: 'English' },
  tema: { oscuro: 'Dark mode', aOscuro: 'Switch to dark mode', aClaro: 'Switch to light mode' },
  nav: {
    etiqueta: 'Sections',
    casos: 'Projects',
    metodo: 'How I work',
    trayectoria: 'Background',
  },
  portada: {
    frase: 'I’m probably building something with AI right now.',
    fotoAlt: 'Pablo Salmerón smiling in his chair',
    leer: 'Read the case',
    repoDe: (proyecto: string) => `${proyecto} repository on GitHub`,
    mas: 'More',
    masLista: [
      {
        pagina: 'metodo',
        titulo: 'How I work',
        texto: 'What I check when an agent tells me it’s done.',
      },
      {
        pagina: 'trayectoria',
        titulo: 'Background',
        texto: 'How I went from IT support to software validation.',
      },
    ],
    contacto: 'Contact',
  },
  caso: {
    volver: 'Projects',
    volverIndice: 'Back to projects',
    ruta: 'Breadcrumb',
    ficha: 'Technical details',
    codigo: 'View code',
    caso: 'Case',
    de: 'of',
    stack: 'Stack',
    enlaces: 'Links',
    repo: 'Repository on GitHub',
    sinEnlaces: 'No public links.',
    problema: 'Problem',
    papel: 'My role',
    comoFunciona: 'How it works',
    comoFuncionaba: 'How it worked',
    decisiones: 'Decisions',
    fallos: 'What failed',
    deteccion: 'How it was caught',
    cambio: 'What changed',
    evidencia: 'Evidence',
    medidoEl: 'Figures as of',
    dato: 'Figure',
    mide: 'What it measures',
    noMide: 'What it does not',
    limites: 'Unverified',
    limitesIntro: 'What has not been checked or should be read with care.',
    origen: { comprobado: 'Checked', documentado: 'Documented' },
    deA: (antes: string, valor: string) => `from ${antes} to ${valor}`,
    siguiente: 'Next case',
    otrosCasos: 'Other cases',
  },
  metodo: {
    tituloPagina: 'How I work',
    descripcion:
      'How I validate what AI agents do in my projects: who does what, and six rules, each with the case that backs it.',
    titulo: 'The agents write the code. Nothing is accepted until it has been tested.',
    entrada:
      'On these four projects, I decided what to build and what to sign off on. The agents wrote the code and the tests.',
    reparto: 'Split',
    repartoPie: 'Who does what in each delivery.',
    actores: { yo: 'Me', agentes: 'AI agents' },
    pasos: [
      { actor: 'yo', titulo: 'I define', texto: 'The problem, the product and what stays out.' },
      {
        actor: 'agentes',
        titulo: 'They write',
        texto: 'The code and its tests.',
      },
      {
        actor: 'agentes',
        titulo: 'They review',
        texto: 'A second agent reviews the change independently. I check the findings.',
      },
      {
        actor: 'yo',
        titulo: 'I decide and validate',
        texto: 'What gets fixed, what ships and whether the figures hold up.',
      },
    ],
    reglas: 'Validation',
    reglasIntro: 'Six rules. Each one comes from a case, and the figure that backs it is there.',
    lista: [
      {
        titulo: 'An agent does not review its own work',
        texto:
          'I ask for an independent review. Six reviewers flagged 101 issues in t3-autopilot. None were critical.',
        caso: 't3-autopilot',
      },
      {
        titulo: 'A fix without a test does not count',
        texto: 'In panel-agentes, each of the 20 confirmed issues got a fix and a test that reproduced it.',
        caso: 'panel-agentes',
      },
      {
        titulo: 'A figure without a date is not published',
        texto:
          'For the video editor, the timings for 21 words come from one recording on 24 November. I flag the figures that only appear in the reports.',
        caso: 'editor-video',
      },
      {
        titulo: 'An error becomes a rule',
        texto:
          'Each failure was recorded as a lesson and re-read on every turn. As of 2026-12-06, 123 had been recorded and 121 confirmed.',
        caso: 'orquestadores',
      },
      {
        titulo: 'I spell out what’s still untested',
        texto:
          'In each case I explain what I left unverified. In t3-autopilot, the test of the Orca adapter with a real model never finished.',
        caso: 't3-autopilot',
      },
      {
        titulo: 'What is irreversible is my call',
        texto:
          'The agents decided what was reversible. They asked me about anything irreversible, anything public and anything that changed the outcome.',
        caso: 'orquestadores',
      },
    ],
    verCaso: 'Case',
    alcance: 'Scope',
    alcanceTexto:
      'These rules come from my personal projects. I adjust them as I find out what breaks.',
  },
  trayectoria: {
    tituloPagina: 'Background',
    descripcion:
      'Background of Pablo Salmerón, from IT support to Software & Validation Engineer at Soltec, one line per stage.',
    titulo: 'From IT support to validating software.',
    entrada: 'One line per stage, most recent first.',
    etapasTitulo: 'Stages',
    hoy: 'today',
    etapas: [
      {
        desde: '2026-08',
        titulo: 'Soltec · Software & Validation Engineer',
      },
      {
        desde: '2026',
        titulo: 'PabloInPublic',
        enlaces: PABLOINPUBLIC,
      },
      {
        desde: '2025',
        hasta: '2026-08',
        titulo: 'SumaKey · Co-founder and developer',
        texto: 'We made loyalty cards for Wallet. We closed SumaKey on 20 August 2026.',
      },
      {
        desde: '2024-09',
        hasta: '2025-09',
        titulo: '42 Madrid · Student',
        texto: 'Systems programming in C, Shell and Python, with peer-to-peer learning.',
      },
      {
        desde: '2024-06',
        hasta: '2025-05',
        titulo: 'Freelance IT and data projects',
        texto:
          'An eCommerce project of my own from end to end: infrastructure, website, campaigns and analysis of its metrics with Power BI and Python.',
      },
      {
        desde: '2023-09',
        hasta: '2024-06',
        titulo: 'Siemens, Madrid · Junior Data Scientist',
        texto:
          "Dual training: Power BI dashboards and Python automation for the railway sector. Part of the master's in Data and Process Analysis (Big Data & AWS) at CES Juan Pablo II, from 2023-09 to 2024-05.",
      },
      {
        desde: '2021-04',
        hasta: '2021-06',
        titulo: 'PhoneCloud, Madrid · IT Specialist',
        texto:
          'Level 1 and 2 technical support for business customers: VoIP, IP telephony and Cisco network equipment.',
      },
      {
        desde: '2020-12',
        hasta: '2021-03',
        titulo: 'CareDesk Soluciones, Madrid · IT Technician',
        texto:
          'Helpdesk for more than 50 users: Active Directory accounts, hardware and software incidents and network maintenance.',
      },
    ],
    nota: 'Note',
    notaTexto:
      'The four cases on this site are projects of my own. I do not share details of my work at Soltec.',
  },
  autopilot: {
    pie: "Silent animation from the public repository, 18 s. The agent asked which model to use. For reviews, t3-autopilot ruled out the agent's own model, put the provider with no quota left last and returned a ranked list.",
    etiqueta: 'How t3-autopilot worked',
  },
  orquestadores: {
    pie: 'I spoke to one orchestrator per project. The Supervisor audited them all.',
    yo: { titulo: 'Me', texto: 'I made irreversible decisions and those that changed the outcome.' },
    hablo: 'one thread per project',
    orquestador: { titulo: 'Orchestrator', texto: 'One per project. It coordinated without doing the work.' },
    delega: 'delegated and reviewed',
    hijos: { titulo: 'Child agents', texto: 'They did the work and handed back a report.' },
    supervisor: {
      titulo: 'Supervisor',
      texto: 'Independent. Its reviewers came from a different provider.',
    },
    audita: 'audited daily',
    base: [
      { titulo: 'Rules', texto: 'All the tools read the same file.' },
      { titulo: 'State and lessons', texto: 'One file per orchestrator, re-read on every turn.' },
    ],
  },
  noEncontrada: {
    tituloPagina: 'Page not found',
    ilustracion: 'Two fours try to give a lost zero directions.',
    titulo: 'You too?',
    texto: 'There are three of them and they couldn’t find the page either.',
    volver: 'Back home',
    proyectos: 'View projects',
  },
  pie: { volver: 'Back to top' },
};

export const UI: Record<Locale, Textos> = { es, en };

export const textos = (locale: Locale): Textos => UI[locale];
