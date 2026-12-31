const clamp = (v: number) => Math.max(0, Math.min(1, v));
/** Posición continua (0 … n-1) de `mid` entre los centros de unas fichas apiladas: 1.5 = a medio camino entre la 2.ª y la 3.ª. */
export function between(centers: number[], mid: number) {
  const i = centers.findIndex(c => c > mid);
  if (i === 0) return 0;
  return i < 0 ? centers.length - 1 : i - 1 + clamp((mid - centers[i - 1]) / (centers[i] - centers[i - 1]));
}
/** Lo mismo cuando la escena va encima de las fichas (móvil): de recién vista entera a casi fuera por arriba. */
export const passing = (n: number, top: number, height: number, view: number) => { const from = Math.max(view - height, view * 0.35), to = 40; return (n - 1) * clamp((from - top) / (from - to)); };
