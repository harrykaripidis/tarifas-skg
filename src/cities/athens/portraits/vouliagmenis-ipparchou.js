// Βουλιαγμένης with Ιππάρχου. Measured on Mapillary 540756584401720, 639119940954820 and 171079072123166 (July 2022), 701545074413542, 278494021156386, 108513991751499 and 3157311031255645 (February 2022).
// The filling station has no house in the map, so it hangs on the frames of the parking house across Ιππάρχου.
import { BIG, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [-54, 1600];
const slats = (col, dark, step = 7) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += step) g.fillRect(0, y, w, 2); };
const strokes = (g, x, y, w, col, n = 7) => { (g.fillStyle = col); for (let k = 0; k < n; k++) g.fillRect(x + (w * k) / n, y, (w / n) * 0.7, 4); };
const diamond = (g, x, y, r, col) => { (g.fillStyle = col), g.beginPath(), g.moveTo(x, y - r), g.lineTo(x + r, y), g.lineTo(x, y + r), g.lineTo(x - r, y), g.fill(); };
const sun = (g, x, y, r) => { for (const [f, col] of [[1, '#1f9a3c'], [0.78, '#8cc63f'], [0.55, '#f6e532'], [0.3, '#fffbe0']]) { (g.fillStyle = col), g.beginPath(); for (let k = 0; k < 36; k++) { const a = (k * Math.PI) / 18, q = r * f * (k % 2 ? 0.8 : 1); g.lineTo(x + q * Math.cos(a), y + q * Math.sin(a)); } g.fill(); } };

const GREY = 0x686e7a, BLUE = 0x5a6478, STONE = 0xc9c3b4;
const band = (name, line) => (g, w, h) => {
  ground(g, w, h, '#1b1b1e'), (g.fillStyle = '#c4202f'), g.fillRect(0, 0, h * 1.35, h), diamond(g, h * 0.67, h * 0.5, h * 0.33, '#f3e9e9'), diamond(g, h * 0.67, h * 0.5, h * 0.14, '#c4202f');
  if (name) says(g, name, h * 1.4 + (w - h * 1.4) / 2, h * 0.52, w - h * 1.7, 'plain', h * 0.62, '#f2f2f2');
  else says(g, line, h * 1.4 + (w - h * 1.4) / 2, h * 0.32, w - h * 1.7, 'plain', h * 0.34, '#e4e4e4'), strokes(g, h * 1.6, h * 0.68, w - h * 1.9, '#bdbdbd');
};
function brands(g, w, h) {
  ground(g, w, h, '#eceef0');
  for (const [x, y, dark] of [[0, 0, 1], [1, 0, 0], [0, 1, 0], [1, 1, 1]]) {
    if (dark) (g.fillStyle = '#1d2a6b'), g.fillRect((x * w) / 2 + 2, (y * h) / 2 + 2, w / 2 - 4, h / 2 - 4);
    says(g, dark ? 'Villeroy & Boch' : 'PORCELANOSA', w * (0.25 + x / 2), h * (0.27 + y / 2), w * 0.43, dark ? 'slab' : 'plain', h * 0.15, dark ? '#f1f1f6' : '#3a3c40');
  }
}
const poster = (g, w, h) => { ground(g, w, h, '#23262a'); (g.fillStyle = '#4c9a3a'), g.fillRect(w * 0.12, h * 0.12, w * 0.76, h * 0.3), (g.fillStyle = '#b9d7a0'), g.fillRect(w * 0.3, h * 0.2, w * 0.35, h * 0.14); for (let k = 0; k < 5; k++) strokes(g, w * 0.15, h * (0.52 + 0.06 * k), w * 0.6, '#c8c8c8', 5); diamond(g, w * 0.5, h * 0.9, w * 0.1, '#c4202f'); };
const F1 = 5.5, FH = 3.05;

const house = {
  name: 'vouliagmenis-ipparchou neo', at: AT, seed: 18663, levels: 4, gf: F1, fh: FH, back: 1, first: 1, sun: false, paint: GREY, slab: [0.2, BLUE], flats: { rail: 'wall', iron: BLUE, cloth: false },
  ring: [[20.1, 5.6, 2], [16.3, 6, 2], [16.7, 12.3, 2], [21.7, 12.2, 0], [22.1, 15.6, 1], [5.5, 16.8, 1], [5.5, 4.9, 1], [11.3, 4.1, 1], [11.3, 0.2, 1], [18.6, -0.6, 0]],
  frames: { S: { wall: 4 }, W: { wall: 5 }, T: { wall: 6 }, K: { wall: 7 }, I: { wall: 8 }, A: { wall: 5, from: [-0.45, -3.4], to: [11.65, -3.4] } },
  storeys: { 4: [[7.6, 'blind'], [16.66, 'flats']], 5: [[11.9, 'blind']], 6: [[5.86, 'blind']], 7: [[3.9, 'blind']], 8: [[7.35, 'flats']] },
  plain: [['S', 3.41, null, -0.8, F1, 0, 0x6c7078], ['T', 0, 2.45, -0.8, F1, 0, GREY], ['K', 0, null, -0.8, F1, 0, 0x3b3d42], ['I', 0, null, -0.8, F1, 0, 0x70757f], ['A', 0, null, -0.8, F1, 0, 0x4a4d53]],
  panes: [
    ['A', 0.4, 3.8, 0.35, 2.9, 0.05, BIG, SMALL, 2], ['A', 4.3, 7.7, 0.35, 2.9, 0.05, BIG, SMALL, 2], ['A', 8.2, 11.7, 0.1, 2.9, 0.05, BIG, SMALL, 2], ['A', 0.4, 11.7, 3.75, 5.1, 0.05, BIG, SMALL, 6],
    ['S', 3.8, 8, 0.3, 2.9, 0.05, BIG, SMALL, 2], ['S', 3.8, 8, 3.75, 5.2, 0.05, BIG, SMALL, 2], ['K', 0.2, 3.6, 0.3, 2.9, 0.05, BIG, SMALL, 2], ['K', 0.2, 3.6, 3.75, 5.2, 0.05, BIG, SMALL, 2],
    ['I', 1, 2.4, 0, 2.6, 0.05, DOOR], ['I', 3, 6.6, 0.4, 2.7, 0.05, BIG, OFFICE, 2],
    ...[0, 1].flatMap((k) => { const y = F1 + FH * k; return [['W', 0.5, 3.9, y + 0.4, y + 2.55, 0.04, BIG, OFFICE, 4, k + 1], ['W', 4.4, 7.9, y + 0.4, y + 2.55, 0.04, BIG, OFFICE, 4, k + 1], ['W', 8.7, 11.5, y + 1, y + 2.6, 0.04, BIG, OFFICE, 2, k + 1]]; }),
    ['W', 0.9, 3.9, F1 + 2 * FH + 0.1, F1 + 3 * FH - 0.6, -0.36, BIG, OFFICE, 2, 3], ['W', 4.8, 7.6, F1 + 2 * FH + 0.1, F1 + 3 * FH - 0.6, -0.36, BIG, OFFICE, 2, 3],
    ['S', 0.8, 6.8, F1 + FH + 1, F1 + FH + 2.6, 0.04, BIG, OFFICE, 3, 2],
  ],
  boxes: [
    ...[0, 3.9, 7.9, 11.36].map((u) => ['W', u, u + 0.5, -0.8, F1, -0.5, 0, GREY]), ['S', 3.41, 3.75, -0.8, F1, 0, 0.12, GREY], ['S', 8.05, 8.5, -0.8, F1, 0, 0.12, GREY],
    ['W', 0, 11.86, 5.05, F1, -0.4, 0, GREY], ['T', 2.5, 5.3, 5.05, F1, -0.4, 0, GREY], ['S', 0.5, 3.4, 5.05, F1, -0.4, 0, GREY],
    ...[0, 1, 2].flatMap((k) => { const y = F1 + FH * k; return [['W', 0.02, 8.35, y - 0.3, y + 0.42, 0, 1.15, BLUE], ['W', 0.02, 8.35, y + 0.6, y + 0.95, 1.03, 1.15, BLUE], ['W', 0.02, 8.35, y + 0.42, y + 0.6, 1.05, 1.1, 0x3f444e], ...[0.02, 2.75, 5.5, 8.05].map((u) => ['W', u, u + 0.3, y + 0.42, y + 0.6, 1.02, 1.14, BLUE])]; }),
    ['W', 8.35, 11.86, F1 + 2 * FH, F1 + 2 * FH + 0.8, -0.2, 0.03, BLUE], ['S', 0, 7.6, F1 + 2 * FH, F1 + 2 * FH + 0.79, -0.2, 0.03, BLUE],
    ['W', 0.3, 8.2, F1 + 2 * FH, F1 + 3 * FH - 0.1, -2.6, -0.4, 0xcfd0ce], ['W', 0, 8.35, F1 + 3 * FH - 0.1, F1 + 3 * FH + 0.5, -2.7, 0.5, BLUE],
    ['K', 0, 3.88, F1, F1 + 3 * FH + 0.3, -2.4, 0.07, STONE],
  ],
  floors: [['W', [[0, 0], [11.86, 0], [11.65, -3.45], [-0.45, -3.45]], F1 - 0.02, false, 0x7a7e86]],
  rails: [['W', 0.6, 5.2, -0.1, 0.95, 4, 'bars', 0x2c2b2a], ['W', 6.4, 11.2, -0.1, 0.95, 4, 'bars', 0x2c2b2a]],
  boards: [
    ['A', 0.3, 3.9, 3, 3.65, 0.09, 'works', 0.35], ['A', 4.2, 7.8, 3, 3.65, 0.09, 'bath', 0.35], ['A', 8.1, 11.8, 3, 3.65, 0.09, 'neo', 0.45], ['S', 3.8, 8, 3, 3.65, 0.09, 'neo', 0.45], ['K', 0.15, 3.65, 3, 3.65, 0.09, 'works', 0.35],
    ['S', 1, 6.4, 6.3, 8.2, 0.05, 'brands'], ['T', 0.8, 5.2, 5.9, 11.2, 0.06, 'poster'], ['K', 0.02, 3.86, F1 + 0.02, F1 + 3 * FH + 0.25, 0.1, 'stone'],
    ...[1.1, 3.3, 5.5, 7.4].map((u) => ['W', u, u + 0.5, F1 - 0.2, F1 + 0.3, 1.18, 'mark']),
  ],
  pictures: { neo: [410, 72, band('Νέο Σπίτι')], works: [380, 68, band('', 'Ανακαινίσεις')], bath: [380, 68, band('', 'Είδη Υγιεινής')], brands: [430, 152, brands], poster: [200, 240, poster], stone: [120, 300, slats('#cdc7b8', '#a39c8c', 12)], mark: [40, 40, (g, w, h) => { ground(g, w, h, '#5a6478'), diamond(g, w / 2, h / 2, w * 0.46, '#c4202f'), diamond(g, w / 2, h / 2, w * 0.18, '#f0e4e4'); }] },
  glows: [['A', 6, 1.2, 3.4, 5, 2, 1.2]],
  street: [['clear', 'I', 11.1, 9.9, 1.5, 'tree'], ['mulberry', 'W', 0.6, 3.2, 0.6], ['mulberry', 'W', 5.8, 3.2, 0.6]],
};

const ORANGE = 0xc9573c, SLATE = 0x4a4c5a, PALE = 0xc4bfb4;
const harley = {
  name: 'vouliagmenis-ipparchou orange', at: AT, seed: 17541, levels: 4, gf: 3.8, fh: 3.05, back: 0, first: 1, sun: true, paint: PALE, slab: [0.2, 0xb5b0a5], worn: 0.35, flats: { rail: 'bars', iron: 0xa9a69e, cloth: 0x1f6f5a, stripes: false },
  ring: [[19.5, -19.1, 2], [19.2, -17.3, 2], [23.4, -18, 0], [25.7, -10.4, 1], [10.4, -6.6, 1], [4.8, -12.2, 1], [4.8, -18.8, 0]],
  frames: { E: { wall: 3 }, C: { wall: 4 }, V: { wall: 5 } },
  storeys: { 3: [[15.76, 'flats']], 4: [[7.92, 'flats']], 5: [[6.6, 'flats']] },
  plain: [['C', 0, null, -0.8, 3.8, 0, 0x37383c], ['V', 0, null, -0.8, 3.8, 0, 0x3d3e42], ['E', 0, null, -0.8, 3.8, 0, 0x8f8a80, 0.6]],
  panes: [['C', 4.5, 6.9, 0.3, 2.85, 0.05, SHOP, SMALL], ['C', 2.8, 4.2, 0.1, 2.85, 0.05, SHOP, SMALL], ['C', 0.6, 2.1, 0.1, 2.85, 0.05, BIG, SMALL], ['V', 0.6, 5.9, 0.1, 2.8, 0.05, BIG, SMALL, 3], ['E', 5, 6.2, 0, 2.4, 0.05, DOOR], ...[2.2, 8, 11.6].map((u) => ['E', u, u + 1.2, 1.5, 2.6, 0.04, WINDOW, 0, 1, 1])],
  boxes: [
    ['C', 0, 7.92, 3.4, 3.78, 0, 0.32, ORANGE], ['V', 0, 6.6, 3.4, 3.78, 0, 0.32, ORANGE], ['E', 0, 0.9, 1.5, 3.78, 0, 0.1, ORANGE], ['E', 0, 0.9, -0.8, 1.5, 0, 0.1, SLATE],
    ...[['C', 0, 0.45], ['C', 2.2, 2.65], ['C', 7, 7.92], ['V', 0, 0.45], ['V', 6.1, 6.6]].flatMap(([f, a, z]) => [[f, a, z, 1.5, 3.4, 0, 0.3, ORANGE], [f, a, z, -0.8, 1.5, 0, 0.3, SLATE]]),
    ['V', 0.7, 1.5, 2.85, 3.35, 0, 0.3, 0xd2d2cc], ['V', 1.8, 2.6, 2.85, 3.35, 0, 0.3, 0xd2d2cc],
  ],
  cloths: [['C', 4.6, 7.7, 6.75, 1.5, 1.3, 0x1c6e58], ['C', 0.5, 4.2, 9.8, 1.5, 1.2, 0x1c6e58], ['C', 0.5, 4.2, 12.85, 1.5, 1.2, 0x1c7a60], ['V', 1, 5.8, 9.8, 1.5, 1, 0x1f735c]],
  rails: [['C', -1, 2.4, -0.1, 0.95, 4.4, 'bars', 0x2c2b2a]],
  boards: [['C', 2.7, 6.95, 2.9, 3.36, 0.1, 'harley']],
  pictures: { harley: [440, 48, (g, w, h) => { ground(g, w, h, '#45464a'), strokes(g, w * 0.04, h * 0.45, w * 0.3, '#75767a', 5), says(g, 'HARLEY-DAVIDSON', w * 0.71, h * 0.54, w * 0.52, 'slab', h * 0.62, '#a9aaac'); }] },
  street: [['clear', 'C', 3.3, 0.9, 1.5, 'tree'], ...[3.4, 4.4, 5.4, 6.4].map((u) => ['bollard', 'C', u, 1.9])],
};

const CREAM = 0xd6d0c2, WHITE = 0xe2e0d8, RED = 0xc01f35;
const ultimate = (g, w, h) => { ground(g, w, h, '#6e8f86'); (g.fillStyle = '#3f7f8f'), g.fillRect(0, h * 0.58, w, h * 0.42), (g.fillStyle = '#d3d04a'), g.beginPath(), g.moveTo(w * 0.05, h * 0.62), g.lineTo(w * 0.95, h * 0.2), g.lineTo(w * 0.8, h * 0.62), g.fill(), says(g, 'ultimate', w * 0.42, h * 0.36, w * 0.66, 'plain', h * 0.28, '#eef3e8'); };
const header = (text) => (g, w, h) => { ground(g, w, h, '#1f5a44'), sun(g, h * 0.6, h * 0.5, h * 0.36), says(g, text, w * 0.5, h * 0.54, w * 0.55, 'plain', h * 0.55, '#a9c9b4'); };
function bp(g, w, h) { ground(g, w, h, '#2fae4e'), (g.fillStyle = '#eef2ea'), g.fillRect(w * 0.06, h * 0.05, w * 0.88, h * 0.73), says(g, 'bp', w * 0.75, h * 0.13, w * 0.3, 'plain', h * 0.13, '#1f8a3c'), sun(g, w * 0.5, h * 0.46, w * 0.33), says(g, 'PARKING', w * 0.5, h * 0.89, w * 0.86, 'plain', h * 0.13, '#f4ea4a'); }
const fascia = (name) => (g, w, h) => { ground(g, w, h, '#c01f35'); (g.fillStyle = '#e8e6e4'), g.beginPath(), g.moveTo(0, 0), g.lineTo(w * 0.42, 0), g.bezierCurveTo(w * 0.36, h * 0.5, w * 0.3, h * 0.3, w * 0.24, h * 0.62), g.lineTo(0, h * 0.62), g.fill(); if (name) says(g, 'EKO', w * 0.14, h * 0.33, w * 0.2, 'plain', h * 0.5, '#23366f', 800); };

// Nothing may stand further than 20 m from the house it hangs on (portrait.test.js), so the station is cut short to the south.
const parking = {
  name: 'vouliagmenis-ipparchou parking', at: AT, seed: 21516, levels: 6, gf: 4.6, fh: 3.05, back: 1, first: 1, sun: true, paint: CREAM, slab: [0.25, 0xcbc6ba], flats: { rail: 'bars', iron: 0xe6e4dc, cloth: 0x2a7560, stripes: false },
  ring: [[-41.9, -5.2, 2], [-36, -7, 2], [-38, -13.2, 2], [-46.9, -13.9, 1], [-46.2, -24.2, 0], [-26.2, -23.4, 2], [-26.9, -14.9, 2], [-20.3, -14.9, 2], [-19.8, -24.2, 0], [-9.7, -24.1, 1], [-9.8, -3.8, 1], [-11.9, -3.8, 1], [-11.6, -0.3, 1], [-38.3, 6.9, 0]],
  frames: {
    P: { wall: 9 }, B: { wall: 10 }, Q: { wall: 11 }, I: { wall: 12 }, back: { wall: 3 },
    west: { wall: 12, from: [26.6, 0.3], to: [26.6, 1.9] }, east: { wall: 12, from: [26.75, 1.9], to: [26.75, 0.3] },
    G: { wall: 9, from: [-21.3, -0.9], to: [-13.4, -0.9] }, GN: { wall: 9, from: [-13.4, -0.9], to: [-13.4, -7.4] }, M: { wall: 9, from: [-21.3, -7.4], to: [-16.4, -7.4] }, MN: { wall: 9, from: [-16.4, -7.4], to: [-16.4, -9.6] },
  },
  storeys: { 9: [[1.6, 'blind'], [10.8, 'flats'], [20.32, 'flats']], 10: [[2.12, 'blind']], 11: [[3.54, 'blind']], 12: [[2, 'blind'], ...[10.4, 19, 27.7].map((to) => [to, 'flats', { cloth: 0xc9c5ba }])] },
  plain: [['P', 0, null, -0.8, 4.6, 0, 0x57554f], ['B', 0, null, -0.8, 4.6, 0, WHITE], ['Q', 0, null, -0.8, 4.6, 0, WHITE], ['I', 0, null, -0.8, 4.6, 0, WHITE], ['back', 0, null, -0.8, 4.6, 0, CREAM]],
  panes: [['I', 9.4, 11.2, 0, 2.6, 0.05, DOOR], ['I', 11.7, 12.5, 0, 2.5, 0.05, DOOR]],
  boxes: [
    ...[0, 5, 9.4].map((u) => ['P', u, u + 0.9, -0.8, 4.6, 0, 0.3, 0xcfcbc0]), ['P', 13.6, 20.3, -0.8, 4.6, 0, 0.2, 0xaaa69c],
    ['P', 1.6, 20.3, 4.35, 5.25, 0.3, 1.35, WHITE], ['I', 0, 27.66, 19.6, 19.85, 0, 0.3, 0xcbc6ba],
    ['west', 0, 1.6, 2.7, 4.5, -0.13, 0, 0x2fae4e], ['west', -0.3, 0, 3.4, 3.6, -0.1, -0.04, 0x66686a],
    ['G', 0, 7.9, 4, 5.1, -6.5, 0, RED], ['G', 0.1, 7.8, 3.9, 4, -6.4, -0.1, 0xd9d9d6],
    ...[1.9, 6].flatMap((u) => [['G', u, u + 0.4, -0.3, 3.95, -3.2, -2.8, 0x4a4c50], ['G', u - 1.5, u - 0.6, 0, 1.9, -3.3, -2.7, RED], ['G', u - 1.45, u - 0.65, 0.6, 1.5, -2.7, -2.66, 0x24262a], ['G', u - 1.8, u + 0.9, -0.3, 0.15, -3.6, -2.4, 0xa9a69e]]),
    ['M', 0, 4.9, -0.4, 3.85, -2.2, 0, 0xddd9cf],
  ],
  cloths: [
    ['P', 2, 10.4, 7.45, 1.4, 1, 0x2a7560], ['P', 2, 10.4, 13.55, 1.5, 0.9, 0x1f6a55], ['P', 11, 20, 13.55, 1.5, 0.8, 0x2a7560], ['P', 13, 18, 16.6, 1.5, 1.2, 0x2f8a6a],
    ['I', 10.6, 18.6, 7.45, 1.6, 1, 0xc9c5ba], ['I', 19.4, 26, 7.45, 1.6, 1.1, 0xcfcbc0], ['I', 11, 18.6, 10.5, 1.6, 1.2, 0xc4c0b6], ['I', 19.4, 27, 10.5, 1.6, 1, 0xcac6bc], ['I', 11, 18.6, 13.55, 1.4, 0.5, 0x33507a], ['I', 23.4, 27.4, 13.55, 1.5, 1.4, 0x1f6a58], ['I', 5, 10, 13.55, 1.5, 1.2, 0x4f6680], ['I', 23.4, 27.4, 16.6, 1.5, 1.4, 0x1f6a58], ['I', 11.4, 15.6, 16.6, 1.5, 1.1, 0xb9bcb8],
  ],
  boards: [
    ['P', 0.92, 4.98, 0, 3.2, 0.05, 'hall'], ['P', 5.92, 9.38, 0, 3.2, 0.05, 'pumps'], ['P', 10.32, 13.58, 0, 3.2, 0.05, 'hall'], ['P', 0.92, 4.98, 3.25, 3.95, 0.1, 'parking', 0.12], ['P', 5.92, 9.38, 3.25, 3.95, 0.1, 'oils', 0.12], ['P', 10.32, 13.58, 3.25, 3.95, 0.1, 'oils', 0.12], ['P', 15.6, 18.4, 1.4, 3.1, 0.23, 'bigp'],
    ['Q', 0.02, 3.5, 0, 4.55, 0.04, 'bricks'], ['Q', 1.9, 2.8, 2.9, 3.8, 0.08, 'sun', 0.3], ['B', 0.05, 2.1, 4, 4.85, 0.5, 'twenty', 0.4], ['P', 1.6, 5.6, 4.38, 5.2, 1.38, 'twenty', 0.4],
    ...[[14.4, 'ultimate'], [17.6, 'ultimate'], [20.8, 'blue'], [24, 'ultimate']].flatMap(([u, name]) => [['I', u, u + 2.3, 2.3, 3.8, 0.05, name], ['I', u, u + 2.3, 0.3, 1.5, 0.05, 'shutter']]), ['I', 2.6, 5, 1.4, 2.3, 0.05, 'shutter'], ['I', 5.6, 8.2, 1.4, 2.3, 0.05, 'shutter'], ['I', 12.9, 13.8, 1.4, 3.2, 0.05, 'grid'],
    ['west', 0.02, 1.58, 2.72, 4.48, 0.03, 'bp', 0.6], ['east', 0.02, 1.58, 2.72, 4.48, 0.03, 'bp', 0.6],
    ['G', 0, 7.9, 4, 5.1, 0.03, 'fascia', 0.35], ['GN', 0, 6.5, 4, 5.1, 0.03, 'eko', 0.35], ['M', 0.1, 4.8, 2.75, 3.6, 0.05, 'market', 0.4], ['M', 0.3, 4.6, 0.1, 2.7, 0.05, 'store', 0.2],
  ],
  pictures: {
    ultimate: [230, 150, ultimate], blue: plate(230, 150, '#24508c', [['Parking 24', 0.5, 'plain', 38, '#e6ecf2']]), shutter: [150, 80, slats('#8f918e', '#6f716e', 6)], grid: [60, 120, (g, w, h) => { ground(g, w, h, '#dedbd2'); (g.fillStyle = '#4a4a48'); for (let x = 0; x < 4; x++) for (let y = 0; y < 8; y++) g.fillRect(x * 15 + 3, y * 15 + 3, 9, 9); }],
    hall: [200, 160, (g, w, h) => { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#5a5952'), f.addColorStop(0.35, '#1f1f1d'), f.addColorStop(1, '#2c2b28'), (g.fillStyle = f), g.fillRect(0, 0, w, h); (g.fillStyle = '#c9c6b4'); for (let k = 0; k < 4; k++) g.fillRect(w * (0.35 + 0.1 * k), h * (0.42 - 0.03 * k), 12, 2); }],
    pumps: [220, 200, (g, w, h) => { ground(g, w, h, '#232422'), (g.fillStyle = '#b9b7ae'), g.fillRect(0, 0, w, h * 0.27), says(g, 'Parking', w * 0.38, h * 0.14, w * 0.5, 'plain', h * 0.13, '#73757c'); for (const x of [0.2, 0.6]) (g.fillStyle = '#d5d8d0'), g.fillRect(w * x, h * 0.5, w * 0.17, h * 0.3), (g.fillStyle = '#2f9a4a'), g.fillRect(w * x, h * 0.8, w * 0.17, h * 0.16), (g.fillStyle = '#2c3336'), g.fillRect(w * (x + 0.03), h * 0.55, w * 0.11, h * 0.1); }],
    parking: [380, 66, header('Parking')], oils: [330, 66, header('Λιπαντήριο')], bigp: plate(170, 104, '#aaa69c', [['P', 0.38, 'plain', 66, '#34363c'], ['Parking 24', 0.84, 'plain', 20, '#4a4c50']]),
    bricks: [160, 200, slats('#dddbd3', '#b7b4ab', 6)], sun: [80, 80, (g, w, h) => { ground(g, w, h, '#dddbd3'), sun(g, w / 2, h / 2, w * 0.48); }],
    twenty: [320, 66, (g, w, h) => { ground(g, w, h, '#5e4a72'), says(g, 'Parking', w * 0.36, h * 0.54, w * 0.52, 'plain', h * 0.66, '#eeeaf0'), says(g, '24', w * 0.8, h * 0.52, w * 0.25, 'plain', h * 0.8, '#e2dc5a'); }],
    bp: [180, 200, bp], fascia: [500, 70, fascia(false)], eko: [520, 88, fascia(true)], market: plate(480, 86, '#a81c30', [['Μικρή Αγορά', 0.54, 'brush', 40, '#f4ecec']]),
    store: [300, 130, (g, w, h) => { ground(g, w, h, '#4d5557'); (g.fillStyle = '#262a2c'); for (let k = 0; k < 4; k++) g.fillRect((w * k) / 4 + 4, 4, w / 4 - 8, h - 8); (g.fillStyle = '#8d7b5a'); for (let k = 0; k < 8; k++) g.fillRect(w * (0.05 + 0.12 * k), h * 0.55, 16, h * 0.3); }],
  },
  glows: [['G', 4, -2.5, 3.6, 6, 3.4, 1.6], ['P', 7, 0.9, 3.4, 4, 2, 1]],
  street: [['clear', 'P', 4.9, 2.8, 2, 'tree'], ['clear', 'P', 18.5, 3.1, 2, 'tree']],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_33': { 18663: house, 17541: harley, 21516: parking } };
