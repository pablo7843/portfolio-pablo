// Carátulas de los proyectos, en pixel art.
import { bake, C, rng, wave, type P, type Scene } from './kit';
type Draw = (p: P, t: number, W: number) => void;
const R0 = rng(11), stars = Array.from({ length: 46 }, () => [R0(), R0(), R0()]);
const qr = bake(21, 21, p => { const R = rng(5); for (let y = 0; y < 21; y++) for (let x = 0; x < 21; x++) if (R() > 0.5) p.r(x, y, 1, 1, C.w); for (const [x, y] of [[0, 0], [14, 0], [0, 14]]) { p.r(x - 1, y - 1, 9, 9, C.k); p.r(x, y, 7, 7, C.w); p.r(x + 1, y + 1, 5, 5, C.k); p.r(x + 2, y + 2, 3, 3, C.w); } });
const art: Draw[] = [
  (p, t, W) => { // Star Wars Nexus
    p.r(0, 0, W, 74, '#070716'); stars.forEach(([x, y, z]) => p.r((x * W - t * z * 9 + W * 9) % W, y * 74, 1, 1, z > 0.6 ? '#c9c4ff' : '#5a5590'));
    const x = W - 34; p.disc(x, 30, 21, '#8d93a8'); p.dots(x - 18, 34, 36, 14, '#5e6379'); p.r(x - 21, 30, 43, 2, '#3f4358'); p.disc(x - 7, 20, 6, '#5e6379'); p.disc(x - 7, 20, 3, '#a8ff9e'); p.r(x + 6, 14, 6, 1, '#6d7288'); p.r(x + 4, 38, 8, 1, '#6d7288');
    const y = 33 + Math.sin(t * 1.6) * 5, l = t * 90 % 70; p.spr('xwing', 20, y); if (l < 50) { p.r(38 + l, y, 7, 1, C.r); p.r(38 + l, y + 9, 7, 1, C.r); } p.r(15 - wave(t * 9), y + 4, 4, 2, C.A);
    p.tc('NEXUS', W / 2, 60, C.y, 2);
  },
  (p, t, W) => { // QR-Shield
    p.r(0, 0, W, 74, '#06170f'); p.dots(0, 0, W, 74, '#0a2418', 8); const x = W / 2 - 44; p.box(x - 4, 11, 52, 52, C.k, C.n); p.c.save(); p.c.scale(2, 2); p.c.imageSmoothingEnabled = false; p.c.drawImage(qr, Math.round((x + 1) / 2), 8); p.c.restore();
    const s = 14 + Math.abs(t * 0.5 % 2 - 1) * 45; p.r(x - 6, s, 56, 1, C.r); p.dots(x - 4, s + 1, 52, 3, '#7a1f2c'); p.spr('shield', W / 2 + 18, 18, { col: '#3ECF8E', k: 3 }); if (t % 4 > 3) p.tc('OK', W / 2 + 35, 58, C.n);
  },
  (p, t, W) => { // SecDash
    p.r(0, 0, W, 74, '#050d18'); p.r(0, 0, W, 9, '#0d1f36'); [C.r, C.A, C.n].forEach((c, i) => p.r(4 + i * 5, 3, 3, 3, c)); p.t('SECDASH', W - 34, 2, C.c);
    p.disc(34, 42, 26, '#0b2036'); p.disc(34, 42, 25, '#07131f'); p.r(9, 42, 51, 1, '#143a5a'); p.r(34, 17, 1, 51, '#143a5a'); for (let i = 0; i < 9; i++) { const a = t * 1.8 - i * 0.07; p.line(34, 42, 34 + Math.cos(a) * 24, 42 + Math.sin(a) * 24, i ? '#12507e' : C.c); } [[24, 30], [46, 50], [40, 28]].forEach(([x, y], i) => wave(t * 2 + i * 0.6) && p.r(x, y, 3, 3, i ? C.r : C.A));
    for (let i = 0; i < 7; i++) { const v = 8 + Math.abs(Math.sin(t * 0.8 + i)) * 26; p.r(70 + i * 7, 50 - v, 5, v, i === 4 ? C.r : '#2496ED'); } p.r(68, 51, W - 74, 1, '#143a5a'); p.t('IP 45.9.1.7  72/100', 68, 56, C.r); p.t('HASH ....... LIMPIO', 68, 64, C.n);
  },
  (p, t, W) => { // Code Security Reviewer
    p.r(0, 0, W, 74, '#0c1220'); p.r(0, 0, 12, 74, '#141c30'); const c = ['#61DAFB', C.p, C.A, C.n]; for (let i = 0; i < 12; i++) { p.t(String((i + 1) % 10), 4, 4 + i * 6, '#33415f'); let x = 16 + (i % 4) * 5; for (let j = 0; j < 4; j++) { const w = 6 + (i * 7 + j * 11) % 20; if (x + w > W - 6) break; p.r(x, 5 + i * 6, w, 2, i === 6 ? C.r : c[(i + j) % 4]); x += w + 3; } }
    const x = W / 2 + Math.sin(t * 0.9) * 26, y = 38 + Math.sin(t * 1.4) * 8; p.disc(x, y, 14, C.k); p.disc(x, y, 12, C.s); p.disc(x, y, 10, '#12324a'); p.spr('bug', x - 5, y - 5, { col: C.r }); for (let i = 0; i < 4; i++) p.line(x + 10 + i, y + 9, x + 21 + i, y + 20, i % 3 ? C.a : C.k);
  },
  (p, t, W) => { // Bot Discord
    p.r(0, 0, W, 74, '#171a35'); p.dots(0, 0, W, 74, '#20244a', 8); p.spr('robot', 16, 16 + wave(t * 2), { k: 3 });
    ['/BAN @SPAM', '/PLAY LOFI', 'PONG!'].forEach((s, i) => { if (Math.floor(t * 0.9) % 5 <= i) return; const w = s.length * 4 + 7; p.r(72, 10 + i * 19, w, 13, i === 2 ? C.n : '#5865F2'); p.r(70, 14 + i * 19, 2, 4, i === 2 ? C.n : '#5865F2'); p.t(s, 76, 14 + i * 19, i === 2 ? C.k : C.w); });
  },
  (p, t, W) => { // Shrtn.io
    p.r(0, 0, W, 74, '#06201d'); p.dots(0, 0, W, 74, '#0a2e29', 8); const q = t * 0.45 % 1, long = 'HTTPS://UNA-URL-LARGUISIMA.COM/A/B/C?ID=1337', x = W / 2;
    p.box(4, 12, W - 8, 13, C.k, '#0c6b60'); const off = Math.floor(q * long.length); p.t(long.slice(off, off + Math.floor((W - 16) / 4)), 8, 16, C.c);
    p.box(x - 20, 29, 40, 15, '#009688', '#5fe0d2', '#00594f'); for (let i = 0; i < 4; i++) p.r(x - 14 + i * 8, 34 + wave(t * 6 + i), 4, 4, C.k); p.spr('arrow', x + 24, 33, { col: C.n });
    p.box(x - 32, 49, 64, 15, C.k, C.n); p.tc('SHRTN.IO/' + 'X7F2K'.slice(0, 1 + Math.floor(q * 5)), x, 54, C.n);
  },
];
export default function cover(el: HTMLElement): Scene {
  const d = art[Number(el.dataset.n)];
  return { w: 132, h: 74, ox: () => 0, draw: (p, s) => d(p, s.t + Number(el.dataset.n), s.W) };
}
