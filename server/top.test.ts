import assert from 'node:assert/strict';
import { test } from 'node:test';
import { type Entry, type Ride, board, says, stars, taken } from './top';

const MIN = 60_000;
/** Rides one after the other: minutes each took, euros, stars. gap: minutes between two. */
const day = (list: [mins: number, sum: number, stars?: number][], gap = 1.5): Ride[] => { let t = 1e6; return list.map(([mins, sum, s = 5]) => { const from = t + gap * MIN; t = from + mins * MIN; return { from, to: t, sum, stars: s, today: true }; }); };

test('what a good driver has taken counts to the cent, what nobody could have taken does not', () => {
  assert.equal(taken(day([[3, 7.35], [8, 29.7], [6, 18.2], [4, 9.1]])), 64.35);
  assert.equal(taken(day([[3, 7.35], [8, 29.7]]).map((r, i) => ({ ...r, today: !!i }))), 29.7); // the first one was before six
  assert.equal(taken(day([[4, 1500]])), 45);
  const hour = day(Array.from({ length: 60 }, () => [1, 400] as [number, number]), 0);
  assert.ok(taken(hour) <= 45 + 60 * 2.5, `${taken(hour)}`); // somebody who writes a ride a minute
  assert.equal(taken(day([[0.1, 20], [0.1, 20]])), 0); // and ten a minute
  assert.equal(taken(day([[3, 5], [3, -4]])), 5);
  assert.equal(taken([]), 0);
});
test('stars count from the fifth ride on, the last thirty of them, and a page may say a little more than the books but not a lot', () => {
  const four = day([[3, 5, 4], [3, 5, 4], [3, 5, 5], [3, 5, 3]]), five = [...four, ...day([[3, 5, 3.5]])], many = day([...Array(40)].map((_, i) => [3, 5, i < 10 ? 1 : 4.5] as [number, number, number]));
  assert.deepEqual([stars(four), stars(five), stars(many)], [null, 3.9, 4.5]);
  assert.deepEqual([stars(five, { n: 5, mean: 4 }), stars(five, { n: 5, mean: 5 }), stars(five, { n: 6, mean: 3.4 })], [4, 4.2, 3.4]); // thanked, made up, and one put out on the way
  assert.equal(stars(many, { n: 3, mean: 5 }), null); // they have begun again from the first day
  assert.deepEqual([says(30, 4.5), says(31, 4), says(2.5, 4), says(5, 9), says('5', 4), says(5, NaN)], [{ n: 30, mean: 4.5 }, null, null, null, null, null]);
});
test('ten are named, and whoever is below them hears where they are', () => {
  const all: Entry[] = Array.from({ length: 14 }, (_, i) => ({ licence: i + 1, value: 100 - i, rides: 5 })), of = board([...all].reverse());
  assert.deepEqual(of(1).list.map(([n]) => n), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  assert.deepEqual([of(1).me, of(12).me, of(77).me, of(1).of], [[1, 100], [12, 89], undefined, 14]);
  assert.deepEqual(board([{ licence: 3, value: 4.5, rides: 6 }, { licence: 9, value: 4.5, rides: 30 }])(3).list, [[9, 4.5], [3, 4.5]]); // the same, with more rides behind it
});
