// The squares of Larissa as they are drawn by hand: whether they still fit the map that they are laid over.
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';

process.env.CITY_ID = 'larissa'; // before anything asks which city it is
const [{ CHUNK, X0, Z0 }, { open }, { inPublic }, { everything }] = await Promise.all(['geo', 'halfup', 'whole', 'dividers'].map((f) => import(`../../../tools/${f}.mjs`)));
const { BENCHES, build, LAMPS, tend, TREES, walls, within } = await import('./squares.js'), { across, RIVER, SQUARES, swell } = await import('./squares-plan.js'), { strolled } = await import('../../../tools/strolled.mjs'), { default: life } = await import('./life.js'), { PAVED } = await import('../../world/slabs.js');
const only = { skip: !existsSync(inPublic('map/graph.json')) && 'its map is not here yet' }, Q = 1 / 50, hyp = Math.hypot;
const pairs = (p) => Array.from({ length: p.length / 2 }, (_, k) => [p[k * 2], p[k * 2 + 1]]), all = Object.values(SQUARES);
const PIECES = [[15, 17], [16, 17], [17, 17], [15, 18], [16, 18], [16, 15], [16, 16], [17, 16], [15, 16]].filter(([i, j]) => existsSync(inPublic(`map/c/${i}_${j}.bin`)));
const HIGH = [...all.flatMap((s) => s.beds.map((b) => pairs(b.ring))), ...all.flatMap((s) => s.blocks.map(([, , , ...p]) => pairs(p)))];
const far = ([ax, az, bx, bz], x, z) => { const dx = bx - ax, dz = bz - az, t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1))); return hyp(ax + dx * t - x, az + dz * t - z); };
const WALLS = PIECES.flatMap(([i, j]) => walls(i, j)), off = (x, z) => Math.min(...WALLS.map((w) => far(w, x, z))), inBed = (x, z) => HIGH.some((r) => within(r, x, z));
const loaded = only.skip ? [] : PIECES.map(([i, j]) => { const c = open(inPublic(`map/c/${i}_${j}.bin`)); return { c, i, j, ox: X0 + i * CHUNK, oz: Z0 + j * CHUNK }; });

test('what is paved is laid in pieces without a hollow side', () => {
  for (const s of all) for (const [what, ...p] of [...s.base, ...s.over]) {
    const R = pairs(p), turns = R.map((a, k) => { const b = R[(k + 1) % R.length], c = R[(k + 2) % R.length]; return (b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0]); });
    assert.ok(turns.every((t) => t > -0.5) || turns.every((t) => t < 0.5), `${what} ${p.slice(0, 4)}`);
  }
});
test('no street runs through a bed, a wall, a bench, a lamp or a tree', only, () => {
  const nav = everything();
  for (const w of WALLS) for (const t of [0, 0.25, 0.5, 0.75, 1]) { const x = w[0] + (w[2] - w[0]) * t, z = w[1] + (w[3] - w[1]) * t; assert.ok(nav.offRoad(x, z), `a wall at ${x.toFixed(1)} ${z.toFixed(1)}`); }
  for (const [x, z] of [...BENCHES, ...LAMPS, ...TREES, ...all.flatMap((s) => [...s.boxes, ...s.busts, ...s.parasols])]) assert.ok(nav.offRoad(x, z), `at ${x.toFixed(1)} ${z.toFixed(1)}`);
});
test('kiosks and bus stops are in nobody’s way', only, () => {
  for (const { c, ox, oz } of loaded) {
    for (const [what, list, r] of [['a kiosk', c.kiosks, 2], ['a stop', c.halts, 1.2]]) for (const [a, b] of list || []) {
      const x = ox + a * Q, z = oz + b * Q;
      assert.ok(!inBed(x, z) && off(x, z) > r, `${what} at ${x.toFixed(1)} ${z.toFixed(1)}: ${off(x, z).toFixed(1)}`);
      for (const [u, v] of [...LAMPS, ...BENCHES, ...TREES.filter((t) => t[2] !== 6)]) assert.ok(hyp(u - x, v - z) > r + 0.2, `${what} at ${x.toFixed(1)} ${z.toFixed(1)}, and something at ${u.toFixed(1)} ${v.toFixed(1)}`);
    }
  }
});
test('the Christmas tree and whoever has a place of his own stand clear', () => {
  const [x, z] = life.xmas.trees[0];
  assert.ok(!inBed(x, z) && off(x, z) > 3);
  for (const [u, v] of [...LAMPS, ...BENCHES, ...TREES]) assert.ok(hyp(u - x, v - z) > 3.4, `something at ${u.toFixed(1)} ${v.toFixed(1)}`);
  for (const [u, v] of [...life.hawkers, ...life.dogs, life.sleep]) assert.ok(!inBed(u, v), `somebody in a bed at ${u} ${v}`);
});
test('the squares are paved, and grass grows in the beds alone', only, () => {
  for (const { c, i, j, ox, oz } of loaded) {
    tend(c, i, j, true);
    const at = (l) => { const P = c.s[l + 'P'], I = c.s[l + 'I'] || []; return Array.from({ length: I.length / 3 }, (_, k) => [0, 1].map((m) => ((P[I[k * 3] * 2 + m] + P[I[k * 3 + 1] * 2 + m] + P[I[k * 3 + 2] * 2 + m]) * Q) / 3 + (m ? oz : ox))); };
    const own = (x, z) => all.some((s) => within(pairs(s.own), x, z)), lawns = all.flatMap((s) => [...s.beds.map((b) => pairs(b.ring)), ...(s.lawns || []).map(pairs)]);
    const near = (r, x, z) => within(r, x, z) || r.some((a, k) => far([...a, ...r[(k + 1) % r.length]], x, z) < 0.15);
    for (const l of ['grass', 'forest']) for (const [x, z] of at(l)) if (own(x, z)) assert.ok(lawns.some((r) => near(r, x, z)) || (l === 'forest' && TREES.some((t) => hyp(t[0] - x, t[1] - z) < 1.2)), `${l} at ${x.toFixed(1)} ${z.toFixed(1)}`);
    for (const l of ['ground']) for (const [x, z] of at(l)) assert.ok(!own(x, z), `nothing is laid at ${x.toFixed(1)} ${z.toFixed(1)}`);
    for (const l of ['ped', 'grass', 'forest', 'ground', ...PAVED]) {
      const P = c.s[l + 'P'], I = c.s[l + 'I'] || [];
      let under = 0; // square metres that face down: they are not drawn, and one sees the far ground below. A few splinters turn over when their corners are rounded to 2 cm
      for (let k = 0; k < I.length; k += 3) { const [x, z, X, Z, u, v] = [0, 1, 2].flatMap((e) => [P[I[k + e] * 2] * Q, P[I[k + e] * 2 + 1] * Q]); under += Math.max(0, (X - x) * (v - z) - (u - x) * (Z - z)) / 2; }
      assert.ok(under < 1.5, `${i}_${j}: ${under.toFixed(1)} m² of ${l} lie upside down`);
    }
    const n = ['ped', 'grass', 'earth', ...PAVED].reduce((s, l) => s + (c.s[l + 'I']?.length || 0) / 3, 0);
    assert.ok(n < 12000, `${i}_${j}: ${n} triangles of ground`);
    for (const l of ['trees', 'stuff']) for (let k = 0; k < (c.s[l]?.length || 0); k += 4) assert.ok(Math.abs(c.s[l][k]) <= CHUNK / Q && c.s[l][k + 2] === Math.round(c.s[l][k + 2]));
  }
});
test('they cost a few thousand triangles, and fewer on a weak machine', only, () => {
  const count = (fine) => PIECES.reduce((sum, [i, j]) => { let n = 0; const P = { quad: () => void n++, box: () => void (n += 5) }; build(P, i, j, () => 0, fine); assert.ok(n * 2 < 16000, `${i}_${j}: ${n * 2}`); return sum + n * 2; }, 0), [full, weak] = [count(true), count(false)];
  assert.ok(weak < full * 0.8, `${weak} of ${full}`);
  if (process.env.SAY) console.log('triangles', full, weak, 'lamps', LAMPS.length, 'trees', TREES.length);
});

test('the houses of Κούμα have their shops to the street where nobody drives', only, () => {
  const { shops } = open(inPublic('map/c/16_18.bin')), z = (s) => Z0 + 18 * CHUNK + s[1] * Q;
  assert.ok(shops.filter((s) => z(s) > 70 && z(s) < 98).length > 30);
  assert.equal(strolled(100, 90, 0, -1).street, 0);
  assert.equal(strolled(100, 90, 0, 1), null, 'its back looks away');
  assert.equal(strolled(-1500, 1500, 0, 1), null);
});

test('the water of the fountain lies on its stone', () => {
  for (const x of RIVER.cuts) {
    const [a, e] = across(x);
    assert.ok(e - a > 2 && swell(x, 0) < 0.5 && swell(x, 1) < 0.5 && swell(x, 0.5) > 1, `${x}: ${a} to ${e}`);
    for (const z of [a, e]) assert.ok(x < -4 && x > -33.4 && z > 51.5 && z < 72);
  }
});
