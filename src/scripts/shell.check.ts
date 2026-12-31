import { test } from 'node:test';
import assert from 'node:assert/strict';
import { near, complete, age } from './shell.ts';

const cmds = ['help', 'neofetch', 'nmap', 'cat', 'cd', 'play', 'goto'], opts = (c: string) => c === 'cat' ? ['README.txt', '.secreto', 'Vigia.txt'] : c === 'goto' ? ['certs', 'contact'] : [];
test('sugiere el comando parecido y calla si no lo hay', () => {
  assert.equal(near('neofecth', cmds), 'neofetch'); assert.equal(near('hlep', cmds), 'help'); assert.equal(near('nmpa', cmds), 'nmap');
  assert.equal(near('x', cmds), null); assert.equal(near('zz', cmds), null); assert.equal(near('despliega', cmds), null);
});
test('completa comandos, argumentos y nombres sin mirar mayúsculas', () => {
  assert.equal(complete('neo', cmds, opts).value, 'neofetch '); assert.equal(complete('cat vi', cmds, opts).value, 'cat Vigia.txt ');
  assert.deepEqual(complete('goto ', cmds, opts), { value: 'goto c', matches: ['certs', 'contact'] });
  assert.deepEqual(complete('cat ', cmds, opts).matches, ['README.txt', 'Vigia.txt']); assert.equal(complete('cat .s', cmds, opts).value, 'cat .secreto ');
  assert.equal(complete('zzz', cmds, opts).value, 'zzz');
});

test('la edad cambia el 8 de noviembre', () => {
  for (const [d, n] of [[new Date(2026, 11, 31), 23], [new Date(2027, 0, 1), 23], [new Date(2027, 10, 7, 23, 59), 23], [new Date(2027, 10, 8), 24], [new Date(2027, 11, 1), 24]] as const) assert.equal(age(d), n, d.toDateString());
});
