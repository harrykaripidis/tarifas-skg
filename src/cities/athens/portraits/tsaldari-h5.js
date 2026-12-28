// Παναγή Τσαλδάρη, the long block over the arcade by the little park. Measured on Mapillary 425598535983821 and 1320685271689096 (November 2021), 501226468254951 (March 2022) and 120665927263713 (April 2022).
// The photos put its front some 2 m behind the map's; the map is kept, so that it still meets the house next door.
import { BIG, CAFE, DOOR, MARKET, WINDOW, ground, plate, says } from './draw.js';

const AT = [-1309, -562];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const WALL = 0xc4b39c, SLAB = 0xcfc6b6, PILLAR = 0x9a9080, IRON = 0x3a3835, GREEN = 0x1f7a5c, BLACK = 0x1d1d1f;

function slats(g, w, h) {
  ground(g, w, h, '#232426'); (g.fillStyle = '#77787a'); for (let x = 0; x < w; x += 12) g.fillRect(x, 0, 5, h);
  const m = w / 9.3, oval = (x, y, a, b, col, turn = 0) => { (g.fillStyle = col), g.beginPath(), g.ellipse(x * m, y * m, a * m, b * m, turn, 0, 7), g.fill(); };
  oval(1.25, 1.25, 0.72, 0.5, '#b3141f'), oval(1.25, 0.62, 0.5, 0.28, '#c81a26'), oval(1.25, 0.8, 0.55, 0.07, '#5d0a10'), oval(0.55, 1.1, 0.2, 0.13, '#8e0f18'), oval(1.95, 1.1, 0.2, 0.13, '#8e0f18');
  oval(3.45, 1.72, 0.75, 0.16, '#e9e7e2'), oval(4.1, 1.05, 0.24, 0.26, '#e9e7e2'), oval(4.1, 1.05, 0.13, 0.15, '#3a3b3d'), oval(3.4, 1.15, 0.6, 0.55, '#f2f0eb'), oval(3.4, 0.72, 0.6, 0.19, '#d8d5ce'), oval(3.4, 0.74, 0.5, 0.13, '#5a2c16');
  (g.strokeStyle = '#eeeeee'), (g.lineWidth = 3); for (const x of [3.3, 3.5]) g.beginPath(), g.moveTo(x * m, 0.45 * m), g.quadraticCurveTo((x + 0.15) * m, 0.3 * m, x * m, 0.12 * m), g.stroke();
  g.save(), g.translate(5.25 * m, 1 * m), g.rotate(-0.3), (g.fillStyle = '#c98f4a'), g.fillRect(-0.55 * m, -0.5 * m, 1.1 * m, 1.05 * m), (g.fillStyle = '#7b4a22'); for (let k = 0; k < 5; k++) g.fillRect((-0.48 + 0.2 * k) * m, -0.45 * m, 0.1 * m, 0.85 * m); (g.fillStyle = '#efe0bf'), g.fillRect(-0.55 * m, 0.45 * m, 1.1 * m, 0.13 * m), g.restore();
}
const valance = (g, w, h) => { ground(g, w, h, '#151517'); for (const x of [0.15, 0.5, 0.85]) says(g, 'Χαρίλαος', w * x, h * 0.5, w * 0.24, 'brush', h * 0.72, '#b9b6ae', 400); };
const beans = (g, w, h) => { ground(g, w, h, '#d9822b'); for (const [x, y, t] of [[0.35, 0.12, 0.5], [0.68, 0.3, -0.4], [0.3, 0.48, 0.3], [0.7, 0.66, -0.6], [0.35, 0.86, 0.6]]) (g.fillStyle = '#3b1d10'), g.beginPath(), g.ellipse(w * x, h * y, w * 0.2, w * 0.13, t, 0, 7), g.fill(), (g.strokeStyle = '#d9822b'), (g.lineWidth = 2), g.beginPath(), g.ellipse(w * x, h * y, w * 0.18, w * 0.03, t, 0, 7), g.stroke(); };
function coffeeTree(g, w, h) {
  ground(g, w, h, '#d9822b'); (g.fillStyle = '#4a2413'), g.beginPath(), g.moveTo(w * 0.1, h), g.quadraticCurveTo(w * 0.46, h * 0.85, w * 0.44, h * 0.55), g.lineTo(w * 0.56, h * 0.55), g.quadraticCurveTo(w * 0.54, h * 0.85, w * 0.9, h), g.fill();
  const r = dice(7); for (let k = 0; k < 26; k++) g.beginPath(), g.ellipse(w * (0.12 + 0.76 * r()), h * (0.06 + 0.52 * r()), w * 0.085, w * 0.055, 3 * r(), 0, 7), g.fill();
}
const balusters = (g, w, h) => { ground(g, w, h, '#5d564d'); const b = w / 32; for (let k = 0; k < 32; k++) { const x = b * (k + 0.5); (g.fillStyle = '#d3cbbd'), g.fillRect(x - b * 0.16, 0, b * 0.32, h), g.beginPath(), g.ellipse(x, h * 0.62, b * 0.33, h * 0.24, 0, 0, 7), g.fill(), g.fillRect(x - b * 0.3, 0, b * 0.6, h * 0.08), g.fillRect(x - b * 0.3, h * 0.92, b * 0.6, h * 0.08); } };
function shutter(g, w, h) { // tags as strokes only: none of them is to be read
  ground(g, w, h, '#a3a29b'); (g.fillStyle = '#7d7c76'); for (let y = 4; y < h; y += 8) g.fillRect(0, y, w, 2.5);
  const r = dice(23); for (const [col, wide] of [['#5f7f6a', 11], ['#26272a', 5], ['#26272a', 3]]) { (g.strokeStyle = col), (g.lineWidth = wide), g.beginPath(), g.moveTo(w * 0.06, h * 0.6); for (let k = 1; k < 9; k++) g.quadraticCurveTo(w * (0.1 * k), h * (0.2 + 0.6 * r()), w * (0.06 + 0.1 * k), h * (0.3 + 0.5 * r())); g.stroke(); }
}
const unread = (g, w, h) => { ground(g, w, h, '#9c1a20'); const r = dice(5); (g.fillStyle = '#d9b9b2'); for (const [y, t] of [[0.25, 0.2], [0.62, 0.12]]) for (let x = w * 0.1; x < w * 0.88;) { const a = 6 + 12 * r(); g.fillRect(x, h * y, a, h * t), (x += a + 5); } };
const linda = (g, w, h) => { ground(g, w, h, '#141416'); says(g, 'LINDA', w * 0.72, h * 0.45, w * 0.36, 'plain', h * 0.52, '#c9c9c6'); (g.strokeStyle = '#b5b5b2'), (g.lineWidth = 4); for (const x of [0.08, 0.17, 0.44]) { const a = w * x, s = h * 0.44; g.strokeRect(a, h * 0.24, s, s), g.beginPath(), g.moveTo(a + s / 3, h * 0.24), g.lineTo(a + s / 3, h * 0.68), g.moveTo(a + (s * 2) / 3, h * 0.24), g.lineTo(a + (s * 2) / 3, h * 0.68), g.stroke(); } };

const up = [1, 2, 3, 4, 5, 6], Y = (k) => 4.7 + 3 * (k - 1);
const block = {
  name: 'tsaldari-h5 arcade', at: AT, seed: 4499, levels: 7, gf: 4.7, fh: 3, back: 0, first: 2, sun: true, paint: WALL, slab: [0.24, SLAB], worn: { N: 0.35, W: 0.35 },
  flats: { rail: 'bars', iron: IRON, cloth: GREEN, stripes: false },
  ring: [[-39.5, -37.8, 2], [-40.8, -40.2, 1], [-32.5, -44.7, 2], [-14.8, -12.7, 2], [9.4, -26, 0], [15.6, -14.8, 0], [11.8, -12.7, 0], [14.5, -8.2, 1], [-14, 7.7, 1], [-16.3, 3.4, 1], [-20.1, 5.5, 2], [-43.2, -35.7, 1]],
  frames: { N: { wall: 7 }, W: { wall: 8 }, B: { wall: 9 }, S: { wall: 10 }, R: { wall: 1 }, Q: { wall: 11 }, A: { wall: 7, from: [10.8, -4.9], to: [32.55, -4.9] }, cafe: { wall: 7, from: [10.8, 0], to: [10.8, -4.9] }, end: { wall: 7, from: [32.55, -4.9], to: [32.55, 0] } },
  storeys: { 7: [[3.7, 'blind'], [8.7, 'flats'], [10.7, 'blind'], [15.2, 'flats'], [18.1, 'blind'], [22.6, 'flats'], [25.6, 'blind'], [29.7, 'flats'], [32.55, 'blind']], 8: [[4.88, 'blind']], 9: [[4.36, 'blind']] },
  plain: [['N', 0, 10.8, -0.8, 4.7, 0, PILLAR], ['W', 0, null, -0.8, 4.7, 0, PILLAR], ['B', 0, null, -0.8, 4.7, 0, PILLAR], ['S', 0, null, -0.8, 4.7, 0, PILLAR], ['R', 0, null, -0.8, 4.7, 0, PILLAR], ['Q', 0, null, -0.8, 4.7, 0, PILLAR],
    ['A', 0, null, -0.8, 4.7, 0, 0x4a4540], ['cafe', 0, null, -0.8, 4.7, 0, 0x5a4a3c], ['end', 0, null, -0.8, 4.7, 0, 0x6d665b]],
  panes: [
    ...up.flatMap((k) => [[0.6, 3.6], [8.75, 10.65], [15.3, 18], [22.7, 25.5], [29.8, 32.4]].map(([a, z]) => ['N', a, z, Y(k), Y(k) + 2.98, 0.04, WINDOW, 0, 1, k])),
    ...up.map((k) => ['B', 1.7, 4.2, Y(k), Y(k) + 2.98, 0.04, WINDOW, 0, 1, k]),
    ['N', 1.3, 7.3, 0.7, 1.95, 0.05, BIG, CAFE, 4], ['N', 8.2, 9.95, 0, 2.3, 0.05, DOOR], ['W', 0.4, 4, 0.8, 2.6, 0.05, BIG, CAFE, 3], ['B', 0.6, 3.6, 0.1, 2.7, 0.05, BIG, CAFE, 2],
    ['A', 4.8, 8, 0.1, 2.8, 0.05, BIG, MARKET, 2], ['A', 8.9, 10.6, 0, 2.6, 0.05, DOOR],
  ],
  boxes: [
    ...[[10.85, 11.5], [17, 17.7], [21.2, 21.9], [28.5, 29.2], [31.4, 32.2]].map(([a, z]) => ['N', a, z, -0.8, 4.7, -0.7, 0, PILLAR]), ['N', 10.8, 32.55, 4.3, 4.7, -0.35, 0, WALL],
    ['N', 0, 0.7, -0.8, 4.7, 0, 0.06, 0xc9c5bc], ['N', 1.3, 7.4, -0.8, 0.7, 0, 0.07, BLACK], ['W', 0.2, 4.1, -0.8, 0.8, 0, 0.07, BLACK],
    // the balustrade runs on past the bays of the storeys above, so it cannot be left to the game's own balconies
    ['N', 3.4, 29, 4.68, 4.92, 0, 1.2, SLAB], ['N', 3.4, 29, 5.62, 5.74, 1.04, 1.22, SLAB], ['N', 3.4, 3.52, 4.92, 5.62, 0, 1.18, SLAB], ['N', 28.88, 29, 4.92, 5.62, 0, 1.18, SLAB],
    ['N', -0.5, 32.55, 22.7, 22.92, 0, 0.75, SLAB], ['W', 0, 4.88, 22.71, 22.91, 0, 0.5, SLAB], ['B', 0, 4.36, 22.7, 22.92, 0, 0.5, SLAB],
  ],
  floors: [['N', [[10.8, 0], [32.55, 0], [32.55, -4.9], [10.8, -4.9]], 4.66, false, 0x8a8175]],
  cloths: [['N', 10.9, 15, 16.4, 1.7, 1.1, GREEN], ['N', 10.9, 15, 22.4, 1.4, 0.6, GREEN], ['N', 18.3, 22.4, 22.4, 1.4, 0.8, GREEN], ['N', 25.8, 29.5, 22.4, 1.4, 0.6, GREEN]],
  boards: [
    ['N', 1.3, 10.6, 2.35, 4.45, 0.3, 'tsaldari-h5 slats', 0.05], ['N', 1.3, 7.4, 1.95, 2.35, 0.3, 'tsaldari-h5 valance', 0.05],
    ['N', 7.4, 8.1, 0, 2.35, 0.09, 'tsaldari-h5 beans'], ['N', 10, 10.75, 0, 2.35, 0.09, 'tsaldari-h5 beans'], ['N', 0.02, 0.68, 0, 2.7, 0.09, 'tsaldari-h5 tree'], ['W', 4.2, 4.86, 0, 2.7, 0.06, 'tsaldari-h5 tree'],
    ...[0, 1, 2, 3].map((k) => ['N', 3.4 + 6.4 * k, 9.8 + 6.4 * k, 4.92, 5.62, 1.2, 'tsaldari-h5 balusters']),
    ['A', 1.1, 4.5, 2.9, 3.8, 0.1, 'tsaldari-h5 red', 0.15], ['A', 1.1, 4.5, 0, 2.8, 0.06, 'tsaldari-h5 shutter'], ['A', 4.7, 8.2, 2.9, 3.9, 0.1, 'tsaldari-h5 grocer', 0.2],
    ['A', 11.9, 20.2, 2.8, 4, 0.1, 'tsaldari-h5 linda', 0.15], ['A', 12, 14.7, 0, 2.7, 0.06, 'tsaldari-h5 shutter'], ['A', 14.9, 17.6, 0, 2.7, 0.06, 'tsaldari-h5 shutter'], ['A', 17.8, 20.1, 0, 2.7, 0.06, 'tsaldari-h5 shutter'], ['A', 20.4, 21.7, 0, 2.7, 0.06, 'tsaldari-h5 shutter'],
  ],
  pictures: {
    'tsaldari-h5 slats': [698, 158, slats], 'tsaldari-h5 valance': [610, 40, valance], 'tsaldari-h5 beans': [70, 235, beans], 'tsaldari-h5 tree': [80, 320, coffeeTree], 'tsaldari-h5 balusters': [640, 70, balusters],
    'tsaldari-h5 shutter': [290, 270, shutter], 'tsaldari-h5 linda': [664, 96, linda], 'tsaldari-h5 red': [306, 81, unread], 'tsaldari-h5 grocer': plate(315, 90, '#4b4a48', [['ΠΑΝΤΟΠΩΛΕΙΟ', 0.36, 'plain', 32, '#d6cfc2']]),
  },
  glows: [['N', 4.4, 1.2, 3.4, 2.8, 1.6, 1], ['A', 6.4, 1.3, 3, 2.4, 1.9, 1.2]],
  rails: [['N', 0.5, 15.8, 0, 0.95, 3.3, 'bars', 0x141816], ['N', 21.8, 25, 0, 0.95, 3.3, 'bars', 0x141816]],
  street: [['clear', 'N', 12.7, 2.5, 2, 'tree'], ['plane', 'N', 11.2, 2.6, 0.7], ['plane', 'N', 15, 2.6, 0.75], ['plane', 'N', 21.3, 2.6, 1.4]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '12_24': { 4499: block } };
