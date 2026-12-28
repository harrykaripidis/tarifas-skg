// Βασιλίσσης Σοφίας with Διονυσίου Αιγινήτου. Measured on Mapillary 170069795579081, 179487067897439, 182611370776072 (May 2022), 326970912706824, 338768298121878, 2399750400159339, 1331626900596432 and 166250009085848 (November 2021).
// The map draws the marble house and its lower louvred block as one: the ring is cut at the corner and the block stands there as boxes, since a portrait has one height only.
import { BIG, CAFE, DOOR, OFFICE, SHOP, WINDOW, ground, says } from './draw.js';

const AT = [1633, -417];
const strokes = (g, x, y, w, h, col) => { g.fillStyle = col; for (let k = 0; k < 7; k++) g.fillRect(x + (w * k) / 7, y - h / 2, (w / 7) * (k % 3 ? 0.7 : 0.4), h); };
const slats = (step) => (g, w, h) => { ground(g, w, h, '#0d0a09'); for (let y = 0; y < h; y += step) (g.fillStyle = '#251c19'), g.fillRect(0, y, w, step * 0.5), (g.fillStyle = '#40332d'), g.fillRect(0, y, w, 1); };
function metro(g, w, h) {
  ground(g, w, h, '#1c4a3e'); const r = w * 0.44;
  (g.fillStyle = '#dfe9e2'), g.beginPath(), g.arc(w / 2, r + 5, r, 0, 7), g.fill(), (g.fillStyle = '#17805a'), g.beginPath(), g.arc(w / 2, r + 5, r * 0.86, 0, 7), g.fill();
  says(g, 'M', w / 2, r + 8, r * 1.3, 'plain', r * 1.1, '#f2f6f3', 800);
  (g.fillStyle = '#e6e9e4'), g.fillRect(4, h * 0.38, w - 8, h * 0.14), says(g, 'Μέγαρο Μουσικής', w / 2, h * 0.425, w * 0.86, 'plain', 17, '#1d2a26'), says(g, 'Megaro Moussikis', w / 2, h * 0.48, w * 0.8, 'plain', 14, '#1d2a26');
  (g.fillStyle = '#9cc7ae'), g.fillRect(8, h * 0.56, w - 16, h * 0.33), (g.strokeStyle = '#5f9a80'), (g.lineWidth = 2); for (let k = 0; k < 6; k++) g.beginPath(), g.moveTo(8, h * (0.58 + 0.05 * k)), g.lineTo(w - 8, h * (0.62 + 0.045 * ((k * 3) % 6))), g.stroke();
}
function garage(g, w, h) {
  ground(g, w, h, '#8f8b83'); const m = h / 3.8;
  (g.fillStyle = '#2a2928'), g.fillRect(w * 0.05, 0, w * 0.9, h), (g.fillStyle = '#0f1011'), g.fillRect(w * 0.25, h * 0.26, w * 0.3, h * 0.74), (g.fillStyle = '#4b4946'), g.fillRect(w * 0.05, h * 0.2, w * 0.2, h * 0.8);
  (g.fillStyle = '#77736c'), g.fillRect(w * 0.59, 0, w * 0.06, h); for (let k = 0; k < 9; k++) (g.fillStyle = k % 2 ? '#5d5a55' : '#3c3a37'), g.fillRect(w * 0.66, h - (k + 1) * m * 0.17, w * 0.29, m * 0.17);
  for (let k = 0; k < 9; k++) (g.fillStyle = k % 2 ? '#e8e4dc' : '#b8322b'), g.fillRect(w * (0.1 + 0.05 * k), h - m, w * 0.05, m * 0.1);
}
function neon(g, w, h) { ground(g, w, h, '#101412'), says(g, '24 HOURS', w / 2, h / 2, w * 0.9, 'plain', h * 0.6, '#45f08a'); }
function fascia(g, w, h) { ground(g, w, h, '#14201c'); for (let k = 0; k < 5; k++) strokes(g, w * (0.04 + 0.2 * k), h * 0.5, w * 0.11, h * 0.16, '#a9b3a8'); }
function smoke(g, w, h) { ground(g, w, h, '#3d3d39'), (g.fillStyle = '#17684c'), g.fillRect(0, 0, w, h * 0.22), g.fillRect(0, h * 0.86, w, h * 0.14), (g.fillStyle = '#d5dcd2'), g.fillRect(0, h * 0.1, w, 3), (g.fillStyle = '#24241f'); for (const x of [0, 0.5, 0.99]) g.fillRect(w * x, 0, 5, h); }

const MARBLE = 0xc6bfae, GREY = 0xa6a297, TEAL = 0x1f5147, DARK = 0x2b2220, SAND = 0xa9875f, up = [0, 1, 2, 3, 4].map((k) => 5.2 + 3.35 * k);
const pairs = [0, 1, 2, 3, 4, 5].flatMap((k) => [0.9 + 4.4 * k, 2.35 + 4.4 * k]);
const tiers = [[1.6, 3.7], [4.4, 6.9], [7.3, 9.9], [10.3, 12.9], [13.3, 15.9]];
const marble = {
  name: 'sofias-aiginitou marble', at: AT, seed: 10496, levels: 6, gf: 5.2, fh: 3.35, back: 0, first: 1, paint: MARBLE, slab: [0.2, 0xd9d7d0],
  ring: [[3.2, 42.9, 2], [-1.4, 38.7, 2], [-6.3, 44, 0], [-13.4, 37.5, 1], [4.87, 17.74, 2], [9.45, 21.93, 2], [13.18, 17.89, 1], [20.3, 24.4, 0]],
  frames: { S: { wall: 3 }, W: { wall: 6 }, K: { wall: 3, from: [-5.5, 0], to: [0, 0] }, L: { wall: 3, from: [-5.5, -6.2], to: [-5.5, 0] } },
  storeys: { 3: [[26.9, 'blind']], 4: [[6.2, 'blind']], 5: [[5.5, 'blind']], 6: [[4, 'flats', { rail: 'bars', iron: 0xd8d8d2, cloth: false }], [9.65, 'blind']] },
  plain: [['S', 0, null, -0.8, 5.2, 0, SAND], ['W', 0, 4, -0.8, 5.2, 0, 0xb9b7b0, 0.6], ['W', 4, null, -0.8, 5.2, 0, GREY]],
  panes: [
    ...up.flatMap((y) => pairs.map((u) => ['S', u, u + 1.1, y + 0.4, y + 3.1, 0.04, BIG, OFFICE, 1, 1])),
    ...up.map((y) => ['W', 4.5, 5.1, y + 0.4, y + 2.5, 0.04, WINDOW, 0, 1, 1]),
    ['S', 3.1, 5.1, 0, 3.4, 0.05, DOOR], ...[6.9, 10.8, 14.7, 18.7].map((u) => ['S', u, u + 2.3, 0.9, 3.6, 0.05, SHOP, CAFE]), ['S', 22.7, 25, 0, 3.6, 0.05, DOOR],
    ['S', 1, 26, 22.5, 24.9, -1.46, BIG, OFFICE, 9], ['W', 4.6, 9.2, 22.5, 24.9, -1.46, BIG, OFFICE, 2],
  ],
  boxes: [
    ['K', 0, 5.5, -0.8, 16.2, -6.2, 0, TEAL], ['K', 0.2, 5.3, 16.2, 16.6, -6, -0.2, 0x3f5a34], ['K', -0.1, 5.5, -0.8, 1.55, 0, 0.1, GREY], ['L', 0, 6.2, -0.8, 1.55, 0, 0.1, GREY],
    ...tiers.flatMap(([a, z]) => [['K', -0.25, 5.5, a, z, 0, 0.25, DARK], ['L', 0, 6.2, a, z, 0, 0.25, DARK]]),
    ...up.map((y) => ['S', 0, 26.9, y - 0.1, y + 0.35, 0, 0.03, GREY]),
    ['S', 0, 26.9, 21.95, 22.4, -0.3, 0.06, MARBLE], ['W', 4, 9.65, 21.95, 22.4, -0.3, 0.06, MARBLE], ['S', 0.8, 26.2, 21.9, 25, -9, -1.5, TEAL], ['S', 0.1, 26.8, 25, 25.35, -9.5, -0.4, 0x1c3d36],
    ['S', -3, 27.4, 5.55, 5.7, 0.05, 6, 0x7f9484], ['S', -3.1, 27.5, 5.5, 5.8, 6, 6.15, 0x8a948c], ...[-2, 2.8, 7.6, 12.4, 17.2, 22, 26.8].map((u) => ['S', u, u + 0.12, 5.38, 5.55, 0.05, 6, 0x8a948c]),
    ...[-3.4, 0.1, 3.7].map((u) => ['S', u, u + 0.1, -0.3, 3.4, 5.85, 5.95, 0x23302b]),
    ['S', 6.3, 17.6, -0.4, 1.15, 8.3, 8.6, 0xc4c1b8], ['S', 6.3, 17.6, -0.4, 1.15, 5.2, 5.5, 0xc4c1b8], ['S', 6.3, 6.6, -0.4, 1.14, 5.5, 8.3, 0xc4c1b8], ['S', 6.6, 17.6, -0.4, 0.05, 5.5, 8.3, 0x2c2c2b],
    ['S', 4.55, 4.67, -0.4, 4, 7.1, 7.25, 0x9ba19e], ['S', 5.87, 5.99, -0.4, 4, 7.1, 7.25, 0x9ba19e], ['S', 4.67, 5.87, 0.8, 4, 7.12, 7.22, TEAL],
  ],
  cloths: [['S', -3.5, 3.8, 4.5, 5.9, 1.2, 0x13714f]],
  hedges: [['S', -4, 4.3, 6.5, 1.1]],
  boards: [
    ...tiers.flatMap(([a, z]) => [['K', -0.25, 5.5, a, z, 0.27, 'slats'], ['L', 0, 6.2, a, z, 0.27, 'slats']]),
    ...up.flatMap((y) => pairs.map((u) => ['S', u, u + 1.1, y + 0.85, y + 3.1, 0.12, 'shade'])),
    ['W', 4.4, 9.1, 0, 3.8, 0.05, 'garage'], ['S', 1, 26, 3.7, 4.3, 0.14, 'fascia'], ['S', -3.5, 3.8, 1.7, 3.3, 5.97, 'smoke'], ['S', 4.67, 5.87, 0.8, 4, 7.25, 'metro', 0.35],
    ['S', 7.2, 8.8, 2.8, 3.3, 0.1, 'neon', 0.9], ['S', 19, 20.6, 2.8, 3.3, 0.1, 'neon', 0.9],
  ],
  pictures: { slats: [320, 150, slats(9)], shade: [48, 98, slats(6)], garage: [420, 340, garage], fascia: [700, 34, fascia], smoke: [500, 94, smoke], metro: [150, 400, metro], neon: [160, 50, neon] },
  glows: [['S', 4.1, 1.5, 3, 2.4, 2, 1.2], ['S', 12, 1.5, 3, 3, 2, 1.2], ['S', 19.8, 1.5, 3, 3, 2, 1.2]],
  street: [['clear', 'S', 28.6, 9.1, 2.5, 'tree'], ['bush', 'S', 2.3, 1.1, 0.8], ['bush', 'S', 5.9, 1.1, 0.8], ['bush', 'S', 14, 1.1, 0.8]],
};

const YELLOW = 0xd9c691, PALE = 0xd9d4c4, IRON = 0x5f6c67, C = 19.27, both = (d) => [C - d, C + d];
const wings = [...both(11.35), ...both(15.9)], inner = both(7.1), mid = [-3, -1.5, 0, 1.5, 3].map((d) => C + d), sides = [2.2, 6.5, 10.8];
// A pale surround first, the pane over it.
const holes = (f, us, half, y0, y1, storey) => us.map((u) => ['box', f, u, half, y0, y1, storey]);
const windows = [
  ...holes('F', [...wings, ...inner], 0.75, 11.9, 14.6, 2), ...holes('F', mid, 0.45, 11.9, 14.6, 2), ...holes('F', wings, 0.8, 6.2, 9.9, 1), ...holes('F', inner, 0.7, 8.3, 9.9, 1), ...holes('F', [C - 3, C, C + 3], 0.95, 6.4, 9.9, 1), ...holes('F', [...wings, C - 3, C, C + 3], 0.65, 1.3, 2.6, 1),
  ...holes('G', sides, 0.75, 11.9, 14.6, 2), ...holes('G', sides, 0.8, 6.2, 9.9, 1), ...holes('G', sides, 0.65, 1.3, 2.6, 1), ...holes('B', [3, 7, 11], 0.75, 11.9, 14.6, 2), ...holes('B', [3, 7, 11], 0.8, 6.2, 9.9, 1),
];
function stone(g, w, h) { ground(g, w, h, '#a3907c'); for (let r = 0; r < 4; r++) for (let k = -1; k < 14; k++) (g.fillStyle = ['#b09a86', '#927d6b', '#b7a693', '#a58a78'][(k * 3 + r * 5 + 7) % 4]), g.fillRect((k + (r % 2) / 2) * (w / 13) + 1, (r * h) / 4 + 1, w / 13 - 2, h / 4 - 2); }
function shutters(g, w, h) { ground(g, w, h, '#2b2423'), (g.fillStyle = '#40363a'); for (let y = 6; y < h - 6; y += 7) g.fillRect(6, y, w / 2 - 9, 3), g.fillRect(w / 2 + 3, y, w / 2 - 9, 3); }
function inscription(g, w, h) { ground(g, w, h, '#d5c28d'), strokes(g, w * 0.05, h / 2, w * 0.42, h * 0.45, '#8d8672'), strokes(g, w * 0.52, h / 2, w * 0.42, h * 0.45, '#8d8672'); }
const yellow = {
  name: 'sofias-aiginitou yellow', at: AT, seed: 16608, levels: 3, gf: 3.9, fh: 6.2, back: 0, first: 3, paint: YELLOW, slab: [0.2, PALE],
  // The front has a point in its middle, because what belongs to a house must lie within 20 m of a point of its ring, and the fence is 8 m out.
  ring: [[14.5, 9.2, 1], [27.25, -5.25, 1], [40, -19.7, 2], [49.9, -10.8, 0], [33.7, 7, 2], [24.4, 17.6, 1]],
  frames: { F: { wall: 1, from: [0, 0], to: [38.54, 0] }, R: { wall: 2 }, B: { wall: 4 }, G: { wall: 5 } },
  storeys: { 0: [[19.27, 'blind']], 1: [[19.27, 'blind']], 2: [[13.34, 'blind']], 4: [[14.06, 'blind']], 5: [[13.02, 'blind']] },
  plain: ['F', 'R', 'B', 'G'].map((f) => [f, 0, null, -0.8, 3.9, 0, 0xd0bb85]),
  panes: [...windows.map(([, f, u, a, y0, y1, s]) => [f, u - a, u + a, y0, y1, 0.1, BIG, OFFICE, 1, s]), ...inner.map((u) => ['F', u - 0.8, u + 0.8, 3.7, 6.7, 0.1, DOOR])],
  boxes: [
    ...windows.map(([, f, u, a, y0, y1]) => [f, u - a - 0.25, u + a + 0.25, y0 - 0.2, y1 + 0.3, 0, 0.07, PALE]),
    ...windows.filter((q) => q[6] === 2).flatMap(([, f, u, a, y0, y1]) => [[f, u - 0.06, u + 0.06, y0, y1, 0.07, 0.14, 0xe9e6da], [f, u - a, u + a, y0 + 1.75, y0 + 1.87, 0.07, 0.13, 0xe9e6da]]),
    ...inner.flatMap((u) => [['F', u - 1.2, u + 1.2, 3.5, 7, 0, 0.07, PALE], ['F', u - 1.5, u + 1.5, 7, 7.3, 0, 0.5, PALE], ['F', u - 1, u + 1, 7.3, 7.6, 0, 0.35, PALE], ['F', u - 0.5, u + 0.5, 7.6, 7.85, 0, 0.3, PALE], ['F', u - 1.3, u + 1.3, -0.6, 3.5, 0, 1.2, 0xbdb7a8]]),
    ...[['F', 38.54], ['R', 13.34], ['B', 14.06], ['G', 13.02]].flatMap(([f, n]) => [[f, 0, n, 3.6, 3.9, 0, 0.12, PALE], [f, 0, n, 10.6, 11.1, 0, 0.2, PALE], [f, 0, n, 15.3, 15.6, 0, 0.15, PALE], [f, -0.4, n + 0.4, 15.9, 16.5, -0.1, 0.5, PALE]]),
    ...[0, 9.1, 28.75, 37.84].map((u) => ['F', u, u + 0.7, 3.9, 15.9, 0, 0.1, PALE]), ['G', 0, 0.7, 3.9, 15.9, 0, 0.1, PALE], ['G', 12.3, 13.02, 3.9, 15.9, 0, 0.1, PALE],
    ['F', 0, 16, -0.4, 0.75, 8.2, 8.55, 0xa3907c], ['F', 20.7, 38.9, -0.4, 0.75, 8.2, 8.55, 0xa3907c], ['G', -8.2, 13, -0.4, 0.75, 0.1, 0.36, 0xa3907c],
    ...[16, 19.6].flatMap((u) => [['F', u, u + 1.1, -0.4, 2.8, 7.9, 8.8, 0xb39f8b], ['F', u - 0.12, u + 1.22, 2.8, 3.05, 7.8, 8.9, 0xc9bcaa]]), ['F', 17.1, 19.6, 0.05, 0.9, 8.3, 8.36, 0x8b9793],
  ],
  rails: [['F', 0, 16, 0.75, 1.5, 8.38, 'bars', IRON], ['F', 20.7, 38.8, 0.75, 1.5, 8.38, 'bars', IRON], ['F', 17.1, 19.6, 0.9, 1.6, 8.33, 'bars', IRON], ['G', -8.3, 13, 0.75, 1.5, 0.23, 'bars', IRON], ['F', 1, 34, -0.05, 1, 12, 'bars', 0x2b2a28]],
  hedges: [['F', 0.3, 15.8, 7.6, 1.3], ['F', 20.9, 38, 7.6, 1.3]],
  boards: [['F', 0, 8, -0.05, 0.75, 8.57, 'stone'], ['F', 8, 16, -0.05, 0.75, 8.57, 'stone'], ['F', 20.7, 29.8, -0.05, 0.75, 8.57, 'stone'], ['F', 29.8, 38.9, -0.05, 0.75, 8.57, 'stone'], ['G', -8.2, 0, -0.05, 0.75, 0.38, 'stone'], ['G', 0, 13, -0.05, 0.75, 0.38, 'stone'], ['F', 15.6, 22.9, 10.68, 11.02, 0.22, 'inscription'], ...windows.filter((q) => q[6] === 1 && q[5] === 9.9 && q[3] === 0.8).map(([, f, u, a, y0, y1]) => [f, u - a, u + a, y0, y1, 0.13, 'shutters'])],
  pictures: { shutters: [96, 220, shutters], stone: [640, 64, stone], inscription: [440, 24, inscription] },
  street: [['clear', 'F', 22.9, 10.7, 2.5, 'tree'], ['palm', 'F', 34.3, 6.2, 1.1], ['pine', 'F', 36.4, 3.6, 0.9], ['bush', 'F', 36.8, 4, 2.6], ['bush', 'F', 32.6, 3.6, 2.4], ['mulberry', 'G', 2.2, 1, 0.7], ['pine', 'G', 6.1, 1, 0.7], ['pine', 'G', 10.5, 1, 0.6], ['cypress', 'F', -14, 8.6, 1], ['cypress', 'F', -3, 6, 0.9], ['cypress', 'F', -6, 5.5, 1], ...[11.5, 17.8, 23.4, 29.5].map((u) => ['mulberry', 'F', u, 11.3, 0.55]), ['lamp', 'F', 20.4, 11.4]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '24_25': { 10496: marble, 16608: yellow } };
