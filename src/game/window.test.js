import assert from 'node:assert/strict';
import { test } from 'node:test';
import { transmission } from './window.js';

test('lowering the pane gradually admits more treble and shifts the street to the driver', () => {
  let prev = transmission(0);
  // shut, nothing sounds other than before there was a window to open
  assert.deepEqual(prev, { cutoff: 5200, level: 1, pan: -0, engine: 0, town: 190, wind: 300 });
  for (let i = 1; i <= 100; i++) {
    const next = transmission(i / 100);
    for (const key of ['cutoff', 'level', 'town', 'wind', 'engine']) assert.ok(next[key] > prev[key]);
    assert.ok(next.pan < prev.pan);
    prev = next;
  }
  assert.ok(prev.level > 1.4);
  assert.ok(prev.cutoff > 12000);
});

test('manual window follows the pane, reverses mid-travel and survives automatic closing', async t => {
  // The cabin imports the graphics quality and touch settings.
  globalThis.matchMedia = () => ({ matches: false });
  globalThis.location = { search: '?q=low' };
  t.after(() => { delete globalThis.matchMedia; delete globalThis.location; });
  const { Smoke } = await import('../cab/smoke.js');
  const g = { sound: {}, cabin: { window: {} }, weather: { rain: 1 } };
  const pane = Object.assign(Object.create(Smoke.prototype), { g, open: 0 });
  const advance = (n) => {
    for (let i = 0; i < n; i++) {
      pane.pane(.037);
      assert.equal(g.sound.open, g.cabin.window.value);
    }
    return g.sound.open;
  };
  pane.toggleWindow();
  assert.ok(advance(30) > 0);
  pane.toggleWindow();
  assert.equal(advance(31), 0);
  pane.toggleWindow();
  pane.slide(false);
  assert.equal(advance(120), 1);
  pane.toggleWindow();
  assert.equal(advance(120), 0);
  pane.slide(true);
  assert.equal(advance(20), .1);
  pane.slide(false);
  assert.equal(advance(20), 0);
});
