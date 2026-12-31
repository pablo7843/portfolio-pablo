// «hack» en la terminal: lluvia de código, una barra que llega al 99 % y Tetris pisando el teclado.
import { P, C } from './pixel/kit';
import { sfx } from './sfx';
import { pf } from './probe';

const CAT = 3.1, SIT = 4.6, DENIED = 5.9, END = 8;
const TXT = {
  es: { steps: ['ANALIZANDO OBJETIVO', 'BUSCANDO FALLOS', 'SALTANDO EL FIREWALL', 'ENTRANDO AL SISTEMA'], no: 'ACCESO DENEGADO', why: 'TETRIS HA PISADO EL TECLADO' },
  en: { steps: ['ANALYZING TARGET', 'LOOKING FOR HOLES', 'BYPASSING THE FIREWALL', 'GETTING IN'], no: 'ACCESS DENIED', why: 'TETRIS STEPPED ON THE KEYBOARD' },
};

export function hack(box: HTMLElement, lang: 'es' | 'en') {
  const T = TXT[lang], k = Math.max(2, Math.round(box.clientWidth / 240)), W = Math.ceil(box.clientWidth / k), H = Math.ceil(box.clientHeight / k);
  const cv = document.createElement('canvas'), p = new P(cv.getContext('2d')!), pet = document.getElementById('cat');
  cv.width = W; cv.height = H; cv.className = 't-hack'; cv.setAttribute('aria-hidden', 'true'); box.append(cv);
  if (pet) pet.style.visibility = 'hidden'; // Tetris solo hay una
  const cols = Array.from({ length: Math.ceil(W / 4) }, () => [16 + Math.random() * 30, Math.random() * H * 2]);
  const mid = W >> 1, floor = H - 15, bw = Math.min(W - 12, 140), bx = mid - (bw >> 1), by = Math.max(4, (floor - 18 - 46) >> 1);
  let raf = 0, start = 0, cue = -1, end!: () => void;

  const draw = (t: number) => {
    const no = t > DENIED, pct = Math.min(99, Math.floor(t / SIT * 100)), step = Math.min(3, pct >> 5), now = no ? 9 : t > SIT ? 8 : step;
    if (now !== cue) { cue = now; sfx(no ? 'bad' : t > SIT ? 'meow' : 'blip'); if (no) pf('alarm'); }
    p.r(0, 0, W, H, no ? '#14060a' : C.k);
    cols.forEach(([v, y0], i) => { const y = (t * v + y0) % (H + 50); for (let j = 0; j < 7; j++) p.t('01<>{}#%$'[(i * 5 + j + (t * 5 + i | 0)) % 9], i * 4, (Math.floor(y / 6) - j) * 6, no ? (j ? '#4a1420' : C.R) : !j ? C.g : j < 3 ? C.G : C.e); });
    // Mesa, teclado y gata
    p.r(0, H - 5, W, 5, C.B); p.r(0, H - 5, W, 1, C.b);
    const kw = Math.min(W - 16, 112), kx = mid - (kw >> 1);
    p.box(kx, floor, kw, 13, C.J, C.S);
    for (let r = 0; r < 2; r++) for (let x = kx + 4; x < kx + kw - 6; x += 7) p.r(x, floor + 3 + r * 4, 5, 3, t > SIT && !no && Math.abs(x - mid + 2) < 12 && (x + r + (t * 9 | 0)) % 3 === 0 ? C.A : C.s);
    if (t > SIT) p.spr('tetrisit', mid - 8, floor - 16 - (no ? 0 : (t * 8 | 0) % 2));
    else if (t > CAT) { const x = -22 + (mid + 12) * (t - CAT) / (SIT - CAT), up = Math.max(0, Math.min(1, (x + 20 - kx) / 8)); p.spr((t * 8 | 0) % 2 ? 'tetris' : 'tetris2', x, H - 18 - up * 10, { flip: true }); }
    // Ventana
    p.box(bx, by, bw, 46, no ? C.R : C.d); p.frame(bx + 1, by + 1, bw - 2, 44, no ? C.r : C.G);
    if (no) { p.tc(T.no, mid, by + 13, C.w, 2); p.tc(T.why, mid, by + 32, C.A); return; }
    p.r(bx + 1, by + 1, bw - 2, 9, C.G); p.t('HACK.EXE', bx + 5, by + 3, C.w);
    p.t(T.steps[step], bx + 6, by + 15, C.L);
    for (let i = 0; i < 20; i++) p.r(bx + 6 + i * 5, by + 24, 4, 6, i < pct / 5 ? C.n : C.e);
    p.t(`${pct}%`, bx + 110, by + 25, C.A);
    if (t > SIT) p.t('> ' + 'JJJJ77KKKKÑÑÑÑJJ'.slice(0, (t - SIT) * 14), bx + 6, by + 36, C.A);
    else p.t('> 0X' + ((t * 9 | 0) * 48271 % 1048576).toString(16).padStart(5, '0'), bx + 6, by + 36, C.g);
  };
  const done = new Promise<void>(ok => { end = () => { cancelAnimationFrame(raf); cv.remove(); if (pet) pet.style.visibility = ''; ok(); }; });
  let last = 0;
  const loop = (ms: number) => { start ||= ms; const t = (ms - start) / 1000; if (t > END) return end(); raf = requestAnimationFrame(loop); if (ms - last > 31) { last = ms; draw(t); } };
  draw(0); raf = requestAnimationFrame(loop);
  return { done, skip: end };
}
