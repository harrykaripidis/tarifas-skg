import test from 'node:test';
import assert from 'node:assert/strict';

const store = {};
const storage = { getItem: (k) => (k in store ? store[k] : null), setItem: (k, v) => (store[k] = String(v)), removeItem: (k) => delete store[k] };
Object.defineProperty(globalThis, 'localStorage', { configurable: true, writable: true, value: storage });
const H = await import('./hotkeys.js');
const { ACTIONS, DEFAULTS, GROUPS, STORE, actionOf, bind, codes, isDrive, keyName, label, load, reset, resetAll, reserved, set, setCapturing, subscribe, unbind, valid } = H;
const fresh = () => {
  delete store[STORE];
  load();
  setCapturing(false);
};

test('every action has a name and a group, and the keys it comes with are valid and each one is only of one action', () => {
  assert.deepEqual(GROUPS, ['Οδήγηση', 'Ματιές', 'Ραδιόφωνο', 'Ταξί', 'Άλλα']);
  for (const a of ACTIONS) {
    assert.ok(a.id && a.name && GROUPS.includes(a.group), a.id);
    assert.deepEqual(a.keys, DEFAULTS[a.id]);
    assert.ok(a.keys.every(valid), a.id);
  }
  const every = ACTIONS.flatMap((a) => a.keys);
  assert.deepEqual(every.filter((k, i) => every.indexOf(k) !== i), [], 'no key does two things as it comes');
  const ids = ACTIONS.map((a) => a.id);
  assert.deepEqual(new Set(ids).size, ids.length);
  for (const id of ['gas', 'brake', 'left', 'right', 'handbrake', 'horn', 'lookLeft', 'lookRight', 'lookBack', 'indicatorLeft', 'indicatorRight', 'map', 'arrow', 'repeat', 'answer1', 'answer2', 'radioNext', 'radioOff', 'gps', 'window', 'smoke', 'coffee', 'moutza', 'kick', 'gearDown', 'gearUp', 'send', 'visit', 'voices', 'airTalk', 'airToggle', 'fullscreen', 'talk', 'phone', 'way', 'lights', 'gears', 'clutch', 'radioToggle', 'autoSmoke']) assert.ok(DEFAULTS[id], id);
  assert.deepEqual([DEFAULTS.gas, DEFAULTS.handbrake, DEFAULTS.airTalk, DEFAULTS.airToggle, DEFAULTS.answer1, DEFAULTS.radioOff, DEFAULTS.way], [['KeyW', 'ArrowUp'], ['ShiftLeft', 'ShiftRight'], ['KeyC'], ['KeyL'], ['Digit1', 'Numpad1'], ['Digit0', 'Numpad0'], ['Digit4', 'Numpad4']]);
});

test('keys have names, and an action says what is printed on them, all or the main one', () => {
  fresh();
  assert.deepEqual([['KeyH', 'H'], ['Digit0', '0'], ['Numpad5', 'Num 5'], ['ArrowLeft', '←'], ['Comma', ','], ['Period', '.'], ['ShiftRight', 'Shift'], ['Space', 'Space'], ['', '—'], [undefined, '—']].map(([c]) => keyName(c)), ['H', '0', 'Num 5', '←', ',', '.', 'Shift', 'Space', '—', '—']);
  assert.equal(label('gas'), 'W / ↑');
  assert.equal(label('gas', { primary: true }), 'W');
  assert.equal(label('handbrake'), 'Shift');
  assert.equal(label('talk', { primary: true }), 'Space');
  assert.equal(label('answer1'), '1 / Num 1');
  assert.equal(label('nope'), '—');
  assert.deepEqual(codes('gas'), ['KeyW', 'ArrowUp']);
  assert.notEqual(codes('gas'), DEFAULTS.gas, 'a copy, not what is kept');
});

test('a real key does what it was changed to, and a controller key always what it was as it came', () => {
  fresh();
  assert.deepEqual(['KeyW', 'ArrowUp', 'KeyC', 'Digit9'].map((c) => actionOf(c)), ['gas', 'gas', 'airTalk', null]);
  assert.equal(actionOf('KeyW', true), 'gas');
  assert.deepEqual(set('gas', 0, 'Digit9'), { ok: true, swapped: null, old: 'KeyW' });
  assert.deepEqual(codes('gas'), ['Digit9', 'ArrowUp'], 'the other key stays');
  assert.deepEqual(['Digit9', 'ArrowUp', 'KeyW'].map((c) => actionOf(c)), ['gas', 'gas', null]);
  assert.deepEqual(['Digit9', 'ArrowUp', 'KeyW'].map((c) => actionOf(c, true)), [null, 'gas', 'gas']);
  assert.equal(isDrive('gas'), true);
  assert.equal(isDrive('Digit9'), true);
  assert.equal(isDrive('KeyW'), false);
  assert.equal(isDrive('horn'), false);
  assert.equal(isDrive('KeyC'), false);
});

test('a key that another action had changes hands, and the old one takes its place there', () => {
  fresh();
  assert.deepEqual(set('horn', 0, 'KeyC'), { ok: true, swapped: 'airTalk', old: 'KeyH' });
  assert.deepEqual([codes('horn'), codes('airTalk')], [['KeyC'], ['KeyH']]);
  assert.equal(actionOf('KeyC'), 'horn');
  assert.equal(actionOf('KeyH'), 'airTalk');
  // where the key was the other action's second key, it changes that slot; the first stays
  fresh();
  assert.deepEqual(set('talk', 0, 'ArrowUp'), { ok: true, swapped: 'gas', old: 'Space' });
  assert.deepEqual(codes('gas'), ['KeyW', 'Space']);
  assert.deepEqual(codes('talk'), ['ArrowUp']);
  assert.equal(actionOf('Space'), 'gas');
  assert.equal(actionOf('ArrowUp'), 'talk');
  // an action with no keys has nothing to give back
  fresh();
  unbind('horn');
  assert.deepEqual(set('horn', 0, 'Space'), { ok: true, swapped: 'talk', old: null });
  assert.deepEqual(codes('talk'), []);
  assert.deepEqual(codes('horn'), ['Space']);
  assert.equal(actionOf('Space'), 'horn');
  // the same key again, or the other key of the same action, does not double
  fresh();
  assert.deepEqual(set('gas', 0, 'KeyW'), { ok: true, same: true });
  assert.deepEqual(set('gas', 0, 'ArrowUp'), { ok: true, swapped: null, old: 'KeyW' });
  assert.deepEqual(codes('gas'), ['ArrowUp']);
});

test('the other keys of an action can be changed as well', () => {
  fresh();
  assert.deepEqual(set('horn', 1, 'Digit9'), { ok: true, swapped: null, old: null });
  assert.deepEqual(codes('horn'), ['KeyH', 'Digit9']);
  assert.equal(actionOf('Digit9'), 'horn');
  assert.deepEqual(set('horn', 1, 'Digit3'), { ok: true, swapped: null, old: 'Digit9' });
  assert.deepEqual(codes('horn'), ['KeyH', 'Digit3']);
  assert.deepEqual(set('horn', 1, 'Space'), { ok: true, swapped: 'talk', old: 'Digit3' });
  assert.deepEqual(codes('talk'), ['Digit3']);
  assert.deepEqual(codes('horn'), ['KeyH', 'Space']);
});

test('binding a row gives the action one key and drops all its old alternates', () => {
  fresh();
  assert.deepEqual(bind('gas', 'Digit9'), { ok: true, swapped: null, old: 'KeyW' });
  assert.deepEqual(codes('gas'), ['Digit9']);
  assert.equal(actionOf('Digit9'), 'gas');
  assert.equal(actionOf('ArrowUp'), null, 'the alternate is gone');
  assert.deepEqual(JSON.parse(store[STORE]), { v: 1, set: { gas: ['Digit9'] } });
  assert.deepEqual(bind('gas', 'Digit9'), { ok: true, same: true });
  fresh();
  assert.deepEqual(bind('gas', 'KeyW'), { ok: true, swapped: null, old: 'KeyW' });
  assert.deepEqual(codes('gas'), ['KeyW']);
  assert.equal(actionOf('ArrowUp'), null, 'choosing the main key still drops the alternate');
  fresh();
  assert.deepEqual(bind('horn', 'ArrowUp'), { ok: true, swapped: 'gas', old: 'KeyH' });
  assert.deepEqual(codes('horn'), ['ArrowUp']);
  assert.deepEqual(codes('gas'), ['KeyW', 'KeyH'], 'the old main key takes the slot that was used to be the alternate');
  fresh();
  assert.deepEqual(bind('gas', 'KeyC'), { ok: true, swapped: 'airTalk', old: 'KeyW' });
  assert.deepEqual(codes('gas'), ['KeyC']);
  assert.deepEqual(codes('airTalk'), ['KeyW']);
  assert.equal(actionOf('ArrowUp'), null, 'only the old main key swaps; the other alternate is dropped');
  fresh();
  unbind('horn');
  assert.deepEqual(bind('horn', 'Space'), { ok: true, swapped: 'talk', old: null });
  assert.deepEqual(codes('talk'), []);
  assert.deepEqual(codes('horn'), ['Space']);
  fresh();
  assert.deepEqual(bind('nope', 'Digit9'), { ok: false, why: 'action' });
  assert.deepEqual(bind('horn', 'Tab'), { ok: false, why: 'reserved' });
  assert.deepEqual(bind('horn', 'F6'), { ok: false, why: 'reserved' });
  assert.deepEqual(bind('horn', 'KeyWW'), { ok: false, why: 'invalid' });
  assert.deepEqual(codes('horn'), ['KeyH']);
});

test('a key can be taken away, given back, and everything at once given back', () => {
  fresh();
  unbind('horn');
  assert.deepEqual(codes('horn'), []);
  assert.equal(actionOf('KeyH'), null);
  assert.equal(actionOf('KeyH', true), 'horn');
  assert.deepEqual([label('horn'), label('horn', { primary: true })], ['—', '—']);
  unbind('horn');
  reset('horn');
  assert.deepEqual(codes('horn'), ['KeyH']);
  assert.equal(actionOf('KeyH'), 'horn');
  set('horn', 0, 'Digit9');
  set('gps', 0, 'Digit3');
  assert.deepEqual(JSON.parse(store[STORE]), { v: 1, set: { horn: ['Digit9'], gps: ['Digit3'] } });
  resetAll();
  for (const a of ACTIONS) assert.deepEqual(codes(a.id), [...DEFAULTS[a.id]], a.id);
  assert.equal(store[STORE], undefined, 'and nothing is kept in the browser');
});

test('the keys of the game itself, and what is not a key at all, are refused', () => {
  fresh();
  const functions = Array.from({ length: 12 }, (_, i) => `F${i + 1}`);
  for (const c of ['Escape', 'Enter', 'Tab', 'Backquote', 'Slash', ...functions, 'Minus', 'Equal', 'NumpadAdd', 'NumpadSubtract', 'ControlLeft', 'AltRight', 'MetaLeft']) {
    assert.equal(reserved(c), true, c);
    assert.deepEqual(set('horn', 0, c), { ok: false, why: 'reserved' }, c);
    assert.deepEqual(bind('horn', c), { ok: false, why: 'reserved' }, c);
  }
  for (const c of ['Key1', 'Delete', 'Backspace', 'Unidentified', '', undefined, 'KeyWW', 42]) assert.deepEqual(set('horn', 0, c), { ok: false, why: 'invalid' }, String(c));
  assert.deepEqual(set('nope', 0, 'Digit9'), { ok: false, why: 'action' });
  assert.deepEqual(codes('horn'), ['KeyH'], 'nothing changed');
  assert.equal(valid('Digit9'), true);
  assert.equal(valid('F6'), false);
  assert.equal(valid('F1'), false);
  assert.equal(valid('F5'), false);
  assert.equal(valid('Escape'), false);
});

test('what was changed is kept in the browser, and read back the next time, also when what is there is broken', () => {
  fresh();
  set('horn', 0, 'Digit9');
  assert.deepEqual(JSON.parse(store[STORE]), { v: 1, set: { horn: ['Digit9'] } });
  store[STORE] = JSON.stringify({ v: 1, set: { horn: ['Digit9'], gas: ['Digit3', 'ArrowUp'], map: [] } });
  load();
  assert.deepEqual([codes('horn'), codes('gas'), codes('map'), codes('talk')], [['Digit9'], ['Digit3', 'ArrowUp'], [], ['Space']]);
  assert.deepEqual(['Digit9', 'Digit3', 'ArrowUp', 'KeyM'].map((c) => actionOf(c)), ['horn', 'gas', 'gas', null]);
  unbind('talk');
  assert.deepEqual(JSON.parse(store[STORE]).set.talk, []);
  load();
  assert.deepEqual(codes('talk'), []);
  reset('talk');
  assert.ok(!('talk' in JSON.parse(store[STORE]).set));
  assert.deepEqual(codes('talk'), ['Space']);
  for (const raw of ['{oops', JSON.stringify({ v: 2, set: { horn: ['Digit9'] } }), JSON.stringify({ v: 1, set: null }), JSON.stringify([]), 'null', '[1,2]']) {
    store[STORE] = raw;
    load();
    assert.deepEqual(codes('horn'), ['KeyH'], raw);
    assert.deepEqual(codes('gas'), ['KeyW', 'ArrowUp'], raw);
  }
  // only known actions and usable keys; a key once; an empty list stays unbound; a list with nothing usable falls back to what it was
  store[STORE] = JSON.stringify({ v: 1, set: { horn: 'Digit9', nope: ['Digit9'], gas: ['Escape'], brake: ['Digit3', 'Digit3', 'Escape'], talk: [], map: ['KeyM'], light: ['Digit9'] } });
  load();
  assert.deepEqual([codes('horn'), codes('gas'), codes('brake'), codes('talk'), codes('map')], [['KeyH'], ['KeyW', 'ArrowUp'], ['Digit3'], [], ['KeyM']]);
  assert.equal(actionOf('Digit3'), 'brake');
  // a key that another action has by default takes it from there, once, and the last action that claims it keeps it
  store[STORE] = JSON.stringify({ v: 1, set: { gas: ['KeyM'], horn: ['KeyM', 'Digit9'] } });
  load();
  assert.deepEqual([codes('gas'), codes('horn'), codes('map')], [[], ['KeyM', 'Digit9'], []]);
  assert.deepEqual(['KeyM', 'Digit9', 'KeyH'].map((c) => actionOf(c)), ['horn', 'horn', null]);
  // browser function keys from an older store are refused and fall back to the defaults
  store[STORE] = JSON.stringify({ v: 1, set: { horn: ['F6'] } });
  load();
  assert.deepEqual(codes('horn'), ['KeyH']);
  assert.deepEqual([actionOf('KeyW', true), actionOf('KeyM', true)], ['gas', 'map']);
});

test('whoever listens hears of every change, and of nothing else', () => {
  fresh();
  let calls = 0;
  const off = subscribe(() => calls++);
  set('horn', 0, 'Digit9');
  assert.equal(calls, 1);
  set('horn', 0, 'Digit9');
  assert.equal(calls, 1, 'the same key again is no change');
  set('horn', 0, 'Escape');
  assert.equal(calls, 1, 'a key that was refused changes nothing');
  unbind('horn');
  assert.equal(calls, 2);
  reset('horn');
  assert.equal(calls, 3);
  set('gps', 0, 'Digit3');
  assert.equal(calls, 4);
  resetAll();
  assert.equal(calls, 5);
  resetAll();
  assert.equal(calls, 5, 'nothing to reset, nothing said');
  off();
  set('horn', 0, 'Digit9');
  assert.equal(calls, 5, 'and one who has stopped listening hears nothing more');
});

test('without a browser that keeps things, it still works for the shift', () => {
  fresh();
  const real = globalThis.localStorage;
  delete globalThis.localStorage;
  try {
    assert.deepEqual(set('horn', 0, 'Digit9'), { ok: true, swapped: null, old: 'KeyH' });
    assert.deepEqual(codes('horn'), ['Digit9']);
    resetAll();
    assert.deepEqual(codes('horn'), ['KeyH']);
    load();
    assert.deepEqual(codes('horn'), ['KeyH']);
  } finally {
    Object.defineProperty(globalThis, 'localStorage', { configurable: true, writable: true, value: real });
  }
});

test('while the page waits for a key to be chosen, the game hears of it', () => {
  fresh();
  assert.equal(H.capturing, false);
  setCapturing(true);
  assert.equal(H.capturing, true);
  setCapturing(false);
  assert.equal(H.capturing, false);
  setCapturing(1);
  assert.equal(H.capturing, true);
  setCapturing(false);
});
