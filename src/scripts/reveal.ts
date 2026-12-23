// Abre la pestaña o la máquina que esconde un destino antes de desplazarse hasta él (enlaces, ancla de la URL y terminal).
export function onReveal(ids: string[], show: (id: string) => void) {
  const go = (hash: string) => { const id = hash.slice(1); if (ids.includes(id)) { show(id); return true; } return false; };
  document.addEventListener('click', e => { const a = (e.target as Element).closest?.('a[href*="#"]') as HTMLAnchorElement | null; if (a) go(a.hash); }, true);
  addEventListener('hashchange', () => go(location.hash));
  addEventListener('pf', e => { const d = (e as CustomEvent).detail; if (d.type === 'reveal') go('#' + d.id); });
  if (go(location.hash)) requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView());
}
