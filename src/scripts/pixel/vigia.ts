// Vigía en panorámica: la torre vigila los tejados. En calma, con humo o en llamas, como el panel de verdad.
import { bake, C, rng, wave, type P, type Scene } from './kit';
const en = document.documentElement.lang === 'en', INK = '#070b18';
const SKY = [['#0a1028', '#101a3e', '#17265a', '#234079', '#3a5f9a'], ['#121a30', '#1e2a44', '#304058', '#4a5a70', '#6d7a8a'], ['#1a1030', '#40193d', '#7a2636', '#b8452f', '#e8763a']];
const COL = [C.n, C.A, C.r];
const SAY = en ? ['ALL QUIET', 'WORTH A LOOK', 'THEY GOT IN!'] : ['TODO EN CALMA', 'HAY QUE MIRARLO', '¡HAN ENTRADO!'], ASK = en ? 'HAS ANYONE GOT IN?' : '¿ME HAN ENTRADO?';
const LOGS = [['203.0.113.20 SSH MARTA KEY OK', '192.0.2.14 GET / 200', '198.51.100.7 GET /WP-LOGIN 404', '198.51.100.7 GET /ADMIN 404'], ['198.51.100.7 GET /BACKUP.ZIP 404', '198.51.100.7 GET /../PASSWD 400', '198.51.100.7 GET /.ENV 200', en ? '> IT ANSWERED 200. CHECK IT' : '> HA RESPONDIDO 200. MIRALO'], ['203.0.113.99 SSH ROOT FAIL', '203.0.113.99 SSH TEST FAIL', '203.0.113.99 SSH ADMIN FAIL X4', '203.0.113.99 SSH ADMIN ACCEPTED', en ? '> ALERT SENT TO DISCORD' : '> AVISO ENVIADO A DISCORD']];
const TRY = ['123456', 'ROOT', 'ADMIN', '/.ENV', "' OR 1=1", 'QWERTY', '../..'];
const roof = (p: P, x: number, y: number, w: number, ink: string, lit: string, on: boolean) => { for (let j = 0; j < 7; j++) p.r(x + 6 - j - (j > 4 ? 2 : 0), y + j, w - 12 + j * 2 + (j > 4 ? 4 : 0), 1, ink); p.r(x - 3, y + 4, 2, 2, ink); p.r(x + w + 1, y + 4, 2, 2, ink); p.r(x + 4, y + 7, w - 8, 40, ink); if (on) for (let i = 0; i < 2; i++) p.r(x + w / 2 - 6 + i * 7, y + 11, 4, 4, lit); };

export default function watch(el: HTMLElement): Scene {
  const big = el.clientWidth > 700, u = big ? 4 : 2, h = big ? 108 : 150, w = el.clientWidth / u - .01, F = h - 17;
  let key = 0, skies: HTMLCanvasElement[] = [], town: HTMLCanvasElement[] = [], n = 0, was = 0, q = 0;
  const raiders = [0, 1, 2].map(i => ({ x: -20 - i * 46, v: 24 + i * 5, out: 0, s: i * 2 }));
  return {
    w, h, ox: () => 0,
    down() { was = n; n = (n + 1) % 3; q = 0; },
    draw(p, { t, dt, W }) {
      const logs = W > 260, X = Math.round(W * (big ? .76 : .72)), M = big ? 44 : 78, fx = Math.round(W * (big ? .56 : .36)), d = dt > 5 ? 0 : dt; if (dt > 5) { n = was = 2; q = 5; }
      if (key !== W) {
        key = W; skies = SKY.map((s, k) => bake(W, h, b => { const R = rng(9), bh = Math.ceil(h / s.length); s.forEach((c, i) => { b.r(0, i * bh, W, bh, c); if (i) { b.dots(0, i * bh - 4, W, 4, c); b.dots(0, i * bh - 8, W, 4, c, 4); } }); for (let i = 0; i < W / 4; i++) b.r(R() * W, R() * h * .55, 1, 1, R() > .6 ? '#dfe6ff' : '#7f8fc8');
          for (const r of [46, 40]) b.disc(X, M, r, k === 2 ? '#ffb06a22' : '#f0e2b01c'); b.disc(X, M, 33, '#f0e2b0'); b.disc(X - 10, M - 9, 5, '#e0cf96'); b.disc(X + 12, M + 11, 7, '#e0cf96');
          const mx = Math.round(W * (big ? .4 : .3)), H = big ? 50 : 46, body = ['#1c2f66', '#33425a', '#4a1f3c'][k]; for (let i = 0; i < H; i++) { const a = 5 + i * 1.25 + (i * i) / 70; b.r(mx - a, F - H + i, a * 2, 1, i < 12 + (i % 3) ? '#e8ecff' : body); } for (let i = -5; i < 6; i++) b.r(mx + i * 4, F - H + 11, 3, 3 + (i * i * 7) % 6, '#e8ecff'); }));
        town = [0, 1].map(k => bake(W + 20, h, b => { const R = rng(k ? 5 : 3); for (let x = -8; x < W + 10;) { const v = (k ? 34 : 24) + Math.floor(R() * 14); roof(b, x, (k ? F : F - 12) + Math.floor(R() * 4), v, k ? INK : '#121a38', '#ffc45a', R() > (k ? .3 : .6)); x += v + 3; } }));
      }
      q += d; if (q > [6.5, 5.5, 8][n]) { was = n; n = (n + 1) % 3; q = 0; }
      const mix = Math.min(1, q / .8), fire = n === 2 ? mix : was === 2 ? 1 - mix : 0, smoke = n ? 1 : 1 - mix;
      p.img(skies[was]); p.c.globalAlpha = mix; p.img(skies[n]); p.c.globalAlpha = 1;
      for (let i = 0; i < 6; i++) { const y = (big ? 38 : 66) + i * 6, l = 30 + i * 13 % 40, x = (i * 71 + t * (2 + i % 3)) % (W + l) - l; p.r(x, y, l, 2, '#ffffff26'); p.r(x + 8, y - 2, l * .5, 2, '#ffffff1a'); }
      p.img(town[0]);
      if (n || (was && mix < 1)) for (let i = 0; i < 16; i++) { const z = (t * .22 + i / 16) % 1; p.c.globalAlpha = smoke * (1 - z) * .8; p.disc(fx + Math.sin(z * 6 + i) * 6 + z * 20, Math.round(F - 6 - z * (big ? 78 : 70)), 2 + Math.round(z * 7), fire > .5 ? '#2a1626' : '#a9b2c4'); } p.c.globalAlpha = 1;
      // Torre: tejado, vigilante, campana y patas
      const by = big ? 22 : 56, sway = n === 2 ? wave(t * 10) * 4 - 2 : 0;
      for (const s of [-1, 1]) for (const o of [0, 1]) p.line(X + s * (13 + o), by + 30, X + s * (22 + o), F + 14, INK); for (let y = by + 32, a = 13; y < F + 8; y += 13, a += 2) { p.line(X - a, y, X + a + 2, y + 13, INK); p.line(X + a, y, X - a - 2, y + 13, INK); p.r(X - a - 2, y + 13, a * 2 + 5, 1, INK); }
      p.r(X - 20, by + 28, 41, 3, INK); p.r(X - 20, by + 21, 41, 1, INK); for (let i = -20; i <= 20; i += 8) p.r(X + i, by + 21, 1, 7, INK); for (const a of [-15, 14]) p.r(X + a, by, 2, 28, INK); for (let i = 0; i < 10; i++) p.r(X - 5 - i * 2 - (i > 7 ? 4 : 0), by - 8 + i, 11 + i * 4 + (i > 7 ? 8 : 0), 1, INK); p.r(X - 27, by - 1, 2, 2, INK); p.r(X + 26, by - 1, 2, 2, INK); p.r(X - 1, by - 12, 3, 4, INK);
      p.spr('back', X - 13, by + 12, {}); p.r(X - 20, by + 28, 41, 3, INK);
      p.r(X + 8, by + 2, 1, 5, INK); p.r(X + 5 + sway, by + 7, 7, 7, C.a); p.r(X + 4 + sway, by + 13, 9, 2, C.A); if (n === 2) for (const s of [-1, 1]) for (let i = 0; i < 2; i++) if (wave(t * 6 + i)) p.r(X + 8 + s * (8 + i * 4), by + 5 - i * 2, 1, 7 + i * 4, C.A);
      // Foco que persigue al primero que se acerca
      const lead = raiders.filter(r => !r.out && r.x > 0).sort((a, b) => b.x - a.x)[0], gx = lead ? lead.x + 7 : X - 70 + Math.sin(t * .8) * 40; if (n < 2) { const y0 = by + 18, steps = F + 4 - y0; for (let i = 0; i < steps; i += 1) { const z = i / steps, c = X - 6 + (gx - X + 6) * z, a = 2 + z * 13; p.dots(c - a, y0 + i, a * 2, 1, '#fff0b04d', 2); } }
      p.img(town[1]);
      if (fire) for (let i = -13; i <= 13; i++) { const v = ((14 - Math.abs(i)) * 2.6 + wave(t * 9 + i * 1.7, 4) * 3) * fire; p.r(fx + i, F + 6 - v, 1, v, C.r); p.r(fx + i, F + 6 - v * .7, 1, v * .7, '#ff8a3d'); p.r(fx + i, F + 6 - v * .35, 1, v * .35, C.y); } if (fire) for (let i = 0; i < 18; i++) { const z = (t * .5 + i / 18) % 1; p.r(fx + Math.sin(i * 5 + z * 4) * (10 + z * 34), F - z * 70, 1, 1, i % 2 ? '#ffb84d' : C.y); }
      if (logs) { const l = LOGS[n]; p.r(8, 44, 132, 39, '#070b18cc'); p.r(8, 44, 2, 39, COL[n]); l.slice(0, 1 + Math.floor(q * 1.5)).forEach((v, i) => p.t(i === Math.floor(q * 1.5) ? v.slice(0, Math.floor((q * 1.5 % 1) * 60)) : v, 14, 47 + i * 7, v[0] === '>' ? COL[n] : /ACCEPTED|ENV 200/.test(v) ? C.A : '#a9b4c8')); }
      raiders.forEach((r, i) => {
        const wall = n === 2 && i === 0 ? fx - 14 : X - 40 - i * 34; if (r.out) { r.out += d; r.x -= d * 46; if (r.out > 1.1) { r.out = 0; r.x = -20 - i * 30; r.s = (r.s + 3) % TRY.length; } } else { r.x += d * r.v; if (r.x > wall) r.out = .01; }
        const y = F - 15 - (r.out ? Math.sin(r.out / 1.1 * Math.PI) * 20 : 0) + (r.out > .7 ? 8 : 0); p.spr(r.out ? 'run1' : wave(t * 9 + i) ? 'run1' : 'run2', r.x, y, { flip: !!r.out }); if (r.x < (logs ? 142 : 0)) return;
        const s = r.out ? 'NO!' : TRY[r.s], tw = s.length * 4 + 5; p.r(r.x + 7 - tw / 2, y - 11, tw, 9, INK); p.t(s, r.x + 10 - tw / 2, y - 9, r.out ? C.r : C.c);
      });
      const z = W > 290 ? 3 : 2; p.t(ASK, 9, 9, INK, 2); p.t(ASK, 8, 8, '#dfe6ff', 2); const s = SAY[n].slice(0, 1 + Math.floor(q * 18)); p.t(s, 9, 24, INK, z); p.t(s, 8, 23, COL[n], z);
    },
  };
}
