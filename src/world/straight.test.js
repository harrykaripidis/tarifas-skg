// The lanes along the avenues, as the map has them. Has the map been made anew, or have its parked cars changed? Then run `node tools/widen.mjs` and `node tools/straight.mjs` again.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { Town, whole } from '../../tools/halfup.mjs';
import { jumps } from '../../tools/straight.mjs';
import { narrow } from '../../tools/widen.mjs';

const nav = whole(), town = new Town();
test('lanes go straight on: they do not jump aside from one block of an avenue to the next', () => {
  const { n, far } = jumps(nav);
  assert.ok(n > 15000 && far.length < n * 0.1, `at ${far.length} of ${n} places they do: run node tools/straight.mjs`);
});
test('no lane is squeezed where there is room beside the street, and none is outside of it', () => {
  assert.deepEqual(narrow(nav, town, 1).map((w) => w.e.i), [], 'run node tools/widen.mjs');
  for (const e of nav.edges) if (e.laid) for (const o of [...e.fwd, ...e.bwd]) assert.ok(o < e.hw - 0.9 && o > 0.9 - e.hw, `${nav.names[e.name]?.[0]}, street ${e.i}: a lane ${o.toFixed(2)} m from its middle, ${e.hw} m to the kerb`);
});
