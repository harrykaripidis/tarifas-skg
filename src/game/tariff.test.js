import assert from 'node:assert/strict';
import { beforeEach, test } from 'node:test';

const kept = new Map();
Object.defineProperty(globalThis, 'localStorage', {
  configurable: true,
  writable: true,
  value: { getItem: (k) => kept.get(k) ?? null, setItem: (k, v) => kept.set(k, String(v)) },
});

const { STORE, MODES, NIGHT_FROM, NIGHT_UNTIL, CATCH, RATES, Tariff, tariff } = await import('./tariff.js');

beforeEach(() => kept.clear());
const broke = () => ({ getItem() { throw new Error('broken storage'); }, setItem() { throw new Error('broken storage'); } });

test('the constants match the game', () => {
  assert.equal(STORE, 'tarifas-tariff');
  assert.deepEqual(MODES, ['auto', 'single', 'double']);
  assert.equal(NIGHT_FROM, 0);
  assert.equal(NIGHT_UNTIL, 5);
  assert.equal(CATCH, 0.2);
  assert.deepEqual(RATES, { 1: 0.9, 2: 1.25 });
  assert.ok(tariff instanceof Tariff);
  assert.equal(tariff.mode, 'auto');
});

test('a fresh instance starts on auto and charges double only at night', () => {
  const t = new Tariff();
  assert.equal(t.mode, 'auto');
  for (const hour of [0, 1, 4]) assert.equal(t.rate(hour), 2, `hour ${hour}`);
  for (const hour of [5, 12, 23]) assert.equal(t.rate(hour), 1, `hour ${hour}`);
  assert.equal(new Tariff().rate(), 2, 'default hour 0 is night');
});

test('single is always 1, including at night', () => {
  const t = new Tariff();
  assert.equal(t.setMode('single'), 'single');
  assert.equal(t.mode, 'single');
  for (const hour of [0, 2, 4, 5, 12, 23]) assert.equal(t.rate(hour), 1, `hour ${hour}`);
});

test('double is always 2, including during the day', () => {
  const t = new Tariff();
  assert.equal(t.setMode('double'), 'double');
  assert.equal(t.mode, 'double');
  for (const hour of [0, 2, 4, 5, 12, 23]) assert.equal(t.rate(hour), 2, `hour ${hour}`);
  assert.equal(t.setMode('auto'), 'auto');
  assert.equal(t.rate(0), 2);
  assert.equal(t.rate(5), 1);
});

test('invalid modes are ignored and leave the current mode saved', () => {
  const t = new Tariff();
  t.setMode('single');
  for (const bad of ['', 'AUTO', 'triple', 'auto ', null, undefined, 1, 2, {}, [], true]) {
    assert.equal(t.setMode(bad), 'single', `bad: ${String(bad)}`);
    assert.equal(t.mode, 'single');
  }
  assert.equal(kept.get(STORE), 'single');
  assert.equal(new Tariff().mode, 'single');
});

test('the mode persists across new instances and reset goes back to auto', () => {
  const store = { getItem: (k) => kept.get(k) ?? null, setItem: (k, v) => kept.set(k, String(v)) };
  const a = new Tariff({ storage: store });
  a.setMode('double');
  assert.equal(kept.get(STORE), 'double');
  const b = new Tariff({ storage: store });
  assert.equal(b.mode, 'double');
  b.setMode('single');
  assert.equal(new Tariff({ storage: store }).mode, 'single');
  assert.equal(b.reset(), 'auto');
  assert.equal(b.mode, 'auto');
  assert.equal(kept.get(STORE), 'auto');
  assert.equal(new Tariff({ storage: store }).mode, 'auto');
});

test('missing, broken and throwing storage never throws', () => {
  for (const storage of [null, undefined, {}, broke()]) {
    const t = new Tariff({ storage });
    assert.equal(t.mode, 'auto');
    assert.equal(t.setMode('double'), 'double');
    assert.equal(t.rate(12), 2);
    assert.equal(t.reset(), 'auto');
  }
  const garbage = new Tariff({ storage: { getItem: () => 'not-a-mode', setItem() {} } });
  assert.equal(garbage.mode, 'auto');
  const throwingGetter = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
  Object.defineProperty(globalThis, 'localStorage', { configurable: true, get() { throw new Error('blocked'); } });
  try {
    const t = new Tariff();
    assert.equal(t.mode, 'auto');
    assert.equal(t.setMode('single'), 'single');
    assert.equal(t.reset(), 'auto');
  } finally {
    Object.defineProperty(globalThis, 'localStorage', throwingGetter);
  }
});

test('only a manual double from 05:00 on is unlawful', () => {
  const t = new Tariff();
  for (const hour of [0, 2, 4, 5, 12, 23]) assert.equal(t.unlawful(hour), false, `auto at ${hour}`);
  t.setMode('single');
  for (const hour of [0, 2, 4, 5, 12, 23]) assert.equal(t.unlawful(hour), false, `single at ${hour}`);
  t.setMode('double');
  for (const hour of [0, 2, 4]) assert.equal(t.unlawful(hour), false, `double at ${hour}`);
  for (const hour of [5, 12, 23]) assert.equal(t.unlawful(hour), true, `double at ${hour}`);
  t.setMode('auto');
  assert.equal(t.unlawful(12), false);
  assert.equal(new Tariff().unlawful(), false, 'default hour 0 is night');
});

test('caught uses CATCH as the probability for an unlawful double', () => {
  const t = new Tariff();
  t.setMode('double');
  const yes = [0, CATCH / 2, 0.199999];
  const no = [CATCH, 0.200001, 1];
  for (const value of yes) assert.equal(t.caught(12, () => value), true, `rng ${value}`);
  for (const value of no) assert.equal(t.caught(12, () => value), false, `rng ${value}`);
  for (const value of yes) assert.equal(t.caught(0, () => value), false, `lawful double at night with rng ${value}`);
  t.setMode('auto');
  assert.equal(t.caught(12, () => 0), false);
  assert.equal(t.caught(2, () => 0), false);
  t.setMode('single');
  assert.equal(t.caught(12, () => 0), false);
  assert.equal(t.caught(2, () => 0), false);
});

test('caught never draws from rng when the tariff is lawful', () => {
  const t = new Tariff();
  const boom = () => { throw new Error('rng must not be called'); };
  assert.equal(t.caught(12, boom), false);
  assert.equal(t.caught(2, boom), false);
  t.setMode('single');
  assert.equal(t.caught(12, boom), false);
  assert.equal(t.caught(2, boom), false);
  t.setMode('double');
  assert.equal(t.caught(4, boom), false);
  let calls = 0;
  for (const hour of [0, 4, 23]) {
    t.setMode('auto');
    assert.equal(t.caught(hour, () => { calls++; return 0; }), false);
  }
  t.setMode('double');
  assert.equal(t.caught(4, () => { calls++; return 0; }), false);
  t.setMode('single');
  assert.equal(t.caught(12, () => { calls++; return 0; }), false);
  assert.equal(calls, 0);
  t.setMode('double');
  assert.equal(t.caught(5, () => { calls++; return 0; }), true);
  assert.equal(calls, 1, 'one draw for one unlawful check');
});
