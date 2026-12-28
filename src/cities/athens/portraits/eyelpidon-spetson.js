// Ευελπίδων with Σπετσών. Measured on Mapillary 1458719441217134, 1532111667246084, 599109641826966, 1144548586412783 and 746427789998544 (July 2022), and on
// 1074577136606029 and 523414796031601 (April 2022), when the bare trees of Σπετσών let the ground floors be seen. See src/world/portrait.js for what the numbers are.
import { BIG, DOOR, OFFICE, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [80, -2170];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

const WHITE = 0xe9e7e1, YELLOW = 0xeccb86, IVORY = 0xddd6c4;
const IRON = 0x9aa0a4;
const up = [0, 1, 2, 3, 4, 5].map((k) => 4.1 + 3.05 * k);
/** The base of the block: white, with yellow bands under the windows and above the cellar. */
const bands = (f, a, z) => [['box', f, a, z, 1.8, 2.15], ['box', f, a, z, 0.6, 1.05]].map(([, n, u, v, y, t]) => [n, u, v, y, t, 0, 0.03, YELLOW]);
const blade = {
  name: 'eyelpidon-spetson blade', at: AT, seed: 5346, levels: 7, gf: 4.1, fh: 3.05, back: 0, first: 1, sun: false, paint: WHITE, slab: [0.24, 0xf0eee8],
  flats: { rail: 'glass', iron: IRON, cloth: 0xd9cdb8, stripes: false },
  ring: [[7.1, -32, 2], [10.4, -36.1, 0], [21.1, -27, 1], [7.2, -12.1, 1], [4.1, -10.8, 1], [1.2, -11.1, 1], [-0.1, -12.9, 0], [3.3, -31.9, 2]],
  frames: { S: { wall: 2 }, C: { wall: 3 }, B: { wall: 4 }, A: { wall: 5 }, IC: { wall: 3, from: [0, -1.2], to: [1.6, -1.2] }, IS: { wall: 2, from: [-1.09, -1.8], to: [14.4, -1.8] }, e0: { wall: 3, from: [0, 0], to: [0, -1.2] }, e1: { wall: 2, from: [14.4, -1.8], to: [14.4, 0] } },
  storeys: {
    // The map draws the grey house next door in one with this one: it gets its own colours, though not its own height.
    2: [[0.35, 'blind'], [7.2, 'flats', { tint: YELLOW }], [14, 'flats', { tint: YELLOW }], [14.5, 'blind'], [20.35, 'flats', { tint: 0xa8a296, rail: 'bars', iron: 0xb9b9b4, cloth: 0x1f7a5c }]],
    3: [[3.34, 'blind']], 4: [[2.96, 'flats', { tint: YELLOW }]], 5: [[2.2, 'flats', { tint: YELLOW }]],
  },
  plain: [['A', 0, null, -0.8, 4.1, 0, IVORY], ['B', 0, null, -0.8, 4.1, 0, IVORY], ['IC', 0, null, -0.8, 4.1, 0, IVORY], ['IS', 0, null, -0.8, 4.1, 0, IVORY], ['e0', 0, null, -0.8, 4.1, 0, WHITE], ['e1', 0, null, -0.8, 4.1, 0, IVORY], ['S', 14.4, null, -0.8, 4.1, 0, 0x6d6a63, 0.5]],
  panes: [
    ...up.map((y, k) => ['C', 0.6, 3.2, y, y + 3.03, 0.04, WINDOW, 0, 1, k + 1]),
    ['IC', 0.1, 1.5, 2.2, 3.35, 0.05, BIG, OFFICE], ['IS', 1.15, 3.6, 2.2, 3.35, 0.05, BIG, OFFICE, 2], ['IS', 4.4, 6.6, 0.1, 3.1, 0.05, DOOR], ['IS', 7.2, 9.4, 1.7, 3.3, 0.05, BIG, OFFICE], ['IS', 10.6, 12, 1.7, 3.3, 0.05, BIG, OFFICE],
    ['B', 0.9, 2.4, 2.2, 3.3, 0.05, BIG, OFFICE], ['S', 15.3, 16.9, 0, 2.6, 0.05, DOOR], ['S', 17.5, 19.9, 0.2, 3, 0.05, BIG, SMALL],
  ],
  boxes: [
    ...bands('A', 0, 2.2), ...bands('B', 0, 2.94), ...bands('IC', 0, 1.6), ...bands('IS', 0, 4.2), ...bands('IS', 6.8, 14.38),
    ['C', 0, 0.62, -0.8, 4.1, -0.45, 0, 0xf0eee8], ['C', 0, 0.5, 4.1, 22.7, 0, 0.35, 0xf3f1ec],
    ...[2.9, 6.7, 10, 13.85].map((u) => ['S', u, u + 0.5, -0.8, 4.1, -0.5, 0, WHITE]), ['S', 0, 14.4, 3.8, 4.1, -0.3, 0, WHITE], ['C', 0.62, 3.34, 3.8, 4.1, -0.3, 0, WHITE],
    ['B', 0.7, 2.6, 0.65, 1.0, 0.03, 0.05, 0x34373a], ['IS', 1.5, 3.2, 0.65, 1.0, 0.03, 0.05, 0x34373a], ['S', 14.4, 14.75, -0.8, 4.1, 0, 0.15, 0x9d978a], ['S', 14.4, 20.35, 3.6, 4.1, 0, 0.12, 0x9d978a],
    ...up.flatMap((y) => [['C', 0.9, 2.6, y + 0.8, y + 0.92, 0, 0.1, 0xd8d6cf]]),
  ],
  floors: [['S', [[0, 0], [14.4, 0], [14.4, -1.8], [-1.09, -1.8]], 4.08, false, 0xcfcabd], ['C', [[0, 0], [3.34, 0], [1.6, -1.2], [0, -1.2]], 4.06, false, 0xcfcabd]],
  cloths: [['S', 0.4, 7.1, 13.05, 1.6, 1.2, 0xc79a60], ['S', 7.3, 13.9, 13.05, 1.6, 1.2, 0xc79a60], ['S', 0.4, 7.1, 19.15, 1.5, 0.4, 0xded8cb], ['S', 7.3, 13.9, 19.15, 1.5, 0.4, 0xded8cb], ['S', 0.4, 13.9, 22.2, 1.5, 0.4, 0xd6c5b2], ['B', 0.2, 2.8, 19.15, 1.4, 0.5, 0xcdb28e]],
  boards: [], pictures: {},
  street: [
    ['clear', 'S', 0.4, 2.9, 2, 'tree'], ['clear', 'S', 9.9, 2.4, 2, 'tree'],
    ['mulberry', 'S', -0.9, 2, 0.75], ['mulberry', 'S', 4.4, 1.7, 0.65], ['mulberry', 'S', 9.1, 1.7, 0.65], ['mulberry', 'S', 13.4, 1.7, 0.75],
    ['bollard', 'C', 0.2, 2.6], ['bollard', 'C', 1.4, 2.6], ['bollard', 'C', 2.6, 2.6],
  ],
};

/** Marks of spray cans, one over the other: none of them is a word. */
const tags = (seed) => (g, w, h) => {
  ground(g, w, h, '#d5d0c5'); const r = dice(seed);
  for (let k = 0; k < 9; k++) (g.fillStyle = 'rgba(120,112,100,.12)'), g.fillRect(w * r(), h * (0.6 + 0.4 * r()), w * 0.2, h * 0.3);
  for (let k = 0; k < 26; k++) {
    let x = w * (0.02 + 0.85 * r()), y = h * (0.3 + 0.65 * r()); const s = 14 + 22 * r();
    (g.strokeStyle = ['#23242a', '#23242a', '#7a3f8c', '#b8456c', '#3f7fae'][k % 5]), (g.lineWidth = 3 + 2.5 * r()), g.beginPath(), g.moveTo(x, y);
    for (let n = 0; n < 9; n++) g.quadraticCurveTo(x + s * (r() - 0.3), y - s * 1.6 * r(), (x += s * 0.55), y + s * (r() - 0.5));
    g.stroke();
  }
};
const PALE = 0xd9d7d0, TRIM = 0xe6e3da, MARBLE = 0xcfc5b6, ROSE = 0x9b7a6e;
/** The game sets a house at the mean height of its corners, and this one reaches 65 m up the hill: its front would hang two metres above Ευελπίδων. So the front is drawn lower by this much. */
const DROP = 1.73;
const lower = (list, from, to) => list.map((e) => (e[0] === 'K' ? e.map((v, k) => (k >= from && k <= to ? Math.max(-1.98, v - DROP) : v)) : e));
const porchHigh = {
  name: 'eyelpidon-spetson porch', at: AT, seed: 5336, levels: 6, gf: 3.9 - DROP, fh: 3.3, back: 1, first: 1, sun: false, paint: PALE, slab: [0.24, TRIM],
  flats: { rail: 'ornate', iron: 0xd2cfc6, cloth: 0xb9ab9a, stripes: false },
  ring: [[-0.1, -12.9, 1], [-17.7, -15.3, 2], [-14.8, -32.8, 2], [-17.1, -37.7, 2], [-17.8, -44, 2], [-16.4, -50.5, 2], [-10.9, -59.3, 2], [-6.7, -67.8, 2], [-9.5, -69.3, 0], [-13.9, -70.5, 1], [-8.3, -78.3, 1], [-1.8, -75.7, 1], [2.3, -79.8, 1], [13.4, -77.7, 0], [11.1, -61.7, 2], [6.8, -43.8, 2], [-3.9, -44.5, 2], [-6.5, -34.8, 2], [3.3, -31.9, 0],
    // Three more corners in the straight party wall, at the foot of the hill: they pull the mean down, for nothing may be built lower than two metres under it.
    [0.24, -14.8, 0], [0.1, -14.04, 0], [0, -13.47, 0]],
  frames: { K: { wall: 0 }, R9: { wall: 9 }, R10: { wall: 10 }, R11: { wall: 11 }, R12: { wall: 12 } },
  storeys: { 0: [[5.1, 'blind'], [12.5, 'flats'], [17.78, 'blind']] },
  plain: [['K', 0, null, -2, 3.9, 0, 0xd5d0c5], ...['R9', 'R10', 'R11', 'R12'].map((f) => [f, 0, null, -0.8, 3.9 - DROP, 0, 0xc9c4b8])],
  panes: [
    ['K', 2.9, 4.25, 1.6, 2.8, 0.09, BIG, OFFICE], ['K', 8.25, 9.7, 0.35, 2.75, 0.08, DOOR], ['K', 13.3, 15, 1.25, 2.6, 0.09, BIG, OFFICE],
    ...[0, 1, 2, 3].flatMap((k) => [['K', 2.3, 5, 3.92 + 3.3 * k, 7.18 + 3.3 * k, 0.04, WINDOW, 0, 1, k + 1], ['K', 12.95, 15.65, 3.92 + 3.3 * k, 7.18 + 3.3 * k, 0.04, WINDOW, 0, 1, k + 1]]),
  ],
  boxes: [
    ['K', 5.7, 12.2, -0.8, 3, 0, 0.05, ROSE], ['K', 5.6, 12.3, 3, 3.42, 0, 0.55, MARBLE], ['K', 5.6, 12.35, -0.8, 0.3, 0, 0.75, 0xc4bfb4],
    ...[[5.75, 6.05], [6.2, 6.5], [11.1, 11.4], [11.75, 12.05]].flatMap(([a, z]) => [['K', a, z, 0.3, 3, 0.05, 0.4, MARBLE], ['K', a - 0.05, z + 0.05, 2.78, 2.98, 0.05, 0.46, TRIM]]),
    ...[[6.85, 7.85], [10.05, 10.95]].flatMap(([a, z]) => [['K', a - 0.1, z + 0.1, 1.2, 2.8, 0.05, 0.1, MARBLE], ['K', a, z, 1.3, 2.7, 0.1, 0.13, 0xe0dcd0]]),
    ...[0, 1, 2, 3].flatMap((k) => [[2.75, 4.55], [13.35, 15.25]].map(([a, z]) => ['K', a, z, 4.6 + 3.3 * k, 4.72 + 3.3 * k, 0, 0.14, TRIM])),
    ['K', 0.1, 0.55, -0.8, 20.2, 0, 0.12, 0x8c98a0], ['K', 16.9, 17.3, -0.8, 17.1, 0, 0.12, TRIM],
  ],
  rails: [['K', 5.1, 12.5, 3.9, 0.75, 1.15, 'ornate', 0xe3dfd4], ['K', 0.6, 5, 17.1, 0.85, 0.06, 'ornate', 0xe3dfd4], ['K', 12.6, 17.7, 17.1, 0.85, 0.06, 'ornate', 0xe3dfd4], ['K', 13.3, 15, 1.25, 1.35, 0.14, 'bars', 0xe6e4de]],
  boards: [['K', 0.6, 5.6, 0, 2.9, 0.06, 'tagsA'], ['K', 12.4, 16.85, 0, 2.9, 0.06, 'tagsB']],
  pictures: { tagsA: [500, 290, tags(7)], tagsB: [445, 290, tags(23)] },
  street: [
    ['clear', 'K', 17.5, 5.3, 2, 'tree'], ['mulberry', 'K', 0.9, 3.2, 0.85], ['mulberry', 'K', 6.9, 3.4, 1], ['mulberry', 'K', 11.3, 3.5, 0.45], ['mulberry', 'K', 15, 3.6, 0.7], ['cabinet', 'K', 17.3, 0.6],
    // The other side is the park (Πεδίον του Άρεως): a dark green wall behind the pavement.
    ...[-6, -1, 4, 9, 14, 19, 24, 29, 34].map((u) => ['thicket', 'K', u, 26.5, 1]), ...[-3, 7, 17, 27].map((u) => ['plane', 'K', u, 29.5, 0.8]),
  ],
};

const porch = { ...porchHigh, plain: lower(porchHigh.plain, 3, 4), panes: lower(porchHigh.panes, 3, 4), boxes: lower(porchHigh.boxes, 3, 4), boards: lower(porchHigh.boards, 3, 4), rails: lower(porchHigh.rails, 3, 3) };

/** The gate of the school beside it: brown slats between pale blue posts. */
function gate(g, w, h) {
  ground(g, w, h, '#2b2320'); (g.fillStyle = '#7a4a3a'); for (let y = 6; y < h - 12; y += 17) g.fillRect(0, y, w, 12);
  (g.fillStyle = '#93a1ab'); for (let k = 0; k <= 6; k++) g.fillRect((w - 11) * (k / 6), 0, 11, h); g.fillRect(0, 0, w, 8), g.fillRect(0, h - 14, w, 8);
  (g.fillStyle = '#eceeee'), g.fillRect(w * 0.36, h * 0.12, 74, 82); for (const y of [0.22, 0.34, 0.46]) says(g, 'ΑΚΤΟ', w * 0.36 + 37, h * y, 60, 'plain', 15, '#5a4a6a');
}
/** White window bars, three panes wide and four high, as the lower storeys have them. */
function lattice(g, w, h) {
  ground(g, w, h, '#e9e8e2');
  for (let k = 0; k < 4; k++) for (let c = 0; c < 2; c++) for (let r = 0; r < 4; r++) (g.fillStyle = r % 2 ? '#47535c' : '#5a6871'), g.fillRect(w * (0.02 + 0.245 * k + 0.112 * c), h * (0.05 + 0.232 * r), w * 0.1, h * 0.2);
}
const GREY = 0xb3ad9d, SAND = 0x9d9787;
const tower = {
  name: 'eyelpidon-spetson tower', at: AT, seed: 5349, levels: 8, gf: 3.6, fh: 3.1, back: 0, first: 3, sun: false, paint: GREY, slab: [0.24, 0xe2dfd6],
  flats: { rail: 'wall', iron: SAND, cloth: 0x9dbb9c, stripes: false },
  // Its wall ends two metres sooner than on the map: there the gate begins.
  ring: [[-29.8, -30.9, 2], [-18.7, -27.3, 2], [-24.3, -17.3, 1], [-34.7, -19.1, 2], [-34.6, -21.8, 0]],
  frames: { T: { wall: 2 }, G: { wall: 2, from: [1, -4.5], to: [6, -4.5] }, g0: { wall: 2, from: [1, 0], to: [1, -4.5] }, g1: { wall: 2, from: [6, -4.5], to: [6, 0] } },
  storeys: { 2: [[0.3, 'blind'], [10.1, 'flats'], [10.55, 'blind']] },
  plain: [['T', 0, 1, -0.8, 3.6, 0, IVORY], ['T', 6, null, -0.8, 3.6, 0, IVORY], ['G', 0, null, -0.8, 3.6, 0, 0x4a4238], ['g0', 0, null, -0.8, 3.6, 0, 0x8d8474], ['g1', 0, null, -0.8, 3.6, 0, 0x8d8474]],
  panes: [['T', 6.6, 7.5, 0.1, 2.6, 0.05, DOOR], ...[0, 1].map((k) => ['T', 1.4, 5.1, 5 + 3.1 * k, 6.5 + 3.1 * k, 0.05, BIG, OFFICE, 3])],
  boxes: [
    ...[0, 1].flatMap((k) => [['T', 0, 5.3, 3.62 + 3.1 * k, 4.9 + 3.1 * k, 0, 1.1, SAND], ['T', 0, 5.32, 3.5 + 3.1 * k, 3.62 + 3.1 * k, 0, 1.14, 0xe2dfd6], ['T', 5.3, 10.2, 3.62 + 3.1 * k, 4.9 + 3.1 * k, 0, 0.3, SAND], ['T', 5.32, 10.2, 3.5 + 3.1 * k, 3.62 + 3.1 * k, 0, 0.34, 0xe2dfd6]]),
    ['T', 10.2, 10.55, -0.8, 25.2, 0, 0.4, 0xc9c4b6], ['T', 4.7, 4.85, -0.8, 3.6, -0.6, -0.45, 0xa39c8b], ['T', 8, 9.7, 0.9, 2.9, 0, 0.04, 0x55605a],
    ['T', 10.6, 16.9, -0.6, 2.2, -0.35, -0.25, 0x7a4a3a],
  ],
  floors: [['T', [[1, 0], [6, 0], [6, -4.5], [1, -4.5]], 3.58, false, 0x6f675a]],
  rails: [['T', 0, 1, 0, 1.4, 1.5, 'bars', 0xc4bda9], ['T', 5.7, 10.2, 0, 1.4, 1.5, 'bars', 0xc4bda9]],
  boards: [['T', 10.6, 16.9, 0.05, 2.2, -0.2, 'gate'], ['T', 5.5, 10.1, 5, 6.55, 0.33, 'lattice'], ['T', 5.5, 10.1, 8.1, 9.65, 0.33, 'lattice']],
  pictures: { gate: [630, 215, gate], lattice: [368, 124, lattice] },
  street: [['clear', 'T', -2.9, 5.1, 2, 'tree'], ['bush', 'T', 0.4, 0.8, 0.8], ['bush', 'T', 6.1, 0.8, 0.8], ['bush', 'T', 8.8, 0.8, 0.9]],
};

/** The shop is empty: its panes are painted pale green from within, and a notice says that it is for sale. */
const pale = (bars, sale) => (g, w, h) => {
  ground(g, w, h, '#e2e0d8'); const b = w / bars;
  for (let k = 0; k < bars; k++) { const f = g.createLinearGradient(k * b, 0, k * b + b, h); f.addColorStop(0, '#8fa89f'), f.addColorStop(1, '#a9c0b6'), (g.fillStyle = f), g.fillRect(k * b + 6, 7, b - 12, h - 14); }
  if (sale) (g.fillStyle = '#f1f0ec'), g.fillRect(b * 0.12, h * 0.1, b * 0.76, h * 0.24), says(g, 'ΠΩΛΕΙΤΑΙ', b * 0.5, h * 0.19, b * 0.68, 'plain', h * 0.1, '#b3283a'), (g.fillStyle = '#4a4a4c'), g.fillRect(b * 0.2, h * 0.27, b * 0.6, 3);
};
const shutters = (g, w, h) => { ground(g, w, h, '#dfe3df'); for (let k = 0; k < 4; k++) { (g.fillStyle = '#b9c4c0'), g.fillRect((w * k) / 4 + 5, 6, w / 4 - 10, h - 12), (g.fillStyle = '#eef0ec'); for (let y = 12; y < h - 10; y += 11) g.fillRect((w * k) / 4 + 9, y, w / 4 - 18, 6); } };
const nameplate = (g, w, h) => { ground(g, w, h, '#1f3f8f'), (g.strokeStyle = '#dfe6f2'), (g.lineWidth = 2), g.strokeRect(3, 3, w - 6, h - 6); says(g, 'ΟΔΟΣ', w / 2, h * 0.24, w * 0.8, 'plain', h * 0.2, '#eef2f8'), says(g, 'ΕΥΕΛΠΙΔΩΝ', w / 2, h * 0.52, w * 0.86, 'plain', h * 0.24, '#eef2f8'), says(g, 'EVELPIDON', w / 2, h * 0.79, w * 0.8, 'plain', h * 0.18, '#eef2f8'); };
const DUN = 0xb3a78f, LIP = 0xc3b189, STONE = 0x85817a;
const floor = [4.5, 7.6, 10.7];
/** Balconies that run round the corner in one band: each wall's piece reaches a little past its end to meet the next, at a height of its own so that nothing flickers. */
const ribbon = (f, a, z, d) => [...floor.flatMap((y) => [[f, a, z, y - 0.2 + d, y + 0.75 + d, 1.05, 1.2, LIP], [f, a, z, y - 0.22 + d, y - 0.02 + d, 0, 1.05, 0xb9aa88]]), [f, a, z, 13.7 + d, 13.95 + d, 0, 0.7, 0xb9aa88]];
const round = {
  name: 'eyelpidon-spetson round', at: AT, seed: 5334, levels: 5, gf: 4.5, fh: 3.1, back: 1, first: 1, sun: false, paint: DUN, slab: [0.22, LIP],
  flats: { rail: 'wall', iron: LIP, cloth: 0xd8d3c6, stripes: false },
  ring: [[38.7, -21.8, 0], [41.2, -14.9, 1], [27.8, -11.3, 1], [26.2, -11.7, 1], [24.8, -13.9, 1], [24.3, -16.5, 1], [34.1, -26.1, 0]],
  frames: { E: { wall: 1 }, P: { wall: 2 }, Q: { wall: 3 }, R: { wall: 4 }, S: { wall: 5 } },
  storeys: { 1: [[7.2, 'blind'], [11.8, 'flats'], [13.87, 'blind']], 2: [[1.65, 'blind']], 3: [[2.6, 'blind']], 4: [[2.65, 'blind']], 5: [[1, 'blind'], [10.5, 'flats'], [13.72, 'blind']] },
  plain: [['E', 0, null, -0.8, 4.5, 0, 0x9c8f7c], ['P', 0, null, -0.8, 4.5, 0, 0x8d8172], ['Q', 0, null, -0.8, 4.5, 0, 0x8d8172], ['R', 0, null, -0.8, 4.5, 0, 0x8d8172], ['S', 0, null, -0.8, 4.5, 0, 0x9c8f7c]],
  panes: [
    ['E', 7.9, 9.5, 0, 2.5, 0.09, DOOR], ['S', 4, 5.5, 0, 2.5, 0.05, DOOR], ['S', 7.5, 10, 1, 2.8, 0.05, BIG, OFFICE],
    ...floor.flatMap((y, k) => [['E', 1.1, 3.65, y + 0.02, y + 3.08, 0.04, WINDOW, 0, 1, k + 1], ['E', 3.65, 6.2, y + 0.02, y + 3.08, 0.04, WINDOW, 0, 1, k + 1], ['Q', 0.05, 2.55, y + 0.02, y + 3.08, 0.04, WINDOW, 0, 1, k + 1], ['R', 0.08, 2.6, y + 0.02, y + 3.08, 0.04, WINDOW, 0, 1, k + 1]]),
  ],
  boxes: [
    ...ribbon('S', 10.7, 14.34, 0), ...ribbon('R', -0.63, 2.88, 0.012), ...ribbon('Q', -0.23, 3.07, 0.024), ...ribbon('P', -0.47, 1.96, 0.036), ...ribbon('E', -0.31, 1, 0.048),
    ['E', 0, 0.35, -0.8, 3.1, 0, 0.12, STONE], ['E', 2.45, 3.05, -0.8, 3.1, 0, 0.12, STONE], ['Q', 0, 0.3, -0.8, 3.1, 0, 0.12, STONE], ['R', 0, 0.3, -0.8, 3.1, 0, 0.12, STONE], ['P', 0, 0.25, -0.8, 3.1, 0, 0.12, STONE],
    ['E', 0, 4.8, -0.8, 0.45, 0, 0.1, STONE], ['Q', 0.3, 2.6, -0.8, 0.45, 0, 0.1, STONE], ['R', 0.3, 2.65, -0.8, 0.45, 0, 0.1, STONE], ['P', 0.25, 1.65, -0.8, 0.45, 0, 0.1, STONE],
    ['E', 7.4, 10, -0.8, 2.85, 0, 0.07, 0xe6e2d8], ['E', 7, 12, 13.7, 13.9, 0, 0.6, LIP], ['E', 1.3, 6.1, 13.6, 14.7, 0, 0.1, DUN],
    ...floor.map((y) => ['E', 1.3, 6.1, y + 0.8, y + 0.95, 0, 0.14, LIP]),
  ],
  boards: [['E', 0.38, 2.42, 0.46, 3, 0.06, 'eyelSale'], ['E', 3.1, 4.75, 0.46, 3, 0.06, 'eyelPane'], ['P', 0.28, 1.62, 0.46, 3, 0.06, 'eyelPane'], ['Q', 0.33, 2.57, 0.46, 3, 0.06, 'eyelSale'], ['R', 0.33, 2.6, 0.46, 3, 0.06, 'eyelShut'], ['P', 0.3, 1.1, 3.3, 3.85, 0.05, 'eyelName']],
  pictures: { eyelSale: [224, 254, pale(2, true)], eyelPane: [150, 254, pale(1, false)], eyelShut: [227, 254, shutters], eyelName: [128, 88, nameplate] },
  street: [['mulberry', 'E', 12.6, 2.6, 0.9], ['planter', 'Q', 0.6, 1.9], ['planter', 'Q', 2, 1.9], ['planter', 'R', 1.2, 1.9]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '18_18': { 5346: blade, 5336: porch, 5349: tower, 5334: round } };
