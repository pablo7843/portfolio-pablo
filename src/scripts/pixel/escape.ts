// HUIDA.EXE: el encapuchado corre por la ciudad. Un solo botón: saltar.
import { C, skyline, wave, type Scene } from './kit';
import { jump, score, speed, start, step } from './runner';
import { pf } from '../probe';
import { sfx } from '../sfx';
export default function escape(el: HTMLElement): Scene {
  const small = el.clientWidth < 700, w = small ? 184 : 312, h = 140, F = 118, PX = 40, en = document.documentElement.lang === 'en';
  let G = { ...start(), on: false }, over = false, best = 0, lock = 0, key = 0, sky: HTMLCanvasElement, pop = 0;
  try { best = Number(localStorage.getItem('run-best')) || 0; } catch { /* sin almacenamiento */ }
  const go = () => { if (G.on) { if (jump(G)) sfx('jump'); } else if (performance.now() > lock) { G = start(); over = false; sfx('coin'); } };
  return {
    w, h, down: go,
    key(code) { if (!['Space', 'Enter', 'ArrowUp'].includes(code)) return false; go(); return true; },
    draw(p, { t, dt, W, ox }) {
      if (W !== key) { key = W; sky = skyline(W, h, F, false, 33, 'night'); }
      const L = -ox, ev = step(G, dt), n = score(G); pop = Math.max(0, pop - dt);
      if (ev === 'llave') { sfx('coin'); pop = .5; }
      if (ev === 'fin') { over = true; lock = performance.now() + 600; sfx('hit'); if (n > best) { best = n; try { localStorage.setItem('run-best', String(n)); } catch { /* sin almacenamiento */ } } if (n >= 300) { pf('win', { id: 'runner' }); pf('happy'); } }
      const off = G.dist * .12 % W; p.img(sky, L - off); p.img(sky, L - off + W);
      p.disc(L + W * .78, 26, 9, '#dfe8c8'); p.disc(L + W * .78 + 4, 23, 7, '#07120c');
      p.r(L, F, W, h - F, '#0a140e'); p.r(L, F, W, 1, C.G); for (let x = L - G.dist % 18; x < L + W; x += 18) p.r(x, F + 11, 9, 1, C.a);
      for (const i of G.items) {
        const x = L + PX + i.x, y = F - i.hi, hh = i.hi - i.lo; if (x > L + W) continue;
        if (i.kind === 'dron') { p.spr('drone', x, y); for (let q = 0; q < i.lo; q += 2) p.dots(x + 7 - q / 4, y + 9 + q, 1 + q / 2, 1, '#7a1f2c', 3); }
        else if (i.kind === 'llave') p.spr('key', x, y + 2 + wave(t * 4), { col: C.y });
        else if (i.kind === 'valla') { p.r(x + 2, y, 2, hh, C.S); p.r(x + 14, y, 2, hh, C.S); p.r(x, y, 18, 6, C.w); for (let q = 0; q < 18; q += 6) p.r(x + q, y, 3, 6, C.r); }
        else { p.r(x, y, i.w, hh, C.k); for (let q = 0; q < hh - 1; q += 4) { p.r(x + 1, y + 1 + q, q % 8 ? 3 : 6, 3, '#a5432c'); p.r(x + (q % 8 ? 5 : 8), y + 1 + q, q % 8 ? 4 : 1, 3, '#a5432c'); } }
      }
      const y = F - 17 - G.y, run = G.on && !G.y ? wave(t * 11) : 1; p.spr(run ? 'run1' : 'run2', L + PX - 4, over ? F - 13 : y); if (over) p.t('X X', L + PX + 2, F - 24, C.r);
      if (pop) p.t('+25', L + PX, y - 8 - (0.5 - pop) * 16, C.y);
      if (G.on || over) { const cx = L + (over ? 6 : 2 + Math.sin(t * 2) * 3); p.spr('police', cx - 8, F - 7); p.r(cx + 4, F - 7, 2, 1, wave(t * 7) ? C.c : C.r); p.r(cx + 6, F - 7, 2, 1, wave(t * 7) ? C.r : C.c); }
      p.r(L, 0, W, 13, '#07120c'); p.t(`${String(n).padStart(4, '0')} M`, L + 5, 4, C.w); p.t(`MAX ${best}`, w / 2 - 14, 4, C.c); p.spr('key', L + W - 34, 4, { col: C.y }); p.t(String(G.keys), L + W - 18, 4, C.y);
      if (!G.on) { const c = w / 2; p.dots(L, 13, W, h - 13, '#000000'); p.box(c - 74, 28, 148, 68, C.k, '#ff6b3d'); p.tc(over ? (en ? 'BUSTED' : 'TE HAN PILLADO') : en ? 'ESCAPE.EXE' : 'HUIDA.EXE', c, 36, over ? C.r : '#ff6b3d', 2); p.tc(over ? `${n} M` : en ? 'JUMP WALLS, NOT UNDER DRONES' : 'SALTA MUROS, NO BAJO DRONES', c, 55, C.w); p.spr('run1', c - 26, 64); p.spr('police', c + 6, 72); if (wave(t * 2)) p.tc(en ? '> CLICK OR SPACE <' : '> PULSA O ESPACIO <', c, 86, C.y); }
    },
  };
}
