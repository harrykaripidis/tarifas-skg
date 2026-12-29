import test from 'node:test';
import assert from 'node:assert/strict';

const store = {};
Object.defineProperty(globalThis, 'localStorage', { configurable: true, writable: true, value: { getItem: (k) => store[k] ?? null, setItem: (k, v) => (store[k] = String(v)), removeItem: (k) => delete store[k] } });
const H = await import('../game/hotkeys.js');
const { captureKey, captureMessage } = await import('./hotkeys.js');
const fresh = () => H.resetAll();

test('while the page waits for a key, Esc leaves it as it was and repeat does nothing', () => {
  fresh();
  const cancel = captureKey('horn', { code: 'Escape', key: 'Escape' });
  assert.deepEqual(cancel, { kind: 'cancel', action: 'horn' });
  assert.equal(captureMessage(cancel), '');
  assert.deepEqual(H.codes('horn'), ['KeyH']);
  const rep = captureKey('horn', { code: 'KeyI', key: 'i', repeat: true });
  assert.deepEqual([rep.kind, H.codes('horn')], ['ignore', ['KeyH']]);
});

test('Delete and Backspace take every key away from an action', () => {
  fresh();
  for (const [key, code] of [['Delete', 'Delete'], ['Backspace', 'Backspace']]) {
    fresh();
    const res = captureKey('talk', { key, code });
    assert.equal(res.kind, 'unbind');
    assert.deepEqual(H.codes('talk'), []);
    assert.equal(captureMessage(res), 'Το «Μιλάτε στον πελάτη» ξεκλειδώθηκε.');
  }
});

test('a key of the game, a browser combination, or something that is no key is refused, and the action keeps its own', () => {
  fresh();
  for (const e of [{ code: 'Tab', key: 'Tab' }, { code: 'Enter', key: 'Enter' }, { code: 'Slash', key: '/' }, { code: 'KeyI', key: 'i', ctrlKey: true }, { code: 'KeyJ', key: 'j', metaKey: true }]) {
    const res = captureKey('horn', e);
    assert.deepEqual([res.kind, res.why], ['reject', 'reserved'], e.code);
    assert.match(captureMessage(res), /είναι δεσμευμένο για το παιχνίδι/);
  }
  const bad = captureKey('horn', { code: 'KeyWW', key: '?' });
  assert.deepEqual([bad.kind, bad.why], ['reject', 'invalid']);
  assert.match(captureMessage(bad), /δεν μπορεί να χρησιμοποιηθεί/);
  assert.deepEqual(H.codes('horn'), ['KeyH']);
});

test('a new key is put on the action, and says so', () => {
  fresh();
  const res = captureKey('horn', { code: 'F6', key: 'F6' });
  assert.deepEqual([res.kind, res.swapped, res.old], ['set', null, 'KeyH']);
  assert.deepEqual(H.codes('horn'), ['F6']);
  assert.equal(captureMessage(res), 'Το «Κόρνα» είναι τώρα F6.');
  assert.equal(captureMessage(captureKey('horn', { code: 'F6', key: 'F6' })), '', 'the key it already has says nothing');
  fresh();
  assert.equal(captureMessage(captureKey('horn', { code: 'ShiftLeft', key: 'Shift' })), 'Το «Κόρνα» είναι τώρα Shift. Το H πήγε στο «Χειρόφρενο».');
});

test('a key that another action had swaps with it, and the page says where the old one went', () => {
  fresh();
  const res = captureKey('horn', { code: 'KeyC', key: 'c' });
  assert.deepEqual([res.kind, res.swapped, res.old], ['set', 'airTalk', 'KeyH']);
  assert.deepEqual([H.codes('horn'), H.codes('airTalk')], [['KeyC'], ['KeyH']]);
  assert.equal(captureMessage(res), 'Το «Κόρνα» είναι τώρα C. Το H πήγε στο «Ασύρματος: μιλάτε».');
  fresh();
  H.unbind('horn');
  const took = captureKey('horn', { code: 'Space', key: ' ' });
  assert.deepEqual([took.kind, took.swapped, took.old], ['set', 'talk', null]);
  assert.deepEqual([H.codes('talk'), H.codes('horn')], [[], ['Space']]);
  assert.equal(captureMessage(took), 'Το Space ήταν στο «Μιλάτε στον πελάτη» και τώρα είναι στο «Κόρνα».');
});
