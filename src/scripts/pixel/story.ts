// Historia en cinco viñetas: avanza con el scroll. Si subes, el encapuchado vuelve sobre sus pasos.
import { bake, C, skyline, wave, type P, type Scene } from './kit';
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches, seg = (q: number, a: number, b: number) => Math.max(0, Math.min(1, (q - a) / (b - a)));
export default function story(el: HTMLElement): Scene {
  const n = Number(el.dataset.n), w = el.clientWidth > 700 ? 312 : 190, h = 78, F = 68; let bg: HTMLCanvasElement, key = 0, last = 0, face = 1, step = 0;
  const wall = (p: P, x: number, y: number, W: number, H: number, a: string, b: string) => { p.r(x, y, W, H, a); for (let j = y, i = 0; j < y + H; j += 6, i++) { p.r(x, j, W, 1, b); for (let k = x + (i % 2) * 7; k < x + W; k += 14) p.r(k, j, 1, 6, b); } };
  const rack = (p: P, x: number, y: number, H: number, t: number) => { p.box(x, y, 20, H, '#101c17', C.S); for (let j = y + 4; j < y + H - 4; j += 7) { p.r(x + 2, j, 16, 5, '#24362d'); for (let i = 0; i < 4; i++) p.r(x + 4 + i * 3, j + 2, 2, 1, Math.sin(t * (3 + i) + j + x) > 0 ? [C.n, C.A, C.c][(i + j) % 3] : C.e); } };
  return {
    w, h, ox: () => 0,
    draw(p, { t, W }) {
      const b = el.getBoundingClientRect(), vh = innerHeight, q = reduced ? .6 : seg(1 - (b.top + b.height / 2) / vh, .12, .82);
      if (q !== last) { face = q > last ? 1 : -1; step += Math.abs(q - last) * 34; last = q; }
      const man = (x: number, y: number) => p.spr(wave(step) ? 'run1' : 'run2', x, y - 17, { flip: face < 0 }), D = W * .62;
      if (W !== key) {
        key = W; bg = bake(W, h, p => {
          if (n === 1 || n === 5) { p.img(skyline(W, h, F + 10, false, 40 + n, 'night')); p.disc(W * .16, 16, 8, '#dfe8c8'); p.disc(W * .16 + 3, 14, 7, '#07120c'); }
          if (n === 1) { p.r(0, 30, W * .26, h, '#0f2219'); p.r(0, 28, W * .26 + 3, 3, '#3f6b54'); wall(p, D - 22, 8, W, h, '#14281e', '#0e1d15'); p.r(D - 26, 5, W, 4, '#3f6b54'); for (let x = D + 44; x < W - 14; x += 32) p.box(x, 24, 18, 22, '#1f3a2c', '#3f6b54'); }
          if (n === 2) { wall(p, 0, 0, W, 34, '#0f2219', '#0b1a13'); p.r(0, 34, W, 5, '#2a4a3a'); p.r(0, 34, W, 1, '#4b7d62'); p.r(0, 39, W, F - 39, '#0b1812'); for (let x = 0; x < W; x += 24) p.r(x, 39, 1, F - 39, C.k); p.r(0, F, W, h, '#1d3529'); p.r(0, F, W, 1, '#3f6b54'); const x = W * .42; p.r(x - 2, 34, 16, 5, '#0b1812'); for (const k of [0, 11]) p.r(x + k, 27, 2, F - 27, '#8a5a2b'); for (let y = 30; y < F; y += 6) p.r(x + 2, y, 9, 2, '#6b431e'); p.box(W * .1, 8, 26, 18, C.J, '#4a6a86'); p.r(W * .1 + 12, 9, 2, 16, '#4a6a86'); }
          if (n === 3) { p.r(0, 0, W, F, '#101a24'); for (let x = 0; x < W; x += 28) { p.r(x, 0, 1, F, '#0b131b'); p.r(x + 8, 10, 12, 2, '#1d2e3d'); } p.r(0, F, W, h, '#1b2a36'); p.r(0, F, W, 1, '#3a5468'); p.r(0, F - 5, W, 1, '#1d2e3d'); }
          if (n === 4) { p.r(0, 0, W, F, '#0b1812'); for (let x = 0; x < W; x += 22) p.r(x, 0, 1, F, C.k); p.r(0, F, W, h, '#1d3529'); p.r(0, F, W, 1, '#3f6b54'); }
          if (n === 5) for (const [a, c] of [[0, .3], [.4, .66], [.77, 1.1]]) { p.r(W * a, F - 18, W * (c - a), h, '#23493a'); p.r(W * a - 2, F - 20, W * (c - a) + 4, 3, '#6fae8c'); for (let x = W * a + 5; x < W * c - 6; x += 9) p.r(x, F - 10, 3, 4, '#0f2219'); }
        });
      }
      p.img(bg);
      if (n === 1) { // cuerda y ventana
        const go = seg(q, .12, .7), inn = seg(q, .72, .86), wx = D + 4, a = -1.05 + 2.02 * (go * go * (3 - 2 * go)), cx = (W * .2 + wx + 6) / 2, r = (wx + 6 - W * .2) / 2 / Math.sin(1), hx = cx + Math.sin(a) * r, hy = 50 - (1 - Math.cos(a)) * r * .34 - 8;
        const lit = q > .7 && q < .93; p.box(wx - 4, 20, 26, 30, C.k, '#3f6b54'); p.r(wx - 2, 22, 22, 26, lit ? '#d8c36a' : '#0a120e'); if (q < .88) p.r(wx + 20, 20, 8, 30, '#2b5a48'); else { p.r(wx + 8, 22, 1, 26, '#3f6b54'); p.r(wx - 2, 34, 22, 1, '#3f6b54'); }
        if (q < .1) { p.r(W * .2, 0, 1, 28, C.B); man(2 + q * 10 * (W * .2 - 10), 29); }
        else if (q < .7) { p.line(cx, -10, hx, hy - 8, C.a); p.spr('run2', hx - 7, hy - 8); }
        else { if (!inn) p.line(cx, -10, wx + 4, 36, C.a); else p.line(cx, -10, cx - (1 - inn) * 20, 34, C.B); if (inn < 1) p.spr('back', wx + 3, 32 + inn * 3); else if (lit) p.spr('hacker', wx + 1, 26); if (q > .93) { p.r(wx + 5, 32, 2, 2, C.n); p.r(wx + 10, 32, 2, 2, C.n); } }
      }
      if (n === 2) { // escalera al sótano
        const x = W * .42; for (let i = 0; i < Math.ceil(W * .34 / 24); i++) rack(p, W * .66 + i * 24, 42, F - 42, t); p.r(W * .14 - 3, F - 2, 19, 2, '#8f1d2f'); p.spr('catsleep', W * .14, F - 7, { ink: '#4d6b5a' }); if (t % 3 < 2) p.t('Z', W * .14 + 14 + t % 3 * 2, F - 10 - t % 3 * 4, C.s);
        if (q < .34) man(-14 + q / .34 * (x + 13), 34); else if (q < .66) p.spr('back', x - 1, 17 + seg(q, .34, .66) * (F - 34) + wave(step * 2)); else man(x + seg(q, .66, .95) * (W * .66 - 20 - x), F);
        if (q > .95) { p.r(W * .66 - 34, F - 32, 25, 11, C.k); p.t('SHH...', W * .66 - 32, F - 29, C.n); }
      }
      if (n === 3) { // rayos: se apagan justo a tiempo
        const x = -14 + q * (W + 4), N = w > 200 ? 5 : 3; let hop = 0;
        for (let i = 0; i < N; i++) {
          const lx = W * (.14 + i * .74 / (N - 1)), d = x + 7 - lx, near = Math.abs(d) < 15; p.r(lx - 2, 0, 5, 4, C.S); p.r(lx - 2, F - 3, 5, 3, C.S);
          if (i % 2) { p.r(lx - 9, F - 8, 2, 8, C.S); p.r(lx + 8, F - 8, 2, 8, C.S); p.r(lx - 7, F - 6, 15, 1, wave(t * 10) ? C.r : '#ff8a5c'); if (Math.abs(d) < 24) hop = Math.cos(d / 24 * Math.PI / 2) * 17; } // rayo bajo: salto
          else if (!near) p.r(lx, 4, 1, F - 7, wave(t * 10 + i) ? C.r : '#ff8a5c'); else p.r(lx, 1, 1, 2, C.n);
        }
        const cx = W * .5; p.r(cx - 1, 4, 3, 5, C.k); p.box(cx - 6 + wave(t) * 2, 8, 13, 7, C.S, C.s); p.r(cx - 4 + wave(t) * 2, 11, 2, 2, wave(t * 2) ? C.r : C.R); man(x, F - hop);
        p.spr('robot', W - 26, F - 14); if (t % 3 < 2) p.t('Z', W - 12 + t % 3, F - 20 - t % 3 * 4, C.c);
      }
      if (n === 4) { // copiar los datos
        const g = seg(q, .22, .8), ok = g >= 1, c = W * .52; for (const x of [W * .84, W * .84 + 24]) rack(p, x, 22, F - 22, t); p.box(c - 34, 6, 68, 38, C.k, C.S); p.r(c - 32, 8, 64, 34, '#04120a'); p.tc(ok ? 'CV.PDF OK' : `${Math.round(g * 100)}%`, c, 13, ok ? C.n : C.A, ok ? 1 : 2);
        p.frame(c - 26, 29, 52, 8, C.G); for (let i = 0; i < Math.floor(g * 12); i++) p.r(c - 24 + i * 4, 31, 3, 4, C.n); p.r(c - 3, 44, 6, 8, C.S); p.box(c - 30, 52, 60, 5, '#8a5a2b', C.a); p.r(c - 27, 57, 4, F - 57, '#5a3717'); p.r(c + 23, 57, 4, F - 57, '#5a3717');
        if (g > 0 && !ok) for (let i = 0; i < 5; i++) { const k = (t * .7 + i / 5) % 1; p.spr('folder', W * .84 - k * (W * .84 - c - 30), 18 + Math.sin(k * 3 + i) * 8, {}); }
        if (q < .2) man(-14 + q / .2 * (c - 38), F); else if (q < .84) { p.spr('hacker', c - 26, F - 26); p.r(c - 19, F - 21, 2, 2, C.n); p.r(c - 15, F - 21, 2, 2, C.n); if (wave(t * 7) && !ok) p.r(c - 10, F - 11, 2, 1, C.m); } else { const x = c - 24 - seg(q, .84, 1) * (c + 4); p.spr(wave(step) ? 'run1' : 'run2', x, F - 17, { flip: face > 0 }); }
      }
      if (n === 5) { // azoteas
        const hx = W * q - 30; for (let y = 16; y < F; y += 2) p.dots(hx + 13 - y * .22, y, 4 + y * .44, 1, '#4d6b3a', 2); p.spr('heli', hx, 3 + Math.sin(t * 2)); p.r(hx + (wave(t * 16) ? 4 : 10), 3 + Math.sin(t * 2), wave(t * 16) ? 16 : 6, 1, C.s);
        const x = -10 + q * (W + 6), u = (x + 7) / W; let y = F - 20; for (const [a, c] of [[.25, .45], [.61, .82]]) if (u > a && u < c) y -= Math.sin((u - a) / (c - a) * Math.PI) * 20; man(x, y); if (wave(t * 3, 3) === 0) p.r(x - 3, y - 6, 3, 2, C.w);
        p.r(W * .2, F - 26, 2, 6, C.k); p.r(W * .2 - 1, F - 29, 4, 4, wave(t * 5) ? C.r : C.R); p.r(W * .9, F - 26, 2, 6, C.k); p.r(W * .9 - 1, F - 29, 4, 4, wave(t * 5) ? C.R : C.r);
      }
      p.frame(0, 0, W, h, C.G);
    },
  };
}
