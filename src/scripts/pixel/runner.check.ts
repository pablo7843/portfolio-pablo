// Comprobación: node src/scripts/pixel/runner.check.ts
import { jump, score, speed, start, step } from './runner.ts';
const ok = (v: unknown, msg: string) => { if (!v) throw new Error(msg); };
const rng = (s: number) => () => ((s = Math.imul(s ^ (s >>> 15), 2246822519) + 0x9e3779b9 | 0) >>> 0) / 4294967296;
for (let seed = 1; seed <= 40; seed++) { // un jugador perfecto aguanta 90 s: ningún obstáculo es imposible
  const g = start(), R = rng(seed); for (let i = 0; i < 2700 && g.on; i++) { if (g.items.some(o => o.kind !== 'dron' && o.kind !== 'llave' && o.x > 0 && o.x < speed(g) * .2 + 8)) jump(g); step(g, 1 / 30, R); }
  ok(g.on && score(g) > 1000, `partida imposible con la semilla ${seed}`);
}
const g = start(), R = rng(3); for (let i = 0; i < 1200; i++) step(g, 1 / 30, R); ok(!g.on, 'sin saltar se pierde');
const d = g.dist; step(g, 1); ok(g.dist === d && !jump(g), 'al terminar ya no avanza ni salta');
const a = start(); jump(a); step(a, .1); ok(!jump(a), 'no hay doble salto');
console.log('runner ok');
