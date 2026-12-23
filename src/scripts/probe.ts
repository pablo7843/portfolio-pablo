// Una sola petición HEAD a la propia página: la comparten el rastreo y la auditoría.
let p: Promise<Headers | null> | undefined;
export const probe = (fresh = false) => (p = !fresh && p ? p : fetch(location.pathname, { method: 'HEAD', cache: 'no-store' }).then(r => r.headers).catch(() => null));
export const pf = (type: string, detail: object = {}) => dispatchEvent(new CustomEvent('pf', { detail: { type, ...detail } }));
