// Καλλιρρόης with Μεναίχμου: the white offices on the corner, the glass hotel behind them and the bank in the old yellow house next door. Measured on Mapillary 553289932754645, 121572320482084, 774726040081651,
// 495032515428823, 5269170663140806 (March 2022) and 791947532010659 (July 2022). See src/world/portrait.js for what the numbers are.
import { BIG, CAFE, OFFICE, ground, plate, says } from './draw.js';

const AT = [-339, 1073];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647, range = (n) => Array.from({ length: n }, (_, k) => k);
const span = (r, i) => Math.hypot(r[i][0] - r[(i + 1) % r.length][0], r[i][1] - r[(i + 1) % r.length][1]);
const blank = (r, ...walls) => Object.fromEntries(walls.map((i) => [i, [[span(r, i), 'blind']]]));

/** Panes with the sky in them between thin bars. cols, rows: where the bars are, in parts of the whole; tall panes and low ones take turns on the white house. */
const panes = (cols, rows, top, foot, bar, thick, seed) => (g, w, h) => {
  const f = g.createLinearGradient(0, 0, w * 0.3, h); f.addColorStop(0, top), f.addColorStop(1, foot), (g.fillStyle = f), g.fillRect(0, 0, w, h); const r = dice(seed);
  for (let i = 1; i < cols.length; i++) for (let j = 1; j < rows.length; j++) (g.fillStyle = r() < 0.5 ? `rgba(12,22,40,${0.22 * r()})` : `rgba(225,235,245,${0.16 * r()})`), g.fillRect(cols[i - 1] * w, rows[j - 1] * h, (cols[i] - cols[i - 1]) * w, (rows[j] - rows[j - 1]) * h);
  (g.fillStyle = bar); for (const c of cols) g.fillRect(c * w - thick / 2, 0, thick, h); for (const c of rows) g.fillRect(0, c * h - thick / 2, w, thick);
};
const even = (n) => range(n + 1).map((k) => k / n), INK = '#22252f';
/** One storey of a window is a low pane, two tall ones and a low one: n storeys of them, one on the other. */
const storeys = (n) => [...range(n).flatMap((k) => [0, 0.2, 0.75].map((y) => (k + y) / n)), 1];
const wide = (cols, n, seed) => panes(even(cols), storeys(n), '#8b929f', '#5d6472', INK, 5, seed);

const MARBLE = 0xd9d7d1, FH = 3.08, G = 5.15;
// where the windows are in each column of a front: [first storey, how many of them in one]
const COLS = { N: [[0.15, 2.3, [[1, 3], [4, 1]]], [3.05, 7, [[1, 2], [3, 1], [4, 0]]], [7.8, 11.75, [[1, 1], [2, 2], [4, 0]]], [12.55, 16.45, [[1, 1], [2, 2], [4, 0]]], [17.2, 20.95, [[1, 2], [3, 1], [4, 0]]]], W: [[1.4, 4.3, [[1, 1], [2, 2], [4, 1]]], [5.15, 8, [[1, 2], [3, 1], [4, 1]]], [8.95, 11.95, [[1, 1], [2, 2], [4, 1]]]] };
const windows = Object.entries(COLS).flatMap(([f, cols]) => cols.flatMap(([a, z, list]) => list.flatMap(([k, n]) => {
  const y0 = G + FH * (k - 1) + 0.18, y1 = G + FH * (k - 1 + Math.max(1, n) - 1) + 2.28, small = z - a < 3.2;
  if (!n) return [[f, a, (a + z) / 2 - 0.08, y0, y1, 0.05, 'half', 0.12], [f, (a + z) / 2 + 0.08, z, y0, y1, 0.05, 'half', 0.12]];
  return [[f, a, z, y0, y1, 0.05, n === 3 ? 'three' : `${small ? 'slim' : 'wide'}${n}`, 0.12]];
})));
const frost = (g, x, y, w, h) => { const f = g.createLinearGradient(x, y, x, y + h); f.addColorStop(0, '#7d8482'), f.addColorStop(1, '#8f9693'), (g.fillStyle = f), g.fillRect(x, y, w, h); };
/** Letters nobody can read. */
function scribble(g, x, y, s, col, seed) { const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = 2.2), (g.lineJoin = 'round'), g.beginPath(), g.moveTo(x, y); for (let k = 0; k < 9; k++) g.quadraticCurveTo(x + s * (0.2 + k * 0.2 + 0.2 * r()), y - s * r(), x + s * (0.2 + k * 0.22), y + s * (0.7 * r() - 0.1)); g.stroke(); }
/** The bays of the ground floor: a dark grid of glass, with a door, whitened panes or scribbles. */
const bay = (kind) => (g, w, h) => {
  const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#22242a'), f.addColorStop(0.5, '#3a3d44'), f.addColorStop(1, '#191a1d'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = 'rgba(170,185,200,.12)'), g.beginPath(), g.moveTo(w * 0.1, h), g.lineTo(w * 0.5, 0), g.lineTo(w * 0.72, 0), g.lineTo(w * 0.32, h), g.fill();
  if (kind === 'white') frost(g, 0, h * 0.44, w * 0.24, h * 0.56), frost(g, w * 0.28, h * 0.46, w * 0.46, h * 0.54), frost(g, w * 0.78, h * 0.44, w * 0.22, h * 0.56);
  if (kind === 'dark') (g.fillStyle = 'rgba(38,48,92,.55)'), g.fillRect(0, h * 0.42, w * 0.74, h * 0.58);
  if (kind === 'frosted') frost(g, 0, h * 0.4, w, h * 0.6);
  const n = w > 180 ? 4 : 3; (g.fillStyle = '#101115'); for (let k = 0; k <= n; k++) g.fillRect((w * k) / n - 3, 0, 6, kind === 'door' || kind === 'metal' ? h * 0.46 : h); for (const y of [0, 0.22, 0.42, 1]) g.fillRect(0, h * y - 3, w, 6);
  if (kind === 'door') { (g.fillStyle = '#101115'); for (const x of [0.02, 0.27, 0.5, 0.73, 0.96]) g.fillRect(w * x - 3, h * 0.42, 7, h * 0.58); g.fillRect(w * 0.27, h * 0.7, w * 0.46, 5), g.fillRect(w * 0.27, h * 0.48, w * 0.46, 8); }
  if (kind === 'metal') (g.fillStyle = '#70736f'), g.fillRect(0, h * 0.43, w, h * 0.57), (g.fillStyle = '#4b4e4c'), g.fillRect(w * 0.12, h * 0.5, w * 0.14, h * 0.5), g.fillRect(w * 0.32, h * 0.5, w * 0.42, h * 0.5), g.fillRect(w * 0.8, h * 0.5, w * 0.1, h * 0.5), (g.fillStyle = '#c8cac6'), g.fillRect(w * 0.35, h * 0.72, 7, 9);
  if (kind === 'grille') { (g.fillStyle = '#7d807c'), g.fillRect(0, h * 0.47, w, h * 0.53), (g.fillStyle = '#5d605d'), g.fillRect(w * 0.12, h * 0.53, w * 0.8, h * 0.47), (g.fillStyle = '#3f4241'), g.fillRect(w * 0.29, h * 0.55, w * 0.42, h * 0.45), (g.fillStyle = '#606361'); for (let y = h * 0.57; y < h; y += 5) g.fillRect(w * 0.31, y, w * 0.38, 2); (g.fillStyle = '#d5d6d2'), g.fillRect(w * 0.33, h * 0.76, 6, 7); }
  if (kind === 'tags') { for (let k = 0; k < 6; k++) scribble(g, w * (0.08 + 0.27 * (k % 3)), h * (0.7 + 0.18 * (k >> 1) * 0.6), 24, '#c9cbcc', 31 + 17 * k); (g.fillStyle = '#101115'), g.fillRect(0, h * 0.68, w, 5); }
  if (kind === 'white') scribble(g, w * 0.36, h * 0.6, 26, '#dfe2e1', 77);
};
const offRing = [[4.7, 21.9, 1], [5.2, 9.5, 1], [20.4, -5.2, 2], [28.2, 10.5, 2], [19.7, 19.3, 2], [21.7, 21.1, 2], [21.8, 22, 0]];
const white = {
  name: 'kallirois-menaichmou white', at: AT, seed: 21573, levels: 5, gf: G, fh: FH, back: 0, first: 9, style: 5, paint: MARBLE,
  ring: offRing, frames: { W: { wall: 0 }, N: { wall: 1 }, E: { wall: 2 } }, storeys: blank(offRing, 0, 1, 2),
  plain: [['N', 0, null, -0.8, G, 0, 0xc6c4be], ['W', 0, null, -0.8, G, 0, 0xc6c4be], ['E', 0, null, -0.8, G, 0, 0xc9c6bf]], panes: [],
  boxes: [
    ...[[-0.02, 0.35], [2.2, 3.05], [6.95, 7.8], [11.7, 12.55], [16.4, 17.2], [20.75, 21.17]].map(([a, z]) => ['N', a, z, -0.8, 4, 0, 0.18, MARBLE]), ...[[-0.02, 1.3], [4.3, 5.15], [8, 8.95], [11.95, 12.41]].map(([a, z]) => ['W', a, z, -0.8, 4, 0, 0.18, MARBLE]),
    // a groove runs under the edge of the roof, over each column of windows
    ...Object.entries(COLS).flatMap(([f, c]) => c.map(([a, z]) => [f, a, z, 17.05, 17.15, 0, 0.03, 0x77756f])), ['N', 0.4, 1.3, 5.2, 5.75, 0.05, 0.4, 0xd4d3ce], ['N', 1.6, 2.2, 5.2, 5.6, 0.05, 0.35, 0x8c3a34],
  ],
  sweeps: [{ path: [['N', 0], ['N'], ['W', null]], col: MARBLE, profile: [[0, 3.95], [0.75, 3.95], [0.75, 5.1], [0, 5.12]] }, { path: [['N', 0], ['N'], ['W', null]], col: MARBLE, profile: [[0, 17.2], [0.05, 17.2], [0.05, 18.1], [-0.3, 18.1], [-0.3, 17.4]] }],
  boards: [...windows, ['N', 0.35, 2.2, 0, 3.95, 0.05, 'metal'], ['N', 3.05, 6.95, 0, 3.95, 0.05, 'tags'], ['N', 7.8, 11.7, 0, 3.95, 0.05, 'door'], ['N', 12.55, 16.4, 0, 3.95, 0.05, 'dark', 0.1], ['N', 17.2, 20.75, 0, 3.95, 0.05, 'white', 0.08],
    ['W', 1.3, 4.3, 0, 3.95, 0.05, 'frosted', 0.08], ['W', 5.15, 8, 0, 3.95, 0.05, 'grille'], ['W', 8.95, 11.95, 0, 3.95, 0.05, 'frosted', 0.08], ['N', 11.85, 12.4, 0.5, 1.7, 0.2, 'spray'], ['N', 20.8, 21.12, 2.15, 2.38, 0.2, 'kal'], ['W', 0.75, 1.27, 2.1, 2.38, 0.2, 'men']],
  // both photographs of the winter show the same thin tree at the kerb of the corner, and none before the long front
  street: [['clear', 'N', -0.7, 4.4, 2, 'tree'], ['clear', 'N', 8.8, 5.1, 2, 'tree'], ['mulberry', 'N', 21.1, 2.4, 0.55]],
  rails: [['N', 17.5, 20.6, -0.1, 0.95, 3, 'bars', 0x2e3036]],
  pictures: {
    wide1: [200, 105, wide(4, 1, 3)], wide2: [200, 260, wide(4, 2, 5)], slim1: [150, 105, wide(3, 1, 7)], slim2: [150, 260, wide(3, 2, 9)], three: [110, 414, wide(2, 3, 11)], half: [94, 105, wide(2, 1, 13)],
    metal: [150, 200, bay('metal')], grille: [170, 230, bay('grille')], kal: plate(64, 46, '#2b4f93', [['ΚΑΛΛΙΡΡΟΗΣ', 0.5, 'plain', 13, '#e8ecf2']]), men: plate(84, 46, '#2b4f93', [['ΜΕΝΑΙΧΜΟΥ', 0.5, 'plain', 16, '#e8ecf2']]), tags: [230, 230, bay('tags')], door: [230, 230, bay('door')], dark: [230, 230, bay('dark')], white: [230, 230, bay('white')], frosted: [170, 220, bay('frosted')],
    spray: [55, 120, (g, w, h) => { ground(g, w, h, '#d3d1cb'), scribble(g, 6, 40, 22, '#26262a', 5), scribble(g, 8, 90, 20, '#26262a', 41); }],
  },
};

// ---- the hotel
const STONE = 0xcfcac1, STEEL = 0x4b505b, H = [[0.3, 4.9], [5.5, 10.5], [11.2, 16.2]], SIDE = [[1.15, 6.4], [7, 11.2]];
const BOWLS = [1.6, 4, 10.3, 13.4];
const hotelRing = [[14.8, 22, 2], [14.7, 30.5, 2], [18.9, 30.7, 0], [18.8, 39.7, 1], [3.8, 39.2, 1], [4.7, 21.9, 0]];
const sky = (cols, seed) => panes(even(cols), even(12), '#6f8fc4', '#2c4274', '#b9bfc6', 2.5, seed);
function drapes(g, w, h) {
  ground(g, w, h, '#25221f'); const r = dice(8);
  for (const [a, z] of [[0.03, 0.62], [0.67, 0.97]]) for (let x = w * a; x < w * z; x += 6 + 4 * r()) (g.fillStyle = ['#d8cdae', '#bfb393', '#e6dcc0', '#a89c7d'][Math.floor(4 * r())]), g.fillRect(x, 0, 7, h);
  (g.fillStyle = '#8f8d88'); for (const x of [0, 0.5, 0.985]) g.fillRect(w * x, 0, 5, h); g.fillRect(0, 0, w, 5);
}
const hotel = {
  name: 'kallirois-menaichmou hotel', at: AT, seed: 21580, levels: 5, gf: 5, fh: 2.95, back: 0, first: 9, style: 5, paint: STONE,
  ring: hotelRing, frames: { W: { wall: 4 }, S: { wall: 3 }, B: { wall: 2 } }, storeys: blank(hotelRing, 3, 4),
  plain: [['W', 0, null, -0.8, 5, 0, STONE], ['S', 0, null, -0.8, 5, 0, STONE], ['B', 0, null, -0.8, 5, 0, STONE]],
  panes: [['W', 5.55, 10.45, 0.05, 3.7, 0.04, BIG, CAFE, 2], ['S', 7.2, 10.9, 0.9, 3.9, 0.04, BIG, OFFICE, 2]],
  boxes: [
    ...[[-0.02, 0.3], [4.9, 5.5], [10.5, 11.2], [16.2, 17.33]].map(([a, z]) => ['W', a, z, -0.8, 17.2, 0, 0.3, STONE]), ...[[0, 1.15], [6.4, 7], [11.2, 11.6]].map(([a, z]) => ['S', a, z, -0.8, 17.2, 0, 0.3, STONE]),
    ['W', 0, 17.33, 16.2, 17.2, 0, 0.27, STONE], ['S', 0, 11.6, 16.2, 17.2, 0, 0.27, STONE], ['W', 11, 16.6, 16.1, 17.35, 0.27, 0.45, 0x8a8c90],
    ['W', 0.1, 5.1, 3.75, 4.9, 0, 1.1, STEEL], ['W', 5.5, 10.7, 3.75, 4.9, 0, 1.1, STEEL], ['W', 11, 16.4, 3.75, 4.9, 0, 1.1, STEEL],
    // steps, a terrace and a thin white roof on the side
    ['S', 1.2, 6.6, -0.8, 0.45, 0, 1.3, 0xe6e4de], ['S', 6.6, 11.6, -0.8, 0.85, 0, 1.3, 0xe6e4de], ['S', 6.7, 12.6, 4.2, 4.42, 0, 2, 0xf0efeb], ['S', 1.15, 6.4, 3.75, 4.95, 0, 0.2, STONE], ['S', 12, 14.9, -0.8, 1.6, 0, 1, 0xb5b0a7],
  ],
  rails: [['S', 1.2, 6.6, 0.45, 0.95, 1.25, 'bars', 0x9a9da0], ['W', 0.3, 17, 17.2, 1.1, 0.1, 'bars', 0xb7c0c2], ['W', 0.6, 16.8, 17.2, 1.7, -0.4, 'plant', 0x7f956f]],
  rounds: BOWLS.map((u) => ['W', u, 1.9, 0.62, -0.3, 0.42, 0xb3a698]),
  street: [['clear', 'W', 7.2, 2.3, 2, 'tree'], ...BOWLS.map((u) => ['bush', 'W', u, 1.9, 0.9]), ...[12.7, 14.3, 15.9, 17.5].map((u) => ['bollard', 'W', u, 2.8])],
  boards: [...H.map(([a, z]) => ['W', a, z, 5, 16.2, 0.05, 'sky', 0.1]), ...SIDE.map(([a, z]) => ['S', a, z, 5, 16.2, 0.05, 'side', 0.1]), ['W', 0.35, 4.85, 0, 3.74, 0.05, 'drapes', 0.25], ['W', 11.25, 16.15, 0, 3.74, 0.05, 'drapes', 0.25], ['S', 1.2, 6.35, 1, 3.74, 0.05, 'lounge', 0.2], ['W', 5.6, 10.6, 3.85, 4.8, 1.12, 'name', 0.6], ['W', 11.1, 16.5, 16.2, 17.25, 0.47, 'high', 0.6]],
  pictures: {
    sky: [230, 515, sky(6, 21)], side: [230, 515, sky(6, 37)], drapes: [270, 210, drapes], lounge: [250, 140, panes(even(5), [0, 0.45, 0.72, 1], '#8b8b86', '#4d4e4c', '#b9b7b1', 5, 15)],
    name: plate(500, 95, '#4b505b', [['athens signature hotel', 0.55, 'round', 44, '#f3f3f1']]), high: plate(324, 63, '#8a8c90', [['athens signature', 0.36, 'round', 30, '#eef0f0'], ['hotel', 0.76, 'round', 19, '#eef0f0']]),
  },
  glows: [['W', 8, 1.6, 3.4, 2.6, 2.1, 1.4], ['W', 13.7, 1.4, 2.8, 2.4, 2, 1.4]],
};

// ---- the bank
const YOLK = 0xd9c58c, TRIM = 0xe2e0da, ROSE = 0xc8705e, SASH = '#2a2c2e', bankRing = [[21.5, -6, 1], [43.3, -28.9, 0], [51.2, -11.9, 2], [58.4, -14.4, 2], [61.8, -7, 0], [65, -1.1, 2], [45.8, 9.6, 2], [48.6, 16.5, 2], [35.5, 23.1, 2], [30.4, 11.7, 2], [32, 10.7, 2], [29.6, 6.7, 2], [25.7, 2.5, 2], [27.6, 1.1, 2]];
const ARCHES = [7.7, 10.4, 13.1, 15.8, 18.5, 21.2], SINGLE = [0.95, 4.1, 14.8, 20.1], PAIR = [[8.2, 10.7], [24, 26.6]];
const opening = (g, x, y, w, h) => { const f = g.createLinearGradient(x, y, x + w, y + h); f.addColorStop(0, '#5a6066'), f.addColorStop(1, '#2c3033'), (g.fillStyle = f), g.fillRect(x, y, w, h), (g.fillStyle = SASH); for (const k of [0, 0.48, 0.95]) g.fillRect(x + w * k, y, w * 0.05, h); for (const k of [0, 0.3, 0.62, 0.95]) g.fillRect(x, y + h * k, w, h * 0.035); };
/** The mark of the bank: two red strokes that lean on each other. */
const mark = (g, x, y, s) => { (g.fillStyle = '#d9262e'), g.beginPath(), g.moveTo(x - s, y + s * 0.6), g.lineTo(x - s * 0.1, y - s * 0.8), g.lineTo(x + s * 0.3, y - s * 0.2), g.lineTo(x - s * 0.35, y + s * 0.6), g.fill(), g.beginPath(), g.moveTo(x, y + s * 0.6), g.lineTo(x + s * 0.55, y - s * 0.3), g.lineTo(x + s, y + s * 0.6), g.fill(); };
const arch = (logo) => (g, w, h) => {
  ground(g, w, h, '#cdb981'); (g.fillStyle = '#a28c66'), g.fillRect(0, h * 0.36, w, h * 0.64), (g.fillStyle = 'rgba(70,55,35,.35)'); for (let y = 0.44; y < 1; y += 0.11) g.fillRect(0, h * y, w, 2);
  const x = w / 2, r = w * 0.36, y = h * 0.31; (g.fillStyle = '#e2e0da'), g.beginPath(), g.arc(x, y, r, Math.PI, 0), g.lineTo(x + r, h), g.lineTo(x - r, h), g.fill(), (g.fillStyle = '#c8705e'), g.beginPath(), g.arc(x, y, r * 0.76, Math.PI, 0), g.fill();
  const f = g.createLinearGradient(0, y, w, h); f.addColorStop(0, '#6c777a'), f.addColorStop(1, '#2f3638'), (g.fillStyle = f), g.fillRect(x - r * 0.8, y, r * 1.6, h * 0.63), (g.fillStyle = '#16171a'), g.fillRect(x - r * 0.84, y, r * 1.68, h * 0.12), (g.fillStyle = '#8c1f26'), g.fillRect(x - r * 0.84, y, 5, h * 0.63), g.fillRect(x + r * 0.84 - 5, y, 5, h * 0.63);
  says(g, 'EUROBANK', x, y + h * 0.062, r * 1.4, 'plain', h * 0.062, '#f2f2f0'); if (logo) mark(g, x, h * 0.62, r * 0.4); else (g.fillStyle = '#dfe5e2'), g.fillRect(x - r * 0.35, h * 0.55, r * 0.75, h * 0.2), (g.fillStyle = '#8aa694'), g.fillRect(x - r * 0.3, h * 0.57, r * 0.65, h * 0.09);
};
function garage(g, w, h) {
  ground(g, w, h, '#dbd9d3'), (g.strokeStyle = 'rgba(90,88,82,.5)'), (g.lineWidth = 2); for (let y = 0; y < h; y += h / 11) { g.beginPath(), g.moveTo(0, y), g.lineTo(w, y); for (let x = ((Math.round((y / h) * 11) % 2) * w) / 16; x < w; x += w / 8) g.moveTo(x, y), g.lineTo(x, y + h / 11); g.stroke(); }
  (g.fillStyle = '#141414'), g.beginPath(), g.moveTo(w * 0.24, h), g.lineTo(w * 0.24, h * 0.5), g.quadraticCurveTo(w * 0.56, h * 0.2, w * 0.88, h * 0.5), g.lineTo(w * 0.88, h), g.fill();
}
function portal(g, w, h) {
  ground(g, w, h, '#dedcd6'), (g.fillStyle = '#b8b5ad'), g.fillRect(0, h * 0.06, w, 4), g.fillRect(0, h * 0.2, w, 5);
  (g.fillStyle = '#2b2d30'), g.fillRect(w * 0.12, h * 0.25, w * 0.28, h * 0.75), g.fillRect(w * 0.6, h * 0.25, w * 0.29, h * 0.75), (g.fillStyle = '#6a7377'), g.fillRect(w * 0.15, h * 0.42, w * 0.1, h * 0.55), g.fillRect(w * 0.27, h * 0.42, w * 0.1, h * 0.55);
  (g.fillStyle = '#8c1f26'), g.fillRect(w * 0.6, h * 0.25, 5, h * 0.75), g.fillRect(w * 0.88, h * 0.25, 5, h * 0.75), says(g, 'EUROBANK', w * 0.745, h * 0.31, w * 0.2, 'plain', h * 0.06, '#f2f2f0'), (g.fillStyle = '#c9cdd0'), g.fillRect(w * 0.66, h * 0.42, w * 0.17, h * 0.36), (g.fillStyle = '#33557c'), g.fillRect(w * 0.69, h * 0.46, w * 0.11, h * 0.12);
}
const two = [4.95, 9.35];
const bank = {
  name: 'kallirois-menaichmou bank', at: AT, seed: 11472, levels: 3, gf: 3.8, fh: 4.4, back: 0, first: 9, style: 5, paint: YOLK,
  ring: bankRing, frames: { N: { wall: 0 }, W: { wall: 13 }, G: { wall: 0, from: [17.85, -0.35], to: [17.85, 0.35] } }, storeys: blank(bankRing, 0, 13), plain: [['N', 0, null, -0.8, 3.8, 0, 0xcdb981], ['W', 0, null, -0.8, 3.8, 0, 0xc4ae78]], panes: [],
  boxes: [
    ['N', 0, 31.62, 3.55, 3.85, 0, 0.22, 0xb3aa90], ['N', 0, 31.62, 12.2, 12.6, 0, 0.45, 0xc4bda9], ['N', 0, 31.62, 11.95, 12.2, 0, 0.2, 0xc4bda9], ['W', 0, 9.38, 12.2, 12.6, 0, 0.44, 0xc4bda9], ['W', 0, 9.38, 3.56, 3.84, 0, 0.21, 0xb3aa90],
    // the windows that stand alone have a frame and a small roof each
    ...two.flatMap((y) => SINGLE.flatMap((u) => [['N', u - 0.95, u - 0.6, y - 0.1, y + 2.15, 0, 0.12, TRIM], ['N', u + 0.6, u + 0.95, y - 0.1, y + 2.15, 0, 0.12, TRIM], ['N', u - 1.05, u + 1.05, y + 2.15, y + 2.45, 0, 0.14, TRIM], ['N', u - 1.15, u + 1.15, y + 2.45, y + 2.6, 0, 0.3, TRIM], ['N', u - 1.05, u + 1.05, y - 0.3, y - 0.12, 0, 0.22, TRIM]])),
    ...two.flatMap((y) => PAIR.flatMap(([a, z]) => [['N', a - 0.75, z + 0.75, y + 2.15, y + 2.4, 0, 0.16, TRIM], ['N', a - 0.75, z + 0.75, y - 0.3, y - 0.12, 0, 0.22, TRIM], ['N', (a + z) / 2 - 0.22, (a + z) / 2 + 0.22, y - 0.12, y + 2.15, 0, 0.18, TRIM], ['N', (a + z) / 2 - 0.34, (a + z) / 2 + 0.34, y + 1.85, y + 2.15, 0, 0.23, TRIM]])),
    ...PAIR.flatMap(([a, z]) => [['N', a - 0.75, z + 0.75, 7.7, 8.75, 0, 0.06, TRIM], ['N', a - 0.6, z + 0.6, 7.85, 8.6, 0, 0.09, ROSE]]), ['N', 27.9, 28.3, 3.85, 11.95, 0, 0.1, YOLK], ['N', 30.4, 31.6, 3.85, 11.95, 0, 0.1, YOLK],
    // the balustrade
    ...[[0, 1.2], [3.6, 4.8], [7, 8], [28, 29.2], [30.4, 31.62]].map(([a, z]) => ['N', a, z, 12.6, 13.95, -0.3, 0.15, TRIM]), ...[[1.2, 3.6], [4.8, 7], [8, 11.5], [24.2, 28], [29.2, 30.4]].flatMap(([a, z]) => [['N', a, z, 13.4, 13.6, -0.2, 0.05, TRIM], ...range(Math.round((z - a) / 0.35)).map((k) => ['N', a + 0.1 + k * 0.35, a + 0.27 + k * 0.35, 12.6, 13.4, -0.12, 0, TRIM])]),
    ['N', 17.5, 18.2, 14.6, 15.3, -0.2, 0.1, ROSE],
  ],
  // the photograph along the street shows cars at this kerb and no tree
  street: [4, 10, 16, 22, 28].map((u) => ['clear', 'N', u, 3.5, 4, 'tree']),
  // the gable: a sweep that goes out of the wall, so that its end is the triangle
  sweeps: [{ path: [['G', 0], ['G', 0.5]], col: 0xc4bda9, profile: [[-6.4, 12.6], [6.4, 12.6], [0, 14.75], [-6.4, 12.6]] }, { path: [['G', 0.4], ['G', 0.54]], col: ROSE, profile: [[-4.9, 12.82], [4.9, 12.82], [0, 14.42], [-4.9, 12.82]] }],
  boards: [...two.flatMap((y) => [...SINGLE, ...PAIR.flat()].map((u) => ['N', u - 0.6, u + 0.6, y - 0.1, y + 2.13, 0.04, 'sash', 0.1])), ...two.flatMap((y) => [2.5, 6.6].map((u) => ['W', u - 0.6, u + 0.6, y - 0.1, y + 2.13, 0.04, 'sash', 0.1])), ...ARCHES.map((u, k) => ['N', u - 1.2, u + 1.2, 0, 3.4, 0.06, k === 3 ? 'arch' : 'arched', 0.3]),
    ['N', 1, 6, 0, 3.5, 0.06, 'garage'], ['N', 23, 28.2, 0, 3.5, 0.1, 'portal', 0.25], ['N', 15.4, 19.5, 7.95, 8.75, 0.12, 'name', 0.4]],
  pictures: { sash: [70, 130, (g, w, h) => opening(g, 0, 0, w, h)], arch: [170, 240, arch(true)], arched: [170, 240, arch(false)], garage: [300, 210, garage], portal: [364, 245, portal], name: [328, 64, (g, w, h) => { ground(g, w, h, '#d9c58c'), says(g, 'EUROBANK', w / 2 + 2, h * 0.56, w * 0.98, 'plain', 62, '#8f8560', 800), says(g, 'EUROBANK', w / 2, h * 0.52, w * 0.98, 'plain', 62, '#20222b', 800); }], },
  glows: [['N', 25.6, 1.2, 3, 2.6, 2.4, 2], ['N', 15.8, 1.2, 3, 2, 1.8, 1.4]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '16_31': { 21573: white, 21580: hotel, 11472: bank } };
