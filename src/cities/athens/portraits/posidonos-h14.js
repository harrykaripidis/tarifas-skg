// Ποσειδώνος with Ζαΐμη, the old villa behind its garden wall. Measured on Mapillary 755778533387410 (May 2024) and 1459243261804063 (November 2025); 1676703986974035 (April 2026) for the big tree.
// The first photo stands some 7 m further west along the front than fronts.json has it: only there do both ends of the villa fall on the map's outline.
// The outline here is the upper storey: the ground floor comes out 2.4 m before it under a terrace, and a portrait has one outline only.
import { ground } from './draw.js';

const AT = [-3021, 6176];
const OCHRE = 0xb9a67e, LOW = 0xa39474, TRIM = 0xc2b596, TILE = 0x8c4a38, SOFFIT = 0x85765a, IRON = 0x2c3a31, STONE = 0x857658, COPING = 0xb8ad94, STEP = 0xd6cba9;
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

const shutters = (frame, col, dark, leaves) => (g, w, h) => {
  ground(g, w, h, frame); const e = w * 0.09, b = (w - 2 * e) / leaves;
  for (let k = 0; k < leaves; k++) {
    (g.fillStyle = col), g.fillRect(e + k * b, h * 0.05, b, h * 0.95), (g.fillStyle = dark);
    for (let y = h * 0.09; y < h * 0.95; y += 7) g.fillRect(e + k * b + b * 0.12, y, b * 0.76, 2);
    g.fillRect(e + k * b, h * 0.05, 2, h * 0.95);
  }
};
const slit = (g, w, h) => { ground(g, w, h, '#8f8161'), (g.fillStyle = '#23272a'), g.fillRect(w * 0.16, h * 0.03, w * 0.68, h * 0.94), (g.fillStyle = '#5d6467'), g.fillRect(w * 0.47, h * 0.03, w * 0.07, h * 0.94); };
function rubble(g, w, h) {
  ground(g, w, h, '#75684f'); const r = dice(23), rows = 6;
  for (let j = 0; j < rows; j++) for (let x = -10 * r(); x < w;) { const a = 16 + 26 * r(); (g.fillStyle = ['#a08e6d', '#94835f', '#ab9a7a', '#8a7a5e', '#9d8763'][Math.floor(r() * 5)]), g.beginPath(), g.roundRect(x + 1, (j * h) / rows + 1 + 2 * r(), a - 2, h / rows - 3, 5), g.fill(); x += a; }
}
const scrawl = (back, seed) => (g, w, h) => {
  ground(g, w, h, back); const r = dice(seed); (g.lineWidth = w * 0.07), (g.lineCap = 'round');
  for (const [col, y0, n] of [['#2b2a2a', 0.12, 5], ['#a92a2c', 0.45, 4]]) { g.strokeStyle = col; for (let k = 0; k < n; k++) g.beginPath(), g.moveTo(w * (0.15 + 0.6 * r()), h * (y0 + 0.3 * r())), g.quadraticCurveTo(w * r(), h * (y0 + 0.3 * r()), w * (0.2 + 0.6 * r()), h * (y0 + 0.35 * r())), g.stroke(); }
};

const ROWS = 9, EAVE = 9.66, IN = 7.55 / ROWS, UP = 3.7 / ROWS;
/** Courses of tiles as a saw: a slope of one colour shows none from the street. */
const courses = Array.from({ length: ROWS }, (_, k) => [[0.85 - IN * k, EAVE + 0.12 + UP * k], [0.85 - IN * (k + 1), EAVE + 0.05 + UP * (k + 1)]]).flat();

const ROUND = [['B', 7.3], ['W', 0], ['N', 0], ['E', 0], ['B', 0], ['B', 7.3]];
const STEPS = 8, DOWN = 0.65; // the avenue lies lower than the villa
const sunk = (list) => list.map(([f, a, z, y0, y1, ...more]) => [f, a, z, y0 === -0.8 ? -1.95 : y0 - DOWN, y1 - DOWN, ...more]);
const fence = (a, z) => [['G', a, z, -0.8, 0.85, -0.45, 0, STONE], ['G', a, z, 0.85, 0.95, -0.5, 0.05, COPING], ['G', a, z, 1.9, 1.95, -0.25, -0.2, IRON]];
const post = (u) => [['G', u, u + 0.65, -0.8, 3.05, -0.6, 0.08, 0xa89a7c], ['G', u - 0.1, u + 0.75, 3.05, 3.2, -0.7, 0.18, COPING], ['G', u, u + 0.65, 3.2, 3.35, -0.6, 0.08, COPING]];

const villa = {
  name: 'posidonos-h14 villa', at: AT, seed: 23996, levels: 2, gf: 6.4, fh: 2.3, back: 0, first: 9, style: 0, paint: OCHRE, slab: [0.15, TRIM], worn: 0.45,
  ring: [[0.2, -17.82, 1], [13, -10.9, 1], [6.64, 0.89, 1], [-6.26, -6.03, 2]],
  frames: {
    B: { wall: 0 }, E: { wall: 1 }, N: { wall: 2 }, W: { wall: 3 }, T: { wall: 2, from: [-0.8, 2.4], to: [14.64, 2.4] },
    // the garden wall follows the avenue, which the house does not
    G: { wall: 2, from: [-3.8, 4], to: [16.2, 10.1] },
  },
  // the game puts a parapet on every flat roof, which would hide the tiles: its own walls end lower, and the upper storey is drawn before them
  storeys: { 0: [[14.6, 'blind']], 1: [[13.4, 'blind']], 2: [[14.64, 'blind']], 3: [[13.45, 'blind']] },
  plain: [['B', 0, null, -0.8, 6.4, 0, LOW], ['E', 0, null, -0.8, 6.4, 0, LOW], ['N', 0, null, -0.8, 6.4, 0, LOW], ['W', 0, null, -0.8, 6.4, 0, LOW], ['T', 0, null, -1.95, 6.3, 0.02, LOW], ...['B', 'E', 'N', 'W'].map((f) => [f, 0, null, 6.4, EAVE + 0.1, 0.02, OCHRE])],
  boxes: [
    ['N', -0.8, 14.62, -1.95, 6.28, 0.02, 2.38, LOW], ['N', -1.05, 14.9, 6.25, 6.5, 0.02, 2.75, TRIM],
    ['N', -0.8, 14.64, 6.5, 7.35, 2.2, 2.42, OCHRE], ['N', -0.8, -0.58, 6.5, 7.34, 0.02, 2.2, OCHRE], ['N', 14.42, 14.64, 6.5, 7.34, 0.02, 2.2, OCHRE], ['N', -0.86, 14.7, 7.35, 7.44, 2.14, 2.48, TRIM],
    ['T', 4.5, 10.1, -1.95, 6.05, 0.02, 0.25, LOW], ['T', 4.4, 10.2, 6.05, 6.25, 0.02, 0.38, TRIM], ['T', 4.5, 4.8, 2.5, 6.05, 0.25, 0.33, TRIM], ['T', 9.8, 10.1, 2.5, 6.05, 0.25, 0.33, TRIM],
    ...Array.from({ length: STEPS }, (_, k) => ['T', 5.95, 8.7, -1.95, 2.55 - (2.55 * k) / STEPS, 0.25 + 0.3 * k, 0.55 + 0.3 * k, STEP]), ['T', 5.7, 5.95, -1.95, 2.75, 0.25, 1.3, STEP], ['T', 5.7, 5.95, -1.95, 1.6, 1.3, 2.4, STEP],
    ...sunk([...fence(0, 6.7), ...fence(11.05, 20.9), ...post(6.7), ...post(10.4), ['G', 20.3, 20.9, -0.8, 2.3, -0.6, 0.08, 0xa89a7c],
    ['G', 7.35, 10.4, 0.1, 0.7, -0.3, -0.24, IRON], ['G', 7.35, 10.4, 2.6, 2.68, -0.3, -0.22, IRON], ['G', 8.83, 8.92, 0.1, 2.68, -0.3, -0.2, IRON]]),
  ],
  sweeps: [{ path: ROUND, profile: [[0.85, EAVE], ...courses], col: TILE }, { path: ROUND, profile: [[0, EAVE], [0.85, EAVE]], col: SOFFIT }],
  rails: [['G', 0, 6.7, 0.95 - DOWN, 0.98, -0.22, 'bars', IRON], ['G', 11.05, 20.3, 0.95 - DOWN, 0.98, -0.22, 'bars', IRON], ['G', 7.35, 10.4, 0.7 - DOWN, 1.95, -0.27, 'bars', IRON]],
  cloths: [], glows: [],
  boards: [
    ['T', 1.7, 3.5, 3.3, 5.5, 0.05, 'brown'], ['T', 11.1, 12.9, 3.3, 5.5, 0.05, 'brown'], ['T', 5.1, 5.7, 3.2, 5.85, 0.29, 'slit'], ['T', 8.95, 9.55, 3.2, 5.85, 0.29, 'slit'], ['T', 6.2, 8.45, 2.56, 5.85, 0.29, 'blue'],
    ...[2.2, 7.4, 12].map((u) => ['N', u, u + 1.35, 7.5, 9.15, 0.06, 'brown']), ...[1.2, 6, 10.8].flatMap((u) => [['E', u, u + 1.35, 7.5, 9.15, 0.06, 'brown'], ['E', u, u + 1.35, 3.3, 5.4, 0.04, 'brown']]),
    ['G', 0, 6.65, -1.1, 0.84 - DOWN, 0.02, 'rubble'], ['G', 11.1, 15.7, -1.1, 0.84 - DOWN, 0.02, 'rubble'], ['G', 15.7, 20.28, -1.1, 0.84 - DOWN, 0.02, 'rubble'], ['G', 6.75, 7.3, 0.6 - DOWN, 2.6 - DOWN, 0.1, 'scrawl'],
  ],
  pictures: { brown: [130, 160, shutters('#c2b596', '#54483b', '#362e26', 2)], blue: [230, 330, shutters('#8f8161', '#8d9ca6', '#74838d', 2)], slit: [60, 260, slit], rubble: [520, 130, rubble], scrawl: [70, 250, scrawl('#a89a7c', 5)] },
  street: [
    ['clear', 'G', 10, 4, 12, 'tree'],
    ['orange', 'G', 5.5, 5.6, 0.75], ['orange', 'G', 12, 7.4, 1.05], ...[1.5, 4.4, 7.3, 10.2, 13.1, 16].map((u) => ['bollard', 'G', u, 8.2]),
    ['clear', 'G', 6, 2, 9, 'fence'], ['clear', 'G', 18, 2, 9, 'fence'],
    // one tree under ivy down to the ground
    ['plane', 'N', -1.9, 2.9, 1.3], ['thicket', 'N', -2.8, 3.1, 1.4], ['thicket', 'N', -1.1, 3.4, 1.4], ['fan', 'N', 0.9, 4.2, 0.5],
    ['orange', 'N', 10, 6.4, 1.1], ['bush', 'N', 8.3, 6.3, 1.3], ['bush', 'N', 11.5, 7.2, 1.4], ['orange', 'N', 13.2, 7.3, 1.2], ['bush', 'N', 14.7, 8.1, 1.3],
  ],
};

export const PORTRAITS = { '5_51': { 23996: villa } };
