// Ερμού by the gate «Πύλη Ερμού»: Mapillary 1426235465513057, 1206404371451949, 1200096761449349, 867902952903172 (December 2025), 541919421487189 (June 2023), 162383929496045 and 407215640899744 (April 2022).
// The salmon and the white house have parts of different heights: the ring is the tallest part only, and the lower ones are deep boxes beside it.
import { BIG, CAFE, OFFICE, SHOP, SMALL, ground, plate, says } from './draw.js';

const AT = [-1026, -178];
const scrawl = (g, x, y, w, h, col, seed) => { let s = seed; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; (g.strokeStyle = col), (g.lineWidth = 4), (g.lineJoin = 'round'), g.beginPath(), g.moveTo(x, y + h / 2); for (let k = 1; k < 13; k++) g.quadraticCurveTo(x + (w * (k - r())) / 12, y + h * r(), x + (w * k) / 12, y + h * r()); g.stroke(); };
const panel = (g, x, y, w, h, back, dark) => { (g.fillStyle = back), g.fillRect(x, y, w, h), (g.strokeStyle = dark), (g.lineWidth = 3), g.strokeRect(x + 2, y + 2, w - 4, h - 4); };

const SAGE = '#647d5c', SAGE_DARK = '#3d5a3c', PANE = '#25302d';
/** Closed shutters under a small green hood. */
const shutters = (g, w, h) => {
  ground(g, w, h, SAGE_DARK), panel(g, 0, 0, w, h * 0.06, '#7c9a70', SAGE_DARK);
  for (const x of [0.07, 0.52]) { panel(g, w * x, h * 0.08, w * 0.41, h * 0.91, SAGE, SAGE_DARK); (g.fillStyle = '#48684a'); for (let y = h * 0.11; y < h * 0.96; y += 8) if (Math.abs(y - h * 0.55) > 9) g.fillRect(w * (x + 0.06), y, w * 0.29, 4); }
};
/** Shutters folded back on the wall, the window between them. */
const opened = (g, w, h) => {
  ground(g, w, h, SAGE_DARK);
  for (const x of [0, 0.76]) { panel(g, w * x, 0, w * 0.24, h, SAGE, SAGE_DARK); (g.fillStyle = '#48684a'); for (let y = 10; y < h - 8; y += 8) g.fillRect(w * (x + 0.05), y, w * 0.14, 4); }
  for (const x of [0.27, 0.51]) for (let k = 0; k < 3; k++) (g.fillStyle = '#56646a'), g.fillRect(w * x, h * (0.05 + 0.31 * k), w * 0.21, h * 0.27);
};
/** A tall shop door: a dark light above, glazed leaves, panels at the foot. */
const door = (papered, tag) => (g, w, h) => {
  ground(g, w, h, SAGE), (g.fillStyle = PANE), g.fillRect(w * 0.07, h * 0.03, w * 0.86, h * 0.2), (g.fillStyle = SAGE), g.fillRect(w * 0.48, 0, w * 0.04, h * 0.25);
  for (const x of [0.08, 0.53]) {
    for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) (g.fillStyle = papered && (r + c) % 3 ? '#a59c80' : PANE), g.fillRect(w * (x + 0.03 + 0.17 * c), h * (0.29 + 0.13 * r), w * 0.15, h * 0.115);
    panel(g, w * (x + 0.02), h * 0.71, w * 0.34, h * 0.25, '#587a53', SAGE_DARK);
  }
  (g.fillStyle = SAGE_DARK), g.fillRect(w * 0.495, h * 0.26, 3, h * 0.74);
  if (tag) scrawl(g, w * 0.12, h * 0.6, w * 0.75, h * 0.14, '#22241f', tag);
};
const pier = (seed, second) => (g, w, h) => { ground(g, w, h, '#cdb27a'); scrawl(g, 6, h * 0.08, w - 12, h * 0.3, '#23211e', seed), scrawl(g, 10, h * 0.42, w - 20, h * 0.25, '#23211e', seed + 9); if (second) scrawl(g, 8, h * 0.72, w - 16, h * 0.2, second, seed + 30); };

const SALMON = 0xd98262, SALMON_CSS = '#d98262', LEAF = 0x5d7c50;
const shukSign = (g, w, h) => {
  ground(g, w, h, SALMON_CSS); const cut = [[0.14, 'S'], [0.6, 'U'], [0.86, 'K']];
  for (const [d, col] of [[3, '#17500f'], [0, '#35d81f']]) {
    for (const [x, t] of cut) says(g, t, w * x + d, h * 0.54 + d, w * 0.25, 'plain', h * 0.8, col, 800);
    (g.fillStyle = d ? col : '#1f7a3a'), g.beginPath(), g.moveTo(w * 0.36 + d, h * 0.04 + d), g.quadraticCurveTo(w * 0.47 + d, h * 0.4, w * 0.36 + d, h * 0.94), g.quadraticCurveTo(w * 0.25 + d, h * 0.5, w * 0.36 + d, h * 0.04 + d), g.fill();
  }
};
const green = (g, w, h) => {
  ground(g, w, h, '#5d7c50'); for (let k = 0; k < 4; k++) { const x = w * (0.03 + 0.245 * k); (g.fillStyle = '#1c2422'), g.fillRect(x + 6, h * 0.05, w * 0.21 - 6, h * 0.17), g.fillRect(x + 6, h * 0.27, w * 0.21 - 6, h * 0.38), panel(g, x + 5, h * 0.7, w * 0.21 - 4, h * 0.26, '#55734a', '#3c5535'); }
  (g.fillStyle = '#e8e6dc'), g.fillRect(w * 0.82, h * 0.3, w * 0.09, h * 0.09);
};
const sash = (g, w, h) => { ground(g, w, h, '#5d7c50'); for (let r = 0; r < 3; r++) for (const x of [0.1, 0.31, 0.54, 0.75]) (g.fillStyle = (r + x * 10) % 2 > 1 ? '#8d9a94' : '#b3b8ab'), g.fillRect(w * x, h * (0.07 + 0.3 * r), w * 0.17, h * 0.26); (g.fillStyle = '#3f5838'), g.fillRect(w * 0.49, 0, 3, h); };
const tiles = (g, w, h) => { ground(g, w, h, '#8a4a36'); for (let x = 0; x < w; x += 12) (g.fillStyle = '#a9604a'), g.fillRect(x, 0, 6, h), (g.fillStyle = '#5e3126'), g.fillRect(x + 9, 0, 3, h); (g.fillStyle = 'rgba(50,30,24,.35)'); for (let y = 12; y < h; y += 16) g.fillRect(0, y, w, 2); };
const gate = (g, w, h) => {
  ground(g, w, h, '#55585a'), says(g, 'ΠΥΛΗ ΕΡΜΟΥ', w * 0.58, h * 0.54, w * 0.76, 'plain', h * 0.62, '#d8c9a4', 800);
  (g.strokeStyle = '#d8c9a4'), (g.lineWidth = 8), g.beginPath(), g.moveTo(w * 0.05, h * 0.2), g.lineTo(w * 0.14, h * 0.85), g.moveTo(w * 0.14, h * 0.2), g.lineTo(w * 0.05, h * 0.85), g.stroke();
};

const nubs = (f, u0, u1, step, y, o, col, tall = 0.24) => Array.from({ length: Math.floor((u1 - u0) / step) }, (_, k) => [f, u0 + step * (k + 0.3), u0 + step * (k + 0.7), y, y + tall, o - 0.12, o, col]);

const shuk = {
  name: 'ermou-h1 shuk', at: AT, seed: 6813, levels: 2, gf: 3.95, fh: 3.15, back: 0, first: 9, paint: SALMON, slab: [0.1, SALMON],
  ring: [[5.5, 15.4, 2], [-0.5, 15, 2], [0.3, 6.5, 1], [6.4, 7.3, 0]],
  frames: { N: { wall: 2 }, W: { wall: 1 }, B: { wall: 0 } },
  storeys: { 0: [[6.01, 'blind']], 1: [[8.54, 'blind']], 2: [[6.15, 'blind']] },
  worn: 0.15,
  plain: [['N', 0, null, -0.8, 3.95, 0, SALMON], ['W', 0, null, -0.8, 3.95, 0, SALMON], ['B', 0, null, -0.8, 3.95, 0, SALMON]],
  panes: [['N', 0.45, 5.45, 0.55, 2.2, 0.04, BIG, CAFE, 4], ['N', 0.45, 5.45, 2.26, 2.85, 0.04, SHOP, CAFE, 4]],
  boxes: [
    ['N', 6.15, 9.76, -0.8, 4.65, -8, 0, SALMON], ['N', 6.13, 9.8, 4.65, 4.75, -8, 0.06, 0xcf795b],
    ['N', -0.02, 9.8, 3.72, 3.86, 0, 0.1, 0xcf795b], ['N', 7, 9.3, 3, 3.12, 0, 0.09, 0xcf795b],
    ...[0.35, 1.65, 2.9, 4.15, 5.4].map((u) => ['N', u, u + 0.12, 0, 2.95, 0, 0.09, LEAF]), ['N', 0.35, 5.52, 2.18, 2.28, 0, 0.08, LEAF], ['N', 0.35, 5.52, 2.85, 2.97, 0, 0.1, LEAF], ['N', 0.35, 5.52, 0, 0.55, 0, 0.08, LEAF],
    ['N', -0.02, 6.2, 6.75, 7.05, 0, 0.3, 0xcf795b], ['N', -0.05, 6.25, 7.05, 7.14, 0, 0.45, 0x7d4030], ...nubs('N', 0, 6.2, 0.36, 7.14, 0.44, 0x8a4a36, 0.18), ['N', 5.95, 6.4, 7.05, 8.34, -8.4, -0.3, 0x8a4a36],
    ['N', 9.76, 15.05, 2.85, 3.55, -3.1, -2.9, 0x55585a],
  ],
  rails: [['N', 9.8, 11.6, 0, 2.5, -2.95, 'net', 0xc9cac6]],
  boards: [
    ['N', 1.7, 4.3, 2.98, 3.7, 0.1, 'ermou-h1 shuk', 0.8], ['N', 7.1, 9.2, 0, 2.95, 0.04, 'ermou-h1 green', 0.05], ['N', 6.35, 6.85, 1, 1.95, 0.04, 'ermou-h1 menu'], ['N', 6.3, 6.9, 2.1, 2.45, 0.04, 'ermou-h1 plate'],
    ...[0.75, 2.6, 4.45].map((u) => ['N', u, u + 1, 4.55, 6.15, 0.04, 'ermou-h1 sash']), ['N', -0.05, 6.25, 7.14, 8.3, 0.4, 'ermou-h1 tiles', 0, 3],
    ['N', 9.8, 15, 2.87, 3.53, -2.87, 'ermou-h1 gate', 0.12],
  ],
  pictures: { 'ermou-h1 shuk': [312, 86, shukSign], 'ermou-h1 green': [210, 295, green], 'ermou-h1 sash': [100, 160, sash], 'ermou-h1 tiles': [504, 96, tiles], 'ermou-h1 gate': [520, 66, gate], 'ermou-h1 menu': [50, 95, (g, w, h) => { ground(g, w, h, '#d9d3c4'); (g.fillStyle = '#77736a'); for (let y = 12; y < h - 6; y += 8) g.fillRect(8, y, w - 16 - (y % 3) * 6, 3); }], 'ermou-h1 plate': plate(66, 38, '#b9a58a', [['SHUK', 0.52, 'plain', 20, '#2f7a35']]) },
  glows: [['N', 3, 1.2, 3, 2.6, 1.9, 1.2]],
};

const CREAM = 0xdcc592, YELLOW = 0xcdb27a, IRON = 0x4a4844, axis = [0, 1, 2, 3, 4, 5, 6, 7, 8].map((k) => 1.65 + 2.5 * k);
const long = {
  name: 'ermou-h1 long', at: AT, seed: 6820, levels: 2, gf: 4.3, fh: 4.2, back: 0, first: 9, paint: CREAM, slab: [0.1, CREAM],
  ring: [[-9.2, 14.4, 2], [-29.6, 10.9, 0], [-32.9, 10.2, 0], [-31.6, 0.9, 1], [-8.6, 4.8, 2]],
  frames: { N: { wall: 3 }, E: { wall: 4 }, B: { wall: 0 }, l: { wall: 3, from: [3, 0], to: [3, 0.9] }, r: { wall: 3, from: [20.4, 0], to: [20.4, 0.9] } },
  storeys: { 0: [[20.7, 'blind']], 3: [[23.33, 'blind']], 4: [[9.62, 'blind']] },
  worn: 0.3,
  plain: [['N', 0, null, -0.8, 4.3, 0, YELLOW, 0.45], ['E', 0, null, -0.8, 4.3, 0, 0xd3c096], ['B', 0, null, -0.8, 4.3, 0, YELLOW]],
  boxes: [
    ['N', 0, 23.33, 4.05, 4.2, 0, 0.08, CREAM], ['E', 0, 9.62, 4.05, 4.2, 0, 0.08, CREAM], ['N', 3, 20.4, 4.22, 4.36, 0, 0.92, 0xa39a86],
    ...[3.3, 6.65, 10, 13.35, 16.7, 20.05].map((u) => ['N', u - 0.12, u + 0.12, 3.82, 4.22, 0, 0.6, 0x9a8f78]),
    ...['N', 'E'].flatMap((f) => { const w = f === 'N' ? 23.4 : 9.66; return [[f, 0, w, 7.72, 8.02, 0, 0.05, 0xa3a7ae], [f, 0, w, 8.02, 8.2, 0, 0.16, 0xd2ad60], [f, 0, w, 8.2, 8.46, 0, 0.32, 0xdcc186], [f, 0, w, 8.46, 8.54, 0, 0.45, 0x7a3b2b]]; }),
    ...nubs('N', 0, 23.4, 0.72, 8.54, 0.44, 0x7a3428, 0.28), ...nubs('E', 0, 9.6, 0.72, 8.54, 0.44, 0x7a3428, 0.28), ['N', 1.2, 22.4, 8.4, 9.2, -2, -1.2, CREAM],
  ],
  rails: [['N', 3, 20.4, 4.36, 0.95, 0.88, 'ornate', IRON], ['l', 0, 0.88, 4.36, 0.95, 0, 'ornate', IRON], ['r', 0, 0.88, 4.36, 0.95, 0, 'ornate', IRON]],
  boards: [
    ...axis.map((u, k) => ['N', u - 0.72, u + 0.72, 0, 3.45, 0.04, ['ermou-h1 door', 'ermou-h1 paper', 'ermou-h1 tagged'][[0, 0, 0, 2, 0, 1, 0, 1, 1][k]]]),
    ...axis.slice(1, 8).map((u) => ['N', u - 0.6, u + 0.6, 4.36, 7.25, 0.04, 'ermou-h1 shutters']), ['N', axis[0] - 0.95, axis[0] + 0.95, 5.3, 7.2, 0.05, 'ermou-h1 opened'], ['N', axis[8] - 0.6, axis[8] + 0.6, 5.3, 7.2, 0.04, 'ermou-h1 shutters'],
    ...[[3, 'a'], [5, 'b'], [6, 'a']].map(([k, n]) => ['N', axis[k] + 0.8, axis[k] + 1.7, 0.7, 2.3, 0.03, 'ermou-h1 pier ' + n]),
    ['E', 7, 8, 5.3, 7.2, 0.04, 'ermou-h1 shutters'], ['E', 2.6, 3.6, 5.3, 7.2, 0.04, 'ermou-h1 shutters'], ['E', 5.6, 6.6, 0, 2.4, 0.04, 'ermou-h1 grey'],
  ],
  pictures: { 'ermou-h1 door': [158, 380, door(false)], 'ermou-h1 paper': [158, 380, door(true)], 'ermou-h1 tagged': [158, 380, door(true, 71)], 'ermou-h1 shutters': [120, 290, shutters], 'ermou-h1 opened': [190, 190, opened], 'ermou-h1 pier a': [90, 160, pier(5, '#b8486a')], 'ermou-h1 pier b': [90, 160, pier(23)], 'ermou-h1 grey': [80, 190, (g, w, h) => { ground(g, w, h, '#8d8a80'), panel(g, 5, 5, w - 10, h - 10, '#97948a', '#6c6a62'), scrawl(g, 12, h * 0.4, w - 24, h * 0.2, '#4c5a48', 11); }] },
};

const WHITE = 0xfafaf7, TRIM = 0xf0f0ec, MARBLE = 0xb9bbba, TILE = 0x8f4636, FRAME = 0x8a9299;
const word = (t) => plate(150, 70, '#8f9497', [[t, 0.52, 'plain', 34, '#f1f1ec']]);
const upright = (text) => (g, w, h) => { ground(g, w, h, '#17120f'), [...text].forEach((c, k) => says(g, c, w / 2, (h * (k + 0.6)) / (text.length + 0.2), w * 0.8, 'slab', (h / text.length) * 0.95, '#e2552c')); };
const red = (g, w, h) => {
  ground(g, w, h, '#8f2027'), (g.fillStyle = '#2a2324'), g.fillRect(w * 0.1, h * 0.03, w * 0.8, h * 0.14);
  for (const x of [0.07, 0.53]) { panel(g, w * x, h * 0.21, w * 0.4, h * 0.77, '#9c242b', '#5f1218'), panel(g, w * (x + 0.1), h * 0.26, w * 0.2, h * 0.3, '#b9aaa4', '#5f1218'), panel(g, w * (x + 0.07), h * 0.62, w * 0.26, h * 0.14, '#90202a', '#5f1218'), panel(g, w * (x + 0.07), h * 0.79, w * 0.26, h * 0.14, '#90202a', '#5f1218'); }
};
// No photograph of 2025 shows what these two bays say now.
const faint = (g, w, h) => { ground(g, w, h, '#8f9497'); (g.fillStyle = '#c9ccca'); for (let k = 0; k < 6; k++) g.fillRect(w * (0.17 + 0.115 * k), h * 0.37, w * 0.07, 4), g.fillRect(w * (0.17 + 0.115 * k + 0.03 * (k % 2)), h * 0.37, 4, h * 0.28); };
const casement = (g, w, h) => {
  ground(g, w, h, '#f4f4f0'), (g.fillStyle = '#4c5a64');
  for (const x of [0.1, 0.54]) g.fillRect(w * x, h * 0.05, w * 0.36, h * 0.2), g.fillRect(w * x, h * 0.29, w * 0.36, h * 0.5), panel(g, w * x, h * 0.83, w * 0.36, h * 0.13, '#e9e9e4', '#c4c6c4');
};
const bays = [[1.4, 2.7], [3.2, 4.5], [6.3, 7.9], [8.7, 10.3], [14.7, 16.3], [17.1, 18.7], [20.7, 22.1], [22.9, 24.3], [26.2, 27.6], [28.1, 28.84]];
const white = {
  name: 'ermou-h1 white', at: AT, seed: 9846, levels: 3, gf: 5.6, fh: 5.7, back: 0, first: 9, paint: WHITE, slab: [0.1, WHITE],
  ring: [[4.3, -20.7, 0], [19.6, -13.7, 0], [18.63, -7.92, 1], [2.64, -10.58, 0]],
  // u counts from the west end of the whole front, not of the middle part
  frames: { S: { wall: 2, from: [-4.4, 0], to: [24.88, 0] }, l: { wall: 2, from: [5.9, 0], to: [5.9, 1.25] }, r: { wall: 2, from: [10.3, 0], to: [10.3, 1.25] } },
  storeys: { 2: [[16.21, 'blind']] },
  plain: [['S', 4.4, 20.61, -0.8, 5.6, 0, WHITE]],
  panes: [
    ...bays.flatMap(([a, z], k) => [['S', a, z, 0.15, 2.5, 0.04, SHOP, k < 2 ? OFFICE : SMALL], ['S', a, z, 3.25, 4.25, 0.04, SHOP, k < 2 ? OFFICE : SMALL]]),
  ],
  boxes: [
    ['S', 0, 4.42, -0.8, 11.4, -6, 0, WHITE], ['S', 20.59, 26.1, -0.8, 11.4, -4.5, 0, WHITE], ['S', 26.08, 29.28, -0.8, 6, -3.4, 0, WHITE],
    ...bays.flatMap(([a, z]) => [['S', a - 0.42, a - 0.04, 0.9, 4.45, 0, 0.18, WHITE], ['S', z + 0.04, z + 0.42, 0.9, 4.45, 0, 0.18, WHITE], ['S', a - 0.44, a - 0.03, -0.8, 0.9, 0, 0.21, MARBLE], ['S', z + 0.03, z + 0.44, -0.8, 0.9, 0, 0.21, MARBLE], ['S', a, z, 2.5, 3.25, 0, 0.06, FRAME]]),
    ['S', 11.2, 11.65, -0.8, 4.45, 0, 0.18, WHITE], ['S', 13.35, 13.8, -0.8, 4.45, 0, 0.18, WHITE],
    ['S', 0, 29.28, 4.45, 4.75, 0, 0.24, TRIM], ['S', 0, 29.28, 5.1, 5.35, 0, 0.3, TRIM], ['S', 0, 29.28, 5.35, 5.55, 0, 0.5, WHITE], ['S', 0, 26.1, 6.3, 6.42, 0, 0.1, TRIM],
    ...[0.6, 2.86, 5.2, 8.25, 10.9, 14.1, 16.75, 19.6, 22.55, 24.9].map((u) => ['S', u - 0.24, u + 0.24, 6.42, 10.2, 0, 0.12, WHITE]), ['S', 0, 26.1, 10.2, 10.45, 0, 0.18, TRIM],
    ['S', -0.02, 26.2, 10.95, 11.2, 0, 0.35, TRIM], ['S', -0.02, 26.2, 11.2, 11.42, 0, 0.55, WHITE],
    ...[5, 5.9, 8.25, 10.95, 14.05, 16.75, 19.1, 20.1].map((u) => ['S', u - 0.2, u + 0.2, 11.42, 15.1, 0, 0.1, WHITE]), ['S', 4.4, 20.6, 15.1, 15.35, 0, 0.16, TRIM],
    ...Array.from({ length: 17 }, (_, k) => ['S', 4.5 + k, 4.7 + k, 15.9, 16.6, 0, 0.95, TRIM]), ['S', 3.6, 21.4, 16.6, 16.85, 0, 1.15, WHITE], ['S', 3.5, 21.5, 16.85, 17, 0, 1.25, TILE], ...nubs('S', 3.5, 21.5, 0.75, 17, 1.24, TILE, 0.3),
    ['S', 10.3, 14.7, 6.75, 6.95, 0, 1.3, TRIM], ...[10.7, 12.4, 14.1].map((u) => ['S', u, u + 0.24, 6, 6.75, 0, 0.95, MARBLE]), ...[10.3, 14.44].map((u) => ['S', u, u + 0.26, 6.95, 8, 1.02, 1.28, WHITE]),
    ['S', 26.1, 29.28, 6, 6.1, -0.3, 0.05, WHITE], ['S', 26.1, 29.28, 6.6, 6.75, -0.3, 0.05, WHITE], ...Array.from({ length: 9 }, (_, k) => ['S', 26.2 + 0.36 * k, 26.36 + 0.36 * k, 6.1, 6.6, -0.2, -0.05, WHITE]),
  ],
  rails: [['S', 10.56, 14.44, 6.95, 0.95, 1.2, 'ornate', 0x55585a], ['l', 0, 1.02, 6.95, 0.95, 0, 'ornate', 0x55585a], ['r', 0, 1.02, 6.95, 0.95, 0, 'ornate', 0x55585a], ['S', 20.6, 22, 0, 0.95, 1.2, 'ornate', 0x33302e]],
  boards: [
    ['S', 11.75, 13.25, 0, 4.4, 0.05, 'ermou-h1 red'], ['S', 5.83, 6.23, 1.9, 3.4, 0.24, 'ermou-h1 tattoo', 0.25], ['S', 10.37, 10.77, 1.9, 3.4, 0.24, 'ermou-h1 piercing', 0.25],
    ...[[4, 'faint'], [5, 'faint'], [6, 'sofas'], [7, 'lights'], [8, 'tables'], [9, 'stools']].map(([k, n]) => ['S', bays[k][0], bays[k][1], 2.52, 3.23, 0.08, 'ermou-h1 ' + n, 0.12]), ['S', 3.25, 4.45, 1, 1.75, 0.07, 'ermou-h1 blue', 0.05],
    ...[2, 3.75, 7.1, 9.4, 12.5, 15.6, 17.9, 21.4, 23.7].map((u) => ['S', u - 0.6, u + 0.6, 6.95, 9.7, 0.04, 'ermou-h1 casement']), ...[7.1, 9.4, 12.5, 15.6, 17.9].map((u) => ['S', u - 0.55, u + 0.55, 12.4, 14.7, 0.04, 'ermou-h1 casement']),
  ],
  pictures: { 'ermou-h1 red': [180, 440, red], 'ermou-h1 tattoo': [44, 165, upright('TATTOO')], 'ermou-h1 piercing': [44, 165, upright('PIERCING')], 'ermou-h1 sofas': word('SOFAS'), 'ermou-h1 lights': word('LIGHTS'), 'ermou-h1 tables': word('TABLES'), 'ermou-h1 stools': plate(80, 70, '#8f9497', [['STOOLS', 0.52, 'plain', 18, '#f1f1ec']]), 'ermou-h1 faint': [150, 70, faint], 'ermou-h1 casement': [100, 230, casement], 'ermou-h1 blue': plate(144, 90, '#1673c8', [['ΠΙΣΤΟΠΟΙΗΜΕΝΟΙ', 0.3, 'plain', 15, '#ffffff'], ['ΜΕΤΑΦΡΑΣΤΕΣ ΥΠΕΞ', 0.6, 'plain', 14, '#ffffff']]) },
  glows: [['S', 16.7, 1.2, 3.4, 2.6, 2, 1.2]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '13_26': { 6813: shuk, 6820: long, 9846: white } };
