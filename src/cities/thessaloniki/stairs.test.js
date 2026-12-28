// As src/world/bollards.test.js, for the stairs of Thessaloniki.
import assert from 'node:assert/strict';
import { test } from 'node:test';

process.env.CITY_ID = 'thessaloniki'; // before anything asks which city it is: every test file is a process of its own
const { tried, up, met, road, steps } = await (await import('../../../tools/bollards.mjs')).check(), AGAIN = 'after a change of the streets or houses: CITY_ID=thessaloniki node tools/bollards.mjs';

test('no cab gets onto stairs', () => {
  assert.ok(tried > 50);
  assert.deepEqual(up, [], AGAIN);
});
test('nothing that stops it stands in a lane', () => assert.deepEqual(met, [], AGAIN));
test('and a shift that stopped on stairs goes on from a street', () => assert.deepEqual(road, []));
test('bollards stand on the flat before and behind the steps, never on them', () => assert.deepEqual(steps, [], AGAIN));
