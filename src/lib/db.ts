// Base de datos mínima: Redis de Upstash por HTTP, sin librerías. En local, sin claves, todo se queda en memoria.
import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto';
const env = (k: string): string | undefined => process.env[k] ?? import.meta.env?.[k];
const url = env('KV_REST_API_URL') ?? env('UPSTASH_REDIS_REST_URL'), token = env('KV_REST_API_TOKEN') ?? env('UPSTASH_REDIS_REST_TOKEN');
export const local = !env('VERCEL');
/** En Vercel la memoria se borra y cada petición puede caer en otro servidor: sin base de datos, estas funciones se apagan. */
export const ready = !!(url && token) || local;

const mem = new Map<string, any>(), h = (k: string): Map<string, string> => mem.get(k) ?? mem.set(k, new Map()).get(k);
// ponytail: solo los comandos que se usan; el resto, cuando haga falta
const fake: Record<string, (...a: string[]) => unknown> = {
  EXPIRE: () => 1,
  HINCRBY: (k, f, n) => { const v = Number(h(k).get(f) ?? 0) + Number(n); h(k).set(f, String(v)); return v; },
  HGETALL: k => [...h(k)].flat(), HGET: (k, f) => h(k).get(f) ?? null, HLEN: k => h(k).size,
  HSET: (k, f, v) => { const nuevo = !h(k).has(f); h(k).set(f, v); return +nuevo; }, HDEL: (k, f) => +h(k).delete(f),
  SET: (k, v, _ex, s) => { if ((mem.get(k)?.until ?? 0) > Date.now()) return null; mem.set(k, { v, until: Date.now() + Number(s) * 1000 }); return 'OK'; }, // siempre se usa con EX y NX
};
export async function db<T = unknown>(cmd: string, ...args: (string | number)[]): Promise<T> {
  if (!ready) throw new Error('sin base de datos');
  if (!url || !token) return fake[cmd](...args.map(String)) as T;
  const r = await fetch(url, { method: 'POST', headers: { Authorization: `Bearer ${token}` }, body: JSON.stringify([cmd, ...args]), signal: AbortSignal.timeout(3000) });
  if (!r.ok) throw new Error(`redis ${r.status}`);
  return (await r.json()).result;
}
export async function hash(key: string): Promise<[string, string][]> { const f = await db<string[]>('HGETALL', key); return f.flatMap((k, i) => i % 2 ? [] : [[k, f[i + 1]] as [string, string]]); }

// Firma de los enlaces de aprobación. ponytail: reutiliza la clave de Resend; si se cambia, caducan los enlaces pendientes
const secret = env('RESEND_API_KEY') ?? (local ? randomBytes(32).toString('hex') : undefined);
export const canSign = !!secret;
export const sign = (s: string) => { if (!secret) throw new Error('sin clave para firmar'); return createHmac('sha256', secret).update(s).digest('hex').slice(0, 40); };
export const signed = (s: string, k: unknown) => { const a = Buffer.from(sign(s)), b = Buffer.from(String(k)); return a.length === b.length && timingSafeEqual(a, b); };

export const json = (body: unknown, status = 200, cache = 'no-store') => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': cache } });
/** La petición tiene que venir de esta misma web. */
export function sameOrigin(r: Request) { const o = r.headers.get('origin'), host = r.headers.get('x-forwarded-host') ?? r.headers.get('host') ?? new URL(r.url).host; try { return !!o && new URL(o).host === host; } catch { return false; } }
