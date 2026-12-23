// VÓLEY.EXE: reglas del partido, sin dibujo. Uno contra uno, a siete puntos y con tres toques por lado como máximo.
export const FLOOR = 124, NET = 36, GOAL = 7, BR = 5, HEAD = 10;
const GB = 260, GP = 430, REACH = BR + 9;
export const start = (W: number, level = 0) => ({ on: true, won: false, W, level, p: [{ x: W * .25, h: 0, v: 0 }, { x: W * .75, h: 0, v: 0 }], b: { x: W * .25, y: 40, vx: 0, vy: 0 }, score: [0, 0], wait: 1.1, touch: [0, 0], cool: 0, err: 0, t: 0, rally: 0 });
export type Match = ReturnType<typeof start>;
export const jump = (g: Match, i = 0) => { const p = g.p[i]; if (!g.on || p.h > 0) return false; p.v = 155; p.h = .01; return true; };
/** Dónde caerá la pelota a la altura de la cabeza, contando rebotes en las paredes. */
export function landing(g: Match) {
  let { x, y, vx, vy } = g.b; for (let i = 0; i < 160 && !(vy > 0 && y > FLOOR - 24); i++) { x += vx / 40; y += vy / 40; vy += GB / 40; if (x < BR || x > g.W - BR) vx *= -1; } return x;
}
/** Máquina: va a donde cae la pelota y se coloca un poco detrás para devolverla. */
export function cpu(g: Match, i = 1, err = g.err) {
  const dir = i ? 1 : -1, home = g.W * (i ? .75 : .25), l = landing(g), mine = i ? l > g.W / 2 : l < g.W / 2; if (!mine) return { tx: home, up: false };
  const p = g.p[i], close = Math.abs(p.x - g.W / 2) < g.W * .2;
  return { tx: l + dir * (g.touch[i] ? 7 : 3.5) + err, up: g.b.vy > 0 && Math.abs(g.b.x - p.x) < 12 && g.b.y > FLOOR - 66 && g.b.y < FLOOR - 40 && close };
}
/** Avanza el partido; tx es hacia dónde va el jugador. Devuelve lo que ha pasado. */
export function step(g: Match, dt: number, tx: number, R: () => number = Math.random): string[] {
  const ev: string[] = []; if (!g.on) return ev; g.t += dt; g.cool = Math.max(0, g.cool - dt);
  const c = cpu(g); if (c.up && jump(g, 1)) ev.push('salta'); const go = [tx, c.tx], sp = [140, 84 + Math.min(4, g.level) * 9];
  g.p.forEach((p, i) => {
    const lo = i ? g.W / 2 + 9 : 9, hi = i ? g.W - 9 : g.W / 2 - 9, m = sp[i] * dt; p.x = Math.max(lo, Math.min(hi, p.x + Math.max(-m, Math.min(m, go[i] - p.x))));
    if (p.h > 0) { p.h += p.v * dt; p.v -= GP * dt; if (p.h <= 0) p.h = p.v = 0; }
  });
  if (g.wait > 0) { g.wait -= dt; return ev; }
  const b = g.b; b.vy += GB * dt; b.x += b.vx * dt; b.y += b.vy * dt;
  if (b.x < BR || b.x > g.W - BR) { b.x = b.x < BR ? BR : g.W - BR; b.vx *= -.9; }
  const top = FLOOR - NET, n = g.W / 2, dx = b.x - n;
  if (b.y > top && Math.abs(dx) < BR + 1) { b.x = n + Math.sign(dx || 1) * (BR + 1); b.vx = Math.abs(b.vx) * .6 * Math.sign(dx || 1); }
  else if (b.y > top - BR && Math.abs(dx) < BR && b.vy > 0) { b.vy *= -.55; b.vx += Math.sign(dx || b.vx || 1) * 25; }
  const side = b.x < n ? 0 : 1; g.touch[1 - side] = 0;
  const p = g.p[side], ox = b.x - p.x, oy = b.y - (FLOOR - HEAD - p.h), d = Math.hypot(ox, oy) || 1; let lose = -1;
  if (d < REACH && !g.cool) {
    if (++g.touch[side] > 3) { lose = side; ev.push('toques'); }
    else { // sale en la dirección del golpe; en el aire, más fuerte. Cuanto más dura el punto, más falla la máquina
      const s = 158 + g.W * .1 + (p.h > 4 ? 34 : 0); b.vx = ox / d * s; b.vy = Math.min(oy / d * s, -96); b.x = p.x + ox / d * REACH; b.y = FLOOR - HEAD - p.h + oy / d * REACH; g.cool = .16; g.rally++;
      g.err = (R() - .5) * Math.max(8, 24 - g.level * 4) * (1 + g.rally / 14); ev.push('golpe');
    }
  }
  if (b.y > FLOOR - BR) lose = side;
  if (lose >= 0) {
    const w = 1 - lose; g.score[w]++; ev.push(w ? 'contra' : 'punto'); g.rally = 0; g.touch = [0, 0]; g.cool = 0; g.wait = 1.1; Object.assign(b, { x: g.W * (w ? .75 : .25), y: 40, vx: 0, vy: 0 });
    if (g.score[w] >= GOAL) { g.on = false; g.won = !w; ev.push(w ? 'pierde' : 'gana'); }
  }
  return ev;
}
