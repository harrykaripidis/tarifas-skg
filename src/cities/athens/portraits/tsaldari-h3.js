// Παναγή Τσαλδάρη by Γερανίου: the old house with the pediment and the unfinished block beside it. Measured on Mapillary 373074768169637, 763981854591119 (April 2022), 1148758379012591, 139049761936199, 657739728906946 (August 2022) and 650688589568465 (March 2022).
// The map lacks the real plot of the unfinished block, which stands level with the old house on Τσαλδάρη. It is built on the house that the map has behind, so as not to stand in the open pavement of Γερανίου.
import { ground, says } from './draw.js';

const AT = [-771, -874];
const range = (n) => Array.from({ length: n }, (_, k) => k), dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

/** Tags that nobody can read. list: [x, y, size, colour] in metres from the top left */
const tags = (g, m, list, seed) => {
  const r = dice(seed); (g.lineCap = 'round'), (g.lineJoin = 'round');
  for (const [x, y, s, col] of list) { (g.strokeStyle = col), (g.lineWidth = Math.max(2, m * 0.035)), g.beginPath(), g.moveTo(x * m, y * m); for (let k = 1; k < 8; k++) g.quadraticCurveTo((x + s * (k * 0.2 + r() * 0.2)) * m, (y + s * (r() - 0.3)) * m, (x + s * k * 0.2) * m, (y + s * (k % 2 ? 0.5 : 0)) * m); g.stroke(); }
};
/** Fat letters with an outline, as on the hoarding. */
const fat = (g, x, y, wide, high, n, col, edge, seed) => {
  const r = dice(seed), a = wide / n; (g.fillStyle = col), (g.strokeStyle = edge), (g.lineWidth = high * 0.06), (g.lineJoin = 'round');
  for (const k of range(n)) { const X = x + k * a, t = y + high * 0.15 * r(), b = y + high * (0.88 + 0.12 * r()); g.beginPath(); for (const [i, j] of [[[0, 0.1], [0.9, 0], [1.05, 0.35], [0.6, 0.45], [1.1, 1], [0.6, 0.95], [0.35, 0.65], [0.35, 1], [-0.05, 0.95]], [[0.3, 0], [0.8, 0.05], [1.1, 1], [0.7, 0.95], [0.55, 0.7], [0.35, 1], [-0.1, 0.9]], [[0, 0.05], [1, 0], [0.95, 0.3], [0.45, 0.35], [0.95, 0.5], [0.9, 1], [0, 0.95]]][k % 3]) g.lineTo(X + a * i, t + (b - t) * j); g.closePath(), g.fill(), g.stroke(); }
};

const PLASTER = '#aa9b77', GF = 3.35, FH = 4.05, EAVE = GF + 2 * FH;
const wallPaint = (g, w, h, m, seed) => {
  ground(g, w, h, PLASTER); const r = dice(seed);
  for (let k = 0; k < 70; k++) (g.fillStyle = ['rgba(70,58,42,.15)', 'rgba(214,196,150,.17)', 'rgba(120,112,100,.2)'][k % 3]), g.fillRect(w * r(), h * r(), m * (0.2 + 0.7 * r()), m * (0.1 + 0.6 * r()));
  const f = g.createLinearGradient(0, h * 0.6, 0, h); f.addColorStop(0, 'rgba(50,44,36,0)'), f.addColorStop(1, 'rgba(50,44,36,.6)'), (g.fillStyle = f), g.fillRect(0, h * 0.6, w, h * 0.4);
};
const door = (g, m, h, u, a, high) => {
  (g.fillStyle = '#75664b'), g.fillRect((u - 0.1) * m, h - (high + 0.1) * m, (a + 0.2) * m, h), (g.fillStyle = '#25241f'), g.fillRect(u * m, h - high * m, a * m, h);
  (g.fillStyle = '#39372f'); for (const k of [0, 1]) g.fillRect((u + 0.07 + (k * a) / 2) * m, h - (high - 0.1) * m, (a / 2 - 0.14) * m, m * 1.3), g.fillRect((u + 0.07 + (k * a) / 2) * m, h - 0.95 * m, (a / 2 - 0.14) * m, m * 0.7);
};
const paper = (g, m, h, u, y) => { (g.fillStyle = '#d8b32f'), g.fillRect(u * m, h - y * m, 0.45 * m, 0.28 * m), (g.fillStyle = '#4b3f1a'); for (const k of [0, 1, 2]) g.fillRect((u + 0.06) * m, h - (y - 0.06 - k * 0.08) * m, 0.32 * m, 2); };
function left(g, w, h) {
  const m = w / 6.5; wallPaint(g, w, h, m, 5);
  (g.fillStyle = '#2b2a26'), g.fillRect(0.9 * m, h - 2.6 * m, 2.6 * m, h); fat(g, 1 * m, h - 2.4 * m, 2.4 * m, 2.1 * m, 4, '#a3955c', '#1c1b1d', 3);
  door(g, m, h, 4.5, 1.25, 2.5), paper(g, m, h, 4.9, 1.75), tags(g, m, [[0.1, 1.2, 0.5, '#2b2930'], [3.7, 1, 0.5, '#2b2930'], [3.65, 1.9, 0.6, '#37303c'], [5.9, 1.3, 0.4, '#8d3a36']], 8);
}
function right(g, w, h) {
  const m = w / 6.75, X = (u) => (u - 6.5) * m; wallPaint(g, w, h, m, 11);
  door(g, m, h, 0, 1.15, 2.5), paper(g, m, h, 0.4, 1.75), door(g, m, h, 2.05, 1.3, 2.5);
  fat(g, X(7.75), h - 1.9 * m, 0.7 * m, 0.7 * m, 2, '#34306a', '#1f1d3a', 4), tags(g, m, [[1.3, 2.3, 0.6, '#2b2930'], [3.45, 0.9, 0.7, '#a83b41'], [3.5, 1.5, 0.6, '#a83b41'], [3.5, 2.3, 0.5, '#2b2930']], 21);
  (g.fillStyle = '#4e4a43'), g.fillRect(X(10.85), h - 2.6 * m, 2.2 * m, h); (g.fillStyle = '#393630'); for (let y = 0.05; y < 2.6; y += 0.1) g.fillRect(X(10.85), h - y * m, 2.2 * m, 2);
  (g.strokeStyle = '#27407f'), (g.lineWidth = m * 0.16); for (const [x, y, a] of [[11.6, 1.35, 0.42], [12.2, 1.25, 0.4]]) g.beginPath(), g.arc(X(x), h - y * m, a * m, 0.5, 5.9), g.stroke();
}
/** Closed shutters in their frame, some slats gone. */
const shutters = (g, w, h) => {
  ground(g, w, h, '#2b2924'); for (const k of [0, 1]) { const x = w * (0.05 + 0.46 * k), a = w * 0.44; (g.fillStyle = '#5b5648'), g.fillRect(x, h * 0.03, a, h * 0.94), (g.fillStyle = '#37342c'); for (let y = h * 0.07; y < h * 0.93; y += 6) if (Math.abs(y - h * 0.5) > 8) g.fillRect(x + a * 0.14, y, a * 0.72, 3); }
  (g.fillStyle = '#1b1a17'), g.fillRect(w * 0.57, h * 0.6, w * 0.3, h * 0.1);
};
const hellas = (g, w, h) => { ground(g, w, h, '#c3cbb9'), (g.fillStyle = '#2f7f4e'), g.fillRect(w * 0.68, 0, w * 0.32, h), says(g, 'HELLAS FRIENDS', w * 0.34, h * 0.54, w * 0.64, 'plain', h * 0.66, '#23854f', 800); (g.fillStyle = '#c9d8c6'); for (const k of [0, 1]) g.fillRect(w * 0.71, h * (0.28 + 0.3 * k), w * 0.25, h * 0.12); };
const union = (g, w, h) => { ground(g, w, h, '#3a3029'), says(g, 'UNION', w / 2, h * 0.55, w * 0.7, 'slab', h * 0.7, '#8d7355'); };

const STONE = 0xa59c88, OCHRE = 0xb3a47f, WIN = [2.25, 5.15, 7.1, 9.05, 11.95], LN = 13.29, LW = 10.12;
const house = {
  name: 'tsaldari-h3 pediment', at: AT, seed: 22015, levels: 3, gf: GF, fh: FH, back: 0, first: 99, paint: OCHRE, slab: [0.2, STONE], worn: { N: 0.5, W: 0.3, B: 0.3 },
  ring: [[9.9, 4.0, 1], [-1.8, 10.3, 1], [-6.8, 1.5, 2], [4.8, -5.0, 0]],
  // t runs from the street into the house, for the pediment that looks at the street
  frames: { N: { wall: 0 }, W: { wall: 1 }, B: { wall: 2 }, t: { wall: 0, from: [0, 0.45], to: [0, -2.5] }, t2: { wall: 0, from: [0, 0.48], to: [0, 0.2] } },
  storeys: { 0: [[LN, 'blind']], 1: [[LW, 'blind', { tint: 0xa89d84 }]], 2: [[13.24, 'blind', { tint: 0xa89d84 }]] },
  plain: [['N', 0, null, -0.8, GF, 0, OCHRE, 0.7], ['W', 0, null, -0.8, GF, 0, 0xa3977b, 0.4], ['B', 0, null, -0.8, GF, 0, 0xa3977b, 0.4]],
  panes: [],
  boxes: [
    ['N', 0, LN, 3.12, 3.35, 0, 0.28, STONE], ['N', 0, LN, 7.2, 7.4, 0, 0.14, STONE], ['N', 0, LN, 10.75, 10.95, 0, 0.12, STONE], ['N', -0.3, LN, 11.15, EAVE + 0.02, 0, 0.45, STONE], ['W', 0, LW, 11.16, EAVE, 0, 0.4, STONE], ['W', 0, LW, 3.13, 3.34, 0, 0.12, STONE],
    ...[0, 3.45, 10.25, 12.89].map((u) => ['N', u, u + 0.4, 3.35, 10.75, 0, 0.1, STONE]),
    ...WIN.flatMap((u) => [3.75, 7.75].flatMap((y) => [['N', u - 0.8, u - 0.6, y - 0.1, y + 2.6, 0, 0.12, STONE], ['N', u + 0.6, u + 0.8, y - 0.1, y + 2.6, 0, 0.12, STONE], ['N', u - 0.9, u + 0.9, y + 2.5, y + 2.72, 0, 0.22, STONE]])),
    ['N', 1.05, 3.45, 3.42, 3.58, 0, 0.8, STONE], ['N', 3.9, 10.2, 7.42, 7.58, 0, 0.8, STONE],
    // the tiles that stand up along the eaves on both sides of the pediment
    ...[0.2, 0.9, 1.6, 2.3, 11.6, 12.2, 12.8].map((u) => ['N', u, u + 0.22, EAVE, EAVE + 0.32, 0.15, 0.35, 0x8c5a42]), ['N', 9.7, 10.4, EAVE, EAVE + 1.9, -2.2, -1.5, 0x9a7a5c],
  ],
  sweeps: [
    { path: [['t', 0], ['t']], col: STONE, profile: [[2.9, EAVE], [11.3, EAVE], [7.1, EAVE + 1.5], [2.9, EAVE]] }, { path: [['t2', 0], ['t2']], col: 0x9c8a65, profile: [[4.2, EAVE + 0.16], [10, EAVE + 0.16], [7.1, EAVE + 1.2], [4.2, EAVE + 0.16]] },
    { path: [['N', 0], ['N']], col: 0x86563f, profile: [[0.4, EAVE], [-5, EAVE + 1.6], [-5, EAVE], [0.4, EAVE]] },
  ],
  rails: [['N', 1.08, 3.42, 3.58, 0.95, 0.76, 'ornate', 0x2a2826], ['N', 3.95, 10.15, 7.58, 0.95, 0.76, 'ornate', 0x2a2826], ...WIN.slice(1).map((u) => ['N', u - 0.6, u + 0.6, 3.75, 0.85, 0.2, 'ornate', 0x2a2826]),
    // it ends where the game has its bus shelter
    ['N', 0.3, 7.9, -0.05, 0.95, 5.2, 'bars', 0x3a3836]],
  cloths: [['N', 4.1, 6.1, 3.08, 0.75, 0.5, 0xb9ad92], ['N', 6.25, 8, 3.08, 0.75, 0.5, 0xb9ad92]],
  boards: [['N', 0.02, 6.5, 0, 3.1, 0.04, 'left'], ['N', 6.5, 13.25, 0, 3.1, 0.04, 'right'], ['N', 10.75, 13.1, 2.62, 3.08, 0.3, 'hellas'], ['N', 8.35, 9.95, 2.6, 3.06, 0.3, 'union'],
    ...WIN.flatMap((u) => [3.65, 7.65].map((y) => ['N', u - 0.6, u + 0.6, y, y + 2.6, 0.05, 'shutters']))],
  pictures: { left: [640, 305, left], right: [665, 305, right], shutters: [110, 238, shutters], hellas: [260, 51, hellas], union: [170, 49, union] },
  street: [['clear', 'N', 14.1, 4.8, 1.5, 'tree'], ['mulberry', 'N', 6.3, 3.9, 0.8], ['mulberry', 'N', -2.6, 4.2, 0.85]],
};

// The walls lie 1.6 m behind the frame, so that columns and floors stand free as they do there.
const RAW = 0x8d877d, DARK = 0x3d3a36, BASE = 5.6, H = 3.25, TOP = BASE + 5 * H, SL = 13.03, GL = 9.28;
const hoard = (g, w, h) => {
  const m = w / 7; ground(g, w, h, '#a5a6a3'); (g.fillStyle = 'rgba(60,62,64,.35)'); for (let x = 0; x < w; x += m * 0.13) g.fillRect(x, 0, m * 0.05, h);
  fat(g, 0.3 * m, 0.45 * m, 2.7 * m, 1.05 * m, 4, '#8e7f98', '#1d1a22', 6), fat(g, 0.5 * m, 1.55 * m, 2.1 * m, 0.95 * m, 3, '#b9b4bd', '#1d1a22', 9), fat(g, 3.5 * m, 0.7 * m, 1.7 * m, 1.6 * m, 3, '#8fae45', '#2d3a1c', 12), fat(g, 5.4 * m, 0.6 * m, 1.4 * m, 1.5 * m, 3, '#a5484a', '#d9d4cf', 15);
};
const skeleton = {
  name: 'tsaldari-h3 skeleton', at: AT, seed: 22016, levels: 6, gf: BASE, fh: H, back: 0, first: 99, paint: RAW, slab: [0.25, RAW], worn: 0.5,
  ring: [[-7.13, -18.68, 2], [4.9, -16.2, 0], [5.2, -10.5, 2], [4.11, -8.64, 2], [-8.89, -9.57, 2]],
  frames: { S: { wall: 3 }, G: { wall: 4 }, E: { wall: 2 } },
  storeys: { 3: [[SL, 'blind', { tint: DARK }]], 4: [[GL, 'blind', { tint: DARK }]] },
  plain: [['S', 0, null, -0.8, BASE, 0, 0x2f2d2a], ['G', 0, null, -0.8, BASE, 0, 0x2f2d2a], ['E', 0, null, -0.8, BASE, 0, RAW]],
  panes: [],
  boxes: [
    ...range(5).flatMap((k) => [['S', -1.8, 12.2, BASE + H * (k + 1) - 0.32, BASE + H * (k + 1), 0, 1.6, RAW], ['G', 0, 9.5, BASE + H * (k + 1) - 0.31, BASE + H * (k + 1) - 0.01, 0, 1.6, RAW]]),
    // the heavy beam on which the fins stand, and the columns under it
    ['S', -1.8, 12.2, BASE - 0.6, BASE + 0.5, 0, 1.7, RAW], ['G', 0, 9.5, BASE - 0.59, BASE + 0.49, 0, 1.7, RAW],
    ...range(8).map((k) => ['S', -1.8 + k * 1.955, -1.48 + k * 1.955, BASE + 0.5, TOP + 0.25, 1.2, 1.78, 0x979185]), ...range(6).map((k) => ['G', k * 1.8, 0.32 + k * 1.8, BASE + 0.49, TOP + 0.24, 1.2, 1.78, 0x979185]),
    ...[-1, 3.2, 7.4, 11.4].map((u) => ['S', u, u + 0.6, -0.8, BASE - 0.6, 0.5, 1.1, 0x7f796f]), ...[0.2, 4.6].map((u) => ['G', u, u + 0.6, -0.8, BASE - 0.6, 0.5, 1.1, 0x7f796f]),
    // the iron that still waits for the next storey
    ...range(8).flatMap((k) => [0.05, 0.2].map((d) => ['S', -1.8 + k * 1.955 + d, -1.76 + k * 1.955 + d, TOP + 0.25, TOP + 1, 1.45, 1.49, 0x5a3f33])),
    ['S', -2, 12.2, -0.6, 2.75, 1.85, 1.92, 0x9b9c99], ['G', 0, 11.2, -0.6, 2.74, 1.85, 1.92, 0x9b9c99],
  ],
  boards: [['S', -1.95, 5.05, 0, 2.7, 1.95, 'hoard'], ['S', 5.1, 12.1, 0, 2.7, 1.95, 'hoard'], ['G', 0.05, 5.55, 0, 2.7, 1.95, 'hoard'], ['G', 5.6, 11.1, 0, 2.7, 1.95, 'hoard']],
  pictures: { hoard: [630, 243, hoard] },
  street: [['orange', 'G', 2.5, 4.3, 0.7], ['orange', 'G', 7.5, 4.3, 0.75]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '14_23': { 22015: house, 22016: skeleton } };
