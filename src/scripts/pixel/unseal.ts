// Transiciones pixeladas de las fichas y de la pantalla arcade. Todo pasa en un solo lienzo que tapa el contenido,
// el cambio se hace debajo y se destapa una única vez: así nada se ve dos veces.
import { C, P, wave } from './kit';
import { sfx } from '../sfx';
const PX = 2, B = 8, DARK = '#07110c', reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const seg = (t: number, a: number, b: number) => Math.max(0, Math.min(1, (t - a) / (b - a))), out = (x: number) => 1 - (1 - x) ** 3, back = (x: number) => 1 + 2.7 * (x - 1) ** 3 + 1.7 * (x - 1) ** 2;

/** Recorre la cuadrícula en diagonal; cada bloque crece de 0 a B a su ritmo, por eso es fluido aunque sea a píxeles. */
function blocks(W: number, H: number, q: number, fn: (x: number, y: number, s: number) => void) {
  const cols = Math.ceil(W / B), rows = Math.ceil(H / B);
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { const late = (i / cols + 1 - j / rows) * 0.3 + ((i * 7919 ^ j * 104729) >>> 0) % 97 / 97 * 0.15, s = Math.round(seg(q, late, late + 0.25) * B); if (s) fn(i * B + (B - s >> 1), j * B + (B - s >> 1), s); }
}
const cover = (p: P, W: number, H: number, q: number, acc: string) => blocks(W, H, q, (x, y, s) => p.r(x, y, s, s, s < B ? acc : DARK));
const uncover = (p: P, W: number, H: number, q: number, acc: string) => blocks(W, H, q, (x, y, s) => { if (s < B) p.frame(x - 1, y - 1, s + 2, s + 2, acc); p.c.clearRect(x, y, s, s); });

function play(box: HTMLElement, secs: number, draw: (p: P, t: number, W: number, H: number) => void) {
  return new Promise<void>(done => {
    const cv = document.createElement('canvas'), W = cv.width = Math.ceil(box.clientWidth / PX), H = cv.height = Math.ceil(box.clientHeight / PX), p = new P(cv.getContext('2d')!);
    cv.className = 'px-wipe'; cv.setAttribute('aria-hidden', 'true'); cv.style.cssText = `position:absolute;left:0;top:0;width:${W * PX}px;height:${H * PX}px;z-index:30;image-rendering:pixelated;clip-path:var(--notch)`;
    box.append(cv); let t0 = 0;
    const loop = (now: number) => { t0 ||= now; const t = (now - t0) / 1000; if (t >= secs) { cv.remove(); return done(); } p.c.clearRect(0, 0, W, H); draw(p, t, W, H); requestAnimationFrame(loop); };
    requestAnimationFrame(loop);
  });
}
/** Tapa, cambia y destapa. Si ya hay una transición en marcha, no hace nada. */
export async function wipe(box: HTMLElement, swap: () => void, acc: string = C.G) {
  if (box.querySelector(':scope > .px-wipe')) return;
  if (reduced) return swap();
  let did = false; const once = () => { if (!did) { did = true; swap(); } };
  await play(box, 0.8, (p, t, W, H) => { if (t < 0.36) return cover(p, W, H, t / 0.34, acc); once(); p.r(0, 0, W, H, DARK); uncover(p, W, H, (t - 0.4) / 0.4, acc); });
  once(); // por si la pestaña estaba oculta y no se pintó ningún fotograma intermedio
}

/** Desclasificar: llega la carpeta precintada, la llave abre el candado, cae el precinto y se estampa el sello. */
export async function unseal(box: HTMLElement, swap: () => void, acc: string, words: { secret: string; open: string }) {
  if (box.querySelector(':scope > .px-wipe')) return;
  if (reduced) return swap();
  let did = false, last = 0; const once = () => { if (!did) { did = true; swap(); } };
  await play(box, 3.3, (p, t, W, H) => {
    if (t < 0.36) return cover(p, W, H, t / 0.34, acc);
    once();
    const at = (s: number, name: string) => { if (last < s && t >= s) sfx(name); };
    at(1.32, 'zap'); at(2.02, 'lamp'); last = t;
    const hit = seg(t, 2, 2.22), shake = t > 2.02 && t < 2.2 ? (wave(t * 40) ? 2 : -2) : 0, cx = W / 2 + shake, y0 = Math.round(H / 2 - 38 + (1 - back(seg(t, 0.36, 0.85))) * (H / 2 + 60));
    p.r(0, 0, W, H, DARK); for (let y = (t * 14) % 12 - 12; y < H; y += 12) p.r(0, y, W, 1, '#0b1c13'); for (let x = 6; x < W; x += 12) p.r(x, 0, 1, H, '#0b1c13');
    // Hoja que asoma al abrirse y carpeta
    const page = out(seg(t, 1.55, 1.95)), py = y0 + 6 - page * 34; if (page) { p.box(cx - 34, py, 68, 60, '#f0ead2', '#ffffff', '#b5ab8a'); p.r(cx - 28, py + 6, 26, 4, acc); for (let i = 0; i < 5; i++) p.r(cx - 28, py + 14 + i * 5, i % 2 ? 44 : 54, 2, '#b5ab8a'); }
    p.r(cx - 46, y0 + 3, 34, 8, C.k); p.r(cx - 45, y0 + 4, 32, 8, '#b98a3f'); p.box(cx - 46, y0 + 10, 92, 62, C.a, C.A, C.b); p.dots(cx - 44, y0 + 58, 88, 11, '#c0924a', 4); p.r(cx - 38, y0 + 18, 30, 3, C.b); p.r(cx - 38, y0 + 24, 20, 2, C.b);
    // Precinto rojo: se parte en dos y cae girando hacia los lados
    const fall = seg(t, 1.36, 1.9), drop = fall * fall * (H / 2 + 60);
    if (fall < 1) for (const s of [-1, 1]) for (let i = 0; i < 56; i++) { const x = cx + s * i + s * fall * 26, y = y0 + 40 - s * i * 0.22 + drop + i * fall * 0.5; p.r(x, y - 7, 1, 14, i > 50 && i % 4 < 2 ? C.y : '#c01c2f'); p.r(x, y - 7, 1, 1, '#ff7685'); }
    if (!fall) { p.r(cx - words.secret.length * 2 - 4, y0 + 59, words.secret.length * 4 + 7, 9, '#c01c2f'); p.tc(words.secret, cx, y0 + 61, C.w, 1); }
    // Candado y llave
    if (t < 1.75) {
      const o = out(seg(t, 1.28, 1.42)), ly = y0 + 30 + drop, lx = cx - 13; p.r(lx + 3, ly - 12 - o * 8, 20, 4, C.k); p.r(lx + 4, ly - 11 - o * 8, 18, 3, C.s); p.r(lx + 4, ly - 11 - o * 8, 4, 14, C.s); p.r(lx + 18, ly - 11 - o * 8, 4, o ? 7 : 14, C.s); p.box(lx, ly, 26, 21, o ? '#2f9e5b' : C.A, o ? C.n : C.y, o ? C.G : C.a); p.r(lx + 11, ly + 6, 4, 5, C.k); p.r(lx + 12, ly + 10, 2, 5, C.k);
      const k = out(seg(t, 0.8, 1.15)); if (k && t < 1.36) p.spr('key', cx + 10 + (1 - k) * (W / 2) - (t > 1.18 ? 6 : 0), ly + 4 + (t > 1.18 ? wave(t * 22) : 0), { col: C.y, k: 2, flip: true });
    }
    for (const [s, n, r] of [[1.32, 14, 60], [2.02, 22, 100]]) { const q = seg(t, s, s + 0.55); if (q > 0 && q < 1) for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2 + s, d = out(q) * r * (0.6 + (i % 3) * 0.2), z = q < 0.5 ? 4 : 2; p.r(cx + Math.cos(a) * d, y0 + 42 + Math.sin(a) * d + q * q * 30, z, z, [C.n, C.y, acc][i % 3]); } }
    // Sello: cae grande y se clava
    if (hit) { const k = Math.max(1, Math.min(3, Math.floor((W - 22) / (words.open.length * 4)))), w = words.open.length * 4 * k + 11, up = Math.round((1 - hit * hit) * 46), g = Math.round((1 - hit) * 14), h = 5 * k + 12, y = y0 + 84 - up; p.r(cx - w / 2 - g, y - g, w + g * 2, h + g * 2, C.k); p.r(cx - w / 2 - g + 1, y - g + 1, w + g * 2 - 2, h + g * 2 - 2, C.n); p.r(cx - w / 2 + 3, y + 3, w - 6, h - 6, '#0c3a20'); p.tc(words.open, cx, y + 6, C.L, k); }
    if (t > 2.22) { const q = out(seg(t, 2.22, 2.5)), x = Math.round(cx - 11), y = Math.round(y0 + 34), n = Math.round(q * 11); for (let i = 0; i < n; i++) { const X = i < 4 ? i * 2 : 6 + (i - 3) * 2, Y = i < 4 ? i * 2 : 6 - (i - 3) * 2; p.r(x + X - 1, y + Y - 1, 8, 8, C.k); } for (let i = 0; i < n; i++) { const X = i < 4 ? i * 2 : 6 + (i - 3) * 2, Y = i < 4 ? i * 2 : 6 - (i - 3) * 2; p.r(x + X, y + Y, 6, 6, C.n); } }
    if (t > 2.8) uncover(p, W, H, (t - 2.8) / 0.5, acc);
  });
  once();
}
