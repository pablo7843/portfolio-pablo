// Trayectoria: cada cajón es una etapa. El hacker, colgado de un cable, baja hasta el que lees, lo abre y saca la carpeta.
import { C, damp, wave, type P, type Scene } from './kit';
import { passing } from './scroll';
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const keep: Record<string, (p: P, x: number, y: number, t: number) => void> = {
  loteria(p, x, y, t) { // bombo
    p.r(x - 15, y + 24, 31, 2, C.b); p.r(x - 15, y + 8, 2, 17, C.b); p.r(x + 14, y + 8, 2, 17, C.b); p.r(x + 15, y + 11, 5, 2, C.A); p.r(x + 19, y + 8 + wave(t * 4) * 3, 2, 4, C.A);
    p.disc(x, y + 12, 12, C.a); p.disc(x, y + 12, 11, '#1a2f22'); for (let i = 0; i < 9; i++) { const a = t * 3 + i * 2.4, r = 3 + i % 3 * 3; p.r(x + Math.cos(a) * r - 1, y + 13 + Math.sin(a * 1.3) * r - 1, 3, 3, [C.w, C.r, C.y, C.c, C.n][i % 5]); }
    for (let i = 0; i < 4; i++) { const q = Math.cos(t * 1.5 + i * 0.8) * 11; p.line(x + q, y + 12 - Math.sqrt(121 - q * q), x + q, y + 12 + Math.sqrt(121 - q * q), C.A, 1); } p.r(x - 12, y + 12, 25, 1, C.A);
  },
  omega(p, x, y, t) { // mando y copa
    p.r(x + 12, y + 2, 11, 9, C.k); p.r(x + 13, y + 3, 9, 7, C.y); p.r(x + 10, y + 4, 2, 4, C.A); p.r(x + 23, y + 4, 2, 4, C.A); p.r(x + 16, y + 11, 3, 5, C.A); p.r(x + 13, y + 16, 9, 3, C.b); p.t('1', x + 16, y + 4, C.b);
    p.r(x - 23, y + 9, 31, 13, C.k); p.r(x - 22, y + 10, 29, 9, '#ff6b3d'); p.r(x - 22, y + 19, 8, 6, '#ff6b3d'); p.r(x - 1, y + 19, 8, 6, '#ff6b3d'); p.r(x - 19, y + 13, 7, 2, C.k); p.r(x - 17, y + 11, 2, 6, C.k); p.r(x + 2, y + 12, 2, 2, wave(t * 4) ? C.n : C.G); p.r(x - 2, y + 14, 2, 2, wave(t * 4 + 1) ? C.c : C.C); p.r(x - 9, y + 13, 4, 1, C.B);
  },
  xsi(p, x, y, t) { p.box(x - 17, y + 2, 35, 25, '#e9f2ec', C.w); p.r(x - 16, y + 3, 33, 5, C.G); [C.r, C.y, C.n].forEach((c, i) => p.r(x - 14 + i * 3, y + 5, 2, 2, c)); p.r(x - 14, y + 11, 12, 9, C.c); p.r(x - 14, y + 16, 12, 4, C.G); for (let i = 0; i < 4; i++) p.r(x + 2, y + 11 + i * 3, 6 + (i * 5 + Math.floor(t * 2)) % 8, 1, C.S); },
  ciber(p, x, y, t) { p.spr('shield', x - 11, y + 1, { col: C.r, k: 2 }); if (wave(t * 2)) p.spr('shield', x - 11, y + 1, { col: '#ff7a88', k: 2 }); },
  dam(p, x, y, t) { p.box(x - 9, y, 19, 29, '#1a1330', C.p); p.r(x - 7, y + 3, 15, 21, '#0c0820'); p.spr('robot', x - 7, y + 6 + wave(t * 3)); p.r(x - 1, y + 25, 3, 1, C.s); },
  daw(p, x, y, t) { p.spr('globe', x - 12, y + 3, { col: C.c, k: 2 }); p.r(x - 20, y + 9, 8, 7, C.k); p.t('</', x - 20, y + 10, C.A); p.r(x + 13, y + 9, 8, 7, C.k); p.t('/>', x + 14, y + 10, C.A); void t; },
};
export default function cabinet(el: HTMLElement): Scene {
  const L = [...el.querySelectorAll<HTMLElement>('[data-anchor]')], ids = L.map(l => l.dataset.anchor!), out = ids.map(() => 0), spots: Record<string, number[]> = {};
  const step = Math.floor(166 / ids.length), dh = Math.min(28, step - 4); // los cajones se reparten el alto del mueble
  const cards = [...document.querySelectorAll<HTMLElement>('[data-stage-item^="cabinet:"]')]; let y0 = 30, ang = 0, vel = 0, last = -1, read = 0;
  return {
    w: 156, h: 212, spots,
    draw(p, { t, dt, W, ox, active: picked, hot }) {
      // Encima de las fichas (móvil) manda el paso de la escena por la pantalla; al lado, la ficha que lees
      const b = el.getBoundingClientRect(), beside = reduced || cards[0]?.getBoundingClientRect().right <= b.left, active = hot ?? (beside ? picked : ids[Math.round(passing(ids.length, b.top, b.height, innerHeight))]);
      const now = Math.max(0, ids.indexOf(active ?? '')), goal = Math.min(177, 30 + now * step + dh / 2 - 4), was = y0; y0 = damp(y0, goal, 8, dt); const v = (y0 - was) / (dt || 1), there = Math.abs(goal - y0) < 5;
      if (there && last !== now) { if (last >= 0) vel += now % 2 ? 1.1 : -1.1; last = now; read = 0; } read = there ? read + dt : 0; // cada tirón mueve la lámpara
      if (!reduced) { vel += (-ang * 20 - vel * 0.8) * dt; ang += vel * dt; }
      p.r(-ox, 0, W, 212, '#0a1710'); for (let j = 0, n = 0; j < 194; j += 6, n++) { p.r(-ox, j, W, 1, '#0e2018'); for (let x = -ox + (n % 2) * 7; x < W; x += 14) p.r(x, j, 1, 6, '#0e2018'); }
      p.r(-ox, 194, W, 18, '#3a2413'); for (let j = 194; j < 212; j += 6) p.r(-ox, j, W, 1, '#54361c');
      // Ventana con persiana y luces de sirena
      p.box(-6, 14, 34, 44, '#123524', C.S); const s = wave(t * 3); p.r(-4, 16, 30, 40, s ? '#1f2c5f' : '#4f1a26'); for (let j = 18; j < 56; j += 4) p.r(-4, j, 30, 2, '#1d3529');
      const swing = ang + (reduced ? 0 : Math.sin(t * 1.3) * 0.03), lx = 134 + swing * 40; p.line(134, 0, lx, 40, C.k); p.r(lx - 9, 40, 19, 3, C.G); p.r(lx - 3, 43, 7, 2, C.y); for (let j = 0; j < 90; j += 2) p.dots(134 + swing * (46 + j) - 5 - j * 0.3, 46 + j, 10 + j * 0.6, 1, '#4a4a20', 4);
      p.box(44, 26, 72, 170, '#357055', '#6bb08d', '#1f4634'); p.dots(46, 28, 68, 166, '#31684f', 6);
      ids.forEach((id, i) => {
        out[i] = damp(out[i], i === now && there ? 1 : 0, 9, dt); const y = 30 + i * step;
        p.r(47, y, 66, dh + 2, C.k); p.r(48, y + 1, 64, dh, '#0c1a13');
      });
      const order = ids.map((_, i) => i).sort((a, b) => out[a] - out[b]);
      for (const i of order) {
        const o = out[i], g = Math.round(o * 5), y = 30 + i * step + Math.round(o * 9), x = 48 - g, w = 64 + g * 2, a = L[i].dataset.accent!;
        if (o > 0.05) { // carpetas y recuerdo que asoman
          for (let j = 0; j < 5; j++) p.r(x + 5 + j * 12, y - 6 * o + (j % 2), 11, 8, j % 2 ? '#e4d3a0' : C.a);
          p.c.save(); p.c.beginPath(); p.c.rect(0, 0, 200, y + 1); p.c.clip(); keep[ids[i]]?.(p, 80, Math.round(y + 4 - o * 30), t); p.c.restore();
        }
        p.box(x, y, w, dh, o > 0.4 ? '#4c9273' : '#3f7a5e', '#7cc4a0', '#24513d'); p.r(x + 1, y + 1, 3, dh - 2, a); p.box(80 - 25, y + 3, 50, 9, '#f0ead2', undefined, undefined, C.B); p.tc(L[i].textContent!.trim(), 80, y + 5, '#3a2a14'); p.box(68, y + dh - 9, 24, 5, C.a, C.A, C.b);
        spots[ids[i]] = [x, y, w, dh];
      }
      // Cajas y planta
      p.box(124, 172, 26, 24, '#9a6c35', '#c08c4a', '#6e4a20'); p.r(134, 173, 5, 22, '#c9a468'); p.spr('catsleep', 130, 167);
      p.box(8, 180, 16, 16, '#7a3b22', '#a5573a'); for (const [x, y] of [[14, 160], [8, 166], [20, 165], [12, 172], [17, 170]]) { p.r(x, y, 4, 9, C.G); p.r(x, y, 1, 9, '#46a06a'); }
      // Hacker colgado: trepa por el cable y, al llegar, tira del cajón y lee la carpeta
      const y = Math.round(y0), hx = 29, open = out[now], take = there ? Math.min(1, Math.max(0, read - 0.35) * 4) : 0; p.r(hx + 6, 0, 2, y + 2, C.k); p.r(hx + 6, 0, 1, y + 2, C.s); p.r(hx + 3, 0, 8, 3, C.S); p.r(hx + 5, 3, 4, 3, C.k);
      if (there) { p.spr('back', hx, y); const ax = 47 - Math.round(open * 5); p.r(hx + 11, y + 8, ax - hx - 11, 4, C.k); p.r(hx + 11, y + 9, ax - hx - 11, 2, C.H); p.r(ax - 1, y + 8, 3, 4, C.m); }
      else p.spr('climb', hx, y, { flip: !!wave(y0 / 6) });
      if (!there && v > 120) for (let j = 0; j < 3; j++) p.r(hx + 2 + j * 4, y - 4 - j * 3, 1, 3, C.A);
      if (take) { const f = Math.round(take * 12), a = L[now].dataset.accent!; p.box(hx - 9, y + 8 - f, 13, 12, C.a, C.A, C.b); p.r(hx - 8, y + 6 - f, 6, 3, C.a); p.r(hx - 7, y + 11 - f, 9, 6, '#f0ead2'); p.r(hx - 6, y + 12 - f, 7, 1, a); p.r(hx - 6, y + 14 - f, 5, 1, '#b5ab8a'); }
    },
  };
}
