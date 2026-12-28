// Πανόρμου with Δουκίσσης Πλακεντίας. Measured on Mapillary 791591158637522, 184632523940479, 382576717283464, 1079868449310432, 5092339387543215 (July 2022), 1014636505806381 (March 2022), 517017126498108 and 1096806024494248 (January 2022).
// The taverna, the glass café and their trees stand on 184632523940479 looking north-east.
// The map has the grey house with five storeys; every photo shows two and a terrace.
import { BIG, CAFE, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [2717, -1969];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const box = (g, col, x, y, w, h) => ((g.fillStyle = col), g.fillRect(x, y, w, h));
const disc = (g, col, x, y, a, b = a) => ((g.fillStyle = col), g.beginPath(), g.ellipse(x, y, a, b, 0, 0, 7), g.fill());
const strokes = (g, x, y, w, h, col, seed = 5) => { const r = dice(seed); for (let k = x; k < x + w - h * 0.4;) { const b = h * (0.3 + 0.5 * r()); box(g, col, k, y + h * 0.15 * r(), b, h * 0.75); k += b + h * 0.22; } };

const shutter = (col, dark, leaves) => (g, w, h) => {
  ground(g, w, h, dark); const b = w / leaves;
  for (let k = 0; k < leaves; k++) { box(g, col, k * b + 1.5, 2, b - 3, h - 4); for (const [a, z] of [[0.05, 0.47], [0.53, 0.95]]) for (let y = h * a; y < h * z; y += 6) box(g, dark, (k + 0.2) * b, y, b * 0.6, 2.5); }
};
const roller = (col, dark, scribble) => (g, w, h) => {
  ground(g, w, h, col); for (let y = 3; y < h; y += 7) box(g, dark, 0, y, w, 2);
  if (scribble) { (g.strokeStyle = '#23252a'), (g.lineWidth = 5), g.beginPath(); for (let k = 0; k < 60; k++) g.lineTo(w * (0.12 + 0.011 * k), h * (0.42 + 0.13 * Math.sin(k * 0.85) + 0.05 * Math.cos(k * 2.1))); g.stroke(); }
};
/** Bills pasted one over the other: only patches, for what they say is of no season. */
const bills = (back, x0) => (g, w, h) => { ground(g, w, h, back); const r = dice(23); for (let k = 0; k < 20; k++) { const x = w * (x0 + (0.8 - x0) * r()), y = h * (0.1 + 0.7 * r()), c = ['#23262e', '#d9d6cf', '#5b2f6b', '#a8323a', '#2f5f83', '#e4e0d4'][k % 6]; box(g, c, x, y, w * 0.18, h * 0.16), box(g, 'rgba(240,240,235,.6)', x + 3, y + h * 0.03, w * 0.11, 3), box(g, 'rgba(120,120,120,.6)', x + 3, y + h * 0.09, w * 0.12, 4); } };

function kitchen(g, w, h) {
  ground(g, w, h, '#e8622a'), box(g, '#2c2526', 0, h * 0.52, w, h * 0.33);
  says(g, 'Κάθε μέρα στο πιάτο σας...', w * 0.21, h * 0.69, w * 0.38, 'comic', h * 0.23, '#f3eee6'), says(g, 'φρεσκομαγειρεμένο φαγητό!', w * 0.79, h * 0.69, w * 0.38, 'comic', h * 0.23, '#f3eee6');
}
function hut(g, w, h) {
  ground(g, w, h, '#e8622a'), (g.fillStyle = '#2c2526'), g.beginPath(), g.moveTo(0, h * 0.4), g.lineTo(w / 2, 0), g.lineTo(w, h * 0.4), g.lineTo(w * 0.92, h * 0.4), g.lineTo(w * 0.92, h), g.lineTo(w * 0.08, h), g.lineTo(w * 0.08, h * 0.4), g.fill();
  says(g, 'σπιτική', w / 2, h * 0.42, w * 0.76, 'comic', h * 0.23, '#f0693a'), says(g, 'κουζίνα', w / 2, h * 0.64, w * 0.76, 'comic', h * 0.23, '#f0693a'), says(g, 'est. 1973', w / 2, h * 0.86, w * 0.6, 'plain', h * 0.11, '#f3eee6');
}
function funeral(g, w, h) { ground(g, w, h, '#ecebe3'), says(g, 'Γραφείο Τελετών', w / 2, h * 0.26, w * 0.88, 'slab', h * 0.32, '#4b4a48'), strokes(g, w * 0.24, h * 0.48, w * 0.52, h * 0.22, '#4b4a48'), strokes(g, w * 0.12, h * 0.78, w * 0.76, h * 0.13, '#6a6967', 9); }
function bar(g, w, h) { ground(g, w, h, '#f1f0f2'), (g.strokeStyle = '#2a2a2c'), (g.lineWidth = 7), (g.lineCap = 'round'), g.beginPath(), g.moveTo(w * 0.24, h * 0.62), g.lineTo(w * 0.33, h * 0.42), g.lineTo(w * 0.22, h * 0.36), g.moveTo(w * 0.36, h * 0.62), g.lineTo(w * 0.4, h * 0.36), g.lineTo(w * 0.48, h * 0.16), g.stroke(); disc(g, '#2a2a2c', w * 0.36, h * 0.27, 6), says(g, 'Addictiva', w * 0.55, h * 0.73, w * 0.72, 'slab', h * 0.2, '#6b5a3c'), says(g, 'ATHENS BAR', w * 0.75, h * 0.88, w * 0.32, 'plain', h * 0.08, '#77736c'); }
function resto(g, w, h) {
  ground(g, w, h, '#4e4a50'), box(g, '#1f1d20', 0, h * 0.04, w * 0.44, h * 0.92), says(g, 'Resto', w * 0.22, h * 0.38, w * 0.38, 'plain', h * 0.52, '#f2f0ee', 800);
  box(g, '#cf3a2c', w * 0.03, h * 0.67, w * 0.38, h * 0.2), says(g, 'FOOD + COFFEE', w * 0.22, h * 0.775, w * 0.36, 'plain', h * 0.15, '#f2f0ee');
  for (const [x, c] of [[0.57, '#7d9a4b'], [0.745, '#1f1d20'], [0.92, '#b5503c']]) disc(g, '#27252a', w * x, h * 0.5, h * 0.36), disc(g, c, w * x, h * 0.5, h * 0.31);
  says(g, '24', w * 0.745, h * 0.52, h * 0.5, 'plain', h * 0.34, '#f2f0ee'), box(g, '#d9b98a', w * 0.545, h * 0.42, w * 0.05, h * 0.14), box(g, '#e6d7b8', w * 0.9, h * 0.4, w * 0.04, h * 0.18);
}
const oldDoor = (g, w, h) => { ground(g, w, h, '#5b1f22'); for (const x of [0.08, 0.54]) box(g, '#8d8f8c', w * x + 4, h * 0.05, w * 0.34, h * 0.13), box(g, '#a7a8a0', w * x + 6, h * 0.3, w * 0.28, h * 0.28), box(g, '#43161a', w * x + 4, h * 0.68, w * 0.34, h * 0.24); box(g, '#35110f', w * 0.49, h * 0.22, 3, h * 0.78); };
const plainDoor = (col) => (g, w, h) => { ground(g, w, h, col), (g.strokeStyle = 'rgba(0,0,0,.45)'), (g.lineWidth = 4), g.strokeRect(w * 0.12, h * 0.06, w * 0.76, h * 0.4), g.strokeRect(w * 0.12, h * 0.52, w * 0.76, h * 0.42), box(g, '#b9b4a6', w * 0.86, h * 0.5, 5, 9); };

const GREY = 0x6d6a73, BUFF = 0xc2b08a, GF = 4.2;
const louvres = (front, name, us, wide, y0, y1) => us.map((u) => [front, u, u + wide, y0, y1, 0.05, name]);
const grey = {
  name: 'panormou-plakentias grey', at: AT, seed: 11401, levels: 2, gf: GF, fh: 3.4, back: 0, first: 1, paint: GREY, slab: [0.2, BUFF],
  ring: [[-1.5, 9.9, 1], [8.3, 12.1, 2], [-5.8, 30.8, 0], [-13, 25.6, 1]],
  frames: { N: { wall: 0 }, O: { wall: 1 }, W: { wall: 3 } },
  storeys: { 0: [[10.06, 'blind']], 1: [[23.41, 'blind', { tint: 0xd39468 }]], 3: [[19.44, 'blind']] }, worn: 0.3,
  plain: [['N', 0, null, -0.8, GF, 0, 0x67646d], ['W', 0, 17.5, -0.8, GF, 0, 0x67646d], ['W', 17.5, null, -0.8, GF, 0, 0xc98246]],
  panes: [['O', 19.9, 20.6, 5.2, 6.2, 0.04, WINDOW, 0, 1, 1], ['N', 4.8, 8.5, 0.15, 3, 0.05, SHOP, CAFE, 2], ['W', 0.8, 4.2, 0.35, 3, 0.05, SHOP, CAFE, 3], ['W', 5.3, 8.4, 0.2, 2.6, 0.05, SHOP, SMALL, 2], ['W', 12.9, 16.9, 0.2, 2.6, 0.05, SHOP, CAFE, 3], ['W', 18, 19, 1.1, 2.4, 0.05, SHOP, CAFE]],
  boxes: [
    ['O', 21.6, 21.85, 3.4, 6.4, 0, 0.25, 0xd9d5cb], ['O', 21.6, 22.6, 3.4, 3.65, 0, 0.24, 0xd9d5cb],
    ['N', 4.3, 10.1, 3.05, 4, 0, 0.16, 0xe8622a], ['W', -0.1, 4.7, 3.05, 4, 0, 0.16, 0xe8622a], ['W', 12.4, 17.5, 3.12, 4.08, 0, 0.12, 0x4e4a50],
    ['W', 9.5, 11, 2.7, 2.84, 0, 0.8, 0xd6d3cc], ['W', 9.7, 10.5, 2.86, 3.4, 0.1, 0.45, 0xd8d7d0], ['W', 11.05, 12.35, 3, 3.15, 0, 0.45, 0x8f4636],
    ['N', -0.1, 10.3, 7.35, 7.65, 0, 0.45, BUFF], ['W', -0.3, 19.44, 7.36, 7.64, 0, 0.44, BUFF], ['N', 0, 10.06, 7.65, 8.2, -0.2, 0.05, 0x8d8a8c], ['W', 0, 19.44, 7.65, 8.19, -0.2, 0.04, 0x8d8a8c],
    ['W', 0.6, 12, 9.75, 9.87, -4, 0.1, 0x8f8878], ...[0.7, 4.4, 8.1, 11.8].map((u) => ['W', u, u + 0.1, 8.2, 9.75, -0.15, -0.05, 0x55565a]),
  ],
  rails: [['N', 0, 10.06, 8.2, 0.7, 0.03, 'bars', 0xd6d4cf], ['W', 0, 19.44, 8.2, 0.7, 0.03, 'bars', 0xd6d4cf]],
  cloths: [['W', 4.9, 9.3, 3.12, 1.9, 0.8, 0x929db0], ['W', 11.9, 17.6, 3.1, 2, 0.5, 0x3d4038]],
  boards: [
    ['N', 4.3, 10.05, 3.05, 4, 0.19, 'panormou-plakentias kitchen', 0.45], ['W', 0, 4.7, 3.05, 4, 0.19, 'panormou-plakentias kitchen', 0.45], ['N', 6.4, 7.65, 3.1, 4.3, 0.23, 'panormou-plakentias hut', 0.45], ['W', 1.75, 2.95, 3.1, 4.3, 0.23, 'panormou-plakentias hut', 0.45],
    ['N', 0.85, 2.3, 0, 2.5, 0.05, 'panormou-plakentias dark'], ['N', 3.05, 4.1, 0, 2.7, 0.05, 'panormou-plakentias dark'], ['N', 1.4, 2.05, 1.35, 2.15, 0.08, 'panormou-plakentias bills'],
    ['W', 4.95, 9.3, 3.15, 4.25, 0.16, 'panormou-plakentias funeral', 0.25], ['W', 10.7, 12.5, 4.35, 5.5, 0.1, 'panormou-plakentias bar', 0.25], ['W', 12.45, 17.45, 3.13, 4.07, 0.15, 'panormou-plakentias resto', 0.5],
    ['W', 9.75, 10.75, 0, 2.65, 0.05, 'panormou-plakentias maroon'], ['W', 11.15, 12.2, 0, 2.95, 0.05, 'panormou-plakentias old'],
    ['N', 3.15, 4.25, 4.85, 6.95, 0.05, 'panormou-plakentias green'], ['N', 5.8, 6.9, 4.85, 6.95, 0.05, 'panormou-plakentias white'], ...louvres('W', 'panormou-plakentias white', [2.95, 5.4, 7.9, 13.3, 15.55], 0.95, 4.95, 6.95),
  ],
  pictures: {
    'panormou-plakentias kitchen': [600, 100, kitchen], 'panormou-plakentias hut': [140, 134, hut], 'panormou-plakentias funeral': [400, 101, funeral], 'panormou-plakentias bar': [190, 121, bar], 'panormou-plakentias resto': [520, 98, resto],
    'panormou-plakentias dark': [100, 180, plainDoor('#2c2a2e')], 'panormou-plakentias maroon': [80, 200, plainDoor('#4a1c20')], 'panormou-plakentias old': [100, 280, oldDoor], 'panormou-plakentias bills': [100, 120, bills('#cfc9c0', 0.02)],
    'panormou-plakentias green': [90, 170, shutter('#3f9a86', '#1f5a4f', 4)], 'panormou-plakentias white': [90, 170, shutter('#d4d4d8', '#62626b', 4)],
  },
  street: [['clear', 'N', 5, 3, 5, 'tree'], ['clear', 'W', 3, 2, 3, 'tree']],
  glows: [['N', 6.7, 1.3, 3, 2.6, 2, 1.1], ['W', 2.5, 1.3, 3, 2.6, 2, 1.1], ['W', 15, 1.3, 3, 2.6, 2, 1.1]],
};

function noodles(g, w, h) {
  ground(g, w, h, '#1b1615'); const r = dice(31);
  for (const [x, y] of [[0.17, 0.38], [0.84, 0.48]]) for (let k = 0; k < 46; k++) disc(g, ['#6f9a3d', '#d8733a', '#e9dcc0', '#a8402f', '#c9a23f'][k % 5], w * (x + 0.24 * (r() - 0.5)), h * (y + 0.68 * (r() - 0.5)), 5 + 8 * r(), 4 + 5 * r());
  (g.fillStyle = '#c69c68'), g.beginPath(), g.moveTo(w * 0.06, h * 0.62), g.lineTo(w * 0.28, h * 0.62), g.lineTo(w * 0.24, h), g.lineTo(w * 0.1, h), g.fill();
  box(g, '#a5382c', w * 0.39, 0, w * 0.18, h), box(g, '#241c1a', w * 0.4, h * 0.07, w * 0.16, h * 0.84); ['Sushi', 'Spring Rolls', 'Ramen Bowl'].forEach((t, k) => says(g, t, w * 0.48, h * (0.5 + 0.15 * k), w * 0.14, 'brush', h * 0.1, '#e0b765'));
}
function chef(g, w, h) { ground(g, w, h, '#c9a878'), box(g, '#ead9ba', w * 0.07, h * 0.07, w * 0.86, h * 0.86), disc(g, '#23252d', w * 0.5, h * 0.36, w * 0.18), disc(g, '#e2c6a4', w * 0.5, h * 0.42, w * 0.1), box(g, '#23252d', w * 0.38, h * 0.46, w * 0.24, h * 0.06), strokes(g, w * 0.2, h * 0.65, w * 0.62, h * 0.1, '#23252d', 3); }
const flame = (g, w, h) => { ground(g, w, h, '#56585c'), (g.fillStyle = '#d8312b'); for (const [x, t] of [[0.3, 0.3], [0.5, 0.05], [0.7, 0.25]]) g.beginPath(), g.moveTo(w * (x - 0.17), h * 0.64), g.quadraticCurveTo(w * (x - 0.12), h * 0.35, w * x, h * t), g.quadraticCurveTo(w * (x + 0.2), h * 0.4, w * (x + 0.15), h * 0.64), g.fill(); strokes(g, w * 0.08, h * 0.74, w * 0.84, h * 0.16, '#d8312b', 8); };
const dish = (g, w, h) => { ground(g, w, h, '#1a1718'), strokes(g, w * 0.1, h * 0.1, w * 0.75, h * 0.08, '#eeeae2'), strokes(g, w * 0.1, h * 0.22, w * 0.6, h * 0.08, '#eeeae2', 4), box(g, '#b32c26', 0, h * 0.8, w, h * 0.2); const r = dice(6); for (let k = 0; k < 24; k++) disc(g, ['#d89a3b', '#c4562e', '#e8cf8c'][k % 3], w * (0.25 + 0.5 * r()), h * (0.45 + 0.25 * r()), 7, 5); };
const redWindow = (g, w, h) => { ground(g, w, h, '#6a2c28'), box(g, '#2b3038', w * 0.3, h * 0.04, w * 0.4, h * 0.92), box(g, '#d9d5c9', w * 0.48, h * 0.04, w * 0.04, h * 0.92), box(g, '#d9d5c9', w * 0.3, h * 0.35, w * 0.4, 3); for (const x of [0.04, 0.76]) for (let y = h * 0.05; y < h * 0.94; y += 6) box(g, '#46191a', w * x, y, w * 0.2, 2.5); };
const truss = (g, w, h) => { ground(g, w, h, '#26332f'), (g.strokeStyle = '#6d8a7e'), (g.lineWidth = 3), g.strokeRect(1, 2, w - 2, h - 4), g.beginPath(); for (let x = 0; x < w; x += h) g.moveTo(x, 2), g.lineTo(x + h, h - 2), g.moveTo(x + h, 2), g.lineTo(x, h - 2), g.moveTo(x, 0), g.lineTo(x, h); g.stroke(); };

const CREAM = 0xe2d3a3, CHALK = 0xe2e4e8, SOOT = 0x35363a, WOOD = 0xc08a4c, WINE = 0xa3182c;
const cream = {
  name: 'panormou-plakentias cream', at: AT, seed: 4735, levels: 2, gf: 4, fh: 3.4, back: 0, first: 1, paint: CREAM, slab: [0.18, 0xd3c7a4],
  ring: [[-12.5, -17.5, 2], [3.4, -15.9, 1], [-2.8, -8.6, 1], [-13.1, -9.3, 0]],
  frames: { E: { wall: 1 }, S: { wall: 2 } },
  storeys: { 0: [[15.98, 'blind']], 1: [[9.51, 'blind']], 2: [[7.5, 'blind', { tint: CHALK }], [10.4, 'blind']] }, worn: { E: 0.55, S: 0.25 },
  plain: [['E', 0, 7.4, -0.8, 4, 0, SOOT], ['E', 7.4, null, -0.8, 4, 0, 0x5d5e61], ['S', 0, 7.5, -0.8, 4, 0, CHALK], ['S', 7.5, null, -0.8, 4, 0, 0x5a5c60]],
  panes: [['E', 0.8, 6.9, 0.35, 3, 0.05, SHOP, CAFE, 4], ['S', 8.5, 10.1, 1.25, 2.7, 0.05, SHOP, CAFE]],
  boxes: [
    ['E', -0.05, 9.51, 3.68, 3.98, 0, 0.22, 0x2b2c2f], ['S', 7.5, 10.4, 3.65, 3.95, 0, 0.2, 0x6a6c70], ['E', 7, 7.4, -0.8, 3.68, 0, 0.18, 0x4b4d50],
    ['E', 2.7, 6.6, 4.08, 4.24, 0, 0.95, 0xcbbf9c], ['E', -0.4, 9.7, 7.3, 7.5, 0, 0.5, 0xd8cba4], ['S', 0, 10.8, 7.31, 7.49, 0, 0.48, 0xd8d3c2], ['E', 0, 9.51, 7.5, 8, -0.2, 0.02, 0xd8cba4], ['S', 0, 10.4, 7.5, 7.99, -0.2, 0.01, 0xd9d6cb],
    ['E', 1.3, 6.2, 0.42, 0.5, 0.35, 0.8, WOOD], ['E', 1.3, 6.2, 0.6, 1.02, 0.3, 0.36, WOOD], ...[1.6, 3.4, 5.1].flatMap((u) => [['E', u, u + 0.95, 0.72, 0.77, 1, 1.55, WOOD], ['E', u + 0.43, u + 0.51, -0.2, 0.72, 1.24, 1.32, 0x26272a]]),
    ['S', 2.2, 4.4, -0.4, 0.4, 0, 0.75, 0xc9c8c4], ['S', 2.2, 4.4, 0.4, 0.8, 0, 0.4, 0xd2d1cc], ['S', 5.2, 7.3, 1.02, 1.1, 0.05, 0.4, WOOD], ['S', 7.42, 7.52, 0, 7.3, 0, 0.1, 0xc8c8c6],
    ['S', 0, 1.1, 3.5, 3.56, 0, 1.36, 0x9aa39c], ['S', 1, 1.1, -0.4, 3.5, 1.25, 1.35, 0x2f4a40],
  ],
  rounds: [['E', 1.5, -1.2, 0.17, 8, 9.9, WINE], ['E', 5, -1.2, 0.17, 8, 9.9, WINE], ['S', 3.2, -1.2, 0.17, 8, 9.9, WINE], ['S', 7.2, -1.2, 0.17, 8, 9.9, WINE]],
  rails: [['E', 2.75, 6.55, 4.24, 0.85, 0.9, 'ornate', 0x3a3532], ['E', 0, 9.51, 8, 0.5, 0.01, 'bars', 0x5d5b57]],
  cloths: [['E', 0, 7.3, 3.66, 1.8, 0.45, 0x3a3c40], ['S', 8.35, 10.2, 3.4, 1, 0.3, 0xa9aba8], ['S', 2.1, 4.1, 3.5, 0.8, 0.25, 0xe6e4dc]],
  boards: [
    ['S', 2.4, 3.65, 0.82, 3.1, 0.06, 'panormou-plakentias pasted'], ['S', 4.05, 6.9, 2.05, 3.5, 0.08, 'panormou-plakentias noodles'], ['S', 3.7, 4.9, 4.85, 5.95, 0.12, 'panormou-plakentias chef'],
    ['S', 7.7, 8.35, 2.7, 3.5, 0.07, 'panormou-plakentias flame', 0.2], ['S', 7.75, 8.42, 1.5, 2.5, 0.07, 'panormou-plakentias dish', 0.1], ['S', 5.95, 6.6, 4.75, 6.4, 0.05, 'panormou-plakentias film'], ['S', 1.8, 2.45, 4.75, 6.4, 0.05, 'panormou-plakentias film'],
    ['S', 8.2, 9.3, 4.8, 6.4, 0.05, 'panormou-plakentias red'], ['E', 4.3, 5.5, 4.25, 6.45, 0.05, 'panormou-plakentias red'], ['E', 7.8, 8.9, 4.8, 6.45, 0.05, 'panormou-plakentias red'], ['S', 0, 1.1, 3, 3.5, 1.38, 'panormou-plakentias truss'],
  ],
  pictures: {
    'panormou-plakentias pasted': [140, 250, bills('#c5a878', 0.35)], 'panormou-plakentias noodles': [340, 173, noodles], 'panormou-plakentias chef': [130, 119, chef], 'panormou-plakentias flame': [80, 98, flame], 'panormou-plakentias dish': [80, 119, dish],
    'panormou-plakentias film': [50, 126, (g, w, h) => { ground(g, w, h, '#a9a9b8'), box(g, '#6d7f98', 0, h * 0.8, w, h * 0.2); }], 'panormou-plakentias red': [100, 160, redWindow], 'panormou-plakentias truss': [110, 50, truss],
  },
  street: [['clear', 'E', 4.7, 3, 5, 'tree'], ['clear', 'E', 11, 4, 6, 'tree'], ['clear', 'E', 9.5, 14.8, 2, 'tree'], ['clear', 'S', 5, 3, 5, 'tree']],
  glows: [['E', 3.8, 1.4, 3.4, 3.2, 2, 1.1], ['S', 9.3, 1, 2, 1.8, 2, 0.9]],
};

function vegas(g, w, h) { // the ovals on its railing hold portraits: here they stay empty shapes
  ground(g, w, h, '#2a1517'); box(g, '#6d4a40', w * 0.03, h * 0.06, w * 0.17, h * 0.56), box(g, '#6d4a40', w * 0.84, h * 0.06, w * 0.13, h * 0.56);
  for (let y = 0; y < 12; y++) for (let x = 0; x < 9; x++) if (x < 5 || x > 5) box(g, '#8a6253', x < 5 ? w * (0.035 + 0.032 * x) : w * (0.65 + 0.032 * x), h * (0.07 + 0.045 * y), w * 0.027, h * 0.032);
  box(g, '#8f1424', w * 0.2, h * 0.17, w * 0.64, h * 0.07); for (let k = 0; k < 7; k++) box(g, '#7a1622', w * (0.21 + 0.09 * k), h * 0.24, w * 0.08, h * 0.4), box(g, '#1c1a20', w * (0.216 + 0.09 * k), h * 0.26, w * 0.068, h * 0.36), box(g, '#8f1424', w * (0.244 + 0.09 * k), h * 0.26, 2, h * 0.34);
  box(g, '#3c1015', 0, h * 0.66, w, h * 0.34), box(g, '#b3182b', 0, h * 0.64, w, h * 0.025), (g.strokeStyle = '#b3182b'), (g.lineWidth = 2), g.beginPath(); for (let x = 0; x < w; x += 11) g.moveTo(x, h * 0.66), g.lineTo(x + 11, h * 0.84), g.moveTo(x + 11, h * 0.66), g.lineTo(x, h * 0.84); g.stroke();
  for (let k = 0; k < 5; k++) disc(g, '#d8d3c8', w * (0.17 + 0.165 * k), h * 0.73, w * 0.026, h * 0.055), disc(g, '#4a4644', w * (0.17 + 0.165 * k), h * 0.735, w * 0.013, h * 0.034);
  box(g, '#c2202c', 0, h * 0.85, w, h * 0.15); const r = dice(12); for (let x = 0; x < w * 0.42; x += 15) { const b = h * (0.04 + 0.09 * r()); box(g, '#1a1216', x, h - b, 13, b), box(g, '#eda23a', x + 4, h - b + 4, 3, 3); }
  says(g, 'VEGAS', w * 0.68, h * 0.928, w * 0.5, 'plain', h * 0.17, '#0e3f44', 800), says(g, 'VEGAS', w * 0.674, h * 0.92, w * 0.5, 'plain', h * 0.155, '#35b3ae', 800);
  for (const x of [0, 0.985]) box(g, '#c01d30', w * x, 0, w * 0.015, h); box(g, '#c01d30', 0, 0, w, h * 0.04); for (const x of [0.32, 0.6]) disc(g, '#f0c93a', w * x, h * 0.09, w * 0.02);
}
function sunset(g, w, h) {
  const f = g.createLinearGradient(0, 0, w * 0.15, h); f.addColorStop(0, '#5a2467'), f.addColorStop(0.35, '#d8453a'), f.addColorStop(0.7, '#f2a12e'), f.addColorStop(1, '#f3c03c'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  disc(g, '#f8d95a', w * 0.42, h * 0.62, h * 0.13); (g.fillStyle = '#2a1430'), g.beginPath(), g.moveTo(0, h), g.lineTo(0, h * 0.82), g.quadraticCurveTo(w * 0.2, h * 0.5, w * 0.42, h * 0.8), g.lineTo(w * 0.8, h * 0.76), g.lineTo(w, h), g.fill();
  (g.strokeStyle = '#1d1020'); for (const [x, y] of [[0.13, 0.28], [0.3, 0.16], [0.5, 0.32]]) { (g.lineWidth = 5), g.beginPath(), g.moveTo(w * x + 7, h * 0.85), g.lineTo(w * x, h * y), g.stroke(), (g.lineWidth = 4), g.beginPath(); for (let k = 0; k < 7; k++) { const a = Math.PI * (0.9 + 0.2 * k); g.moveTo(w * x, h * y), g.quadraticCurveTo(w * x + 18 * Math.cos(a), h * y + 18 * Math.sin(a) - 8, w * x + 32 * Math.cos(a), h * y + 26 * Math.sin(a) + 8); } g.stroke(); }
  box(g, '#5c2a78', w * 0.72, 0, w * 0.28, h); const r = dice(3); for (let k = 0; k < 30; k++) disc(g, ['#7a3a9a', '#46205f', '#a03a8c'][k % 3], w * (0.72 + 0.28 * r()), h * r(), 9, 16); box(g, '#c0398f', w * 0.79, h * 0.42, w * 0.14, h * 0.44), box(g, '#33203c', w * 0.81, h * 0.46, w * 0.1, h * 0.36), box(g, '#5c2a78', 0, h * 0.95, w, h * 0.05);
}
function welcome(g, w, h) {
  ground(g, w, h, '#a8405a'), box(g, '#2a1430', 0, h * 0.7, w, h * 0.3), disc(g, '#24303f', w / 2, h * 0.62, w * 0.5, h * 0.38), disc(g, '#e9ecec', w / 2, h * 0.62, w * 0.45, h * 0.32); for (let k = 0; k < 28; k++) disc(g, '#fff4c8', w * (0.5 + 0.475 * Math.cos(k * 0.2244)), h * (0.62 + 0.35 * Math.sin(k * 0.2244)), 3);
  [...'WELCOME'].forEach((c, k) => { disc(g, '#f4f1ea', w * (0.14 + 0.12 * k), h * 0.15, w * 0.054), says(g, c, w * (0.14 + 0.12 * k), h * 0.16, 20, 'plain', h * 0.15, '#c0283a'); });
  says(g, 'to Fabulous', w * 0.48, h * 0.45, w * 0.5, 'brush', h * 0.17, '#2d6da8'), says(g, 'LAS VEGAS', w * 0.5, h * 0.64, w * 0.74, 'plain', h * 0.23, '#c0283a', 800), says(g, 'AMERICAN CUISINE', w * 0.5, h * 0.82, w * 0.5, 'plain', h * 0.09, '#33506b');
}
function grill(g, w, h) { ground(g, w, h, '#a3182c'), (g.strokeStyle = '#d98a8f'), (g.lineWidth = 1.5), g.strokeRect(5, 5, w - 10, h - 10), says(g, 'ΨΗΣΤΑΡΙΑ - ΤΑΒΕΡΝΑ', w / 2, h * 0.25, w * 0.62, 'slab', h * 0.23, '#e2a9a4'), strokes(g, w * 0.22, h * 0.42, w * 0.58, h * 0.34, '#f0e9e4', 14), strokes(g, w * 0.33, h * 0.82, w * 0.36, h * 0.1, '#e8d5d0', 2); }
const panda = (g, w, h) => { ground(g, w, h, '#7b4a38'); for (let y = 8; y < h; y += 14) box(g, '#613729', 0, y, w, 2); for (const x of [0.32, 0.68]) disc(g, '#241a18', w * x, h * 0.28, w * 0.09); disc(g, '#e6ddd0', w / 2, h * 0.45, w * 0.24, h * 0.2); for (const x of [0.41, 0.59]) disc(g, '#241a18', w * x, h * 0.43, w * 0.055); disc(g, '#241a18', w / 2, h * 0.53, w * 0.03); strokes(g, w * 0.22, h * 0.76, w * 0.56, h * 0.1, '#d8c9b4', 3); };
const blueFrame = (g, w, h) => { ground(g, w, h, '#262b36'), box(g, '#7e93ad', w * 0.09, h * 0.06, w * 0.37, h * 0.88), box(g, '#8ca1ba', w * 0.54, h * 0.06, w * 0.37, h * 0.88); };

const HONEY = 0xddb36c, STRAW = 0xdfcf9f, RED = 0xa81c2e, PINE = 0x2f4a40;
const vegasHouse = {
  name: 'panormou-plakentias vegas', at: AT, seed: 4741, levels: 2, gf: 4.1, fh: 3.3, back: 0, first: 1, paint: STRAW, slab: [0.18, 0xd3a99a],
  ring: [[-24.7, -18.9, 2], [-12.5, -17.5, 0], [-13.1, -9.3, 1], [-26.1, -9.9, 0]],
  frames: { S: { wall: 2 } }, worn: 0.25,
  storeys: { 0: [[12.2, 'blind']], 2: [[7.85, 'blind'], [13.1, 'blind', { tint: HONEY }]] },
  plain: [['S', 0, 7.85, -0.8, 4.1, 0, STRAW], ['S', 7.85, null, -0.8, 4.1, 0, HONEY]],
  panes: [['S', 8.2, 10.1, 1.1, 2.95, 0.05, SHOP, CAFE], ['S', 10.25, 11.3, 0, 2.95, 0.05, SHOP, CAFE], ['S', 11.4, 12.9, 0.7, 2.95, 0.05, SHOP, CAFE], ['S', 7.7, 12.9, 8.05, 9.3, -0.46, BIG, CAFE, 6]],
  boxes: [
    ['S', 2, 2.1, -0.4, 4, 0, 1.38, RED], ['S', 7.8, 7.9, -0.4, 4, 0, 1.38, RED], ['S', 1.7, 8.05, 4, 4.12, 0, 1.75, 0x8d8f8c], ['S', 2, 7.9, -0.6, 0.02, 0, 1.38, 0x5a1a20],
    ['S', 8.05, 13, 3.5, 3.56, 0, 1.36, 0x9aa39c], ['S', 8.2, 10.1, -0.4, 1.08, 0, 0.1, PINE], ...[8.1, 10.15].map((u) => ['S', u, u + 0.08, -0.4, 3.5, 1.25, 1.34, PINE]),
    ['S', 10.4, 13, 3.68, 3.86, 0, 0.95, 0xd9cdb4], ['S', 0, 13, 7.2, 7.4, 0, 0.4, 0xd3a99a], ['S', 0, 13, 7.4, 7.9, -0.2, 0.02, 0xd9c79c],
    ['S', 7.6, 13, 7.4, 9.4, -4, -0.5, 0x4c5862], ['S', 7.4, 13, 9.4, 9.55, -4.1, -0.2, 0x3b4046], ['S', 0, 2, 9.1, 9.25, -3.5, 0, 0x75614c], ['S', 0.1, 0.22, 7.9, 9.1, -0.15, -0.03, 0x75614c], ['S', 1.8, 1.92, 7.9, 9.1, -0.15, -0.03, 0x75614c],
    ['S', 12.3, 13, 5.75, 6.25, 0.03, 0.25, 0x2a2826], ['S', 7.86, 7.96, 0, 7.2, 0, 0.1, 0xb9a88c],
  ],
  rails: [['S', 10.45, 12.95, 3.86, 0.85, 0.9, 'bars', 0x5c625c], ['S', 8.3, 13.1, 0, 0.95, 2.3, 'bars', 0x8b8f8c]],
  boards: [
    ['S', 2, 7.9, 0, 4, 1.42, 'panormou-plakentias vegas', 0.2], ['S', 2, 7.85, 4.13, 7.2, 0.04, 'panormou-plakentias sunset', 0.12], ['S', 3.8, 6.1, 4.45, 5.75, 0.3, 'panormou-plakentias welcome', 0.55],
    ['S', 0.3, 1.2, 3, 3.9, 0.08, 'panormou-plakentias panda'], ['S', 0.4, 1.25, 0.1, 2.75, 0.05, 'panormou-plakentias black'], ['S', 0.4, 1.2, 4.6, 6.1, 0.05, 'panormou-plakentias blue'],
    ['S', 8.4, 9.5, 4.55, 5.85, 0.05, 'panormou-plakentias blue'], ['S', 10.9, 12, 3.9, 5.95, 0.05, 'panormou-plakentias blue'], ['S', 10.5, 12.98, 3.72, 4.42, 0.99, 'panormou-plakentias grill', 0.4], ['S', 8.05, 13, 3, 3.5, 1.38, 'panormou-plakentias trusses'], ['S', 10.3, 11.7, 2.85, 3.4, 1.42, 'panormou-plakentias grill', 0.3],
  ],
  pictures: {
    'panormou-plakentias vegas': [470, 319, vegas], 'panormou-plakentias sunset': [440, 231, sunset], 'panormou-plakentias welcome': [260, 147, welcome], 'panormou-plakentias grill': [300, 85, grill], 'panormou-plakentias panda': [100, 100, panda],
    'panormou-plakentias black': [80, 200, plainDoor('#1f2023')], 'panormou-plakentias blue': [80, 110, blueFrame], 'panormou-plakentias trusses': [495, 50, truss],
  },
  street: [['clear', 'S', 6.5, 2.5, 7.5, 'tree']],
  glows: [['S', 5, 2, 3.4, 3, 2.2, 1.1], ['S', 10.6, 1.4, 3, 2.6, 2, 1]],
};

const stripes = (g, w, h) => { ground(g, w, h, '#e6d6bd'); for (let k = 0; k < 11; k++) box(g, k % 3 ? '#4c4d55' : '#77777f', (w * (k + 0.25)) / 11, 0, w / 19, h); };
const barato = (g, w, h) => { ground(g, w, h, '#dcd8cf'), says(g, 'BARATO', w / 2, h * 0.2, w * 0.86, 'hand', h * 0.13, '#2b2726'), says(g, 'specialty coffee', w / 2, h * 0.31, w * 0.84, 'plain', h * 0.055, '#3a3533', 400), box(g, '#6b3f30', 0, h * 0.55, w, h * 0.025); };
const toLet = (lines) => plate(210, 105, '#e4dcd4', [['ΕΝΟΙΚΙΑΖΕΤΑΙ', 0.3, 'plain', 27, '#b98a5a'], ['ΠΩΛΕΙΤΑΙ', 0.66, 'plain', 27, '#b98a5a']].slice(0, lines));

const PINK = 0xcb9f94, PALE = 0xb9bab8, APRICOT = 0xd39468;
const pink = {
  name: 'panormou-plakentias pink', at: AT, seed: 11407, levels: 2, gf: 4.1, fh: 3.3, back: 0, first: 1, paint: PINK, slab: [0.2, PALE],
  ring: [[2.2, 31.8, 2], [9, 14.1, 1], [10.7, 14.6, 2], [11.7, 12.4, 1], [19.4, 13.3, 1], [11.7, 35.3, 0]],
  frames: { R: { wall: 1 }, Q: { wall: 2 }, B: { wall: 3 }, L: { wall: 4 } }, worn: 0.3,
  storeys: { 0: [[18.88, 'blind']], 1: [[1.73, 'blind', { tint: APRICOT }]], 2: [[2.46, 'blind']], 3: [[7.75, 'blind']], 4: [[23.26, 'blind']] },
  plain: [['R', 0, null, -0.8, 4.1, 0, APRICOT], ['B', 0, null, -0.8, 4.1, 0, 0xc2958b], ['L', 0, null, -0.8, 4.1, 0, 0xc2958b]],
  panes: [['Q', 0.45, 0.85, 4.8, 6, 0.04, WINDOW, 0, 1, 1], ['Q', 1.5, 1.9, 4.8, 6, 0.04, WINDOW, 0, 1, 1], ['B', 0.15, 1.75, 0.7, 2.75, 0.05, SHOP, CAFE], ['L', 20.6, 22.9, 0.7, 2.75, 0.05, SHOP, CAFE]],
  boxes: [
    ['B', -0.35, 7.95, 7.1, 7.4, 0, 0.4, PALE], ['L', 0, 23.5, 7.11, 7.39, 0, 0.38, PALE], ['B', 0, 7.75, 7.4, 8.5, -0.2, 0.02, PINK], ['L', 0, 23.26, 7.4, 8.49, -0.2, 0.01, PINK], ['B', 4.7, 7.7, 8.5, 10.2, -3, -0.02, PINK],
    // The low shop between the two houses comes forward to their line, which the map leaves open.
    ['R', -0.95, 2.6, -0.8, 3.05, 0, 1.95, APRICOT], ['R', -1, 2.6, 3.05, 3.2, 0, 2.2, 0x8f5a44],
  ],
  cloths: [['B', -0.5, 4.7, 3.75, 1.7, 0.7, 0xe6d6bd]],
  boards: [
    ['B', -0.5, 4.7, 3.1, 3.72, 0, 'panormou-plakentias stripes', 0, 'cloth'], ['B', 1.85, 2.9, 0, 2.75, 0.05, 'panormou-plakentias wine'], ['B', 2.95, 4.15, 0, 2.95, 0.06, 'panormou-plakentias barato', 0.12], ['B', 4.2, 5.3, 0, 3.05, 0.05, 'panormou-plakentias wine'],
    ['B', 5.45, 7.15, 0.3, 2.25, 0.06, 'panormou-plakentias wall'], ['B', 5.45, 7.15, 2.25, 3, 0.07, 'panormou-plakentias let'], ['B', 2.65, 4.5, 4.6, 5.45, 0.08, 'panormou-plakentias let'],
    ['B', 1.35, 2.65, 4.75, 6.75, 0.05, 'panormou-plakentias ajar'], ['B', 4.5, 5.6, 4.75, 6.75, 0.05, 'panormou-plakentias brown'], ...louvres('L', 'panormou-plakentias brown', [4, 10, 16, 20.5], 1.1, 4.75, 6.75), ['R', -0.8, 2.1, 0, 2.7, 1.98, 'panormou-plakentias roller'],
  ],
  pictures: {
    'panormou-plakentias stripes': [400, 60, stripes], 'panormou-plakentias barato': [150, 330, barato], 'panormou-plakentias wine': [80, 200, plainDoor('#471a1f')], 'panormou-plakentias wall': [190, 215, bills('#8a4a52', 0.02)], 'panormou-plakentias let': toLet(2),
    'panormou-plakentias ajar': [110, 170, (g, w, h) => { ground(g, w, h, '#17171a'); shutter('#8d8379', '#544d47', 1)(g, w * 0.2, h), g.save(), g.translate(w * 0.8, 0), shutter('#8d8379', '#544d47', 1)(g, w * 0.2, h), g.restore(); }],
    'panormou-plakentias brown': [90, 170, shutter('#5f3a38', '#3a2122', 2)], 'panormou-plakentias roller': [150, 140, roller('#9b9a9c', '#737276', true)],
  },
  street: [['clear', 'B', 4, 3, 5, 'tree']],
  glows: [['B', 2, 1.4, 3, 2.6, 2, 1]],
};

function taverna(g, w, h) {
  ground(g, w, h, '#1d1b2b'), says(g, 'το Αδιαχώρητο', w * 0.54, h * 0.38, w * 0.78, 'slab', h * 0.36, '#d9c48c'), says(g, 'μουσικό μεζεδοπωλείο', w * 0.61, h * 0.74, w * 0.62, 'slab', h * 0.2, '#b98f52');
  (g.strokeStyle = '#cdb77c'), (g.lineWidth = 1.5), g.beginPath(); for (let k = 0; k < 5; k++) g.moveTo(w * 0.04, h * (0.62 + 0.06 * k)), g.quadraticCurveTo(w * 0.14, h * (0.84 + 0.03 * k), w * 0.29, h * (0.54 + 0.05 * k)); g.stroke();
  for (const [x, y] of [[0.08, 0.76], [0.14, 0.82], [0.2, 0.72]]) disc(g, '#e6d49c', w * x, h * y, 5, 4), box(g, '#e6d49c', w * x + 3, h * y - 20, 2, 20);
}
const vent = (g, w, h) => { ground(g, w, h, '#d5d3cf'); for (let y = 4; y < h - 3; y += 8) box(g, '#77777a', 4, y, w - 8, 4); };

const ROSE = 0xa3707e, CHAIR = [0xd9cf9a, 0x8fb8b0, 0xd8d2c4];
const tavernaHouse = {
  name: 'panormou-plakentias taverna', at: AT, seed: 4753, levels: 2, gf: 4.2, fh: 3.8, back: 0, first: 1, paint: ROSE, slab: [0.16, 0x94566c],
  ring: [[30.5, -32.4, 2], [37.8, -27, 0], [31, -17.86, 1], [25, -9.8, 1], [17.6, -15.3, 1]],
  frames: { E: { wall: 2 }, F: { wall: 3 }, P: { wall: 4 } }, worn: 0.2,
  storeys: { 0: [[9.08, 'blind']], 2: [[10.05, 'blind', { tint: 0xe4e2dc }]], 3: [[9.22, 'blind']], 4: [[21.42, 'blind']] },
  plain: [['E', 0, null, -0.8, 4.2, 0, 0xe4e2dc], ['F', 0, null, -0.8, 4.2, 0, ROSE], ['P', 0, null, -0.8, 4.2, 0, ROSE]],
  panes: [['F', 1.2, 3.4, 0, 2.5, 0.05, SHOP, CAFE, 2], ['E', 1.5, 2.4, 4.3, 5.7, 0.04, WINDOW, 0, 1, 1], ['P', 18.6, 19.3, 4.6, 5.7, 0.04, WINDOW, 0, 1, 1]],
  boxes: [
    ['F', 7.3, 7.38, 5.2, 5.28, 0, 0.7, 0x2a2628],
    ...[1.2, 3.8, 6.4].flatMap((u, k) => [['F', u, u + 0.8, 0.7, 0.75, 1, 1.8, 0x7fb0ad], ['F', u + 0.36, u + 0.44, -0.2, 0.7, 1.36, 1.44, 0x4a4038], ...[u - 0.55, u + 0.95].flatMap((a, j) => [['F', a, a + 0.4, -0.2, 0.45, 1.2, 1.6, CHAIR[(k + j) % 3]], ['F', j ? a + 0.35 : a, j ? a + 0.4 : a + 0.05, 0.45, 0.95, 1.2, 1.6, CHAIR[(k + j) % 3]]])]),
  ],
  cloths: [['F', 0.8, 5, 3.15, 1.3, 0.4, 0x6b3a35]],
  rails: [['F', -0.5, 9.6, 0, 0.95, 3.4, 'bars', 0x2c3a35]],
  boards: [['F', 0.4, 8.5, 5.9, 7.75, 0.08, 'panormou-plakentias taverna', 0.3], ['E', 0.4, 3, 6.5, 7.5, 0.06, 'panormou-plakentias vent'], ['P', 20.1, 20.9, 3.2, 4.4, 0.08, 'panormou-plakentias slate']],
  pictures: { 'panormou-plakentias taverna': [600, 137, taverna], 'panormou-plakentias vent': [130, 50, vent], 'panormou-plakentias slate': [60, 90, (g, w, h) => { ground(g, w, h, '#1d1b2b'), strokes(g, w * 0.15, h * 0.4, w * 0.7, h * 0.14, '#d9c48c', 4); }] },
  street: [
    ['clear', 'F', 5, 3, 6, 'tree'], ['clear', 'P', 22.1, 2, 1.5, 'tree'], ['mulberry', 'F', 1.6, 1.9, 0.7], ['mulberry', 'F', 6.6, 2.4, 0.7], ['mulberry', 'F', 8.8, 2.3, 0.7], ['palm', 'E', 4, 3.2, 1.1],
  ],
  glows: [['F', 3, 1.4, 3, 2.6, 2, 0.9]],
};

const pavilion = {
  name: 'panormou-plakentias pavilion', at: AT, seed: 4758, levels: 1, gf: 3.4, fh: 3, back: 0, first: 1, paint: 0x4a403c, slab: [0.16, 0x4a403c],
  ring: [[37.8, -27, 2], [42.6, -23.9, 2], [38.5, -4.9, 1], [29, -5.6, 1], [33.2, -15.5, 1], [31, -17.9, 0]],
  frames: { S: { wall: 2 }, W: { wall: 3 } }, storeys: {},
  plain: [['S', 0, null, -0.8, 3.4, 0, 0x2b2726], ['W', 0, null, -0.8, 3.4, 0, 0x2b2726]],
  panes: [['S', 0.3, 9.2, 0.6, 2.75, 0.05, SHOP, CAFE, 5], ['W', 0.4, 10.4, 0.6, 2.75, 0.05, SHOP, CAFE, 5]],
  boxes: [['S', -0.5, 9.52, 2.95, 3.4, 0, 0.6, 0x5a4c46], ['W', 0, 11.2, 2.96, 3.39, 0, 0.58, 0x5a4c46], ['S', 0.3, 9.2, 2.76, 2.9, 0.02, 0.12, 0xb3262c], ['W', 0.4, 10.4, 2.77, 2.89, 0.02, 0.11, 0xb3262c]],
  rails: [['S', 0, 9.5, 0, 0.95, 3.4, 'bars', 0x2c3a35]],
  boards: [['S', 1, 3.2, 3.02, 3.32, 0.63, 'panormou-plakentias band', 0.2]],
  pictures: { 'panormou-plakentias band': [200, 27, (g, w, h) => { ground(g, w, h, '#5a4c46'), strokes(g, w * 0.08, h * 0.2, w * 0.84, h * 0.6, '#d8cdbd', 7); }] },
  street: [['clear', 'S', 4.7, 2, 5, 'tree'], ['mulberry', 'S', 1.2, 1.9, 0.9], ['mulberry', 'S', 3.2, 2, 0.95], ['mulberry', 'S', 5.4, 2, 0.95], ['mulberry', 'S', 7.8, 2, 0.95], ['mulberry', 'W', 9.4, 1, 0.8]],
  glows: [['S', 4.7, 1.4, 3.4, 4, 2, 1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '28_19': { 11401: grey, 4735: cream, 4741: vegasHouse, 11407: pink, 4753: tavernaHouse }, '29_19': { 4758: pavilion } };
