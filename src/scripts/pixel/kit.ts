// Pincel de píxeles: todo se dibuja con rectángulos enteros sobre un canvas de baja resolución.
import { PAL, S } from './sprites';
import { partyOn, type Party } from './dates';
export { PAL as C };

// Fuente 3×5: cada cifra es una fila en octal.
const F: Record<string, string> = {
  A: '25755', B: '65656', C: '34443', D: '65556', E: '74647', F: '74644', G: '34553', H: '55755', I: '72227', J: '11152', K: '55655', L: '44447', M: '57755', N: '65555', O: '75557', P: '65644', Q: '25563', R: '65655', S: '34216', T: '72222', U: '55557', V: '55552', W: '55575', X: '55255', Y: '55222', Z: '71247',
  0: '75557', 1: '26227', 2: '71747', 3: '71717', 4: '55711', 5: '74717', 6: '74757', 7: '71122', 8: '75757', 9: '75717',
  '.': '00002', ',': '00024', ':': '02020', '/': '11244', '-': '00700', _: '00007', '!': '22202', '?': '71202', '¡': '20222', '¿': '20247', '{': '32623', '}': '62326', '>': '42124', '<': '12421', '#': '57575', '%': '51245', '+': '02720', '=': '07070', '*': '52525', '·': '00200', '$': '36236', '(': '12221', ')': '42224', '[': '64446', ']': '31113', "'": '22000', '@': '75747',
};

export class P {
  constructor(public c: CanvasRenderingContext2D) {}
  r(x: number, y: number, w: number, h: number, col: string) { this.c.fillStyle = col; this.c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); }
  /** Caja con contorno, brillo arriba y sombra abajo. */
  box(x: number, y: number, w: number, h: number, col: string, hi?: string, lo?: string, line = PAL.k) {
    this.r(x, y, w, h, line); this.r(x + 1, y + 1, w - 2, h - 2, col);
    if (hi) this.r(x + 1, y + 1, w - 2, 1, hi);
    if (lo) this.r(x + 1, y + h - 2, w - 2, 1, lo);
  }
  frame(x: number, y: number, w: number, h: number, col: string) { this.r(x, y, w, 1, col); this.r(x, y + h - 1, w, 1, col); this.r(x, y, 1, h, col); this.r(x + w - 1, y, 1, h, col); }
  dots(x: number, y: number, w: number, h: number, col: string, step = 2) { this.c.fillStyle = col; for (let j = 0; j < h; j++) for (let i = (j * step / 2) % step | 0; i < w; i += step) this.c.fillRect(Math.round(x) + i, Math.round(y) + j, 1, 1); }
  spr(name: string, x: number, y: number, o: { flip?: boolean; col?: string; k?: number; ink?: string } = {}) {
    const k = o.k ?? 1; x = Math.round(x); y = Math.round(y);
    const w = S[name][0].length;
    S[name].forEach((row, j) => { for (let i = 0; i < row.length; i++) { const ch = row[i]; if (ch === '.') continue; this.c.fillStyle = ch === 'x' ? o.col ?? PAL.n : ch === 'k' ? o.ink ?? PAL.k : PAL[ch]; this.c.fillRect(x + (o.flip ? w - 1 - i : i) * k, y + j * k, k, k); } });
  }
  t(txt: string, x: number, y: number, col: string, k = 1) {
    this.c.fillStyle = col; x = Math.round(x); y = Math.round(y);
    for (const ch of txt.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase()) { const g = F[ch]; if (g) for (let j = 0; j < 5; j++) for (let i = 0; i < 3; i++) if (+g[j] & (4 >> i)) this.c.fillRect(x + i * k, y + j * k, k, k); x += 4 * k; }
  }
  tc(txt: string, cx: number, y: number, col: string, k = 1) { this.t(txt, cx - (txt.length * 4 - 1) * k / 2, y, col, k); }
  line(x0: number, y0: number, x1: number, y1: number, col: string, dash = 0, off = 0) {
    const n = Math.max(1, Math.round(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)))); this.c.fillStyle = col;
    for (let i = 0; i <= n; i++) if (!dash || (i + off) % (dash * 2) < dash) this.c.fillRect(Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n), 1, 1);
  }
  /** Círculo relleno; sx lo aplasta a lo ancho (para puertas que giran en 2D). */
  disc(cx: number, cy: number, r: number, col: string, sx = 1) { for (let y = -r; y <= r; y++) { const w = Math.round(Math.sqrt(r * r - y * y + r * 0.6) * sx); this.r(Math.round(cx) - w, cy + y, w * 2 + 1, 1, col); } }
  img(cv: HTMLCanvasElement, x = 0, y = 0) { this.c.drawImage(cv, Math.round(x), Math.round(y)); }
}

/** Fondo estático pintado una sola vez. */
export function bake(w: number, h: number, fn: (p: P) => void) {
  const cv = document.createElement('canvas'); cv.width = Math.ceil(w); cv.height = h; fn(new P(cv.getContext('2d')!)); return cv;
}
export const rng = (s: number) => () => ((s = Math.imul(s ^ (s >>> 15), 2246822519) + 0x9e3779b9 | 0) >>> 0) / 4294967296;
export const damp = (a: number, b: number, k: number, dt: number) => a + (b - a) * (1 - Math.exp(-k * dt));
export const wave = (t: number, n = 2) => Math.floor(t) % n;

export interface State { t: number; dt: number; W: number; ox: number; active: string | null; hot: string | null; light: boolean; mx: number; my: number }
export interface Scene {
  w: number; h: number;
  ox?(W: number): number;
  /** Zonas pulsables [x, y, ancho, alto]; la etiqueta HTML del mismo id se coloca encima. */
  spots?: Record<string, number[]>;
  on?(type: string, d: any): void;
  down?(x: number, y: number): void;
  key?(code: string): boolean;
  draw(p: P, s: State): void;
}

export type Phase = 'dawn' | 'day' | 'dusk' | 'night';
/** Cielo forzado desde la terminal (comando «clima»); vacío = hora real. */
export const force: { phase?: Phase; rain?: boolean; party?: Party } = {};
export const party = () => force.party ?? partyOn(new Date());
/** Momento del día en el reloj del visitante. ponytail: la lluvia sale de un sorteo por hora, no del tiempo real (evita avisar a un servicio externo de cada visita). */
export function skyNow(d = new Date()) {
  const h = d.getHours();
  return { phase: force.phase ?? (h < 6 || h >= 21 ? 'night' : h < 9 ? 'dawn' : h < 18 ? 'day' : 'dusk') as Phase, rain: force.rain ?? rng((d.getMonth() * 31 + d.getDate()) * 24 + h)() < 0.3, h: h + d.getMinutes() / 60 };
}
const SKY: Record<string, string[]> = {
  night: ['#050a07', '#07120c', '#0a1c12', '#0d2819'], dawn: ['#0a1322', '#1b2140', '#432b4c', '#84484a'], day: ['#07181a', '#0a2326', '#0e3033', '#14403a'], dusk: ['#120d26', '#2a1a42', '#4c2244', '#6b2c30'],
  nightL: ['#b7c6dc', '#c3d0de', '#d0dadf', '#dde4de'], dawnL: ['#cfdcea', '#e3dce4', '#f4dfcd', '#fae9cc'], dayL: ['#cfe0d4', '#d9e6d6', '#e4ecd9', '#edefe0'], duskL: ['#c6cee2', '#e2c9cd', '#f2c5a2', '#f6d898'],
};
export const skyTop = (light: boolean, ph: Phase) => SKY[ph + (light ? 'L' : '')][0];
/** Lluvia sobre toda la escena, con salpicaduras en el suelo. */
export function rainfall(p: P, W: number, x0: number, ground: number, t: number, light: boolean) {
  const R = rng(3), col = light ? '#7f98ab' : '#3d7a63';
  for (let i = 0; i < W / 3; i++) { const v = 0.7 + R() * 0.6, x = (R() * W + t * 30 * v) % W, y = (R() * ground + t * 190 * v) % ground; p.r(x0 + x, y, 1, 4, col); if (y > ground - 7) { p.r(x0 + x - 2, ground - 1, 1, 1, col); p.r(x0 + x + 2, ground - 2, 1, 1, col); } }
}
/** Nieve de Navidad: dos tamaños de copo que caen balanceándose. */
export function snowfall(p: P, W: number, x0: number, ground: number, t: number) {
  const R = rng(5); for (let i = 0; i < W / 4; i++) { const v = 0.5 + R(), x = (R() * W + Math.sin(t * v + i) * 6 + t * 5) % W, y = (R() * ground + t * 16 * v) % ground, k = i % 4 ? 1 : 2; p.r(x0 + x, y, k, k, i % 3 ? '#e9f5f2' : '#a9c9d2'); }
}
/** Nieve cuajada en la acera: montones desiguales. Se pinta antes que los personajes, para que la pisen. */
export function snowbank(p: P, W: number, ground: number, light: boolean) {
  const [top, low] = SNOW(light);
  for (let x = 0; x < W; x++) { const h = Math.round(1.2 + Math.sin(x * 0.11) * 1.9 + Math.sin(x * 0.047 + 2) * 1.6); if (h < 1) continue; p.r(x, ground - h, 1, h + 1, low); p.r(x, ground - h, 1, Math.ceil(h / 2), top); if (x * 7 % 11 < 4) p.r(x, ground + 1, 1, 1, low); }
}
const SNOW = (light: boolean) => light ? ['#ffffff', '#c6d8de'] : ['#d5e6e6', '#7fa0a8'];
/** Fuegos artificiales de Nochevieja. */
export function fireworks(p: P, W: number, x0: number, top: number, t: number) {
  for (let i = 0; i < 4; i++) {
    const T = t * 0.5 + i * 0.27, n = Math.floor(T), q = T - n, R = rng(n * 7 + i + 1); R(); const x = x0 + W * (0.06 + R() * 0.88), y = 14 + R() * top, col = [PAL.r, PAL.y, PAL.c, PAL.n, PAL.p][Math.floor(R() * 5)];
    if (q < 0.3) p.r(x, y + (0.3 - q) * 160, 1, 4, PAL.A); else { const u = (q - 0.3) / 0.7, d = (1 - (1 - u) ** 3) * 26; for (let k = 0; k < 18; k++) { const a = k / 9 * Math.PI, m = k % 2 ? 1 : 0.6, z = u < 0.5 ? 2 : 1; if (u < 0.75 || (k + Math.floor(t * 12)) % 3) p.r(x + Math.cos(a) * d * m, y + Math.sin(a) * d * m + u * u * 12, z, z, k % 3 ? col : PAL.w); } }
  }
}

/** Las dos filas de edificios: [alto mínimo, máximo, color, ventanas, cuántas encendidas, nieve]. */
type Row = [number, number, string, string[], number, string];
export const ROWS = (light: boolean): Row[] => light
  ? [[40, 92, '#b9cdbd', ['#dfe9da'], 0.35, '#dfe9ea'], [18, 56, '#93b09b', ['#c8d9c8', '#e8d9a8'], 0.35, SNOW(true)[0]]]
  : [[40, 92, '#0b1f15', ['#16432a'], 0.35, '#3d5a60'], [18, 56, '#0f2c1d', ['#1f7a44', '#d8a657', '#2b5c40'], 0.3, '#a9c4c8']];
/** Pinta una fila y devuelve sus edificios [x, y, ancho]. Con loop encaja justo en W, para repetirla al desplazarse. */
export function buildings(p: P, W: number, ground: number, R: () => number, [min, max, col, win, q, cap]: Row, snow = false, loop = false) {
  const out: number[][] = [];
  for (let x = loop ? 0 : -4; x < W;) {
    let w = 12 + Math.floor(R() * 18); const h = min + Math.floor(R() * (max - min)), y = ground - h; if (loop && x + w > W - 12) w = W - x;
    out.push([x, y, w]); p.r(x, y, w, h, col); if (R() > 0.6) p.r(x + w / 2, y - 7, 1, 7, col); const attic = R() > 0.7; if (attic) p.r(x + 3, y - 3, w - 6, 3, col);
    if (snow) for (let i = 0; i < w; i++) { const up = attic && i > 2 && i < w - 3 ? 3 : 0; p.r(x + i, y - up - 1, 1, (x + i) * 5 % 7 < 3 ? 3 : 2, cap); }
    for (let j = y + 4; j < ground - 4; j += 5) for (let i = x + 3; i < x + w - 3; i += 4) if (R() < q) p.r(i, j, 2, 2, win[Math.floor(R() * win.length)]);
    x += w + (loop ? 0 : Math.floor(R() * 3));
  }
  return out;
}
/** Solo el cielo, con sus estrellas. */
export function heaven(p: P, W: number, ground: number, light: boolean, ph: Phase, R: () => number) {
  const sky = SKY[ph + (light ? 'L' : '')], bh = Math.ceil(ground / sky.length);
  sky.forEach((c, i) => { p.r(0, i * bh, W, bh, c); if (i) { p.dots(0, i * bh - 3, W, 3, c); p.dots(0, i * bh - 6, W, 3, c, 4); } });
  if (!light) for (let i = 0; i < W / (ph === 'night' ? 4 : 9); i++) p.r(R() * W, R() * ground * 0.6, 1, 1, R() > 0.7 ? '#4eae6a' : '#1d4a31');
}
/** Cielo y dos capas de ciudad quietas: la portada. */
export function skyline(W: number, H: number, ground: number, light: boolean, seed = 7, ph: Phase = skyNow().phase, snow = false) {
  return bake(W, H, p => { const R = rng(seed); heaven(p, W, ground, light, ph, R); for (const row of ROWS(light)) buildings(p, W, ground, R, row, snow); });
}
