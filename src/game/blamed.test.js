// What it costs to run into another player: stars for whoever is to blame, and with a passenger tip as well.
import assert from 'node:assert/strict';
import { test } from 'node:test';

globalThis.location = new URL('http://localhost/?q=light');
globalThis.matchMedia = () => ({ matches: false, addEventListener() {} });
globalThis.localStorage = { getItem: () => null, setItem() {} };
const { Fares } = await import('./fares.js');

function driver(more) {
  const toasts = [], notes = [], f = Object.assign(Object.create(Fares.prototype), { t: 100, stars: Array(30).fill(5), save() {}, g: { hud: { toast: (s) => toasts.push(s), stats() {} }, record: { note: (...n) => notes.push(n) } } }, more);
  return { f, toasts, notes };
}
const crash = (force, share = 1, why = 'behind', licence = 7) => ({ licence, force, share, why }), lost = (f) => +(5 - f.rating).toFixed(3);

test('whoever is to blame loses stars by how hard it was, with nobody in the back as well', () => {
  assert.deepEqual([1.5, 2, 5, 10, 25].map((v) => { const { f } = driver(); f.blamed(crash(v)); return lost(f); }), [0, 0.025, 0.075, 0.15, 0.2]);
  const { f, toasts } = driver();
  f.blamed(crash(10));
  assert.deepEqual([toasts, f.fault], [['Φταίτε εσείς: πέσατε πάνω του από πίσω. Χάνετε 0,15 αστέρια.'], undefined]);
});
test('with a passenger it is also a crash of that ride, and of no other', () => {
  const ride = {}, { f } = driver({ ride });
  f.blamed(crash(10));
  assert.deepEqual([f.fault.of === ride, f.fault.own], [true, 10]);
});
test('the other one loses nothing, and nobody does when nobody can tell', () => {
  for (const [share, why, says] of [[0, 'cut', 'Φταίει το ταξί 7: σας έκλεισε τον δρόμο. Δεν χάνετε τίποτα.'], [0.5, 'both', 'Δεν φαίνεται ποιος φταίει. Δεν χάνει κανείς τίποτα.']]) {
    const { f, toasts } = driver({ ride: {} });
    f.blamed(crash(20, share, why));
    assert.deepEqual([lost(f), f.fault, toasts], [0, undefined, [says]]);
  }
});
test('one crash is paid for once, by the hardest of its blows, and the next one again', () => {
  const { f, toasts } = driver();
  f.blamed(crash(5)), (f.t += 1), f.blamed(crash(5)), (f.t += 1), f.blamed(crash(10));
  assert.deepEqual([lost(f), toasts.length], [0.15, 2]);
  (f.t += 4), f.blamed(crash(10)), f.blamed(crash(10, 1, 'behind', 8));
  assert.equal(lost(f), 0.45);
});
test('whoever rams others all the time ends at one star, and no lower', () => {
  const { f } = driver();
  for (let k = 0; k < 10; k++, f.t += 10) f.blamed(crash(15));
  assert.equal(lost(f), 2);
  for (let k = 0; k < 20; k++, f.t += 10) f.blamed(crash(15));
  assert.equal(f.rating, 1);
});
