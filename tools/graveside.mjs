// The walls of cemeteries that OpenStreetMap draws along the middle of the street outside: they move in, to the back of the pavement. tools/cemetery.mjs built them on that outline, and only left gaps where
// a street crosses it. Works on the pieces as they are, and may run as often as one likes; run it after tools/build-map.mjs, and after whatever widens a street:  node tools/graveside.mjs [try]
//   c/*.bin   the walls, without the tombs and trees that would end up out on the pavement
import { fileURLToPath } from 'node:url';
import { CHUNK, Hash, X0, Z0 } from './geo.mjs';
import { everything } from './dividers.mjs';
import { open, Town, write } from './halfup.mjs';
import { liftAt, onStreet } from '../src/game/decks.js';

const Q = 50, REACH = 9, STEP = 0.1; // metres that a wall moves at most, and at a time
const OUT = 0.15, BACK = 0.2, CLOSE = 0.5; // metres from the kerb at which a wall is in the way, from the back of the pavement to where it goes, and from the kerb where there is no room for a pavement
const SIDE = 16; // metres to each side of a wall where tombs say which one is the cemetery
const LEVEL = 2; // metres up or down: another street that far away passes over or under
const { hypot, max, min, round, ceil } = Math;

/** Metres of room between a place and the nearest street, `walk`: and its pavement. cls: of no lesser streets than these. */
export function room(nav, x, z, walk = false, cls = 9) {
  let least = 30;
  const seen = new Set();
  for (const { e } of nav.hash.query(x - 14, z - 14, x + 14, z + 14)) {
    if (seen.has(e) || e.cls > cls) continue;
    seen.add(e);
    const [d, s] = onStreet(e, x, z);
    if (Math.abs(liftAt(e, s)) < LEVEL) least = min(least, d - e.hw - (walk ? e.walk || 0 : 0));
  }
  return least;
}

/** Does the way of the cemetery itself that is at x, z go through this wall, and not along it? */
function across(nav, [ax, az, bx, bz], x, z) {
  const l = hypot(bx - ax, bz - az) || 1;
  return [...nav.hash.query(x - 5, z - 5, x + 5, z + 5)].every(({ e }) => {
    const [d, s] = onStreet(e, x, z), [, , ux, uz] = nav.at(e, s);
    return e.cls < 6 || d > e.hw || Math.abs((ux * (bx - ax) + uz * (bz - az)) / l) < 0.7;
  });
}
/** walls: [ax, az, bx, bz, whether it is a gate] end to end, in metres. tombs: [x, z]. Returns for each wall where it goes, itself if it stays, null if a street takes up all of it, or with a 1 at the end if it has to be a gate. */
export function aside(nav, walls, tombs) {
  const key = (x, z) => `${round(x * 10)},${round(z * 10)}`, graves = new Hash(SIDE), ends = new Map();
  for (const t of tombs) graves.insert(...t, ...t, t);
  const facing = walls.map(([ax, az, bx, bz]) => {
    const l = hypot(bx - ax, bz - az) || 1, n = [-(bz - az) / l, (bx - ax) / l], x = (ax + bx) / 2, z = (az + bz) / 2;
    let sum = 0;
    for (const [u, v] of graves.query(x - SIDE, z - SIDE, x + SIDE, z + SIDE)) if (hypot(u - x, v - z) < SIDE) sum += (u - x) * n[0] + (v - z) * n[1] > 0 ? 1 : -1;
    return { n, sum, l };
  });
  // the outline goes round one way: where no tomb is near, the walls before and after say which side it is
  const at = new Map();
  walls.forEach((w, k) => { for (const p of [key(w[0], w[1]), key(w[2], w[3])]) at.has(p) ? at.get(p).push(k) : at.set(p, [k]); });
  const group = new Array(walls.length).fill(-1), says = [];
  walls.forEach((_, k) => {
    if (group[k] >= 0) return;
    const todo = [k], g = says.push(0) - 1;
    for (group[k] = g; todo.length; ) { const m = todo.pop(), w = walls[m]; says[g] += facing[m].sum; for (const p of [key(w[0], w[1]), key(w[2], w[3])]) for (const o of at.get(p)) if (group[o] < 0) (group[o] = g), todo.push(o); }
  });
  const into = (k) => { const s = says[group[k]] || facing[k].sum; return s ? facing[k].n.map((v) => v * Math.sign(s)) : null; };
  const corner = (x, z) => {
    const p = key(x, z);
    if (ends.has(p)) return ends.get(p);
    const n = at.get(p).map(into).filter(Boolean).reduce((s, v) => [s[0] + v[0], s[1] + v[1]], [0, 0]), l = hypot(...n);
    let to = room(nav, x, z) > OUT ? [x, z] : null;
    if (!to && l > 0.1) for (const [wide, need, cls] of [[true, BACK], [false, CLOSE], [true, BACK, 5]]) for (let d = STEP; !to && d < REACH; d += STEP) { const q = [x + (n[0] / l) * d, z + (n[1] / l) * d]; if (room(nav, ...q, wide, cls) > need) to = q; }
    ends.set(p, to);
    return to;
  };
  return walls.map((w) => {
    const a = corner(w[0], w[1]), b = corner(w[2], w[3]);
    if (!a || !b) return null;
    const to = [...a, ...b], n = ceil(hypot(b[0] - a[0], b[1] - a[1]) / 0.5) || 1;
    let gate = false;
    for (let k = 0; k <= n; k++) {
      const x = a[0] + ((b[0] - a[0]) * k) / n, z = a[1] + ((b[1] - a[1]) * k) / n;
      if (room(nav, x, z) >= OUT - 0.1) continue;
      if (room(nav, x, z, false, 5) < OUT - 0.1 || !across(nav, to, x, z)) return null;
      gate = true;
    }
    if (gate) return w[4] && to.every((v, k) => Math.abs(v - w[k]) < 0.3) ? w : [...to, 1];
    return to.every((v, k) => Math.abs(v - w[k]) < 0.05) ? w : to;
  });
}
/** Is x, z between a wall and where it was, or so near to it that a tomb would stick out? */
export function left(x, z, was, now) {
  const [ax, az, bx, bz] = now, l = hypot(bx - ax, bz - az) || 1, u = ((x - ax) * (bx - ax) + (z - az) * (bz - az)) / l, v = ((x - ax) * (bz - az) - (z - az) * (bx - ax)) / l;
  const out = ((was[0] + was[2] - ax - bx) / 2) * ((bz - az) / l) - ((was[1] + was[3] - az - bz) / 2) * ((bx - ax) / l);
  return u > -0.5 && u < l + 0.5 && v * Math.sign(out) > -0.7 && Math.abs(v) < max(1, Math.abs(out)) + 0.7;
}

/** What a cab would run into in the middle of a street: [what, piece, x, z, metres into it]. In a park, or behind the gate of a barracks, a wall may well cross the way. */
export function inTheRoad(nav, town, kinds) {
  const out = [];
  for (const [key, files] of town.files) {
    const [i, j] = key.split('_').map(Number), c = open(files[0]), F = c.s.fences || [];
    (c.ox = X0 + i * CHUNK), (c.oz = Z0 + j * CHUNK);
    const all = { 'graveside.mjs': [], gates: [] };
    for (let k = 0; k < F.length; k += 6) all[F[k + 5] ? 'gates' : 'graveside.mjs'].push([0, 1, 2, 3].map((q) => (q % 2 ? c.oz : c.ox) + F[k + q] / Q));
    for (const [name, f] of Object.entries(kinds)) all[name] = f(i, j, c);
    for (const [name, list] of Object.entries(all)) for (const [ax, az, bx, bz] of list) {
      const n = ceil(hypot(bx - ax, bz - az) / 0.5) || 1;
      let least = 0, at;
      for (let k = 0; k <= n; k++) { const x = ax + ((bx - ax) * k) / n, z = az + ((bz - az) * k) / n, r = room(nav, x, z, false, name === 'sites' || name === 'gates' ? 5 : 9); if (r < least) (least = r), (at = [round(x), round(z)]); }
      if (least < -0.15) out.push([name, key, ...at, least.toFixed(1)].join(' '));
    }
  }
  return out;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const nav = everything(), town = new Town(), dry = process.argv.includes('try'), all = [], tombs = [], pieces = [];
  for (const [key, files] of town.files) for (const file of files) {
    const c = open(file), [i, j] = key.split('_').map(Number), ox = X0 + i * CHUNK, oz = Z0 + j * CHUNK, F = c.s.fences || [], T = c.s.tombs || [], own = [];
    for (let k = 0; k < F.length; k += 6) own.push(all.push([ox + F[k] / Q, oz + F[k + 1] / Q, ox + F[k + 2] / Q, oz + F[k + 3] / Q, F[k + 5]]) - 1);
    for (let k = 0; k < T.length; k += 4) tombs.push([ox + T[k] / Q, oz + T[k + 1] / Q]);
    pieces.push({ key, file, c, ox, oz, own });
  }
  const now = aside(nav, all, tombs), changed = all.map((w, k) => k).filter((k) => now[k] !== all[k]), sum = { moved: 0, gone: 0, gates: 0, tombs: 0, trees: 0, far: 0, pieces: 0 };
  for (const k of changed) if (now[k]) sum.moved++, now[k][4] && sum.gates++, (sum.far = max(sum.far, hypot(now[k][0] - all[k][0], now[k][1] - all[k][1]))); else sum.gone++;
  const swept = changed.filter((k) => now[k]);
  for (const { key, file, c, ox, oz, own } of pieces) {
    const F = c.s.fences || [], keep = (list, what) => {
      if (!list?.length) return list;
      const stay = [];
      for (let k = 0; k < list.length; k += 4) { const x = ox + list[k] / Q, z = oz + list[k + 1] / Q; if (swept.some((n) => Math.abs(all[n][0] - x) < 20 && Math.abs(all[n][1] - z) < 20 && left(x, z, all[n], now[n]))) sum[what]++; else stay.push(...list.subarray(k, k + 4)); }
      return stay.length < list.length ? Int16Array.from(stay) : list;
    };
    const walls = own.flatMap((n, k) => (now[n] ? [...now[n].slice(0, 4).map((v, q) => round((v - (q % 2 ? oz : ox)) * Q)), F[k * 6 + 4], now[n][4] || F[k * 6 + 5]] : [])), T = keep(c.s.tombs, 'tombs'), R = swept.length ? keep(c.s.trees, 'trees') : c.s.trees;
    if (T === c.s.tombs && R === c.s.trees && !own.some((n) => now[n] !== all[n])) continue;
    sum.pieces++;
    (c.s.fences = Int16Array.from(walls)), T && (c.s.tombs = T), R && (c.s.trees = R);
    if (!dry) write(file, c);
  }
  console.log(sum);
  if (dry) { const l = {}; pieces.forEach(({ key, own }) => own.forEach((n) => { if (!now[n]) (l[key] ??= []).push(all[n].slice(0, 2).map(round).join()); })); console.log('without a place:', l); }
}
