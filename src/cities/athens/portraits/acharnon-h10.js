// The small red church on Αχαρνών. Measured on Mapillary 2989892424654110 and 1192727604799859 (February 2022, the avenue) and on 522936589233052, 715273846322943 and 5100345846691196 (March 2022, the square behind).
// Flat roofs are all that a portrait has of its own: the tiled slopes are leaning boards, and under each of them the wall goes up in steps so that no gap shows from the side.
import { ground } from './draw.js';

const AT = [-525, -3984];
const RED = 0x9a3028, DEEP = 0x6e221d, TILE = 0x8f4c30;

const tiles = (n, rows) => (g, w, h) => {
  ground(g, w, h, '#5e2e1d'); const b = w / n; let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let k = 0; k < n; k++) {
    for (let j = 0; j < rows; j++) (g.fillStyle = ['#693825', '#5e2e1d', '#70412c', '#532718', '#653724'][Math.floor(r() * 5)]), g.fillRect(k * b, (j * h) / rows, b, h / rows);
    (g.fillStyle = 'rgba(50,20,12,.55)'), g.fillRect(k * b, 0, b * 0.3, h), (g.fillStyle = 'rgba(255,205,170,.1)'), g.fillRect(k * b + b * 0.55, 0, b * 0.2, h);
  }
  (g.fillStyle = 'rgba(50,20,12,.3)'); for (let j = 1; j < rows; j++) g.fillRect(0, (j * h) / rows, w, 2);
  (g.fillStyle = 'rgba(40,16,10,.6)'), g.fillRect(0, h - 4, w, 4);
};
const arch = (g, x, y, a, h) => { g.beginPath(), g.moveTo(x, y + h), g.lineTo(x, y + a / 2), g.arc(x + a / 2, y + a / 2, a / 2, Math.PI, 0), g.lineTo(x + a, y + h), g.closePath(), g.fill(); };
const lights = (n) => (g, w, h) => {
  ground(g, w, h, '#9a3028'); const b = w / n;
  for (let k = 0; k < n; k++) (g.fillStyle = '#6b1f1c'), arch(g, k * b + 3, 4, b - 6, h - 4), (g.fillStyle = '#1d1a1c'), arch(g, k * b + b * 0.2, h * 0.14, b * 0.6, h * 0.78), (g.fillStyle = '#5b4a45'), g.fillRect(k * b + b * 0.48, h * 0.16, 3, h * 0.76), g.fillRect(k * b + b * 0.2, h * 0.55, b * 0.6, 3);
};
function pierced(g, w, h) {
  ground(g, w, h, '#b5432e'), (g.fillStyle = '#6b1f1c'), arch(g, 2, 2, w - 4, h - 2), (g.fillStyle = '#e4e0d8'), arch(g, w * 0.2, h * 0.12, w * 0.6, h * 0.84);
  (g.fillStyle = '#2a2426'); for (let j = 0; j < 4; j++) for (const x of [0.37, 0.63]) g.beginPath(), g.arc(w * x, h * (0.33 + 0.17 * j), w * 0.075, 0, 7), g.fill();
}
function door(g, w, h) {
  ground(g, w, h, '#8d2d24'), (g.fillStyle = '#5f1c19'), arch(g, w * 0.04, h * 0.03, w * 0.92, h), (g.fillStyle = '#2f1d16'), arch(g, w * 0.13, h * 0.1, w * 0.74, h);
  (g.fillStyle = '#4a3024'); for (const x of [0.18, 0.53]) for (const y of [0.42, 0.7]) g.fillRect(w * x, h * y, w * 0.29, h * 0.23);
  (g.fillStyle = '#170e0b'), g.fillRect(w * 0.49, h * 0.12, w * 0.02, h);
}
function yard(g, w, h) { // from the square: barred window, grey door, barred window
  ground(g, w, h, '#b5432e');
  for (const [x, a, low] of [[0.02, 0.31, 0.72], [0.36, 0.26, 1], [0.66, 0.32, 0.72]]) {
    (g.fillStyle = '#5d6c74'), g.fillRect(w * x, h * 0.04, w * a, h * (low - 0.04)), (g.fillStyle = low === 1 ? '#74868d' : '#2a3338'), g.fillRect(w * x + 5, h * 0.07, w * a - 10, h * (low - 0.1));
    if (low < 1) { (g.fillStyle = '#8d999c'); for (let k = 1; k < 8; k++) g.fillRect(w * (x + (a * k) / 8), h * 0.07, 2, h * (low - 0.1)); }
  }
}

/** Wall in steps under a slope: [frame, u0, u1, y0, y1, o at the eave, o at the ridge] */
const steps = (f, u0, u1, y0, y1, o0, o1, n = 5) => Array.from({ length: n }, (_, k) => [f, u0, u1, y0 - 0.3, y0 + ((y1 - y0) * (k + 0.35)) / n, o1 - 0.02 * k, o0 + ((o1 - o0) * (k + 0.75)) / n, RED]);
/** Round head of an opening of the belfry, out of small steps. */
const head = (u, r, y, o0, o1) => [0, 1, 2, 3].flatMap((k) => { const top = y + r * (k + 1) / 4, a = Math.sqrt(1 - ((k + 0.5) / 4) ** 2) * r; return [[u - r, u - a, top - r / 4, top, o0, o1, RED], [u + a, u + r, top - r / 4, top, o0, o1, RED]].map((b) => ['E', ...b]); });

const G = 7.3, M = G + 1.55; // left edge and middle of the wall with the bells
const belfry = [
  ['E', G, G + 3.1, -0.8, 5.65, -0.4, 0.45, RED], ['E', G - 0.08, G + 3.18, 5.65, 5.8, -0.45, 0.55, DEEP],
  ...[[0, 0.35], [0.95, 1.13], [1.97, 2.15], [2.75, 3.1]].map(([a, z]) => ['E', G + a, G + z, 5.8, 7.25, -0.2, 0.4, RED]),
  ...head(G + 0.65, 0.3, 6.95, -0.2, 0.4), ...head(G + 2.45, 0.3, 6.95, -0.2, 0.4), ['E', G + 1.05, G + 1.13, 7.25, 7.95, -0.2, 0.4, RED], ['E', G + 1.97, G + 2.05, 7.25, 7.95, -0.2, 0.4, RED], ...head(M, 0.42, 7.75, -0.2, 0.4),
  ['E', G, G + 1.13, 7.25, 7.6, -0.2, 0.4, RED], ['E', G + 1.97, G + 3.1, 7.25, 7.6, -0.2, 0.4, RED], ['E', M - 0.6, M + 0.6, 8.17, 8.4, -0.2, 0.4, RED],
  ...[0, 1, 2, 3].flatMap((k) => [['E', G - 0.12 + 0.3 * k, G + 0.2 + 0.3 * k, 7.6 + 0.09 * k, 7.74 + 0.09 * k, -0.3, 0.52, TILE], ['E', G + 2.9 - 0.3 * k, G + 3.22 - 0.3 * k, 7.6 + 0.09 * k, 7.74 + 0.09 * k, -0.3, 0.52, TILE]]),
  ...[0, 1, 2].flatMap((k) => [['E', M - 0.72 + 0.24 * k, M - 0.46 + 0.24 * k, 8.36 + 0.12 * k, 8.52 + 0.12 * k, -0.3, 0.52, TILE], ['E', M + 0.46 - 0.24 * k, M + 0.72 - 0.24 * k, 8.36 + 0.12 * k, 8.52 + 0.12 * k, -0.3, 0.52, TILE]]), ['E', M - 0.25, M + 0.25, 8.4, 8.66, -0.2, 0.4, RED],
  ['E', M - 0.04, M + 0.04, 8.6, 9.2, 0.06, 0.14, 0x4a4541], ['E', M - 0.22, M + 0.22, 8.73, 8.81, 0.06, 0.14, 0x4a4541],
];
const bell = (u, y) => [['E', u, 0.1, 0.17, y, y + 0.1, 0x3d3a2c], ['E', u, 0.1, 0.12, y + 0.1, y + 0.36, 0x4a4635]];
const D = [2.6, -5.8]; // the dome, on the wall towards the square

const church = {
  name: 'acharnon-h10 church', at: AT, seed: 8361, levels: 1, gf: 3.75, fh: 3, back: 0, first: 9, paint: RED, slab: [0.1, DEEP],
  // the shed towards the square is lower than the rest, and a portrait has one height only: so the outline is without its 2.5 m, and it stands before it as boxes
  ring: [[0.7, -5.1, 1], [0, 10.5, 0], [-8.1, 10.5, 0], [-8.2, 9.37, 1], [-7.8, -5.63, 1]],
  frames: { E: { wall: 0 }, W: { wall: 3, from: [0, 2.5], to: [15, 2.5] }, N: { wall: 4 } },
  storeys: { 0: [[15.6, 'blind']], 3: [[15, 'blind']], 4: [[8.5, 'blind']] },
  plain: [['E', 0, null, -0.8, 3.75, 0, RED], ['N', 0, null, -0.8, 3.75, 0, RED]],
  boxes: [
    ['W', 0, 14.9, -0.8, 2.7, -2.6, 0, 0xb5432e], ['E', 0.2, 10, 2.6, 4.9, -7.7, -1, RED], ...steps('E', 0.2, 10, 4.9, 6.4, -1, -4.4), ...steps('W', 6, 14.6, 4.9, 6.4, -3, -6.3),
    ['E', G + 3.1, 15.55, 3.7, 4.15, -3.2, 0.02, RED], ...steps('E', G + 3.1, 15.5, 4.15, 5.15, 0, -2.7, 12),
    ['W', 0.1, 6.1, 2.6, 4.05, -8, -2.4, RED], ...steps('W', 0.1, 6.1, 4.05, 5.1, -2.4, -4.8, 12), ['W', 0.1, 6.1, 4.9, 5.12, -8.2, -4.6, TILE],
    ...steps('W', 0.1, 8.3, 2.7, 3.9, 0, -2.5, 12), ['W', 8.4, 14.8, 2.6, 3.1, -3.1, -0.9, RED], ...steps('W', 8.4, 14.8, 3.1, 4.05, -0.9, -3),
    ['W', 7, 7.85, 4.15, 4.75, -3, -2.65, 0xdcdad2], ['W', 9.2, 10.05, 3.2, 3.8, -0.9, -0.55, 0xdcdad2],
    ...belfry,
  ],
  rounds: [
    ['W', ...D, 1.45, 4.9, 7, 0xb5432e], ['W', ...D, 1.58, 6.92, 7.06, DEEP],
    ...[[1.72, 7.06, 7.18], [1.62, 7.18, 7.38], [1.48, 7.38, 7.57], [1.29, 7.57, 7.75], [1.05, 7.75, 7.91], [0.76, 7.91, 8.04], [0.42, 8.04, 8.13]].map(([r, a, z]) => ['W', ...D, r, a, z, TILE]),
    ...bell(G + 0.65, 6.55), ...bell(G + 2.45, 6.55), ...bell(M, 7.3),
  ],
  rails: [['E', 0.2, 10.4, 0, 1.4, 1.5, 'bars', 0x2b2a2a], ['E', 12.6, 15.5, 0, 1.4, 1.5, 'bars', 0x2b2a2a]],
  boards: [
    ['E', -0.1, G, 3.68, 4.35, 0.3, 'tiles', 0, 1.35], ['E', 0, 10.2, 4.82, 6.45, -0.75, 'tiles', 0, 3.65], ['E', G + 3.1, 15.8, 4.08, 5.2, 0.35, 'tiles', 0, 3.1],
    ['W', -0.2, 8.4, 2.6, 3.95, 0.35, 'tiles', 0, 2.95], ['W', 8.4, 15, 2.5, 2.95, 0.35, 'tiles', 0, 1.25], ['W', 8.2, 15, 3.02, 4.1, -0.6, 'tiles', 0, 2.5],
    ['W', -0.1, 6.2, 3.98, 5.14, -2.1, 'tiles', 0, 2.65], ['W', 5.9, 14.8, 4.82, 6.45, -2.7, 'tiles', 0, 3.65],
    ['E', 3.6, 5.7, 1.5, 2.8, 0.04, 'triple'], ['E', G + 1.9, G + 2.6, 1.9, 3.3, 0.49, 'single'], ['E', G + 3.35, G + 5.15, 0, 3.4, 0.05, 'door'], ['W', 3.9, 7.5, 0.1, 2.35, 0.05, 'yard'],
    ['W', D[0] - 0.36, D[0] + 0.36, 5.35, 6.75, D[1] + 1.47, 'pierced'], ['E', 13.24, 13.96, 5.35, 6.75, -3.72, 'pierced'], ['N', 4.94, 5.66, 5.35, 6.75, -0.98, 'pierced'],
  ],
  pictures: { tiles: [512, 128, tiles(36, 5)], triple: [210, 130, lights(3)], single: [70, 140, lights(1)], door: [180, 340, door], yard: [360, 225, yard], pierced: [72, 140, pierced] },
  street: [
    ['clear', 'E', 12.6, 7.1, 2, 'tree'], ['clear', 'E', 14, 2, 3, 'tree'], ['clear', 'E', 9, 6.1, 2.2, 'tree'],
    // the one big fir of the photos: the game has no fir, and a cypress alone is too thin for it
    ['cypress', 'E', 13.6, 0.9, 1.5], ['cypress', 'E', 12.8, 1, 0.95], ['cypress', 'E', 14.5, 1, 0.9], ['cypress', 'E', 13.7, 1.2, 1.1], ['mulberry', 'E', 8.1, 1, 0.45], ['bush', 'E', 5.9, 0.8, 0.8], ['bush', 'E', 2.4, 0.8, 0.7], ['bush', 'E', 12.9, 0.9, 1], ['bush', 'E', 14.9, 0.9, 1.1],
  ],
};

export const PORTRAITS = { '15_11': { 8361: church } };
