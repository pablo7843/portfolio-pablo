// Vuelta a la portada: el encapuchado corre hasta su guarida y se mete dentro. Al señalar el enlace, corre más.
import { bake, C, skyline, wave, type Scene } from './kit';
export default function exit(el: HTMLElement): Scene {
  const big = el.clientWidth > 700, u = big ? 4 : 2, h = big ? 66 : 74, w = el.clientWidth / u - .01, F = h - 11, link = el.closest('a');
  let key = '', sky: HTMLCanvasElement, wall: HTMLCanvasElement, q = .45;
  return {
    w, h, ox: () => 0,
    draw(p, { t, dt, W, light }) {
      const D = Math.round(W - (big ? 62 : 48)), hot = !!link?.matches(':hover, :focus-visible'), T = F - 30;
      if (key !== `${W}${light}`) { key = `${W}${light}`; sky = skyline(W, h, F, light, 12, light ? 'day' : 'night'); wall = bake(W, h, b => { const x0 = D - 18; b.r(x0, 6, W, F, C.k); b.r(x0 + 2, 8, W, F, '#1d3a2c'); for (let y = 8, n = 0; y < F; y += 6, n++) { b.r(x0 + 2, y, W, 1, '#14281e'); for (let x = x0 + 2 + n % 2 * 7; x < W; x += 14) b.r(x, y, 1, 6, '#14281e'); } b.r(x0 - 3, 4, W, 4, '#4b7d62'); }); }
      if (dt < 5) q = (q + dt * (hot ? .42 : .17)) % 1;
      const x = -16 + (D + 22) * Math.min(1, q / .8), near = q > .62 && q < .92, open = near ? Math.min(1, (q - .62) / .1, (.92 - q) / .05) : 0;
      p.img(sky); p.img(wall); p.r(0, F, W, h - F, light ? '#8d9b92' : '#0a140e'); p.r(0, F, W, 1, C.G); for (let i = 0; i < W; i += 18) p.r(i, F + 6, 9, 1, C.a);
      p.box(D - 13, 10, 54, 11, '#07120c', '#1b4432'); p.tc('PC//SEC', D + 14, 13, near || hot ? C.n : C.G, 1);
      p.r(D - 2, T - 2, 26, 33, C.k); p.r(D, T, 22, 30, '#b6ffc4'); if (q > .5 && q < .8) p.spr(wave(t * (hot ? 16 : 10)) ? 'run1' : 'run2', x, F - 16); const v = Math.round(30 * (1 - open)); if (v > 0) { p.r(D, T, 22, v, '#2b5a48'); for (let y = T; y < T + v - 1; y += 6) p.r(D, y, 22, 1, '#4d9378'); }
      if (q <= .5 || (q < .8 && x < D - 8)) p.spr(wave(t * (hot ? 16 : 10)) ? 'run1' : 'run2', x, F - 16);
      if (open > .4) p.dots(D - 12, F, 40, 3, '#b6ffc4'); p.spr('cat', D - 34, F - 7);
    },
  };
}
