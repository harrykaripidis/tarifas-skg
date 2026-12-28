// Γύζη Νικολάου with Κάλβου. Measured on Mapillary 1179464099479962, 740776480412411, 983881055623533, 349517100501499, 133359992385762, 568801138141646, 2146210905556766 and 535105591612381 (10 February 2022),
// 1399415297180430 and 273986824849541 (16 February 2022, the side of Κάλβου).
// The cameras' places are metres off, so widths were scaled by the ends of the houses on the map and heights by the storeys. 3404484713106102 (May 2022) shows some other street and was not used.
import { BIG, CAFE, CLOTHES, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [1211, -1799];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const hoop = (front, a, b, o) => [[a, a + 0.05, -0.2, 0.85], [b - 0.05, b, -0.2, 0.85], [a, b, 0.85, 0.9]].map(([u, v, y, top]) => [front, u, v, y, top, o, o + 0.05, 0x77797a]);
const roller = (col, dark) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2.5); };
/** Clothes on dolls and rails behind glass. */
const wares = (g, x, y, w, h, cols, seed, n) => { const r = dice(seed); for (let k = 0; k < n; k++) { const a = x + w * (0.04 + 0.86 * r()), b = y + h * (0.12 + 0.62 * r()), s = h * 0.075; (g.fillStyle = cols[k % cols.length]), g.fillRect(a, b, s * 1.1, s * 1.9), g.fillRect(a - s * 0.35, b, s * 1.8, s * 0.7); } };

const shelves = (g, x, y, w, h) => { const r = dice(77); for (let n = 0; n < 3; n++) { for (let k = 0; k < 16; k++) (g.fillStyle = ['#e4dccb', '#b5655c', '#8fa9a5', '#cdbb93'][Math.floor(r() * 4)]), g.fillRect(x + (w * (k + 0.1)) / 16, y + (h * n) / 3, (w / 16) * 0.8, h / 4.2); (g.fillStyle = '#2f2c28'), g.fillRect(x, y + (h * (n + 0.85)) / 3, w, 3); } };
const dolls = (g, x, y, w, h, n) => { for (let k = 0; k < n; k++) { const a = x + (w * (k + 0.5)) / n, s = h * 0.09; (g.fillStyle = '#d9c7ae'), g.beginPath(), g.arc(a, y + h * 0.45, s * 0.5, 0, 7), g.fill(), (g.fillStyle = ['#7fc4b4', '#e9e2d6', '#c98f94', '#efe6da'][k % 4]), g.beginPath(), g.moveTo(a - s, y + h * 0.53), g.lineTo(a + s, y + h * 0.53), g.lineTo(a + s * 0.8, y + h * 0.92), g.lineTo(a - s * 0.8, y + h * 0.92), g.fill(); } };

function pinkBlue(g, w, h) {
  ground(g, w, h, '#2a1f22'), wares(g, w * 0.14, h * 0.2, w * 0.84, h * 0.8, ['#c23a55', '#e58aa3', '#a81f2e', '#d9cdd0', '#5d7391'], 11, 46);
  (g.fillStyle = '#8f1a22'), g.fillRect(w * 0.1, 0, w * 0.9, h * 0.3), (g.fillStyle = '#d8321f'), g.fillRect(0, 0, w * 0.1, h);
  says(g, 'Μπλε', w * 0.42, h * 0.14, w * 0.32, 'slab', h * 0.15, '#f3f0ee'), says(g, 'Ροζ', w * 0.72, h * 0.23, w * 0.25, 'slab', h * 0.15, '#ef8fb0');
  const r = dice(5); for (let k = 0; k < 9; k++) (g.fillStyle = ['#e9c63d', '#e07a95', '#7fb35c'][k % 3]), g.beginPath(), g.arc(w * (0.55 + 0.42 * r()), h * (0.03 + 0.07 * r()), h * 0.022, 0, 7), g.fill();
  (g.fillStyle = '#b9ab98'), g.fillRect(0, h * 0.95, w, h * 0.05), g.fillRect(w - 6, 0, 6, h);
}
function socks(g, w, h) {
  ground(g, w, h, '#17294f');
  for (const [a, b] of [[0.06, 0.52], [0.66, 0.95]]) (g.fillStyle = '#c7b48c'), g.fillRect(w * a - 5, h * 0.34 - 5, w * (b - a) + 10, h * 0.66), (g.fillStyle = '#57534a'), g.fillRect(w * a, h * 0.34, w * (b - a), h * 0.6), shelves(g, w * a, h * 0.36, w * (b - a), h * 0.2), dolls(g, w * a, h * 0.34, w * (b - a), h * 0.6, a < 0.5 ? 4 : 3), wares(g, w * a, h * 0.34, w * (b - a), h * 0.6, ['#7fc4b4', '#e6ddd0', '#c98f94', '#dcd3c4', '#a7352f'], 23 + a * 100, 9);
  const f = g.createLinearGradient(0, h * 0.34, 0, h); f.addColorStop(0, '#b9d7ea'), f.addColorStop(0.35, '#2a7fbf'), f.addColorStop(1, '#1b6fae');
  (g.fillStyle = f), g.fillRect(w * 0.545, h * 0.34, w * 0.09, h * 0.66), g.fillRect(0, h * 0.5, w * 0.04, h * 0.5), g.fillRect(w * 0.965, h * 0.45, w * 0.035, h * 0.55);
  says(g, 'Κάλτσες', w * 0.27, h * 0.17, w * 0.34, 'brush', h * 0.17, '#dccb9a'), says(g, 'Καλσόν', w * 0.77, h * 0.17, w * 0.32, 'brush', h * 0.17, '#dccb9a');
  (g.fillStyle = '#b8a97f'); for (let k = 0; k < 5; k++) g.fillRect(w * (0.47 + 0.024 * k), h * 0.17, w * 0.013, h * 0.035);
}
const reeds = (g, w, h) => { ground(g, w, h, '#a98a54'); const r = dice(9); for (let x = 0; x < w; x += 3) (g.fillStyle = ['#c9ab70', '#8d7040', '#b89a60'][Math.floor(r() * 3)]), g.fillRect(x, h * 0.12 * r(), 2, h); };
const poster = (g, w, h) => { ground(g, w, h, '#e9e7e2'); (g.fillStyle = '#c4b39c'), g.fillRect(w * 0.2, h * 0.2, w * 0.6, h * 0.42), (g.fillStyle = '#8b7464'), g.fillRect(w * 0.27, h * 0.3, w * 0.2, h * 0.32), g.fillRect(w * 0.55, h * 0.27, w * 0.16, h * 0.35); };

function parePare(g, w, h) {
  ground(g, w, h, '#ee9420'); const x = w * 0.36, s = h * 0.42;
  (g.fillStyle = '#fbfaf5'), g.beginPath(), g.moveTo(x - s * 1.2, h * 0.5), g.lineTo(x, h * 0.02), g.lineTo(x + s * 1.2, h * 0.5), g.lineTo(x + s, h * 0.97), g.lineTo(x - s, h * 0.97), g.fill();
  (g.fillStyle = '#63b32e'), g.beginPath(), g.moveTo(x - s * 1.02, h * 0.48), g.lineTo(x, h * 0.09), g.lineTo(x + s * 1.02, h * 0.48), g.lineTo(x + s * 0.84, h * 0.9), g.lineTo(x - s * 0.84, h * 0.9), g.fill();
  for (const [a, b] of [[-0.36, 0.5], [0.36, 0.5], [-0.36, 0.74], [0.36, 0.74]]) (g.fillStyle = '#fbfaf5'), g.beginPath(), g.arc(x + s * a, h * b, h * 0.115, 0, 7), g.fill(), (g.strokeStyle = '#d8434a'), (g.lineWidth = 2), g.beginPath(), g.arc(x + s * a, h * b, h * 0.06, 0.3, 2.8), g.stroke();
  says(g, 'my', w * 0.63, h * 0.2, w * 0.1, 'comic', h * 0.32, '#fff6e6'), (g.lineWidth = 7), (g.strokeStyle = '#fbfaf5'), (g.lineJoin = 'round'), says(g, 'pare pare', w * 0.63, h * 0.55, w * 0.38, 'comic', h * 0.44, '#fbfaf5'), g.strokeText('pare pare', w * 0.63, h * 0.55, w * 0.38), says(g, 'pare pare', w * 0.63, h * 0.55, w * 0.38, 'comic', h * 0.44, '#4b2f4f');
  (g.fillStyle = '#1d1c1b'), g.fillRect(w * 0.74, h * 0.82, w * 0.26, h * 0.18), says(g, 'HOME & FAMILY STORES', w * 0.87, h * 0.92, w * 0.24, 'plain', h * 0.13, '#f1efe9');
}
const flowers = (g, w, h) => { ground(g, w, h, '#3b4a2c'); const r = dice(31); for (let k = 0; k < 90; k++) (g.fillStyle = ['#d94f7a', '#e9c93f', '#e8e4dc', '#6f9a45', '#c2352c', '#e58a2f'][k % 6]), g.beginPath(), g.arc(w * r(), h * r() * 0.65, 5, 0, 7), g.fill(); (g.fillStyle = '#d9b51f'), g.fillRect(0, h * 0.72, w, h * 0.28); };

function victoria(g, w, h) {
  ground(g, w, h, '#23243c'), says(g, 'VICTORIA', w * 0.25, h * 0.54, w * 0.4, 'plain', h * 0.44, '#e4e6ea'), says(g, 'OUTLET', w * 0.78, h * 0.54, w * 0.36, 'plain', h * 0.44, '#e4e6ea');
  for (const [k, c] of [[0, '#2f8a4c'], [1, '#eceae4'], [2, '#c0342f']]) (g.fillStyle = c), g.fillRect(w * (0.49 + 0.025 * k), h * 0.32, w * 0.025, h * 0.4);
}
const tower = (text, back, col) => (g, w, h) => { ground(g, w, h, back); [...text].forEach((c, k) => says(g, c, w / 2, h * ((k + 0.55) / text.length), w * 0.8, 'plain', (h / text.length) * 0.82, col)); };
const school = (g, w, h) => { ground(g, w, h, '#f0cf22'), (g.fillStyle = '#23221f'), g.fillRect(0, 0, w, h * 0.33), says(g, 'ΣΧΟΛΕΣ', w / 2, h * 0.1, w * 0.9, 'plain', h * 0.13, '#f3f0e6'), says(g, 'ΟΔΗΓΩΝ', w / 2, h * 0.24, w * 0.9, 'plain', h * 0.13, '#f3f0e6'), says(g, 'ropi', w / 2, h * 0.5, w * 0.8, 'plain', h * 0.18, '#23221f'); (g.fillStyle = '#23221f'), g.fillRect(w * 0.15, h * 0.77, w * 0.5, h * 0.05), g.beginPath(), g.moveTo(w * 0.62, h * 0.7), g.lineTo(w * 0.9, h * 0.795), g.lineTo(w * 0.62, h * 0.89), g.fill(); };
function island(g, w, h) {
  ground(g, w, h, '#7a1f18'); (g.fillStyle = '#ee9a22'); for (let k = 0; k < 6; k++) g.beginPath(), g.ellipse(w / 2 + Math.cos(k * 1.047) * h * 0.13, h * 0.38 + Math.sin(k * 1.047) * h * 0.13, h * 0.12, h * 0.055, k * 1.047, 0, 7), g.fill();
  says(g, 'COFFEE ISLAND', w / 2, h * 0.78, w * 0.8, 'plain', h * 0.13, '#efe3d2');
}
function germanos(g, w, h) {
  ground(g, w, h, '#d5d7d9'), (g.strokeStyle = '#d0202b'), (g.lineWidth = h * 0.15), g.beginPath(), g.arc(w * 0.16, h * 0.5, h * 0.27, 0.1, 5.4), g.stroke(), (g.fillStyle = '#d0202b'), g.fillRect(w * 0.16, h * 0.44, h * 0.34, h * 0.14);
  says(g, 'ΓΕΡΜΑΝΟΣ', w * 0.62, h * 0.54, w * 0.66, 'plain', h * 0.46, '#2d3a5c');
}
const street = plate(150, 66, '#1f6fb5', [['ΟΔΟΣ', 0.2, 'plain', 14, '#f2f5f7'], ['ΓΥΖΗ Ν.', 0.5, 'plain', 20, '#f2f5f7'], ['GYZI', 0.82, 'plain', 14, '#f2f5f7']]);

const BROWN = 0x8d7b67, EDGE = 0x7a6a59, TILE = 0x85878a, IRON = 0x8b8277;
const brownUp = [0, 1, 2].map((k) => 4.4 + 3.05 * k);
const brown = {
  name: 'nikolaou-kalvou brown', at: AT, seed: 27861, levels: 5, gf: 4.4, fh: 3.05, back: 1, first: 1, sun: false, paint: BROWN, slab: [0.24, 0x9b8975], worn: 0.3,
  flats: { rail: 'bars', iron: IRON, cloth: false },
  ring: [[20.3, 8, 0], [18.2, 17.9, 0], [0.5, 14, 1], [3, 3.7, 1]],
  frames: { G: { wall: 2 }, K: { wall: 3 } },
  storeys: { 2: [[4.2, 'blind'], [10.2, 'flats', { deep: 1.2 }], [10.56, 'blind']], 3: [[2, 'blind'], [6.7, 'flats', { deep: 1.2 }], [13.4, 'blind'], [17.5, 'flats', { deep: 1.2 }], [17.88, 'blind']] },
  plain: [['G', 0, null, -0.8, 4.4, 0, 0x7c7265], ['K', 0, 5.8, -0.8, 4.4, 0, BROWN], ['K', 5.8, null, -0.8, 4.4, 0, TILE]],
  panes: [
    ...brownUp.flatMap((y, k) => [['G', 1.5, 2.7, y + 1, y + 2.4, 0.04, WINDOW, 0, 1, k + 1], ...[[7.7, 8.7], [9.6, 11], [11.9, 12.9]].map(([a, b]) => ['K', a, b, y + 0.95, y + 2.45, 0.04, WINDOW, 0, 1, k + 1])]),
    ['K', 3.8, 5.6, -0.1, 2.9, 0.05, DOOR], ['K', 14.7, 17.4, 0.4, 3.3, 0.05, BIG, CLOTHES, 2],
  ],
  boxes: [
    ['G', 0, 10.4, 3.92, 4.2, 0, 0.75, 0x8a7a66], ['G', 0, 0.36, -0.8, 3.9, 0, 0.12, 0xa9a8a3], ['G', 10.15, 10.5, -0.8, 3.9, 0, 0.14, EDGE],
    ['K', 13.4, 17.88, 3.92, 4.2, 0, 0.4, 0x8a7a66], ['K', 17.55, 17.87, -0.8, 3.9, 0, 0.1, 0xa9a8a3], ['K', 5.8, 14.5, -0.5, 0.35, 0, 0.06, 0x6c6e70],
    ['K', 6.72, 13.38, brownUp[2] - 0.24, brownUp[2], 0, 1.18, 0x9b8975],
    ...hoop('G', 0.9, 2.3, 1.5), ...hoop('G', 5, 6.7, 1.5),
    // the garden on the roof, which one sees from all of Γύζη
    ['K', 1.5, 16.8, 16.6, 17.4, -0.9, -0.35, 0x465637], ['G', 1, 9.4, 16.6, 17.35, -0.9, -0.35, 0x50603c],
  ],
  rails: [['K', 6.7, 13.4, brownUp[2], 1, 1.14, 'bars', IRON]],
  cloths: [['K', 2.1, 17.4, brownUp[2] + 2.85, 1.8, 0.8, 0xc4bcae], ['K', 2.1, 6.6, brownUp[1] + 2.85, 1.7, 0.9, 0xbdb4a4], ['G', 4.4, 10.1, brownUp[2] + 2.85, 1.5, 0.7, 0xb8b2a2]],
  boards: [
    ['G', 0.4, 4.2, 0, 3.75, 0.08, 'pinkBlue', 0.35], ['G', 4.25, 10.1, 0, 3.8, 0.08, 'socks', 0.25], ['G', 4.4, 10, brownUp[0] + 0.1, brownUp[0] + 1.3, 1.27, 'reeds'], ['G', 0.05, 0.85, 3.88, 4.24, 0.78, 'street'],
    ['K', 6.6, 9.6, 0.5, 3.1, 0.08, 'poster'], ['K', 10.8, 13.9, 0.5, 3.1, 0.08, 'poster'],
  ],
  pictures: { pinkBlue: [418, 412, pinkBlue], socks: [585, 380, socks], reeds: [280, 60, reeds], poster: [200, 170, poster], street },
  glows: [['G', 2.3, 1.2, 3, 2.6, 1.8, 1.2], ['G', 7, 1.2, 3, 3, 1.8, 1.2]],
  street: [['clear', 'K', 9, 1.5, 9, 'tree'], ['clear', 'G', 2, 1.5, 2.5, 'tree'], ['orange', 'K', 13.6, 1.4, 1], ['orange', 'K', 6.4, 1.4, 1.1], ['bush', 'K', 1, 1, 1], ['bush', 'K', 2.6, 0.9, 0.8], ['planter', 'K', 9.8, 0.8]],
};

const MARBLE = 0x8d8c88, LIME = 0x8fc31f, WHITE = 0xcdc7bb;
const pare = {
  name: 'nikolaou-kalvou pare', at: AT, seed: 27893, levels: 7, gf: 4.4, fh: 3, back: 1, first: 1, sun: true, paint: WHITE, slab: [0.24, 0xd9d5cb],
  flats: { rail: 'bars', iron: 0xc9c8c3, cloth: 0xc9c3b4 },
  ring: [[23.7, -24.4, 2], [21.8, -16.8, 2], [23.8, -16.3, 2], [22.8, -13.1, 0], [19.7, 1.2, 1], [5.8, -1.9, 1], [11.9, -27.2, 0]],
  frames: { K: { wall: 4 }, G: { wall: 5 }, A: { wall: 5, from: [0, -3.5], to: [26.02, -3.5] }, end: { wall: 5, from: [0, 0], to: [0, -3.5] } },
  storeys: { 4: [[0.3, 'blind'], [7, 'flats'], [13.8, 'flats'], [14.22, 'blind']], 5: [[0.4, 'blind'], [7.6, 'flats'], [14.8, 'flats'], [21.8, 'flats'], [26.02, 'blind', { worn: 0.3 }]] },
  plain: [['K', 3.5, 5.4, -0.8, 4.4, 0, LIME], ['K', 5.4, null, -0.8, 4.4, 0, 0x5c5f5e], ['A', 0, 13, -0.8, 4.4, 0, 0xaaa396], ['A', 13, null, -0.8, 4.4, 0, LIME], ['end', 0, null, -0.8, 4.4, 0, 0xaaa396]],
  panes: [['A', 14, 17.2, 0.2, 2.6, 0.05, BIG, SMALL], ['A', 18, 21, 0.1, 2.6, 0.05, BIG, SMALL, 2], ['A', 21.8, 24.6, 0.1, 2.6, 0.05, BIG, SMALL], ['A', 1, 4.4, 0.1, 2.8, 0.05, BIG, OFFICE], ['A', 5.2, 6.8, 0, 2.6, 0.05, DOOR], ['A', 7.8, 11.8, 0.1, 2.8, 0.05, BIG, CLOTHES, 2]],
  boxes: [
    ...[0.05, 3.2, 6.4, 9.6, 12.8, 16, 19.2, 22.4, 25.5].map((u) => ['G', u, u + 0.48, -0.8, 4.4, -0.55, 0, MARBLE]),
    ['G', 0, 26, 4.05, 4.4, -0.3, 0, WHITE], ['K', 0.02, 3.5, 4.05, 4.4, -0.3, 0, WHITE], ['K', 3.3, 3.75, -0.8, 4.05, 0, 0.1, MARBLE],
  ],
  floors: [['G', [[0, 0], [26.02, 0], [26.02, -3.55], [0, -3.55]], 4.38, false, 0xb5cf6a]],
  cloths: [['K', 0.5, 6.8, 13.25, 1.6, 0.9, 0xd0cabd], ['K', 7.2, 13.6, 10.25, 1.8, 1.4, 0x1f7f66], ['K', 0.5, 13.6, 19.25, 1.6, 0.8, 0x1c8a6c], ['K', 0.5, 6.8, 7.25, 1.5, 0.8, 0xd3cec2]],
  boards: [['A', 13.1, 25.95, 2.7, 4, 0.1, 'pare', 0.4], ['K', 3.8, 5.35, 2.7, 4, 0.06, 'amber', 0.3], ['K', 5.6, 9.4, 0, 3.4, 0.06, 'roller'], ['A', 21.7, 25.6, 0, 0.95, 0.5, 'flowers', 0.05], ['K', 9.8, 13.6, 0.2, 3.2, 0.06, 'roller']],
  pictures: { pare: [690, 98, parePare], amber: plate(60, 50, '#ee9420', []), flowers: [280, 70, flowers], roller: [180, 160, roller('#43474a', '#2b2e30')] },
  glows: [['A', 21, 1.5, 4, 3, 2.4, 1.6]],
  street: [['clear', 'K', 8, 1.4, 7, 'tree'], ['orange', 'K', 4.8, 1.4, 1], ['orange', 'K', 8.6, 1.4, 1], ['orange', 'K', 12, 1.4, 1.1]],
};

const CREAM = 0xd3c5a0, PALE = 0xcfc9bc;
const outlet = {
  name: 'nikolaou-kalvou outlet', at: AT, seed: 29978, levels: 6, gf: 5.1, fh: 3, back: 1, first: 1, sun: true, paint: PALE, slab: [0.24, 0xd6d1c6],
  flats: { rail: 'bars', iron: 0xb9b8b2 },
  ring: [[-22.8, -9.2, 0], [-19.9, -23.7, 2], [-16.4, -23, 2], [-14.3, -32.5, 0], [2.3, -29, 1], [-2.9, -5, 1]],
  frames: {
    G: { wall: 4 }, K: { wall: 5 }, A: { wall: 4, from: [0, -3.6], to: [24.56, -3.6] }, end: { wall: 4, from: [24.56, -3.6], to: [24.56, 0] },
    // the hanging sign has two faces, and a front has one
    south: { wall: 4, from: [0.5, 0.15], to: [0.5, 0.7] }, north: { wall: 4, from: [0.62, 0.7], to: [0.62, 0.15] },
  },
  storeys: { 4: [[0.3, 'blind'], [6.3, 'flats'], [12.3, 'flats'], [18.3, 'flats'], [24.2, 'flats'], [24.56, 'blind']], 5: [[7.4, 'blind'], [13.6, 'flats'], [20, 'flats'], [20.34, 'blind']] },
  plain: [['K', 0, 16.74, -0.8, 5.1, 0, 0xcfcabf], ['A', 0, 9.4, -0.8, 5.1, 0, 0x2b2c38], ['A', 9.4, null, -0.8, 5.1, 0, 0xb3a78c], ['end', 0, null, -0.8, 5.1, 0, CREAM]],
  panes: [
    ...[0, 1, 2, 3].flatMap((k) => [[1.4, 2.9], [4.4, 5.9]].map(([a, b]) => ['K', a, b, 6 + 3 * k, 7.5 + 3 * k, 0.04, WINDOW, 0, 1, k + 1])),
    ['K', 9.7, 12.8, 0.9, 3.4, 0.07, SHOP, CLOTHES, 2], ['K', 13.3, 16.4, 0.3, 3.4, 0.07, SHOP, CLOTHES, 2], ['A', 0.6, 4, 0.2, 3.2, 0.05, BIG, CLOTHES, 2], ['A', 4.6, 8.6, 0.2, 3.2, 0.05, BIG, CLOTHES, 2], ['A', 13.6, 15.4, 0, 2.7, 0.05, DOOR], ['A', 20.6, 24, 0.2, 3, 0.05, BIG, SMALL],
  ],
  boxes: [
    ...[0.03, 3.8, 6.9, 9.9, 13.7, 20.6, 23.8].map((u) => ['G', u, u + 0.72, -0.8, 5.1, -0.7, 0, CREAM]), ['G', 0, 24.5, 4.5, 5.1, -0.3, 0, CREAM], ...[0.03, 3.8, 6.9, 9.9, 20.6].map((u) => ['G', u - 0.02, u + 0.74, 1.45, 1.95, -0.72, 0.03, 0x3b3835]), ['K', 16.74, 20.32, 4.5, 5.1, -0.3, 0, PALE],
    ['K', 9.4, 16.72, -0.8, 3.6, 0, 0.05, 0x1f2028], ['K', 9.3, 16.74, 3.6, 5, 0, 0.35, 0x23243c], ['K', 0.6, 7.4, 2.7, 5, 0, 0.3, 0xbfc0bd],
  ],
  floors: [['G', [[0, 0], [24.56, 0], [24.56, -3.65], [0, -3.65]], 5.08, false, 0xb9ae95]],
  boards: [
    ['K', 9.35, 16.7, 3.62, 4.98, 0.38, 'victoria', 0.35], ['A', 0.4, 8.8, 3.3, 4.4, 0.1, 'victoria', 0.3], ['south', 0, 0.55, 2.7, 4.9, 0.02, 'metro', 0.4], ['north', 0, 0.55, 2.7, 4.9, 0.02, 'metro', 0.4],
    ['G', 9.95, 10.57, 2.4, 4.3, 0.03, 'school'], ['A', 10, 13, 2.9, 4.2, 0.08, 'ropi', 0.1], ['A', 16, 20.2, 0, 3.4, 0.06, 'roller'], ['G', 21.4, 24.5, 3.5, 4.48, 0.06, 'beauty', 0.35],
    ['G', 0.04, 0.74, 3.1, 3.42, 0.03, 'street'],
  ],
  pictures: {
    victoria: [690, 128, victoria], metro: [70, 220, tower('ΜΕΤΡΟ', '#2a2526', '#e0405c')], school: [80, 220, school], ropi: plate(300, 130, '#e8e6e0', [['ΣΧΟΛΗ ΟΔΗΓΩΝ', 0.3, 'plain', 34, '#c22a26'], ['ropi', 0.72, 'plain', 44, '#26262a']]),
    roller: [200, 160, roller('#6d7069', '#4a4d48')], beauty: plate(310, 98, '#b01f45', [['Beauty', 0.52, 'brush', 60, '#f3dfe4']]), street,
  },
  glows: [['K', 13, 1.3, 3.4, 3.4, 2.2, 1.2], ['A', 4.6, 1.5, 3.4, 3, 2.4, 1.2]],
  street: [['cabinet', 'G', 1.6, 0.8]],
};

const STONE = 0xb5a690, SEA = 0x15907a;
const arcade = {
  name: 'nikolaou-kalvou arcade', at: AT, seed: 25397, levels: 7, gf: 4.7, fh: 3, back: 1, first: 1, sun: true, paint: 0xb9ab97, slab: [0.3, 0xd2cdc2],
  flats: { rail: 'bars', iron: 0x4b4d4c, cloth: SEA },
  ring: [[-4.6, 1.9, 1], [-11.1, 31.4, 0], [-27.5, 27.3, 2], [-24.6, 14.1, 2], [-27.6, 13.5, 0], [-23.5, -2.2, 1]],
  frames: { G: { wall: 0 }, K: { wall: 5 }, A: { wall: 0, from: [0, -3.6], to: [30.24, -3.6] }, end: { wall: 0, from: [0, 0], to: [0, -3.6] }, south: { wall: 0, from: [22.2, -1.5], to: [22.2, -0.8] }, north: { wall: 0, from: [22.32, -0.8], to: [22.32, -1.5] } },
  storeys: { 0: [[0.3, 'blind'], [7.7, 'flats'], [15.1, 'flats'], [22.5, 'flats'], [29.9, 'flats'], [30.24, 'blind']], 5: [[0.3, 'blind'], [6.6, 'flats'], [12.8, 'flats'], [19, 'flats'], [19.37, 'blind']] },
  plain: [['K', 3.6, null, -0.8, 4.7, 0, 0x9c9486], ['A', 0, null, -0.8, 4.7, 0, 0xbdb29c], ['end', 0, null, -0.8, 4.7, 0, STONE]],
  panes: [
    ['A', 0.4, 3.6, 0.2, 3, 0.05, BIG, CLOTHES], ['A', 4.2, 7.6, 0.2, 3, 0.05, BIG, CLOTHES, 2], ['A', 8.2, 11.2, 0, 2.8, 0.05, BIG, CAFE, 2], ['A', 11.7, 14, 0, 2.7, 0.05, DOOR], ['A', 14.6, 17.8, 0.2, 3.1, 0.05, BIG, CLOTHES, 2],
    ['A', 18.3, 20.8, 0.2, 2.8, 0.05, BIG, CLOTHES], ['A', 21.6, 24.9, 0.2, 2.8, 0.05, BIG, CLOTHES, 2], ['A', 25.6, 27.6, 0.3, 2.9, 0.05, BIG, OFFICE],
    ['K', 4.4, 7.2, 0.2, 2.9, 0.05, BIG, OFFICE], ['K', 14.4, 16.2, 0, 2.7, 0.05, DOOR],
  ],
  boxes: [
    ...[0.05, 4.6, 11.4, 18.1, 24.5, 29.45].map((u) => ['G', u, u + 0.75, -0.8, 4.7, -0.75, 0, STONE]), ['G', 0, 30.2, 4.25, 4.7, -0.3, 0, STONE], ['K', 0.02, 3.6, 4.25, 4.7, -0.3, 0, STONE], ['K', 3.4, 3.95, -0.8, 4.25, 0, 0.1, STONE],
    ['A', 11.7, 14, 2.9, 4.3, 0, 0.06, 0x2c2a28], ['A', 14.8, 17.6, 3.3, 3.9, 0, 0.5, 0x8d8a83], ...hoop('G', 2.4, 4, 0.8),
  ],
  floors: [['G', [[0, 0], [30.24, 0], [30.24, -3.65], [0, -3.65]], 4.68, false, 0xa79b88]],
  cloths: [['G', 0.5, 15, 7.6, 2, 1.4, SEA], ['G', 15.2, 29.8, 7.6, 2, 1.3, 0x17937c], ['K', 0.4, 12.7, 7.6, 2.1, 1.5, SEA], ['K', 0.4, 6.5, 10.6, 1.8, 1.1, 0x1b8772], ['G', 7.8, 22.4, 10.6, 1.8, 0.9, 0x24413f]],
  boards: [
    ['A', 8.2, 11.2, 2.85, 4.4, 0.08, 'island', 0.25], ['A', 0.4, 3.6, 3.05, 4.4, 0.08, 'red', 0.5], ['A', 21.6, 24.9, 2.85, 3.7, 0.08, 'kidz', 0.25], ['A', 25.4, 30.1, 3, 4, 0.1, 'germanos', 0.35], ['A', 27.8, 30.1, 0, 2.9, 0.06, 'roller'],
    ['K', 4.1, 8.8, 3, 4, 0.1, 'germanos', 0.35], ['K', 8.9, 13.6, 0, 3.4, 0.06, 'roller'], ['south', 0, 0.7, 2.6, 4.2, 0.02, 'optics', 0.35], ['north', 0, 0.7, 2.6, 4.2, 0.02, 'optics', 0.35],
  ],
  pictures: {
    island: [300, 155, island], red: [240, 100, (g, w, h) => { ground(g, w, h, '#3d3a39'); (g.fillStyle = '#d2202c'); for (let k = 0; k < 5; k++) g.fillRect(w * (0.07 + 0.19 * k), h * 0.18, w * 0.05, h * 0.64), g.fillRect(w * (0.07 + 0.19 * k), h * (k % 2 ? 0.18 : 0.5), w * 0.13, h * 0.12); }],
    kidz: plate(300, 78, '#5fae8a', [['kidz', 0.54, 'comic', 56, '#f3f5ef']]), germanos: [450, 96, germanos], roller: [200, 160, roller('#a3a6a8', '#7e8285')], optics: [72, 165, tower('ΟΠΤΙΚΑ', '#e6e9ee', '#2553a4')],
  },
  glows: [['A', 9.7, 1.5, 3, 2.6, 2.4, 1.4], ['A', 27, 1.5, 3, 2.6, 2.4, 1.2]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '22_19': { 27861: brown, 27893: pare, 29978: outlet, 25397: arcade } };
