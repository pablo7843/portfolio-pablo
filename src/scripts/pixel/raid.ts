// Reglas del jefe final, sin dibujo: se comprueban en extras.check.ts.
export interface Bomb { x: number; y: number; vx: number; vy: number; kind: 'lock' | 'key' }
export const HP = 70, FLOOR = 128, BOSS_Y = 42;
export const start = (W: number) => ({ on: true, won: false, W, x: W / 2, bx: W / 2, hp: HP, lives: 3, inv: 0, t: 0, fire: 0, wait: 1.2, n: 0, shots: [] as { x: number; y: number }[], bombs: [] as Bomb[] });
export type Raid = ReturnType<typeof start>;
export const phase = (g: Raid) => g.hp > HP * 2 / 3 ? 0 : g.hp > HP / 3 ? 1 : 2;
/** Avanza la partida; tx es hacia dónde quiere ir el jugador. Devuelve lo que ha pasado. */
export function step(g: Raid, dt: number, tx: number, R: () => number = Math.random) {
  const ev: string[] = []; if (!g.on) return ev;
  const ph = phase(g), lim = (v: number, m: number) => Math.max(-m, Math.min(m, v)); g.t += dt; g.inv = Math.max(0, g.inv - dt);
  g.x = Math.max(8, Math.min(g.W - 8, g.x + lim(tx - g.x, 135 * dt)));
  const a = g.W / 2 - 34; g.bx = g.W / 2 + Math.sin(g.t * 42 / a) * a; // misma velocidad en móvil y en pantalla ancha
  if ((g.fire -= dt) <= 0) { g.fire = 0.2; g.shots.push({ x: g.x, y: FLOOR - 18 }); }
  for (const s of g.shots) { s.y -= 170 * dt; if (s.y < BOSS_Y + 14 && Math.abs(s.x - g.bx) < 22) { s.y = -99; g.hp--; ev.push('toca'); } }
  g.shots = g.shots.filter(s => s.y > 14);
  if (phase(g) !== ph) { g.bombs.push({ x: g.bx, y: BOSS_Y + 16, vx: 0, vy: 40, kind: 'key' }); ev.push('fase'); }
  if ((g.wait -= dt) <= 0) {
    g.n++; const y = BOSS_Y + 16, aim = (v: number) => ({ x: g.bx, y, vx: lim((g.x - g.bx) / ((FLOOR - y) / v), 70), vy: v, kind: 'lock' as const });
    if (ph === 0) { g.wait = 1.1; g.bombs.push(aim(55)); }
    else if (ph === 1) { g.wait = 1.3; for (const vx of [-34, 0, 34]) g.bombs.push({ x: g.bx, y, vx, vy: 58, kind: 'lock' }); }
    else { g.wait = 0.5; g.bombs.push(g.n % 4 ? { x: 8 + R() * (g.W - 16), y: 16, vx: 0, vy: 72, kind: 'lock' } : aim(72)); }
  }
  for (const b of g.bombs) {
    b.x += b.vx * dt; b.y += b.vy * dt; if (b.x < 6 || b.x > g.W - 6) b.vx *= -1;
    if (Math.abs(b.x - g.x) < (b.kind === 'key' ? 13 : 9) && b.y > FLOOR - 16 && b.y < FLOOR + 4) {
      if (b.kind === 'key') { b.y = 999; g.lives = Math.min(3, g.lives + 1); ev.push('llave'); }
      else if (!g.inv) { b.y = 999; g.inv = 1.4; g.lives--; ev.push('golpe'); }
    }
  }
  g.bombs = g.bombs.filter(b => b.y < FLOOR + 8);
  if (g.hp <= 0 || g.lives <= 0) { g.on = false; g.won = g.hp <= 0; ev.push(g.won ? 'gana' : 'pierde'); }
  return ev;
}
