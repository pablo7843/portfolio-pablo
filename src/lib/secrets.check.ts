// node src/lib/secrets.check.ts
// import.meta.env deja el valor escrito en la compilación: así acabó una clave en GitHub. Las claves, solo con process.env.
import assert from 'node:assert/strict';
import { globSync, readFileSync } from 'node:fs';
const bad = globSync('src/**/*.{ts,astro}').filter(f => !f.endsWith('secrets.check.ts') && readFileSync(f, 'utf8').includes('import.meta.env'));
assert.deepEqual(bad, []);
console.log('secrets: ok');
