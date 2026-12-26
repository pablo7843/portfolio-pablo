// Intro: el encapuchado esquiva el foco, revienta la cerradura y se cuela en la web.
import { bake, C, skyline, wave, type Scene } from './kit';
export default function boot(el: HTMLElement): Scene {
  const big = el.clientWidth > 700, w = big ? 400 : 190, h = 112, F = 94, D = w - (big ? 120 : 66), at = (window as any).__bootAt ?? performance.now();
  let sky: HTMLCanvasElement, wall: HTMLCanvasElement, key = 0;
  return {
    w, h,
    draw(p, { t, W, ox }) {
      if (W !== key) {
        key = W; sky = skyline(W, h, F, false, 12, 'night');
        wall = bake(W, h, q => { const x0 = D + ox - 48; q.r(x0, 14, W, F - 14, C.k); q.r(x0 + 2, 16, W, F - 16, '#14281e'); for (let y = 16, n = 0; y < F; y += 6, n++) { q.r(x0 + 2, y, W, 1, '#0e1d15'); for (let x = x0 + 2 + (n % 2) * 7; x < W; x += 14) q.r(x, y, 1, 6, '#0e1d15'); } q.r(x0 - 3, 10, W, 6, '#2a4a3a'); q.r(x0 - 3, 10, W, 1, '#4b7d62'); });
      }
      const q = Math.min(1, (performance.now() - at) / 6400), open = Math.max(0, Math.min(1, (q - 0.76) / 0.1)), hack = Math.max(0, Math.min(1, (q - 0.3) / 0.44)), ok = q > 0.74;
      p.img(sky, -ox); p.disc(-ox + W * 0.2, 24, 10, '#dfe8c8'); p.disc(-ox + W * 0.2 + 4, 21, 8, '#07120c');
      p.img(wall, -ox); p.r(-ox, F, W, h - F, '#0a140e'); p.r(-ox, F, W, 1, C.G); for (let x = -ox; x < W; x += 18) p.r(x, F + 9, 9, 1, C.a);
      // Helicóptero: el foco siempre llega tarde
      const hx = -ox + W * 0.32 + Math.sin(t * 1.1) * W * 0.16; for (let y = 24; y < F; y += 2) p.dots(hx + 13 - (y - 14) * 0.24, y, 4 + (y - 14) * 0.48, 1, '#4d6b3a', 2); p.spr('heli', hx, 12); p.r(hx + (wave(t * 16) ? 4 : 10), 12, wave(t * 16) ? 16 : 6, 1, C.s);
      // Rótulo, cámara y puerta
      p.box(D - 20, 20, 62, 13, '#07120c', '#1b4432'); p.tc('PC//SEC', D + 11, 24, ok ? C.n : wave(t * 9, 7) ? C.r : C.R, big ? 2 : 2);
      p.r(D - 38, 26, 4, 8, C.k); p.box(D - 44 + wave(t, 2), 32, 13, 7, C.S, C.s); p.r(D - 42 + wave(t, 2), 35, 2, 2, ok ? C.n : C.r);
      p.r(D - 4, 38, 34, F - 38, C.k); p.r(D - 2, 40, 30, F - 40, ok ? '#b6ffc4' : '#0a120e'); if (ok) for (let i = 0; i < 5; i++) p.r(D - 2 + i * 6, 40, 3, F - 40, '#d9ffe1');
      const run = (x: number) => p.spr(wave(t * 10) ? 'run1' : 'run2', x, F - 16);
      if (q > 0.86 && q < 0.97) run(D - 34 + (q - 0.86) / 0.1 * 38);
      const dh = Math.round((F - 40) * (1 - open)); if (dh > 0) { p.r(D - 2, 40, 30, dh, '#2b5a48'); for (let y = 40; y < 40 + dh - 1; y += 7) p.r(D - 2, y, 30, 1, '#4d9378'); if (dh > 30) { p.disc(D + 13, 40 + dh - 25, 8, C.k); p.spr('lock', D + 8, 40 + dh - 30, { col: ok ? C.n : C.r }); } }
      // Teclado numérico con la clave cayendo cifra a cifra
      p.box(D - 21, 54, 13, 18, C.S, C.s); p.r(D - 19, 57, 9, 5, C.k); p.r(D - 18, 59, Math.ceil(hack * 7), 1, ok ? C.n : C.A); for (let i = 0; i < 6; i++) p.r(D - 19 + (i % 3) * 3, 65 + (i > 2 ? 3 : 0), 2, 2, wave(t * 8 + i, 5) ? C.k : C.n);
      if (q < 0.28) run(-ox - 16 + (D - 34 + ox + 16) * q / 0.28); else if (q <= 0.86) { p.spr('back', D - 34, F - 16 - (ok ? 0 : wave(t * 7))); }
      if (q > 0.28 && q <= 0.86) { const s = ok ? (document.documentElement.lang === 'en' ? 'ACCESS OK' : 'ACCESO OK') : Array.from('PC5EC7', (c, i) => hack * 6 > i + 0.5 ? c : String.fromCharCode(65 + (Math.floor(t * 20) + i * 7) % 26)).join(' '), n = s.length * 4 + 7; p.r(D - 40 - n, F - 34, n, 11, C.k); p.frame(D - 40 - n, F - 34, n, 11, ok ? C.n : C.G); p.t(s, D - 36 - n, F - 31, ok ? C.n : C.A); }
      p.spr('cat', D - 72, F - 7); p.frame(-ox, 0, W, h, C.G);
    },
  };
}
