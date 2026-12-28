// Μεγαλουπόλεως with Αμφείας in Γκύζη. Measured on Mapillary 728530184945484, 134036522564705, 750349192980329, 555777839451413, 174865474904949, 154661877128325, 1352087315274987 (10 February 2022),
// 1113846089468720 and 3099394730379871 (16 February 2022) and 1097065494234610 (April 2022).
// The photos stand unevenly far from the walls: widths are taken from the ends of the walls, heights from doors and storeys.
import { BIG, DOOR, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [1479, -2067];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const slats = (col, dark, frame) => (g, w, h) => { ground(g, w, h, col), (g.fillStyle = dark); for (let y = 3; y < h; y += 6) g.fillRect(0, y, w, 2); (g.strokeStyle = frame), (g.lineWidth = 8), g.strokeRect(0, 0, w, h); };
const lattice = (nx, ny, back) => (g, w, h) => {
  ground(g, w, h, '#d8d2c2'); const a = w / nx, b = h / ny;
  for (let x = 0; x < nx; x++) for (let y = 0; y < ny; y++) (g.fillStyle = back), g.fillRect(x * a + 2, y * b + 2, a - 4, b - 4), (g.fillStyle = '#cfc9b9'), (x + y) % 2 ? g.fillRect(x * a + a * 0.4, y * b, a * 0.2, b) : g.fillRect(x * a, y * b + b * 0.4, a, b * 0.2);
};
const bars = (back, iron, n) => (g, w, h) => { ground(g, w, h, back), (g.fillStyle = iron); for (let k = 0; k <= n; k++) g.fillRect((w * k) / n - 2, 0, 4, h); for (const y of [0, 0.33, 0.66, 0.97]) g.fillRect(0, h * y, w, 4); };
/** Strokes of a spray can that nobody can read. */
const spray = (g, x, y, w, h, col, thick, seed, n) => {
  const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = thick), (g.lineCap = g.lineJoin = 'round');
  for (let k = 0; k < n; k++) { const a = x + (w * k) / n, b = w / n; g.beginPath(), g.moveTo(a, y + h * r()); for (let j = 0; j < 3; j++) g.quadraticCurveTo(a + b * r(), y + h * r(), a + b * 0.85 * r(), y + h * r()); g.stroke(); }
};

function door14(g, w, h) {
  ground(g, w, h, '#a99d88'); const Y = (y) => h - (y / 3.7) * h;
  (g.fillStyle = '#2b3230'), g.fillRect(w * 0.13, Y(3.45), w * 0.74, Y(2.68) - Y(3.45)), (g.fillStyle = 'rgba(190,205,205,.25)'), g.fillRect(w * 0.2, Y(3.4), w * 0.25, h * 0.18);
  (g.fillStyle = '#ddd7c9'), g.fillRect(0, Y(2.62), w, Y(2.36) - Y(2.62)), says(g, 'αμφειας 14', w * 0.5, Y(2.49), w * 0.7, 'plain', h * 0.05, '#4a453d');
  (g.fillStyle = '#8c4a1f'), g.fillRect(w * 0.13, Y(2.3), w * 0.74, h), (g.fillStyle = '#23292a'), g.fillRect(w * 0.63, Y(2.1), w * 0.2, Y(0.12) - Y(2.1));
  (g.strokeStyle = '#5f2f12'), (g.lineWidth = 4), g.strokeRect(w * 0.13, Y(2.3), w * 0.46, h), (g.fillStyle = '#c7b78f');
  for (const x of [0.22, 0.44]) for (const y of [1.85, 1.3, 0.75]) g.fillRect(w * x, Y(y), w * 0.045, h * 0.1);
}
function plumber(g, w, h) {
  ground(g, w, h, '#22262a'), (g.fillStyle = '#9cc3c9'), g.fillRect(0, h * 0.24, w * 0.62, h * 0.76), says(g, 'ΥΔΡΑΥΛΙΚΕΣ ΕΓΚΑΤΑΣΤΑΣΕΙΣ', w * 0.31, h * 0.36, w * 0.56, 'plain', h * 0.12, '#b3262a');
  (g.fillStyle = '#4e7f94'); for (let k = 0; k < 4; k++) g.fillRect(w * 0.27, h * (0.5 + 0.11 * k), w * (0.3 - 0.04 * (k % 2)), 5);
  (g.fillStyle = '#c4483a'), g.beginPath(), g.ellipse(w * 0.13, h * 0.72, w * 0.09, h * 0.09, -0.5, 0, 7), g.fill();
  (g.fillStyle = '#c98b5a'), g.fillRect(w * 0.94, h * 0.24, w * 0.06, h), (g.fillStyle = '#efece4'), g.fillRect(w * 0.62, 0, w * 0.38, h * 0.24), says(g, 'ΥΔΡΑΥΛΙΚΟΣ', w * 0.81, h * 0.125, w * 0.35, 'plain', h * 0.16, '#b3262a');
}
const PEACH = 0xd8b594, PALE = 0xddd0ac;
const flowers = {
  name: 'megaloupoleos-amfeias fourteen', at: AT, seed: 11351, levels: 6, gf: 4.4, fh: 3.05, back: 0, first: 1, sun: true, paint: PEACH, slab: [0.24, 0xdccbb8],
  ring: [[-22.5, 7.7, 1], [-0.7, 4.3, 0], [1.7, 19.4, 2], [-20, 22.9, 0]],
  frames: { N: { wall: 0 } },
  flats: { rail: 'bars', iron: 0xd8d4cc, cloth: 0xd6cbb6, stripes: false },
  storeys: { 0: [[0.3, 'blind'], [11.7, 'flats'], [13, 'blind', { tint: PALE }], [22.05, 'flats', { tint: PALE, rail: 'wall', iron: 0xe4dfd3, cloth: 0xd9c9b4 }]] },
  plain: [['N', 0, 12.2, -0.8, 4.4, 0, PEACH], ['N', 12.2, null, -0.8, 4.4, 0, PALE]],
  boxes: [
    ['N', 11.9, 12.15, -0.8, 19.4, 0, 0.1, 0xcfa988], ['N', 12.2, 22.05, 1.55, 1.75, 0, 0.35, 0xb9ad98], ['N', 12.3, 15.4, -0.8, 1.55, 0, 0.05, 0x8f897e], ['N', 15.4, 20.5, -0.8, 1.55, 0, 0.07, 0xa9877a],
    ['N', 10.2, 11.05, 3.35, 3.85, 0, 0.35, 0xdedcd4], ['N', 15.2, 16.1, 2.1, 2.65, 0, 0.35, 0xd8d6ce], ['N', 6.85, 7.4, 2.5, 2.85, 0, 0.04, 0x26467c],
  ],
  rails: [['N', 1.5, 3.3, 0.85, 0.9, 0.25, 'bars', 0xb9a597], ['N', 8.35, 10, 1.25, 0.9, 0.25, 'bars', 0xe2ded6]],
  cloths: [['N', 0.5, 11, 7.2, 1.3, 0.5, 0xd8ccb2], ['N', 0.5, 9.6, 10.25, 1.8, 1.2, 0xcfc4b3], ['N', 0.5, 9.4, 13.3, 1.5, 0.8, 0x2f9a78], ['N', 13.4, 21.6, 13.3, 1.5, 0.7, 0xd9c5b2]],
  boards: [
    ['N', 1.6, 3.2, 0.85, 2.85, 0.06, 'brown'], ['N', 3.95, 6.45, 0, 3.7, 0.06, 'door'], ['N', 8.45, 9.9, 2.3, 3.25, 0.06, 'brown'], ['N', 8.2, 11.5, -0.4, 1.3, 0.06, 'plumber'],
    ['N', 13.4, 15, 1.85, 2.95, 0.06, 'brown'], ['N', 21.1, 22, 1.85, 2.95, 0.06, 'brown'], ['N', 16.4, 19.5, 2, 3.4, 0.08, 'lattice'], ['N', 13.2, 15, -0.3, 0.75, 0.09, 'grille'], ['N', 20.55, 22, -0.8, 1.5, 0.06, 'mesh'],
  ],
  panes: [['N', 8.45, 9.9, 1.25, 2.3, 0.05, WINDOW, 0, 1, 0], ['N', 16.4, 18.6, -0.6, 1.4, 0.1, DOOR]],
  pictures: { brown: [110, 130, slats('#93583c', '#6d3d28', '#cbbda6')], door: [250, 370, door14], plumber: [400, 206, plumber], lattice: [310, 140, lattice(14, 6, '#4e4a42')], grille: [150, 88, bars('#5d5a54', '#bdb8ac', 11)], mesh: [140, 220, bars('#35322e', '#5f594f', 16)] },
  rounds: [['N', -0.5, 1.7, 0.15, -0.8, 8.6, 0x8f8a80]],
  street: [['clear', 'N', 11, 2, 10, 'tree'], ['mulberry', 'N', 18.6, 1.6, 0.5]],
};

function entrance(g, w, h) {
  ground(g, w, h, '#4b443c'); (g.fillStyle = '#c2b8a2'), g.fillRect(0, 0, w * 0.1, h), (g.fillStyle = '#5c544a'), g.fillRect(w * 0.12, 0, w * 0.3, h), (g.fillStyle = '#b5a27c');
  for (let k = 0; k < 6; k++) g.fillRect(w * (0.2 + 0.06 * (k % 3)), h * (0.35 + 0.16 * (k > 2)), w * 0.035, h * 0.09);
  const x = w * 0.45, y = h * 0.26, a = w * 0.46; (g.fillStyle = '#23211e'), g.fillRect(x, y, a, h), (g.strokeStyle = '#ded8c8'), (g.lineWidth = 6), g.strokeRect(x, y, a / 2, h), g.strokeRect(x + a / 2, y, a / 2, h), (g.lineWidth = 3);
  for (let k = 0; k < 6; k++) for (let j = 0; j < 4; j++) g.strokeRect(x + (a * k) / 6 + 4, y + (j * h * 0.74) / 4 + 5, a / 6 - 8, h * 0.17);
}
function marble(g, w, h) {
  ground(g, w, h, '#a39b8b'), (g.strokeStyle = '#867e70'), (g.lineWidth = 2); for (let k = 1; k < 7; k++) g.beginPath(), g.moveTo((w * k) / 7, 0), g.lineTo((w * k) / 7, h), g.stroke();
  spray(g, w * 0.05, h * 0.16, w * 0.56, h * 0.13, '#3b3936', 3, 5, 24), spray(g, w * 0.12, h * 0.44, w * 0.42, h * 0.13, '#3b3936', 3, 9, 19), spray(g, w * 0.1, h * 0.72, w * 0.6, h * 0.12, '#3b3936', 3, 23, 25), spray(g, w * 0.7, h * 0.16, w * 0.24, h * 0.2, '#2c2a28', 4, 31, 6);
  (g.strokeStyle = '#4a4743'), (g.lineWidth = 3); for (const [x, y, a] of [[0.05, 0.23, 0.5], [0.12, 0.51, 0.24], [0.4, 0.78, 0.3]]) g.beginPath(), g.moveTo(w * x, h * y), g.lineTo(w * (x + a), h * (y - 0.03)), g.stroke();
}
const BROWN = 0xa07f61, RUST = 0x8c6650;
const clover = (g, w, h) => { ground(g, w, h, '#a07f61'), (g.fillStyle = '#3e4a37'); for (const [x, y] of [[0.5, 0.26], [0.27, 0.52], [0.73, 0.52]]) g.beginPath(), g.arc(w * x, h * y, w * 0.21, 0, 7), g.fill(); g.beginPath(), g.moveTo(w * 0.5, h * 0.45), g.lineTo(w * 0.62, h * 0.95), g.lineTo(w * 0.5, h * 0.95), g.fill(); };
const scrawl = (g, w, h) => { ground(g, w, h, '#8c6650'), spray(g, w * 0.02, h * 0.45, w * 0.1, h * 0.25, '#4d4a4a', 4, 3, 2), spray(g, w * 0.14, h * 0.08, w * 0.12, h * 0.35, '#37302c', 5, 7, 2), spray(g, w * 0.13, h * 0.5, w * 0.17, h * 0.42, '#3f6a55', 5, 11, 3), spray(g, w * 0.33, h * 0.5, w * 0.17, h * 0.3, '#46705c', 5, 13, 5), spray(g, w * 0.44, h * 0.16, w * 0.12, h * 0.26, '#37302c', 4, 17, 4), spray(g, w * 0.72, h * 0.42, w * 0.15, h * 0.2, '#4f8a8c', 5, 19, 5), spray(g, w * 0.74, h * 0.05, w * 0.2, h * 0.3, '#2e2927', 6, 29, 3); };
const brown = {
  name: 'megaloupoleos-amfeias brown', at: AT, seed: 11400, levels: 7, gf: 4, fh: 3.1, back: 1, first: 1, sun: true, paint: BROWN, slab: [0.3, 0xa98a69], worn: 0.3,
  ring: [[-0.7, 4.3, 1], [32.4, -1.8, 1], [30.7, 12.9, 0], [17.6, 10.2, 2], [15.2, 10.4, 2], [15, 15, 2], [13, 15.2, 2], [13, 17.3, 2], [1.7, 19.4, 0]],
  frames: { N: { wall: 0 }, E: { wall: 1 } },
  flats: { rail: 'bars', iron: 0xbab4a8, cloth: 0xb9ab96, stripes: false },
  storeys: { 0: [[0.3, 'blind'], [11.4, 'flats'], [22.4, 'flats'], [33.3, 'flats'], [33.65, 'blind']], 1: [[2.4, 'blind'], [14.5, 'flats', { tint: RUST }], [14.85, 'blind']] },
  plain: [['N', 0, null, -0.8, 4, 0, BROWN], ['E', 0, null, -0.8, 4, 0, RUST]],
  boxes: [
    ['N', 6.2, 11.4, -0.8, 0.95, 0, 0.05, 0x847667], ['N', 13.4, 15.5, -0.8, 2.4, 0, 0.06, 0xbdb29c], ['N', 10.3, 11.3, 2.4, 3, 0, 0.35, 0xd5d2c9], ['N', 25.95, 26.8, 2.1, 2.7, 0, 0.35, 0xd5d2c9],
    ['N', 27.4, 29.1, 1.6, 1.95, 0, 0.35, 0x7a4d33], ['N', 29.6, 31.3, 1.6, 1.95, 0, 0.35, 0x7a4d33], ['E', 10.45, 10.6, -0.8, 4, 0, 0.12, 0x9d8877],
  ],
  rails: [['N', 21.7, 23.7, 0.75, 0.9, 0.3, 'bars', 0x7a3b30], ['N', 23.9, 26, 0.75, 0.9, 0.3, 'bars', 0x7a3b30]],
  cloths: [['N', 11.8, 19, 6.8, 2, 1.3, 0x2f8a63], ['N', 19.3, 27.2, 6.8, 2, 1.2, 0xc9bca6], ['N', 27.6, 33, 6.8, 1.6, 0.5, 0x6d6a66], ['N', 0.6, 8, 6.8, 1.6, 0.5, 0xb7a88f], ['N', 18.5, 26.8, 9.9, 1.8, 1, 0x343c52], ['N', 27.2, 33, 9.9, 1.8, 0.9, 0xc4b59e], ['N', 9.6, 17.8, 9.9, 1.7, 0.6, 0xbfb09a], ['N', 10, 26, 13, 1.6, 0.5, 0xa79a88], ['E', 4.6, 9.4, 6.8, 1.9, 1.3, 0x5c534c], ['E', 3, 13.8, 9.9, 1.7, 0.7, 0x4a4b55]],
  boards: [
    ['N', 3.8, 6.1, 0.3, 2.6, 0.05, 'clover'], ['N', 6.5, 8.1, 1.4, 3.2, 0.06, 'white'], ['N', 8.5, 10.1, 1.4, 3.2, 0.06, 'white'], ['N', 12.2, 13.3, -0.2, 2, 0.06, 'mesh'], ['N', 15.5, 20, -0.2, 3.1, 0.06, 'entrance'],
    ['N', 21.8, 23.6, 0.8, 2.8, 0.06, 'shut'], ['N', 24, 25.85, 0.8, 2.8, 0.06, 'shut'], ['N', 26.4, 33, -0.4, 1.3, 0.06, 'marble'], ['N', 27.5, 29, 1.9, 3.2, 0.06, 'shut'], ['N', 29.7, 31.2, 1.9, 3.2, 0.06, 'shut'],
    ['E', 3.1, 4.7, 1.7, 3.05, 0.06, 'grille'], ['E', 8.3, 9.4, 2.4, 3.4, 0.06, 'shut'], ['E', 10.9, 11.9, 2.4, 3.6, 0.06, 'lattice'], ['E', 2.2, 10.4, 0.2, 1.65, 0.05, 'scrawl'],
  ],
  pictures: { clover: [230, 230, clover], white: [110, 130, bars('#4a4540', '#d6d2c8', 8)], mesh: [90, 180, bars('#4b3d33', '#7a6656', 9)], entrance: [450, 330, entrance], shut: [110, 130, slats('#a19c91', '#827d73', '#b3aea3')], marble: [660, 170, marble], grille: [150, 130, bars('#3c332d', '#6a625a', 9)], lattice: [100, 120, lattice(4, 5, '#4a3a30')], scrawl: [700, 124, scrawl] },
  street: [['clear', 'N', 17, 2, 16, 'tree'], ['orange', 'N', 27.8, 1.7, 1.25]],
};

const CREAM = 0xd9ccb4, OLIVE = 0xa5a78e;
const cream = {
  name: 'megaloupoleos-amfeias cream', at: AT, seed: 28760, levels: 5, gf: 3.4, fh: 3, back: 0, first: 1, sun: true, paint: CREAM, slab: [0.26, 0xdfd6c4],
  ring: [[18, -24.4, 1], [10.4, -8.6, 1], [-8.5, -13.5, 2], [-4.4, -30.1, 0]],
  frames: { E: { wall: 0 }, S: { wall: 1 }, W: { wall: 2 } },
  flats: { rail: 'bars', iron: 0xc9c5bb, cloth: 0xd8cdb8, stripes: false },
  storeys: { 0: [[0.4, 'blind', { tint: OLIVE }], [8.6, 'flats', { tint: 0xb39c80 }], [17, 'flats', { tint: 0xb39c80 }], [17.55, 'blind']], 1: [[0.3, 'blind'], [6.2, 'flats'], [12.2, 'flats'], [13.2, 'blind', { tint: OLIVE }], [19.2, 'flats', { tint: OLIVE }], [19.55, 'blind', { tint: OLIVE }]] },
  plain: [['E', 0, null, -0.8, 3.4, 0, 0x9d866c], ['S', 0, 12.7, -0.8, 3.4, 0, CREAM], ['S', 12.7, null, -0.8, 3.4, 0, OLIVE], ['W', 0, null, -0.8, 3.4, 0, 0xc4b194]],
  boxes: [['S', 12.55, 12.8, -0.8, 15.2, 0, 0.1, 0xc6bca6], ['S', 13.2, 19.3, -0.8, 0.8, 0, 0.05, 0x77756c], ['E', 5, 5.9, 2.3, 2.85, 0, 0.35, 0xd0cdc4], ['E', 10.4, 11.3, 2.3, 2.85, 0, 0.35, 0xd0cdc4]],
  cloths: [['E', 1.4, 8.4, 6.2, 2, 1.3, 0xc2b6a4], ['E', 8.8, 16.6, 6.2, 2, 1.3, 0xbdb09d], ['E', 9.4, 15.6, 9.2, 1.8, 1, 0xcabda8], ['E', 1.4, 9, 15.2, 1.6, 0.5, 0xb98a5c], ['S', 0.6, 6, 6.2, 1.7, 0.7, 0xe3dccb], ['S', 6.6, 11.8, 9.2, 1.7, 0.5, 0xddd2bd], ['S', 0.6, 11.8, 15.2, 1.6, 0.5, 0xd8b56c], ['E', 8.6, 9.8, 2.7, 0.8, 0.7, 0xb5ab98]],
  boards: [['S', 2, 3.4, 0.9, 2.3, 0.06, 'green'], ['S', 8, 9.2, 1.1, 2.4, 0.06, 'green'], ['S', 15.4, 17, 1.3, 2.6, 0.06, 'grey'], ['E', 2.4, 4, 1, 2.3, 0.06, 'grey'], ['E', 5.4, 6.8, 0.9, 2.1, 0.06, 'grey'], ['E', 12.9, 14.4, 0.9, 2.3, 0.06, 'grey'], ['W', 11.2, 12.4, 1, 2.5, 0.06, 'grey']],
  panes: [['S', 5.6, 6.8, 1.1, 2.4, 0.05, WINDOW, 0, 1, 0], ['E', 7.2, 8, 1.3, 2.1, 0.05, WINDOW, 0, 1, 0], ['E', 8.7, 9.7, 0.9, 2, 0.05, WINDOW, 0, 1, 0]],
  pictures: { green: [110, 120, slats('#48554e', '#323c37', '#a8a294')], grey: [110, 120, slats('#655d52', '#4b443c', '#8f8574')] },
  street: [['clear', 'S', 9.8, 2, 9, 'tree'], ['bush', 'S', 4.2, 0.9, 1], ['bush', 'S', 5.6, 0.9, 0.8], ['orange', 'W', 3.6, 3.4, 1], ['orange', 'W', 8, 3.4, 0.9], ['lamp', 'W', 11, 3.6]],
};

const CYAN = '#2fa3bb';
const sign = (g, w, h) => {
  ground(g, w, h, CYAN), (g.fillStyle = '#7fcad8'), g.fillRect(0, h * 0.8, w, h * 0.06), says(g, 'οπαπ', w * 0.11, h * 0.45, w * 0.17, 'plain', h * 0.52, '#eaf6f8');
  const x = w * 0.79, y = h * 0.5; (g.fillStyle = '#1b6f9e'), g.fillRect(w * 0.7, 0, w * 0.18, h), (g.lineWidth = h * 0.2), (g.lineCap = 'round');
  for (const [a, c] of [[0.8, '#d8402f'], [2.35, '#2a3f8c'], [3.9, '#d8402f'], [5.5, '#2a3f8c']]) (g.strokeStyle = c), g.beginPath(), g.moveTo(x, y), g.lineTo(x + Math.cos(a) * h * 0.4, y + Math.sin(a) * h * 0.4), g.stroke();
  (g.fillStyle = '#e6b63a'); for (let k = 0; k < 5; k++) g.beginPath(), g.arc(x + (k - 2) * h * 0.2, h * (0.12 + 0.03 * Math.abs(k - 2)), h * 0.05, 0, 7), g.fill();
};
function shop(g, w, h) {
  ground(g, w, h, '#1b2023'); const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, 'rgba(120,135,140,.35)'), f.addColorStop(1, 'rgba(40,46,50,.1)'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = '#e8e8ea'), g.fillRect(0, h * 0.01, w * 0.62, h * 0.09), says(g, 'ΕΞΟΦΛΗΣΗ ΛΟΓΑΡΙΑΣΜΩΝ', w * 0.31, h * 0.057, w * 0.58, 'plain', h * 0.065, '#23264f');
  (g.fillStyle = '#25306f'), g.fillRect(0, h * 0.1, w * 0.62, h * 0.17), (g.fillStyle = '#c9cfe6'); for (let k = 0; k < 5; k++) g.fillRect(w * 0.03, h * (0.12 + 0.028 * k), w * (0.2 + 0.03 * (k % 3)), 3), g.fillRect(w * 0.34, h * (0.12 + 0.028 * k), w * (0.17 + 0.03 * ((k + 1) % 3)), 3);
  spray(g, w * 0.15, h * 0.295, w * 0.3, h * 0.055, '#ff4436', 5, 41, 9);
  (g.fillStyle = '#b9b2a4'), g.fillRect(w * 0.05, h * 0.68, w * 0.28, h * 0.03), g.fillRect(w * 0.36, h * 0.72, w * 0.16, h * 0.03), (g.fillStyle = '#a3453a'), g.fillRect(w * 0.23, h * 0.53, w * 0.09, h * 0.11), (g.fillStyle = '#ece7da'), g.fillRect(w * 0.245, h * 0.55, w * 0.06, h * 0.04);
  (g.fillStyle = '#a9afb1'); for (const x of [0, 0.545, 0.665, 0.8, 0.94]) g.fillRect(w * x, h * 0.27, 6, h);
  (g.fillStyle = '#7fc0c4'), g.fillRect(w * 0.57, h * 0.4, w * 0.06, h * 0.13), (g.fillStyle = '#e4e2da'), g.fillRect(w * 0.7, h * 0.52, w * 0.07, h * 0.1), g.fillRect(w * 0.86, h * 0.36, w * 0.06, h * 0.09), g.fillRect(w * 0.57, h * 0.58, w * 0.06, h * 0.1);
  (g.fillStyle = '#b8472c'), g.fillRect(w * 0.965, 0, w * 0.035, h);
}
const GREY = 0x8b8e90, YELLOW = 0xdcc68e;
const opap = {
  name: 'megaloupoleos-amfeias opap', at: AT, seed: 6198, levels: 6, gf: 4, fh: 3.05, back: 1, first: 1, sun: true, paint: YELLOW, slab: [0.34, 0xd9cba8],
  ring: [[-15.4, -10.5, 1], [-16.5, -4.4, 1], [-41.1, 5.1, 2], [-35.3, -14.7, 1]],
  frames: { E: { wall: 0 }, S: { wall: 1 }, N: { wall: 3 } },
  flats: { rail: 'bars', iron: 0x39454a, cloth: 0x2f7f68, stripes: false },
  storeys: { 0: [[6.2, 'flats']], 1: [[8.8, 'flats'], [17.5, 'flats'], [26.37, 'flats']] },
  plain: [['E', 0, null, -0.8, 4, 0, GREY], ['S', 0, 17, -0.8, 4, 0, 0xb3a78f], ['S', 17, null, -0.8, 4, 0, GREY], ['N', 0, 14, -0.8, 4, 0, 0xb09d88], ['N', 14, null, -0.8, 4, 0, 0x5d6b4c]],
  boxes: [
    ['E', 0, 6.2, 1.15, 1.17, 0, 0.02, 0x5f6264], ['E', 0, 6.2, 2.35, 2.37, 0, 0.02, 0x5f6264], ['E', 0.35, 5.05, 2.95, 3.6, 0, 0.18, 0x2b8fa5], ['E', 0.5, 5.1, -0.8, 0.35, 0, 0.08, 0xa3a5a4],
    ['S', 22.6, 25.9, 2.95, 3.6, 0, 0.18, 0x2b8fa5], ['N', 1, 5.4, 2.7, 3.4, 0, 0.25, 0x2c4a86], ['N', 5.7, 5.95, -0.8, 3.4, 0, 0.1, 0x7a2328], ['N', 13.5, 13.75, -0.8, 3.4, 0, 0.1, 0x7a2328],
  ],
  panes: [['N', 1.2, 5.2, 0, 2.7, 0.05, BIG, SMALL, 2], ['N', 6, 13.45, 0.2, 3.3, 0.05, BIG, SMALL, 3], ['S', 18, 21.6, 0.6, 2.9, 0.05, BIG, SMALL, 2], ['S', 1.5, 5.5, 0.2, 2.9, 0.05, BIG, SMALL, 2], ['S', 13.6, 15.4, 0, 2.5, 0.05, DOOR]],
  cloths: [['E', 0.2, 6, 6.95, 1.8, 0.8, 0x2f8468], ['E', 0.2, 6, 10, 1.9, 1.5, 0x2c7a62], ['E', 0.2, 6, 13.05, 1.9, 1.5, 0x34886d], ['S', 18, 26, 10, 1.8, 1.4, 0x2c7a62], ['S', 18, 26, 13.05, 1.8, 1.3, 0x34886d]],
  boards: [['E', 0.4, 5, 2.98, 3.57, 0.2, 'sign', 0.35], ['E', 0.6, 5.1, 0.35, 2.92, 0.06, 'shop', 0.2], ['S', 22.65, 25.85, 2.98, 3.57, 0.2, 'plainsign', 0.3], ['S', 22.9, 25.5, 0.6, 2.9, 0.06, 'blue', 0.1], ['S', 7, 12, 0, 3, 0.06, 'roller']],
  pictures: { sign: [560, 72, sign], shop: [600, 373, shop], plainsign: [64, 16, (g, w, h) => ground(g, w, h, CYAN)], blue: [130, 122, (g, w, h) => { ground(g, w, h, '#3f8fa3'), (g.fillStyle = '#7db9c4'), g.beginPath(), g.moveTo(0, h), g.lineTo(w * 0.6, 0), g.lineTo(w, 0), g.lineTo(w * 0.4, h), g.fill(), (g.strokeStyle = '#3b4042'), (g.lineWidth = 6), g.strokeRect(0, 0, w, h); }], roller: [160, 100, slats('#7d786e', '#5b564e', '#6a655c')] },
  glows: [['E', 2.9, 1.2, 3, 2.4, 1.8, 1.1]],
  street: [['clear', 'E', 3, 2, 3, 'tree'], ['orange', 'N', 10.2, 3, 1.1], ['orange', 'N', 4.8, 3, 1]],
};

const MOSS = 0x8f9660, DUN = 0x9c8c72;
const moss = {
  name: 'megaloupoleos-amfeias moss', at: AT, seed: 11349, levels: 5, gf: 3.9, fh: 3.1, back: 0, first: 1, sun: true, paint: 0xa99a7c, slab: [0.28, 0xb5a78c], worn: 0.3,
  ring: [[30.7, 12.9, 1], [28.5, 21, 0], [15.6, 18.5, 2], [17.6, 10.2, 0]],
  frames: { E: { wall: 0 } },
  flats: { rail: 'bars', iron: 0x8a7a70, cloth: 0xc3a06a, stripes: false },
  storeys: { 0: [[0.6, 'blind', { tint: 0xc2b684 }], [8.39, 'flats']] },
  plain: [['E', 0, null, -0.8, 3.9, 0, DUN]],
  boxes: [['E', 0, 0.35, -0.8, 3.9, 0, 0.2, MOSS], ['E', 0.35, 4.1, -0.8, 0.75, 0, 0.7, MOSS], ['E', 4.1, 4.5, -0.8, 2.9, 0, 0.7, MOSS], ['E', 5.7, 8.35, 0.65, 0.95, 0, 0.7, MOSS], ['E', 5.7, 8.35, -0.8, 0.65, 0, 0.1, MOSS]],
  rails: [['E', 0.4, 4.1, 0.75, 0.85, 0.66, 'bars', 0x5c7566], ['E', 5.75, 8.3, 0.95, 0.85, 0.66, 'bars', 0x5c7566]],
  cloths: [['E', 1, 6.8, 6.9, 1.9, 1.4, 0xc98f35], ['E', 1, 7.8, 10, 1.6, 0.6, 0xc9ab92], ['E', 0.8, 8, 16.2, 1.4, 0.4, 0xc9a24a]],
  boards: [['E', 1.6, 2.9, 0.85, 2.6, 0.06, 'red'], ['E', 6.4, 7.6, 1, 2.9, 0.06, 'ochre'], ['E', 4.5, 5.65, -0.3, 2.1, 0.06, 'gate'], ['E', 4.5, 5.65, 2.2, 3.4, 0.08, 'lattice'], ['E', 5.9, 7, -0.6, 0.5, 0.12, 'grille']],
  pictures: { red: [110, 140, slats('#a5482f', '#7c3220', '#a89878')], ochre: [100, 150, slats('#b98a52', '#8d6538', '#cfc3a8')], gate: [110, 230, bars('#1f1c1a', '#8d7f62', 4)], lattice: [120, 120, lattice(5, 8, '#3a352d')], grille: [110, 110, bars('#4d4b40', '#a9a58f', 8)] },
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '23_18': { 11351: flowers, 11400: brown, 28760: cream, 6198: opap }, '24_18': { 11349: moss } };
