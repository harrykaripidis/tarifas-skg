// Rock that stands out of the ground of Τουρκοβούνια: where the avenue to Γαλάτσι was cut through the hill, and what the old quarries have left of its summits. The heights of the map have a point every 25 metres and
// melt all of this into gentle slopes. One mesh for all of it, of the material of the Acropolis (monuments.js); the trees of the worker stand on top of it (`raise`), and a cab runs into it (`walls`).
import { CHUNK, rnd, X0, Z0 } from '../../../tools/geo.mjs';

const { hypot, max, min, sqrt } = Math;
/** A cutting: along the foot of the rock x, z and how high it stands there, in metres. The rock is on the left of that line, and `back` metres behind it the slope of the hill has caught up. */
export const CUTTINGS = [
  { back: 24, wall: 1.05, line: [[2343.5, -3581, 0.4], [2343, -3590, 3.6], [2344, -3600, 6.6], [2346.3, -3615, 8.8], [2348.8, -3630, 9.6], [2351.3, -3645, 9.2], [2353, -3659, 6.4], [2354, -3672, 0.6]] },
];
/** A summit: its middle, how far it reaches there and across, which way it is turned, and how high it stands over the ground of the map. */
export const SUMMITS = [
  { x: 2494, z: -4074, a: 34, b: 25, turn: 0.5, high: 24 },
  { x: 2536, z: -3922, a: 36, b: 24, turn: -0.4, high: 19 },
  { x: 2424, z: -3966, a: 26, b: 19, turn: 1.1, high: 14 },
  { x: 2478, z: -3692, a: 27, b: 20, turn: 0.2, high: 18 },
  { x: 2546, z: -4196, a: 26, b: 20, turn: 0.9, high: 17 },
  { x: 2440, z: -4262, a: 38, b: 13, turn: -1.2, high: 16 },
];
const FACE = 2.6, KERB = 0.14; // metres: how far a cut face leans back, and what the ground lies above the heights of the map

const smooth = (t) => { t = max(0, min(1, t)); return t * t * (3 - 2 * t); };
/** Between 0 and 1, changing slowly from place to place. */
function noise(x, z, size, seed) {
  const u = x / size, v = z / size, a = Math.floor(u), b = Math.floor(v), p = smooth(u - a), q = smooth(v - b), r = (i, j) => rnd(a + i, b + j, seed);
  return (r(0, 0) * (1 - p) + r(1, 0) * p) * (1 - q) + (r(0, 1) * (1 - p) + r(1, 1) * p) * q;
}
/** How much of its height a cutting has so many metres behind its foot, and a summit so far from its middle, 1 being its rim. */
const slope = (d, back) => (d < 0 ? 0 : d < FACE ? 0.12 + 0.88 * (d / FACE) ** 0.8 : 1 - smooth((d - FACE) / (back - FACE)));
const hump = (t, x, z) => { const e = t + 0.32 * (noise(x, z, 11, 3) - 0.5) + 0.12 * (noise(x, z, 4, 5) - 0.5); return e >= 1 ? 0 : e > 0.62 ? 0.72 * smooth((1 - e) / 0.38) ** 0.7 : 0.72 + 0.28 * (1 - e / 0.62); }; // steep where it was quarried, and rounder on top

const reach = ({ x, z, a, b }) => [x, z, max(a, b) * 1.3];
const BOX = [...CUTTINGS.flatMap(({ back, line }) => line.map(([x, z]) => [x, z, back])), ...SUMMITS.map(reach)].reduce((b, [x, z, r]) => [min(b[0], x - r), min(b[1], z - r), max(b[2], x + r), max(b[3], z + r)], [1e9, 1e9, -1e9, -1e9]);
/** How far the ground is raised at a place of the map: nothing nearly everywhere. */
export function raise(x, z) {
  let y = 0;
  if (x < BOX[0] || z < BOX[1] || x > BOX[2] || z > BOX[3]) return y;
  for (const { back, line } of CUTTINGS) for (let k = 1; k < line.length; k++) {
    const [[ax, az, ah], [bx, bz, bh]] = [line[k - 1], line[k]], l = hypot(bx - ax, bz - az), t = ((x - ax) * (bx - ax) + (z - az) * (bz - az)) / (l * l), d = ((x - ax) * -(bz - az) + (z - az) * (bx - ax)) / l;
    if (t >= 0 && t <= 1 && d > 0 && d < back) y = max(y, (ah + (bh - ah) * t) * slope(d, back));
  }
  for (const s of SUMMITS) { const r = around(s, x, z); if (r < 1.3) y = max(y, s.high * hump(r, x, z)); }
  return y;
}
function around({ x, z, a, b, turn }, px, pz) {
  const c = Math.cos(turn), s = Math.sin(turn), dx = px - x, dz = pz - z;
  return sqrt(((dx * c + dz * s) / a) ** 2 + ((dz * c - dx * s) / b) ** 2);
}

/** What stops a cab. */
export const walls = (i, j) => CUTTINGS.flatMap(({ line }) => line.slice(1).map((b, k) => [line[k][0], line[k][1], b[0], b[1]])).filter(([a, b, c, d]) => Math.floor(((a + c) / 2 - X0) / CHUNK) === i && Math.floor(((b + d) / 2 - Z0) / CHUNK) === j);

/** All of it as triangles: { pos, col, glow }, for monuments.js. H: the ground; fine: for the strong machines, twice as close. Colours from 0 to 1, as one sees them. */
export function shape(H, fine) {
  const pos = [], col = [], STONE = [0.64, 0.56, 0.46], RUST = [0.54, 0.43, 0.32], PALE = [0.72, 0.65, 0.55], TURF = [0.42, 0.42, 0.26], WALL = [0.74, 0.72, 0.67];
  const mix = (a, b, t) => a.map((v, k) => v + (b[k] - v) * max(0, min(1, t)));
  /** A net of places, rows of points: two triangles for each of its squares, turned so that they look up or outwards. */
  const net = (rows, tone) => {
    for (let r = 1; r < rows.length; r++) for (let k = 1; k < rows[r].length; k++) {
      const [a, b, c, d] = [rows[r - 1][k - 1], rows[r - 1][k], rows[r][k], rows[r][k - 1]];
      for (const t of [[a, b, c], [a, c, d]]) {
        const u = [0, 1, 2].map((e) => t[1][e] - t[0][e]), v = [0, 1, 2].map((e) => t[2][e] - t[0][e]), n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], l = hypot(...n) || 1;
        const q = tone(t, n[1] / l, r);
        for (const p of n[1] < 0 ? [t[0], t[2], t[1]] : t) pos.push(...p), col.push(...q);
      }
    }
  };
  /** Rock where it is steep, turf where something can grow. */
  const rock = (t, up) => {
    const [x, , z] = t[0], m = mix(mix(STONE, RUST, noise(x, z, 13, 7) * 1.8 - 0.5), PALE, noise(x, z, 6, 8) * 1.6 - 0.8 + (rnd(x * 7, z * 7, 9) - 0.5) * 0.4), s = 0.86 + 0.24 * rnd(x * 5, z * 5, 6);
    return mix(m, TURF, (up - 0.72) * 5 * (0.4 + noise(x, z, 5, 4))).map((v) => v * s);
  };
  for (const { back, wall, line } of CUTTINGS) {
    const step = fine ? 2 : 3.6, at = [];
    for (let k = 1; k < line.length; k++) { const [a, b] = [line[k - 1], line[k]], n = Math.round(hypot(b[0] - a[0], b[1] - a[1]) / step); for (let q = k > 1 ? 1 : 0; q <= n; q++) at.push([0, 1, 2].map((e) => a[e] + ((b[e] - a[e]) * q) / n).concat([-(b[1] - a[1]), b[0] - a[0]].map((v) => v / hypot(b[0] - a[0], b[1] - a[1])))); }
    const far = fine ? [0.25, 0.7, 1.2, 1.8, FACE, 5, 9, 14, 19, back] : [0.25, 1.2, FACE, 7, 14, back];
    net(far.map((d, r) => at.map(([x, z, h, nx, nz], k) => {
      const loose = r && r < far.length - 1 && k && k < at.length - 1 ? 1 : 0, e = d + loose * (d <= FACE ? 1.3 : 0.6) * (noise(x + r * 9, z, 4, 11) - 0.5), px = x + nx * e, pz = z + nz * e;
      return [px, H(px, pz) + KERB + h * slope(d, back) + loose * min(1, h / 4) * (d <= FACE ? 1.1 : 0.35) * (rnd(k, r, 12) - 0.5) - (r === far.length - 1 ? 0.3 : 0), pz];
    })), rock);
    // the low wall in front of it, which keeps the stones off the pavement
    const high = at.map(([x, z, h, nx, nz]) => [x, z, H(x, z) + KERB, min(wall, h), nx, nz]), row = (o, up) => high.map(([x, z, y, h, nx, nz]) => [x + nx * o, y + (up ? h : -0.2), z + nz * o]);
    net([row(-0.02), row(0, true), row(0.3, true)], (t, up) => WALL.map((v) => v * (up > 0.5 ? 1.05 : 0.9 + 0.08 * rnd(Math.round(t[0][0]), Math.round(t[0][2]), 2))));
  }
  for (const s of SUMMITS) {
    const [x, z, r] = reach(s), n = Math.ceil((2 * r) / (fine ? 3.2 : 6)), rows = [];
    for (let v = 0; v <= n; v++) rows.push(Array.from({ length: n + 1 }, (_, u) => { const px = x - r + (2 * r * u) / n + (rnd(u, v, x) - 0.5) * 1.6, pz = z - r + (2 * r * v) / n + (rnd(u, v, z) - 0.5) * 1.6, up = s.high * hump(around(s, px, pz), px, pz); return [px, H(px, pz) + KERB + (up ? up + (rnd(u, v, 5) - 0.5) * 1.4 : -0.6), pz]; }));
    net(rows, rock);
  }
  // what lies wholly under the ground nobody has to draw
  const keep = { pos: [], col: [] };
  for (let k = 0; k < pos.length; k += 9) if ([0, 3, 6].some((o) => pos[k + o + 1] > H(pos[k + o], pos[k + o + 2]) + KERB - 0.1)) keep.pos.push(...pos.slice(k, k + 9)), keep.col.push(...col.slice(k, k + 9));
  return keep;
}
