// The derelict factory on Αχαρνών at the corner of a side street. Measured on Mapillary 1227901417756560, 195367206274829, 1159640281566358, 215188897573424 and 1093034804686443 (all August 2022).
// The map says four storeys; the photographs show a high ground floor and two high ones over it. The fence stands on the line of the pavement, some three metres before the walls, and what lies between has run wild.
import { ground } from './draw.js';

const AT = [-564, -4770];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

/** Steel windows with small panes, most of them broken. x, y, w, h in pixels, m pixels per metre. */
function lattice(g, x, y, w, h, m, r, holes) {
  ground0(g, x, y, w, h, '#191a1b');
  const nx = Math.max(2, Math.round(w / m / 0.42)), ny = Math.max(2, Math.round(h / m / 0.4)), a = w / nx, b = h / ny;
  const open = (k) => holes.some(([p, q]) => (k + 0.5) / nx > p && (k + 0.5) / nx < q);
  for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
    if (open(i)) continue;
    if (r() < 0.62) ground0(g, x + i * a, y + j * b, a, b, ['#7d8582', '#646c6b', '#969a94', '#3c4243'][Math.floor(r() * 4)]);
    (g.strokeStyle = '#3a302b'), (g.lineWidth = Math.max(1.5, m * 0.04)), g.strokeRect(x + i * a, y + j * b, a, b);
  }
  (g.strokeStyle = '#4b3a32'), (g.lineWidth = m * 0.08), g.strokeRect(x, y, w, h);
}
const ground0 = (g, x, y, w, h, col) => ((g.fillStyle = col), g.fillRect(x, y, w, h));
function dirt(g, w, h, r, n, cols) {
  for (let k = 0; k < n; k++) {
    const x = w * r(), y = h * r(), s = 4 + 22 * r(); (g.globalAlpha = 0.12 + 0.3 * r()), (g.fillStyle = cols[k % cols.length]), g.beginPath(), g.moveTo(x, y);
    for (let i = 1; i < 7; i++) g.lineTo(x + s * (r() - 0.3) * 1.2, y + s * i * 0.3 * r() + s * 0.2 * i); g.fill();
  }
  g.globalAlpha = 1;
}
/** Tags nobody can read. */
function scrawl(g, x, y, w, h, col, r, thick) {
  (g.strokeStyle = col), (g.lineWidth = thick), (g.lineCap = g.lineJoin = 'round');
  const n = Math.max(2, Math.round(w / h * 1.5)), a = w / n;
  for (let k = 0; k < n; k++) {
    const X = (q) => x + a * (k + q), Y = (q) => y + h * q, kind = Math.floor(r() * 5), d = 0.15 * r(); g.beginPath();
    if (kind === 0) g.ellipse(X(0.45), Y(0.5), a * 0.32, h * (0.3 + d), 0.3, 0.6, 6.4);
    else if (kind === 1) g.moveTo(X(0.15), Y(1)), g.lineTo(X(0.4), Y(d)), g.lineTo(X(0.75), Y(1)), g.moveTo(X(0.1), Y(0.65)), g.lineTo(X(0.95), Y(0.5));
    else if (kind === 2) g.moveTo(X(0.8), Y(d)), g.bezierCurveTo(X(-0.2), Y(0), X(1.3), Y(0.9), X(0.1), Y(0.95));
    else if (kind === 3) g.moveTo(X(0.2), Y(d)), g.lineTo(X(0.25), Y(1)), g.moveTo(X(0.2), Y(0.1)), g.bezierCurveTo(X(1.1), Y(0), X(0.9), Y(0.6), X(0.3), Y(0.5)), g.lineTo(X(0.9), Y(1.1));
    else g.moveTo(X(0.1), Y(0.2)), g.lineTo(X(0.8), Y(0.9)), g.moveTo(X(0.85), Y(d)), g.lineTo(X(0.15), Y(1));
    g.stroke();
  }
}
const bubble = (g, spots, fill, line, thick) => { for (const pass of [0, 1]) for (const [x, y, a, b, t] of spots) g.beginPath(), g.ellipse(x, y, a, b, t, 0, 7), pass ? ((g.fillStyle = fill), g.fill()) : ((g.strokeStyle = line), (g.lineWidth = thick * 2), g.stroke()); };

const WALL = '#988b84';
function face(g, w, h) {
  const m = w / 9.97, r = dice(23), Y = (y) => h - (y - 4.6) * m; ground(g, w, h, WALL);
  dirt(g, w, h, r, 150, ['#b9b0a6', '#7b6f69', '#a99a90', '#6a605b']);
  for (const [a, b, y0, y1] of [[0.3, 3, 6.3, 7.8], [5.7, 9.2, 6.3, 7.8], [0.3, 3, 10, 11.4], [5.7, 9.2, 10, 11.4]]) {
    ground0(g, a * m - 6, Y(y1 + 0.18), (b - a) * m + 12, m * 0.16, '#6f655f');
    lattice(g, a * m, Y(y1), (b - a) * m, (y1 - y0) * m, m, r, a > 5 ? [[0.36, 0.72]] : [[0.4, 0.8]]);
    for (let k = 0; k < 7; k++) (g.globalAlpha = 0.25), ground0(g, (a + (b - a) * r()) * m, Y(y0), 3 + 5 * r(), m * (0.4 + r()), '#4d4541'); g.globalAlpha = 1;
  }
  ground0(g, 0, Y(8.42), w, m * 0.1, '#827670'), ground0(g, 0, 0, w, m * 0.16, '#756a64');
  ground0(g, 1.0 * m, Y(5.9), m * 0.2, m * 0.8, '#d2ccc0');
  const x = 6.2 * m, y = Y(5.5);
  bubble(g, [[x, y, m * 0.35, m * 0.2, 0], [x + m * 0.6, y, m * 0.36, m * 0.24, 0.1], [x + m * 1.2, y + m * 0.1, m * 0.34, m * 0.27, 0.3], [x + m * 1.75, y - m * 0.1, m * 0.24, m * 0.42, 0.4], [x + m * 1.8, y + m * 0.5, m * 0.38, m * 0.26, -0.5], [x + m * 1.35, y + m * 0.6, m * 0.22, m * 0.34, 0.5]], '#b9bcc4', '#27357e', 3);
  scrawl(g, 8.4 * m, Y(5.95), m * 0.9, m * 0.35, '#27357e', r, 2);
}
function base(g, w, h) {
  const m = w / 9.97, r = dice(7), Y = (y) => h - y * m; ground(g, w, h, '#857a73'); dirt(g, w, h, r, 60, ['#a49a90', '#5f5651']);
  ground0(g, 0, 0, w, m * 0.22, '#5d534d');
  lattice(g, 0.15 * m, Y(3.85), 2.5 * m, 1.9 * m, m, r, [[0.55, 0.9]]);
  ground0(g, 0.1 * m, Y(1.9), 2.6 * m, 1.5 * m, '#8e2527'); for (let k = 0; k < 4; k++) scrawl(g, 0.2 * m, Y(1.8 - 0.3 * k), 2.3 * m, 0.5 * m, '#32181a', r, 2.5);
  ground0(g, 2.9 * m, Y(3.8), 2.9 * m, 3.8 * m, '#2b2826');
  ground0(g, 6.2 * m, Y(3.8), 3.1 * m, 1.2 * m, '#1b1a1a'), ground0(g, 6.5 * m, Y(2.2), 0.9 * m, 2.2 * m, '#201e1d'), ground0(g, 6.5 * m, Y(2.3), 0.9 * m, 0.45 * m, '#8d3a22');
  scrawl(g, 7.7 * m, Y(2.1), 1.5 * m, 0.9 * m, '#1d1c1c', r, 4), scrawl(g, 7.7 * m, Y(1.1), 1.4 * m, 0.6 * m, '#262424', r, 3);
}
const bay = (seed) => (g, w, h) => { const r = dice(seed); ground(g, w, h, '#544b46'); lattice(g, 4, 4, w * 0.48 - 6, h - 8, h / 1.5, r, [[0.4, 0.88]]), lattice(g, w * 0.52, 4, w * 0.48 - 4, h - 8, h / 1.5, r, [[0.3, 0.75]]); };
const low = (back, spots, seed) => (g, w, h) => {
  const r = dice(seed); ground(g, w, h, back); dirt(g, w, h, r, 70, spots); ground0(g, 0, 0, w, h * 0.1, '#79716a');
  for (let k = 0; k < 9; k++) scrawl(g, w * (0.02 + 0.108 * k), h * (0.22 + 0.15 * r()), w * 0.085, h * 0.45, ['#1d1c1e', '#a3303c', '#1f1f22', '#2d5f63', '#1c1c1c'][k % 5], r, 3 + 3 * r());
};
function white(g, w, h) { const r = dice(31); ground(g, w, h, '#a9aca8'); dirt(g, w, h, r, 60, ['#c5c7c2', '#7d807d', '#55534e']); dirt(g, w, h * 0.4, r, 12, ['#c3a13a']); ground0(g, 0, 0, w, h * 0.1, '#a08c50'); }
function gate(g, w, h) {
  const r = dice(12); ground(g, w, h, '#5c2f20'); dirt(g, w, h, r, 90, ['#7d4128', '#3a211a', '#8c5136']); ground0(g, w * 0.36, 0, 4, h, '#1f1613');
  for (const [x, a] of [[0.06, 0.26], [0.44, 0.12], [0.62, 0.34]]) scrawl(g, w * x, h * 0.25, w * a, h * 0.4, '#b3a9a0', r, 2.5);
}
function pillar(g, w, h) { const r = dice(5); ground(g, w, h, '#a0958a'); dirt(g, w, h, r, 26, ['#c0b6a8', '#75695f']); for (let k = 0; k < 4; k++) scrawl(g, w * 0.16, h * (0.08 + 0.21 * k), w * 0.66, h * 0.17, '#151515', r, 6); }
function plaque(g, w, h) { ground(g, w, h, '#a89468'); (g.fillStyle = '#5b4a33'); for (let k = 0; k < 5; k++) g.fillRect(w * 0.1, h * (0.12 + 0.17 * k), w * (0.8 - 0.1 * (k % 2)), h * 0.07); }
function parapet(g, w, h) { const r = dice(41); ground(g, w, h, WALL); dirt(g, w, h, r, 40, ['#b9b0a6', '#6f645e']); const s = []; for (let k = 0; k < 9; k++) s.push([w * (0.08 + 0.105 * k), h * (0.5 + 0.08 * (k % 2)), w * 0.06, h * 0.36, 0.2 * (k % 3)]); bubble(g, s, '#69a99a', '#17211f', 4); for (let k = 0; k < 8; k++) scrawl(g, w * (0.06 + 0.11 * k), h * 0.35, w * 0.05, h * 0.3, '#17211f', r, 3); }

const TIN = 0x8b8f90, RUST = 0x5a3a2c, GREY = 0x988b84, SOOT = 0x6f655f, GF = 4.6, TOP = 12.8;
/** Rounds have one radius: a cone is made of short ones. */
const silo = (u, rad, top) => [['N', u, 0.95, rad, top - 1.3, top, TIN], ['N', u, 0.95, rad + 0.04, top - 0.95, top - 0.87, 0x5f5048], ...[0, 1, 2, 3, 4, 5].map((k) => ['N', u, 0.95, rad * (0.92 - 0.15 * k), top - 1.3 - 0.28 * (k + 1), top - 1.3 - 0.28 * k, 0x6d6c6a])];
const bays = [0, 1, 2, 3, 4].map((k) => 0.3 + 7.6 * k);
const OUT = 3.2;

const works = {
  name: 'acharnon-h22 works', at: AT, seed: 4559, levels: 3, gf: GF, fh: 4.1, back: 0, first: 9, sun: false, paint: GREY, slab: [0.2, SOOT], worn: 0.55,
  ring: [[-24.9, -20.9, 2], [-0.6, -12.5, 2], [-1, -11.5, 2], [11.6, -7.4, 1], [8.9, 2.2, 1], [-28.4, -6.1, 0]],
  frames: { B: { wall: 0 }, C: { wall: 1 }, R: { wall: 2 }, N: { wall: 3 }, S: { wall: 4 } },
  storeys: { 0: [[25.69, 'blind']], 1: [[1.08, 'blind']], 2: [[13.3, 'blind']], 3: [[9.97, 'blind']], 4: [[38.22, 'blind']] },
  plain: [['B', 0, null, -0.8, GF, 0, GREY, 0.55], ['C', 0, null, -0.8, GF, 0, GREY, 0.55], ['R', 0, null, -0.8, GF, 0, GREY, 0.55], ['N', 0, null, -0.8, GF, 0, 0x857a73, 0.85], ['S', 0, null, -0.8, GF, 0, GREY, 0.55]],
  boxes: [
    ['N', 0, 9.97, GF - 0.1, GF + 0.08, 0, 0.3, SOOT],
    ...[0, 7.6, 15.2, 22.8, 30.4, 37.95].map((u) => ['S', u, u + 0.26, -0.8, TOP, 0, 0.16, 0x5d5550]),
    ...[8.02, 11.82].map((y) => ['S', 0, 38.2, y, y + 0.14, 0, 0.24, SOOT]),
    ['N', -3.6, 3.3, -0.4, 1.15, OUT - 0.2, OUT, 0x9a9c98], ['N', 3.3, 4, -0.4, 2.35, OUT - 0.35, OUT + 0.05, 0xa0958a], ['N', 7.3, 8, -0.4, 2.35, OUT - 0.35, OUT + 0.05, 0xa0958a],
    ['N', 4, 7.3, -0.1, 1.25, OUT - 0.15, OUT - 0.08, RUST], ['N', 8, 10.2, -0.4, 0.95, OUT - 0.2, OUT, 0x9c9186], ['N', 10.2, 10.95, -0.4, 3.3, OUT - 0.45, OUT + 0.05, 0x8d7f76],
    ['S', 0, 39.6, -0.4, 1.15, OUT - 0.2, OUT, 0x9c9186],
    ...[0, 5.6, 11.2, 16.8, 22.4, 28, 33.6, 39.4].map((u) => ['S', u, u + 0.08, 1.15, 2.6, OUT - 0.14, OUT - 0.06, RUST]),
  ],
  rounds: [
    ...silo(2.1, 0.75, 4.35), ...silo(3.45, 0.5, 4.42), ...silo(4.9, 0.8, 4.5),
    ['N', 1.15, 0.45, 0.15, 3, 11.2, TIN], ['N', 1.6, 0.5, 0.13, 3.6, 9.4, 0x7d8182], ['N', 2.15, 0.6, 0.18, 3.9, 14.6, TIN], ['N', 3.45, 0.6, 0.18, 4, 13.7, 0x969a9a], ['N', 4.9, 0.6, 0.18, 4, 12.2, TIN],
    ...[2.15, 3.45, 4.9].flatMap((u) => [6, 9].map((y) => ['N', u, 0.6, 0.21, y, y + 0.09, 0x6b4a3a])),
  ],
  rails: [
    ['N', -3.6, 3.3, 1.15, 1.35, OUT - 0.1, 'net', RUST], ['N', 4, 7.3, 1.25, 1.05, OUT - 0.1, 'net', 0x4a3a32], ['N', 8, 10.2, 0.95, 1.4, OUT - 0.1, 'net', 0x4a3a32], ['S', 0, 39.6, 1.15, 1.45, OUT - 0.1, 'net', RUST],
    ['N', -3, 12, -0.1, 0.95, 6.3, 'bars', 0x2c2f2e],
  ],
  boards: [
    ['N', 0.02, 9.95, GF + 0.1, TOP - 0.02, 0.04, 'face'], ['N', 0.02, 9.95, 0, GF - 0.12, 0.04, 'base'],
    ...bays.flatMap((u, k) => [[6.4, 7.98], [10.2, 11.78], [1.7, 3.4]].map(([y0, y1], j) => ['S', u + 0.15, u + 7.05, y0, y1, 0.05, (k + j) % 2 ? 'bay' : 'gap'])),
    ['S', 30.8, 37.8, 11.98, 12.58, 0.05, 'parapet'],
    ...[0, 1, 2, 3, 4].map((k) => ['S', 7.92 * k, 7.92 * (k + 1), 0, 1.14, OUT + 0.02, k % 2 ? 'tags' : 'tagged']),
    ['N', -3.6, 3.28, 0, 1.14, OUT + 0.02, 'white'], ['N', 4.02, 7.28, 0, 1.24, OUT - 0.05, 'gate'], ['N', 3.32, 3.98, 0, 2.33, OUT + 0.07, 'pillar'], ['N', 7.32, 7.98, 0, 2.33, OUT + 0.07, 'pillar'],
    ['N', 8, 10.18, 0, 0.94, OUT + 0.02, 'tagged'], ['N', 10.32, 10.83, 2.2, 2.65, OUT + 0.07, 'plaque'],
  ],
  pictures: {
    face: [620, 510, face], base: [560, 252, base], bay: [440, 100, bay(9)], gap: [440, 100, bay(77)], parapet: [460, 40, parapet],
    tags: [640, 92, low('#a89d91', ['#c9beb0', '#8a5b45', '#6d645c'], 3)], tagged: [640, 92, low('#b3aca2', ['#d0c9bd', '#80766c', '#96604a'], 19)],
    white: [420, 70, white], gate: [330, 125, gate], pillar: [70, 240, pillar], plaque: [56, 50, plaque],
  },
  street: [
    ...[2, 8, 14, 20, 26, 32, 38].map((u) => ['clear', 'S', u, 2.5, 4, 'stuff']), ...[-1, 4, 9].map((u) => ['clear', 'N', u, 3, 4, 'stuff']),
    ...[8, 17.5, 24, 31].map((u, k) => ['mulberry', 'S', u, OUT + 1.1, [1, 0.9, 1.05, 1][k]]),
    ...[3, 11, 14.5, 21, 28, 35].map((u, k) => ['mulberry', 'S', u, 1.6, [0.85, 0.95, 0.8, 0.9, 0.95, 0.75][k]]),
    ...[1.5, 4.5, 7, 9.5, 12.5, 16, 18.5, 20, 23, 25.5, 29.5, 32].map((u, k) => ['bush', 'S', u, 1.5 + 0.5 * (k % 2), 2.2 + 0.5 * (k % 3)]),
    ['mulberry', 'N', -3.2, 5.2, 1], ['mulberry', 'N', 3, 5.2, 1], ['mulberry', 'N', 8.8, 5.2, 1.25],
  ],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '15_7': { 4559: works } };
