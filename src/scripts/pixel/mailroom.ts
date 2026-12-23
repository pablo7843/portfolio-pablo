// PHISHING.EXE: la cinta del correo. Lo real va al buzón; la estafa, a la trituradora.
import { C, damp, wave, type Scene } from './kit';
export default function mailroom(el: HTMLElement): Scene {
  const w = el.clientWidth > 700 ? 312 : 190, h = 58, F = 48; let q = 9, kind = '', right = true, x = -20;
  return {
    w, h, on(type, d) { if (type !== 'mail') return; if (d.next) { x = -20; q = 9; kind = ''; } else { q = 0; right = d.ok; kind = d.scam ? 'scam' : 'real'; } },
    draw(p, { t, dt, W, ox }) {
      const L = -ox, c = w / 2, A = c - 58, B = c + 46; q += dt; x = damp(x, 0, 5, dt);
      p.r(L, 0, W, h, '#081722'); for (let i = L; i < W; i += 16) p.r(i, 0, 1, F, '#0c2130'); p.r(L, F - 2, W, 1, '#12304a');
      p.r(L, F, W, 6, C.k); for (let i = L - (t * 14 % 8); i < W; i += 8) p.r(i, F + 1, 4, 4, C.J); p.r(L, F + 6, W, h, '#050d14');
      // Trituradora a la izquierda, buzón a la derecha
      p.box(A - 14, 14, 30, 34, '#8f1d2f', C.r, '#5a1020'); p.r(A - 10, 18, 22, 7, C.k); for (let i = 0; i < 5; i++) p.r(A - 9 + i * 4 + wave(t * 6 + i), 19 + (i % 2) * 2, 2, 3, C.s); p.spr('skull', A - 5, 31, { col: C.y });
      p.box(B, 14, 30, 34, '#1f7a44', C.n, '#16432a'); p.r(B + 4, 20, 22, 4, C.k); p.spr('mail', B + 8, 32, { col: C.L }); p.r(B + 28, 6, 2, 10, C.s); p.r(B + 23, 6, 6, 4, kind === 'real' && q < 2 ? C.n : C.r);
      // El analista, con lupa
      p.spr('hacker', L + 14, F - 25); p.r(L + 21, F - 20, 2, 2, C.n); p.r(L + 25, F - 20, 2, 2, C.n); p.disc(L + 40, F - 14, 4, C.k); p.disc(L + 40, F - 14, 3, C.c); p.line(L + 36, F - 11, L + 33, F - 8, C.a);
      // Carta: entra, se examina y sale volando a su sitio
      const go = Math.min(1, q / .5), to = kind === 'scam' ? A - 5 : B + 8, ex = kind ? c - 7 + (to - c + 7) * go : c - 7 + x * 6, ey = kind ? F - 9 - Math.sin(go * Math.PI) * 26 - go * 14 : F - 9;
      if (!kind || go < 1) { p.spr('envelope', ex, ey); if (!kind) { p.frame(c - 12, F - 14, 23, 17, wave(t * 2) ? C.c : C.C); p.r(c - 11, F - 13 + t * 9 % 15, 21, 1, C.c); } }
      if (kind && q > .5 && q < 1.6) for (let i = 0; i < 9; i++) p.r(to + 6 + Math.cos(i) * (q - .5) * 26, 24 + Math.sin(i * 1.7) * (q - .5) * 20 + (kind === 'scam' ? (q - .5) * 18 : 0), 2, 3, kind === 'scam' ? C.w : C.n);
      if (kind) { const s = right ? 'OK' : 'NO!'; p.tc(s, c + 2, 14 - Math.min(4, q * 12), right ? C.n : C.r, 3); }
    },
  };
}
