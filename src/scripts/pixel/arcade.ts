// Sala arcade: guiño a los eventos gaming. Cinco recreativas que cargan su juego en la pantalla de abajo y un marcador con tus récords.
import { bake, C, wave, type P, type Scene } from './kit';
const O = '#ff6b3d', read = (k: string) => { try { return Number(localStorage.getItem(k)) || 0; } catch { return 0; } };
export default function arcade(el: HTMLElement): Scene {
  const big = el.clientWidth > 700, w = big ? 312 : 190, dy = big ? 0 : 33, h = 124 + dy, F = 100, en = document.documentElement.lang === 'en', c = w / 2;
  const X = big ? { fw: 18, run: 53, phish: 88, volley: 123, wall: 158, board: 188, vr: 196, omega: 260 } : { fw: 1, run: 30, phish: 59, volley: 88, wall: 117, board: 41, vr: -99, omega: 146 };
  let room: HTMLCanvasElement, key = 0, sel = 'fw';
  const machine = (p: P, x: number, name: string, a: string, b: string, d: string) => { p.box(x, 48, 28, 52, a, b, d); p.r(x + 2, 50, 24, 9, C.y); p.tc(name, x + 14, 52, C.R); p.r(x + 3, 61, 22, 17, C.k); p.r(x + 1, 80, 26, 5, b); p.r(x + 6, 77, 1, 3, C.s); p.r(x + 5, 76, 3, 2, C.r); p.r(x + 15, 81, 2, 2, C.y); p.r(x + 20, 81, 2, 2, C.n); p.r(x + 8, 88, 12, 8, d); p.r(x + 13, 90, 2, 3, C.y); };
  return {
    w, h,
    spots: { fw: [X.fw, 48 + dy, 28, 52], run: [X.run, 48 + dy, 28, 52], phish: [X.phish, 48 + dy, 28, 52], volley: [X.volley, 48 + dy, 28, 52], wall: [X.wall, 48 + dy, 28, 52], omega: [X.omega, 57 + dy, 44, 43] },
    on(type, d) { if (type === 'cabinet') sel = d.id; },
    draw(p, { t, W, ox, hot }) {
      const L = -ox;
      if (W !== key) { key = W; room = bake(W, h, q => {
        const F = 100 + dy; q.r(0, 0, W, F, '#160f2b'); for (let x = 0; x < W; x += 24) q.r(x, 0, 1, F, '#0f0a1e'); for (let y = 12; y < F; y += 22) q.r(0, y, W, 1, '#21183d'); q.r(0, F - 4, W, 4, '#2c1a55');
        q.r(0, F, W, h - F, '#0d0a1a'); for (let y = F, n = 0; y < h; y += 6, n++) for (let x = (n % 2) * 12; x < W; x += 24) q.r(x, y, 12, 6, '#1d1438');
      }); }
      p.img(room, L);
      for (let i = 0; i < W / 26; i++) p.r(L + 8 + i * 26, 3, 3, 2, [C.r, C.y, C.n, C.c][(i + Math.floor(t * 3)) % 4]); p.r(L, 2, W, 1, C.k); // guirnalda
      p.box(c - 52, 9, 104, 17, C.k, C.P); p.tc(en ? 'ARCADE ROOM' : 'SALA ARCADE', c, 13, Math.sin(t * 8) * Math.sin(t * 1.9) > .92 ? C.P : C.p, 2);
      p.c.save(); p.c.translate(0, dy);
      machine(p, X.fw, 'FW', C.P, C.p, '#2c1a55'); machine(p, X.run, 'RUN', '#a5482f', O, '#5a2415');
      for (let i = 0; i < 3; i++) p.r(X.fw + 4 + (t * (7 + i * 3) + i * 7) % 18, 64 + i * 5, 2, 2, i % 2 ? C.n : C.r); p.r(X.fw + 23, 61, 1, 17, C.c);
      const j = t * 1.3 % 1, ob = X.run + 23 - (t * 1.3 % 1) * 18; p.r(X.run + 3, 74, 22, 1, C.a); p.r(ob, 71, 2, 3, C.r); p.r(X.run + 8, 70 - Math.max(0, Math.sin((j - .45) * 6)) * 6, 3, 4, C.n);
      machine(p, X.phish, 'MAIL', '#1f5f8f', C.c, '#123a59'); const e = t * .8 % 1; p.spr('envelope', X.phish + 7, 64 + (e < .7 ? 0 : (e - .7) * 30), {}); if (e < .7) p.r(X.phish + 4, 63 + e * 13, 20, 1, C.n); p.r(X.phish + 3, 78, 22, 2, '#1f5f8f');
      machine(p, X.volley, 'VOLEY', '#8f1d2f', C.r, '#5a0f1d'); const vb = t * .9 % 2, vq = vb < 1 ? vb : 2 - vb; p.r(X.volley + 13, 70, 1, 8, C.w); p.r(X.volley + 3, 77, 22, 1, C.a); p.r(X.volley + 5, 73, 3, 4, C.n); p.r(X.volley + 20, 73, 3, 4, C.p); p.r(X.volley + 6 + vq * 15, 71 - Math.sin(vq * Math.PI) * 8, 2, 2, C.y);
      machine(p, X.wall, 'SPRAY', '#1f7a44', C.n, '#0d3a21'); p.r(X.wall + 4, 62, 20, 15, '#4a2620'); for (let y = 65; y < 77; y += 4) p.r(X.wall + 4, y, 20, 1, '#2b1612'); const sp = t * .5 % 1; p.r(X.wall + 6, 66, 2 + sp * 14, 2, C.n); p.r(X.wall + 9, 71, 2 + sp * 10, 2, C.p); p.r(X.wall + 7 + sp * 14, 64, 2, 2, C.w);
      for (const id of ['fw', 'run', 'phish', 'volley', 'wall'] as const) { if (hot === id) p.frame(X[id] + 3, 61, 22, 17, C.y); if (sel === id) { p.dots(X[id] - 4, 100, 36, 5, C.y, 2); p.frame(X[id] - 1, 47, 30, 54, wave(t * 3) ? C.y : C.A); } }
      // Marcador con tus récords
      const bw = big ? 72 : 108, by = big ? 32 : -4, rec: [string, string | number, string][] = [['FW', read('fw-best'), C.p], ['RUN', read('run-best'), O], ['MAIL', read('phish-best') + '/8', C.c], ['VOLEY', read('volley-wins'), C.r]];
      p.box(X.board, by, bw, big ? 40 : 25, C.k, C.S); p.tc(en ? 'YOUR BEST' : 'TUS MARCAS', X.board + bw / 2, by + 3, C.A); rec.forEach(([n, v, c], i) => p.t(`${n.padEnd(5)} ${v}`, X.board + 5 + (big ? 0 : i % 2 * 54), by + 11 + (big ? i : i >> 1) * 7, c));
      if (big) p.r(X.board + 34, 72, 3, 12, C.S);
      // Realidad virtual (en móvil no cabe)
      const v = X.vr, s = Math.round(Math.sin(t * 2) * 2); if (big) { p.r(v - 6, F - 1, 28, 2, C.c); p.spr('back', v + 1, F - 18); p.r(v + 4, F - 15, 8, 4, C.k); p.r(v + 5, F - 14, 6, 2, wave(t * 2) ? C.c : C.w); p.r(v - 4 + s, F - 14 + s, 3, 4, C.k); p.r(v - 3 + s, F - 13 + s, 1, 1, C.c); p.r(v + 17 + s, F - 12 - s, 3, 4, C.k); p.r(v + 18 + s, F - 11 - s, 1, 1, C.r); }
      // Mostrador del evento
      const o = X.omega; p.r(o + 2, 58, 2, 42, C.S); p.r(o + 40, 58, 2, 42, C.S); p.box(o, 56, 44, 13, C.k, O); p.tc('OMEGA', o + 22, 60, O); p.box(o + 2, 84, 40, 16, O, '#ff9a72', '#a5482f'); p.spr('trophy', o + 6, 74, { col: C.y }); p.r(o + 23, 79, 15, 5, C.k); p.r(o + 24, 80, 13, 3, C.s); p.r(o + 26, 81, 3, 1, C.k); p.r(o + 33, 81, 2, 1, C.r); p.tc('GG', o + 22, 90, C.k);
      p.spr('cat', L + W - 20 - Math.round(Math.sin(t * .4) * 5), F + 6); p.c.restore();
    },
  };
}
