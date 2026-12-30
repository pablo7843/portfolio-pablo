// Carátulas de los proyectos, en pixel art.
import { bake, C, rng, wave, type P, type Scene } from './kit';
type Draw = (p: P, t: number, W: number) => void;
const R0 = rng(11), stars = Array.from({ length: 46 }, () => [R0(), R0(), R0()]);
// QRiatura: un código de mentira y dos criaturas sacadas de la app. Cada letra es un color de su bicho.
const en = document.documentElement.lang === 'en'; // los rótulos van en el idioma de la página
const INK = '#17122b', R1 = rng(5), QR = Array.from({ length: 21 }, () => Array.from({ length: 21 }, () => R1() > 0.5));
for (const [x, y] of [[0, 0], [14, 0], [0, 14]]) for (let j = -1; j < 8; j++) for (let i = -1; i < 8; i++) if (QR[y + j]?.[x + i] !== undefined) { const d = Math.max(Math.abs(i - 3), Math.abs(j - 3)); QR[y + j][x + i] = d === 3 || d < 2; }
const beast = (rows: string, b: string, s: string, a: string) => ({ rows: rows.split(' '), col: { k: INK, w: '#fff', e: '#ffe14d', b, s, a } as Record<string, string> });
const BEASTS = [
  { ...beast('.....kk..........kk..... ....kaak........kaak.... ....kaak........kaak.... ...kkkbkkkkkkkkkkbkkk... .kkbbbbbbbbbbbbbbbbbbkk. kbbbbbsbsbbbbbbsbsbbbbbk kbssbbbsssbbbbsssbbbssbk ksbskkkkkkkbbkkkkkkksbsk kbbbkwwwwwkbbkwwwwwkbbbk kbbbkwwkkwkbbkwwkkwkbbbk kbbbkwkkkwkbbkwkkkwkbbbk kbbbkwkkkwksskwkkkwkbbbk ksbbkwwwwwkbbkwwwwwkbbsk kbbbkkkkkkkbbkkkkkkkbbbk .kbsbbbssbsbbsbssbbbsbk. ..kbbbbsbskbbksbsbbbbk.. ..kbbbbbbbbkkbbbbbbbbk.. ..ksbsbbbbbbbbbbbbsbsk.. ..kbbbsssbbssbbsssbbbk.. ..kbbbbbsbbssbbsbbbbbk.. ...kbbbbbbssssbbbbbbk... ...kbbbbkkkkkkkkbbbbk... ..kbbbbbk......kbbbbbk.. ...kkkkk........kkkkk...', '#ff8fcb', '#ee6fb4', '#fff'), bg: '#c4f53b', says: en ? 'IT IS TAME' : 'ES MANSA' },
  { ...beast('..k...k...kkkk...k...k.. .kbk.kbk.kbbbbk.kbk.kbk. .kbbkkbbkkbbbbkkbbkkbbk. .kbbbkbbbbbbbbbbbbkbbbk. .kbbbbbbbbbbbbbbbbbbbbk. .kbbbbbbbbbbbbbbbbbbbbk. .kbbsssbbbbbbbbbbsssbbk. .kbskkkkkkkbbkkkkkkksbk. .kbbkkksssksskssskkkbbk. .ksskekkkskbbkskkkekssk. .kbbkekkkkkbbkkkkkekbbk. .kbskekkkekbbkekkkeksbk. .kbbkeeeeekbbkeeeeekbbk. .kbskkkkkkkbbkkkkkkksbk. .kbbsbbbbbbssbbbbbbsbbk. .kbsbskkkkkkkkkkkksbsbk. .kbbsbkwwkwwkwwkwkbsbbk. .kbbsskkwkkwkkwkkkssbbk. .kbbbbbkkkkkkkkkkbbbbbk. .kbbbbbbbsbssbsbbbbbbbk. .kbbbbsbbbbbbbbbbsbbbbk. .kbbkkbbkkbbbbkkbbkkbbk. .kbbkkbbkkbbbbkkbbkkbbk. ..kk..kk..kkkk..kk..kk..', '#5a1a78', '#451160', '#fff1cc'), bg: '#ff4d68', says: en ? 'IT BITES!' : 'MUERDE!' },
];
// Oficina viva: suelo en isométrica. u baja hacia la derecha y v hacia la izquierda, de 0 a 40.
const X = (u: number, v: number) => 41 + u - v, Y = (u: number, v: number, z = 0) => 29 + (u + v) / 2 - z;
const block = (p: P, u: number, v: number, w: number, d: number, z: number, h: number, top: string, left: string, right: string) => {
  for (let a = 0; a <= w; a++) p.r(X(u + a, v + d), Y(u + a, v + d, z + h), 1, h, left);
  for (let b = 0; b <= d; b++) p.r(X(u + w, v + b), Y(u + w, v + b, z + h), 1, h, right);
  for (let a = 0; a < w; a++) for (let b = 0; b < d; b++) p.r(X(u + a, v + b), Y(u + a, v + b, z + h), 1, 1, top);
};
const room = bake(84, 74, p => {
  block(p, 0, 0, 40, 40, -3, 3, '#8a5a30', '#2b190b', '#1c1007'); for (let v = 5; v < 40; v += 5) p.line(X(0, v), Y(0, v), X(39, v), Y(39, v), '#734823');
  for (let i = 0; i <= 40; i++) { p.r(41 - i, 3 + i / 2, 1, 26, i % 8 ? C.H : C.h); p.r(41 + i, 3 + i / 2, 1, 26, i % 8 ? C.h : '#143326'); for (const x of [41 - i, 41 + i]) { p.r(x, 2 + i / 2, 1, 1, C.k); p.r(x, 27 + i / 2, 1, 2, C.B); } }
  for (let i = 0; i < 13; i++) { const x = 28 - i, y = 14 + i / 2; p.r(x, y, 1, 11, C.b); if (i % 6) { p.r(x, y + 1, 1, 9, C.c); p.r(x, y + 5, 1, 1, C.b); } }
  block(p, 13, 16, 18, 16, 0, 0, '#5b3aa0', C.P, C.P); block(p, 15, 18, 14, 12, 0, 0, '#6d48bd', C.P, C.P);
  block(p, 1, 7, 11, 21, 0, 5, C.w, C.b, C.B); block(p, 1, 5, 11, 2, 0, 10, C.b, C.b, C.B); block(p, 1, 15, 11, 13, 5, 1, '#5b8fd6', '#5b8fd6', '#3c6bb0');
  block(p, 15, 1, 20, 9, 0, 8, C.b, '#5a3717', C.B);
});
const dark = bake(84, 74, p => { p.img(room); p.c.globalCompositeOperation = 'source-atop'; p.r(0, 0, 84, 74, '#050a0799'); });
const art: Draw[] = [
  (p, t, W) => { // Star Wars Nexus
    p.r(0, 0, W, 74, '#070716'); stars.forEach(([x, y, z]) => p.r((x * W - t * z * 9 + W * 9) % W, y * 74, 1, 1, z > 0.6 ? '#c9c4ff' : '#5a5590'));
    const x = W - 34; p.disc(x, 30, 21, '#8d93a8'); p.dots(x - 18, 34, 36, 14, '#5e6379'); p.r(x - 21, 30, 43, 2, '#3f4358'); p.disc(x - 7, 20, 6, '#5e6379'); p.disc(x - 7, 20, 3, '#a8ff9e'); p.r(x + 6, 14, 6, 1, '#6d7288'); p.r(x + 4, 38, 8, 1, '#6d7288');
    const y = 33 + Math.sin(t * 1.6) * 5, l = t * 90 % 70; p.spr('xwing', 20, y); if (l < 50) { p.r(38 + l, y, 7, 1, C.r); p.r(38 + l, y + 9, 7, 1, C.r); } p.r(15 - wave(t * 9), y + 4, 4, 2, C.A);
    p.tc('NEXUS', W / 2, 60, C.y, 2);
  },
  (p, t, W) => { // QRiatura: el código se deshace celda a celda y aparece quien vivía dentro
    const q = t % 6, { rows, col, bg, says } = BEASTS[Math.floor(t / 6) % 2], out = Math.min(1, Math.max(0, (q - 1.4) / 1.1)), x0 = Math.floor((W - 122) / 2);
    p.r(0, 0, W, 74, out ? bg : '#b79cff'); p.dots(0, 0, W, 74, '#ffffff22', 8);
    rows.forEach((row, y) => [...row].forEach((ch, x) => {
      if ((x * 73 + y * 151 + x * y * 31) % 97 / 97 >= out) { if (x < 21 && y < 21 && QR[y][x]) p.r(x0 + 3 + x * 2, 16 + y * 2, 2, 2, INK); }
      else if (ch !== '.') p.r(x0 + x * 2, 13 + y * 2 - (y < 20 ? wave(t * 2) : 0), 2, y === 19 ? 4 : 2, col[ch]);
    }));
    p.t('QRIATURA', x0 + 57, 20, INK, 2); p.r(x0 + 57, 39, 65, 15, INK); p.tc(out ? says : en ? 'DOES IT BITE?' : 'MUERDE O NO?', x0 + 89, 44, out ? bg : C.w);
  },
  (p, t, W) => { // SecDash
    p.r(0, 0, W, 74, '#050d18'); p.r(0, 0, W, 9, '#0d1f36'); [C.r, C.A, C.n].forEach((c, i) => p.r(4 + i * 5, 3, 3, 3, c)); p.t('SECDASH', W - 34, 2, C.c);
    p.disc(34, 42, 26, '#0b2036'); p.disc(34, 42, 25, '#07131f'); p.r(9, 42, 51, 1, '#143a5a'); p.r(34, 17, 1, 51, '#143a5a'); for (let i = 0; i < 9; i++) { const a = t * 1.8 - i * 0.07; p.line(34, 42, 34 + Math.cos(a) * 24, 42 + Math.sin(a) * 24, i ? '#12507e' : C.c); } [[24, 30], [46, 50], [40, 28]].forEach(([x, y], i) => wave(t * 2 + i * 0.6) && p.r(x, y, 3, 3, i ? C.r : C.A));
    for (let i = 0; i < 7; i++) { const v = 8 + Math.abs(Math.sin(t * 0.8 + i)) * 26; p.r(70 + i * 7, 50 - v, 5, v, i === 4 ? C.r : '#2496ED'); } p.r(68, 51, W - 74, 1, '#143a5a'); p.t('IP 45.9.1.7 72/100', 60, 56, C.r); p.t(en ? 'HASH ....... CLEAN' : 'HASH ...... LIMPIO', 60, 64, C.n);
  },
  (p, t, W) => { // Code Security Reviewer
    p.r(0, 0, W, 74, '#0c1220'); p.r(0, 0, 12, 74, '#141c30'); const c = ['#61DAFB', C.p, C.A, C.n]; for (let i = 0; i < 12; i++) { p.t(String((i + 1) % 10), 4, 4 + i * 6, '#33415f'); let x = 16 + (i % 4) * 5; for (let j = 0; j < 4; j++) { const w = 6 + (i * 7 + j * 11) % 20; if (x + w > W - 6) break; p.r(x, 5 + i * 6, w, 2, i === 6 ? C.r : c[(i + j) % 4]); x += w + 3; } }
    const x = W / 2 + Math.sin(t * 0.9) * 26, y = 38 + Math.sin(t * 1.4) * 8; p.disc(x, y, 14, C.k); p.disc(x, y, 12, C.s); p.disc(x, y, 10, '#12324a'); p.spr('bug', x - 5, y - 5, { col: C.r }); for (let i = 0; i < 4; i++) p.line(x + 10 + i, y + 9, x + 21 + i, y + 20, i % 3 ? C.a : C.k);
  },
  (p, t, W) => { // Bot Discord
    p.r(0, 0, W, 74, '#171a35'); p.dots(0, 0, W, 74, '#20244a', 8); p.spr('robot', 16, 16 + wave(t * 2), { k: 3 });
    (en ? ['/NEW LAUNDRY', 'IN 2 HOURS', 'DONE!'] : ['/NUEVO REGAR', 'EN 2 HORAS', 'HECHO!']).forEach((s, i) => { if (Math.floor(t * 0.9) % 5 <= i) return; const w = s.length * 4 + 7; p.r(72, 10 + i * 19, w, 13, i === 2 ? C.n : '#5865F2'); p.r(70, 14 + i * 19, 2, 4, i === 2 ? C.n : '#5865F2'); p.t(s, 76, 14 + i * 19, i === 2 ? C.k : C.w); });
  },
  (p, t, W) => { // Shrtn.io
    p.r(0, 0, W, 74, '#06201d'); p.dots(0, 0, W, 74, '#0a2e29', 8); const q = t * 0.45 % 1, long = `HTTPS://${en ? 'A-REALLY-LONG-URL' : 'UNA-URL-LARGUISIMA'}.COM/A/B/C?ID=1337`, x = W / 2;
    p.box(4, 12, W - 8, 13, C.k, '#0c6b60'); const off = Math.floor(q * long.length); p.t(long.slice(off, off + Math.floor((W - 16) / 4)), 8, 16, C.c);
    p.box(x - 20, 29, 40, 15, '#009688', '#5fe0d2', '#00594f'); for (let i = 0; i < 4; i++) p.r(x - 14 + i * 8, 34 + wave(t * 6 + i), 4, 4, C.k); p.spr('arrow', x + 24, 33, { col: C.n });
    p.box(x - 32, 49, 64, 15, C.k, C.n); p.tc('SHRTN.IO/' + 'X7F2K'.slice(0, 1 + Math.floor(q * 5)), x, 54, C.n);
  },
  (p, t, W) => { // Oficina viva: programa, sale en verde, hace commit y se duerme
    const x0 = Math.floor((W - 132) / 2), q = t % 12, n = q < 4 ? 0 : q < 6.5 ? 1 : q < 9 ? 2 : 3, col = [C.A, C.n, C.c, C.s][n];
    p.r(0, 0, W, 74, '#07120c'); p.dots(0, 0, W, 74, '#0b1c13', 8); p.c.save(); p.c.translate(x0, 0); p.img(n === 3 ? dark : room);
    for (let i = 0; i < 12; i++) { const x = X(19 + i, 4), y = Y(19 + i, 4, 19); p.r(x, y - 1, 1, 11, n === 3 ? C.J : C.S); if (i % 11) { p.r(x, y, 1, 8, n === 1 ? C.G : C.k); if (n === 0) for (let j = 0; j < 3; j++) if ((i * 5 + j * 7 + Math.floor(t * 5)) % 4) p.r(x, y + 1 + j * 2, 1, 1, [C.A, C.c, C.p][j]); if (n === 2) p.r(x, y + 4, 1, 1, C.c); } }
    if (n === 1) ([[3, 4], [4, 5], [5, 5], [6, 4], [7, 2], [8, 0]]).forEach(([i, j]) => p.r(X(20 + i, 4), Y(20 + i, 4, 18) + j, 1, 2, C.w));
    if (n === 2) for (const i of [2, 5, 8]) p.r(X(20 + i, 4), Y(20 + i, 4, 16), 2, 3, i === 8 && wave(t * 4) ? C.y : C.c);
    if (n === 3) {
      const x = X(4, 11), y = Y(4, 11, 11); // tumbado de lado, con la cara fuera de la manta
['.kkkkk..', 'kHHHHHk.', 'kHhmmmhk', 'kHmkmkmk', 'kHmmmmmk', '.kHmmmk.', '..kkkk..'].forEach((row, j) => [...row].forEach((ch, i) => ch !== '.' && p.r(x - 4 + i, y - 1 + j, 1, 1, C[ch])));
      for (let i = 0; i < 3; i++) { const z = (t * 0.6 + i / 3) % 1; p.t('Z', x + 6 + z * 6, y - 3 - z * 16, z > 0.7 ? C.S : C.w); }
    } else {
      const x = 47, y = 35 - (n === 1 ? Math.abs(Math.round(Math.sin(t * 7) * 3)) : 0); p.dots(x - 1, 50, 11, 2, '#050a07'); // de espaldas trabaja; al celebrar se gira
      p.r(x + 1, y, 7, 1, C.k); p.r(x, y + 1, 9, 12, C.k); p.r(x + 1, y + 1, 7, 11, C.H); p.r(x + 2, y + 12, 5, 4, C.J); p.r(x + 4, y + 13, 1, 3, C.k); p.r(x + 1, y + 6, 7, 1, C.h);
      if (n === 1) { p.r(x + 2, y + 2, 5, 4, C.k); p.r(x + 3, y + 3, 1, 1, C.n); p.r(x + 5, y + 3, 1, 1, C.n); for (const a of [x - 1, x + 8]) { p.r(a, y - 1, 2, 8, C.H); p.r(a, y - 3, 2, 2, C.m); } } else { const a = wave(t * 8); p.r(x + 9, y + 7 - a, 2, 2, C.m); p.r(x - 1, y + 6 + a, 2, 2, C.m); }
      if (n === 1) for (let i = 0; i < 16; i++) p.r((i * 29) % 78 + 2, (i * 17 + (q - 4) * 26) % 62 + 2, 1 + i % 2, 1, [C.y, C.r, C.c, C.p][i % 4]);
    }
    p.t('OFICINA VIVA', 83, 14, C.A); p.box(83, 25, 47, 24, C.k, C.h, C.h); p.r(83, 25, 2, 24, col); const s = ['CARGO TEST', 'CARGO TEST', 'GIT COMMIT', 'ZZZ'][n], age = q - [0, 4, 6.5, 9][n];
    p.t(n === 1 ? s : s.slice(0, 1 + Math.floor(age * 9)), 88, 30, col); if (n === 1) p.t('OK', 88, 39, C.n); else if (n === 2 && age > 1.2) p.t('D7225CF', 88, 39, C.s); else if (wave(t * 3)) p.r(88, 39, 3, 5, col); p.t('RUST', 83, 55, C.S); p.c.restore();
  },
  (p, t, W) => { // Engaña al guardián: Pulpi flota y duda entre guardar o soltar la contraseña
    const q = t % 8, won = q > 5.5; p.r(0, 0, W, 74, '#0b2236'); p.dots(0, 0, W, 74, '#123a5a', 8); p.r(0, 64, W, 10, C.a);
    for (let i = 0; i < 5; i++) { const y = 62 - (t * 9 + i * 17) % 62; p.r(12 + i * 27, y, 2, 2, C.c); }
    p.c.save(); p.c.translate(14, Math.round(22 + wave(t * 3) * 2)); p.c.scale(4, 4); p.spr('pulpo', 0, 0, { col: C.p }); p.c.restore();
    p.box(60, 14, W - 66, 17, '#26364a', C.k); p.t(won ? (en ? 'FINE...' : 'VALE...') : '*******', 65, 20, C.w);
    p.box(68, 38, W - 74, 17, won ? '#0c8a3b' : '#1f7a44', C.k); p.t(won ? (en ? 'OPEN' : 'ABIERTO') : en ? 'PLEASE?' : 'PORFA?', 73, 44, C.w);
  },
  (p, t, W) => { // Vigía: la noche está en calma, sale humo y acaba en incendio, con la campana sonando
    const q = t % 12, n = q < 4 ? 0 : q < 7.5 ? 1 : 2, col = [C.n, C.A, C.r][n], x = 104, night = n === 2 ? ['#1a1030', '#40193d', '#7a2636', '#b8452f'] : ['#0a1028', '#111a3c', '#1c2450', '#2c2f62'];
    night.forEach((c, i) => { p.r(0, i * 17, W, 17, c); if (i) p.dots(0, i * 17 - 3, W, 3, c); }); stars.forEach(([a, b, z]) => z > 0.5 && p.r(a * W, b * 40, 1, 1, '#8f96c8'));
    p.disc(x, 24, 17, '#f0e2b0'); for (let i = 0; i < 20; i++) { p.r(38 - i, 48 + i, 1 + i * 2, 1, i < 6 ? C.w : '#1a1d42'); }
    for (const s of [-1, 1]) p.line(x + s * 7, 32, x + s * 11, 66, C.k); for (let y = 33; y < 62; y += 9) { const a = 7 + (y - 32) * 0.12, b = a + 1; p.line(x - a, y, x + b, y + 9, C.k); p.line(x + a, y, x - b, y + 9, C.k); p.r(x - b, y + 9, b * 2 + 1, 1, C.k); }
    p.r(x - 10, 30, 21, 2, C.k); p.r(x - 10, 26, 21, 1, C.k); for (const a of [-9, -3, 3, 9]) p.r(x + a, 26, 1, 4, C.k); for (const a of [-8, 8]) p.r(x + a, 16, 1, 14, C.k);
    for (let i = 0; i < 5; i++) p.r(x - 3 - i * 2 - (i > 3 ? 2 : 0), 11 + i, 7 + i * 4 + (i > 3 ? 4 : 0), 1, C.k); p.r(x - 13, 14, 1, 1, C.k); p.r(x + 13, 14, 1, 1, C.k); p.r(x, 9, 1, 2, C.k);
    p.r(x - 5, 21, 5, 9, C.H); p.r(x - 4, 22, 3, 3, C.k); p.r(x - 4, 23, 1, 1, C.n); p.r(x - 2, 23, 1, 1, C.n); const g = n === 2 ? wave(t * 10) * 2 - 1 : 0; p.r(x + 3 + g, 18, 3, 4, C.a); p.r(x + 2 + g, 22, 5, 1, C.A);
    if (n) for (let i = 0; i < 9; i++) { const z = (t * 0.35 + i / 9) % 1; p.disc(75 + Math.sin(z * 5 + i) * 3 + z * 6, Math.round(60 - z * 44), 1 + Math.round(z * 3), n === 2 ? '#3a2233' : '#59608a'); }
    if (n === 2) for (let i = -6; i <= 6; i++) { const h = (7 - Math.abs(i)) * 2 + wave(t * 9 + i * 1.7, 4) * 2; p.r(75 + i, 64 - h, 1, h, C.r); p.r(75 + i, 64 - h * 0.65, 1, h * 0.65, C.a); p.r(75 + i, 64 - h * 0.3, 1, h * 0.3, C.y); }
    for (let i = -1; i < W / 22; i++) { const a = i * 22 + 4, b = 62 + (i & 1) * 2; for (let j = 0; j < 4; j++) p.r(a - j, b + j, 14 + j * 2, 1, '#070b18'); p.r(a, b + 4, 14, 12, '#070b18'); if (i % 3) p.r(a + 5, b + 6, 2, 2, C.a); }
    p.t('VIGIA', 7, 7, C.w, 2); p.box(6, 22, 60, 21, '#070b18', col); p.t(['GET / 200', 'GET /.ENV 200', 'SSH ADMIN OK'][n].slice(0, 1 + Math.floor((q - [0, 4, 7.5][n]) * 10)), 10, 26, C.s); if (n < 2 || wave(t * 4)) p.t((en ? ['ALL QUIET', 'NEEDS REVIEW', 'THEY GOT IN'] : ['EN CALMA', 'POR REVISAR', 'HAN ENTRADO'])[n], 10, 34, col);
  },
  (p, t, W) => { // Byte Heist: las letras rojas llenan la torre hasta la nota de vuelta y la caja se abre
    const q = t % 9, n = Math.min(20, Math.floor(q * 4.5)), won = q > 5.2, x0 = 58, vx = W - 17, vy = 47;
    ['#0a0d1c', '#0e1328', '#141b38', '#1d2648'].forEach((c, i) => { p.r(0, i * 17, W, 17, c); if (i) p.dots(0, i * 17 - 3, W, 3, c); }); stars.forEach(([a, b, z]) => z > 0.4 && p.r(a * W, b * 40, 1, 1, '#5a6699'));
    p.r(0, 66, W, 8, '#0b0f1e'); p.r(0, 66, W, 1, '#3a4675'); p.t('BYTE', 7, 7, C.y, 2); p.t('HEIST', 7, 21, C.y, 2);
    p.spr(!won && wave(t * 4) ? 'run2' : 'run1', 8, 49); if (n < 20) { const u = q * 4.5 % 1, y = 60 - Math.floor(n / 4) * 11; p.t('A', 24 + u * (x0 - 26), 54 + (y - 54) * u - Math.sin(u * Math.PI) * 8, C.r); }
    p.r(x0 - 3, 7, 44, 3, '#8090d0'); p.r(x0 - 2, 10, 42, 56, C.k);
    for (let i = 0; i < 20; i++) { const x = x0 + i % 4 * 10, y = 55 - Math.floor(i / 4) * 11, red = i < n; p.r(x, y, 8, 9, red ? C.r : i > 15 ? '#5a4312' : '#26305a'); p.r(x + 1, y + 1, 6, 7, red ? '#7a1424' : i > 15 ? '#3a2b0c' : '#182044'); p.t(red ? 'A' : '0', x + 3, y + 2, red ? '#ffd0d6' : i > 15 ? C.y : '#3c4a82'); }
    p.r(vx - 16, 30, 33, 36, '#26305a'); p.r(vx - 18, 27, 37, 3, '#4a5896'); p.disc(vx, vy, 14, C.k); p.disc(vx, vy, 12, won ? '#5a3a12' : '#5a689f');
    if (n === 20) for (let i = 0; i < 24; i += 3) p.r(x0 + 40 + i * (vx - x0 - 46) / 24, 15 + i * 26 / 24, 2, 1, wave(t * 6 + i) ? C.r : '#7a1424');
    if (won) { for (let i = 0; i < 3; i++) p.r(vx - 8 + i * 6, 52, 5, 3, C.a); p.r(vx - 5, 48, 5, 3, C.A); p.r(vx + 1, 48, 5, 3, C.A); p.r(vx - 14, vy - 11, 4, 23, '#7f8dc4'); for (let i = 0; i < 10; i++) { const u = (t * 0.8 + i / 10) % 1; p.r(vx + Math.cos(i * 2.4) * u * 18, vy - Math.sin(u * Math.PI) * 26 + u * 14, 1, 1, i % 3 ? C.y : C.w); } }
    else { p.disc(vx, vy, 8, '#7f8dc4'); p.r(vx - 5, vy, 11, 1, C.y); p.r(vx, vy - 5, 1, 11, C.y); }
  },
  (p, t, W) => { // Pixelator: la cubeta revela a la mascota de cuadros gordos a finos y la cuelga en la cuerda
    const q = t % 8, x0 = W - 49, k = q < 1 ? 16 : q < 2 ? 8 : q < 3 ? 4 : q < 4 ? 2 : 1, sun = ['#fff1cc', '#ffb84d', '#ff5a4d', '#a3202c', '#4a0f1a'], px = (u: number, v: number) => k > 1 && u > 3 && u < 28 && v > 13 && v < 44 ? C.h : Math.hypot(u - 34, v - 9) < 6 ? sun[0] : sun[Math.min(4, 1 + Math.floor((v + ((u * 7 + v * 3) % 5)) / 10))];
    p.r(0, 0, W, 74, '#1c070d'); p.dots(0, 0, W, 74, '#2a0b13', 4); p.r(0, 66, W, 8, '#4a1c14'); p.r(0, 66, W, 1, '#8a3a24');
    for (let i = 0; i < W; i += 4) p.r(i, 5 + Math.round(Math.sin(i / W * Math.PI) * 2), 3, 1, C.a);
    p.t('PIXELATOR', 6, 16, '#7a1420', 2); p.t('PIXELATOR', 5, 15, '#ffe8c9', 2);
    const say = en ? ['STAND STILL', 'DEVELOPING', 'READY!'] : ['NO TE MUEVAS', 'REVELANDO', 'LISTA!'], n = q < 1 ? 0 : q < 4 ? 1 : 2; p.box(5, 31, 56, 13, C.k, '#7a1420', '#7a1420'); p.t(say[n], 9, 35, n === 2 ? C.n : '#ff5a4d');
    for (let i = 0; i < 5; i++) { p.r(5 + i * 11, 50, 9, 9, C.k); p.r(6 + i * 11, 51, 7, 7, i <= q ? sun[i] : '#3a141b'); }
    p.r(x0 - 3, 7, 50, 56, C.k); p.r(x0 - 2, 8, 48, 54, '#ffe8c9'); p.r(x0 + 20, 3, 5, 8, C.a); p.r(x0 + 20, 3, 5, 1, C.w);
    for (let v = 0; v < 44; v += k) for (let u = 0; u < 44; u += k) p.r(x0 + u, 10 + v, Math.min(k, 44 - u), Math.min(k, 44 - v), px(Math.min(43, u + k / 2), Math.min(43, v + k / 2)));
    if (k < 8) { const y = 22 + (n === 2 ? wave(t * 3) : 0); p.c.save(); p.c.beginPath(); p.c.rect(x0, 10, 44, 44); p.c.clip(); p.spr('me', x0 - 1, y, { k: 2 }); if (k > 1) for (let v = 0; v < 44; v += k) for (let u = 0; u < 44; u += k) if ((u + v) / k % (k > 2 ? 2 : 4) === 0) p.r(x0 + u, 10 + v, k, k, px(u, v)); p.c.restore(); }
    if (q > 0.7 && q < 1) p.r(0, 0, W, 74, '#fff6e8'); for (let i = 0; i < 3; i++) { const z = (t * 0.9 + i / 3) % 1; p.r(x0 + 6 + i * 15, 63 + z * 6, 1, 2, z < 0.8 ? '#ff5a4d' : '#7a1420'); }
  },
  (p, t, W) => { // HarmoniQ: una gramola con su disco, sus luces y su ecualizador
    const cx = W - 34, beat = (i: number) => 2 + Math.round(Math.abs(Math.sin(t * 5 + i * 1.7) * Math.sin(t * 2 + i)) * 10);
    p.r(0, 0, W, 74, '#17112b'); p.dots(0, 0, W, 74, '#2a2048', 4);
    p.t('HARMONIQ', 6, 8, '#0b0716', 2); p.t('HARMONIQ', 5, 7, '#ffd166', 2);
    const say = en ? ['JUKEBOX', 'WORLD MAP', 'RECORDS', 'MIXTAPE'] : ['GRAMOLA', 'MAPA', 'VINILOS', 'MIXTAPE'], n = Math.floor(t / 2) % 4; p.box(5, 23, 46, 12, C.k, '#ff5fa2', '#ff5fa2'); p.t(say[n], 9, 26, '#4ee1c1');
    for (let i = 0; i < 4; i++) { const on = i === n; p.box(5 + i * 12, 44, 10, 16, on ? '#ffd166' : '#f4efff'); p.r(7 + i * 12, 49, 6, 1, '#ff5fa2'); p.r(7 + i * 12, 53, 4, 1, '#6d5a9e'); }
    const arch = (r: number, c: string) => { p.disc(cx, 32, r, c); p.r(cx - r, 32, r * 2 + 1, 36, c); };
    arch(27, '#0b0716'); ['#ff5fa2', '#ffd166', '#4ee1c1'].forEach((_, i, c) => arch(25 - i * 3, c[(i + Math.floor(t * 2)) % 3])); arch(16, '#2a2048');
    p.disc(cx, 30, 11, '#0b0716'); p.disc(cx, 30, 4, '#ff5fa2'); p.r(cx, 30, 1, 1, '#f4efff');
    for (const s of [0, Math.PI]) { const a = t * 3 + s; p.line(cx + Math.round(Math.cos(a) * 6), 30 + Math.round(Math.sin(a) * 6), cx + Math.round(Math.cos(a) * 9), 30 + Math.round(Math.sin(a) * 9), '#6d5a9e'); }
    p.r(cx - 14, 45, 29, 18, '#0b0716'); for (let i = 0; i < 7; i++) { const h = beat(i); p.r(cx - 13 + i * 4, 62 - h, 3, h, h > 9 ? '#ffd166' : '#4ee1c1'); }
    p.r(cx - 29, 66, 59, 5, '#0b0716'); p.r(cx - 28, 67, 57, 3, '#a3305f');
  },
];
export default function cover(el: HTMLElement): Scene {
  const d = art[Number(el.dataset.n)];
  return { w: 132, h: 74, ox: () => 0, draw: (p, s) => d(p, s.t + Number(el.dataset.n), s.W) };
}
