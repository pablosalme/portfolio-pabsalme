/** Indica si un texto es todavía un marcador de posición. */
export const esTodo = (texto: string | null | undefined): boolean =>
  !texto || texto.includes('TODO');

/** Formatea una fecha como AAAA-MM. */
export const formatoMes = (fecha: Date): string =>
  `${fecha.getUTCFullYear()}-${String(fecha.getUTCMonth() + 1).padStart(2, '0')}`;
