import { C, rng, wave, type Scene } from './kit';
import { block, LANES, start, step, type Packet } from './firewall';
import { pf } from '../probe';
import { sfx } from '../sfx';
const BAD = ['skull', 'bug', 'virus', 'worm'], GOOD = ['mail', 'key', 'lock', 'globe'];
export default function game(el: HTMLElement): Scene {
  const small = el.clientWidth < 700, w = small ? 184 : 312, h = 140, T = 18, LH = 28, en = document.documentElement.lang === 'en';
  const g = { ...start(), on: false, lives: 0 }; let A = 26, B = w - 40, G = g, lane = 1, kb = false, flash = 0, best = 0, over = false; const fx: { x: number; y: number; t: number; s: string; c: string }[] = [];
  try { best = Number(localStorage.getItem('fw-best')) || 0; } catch { /* sin almacenamiento */ }
  const px = (i: Packet) => A + i.x * (B - A), py = (i: Packet) => T + i.lane * LH + LH / 2, R = rng(4), dots = Array.from({ length: 40 }, () => [R(), R()]);
  const begin = () => { G = start(); fx.length = 0; over = false; sfx('coin'); };
  const kill = (i: Packet) => { fx.push({ x: px(i), y: py(i), t: 0.6, s: i.bad ? '+10' : '-15', c: i.bad ? C.n : C.r }); block(G, i); sfx(i.bad ? 'zap' : 'bad'); };
  return {
    w, h,
    down(x, y) { kb = false; if (!G.on) return begin(); const i = G.items.map(i => [Math.hypot(px(i) - x, py(i) - y), i] as const).sort((a, b) => a[0] - b[0])[0]; if (i && i[0] < (small ? 20 : 14)) kill(i[1]); },
    key(code) {
      if (code === 'Space' || code === 'Enter') { kb = true; if (!G.on) begin(); else { const i = G.items.filter(i => i.lane === lane).sort((a, b) => b.x - a.x)[0]; if (i) kill(i); } return true; }
      if (code === 'ArrowUp' || code === 'ArrowDown') { kb = true; lane = (lane + (code === 'ArrowUp' ? LANES - 1 : 1)) % LANES; return true; } return false;
    },
    draw(p, { t, dt, W, ox, mx, my }) {
      A = 26 - ox; B = W - ox - 40; const was = G.on; for (const i of step(G, dt)) if (i.bad) { flash = 0.35; sfx('hit'); }
      if (was && !G.on) { over = true; if (G.score > best) { best = G.score; try { localStorage.setItem('fw-best', String(best)); } catch { /* sin almacenamiento */ } } pf(G.score >= 150 ? 'happy' : 'alarm'); if (G.score >= 150) pf('win', { id: 'firewall' }); }
      flash = Math.max(0, flash - dt);
      p.r(-ox, 0, W, h, flash ? '#2a0a10' : '#050d18'); dots.forEach(([x, y]) => p.r(((x * W + t * 9) % W) - ox, T + y * (LANES * LH), 1, 1, '#1f3f5f'));
      p.r(-ox, 0, W, 13, '#0d1f36'); p.t(en ? 'SCORE' : 'PUNTOS', 4 - ox, 4, C.a); p.t(String(G.score).padStart(4, '0'), 32 - ox, 4, C.w); p.t(`MAX ${best}`, w / 2 - 12, 4, C.c); for (let i = 0; i < 3; i++) p.spr('shield', W - ox - 14 - i * 13, 1, { col: i < G.lives ? C.n : '#1b3a52' });
      for (let l = 0; l < LANES; l++) { const y = T + l * LH; p.r(-ox, y + LH / 2, W, 1, '#12304a'); for (let x = 0; x < W; x += 12) p.r((x + t * 20) % W - ox, y + LH / 2, 3, 1, '#1f5f8f'); if (kb && l === lane) { p.frame(A - 2, y + 2, B - A + 4, LH - 4, C.y); p.spr('arrow', A - 9, y + 10, { col: C.y }); } }
      p.r(-ox, T, 16, LANES * LH, '#0a1a2c'); p.t('WEB', 3 - ox, 74, C.c); p.spr('globe', 3 - ox, 56, { col: C.c });
      for (let y = T; y < T + LANES * LH; y += 6) p.r(B + 2 + (y / 6 % 2) * 2, y, 4, 5, flash ? C.r : '#a5432c'); p.box(B + 10, T + 6, 28, LANES * LH - 12, '#24362d', C.s); for (let i = 0; i < 8; i++) { p.r(B + 13, T + 11 + i * 12, 22, 8, C.k); p.r(B + 15 + (Math.floor(t * 5 + i * 3) % 6) * 3, T + 14 + i * 12, 2, 2, flash ? C.r : C.n); }
      G.items.forEach(i => { const x = px(i), y = py(i), n = (i.bad ? BAD : GOOD)[i.kind], near = Math.hypot(mx - x, my - y) < 14; p.r(x - 9, y - 8, 18, 16, near ? '#33506f' : C.k); p.frame(x - 9, y - 8, 18, 16, i.bad ? C.r : C.n); p.spr(n, x - 5, y - 5, { col: i.bad ? C.r : C.n }); });
      for (const f of fx) { f.t -= dt; if (f.t < 0) continue; p.tc(f.s, f.x, f.y - 6 - (0.6 - f.t) * 14, f.c); for (let j = 0; j < 8; j++) p.r(f.x + Math.cos(j * 0.8) * (0.6 - f.t) * 30, f.y + Math.sin(j * 0.8) * (0.6 - f.t) * 30, 2, 2, f.c); }
      if (!G.on) { const c = w / 2; p.dots(-ox, 13, W, h - 13, '#000000'); p.box(c - 74, 34, 148, 72, C.k, C.n); p.tc(over ? (en ? 'GAME OVER' : 'FIN DEL JUEGO') : 'FIREWALL.EXE', c, 41, over ? C.r : C.n, 2); p.tc(over ? `${en ? 'SCORE' : 'PUNTOS'} ${G.score}` : en ? 'BLOCK THE RED, LET GREEN PASS' : 'BLOQUEA LO ROJO, DEJA LO VERDE', c, 60, C.w); p.spr('skull', c - 24, 71, { col: C.r }); p.spr('lock', c + 13, 71, { col: C.n }); if (wave(t * 2)) p.tc(en ? '> CLICK TO PLAY <' : '> PULSA PARA JUGAR <', c, 92, C.y); }
      p.r(-ox, T + LANES * LH + 1, W, 1, '#1f5f8f');
    },
  };
}
