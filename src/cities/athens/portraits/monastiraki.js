// Μοναστηράκι: Ερμού with Αθηνάς, measured on panoramas of 2023 and December 2025 (Mapillary 1086583330172995, 724493237396832, 782057956723948, 1420608682967788, 840129442526994,
// 873651298395766, 1252360873411975, 1468414325288388, 1188054266166378, 1501163190953695). See src/world/portrait.js for what the numbers are. The station, the church and the mosque are landmarks.
import { BIG, CAFE, SMALL, ground, plate, says } from './draw.js';

const AT = [-760, -134];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const box = (g, col, x, y, w, h) => ((g.fillStyle = col), g.fillRect(x, y, w, h));
const oval = (g, col, x, y, a, b) => ((g.fillStyle = col), g.beginPath(), g.ellipse(x, y, a, b, 0, 0, 7), g.fill());
const glass = (g, x, y, w, h, a = '#a9c4d6', b = '#54707f') => { const f = g.createLinearGradient(x, y, x + w * 0.6, y + h); f.addColorStop(0, a), f.addColorStop(0.55, b), f.addColorStop(1, a), (g.fillStyle = f), g.fillRect(x, y, w, h); };
const lines = (list) => (list.flat());

// --- north-west: the yellow house of three storeys with the roof garden ---
const YELLOW = 0xe8cd8c, VEIN = 0xd9d8d4, GREEN = '#1d5548';
const casement = (word) => (g, w, h) => {
  ground(g, w, h, GREEN), glass(g, w * 0.12, h * 0.05, w * 0.76, h * 0.25), glass(g, w * 0.12, h * 0.34, w * 0.34, h * 0.6), glass(g, w * 0.54, h * 0.34, w * 0.34, h * 0.6);
  if (word) says(g, word, w / 2, h * 0.17, w * 0.7, 'plain', h * 0.13, '#eef2ee');
};
/** The windows of the restaurant, with what it serves in white letters. */
const eats = (words) => (g, w, h) => {
  const r = dice(31); ground(g, w, h, '#1b1d1b'); glass(g, 0, 0, w, h, '#4a5552', '#1f2524');
  for (let k = 0; k < 7; k++) oval(g, '#e8b75c', w * r(), h * (0.45 + 0.2 * r()), 4, 4);
  for (let k = 0; k < 5; k++) box(g, '#5a4028', w * (0.05 + k * 0.19), h * 0.8, w * 0.14, 5), box(g, '#33261a', w * (0.11 + k * 0.19), h * 0.8, 4, h * 0.2);
  for (const x of [0, w - 9]) for (let y = 0; y < h; y += 7) oval(g, r() < 0.8 ? '#24402a' : '#7d8f4e', x + 9 * r(), y, 8, 7);
  words.forEach((t, k) => says(g, t, w / 2, h * (0.08 + k * 0.095), w * 0.84, 'fat', h * 0.082, '#f4f4f0')); box(g, GREEN, 0, 0, w, 5), box(g, GREEN, 0, h - 6, w, 6);
};
const garden = (g, w, h) => {
  ground(g, w, h, '#e8cd8c'); const size = h * 0.98;
  for (const [d, col] of [[3, '#5e5646'], [1.5, '#7f7663'], [0, '#ffffff']]) says(g, 'M·S ROOF GARDEN', w * 0.5 + d, h * 0.54 + d, w * 0.8, 'plain', size, col, 800);
};
const SU = [2.05, 6.05, 10.05], EU = [2.2, 4.9, 7.95, 11, 13.2], EM = [2.2, 4.9, 7.95, 11, 13.2];
const post = (f, us) => us.map((u) => [f, u - 0.09, u + 0.09, 12.5, 15.1, -0.4, -0.2, 0xeceae4]);
const roofGarden = {
  name: 'monastiraki-roofgarden', at: AT, seed: 12784, levels: 3, gf: 4.5, fh: 3.65, back: 0, first: 9, paint: YELLOW,
  ring: [[-14.6, -26.7, 0], [-5.2, -23.2, 1], [-8.1, -8.1, 1], [-20.4, -10, 0]],
  frames: { E: { wall: 1 }, S: { wall: 2 } },
  storeys: { 1: [[15.376, 'blind']], 2: [[12.446, 'blind']] },
  plain: [['S', 0, null, -0.8, 4.5, 0, YELLOW], ['E', 0, null, -0.8, 4.5, 0, YELLOW]], panes: [],
  boxes: [
    // pilasters of veined marble, with a base and a capital
    ...lines([['S', [[0, 0.5], [3.35, 4.1], [7.4, 8.15], [11.7, 12.56]]], ['E', [[0, 0.75], [5.75, 6.5], [9.3, 10], [14.7, 15.38]]]].map(([f, l]) => l.flatMap(([a, z]) => [[f, a, z, -0.8, 6.2, 0, 0.16, VEIN], [f, a - 0.04, z + 0.04, -0.8, 0.9, 0, 0.24, 0xcac9c5], [f, a - 0.05, z + 0.05, 6.2, 6.5, 0, 0.26, 0xe4e2dd]]))),
    ...[[0.5, 0.85], [2.95, 3.35], [4.1, 4.55], [6.95, 7.4], [8.15, 8.6], [11.1, 11.7]].map(([a, z]) => ['S', a, z, -0.8, 3.95, 0, 0.08, 0xe6e4df]), ['S', 0.5, 11.7, 3.75, 3.95, 0, 0.09, 0xe6e4df], ...[0.85, 4.55, 8.6].map((a) => ['S', a, a + 2.5, -0.8, 0.4, 0, 0.1, 0xd2d0cb]),
    ...[['S', -0.2, 12.446], ['E', 0, 15.38]].flatMap(([f, a, z]) => [[f, a, z, 7.75, 7.98, 0, 0.26, 0xefece4], [f, a, z, 6.55, 6.62, 0, 0.06, 0xb99f63], [f, a, z, 12.6, 12.8, 0, 0.2, 0xefe3bf], [f, a, z, 12.35, 12.6, 0, 0.09, 0xe8d8a8]]),
    ...SU.flatMap((u) => [['S', u - 1.05, u + 1.05, 11.22, 11.42, 0, 0.32, 0xf0ede5], ['S', u - 0.9, u + 0.9, 11.06, 11.22, 0, 0.18, 0xe5e0d2], ['S', u - 0.85, u + 0.85, 8.24, 8.36, 0, 0.14, 0xd9c085]]),
    ...EU.flatMap((u) => [['E', u - 0.95, u + 0.95, 11.22, 11.42, 0, 0.32, 0xf0ede5], ['E', u - 0.85, u + 0.85, 8.24, 8.36, 0, 0.14, 0xd9c085]]),
    ['E', 6.1, 9.9, 7.98, 8.15, 0, 1, 0xd8d2c2], ['E', 6.7, 6.9, 7.45, 7.98, 0, 0.8, 0xcfc7b4], ['E', 9.1, 9.3, 7.45, 7.98, 0, 0.8, 0xcfc7b4],
    // the pergola on the roof, its boxes with flowers
    ...post('S', [0.35, 4.3, 8.3, 12.2]), ...post('E', [3.3, 6.4, 9.5, 12.6, 15.1]), ['S', 0.1, 12.3, 15.1, 15.3, -0.45, -0.1, 0xf1efe9], ['E', 0.1, 15.3, 15.1, 15.3, -0.45, -0.1, 0xf1efe9], ['S', 0.1, 12.3, 14.4, 14.5, -0.4, -0.3, 0xd9d6cf],
    ...[0.7, 1.9, 3.1, 4.7, 5.9, 7.1, 8.7, 9.9, 11.1].map((u) => ['S', u - 0.5, u + 0.5, 12.8, 13.1, -0.15, 0.12, 0xf4f3ef]), ...[1.5, 4, 6.5, 9, 11.5, 14].map((u) => ['E', u - 0.9, u + 0.9, 12.8, 13.1, -0.15, 0.12, 0xe7e4dc]),
  ],
  floors: [['S', [[0.3, -0.3], [8.3, -0.3], [8.3, -6], [0.3, -6]], 15.05, false, 0x8c7050], ['S', [[0.3, -0.3], [8.3, -0.3], [8.3, -6], [0.3, -6]], 15.12, true, 0xb7a68c]],
  rails: [['E', 6.1, 9.9, 8.15, 1, 0.96, 'plant', 0x86a070], ['S', 0.2, 12.3, 12.8, 0.9, -0.2, 'bars', 0xdedbd3], ['S', 0.3, 12.2, 13.1, 0.35, -0.02, 'plant', 0x8fa060], ['E', 0.8, 15, 12.6, 0.9, 0.24, 'plant', 0x6f8f4c], ['E', 7.2, 13.6, 11.45, 1.1, 0.36, 'plant', 0x6f8f4c]],
  boards: [
    ['S', 0.01, 12.43, 11.5, 12.33, 0.05, 'garden'],
    ...SU.map((u, k) => ['S', u - 0.65, u + 0.65, 8.36, 11.06, 0.04, k === 1 ? 'ms' : 'roof']), ...SU.map((u) => ['S', u - 0.55, u + 0.55, 5, 6.9, 0.04, 'mid']), ...EU.map((u) => ['E', u - 0.65, u + 0.65, 8.36, 11.06, 0.04, 'tall']), ...EM.map((u) => ['E', u - 0.55, u + 0.55, 5, 6.9, 0.04, 'mid']),
    ['S', 0.85, 2.95, 0.4, 3.75, 0.05, 'plainly', 0.45], ['S', 4.55, 6.95, 0.4, 3.75, 0.05, 'brunch', 0.45], ['S', 8.6, 11.1, 0.4, 3.75, 0.05, 'fish', 0.45],
    ['E', 1.4, 3, 0, 3.75, 0.05, 'brunch', 0.45], ['E', 3.9, 5.5, 0, 3.75, 0.05, 'fish', 0.45], ['E', 7, 8.8, 0, 3.75, 0.05, 'plainly', 0.5], ['E', 10.3, 11.9, 0, 3.75, 0.05, 'fish', 0.45], ['E', 12.5, 14.1, 0, 3.75, 0.05, 'brunch', 0.45],
  ],
  pictures: { garden: [700, 47, garden], ms: [90, 186, casement('M·S')], roof: [90, 186, casement('ROOF')], tall: [90, 186, casement('')], mid: [80, 138, casement('')], plainly: [190, 260, eats([])], brunch: [190, 260, eats(['BRUNCH', 'LUNCH-DINNER', 'GREEK CUISINE'])], fish: [190, 260, eats(['BRUNCH', 'LUNCH DINNER', 'GREEK CUISINE', 'FRESH FISH', 'RESTAURANT'])] },
  glows: [['S', 3, 1.4, 4, 2.8, 2.1, 1.2], ['S', 9.5, 1.4, 4, 2.8, 2.1, 1.2], ['E', 4, 1.4, 4, 2.8, 2.1, 1.2], ['E', 11, 1.4, 4, 2.8, 2.1, 1.2]],
};

// --- beside it: the white hotel over the pharmacy ---
const WHITE = 0xf2efe6;
const sash = (parts) => (g, w, h) => { ground(g, w, h, '#8d8676'); let x = 4; for (const p of parts) { const ww = (w - 4) * p - 4; glass(g, x, 4, ww, h - 8, '#bcd0dc', '#6f8ea2'), box(g, 'rgba(255,255,255,.28)', x, 4, ww * 0.3, h - 8), (x += ww + 4); } };
function cross(g, x, y, r, col) { box(g, col, x - r, y - r * 0.33, r * 2, r * 0.66), box(g, col, x - r * 0.33, y - r, r * 0.66, r * 2); }
function pharmacy(g, w, h) {
  ground(g, w, h, '#1c7a68'); const r = dice(19);
  for (let k = 0; k < 60; k++) oval(g, r() < 0.8 ? '#5e7a3c' : '#c4602e', w * r(), h * 0.1 * r() + 3, 9 * r() + 3, 4);
  says(g, 'ΦΑΡΜΑΚΕΙΟ', w * 0.48, h * 0.56, w * 0.7, 'round', h * 0.36, '#eef5f1');
}
function pharmacist(g, w, h) {
  ground(g, w, h, '#4b4a4a'), box(g, '#1b1b1d', 0, h * 0.52, w * 0.56, h * 0.48), box(g, '#28c3c9', 0, h * 0.42, w * 0.56, h * 0.09), box(g, '#3c5a54', w * 0.62, h * 0.08, w * 0.35, h * 0.84), glass(g, w * 0.64, h * 0.11, w * 0.31, h * 0.78, '#7fa39a', '#35524c');
  says(g, 'ofarmakopoios', w * 0.31, h * 0.2, w * 0.46, 'round', h * 0.15, '#58d07b'), says(g, 'mou.gr', w * 0.42, h * 0.33, w * 0.2, 'round', h * 0.12, '#28c3c9'), says(g, 'PHARMACY', w * 0.28, h * 0.76, w * 0.52, 'plain', h * 0.3, '#fafafa'), cross(g, w * 0.05, h * 0.22, h * 0.1, '#e8f3ee');
}
function shelves(g, w, h) {
  const r = dice(13); ground(g, w, h, '#dfe6e3');
  for (let k = 0; k < 6; k++) { const y = h * (0.2 + k * 0.15); for (let x = 3; x < w - 9; x += 10 + 5 * r()) box(g, ['#2b8f78', '#f4f6f5', '#d86a4a', '#4f7fb5', '#e9c65a', '#cfd6d6'][Math.floor(6 * r())], x, y - 10 - 9 * r(), 8, 19); box(g, '#aab6b3', 0, y + 1, w, 3); }
  for (const x of [0, 0.33, 0.66, 1]) box(g, '#2a2c2c', w * x - 3, 0, 6, h);
}
function quick(g, w, h) { ground(g, w, h, '#161618'), says(g, 'QUICK BUY', w / 2, h * 0.1, w * 0.8, 'plain', h * 0.11, '#fff'), says(g, '24 hours', w / 2, h * 0.21, w * 0.5, 'plain', h * 0.06, '#d9d9d9'); for (let y = 0; y < 4; y++) for (let x = 0; x < 5; x++) box(g, ['#c9513c', '#e9e7df', '#3f86b0', '#5fae74', '#e2b843'][(x * 2 + y) % 5], w * (0.13 + x * 0.155), h * (0.32 + y * 0.15), w * 0.11, h * 0.11); }
const FH = 3.15, AF = [6.9, 10.05, 13.2, 16.35];
const hotel = {
  name: 'monastiraki-hotel', at: AT, seed: 12786, levels: 5, gf: 6.9, fh: FH, back: 0, first: 9, paint: WHITE,
  ring: [[-14.6, -26.7, 0], [-20.4, -10, 1], [-35.9, -12.3, 1], [-32.2, -33.2, 0]],
  frames: { S: { wall: 1 }, W: { wall: 2 }, top: { wall: 1, from: [1.2, -1.3], to: [14.6, -1.3] }, topW: { wall: 2, from: [12, -1.3], to: [19.6, -1.3] } },
  storeys: { 1: [[15.67, 'blind']], 2: [[21.225, 'blind']] },
  plain: [['S', 0, null, -0.8, 6.9, 0, 0x3a3a3b], ['W', 0, null, -0.8, 6.9, 0, 0x3a3a3b]], panes: [],
  boxes: [
    ['S', -1.3, 15.4, 3.7, 3.85, 0, 1.45, 0x2b2422], ['S', 5.9, 15.4, 3.85, 6.6, 0, 1.45, 0x17695a], ['S', -1.3, 5.9, 3.85, 6.6, 0, 1.3, 0x4b4a4a], ['W', 14.2, 21.225, 3.7, 6.6, 0, 1.3, 0x4b4a4a],
    ['S', 12.45, 12.6, 6.9, 20.3, 0, 0.1, 0xd8d4c8], ['S', 6.7, 6.8, 6.9, 20.3, 0, 0.05, 0xdedace], ['S', -0.1, 15.67, 20.15, 20.45, 0, 0.18, 0xe9e5da], ['W', 0, 21.33, 20.15, 20.45, 0, 0.18, 0xe9e5da],
    ...AF.flatMap((y) => [['S', 13, 15.1, y - 0.05, y + 0.12, 0, 0.95, 0xe4e0d5]]), ...AF.flatMap((y) => [[1.4, 2.9], [4.4, 5.9], [7.4, 11.6]].map(([a, z]) => ['S', a - 0.08, z + 0.08, y + 0.72, y + 0.82, 0, 0.1, 0xd9d5c9])),
    // the bar on the roof: glass all round between a white floor and a dark roof
    ['top', 0, 13.4, 20.9, 21.5, -8, 0.3, 0xf4f3ef], ['top', 0.3, 13.1, 21.5, 23.7, -7.6, 0, 0x5c7378], ['top', 0, 13.4, 23.7, 23.95, -8, 0.25, 0x3a4043], ...[0.3, 4.6, 8.9, 13].map((u) => ['top', u - 0.06, u + 0.06, 21.5, 23.7, 0, 0.12, 0x33393b]), ['top', 0.3, 13.1, 22.5, 22.56, 0, 0.1, 0x33393b],
    ['S', 11.6, 11.75, 19.9, 20.9, 0.02, 0.1, 0x8b8b88],
    // the green crosses
    ['S', 15.42, 15.5, 5, 5.4, 0.2, 1.2, 0x2fc48a], ['S', 15.42, 15.5, 4.7, 5.7, 0.5, 0.9, 0x2fc48a], ['S', 15.1, 15.3, -0.8, 3.7, 0, 0.3, 0x2b2422], ['S', 5.75, 6.05, -0.8, 3.7, 0, 0.2, 0x4b4a4a],
  ],
  rails: [...AF.map((y) => ['S', 13, 15.1, y + 0.12, 0.95, 0.92, 'bars', 0xa9adab]), ['S', 0, 15.67, 20.45, 0.9, -0.1, 'bars', 0xb9c4c4], ['W', 0, 21.2, 20.45, 0.9, -0.1, 'bars', 0xb9c4c4]],
  boards: [
    ...AF.flatMap((y, k) => [['S', 1.4, 2.9, y + 0.82, y + 2.3, 0.05, 'two'], ['S', 4.4, 5.9, y + 0.82, y + 2.3, 0.05, 'two'], ['S', 7.4, 11.6, y + 0.82, y + 2.3, 0.05, 'wide'], ['S', 13.5, 14.6, y + 0.12, y + 2.3, 0.05, 'door'], ...[3, 8, 13, 18].map((u) => ['W', u - 0.75, u + 0.75, y + 0.82, y + 2.3, 0.05, 'two'])]),
    ['S', 5.95, 15.35, 3.9, 6.55, 1.47, 'pharmacy', 0.9], ['S', -1.25, 5.85, 3.9, 6.55, 1.32, 'pharmacist', 0.8], ['W', 14.4, 21.1, 3.9, 6.5, 1.32, 'pharmacist', 0.8],
    ['S', 7.7, 11.3, 19.35, 20.1, 0.08, 'athens', 0.1], ['S', 11.2, 12.15, 20.35, 21.3, 0.13, 'a', 0.9],
    ['S', 0.1, 2.7, 0.1, 3.6, 0.05, 'caudalie', 0.5], ['S', 2.9, 5.6, 0.1, 3.6, 0.05, 'quick', 0.6], ['S', 6.2, 9.4, 0.1, 3.6, 0.05, 'shelves', 0.7], ['S', 9.6, 12.1, 0.1, 3.6, 0.05, 'offer', 0.5], ['S', 12.3, 15, 0.1, 3.6, 0.05, 'shelves', 0.7], ['W', 14.6, 17.8, 0.1, 3.6, 0.05, 'shelves', 0.6], ['W', 18, 20.8, 0.1, 3.6, 0.05, 'offer', 0.5],
  ],
  pictures: {
    two: [92, 90, sash([0.5, 0.5])], wide: [250, 90, sash([0.2, 0.6, 0.2])], door: [70, 134, sash([0.5, 0.5])], pharmacy: [520, 146, pharmacy], pharmacist: [440, 168, pharmacist], shelves: [190, 200, shelves], quick: [160, 200, quick],
    athens: plate(250, 52, '#f2efe6', [['A for Athens.', 0.5, 'didot', 42, '#33332f']]), a: [90, 90, (g, w, h) => { ground(g, w, h, '#f2efe6'), oval(g, '#c42a30', w / 2, h / 2, w * 0.48, h * 0.48), oval(g, '#fff', w / 2, h / 2, w * 0.41, h * 0.41), oval(g, '#c42a30', w / 2, h / 2, w * 0.37, h * 0.37), says(g, 'A', w / 2, h * 0.53, w, 'didot', h * 0.6, '#fff'); }],
    caudalie: plate(150, 200, '#f3f1ee', [['CAUDALÍE', 0.36, 'thin', 27, '#4a3f45'], ['N°1', 0.62, 'didot', 24, '#8d5f73']]), offer: [140, 200, (g, w, h) => { ground(g, w, h, '#f2f1ec'), oval(g, '#e6a92a', w * 0.3, h * 0.45, w * 0.42, h * 0.16), oval(g, '#f2f1ec', w * 0.4, h * 0.4, w * 0.3, h * 0.1), box(g, '#d9832a', w * 0.45, h * 0.55, w * 0.34, h * 0.2); }],
  },
  glows: [['S', 3, 1.8, 4, 2.2, 2.4, 2.4], ['S', 9, 1.8, 5, 1.6, 2.7, 2.3], ['S', 14, 1.8, 3.5, 1.6, 2.7, 2.3]],
};

// --- north-east: offices in bands over an open arcade ---
const BUFF = 0xe6cf96, PIER = 0xe3e2dc, CLOTH = 0x0e6d5c;
const band = (open) => (g, w, h) => { ground(g, w, h, '#e4e3dd'); [[0.02, 0.31], [0.345, 0.31], [0.67, 0.31]].forEach(([x, ww], k) => { box(g, '#6d6c66', w * x, h * 0.05, w * ww, h * 0.9), glass(g, w * x + 3, h * 0.08, w * ww - 6, h * 0.84, '#aac3d2', '#4c6472'); if (k === open) box(g, '#e8e5d8', w * x + 3, h * 0.08, w * ww - 6, h * 0.5); }); };
const FL = [5, 7.75, 10.5, 13.25, 16, 18.75], BW = 22.574 / 6, BS = 14.024 / 4;
function gregorys(g, w, h) { ground(g, w, h, '#e9e9e4'), says(g, 'Γρηγόρης', w * 0.5, h * 0.52, w * 0.7, 'brush', h * 0.86, '#26a63a'); }
function sequins(g, w, h) { const r = dice(3); ground(g, w, h, '#77759a'); for (let k = 0; k < 900; k++) box(g, ['#c9cbe0', '#9a94c4', '#5b5a80', '#e4e6ee', '#8f9bb5'][k % 5], w * r(), h * r(), 6, 4); }
const stoa = {
  name: 'monastiraki-stoa', at: AT, seed: 27685, levels: 7, gf: 5, fh: 2.75, back: 0, first: 9, paint: BUFF,
  ring: [[33.2, -21.4, 2], [31.3, -13.6, 2], [34.5, -13.3, 2], [33.4, -10.1, 2], [31.2, -10.6, 1], [29, 0.1, 1], [15.2, -2.4, 2], [15.7, -5.2, 1], [11.4, -6, 1], [16, -28.1, 0], [27.5, -25.9, 2], [26.9, -23.4, 2]],
  frames: { E: { wall: 4 }, S: { wall: 5 }, cheek: { wall: 6 }, notch: { wall: 7 }, W: { wall: 8 }, inW: { wall: 8, from: [7.5, -3], to: [22.35, -3] }, inS: { wall: 5, from: [-1.45, -3], to: [10.5, -3] }, endW: { wall: 8, from: [7.5, 0], to: [7.5, -3] }, endS: { wall: 5, from: [10.5, -3], to: [10.5, 0] } },
  storeys: { 4: [[10.924, 'blind']], 5: [[14.024, 'blind']], 6: [[2.844, 'blind']], 7: [[4.374, 'blind']], 8: [[22.574, 'blind']] },
  plain: [
    ['E', 0, null, -0.8, 5, 0, 0xbdb8aa], ['W', 0, 7.5, -0.8, 5, 0, 0x8d897f], ['S', 10.5, null, -0.8, 5, 0, 0xb5b2ab], ['inW', 0, null, -0.8, 5, 0, 0x5f7468], ['inS', 0, null, -0.8, 5, 0, 0x5f7468], ['endW', 0, null, -0.8, 5, 0, 0xcfccc2], ['endS', 0, null, -0.8, 5, 0, 0xcfccc2],
    ['W', 7.5, null, 4.75, 5, 0, BUFF], ['S', 0, 10.5, 4.75, 5, 0, BUFF], ['cheek', 0, null, 4.75, 5, 0, BUFF], ['notch', 0, null, 4.75, 5, 0, BUFF],
  ],
  panes: [['inW', 0.6, 3.4, 0.1, 2.75, 0.04, BIG, CAFE], ['inW', 4.3, 7.2, 0.1, 2.75, 0.04, BIG, CAFE], ['inW', 8, 11, 0.1, 2.75, 0.04, BIG, CAFE], ['inW', 11.7, 14.5, 0.1, 2.75, 0.04, BIG, CAFE], ['inS', 0.4, 4.6, 0.1, 2.75, 0.04, BIG, CAFE], ['inS', 5.2, 7.9, 0.1, 2.75, 0.04, BIG, SMALL], ['inS', 8.4, 11.4, 0.1, 2.75, 0.04, BIG, CAFE], ['E', 1, 4.6, 0.2, 3, 0.04, BIG, SMALL], ['E', 6, 9.8, 0.2, 3, 0.04, BIG, SMALL]],
  boxes: [
    // the piers of the arcade, and the white strips between the windows above
    ...[0, 1, 2, 3, 4, 5, 6].map((k) => ['W', Math.max(0, k * BW - 0.24), Math.min(22.57, k * BW + 0.24), -0.8, 4.8, -0.3, 0.12, PIER]), ...[0, 1, 2, 3, 4].map((k) => ['S', Math.max(0, k * BS - 0.24), Math.min(14.02, k * BS + 0.24), -0.8, 4.8, -0.3, 0.12, PIER]),
    ...FL.flatMap((y) => [['W', 0, 22.574, y + 1, y + 1.1, 0, 0.2, 0xe2d8bc], ['S', 0, 14.024, y + 1, y + 1.1, 0, 0.2, 0xe2d8bc]]), ['W', 0, 22.7, 4.72, 4.95, 0, 0.25, 0xcdbf9c], ['S', 0, 14.024, 4.72, 4.95, 0, 0.25, 0xcdbf9c],
    ...[0, 1, 2, 3, 4, 5, 6].map((k) => ['W', Math.max(0, k * BW - 0.2), Math.min(22.57, k * BW + 0.2), 5.9, 21.8, 0, 0.12, PIER]), ...[0, 1, 2, 3, 4].map((k) => ['S', Math.max(0, k * BS - 0.2), Math.min(14.02, k * BS + 0.2), 5.9, 21.8, 0, 0.12, PIER]),
    // machines for cooling, hung out as they are
    ...[[0, 0], [0, 1], [0, 2], [0, 4], [0, 5], [1, 0], [1, 1], [1, 3], [2, 1], [2, 2], [2, 5], [3, 0], [3, 2], [4, 1], [4, 3]].map(([f, k]) => ['W', k * BW + 0.5, k * BW + 1.35, FL[f] + 0.42, FL[f] + 1.02, 0.2, 0.62, 0xdcdad2]), ...[[0, 3], [1, 2], [1, 3], [2, 1], [2, 2], [3, 1], [3, 2], [4, 0], [4, 1], [4, 2], [4, 3]].map(([f, k]) => ['S', k * BS + 0.4, k * BS + 1.25, FL[f] + 0.42, FL[f] + 1.02, 0.2, 0.62, 0xdcdad2]),
    // curtains of green cloth between the piers
    ['W', 4 * BW + 0.26, 5 * BW - 0.26, 2.75, 4.72, -0.04, 0.04, CLOTH], ['W', 5 * BW + 0.26, 6 * BW - 0.26, 2.75, 4.72, -0.04, 0.04, CLOTH], ['S', 0.26, BS - 0.26, 2.75, 4.72, -0.04, 0.04, CLOTH], ['S', BS + 0.26, 2 * BS - 0.26, 2.75, 4.72, -0.04, 0.04, CLOTH],
    ['W', 3 * BW + 0.26, 4 * BW - 0.26, 3, 4.72, -0.04, 0.04, 0xd9d7cf], ['W', BW + 0.26, 2 * BW - 0.26, 3.1, 4.72, 0, 0.1, 0x24282f], ['S', 2 * BS + 0.26, 3 * BS - 0.26, 3.9, 4.72, -0.04, 0.1, 0x1b1b1c],
    ['inW', 0.3, 14.8, 2.85, 3.6, 0, 0.25, 0xe9e9e4], ['inS', 0.1, 7.9, 2.85, 3.6, 0, 0.25, 0xe9e9e4], ['inS', 8.2, 11.6, 2.85, 3.6, 0, 0.25, 0xd8c22e],
    // tall tables of the coffee shop
    ...[0.8, 4.4].map((u) => ['W', 4 * BW + u, 4 * BW + u + 2, 0.98, 1.05, -0.55, -0.15, 0x8a6a42]), ...[0.9, 2.7, 4.5, 6.3].map((u) => ['W', 4 * BW + u, 4 * BW + u + 0.06, 0, 0.98, -0.4, -0.34, 0x2c2c2c]),
  ],
  floors: [['W', [[7.5, 0], [22.57, 0], [22.8, -3.1], [7.5, -3.1]], 4.76, false, 0xe6e4dc], ['S', [[0, 0], [10.5, 0], [10.5, -3.1], [-0.2, -3.1]], 4.74, false, 0xe6e4dc]],
  rails: [['W', 0, 22.5, 22.4, 0.8, -0.3, 'plant', 0x7f9a68]],
  boards: [
    ...FL.flatMap((y, f) => [...[0, 1, 2, 3, 4, 5].map((k) => ['W', k * BW + 0.2, (k + 1) * BW - 0.2, y + 1.1, y + 2.6, 0.05, (k * 2 + f) % 3 ? 'band' : 'blind']), ...[0, 1, 2, 3].map((k) => ['S', k * BS + 0.2, (k + 1) * BS - 0.2, y + 1.1, y + 2.6, 0.05, (k + f * 2) % 3 ? 'band' : 'blind']), ['notch', 1.4, 3.2, y + 1.1, y + 2.6, 0.04, 'blind']]),
    ['cheek', 0.35, 2.5, 19.6, 21.3, 0.05, 'hyper', 0.05], ['W', 3 * BW + 0.3, 4 * BW - 0.3, 3.02, 4.7, 0.06, 'iceroll', 0.4], ['W', BW + 0.3, 2 * BW - 0.3, 3.12, 4.7, 0.12, 'tents', 0.2], ['W', BW + 0.4, 2 * BW - 0.4, 0, 3, 0.05, 'camping', 0.25], ['W', 0.35, BW - 0.35, 0, 3.4, 0.05, 'shut'],
    ['inW', 0.4, 4, 2.87, 3.58, 0.27, 'ice2', 0.6], ['inW', 10.4, 14, 2.87, 3.58, 0.27, 'greg', 0.9], ['inS', 1.2, 4.8, 2.87, 3.58, 0.27, 'greg', 0.9], ['S', 3 * BS + 0.3, 14.02 - 0.3, 0, 4.2, 0.05, 'sequins', 0.3], ['S', 2 * BS + 0.9, 3 * BS - 0.9, 3.75, 4.9, 0.3, 'burger', 0.7],
  ],
  pictures: {
    band: [220, 98, band(9)], blind: [220, 98, band(0)], hyper: plate(150, 118, '#ecebe4', [['HYPER', 0.4, 'tight', 58, '#202124'], ['hypostel', 0.78, 'plain', 22, '#202124']]), iceroll: plate(270, 145, '#d9d7cf', [['iceroll', 0.52, 'soft', 62, '#1f2022']]), ice2: plate(240, 48, '#1c1d1f', [['iceroll', 0.52, 'soft', 34, '#fff']]),
    tents: plate(260, 130, '#24282f', [['ΤΕΝΤΕΣ', 0.32, 'plain', 42, '#d8c273'], ['ΕΙΔΗ ΕΞΟΧΗΣ', 0.7, 'plain', 34, '#d8c273']]), camping: [180, 170, (g, w, h) => { const r = dice(8); ground(g, w, h, '#1d1c1a'); for (let k = 0; k < 40; k++) box(g, ['#6a4b2d', '#3f5637', '#9a3f30', '#b99b5a', '#40526a'][k % 5], w * r(), h * (0.1 + 0.8 * r()), 12 + 16 * r(), 10 + 20 * r()); }],
    shut: [170, 190, (g, w, h) => { for (let y = 0; y < h; y += 7) box(g, '#a5a39c', 0, y, w, 5), box(g, '#7c7a74', 0, y + 5, w, 2); g.strokeStyle = '#2f3f7a', g.lineWidth = 5; g.beginPath(); for (let k = 0; k < 9; k++) g.lineTo(w * (0.15 + 0.08 * k), h * (k % 2 ? 0.45 : 0.7)); g.stroke(); }],
    greg: [280, 56, gregorys], sequins: [200, 260, sequins], burger: [100, 72, (g, w, h) => { ground(g, w, h, '#f1efe8'), oval(g, '#c98232', w / 2, h * 0.5, w * 0.2, h * 0.16), box(g, '#5a2c18', w * 0.3, h * 0.55, w * 0.4, h * 0.09), box(g, '#6fae3c', w * 0.29, h * 0.64, w * 0.42, h * 0.05), oval(g, '#c98232', w / 2, h * 0.74, w * 0.2, h * 0.08), box(g, '#33343a', w * 0.4, h * 0.14, w * 0.2, h * 0.14); }],
  },
  glows: [['W', 17, -1.6, 4, 2.4, 2.1, 1.5], ['W', 11, -1.6, 4, 2.4, 2.1, 1.5], ['S', 4, -1.6, 4, 2.2, 2.4, 1.6], ['S', 9, -1.6, 3, 2.4, 2, 1.2]],
};

// --- south-east: the low shop under a canopy, and the old house with the balconies ---
const TAUPE = 0x7d786b, TRIM = 0xcfc6ae;
function dustDown(g, w, h) { ground(g, w, h, '#17171a'); g.save(), g.translate(w / 2, h / 2), g.rotate(-Math.PI / 2), says(g, 'CREAM', -h * 0.02, -w * 0.2, h * 0.7, 'plain', w * 0.36, '#f2f0ee'), says(g, 'DUST', h * 0.06, w * 0.24, h * 0.55, 'plain', w * 0.36, '#f2f0ee'), box(g, '#d2263a', -h * 0.32, w * 0.21, w * 0.24, 4), box(g, '#d2263a', -h * 0.32 + w * 0.12 - 2, w * 0.23 - w * 0.12, 4, w * 0.24), g.restore(); }
function scent(g, w, h) { ground(g, w, h, '#b8242c'); const r = dice(7); says(g, 'D+C', w / 2, h * 0.16, w * 0.4, 'didot', h * 0.11, '#f3dcd6'), says(g, 'SIGNATURE', w / 2, h * 0.3, w * 0.5, 'thin', h * 0.05, '#f3dcd6'), says(g, 'SCENT', w / 2, h * 0.36, w * 0.4, 'thin', h * 0.05, '#f3dcd6'); for (let k = 0; k < 26; k++) oval(g, k % 3 ? '#efe3cf' : '#8b5a34', w * (0.1 + 0.8 * r()), h * (0.6 + 0.32 * r()), 5 + 7 * r(), 5 + 4 * r()); box(g, '#efe9e2', w * 0.4, h * 0.52, w * 0.2, h * 0.28); }
const beauty = (star, pink) => (g, w, h) => {
  const r = dice(37); ground(g, w, h, pink ? '#5a2540' : '#241f22');
  for (let k = 0; k < 7; k++) { const y = h * (0.16 + k * 0.13); for (let x = 5; x < w - 8; x += 9 + 5 * r()) box(g, ['#d9b9c4', '#b03550', '#3c3f45', '#e9e3da', '#7a5b8a', '#c98a4a'][Math.floor(6 * r())], x, y - 6 - 8 * r(), 6, 14); box(g, pink ? '#ff9ccb' : '#d8d3c8', 0, y + 2, w, 2); }
  if (star) { g.fillStyle = '#d3252f', g.beginPath(); for (let k = 0; k < 24; k++) { const q = k % 2 ? 0.25 : 0.4, a = (k * Math.PI) / 12; g.lineTo(w / 2 + w * q * Math.cos(a), h * 0.36 + w * q * 0.8 * Math.sin(a)); } g.fill(), says(g, 'ΔΩΡΟ', w / 2, h * 0.36, w * 0.4, 'plain', h * 0.08, '#fff'), box(g, '#eceae6', w * 0.28, h * 0.52, w * 0.44, h * 0.16), box(g, '#33363a', w * 0.34, h * 0.54, w * 0.32, h * 0.06); }
  for (const x of [0, 0.5, 1]) box(g, '#8b7f68', w * x - 4, 0, 8, h);
};
const upperPanes = (g, w, h) => { ground(g, w, h, '#26241f'); for (let k = 0; k < 4; k++) for (const y of [0.06, 0.53]) glass(g, w * (0.02 + k * 0.245), h * y, w * 0.225, h * 0.41, '#9fb5ba', '#5b6f72'); };
const dust = {
  name: 'monastiraki-dust', at: AT, seed: 14022, levels: 2, gf: 4.3, fh: 1.1, back: 0, first: 9, paint: TAUPE,
  ring: [[18.7, 16.9, 0], [12.5, 13.8, 1], [13.7, 7.3, 1], [22.4, 8.6, 0]],
  frames: { W: { wall: 1 }, N: { wall: 2 }, turn: { wall: 1, from: [0, -1.6], to: [1.6, 0] } },
  storeys: { 1: [[6.61, 'blind']], 2: [[8.797, 'blind']] },
  plain: [['N', 0, null, -0.8, 4.3, 0, TAUPE], ['W', 0, null, -0.8, 4.3, 0, TAUPE]], panes: [],
  boxes: [
    ['N', 0, 8.9, 4.35, 4.5, 0, 0.12, TRIM], ['W', 0, 6.61, 4.35, 4.5, 0, 0.12, TRIM], ['N', 0, 8.9, 4.95, 5.15, 0, 0.16, TRIM], ['W', 0, 6.61, 4.95, 5.15, 0, 0.16, TRIM],
    ...[[0, 0.35], [2.3, 2.65], [4.25, 4.6], [6.35, 6.7]].flatMap(([a, z]) => [['N', a, z, -0.8, 3.85, 0, 0.12, 0x8f8874], ['N', a - 0.05, z + 0.05, 3.85, 4.2, 0, 0.2, TRIM]]), ['W', 3.9, 4.25, -0.8, 4.2, 0, 0.12, 0x8f8874],
    // the black post at the corner, and the black board all along
    ['N', 8.35, 8.92, -0.8, 3.9, 0, 0.16, 0x17171a], ['W', 0, 0.6, -0.8, 3.9, 0, 0.12, 0x17171a], ['N', 8.25, 8.95, 3.9, 4.25, 0, 0.22, TRIM], ['W', 0, 0.65, 3.9, 4.25, 0, 0.2, TRIM], ['N', 0, 8.35, 2.45, 2.85, 0, 0.55, 0x211e1c], ['W', 0.6, 6.61, 2.45, 2.85, 0, 0.55, 0x211e1c],
    ['W', 0.6, 3.9, -0.8, 0.35, 0, 0.6, 0xb9a88f], ['W', 5.1, 6.4, 1.95, 2.35, 0.05, 0.4, 0x23252a],
    // arms of iron under the canopy
    ...[0.3, 2.5, 4.4, 6.5].flatMap((u) => [['N', u, u + 0.05, 5.2, 5.28, 0, 1.9, 0x2a2f2e], ['N', u, u + 0.05, 4.5, 5.2, 0, 0.06, 0x2a2f2e]]), ...[2, 4, 6.2].map((u) => ['W', u, u + 0.05, 5.2, 5.28, 0, 1.9, 0x2a2f2e]),
  ],
  rails: [['N', 0, 8.2, 5.3, 0.28, 2.33, 'ornate', 0x2f3735], ['W', 0.6, 6.61, 5.3, 0.28, 2.33, 'ornate', 0x2f3735], ['turn', -1, 3.26, 5.3, 0.28, 2.33, 'ornate', 0x2f3735]],
  sweeps: [{ path: [['N', 0], ['N', 7.197], ['W', 1.6], ['W', 6.61]], col: 0x6b7a76, profile: [[0, 5.3], [2.3, 5.55], [2.3, 5.67], [0, 5.9]] }],
  boards: [
    ['N', 0.4, 2.25, 0, 2.45, 0.05, 'scent', 0.4], ['N', 2.7, 4.2, 0, 2.45, 0.05, 'shelf', 0.6], ['N', 4.65, 6.3, 0, 2.45, 0.05, 'star', 0.6], ['N', 6.75, 8.3, 0, 2.45, 0.05, 'pink', 0.8], ['W', 0.65, 3.85, 0.35, 2.45, 0.05, 'pink', 0.8], ['W', 4.3, 6.5, 0, 2.45, 0.03, 'shut'], ['W', 5.15, 6.35, 1.97, 2.33, 0.42, 'atm', 0.8],
    ['N', 0.4, 2.25, 2.95, 3.8, 0.04, 'upper'], ['N', 2.7, 4.2, 2.95, 3.8, 0.04, 'upper'], ['N', 4.65, 6.3, 2.95, 3.8, 0.04, 'upper'], ['N', 6.75, 8.3, 2.95, 3.8, 0.04, 'upper'], ['W', 0.7, 3.85, 2.95, 3.8, 0.04, 'upper'], ['W', 4.3, 6.5, 2.95, 3.8, 0.04, 'upper'],
    ['N', 8.38, 8.9, 0.9, 3.5, 0.18, 'down', 0.4], ['W', 0.03, 0.57, 0.9, 3.5, 0.14, 'down', 0.4],
  ],
  pictures: { scent: [170, 225, scent], shelf: [150, 220, beauty(false, false)], star: [150, 220, beauty(true, false)], pink: [150, 220, beauty(false, true)], shut: [150, 170, (g, w, h) => { for (let y = 0; y < h; y += 7) box(g, '#8d9391', 0, y, w, 5), box(g, '#666c6a', 0, y + 5, w, 2); }], atm: plate(120, 36, '#23252a', [['ATM', 0.54, 'plain', 27, '#fff']]), upper: [170, 80, upperPanes], down: [60, 290, dustDown] },
  glows: [['N', 3.5, 1.3, 3, 2.4, 1.9, 1.7], ['N', 7, 1.3, 3, 2.6, 1.5, 2], ['W', 2, 1.3, 3, 2.6, 1.4, 2.1]],
};

const CREAMY = 0xe6d3a3, MOULD = 0xf0e3bf;
const shutters = (open) => (g, w, h) => {
  ground(g, w, h, '#d9c697'), box(g, '#33302a', w * 0.1, h * 0.04, w * 0.8, h * 0.96);
  if (open) box(g, '#8a7350', w * 0.3, h * 0.1, w * 0.4, h * 0.25), box(g, '#4d4a42', w * 0.3, h * 0.38, w * 0.4, h * 0.6);
  for (const [x, ww] of open ? [[0.11, 0.17], [0.72, 0.17]] : [[0.12, 0.37], [0.51, 0.37]]) { box(g, '#7d8a8c', w * x, h * 0.06, w * ww, h * 0.92); for (let y = h * 0.1; y < h * 0.94; y += 7) box(g, '#5c686a', w * (x + 0.03), y, w * (ww - 0.06), 2); }
};
const mode = (word, white) => (g, w, h) => {
  const r = dice(51); glass(g, 0, 0, w, h, white ? '#e6e4dd' : '#8d938f', white ? '#b9b8b0' : '#3e4442');
  if (word) for (let k = 0; k < 4; k++) { const x = w * (0.2 + k * 0.2); box(g, ['#22222a', '#b98f86', '#2b2b2e', '#d8cfc0'][k], x - 9, h * 0.42, 18, h * 0.36), oval(g, '#d6c8b8', x, h * 0.38, 5, 7); } else for (let k = 0; k < 5; k++) box(g, '#f3f1ea', w * 0.1, h * (0.3 + k * 0.13), w * 0.8, 3), box(g, ['#8d6a4a', '#33343a', '#a9a59b'][Math.floor(3 * r())], w * (0.2 + 0.4 * r()), h * (0.24 + k * 0.13), 22, h * 0.055);
  if (word) for (const x of [0.12, 0.88]) for (let k = 0; k < 7; k++) oval(g, '#4c6a50', w * x, h * (0.45 + k * 0.06), 3 + k * 2.2, h * 0.035), box(g, '#f2f2ee', 0, h * 0.86, w, h * 0.14);
  if (word) says(g, 'ON LINE', w * 0.4, h * 0.16, w * 0.5, 'plain', h * 0.09, '#1e1f21'); box(g, '#1b1b1c', 0, 0, w, 5), box(g, '#1b1b1c', 0, 0, 5, h), box(g, '#1b1b1c', w - 5, 0, 5, h);
};
const online = {
  name: 'monastiraki-online', at: AT, seed: 14020, style: 1, levels: 2, gf: 4.3, fh: 4.6, back: 0, first: 9, paint: CREAMY,
  ring: [[18.7, 16.9, 0], [22.4, 8.6, 1], [35.1, 10.7, 0], [30.6, 22.2, 0]],
  frames: { N: { wall: 1 }, hang: { wall: 1, from: [12.2, 0.15], to: [12.2, 1.35] } },
  storeys: { 1: [[12.872, 'blind']] },
  plain: [['N', 0, null, -0.8, 4.3, 0, CREAMY]], panes: [],
  boxes: [
    ['N', 0, 12.87, -0.8, 0.35, 0, 0.08, 0xd6c9ab], ['N', 0, 12.87, 4.35, 4.5, 0, 0.12, MOULD], ['N', 0, 12.87, 4.95, 5.02, 0, 0.07, MOULD], ['N', 0, 12.87, 7.55, 7.75, 0, 0.12, MOULD], ['N', 0, 12.87, 8.35, 8.6, 0, 0.25, MOULD], ['N', 0, 12.87, 8.6, 8.85, 0, 0.5, MOULD], ['N', 0, 12.87, 8.85, 9.02, 0, 0.62, 0xa4452f],
    ...Array.from({ length: 32 }, (_, k) => ['N', 0.12 + k * 0.4, 0.28 + k * 0.4, 9.02, 9.24, 0.5, 0.6, 0xb0523a]), ...Array.from({ length: 42 }, (_, k) => ['N', 0.1 + k * 0.3, 0.24 + k * 0.3, 8.22, 8.35, 0, 0.18, MOULD]),
    ...[0.3, 1.25, 3.05, 5.2, 7.5, 9.8, 11.75, 12.35].map((u) => ['N', u, u + 0.32, 5.02, 7.55, 0, 0.1, MOULD]), ...[1.55, 5.8, 10.2].map((u) => ['N', u, u + 1.35, 4.5, 4.95, 0, 0.06, 0xdfcb99]),
    ...[4.3, 8.9].flatMap((u) => [['N', u - 1.35, u + 1.35, 4.62, 4.78, 0, 1, 0xcfc3a4], ...[-0.9, 0.7].map((d) => ['N', u + d, u + d + 0.2, 4.2, 4.62, 0, 0.75, 0xcfc3a4])]),
    ['N', 5.85, 7.2, 2.75, 3.4, 0, 0.1, 0x1a1a1b], ['hang', 0, 1.2, 2.7, 3.25, -0.05, 0.05, 0x1a1a1b],
  ],
  rails: [['N', 2.95, 5.65, 4.78, 0.95, 0.96, 'ornate', 0x3a3832], ['N', 7.55, 10.25, 4.78, 0.95, 0.96, 'ornate', 0x3a3832]],
  boards: [
    ['N', 1.5, 3.3, 0.3, 3.05, 0.05, 'mode', 0.6], ['N', 3.4, 5.15, 0.3, 3.05, 0.05, 'mode', 0.6], ['N', 5.9, 7.15, 0, 2.75, 0.05, 'things', 0.4], ['N', 7.95, 9.6, 0.3, 3.4, 0.05, 'things', 0.6], ['N', 10.3, 11.95, 0.3, 3.4, 0.05, 'things', 0.6], ['N', 5.9, 7.15, 2.78, 3.37, 0.12, 'name', 0.6], ['hang', 0.04, 1.16, 2.73, 3.22, 0.07, 'name', 0.6],
    ...[2.2, 6.5, 10.9].map((u) => ['N', u - 0.55, u + 0.55, 5.02, 7.35, 0.05, 'shutters']), ...[4.3, 8.9].map((u) => ['N', u - 0.6, u + 0.6, 4.8, 7.4, 0.05, 'open']),
  ],
  pictures: { mode: [190, 270, mode(true, true)], things: [140, 260, mode(false, false)], name: plate(160, 70, '#1a1a1b', [['ON LINE', 0.54, 'plain', 36, '#f4f4f2']]), shutters: [90, 190, shutters(false)], open: [90, 190, shutters(true)] },
  glows: [['N', 3.3, 1.4, 4, 2.6, 2.4, 2], ['N', 9.8, 1.4, 4, 2.4, 2.2, 1.9]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '14_26': { 12784: roofGarden, 12786: hotel }, '15_26': { 27685: stoa, 14022: dust, 14020: online } };
