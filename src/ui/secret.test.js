import assert from 'node:assert/strict';
import { test } from 'node:test';

const part = () => ({ textContent: '' });
/** As much of an element as it needs: what is written into it, and its parts. */
globalThis.document = { createElement: () => {
  const strong = part(), buttons = [part(), part()];
  return { innerHTML: '', querySelector: () => strong, querySelectorAll: () => buttons, strong, buttons };
} };
const copies = [];
let may = true;
Object.defineProperty(globalThis, 'navigator', { configurable: true, value: { clipboard: { writeText: async (t) => (may ? void copies.push(t) : Promise.reject(new Error('no'))) } } });
const { covered, secret } = await import('./secret.js');

test('a code is nowhere in the page before somebody presses, and is covered again at the next press', () => {
  const said = [], e = secret('AEHK-3479', 'Πάσο', (on) => said.push(on)), [eye] = e.buttons;
  assert.equal(covered('AEHK-3479'), '••••-••••');
  assert.deepEqual([e.strong.textContent, /AEHK|3479/.test(e.innerHTML)], ['••••-••••', false]);
  eye.onclick();
  assert.deepEqual([e.strong.textContent, eye.textContent], ['AEHK-3479', 'Απόκρυψη']);
  eye.onclick();
  assert.deepEqual([e.strong.textContent, eye.textContent, said], ['••••-••••', 'Εμφάνιση', [true, false]]);
});
test('it is copied without being shown, also when the browser says no', async (t) => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const e = secret('AEHK-3479'), [, copy] = e.buttons;
  await copy.onclick();
  assert.deepEqual([copies, copy.textContent, e.strong.textContent], [['AEHK-3479'], 'Αντιγράφηκε', '••••-••••']);
  may = false;
  await copy.onclick();
  assert.deepEqual([copy.textContent, e.strong.textContent], ['Δεν έγινε', '••••-••••']);
  t.mock.timers.tick(3000);
  assert.equal(copy.textContent, 'Αντιγραφή');
});
