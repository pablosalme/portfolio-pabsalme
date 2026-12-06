// Fecha de la última actualización del sitio (AAAA-MM-DD) y commit del que sale: los del último commit,
// leídos al construir.
// Si no hay git a mano (por ejemplo, al construir desde un zip), vale la fecha del build.
import { execFileSync } from 'node:child_process';

const git = (formato: string, patron: RegExp): string | null => {
  try {
    const salida = execFileSync('git', ['log', '-1', `--format=${formato}`], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
    return patron.test(salida) ? salida : null;
  } catch {
    return null;
  }
};

const hoy = (): string => {
  const d = new Date();
  const dos = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${dos(d.getMonth() + 1)}-${dos(d.getDate())}`;
};

export const ACTUALIZADO: string = git('%cs', /^\d{4}-\d{2}-\d{2}$/) ?? hoy();

/** Identificador corto del último commit, para el pie. `null` si no hay git al construir. */
export const COMMIT: string | null = git('%h', /^[0-9a-f]{7,12}$/);
