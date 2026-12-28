// Πανόρμου with Αμαλιάδος. Measured on Mapillary 1092928617978204, 640495483789726, 787918819000659, 148314451163894, 148976147749008, 587926596134485 and 121853300441217 (July 2022),
// and on 660318331737245, 498733425070756, 865307438200148, 278281901037215, 945697446143844, 1003522140573601, 270209891934472, 1155698548573402 and 492532142400940 (January to April 2022) for what trees and cars hid later.
// The map has the houses as wide as their balconies: the rings here are drawn in by as much as the shops stand behind them.
import { BIG, CAFE, CLOTHES, DOOR, PHARMACY, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [2045, -1416];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const roller = (col, dark) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += 8) g.fillRect(0, y, w, 2.5); };
const strokes = (g, x, y, w, h, col, n, seed) => { const r = dice(seed); (g.fillStyle = col); for (let k = 0; k < n; k++) g.fillRect(x + (w * k) / n, y + h * 0.3 * r(), (w / n) * (0.4 + 0.45 * r()), h * (0.45 + 0.25 * r())); };
const stripes = (a, b, n) => (g, w, h) => { ground(g, w, h, a); (g.fillStyle = b); for (let k = 0; k < n; k++) g.fillRect((w * (k + 0.5)) / n, 0, w / n / 2, h); };

// The strip under the red sign carries a surname, so it has strokes in its colour instead of letters.
const service = (long) => (g, w, h) => {
  ground(g, w, h, '#dcd9d0'); const s = long ? w * 0.52 : 0, b = w - s;
  if (long) says(g, 'ΑΝΤΑΛΛΑΚΤΙΚΑ', w * 0.25, h * 0.14, w * 0.44, 'plain', h * 0.2, '#2e4a5c', 800), says(g, 'ΗΛΕΚΤΡΙΚΩΝ ΣΥΣΚΕΥΩΝ', w * 0.2, h * 0.32, w * 0.33, 'plain', h * 0.11, '#2e4a5c'), says(g, 'ΣΑΚΟΥΛΕΣ', w * 0.2, h * 0.48, w * 0.3, 'plain', h * 0.12, '#b3262a'), says(g, 'ΓΙΑ ΟΛΕΣ ΤΙΣ ΣΚΟΥΠΕΣ', w * 0.2, h * 0.64, w * 0.36, 'plain', h * 0.12, '#b3262a');
  (g.fillStyle = '#b5232a'), g.fillRect(s, 0, b, h * 0.36), says(g, 'SERVICE', s + b / 2, h * 0.19, b * 0.8, 'plain', h * 0.32, '#f4efe6', 800);
  says(g, 'Rowenta', s + b * 0.2, h * 0.47, b * 0.28, 'plain', h * 0.12, '#33363a'), says(g, 'TEFAL', s + b * 0.52, h * 0.47, b * 0.2, 'plain', h * 0.12, '#33363a'), says(g, 'Moulinex', s + b * 0.17, h * 0.66, b * 0.26, 'brush', h * 0.13, '#b3262a');
  (g.fillStyle = '#b3262a'), g.fillRect(s + b * 0.38, h * 0.58, b * 0.22, h * 0.15), says(g, 'Miele', s + b * 0.49, h * 0.66, b * 0.2, 'plain', h * 0.13, '#fff'), says(g, 'KRUPS', s + b * 0.76, h * 0.66, b * 0.22, 'plain', h * 0.13, '#33363a');
  (g.fillStyle = '#c9d2ca'), g.fillRect(0, h * 0.77, w, h * 0.23), strokes(g, w * 0.08, h * 0.79, w * 0.84, h * 0.22, '#23806f', 11, 7);
};
const hood = (g, w, h) => { ground(g, w, h, '#b6b8a9'), says(g, 'my hood', w / 2, h * 0.4, w * 0.94, 'plain', h * 0.6, '#25282a', 600), says(g, 'QUALITY STREET COFFEE', w * 0.62, h * 0.84, w * 0.7, 'plain', h * 0.15, '#3a3d3e'); };
const GREY = 0x64676b;
const copies = (text) => (g, w, h) => { ground(g, w, h, '#626569'), says(g, text, w / 2, h * 0.3, w * 0.94, 'plain', h * 0.38, '#dcdedd', 700); for (let k = 0; k < 3; k++) strokes(g, w * (0.08 + 0.32 * k), h * 0.62, w * 0.22, h * 0.1, '#b9bcbc', 12, 5 + k), strokes(g, w * (0.1 + 0.32 * k), h * 0.76, w * 0.18, h * 0.1, '#b9bcbc', 9, 15 + k); };
function shelves(g, w, h) {
  ground(g, w, h, '#23282b'); const r = dice(23), nx = 8, ny = 6;
  for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) { const x = (w * i) / nx + 4, y = h * 0.16 + (h * 0.8 * j) / ny; (g.fillStyle = '#50565a'), g.fillRect(x, y, w / nx - 7, (h * 0.8) / ny - 5); for (let k = 0; k < 3; k++) (g.fillStyle = ['#8d4a44', '#a9a699', '#4c6b80', '#96804a', '#56705c', '#8a6675'][Math.floor(r() * 6)]), g.fillRect(x + 2 + k * (w / nx / 3.6), y + 5 + 8 * r(), w / nx / 4.4, (h * 0.8) / ny - 18); }
  (g.strokeStyle = '#c9cccd'), (g.lineWidth = 3); for (let i = 0; i <= nx; i++) g.beginPath(), g.moveTo((w * i) / nx, h * 0.15), g.lineTo((w * i) / nx, h * 0.97), g.stroke(); for (let j = 0; j <= ny; j++) g.beginPath(), g.moveTo(0, h * 0.15 + (h * 0.8 * j) / ny), g.lineTo(w, h * 0.15 + (h * 0.8 * j) / ny), g.stroke();
}
const slats = (g, w, h) => { ground(g, w, h, '#5b3d27'); (g.fillStyle = '#96653c'); for (let y = 1; y < h; y += h / 7) g.fillRect(0, y, w, h / 10); };
const master = (g, w, h) => { ground(g, w, h, '#4b5254'), (g.fillStyle = '#86b99a'), g.fillRect(0, 0, w * 0.07, h), g.fillRect(w * 0.93, 0, w * 0.07, h), says(g, 'MASTERPIECES', w / 2, h * 0.42, w * 0.78, 'plain', h * 0.34, '#e4e6e2', 500), strokes(g, w * 0.32, h * 0.7, w * 0.36, h * 0.16, '#b9c4bc', 9, 3); };
const menu = (g, w, h) => { ground(g, w, h, '#1b1d1e'); for (let k = 0; k < 9; k++) strokes(g, w * 0.15, h * (0.07 + 0.1 * k), w * 0.7, h * 0.06, '#c9ccc6', 5, 9 + k); };
const scrawl = (back, col) => (g, w, h) => { ground(g, w, h, back); const r = dice(31); (g.strokeStyle = col), (g.lineWidth = 3), g.beginPath(), g.moveTo(w * 0.1, h * 0.6); for (let k = 1; k < 9; k++) g.quadraticCurveTo(w * (0.1 * k), h * r(), w * (0.1 + 0.1 * k), h * (0.3 + 0.5 * r())); g.stroke(); };

const deli = (g, w, h) => { ground(g, w, h, '#8f8873'); const f = g.createLinearGradient(0, 0, w, 0); f.addColorStop(0, '#a59d84'), f.addColorStop(0.5, '#7f7864'), f.addColorStop(1, '#8b8470'), (g.fillStyle = f), g.fillRect(5, 5, w - 10, h - 10); says(g, 'smell', w * 0.16, h * 0.34, w * 0.2, 'plain', h * 0.46, '#3d3a30', 500), says(g, 'taste', w * 0.29, h * 0.7, w * 0.2, 'plain', h * 0.44, '#3d3a30', 500), (g.fillStyle = '#9fae3f'), g.beginPath(), g.arc(w * 0.255, h * 0.34, h * 0.13, 0, 7), g.fill(), says(g, 'delicatessen', w * 0.78, h * 0.5, w * 0.38, 'plain', h * 0.42, '#eeeade', 600); };
const pale = (g, w, h) => { ground(g, w, h, '#c3ced0'); for (let k = 0; k < 10; k++) strokes(g, w * (0.08 + 0.45 * (k % 2)), h * (0.08 + 0.17 * Math.floor(k / 2)), w * 0.36, h * 0.07, k % 3 ? '#8fa3a8' : '#b98a86', 6, 40 + k); (g.fillStyle = '#7d8587'), g.fillRect(w / 2 - 2, 0, 4, h); };
const look = plate(290, 62, '#cfc9bd', [['look', 0.32, 'plain', 34, '#a02a35'], ['υποδήματα ποιότητος', 0.76, 'plain', 20, '#3a3532']]);
const physio = (g, w, h) => { ground(g, w, h, '#e6e9ea'), says(g, 'ΦΥΣΙΚΟΘΕΡΑΠΕΙΑ', w / 2, h * 0.26, w * 0.92, 'plain', h * 0.3, '#23458c', 800), (g.fillStyle = '#23458c'), g.fillRect(w * 0.06, h * 0.5, w * 0.88, h * 0.24), strokes(g, w * 0.14, h * 0.53, w * 0.7, h * 0.18, '#dfe6f0', 10, 3), strokes(g, w * 0.1, h * 0.82, w * 0.8, h * 0.12, '#23458c', 14, 4); };

function oval(g, w, h) {
  ground(g, w, h, '#54524e'); const e = (a, col) => ((g.fillStyle = col), g.beginPath(), g.ellipse(w / 2, h / 2, w * a, h * a, 0, 0, 7), g.fill()); e(0.495, '#c9bba0'), e(0.465, '#5a1f1a');
  const r = dice(12); for (let k = 0; k < 46; k++) { const a = r() * 6.28, d = 0.1 + 0.28 * r(); (g.fillStyle = ['#c9a878', '#e0d3bb', '#8a4a2c', '#3f2119'][k % 4]), g.beginPath(), g.ellipse(w * (0.5 + d * Math.cos(a)), h * (0.66 + 0.6 * d * Math.sin(a)), 9, 6, a, 0, 7), g.fill(); }
  says(g, 'ΕΛΛΗΝΙΚΟΝ', w / 2, h * 0.24, w * 0.55, 'slab', h * 0.17, '#efe3c9', 800), strokes(g, w * 0.17, h * 0.36, w * 0.66, h * 0.16, '#efe3c9', 11, 8);
}
const folding = (g, w, h) => { ground(g, w, h, '#b9a67c'); (g.fillStyle = '#8f7f5c'); for (let k = 0; k <= 4; k++) g.fillRect((w * k) / 4 - 2, 0, 4, h); (g.fillStyle = '#26262c'), g.fillRect(0, 0, w, h * 0.1); };
const upright = (g, w, h) => { ground(g, w, h, '#d9dcd3'); [...'ΦΑΡΜΑΚΕΙΟ'].forEach((c, k) => says(g, c, w / 2, h * (0.2 + 0.09 * k), w * 0.8, 'plain', h * 0.08, '#1d6b45', 800)), (g.strokeStyle = '#1d6b45'), (g.lineWidth = 3), g.beginPath(), g.arc(w / 2, h * 0.08, w * 0.3, 0, 7), g.stroke(); };

function mural(g, w, h) { ground(g, w, h, '#84796a'); (g.fillStyle = '#b8ae9d'), g.beginPath(), g.arc(w * 0.5, h * 0.36, w * 0.36, 0, 7), g.fill(), (g.fillStyle = '#6d5a49'), g.beginPath(), g.arc(w * 0.5, h * 0.36, w * 0.29, 0, 7), g.fill(), (g.fillStyle = '#d3cabb'), g.beginPath(), g.ellipse(w * 0.5, h * 0.37, w * 0.14, h * 0.09, 0, 0, 7), g.fill(); for (let k = 0; k < 7; k++) (g.fillStyle = k % 2 ? '#a5602f' : '#8d3f27'), g.beginPath(), g.ellipse(w * (0.12 + 0.13 * k), h * (0.88 + 0.03 * (k % 2)), w * 0.1, h * 0.04, 0.3, 0, 7), g.fill(); }
const travel = (g, w, h) => { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#1d4d96'), f.addColorStop(1, '#6fa0c9'), (g.fillStyle = f), g.fillRect(0, 0, w, h); (g.fillStyle = '#e9ecee'), g.beginPath(), g.ellipse(w * 0.62, h * 0.3, w * 0.3, h * 0.16, -0.1, 0, 7), g.fill(), says(g, 'travel', w * 0.64, h * 0.3, w * 0.42, 'plain', h * 0.22, '#23272c', 700), strokes(g, w * 0.08, h * 0.08, w * 0.3, h * 0.14, '#c2453c', 5, 6), says(g, 'ΓΡΑΦΕΙΟ ΓΕΝΙΚΟΥ ΤΟΥΡΙΣΜΟΥ', w / 2, h * 0.57, w * 0.9, 'plain', h * 0.1, '#f1f4f6'), strokes(g, w * 0.08, h * 0.68, w * 0.84, h * 0.08, '#e3eaf0', 18, 2), strokes(g, w * 0.2, h * 0.82, w * 0.6, h * 0.08, '#e3eaf0', 12, 9); };
const tools = (g, w, h) => { ground(g, w, h, '#34373a'); for (let k = 0; k < 5; k++) (g.fillStyle = '#e4e4e0'), g.fillRect(w * 0.1, h * (0.02 + 0.2 * k), w * 0.8, h * 0.17), (g.fillStyle = k ? '#2b2d2f' : '#b3302c'), g.beginPath(), g.ellipse(w / 2, h * (0.105 + 0.2 * k), w * 0.22, h * 0.045, k, 0, 7), g.fill(); };
const pole = (g, w, h) => { ground(g, w, h, '#e8e8e6'); for (let k = -2; k < 9; k++) (g.strokeStyle = k % 2 ? '#b32b30' : '#274f96'), (g.lineWidth = h * 0.05), g.beginPath(), g.moveTo(0, h * (0.14 * k + 0.14)), g.lineTo(w, h * 0.14 * k), g.stroke(); };

const IRON = 0x3a3835;
const parts = {
  name: 'panormou-amaliados service', at: AT, seed: 10668, levels: 6, gf: 5.2, fh: 3.05, back: 1, first: 1, sun: true, paint: 0xbdb5a4, slab: [0.3, 0xdedad0],
  flats: { rail: 'bars', iron: 0x6a655c, cloth: false },
  ring: [[10.59, 6.62, 1], [23.31, 9.66, 0], [19.07, 26.22, 1], [6.95, 23.08, 1]],
  frames: { N: { wall: 0 }, S: { wall: 2 }, W: { wall: 3 } },
  storeys: { 0: [[13.08, 'flats']], 2: [[12.5, 'flats']], 3: [[5.4, 'flats'], [16.86, 'flats']] },
  plain: [['N', 0, 4.9, -0.8, 5.2, 0, 0x7a6f62], ['N', 4.9, null, -0.8, 5.2, 0, 0x5a5650], ['W', 0, 6.7, -0.8, 5.2, 0, 0xc9c8bf], ['W', 6.7, null, -0.8, 5.2, 0, 0xb6b8a9], ['S', 0, null, -0.8, 5.2, 0, 0xb6b8a9]],
  panes: [['N', 5.5, 8.95, 0.15, 3.25, 0.05, SHOP, SMALL, 2], ['N', 9.45, 12.4, 0.15, 3.25, 0.05, SHOP, SMALL, 2], ['N', 2.4, 3.7, 0, 2.5, 0.05, DOOR], ['N', 0.4, 1.8, 3, 4.6, 0.04, WINDOW, 0, 1, 1],
    ['W', 0.5, 6.4, 0.15, 3.25, 0.05, SHOP, SMALL, 3], ['W', 10.4, 12.2, 0, 3.4, 0.05, BIG, CAFE], ['W', 13.7, 16.2, 1.25, 3.4, 0.05, BIG, CAFE, 3], ['S', 0.65, 3.2, 1.25, 3.4, 0.05, BIG, CAFE, 3], ['S', 6.5, 7.4, 0, 2.3, 0.05, DOOR]],
  boxes: [['N', 8.95, 9.4, -0.8, 3.3, 0, 0.1, 0x35332f], ['N', 4.95, 5.45, -0.8, 3.3, 0, 0.1, 0x35332f], ['N', 0.2, 4.7, 2.7, 3, 0, 1, 0xb9aa92], ['N', 4.9, 13.1, 3.3, 5.05, 0, 0.18, 0xcfccc3], ['W', 0, 6.65, 3.3, 5.05, 0, 0.18, 0xcfccc3],
    ['W', 9.85, 10.3, -0.8, 3.6, 0, 0.08, 0xcfcfca], ['W', 12.3, 13.55, -0.8, 3.6, 0, 0.08, 0xcfcfca], ['W', 16.3, 16.86, -0.8, 3.6, 0, 0.08, 0xcfcfca], ['S', 0, 0.55, -0.8, 3.6, 0, 0.08, 0xcfcfca], ['S', 0.6, 3.3, 1.1, 1.22, 0, 0.35, 0xb08a5c], ['W', 13.6, 16.25, 1.1, 1.22, 0, 0.35, 0xb08a5c]],
  cloths: [['W', 0, 3.2, 3.25, 1.5, 0.9, 0xd9d3c2], ['W', 3.35, 6.65, 3.25, 1.5, 0.9, 0xd9d3c2], ['W', 0.3, 2.6, 11.18, 1.6, 1.1, 0x1f8a64], ['W', 2.8, 5.1, 11.18, 1.6, 1.1, 0x1f8a64], ['W', 5.8, 11, 8.13, 1.6, 1.1, 0x1f8a64], ['W', 5.8, 11, 11.18, 1.6, 1, 0x1f8a64], ['W', 5.8, 11, 17.28, 1.6, 0.8, 0x1f8a64], ['W', 11.4, 16.4, 8.13, 1.6, 0.5, 0x1f8a64], ['S', 1, 5.5, 8.13, 1.6, 1.1, 0x1f7d5c], ['S', 0.5, 11.8, 17.28, 1.6, 0.4, 0x1f7d5c]],
  boards: [['N', 4.95, 13.05, 3.32, 5.03, 0.21, 'long', 0.1], ['W', 0.05, 6.6, 3.32, 5.03, 0.21, 'short', 0.1], ['W', 13.9, 16.3, 3.95, 4.7, 0.05, 'hood', 0], ['S', 0.7, 3.1, 3.95, 4.7, 0.05, 'hood', 0]],
  pictures: { long: [690, 146, service(true)], short: [560, 146, service(false)], hood: [240, 76, hood] },
  rails: [['W', 8.6, 16.6, 0, 0.9, 3.2, 'bars', IRON]],
  street: [['clear', 'W', 12.4, 2, 1.6, 'tree'], ['clear', 'W', 14.1, 12.5, 2], ['clear', 'W', 18.1, 12.5, 2], ['clear', 'W', 21.6, 12.5, 2], ['orange', 'W', 12.9, 1.3, 0.55], ['orange', 'S', 9.4, 2, 1.4], ['bush', 'S', 11.2, 1.8, 1.1]],
  glows: [['W', 3.3, 1.2, 3, 3, 1.9, 1.1], ['W', 11.3, 1.2, 3, 2.4, 1.9, 1.1], ['N', 9, 1.2, 3, 3.4, 1.9, 1.1]],
};

const FLESH = 0xd4b99c;
const floors4 = [0, 1, 2, 3];
const copy = {
  name: 'panormou-amaliados copies', at: AT, seed: 1195, levels: 5, gf: 4.7, fh: 3.05, back: 0, first: 1, sun: true, paint: FLESH, slab: [0.22, 0xcfc6b6], worn: 0.3,
  flats: { rail: 'ornate', iron: 0x5b5650, cloth: false },
  ring: [[-21.9, -23.8, 2], [-17.5, -22.9, 2], [-16.6, -27, 0], [-7.26, -24.99, 1], [-11.2, -8.05, 1], [-24.64, -11.06, 0]],
  frames: { E: { wall: 3 }, S: { wall: 4 } },
  storeys: { 3: [[6, 'flats'], [10.4, 'blind'], [16.6, 'flats'], [17.39, 'blind']], 4: [[0.6, 'blind'], [7.3, 'flats'], [10.2, 'blind'], [13.77, 'flats']] },
  plain: [['E', 0, 7.25, -0.8, 4.7, 0, 0xa9abab], ['E', 7.25, null, -0.8, 4.7, 0, 0x8d7560], ['S', 0, 3.3, -0.8, 4.7, 0, 0xb39a7c, 0.7], ['S', 3.3, 10, -0.8, 4.7, 0, 0x6a6b6b], ['S', 10, null, -0.8, 4.7, 0, 0xa9abab]],
  panes: [...floors4.flatMap((k) => [['E', 7.3, 9.1, 5.6 + 3.05 * k, 7.1 + 3.05 * k, 0.04, WINDOW, 0, 1, k + 1], ['S', 7.9, 9.5, 5.6 + 3.05 * k, 7.1 + 3.05 * k, 0.04, WINDOW, 0, 1, k + 1]]),
    ['E', 7.6, 9.8, 0, 2.7, 0.05, DOOR], ['E', 10.4, 13.1, 0.1, 3.2, 0.05, BIG, SMALL], ['E', 13.5, 16.8, 0.1, 3.2, 0.05, BIG, SMALL], ['S', 3.6, 6, 1.1, 2.9, 0.05, BIG, CAFE], ['S', 6.9, 9.8, 0.1, 2.9, 0.05, SHOP, CAFE]],
  boxes: [['E', 0, 7.25, 3.35, 4.6, 0, 0.2, GREY], ['S', 10.1, 13.77, 3.35, 4.6, 0, 0.2, GREY], ['E', 0, 0.45, -0.8, 3.35, 0, 0.12, 0xb9bbbb], ['E', 3.35, 3.75, -0.8, 3.35, 0, 0.12, 0xb9bbbb], ['E', 6.8, 7.25, -0.8, 3.35, 0, 0.12, 0xb9bbbb], ['S', 13.25, 13.77, -0.8, 3.35, 0, 0.12, 0xb9bbbb],
    ['E', 9.95, 10.3, -0.8, 4.6, 0, 0.12, 0xa58f78], ['E', 13.15, 13.45, -0.8, 4.6, 0, 0.12, 0x54504b], ['S', 3.5, 6.1, -0.8, 1.05, 0, 0.08, 0x3d4042], ['S', 2.4, 3.2, 3.35, 3.95, 0, 0.35, 0xd6d5cf], ['S', 7.2, 8, 5, 5.55, 0, 0.35, 0xd6d5cf],
    // the red kerb of the flower beds in the little square
    ['S', -1, 6.5, -0.4, 0.28, 5, 5.25, 0xa8483a], ['S', 9.5, 14.5, -0.4, 0.28, 6, 6.25, 0xa8483a]],
  cloths: [['S', 3.4, 6.2, 3.45, 0.9, 0.5, 0x565a5c], ['S', 6.8, 9.9, 3.45, 0.9, 0.5, 0x565a5c], ['E', 0.2, 5.8, 10.68, 1.6, 1.2, 0x15805f], ['E', 0.2, 5.8, 13.73, 1.6, 1.2, 0x15805f], ['E', 0.2, 5.8, 16.78, 1.6, 0.3, 0x15805f], ['E', 10.6, 16.4, 7.63, 1.6, 1.7, 0x15805f], ['E', 10.6, 16.4, 10.68, 1.6, 1, 0x15805f], ['E', 10.6, 16.4, 13.73, 1.6, 1, 0x15805f], ['E', 10.6, 16.4, 16.78, 1.6, 0.4, 0x15805f], ['S', 0.8, 7.1, 10.68, 1.6, 0.6, 0x17866a], ['S', 0.8, 7.1, 13.73, 1.6, 0.5, 0x17866a], ['S', 10.4, 13.6, 10.68, 1.6, 1, 0x17866a], ['S', 10.4, 13.6, 13.73, 1.6, 0.8, 0x17866a], ['S', 10.4, 13.6, 16.78, 1.6, 0.4, 0x17866a]],
  boards: [['E', 0.05, 7.2, 3.37, 4.58, 0.23, 'both', 0.15], ['S', 10.15, 13.72, 3.37, 4.58, 0.23, 'one', 0.15], ['E', 0.5, 3.3, 0.2, 3.3, 0.05, 'shelves', 0.12], ['E', 3.8, 6.75, 0.2, 3.3, 0.05, 'shelves', 0.12], ['S', 10.45, 13.2, 0.2, 3.3, 0.05, 'shelves', 0.12],
    ['S', 3.4, 9.95, 3.6, 4.4, 0.06, 'slats'], ['S', 6.2, 8.7, 3.6, 4.42, 0.12, 'master', 0.2], ['S', 6.15, 6.8, 0.9, 2.9, 0.06, 'menu', 0.05], ['E', 14.6, 15.9, 2.5, 2.9, 0.12, 'led', 0.9], ['S', 1.8, 3.2, 1.6, 3.1, 0.05, 'shut'], ['S', 1.6, 3.2, 0.5, 1.4, 0.05, 'scrawl']],
  pictures: { both: [690, 117, copies('ΦΩΤΟΤΥΠΙΕΣ • ΕΚΤΥΠΩΣΕΙΣ')], one: [350, 119, copies('ΦΩΤΟΤΥΠΙΕΣ')], shelves: [300, 330, shelves], slats: [200, 40, slats], master: [250, 82, master], menu: [60, 180, menu], led: [110, 34, (g, w, h) => { ground(g, w, h, '#160a0a'), strokes(g, 8, 8, w - 16, h - 12, '#ff3a2c', 7, 5); }], shut: [100, 110, roller('#8c8779', '#6a655a')], scrawl: [130, 74, scrawl('#b39a7c', '#4a4f52')] },
  rails: [['E', -0.5, 6.6, 0, 0.9, 4.3, 'bars', IRON], ['E', 9.8, 17, 0, 0.9, 4.3, 'bars', IRON], ['S', -0.5, 6.4, 0.2, 0.7, 4.9, 'bars', IRON]],
  street: [['clear', 'E', 3.7, 13.1, 2.2], ['clear', 'E', 9.2, 13.1, 2.2], ['clear', 'E', 13, 12.8, 2], ['clear', 'E', 20, 12.9, 2],
    ['mulberry', 'E', 2.65, 3.6, 0.75], ['mulberry', 'E', 10.6, 3.7, 0.8], ['mulberry', 'S', 2.2, 3.4, 0.7], ['mulberry', 'S', 5.9, 3.4, 0.65], ['mulberry', 'S', 14, 3.8, 0.7],
    ['bush', 'S', 0.8, 6, 1], ['bush', 'S', 3, 6, 0.9], ['bush', 'S', 10.4, 7, 1.1], ['bush', 'S', 11.9, 7.2, 1.2], ['bush', 'S', 13.4, 7, 1.1]],
  glows: [['E', 3.6, 1.2, 3, 3.2, 1.9, 1.2], ['S', 8.3, 1.2, 2.8, 2, 1.8, 1.2], ['S', 11.8, 1.2, 2.8, 2, 1.8, 1.2]],
};

const YOLK = 0xf0e2c2;
const corner = {
  name: 'panormou-amaliados delicatessen', at: AT, seed: 12435, levels: 6, gf: 4.7, fh: 3, back: 1, first: 1, sun: true, paint: YOLK, slab: [0.22, 0xe2d5b8],
  flats: { rail: 'ornate', iron: 0x6b6358, cloth: false },
  ring: [[27.8, -13.5, 2], [26.6, -9.6, 0], [24.57, -0.06, 1], [13.34, -2.56, 1], [15.97, -15.62, 0]],
  frames: { S: { wall: 2 }, W: { wall: 3 } },
  storeys: { 2: [[3.3, 'flats'], [7, 'blind'], [10.5, 'flats'], [11.5, 'blind']], 3: [[0.4, 'blind'], [7.6, 'flats'], [9.2, 'blind'], [13.32, 'flats']] },
  plain: [['W', 0, 4.2, -0.8, 4.7, 0, 0x17604a], ['W', 4.2, 9.75, -0.8, 4.7, 0, 0x9a8a74], ['W', 9.75, null, -0.8, 4.7, 0, 0x8a6e5e], ['S', 0, null, -0.8, 4.7, 0, 0xe8cfa4]],
  panes: [...floors4.map((k) => ['S', 4.2, 5.7, 5.6 + 3 * k, 7.1 + 3 * k, 0.04, WINDOW, 0, 1, k + 1]), ['W', 10.1, 11, 0, 3, 0.05, DOOR], ['W', 11.1, 12.9, 0.4, 3, 0.05, SHOP, CLOTHES], ['S', 0.4, 2.9, 0.7, 2.9, 0.05, SHOP, SMALL, 2], ['S', 4.3, 5.7, 0, 2.7, 0.05, DOOR], ['S', 7.6, 8.9, 2.75, 3.8, 0.04, WINDOW, 0, 1, 1]],
  boxes: [['W', 4.25, 9.65, 3.5, 4.4, 0, 0.2, 0x6f6957], ['W', 9.7, 10, -0.8, 4, 0, 0.1, 0x9b7466], ['W', 12.95, 13.32, -0.8, 4, 0, 0.1, 0x9b7466], ['S', 3.95, 4.25, -0.8, 3.1, 0, 0.12, 0xe6dfd0], ['S', 5.75, 6.05, -0.8, 3.1, 0, 0.12, 0xe6dfd0], ['S', 3.95, 6.05, 2.8, 3.1, 0.12, 0.2, 0xe6dfd0], ['S', 6.6, 7.35, -0.6, 2.05, 0, 0.05, 0x54301f], ['S', 7.8, 10, -0.6, 2, 0, 0.05, 0x7a2f22], ['S', 9.3, 10.1, 4, 4.55, 0, 0.35, 0xd8d6cf], ['S', 3.15, 3.7, -0.6, 2, 0, 0.05, 0x54301f]],
  cloths: [['W', 0.2, 4.15, 3.6, 0.9, 0.55, 0x2c7a5c], ['W', 4.25, 9.65, 3.48, 0.8, 0.45, 0xcdb6a0], ['S', 0, 3.7, 3.8, 1.9, 1.1, 0xe3a443]],
  boards: [['W', 4.3, 9.6, 3.52, 4.38, 0.23, 'deli', 0.12], ['W', 0.4, 4, 0, 3.4, 0.05, 'green'], ['W', 4.5, 6.8, 0, 3.2, 0.05, 'yellow'], ['W', 7.1, 9.5, 0, 3.2, 0.05, 'pale', 0.06], ['W', 10.05, 12.9, 3.15, 3.75, 0.1, 'look', 0.25],
    ['W', 0.22, 4.13, 3.1, 3.56, 0, 'stripeG', 0, 'cloth'], ['W', 4.27, 9.63, 3.08, 3.44, 0, 'stripeR', 0, 'cloth'], ['W', 3.7, 5.9, 5, 5.7, 1.45, 'physio']],
  pictures: { deli: [600, 97, deli], green: [180, 170, roller('#12513d', '#0c3a2c')], yellow: [150, 200, roller('#d3a31e', '#a87f12')], pale: [240, 320, pale], look, physio: [230, 73, physio], stripeG: [300, 40, stripes('#e3e6df', '#2c7a5c', 18)], stripeR: [360, 32, stripes('#e2dccf', '#b7897a', 26)] },
  rails: [['W', 0.2, 9.2, 0, 0.9, 3.9, 'bars', IRON]],
  street: [['clear', 'W', 1.2, 11.9, 2.2], ['clear', 'W', 4.4, 11.9, 2.2], ['clear', 'W', 8.6, 11.9, 2], ['clear', 'W', 10.4, 11.7, 2]],
  glows: [['W', 11.6, 1.2, 2.8, 2, 1.8, 1.1], ['S', 1.7, 1.2, 2.8, 2, 1.8, 1.1]],
};

const chemist = {
  name: 'panormou-amaliados pharmacy', at: AT, seed: 12453, levels: 5, gf: 5.6, fh: 2.8, back: 0, first: 1, sun: true, paint: 0x9d9282, slab: [0.24, 0xc4beb1], worn: 0.35,
  flats: { rail: 'bars', iron: 0x45423d, cloth: false },
  cloths: [['W', 4, 8.7, 8.28, 1.6, 1.3, 0x2a8a68], ['W', 0.8, 3.7, 11.08, 1.6, 1.4, 0x2a8a68], ['W', 3.9, 8.7, 11.08, 1.6, 0.9, 0x2a8a68], ['W', 0.8, 6.6, 13.88, 1.6, 1.1, 0x2a8a68], ['W', 6.8, 8.7, 13.88, 1.6, 1.2, 0x2a8a68], ['W', 0.8, 5.8, 16.68, 1.6, 1, 0x2a8a68]],
  ring: [[33.9, -22.3, 2], [31.3, -12.5, 0], [14.6, -15.9, 1], [16.5, -25.1, 0]],
  frames: { W: { wall: 2 } },
  storeys: { 2: [[0.6, 'blind'], [8.8, 'flats'], [9.39, 'blind']] },
  plain: [['W', 0, null, -0.8, 5.6, 0, 0x6d675e]],
  panes: [['W', 3.9, 5.4, 0, 3, 0.05, DOOR], ['W', 5.95, 8.2, 0.1, 3.2, 0.05, SHOP, PHARMACY, 2], ['W', 3.6, 6.4, 4.35, 5.4, 0.04, BIG, 0, 2], ['W', 6.7, 8.9, 4.35, 5.4, 0.04, BIG, 0, 2]],
  boxes: [['W', 3.4, 9.35, 3.75, 4.05, 0, 1.4, 0xb9b3a6], ['W', 0.2, 3.4, 3.6, 3.95, 0, 1.2, 0xc4baa5], ['W', 0.7, 1.25, -0.8, 3.6, 0, 0.12, 0xb8b2a2], ['W', 3.5, 3.85, -0.8, 3.75, 0, 0.12, 0xb8b2a2], ['W', 5.45, 5.9, -0.8, 3.75, 0, 0.12, 0xb8b2a2], ['W', 8.25, 8.95, -0.8, 3.75, 0, 0.3, 0xcfd0c8], ['W', 2.9, 3.6, 4.05, 4.6, 0.3, 0.7, 0xd6d5cf], ['W', 6.5, 7.2, 4.06, 4.5, 0.5, 0.9, 0xd6d5cf], ['W', 7.7, 8.5, 4.06, 4.8, 0.5, 0.9, 0xd6d5cf]],
  boards: [['W', 0.1, 2.75, 3.97, 5.2, 1.22, 'oval', 0.1], ['W', 1.3, 3.45, 0, 3.1, 0.05, 'folding'], ['W', 5.95, 8.2, 3.25, 3.7, 0.12, 'chemist', 0.5], ['W', 8.3, 8.9, 0.6, 3.6, 0.33, 'upright', 0.15]],
  pictures: { oval: [300, 140, oval], folding: [200, 280, folding], chemist: plate(260, 52, '#26352d', [['ΦΑΡΜΑΚΕΙΟ', 0.54, 'plain', 38, '#3fae74']]), upright: [66, 330, upright] },
  rails: [['W', 0.3, 3.5, 0, 0.9, 2.5, 'bars', IRON]],
  glows: [['W', 7, 1.2, 3, 2.2, 2.1, 1.4]],
};

const barber = {
  name: 'panormou-amaliados barber', at: AT, seed: 1189, levels: 6, gf: 5.2, fh: 2.95, back: 0, first: 1, sun: true, paint: 0xcbbda3, slab: [0.36, 0xd3cec4],
  flats: { rail: 'wall', iron: 0x4c505a, cloth: false },
  cloths: [['E', 0.2, 8.5, 8.03, 1.6, 1.3, 0x14895f], ['E', 8.9, 17, 8.03, 1.6, 1.3, 0x14895f], ['E', 0.2, 8.5, 10.98, 1.6, 1.2, 0x14895f], ['E', 8.9, 17, 13.93, 1.6, 0.9, 0x14895f], ['E', 0.2, 8.5, 13.93, 1.6, 0.3, 0x14895f], ['E', 8.9, 17, 16.88, 1.6, 0.3, 0x14895f], ['E', 0.2, 8.5, 19.83, 1.6, 0.4, 0x14895f], ['E', 8.9, 17, 19.83, 1.6, 0.4, 0x14895f]],
  ring: [[-1.5, -42.1, 1], [-5.5, -24.6, 0], [-16.6, -27, 2], [-18.1, -27.5, 2], [-17.3, -32.4, 2], [-15.3, -31.8, 2], [-14.7, -36.4, 2], [-18.7, -36.5, 0], [-17.2, -41.7, 2], [-11.3, -40.6, 2], [-10.7, -45.5, 0], [-8.7, -46.6, 0]],
  frames: { E: { wall: 0 } },
  storeys: { 0: [[8.7, 'flats'], [17.2, 'flats'], [17.95, 'blind']] },
  plain: [['E', 0, 9.9, -0.8, 5.2, 0, 0x8b7a68], ['E', 9.9, null, -0.8, 5.2, 0, 0x77706a]],
  panes: [['E', 1.9, 4.2, 0.3, 2.9, 0.05, BIG, SMALL, 3], ['E', 4.8, 6.8, 0.3, 2.9, 0.05, BIG, SMALL, 3], ['E', 7.5, 9.6, 0, 3.9, 0.05, BIG, 0, 3], ['E', 10.4, 12.8, 0.1, 2.8, 0.05, SHOP, SMALL], ['E', 13.3, 14.3, 0, 2.5, 0.05, DOOR], ['E', 17, 17.9, 0, 3, 0.05, SHOP, SMALL]],
  boxes: [['E', 8.2, 9.1, -0.4, 2.4, 0, 0.09, 0x57211a], ['E', 9.75, 10.2, -0.8, 5, 0, 0.12, 0xa3988a], ['E', 12.9, 13.2, -0.8, 5, 0, 0.12, 0x9a5a45], ['E', 15.7, 16.35, -0.8, 5, 0, 0.12, 0xa9a9a6], ['E', 15.5, 16.3, 2.7, 3.3, 0.12, 0.45, 0xd6d5cf]],
  boards: [['E', 0.1, 1.6, 0.2, 3.4, 0.05, 'mural'], ['E', 10.3, 12.85, 2.9, 3.45, 0.12, 'barber', 0.25], ['E', 10.3, 10.5, 3.5, 4.1, 0.3, 'pole', 0.5], ['E', 13.25, 15.65, 2.6, 4.3, 0.1, 'travel', 0.15], ['E', 14.4, 15.6, 0, 2.55, 0.05, 'shut'], ['E', 16.4, 16.95, 0.1, 2.5, 0.08, 'tools', 0.1], ['E', 16.4, 17.93, 3.1, 3.7, 0.1, 'electric', 0.2]],
  pictures: { mural: [140, 300, mural], barber: plate(260, 56, '#17181a', [['BARBER SHOP', 0.54, 'slab', 34, '#c9c6bd']]), pole: [24, 72, pole], travel: [290, 205, travel], shut: [110, 200, roller('#d6d3c6', '#aca898')], tools: [54, 236, tools], electric: plate(180, 70, '#2c2b33', [['My Electric', 0.5, 'plain', 28, '#cfcbd6']]) },
  rails: [['E', -0.2, 6.6, 0, 0.9, 2.55, 'bars', IRON]],
  street: [['clear', 'E', 2.6, 11.1, 2], ['clear', 'E', 21, 11.5, 2], ['mulberry', 'E', 1.6, 2, 0.8], ['mulberry', 'E', 7, 2, 0.85], ['mulberry', 'E', 12.9, 2, 0.9]],
  glows: [['E', 11.6, 1.2, 2.8, 2.2, 1.9, 1.1], ['E', 4.4, 1.2, 2.8, 2.4, 1.9, 0.8]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '26_21': { 10668: parts, 1195: copy, 12435: corner, 12453: chemist, 1189: barber } };
