// What a driver has bought and what of it arrives: one thing that does not come holds up nothing else, and nothing that was paid for is lost.
import assert from 'node:assert/strict';
import { test } from 'node:test';

const kept = {};
Object.assign(globalThis, { location: { search: '?q=high' }, matchMedia: () => ({ matches: false, addEventListener() {} }), localStorage: { getItem: (k) => kept[k] ?? null, setItem: (k, v) => void (kept[k] = v), removeItem: (k) => delete kept[k] }, document: { body: { classList: { toggle() {} } } } });
const { Own } = await import('./own.js'), { bought, Bought } = await import('../game/bought.js'), { compiled } = await import('./kit.js');

const soon = async () => { for (let i = 0; i < 20; i++) await new Promise(setImmediate); };
class Device { way = {}; async make() { this.ready = true; } update() {} }
class Trinkets { made = {}; async make(id) { this.made[id] = {}; } update() {} }
/** An own whose clock we hold. go(ms): so much later. */
function cab(t, files, has) {
  bought.clear();
  for (const id of has) bought.add(id);
  let now = 1000;
  t.mock.timers.enable({ apis: ['setTimeout'] }), t.mock.method(performance, 'now', () => now);
  const faults = [], toasts = [], own = new Own({ car: {}, map: {}, cabin: {}, record: { fault: (...f) => faults.push(f.join(' ')) }, hud: { toast: (s) => toasts.push(s) } }, null, files.trinkets, files.gps);
  const go = async (ms = 0) => { for (let left = ms; left >= 0; left -= 1000) { own.update(0.016, true), await soon(); if (left > 0) (now += 1000), t.mock.timers.tick(1000); await soon(); } };
  return { own, go, faults, toasts };
}
const no = async () => { throw new Error('Failed to load chunk'); }, never = () => new Promise(() => {});

test('a trinket that does not come holds up no GPS, whether its file is gone or silent', async (t) => {
  for (const [trinkets, ms] of [[no, 0], [never, 32e3]]) {
    const { own, go, faults } = cab(t, { trinkets, gps: async () => ({ Device }) }, ['tree', 'gps']);
    await go(ms + 1000);
    assert.ok(own.gps?.ready);
    assert.match(faults[0], /^cab tree: /);
    t.mock.timers.reset(), t.mock.restoreAll();
  }
});

test('what did not come is asked for again, and is there when it does', async (t) => {
  let asked = 0;
  const { own, go, toasts } = cab(t, { gps: async () => (++asked < 3 ? no() : { Device }) }, ['gps']);
  await go(10e3);
  assert.deepEqual([asked, own.gps], [1, null]);
  await go(35e3);
  assert.deepEqual([asked, own.gps.ready, toasts.length], [3, true, 0]);
});

test('a silent file is not asked for twice at once, and still counts when it comes', async (t) => {
  let come, asked = 0, made = 0;
  const files = { trinkets: () => (asked++, new Promise((go) => (come = () => go({ Trinkets: class extends Trinkets { constructor() { super(), made++; } } })))) }, { own, go } = cab(t, files, ['tree']);
  await go(100e3);
  assert.deepEqual([asked, own.trinkets], [1, null]);
  come(), await go(1000);
  assert.deepEqual([Object.keys(own.trinkets.made), made, own.busy], [['tree'], 1, false]);
});

test('two that wait for one file share what it makes', async (t) => {
  let made = 0, come;
  const file = new Promise((go) => (come = go)), { own, go } = cab(t, { trinkets: () => file }, ['tree', 'dog']);
  await go(65e3);
  come({ Trinkets: class extends Trinkets { constructor() { super(), made++; } } }), await go(2000);
  assert.deepEqual([made, Object.keys(own.trinkets.made).sort()], [1, ['dog', 'tree']]);
});

test('whoever still misses it is told once to load the page again, and has it there', async (t) => {
  const { go, toasts } = cab(t, { gps: no }, ['gps']);
  await go(60e3);
  assert.equal(toasts.length, 0);
  await go(200e3);
  assert.equal(toasts.length, 1);
  assert.ok(new Bought().guided);
});

test('a card that never says that it is done holds nothing back for ever', async (t) => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  let done = false;
  void compiled({ renderer: { getRenderTarget() {}, setRenderTarget() {}, compileAsync: never } }, {}, [{}]).then(() => (done = true));
  t.mock.timers.tick(19e3), await soon();
  assert.equal(done, false);
  t.mock.timers.tick(2e3), await soon();
  assert.equal(done, true);
});
