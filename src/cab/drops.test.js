import assert from 'node:assert/strict';
import { test } from 'node:test';
import { Drops } from './drops.js';

/** Rain as weather.js lets it begin, up to `most`. Says after how many seconds the wipers are wanted. */
const begins = (d, most) => { for (let t = 0; t < 120; t += 0.05) if (d.update(0.05, Math.min(most, t / 14)).enough) return t; return null; };
test('nobody wipes a dry windscreen: first it rains, for a few seconds, and in light rain for longer', () => {
  const heavy = begins(new Drops(), 0.85), light = begins(new Drops(), 0.15);
  assert.ok(heavy > 4 && heavy < 9, `${heavy}`), assert.ok(light > heavy + 3 && light < 20, `${light}`);
  assert.equal(begins(new Drops(), 0), null);
});
test('the drops are there before the wipers, and grow', () => {
  const d = new Drops();
  d.update(0.05, 0.05), assert.ok(d.age < 0.1);
  for (let i = 0; i < 60; i++) d.update(0.05, 0.3);
  assert.ok(d.age > 2.9 && !d.enough);
});
test('they stop with the rain, and go on at once after an underpass', () => {
  const d = new Drops();
  begins(d, 0.85);
  assert.equal(d.update(0.05, 0).enough, false);
  for (let i = 0; i < 100; i++) d.update(0.05, 0);
  d.update(0.05, 0.85), d.update(0.4, 0.85);
  assert.equal(d.enough, true);
});
