// Fecha de la última actualización del sitio (AAAA-MM-DD): la del último commit, leída al construir.
// Si no hay git a mano (por ejemplo, al construir desde un zip), vale la fecha del build.
import { execFileSync } from 'node:child_process';

const leerFechaDeGit = (): string | null => {
  try {
    const salida = execFileSync('git', ['log', '-1', '--format=%cs'], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
    return /^\d{4}-\d{2}-\d{2}$/.test(salida) ? salida : null;
  } catch {
    return null;
  }
};

const hoy = (): string => {
  const d = new Date();
  const dos = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${dos(d.getMonth() + 1)}-${dos(d.getDate())}`;
};

export const ACTUALIZADO: string = leerFechaDeGit() ?? hoy();
