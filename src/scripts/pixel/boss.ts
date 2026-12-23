// Jefe final: un ransomware gigante. Se despierta con los diez logros; ganarle da el traje dorado.
import { C, rng, wave, type Scene } from './kit';
import { BOSS_Y as BY, FLOOR as F, HP, phase, start, step } from './raid';
import { pf } from '../probe';
import { sfx } from '../sfx';
export default function boss(el: HTMLElement): Scene {
  const small = el.clientWidth < 700, w = small ? 184 : 312, h = 140, en = document.documentElement.lang === 'en', R = rng(11), rain = Array.from({ length: 46 }, () => [R(), R(), R()]);
  let G = { ...start(w), on: false }, over = false, lock = 0, tx = w / 2, dir = 0, lastMx = -99, hurt = 0, shake = 0, end = 0, W0 = w; const fx: { x: number; y: number; t: number; c: string }[] = [];
  const begin = () => { if (performance.now() < lock) return; G = start(W0); tx = W0 / 2; dir = 0; over = false; fx.length = 0; sfx('alarm'); };
  el.addEventListener('keyup', e => { if (e.code === 'ArrowLeft' || e.code === 'ArrowRight') { dir = 0; tx = G.x; } });
  return {
    w, h, ox: () => 0,
    down(x) { if (!G.on) return begin(); dir = 0; tx = x; },
    key(code) {
      if (code === 'ArrowLeft' || code === 'ArrowRight') { dir = code === 'ArrowLeft' ? -1 : 1; return true; }
      if (code === 'Space' || code === 'Enter') { if (!G.on) begin(); return true; } return false;
    },
    draw(p, { t, dt, W, mx }) {
      W0 = W; if (mx !== lastMx) { lastMx = mx; if (G.on && mx > -20 && mx < W + 20) { dir = 0; tx = mx; } } if (dir) tx = dir < 0 ? 0 : W;
      const ph = phase(G); hurt = Math.max(0, hurt - dt); shake = Math.max(0, shake - dt); end = Math.max(0, end - dt);
      for (const e of step(G, dt, tx)) {
        if (e === 'toca') { hurt = .06; fx.push({ x: G.bx + (Math.random() - .5) * 30, y: BY + 14, t: .3, c: C.n }); }
        if (e === 'golpe') { shake = .35; sfx('hit'); } if (e === 'llave') sfx('coin'); if (e === 'fase') { shake = .3; sfx('alarm'); }
        if (e === 'gana' || e === 'pierde') { over = true; lock = performance.now() + 900; if (e === 'gana') { end = 1.6; sfx('win'); pf('win', { id: 'boss' }); pf('happy'); } else pf('alarm'); }
      }
      const s = shake ? wave(t * 40) * 2 - 1 : 0, bx = (G.on || over ? G.bx : W / 2) + s, col = ['#c01c2f', '#a03cff', '#ff6b3d'][ph], dead = over && G.won;
      p.r(0, 0, W, h, '#12040a'); rain.forEach(([x, y, v]) => { const yy = (y * h + t * (12 + v * 22)) % h; p.t(v > .5 ? '1' : '0', x * W, yy, v > .7 ? '#4a1024' : '#2a0815'); });
      p.r(0, F, W, h - F, '#1c0710'); p.r(0, F, W, 1, col); for (let x = -(t * 14 % 16); x < W; x += 16) p.r(x, F + 6, 8, 1, '#4a1024');
      // El bicho: púas que giran, calavera y candado en la frente
      if (!dead || end > .5) {
        const c = hurt ? C.w : col; for (let i = 0; i < 12; i++) { const a = i / 6 * Math.PI + t * (.5 + ph * .4), r = 29 + wave(t * 4 + i) * 2; p.r(bx + Math.cos(a) * r - 2, BY + Math.sin(a) * r * .8 - 2, 5, 5, c); p.r(bx + Math.cos(a) * (r - 5) - 1, BY + Math.sin(a) * (r - 5) * .8 - 1, 3, 3, C.R); }
        p.spr('skull', bx - 24, BY - 22, { col: C.k, k: 4 }); p.r(bx - 26, BY - 12, 48, 14, C.k); p.spr('skull', bx - 22, BY - 20, { col: c, k: 4 });
        const look = Math.max(-2, Math.min(2, (G.x - bx) / 20)); for (const e of [-11, 9]) p.r(bx + e + look, BY - 4 + (ph === 2 ? wave(t * 8) : 0), 4, 5, C.y);
        p.spr('lock', bx - 6, BY - 21, { col: C.y });
      }
      if (end) for (let i = 0; i < 26; i++) { const q = 1.6 - end, a = i * .7, d = q * (30 + i % 5 * 16); p.r(bx + Math.cos(a) * d, BY + Math.sin(a) * d, 4, 4, [C.y, C.n, C.r, C.w][i % 4]); }
      for (const b of G.bombs) { if (b.kind === 'key') { p.frame(b.x - 8, b.y - 6, 17, 11, wave(t * 6) ? C.y : C.n); p.spr('key', b.x - 5, b.y - 3, { col: C.y }); } else { p.r(b.x - 6, b.y - 6, 13, 12, C.k); p.spr('lock', b.x - 5, b.y - 5, { col: wave(t * 8) ? C.r : '#ff8a5c' }); } }
      for (const q of G.shots) p.t(Math.round(q.y / 9) % 2 ? '1' : '0', q.x - 1, q.y, C.n);
      for (const f of fx) { f.t -= dt; if (f.t > 0) for (let i = 0; i < 5; i++) p.r(f.x + Math.cos(i * 1.3) * (.3 - f.t) * 40, f.y + Math.sin(i * 1.3) * (.3 - f.t) * 40, 2, 2, f.c); }
      if (!G.inv || wave(t * 12)) p.spr('back', G.x - 7, F - 17); if (G.on) p.r(G.x - 1, F - 19, 2, 2, C.n);
      // Marcadores
      p.r(0, 0, W, 13, C.k); p.t(small ? (en ? 'BOSS' : 'JEFE') : 'RANSOMWARE', 4, 4, col); const bw = W - (small ? 78 : 104), x0 = small ? 24 : 48; p.frame(x0, 3, bw, 7, C.S); p.r(x0 + 1, 4, (bw - 2) * Math.max(0, G.hp) / HP, 5, hurt ? C.w : col); for (let i = 1; i < 3; i++) p.r(x0 + bw * i / 3, 3, 1, 7, C.k); for (let i = 0; i < 3; i++) p.spr('shield', W - 14 - i * 14, 1, { col: i < (G.on || over ? G.lives : 3) ? C.n : '#3a1424' });
      if (!G.on && !end) {
        const c = W / 2; p.dots(0, 13, W, h - 13, '#000000'); p.box(c - 78, 66, 156, 58, C.k, dead ? C.y : C.r);
        p.tc(dead ? (en ? 'BOSS DOWN' : 'JEFE CAIDO') : over ? (en ? 'ENCRYPTED' : 'TE HA CIFRADO') : en ? 'FINAL BOSS' : 'JEFE FINAL', c, 73, dead ? C.y : C.r, 2);
        p.tc(dead ? (en ? 'YOU WON THE GOLDEN SUIT' : 'EL TRAJE DORADO ES TUYO') : en ? 'MOVE TO DODGE THE PADLOCKS' : 'MUEVETE Y ESQUIVA CANDADOS', c, 90, C.w); if (dead) { p.spr('back', c - 7, 98); for (let i = 0; i < 6; i++) p.r(c + Math.cos(i + t) * 22, 107 + Math.sin(i + t) * 8, 2, 2, C.y); } else p.tc(en ? 'YOU SHOOT ON YOUR OWN' : 'DISPARAS TU SOLO', c, 99, C.s);
        if (!dead && wave(t * 2)) p.tc(en ? '> CLICK TO FIGHT <' : '> PULSA PARA LUCHAR <', c, 112, C.y);
      }
    },
  };
}
