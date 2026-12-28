// Καρόλου with Μάρνη, Σατωβριάνδου and Νικηφόρου. Measured on Mapillary 381047077433273, 205140781951230, 800670527798585, 838079637211277, 1089390635275395, 133872146058679 and 967471997544562 (August 2022),
// and on 6013053558722853, 1032373820738883, 426905169243105, 773240364081660, 529832058736553, 733433397656327, 768427397638559, 767246441107092 and 554603462752689 (April 2022) for what the leaves hid later.
// The map draws the railway office out to the kerb of Καρόλου; the photos put it about five metres further in, behind a wide pavement with trees.
import { BIG, CAFE, DOOR, OFFICE, SHOP, SMALL, ground, plate, says } from './draw.js';

const AT = [-938, -1126];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const roller = (col, dark) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2.5); };
const scrawl = (g, x, y, a, col, seed) => { const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = Math.max(2, a * 0.05)), g.beginPath(), g.moveTo(x, y); for (let k = 1; k < 8; k++) g.quadraticCurveTo(x + a * (k / 8 + 0.2 * r()), y - a * 0.5 * r(), x + (a * k) / 8, y + a * 0.25 * (r() - 0.5)); g.stroke(); };
const strokes = (g, x, y, wide, tall, col, seed) => { const r = dice(seed); g.fillStyle = col; for (let a = x; a < x + wide - tall; a += tall * (0.7 + 0.5 * r())) g.fillRect(a, y, tall * 0.5, tall * (0.6 + 0.4 * r())); };
const floors = (n, gf, fh) => Array.from({ length: n }, (_, k) => gf + fh * k);

// ---- the railway office: nothing but a grid of concrete, with shutters at every height
const grid = (seed) => (g, w, h) => {
  const r = dice(seed), n = 10, b = w / n; ground(g, w, h, '#645b55');
  for (let k = 0; k < n; k++) {
    const x = k * b + 5, a = b - 9, top = h * 0.07, tall = h * 0.66; (g.fillStyle = '#23292d'), g.fillRect(x, top, a, tall);
    (g.fillStyle = 'rgba(150,170,180,.28)'), g.fillRect(x + a * 0.1, top, a * 0.3, tall);
    const down = [0.2, 0.55, 1, 1, 0.8][Math.floor(r() * 5)] * tall; (g.fillStyle = ['#786d64', '#857a70', '#6a625c'][k % 3]), g.fillRect(x, top, a, down);
    (g.fillStyle = 'rgba(40,32,28,.35)'); for (let y = top; y < top + down; y += 5) g.fillRect(x, y, a, 1.5);
    (g.fillStyle = ['#544b46', '#5d534d'][k % 2]), g.fillRect(x, h * 0.77, a, h * 0.2);
    if (r() < 0.22) (g.fillStyle = '#d3d2cb'), g.fillRect(x + 4, h * 0.56, a * 0.72, h * 0.17), (g.fillStyle = '#6c6e6c'), g.beginPath(), g.arc(x + a * 0.34, h * 0.645, h * 0.06, 0, 7), g.fill();
  }
};
const railway = (g, w, h) => { // the two curled arrows of the railways, in red and in blue
  ground(g, w, h, '#5f5751'); g.lineWidth = w * 0.14;
  for (const [x, col, a, b] of [[0.34, '#3f6fae', 0.6, 5.6], [0.66, '#c4574d', 3.8, 8.7]]) (g.strokeStyle = col), g.beginPath(), g.ellipse(w * x, h * 0.5, w * 0.19, h * 0.34, 0, a, b), g.stroke();
};
const GRID = 0x6c635d, OSE = floors(9, 7.5, 3.1);
const tiles = (f, long, n) => OSE.flatMap((y, k) => Array.from({ length: n }, (_, i) => [f, (long * i) / n, (long * (i + 1)) / n, y, y + 3.1, 0.04, (i + k) % 2 ? 'grid1' : 'grid2']));
// The long sides are cut in four: nothing may lie more than twenty metres from a corner of its house.
const ose = {
  name: 'karolou-marni ose', at: AT, seed: 21899, levels: 10, gf: 7.5, fh: 3.1, back: 0, first: 99, sun: false, paint: GRID, slab: [0.2, 0x645b55],
  ring: [[-78.7, -2.4, 1], [-57.75, 1.7, 1], [-36.8, 5.8, 1], [-15.85, 9.9, 1], [5.1, 14, 1], [2.4, 28.0, 1], [-18.55, 23.9, 1], [-39.5, 19.8, 1], [-60.45, 15.7, 1], [-81.4, 11.6, 1]],
  frames: { N: { wall: 3, from: [0, 0], to: [85.39, 0] }, far: { wall: 1 }, E: { wall: 4 }, S: { wall: 8, from: [0, 0], to: [85.39, 0] }, W: { wall: 9 }, n: { wall: 3, from: [2.4, -2.4], to: [85.3, -2.4] }, e: { wall: 4, from: [0, -2.4], to: [11.85, -2.4] } },
  storeys: Object.fromEntries(Array.from({ length: 10 }, (_, k) => [k, [[k === 4 || k === 9 ? 14.26 : 21.35, 'blind']]])),
  plain: [['n', 0, null, -0.8, 7.5, 0, 0x4c4541], ['e', 0, null, -0.8, 7.5, 0, 0x5c534d], ['S', 0, null, -0.8, 7.5, 0, 0x6b5d55], ['W', 0, null, -0.8, 7.5, 0, 0x6b5d55]],
  panes: [['e', 2.1, 10.8, 0.1, 3.9, 0.05, BIG, OFFICE, 5], ['n', 2, 13, 0.1, 3.9, 0.05, BIG, OFFICE, 6], ['n', 14, 15.6, 0, 2.6, 0.05, DOOR], ['n', 18, 34, 0.2, 3.9, 0.05, BIG, OFFICE, 8], ['n', 38, 54, 0.2, 3.9, 0.05, BIG, OFFICE, 8], ['n', 58, 78, 0.2, 3.9, 0.05, BIG, OFFICE, 10]],
  boxes: [
    ...['N', 'E'].flatMap((f) => OSE.map((y) => [f, 0, f === 'N' ? 85.39 : 14.26, y - 0.1, y + 0.12, 0, 0.32, 0x71665f])),
    ...Array.from({ length: 41 }, (_, k) => ['N', k * 2.12, k * 2.12 + 0.16, 7.62, 35.3, 0, 0.26, 0x786c64]), ...Array.from({ length: 7 }, (_, k) => ['E', k * 2.35, k * 2.35 + 0.16, 7.62, 35.3, 0, 0.26, 0x786c64]),
    ['N', 0, 85.39, 35.2, 35.7, 0, 0.45, 0x5a514b], ['E', 0, 14.26, 35.21, 35.69, 0, 0.45, 0x5a514b],
    ['e', 0.2, 1.9, -0.8, 7.5, 0, 0.25, 0x8a8177], ['e', 10.9, 11.85, -0.8, 7.5, 0, 0.25, 0x8a8177], ...[0, 13.1, 35, 55, 79].map((u) => ['n', u, u + 0.9, -0.8, 7.5, 0, 0.25, 0x7d746b]),
  ],
  floors: [['N', [[0, 0], [85.39, 0], [85.39, -2.5], [2.3, -2.5], [2.3, -14.26], [0, -14.26]], 7.48, false, 0x594d47]],
  boards: [...tiles('N', 85.39, 8), ...tiles('E', 14.26, 1).map((b) => [...b]), ...tiles('S', 85.39, 8), ['N', 13, 18.4, 21.8, 27, 0.36, 'rail'], ['n', 15.8, 17.4, 0.3, 2.5, 0.07, 'cash', 0.15]],
  pictures: { grid1: [600, 176, grid(11)], grid2: [600, 176, grid(47)], rail: [220, 212, railway], cash: plate(120, 165, '#1d2a3a', [['ATM', 0.2, 'plain', 32, '#dfe6ea']]) },
  street: [...Array.from({ length: 11 }, (_, k) => [4 + 7.4 * k, k % 3 ? 1 : 1.15]).map(([u, size]) => (u < 50 ? ['mulberry', 'N', u, 6.9, size] : ['mulberry', 'far', u - 42.7, 6.9, size])), ...Array.from({ length: 12 }, (_, k) => ['bollard', 'N', 1.5 + 2.4 * k, 7.6])],
};

// ---- the telephone company's old office
const CREAM = 0xdcc6a2, OTE = floors(3, 6.6, 3.65), HOLES = [[0.7, 2.6], [3.5, 6.3], [7.1, 9.9], [10.8, 13.7], [14.3, 16.3], [18.1, 20.2]];
const phones = (g, w, h) => { g.clearRect(0, 0, w, h), ground(g, w, h, '#dcc6a2'), says(g, 'ΟΡΓΑΝΙΣΜΟΣ ΤΗΛΕΠΙΚΟΙΝΩΝΙΩΝ ΤΗΣ ΕΛΛΑΔΟΣ', w / 2, h * 0.52, w * 0.98, 'plain', h * 0.6, '#b99a78', 500); };
const oval = (g, w, h) => { ground(g, w, h, '#d6bf9b'), (g.fillStyle = '#6d747c'), g.beginPath(), g.ellipse(w / 2, h / 2, w * 0.49, h * 0.48, 0, 0, 7), g.fill(), says(g, 'OTE', w / 2, h * 0.54, w * 0.7, 'plain', h * 0.55, '#d9dde0', 800); };
const inside = (g, w, h) => {
  ground(g, w, h, '#a9713f'); const m = w / 20;
  for (const [a, b] of [[0.6, 4], [5, 8], [9, 12.4]]) { (g.fillStyle = '#1f1d1c'), g.fillRect(a * m, h * 0.1, (b - a) * m, h * 0.42), (g.fillStyle = '#5b4a3a'); for (let x = a + 0.5; x < b; x += 0.55) g.fillRect(x * m, h * 0.1, 2, h * 0.42); (g.fillStyle = '#2c2520'), g.fillRect((a + 0.6) * m, h * 0.76, 1.7 * m, h * 0.12); }
  (g.fillStyle = '#201c1a'), g.fillRect(14.2 * m, h * 0.3, 2.2 * m, h * 0.7), (g.fillStyle = '#d8c186'), g.fillRect(14 * m, h * 0.2, 2.6 * m, h * 0.08);
  [[4.2, '#3c4a86'], [8.3, '#2b2b2f'], [12.5, '#3c4a86'], [17.2, '#33343a']].forEach(([x, c], k) => scrawl(g, x * m, h * 0.68, 1.3 * m, c, 5 + k));
};
const ote = {
  name: 'karolou-marni ote', at: AT, seed: 30673, levels: 5, gf: 6.6, fh: 3.65, back: 1, first: 99, sun: false, paint: CREAM, slab: [0.2, 0xe6dac2],
  ring: [[-25.8, -36.3, 2], [-3.2, -31.2, 0], [-8.9, -7.2, 1], [-31.2, -11.9, 0]],
  frames: { K: { wall: 2 }, k: { wall: 2, from: [0.4, -3.4], to: [20.6, -3.4] }, l: { wall: 2, from: [0.4, 0], to: [0.4, -3.4] }, r: { wall: 2, from: [20.6, -3.4], to: [20.6, 0] } },
  storeys: { 2: [[22.79, 'blind']] },
  plain: [['K', 0, 0.4, -0.8, 6.6, 0, 0xcdb898], ['K', 20.6, null, -0.8, 6.6, 0, 0xe2d6bf], ['k', 0, null, -0.8, 5.2, 0, 0xa9713f], ['l', 0, null, -0.8, 5.2, 0, 0xa9713f], ['r', 0, null, -0.8, 5.2, 0, 0xb27a48]],
  panes: OTE.flatMap((y) => HOLES.map(([a, b]) => ['K', a, b, y + 0.75, y + 2.65, 0.04, BIG, OFFICE, b - a > 2.4 ? 2 : 1])),
  boxes: [
    ['K', 0.4, 20.6, 5.1, 6.6, -0.4, 0, CREAM], ...[2.4, 6.2, 9.95, 13.6, 17.2].map((u) => ['K', u, u + 0.7, -0.8, 5.1, -0.7, 0, 0xd3c0a0]),
    ...OTE.flatMap((y) => [[0.3, 16.7], [17.8, 20.5]].flatMap(([a, b]) => [['K', a, b, y + 0.52, y + 0.74, 0, 0.32, 0xb9a68a], ['K', a, b, y + 2.66, y + 2.84, 0, 0.24, 0xc9b697]])),
    ...OTE.flatMap((y) => [[2.65, 3.45], [6.35, 7.05], [9.95, 10.75], [13.75, 14.25]].map(([a, b]) => ['K', a, b, y + 0.74, y + 2.66, 0, 0.16, 0xd9bf98])),
    ['K', 0, 22.79, 17.35, 17.75, 0, 0.75, 0xe0d5bd],
  ],
  floors: [['K', [[0.4, 0], [20.6, 0], [20.6, -3.45], [0.4, -3.45]], 5.08, false, 0xb79b78]],
  boards: [['k', 0.05, 20.1, 0, 5, 0.05, 'inside'], ['K', 3, 17, 5.45, 6.2, 0.03, 'phones'], ['K', 9.4, 11.6, 13.2, 14.35, 0.36, 'oval']],
  pictures: { inside: [700, 174, inside], phones: [700, 38, phones], oval: [180, 94, oval] },
  street: [['clear', 'K', 11, 3, 13, 'tree'], ['mulberry', 'K', 10.6, 2.7, 0.7], ['mulberry', 'K', 17.3, 2.7, 0.7], ['cabinet', 'K', 8.6, 2], ...[1, 4.2, 7.4, 13.8, 20.3].map((u) => ['bollard', 'K', u, 3])],
};

// ---- the block with the arcade between Καρόλου and Μάρνη
const PALE = 0xe6d3b2, UP = floors(7, 5, 3.05), PINK = 0xd5b79c, WEST = 23.8;
const market = (g, w, h) => {
  ground(g, w, h, '#24569c'); (g.fillStyle = '#e9edf0'), g.fillRect(w * 0.49, 0, 5, h); const r = dice(9);
  for (const x of [0.02, 0.52]) for (let k = 0; k < 13; k++) (g.fillStyle = ['#d99a3a', '#e6d08a', '#b7503a', '#7fa8c9'][k % 4]), g.beginPath(), g.arc(w * (x + 0.03 + 0.034 * k), h * (0.74 + 0.12 * r()), h * 0.13, 0, 7), g.fill();
  says(g, 'MINI ΜΑΡΚΕΤ', w * 0.25, h * 0.32, w * 0.44, 'plain', h * 0.42, '#eef2f4', 800), says(g, 'ΤΟ 24ΩΡΟ', w * 0.75, h * 0.32, w * 0.4, 'plain', h * 0.4, '#f0d04a', 800);
};
const goods = (g, w, h) => {
  ground(g, w, h, '#22211f'); const r = dice(23); (g.fillStyle = '#cfcfc9'), g.fillRect(0, 0, w, h * 0.3), (g.fillStyle = '#a7a8a4'); for (let y = 4; y < h * 0.3; y += 7) g.fillRect(0, y, w, 2);
  for (let k = 0; k < 90; k++) (g.fillStyle = ['#a8392e', '#c79b3e', '#4f7a58', '#d8d2c2', '#40618c'][k % 5]), g.fillRect(w * 0.96 * r(), h * (0.4 + 0.11 * (k % 5)), 9, 11);
  (g.fillStyle = '#b9b2ab'), g.beginPath(), g.moveTo(0, h * 0.42), g.lineTo(w * 0.42, h * 0.46), g.lineTo(w * 0.34, h * 0.86), g.lineTo(0, h * 0.8), g.fill();
};
const barber = (g, w, h) => { ground(g, w, h, '#151515'); says(g, 'EXCLUSIVE', w / 2, h * 0.09, w * 0.86, 'plain', h * 0.085, '#e6cf86', 800); for (let k = 0; k < 6; k++) (g.fillStyle = ['#c9bda9', '#8d8a84', '#a77f5c'][k % 3]), g.fillRect(w * (0.08 + 0.3 * (k % 3)), h * (0.24 + 0.24 * (k >> 2)), w * 0.24, h * 0.2); (g.fillStyle = '#30353a'), g.fillRect(w * 0.55, h * 0.24, w * 0.38, h * 0.74); };
const travel = (g, w, h) => { ground(g, w, h, '#1f2624'); (g.fillStyle = '#23897a'), g.fillRect(0, 0, w, h * 0.17), says(g, 'NOULAS TRAVEL', w / 2, h * 0.09, w * 0.92, 'slab', h * 0.1, '#e9f2ee'); for (let k = 0; k < 12; k++) (g.fillStyle = ['#cfd6d6', '#6f9fb4', '#d8b85a', '#a8483c'][k % 4]), g.fillRect(w * (0.06 + 0.23 * (k % 4)), h * (0.25 + 0.2 * Math.floor(k / 4)), w * 0.17, h * 0.15); };
const entry = (g, w, h) => { ground(g, w, h, '#4d463f'); (g.fillStyle = '#d6cdb9'), g.fillRect(w * 0.06, h * 0.03, w * 0.88, h * 0.97), (g.fillStyle = '#2b2b2a'); for (let y = 0; y < 6; y++) for (let x = 0; x < 4; x++) if (y < 2 || x === 0 || x === 3) g.fillRect(w * (0.11 + 0.2 * x), h * (0.06 + 0.15 * y), w * 0.17, h * 0.12); };
const nailed = (g, w, h) => { ground(g, w, h, '#7d5a35'); (g.fillStyle = 'rgba(40,25,12,.4)'); for (let x = 0; x < w; x += 22) g.fillRect(x, 0, 2, h); (g.fillStyle = '#d6a72a'), g.fillRect(w * 0.1, h * 0.35, w * 0.36, h * 0.3), g.fillRect(w * 0.52, h * 0.35, w * 0.36, h * 0.3), strokes(g, w * 0.14, h * 0.45, w * 0.3, 9, '#5d4312', 3); };
const lamps = (g, w, h) => { ground(g, w, h, '#2b63a4'); for (let k = 0; k < 6; k++) (g.fillStyle = ['#e3d6ad', '#d2a050', '#c9d6de'][k % 3]), g.beginPath(), g.arc(w * (k % 2 ? 0.72 : 0.28), h * (0.34 + 0.23 * (k >> 1)), w * 0.17, 0, 7), g.fill(); says(g, 'MINI', w / 2, h * 0.08, w * 0.8, 'plain', h * 0.09, '#eef2f4'), says(g, 'ΜΑΡΚΕΤ', w / 2, h * 0.17, w * 0.85, 'plain', h * 0.08, '#f0d04a'); };
const arcade = {
  name: 'karolou-marni arcade', at: AT, seed: 30672, levels: 8, gf: 5, fh: 3.05, back: 0, first: 2, sun: true, paint: PALE, slab: [0.2, 0xd9d2c4],
  ring: [[-4.2, -27, 2], [-0.7, -26.7, 2], [3.1, -29.4, 2], [9.6, -29.4, 0], [16.6, -20, 1], [-2.5, -5.8, 1], [-8.9, -7.2, 0]],
  frames: { M: { wall: 4 }, C: { wall: 5 }, m: { wall: 4, from: [1.44, -3.2], to: [28.5, -3.2] }, c: { wall: 5, from: [0, -3.2], to: [5.1, -3.2] }, l: { wall: 5, from: [0, 0], to: [0, -3.2] }, r: { wall: 4, from: [28.5, -3.2], to: [28.5, 0] } },
  flats: { rail: 'bars', iron: 0xc9c5bb, cloth: 0x2f6b55, stripes: false },
  storeys: { 4: [[7, 'blind'], [14, 'flats'], [21, 'flats'], [WEST, 'blind']], 5: [[1.3, 'blind'], [6.2, 'flats'], [6.55, 'blind']] },
  plain: [['m', 0, null, -0.8, 5, 0, 0x94897a], ['c', 0, null, -0.8, 5, 0, 0xd8d6d0], ['l', 0, null, -0.8, 5, 0, 0xd8d6d0], ['r', 0, null, -0.8, 5, 0, 0xa79a8a]],
  panes: [
    ['M', 0.3, 23.5, 5.95, 7.6, 0.36, BIG, OFFICE, 14], ['C', 0.3, 6.3, 5.95, 7.6, 0.36, BIG, OFFICE, 4],
    ...UP.slice(1).flatMap((y) => [['M', 4.9, 6.2, y + 1.1, y + 2.3, 0.04, BIG, SMALL], ['M', 21.7, 23, y + 1.1, y + 2.3, 0.04, BIG, SMALL]]), ...floors(5, 5, 3.4).map((y) => ['M', 24.2, 28.5, y + 1.1, y + 2.75, 0.05, BIG, OFFICE, 4]),
    ['m', 15.6, 18, 0.2, 2.9, 0.05, SHOP, SMALL], ['m', 19, 21.4, 0.1, 2.9, 0.05, BIG, SMALL], ['m', 22.8, 25.8, 0.1, 2.8, 0.05, BIG, SMALL],
  ],
  boxes: [
    // the neighbour on Μάρνη is lower than this house but lies in the same outline of the map
    ['M', WEST, 28.55, 5, 22.2, -11.6, 0, PINK], ['M', WEST, 28.7, 22.2, 22.5, -11.6, 0.4, 0xc9bca8],
    ['M', 0, WEST, 5, 5.9, 0, 0.32, 0xb9b3a6], ['M', 0, WEST, 7.65, 8, 0, 0.32, 0xc9c2b3], ['M', 0, WEST, 5.9, 7.65, 0, 0.3, 0x77756f], ['C', 0, 6.55, 5, 5.9, 0, 0.32, 0xb9b3a6], ['C', 0, 6.55, 7.65, 8, 0, 0.32, 0xc9c2b3], ['C', 0, 6.55, 5.9, 7.65, 0, 0.3, 0x77756f],
    ...[1.2, 6.7, 12.1, 17.4].map((u) => ['M', u, u + 0.6, -0.8, 5, -0.6, 0, 0xdedbd3]), ['M', 22.6, 23.8, -0.8, 5, -0.8, 0, 0xcfc8bb], ['M', 27.9, 28.5, -0.8, 5, -0.6, 0, 0xdedbd3],
    ['C', 0.02, 1.2, -0.8, 3.9, -3.2, 0, 0xe0dfda], ['M', 0, WEST, 26.35, 26.65, 0, 1.5, 0xd9d2c4], ['C', 0, 6.55, 26.36, 26.64, 0, 1.4, 0xd9d2c4],
    ...[[3, 5.05], [9.6, 5.05], [15.2, 5.05], [20, 5.05]].map(([u, y]) => ['M', u, u + 0.85, y, y + 0.6, 0.32, 0.66, 0xd6d5cf]), ['C', 1.8, 2.7, 5.05, 5.65, 0.32, 0.66, 0xd6d5cf], ['m', 3.7, 4.5, 3.6, 4.2, 0, 0.35, 0xd6d5cf],
  ],
  floors: [['M', [[0, 0], [28.5, 0], [28.5, -3.25], [1.44, -3.25], [-3.2, -6.7], [-4.4, -4.9]], 4.98, false, 0xcfc9bd]],
  cloths: [['M', 14.4, 20.6, 16.9, 1.5, 0.8, 0x2f7d63], ['M', 7.3, 13.6, 23, 1.5, 0.5, 0x33584b], ['C', 1.6, 6, 26, 1.4, 0.4, 0x2c4a40]],
  boards: [['c', 1.25, 4.3, 3, 3.75, 0.25, 'market', 0.5], ['c', 1.25, 4.3, 0, 3, 0.06, 'goods', 0.15], ['m', 0.2, 2.5, 0, 3.1, 0.06, 'barber', 0.15], ['m', 3.4, 5.9, 0, 3.4, 0.06, 'travel', 0.2], ['m', 6.6, 8.5, 0, 2.9, 0.06, 'nailed'], ['m', 9.1, 10.8, 0, 3, 0.06, 'entry'], ['m', 12.4, 15, 0, 2.8, 0.06, 'roller'], ['m', 12.4, 15, 2.8, 3.6, 0.09, 'teal'], ['m', 18.9, 21.5, 2.95, 3.5, 0.08, 'amber', 0.2], ['C', 0.1, 1.1, 2.6, 4.4, 0.12, 'lamps', 0.3], ['C', 0.25, 1.05, 0, 2.5, 0.03, 'grille']],
  pictures: {
    market: [366, 90, market], goods: [260, 256, goods], barber: [190, 256, barber], travel: [210, 285, travel], nailed: [150, 228, nailed], entry: [130, 230, entry], lamps: [110, 198, lamps], roller: [160, 170, roller('#77736a', '#504d47')],
    teal: [200, 60, (g, w, h) => { ground(g, w, h, '#2b7f86'), strokes(g, w * 0.12, h * 0.3, w * 0.76, h * 0.4, '#5fa3a6', 8); }], amber: [200, 44, (g, w, h) => { ground(g, w, h, '#c99a2a'), strokes(g, w * 0.1, h * 0.28, w * 0.8, h * 0.45, '#3a2c10', 12); }],
    grille: [80, 230, (g, w, h) => { ground(g, w, h, '#5e625f'), (g.strokeStyle = '#c4c6c2'), (g.lineWidth = 2), g.beginPath(); for (let k = -h; k < w; k += 13) g.moveTo(k, 0), g.lineTo(k + h, h), g.moveTo(k + h, 0), g.lineTo(k, h); g.stroke(); }],
  },
  glows: [['c', 2.8, 1.2, 3, 2.4, 1.8, 1.2], ['m', 4.6, 1.2, 2.8, 2, 1.8, 0.9]],
  rails: [['C', 1.2, 6.2, -0.1, 0.95, 1.9, 'bars', 0x3d3a36], ['M', 1.5, 11, -0.1, 0.95, 1.9, 'bars', 0x3d3a36], ['M', 13, 21.5, -0.1, 0.95, 1.9, 'bars', 0x3d3a36]],
  street: [['clear', 'M', 12, 2.5, 14, 'tree'], ['mulberry', 'M', 5, 1.4, 1], ['mulberry', 'M', 10.4, 1.4, 1.1], ['mulberry', 'M', 15.4, 1.4, 0.8], ['mulberry', 'M', 21.4, 1.4, 1], ['mulberry', 'M', 26, 1.4, 1.1],
    ...[2, 2.9, 3.8, 4.7, 5.6].map((u, k) => ['bush', 'C', u, 1.3, k % 2 ? 0.8 : 0.65]), ['bush', 'M', 0.8, 1.2, 1], ['bush', 'M', 2.3, 1.2, 0.8], ['bush', 'M', 17.8, 1.2, 0.7]],
};

// ---- the prow between Μάρνη and Σατωβριάνδου
const ROSE = 0xb79c8a, PROW = floors(7, 6.3, 3.15), ROUND = [['F', 1.77], ['G', 1.43], ['H', 1.39], ['I', 2.06]], TURN = 6.65;
/** One band of letters that goes round the bow, a piece of it for each side. */
const bow = (y0, y1, name, light) => ROUND.map(([f, a], k) => [f, 0.01, a - 0.01, y0, y1, 0.09, `${name}${k}`, light]);
const pieces = (name, h, draw) => { let at = 0; return Object.fromEntries(ROUND.map(([, a], k) => { const from = at; at += a; return [`${name}${k}`, [Math.round(a * 70), h, (g, w) => { g.save(), g.translate(-from * 70, 0), draw(g, TURN * 70, h), g.restore(); }]]; })); };
const lift = (g, w, h) => { ground(g, w, h, '#ddd3c6'); (g.fillStyle = '#6d3a32'); for (let k = 0; k < 3; k++) g.fillRect(w * (0.04 + 0.05 * k), h * 0.15, w * 0.035, h * 0.6); says(g, 'ΑΝΕΛΚΥΣΤΗΡΕΣ', w * 0.6, h * 0.3, w * 0.72, 'plain', h * 0.24, '#8c4a40'), strokes(g, w * 0.3, h * 0.55, w * 0.6, h * 0.1, '#a8968a', 6), strokes(g, w * 0.34, h * 0.74, w * 0.5, h * 0.1, '#a8968a', 7); };
const faded = (g, w, h) => { ground(g, w, h, '#9fb9b3'); (g.fillStyle = '#87933c'), g.beginPath(), g.ellipse(w * 0.17, h * 0.5, w * 0.13, h * 0.4, 0, 0, 7), g.fill(), strokes(g, w * 0.08, h * 0.42, w * 0.2, h * 0.18, '#e8e6c6', 5), strokes(g, w * 0.4, h * 0.2, w * 0.5, h * 0.16, '#d8e2de', 4), strokes(g, w * 0.4, h * 0.6, w * 0.52, h * 0.2, '#5a6f6c', 3); };
const bricks = (g, w, h) => { ground(g, w, h, '#c9b5a6'); const r = dice(31); for (let y = 0, k = 0; y < h; y += 9, k++) for (let x = -(k % 2) * 8; x < w; x += 16) (g.fillStyle = ['#8d4a3c', '#9c5a48', '#7b4236'][Math.floor(r() * 3)]), g.fillRect(x, y, 14, 7); };
const yellow = (n) => (g, w, h) => { // the lower part has changed between April and August: what hangs there is from August
  ground(g, w, h, '#f2c80c'); const low = h * 0.6;
  if (n === 3) (g.fillStyle = '#d49a5e'), g.fillRect(0, low, w, h), scrawl(g, w * 0.3, h * 0.8, w * 0.42, '#6f7fc2', 14), scrawl(g, w * 0.32, h * 0.84, w * 0.36, '#6f7fc2', 77), scrawl(g, w * 0.08, h * 0.86, w * 0.16, '#2c2723', 15), (g.fillStyle = '#b9b2a6'), g.fillRect(0, h * 0.55, w, h * 0.04);
  else { (g.fillStyle = '#cf8a48'), g.fillRect(0, low, w, h * 0.09), (g.fillStyle = '#3f4a38'), g.fillRect(0, h * 0.69, w, h); const r = dice(n + 3); for (let k = 0; k < 260; k++) (g.fillStyle = ['#56634a', '#2f382b', '#6b7458'][k % 3]), g.fillRect(w * r(), h * (0.69 + 0.31 * r()), 6, 4); (g.fillStyle = '#b8b3a4'); for (let x = w * 0.05; x < w; x += w * 0.22) g.fillRect(x, h * 0.69, 3, h); g.fillRect(0, h * 0.82, w, 3); if (n === 1) (g.fillStyle = '#b9b2a6'), g.fillRect(0, h * 0.55, w, h * 0.04); }
};
const bags = (g, w, h) => { ground(g, w, h, '#1c1a19'); const r = dice(41); for (let k = 0; k < 12; k++) (g.fillStyle = ['#b23a86', '#b3302c', '#8f9397', '#3b4c74', '#c9c6c0'][k % 5]), g.fillRect(w * (0.03 + 0.08 * k), h * (0.62 + 0.05 * r()), w * 0.065, h * 0.3); for (let k = 0; k < 9; k++) (g.fillStyle = ['#7d2f2a', '#bfb8aa', '#455a45'][k % 3]), g.fillRect(w * (0.06 + 0.1 * k), h * 0.3, w * 0.07, h * 0.2); };
const sale = (g, w, h) => { ground(g, w, h, '#33302f'); (g.fillStyle = '#b8323c'), g.fillRect(0, 0, w, h * 0.55), says(g, 'OFFICES FOR SALE', w / 2, h * 0.28, w * 0.9, 'plain', h * 0.24, '#f0e6e2'), strokes(g, w * 0.1, h * 0.66, w * 0.8, h * 0.2, '#d8d6d2', 5); };
const prow = {
  name: 'karolou-marni prow', at: AT, seed: 7144, levels: 8, gf: 6.3, fh: 3.15, back: 0, first: 1, sun: false, paint: ROSE, slab: [0.18, 0xb0a294], worn: 0.35,
  ring: [[42, -12.9, 2], [40.1, -4.2, 0], [38.9, 2.6, 1], [24.9, 0.1, 1], [25.6, -4.2, 1], [23.6, -4.7, 1], [22.9, -5.9, 1], [23.2, -7.3, 1], [24.5, -8.5, 1], [37.9, -18.5, 0]],
  frames: { S: { wall: 2 }, T: { wall: 3 }, I: { wall: 4 }, H: { wall: 5 }, G: { wall: 6 }, F: { wall: 7 }, M: { wall: 8 }, m: { wall: 8, from: [0, -3], to: [15.5, -3] }, t: { wall: 8, from: [15.5, -3], to: [18.4, -4.1] }, l: { wall: 8, from: [0, 0], to: [0, -3] } },
  flats: { rail: 'bars', iron: 0x4a4641, cloth: false },
  storeys: { 2: [[14.22, 'blind']], 3: [[4.36, 'blind']], 4: [[2.06, 'blind']], 5: [[1.39, 'blind']], 6: [[1.43, 'blind']], 7: [[1.77, 'blind']], 8: [[4.1, 'flats'], [16.72, 'blind']] },
  plain: [['S', 0, 12.5, -0.8, 6.3, 0, 0xb0a596], ['S', 12.5, null, -0.8, 6.3, 0, 0x77716a], ['T', 0, null, -0.8, 6.3, 0, 0xb5a999], ['m', 0, null, -0.8, 6.3, 0, 0x4b4440], ['t', 0, null, -0.8, 6.3, 0, 0x5b514b], ['l', 0, null, -0.8, 6.3, 0, 0x5b514b]],
  panes: [
    ...PROW.flatMap((y) => [['S', 0.2, 1.7, y + 1, y + 2.6, 0.04, BIG, OFFICE], ['S', 2.4, 6.8, y + 1, y + 2.6, 0.04, BIG, OFFICE, 3], ['S', 7.4, 11.8, y + 1, y + 2.6, 0.04, BIG, OFFICE, 3], ['T', 0.7, 3.6, y + 1, y + 2.6, 0.04, BIG, OFFICE, 2],
      ['I', 0, 1.7, y + 1, y + 2.7, 0.04, BIG, OFFICE, 2], ['H', 0, 1.39, y + 1, y + 2.7, 0.04, BIG, OFFICE, 2], ['G', 0, 1.43, y + 1, y + 2.7, 0.04, BIG, OFFICE, 2], ['F', 0.3, 1.77, y + 1, y + 2.7, 0.04, BIG, OFFICE, 2], ['M', 4.9, 10.2, y + 1, y + 2.6, 0.04, BIG, OFFICE, 3], ['M', 10.8, 16.2, y + 1, y + 2.6, 0.04, BIG, OFFICE, 3]]),
    ['T', 0.75, 2.2, 0, 2.6, 0.05, SHOP, SMALL], ['m', 5.2, 8.6, 0.1, 3, 0.05, BIG, SMALL, 2], ['m', 9.3, 12, 0.1, 3, 0.05, BIG, CAFE, 2], ['m', 12.6, 15.3, 0.1, 3, 0.05, BIG, CAFE, 2], ['t', 0.2, 2.8, 0.1, 3, 0.05, BIG, CAFE, 2],
  ],
  boxes: [
    ...[1.7, 6.9, 12].map((u) => ['S', u, u + 0.5, -0.8, 6.3, 0, 0.16, 0xc9c1b3]), ['S', 0, 12.5, 5.95, 6.3, 0, 0.2, 0xb9a99a], ['S', 12.55, 12.75, 6.3, 28.3, 0, 0.12, 0x8f7b6e],
    ...PROW.flatMap((y) => [['S', 0, 12.5, y + 0.86, y + 0.98, 0, 0.12, 0xc4b2a2], ['M', 4.7, 16.5, y + 0.86, y + 0.98, 0, 0.12, 0xc4b2a2]]), ...PROW.flatMap((y, k) => (k % 2 ? [['S', 5, 5.85, y + 0.2, y + 0.78, 0, 0.36, 0xd6d5cf]] : [['S', 9, 9.85, y + 0.2, y + 0.78, 0, 0.36, 0xd6d5cf], ['S', 0.4, 1.25, y + 0.2, y + 0.78, 0, 0.36, 0xd6d5cf]])),
    ...[4.5, 8.7].map((u) => ['M', u, u + 0.6, -0.8, 6.3, -0.6, 0, 0xa09689]), ['M', 13, 13.6, -0.8, 6.3, -0.6, 0, 0xa09689], ['M', 16.1, 16.7, -0.8, 6.3, -0.6, 0, 0xa09689], ['M', 4.15, 4.45, 6.3, 28.3, 0, 0.1, 0x4a4542],
    ['T', 0, 0.62, -0.8, 6.3, 0, 0.3, 0xc9c1b3], ['S', 0, 14.2, 28.2, 28.5, 0, 0.5, 0xa89a8c], ['T', 0, 4.36, 28.21, 28.49, 0, 0.5, 0xa89a8c], ...ROUND.map(([f, a]) => [f, 0, a, 28.2, 28.5, 0, 0.3, 0xa89a8c]), ['M', 0, 16.72, 28.21, 28.49, 0, 0.3, 0xa89a8c],
    ['T', 0.1, 0.7, -0.1, 0.45, 0.4, 0.9, 0xe2dfd8], ['T', 3.7, 4.2, -0.1, 0.45, 0.2, 0.7, 0xe2dfd8],
  ],
  floors: [['M', [[0, 0], [16.72, 0], [18.47, -0.18], [19.55, -1.12], [19.7, -2.5], [18.4, -4.1], [15.5, -3.05], [0, -3.05]], 6.28, false, 0xa3958a]],
  boards: [
    ['S', 0, 1.68, 0, 5.94, 0.06, 'yellow1'], ['S', 2.22, 6.88, 0, 5.94, 0.06, 'yellow2'], ['S', 7.42, 11.98, 0, 5.94, 0.06, 'yellow3'],
    ['T', 0.66, 4.3, 5, 5.95, 0.06, 'gold'], ['T', 0.66, 4.3, 3.7, 4.65, 0.08, 'faded'], ['T', 0.66, 4.3, 2.65, 3.65, 0.06, 'gold'], ['T', 2.3, 3.7, 0, 2.6, 0.06, 'wine'], ['T', 0.4, 4.1, 6.05, 7.2, 0.07, 'lift'], ['T', 0.02, 0.6, 0, 3.6, 0.33, 'bricks'], ['M', 13.02, 13.58, 0, 3.6, 0.03, 'bricks'], ['M', 16.12, 16.68, 0, 3.6, 0.03, 'bricks'],
    ['T', 0.7, 3.6, 13.7, 14.95, 0.08, 'sale'], ...bow(12.5, 13.35, 'pop', 0.1), ...bow(15.7, 16.35, 'life', 0.05), ['m', 0.2, 4.4, 0, 3.2, 0.06, 'bags', 0.12], ['m', 9.3, 15.3, 3.05, 3.6, 0.08, 'cafe', 0.1],
  ],
  pictures: {
    yellow1: [120, 360, yellow(1)], yellow2: [280, 360, yellow(2)], yellow3: [280, 360, yellow(3)], gold: plate(16, 16, '#f0b81a', []), wine: plate(16, 16, '#6f2a33', []), faded: [328, 86, faded], lift: [330, 102, lift], bricks: [64, 380, bricks], sale: [230, 100, sale], bags: [300, 228, bags],
    cafe: [360, 33, (g, w, h) => { ground(g, w, h, '#2a211d'), strokes(g, w * 0.1, h * 0.25, w * 0.8, h * 0.5, '#b98a55', 19); }],
    ...pieces('pop', 60, (g, w, h) => { ground(g, w, h, '#252b3d'); says(g, 'Π.Ο.Π. - Ο.Τ.Α.', w * 0.47, h * 0.54, w * 0.46, 'plain', h * 0.6, '#d2423c', 800), (g.strokeStyle = '#dfe2e6'), (g.lineWidth = 4), g.beginPath(), g.arc(w * 0.17, h / 2, h * 0.32, 0, 7), g.stroke(), (g.fillStyle = '#d5d5d0'), g.fillRect(w * 0.76, 0, w, h), strokes(g, w * 0.79, h * 0.2, w * 0.18, h * 0.15, '#6c6f78', 6), strokes(g, w * 0.79, h * 0.55, w * 0.18, h * 0.15, '#6c6f78', 9); }),
    ...pieces('life', 46, (g, w, h) => { ground(g, w, h, '#a9a49c'), says(g, 'INTERNATIONAL LIFE', w * 0.5, h * 0.54, w * 0.9, 'plain', h * 0.62, '#ece9e2', 800); }),
  },
  glows: [['m', 12.4, 1.2, 3, 3, 2, 1.1], ['t', 1.4, 1.2, 2.8, 2, 1.9, 1]],
  rails: [['M', 0.5, 4.5, -0.1, 0.95, 1.9, 'bars', 0x3d3a36], ['M', 9.8, 16.4, -0.1, 0.95, 1.9, 'bars', 0x3d3a36]],
  street: [['clear', 'M', 9, 2.5, 10, 'tree'], ['clear', 'S', 7, 2, 8, 'tree'], ['mulberry', 'M', 2.6, 1.4, 1.1], ['mulberry', 'M', 8.8, 1.4, 1.15], ['mulberry', 'M', 14.4, 1.4, 1.1], ['bush', 'M', 12, 1.4, 0.7], ['bush', 'M', 13.2, 1.4, 0.8], ['bush', 'M', 15.8, 1.4, 0.9], ['mulberry', 'S', 1, 1.6, 0.8], ['mulberry', 'S', 12.6, 1.6, 0.8]],
};

// ---- the red and glass tower between Σατωβριάνδου and Νικηφόρου
const TOWER = floors(6, 7.5, 3.1), BROWN = 0x552d29, LIGHT = 0xc9c0a2;
const ribs = (g, w, h) => { ground(g, w, h, '#552d29'); (g.fillStyle = '#3d1f1c'); for (let x = 0; x < w; x += 13) g.fillRect(x, 0, 2, h); (g.fillStyle = 'rgba(230,180,160,.12)'), g.fillRect(0, 0, w, 4); };
const forSale = (g, w, h) => { ground(g, w, h, '#e4e0da'), says(g, 'ΠΩΛΕΙΤΑΙ', w * 0.36, h * 0.42, w * 0.6, 'plain', h * 0.66, '#c23f48', 800), strokes(g, w * 0.05, h * 0.82, w * 0.62, h * 0.12, '#4a4a4c', 5), strokes(g, w * 0.77, h * 0.25, w * 0.18, h * 0.14, '#b0555a', 8), strokes(g, w * 0.77, h * 0.55, w * 0.18, h * 0.14, '#b0555a', 9); };
const black = (g, w, h) => {
  ground(g, w, h, '#141313'); (g.fillStyle = '#c79a35'), g.beginPath(), g.moveTo(w * 0.5, h * 0.03), g.lineTo(w * 0.57, h * 0.16), g.lineTo(w * 0.43, h * 0.16), g.fill(), g.fillRect(w * 0.42, h * 0.175, w * 0.16, h * 0.015), strokes(g, w * 0.08, h * 0.17, w * 0.32, h * 0.045, '#c79a35', 3), strokes(g, w * 0.64, h * 0.17, w * 0.32, h * 0.045, '#c79a35', 4);
  (g.fillStyle = '#2a2d30'), g.fillRect(w * 0.06, h * 0.3, w * 0.4, h * 0.68), g.fillRect(w * 0.54, h * 0.3, w * 0.4, h * 0.68), (g.fillStyle = 'rgba(190,200,205,.16)'), g.fillRect(w * 0.12, h * 0.3, w * 0.1, h * 0.68), g.fillRect(w * 0.66, h * 0.3, w * 0.1, h * 0.68);
};
const tent = (g, w, h) => { // clear plastic sheets on a frame, with a lattice behind
  ground(g, w, h, '#5d5a4e'); const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#8d8a7c'), f.addColorStop(0.5, '#4f4e46'), f.addColorStop(1, '#7c7869'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.strokeStyle = 'rgba(210,205,190,.35)'), (g.lineWidth = 1), g.beginPath(); for (let x = 0; x < w; x += 11) g.moveTo(x, h * 0.3), g.lineTo(x, h); for (let y = h * 0.3; y < h; y += 11) g.moveTo(0, y), g.lineTo(w, y); g.stroke();
  (g.strokeStyle = 'rgba(235,235,225,.4)'), (g.lineWidth = 3); const r = dice(61); for (let k = 0; k < 9; k++) { const x = w * r(); g.beginPath(), g.moveTo(x, 0), g.quadraticCurveTo(x + 14, h / 2, x - 10, h), g.stroke(); }
  (g.fillStyle = '#d8d3c4'), g.fillRect(0, 0, w, 7), g.fillRect(0, 0, 6, h), g.fillRect(w - 6, 0, 6, h), g.fillRect(w * 0.5, 0, 5, h), g.fillRect(0, h - 5, w, 5);
};
const upright = (g, w, h) => { ground(g, w, h, '#d9d7d0'); const r = dice(71); g.fillStyle = '#2b2a2a'; for (let k = 0; k < 10; k++) g.fillRect(w * 0.28, h * (0.05 + 0.092 * k), w * (0.3 + 0.18 * r()), h * 0.02), g.fillRect(w * 0.28, h * (0.05 + 0.092 * k), w * 0.12, h * 0.058); };
const daubed = (g, w, h) => { ground(g, w, h, '#b98a3a'); (g.fillStyle = '#55524c'), g.fillRect(0, h * 0.45, w * 0.55, h), (g.fillStyle = '#3a3936'); for (let y = h * 0.47; y < h; y += 7) g.fillRect(0, y, w * 0.55, 2); for (let k = 0; k < 4; k++) scrawl(g, w * (0.03 + 0.13 * k), h * (0.75 + 0.04 * (k % 2)), w * 0.13, '#d9d8d2', 20 + k); (g.fillStyle = '#24272a'), g.fillRect(w * 0.6, h * 0.4, w * 0.36, h); (g.fillStyle = '#4e5453'); for (let x = w * 0.61; x < w * 0.95; x += 10) g.fillRect(x, h * 0.4, 3, h); };
const old = (g, w, h) => { ground(g, w, h, '#c08d4a'); const r = dice(83); for (let k = 0; k < 26; k++) (g.fillStyle = k % 2 ? 'rgba(70,50,30,.14)' : 'rgba(225,200,160,.18)'), g.fillRect(w * r(), h * r(), 12 + 40 * r(), 20 + 50 * r()); for (const y of [0.08, 0.41]) for (const x of [0.1, 0.42, 0.74]) (g.fillStyle = '#a77a42'), g.fillRect(w * x - 5, h * y - 5, w * 0.17 + 10, h * 0.24 + 5), (g.fillStyle = '#4b4238'), g.fillRect(w * x, h * y, w * 0.17, h * 0.24), (g.fillStyle = '#6d6252'), g.fillRect(w * (x + 0.08), h * y, 4, h * 0.24); (g.fillStyle = '#5b5751'), g.fillRect(w * 0.05, h * 0.74, w * 0.9, h * 0.26), (g.fillStyle = '#3e3b37'); for (let y = h * 0.75; y < h; y += 6) g.fillRect(w * 0.05, y, w * 0.9, 2); for (let k = 0; k < 4; k++) scrawl(g, w * (0.1 + 0.2 * k), h * 0.9, w * 0.17, '#cfcdc6', 90 + k); };
const BAYS = [[0.4, 4.1], [4.5, 8.2], [8.6, 12.15]];
const tower = {
  name: 'karolou-marni tower', at: AT, seed: 21863, levels: 7, gf: 7.5, fh: 3.1, back: 0, first: 99, sun: false, paint: LIGHT, slab: [0.2, 0x8f8873],
  ring: [[24.3, 8.5, 1], [31.3, 9.9, 2], [29, 20.6, 2], [26.5, 20.1, 2], [23.8, 24.9, 0], [17.9, 23.7, 1], [20.4, 11.4, 1], [23.5, 12, 1]],
  frames: { N: { wall: 0 }, W: { wall: 5 }, K: { wall: 6 }, G: { wall: 7 }, w: { wall: 5, from: [0, -3], to: [12.55, -3] } },
  storeys: { 0: [[7.14, 'blind']], 5: [[12.55, 'blind']], 6: [[3.16, 'blind']], 7: [[3.59, 'blind', { tint: 0x9a9b94 }]] },
  plain: [['N', 0, null, -0.8, 7.5, 0, 0xb9ad90], ['K', 0, null, -0.8, 7.5, 0, 0xcfc4a4], ['G', 0, null, -0.8, 7.5, 0, 0xbdb294], ['w', 0, null, -0.8, 7.5, 0, 0xbfb59b]],
  panes: [...TOWER.flatMap((y) => [...BAYS.map(([a, b], k) => ['W', a, b, y + 1.05, y + 3, 0.04, SHOP, OFFICE, k ? 3 : 2]), ['N', 0.3, 3.4, y + 1.05, y + 3, 0.04, SHOP, OFFICE, 2], ['N', 3.8, 6.8, y + 1.05, y + 3, 0.04, SHOP, OFFICE, 2]]), ['w', 9, 12, 0.1, 2.8, 0.05, BIG, CAFE, 2], ['w', 4.8, 8, 0.1, 2.8, 0.05, BIG, CAFE, 2]],
  boxes: [
    ...[0, 4.1, 8.2, 12.15].map((u) => ['W', u, u + 0.4, 7.5, 26, 0, 0.3, LIGHT]), ...[0, 3.42, 6.76].map((u) => ['N', u, u + 0.36, 7.5, 26, 0, 0.25, LIGHT]), ...[0, 4.1, 8.2, 12.1].map((u) => ['W', u, u + 0.45, -0.8, 7.5, -0.6, 0, 0xaeb0ac]),
    ['W', 0, 12.55, 7.2, 7.6, -0.3, 0.32, 0xb0a88e], ['W', 0, 12.55, 26.1, 26.5, 0, 0.6, 0x5c2a26], ['N', 0, 7.14, 26.1, 26.5, 0, 0.5, 0x5c2a26],
    ['G', 0, 0.45, -0.8, 5.2, 0, 0.3, 0xaeb0ac], ['G', 3.1, 3.55, -0.8, 5.2, 0, 0.3, 0xaeb0ac], ['G', 0, 0.45, -0.8, 1.2, 0, 0.33, BROWN], ['G', 3.1, 3.55, -0.8, 1.2, 0, 0.33, BROWN], ['W', 0, 0.45, -0.8, 1.2, 0, 0.03, BROWN], ['W', 5, 5.8, 17.3, 17.9, 0.02, 0.5, 0xd6d5cf], ['W', 9.4, 10.2, 20.3, 20.9, 0.02, 0.5, 0xd6d5cf], ['W', 4.9, 5.7, 23.4, 24, 0.02, 0.5, 0xd6d5cf],
    // the low old house beside it on Σατωβριάνδου is part of the same outline
    ['N', -7.45, -0.02, -0.8, 11.8, -11, 0, 0xc08d4a], ['N', -7.6, -0.02, 11.8, 12.1, -11, 0.6, 0x8d6a40], ['N', -6.6, -1, 4, 4.18, 0, 0.9, 0xb5a78f], ['N', -5.4, -2.4, 7.9, 8.08, 0, 0.9, 0xb5a78f],
  ],
  floors: [['W', [[0, 0], [12.55, 0], [12.55, -3.05], [0, -3.05]], 7.18, false, 0xc4ba9f]],
  rails: [['N', -6.6, -1, 4.18, 0.95, 0.86, 'bars', 0x3a3734], ['N', -5.4, -2.4, 8.08, 0.95, 0.86, 'bars', 0x3a3734]],
  boards: [...TOWER.flatMap((y) => [...BAYS.map(([a, b]) => ['W', a, b, y + 0.1, y + 1.03, 0.1, 'ribs']), ['N', 0.36, 3.42, y + 0.1, y + 1.03, 0.1, 'ribs'], ['N', 3.78, 6.76, y + 0.1, y + 1.03, 0.1, 'ribs']]),
    ['W', 0.1, 8.5, 16.45, 17.5, 0.55, 'sale'], ['G', 0.47, 3.08, 0, 4.4, 0.06, 'black', 0.15], ['W', 0.47, 4.08, 0, 2.9, -0.1, 'tent', 0.08], ['W', 4.57, 8.18, 0, 2.9, -0.1, 'tent', 0.08], ['W', 8.67, 12.08, 0, 2.9, -0.1, 'tent', 0.08], ['W', 8.22, 8.63, 0.5, 3.3, 0.03, 'upright'], ['N', 0.1, 7, 0, 3.6, 0.06, 'daubed'], ['N', -7.4, -0.1, 0, 11.7, 0.05, 'old']],
  cloths: [['W', 0.3, 12.3, 3.35, 0.9, 0.4, 0xb9b4a5]],
  pictures: { ribs: [230, 60, ribs], sale: [420, 53, forSale], black: [260, 440, black], tent: [270, 217, tent], upright: [42, 290, upright], daubed: [380, 198, daubed], old: [300, 480, old] },
  glows: [['w', 8, 1.2, 3, 4, 2, 0.9]],
  street: [['clear', 'W', 6, 3.2, 7, 'tree'], ['orange', 'W', 5.7, 2.6, 1.15], ['orange', 'W', 10.6, 2.6, 1.1], ['clear', 'N', 0, 2, 9, 'tree'], ...[-6, -2.6, 0.8, 4].map((u) => ['mulberry', 'N', u, 2.1, 0.75])],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '14_22': { 21899: ose, 30673: ote, 30672: arcade, 7144: prow, 21863: tower } };
