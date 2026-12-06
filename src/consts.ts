// Datos globales del sitio. Todo lo marcado TODO lo rellena Pablo; no hay datos inventados.

export const SITIO = {
  /** Nombre que aparece en cabecera, títulos e imagen OG. */
  nombre: 'Pablo', // TODO: nombre con apellidos tal y como quiera mostrarlo
  /** Quién es, en una línea. */
  lema: 'TODO: quién es Pablo en una línea.',
  /** Descripción por defecto para buscadores y redes. */
  descripcion: 'TODO: descripción breve del portfolio para buscadores y redes (máx. ~155 caracteres).',
  idioma: 'es',
  locale: 'es_ES',
} as const;

export interface EnlaceContacto {
  etiqueta: string;
  /** URL completa. `null` mientras sea TODO: se pinta como marcador, sin enlace. */
  url: string | null;
}

export const CONTACTO: EnlaceContacto[] = [
  { etiqueta: 'GitHub', url: null }, // TODO: URL del perfil de GitHub
  { etiqueta: 'LinkedIn', url: null }, // TODO: URL del perfil de LinkedIn
  { etiqueta: 'X', url: null }, // TODO: URL del perfil de X
];

/** Email de contacto: apagado por defecto. Para mostrarlo, `activo: true` y rellenar `direccion`. */
export const EMAIL = {
  activo: false,
  direccion: '', // TODO: solo si Pablo decide publicarlo
};

/** Usuario de X para Twitter Card (`@usuario`). `null` mientras sea TODO. */
export const X_USUARIO: string | null = null;
