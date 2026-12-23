// Impresora matricial: el cabezal sigue a la letra que se está imprimiendo (data-head, de 0 a 1; vacío = parada).
import { C, wave, type Scene } from './kit';
export default function printer(el: HTMLElement): Scene {
  return {
    w: 180, h: 46,
    draw(p, { t, W, ox }) {
      const L = -ox, on = !!el.dataset.head, q = Number(el.dataset.head) || 0, x0 = L + 14, w = W - 28;
      p.r(L, 0, W, 9, '#f2f0e0'); for (let i = 0; i < 9; i += 6) { p.r(L + 4, i + 1, 3, 3, C.S); p.r(L + W - 7, i + 1, 3, 3, C.S); } // papel que sale
      p.box(L + 2, 7, W - 4, 36, '#c9cdbd', C.w, '#8c917f'); p.r(x0 - 4, 11, w + 8, 12, C.k); p.r(x0 - 4, 16, w + 8, 1, C.s); p.r(x0 - 4, 11, w + 8, 1, '#3a4a40');
      const hx = x0 + q * (w - 16); p.box(hx, 12, 16, 10, C.S, C.s, C.k); p.r(hx + 6, 10, 4, 3, on && wave(t * 24) ? C.y : C.k); if (on) p.r(hx + 7 + wave(t * 30), 9, 1, 1, C.w);
      for (let i = 0; i < 9; i++) p.r(L + 12 + i * 5, 28, 3, 9, '#9ea38f'); // rejilla
      p.r(L + W - 16, 28, 4, 4, on ? (wave(t * 6) ? C.n : C.G) : C.n); p.r(L + W - 24, 28, 4, 4, on ? C.a : C.b); p.r(L + W - 16, 35, 4, 2, C.S); p.r(L + W - 24, 35, 4, 2, C.S); p.t('PCSEC LX-80', L + W / 2 - 22, 31, '#4d5548');
      p.r(L + 8, 43, 12, 3, C.k); p.r(L + W - 20, 43, 12, 3, C.k);
    },
  };
}
