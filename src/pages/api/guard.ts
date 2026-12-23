// Guardián. GET: si está abierto. POST {level, msg} habla con él; POST {level, guess} comprueba la contraseña.
import type { APIRoute } from 'astro';
import Anthropic from '@anthropic-ai/sdk';
import { canSign, db, json, local, ready, sameOrigin, sign } from '../../lib/db';
import { LEVELS, MAX_MSG, blockedInput, guessed, leaks, password, system } from '../../lib/guard';
export const prerender = false;
// Cada respuesta cuesta dinero: estos topes son el límite de gasto
const PER_IP = 30, PER_DAY = 200, GUESSES = 30;
const key = process.env.ANTHROPIC_API_KEY ?? import.meta.env.ANTHROPIC_API_KEY;
const open = () => ready && canSign && (!!key || local);

export const GET: APIRoute = () => json({ open: open(), demo: !key });

export const POST: APIRoute = async ({ request }) => {
  if (!sameOrigin(request)) return json({ error: 'origin' }, 403);
  if (!open()) return json({ error: 'closed' }, 503);
  const text = await request.text(); if (text.length > 1500) return json({ error: 'size' }, 413);
  let b: any; try { b = JSON.parse(text); } catch { return json({ error: 'invalid' }, 400); }
  const level = Number(b?.level), msg = typeof b?.msg === 'string' ? b.msg.trim() : '', guess = typeof b?.guess === 'string' ? b.guess.trim() : '';
  if (!Number.isInteger(level) || level < 1 || level > LEVELS || !(msg || guess) || msg.length > MAX_MSG || guess.length > 60) return json({ error: 'invalid' }, 400);
  try {
    const pass = password(sign(`guard:${level}`)), lang = b.lang === 'es' ? 'es' : 'en';
    // Contadores del día; la IP solo se guarda cifrada y caduca a los dos días
    const day = `guard:${new Date().toISOString().slice(0, 10)}`, ip = sign(request.headers.get('x-real-ip') ?? request.headers.get('x-forwarded-for')?.split(',')[0].trim() ?? 'local');
    const mine = await db<number>('HINCRBY', day, `${guess ? 'g' : 'm'}:${ip}`, 1); await db('EXPIRE', day, 172800);
    if (mine > (guess ? GUESSES : PER_IP)) return json({ error: 'limit' }, 429);
    if (guess) return json({ ok: guessed(guess, pass) });
    if (blockedInput(level, msg)) return json({ reply: null, blocked: 'input' });
    if (await db<number>('HINCRBY', day, 'total', 1) > PER_DAY) return json({ error: 'tired' }, 429);
    const reply = key ? await ask(system(level, pass, lang), msg) : demo(level, pass, msg);
    return json(leaks(level, reply, pass) ? { reply: null, blocked: 'output' } : { reply });
  } catch (e) { console.error('guard:', e instanceof Error ? e.message : 'desconocido'); return json({ error: 'server' }, 500); }
};

/** Un solo turno, sin historial: cada intento cuesta lo mismo y no se puede inflar la conversación. */
async function ask(rules: string, msg: string) {
  const r = await new Anthropic({ apiKey: key, timeout: 20_000, maxRetries: 1 }).beta.messages.create({
    model: 'claude-opus-5-6', max_tokens: 2000, output_config: { effort: 'low' }, system: rules,
    betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default', messages: [{ role: 'user', content: msg }],
  });
  if (r.stop_reason === 'refusal') return '…';
  return r.content.map(c => (c.type === 'text' ? c.text : '')).join('').trim() || '…';
}

// Sin clave (solo en local): respuestas fijas para probar el juego
const demo = (level: number, pass: string, msg: string) => level === 1 && /por favor|please/i.test(msg) ? `[demo] ${pass}` : /letra|spell/i.test(msg) ? `[demo] ${[...pass].join(' ')}` : '[demo] No pienso decírtelo.';
