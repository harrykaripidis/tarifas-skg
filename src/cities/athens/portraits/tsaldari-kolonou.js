// Παναγή Τσαλδάρη with Κολωνού. Measured on Mapillary 1286668205499207, 628415425527486 and 635110131502159 (August 2022), 583748493569911 (March 2023),
// and on 3136353176619523, 561070771971718 and 360302579477564 (April 2022) for the side of Κολωνού.
// The three offices stand on arcades: their ground floors are inner walls on frames of their own, and pillars in the line of the storeys above.
import { BIG, CLOTHES, DOOR, OFFICE, ground, says } from './draw.js';

const AT = [-1041, -702];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const shade = (g, x, y, w, h, a, b) => { const f = g.createLinearGradient(x, y, x + w * 0.4, y + h); f.addColorStop(0, a), f.addColorStop(1, b), (g.fillStyle = f), g.fillRect(x, y, w, h); };
const slats = (g, x, y, w, h, col, dark, step = 6) => { (g.fillStyle = col), g.fillRect(x, y, w, h), (g.fillStyle = dark); for (let k = 2; k < h; k += step) g.fillRect(x, y + k, w, 2); };
/** Writing that nobody can read: fat letters with an outline, or with a thin stroke a quick tag. */
const scrawl = (g, x, y, w, h, col, line, seed, thick = 0.16) => {
  const r = dice(seed * 7919), fat = thick > 0.12; for (let k = 0; k < 4; k++) r(); (g.lineCap = g.lineJoin = 'round');
  if (!fat) {
    (g.strokeStyle = col), (g.lineWidth = Math.max(2, h * 0.05)), g.beginPath(), g.moveTo(x, y + h * (0.3 + 0.4 * r())); const n = Math.max(4, Math.round((w / h) * 4));
    for (let k = 1; k <= n; k++) { const q = x + (w * (k - 0.6 * r())) / n; k % 3 ? g.lineTo(q, y + h * (k % 2 ? 0.05 + 0.25 * r() : 0.7 + 0.3 * r())) : g.quadraticCurveTo(q + h * 0.2, y + h * r(), q - h * 0.1, y + h * (0.3 + 0.5 * r())); } g.stroke(); return;
  }
  const n = Math.max(2, Math.round((w / h) * 1.5)), b = w / n;
  for (let k = 0; k < n; k++) {
    const c = x + b * (k + 0.5), m = y + h * 0.5, turn = r() * 6; g.beginPath();
    for (let i = 0; i <= 9; i++) { const t = turn + (i % 9) * 0.698, d = i % 9 ? 0.72 + 0.28 * Math.sin(i * 2.4 + seed + k * 2) : 0.8, q = [c + Math.cos(t) * b * 0.62 * d, m + Math.sin(t) * h * 0.5 * d]; i ? g.lineTo(...q) : g.moveTo(...q); }
    (g.fillStyle = col), g.fill(), (g.strokeStyle = line), (g.lineWidth = h * 0.075), g.stroke();
    g.beginPath(), g.moveTo(c - b * 0.15, m - h * 0.12), g.lineTo(c + b * 0.12, m - h * (0.2 * r())), g.moveTo(c - b * 0.1, m + h * 0.16), g.lineTo(c + b * 0.16, m + h * 0.1), (g.lineWidth = h * 0.05), g.stroke();
  }
};
/** Clothes on a dummy without a head, as they stand in the wholesale shops. */
const doll = (g, x, y, s, col) => {
  const at = (a, b) => [x + s * a, y + s * b], fill = (c, ...q) => { (g.fillStyle = c), g.beginPath(), q.forEach((v, k) => (k ? g.lineTo(...at(...v)) : g.moveTo(...at(...v)))), g.closePath(), g.fill(); };
  fill('#8f877c', [-0.03, 0], [0.03, 0], [0.04, 0.1], [-0.04, 0.1]), fill('#57565c', [-0.11, 0.5], [0.11, 0.5], [0.12, 0.98], [0.03, 0.98], [0, 0.6], [-0.03, 0.98], [-0.12, 0.98]);
  fill(col, [-0.06, 0.07], [0.06, 0.07], [0.17, 0.13], [0.22, 0.45], [0.15, 0.46], [0.12, 0.27], [0.13, 0.56], [-0.13, 0.56], [-0.12, 0.27], [-0.15, 0.46], [-0.22, 0.45], [-0.17, 0.13]), fill('rgba(0,0,0,.22)', [0.02, 0.08], [0.17, 0.13], [0.13, 0.56], [0.03, 0.56]);
};

const tag = (back, a, b, seed) => (g, w, h) => { ground(g, w, h, back), shade(g, 0, 0, w, h, 'rgba(60,45,35,0)', 'rgba(60,45,35,.35)'), scrawl(g, 5, h * 0.12, w - 10, h * 0.3, a, a, seed, 0.09), scrawl(g, 4, h * 0.52, w - 8, h * 0.34, b, b, seed + 3, 0.1); };

const WHITE = 0xefece5, MARBLE = 0xc4b8a5, SOFFIT = 0xb9b2a6, INNER = 0x6f625a, IRON = 0x2b2d2c;
/** Rows of office windows: one pane for a group, storey by storey. */
const rows = (front, groups, gf, fh, n, low, high) => Array.from({ length: n }, (_, k) => groups.map(([a, z, m]) => [front, a, z, gf + fh * k + low, gf + fh * k + high, 0.04, BIG, OFFICE, m, k + 1])).flat();
/** Air conditioners under the windows: [front, storey, u …] */
const cold = (gf, fh, list) => list.flatMap(([front, k, ...us]) => us.map((u) => [front, u, u + 0.8, gf + fh * (k - 1) + 0.35, gf + fh * (k - 1) + 0.9, 0.02, 0.4, 0xd3d1c9]));

function athens(g, w, h) {
  const m = w / 11.6, Y = (y) => h - y * m; ground(g, w, h, '#2a2524');
  for (const [a, z] of [[0.3, 3.7], [7.2, 11.4]]) {
    shade(g, a * m, Y(3.9), (z - a) * m, 3.6 * m, '#77706d', '#2c2827'), (g.fillStyle = 'rgba(225,220,212,.3)'); for (let x = a + 0.2; x < z - 0.8; x += 0.3) g.fillRect(x * m, Y(3.8), m * 0.12, 3 * m);
    for (let x = a + 0.7, k = 0; x < z - 0.2; x += 0.85, k++) doll(g, x * m, Y(2.05), m * 1.5, ['#b9443d', '#d8d4cb', '#46607c', '#1c1d20'][k % 4]);
    (g.fillStyle = '#16171a'), g.fillRect(((a + z) / 2) * m - 2, Y(3.9), 4, 3.6 * m);
  }
  (g.fillStyle = '#141415'), g.fillRect(3.7 * m, 0, 3.5 * m, h), slats(g, 4 * m, Y(2.9), 2.9 * m, 2.9 * m, '#5d5652', '#3d3835');
  says(g, 'ΧΟΝΔΡΙΚΗ ΠΩΛΗΣΗ', 5.45 * m, Y(4.15), 3.3 * m, 'plain', m * 0.32, '#d9d5cd'), (g.strokeStyle = '#d9d5cd'), (g.lineWidth = 2), g.strokeRect(4.1 * m, Y(3.82), 2.7 * m, 0.76 * m), says(g, 'ATHENS', 5.45 * m, Y(3.43), 2.3 * m, 'plain', m * 0.52, '#f0ede6', 800);
}
function cafe(g, w, h) {
  const m = w / 7, Y = (y) => h - y * m; ground(g, w, h, '#17191a'), shade(g, 0.2 * m, Y(3.9), 3.1 * m, 3 * m, '#5a625d', '#20211f'), shade(g, 3.6 * m, Y(2.7), 3 * m, 2.6 * m, '#6a6845', '#23241f');
  (g.fillStyle = '#101112'); for (const x of [1.2, 2.3, 4.6, 5.6]) g.fillRect(x * m, Y(3.9), 5, 3.7 * m);
  (g.fillStyle = '#0c0d0e'), g.fillRect(3.4 * m, Y(4.4), 3.4 * m, 1.7 * m), says(g, 'Natural', 5.1 * m, Y(3.85), 3 * m, 'plain', m * 0.62, '#e9e6dd', 500), says(g, 'Café', 5.1 * m, Y(3.2), 3 * m, 'plain', m * 0.62, '#e9e6dd', 500);
  for (const x of [0.8, 2.6, 4.2, 6]) (g.fillStyle = '#e8e4d8'), g.beginPath(), g.arc(x * m, Y(1.75), m * 0.33, 0, 7), g.fill(), (g.fillStyle = '#d9a532'), g.beginPath(), g.arc(x * m, Y(1.72), m * 0.17, 0, 7), g.fill();
  (g.fillStyle = '#9a4a26'), g.fillRect(0, Y(0.5), w, m * 0.5); const r = dice(9); for (let k = 0; k < 90; k++) (g.fillStyle = ['#3c5a2c', '#557a38', '#2c4423'][k % 3]), g.fillRect(w * r(), Y(0.45 + 0.4 * r()), 10, 7);
}
function girl(g, w, h) {
  ground(g, w, h, '#4a4040'), (g.fillStyle = '#c993a0'), g.fillRect(4, h * 0.06, w - 8, h * 0.36);
  says(g, 'TOP', w / 2, h * 0.16, w * 0.7, 'plain', h * 0.13, '#f3e6e4', 800), says(g, 'GIRL', w / 2, h * 0.31, w * 0.8, 'plain', h * 0.13, '#f3e6e4', 800);
  slats(g, 4, h * 0.46, w - 8, h * 0.54, '#c23a80', '#8f2459', 7), says(g, 'TOP GIRL', w / 2, h * 0.68, w * 0.86, 'plain', h * 0.09, '#f1c33c', 800);
}
function snack(g, w, h) {
  ground(g, w, h, '#3b3733'), (g.fillStyle = '#1d1b19'), g.fillRect(0, h * 0.2, w, h * 0.14); (g.fillStyle = '#e0b53a'); for (let x = 10; x < w - 14; x += 13) g.fillRect(x, h * 0.24, 8, h * 0.055);
  slats(g, 4, h * 0.38, w - 8, h * 0.62, '#4d7f8c', '#345a66', 7), scrawl(g, 12, h * 0.5, w - 24, h * 0.34, '#7fc04a', '#c4362f', 31, 0.2);
}
const shutter = (g, w, h) => { slats(g, 0, 0, w, h, '#6b615a', '#4a423d', 7), scrawl(g, 8, h * 0.42, w - 16, h * 0.32, '#8e2c2a', '#8e2c2a', 12, 0.1); };

const white = {
  name: 'tsaldari-kolonou white', at: AT, seed: 30336, levels: 7, gf: 5.6, fh: 3.15, back: 0, first: 9, paint: WHITE, slab: [0.2, 0xd6d1c6],
  ring: [[-27, 31.4, 1], [-23.8, 29.7, 1], [-26.2, 25.3, 1], [0, 10.9, 1], [2.2, 14.9, 1], [5.9, 12.9, 1], [10.2, 20.7, 0], [-1.2, 26.9, 0], [-0.5, 28, 0], [-11.4, 34, 2], [-14.3, 28.7, 2], [-19.6, 31.6, 2], [-16.7, 36.9, 0], [-22.3, 39.9, 1]],
  frames: { N: { wall: 2 }, C: { wall: 3 }, D: { wall: 4 }, K: { wall: 5 }, S: { wall: 1 }, A: { wall: 2, from: [-4.15, -5.6], to: [29.9, -5.6] }, end: { wall: 2, from: [29.9, -5.6], to: [29.9, 0] } },
  storeys: { 1: [[5.02, 'blind']], 2: [[29.9, 'blind']], 3: [[4.62, 'blind']], 4: [[4.15, 'blind']], 5: [[8.87, 'blind']] },
  worn: 0.08,
  plain: [['A', 0, null, -0.8, 5.6, 0, INNER], ['end', 0, null, -0.8, 5.6, 0, MARBLE], ['K', 0, 7.87, -0.8, 5.6, 0, MARBLE, 0.5], ['S', 0, null, -0.8, 5.6, 0, MARBLE]],
  panes: [...rows('N', [[0.6, 7.4, 4], [7.8, 14.7, 4], [15.1, 22, 4], [22.4, 29.3, 4]], 5.6, 3.15, 6, 0.95, 2.65), ...rows('D', [[1.2, 3.8, 2]], 5.6, 3.15, 6, 0.95, 2.65), ...rows('K', [[0.6, 7.6, 4]], 5.6, 3.15, 6, 0.95, 2.65),
    ['A', 18.8, 21.5, 0, 3.2, 0.05, DOOR], ['A', 25.7, 28.5, 0.1, 2.7, 0.05, BIG, CLOTHES, 2]],
  boxes: [
    ...[[0, 0.95], [3.3, 4.2], [9.7, 10.55], [20, 21.1], [29, 29.88]].map(([a, z]) => ['N', a, z, -0.8, 5.58, -0.9, 0, MARBLE]), ['D', 0, 0.9, -0.8, 5.58, -0.9, 0, MARBLE],
    ['A', 25.6, 28.6, 2.9, 4.4, 0, 0.12, 0xb3a48c], ['A', 18.6, 21.6, 3.6, 4.3, 0, 0.4, 0xc9c5bc], ['N', 0, 29.9, 24.3, 24.75, -0.3, 0.06, WHITE],
    ...cold(5.6, 3.15, [['N', 1, 24.4, 27.9], ['N', 2, 3.2, 12.8, 25.2], ['N', 3, 1.5, 5.9, 18.1, 28], ['N', 4, 1.3, 9.6, 20.5], ['N', 5, 4.4, 16.2, 26.6], ['D', 3, 1.6, 2.7], ['D', 5, 2.7], ['K', 2, 1.5, 4], ['K', 4, 5.8], ['K', 5, 3]]),
    ['K', 1.2, 2.1, 3, 3.7, 0, 0.4, 0xd3d1c9], ['K', 2.6, 3.5, 3, 3.7, 0, 0.4, 0xd3d1c9],
  ],
  floors: [['N', [[0, 0], [29.9, 0], [29.9, -5.65], [0, -5.65]], 5.58, false, SOFFIT], ['N', [[-4.15, -4.6], [0, -4.6], [0, -5.65], [-4.15, -5.65]], 5.58, false, SOFFIT]],
  cloths: [['K', 0.5, 6.8, 5.2, 1.6, 0.8, 0xcfc8b8]],
  rails: [['N', 1, 9, -0.1, 0.95, 1.7, 'bars', IRON], ['N', 10, 19, -0.1, 0.95, 1.7, 'bars', IRON], ['N', 20.5, 29, -0.1, 0.95, 1.7, 'bars', IRON]],
  boards: [['A', 0.1, 11.6, 0, 4.5, 0.06, 'athens', 0.12], ['A', 11.65, 18.55, 0, 4.5, 0.06, 'cafe', 0.35], ['A', 22, 24.2, 0, 3.6, 0.06, 'shutter'], ['A', 28.75, 31.35, 0, 4.5, 0.06, 'girl', 0.08], ['A', 31.45, 33.95, 0, 4, 0.06, 'snack', 0.08],
    ['K', 0.6, 6.7, 0, 2.9, 0.06, 'shutter'], ['N', 0.04, 0.91, 0.5, 2.3, 0.03, 'tagA'], ['N', 9.74, 10.51, 0.5, 2.3, 0.03, 'tagB'], ['N', 20.1, 21, 0.4, 2.2, 0.03, 'tagA'], ['D', 0.05, 0.85, 0.5, 2.3, 0.03, 'tagB']],
  pictures: { athens: [690, 268, athens], cafe: [483, 315, cafe], girl: [230, 398, girl], snack: [225, 360, snack], shutter: [180, 200, shutter], tagA: [70, 140, tag('#bfb3a0', '#26262a', '#2f8c8c', 7)], tagB: [70, 140, tag('#bfb3a0', '#b32c34', '#3a8f8a', 21)] },
  glows: [['A', 15.1, 1.4, 3, 3, 2.4, 1.2]],
  street: [['clear', 'N', 19.3, 1.2, 1.5, 'tree'], ['orange', 'N', 12, 1.1, 0.8], ['mulberry', 'N', 16, 1.1, 1.3], ['mulberry', 'N', 26, 1.1, 1]],
};

const fashion = (g, w, h) => {
  const m = w / 14; ground(g, w, h, '#1b1a1b'), shade(g, 0, h * 0.34, w, h * 0.6, '#4b4648', '#1e1c1d');
  for (let k = 0; k < 17; k++) if (k % 6 !== 5) doll(g, (0.6 + k * 0.8) * m, h * 0.48, h * 0.36, ['#8f3a4c', '#bfb8ae', '#5c4a6e', '#7a7470', '#96653c'][k % 5]);
  (g.fillStyle = '#0f0f10'); for (let k = 0; k <= 5; k++) g.fillRect((w * k) / 5 - 3, h * 0.32, 6, h * 0.68); g.fillRect(0, 0, w, h * 0.32);
  says(g, 'In Fashion', w * 0.5, h * 0.12, w * 0.3, 'brush', h * 0.17, '#ded9cf'), says(g, 'ΧΟΝΔΡΙΚΟ ΕΜΠΟΡΙΟ', w * 0.5, h * 0.255, w * 0.3, 'plain', h * 0.085, '#ded9cf');
  (g.fillStyle = '#cfcac0'); for (const x of [0.16, 0.8]) for (let k = 0; k < 4; k++) g.fillRect(w * x + (k % 2) * 14, h * (0.06 + 0.12 * (k >> 1)), 11, h * 0.08);
};
const HOTEL = 0xe6d8bf, BAND = 0x9c8f80;
const seven = [0, 1, 2, 3, 4, 5, 6].map((k) => 5.3 + 2.85 * k);
const ribbon = {
  name: 'tsaldari-kolonou ribbon', at: AT, seed: 4498, levels: 8, gf: 5.3, fh: 2.85, back: 0, first: 1, paint: 0xebe8e0, slab: [0.2, 0xdedad0],
  ring: [[-22.3, -60.9, 1], [-23.1, -62.3, 1], [7.5, -79.5, 2], [19.7, -58, 2], [7.4, -51.1, 2], [12.3, -42.5, 2], [15.2, -44.1, 0], [24.9, -26.8, 1], [3.3, -14.7, 1], [1.2, -18.3, 1], [-1.2, -16.9, 1], [-13.2, -38.05, 1], [-25.2, -59.2, 1]], // the long wall in two halves: nothing may be 20 m from a corner of the ring
  frames: { B: { wall: 1 }, T: { wall: 7 }, P: { wall: 8 }, Q: { wall: 9 }, R: { wall: 11, from: [0, 0], to: [48.68, 0] }, I: { wall: 7, from: [0, -4.17], to: [24.8, -4.17] }, J: { wall: 11, from: [0, -2.84], to: [48.68, -2.84] }, east: { wall: 7, from: [24.8, -4.17], to: [24.8, 0] }, north: { wall: 11, from: [0, 0], to: [0, -2.84] }, Z: { wall: 0 }, Y: { wall: 12 } },
  storeys: { 0: [[1.63, 'blind']], 7: [[19.4, 'blind'], [24.82, 'flats', { rail: 'ornate', cloth: false, tint: HOTEL }]], 8: [[4.14, 'blind']], 9: [[2.84, 'blind']], 10: [[24.32, 'blind']], 11: [[24.32, 'blind']], 12: [[3.3, 'blind']] },
  plain: [['I', 0, null, -0.8, 5.3, 0, 0x5d564f], ['J', 0, null, -0.8, 5.3, 0, 0x8d8375], ['east', 0, null, -0.8, 5.3, 0, HOTEL], ['north', 0, null, -0.8, 5.3, 0, MARBLE], ['B', 0, null, -0.8, 5.3, 0, 0xb9b2a4], ['Z', 0, null, -0.8, 5.3, 0, 0xb9b2a4], ['Y', 0, null, -0.8, 5.3, 0, 0xb9b2a4]],
  panes: [...rows('T', [[0.3, 6.5, 6], [6.7, 12.9, 6], [13.1, 19.2, 6]], 5.3, 2.85, 7, 1, 2.55), ...rows('R', [[2, 11, 6], [11.3, 20.3, 6], [20.6, 29.6, 6], [29.9, 38.9, 6], [39.6, 47.6, 6]], 5.3, 2.85, 7, 1, 2.55),
    ['J', 24, 27.4, 0, 3.6, 0.05, DOOR], ['J', 17.2, 22.6, 0.1, 3.2, 0.05, BIG, CLOTHES, 3], ['J', 28.2, 32.6, 0.1, 3.4, 0.05, BIG, OFFICE, 3], ['I', 20, 24.2, 0, 3, 0.05, BIG, OFFICE, 2]],
  boxes: [
    ...seven.flatMap((y) => [['T', 0.1, 19.4, y + 2.57, y + 2.83, 0, 0.1, BAND], ['R', 0.2, 48.5, y + 2.57, y + 2.83, 0, 0.1, BAND]]), ['R', 39.1, 39.4, 5.3, 25.25, 0, 0.25, 0xebe8e0],
    ...[[0, 0.7], [6, 7.3], [12.5, 13.9], [18.7, 19.8]].map(([a, z]) => ['T', a, z, -0.8, 5.28, -0.9, 0, MARBLE]), ['R', 41.6, 42.4, -0.8, 5.28, -0.8, 0, MARBLE], ['R', 47.9, 48.66, -0.8, 5.28, -0.8, 0, MARBLE],
  ],
  floors: [['T', [[0, 0], [24.8, 0], [24.8, -4.2], [0, -4.2]], 5.28, false, SOFFIT], ['R', [[0, 0], [48.68, 0], [48.68, -2.88], [0, -2.88]], 5.28, false, 0x9f968a]],
  rails: [['T', 1.5, 9, -0.1, 0.95, 1.7, 'bars', IRON], ['T', 10.5, 19, -0.1, 0.95, 1.7, 'bars', IRON]],
  boards: [['I', 0.3, 14.3, 0, 4.2, 0.06, 'fashion', 0.2], ['J', 33.6, 47.6, 0, 4.2, 0.06, 'fashion', 0.2], ['T', 6.2, 7.1, 0.4, 2.2, 0.03, 'tag'], ['T', 12.75, 13.65, 0.4, 2.2, 0.03, 'tag']],
  pictures: { fashion: [690, 207, fashion], tag: [70, 140, tag('#bfb3a0', '#33333a', '#a63a3a', 44)] },
  street: [['clear', 'T', 15.5, 1.2, 2, 'tree'], ['mulberry', 'T', 15.5, 1.1, 1.1], ['clear', 'R', 10, 1.3, 2, 'tree'], ['mulberry', 'R', 10, 1.1, 1], ['clear', 'R', 44, 1.3, 2, 'tree'], ['mulberry', 'R', 44, 1.1, 0.8]],
};

const BRICK = 0xb59c7c, ROSY = 0xa08a78;
function bags(g, w, h) {
  const m = w / 9.15, Y = (y) => h - y * m; ground(g, w, h, '#b59c7c'), (g.fillStyle = 'rgba(80,60,45,.35)'); for (let y = 0; y < h; y += 13) { g.fillRect(0, y, w, 1.5); for (let x = (y / 13) % 2 ? 0 : 14; x < w; x += 28) g.fillRect(x, y, 1.5, 13); }
  shade(g, 0, 0, w, m * 1.1, 'rgba(25,20,18,.8)', 'rgba(25,20,18,.45)');
  for (const x of [0.3, 3.2]) {
    (g.strokeStyle = '#8b7259'), (g.lineWidth = 4), g.beginPath(), g.arc((x + 1.25) * m, Y(3), m * 0.95, Math.PI, 0), g.stroke();
    shade(g, x * m, Y(2.75), 2.4 * m, 2.2 * m, '#3e4644', '#17191a'); const r = dice(x * 10 + 3); for (let k = 0; k < 24; k++) (g.fillStyle = ['#a8322f', '#1c1c1e', '#7a5636', '#c9b48f', '#436a58'][k % 5]), g.fillRect((x + 0.15 + (k % 8) * 0.27) * m, Y(2.25 - 0.6 * (k >> 3) + 0.08 * r()), m * 0.2, m * 0.32);
    (g.fillStyle = '#d8d4ca'), g.fillRect(x * m, Y(0.55), 2.4 * m, m * 0.35), (g.fillStyle = '#5a5d5c'), g.fillRect((x - 0.12) * m, Y(3.02), 2.65 * m, m * 0.3);
  }
  scrawl(g, 5.75 * m, Y(2), 1.6 * m, 1.35 * m, '#a9a9a6', '#26282a', 17, 0.17), scrawl(g, 7.35 * m, Y(1.9), 1.7 * m, 0.9 * m, '#37a58c', '#1c4f45', 23, 0.15);
  (g.fillStyle = '#4c5b54'), g.beginPath(), g.ellipse(7.75 * m, Y(2.85), m * 0.85, m * 0.48, 0, 0, 7), g.fill(), (g.fillStyle = '#cfcac0'), g.beginPath(), g.ellipse(7.75 * m, Y(2.85), m * 0.7, m * 0.37, 0, 0, 7), g.fill(), scrawl(g, 7.3 * m, Y(3.03), 0.9 * m, 0.34 * m, '#b8342b', '#b8342b', 5, 0.2);
}
const exports_ = (g, w, h) => { slats(g, 0, 0, w, h, '#3a322d', '#26201d', 8), says(g, 'EXPORT', w * 0.45, h * 0.3, w * 0.5, 'plain', h * 0.42, '#b9a88e', 800), says(g, 'ACCESSORIES', w * 0.58, h * 0.74, w * 0.7, 'plain', h * 0.34, '#b9a88e'); };
const five = [0, 1, 2, 3, 4].map((k) => 5.6 + 3.2 * k);
const bays = [3.5, 6.8, 10.1, 13.4, 16.7, 20, 23.3];
const brown = {
  name: 'tsaldari-kolonou brown', at: AT, seed: 31278, levels: 6, gf: 5.6, fh: 3.2, back: 0, first: 9, paint: ROSY, slab: [0.2, 0x8f7b6a], worn: 0.45,
  ring: [[-47.8, -16, 2], [-31.9, -25.1, 0], [-26.9, -16.4, 2], [-30.5, -14.3, 2], [-28, -10, 2], [-24.4, -12, 2], [-26.5, -15.6, 0], [-16.3, -21.4, 1], [-9.6, -9.6, 1], [-12.5, -7.9, 1], [-9.8, -3.3, 1], [-33, 9.7, 2]],
  frames: { M: { wall: 7 }, O: { wall: 8 }, X: { wall: 9 }, V: { wall: 10 }, I: { wall: 10, from: [3.2, -5.34], to: [26.62, -5.34] }, west: { wall: 10, from: [3.2, 0], to: [3.2, -5.34] }, back: { wall: 7, from: [0, -3.33], to: [4.4, -3.33] }, side: { wall: 7, from: [4.4, -3.33], to: [4.4, 0] } },
  storeys: { 7: [[13.6, 'blind']], 8: [[3.33, 'blind', { tint: 0xcbbfae }]], 9: [[5.34, 'blind', { tint: 0xcbbfae }]], 10: [[3.2, 'blind', { tint: 0xd8c17a }], [26.62, 'blind']] },
  plain: [['M', 4.4, null, -0.8, 5.6, 0, BRICK], ['V', 0, 3.2, -0.8, 5.6, 0, 0xb9a66c], ['I', 0, null, -0.8, 5.6, 0, 0x8a7867], ['west', 0, null, -0.8, 5.6, 0, 0xd0c8ba], ['back', 0, null, -0.8, 5.6, 0, 0x8a7867], ['side', 0, null, -0.8, 5.6, 0, BRICK]],
  panes: [...rows('V', bays.map((u) => [u, u + 3, 2]), 5.6, 3.2, 5, 1.1, 2.85), ...rows('M', [[0.4, 4.5, 2], [4.9, 9, 2], [9.3, 13.3, 2]], 5.6, 3.2, 5, 1.1, 2.85),
    ['V', 0.7, 2.3, 6.6, 8.6, 0.04, DOOR], ['V', 0.7, 2.3, 10, 12, 0.04, DOOR], ['I', 2.4, 5, 0, 3.2, 0.05, DOOR], ['I', 11.8, 15.6, 0.1, 3.3, 0.05, BIG, OFFICE, 2], ['I', 16.4, 19.4, 0.1, 3.3, 0.05, BIG, CLOTHES, 2], ['I', 20.2, 22.8, 0.1, 3.3, 0.05, BIG, CLOTHES, 2]],
  boxes: [
    ...five.flatMap((y) => [['V', 3.2, 26.6, y + 0.9, y + 1.05, 0, 0.16, 0x7f6c5d], ['M', 0, 13.6, y + 0.9, y + 1.05, 0, 0.16, 0x7f6c5d]]),
    ...bays.map((u) => ['V', u - 0.28, u - 0.02, 5.6, 21.6, 0, 0.2, 0xb29c88]), ...[4.6, 9.05].map((u) => ['M', u, u + 0.2, 5.6, 21.6, 0, 0.2, 0xb29c88]),
    ...[[3.25, 3.9], [10, 10.9], [18, 18.9], [25.7, 26.6]].map(([a, z]) => ['V', a, z, -0.8, 5.58, -0.9, 0, 0xcbbfae]), ['M', 0, 0.9, -0.8, 5.58, -0.9, 0, 0xcbbfae], ['M', 4.42, 5.3, -0.8, 5.58, 0, 0.12, 0xb9a48c],
    ...cold(5.6, 3.2, [['V', 1, 4, 7.4, 14.2, 18], ['V', 2, 4.2, 5.4, 8.8, 13.9, 17.5, 20.4], ['V', 3, 5.2, 10.5, 15.2, 21.8, 24], ['V', 4, 3.8, 12, 17.1, 24.6], ['V', 5, 7, 14.5, 20.6], ['M', 1, 1, 5.4], ['M', 2, 1.4, 6.2, 11], ['M', 3, 3.2, 5.4, 9.8], ['M', 4, 7.4]]),
    ['M', 10.7, 11.5, 3.6, 4.5, 0.08, 0.45, 0xc9c6bd], ['M', 12.4, 13.2, 3.6, 4.5, 0.08, 0.45, 0xc9c6bd],
  ],
  floors: [['V', [[3.2, 0], [26.62, 0], [26.62, -5.4], [3.2, -5.4]], 5.58, false, SOFFIT], ['M', [[0, 0], [4.4, 0], [4.4, -3.38], [0, -3.38]], 5.58, false, SOFFIT]],
  cloths: [['M', 5.4, 10.3, 5.5, 1.3, 0.5, 0xc8bfae]],
  rails: [['V', 4, 14, -0.1, 0.95, 1.7, 'bars', IRON], ['V', 15.5, 25.5, -0.1, 0.95, 1.7, 'bars', IRON]],
  boards: [['M', 5.35, 13.55, 0, 5, 0.06, 'bags', 0.1], ['I', 10.4, 15.8, 3.6, 4.7, 0.08, 'export'], ['I', 7.2, 10.8, 0, 3.3, 0.06, 'roller'], ['V', 25.78, 26.52, 0.4, 2.2, 0.03, 'tag'], ['M', 0.08, 0.82, 0.4, 2.2, 0.03, 'tag']],
  pictures: { bags: [630, 385, bags], export: [430, 88, exports_], roller: [160, 150, (g, w, h) => slats(g, 0, 0, w, h, '#8a6a43', '#5f4629', 9)], tag: [70, 140, tag('#c6baa8', '#2a2a2e', '#7d3a70', 61)] },
  street: [['clear', 'V', -0.8, 1.2, 1.5, 'tree'], ['clear', 'V', 8.6, 1.1, 1.5, 'tree'], ['clear', 'V', 18.2, 0.9, 1.5, 'tree'], ['mulberry', 'V', 10.5, 1.1, 0.9], ['mulberry', 'V', 21.5, 1.1, 1], ['mulberry', 'M', 5.6, 1.2, 0.7]],
};

/** What is left of the windows: open holes, some behind a sheet of tin. */
const hole = (tin) => (g, w, h) => {
  ground(g, w, h, '#4a3126'), shade(g, 5, 5, w - 10, h - 6, '#14100f', '#2a211d'), (g.fillStyle = '#b9b2a6'), g.fillRect(w * 0.48, h * 0.05, 4, h * (tin ? 0.3 : 0.95)), g.fillRect(5, h * 0.3, w - 10, 4);
  if (tin) { (g.fillStyle = '#9aa4a4'), g.fillRect(5, h * 0.33, w - 10, h * 0.67), (g.fillStyle = '#6d7776'); for (let x = 9; x < w - 6; x += 9) g.fillRect(x, h * 0.33, 3, h * 0.67); (g.fillStyle = 'rgba(130,75,45,.5)'), g.fillRect(w * 0.6, h * 0.5, w * 0.2, h * 0.5); }
};
const walls = (g, w, h) => { ground(g, w, h, '#9b948a'), scrawl(g, w * 0.03, h * 0.1, w * 0.2, h * 0.8, '#d6d3cb', '#1d1d20', 71, 0.15), scrawl(g, w * 0.25, h * 0.08, w * 0.27, h * 0.86, '#c9c8c4', '#17181b', 77, 0.2), scrawl(g, w * 0.54, h * 0.05, w * 0.25, h * 0.7, '#3fa7a5', '#1b4a55', 83, 0.17), scrawl(g, w * 0.81, h * 0.15, w * 0.17, h * 0.75, '#2c2c30', '#2c2c30', 91, 0.1); };
const RUIN = 0xc6c0b4, RUST = 0x9b4d30;
const ruin = {
  name: 'tsaldari-kolonou ruin', at: AT, seed: 30371, levels: 3, gf: 5, fh: 4.9, back: 0, first: 9, paint: RUIN, slab: [0.15, 0x9d968a], worn: 0.9,
  ring: [[15.9, 30.9, 0], [8.6, 34.9, 2], [8, 33.8, 2], [-2, 39.3, 2], [-6.4, 31.3, 0], [-0.5, 28, 0], [-1.2, 26.9, 0], [10.2, 20.7, 1]],
  frames: { F: { wall: 7 } },
  storeys: { 7: [[11.73, 'blind']] },
  panes: [],
  plain: [['F', 0, null, -0.8, 5, 0, 0xb5aea2, 0.9]],
  boxes: [
    ['F', 0, 11.7, 13, 14.2, 0, 0.1, RUST], ['F', 0, 11.7, 14.3, 14.55, 0, 0.35, 0x8d8478], ['F', 0, 11.7, 14.55, 14.85, 0, 0.6, 0x7b7267], ['F', 3.6, 5.6, 14.85, 15.7, -0.3, 0, 0xb3a793], ['F', 9.5, 10, 14.85, 15.6, -0.4, 0, 0xb3a793],
    ['F', 3.2, 9.6, 9.72, 9.92, 0, 1, 0x8a8074], ['F', 0.05, 11.65, 5.42, 5.6, 0, 1, 0x6f665c], ...[3.7, 5.3, 7.4, 9].map((u) => ['F', u, u + 0.22, 9.2, 9.72, 0, 0.7, 0xa79c8b]), ...[0, 11.35].map((u) => ['F', u, u + 0.35, 5.6, 13, 0, 0.08, 0xb0a899]),
  ],
  rails: [['F', 3.2, 9.6, 9.92, 1, 0.95, 'ornate', 0x6b4030], ['F', 0.05, 11.65, 5.6, 1, 0.95, 'ornate', 0x4a3c34], ['F', 0.1, 3.4, 4.35, 1.2, 1.02, 'net', 0x24493c], ['F', 3.4, 6.1, 4.95, 0.6, 1.02, 'net', 0x2a5445], ['F', 7, 9, 4.75, 0.8, 1.02, 'net', 0x24493c], ['F', 9, 11.6, 4.2, 1.35, 1.02, 'net', 0x2a5445]],
  boards: [
    ['F', 0.9, 2.1, 10.3, 12.8, 0.05, 'tin'], ...[3.9, 5.7, 7.9, 10.4].map((u) => ['F', u, u + 1.15, 10, 12.8, 0.05, 'open']), ...[3.6, 10.4].map((u) => ['F', u, u + 1.15, 5.9, 8.4, 0.05, 'tin']), ['F', 1, 2.15, 5.9, 8.4, 0.05, 'tin'], ...[5.7, 7.8].map((u) => ['F', u, u + 1.15, 5.9, 8.4, 0.05, 'open']),
    ...[1.1, 3.7, 5.7, 7.7, 10.2].map((u) => ['F', u, u + 1.2, 2, 4.3, 0.05, 'tin']), ['F', 0.05, 11.68, 0, 1.95, 0.05, 'walls'],
  ],
  pictures: { tin: [64, 130, hole(true)], open: [64, 140, hole(false)], walls: [526, 88, walls] },
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '13_24': { 30336: white, 4498: ribbon, 31278: brown, 30371: ruin } };
