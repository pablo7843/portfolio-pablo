// Comprobación: node src/scripts/pixel/scroll.check.ts
import { between, passing } from './scroll.ts';
const eq = (a: number, b: number, m: string) => { if (Math.abs(a - b) > 1e-9) throw new Error(`${m}: ${a}`); };
const c = [100, 300, 700];
eq(between(c, 0), 0, 'antes de la primera'); eq(between(c, 100), 0, 'en la primera'); eq(between(c, 200), 0.5, 'a medio camino');
eq(between(c, 500), 1.5, 'fichas de distinto alto'); eq(between(c, 900), 2, 'pasada la última');
eq(passing(5, 900, 392, 812), 0, 'aún no ha entrado'); eq(passing(5, 420, 392, 812), 0, 'recién entera'); eq(passing(5, 40, 392, 812), 4, 'arriba'); eq(passing(5, -500, 392, 812), 4, 'ya fuera');
let last = -1; for (let top = 600; top > -100; top -= 5) { const f = passing(5, top, 700, 812); if (f < last) throw new Error('al bajar no puede subir'); last = f; }
