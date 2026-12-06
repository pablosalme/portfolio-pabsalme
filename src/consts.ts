// Datos globales del sitio que no dependen del idioma. Los textos traducibles están en src/i18n/ui.ts.

export const SITIO = {
  /** Nombre que aparece en cabecera, títulos e imagen OG. */
  nombre: 'Pablo Salmerón',
  /** Puesto actual. Se escribe igual en los dos idiomas. */
  rol: 'Software & Validation Engineer',
  /** Empresa del puesto actual. Solo como empleo: no hay caso ni detalles internos. */
  empresa: 'Soltec',
} as const;

export interface EnlaceContacto {
  etiqueta: string;
  /** Texto visible del enlace (usuario o ruta corta). */
  usuario: string;
  /** URL completa. */
  url: string;
}

// El email no es público: el contacto es por GitHub y LinkedIn.
export const CONTACTO: EnlaceContacto[] = [
  { etiqueta: 'GitHub', usuario: 'github.com/pablosalme', url: 'https://github.com/pablosalme' },
  {
    etiqueta: 'LinkedIn',
    usuario: 'linkedin.com/in/pablo-salmeron',
    url: 'https://www.linkedin.com/in/pablo-salmeron/',
  },
];
