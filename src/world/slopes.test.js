// The hills that are no woods: what is laid over the map there still fits it, has no holes, and costs a phone less than the wood that was there.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { pointInRing } from '../../tools/geo.mjs';
import { piece } from '../../tools/greens.mjs';
import { SLOPES } from '../cities/athens/slopes-map.js';
import { SIDE, STONE, WOOD, read, squares, tend } from './slopes.js';

const NAMES = Object.keys(SLOPES).map((k) => k.split('_').map(Number)), SOME = NAMES.filter((_, k) => k % 9 === 0), ALL = ['forest', 'ped', 'site', 'rock', 'earth', 'wood'];
/** The layers of a piece that matter here, as the worker has them. */
function ground(map) {
  const s = {};
  for (const l of ['asphalt', 'forest', 'ped', 'rock']) { const T = map.tris(l).flat(); if (T.length) (s[l + 'P'] = Float32Array.from(T.flatMap(([x, z]) => [Math.round((x - map.ox) * 50), Math.round((z - map.oz) * 50)]))), (s[l + 'I'] = Uint32Array.from(T, (_, k) => k)); }
  return { s: { ...s, trees: Int16Array.from(map.old.flatMap(([[x, z]]) => [Math.round((x - map.ox) * 50), Math.round((z - map.oz) * 50), 1, 100])) } };
}
const area = (c) => ALL.reduce((sum, l) => { const P = c.s[l + 'P'], I = c.s[l + 'I'] || []; let a = 0; for (let k = 0; k < I.length; k += 3) { const [p, q, r] = [I[k] * 2, I[k + 1] * 2, I[k + 2] * 2]; a += Math.abs((P[q] - P[p]) * (P[r + 1] - P[p + 1]) - (P[q + 1] - P[p + 1]) * (P[r] - P[p])) / 2; } return sum + a / 2500; }, 0);

test('every piece has its squares, and there is a wood on the map there', () => {
  let open = 0;
  for (const [i, j] of NAMES) {
    const own = squares(i, j);
    assert.equal(own.length, SIDE * SIDE);
    assert.ok(own.every((v) => read(v).what >= WOOD && read(v).what <= STONE), `${i}_${j}`);
    open += own.reduce((n, v) => n + (read(v).what > WOOD), 0);
  }
  for (const [i, j] of SOME) assert.ok(piece(i, j)?.tris('forest').length, `${i}_${j} has no wood any more: node tools/slopes.mjs`);
  assert.ok(open > 5e4 && open < 1e5, `${open} open squares`);
});

test('the ground has no holes afterwards, no more corners than before, and nothing grows on a street or a way', () => {
  for (const [i, j] of SOME) {
    const map = piece(i, j), c = ground(map), was = area(c), ways = [...map.tris('asphalt'), ...map.tris('ped')], corners = () => ALL.reduce((n, l) => n + (c.s[l + 'P']?.length || 0), 0), had = corners(), old = new Set(map.old.map(([[x, z]]) => `${Math.round((x - map.ox) * 50)},${Math.round((z - map.oz) * 50)}`));
    tend(c, i, j, true);
    assert.ok(Math.abs(area(c) - was) < was * 0.001 + 1, `${i}_${j}: ${was} m2, and now ${area(c)}`);
    assert.ok(corners() <= had, `${i}_${j}: ${had} corners, and now ${corners()}`);
    for (const l of ALL) if (c.s[l + 'I']) assert.ok(c.s[l + 'I'].every((k) => k * 2 + 1 < c.s[l + 'P'].length), `${i}_${j} ${l}`);
    for (let k = 0; k < c.s.trees.length; k += 4) {
      const [u, v] = c.s.trees.slice(k, k + 2), x = map.ox + u / 50, z = map.oz + v / 50;
      if (!old.has(`${u},${v}`)) assert.ok(!ways.some((r) => pointInRing(x, z, r)), `a bush on a way at ${x}, ${z}`);
    }
  }
});

test('a phone has fewer trees to draw than before, and no more of them than a computer', () => {
  let before = 0, phone = 0, computer = 0;
  for (const [i, j] of SOME) {
    const map = piece(i, j);
    before += map.old.length;
    for (const fine of [true, false]) { const c = ground(map); tend(c, i, j, fine); if (fine) computer += c.s.trees.length / 4; else phone += c.s.trees.length / 4; }
  }
  assert.ok(phone < before * 0.8 && phone <= computer, `${before} trees before, now ${phone} on a phone and ${computer} on a computer`);
});
