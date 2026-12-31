// QRiatura: el mismo generador de la app (lib/core/creature.dart), traducido. El texto decide el cuerpo; el veredicto, el carácter.
import { rng, wave, type P, type Scene } from './kit';
type Temper = 'safe' | 'none' | 'warn' | 'bad';
const N = 24, INK = '#17122b', LIME = '#c4f53b', AMBER = '#ffb71c', RED = '#ff4d68', en = document.documentElement.lang === 'en';
const S = (s: string) => s.split(' ').map(r => r.split('/'));
const BODIES = [[8, 10, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 10, 8], [5, 7, 9, 10, 10, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11, 11], [6, 8, 9, 9, 9, 9, 9, 10, 10, 11, 11, 11, 11, 11, 11, 10, 8], [9, 11, 11, 11, 11, 11, 11, 11, 11, 11, 10, 9, 9, 9, 9, 9, 8], [10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10]];
const TAME = S('...##......./...###....../...####..... ..###......./..#o##....../..#oo#...... .....oo...../.....oo...../......#..... ........ooo./.........oo./...........# ............/.......#..#./......######');
const HEADS: Record<Temper, string[][]> = { safe: TAME, none: TAME, warn: S('.....oo...../.....oo...../......#..... ............/..#..#..#..#/..#..#..#..# ..o........./..oo......../...o##......'), bad: S('..o........./..oo......../...ooo...... ..#...#...##/..##..##..##/..###.###### ...o....o.../...oo...oo../...ooo..ooo.') };
const FEET = S('....####..../...#####.... ..##..##..##/..##..##..## .....###..../....####....');
const MOUTHS: Record<Temper, string[][]> = {
  safe: S('...#......#.../....######.... ...########.../....#tttt#..../.....####..... ...#......#.../....######..../......tt...... .....#..#...../......##...... ....######..../....#w##w#..../.....####.....'),
  none: S('............../.....####..... ......##....../......##...... .....#..#...../......##......'),
  warn: S('....##..##..../...#..##..#... ............../...########.../.....w..w..... ..........#.../...#######....'),
  bad: S('.############./.#ww#ww#ww#w#./.##w##w##w###./..##########.. ##############/#www######www#/##w###ww###w##/.############. .############./.#w#w#ww#w#w#./.#w#w#ww#w#w#./.############.'),
};
const PALS: Record<Temper, string[]> = { safe: ['#14b88a#0e9c75#ffe14d', '#3d7bff#2b63db#ff9ad5', '#ffffff#d9e3f0#ff8a3d', '#ff8fcb#ee6fb4#ffffff'], none: ['#ffc53d#f0a91a#ffffff', '#6fe0ff#45c3e8#ffe14d', '#ff9ad5#f07abf#ffffff'], warn: ['#ff6a2b#e04f12#fff1cc', '#9b5cff#7f3fe6#fff1cc', '#2f8f83#23766b#fff1cc'], bad: ['#5a1a78#451160#fff1cc', '#2e2a5c#221e47#fff1cc', '#8e0f2f#730a24#fff1cc'] };

export class Creature {
  cells: string[] = Array(N * N).fill('.'); col: Record<string, string>; private seen = new Map<string, HTMLCanvasElement>();
  constructor(public text: string, public temper: Temper) {
    let st = 2166136261; for (let i = 0; i < text.length; i++) st = Math.imul(st ^ text.charCodeAt(i), 16777619) >>> 0;
    const next = (max: number) => { st = (Math.imul(st, 1664525) + 1013904223) >>> 0; return (st >>> 16) % max; }, pick = <T,>(l: T[]) => l[next(l.length)], c = this.cells;
    const at = (x: number, y: number) => x < 0 || y < 0 || x >= N || y >= N ? '.' : c[y * N + x], set = (x: number, y: number, v: string) => { if (x >= 0 && y >= 0 && x < N && y < N) c[y * N + x] = v; }, both = (x: number, y: number, v: string) => { set(x, y, v); set(N - 1 - x, y, v); };
    const stamp = (rows: string[], top: number) => rows.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== '.') both(x, top + y, ch === '#' ? 'b' : 'a'); }));
    const [, b, s, a] = pick(PALS[temper]).split('#').map(v => '#' + v); this.col = { k: INK, b, s, a, w: '#ffffff', e: '#ffe14d', t: '#ff6b8b' };
    pick(BODIES).forEach((w, i) => { for (let x = 12 - w; x < 12; x++) both(x, 4 + i, 'b'); }); stamp(pick(HEADS[temper]), 1); stamp(pick(FEET), 21);
    for (let y = 5; y < 21; y++) for (let x = 1; x < 12; x++) if (at(x, y) === 'b' && next(100) < 22) both(x, y, 's');
    const solid = c.map(v => v !== '.'), is = (x: number, y: number) => x >= 0 && y >= 0 && x < N && y < N && solid[y * N + x];
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (!is(x, y) && (is(x - 1, y) || is(x + 1, y) || is(x, y - 1) || is(x, y + 1))) set(x, y, 'k');
    pick(MOUTHS[temper]).forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== '.') set(5 + x, 15 + y, ch === '#' ? 'k' : ch); }));
  }
  /** Color de cada celda con los ojos puestos: miran hacia (lx, ly) o están cerrados. */
  grid(lx = 0, ly = 0, shut = false) {
    const g = this.cells.slice(), bad = this.temper === 'bad';
    [4, 13].forEach((left, side) => { for (let y = 0; y < 7; y++) for (let x = 0; x < 7; x++) {
      const ring = x === 0 || y === 0 || x === 6 || y === 6, px = x - 3 - lx, py = y - 3 - ly, inner = side ? 6 - x : x, lid = shut ? 5 : bad ? (inner + 1) >> 1 : this.temper === 'warn' && side ? 3 : 0;
      let v = ring ? 'k' : Math.abs(px) <= 1 && Math.abs(py) <= 1 ? (px === -1 && py === -1 && !bad ? 'w' : 'k') : bad ? 'e' : 'w';
      if (!ring && y < lid) v = 's'; if (!ring && y === lid && lid) v = 'k'; g[(7 + y) * N + left + x] = v;
    } });
    return g;
  }
  img(lx = 0, ly = 0, shut = false) {
    const key = `${lx},${ly},${shut}`; let cv = this.seen.get(key); if (cv) return cv;
    cv = document.createElement('canvas'); cv.width = cv.height = N; const c = cv.getContext('2d')!; this.grid(lx, ly, shut).forEach((v, i) => { if (v !== '.') { c.fillStyle = this.col[v]; c.fillRect(i % N, i / N | 0, 1, 1); } }); this.seen.set(key, cv); return cv;
  }
}
const SAY: Record<Temper, [string, string]> = en ? { safe: ['LOOKS TAME', LIME], none: ['JUST TEXT', '#b79cff'], warn: ['SHIFTY...', AMBER], bad: ['IT BITES!', RED] } : { safe: ['PARECE MANSA', LIME], none: ['SOLO TEXTO', '#b79cff'], warn: ['ES RARA...', AMBER], bad: ['¡MUERDE!', RED] };
const TEXTS: Record<Temper, string[]> = en
  ? { safe: ['MUSEUM.EXAMPLE', 'CAFE-MENU.EXAMPLE', 'CITY-BUS.EXAMPLE', 'LIBRARY.EXAMPLE', 'CONCERT.EXAMPLE'], none: ['TABLE 12', 'WIFI: THE BAR', 'CALL ME', 'HELLO!'], warn: ['SHORT.EXAMPLE/X7', '192.0.2.44/PAY', 'APP.EXAMPLE/A.APK'], bad: ['PARCEL-FEE.EXAMPLE', 'YOUR-BANK.EXAMPLE', 'FINE-PAY.EXAMPLE'] }
  : { safe: ['MUSEO.EXAMPLE', 'CARTA-BAR.EXAMPLE', 'AUTOBUS.EXAMPLE', 'BIBLIOTECA.EXAMPLE', 'CONCIERTO.EXAMPLE'], none: ['MESA 12', 'WIFI: BAR LA PLAZA', 'LLAMAME', '¡HOLA!'], warn: ['CORTO.EXAMPLE/X7', '192.0.2.44/PAGO', 'APP.EXAMPLE/A.APK'], bad: ['PAQUETE-ADUANA.EXAMPLE', 'TU-BANCO.EXAMPLE', 'MULTA-PAGO.EXAMPLE'] };

/** Todas juntas: miran al ratón, hacen la ola y el escáner va descubriendo cómo es cada una. */
export function horde(el: HTMLElement): Scene {
  const big = el.clientWidth > 700, u = big ? 4 : 2, h = big ? 112 : 138, w = el.clientWidth / u - .01, gap = 17, rows = Math.ceil((h - 14) / gap), z = big ? 1 : 2;
  const R = rng(8), herd: { c: Creature; x: number; y: number; row: number; q: number; hop: number }[] = [];
  for (let row = 0; row < rows; row++) for (let i = -1; i * 26 < w + 13; i++) { const v = R(), temper: Temper = v < .5 ? 'safe' : v < .66 ? 'none' : v < .82 ? 'warn' : 'bad', l = TEXTS[temper]; herd.push({ c: new Creature(l[Math.floor(R() * l.length)] + '/' + herd.length, temper), x: i * 26 + (row % 2) * 13 + Math.round(R() * 4 - 2), y: 6 + row * gap, row, q: R() * 9, hop: 0 }); }
  const good = (a: typeof herd[0]) => a.x > 4 && a.x < w - 30 && a.y > (big ? 20 : 30) && a.y < h - 26;
  let aim = herd.filter(good)[Math.floor(w / 26 * .4)] ?? herd[0], fx = aim.x, fy = aim.y, since = 9, next = 0;
  const target = (a: typeof herd[0]) => { if (a !== aim) { aim = a; since = 0; } };
  const under = (x: number, y: number) => [...herd].reverse().find(a => x >= a.x + 1 && x < a.x + 23 && y >= a.y + 2 && y < a.y + 24);
  return {
    w, h, ox: () => 0,
    down(x, y) { const a = under(x, y); if (a) { target(a); a.hop = 1; next = 5; } },
    draw(p, { t, dt, W, mx, my }) {
      const inside = mx >= 0 && mx < W && my >= 0 && my < h, over = inside && matchMedia('(hover: hover)').matches ? under(mx, my) : undefined;
      next -= dt; since += dt; if (over) { target(over); next = 2; } else if (next < 0 && dt < 5) { const l = herd.filter(good); target(l[Math.floor(Math.random() * l.length)]); next = 3.2; }
      const e = Math.min(1, dt * 9); fx += (aim.x - fx) * e; fy += (aim.y - fy) * e; if (since > .7 && since - dt <= .7) aim.hop = 1;
      const [gx, gy] = inside ? [mx, my] : [aim.x + 12, aim.y + 11], ola = (t * 90) % (W * 2.6) - 40;
      p.r(0, 0, W, h, '#7a4dff'); p.dots(0, 0, W, h, '#8a62ff', 8);
      for (let row = 0; row < rows; row++) {
        for (const a of herd) {
          if (a.row !== row) continue; a.hop = Math.max(0, a.hop - dt * 1.6);
          const dx = gx - a.x - 12, dy = gy - a.y - 10, far = Math.hypot(dx, dy) > 9, lift = Math.max(0, 1 - Math.abs(a.x - ola) / 26) * 7 + Math.sin(a.hop * Math.PI) * 9 + wave(t * 1.6 + a.q);
          p.img(a.c.img(far ? Math.sign(Math.round(dx / 14)) : 0, far ? Math.sign(Math.round(dy / 14)) : 0, (t + a.q) % 5 < .13), a.x, a.y - lift);
        }
        if (row < rows - 1) p.r(0, 0, W, h, '#7a4dff2b'); // las filas de atrás se van perdiendo en el color del fondo
      }
      const ready = since > .7, [say, col] = SAY[aim.c.temper], c = ready ? col : '#fff', x = Math.round(fx) - 3, y = Math.round(fy) - 4, S1 = 30;
      p.img(aim.c.img(0, 0, false), aim.x, aim.y - Math.sin(aim.hop * Math.PI) * 9);
      for (const [ox, oy, cc] of [[1, 1, INK], [0, 0, c]] as const) for (const sx of [0, 1]) for (const sy of [0, 1]) { p.r(x + ox + sx * (S1 - 8), y + oy + sy * (S1 - 2), 8, 2, cc); p.r(x + ox + sx * (S1 - 2), y + oy + sy * (S1 - 8), 2, 8, cc); }
      if (!ready) p.r(x + 3, y + 3 + (since / .7 * 24), S1 - 6, 1, RED);
      const url = aim.c.text.split('/').slice(0, -1).join('/'), line = ready ? say : (en ? 'READING' : 'LEYENDO') + '.'.repeat(1 + wave(t * 6, 3)), tw = Math.max(url.length, say.length) * 4 * z + 7, th = 13 * z + 5, tx = Math.max(2, Math.min(W - tw - 2, x + S1 / 2 - tw / 2)), ty = y - th - 3 < 1 ? y + S1 + 3 : y - th - 3;
      p.r(tx + 1, ty + 1, tw, th, '#00000055'); p.r(tx, ty, tw, th, INK); p.r(tx, ty, 2, th, c); p.t(url, tx + 5, ty + 3, '#fff', z); p.t(line, tx + 5, ty + 3 + 7 * z, c, z);
    },
  };
}

/** Tu texto, convertido en criatura: el código se deshace celda a celda y sale mansa, rara o con colmillos. */
export function reveal(el: HTMLElement): Scene {
  const big = el.clientWidth > 700, u = big ? 4 : 2, w = el.clientWidth / u - .01, k = Math.max(1, Math.floor((w / 3 - 6) / N)), h = N * k + (big ? 22 : 26), tempers: Temper[] = ['safe', 'warn', 'bad'];
  let text = el.dataset.text ?? '', born = -9, now = 0, trio: Creature[] = [], qr: boolean[][] = [];
  const make = () => {
    trio = tempers.map(m => new Creature(text, m)); let s = 7; for (const c of text) s = Math.imul(s ^ c.charCodeAt(0), 16777619) >>> 0; const R = rng(s);
    qr = Array.from({ length: N }, () => Array.from({ length: N }, () => R() > .5)); for (const [x, y] of [[1, 1], [16, 1], [1, 16]]) for (let j = -1; j < 8; j++) for (let i = -1; i < 8; i++) if (qr[y + j]?.[x + i] !== undefined) { const d = Math.max(Math.abs(i - 3), Math.abs(j - 3)); qr[y + j][x + i] = d === 3 || d < 2; }
  };
  make();
  return {
    w, h, ox: () => 0,
    on(type, d) { if (type === 'qr' && d.text !== text) { text = d.text; make(); born = now; } },
    draw(p, { t, W, mx, my }) {
      now = t; const pw = W / 3, out = Math.min(1, Math.max(0, (t - born - .35) / .7));
      trio.forEach((c, i) => {
        const x0 = Math.round(i * pw), x1 = Math.round((i + 1) * pw), left = Math.round((x0 + x1 - N * k) / 2), top = 5, [say, bg] = SAY[c.temper], cx = left + N * k / 2, cy = top + 10 * k;
        p.r(x0, 0, x1 - x0, h, out > .5 || out === 1 ? bg : '#b79cff'); p.dots(x0, 0, x1 - x0, h, '#ffffff33', 8);
        const near = my >= -40 && my < h + 40, g = c.grid(near ? Math.sign(Math.round((mx - cx) / 20)) : 0, near ? Math.sign(Math.round((my - cy) / 20)) : 0, (t + i * 1.7) % 4 < .13), up = wave(t * 1.6 + i * .5);
        for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const v = g[y * N + x]; if ((x * 73 + y * 151 + x * y * 31) % 97 / 97 >= out) { if (qr[y][x]) p.r(left + x * k, top + y * k, k, k, INK); } else if (v !== '.') p.r(left + x * k, top + y * k - (y < 21 ? up : 0), k, k + (y === 20 ? up : 0), c.col[v]); }
        p.r(x0, h - 13, x1 - x0, 13, INK); p.tc(out < 1 ? '...' : say, (x0 + x1) / 2, h - 9, bg);
      });
    },
  };
}
