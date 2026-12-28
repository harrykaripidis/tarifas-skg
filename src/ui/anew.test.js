// Before somebody begins from nothing the menu names what goes.
import assert from 'node:assert/strict';
import { test } from 'node:test';

globalThis.localStorage ??= { getItem: () => null, setItem() {} };
const { anew } = await import('./anew.js'), { Bought } = await import('../game/bought.js');

test('the money, the stars and what was bought are named', () => {
  assert.equal(anew({ secs: 601, money: 164.2, stars: [4, 5] }, 2, ['gps', 'brakes']), 'Ξεκινάτε από το μηδέν και στις δύο πόλεις: θα σβηστούν τα 164,20 €, τα αστέρια σας και ό,τι έχετε αγοράσει (GPS, φρένα).');
  assert.equal(anew({ secs: 601, money: 4, stars: [] }, 1, []), 'Ξεκινάτε από το μηδέν: θα σβηστούν τα 4,00 €.');
  assert.match(anew({ secs: 601, money: 0, stars: [] }, 1, ['dog']), /θα σβηστεί ό,τι έχετε αγοράσει \(σκυλάκι\)\.$/);
  assert.match(anew({ secs: 601, money: 0, stars: [] }, 3, ['gps', 'tyres', 'brakes', 'dog']), /σε όλες τις πόλεις.*\(GPS, λάστιχα, φρένα…\)\.$/);
});
test('somebody with nothing loses only their place', () => {
  assert.match(anew({ secs: 601, money: 0, stars: [] }, 2, []), /^Ξεκινάτε από την αρχή\. Η παλιά βάρδια σβήνεται/);
});
test('what is eaten or smoked is no loss, and the dearest comes first', () => {
  const b = new Bought();
  b.has = new Set(['dog', 'coffee', 'nuts', 'gps', 'cigar', 'souvlaki', 'brakes']);
  assert.deepEqual(b.lasting, ['gps', 'brakes', 'dog']);
});
test('ten minutes of driving are not worth a warning', () => {
  assert.equal(anew({ secs: 600, money: 12, stars: [5] }, 2, ['dog']), null);
  assert.equal(anew({ money: 12, stars: [5] }, 2, []), null);
});
