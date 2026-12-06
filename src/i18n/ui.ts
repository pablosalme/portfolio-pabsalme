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
  texto: string;
}

interface EnlacePagina {
  pagina: Exclude<Pagina, 'inicio'>;
  titulo: string;
  texto: string;
}

const es = {
  descripcion:
    'Pablo Salmerón, Software & Validation Engineer. Cuatro casos de software propio hecho con agentes de IA: qué falló y qué mide cada dato.',
  saltar: 'Saltar al contenido',
  irAlInicio: 'Ir al inicio',
  idioma: 'Idioma',
  idiomas: { es: 'Español', en: 'English' },
  tema: { aOscuro: 'Cambiar a modo oscuro', aClaro: 'Cambiar a modo claro' },
  nav: {
    etiqueta: 'Secciones',
    casos: 'Casos',
    metodo: 'Cómo trabajo',
    trayectoria: 'Trayectoria',
  },
  portada: {
    /** Dos frases de hechos: quién soy y cómo trabajo en mis proyectos. */
    frases: [
      'Soy Pablo Salmerón, Software & Validation Engineer.',
      'En mis proyectos propios el código lo escriben agentes de IA: yo decido qué se construye y compruebo que funciona.',
    ],
    fotoAlt: 'Retrato de Pablo Salmerón',
    datosTitulo: 'Datos',
    datos: [
      { etiqueta: 'Rol', valor: 'Software & Validation Engineer' },
      { etiqueta: 'Desde', valor: '2026-08' },
      { etiqueta: 'Formación', valor: 'ASIR y máster en Data and Process Analysis' },
      { etiqueta: 'Idiomas', valor: 'Español e inglés' },
    ],
    ahora: 'Ahora',
    ahoraFecha: '2026-12-06',
    ahoraTexto: [
      'Fuera del trabajo construyo software con agentes de IA: un sistema de 13 orquestadores con auditoría diaria, un panel local que monitoriza a los agentes y un editor que monta mis vídeos.',
    ],
    resumen: { abrir: 'Ver resumen', cerrar: 'Cerrar resumen', leer: 'Leer el caso' },
    repo: 'GitHub',
    repoDe: (proyecto: string) => `Repositorio de ${proyecto} en GitHub`,
    casos: 'Casos',
    casosNota: 'Cuatro proyectos propios. Cada uno se titula con lo que descubrí al hacerlo.',
    mas: 'Más',
    masLista: [
      {
        pagina: 'metodo',
        titulo: 'Cómo trabajo',
        texto: 'Cómo valido lo que hacen los agentes: seis reglas, cada una con su caso.',
      },
      {
        pagina: 'trayectoria',
        titulo: 'Trayectoria',
        texto: 'De soporte de IT a validar software, con una línea por etapa.',
      },
    ] satisfies EnlacePagina[] as EnlacePagina[],
    contacto: 'Contacto',
  },
  caso: {
    volver: 'Casos',
    caso: 'Caso',
    de: 'de',
    stack: 'Stack',
    enlaces: 'Enlaces',
    repo: 'Repositorio en GitHub',
    seccion: 'Apartado',
    sinEnlaces: 'Sin enlaces públicos.',
    problema: 'Problema',
    papel: 'Mi papel',
    comoFunciona: 'Cómo funciona',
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
      'El reparto es el mismo en los cuatro casos. Los agentes hacen el trabajo de escribir y probar; las decisiones y la validación son mías.',
    reparto: 'Reparto',
    repartoPie: 'Quién hace qué en cada entrega.',
    actores: { yo: 'Yo', agentes: 'Agentes de IA' },
    pasos: [
      { actor: 'yo', titulo: 'Defino', texto: 'El problema, el producto y lo que queda fuera.' },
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
        texto: 'Qué se arregla, qué se publica y si los datos se sostienen.',
      },
    ] satisfies Paso[] as Paso[],
    reglas: 'Validación',
    reglasIntro: 'Seis reglas. Cada una sale de un caso, y ahí está el dato que la respalda.',
    lista: [
      {
        titulo: 'Un agente no revisa su propio trabajo',
        texto:
          'La revisión la hace otro modelo, por separado. En t3-autopilot, seis revisores encontraron 101 problemas, ninguno crítico.',
        caso: 't3-autopilot',
      },
      {
        titulo: 'Un arreglo sin test no cuenta',
        texto:
          'En panel-agentes, los 20 problemas reales que encontró la revisión se arreglaron con test.',
        caso: 'panel-agentes',
      },
      {
        titulo: 'Un dato sin fecha no se publica',
        texto:
          'Cada dato de esta web lleva su fecha, qué mide y qué no. En el editor de vídeo separo lo que medí yo de lo que solo está documentado.',
        caso: 'editor-video',
      },
      {
        titulo: 'Un error se convierte en regla',
        texto:
          'Cada fallo detectado se escribe como lección y se relee en cada turno: 123 registradas, 121 confirmadas, a 2026-12-06.',
        caso: 'orquestadores',
      },
      {
        titulo: 'Lo que no se ha probado, se dice',
        texto:
          'Cada caso termina con lo que sigue sin verificar. En t3-autopilot, el adaptador de Orca: su prueba con un modelo real no llegó a terminar.',
        caso: 't3-autopilot',
      },
      {
        titulo: 'Lo irreversible lo decido yo',
        texto:
          'Los agentes deciden lo reversible. Lo que no tiene vuelta atrás, lo público y lo que cambia el resultado me lo preguntan a mí.',
        caso: 'orquestadores',
      },
    ] satisfies Regla[] as Regla[],
    verCaso: 'Caso',
    alcance: 'Alcance',
    alcanceTexto:
      'Esto describe mis proyectos propios, que son los cuatro casos de esta web. De cómo se trabaja en mi empleo no cuento nada aquí.',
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
        texto: 'Equipo de Software y Testing, en el área de producto. Es mi empleo actual.',
      },
      {
        desde: '2025',
        hasta: '2026-08',
        titulo: 'SumaKey · Fundador y desarrollador',
        texto:
          'SaaS de fidelización, en autoempleo. Lo cerré el 2026-08-20. En 2026 empecé además PabloInPublic, divulgación técnica sobre IA y automatización.',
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
        desde: '2021-09',
        hasta: '2023-06',
        titulo: 'ASIR · FP José Ramón Otero, Madrid',
        texto:
          'Grado superior en Administración de Sistemas Informáticos en Red. Antes, grado medio en Sistemas Microinformáticos y Redes en el Colegio Areteia, de 2018-09 a 2020-06.',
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
    nota: 'El código de este sitio lo escribieron agentes de IA bajo mi dirección.',
    actualizado: 'Última actualización',
    hora: 'Hora en España',
  },
};

type Textos = typeof es;

const en: Textos = {
  descripcion:
    'Pablo Salmerón, Software & Validation Engineer. Four case studies of my own software built with AI agents: what failed and what each figure measures.',
  saltar: 'Skip to content',
  irAlInicio: 'Go to the home page',
  idioma: 'Language',
  idiomas: { es: 'Español', en: 'English' },
  tema: { aOscuro: 'Switch to dark mode', aClaro: 'Switch to light mode' },
  nav: {
    etiqueta: 'Sections',
    casos: 'Cases',
    metodo: 'How I work',
    trayectoria: 'Background',
  },
  portada: {
    frases: [
      "I'm Pablo Salmerón, a Software & Validation Engineer.",
      'In my own projects AI agents write the code: I decide what gets built and verify that it works.',
    ],
    fotoAlt: 'Portrait of Pablo Salmerón',
    datosTitulo: 'Facts',
    datos: [
      { etiqueta: 'Role', valor: 'Software & Validation Engineer' },
      { etiqueta: 'Since', valor: '2026-08' },
      { etiqueta: 'Education', valor: "Systems administration (ASIR) and a master's in Data and Process Analysis" },
      { etiqueta: 'Languages', valor: 'Spanish and English' },
    ],
    ahora: 'Now',
    ahoraFecha: '2026-12-06',
    ahoraTexto: [
      'Outside work I build software with AI agents: a system of 13 orchestrators with a daily audit, a local dashboard that monitors the agents and an editor that cuts my videos.',
    ],
    resumen: { abrir: 'Show summary', cerrar: 'Hide summary', leer: 'Read the case' },
    repo: 'GitHub',
    repoDe: (proyecto: string) => `${proyecto} repository on GitHub`,
    casos: 'Cases',
    casosNota: 'Four projects of my own. Each one is titled with what I found out by building it.',
    mas: 'More',
    masLista: [
      {
        pagina: 'metodo',
        titulo: 'How I work',
        texto: 'How I validate what the agents do: six rules, each with its case.',
      },
      {
        pagina: 'trayectoria',
        titulo: 'Background',
        texto: 'From IT support to validating software, one line per stage.',
      },
    ],
    contacto: 'Contact',
  },
  caso: {
    volver: 'Cases',
    caso: 'Case',
    de: 'of',
    stack: 'Stack',
    enlaces: 'Links',
    repo: 'Repository on GitHub',
    seccion: 'Section',
    sinEnlaces: 'No public links.',
    problema: 'Problem',
    papel: 'My role',
    comoFunciona: 'How it works',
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
      'The split is the same across all four cases. The agents do the writing and the testing; the decisions and the validation are mine.',
    reparto: 'Split',
    repartoPie: 'Who does what in each delivery.',
    actores: { yo: 'Me', agentes: 'AI agents' },
    pasos: [
      { actor: 'yo', titulo: 'I define', texto: 'The problem, the product and what stays out.' },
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
    reglas: 'Validation',
    reglasIntro: 'Six rules. Each one comes from a case, and the figure that backs it is there.',
    lista: [
      {
        titulo: 'An agent does not review its own work',
        texto:
          'The review is done by another model, separately. In t3-autopilot, six reviewers found 101 issues, none critical.',
        caso: 't3-autopilot',
      },
      {
        titulo: 'A fix without a test does not count',
        texto: 'In panel-agentes, the 20 real issues found by the review were fixed with a test.',
        caso: 'panel-agentes',
      },
      {
        titulo: 'A figure without a date is not published',
        texto:
          'Every figure on this site carries its date, what it measures and what it does not. In the video editor I separate what I measured myself from what is only documented.',
        caso: 'editor-video',
      },
      {
        titulo: 'An error becomes a rule',
        texto:
          'Every failure that is caught is written down as a lesson and re-read on every turn: 123 recorded, 121 confirmed, as of 2026-12-06.',
        caso: 'orquestadores',
      },
      {
        titulo: 'What has not been tested gets said',
        texto:
          'Every case ends with what is still unverified. In t3-autopilot, the Orca adapter: its test against a real model never finished.',
        caso: 't3-autopilot',
      },
      {
        titulo: 'What is irreversible is my call',
        texto:
          'The agents decide what is reversible. Anything that cannot be undone, anything public and anything that changes the outcome comes to me.',
        caso: 'orquestadores',
      },
    ],
    verCaso: 'Case',
    alcance: 'Scope',
    alcanceTexto:
      'This describes my own projects, which are the four cases on this site. I say nothing here about how work is done at my job.',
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
        texto: 'Software and Testing team, in the product area. This is my current job.',
      },
      {
        desde: '2025',
        hasta: '2026-08',
        titulo: 'SumaKey · Founder and developer',
        texto:
          'A loyalty SaaS, as self-employment. I closed it on 2026-08-20. In 2026 I also started PabloInPublic, technical content about AI and automation.',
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
        desde: '2021-09',
        hasta: '2023-06',
        titulo: 'ASIR · FP José Ramón Otero, Madrid',
        texto:
          'Higher vocational degree in network systems administration. Before that, an intermediate vocational degree in microcomputer systems and networks at Colegio Areteia, from 2018-09 to 2020-06.',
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
    nota: 'The code for this site was written by AI agents under my direction.',
    actualizado: 'Last updated',
    hora: 'Time in Spain',
  },
};

export const UI: Record<Locale, Textos> = { es, en };

export const textos = (locale: Locale): Textos => UI[locale];
