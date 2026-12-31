// Sala de pruebas: un disquete por proyecto, precintado hasta que se desclasifica su ficha.
// El hacker recorre la mesa según pasa por la pantalla y, al elegir un proyecto, lo lleva a la lectora.
import { C, damp, wave, type P, type Scene } from './kit';
import { ICON, S } from './sprites';
import { passing } from './scroll';
const RED = '#c01c2f', X0 = 10, DW = 38, ROW = 98, TOP = 78, reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const icon = (p: P, art: number, cx: number, cy: number, col: string) => { const n = ICON[art], s = S[n]; p.spr(n, Math.round(cx - s[0].length / 2), Math.round(cy - s.length / 2), { col }); };

export default function floppies(el: HTMLElement): Scene {
  const L = [...el.querySelectorAll<HTMLElement>('[data-anchor]')], small = el.clientWidth < 984, cols = small ? 6 : 12, tight = small ? 44 : 40; // que quepan a 2x en un escritorio normal
  const w = X0 + cols * tight + (small ? 50 : 54), rows = Math.ceil(L.length / cols), h = rows * ROW + 2, art = L.map(l => Number(l.dataset.art)), acc = L.map(l => l.dataset.accent!);
  const cards = document.querySelectorAll<HTMLElement>('.flip-card'), up = L.map(() => 0), torn = L.map((_, i) => document.getElementById(`dcls-stamp-${i}`)?.classList.contains('hidden') === false ? 9 : -1), spots: Record<string, number[]> = {}; // torn: -1 precintado; si no, segundos desde que se rasga
  let s = -1, still = 0, pin = -1, was = '', top = 0, job: { i: number; carry: boolean } | null = null, disk = -1, load = 0;
  const choose = (i: number) => { if (reduced) { disk = i; load = 9; } else job = { i, carry: false }; };
  L.forEach((l, i) => l.addEventListener('click', () => choose(i)));
  return {
    w, h, spots,
    on(type, d) { if (type === 'declassified') { if (torn[d.index] < 0) torn[d.index] = reduced ? 9 : 0; choose(d.index); } },
    draw(p, { t, dt, W, ox, active, hot }) {
      const en = document.documentElement.lang === 'en', b = el.getBoundingClientRect(), len = W + 24; // cada mesa mide len: al acabar una, sale por la derecha y entra en la de abajo
      const gap = Math.max(tight, Math.min(56, Math.floor((W - 64) / cols))), X = Math.round((W - cols * gap - 44) / 2) - ox; // si sobra ancho, se reparten
      const at = (i: number) => Math.floor(i / cols) * len + X + (i % cols) * gap + ox + 12, reader = (rows - 1) * len + X + cols * gap + ox + 12;
      // Manda el scroll, salvo que se señale una ficha con la página quieta
      const moved = Math.abs(b.top - top) > 1; top = b.top; if (moved) pin = -1; else if (was && active !== was) pin = L.findIndex(l => l.dataset.anchor === active); was = active ?? '';
      const picked = L.findIndex(l => l.dataset.anchor === (hot ?? (reduced ? active : null))), now = picked >= 0 ? picked : job ? job.i : pin >= 0 ? pin : Math.round(passing(L.length, b.top, b.height, innerHeight));
      L.forEach((l, i) => l.classList.toggle('on', i === now));
      const goal = job?.carry ? reader : at(job ? job.i : now); if (s < 0) s = goal;
      const d = goal - s, step = Math.min(Math.abs(d), Math.min(job ? 700 : 420, Math.max(45, Math.abs(d) * 7)) * dt); s += Math.sign(d) * step; still = step > 0.2 ? 0 : still + dt;
      if (job && Math.abs(goal - s) < 1) { if (job.carry) { disk = job.i; load = 0; job = null; } else job.carry = true; }
      load += dt;

      for (let r = 0; r < rows; r++) { // mesa: tablero, canto y patas
        const y = TOP + r * ROW; p.r(-ox, y, W, 11, '#7a4c22'); p.r(-ox, y, W, 1, '#4a2c12'); for (let x = -ox + r * 17; x < W; x += 46) { p.r(x, y + 3, 26, 1, '#8f5c2c'); p.r(x + 19, y + 7, 31, 1, '#6a401b'); }
        p.r(-ox, y + 11, W, 2, C.a); p.r(-ox, y + 13, W, 5, '#5a3717'); p.r(-ox, y + 18, W, 2, '#2b190b');
      }
      L.forEach((l, i) => {
        const on = i === now; up[i] = damp(up[i], on ? 1 : 0, 9, dt); if (torn[i] >= 0 && b.bottom > b.height * 0.6) torn[i] += dt; // el precinto espera a que se vea la mesa
        const q = torn[i], hit = q > 0.75 && q < 0.85 ? 1 : 0, x = X + (i % cols) * gap, y0 = 34 + Math.floor(i / cols) * ROW, y = Math.round(y0 - up[i] * 6 + hit * 2);
        p.r(x + 2, y0 + 43, DW - 2, 3, '#4a2c12'); if (up[i] > 0.1) for (let j = 0; j < 10; j += 2) p.dots(x + 19 - 12 - j, y0 - 8 - j, 24 + j * 2, 1, acc[i], 4);
        p.box(x, y, DW, 43, acc[i], '#ffffff66', '#00000055'); p.r(x + DW - 4, y, 4, 1, C.k); p.r(x + DW - 1, y, 1, 4, C.k); p.dots(x + 1, y + 30, DW - 2, 12, '#00000022');
        p.r(x + 8, y + 1, 23, 13, C.k); p.r(x + 9, y + 1, 21, 12, C.s); p.r(x + 9, y + 1, 21, 1, C.w); p.r(x + 22, y + 3, 5, 8, C.k);
        p.r(x + 4, y + 16, 30, 26, C.k); p.r(x + 5, y + 17, 28, 25, '#ece6cf'); p.r(x + 5, y + 17, 28, 2, acc[i]); icon(p, art[i], x + 19, y + 26.5, q > 0.75 ? '#0c5a2b' : C.k);
        const word = en ? 'SECRET' : 'SECRETO', tilt = (j: number) => 33 - Math.floor(j / 19);
        if (q < 0.9) { // precinto entero, o partido en dos y cayendo
          const f = Math.max(0, q - 0.15), drop = f * f * 90, half = Math.floor(DW / 2);
          for (let j = -1; j <= DW; j++) { const side = j < half ? -1 : 1, gapx = q < 0 ? 0 : side * (2 + f * 26), yy = y + tilt(j) + drop + (q < 0 ? 0 : Math.abs(j - half) * -f * 0.6), rag = q >= 0 && Math.abs(j - half) < 3 ? j & 1 : 0; if (yy > TOP + 12 + Math.floor(i / cols) * ROW) continue; const edge = j < 3 || j > DW - 4; p.r(x + j + gapx, yy + rag, 1, 8 - rag * 2, edge && j & 1 ? C.y : RED); if (!edge) p.r(x + j + gapx, yy + rag, 1, 1, '#e8596b'); }
          if (q < 0) for (let j = 0; j < word.length; j++) { const a = 19 - word.length * 2 + j * 4; p.t(word[j], x + a, y + tilt(a) + 2, C.w); }
        }
        if (q >= 0 && q < 1) for (let j = 0; j < 9; j++) { const a = j * 2.4, v = 14 + (j % 3) * 9; p.r(x + 19 + Math.cos(a) * v * q * 1.6, y + 36 - Math.abs(Math.sin(a)) * v * q * 2 + q * q * 46, 2, 1 + j % 2, j % 3 ? RED : C.y); }
        if (q > 0.6) { // sello: cae grande y se clava
          const k = Math.max(0, (0.75 - q) / 0.15), g = Math.round(k * 7), yy = y + 33 - Math.round(k * 16), txt = en ? 'OPEN' : 'LIBRE'; p.r(x + 5 - g, yy - (g >> 1), 28 + g * 2, 9 + g, '#0c8a3b'); p.frame(x + 5 - g, yy - (g >> 1), 28 + g * 2, 9 + g, '#7dffb0'); p.tc(txt, x + 19, yy + 2, C.w);
          if (q > 0.75 && q < 1.1) for (let j = 0; j < 8; j++) p.r(x + 19 + Math.cos(j * 0.8) * (q - 0.7) * 80, y + 37 + Math.sin(j * 0.8) * (q - 0.7) * 34, 2, 1, j % 2 ? C.n : C.y);
        }
        if (cards[i]?.hidden) p.r(x - 2, y, DW + 4, 44, '#050a07c0'); // no pasa el filtro
        spots[l.dataset.anchor!] = [x, y, DW, 43];
      });
      // Lectora: monitor encima de la disquetera
      const rx = X + cols * gap + 1, ry = (rows - 1) * ROW + 36, busy = disk >= 0 && load < 1.1, lit = disk >= 0 && !busy;
      p.box(rx, ry, 44, 32, '#c9cdbd', C.w, '#8c917f'); p.r(rx + 3, ry + 3, 38, 24, C.k); p.r(rx + 4, ry + 4, 36, 22, lit ? '#0d2a1a' : '#07150e');
      if (busy) { p.tc(en ? 'READING' : 'LEYENDO', rx + 22, ry + 9, C.A); p.r(rx + 8, ry + 18, 28, 3, '#143524'); p.r(rx + 8, ry + 18, Math.min(28, load / 1.1 * 28), 3, acc[disk]); }
      else if (lit) { icon(p, art[disk], rx + 22, ry + 13, acc[disk]); p.r(rx + 4, ry + 23, 36, 3, acc[disk]); if (load < 1.25) p.r(rx + 4, ry + 4, 36, 22, C.w); }
      else { p.t('>', rx + 8, ry + 12, C.n); if (wave(t * 2)) p.r(rx + 13, ry + 12, 3, 5, C.n); }
      for (let j = ry + 5; j < ry + 26; j += 3) p.r(rx + 4, j, 36, 1, '#00000033');
      p.box(rx - 1, ry + 31, 46, 14, '#aeb3a1', C.w, '#7d826f'); p.r(rx + 5, ry + 36, 26, 3, C.k); p.r(rx + 35, ry + 36, 4, 3, busy ? (wave(t * 14) ? C.y : C.b) : lit ? C.n : C.G); if (busy && load < 0.25) p.r(rx + 9, ry + 30 + load * 24, 18, 6 - load * 20, acc[disk]);
      if (small) p.spr('tetrisleep', rx + 12, TOP + 9 - S.tetrisleep.length);
      // Hacker, por delante de los disquetes
      const row = Math.min(rows - 1, Math.max(0, Math.floor(s / len))), hx = s - row * len - ox - 12 - 7, hy = row * ROW + TOP + 9 - 17, run = still < 0.12;
      p.r(hx + 2, hy + 16, 10, 2, '#4a2c12'); p.spr(run ? (wave(s / 7) ? 'run1' : 'run2') : 'back', hx, hy, { flip: run && d < 0 });
      if (job?.carry) { const y = hy - 10 + wave(s / 7); p.box(hx + 2, y, 11, 11, acc[job.i], '#ffffff66'); p.r(hx + 5, y + 1, 5, 3, C.s); p.r(hx + 4, y + 6, 7, 4, '#ece6cf'); }
      else if (!run && still > 0.6 && !reduced && !hot) p.dots(hx + 4, hy - 4 - wave(t * 3), 7, 2, acc[now], 2);
    },
  };
}
