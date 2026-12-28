// The streets as they really look underfoot (streets.js, tools/lines.mjs): that no line is painted where cars drive, that lines and slabs only change where a street says so, and that Thessaloniki stays as it is.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { CHUNK, X0, Z0 } from '../../tools/geo.mjs';
import { everything } from '../../tools/dividers.mjs';
import { open, Town } from '../../tools/halfup.mjs';
import { streets as made } from '../../tools/lines.mjs';
import { GROUND } from '#ground';
import { STREETS } from '../cities/athens/lines-map.js';
import { stones, yellow } from './kerbs.js';
import { paving, turns } from './paving.js';
import { BIT, BLUE, GREEN, guided, lines, painted, paved, sorted, street } from './streets.js';

const nav = everything(), town = new Town(), Q = 1 / 50;
const piece = (x, z) => { const i = Math.floor((x - X0) / CHUNK), j = Math.floor((z - Z0) / CHUNK), c = open(town.files.get(`${i}_${j}`)[0]); (c.ox = X0 + i * CHUNK), (c.oz = Z0 + j * CHUNK); return c; };
const marks = (c) => Array.from({ length: (c.s.mark || []).length / 6 }, (_, k) => { const [ax, az, bx, bz, w, type] = c.s.mark.subarray(k * 6, k * 6 + 6); return { ax: c.ox + ax * Q, az: c.oz + az * Q, bx: c.ox + bx * Q, bz: c.oz + bz * Q, x: c.ox + ((ax + bx) * Q) / 2, z: c.oz + ((az + bz) * Q) / 2, l: Math.hypot(bx - ax, bz - az) * Q, w, type }; });
const both = (x, z) => { const c = piece(x, z), was = marks(c); lines(c, c.ox, c.oz); return { c, was, now: marks(c) }; };
const with_ = (bit, one = 1) => STREETS.filter((s) => ((s[0] / bit) & (bit === BIT.wear || bit === BIT.middle ? 3 : 1)) === one).map((s) => [s[3] / 10 + s[5] / 20, s[4] / 10 + s[6] / 20]);
const PLACES = [[-650, -3000], [-900, -2500], [-250, -2600], [-60, -400], [1500, -1350], [0, -1480], [-300, -620], [900, 0], [-1000, -600], [-700, 900]];

test('what tools/lines.mjs wrote belongs to the streets as they are: if not, run it again', () => assert.deepEqual(STREETS, made(nav)));

test('no line that comes with it is painted under the wheels: not nearer to the middle of a lane than the wheels of a cab', () => {
  let more = 0;
  for (const [x, z] of [...PLACES, ...with_(BIT.lanes).slice(0, 12), ...with_(BIT.blue), ...with_(BIT.solid).slice(0, 8)]) {
    const { was, now } = both(x, z), old = new Set(was.map((m) => `${m.x.toFixed(1)} ${m.z.toFixed(1)}`));
    for (const m of now) {
      if (m.w > 16 || m.type & GREEN || old.has(`${m.x.toFixed(1)} ${m.z.toFixed(1)}`)) continue;
      const at = nav.nearest(m.x, m.z, 12, (e) => { if (e.cls > 5) return false; const s = nav.nearest(m.x, m.z, 14, (o) => o === e)?.s; if (s === undefined) return false; const [, , u, v] = nav.at(e, s, 1); return Math.abs(u * (m.bx - m.ax) + v * (m.bz - m.az)) / m.l > 0.96; });
      if (!at) continue;
      const [px, pz, u, v] = nav.at(at.e, at.s, 1), off = (m.z - pz) * u - (m.x - px) * v, gap = Math.min(...at.e.fwd.map((o) => Math.abs(off - o)), ...at.e.bwd.map((o) => Math.abs(off + o)));
      more++;
      assert.ok(gap > 0.8, `${m.x.toFixed(1)}, ${m.z.toFixed(1)} on ${nav.names[at.e.name]}: ${gap.toFixed(2)} m from the middle of a lane`);
    }
  }
  assert.ok(more > 200, `${more}`);
});

test('the middle line is a double one or gone where photographs say so, and dashes grow together without running over a zebra', () => {
  let double = 0, bare = 0;
  for (const [x, z] of with_(BIT.middle).slice(0, 8)) {
    const { was, now } = both(x, z);
    for (const m of now) if (m.w === 10 && !(m.type & BLUE)) double += m.l;
    const bars = was.filter((m) => m.w === 50), solid = now.filter((m) => m.w === 10);
    for (const m of solid) for (const b of bars) assert.ok(Math.hypot(m.bx - b.x, m.bz - b.z) > 1 && Math.hypot(m.ax - b.x, m.az - b.z) > 1, `${m.x} ${m.z}`);
  }
  for (const [x, z] of with_(BIT.middle, 2).slice(0, 12)) { const { was, now } = both(x, z), thin = (l) => l.filter((m) => m.type % 4 === 0 && m.w <= 13).length; assert.ok(thin(now) <= thin(was)); bare += thin(was) - thin(now); }
  assert.ok(double > 300 && bare > 30, `${double} ${bare}`);
});

test('the kerbs round the islands of the avenues are yellow, and those along the pavements as they were', () => {
  let more = 0;
  for (const [x, z] of with_(BIT.island).slice(0, 30)) {
    const c = piece(x, z), was = yellow(c), now = yellow(c, painted(c));
    stones(c).forEach((s, k) => { if (was[k] === now[k]) return; more++; const at = street(c.ox + s.ax + (s.dx * s.l) / 2, c.oz + s.az + (s.dz * s.l) / 2, 1, s.dx, s.dz); assert.ok(at.off < 0 && at.f & BIT.island); });
  }
  assert.ok(more > 100, `${more}`);
});

test('red slabs on Πατησίων, pale ones on Βασιλέως Κωνσταντίνου, bands on Σταδίου, and nothing new elsewhere', () => {
  const beside = (name, side = 1) => nav.edges.filter((e) => e && e.len > 30 && nav.names[e.name]?.[0] === name && e.cls <= 2 && Math.hypot(...e.pts[0]) < 2500).map((e) => { const [x, z, u, v] = nav.at(e, e.len / 2, 1); return paved(x - v * (e.hw + 1.2) * side, z + u * (e.hw + 1.2) * side); });
  const share = (name, kind) => { const l = beside(name); return l.filter((k) => k === kind).length / l.length; };
  assert.ok(share('Πατησίων', 1) > 0.8 && share('Βασιλέως Κωνσταντίνου', 2) > 0.6 && share('Σταδίου', 3) > 0.6, [share('Πατησίων', 1), share('Βασιλέως Κωνσταντίνου', 2), share('Σταδίου', 3)].join());
  assert.equal(paved(-5000, 9000), 0);
  assert.equal(guided(-5000, 9000), undefined);
});

test('pavements keep every triangle where it was, and only get corners of their own where two kinds meet', () => {
  for (const [x, z] of PLACES) {
    const c = piece(x, z), P = c.s.walkP, I = c.s.walkI, { from, kind, index } = sorted(P, I, c.ox, c.oz);
    assert.equal(index.length, I.length);
    index.forEach((v, k) => { assert.equal(from[v], I[k]); assert.equal(kind[v], kind[index[k - (k % 3)]]); });
    assert.ok(from.length < P.length / 2 * 2.2);
    paving(c, c.ox, c.oz, turns(P, I));
  }
});

test('a city that says nothing about its streets keeps them as the map has them', async () => {
  const said = GROUND.streets;
  GROUND.streets = undefined;
  try {
    const { was, now, c } = both(-650, -3000);
    assert.deepEqual(now, was);
    assert.equal(sorted(c.s.walkP, c.s.walkI, c.ox, c.oz).from.length, c.s.walkP.length / 2);
    assert.equal(guided(-650, -3000), undefined);
    const { street } = await import('./streets.js?new'); // as in Thessaloniki, where no city with streets has been there before
    assert.equal(street(-650, -3000, 5), null);
    assert.ok(!yellow(c, painted(c)).some((v, k) => v !== yellow(c)[k]));
  } finally { GROUND.streets = said; }
});
