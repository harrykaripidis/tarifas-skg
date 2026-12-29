import assert from 'node:assert/strict';
import { test } from 'node:test';
import { atOnce } from '../breathe.js';
import { lattice, N, SUMS } from './dots.js';

const S = N * N * 4, dots = (seed) => { const r = lattice(seed); return Uint8ClampedArray.from({ length: S }, () => r() * 256); };
atOnce(SUMS.noises());

test('a wall at half the size is the same wall, put together four by four', () => {
  const given = { c: dots(1), h: dots(2), m: dots(3) }, whole = atOnce(SUMS.wall(given)), half = atOnce(SUMS.wall({ ...given, half: true }));
  for (const k of [0, 1]) {
    assert.equal(whole[k].length, S), assert.equal(half[k].length, S / 4);
    for (const [x, y] of [[0, 0], [77, 130], [255, 255]]) for (let i = 0; i < 4; i++) {
      const at = (dx, dy) => whole[k][((y * 2 + dy) * N + x * 2 + dx) * 4 + i];
      assert.equal(half[k][(y * N / 2 + x) * 4 + i], Math.floor((at(0, 0) + at(1, 0) + at(0, 1) + at(1, 1)) / 4));
    }
  }
});
test('a sheet comes the right way up, and what is clear gets a colour', () => {
  const c = new Uint8ClampedArray(S);
  for (let i = 0; i < N * N / 2; i++) c.set([200, 100, 50, 255], i * 4); // the upper half
  const [out] = atOnce(SUMS.sheet({ c, edge: true }));
  assert.deepEqual([...out.slice(0, 4)], [200, 100, 50, 0]), assert.deepEqual([...out.slice(-4)], [200, 100, 50, 255]);
});
test('the ground leaves out what a photograph shows', () => {
  const [col] = atOnce(SUMS.ground({ cracks: new Uint8ClampedArray(S), without: [1] }));
  assert.equal(col.length, 10 * S);
  assert.ok(col.subarray(S, 2 * S).every((v) => !v)), assert.ok(col.subarray(0, S).some((v) => v));
});
