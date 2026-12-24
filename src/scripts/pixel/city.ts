// Pie de página: persecución por la ciudad. El foco del helicóptero sigue al cursor.
import { bake, C, damp, fireworks, party, rainfall, skyline, snowbank, snowfall, skyNow, wave, type Scene } from './kit';
export default function city(el: HTMLElement): Scene {
  let sky: HTMLCanvasElement, bank: HTMLCanvasElement, key = '', hx = 80, boost = 0; const H = 96, G = 82;
  return {
    w: el.clientWidth > 700 ? 330 : 190, h: H, ox: () => 0,
    on(type) { if (type === 'alarm') boost = 6; },
    draw(p, { t, dt, W, light, mx }) {
      const now = skyNow(), fest = party(), snow = fest === 'xmas' || fest === 'newyear', k = `${W}${light}${now.phase}${snow}`; if (k !== key) { key = k; sky = skyline(W, H, G, light, 21, now.phase, snow); bank = bake(W, H, b => snowbank(b, W, G, light)); }
      p.img(sky); if (fest === 'newyear') fireworks(p, W, 0, 34, t); hx = damp(hx, mx > 0 && mx < W ? mx - 14 : W / 2 + Math.sin(t * 0.4) * W * 0.3, 1.6, dt); boost = Math.max(0, boost - dt);
      const hy = 10 + Math.sin(t * 1.7) * 2; for (let y = hy + 11; y < G; y += 2) { const w = 4 + (y - hy) * 0.45; p.dots(hx + 13 - w / 2, y, w, 1, light ? '#f7efc4' : '#4d6b3a', 2); }
      p.spr('heli', hx, hy); p.r(hx + (wave(t * 16) ? 4 : 10), hy, wave(t * 16) ? 16 : 6, 1, C.s); p.r(hx + 18, hy + 8, 1, 1, wave(t * 3) ? C.r : C.R);
      p.r(0, G, W, H - G, light ? '#7c8c80' : '#0a140e'); p.r(0, G, W, 1, light ? '#a5b5a6' : C.G); for (let x = -(t * 0 % 18); x < W; x += 18) p.r(x, G + 8, 9, 1, C.a); if (snow) p.img(bank);
      const v = 38 + (boost > 0 ? 50 : 0), x = (t * v) % (W + 150) - 40; p.spr(wave(t * 9) ? 'run1' : 'run2', x + 58, G - 14); if (wave(t * 3, 4) === 0) p.r(x + 52, G - 8, 2, 2, C.y); // billetes
      p.spr('police', x, G - 8); p.r(x + 12, G - 8, 2, 1, wave(t * 7) ? C.c : C.r); p.r(x + 14, G - 8, 2, 1, wave(t * 7) ? C.r : C.c); p.spr('police', x - 38, G - 6); p.r(x - 26, G - 6, 4, 1, wave(t * 7) ? C.r : C.c);
      p.spr('cat', W - 30, G - 7); if (snow) snowfall(p, W, 0, G, t); else if (now.rain) rainfall(p, W, 0, G, t, light); if (fest === 'halloween') { p.spr('pumpkin', W - 60, G - 9); p.spr('pumpkin', 14, G - 9); }
    },
  };
}
