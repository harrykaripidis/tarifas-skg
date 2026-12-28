// The sharp point of Υμηττού with Ευτυχίδου in Παγκράτι. Measured on Mapillary 985634628765108 and 461396965645306 (May 2022), 471966651601083, 843450093293476 and 1203823873804208 (July 2022).
import { BIG, CAFE, CLOTHES, DOOR, OFFICE, SHOP, SMALL, ground, plate, says } from './draw.js';

const AT = [1297, 896];
const FH = 2.95, GF = 4.7, F = (k) => GF + FH * (k - 1);
const CREAM = 0xcdc2a8, PINK = 0xb39a86, SLAB = 0xb4ada0, IRON = 0x8f8c86, MAROON = 0x271113, CANVAS = 0x958e83, WHITE = 0xd9d5ca;

/** Palms, sea and a yellow swoosh: the board of the solarium. The number under it is left out. */
function beach(g, w, h) {
  const f = g.createLinearGradient(0, 0, 0, h);
  for (const [at, col] of [[0, '#7fb7c4'], [0.4, '#dbe9e4'], [0.56, '#cfe6e6'], [0.58, '#4f9fae'], [0.72, '#a9d6d6'], [0.8, '#eef3f0'], [1, '#f4f5f2']]) f.addColorStop(at, col);
  (g.fillStyle = f), g.fillRect(0, 0, w, h);
}
function swoosh(g, x, y, r, a) { (g.strokeStyle = '#e3d23c'), (g.lineWidth = a), (g.lineCap = 'round'), g.beginPath(), g.ellipse(x, y, r, r * 0.42, -0.08, Math.PI * 1.05, Math.PI * 1.9), g.stroke(); }
function fronds(g, w, h, x) {
  g.lineCap = 'round';
  for (let k = 0; k < 15; k += 2) (g.strokeStyle = ['#3f7a3a', '#6d8f3a', '#2f5f35'][k % 3]), (g.lineWidth = h * 0.02), g.beginPath(), g.moveTo(x, -h * 0.05), g.quadraticCurveTo(x + (k - 7) * h * 0.06, h * 0.1, x + (k - 7) * h * 0.1, h * (0.36 - 0.012 * Math.abs(k - 7) ** 1.4)), g.stroke();
}
function tan(g, w, h) {
  beach(g, w, h), fronds(g, w, h, w * 0.08), fronds(g, w, h, w * 0.72);
  (g.strokeStyle = '#7b5636'), (g.lineWidth = h * 0.12), g.beginPath(), g.moveTo(w * 0.8, -h * 0.05), g.quadraticCurveTo(w * 0.93, h * 0.2, w * 1.02, h * 0.55), g.stroke();
  swoosh(g, w * 0.42, h * 0.38, w * 0.33, h * 0.07);
  (g.fillStyle = '#8a5b43'); for (const [x, y, a] of [[0.44, 0.7, 0.035], [0.56, 0.62, 0.05], [0.6, 0.63, 0.03]]) g.beginPath(), g.ellipse(w * x, h * y, w * a, h * 0.032, 0, 0, 7), g.fill();
  says(g, 'KingTan', w * 0.42, h * 0.38, w * 0.56, 'slab', h * 0.23, '#3d4a66'), says(g, 'solarium', w * 0.45, h * 0.54, w * 0.4, 'brush', h * 0.17, '#35506a');
  says(g, 'www.KingTan.gr', w * 0.64, h * 0.88, w * 0.66, 'slab', h * 0.14, '#2f3d63');
}
function machines(g, w, h) {
  beach(g, w, h), fronds(g, w, h, w * 0.9), swoosh(g, w * 0.16, h * 0.62, w * 0.12, h * 0.05), says(g, 'KingTan', w * 0.15, h * 0.7, w * 0.22, 'slab', h * 0.1, '#3d4a66');
  (g.fillStyle = '#dfe5e6'), g.fillRect(w * 0.36, h * 0.3, w * 0.07, h * 0.5), g.fillRect(w * 0.84, h * 0.14, w * 0.03, h * 0.5), g.fillRect(w * 0.9, h * 0.14, w * 0.03, h * 0.5);
  (g.strokeStyle = '#58636b'), (g.lineWidth = 3), g.strokeRect(w * 0.36, h * 0.3, w * 0.07, h * 0.5), g.strokeRect(w * 0.84, h * 0.14, w * 0.09, h * 0.5);
  (g.fillStyle = '#d79a45'), g.fillRect(w * 0.6, h * 0.22, w * 0.16, h * 0.07), g.fillRect(w * 0.6, h * 0.38, w * 0.16, h * 0.05);
  (g.fillStyle = '#b3303a'), g.fillRect(w * 0.55, h * 0.52, w * 0.13, h * 0.035), g.fillRect(w * 0.57, h * 0.55, w * 0.025, h * 0.3), g.fillRect(w * 0.64, h * 0.55, w * 0.015, h * 0.3), g.fillRect(w * 0.54, h * 0.84, w * 0.15, h * 0.03);
  (g.fillStyle = '#4d7f8a'); for (let k = 0; k < 4; k++) g.fillRect(w * 0.73, h * (0.7 + 0.05 * k), w * (0.2 - 0.03 * (k % 2)), h * 0.018);
}
const GREEN = '#2b7f5c';
const crest = (g, x, y, r) => { (g.strokeStyle = GREEN), (g.lineWidth = r * 0.16), g.beginPath(), g.arc(x, y, r, 0, 7), g.stroke(), (g.lineWidth = r * 0.24), g.strokeRect(x - r * 0.45, y - r * 0.5, r * 0.9, r * 1.1); };
function centre(g, w, h) { ground(g, w, h, '#e3e6df'), crest(g, h * 0.62, h * 0.5, h * 0.38), says(g, 'ΠΑΓΚΡΑΤΙΟ', w * 0.58, h * 0.38, w * 0.74, 'plain', h * 0.58, GREEN), says(g, 'ΙΑΤΡΙΚΟ ΚΕΝΤΡΟ ΑΠΕΙΚΟΝΙΣΕΩΝ', w * 0.58, h * 0.82, w * 0.74, 'slab', h * 0.2, GREEN); }
function exams(g, w, h) {
  ground(g, w, h, '#e3e6df'), crest(g, h * 0.6, h * 0.5, h * 0.36);
  ['ΑΚΤΙΝΟΛΟΓΙΚΟ', 'ΥΠΕΡΗΧΟΓΡΑΦΗΜΑΤΑ', 'TRIPLEX ΑΓΓΕΙΩΝ', 'TRIPLEX ΚΑΡΔΙΑΣ'].forEach((t, k) => says(g, t, w * 0.32, h * (0.16 + 0.23 * k), w * 0.34, 'plain', h * 0.2, GREEN));
  ['ΜΑΣΤΟΓΡΑΦΙΕΣ', 'ΟΣΤΙΚΗ ΠΥΚΝΟΤΗΤΑ', 'ΠΑΝΟΡΑΜΙΚΕΣ ΟΔΟΝΤΩΝ', 'TEST ΚΟΠΩΣΕΩΣ'].forEach((t, k) => says(g, t, w * 0.76, h * (0.16 + 0.23 * k), w * 0.42, 'plain', h * 0.2, GREEN));
}
/** The owner's name stood in the middle: red strokes keep its place. */
function photo(g, w, h) {
  ground(g, w, h, '#1d5c9e'), says(g, 'φωτο', w * 0.07, h * 0.5, w * 0.11, 'brush', h * 0.55, '#e6eef4');
  (g.fillStyle = '#b5323c'); for (let k = 0; k < 9; k++) g.fillRect(w * (0.15 + 0.036 * k), h * 0.26, w * 0.008, h * 0.5), g.fillRect(w * (0.15 + 0.036 * k), h * (k % 2 ? 0.26 : 0.66), w * 0.026, h * 0.1);
  (g.fillStyle = '#d9772c'), g.fillRect(w * 0.53, h * 0.12, w * 0.045, h * 0.4), says(g, 'Digital', w * 0.65, h * 0.27, w * 0.13, 'plain', h * 0.36, '#f0f3f5'), says(g, 'Photo Express', w * 0.7, h * 0.6, w * 0.24, 'plain', h * 0.36, '#f0f3f5');
  (g.fillStyle = '#e8eef2'), g.beginPath(), g.arc(w * 0.92, h * 0.38, h * 0.2, 0, 7), g.fill(), (g.fillStyle = '#9fc0dd'), g.fillRect(w * 0.55, h * 0.84, w * 0.4, h * 0.08);
}
function strip(g, w, h) { ground(g, w, h, '#24509a'); (g.fillStyle = '#dfe7f2'); for (let k = 0; k < 8; k++) g.fillRect(w * 0.15, h * (0.05 + 0.12 * k), w * 0.7, h * (k % 3 ? 0.02 : 0.05)); }
const roller = (col, dark) => (g, w, h) => { ground(g, w, h, '#d8d2c5'), (g.fillStyle = col), g.fillRect(4, 4, w - 8, h - 8), (g.fillStyle = dark); for (let y = 6; y < h - 6; y += 6) g.fillRect(4, y, w - 8, 2); };
function pair(g, w, h) {
  ground(g, w, h, '#54453a'), (g.fillStyle = '#3c3029'); for (let y = 4; y < h; y += 6) g.fillRect(0, y, w, 2);
  (g.fillStyle = '#d9d6cc'), g.fillRect(w * 0.33, 0, w * 0.34, h), (g.fillStyle = '#39434a'), g.fillRect(w * 0.355, h * 0.05, w * 0.13, h * 0.9), g.fillRect(w * 0.515, h * 0.05, w * 0.13, h * 0.9);
}
function gilt(g, w, h) { ground(g, w, h, '#cfc3a8'), (g.strokeStyle = '#b08a35'), (g.lineWidth = 4), g.beginPath(); for (let k = 0; k < 7; k++) g.moveTo(w * (0.3 + 0.06 * k), h * 0.5), g.quadraticCurveTo(w * (0.35 + 0.06 * k), h * 0.02, w * (0.34 + 0.06 * k), h * 0.5); g.stroke(); (g.fillStyle = '#8d7c5c'), g.fillRect(w * 0.05, h * 0.68, w * 0.9, h * 0.07), g.fillRect(w * 0.3, h * 0.86, w * 0.65, h * 0.07); }
function bricks(g, w, h) { ground(g, w, h, '#d0a02c'), (g.fillStyle = '#4b3517'); for (let k = 0; k * 11 < h; k++) g.fillRect(0, k * 11, w, 2), g.fillRect(w * (k % 2 ? 0.3 : 0.7), k * 11, 2, 11); }

const up = [1, 2, 3, 4, 5];
const wing = { tint: PINK };
const point = {
  name: 'imittou-h5 point', at: AT, seed: 14200, levels: 6, gf: GF, fh: FH, back: 0, first: 1, sun: true, paint: CREAM, slab: [0.2, SLAB], worn: 0.35,
  ring: [[-23.6, 10.4, 2], [-25, 7.8, 0], [-24.3, -3.9, 1], [-0.3, -0.7, 1], [-0.6, 3.7, 1], [-20.7, 18.9, 0]],
  frames: { B: { wall: 2 }, P: { wall: 3 }, A: { wall: 4 } },
  storeys: { 0: [[3.01, 'blind']], 2: [[6.9, 'blind'], [10.1, 'blind', wing], [13.8, 'blind'], [17.1, 'blind', wing], [24.17, 'blind']], 3: [[4.35, 'blind']], 4: [[8, 'blind'], [10.4, 'blind', { tint: WHITE }], [13.2, 'blind', wing], [15.4, 'blind', { tint: WHITE }], [25.19, 'blind']] },
  plain: [
    ['B', 0, 7.6, -0.8, GF, 0, MAROON], ['B', 7.6, 14.2, -0.8, GF, 0, 0xb5a893], ['B', 14.2, 17.3, -0.8, GF, 0, 0x37363a], ['B', 17.3, 20.6, -0.8, GF, 0, 0xd6d0c4], ['B', 20.6, null, -0.8, GF, 0, 0xcfc3a8],
    ['P', 0, null, -0.8, GF, 0, MAROON], ['A', 0, 10, -0.8, GF, 0, 0xb9b3a5], ['A', 10, null, -0.8, GF, 0, MAROON],
  ],
  panes: [
    ['B', 0.25, 1.6, 0.1, 3.1, 0.05, BIG, CAFE], ['B', 1.8, 4.1, 0.1, 3.1, 0.05, BIG, CAFE, 2], ['B', 4.45, 7.4, 0.1, 3.1, 0.05, BIG, CAFE, 2], ['P', 0.25, 4.1, 0.1, 3.1, 0.05, BIG, CAFE, 3],
    ['B', 7.95, 10.6, 0.5, 2.95, 0.05, SHOP, SMALL], ['B', 11.2, 13.9, 0.1, 2.95, 0.05, SHOP, SMALL], ['B', 15.4, 16.9, 0.1, 2.5, 0.05, SHOP, SMALL], ['B', 18.3, 20.3, 0.4, 3.5, 0.05, BIG, CLOTHES],
    ['B', 20.9, 21.8, 3.85, 4.35, 0.05, BIG, OFFICE], ['B', 22.6, 23.5, 3.85, 4.35, 0.05, BIG, OFFICE],
    ['A', 23.4, 24.95, 0.1, 3.1, 0.05, BIG, CAFE], ['A', 19.6, 22.7, 0.1, 3.1, 0.05, BIG, CAFE, 2], ['A', 14.2, 19.2, 0.1, 3.1, 0.05, BIG, CAFE, 3], ['A', 10.4, 13.6, 0.1, 3.1, 0.05, BIG, CAFE, 2], ['A', 7.5, 9.4, 0.4, 3.2, 0.05, BIG, SMALL], ['A', 4.8, 6.9, 0.4, 3.2, 0.05, BIG, SMALL], ['A', 0.5, 1.8, 0, 2.5, 0.05, DOOR],
    ...up.flatMap((k) => [
      ['B', 3.6, 6, F(k) + 0.05, F(k) + 2.3, 0.04, BIG, 0, 2, k], ['B', 11, 12.8, F(k) + 0.05, F(k) + 2.3, 0.04, BIG, 0, 2, k], ['B', 18, 19.4, F(k) + 0.05, F(k) + 2.3, 0.04, BIG, 0, 1, k], ['B', 21.6, 23, F(k) + 0.05, F(k) + 2.3, 0.04, BIG, 0, 1, k],
      ['A', 3, 4.4, F(k) + 0.05, F(k) + 2.3, 0.04, BIG, 0, 1, k], ['A', 16.8, 18.2, F(k) + 0.05, F(k) + 2.3, 0.04, BIG, 0, 1, k],
    ]),
    ['B', 7.7, 9.5, F(5) + 0.95, F(5) + 2.2, 0.06, BIG, 0, 3, 5], ['B', 7.7, 9.5, F(3) + 0.95, F(3) + 2.2, 0.06, BIG, 0, 2, 3], ['A', 13.4, 15.2, F(5) + 0.95, F(5) + 2.2, 0.06, BIG, 0, 3, 5], ['A', 13.4, 15.2, F(3) + 0.95, F(3) + 2.2, 0.06, BIG, 0, 2, 3],
  ],
  boxes: [
    // each side a hair higher than the next, since the slabs cross at the two bends
    ...up.flatMap((k) => [['B', -1.1, 6.9, F(k) - 0.2, F(k), 0, 1.1, SLAB], ['P', -0.3, 5.4, F(k) - 0.19, F(k) + 0.01, 0, 1.09, SLAB], ['A', 15.5, 25.6, F(k) - 0.21, F(k) - 0.01, 0, 1.08, SLAB], ['B', 10.2, 13.7, F(k) - 0.2, F(k), 0, 0.9, SLAB], ['B', 17.3, 23.9, F(k) - 0.2, F(k), 0, 1.1, SLAB], ['A', 2, 7.9, F(k) - 0.2, F(k), 0, 1.1, SLAB]]),
    ['P', -0.25, 5.35, 4.8, 7.55, 1.08, 1.16, 0x6d6a64], ['B', -1.05, 3.3, 4.8, 7.55, 1.08, 1.16, 0x6d6a64], ['A', 20.2, 25.45, 4.8, 7.55, 1.08, 1.16, 0x6d6a64],
    ['P', -0.45, 5.45, 7.66, 8.8, 1.1, 1.2, 0xd5d8d1], ['B', -1.15, 6.3, 7.66, 8.8, 1.1, 1.2, 0xd5d8d1], ['A', 24.2, 25.6, 7.66, 8.8, 1.1, 1.2, 0xd5d8d1],
    ...[[0, 0.2], [1.62, 1.78], [4.12, 4.42], [7.42, 7.62]].map(([a, z]) => ['B', a, z, -0.8, 3.2, 0, 0.12, WHITE]), ['B', 0, 7.6, 2.55, 2.67, 0.05, 0.11, WHITE], ['B', 0, 7.6, 3.1, 3.22, 0.05, 0.13, WHITE],
    ['P', 0, 0.2, -0.8, 3.2, 0, 0.12, WHITE], ['P', 4.12, 4.35, -0.8, 3.2, 0, 0.12, WHITE], ['P', 0, 4.35, 3.1, 3.22, 0.05, 0.13, WHITE],
    ['B', 3.4, 4.3, 3.6, 4.2, 0, 0.4, 0xcfccc2], ['B', 12, 12.8, 3.95, 4.45, 0, 0.35, 0xcfccc2], ['B', 13, 13.8, 3.95, 4.45, 0, 0.35, 0xcfccc2], ['B', 14.5, 15.2, 3.8, 4.35, 0, 0.35, 0xcfccc2], ['B', 7, 7.6, 6.3, 6.85, 0, 0.45, 0x77736c],
    ['B', 22, 23, -0.2, 2.3, 0, 0.06, 0x7c1f22],
    ...[2, 7, 9.5].map((u) => ['A', u, u + 0.4, -0.8, GF, 0, 0.15, WHITE]),
    ['B', 0, 24.17, 19.45, 20, -0.25, 0.02, CREAM], ['A', 0, 25.19, 19.45, 20, -0.25, 0.02, CREAM], ['P', 0, 4.35, 19.45, 19.99, -0.25, 0.02, CREAM],
  ],
  rails: [
    ...up.flatMap((k) => [['B', 10.25, 13.65, F(k), 0.95, 0.85, 'bars', IRON], ['B', 17.35, 23.85, F(k), 0.95, 1.05, 'bars', IRON], ['A', 2.05, 7.85, F(k), 0.95, 1.05, 'bars', IRON]]),
    ...[3, 4, 5].flatMap((k) => [['B', -1.1, 6.85, F(k), 0.95, 1.05, 'bars', IRON], ['P', -0.5, 5.45, F(k), 0.95, 1.05, 'bars', IRON], ['A', 15.55, 25.7, F(k), 0.95, 1.03, 'bars', IRON]]),
    ['B', 3.3, 6.85, F(1), 0.95, 1.05, 'bars', IRON], ['A', 15.55, 20.2, F(1), 0.95, 1.03, 'bars', IRON], ['A', 15.55, 24.2, F(2), 0.95, 1.03, 'bars', IRON],
    ['B', 0, 24.1, 20, 0.7, -0.1, 'bars', IRON], ['A', 0, 25.1, 20, 0.7, -0.1, 'bars', IRON], ['P', 0, 4.35, 20, 0.7, -0.1, 'bars', IRON],
    ['P', 0.6, 5, 0.35, 0.95, 2.6, 'bars', 0x3d3a36],
  ],
  cloths: [['P', -0.3, 5, 4.45, 1.9, 1.7, CANVAS], ['A', 21.7, 25.1, 4.45, 1.9, 1.6, CANVAS], ['A', 17.6, 21.5, 4.3, 1.8, 1.2, 0x3c0f17], ['B', 15.2, 17.1, 2.75, 0.7, 0.3, 0x4a4a4e], ['A', 2.2, 7.7, F(2) + 2.7, 1.2, 0.5, 0x35483c], ['A', 2.2, 7.7, F(5) + 2.7, 1.2, 0.5, 0x4a4f49], ['B', 10.4, 13.5, F(4) - 0.25, 0.9, 1, 0xc4bdae]],
  boards: [
    ['P', -0.25, 5.35, 4.8, 7.55, 1.18, 'tan', 0.1], ['B', -1.05, 3.3, 4.8, 7.55, 1.18, 'tan2', 0.1], ['A', 20.2, 25.45, 4.8, 7.55, 1.18, 'machines', 0.1],
    ['P', -0.45, 5.45, 7.66, 8.8, 1.22, 'centre', 0.2], ['B', -1.15, 6.3, 7.66, 8.8, 1.22, 'exams', 0.2],
    ['B', 4, 6, F(3) + 0.15, F(3) + 0.85, 1.12, 'clinic'], ['A', 15.8, 18.2, F(3) + 0.15, F(3) + 0.85, 1.1, 'clinic'],
    ['B', 7.7, 14.1, 3, 3.75, 0.2, 'photo', 0.3], ['B', 10.65, 11.15, 0.2, 2.95, 0.08, 'strip', 0.1], ['B', 15.3, 17, 2.85, 3.4, 0.06, 'jewel', 0.2], ['B', 17.6, 20.2, 3.65, 4.6, 0.06, 'fresh', 0.2], ['B', 20.9, 23.9, 2.6, 3.5, 0.06, 'gilt'],
    ['A', 22.8, 23.3, 0, 3.1, 0.08, 'bricks'], ['A', 2.6, 4.6, 0, 3, 0.06, 'dark'],
    ...[2, 3, 4, 5].map((k) => ['P', 0.4, 4, F(k) + 0.1, F(k) + 2.3, 0.05, 'pair']),
    ...up.flatMap((k) => [['B', 14.4, 16.2, F(k) + 0.95, F(k) + 2.2, 0.06, k > 3 ? 'pale' : 'brown'], ['A', 8.3, 10.1, F(k) + 0.95, F(k) + 2.2, 0.06, k > 2 ? 'pale' : 'brown']]),
    ...[1, 2, 4].flatMap((k) => [['B', 7.7, 9.5, F(k) + 0.95, F(k) + 2.2, 0.06, k > 3 ? 'pale' : 'brown'], ['A', 13.4, 15.2, F(k) + 0.95, F(k) + 2.2, 0.06, k > 3 ? 'pale' : 'brown']]),
    ...up.flatMap((k) => [['A', 20, 22, F(k) + 0.05, F(k) + 2.3, 0.05, 'brown'], ['A', 5.3, 6.9, F(k) + 0.05, F(k) + 2.3, 0.05, 'pale'], ['B', 19.7, 21.3, F(k) + 0.05, F(k) + 2.3, 0.05, 'brown']]),
  ],
  pictures: {
    tan: [583, 286, tan], tan2: [452, 286, tan], machines: [473, 248, machines], centre: [600, 116, centre], exams: [690, 106, exams], photo: [690, 81, photo], strip: [50, 270, strip],
    clinic: plate(180, 60, '#2d5f9c', [['ΙΑΤΡΕΙΟ', 0.52, 'plain', 34, '#e9eef2']]), jewel: plate(190, 62, '#37363a', [['jewel box', 0.5, 'plain', 32, '#dcdcda']]), fresh: plate(280, 102, '#d6d0c4', [['fresh', 0.48, 'plain', 92, '#b0283c']]),
    gilt: [300, 90, gilt], bricks: [50, 300, bricks], dark: [120, 180, roller('#2a2a2b', '#1a1a1b')], brown: [110, 80, roller('#4d3a31', '#382a24')], pale: [110, 80, roller('#c9c4b8', '#aaa598')], pair: [180, 110, pair],
  },
  street: [
    ['clear', 'P', -1.7, 6.3, 2, 'tree'], ['clear', 'A', 4.8, 5.4, 2, 'tree'], ['clear', 'A', 28.8, 5.4, 2, 'tree'],
    ['mulberry', 'A', 2.8, 3.1, 1], ['mulberry', 'A', 10.5, 3.1, 1], ['mulberry', 'A', 19.9, 3.1, 1], ['mulberry', 'B', 8, 2.1, 0.6],
    ...[1.2, 2.4, 3.6, 4.7].map((u) => ['planter', 'P', u, 2.2]),
  ],
  glows: [['P', 2.2, 1.4, 3, 2.8, 1.9, 1], ['B', 11, 1.2, 3, 2.8, 2, 1.2]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '23_30': { 14200: point } };
