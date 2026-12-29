// node src/lib/traps.check.ts
import assert from 'node:assert/strict';
import { trapLang } from './traps.ts';
const web = 'https://pcliment.is-a.dev';
assert.equal(trapLang(null, `${web}/en/`, 'es-ES,es;q=0.9'), 'en', 'vienes de la web en inglés');
assert.equal(trapLang(null, `${web}/es/`, 'en-US'), 'es', 'vienes de la web en español');
assert.equal(trapLang('en', `${web}/es/`, 'es'), 'en', 'lo pedido manda');
assert.equal(trapLang('fr', null, 'es-ES'), 'es', 'un idioma que no hay no cuenta');
assert.equal(trapLang(null, `${web}/admin`, 'ca'), 'es');
assert.equal(trapLang(null, null, 'est'), 'en', 'estonio no es español');
assert.equal(trapLang(null, null, null), 'en');
console.log('traps: ok');
