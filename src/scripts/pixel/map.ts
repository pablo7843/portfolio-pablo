// Mapa de rastreo: zona horaria del visitante → nodo de Vercel → Valencia.
import { bake, C, wave, type Scene } from './kit';
// Tierra a 2,5° (144×72 bits), generada desde Natural Earth 110m (dominio público).
const LAND = 'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPCf//8HAAAAAAAAAAAAAAAAyPzz//8A4AAAAAADAAAAAACAlAnw//8AAAAAB4AfAAAAAADAAywA/P8AAABgAP4fAAEAAQIAPvYH+H8AAABguP//7x8A4P//K9wc+B8AgH+g1///////z////z98+AMC4L/8////////AP///684+AAB8P7///////9/wP///wMGcAAAfP7//////38fgAf+/wd+AAAAfP7//////wEBAAH4/x9+AABAKP//////f8ABAADw/3//AQCw+P///////8AAAADg////AwDA/////////wAAAADA//8vBwDA/////////wAAAADA//8/AACA/6/v////fwAAAADA//8PAACA1wf3////PwIAAADA//8HAADwYW/P////DwEAAACA//8DAADwQPnP//9/BAEAAACA//8DAAAAD+D/////yAAAAAAA/v8BAADgD8D/////IAAAAAAA+n8AAADwf9f/////AQAAAAAA/IMAAADw///3////AQAAAAAA8IEAAAD8/7/P////AAAAAAAA4AEAAAD8/79/+P9/AQAAAAAAwBEAAAD+/3//8OcHAAAAAAAAwBsYAAD8/39/4MMLAAAAAAAAAB4AAAD+//8e4IEHAQAAAAAAAHAAAAD+//8HwIAPAwAAAAAAAAAUAAD8//8JwIAGAAAAAAAAAID+AAD4//8PAIAABAAAAAAAAAD+AQDw/f8PAAEBAAAAAAAAAAD+DwAA8P8HAIBhAAAAAAAAAAD/DwAA8P8DAABzAAAAAAAAAAD/PwAA8P8BAABzMQAAAAAAAAD//wEA8P8AAAACwQMAAAAAAAD//wMA4P8AAAAEgAcAAAAAAAD//wMA4P8AAACABQEAAAAAAAD+/wEA4P8AAAAAAAAAAAAAAAD+/wAA4P8IAAAAMAAAAAAAAAD4/wAA4P8MAAAAfgIAAAAAAADw/wAA4D8MAAAA/gcAAAAAAADw/wAA4D8GAADA/w8AAAAAAADwPwAAwD8GAADg/w8AAAAAAADwHwAAwB8AAADg/x8AAAAAAAD4DwAAgB8AAADA/x8AAAAAAAD4DwAAgA8AAADA/x8AAAAAAAD4BwAAgAMAAADAwx8AAAAAAAD4AQAAAAAAAAAAAA8AAAAAAAD4AAAAAAAAAAAAAARAAAAAAAA8AAAAAAAAAAAAAAQgAAAAAAA4AAAAAAAAAAAAAAAQAAAAAAAcAAAAAAAAAAAAAAAIAAAAAAAcAAAAAAAAAAAAAAAAAAAAAAAMAQAAAAAAAAAAAAAAAAAAAAAYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAABAAAAAAABgAAAiAAAAAAAAAAAgAAAAACD+j////x8AAAAAAAB8AACg////5/////8PAACAgP/9AAD+//////////8HAMD///8PAMD///////////8BgPz///8BcPz///////////8HAPz///8fAP7///////////8AAPj///////////////////8P////////////////////////////////////////////////';
const bits = Uint8Array.from(atob(LAND), c => c.charCodeAt(0));
const X = (lon: number) => (lon + 180) / 2.5 * 2, Y = (lat: number) => (84 - lat) / 2.5 * 2;
export default function map(): Scene {
  const land = bake(288, 116, p => { for (let y = 2; y < 60; y++) for (let x = 0; x < 144; x++) { const i = y * 144 + x; if (bits[i >> 3] >> (i & 7) & 1) p.r(x * 2, (y - 2) * 2, 1, 1, '#2b8f55'), p.r(x * 2 + 1, (y - 2) * 2, 1, 1, '#1f7a44'), p.r(x * 2, (y - 2) * 2 + 1, 1, 1, '#1f7a44'); } });
  const me = [X(-0.38), Y(39.47)]; let you = me, edge = me, t0 = -1, known = false;
  const spots: Record<string, number[]> = {};
  return {
    w: 292, h: 132, spots,
    on(type, d) { if (type === 'trace') { you = [X(d.you[1]), Y(d.you[0])]; edge = [X(d.edge[1]), Y(d.edge[0])]; known = true; t0 = -1; } if (type === 'retrace') t0 = -1; },
    draw(p, { t, W, ox }) {
      if (t0 < 0) t0 = t; const u = t - t0 + (t === 1 ? 9 : 0);
      p.r(-ox, 0, W, 132, '#04100a'); for (let x = -ox; x < W; x += 24) p.r(x, 0, 1, 132, '#0a2015'); for (let y = 0; y < 132; y += 24) p.r(-ox, y, W, 1, '#0a2015');
      p.img(land, 2, 6);
      const sx = t * 40 % (W + 40) - ox; p.dots(sx - 10, 0, 10, 132, '#0f3a22'); p.r(sx, 0, 1, 132, C.G);
      const en = document.documentElement.lang === 'en'; p.t('TRACEROUTE', 4 - ox, 4, C.a); p.t(known ? (u < 3 ? (en ? 'TRACING' : 'RASTREANDO') + '.'.repeat(wave(t * 4, 4)) : en ? 'LOCATED' : 'LOCALIZADO') : en ? 'STANDBY' : 'EN ESPERA', 4 - ox, 12, u < 3 ? C.r : C.n);
      const arc = (a: number[], b: number[], f: number, col: string) => { const n = 40, hgt = Math.min(30, Math.hypot(a[0] - b[0], a[1] - b[1]) * 0.4 + 5); for (let i = 0; i <= n * Math.min(1, f); i++) { const q = i / n; if ((i - Math.floor(t * 12)) % 4) p.r(2 + a[0] + (b[0] - a[0]) * q, 6 + a[1] + (b[1] - a[1]) * q - Math.sin(q * Math.PI) * hgt, 1, 1, col); } if (f > 1) { const q = t * 0.7 % 1; p.r(1 + a[0] + (b[0] - a[0]) * q, 5 + a[1] + (b[1] - a[1]) * q - Math.sin(q * Math.PI) * hgt, 3, 3, C.w); } };
      if (known) { arc(you, edge, u - 0.6, C.r); arc(edge, me, u - 1.8, C.c); }
      const pin = (q: number[], col: string, on: boolean, r: number) => { if (!on) return; const x = 2 + q[0], y = 6 + q[1], g = 2 + Math.floor((t * 5 + r) % 6); p.frame(x - g, y - g, g * 2 + 1, g * 2 + 1, col); p.r(x - 1, y - 1, 3, 3, col); };
      pin(you, C.r, known, 0); pin(edge, C.A, known && u > 1.5, 2); pin(me, C.n, u > 2.6 || !known, 4);
      // Etiquetas abiertas en abanico: en España los tres puntos casi coinciden
      spots.you = [2 + you[0] - 30, 6 + you[1] + 12, 10, 4]; spots.edge = [2 + edge[0] + 6, 6 + edge[1] - 12, 10, 4]; spots.me = [2 + me[0] + 24, 6 + me[1] + 16, 10, 4];
      if (known) p.line(2 + you[0] - 3, 6 + you[1] + 1, 2 + you[0] - 18, 6 + you[1] + 7, C.r); p.line(2 + me[0] + 3, 6 + me[1] + 2, 2 + me[0] + 22, 6 + me[1] + 9, C.n);
      p.frame(-ox, 0, W, 132, C.G);
    },
  };
}
