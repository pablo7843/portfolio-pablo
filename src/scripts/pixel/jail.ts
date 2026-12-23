// 404: esta vez lo han pillado. Menos mal que el gato tiene la llave.
import { C, wave, type Scene } from './kit';
export default function jail(): Scene {
  return {
    w: 200, h: 92,
    draw(p, { t, W, ox }) {
      p.r(-ox, 0, W, 92, '#14281e'); for (let y = 0, n = 0; y < 78; y += 7, n++) { p.r(-ox, y, W, 1, '#0d1c14'); for (let x = -ox + (n % 2) * 8; x < W; x += 16) p.r(x, y, 1, 7, '#0d1c14'); } p.r(-ox, 78, W, 14, '#24362d'); p.r(-ox, 78, W, 1, C.S);
      p.r(58, 8, 84, 70, C.k); p.r(60, 10, 80, 68, '#0a120e'); p.box(90, 15, 20, 14, '#1f3f6f', '#3b6cab'); p.r(99, 15, 1, 14, C.k); p.r(95, 19, 3, 3, '#dfe8c8');
      p.r(62, 64, 22, 3, C.a); p.r(62, 67, 2, 11, C.b); p.r(81, 67, 2, 11, C.b);
      const c = t * 9 % 76, x = c < 38 ? 86 + c : 162 - c; p.spr(wave(t * 4) ? 'run1' : 'run2', x, 61, { flip: c >= 38 });
      for (let i = 60; i < 140; i += 9) { p.r(i, 10, 3, 68, C.S); p.r(i, 10, 1, 68, C.s); } p.r(60, 40, 80, 3, C.S); p.box(118, 37, 12, 12, C.a, C.A, C.b); p.r(123, 41, 2, 4, C.k);
      p.box(8, 14, 38, 20, C.k, C.r); p.tc('404', 27, 19, wave(t * 2) ? C.r : C.R, 2);
      const l = wave(t * 3); p.r(164, 20, 12, 3, C.k); p.r(165, 14, 10, 6, l ? C.r : C.c); for (let y = 24; y < 78; y += 2) p.dots(170 - (y - 18) * 0.4, y, (y - 18) * 0.8, 1, l ? '#6a1f2c' : '#1f4a6a', 3);
      const cx = 150 + Math.sin(t * 0.6) * 12, f = Math.cos(t * 0.6) > 0; p.spr('cat', cx, 71, { flip: f }); p.spr('key', f ? cx + 11 : cx - 10, 74, { col: C.y });
    },
  };
}
