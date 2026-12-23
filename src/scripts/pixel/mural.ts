// Muro de grafitis: los dibujos aprobados y, en los huecos, pegatinas de la casa.
import { bake, C, wave, type Scene } from './kit';
import { S } from './sprites';
import { INKS, SIZE } from '../../lib/tag';
const HOUSE: [string, string][] = [['skull', '#f4fff2'], ['catsit', ''], ['fish', ''], ['pumpkin', ''], ['ball', ''], ['me', ''], ['bug', '#ff4057'], ['drone', ''], ['key', '#ffe66d'], ['police', ''], ['trophy', '#ffe66d'], ['robot', ''], ['envelope', ''], ['xwing', '']];
export default function mural(el: HTMLElement): Scene {
  const small = el.clientWidth < 700, w = small ? 184 : 312, h = 130, F = 108, P = 32; let tags: string[] = [], cv: HTMLCanvasElement, key = '', born = -9;
  return {
    w, h, ox: () => 0,
    on(type, d) { if (type === 'tags') { tags = d.tags; key = ''; } if (type === 'spray') born = -1; },
    draw(p, { t, W, light }) {
      if (born === -1) born = t; const cols = Math.floor((W - 6) / P), rows = 3, x0 = Math.round((W - cols * P) / 2) + 4;
      const k = `${W}${light}${tags.length}`; if (k !== key) { key = k; cv = bake(W, h, q => {
        const [a, b, c] = light ? ['#b5796a', '#a36656', '#c98d7d'] : ['#4a2620', '#3a1c18', '#5c3129'];
        q.r(0, 0, W, F, a); for (let y = 0, n = 0; y < F; y += 7, n++) { q.r(0, y, W, 1, b); for (let x = (n % 2) * 8; x < W; x += 16) { q.r(x, y, 1, 7, b); if ((x * 7 + n * 13) % 5 === 0) q.r(x + 1, y + 1, 15, 6, c); } }
        q.r(0, F, W, h - F, light ? '#8d9b92' : '#1a2820'); q.r(0, F, W, 2, light ? '#dfe6e0' : '#3a5447');
        for (let i = 0; i < cols * rows; i++) {
          const x = x0 + (i % cols) * P, y = 6 + Math.floor(i / cols) * (P + 1), d = tags[i];
          if (d) for (let j = 0; j < SIZE * SIZE; j++) { if (d[j] !== '0') q.r(x + j % SIZE, y + Math.floor(j / SIZE), 1, 1, INKS[+d[j]]); }
          else if ((i * 5 + 1) % 3 !== 0 || !tags.length) { const [s, col] = HOUSE[i % HOUSE.length]; q.spr(s, x + 12 - S[s][0].length / 2, y + 12 - S[s].length / 2, { col: col || undefined, ink: light ? undefined : '#160a08' }); }
        }
      }); }
      p.img(cv); const q = t - born, on = q < 4, x = on ? W * .3 : W * .16 + Math.sin(t * .3) * 6; // el encapuchado, con su bote
      p.spr('back', x, F - 4); p.r(x + 13, F + 2, 3, 6, on && wave(t * 9) ? C.y : C.r); p.r(x + 14, F, 1, 2, C.w); if (on) p.dots(x + 16, F - 10, 14, 14, [C.r, C.y, C.n, C.c][Math.floor(t * 6) % 4], 3);
      for (const [i, c] of [C.r, C.y, C.c, C.n].entries()) { const bx = W - 46 + i * 8; p.box(bx, F + 7, 6, 10, c, C.w); p.r(bx + 2, F + 5, 2, 2, C.s); }
    },
  };
}
