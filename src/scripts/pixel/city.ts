// Pie de página: persecución con guion. Salta obstáculos, hackea una patrulla, huye por un portal y vuelve sobre el techo del coche.
import { bake, buildings, C, damp, fireworks, heaven, party, rainfall, rng, ROWS, snowbank, snowfall, skyNow, wave, type P, type Scene } from './kit';

const H = 112, G = 94, T = 30, V = 78; // alto, suelo, segundos del guion y velocidad de la calle
const JUMP = [2.6, 6.2], THROW = 9.3, HACK = 10, IN = 15, OUT = 20.1, HOP = 26; // momentos clave
const seg = (u: number, a: number, b: number) => Math.max(0, Math.min(1, (u - a) / (b - a)));
const ease = (x: number) => x < 0.5 ? 2 * x * x : 1 - (2 - 2 * x) ** 2 / 2;
/** Camino recorrido en el instante u: la calle frena de 15,3 a 16,7 y arranca de 21,6 a 23. */
const road = (u: number) => { const a = seg(u, 15.3, 16.7), b = seg(u, 21.6, 23); return V * (Math.min(u, 15.3) + 1.4 * (a - a * a / 2) + 0.7 * b * b + Math.max(0, u - 23)); };
const mod = (a: number, n: number) => ((a % n) + n) % n;
const SIGNS = [['24H', C.r], ['CTF', C.n], ['BAR', C.p], ['ROOT', C.y], ['HOTEL', C.c]];

const bubble = (p: P, x: number, y: number, txt: string, col: string) => { const w = txt.length * 4 + 5; p.box(x - w / 2, y, w, 11, col, C.w); p.r(x - 1, y + 10, 3, 1, col); p.r(x, y + 11, 1, 1, C.k); p.tc(txt, x, y + 3, C.k); };
/** Portal de terminal: q es cuánto está abierto (0 a 1). */
const portal = (p: P, x: number, y: number, q: number, t: number) => {
  if (q <= 0) return;
  for (let j = -15; j <= 15; j++) { const s = Math.sqrt(1 - (j / 15.5) ** 2), a = Math.round(9 * s * q), b = Math.round(6 * s * q); p.r(x - a, y + j, a * 2 + 1, 1, wave(t * 12 + j / 3) ? C.n : C.g); if (Math.abs(j) < 13) p.r(x - b, y + j, b * 2 + 1, 1, '#06140c'); }
  if (q > 0.7) for (let i = 0; i < 4; i++) p.t(String((i + Math.floor(t * 6)) % 2), x - 4 + i % 2 * 5, y - 11 + mod(t * 16 + i * 6, 20), C.G);
  for (let i = 0; i < 9; i++) { const a = t * 3 + i * 0.7, r = 11 + mod(t * 9 + i * 3, 8); p.r(x + Math.cos(a) * r * 0.75 * q, y + Math.sin(a) * r * 1.2 * q, 1, 1, i % 2 ? C.n : C.L); }
};

export default function city(el: HTMLElement): Scene {
  const big = el.clientWidth > 700, near = big ? 66 : 50, far = big ? 112 : 88;
  let sky: HTMLCanvasElement, back: HTMLCanvasElement, front: HTMLCanvasElement, bank: HTMLCanvasElement, signs: number[][] = [], key = '', hx = 80, boost = 0, extra = 0;

  /** Coche patrulla con luces, haz de los faros, ruedas que giran y sombra. */
  const car = (p: P, x: number, y: number, t: number, spin: number, light: boolean, o: { brake?: boolean; dead?: boolean } = {}) => {
    const f = wave(t * 7), red = o.dead ? C.p : f ? C.c : C.r, blue = o.dead ? C.P : f ? C.r : C.c; x = Math.round(x);
    p.r(x + 2, y + 12, 25, 2, '#050a0788'); if (!light && !o.dead) for (let i = 0; i < 40; i++) { const h = 1 + i * 0.13; p.dots(x + 29 + i, y + 7 - h / 2 + i % 2, 1, h * 1.8, i < 18 ? '#ffe66d66' : '#ffe66d2e'); }
    p.disc(x + 14, y, 11, (f ? '#66ccff' : '#ff4057') + '1c'); p.disc(x + 14, y, 6, (f ? '#66ccff' : '#ff4057') + '2c'); p.r(x + 1, y + 14, 27, 1, (f ? '#66ccff' : '#ff4057') + '55');
    p.spr('police', x, y); p.r(x + 12, y, 2, 1, red); p.r(x + 14, y, 2, 1, blue); if (o.brake) { p.r(x, y + 6, 2, 3, C.r); p.r(x - 5, y + 7, 5, 1, '#ff405755'); }
    for (const w of [5, 20]) p.r(x + w + Math.round(Math.cos(spin)), y + 10 + Math.round(Math.sin(spin)), 1, 1, C.w);
  };

  return {
    w: big ? 330 : 190, h: H, ox: () => 0,
    on(type) { if (type === 'alarm') boost = 6; },
    draw(p, { t, dt, W, light, mx, my }) {
      const now = skyNow(), fest = party(), snow = fest === 'xmas' || fest === 'newyear', id = `${W}${light}${now.phase}${snow}`, TW = Math.max(W, 360);
      if (id !== key) {
        key = id; const R = rng(21), [r1, r2] = ROWS(light); sky = bake(W, H, b => { heaven(b, W, G, light, now.phase, R); if (now.phase === 'night' && !light) { const x = W * 0.82; b.disc(x, 16, 14, '#dfe8c812'); b.disc(x, 16, 9, '#dfe8c8'); b.disc(x - 3, 14, 1, '#b9c4a2'); b.disc(x + 3, 18, 2, '#b9c4a2'); } });
        back = bake(TW, H, b => { buildings(b, TW, G, R, [30, 74, ...r1.slice(2)] as typeof r1, snow, true); }); bank = bake(TW, H, b => snowbank(b, TW, G, light));
        front = bake(TW, H, b => { signs = buildings(b, TW, G, R, r2, snow, true).filter(([, y, w]) => G - y > 27 && w > 17).filter((_, i) => i % 2 === 0); });
      }
      boost = Math.max(0, boost - dt); if (boost) extra += dt * 0.7;
      const k = t + extra, u = mod(k, T), S = Math.floor(k / T) * road(T) + road(u), at = (when: number) => road(when) - road(u), still = u > 16.7 && u < 21.6, spin = S / 3;
      const loop = (cv: HTMLCanvasElement, v: number) => { const x = -mod(S * v, TW); p.img(cv, x); if (x + TW < W) p.img(cv, x + TW); return x; };

      // Cielo, ciudad en dos planos y rótulos de neón
      p.img(sky); loop(back, 0.1); if (fest === 'newyear') fireworks(p, W, 0, 34, t); const fx = loop(front, 0.32);
      signs.forEach(([x, y, w], i) => { const [txt, col] = SIGNS[i % SIGNS.length], b = txt.length * 4 + 3, on = mod(t * 1.3 + i * 2.7, 9) > 0.35 || wave(t * 18); for (const X of [fx + x, fx + x + TW]) if (X < W && X > -30) { const q = X + (w - b) / 2; p.r(q, y + 6, b, 9, C.k); if (on && !light) p.r(q - 2, y + 4, b + 4, 13, col + '1f'); p.frame(q, y + 6, b, 9, on ? col : C.h); p.t(txt, q + 2, y + 8, on ? col : C.h); } });

      // Acera, calzada y farolas
      p.r(0, G, W, 5, light ? '#a5b5a6' : '#16241c'); p.r(0, G, W, 1, light ? '#c6d3c6' : C.G); for (let x = -mod(S, 16); x < W; x += 16) p.r(x, G + 1, 1, 4, light ? '#8fa091' : '#0d1812');
      p.r(0, G + 5, W, H - G, light ? '#7c8c80' : '#0a120e'); p.r(0, G + 5, W, 1, light ? '#5f6e63' : C.k); for (let x = -mod(S, 22); x < W; x += 22) p.r(x, G + 13, 11, 1, C.a);
      if (snow) loop(bank, 1);
      for (let x = 60 - mod(S, 104); x < W + 24; x += 104) {
        if (!light) for (let y = G - 32; y < G + 4; y++) { const b = 3 + (y - G + 32) * 0.36; p.dots(x + 8 - b + y % 2, y, b * 2, 1, '#f0c6742c'); }
        p.r(x, G - 35, 2, 38, C.k); p.r(x + 2, G - 35, 1, 38, light ? C.S : '#24362d'); p.r(x, G - 36, 10, 2, C.k); p.r(x + 5, G - 34, 6, 2, light ? C.s : C.y); p.r(x - 1, G + 1, 5, 2, C.k); if (snow) p.r(x, G - 37, 10, 1, C.w); if (fest === 'halloween') p.spr('pumpkin', x + 9, G - 6);
      }

      // Posiciones: el encapuchado manda y los coches van detrás
      const X0 = Math.round(W * (big ? 0.6 : 0.7)), osc = (n: number) => Math.sin(u * Math.PI * 2 * n / T), calm = 1 - ease(seg(u, 12, 14)) + ease(seg(u, 27, 29));
      const surf = ease(seg(u, 21.8, 24)) - ease(seg(u, HOP + 0.2, 28.6)), slide = 24 * (ease(seg(u, 15.5, 16.9)) - ease(seg(u, 21.8, 24)));
      const swap = ease(seg(u, 11.2, 13)), gone = ease(seg(u, 10.8, 13.2)) - ease(seg(u, 17, 18.6)); // la patrulla hackeada se queda atrás y la otra ocupa su sitio
      const lead = X0 - near - (far - near) * (1 - swap) + osc(5) * 5 * calm + slide + surf * (near - 34), hurt = X0 - near - (far - near) * swap + osc(7) * 4 * calm - gone * (X0 + 40) + slide + surf * (near - 40);
      const bob = still ? 0 : wave(t * 8), dead = u > HACK && u < 14, cy = G - 4, hop = seg(u, OUT + 0.38, OUT + 0.6), sink = hop > 0 && hop < 1 ? 1 : 0;

      // Quién va dónde: corriendo, saltando, dentro del portal o de surf en el techo
      const arc = (a: number, b: number, h: number) => Math.sin(seg(u, a, b) * Math.PI) * h, roof = u >= OUT && u < HOP, off = ease(seg(u, HOP, HOP + 0.95)), step = wave(k * 9);
      const top = cy - 15 + sink - bob, fall = seg(u, OUT, OUT + 0.4) ** 2, gx = lead + 9, seen = u < IN || u >= OUT;
      const rx = roof ? gx : u >= HOP ? gx + (X0 - gx) * off : X0, ry = roof ? top - (1 - fall) * 26 : u >= HOP && off < 1 ? top + (G - 12 - top) * off - Math.sin(off * Math.PI) * 20 : G - 12 - JUMP.reduce((s, j) => s + arc(j - 0.34, j + 0.34, 19), 0);
      const cFall = seg(u, OUT + 0.3, OUT + 0.7) ** 2, cOff = ease(seg(u, HOP + 0.15, HOP + 1.05)), cIn = u < IN + 0.2 || u >= OUT + 0.3, cRoof = u >= OUT + 0.3 && u < HOP + 0.15, cx = cRoof ? lead - 1 : u >= HOP ? lead - 1 + (X0 - 14 - lead + 1) * cOff : X0 - 14, cTop = cy - 5 + sink - bob;
      const cyy = cRoof ? cTop - (1 - cFall) * 30 : u >= HOP && cOff < 1 ? cTop + (G - 3 - cTop) * cOff - Math.sin(cOff * Math.PI) * 18 : G - 3 - JUMP.reduce((s, j) => s + arc(j - 0.12, j + 0.5, 15), 0);
      const pose = roof ? 'run2' : (u >= HOP && off < 1) || JUMP.some(j => Math.abs(u - j) < 0.34) ? 'run1' : step ? 'run1' : 'run2';


      // Helicóptero: sigue al cursor si está sobre la escena; si no, busca al encapuchado
      const over = mx > 0 && mx < W && my > 0 && my < H; hx = damp(hx, over ? mx - 13 : seen ? rx - 8 + osc(9) * 10 : W / 2 - 13 + Math.sin(t * 1.5) * W * 0.32, over ? 3 : 1.8, dt);
      const hy = 9 + Math.sin(t * 1.7) * 2, sx = hx + 13; for (let y = Math.round(hy) + 11; y < G + 6; y++) { const b = 2 + (y - hy - 11) * 0.23; p.dots(sx - b + y % 2, y, b * 2, 1, light ? '#fff3b877' : '#e9f5c433'); } for (let j = -2; j <= 2; j++) { const b = 21 - j * j * 2.4; p.r(sx - b, G + 6 + j, b * 2, 1, light ? '#fff3b855' : '#e9f5c426'); }
      p.spr('heli', hx, hy); p.r(hx + (wave(t * 16) ? 4 : 10), hy, wave(t * 16) ? 16 : 6, 1, C.s); p.r(hx + wave(t * 14), hy + 1, 1, 3, C.s); p.r(hx + 18, hy + 8, 1, 1, wave(t * 3) ? C.r : C.R);

      // Obstáculos: él los salta y el primer coche se los lleva por delante
      JUMP.forEach((when, i) => {
        const x = X0 + 5 + at(when), hit = when + (near - 28) / V, q = seg(u, hit, hit + 0.9); if (u > hit + 0.9 || x > W + 20) return;
        if (!q) { if (i) { p.box(x - 6, G - 3, 9, 8, C.a, C.A, C.b); p.box(x + 2, G - 2, 8, 7, C.b, C.a, C.B); p.box(x - 2, G - 10, 9, 8, C.a, C.A, C.b); } else { p.r(x - 1, G - 6, 3, 3, C.o); p.r(x - 2, G - 3, 5, 2, C.w); p.r(x - 3, G - 1, 7, 3, C.o); p.r(x - 5, G + 2, 11, 2, C.R); } }
        else for (let n = 0; n < (i ? 9 : 4); n++) { const z = q < 0.6 ? 3 : 2; p.r(X0 + 5 + at(hit) + (n * 7 % 11 - 2) * q * 9 - q * 12, G - Math.sin(q * Math.PI) * (14 + n * 5 % 23) + 2, z, z - (n % 2), i ? [C.a, C.b, C.A][n % 3] : n % 2 ? C.w : C.o); }
      });

      // Frenazo: huellas y humo
      if (u > 15.6 && u < 23.5) for (const w of [5, 20]) { const a = Math.max(0, X0 - near + w + at(15.6)), b = Math.min(lead, X0 - near + 24 + at(21.6)) + w; if (b > a) p.r(a, G + 7, b - a, 1, light ? '#4d5a50' : '#030604'); }
      car(p, hurt + (dead && u < 11.4 ? wave(t * 22) * 2 : 0), cy + Math.round(2 * swap) - bob, t + 0.4, spin, light, { dead, brake: u > 16 && u < 21.4 });
      if (u > 15.5 && u < 17.4) for (let i = 0; i < 6; i++) { const q = mod(t * 1.6 + i / 6, 1); p.disc(lead + 4 - q * 22 + i % 2 * 15, cy + 11 - q * 7, Math.round(3 * (1 - q) + 1), (light ? '#ffffff' : '#a5b5ab') + (q < 0.5 ? '88' : '44')); }

      portal(p, X0 + 10 + at(IN), G - 6, ease(seg(u, 13.3, 13.9)) * (1 - ease(seg(u, IN + 0.25, IN + 0.6))), t);
      car(p, lead, cy + Math.round(2 - 2 * swap) + sink - bob, t, spin, light, { brake: u > 15.4 && u < 21.4 });
      portal(p, lead + 13, G - 48, ease(seg(u, 19.4, 19.9)) * (1 - ease(seg(u, 20.9, 21.3))), t);

      // Billetes al viento
      if (seen && !still) for (let i = 0; i < 6; i++) { const q = mod(k * 0.8 + i / 6, 1), x = rx - 2 - q * 60, y = ry + 7 + Math.sin(q * 9 + i * 2) * 4 + q * (G - ry - 5); if (q > 0.04 && q < 0.9) { p.r(x, y, wave(k * 5 + i) ? 4 : 2, 2, C.g); p.r(x + 1, y, 1, 1, C.L); } }
      if (cIn) { if (cRoof) p.spr('catsit', cx, cyy, { flip: true }); else p.spr(step ? 'cat' : 'cat2', cx, cyy, { flip: true }); }
      if (seen) p.spr(pose, rx, ry);

      // Hackeo: lanza un virus y la patrulla se cuelga
      const shot = seg(u, THROW, HACK), boom = seg(u, HACK, HACK + 0.5);
      if (shot > 0 && shot < 1) { const x = rx + (hurt + 12 - rx) * shot, y = ry + 2 + (cy - ry) * shot - Math.sin(shot * Math.PI) * 24; for (let i = 1; i < 5; i++) p.r(x + 5 + i * 5, y + 5 + i * (shot < 0.5 ? 1 : -2), 2, 1, C.G); p.spr('virus', x, y, { col: wave(t * 14) ? C.n : C.L }); }
      if (boom > 0 && boom < 1) for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6, r = 5 + boom * 20; p.r(hurt + 14 + Math.cos(a) * r, cy + 4 + Math.sin(a) * r * 0.7, 2, 2, i % 2 ? C.n : C.w); }
      if (dead) { for (let i = 0; i < 5; i++) { const q = mod(t * 0.9 + i / 5, 1); p.disc(hurt + 24 - q * 16, cy + 2 - q * 20, Math.round(1 + q * 3), light ? '#5b6c6277' : '#a5b5ab55'); } for (let i = 0; i < 4; i++) if (wave(t * 11 + i * 1.7)) p.r(hurt + 4 + i * 6, cy + 1 + i * 5 % 8, 3, 1, C.n); bubble(p, hurt + 14, cy - 16, ':(', C.c); }

      // Destellos del portal, dudas de la policía y susto
      for (const [x, y, when] of [[X0 + 10 + at(IN), G - 6, IN], [lead + 13, G - 48, OUT]]) { const q = seg(u, when, when + 0.35); if (q > 0 && q < 1) for (let i = 0; i < 10; i++) { const a = i * 0.63; p.r(x + Math.cos(a) * (8 + q * 16), y + Math.sin(a) * (10 + q * 14), 2, 2, i % 2 ? C.L : C.n); } }
      if (u > 17.2 && u < 19.9) bubble(p, lead + 14, cy - 15 - wave(t * 2), '?', C.y); if (u > 18.6 && u < 19.9) bubble(p, hurt + 14, cy - 13 - wave(t * 2 + 0.5), '?', C.y); if (u > 20.8 && u < 21.9) bubble(p, hurt + 14, cy - 13, '!', C.r);

      if (over && seen && Math.abs(sx - rx - 7) < 15) bubble(p, rx + 8, ry - 13, '!', C.r);

      if (snow) snowfall(p, W, 0, G + 4, t); else if (now.rain) rainfall(p, W, 0, G + 4, t, light);
    },
  };
}
