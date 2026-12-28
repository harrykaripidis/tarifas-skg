// Gives Athens the hills it has. The map was made with one survey by radar, blurred over 80 m, and in the south with nothing higher than 150 m: 124 km of streets of Ilioupoli, Argyroupoli, Glyfada and Voula
// lay on a table, and the hills of Piraeus lost up to half of their height. This lays better heights under the map that is there; streets, houses and pieces stay as they are.
//   python tools/planet/heights.py data/raw,data/raw/south 37.9755 23.7348 -11500 -6750 67 84 0.4       both surveys without the roofs, in data/raw/land.bin, half a minute (it needs data/raw/dem, tools/fetch-dem.mjs)
//   node tools/ground.mjs [out: a folder instead of public/, to compare]       then more, hills, beyond, fuel, pieces. It starts from the heights in public/ and keeps their level, so give it those of tools/build-map.mjs and not its own
// Compared with cars that have a barometer in their camera (Mapillary, two drives or more over the same stretch): over 50 m (3,006 stretches) the slopes agree at 0.75 and not 0.68, over 100 m (1,280) at 0.81 and not 0.74, over 200 m (354) at 0.89 and not 0.80.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as G from './geo.mjs';
import { sea, soak } from './coast.mjs';
import { gentle, readHeights, streetsOf } from './gentle.mjs';
import { ROCKS } from '../src/cities/athens/rocks.js';
import { inside, SITE } from '../src/cities/athens/airfield-plan.js';
import { LIFTS } from '../src/cities/athens/lifts.js';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), at = (f) => path.join(root, 'public', f), to = process.argv[2] || at(''), read = (f) => JSON.parse(fs.readFileSync(at(f), 'utf8'));
const { x0, z0, nx, nz } = G.WHOLE, N = nx * nz, C = G.CELL, xOf = (k) => x0 + (k % nx) * C, zOf = (k) => z0 + Math.floor(k / nx) * C;
const SHEETS = [['south', G.SOUTH], ['map', G.CENTRE]].map(([name, sheet]) => ({ name, sheet, i: (sheet.x0 - x0) / C, j: (sheet.z0 - z0) / C, was: readHeights(at(`${name}/height.bin`)) }));
const b = fs.readFileSync(path.join(root, 'data/raw/land.bin')), real = new Float32Array(b.buffer.slice(b.byteOffset, b.byteOffset + N * 4));
const was = new Float32Array(N).fill(NaN);
for (const { sheet, i, j, was: h } of SHEETS) for (let v = 0; v < sheet.nz; v++) was.set(h.subarray(v * sheet.nx, (v + 1) * sheet.nx), (j + v) * nx + i);

const smooth = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
/** Three times the mean over a square is as good as a bell. */
function blur(v, r) {
  for (let n = 0; n < 6; n++) {
    const [w, h, a, b] = n % 2 ? [nx, nz, 1, nx] : [nz, nx, nx, 1], out = new Float64Array(N);
    for (let j = 0; j < w; j++) for (let i = -r, sum = 0; i < h + r; i++) { if (i + r < h) sum += v[j * a + (i + r) * b]; if (i - r > 0) sum -= v[j * a + (i - r - 1) * b]; if (i >= 0 && i < h) out[j * a + i * b] = sum; }
    v = out;
  }
  return v;
}
/** How far every point is from the nearest of some places, up to `most`. */
function away(places, most) {
  const out = new Float32Array(N).fill(most), r = Math.ceil(most / C);
  for (const [x, z, less = 0] of places) {
    const a = Math.round((x - x0) / C), b = Math.round((z - z0) / C);
    for (let j = Math.max(0, b - r); j <= Math.min(nz - 1, b + r); j++) for (let i = Math.max(0, a - r); i <= Math.min(nx - 1, a + r); i++) out[j * nx + i] = Math.min(out[j * nx + i], Math.max(0, Math.hypot(x0 + i * C - x, z0 + j * C - z) - less));
  }
  return out;
}
const along = (pts, step = 10) => pts.flatMap(([x, z], k) => { const [a, b] = pts[k + 1] || [x, z], n = Math.max(1, Math.ceil(Math.hypot(a - x, b - z) / step)); return Array.from({ length: n }, (_, m) => [x + ((a - x) * m) / n, z + ((b - z) * m) / n]); });

// ---- what stays as it is: streets that run over or under others, whose walls and roofs are made for this ground, the two rocks, the marble stadium and the old airport
const centre = read('map/graph.json'), south = read('south/graph.json'), streets = [...streetsOf(centre), ...streetsOf(south)], shift = streetsOf(centre).length - south.after[2];
const lifted = [...LIFTS, ...south.lifts.map(([i, up]) => [i + shift, up])].filter(([, up]) => up.some((v) => Math.abs(v) > 5)).flatMap(([i]) => along(streets[i][0]));
const near = away(lifted, 200), rocks = away([...ROCKS.acropolis.ring, [-720, 420, 60]], 200), top = away([[757, -707, 170]], 200), stadium = away(along([[591, 863], [490, 695]]), 200);
const corner = away(along([[G.CENTRE.x0 - G.BRIM - 50, G.SOUTH.z0], [G.CENTRE.x0, G.SOUTH.z0]]), 300); // streets that leave the south to the north find the ground of the centre's edge there
const P = (p) => [G.toX(p.lon), G.toZ(p.lat)], coast = sea(path.join(root, 'data/raw/south'), P), wet = soak(coast, G.WHOLE), shore = away([coast.ring.slice(0, -3), ...coast.islands].flatMap((r) => along(r)), 500);
// So many metres from the water the land is no higher than this: round a harbour the surveys take quays, ships and halls for land. Behind that the cliffs of Kastella and Piraiki may begin.
const RISE = (d) => 1.8 + d * 0.05 + (d / 45) ** 2 + (Math.max(0, d - 40) / 12) ** 2, QUAY = 1.4;
// And a quay is level: the harbour of Piraeus was measured with its ferries in it, which are as high as a house of ten floors.
const QUAYS = /^(Πάροδος Ακτής Μιαούλη|Ακτή (Μιαούλη|Κονδύλη|Καλιμασσιώτη|Ποσειδώνος|Τζελέπη|Μουτσοπούλου|Αλέξανδρου Κουμουνδούρου|Αθηνάς Δηλαβέρη))$/, names = [...centre.names, ...south.names];
const quay = away(south.edges.filter((e) => QUAYS.test(names[e[3]][0])).flatMap((e) => along(streetsOf({ edges: [e] })[0][0])), 200), LEVEL = (d) => 3.5 + Math.max(0, d - 14) * 0.08 + (Math.max(0, d - 50) / 14) ** 2;
const table = Float64Array.from(was, (v) => (Math.abs(v - 150.3) < 0.7 ? 1 : 0)), beside = blur(table, 5);

// ---- as a whole the old ground is some metres higher, where the houses stand close: nobody sees that, so it stays, and only the shape changes
const same = Float64Array.from(was, (v, k) => (!(v > 0) || wet[k] || shore[k] < 500 || beside[k] > 0 || Math.abs(v - real[k]) > 12 || top[k] < 200 || rocks[k] < 150 ? 0 : 1)), sum = blur(same.map((s, k) => (s ? was[k] - real[k] : 0)), 14), many = blur(same, 14);
const wide = blur(sum, 24), most = blur(many, 24), h = new Float32Array(N);
for (let k = 0; k < N; k++) {
  if (Number.isNaN(was[k])) { h[k] = real[k]; continue; }
  if (wet[k] || inside([xOf(k), zOf(k)], SITE)) { h[k] = was[k]; continue; }
  const s = many[k] / 29 ** 6, higher = (s > 0.02 ? sum[k] / many[k] : 0) * smooth(0.02, 0.3, s) + (most[k] > 0 ? (wide[k] / most[k]) * smooth(0, 1e-3, most[k] / 29 ** 6 / 49 ** 6) : 0) * (1 - smooth(0.02, 0.3, s)); // from further away where all around is the sea or the table, and nothing any more on the far mountains
  const now = Math.max(QUAY, Math.min(real[k] + higher * smooth(0, 600, shore[k] < 500 ? shore[k] : 600), shore[k] < 200 ? RISE(shore[k]) : Infinity, quay[k] < 200 ? LEVEL(quay[k]) : Infinity));
  const keep = Math.min(smooth(40, 150, near[k]), smooth(30, 160, rocks[k]), smooth(0, 180, top[k]), smooth(75, 160, stadium[k]), smooth(60, 300, corner[k]));
  h[k] = Math.round((was[k] + (now - was[k]) * keep) * 10) / 10;
}
const gentled = gentle(h, streets, { sheet: G.WHOLE, still: (k) => wet[k] || near[k] < 30 });

// ---- the files, and what stands on that ground with a height of its own: the boxes of the skyline and the landmarks
const old = G.makeHeight(was.map((v, k) => (Number.isNaN(v) ? h[k] : v)), G.WHOLE), now = G.makeHeight(h, G.WHOLE);
let moved = 0, most1 = 0;
for (const { name, sheet, i, j } of SHEETS) {
  const out = path.join(to, name), mine = new Int16Array(sheet.nx * sheet.nz);
  fs.mkdirSync(out, { recursive: true });
  for (let v = 0; v < sheet.nz; v++) for (let u = 0; u < sheet.nx; u++) mine[v * sheet.nx + u] = Math.round(h[(j + v) * nx + i + u] * 10);
  const f = fs.readFileSync(at(`${name}/far.bin`)), far = new Int16Array(f.buffer.slice(f.byteOffset, f.byteOffset + f.length)), [fx, fz, fine] = sheet.at, marks = read(`${name}/landmarks.json`), by = (x, z) => now(x, z) - old(x, z);
  for (let k = 0; k < far.length; k += 8) far[k + 6] += Math.round(by(far[k] / fine + fx, far[k + 1] / fine + fz) * 10);
  for (const l of marks) { const d = by(l.x, l.z); if (Math.abs(d) > 0.05) (l.y = +(l.y + d).toFixed(2)), moved++, (most1 = Math.max(most1, Math.abs(d))); }
  fs.writeFileSync(path.join(out, 'height.bin'), Buffer.from(mine.buffer)), fs.writeFileSync(path.join(out, 'far.bin'), Buffer.from(far.buffer)), fs.writeFileSync(path.join(out, 'landmarks.json'), JSON.stringify(marks));
}
console.log(`${gentled} points laid flatter for cabs; ${moved} landmarks moved, by up to ${most1.toFixed(1)} m; the highest ground is at ${h.reduce((m, v, k) => (Number.isNaN(was[k]) ? m : Math.max(m, v)), 0).toFixed(0)} m`);
