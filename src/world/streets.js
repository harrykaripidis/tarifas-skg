// The streets as they really look underfoot, where somebody has looked: the lines on them and how worn those are, the slabs beside them, painted kerbs, and the railings, hoops and posts along the kerb.
// GROUND.streets says which street has what (tools/lines.mjs makes it), and a city may leave it out. The map stays as it is: all of this goes over a piece of it as it comes in, into shapes that it has anyway.
import { GROUND } from '#ground';
import { CHUNK } from '../../tools/grid.mjs';
import { stones } from './kerbs.js';

export const PAVINGS = [null, 'red', 'pale', 'banded'], MIDDLES = [null, 'double', 'none'], EDGES = [null, 'rail', 'hoops', 'posts'];
/** Where in the first number of a street its things are. wear: 1 hardly worn, 2 nearly gone. right, left: a yellow line along that kerb. lanes: a line between the two lanes of each direction. */
export const BIT = { guide: 4, noGuide: 8, wear: 16, middle: 64, solid: 256, blue: 512, green: 1024, island: 2048, right: 4096, left: 8192, edge: 16384, lanes: 65536 };
/** What the last number of a marking says besides `POINT` (2) and `ARROW` (64, avenues.js): its colour, white without any, and how worn it is, times 4. */
export const YELLOW = 1, GREEN = 16, BLUE = 32;
export const TINTED = 20; // from this number on a layer of the ground is a pavement in one of the PAVINGS

const Q = 1 / 50, CELL = 30, NONE = [], { abs, hypot, max, min, round, sign } = Math;
const SIDE = 7.5; // metres from the kerb that a pavement reaches at most
const THIN = 13, BROAD = 22, BAR = 50; // cm: lines between lanes, the line of a bus lane, the bars of a zebra (tools/chunk-worker.mjs)

let cells, of;
/** The street beside or under a place: { f: what it has, hw: half its width, mid: `between` in tools/lines.mjs, u, v: which way it goes, off: how far to the right of its middle the place is }. reach: metres from its edge. Of those that go along (p, q), if given. */
export function street(x, z, reach, p, q) {
  if (!GROUND.streets) return null;
  if (of !== GROUND.streets) {
    (of = GROUND.streets), (cells = new Map());
    for (const [f, hw, mid, ...d] of of) for (let k = 2, ax = d[0], az = d[1]; k < d.length; k += 2) {
      const bx = ax + d[k], bz = az + d[k + 1], l = hypot(d[k], d[k + 1]) / 10 || 1, s = { f, hw: hw / 10, mid: mid / 10, x: ax / 10, z: az / 10, l, u: d[k] / 10 / l, v: d[k + 1] / 10 / l }, R = s.hw + SIDE;
      for (let i = Math.floor((min(ax, bx) / 10 - R) / CELL); i <= (max(ax, bx) / 10 + R) / CELL; i++) for (let j = Math.floor((min(az, bz) / 10 - R) / CELL); j <= (max(az, bz) / 10 + R) / CELL; j++) { const at = i * 65536 + j; cells.has(at) ? cells.get(at).push(s) : cells.set(at, [s]); }
      (ax = bx), (az = bz);
    }
  }
  let best = null;
  for (const s of cells.get(Math.floor(x / CELL) * 65536 + Math.floor(z / CELL)) || NONE) {
    const on = (x - s.x) * s.u + (z - s.z) * s.v, off = (z - s.z) * s.u - (x - s.x) * s.v;
    if (on < -1 || on > s.l + 1 || abs(off) - s.hw > reach || (p !== undefined && abs(p * s.u + q * s.v) < 0.96)) continue;
    reach = abs(off) - s.hw;
    best = { ...s, off };
  }
  return best;
}
const part = (f, bit) => (f / bit) & 3;

/** The markings of a piece as its streets have them. After all others have put theirs there. */
export function lines(c, ox, oz) {
  if (!GROUND.streets) return;
  const M = c.s.mark || NONE, U = c.s.markHigh || NONE, on = [], under = [], put = (into, ax, az, bx, bz, w, type) => into.push(round(ax / Q), round(az / Q), round(bx / Q), round(bz / Q), w, type);
  const all = [];
  for (let k = 0; k < M.length; k += 6) { const ax = M[k] * Q, az = M[k + 1] * Q, bx = M[k + 2] * Q, bz = M[k + 3] * Q, l = hypot(bx - ax, bz - az) || 1e-3; all.push({ k, ax, az, bx, bz, l, p: (bx - ax) / l, q: (bz - az) / l, w: M[k + 4], type: M[k + 5] }); }
  /** How far a dash has to go on to meet the next one, `gap` metres away. Beyond the edge of the piece there is one too. */
  const reach = (m, gap) => { const x = m.bx + m.p * gap, z = m.bz + m.q * gap; return x < 0 || z < 0 || x > CHUNK || z > CHUNK || all.some((o) => o.w === m.w && o.type === m.type && hypot(o.ax - x, o.az - z) < 0.4) ? gap : 0; };
  for (const m of all) {
    const { ax, az, bx, bz, p, q, w, type, l } = m, s = street(ox + (ax + bx) / 2, oz + (az + bz) / 2, -0.05, ...(w <= BROAD ? [p, q] : []));
    if (!s) { on.push(...M.subarray(m.k, m.k + 6)); continue; }
    const { f, hw, off } = s, wear = part(f, BIT.wear) * 4, along = sign(p * s.u + q * s.v), [rx, rz] = [-s.v, s.u];
    /** A line beside this one, `o` metres from the middle of the street, this much longer, or from and to so many metres along it. */
    const beside = (into, o, w, type, more = 0, from = 0, to = l) => put(into, ax + p * from + rx * (o - off), az + q * from + rz * (o - off), ax + p * (to + more) + rx * (o - off), az + q * (to + more) + rz * (o - off), w, type | wear);
    if (type === 0 && w <= THIN) {
      const middle = MIDDLES[part(f, BIT.middle)];
      if (middle === 'none') continue;
      if (middle === 'double' && abs(off) < 1.2) { const more = reach(m, 3); for (const o of [-0.13, 0.13]) beside(on, off + o, 10, 0, more); continue; }
      if (f & BIT.lanes && abs(off - 0.13) < 0.06 && l > 4) for (const o of [-s.mid, s.mid]) beside(on, o, 12, 0, 0, l / 2 - 1.5, l / 2 + 1.5);
      if (f & BIT.blue && abs(off) < 1) beside(on, off + 0.32, 10, BLUE, reach(m, 4.5));
    }
    if (type === YELLOW && w === BROAD) {
      const more = reach(m, 1.5), edge = sign(off) * (hw - 0.3);
      if (f & BIT.green) beside(under, (off + edge) / 2, round((abs(edge - off) - 0.25) * 100), GREEN, more);
      if (f & BIT.solid) { beside(on, off, 15, YELLOW, more); continue; }
    }
    put(on, ax, az, bx, bz, w, type | wear);
  }
  for (const { ax, az, dx, dz, l, nx, nz } of stones(c)) {
    const s = l > 0.4 && street(ox + ax + (dx * l) / 2, oz + az + (dz * l) / 2, 0.8, dx, dz);
    if (s && s.off * nx * -s.v + s.off * nz * s.u < 0 && abs(s.off) > s.hw - 0.8 && s.f & (s.off > 0 ? BIT.right : BIT.left)) put(on, ax + nx * 0.28, az + nz * 0.28, ax + dx * l + nx * 0.28, az + dz * l + nz * 0.28, 12, YELLOW | (part(s.f, BIT.wear) * 4));
  }
  if (on.length + under.length) c.s.mark = Int16Array.from([...under, ...on]); // the first lie lowest
  if (U.length) c.s.markHigh = Int16Array.from(U, (v, k) => { const o = k % 8, at = k - o; return o === 5 ? v | (part(street(ox + ((U[at] + U[at + 2]) * Q) / 2, oz + ((U[at + 1] + U[at + 3]) * Q) / 2, 0)?.f || 0, BIT.wear) * 4) : v; });
}

/** Is the kerb here one of the painted ones, round the strip between two directions? The stone as `stones` has it. */
export const painted = (c) => ({ ax, az, dx, dz, l }) => { const s = street(c.ox + ax + (dx * l) / 2, c.oz + az + (dz * l) / 2, 0.8, dx, dz); return !!s && !!(s.f & BIT.island) && s.off < 0 && abs(s.off) > s.hw - 0.8; };
/** Which of the PAVINGS lies at a place, as a number: 0 for the usual one. */
export const paved = (x, z) => (GROUND.streets ? (street(x, z, SIDE)?.f || 0) & 3 : 0);
/** Is there a strip for the blind along the kerb at a place? undefined: nobody knows. */
export const guided = (x, z) => { const f = GROUND.streets ? street(x, z, SIDE)?.f : 0; return f & BIT.guide ? true : f & BIT.noGuide ? false : undefined; };
/** Triangles of pavement, sorted by what is laid there: where two kinds meet they get corners of their own. from: which corner of P each is, kind: what lies there. */
export function sorted(P, I, ox, oz) {
  const from = Array.from({ length: P.length / 2 }, (_, k) => k), kind = from.map(() => 0), index = Uint32Array.from(I), own = new Map();
  if (GROUND.streets) for (let k = 0; k < I.length; k += 3) {
    const [x, z] = [0, 1].map((m) => ((P[I[k] * 2 + m] + P[I[k + 1] * 2 + m] + P[I[k + 2] * 2 + m]) * Q) / 3), what = paved(ox + x, oz + z);
    if (what) for (let q = k; q < k + 3; q++) { const key = I[q] * 4 + what; if (!own.has(key)) own.set(key, from.length), from.push(I[q]), kind.push(what); index[q] = own.get(key); }
  }
  return { from, kind, index };
}
