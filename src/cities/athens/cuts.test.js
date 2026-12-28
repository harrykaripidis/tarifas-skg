// The rock of Τουρκοβούνια: it stands on the ground, in no street and no house, and is small enough for a phone.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { CENTRE, CHUNK, X0, Z0, makeHeight, pointInRing } from '../../../tools/geo.mjs';
import { readHeights } from '../../../tools/gentle.mjs';
import { piece } from '../../../tools/greens.mjs';
import { inPublic } from '../../../tools/whole.mjs';
import { CUTTINGS, SUMMITS, raise, shape, walls } from './cuts.js';

const H = makeHeight(readHeights(inPublic('map/height.bin')), CENTRE);

test('no rock stands in a street, on its pavement or in a house', () => {
  const maps = new Map(), at = (x, z) => { const k = `${Math.floor((x - X0) / CHUNK)}_${Math.floor((z - Z0) / CHUNK)}`; if (!maps.has(k)) { const p = piece(...k.split('_').map(Number)); maps.set(k, [...p.tris('asphalt'), ...p.tris('walk'), ...p.house]); } return maps.get(k); };
  for (const fine of [true, false]) { const { pos } = shape(H, fine); for (let k = 0; k < pos.length; k += 3) { const [x, y, z] = pos.slice(k, k + 3); if (y > H(x, z) + 0.3) assert.ok(!at(x, z).some((r) => pointInRing(x, z, r)), `${x}, ${z}`); } }
});

test('it is as high as it should be, ends in the ground, and a phone gets a third of it', () => {
  const [all, few] = [shape(H, true), shape(H, false)];
  assert.ok(all.pos.length / 9 < 4500 && few.pos.length / 9 < 1600, `${all.pos.length / 9} and ${few.pos.length / 9} triangles`);
  assert.ok([all, few].every(({ pos, col }) => pos.length === col.length && pos.every(Number.isFinite) && col.every((v) => v >= 0 && v <= 1.2)));
  for (const { x, z, high } of SUMMITS) assert.ok(raise(x, z) > high * 0.8, `${x}, ${z}: ${raise(x, z)}`);
  assert.equal(raise(0, 0), 0);
  const { line, back } = CUTTINGS[0], [x, z] = line[4];
  assert.ok(raise(x + 3, z) > 7 && raise(x - 1, z) === 0 && raise(x + back + 2, z) === 0);
});

test('a cab does not drive into the cutting', () => {
  const all = []; for (let i = 0; i < 40; i++) for (let j = 0; j < 30; j++) all.push(...walls(i, j));
  assert.equal(all.length, CUTTINGS.reduce((n, { line }) => n + line.length - 1, 0));
});
