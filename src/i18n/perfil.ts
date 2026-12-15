// Las tres páginas comparten cabecera y enlaces de lectura. Cada ejemplo pertenece a un caso concreto.
const es = {
  seguirLeyendo: 'Sigue leyendo',
  trayectoria: {
    tituloPagina: 'Trayectoria',
    descripcion:
      'Soy Pablo Salmerón. Empecé dando soporte informático en Madrid. Pasé por 42, llevé una tienda online y fui cofundador de SumaKey.',
    titulo: 'Hola, soy Pablo.',
    entrada: 'Empecé dando soporte informático en Madrid. El otro día me tocó dármelo a mí mismo.',
    kindle: {
      fecha: '6 y 7 dic 2026',
      titulo: 'Yo solo quería leer.',
      intento:
        'Quería encender el Kindle y ver mi biblioteca, sin recomendaciones. Elegí qué cambiar, conecté el lector y dejé que Claude hiciera los cambios. Grok revisó cada paso.',
      resultado: 'El domingo pasó las pruebas. El lunes no pasó de la pantalla de recuperación.',
      nota: '¿Y el Kindle?',
      desenlace: 'Intenté recuperarlo y decidí parar. No sé qué lo bloqueó.',
      antes: 'Lo que intenté',
      despues: 'Cómo acabó',
    },
    soporte: {
      fecha: '2020 a 2024',
      titulo: 'Al otro lado del teléfono.',
      careDesk: 'En CareDesk Soluciones resolvía problemas de cuentas, equipos y redes.',
      phoneCloud: 'En PhoneCloud me tocó atender las incidencias de telefonía de otras empresas.',
      siemens: 'Después, durante el máster de análisis de datos, entré en Siemens como',
      tareas: 'Allí automatizaba tareas y preparaba cuadros de mando.',
      nota: 'Las fechas',
      fechasSoporte:
        'Estuve en CareDesk de diciembre de 2020 a marzo de 2021 y en PhoneCloud de abril a junio de 2021.',
      fechasDatos:
        'En Siemens, de septiembre de 2023 a junio de 2024. Cursé el máster del CES Juan Pablo II de septiembre de 2023 a mayo de 2024.',
    },
    ventas: {
      fecha: '2024 a 2026',
      titulo: 'Me puse a vender por internet.',
      tienda:
        'Mientras estudiaba programación en 42 Madrid, llevaba mi propia tienda online. Me ocupaba de la web, los servidores, las campañas y los informes. En 42 aprendía con mis compañeros. En la tienda me tocaba averiguar cómo atraer a la gente.',
      sumaKey:
        'Con un socio monté SumaKey. Fui cofundador y desarrollador. Las tiendas podían dar sellos a sus clientes en Wallet sin pedirles que instalaran otra aplicación.',
      cierre:
        'Conseguimos clientes de pago. Nos costaba captar más y nos faltó foco. El 20 de agosto de 2026 cerramos. Hoy probaría a captar tiendas antes de seguir añadiendo cosas a la tarjeta.',
      nota: 'La tienda y 42',
      fechas:
        'Llevé la tienda de junio de 2024 a mayo de 2025 y estudié en 42 de septiembre de 2024 a septiembre de 2025. SumaKey empezó en 2025.',
      desarrollo: 'Cómo iba SumaKey',
    },
    hoy: {
      fecha: 'Hoy',
      titulo: 'Otra vez, alguien espera respuesta.',
      soltec: { antes: 'Desde agosto de 2026 trabajo en Soltec como', despues: '.' },
      agentes:
        'Por mi cuenta, monto cosas con agentes de IA. Llegué a tener tantas conversaciones abiertas que iba mirando una por una por si alguno estaba esperando a que le contestara.',
      panel:
        'Pedí un panel para verlo de un vistazo. También le pedí que me avisara si un agente se repetía. Ahí empezó el lío.',
      tambien: 'También en 2026',
    },
    irAMetodo: 'Diez ficheros distintos y una falsa alarma.',
    irAContacto: 'Cuéntame qué estás montando.',
  },
  metodo: {
    tituloPagina: 'Cómo trabajo',
    descripcion:
      'Cómo comprobé si panel-agentes detectaba un cambio repetido y qué pasó al probarlo con diez ficheros distintos.',
    titulo: '¿A quién le toca contestar?',
    entrada:
      'A mí, en cuanto me entere. Para eso pedí un panel que me dijera qué agente de IA estaba esperando una respuesta mía.',
    encargo: 'Lo que pedí y a quién.',
    reparto:
      'Decidí que el panel se limitara a observar y que todo se quedara en mi Mac. Yo marcaba las prioridades. Claude Opus y Claude Fable escribieron el código y pedí a otros modelos que lo revisaran.',
    problema:
      'También quería detectar si un agente repetía el mismo cambio una y otra vez. El detector se fijaba en el título de la llamada, incluso cuando lo único que decía era «Changed files».',
    detector: {
      titulo: '¿Qué se estaba repitiendo?',
      entrada: 'Son ejemplos ficticios de la prueba de panel-agentes.',
      instrucciones: 'Cambia lo que mira el detector y fíjate en los dos avisos.',
      criterio: 'Qué compara el detector',
      porTitulo: 'El título',
      porCambio: 'El fichero y el cambio',
      sinTitulo: 'Sin título',
      distintos: {
        titulo: 'Diez ficheros distintos',
        detalle: 'Todos llevaban el título «Changed files».',
        antes: 'Aviso · Falsa alarma',
        despues: 'Sin aviso · Cada fichero es distinto',
      },
      iguales: {
        titulo: 'Nueve cambios idénticos',
        detalle: 'Ninguno tenía título. Los nueve sustituían «a» por «b» en app.ts.',
        antes: 'Sin aviso · Se le escapó',
        despues: 'Aviso · Mismo fichero, mismo cambio',
      },
      resultado:
        'El detector corregido compara el fichero, la longitud del cambio y cómo empieza y termina. En estas dos pruebas solo avisó con las nueve copias.',
      prueba: 'Ver la prueba en GitHub',
    },
    decision: '¿Paro al agente?',
    aviso:
      'Con ocho coincidencias entre las últimas veinte llamadas ya merece la pena mirar. A lo mejor solo está preguntando si otra tarea ha terminado. Por eso pedí un aviso. Pararlo ya es otra decisión.',
    revision:
      'En la revisión del 24 de noviembre de 2026, otros modelos señalaron 21 posibles problemas. Al comprobarlos, 20 resultaron reales. Cada arreglo incluyó una prueba que reproducía el fallo.',
    caso: 'El caso de panel-agentes',
    codigo: 'El código',
    irATrayectoria: 'De dar soporte a necesitarlo.',
    irAContacto: '¿Tienes otro ejemplo?',
  },
  contacto: {
    tituloPagina: 'Contacto',
    descripcion: 'Dónde encontrarme para hablar de una colaboración o comentar el código de mis proyectos públicos.',
    titulo: '¿Qué estás montando?',
    entrada:
      'Si estás en una startup y crees que podríamos hacer algo juntos, cuéntame qué intentas hacer y dónde te has atascado.',
    linkedin: 'Escríbeme en LinkedIn',
    colaboracion:
      'Para hablar de una colaboración. Con un ejemplo de lo que debería pasar y lo que pasa de verdad ya tenemos por dónde empezar.',
    github: 'Mira mi GitHub',
    codigo:
      'Si has visto un fallo en un proyecto público, puedes dejar los pasos para reproducirlo en su repositorio.',
    posdata: 'P. D.',
    kindle: 'Si has llegado por el Kindle,',
    desenlace: 'aquí va el desenlace',
  },
};

const en: typeof es = {
  seguirLeyendo: 'Keep reading',
  trayectoria: {
    tituloPagina: 'Background',
    descripcion:
      'I’m Pablo Salmerón. I started in IT support in Madrid, studied at 42, ran an online shop and co-founded SumaKey.',
    titulo: 'Hi, I’m Pablo.',
    entrada: 'I started out in IT support in Madrid. The other day I had to be my own help desk.',
    kindle: {
      fecha: '6–7 Dec 2026',
      titulo: 'I just wanted to read.',
      intento:
        'I wanted my Kindle to open straight to my library, without recommendations. I chose what to change and connected the reader. Claude made the changes and Grok reviewed each step.',
      resultado: 'On Sunday it passed the checks. On Monday it couldn’t get past the recovery screen.',
      nota: 'And the Kindle?',
      desenlace: 'I tried to recover it and decided to stop. I don’t know what caused it.',
      antes: 'What I tried',
      despues: 'How it ended',
    },
    soporte: {
      fecha: '2020 to 2024',
      titulo: 'On the other end of the line.',
      careDesk: 'At CareDesk Soluciones I helped people with their accounts, computers and networks.',
      phoneCloud: 'At PhoneCloud I dealt with phone issues for business customers.',
      siemens: 'During my master’s in data analysis I joined Siemens as a',
      tareas: 'I automated tasks and built dashboards.',
      nota: 'Dates',
      fechasSoporte:
        'I was at CareDesk from December 2020 to March 2021 and at PhoneCloud from April to June 2021.',
      fechasDatos:
        'I was at Siemens from September 2023 to June 2024. My master’s at CES Juan Pablo II ran from September 2023 to May 2024.',
    },
    ventas: {
      fecha: '2024 to 2026',
      titulo: 'I started selling online.',
      tienda:
        'While studying programming at 42 Madrid I ran my own online shop. I took care of the site, the servers, the campaigns and the reports. At 42 I learned with my peers. At the shop I also had to work out how to get people through the door.',
      sumaKey:
        'I co-founded SumaKey with a partner and worked on it as a developer. Shops could give their customers loyalty stamps in Wallet without making them install another app.',
      cierre:
        'We had paying customers. Finding more was hard and we lost focus. We closed on 20 August 2026. Now I’d try getting shops on board before adding anything else to the card.',
      nota: 'The shop and 42',
      fechas:
        'I ran the shop from June 2024 to May 2025 and studied at 42 from September 2024 to September 2025. SumaKey began in 2025.',
      desarrollo: 'Building SumaKey',
    },
    hoy: {
      fecha: 'Today',
      titulo: 'Someone’s waiting for an answer again.',
      soltec: { antes: 'Since August 2026 I’ve been a', despues: ' at Soltec.' },
      agentes:
        'I build things with AI agents in my spare time. I ended up with so many chats open that I had to check them one at a time to see who was waiting for me.',
      panel:
        'I asked for a dashboard that would show me at a glance. I also wanted a warning if an agent kept repeating itself. That’s where it got interesting.',
      tambien: 'Also in 2026',
    },
    irAMetodo: 'Ten different files and a false alarm.',
    irAContacto: 'Tell me what you’re building.',
  },
  metodo: {
    tituloPagina: 'How I work',
    descripcion:
      'How I checked whether panel-agentes could detect repeated edits and what happened when I tested it on ten different files.',
    titulo: 'Whose turn is it to reply?',
    entrada:
      'Mine, as soon as I find out. I asked for a dashboard that would show which AI agent was waiting for my reply.',
    encargo: 'What I asked for, and who built it.',
    reparto:
      'I wanted the dashboard to be read-only and local to my Mac. I set the priorities. Claude Opus and Claude Fable wrote the code and I asked other models to review it.',
    problema:
      'I also wanted to catch agents making the same edit over and over. The detector compared call titles, even when all they said was “Changed files”.',
    detector: {
      titulo: 'What was repeating?',
      entrada: 'These are fictional examples from the panel-agentes test.',
      instrucciones: 'Change what the detector looks at and check both warnings.',
      criterio: 'What the detector compares',
      porTitulo: 'Title',
      porCambio: 'File and edit',
      sinTitulo: 'No title',
      distintos: {
        titulo: 'Ten different files',
        detalle: 'All ten were titled “Changed files”.',
        antes: 'Warning · False alarm',
        despues: 'No warning · Different files',
      },
      iguales: {
        titulo: 'Nine identical edits',
        detalle: 'None had a title. Each one replaced “a” with “b” in app.ts.',
        antes: 'No warning · Missed it',
        despues: 'Warning · Same file, same edit',
      },
      resultado:
        'The revised detector checks the file, the length of the edit and how it starts and ends. In these two tests it only flagged the nine copies.',
      prueba: 'Read the test on GitHub',
    },
    decision: 'Do I stop the agent?',
    aviso:
      'Eight matches in the last twenty calls are enough to warrant a look. The agent might just be checking whether another task has finished. That’s why I asked for a warning. Stopping it is a separate decision.',
    revision:
      'On 24 November 2026, other models flagged 21 possible issues. On inspection, 20 were real. Each fix came with a test that reproduced the problem.',
    caso: 'The panel-agentes project',
    codigo: 'The code',
    irATrayectoria: 'From giving support to needing it.',
    irAContacto: 'Have another example?',
  },
  contacto: {
    tituloPagina: 'Contact',
    descripcion: 'How to reach me to discuss working together or comment on the code in my public projects.',
    titulo: 'What are you building?',
    entrada:
      'If you’re at a startup and think we could work together, tell me what you’re trying to do and where you’re stuck.',
    linkedin: 'Message me on LinkedIn',
    colaboracion:
      'For a collaboration. One example of what you expected and what actually happened gives us a place to start.',
    github: 'Find me on GitHub',
    codigo: 'Found a bug in a public project? You can leave the steps to reproduce it in the repository.',
    posdata: 'P.S.',
    kindle: 'If you’re here for the Kindle,',
    desenlace: 'here’s how it ended',
  },
};

export const perfil = { es, en };
