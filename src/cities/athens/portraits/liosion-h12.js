// The ruined neoclassical house on Λιοσίων behind its scaffold. Measured on Mapillary 2163736987132956, 228438309510412, 1912632179082388 (August 2022) and 142382754978037 (April 2022).
// The side to the café garden (W) is hidden by plants in every photograph but for its first metres: the rest of it repeats the front beside it.
import { ground } from './draw.js';

const AT = [-842, -1446];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

/** Corrugated sheets with rust. tags: [x, y, width, height, fill, edge] as parts of the picture; strokes only, since no tag may be readable. */
const tin = (seed, base, tags) => (g, w, h) => {
  const r = dice(seed); ground(g, w, h, base);
  for (let x = 0; x < w; x += 7) (g.fillStyle = 'rgba(25,20,16,.28)'), g.fillRect(x, 0, 3, h);
  for (let k = 0; k < 16; k++) (g.fillStyle = ['rgba(92,64,48,.3)', 'rgba(40,32,28,.3)', 'rgba(190,180,160,.16)'][k % 3]), g.fillRect(w * r(), h * r(), 8 + w * 0.2 * r(), 10 + h * 0.3 * r());
  (g.lineJoin = 'round'), (g.lineCap = 'round');
  for (const [x, y, a, b, fill, edge] of tags) {
    const m = w * a, X = w * x, Y = h * y, H = h * b;
    const blob = () => { g.beginPath(), g.moveTo(X, Y + H * 0.12), g.lineTo(X + m * 0.55, Y), g.lineTo(X + m, Y + H * 0.3), g.lineTo(X + m * 0.8, Y + H * 0.52), g.lineTo(X + m, Y + H * 0.94), g.lineTo(X + m * 0.45, Y + H), g.lineTo(X + m * 0.05, Y + H * 0.8), g.closePath(); };
    blob(), (g.strokeStyle = edge), (g.lineWidth = w * 0.1), g.stroke(), (g.fillStyle = fill), g.fill();
    (g.lineWidth = w * 0.045), g.beginPath(), g.moveTo(X + m * 0.3, Y + H * 0.36), g.lineTo(X + m * 0.62, Y + H * 0.3), g.moveTo(X + m * 0.32, Y + H * 0.72), g.lineTo(X + m * 0.6, Y + H * 0.62), g.stroke();
  }
  (g.fillStyle = '#17120f'), g.fillRect(0, 0, w, h * 0.09), g.fillRect(0, 0, 3, h), g.fillRect(w - 3, 0, 3, h);
};
/** Old shutters, the upper light open and black. */
function shutter(g, w, h) {
  ground(g, w, h, '#15110f'); (g.fillStyle = '#5a5a4e'), g.fillRect(4, h * 0.3, w - 8, h * 0.7);
  (g.fillStyle = '#2e2e28'); for (let y = h * 0.33; y < h * 0.97; y += 6) for (const x of [0.1, 0.56]) g.fillRect(w * x, y, w * 0.34, 3);
  (g.fillStyle = '#0e0c0b'), g.fillRect(w * 0.485, h * 0.3, w * 0.03, h * 0.7), g.fillRect(w * 0.58, h * 0.42, w * 0.2, h * 0.16);
}

const OCHRE = 0x8f7a5f, CREAM = 0x9c8f78, SOOT = 0x4a4037, PIPE = 0x242221, PLANK = 0x332d28, SHED = 0x2b2724;
const EAVES = 12;
const window_ = (f, a, z) => [
  [f, a - 0.16, a, 6.5, 9.3, 0, 0.08, CREAM], [f, z, z + 0.16, 6.5, 9.3, 0, 0.08, CREAM],
  [f, a - 0.35, z + 0.35, 9.45, 9.62, 0, 0.28, CREAM], [f, a - 0.05, z + 0.05, 9.62, 9.76, 0, 0.18, CREAM], [f, a + 0.25, z - 0.25, 9.76, 9.9, 0, 0.16, CREAM],
];
/** Pipes and planks before a front. */
const scaffold = (f, long, posts) => [
  ...posts.map((u) => [f, u, u + 0.06, 3.7, 12.9, 1.05, 1.11, PIPE]),
  ...[4.9, 7, 9.5, 12.75].map((y) => [f, 0, long, y, y + 0.05, 1.12, 1.17, PIPE]),
  ...[5.95, 8.45, 10.7].map((y) => [f, 0.05, long - 0.05, y, y + 0.09, 0.4, 1.04, PLANK]),
];

const ruin = {
  name: 'liosion-h12 ruin', at: AT, seed: 18908, levels: 2, gf: 6.1, fh: 5.9, back: 0, first: 9, paint: OCHRE, slab: [0.2, SOOT], worn: 0.93,
  ring: [[-5.2, 6.9, 0], [-11.5, 6.5, 1], [-9.5, -4.5, 1], [-3.4, -4.9, 1], [1.1, 1.8, 0]],
  frames: { W: { wall: 1 }, S: { wall: 2 }, L: { wall: 3 } },
  storeys: { 1: [[11.22, 'blind']], 2: [[6.15, 'blind']], 3: [[8.05, 'blind']] },
  plain: ['W', 'S', 'L'].map((f) => [f, 0, null, -0.8, 6.1, 0, OCHRE, 0.93]),
  boxes: [
    ...[[0, 0.55], [1.95, 2.45], [3.75, 4.25], [5.6, 6.15]].map(([a, z]) => ['S', a, z, -0.8, 3.9, 0, 0.12, CREAM]),
    ...[[0.35, 0.95], [2.2, 2.9], [6.9, 8.05]].map(([a, z]) => ['L', a, z, -0.8, 3.9, 0, 0.12, CREAM]),
    ...[0, 2.1, 4.2, 6.3, 8.4, 10.6].map((u) => ['W', u, u + 0.55, -0.8, 3.9, 0, 0.12, CREAM]),
    ...[['S', 6.15], ['L', 8.05], ['W', 11.22]].flatMap(([f, z]) => [[f, 0, z, 5.6, 5.85, 0, 0.22, CREAM], [f, 0, z, 10.95, 11.3, 0, 0.25, SOOT], [f, 0, z, 11.3, EAVES, 0, 0.45, SOOT]]),
    ...window_('L', 1.2, 2.3), ...window_('L', 3.7, 4.7), ...window_('L', 6.1, 7.1), ...window_('S', 0.7, 1.7), ...window_('S', 2.6, 3.6), ...window_('S', 4.5, 5.5), ...window_('W', 1.6, 2.7), ...window_('W', 5, 6.1), ...window_('W', 8.4, 9.5),
    ['L', 2.8, 5.7, 6.12, 6.32, 0, 0.95, CREAM], ['L', 3, 3.2, 5.86, 6.12, 0, 0.6, CREAM], ['L', 5.3, 5.5, 5.86, 6.12, 0, 0.6, CREAM],
    ...scaffold('L', 8.05, [0.4, 2.1, 6.05, 7.9]), ...scaffold('S', 6.15, [0.2, 3.3, 5.9]), ...scaffold('W', 11.22, [0.3, 3.8, 7.4, 10.9]),
    ['L', -0.2, 8.6, 3.5, 3.62, 0.13, 2.2, SHED], ['L', -0.2, 8.6, 3.3, 3.85, 2.2, 2.28, PLANK],
    ...[0.8, 3.4, 5.9, 8.35].map((u) => ['L', u, u + 0.13, -0.4, 3.5, 2.03, 2.16, PIPE]),
    ['S', 0, 6.15, 3.72, 3.84, 0.13, 1.3, SHED], ['S', 0, 6.15, 3.6, 4.2, 1.3, 1.38, PLANK], ...[0.2, 3.3, 5.9].map((u) => ['S', u, u + 0.06, -0.4, 3.72, 1.15, 1.21, PIPE]),
    ['W', 0, 11.22, 3.72, 3.84, 0.13, 1.3, SHED], ...[0.3, 3.8, 7.4, 10.9].map((u) => ['W', u, u + 0.06, -0.4, 3.72, 1.15, 1.21, PIPE]),
  ],
  rails: [['L', 2.85, 5.65, 6.32, 0.95, 0.9, 'bars', 0x2a2624]],
  boards: [
    ['S', 0.55, 1.95, 0.1, 3.6, 0.05, 'black'], ['S', 2.45, 3.75, 0.1, 3.6, 0.05, 'round'], ['S', 4.25, 5.6, 0.1, 3.6, 0.05, 'black'],
    ['L', 0.95, 2.2, 0, 3.4, 0.05, 'round'], ['L', 2.9, 4.4, 0, 3.4, 0.05, 'rust'], ['L', 4.4, 6.9, 0, 3.4, 0.05, 'green'],
    ...[0.55, 2.65, 4.75, 6.85, 8.95].map((u, k) => ['W', u, u + (k === 4 ? 1.65 : 1.55), 0.1, 3.6, 0.05, k % 2 ? 'rust' : 'plainTin']),
    ...[['L', 1.2, 2.3], ['L', 3.7, 4.7], ['L', 6.1, 7.1], ['S', 0.7, 1.7], ['S', 2.6, 3.6], ['S', 4.5, 5.5], ['W', 1.6, 2.7], ['W', 5, 6.1], ['W', 8.4, 9.5]].map(([f, a, z]) => [f, a, z, 6.5, 9.3, 0.05, 'shutter']),
  ],
  pictures: {
    black: [150, 370, tin(5, '#8d8a80', [[0.12, 0.3, 0.76, 0.34, '#1b1a1b', '#c9c7c0']])], round: [150, 370, tin(9, '#837f76', [[0.15, 0.32, 0.7, 0.32, '#c4c2ba', '#1b1a1b']])],
    rust: [160, 360, tin(31, '#746a5e', [[0.2, 0.2, 0.5, 0.14, '#96453f', '#6d5a4e']])], green: [270, 360, tin(14, '#6e6458', [[0.1, 0.32, 0.5, 0.3, '#6d8c70', '#263a2c'], [0.62, 0.38, 0.3, 0.26, '#8d6f69', '#4b3936']])],
    plainTin: [160, 360, tin(44, '#8b7c6b', [])], shutter: [90, 230, shutter],
  },
  street: [
    ['clear', 'S', -2.7, 2.6, 1.5, 'tree'], ['clear', 'L', 0.5, 3.9, 1.5, 'tree'], ['clear', 'L', 9, 3.7, 1.5, 'tree'],
    ['mulberry', 'S', -0.3, 1.9], ['mulberry', 'S', 2.3, 3.4], ['mulberry', 'S', 6, 2.1],
    ['bollard', 'L', 2, 3.4], ['bollard', 'L', 4.4, 3.4], ['bollard', 'L', 6.8, 3.4],
  ],
};

export const PORTRAITS = { '14_21': { 18908: ruin } };
