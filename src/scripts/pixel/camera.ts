export interface Frame { z: number; c: number[] }
/** Acercamiento que hace caber los puntos en w×h. De cerca va de 2,5 en 2,5 (medio grado = píxeles enteros); de lejos, de 1 en 1. */
export function frameOf(pts: number[][], w: number, h: number): Frame {
  const xs = pts.map(q => q[0]), ys = pts.map(q => q[1]), [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const fit = Math.min(12.5, w / Math.max(0.1, x1 - x0), h / Math.max(0.1, y1 - y0)), z = fit >= 5 ? Math.floor(fit / 2.5) * 2.5 : Math.max(1, Math.floor(fit));
  return z === 1 ? { z, c: [144, 60] } : { z, c: [(x0 + x1) / 2, (y0 + y1) / 2].map(v => Math.round(v * z) / z) };
}
/** Cámara a medio camino: el zoom crece a ritmo constante y el centro se mueve para que el destino no se escape. */
export function zoomAt(goal: Frame, mid: number[], k: number): Frame {
  const z = goal.z ** k, m = goal.z === 1 ? 0 : (1 - 1 / z) / (1 - 1 / goal.z);
  return { z, c: mid.map((v, i) => v + (goal.c[i] - v) * m) };
}
