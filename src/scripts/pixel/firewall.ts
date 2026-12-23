// Reglas de FIREWALL.EXE, sin dibujo: bloquea malware, deja pasar el tráfico legítimo.
export interface Packet { x: number; lane: number; bad: boolean; v: number; kind: number }
export interface Game { on: boolean; lives: number; score: number; next: number; items: Packet[] }
export const LANES = 4;
export const start = (): Game => ({ on: true, lives: 3, score: 0, next: 0, items: [] });
/** Avanza la partida. x va de 0 (internet) a 1 (servidor). Devuelve lo que ha llegado. */
export function step(g: Game, dt: number, rand = Math.random): Packet[] {
  if (!g.on) return [];
  const speed = 1 + g.score / 250;
  if ((g.next -= dt) <= 0) { g.items.push({ x: 0, lane: Math.floor(rand() * LANES), bad: rand() < 0.62, v: (0.13 + rand() * 0.08) * speed, kind: Math.floor(rand() * 4) }); g.next = 0.95 / speed; }
  g.items.forEach(i => { i.x += i.v * dt; });
  const done = g.items.filter(i => i.x >= 1);
  g.items = g.items.filter(i => i.x < 1);
  for (const i of done) if (i.bad) g.lives--; else g.score += 5;
  if (g.lives <= 0) { g.lives = 0; g.on = false; }
  return done;
}
export function block(g: Game, i: Packet) {
  if (!g.on || !g.items.includes(i)) return;
  g.items = g.items.filter(o => o !== i);
  g.score = Math.max(0, g.score + (i.bad ? 10 : -15));
}
