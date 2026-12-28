// Αρδηττού with Μάρκου Μουσούρη in Μετς. Measured on Mapillary 3308152852800200, 159012386712876, 742924160305302, 1010370519598507, 105005438931124 and 749398719500581 (July 2022),
// and on 5697479106942328, 752100512575124 and 633140691479407 (May 2022) for what trees and cars hid.
// The ground is flat in the game, while Αρδηττού really runs one storey above the lower road: that is why the stone building by the park stands up here with its roof, a terrace in truth.
import { BIG, OFFICE, SMALL, SHOP, WINDOW, ground, says } from './draw.js';

const AT = [222, 815];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

/** Tags that nobody can read: loops in one colour. */
const tags = (g, x, y, w, h, col, seed, wide = 3) => {
  const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = wide), g.beginPath(), g.moveTo(x, y + h / 2);
  for (let k = 1; k <= 11; k++) g.quadraticCurveTo(x + (w * (k - 0.8 + r() * 0.6)) / 11, y + h * r(), x + (w * k) / 11, y + h * (0.15 + 0.7 * r()));
  g.stroke();
};

const CONCRETE = 0xafaaa5, PALE = 0xbdb9b4, SHADE = 0x86827d, FL = [5.2, 8.5, 11.8], BAY = 5.39;
function mural(g, w, h) {
  ground(g, w, h, '#a39c93');
  for (const [grow, col] of [[11, '#a02a2c'], [5, '#1b1b1e'], [0, '#8f9298']]) {
    g.fillStyle = col;
    for (const [x, y, a, b] of [[0.17, 0.52, 0.12, 0.36], [0.36, 0.5, 0.11, 0.35], [0.55, 0.54, 0.12, 0.34], [0.76, 0.58, 0.14, 0.33]]) g.beginPath(), g.ellipse(w * x, h * y, w * a + grow, h * b + grow * 0.7, 0.15, 0, 7), g.fill();
  }
  tags(g, w * 0.08, h * 0.25, w * 0.8, h * 0.6, '#1b1b1e', 9, 6), tags(g, w * 0.1, h * 0.22, w * 0.76, h * 0.5, '#d8d6d2', 9, 2);
}
const scrawl = (back, seed) => (g, w, h) => { ground(g, w, h, back); tags(g, w * 0.05, h * 0.1, w * 0.5, h * 0.4, '#2a2b2e', seed), tags(g, w * 0.4, h * 0.45, w * 0.55, h * 0.45, '#2a2b2e', seed + 5, 4), tags(g, w * 0.1, h * 0.55, w * 0.3, h * 0.3, '#3f7f74', seed + 9); };
function arcade(g, w, h) {
  ground(g, w, h, '#77716a'); (g.fillStyle = '#24272a'), g.fillRect(w * 0.06, h * 0.07, w * 0.88, h * 0.27); (g.fillStyle = '#8d877e'); for (let k = 1; k < 4; k++) g.fillRect(w * (0.06 + 0.22 * k), h * 0.07, 5, h * 0.27);
  (g.fillStyle = '#a19a90'), g.fillRect(0, h * 0.36, w, h * 0.12), (g.fillStyle = '#55524e'), g.fillRect(w * 0.06, h * 0.5, w * 0.88, h * 0.5);
  tags(g, w * 0.12, h * 0.56, w * 0.45, h * 0.24, '#101113', 21, 7), tags(g, w * 0.55, h * 0.6, w * 0.34, h * 0.2, '#8fb9ae', 33, 3);
}
const offices = {
  name: 'ardittou-mousouri offices', at: AT, seed: 7821, levels: 4, gf: 5.2, fh: 3.3, back: 0, first: 1, paint: CONCRETE, slab: [0.2, PALE], worn: 0.3,
  ring: [[-34.9, 38.7, 2], [-40.3, 24.6, 1], [-4.1, 10.7, 1], [-3.4, 12.5, 1], [-1.3, 11.7, 1], [7.7, 35, 1], [-16.8, 44.4, 0], [-19, 38.6, 2], [-15.1, 37.1, 2], [-18.5, 28.3, 2], [-29.6, 32.6, 2], [-28.2, 36.2, 0]],
  frames: { N: { wall: 1 }, P: { wall: 2 }, Q: { wall: 3 }, M: { wall: 4 }, R: { wall: 5 }, I: { wall: 1, from: [0, -3.8], to: [38.78, -3.8] }, east: { wall: 1, from: [0, 0], to: [0, -3.8] }, west: { wall: 1, from: [38.78, -3.8], to: [38.78, 0] } },
  storeys: { 1: [[38.79, 'blind']], 2: [[1.96, 'blind']], 3: [[2.25, 'blind']], 4: [[25.02, 'blind']], 5: [[26.19, 'blind']] },
  plain: [['I', 0, null, -0.8, 5.2, 0, SHADE], ['east', 0, null, -0.8, 5.2, 0, SHADE], ['west', 0, null, -0.8, 5.2, 0, SHADE], ['P', 0, null, -0.8, 5.2, 0, CONCRETE], ['Q', 0, null, -0.8, 5.2, 0, CONCRETE], ['M', 0, null, -0.8, 5.2, 0, CONCRETE], ['R', 0, null, -0.8, 5.2, 0, CONCRETE]],
  panes: [
    ...FL.map((y, k) => ['N', 0.6, 38.2, y + 1.1, y + 2.9, 0.04, BIG, OFFICE, 21, k + 1]),
    ...[0.6, 5.5, 10.4, 15.3, 20.8].flatMap((u) => [['M', u, u + 2.9, 2.9, 4.3, 0.04, BIG, OFFICE, 3], ...FL.map((y, k) => ['M', u, u + 2.9, y + 1.1, y + 2.7, 0.04, BIG, OFFICE, 3, k + 1])]),
    ...FL.map((y, k) => ['Q', 0.3, 1.9, y + 0.2, y + 2.7, 0.04, WINDOW, OFFICE, 1, k + 1]),
  ],
  boxes: [
    ...[0, 1, 2, 3, 4, 5, 6, 7].flatMap((k) => { const u = Math.min(k * BAY, 37.75); return [['N', u, u + 1.05, -0.8, 5.0, -2, 0.4, PALE], ['N', u, u + 1.05, 5.0, 15.1, 0, 0.44, PALE]]; }),
    ...FL.flatMap((y) => [['N', 0, 38.79, y - 0.32, y + 1.1, 0, 0.38, PALE], ['N', 0, 38.79, y + 2.9, y + 2.98, 0, 0.38, CONCRETE], ...[2, 5].map((k) => ['N', k * BAY + 0.9, (k + 1) * BAY + 0.2, y - 0.28, y + 0.95, 0.38, 1.7, PALE]),
      ['M', 21, 26.9, y - 0.3, y + 1, 0, 0.85, PALE], ['M', 25.02, 26.9, y - 0.28, y + 0.98, -2.2, 0, PALE]]),
    ['N', 0, 38.79, 15.0, 16.6, -0.3, 0.46, PALE], ['M', 0, 26.9, 15.02, 16.58, -0.3, 0.1, PALE], ['M', 25.02, 26.9, 15.04, 16.56, -2.2, -0.3, PALE], ['R', 0, 26.19, 15.0, 16.6, -0.3, 0.1, PALE],
    ['M', 14.8, 25, 2.25, 2.85, 0, 0.1, PALE], ['M', 24.3, 25, -0.8, 5.0, 0, 0.12, PALE],
  ],
  floors: [['N', [[0, 0], [38.78, 0], [38.78, -3.85], [0, -3.85]], 5.18, false, 0x7f786f]],
  boards: [
    ...[0, 1, 2, 3, 4, 5, 6].map((k) => ['I', k * BAY + 0.3, k * BAY + 5.5, 0, 4.6, 0.05, 'ardittou-mousouri arcade']),
    ['M', 15.3, 20.7, 0.1, 2.2, 0.06, 'ardittou-mousouri mural'], ['M', 20.8, 24.2, 0.1, 2.2, 0.06, 'ardittou-mousouri shutter'], ['P', 0.1, 1.86, 0.2, 2.6, 0.05, 'ardittou-mousouri tags'], ['M', 10.4, 13.3, 0.6, 2.2, 0.05, 'ardittou-mousouri tags'], ['Q', 0.2, 2.05, 0.3, 2.5, 0.05, 'ardittou-mousouri tags'],
  ],
  pictures: { 'ardittou-mousouri arcade': [440, 390, arcade], 'ardittou-mousouri mural': [540, 210, mural], 'ardittou-mousouri shutter': [340, 210, scrawl('#7c7f82', 4)], 'ardittou-mousouri tags': [220, 180, scrawl('#a8a096', 14)] },
  street: [['clear', 'N', 33.6, 2.6, 2, 'tree'], ['clear', 'M', 5.9, 0.9, 1.5, 'tree'], ['mulberry', 'M', 4.5, 1.6, 1], ['mulberry', 'M', 8.6, 1.6, 0.9], ['mulberry', 'M', 12.5, 1.6, 1], ['mulberry', 'M', 15, 1.6, 0.9], ['mulberry', 'M', 17.9, 1.6, 1.1],
    // The trees over the railing across the road lose their leaves in the game's winter: big evergreen bushes among them keep the green wall.
    ...[-13, -3, 7, 17, 27, 37].map((u) => ['mulberry', 'N', u, 19.8, 1.1]), ...[-15.5, -10.5, -8, -5.5, -0.5, 2, 4.5, 9.5, 12, 14.5, 19.5, 22, 24.5, 29.5, 32, 34.5].map((u, k) => ['bush', 'N', u, 19.6 + 0.5 * (k % 2), 2.3 + 0.3 * (k % 3)])],
};

const WHITE = 0xe2e0da, GREY = 0x8e8d87, DARK = 0x3a3b3a;
const chryso = (g, w, h) => { ground(g, w, h, '#8e8d87'); says(g, 'Χρυσοβιτσιώτης', w / 2, h * 0.54, w * 0.95, 'plain', h * 0.56, '#5f1519', 800), says(g, 'Χρυσοβιτσιώτης', w / 2 - 1, h * 0.52, w * 0.95, 'plain', h * 0.56, '#b3262d', 800); };
const avenue = (g, w, h) => { ground(g, w, h, '#3b3632'); says(g, '5', w * 0.46, h * 0.42, w * 0.6, 'plain', h * 0.66, '#cdb58e'), says(g, 'th', w * 0.76, h * 0.2, w * 0.3, 'plain', h * 0.2, '#cdb58e'), says(g, 'AVENUE', w / 2, h * 0.86, w * 0.86, 'plain', h * 0.17, '#cdb58e'); };
const sky = (g, w, h) => { ground(g, w, h, '#4b4a47'); says(g, 'SKYFALL', w / 2, h * 0.54, w * 0.9, 'plain', h * 0.66, '#e4dfd4', 800); };
function tulip(g, w, h) {
  ground(g, w, h, '#c3c1bc'); (g.fillStyle = '#aeaca7'), g.fillRect(0, h * 0.62, w, h * 0.38);
  const leaf = (s) => { g.beginPath(), g.moveTo(w * 0.45, h * (0.95 - s)), g.quadraticCurveTo(w * (0.16 + s), h * 0.75, w * (0.2 + s), h * (0.28 + s)), g.lineTo(w * 0.34, h * (0.4 + s)), g.lineTo(w * 0.47, h * (0.06 + s)), g.lineTo(w * 0.58, h * (0.38 + s)), g.quadraticCurveTo(w * (0.68 - s), h * 0.75, w * 0.45, h * (0.95 - s)), g.fill(); };
  (g.fillStyle = '#17161a'), leaf(0), (g.fillStyle = '#b3265c'), leaf(0.045), tags(g, w * 0.27, h * 0.42, w * 0.27, h * 0.32, '#17161a', 6, 6);
  (g.strokeStyle = '#17161a'), (g.lineWidth = 7), g.beginPath(), g.moveTo(w * 0.58, h * 0.78), g.lineTo(w * 0.78, h * 0.9), g.stroke();
}
function sofas(g, w, h) {
  ground(g, w, h, '#2b2d2c'); (g.fillStyle = '#55584f'), g.fillRect(0, h * 0.62, w, h * 0.38);
  for (const [x, y, a, b, col] of [[0.04, 0.5, 0.2, 0.26, '#7f8f86'], [0.28, 0.6, 0.12, 0.24, '#c9d0a8'], [0.45, 0.48, 0.22, 0.34, '#b9b39c'], [0.5, 0.56, 0.08, 0.14, '#d9803a'], [0.7, 0.66, 0.12, 0.2, '#d9c93a'], [0.85, 0.5, 0.12, 0.3, '#8a7a62']]) (g.fillStyle = col), g.fillRect(w * x, h * y, w * a, h * b);
  (g.fillStyle = '#f0e2b8'); for (const x of [0.15, 0.4, 0.62, 0.88]) g.beginPath(), g.arc(w * x, h * 0.16, h * 0.05, 0, 7), g.fill();
  (g.fillStyle = '#1c1d1d'); for (let k = 0; k <= 4; k++) g.fillRect((w * k) / 4 - 3, 0, 6, h); g.fillRect(0, 0, w, 5), g.fillRect(0, h - 6, w, 6);
}
const shop = {
  name: 'ardittou-mousouri furniture', at: AT, seed: 14583, levels: 2, gf: 4.6, fh: 3.7, back: 0, first: 1, paint: WHITE, slab: [0.2, WHITE],
  ring: [[24.2, 2.5, 2], [25.6, 2, 2], [31.6, 20.3, 0], [17.1, 25, 1], [10.9, 6.8, 1], [15.5, 5.3, 1], [14, 1, 1], [22.7, -1.8, 2]],
  frames: { D: { wall: 3 }, K: { wall: 4 }, L: { wall: 5 }, V: { wall: 6 }, E: { wall: 7 } },
  storeys: { 3: [[19.28, 'blind']], 4: [[4.8, 'blind']], 5: [[4.49, 'blind']], 6: [[9.16, 'blind']], 7: [[4.58, 'blind']] },
  plain: [['D', 0, 12, -0.8, 4.6, 0, 0xc3c1bc], ['D', 12, null, -0.8, 4.6, 0, 0xcfccc5], ['K', 0, null, -0.8, 4.6, 0, GREY], ['L', 0, null, -0.8, 4.6, 0, GREY], ['V', 0, null, -0.8, 4.6, 0, GREY], ['E', 0, null, -0.8, 4.6, 0, GREY]],
  panes: [
    ['K', 0.4, 4.4, 0.5, 3.3, 0.05, SHOP, SMALL, 2], ['L', 0.4, 4.2, 0.3, 3.3, 0.05, SHOP, SMALL, 2], ['V', 0.4, 8.8, 0.3, 3.3, 0.05, SHOP, SMALL, 4],
    ['K', 0.2, 4.6, 5.7, 8.0, 0.04, BIG, OFFICE, 3, 1], ['L', 0.2, 4.3, 5.7, 8.0, 0.04, BIG, OFFICE, 3, 1], ['V', 0.2, 8.9, 5.7, 8.0, 0.04, BIG, OFFICE, 5, 1], ['E', 0.3, 4.3, 5.7, 8.0, 0.04, BIG, OFFICE, 2, 1],
    ['D', 1.2, 6.7, 4.75, 7.4, 0.04, BIG, OFFICE, 3, 1], ['D', 7.1, 11.8, 4.75, 7.4, 0.04, BIG, OFFICE, 3, 1], ['D', 12.4, 18.6, 5.4, 7.4, 0.04, BIG, OFFICE, 3, 1],
  ],
  boxes: [
    ['V', 0, 10.1, 3.4, 4.5, 0, 0.9, GREY], ['L', 0, 4.49, 3.42, 4.5, 0, 0.88, GREY], ['K', 0, 5.65, 3.4, 4.5, 0, 0.8, GREY],
    ['V', -0.3, 10.2, 4.5, 5.65, 0, 1.05, WHITE], ['L', 0, 4.49, 4.52, 5.63, 0, 1.02, WHITE], ['K', 0, 5.8, 4.5, 5.65, 0, 0.95, WHITE], ['E', 0, 4.58, 4.52, 5.63, 0, 0.3, WHITE],
    ['V', -0.3, 10.5, 8.1, 9.3, -0.3, 1.35, WHITE], ['L', 0, 4.49, 8.12, 9.28, -0.3, 1.3, WHITE], ['K', 0, 5.8, 8.1, 9.3, -0.3, 0.95, WHITE], ['E', 0, 4.58, 8.12, 9.28, -0.3, 0.3, WHITE], ['D', 0, 19.28, 8.12, 9.28, -0.3, 0.6, WHITE],
    ['D', 0.9, 6.9, 2.95, 4.05, 0, 0.14, GREY], ['D', 0, 12, 4.05, 4.65, 0, 0.3, WHITE], ['D', 5.2, 8.4, 3.45, 4.07, 0, 0.85, 0xd3d1cb], ['D', 6.05, 6.9, -0.8, 2.95, 0, 0.14, 0x9d9b95], ['D', 0.9, 6.05, -0.8, 0.9, 0, 0.12, 0x9d9b95], ['D', 0, 0.9, -0.8, 4.05, 0, 0.1, 0xb0aea8],
    ['D', 12, 12.5, -0.8, 5.2, 0, 0.2, WHITE], ['D', 17.2, 17.6, -0.8, 5.2, 0, 0.2, WHITE], ['D', 12.5, 17.2, 4.6, 5.2, 0, 0.18, WHITE], ['D', 12.5, 17.2, 1.75, 2.35, 0, 0.15, WHITE], ['D', 12.5, 17.2, 2.35, 4.6, 0, 0.05, DARK], ['D', 12.5, 17.2, -0.8, 1.75, 0, 0.06, 0x4a4947],
    ...[0, 1, 2, 3].map((k) => ['D', 17.65, 19.25, -0.8, 0.25 + 0.25 * k, 0, 1.2 - 0.3 * k, 0xb9b5ac]), ['D', 17.9, 19, 1, 3.2, 0, 0.04, 0x2b2b2a],
    ['V', 1, 8.8, 11.4, 11.6, -5.5, -0.5, 0x8f8c85], ...[1, 4.8, 8.6].map((u) => ['V', u, u + 0.15, 8.3, 11.4, -0.75, -0.6, 0x55534f]), ['V', 1.3, 8.5, 8.3, 11.4, -5.4, -4.2, 0xc9c6be],
  ],
  rails: [['V', 0, 9.1, 9.3, 0.9, 1, 'bars', 0x4c4a46], ['K', 0, 4.8, 9.3, 0.9, 0.6, 'bars', 0x4c4a46], ['D', 0, 19, 9.3, 0.9, 0.3, 'bars', 0x4c4a46], ['K', 1, 3.2, -0.1, 0.95, 5, 'bars', 0x3f4a44]],
  boards: [['D', 1.5, 4.9, 3.15, 3.85, 0.17, 'ardittou-mousouri sign', 0.12], ['V', 5.5, 8.7, 3.62, 4.3, 0.93, 'ardittou-mousouri sign', 0.12], ['L', 3.1, 4.0, 4.65, 5.5, 1.05, 'ardittou-mousouri avenue', 0.1], ['V', 3.2, 6.6, 11.65, 12.26, -0.6, 'ardittou-mousouri sky', 0.3],
    ['D', 0.95, 6, 0.95, 2.9, 0.09, 'ardittou-mousouri sofas', 0.25], ['D', 7, 11.95, 0, 3.4, 0.05, 'ardittou-mousouri tulip']],
  pictures: { 'ardittou-mousouri sign': [400, 84, chryso], 'ardittou-mousouri avenue': [110, 104, avenue], 'ardittou-mousouri sky': [300, 54, sky], 'ardittou-mousouri sofas': [500, 194, sofas], 'ardittou-mousouri tulip': [440, 302, tulip] },
  glows: [['D', 3.5, 1.2, 3, 2.8, 1.8, 1], ['V', 6, 1.4, 3, 2.8, 2, 1]],
  street: [['clear', 'D', 19.7, 11.4, 1.5, 'tree'], ['clear', 'K', 3.8, 6.6, 1.5, 'tree'], ['clear', 'L', -2.1, 3.7, 1.5, 'tree'], ['clear', 'V', 4.3, 4.6, 1.5, 'tree'], ['clear', 'V', 12.9, 2, 1.5, 'tree'],
    ['mulberry', 'D', 6.3, 3, 1.1], ['mulberry', 'D', 11.1, 3, 1], ['mulberry', 'D', 15.4, 3, 1.1], ['mulberry', 'V', 7.6, 3, 0.6]],
};

const CAP = 0xb3b1a8, STONE = 0x8b8172;
function stones(g, w, h) {
  ground(g, w, h, '#5d554a'); const r = dice(31);
  for (let y = 0, row = 0; y < h; row++) { const b = 13 + 12 * r(); for (let x = -20 * r(); x < w; ) { const a = 14 + 26 * r(); (g.fillStyle = ['#958b7a', '#857a6a', '#a39985', '#7a7064', '#9a8468', '#aaa292'][Math.floor(6 * r())]), g.beginPath(), g.roundRect(x, y + 2 * r(), a - 2.5, b - 2.5, 4), g.fill(), (x += a); } y += b; }
}
const gate = (g, w, h) => { ground(g, w, h, '#b5b2a4'); (g.fillStyle = '#6d6a60'); for (const [y0, y1] of [[0.03, 0.14], [0.82, 0.97]]) for (let y = h * y0; y < h * y1; y += 6) g.fillRect(w * 0.05, y, w * 0.9, 3); g.fillRect(w / 2 - 2, 0, 4, h), g.fillRect(w * 0.54, h * 0.42, 5, h * 0.16); tags(g, w * 0.04, h * 0.24, w * 0.44, h * 0.26, '#3f9db4', 12, 5); };
const advert = (g, w, h) => { ground(g, w, h, '#a9aca9'); (g.fillStyle = '#6f7c7a'), g.fillRect(w * 0.07, h * 0.08, w * 0.86, h * 0.84); (g.fillStyle = '#a5b2ae'); for (let k = 0; k < 5; k++) g.fillRect(w * 0.1, h * (0.16 + 0.16 * k), w * 0.8, 4); };
const terrace = {
  name: 'ardittou-mousouri terrace', at: AT, seed: 14573, levels: 1, gf: 3.9, fh: 3, back: 0, first: 1, paint: CAP, slab: [0.2, CAP],
  ring: [[10.6, -16.8, 1], [5.9, -23.3, 1], [23.4, -36.6, 1], [25.8, -34.1, 1]],
  frames: { W: { wall: 0 }, S: { wall: 1 }, O: { wall: 2 }, T: { wall: 3 } },
  storeys: { 0: [[7.97, 'blind']], 1: [[22.08, 'blind']], 2: [[3.48, 'blind']], 3: [[22.98, 'blind']] },
  plain: [['W', 0, null, -0.8, 3.9, 0, STONE], ['S', 0, null, -0.8, 3.9, 0, STONE], ['O', 0, null, -0.8, 3.9, 0, STONE], ['T', 0, null, -0.8, 3.9, 0, CAP]],
  panes: [],
  boxes: [['S', 6.5, 22.08, 2.95, 3.95, 0, 0.16, CAP], ['S', 3.4, 6.5, 2.6, 3.1, 0, 0.7, CAP], ['S', 4.4, 6.4, -0.8, 2.6, 0, 0.07, 0x25211e], ['W', 0, 7.97, 2.95, 3.95, 0, 0.16, CAP],
    ...[[8.2, 10], [10.6, 12.3]].map(([a, z]) => ['S', a, z, 2.3, 2.8, 0, 0.08, 0x232323]), ...[8, 10.5, 11.2, 11.9, 1.2, 1.9, 2.6].map((u) => ['S', u, u + 0.42, 1.7, 2.15, 0, 0.18, 0xb9b3a4]), ...[16.6, 17.3, 18, 18.7].map((u) => ['S', u, u + 0.36, 1.95, 2.3, 0, 0.08, 0x1f1f1e]),
    ...[12, 17].flatMap((u) => [['S', u, u + 0.1, 3.9, 6.6, -1.6, -1.5, 0x9a9c98], ['S', u + 2, u + 2.1, 3.9, 6.6, -1.6, -1.5, 0x9a9c98]])],
  // From Αρδηττού one looks over this roof into the trees of the park: bushes hide the wall that is not there.
  street: [0, 1, 2, 3, 4, 5, 6, 7].map((k) => ['bush', 'T', 1.5 + 2.8 * k, 1.2, 1.9 + 0.2 * (k % 3)]),
  rounds: [['S', 4.05, 0.42, 0.3, -0.8, 2.6, CAP]],
  rails: [['S', 0.1, 22, 3.95, 0.9, -0.1, 'bars', 0x9b9d98], ['T', 0.1, 22.8, 3.9, 0.9, -0.1, 'bars', 0x9b9d98], ['T', 0.2, 22.8, -0.1, 1, 2.7, 'bars', 0x9b9d98]],
  boards: [...[0, 1, 2, 3].map((k) => ['S', k * 5.52, (k + 1) * 5.52, 0, 2.95, 0.04, 'ardittou-mousouri stones']), ['W', 0, 5.52, 0, 2.95, 0.04, 'ardittou-mousouri stones'], ['S', 13.7, 15.9, 0, 2.9, 0.09, 'ardittou-mousouri gate'], ['S', 19.85, 22.05, 0, 2.9, 0.09, 'ardittou-mousouri gate'],
    ...[12, 17].map((u) => ['S', u, u + 2.1, 4.9, 6.6, -1.46, 'ardittou-mousouri advert'])],
  pictures: { 'ardittou-mousouri stones': [600, 321, stones], 'ardittou-mousouri gate': [230, 300, gate], 'ardittou-mousouri advert': [180, 146, advert] },
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '18_30': { 7821: offices, 14583: shop, 14573: terrace } };
