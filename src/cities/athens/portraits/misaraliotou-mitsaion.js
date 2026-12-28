// Μισαραλιώτου with Μητσαίων, south of the Acropolis. Measured on Mapillary 1354644912340780, 1403136854931562, 828046370033645, 642112972203739 and 817640267668228 (November 2025), and on 510276180747304 (February 2022) for the upper storeys that later photos do not show.
// All these photos lie about 4 m north-west of the map; the houses fit its walls once that is taken off.
import { BIG, CAFE, DOOR, OFFICE, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [-661, 927];
const SLUG = 'misaraliotou-mitsaion';
const up = (gf, fh, n) => Array.from({ length: n }, (_, k) => gf + fh * k);

const glazing = (wide, bars, name) => (g, w, h) => {
  ground(g, w, h, '#17181a'); const m = w / wide, f = g.createLinearGradient(0, 0, w, h);
  f.addColorStop(0, '#3f2c1b'), f.addColorStop(0.55, '#2a211a'), f.addColorStop(1, '#161616'), (g.fillStyle = f), g.fillRect(8, 8, w - 16, h - 16);
  (g.fillStyle = '#e0a45a'), g.fillRect(w * 0.1, h * 0.62, w * 0.24, h * 0.035), g.fillRect(w * 0.1, h * 0.72, w * 0.24, h * 0.03);
  (g.fillStyle = '#fff0cf'); for (const x of [0.2, 0.34, 0.7]) g.beginPath(), g.arc(w * x, h * 0.08, 4, 0, 7), g.fill();
  (g.fillStyle = '#101113'); for (let k = 0; k <= bars; k++) g.fillRect((w * k) / bars - 5, 0, 10, h); g.fillRect(0, h * 0.4, w, 9), g.fillRect(0, h - 10, w, 10);
  if (name) (g.fillStyle = f), g.fillRect(m * 0.9, h * 0.1, w - m * 1.8, h * 0.28), (g.strokeStyle = '#ddd8cd'), (g.lineWidth = 3), g.beginPath(), g.ellipse(w / 2, h * 0.155, 17, 8, -0.3, 0, 7), g.stroke(), says(g, 'CULTIVOS', w / 2, h * 0.255, m * 2, 'plain', m * 0.32, '#e6e2d8'), says(g, 'COFFEE', w / 2, h * 0.34, m, 'plain', m * 0.14, '#e6e2d8');
};
const slats = (col, dark) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += 8) g.fillRect(0, y, w, 2); };
const scrawl = (g, w, h) => { // stencil and torn bills on the cabinet, nothing to read
  ground(g, w, h, '#a9a69c'); (g.fillStyle = '#2f3032'), g.beginPath(), g.ellipse(w * 0.55, h * 0.55, w * 0.2, h * 0.32, 0, 0, 7), g.fill();
  (g.fillStyle = '#dcd9d0'); for (const [x, y] of [[0.05, 0.2], [0.1, 0.5], [0.78, 0.15], [0.8, 0.6]]) g.fillRect(w * x, h * y, w * 0.14, h * 0.2);
  (g.strokeStyle = '#7d3a3a'), (g.lineWidth = 3), g.beginPath(), g.moveTo(w * 0.1, h * 0.8), g.bezierCurveTo(w * 0.4, h * 0.3, w * 0.5, h, w * 0.9, h * 0.4), g.stroke();
};

const CREAM = 0xe3dbc6, PALE = 0xe9e4d6, IRON = 0x34312e;
const [c1, c2, c3] = up(3.8, 3.2, 3);
const cream = {
  name: `${SLUG} cream`, at: AT, seed: 28558, levels: 3, gf: 3.8, fh: 3.2, back: 0, first: 1, sun: true, paint: CREAM, slab: [0.24, PALE],
  ring: [[15.1, 4.2, 1], [8.6, -1.1, 1], [9.8, -11.4, 0], [26.3, -10.7, 2], [24.3, -6.5, 2], [20.8, -4, 2], [18, -3.6, 2], [20.5, -1.3, 0]],
  flats: { rail: 'wall', iron: CREAM, cloth: 0xc9bfa9, stripes: false },
  frames: { C: { wall: 0 }, E: { wall: 1 } },
  storeys: { 0: [[8.34, 'blind']], 1: [[0.8, 'blind'], [5.3, 'flats'], [10.34, 'blind']] },
  plain: [['C', 0, null, -0.8, 3.8, 0, 0xdbd2bc, 0.15], ['E', 0, null, -0.8, 3.8, 0, 0xdfd6c0, 0.15]],
  panes: [
    ['E', 2.2, 4.3, 1.3, 3.2, 0.04, BIG, OFFICE], ['E', 5, 6.1, 0, 2.6, 0.04, DOOR],
    ['E', 7.2, 8.5, c1 + 0.6, c1 + 2.8, 0.04, WINDOW, 0, 1, 1], ['E', 6, 7.4, c2 + 0.03, c2 + 2.8, 0.04, WINDOW, 0, 1, 2], ['E', 8.2, 9.8, c2 + 0.03, c2 + 2.8, 0.04, WINDOW, 0, 1, 2],
    ['C', 0.6, 1.8, c1 + 0.6, c1 + 2.8, 0.04, WINDOW, 0, 1, 1], ['C', 4.4, 6.4, c1 + 0.6, c1 + 2.8, 0.04, WINDOW, 0, 1, 1],
    ['C', 0.7, 2.6, c2 + 0.03, c2 + 2.8, 0.04, WINDOW, 0, 1, 2], ['C', 5, 7, c2 + 0.6, c2 + 2.8, 0.04, WINDOW, 0, 1, 2],
  ],
  boxes: [
    ['E', 4.6, 6.5, 2.8, 2.98, 0, 0.9, PALE], ['E', 7.2, 8.7, 1.22, 1.32, 0, 0.12, PALE], ['E', 2.1, 4.4, 1.2, 1.3, 0, 0.12, PALE],
    ['E', 5.3, 10.6, c1 - 0.22, c1, 0, 0.5, PALE], ['C', -0.25, 8.3, c1 - 0.21, c1 - 0.01, 0, 0.5, PALE],
    ['E', 5.3, 11, c2 - 0.24, c2 + 0.75, 1.1, 1.22, CREAM], ['E', 5.3, 11, c2 - 0.24, c2, 0, 1.12, PALE], ['C', -0.65, 4, c2 - 0.24, c2 + 0.75, 1.1, 1.22, CREAM], ['C', -0.65, 4, c2 - 0.23, c2 - 0.01, 0, 1.12, PALE], ['C', 3.9, 4, c2, c2 + 0.75, 0, 1.12, CREAM],
    ['E', 0, 11, c3 - 0.2, c3 + 0.1, 0, 1.3, PALE], ['C', -0.65, 8.34, c3 - 0.19, c3 + 0.09, 0, 1.3, PALE],
    ['E', 6.4, 7.1, c1 + 1.5, c1 + 2, 0, 0.35, 0xd6d6d0], ['E', 7.5, 8, c2 + 1.7, c2 + 2.2, 0, 0.35, 0xd6d6d0],
    ['C', 0.05, 1.35, 0, 1.75, 1.2, 1.7, 0x9d9a90],
    ['E', 5.6, 10.2, c3 + 2.4, c3 + 2.5, -3, 0.6, 0xc9c5ba], ...[5.8, 7.9, 10].flatMap((u) => [['E', u, u + 0.08, c3 + 0.1, c3 + 2.4, 0.3, 0.38, 0xb9b6ac], ['E', u, u + 0.08, c3, c3 + 2.4, -2.9, -2.82, 0xb9b6ac]]),
  ],
  rails: [['E', 5.3, 10.5, c1, 0.4, 0.46, 'bars', IRON], ['E', 5.3, 10.9, c2 + 0.75, 0.3, 1.16, 'bars', IRON], ['C', -0.6, 4, c2 + 0.75, 0.3, 1.16, 'bars', IRON]],
  cloths: [['E', 5.6, 10.3, c3 - 0.25, 1.4, 1.2, 0xb9aa98], ['C', 0.1, 3.8, c3 - 0.25, 1.4, 1.2, 0xb9aa98]],
  boards: [
    ['E', 7.3, 8.6, 1.35, 3.3, 0.05, 'dark'], ['E', 0.9, 1.9, 1.6, 3.1, 0.06, 'panel'], ['C', 0.05, 1.35, 0.05, 1.7, 1.73, 'scrawl'],
    ...[1.7, 4, 6.3].map((u) => ['C', u, u + 1.1, 1.4, 3.1, 0.05, 'dark']),
  ],
  pictures: { dark: [110, 170, slats('#38332e', '#25211e')], panel: [90, 130, (g, w, h) => { ground(g, w, h, '#3f526b'); (g.fillStyle = '#8fa3b8'); for (let k = 0; k < 7; k++) g.fillRect(w * 0.2, h * (0.18 + 0.1 * k), w * (0.4 + 0.2 * (k % 2)), 3); }], scrawl: [140, 170, scrawl] },
  street: [
    ['clear', 'E', 4.4, 1.9, 1.6, 'tree'], ['mulberry', 'E', 3.4, 2.1, 0.7],
    ['orange', 'C', 2, 1.9, 1.75], ['orange', 'C', 6.4, 1.9, 1.9], ['scooter', 'E', 8.2, 1.7],
  ],
};

const TAN = 0xbfb39c, ORANGE = 0xbf6f4c, BLUE = 0x4f5a72;
const floors = up(4, 3.1, 5);
/** Front, where its balconies begin and end, and where their glass sits. */
const band = (F, a, z, glass) => floors.flatMap((y, k) => [
  [F, a, z, y - 0.24, y, 0, 1.2, TAN], [F, a, z, y, y + 0.95, 1.2, 1.32, TAN],
  ...glass.map(([p, q]) => [F, p, q, y + 0.18, y + 0.95, 1.32, 1.35, k < 3 ? ORANGE : BLUE]),
]);
const doors = (F, list) => floors.flatMap((y, k) => list.map((u) => [F, u, u + 1.7, y + 0.03, y + 2.4, 0.04, WINDOW, 0, 1, k + 1]));
const cafe = {
  name: `${SLUG} cafe`, at: AT, seed: 18339, levels: 6, gf: 4, fh: 3.1, back: 1, first: 1, sun: true, paint: 0xcbc3b1, slab: [0.24, TAN],
  ring: [[0.6, 15.9, 1], [7.9, 14.7, 1], [25.5, 32.6, 1], [21.5, 34.7, 1], [23, 37.9, 1], [11.8, 45.7, 0], [9.2, 40.2, 0], [6.3, 34.2, 2], [8.7, 33, 2], [5.1, 26.6, 0]],
  frames: { N: { wall: 0 }, M: { wall: 1 }, X: { wall: 2 }, Y: { wall: 3 }, V: { wall: 4 } },
  storeys: { 0: [[7.4, 'blind']], 1: [[25.1, 'blind']] },
  plain: [['N', 0, null, -0.8, 4, 0, 0xa3a29d], ['M', 0, null, -0.8, 4, 0, 0x8d8b86], ['X', 0, null, -0.8, 4, 0, TAN], ['Y', 0, null, -0.8, 4, 0, TAN], ['V', 0, null, -0.8, 4, 0, TAN]],
  panes: [
    ['M', 1, 4.2, 0.1, 3, 0.05, BIG, SMALL], ['M', 5, 6.4, 0, 2.7, 0.05, DOOR], ['M', 7.2, 12.6, 0.1, 3, 0.05, BIG, OFFICE, 2], ['M', 13.4, 18.8, 0.1, 3, 0.05, BIG, CAFE, 2],
    ...doors('N', [0.7, 3.2]), ...doors('M', [1.5, 5, 9, 12.5, 16.5, 21]),
  ],
  boxes: [
    ...band('N', -0.65, 5.8, [[0.2, 1.8], [2.3, 5.4]]), ...band('M', 0, 25.75, [[1, 4], [5, 8], [9, 12], [13, 16], [17, 20], [21.5, 24.5]]),
    ...floors.map((y) => ['N', 5.7, 5.8, y, y + 0.95, 0, 1.2, TAN]),
    ['M', 19, 25.3, 3.25, 3.7, 0, 0.14, 0x1c1d1f], ['N', 0.05, 6.3, 3.35, 3.7, 0, 0.1, 0x1c1d1f],
    ['N', 0.3, 4.6, 0.45, 0.55, 0.05, 0.5, 0xb98a55], ['N', 0.3, 4.6, 0, 0.45, 0.05, 0.3, 0x1d1c1b],
    ...[0.1, 1, 2, 3].map((k) => ['N', 6.3, 7, 5.4 + 3.1 * k, 5.95 + 3.1 * k, 0, 0.35, 0xd6d6d0]).slice(0, 2),
    ['N', 4.78, 4.92, 2.6, 2.95, 0, 0.12, 0xe9e6dc], ['N', 0.06, 0.2, 2.6, 2.95, 0, 0.12, 0xe9e6dc],
  ],
  cloths: [['M', 18.6, 25.2, 3.95, 1.3, 0.4, 0xc4c4c0], ['M', 8.8, 16.6, 13.1, 1.7, 1.2, 0xb5703f], ['M', 16.9, 23, 9.95, 1.5, 0.5, 0xd8d3c6]],
  boards: [['N', 0.35, 4.6, 0.55, 3.35, 0.07, 'logo', 0.35], ['N', 5.05, 6.25, 0, 3.35, 0.07, 'door', 0.3], ['M', 19.4, 22, 0.1, 3.25, 0.07, 'side', 0.35], ['M', 22.4, 25, 0.1, 3.25, 0.07, 'side', 0.35]],
  pictures: { logo: [468, 308, glazing(4.25, 4, true)], door: [120, 300, glazing(1.2, 1, false)], side: [260, 300, glazing(2.6, 3, false)] },
  street: [['clear', 'N', 10.1, 1.2, 1.5, 'tree'], ['bush', 'N', 4.85, 0.75, 0.6], ['planter', 'N', 6.6, 0.7], ['mulberry', 'M', 4, 2.2, 0.9], ['orange', 'M', 11, 2.2, 1.2]],
  glows: [['N', 2.5, 1.3, 3, 2.8, 1.9, 1.2], ['M', 22, 1.3, 3, 2.8, 1.9, 1.2]],
};

const GREY = 0x9a9893, WHITE = 0xd3d0c8, RED = 0x7d3136;
const four = up(3.9, 3.05, 4);
const white = {
  name: `${SLUG} white`, at: AT, seed: 18338, levels: 6, gf: 3.9, fh: 3.05, back: 1, first: 1, sun: true, paint: WHITE, slab: [0.2, 0xb9b6ae],
  ring: [[0.6, 15.9, 0], [5.1, 26.6, 2], [-17.9, 28.4, 2], [-19, 17.4, 1]],
  flats: { rail: 'bars', iron: 0xb4b2ab, cloth: 0xcfcabd, stripes: false },
  frames: { W: { wall: 3 }, S: { wall: 2 } },
  storeys: { 3: [[0.2, 'blind'], [6.5, 'flats'], [14.7, 'blind'], [19.66, 'flats']] },
  plain: [['W', 0, null, -0.8, 3.9, 0, GREY, 0.2], ['S', 0, null, -0.8, 3.9, 0, GREY, 0.3]],
  panes: [
    ['W', 6.8, 8.4, 0, 3, 0.05, DOOR], ['W', 9.6, 11.1, 1.3, 3.3, 0.04, WINDOW, 0, 1, 0], ['W', 13.1, 14.6, 1.3, 3.3, 0.04, WINDOW, 0, 1, 0],
    ...four.flatMap((y, k) => [8.2, 10.4, 12.6].map((u) => ['W', u - 0.25, u + 1.65, y + 0.75, y + 2.85, 0.04, WINDOW, 0, 1, k + 1])),
  ],
  boxes: [
    ...four.flatMap((y) => [8.2, 10.4, 12.6].map((u) => ['W', u, u + 1.4, y + 0.1, y + 0.8, 0, 0.05, RED])),
    ...[7.6, 9.95, 12.15, 14.45].map((u) => ['W', u, u + 0.22, 3.9, 16.1, 0, 0.15, 0xdcd9d1]),
    ['W', 0, 19.66, 3.62, 3.88, 0, 0.25, 0x8b8984], ['W', 6.4, 6.75, -0.8, 3.6, 0, 0.3, 0xb3b1ab], ['W', 8.45, 8.8, -0.8, 3.6, 0, 0.3, 0xb3b1ab], ['W', 6.4, 8.8, 3.1, 3.6, 0, 0.32, 0xb3b1ab],
    ['W', 0.1, 6.3, 1, 1.2, 0, 0.12, 0x85837e], ['W', 9, 19.6, 1, 1.2, 0, 0.12, 0x85837e],
  ],
  rails: [['W', 9.5, 11.2, 1.3, 0.8, 0.15, 'bars', IRON], ['W', 13, 14.7, 1.3, 0.8, 0.15, 'bars', IRON]],
  boards: [...[0.4, 4.2, 16.4].map((u) => ['W', u, u + 1.7, 1.3, 3.4, 0.05, 'shutter']), ['W', 1, 3.4, 0.1, 0.9, 0.05, 'louvre']],
  pictures: { shutter: [130, 170, slats('#c9c4b6', '#a29d90')], louvre: [180, 60, slats('#777b78', '#4d504e')] },
  // The oranges far out from this wall stood where the photographs are driven through.
  street: [['clear', 'W', 2.8, 0.9, 1.5, 'tree'], ['clear', 'W', 2.8, 10.3, 1.5, 'tree'], ['clear', 'W', 10.3, 9.2, 1.5, 'tree']],
};

const CLAY = 0xb39c80, BAR = 0xd2ccbf;
const pergola = {
  name: `${SLUG} pergola`, at: AT, seed: 7203, levels: 5, gf: 3.7, fh: 3, back: 0, first: 1, sun: true, paint: CLAY, slab: [0.24, 0xc4b59f],
  ring: [[-22.9, -12.5, 1], [-15.8, -6.6, 1], [-17.7, 4.6, 0], [-25.9, -4.9, 0]],
  flats: { rail: 'bars', iron: BAR, cloth: 0x8d8a86, stripes: false },
  frames: { Q: { wall: 0 }, P: { wall: 1 } },
  storeys: { 0: [[3.4, 'blind'], [8.8, 'flats'], [9.2, 'blind']], 1: [[1.1, 'blind'], [10.3, 'flats'], [11.39, 'blind']] },
  plain: [['Q', 0, null, -0.8, 3.7, 0, 0x8f8a80], ['P', 0, null, -0.8, 3.7, 0, 0x9b9588]],
  panes: [['Q', 1.6, 8.8, 0.1, 3, 0.05, BIG, OFFICE, 3], ['P', 1, 6.6, 0.1, 2.9, 0.05, BIG, CAFE, 2], ...up(3.7, 3, 4).map((y, k) => ['Q', 1.3, 2.6, y + 0.95, y + 2.4, 0.04, WINDOW, 0, 1, k + 1])],
  boxes: [
    ['Q', 0.02, 1.2, -0.8, 3.6, 0, 0.15, 0xb7b5ad], ['P', 10.4, 11.37, -0.8, 3.6, 0, 0.15, 0xb7b5ad],
    ['Q', -0.4, 9.2, 15.5, 15.75, 0, 0.9, 0xc4b59f], ['P', 0, 11.8, 15.49, 15.74, 0, 0.9, 0xc4b59f],
    ['P', 0.4, 11, 18, 18.12, -3.4, 0.5, 0x54483d], ...[0.6, 4, 7.4, 10.7].flatMap((u) => [['P', u, u + 0.12, 15.7, 18, -0.1, 0.02, 0x4b4038], ['P', u, u + 0.12, 15.7, 18, -3.2, -3.08, 0x4b4038]]),
  ],
  rails: [['Q', 1.3, 9, 0, 1.2, 1.3, 'bars', BAR]],
  cloths: [['P', 1.3, 10.1, 15.45, 1.6, 1.2, 0x1565c8], ['P', 1.3, 7.4, 6.45, 1.6, 1.3, 0xd9d6cc], ['P', 7.6, 10.1, 9.45, 1.4, 0.5, 0x3b64a4], ['Q', 3.6, 8.6, 15.45, 1.6, 1.1, 0x1565c8], ['P', 0.6, 6.8, 3.4, 2, 0.6, 0x26263a]],
  boards: [['P', 7.4, 10.2, 0, 2.9, 0.06, 'roller']],
  pictures: { roller: [220, 220, slats('#6d776f', '#4c544e')] },
  street: [
    ['orange', 'Q', 2.4, 2.8, 1.25], ['orange', 'Q', 7, 2.8, 1.25], ['orange', 'P', 9.2, 3, 1.2], ['orange', 'P', 2.2, 3, 1.2],
    ['thicket', 'P', 2.8, 6, 0.42], ['thicket', 'P', 5, 6.1, 0.5], ['thicket', 'P', 7.2, 6, 0.42],
  ],
};

const CHALK = 0xe0ded8;
const tall = {
  name: `${SLUG} tall`, at: AT, seed: 31704, levels: 7, gf: 5.3, fh: 3.05, back: 1, first: 1, sun: true, paint: CHALK, slab: [0.24, 0xe9e7e1],
  ring: [[9.8, -11.4, 1], [10.8, -21.2, 1], [37.9, -18.2, 0], [37.5, -10, 0]],
  flats: { rail: 'bars', iron: 0xf0eeea, cloth: 0xc9773f, stripes: false },
  frames: { L: { wall: 0 }, R: { wall: 1 } },
  storeys: { 0: [[7.8, 'flats'], [9.8, 'blind']] },
  plain: [['L', 0, null, -0.8, 5.3, 0, 0xd8d6cf, 0.25], ['R', 0, null, -0.8, 5.3, 0, 0xd8d6cf, 0.2]],
  panes: [
    ['L', 0.5, 4.6, 0.3, 2.3, 0.05, BIG, OFFICE, 2], ['L', 5.6, 8.9, 0.8, 2.3, 0.05, BIG, SMALL],
    ...[1, 6.2].map((u) => ['R', u, u + 4.4, 0.2, 2.5, 0.05, BIG, OFFICE, 2]), ['R', 12, 13.6, 0, 2.5, 0.05, DOOR], ['R', 15, 25, 0.2, 2.5, 0.05, BIG, SMALL, 4],
  ],
  boxes: [['L', 4.75, 5.55, 3.5, 4.05, 0, 0.35, 0xd6d6d0]],
  rails: [['L', 5.6, 8.9, 0.8, 1.5, 0.14, 'bars', 0x26262a], ['L', 2.6, 4.6, 2.75, 0.95, 0.35, 'bars', 0xf0eeea], ['L', 5.9, 7.9, 2.75, 0.95, 0.35, 'bars', 0xf0eeea]],
  boards: [['L', 2.9, 4.3, 2.7, 5, 0.05, 'brown'], ['L', 6.2, 7.6, 2.7, 5, 0.05, 'brown']],
  pictures: { brown: [120, 200, slats('#7a4a3a', '#5a352a')] },
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '15_30': { 28558: cream, 18339: cafe, 18338: white, 7203: pergola, 31704: tall } };
