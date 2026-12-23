// Conocimientos: un servidor por categoría. El hacker sube por la escalera hasta el que estás leyendo.
import { C, damp, wave, type Scene } from './kit';
export default function rack(el: HTMLElement): Scene {
  const L = [...el.querySelectorAll<HTMLElement>('[data-anchor]')], ids = L.map(l => l.dataset.anchor!);
  const out = ids.map(() => 0); let y = 150;
  const spots: Record<string, number[]> = {};
  return {
    w: 156, h: 196, spots,
    draw(p, { t, dt, W, ox, active, hot }) {
      // Suelo técnico y pared
      p.r(-ox, 0, W, 196, '#07110c'); for (let x = -ox; x < W; x += 16) p.r(x, 0, 1, 180, '#0c1a13'); for (let j = 12; j < 180; j += 24) p.r(-ox, j, W, 1, '#0c1a13');
      p.r(-ox, 180, W, 16, '#12241a'); p.r(-ox, 180, W, 1, C.G); for (let x = -ox - 4; x < W; x += 20) p.r(x, 181, 1, 15, '#0a160f');
      for (let i = 0; i < 9; i++) { const x = -ox + (i * 47 + 9) % W, l = (t * (14 + i * 3) + i * 40) % 220; for (let j = 0; j < 5; j++) p.t(String((i * 7 + j * 3 + Math.floor(t * 3)) % 2), x, l - j * 7, j ? '#12301f' : '#1f7a44'); }
      // Armario
      p.box(36, 6, 92, 176, '#0b1410', C.S); p.r(40, 10, 84, 168, '#050a07'); for (let j = 14; j < 176; j += 6) { p.r(38, j, 1, 2, C.S); p.r(125, j, 1, 2, C.S); }
      p.box(42, 12, 80, 14, '#1b2822', C.S); p.r(46, 15, 58, 8, C.k); const msg = `  RACK 0${Math.max(1, ids.indexOf(active ?? '') + 1)}/0${ids.length}  PC//SEC  ONLINE`, k = Math.floor(t * 4) % msg.length; p.t((msg + msg).slice(k, k + 14), 48, 17, C.A);
      [C.n, C.A, C.r].forEach((c, i) => p.r(108 + i * 4, 18, 2, 2, wave(t * (i + 1)) ? c : C.e));
      ids.forEach((id, i) => {
        const on = id === active || id === hot, acc = L[i].dataset.accent!; out[i] = damp(out[i], on ? 1 : 0, 10, dt);
        const x = Math.round(42 - out[i] * 12), yy = 30 + i * 30, w = 80;
        if (out[i] > 0.05) { p.r(x + w, yy + 3, 42 - x, 20, '#0d1712'); p.r(x + w, yy + 5, 42 - x, 1, C.S); p.r(x + w, yy + 20, 42 - x, 1, C.S); }
        p.box(x, yy, w, 26, on ? '#3a5a4b' : '#25382f', on ? '#7fb79b' : '#41604f', '#16241d'); p.r(x + 1, yy + 1, 3, 24, acc); p.r(x - 2, yy + 7, 3, 12, C.k); p.r(x - 1, yy + 8, 1, 10, C.A); p.r(x + w - 1, yy + 7, 3, 12, C.k); p.r(x + w, yy + 8, 1, 10, C.A);
        p.r(x + 7, yy + 4, 41, 9, C.k); p.t(L[i].textContent!.trim().slice(0, 10), x + 8, yy + 6, on ? acc : '#4eae6a');
        for (let j = 0; j < 9; j++) p.r(x + 7 + j * 4, yy + 17, 3, 5, '#0a120e');
        if (i === 0) for (let j = 0; j < 4; j++) { p.box(x + 49 + j * 7, yy + 4, 6, 18, '#101c17', C.S); p.r(x + 51 + j * 7, yy + 18, 2, 1, wave(t * 5 + j) ? C.n : C.e); }
        if (i === 1) for (const j of [0, 1]) { p.disc(x + 55 + j * 15, yy + 13, 6, C.k); const a = t * (on ? 14 : 5); for (const q of [0, 2.1, 4.2]) p.line(x + 55 + j * 15, yy + 13, x + 55 + j * 15 + Math.cos(a + q) * 5, yy + 13 + Math.sin(a + q) * 5, C.s); }
        if (i === 2) { for (let j = 0; j < 3; j++) { const b = x + 50 + j * 9; p.r(b, yy + 6, 7, 15, acc); for (const q of [6, 11, 16]) { p.r(b, yy + q, 7, 1, C.w); p.r(b, yy + q + 4, 7, 1, C.B); } p.r(b + 5, yy + 8 + (Math.floor(t * 6 + j) % 3) * 5, 1, 1, C.n); } }
        if (i === 3) { p.r(x + 49, yy + 4, 27, 18, C.k); for (let j = 0; j < 26; j++) { const q = (j + Math.floor(t * 16)) % 26, v = q === 8 ? -5 : q === 10 ? 5 : q === 9 ? -2 : 0; p.r(x + 50 + j, yy + 13 + v, 1, 1, C.r); } }
        if (i === 4) p.spr(wave(t * 2) ? 'skull' : 'shield', x + 57, yy + 7, { col: on ? acc : '#8f3a44' });
        spots[id] = [x, yy, w, 26];
      });
      // Escalera y hacker
      for (const x of [134, 146]) p.r(x, 20, 2, 161, C.b); for (let j = 24; j < 178; j += 8) p.r(136, j, 10, 2, C.B);
      const goal = 30 + Math.max(0, ids.indexOf(active ?? '')) * 30 + 6; const mv = Math.abs(goal - y) > 1; y = damp(y, goal, 3.4, dt); p.spr('back', 134, y + (mv ? wave(t * 9) : 0), { flip: mv && !!wave(t * 6) });
      // Cable por el suelo y gato
      p.line(-ox, 188, 34, 188, C.G); p.r(34, 182, 1, 6, C.G); p.spr('cat', 8 + Math.sin(t * 0.3) * 14 - 8, 173 + 0, { flip: Math.cos(t * 0.3) > 0 });
    },
  };
}
