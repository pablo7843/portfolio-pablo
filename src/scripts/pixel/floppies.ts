// Sala de pruebas: un disquete por proyecto, precintado hasta que se desclasifica su ficha.
import { C, damp, wave, type Scene } from './kit';
const ICON = ['xwing', 'criatura', 'skull', 'bug', 'robot', 'key', 'cat', 'pulpo', 'torre', 'lock', 'foto', 'nota'];
export default function floppies(el: HTMLElement): Scene {
  const L = [...el.querySelectorAll<HTMLElement>('[data-anchor]')], small = el.clientWidth < 984, cols = small ? 6 : 12, gap = small ? 54 : 45; // 45: que quepan a 2x en un escritorio normal
  const open = L.map(() => false), up = L.map(() => 0), jump = L.map(() => 0), spots: Record<string, number[]> = {};
  const w = cols * gap + 4, h = small ? 176 : 96;
  return {
    w, h, spots,
    on(type, d) { if (type === 'declassified') { open[d.index] = true; jump[d.index] = 1; } },
    draw(p, { t, dt, W, ox, active, hot }) {
      for (let r = 0; r < L.length / cols; r++) { const y = 78 + r * 84; p.r(-ox, y, W, 9, '#5a3717'); p.r(-ox, y, W, 2, C.a); p.r(-ox, y + 7, W, 2, '#2b190b'); for (let x = -ox; x < W; x += 54) p.r(x + 4, y + 9, 5, 5, '#2b190b'); }
      L.forEach((l, i) => {
        const id = l.dataset.anchor!, on = id === hot || id === active, acc = l.dataset.accent!, icon = ICON[Number(l.dataset.art)]; up[i] = damp(up[i], on ? 1 : 0, 9, dt); jump[i] = Math.max(0, jump[i] - dt * 0.9);
        const x = 7 + (i % cols) * gap, y = Math.round(34 + Math.floor(i / cols) * 84 - up[i] * 5 - Math.abs(Math.sin(jump[i] * Math.PI * 3)) * 12 * jump[i]);
        if (up[i] > 0.1) for (let j = 0; j < 12; j += 2) p.dots(x + 21 - 14 - j, y + 42 - j, 28 + j * 2, 1, acc, 4);
        p.box(x, y, 42, 43, acc, '#ffffff66', '#00000055'); p.r(x, y, 1, 1, '#07110c'); p.r(x + 38, y, 4, 1, C.k); p.r(x + 41, y, 1, 4, C.k); p.dots(x + 1, y + 30, 40, 12, '#00000022');
        p.r(x + 9, y + 1, 25, 13, C.k); p.r(x + 10, y + 1, 23, 12, C.s); p.r(x + 10, y + 1, 23, 1, C.w); p.r(x + 25, y + 3, 5, 8, C.k); p.r(x + 2, y + 38, 3, 3, C.k); p.r(x + 37, y + 38, 3, 3, C.k);
        p.r(x + 5, y + 17, 32, 25, C.k); p.r(x + 6, y + 18, 30, 24, '#ece6cf'); p.r(x + 6, y + 18, 30, 3, acc);
        if (open[i]) p.spr(icon, x + 21 - (icon === 'robot' ? 7 : icon === 'xwing' ? 8 : 5), y + (icon === 'robot' ? 21 : 22), { col: C.k }); else p.tc('?', x + 21, y + 22, C.k);
        // Precinto en diagonal; al desclasificar queda un sello verde y se ve lo que guardaba
        const en = document.documentElement.lang === 'en';
        if (open[i]) { p.r(x + 6, y + 34, 30, 8, '#0c8a3b'); p.tc(en ? 'OPEN' : 'LIBRE', x + 21, y + 36, C.w); }
        else { for (let j = -2; j < 46; j++) p.r(x + j - 1, y + 29 - Math.floor(j / 9), 1, 9, (j + 90) % 6 < 3 && (j < 4 || j > 38) ? C.y : '#c01c2f'); const s = en ? 'SECRET' : 'SECRETO'; for (let j = 0; j < s.length; j++) { const q = 21 - s.length * 2 + j * 4; p.t(s[j], x + q, y + 31 - Math.floor(q / 9), C.w); } }
        if (open[i] && jump[i] > 0) for (let j = 0; j < 8; j++) p.r(x + 21 + Math.cos(j * 0.8) * (1 - jump[i]) * 40, y + 20 + Math.sin(j * 0.8) * (1 - jump[i]) * 30, 2, 2, j % 2 ? C.n : C.y);
        spots[id] = [x, y, 42, 43];
      });
      // Polilla de luz: un gusanito recorre la mesa
      const wx = (t * 9) % (W + 30) - 15 - ox; p.spr('worm', wx, 72 + (small ? 84 : 0) + wave(t * 4) * 0, { col: '#7fd69a' });
    },
  };
}
