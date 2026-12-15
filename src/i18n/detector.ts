import type { Locale } from './rutas';

const es = {
  margen: 'La prueba',
  titulo: 'Dale la vuelta a los ficheros.',
  entrada: 'Cambia de «Título» a «Edición» y mira cuándo salta el aviso.',
  nota: 'Son ejemplos ficticios basados en la prueba pública. Esta demostración ilustra la regla del detector.',
  serie: 'Elige una secuencia',
  lente: 'Qué mira el detector',
  antes: 'Antes · Título',
  ahora: 'Ahora · Edición',
  sinTitulo: ['Sin', 'título'],
  aviso: 'Aviso de posible bucle',
  silencio: 'Sin aviso',
  ejemplos: [
    {
      nombre: 'Diez ficheros',
      descripcion: 'Diez ficheros distintos. Las diez llamadas llevan el título «Changed files».',
      titulo: 'Falsa alarma. Lo único que se repetía era «Changed files».',
      edicion: 'Se ven diez ficheros y diez cambios distintos. No hay motivo para avisar.',
    },
    {
      nombre: 'Nueve copias',
      descripcion: 'El mismo cambio en app.ts, nueve veces seguidas. Ninguna llamada lleva título.',
      titulo: 'Al faltar el título, las nueve repeticiones se le escapaban al detector.',
      edicion: 'La edición coincide nueve veces. En la octava ya hay motivo para mirar qué pasa.',
    },
    {
      nombre: 'Un fichero',
      descripcion: 'Otras nueve ediciones sin título en app.ts. Cada una añade una línea distinta.',
      titulo: 'El detector se saltaba las llamadas sin título. Esta vez acertaba de casualidad.',
      edicion:
        'El nombre del fichero coincide, pero las líneas cambian. Fijarse solo en el nombre habría dado otra falsa alarma.',
    },
  ],
  regla:
    'El detector pasó a comparar el fichero, la longitud del cambio y cómo empieza y termina. Ocho coincidencias en las últimas veinte llamadas bastaban para avisar. Al repetir la prueba, solo saltó el aviso con las nueve ediciones idénticas.',
  cuidado:
    'Un agente puede estar preguntando si ya ha acabado una tarea. Antes de pararlo me interesa ver qué está repitiendo.',
};

const en: typeof es = {
  margen: 'The test',
  titulo: 'Flip the files over.',
  entrada: 'Switch from “Title” to “Edit” and see when the alert goes off.',
  nota: 'These fictional examples are based on the public test. They illustrate the detector’s rule.',
  serie: 'Choose a sequence',
  lente: 'What the detector compares',
  antes: 'Before · Title',
  ahora: 'Now · Edit',
  sinTitulo: ['No', 'title'],
  aviso: 'Possible loop',
  silencio: 'No alert',
  ejemplos: [
    {
      nombre: 'Ten files',
      descripcion: 'Ten different files. All ten calls have the title “Changed files”.',
      titulo: 'False alarm. The only thing that repeated was “Changed files”.',
      edicion: 'Ten files and ten different edits. No reason for an alert.',
    },
    {
      nombre: 'Nine copies',
      descripcion: 'The same edit to app.ts nine times in a row. None of the calls has a title.',
      titulo: 'Without a title, all nine repeats slipped past the detector.',
      edicion: 'Nine edits match. By the eighth, it’s already worth taking a look.',
    },
    {
      nombre: 'One file',
      descripcion: 'Nine other untitled edits to app.ts. Each adds a different line.',
      titulo: 'The detector skipped untitled calls. This time it got lucky.',
      edicion:
        'The file name matches but the lines change. Checking only the name would trigger another false alarm.',
    },
  ],
  regla:
    'The detector started comparing the file, the length of the edit, and how it starts and ends. Eight matches in the last twenty calls were enough to trigger an alert. When I ran the test again, only the nine identical edits set it off.',
  cuidado:
    'An agent might just be checking whether a job has finished. I want to see what it’s repeating before I stop it.',
};

export const detector: Record<Locale, typeof es> = { es, en };
