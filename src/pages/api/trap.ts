// Total de curiosos que han caído en el honeypot, para la sección de auditoría.
import type { APIRoute } from 'astro';
import { hash, json } from '../../lib/db';
export const prerender = false;
export const GET: APIRoute = async () => {
  try { const r = (await hash('trap')).map(([k, v]): [string, number] => [k, Number(v)]).sort((a, b) => b[1] - a[1]); return json({ total: r.reduce((n, [, v]) => n + v, 0), top: r[0]?.[0] ?? null }, 200, 'public, s-maxage=60'); }
  catch { return json({ total: null }); }
};
