// The squares in the middle of Larissa and the streets round them where nobody drives. The map knows the big one as grass with a path across; it is paved, with a dozen raised beds. One of the `sites` in ground.js: what
// is paved goes into the ground of the pieces and all else into their props, so nothing here is a draw call or a picture of its own. Where everything is: squares-plan.js.
import earcut from 'earcut';
import { CELL, CHUNK, rnd, X0, Z0 } from '../../../tools/geo.mjs';
import { bound, HEDGE, here, lay, layer, meets, PIC, put, split } from '../../world/grounds.js';
import { PAVED } from '../../world/slabs.js';
import { KIOSKS, ROOFS, SQUARES, STREETS } from './squares-plan.js';

const Q = 1 / 50, KERB = 0.14, hyp = Math.hypot, TAU = Math.PI * 2;
const PLAIN = 0, SLATS = 13, GLOBE = 14, BIN = 7, PLANE = 5, BUSH = 6;
const LAWN = ['grass', 'forest', 'ground', 'ped'], FROM = [...LAWN, ...PAVED], IRON = 0x22272a, WOOD = 0x6b4a33, GRANITE = 0x8b8a86, FLOWERS = [0xc23b4a, 0xe8e2ef, 0xd9a13a];
const all = Object.values(SQUARES);
const pairs = (flat) => Array.from({ length: flat.length / 2 }, (_, k) => [flat[k * 2], flat[k * 2 + 1]]);
export const within = (ring, x, z) => ring.reduce((odd, a, i) => { const b = ring[(i + 1) % ring.length]; return a[1] > z !== b[1] > z && x < ((b[0] - a[0]) * (z - a[1])) / (b[1] - a[1]) + a[0] ? !odd : odd; }, false);
const cross = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
/** A ring as triangles: `lay` takes nothing hollow. */
const ears = (ring) => { const I = earcut(ring.flat()); return Array.from({ length: I.length / 3 }, (_, k) => [0, 1, 2].flatMap((e) => ring[I[k * 3 + e]])); };
const turned = (flat) => { const R = pairs(flat); return R.reduce((s, a, k) => s + cross([0, 0], a, R[(k + 1) % R.length]), 0) > 0 ? R : R.reverse(); };
/** The stretches of a line: where each begins and ends, how long it is and which way it goes. */
const legs = (flat) => pairs(flat).slice(1).map((b, k) => { const a = [flat[k * 2], flat[k * 2 + 1]], l = hyp(b[0] - a[0], b[1] - a[1]); return { a, b, l, r: [(b[0] - a[0]) / l, (b[1] - a[1]) / l] }; });
/** A band along a line as one flat piece for each stretch, cut at the corners so that they neither gape nor overlap. */
const band = (half, flat) => {
  const L = legs(flat), at = (k) => { const e = L[k - 1] || L[k], f = L[k] || e, n = [-(e.r[1] + f.r[1]), e.r[0] + f.r[0]], s = (2 * half) / (n[0] ** 2 + n[1] ** 2); return [n[0] * s, n[1] * s]; };
  return L.map(({ a, b }, k) => { const m = at(k), n = at(k + 1); return [a[0] + m[0], a[1] + m[1], b[0] + n[0], b[1] + n[1], b[0] - n[0], b[1] - n[1], a[0] - m[0], a[1] - m[1]]; });
};
/** Places along a line, so far beside it, now on one side and now on the other. */
const along = (flat, every, off) => legs(flat).flatMap(({ a, l, r }, leg) => Array.from({ length: Math.max(1, Math.round(l / every)) }, (_, k, n = Math.max(1, Math.round(l / every))) => { const u = (l * (k + 0.5)) / n, o = (k + leg) % 2 ? off : -off; return [a[0] + r[0] * u - r[1] * o, a[1] + r[1] * u + r[0] * o, r]; }));

const beds = all.flatMap((s) => s.beds.map((b) => ({ ...b, ring: turned(b.ring) })));
const lawns = all.flatMap((s) => (s.lawns || []).map(turned)), GREEN = [...beds.map((b) => b.ring), ...lawns];
const blocks = all.flatMap((s) => [...s.blocks, ...(s.lifts || []).map(([high, stone, ...ring]) => [high, stone, false, ...ring])].map(([high, stone, rough, ...ring]) => ({ high, stone, rough, ring: turned(ring) })));
const roofs = ROOFS.map(turned);
/** How far a place is from the sides of a ring. */
const edge = (ring, x, z) => Math.min(...ring.map((a, k) => { const b = ring[(k + 1) % ring.length], d = [b[0] - a[0], b[1] - a[1]], t = Math.max(0, Math.min(1, ((x - a[0]) * d[0] + (z - a[1]) * d[1]) / (d[0] ** 2 + d[1] ** 2))); return hyp(a[0] + d[0] * t - x, a[1] + d[1] * t - z); }));
const clear = (x, z, r) => ![...GREEN, ...blocks.map((b) => b.ring), ...roofs].some((ring) => within(ring, x, z) || edge(ring, x, z) < r);

/** Benches and what else has a place of its own, [x, z, ...]. A bench has its back to the bed it stands at. */
export const BENCHES = all.flatMap((s) => s.benches.map(([x, z]) => {
  if (s.hub) return [x, z, Math.atan2(s.hub[1] - z, s.hub[0] - x), !!s.hub];
  const near = beds.map((b) => b.ring).sort((a, b) => edge(a, x, z) - edge(b, x, z))[0], side = near.map((a, k) => [a, near[(k + 1) % near.length]]).sort((p, q) => edge(p, x, z) - edge(q, x, z))[0], d = [side[1][0] - side[0][0], side[1][1] - side[0][1]];
  return [x, z, Math.atan2(-d[0], d[1]), false];
})).map(([x, z, h, iron]) => { for (let k = 0; k < 8 && !clear(x, z, 0.55); k++) (x += Math.cos(h) * 0.2), (z += Math.sin(h) * 0.2); return [x, z, h, iron]; });
const boxes = all.flatMap((s) => s.boxes), busts = all.flatMap((s) => s.busts), parasols = all.flatMap((s) => s.parasols);
const BUSY = [...BENCHES, ...boxes, ...busts, ...parasols];
export const LAMPS = all.flatMap((s) => s.lamps.ways.flatMap((w) => along(w, s.lamps.every, s.lamps.off)).map((l) => [...l, s.lamps.sort])).filter(([x, z], k, L) => clear(x, z, 0.4) && !BUSY.some((b) => hyp(b[0] - x, b[1] - z) < 1.6) && !KIOSKS.some((b) => hyp(b[0] - x, b[1] - z) < 3.4) && !L.slice(0, k).some((m) => hyp(m[0] - x, m[1] - z) < 7));
/** Trees: those that somebody counted, and in the beds as many as have room. The photographs show old planes whose crowns meet over the paving, with evergreens between them, but not where each stands. One large crown costs
 *  the card no more than a small one, so there are few, and they are large. [x, z, kind, size] */
const old = (x, z) => 165 + 40 * rnd(x, z, 3);
export const TREES = all.flatMap((s) => s.trees).map(([x, z, kind, size]) => [x, z, kind, size ?? (kind === PLANE ? old(x, z) : 100 + 30 * rnd(x, z, 3))]);
const PITS = TREES.filter(([x, z]) => clear(x, z, 1)).map(([x, z]) => [x - 0.8, z - 0.8, x + 0.8, z - 0.8, x + 0.8, z + 0.8, x - 0.8, z + 0.8]);
for (const { ring, open, shrubs, rough } of beds) {
  const [x0, z0, x1, z1] = bound(ring.flat());
  if (shrubs) for (let x = x0; x < x1; x += shrubs) for (let z = z0; z < z1; z += shrubs) { const p = [x + rnd(x, z, 5), z + rnd(x, z, 6)]; if (within(ring, ...p) && edge(ring, ...p) > 0.75) TREES.push([...p, BUSH, 80 + 60 * rnd(x, z, 7)]); }
  if (open || rough) continue;
  const plant = (every, apart, seed, what) => {
    for (let x = x0 + 1; x < x1; x += every) for (let z = z0 + 1; z < z1; z += every) {
      const p = [x + (every - 1) * rnd(x, z, seed), z + (every - 1) * rnd(x, z, seed + 1)];
      if (within(ring, ...p) && edge(ring, ...p) > 1.2 && !TREES.some((t) => t[2] !== BUSH && hyp(t[0] - p[0], t[1] - p[1]) < apart)) TREES.push([...p, ...what(...p)]);
    }
  };
  plant(4, 8.2, 1, (x, z) => [PLANE, old(x, z)]);
  plant(4.4, 4.4, 11, (x, z) => { const q = rnd(x, z, 4); return q < 0.6 ? [8, 105 + 45 * rnd(x, z, 3)] : q < 0.8 ? [2, 110 + 40 * rnd(x, z, 3)] : [3, 105 + 40 * rnd(x, z, 3)]; });
  plant(7.6, 0, 8, (x, z) => [BUSH, 90 + 50 * rnd(x, z, 10)]);
}
for (const [x, z, , , kind] of boxes) TREES.push([x, z, kind, 48]);

const PAINT = all.map((s) => ({
  own: pairs(s.own), b: bound(s.base.flatMap((p) => p.slice(1))),
  base: s.base, list: s.over.map(([what, ...p]) => [what, FROM, p]).concat(s.bands.flatMap(([what, half, ...line], k) => band(half, line).map((p) => [what, k >= s.bands.length - (s.through || 0) ? [...FROM, 'walk'] : FROM, p])),
    s.ladder ? along(s.ladder[0], s.ladder[1], 0).map(([x, z, r]) => ['marble', FROM, band(0.09, [x + r[1] * s.ladder[2], z - r[0] * s.ladder[2], x - r[1] * s.ladder[2], z + r[0] * s.ladder[2]])[0]]) : []),
}));
const ROADS = STREETS.flatMap((line) => legs(line).map(({ a, b, r }, k) => { const p = band(9, [...a, ...b])[0]; return { b: bound(p), field: p, doors: band(7, [...a, ...b])[0], bands: [-2.1, 2.1].map((o) => { const m = [-r[1] * o, r[0] * o]; return band(0.17, [a[0] + m[0], a[1] + m[1], b[0] + m[0], b[1] + m[1]])[0]; }) }; }));

const area = (p) => Math.abs(p.reduce((s, a, k) => s + cross([0, 0], a, p[(k + 1) % p.length]), 0)) / 2, GONE = 'gone';
/** Whether any of a street is in a convex piece. */
const street = (c, R) => ['asphalt', 'walk', 'water'].some((l) => { const P = c.s[l + 'P'], I = c.s[l + 'I'] || []; for (let k = 0; k < I.length; k += 3) { const t = [0, 1, 2].map((e) => [P[I[k + e] * 2], P[I[k + e] * 2 + 1]]); if (![0, 1].some((m) => Math.max(...t.map((p) => p[m])) <= Math.min(...R.map((p) => p[m])) || Math.min(...t.map((p) => p[m])) >= Math.max(...R.map((p) => p[m]))) && split(t, R)[0]) return true; } return false; });
/** Lays the first of the stones. The map has hundreds of slivers where its paths and lawns met, and every band would cut each of them again: where nothing but those lies in a square, two halves of it take their place, or else the same is tried with its quarters. */
function first(c, ox, oz, what, poly, size = CELL, [x0, z0, x1, z1] = bound(poly), R = turned(poly)) {
  for (let x = Math.max(ox, Math.floor(x0 / size) * size); x < Math.min(ox + CHUNK, x1); x += size) for (let z = Math.max(oz, Math.floor(z0 / size) * size); z < Math.min(oz + CHUNK, z1); z += size) {
    const whole = split([[x, z], [x + size, z], [x + size, z + size], [x, z + size]], R)[0];
    if (!whole || area(whole) < 0.01) continue;
    lay(c, ox, oz, GONE, FROM, whole.flat());
    const P = c.s[GONE + 'P'], I = c.s[GONE + 'I'] || [], old = Array.from({ length: I.length / 3 }, (_, k) => [0, 1, 2].map((e) => [P[I[k * 3 + e] * 2], P[I[k * 3 + e] * 2 + 1]]));
    delete c.s[GONE + 'P'], delete c.s[GONE + 'I'];
    if (!street(c, whole.map(([a, b]) => [(a - ox) / Q, (b - oz) / Q]))) {
      const halves = [[[x, z], [x + size, z], [x, z + size]], [[x + size, z], [x + size, z + size], [x, z + size]]].map((t) => split(t, R)[0]).filter(Boolean); // along the line where the ground bends: `makeHeight` in tools/geo.mjs
      put(c, what, halves.flatMap((h) => h.slice(2).map((p, k) => [h[0], p, h[k + 1]].map(([a, b]) => [(a - ox) / Q, (b - oz) / Q]))));
    } else { put(c, what, old); if (size > 4 && old.length > 8) first(c, ox, oz, what, whole.flat(), size / 2, [x, z, x + size, z + size]); }
  }
}

/** Changes a piece of the map as it comes in. */
export function tend(c, i, j, fine) {
  const ox = X0 + i * CHUNK, oz = Z0 + j * CHUNK, on = (p) => meets(bound(p), ox, oz);
  for (const { b, field, doors, bands } of ROADS) if (meets(b, ox, oz)) {
    lay(c, ox, oz, 'sett', ['ped'], field), lay(c, ox, oz, 'stone', ['ground'], doors); // the map's paving ends a few metres before the houses
    for (const p of bands) lay(c, ox, oz, 'marble', ['sett'], p);
  }
  const mine = PAINT.filter((s) => meets(s.b, ox, oz));
  if (!mine.length) return;
  for (const { base } of mine) for (const [what, ...p] of base) if (on(p)) first(c, ox, oz, what, p);
  for (const { list } of mine) for (const [what, from, p] of list) if (on(p)) lay(c, ox, oz, what, from, p);
  for (const ring of GREEN) if (on(ring.flat())) for (const t of ears(ring)) lay(c, ox, oz, 'grass', FROM, t);
  for (const p of PITS) if (on(p)) lay(c, ox, oz, 'forest', FROM, p); // dark soil
  const free = (x, z) => !mine.some((s) => within(s.own, x, z)) && !GREEN.some((r) => within(r, x, z));
  for (const l of ['trees', 'stuff', 'lamps']) { // four numbers each, the place first
    const T = c.s[l];
    if (T) c.s[l] = T.filter((_, k) => { const n = k - (k % 4); return free(ox + T[n] * Q, oz + T[n + 1] * Q); });
  }
  const add = (l, list) => { if (list.length) c.s[l] = Int16Array.from([...(c.s[l] || []), ...list.flat()]); }, at = (x, z) => [Math.round((x - ox) / Q), Math.round((z - oz) / Q)];
  const grown = TREES.filter(([x, z, kind]) => here(x, z, ox, oz) && (fine || kind !== BUSH)).map(([x, z, kind, size]) => [...at(x, z), kind, Math.round(size)]);
  if (grown.length) c.rooted = new Set([...(c.rooted || []), ...grown.map(([x, z]) => `${x},${z}`)]);
  add('trees', grown), add('stuff', LAMPS.filter((_, k) => k % 3 === 1).map(([x, z, r]) => [x + r[0] * 0.9, z + r[1] * 0.9, r]).filter(([x, z]) => here(x, z, ox, oz) && clear(x, z, 0.4)).map(([x, z, r]) => [...at(x, z), Math.round(Math.atan2(r[1], r[0]) * 1000), BIN]));
}

const half = ([a, b]) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], sides = (ring) => ring.map((a, k) => [a, ring[(k + 1) % ring.length]]);
const upright = ([x, z, , , whole]) => { const s = whole ? 0.8 : 0.45; return sides([[x - s, z - s], [x + s, z - s], [x + s, z + s], [x - s, z + s]]); };
/** What stops a cab: [ax, az, bx, bz]. */
export function walls(i, j) {
  const ox = X0 + i * CHUNK, oz = Z0 + j * CHUNK;
  return [...beds.flatMap((b) => sides(b.ring)), ...blocks.flatMap((b) => sides(b.ring)), ...roofs.flatMap(sides), ...busts.flatMap(upright)].filter((s) => here(...half(s), ox, oz)).map((s) => s.flat());
}

/** Everything that is built, as `build` in ../thessaloniki/centre.js. */
export function build(P, i, j, H, fine) {
  const ox = X0 + i * CHUNK, oz = Z0 + j * CHUNK, glows = [], spots = [];
  if (!all.some((s) => meets(bound(s.own), ox, oz))) return { glows, spots };
  const mine = (x, z) => here(x, z, ox, oz), ground = (x, z) => H(x, z) + KERB;
  /** A long thing beside a line, from o0 on its outer side to o1, both to the right of it, and from v0 to v1 over the ground. */
  const run = (a, b, o0, o1, v0, v1, col, pic = PLAIN, back = fine) => {
    const l = hyp(b[0] - a[0], b[1] - a[1]), r = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], n = [r[1], -r[0]], N = Math.max(1, Math.ceil(l / 9));
    for (let k = 0; k < N; k++) {
      const p = (t, o, v) => { const x = a[0] + r[0] * l * t, z = a[1] + r[1] * l * t; return [x + n[0] * o - ox, ground(x, z) + v, z + n[1] * o - oz]; }, t0 = k / N, t1 = (k + 1) / N, u = l / N / 1.4;
      P.quad(p(t1, o0, v0), p(t0, o0, v0), p(t0, o0, v1), p(t1, o0, v1), [n[0], 0, n[1]], pic, col, u, Math.min(1, (v1 - v0) / 1.4)), P.quad(p(t1, o0, v1), p(t0, o0, v1), p(t0, o1, v1), p(t1, o1, v1), [0, 1, 0], pic, col, u, Math.min(1, (o0 - o1) / 1.4));
      if (back) P.quad(p(t0, o1, v0), p(t1, o1, v0), p(t1, o1, v1), p(t0, o1, v1), [-n[0], 0, -n[1]], pic, col, u, Math.min(1, (v1 - v0) / 1.4));
    }
  };
  /** Something round: [height, radius] from its foot up. */
  const turn = (x, z, shape, col, n = fine ? 8 : 5, pic = PLAIN, y = ground(x, z)) => {
    for (let e = 1; e < shape.length; e++) for (let k = 0; k < n; k++) {
      const [[h0, r0], [h1, r1]] = [shape[e - 1], shape[e]], [a, b] = [k, k + 1].map((q) => (q / n) * TAU), p = (t, r, h) => [x - ox + Math.cos(t) * r, y + h, z - oz + Math.sin(t) * r], s = hyp(h1 - h0, r1 - r0) || 1, out = (h1 - h0) / s, m = (a + b) / 2;
      P.quad(p(b, r0, h0), p(a, r0, h0), p(a, r1, h1), p(b, r1, h1), [Math.cos(m) * out, (r0 - r1) / s, Math.sin(m) * out], pic, col);
    }
  };
  /** Boxes that belong together: so far ahead of the middle and to its right, and over the ground; half their sizes, and how high. */
  const set = (x, z, h) => { const f = [Math.cos(h), Math.sin(h)], r = [-f[1], f[0]], y = ground(x, z); return (u, v, up, hu, hv, high, col, pic = PLAIN) => P.box([x - ox + f[0] * u + r[0] * v, y + up, z - oz + f[1] * u + r[1] * v], f, r, hu, hv, high, pic, col); };

  for (const [n, { ring, high, stone, hedge, rough, wood, seats }] of beds.entries()) for (const side of sides(ring)) {
    const [a, b] = side, l = hyp(b[0] - a[0], b[1] - a[1]);
    if (!mine(...half(side)) || l < 0.3) continue;
    run(a, b, 0, -0.34, -0.3, high, stone, rough ? layer(PIC.ashlar, fine) : PLAIN);
    if (hedge && l > 2.2) {
      const t = 0.7 / l, on = (u) => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];
      run(on(t), on(1 - t), -0.42, -1, 0, high + hedge, 0xffffff, layer(HEDGE, fine));
      if (fine && wood && l > 5 && n % 3 === 0) run(on(t), on(1 - t), -1.1, -1.5, 0, 0.3, FLOWERS[n % FLOWERS.length], 7);
    }
    if (seats && l > seats) for (let u = seats / 2; u < l - 1.5; u += seats) { // seats of wood on the wall itself
      const x = a[0] + ((b[0] - a[0]) * u) / l, z = a[1] + ((b[1] - a[1]) * u) / l, box = set(x, z, Math.atan2(-(b[0] - a[0]), b[1] - a[1]));
      box(-0.08, 0, high, 0.27, 0.95, 0.07, WOOD);
    }
  }
  for (const { high, stone, rough, ring } of blocks) {
    if (!mine(...half([ring[0], ring[2]]))) continue;
    const pic = rough ? layer(PIC.ashlar, fine) : PLAIN, top = Math.max(...ring.map(([x, z]) => ground(x, z))) + high, p = ring.map(([x, z]) => [x - ox, top, z - oz]);
    for (const [a, b] of sides(ring)) { const l = hyp(b[0] - a[0], b[1] - a[1]); P.quad([b[0] - ox, top - high - 0.6, b[1] - oz], [a[0] - ox, top - high - 0.6, a[1] - oz], [a[0] - ox, top, a[1] - oz], [b[0] - ox, top, b[1] - oz], [(b[1] - a[1]) / l, 0, -(b[0] - a[0]) / l], pic, stone, l / 1.6, (high + 0.6) / 1.6); }
    P.quad(p[3], p[2], p[1], p[0], [0, 1, 0], PLAIN, rough ? 0xa3947d : 0xb9b5aa);
  }
  for (const ring of roofs) {
    const S = sides(ring), long = S.findIndex(([a, b]) => hyp(b[0] - a[0], b[1] - a[1]) === Math.max(...S.map(([p, q]) => hyp(q[0] - p[0], q[1] - p[1])))), [a, b, c, d] = [0, 1, 2, 3].map((k) => ring[(long + k) % 4]), l = hyp(b[0] - a[0], b[1] - a[1]), n = Math.round(l / 4.4);
    const on = (u, v) => [0, 1].map((m) => a[m] + (b[m] - a[m]) * u + ((d[m] - a[m]) * (1 - u) + (c[m] - b[m]) * u) * v), h = Math.atan2(b[1] - a[1], b[0] - a[0]);
    for (let k = 0; k < n; k++) {
      if (!mine(...on((k + 0.5) / n, 0.5))) continue;
      const p = (u, v, up) => { const [x, z] = on(u, v); return [x - ox, ground(x, z) + up, z - oz]; }, [u0, u1] = [k / n, (k + 1) / n], out = [Math.sin(h), 0, -Math.cos(h)], back = out.map((v) => -v), cream = 0xeee8da;
      P.quad(p(u1, 0, 2.55), p(u0, 0, 2.55), p(u0, 0.5, 3.3), p(u1, 0.5, 3.3), [out[0] * 0.3, 0.95, out[2] * 0.3], PLAIN, cream), P.quad(p(u1, 0.5, 3.3), p(u0, 0.5, 3.3), p(u0, 1, 2.55), p(u1, 1, 2.55), [back[0] * 0.3, 0.95, back[2] * 0.3], PLAIN, cream);
      P.quad(p(u0, 0, 2.54), p(u1, 0, 2.54), p(u1, 0.5, 3.29), p(u0, 0.5, 3.29), [0, -1, 0], PLAIN, 0xcfc8b8), P.quad(p(u0, 0.5, 3.29), p(u1, 0.5, 3.29), p(u1, 1, 2.54), p(u0, 1, 2.54), [0, -1, 0], PLAIN, 0xcfc8b8);
      run(on(u0, 0), on(u1, 0), 0, -0.03, 2.25, 2.56, cream, PLAIN, true), run(on(u1, 1), on(u0, 1), 0, -0.03, 2.25, 2.56, cream, PLAIN, true);
      for (const v of [0.02, 0.98]) set(...on(u0, v), h)(0, 0, 0, 0.04, 0.04, 2.5, IRON);
      for (const v of [0.26, 0.74]) for (const e of fine ? [0.27, 0.73] : [0.5]) {
        const box = set(...on(u0 + (u1 - u0) * e, v), h);
        box(0, 0, 0.7, 0.36, 0.36, 0.04, 0x5b4433), box(0, 0, 0, 0.05, 0.05, 0.7, IRON);
        if (fine) for (const s of [-0.66, 0.66]) box(s, 0, 0, 0.21, 0.21, s > 0 ? 0.45 : 0.82, 0x44484a);
      }
      const [x, z] = on((u0 + u1) / 2, 0.5);
      spots.push(x, z, 2.2);
      if (k % 3 === 1) glows.push(x - ox, ground(x, z) + 2.6, z - oz, 7, 2.6, 1.9, 1.1);
    }
  }
  for (const [x, z, h, iron] of BENCHES) if (mine(x, z)) {
    const box = set(x, z, h);
    if (iron) { box(0, 0, 0.4, 0.22, 0.85, 0.05, 0x8d6b4a, SLATS), box(-0.24, 0, 0.55, 0.03, 0.85, 0.4, 0x8d6b4a, SLATS); for (const v of [-0.65, 0.65]) box(0, v, 0, 0.2, 0.04, 0.4, IRON); }
    else { for (const v of [-0.8, 0.8]) box(0, v, 0, 0.3, 0.2, 0.52, GRANITE); box(0.02, 0, 0.36, 0.2, 0.62, 0.06, WOOD), box(-0.24, 0, 0.5, 0.03, 0.62, 0.36, WOOD); }
    spots.push(x, z, 0.8);
  }
  for (const [x, z, r, sort] of LAMPS) if (mine(x, z)) {
    const box = set(x, z, Math.atan2(r[1], r[0])), y = ground(x, z) - H(x, z);
    if (sort === 'disc') turn(x, z, [[0, 0.075], [0.9, 0.075], [0.9, 0.05], [4.3, 0.04]], IRON, 5), turn(x, z, [[4.22, 0.05], [4.3, 0.42], [4.38, 0.42], [4.44, 0.06]], IRON), turn(x, z, [[4.21, 0.05], [4.215, 0.34]], 0xffffff, fine ? 8 : 5, GLOBE);
    else if (sort === 'cup') turn(x, z, [[0, 0.1], [0.8, 0.1], [0.8, 0.055], [3.6, 0.05]], IRON, 5), turn(x, z, [[3.6, 0.09], [3.95, 0.2], [4.05, 0.05]], 0xffffff, fine ? 8 : 5, GLOBE);
    else {
      const bell = sort === 'bell', green = bell ? 0x2f4a40 : IRON, far = bell ? 0.62 : 0.4, up = bell ? 4.6 : 4.9;
      turn(x, z, [[0, 0.11], [0.9, 0.11], [0.9, 0.06], [up + (bell ? 0.55 : 0), 0.045]], green, 5), box(0, 0, up + (bell ? 0.5 : -0.1), far, 0.03, 0.05, green);
      for (const s of [-1, 1]) { const px = x + r[0] * far * s, pz = z + r[1] * far * s, y0 = ground(x, z); turn(px, pz, bell ? [[up, 0.24], [up + 0.12, 0.2], [up + 0.34, 0.08], [up + 0.55, 0.03]] : [[up - 0.05, 0.16], [up + 0.12, 0.2], [up + 0.18, 0.05]], green, fine ? 7 : 4, PLAIN, y0), turn(px, pz, [[up - 0.09, 0.03], [up - 0.02, 0.17]], 0xffffff, fine ? 7 : 4, GLOBE, y0); }
    }
    glows.push(x - ox, H(x, z) + y + 3.8, z - oz, 9, 2.1, 1.7, 1.15), spots.push(x, z, 0.35); // weaker than on Αριστοτέλους: several of them reach the same pale stones
  }
  for (const [x, z, h, stone, whole] of busts) if (mine(x, z)) {
    const box = set(x, z, h), foot = whole ? 1.7 : 1.45, w = whole ? 0.62 : 0.32, s = whole ? 1.25 : 1.15;
    box(0, 0, -0.3, w + 0.18, w + 0.18, 0.42, 0xb9b4a8), box(0, 0, 0.12, w, w, foot - 0.12, 0xdedad0);
    const y = ground(x, z) + foot, body = whole ? [[0, 0.3], [0.9, 0.24], [1.15, 0.27], [1.42, 0.27], [1.6, 0.11], [1.66, 0.08]] : [[0, 0.2], [0.12, 0.27], [0.3, 0.27], [0.42, 0.1], [0.47, 0.08]], top = body.at(-1)[0];
    turn(x, z, [...body, [top + 0.05, 0.11], [top + 0.18, 0.135], [top + 0.3, 0.1], [top + 0.35, 0.01]].map(([v, r]) => [v * s, r * s]), stone, fine ? 8 : 6, PLAIN, y);
    spots.push(x, z, w + 0.3);
  }
  for (const [x, z, col] of parasols) if (mine(x, z)) {
    turn(x, z, [[0, 0.28], [0.08, 0.28], [0.08, 0.03], [2.5, 0.03]], 0xd8d2c4, 4), turn(x, z, [[2.25, 1.55], [2.8, 0.05]], col, 4), turn(x, z, [[2.24, 1.5], [2.24, 0.05]], col, 4), turn(x, z, [[2.1, 1.55], [2.25, 1.55]], col, 4);
    const box = set(x, z, 0.4);
    for (const s of [-0.85, 0.85]) { box(s, 0, 0.7, 0.34, 0.34, 0.04, 0x5b4433), box(s, 0, 0, 0.05, 0.05, 0.7, IRON); if (fine) for (const v of [-0.62, 0.62]) box(s, v, 0, 0.2, 0.2, 0.45, 0x3a3f42), box(s, v * 1.32, 0.45, 0.2, 0.03, 0.4, 0x3a3f42); }
    spots.push(x, z, 1.5);
  }
  for (const [x, z, long, alongZ] of boxes) if (mine(x, z)) {
    const box = set(x, z, alongZ ? Math.PI / 2 : 0);
    box(0, 0, 0, long, 0.5, 0.5, 0xe6e3da), box(0, 0, 0.5, long - 0.1, 0.4, 0.14, FLOWERS[0], 7), spots.push(x, z, long * 0.8);
  }
  for (const s of all) {
    if (s.cascade && mine(s.cascade[0], s.cascade[2])) {
      const [x0, x1, z0, z1] = s.cascade, box = set(x0, (z0 + z1) / 2, 0), w = (z1 - z0) / 2, n = 7, d = (x1 - x0) / n;
      for (let k = 0; k < n; k++) box((k + 0.5) * d, 0, 0, d / 2, w, 0.42 + k * 0.24, k % 2 ? 0x8d8474 : 0x776f62);
      for (const v of [-1, 1]) { box(x1 - x0 - 0.7, v * (w + 0.85), 0, 0.75, 0.8, 2.5, 0x9a978e), box(x1 - x0 - 1.47, v * (w + 0.85), 0.5, 0.04, v < 0 ? 0.5 : 0.12, 1.6, 0xdcd9d0); if (v > 0) box(x1 - x0 - 1.5, v * (w + 0.85), 1.1, 0.05, 0.42, 0.84, 0xc9c5ba); }
    }
    if (s.arch && mine(s.arch[0], s.arch[1])) {
      const [x, z, h] = s.arch, y = ground(x, z) + 1.25, r = [Math.cos(h), Math.sin(h)], n = [-r[1], r[0]];
      for (let a = 0; a < 3; a++) for (let k = 0; k < 7; k++) { // bricks on edge round each opening
        const t = ((k + 0.5) / 7) * Math.PI, u = a * 1.25 - Math.cos(t) * 0.5, v = 0.5 + Math.sin(t) * 0.5;
        P.box([x - ox + r[0] * u, y + v - 0.1, z - oz + r[1] * u], r, n, 0.1, 0.25, 0.22, PLAIN, k % 2 ? 0x9c4a34 : 0xb8644a);
        if (k === 0 || k === 6) P.box([x - ox + r[0] * u, y - 0.1, z - oz + r[1] * u], r, n, 0.1, 0.25, 0.6, PLAIN, 0x9c4a34);
      }
    }
  }
  return { glows, spots };
}
