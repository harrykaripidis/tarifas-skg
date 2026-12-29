// A river that runs through a city, for one that has no sea (Larissa: the Πηνειός). It takes the place of the sea in the map: nothing is laid there, and one level sheet of water shows from below
// (src/world/sea.js). So all of its ground is measured from the water, and not from the sea: a river falls by a few metres on its way, and that slant is taken out of the whole land. Nobody sees half a metre in a kilometre.
import ClipperLib from 'clipper-lib';
import * as G from './geo.mjs';
import { STEP } from './bridges.mjs';

const SC = 100, { ptSubject, ptClip } = ClipperLib.PolyType, { ctIntersection, ctUnion } = ClipperLib.ClipType, { pftNonZero: NZ, pftEvenOdd: EO } = ClipperLib.PolyFillType;
const toC = (r) => { const c = r.map((p) => ({ X: Math.round(p[0] * SC), Y: Math.round(p[1] * SC) })); return ClipperLib.Clipper.Area(c) > 0 ? c : c.reverse(); }, fromC = (r) => r.map((p) => [p.X / SC, p.Y / SC]);
const run = (type, subj, clip, how) => { const c = new ClipperLib.Clipper(), out = new ClipperLib.Paths(); c.AddPaths(subj, ptSubject, true); if (clip.length) c.AddPaths(clip, ptClip, true); c.Execute(type, out, how, NZ); return out; };
const boxOf = (x0, z0, x1, z1) => [toC([[x0, z0], [x1, z0], [x1, z1], [x0, z1]])];
const BEYOND = 1500; // metres round the map for which its water is kept: the brim shows some of it
const ISLET = 60; // square metres: a smaller hole between two pieces of the river is none

/** The river as `sea` in coast.mjs gives the sea: its banks and islands are all in `islands`, outlines one way round and holes the other. */
export function river(els, P) {
  const rings = [...els.values()].filter((e) => e.type === 'way' && e.tags?.natural === 'water' && e.tags.water === 'river' && e.geometry?.length > 3).map((e) => toC(e.geometry.map(P))), { x0, z0, nx, nz } = G.CENTRE;
  const whole = run(ctUnion, rings, [], NZ), near = run(ctIntersection, whole, boxOf(x0 - BEYOND, z0 - BEYOND, x0 + (nx - 1) * G.CELL + BEYOND, z0 + (nz - 1) * G.CELL + BEYOND), NZ);
  return { ring: [], islands: near.filter((r) => Math.abs(ClipperLib.Clipper.Area(r)) > ISLET * SC * SC).map(fromC), piers: [], marinas: [], beaches: [], river: true };
}
/** What it has in a box: see `water` in coast.mjs. */
export const water = ({ islands }) => { const all = islands.map((r) => r.map((p) => ({ X: Math.round(p[0] * SC), Y: Math.round(p[1] * SC) }))); return (...box) => run(ctIntersection, all, boxOf(...box), EO).map(fromC); };

/** For every row of a grid what lies in these rings, an odd number of times. */
function fill(rings, { x0, z0, nx, nz }, each) {
  for (let j = 0; j < nz; j++) {
    const z = z0 + j * G.CELL, xs = [];
    for (const r of rings) for (let a = r.length - 1, b = 0; b < r.length; a = b++) if (r[a][1] > z !== r[b][1] > z) xs.push(r[a][0] + ((r[b][0] - r[a][0]) * (z - r[a][1])) / (r[b][1] - r[a][1]));
    xs.sort((a, b) => a - b);
    for (let k = 0; k + 1 < xs.length; k += 2) for (let i = Math.max(0, Math.ceil((xs[k] - x0) / G.CELL)); i < nx && x0 + i * G.CELL <= xs[k + 1]; i++) each(j * nx + i);
  }
}
/** Which points of the grid are wet. In the town the river is narrower than a square of the grid: so all four corners of a square with water in it are. From afar only they are seen (`addTerrain` in src/world/city.js), and ground at one of them would lie across the water. */
export function soak({ islands }, grid) {
  const { x0, z0, nx, nz } = grid, wet = new Uint8Array(nx * nz);
  fill(islands, grid, (k) => (wet[k] = 1));
  for (const r of islands) for (let a = r.length - 1, b = 0; b < r.length; a = b++) {
    const [ax, az] = r[a], dx = r[b][0] - ax, dz = r[b][1] - az, n = Math.ceil(Math.hypot(dx, dz) / 4) || 1;
    for (let s = 0; s <= n; s++) {
      const i = Math.floor((ax + (dx * s) / n - x0) / G.CELL), j = Math.floor((az + (dz * s) / n - z0) / G.CELL);
      if (i >= 0 && j >= 0 && i < nx - 1 && j < nz - 1) wet[j * nx + i] = wet[j * nx + i + 1] = wet[(j + 1) * nx + i] = wet[(j + 1) * nx + i + 1] = 1;
    }
  }
  return wet;
}

const FAR = 200; // metres from the water that the banks may reach
/** How far each point of a grid is from the water's edge, up to FAR. */
function fromBank({ islands }, { x0, z0, nx, nz }) {
  const out = new Float32Array(nx * nz).fill(FAR), C = G.CELL;
  for (const r of islands) for (let a = r.length - 1, b = 0; b < r.length; a = b++) {
    const [ax, az] = r[a], dx = r[b][0] - ax, dz = r[b][1] - az, ll = dx * dx + dz * dz || 1;
    for (let j = Math.max(0, Math.ceil((Math.min(az, az + dz) - FAR - z0) / C)); j < nz && z0 + j * C < Math.max(az, az + dz) + FAR; j++)
      for (let i = Math.max(0, Math.ceil((Math.min(ax, ax + dx) - FAR - x0) / C)); i < nx && x0 + i * C < Math.max(ax, ax + dx) + FAR; i++) {
        const x = x0 + i * C - ax, z = z0 + j * C - az, t = Math.min(1, Math.max(0, (x * dx + z * dz) / ll)), k = j * nx + i;
        out[k] = Math.min(out[k], Math.hypot(x - t * dx, z - t * dz));
      }
  }
  return out;
}

const LOWEST = 0.7, SHOW = 1.2; // metres above the water: no land is lower, and what lies far from the river is not
/** Measures the ground from the water. raw: the ground as the satellite saw it, which has the water in its lowest places; wet: from `soak`. */
export function settle(h, { x0, z0, nx }, raw, wet) {
  const levels = [], by = [-1, 0, 1].flatMap((i) => [-1, 0, 1].map((j) => i + j * nx));
  wet.forEach((w, k) => w && levels.push([x0 + (k % nx) * G.CELL, z0 + Math.floor(k / nx) * G.CELL, Math.min(...by.map((d) => raw[k + d] ?? raw[k]))]));
  // the plane through them, by least squares
  const A = [[0, 0, 0], [0, 0, 0], [0, 0, 0]], b = [0, 0, 0];
  for (const [x, z, y] of levels) { const v = [1, x / 1000, z / 1000]; v.forEach((p, i) => { b[i] += p * y; v.forEach((q, j) => (A[i][j] += p * q)); }); }
  const det = (m) => m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) - m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) + m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]), D = det(A);
  const c = [0, 1, 2].map((n) => det(A.map((row, i) => row.map((v, j) => (j === n ? b[i] : v)))) / D);
  for (let k = 0; k < h.length; k++) h[k] = Math.max(SHOW, h[k] - c[0] - (c[1] * (x0 + (k % nx) * G.CELL) + c[2] * (z0 + Math.floor(k / nx) * G.CELL)) / 1000);
  return c;
}

const BESIDE = 20; // metres from the water to a meadow that belongs to it
const FLAT = 0.02, STEEP = 0.21; // metres that the ground rises in a metre, on the meadow beside the water and on the bank behind it
/** Digs its bed. meadows: the green on both sides of the water, which lies nearly as low as that. Streets stay where they are: only bridges go on over it, and they get the height that the ground has lost. */
export function dig(h, { grid, wet, coast, meadows, edges, tracks, on, log }) {
  const { x0, z0, nx, nz } = grid, was = h.slice(), before = G.makeHeight(was, grid), after = G.makeHeight(h, grid), far = fromBank(coast, grid), kept = new Uint8Array(h.length), low = new Uint8Array(h.length);
  for (const r of meadows) { const its = []; fill([r], grid, (k) => far[k] < FAR && its.push(k)); if (its.some((k) => far[k] < BESIDE)) for (const k of its) low[k] = 1; }
  for (const e of [...edges, ...tracks.map((pts) => ({ pts, cls: 0, hw: 2 }))]) {
    if (e.cls >= 6 || (e.tags && on(e))) continue;
    for (let k = 1; k < e.pts.length; k++) {
      const [ax, az] = e.pts[k - 1], [bx, bz] = e.pts[k], l = Math.hypot(bx - ax, bz - az), nX = -(bz - az) / (l || 1), nZ = (bx - ax) / (l || 1);
      for (let d = 0; d <= l; d += 3) for (const o of [-e.hw - 2, 0, e.hw + 2]) {
        const i = Math.floor((ax + ((bx - ax) * d) / (l || 1) + nX * o - x0) / G.CELL), j = Math.floor((az + ((bz - az) * d) / (l || 1) + nZ * o - z0) / G.CELL);
        for (const [p, q] of [[i, j], [i + 1, j], [i, j + 1], [i + 1, j + 1]]) if (p >= 0 && q >= 0 && p < nx && q < nz) kept[q * nx + p] = 1;
      }
    }
  }
  let dug = 0;
  for (let k = 0; k < h.length; k++) {
    if (kept[k]) continue;
    const top = wet[k] ? 0.4 : low[k] ? LOWEST + 0.3 + FLAT * far[k] : LOWEST + STEEP * Math.max(0, far[k] - 4);
    if (h[k] > top) (h[k] = Math.round(top * 10) / 10), dug++;
  }
  let bridges = 0;
  for (const e of edges) {
    if (!on(e)) continue;
    const len = e.pts.reduce((s, p, k) => s + (k ? Math.hypot(p[0] - e.pts[k - 1][0], p[1] - e.pts[k - 1][1]) : 0), 0), n = e.up ? e.up.length - 1 : Math.max(1, Math.round(len / STEP));
    const at = (d) => { for (let k = 1; ; k++) { const [a, b] = [e.pts[k - 1], e.pts[k]], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (d <= l || k === e.pts.length - 1) { const t = Math.min(1, d / (l || 1)); return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; } d -= l; } };
    // straight from one end to the other, as high as the banks are
    const y0 = before(...at(0)), y1 = before(...at(len)), up = Array.from({ length: n + 1 }, (_, k) => Math.round(((e.up?.[k] || 0) + y0 + ((y1 - y0) * k) / n - after(...at((len * k) / n))) * 100) / 100);
    if (up.some((v) => Math.abs(v) > 0.3)) (e.up = up), bridges++;
  }
  log('the bed of the river:', dug, 'points of the ground dug,', bridges, 'pieces of street on bridges over it');
}
