// Contacto: «phishing» literal. Un pez pica, salta y se escapa; al enviar un mensaje, la carta llega a la barca.
import { C, bake, damp, rng, wave, type P, type Scene } from './kit';

const SEA = 52, H = 116, LOOP = 12; // línea del agua, alto y segundos de cada intento de pesca
const seg = (u: number, a: number, b: number) => Math.max(0, Math.min(1, (u - a) / (b - a)));
const ease = (x: number) => x < 0.5 ? 2 * x * x : 1 - (2 - 2 * x) ** 2 / 2;
const surf = (x: number, t: number) => Math.sin(x * 0.09 + t * 1.6) * 1.2 + Math.sin(x * 0.043 - t * 1.1) * 1.2;
const NIGHT = { sky: ['#050a12', '#07131a', '#0a1f22', '#0f2e2b'], sea: ['#0f4354', '#0c3546', '#092736', '#061a26'], city: '#081712', win: '#d8a657', cloud: '#1b3d3d', orb: '#e6edcf', foam: '#66ccff', deep: '#0b2c3b', bed: '#04101a', weed: ['#1f7a44', '#16432a'], bit: '#2a7fb0' };
const DAY: typeof NIGHT = { sky: ['#a9d3d6', '#bfdfd8', '#d6e9da', '#ebf1dc'], sea: ['#5cb3bd', '#439aab', '#2f7f96', '#22667f'], city: '#9dbcaa', win: '#dfe9da', cloud: '#f4f8ec', orb: '#fff3b8', foam: '#f4fff2', deep: '#2a748b', bed: '#1a4c60', weed: ['#1f7a44', '#19603a'], bit: '#a9e0ea' };

/** Salpicadura: q va de 0 a 1. */
const splash = (p: P, x: number, y: number, q: number, col: string) => {
  if (q <= 0 || q >= 1) return;
  for (let i = -4; i <= 4; i++) p.r(x + i * (1 + q * 3), y - Math.sin(q * Math.PI) * (12 - Math.abs(i) * 2) * (i % 2 ? 0.55 : 1) + q * 3, q < 0.5 ? 2 : 1, q < 0.5 ? 2 : 1, i % 2 ? col : C.w);
  p.r(x - 4 - q * 12, y + 1, 5, 1, col); p.r(x + q * 12, y + 1, 5, 1, col);
};

export default function phishing(el: HTMLElement): Scene {
  const big = el.clientWidth > 700, w = big ? 300 : 200, en = document.documentElement.lang === 'en', bx = big ? 74 : 38, fx = bx + 64, moon = big ? 196 : 134;
  const R = rng(9), fish = Array.from({ length: big ? 6 : 4 }, () => [R(), R(), 0.5 + R(), R() > 0.5] as const), stars = Array.from({ length: 48 }, () => [R(), R()] as const);
  let up = 0, until = 0, key = '', bg: HTMLCanvasElement;

  const paint = (W: number, ox: number, light: boolean) => bake(W, H, p => {
    const c = light ? DAY : NIGHT, Q = rng(5);
    c.sky.forEach((col, i) => { p.r(0, i * 13, W, 13, col); if (i) { p.dots(0, i * 13 - 2, W, 2, col); p.dots(0, i * 13 - 5, W, 2, col, 4); } });
    for (let x = -3; x < W;) { const b = 6 + Math.floor(Q() * 9), h = 4 + Math.floor(Q() * 13), y = SEA - h; p.r(x, y, b, h + 2, c.city); if (Q() > 0.7) p.r(x + b / 2, y - 4, 1, 4, c.city); for (let j = y + 2; j < SEA - 2; j += 3) for (let i = x + 1; i < x + b - 1; i += 3) if (Q() < 0.22) p.r(i, j, 1, 1, c.win); x += b + Math.floor(Q() * 5); }
    c.sea.forEach((col, i) => { p.r(0, SEA + i * 16, W, 16, col); if (i) { p.dots(0, SEA + i * 16 - 2, W, 2, col); p.dots(0, SEA + i * 16 - 5, W, 2, col, 4); } });
    for (let x = 0; x < W; x++) { const h = Math.round(6 + Math.sin(x * 0.05) * 3 + Math.sin(x * 0.13 + 1) * 1.5); p.r(x, H - h, 1, h, c.bed); if (x % 5 < 2) p.r(x, H - h, 1, 1, c.deep); }
    const s = ox + moon + 6; p.box(s, H - 24, 18, 22, '#1b2c3a', '#2f4a5c', undefined, '#03090f'); for (let j = 0; j < 3; j++) { p.r(s + 2, H - 21 + j * 5, 14, 3, '#0b1620'); p.r(s + 3, H - 20 + j * 5, 6, 1, '#2f4a5c'); } // servidor hundido
  });

  return {
    w, h: H,
    on(type) { if (type === 'happy') until = performance.now() + 6000; },
    draw(p, { t, dt, W, ox, light }) {
      if (key !== `${W}${light}`) { key = `${W}${light}`; bg = paint(W, ox, light); }
      const c = light ? DAY : NIGHT, L = -ox, E = L + W, won = performance.now() < until; up = damp(up, won ? 1 : 0, 2.5, dt);
      const at = (x: number) => SEA + Math.round(surf(x, t));
      p.img(bg, L, 0);

      // Cielo: estrellas, luna o sol, nubes que la cruzan
      if (!light) stars.forEach(([x, y], i) => p.r(L + x * W, y * 34, 1, 1, wave(t * 0.7 + i * 0.37, 4) ? '#3d7a63' : '#b6ffc4'));
      p.disc(moon, 19, 14, light ? '#fff3b844' : '#e6edcf14'); p.disc(moon, 19, 10, c.orb); if (!light) { p.disc(moon - 3, 16, 2, '#c3ccaa'); p.disc(moon + 4, 21, 2, '#c3ccaa'); p.r(moon + 1, 13, 2, 1, '#c3ccaa'); p.r(moon - 5, 23, 3, 1, '#c3ccaa'); }
      for (const [s, y, v, b] of [[0.1, 12, 2.2, 34], [0.55, 21, 3.4, 46], [0.85, 7, 1.6, 28]]) { const x = (s * W + t * v) % (W + 60) - 60 + L; p.r(x, y, b, 3, c.cloud); p.r(x + 6, y - 2, b - 18, 2, c.cloud); p.r(x + 5, y + 3, b - 8, 1, c.cloud); }

      // Faro: el haz gira y barre la escena
      const fa = E - (big ? 30 : 20), beam = Math.cos(t * 0.55), lit = Math.abs(beam);
      if (!light && lit > 0.12) for (let i = 4; i < 190 * lit; i++) { const h = 1 + i * 0.075; p.dots(fa + Math.sign(beam) * i, 13 - h + (i % 2), 1, h * 2, i < 70 ? '#f0c67455' : '#f0c67426'); }
      for (let i = 0; i < 26; i++) { const h = Math.round(Math.sqrt(26 * i - i * i) * 0.55) + 1; p.r(fa - 13 + i, SEA + 2 - h, 1, h + 3, light ? '#5d7a70' : '#1c3129'); if (i % 4 === 1) p.r(fa - 13 + i, SEA + 2 - h, 2, 1, light ? '#7f9a8f' : '#3f6155'); }
      for (let j = 0; j < 28; j++) { const h = 3 + Math.round(j / 12); p.r(fa - h, 18 + j, h * 2 + 1, 1, (j / 7 | 0) % 2 ? '#c4354a' : '#dfe6d2'); p.r(fa + h - 1, 18 + j, 2, 1, (j / 7 | 0) % 2 ? C.R : '#8c9a8c'); }
      p.r(fa - 5, 17, 11, 2, C.k); p.r(fa - 3, 10, 7, 7, C.k); p.r(fa - 2, 11, 5, 5, light ? '#dfe9da' : lit < 0.3 ? C.w : C.y); p.r(fa - 4, 8, 9, 2, C.R); p.r(fa - 2, 6, 5, 2, C.R); p.r(fa, 3, 1, 3, C.k);

      // Superficie, reflejo de la luna y luz bajo el agua
      for (let x = L; x < E; x++) { const y = at(x); p.r(x, y, 1, SEA + 4 - y, c.sea[0]); p.r(x, y, 1, 1, (x + Math.floor(t * 5)) % 13 < 8 ? c.foam : c.sea[0]); if ((x * 7 + Math.floor(t * 3)) % 31 < 3) p.r(x, y + 3, 1, 1, c.foam + '88'); }
      for (let j = 0; j < 13; j++) { const b = 9 - j * 0.45 + Math.sin(t * 2.2 + j * 1.7) * 3; p.r(moon - b + Math.sin(t * 1.4 + j) * 2, SEA + 4 + j * 2, b * 2, 1, c.orb + (j < 5 ? '99' : j < 9 ? '55' : '2a')); }
      for (const [o, b] of [[-54, 9], [-20, 14], [30, 10]]) for (let j = 0; j < 44; j++) p.dots(moon + o - j * 0.5 + (j % 2), SEA + 6 + j, b, 1, c.foam + (j < 20 ? '1c' : '0e'), 2);

      // Fondo: ballena lejana, algas y bits que suelta el servidor hundido
      const wx = E + 40 - (t * 5 + 60) % (W + 110), wy = SEA + 36 + Math.sin(t * 0.5) * 2, tail = Math.round(Math.sin(t * 1.5) * 2);
      for (let i = 0; i < 44; i++) { const h = Math.round(Math.sin(Math.PI * Math.min(1, (i + 3) / 44) ** 0.62) * 8); p.r(wx + i, wy - h, 1, h + Math.round(h * 0.7), c.deep); }
      p.r(wx + 41, wy - 2 + tail / 2, 7, 3, c.deep); p.r(wx + 46, wy - 6 + tail, 5, 4, c.deep); p.r(wx + 46, wy + 1 + tail, 5, 4, c.deep); p.r(wx + 7, wy - 1, 1, 1, c.foam);
      for (let i = 0; i < W / 16; i++) { const x = L + (i * 47 + 11) % W, h = 9 + i * 5 % 13; for (let j = 0; j < h; j++) p.r(x + Math.sin(t * 1.1 + i + j * 0.28) * j * 0.16, H - 5 - j, j % 4 === i % 4 ? 3 : 2, 1, c.weed[i % 2]); }
      for (let j = 0; j < 3; j++) p.r(moon + 19, H - 20 + j * 5, 1, 1, wave(t * (3 + j) + j) ? C.n : C.G);
      for (let i = 0; i < 6; i++) { const q = (t * 0.16 + i / 6) % 1; p.t(String(i % 2), moon + 13 + Math.sin(q * 9 + i) * 5, H - 28 - q * 28, c.bit + (q > 0.75 ? '66' : '')); }

      // Banco de pececillos y peces sueltos
      for (let i = 0; i < 14; i++) { const a = t * 9 + i * 17 % 30, x = (a + 40) % (W + 60) - 30 + L, y = SEA + 22 + i * 7 % 17 + Math.sin(t * 1.3 + i * 0.4) * 3; p.r(x, y, 3, 2, C.a); p.r(x - 1 - wave(t * 6 + i), y, 1, 2, C.b); }
      fish.forEach(([x, y, v, f], i) => { const q = (x * W + t * 9 * v * (f ? 1 : -1) + W * 50) % (W + 24) - 12 + L; p.spr('fish', q, SEA + 14 + y * 34 + Math.sin(t * 1.5 + i * 2) * 2, { flip: !!f }); });

      // Guion de la pesca: el pez se acerca, tantea, pica, salta por encima del agua y se va
      const u = (t + 1.5) % LOOP, calm = 1 - up, nib = u > 4 && u < 6 ? Math.max(0, Math.sin((u - 4) * Math.PI * 2.5)) ** 3 : 0;
      const pull = (ease(seg(u, 6, 6.45)) - ease(seg(u, 8, 9.4))) * calm, bend = Math.max(nib * 0.25 * calm, u > 6 && u < 6.7 ? Math.sin(seg(u, 6, 6.7) * Math.PI) : 0, up * 0.35);
      const by = SEA - 22 + Math.round(surf(bx, t)), tx = bx + 50 - bend * 7, ty = by - 19 + bend * 10;
      const deep = SEA + 33 + Math.sin(t) * 2, sway = pull * Math.sin(t * 5) * (1 - seg(u, 6.4, 8)) * 7;
      const ex = fx + (tx + 1 - fx) * Math.max(pull, up) + sway + (bx + 22 - tx) * up, ey = deep + (SEA - 14 - deep) * pull + (by - 12 - deep) * up;

      if (u < 6.45) { const q = ease(seg(u, 0, 4)); p.spr('fish', ex + 9 + (1 - q) * 130 - nib * 5, u < 6 ? ey + 3 + (1 - q) * 14 : ey + 6); }
      else if (u < 7.7) { const q = seg(u, 6.45, 7.7); p.spr('fish', fx + 4 + q * 50, SEA + 2 - Math.sin(q * Math.PI) * 33, { flip: true }); for (let i = 1; i < 5; i++) p.r(fx + 8 + (q - i * 0.05) * 50, SEA + 6 - Math.sin(Math.max(0, q - i * 0.05) * Math.PI) * 33 + i, 1, 1, c.foam); }
      else if (u < 10) { const q = seg(u, 7.7, 10); p.spr('fish', fx + 54 + q * q * 180, SEA + 4 + Math.sin(Math.min(1, q * 2) * Math.PI / 2) * 24, { flip: true }); }
      splash(p, fx + 8, SEA, seg(u, 6.35, 7.05), c.foam); splash(p, fx + 60, SEA, seg(u, 7.62, 8.3), c.foam); if (calm > 0.9) splash(p, fx, SEA, seg(u, 8.7, 9.2), c.foam);
      if (up > 0.5) for (let i = 0; i < 3; i++) { const q = (t * 0.8 + i * 0.37) % 1, x = fx + 14 + i * 30; p.spr('fish', x + q * 22, SEA + 3 - Math.sin(q * Math.PI) * (18 + i * 5), { flip: true }); splash(p, x + 4, SEA, q * 2, c.foam); }

      // Farol de popa y su reflejo
      const fl = wave(t * 7) * wave(t * 1.7); p.disc(bx - 20, by - 6, 15 + fl, '#f0c67412'); p.disc(bx - 20, by - 6, 9 + fl, '#f0c67422'); for (let j = 0; j < 6; j++) { const b = 5 - j * 0.6 + Math.sin(t * 3 + j * 2) * 2; p.r(bx - 22 - b, SEA + 5 + j * 3, b * 2, 1, '#f0c674' + (j < 3 ? '88' : '44')); }
      p.r(bx - 21, by - 4, 2, 20, C.k); p.r(bx - 23, by - 10, 7, 8, C.k); p.r(bx - 22, by - 9, 5, 6, C.y); p.r(bx - 21, by - 7 - fl, 3, 3 + fl, C.w); p.r(bx - 22, by - 11, 5, 1, C.S);

      // Encapuchado, gata y barca de tablones con proa y popa alzadas
      const blink = t % 4.2 < 0.14, alert = u > 5.6 && u < 6.9 && calm > 0.5;
      p.spr('hacker', bx - 6, by - 7); if (!blink) { p.r(bx + 2, by - 2, 2, up > 0.5 ? 1 : 2, C.n); p.r(bx + 5, by - 2, 2, up > 0.5 ? 1 : 2, C.n); }
      p.spr('catsit', bx + 18, by + 2 - (alert || up > 0.5 ? wave(t * 6) : 0), { flip: true });
      for (let i = -27; i <= 31; i++) { const a = Math.abs(i - 2) / 29, y0 = by + 13 - Math.round(a ** 3 * 6), y1 = by + 25 - Math.round(a ** 4 * 14); p.r(bx + i, y0 - 1, 1, y1 - y0 + 2, C.k); if (y1 > y0) { p.r(bx + i, y0, 1, y1 - y0, '#8a5a2b'); p.r(bx + i, y0, 1, 2, C.a); if (y1 - y0 > 7) { p.r(bx + i, y0 + 7, 1, 1, '#6d431f'); p.r(bx + i, y1 - 2, 1, 2, '#5a3717'); } } }
      p.t('ROOT', bx - 6, by + 16, C.A);
      for (let x = bx - 29; x < bx + 34; x++) if ((x + Math.floor(t * 6)) % 9 < 6) p.r(x, at(x) + 2, 1, 1, c.foam);

      // Caña que se dobla, sedal con comba, boya y carta
      let px = bx + 12, py = by + 8; for (let i = 1; i <= 14; i++) { const q = i / 14, x = (1 - q) ** 2 * (bx + 12) + 2 * q * (1 - q) * (bx + 30) + q * q * tx, y = (1 - q) ** 2 * (by + 8) + 2 * q * (1 - q) * (by - 14) + q * q * ty; p.line(px, py, x, y, i < 5 ? C.a : light ? C.b : '#b98a4a'); if (i < 5) p.line(px, py + 1, x, y + 1, C.b); px = x; py = y; }
      const boy = Math.min(at(fx) - 2 + nib * 5, ey - 9), sag = (1 - Math.min(1, bend * 3 + pull + up)) * 9; let qx = tx, qy = ty;
      for (let i = 1; i <= 12; i++) { const q = i / 12, x = tx + (ex - tx) * q, y = ty + (boy - ty) * q + Math.sin(q * Math.PI) * sag; p.line(qx, qy, x, y, light ? C.S : C.s); qx = x; qy = y; }
      p.line(ex, boy, ex, ey, light ? C.S : C.s + '99'); p.box(ex - 2, boy - 2, 5, 6, C.r, C.w); p.r(ex, boy - 4, 1, 2, C.w);
      p.r(ex, ey, 1, 5, C.w); p.r(ex - 3, ey + 4, 3, 1, C.w); p.r(ex - 3, ey + 2, 1, 2, C.w); p.spr('envelope', ex - 6, ey + 5); if (pull > 0.5) for (let i = 0; i < 3; i++) p.r(ex - 4 + i * 4, ey + 14 + (t * 22 + i * 9) % 16, 1, 2, c.foam);

      if (alert) { p.box(bx + 1, by - 21, 7, 11, C.y, C.w); p.r(bx + 4, by - 19, 1, 4, C.k); p.r(bx + 4, by - 14, 1, 1, C.k); }
      if (up > 0.6) { const m = en ? '+1 MESSAGE' : '+1 MENSAJE'; p.box(bx - 33, by - 25, 49, 12, C.k, C.n, C.n, C.n); p.r(bx + 2, by - 14, 4, 2, C.n); p.tc(m, bx - 9, by - 21, C.n); }
    },
  };
}
