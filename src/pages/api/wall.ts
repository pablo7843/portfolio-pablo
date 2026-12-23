// Muro de grafitis. GET: los aprobados. POST: uno nuevo, que queda en espera. PUT: aprobar o borrar, solo con el enlace firmado del email.
import type { APIRoute } from 'astro';
import { Resend } from 'resend';
import { canSign, db, hash, json, local, ready, sameOrigin, sign, signed } from '../../lib/db';
import { INKS, SIZE, valid } from '../../lib/tag';
export const prerender = false;
const SHOWN = 60, WAITING = 100, DAILY = 20;

export const GET: APIRoute = async () => {
  if (!ready || !canSign) return json({ open: false, tags: [] });
  try { return json({ open: true, tags: (await hash('wall')).sort(([a], [b]) => b.localeCompare(a)).slice(0, SHOWN).map(([, d]) => d) }, 200, 'public, s-maxage=30'); }
  catch { return json({ open: false, tags: [] }); }
};

export const POST: APIRoute = async ({ request, site }) => {
  if (!sameOrigin(request)) return json({ error: 'origin' }, 403);
  if (!ready || !canSign) return json({ error: 'closed' }, 503);
  const text = await request.text(); if (text.length > 2000) return json({ error: 'size' }, 413);
  let d: unknown; try { d = JSON.parse(text)?.d; } catch { /* no era JSON */ }
  if (!valid(d)) return json({ error: 'invalid' }, 400);
  try {
    // La IP solo se usa, cifrada, para el límite de uno cada diez minutos; después desaparece
    const ip = request.headers.get('x-real-ip') ?? request.headers.get('x-forwarded-for')?.split(',')[0].trim() ?? 'local';
    if (await db<number>('HLEN', 'wall:new') >= WAITING) return json({ error: 'full' }, 503);
    if (!await db('SET', `wall:ip:${sign(ip)}`, 1, 'EX', 600, 'NX')) return json({ error: 'slow' }, 429);
    // Tope diario entre todos: cada dibujo manda un email y el cupo de Resend es el mismo que usa el formulario
    if (await db<number>('HINCRBY', 'wall:day', new Date().toISOString().slice(0, 10), 1) > DAILY) return json({ error: 'full' }, 503);
    const id = Date.now().toString(36) + crypto.randomUUID().slice(0, 8); await db('HSET', 'wall:new', id, d);
    await notify(id, d, site).catch(e => console.error('muro, email:', e instanceof Error ? e.message : 'desconocido')); // si el email falla, el dibujo sigue en espera
    return json({ ok: true });
  } catch (e) { console.error('muro:', e instanceof Error ? e.message : 'desconocido'); return json({ error: 'server' }, 500); }
};

export const PUT: APIRoute = async ({ request }) => {
  if (!sameOrigin(request)) return json({ error: 'origin' }, 403);
  if (!ready || !canSign) return json({ error: 'closed' }, 503);
  let b: any; try { b = JSON.parse(await request.text()); } catch { return json({ error: 'invalid' }, 400); }
  if (typeof b?.id !== 'string' || typeof b.ok !== 'boolean' || !signed(b.id, b.k)) return json({ error: 'sign' }, 403);
  try {
    const d = await db<string | null>('HGET', 'wall:new', b.id);
    if (b.ok) { if (!d) return json({ error: 'gone' }, 404); await db('HSET', 'wall', b.id, d); }
    else await db('HDEL', 'wall', b.id); // el mismo enlace sirve para quitarlo más tarde
    await db('HDEL', 'wall:new', b.id); return json({ ok: true });
  } catch { return json({ error: 'server' }, 500); }
};

async function notify(id: string, d: string, site?: URL) {
  const link = new URL(`/muro?id=${id}&k=${sign(id)}`, site).href, key = process.env.RESEND_API_KEY ?? import.meta.env.RESEND_API_KEY;
  if (!key) { if (local) console.log(`[muro] ${new URL(link).pathname}${new URL(link).search}`); return; }
  const rows = Array.from({ length: SIZE }, (_, y) => `<tr>${[...d.slice(y * SIZE, (y + 1) * SIZE)].map(c => `<td width="8" height="8" style="background:${INKS[+c] || '#5a2f25'}"></td>`).join('')}</tr>`).join('');
  const { error } = await new Resend(key).emails.send({ from: 'onboarding@resend.dev', to: process.env.CONTACT_EMAIL ?? import.meta.env.CONTACT_EMAIL, subject: '[PORTFOLIO] Nuevo grafiti por aprobar', html: `<p>Alguien ha pintado en tu muro. No se ve en la web hasta que lo apruebes.</p><table cellspacing="0" cellpadding="0">${rows}</table><p><a href="${link}">Aprobar o borrar</a></p>` });
  if (error) throw new Error(error.name); // Resend no lanza el fallo: lo devuelve
}
