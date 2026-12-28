// No cab drives up the streets of Athens that are stairs, and what stops it stands in nobody's way. Thessaloniki: src/cities/thessaloniki/stairs.test.js.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { check, entered } from '../../tools/bollards.mjs';
import { stairs, stops } from './stairs.js';

const { tried, up, met, road, steps } = await check(4), AGAIN = 'after a change of the streets or houses: node tools/bollards.mjs';

test('no cab gets onto stairs', () => {
  assert.ok(tried > 100);
  assert.deepEqual(up, [], AGAIN);
});
test('Πλουτάρχου above Ξενοκράτους looks like a street from below: without bollards a cab would get up there', () => {
  const s = stairs(21, 25).find(({ line }) => Math.hypot(line[0][0] - 865, line[0][1] + 395) < 1), all = [-1, 0, 1].flatMap((u) => [-1, 0, 1].flatMap((v) => stops(21 + u, 25 + v))), stop = all.flatMap((v, k) => (k % 3 ? [] : [[v, all[k + 1]]]));
  assert.ok(entered(s, []) > 10);
  assert.equal(entered(s, stop), 0);
});
test('nothing of it stands in a lane', () => assert.deepEqual(met, [], AGAIN));
test('and a shift that stopped on stairs goes on from a street', () => assert.deepEqual(road, []));
test('bollards stand on the flat before and behind the steps, never on them', () => assert.deepEqual(steps, [], AGAIN));
