// «17 ευρώ μου χρωστάς»: what a passenger knows about paying, and who gives in.
import assert from 'node:assert/strict';
import { test } from 'node:test';

globalThis.localStorage = { kept: {}, getItem(k) { return this.kept[k] ?? null; }, setItem(k, v) { this.kept[k] = String(v); } };
const { CHANCE, MONEY, REST, TOP, above, deals, owes, purse } = await import('./haggle.js');

/** Somebody in the back, and what the two have said. */
function cab(said = ['Δεκαοχτώ ευρώ μου χρωστάς.'], more = {}, done = 50) {
  const notes = [], ride = { p: {}, shown: 4.7, most: 9, talk: said.map((text, i) => ({ who: (said.length - i) % 2 ? 'd' : 'p', text })), ...more };
  return { ride, done, notes, refusal: {}, rare: { trades: () => true }, g: { record: { note: (...n) => notes.push(n) } } };
}
const luck = (t, v) => t.mock.method(Math, 'random', () => v);

test('words about paying are known, in both languages, and others are not', () => {
  for (const yes of ['17 ευρώ.', 'Δώσε μου δέκα.', 'Άντε, πλήρωσε!', 'Θέλω ένα δεκάρικο παραπάνω', 'Θα αφήσεις τιπ;', 'Τι γράφει το ταξίμετρο;', 'Δεν έχω ρέστα', 'Forty euros, my friend', 'You owe me', 'Give me ten']) assert.ok(MONEY.test(yes), yes);
  for (const no of ['Τα περιστέρια είναι κάμερες.', 'Πού πάμε;', 'Δεξιά ή αριστερά;', 'Τιποτένιος', 'Ένα αντίτιπο', 'The pigeons are watching']) assert.ok(!MONEY.test(no), no);
});
test('the passenger hears of the meter only while it is about paying', (t) => {
  luck(t, 0.99);
  assert.deepEqual(purse(cab()), { meter: 4.7, owes: 4.7 });
  assert.equal(purse(cab(['Τα περιστέρια είναι κάμερες.'])), undefined);
  assert.ok(purse(cab(['20 ευρώ.', 'Πολλά είναι.', 'Έλα τώρα.'])), 'a moment later it still is');
  assert.equal(purse(cab(['20 ευρώ.', 'α', 'β', 'γ', 'δ'])), undefined);
  assert.equal(purse(cab(['Ναι;', 'Πέντε ευρώ ο καφές!', 'Τι να πω.'])), undefined, 'not when only the passenger spoke of money');
  assert.ok(purse(cab(['Ναι;', 'Τι σας χρωστάω;', 'Δεκαεφτά.'])));
});
test('nobody owes less than the least, nor for a tour of the city', () => {
  assert.deepEqual([owes({ shown: 2.3, most: 2.3 }), owes({ shown: 12, most: 7.5 }), owes({})], [4, 7.5, 4]);
});
test('one in ten gives in, and that is drawn once a ride', (t) => {
  const random = luck(t, CHANCE - 0.01), f = cab();
  assert.equal(purse(f).gives, TOP);
  random.mock.mockImplementation(() => 0.99);
  assert.equal(purse(f).gives, TOP);
  const no = cab();
  assert.equal(purse(no).gives, undefined);
  random.mock.mockImplementation(() => 0);
  assert.equal(purse(no).gives, undefined, 'to ask again changes nothing');
  for (const more of [{ p: { guest: 'x' } }, { host: true }, { repair: { part: 'gps' } }, { shown: TOP, most: TOP }]) {
    const f = cab(undefined, more);
    f.rare.trades = () => false;
    assert.equal(purse(f).gives, undefined);
  }
  assert.equal(purse(Object.assign(cab(), { refusal: { on: true } })).gives, undefined, 'while the driver can still refuse, more money is another matter');
  assert.equal(purse(cab(undefined, { p: { guest: 'x' } })), undefined, 'who may pay with something else');
});
test('what was agreed is paid, once, never above the most, and then nobody gives in for a while', (t) => {
  luck(t, 0);
  localStorage.kept = {};
  const f = cab();
  assert.equal(deals(f, 17), false, 'nobody has given in');
  purse(f);
  assert.deepEqual([deals(f, 4), deals(f, TOP + 1), deals(f, NaN), deals(f, 17), deals(f, 40)], [false, false, false, true, false]);
  assert.deepEqual([f.ride.deal, f.notes, purse(f)], [17, [['haggle', { sum: 17, meter: 4.7 }]], { meter: 4.7, owes: 4.7, deal: 17 }]);
  assert.equal(purse(cab(undefined, {}, 50 + REST - 1)).gives, undefined);
  assert.equal(purse(cab(undefined, {}, 50 + REST)).gives, TOP);
  assert.equal(purse(cab(undefined, {}, 3)).gives, TOP, 'a new game');
});
test('on the receipt it comes to what was agreed, with what was promised before in it', () => {
  assert.deepEqual([above({}, 5), above({ extra: 3 }, 5), above({ deal: 17 }, 4.7), above({ deal: 17, extra: 3 }, 4.7), above({ deal: 17 }, 18), above({ deal: 6, extra: 3 }, 5)], [0, 3, 12.3, 12.3, 0, 3]);
});
