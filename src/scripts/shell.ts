// Ayudas de la terminal sin DOM: el comando más parecido y el completado con Tab.
export function near(word: string, list: string[]) {
  const dist = (a: string, b: string) => {
    let row = [...Array(b.length + 1).keys()];
    for (let i = 1; i <= a.length; i++) { const next = [i]; for (let j = 1; j <= b.length; j++) next[j] = Math.min(next[j - 1] + 1, row[j] + 1, row[j - 1] + +(a[i - 1] !== b[j - 1])); row = next; }
    return row[b.length];
  };
  const [best] = list.map(w => [dist(word, w), w] as const).sort((a, b) => a[0] - b[0]);
  return best && best[0] <= 2 && best[0] < Math.min(word.length, best[1].length) ? best[1] : null;
}

/** Completa la última palabra. Con varias opciones avanza hasta donde coinciden y las devuelve para enseñarlas. */
export function complete(buf: string, commands: string[], options: (cmd: string) => string[]) {
  const parts = buf.trimStart().split(/\s+/), cur = parts.at(-1)!, first = parts.length === 1;
  const matches = (first ? commands : options(parts[0].toLowerCase())).filter(w => w.toLowerCase().startsWith(cur.toLowerCase()) && (w[0] !== '.' || cur[0] === '.'));
  if (!matches.length) return { value: buf, matches };
  let end = matches[0]; for (const w of matches) while (!w.toLowerCase().startsWith(end.toLowerCase())) end = end.slice(0, -1);
  return { value: buf.slice(0, buf.length - cur.length) + end + (matches.length === 1 ? ' ' : ''), matches };
}

/** Edad de Pablo: suma uno cada 8 de noviembre. */
export const age = (d = new Date()) => d.getFullYear() - 2003 - +(d.getMonth() < 10 || (d.getMonth() === 10 && d.getDate() < 8));
