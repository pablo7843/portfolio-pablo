// Certificados: cadena de verificación. El robot escanea, la prensa sella y las falsificaciones se desintegran.
import { C, bake, wave, rng, type P, type Scene } from './kit';

const GAP = 64, T = 2.9, HIT = 1.32, FAKE = 5; // separación, segundos por pieza, instante del golpe y una falsa de cada cinco
const seg = (u: number, a: number, b: number) => Math.max(0, Math.min(1, (u - a) / (b - a)));
const ease = (x: number) => x < 0.5 ? 4 * x ** 3 : 1 - (2 - 2 * x) ** 3 / 2;

export default function press(el: HTMLElement): Scene {
  const w = el.clientWidth > 700 ? 300 : 190, m = w / 2, A = m - GAP, en = document.documentElement.lang === 'en';
  const fake = (i: number) => i % FAKE === 3;
  let bg: HTMLCanvasElement | undefined;

  const room = (W: number, ox: number) => bake(W, 97, p => {
    p.r(0, 0, W, 97, '#07110c');
    for (let x = ox % 30; x < W; x += 30) { p.r(x, 0, 1, 50, '#0e2018'); p.r(x + 3, 12, 1, 1, '#1b3a2a'); p.r(x + 3, 44, 1, 1, '#1b3a2a'); }
    for (const x of [A, m, m + GAP]) for (let y = 9; y < 50; y++) { const h = 5 + (y - 9) * 0.5; p.dots(ox + x - h + y % 2, y, h * 2, 1, '#12291d'); } // luz de cada puesto
    p.r(0, 0, W, 6, C.j); p.r(0, 5, W, 1, C.J); p.r(0, 6, W, 1, C.k); for (let x = 4; x < W; x += 12) p.r(x, 2, 2, 1, C.J);
    p.r(0, 40, W, 2, '#16302a'); p.r(0, 40, W, 1, '#24463a'); // tubería
    p.r(0, 50, W, 1, C.k); p.r(0, 92, W, 5, '#0b1a13'); p.r(0, 92, W, 1, '#16302a');
  });

  /** Papel tumbado en la cinta: q = tinta del sello (0 a 1), gone = parte ya desintegrada. */
  const paper = (p: P, x: number, bad: boolean, q: number, gone = 0) => {
    p.r(x - 15, 74, 33, 2, '#0b1510'); p.box(x - 16, 52, 33, 23, '#f0ead2', '#ffffff', '#b5ab8a');
    p.frame(x - 14, 54, 29, 19, '#d8cfae'); p.r(x - 8, 56, 17, 2, '#7a6a40'); p.r(x - 10, 60, 21, 1, '#b5ab8a');
    if (bad) { p.r(x - 11, 63, 9, 1, '#b5ab8a'); p.r(x - 11, 66, 6, 1, '#b5ab8a'); }
    else if (q) { p.r(x - 4, 69, 2, 4, C.R); p.r(x + 3, 69, 2, 4, C.R); p.disc(x, 67, 4, C.a); p.disc(x, 67, 3, q < 1 ? C.n : C.G); for (const [i, j] of [[-2, 67], [-1, 68], [0, 67], [1, 66], [2, 65]]) p.r(x + i, j, 1, 1, C.w); }
    else for (let i = 0; i < 8; i++) p.r(x + Math.round(Math.cos(i * Math.PI / 4) * 4), 67 + Math.round(Math.sin(i * Math.PI / 4) * 4), 1, 1, '#b5ab8a'); // hueco del sello
    if (gone) { const R = rng(9); for (let j = 0; j < 12; j++) for (let i = 0; i < 17; i++) { const v = R(); if (v < gone) p.r(x - 16 + i * 2, 52 + j * 2, 2, 2, v > gone - 0.12 ? C.r : '#14221b'); } }
  };

  return {
    w, h: 96,
    draw(p, { t, W, ox }) {
      if (bg?.width !== W) bg = room(W, ox);
      const k = t + 1.1, n = Math.floor(k / T), u = k - n * T, L = -ox, move = ease(seg(u, 0, 0.85)), run = (n + move) * GAP;
      const real = !fake(n), since = real ? u - HIT : -1, bad = fake(n + 1), scan = seg(u, 0.9, 1.7), gone = bad ? seg(u, 1.75, 2.5) : 0;
      // La cabeza coge impulso hacia arriba, cae acelerando, aguanta y sube despacio
      const drop = !real ? 0 : u < HIT ? -3 * ease(seg(u, 0.85, 1.18)) + 28 * seg(u, 1.18, HIT) ** 2 : 25 * (1 - ease(seg(u, 1.62, 2.4)));
      if (since >= 0 && since < 0.13) p.c.translate(0, since < 0.07 ? 1 : -1); // sacudida
      p.r(L, -1, W, 98, C.k); p.img(bg, L, 0);

      // Engranajes: giran solo cuando avanza la cinta
      for (const [x, y, r, s] of [[A - 38, 25, 9, 1], [A - 23, 34, 6, -1.5]]) {
        for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + s * run / 14; p.r(x + Math.cos(a) * (r + 1) - 1, y + Math.sin(a) * (r + 1) - 1, 3, 3, '#24463a'); }
        p.disc(x, y, r, '#24463a'); p.disc(x, y, r - 3, '#16302a'); p.disc(x, y, 1, C.S);
      }

      // Columnas de la prensa, detrás de la cinta
      for (const x of [m - 29, m + 23]) { p.box(x, 6, 7, 46, C.S, undefined, undefined); p.r(x + 1, 6, 1, 45, C.s); p.r(x + 5, 6, 1, 45, '#3b4c43'); p.box(x - 2, 46, 11, 6, C.J, C.S); }

      // Cinta en perspectiva: listones, canto y rodillos
      p.r(L, 50, W, 28, '#14221b'); p.r(L, 50, W, 1, '#2c4337'); for (let x = L + (run + 640) % 8; x < W + 8; x += 8) p.r(x, 51, 1, 26, '#0c1712');
      p.r(L, 77, W, 2, C.S); p.r(L, 77, W, 1, C.s); p.r(L, 79, W, 7, C.k);
      for (let x = m - Math.ceil((m + ox) / 16) * 16; x < W; x += 16) { p.disc(x, 82, 2, C.S); p.r(x + Math.round(Math.cos(run / 3)), 82 + Math.round(Math.sin(run / 3)), 1, 1, C.w); }
      for (let x = m - Math.ceil((m + ox) / GAP) * GAP + 32; x < W; x += GAP) { p.r(x - 2, 86, 5, 8, '#24362d'); p.r(x - 2, 86, 1, 8, C.S); p.r(x - 4, 93, 9, 2, '#24362d'); }

      // Papeles: n está bajo la prensa y n + 1 bajo el robot
      for (let i = n + 1 + Math.ceil((A + ox) / GAP + 1), x; (x = m + (n - i - 1 + move) * GAP) < W + 20; i--) {
        if (fake(i) && (i <= n || gone === 1)) continue;
        paper(p, Math.round(x), fake(i), i < n ? 1 : i === n && since >= 0 ? Math.min(1, since / 0.6) : 0, i === n + 1 ? gone : 0);
      }

      // Robot: baja el haz sobre el papel; si es falso, enrojece y salta la calavera
      const alarm = bad && scan > 0.55 && u < 2.75, ry = 13 + wave(t * 1.5), on = u > 0.9 && u < (bad ? 2.5 : 1.95), col = alarm ? C.r : C.n;
      p.r(A - 1, 6, 2, ry - 6, C.S); p.spr('robot', A - 8, ry); p.box(A - 3, ry + 14, 6, 3, C.S, C.s);
      if (alarm) { p.r(A - 5, ry + 6, 10, 4, C.k); p.r(A - 4, ry + 6, 3, 1, C.r); p.r(A + 1, ry + 6, 3, 1, C.r); p.r(A - 3, ry + 7, 1, 1, C.r); p.r(A + 2, ry + 7, 1, 1, C.r); p.r(A - 2, ry + 9, 4, 1, C.r); }
      if (on) {
        const y1 = 53 + (1 - Math.abs(1 - scan * 2)) * 20;
        for (let y = ry + 18; y < y1; y++) { const h = 2 + (y - ry - 18) / (y1 - ry - 18) * 14; p.dots(A - h + y % 2, y, h * 2, 1, alarm ? C.R : C.G); }
        if (scan < 1) { p.r(A - 16, y1, 33, 1, col); p.r(A - 16, y1 + 1, 33, 1, alarm ? C.R : C.g); }
      }
      if (alarm && gone < 0.6) p.spr('skull', A - 5, 58, { col: C.r });
      if (gone > 0 && gone < 1) { const R = rng(4); for (let i = 0; i < 16; i++) { const v = R(), a = seg(gone, v * 0.5, v * 0.5 + 0.5); if (a > 0 && a < 1) p.r(A - 15 + R() * 30 + Math.sin(a * 6 + i) * 2, 70 - R() * 14 - a * 26, a < 0.5 ? 2 : 1, a < 0.5 ? 2 : 1, i % 3 ? C.r : C.o); } }

      // Sombra de la cabeza: se ensancha al acercarse
      const y = Math.round(27 + drop), near = Math.max(0, drop / 25);
      if (real && u > 0.85 && since < 0) p.r(m - 4 - near * 7, 70 - near * 2, 9 + near * 14, 4, '#b5ab8a');
      // Vástago, cabeza esmaltada y troquel de latón
      p.r(m - 4, 20, 9, y - 19, C.k); p.r(m - 3, 20, 7, y - 19, C.S); p.r(m - 2, 20, 2, y - 19, C.w); p.r(m + 2, 20, 1, y - 19, '#3b4c43');
      p.box(m - 8, y - 2, 17, 5, C.S, C.s); p.box(m - 17, y + 2, 35, 11, C.r, '#ff8a97', C.R); p.r(m - 15, y + 5, 2, 4, '#ff8a97'); p.r(m + 14, y + 5, 2, 4, C.R); p.spr('shield', m - 5, y + 2, { col: C.R });
      p.box(m - 12, y + 12, 25, 4, C.S, C.s); p.box(m - 8, y + 15, 17, 5, C.a, C.y, C.b);
      // Bancada superior: franjas de aviso, manómetro y piloto
      p.box(m - 33, 5, 67, 16, C.J, '#3d5470', C.j); for (let i = 0; i < 65; i++) if ((i >> 2) % 2) p.r(m - 32 + i, 17, 1, 3, C.a); else p.r(m - 32 + i, 17, 1, 3, C.k);
      const lit = since >= 0 && since < 1.2, a = -2.4 + near * 2.2 + (since >= 0 && since < 0.3 ? wave(t * 20) * 0.3 : 0);
      p.disc(m - 24, 11, 4, C.k); p.disc(m - 24, 11, 3, C.w); p.line(m - 24, 11, m - 24 + Math.cos(a) * 3, 11 + Math.sin(a) * 3, C.r);
      p.tc('X.509', m, 9, '#7f98ab'); p.box(m + 20, 8, 8, 6, lit ? C.n : !real ? C.R : C.h, lit ? C.L : undefined);

      // Golpe: polvo a ras de cinta, chispas y destello al levantar
      if (since >= 0 && since < 0.55) {
        const q = since / 0.55, z = Math.round(3 * (1 - q)), d = 19 + (1 - (1 - q) ** 3) * 16;
        for (const s of [-1, 1]) { p.disc(m + s * d, 73 - q * 3, z, C.s); p.disc(m + s * (d - 6), 74 - q * 6, Math.max(0, z - 1), C.S); for (let i = 0; i < 4; i++) p.r(m + s * (16 + q * (12 + i * 6)), 66 - Math.sin(q * Math.PI) * (6 + i * 5) + q * 8, 1 + (q < 0.4 ? 1 : 0), 1, i % 2 ? C.y : C.w); }
      }
      if (since > 0.75 && since < 1.5) { const q = (since - 0.75) / 0.75, r = 6 + q * 11; for (let i = 0; i < 8; i++) { const b = i * Math.PI / 4; p.r(m + Math.cos(b) * r, 67 + Math.sin(b) * r * 0.6, q < 0.5 ? 2 : 1, q < 0.5 ? 2 : 1, i % 2 ? C.n : C.y); } }

      // Operario y gata: el golpe los hace saltar
      const hop = since > 0.04 && since < 0.2 ? 2 : 0; p.spr('back', m - 39, 78 - hop); p.spr(since > 0 && since < 0.9 ? 'catsit' : 'catsleep', m + 36, (since > 0 && since < 0.9 ? 86 : 90) - hop);

      // Pantalla: estado y contador de sellados
      const X = w - 56, [msg, tint] = alarm ? [en ? 'FAKE!' : 'FALSO!', C.r] : lit ? [en ? 'VALID' : 'VALIDO', C.n] : [en ? 'SCAN' : 'LEYENDO', C.A];
      const done = n - Math.floor((n + 1) / FAKE) + (since >= 0 ? 1 : 0); // ponytail: cuenta desde que se abrió la página
      p.r(X + 24, 6, 2, 6, C.S); p.box(X, 11, 50, 25, C.k, C.S); p.r(X + 1, 34, 48, 1, tint); p.tc(msg, X + 25, 16, alarm && wave(t * 8) ? C.w : tint);
      if (alarm || lit) p.tc(alarm ? (en ? 'BLOCKED' : 'BLOQUEADO') : 'OK ' + String(done % 1000).padStart(3, '0'), X + 25, 25, alarm ? C.R : C.G); else { p.frame(X + 6, 25, 38, 5, C.G); p.r(X + 8, 27, 34 * scan, 1, C.A); }
    },
  };
}
