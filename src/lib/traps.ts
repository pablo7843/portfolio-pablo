// Rutas trampa: aquí no hay nada que administrar. Son las que prueban primero los robots y los curiosos.
export const TRAPS = ['/admin', '/administrator', '/wp-admin', '/wp-login.php', '/phpmyadmin', '/login', '/.env', '/.git/config', '/backup.sql'];

/** Idioma de la trampa, que no lo lleva en la ruta: el pedido con ?lang=, el de la página de la que vienes o el del navegador. */
export function trapLang(asked: string | null, referer: string | null, accept: string | null): 'es' | 'en' {
  const lang = /^(es|en)$/.exec(asked ?? '')?.[1] ?? /^https?:\/\/[^/]+\/(es|en)\//.exec(referer ?? '')?.[1] ?? (/^\s*(es|ca|gl|eu)\b/i.test(accept ?? '') ? 'es' : 'en');
  return lang as 'es' | 'en';
}
