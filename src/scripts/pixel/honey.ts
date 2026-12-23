// Honeypot: robots y curiosos huelen la miel, se acercan y se quedan pegados.
import { C, wave, type Scene } from './kit';
export default function honey(): Scene {
  const WHO = ['bug', 'robot', 'virus', 'run1', 'worm', 'skull'];
  return {
    w: 200, h: 92,
    draw(p, { t, W, ox }) {
      const L = -ox, F = 78, c = 100; p.r(L, 0, W, F, '#0d1f15'); for (let y = 0, n = 0; y < F; y += 8, n++) { p.r(L, y, W, 1, '#0a1810'); for (let x = L + (n % 2) * 9; x < L + W; x += 18) p.r(x, y, 1, 8, '#0a1810'); } p.r(L, F, W, 14, '#24362d'); p.r(L, F, W, 1, C.S);
      p.box(c - 34, 6, 68, 13, C.k, C.r); p.tc('/ADMIN', c, 10, wave(t * 2) ? C.r : '#ff8a5c'); p.r(c - 24, 19, 1, 5, C.S); p.r(c + 24, 19, 1, 5, C.S);
      // Cola de visitantes por los dos lados
      for (let i = 0; i < 6; i++) { const q = (t * .09 + i / 6) % 1, s = i % 2 ? -1 : 1, d = W / 2 + 10 - 30, x = c + s * (30 + d * (1 - q)), y = F - 17 - Math.abs(Math.sin(t * 6 + i)) * 2; if (q < .9) p.spr(WHO[i], x - 8, WHO[i] === 'run1' ? F - 17 : y + 4, { flip: s > 0, col: [C.r, C.p, C.r, C.n, C.a, C.w][i] }); else { const z = (q - .9) / .1; p.spr(WHO[i], c + s * 30 * (1 - z) - 8, F - 30 - Math.sin(z * Math.PI) * 26, { flip: s > 0, col: [C.r, C.p, C.r, C.n, C.a, C.w][i] }); } }
      // Tarro
      p.box(c - 25, 36, 50, 42, '#d8932a', '#ffd76a', '#8a5414'); p.r(c - 21, 40, 3, 32, '#ffe9a8'); p.box(c - 28, 30, 56, 8, '#f0b43c', '#ffe9a8'); for (const [x, l] of [[-22, 11], [-9, 17], [6, 9], [17, 15]]) { const g = l + Math.sin(t * 1.2 + x) * 2; p.r(c + x, 37, 5, g, '#f0b43c'); p.r(c + x + 1, 37 + g, 3, 1, '#f0b43c'); }
      p.box(c - 16, 54, 32, 14, C.w, undefined, C.s); p.tc(document.documentElement.lang === 'en' ? 'HONEY' : 'MIEL', c, 58, C.b);
      for (let i = 0; i < 3; i++) { const a = t * 1.7 + i * 2.1; p.r(c + Math.cos(a) * 32, 28 + Math.sin(a * 1.6) * 7, 2, 2, C.y); p.r(c + Math.cos(a) * 32 + 1, 27 + Math.sin(a * 1.6) * 7, 1, 1, C.w); }
    },
  };
}
