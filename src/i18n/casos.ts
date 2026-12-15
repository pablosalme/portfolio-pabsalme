import type { Locale } from './rutas';

// Los textos del relato y sus fuentes viven en cada proyecto. Aquí se traducen
// los controles, las leyendas de las figuras y las notas de lectura.
const es = {
  todos: 'Todos los proyectos',
  fuentes: 'Fuentes',
  sobreLaCifra: 'Sobre esa cifra',
  laToma: 'La toma',
  dosFechas: 'Dos fechas',
  enDiciembre: '6 de diciembre de 2026',
  informe: 'Notas técnicas',
  pruebas: 'Mediciones y límites',
  lector: 'Ilustración de mi Kindle con cara de pena sobre una pila de libros.',
  ordenador: {
    accion: 'Ver en horas',
    volver: 'Ver en porcentaje',
    inicial: 'Ilustración del portátil. Quedaba un 86 % de Codex.',
    alternativa: 'A ese ritmo, la cuota se agotaría 15 horas antes del reinicio.',
  },
  carpeta: {
    accion: 'Mirar dentro',
    volver: 'Cerrar la carpeta',
    inicial: 'Ilustración de la prueba. La carpeta dice «Changed files».',
    alternativa: 'La carpeta contiene diez ficheros distintos, de f0.ts a f9.ts.',
  },
  carrera: {
    accion: 'Ver la carrera',
    desfase: '15 horas antes del reinicio',
    cuenta: 'Lo que faltaba para el reinicio menos lo que me iba a durar la cuota.',
    credito:
      'Dirección y publicación de Pablo Salmerón. El original lleva música y efectos propios, sin voz.',
    titulo: 'Pila y Tic corren hasta el reinicio',
    pie: 'Corte de 12 s sin audio · 00:20–00:32',
    widget: 'En Arch, @SergioGMN ya tenía',
  },
  sellos: {
    nombre: 'Un café',
    ejemplo: 'de prueba',
    cuenta: 'de 5 sellos',
    estampar: 'Poner un sello',
    reiniciar: 'Reiniciar tarjeta',
    pie: 'Tarjeta ficticia para esta página. La cafetería y los sellos son inventados.',
  },
  panel: {
    accion: 'Probar el detector',
    revision: '20 de 21',
    pie: 'Problemas que se confirmaron en una revisión independiente. Los veinte se corrigieron, cada uno con su test.',
  },
  editor: {
    accion: 'Comparar los 21 tiempos',
    palabra: 'Palabra',
    antes: 'Scribe',
    despues: 'Alineador',
    toma: 'Una grabación de OBS del 24 de noviembre de 2026. Volví a hacer las cuentas el 14 de diciembre.',
    limite:
      'La referencia también es automática. Estos datos no dicen cómo se ven los subtítulos en el vídeo terminado.',
    titulo: 'El inicio de cada palabra',
    pie: 'Error absoluto en milisegundos frente a la misma referencia acústica, en el orden de la toma.',
    valores: 'Los 21 pares de tiempos',
    claqueta: {
      accion: 'Ver la palabra 14',
      volver: 'Ver la palabra 7',
      inicial: 'Palabra 7. El error pasó de 147 a 3 milisegundos con el alineador.',
      alternativa: 'Palabra 14. El error pasó de 5 a 35 milisegundos con el alineador.',
    },
  },
  reglas: {
    accion: 'Ver quién hacía qué',
    tapa: 'Reglas',
    hoja: 'Lecciones',
    cifra: '13 + 1',
    nota: 'Trece orquestadores y un Supervisor. Quedaron registradas 123 lecciones, 121 de ellas confirmadas.',
    cuaderno: {
      accion: 'Abrir el cuaderno',
      volver: 'Cerrar el cuaderno',
      inicial: 'Un cuaderno con unas treinta reglas compartidas entre cuatro herramientas.',
      alternativa: 'El 6 de diciembre había 123 lecciones registradas y 121 confirmadas.',
    },
  },
  autopilot: {
    accion: 'Ver cómo funcionaba',
    reloj: 'Un temporizador marca tres minutos, lo que me duró aquel plan.',
    nota: 'Es el tiempo que recuerdo de aquel incidente. No hubo una medición independiente.',
    cifra: '96 delegaciones',
    pie: 'Registradas entre el 19 y el 23 de noviembre de 2026.',
  },
};

const en: typeof es = {
  todos: 'All projects',
  fuentes: 'Sources',
  sobreLaCifra: 'About that figure',
  laToma: 'The recording',
  dosFechas: 'Two dates',
  enDiciembre: '6 December 2026',
  informe: 'Technical notes',
  pruebas: 'Measurements and limits',
  lector: 'An illustration of my Kindle looking sad on a stack of books.',
  ordenador: {
    accion: 'Show hours',
    volver: 'Show percentage',
    inicial: 'An illustration of my laptop. I had 86% of my Codex quota left.',
    alternativa: 'At that rate I’d run out of quota 15 hours before the reset.',
  },
  carpeta: {
    accion: 'Look inside',
    volver: 'Close the folder',
    inicial: 'An illustration of the test. The folder says “Changed files”.',
    alternativa: 'The folder contains ten different files, f0.ts through f9.ts.',
  },
  carrera: {
    accion: 'Watch the race',
    desfase: '15 hours before the reset',
    cuenta: 'Time until the reset minus how long my quota would last.',
    credito:
      'Directed and published by Pablo Salmerón. The original features its own music and sound effects, with no voiceover.',
    titulo: 'Pila and Tic race to the reset',
    pie: '12-second silent excerpt · 00:20–00:32',
    widget: 'On Arch, @SergioGMN already had',
  },
  sellos: {
    nombre: 'A pretend',
    ejemplo: 'café',
    cuenta: 'of 5 stamps',
    estampar: 'Add a stamp',
    reiniciar: 'Reset card',
    pie: 'A demo card made for this page. The café and the stamps are fictional.',
  },
  panel: {
    accion: 'Try the detector',
    revision: '20 of 21',
    pie: 'Issues confirmed in an independent review. All twenty were fixed, each with a test.',
  },
  editor: {
    accion: 'Compare all 21 timings',
    palabra: 'Word',
    antes: 'Scribe',
    despues: 'Aligner',
    toma: 'One OBS recording from 24 November 2026. I ran the numbers again on 14 December.',
    limite:
      'The reference is automatic too. These figures can’t tell you how the subtitles look in the finished video.',
    titulo: 'Where each word starts',
    pie: 'Absolute error in milliseconds against the same acoustic reference, in order of appearance.',
    valores: 'All 21 pairs of timings',
    claqueta: {
      accion: 'Show word 14',
      volver: 'Show word 7',
      inicial: 'Word 7. The error dropped from 147 to 3 milliseconds with the aligner.',
      alternativa: 'Word 14. The error rose from 5 to 35 milliseconds with the aligner.',
    },
  },
  reglas: {
    accion: 'See who did what',
    tapa: 'Rules',
    hoja: 'Lessons',
    cifra: '13 + 1',
    nota: 'Thirteen orchestrators and a Supervisor. Of the 123 lessons recorded, 121 were confirmed.',
    cuaderno: {
      accion: 'Open the notebook',
      volver: 'Close the notebook',
      inicial: 'A notebook with about thirty rules shared across four tools.',
      alternativa: 'On 6 December, 123 lessons had been recorded and 121 confirmed.',
    },
  },
  autopilot: {
    accion: 'See how it worked',
    reloj: 'A timer shows three minutes, how long that plan lasted me.',
    nota: 'That’s how long I remember it taking. The incident wasn’t timed independently.',
    cifra: '96 delegations',
    pie: 'Logged between 19 and 23 November 2026.',
  },
};

export const cronicas: Record<Locale, typeof es> = { es, en };
