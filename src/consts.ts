// Datos globales del sitio que no dependen del idioma. Los textos traducibles están en src/i18n/ui.ts.

export const SITIO = {
  /** Nombre que aparece en cabecera, títulos e imagen OG. */
  nombre: 'Pablo Salmerón',
  /** Presentación breve en los dos idiomas. El puesto completo va en la trayectoria. */
  rol: 'software engineer',
} as const;

// El original cuadrado de 960 px conserva su URL pública y sirve a las pantallas de mayor densidad.
export const ANCHOS_RETRATO = [160, 240, 320, 448, 640] as const;

export interface EnlaceContacto {
  etiqueta: string;
  /** URL completa. */
  url: string;
}

// El email no es público: el contacto es por GitHub y LinkedIn.
export const CONTACTO: EnlaceContacto[] = [
  { etiqueta: 'GitHub', url: 'https://github.com/pablosalme' },
  {
    etiqueta: 'LinkedIn',
    url: 'https://www.linkedin.com/in/pablo-salmeron/',
  },
];
