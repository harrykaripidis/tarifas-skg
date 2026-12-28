// The same as src/world/straight.test.js, for the map of this city.
import assert from 'node:assert/strict';
import { test } from 'node:test';

process.env.CITY_ID = 'thessaloniki'; // before anything asks which city it is
const { Town, whole } = await import('../../../tools/halfup.mjs'), { jumps } = await import('../../../tools/straight.mjs'), { narrow } = await import('../../../tools/widen.mjs');

const nav = whole(), town = new Town();
test('lanes go straight on: they do not jump aside from one block of an avenue to the next', () => {
  const { n, far } = jumps(nav);
  assert.ok(n > 5000 && far.length < n * 0.08, `at ${far.length} of ${n} places they do: run node tools/straight.mjs`);
});
test('no lane is squeezed where there is room beside the street, and none is outside of it', () => {
  assert.deepEqual(narrow(nav, town, 1).map((w) => w.e.i), [], 'run node tools/widen.mjs');
  for (const e of nav.edges) if (e.laid) for (const o of [...e.fwd, ...e.bwd]) assert.ok(o < e.hw - 0.9 && o > 0.9 - e.hw, `${nav.names[e.name]?.[0]}, street ${e.i}: a lane ${o.toFixed(2)} m from its middle, ${e.hw} m to the kerb`);
});
