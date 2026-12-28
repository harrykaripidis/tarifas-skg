// Κηφισίας with Φωκίδος. Measured on Mapillary 956847265201911, 374196361199528, 326213859466786 and 135595962294307 (January 2022), 134995065942559, 1278080576286279, 786405602636818, 2328407453989134, 401612652162076 and 1484107255345891 (August 2022),
// 382078367230336 and 438011804827454 (June 2022), 659067311879703 (December 2021).
// The map gives the office house a strip of 4.9 m on Φωκίδος that belongs to the yellow house: the photos show the seam there, and the back wall of the map (10.8 m) agrees with them.
import { BIG, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [2498, -1398];
const four = [0, 1, 2, 3], five = [...four, 4];
const lines = (g, x, y, w, h, step, col, t = 2) => { g.fillStyle = col; for (let k = y; k < y + h; k += step) g.fillRect(x, k, w, t); };
const mesh = (g, x, y, w, h, col) => { (g.strokeStyle = col), (g.lineWidth = 1), g.beginPath(); for (let k = 0; k < w + h; k += 7) g.moveTo(x + Math.min(k, w), y + Math.max(0, k - w)), g.lineTo(x + Math.max(0, k - h), y + Math.min(k, h)), g.moveTo(x + Math.max(0, w - k), y + Math.max(0, k - w)), g.lineTo(x + Math.min(w, w + h - k), y + Math.min(k, h)); g.stroke(); };
const scrawl = (g, x, y, w, h, col, n = 9) => { (g.strokeStyle = col), (g.lineWidth = 2.5), g.beginPath(), g.moveTo(x, y); for (let k = 1; k <= n * 2; k++) g.quadraticCurveTo(x + (w * (k - 0.7)) / n / 2, y + h * (k % 2 ? -0.6 : 0.7), x + (w * k) / n / 2, y + h * (k % 3 ? 0.3 : -0.4)); g.stroke(); };
const roller = (col, dark) => (g, w, h) => { ground(g, w, h, col), lines(g, 0, 3, w, h, 7, dark, 2.5); };
const drop = (g, x, y, r, back, col) => { (g.fillStyle = back), g.beginPath(), g.arc(x, y, r, 0, 7), g.fill(), (g.fillStyle = col), g.beginPath(), g.arc(x, y + r * 0.12, r * 0.42, 0, 7), g.fill(), g.beginPath(), g.moveTo(x - r * 0.4, y), g.quadraticCurveTo(x - r * 0.2, y - r * 0.62, x + r * 0.42, y - r * 0.68), g.quadraticCurveTo(x + r * 0.05, y - r * 0.4, x + r * 0.3, y - r * 0.1), g.fill(); };

function phones(g, w, h) {
  ground(g, w, h, '#c3121b'); const x = (m) => (m / 4.8) * w;
  (g.fillStyle = '#2a1a1b'), g.fillRect(x(1.25), h * 0.06, x(2.1), h * 0.94), (g.fillStyle = '#5a3a38'), g.fillRect(x(1.35), h * 0.3, x(0.85), h * 0.62), (g.fillStyle = '#d9d2cc'), g.fillRect(x(2.4), h * 0.34, x(0.8), h * 0.2), (g.fillStyle = '#a3121a'), g.fillRect(x(2.35), h * 0.62, x(0.9), h * 0.3);
  (g.fillStyle = '#e9e4e0'); for (let k = 0; k < 3; k++) g.fillRect(x(0.3), h * (0.28 + 0.07 * k), x(0.6 - 0.1 * k), h * 0.025);
  (g.fillStyle = '#1b1416'), g.fillRect(x(0.35), h * 0.55, x(0.5), h * 0.28), says(g, 'vodafone', x(1.8), h * 0.18, x(0.95), 'plain', h * 0.09, '#f4eeee');
  (g.fillStyle = '#3a2350'), g.fillRect(x(3.45), 0, x(1.3), h * 0.13), drop(g, x(4.1), h * 0.36, h * 0.1, '#f4eeee', '#d0121c'), says(g, 'Together we can', x(4.1), h * 0.56, x(1.15), 'plain', h * 0.07, '#f4eeee');
}
function phoneSign(g, w, h) { ground(g, w, h, '#77787a'), (g.fillStyle = '#5f6164'), g.fillRect(0, h * 0.86, w, h * 0.14), drop(g, h * 0.52, h * 0.5, h * 0.47, '#eeeae8', '#d0121c'), says(g, 'vodafone', w * 0.58, h * 0.47, w * 0.74, 'plain', h * 0.86, '#d0121c', 800); }
const crystal = plate(252, 72, '#8d9197', [['SWAROVSKI', 0.52, 'slab', 40, '#f1f0ee']]);
function garage(g, w, h) {
  ground(g, w, h, '#a99b92'), (g.fillStyle = '#2b2a2d'), g.fillRect(0, 0, w, h * 0.24), lines(g, 0, 2, w, h * 0.23, 6, '#4b494c');
  lines(g, 0, h * 0.24, w, h * 0.3, h * 0.095, '#85786f'); (g.fillStyle = '#9b7d76'), g.fillRect(0, h * 0.52, w * 0.6, h * 0.48); for (let k = 0; k <= 6; k++) (g.fillStyle = '#74594f'), g.fillRect(w * 0.1 * k, h * 0.52, 2, h * 0.48);
  (g.fillStyle = '#8f8a88'), g.fillRect(w * 0.7, h * 0.5, w * 0.17, h * 0.5), (g.fillStyle = '#c01f22'), g.fillRect(w * 0.93, h * 0.72, w * 0.035, h * 0.12);
}

const STONE = 0xc9c0b6, GLASS = 0x4b5560, STEEL = 0x55545c, row = [5, 7.9, 10.8];
const office = {
  name: 'kifisias-fokidos office', at: AT, seed: 30237, levels: 7, gf: 4.6, fh: 2.9, back: 0, first: 9, paint: GLASS, slab: [0.1, STEEL],
  ring: [[-9.9, 19.2, 1], [-1, 9.21, 1], [7.16, 16.51, 0], [-1.8, 26.5, 0]],
  // The corner is three storeys lower than the tower, and a house has one height: so the ring is the tower and the corner a box against it.
  frames: { F: { wall: 0, from: [-3.9, 0], to: [13.38, 0] }, T: { wall: 1 }, S: { wall: 1, from: [0, 3.9], to: [10.95, 3.9] } },
  storeys: { 0: [[13.38, 'blind']], 1: [[10.95, 'blind']] },
  plain: [['F', 3.9, null, -0.8, 4.6, 0, 0x6f777c], ['T', 0, null, -0.8, 4.6, 0, STONE]],
  panes: [
    ...[0, 1, 2, 3, 4, 5].map((k) => ['F', 4.1, 15.9, 4.75 + 2.9 * k, 7.35 + 2.9 * k, 0.04, BIG, OFFICE, 6, k + 1]), ...[0, 1, 2].map((k) => ['T', 0.3, 10.6, (k ? 13.35 : 14.1) + 2.9 * k, 15.95 + 2.9 * k, 0.04, BIG, OFFICE, 5, k + 4]),
    ...row.flatMap((y, k) => [['F', 1.2, 3.1, y + 0.7, y + 2, 0.04, BIG, OFFICE, 1, k + 1], ['S', 7.4, 9.1, y + 0.7, y + 2, 0.04, BIG, OFFICE, 1, k + 1]]),
    ['F', 1.2, 3.3, 0.05, 2.1, 0.05, SHOP, SMALL], ['F', 4.1, 6, 0.05, 2.1, 0.05, SHOP, SMALL], ['S', 6.4, 9.7, 0.05, 2.1, 0.05, SHOP, SMALL], ['F', 1.2, 3.3, 2.75, 4.4, 0.05, BIG, OFFICE], ['F', 4.1, 6, 2.75, 4.4, 0.05, BIG, OFFICE], ['S', 6.4, 9.7, 2.75, 4.4, 0.05, BIG, OFFICE],
    ['F', 11.1, 15.8, 0.1, 2.5, 0.05, BIG, OFFICE, 3], ['F', 6.2, 15.8, 3.55, 4.5, 0.05, BIG, OFFICE, 6],
  ],
  boxes: [
    ['S', 0, 10.95, -0.8, 13.9, -3.9, 0, STONE], ['F', 16, 17.25, -0.8, 5.2, 0, 0.3, 0xd6d6d6], ['F', 3.9, 4.08, -0.8, 4.6, 0, 0.06, STONE], ['F', 11.1, 15.8, 2.55, 3.5, 0, 0.05, 0x7d9291],
    ...[0, 1, 2, 3, 4, 5, 6].map((k) => ['F', 4, 16, 4.55 + 2.9 * k, 4.85 + 2.9 * k, 0, 0.72, STEEL]), ...[0, 1, 2, 3, 4, 5, 6].map((k) => ['F', 4 + 1.98 * k, 4.08 + 1.98 * k, 4.85, 21.9, 0.66, 0.72, 0x77767c]),
    ['S', 0.2, 6.8, 4.7, 4.85, 0.05, 0.6, STEEL], ['S', 0.2, 6.8, 12.75, 12.9, 0.05, 0.6, STEEL], ['F', 4, 16, 21.95, 22.7, -0.9, -0.8, 0x5b8d94],
  ],
  rounds: [['F', 9.7, 1.3, 0.2, 0.9, 2.5, 0xc8141d], ['F', 9.7, 1.3, 0.05, -0.1, 0.9, 0xd8d8d8], ['F', 9.7, 1.3, 0.35, -0.1, 0.1, 0xb9b9b6]],
  rails: [['F', 4, 16, 4.85, 17.1, 0.69, 'net', 0x5f5e66], ['S', 0.2, 6.8, 4.85, 7.9, 0.5, 'bars', 0x8b8480], ['F', 1.5, 8, -0.1, 0.95, 2.35, 'bars', 0x2e2c2b], ['F', 9.6, 16.8, -0.1, 0.95, 2.35, 'bars', 0x2e2c2b]],
  boards: [['F', 1.2, 3.3, 2.12, 2.72, 0.1, 'crystal', 0.25], ['F', 4.1, 6, 2.12, 2.72, 0.1, 'crystal', 0.25], ['S', 6.4, 9.7, 2.12, 2.72, 0.1, 'crystal', 0.25], ['F', 6.2, 11, 0, 2.55, 0.06, 'phones', 0.4], ['F', 6.1, 11.4, 2.58, 3.5, 0.18, 'phoneSign', 0.7], ['S', 0.5, 5.4, 0, 4.4, 0.05, 'garage']],
  pictures: { crystal, phones: [500, 265, phones], phoneSign: [530, 92, phoneSign], garage: [294, 264, garage] },
  glows: [['F', 8.6, 1.3, 3.4, 2.6, 2, 1.1], ['F', 2.3, 1.1, 2, 1.8, 1.8, 0.9], ['S', 8, 1.1, 2.6, 1.8, 1.8, 0.9]],
};

const CREAM = 0xcfc8bb, BRONZE = 0x7d6c5c;
const home = (g, w, h) => { ground(g, w, h, '#4d4843'), says(g, 'BeHome', w / 2, h * 0.5, w * 0.84, 'plain', h * 0.38, '#d9d5cf', 800), (g.fillStyle = '#d9d5cf'), g.fillRect(w * 0.14, h * 0.76, w * 0.72, h * 0.03); };
const behome = {
  name: 'kifisias-fokidos behome', at: AT, seed: 31655, levels: 6, gf: 5.3, fh: 3.2, back: 0, first: 1, sun: true, paint: 0xd0b9a2, slab: [0.3, 0xcdc3b4],
  ring: [[23.4, -13.8, 0], [32.4, -4.2, 2], [26.6, 1.7, 2], [29.7, 4.7, 0], [21.5, 13.7, 1], [8.8, 1.1, 1]],
  frames: { G: { wall: 4 }, K: { wall: 5 } }, flats: { rail: 'bars', iron: 0xc2bdb3, cloth: 0x1f4f8c },
  storeys: { 4: [[0.4, 'blind'], [5.6, 'flats'], [7.6, 'blind'], [17.89, 'flats']], 5: [[0.7, 'blind'], [10.6, 'flats'], [20.5, 'flats'], [20.86, 'blind']] },
  plain: [['K', 0, null, -0.8, 5.3, 0, CREAM], ['G', 0, null, -0.8, 5.3, 0, 0xd3c8b4]],
  panes: [['K', 0.6, 2.9, 0.1, 3, 0.05, DOOR], ['K', 3.4, 6.8, 0.25, 3.1, 0.05, BIG, SMALL, 2], ['K', 7.3, 10.7, 0.25, 3.1, 0.05, BIG, SMALL], ['K', 12, 14.4, 0, 2.85, 0.05, SHOP, SMALL], ['K', 15.9, 19.7, 0.25, 3.1, 0.05, BIG, SMALL],
    ['K', 3.4, 6.8, 3.7, 4.85, 0.05, BIG, OFFICE], ['K', 7.3, 10.7, 3.7, 4.85, 0.05, BIG, OFFICE], ['K', 15.9, 19.7, 3.7, 4.85, 0.05, BIG, OFFICE], ['G', 0.5, 3.1, 0.25, 3.1, 0.05, BIG, SMALL], ['G', 8.3, 9.2, 0, 2.2, 0.05, DOOR]],
  boxes: [['K', 10.8, 11.3, -0.8, 5.25, 0, 0.14, BRONZE], ['K', 15.2, 15.7, -0.8, 5.25, 0, 0.14, BRONZE], ['K', 11.35, 11.9, -0.8, 3, 0, 0.06, 0x3a3734], ['K', 14.5, 15.15, -0.8, 3, 0, 0.06, 0x3a3734],
    ...[0, 1, 2, 3, 4, 5, 6, 7, 8].flatMap((k) => (k < 4 ? [[3.5, 8.2], [9.3, 17.8]] : [[3.5, 17.8]]).map(([a, z]) => ['G', a, z, 0.5 + 0.5 * k, 0.53 + 0.5 * k, 0, 0.015, 0x9d9382])), ['G', 5, 7.4, 2.7, 4.1, 0, 0.08, 0xddd4c4],
    // what the shop sets out on the pavement: folding beds in blue and red
    ['K', 7.3, 7.9, -0.1, 0.35, 0.6, 1.9, 0x2f6fa5], ['K', 8.3, 8.9, -0.1, 0.35, 0.6, 1.9, 0xb5382c], ['K', 9.3, 9.9, -0.1, 0.35, 0.6, 1.9, 0xb5382c]],
  cloths: [['K', 3.2, 20.4, 5.2, 1, 0.3, 0xcfc7b6], ['G', 0.2, 3.4, 5.2, 1.5, 1.7, 0xd6cebd], ['K', 9, 19.8, 14.4, 1.6, 0.7, 0x1c4585], ['K', 1, 8.8, 11.2, 1.6, 0.9, 0x1f5e9c]],
  rails: [['K', 3.6, 10.6, -0.1, 0.95, 2.35, 'bars', 0x2b2927], ['K', 12.6, 18.4, -0.1, 0.95, 2.35, 'bars', 0x2b2927], ['K', -7.2, -0.2, 0, 1.1, 1.6, 'bars', 0x201f1e], ['K', -13.2, -10, 0, 1.1, 1.6, 'bars', 0x201f1e], ['K', 0.3, 20.5, 21.3, 1, 0.9, 'bars', 0xc2bdb3]],
  boards: [['K', 11.35, 15.15, 3.05, 5.1, 0.1, 'home', 0.25], ['G', 0.9, 2.7, 3.85, 4.85, 0, 'side', 'cloth']],
  pictures: { home: [456, 246, home], side: [180, 100, home] },
  street: [['clear', 'K', 7.6, 1.7, 1.5, 'tree'], ['mulberry', 'K', 2.6, 2, 0.9], ['bush', 'K', 0.9, 1.9, 0.5], ['mulberry', 'K', -7.7, 2.1, 0.95], ['thicket', 'K', -5.8, 0.9, 0.8], ['thicket', 'K', -2, 0.9, 0.8], ['fan', 'K', -4, 0.9, 0.5], ['bush', 'K', -12.3, 0.9, 0.9]],
  glows: [['K', 13.2, 1.3, 3, 2.6, 2.1, 1.1]],
};

const LILAC = 0xb9b7ba, BRICK = 0xbfb6a4;
function rings(g, w, h) {
  ground(g, w, h, '#17171a'); const x = w * 0.5, y = h * 0.21; (g.fillStyle = '#d9a83c'); for (const [a, b, r] of [[-0.17, 0, 0.075], [0.17, 0, 0.075], [0, -0.03, 0.12], [0, 0.03, 0.12], [-0.09, 0, 0.11], [0.09, 0, 0.11]]) g.beginPath(), g.arc(x + a * w, y + b * h, r * h, 0, 7), g.fill();
  (g.fillStyle = '#e3d2a0'), g.beginPath(), g.arc(x, h * 0.075, w * 0.055, 0, 7), g.fill(), says(g, 'ΚΟΥΛΟΥΡΑΔΕΣ', x, y, w * 0.4, 'comic', h * 0.075, '#2a1a10');
  (g.fillStyle = '#d8d4cc'), g.fillRect(0, h * 0.375, w, 4), (g.fillStyle = '#0f0f11'), g.fillRect(0, h * 0.385, w, h * 0.045); for (let k = 0; k < 7; k++) (g.strokeStyle = '#c9c4b8'), (g.lineWidth = 1.5), g.beginPath(), g.arc(w * (0.1 + 0.133 * k), h * 0.407, h * 0.014, 0, 7), g.stroke();
  (g.fillStyle = '#25252a'), g.fillRect(w * 0.06, h * 0.45, w * 0.88, h * 0.55), lines(g, w * 0.06, h * 0.45, w * 0.88, h * 0.55, 6, '#38383d', 1.5);
}
function socks(g, w, h) {
  ground(g, w, h, '#55585b'), says(g, 'Philippe Matignon', w * 0.5, h * 0.1, w * 0.62, 'brush', h * 0.085, '#d9d9d4', 400), says(g, 'HOUSE SOCKS', w * 0.5, h * 0.225, w * 0.78, 'plain', h * 0.095, '#c4202b', 800);
  (g.fillStyle = '#dedcd6'), g.fillRect(0, h * 0.28, w, 5), (g.fillStyle = '#262a2c'), g.fillRect(w * 0.05, h * 0.3, w * 0.9, h * 0.68); for (let k = 0; k < 12; k++) (g.fillStyle = ['#a9a59c', '#8a5a58', '#4d5a6c'][k % 3]), g.fillRect(w * (0.1 + 0.068 * k), h * (0.56 + 0.12 * (k % 2)), w * 0.04, h * 0.2);
  (g.fillStyle = '#b9bcba'), g.fillRect(w * 0.6, h * 0.29, 5, h * 0.7), g.fillRect(0, h * 0.28, 7, h * 0.72), g.fillRect(w - 7, h * 0.28, 7, h * 0.72);
}
const valance = (g, w, h) => { ground(g, w, h, '#bcb8b2'), scrawl(g, w * 0.08, h * 0.5, w * 0.36, h * 0.5, '#8a4a78', 8), scrawl(g, w * 0.46, h * 0.5, w * 0.46, h * 0.5, '#b04a6c', 10); };
function corner(g, w, h) { // the shop between the red posts: its goods are seen, its name is not
  ground(g, w, h, '#2b2524'), (g.fillStyle = '#b3bcc4'), g.fillRect(w * 0.08, 0, w * 0.84, h * 0.13), (g.fillStyle = '#b5202a'), g.fillRect(w * 0.1, h * 0.16, w * 0.2, h * 0.84), g.fillRect(w * 0.88, 0, w * 0.12, h);
  for (let r = 0; r < 7; r++) for (let k = 0; k < 3; k++) (g.fillStyle = ['#d8d4cc', '#4e7f99', '#caa04a', '#7d3a3a'][(r + k * 2) % 4]), g.fillRect(w * (0.12 + 0.055 * k), h * (0.36 + 0.085 * r), w * 0.045, h * 0.06);
  (g.fillStyle = '#4a4442'), g.fillRect(w * 0.36, h * 0.2, w * 0.46, h * 0.78), lines(g, w * 0.38, h * 0.34, w * 0.42, h * 0.56, h * 0.1, '#9a8f80', 5);
}
function temple(g, w, h) {
  ground(g, w, h, '#cbc7c1'); (g.strokeStyle = '#8f8a84'), (g.lineWidth = 4), g.beginPath(), g.moveTo(w * 0.02, h * 0.18), g.lineTo(w * 0.5, h * 0.05), g.lineTo(w * 0.98, h * 0.18), g.closePath(), g.stroke(), (g.fillStyle = '#a7a29b'), g.fillRect(0, h * 0.21, w, 4), g.fillRect(0, h * 0.37, w, 4), (g.fillStyle = '#6f6b66');
  for (let k = 0; k < 15; k++) if (k % 8 !== 6) g.fillRect(w * (0.1 + 0.054 * k), h * 0.395, w * 0.03, 3), g.fillRect(w * (0.105 + 0.054 * k), h * 0.395, 3, h * 0.035);
  (g.fillStyle = '#b8b3ab'), g.fillRect(0, h * 0.46, w, h * 0.05), (g.fillStyle = '#26282b'), g.fillRect(w * 0.08, h * 0.53, w * 0.84, h * 0.47), mesh(g, w * 0.08, h * 0.53, w * 0.84, h * 0.47, '#77787a');
}
function trips(g, w, h) {
  ground(g, w, h, '#46525c'), (g.fillStyle = '#2c343b'), g.fillRect(w * 0.04, h * 0.4, w * 0.92, h * 0.6), (g.fillStyle = '#c9ccd0'), g.fillRect(0, h * 0.17, w, 3), g.fillRect(0, h * 0.27, w, 3), g.fillRect(w * 0.3, h * 0.4, 5, h * 0.6);
  (g.fillStyle = '#d3203a'), g.fillRect(w * 0.06, h * 0.07, w * 0.17, h * 0.22), (g.strokeStyle = '#f2eeee'), (g.lineWidth = 4), g.beginPath(), g.moveTo(w * 0.09, h * 0.08), g.lineTo(w * 0.2, h * 0.13), g.lineTo(w * 0.09, h * 0.18), g.lineTo(w * 0.2, h * 0.23), g.lineTo(w * 0.09, h * 0.28), g.stroke();
  scrawl(g, w * 0.32, h * 0.13, w * 0.46, h * 0.035, '#d3203a', 5), says(g, 'travel', w * 0.52, h * 0.23, w * 0.42, 'plain', h * 0.095, '#d3203a', 800);
  (g.fillStyle = '#d8d6cf'), g.fillRect(w * 0.4, h * 0.72, w * 0.5, h * 0.14), g.fillRect(w * 0.42, h * 0.5, w * 0.09, h * 0.1), (g.fillStyle = '#c9a54a'), g.fillRect(w * 0.6, h * 0.62, w * 0.1, h * 0.1);
}
const flank = five.map((k) => 4.3 + 3 * k);
const bagels = {
  name: 'kifisias-fokidos bagels', at: AT, seed: 30235, levels: 6, gf: 4.3, fh: 3, back: 0, first: 1, sun: true, paint: LILAC, slab: [0.25, 0xcac7c2],
  ring: [[-24.7, 35.6, 1], [-9.9, 19.2, 0], [0.7, 28.7, 2], [-2.4, 32.2, 2], [-4.6, 30.2, 2], [-16.3, 43.1, 0]],
  frames: { A: { wall: 0 } }, flats: { rail: 'bars', iron: 0xd2cdc2, cloth: false },
  storeys: { 0: [[4.4, 'blind'], [11.3, 'flats'], [18.2, 'flats'], [22.09, 'blind']] },
  plain: [['A', 0, 8.9, -0.8, 4.3, 0, LILAC], ['A', 8.9, 15.5, -0.8, 4.3, 0, 0xae8a78], ['A', 15.5, null, -0.8, 4.3, 0, 0xa6a9b1]],
  panes: [...flank.flatMap((y, k) => [['A', 1.3, 4.3, y + 0.75, y + 2.9, 0.04, WINDOW, 0, 1, k + 1], ['A', 18.5, 21.6, y + 0.75, y + 2.9, 0.04, WINDOW, 0, 1, k + 1]]), ['A', 9.7, 11.9, 0.1, 3.6, 0.05, DOOR]],
  boxes: [...flank.flatMap((y) => [['A', 1.6, 4, y + 0.1, y + 0.75, 0, 0.06, BRICK], ['A', 18.8, 21.3, y + 0.1, y + 0.75, 0, 0.06, BRICK]]), ['A', 0, 1.2, -0.8, 4.2, 0, 0.3, 0xd6d6d6], ['A', 0, 22.09, 19.3, 19.6, 0, 1, 0xcac7c2],
    ['A', 17.6, 21, 2.35, 2.5, 0.9, 2.2, 0xb9b0a2], ['A', 17.6, 17.7, -0.1, 2.35, 0.95, 2.1, 0xb5432f], ['A', 20.9, 21, -0.1, 2.35, 0.95, 1.05, 0x9a9c9e], ['A', 18, 20.6, 0.35, 0.45, 1.05, 1.45, 0x8d8f90]],
  rails: [['A', 0.2, 21.9, 19.6, 0.95, 0.9, 'bars', 0xd2cdc2]],
  cloths: [['A', 4.6, 11.2, 9.95, 1.4, 1.7, 0xcbc7bd], ['A', 4.6, 11.2, 12.95, 1.4, 0.6, 0xcfccc4], ['A', 1.4, 4.1, 13, 0.8, 0.6, 0x5a5a60], ['A', 12, 14.9, 3.35, 0.9, 0.25, 0xbdb6ac]],
  boards: [['A', 1.4, 4.7, 0, 3.85, 0.06, 'rings', 0.2], ['A', 4.85, 8.1, 0, 3.6, 0.06, 'socks', 0.3], ['A', 4.5, 9.7, 3.65, 4.2, 0.5, 'valance'], ['A', 12, 15.5, 0, 3, 0.06, 'corner', 0.2], ['A', 15.6, 18.8, 0, 4.2, 0.06, 'temple'], ['A', 19.1, 21.9, 0, 3.9, 0.06, 'trips', 0.35]],
  pictures: { rings: [314, 366, rings], socks: [309, 342, socks], valance: [364, 39, valance], corner: [280, 240, corner], temple: [272, 357, temple], trips: [252, 351, trips] },
  street: [['mulberry', 'A', 2.4, 2, 0.5], ['mulberry', 'A', 17, 2, 0.5], ['orange', 'A', 21.7, 2, 0.8], ['planter', 'A', 1.5, 0.7], ['planter', 'A', 4.75, 0.7]],
  glows: [['A', 20.5, 1.2, 2.8, 2, 1.9, 1], ['A', 6.5, 1.2, 2.8, 2, 1.9, 1]],
};

const YELLOW = 0xe0c48e, PLASTER = 0xe8dfcc;
const blinds = (g, w, h) => { ground(g, w, h, '#e6ddcb'), (g.fillStyle = '#7b4034'), g.fillRect(w * 0.1, h * 0.08, w * 0.8, h * 0.92), (g.fillStyle = '#c0ab86'), g.fillRect(w * 0.15, h * 0.1, w * 0.7, h * 0.9), lines(g, w * 0.15, h * 0.1, w * 0.7, h * 0.9, 6, '#97835f'); };
const gate = (g, w, h) => { ground(g, w, h, '#ddd4c4'), (g.fillStyle = '#2b2d2c'), g.fillRect(w * 0.12, h * 0.08, w * 0.76, h * 0.92), (g.fillStyle = '#a77b42'); for (const x of [0.12, 0.3, 0.48, 0.66, 0.85]) g.fillRect(w * x, h * 0.08, 7, h * 0.92); for (const y of [0.08, 0.28, 0.46, 0.64, 0.8]) g.fillRect(w * 0.12, h * y, w * 0.76, 6); };
const yellow = {
  name: 'kifisias-fokidos yellow', at: AT, seed: 30228, levels: 6, gf: 4, fh: 3.05, back: 1, first: 1, sun: true, paint: YELLOW, slab: [0.35, PLASTER],
  ring: [[2, 29.7, 0], [6.5, 24.65, 0], [2.4, 21.8, 0], [9.75, 13.6, 1], [25, 27.2, 1], [13.5, 39.9, 0]],
  frames: { Y: { wall: 3 }, B: { wall: 4 } }, flats: { rail: 'bars', iron: 0xe6ddcc, cloth: false },
  storeys: { 3: [[0.4, 'blind'], [8, 'flats'], [11.8, 'blind'], [20, 'flats'], [20.43, 'blind']], 4: [[8.6, 'flats'], [17.13, 'flats']] },
  plain: [['Y', 0, null, -0.8, 4, 0, YELLOW], ['B', 0, null, -0.8, 4, 0, YELLOW]],
  panes: four.map((k) => ['Y', 9.1, 10.7, 4.9 + 3.05 * k, 6.5 + 3.05 * k, 0.04, WINDOW, 0, 1, k + 1]),
  boxes: [['Y', 0, 7.8, 0.85, 1.15, 0, 0.9, PLASTER], ['Y', 12, 18, 0.85, 1.15, 0, 0.9, PLASTER], ['B', 9.4, 17.1, 0.85, 1.15, 0, 0.9, PLASTER], ['Y', 0, 8.3, -0.8, 0.2, 0, 0.08, 0xa58a6c]],
  rails: [['Y', 0.05, 7.75, 1.15, 0.85, 0.85, 'bars', 0xe6ddcc], ['Y', 12.05, 17.95, 1.15, 0.85, 0.85, 'bars', 0xe6ddcc], ['B', 9.45, 17.05, 1.15, 0.85, 0.85, 'bars', 0xe6ddcc]],
  boards: [['Y', 8.5, 11.1, 0, 3.3, 0.06, 'gate'], ...[2.2, 5.4, 12.8, 15.6].map((u) => ['Y', u, u + 1.5, 1.6, 3.4, 0.05, 'blinds']), ...[2.5, 6, 10.5, 13.8].map((u) => ['B', u, u + 1.5, 1.6, 3.4, 0.05, 'blinds'])],
  pictures: { gate: [234, 297, gate], blinds: [120, 144, blinds] },
};

const PALE = 0xddd3bb;
const atelier = (g, w, h) => { ground(g, w, h, '#dcdcd4'), says(g, 'ΑΤΕΛΙΕ ΤΑΠΕΤΣΑΡΙΕΣ', w * 0.5, h * 0.36, w * 0.9, 'comic', h * 0.44, '#2f7a45', 800), (g.fillStyle = '#34363a'); for (let k = 0; k < 17; k++) if (k % 6 !== 4) g.fillRect(w * (0.2 + 0.035 * k), h * 0.72, w * 0.02, h * 0.1); };
const hall = (g, w, h) => { ground(g, w, h, '#26241f'), (g.fillStyle = '#3a3630'), g.fillRect(0, h * 0.1, w, h * 0.3), (g.strokeStyle = '#5d5a52'), (g.lineWidth = 4); for (let k = 0; k < 4; k++) g.strokeRect(w * (0.06 + 0.22 * k), h * 0.46, w * 0.21, h * 0.54); };
const upholsterer = {
  name: 'kifisias-fokidos upholsterer', at: AT, seed: 31645, levels: 5, gf: 4.4, fh: 3.1, back: 1, first: 1, sun: true, paint: PALE, slab: [0.25, 0xd6d0c2],
  ring: [[34.4, -0.3, 2], [48.6, 12.7, 0], [36.7, 26.4, 1], [21.5, 13.7, 0]],
  frames: { U: { wall: 2 } }, flats: { rail: 'bars', iron: 0xd8d2c5, cloth: false },
  storeys: { 2: [[6.7, 'blind'], [15.9, 'flats'], [16.3, 'blind'], [19.8, 'flats']] },
  plain: [['U', 0, 16.2, -0.8, 4.4, 0, 0xcfc6b2], ['U', 16.2, null, -0.8, 4.4, 0, 0xc9aea2]],
  panes: [...[0, 1, 2].map((k) => ['U', 2, 5, 5.3 + 3.1 * k, 6.9 + 3.1 * k, 0.04, WINDOW, 0, 1, k + 1]), ['U', 6.8, 11, 0.1, 3.2, 0.05, BIG, SMALL], ['U', 11.7, 15.7, 0.1, 2.6, 0.05, BIG, SMALL, 2]],
  boxes: [['U', 1.8, 6.3, 3.1, 3.4, 0, 1.2, 0xd0c9ba], ...[6.35, 11.15, 15.85].map((u) => ['U', u, u + 0.35, -0.8, 4.35, 0, 0.12, 0xbfb8aa]), ['U', 11.6, 15.8, 3.4, 4.2, 0, 0.05, 0x55565a], ['U', 16.3, 17, 2.1, 2.7, 0, 0.35, 0xd8d8d2]],
  cloths: [['U', 6.8, 11.1, 4, 1.5, 1.2, 0x55585f], ['U', 7, 15.7, 10.35, 1.4, 1.3, 0x3d7383], ['U', 7, 15.7, 13.4, 1.4, 1.1, 0x138a68], ['U', 0.1, 1.7, 3.8, 1.2, 1, 0xcfc6b8]],
  boards: [['U', 11.6, 15.8, 2.65, 3.35, 0.1, 'atelier', 0.1], ['U', 2.2, 6.1, 0, 3.05, 0.05, 'hall'], ['U', 17.1, 19.6, 0, 3.1, 0.05, 'grey']],
  pictures: { atelier: [420, 70, atelier], hall: [195, 152, hall], grey: [150, 186, roller('#62666a', '#43474b')] },
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '28_21': { 30237: office, 31655: behome, 30228: yellow, 31645: upholsterer }, '27_21': { 30235: bagels } };
