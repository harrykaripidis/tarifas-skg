// The islands between the two directions of the avenues. In Athens their kerbs are painted yellow as often as not, clipped hedges grow on many, and the lamps stand on them, with an arm to each side.
// The map has an island as a strip of slabs or grass between two kerbs, and has put the lamps of both streets on it, each by its own kerb. So all of this goes over a piece of it as it comes in.
// GROUND.islands says what photographs show (tools/islands.mjs makes it); the rest is made up here, the same for everybody. Nothing here stops a cab: one drives over it as over the oleanders of the map.
import { GROUND } from '#ground';
import { CHUNK, rnd } from '../../tools/grid.mjs';
import { HEDGE, layer } from './grounds.js';
import { lines, stones } from './kerbs.js';
import { rails } from './median.js';

export const FACT = { yellow: 1, grey: 2, hedge: 4, bare: 8, double: 16 };
const SHARE = { yellow: 0.5, hedge: 0.3, double: 0.6 }; // so many of those that nobody has looked at. Counted in 72 photographs from all over Athens
const Q = 1 / 50, NONE = [], { abs, hypot, max, min, round, sign } = Math;
const SAME = 420; // metres of the city in which those have the same things on them
const WIDE = [0.6, 8]; // metres from kerb to kerb: what is wider is no island but a square
const STEP = 1; // metres from one look at it to the next
const NEAR = 28; // metres from the line of an avenue in islands.js to the middle of its island
const ROOM = 1.15, ENDS = 3.5; // metres: how wide an island with a hedge is at least, and how far from its end and from a zebra the hedge stays
const BLOCK = [2.2, 5], GAP = [1.2, 3.4], TALL = [0.72, 0.3], STOUT = 0.5, KEPT = 0.85; // the hedge: metres of one piece, metres to the next, how high it is, half its width at most, and how much of it is still there
const APART = 27, CLEAR = 9; // metres between two lamps, as the map has them, and from the first to the end
const RAIL = 2.5; // metres from a guard rail or a hedge of median.js: that island has what it needs
const BUSH = 6, STRAY = new Set([0, 1, 6, 7]); // the kind of tree that oleanders are; and what the map has put there as on any pavement, by the numbers of `stuff` in tools/chunk-worker.mjs: scooters, bins, bollards, parking meters

/** What photographs show of the island at x, z, which goes along u, v: numbers of FACT. */
function known(x, z, u, v) {
  let best = NEAR, what = 0;
  for (const [fact, ...d] of GROUND.islands || NONE) for (let k = 2, ax = d[0], az = d[1]; k < d.length; k += 2) {
    const dx = d[k], dz = d[k + 1], l = hypot(dx, dz) || 1, on = ((x - ax) * dx + (z - az) * dz) / l, off = abs((z - az) * dx - (x - ax) * dz) / l;
    if (off < best && on > -5 && on < l + 5 && abs(dx * u + dz * v) > 0.85 * l) (best = off), (what = fact);
    (ax += dx), (az += dz);
  }
  return what;
}

/** The islands of a piece, each as a row of places down its middle: [{ at: [x, z, half its width, u, v: which way it goes], yellow, hedge, double, from, to: does it end here, or go on in the next piece }]. x, z in metres from the corner of the piece. */
export function islands(c, i, j) {
  if (c.islands) return c.islands;
  const all = stones(c), out = [], CELL = 10, grid = new Map(), key = (x, z) => Math.floor(x / CELL) * 1000 + Math.floor(z / CELL), slim = lines(c).filter((l) => l[2]);
  for (const [from, to] of slim) for (let k = from; k <= to; k++) { const s = all[k]; for (let t = 0; t <= s.l + 4; t += 4) { const u = min(t, s.l), at = key(s.ax + s.dx * u, s.az + s.dz * u), l = grid.get(at); l ? l.at(-1) !== s && l.push(s) : grid.set(at, [s]); } }
  /** How far behind this place of a kerb the other kerb of its island is. */
  const across = (s, x, z) => {
    let far = WIDE[1];
    for (const p of [-1, 0, 1]) for (const q of [-1, 0, 1]) for (const o of grid.get(key(x + p * CELL, z + q * CELL)) || NONE) {
      if (o === s || o.nx * s.nx + o.nz * s.nz > -0.85) continue;
      const u = (x - o.ax) * o.dx + (z - o.az) * o.dz, v = -((x - o.ax) * o.nx + (z - o.az) * o.nz);
      if (u > -0.3 && u < o.l + 0.3 && v > 0 && v < far) far = v;
    }
    return far < WIDE[1] ? far : 0;
  };
  const railed = [];
  for (const p of [i - 1, i, i + 1]) for (const q of [j - 1, j, j + 1]) for (const { pts, green } of rails(p, q)) for (let k = 1; k < pts.length; k++) {
    const [a, b] = [pts[k - 1], pts[k]].map(([x, z]) => [x - c.ox, z - c.oz]);
    if (max(a[0], b[0]) > -9 && min(a[0], b[0]) < CHUNK + 9 && max(a[1], b[1]) > -9 && min(a[1], b[1]) < CHUNK + 9) railed.push([...a, b[0] - a[0], b[1] - a[1], green ? 'hedge' : 'rail']);
  }
  const rail = (x, z) => railed.find(([ax, az, dx, dz]) => { const t = min(1, max(0, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1))); return hypot(ax + dx * t - x, az + dz * t - z) < RAIL; })?.[4];
  const had = new Set();
  for (const [from, to] of slim) {
    let row = null, left = STEP / 2;
    const end = () => { if (row?.at.length * STEP > 5) out.push(row), row.at.forEach(([x, z]) => had.add(round(x) * 1000 + round(z))); row = null; };
    for (let k = from; k <= to; k++) {
      const s = all[k];
      if (!(s.dx > 0 || (s.dx === 0 && s.dz > 0))) { end(); continue; } // each island once, from one of its two sides
      for (; left < s.l; left += STEP) {
        const w = across(s, s.ax + s.dx * left, s.az + s.dz * left), x = s.ax + s.dx * left - (s.nx * w) / 2, z = s.az + s.dz * left - (s.nz * w) / 2, last = row?.at.at(-1);
        const fits = w >= WIDE[0] && ![-1, 0, 1].some((p) => [-1, 0, 1].some((q) => had.has((round(x) + p) * 1000 + round(z) + q))); // a wedge can be met from both its sides
        if (!fits || (last && (hypot(last[0] - x, last[1] - z) > 2.5 || last[3] * s.dx + last[4] * s.dz < 0.8))) end();
        if (fits) (row ??= { at: [] }).at.push([x, z, w / 2, s.dx, s.dz]);
      }
      left -= s.l;
    }
    end();
  }
  const rim = ([x, z]) => min(x, z, CHUNK - x, CHUNK - z) < 2;
  for (const r of out) {
    const [x, z, , u, v] = r.at[r.at.length >> 1], [wx, wz] = [c.ox + x, c.oz + z], f = known(wx, wz, u, v), made = (what, n) => rnd(Math.floor(wx / SAME), Math.floor(wz / SAME), n) < SHARE[what];
    r.rail = rail(x, z);
    r.yellow = f & FACT.yellow ? true : f & FACT.grey ? false : made('yellow', 321);
    r.hedge = !r.rail && (f & FACT.hedge ? true : f & FACT.bare ? false : made('hedge', 322));
    r.double = r.rail !== 'rail' && (f & FACT.double ? true : f ? false : made('double', 323));
    (r.from = !rim(r.at[0])), (r.to = !rim(r.at.at(-1)));
  }
  return (c.islands = out);
}

/** The nearest of the places down the middle of an island to x, z, if that is on it: [the island, which of its places]. */
function on(list, x, z) {
  let best = null, near = 1.5;
  for (const r of list) r.at.forEach(([a, b, half], k) => { const d = hypot(a - x, b - z) - half; if (d < near && d < 0.4) (near = d), (best = [r, k]); });
  return best;
}

/** Takes away what nobody leaves on an island, puts the lamps down the middle of the islands, with an arm to each side, and leaves the hedges in c.hedges: rows of [x, z, half its width, u, v], one row for each piece of a hedge. Where one grows no oleander does. */
export function tend(c, i, j) {
  if (!GROUND.islands) return;
  c.hedges = [];
  const list = islands(c, i, j), T = c.s.trees || NONE, L = c.s.lamps || NONE, M = c.s.mark || NONE;
  if (!list.length) return;
  const zebras = [], gone = new Set(), more = [], S = c.s.stuff || NONE, tidy = [];
  for (let k = 0; k < S.length; k += 4) if (!STRAY.has(S[k + 3]) || !on(list, S[k] * Q, S[k + 1] * Q)) tidy.push(...S.subarray(k, k + 4));
  if (tidy.length < S.length) c.s.stuff = Int16Array.from(tidy);
  for (let k = 0; k < M.length; k += 6) if (M[k + 4] === 50) zebras.push([((M[k] + M[k + 2]) / 2) * Q, ((M[k + 1] + M[k + 3]) / 2) * Q]);
  const lit = list.filter((r) => r.double);
  if (lit.length) for (let k = 0; k < L.length; k += 4) if (L[k + 3] < 2 && on(lit, L[k] * Q, L[k + 1] * Q)) gone.add(k);
  for (const r of lit) {
    const long = r.at.length * STEP, free = (k) => zebras.every(([x, z]) => hypot(r.at[k][0] - x, r.at[k][1] - z) > 3);
    /** By where in the city it is, so that a row goes on evenly in the next piece. */
    const [x, z, , u, v] = r.at[0], phase = (((c.ox + x) * u + (c.oz + z) * v) % APART + APART) % APART, want = [];
    if (r.from || r.to) { const n = max(1, round((long - 2 * CLEAR) / APART) + 1), step = n > 1 ? (long - 2 * CLEAR) / (n - 1) : 0; for (let q = 0; q < n && long > 12; q++) want.push(n > 1 ? CLEAR + q * step : long / 2); }
    else for (let d = APART - phase; d < long; d += APART) want.push(d);
    for (const d of want) {
      const k = min(r.at.length - 1, max(0, round(d / STEP)));
      if (!free(k)) continue;
      const [x, z, , u, v] = r.at[k], a = Math.atan2(u, -v);
      for (const way of [a, a > 0 ? a - Math.PI : a + Math.PI]) more.push(round(x / Q), round(z / Q), round(way * 1000), 1);
    }
  }
  if (gone.size || more.length) c.s.lamps = Int16Array.from([...Array.from(L).filter((_, k) => !gone.has(k - (k % 4))), ...more]);

  const poles = [];
  for (let k = 0; k < c.s.lamps?.length; k += 4) poles.push([c.s.lamps[k] * Q, c.s.lamps[k + 1] * Q]);
  for (const r of list) {
    if (!r.hedge) continue;
    const free = r.at.map(([x, z, half], k) => half * 2 >= ROOM && (!r.from || k * STEP > ENDS) && (!r.to || (r.at.length - 1 - k) * STEP > ENDS) && zebras.every(([a, b]) => hypot(a - x, b - z) > ENDS));
    for (let k = 0; k < free.length; ) {
      if (!free[k]) { k++; continue; }
      const dice = (n) => rnd(round((c.ox + r.at[k][0]) * 4), round((c.oz + r.at[k][1]) * 4), 340 + n), most = round(BLOCK[0] + (BLOCK[1] - BLOCK[0]) * dice(0));
      let to = k;
      while (to - k < most && free[to + 1]) to++;
      if (to - k >= 2 && dice(1) < KEPT) c.hedges.push(r.at.slice(k, to + 1).map(([x, z, half, u, v]) => [x, z, min(STOUT, half - 0.3), u, v]));
      k = to + round(GAP[0] + (GAP[1] - GAP[0]) * dice(2));
    }
  }
  if (!c.hedges.length || !T.length) return;
  const full = c.hedges.flat(), stay = [];
  for (let k = 0; k < T.length; k += 4) if (T[k + 2] !== BUSH || full.every(([x, z]) => hypot(T[k] * Q - x, T[k + 1] * Q - z) > 1.3)) stay.push(...T.subarray(k, k + 4));
  if (stay.length < T.length) c.s.trees = Int16Array.from(stay);
}

/** Is this stone of the kerb painted? undefined: it is round none of these islands. */
export const painted = (c) => ({ ax, az, dx, dz, l }) => on(c.islands || NONE, ax + (dx * l) / 2, az + (dz * l) / 2)?.[0].yellow;

const LEAF = [0xe2dcc6, 0xd4d2b8, 0xc8c8ac], TOP = 0x9c9e82; // the sun is on the top all day
/** The hedges among the props of a piece, as `hedges` in median.js. ground(x, z): how high the island is there. */
export function build(P, c, ground, fine) {
  const GREEN = layer(HEDGE, fine);
  for (const row of c.hedges || NONE) {
    const rows = fine ? row : [row[0], ...(row.length > 4 ? [row[row.length >> 1]] : NONE), row.at(-1)], [x0, z0] = row[0], dice = (k, n) => rnd(round((c.ox + x0) * 4) + k, round((c.oz + z0) * 4), 350 + n);
    const high = TALL[0] + TALL[1] * dice(0, 0), tint = LEAF[Math.floor(dice(0, 1) * 3)];
    const top = rows.map((_, k) => high + (fine ? 0.07 * (dice(k, 2) - 0.5) : 0)), foot = rows.map(([x, z]) => ground(x, z) - 0.04), p = (k, o, y, d = 0) => { const [x, z, half, u, v] = rows[k]; return [x - v * half * o + u * d, foot[k] + y, z + u * half * o + v * d]; };
    rows.forEach(([, , half, u, v], k) => {
      const end = !k ? -1 : k === rows.length - 1 ? 1 : 0;
      if (end) P.quad(p(k, end, 0, 0.05 * end), p(k, -end, 0, 0.05 * end), p(k, -0.88 * end, top[k], 0), p(k, 0.88 * end, top[k], 0), [u * end * 0.97, 0.25, v * end * 0.97], GREEN, tint, half * 2, 1);
      if (!k) return;
      const long = hypot(row[0][0] - row[1][0], row[0][1] - row[1][1]) * (fine ? 1 : (row.length - 1) / (rows.length - 1));
      for (const s of [1, -1]) { const [q, r] = s > 0 ? [k - 1, k] : [k, k - 1]; P.quad(p(q, s, 0), p(r, s, 0), p(r, 0.9 * s, top[r] + 0.05), p(q, 0.9 * s, top[q] + 0.05), [-v * s * 0.95, 0.3, u * s * 0.95], GREEN, tint, long, 1); }
      P.quad(p(k - 1, 0.92, top[k - 1] - 0.02), p(k, 0.92, top[k] - 0.02), p(k, -0.92, top[k] - 0.02), p(k - 1, -0.92, top[k - 1] - 0.02), [0, 1, 0], GREEN, TOP, long, half * 2);
    });
  }
}
