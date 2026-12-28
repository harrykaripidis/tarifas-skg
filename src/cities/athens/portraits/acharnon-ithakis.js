// Αχαρνών with Ιθάκης and Περγάμου. Measured on Mapillary 1272630163564399, 1220955535421276, 755663505709803 and 176184844893891 (July 2022), 773535627259463 and 771548350593216 (August 2022),
// and on 3160966344171269 and 372496134829341 (April 2022) for what trees and cars hid later.
// The bakery and the block of the pharmacy stand on pillars: their shops are on inner walls, with frames of their own.
import { BAKERY, BIG, DOOR, OFFICE, PHARMACY, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [-637, -2589];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const LOUD = ['#c2452f', '#d9a531', '#3f7d52', '#2f5f9c', '#d8d2c4', '#8a3f6b', '#2b2b30'];
const shelves = (seed, rows, back, cols, bars) => (g, w, h) => { // low packets, tins and bottles of uneven height: tall narrow ones look like books
  ground(g, w, h, back); const r = dice(seed), a = h / rows, pick = () => cols[Math.floor(r() * cols.length)];
  for (let y = 0; y < rows; y++) { const foot = a * (y + 0.94); for (let x = 2; x < w; ) { const c = pick(), n = 1 + Math.floor(3 * r()), b = 6 + 9 * r(), t = a * (0.25 + 0.4 * r()), round = r() < 0.4; for (let k = 0; k < n; k++, x += b + 1) { (g.fillStyle = c), g.beginPath(), round ? g.ellipse(x + b / 2, foot - t / 2, b / 2, t / 2, 0, 0, 7) : g.rect(x, foot - t, b, t), g.fill(), (g.fillStyle = 'rgba(240,236,224,.55)'), g.fillRect(x + 1, foot - t * 0.6, b - 2, t * 0.2); } x += 5 * r(); } (g.fillStyle = 'rgba(205,205,198,.35)'), g.fillRect(0, foot, w, 2); }
  (g.fillStyle = 'rgba(12,14,18,.42)'), g.fillRect(0, 0, w, h), (g.fillStyle = '#c9c9c5'); for (let k = 0; bars && k <= bars; k++) g.fillRect((w * k) / bars - 4, 0, 8, h);
};
/** Clothes on hangers in two rows, with a dark way in between them. */
const clothes = (g, w, h) => { ground(g, w, h, '#141518'); const r = dice(5); for (const [y, t] of [[0.04, 0.32], [0.45, 0.42]]) for (let x = 6; x < w - 20; x += 17 + 8 * r()) { if (x > w * 0.4 && x < w * 0.64 && y > 0.1) continue; const b = 22 + 10 * r(), z = h * t * (0.6 + 0.4 * r()), c = ['#2b2d35', '#4a3f3a', '#6d2a30', '#33425f', '#6b675e', '#a85f2a', '#87857d', '#25262a'][Math.floor(8 * r())]; (g.fillStyle = c), g.beginPath(), g.moveTo(x + b * 0.35, h * y), g.lineTo(x + b * 0.65, h * y), g.lineTo(x + b, h * y + z * 0.25), g.lineTo(x + b * 0.85, h * y + z), g.lineTo(x + b * 0.15, h * y + z), g.lineTo(x, h * y + z * 0.25), g.fill(); } };
/** The bags hang in a row under the awning, before the panes. */
const bags = (g, w, h) => { shelves(11, 9, '#33363a', LOUD, 4)(g, w, h); const r = dice(13); for (let x = 4; x < w - 20; x += 25) { const b = 20 + 8 * r(), y = h * (0.03 + 0.05 * r()); (g.fillStyle = ['#2b2d38', '#b8323a', '#3a5f9c', '#d0a63a', '#7a3a68', '#3b3b3f'][Math.floor(6 * r())]), g.beginPath(), g.roundRect(x, y, b, b * 1.3, 7), g.fill(), (g.fillStyle = 'rgba(0,0,0,.3)'), g.fillRect(x + 4, y + b * 0.7, b - 8, b * 0.4); } };
const roller = (col, dark) => (g, w, h) => { ground(g, w, h, col), (g.fillStyle = dark); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2.5); };
const scribble = (seed, back, cols) => (g, w, h) => { if (back) ground(g, w, h, back); const r = dice(seed); for (const c of cols) { (g.strokeStyle = c), (g.lineWidth = h * 0.07), g.beginPath(), g.moveTo(w * 0.05, h * 0.6); for (let x = 0.1; x < 0.95; x += 0.05) g.lineTo(w * x, h * (0.2 + 0.6 * r())); g.stroke(); } };

const RED = '#c22a33';
function fashion(g, w, h) {
  ground(g, w, h, '#ece8e4'), (g.fillStyle = RED), g.fillRect(0, h * 0.57, w, h * 0.13), g.fillRect(0, h * 0.93, w, h * 0.07), g.fillRect(0, 0, w * 0.015, h);
  says(g, 'Fashion shop', w * 0.48, h * 0.31, w * 0.52, 'plain', h * 0.46, '#26262a', 800), says(g, 'Fashion for all kind of season', w * 0.42, h * 0.64, w * 0.5, 'plain', h * 0.1, '#f4ecec');
  const shirt = (x, y, s, c) => { (g.fillStyle = c), g.fillRect(x - s * 0.28, y, s * 0.56, s), g.beginPath(), g.moveTo(x - s * 0.28, y), g.lineTo(x - s * 0.55, y + s * 0.6), g.lineTo(x - s * 0.36, y + s * 0.66), g.lineTo(x, y + s * 0.2), g.lineTo(x + s * 0.36, y + s * 0.66), g.lineTo(x + s * 0.55, y + s * 0.6), g.lineTo(x + s * 0.28, y), g.fill(); };
  for (const x of [0.07, 0.14, 0.8, 0.87, 0.94]) shirt(w * x, h * 0.08, h * 0.4, '#35353a'); for (let k = 0; k < 16; k++) shirt(w * (0.05 + 0.058 * k), h * 0.73, h * 0.18, ['#3a3a40', '#8f2f35', '#77787c'][k % 3]);
}
function mobile(g, w, h) {
  ground(g, w, h, '#eceae8'), (g.fillStyle = RED), g.fillRect(0, h * 0.86, w, h * 0.14), says(g, 'Smart Mobile', w * 0.52, h * 0.2, w * 0.86, 'slab', h * 0.27, '#2a2a2e'), says(g, 'Mobile & Laptop service', w * 0.5, h * 0.42, w * 0.8, 'slab', h * 0.14, '#4a4a50', 500);
  (g.fillStyle = '#b9474c'); for (let k = 0; k < 9; k++) g.fillRect(w * (0.12 + 0.085 * k), h * 0.56, w * 0.055, h * 0.06), g.fillRect(w * (0.12 + 0.085 * k), h * 0.68, w * 0.045, h * 0.1);
}
function money(g, w, h) {
  ground(g, w, h, RED), (g.fillStyle = '#f1efee'), g.beginPath(), g.moveTo(w * 0.1, h * 0.06), g.lineTo(w * 0.97, h * 0.06), g.lineTo(w * 0.97, h * 0.94), g.lineTo(w * 0.02, h * 0.94), g.fill();
  (g.strokeStyle = RED), (g.lineWidth = h * 0.1), g.beginPath(), g.arc(w * 0.2, h * 0.5, h * 0.17, -0.6, 4.6), g.stroke(), g.beginPath(), g.moveTo(w * 0.14, h * 0.58), g.lineTo(w * 0.27, h * 0.36), g.stroke();
  says(g, 'MoneyGram', w * 0.63, h * 0.46, w * 0.62, 'plain', h * 0.25, '#2c2c30'), says(g, 'money transfer', w * 0.63, h * 0.68, w * 0.4, 'plain', h * 0.12, '#55555a', 500);
}
function school(g, w, h) {
  ground(g, w, h, '#a9d3e6'), says(g, 'ΚΕΝΤΡΟ ΞΕΝΩΝ ΓΛΩΣΣΩΝ', w * 0.5, h * 0.2, w * 0.94, 'plain', h * 0.27, '#1d3478', 800), says(g, 'LCC', w * 0.12, h * 0.58, w * 0.18, 'slab', h * 0.36, '#1d3478');
  ['ΑΓΓΛΙΚΑ', 'ΓΑΛΛΙΚΑ', 'ΓΕΡΜΑΝΙΚΑ', 'ΙΤΑΛΙΚΑ'].forEach((t, k) => says(g, t, w * (0.33 + 0.19 * k), h * 0.68, w * 0.17, 'plain', h * 0.12, '#1d3478')), (g.fillStyle = '#1d3478'), g.fillRect(0, h * 0.82, w, h * 0.18);
  [['#24408e', '#c8313a'], ['#24408e', '#c8313a'], ['#222', '#d9b02f'], ['#2f7d4a', '#c8313a']].forEach(([a, b], k) => { const x = w * (0.28 + 0.19 * k); (g.fillStyle = '#f2f2f0'), g.fillRect(x, h * 0.4, w * 0.1, h * 0.18), (g.fillStyle = a), g.fillRect(x, h * 0.4, w * 0.033, h * 0.18), (g.fillStyle = b), g.fillRect(x + w * 0.067, h * 0.4, w * 0.033, h * 0.18); });
}

const WHITE = 0xeef0f1, DULL = 0xb4b1a9, SLAB = 0xcfd0cf;
const white = {
  name: 'acharnon-ithakis white', at: AT, seed: 21715, levels: 3, gf: 5.1, fh: 3.6, back: 0, first: 1, sun: true, paint: WHITE, slab: [0.2, SLAB],
  ring: [[23.4, -15.1, 2], [22.9, -9.7, 2], [16.1, -10, 2], [16.1, -8.3, 2], [26.4, -7.6, 0], [24.9, 0.8, 1], [9, -2.4, 1], [8.65, -14.1, 0]],
  frames: { I: { wall: 5 }, W: { wall: 6 } },
  storeys: { 5: [[16.21, 'blind']], 6: [[11.7, 'blind']] },
  plain: [['W', 0, null, -0.8, 5.1, 0, 0xc9c6bf], ['I', 0, 5.5, -0.8, 5.1, 0, 0xc9c6bf], ['I', 5.5, null, -0.8, 5.1, 0, DULL, 0.4]],
  panes: [
    // the layer has wall round its window: a pane is a whole storey high
    ...[0, 1].flatMap((k) => [['W', 0.6, 3.1, 0.04], ['W', 4.1, 7.6, 0.14], ['W', 8.9, 11.6, 0.04], ['I', 0.5, 3.2, 0.04], ['I', 3.6, 6.3, 0.04], ['I', 9.8, 13, 0.54], ['I', 13.4, 16, 0.04]].map(([f, a, z, o]) => [f, a, z, 5.12 + 3.6 * k, 8.65 + 3.6 * k, o, WINDOW, 0, 1, k + 1])),
    ['I', 7.6, 9.1, 0, 2.7, 0.05, DOOR], ['I', 9.5, 12, 1.5, 4.7, 0.05, WINDOW, 0, 1, 1], ['I', 13, 15.5, 1.5, 4.7, 0.05, WINDOW, 0, 1, 1],
  ],
  boxes: [
    ['W', 3.2, 8, 5.1, 14.5, -3, 0.1, WHITE], ['W', 3, 8.2, 14.5, 14.72, -3, 0.3, SLAB], ['I', 6.9, 13.2, 5.1, 14.5, -4, 0.5, WHITE], ['I', 6.7, 13.4, 14.5, 14.71, -4, 0.7, SLAB],
    ['W', 0, 3.2, 12.3, 13.1, -0.25, 0, WHITE], ['W', 8.2, 11.68, 12.2, 12.42, 0, 1, SLAB], ['I', 0.02, 6.7, 12.2, 12.41, 0, 1, SLAB], ['I', 13.4, 16.1, 12.2, 12.41, 0, 1, SLAB],
    ...[5.1, 8.7].flatMap((y) => [['W', 8.2, 11.7, y - 0.05, y + 0.17, 0, 1, SLAB], ['I', -0.9, 6.8, y - 0.06, y + 0.16, 0, 1, SLAB], ['I', 13.3, 16.1, y - 0.06, y + 0.16, 0, 1, SLAB]]),
    ['I', 6.9, 9.7, 3.1, 3.3, 0, 1.1, 0x9c9a93], ['I', 5.8, 6.7, 3.2, 3.85, 0, 0.35, 0xd6d6d0], ['I', 8.2, 9.1, 3.6, 4.25, 0, 0.35, 0xd6d6d0], ['I', 9.9, 10.7, 4, 4.6, 0, 0.35, 0xd0d0ca],
    ['I', 9.9, 11.4, -0.1, 0.6, 0, 0.04, 0x2c2d2f], ['I', 13.2, 14.8, -0.1, 0.6, 0, 0.04, 0x2c2d2f], ['W', -1.6, 0, -0.8, 1, -0.2, 0, 0xc9b98c],
  ],
  rails: [['W', -1.6, 0, 1, 1.5, -0.1, 'bars', 0xcfc49a], ...[5.27, 8.87].flatMap((y) => [['W', 8.2, 11.7, y, 0.9, 0.95, 'bars', 0x8d9194], ['I', -0.9, 6.8, y, 0.9, 0.95, 'bars', 0x8d9194], ['I', 13.3, 16.1, y, 0.9, 0.95, 'bars', 0x8d9194]])],
  cloths: [['W', 0.4, 6.5, 3.85, 1.7, 0.9, 0xb5a5a0], ['W', 6.7, 11.7, 3.85, 1.7, 0.9, 0xddd2b4], ['I', 0.1, 5.4, 3.85, 1.6, 0.9, 0xd8ccae]],
  boards: [
    ['W', 0.05, 6.6, 3.9, 5.03, 0.16, 'fashion', 0.15], ['W', 6.6, 9.2, 3.9, 5.03, 0.16, 'mobile', 0.15], ['W', 9.2, 11.7, 3.9, 5.03, 0.16, 'money', 0.25], ['I', 0, 2.7, 3.9, 5.03, 0.16, 'money', 0.25], ['I', 2.7, 5.4, 3.9, 5.03, 0.16, 'mobile', 0.15],
    ['W', 8.2, 11.7, 5.3, 6.3, 1.03, 'school'], ['I', 0, 3.5, 5.3, 6.3, 1.03, 'school'], ['W', 0.7, 2.3, 0, 2.8, 0.06, 'gate'], ['W', 2.6, 6.8, 0, 3.8, 0.06, 'clothes', 0.12], ['W', 7, 11.6, 0, 3.8, 0.06, 'bags', 0.18], ['I', 0.1, 5.3, 0, 3.8, 0.06, 'bags', 0.18],
    ['I', 11.2, 13.8, 0.9, 1.6, 0.07, 'tag'],
  ],
  pictures: {
    fashion: [690, 119, fashion], mobile: [290, 126, mobile], money: [280, 126, money], school: [440, 126, school], gate: [100, 170, (g, w, h) => { ground(g, w, h, '#9a9892'), (g.fillStyle = '#e4e2dc'); for (let x = 2; x < w; x += 9) g.fillRect(x, 0, 5, h); g.fillRect(0, h * 0.45, w, 8); }],
    clothes: [340, 308, clothes], bags: [380, 314, bags], tag: [200, 64, scribble(9, '#b4b1a9', ['#3b3a3c'])],
  },
  street: [['clear', 'W', 5.4, 4.9, 1.8, 'tree'], ['orange', 'W', 4.7, 3, 0.6], ['mulberry', 'W', 0.4, 3, 0.8], ['orange', 'I', 11.1, 2, 1], ['cabinet', 'W', 2.2, 3.1], ['bollard', 'W', 9.4, 3.2], ['bollard', 'W', 11.4, 3.2], ['bollard', 'I', 0.6, 2.6], ['bollard', 'I', 2.2, 2.6]],
  glows: [['W', 9.3, 1.3, 3.2, 3, 2, 1.2], ['I', 2.7, 1.2, 3, 2.8, 1.8, 1.1]],
};

const BAKE = '#d9bb55', INK = '#2b2f78';
const word = (text, face = 'plain', col = INK) => (g, w, h) => { ground(g, w, h, BAKE), (g.fillStyle = '#b89a3c'); for (let x = 0; x < w; x += 34) g.fillRect(x, 0, 2, h); says(g, text, w / 2, h * 0.54, w * 0.94, face, h * 0.72, col, 800); };
function food(g, w, h) { // the panels are photographs of loaves, buns and sweets
  const r = dice(23), b = w / 4; [['#7a3d1c', '#d9a25a'], ['#c9702a', '#f0c67c'], ['#5e2a18', '#c98a52'], ['#d98a2b', '#f3dca4']].forEach(([a, c], k) => { (g.fillStyle = a), g.fillRect(b * k, 0, b - 4, h); for (let n = 0; n < 26; n++) (g.fillStyle = n % 3 ? c : '#8c4a24'), g.beginPath(), g.ellipse(b * k + 12 + (b - 28) * r(), h * (0.05 + 0.9 * r()), 13, 8, 3 * r(), 0, 7), g.fill(); (g.fillStyle = '#d8d0c0'), g.fillRect(b * (k + 1) - 5, 0, 5, h); });
}
const PINK = 0xc2ad9b, PILLAR = 0xcac3b8, STAIN = 0xb39c88;
const bakery = {
  name: 'acharnon-ithakis bakery', at: AT, seed: 23729, levels: 7, gf: 4.7, fh: 3.05, back: 0, first: 1, sun: true, paint: PINK, slab: [0.22, 0xb5aa9c], worn: 0.3,
  flats: { rail: 'bars', iron: 0x4a4440, cloth: 0x1f7a5c, stripes: false },
  ring: [[-23.7, 1, 1], [-14.9, 1, 1], [-14.9, 4.4, 1], [-9.4, 4.4, 1], [-9.3, 26.4, 1], [-23.6, 26.5, 2]],
  frames: { P: { wall: 0 }, C: { wall: 1 }, N: { wall: 2 }, M: { wall: 3 }, S: { wall: 4 }, A: { wall: 3, from: [5.4, -5.5], to: [22, -5.5] }, end: { wall: 3, from: [5.4, 0], to: [5.4, -5.5] } },
  storeys: { 0: [[8.78, 'flats']], 1: [[3.4, 'blind']], 2: [[5.5, 'blind']], 3: [[5.4, 'flats', { tint: 0xd8c99a, cloth: 0xc9c3b4 }], [12.5, 'blind'], [22, 'flats']] },
  plain: [['P', 0, null, -0.8, 4.7, 0, 0xc4b29c, 0.4], ['C', 0, null, -0.8, 4.7, 0, 0xc4b8a2], ['M', 0, 5.4, -0.8, 4.7, 0, 0xcfc4a2], ['S', 0, null, -0.8, 4.7, 0, 0xcfc4a2], ['A', 0, null, -0.8, 4.7, 0, 0xc4b8a2], ['end', 0, null, -0.8, 4.7, 0, 0xc4b8a2]],
  panes: [
    ...[0, 1, 2, 3, 4, 5].map((k) => ['M', 9.3, 12.1, 4.72 + 3.05 * k, 7.72 + 3.05 * k, 0.04, WINDOW, 0, 1, k + 1]),
    ['P', 1, 4.5, 0.3, 3.1, 0.05, BIG, BAKERY], ['P', 5, 8.1, 0.6, 2.9, 0.05, BIG, SMALL], ['P', 1, 4.5, 3.25, 4.2, 0.05, BIG, 0, 4], ['P', 5, 8.1, 3.05, 4.2, 0.05, BIG, 0, 2],
    ['M', 0.3, 5.1, 0.3, 3.1, 0.05, BIG, SMALL, 3], ['C', 0.3, 3.1, 0.2, 2.9, 0.05, BIG, BAKERY, 2], ['A', 12.4, 16.2, 0.2, 3.1, 0.05, BIG, BAKERY, 3], ['A', 10.2, 11.8, 0, 2.5, 0.05, DOOR], ['S', 2, 6, 0.3, 3, 0.05, BIG, SMALL, 2],
  ],
  boxes: [
    ...[5.4, 8.7, 12, 15.2, 18.3, 19, 21.45].map((u) => ['M', u, u + 0.52, -0.8, 4.7, -0.6, 0, PILLAR]), ['M', 5.4, 21.98, 4.35, 4.7, -0.3, 0, STAIN], ['N', 0.6, 5.5, 4.35, 4.69, -0.3, 0, STAIN],
    ['P', 0, 0.35, -0.8, 4.5, 0, 0.12, 0xd6cab4], ['P', 4.55, 4.95, -0.8, 4.5, 0, 0.12, 0xb98f74], ['P', 8.2, 8.7, -0.8, 4.5, 0, 0.12, 0xd6cab4], ['P', 0, 8.78, 4.5, 4.72, 0, 1, 0xa5937f],
    ...[3.6, 7.6].map((u) => ['A', u, u + 0.4, -0.8, 3.4, 0, 0.12, PILLAR]), ['M', 9.7, 11.7, 4.98, 5.12, 0, 0.4, 0xb5aa9c],
    ['N', 1.9, 2.15, 4.7, 23, 0, 0.18, STAIN], ['M', 12.5, 22.1, 23, 23.25, -0.2, 1.2, 0xd8d2c5],
  ],
  floors: [['M', [[5.4, 0], [22, 0], [22, -5.5], [5.4, -5.5]], 4.68, false, 0x9c8b7a]],
  rails: [['M', 9.75, 11.65, 5.12, 0.85, 0.38, 'bars', 0x3a3632]],
  cloths: [['C', 0.1, 3.3, 3.35, 1.3, 0.6, 0xd2b684], ['M', 0, 5.4, 3.9, 1.3, 0.5, 0x232326], ['M', 12.7, 17.2, 7.6, 1.5, 1.2, 0xd3cdc0], ['M', 17.4, 21.8, 7.6, 1.5, 1.2, 0xcfc8ba], ...[1, 2, 3, 5].flatMap((k) => [['M', 12.7, 17.2, 7.6 + 3.05 * k, 1.5, 0.8, 0x1b7a5b], ['M', 17.4, 21.8, 7.6 + 3.05 * k, 1.5, 0.9, 0x23805f]])],
  boards: [
    ['A', 0.6, 4.9, 3.5, 4.4, 0.08, 'artos', 0.12], ['A', 4.9, 9.9, 3.5, 4.4, 0.08, 'name', 0.12], ['A', 9.9, 16.6, 3.5, 4.4, 0.08, 'sweet', 0.12], ['C', 0, 3.38, 3.5, 4.4, 0.08, 'astiki', 0.12],
    ['A', 0.9, 3.5, 0.9, 3.3, 0.07, 'food', 0.08], ['A', 4.1, 7.5, 0.9, 3.3, 0.07, 'food', 0.08], ['A', 8.1, 10, 0.9, 3.3, 0.07, 'food', 0.08], ['M', 0, 5.4, 3.95, 4.6, 0.08, 'therapies', 0.15],
    ...[8.7, 15.2, 21.45].map((u) => ['M', u + 0.04, u + 0.48, 0.8, 2.3, 0.02, 'bills']), ['N', 0.05, 0.55, 0.8, 2.3, 0.03, 'bills'], ['M', 12.6, 17.3, 4.85, 5.7, 1.3, 'reed'], ['M', 17.3, 21.95, 4.85, 5.7, 1.3, 'reed'],
  ],
  pictures: {
    artos: [430, 90, word('ΑΡΤΟΠΟΙΪΑ')], name: [500, 90, word('Μανούσος', 'brush', '#a8232b')], sweet: [670, 90, word('ΖΑΧΑΡΟΠΛ')], astiki: [340, 90, word('ΑΣΤΙΚΗ')], food: [400, 280, food], therapies: plate(480, 58, '#1c1c1f', [['Therapies', 0.52, 'brush', 40, '#eceae6']]),
    bills: [56, 180, (g, w, h) => { ground(g, w, h, '#cac3b8'); const r = dice(31); for (let k = 0; k < 13; k++) (g.fillStyle = ['#e9e6df', '#b7564e', '#8fa9bd', '#6a5d72', '#ddd6b8'][k % 5]), g.fillRect(w * 0.6 * r(), h * 0.88 * r(), w * 0.42, h * 0.13); }], reed: [320, 60, (g, w, h) => { ground(g, w, h, '#7a4f3a'), (g.fillStyle = '#5c3a2b'); for (let x = 0; x < w; x += 5) g.fillRect(x, 0, 2, h); }],
  },
  street: [['clear', 'M', 7, 5.3, 1.8, 'tree'], ['mulberry', 'M', 7.65, 3, 1.1], ['mulberry', 'M', 15, 3, 0.9]],
  glows: [['A', 14, 1.5, 3.2, 3, 2, 1.2], ['C', 1.7, 1.2, 2.8, 2.4, 1.8, 1]],
};

const PALE = 0xcdc5b6, DARKP = 0x5d5a5a, CREAM = 0xe2d9c0;
function bangla(g, w, h) {
  ground(g, w, h, '#76202f'), says(g, 'BANGLADESH', w * 0.5, h * 0.4, w * 0.56, 'plain', h * 0.32, '#35141f', 800), (g.strokeStyle = '#e6dcd8'), (g.lineWidth = 2), g.beginPath(), g.moveTo(w * 0.36, h * 0.13);
  for (let k = 1; k < 16; k++) g.quadraticCurveTo(w * (0.355 + 0.018 * k), h * (k % 2 ? 0.2 : 0.04), w * (0.36 + 0.018 * k), h * 0.13); g.stroke();
  const r = dice(7), cols = ['#c8862f', '#4f8a3a', '#b8322a', '#d8b23a', '#7aa04a']; for (let k = 0; k < 11; k++) { (g.fillStyle = '#ddd2bd'), g.fillRect(w * (0.1 + 0.073 * k), h * 0.63, w * 0.062, h * 0.25); for (let n = 0; n < 16; n++) (g.fillStyle = cols[(n + k) % 5]), g.beginPath(), g.arc(w * (0.107 + 0.073 * k + 0.048 * r()), h * (0.67 + 0.17 * r()), 4, 0, 7), g.fill(); }
  for (const [x, c] of [[0.03, '#3f8a4a'], [0.09, '#d8c23a'], [0.15, '#c8433a'], [0.8, '#3f8a4a'], [0.86, '#d8c23a']]) (g.fillStyle = '#ece8de'), g.fillRect(w * x, h * 0.08, w * 0.05, h * 0.22), (g.fillStyle = c), g.fillRect(w * (x + 0.005), h * 0.18, w * 0.04, h * 0.1);
}
const mini = plate(480, 84, '#26428c', [['BANGLADESH', 0.38, 'plain', 46, '#f0d437'], ['MOYNAMOTI MINI MARKET', 0.8, 'plain', 19, '#f2efe6']]);
const crates = (g, w, h) => { ground(g, w, h, '#1f1c1c'); const r = dice(41); for (let y = 0; y < 5; y++) for (let x = 0; x < 7; x++) { const c = ['#c8452c', '#d98a2b', '#5f8f3a', '#d8c04a', '#7c3a52', '#3f6b35'][Math.floor(6 * r())]; for (let n = 0; n < 9; n++) (g.fillStyle = c), g.beginPath(), g.arc(w * ((x + 0.12 + 0.76 * r()) / 7), h * ((y + 0.25 + 0.45 * r()) / 5), 6, 0, 7), g.fill(); (g.fillStyle = '#3d5f86'), g.fillRect((w * x) / 7 + 2, h * ((y + 0.8) / 5), w / 7 - 4, h * 0.035); } };
const pharm = (g, w, h) => { ground(g, w, h, '#e6dfca'), (g.fillStyle = '#2f8a4a'), g.fillRect(0, h * 0.12, w, h * 0.07), g.fillRect(0, h * 0.84, w, h * 0.07), says(g, 'ΦΑΡΜΑΚΕΙΟ', w / 2, h * 0.52, w * 0.86, 'slab', h * 0.42, '#23402f'); };
const cross = (g, w, h) => { ground(g, w, h, '#dfe6da'), (g.fillStyle = '#1f9a4a'), g.fillRect(w * 0.34, h * 0.06, w * 0.32, h * 0.88), g.fillRect(w * 0.06, h * 0.34, w * 0.88, h * 0.32); };
const market = {
  name: 'acharnon-ithakis market', at: AT, seed: 21558, levels: 7, gf: 5.8, fh: 3, back: 0, first: 1, sun: true, paint: PALE, slab: [0.22, 0xd6cfc0], worn: 0.25,
  flats: { rail: 'wall', iron: 0xcfc7b7, cloth: 0xd2cbbb, stripes: false },
  ring: [[8.8, 21.6, 1], [8.5, 9.4, 1], [12.8, 9.3, 2], [13, 7.8, 1], [26, 9.4, 0], [23.6, 17, 0], [23.6, 22.1, 2], [17.2, 21.8, 0]],
  frames: { W: { wall: 0 }, N: { wall: 1 }, K: { wall: 2 }, I: { wall: 3 }, A: { wall: 0, from: [0, -4.25], to: [11.2, -4.25] }, end: { wall: 0, from: [11.2, -4.25], to: [11.2, 0] } },
  storeys: { 0: [[11.4, 'flats'], [12.2, 'blind']], 1: [[4.3, 'blind']], 2: [[1.53, 'blind']], 3: [[0.4, 'blind'], [13.08, 'flats']] },
  plain: [['W', 11.2, null, -0.8, 5.8, 0, CREAM], ['K', 0, null, -0.8, 5.8, 0, 0x76202f], ['I', 0, null, -0.8, 5.8, 0, 0x8b8478], ['A', 0, 2.8, -0.8, 5.8, 0, 0x76202f], ['A', 2.8, 5, -0.8, 5.8, 0, 0x4c4a48], ['A', 5, null, -0.8, 5.8, 0, CREAM], ['end', 0, null, -0.8, 5.8, 0, CREAM]],
  panes: [['A', 3.1, 4.7, 0, 2.8, 0.05, DOOR], ['A', 5.4, 9.2, 0.1, 2.8, 0.05, BIG, PHARMACY, 3]],
  boxes: [
    ['W', 0.2, 0.85, -0.8, 5.8, -0.65, 0, DARKP], ['W', 6.4, 7.05, -0.8, 5.8, -0.65, 0, DARKP], ['W', 10.6, 11.25, -0.8, 5.8, -0.65, 0, DARKP], ['W', 0, 11.2, 5.4, 5.8, -0.3, 0, PALE], ['N', 0, 4.25, 5.4, 5.79, -0.3, 0, PALE],
    ['I', 4.4, 5.1, 2.7, 3.3, 0, 0.35, 0xd8d8d2], ['I', 10.2, 11.3, 4, 4.75, 0.1, 0.45, 0xd8d8d2], ['A', 5, 11.1, 2.85, 3.25, 0, 0.3, 0x24443a],
  ],
  floors: [['W', [[0, 0], [11.2, 0], [11.2, -4.25], [0, -4.25]], 5.78, false, 0xbab09e]],
  cloths: [['A', 0, 2.75, 3.9, 1.8, 0.7, 0x3a64a4], ['K', 0, 1.5, 3.9, 1.7, 0.7, 0x3a64a4], ['W', 0.6, 5.6, 11.6, 1.4, 0.6, 0x2f6b55], ['W', 5.8, 11, 11.6, 1.4, 0.6, 0x2f6b55]],
  boards: [
    ['I', 0.85, 13.06, 3.95, 5.75, 0.08, 'bangla', 0.08], ['I', 1.1, 4.4, 3.3, 3.9, 0.12, 'mini', 0.2], ['I', 5, 9.9, 3.3, 3.9, 0.12, 'mini', 0.2], ['I', 10.3, 13, 3.3, 3.9, 0.12, 'mini', 0.2],
    ['I', 1.4, 4.2, 0.1, 3.2, 0.06, 'stock', 0.18], ['I', 5.2, 10, 0.1, 3.2, 0.06, 'stock', 0.18], ['I', 11.1, 13, 0.1, 3.2, 0.06, 'stock', 0.18], ['I', 4.3, 5.1, 0.1, 2.65, 0.06, 'fruit'], ['I', 10.1, 11, 0.1, 3.2, 0.06, 'fruit'],
    ['K', 0.02, 1.5, 0, 3.2, 0.06, 'fruit', 0.08], ['A', 0.05, 2.75, 0, 3.2, 0.06, 'fruit', 0.08], ['A', 0.05, 2.75, 4, 5, 0.06, 'mini', 0.1],
    ['A', 5.4, 9.6, 3.5, 4.7, 0.06, 'pharm', 0.3], ['end', 0.5, 4, 3.5, 4.5, 0.06, 'pharm', 0.3], ['end', 0.4, 2.6, 0, 2.8, 0.06, 'shutter'], ['end', 2.9, 3.5, 1.3, 1.9, 0.06, 'cross', 0.4], ['W', 11.3, 12.1, 3, 3.8, 0.3, 'cross', 0.9],
    ['W', 0.24, 0.81, 0.8, 2.4, 0.02, 'papers'], ['W', 6.44, 7.01, 0.8, 2.4, 0.02, 'papers'], ['N', 3.65, 4.2, 0.8, 2.4, 0.03, 'papers'],
  ],
  pictures: {
    bangla: [700, 116, bangla], mini, stock: [400, 270, shelves(19, 9, '#2a2624', LOUD, 3)], fruit: [230, 260, crates], pharm: [330, 92, pharm], cross: [90, 90, cross], shutter: [200, 250, (g, w, h) => { roller('#4e6f86', '#33485c')(g, w, h), (g.globalAlpha = 0.5), (g.fillStyle = '#c98a3a'), g.fillRect(0, h * 0.62, w, h * 0.2), (g.globalAlpha = 1); }],
    papers: [56, 160, (g, w, h) => { ground(g, w, h, '#5d5a5a'); const r = dice(3); for (let k = 0; k < 10; k++) (g.fillStyle = ['#d9d6d0', '#b25a55', '#9fb0bd'][k % 3]), g.fillRect(w * 0.55 * r(), h * 0.85 * r(), w * 0.42, h * 0.15); }],
  },
  street: [['basket', 'W', 5, 3]],
  glows: [['A', 7.3, 1.4, 3.4, 2.6, 2, 1.4], ['I', 7.6, 1.2, 3, 3.4, 1.8, 1.1], ['A', 1.4, 1.3, 2.8, 2, 2, 1]],
};

const ROSE = 0xc5ae9c, GREY = 0xa2a2a0;
const coralSign = (g, w, h) => { ground(g, w, h, '#c81f2c'), (g.fillStyle = '#efece8'), g.fillRect(w * 0.69, 0, w * 0.22, h), (g.fillStyle = '#c81f2c'), g.fillRect(w * 0.7, h * 0.04, w * 0.2, h * 0.7), says(g, 'Coral', w * 0.8, h * 0.3, w * 0.17, 'plain', h * 0.32, '#fff'), says(g, 'GAS', w * 0.8, h * 0.58, w * 0.12, 'plain', h * 0.2, '#fff'), says(g, 'Λ. Αχαρνών 137, Αθήνα', w * 0.27, h * 0.68, w * 0.48, 'plain', h * 0.15, '#fff'); };
function poster(g, w, h) { ground(g, w, h, '#ddd2c4'), (g.fillStyle = '#c81f2c'), g.fillRect(w * 0.05, h * 0.03, w * 0.16, h * 0.13), says(g, 'Coral', w * 0.13, h * 0.08, w * 0.14, 'plain', 15, '#fff'), (g.fillStyle = '#a5232c'), g.beginPath(), g.roundRect(w * 0.38, h * 0.38, w * 0.24, h * 0.36, 16), g.fill(), g.fillRect(w * 0.45, h * 0.3, w * 0.1, h * 0.1), (g.fillStyle = '#5a5552'), g.fillRect(0, h * 0.62, w * 0.36, 7); }
const GASY = ['#b5232c', '#d8d4ca', '#7d8288', '#35373b', '#c9a040'];
const gas = {
  name: 'acharnon-ithakis gas', at: AT, seed: 2903, levels: 6, gf: 4.8, fh: 3.1, back: 0, first: 1, sun: true, paint: ROSE, slab: [0.22, 0xd0c8bc], worn: 0.2,
  flats: { rail: 'bars', iron: 0xb9b5ad, cloth: 0xcfc9bb, stripes: false },
  ring: [[-24.5, -21.4, 1], [-20.1, -21.1, 2], [-19.7, -26.6, 1], [-8.2, -25.7, 1], [-9.5, -9.3, 1], [-25.4, -10.6, 0]],
  frames: { B: { wall: 0 }, R: { wall: 2 }, M: { wall: 3 }, P: { wall: 4 } },
  storeys: { 3: [[4.7, 'blind'], [16.43, 'flats']], 4: [[3.3, 'blind'], [15.5, 'flats'], [15.91, 'blind']] },
  plain: [['B', 0, null, -0.8, 4.8, 0, 0xb5a698], ['R', 0, null, -0.8, 4.8, 0, 0xb5a698], ['M', 0, null, -0.8, 4.8, 0, 0x9a9088], ['P', 0, 5.3, -0.8, 4.8, 0, 0xb3a591], ['P', 5.3, null, -0.8, 4.8, 0, GREY]],
  panes: [
    ...[0, 1, 2, 3, 4].flatMap((k) => [['M', 0.9, 3.9, 4.82 + 3.1 * k, 7.88 + 3.1 * k, 0.04, WINDOW, 0, 1, k + 1], ['P', 0.4, 3.2, 4.82 + 3.1 * k, 7.88 + 3.1 * k, 0.04, WINDOW, 0, 1, k + 1]]),
    ['P', 0.8, 4.5, 0, 3, 0.05, SHOP, OFFICE, 2], ['P', 10.7, 14.9, 0.2, 2.5, 0.05, BIG, SMALL, 2], ['M', 13.6, 15.2, 0, 2.7, 0.05, DOOR],
  ],
  boxes: [
    ['P', -0.1, 5.3, 3.4, 3.6, 0, 1.3, 0xc6beb0], ['P', 7.7, 9.4, 2.2, 3, 0.05, 0.45, 0xdad6cc], ['P', 10.6, 15, 0.2, 0.3, 0.05, 0.12, 0xe6e4e0], ['P', 15.1, 15.9, -0.8, 4.78, 0, 0.06, 0x9d9d9b], ['P', 5.35, 5.5, 0, 4.7, 0, 0.12, 0xb9b9b5],
    ['M', 0, 0.35, -0.8, 4.78, 0, 0.06, 0x9d9d9b], ['M', 13.1, 13.5, -0.8, 4.78, 0, 0.1, 0x6d6a66], ['M', 15.3, 16.4, -0.8, 4.78, 0, 0.1, 0x8a8178], ['M', 13.7, 14.6, 3.4, 4, 0, 0.35, 0xd6d6d0],
    ['M', 0, 16.43, 20.3, 20.9, -0.2, 0.02, ROSE], ['P', 0, 15.9, 20.3, 20.89, -0.2, 0.02, ROSE],
  ],
  cloths: [['M', 0.2, 5, 4.5, 1.9, 1.4, 0x3d4058], ['M', 5.05, 9.7, 4.5, 1.9, 1.4, 0x383b52], ['M', 9.9, 13.4, 4.5, 1.7, 1, 0xa83444]],
  boards: [['P', 10.4, 15, 2.75, 3.95, 0.09, 'coral', 0.3], ['P', 6.3, 9.5, 1.1, 4.2, 0.04, 'poster'], ['M', 0.4, 4.7, 0, 3, 0.06, 'gasShelf', 0.15], ['M', 5, 9.3, 0, 3, 0.06, 'gasShelf', 0.15], ['M', 9.6, 13, 0, 3.4, 0.06, 'gifts', 0.12], ['M', 0.4, 9.3, 3.1, 3.7, 0.07, 'red', 0.1]],
  pictures: { coral: [480, 125, coralSign], poster: [230, 223, poster], gasShelf: [380, 265, shelves(27, 7, '#3a3c40', GASY, 4)], gifts: [300, 300, shelves(33, 8, '#2a2020', ['#c23a34', '#d98a2b', '#d8c04a', '#e4dccb', '#3a3030'], 0)], red: [40, 10, (g, w, h) => ground(g, w, h, '#b5202c')] },
  street: [['mulberry', 'M', 11, 3, 1.1], ['bush', 'P', 4.6, 1.8, 0.9], ['scooter', 'M', 6.5, 3.2], ['scooter', 'M', 7.8, 3.2], ['scooter', 'M', 9.1, 3.2]],
  glows: [['M', 4.8, 1.3, 3, 4, 1.8, 1], ['P', 12.8, 1.2, 2.8, 2.4, 1.8, 1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '15_16': { 21715: white, 23729: bakery, 21558: market, 2903: gas } };
