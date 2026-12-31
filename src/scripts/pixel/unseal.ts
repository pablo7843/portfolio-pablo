// Transiciones pixeladas de las fichas y de la pantalla arcade. Todo pasa en un solo lienzo que tapa el contenido,
// el cambio se hace debajo y se destapa una única vez: así nada se ve dos veces.
import { C, P, wave } from './kit';
import { S } from './sprites';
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

/** Con `skip`, un toque salta hasta ese segundo. */
function play(box: HTMLElement, secs: number, draw: (p: P, t: number, W: number, H: number) => void, skip = 0) {
  return new Promise<void>(done => {
    const cv = document.createElement('canvas'), W = cv.width = Math.ceil(box.clientWidth / PX), H = cv.height = Math.ceil(box.clientHeight / PX), p = new P(cv.getContext('2d')!);
    cv.className = 'px-wipe'; cv.setAttribute('aria-hidden', 'true'); cv.style.cssText = `position:absolute;left:0;top:0;width:${W * PX}px;height:${H * PX}px;z-index:30;image-rendering:pixelated;clip-path:var(--notch)`;
    box.append(cv); let t0 = 0, t = 0;
    if (skip) cv.onclick = () => { if (t > 0.4 && t < skip) t0 -= (skip - t) * 1000; };
    const loop = (now: number) => { t0 ||= now; t = (now - t0) / 1000; if (t >= secs) { cv.remove(); return done(); } p.c.clearRect(0, 0, W, H); draw(p, t, W, H); requestAnimationFrame(loop); };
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

const END = 3.15, NOISE = 'X7#K$2%R9@Z4';
/** Desclasificar: el hacker mete el disquete en la consola, el cartel se descifra y se abre la cámara acorazada con el proyecto dentro. */
export async function unseal(box: HTMLElement, swap: () => void, acc: string, words: { secret: string; open: string }, icon: string) {
  if (box.querySelector(':scope > .px-wipe')) return;
  if (reduced) return swap();
  let did = false, last = 0; const once = () => { if (!did) { did = true; swap(); } };
  const n = Math.max(words.secret.length, words.open.length), fit = (w: string) => w.padStart((n + w.length) >> 1).padEnd(n), from = fit(words.secret), to = fit(words.open);
  await play(box, END + 0.5, (p, t, W, H) => {
    if (t < 0.36) return cover(p, W, H, t / 0.34, acc);
    once();
    const at = (s: number, name: string) => { if (last < s && t >= s) sfx(name); };
    at(1.08, 'blip'); at(2.02, 'lamp'); at(2.2, 'happy'); last = t;
    const R = Math.round(Math.min(W * 0.27, H * 0.21)), shake = t > 2.02 && t < 2.16 ? (wave(t * 40) ? 1 : -1) : 0, cx = Math.round(W / 2) + shake, cy = Math.round(H / 2 - 12), base = cy + R + 8, feet = base + 26;
    const code = seg(t, 1.15, 1.85), ok = code >= 1, ang = seg(t, 2.16, 2.75), open = ang * ang * (3 - 2 * ang), glow = seg(t, 2.2, 2.7);
    // Pared de chapa y suelo
    p.r(0, 0, W, H, DARK); for (let y = base % 22 - 22, j = 0; y < base; y += 22, j++) { p.r(0, y, W, 1, '#11271c'); for (let x = (j % 2) * 24 - 6; x < W; x += 48) { p.r(x, y, 1, 22, '#11271c'); p.r(x + 3, y + 3, 1, 1, '#1e4431'); p.r(x + 44, y + 3, 1, 1, '#1e4431'); } }
    p.r(0, base, W, H - base, '#0d1f16'); p.r(0, base, W, 2, C.G); for (let y = base + 9, j = 9; y < H; y += j, j += 4) p.r(0, y, W, 1, '#143325');
    if (glow) { for (let j = 0; j < 42; j++) { const w = (R * 0.8 + j * 0.9) * glow; if (base + 2 + j < H) p.dots(cx - w, base + 2 + j, w * 2, 1, j % 2 ? acc : C.A, 4); } for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2 + t * 0.35, r0 = R + 11, r1 = r0 + glow * (i % 2 ? 16 : 30); p.line(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0, cx + Math.cos(a) * r1, cy + Math.sin(a) * r1, i % 2 ? C.A : acc, 2, Math.floor(-t * 24) & 3); } }
    // Marco con luces que se encienden según se descifra, y hueco con el proyecto
    p.disc(cx, cy, R + 9, C.k); p.disc(cx, cy, R + 8, '#33473d'); p.disc(cx, cy, R + 2, C.k);
    for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2 - Math.PI / 2, lit = i / 16 < code; p.r(cx + Math.cos(a) * (R + 5) - 1, cy + Math.sin(a) * (R + 5) - 1, 3, 3, lit ? C.n : wave(t * 3 + i) ? '#c01c2f' : '#5e1420'); }
    if (open) {
      p.disc(cx, cy, R, '#fff6d8'); p.disc(cx, cy, R - 4, '#ece6cf'); p.dots(cx - R * 0.6, cy + R * 0.45, R * 1.2, R * 0.3, acc, 4);
      const s = S[icon], k = Math.max(2, Math.floor(R * 1.25 / s[0].length)), up = (1 - back(seg(t, 2.3, 2.7))) * R * 0.7; if (t > 2.3) p.spr(icon, cx - s[0].length * k / 2, cy - s.length * k / 2 + up, { k, col: C.k });
    }
    // Puerta: gira sobre la bisagra izquierda y enseña el canto y la cara de atrás
    const c = Math.cos(open * 1.95), sx = Math.max(0.07, Math.abs(c)), dx = cx - R + R * c, face = c > 0;
    p.disc(dx, cy, R, C.k, sx); p.disc(dx + (face ? 0 : 1), cy, R - 1, face ? '#8fa39a' : '#4c6156', sx); p.disc(dx, cy, R - 5, face ? '#6b8076' : '#3a4b42', sx); p.disc(dx, cy, R - 7, face ? '#7d9288' : '#42554b', sx);
    if (sx > 0.15) for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; p.r(dx + Math.cos(a) * (R - 3) * sx, cy + Math.sin(a) * (R - 3), 2, 2, face ? '#dfe9e2' : '#6b8076'); }
    if (face) { // volante: cuatro radios y pomos
      const turn = out(seg(t, 1.6, 2.1)) * Math.PI * 1.5, r = Math.round(R * 0.5); p.disc(dx, cy, r + 2, C.k, sx); p.disc(dx, cy, r, '#6b8076', sx); p.disc(dx, cy, r - 3, C.k, sx); p.disc(dx, cy, r - 4, '#5a6e64', sx);
      for (let i = 0; i < 4; i++) { const a = turn + i * Math.PI / 2, x = dx + Math.cos(a) * (r + 3) * sx, y = cy + Math.sin(a) * (r + 3); p.line(dx, cy, x, y, C.w); p.line(dx + 1, cy + 1, x + 1, y + 1, C.k); p.r(x - 2, y - 2, 5, 5, C.k); p.r(x - 1, y - 1, 3, 3, acc); } p.disc(dx, cy, 4, C.k, sx); p.disc(dx, cy, 3, ok ? C.n : '#c01c2f', sx);
    }
    // Cartel: del secreto al permiso, letra a letra
    const k = n * 8 + 12 < W ? 2 : 1, w = n * 4 * k + 9, sy = cy - R - 24 - 5 * k; p.r(cx - w / 2 + 12, sy + 9 + 5 * k, 2, 8, C.G); p.r(cx + w / 2 - 14, sy + 9 + 5 * k, 2, 8, C.G); p.box(cx - w / 2, sy, w, 5 * k + 9, '#020604', ok ? C.n : '#c01c2f', ok ? C.n : '#c01c2f');
    for (let i = 0; i < n; i++) { const done = code * n > i, mix = !done && code > 0; p.t(done ? to[i] : mix ? NOISE[(i * 5 + Math.floor(t * 18)) % NOISE.length] : from[i], cx - w / 2 + 5 + i * 4 * k, sy + 5, done ? C.n : mix ? C.y : '#ff5566', k); }
    // Consola con la ranura
    const kx = W - 36 + shake, ky = feet - 30; p.box(kx + 5, ky + 14, 18, 18, '#33473d', '#4c6156'); p.box(kx, ky, 28, 17, '#8fa39a', C.w, '#5a6e64'); p.r(kx + 3, ky + 3, 22, 6, '#020604'); p.r(kx + 4, ky + 5, Math.round(20 * code), 2, ok ? C.n : C.y); p.r(kx + 4, ky + 12, 14, 2, C.k); p.r(kx + 21, ky + 11, 4, 3, ok ? C.n : t > 1.08 && wave(t * 14) ? C.y : '#c01c2f');
    // Hacker: corre con el disquete, lo mete y lo celebra
    const go = seg(t, 0.36, 1), stop = kx - 25, hx = -30 + (stop + 30) * go, hop = t > 2.6 ? Math.abs(Math.sin((t - 2.6) * 9)) * 7 : 0, put = seg(t, 1, 1.12);
    p.dots(hx + 3, feet - 1, 22, 3, C.k); p.spr(go < 1 ? (wave(hx / 9) ? 'run1' : 'run2') : hop ? 'run1' : 'back', hx, feet - 34 - hop, { k: 2 });
    if (put < 1) { const x = hx + 5 + put * 22, y = feet - 53 + wave(hx / 9) + put * 24, h = Math.round(20 * (1 - put * 0.8)); p.box(x, y, 20, h, acc, '#ffffff66'); if (h > 14) { p.r(x + 5, y + 1, 10, 6, C.s); p.r(x + 11, y + 2, 2, 4, C.k); p.r(x + 4, y + 10, 12, 9, '#ece6cf'); } }
    for (const [s, m, r, X, Y] of [[1.08, 8, 18, kx + 10, ky + 10], [2.02, 16, R * 1.5, cx, cy], [2.4, 26, R * 2.4, cx, cy]]) { const q = seg(t, s, s + 0.6); if (q > 0 && q < 1) for (let i = 0; i < m; i++) { const a = i / m * Math.PI * 2 + s, d = out(q) * r * (0.6 + (i % 3) * 0.2), z = q < 0.5 ? 3 : 2; p.r(X + Math.cos(a) * d, Y + Math.sin(a) * d + q * q * 24, z, z, [C.n, C.y, acc][i % 3]); } }
    // Se entra en la cámara: la luz crece desde el hueco y descubre la ficha
    if (t > END) { const q = seg(t, END, END + 0.48), r = q * q * Math.hypot(W, H) * 0.75; for (let y = 0; y < H; y += 4) { const v = y + 2 - cy, o = Math.sqrt(Math.max(0, (r + 10) ** 2 - v * v)), z = Math.round(Math.sqrt(Math.max(0, r * r - v * v)) / 4) * 4; if (o) { p.r(cx - o, y, o * 2, 4, '#fff6d8'); p.r(cx - o, y, 4, 4, acc); p.r(cx + o - 4, y, 4, 4, acc); } if (z) p.c.clearRect(cx - z, y, z * 2, 4); } }
  }, END);
  once();
}
