// Which shops have bougatsa, and where their doors are.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { bakes, pies } from './pies.js';
import { ROOM, roomOf } from './rooms.js';
import thessaloniki from '../cities/thessaloniki/ground.js';

/** A shop on a wall that runs along x and looks to +z. */
const shop = (word, more = {}) => ({ room: ROOM.bakery, word, u0: 0, u1: 5, n: [0, 1], dice: () => 0.2, at: (u, out) => [100 + u, 50 + out], ...more });

test('every shop whose sign says so has some, also one from the map, and its door is at one end of its front', () => {
  assert.deepEqual(pies([shop('ΜΠΟΥΓΑΤΣΑ')]), [[100.6, 50, 0, 1]]);
  assert.deepEqual(pies([shop('ΜΠΟΥΓΑΤΣΑΤΖΙΔΙΚΟ', { dice: () => 0.9 })]), [[104.4, 50, 0, 1]]);
  for (const name of ['Μπουγάτσα Γιάννης', 'Bougatsa Bantis', 'Μπουγατσάδικο']) assert.equal(bakes(shop('', { name })), true, name);
  for (const word of ['ΜΠΟΥΓΑΤΣΑ', 'BOUGATSA']) assert.equal(roomOf(word), ROOM.bakery, 'and one sees its counter');
});
test('so has one whose board on the pavement says it, and one that is open to the street where its room says so', () => {
  assert.deepEqual([shop('ΚΑΦΕ', { dishes: ['ΜΠΟΥΓΑΤΣΑ', 'κρέμα', 'τυρί'] }), shop('ΚΑΦΕ', { dishes: ['ΚΑΦΕΣ', 'φραπέ'] })].map(bakes), [true, false]);
  const seen = (room) => shop('', { inside: true, room });
  assert.deepEqual(pies([seen({ bougatsa: 3 }), seen({})]), [[103, 50, 0, 1]]);
});
test('no other bakery, and nobody behind an empty window', () => {
  for (const word of ['ΦΟΥΡΝΟΣ', 'ΖΑΧΑΡΟΠΛΑΣΤΕΙΟ', 'ΤΥΡΟΠΙΤΕΣ', 'ΜΠΟΥΤΙΚ']) assert.equal(bakes(shop(word)), false, word);
  assert.equal(bakes({ W: {}, k: 1, let: true }), false);
});
test('in Thessaloniki shops that are not on the map sell it too', () => {
  const [words, , cols, on] = thessaloniki.trades[0];
  assert.ok(words.split('|').every((word) => bakes(shop(word))) && cols && on.includes('w'));
});
