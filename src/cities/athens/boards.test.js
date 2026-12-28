// The real direction signs of the avenues: each stands where its drivers read it and in nobody's way, and the worked-out board that it stands in for is gone.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { test } from 'node:test';
import { boards as placed, HALF, text, workedOut } from '../../../tools/boards.mjs';
import { READ } from '../../../tools/cities/athens-boards.mjs';
import { everything } from '../../../tools/dividers.mjs';
import { CHUNK, X0, Z0 } from '../../../tools/geo.mjs';
import { houses } from '../../../tools/more.mjs';
import { FOLDERS, inPublic } from '../../../tools/whole.mjs';
import { liftAt, onStreet } from '../../game/decks.js';
import { overhead } from '../../world/gantry.js';
import { LOW, points, stack } from '../../world/wayside.js';
import { ARROWS, OVER, WAYS } from './avenues-map.js';
import { boards, build, tend, walls } from './boards.js';
import { AWAY, BOARDS, GANTRIES } from './boards-map.js';

const nav = everything(), way = (a) => [Math.cos(a / 1000), Math.sin(a / 1000)], piece = (x, z) => [Math.floor((x / 10 - X0) / CHUNK), Math.floor((z / 10 - Z0) / CHUNK)];
const PIECES = [...new Set([...BOARDS, ...GANTRIES].map(([x, z]) => piece(x, z).join(' ')))].map((k) => k.split(' ').map(Number));
/** Metres from the lanes of the nearest road at that height; below 0: on it. */
const kerb = (x, z, up = 0) => Math.min(...nav.edges.filter((e) => e && e.cls < 6 && e.pts.some(([a, b]) => Math.hypot(a - x, b - z) < 300)).map((e) => { const [d, s] = onStreet(e, x, z); return Math.abs(liftAt(e, s) - up) > 3 ? 99 : d - e.hw; }));
const inside = (x, z, ring) => { let odd = false; ring.forEach(([a, b], k) => { const [c, d] = ring.at(k - 1); if (b > z !== d > z && x < ((c - a) * (z - b)) / (d - b) + a) odd = !odd; }); return odd; };
/** A canvas that only keeps what is written on it. */
const paper = () => { const said = [], g = new Proxy({ measureText: (s) => ({ width: s.length * 20 }), fillText: (s, x, y) => said.push([s, x, y]) }, { get: (o, k) => o[k] ?? (() => {}), set: (o, k, v) => ((o[k] = v), true) }); return { g, said }; };

test('what the workers load is what the tool makes of the streets as they are now', () => {
  const all = placed(nav, READ);
  assert.ok(text(all) === fs.readFileSync(new URL('./boards-map.js', import.meta.url), 'utf8'), 'run node --import tsx tools/boards.mjs, then avenues.mjs');
  assert.ok(all.lost.length < 3, JSON.stringify(all.lost));
});

test('every one stands beside the road, in no house, near the place of its photograph and facing its drivers', () => {
  for (const [X, Z, a, half] of BOARDS) {
    const x = X / 10, z = Z / 10, [u, v] = way(a), [i, j] = piece(X, Z);
    for (const m of [-half / 100, 0, half / 100]) {
      const px = x - v * m, pz = z + u * m, f = FOLDERS.map((d) => inPublic(`${d}/c/${i}_${j}.bin`)).find((p) => fs.existsSync(p));
      assert.ok(kerb(px, pz) > 0.2, `${px}, ${pz} is ${kerb(px, pz)} from the lanes`);
      for (const h of houses(f, i, j)) assert.ok(!inside(px, pz, h.rings[0]), `${px}, ${pz} is in a house`);
    }
    const row = READ.find(([p, q, h]) => Math.hypot(p - x, q - z) < 75 && Math.sin((h * Math.PI) / 180) * u - Math.cos((h * Math.PI) / 180) * v > 0.8);
    assert.ok(row, `${x}, ${z}`);
    assert.ok(nav.nearest(x, z, 20, (e) => { const [, , p, q] = nav.at(e, onStreet(e, x, z)[1], 1), c = p * u + q * v; return (e.one ? c : Math.abs(c)) > 0.95; }), `nobody comes that way at ${x}, ${z}`);
  }
});

test('those over the lanes let a bus pass, hang over the road, and have their legs beside it', () => {
  let legs = 0;
  for (const [X, Z, a, up, left, right, panels, has = 3] of GANTRIES) {
    const x = X / 10, z = Z / 10, [u, v] = way(a);
    for (const [bit, m] of [[1, -left / 100], [2, right / 100]]) if (has & bit) (legs += up < 100), up || assert.ok(kerb(x - v * m, z + u * m) > 0.4, `leg at ${x}, ${z}: ${kerb(x - v * m, z + u * m)}`);
    for (const [mid, wide] of panels) assert.ok(kerb(x - (v * mid) / 100, z + (u * mid) / 100, up / 100) < 0 && wide >= 170, `${x}, ${z}`);
    panels.forEach(([mid, wide], k) => k && assert.ok(mid - wide / 2 > panels[k - 1][0] + panels[k - 1][1] / 2 - 1));
  }
  const low = PIECES.flatMap(([i, j]) => boards(i, j, () => 0)).filter((b) => b.key.startsWith('over'));
  assert.equal(low.length, GANTRIES.reduce((s, g) => s + g[6].length, 0)), assert.ok(Math.min(...low.map((b) => b.y - b.hh)) > 5.2);
  assert.equal(PIECES.flatMap(([i, j]) => walls(i, j)).length, legs * 4);
});

test('with one leg there is one, and Latin does not lie on the Greek', () => {
  const at = (has) => { const g = overhead([[(X0 + 5) * 10, (Z0 + 5) * 10, 0, 0, 500, 500, [[0, 300, [['Λ. Βουλιαγμένης', 'Vouliagmenis Ave.'], ['Ψυχικό']], [0]]], ...has]], [], 110, 480), { g: canvas, said } = paper(); for (const b of g.boards(0, 0, () => 0)) b.draw(canvas); return { walls: g.walls(0, 0).length, said }; };
  assert.deepEqual([at([]).walls, at([1]).walls, at([2]).walls], [8, 4, 4]);
  const { said } = at([]);
  assert.deepEqual(said.map(([s]) => s.replace('\u00a0', ' ')), ['Λ. Βουλιαγμένης', 'Vouliagmenis Ave.', 'Ψυχικό']);
  for (let k = 1; k < said.length; k++) assert.ok(said[k][2] - said[k - 1][2] > 28, JSON.stringify(said));
});

test('where a real one stands there is no worked-out one for the same drivers', () => {
  const gone = new Set(AWAY), old = workedOut();
  assert.ok(gone.size > 15 && AWAY.every((k) => old.some((o) => o.spot === k) && !(k in OVER) && !(k in WAYS)));
  for (const [X, Z, a, half] of [...BOARDS, ...GANTRIES]) for (const o of old) {
    const [u, v] = way(a), dx = o.x - X / 10, dz = o.z - Z / 10, far = half === HALF.s * 100 ? 38 : 145;
    if (!gone.has(o.spot) && o.u * u + o.v * v > 0.7) assert.ok(Math.abs(dx * u + dz * v) > far || Math.abs(dz * u - dx * v) > 28, `${o.spot} beside ${X / 10}, ${Z / 10}`);
  }
  assert.ok(ARROWS.length > 1000);
  const [x, z] = AWAY[0].split(' ').map(Number), ox = X0 + Math.floor((x - X0) / CHUNK) * CHUNK, oz = Z0 + Math.floor((z - Z0) / CHUNK) * CHUNK, sign = (kind) => [(x - ox) * 50, (z - oz) * 50, 0, [[kind, []]]], c = { ox, oz, s: {}, traffic: [sign(10), sign(7), [0, 0, 0, [[10, []]]]] };
  tend(c);
  assert.deepEqual(c.traffic.map((t) => t[3][0][0]), [7, 10]);
});

test('no tree stands before one, and the others stay', () => {
  const [X, Z, a] = BOARDS[0], [i, j] = piece(X, Z), ox = X0 + i * CHUNK, oz = Z0 + j * CHUNK, [u, v] = way(a), tree = (m, w) => [Math.round((X / 10 - ox - u * m - v * w) * 50), Math.round((Z / 10 - oz - v * m + u * w) * 50), 1, 100];
  const c = { ox, oz, s: { trees: Int16Array.from([...tree(12, 1), ...tree(12, 9), ...tree(-9, 0)]) } };
  tend(c);
  assert.deepEqual([...c.s.trees], [...tree(12, 9), ...tree(-9, 0)]);
});

test('they are high enough to walk under, point where they say, and are cheap', () => {
  for (const [, , , half, panels] of BOARDS) {
    const { all, top } = stack(half / 100, panels);
    assert.ok(all.at(-1).y - all.at(-1).hh > LOW - 0.01 && top < 5.6, `${top}`);
    for (const [ground, lines] of panels) assert.ok('bgwny'.includes(ground) && lines.every(([to, greek]) => ['', 'l', 'r', 'u', 'L', 'R'].includes(to) && greek));
  }
  assert.deepEqual([points(['b', [['r', 'Α'], ['r', 'Β']]]), points(['b', [['l', 'Α']]]), points(['b', [['l', 'Α'], ['r', 'Β']]]), points(['b', [['', 'Α']]])], [1, -1, 0, 0]);
  let quads = 0;
  const P = { box: () => (quads += 6), quad: () => quads++ };
  for (const [i, j] of PIECES) {
    const seen = new Set(), all = boards(i, j, () => 0);
    let pixels = 0;
    build(P, i, j, () => 0, false);
    for (const b of all) seen.has(b.key) || (seen.add(b.key), (pixels += b.w * b.h));
    assert.ok(pixels < 9e5, `${i} ${j}: ${pixels}`);
    // front and back of one with a point have it at the same end
    for (let k = 0; k + 1 < all.length; k++) if (all[k].pts) { const end = (b) => b.pts.find(([, h]) => h === 0)[0] * b.r[0]; if (all[k + 1].key === 'back') assert.equal(end(all[k]), end(all[k + 1])); }
  }
  assert.ok(quads < 4500, `${quads}`);
});
