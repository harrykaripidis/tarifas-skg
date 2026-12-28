// Μικράς Ασίας with Θηβών in Γουδή. Measured on Mapillary 5473923996056968, 207191401679797, 1994988917363185 and 436787071889644 (August 2022),
// and on 104250725532227, 504213911382323, 489826629304940 and 691529632202427 (December 2021) for the sides of the car park that leaves hid later.
// The house 6544 keeps the shape of the map: nobody sees it behind the garden wall and the pines. It is here because both are measured from its front.
// The wall along the hospital comes from yards.js, 2 m high all the way, and `clear` does not reach it: so the fence and the white wall are cases round it, and the railings are painted.
import { DOOR, OFFICE, WINDOW, ground, says } from './draw.js';

const AT = [2914, -969];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const times = (n, f) => Array.from({ length: n }, (_, k) => f(k));

const STONE = 0x8d7c70, CREAM = 0xd9d0bb, TILE = 0xa8493a, TILE2 = 0x98402f;
const stones = (g, w, h, seed) => {
  ground(g, w, h, '#a3968a'); const r = dice(seed);
  for (let y = 0; y < h; y += 18) for (let x = -20 * r(); x < w;) { const a = 15 + 20 * r(); (g.fillStyle = ['#857669', '#8d7b6d', '#7c736b', '#988473', '#826d60', '#8c857b'][Math.floor(r() * 6)]), g.beginPath(), g.ellipse(x + a / 2, y + 9 + 3 * r(), a / 2, 9, 0.3 * (r() - 0.5), 0, 7), g.fill(); x += a; }
};
const quoins = (g, x, h, wide, way) => { g.fillStyle = '#d9d0bb'; for (let y = 0, k = 0; y < h; y += 34, k++) { const a = k % 2 ? wide : wide * 0.62; g.fillRect(way > 0 ? x : x - a, y, a, 33); } };
const gable = (g, w, h) => {
  stones(g, w, h, 7); quoins(g, 0, h, 60, 1), quoins(g, w, h, 60, -1);
  const m = w / 5.7, x = 2.2 * m, b = 1.1 * m, Y = (y) => h - (y / 4.1) * h;
  g.save(), g.beginPath(), g.rect(0, Y(3.55), w, Y(0.95) - Y(3.55)), g.clip(), quoins(g, x, h, 34, -1), quoins(g, x + b, h, 34, 1), g.restore();
  (g.fillStyle = '#d9d0bb'), g.fillRect(x - 30, Y(3.6), b + 60, 0.32 * m), g.fillRect(x - 26, Y(1.1), b + 52, 0.16 * m);
  (g.fillStyle = '#5d5145'), g.fillRect(x, Y(3.3), b, 2.2 * m); g.fillStyle = '#43392f'; for (let y = Y(3.25); y < Y(1.15); y += 7) g.fillRect(x + 5, y, b / 2 - 8, 3), g.fillRect(x + b / 2 + 3, y, b / 2 - 8, 3);
  (g.fillStyle = '#cfc5ae'), g.fillRect(0, 0, w, 0.22 * m);
};
const flank = (g, w, h) => { stones(g, w, h, 23), quoins(g, 0, h, 40, 1), quoins(g, w, h, 40, -1), (g.fillStyle = '#cfc5ae'), g.fillRect(0, 0, w, h * 0.054); };
const fence = (g, w, h) => {
  stones(g, w, h, 41); const r = dice(9), top = h * 0.54; (g.fillStyle = '#3f4f35'), g.fillRect(0, 0, w, top);
  for (let k = 0; k < 260; k++) (g.fillStyle = ['#55683f', '#33422c', '#6b7a4a', '#7d7a5c'][k % 4]), g.beginPath(), g.arc(w * r(), top * r(), 4 + 7 * r(), 0, 7), g.fill();
  g.fillStyle = '#1e1c1b'; for (let x = 4; x < w; x += 11) g.fillRect(x, 0, 3.5, top); g.fillRect(0, h * 0.07, w, 4), g.fillRect(0, h * 0.46, w, 4);
};
const bin = (g, w, h) => { ground(g, w, h, '#c98a1e'); g.fillStyle = '#d9d2c0'; g.fillRect(w * 0.2, h * 0.35, w * 0.5, h * 0.3); };

// The game sets a parapet of about 0.9 m on every house: gf is that much lower than the real eaves, or it comes through the tiles.
// The street wall of the lodge is 5.7 m; the porch to its left covers the way in to the hospital.
const lodge = {
  name: 'asias-thivon lodge', at: AT, seed: 6572, levels: 1, gf: 3.15, fh: 3, back: 0, first: 9, paint: STONE, slab: [0.1, CREAM],
  ring: [[6.59, -21.01, 2], [10.22, -16.62, 1], [6.36, -13.44, 1], [2.73, -17.83, 1]],
  storeys: {}, panes: [], floors: [], cloths: [], hedges: [], glows: [], frames: { L: { wall: 1 }, F: { wall: 2 }, R: { wall: 3 } },
  plain: [['L', 0, null, -0.8, 3.15, 0, STONE], ['F', 0, null, -0.8, 3.15, 0, STONE], ['R', 0, null, -0.8, 3.15, 0, STONE]],
  boxes: [
    ...times(10, (k) => ['F', -0.4 + 0.29 * k, 6.1 - 0.29 * k, 4.1 + 0.2 * k, 4.3 + 0.2 * k, -5.4 + 0.29 * k, 0.4 - 0.29 * k, k % 2 ? TILE2 : TILE]),
    ...times(5, (k) => ['F', -3.6 + 0.3 * k, -0.42, 3.35 + 0.14 * k, 3.49 + 0.14 * k, -3.2 + 0.3 * k, 0.7 - 0.3 * k, k % 2 ? TILE2 : TILE]),
    ['F', -3.5, -0.42, 3.2, 3.35, -3.1, 0.6, CREAM], ['F', -3.4, -3.2, -0.8, 3.2, 0.2, 0.4, CREAM], ['F', -3.4, -3.2, -0.8, 3.2, -2.9, -2.7, CREAM],
    ['F', -4.1, 21.5, -0.8, 2.12, 2.6, 3.55, STONE], ['F', -4.1, 21.5, 0.92, 1.04, 3.55, 3.68, 0xb9ad9a],
    ['F', -4.7, -4.1, -0.8, 2.9, 2.6, 3.6, CREAM], ['F', -4.78, -4.02, 2.9, 3.05, 2.52, 3.68, CREAM], ...[2, 8.4, 14.8, 21.2].map((u) => ['F', u, u + 0.5, -0.8, 2.4, 2.5, 3.72, 0xe2dccd]),
  ],
  rails: [],
  boards: [['F', 0.02, 5.68, 0, 4.08, 0.05, 'asias gable'], ['L', 0.02, 4.98, 0, 4.08, 0.05, 'asias flank'], ['R', 0.02, 4.98, 0, 4.08, 0.05, 'asias flank'],
    ...[-4.1, 2.3, 8.7, 15.1].map((u) => ['F', u, u + 6.4, 0, 2.1, 3.57, 'asias fence']), ['F', 0.2, 1.1, 1.15, 2.1, 3.62, 'asias bin']],
  pictures: { 'asias gable': [570, 410, gable], 'asias flank': [400, 330, flank], 'asias fence': [512, 168, fence], 'asias bin': [70, 74, bin] },
  street: [['clear', 'F', 4.3, 8.1, 2, 'tree'], ['clear', 'F', -11.8, 6.4, 1.5, 'tree'], ['plane', 'F', -1.7, 4.1, 0.9], ['plane', 'F', 1.6, 4.1, 0.8], ['bush', 'F', 5, 1.4, 1.3], ['pine', 'F', 9.8, 0.4, 1.3], ['pine', 'F', 14, 1, 1.7], ['bush', 'F', 12, 1.6, 2], ['pine', 'F', 18.5, 0.5, 1.5], ['bush', 'F', 16.4, 1.6, 2], ['bush', 'F', 20.6, 1.6, 2], ['pine', 'F', 22, 1.2, 1.8],
    ['pine', 'F', -12.5, 0.8, 1.6], ['pine', 'F', -17.5, 0.8, 1.8], ['plane', 'F', -11.8, 5, 0.9]],
};

const BLUE = 0x1f3f8a, YELLOW = 0xd8c22e;
const polis = (g, w, h) => { ground(g, w, h, '#1f3f8a'), says(g, 'POLIS PARK', w / 2, h * 0.54, w * 0.96, 'plain', h * 0.8, '#ffd21a', 900); };
const poster = (g, w, h) => { ground(g, w, h, '#e4ebe6'), (g.fillStyle = '#2f9a78'), g.fillRect(0, 0, w, h * 0.55), (g.fillStyle = '#e4ebe6'), g.beginPath(), g.arc(w / 2, h * 0.25, w * 0.28, 0, 7), g.fill(), (g.fillStyle = '#c8473c'), g.fillRect(w * 0.32, h * 0.21, w * 0.36, h * 0.08), says(g, '24h', w * 0.58, h * 0.76, w * 0.6, 'plain', h * 0.2, '#2f9a78'); };
const notice = (g, w, h) => { ground(g, w, h, '#e9ebea'), (g.fillStyle = '#2458a8'), g.fillRect(6, 6, 30, 30), says(g, 'P', 21, 22, 26, 'plain', 26, '#fff'), says(g, 'Πλατεία Παίδων', w * 0.6, h * 0.17, w * 0.66, 'plain', 17, '#26303c'), says(g, 'ΕΙΣΟΔΟΣ', w * 0.5, h * 0.5, w * 0.6, 'plain', 20, '#26303c'), (g.fillStyle = '#8b9299'), g.fillRect(14, h * 0.68, w * 0.7, 4), g.fillRect(14, h * 0.8, w * 0.6, 4); };
const park = {
  name: 'asias-thivon park', at: AT, seed: 8610, levels: 1, gf: 2.1, fh: 3, back: 0, first: 9, paint: BLUE, slab: [0.1, BLUE],
  ring: [[-17.9, 21.9, 1], [-11.2, 16.7, 1], [-6.2, 23, 2], [-12.9, 28.2, 1]],
  storeys: {}, floors: [], rails: [], cloths: [], glows: [], frames: { S: { wall: 0 }, E: { wall: 1 }, B: { wall: 2 }, W: { wall: 3 } },
  plain: [['S', 0, null, -0.8, 2.1, 0, BLUE, 0.2], ['E', 0, null, -0.8, 2.1, 0, BLUE, 0.2], ['B', 0, null, -0.8, 2.1, 0, BLUE], ['W', 0, null, -0.8, 2.1, 0, BLUE, 0.2]],
  panes: [['E', 0.95, 1.85, 0, 2.3, 0.05, DOOR], ['E', 4.1, 5, 0, 2.3, 0.05, DOOR], ['W', 4.85, 6.95, 1.2, 2.1, 0.05, WINDOW, OFFICE, 2]],
  boxes: [
    ['E', 0.5, 4, 2.45, 2.9, 0, 0.35, 0x2f6ea6], ['E', 0.83, 0.93, -0.1, 2.4, 0, 0.09, YELLOW], ['E', 1.87, 1.97, -0.1, 2.4, 0, 0.09, YELLOW], ['E', 0.93, 1.87, 2.31, 2.41, 0, 0.09, YELLOW], ['E', 3.95, 4.05, -0.1, 2.9, 0, 0.09, YELLOW],
    ['W', 4.7, 7.1, 2.12, 2.24, 0, 0.1, YELLOW], ['W', 4.7, 7.1, 1.06, 1.18, 0, 0.1, YELLOW], ['W', 4.7, 4.82, 1.18, 2.12, 0, 0.1, YELLOW], ['W', 6.98, 7.1, 1.18, 2.12, 0, 0.1, YELLOW],
    ['S', 1.2, 4.2, 2.2, 3.8, -3.4, -0.6, 0xd6c65a], ['W', 2.4, 4.2, 2.2, 3.25, -1.6, -0.8, 0xd9d9d4],
    ['S', 9.8, 10, 1.9, 4.7, 2.5, 3.5, BLUE], ['S', 9.83, 9.97, -0.4, 1.9, 2.9, 3.1, 0x9a9c9c], ['W', 1.8, 1.9, -0.4, 0.9, 1.92, 2, 0x8f9294],
  ],
  hedges: [['W', 2.8, 8, 1.2, 1.2]],
  boards: [['S', 1.25, 4.2, 2.38, 2.88, 0.05, 'asias polis'], ['E', 2.1, 2.9, 0.6, 2.1, 0.05, 'asias poster'], ['W', 1.1, 2.6, 0.9, 1.9, 2.03, 'asias notice']],
  pictures: { 'asias polis': [354, 60, polis], 'asias poster': [90, 168, poster], 'asias notice': [180, 120, notice] },
  street: [['clear', 'E', 12.5, 9.9, 1.5, 'tree'], ['clear', 'E', 19.5, 11.1, 1.5, 'tree'], ...[1, 3, 5, 8, 10].map((u) => ['bollard', 'E', u, 14.5]),
    ['clear', 'S', -1.4, 5.8, 1.5, 'tree'], ['clear', 'S', 6.9, 7.1, 1.5, 'tree'], ['clear', 'W', 3, 6.4, 1.5, 'tree'],
    ['plane', 'S', -0.8, 1.6, 1], ['plane', 'S', 1.6, 1.4, 0.9], ['plane', 'S', 9.9, 0.4, 0.9], ['bush', 'S', 4.1, 0.8, 1.2], ['bush', 'S', 6, 0.8, 1.2],
    ['bush', 'E', 5.6, 1.4, 2], ['plane', 'E', -0.9, 2.4, 0.8], ['plane', 'E', 8.7, 2.2, 0.8], ['plane', 'B', 4, 2.5, 1.3]],
};

const WHITE = 0xe9ebe8, PALE = 0x8fc3d6;
const up = times(5, (k) => 4 + 3.2 * k);
// A wall longer than 40 m gets a corner in its middle: the test wants all that is built within 20 m of one.
// Only the long front looks at the corner; it is the one with bands of pale blue parapets.
const hospital = {
  name: 'asias-thivon hospital', at: AT, seed: 6718, levels: 6, gf: 4, fh: 3.2, back: 0, first: 9, paint: WHITE, slab: [0.15, WHITE],
  ring: [[10.4, -41.5, 2], [9.6, -50.7, 2], [13.4, -51, 2], [13.1, -55.3, 2], [9.4, -55, 2], [8.4, -67.5, 2], [14.2, -68, 2], [13.7, -74.2, 2], [41.5, -76.4, 2], [41.1, -81.3, 2], [50.8, -82.1, 0], [51.2, -75.9, 0], [81.7, -77.9, 0], [81.1, -87.3, 0], [88.9, -87.8, 0], [88.1, -99.8, 2], [87.6, -102.6, 2], [123.6, -105.4, 2], [122.6, -122.4, 2], [122.1, -123.8, 2], [121.8, -125.8, 2], [130.6, -134.4, 2], [112.2, -157.6, 2], [124.3, -167.1, 2], [142.6, -144.1, 2], [148.8, -149.1, 2], [144.9, -154.3, 2], [143.5, -153.3, 2], [109.9, -198.1, 2], [128.8, -212.1, 2], [161.3, -168.7, 2], [174.3, -178.3, 2], [149.2, -211.8, 2], [180.6, -235.2, 2], [194.1, -217.2, 2], [165.3, -195.9, 2], [167.4, -193.2, 2], [172.8, -197.2, 2], [178.5, -189.6, 2], [173.1, -185.5, 2], [175, -182.9, 2], [204.8, -205.1, 2], [218.3, -187.2, 2], [181.2, -159.6, 2], [176.6, -165.7, 2], [144.2, -142, 2], [132.1, -132.5, 2], [125.4, -126.1, 2], [125, -125.3, 2], [124.8, -122.7, 2], [127.2, -105.7, 2], [128, -96, 2], [134.5, -96.5, 2], [135, -89.6, 2], [92.8, -86.3, 2], [92.9, -84.5, 2], [91, -84.3, 2], [91.3, -80.5, 2], [124.6, -83.1, 2], [126, -65.3, 2], [123.2, -65.1, 2], [123.5, -61.2, 2], [127.5, -61.5, 2], [128.3, -51.3, 2], [74.2, -47, 2], [74.5, -43.6, 2], [64.3, -42.8, 2], [64, -45.8, 1], [37.2, -43.65, 1]],
  frames: { H: { wall: 68, from: [0, 0], to: [53.77, 0] } }, storeys: { 67: [[26.89, 'blind']], 68: [[26.89, 'blind']] },
  plain: [['H', 0, null, -0.8, 4, 0, WHITE]],
  panes: [['H', 4, 52, 1, 3.2, 0.04, WINDOW, OFFICE, 16], ...up.map((y, k) => ['H', 3.2, 53.4, y + 0.3, y + 2.6, 0.04, WINDOW, 0, 17, k + 1])],
  boxes: [...up.flatMap((y) => [['H', 3, 53.7, y - 0.2, y, 0, 1.3, WHITE], ['H', 3, 53.7, y, y + 0.95, 1.18, 1.3, PALE]]), ['H', 0, 53.7, 19.8, 20.15, 0, 1.4, WHITE], ['H', 2.8, 3, 3.8, 19.8, 0, 1.3, WHITE]],
  floors: [], rails: [], cloths: [], hedges: [], boards: [], pictures: {}, glows: [], street: [],
};

const PLASTER = 0xd9d3c4;
const scrawl = (g, w, h) => {
  ground(g, w, h, '#d9d3c4'); const r = dice(31); for (let k = 0; k < 26; k++) (g.fillStyle = `rgba(110,98,84,${0.04 + 0.06 * r()})`), g.fillRect(w * r(), h * r() * 0.6, 20 + 60 * r(), h);
  for (const [x, y, n, size, col] of [[0.06, 0.45, 5, 26, '#35322f'], [0.36, 0.7, 6, 22, '#35322f'], [0.62, 0.5, 4, 34, '#3f69a6'], [0.84, 0.66, 4, 24, '#35322f']]) for (let k = 0; k < n; k++) { const X = w * x + k * size * 0.8, Y = h * y; (g.strokeStyle = col), (g.lineWidth = 3), g.beginPath(), g.moveTo(X, Y + size * (r() - 0.5)); for (let q = 0; q < 3; q++) g.lineTo(X + size * 0.7 * r(), Y + size * (r() - 0.5)); g.stroke(); }
};
const garden = {
  name: 'asias-thivon garden', at: AT, seed: 6544, levels: 4, gf: 4.1, fh: 3.1, back: 0, first: 1, paint: 0xd8cdb4, slab: [0.2, 0xcfc7b6],
  ring: [[29.2, -8.6, 2], [37.8, 1.6, 1], [32.4, 6, 1], [23.9, -4.2, 2]],
  frames: { Q: { wall: 1 }, T: { wall: 2 } }, storeys: { 1: [[6.97, 'flats']], 2: [[13.28, 'flats']] },
  plain: [['Q', 0, null, -0.8, 4.1, 0, 0xcfc4ab], ['T', 0, null, -0.8, 4.1, 0, 0xcfc4ab]],
  panes: [['T', 1.5, 11.8, 1, 2.6, 0.04, WINDOW, 0, 4, 1]],
  boxes: [['T', -2.4, 20, -0.8, 2.3, 10.45, 11.5, PLASTER], ['T', -2.45, 20.05, 2.3, 2.45, 10.4, 11.58, 0xc4bbaa]],
  floors: [], rails: [], cloths: [], hedges: [], glows: [],
  boards: [['T', -2.4, 8.8, 0, 2.28, 11.53, 'asias scrawl'], ['T', 8.8, 20, 0, 2.28, 11.53, 'asias scrawl']], pictures: { 'asias scrawl': [660, 134, scrawl] },
  street: [['clear', 'T', 7.7, 13.7, 1.2, 'tree'], ['clear', 'T', 15.2, 13.7, 1.2, 'tree'], ['plane', 'T', 6.9, 13.7, 0.8], ['plane', 'T', 15.2, 13.7, 0.8],
    ['pine', 'T', 1, 8.5, 1.5], ['pine', 'T', 4.8, 7, 1.9], ['pine', 'T', 9, 8.8, 1.6], ['pine', 'T', 13, 6.5, 1.8], ['pine', 'T', 17.5, 8.5, 1.6], ['bush', 'T', 3, 9.4, 2], ['bush', 'T', 7, 9.4, 2.2], ['bush', 'T', 11.2, 9.4, 2], ['bush', 'T', 15.4, 9.4, 2.2]],
};

// Behind the kiosk the photographs show low pale buildings and one very tall tree, not the five storeys of the map.
const low = {
  name: 'asias-thivon low', at: AT, seed: 8612, levels: 2, gf: 3.5, fh: 3, back: 0, first: 9, paint: 0xe6dfcc, slab: [0.12, 0xe9e4d6],
  ring: [[-79.3, -24.8, 2], [-72, -28.8, 1], [-60.85, -8.45, 1], [-49.7, 11.9, 1], [-57, 15.9, 2]],
  frames: { L: { wall: 2, from: [0, 0], to: [46.4, 0] }, M: { wall: 3 } }, storeys: { 1: [[23.2, 'blind']], 2: [[23.2, 'blind']], 3: [[8.32, 'blind']] },
  plain: [['L', 0, null, -0.8, 3.5, 0, 0xe6dfcc], ['M', 0, null, -0.8, 3.5, 0, 0xe6dfcc]],
  panes: [['L', 2, 44, 0.8, 2.6, 0.04, WINDOW, 0, 12, 1], ['L', 2, 44, 4.2, 5.8, 0.04, WINDOW, 0, 12, 2], ['M', 1.2, 7, 0.8, 2.6, 0.04, WINDOW, 0, 2, 1], ['M', 1.2, 7, 4.2, 5.8, 0.04, WINDOW, 0, 2, 2]],
  boxes: [], floors: [], rails: [], cloths: [], hedges: [], boards: [], pictures: {}, glows: [],
  street: [['pine', 'L', -2, 12, 2.4], ['bush', 'L', 2, 10, 1.8], ['bush', 'L', 7, 10, 1.6], ['bush', 'L', 12, 10, 1.8]],
};

export const PORTRAITS = { '29_23': { 6572: lodge, 8610: park, 6544: garden, 8612: low }, '30_22': { 6718: hospital } };
