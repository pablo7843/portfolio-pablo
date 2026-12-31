// Mapa de rastreo: zona horaria del visitante → nodo de Vercel → Valencia. Fija la zona, se acerca y el paquete salta de punto en punto.
import { bake, C, wave, type P, type Scene } from './kit';
import { frameOf, zoomAt } from './camera';
// Tierra a 2,5° (144×72 bits), generada desde Natural Earth 110m (dominio público).
const LAND = 'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPCf//8HAAAAAAAAAAAAAAAAyPzz//8A4AAAAAADAAAAAACAlAnw//8AAAAAB4AfAAAAAADAAywA/P8AAABgAP4fAAEAAQIAPvYH+H8AAABguP//7x8A4P//K9wc+B8AgH+g1///////z////z98+AMC4L/8////////AP///684+AAB8P7///////9/wP///wMGcAAAfP7//////38fgAf+/wd+AAAAfP7//////wEBAAH4/x9+AABAKP//////f8ABAADw/3//AQCw+P///////8AAAADg////AwDA/////////wAAAADA//8vBwDA/////////wAAAADA//8/AACA/6/v////fwAAAADA//8PAACA1wf3////PwIAAADA//8HAADwYW/P////DwEAAACA//8DAADwQPnP//9/BAEAAACA//8DAAAAD+D/////yAAAAAAA/v8BAADgD8D/////IAAAAAAA+n8AAADwf9f/////AQAAAAAA/IMAAADw///3////AQAAAAAA8IEAAAD8/7/P////AAAAAAAA4AEAAAD8/79/+P9/AQAAAAAAwBEAAAD+/3//8OcHAAAAAAAAwBsYAAD8/39/4MMLAAAAAAAAAB4AAAD+//8e4IEHAQAAAAAAAHAAAAD+//8HwIAPAwAAAAAAAAAUAAD8//8JwIAGAAAAAAAAAID+AAD4//8PAIAABAAAAAAAAAD+AQDw/f8PAAEBAAAAAAAAAAD+DwAA8P8HAIBhAAAAAAAAAAD/DwAA8P8DAABzAAAAAAAAAAD/PwAA8P8BAABzMQAAAAAAAAD//wEA8P8AAAACwQMAAAAAAAD//wMA4P8AAAAEgAcAAAAAAAD//wMA4P8AAACABQEAAAAAAAD+/wEA4P8AAAAAAAAAAAAAAAD+/wAA4P8IAAAAMAAAAAAAAAD4/wAA4P8MAAAAfgIAAAAAAADw/wAA4D8MAAAA/gcAAAAAAADw/wAA4D8GAADA/w8AAAAAAADwPwAAwD8GAADg/w8AAAAAAADwHwAAwB8AAADg/x8AAAAAAAD4DwAAgB8AAADA/x8AAAAAAAD4DwAAgA8AAADA/x8AAAAAAAD4BwAAgAMAAADAwx8AAAAAAAD4AQAAAAAAAAAAAA8AAAAAAAD4AAAAAAAAAAAAAARAAAAAAAA8AAAAAAAAAAAAAAQgAAAAAAA4AAAAAAAAAAAAAAAQAAAAAAAcAAAAAAAAAAAAAAAIAAAAAAAcAAAAAAAAAAAAAAAAAAAAAAAMAQAAAAAAAAAAAAAAAAAAAAAYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAABAAAAAAABgAAAiAAAAAAAAAAAgAAAAACD+j////x8AAAAAAAB8AACg////5/////8PAACAgP/9AAD+//////////8HAMD///8PAMD///////////8BgPz///8BcPz///////////8HAPz///8fAP7///////////8AAPj///////////////////8P////////////////////////////////////////////////';
// Europa occidental y norte de África a 0,5° (102×70 bits, desde 20° O y 62° N), con la costa trazada a mano: solo se ve al acercarse.
const EUROPE = 'AAAAAAAA/P//B/z/PwAAAAAAAP///wH+/w8AAAAAAMD//3+A//8DAAAAAADw//9/gD8AAAAAAAAA/P//HwAAOAAAAAAAAP///wPg/w8AAAAAAIB//H8A+P8DAACABwAAB/4PAPz/AAAA4AEAAID/AwD+PwAAAPwDAADGfwDO/w8AAAB+AADw8R/A//8DAACAHwAAfPgD8P//AAAAwA8AAM8/APz/PwAAgPAHAIB/AAD//w8AAPDgAwDgAADx//8DAIB/8AEA8Dz+////AADgD/wAAP7/////PwAA+OM/AP7//////w8AAP74f+D///////8DAMAf/h/8////////AADwwP8D////////PwAAAMD/8P///////w8AAAD8h/////////8DAACAB+D/////////AAAAAAD+////////PwAAAAD8/////////w8AAADg//////////8DAAAA/v//////////AAAAAP//////////PwAAAAD+/////////w8AAAAA//////////8DAAAAgP//////////AAAAAOD/////////DwAAAAD4//9//v///wEAAAAA/v//H/7//38AAAAAgP//9wf+//8PAAAAAOD/f/AH////AQAA8P//Hwb4g///PwAAAPz//wNA/ID//wcAAAD///8AGP6A//8BAADA//8/AAb/gP//AAAA8P//AwAAfuD//wAAAPz/PwBwAH74//8DAAD//wcAOABv/sL/AADA//9gAQaAAT/wPwAA8P8/AIABwIAP/A8AAP7/TwAAADDgB/4DAAD//wEAAOAH8AH/AADA/38AAAB8APjAPwAA8P8HAAACHAAe4A8AAID/AP7/AwAAA/ADAADAAPz/fwAAAAAAAAAAAMD//z8AAAAAAAAAAPz9//8PAADgBwAAAID/////AQAAAAAAAADw////fwAAAAAAAAAA/v///x8AAAAAAAAA4P////8fAAAAAAAAAPz//////wDAAAAAAAD///////8B/AEAAADg//////9/AP8BAAAA/P//////P8D/HwwAAP///////3/4//8DAMD/////////////AADw////////////PwAA/v///////////w8BwP////////////8DB/z/////////////AMH/////////////PwD4/////////////w8=';
const bytes = (s: string) => Uint8Array.from(atob(s), c => c.charCodeAt(0)), world = bytes(LAND), europe = bytes(EUROPE), bit = (b: Uint8Array, i: number) => b[i >> 3] >> (i & 7) & 1;
/** ¿Hay tierra en esta celda de medio grado? Fuera de Europa responde el mapa grueso. */
const land = (i: number, j: number) => { const x = i - 320, y = j - 56; return x >= 0 && x < 102 && y >= 0 && y < 70 ? bit(europe, y * 102 + x) : j < 0 || j >= 360 ? 0 : bit(world, Math.floor(j / 5) * 144 + Math.floor(((i + 720) % 720) / 5)); };
// Coordenadas del mapa: 0,8 por grado, con el origen en 180° O y 85° N
const X = (lon: number) => (lon + 180) * 0.8, Y = (lat: number) => (85 - lat) * 0.8, H = 132, VX = 146, VY = 68, MID = [144, 60];
const seg = (t: number, a: number, b: number) => Math.max(0, Math.min(1, (t - a) / (b - a))), ease = (x: number) => x * x * (3 - 2 * x);
const ZOOM = 0.9, HOP1 = 2.5, HOP2 = 3.7, DONE = 4.8;

export default function map(el: HTMLElement): Scene {
  const globe = bake(288, 116, p => { for (let y = 2; y < 60; y++) for (let x = 0; x < 144; x++) if (bit(world, y * 144 + x)) p.r(x * 2, (y - 2) * 2, 1, 1, '#2b8f55'), p.r(x * 2 + 1, (y - 2) * 2, 1, 1, '#1f7a44'), p.r(x * 2, (y - 2) * 2 + 1, 1, 1, '#1f7a44'); });
  const me = [X(-0.38), Y(39.47)], tag = Object.fromEntries([...el.querySelectorAll<HTMLElement>('[data-anchor]')].map(l => [l.dataset.anchor!, l]));
  let you = me, edge = me, known = false, t0 = -1, k = 0, from = 0, goal = { z: 1, c: MID }, near: { cv: HTMLCanvasElement; x: number; y: number } | null = null, fitted = 0;
  const spots: Record<string, number[]> = {}, again = () => { t0 = -1; from = k; };
  /** Encuadre final y, si es muy de cerca, su costa detallada: cada medio grado ocupa un número entero de píxeles. */
  const fit = (W: number) => {
    fitted = W; goal = frameOf([you, edge, me], W - 120, H - 54); near = null;
    if (goal.z < 5) return;
    const s = Math.round(goal.z * 0.4), cols = Math.ceil(W / s) + 4, rows = Math.ceil(H / s) + 4, i0 = Math.floor((goal.c[0] - W / 2 / goal.z) / 0.4) - 1, j0 = Math.floor((goal.c[1] - VY / goal.z) / 0.4) - 1;
    near = { x: i0 * 0.4, y: j0 * 0.4, cv: bake(cols * s, rows * s, p => { for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { const a = i0 + i, b = j0 + j + 10; if (!land(a, b)) continue; const coast = !land(a - 1, b) || !land(a + 1, b) || !land(a, b - 1) || !land(a, b + 1); p.r(i * s, j * s, s, s, coast ? '#1f7a44' : '#114a2a'); p.r(i * s, j * s, s - 1, s - 1, coast ? '#36a866' : '#1a6338'); } }) };
  };
  return {
    w: 292, h: H, spots,
    on(type, d) { if (type === 'trace') { you = [X(d.you[1]), Y(d.you[0])]; edge = [X(d.edge[1]), Y(d.edge[0])]; known = true; fitted = 0; again(); } if (type === 'retrace') again(); },
    draw(p, { t, W, ox }) {
      const en = document.documentElement.lang === 'en', still = t === 1; if (fitted !== W) fit(W);
      if (known && t0 < 0 && (still || el.getBoundingClientRect().top < innerHeight * 0.6)) t0 = t; // espera a que el mapa se vea bien
      const u = still ? 99 : t0 < 0 ? 0 : t - t0; k = known ? Math.max(from * (1 - ease(seg(u, 0, 0.5))), ease(seg(u, ZOOM, ZOOM + 1.3))) : 0;
      const { z, c } = zoomAt(goal, MID, k), at = (q: number[]) => [Math.round(VX + (q[0] - c[0]) * z), Math.round(VY + (q[1] - c[1]) * z)], A = at(you), B = at(edge), M = at(me);
      p.r(-ox, 0, W, H, '#04100a'); const [gx, gy] = at([0, 0]); for (let x = ((gx + ox) % 24 + 24) % 24; x < W; x += 24) p.r(x - ox, 0, 1, H, '#0a2015'); for (let y = (gy % 24 + 24) % 24; y < H; y += 24) p.r(-ox, y, W, 1, '#0a2015');
      const f = near ? seg(k, 0.72, 0.95) : 0, g = at([0, 0]); p.c.imageSmoothingEnabled = false;
      if (f < 1) { p.c.globalAlpha = 1 - f; p.c.drawImage(globe, g[0], g[1], Math.round(288 * z), Math.round(116 * z)); }
      if (near && f) { const [x, y] = at([near.x, near.y]), r = z / goal.z; p.c.globalAlpha = f; p.c.drawImage(near.cv, x, y, Math.round(near.cv.width * r), Math.round(near.cv.height * r)); }
      p.c.globalAlpha = 1;
      const sx = t * 40 % (W + 40) - ox; p.dots(sx - 10, 0, 10, H, '#0f3a22'); p.r(sx, 0, 1, H, C.G);
      // Antes de acercarse, la mira se cierra sobre la zona
      if (known && u > 0.15 && u < ZOOM + 0.7) { const q = ease(seg(u, 0.15, ZOOM)), w = Math.round((W / 2 / goal.z + (1 - q) * 70) * z), h = Math.round((H / 2 / goal.z + (1 - q) * 34) * z), [x, y] = at(goal.c); if (q < 1 || wave(t * 14)) for (const a of [-1, 1]) for (const b of [-1, 1]) { p.r(a > 0 ? x + w - 6 : x - w, y + b * h, 7, 1, C.y); p.r(x + a * w, b > 0 ? y + h - 6 : y - h, 1, 7, C.y); } }
      // Dos saltos; después el paquete repite el viaje
      const loop = u > DONE ? (u - DONE) % 3.4 : -1, hops: [number[], number[], number, number, string][] = [[A, B, seg(u, HOP1, HOP1 + 1), seg(loop, 0.5, 1.6), C.r], [B, M, seg(u, HOP2, HOP2 + 1), seg(loop, 1.8, 2.9), C.c]];
      const on = { you: known && u > 0.4, edge: known && u > HOP1 + 1, me: !known || u > HOP2 + 1 };
      const arc = ([a, b]: any[], q: number) => { const h = Math.min(40, Math.hypot(a[0] - b[0], a[1] - b[1]) * 0.4 + 6); return [a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q - Math.sin(q * Math.PI) * h]; };
      for (const h of hops) { const n = Math.max(12, Math.round(Math.hypot(h[0][0] - h[1][0], h[0][1] - h[1][1]) / 2)); for (let i = 0; i <= n * h[2]; i++) if (h[2] && (i - Math.floor(t * 8)) & 3) { const [x, y] = arc(h, i / n); p.r(x, y, 1, 1, h[4]); } }
      const pin = ([x, y]: number[], col: string, show: boolean, born: number) => {
        if (!show) return; const g = 2 + Math.floor((t * 5 + born) % 6), q = still ? 1 : seg(u, born, born + 0.5); p.frame(x - g, y - g, g * 2 + 1, g * 2 + 1, col); p.r(x - 2, y - 2, 5, 5, C.k); p.r(x - 1, y - 1, 3, 3, col);
        if (q > 0 && q < 1) for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2, d = (1 - (1 - q) ** 3) * 16; p.r(x + Math.cos(a) * d, y + Math.sin(a) * d, 2, 2, i % 2 ? C.w : col); }
      };
      pin(A, C.r, on.you, 0.4); pin(B, C.A, on.edge, HOP1 + 1); pin(M, C.n, on.me, known ? HOP2 + 1 : -1);
      for (const h of hops) for (const q of [h[2], h[3]]) if (q > 0 && q < 1) parcel(p, arc(h, ease(q)), wave(q * 10));
      // Rótulo y escala
      const busy = known && u < DONE; p.r(2 - ox, 2, 56, 17, '#04100a'); p.r(2 - ox, H - 11, 36, 9, '#04100a'); p.t('TRACEROUTE', 4 - ox, 4, C.a); p.t(!known ? (en ? 'STANDBY' : 'EN ESPERA') : !busy ? (en ? 'LOCATED' : 'LOCALIZADO') : u < HOP1 ? (en ? 'TRACING' : 'RASTREANDO') + '.'.repeat(wave(t * 4, 4)) : `${en ? 'HOP' : 'SALTO'} ${u < HOP2 ? 1 : 2}/2`, 4 - ox, 12, busy ? C.r : C.n);
      p.t(`ZOOM X${Math.round(z)}`, 4 - ox, H - 9, C.G);
      for (const [id, [x, y]] of [['you', A], ['edge', B], ['me', M]] as const) { spots[id] = [x - 5, y - 6, 10, 12]; if (tag[id]) tag[id].style.visibility = on[id] ? '' : 'hidden'; }
      p.frame(-ox, 0, W, H, C.G);
    },
  };
}
/** El paquete: una cajita con su cinta que da vueltas en el aire. */
function parcel(p: P, [x, y]: number[], turn: number) { p.box(x - 5, y - 4, 10, 9, C.a, C.A, C.b); if (turn) p.r(x - 4, y, 8, 1, C.w); else p.r(x, y - 3, 1, 7, C.w); }
