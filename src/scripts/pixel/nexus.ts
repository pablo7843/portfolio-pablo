// Star Wars Nexus: los personajes y las naves de la app, sacados de su propio código (Chibi.kt, Portraits.kt, Sprites.kt) a dos hojas de sprites.
import { C, rng, wave, type P, type Scene } from './kit';
const load = async (src: string) => { const i = new Image(); i.src = `/proyectos/${src}.webp`; await i.decode(); return i; };
const [cast, ships] = await Promise.all([load('nexus-personajes'), load('nexus-naves')]);
const NAMES = 'Luke Skywalker|C-3PO|R2-D2|Darth Vader|Leia Organa|Owen Lars|Beru Whitesun lars|R5-D4|Biggs Darklighter|Obi-Wan Kenobi|Anakin Skywalker|Wilhuff Tarkin|Chewbacca|Han Solo|Greedo|Jabba Desilijic Tiure||Wedge Antilles|Jek Tono Porkins|Yoda|Palpatine|Boba Fett|IG-88|Bossk|Lando Calrissian|Lobot|Ackbar|Mon Mothma|Arvel Crynyd|Wicket Systri Warrick|Nien Nunb|Qui-Gon Jinn|Nute Gunray|Finis Valorum|Padmé Amidala|Jar Jar Binks|Roos Tarpals|Rugor Nass|Ric Olié|Watto|Sebulba|Quarsh Panaka|Shmi Skywalker|Darth Maul|Bib Fortuna|Ayla Secura|Ratts Tyerel|Dud Bolt|Gasgano|Ben Quadinaros|Mace Windu|Ki-Adi-Mundi|Kit Fisto|Eeth Koth|Adi Gallia|Saesee Tiin|Yarael Poof|Plo Koon|Mas Amedda|Gregar Typho|Cordé|Cliegg Lars|Poggle the Lesser|Luminara Unduli|Barriss Offee|Dormé|Dooku|Bail Prestor Organa|Jango Fett|Zam Wesell|Dexter Jettster|Lama Su|Taun We|Jocasta Nu|R4-P17|Wat Tambor|San Hill|Shaak Ti|Grievous|Tarfful|Raymus Antilles|Sly Moore|Tion Medon|Finn|Rey|Poe Dameron|BB8|Captain Phasma'.split('|');
const en = document.documentElement.lang === 'en', FW = 41, FH = 32, GOLD = '#ffd23f';
const SHIP = { xwing: [0, 0, 22, 26], tie: [23, 0, 22, 19], falcon: [46, 0, 24, 23], destroyer: [71, 0, 26, 24] };

const tint = document.createElement('canvas'); tint.width = FW; tint.height = FH; const tc = tint.getContext('2d')!;
/** Personaje con los pies en (x, y). Mira a la derecha; con flip, a la izquierda. */
function who(p: P, id: number, x: number, y: number, o: { k?: number; frame?: number; flip?: boolean; white?: boolean; rot?: number } = {}) {
  const k = o.k ?? 1, n = (id - 1) * 2 + (o.frame ?? 0), sx = n % 16 * FW, sy = (n / 16 | 0) * FH, c = p.c; let src: CanvasImageSource = cast, a = sx, b = sy;
  if (o.white) { tc.globalCompositeOperation = 'copy'; tc.drawImage(cast, sx, sy, FW, FH, 0, 0, FW, FH); tc.globalCompositeOperation = 'source-atop'; tc.fillStyle = '#fff'; tc.fillRect(0, 0, FW, FH); src = tint; a = b = 0; }
  c.save(); c.imageSmoothingEnabled = false; c.translate(Math.round(x), Math.round(y)); if (o.flip) c.scale(-1, 1); if (o.rot) c.rotate(o.rot); c.drawImage(src, a, b, FW, FH, -22 * k, -FH * k, FW * k, FH * k); c.restore();
}
function ship(p: P, name: keyof typeof SHIP, x: number, y: number, flip = false, k = 1) { const [a, b, w, h] = SHIP[name], c = p.c; c.save(); c.imageSmoothingEnabled = false; c.translate(Math.round(x), Math.round(y)); if (flip) c.scale(-1, 1); c.drawImage(ships, a, b, w, h, Math.round(-w * k / 2), Math.round(-h * k / 2), w * k, h * k); c.restore(); }
function moon(p: P, x: number, y: number, t: number) { const n = Math.floor(t * 2) % 22; p.c.drawImage(ships, n % 11 * 44, 27 + (n / 11 | 0) * 44, 44, 44, Math.round(x), Math.round(y), 44, 44); }
const R0 = rng(4), STARS = Array.from({ length: 150 }, () => [R0(), R0(), R0()]);
function space(p: P, W: number, h: number, t: number) { p.r(0, 0, W, h, '#070b18'); STARS.forEach(([x, y, z], i) => { if ((t * 2 + i * 3) % 23 > 1) p.r((x * W - t * z * 5 + W * 99) % W, y * h, 1, 1, z > .8 ? '#ffe9a0' : z > .4 ? '#a9b4c8' : '#46506a'); }); }
function boom(p: P, x: number, y: number, q: number) { for (let i = 0; i < 16; i++) { const a = i * 2.4, d = q * (7 + i % 4 * 5), s = q < .5 ? 3 : 2; p.r(x + Math.cos(a) * d, y + Math.sin(a) * d, s, s, q < .25 ? '#fff' : [GOLD, '#ff7a1a', C.r][i % 3]); } }

type Kind = 'slash' | 'force' | 'lightning' | 'shot' | 'burst';
interface Fighter { id: number; name: string; col: string; hit: Kind; power: Kind }
const F = (id: number, name: string, col: string, hit: Kind, power: Kind): Fighter => ({ id, name, col, hit, power }), BLUE = '#2f9bff', RED = '#ff2a3a', GREEN = '#45e05a', MAUVE = '#b05cff';
const BOUTS = [[F(1, 'LUKE', GREEN, 'slash', 'force'), F(4, 'VADER', RED, 'slash', 'force')], [F(20, 'YODA', GREEN, 'slash', 'force'), F(21, 'PALPATINE', MAUVE, 'lightning', 'lightning')], [F(14, 'HAN SOLO', BLUE, 'shot', 'burst'), F(22, 'BOBA FETT', RED, 'shot', 'burst')], [F(10, 'OBI-WAN', BLUE, 'slash', 'force'), F(44, 'MAUL', RED, 'slash', 'force')], [F(85, 'REY', BLUE, 'slash', 'force'), F(88, 'PHASMA', RED, 'shot', 'burst')], [F(51, 'MACE WINDU', MAUVE, 'slash', 'force'), F(67, 'DOOKU', RED, 'slash', 'lightning')]];
const FANS = [5, 13, 2, 3, 11, 53, 32, 30, 36, 15, 24, 79, 55, 46, 25, 69, 58, 84, 87, 86, 78, 23, 27, 8];

/** Duelo por turnos, como el de la app: el que golpea se lanza, el otro encaja, se cubre o salta. Al pulsar un lado, ataca ese luchador. */
export function duel(el: HTMLElement): Scene {
  const big = el.clientWidth > 700, u = big ? 4 : 2, h = big ? 112 : 132, w = el.clientWidth / u - .01, G = h - 24, HIT = .55, LAST = 1.15;
  interface Beat { by: 0 | 1; kind: Kind; power: boolean; end: 'hit' | 'block' | 'dodge'; dmg: number; crit: boolean }
  let n = 0, hp = [100, 100], shown = [100, 100], beat: Beat | null = null, q = 0, wait = 1, turn: 0 | 1 = 0, won: 0 | 1 | null = null, after = 0, landed = false, order: 0 | 1 | null = null, cheer = 0;
  const start = (by: 0 | 1, power: boolean) => { const f = BOUTS[n][by], v = Math.random(), end = v < .68 || power ? 'hit' : v < .86 ? 'block' : 'dodge', crit = end === 'hit' && Math.random() < .18; beat = { by, power, kind: power ? f.power : f.hit, end, crit, dmg: end === 'dodge' ? 0 : Math.round((power ? 24 : 13) * (end === 'block' ? .35 : crit ? 1.6 : 1) + Math.random() * 6) }; q = 0; landed = false; };
  const step = (dt: number) => {
    cheer = Math.max(0, cheer - dt); shown = shown.map((v, i) => v + (hp[i] - v) * Math.min(1, dt * 6));
    if (won !== null) { after += dt; if (after > 3.2) { n = (n + 1) % BOUTS.length; hp = [100, 100]; shown = [0, 0]; won = null; after = 0; wait = 1.1; turn = Math.random() < .5 ? 0 : 1; } return; }
    if (beat) { q += dt / LAST; if (q >= HIT && !landed) { landed = true; const o = 1 - beat.by; hp[o] = Math.max(0, hp[o] - beat.dmg); if (beat.end === 'hit') cheer = .7; } if (q >= 1) { const o = 1 - beat.by; if (!hp[o]) { won = beat.by; cheer = 3; } beat = null; wait = .3; } return; }
    if ((wait -= dt) < 0 || order !== null) { const by = order ?? turn; start(by, order !== null || Math.random() < .3); turn = by ? 0 : 1; order = null; }
  };
  return {
    w, h, ox: () => 0,
    down(x) { order = x < w / 2 ? 0 : 1; },
    draw(p, { t, dt, W }) {
      if (dt > 5) { beat = { by: 0, kind: 'force', power: true, end: 'hit', dmg: 24, crit: false }; q = .44; } else step(dt);
      const pair = BOUTS[n], b = beat as Beat | null, tick = Math.floor(t * 10), mid = W / 2, time = Math.floor(q * 24) / 24, push = time < HIT ? time / HIT : (1 - time) / (1 - HIT), shake = b && landed && b.end === 'hit' && q < HIT + .16 ? (tick % 2 ? 1 : -1) * (b.power ? 2 : 1) : 0;
      space(p, W, h, t); p.c.save(); p.c.translate(shake, 0); moon(p, mid - 22, big ? 14 : 34, t);
      const fx = (t * 26) % (W + 200) - 60; ship(p, 'xwing', fx, 30 + Math.sin(t) * 4); ship(p, 'tie', fx + 62, 32 + Math.sin(t * 1.3 + 1) * 5); if (t % 1.4 < .5) p.r(fx + 14 + (t % 1.4) * 70, 29 + Math.sin(t) * 4, 6, 1, C.r);
      // Público: el resto del reparto, que salta con cada golpe
      let i = 0; for (let x = 10; x < W; x += 21) { let id = FANS[(i + n * 5) % FANS.length]; if (pair.some(f => f.id === id)) id = 17; who(p, id, x, G + 1 - (cheer > 0 ? Math.max(0, Math.sin(t * 11 + i * 1.9)) * 5 : 0), { frame: wave(t * 1.6 + i * .4), flip: x > mid }); i++; } p.r(-4, 0, W + 8, G + 1, '#070b18a6');
      p.r(-4, G, W + 8, h - G, '#101828'); p.r(-4, G, W + 8, 1, '#4a5a86'); for (let y = G + 3, a = 2; y < h; y += 3, a++) { p.c.globalAlpha = Math.min(1, .2 + a * .09); p.r(-4, y, mid + 4, 1, pair[0].col); p.r(mid, y, mid + 4, 1, pair[1].col); } p.c.globalAlpha = 1;
      const home = [W * (big ? .27 : .25), W * (big ? .73 : .75)], reach = home[1] - home[0], foot = G + 13;
      ([0, 1] as const).forEach(s => {
        const to = s ? -1 : 1; let x = 0, y = 0, flip = !!s, rot = 0, white = false;
        if (won === (s ? 0 : 1)) { rot = -Math.PI / 2; x = -.06; y = -6; } else if (won === s) y = Math.abs(Math.sin(after * 6)) * -9;
        else if (b && b.by === s) {
          if (b.kind === 'slash') { x = .56 * push; y = -13 * Math.sin(push * Math.PI); if (time > HIT - .12 && time < HIT + .2) flip = !flip; } else if (b.kind === 'force' || b.kind === 'lightning') x = .05 * push; else if (time < HIT && Math.floor(time * 24) % 3 === 1) x = -.02;
        } else if (b) {
          if (b.end === 'dodge') { y = -34 * push; x = -.06 * push; } else if (time >= HIT) { x = (b.end === 'block' ? -.03 : b.kind === 'force' ? -.2 : -.08) * push + (b.end === 'hit' ? (Math.floor(time * 24) % 2 ? .012 : -.012) : 0); white = b.end === 'hit' && time < HIT + .12; }
        }
        p.dots(home[s] + x * reach * to - 20, foot - 1, 40, 3, '#05070d'); who(p, pair[s].id, home[s] + x * reach * to, foot + y, { k: 2, frame: wave(t * 1.7 + s * .5), flip, rot, white });
      });
      if (b) effects(p, b, time, tick, pair[b.by].col, home, reach, foot - 26);
      p.c.restore();
      const z = 2, bar = Math.min(110, mid - 12); pair.forEach((f, s) => { const x = s ? W - 6 - bar : 6, y = 6; p.t(f.name, s ? W - 6 - f.name.length * 4 * z + z : x, y, '#fff', z); p.box(x, y + 13, bar, 7, '#1b2236', '#2b3245'); const v = Math.round((bar - 4) * shown[s] / 100); p.r(s ? x + bar - 2 - v : x + 2, y + 15, v, 3, shown[s] > 50 ? GREEN : shown[s] > 22 ? GOLD : RED); });
      if (big && won === null) p.tc('VS', mid, 8, GOLD, 2);
      if (b && time >= HIT) { const tx = home[1 - b.by], s = b.end === 'dodge' ? (en ? 'MISS' : 'FALLA') : `-${b.dmg}`, y = foot - 66 - (time - HIT) * 26; p.tc(s, tx + 1, y + 1, C.k, 3); p.tc(s, tx, y, b.crit ? GOLD : '#fff', 3); if (b.crit || b.end === 'block') p.tc(b.crit ? (en ? 'CRITICAL' : 'CRITICO') : (en ? 'BLOCKED' : 'BLOQUEADO'), tx, y + 18, b.crit ? GOLD : '#8debff'); }
      if (won !== null && after > .35) { const s = en ? `${pair[won].name} WINS` : `GANA ${pair[won].name}`, k = big ? 3 : 2, tw = s.length * 4 * k + 10; p.r(mid - tw / 2, h / 2 - 16, tw, 5 * k + 10, '#05070dd9'); p.frame(mid - tw / 2, h / 2 - 16, tw, 5 * k + 10, GOLD); p.tc(s, mid, h / 2 - 11, GOLD, k); }
    },
  };
}
function effects(p: P, b: { by: 0 | 1; kind: Kind; power: boolean; end: string }, q: number, tick: number, col: string, home: number[], reach: number, y: number) {
  const to = b.by ? -1 : 1, from = home[b.by] + to * 40, end = home[1 - b.by] - to * 10, go = q / .55, X = (v: number) => from + (end - from) * v;
  const bolt = (v: number, yy: number) => { if (v < 0 || v > 1) return; p.c.globalAlpha = .4; p.r(X(v) - 10, yy - 2, 20, 6, col); p.c.globalAlpha = 1; p.r(X(v) - 8, yy, 16, 2, '#fff'); };
  if (b.kind === 'shot') bolt(go, y); if (b.kind === 'burst') for (let i = 0; i < 3; i++) bolt(go * 1.3 - i * .15, y - 8 + i * 8);
  if (b.kind === 'force') for (let i = 0; i < 4; i++) { const v = go - i * .14; if (v < 0 || v > 1) continue; const r = 8 + Math.floor(12 * v); for (let d = -r; d <= r; d++) p.r(X(v) - Math.floor((r - r * Math.cos(d / r * Math.PI / 2)) / 2) * 2 * to, y + d * 2, 3, 2, d % 3 ? col : '#fff'); }
  if (b.kind === 'lightning' && q > .1 && q < .8) for (let i = 0; i < (b.power ? 3 : 1); i++) { const R = rng(tick * 7 + i + 1); R(); let v = y - 6 + R() * 12; for (let x = from; (end - x) * to > 0; x += 5 * to) { const nx = Math.max(y - 26, Math.min(y + 18, v + R() * 14 - 7)); p.line(x, v, x + 5 * to, nx, '#b05cff'); p.line(x, v + 1, x + 5 * to, nx + 1, '#8debff'); p.r(x, nx, 2, 2, '#fff'); v = nx; } }
  if (b.kind === 'slash' && q >= .55 && q < .75) for (let i = -13; i <= 13; i++) { p.r(end + i * 2 * to - 2, y + i * 2, 6, 2, col); p.r(end + i * 2 * to, y + i * 2, 2, 2, '#fff'); }
  if (q >= .55) {
    const v = (q - .55) / .45, wall = home[1 - b.by] - to * 30; if (b.end === 'block') for (let i = -10; i <= 10; i++) { const a = i / 10 * Math.PI / 2.2; p.r(wall - Math.cos(a) * 12 * to, y + Math.sin(a) * 30, 3, 3, (i + tick) % 4 ? '#8debff' : '#fff'); }
    if (b.end !== 'dodge') for (let i = 0; i < 14; i++) { const a = i * .45 + .3, d = 6 + (i % 3 + 2) * 11 * v; p.c.globalAlpha = 1 - v * .8; p.r(end + Math.cos(a) * d, y + Math.sin(a) * d + 20 * v * v, v < .5 ? 4 : 2, v < .5 ? 4 : 2, i % 2 ? '#fff' : b.end === 'block' ? '#8debff' : GOLD); } p.c.globalAlpha = 1;
  }
}

/** Los 87 personajes desfilan en dos filas mientras un Ala-X, que sigue al ratón, limpia el cielo de cazas. */
export function parade(el: HTMLElement): Scene {
  const big = el.clientWidth > 700, u = big ? 4 : 2, h = big ? 122 : 136, w = el.clientWidth / u - .01, z = big ? 1 : 2, all = NAMES.map((name, i) => ({ id: i + 1, name })).filter(c => c.name);
  const rows = [{ l: all.filter((_, i) => i % 2), y: h - 21, v: 9, x: 0, gap: 35 }, { l: all.filter((_, i) => !(i % 2)), y: h - 5, v: -13, x: 0, gap: 38 }];
  let xy = [40, 34], ties = [0, 1, 2].map(i => ({ x: w * (.6 + i * .3), y: 16 + i * 13, dead: 0 })), shots: number[][] = [], cool = 0;
  return {
    w, h, ox: () => 0,
    draw(p, { t, dt, W, mx, my }) {
      const d = dt > 5 ? 0 : dt, fly = mx > 0 && mx < W && my > 0 && my < h - 50, sky = h - 56; space(p, W, h, t); moon(p, W * .72, 6, t);
      ship(p, 'destroyer', (t * 3) % (W + 80) - 40, 13, false); ship(p, 'falcon', W + 40 - (t * 34) % (W * 2 + 80), sky - 6, true);
      const goal = fly ? [mx, my] : [W * .22 + Math.sin(t * .7) * W * .12, 32 + Math.sin(t * 1.3) * 16]; xy = xy.map((v, i) => v + (goal[i] - v) * Math.min(1, d * 5));
      if ((cool -= d) < 0 && ties.some(e => !e.dead && Math.abs(e.y - xy[1]) < 11 && e.x > xy[0] && e.x < W)) { cool = .28; shots.push([xy[0] + 10, xy[1] - 11], [xy[0] + 10, xy[1] + 10]); }
      shots = shots.filter(s => (s[0] += d * 190) < W + 8); shots.forEach(s => p.r(s[0], s[1], 8, 1, C.r));
      for (const e of ties) { if (e.dead) { e.dead += d * 1.6; boom(p, e.x, e.y, Math.min(1, e.dead)); if (e.dead > 1) { e.dead = 0; e.x = W + 20 + Math.random() * W * .5; e.y = 12 + Math.random() * (sky - 22); } continue; } e.x -= d * 26; e.y += Math.sin(t * 2 + e.x * .05) * d * 9; if (e.x < -20) e.x = W + 20; const s = shots.findIndex(k => Math.abs(k[0] - e.x) < 9 && Math.abs(k[1] - e.y) < 12); if (s > -1) { shots.splice(s, 1); e.dead = .01; } ship(p, 'tie', e.x, e.y); }
      ship(p, 'xwing', xy[0], xy[1]);
      p.r(0, h - 22, W, 22, '#101828'); p.r(0, h - 22, W, 1, '#4a5a86'); for (let y = h - 19, a = 0; y < h; y += 3, a++) { p.c.globalAlpha = .25 + a * .1; p.r(0, y, W, 1, BLUE); } p.c.globalAlpha = 1;
      let tag: [string, number, number] | null = null;
      rows.forEach((r, k) => {
        const len = r.l.length * r.gap, on = mx >= 0 && mx < W && (k ? my > r.y - 26 && my < h : my > r.y - 26 && my <= rows[1].y - 24); r.x = (r.x + d * r.v * (on ? .15 : 1) + len) % len;
        r.l.forEach((c, i) => { const x = (i * r.gap + r.x) % len - 30; if (x > W + 30) return; const hit = on && Math.abs(mx - x) < r.gap / 2; who(p, c.id, x, r.y - (hit ? Math.abs(Math.sin(t * 7)) * 7 : wave(t * 4 + i * .5)), { frame: wave(t * 1.7 + i * .37), flip: r.v < 0 }); if (hit) tag = [c.name, x, r.y - 42]; });
        if (!k) p.r(0, h - 60, W, 60, '#070b1866');
      });
      if (tag) { const [s, x, y] = tag as [string, number, number], tw = s.length * 4 * z + 7, tx = Math.max(2, Math.min(W - tw - 2, x - tw / 2)); p.r(tx, y, tw, 5 * z + 6, '#05070d'); p.frame(tx, y, tw, 5 * z + 6, GOLD); p.t(s, tx + 4, y + 3, GOLD, z); }
    },
  };
}
