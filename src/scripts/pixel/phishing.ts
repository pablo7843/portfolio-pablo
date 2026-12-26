// Contacto: «phishing» literal. Al enviar un mensaje, el anzuelo sube con la carta.
import { C, damp, rng, wave, type Scene } from './kit';
export default function phishing(el: HTMLElement): Scene {
  const R = rng(9), fish = Array.from({ length: 9 }, () => [R(), R(), 0.5 + R(), R() > 0.5] as const); let up = 0, until = 0;
  return {
    w: el.clientWidth > 700 ? 300 : 200, h: 104,
    on(type) { if (type === 'happy') until = performance.now() + 6000; },
    draw(p, { t, dt, W, ox, light }) {
      const sea = 46, L = -ox; up = damp(up, performance.now() < until ? 1 : 0, 2.5, dt);
      p.r(L, 0, W, sea, light ? '#cfe0d4' : '#06100b'); if (!light) for (let i = 0; i < 40; i++) p.r(L + (i * 53 + 7) % W, (i * 29) % 40, 1, 1, wave(t + i) ? '#4eae6a' : '#1d4a31'); p.disc(L + W - 40, 18, 9, light ? '#fff3b8' : '#dfe8c8'); if (!light) p.disc(L + W - 37, 16, 7, '#06100b');
      ['#0d3a4a', '#0b2f3f', '#092432', '#071a26'].forEach((c, i) => { p.r(L, sea + i * 15, W, 16, c); if (i) p.dots(L, sea + i * 15 - 2, W, 2, c); });
      for (let x = L; x < W; x += 8) p.r(x + Math.floor(t * 4) % 8, sea + wave(t * 2 + x / 8), 4, 1, C.c);
      fish.forEach(([x, y, v, f]) => { const q = (x * W + t * 12 * v * (f ? 1 : -1) + W * 50) % (W + 20) - 10 + L; p.spr('fish', q, sea + 10 + y * 40, { flip: !!f }); });
      for (let i = 0; i < 8; i++) p.t(String(i % 2), L + (i * 61 + 20) % W, sea + 50 - (t * 7 + i * 13) % 46, '#1f5f8f');
      const bx = 60, by = sea - 21 + wave(t * 1.2); // barca y pescador
      p.spr('hacker', bx - 6, by - 6); p.r(bx + 2, by - 1, 2, 2, C.n); p.r(bx + 5, by - 1, 2, 2, C.n); p.r(bx - 20, by + 14, 46, 9, C.k); p.r(bx - 19, by + 14, 44, 2, C.a); p.r(bx - 17, by + 16, 40, 4, '#8a5a2b'); p.r(bx - 13, by + 20, 32, 2, '#5a3717'); p.t('ROOT', bx - 10, by + 16, C.A);
      p.line(bx + 10, by + 9, bx + 48, by - 14, C.B); const hy = damp(sea + 34, by + 2, 99 * up, 1) * up + (sea + 34 + Math.sin(t) * 3) * (1 - up); p.line(bx + 48, by - 14, bx + 48, hy, C.s); p.r(bx + 47, hy, 1, 5, C.w); p.r(bx + 44, hy + 5, 4, 1, C.w); p.r(bx + 44, hy + 3, 1, 2, C.w); p.spr('envelope', bx + 42, hy + 6);
      if (up > 0.6) { p.r(bx + 60, by - 12, 63, 11, C.k); p.t(document.documentElement.lang === 'en' ? '+1 MESSAGE :' : '+1 MENSAJE :', bx + 63, by - 9, C.n); }
    },
  };
}
