// The help with the way: five times a day, and as often as they like for whoever has a GPS.
import assert from 'node:assert/strict';
import { test } from 'node:test';

const kept = new Map();
globalThis.location = new URL('http://localhost/?q=light');
globalThis.matchMedia = () => ({ matches: false, addEventListener() {} });
globalThis.localStorage = { getItem: (k) => kept.get(k) ?? null, setItem: (k, v) => void kept.set(k, String(v)), removeItem: (k) => void kept.delete(k) };
const { MOST, help, helps } = await import('./helps.js'), { bought } = await import('./bought.js'), { Fares } = await import('./fares.js');

const NOON = Date.parse('2026-12-29T12:00:00+02:00'), HOUR = 3600e3;
test('five a day, and new ones at midnight in Athens', () => {
  assert.deepEqual(Array.from({ length: 6 }, () => help(NOON)), [true, true, true, true, true, false]);
  assert.deepEqual([helps(NOON), helps(NOON + 11.9 * HOUR), helps(NOON + 12.1 * HOUR)], [0, 0, MOST]);
});
test('whoever has a GPS may ask as often as they like, also while it is off', () => {
  bought.add('gps'), (bought.off = true);
  assert.deepEqual([helps(NOON), help(NOON)], [Infinity, true]);
  bought.clear(), assert.equal(helps(NOON), 0);
});
test('something odd in the browser takes nothing away', () => {
  for (const v of ['no', 'null', '{"day":"2026-12-29","n":"x"}', '{"day":"2026-12-29","n":-3}']) kept.set('tarifas-helps', v), assert.equal(helps(NOON), MOST, v);
});

/** Presses the button on a ride. */
function press(ride, given) {
  const said = [], jobs = [], f = Object.assign(Object.create(Fares.prototype), {
    state: 'ride', refusal: {}, ride: { dest: {}, t: 0, left: 0, ...ride }, g: { record: { note() {} }, hud: { job: (...a) => jobs.push(a), toast: (t) => said.push(t) } },
  });
  f.guided(), f.arrow(given);
  return { on: !!f.ride.arrow, left: jobs[0][4], said };
}
test('on a ride: the button says how many are left, after the fifth there is none, and the first ride is free', () => {
  kept.clear();
  assert.deepEqual(Array.from({ length: 5 }, () => { const { on, left } = press(); return [on, left]; }), [[true, 5], [true, 4], [true, 3], [true, 2], [true, 1]]);
  const no = press();
  assert.deepEqual([no.on, no.left, no.said.length], [false, 0, 1]);
  assert.match(no.said[0], /και με πάσο.*GPS.*λεφτά του παιχνιδιού/, 'on 30 Dec 2026 somebody who had paid took it for a fault');
  assert.deepEqual([press({ first: true }).on, press({}, true).on], [true, true]);
});
