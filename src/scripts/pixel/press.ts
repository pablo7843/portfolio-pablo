// Certificados: cadena de verificación. El sello solo cae sobre papeles auténticos.
import { C, wave, type Scene } from './kit';
export default function press(el: HTMLElement): Scene {
  const w = el.clientWidth > 700 ? 300 : 190;
  return {
    w, h: 80,
    draw(p, { t, W, ox }) {
      const m = Math.round(w / 2), gap = 64, d = t * 16, near = ((d % gap) + gap) % gap, hit = Math.max(0, 1 - Math.abs(near - 4) / 9);
      p.r(-ox, 0, W, 80, '#07110c'); for (let x = -ox; x < W; x += 20) p.r(x, 0, 1, 60, '#0e2018'); p.r(-ox, 8, W, 3, '#3a2a1c'); p.r(-ox, 8, W, 1, '#5a4028');
      for (let x = m - Math.ceil((m + ox) / gap + 1) * gap + near; x < W; x += gap) { p.box(x - 13, 33, 27, 21, '#f0ead2', '#ffffff', '#b5ab8a'); p.r(x - 7, 37, 14, 2, '#7a6a40'); p.r(x - 9, 42, 18, 1, '#b5ab8a'); p.r(x - 9, 45, 12, 1, '#b5ab8a'); if (x > m + 3) { p.disc(x + 7, 47, 4, C.G); p.r(x + 5, 47, 2, 2, C.L); p.r(x + 7, 45, 2, 3, C.L); } else p.t('?', x + 6, 45, C.R); }
      p.r(-ox, 54, W, 3, C.S); p.r(-ox, 57, W, 8, C.k); for (let x = -ox + d % 10; x < W; x += 10) p.r(x, 58, 5, 1, C.S); for (let x = -ox + 8; x < W; x += 26) { p.disc(x, 61, 3, C.S); p.r(x + Math.round(Math.cos(t * 2) * 2), 61 + Math.round(Math.sin(t * 2) * 2), 1, 1, C.w); p.r(x - 1, 65, 3, 15, '#24362d'); }
      const y = Math.round(8 + hit * 16); p.r(m - 3, 0, 7, y + 4, C.S); p.r(m - 2, 0, 1, y + 4, C.s); p.box(m - 15, y, 31, 9, C.r, '#ff8a97', C.R); p.box(m - 11, y + 9, 23, 3, C.G, C.n); if (hit > 0.6) for (const s of [-1, 1]) { p.r(m + s * 20, 36, 3, 1, C.y); p.r(m + s * 19, 31, 2, 2, C.y); }
      p.spr('back', m - 58, 38 - wave(t * 2)); p.box(m - 60, 50, 18, 5, '#24362d', C.S); p.spr('robot', m + 42, 18 + wave(t * 1.5)); p.r(m + 49, 0, 2, 18 + wave(t * 1.5), C.S);
      p.box(w - 52, 14, 46, 11, C.k, C.G); p.tc(hit > 0.4 ? 'VALID' : 'SCAN..', w - 29, 18, hit > 0.4 ? C.n : C.A);
    },
  };
}
