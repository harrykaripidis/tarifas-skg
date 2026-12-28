// The streets just inside the western, northern and eastern edges of the centre, where the map ends before its ground does: until now there was nothing but slabs between the houses of tools/rim.mjs.
// Nobody drives there, so they are only drawn: asphalt between two kerbs, laid over the pieces of the map by src/world/edge.js. The grounds of ΟΑΚΑ (tools/oaka.mjs) lie there as well: car parks, dry grass, rows of cypresses.
// From data/raw/edge.json (tools/fetch-edge.py). Writes src/cities/athens/edge-map.js.
//   usage: node tools/edge.mjs        some seconds. Again after a new map, and after tools/rim.mjs
import fs from 'node:fs';
import earcut from 'earcut';
import { fileURLToPath } from 'node:url';
import { segDist } from './cemetery.mjs';
import * as G from './geo.mjs';
import { piece } from './greens.mjs';
import { EMPTY, GRASS, LOTS, ROWS } from './oaka.mjs';

const root = new URL('../', import.meta.url), { CENTRE: S, CHUNK, X0, Z0, pointInRing } = G, hyp = Math.hypot;
const DEEP = 330, STEP = 2, SHORT = 9, INTO = 3; // metres: from the edge; between two looks at the ground; what is shorter is no street; and how far a new one goes into the old one that it goes on from
const HALF = { motorway: [0, 6.5], trunk: [0, 6.5], primary: [1, 5.2], secondary: [2, 4.6], tertiary: [3, 4], unclassified: [4, 3.4], residential: [4, 3.4], living_street: [5, 2.8] }, LEAST = 2.2, WALL = 0.9; // half as wide as in tools/build-map.mjs, and what is left between it and a house
const BARE = ['ground', 'grass', 'forest'], EAST = S.x0 + S.ni * CHUNK, SOUTH = S.z0 + S.nj * CHUNK;
const boxOf = (r) => [Math.min(...r.map((p) => p[0])), Math.min(...r.map((p) => p[1])), Math.max(...r.map((p) => p[0])), Math.max(...r.map((p) => p[1]))], pairs = (l) => Array.from({ length: l.length / 2 }, (_, k) => [l[k * 2], l[k * 2 + 1]]), dm = (v) => Math.round(v * 10);
const flat = (pts) => { let x = 0, z = 0; return pts.flatMap(([a, b]) => { const d = [dm(a) - x, dm(b) - z]; (x += d[0]), (z += d[1]); return d; }); };

const seen = new Map();
/** What the map has at a place: a layer of the ground, 'house', or nothing. */
function look(i, j) {
  const k = `${i}_${j}`;
  if (!seen.has(k)) {
    const map = piece(i, j);
    if (map) {
      map.ground = new G.Hash(20), map.walls = new G.Hash(30);
      for (const l of ['asphalt', 'walk', 'ped', 'pitch', 'water', 'rock', ...BARE]) for (const t of map.tris(l)) map.ground.insert(...boxOf(t), [l, t]);
      for (const r of map.house) map.walls.insert(...boxOf(r), r);
    }
    seen.set(k, map);
  }
  return seen.get(k);
}
function under(x, z) {
  const map = look(Math.floor((x - X0) / CHUNK), Math.floor((z - Z0) / CHUNK));
  if (!map) return null;
  for (const r of map.walls.query(x, z, x, z)) if (pointInRing(x, z, r)) return 'house';
  for (const [l, t] of map.ground.query(x, z, x, z)) if (pointInRing(x, z, t)) return l;
  return null;
}
/** Metres to the nearest wall. */
function gap(x, z, most) {
  let d = most;
  for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const map = look(Math.floor((x + a * most - X0) / CHUNK), Math.floor((z + b * most - Z0) / CHUNK)); if (map) for (const r of map.walls.query(x - most, z - most, x + most, z + most)) r.forEach((p, k) => (d = Math.min(d, segDist(x, z, p, r[(k + 1) % r.length])))); }
  return d;
}
const inside = (x, z) => x > S.x0 && x < EAST && z > S.z0 && z < SOUTH && Math.min(x - S.x0, EAST - x, z - S.z0) < DEEP && G.central(x, z);
/** Without the corners that change nothing. */
function plain(l, e = 0.35) {
  if (l.length < 3) return l;
  let far = 0, at = 0;
  for (let k = 1; k < l.length - 1; k++) { const d = segDist(...l[k], l[0], l.at(-1)); if (d > far) (far = d), (at = k); }
  return far <= e ? [l[0], l.at(-1)] : [...plain(l.slice(0, at + 1), e).slice(0, -1), ...plain(l.slice(at), e)];
}

export function write() {
  const roads = [];
  let long = 0;
  for (const [kind, cls, lanes, one, line] of JSON.parse(fs.readFileSync(new URL('data/raw/edge.json', root), 'utf8'))) {
    if (kind !== 'street') continue;
    const pts = pairs(line), [sort, half] = HALF[cls.replace('_link', '')], full = /_link/.test(cls) ? 3 : lanes ? Math.max((lanes * 3.15 + (sort >= 3 ? 2.2 : 0.8)) / 2, sort >= 5 ? 2 : 2.9) : one && sort <= 2 ? 3.6 : half;
    // every two metres: is there a street already?
    const all = pts.slice(1).flatMap((b, k) => { const a = pts[k], n = Math.max(1, Math.ceil(hyp(b[0] - a[0], b[1] - a[1]) / STEP)); return Array.from({ length: n }, (_, q) => [a[0] + ((b[0] - a[0]) * q) / n, a[1] + ((b[1] - a[1]) * q) / n]); }).concat([pts.at(-1)]);
    const is = all.map(([x, z]) => (inside(x, z) ? under(x, z) : null)), none = is.map((l) => BARE.includes(l) || l === 'walk' || l === 'ped');
    for (let k = 0; k < all.length; k++) {
      if (!none[k]) continue;
      let e = k;
      while (none[e + 1]) e++;
      if (is.slice(k, e + 1).filter((l) => BARE.includes(l)).length * STEP > SHORT) {
        // it begins in the old street, and is no wider than the houses leave it
        let [from, to] = [k, e];
        while (from > 0 && k - from < INTO / STEP && is[from - 1] === 'asphalt') from--;
        while (to < all.length - 1 && to - e < INTO / STEP && is[to + 1] === 'asphalt') to++;
        const way = all.slice(from, to + 1), hw = Math.max(LEAST, Math.min(full, ...way.map((p) => gap(...p, full + WALL) - WALL)));
        roads.push([sort, dm(hw), ...flat(plain(way))]), (long += (to - from) * STEP);
      }
      k = e;
    }
  }
  const triangles = (r) => { const p = pairs(r), id = earcut(r); return Array.from({ length: id.length / 3 }, (_, k) => flat([0, 1, 2].map((e) => p[id[k * 3 + e]]))); };
  return { roads, long, grass: GRASS.flatMap(triangles), lots: LOTS.flatMap(triangles), rows: ROWS.map((r) => flat(pairs(r))), empty: EMPTY.map((r) => flat(pairs(r))) };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const w = write();
  fs.writeFileSync(new URL('src/cities/athens/edge-map.js', root), `// Written by tools/edge.mjs. All in tenths of a metre, each place from the one before it. ROADS: [sort of street, half its width, x, z, ...]. GRASS and LOTS: triangles of dry grass and of car parks. ROWS: cypresses.
// EMPTY: where nobody's house stands, whatever the lists of houses say.
export const ROADS = ${JSON.stringify(w.roads)};
export const GRASS = ${JSON.stringify(w.grass)};
export const LOTS = ${JSON.stringify(w.lots)};
export const ROWS = ${JSON.stringify(w.rows)};
export const EMPTY = ${JSON.stringify(w.empty)};
`);
  console.log(`${w.roads.length} streets, ${Math.round(w.long / 1000)} km, ${w.rows.length} rows of trees, ${Math.round(fs.statSync(new URL('src/cities/athens/edge-map.js', root)).size / 1024)} KB`);
}
