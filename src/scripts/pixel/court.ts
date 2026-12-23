// VÓLEY.EXE: partido en la azotea contra un robot. Las reglas están en volley.ts.
import { C, skyline, wave, type Scene } from './kit';
import { BR, FLOOR as F, GOAL, jump, landing, NET, start, step } from './volley';
import { pf } from '../probe';
import { sfx } from '../sfx';
export default function court(el: HTMLElement): Scene {
  const small = el.clientWidth < 700, w = small ? 184 : 312, h = 140, en = document.documentElement.lang === 'en';
  let W0 = w, wins = 0, over = false, lock = 0, tx = w / 4, dir = 0, lastMx = -99, key = 0, sky: HTMLCanvasElement, flash = '', ft = 0, trail: number[][] = [];
  try { wins = Number(localStorage.getItem('volley-wins')) || 0; } catch { /* sin almacenamiento */ }
  let G = { ...start(w, wins), on: false };
  const begin = () => { if (performance.now() < lock) return; G = start(W0, wins); tx = W0 / 4; dir = 0; over = false; flash = ''; sfx('coin'); }, up = () => { if (jump(G)) sfx('jump'); };
  el.addEventListener('keyup', e => { if (e.code === (dir < 0 ? 'ArrowLeft' : 'ArrowRight')) { dir = 0; tx = G.p[0].x; } });
  return {
    w, h, ox: () => 0,
    down(x, y) { if (!G.on) return begin(); dir = 0; tx = x; if (y < F - 14) up(); }, // abajo del todo solo mueve
    key(code) {
      if (code === 'ArrowLeft' || code === 'ArrowRight') { dir = code === 'ArrowLeft' ? -1 : 1; return true; }
      if (['Space', 'Enter', 'ArrowUp'].includes(code)) { if (G.on) up(); else begin(); return true; } return false;
    },
    draw(p, { t, dt, W, mx }) {
      W0 = W; if (G.W !== W) G = { ...start(W, wins), on: G.on };
      if (mx !== lastMx) { lastMx = mx; if (G.on && mx > -20 && mx < W + 20) { dir = 0; tx = mx; } } if (dir) tx = dir < 0 ? 0 : W;
      ft = Math.max(0, ft - dt);
      for (const e of step(G, dt, tx)) {
        if (e === 'golpe') sfx('blip'); if (e === 'toques') { flash = en ? '4 TOUCHES!' : '4 TOQUES!'; ft = 1; }
        if (e === 'punto' || e === 'contra') { if (!ft) flash = e === 'punto' ? (en ? 'POINT!' : 'PUNTO!') : (en ? 'ROBOT POINT' : 'PUNTO ROBOT'); ft = 1; sfx(e === 'punto' ? 'coin' : 'bad'); trail = []; }
        if (e === 'gana' || e === 'pierde') { over = true; lock = performance.now() + 900; if (e === 'gana') { wins++; try { localStorage.setItem('volley-wins', String(wins)); } catch { /* sin almacenamiento */ } pf('happy'); sfx('win'); } else sfx('hit'); }
      }
      if (W !== key) { key = W; sky = skyline(W, h, F - 8, false, 21, 'night'); }
      p.img(sky); p.disc(W * .5, 30, 8, '#dfe8c8'); p.disc(W * .5 + 4, 27, 6, '#07120c');
      // Azotea y pista
      p.r(0, F - 8, W, h, '#12261b'); p.r(0, F - 8, W, 1, '#1f4a33'); p.r(6, F - 4, W - 12, 10, '#a5482f'); p.r(6, F - 4, W - 12, 1, C.w); p.r(6, F + 5, W - 12, 1, C.w); p.r(6, F - 4, 1, 10, C.w); p.r(W - 7, F - 4, 1, 10, C.w);
      for (const q of [W * .33, W * .67]) p.r(q, F - 4, 1, 10, '#d8876f');
      for (const q of [3, W - 5]) { p.r(q, F - 54, 2, 48, C.S); p.box(q - 3, F - 58, 8, 5, C.y, C.w); p.dots(q - 9, F - 53, 20, 8, '#3a4a2a', 3); }
      // Red
      const n = Math.round(W / 2); p.r(n - 1, F - NET, 2, NET, C.s); p.r(n - 1, F - NET, 2, 3, C.r); p.r(n - 4, F - NET + 1, 8, 1, C.w); for (let y = F - NET + 4; y < F - 12; y += 4) p.r(n - 3, y, 6, 1, '#6f8579');
      // Jugadores
      const [a, z] = G.p, run = dir || Math.abs(tx - a.x) > 2; p.r(a.x - 6, F, 12, 1, '#5a2415'); p.r(z.x - 6, F, 12, 1, '#5a2415');
      p.spr(a.h > 0 || (run && G.on && wave(t * 10)) ? 'run2' : 'run1', a.x - 7, F - 17 - a.h); p.r(a.x + 4, F - 13 - a.h, 3, 2, C.m);
      p.spr('robot', z.x - 8, F - 15 - z.h); if (z.h > 0) p.r(z.x - 3, F - z.h, 6, 2, C.y);
      // Pelota, estela y sombra
      const b = G.b; if (G.on) { trail.push([b.x, b.y]); if (trail.length > 5) trail.shift(); trail.forEach(([x, y], i) => p.r(x, y, 1 + i / 3, 1 + i / 3, '#8f8a4a')); p.r(b.x - 3, F + 1, 6, 1, '#5a2415'); if (!G.wait && b.x < n + 40 && landing(G) < n) { const l = landing(G); p.r(l - 4, F + 3, 8, 1, wave(t * 6) ? C.y : C.A); } }
      if (G.on || over) p.spr('ball', b.x - BR + 1.5, b.y - BR + 1.5);
      // Marcador
      p.r(0, 0, W, 13, C.k); p.t(en ? 'YOU' : 'TU', 5, 4, C.n); p.t(String(G.score[0]), 24, 2, C.w, 2); p.tc(small ? `A ${GOAL}` : `${en ? 'VOLLEY' : 'VOLEY'} - ${en ? 'FIRST TO' : 'A'} ${GOAL}`, n, 4, C.A); p.t(String(G.score[1]), W - 36, 2, C.w, 2); p.t('BOT', W - 16, 4, C.p);
      if (ft && G.on) { const c = flash.length * 4 + 6; p.box(n - c, 44, c * 2, 17, C.k, C.y); p.tc(flash, n, 48, C.y, 2); } else if (G.on && G.touch[0]) p.t(`${G.touch[0]}/3`, a.x - 5, F - 26 - a.h, G.touch[0] > 2 ? C.r : C.w);
      if (!G.on) {
        p.dots(0, 13, W, h - 13, '#000000'); p.box(n - 78, 34, 156, 72, C.k, over && G.won ? C.y : C.p);
        p.tc(over ? (G.won ? (en ? 'YOU WIN' : 'HAS GANADO') : en ? 'ROBOT WINS' : 'GANA EL ROBOT') : en ? 'VOLLEY.EXE' : 'VOLEY.EXE', n, 42, over ? (G.won ? C.y : C.r) : C.p, 2);
        p.tc(over ? `${G.score[0]} - ${G.score[1]}` : en ? 'THREE TOUCHES PER SIDE' : 'TRES TOQUES POR CAMPO', n, 60, C.w); p.tc(over && G.won ? (en ? 'THE NEXT ONE IS TOUGHER' : 'EL SIGUIENTE ES MAS DURO') : en ? `MATCHES WON: ${wins}` : `PARTIDOS GANADOS: ${wins}`, n, 69, C.s);
        p.spr('ball', n - 3, 79 - Math.abs(Math.sin(t * 4)) * 4); if (wave(t * 2)) p.tc(en ? '> CLICK TO SERVE <' : '> PULSA PARA SACAR <', n, 94, C.y);
      }
    },
  };
}
