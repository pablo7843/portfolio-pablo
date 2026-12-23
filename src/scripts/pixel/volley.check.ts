// Comprobación: node src/scripts/pixel/volley.check.ts
import { cpu, jump, start, step } from './volley.ts';
const ok = (v: unknown, m: string) => { if (!v) throw new Error(m); };
const rng = (s: number) => () => ((s = Math.imul(s ^ (s >>> 15), 2246822519) + 0x9e3779b9 | 0) >>> 0) / 4294967296;
for (const W of [184, 312]) for (const level of [0, 4]) {
  let wins = 0, secs = 0, hits = 0, points = 0;
  for (let s = 1; s <= 40; s++) {
    const g = start(W, level), R = rng(s), mine = rng(s + 99); let e = 0;
    while (g.on && g.t < 900) { const c = cpu(g, 0, e); if (c.up) jump(g); for (const v of step(g, 1 / 30, c.tx, R)) { if (v === 'golpe') { hits++; e = (mine() - .5) * 20; } if (v === 'punto' || v === 'contra') points++; } ok(isFinite(g.b.x + g.b.y) && g.b.x >= 0 && g.b.x <= W, 'pelota fuera de la pista'); }
    ok(!g.on, 'el partido no acaba'); if (g.won) wins++; secs += g.t;
  }
  console.log(`voley ${W}px nivel ${level}: gana ${wins}/40, ${Math.round(secs / 40)} s, ${(hits / points).toFixed(1)} toques por punto`);
  ok(level || wins >= 24, 'el primer partido es demasiado difícil'); ok(wins < 40 || !level, 'el último nivel es demasiado fácil'); ok(secs / 40 < 240, 'partidos demasiado largos');
}
for (let s = 1; s <= 10; s++) { const g = start(312), R = rng(s); while (g.on && g.t < 900) step(g, 1 / 30, g.p[0].x, R); ok(!g.won, 'quieto no se puede ganar'); }
console.log('voley ok');
