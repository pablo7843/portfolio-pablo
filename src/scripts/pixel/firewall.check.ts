// Comprobación: node src/scripts/pixel/firewall.check.ts
import { block, start, step } from './firewall.ts';
const eq = (a: unknown, b: unknown, msg: string) => { if (JSON.stringify(a) !== JSON.stringify(b)) throw new Error(`${msg}: ${JSON.stringify(a)}`); };
const pkt = (bad: boolean, x = 0.99) => ({ x, lane: 0, bad, v: 1, kind: 0 });
let g = start(); g.next = 99; g.items = [pkt(true)]; step(g, 0.1); eq(g.lives, 2, 'el malware que llega quita una vida');
g = start(); g.next = 99; g.items = [pkt(false)]; step(g, 0.1); eq([g.lives, g.score], [3, 5], 'lo legítimo suma');
g = start(); g.items = [pkt(true)]; const b = g.items[0]; block(g, b); block(g, b); eq(g.score, 10, 'bloquear dos veces no puntúa doble');
g = start(); g.items = [pkt(false)]; block(g, g.items[0]); eq(g.score, 0, 'la puntuación no baja de cero');
g = start(); g.next = 99; g.items = [pkt(true), pkt(true), pkt(true), pkt(true)]; step(g, 0.1); eq([g.lives, g.on], [0, false], 'sin vidas, fin');
console.log('firewall ok');
