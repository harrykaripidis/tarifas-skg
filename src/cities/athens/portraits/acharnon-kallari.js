// Αχαρνών with Στρατηγού Καλλάρη and Ευγενίου Καραβία, by the metro station of Άγιος Νικόλαος, measured on panoramas of 2022 (Mapillary 478261634036342, 659308495369789, 1096332897609907, 116210021043144,
// 682840246360191, 3021466901439004, 371940478179406, 946305669400652, 5158103120899846, 361618175736330). Of plates only the trade is kept. The bar at the south end has a name nobody can read on them, so only its emblem is here.
import { BAKERY, BIG, CAFE, CLOTHES, DOOR, MARKET, OFFICE, SHOP, SMALL, WINDOW, film, ground, plate, says } from './draw.js';

const AT = [-536, -4076], BAND = 6;
const range = (n) => Array.from({ length: n }, (_, k) => k);
const shutter = (col, line, ink) => [140, 118, (g, w, h) => {
  ground(g, w, h, col); for (let y = 0; y < h; y += 7) (g.fillStyle = line), g.fillRect(0, y, w, 2);
  if (ink) { g.strokeStyle = ink, g.lineWidth = 4, g.lineCap = 'round', g.beginPath(), g.moveTo(w * 0.2, h * 0.75); for (const [a, b, c, d] of [[0.28, 0.45, 0.36, 0.72], [0.4, 0.95, 0.5, 0.6], [0.58, 0.4, 0.62, 0.78], [0.7, 0.95, 0.82, 0.58]]) g.quadraticCurveTo(w * a, h * b, w * c, h * d); g.stroke(); }
}];

const MARBLE = 0x426159, CREAM = 0xe6e0d4;
const gold = (lines) => (g, w, h) => {
  ground(g, w, h, '#214a3e');
  for (const [text, x, y, wide, face, size] of lines) for (const [d, col] of [[4, '#5a2f0c'], [2, '#a5601a'], [0, '#eea62c']]) says(g, text, w * x + d, h * y + d, w * wide, face, size, col);
};
function plaque(g, w, h) {
  ground(g, w, h, '#ddd6cc');
  g.fillStyle = '#1f4f3d', g.fillRect(w * 0.12, h * 0.34, w * 0.76, h * 0.32);
  for (const [k, col] of [[0, '#b3261e'], [6, '#f0c52c'], [27, '#b3261e'], [31, '#f3dc7e']]) (g.fillStyle = col), g.beginPath(), g.ellipse(w / 2, h / 2, w * 0.31 - k, h * 0.47 - k, 0, 0, 7), g.fill();
  says(g, 'BAKERY', w / 2, h * 0.13, w * 0.36, 'plain', 17, '#1f4f3d'), says(g, 'PATISSERIE', w / 2, h * 0.87, w * 0.4, 'plain', 15, '#1f4f3d');
  g.fillStyle = '#b3261e', g.fillRect(w * 0.04, h * 0.4, w * 0.92, h * 0.2), says(g, 'ΑΠΟΛΛΩΝΙΟΝ', w / 2, h * 0.505, w * 0.84, 'didot', 27, '#f3dc7e');
}
/** The food on the edge of the terrace's awning. */
function menu(g, w, h) {
  ground(g, w, h, '#f1eee6');
  let s = 5; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (const x of [0.03, 0.11, 0.84, 0.92]) for (const y of [0.1, 0.52]) {
    const c = [['#9c4a22', '#c9892f', '#4f6a2a'], ['#b8352a', '#e0a35a', '#7a4a24'], ['#c9a04c', '#8f5a2c', '#5c7a34']][Math.floor(r() * 3)];
    g.fillStyle = '#e2dccf', g.fillRect(w * x, h * y, w * 0.065, h * 0.36);
    for (let k = 0; k < 26; k++) (g.fillStyle = c[k % 3]), g.beginPath(), g.arc(w * (x + 0.007 + 0.052 * r()), h * (y + 0.05 + 0.27 * r()), 3 + 3 * r(), 0, 7), g.fill();
  }
  g.fillStyle = '#4b4f4a'; for (let k = 0; k < 70; k++) g.beginPath(), g.ellipse(w * (k / 70), h * (k % 2 ? 0.04 : 0.96), 5, 2, k, 0, 7), g.fill();
  says(g, 'PIATSA GYROS', w * 0.42, h * 0.42, w * 0.4, 'plain', 46, '#d79a4a', 500), says(g, 'κάθε μέρα πατσάς!', w * 0.66, h * 0.8, w * 0.22, 'comic', 17, '#b3342c');
}
const apollonion = {
  name: 'acharnon-kallari apollonion', at: AT, seed: 4964, levels: 6, gf: 5, fh: 2.9, back: 1, first: 1, paint: CREAM, slab: [0.4, 0xdcd6ca],
  ring: [[32.7, -9.4, 1], [20.1, -8.4, 1], [16.4, -12.7, 1], [19.2, -29, 0], [30.3, -30.7, 2], [30.4, -17, 2], [32.4, -17.1, 0]],
  frames: { S: { wall: 0 }, C: { wall: 1 }, W: { wall: 2 } },
  storeys: { 0: [[3, 'blind'], [7.8, 'flats'], [12.64, 'flats']], 1: [[5.67, 'blind']], 2: [[2.3, 'blind'], [8.6, 'flats'], [11.9, 'blind'], [16, 'flats'], [16.54, 'blind']] },
  plain: [['S', 0, null, -0.8, 5, 0, 0xd9d2c6], ['C', 0, null, -0.8, 5, 0, 0xd9d2c6], ['W', 0, null, -0.8, 5, 0, 0xd2cbbd]],
  panes: [
    ...range(4).flatMap((k) => [[1.45, 3.15], [3.55, 5.2]].map(([a, z]) => ['C', a - 0.1, z - 0.1, 5.9 + 2.9 * k, 7.35 + 2.9 * k, 0.04, WINDOW, 0, 1, k + 1])),
    ...range(4).map((k) => ['W', 9.5, 11, 5.95 + 2.9 * k, 7.3 + 2.9 * k, 0.04, WINDOW, 0, 1, k + 1]),
    ['C', 0.75, 4.95, 0.05, 2.75, 0.04, BIG, BAKERY, 1], ['W', 12.9, 15.5, 0.05, 2.75, 0.04, BIG, BAKERY, 1], ['S', 6.3, 8.8, 0.05, 2.75, 0.04, BIG, BAKERY, 1],
    ['W', 7.8, 9.3, 0, 2.7, 0.04, DOOR], ['W', 0.5, 3.8, 0.05, 2.9, 0.04, BIG, CAFE, 1], ['W', 4.1, 7.3, 0.05, 2.9, 0.04, BIG, CAFE, 1],
  ],
  boxes: [
    ...[['C', 0.02, 0.72], ['C', 5, 5.64], ['S', 0.03, 1.15], ['S', 5.25, 6.05], ['S', 11.5, 12.2], ['W', 9.45, 9.75], ['W', 12.35, 12.8], ['W', 15.6, 16.5]].map(([f, a, z]) => [f, a, z, -0.8, 4.95, 0, 0.1, MARBLE]),
    // the boxes of the shutters over the windows
    ...[['C', 0.75, 4.95], ['S', 1.2, 5.2], ['S', 6.1, 11.45], ['W', 9.8, 12.3], ['W', 12.85, 15.55]].flatMap(([f, a, z]) => [[f, a, z, 3.32, 3.62, 0, 0.18, 0xb7bab8], [f, a, z, 2.78, 3.3, 0, 0.08, 0xd5d6d3]]),
    // most of the shutters on the cut corner are half down
    ...range(4).flatMap((k) => [[1.35, 3.05], [3.45, 5.1]].map(([a, z]) => ['C', a, z, 6.6 + 2.9 * k, 7.4 + 2.9 * k, 0, 0.08, 0x65554a])),
    ['C', 0.3, 5.5, 4.93, 5.02, 0.12, 0.95, 0x2f6a55],
    // red counters inside show under the blinds
    ['S', 1.2, 5.2, -0.7, 0.35, 0, 0.09, 0x6c7f78],
    ['W', 0.1, 7.5, 3.55, 4.55, 0, 1.36, 0x323437], ['W', 7.6, 9.4, 3.2, 3.9, 0, 0.06, 0xa39c8e],
    // white posts that carry the shades of the bakery's tables
    ...[8.4, 12, 15.7].map((u) => ['W', u, u + 0.12, 0, 3.2, 2.9, 3.02, 0xeceae4]), ...[0.15, 3.6, 7.4].map((u) => ['W', u, u + 0.1, 0, 2.5, 2.9, 3, 0x3a3d3a]),
    ['W', 5.6, 8.3, 11.95, 13.1, 1.35, 1.42, 0x21272e],
  ],
  cloths: [['W', 0.1, 7.5, 3.4, 3, 0.6, 0xe9e5da], ['W', 8.2, 15.9, 3.25, 3, 0.4, 0xe9e5da], ...[2, 3].map((k) => ['W', 2.4, 8.5, 4.6 + 2.9 * k, 1.7, 1, 0xd8d2bf]), ...[1, 2, 3].map((k) => ['W', 12, 15.9, 4.55 + 2.9 * k, 1.6, 1.1, 0xd3ccb9]), ['S', 3.2, 12.4, 13.3, 1.5, 0.9, 0xd8d2bf], ['S', 3.2, 12.4, 7.5, 1.4, 0.5, 0xd8d2bf]],
  hedges: [['W', 0.4, 7.2, 2.7, 0.8], ['W', 8.6, 15.4, 2.75, 0.6]],
  boards: [
    ['C', 0.75, 4.95, 3.68, 4.88, 0.07, 'gold', 0.4], ['S', 6.1, 11.45, 3.68, 4.88, 0.07, 'gold', 0.4], ['W', 9.8, 12.3, 3.75, 4.6, 0.07, 'gold', 0.4], ['S', 1.2, 5.2, 3.68, 4.88, 0.07, 'bread', 0.4], ['W', 12.85, 15.55, 3.68, 4.88, 0.07, 'bread', 0.4],
    ['C', 1.1, 4.1, 2.8, 3.28, 0.1, 'oven', 0.2], ['W', 13.2, 15.5, 2.8, 3.28, 0.1, 'oven', 0.2], ['S', 1.25, 5.15, 0.36, 2.76, 0.05, 'blind', 0.12], ['S', 9.05, 11.35, 0.15, 2.75, 0.06, 'plaque', 0.15], ['W', 10.1, 12, 0.5, 2.65, 0.06, 'plaque', 0.15],
    ['W', 0.12, 7.48, 3.57, 4.53, 1.38, 'piatsa', 0.5], ['W', 0.15, 7.45, 1.75, 2.62, 3.05, 'menu', 0.15], ['W', 5.65, 8.25, 11.98, 13.07, 1.44, 'dental', 0.3], ['W', 2.4, 8.5, 10.95, 11.85, 1.42, 'diet', 0.1],
  ],
  pictures: {
    gold: [380, 108, gold([['ΑΠΟΛΛΩΝΙΟΝ', 0.5, 0.55, 0.9, 'didot', 56]])], bread: [360, 108, gold([['ψωμί', 0.2, 0.27, 0.3, 'round', 36], ['καφέ', 0.77, 0.27, 0.3, 'round', 36], ['γλυκό', 0.2, 0.7, 0.33, 'round', 36], ['κρουασάν', 0.67, 0.7, 0.54, 'round', 36]])],
    oven: plate(300, 48, '#c4c6c6', [['φούρνος της απόλαυσης', 0.52, 'brush', 29, '#8c2340']]), blind: [200, 124, film(2, '#c6d6d0')], plaque: [180, 204, plaque],
    piatsa: [620, 80, (g, w, h) => { ground(g, w, h, '#323437'); says(g, 'PIATSA GYROS', w * 0.42, h * 0.4, w * 0.76, 'tight', 50, '#7a1524'), says(g, 'PIATSA GYROS', w * 0.415, h * 0.37, w * 0.76, 'tight', 50, '#e2314c'), says(g, 'ΚΑΤΣΑΡΟΛΑ', w * 0.83, h * 0.8, w * 0.3, 'plain', 22, '#f1f1ee'); }],
    menu: [680, 82, menu],
    dental: [220, 92, (g, w, h) => { ground(g, w, h, '#21272e'); g.fillStyle = '#2fbf9a', g.beginPath(), g.moveTo(24, 26), g.quadraticCurveTo(44, 12, 64, 26), g.quadraticCurveTo(72, 48, 58, 74), g.quadraticCurveTo(50, 78, 44, 56), g.quadraticCurveTo(38, 78, 30, 74), g.quadraticCurveTo(14, 48, 24, 26), g.fill(); says(g, 'DENTAL', w * 0.66, h * 0.36, 130, 'plain', 29, '#fff'), says(g, 'CLINIC', w * 0.66, h * 0.7, 130, 'plain', 29, '#7fd8c2'); }],
    diet: [420, 62, (g, w, h) => { ground(g, w, h, '#2c3f86'); g.fillStyle = '#58b947', g.beginPath(), g.moveTo(0, 0), g.lineTo(w, 0), g.lineTo(w, h * 0.3), g.lineTo(0, h * 0.62), g.fill(); g.fillStyle = '#fff', g.beginPath(), g.moveTo(w * 0.33, h * 0.85), g.lineTo(w * 0.43, h * 0.12), g.lineTo(w * 0.5, h * 0.85), g.fill(); says(g, 'ΔΙΑΤΡΟΦΗΣ', w * 0.73, h * 0.66, w * 0.4, 'plain', 30, '#fff'); }],
  },
  street: [
    ['clear', 'W', 6.3, 5, 1.5, 'tree'], ['clear', 'S', 34.5, 20.9, 4, 'tree'], ['mulberry', 'W', 12.7, 4.4, 0.8],
    ['planter', 'C', 0.4, 1], ['orange', 'C', 0.4, 1, 0.45], ['planter', 'C', 5.3, 1], ['orange', 'C', 5.3, 1, 0.45],
  ],
  glows: [['C', 2.8, 1.4, 3, 2.6, 2, 1.2], ['W', 14, 1.4, 3, 2.6, 2, 1.2], ['W', 3.8, 1.6, 3.2, 2.5, 2, 1.2], ['S', 7.5, 1.3, 2.6, 2.6, 2, 1.2]],
};

const SAND = 0xc4b093, PEBBLE = 0xa38c73, PINK = 0xb99c80, LEDGE = 0xcfcabd, ASH = 0x43464a, GREEN = 0x23805f;
const oggi = (back, size) => (g, w, h) => (ground(g, w, h, back), says(g, 'oggi', w / 2, h * 0.46, w * 0.8, 'thin', size, '#f4f4f2'));
function grille(g, w, h) {
  ground(g, w, h, '#b7ab98'); g.fillStyle = '#4a4238';
  for (let i = 0; i < 7; i++) for (let j = 0; j < 7; j++) g.fillRect(w * (0.035 + i * 0.136), h * (0.035 + j * 0.136), w * 0.1, h * 0.1);
}
function heart(g, x, y, s) {
  g.strokeStyle = '#e2392f', g.lineWidth = s * 0.17, g.lineJoin = g.lineCap = 'round';
  g.beginPath(), g.moveTo(x - s * 0.15, y - s * 0.1), g.lineTo(x - s * 0.5, y - s * 0.42), g.lineTo(x - s * 0.02, y - s * 0.3), g.lineTo(x + s * 0.5, y - s * 0.45), g.lineTo(x + s * 0.3, y + s * 0.1), g.lineTo(x + s * 0.34, y + s * 0.5), g.lineTo(x - s * 0.22, y + s * 0.12), g.lineTo(x + s * 0.18, y - s * 0.02), g.stroke();
}
const medical = (what) => plate(260, 66, '#e9e7e0', [['+   ΙΑΤΡΕΙΟ', 0.32, 'plain', 23, '#8c3a3a'], [what, 0.7, 'plain', 23, '#3a3d44']]);
const pegasos = {
  name: 'acharnon-kallari pegasos', at: AT, seed: 24955, levels: 6, gf: 5.9, fh: 3.1, back: 1, first: 2, paint: SAND, slab: [0.55, 0xd9d3c4],
  // the two houses over the shops stand on either side of a deep yard, which begins over the first floor
  ring: [[29.7, 42.6, 1], [26.25, 28.8, 2], [37.89, 25.89, 2], [35.13, 14.84, 2], [23.49, 17.75, 1], [19.8, 3, 1], [23.2, 2, 1], [22.8, -0.8, 1], [26.6, -1.3, 1], [66.2, -5.5, 2], [69, 9.2, 2], [49.8, 14.6, 2], [49.8, 18.1, 2], [59.6, 15.7, 2], [63.1, 29.1, 2], [42.1, 34.7, 2], [43.6, 39.8, 0]],
  frames: { W: { wall: 4, from: [0, 0], to: [40.8, 0] }, G: { wall: 5 }, R: { wall: 6 }, O: { wall: 7 }, N: { wall: 8 } },
  storeys: { 0: [[0.6, 'blind'], [7.2, 'flats'], [13.6, 'flats'], [14.22, 'blind']], 2: [[5.7, 'flats'], [11.39, 'flats']], 4: [[0.9, 'blind'], [7.5, 'flats'], [14.1, 'flats'], [15.2, 'blind']], 5: [[3.54, 'blind', { tint: PINK }]], 6: [[2.83, 'blind', { tint: 0xcbbca6 }]], 7: [[3.83, 'blind', { tint: PEBBLE }]],
    8: [[8, 'flats'], [16, 'flats'], [24, 'flats'], [32, 'flats'], [39.3, 'flats'], [39.82, 'blind']] },
  plain: [['W', 0, null, -0.8, 5.9, 0, 0xb3a894], ['G', 0, null, -0.8, 5.9, 0, ASH], ['R', 0, null, -0.8, 5.9, 0, 0x565b60], ['O', 0, null, -0.8, 5.9, 0, ASH], ['N', 0, null, -0.8, 5.9, 0, 0x85796a]],
  panes: [
    ['W', 1.8, 13.4, 6.45, 8.6, 0.16, BAND, 0, 9, 1], ['W', 15.9, 25.6, 6.45, 8.6, 0.16, BAND, 0, 8, 1], ['W', 29.8, 39.3, 6.45, 8.6, 0.16, BAND, 0, 7, 1], ['N', 1, 38.8, 6.5, 8.4, 0.12, BAND, 0, 16, 1],
    ['W', 0.6, 7.2, 0.1, 3.4, 0.04, BIG, CLOTHES, 2], ['W', 8.2, 12.1, 0.05, 3.6, 0.04, BIG, CLOTHES, 1], ['W', 12.8, 17.7, 0.05, 3.1, 0.04, BIG, CAFE, 2], ['W', 23, 28.4, 0.05, 3.2, 0.04, BIG, SMALL, 2], ['W', 29.2, 40.2, 0.05, 2.5, 0.04, BIG, CAFE, 4], ['W', 29.2, 32.4, 3.2, 5.3, 0.04, BIG, CAFE, 1], ['W', 36, 40.2, 3.2, 5.3, 0.04, BIG, CAFE, 1],
    ['N', 33.2, 35, 0, 3.6, 0.04, DOOR], ['N', 29.5, 32.6, 3.9, 5.1, 0.04, WINDOW, 0, 2, 0],
  ],
  boxes: [
    ['W', 15.2, 26.6, -0.6, 9.02, -11.8, -0.04, 0x9a917f], ['W', 0.05, 40.7, 5.95, 9, -0.2, 0.1, SAND], ['N', 0.05, 39.3, 5.95, 9, -0.2, 0.08, 0xb9a78c],
    ['W', 0, 40.8, 5.5, 5.95, 0, 0.9, LEDGE], ['W', 0, 40.8, 9.02, 9.4, 0, 0.75, LEDGE], ['N', 0, 39.7, 5.45, 5.95, 0, 0.9, 0xb5aa98], ['G', 0.02, 3.5, 5.42, 5.98, 0, 0.1, 0xe6e2d8], ['O', 0.02, 3.8, 5.42, 5.98, 0, 0.1, 0xe6e2d8], ['R', 0.12, 2.7, 5.42, 5.98, 0, 0.08, 0xe6e2d8],
    // the seams of the dark cladding
    ...range(6).map((k) => ['O', 0.3 + k * 0.62, 0.34 + k * 0.62, -0.6, 5.4, 0, 0.05, 0x2b2d30]), ...[0.4, 2.7, 3.2].map((u) => ['G', u, u + 0.04, -0.6, 5.4, 0, 0.05, 0x2b2d30]), ['O', 0.02, 3.8, 1.1, 1.14, 0, 0.05, 0x2b2d30], ['G', 0.75, 2.4, -0.6, 4.4, 0, 0.04, 0x26282a],
    ['O', 3.62, 3.82, 5.98, 21, 0, 0.14, PEBBLE], ['R', 0.35, 1.15, 6.2, 20.6, 0, 0.04, 0xa39986],
    ['W', 0.3, 7.5, 3.5, 5.45, 0, 0.12, ASH], ['W', 0.3, 0.6, -0.7, 3.5, 0, 0.12, 0x2f3134], ['W', 7.2, 7.5, -0.7, 3.5, 0, 0.12, 0x2f3134], ['W', 0.9, 2.6, 0, 1.2, 0.06, 0.2, 0x7e8386], ['W', 3.9, 7, 0, 1.2, 0.06, 0.2, 0x7e8386],
    ['W', 7.8, 8.15, -0.7, 5.45, 0, 0.18, 0xd8d6d0], ['W', 12.15, 12.45, -0.7, 5.45, 0, 0.18, 0xd8d6d0], ['W', 7.8, 12.45, 4.35, 5.4, 0, 0.3, 0xf0efec], ['W', 7.7, 12.55, 5.44, 6.02, 0.5, 0.96, 0x43c3cf],
    ['W', 12.6, 17.9, 3.95, 5.45, 0, 0.2, 0xeeece5], ['W', 17.9, 18.3, -0.7, 5.45, 0, 0.12, 0xd5cfc2], ['W', 22.4, 22.8, -0.7, 5.45, 0, 0.12, 0xd5cfc2],
    ['W', 29, 40.6, 2.55, 3.05, 0, 1.9, 0x4d7d2c], ['W', 28.8, 29.15, -0.7, 5.45, 0, 0.14, 0x252527], ['W', 40.25, 40.6, -0.7, 5.45, 0, 0.14, 0x252527], ['W', 32.45, 35.85, 3.06, 5.45, 0, 0.5, 0x434346],
    ['W', 13.5, 15.8, 6.15, 8.5, 0.1, 0.28, 0x3b3c40], ['W', 22.8, 29.7, 6, 7.3, 0.1, 0.4, 0x3b3c40],
    ['N', 35.4, 39.5, 3.9, 4.4, 0, 0.3, 0x2c2a27], ['G', 2.8, 3.52, 4.25, 5.35, 0, 0.58, ASH],
  ],
  cloths: [
    ['W', 0.35, 7.45, 5.4, 1.1, 1.75, ASH, 0.14], ['W', 12.7, 17.8, 3.9, 1.9, 1.1, 0x5d5852], ['W', 22.9, 28.5, 5.3, 1.5, 0.9, 0xc9bda6], ['W', 30.2, 39.8, 2.5, 2.8, 0.45, 0xddd2c6],
    ['W', 7.7, 14, 11.65, 1.7, 0.8, GREEN], ['W', 1, 7.3, 14.75, 1.7, 0.9, 0x36997c], ['W', 7.7, 14, 14.75, 1.6, 0.4, GREEN], ['W', 1, 7.3, 17.85, 1.6, 0.3, GREEN], ['W', 27.4, 33.7, 11.65, 1.8, 1.4, 0x3d7f68], ['W', 34, 40.1, 11.65, 1.6, 0.4, GREEN], ['W', 27.4, 33.7, 14.75, 1.8, 1.1, 0x36997c], ['W', 34, 40.1, 14.75, 1.8, 1, 0x36997c], ['W', 27.4, 40.1, 17.85, 1.6, 0.35, GREEN],
    ['N', 32.2, 39, 17.85, 1.6, 1, GREEN], ['N', 24.2, 31.8, 14.75, 1.6, 0.9, GREEN], ['N', 8.2, 15.8, 11.65, 1.6, 0.8, GREEN],
  ],
  rails: [['W', 14.3, 27, 9.4, 1, 0.7, 'bars', 0xbfc3c0], ['W', 29.1, 40.5, 3.05, 0.4, 1.86, 'bars', 0x2b2b2c]],
  boards: [
    ['O', 0.6, 3.1, 3.9, 5, 0.07, 'oggi', 0.6], ['W', 2.4, 5.4, 3.85, 5.15, 0, 'oggi', 0.5, 'cloth'], ['G', 2.85, 3.5, 4.3, 5.3, 0.6, 'oggi small', 0.6],
    ...range(4).map((k) => ['O', 1.35, 3.05, 6.9 + 3.1 * k, 8.5 + 3.1 * k, 0.05, 'grille']), ...range(7).map((k) => ['R', 0.45, 1.05, 6.3 + 2.05 * k, 8.2 + 2.05 * k, 0.06, 'grille']),
    ...[...'GARAGE'].map((c, k) => ['G', 1.45, 2.15, 16.6 - 1.45 * k, 17.4 - 1.45 * k, 0.16, c, 0.5]), ['G', 0.95, 2.95, 7.35, 8.25, 0.18, 'pegasos', 0.5], ['G', 0.95, 2.95, 6.6, 7.05, 0.18, 'arrow', 0.3], ['R', 0.5, 2.5, 6.1, 7.6, 0.12, 'parking', 0.4],
    ['W', 7.85, 12.4, 4.38, 5.38, 0.32, 'oscar', 0.4], ['W', 12.62, 17.88, 3.97, 5.43, 0.22, 'everest', 0.5], ['W', 13.55, 15.75, 6.2, 8.45, 0.3, 'yava', 0.5], ['W', 22.85, 29.65, 6.04, 7.26, 0.42, 'fitness', 0.5], ['W', 32.5, 35.8, 3.12, 5.4, 0.52, 'emblem', 0.5],
    ['W', 18.35, 22.35, 0, 3.5, 0.05, 'shutter'], ['N', 35.5, 39.4, 0, 3.9, 0.05, 'dark'], ['N', 28.5, 32.6, 0, 3.4, 0.05, 'brown'], ['N', 23.5, 27.8, 0, 3.4, 0.05, 'dark'], ['N', 17, 21.5, 0, 3.4, 0.05, 'brown'], ['N', 8, 14, 0, 3.4, 0.05, 'dark'], ['N', 1.5, 6, 0, 3.4, 0.05, 'brown'],
    ['W', 1.2, 3.4, 9.45, 10.15, 1.5, 'eyes'], ['W', 3.8, 6, 9.45, 10.15, 1.5, 'heart'], ['W', 9.6, 12.8, 15.75, 16.6, 1.5, 'mind'], ['W', 17, 20.2, 9.45, 10.5, 0.74, 'blue'], ['W', 24.5, 27.8, 4.55, 5.05, 0.95, 'germanos', 0.3],
  ],
  pictures: {
    oggi: [250, 110, oggi('#43464a', 88)], 'oggi small': [110, 150, oggi('#43464a', 40)], grille: [96, 96, grille],
    ...Object.fromEntries([...'GARE'].map((c) => [c, plate(64, 72, '#e4dfd3', [[c, 0.54, 'plain', 58, '#d8432f']])])),
    pegasos: [220, 96, (g, w, h) => { ground(g, w, h, '#ddd6ca'); says(g, 'ΠΗΓΑΣΟΣ', w / 2, h * 0.36, w * 0.9, 'plain', 46, '#d2392c'); g.fillStyle = '#3f5a94'; for (let k = 0; k < 9; k++) g.fillRect(w * (0.1 + k * 0.09), h * 0.68, w * 0.06, h * 0.16); }],
    arrow: [160, 36, (g, w, h) => { ground(g, w, h, '#e8e4da'); g.fillStyle = '#d2392c', g.fillRect(w * 0.25, h * 0.38, w * 0.65, h * 0.24), g.beginPath(), g.moveTo(w * 0.08, h / 2), g.lineTo(w * 0.32, h * 0.12), g.lineTo(w * 0.32, h * 0.88), g.fill(); }],
    parking: plate(180, 134, '#efece4', [['ΠΗΓΑΣΟΣ', 0.2, 'plain', 26, '#8a8378'], ['PARKING', 0.5, 'plain', 40, '#d2392c'], ['24 ΩΡΕΣ', 0.8, 'plain', 26, '#8a8378']]),
    oscar: [480, 106, (g, w, h) => { ground(g, w, h, '#f2f1ee'); [...'OSCAR'].forEach((c, k) => { says(g, c, w * (0.14 + k * 0.18) + 3, h * 0.56 + 3, 80, 'plain', 88, '#3c3a5e'), says(g, c, w * (0.14 + k * 0.18), h * 0.55, 80, 'plain', 88, '#a02138'); }); }],
    everest: plate(500, 138, '#eeece5', [['everest', 0.44, 'round', 62, '#c62d2c']]),
    yava: [200, 204, (g, w, h) => { ground(g, w, h, '#3b3c40'), heart(g, w / 2, h * 0.33, 66), says(g, 'YAVA', w / 2, h * 0.78, w * 0.74, 'plain', 46, '#f4f3ef'), (g.fillStyle = '#e2392f'), g.fillRect(w * 0.24, h * 0.9, w * 0.52, 6); }],
    fitness: [680, 122, (g, w, h) => { ground(g, w, h, '#3b3c40'), heart(g, w * 0.095, h * 0.5, 74), says(g, 'YAVA', w * 0.28, h * 0.53, w * 0.2, 'plain', 52, '#f4f3ef'), says(g, 'FITNESS', w * 0.505, h * 0.53, w * 0.23, 'plain', 50, '#e2392f', 300), says(g, 'CENTER', w * 0.79, h * 0.53, w * 0.32, 'plain', 54, '#e2392f'); }],
    emblem: [240, 166, (g, w, h) => {
      ground(g, w, h, '#434346'); g.strokeStyle = '#e6e6e2', g.lineCap = 'round';
      for (const s of [-1, 1]) for (const t of [-1, 1]) for (let k = 0; k < 9; k++) { const a = 0.2 + k * 0.13; g.lineWidth = 6 - k * 0.3, g.beginPath(), g.moveTo(w / 2 + s * Math.sin(a) * 66, h / 2 + t * Math.cos(a) * 74), g.lineTo(w / 2 + s * Math.sin(a + 0.16) * 74, h / 2 + t * Math.cos(a + 0.16) * 70), g.stroke(); }
      // the word across it cannot be read on any photo
      g.lineWidth = 5, g.beginPath(), g.moveTo(w * 0.14, h * 0.56); for (let k = 1; k < 15; k++) g.quadraticCurveTo(w * (0.12 + k * 0.05), h * (k % 2 ? 0.36 : 0.62), w * (0.14 + k * 0.05), h * 0.53); g.stroke();
    }],
    shutter: shutter('#a89a80', '#7d725e'), dark: shutter('#3c3935', '#2a2825'), brown: shutter('#8b7760', '#665745', '#3a3f58'),
    eyes: medical('ΟΦΘΑΛΜΟΛΟΓΙΚΟ'), heart: medical('ΚΑΡΔΙΟΛΟΓΙΚΟ'), mind: plate(260, 70, '#ecd25f', [['ΨΥΧΟΛΟΓΟΙ', 0.36, 'plain', 28, '#8c7a34']]),
    blue: [240, 78, (g, w, h) => { ground(g, w, h, '#33479a'); g.fillStyle = '#e8ebf4', g.fillRect(6, 7, w - 12, 8), g.fillRect(6, h - 14, w - 12, 5), g.beginPath(), g.arc(w * 0.28, h * 0.45, 11, 0, 7), g.fill(), g.fillRect(w * 0.25, h * 0.5, 14, 18), g.fillRect(w * 0.45, h * 0.46, w * 0.36, 5); }],
    germanos: plate(320, 48, '#cbbfa8', [['ΓΕΡΜΑΝΟΣ', 0.54, 'round', 30, '#6f6a60']]),
  },
  glows: [['W', 4, 1.4, 3, 2, 2, 1.9], ['W', 15.2, 1.6, 3.4, 2.6, 1.9, 1.1], ['W', 34.5, 2.2, 4.4, 2.6, 1.8, 1], ['W', 10, 1.4, 2.6, 2, 1.9, 1.8]],
};

const WORN = 0xd6d1c5, SLAB = 0x8f8b81, BLACK = 0x29292b, NAVY = 0x23539a;
const goodysSign = (g, w, h) => {
  ground(g, w, h, '#29292b'); for (const [d, col] of [[3, '#5c1512'], [0, '#e0352b']]) says(g, "GOODY'S", w * 0.43 + d, h * 0.52 + d, w * 0.32, 'slab', 48, col);
  says(g, 'BURGER HOUSE', w * 0.8, h * 0.54, w * 0.32, 'plain', 23, '#b9b7b0', 400), says(g, 'BURGER HOUSE', w * 0.12, h * 0.54, w * 0.2, 'plain', 18, '#8f8d87', 400);
};
const slats = (g, w, h) => {
  ground(g, w, h, '#4a3a2c'); let s = 3; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let x = 0; x < w; x += 9) (g.fillStyle = ['#a07a52', '#8a6442', '#b08a5e', '#76563a'][Math.floor(r() * 4)]), g.fillRect(x, 0, 6, h);
  g.fillStyle = '#2c3034'; for (const x of [0.22, 0.68]) g.fillRect(w * x, 0, w * 0.09, h);
};
const goodys = {
  name: 'acharnon-kallari goodys', at: AT, seed: 20652, levels: 5, gf: 3.9, fh: 2.9, back: 0, first: 2, paint: WORN, slab: [0.3, 0xc9c4b8],
  ring: [[-35.3, 8, 1], [-31.7, 8.6, 2], [-31.5, 7.5, 1], [-20.4, 9.4, 1], [-22.1, 28.7, 0], [-34.6, 27.6, 2], [-35.2, 17, 2], [-36.3, 16.8, 0]],
  frames: { N: { wall: 2 }, E: { wall: 3 } },
  storeys: { 2: [[7.7, 'flats'], [11.26, 'blind']], 3: [[2.6, 'blind'], [10.4, 'flats'], [14.2, 'blind'], [19.37, 'flats']] },
  plain: [['E', 0, null, -0.8, 3.9, 0, SLAB], ['N', 0, null, -0.8, 3.9, 0, SLAB]],
  panes: [
    ...[0, 1, 2, 3].flatMap((k) => [['E', 11.5, 12.9, 4.85 + 2.9 * k, 6.15 + 2.9 * k, 0.04, WINDOW, 0, 1, k + 1], ['E', 0.8, 2.1, 4.85 + 2.9 * k, 6.15 + 2.9 * k, 0.04, WINDOW, 0, 1, k + 1], ['N', 8.8, 10.2, 4.85 + 2.9 * k, 6.15 + 2.9 * k, 0.04, WINDOW, 0, 1, k + 1]]),
    ['E', 0.4, 3, 0.05, 2.5, 0.04, BIG, SMALL, 1], ['E', 4.2, 6, 0, 2.55, 0.04, DOOR],
    ...[[7.2, 9], [9.8, 12.6], [13.4, 15.8], [16.6, 18.7]].map(([a, z]) => ['E', a, z, 0.05, 2.85, 0.04, BIG, CAFE, 1]), ['N', 0.6, 3.4, 0.05, 2.85, 0.04, BIG, CAFE, 1], ['N', 10, 11, 0, 2.6, 0.04, SHOP, SMALL],
  ],
  boxes: [
    ['E', 6.6, 19.42, 2.9, 3.55, 0, 0.14, BLACK], ['N', -0.05, 9.2, 2.9, 3.55, 0, 0.14, BLACK],
    // the frames of its windows
    ...[7.05, 9, 9.65, 12.6, 13.25, 15.8, 16.45, 18.7].map((u) => ['E', u, u + 0.15, -0.5, 2.9, 0, 0.1, BLACK]), ...[0.45, 3.4].map((u) => ['N', u, u + 0.15, -0.5, 2.9, 0, 0.1, BLACK]), ['E', 9.8, 12.6, 0.95, 1.03, 0.05, 0.4, 0x5c4632],
    ['N', 3.9, 8.6, 0, 2.85, 0, 0.12, 0xc3c5c4], ['E', 3.9, 6.35, 2.6, 2.85, 0, 0.16, 0xd9d2c2], ['E', 3.9, 4.15, -0.6, 2.6, 0, 0.16, 0xd9d2c2], ['E', 6.1, 6.35, -0.6, 2.6, 0, 0.16, 0xd9d2c2],
    ['E', 2.6, 9.4, 3.72, 3.98, 0, 1.3, 0xb9b3a6], ['E', 0.2, 3.4, 2.6, 3.4, 0, 0.12, 0x9b9da0],
    ['E', 14.25, 19.3, 3.95, 6.72, 0, 0.1, 0x57442f], ['N', 0.07, 7.6, 3.95, 6.72, 0, 0.1, 0x57442f],
    ['E', 10.5, 12.5, 3.2, 3.4, 17.3, 19.3, 0x4a3d47], ['E', 10.8, 12.2, -1.5, 3.2, 17.6, 19, 0x41353f],
    ...range(4).flatMap((k) => [['E', 12.5 + 0.4 * k, 12.9 + 0.4 * k, -1.5, 2.7 - 0.6 * k, 17.9, 18.7, 0x41353f], ['E', 10.1 - 0.4 * k, 10.5 - 0.4 * k, -1.5, 2.7 - 0.6 * k, 17.9, 18.7, 0x41353f]]),
    // the fence round its tables
    ['E', 8, 17.6, 0.05, 1.05, 2.9, 2.96, 0x303234], ['E', 17.54, 17.6, 0.05, 1.05, 0.4, 2.9, 0x303234],
    ['N', 0, 11.2, 15.45, 15.75, 0, 1.2, 0xc9c4b8], ['E', 0, 19.37, 15.45, 15.75, 0, 1.2, 0xc9c4b8],
  ],
  sweeps: [
    { path: [['E', 9.6], ['E'], ['N', 9]], col: 0x8c9db6, profile: [[0, 3.62], [1.8, 3.82], [1.9, 4.24], [0, 4.4]] },
    { path: [['E', 7], ['E'], ['N', 9]], col: 0x36383b, profile: [[0.1, 3.58], [1.5, 3.42], [1.52, 3.52]] },
  ],
  cloths: [['E', 14.4, 19.2, 9.2, 1.6, 1.7, NAVY], ['E', 2.8, 10.2, 9.2, 1.6, 1.5, 0x2d4f80], ['N', 3.8, 7.6, 12.1, 1.6, 1.5, NAVY], ['E', 14.4, 19.2, 15, 1.4, 0.4, 0x31475f]],
  rails: [['E', 2.6, 9.4, 3.98, 0.95, 1.26, 'ornate', 0xb9b6ac], ['E', 0.2, 19.3, 15.75, 0.95, 1.1, 'bars', 0xd0cdc4], ['N', 0.1, 11, 15.75, 0.95, 1.1, 'bars', 0xd0cdc4]],
  hedges: [['E', 13, 17.2, 2.6, 0.9]],
  boards: [
    ['E', 9.6, 15.6, 2.92, 3.4, 0.17, 'goodys', 0.7], ['N', 0.3, 6.3, 2.92, 3.4, 0.17, 'goodys', 0.7], ['E', 14.3, 19.25, 4.45, 6.6, 0.12, 'slats', 0.08], ['N', 0.15, 7.5, 4.45, 6.6, 0.12, 'slats', 0.08],
    ['E', 0.25, 3.35, 2.62, 3.38, 0.14, 'style', 0.3], ['E', 5.2, 7.8, 4.05, 4.95, 1.32, 'ortho'], ['E', 7.3, 8, 0.4, 2.5, 0.06, 'star', 0.1],
  ],
  pictures: {
    goodys: [600, 56, goodysSign], slats: [300, 90, slats],
    style: plate(280, 70, '#9b9da0', [['new style', 0.3, 'brush', 34, '#26262a'], ['hair salon', 0.74, 'thin', 27, '#ecebe7']]),
    ortho: plate(240, 84, '#e5e3dc', [['ΟΔΟΝΤΙΑΤΡΕΙΟ', 0.26, 'plain', 24, '#3a74a8'], ['ΟΡΘΟΔΟΝΤΙΚΗ', 0.54, 'plain', 18, '#a8584c'], ['ΕΜΦΥΤΕΥΜΑΤΑ', 0.8, 'plain', 18, '#a8584c']]),
    star: [80, 220, (g, w, h) => { ground(g, w, h, '#4b4b4d'); g.fillStyle = '#d22f27', g.beginPath(); for (let k = 0; k < 10; k++) { const a = (k * Math.PI) / 5 - Math.PI / 2, r = k % 2 ? 15 : 37; g[k ? 'lineTo' : 'moveTo'](w / 2 + r * Math.cos(a), h * 0.52 + r * Math.sin(a)); } g.fill(); }],
  },
  street: [['clear', 'E', 3, 20.7, 5], ['clear', 'N', 18.7, 2.8, 3], ['kiosk', 'E', 10.5, 14.5, 3], ['pine', 'N', 10.6, 18.5, 0.7], ['bush', 'N', 8.6, 19, 1], ['pine', 'N', 6.6, 20.5, 0.6]],
  // the column on the square belongs to no house of the map. The test allows nothing farther from the wall, so it stands about 3 m nearer than in the photo; it reaches below 0 because the ground falls away from this front
  rounds: [['E', 11.5, 18.3, 0.6, -1.5, 11.8, 0x352a35]],
  glows: [['E', 11, 1.5, 3.4, 2.5, 1.7, 1], ['E', 17, 1.5, 3, 2.5, 1.7, 1], ['N', 2.2, 1.5, 3, 2.5, 1.7, 1]],
};

const PALE = 0xe4e1d9, FIN = 0xb9b7b0, LOUVER = 0x8d7f6e, FLOOR = 6, HIGH = 3.1, FROM = 12.1, TO = 39.1;
const club = {
  name: 'acharnon-kallari club', at: AT, seed: 11594, levels: 5, gf: FLOOR, fh: HIGH, back: 0, first: 1, paint: PALE, slab: [0.6, 0x9fa6b2],
  // two houses of the street, which the map has as one
  ring: [[19.2, -29, 1], [22.42, -56.38, 1], [23.8, -68.1, 0], [38.6, -66.6, 2], [47.3, -66.1, 2], [60.9, -67.5, 2], [68.1, -39.3, 2], [30.3, -30.7, 0]],
  frames: { W: { wall: 1, from: [0, 0], to: [39.37, 0] } },
  storeys: { 0: [[27.57, 'blind']], 1: [[5.7, 'flats'], [11.3, 'flats'], [11.8, 'blind', { tint: 0xd8cdb4 }]] },
  plain: [['W', 0, 11.8, -0.8, 6, 0, 0x9a8570], ['W', 11.8, 39.37, -0.8, 6, 0, 0xddd8cc]],
  panes: [
    ...range(4).map((k) => ['W', FROM, TO, FLOOR + HIGH * k + 1.05, FLOOR + HIGH * k + 2.95, 0.05, BAND, 0, 22, k + 1]),
    ['W', 12.4, 15.6, 0.05, 2.7, 0.04, BIG, MARKET, 1], ['W', 16, 20, 0.05, 2.7, 0.04, BIG, MARKET, 1], ['W', 21.6, 25.2, 0.05, 2.9, 0.04, BIG, OFFICE, 1], ['W', 0.6, 5.4, 0.05, 2.8, 0.04, BIG, CAFE, 2], ['W', 6.2, 11.2, 0.05, 2.8, 0.04, BIG, CAFE, 2],
  ],
  boxes: [
    ...range(23).map((k) => ['W', FROM - 0.05 + (k * (TO - FROM)) / 22, FROM + 0.05 + (k * (TO - FROM)) / 22, 5.95, 18.95, 0.05, 0.4, FIN]),
    ['W', 11.85, 39.3, 5.5, 5.95, 0, 0.75, 0xd8d2c0], ['W', 11.85, 39.3, 18.25, 18.4, 0, 0.6, 0xd8d2c0], ['W', 12.1, 39.1, 18.42, 19.1, 0, 0.2, 0x31539a],
    // louvres instead of glass in some of the fields
    ...[[1, 0], [5, 0], [6, 1], [10, 1], [11, 0], [16, 1], [17, 0], [21, 0], [21, 1], [1, 2], [6, 2], [15, 2], [20, 3], [10, 3], [2, 3], [16, 3]].map(([n, k]) => ['W', FROM + 0.08 + (n * (TO - FROM)) / 22, FROM - 0.08 + ((n + 1) * (TO - FROM)) / 22, FLOOR + HIGH * k + 0.3, FLOOR + HIGH * k + (k % 2 ? 2.9 : 1.3), 0, 0.14, LOUVER]),
    ['W', 11.9, 20.6, 3, 4.6, 0, 1, 0xe6e3da], ['W', 11.85, 12.3, -0.7, 5.5, 0, 0.12, 0xd8cdb4], ['W', 20.4, 21.4, -0.7, 5.5, 0, 0.3, 0xe0dacb],
    ['W', 21.4, 34.6, 4.1, 5.2, 0, 0.25, 0xe9e7e1], ['W', 21.2, 34.6, 3.1, 4.05, 0, 0.85, 0xb9bcbd], ...[25.3, 28.8, 31.8, 34.4, 39].map((u) => ['W', u, u + 0.3, -0.7, 5.5, 0, 0.12, 0xd2ccbe]),
    ['W', 34.8, 39.3, 3.55, 4.1, 0, 0.8, 0xd8d2c0], ['W', 28.2, 35.2, 9.25, 10.55, 0.05, 0.55, 0x2e3034], ['W', 34.8, 39.2, 18.5, 19.95, 0.2, 0.45, 0x27407c],
    ['W', 0.2, 11.4, 2.95, 4, 0, 0.5, 0x8d3a2c],
  ],
  cloths: [['W', 12, 20.4, 3, 2.2, 0.5, 0xe6dfcf], ['W', 0.3, 11.3, 2.95, 2.6, 0.6, 0xdac9b2], ['W', 0.4, 5.6, 11.8, 1.7, 1.4, 0xd9a92e], ['W', 5.9, 11.2, 8.7, 1.6, 0.6, 0xd9a92e], ['W', 0.4, 11.2, 17.9, 1.6, 0.8, 0xa87a5c]],
  boards: [
    ['W', 28.25, 35.15, 9.3, 10.5, 0.57, 'health', 0.6], ['W', 21.25, 34.55, 3.13, 4.02, 0.87, 'bank', 0.4], ['W', 12.4, 19.4, 3.1, 4.5, 1.02, 'market', 0.4], ['W', 34.85, 39.15, 18.55, 19.9, 0.47, 'free'],
    ['W', 25.65, 28.75, 0, 3.05, 0.05, 'roller'], ['W', 29.15, 31.75, 0, 3.05, 0.05, 'roller'], ['W', 32.15, 34.35, 0, 3.05, 0.05, 'roller'], ['W', 34.75, 38.95, 0, 3.5, 0.05, 'roller'], ['W', 34.8, 38.9, 4.3, 5.4, 0.05, 'roller'],
  ],
  pictures: {
    health: plate(640, 112, '#2e3034', [['HEALTH  CLUB', 0.54, 'plain', 80, '#f3f2ee']]),
    bank: [700, 48, (g, w, h) => { ground(g, w, h, '#b9bcbd'); g.fillStyle = '#d8b23c', g.fillRect(w * 0.03, h * 0.48, w * 0.2, 4), g.fillRect(w * 0.76, h * 0.48, w * 0.2, 4); says(g, 'ΕΘΝΙΚΗ ΤΡΑΠΕΖΑ', w * 0.35, h * 0.54, w * 0.22, 'plain', 25, '#1f7f78'), says(g, 'NATIONAL BANK', w * 0.64, h * 0.54, w * 0.2, 'plain', 25, '#1f7f78'); g.fillStyle = '#17827a', g.fillRect(w * 0.468, 0, w * 0.06, h); g.strokeStyle = '#eef4f2', g.lineWidth = 3, g.beginPath(), g.ellipse(w * 0.498, h / 2, 15, 9, 0, 0, 7), g.moveTo(w * 0.48, h / 2), g.lineTo(w * 0.516, h / 2), g.stroke(); }],
    market: [540, 108, (g, w, h) => { ground(g, w, h, '#e9e5dc'); g.fillStyle = '#c9352c', g.beginPath(), g.arc(w * 0.2, h * 0.42, 34, 0, 7), g.fill(), (g.fillStyle = '#26345e'), g.beginPath(), g.arc(w * 0.2, h * 0.42, 27, 0, 7), g.fill(); says(g, 'N', w * 0.2, h * 0.44, 40, 'plain', 38, '#fff'), says(g, 'MARKET', w * 0.56, h * 0.36, w * 0.5, 'plain', 56, '#cf382e'); g.fillStyle = '#c9352c', g.fillRect(0, h * 0.86, w, 5), (g.fillStyle = '#26345e'), g.fillRect(w * 0.42, h * 0.68, w * 0.4, h * 0.15); }],
    free: plate(400, 124, '#27407c', [['ΔΙΑΤΙΘΕΤΑΙ', 0.5, 'plain', 58, '#f3f3f0']]), roller: shutter('#827a6d', '#625b50'),
  },
  glows: [['W', 16, 2, 3.6, 2.4, 2, 1.4], ['W', 5.8, 2, 3.6, 2.5, 1.8, 1.1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '15_10': { 4964: apollonion, 20652: goodys }, '16_10': { 24955: pegasos, 11594: club } };
