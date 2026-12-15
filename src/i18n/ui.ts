// Textos de interfaz y de las páginas fijas en cada idioma. Los casos están en src/content/proyectos/.
import { perfil } from './perfil';
import type { Locale, Pagina } from './rutas';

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
  ...perfil.es,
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
  ...perfil.en,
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
