// The garages in the streets: when one is asked in, and what the key does far from all of them.
import assert from 'node:assert/strict';
import test from 'node:test';
import { Garages } from './garages.js';
import { plan } from './stations.js';

const ROW = [100, 50, 0, 10, 4, 1];
function game({ ride = null, gps = false } = {}) {
  const is = { asks: [], toasts: [], went: 0, led: [] }, spot = plan(ROW).at(0, -2);
  const answers = { now: null, ask: (q) => ((answers.now = q), is.asks.push(q), q), drop: (q) => answers.now === q && (answers.now = null) };
  const g = { car: { x: spot[0], z: spot[1], v: 0 }, fares: { ride, state: 'free', answers }, hud: { full: false, toast: (t) => is.toasts.push(t) }, nav: { called: () => 'Πειραιώς' }, map: { guide: gps && { free: true, set: async (...at) => is.led.push(at) } }, record: { note() {} } };
  return Object.assign(is, { g, all: new Garages(g, [ROW], () => is.went++) });
}

test('whoever stops before a garage is asked in, once until they have driven off', () => {
  const { all, asks, g } = game();
  all.update(1, true);
  assert.equal(asks.length, 0, 'it may be a red light');
  all.update(1, true), g.fares.answers.now.give(1), (g.fares.answers.now = null);
  for (let i = 0; i < 9; i++) all.update(1, true);
  assert.equal(asks.length, 1);
  g.car.x += 200, all.update(1, true), (g.car.x -= 200), all.update(1, true), all.update(1, true);
  assert.equal(asks.length, 2);
});
test('a yes opens it, and whoever drives on is no longer asked', () => {
  const is = game();
  is.all.update(2, true), is.asks[0].give(0);
  assert.equal(is.went, 1);
  const on = game();
  on.all.update(2, true), (on.g.car.v = 5), on.all.update(0.1, true);
  assert.equal(on.g.fares.answers.now, null);
});
test('nobody is asked with a passenger in the back', () => {
  const { all, asks } = game({ ride: {} });
  all.update(5, true);
  assert.equal(asks.length, 0);
});
test('from elsewhere it does not open: it says where one is, and a GPS leads there', () => {
  const is = game({ gps: true });
  assert.equal(is.all.opens(), true);
  is.g.car.x += 1000;
  assert.equal(is.all.opens(), false);
  assert.match(is.toasts[0], /Πειραιώς, 1,2 χλμ/);
  assert.deepEqual(is.led, [[100, 50]]);
});
test('a city without any has it in the menu', () => assert.equal(new Garages({ car: { x: 0, z: 0 } }, [], () => {}).opens(), true));
