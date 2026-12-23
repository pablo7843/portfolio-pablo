// Reglas de HUIDA.EXE, sin dibujo: corre, salta muros y no saltes bajo los drones.
export interface Thing { x: number; w: number; lo: number; hi: number; kind: 'muro' | 'torre' | 'valla' | 'dron' | 'llave' }
export interface Run { on: boolean; y: number; vy: number; dist: number; next: number; keys: number; items: Thing[] }
export const start = (): Run => ({ on: true, y: 0, vy: 0, dist: 0, next: 1.4, keys: 0, items: [] });
export const speed = (g: Run) => Math.min(210, 95 + g.dist / 45);
export const score = (g: Run) => Math.floor(g.dist / 10) + g.keys * 25;
const MOLD: Omit<Thing, 'x'>[] = [{ w: 10, lo: 0, hi: 12, kind: 'muro' }, { w: 18, lo: 0, hi: 10, kind: 'valla' }, { w: 10, lo: 0, hi: 19, kind: 'torre' }, { w: 14, lo: 22, hi: 32, kind: 'dron' }];
export function jump(g: Run) { if (!g.on || g.y > 0) return false; g.vy = 190; return true; }
/** Avanza la carrera. x es la distancia hasta el corredor, que ocupa de 0 a 8. */
export function step(g: Run, dt: number, rand = Math.random): '' | 'llave' | 'fin' {
  if (!g.on) return '';
  const v = speed(g); let out: '' | 'llave' | 'fin' = '';
  g.dist += v * dt;
  if (g.vy || g.y) { g.vy -= 520 * dt; g.y = Math.max(0, g.y + g.vy * dt); if (!g.y) g.vy = 0; }
  if ((g.next -= dt) <= 0) {
    const m = MOLD[Math.floor(rand() * MOLD.length)]; g.items.push({ ...m, x: 330 });
    if (m.kind !== 'dron' && rand() < .45) g.items.push({ x: 330 + m.w / 2 - 5, w: 11, lo: 24, hi: 34, kind: 'llave' });
    g.next = 1.15 + rand() * .9; // siempre da tiempo a caer antes del siguiente
  }
  g.items = g.items.filter(i => {
    i.x -= v * dt;
    if (i.x < 8 && i.x + i.w > 0 && g.y < i.hi && g.y + 15 > i.lo) { if (i.kind !== 'llave') { g.on = false; out = 'fin'; return true; } g.keys++; out = 'llave'; return false; }
    return i.x > -40;
  });
  return out;
}
