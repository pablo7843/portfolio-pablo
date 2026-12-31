// Motor 2D: cada escenario es un <canvas> de baja resolución escalado siempre a píxeles enteros.
// Las etiquetas HTML (enlaces o botones) son las que actúan; el canvas solo dibuja y señala.
import { P, C, type Scene, type State } from './kit';
import den from './den';
import rack from './rack';
import floppies from './floppies';
import cabinet from './cabinet';
import map from './map';
import vault from './vault';
import cover from './cover';
import phishing from './phishing';
import city from './city';
import game from './game';
import boot from './boot';
import jail from './jail';
import press from './press';
import arcade from './arcade';
import escape from './escape';
import boss from './boss';
import mailroom from './mailroom';
import printer from './printer';
import court from './court';
import honey from './honey';
import mural from './mural';

const scenes: Record<string, (el: HTMLElement) => Scene> = { den, rack, floppies, cabinet, map, vault, cover, phishing, city, game, boot, jail, press, arcade, escape, boss, mailroom, printer, court, honey, mural };
// Escenas de las páginas de proyecto: cada una se descarga solo donde sale
const lazy: Record<string, () => Promise<(el: HTMLElement) => Scene>> = {
  horde: () => import('./qriaturas').then(m => m.horde), reveal: () => import('./qriaturas').then(m => m.reveal), duel: () => import('./nexus').then(m => m.duel), parade: () => import('./nexus').then(m => m.parade), watch: () => import('./vigia').then(m => m.default), exit: () => import('./exit').then(m => m.default),
};
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

interface Stage { el: HTMLElement; cv: HTMLCanvasElement; p: P; def: Scene; labels: Map<string, HTMLElement>; items: HTMLElement[]; visible: boolean; dirty: boolean; k: number; s: State }
const stages: Stage[] = [];
const last = new Map<string, any>();
let running = false, scrolled = true;

export function mount(el: HTMLElement) {
  const name = el.dataset.scene!, cv = el.querySelector('canvas')!;
  if (!scenes[name]) { lazy[name]?.().then(make => { scenes[name] = make; mount(el); }); return; }
  const st: Stage = {
    el, cv, p: new P(cv.getContext('2d')!), def: scenes[name](el), k: 1, visible: true, dirty: true,
    labels: new Map([...el.querySelectorAll<HTMLElement>('[data-anchor]')].map(l => [l.dataset.anchor!, l])),
    items: [...document.querySelectorAll<HTMLElement>(`[data-stage-item^="${name}:"]`)],
    s: { t: 1, dt: 0, W: 0, ox: 0, active: null, hot: null, light: false, mx: -99, my: -99 },
  };
  last.forEach((d, type) => st.def.on?.(type, d));
  let lastW = 0, built = el.clientWidth;
  const size = () => {
    const w = el.clientWidth;
    if (!w || w === lastW) return; // oculto: conserva la partida y se compone al mostrarse
    if (w !== built) { built = w; const def = scenes[name](el); last.forEach((d, type) => def.on?.(type, d)); st.def = def; } // la composición depende del ancho
    lastW = el.clientWidth; resize(st);
  };
  size();
  new ResizeObserver(size).observe(el);
  new IntersectionObserver(([e]) => { st.visible = e.isIntersecting; st.dirty = scrolled = true; }).observe(cv);
  wire(st);
  stages.push(st);
  el.classList.add('ready');
  if (!running) { running = true; requestAnimationFrame(loop); }
}

function resize(st: Stage) {
  const { el, cv, def, s } = st, px = el.clientWidth * devicePixelRatio;
  let k = Math.max(1, Math.floor(px / def.w));
  if (el.dataset.fit) k = Math.max(1, Math.min(k, Math.floor(innerHeight * devicePixelRatio / def.h)));
  st.k = k / devicePixelRatio;
  s.W = Math.ceil(px / k);
  s.ox = Math.round(def.ox?.(s.W) ?? (s.W - def.w) / 2);
  cv.width = s.W; cv.height = def.h;
  cv.style.width = `${s.W * st.k}px`; el.style.height = cv.style.height = `${def.h * st.k}px`;
  st.dirty = true;
}

const at = (st: Stage, e: PointerEvent | MouseEvent) => { const b = st.cv.getBoundingClientRect(); return [(e.clientX - b.left) / st.k - st.s.ox, (e.clientY - b.top) / st.k]; };
const hit = (st: Stage, [x, y]: number[]) => Object.entries(st.def.spots ?? {}).find(([, [a, b, w, h]]) => x >= a && x < a + w && y >= b && y < b + h)?.[0] ?? null;

function select(st: Stage, id: string | null) {
  if (st.s.active === id) return;
  st.s.active = id; st.dirty = true;
  st.labels.forEach((l, k) => l.classList.toggle('on', k === id));
  st.items.forEach(i => i.classList.toggle('stage-on', i.dataset.stageItem!.endsWith(':' + id)));
}

function wire(st: Stage) {
  const { cv, labels, s } = st;
  const setHot = (id: string | null) => { if (id === s.hot) return; s.hot = id; st.dirty = true; labels.forEach((l, k) => l.classList.toggle('hot', k === id)); cv.classList.toggle('pickable', !!id); };
  addEventListener('pointermove', e => { if (st.visible) [s.mx, s.my] = at(st, e); }, { passive: true });
  cv.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') setHot(hit(st, at(st, e))); });
  cv.addEventListener('pointerleave', () => setHot(null));
  cv.addEventListener('pointerdown', e => { const [x, y] = at(st, e); st.def.down?.(x, y); st.dirty = true; });
  cv.addEventListener('click', e => { const id = hit(st, at(st, e)); if (id) labels.get(id)?.click(); });
  if (st.def.key) cv.addEventListener('keydown', e => { if (st.def.key!(e.code)) { e.preventDefault(); st.dirty = true; } });
  labels.forEach((l, id) => { for (const [ev, v] of [['pointerenter', id], ['focus', id], ['pointerleave', null], ['blur', null]] as const) l.addEventListener(ev, () => setHot(v)); });
  st.items.forEach(item => {
    const id = item.dataset.stageItem!.split(':')[1];
    item.addEventListener('pointerenter', () => select(st, id));
    item.addEventListener('focusin', () => select(st, id));
    labels.get(id)?.addEventListener('click', () => { select(st, id); item.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' }); });
  });
}

/** Con scroll manda la ficha más centrada en pantalla. */
addEventListener('scroll', () => { scrolled = true; }, { passive: true });
function follow(st: Stage) {
  if (!st.items.length) return;
  let best: HTMLElement | null = null, dist = innerHeight * 0.55;
  for (const i of st.items) { const b = i.getBoundingClientRect(); if (!b.height) continue; const d = Math.abs(b.top + b.height / 2 - innerHeight / 2); if (d < dist) { dist = d; best = i; } }
  if (best || !st.s.active) select(st, (best ?? st.items[0]).dataset.stageItem!.split(':')[1]);
}

addEventListener('pf', e => { const { type, ...d } = (e as CustomEvent).detail; last.set(type, d); stages.forEach(st => { st.def.on?.(type, d); st.dirty = true; }); });
new MutationObserver(() => stages.forEach(st => { st.dirty = true; })).observe(document.documentElement, { attributeFilter: ['class'] });

let prev = 0;
function loop(now: number) {
  requestAnimationFrame(loop);
  if (document.hidden || now - prev < 31) return; // 30 fps: suficiente para pixel art y ahorra batería
  const dt = Math.min((now - prev) / 1000, 0.08); prev = now;
  const followed = scrolled; scrolled = false;
  const light = document.documentElement.classList.contains('light-mode');
  for (const st of stages) {
    if (!st.visible || !st.s.W) continue;
    if (followed) follow(st);
    if (reduced && !st.dirty && !st.def.key) continue; // sin animación: solo se redibuja al cambiar algo (el juego sí se mueve)
    st.dirty = false;
    const { p, def, s, cv } = st, spots = def.spots ?? {};
    s.light = light; s.dt = reduced && !def.key ? 10 : dt; s.t = reduced && !def.key ? 1 : now / 1000;
    p.c.setTransform(1, 0, 0, 1, 0, 0); p.c.clearRect(0, 0, cv.width, cv.height); p.c.translate(s.ox, 0);
    def.draw(p, s);
    const h = s.hot && spots[s.hot];
    if (h) { // mira telescópica sobre lo que se señala
      const g = 2 + (reduced ? 0 : Math.floor(s.t * 4) % 2), [x, y, w, z] = [h[0] - g, h[1] - g, h[2] + g * 2, h[3] + g * 2];
      for (const [cx, sx] of [[x, 1], [x + w - 1, -1]]) for (const [cy, sy] of [[y, 1], [y + z - 1, -1]]) { p.r(sx > 0 ? cx : cx - 4, cy, 5, 1, C.y); p.r(cx, sy > 0 ? cy : cy - 4, 1, 5, C.y); }
    }
    // Etiquetas: de abajo arriba; la que pisaría a otra sube un piso, y ninguna se sale de la escena
    const put: number[][] = [];
    [...st.labels].filter(([id]) => spots[id]).sort(([a], [b]) => spots[b][1] - spots[a][1]).forEach(([id, l]) => {
      const b = spots[id], half = l.offsetWidth / 2 + 2, tall = l.offsetHeight + 1, x = Math.max(half, Math.min(st.el.clientWidth - half, (b[0] + b[2] / 2 + s.ox) * st.k));
      const y0 = Math.max(tall, (b[1] - 2) * st.k); let y = y0; // prueba arriba, abajo, dos arriba…
      for (let i = 1; i < 17 && (y < tall || put.some(q => Math.abs(q[0] - x) < q[2] + half && Math.abs(q[1] - y) < tall)); i++) y = y0 + (i % 2 ? -1 : 1) * Math.ceil(i / 2) * tall / 2;
      put.push([x, y, half]); l.style.transform = `translate(-50%, -100%) translate(${Math.round(x)}px, ${Math.round(y)}px)`;
    });
  }
}
