// Portada: la guarida en sección, con la ciudad detrás. Cada objeto es una sección de la web.
import { bake, C, damp, fireworks, P, party, rainfall, skyline, snowfall, skyNow, skyTop, wave, type Scene } from './kit';

const en = document.documentElement.lang === 'en', LOG = [en ? '$ NMAP -SV TARGET' : '$ NMAP -SV OBJETIVO', '80/TCP  OPEN HTTP', '443/TCP OPEN HTTPS', '1433    MS-SQL', '$ CAT FLAG.TXT', 'FLAG{HOLA_CURIOSO}', '$ ./DEPLOY.PS1', 'IIS ...... OK', 'SQL ...... OK', '$ TAIL -F LOGS', 'LOGIN OK ROOT', en ? 'ACCESS GRANTED' : 'ACCESO CONCEDIDO'];

export default function den(el: HTMLElement): Scene {
  const wide = el.clientWidth > 900, H = 236, G = 216;
  let sky: HTMLCanvasElement | undefined, key = '', mood = '', until = 0, lamp = 0, bump = 0;
  const spots = {
    trace: [22, 14, 30, 30], projects: [13, 61, 52, 32], certs: [71, 64, 20, 16], terminal: [140, 82, 34, 24], about: [199, 58, 24, 32], contact: [180, 95, 15, 12],
    stack: [14, 142, 46, 68], experience: [94, 160, 28, 50], audit: [130, 172, 38, 38], game: [202, 160, 24, 50],
  };

  const inside = (light: boolean) => bake(240, H, p => {
    const wall = light ? '#24513a' : '#0f2219', mortar = light ? '#1d4430' : '#0b1a13', low = light ? '#1c3f2e' : '#0b1812';
    // Azotea
    p.box(4, 44, 228, 7, '#2a4a3a', '#3f6b54', '#16291f'); for (let x = 8; x < 230; x += 9) p.r(x, 46, 5, 2, '#1d3529');
    p.r(196, 22, 24, 22, C.k); p.r(197, 23, 22, 20, '#3a2a1c'); for (let x = 199; x < 218; x += 4) p.r(x, 23, 1, 20, '#281c12'); p.r(195, 20, 26, 3, '#5a4028'); p.r(199, 43, 2, 2, C.k); // depósito
    // Muros y plantas
    p.r(4, 50, 228, G - 50, C.k);
    p.r(9, 51, 218, 77, wall); p.r(9, 134, 218, 77, low);
    for (let y = 51, n = 0; y < 128; y += 5, n++) { p.r(9, y, 218, 1, mortar); for (let x = 9 + (n % 2) * 6; x < 227; x += 12) p.r(x, y, 1, 5, mortar); }
    for (let x = 9; x < 227; x += 22) p.r(x, 134, 1, 77, C.k); for (let y = 142; y < 211; y += 17) p.r(9, y, 218, 1, '#081009');
    p.r(4, 128, 228, 6, '#2a4a3a'); p.r(4, 128, 228, 1, '#4b7d62'); p.r(4, 210, 228, 6, '#1d3529'); p.r(4, 210, 228, 1, '#3f6b54');
    p.r(4, 51, 4, 160, '#1d3529'); p.r(228, 51, 4, 160, '#1d3529');
    // Tuberías y cables
    p.r(9, 137, 176, 2, '#3a2a1c'); p.r(9, 137, 176, 1, '#5a4028'); for (const x of [40, 84, 150]) p.r(x, 136, 3, 4, '#7a4a22');
    p.line(174, 125, 174, 128, C.k); p.r(62, 206, 32, 1, C.G); p.r(62, 203, 1, 3, C.G); p.r(93, 206, 1, 3, C.G);
    // Corcho con pruebas
    p.box(13, 61, 52, 32, '#a5762f', '#c8963f', '#7a5520'); p.dots(15, 63, 48, 28, '#96692a', 4);
    [[17, 65], [33, 64], [50, 66], [18, 79], [34, 80], [50, 79]].forEach(([x, y], i) => { p.r(x, y, 11, 10, '#e9e4cf'); p.r(x + 1, y + 1, 9, 5, ['#4a2f86', '#1f7a44', '#1f5f8f', '#2f8fae', '#3a46a8', '#0c6b60'][i]); p.r(x + 1, y + 7, 7, 1, '#8a8570'); p.r(x + 5, y - 1, 2, 2, C.r); });
    p.line(23, 65, 39, 64, C.r); p.line(39, 64, 24, 79, C.r); p.line(24, 79, 56, 79, C.r); p.line(56, 66, 40, 80, C.r);
    // Diploma
    p.box(71, 64, 20, 16, '#7a4a22', C.a); p.r(73, 66, 16, 12, '#f0ead2'); p.r(76, 68, 10, 1, '#7a6a40'); p.r(75, 71, 12, 1, '#b5ab8a'); p.r(75, 73, 8, 1, '#b5ab8a'); p.r(84, 73, 3, 3, C.r);
    // Se busca
    p.r(199, 58, 24, 32, C.k); p.r(200, 59, 22, 30, '#dcc894'); p.t('SE', 203, 61, '#5a3b1a'); p.t('BUSCA', 201, 61, '#dcc894'); p.r(200, 59, 22, 8, '#dcc894');
    p.tc(en ? 'FOUND' : 'BUSCA', 211, 61, '#5a3b1a'); p.r(204, 68, 14, 13, '#0f2219'); p.r(207, 69, 8, 9, C.h); p.r(208, 72, 6, 5, C.k); p.r(209, 73, 1, 2, C.n); p.r(212, 73, 1, 2, C.n); p.r(205, 77, 12, 4, C.H); p.tc('$1337', 211, 83, C.R);
    // Mesa
    p.box(97, 107, 100, 5, '#8a5a2b', C.a, '#5a3717'); p.r(101, 112, 5, 16, '#5a3717'); p.box(176, 112, 18, 16, '#6b431e', '#8a5a2b'); p.r(181, 116, 8, 1, C.a); p.r(181, 122, 8, 1, C.a);
    // Silla
    p.r(104, 101, 3, 18, C.k); p.r(105, 119, 17, 3, C.k); p.r(112, 122, 2, 4, C.S); p.r(106, 126, 14, 2, C.k);
    // Escalera entre plantas
    p.r(184, 128, 14, 6, low); for (const x of [184, 196]) p.r(x, 120, 2, 90, '#8a5a2b'); for (let y = 124; y < 208; y += 7) p.r(186, y, 10, 2, '#6b431e');
    // Racks
    for (const [x, w] of [[14, 26], [42, 18]]) { p.box(x, 142, w, 68, '#101c17', C.S); for (let y = 146; y < 204; y += 8) { p.r(x + 2, y, w - 4, 6, '#24362d'); p.r(x + 2, y, w - 4, 1, '#3c574a'); for (let i = 0; i < (w - 14) / 3; i++) p.r(x + 4 + i * 3, y + 2, 2, 3, '#0a120e'); } }
    // Archivador
    p.box(94, 160, 28, 50, '#3f7a5e', '#6bb08d', '#244a38'); for (let i = 0; i < 3; i++) { const y = 163 + i * 15; p.box(96, y, 24, 14, '#357055', '#5da07d', '#22503b'); p.r(102, y + 3, 12, 4, '#f0ead2'); p.r(104, y + 9, 8, 2, C.a); }
    // Caja fuerte
    p.box(130, 172, 38, 36, '#2b5a48', '#4d9378', '#18382c'); p.frame(133, 175, 32, 30, '#18382c'); p.r(133, 208, 5, 2, C.k); p.r(160, 208, 5, 2, C.k); p.disc(145, 190, 7, C.k); p.disc(145, 190, 5, C.a); p.disc(145, 190, 2, C.B); p.r(156, 184, 3, 12, C.A);
    // Cajas
    p.box(66, 196, 18, 14, '#9a6c35', '#c08c4a', '#6e4a20'); p.r(73, 197, 3, 12, '#c9a468'); p.box(69, 184, 13, 12, '#9a6c35', '#c08c4a', '#6e4a20'); p.r(74, 185, 2, 10, '#c9a468');
    // Recreativa
    p.box(202, 160, 24, 50, C.P, C.p, '#2c1a55'); p.r(204, 162, 20, 6, C.y); p.tc('FW', 214, 163, C.R); p.r(204, 170, 20, 16, C.k); p.r(203, 188, 22, 5, '#6b46b8'); p.r(207, 186, 1, 3, C.s); p.r(206, 185, 3, 2, C.r); p.r(214, 189, 2, 2, C.y); p.r(218, 189, 2, 2, C.n); p.r(209, 197, 10, 8, '#2c1a55');
  });

  let room: HTMLCanvasElement;
  return {
    w: wide ? 392 : 240, h: H, spots,
    ox: W => wide ? W - 236 - Math.min(34, Math.round((W - 392) / 3) + 16) : Math.round((W - 236) / 2),
    on(type) { if (type === 'alarm' || type === 'happy') { mood = type; until = performance.now() + 5000; } },
    draw(p, { t, dt, W, ox, hot, light, mx }) {
      const now = skyNow(), ph = now.phase, k = `${W}${light}${ph}${C.H}`, fest = party(), snow = fest === 'xmas' || fest === 'newyear', boo = fest === 'halloween';
      if (k !== key) { key = k; sky = skyline(W, H, G, light); room = inside(light); document.documentElement.style.setProperty('--sky', !light && ph === 'night' ? 'transparent' : skyTop(light, ph)); }
      if (performance.now() > until) mood = '';
      const alarm = mood === 'alarm', blink = wave(t * 5) === 0;
      p.img(sky!, -ox);
      // Sol, luna o eclipse: suben y bajan con la hora
      const half = ph === 'dawn' || ph === 'dusk', sunX = -ox + W * (wide ? 0.32 : 0.42), sunY = Math.round(half ? 74 : 34);
      if (half) { p.disc(sunX, sunY, 15, light ? '#fff1c4' : '#ff8a5c'); p.disc(sunX, sunY, 12, light ? '#ffd27a' : '#ffc36b'); for (let i = 0; i < 4; i++) p.r(sunX - 16, sunY + 2 + i * 4, 33, 1 + (i > 1 ? 1 : 0), light ? '#f2c5a2' : '#432b4c'); }
      else if (ph === 'night') { p.disc(sunX, sunY, 11, light ? '#f4f6e4' : '#dfe8c8'); p.disc(sunX + 4, sunY - 3, 9, skyTop(light, ph)); if (!light && t % 11 < 0.5) { const q = t % 11 * 2; p.line(sunX - 90 + q * 60, 8 + q * 22, sunX - 78 + q * 60, 12 + q * 22, C.L); } }
      else if (light) { p.disc(sunX, sunY, 11, '#f7efc4'); p.disc(sunX, sunY, 9, '#fff8d8'); }
      else { for (let i = 0; i < 12; i++) { const a = i / 6 * Math.PI, r = 15 + wave(t * 2 + i) * 2; p.r(sunX + Math.cos(a) * r, sunY + Math.sin(a) * r, 2, 2, C.a); } p.disc(sunX, sunY, 12, '#ffe9a0'); p.disc(sunX, sunY, 10, '#07181a'); } // de día en modo oscuro: eclipse
      if (fest === 'newyear') fireworks(p, W, -ox, 90, t);
      if (boo) for (let i = 0; i < 6; i++) p.spr(wave(t * 6 + i) ? 'bat' : 'bat2', -ox + (t * (12 + i * 3) + i * 97) % (W + 40) - 20, 16 + i * 13 + Math.sin(t * 2 + i) * 8, { col: light ? '#3b2a55' : '#7a4fc0' });
      if (snow) snowfall(p, W, -ox, G, t); else if (now.rain) { if (t % 14 < 0.12) { const b = -ox + W * 0.12; p.line(b, 0, b + 9, 26, C.w); p.line(b + 9, 26, b + 3, 28, C.w); p.line(b + 3, 28, b + 13, 62, C.w); } rainfall(p, W, -ox, G, t, light); }
      // Calle
      p.r(-ox, G, W, 20, light ? '#7c8c80' : '#0a140e'); p.r(-ox, G, W, 2, light ? '#a5b5a6' : '#1d3529'); for (let x = -ox - (ox % 18); x < W; x += 18) p.r(x, 227, 9, 1, light ? '#e4ecd9' : '#d8a657');
      if (snow) for (let x = -ox; x < W; x += 5) p.r(x, G - 1 - (x * 7 & 1), 5, 2, C.w);
      // Farola
      if (wide) { const fx = -18; p.r(fx, 168, 2, 48, C.k); p.r(fx, 166, 12, 2, C.k); p.r(fx + 8, 168, 5, 2, C.y); if (!light) for (let i = 0; i < 46; i += 2) p.dots(fx + 10 - i / 3, 170 + i, 2 + i * 0.66, 2, '#5a4a20', 4); p.spr('cat', fx - 22, 208); }

      // Dron de vigilancia sobre la ciudad
      if (wide && !light) { const x = -ox + W * 0.5 - 60 + Math.sin(t * 0.25) * 70, y = 72 + Math.sin(t * 0.9) * 5; p.spr('drone', x, y); for (let i = 0; i < 40; i += 2) p.dots(x + 7 - i / 3, y + 7 + i, 1 + i * 0.66, 1, '#7a1f2c', 4); }

      p.img(room);
      if (snow) { // tejado nevado y luces de colores
        p.r(4, 42, 228, 3, C.w); for (let x = 6; x < 230; x += 7) p.r(x, 45, 3, 1 + (x * 5 % 3), C.w); p.r(196, 18, 24, 3, C.w);
        for (let i = 0; i < 24; i++) { const x = 10 + i * 9.4, y = 53 + Math.round(Math.sin(i / 3 * Math.PI) * 1.5); p.r(x - 4, y - 1, 9, 1, '#0b2a18'); p.r(x, y, 2, 3, wave(t * 2 + i, 4) ? [C.r, C.y, C.c, C.n][i % 4] : C.e); }
        p.spr('tree', 34, 109); for (let i = 0; i < 5; i++) if (wave(t * 3 + i, 3) === 0) p.r(38 + i * 2, 114 + i * 2, 1, 1, C.w); p.box(20, 120, 11, 8, C.r, '#ff8a9a'); p.r(25, 120, 2, 8, C.y); p.box(52, 122, 9, 6, C.C, C.c); p.r(56, 122, 1, 6, C.w);
      }
      if (boo) { p.spr('pumpkin', 34, 118); p.spr('pumpkin', 206, 34); p.spr('pumpkin', 146, 118); for (let i = 0; i < 3; i++) p.line(10, 52 + i * 5, 10 + 13 - i * 4, 52, C.s); p.line(10, 52, 21, 63, C.s); const y = 66 + Math.sin(t) * 8; p.r(94, 52, 1, y - 52, C.s); p.r(92, y, 5, 4, C.k); p.r(93, y + 1, 1, 1, C.r); p.r(95, y + 1, 1, 1, C.r); }
      // Parabólica
      const a = Math.round(Math.sin(t * 0.7) * 2); p.r(36, 32, 3, 12, C.S); p.r(31, 42, 13, 2, C.k);
      p.disc(36 + a, 26, 10, C.k); p.disc(36 + a, 26, 8, '#8fa79a'); p.disc(38 + a, 25, 6, '#c3d3c8'); p.line(36 + a, 26, 47 + a, 17, C.k); p.r(46 + a, 15, 3, 3, C.r);
      const ring = t * 1.2 % 1; if (wave(t * 1.2, 3) !== 2) for (let i = 0; i < 3; i++) if (ring > i / 3) { p.r(51 + i * 4 + a, 12 - i * 2, 1, 5 + i * 2, C.n); p.r(48 + a - i, 9 - i * 4, 5 + i * 3, 1, C.n); }
      // Rótulo de neón
      const neon = alarm ? (blink ? C.r : C.R) : Math.sin(t * 9) * Math.sin(t * 2.3) > 0.93 ? C.e : boo ? '#ff8a1f' : C.n, year = String(new Date(Date.now() + 864e5).getFullYear()), sign = fest === 'newyear' && wave(t / 3) ? year : 'PC//SEC';
      p.r(82, 40, 2, 5, C.k); p.r(168, 40, 2, 5, C.k); p.box(74, 18, 106, 24, '#07120c', '#1b4432'); p.tc(sign, 127, 22, C.e, 3); p.tc(sign, 126, 22, sign === year ? C.y : neon, 3);
      p.r(222, 10, 1, 34, C.k); p.r(221, 9, 3, 3, wave(t * 1.5) ? C.r : C.R);

      // Lámpara: se enciende con el modo claro, igual que la de la cabecera
      lamp = damp(lamp, light ? 1 : 0.55, 5, dt);
      const lc = alarm ? C.r : light ? '#ffe9a0' : '#7fd69a'; p.r(126, 51, 1, 9, C.k); p.r(119, 60, 15, 2, C.k); p.r(121, 58, 11, 2, C.G); p.r(123, 62, 7, 2, lc);
      if (!alarm || blink) for (let i = 0; i < 43; i++) { const w = 7 + i * 1.5; p.dots(126 - w / 2, 64 + i, w, 1, i % 2 ? 'transparent' : light ? '#6d8a4e' : '#1b4432', 3); }

      // Pantallas
      p.r(153, 104, 8, 3, C.k); p.box(140, 82, 34, 23, C.s, C.w, C.S); p.r(142, 84, 30, 18, '#04120a');
      const n = Math.floor(t * 1.6); for (let i = 0; i < 6; i++) { const s = LOG[(n + i) % LOG.length]; let x = 143; for (const w of s.split(' ')) { p.r(x, 85 + i * 3, Math.min(w.length * 1.4, 171 - x), 1, alarm ? C.r : s[0] === '$' ? C.A : C.n); x += w.length * 1.4 + 2; if (x > 169) break; } }
      p.r(127, 104, 7, 3, C.k); p.box(122, 91, 17, 14, C.S, C.s); p.r(124, 93, 13, 9, '#04120a'); for (let i = 0; i < 6; i++) { const v = 1 + Math.abs(Math.sin(t * 2 + i * 1.7)) * 7; p.r(125 + i * 2, 102 - v, 1, v, i % 2 ? C.c : C.n); }
      p.r(128, 106, 14, 1, C.k); p.r(177, 102, 3, 5, C.n); p.r(177, 102, 3, 1, C.L); p.spr('folder', 98, 99);

      // Reloj: la hora de quien visita la web
      p.box(95, 62, 22, 10, C.k, C.S); const m = Math.floor(now.h % 1 * 60 + 0.01); p.t(`${String(Math.floor(now.h)).padStart(2, '0')}${wave(t) ? ':' : ' '}${String(m).padStart(2, '0')}`, 97, 65, alarm ? C.r : C.A);

      // El de la capucha
      const ty = wave(t * 7), hx = 104, hy = 94 - (hot ? 1 : 0); p.spr('hacker', hx, hy); if (ty && !hot) p.r(hx + 16, hy + 15, 2, 1, C.m);
      const fx = hx + 7, fy = hy + 5, look = mx > 128 ? 1 : 0, shut = t % 4 < 0.14;
      if (alarm) { for (const e of [0, 4]) { p.r(fx + e, fy, 1, 1, C.r); p.r(fx + e + 2, fy, 1, 1, C.r); p.r(fx + e + 1, fy + 1, 1, 1, C.r); p.r(fx + e, fy + 2, 1, 1, C.r); p.r(fx + e + 2, fy + 2, 1, 1, C.r); } }
      else if (mood === 'happy') { for (const e of [0, 4]) { p.r(fx + e, fy + 1, 1, 1, C.n); p.r(fx + e + 1, fy, 1, 1, C.n); p.r(fx + e + 2, fy + 1, 1, 1, C.n); } p.r(fx + 1, fy + 3, 4, 1, C.n); }
      else { const h = shut ? 1 : 2; p.r(fx + look, fy + (shut ? 1 : 0), 2, h, C.n); p.r(fx + 4 + look, fy + (shut ? 1 : 0), 2, h, C.n); p.r(fx + 2 + look, fy + 3, 2, 1, C.G); }
      if (snow) p.spr('santa', hx + 1, hy - 3);
      if (mood) { p.r(hx + 18, hy - 11, alarm ? 5 : 27, 11, C.k); p.t(alarm ? '!' : en ? 'HELLO' : 'HOLA!', hx + 20, hy - 8, alarm ? C.r : C.n); }

      // Teléfono rojo
      const ringing = hot === 'contact' || t % 9 < 1.2, sh = ringing ? wave(t * 14) : 0; p.r(182, 101, 12, 6, C.k); p.r(183, 101, 10, 5, C.r); p.r(186, 102, 4, 3, C.w); p.r(181 + sh, 97, 14, 3, C.k); p.r(182 + sh, 97, 12, 2, C.r); p.r(181 + sh, 99, 3, 2, C.r); p.r(192 + sh, 99, 3, 2, C.r);
      if (ringing) { p.r(178, 95, 2, 1, C.y); p.r(197, 95, 2, 1, C.y); p.r(179, 92, 1, 2, C.y); p.r(196, 92, 1, 2, C.y); }

      // Balón: al señalarlo o de vez en cuando, bota
      bump = Math.abs(Math.sin(t * 3)) * (t % 12 < 3 ? 14 : 0); p.spr('ball', 80, 121 - bump);
      // Sótano
      for (let i = 0; i < 8; i++) { const y = 150 + i * 8; [[32, 4], [54, 2]].forEach(([x, m], r) => { for (let j = 0; j < m / 2; j++) p.r(x + j * 3, y - 2, 2, 1, Math.sin(t * (3 + i % 3) + i * 2 + j + r) > 0 ? (alarm ? C.r : [C.n, C.A, C.c][(i + j) % 3]) : C.e); }); }
      p.r(162, 178, 2, 2, hot === 'audit' ? C.n : wave(t) ? C.r : C.R);
      const gx = 206 + t * 9 % 16; p.r(gx, 174, 2, 2, C.r); p.r(206 + t * 6 % 16, 180, 2, 2, C.n); p.r(221, 171, 1, 14, C.c);
      p.spr('catsleep', 68, 179); if (t % 3 < 2) p.t('Z', 82 + t % 3 * 2, 176 - t % 3 * 4, C.s);
      // Patrulla
      const cx = -ox - 40 + (t * (alarm ? 90 : 34)) % (W + (alarm ? 60 : 420)); p.spr('police', cx, 212); p.r(cx + 12, 212, 2, 1, blink ? C.c : C.r); p.r(cx + 14, 212, 2, 1, blink ? C.r : C.c);
      if (alarm && blink) { p.frame(-ox, 0, W, H, C.r); p.frame(-ox + 1, 1, W - 2, H - 2, C.r); }
    },
  };
}
