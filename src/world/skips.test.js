// The bins of photographs: that they reach the page whole, stand near where they really are, in nobody's way, and that nothing is made up where photographs have looked.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { test } from 'node:test';
import { central, CHUNK, X0, Z0 } from '../../tools/geo.mjs';
import { open, Town } from '../../tools/halfup.mjs';
import { settle } from './kerbs.js';
import { cell, read, skips, squares } from './skips.js';

const file = fs.readFileSync(new URL('../cities/athens/bins.bin', import.meta.url)), rows = new Int16Array(file.buffer.slice(file.byteOffset, file.byteOffset + file.length)), all = read(rows.buffer), town = new Town();
const piece = (key, known) => { const [i, j] = key.split('_').map(Number), c = open(town.files.get(key)[0]); (c.ox = X0 + i * CHUNK), (c.oz = Z0 + j * CHUNK), settle(c, [], known); return c; };
const dense = [...all].filter(([k, { bins }]) => bins.length > 30 && town.files.has(k)).map(([k]) => k), some = dense.filter((_, n) => n % Math.ceil(dense.length / 12) === 0);

test('the squares together are the whole file, and a page finds the bins of a piece in the one it asks for', async () => {
  const cut = squares(rows), got = [...cut.values()].flatMap((v) => [...read(Int16Array.from(v).buffer)]);
  assert.equal(got.length, all.size);
  const [k] = some, [i, j] = k.split('_').map(Number), asked = [];
  const mine = await skips(async (name, _, as) => (asked.push(name), as(Int16Array.from(cut.get(name.match(/skips\/(.*)\.bin/)[1])).buffer)), i, j);
  assert.deepEqual(mine.bins, all.get(k).bins);
  assert.equal(asked.length, 1);
  assert.equal(await skips(() => Promise.reject(new Error('offline')), 900, 900), null, 'without the file bins are made up as before');
});

test('along the border, where the centre and the south both have the piece, each bin stands in one of them', async () => {
  const cut = squares(rows), get = async (name, _, as) => as(Int16Array.from(cut.get(name.match(/skips\/(.*)\.bin/)[1])).buffer), shared = [...town.files].filter(([k, f]) => f.length > 1 && all.get(k)?.bins.length).map(([k]) => k);
  assert.ok(shared.length > 20, `${shared.length} pieces`);
  for (const k of shared) {
    const [i, j] = k.split('_').map(Number), of = (centre) => skips(get, i, j, (x, z) => central(X0 + i * CHUNK + x, Z0 + j * CHUNK + z) === centre), [a, b] = [await of(true), await of(false)];
    assert.equal(a.bins.length + b.bins.length, all.get(k).bins.length, k);
  }
});

test('a cell is seen or not by itself, up to the last one of a piece', () => {
  const w = [0, 0, 0, 0, 0, 0, 0], at = cell(249, 249);
  w[Math.floor(at / 15)] |= 1 << at % 15;
  const { seen } = read(Int16Array.from([3, 4, ...w, 0]).buffer).get('3_4');
  assert.deepEqual([seen(249, 249), seen(224, 249), seen(249, 224), seen(0, 0), seen(251, 249), seen(-1, 0)], [true, false, false, false, false, false]);
});

test('most of the real bins stand near their place, and none but they where photographs have looked', () => {
  let real = 0, put = 0;
  const off = [];
  for (const k of some) {
    const known = all.get(k), c = piece(k, known), mine = c.bins.filter((b) => b[7]);
    for (const [x, z, , , , , , shown] of c.bins) if (!shown) assert.ok([-4, 0, 4].some((u) => [-4, 0, 4].some((v) => !known.seen(x + u, z + v))), `${k}: made up at ${x}, ${z}, where photographs have looked`);
    real += known.bins.length;
    for (const [x, z, , look] of mine) {
      const near = known.bins.map(([X, Z, l]) => [Math.hypot(X - x, Z - z), l]).filter(([d]) => d < 14);
      assert.ok(near.some(([, l]) => l === look), `${k}: nobody saw a bin of this colour near ${x}, ${z}`);
      put++, off.push(Math.min(...near.map(([d]) => d)));
    }
    c.bins.forEach(([x, z], n) => c.bins.slice(n + 1).forEach(([X, Z]) => assert.ok(Math.hypot(X - x, Z - z) > 1.2, `${k}: two bins in one place`)));
  }
  off.sort((a, b) => a - b);
  assert.ok(put > real * 0.8, `${put} of ${real}`);
  assert.ok(off[off.length >> 1] < 4, `${off[off.length >> 1]} m`);
});

test('no parked car stands where a bin is, and everybody meets the same ones', () => {
  for (const k of some.slice(0, 6)) {
    const c = piece(k, all.get(k)), S = c.s.cars;
    for (const [x, z, , , , , up] of c.bins) for (let n = 0; n < S.length; n += 4) {
      const X = S[n] / 50 - x, Z = S[n + 1] / 50 - z, h = S[n + 2] / 1000, u = X * Math.cos(h) + Z * Math.sin(h), v = Z * Math.cos(h) - X * Math.sin(h);
      if (!up && S[n + 3] < 4000) assert.ok(Math.abs(u) > 2 || Math.abs(v) > 1.2, `${k}: a car in the bin at ${x}, ${z}`);
    }
    assert.deepEqual(piece(k, all.get(k)).bins, c.bins);
  }
});
