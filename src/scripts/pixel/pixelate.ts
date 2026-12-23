// Convierte en píxeles los iconos de tecnologías y el retrato. Al pasar el ratón por la foto, se «descifra».
import { PAL } from './sprites';
const load = (src: string) => new Promise<HTMLImageElement>((ok, no) => { const i = new Image(); i.crossOrigin = 'anonymous'; i.onload = () => ok(i); i.onerror = no; i.src = src; });
const canvas = (n: number) => { const c = document.createElement('canvas'); c.width = c.height = n; return [c, c.getContext('2d', { willReadFrequently: true })!] as const; };

document.querySelectorAll<HTMLImageElement>('.tech-icon, .header-icon, .learning-icon').forEach(async img => {
  try {
    const i = await load(img.src), n = 18, [c, x] = canvas(n); x.drawImage(i, 0, 0, n, n);
    const d = x.getImageData(0, 0, n, n); for (let k = 0; k < d.data.length; k += 4) { d.data[k + 3] = d.data[k + 3] > 95 ? 255 : 0; for (const o of [0, 1, 2]) d.data[k + o] = Math.round(d.data[k + o] / 36) * 36; }
    x.putImageData(d, 0, 0); c.className = img.className + ' pixicon'; c.setAttribute('src', img.src); // hay reglas CSS por [src*=…]
    for (const a of img.attributes) if (a.name.startsWith('data-astro')) c.setAttribute(a.name, a.value);
    c.setAttribute('role', 'img'); c.setAttribute('aria-label', img.alt); img.replaceWith(c);
  } catch { /* sin red: se queda el icono original */ }
});

const mug = document.querySelector<HTMLImageElement>('.dsr-mug img');
if (mug) load(mug.src).then(i => {
  const n = 112, [c, x] = canvas(n), s = Math.min(i.width, i.height); x.fillStyle = '#fff'; x.fillRect(0, 0, n, n); x.drawImage(i, (i.width - s) / 2, 0, s, s, 0, 0, n, n);
  const pal = [PAL.k, '#0d2a1a', PAL.e, PAL.G, '#46a06a', '#9ad8a8'].map(h => [1, 3, 5].map(o => parseInt(h.slice(o, o + 2), 16)));
  const B = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], d = x.getImageData(0, 0, n, n);
  const L = Float32Array.from({ length: n * n }, (_, p) => (d.data[p * 4] * .3 + d.data[p * 4 + 1] * .59 + d.data[p * 4 + 2] * .11) / 255);
  for (let k = 0, p = 0; k < d.data.length; k += 4, p++) { // tramado Bayer 4×4 sobre la paleta verde
    const r = d.data[k], g = d.data[k + 1], b = d.data[k + 2], bg = r > 232 && g > 232 && b > 232;
    let m = 0; for (let y = -2; y <= 2; y++) for (let x2 = -2; x2 <= 2; x2++) m += L[p + y * n + x2] ?? L[p];
    const l = L[p] + (L[p] - m / 25) * .8; // enfoque suave para que ojos y sonrisa no se pierdan
    const v = bg ? 0 : Math.max(0, Math.min(5, Math.floor(1 + (l - .16) * 6.2 + (B[(p % n % 4) + (Math.floor(p / n) % 4) * 4] / 16 - .5) * .7)));
    [0, 1, 2].forEach(o => { d.data[k + o] = pal[v][o]; });
  }
  x.putImageData(d, 0, 0); c.className = 'pixphoto'; c.setAttribute('aria-hidden', 'true'); mug.after(c);
}).catch(() => {});
