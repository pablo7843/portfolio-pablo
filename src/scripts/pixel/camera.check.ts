import assert from 'node:assert/strict';
import { test } from 'node:test';
import { frameOf, zoomAt } from './camera.ts';
test('la cámara encuadra los tres puntos', () => {
  const X = (l: number) => (l + 180) * 0.8, Y = (l: number) => (85 - l) * 0.8, me = [X(-0.38), Y(39.47)];
  const spain = [[X(-3.7), Y(40.4)], [X(2.4), Y(48.9)], me], g = frameOf(spain, 200, 68);
  assert.ok(g.z >= 5 && g.z % 2.5 === 0);
  for (const [x, y] of spain) { assert.ok(Math.abs(x - g.c[0]) * g.z <= 101); assert.ok(Math.abs(y - g.c[1]) * g.z <= 35); }
  assert.equal(frameOf([me, me, me], 200, 68).z, 12.5);
  assert.equal(frameOf([[X(151), Y(-34)], [X(151), Y(-34)], me], 200, 68).z, 1);
  assert.deepEqual(zoomAt(g, [144, 60], 0), { z: 1, c: [144, 60] });
  const end = zoomAt(g, [144, 60], 1); assert.equal(end.z, g.z); assert.ok(Math.abs(end.c[0] - g.c[0]) < 1e-9);
});
