// @ts-nocheck: script de Node, fuera del build
// Comprobación: node src/scripts/ctf.check.ts. Recorre las pistas reales, así que falla si alguna se rompe.
import { readFileSync } from 'node:fs';
import { level, solve } from './ctf.ts';
import { caesar, LEVELS, LOG } from './levels.ts';
const read = (f: string) => readFileSync(f, 'utf8'), frag = (s: string, n: number) => { const m = new RegExp(`${n}/4: ([A-Z]+)`).exec(s); if (!m) throw new Error(`falta el fragmento ${n}`); return m[1]; };
const rot = (s: string) => s.replace(/[a-z]/gi, c => String.fromCharCode((c <= 'Z' ? 90 : 122) >= c.charCodeAt(0) + 13 ? c.charCodeAt(0) + 13 : c.charCodeAt(0) - 13));
const path = /Disallow: (\S+)/.exec(read('public/robots.txt'))![1];
const key = [frag(read('src/layouts/Layout.astro'), 1), frag(atob(read('public' + path).split('\n')[0].trim()), 2), frag(rot(/sentzragb[^\\'\n]+/.exec(read('src/components/InteractiveShell.astro'))![0]), 3), frag(read('vercel.json'), 4)].join(' ');
for (const l of ['es', 'en'] as const) if (!(await solve(key, l))?.includes('Pablo')) throw new Error('la clave no abre el mensaje');
if (!(await solve(`FLAG{${key.replaceAll(' ', '_')}}`, 'es')) || await solve('no_hay_sistema', 'es')) throw new Error('acepta una clave mala o rechaza el formato flag{}');
// Niveles 1 a 4: cada respuesta sale de su propia pista
const must = async (g: string, n: number) => { if (await level(g) !== n) throw new Error(`nivel ${n}: la pista no lleva a la respuesta`); };
for (const l of ['es', 'en'] as const) { await must(atob(/\S+==/.exec(LEVELS[l][0][1])![0]), 1); const c = /\S+\{\S+\}/.exec(LEVELS[l][1][1])![0]; await must([...Array(25)].map((_, i) => caesar(i + 1, c)).find(x => x.startsWith('FLAG{'))!, 2); }
const tries: Record<string, number> = {}; let ip = ''; for (const r of LOG.split('\n')) { const [, a, , , ...x] = r.split(/\s+/); if (r.includes(' 401')) tries[a] = (tries[a] ?? 0) + 1; else if (x.at(-1) === '200' && tries[a] > 2) ip ||= a; } await must(ip, 3);
if (!/Disallow: \/admin/.test(read('public/robots.txt'))) throw new Error('falta /admin en robots.txt'); await must(/nivel 4\/5: (\w+)/.exec(read('src/lib/trap.astro'))![1], 4);
if (await level('no') || await level('')) throw new Error('acepta una respuesta mala');
for (const l of ['es', 'en'] as const) if (/@/.test(await solve('no hay sistema seguro', l) ?? '@')) throw new Error('el mensaje final no debe llevar ningún correo');
console.log('ctf ok');
