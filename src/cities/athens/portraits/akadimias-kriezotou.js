// Ακαδημίας with Κριεζώτου. Measured on Mapillary 1462511127591106, 165635036110057, 1055884508431035, 1250489629080878, 1945406219184163 (August 2022), 548664850010103, 649388146399869, 534488618022007, 1064668657596104, 698817871317018 (April 2022),
// 287031723366555 and 694584771923302 (November 2021, the side of the optician in Κριεζώτου).
// The photographs stand up to a metre off the map along Ακαδημίας: the shops are moved with the edges of their houses, not taken as measured.
import { BIG, CLOTHES, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [239, -241];
const slats = (col, dark, step = 7) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += step) g.fillRect(0, y, w, 2.5); };
const glass = (g, x, y, w, h, a, b) => { const f = g.createLinearGradient(x, y, x + w * 0.5, y + h); f.addColorStop(0, a), f.addColorStop(1, b), (g.fillStyle = f), g.fillRect(x, y, w, h); };
const scribble = (g, x, y, w, h, col, thick) => { (g.strokeStyle = col), (g.lineWidth = thick), (g.lineJoin = 'round'), g.beginPath(), g.moveTo(x, y + h * 0.6); for (let k = 1; k < 13; k++) g.quadraticCurveTo(x + (w * (k - 0.7)) / 12, y + (k % 2 ? -0.1 : 1.1) * h, x + (w * k) / 12, y + h * (0.25 + 0.5 * ((k * 0.37) % 1))); g.stroke(); };
const strokes = (g, x, y, w, h, col, n) => { (g.fillStyle = col); for (let k = 0; k < n; k++) g.fillRect(x + (w * k) / n, y, (w / n) * 0.22, h), g.fillRect(x + (w * k) / n, y + (k % 3) * h * 0.4, (w / n) * 0.62, h * 0.2); };
const row = (n, f) => Array.from({ length: n }, (_, k) => f(k));

/** A kiosk under a roof that narrows upwards: steps, since there are no slanting hips, with leaning pictures before them. */
const hut = (F, u, o, wide, deep, body, skirt, roof) => {
  const a = u - wide / 2, b = u + wide / 2, c = o - deep / 2, d = o + deep / 2, box = (i, y0, y1, col) => [F, a + i, b - i, y0, y1, c + i, d - i, col];
  return [box(0.58, -0.3, 2.15, body), box(0, 2.15, 2.4, skirt), ...row(4, (k) => box(0.18 * (k + 1), 2.4 + 0.2 * k, 2.6 + 0.2 * k, roof)), box(0.8, 3.2, 3.6, roof)];
};

const STONE = 0xdedad1, LILAC = 0xa5a4cb;
const arch = (n) => (g, w, h) => {
  ground(g, w, h, '#a5a4cb'); const b = w / n;
  for (let k = 0; k < n; k++) for (const [i, col] of [[0, '#e2ded6'], [0.13, '#3a4650']]) { const x = k * b + b * i, a = b * (1 - 2 * i); (g.fillStyle = col), g.beginPath(), g.moveTo(x, h), g.lineTo(x, i * b + a / 2), g.arc(x + a / 2, i * b + a / 2, a / 2, Math.PI, 0), g.lineTo(x + a, h), g.fill(); }
  (g.fillStyle = '#d8d3c8'); for (let k = 0; k < n; k++) g.fillRect((k + 0.5) * b - 2, b * 0.15, 4, h), g.fillRect((k + 0.44) * b, 0, b * 0.12, b * 0.17);
};
const blue = {
  name: 'akadimias-kriezotou blue', at: AT, seed: 23410, levels: 3, gf: 3.7, fh: 4.2, back: 0, first: 1, paint: LILAC, slab: [0.2, STONE],
  ring: [[13.5, -18.1, 0], [18.7, -10.4, 0], [8.3, -3.5, 1], [3.2, -11.2, 0]],
  frames: { B: { wall: 2 } },
  storeys: { 2: [[9.27, 'blind']] },
  plain: [['B', 0, null, -0.8, 3.7, 0, 0xd5d1c9]],
  panes: [['B', 5, 5.7, 0.35, 3, 0.05, DOOR], ['B', 5.75, 8, 0.75, 3, 0.05, SHOP, OFFICE]],
  boxes: [
    ...[0.45, 0.95, 1.45, 1.95, 2.45, 2.95].map((y) => ['B', 3.05, 4.5, y, y + 0.03, 0, 0.02, 0xaaa69e]),
    ['B', 0, 0.45, -0.8, 11.9, 0, 0.12, STONE], ['B', 8.75, 9.27, -0.8, 11.9, 0, 0.14, STONE], ['B', 8.4, 8.5, 0, 11.9, 0, 0.1, 0xe8e6e0],
    ['B', 0.7, 0.98, -0.8, 3.1, 0, 0.1, STONE], ['B', 2.72, 3, -0.8, 3.1, 0, 0.1, STONE], ['B', 0.7, 3, 2.85, 3.1, 0, 0.1, STONE], ['B', 4.6, 4.95, -0.8, 3.3, 0, 0.1, STONE], ['B', 8.05, 8.35, -0.8, 3.3, 0, 0.1, STONE], ['B', 4.6, 8.35, 3.02, 3.3, 0, 0.12, STONE], ['B', 4.9, 5.9, -0.8, 0.3, 0, 0.55, 0xcfcac0],
    ['B', 0.3, 3.4, 3.55, 3.8, 0, 0.95, STONE], ['B', 0.3, 0.6, 3.8, 4.75, 0.6, 0.95, STONE], ['B', 3.1, 3.4, 3.8, 4.75, 0.6, 0.95, STONE], ['B', 0.45, 0.75, 2.9, 3.55, 0, 0.6, STONE], ['B', 2.95, 3.25, 2.9, 3.55, 0, 0.6, STONE],
    ['B', 3.4, 8.75, 3.5, 3.7, 0, 0.12, STONE],
    ['B', 4.1, 8.1, 7.65, 7.9, 0, 0.95, STONE], ['B', 4.1, 4.4, 7.9, 8.85, 0.6, 0.95, STONE], ['B', 7.8, 8.1, 7.9, 8.85, 0.6, 0.95, STONE], ['B', 4.5, 4.8, 6.95, 7.65, 0, 0.6, STONE], ['B', 7.4, 7.7, 6.95, 7.65, 0, 0.6, STONE],
    ...[[0.7, 2], [5.1, 7.1]].flatMap(([a, z]) => [['B', a, z, 10.2, 10.42, 0, 0.14, STONE], ['B', a, a + 0.18, 8.1, 10.2, 0, 0.1, STONE], ['B', z - 0.18, z, 8.1, 10.2, 0, 0.1, STONE]]),
    ['B', 0.45, 8.75, 10.75, 11.35, 0, 0.05, 0x9c6b82], ...row(5, (k) => ['B', 0.9 + 1.75 * k, 1.6 + 1.75 * k, 10.8, 11.1, 0, 0.1, STONE]),
    ['B', 0, 9.27, 11.6, 11.85, 0, 0.45, STONE], ['B', -0.02, 9.29, 11.85, 12.15, 0, 0.8, STONE], ['B', 0, 1.5, 12.15, 13.5, -0.5, 0.1, STONE], ['B', 7.8, 9.27, 12.15, 13.5, -0.5, 0.1, STONE], ['B', 0.2, 1.3, 12.35, 13.3, 0.1, 0.13, LILAC], ['B', 8, 9.1, 12.35, 13.3, 0.1, 0.13, LILAC],
    ['B', 1.5, 7.8, 13.2, 13.32, -0.25, -0.1, STONE], ...row(9, (k) => ['B', 2 + 0.65 * k, 2.1 + 0.65 * k, 12.15, 13.45, -0.6, 0, STONE]),
  ],
  rails: [['B', 0.6, 3.1, 3.8, 0.85, 0.85, 'ornate', 0x23211f], ['B', 4.4, 7.8, 7.9, 0.85, 0.85, 'ornate', 0x23211f], ['B', 0.2, 4.6, -0.1, 0.95, 3, 'bars', 0x2f2c2a], ['B', 6.8, 9.2, -0.1, 0.95, 3, 'bars', 0x2f2c2a]],
  boards: [['B', 1, 2.7, 0.05, 2.85, 0.05, 'shutter'], ['B', 3.35, 4.3, 0.9, 2.2, 0.07, 'notice'], ['B', 0.85, 2.85, 3.82, 7, 0.05, 'arch1'], ['B', 4.9, 7.1, 4.6, 6.8, 0.05, 'arch2'], ['B', 0.88, 1.82, 8.3, 10.2, 0.05, 'sash'], ['B', 5.28, 6.08, 7.92, 10.2, 0.05, 'sash'], ['B', 6.12, 6.92, 7.92, 10.2, 0.05, 'sash']],
  pictures: { sash: [80, 190, (g, w, h) => { ground(g, w, h, '#e9e7e1'); for (const x of [0.1, 0.54]) for (const [y, a] of [[0.05, 0.2], [0.29, 0.31], [0.64, 0.31]]) glass(g, w * x, h * y, w * 0.36, h * a, '#5d6d78', '#28323a'); }], shutter: [136, 210, slats('#57524d', '#3a3633')], arch1: [160, 254, arch(1)], arch2: [180, 180, arch(2)],
    notice: [110, 150, (g, w, h) => { ground(g, w, h, '#b9b5b0'), (g.fillStyle = '#e9e7e4'), g.fillRect(6, 6, w - 12, h * 0.6), (g.fillStyle = '#2b4a8c'), g.beginPath(), g.arc(w / 2, 26, 9, 0, 7), g.fill(), says(g, 'Greebelco', w / 2, 48, w * 0.7, 'plain', 15, '#555a66'), strokes(g, 18, 66, 26, 8, '#6a6a70', 4), strokes(g, 18, 84, 26, 8, '#6a6a70', 4); }] },
};

const BROWN = 0x46393a, FIN = 0xe3e3df, WHITE = 0xdeddd4, PAVE = 5.6, storey = (k) => 5.6 + 3 * k;
const pay = (g, w, h) => { ground(g, w, h, '#eceef0'); ['Εύκολη στη χρήση.', 'Ασφαλής.', 'Προπληρωμένη.'].forEach((t, k) => says(g, t, w * 0.5, h * (0.28 + 0.23 * k), w * 0.62, 'plain', h * 0.17, '#3a3f58')); (g.fillStyle = '#4a2f96'), g.beginPath(), g.ellipse(w * 0.11, h * 0.72, w * 0.08, h * 0.13, -0.3, 0, 7), g.fill(), (g.strokeStyle = '#4a2f96'), (g.lineWidth = 5), g.beginPath(), g.arc(w * 0.88, h * 0.3, h * 0.13, Math.PI, 0), g.stroke(), (g.fillStyle = '#35c0b4'), g.fillRect(w * 0.85, h * 0.7, 14, 12), g.fillRect(w * 0.08, h * 0.16, 12, 9); };
function books(g, w, h) { // the bookseller's trestles, in front of a dark shop
  ground(g, w, h, '#1f1d1e'), glass(g, w * 0.02, h * 0.04, w * 0.56, h * 0.7, '#4a4f4c', '#1c1d1e'), (g.fillStyle = '#4b4660'), g.fillRect(w * 0.62, 0, w * 0.36, h * 0.16), (g.fillStyle = '#2b2a2f'), g.fillRect(w * 0.62, h * 0.16, w * 0.36, h * 0.8);
  (g.strokeStyle = '#4e4d52'), (g.lineWidth = 1), g.beginPath(); for (let x = 0; x < w * 0.36; x += 9) g.moveTo(w * 0.62 + x, h * 0.16), g.lineTo(w * 0.62 + x, h * 0.95); g.stroke();
  for (let k = 0; k < 90; k++) (g.fillStyle = ['#a33a30', '#d8cfb8', '#3f6c93', '#c98f3a', '#e6e2d8', '#4d7a58'][(k * 7) % 6]), g.fillRect(w * (((k * 0.618) % 1) * 0.95), h * (0.68 + 0.09 * (k % 3)), 17, 11);
}
const fins = (F, len, n) => [...row(n, (k) => [F, 0.1 + ((len - 0.3) * k) / (n - 1), 0.2 + ((len - 0.3) * k) / (n - 1), 5.5, 26.9, 0, 0.32, FIN]), ...row(7, (k) => [F, 0, len, storey(k) + 0.95, storey(k) + 1.03, 0, 0.07, 0x2d2628]), [F, 0, len, 5.5, 5.75, 0, 0.12, 0xa39f98]];
const tower = {
  name: 'akadimias-kriezotou tower', at: AT, seed: 23415, levels: 8, gf: PAVE, fh: 3, back: 0, first: 9, paint: WHITE, slab: [0.2, WHITE],
  ring: [[25.8, 0.3, 1], [18.3, 5.2, 1], [16.7, 2.7, 1], [13.8, 4.6, 1], [8.3, -3.5, 0], [16.6, -9, 2], [17.6, -7.5, 2], [19.6, -8.9, 0]],
  frames: { W: { wall: 0 }, T: { wall: 1 }, S: { wall: 2 }, D: { wall: 3 }, A: { wall: 3, from: [0, -4.5], to: [9.79, -4.5] }, L: { wall: 3, from: [0, 0], to: [0, -4.5] }, C: { wall: 0, from: [1.01, -2.99], to: [8.96, -2.99] }, E: { wall: 0, from: [8.96, -2.99], to: [8.96, 0] },
    KR: { wall: 3, from: [9.05, 3.55], to: [9.05, 0.65] }, KL: { wall: 3, from: [6.05, 0.65], to: [6.05, 3.55] } },
  storeys: { 0: [[8.96, 'blind', { tint: BROWN }]], 1: [[2.97, 'blind']], 2: [[3.47, 'blind']], 3: [[9.79, 'blind', { tint: BROWN }]] },
  plain: [['A', 0, null, -0.8, PAVE, 0, 0xa9a398], ['L', 0, null, -0.8, PAVE, 0, 0xb4b4b4], ['C', 0, null, -0.8, PAVE, 0, 0x8d877f], ['E', 0, null, -0.8, PAVE, 0, 0xaaa69e]],
  panes: [...row(7, (k) => [['D', 0.15, 9.65, storey(k) + 1.05, storey(k) + 2.65, 0.04, BIG, OFFICE, 8, k + 1], ['W', 0.15, 8.8, storey(k) + 1.05, storey(k) + 2.65, 0.04, BIG, OFFICE, 7, k + 1], ['T', 2.25, 2.9, storey(k) + 1.05, storey(k) + 2.65, 0.04, BIG, OFFICE, 1, k + 1]]).flat(),
    ['A', 0.4, 8.6, 3.75, 5, 0.05, BIG, OFFICE, 5], ['C', 0.6, 3.4, 0.2, 2.9, 0.05, BIG, SMALL], ['C', 4, 6, 0, 2.8, 0.05, DOOR]],
  boxes: [
    ...fins('D', 9.79, 9), ...fins('W', 8.96, 8), ['T', 2.2, 2.97, 5.6, 26.6, 0, 0.03, BROWN],
    ['D', 9, 9.8, -0.8, PAVE, -3.7, -2.9, 0xc2bdb1], ['W', 8.1, 8.94, -0.8, PAVE, -1.4, -0.5, 0xc2bdb1], ['W', 3.3, 3.8, -0.8, PAVE, -2.98, -2.4, 0x8b7d72],
    ['L', 2.3, 4, -0.3, 1.5, 0, 0.45, 0xb9bab6], ['A', 0.5, 5, 0.3, 0.75, 0.3, 1.1, 0x7d5a44],
    ...hut('D', 7.55, 2.1, 3, 2.9, 0x6f746f, 0x3a2a84, 0xe9ebee),
    ['D', 3.3, 4.1, -0.3, 2, 1.8, 2.5, 0xe0cf2c], ['D', 3.45, 3.95, 0.4, 1.6, 2.48, 2.53, 0x2c4f94],
  ],
  floors: [['D', [[0, 0], [9.79, 0], [9.79, -4.5], [0, -4.5]], 5.58, false, 0x8f8d8a], ['W', [[0, 0], [8.96, 0], [8.96, -3], [0, -3]], 5.57, false, 0x8f8d8a]],
  rails: [['D', 0.2, 2.8, -0.1, 0.95, 3.1, 'bars', 0x2f2c2a]],
  boards: [['A', 0.4, 8.4, 0, 2.8, 0.06, 'books', 0.1], ['A', 3.6, 7.2, 3, 3.6, 0.08, 'lost'], ['L', 0.6, 3.9, 1.6, 3.3, 0.05, 'tags'],
    ['D', 6.65, 8.45, 0.1, 2, 3, 'back'], ['D', 6.06, 9.04, 2.17, 2.38, 3.58, 'skirt', 0.1], ['KR', 0.02, 2.88, 2.17, 2.38, 0.03, 'skirt', 0.1], ['KL', 0.02, 2.88, 2.17, 2.38, 0.03, 'skirt', 0.1],
    ['D', 6.8, 8.3, 2.4, 3.2, 3.6, 'pay', 0.1, 0.72], ['KR', 0.72, 2.18, 2.4, 3.2, 0.05, 'pay', 0.1, 0.72], ['KL', 0.72, 2.18, 2.4, 3.2, 0.05, 'pay', 0.1, 0.72],
    ['D', 6.86, 8.24, 3.22, 3.58, 2.78, 'card', 0.2], ['KR', 0.81, 2.09, 3.22, 3.58, -0.77, 'card', 0.2], ['KL', 0.81, 2.09, 3.22, 3.58, -0.77, 'card', 0.2]],
  pictures: { books: [560, 196, books], pay: [240, 130, pay], card: plate(200, 54, '#eceef0', [['paysafecard', 0.54, 'plain', 32, '#33276f']]), skirt: plate(330, 24, '#3a2a84', [['paysafecard      www.paysafecard.com      paysafecard', 0.55, 'plain', 14, '#e6e4f2']]),
    lost: [250, 42, (g, w, h) => { ground(g, w, h, '#b7ae9d'), strokes(g, w * 0.2, h * 0.25, w * 0.6, h * 0.5, '#8c8475', 8); }],
    tags: [260, 134, (g, w, h) => { ground(g, w, h, '#b4b4b4'), scribble(g, 14, 16, w * 0.85, 50, '#a8433f', 6), scribble(g, 40, 80, w * 0.7, 30, '#2c2b2c', 5); }],
    back: [180, 190, (g, w, h) => { slats('#70756f', '#5e635e', 9)(g, w, h), scribble(g, 14, 62, w * 0.8, 60, '#d5d6d2', 8); }] },
  street: [['clear', 'D', 7.5, 2.8, 2.6], ['clear', 'D', 3.7, 2.7, 1], ['orange', 'W', 2.1, 2.6, 1.1], ['orange', 'W', 6.9, 2.6, 1.2]],
};

const CREAM = 0xd9c79f;
const optics = (n) => (g, w, h) => {
  ground(g, w, h, '#1b1918'), says(g, 'ΟΠΤΙΚΑ', w * 0.24, h * 0.12, w * 0.36, 'plain', h * 0.13, '#b98a3e'), says(g, 'ΣΤΑΥΡΟΥ', w * 0.7, h * 0.12, w * 0.42, 'plain', h * 0.15, '#d9d4ca');
  for (let k = 0; k < n; k++) { const b = (w * 0.96) / n, x = w * 0.02 + k * b; glass(g, x + 4, h * 0.25, b - 8, h * 0.7, '#7a6850', '#2a211b'); for (let j = 0; j < 4; j++) (g.fillStyle = '#d9c49a'), g.fillRect(x + 12, h * (0.54 + 0.1 * j), b - 24, 3), row(5, (i) => { (g.strokeStyle = i % 2 ? '#1a1718' : '#c9b08a'), (g.lineWidth = 2), g.beginPath(), g.ellipse(x + 22 + ((b - 44) * i) / 4 - 4, h * (0.525 + 0.1 * j), 3.5, 3, 0, 0, 7), g.ellipse(x + 22 + ((b - 44) * i) / 4 + 4, h * (0.525 + 0.1 * j), 3.5, 3, 0, 0, 7), g.stroke(); }); (g.fillStyle = '#e3a92b'), g.beginPath(), g.arc(x + b * 0.5, h * 0.39, h * 0.065, 0, 7), g.fill(); }
};
const cream = {
  name: 'akadimias-kriezotou cream', at: AT, seed: 1297, levels: 7, gf: 4.3, fh: 3.05, back: 1, first: 1, sun: true, paint: CREAM, slab: [0.24, 0xe2dccd],
  flats: { rail: 'bars', iron: 0xd9d2c0, cloth: false },
  ring: [[-19.5, -12.9, 1], [-11.6, -0.7, 1], [-30.7, 11.6, 2], [-35.8, 3.8, 2], [-35, 3.3, 2], [-37.8, -1, 0], [-32.3, -4.6, 2], [-31.7, -3.7, 2], [-27.3, -6.5, 2], [-27.9, -7.5, 0]],
  frames: { N: { wall: 0 }, K: { wall: 1 } },
  storeys: { 0: [[0.5, 'blind'], [7.2, 'flats'], [13.9, 'flats'], [14.53, 'blind']], 1: [[0.6, 'blind'], [7.8, 'flats'], [15, 'flats'], [22.1, 'flats'], [22.72, 'blind']] },
  plain: [['N', 0, null, -0.8, 4.3, 0, 0xcdbb97], ['K', 0, null, -0.8, 4.3, 0, 0xcdbb97]],
  panes: [['N', 11.4, 13.8, 0.35, 3.1, 0.05, SHOP, SMALL], ['K', 12.4, 14.2, 0, 2.6, 0.05, DOOR]],
  boxes: [
    ['N', 0, 14.53, 3.98, 4.28, 0, 0.2, 0xe2dccd], ['K', 0, 22.72, 3.99, 4.27, 0, 0.2, 0xe2dccd], ['N', 0, 0.3, -0.8, 3.95, 0, 0.12, 0x1c1a19], ['K', 22.4, 22.72, -0.8, 3.95, 0, 0.12, 0x1c1a19],
    ['N', 10.75, 11.3, -0.8, 3.95, 0, 0.12, 0xd8ceb6], ['N', 13.9, 14.5, -0.8, 3.95, 0, 0.12, 0xd8ceb6], ['K', 0.2, 0.7, -0.8, 3.95, 0, 0.12, 0xa98f6d], ['K', 3.9, 4.3, -0.8, 3.95, 0, 0.12, 0xa98f6d], ['K', 11.75, 12.2, -0.8, 3.95, 0, 0.12, 0xe6e4de], ['K', 14.4, 14.85, -0.8, 3.95, 0, 0.12, 0xe6e4de],
  ],
  hedges: [['K', 11.9, 16.6, 1.9, 0.9]],
  cloths: [['K', 0.7, 7.4, 3.9, 1, 0.5, 0xa58f6c]],
  rails: [['N', 0.8, 3, -0.1, 0.95, 2.9, 'bars', 0x2f2c2a], ['N', 9.8, 14.4, -0.1, 0.95, 2.9, 'bars', 0x2f2c2a]],
  boards: [['N', 0.32, 6.3, 0, 3.95, 0.07, 'opt', 0.35], ['N', 6.4, 10.65, 0, 3.95, 0.07, 'bang', 0.12], ['K', 14.95, 22.38, 0, 3.95, 0.07, 'opt', 0.35], ['K', 7.7, 11.7, 0, 3.95, 0.07, 'dur', 0.1], ['K', 0.75, 3.85, 0, 2.8, 0.06, 'mesh'], ['K', 4.35, 7.5, 0, 2.8, 0.06, 'mesh']],
  pictures: { opt: [540, 330, optics(4)], mesh: [150, 140, slats('#6b5f52', '#433a32', 6)],
    bang: [340, 316, (g, w, h) => { ground(g, w, h, '#171616'), glass(g, w * 0.08, h * 0.26, w * 0.84, h * 0.72, '#2c2c2e', '#101011'), (g.fillStyle = '#0c0c0c'), g.fillRect(w * 0.49, h * 0.26, 6, h * 0.72), says(g, 'BANG & OLUFSEN', w / 2, h * 0.12, w * 0.8, 'plain', h * 0.085, '#dcdad5'); }],
    dur: [280, 276, (g, w, h) => { ground(g, w, h, '#2b2d33'), slats('#3a3c42', '#26282c')(g, w, h), (g.fillStyle = '#25272c'), g.fillRect(0, 0, w, h * 0.42), says(g, 'd', w * 0.38, h * 0.2, w, 'plain', h * 0.27, '#c8323a'), says(g, 'UR', w * 0.58, h * 0.22, w, 'plain', h * 0.2, '#e7e5e1'); }] },
  glows: [['N', 3.3, 1.2, 3, 2.8, 1.9, 1.2], ['K', 18.6, 1.2, 3, 2.8, 1.9, 1.2]],
  street: [['clear', 'N', 12.4, 2.3, 1.5, 'tree'], ['mulberry', 'N', 3.9, 2.1, 1.2], ['mulberry', 'N', 9.2, 2.1, 1], ['mulberry', 'N', 14.3, 2.1, 1.1], ['mulberry', 'K', 2.1, 2, 1.1], ['mulberry', 'K', 7.6, 2, 1.2], ['mulberry', 'K', 17.6, 2, 1]],
};

const SAND = 0xc6b9a2;
const adda = {
  name: 'akadimias-kriezotou adda', at: AT, seed: 23413, levels: 8, gf: 4.6, fh: 3.1, back: 1, first: 1, sun: true, paint: SAND, slab: [0.28, 0xb7ab95],
  flats: { rail: 'bars', iron: 0x8c877a, cloth: false },
  ring: [[14.7, -34.7, 0], [19, -28.2, 2], [16.1, -26.3, 2], [19.1, -21.7, 0], [3.2, -11.2, 1], [-4.1, -22.2, 0]],
  frames: { D: { wall: 4 } },
  storeys: { 4: [[7.3, 'flats'], [13.2, 'blind']] },
  plain: [['D', 0, null, -0.8, 4.6, 0, 0xb9ad98]],
  panes: [...row(6, (k) => ['D', 8.1, 11.1, 4.62 + 3.1 * k, 7.68 + 3.1 * k, 0.04, WINDOW, 0, 1, k + 1]), ['D', 7, 10, 0.2, 2.9, 0.05, SHOP, CLOTHES], ['D', 10.9, 12.2, 0, 2.6, 0.05, DOOR]],
  boxes: [
    ...row(6, (k) => ['D', 7.35, 11.7, 5.35 + 3.1 * k, 5.5 + 3.1 * k, 0, 0.1, 0xb7ab95]), ['D', 11.7, 12.3, 4.6, 24.4, 0, 0.25, 0xd3c8b2], ['D', 12.7, 12.82, 0, 24.4, 0, 0.12, 0xe0ddd5],
    ['D', 6.55, 7, -0.8, 4.1, 0, 0.1, 0x6e534a], ['D', 7, 10.1, 2.95, 4.1, 0, 0.1, 0x6e534a], ['D', 10.1, 10.6, -0.8, 3.4, 0, 0.25, 0xd8d2c4], ['D', 12.4, 13, -0.8, 3.4, 0, 0.25, 0xd8d2c4], ['D', 9.9, 13.1, 3.35, 3.52, 0, 1.1, 0x9f9b93],
    ['D', 3.95, 4.2, -0.8, 4, 0, 0.1, 0xd1c6a6], ['D', 3.95, 6.5, 3.6, 4, 0, 0.12, 0xd1c6a6], ['D', 9.1, 10, 3.65, 4.25, 0.1, 0.5, 0xe5e4df], ['D', 4.5, 5.6, 4.05, 4.4, 0.1, 1.1, 0x8b857a], ['D', 0, 13.2, 25.9, 26.2, -1.5, 0.05, 0x3f6f63],
  ],
  cloths: [['D', 6.75, 10, 3.3, 1.5, 0.75, 0x3d2c2b]],
  rails: [['D', 8.2, 13, -0.1, 0.95, 3, 'bars', 0x2f2c2a]],
  boards: [['D', 0.1, 3.9, 0, 4.1, 0.06, 'black', 0.06], ['D', 4.25, 6.5, 2.95, 3.58, 0.07, 'lattice'], ['D', 4.22, 6.53, 0, 2.95, 0.06, 'passage'], ['D', 7.4, 9.4, 2.68, 3.18, 0, 'adda', 0.12, 'cloth']],
  pictures: { black: [340, 366, (g, w, h) => { ground(g, w, h, '#1d1a19'), (g.fillStyle = '#c9c0a0'), g.fillRect(w * 0.07, h * 0.1, w * 0.86, h * 0.2), glass(g, w * 0.08, h * 0.34, w * 0.55, h * 0.6, '#4f463d', '#1a1716'), (g.fillStyle = '#a06428'), g.fillRect(w * 0.08, h * 0.34, w * 0.13, h * 0.6), (g.fillStyle = '#e3e1da'), g.fillRect(w * 0.42, h * 0.54, 15, 20), (g.strokeStyle = '#453d38'), (g.lineWidth = 4); for (let k = 0; k < 4; k++) for (let j = 0; j < 7; j++) g.strokeRect(w * (0.68 + 0.065 * k), h * (0.35 + 0.085 * j), w * 0.065, h * 0.085); }],
    passage: [150, 190, (g, w, h) => { ground(g, w, h, '#0f0e0e'), glass(g, w * 0.12, h * 0.1, w * 0.76, h * 0.74, '#252321', '#121110'), (g.fillStyle = '#4b463f'), g.fillRect(0, h * 0.86, w, h * 0.14); }],
    lattice: [200, 56, (g, w, h) => { ground(g, w, h, '#191716'), (g.strokeStyle = '#8f8668'), (g.lineWidth = 2), g.beginPath(); for (let x = -h; x < w; x += 14) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h); g.stroke(); }],
    adda: plate(220, 62, '#3d2c2b', [['adda', 0.5, 'plain', 50, '#d8c7a4']]) },
  glows: [['D', 8.4, 1.2, 2.6, 1.8, 1.8, 0.9]],
  street: [['mulberry', 'D', 0.4, 2.4, 1]],
};

const RED = '#c3202e', MARBLE = 0xd9d6ca, up = (k) => 8.8 + 3.2 * k;
const bands = (F, len) => row(5, (k) => [F, 0, len, up(k) - 0.15, up(k) + 1.55, 0, 0.75, MARBLE]);
const post = (F, a, z) => [F, a, z, -0.8, 5.3, -0.75, 0, 0xc4bcab];
const show = (g, w, h) => { ground(g, w, h, '#231f20'); for (let k = 0; k < 5; k++) glass(g, (w * k) / 5 + 3, h * 0.03, w / 5 - 6, h * 0.92, '#6d6a62', '#2a2726'); for (let k = 0; k < 24; k++) (g.fillStyle = ['#f3dda0', '#e9c77a'][k % 2]), g.fillRect(w * ((k * 0.618) % 1), h * (0.36 + 0.02 * (k % 7)), 4, 4); for (let k = 0; k < 9; k++) (g.fillStyle = ['#8d8478', '#c9c0b0', '#6b4a35', '#a53a35'][k % 4]), g.fillRect(w * (0.03 + 0.108 * k), h * (0.7 + 0.05 * (k % 3)), w * 0.075, h * 0.17); };
const seal = (g, x, y, r) => { (g.fillStyle = RED), g.beginPath(), g.arc(x, y, r, 0, 7), g.fill(), says(g, '1955', x, y, r * 1.5, 'plain', r * 0.6, '#f0dcd8'); };
const marm = {
  name: 'akadimias-kriezotou marmaridis', at: AT, seed: 27297, levels: 6, gf: 8.8, fh: 3.2, back: 0, first: 9, paint: 0x4c4a48, slab: [0.2, MARBLE],
  ring: [[-34, 26.2, 1], [-10.2, 10.6, 1], [-8.5, 13.3, 1], [-5.3, 11.2, 1], [5.2, 27.8, 0], [-17.8, 41.8, 0], [-13.3, 49.4, 0], [-15.8, 51, 2], [-18.3, 46.9, 2], [-23.1, 49.9, 2], [-25.5, 50, 0], [-37.6, 48, 1]],
  frames: { K: { wall: 0 }, P: { wall: 1 }, Q: { wall: 2 }, N: { wall: 3 }, H: { wall: 11 }, A: { wall: 3, from: [0, -3.74], to: [19.62, -3.74] }, L: { wall: 3, from: [0, 0], to: [0, -3.74] }, C: { wall: 0, from: [0, -3.2], to: [28.44, -3.2] }, E: { wall: 0, from: [28.44, -3.2], to: [28.44, 0] },
    R1: { wall: 3, from: [11, 3.35], to: [11, 0.75] }, R2: { wall: 3, from: [7, 0.75], to: [7, 3.35] } },
  storeys: { 0: [[28.45, 'blind']], 1: [[3.18, 'blind', { tint: MARBLE }]], 2: [[3.82, 'blind', { tint: MARBLE }]], 3: [[19.63, 'blind']] },
  plain: [...['K', 'N'].map((F) => [F, 0, null, 5.3, 8.8, 0, 0x4c4a48]), ...['P', 'Q'].map((F) => [F, 0, null, 5.3, 8.8, 0, 0xc4bcab]), ['H', 0, null, -0.8, 8.8, 0, 0xb5aea0], ['A', 0, null, -0.8, 5.3, 0, 0x5a4d47], ['C', 0, null, -0.8, 5.3, 0, 0x57504b], ['L', 0, null, -0.8, 5.3, 0, 0xb5aea0], ['E', 0, null, -0.8, 5.3, 0, 0xb5aea0]],
  panes: [...row(5, (k) => [['K', 0.2, 28.2, up(k) + 1.6, up(k) + 2.95, 0.05, BIG, OFFICE, 12, k + 1], ['N', 0.2, 19.4, up(k) + 1.6, up(k) + 2.95, 0.05, BIG, OFFICE, 8, k + 1]]).flat(),
    ['K', 0.4, 28, 6.2, 8.4, 0.05, BIG, OFFICE, 10], ['N', 0.4, 19.2, 6.2, 8.4, 0.05, BIG, OFFICE, 8], ['C', 8.6, 12.6, 0.2, 4.4, 0.05, BIG, SMALL, 2], ['C', 17.4, 20.4, 0.5, 2.7, 0.08, SHOP, CLOTHES, 2]],
  boxes: [
    ...bands('K', 28.45), ...bands('N', 19.63), ['K', 0, 28.45, 24.6, 25.4, 0, 0.75, MARBLE], ['N', 0, 19.63, 24.6, 25.4, 0, 0.75, MARBLE],
    ['K', 0, 28.45, 5.3, 6, 0, 0.12, 0xc4bcab], ['N', 0, 19.63, 5.3, 6, 0, 0.12, 0xc4bcab], ...row(20, (k) => ['N', 0.3 + k, 0.45 + k, 6, 8.65, 0, 0.3, 0xc9c3b2]),
    post('K', 0.02, 1.1), post('K', 7.3, 8.5), post('K', 14.8, 16), post('K', 22, 23.2), post('N', 2, 3.1), post('N', 8.4, 9.4), post('N', 14.5, 15.6), post('N', 18.7, 19.6),
    ['C', 16.8, 21, -0.8, 3.6, 0, 0.06, 0xd9d5cb],
    ...hut('N', 9, 2.05, 4, 2.6, 0xe6e4e2, 0xe9e7e5, 0xe9e7e5),
  ],
  floors: [['N', [[0, 0], [19.62, 0], [19.62, -3.75], [0, -3.75]], 5.28, false, 0x8f8a84], ['K', [[0, 0], [28.44, 0], [28.44, -3.21], [0, -3.21]], 5.27, false, 0x8f8a84]],
  hedges: [['K', 9.4, 13.6, 1.2, 0.9], ['K', 17, 21.4, 1.2, 0.9], ['K', 24, 27.4, 1.2, 0.9]],
  rails: [['N', 2.6, 5.8, -0.1, 0.95, 3.1, 'bars', 0x2f2c2a], ['N', 13.8, 18.8, -0.1, 0.95, 3.1, 'bars', 0x2f2c2a]],
  boards: [
    ['A', 0.1, 3.6, 0, 3.4, 0.06, 'roller'], ['A', 4, 8.4, 0, 5, 0.06, 'entry', 0.3], ['A', 8.5, 19.5, 0, 3.1, 0.06, 'show', 0.4], ['A', 8.5, 19.5, 3.1, 4.9, 0.06, 'name', 0.35],
    ['C', 0.2, 8.5, 0, 3.1, 0.06, 'show', 0.4], ['C', 2.4, 8.2, 3.2, 4.7, 0.06, 'home', 0.35], ['C', 13, 16.4, 0, 4, 0.06, 'boston', 0.15], ['C', 17, 20.8, 2.85, 3.45, 0.08, 'pale'],
    ['N', 8, 10, 2.4, 3.2, 3.4, 'epipla', 0.05, 0.72], ['N', 7.62, 10.38, 0.05, 2.05, 2.8, 'wall', 0.05], ['R1', 0.72, 1.88, 2.4, 3.2, 0.05, 'epipla', 0.05, 0.72], ['R2', 0.72, 1.88, 2.4, 3.2, 0.05, 'epipla', 0.05, 0.72],
  ],
  pictures: { roller: [160, 156, slats('#8b8780', '#625e58')], show: [560, 158, show],
    name: [680, 111, (g, w, h) => { ground(g, w, h, '#2b2726'), says(g, 'ΜΑΡΜΑΡΙΔΗΣ', w * 0.48, h * 0.54, w * 0.93, 'slab', h * 0.95, RED, 800); }],
    entry: [260, 295, (g, w, h) => { ground(g, w, h, '#3a2f2c'), glass(g, w * 0.04, h * 0.05, w * 0.92, h * 0.9, '#5d5650', '#211e1d'), (g.fillStyle = '#2a2524'), g.fillRect(w * 0.48, h * 0.38, 6, h * 0.6), g.fillRect(0, h * 0.36, w, 6), seal(g, w * 0.76, h * 0.58, w * 0.13), seal(g, w * 0.3, h * 0.2, w * 0.09); }],
    home: [380, 98, (g, w, h) => { ground(g, w, h, '#241f1f'), says(g, 'ΜΑΡΜΑΡΙΔΗΣ', w * 0.5, h * 0.34, w * 0.92, 'slab', h * 0.52, RED, 800), says(g, 'home', w * 0.76, h * 0.76, w * 0.3, 'brush', h * 0.42, '#eceae6'); }],
    boston: [240, 282, (g, w, h) => { ground(g, w, h, '#1a1817'), says(g, 'THE BOSTONIANS', w / 2, h * 0.16, w * 0.8, 'slab', 22, '#d9c9a0'), glass(g, w * 0.08, h * 0.28, w * 0.84, h * 0.68, '#54483b', '#1a1614'); }],
    pale: [240, 38, (g, w, h) => { ground(g, w, h, '#dedbd2'), strokes(g, w * 0.3, h * 0.35, w * 0.4, h * 0.3, '#55504a', 13); }],
    epipla: [220, 88, (g, w, h) => { ground(g, w, h, '#e9e7e5'), says(g, 'ΜΑΡΜΑΡΙΔΗΣ', w / 2, h * 0.3, w * 0.9, 'plain', h * 0.32, RED, 800), says(g, 'ΕΠΙΠΛΑ', w * 0.72, h * 0.62, w * 0.4, 'plain', h * 0.22, '#46424a'); }],
    wall: [280, 203, (g, w, h) => { ground(g, w, h, '#e6e4e2'), says(g, 'ΜΑΡΜΑΡΙΔΗΣ', w * 0.58, h * 0.16, w * 0.78, 'plain', h * 0.16, RED, 800), says(g, 'ΕΠΙΠΛΑ', w * 0.8, h * 0.29, w * 0.34, 'plain', h * 0.1, '#46424a'), scribble(g, w * 0.08, h * 0.08, w * 0.34, h * 0.24, '#1d1c1d', 5); for (let k = 0; k < 3; k++) (g.fillStyle = '#d08c8c'), g.fillRect(w * 0.2, h * (0.42 + 0.05 * k), w * 0.6, 3); }] },
  glows: [['A', 14, 1.2, 5, 3, 2.4, 1.1], ['C', 4.4, 1.2, 4, 3, 2.4, 1.1]],
  street: [['clear', 'N', 9, 2, 2.8], ['mulberry', 'N', 2.8, 2.6, 1.1], ['mulberry', 'N', 6.2, 2.6, 0.9], ['mulberry', 'N', 11.7, 2.6, 1.1], ['mulberry', 'N', 15.1, 2.6, 1.3]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '18_25': { 23410: blue }, '19_26': { 23415: tower }, '18_26': { 1297: cream, 27297: marm }, '19_25': { 23413: adda } };
