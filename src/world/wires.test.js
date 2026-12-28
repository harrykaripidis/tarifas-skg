// Nothing of what hangs over the streets or lies beside them may be on the road itself: the wires of the trolleybuses at the bridges, and the kerbs at the underpasses.
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import test from 'node:test';
import { CHUNK, X0, Z0 } from '../../tools/geo.mjs';
import { everything } from '../../tools/dividers.mjs';
import { open } from '../../tools/halfup.mjs';
import { FOLDERS, inPublic } from '../../tools/whole.mjs';
import { liftAt, onStreet } from '../game/decks.js';
import { LOW, wireAt } from './wires.js';

const nav = everything(), Q = 1 / 50, SLAB = 0.9, files = new Map();
for (const f of FOLDERS) for (const n of readdirSync(inPublic(`${f}/c`))) if (!files.has(n)) files.set(n, `${f}/c/${n}`);
const at = (n) => { const [i, j] = n.slice(0, -4).split('_').map(Number); return [X0 + i * CHUNK, Z0 + j * CHUNK]; };
/** How high the road of a bridge is over x, z, or null. */
const over = (x, z) => nav.decks.near(x, z)?.map((e) => { const [d, s] = onStreet(e, x, z); return d < e.hw + 0.65 ? liftAt(e, s) : 0; }).find((up) => up > 1) ?? null;

test('the wires of the trolleybuses hang under the bridges and not on them', () => {
  let under = 0, n = 0;
  for (const [name, file] of files) {
    const { s: { wires: W = [] } } = open(inPublic(file)), [ox, oz] = at(name);
    for (let k = 0; k < W.length; k += 6, n++) {
      const [a, b] = [k, k + 3].map((q) => { const x = ox + W[q] * Q, z = oz + W[q + 1] * Q; return [x, z, wireAt(x, z, W[q + 2] / 10)]; }), l = Math.hypot(b[0] - a[0], b[1] - a[1]), p = (d) => a.map((v, q) => v + ((b[q] - v) * d) / (l || 1));
      for (let d = 0; d <= l; d += 0.5) { const [x, z, h] = p(d), up = over(x, z); if (up !== null) under++, assert.ok(h < up - SLAB, `${x.toFixed()}, ${z.toFixed()}: a wire at ${h.toFixed(1)} m, the bridge at ${up.toFixed(1)} m. See \`under\` in ground.js`); }
    }
  }
  assert.ok(n > 30000 && under > 100, `${under} places under a bridge, ${n} wires`);
  assert.deepEqual([wireAt(0, 0, 5.6), wireAt(-2600, -2902, 5.6), wireAt(-2600, -2902, 3)], [5.6, LOW, 3]);
});

test('no kerb of a piece with a bridge or an underpass has asphalt on both sides', () => {
  const stray = [];
  let all = 0;
  for (const [name, file] of files) {
    if (!file.startsWith('levels')) continue;
    const { s: { kerb: K = [], asphaltP: P = [], asphaltI: I = [] } } = open(inPublic(file)), [ox, oz] = at(name), grid = new Map(), C = 200, cell = (u, v) => u * 1000 + v;
    for (let k = 0; k < I.length; k += 3) {
      const t = [0, 1, 2].map((q) => [P[I[k + q] * 2], P[I[k + q] * 2 + 1]]), [u0, u1, v0, v1] = [0, 1].flatMap((q) => [Math.min(...t.map((p) => p[q])), Math.max(...t.map((p) => p[q]))]).map((v) => Math.floor(v / C));
      for (let u = u0; u <= u1; u++) for (let v = v0; v <= v1; v++) (grid.get(cell(u, v)) ?? grid.set(cell(u, v), []).get(cell(u, v))).push(t);
    }
    const road = (x, z) => grid.get(cell(Math.floor(x / C), Math.floor(z / C)))?.some((t) => { const turns = t.map((p, q) => { const o = t[(q + 1) % 3]; return (o[0] - p[0]) * (z - p[1]) - (o[1] - p[1]) * (x - p[0]); }); return turns.every((v) => v >= 0) || turns.every((v) => v <= 0); });
    for (let k = 0; k < K.length; k += 4) {
      const [a, b, c, d] = K.slice(k, k + 4), l = Math.hypot(c - a, d - b), x = (a + c) / 2, z = (b + d) / 2, n = [-(d - b) / l, (c - a) / l];
      if (l < 3) continue;
      all += l * Q;
      if ([4, 12, 25].every((o) => road(x + n[0] * o, z + n[1] * o) && road(x - n[0] * o, z - n[1] * o))) stray.push([+(ox + x * Q).toFixed(1), +(oz + z * Q).toFixed(1), +(l * Q).toFixed(1), name]);
    }
  }
  const metres = stray.reduce((n, s) => n + s[2], 0);
  assert.ok(all > 20000 && metres < 10, `${metres.toFixed()} of ${all.toFixed()} m: ${JSON.stringify(stray.slice(0, 5))}. Run node tools/levels.mjs --again`);
});
