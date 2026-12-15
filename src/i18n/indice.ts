import type { Locale } from './rutas';

// Las dos columnas se leen por filas. La carrera ocupa una fila entera.
export const FILAS_INICIO = [
  ['kindle', 'sumakey'],
  ['panel-agentes', 'editor-video'],
  ['suscripciones-ia'],
  ['orquestadores', 't3-autopilot'],
] as const;

export type ClaveInicio = (typeof FILAS_INICIO)[number][number];

interface Entrada {
  nombre: string;
  titular: string | [antes: string, subrayado: string, despues: string];
  resumen: string;
  accion?: string;
}

export const INDICE: Record<Locale, Record<ClaveInicio, Entrada>> = {
  es: {
    kindle: {
      nombre: 'Kindle',
      titular: 'Quería ir directo a mis libros. Me quedé sin Kindle.',
      resumen: 'El domingo pasó las pruebas. El lunes se quedó en modo recuperación.',
    },
    sumakey: {
      nombre: 'SumaKey',
      titular: 'Conseguimos clientes de pago. Y cerramos.',
      resumen: 'Los sellos iban directos a Wallet. Esta tarjeta es un ejemplo ficticio.',
    },
    'panel-agentes': {
      nombre: 'panel-agentes',
      titular: 'Diez cambios distintos parecían un bucle. Nueve idénticos se le escaparon.',
      resumen:
        'En una prueba con datos ficticios, el panel miraba los títulos. Al comparar fichero y cambio, solo avisó por los nueve idénticos.',
    },
    'editor-video': {
      nombre: 'Editor de vídeo',
      titular: ['Ajusté los subtítulos. La media mejoró y ', '7 palabras', ' empeoraron.'],
      resumen:
        'Comparé Scribe con un alineador en una toma de 21 palabras. El error al marcar el inicio de la séptima pasó de 147 a 3 ms. En la decimocuarta, de 5 a 35 ms.',
    },
    'suscripciones-ia': {
      nombre: 'Suscripciones IA',
      titular: 'Me quedaba un 86 % de Codex. ¿Cómo que no llegaba?',
      resumen:
        'A ese ritmo me iba a quedar sin cuota 15 horas antes del reinicio. Para explicarlo dirigí una carrera entre una batería y un reloj.',
      accion: 'Ver la carrera',
    },
    orquestadores: {
      nombre: 'Orquestadores y Supervisor',
      titular: 'Escribí una regla que activaba justo lo que quería prohibir.',
      resumen:
        'Bastaba con nombrar el modo de razonamiento caro. El 12 de diciembre retiré el sistema. Sigo delegando.',
    },
    't3-autopilot': {
      nombre: 't3-autopilot',
      titular: 'Me fundí la cuota de un plan en tres minutos.',
      resumen:
        'Era un plan pequeño. Cambié el recomendador de modelos para que distinguiera entre agotar la cuota y un fallo del proveedor.',
    },
  },
  en: {
    kindle: {
      nombre: 'Kindle',
      titular: 'I just wanted to get to my books. My Kindle stopped working.',
      resumen: 'It passed the checks on Sunday. On Monday it got stuck in recovery mode.',
    },
    sumakey: {
      nombre: 'SumaKey',
      titular: 'We had paying customers. We still shut down.',
      resumen: 'Stamps went straight into Wallet. This demo card is fictional.',
    },
    'panel-agentes': {
      nombre: 'panel-agentes',
      titular: 'Ten different edits looked like a loop. Nine identical ones went unnoticed.',
      resumen:
        'In a test with made-up data, the panel checked titles. Once it compared the file and the edit, it flagged only the nine identical edits.',
    },
    'editor-video': {
      nombre: 'Video editor',
      titular: ['I tweaked the subtitles. The average improved, but ', '7 words', ' got worse.'],
      resumen:
        'I compared Scribe with an aligner on one 21-word clip. The start time error for word 7 went from 147 to 3 ms. For word 14, it went from 5 to 35 ms.',
    },
    'suscripciones-ia': {
      nombre: 'AI subscriptions',
      titular: 'I had 86% of my Codex quota left. How was that not enough?',
      resumen:
        'At that pace I’d run out 15 hours before the reset. To show why, I directed a race between a battery and a clock.',
      accion: 'Watch the race',
    },
    orquestadores: {
      nombre: 'Orchestrators and Supervisor',
      titular: 'I wrote a rule that triggered the very thing it banned.',
      resumen:
        'Just naming the expensive reasoning mode turned it on. I retired the system on 12 December. I still delegate.',
    },
    't3-autopilot': {
      nombre: 't3-autopilot',
      titular: 'I burned through a plan’s quota in three minutes.',
      resumen:
        'It was a small plan. I changed the model picker so it could tell when I’d run out of quota and when the provider had failed.',
    },
  },
};

export const SELLOS = {
  es: {
    descripcion: 'Demostración ficticia de una tarjeta de sellos de SumaKey',
    cafe: 'Un café',
    ejemplo: 'de prueba',
    invito: '¡Invito yo!',
    premio: 'En píxeles.',
    sellar: 'Sellar',
    reiniciar: 'Reiniciar',
    tarjeta: 'la tarjeta de ejemplo de SumaKey',
    cuenta: 'Sellos en la tarjeta de ejemplo',
    de: 'de',
  },
  en: {
    descripcion: 'A fictional SumaKey stamp card to try out',
    cafe: 'Coffee',
    ejemplo: 'demo card',
    invito: 'My treat!',
    premio: 'In pixels.',
    sellar: 'Stamp',
    reiniciar: 'Reset',
    tarjeta: 'the SumaKey demo card',
    cuenta: 'Stamps on the demo card',
    de: 'of',
  },
};
