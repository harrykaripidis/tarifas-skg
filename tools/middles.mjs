// Where two divided avenues cross, their four one-way streets go round a small square. The map laid an island with a kerb there, often with a traffic light and a street sign on it. In the photographs of 41 of
// them (Mapillary, December 2026) there is only asphalt: that is where people wait who turn left. This takes those islands away, with all that stood on them.
//   usage: [CITY_ID=thessaloniki] node tools/middles.mjs        some seconds. After tools/build-map.mjs, and again after every other tool that lays the streets anew. Then small-map.mjs and pieces.mjs
import { fileURLToPath } from 'node:url';
import { CHUNK, pointInRing, ringArea, X0, Z0 } from './geo.mjs';
import { open, Town, whole, write } from './halfup.mjs';
import { EYES, HEAD, inSight } from './posts.mjs';

const Q = 50; // stored units per metre
const SIDE = 45, MOST = 900; // metres of street along one side of such a square, and m2 between the middles of its streets
const ROUND = 32; // metres of kerb round an island: a larger one may well be there
const REAL = [[4106, 3524]]; // islands that a photograph does show, in Thessaloniki: Πολυτεχνείου
const FAR = 50, BEHIND = 0.45, CLEAR = 0.8; // metres from the first car to a light that it can see, from the kerb to its post, and from there to whatever else stands there
const THINGS = { stuff: 4, trees: 4, lamps: 4, cars: 4 }, SURFACES = ['walk', 'ped', 'median', 'grass', 'ground'];

/** The squares, each as the ring of the middles of its streets: four one-way streets, each into the next, with one group of traffic lights at all corners. */
export function squares(nav) {
  const out = [], next = new Map(), on = (e) => e.cls < 6 && e.one && e.len < SIDE && nav.nodes[e.a].cl && nav.nodes[e.a].cl === nav.nodes[e.b].cl;
  for (const e of nav.edges) if (on(e)) next.has(e.a) ? next.get(e.a).push(e) : next.set(e.a, [e]);
  const from = (n) => next.get(n) || [];
  for (const n of next.keys()) for (const a of from(n)) for (const b of from(a.b)) for (const c of from(b.b)) for (const d of from(c.b)) {
    const way = [a, b, c, d], ring = way.flatMap((e) => e.pts.slice(0, -1));
    if (d.b !== n || new Set(way.map((e) => e.a)).size < 4 || way.some((e) => e.a < n)) continue; // each of them once
    if (Math.abs(ringArea(ring)) < MOST) out.push(ring);
  }
  return out;
}

/** The pieces round a place, opened once. */
export class Pieces {
  constructor(town = new Town()) {
    this.town = town, this.known = new Map(), this.changed = new Set();
  }
  at(i, j) {
    const k = `${i}_${j}`;
    if (!this.known.has(k)) this.known.set(k, (this.town.files.get(k) || []).map((file) => ({ file, c: open(file), ox: X0 + i * CHUNK, oz: Z0 + j * CHUNK })));
    return this.known.get(k);
  }
  within(x0, z0, x1, z1) {
    const out = [];
    for (let i = Math.floor((x0 - X0) / CHUNK); i <= (x1 - X0) / CHUNK; i++) for (let j = Math.floor((z0 - Z0) / CHUNK); j <= (z1 - Z0) / CHUNK; j++) out.push(...this.at(i, j));
    return out;
  }
  of(ring) {
    const xs = ring.map((p) => p[0]), zs = ring.map((p) => p[1]);
    return this.within(Math.min(...xs), Math.min(...zs), Math.max(...xs), Math.max(...zs));
  }
}
const stones = ({ c, ox, oz }) => { const K = c.s.kerb || [], out = []; for (let k = 0; k < K.length; k += 4) out.push([ox + K[k] / Q, oz + K[k + 1] / Q, ox + K[k + 2] / Q, oz + K[k + 3] / Q]); return out; };
const inside = (ring) => ([ax, az, bx, bz]) => pointInRing(ax, az, ring) && pointInRing(bx, bz, ring);
/** Metres of kerb inside a square. Where two pieces lie on each other, those of the first count. */
const kerbed = (pieces, ring) => [...new Map(pieces.of(ring).toReversed().map((p) => [`${p.ox} ${p.oz}`, p])).values()].flatMap((p) => stones(p).filter(inside(ring))).reduce((n, [ax, az, bx, bz]) => n + Math.hypot(bx - ax, bz - az), 0);

/** The squares that still have such an island. */
export const islands = (nav, pieces = new Pieces()) => squares(nav).filter((ring) => { const m = kerbed(pieces, ring); return m > 1 && m < ROUND && !REAL.some((p) => pointInRing(...p, ring)); });

/** A list of so many numbers each, without those for which `goes` says so. */
const without = (A, step, goes) => { const out = []; for (let k = 0; k < A.length; k += step) if (!goes(k)) for (let q = 0; q < step; q++) out.push(A[k + q]); return A.constructor.from(out); };

/** Gives the triangles inside the square to the asphalt: they are cut to meet it exactly, so the edges still fit. */
function pave({ c: { s }, ox, oz }, ring) {
  const P = [...(s.asphaltP || [])], I = [...(s.asphaltI || [])];
  let n = 0;
  for (const name of SURFACES) {
    const p = s[`${name}P`], idx = s[`${name}I`], keep = [], at = new Map();
    for (let k = 0; k < (idx?.length || 0); k += 3) {
      const t = [idx[k], idx[k + 1], idx[k + 2]], mid = (d) => (p[t[0] * 2 + d] + p[t[1] * 2 + d] + p[t[2] * 2 + d]) / 3 / Q;
      if (!pointInRing(ox + mid(0), oz + mid(1), ring)) { keep.push(...t); continue; }
      n++;
      for (const v of t) at.has(v) || (at.set(v, P.length / 2), P.push(p[v * 2], p[v * 2 + 1])), I.push(at.get(v));
    }
    if (at.size) s[`${name}I`] = idx.constructor.from(keep);
  }
  if (n) (s.asphaltP = Int16Array.from(P)), (s.asphaltI = (P.length / 2 > 65535 ? Uint32Array : Uint16Array).from(I));
  return n;
}

/** The lanes from which the first at a stop line sees a light at x, z, as in posts.mjs on level ground. slack: see inSight. */
export function sees(nav, stop, x, z, slack) {
  const [sx, sz, dx, dz] = nav.at(stop.e, stop.s, stop.dir), rx = x - sx, rz = z - sz, ahead = rx * dx + rz * dz + EYES.back, right = -rx * dz + rz * dx;
  return (stop.dir > 0 ? stop.e.fwd : stop.e.bwd).filter((l) => inSight(ahead, right - l + EYES.left, HEAD + 0.55 - EYES.up, slack));
}
/** The best place on a pavement or island for a light that the first at this stop should see: as near to x, z as can be, and seen from as many lanes. no: the places where it may not go. lights: those that are there. */
export function place(nav, pieces, stop, x, z, a, lights, no) {
  let best = null;
  const near = pieces.within(x - FAR, z - FAR, x + FAR, z + FAR), [sx, sz] = nav.at(stop.e, stop.s, stop.dir);
  for (const p of near) for (const [ax, az, bx, bz] of stones(p)) {
    const l = Math.hypot(bx - ax, bz - az), px = (ax + bx) / 2 + ((bz - az) / l) * BEHIND, pz = (az + bz) / 2 - ((bx - ax) / l) * BEHIND;
    if (l < 0.3 || Math.hypot(px - sx, pz - sz) > FAR) continue;
    const n = sees(nav, stop, px, pz).length, cost = Math.hypot(px - x, pz - z) - 12 * n;
    if (!n || (best && cost >= best.cost) || no(px, pz) || lights.some((o) => Math.hypot(o[0] - px, o[1] - pz) < (o.moved ? 0.1 : CLEAR) && !(o.moved && Math.cos(o[2] - a) < 0.6))) continue;
    const t = pieces.town.piece(Math.floor((px - X0) / CHUNK), Math.floor((pz - Z0) / CHUNK)), street = nav.nearest(px, pz, 30, (e) => e.cls < 6 && !e.up);
    if (!t || (street && street.d < street.e.hw + 0.2)) continue;
    if ([...t.near.query(px - 2, pz - 2, px + 2, pz + 2)].some(([u, v, r]) => Math.hypot(u - px, v - pz) < r + CLEAR && !no(u, v))) continue;
    if ([...t.walls.query(px - 1, pz - 1, px + 1, pz + 1)].some(([u, v, w, q]) => { const dx = w - u, dz = q - v, f = Math.max(0, Math.min(1, ((px - u) * dx + (pz - v) * dz) / (dx * dx + dz * dz || 1))); return Math.hypot(u + dx * f - px, v + dz * f - pz) < CLEAR; })) continue;
    best = { cost, x: px, z: pz };
  }
  return best;
}
/** Does a light that looks this way look at those who wait there? */
export const facing = (nav, s, a) => { const [, , dx, dz] = nav.at(s.e, s.s, s.dir); return Math.cos(a) * -dx + Math.sin(a) * -dz > 0.8; };
/** Where a light goes that stood on an island. null: the others show them all they need, or there is no such place. */
function moved(nav, pieces, gone, [x, z, a, cl, ph], lights) {
  const stops = nav.stops.filter((s) => s.cl === cl && s.two === ph && facing(nav, s, a) && sees(nav, s, x, z).length);
  const lacks = (s) => { const seen = new Set(lights.filter((l) => l[3] === cl && l[4] === ph && Math.cos(l[2] - a) > 0.8).flatMap((l) => sees(nav, s, l[0], l[1]))); return sees(nav, s, x, z).some((l) => !seen.has(l)); };
  const stop = stops.find(lacks);
  return stop ? place(nav, pieces, stop, x, z, a, lights, (u, v) => gone.some((r) => pointInRing(u, v, r))) : null;
}
/** Hangs a light there. post: on one that carries another already. */
export function hang(pieces, x, z, a, cl, ph, post) {
  for (const p of pieces.within(x, z, x, z)) {
    const S = p.c.s, low = (S.signals?.length || 0) - (S.signalUp?.length || 0) * 5, G = [...(S.signals || [])];
    G.splice(low, 0, Math.round((x - p.ox) * Q), Math.round((z - p.oz) * Q), Math.round(a * 1000), cl, ph + (post ? 4 : 0));
    (S.signals = Int16Array.from(G)), pieces.changed.add(p);
  }
}

/** The lights round a place: where each hangs, which way it looks, its group and its turn there. */
export const standing = (x, z, pieces = new Pieces()) => pieces.within(x - FAR, z - FAR, x + FAR, z + FAR).flatMap(({ c: { s: { signals: G = [] } }, ox, oz }) => Array.from({ length: G.length / 5 }, (_, k) => [ox + G[k * 5] / Q, oz + G[k * 5 + 1] / Q, G[k * 5 + 2] / 1000, G[k * 5 + 3], G[k * 5 + 4] & 3]));

/** Takes them away. How many there were. */
export function clear(nav = whole(), pieces = new Pieces()) {
  const all = islands(nav, pieces), count = { triangles: 0, stones: 0, things: 0, signs: 0, lights: 0, moved: 0 }, off = new Map(), put = [];
  for (const ring of all) for (const piece of pieces.of(ring)) {
    const { c, ox, oz } = piece, { s } = c, here = (A, step) => (k) => pointInRing(ox + A[k] / Q, oz + A[k + 1] / Q, ring);
    count.triangles += pave(piece, ring);
    const K = s.kerb || new Int16Array(0), stays = without(K, 4, (k) => inside(ring)([ox + K[k] / Q, oz + K[k + 1] / Q, ox + K[k + 2] / Q, oz + K[k + 3] / Q]));
    (count.stones += (K.length - stays.length) / 4), (s.kerb = stays);
    for (const [name, step] of Object.entries(THINGS)) if (s[name]) { const left = without(s[name], step, here(s[name])); (count.things += (s[name].length - left.length) / step), (s[name] = left); }
    for (const name of ['signs', 'traffic']) if (c[name]) { const left = c[name].filter((o) => !pointInRing(ox + o[0] / Q, oz + o[1] / Q, ring)); (count.signs += c[name].length - left.length), (c[name] = left); }
    const G = s.signals, low = G ? G.length / 5 - (s.signalUp?.length || 0) : 0;
    if (G) s.signals = without(G, 5, (k) => k / 5 < low && here(G)(k) && off.set([ox + G[k], oz + G[k + 1], G[k + 2]].join(), [ox + G[k] / Q, oz + G[k + 1] / Q, G[k + 2] / 1000, G[k + 3], G[k + 4] & 3]));
    pieces.changed.add(piece);
  }
  for (const light of off.values()) {
    const [x, z, a, cl, ph] = light, lights = standing(x, z, pieces);
    for (const l of lights) l.moved = put.some((p) => Math.hypot(p.x - l[0], p.z - l[1]) < 0.1);
    const to = moved(nav, pieces, all, light, lights);
    count.lights++;
    if (!to) continue;
    const post = put.some((p) => Math.hypot(p.x - to.x, p.z - to.z) < 0.1); // it hangs with the one that came here before
    hang(pieces, to.x, to.z, a, cl, ph, post);
    put.push(to), count.moved++;
    console.log('  a light moves', Math.hypot(to.x - x, to.z - z).toFixed(1), 'm, from', x.toFixed(1), z.toFixed(1), 'to', to.x.toFixed(1), to.z.toFixed(1), post ? 'on the same post' : '');
  }
  for (const { file, c } of pieces.changed) write(file, c);
  console.log(all.length, 'islands in the middle of a crossing taken away:', JSON.stringify(count), 'in', pieces.changed.size, 'pieces');
  return all.length;
}
if (process.argv[1] === fileURLToPath(import.meta.url)) clear();
