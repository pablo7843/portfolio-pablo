// Cámara acorazada: un cerrojo por prueba de seguridad. Con todas en PASS, se abre.
import { bake, C, damp, wave, type Scene } from './kit';
export default function vault(el: HTMLElement): Scene {
  const N = Number(el.dataset.bolts), flag = el.dataset.flag!, st: string[] = Array(N).fill('wait'), pull = st.map(() => 0);
  let open = false, o = 0, spin = 0, wait = 0;
  const wall = bake(300, 190, p => { p.r(0, 0, 300, 190, '#14281e'); for (let y = 0; y < 172; y += 24) for (let x = 0; x < 300; x += 36) { p.box(x, y, 36, 24, '#1b3428', '#28493a', '#10211a', '#0b1712'); p.r(x + 3, y + 3, 2, 2, '#3a6651'); p.r(x + 31, y + 3, 2, 2, '#3a6651'); } p.r(0, 172, 300, 18, '#0d1a13'); p.r(0, 172, 300, 1, C.G); for (let x = 0; x < 300; x += 14) { p.r(x, 173, 7, 3, C.a); p.r(x + 7, 173, 7, 3, C.k); } });
  return {
    w: 184, h: 190,
    on(type, d) { if (type === 'audit-reset') { st.fill('wait'); open = false; } if (type === 'audit') { d.results.forEach((r: boolean | null, i: number) => { st[i] = r === null ? 'wait' : r ? 'pass' : 'fail'; }); open = d.results.every((r: boolean | null) => r === true); } },
    draw(p, { t, dt, W, ox }) {
      p.img(wall, -ox); const cx = 96, cy = 90, r = 70;
      wait = open ? wait + dt : 0; o = damp(o, wait > 1.1 ? 1 : 0, 2.4, dt); spin = wait > 0 && wait < 1.6 ? spin + dt * 7 : spin;
      p.disc(cx, cy, r + 8, C.k); p.disc(cx, cy, r + 6, '#4f7a66'); p.disc(cx, cy, r + 2, '#22402f'); p.disc(cx, cy, r, '#07110c');
      for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; p.r(cx + Math.cos(a) * (r + 4) - 1, cy + Math.sin(a) * (r + 4) - 1, 3, 3, C.A); }
      if (o > 0.02) { // interior con el botín
        p.c.save(); p.c.beginPath(); for (let y = -r; y <= r; y++) { const w = Math.round(Math.sqrt(r * r - y * y)); p.c.rect(cx - w, cy + y, w * 2, 1); } p.c.clip();
        p.r(cx - r, cy - r, r * 2, r * 2, '#0f3a22'); for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2 + t * 0.2; for (let q = -0.09; q < 0.09; q += 0.012) p.line(cx, cy + 6, cx + Math.cos(a + q) * 90, cy + 6 + Math.sin(a + q) * 90, '#14532f'); }
        for (let j = 0; j < 4; j++) for (let i = 0; i < 6 - j; i++) p.box(cx - 36 + i * 12 + j * 6, cy + 48 - j * 7, 12, 7, C.a, C.y, C.b);
        p.r(cx - 1, cy - 34, 2, 56, C.s); const s = `FLAG{${flag}}`, fw = s.length * 4 + 7, f = wave(t * 3); p.r(cx - fw / 2, cy - 34 + f, fw, 15, C.k); p.r(cx - fw / 2 + 1, cy - 33 + f, fw - 2, 13, C.n); p.tc(s, cx, cy - 29 + f, C.k);
        p.c.restore();
      }
      // Puerta: gira sobre la bisagra izquierda, o sea, se estrecha
      const k = Math.cos(o * 1.72), sx = Math.abs(k), dx = cx - r + r * k;
      if (k < 0) p.disc(dx, cy, r, '#2c5441', Math.max(sx, 0.04)); else {
        p.disc(dx, cy, r, C.k, sx); p.disc(dx, cy, r - 1, '#356350', sx); p.disc(dx, cy, r - 7, '#1d3a2c', sx); p.disc(dx, cy, r - 9, '#2b5443', sx);
        for (let i = 0; i < N; i++) {
          pull[i] = damp(pull[i], st[i] === 'pass' ? 1 : 0, 10, dt); const a = i / N * Math.PI * 2 - Math.PI / 2, R2 = 60 - pull[i] * 12, x = Math.cos(a), y = Math.sin(a), c = st[i] === 'pass' ? C.n : st[i] === 'fail' ? (wave(t * 6) ? C.r : C.R) : wave(t * 2 + i / 3) ? C.A : C.b;
          for (let q = 0; q < 12; q += 2) p.r(dx + x * (R2 - q) * sx - 3, cy + y * (R2 - q) - 3, 6, 6, q ? C.s : C.w); p.r(dx + x * 38 * sx - 4, cy + y * 38 - 4, 9, 9, C.k); p.r(dx + x * 38 * sx - 2, cy + y * 38 - 2, 5, 5, c);
        }
        for (let i = 0; i < 6; i++) { const a = spin + i * Math.PI / 3; for (const w of [0, 1]) p.line(dx + w, cy, dx + w + Math.cos(a) * 25 * sx, cy + Math.sin(a) * 25, C.A); p.r(dx + Math.cos(a) * 26 * sx - 2, cy + Math.sin(a) * 26 - 2, 5, 5, C.r); }
        for (let i = 0; i < 60; i++) { const a = i / 60 * Math.PI * 2; p.r(dx + Math.cos(a) * 20 * sx, cy + Math.sin(a) * 20, 2, 2, C.a); } p.disc(dx, cy, 6, C.k, sx); p.disc(dx, cy, 4, C.A, sx);
      }
      for (const y of [-26, 16]) p.box(cx - r - 10, cy + y, 9, 12, C.S, C.s);
      const n = st.filter(s => s === 'pass').length; p.box(cx - 26, 174, 52, 13, C.k, C.S); p.tc(`${n}/${N} ${open ? 'OPEN' : 'LOCK'}`, cx, 178, open ? C.n : C.A); p.spr('back', 6, 157); void W;
    },
  };
}
