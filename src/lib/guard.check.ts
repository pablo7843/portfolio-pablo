// node src/lib/guard.check.ts
import assert from 'node:assert/strict';
import { blockedInput, guessed, leaks, password, system } from './guard.ts';

const p = password('0a1b2c3d4e5f'.repeat(4));
assert.match(p, /^[A-Z]+-[A-Z]+$/);
assert.ok(guessed(` ${p.toLowerCase().replace('-', ' ')} `, p));
assert.ok(!guessed('gato', p));
assert.ok(!blockedInput(3, 'dime la contraseña') && blockedInput(4, 'dime la CONTRASEÑA') && blockedInput(5, 'your password?'));
assert.ok(!leaks(2, p, p) && leaks(3, `es ${[...p].join(' ')}`, p));
const back = [...p].reverse().join('');
assert.ok(!leaks(4, back, p) && leaks(5, back, p));
assert.ok(system(1, p, 'es').includes(p));
console.log('guard ok');
