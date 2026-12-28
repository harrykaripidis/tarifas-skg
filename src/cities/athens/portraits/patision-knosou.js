// Πατησίων with Κνωσού. Measured on Mapillary 588798012800053, 148468034528053, 1009150256426859 and 586457649635655 (July 2022), 5193820927348730, 5385980974766631, 1592005724512763, 1349421428837127,
// 1527707097610455, 645918456696166 and 463494818805024 (February 2022), 662563808375554 (April 2022).
// The map has the yellow house and the empty one beside it as one house of six storeys: here the empty one goes with the pastry shop, which is as low as it is.
import { BIG, CAFE, DOOR, OFFICE, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [10, -3356];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const box = (g, x, y, w, h, c) => ((g.fillStyle = c), g.fillRect(x, y, w, h));
const strokes = (g, x, y, w, h, c, n) => { const r = dice(n + 7); for (let k = 0, a = x; a < x + w; k++) { const b = h * (0.4 + r()); box(g, a, y, Math.min(b, x + w - a), h, c), (a += b + h * 0.35); } };
const scrawl = (g, x, y, w, h, c, n, thick = 3) => {
  const r = dice(n); (g.strokeStyle = c), (g.lineWidth = thick), (g.lineCap = 'round'), g.beginPath(), g.moveTo(x, y + h / 2);
  for (let k = 1; k <= 9; k++) g.quadraticCurveTo(x + (w * (k - r())) / 9, y + h * r() * 1.2 - h * 0.1, x + (w * k) / 9, y + h * r()); g.stroke();
};
const glass = (g, x, y, w, h) => { const f = g.createLinearGradient(x, y, x + w * 0.5, y + h); f.addColorStop(0, '#47525a'), f.addColorStop(1, '#15191c'), (g.fillStyle = f), g.fillRect(x, y, w, h), box(g, x + w * 0.2, y, w * 0.13, h, 'rgba(200,215,220,.12)'); };
/** Bills pasted over one another on a shut front. */
const bills = (g, x, y, w, h, n) => {
  const r = dice(n);
  for (let k = 0; k < (w * h) / 1100; k++) { const a = Math.min(w, 30 + 26 * r()), b = Math.min(h, 38 + 30 * r()), p = x + (w - a) * r(), q = y + (h - b) * r(); box(g, p, q, a, b, ['#cfcbc2', '#b9b6ae', '#b8485a', '#8f9a96', '#d8d4ca', '#6d6796'][Math.floor(r() * 6)]); for (let i = 1; i < 5; i++) box(g, p + 3, q + (b * i) / 5, (a - 6) * (0.5 + 0.5 * r()), 2, 'rgba(40,36,40,.6)'); }
};

function shutter(g, w, h) { ground(g, w, h, '#a0805a'); for (let y = 0; y < h; y += 8) box(g, 0, y, w, 3, '#775b3c'), box(g, 0, y + 3, w, 1, '#b8986e'); box(g, 0, h - 8, w, 8, '#6b4c2b'); }
function prices(g, w, h) {
  ground(g, w, h, '#e6d9b4'), (g.strokeStyle = '#a88b4c'), (g.lineWidth = 2), g.strokeRect(4, 4, w - 8, h - 8);
  box(g, w * 0.12, h * 0.16, w * 0.76, h * 0.42, '#d02a5c'), says(g, 'ΟΛΑ', w / 2, h * 0.22, w * 0.6, 'plain', h * 0.07, '#fff'), says(g, '0,99', w / 2, h * 0.37, w * 0.7, 'plain', h * 0.14, '#fff', 800), says(g, 'ΕΚΠΤΩΣΕΙΣ', w / 2, h * 0.53, w * 0.66, 'plain', h * 0.045, '#fff');
  ['4.99€', '6.99€', '9.99€'].forEach((t, k) => says(g, t, w / 2, h * (0.68 + 0.1 * k), w * 0.6, 'plain', h * 0.055, '#8a6a34'));
}
function agency(g, w, h) { ground(g, w, h, '#c22a3c'), box(g, 0, 0, w, h * 0.4, '#2f9aa3'), strokes(g, w * 0.1, h * 0.12, w * 0.8, h * 0.16, '#e9f2f2', 3), strokes(g, w * 0.14, h * 0.5, w * 0.7, h * 0.09, '#f4dfe2', 5), says(g, 'OLYMPIA PROPERTIES', w / 2, h * 0.8, w * 0.9, 'plain', h * 0.17, '#fff'); }
function painted(g, w, h) { ground(g, w, h, '#b9bab4'); box(g, 0, h * 0.15, w, h * 0.7, '#4fa3b4'), scrawl(g, w * 0.08, h * 0.2, w * 0.84, h * 0.6, '#23402f', 11, 20), scrawl(g, w * 0.08, h * 0.2, w * 0.84, h * 0.6, '#d9d63c', 11, 12); }

const YELLOW = 0xc6b492, SLAB = 0xb5a585, IRON = 0x2f2c29;
const yellow = {
  name: 'patision-knosou yellow', at: AT, seed: 4353, levels: 4, gf: 5, fh: 3.35, back: 1, first: 1, sun: false, paint: YELLOW, slab: [0.24, SLAB], worn: 0.35,
  flats: { rail: 'bars', iron: IRON, cloth: false },
  ring: [[9.5, -0.7, 1], [12.5, -16, 1], [25.7, -13.6, 2], [22.8, 1.8, 0]],
  frames: { F: { wall: 0 }, K: { wall: 1 }, R: { wall: 2 } },
  storeys: { 0: [[4.3, 'flats', { tint: YELLOW }], [10.9, 'blind', { tint: YELLOW }], [15.59, 'flats', { tint: YELLOW }]], 1: [[8.6, 'blind', { tint: YELLOW }], [13.41, 'flats', { tint: YELLOW }]], 2: [[15.67, 'blind', { worn: 0.8 }]] },
  plain: [['F', 0, null, -0.8, 5, 0, 0xd5d3cc], ['K', 0, null, -0.8, 5, 0, 0xb9bab4, 0.4], ['R', 0, null, -0.8, 5, 0, 0xc9bfae, 0.8]],
  panes: [
    ...[[1, 5.9, 7.7], [2, 9.25, 11.05]].flatMap(([s, a, z]) => [['F', 5.5, 7, a, z, 0.04, BIG, OFFICE, 1, s], ['F', 8.6, 10.1, a, z, 0.04, BIG, OFFICE, 1, s], ['K', 2, 3.3, a, z, 0.04, BIG, OFFICE, 1, s], ['K', 5.6, 6.9, a, z, 0.04, BIG, OFFICE, 1, s]]),
    ['K', 6.7, 7.8, 0, 2.5, 0.05, DOOR], ['K', 10, 12.6, 0.6, 3, 0.05, BIG, SMALL],
  ],
  boxes: [
    ['F', -0.6, 15.9, 3.85, 4.1, 0, 1.4, 0xe2e1dc], ['K', 9.6, 13.4, 3.86, 4.09, 0, 0.9, 0xe2e1dc],
    ...[2.4, 5.5, 8.9, 11.9].map((u) => ['F', u, u + 2, 4.25, 4.75, 0, 0.03, 0x3a2f28]),
    ['F', 14.05, 14.95, -0.3, 2.45, 0, 0.05, 0x5f6166], ['F', 15.3, 15.58, -0.8, 11.7, 0, 0.08, 0xb98a4a],
  ],
  boards: [
    ...[2.3, 5.4, 8.75, 11.75].map((u) => ['F', u, u + 2.1, 0, 3.3, 0.05, 'patision-shutter']), ...[2.3, 8.75].map((u) => ['F', u - 0.05, u + 2.15, 3.3, 3.78, 0.12, 'patision-boutique', 0.05]),
    ...[0.9, 4.5, 7.8, 10.95].map((u) => ['F', u, u + 0.8, 0.5, 2.95, 0.06, 'patision-prices']),
    ['F', 0.1, 4.1, 5.2, 6.9, 1.6, 'patision-agency'], ['K', 3.6, 6.2, 0.2, 2, 0.05, 'patision-painted'],
  ],
  pictures: { 'patision-shutter': [170, 266, shutter], 'patision-boutique': plate(230, 50, '#8d6535', [['Boutique Vintage', 0.54, 'slab', 27, '#f0e6cf']]), 'patision-prices': [92, 280, prices], 'patision-agency': [300, 128, agency], 'patision-painted': [200, 138, painted] },
  rails: [['K', -6, -0.1, -0.1, 1.9, 0, 'bars', IRON]],
  street: [['mulberry', 'F', 3.7, 1.7, 0.85], ['mulberry', 'R', 11, 2.6, 0.7], ['mulberry', 'R', 7, 3.4, 0.8], ['thicket', 'R', 9, 1.8, 0.8], ...[0.8, 6.2, 8.8, 11.4, 14].map((u) => ['bollard', 'F', u, 2.1])],
};

const DUSK = 0x80766e;
function shut(g, w, h) { // the whole ground floor of the empty house
  const m = w / 8.86, Y = (y) => h - y * m; ground(g, w, h, '#75665d');
  const r = dice(5); for (let k = 0; k < 60; k++) box(g, w * r(), h * r(), 10 + 40 * r(), 5 + 22 * r(), ['rgba(40,28,26,.25)', 'rgba(170,150,135,.18)', 'rgba(120,50,45,.25)'][k % 3]);
  box(g, 0.5 * m, Y(4.6), 5.2 * m, 1.1 * m, '#2a2322'); for (let k = 0; k <= 9; k++) box(g, (0.5 + 0.58 * k) * m, Y(4.6), 3, 1.1 * m, '#7e5a52'); box(g, 0.5 * m, Y(4.05), 5.2 * m, 3, '#7e5a52');
  bills(g, 0.3 * m, Y(2.7), 5.8 * m, 2.2 * m, 9), box(g, 2.7 * m, Y(1), 2.4 * m, 0.9 * m, '#3b3230'); for (let k = 0; k < 6; k++) (g.strokeStyle = '#b9b2ab'), (g.lineWidth = 3), g.beginPath(), g.ellipse((2.95 + 0.38 * k) * m, Y(0.55), 0.13 * m, 0.34 * m, 0.1, 0, 7), g.stroke();
  box(g, 6.6 * m, Y(2.5), 1.3 * m, 2.5 * m, '#1f1b1b'); for (let k = 0; k < 5; k++) box(g, (6.7 + 0.25 * k) * m, Y(2.4), 2, 2.4 * m, '#6b625e'); bills(g, 8 * m, Y(2.5), 0.8 * m, 1.8 * m, 3);
  box(g, 6 * m, Y(3.35), 2.5 * m, 0.8 * m, '#e2e0da'), says(g, 'ΠΩΛΕΙΤΑΙ', 7.25 * m, Y(3.12), 2.3 * m, 'plain', 0.4 * m, '#26242a', 800), says(g, 'ΤΟ ΑΚΙΝΗΤΟ', 7.25 * m, Y(2.74), 1.7 * m, 'plain', 0.2 * m, '#26242a');
}
function pastry(g, w, h) { // one awning whose front has a fold, the words on both halves
  ground(g, w, h, '#b9727a'), box(g, 0, 0, w * 0.44, h, '#a4616a'), box(g, w * 0.44, 0, 3, h, '#d79aa0'), box(g, 0, h - 5, w, 5, '#8a4a54');
  for (const [x, a] of [[0.22, 0.42], [0.72, 0.54]]) says(g, 'ΓΑΛΑΚΤΟΜΠΟΥΡΕΚΟ', w * x, h * 0.14, w * a, 'slab', h * 0.17, '#5c1a33'), says(g, 'το πιο νόστιμο', w * x, h * 0.42, w * a * 0.8, 'slab', h * 0.15, '#5c1a33'), says(g, 'της Αθήνας', w * (x + 0.06), h * 0.64, w * a * 0.6, 'slab', h * 0.15, '#5c1a33'), says(g, 'ΖΑΧΑΡΟΠΛΑΣΤΙΚΟΝ', w * x, h * 0.87, w * a * 0.9, 'plain', h * 0.1, '#3f2a63');
}
function boarded(g, w, h) { ground(g, w, h, '#8d7c6e'), box(g, w * 0.03, 0, w * 0.76, h, '#2c2826'), box(g, w * 0.06, h * 0.16, w * 0.7, h * 0.68, '#b7b2a8'), bills(g, w * 0.06, h * 0.12, w * 0.7, h * 0.7, 21), box(g, w * 0.84, 0, w * 0.13, h, '#7a4a28'), scrawl(g, w * 0.2, h * 0.84, w * 0.4, h * 0.12, '#a9a49b', 8, 3); }
function phones(g, w, h) { ground(g, w, h, '#dedcd6'), box(g, 0, h * 0.94, w, h * 0.06, '#c2343a'); for (let k = 0; k < 5; k++) box(g, w * 0.3, h * (0.08 + 0.17 * k), w * 0.4, h * 0.08, k % 2 ? '#3f4046' : '#4c9a72'), strokes(g, w * 0.15, h * (0.18 + 0.17 * k), w * 0.7, 3, '#5a565a', k); }
const low = {
  name: 'patision-knosou pastry', at: AT, seed: 4352, levels: 2, gf: 4.9, fh: 4.1, back: 0, first: 9, sun: false, paint: DUSK, slab: [0.2, 0x8d7d72], worn: 0.8,
  flats: { rail: 'none', cloth: false },
  ring: [[6.6, 14.3, 1], [7.8, 8, 1], [9.5, -0.7, 0], [22.8, 1.8, 2], [21.2, 10.5, 2], [19.5, 16.3, 0]],
  frames: { G: { wall: 0 }, E: { wall: 1 } },
  storeys: { 0: [[6.41, 'blind', { tint: 0x9a8f86 }]], 1: [[8.86, 'blind']] },
  plain: [['G', 0, null, -0.8, 4.9, 0, 0x8d7c6e, 0.7], ['E', 0, null, -0.8, 4.9, 0, 0x75665d, 0.8]],
  panes: [['G', 1.7, 5.1, 4.95, 8.8, 0.04, WINDOW, 0, 1, 1], ['E', 0.6, 3.6, 5.2, 8.8, 0.04, WINDOW, 0, 1, 1], ['E', 4.6, 7.6, 5.2, 8.8, 0.04, WINDOW, 0, 1, 1]],
  boxes: [
    ['E', 0.4, 8.86, 4.95, 5.2, 0, 0.9, 0x6f5d54], ['G', 0.2, 5.8, 4.7, 4.9, 0, 0.75, 0x8d8078], ['G', 0, 6.41, 8.85, 9.1, 0, 0.3, 0x8d8078], ['E', 0, 8.86, 8.86, 9.09, 0, 0.3, 0x7f6f66],
    ['G', 5.9, 6.41, -0.8, 4.9, 0, 0.12, 0xb9b5ad], ['G', 0.3, 5.7, 2.75, 4.65, 0, 0.6, 0xa4616a],
  ],
  rails: [['E', 0.5, 8.8, 5.2, 0.85, 0.86, 'bars', 0x4a403b]],
  cloths: [['G', 2.4, 4.5, 7.6, 1.2, 0.9, 0xbdb9b0]],
  boards: [['E', 0.02, 8.84, 0, 4.88, 0.05, 'patision-shut'], ['G', 0.3, 5.7, 2.75, 4.65, 0.62, 'patision-pastry'], ['G', 0.3, 5.8, 0, 2.75, 0.05, 'patision-boarded'], ['G', 5.93, 6.38, 0.4, 3.4, 0.14, 'patision-phones']],
  pictures: { 'patision-shut': [500, 276, shut], 'patision-pastry': [560, 197, pastry], 'patision-boarded': [340, 170, boarded], 'patision-phones': [48, 320, phones] },
  street: [['mulberry', 'E', 6, 1.7, 1.35], ['mulberry', 'G', 0.7, 1.7, 0.9], ['mulberry', 'G', 11.4, 1.7, 1.1], ...[1.5, 4].map((u) => ['bollard', 'E', u, 2.1]), ...[2.3, 4.6].map((u) => ['bollard', 'G', u, 2.1])],
};

const BROWN = 0x8b7a6b, PALE = 0xb3a48e;
function empty(g, w, h) { ground(g, w, h, '#b5a893'), box(g, 0, 0, w, h * 0.19, '#141416'), scrawl(g, w * 0.22, h * 0.055, w * 0.05, h * 0.02, '#141416', 2), says(g, 'M.D', w * 0.55, h * 0.1, w * 0.5, 'brush', h * 0.16, '#e8e8e6'), glass(g, w * 0.08, h * 0.24, w * 0.84, h * 0.72), box(g, w * 0.36, h * 0.42, w * 0.1, h * 0.09, '#e6e3da'), box(g, w * 0.48, h * 0.44, w * 0.13, h * 0.07, '#e6e3da'); }
const tags = (n) => (g, w, h) => { ground(g, w, h, '#b7a991'), scrawl(g, w * 0.15, h * 0.1, w * 0.6, h * 0.1, '#2b2a2c', n, 3), scrawl(g, w * 0.12, h * 0.35, w * 0.7, h * 0.16, '#2b2a2c', n + 4, 5), scrawl(g, w * 0.05, h * 0.68, w * 0.9, h * 0.22, '#c0242c', n + 9, 8); };
function cleaner(g, w, h) {
  ground(g, w, h, '#c9c5bb'); for (const [x, a] of [[0.05, 0.27], [0.36, 0.13], [0.5, 0.13], [0.67, 0.27]]) glass(g, w * x, h * 0.05, w * a, h * 0.9);
  for (const x of [0.17, 0.79]) (g.fillStyle = '#eef0ec'), g.beginPath(), g.arc(w * x, h * 0.28, h * 0.11, 0, 7), g.fill(), strokes(g, w * x - h * 0.06, h * 0.26, h * 0.12, 4, '#c43a44', 4);
  for (let k = 0; k < 9; k++) box(g, w * (0.07 + 0.026 * k), h * 0.6, w * 0.02, h * 0.24, ['#c9d2d6', '#8c5a5a', '#4d6a88'][k % 3]);
}
const cleaners = {
  name: 'patision-knosou cleaners', at: AT, seed: 1039, levels: 5, gf: 3.95, fh: 3.15, back: 1, first: 1, sun: false, paint: BROWN, slab: [0.24, 0x7c6d60], worn: 0.45,
  flats: { rail: 'ornate', iron: 0xa9a59c, cloth: 0xb8b2a4 },
  ring: [[-33, 9.6, 0], [-30.8, -0.6, 1], [-29.9, -0.4, 2], [-29.6, -1.3, 1], [-10.3, 2.9, 1], [-13.1, 19.6, 0], [-31.3, 16.3, 2], [-32.6, 15.8, 2], [-31.2, 10.1, 2]],
  frames: { P: { wall: 4 }, K: { wall: 3 }, S: { wall: 1 } },
  storeys: { 4: [[4.6, 'flats'], [9.8, 'blind'], [16.93, 'flats']], 3: [[6.6, 'flats'], [12.4, 'blind'], [19.75, 'flats']] },
  plain: [['P', 0, null, -0.8, 3.95, 0, PALE, 0.4], ['K', 0, null, -0.8, 3.95, 0, PALE, 0.6], ['S', 0, null, -0.8, 3.95, 0, PALE, 0.6]],
  panes: [
    ...[0, 1, 2].flatMap((k) => [['P', 4.65, 7.2, 3.97 + 3.15 * k, 7.08 + 3.15 * k, 0.04, WINDOW, 0, 1, k + 1], ['P', 7.2, 9.75, 3.97 + 3.15 * k, 7.08 + 3.15 * k, 0.04, WINDOW, 0, 1, k + 1], ['K', 8, 11, 3.97 + 3.15 * k, 7.08 + 3.15 * k, 0.04, WINDOW, 0, 1, k + 1]]),
    ['P', 5.9, 8.1, 0, 2.75, 0.05, DOOR], ['K', 0.9, 2.9, 0.1, 2.9, 0.05, BIG, CAFE], ['K', 9, 10.6, 0, 2.5, 0.05, DOOR],
  ],
  boxes: [
    ['P', 5.2, 8.9, 2.95, 3.12, 0, 0.7, 0xb0a48f], ['P', 4.1, 4.9, 2.85, 3.35, 0, 0.35, 0xc9c8c2], ['P', 9.95, 10.2, -0.8, 3.1, 0, 0.12, 0xd2cec4], ['P', 16.3, 16.9, -0.8, 3.7, 0, 0.12, 0xc2b9a6],
    ['K', 12.4, 19.6, 3.3, 3.6, 0, 0.1, 0x6f6459],
  ],
  cloths: [['P', 5, 7, 6.45, 0.9, 0.7, 0xb8b3a8], ['P', 7.4, 9.4, 6.45, 0.9, 0.7, 0xb8b3a8]],
  boards: [['P', 0.05, 3.75, 0, 3.4, 0.05, 'patision-empty', 0.03], ['P', 3.85, 5.5, 0, 2.7, 0.04, 'patision-tags-a'], ['P', 8.4, 9.9, 0, 2.6, 0.04, 'patision-tags-b'], ['P', 10.2, 16.3, 0, 2.85, 0.05, 'patision-cleaner', 0.12], ['P', 10, 16.6, 2.9, 3.65, 0.5, 'patision-cleaning', 0.1]],
  pictures: { 'patision-empty': [300, 276, empty], 'patision-tags-a': [130, 212, tags(6)], 'patision-tags-b': [130, 212, tags(15)], 'patision-cleaner': [360, 168, cleaner],
    'patision-cleaning': [600, 68, (g, w, h) => { ground(g, w, h, '#cfd3cf'), box(g, 0, 0, w, 11, '#7fa3a0'), says(g, 'ΠΛΥΝΤΗΡΙΑ', w * 0.13, h * 0.6, w * 0.22, 'slab', 25, '#8c3140'), says(g, 'ΚΑΘΑΡΙΣΤΗΡΙΑ', w * 0.55, h * 0.58, w * 0.56, 'slab', 46, '#2a3263'), strokes(g, w * 0.87, h * 0.5, w * 0.11, 13, '#8c3140', 2); }] },
  street: [['clear', 'P', 9.7, 1.9, 1.5, 'tree'], ['mulberry', 'P', -0.7, 1.7, 1.2], ['mulberry', 'P', 9.6, 1.7, 0.5], ...[1.5, 3.8, 11.6, 13.8].map((u) => ['bollard', 'P', u, 2.1])],
};

const LIGHT = 0xc9c3b5, STEEL = 0x4f5a72;
function heart(g, w, h) {
  ground(g, w, h, '#c9b183'); const top = h * 0.42, lobe = (x, c) => { (g.fillStyle = c), g.beginPath(), g.moveTo(x, h * 0.86), g.bezierCurveTo(x - h * 0.75, top, x - h * 0.3, h * 0.02, x, h * 0.3), g.bezierCurveTo(x + h * 0.3, h * 0.02, x + h * 0.75, top, x, h * 0.86), g.fill(); };
  lobe(w * 0.19, '#3d7a3a'), g.save(), g.translate(w * 0.19, h * 0.5), g.scale(0.72, 0.72), g.translate(-w * 0.19, -h * 0.5), lobe(w * 0.19, '#c22b2e'), g.restore();
  says(g, 'EAT', w * 0.46, h * 0.46, w * 0.22, 'slab', h * 0.36, '#4a7a38'), says(g, '&', w * 0.6, h * 0.46, w * 0.08, 'slab', h * 0.24, '#7a5a34'), says(g, 'LOVE', w * 0.8, h * 0.46, w * 0.3, 'slab', h * 0.36, '#b52c2e'), strokes(g, w * 0.42, h * 0.74, w * 0.5, 5, '#7a5a34', 6);
}
function beauty(g, w, h) { ground(g, w, h, '#c01f33'), box(g, w * 0.2, h * 0.24, w * 0.36, h * 0.5, '#d98a93'), strokes(g, w * 0.23, h * 0.4, w * 0.3, h * 0.16, '#f3dfe1', 9), box(g, w * 0.77, 0, w * 0.23, h, '#d9b7a6'), (g.fillStyle = '#4d2a22'), g.beginPath(), g.ellipse(w * 0.885, h * 0.55, w * 0.075, h * 0.46, 0, 0, 7), g.fill(), (g.fillStyle = '#d9a68c'), g.beginPath(), g.ellipse(w * 0.89, h * 0.56, w * 0.04, h * 0.28, 0, 0, 7), g.fill(); }
const arcade = {
  name: 'patision-knosou arcade', at: AT, seed: 25191, levels: 6, gf: 5.1, fh: 3.2, back: 0, first: 1, sun: true, paint: LIGHT, slab: [0.24, 0xb0a99b], worn: 0.3,
  flats: { rail: 'bars', iron: 0xd6d4cd, cloth: 0x4f8a72 },
  ring: [[-28.5, -24.5, 2], [-25.3, -23.6, 2], [-24, -30.3, 2], [-22.9, -30.1, 2], [-22.9, -31.1, 0], [-5.6, -27.2, 1], [-9.4, -8.7, 1], [-13.7, -9.5, 1], [-14.3, -6.2, 1], [-31.5, -10.1, 0]],
  frames: { F: { wall: 5 }, S: { wall: 6 }, W: { wall: 7 }, K: { wall: 8 }, A: { wall: 5, from: [0, -4.37], to: [18.88, -4.37] }, end: { wall: 5, from: [18.88, -4.37], to: [18.88, 0] } },
  storeys: { 5: [[0.6, 'blind'], [18.88, 'flats']], 6: [[4.37, 'blind']], 7: [[3.35, 'blind']], 8: [[5.6, 'flats'], [7, 'blind'], [17.64, 'flats']] },
  plain: [['W', 0, null, -0.8, 5.1, 0, 0xbdb8ac], ['K', 0, null, -0.8, 5.1, 0, 0xaaa69b, 0.5], ['A', 0, null, -0.8, 5.1, 0, 0x8b857a], ['end', 0, null, -0.8, 5.1, 0, 0x6d655a]],
  panes: [
    ...[0, 1, 2, 3, 4].map((k) => ['W', 0.3, 3.1, 5.12 + 3.2 * k, 8.28 + 3.2 * k, 0.04, WINDOW, 0, 1, k + 1]),
    ['W', 0.3, 3.1, 0.3, 2.9, 0.05, BIG, SMALL], ['A', 2.2, 11.4, 0.3, 3.7, 0.05, BIG, CAFE, 4], ['A', 13.8, 17.4, 0.1, 3.3, 0.05, BIG, SMALL, 2],
    ['K', 5.4, 8, 0, 3.4, 0.05, DOOR], ['K', 1, 2.6, 2.3, 4.1, 0.05, WINDOW, 0, 1, 0], ['K', 13.4, 15.2, 1.6, 3.6, 0.05, WINDOW, 0, 1, 0],
  ],
  boxes: [
    ['F', 0, 0.55, -0.8, 5.1, -0.6, 0, STEEL], ...[4.7, 11.8].map((u) => ['F', u, u + 0.45, -0.8, 5.1, -0.45, 0, 0xcfccc4]), ['F', 18.1, 18.86, -0.8, 5.1, -0.6, 0, 0x6b5b4c],
    ['F', 0, 18.88, 4.7, 5.1, -0.3, 0, 0x6e6152], ['S', 0, 4.37, 4.7, 5.1, -0.3, 0, STEEL], ['A', 12.6, 13.5, -0.3, 4.6, 0, 0.12, 0xb3202c],
    ...[1, 2, 3, 4].map((k) => ['S', 0, 4.37, 5.1 + 3.2 * k, 5.2 + 3.2 * k, 0, 0.04, 0x9f998c]),
    ['K', 0.1, 5, 0, 1.4, 0, 0.04, 0xc4c1b8], ['K', 8.4, 17.6, 0, 1.4, 0, 0.04, 0xc4c1b8], ['K', 11.2, 12.1, 3.7, 4.3, 0, 0.35, 0xc9c8c2],
  ],
  floors: [['F', [[0, 0], [18.88, 0], [18.88, -4.4], [0, -4.4]], 5.08, false, 0x5f584e]],
  rails: [['F', 0.9, 4.6, -0.1, 1.1, -0.2, 'bars', IRON], ['F', 5.3, 11.7, -0.1, 1.1, -0.2, 'bars', IRON]],
  boards: [['F', 5.9, 9.6, 2.95, 4.4, -0.3, 'patision-heart', 0.12], ['F', 12.35, 17.9, 3.4, 4.65, 0.06, 'patision-beauty', 0.15], ['W', 0.2, 3.2, 3.05, 3.85, 0.1, 'patision-games', 0.15], ['K', 0.4, 4.9, 0.1, 1.35, 0.06, 'patision-tiles'], ['F', 0.02, 0.53, 2.8, 3.1, 0.03, 'patision-name']],
  pictures: { 'patision-heart': [340, 133, heart], 'patision-beauty': [440, 99, beauty], 'patision-games': plate(300, 80, '#2b2c31', [['POWER GAMES', 0.38, 'plain', 34, '#e2622e'], ['service - video games', 0.76, 'plain', 19, '#d9d9d6']]), 'patision-name': plate(64, 38, '#1f3f86', [['ΟΔΟΣ', 0.28, 'plain', 11, '#fff'], ['ΠΑΤΗΣΙΩΝ', 0.65, 'plain', 13, '#fff']]),
    'patision-tiles': [270, 75, (g, w, h) => { ground(g, w, h, '#c4c1b8'); for (let y = 6; y < h; y += 9) box(g, 0, y, w, 2, '#8a877e'); scrawl(g, 10, 12, 80, 45, '#242326', 4, 4), scrawl(g, 120, 20, 110, 35, '#242326', 12, 3); }] },
  glows: [['A', 6.8, 1.5, 3, 4, 2.6, 1.4], ['W', 1.7, 1, 2.6, 1.6, 1.8, 1]],
  street: [['mulberry', 'F', 3.1, 2.9, 0.9], ['mulberry', 'F', 9.6, 2.9, 1], ['mulberry', 'F', 14.9, 2.9, 0.75], ['mulberry', 'K', 3.9, 1.5, 0.6], ...[1.2, 5, 7.2, 11.6, 13].map((u) => ['bollard', 'F', u, 3.3])],
};

const ROSE = 0xb39c8b, CREAM = 0xcfc7b6;
const photo = (head, second) => (g, w, h) => {
  ground(g, w, h, '#cfc6b3'), glass(g, w * 0.06, h * 0.04, w * 0.88, h * 0.94); const r = dice(head.length);
  for (let k = 0; k < 14; k++) box(g, w * (0.1 + 0.7 * r()), h * (0.5 + 0.36 * r()), 14 + 14 * r(), 16 + 14 * r(), ['#d9d3c8', '#a8887a', '#5b5f77', '#c9b48a'][k % 4]);
  if (second) box(g, w * 0.1, h * 0.36, w * 0.3, h * 0.13, '#c3262e'), box(g, w * 0.1, h * 0.51, w * 0.3, h * 0.12, '#4a4a86'), says(g, second, w * 0.68, h * 0.45, w * 0.4, 'plain', h * 0.06, '#d8b42c'); else box(g, w * 0.38, h * 0.36, w * 0.3, h * 0.06, '#c3262e');
  says(g, head, w / 2, h * 0.19, w * 0.92, 'plain', h * 0.1, '#e0262c', 800), strokes(g, w * 0.14, h * 0.26, w * 0.7, h * 0.055, '#c3262e', 5);
};
function gifts(g, w, h) {
  ground(g, w, h, '#8f2459'), box(g, w * 0.07, h * 0.05, w * 0.84, h * 0.27, '#e9e6e2'), says(g, 'Gift', w * 0.55, h * 0.16, w * 0.3, 'slab', h * 0.1, '#c5305c', 800), says(g, 'Shop', w * 0.55, h * 0.25, w * 0.3, 'slab', h * 0.1, '#c5305c', 800), says(g, 'GREEK', w * 0.44, h * 0.09, w * 0.2, 'plain', h * 0.03, '#c5305c');
  for (let k = 0; k < 5; k++) box(g, w * (0.12 + 0.07 * k), h * (k % 2 ? 0.08 : 0.2), w * 0.05, h * 0.06, k % 3 ? '#2b2a2d' : '#b5402f'); box(g, w * 0.75, h * 0.18, w * 0.13, h * 0.1, '#c8472f');
  glass(g, w * 0.14, h * 0.37, w * 0.72, h * 0.61); const r = dice(8); for (let k = 0; k < 44; k++) box(g, w * (0.15 + 0.64 * r()), h * (k < 14 ? 0.39 + 0.07 * r() : 0.6 + 0.32 * r()), 9 + 13 * r(), 10 + 13 * r(), ['#d8cfc4', '#7f2b38', '#33323a', '#b98b5a', '#57688a'][k % 5]);
  for (const x of [0.02, 0.89]) box(g, w * x, h * 0.37, w * 0.09, h * 0.61, '#dfe5e0'), [0, 1, 2, 3, 4].forEach((k) => box(g, w * (x + 0.02), h * (0.4 + 0.115 * k), w * 0.05, h * 0.07, ['#2f8f5b', '#3d74b0', '#c5305c'][k % 3]));
}
function posto(g, w, h) { ground(g, w, h, '#3a3b3e'), glass(g, w * 0.14, h * 0.04, w * 0.72, h * 0.94), box(g, w * 0.14, h * 0.27, w * 0.72, 5, '#8d8f90'), says(g, 'GRANDE POSTO', w * 0.5, h * 0.2, w * 0.5, 'slab', h * 0.06, '#e2e0da'), says(g, '2.99', w * 0.27, h * 0.46, w * 0.2, 'plain', h * 0.08, '#f0efea', 800), box(g, w * 0.6, h * 0.45, w * 0.18, h * 0.4, '#8f8f8d'); for (const x of [0.03, 0.9]) scrawl(g, w * x, h * 0.35, w * 0.07, h * 0.55, '#d8d6d0', 5, 3); }
const digital = {
  name: 'patision-knosou photo', at: AT, seed: 1040, levels: 5, gf: 4.7, fh: 2.95, back: 0, first: 2, sun: false, paint: ROSE, slab: [0.22, 0xcac3b5], worn: 0.3,
  flats: { rail: 'bars', iron: 0xc4c1b8, cloth: 0x3f7a62 },
  ring: [[-24.3, 37.4, 2], [-23.9, 36, 2], [-30.2, 34.6, 2], [-30.6, 36.3, 0], [-34.9, 35.4, 2], [-31.3, 16.3, 0], [-27, 17, 2], [-27.3, 18.6, 2], [-23.4, 19.1, 2], [-23.2, 17.7, 0], [-13.1, 19.6, 1], [-16.3, 38.5, 0]],
  frames: { P: { wall: 10 } },
  storeys: { 10: [[5.6, 'flats', { tint: CREAM }], [12.3, 'blind'], [18.6, 'flats', { tint: CREAM }], [19.17, 'blind']] },
  plain: [['P', 0, null, -0.8, 4.7, 0, 0xcfc6b3]],
  panes: [...[0, 1, 2, 3].flatMap((k) => [[5.9, 8.8], [9.1, 12]].map(([a, z]) => ['P', a, z, 4.72 + 2.95 * k, 7.63 + 2.95 * k, 0.04, WINDOW, 0, 1, k + 1])), ['P', 8.9, 10.4, 0, 2.5, 0.05, DOOR]],
  boxes: [
    ['P', 0.4, 18.2, 4.6, 5.65, 0, 0.45, 0xb9b0a4], ['P', 0, 19.17, 16.5, 16.75, 0, 0.5, 0xcac3b5], ['P', 8.2, 8.5, -0.8, 4.6, 0, 0.15, 0xbdb29c], ['P', 10.7, 10.95, -0.8, 4.6, 0, 0.15, 0xbdb29c], ['P', 9.7, 10.6, 3.2, 3.85, 0, 0.35, 0xc9c8c2],
    ['P', 5, 5.9, 5.75, 6.5, 0, 0.45, 0xc9c8c2], ['P', 12.5, 13.4, 5.75, 6.5, 0, 0.45, 0xc9c8c2],
  ],
  cloths: [['P', 4, 8, 4.5, 0.45, 0.7, 0xc9c5ba], ['P', 11, 15, 4.5, 0.45, 0.7, 0xc9c5ba]],
  hedges: [['P', 9, 17, 16.75, 0.9]],
  boards: [
    ['P', 0.4, 11.2, 4.6, 5.65, 0.47, 'patision-foto', 0.08], ['P', 11.2, 18.2, 4.6, 5.65, 0.47, 'patision-studio', 0.08], ['P', 0.2, 3.8, 0, 3.95, 0.05, 'patision-posto', 0.12],
    ['P', 4.2, 7.7, 0, 3.8, 0.05, 'patision-digital', 0.15], ['P', 11.2, 14.7, 0, 3.8, 0.05, 'patision-studio-front', 0.15], ['P', 15.1, 19.05, 0, 4.45, 0.05, 'patision-gifts', 0.15], ['P', 8.55, 9.6, 2.9, 4.3, 0.1, 'patision-fifty'],
  ],
  pictures: {
    'patision-foto': [640, 62, (g, w, h) => { ground(g, w, h, '#cdc3b9'); for (let k = 0; k < 3; k++) (g.strokeStyle = '#a02c40'), (g.lineWidth = 3), g.beginPath(), g.arc(w * 0.055, h / 2, 7 + 7 * k, k, k + 5), g.stroke(); says(g, 'FOTO-DIGITAL', w * 0.36, h * 0.54, w * 0.5, 'plain', 46, '#a02c40', 800), strokes(g, w * 0.65, h * 0.26, w * 0.34, 30, '#a02c40', 14); }],
    'patision-studio': [420, 63, (g, w, h) => { ground(g, w, h, '#cdc3b9'); [['ΨΗΦΙΑΚΗ', 'ΕΠΕΞΕΡΓΑΣΙΑ', 'ΦΩΤΟΓΡΑΦΙΑΣ'], ['ADVANTIX', 'E6', 'C41'], ['Studio', 'διαφημιστικής', 'φωτογραφίας']].forEach((t, k) => (box(g, w * (0.02 + 0.33 * k), 6, 2, h - 12, '#a02c40'), t.forEach((s, i) => says(g, s, w * (0.18 + 0.33 * k), h * (0.22 + 0.29 * i), w * 0.29, 'plain', 15, '#a02c40')))); }],
    'patision-posto': [240, 263, posto], 'patision-digital': [210, 228, photo('DIGITAL FOTO', 'ΦΩΤΟΓΡΑΦΙΣΕΙΣ')], 'patision-studio-front': [210, 228, photo('ΦΩΤΟΓΡΑΦΕΙΟ')], 'patision-gifts': [300, 338, gifts],
    'patision-fifty': plate(105, 140, '#a82f40', [['50', 0.36, 'slab', 48, '#ecd9d6'], ['ΧΡΟΝΙΑ', 0.62, 'plain', 17, '#ecd9d6'], ['ΣΤΗ ΦΩΤΟΓΡΑΦΙΑ', 0.84, 'plain', 12, '#ecd9d6']]),
  },
  glows: [['P', 5.9, 1.2, 3, 2.4, 2, 1.1], ['P', 13, 1.2, 3, 2.4, 2, 1.1], ['P', 17, 1.2, 3, 2.4, 2, 1.1]],
  street: [['mulberry', 'P', 2.3, 1.7, 0.6], ['mulberry', 'P', 11, 1.7, 1.1], ...[4.5, 7, 14, 16.5].map((u) => ['bollard', 'P', u, 2.1])],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_13': { 1039: cleaners, 25191: arcade, 1040: digital }, '18_13': { 4353: yellow, 4352: low } };
