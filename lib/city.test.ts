import assert from 'node:assert/strict';
import { test } from 'node:test';
import { type Driver, count, room } from './city';

const driver = (o: Partial<Driver>): Driver => ({ id: 'a', licence: 1, since: 0, at: null, h: 0, v: 0, ride: false, trip: null, idle: false, away: false, paid: false, radio: false, quiet: 0, ...o });
test('who has left the game open holds a licence, but does not count as driving', () => {
  const n = count({ licences: 35, offered: 1, waiting: 0, drivers: [driver({ at: [10, 20] }), driver({ at: [5, 5], idle: true }), driver({ at: [7, 7], away: true, paid: true }), driver({}), driver({ idle: true })] });
  assert.deepEqual(n, { free: 4, paid: 1, licences: 35, waiting: 0, offered: 1, left: 3, cabs: [[10, 20]], parked: [[5, 5], [7, 7]] });
  assert.equal(room(n), 29);
});
test('there is room for one more without a pass as long as fewer drive than there are licences, those with a pass included, and whoever waits comes first', () => {
  const left = (free: number, paid: number, waiting = 0, offered = 0) => room({ licences: 65, free, paid, waiting, offered });
  assert.deepEqual([left(49, 8), left(49, 8, 3), left(49, 8, 0, 8), left(50, 15), left(55, 20)], [8, 5, 0, 0, 0]);
});
