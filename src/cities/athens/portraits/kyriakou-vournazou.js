// Π. Κυριάκου with Χρήστου Βουρνάζου and Κοτυαίου. Measured on Mapillary 340713891555428 and 1780483492291275 (May 2022), 3258717501022811, 509359627532016, 173630031659633, 355147703325323, 126396386650555 and 541628614192545 (April 2022).
// The map has blocks of flats here; the photos show an old villa of one floor over a cellar, and across the road a high white garden wall with low tiled roofs behind it.
import { ground } from './draw.js';

const AT = [1721, -992];
const PINK = 0xedd2c4, CREAM = 0xebe4d6, BASE = 0xe3d2c0, TILE = 0xa9583c, LIME = 0xf6f4ee;

const leaf = (g, x, y, w, h, col, dark) => { (g.fillStyle = col), g.fillRect(x, y, w, h), (g.fillStyle = dark); for (let k = y + 7; k < y + h - 7; k += 6) g.fillRect(x + 5, k, w - 10, 2.5); };
const shut = (g, w, h) => { ground(g, w, h, '#ddd3c1'); (g.fillStyle = '#3c4a43'), g.fillRect(w * 0.17, h * 0.07, w * 0.66, h * 0.93); leaf(g, w * 0.19, h * 0.08, w * 0.3, h * 0.9, '#6f8078', '#48564f'), leaf(g, w * 0.51, h * 0.08, w * 0.3, h * 0.9, '#6f8078', '#48564f'); };
const open = (g, w, h) => {
  ground(g, w, h, '#edd2c4'); leaf(g, 0, h * 0.04, w * 0.2, h * 0.94, '#7f9a80', '#566f5b'), leaf(g, w * 0.8, h * 0.04, w * 0.2, h * 0.94, '#7f9a80', '#566f5b');
  (g.fillStyle = '#e6dfd0'), g.fillRect(w * 0.21, 0, w * 0.58, h), (g.fillStyle = '#23282c'), g.fillRect(w * 0.27, h * 0.05, w * 0.46, h * 0.93);
  (g.fillStyle = '#8d8f90'), g.beginPath(), g.moveTo(w * 0.27, h * 0.28), g.lineTo(w * 0.42, h * 0.28), g.lineTo(w * 0.29, h * 0.95), g.lineTo(w * 0.27, h * 0.95), g.fill();
  (g.strokeStyle = '#a9c9d0'), (g.lineWidth = 6), g.strokeRect(w * 0.29, h * 0.06, w * 0.42, h * 0.91), g.fillStyle = '#a9c9d0', g.fillRect(w * 0.29, h * 0.25, w * 0.42, 6), g.fillRect(w * 0.49, h * 0.25, 5, h * 0.72);
};
const cellar = (g, w, h) => {
  ground(g, w, h, '#e3d2c0'); const arch = (m, top) => { g.beginPath(), g.moveTo(m, h), g.lineTo(m, h * (top + 0.2)), g.quadraticCurveTo(w / 2, h * (top - 0.16), w - m, h * (top + 0.2)), g.lineTo(w - m, h), g.closePath(), g.fill(); };
  (g.fillStyle = '#c08a63'), arch(2, 0.14), (g.fillStyle = '#25282a'), arch(w * 0.15, 0.34);
  (g.fillStyle = '#cfc7a6'); for (let k = 0; k < 6; k++) g.fillRect(w * (0.2 + 0.115 * k), h * 0.42, 3, h * 0.58); g.fillRect(w * 0.15, h * 0.62, w * 0.7, 3), g.fillRect(w * 0.15, h * 0.84, w * 0.7, 3);
};
const door = (g, w, h) => { ground(g, w, h, '#dddcd7'); (g.strokeStyle = '#aaa9a3'), (g.lineWidth = 3), g.strokeRect(3, 3, w - 6, h); (g.fillStyle = '#b4b3ad'); for (const y of [0.14, 0.72]) for (let k = 0; k < 6; k++) g.fillRect(w * 0.3, h * (y + 0.022 * k), w * 0.4, 3); };
const plaque = (g, w, h) => { ground(g, w, h, '#24417e'); (g.strokeStyle = '#cfd6e2'), (g.lineWidth = 2), g.strokeRect(4, 4, w - 8, h - 8); (g.fillStyle = '#b9c4d8'); for (const [y, a, n] of [[0.24, 0.25, 7], [0.48, 0.14, 10], [0.72, 0.25, 7]]) for (let k = 0; k < n; k++) g.fillRect(w * (a + 0.073 * k), h * y, w * 0.05, h * 0.1); };
const scrawl = (g, w, h) => { ground(g, w, h, '#b9b5ab'); (g.fillStyle = 'rgba(70,65,58,.18)'); for (let k = 0; k < 14; k++) g.fillRect((w * k * 0.37) % w, 0, 5 + (k % 4) * 5, h * (0.2 + 0.12 * (k % 5))); (g.strokeStyle = '#34363a'), (g.lineWidth = 3); for (const [x, y, r] of [[0.2, 0.5, 13], [0.26, 0.52, 10], [0.31, 0.48, 12], [0.75, 0.62, 19], [0.79, 0.66, 12]]) g.beginPath(), g.arc(w * x, h * y, r, 0.4, 5.2), g.lineTo(w * x + r * 1.4, h * y + r), g.stroke(); };

/** A hipped roof in steps as low as a row of tiles: from the street only their edges are seen. */
const hip = (f, u0, u1, o0, o1, y, n, run = 0.5, rise = 0.2) => Array.from({ length: n }, (_, k) => [f, u0 + run * k, u1 - run * k, y + rise * k, y + rise * (k + 1), o0 + run * k, o1 - run * k, k % 2 ? TILE : 0xb5644a]);

const villa = {
  name: 'kyriakou-vournazou villa', at: AT, seed: 2254, levels: 2, gf: 2.3, fh: 4.2, back: 0, first: 9, paint: PINK, slab: [0.1, CREAM], worn: 0.3,
  ring: [[-3.62, -17.96, 1], [-5.96, -7.83, 1], [-13.46, -9.55, 1], [-11.22, -19.71, 2]],
  frames: { K: { wall: 0 }, V: { wall: 1 }, W: { wall: 2 } },
  storeys: { 0: [[10.4, 'blind']], 1: [[7.69, 'blind']], 2: [[10.4, 'blind']], 3: [[7.8, 'blind']] },
  plain: [['K', 0, null, -0.8, 2.3, 0, BASE, 0.4], ['V', 0, null, -0.8, 2.3, 0, BASE, 0.5], ['W', 0, null, -0.8, 2.3, 0, BASE, 0.5]],
  boxes: [
    ...[['K', 10.4], ['V', 7.69]].flatMap(([f, l]) => [[f, -0.08, l + 0.08, 2.2, 2.42, 0, 0.1, CREAM], [f, 0, l, 5.95, 6.4, 0, 0.05, CREAM], [f, 0, 0.5, 2.42, 5.95, 0, 0.05, CREAM], [f, l - 0.5, l, 2.42, 5.95, 0, 0.05, CREAM], [f, 0, l, -0.8, 0.3, 0, 0.07, 0xc9b39c]]),
    ...[['K', 3.5], ['K', 8.4], ['V', 2.2], ['V', 6.2]].flatMap(([f, u]) => [[f, u - 0.85, u + 0.85, 5.35, 5.52, 0, 0.16, CREAM], [f, u - 0.75, u + 0.75, 2.92, 3.05, 0, 0.14, CREAM]]),
    ['K', -0.6, 11, 6.4, 6.56, -8.3, 0.6, 0x6b5140], ...hip('K', -0.65, 11.05, -8.35, 0.65, 6.56, 8),
    ['K', 2.6, 3.2, 6.6, 8.3, -3.2, -2.6, CREAM], ['K', 7.6, 8.2, 6.6, 8.3, -3.2, -2.6, CREAM],
    ['V', -11.9, 0, -0.8, 2.3, -0.35, -0.1, 0xb9b5ab], ['V', -11.9, 0, 2.3, 2.4, -0.4, -0.05, 0xa7a297],
  ],
  panes: [],
  boards: [['K', 2.6, 4.4, 3.05, 5.35, 0.06, 'open'], ['K', 7.7, 9.1, 3.05, 5.35, 0.06, 'shut'], ['V', 1.5, 2.9, 3.05, 5.35, 0.06, 'shut'], ['V', 5.5, 6.9, 3.05, 5.35, 0.06, 'shut'],
    ...[['K', 3.5], ['K', 8.4], ['V', 2.2], ['V', 6.2]].map(([f, u]) => [f, u - 0.6, u + 0.6, 0.6, 1.75, 0.05, 'cellar']), ['V', -11.8, -5.9, 0, 2.28, -0.06, 'scrawl'], ['V', -5.9, 0, 0, 2.28, -0.06, 'scrawl']],
  pictures: { shut: [140, 230, shut], open: [200, 256, open], cellar: [130, 125, cellar], scrawl: [500, 194, scrawl] },
  street: [['clear', 'K', 10.4, 2.6, 1.5, 'tree'], ['mulberry', 'K', 1.7, 10.4, 1], ['mulberry', 'K', 4.6, 11, 1], ['mulberry', 'K', 11.5, 11, 1], ['bush', 'W', 8.8, 1.5, 1.3], ['orange', 'W', 8.4, 4, 1.3], ['orange', 'W', 8.3, 7.5, 1.4]],
};

const ring = [[40.4, -1.2, 2], [39.1, 6.3, 2], [28.4, 5.5, 1], [29.7, -5.9, 1], [34.3, -5.3, 1], [35.1, -9.7, 1], [40.2, -9.2, 1], [40.6, -15.1, 0], [57, -10.2, 2], [64.4, -8.3, 2], [60.9, -3.8, 2], [64.1, -3.8, 2], [63.4, 0, 2], [73, 0.2, 2], [72.6, 7.8, 2], [84, 9.1, 2], [81.7, 26.5, 2], [59.5, 23.5, 2], [60.3, 16.4, 2], [52.2, 15.1, 2], [53.7, 5.7, 2], [56.1, 5.2, 2], [56.4, -0.2, 2]];
const garden = {
  name: 'kyriakou-vournazou wall', at: AT, seed: 7077, levels: 1, gf: 3.9, fh: 3, back: 0, first: 9, paint: LIME, slab: [0.08, LIME], ring,
  frames: { S: { wall: 1 }, W: { wall: 2 }, N: { wall: 3 }, K: { wall: 4 }, M: { wall: 5 }, L: { wall: 6 } },
  storeys: {}, panes: [],
  plain: ['S', 'W', 'N', 'K', 'M', 'L'].map((f) => [f, 0, null, -0.8, 3.9, 0, LIME, 0.15]),
  boxes: [['W', 1.6, 3, -0.8, 0.5, 0, 0.45, 0x8d8c88], ['W', 1.7, 2.9, 0.5, 1.8, 0, 0.36, LIME], ['W', 1.85, 2.9, 1.8, 3.2, 0, 0.2, LIME],
    ['W', 1.2, 10.4, 3.9, 4.8, -9.5, -3, 0xe9e6de], ...hip('W', 0.8, 10.8, -9.9, -2.6, 4.8, 7), ['K', 0.4, 4.1, 3.9, 4.6, -4.6, -1.2, 0xe9e6de], ...hip('K', 0, 4.4, -5, -0.8, 4.6, 4)],
  rails: [['N', 0, 1.7, -0.15, 3.9, 0.9, 'bars', 0xe8e8e4]],
  boards: [['W', 0.15, 1.1, 0, 3.2, 0.04, 'door'], ['N', 0.75, 1.5, 2.85, 3.55, 0.05, 'plaque']],
  pictures: { door: [105, 350, door], plaque: [98, 91, plaque] },
  street: [['clear', 'W', 6.3, 2.7, 2, 'tree'], ['plane', 'W', 6.3, 2.7, 1], ['plane', 'K', -1.4, 2.4, 0.9], ['cypress', 'W', 13, 1, 1.2]],
};

/** By piece of the map, and there by the number the map has for the house. The two empty pieces have no house of this corner, but its trees stand on them, and a piece plants only what it asks for. */
export const PORTRAITS = { '24_22': { 2254: villa }, '25_23': { 7077: garden }, '24_23': {}, '25_22': {} };
