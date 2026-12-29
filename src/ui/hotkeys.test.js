import test from 'node:test';
import assert from 'node:assert/strict';

const store = {};
Object.defineProperty(globalThis, 'localStorage', { configurable: true, writable: true, value: { getItem: (k) => store[k] ?? null, setItem: (k, v) => (store[k] = String(v)), removeItem: (k) => delete store[k] } });
const H = await import('../game/hotkeys.js');
const { captureKey, captureMessage, keysView } = await import('./hotkeys.js');
const fresh = () => H.resetAll();

test('while the page waits for a key, Esc leaves it as it was and repeat does nothing', () => {
  fresh();
  const cancel = captureKey('horn', { code: 'Escape', key: 'Escape' });
  assert.deepEqual(cancel, { kind: 'cancel', action: 'horn' });
  assert.equal(captureMessage(cancel), '');
  assert.deepEqual(H.codes('horn'), ['KeyH']);
  const rep = captureKey('horn', { code: 'Digit9', key: '9', repeat: true });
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
  for (const e of [{ code: 'Tab', key: 'Tab' }, { code: 'Enter', key: 'Enter' }, { code: 'Slash', key: '/' }, { code: 'F1', key: 'F1' }, { code: 'F6', key: 'F6' }, { code: 'F12', key: 'F12' }, { code: 'Digit9', key: '9', ctrlKey: true }, { code: 'KeyJ', key: 'j', metaKey: true }, { code: 'KeyK', key: 'k', altKey: true }]) {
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
  const res = captureKey('horn', { code: 'Digit9', key: '9' });
  assert.deepEqual([res.kind, res.swapped, res.old], ['set', null, 'KeyH']);
  assert.deepEqual(H.codes('horn'), ['Digit9']);
  assert.equal(captureMessage(res), 'Το «Κόρνα» είναι τώρα 9.');
  assert.equal(captureMessage(captureKey('horn', { code: 'Digit9', key: '9' })), '', 'the key it already has says nothing');
  fresh();
  assert.equal(captureMessage(captureKey('horn', { code: 'ShiftLeft', key: 'Shift' })), 'Το «Κόρνα» είναι τώρα Shift. Το H πήγε στο «Χειρόφρενο».');
});

test('choosing a key for a row replaces all of its keys, dropping old alternates', () => {
  fresh();
  const gas = captureKey('gas', { code: 'Digit9', key: '9' });
  assert.deepEqual([gas.kind, gas.swapped, gas.old], ['set', null, 'KeyW']);
  assert.deepEqual(H.codes('gas'), ['Digit9']);
  assert.equal(H.actionOf('ArrowUp'), null, 'the alternate no longer drives');
  assert.equal(captureMessage(gas), 'Το «Γκάζι» είναι τώρα 9.');
  fresh();
  const shift = captureKey('handbrake', { code: 'ShiftLeft', key: 'Shift' });
  assert.equal(shift.kind, 'set');
  assert.deepEqual(H.codes('handbrake'), ['ShiftLeft']);
  assert.equal(H.actionOf('ShiftRight'), null, 'the other shift no longer brakes');
  fresh();
  const conflict = captureKey('gas', { code: 'KeyC', key: 'c' });
  assert.deepEqual([conflict.kind, conflict.swapped, conflict.old], ['set', 'airTalk', 'KeyW']);
  assert.deepEqual(H.codes('gas'), ['KeyC']);
  assert.deepEqual(H.codes('airTalk'), ['KeyW']);
  assert.equal(H.actionOf('ArrowUp'), null);
  assert.equal(captureMessage(conflict), 'Το «Γκάζι» είναι τώρα C. Το W πήγε στο «Ασύρματος: μιλάτε».');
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

test('the keys view has a row for every action, waits for a key, resets, and stops listening when it goes', () => {
  fresh();
  const savedWindow = globalThis.window, savedDocument = globalThis.document;
  const heard = [];
  const node = (tag) => {
    const n = {
      tag, className: '', innerHTML: '', type: '', textContent: '', children: [], attrs: {}, onclick: null,
      dataset: {}, blur() {}, setAttribute(k, v) { n.attrs[k] = v; }, append(...xs) { n.children.push(...xs); },
      querySelector(sel) { return sel === '.keyset' ? (n.keyset ??= node('span')) : null; },
    };
    return n;
  };
  const says = node('p'), list = node('div'), home = node('button'), page = node('div');
  Object.assign(page, {
    classList: { add: (c) => (page.className = `${page.className} ${c}`.trim()) },
    isConnected: true,
    querySelector: (sel) => ({ '.says': says, '.keyrows': list, '.home': home })[sel] ?? null,
  });
  globalThis.window = { addEventListener: (t, fn, capture) => heard.push([t, fn, capture]), removeEventListener: (t, fn) => heard.splice(heard.findIndex((x) => x[1] === fn), 1) };
  globalThis.document = { createElement: node };
  try {
    const stop = keysView(page);
    assert.match(page.className, /hotkeys/);
    assert.equal(list.children.length, H.GROUPS.length + H.ACTIONS.length);
    assert.equal(heard.length, 1);
    assert.equal(heard[0][2], true);
    const horn = list.children.find((b) => b.innerHTML.includes('Κόρνα'));
    horn.onclick();
    assert.equal(H.capturing, true);
    assert.equal(horn.attrs['aria-pressed'], true);
    assert.match(says.textContent, /Πατήστε το πλήκτρο/);
    let stopped = false;
    heard[0][1]({ code: 'Digit9', key: '9', preventDefault() {}, stopImmediatePropagation() { stopped = true; } });
    assert.equal(stopped, true);
    assert.deepEqual(H.codes('horn'), ['Digit9']);
    assert.equal(says.textContent, 'Το «Κόρνα» είναι τώρα 9.');
    assert.equal(H.capturing, false);
    // Esc cancels while waiting, Delete unbinds, and the reset button restores every action.
    horn.onclick();
    heard[0][1]({ code: 'Escape', key: 'Escape', preventDefault() {}, stopImmediatePropagation() {} });
    assert.deepEqual([H.capturing, H.codes('horn'), says.textContent], [false, ['Digit9'], '']);
    horn.onclick();
    heard[0][1]({ code: 'Delete', key: 'Delete', preventDefault() {}, stopImmediatePropagation() {} });
    assert.deepEqual(H.codes('horn'), []);
    assert.equal(says.textContent, 'Το «Κόρνα» ξεκλειδώθηκε.');
    home.onclick();
    assert.deepEqual(H.codes('horn'), ['KeyH']);
    assert.equal(says.textContent, 'Όλα είναι όπως στην αρχή.');
    horn.onclick();
    stop();
    assert.deepEqual([H.capturing, heard.length], [false, 0]);
  } finally {
    if (savedWindow === undefined) delete globalThis.window; else globalThis.window = savedWindow;
    if (savedDocument === undefined) delete globalThis.document; else globalThis.document = savedDocument;
    fresh();
  }
});
