// What is written down of those who queue at a taxi rank: /admin counts it.
import assert from 'node:assert/strict';
import { test } from 'node:test';
Object.assign(globalThis, { localStorage: { getItem: () => null, setItem() {} }, matchMedia: () => ({ matches: false, addEventListener() {} }), location: new URL('http://localhost/?q=light') });
const { Piatsa } = await import('./piatsa.js'), { STANDS } = await import('../game/stands.js');

const ME = 7, { key } = STANDS[0];
/** Our cab at the first rank. say: what the city says of it at so many seconds, [cabs in line, who waits, who walks to which cab]. */
function queue() {
  const notes = [], clock = { frame: 0 }, none = () => {};
  const g = { car: { x: 0, z: 0 }, others: { mine: ME, all: new Map() }, fares: { state: 'free', p: null, g: { licence: { line: { on: true } } } }, clock, record: { note: (...n) => notes.push(n) } };
  const q = Object.assign(new Piatsa({ g, frame: 1 }), { one: (n, seed, stand) => ({ n, stand }), come: none, show: none, over: none });
  q.up.set(key, {});
  return { q, notes, say: (secs, ...at) => ((clock.frame = secs * 1000), q.hear({ at: at.length ? [[key, ...at]] : [] }), q.update(0.1, true)) };
}

test('whoever gets into the queue is written down once, with who stood there already', () => {
  const { notes, say } = queue();
  say(1, [3, ME], [[1, 5, 0], [2, 6, 9000]], []), say(2, [3, ME], [[1, 5, 0], [2, 6, 9000]], []), say(3, [ME], [[2, 6, 9000]], []);
  assert.deepEqual(notes, [['stand', { at: key, place: 2, there: 1 }]]);
});
test('and whoever drives off without anybody, after how long', () => {
  const { notes, say } = queue();
  say(1, [ME], [], []), say(31, [ME], [], []), say(41);
  assert.deepEqual(notes[1], ['rank', { at: key, secs: 40, place: 1 }]);
});
test('whoever gets a passenger has not left, and waited since they came', () => {
  const { q, notes, say } = queue();
  say(1, [ME], [], []), say(21, [], [], [[ME, 4, 5]]), say(25, [], [], [[ME, 4, 5]]), say(26);
  assert.deepEqual([notes.length, q.since], [1, 1000]);
});
test('also when somebody who stood there comes over at once', () => {
  const { q, notes, say } = queue();
  say(5, [], [], [[ME, 4, 5]]), say(9);
  assert.deepEqual([notes, q.since], [[['stand', { at: key, place: 1, there: 1 }]], 5000]);
});
test('the sign says that one waits, and the number in the queue', () => {
  const { q, say } = queue();
  say(1, [3, 4, ME], [], []);
  assert.deepEqual(q.line, ['Περιμένετε στην πιάτσα.\nΕίστε νούμερο 3', 3]);
  say(9, [ME], [], []);
  assert.deepEqual(q.line, ['Περιμένετε στην πιάτσα.\nΟ επόμενος πελάτης είναι δικός σας', 1]);
  q.next = { on: true };
  assert.deepEqual(q.line, ['Είστε νούμερο 1.\nΈρχεται ο πελάτης σας', 1]);
  say(20);
  assert.equal(q.line, null);
});
test('who comes by sees whether anybody is left there without a cab', () => {
  const { q, say } = queue(), { x, z } = STANDS[0], left = (state, ...at) => ((q.g.fares.state = state), say(5, ...at), q.left?.n ?? 0), [one, two, late] = [[1, 5, 0], [2, 6, 0], [3, 7, 9000]];
  Object.assign(q.g.car, { x: x + 20, z });
  assert.deepEqual([left('ride', [], [one, late], []), left('ride', [3], [one], []), left('ride', [], [], [[3, 1, 5]])], [1, 0, 0], 'a cab is there for them, or they are still on the way');
  assert.deepEqual([left('free', [], [one], []), left('free', [], [one, two], []), left('free', [ME], [one, two], [])], [0, 1, 1], 'the first one is for us');
  q.g.car.x += 40, assert.equal(left('ride', [], [one, two], []), 0);
});
test('an empty cab near a rank is told where to stand, one that drives by is not', () => {
  const { q } = queue(), { car } = q.g, p = STANDS[0].places[0], where = () => 'πίσω σας', at = (u, v, h, speed = 0) => (Object.assign(car, { x: p.x + Math.cos(p.h) * u - Math.sin(p.h) * v, z: p.z + Math.sin(p.h) * u + Math.cos(p.h) * v, h: p.h + h, v: speed }), q.tip(where));
  assert.equal(at(40, 0, 0), 'Η πιάτσα είναι πίσω σας, 40 μέτρα. Σταματήστε στις κίτρινες θέσεις');
  assert.equal(at(40, 0, 0, 8), 'Η πιάτσα είναι πίσω σας, 40 μέτρα. Σταματήστε στις κίτρινες θέσεις', 'it does not flicker');
  assert.equal(at(40, 0, 0, 12), '');
  assert.equal(at(40, 0, 0, 8), '');
  assert.equal(at(0, -9, 0), 'Για την ουρά, σταματήστε στις κίτρινες θέσεις');
  assert.equal(at(0, 0, Math.PI), 'Για την ουρά, γυρίστε το ταξί προς τη φορά του δρόμου');
  assert.ok(q.here, 'a full one is told that it is full, whichever way it looks');
  assert.equal(at(0, 0, 0), '');
  assert.equal(at(120, 0, 0), '');
});
