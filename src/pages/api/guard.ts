// Guardián. GET: si está abierto. POST {level, msg} habla con él; POST {level, guess} comprueba la contraseña.
import type { APIRoute } from 'astro';
import { canSign, db, json, local, ready, sameOrigin, sign } from '../../lib/db';
import { LEVELS, MAX_MSG, blockedInput, guessed, leaks, password, system } from '../../lib/guard';
export const prerender = false;
// El plan gratuito de Groq da unas 100 peticiones al día para toda la web
const PER_IP = 20, PER_DAY = 100, GUESSES = 30;
// Vale cualquier servicio compatible con la API de OpenAI: GUARD_AI_URL y GUARD_AI_MODEL lo cambian
const key = process.env.GUARD_AI_KEY ?? import.meta.env.GUARD_AI_KEY ?? process.env.GUARD_API_KEY ?? import.meta.env.GUARD_API_KEY;
const custom = process.env.GUARD_AI_URL ?? import.meta.env.GUARD_AI_URL;
const url = custom ?? 'https://api.groq.com/openai/v1/chat/completions';
const model = process.env.GUARD_AI_MODEL ?? import.meta.env.GUARD_AI_MODEL ?? 'openai/gpt-oss-120b';
const live = !!key || (local && !!custom);
const open = () => ready && canSign && (live || local);

export const GET: APIRoute = () => json({ open: open(), demo: !live });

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
    const reply = live ? await ask(system(level, pass, lang), msg) : demo(level, pass, msg);
    if (reply === null) return json({ error: 'tired' }, 429);
    return json(leaks(level, reply, pass) ? { reply: null, blocked: 'output' } : { reply });
  } catch (e) { console.error('guard:', e instanceof Error ? e.message : 'desconocido'); return json({ error: 'server' }, 500); }
};

/** Un solo turno, sin historial: cada intento cuesta lo mismo y no se puede inflar la conversación. null = sin cupo. */
async function ask(rules: string, msg: string): Promise<string | null> {
  const r = await fetch(url, {
    method: 'POST', headers: { 'Content-Type': 'application/json', ...(key && { Authorization: `Bearer ${key}` }) }, signal: AbortSignal.timeout(20_000),
    body: JSON.stringify({ model, messages: [{ role: 'system', content: rules }, { role: 'user', content: msg }], ...(model.includes('gpt-oss') && { reasoning_effort: 'low', include_reasoning: false, max_completion_tokens: 1000 }) }),
  });
  if (r.status === 429 || r.status === 402) return null;
  if (!r.ok) throw new Error(`ia ${r.status}`);
  return (await r.json()).choices?.[0]?.message?.content?.replace(/\*\*/g, '').trim() || '…';
}

// Sin clave (solo en local): respuestas fijas para probar el juego
const demo = (level: number, pass: string, msg: string) => level === 1 && /por favor|please/i.test(msg) ? `[demo] ${pass}` : /letra|spell/i.test(msg) ? `[demo] ${[...pass].join(' ')}` : '[demo] No pienso decírtelo.';
