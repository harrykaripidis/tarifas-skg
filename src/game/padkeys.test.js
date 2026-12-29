// Which button of a standard controller does what: defaults, swapping, saving and reading broken storage.
import assert from 'node:assert/strict';
import { test } from 'node:test';

const store = {};
const storage = { getItem: (k) => (k in store ? store[k] : null), setItem: (k, v) => (store[k] = String(v)), removeItem: (k) => delete store[k] };
Object.defineProperty(globalThis, 'localStorage', { configurable: true, writable: true, value: storage });
const P = await import('./padkeys.js');
const { ACTIONS, DEFAULTS, PAD_BUTTONS, STORE, actionOf, load, mappings, physicalOf, resetAll, set, subscribe } = P;
const fresh = () => {
  delete store[STORE];
  load();
};

test('every action starts on its own standard button, and no button is used twice', () => {
  fresh();
  assert.equal(ACTIONS.length, PAD_BUTTONS.length);
  assert.deepEqual(ACTIONS.map((a) => a.id).sort(), [...PAD_BUTTONS].sort());
  for (const a of ACTIONS) {
    assert.ok(a.name && DEFAULTS[a.id] === a.id);
    assert.equal(physicalOf(a.id), a.id);
    assert.equal(actionOf(a.id), a.id);
  }
  assert.equal(actionOf('lt'), null);
  assert.equal(physicalOf('nope'), null);
});

test('setting a button swaps the action that had it, and is kept in the browser', () => {
  fresh();
  assert.deepEqual(set('x', 'a'), { ok: true, swapped: 'a', old: 'x' });
  assert.deepEqual([physicalOf('x'), physicalOf('a'), actionOf('x'), actionOf('a')], ['a', 'x', 'a', 'x']);
  assert.deepEqual(JSON.parse(store[STORE]), { v: 1, set: { a: 'x', x: 'a' } });
  assert.deepEqual(set('x', 'a'), { ok: true, same: true });
  assert.equal(set('nope', 'a').ok, false);
  assert.equal(set('x', 'lt').ok, false);
  assert.equal(set('x', 'nope').ok, false);
  assert.deepEqual([physicalOf('x'), physicalOf('a')], ['a', 'x']);

  const saved = mappings();
  load();
  assert.deepEqual(mappings(), saved, 'what was kept is read back');
  resetAll();
  assert.deepEqual(mappings(), DEFAULTS);
  assert.equal(store[STORE], undefined);
});

test('broken or old storage is cleaned, a repeated button is resolved by a swap, and listeners hear changes', () => {
  fresh();
  let heard = 0;
  const off = subscribe(() => heard++);
  store[STORE] = JSON.stringify({ v: 1, set: { x: 'a', nope: 'b', map: 'bad', rock: 'b' } });
  load();
  assert.deepEqual([physicalOf('x'), physicalOf('a')], ['a', 'x']);
  assert.equal(heard, 1);
  set('x', 'b');
  assert.equal(heard, 2);
  set('x', 'b');
  assert.equal(heard, 2, 'the same button again changes nothing');
  resetAll();
  assert.equal(heard, 3);
  resetAll();
  assert.equal(heard, 3, 'nothing to reset, nothing said');
  off();
  for (const raw of ['{oops', JSON.stringify({ v: 2, set: { x: 'a' } }), JSON.stringify([]), 'null']) {
    store[STORE] = raw;
    load();
    assert.deepEqual(mappings(), DEFAULTS, raw);
  }
  store[STORE] = JSON.stringify({ v: 1, set: { a: 'b', b: 'a', x: 'x' } });
  load();
  assert.deepEqual([physicalOf('a'), physicalOf('b'), physicalOf('x')], ['b', 'a', 'x']);
  resetAll();
});
