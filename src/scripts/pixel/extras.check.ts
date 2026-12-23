// Comprobación: node src/scripts/pixel/extras.check.ts
import { FLOOR, start, step, type Raid } from './raid.ts';
import { partyOn } from './dates.ts';
import { deal, MAILS, ROUND } from '../mails.ts';
const ok = (v: unknown, msg: string) => { if (!v) throw new Error(msg); };
const rng = (s: number) => () => ((s = Math.imul(s ^ (s >>> 15), 2246822519) + 0x9e3779b9 | 0) >>> 0) / 4294967296;
// Jefe: quien esquiva puede ganar, en pantalla ancha y en móvil; quien no se mueve, pierde
const dodge = (g: Raid) => { // prueba destinos y se queda con el que no cruza ninguna bomba por el camino
  let best = g.x, cost = 1e9;
  for (let x = 8; x <= g.W - 8; x += 6) {
    let c = Math.abs(x - g.bx) * .05 + Math.abs(x - g.x) * .02;
    for (const b of g.bombs) if (b.kind === 'lock') for (let s = 0; s < 1.2; s += .06) { const y = b.y + b.vy * s, me = g.x + Math.max(-135 * s, Math.min(135 * s, x - g.x)); if (y > FLOOR - 18 && y < FLOOR + 6 && Math.abs(b.x + b.vx * s - me) < 11) { c += 40 / (s + .3); break; } }
    if (c < cost) { cost = c; best = x; }
  }
  return best;
};
for (const W of [184, 312]) {
  let wins = 0, secs = 0; for (let seed = 1; seed <= 30; seed++) { const g = start(W), R = rng(seed); while (g.on && g.t < 180) step(g, 1 / 30, dodge(g), R); if (g.won) wins++; secs += g.t; }
  console.log(`jefe ${W}px: gana ${wins}/30, media ${Math.round(secs / 30)} s`); ok(wins >= 24, 'el jefe es demasiado difícil'); ok(secs / 30 < 90, 'la pelea se hace larga');
}
let lost = 0; for (let s = 1; s <= 10; s++) { const g = start(312), R = rng(s); while (g.on && g.t < 180) step(g, 1 / 30, g.x, R); if (!g.won) lost++; } ok(lost >= 8, 'quieto no se puede ganar');
// Correos: mismos en los dos idiomas, todos con explicación y dominio reservado
ok(MAILS.es.length === MAILS.en.length && MAILS.es.every((m, i) => m.scam === MAILS.en[i].scam), 'es y en no coinciden');
for (const m of [...MAILS.es, ...MAILS.en]) ok(m.why && /\.example$/.test(m.addr) && (!m.link || /\.example(\/|$)/.test(m.link)), `correo mal: ${m.subject}`);
for (let s = 1; s < 20; s++) { const d = deal(MAILS.es, rng(s)); ok(d.length === ROUND && new Set(d).size === ROUND && d.filter(m => m.scam).length === ROUND / 2, 'reparto'); }
// Fechas
for (const [d, p] of [['2026-12-07', ''], ['2026-12-08', 'xmas'], ['2026-12-31', 'newyear'], ['2027-01-01', 'newyear'], ['2027-01-06', 'xmas'], ['2027-01-07', ''], ['2026-10-31', 'halloween'], ['2026-11-02', '']]) ok(partyOn(new Date(d + 'T12:00')) === p, `fecha ${d}`);
console.log('extras ok');
