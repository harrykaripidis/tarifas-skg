// Καρόλου with Ακομινάτου near Πλατεία Καραϊσκάκη. Mapillary 475658337935843, 503678294519825, 664707361533809, 2260349647457589 and 202708032183076 (August 2022), 374509491356960, 695174381747040, 403752347948441, 521966032937498, 744528186558992 and 531724038339262 (April 2022).
// The hotel and the office block stand a little further back than the map has them: in the photos the pavements before them are wider.
import { BIG, CAFE, DOOR, OFFICE, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [-1022, -1142];
const range = (n) => Array.from({ length: n }, (_, k) => k);

const curtain = (g, w, h) => {
  ground(g, w, h, '#84988a');
  for (let x = 0; x < w; x += 13) (g.fillStyle = 'rgba(62,82,72,.38)'), g.fillRect(x, 0, 5, h), (g.fillStyle = 'rgba(220,230,218,.25)'), g.fillRect(x + 7, 0, 3, h);
  (g.strokeStyle = '#26262a'), (g.lineWidth = 9), g.strokeRect(0, 0, w, h);
};
const bistro = (g, w, h) => {
  ground(g, w, h, '#1b1716');
  for (let k = 0; k < 4; k++) {
    const x = (w * k) / 4;
    (g.fillStyle = '#2f2723'), g.fillRect(x + 8, h * 0.1, w / 4 - 16, h * 0.84), (g.fillStyle = 'rgba(255,196,110,.75)'), g.beginPath(), g.arc(x + w / 8, h * 0.28, 6, 0, 7), g.fill();
    (g.fillStyle = '#5b4636'), g.fillRect(x + 18, h * 0.68, w / 4 - 40, 7), g.fillRect(x + 30, h * 0.7, 5, h * 0.22), g.fillRect(x + w / 4 - 44, h * 0.7, 5, h * 0.22);
    (g.strokeStyle = '#b9ab95'), (g.lineWidth = 2), g.beginPath(), g.ellipse(x + w / 8, h * 0.42, 30, 11, 0, 0, 7), g.stroke();
  }
};
const entrance = (g, w, h) => {
  ground(g, w, h, '#23201f'), (g.fillStyle = '#8d8b85'), g.fillRect(0, 0, w, h * 0.34), (g.strokeStyle = '#4f4b47'), (g.lineWidth = 3);
  for (let k = 0; k < 7; k++) g.beginPath(), g.moveTo(w * (0.15 + 0.12 * k), h * 0.34), g.quadraticCurveTo(w * (0.25 + 0.1 * k), h * 0.18, w * (0.1 + 0.14 * k), 4), g.stroke();
  (g.fillStyle = '#4a4f50'), g.fillRect(8, h * 0.4, w - 16, h * 0.6), (g.fillStyle = '#d5d3cc'), g.fillRect(w * 0.49, h * 0.4, 4, h * 0.6), g.fillRect(w * 0.42, h * 0.62, 3, h * 0.22), g.fillRect(w * 0.57, h * 0.62, 3, h * 0.22);
  (g.fillStyle = '#cfd6d0'), g.fillRect(8, h * 0.5, w - 16, h * 0.08), says(g, 'MINOA HOTEL', w / 2, h * 0.543, w * 0.86, 'serif', h * 0.055, '#2d3431');
};
const drapes = (g, w, h) => { ground(g, w, h, '#1c1a1a'); for (const s of [0, 1]) for (let k = 0; k < 5; k++) (g.fillStyle = k % 2 ? '#7f8474' : '#a3a793'), g.fillRect(s ? w - 9 * (k + 1) : 9 * k, 0, 9, h); (g.strokeStyle = '#cbbfa9'), (g.lineWidth = 8), g.strokeRect(0, 0, w, h); };
const niche = (g, w, h) => { ground(g, w, h, '#5a3428'), (g.fillStyle = '#3a1f1a'), g.fillRect(w * 0.16, h * 0.1, w * 0.68, h * 0.8), (g.fillStyle = '#6f3d2d'), g.fillRect(w * 0.28, h * 0.2, w * 0.44, h * 0.7), (g.fillStyle = '#54291f'), g.fillRect(w * 0.36, h * 0.3, w * 0.28, h * 0.6), (g.fillStyle = '#7d4431'), g.fillRect(w * 0.16, h * 0.1, w * 0.68, h * 0.05); };
const down = (word, back, col) => (g, w, h) => { if (back) ground(g, w, h, back); const s = h / word.length; [...word].forEach((c, k) => c !== ' ' && says(g, c, w / 2, s * (k + 0.53), w, 'plain', Math.min(s, w) * 0.86, col, 800)); };

const SAGE = 0xd2d0b8, PALE = 0xd3ccc2, DARK = 0x5f5653;
const storey = (k) => 4 + 2.8 * k;
const minoa = {
  name: 'karolou-akominatou minoa', at: AT, seed: 31582, levels: 7, gf: 4, fh: 2.8, back: 0, first: 1, paint: 0xc4bbb0, slab: [0.2, 0xd8d3c8],
  ring: [[-17.7, -26.8, 2], [-16.2, -26.6, 0], [-0.6, -22.9, 1], [-4.1, -8.2, 1], [-20.97, -11.9, 0]],
  frames: { K: { wall: 3 }, S: { wall: 2 } },
  storeys: { 3: [[17.27, 'blind', { tint: 0x857b7b }]], 2: [[5.2, 'blind'], [13.4, 'flats', { rail: 'ornate', iron: 0xb9b3a6, cloth: false }], [15.11, 'blind']] },
  plain: [['K', 0, null, -0.8, 4, 0, DARK], ['S', 0, null, -0.8, 4, 0, DARK]],
  panes: [...range(6).flatMap((s) => range(6).map((b) => ['K', 1.9 + 2.7 * b, 3.2 + 2.7 * b, storey(s) + 0.1, storey(s) + 2.3, 0.05, WINDOW, 0, 1, s + 1]))],
  boxes: [
    ['K', 0, 1, 4, 20.8, 0, 1.15, PALE], ...range(6).map((b) => ['K', 3.3 + 2.7 * b, 3.75 + 2.7 * b, 4, 20.8, 0, 0.75, PALE]),
    ...range(6).map((s) => ['K', 0.98, 17.4, storey(s) - 0.12, storey(s) + 0.1, 0, 1.25, 0xd8d3c8]), ['K', -0.1, 17.7, 20.75, 21, 0, 1.6, 0xd8d3c8], ['S', -0.02, 15.1, 20.76, 20.99, 0, 0.5, 0xd8d3c8],
    ['K', 7.3, 7.75, -0.8, 3.95, 0, 0.12, PALE], ['K', 9.6, 10, -0.8, 3.95, 0, 0.12, PALE], ['K', 12.1, 13, -0.8, 3.95, 0, 0.12, PALE],
    ['K', 10, 12.6, -0.5, 0.55, 0, 0.6, 0xb48a58], ['K', 7.75, 9.6, -0.5, 0.12, 0, 0.9, 0xbdb8b0], ['K', 13.2, 16.7, -0.8, 0.45, 0, 0.08, 0xdad6cd], ['S', 0.5, 9.6, -0.8, 0.45, 0, 0.08, 0xdad6cd],
  ],
  rails: range(6).map((s) => ['K', 1, 17.35, storey(s) + 0.1, 0.95, 1.2, 'glass', SAGE]),
  cloths: [['K', 0.1, 7.3, 3.2, 1.8, 0.9, 0x75645a]],
  hedges: [['K', 10.1, 12.5, 0.35, 0.75]],
  boards: [
    ['K', 0.3, 7.2, 0, 3, 0.06, 'bistro', 0.25], ['K', 7.75, 9.6, 0.12, 3.8, 0.06, 'entrance', 0.2], ['K', 10.1, 12, 2, 3.8, 0.06, 'drapes'], ['K', 10.1, 12, 1.3, 1.95, 0.14, 'minoa', 0.1],
    ['K', 13.3, 16.6, 0.45, 3.4, 0.06, 'curtain', 0.06], ['S', 0.6, 4.3, 0.45, 3.4, 0.06, 'curtain', 0.06], ['S', 5.2, 9.4, 0.45, 3.4, 0.06, 'curtain', 0.06],
    ['K', 0.2, 0.8, 7.6, 17.6, 1.17, 'hotel'], ['S', 1.2, 4, 7, 11.6, 0.06, 'niche'],
  ],
  pictures: {
    bistro: [690, 300, bistro], entrance: [204, 405, entrance], drapes: [190, 180, drapes], minoa: plate(200, 68, '#3f3d3c', [['MINOA', 0.54, 'serif', 44, '#d5d2c8']]), curtain: [350, 300, curtain],
    hotel: [36, 600, down('HOTEL MINOA', '#d3ccc2', '#3b3431')], niche: [140, 230, niche],
  },
  glows: [['K', 4, 1.2, 4, 2.6, 2, 1.2], ['K', 8.7, 1.2, 2, 2, 2, 1]],
  street: [['clear', 'K', 5, 3, 3, 'tree'], ['clear', 'K', 12, 3, 3, 'tree'], ['mulberry', 'K', 5.1, 2.4, 0.75], ['mulberry', 'K', 11.8, 2.3, 0.85], ['planter', 'K', 9.9, 1.2]],
};

const gate = (g, w, h) => {
  ground(g, w, h, '#3b3834'), (g.fillStyle = '#8b8578'), g.fillRect(0, 0, w, h * 0.16), (g.fillStyle = '#6b675f'), g.fillRect(0, h * 0.8, w, h * 0.2), (g.fillStyle = '#c9c6bd');
  for (let x = 3; x < w; x += 12) g.fillRect(x, h * 0.4, 4, h * 0.58);
  for (const y of [0.43, 0.68, 0.93]) g.fillRect(0, h * y, w, 5);
};
const shutter = (col, line, scrawl) => (g, w, h) => {
  ground(g, w, h, col), (g.fillStyle = line); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2);
  if (!scrawl) return;
  (g.strokeStyle = scrawl), (g.lineWidth = 7), g.beginPath(), g.moveTo(w * 0.08, h * 0.75);
  for (let k = 1; k < 9; k++) g.quadraticCurveTo(w * (0.02 + 0.1 * k), h * (k % 2 ? 0.25 : 0.95), w * (0.08 + 0.1 * k), h * (k % 2 ? 0.45 : 0.72));
  g.stroke();
};
const MARBLE = 0x74736e, SAND = 0xd6c6a8;
const arcade = {
  name: 'karolou-akominatou arcade', at: AT, seed: 30676, levels: 7, gf: 4.3, fh: 2.8, back: 0, first: 1, sun: true, paint: SAND, slab: [0.2, 0xd6cfc0],
  flats: { rail: 'ornate', iron: 0xcfcabf, cloth: 0x2f6b4f },
  ring: [[19.1, -20.9, 2], [18.6, -18.9, 2], [24.1, -17.6, 0], [20.7, -2.7, 1], [7.2, -5.5, 1], [8.4, -10.7, 1], [6.1, -11.2, 1], [8.8, -23.3, 2]],
  frames: { K: { wall: 3 }, C: { wall: 4 }, N: { wall: 5 }, S: { wall: 6 }, A: { wall: 3, from: [0, -3.4], to: [13.78, -3.4] }, end: { wall: 3, from: [13.78, -3.4], to: [13.78, 0] } },
  storeys: { 3: [[0.5, 'blind'], [9.8, 'flats'], [10.2, 'blind'], [13.79, 'flats']], 4: [[5.34, 'blind']], 5: [[2.35, 'blind']], 6: [[2.6, 'blind'], [12.4, 'flats']] },
  panes: [['A', 4.8, 11.3, 3, 3.9, 0.05, BIG, SMALL, 5]],
  plain: [['A', 0, null, -0.8, 4.3, 0, 0x5b554d], ['end', 0, null, -0.8, 4.3, 0, 0x6b655c], ['C', 0, 1.9, -0.8, 4.3, 0, SAND], ['N', 0, null, -0.8, 4.3, 0, SAND], ['S', 0, 2.7, -0.8, 4.3, 0, 0x55585b], ['S', 2.7, null, -0.8, 4.3, 0, 0xa79a84]],
  boxes: [
    ...[[0, 0.6], [3.8, 4.5], [7.8, 8.5], [11.5, 12.2]].map(([a, z]) => ['K', a, z, -0.8, 4.3, -0.65, 0, MARBLE]), ['K', 0, 13.78, 3.95, 4.3, -0.3, 0, SAND],
    ...[[2.8, 3.5], [6.4, 7.1], [10, 10.7]].map(([a, z]) => ['S', a, z, -0.8, 4.3, 0, 0.12, MARBLE]), ['S', 1.7, 2, 2, 4.6, 0, 0.35, 0xb4b7b8], ['S', 2.15, 2.4, 1.6, 4.4, 0, 0.3, 0xa3a7a8],
    ['A', 0.5, 1.6, 2.7, 3.1, 0, 0.5, 0xe9e7e1], ['A', 5.6, 6.4, 3.1, 3.65, 0, 0.35, 0xc9c8c2], ['A', 9.5, 10.3, 3.1, 3.65, 0, 0.35, 0xc9c8c2],
  ],
  floors: [['K', [[0, 0], [13.78, 0], [13.78, -3.45], [0, -3.45]], 4.28, false, 0xb0a48f]],
  rails: [['K', 5.2, 13.4, 0, 0.7, 2.7, 'bars', 0x33322f]],
  cloths: [['K', 10.3, 13.6, 18, 1.4, 0.5, 0x2c6b50], ['K', 10.3, 13.6, 15.2, 1.4, 0.7, 0x2c6b50]],
  boards: [
    ['A', 1.8, 4, 0, 2.7, 0.06, 'white'], ['A', 1.75, 4.1, 2.8, 3.3, 0.08, 'hair', 0.2], ['A', 4.8, 7.6, 0, 2.8, 0.06, 'scrawl'], ['A', 8.2, 11.3, 0, 2.8, 0.06, 'scrawl'], ['A', 0.1, 1.6, 0, 2.6, 0.06, 'gate'],
    ['S', 3.55, 6.35, 0, 4.25, 0.06, 'gate'], ['S', 7.15, 9.95, 0, 4.25, 0.06, 'gate'], ['C', 0.05, 1.8, 0, 4.25, 0.06, 'gate'],
  ],
  pictures: { white: [220, 270, shutter('#d0cec6', '#a9a79f', '#8b9099')], scrawl: [290, 280, shutter('#3f3c3a', '#2c2a29', '#a9a4a0')], hair: plate(230, 50, '#eceae4', [['ΚΟΜΜΩΤΗΡΙΟ', 0.54, 'plain', 30, '#2c2c2c']]), gate: [280, 300, gate] },
  street: [['mulberry', 'K', 7.7, 1.7, 1.1], ['mulberry', 'K', 12.3, 1.8, 1.05], ['mulberry', 'K', 2.4, 2, 0.6], ['mulberry', 'S', 9.2, 1.2, 0.7]],
};

const cafe = (g, w, h) => {
  ground(g, w, h, '#1f6a4c'), (g.fillStyle = '#dcb768'), g.fillRect(0, 0, w, h * 0.34);
  says(g, 'café', w * 0.3, h * 0.11, w * 0.4, 'brush', h * 0.15, '#23563f'), says(g, 'café', w * 0.78, h * 0.11, w * 0.3, 'brush', h * 0.13, '#23563f');
  (g.strokeStyle = '#d3722c'), (g.lineWidth = 6), g.beginPath(); for (let k = 0; k < 6; k++) g.moveTo(w * (0.14 + 0.055 * k), h * 0.22), g.lineTo(w * (0.17 + 0.055 * k), h * 0.29), g.moveTo(w * (0.17 + 0.055 * k), h * 0.22), g.lineTo(w * (0.15 + 0.055 * k), h * 0.28); g.stroke();
  for (const [x, a] of [[0.04, 0.4], [0.56, 0.4]]) { (g.fillStyle = '#d9d8d0'), g.fillRect(w * x, h * 0.44, w * a, h * 0.52), (g.fillStyle = '#5e1f1f'), g.fillRect(w * x, h * 0.44, w * a, h * 0.08); for (let k = 0; k < 3; k++) (g.fillStyle = k % 2 ? '#352c25' : '#28231f'), g.fillRect(w * (x + 0.012 + (a / 3) * k), h * 0.54, w * (a / 3 - 0.018), h * 0.4); }
  for (const x of [0.14, 0.66]) (g.fillStyle = '#b8452e'), g.beginPath(), g.ellipse(w * x, h * 0.39, 13, 9, 0, 0, 7), g.ellipse(w * (x + 0.12), h * 0.39, 13, 9, 0, 0, 7), g.fill();
};
const tinted = (name, ring) => (g, w, h) => {
  ground(g, w, h, '#2c2726'), (g.fillStyle = 'rgba(140,126,120,.1)'), g.fillRect(0, 0, w, h * 0.5), says(g, name, w * 0.5, h * (ring ? 0.2 : 0.52), w * 0.7, 'plain', h * (ring ? 0.2 : 0.42), '#4a3630', 800), (g.fillStyle = '#1a1716');
  if (ring) (g.strokeStyle = '#4a3630'), (g.lineWidth = h * 0.1), g.beginPath(), g.arc(w / 2, h * 0.64, h * 0.23, 0.6, 5.7), g.stroke();
  for (let k = 0; k <= 5; k++) g.fillRect((w * k) / 5 - 2, 0, 4, h); g.fillRect(0, 0, w, 4), g.fillRect(0, h - 4, w, 4);
};
const swirl = (g, w, h) => { ground(g, w, h, '#26376f'), (g.strokeStyle = '#e8e8e6'), (g.lineWidth = 6), g.beginPath(), g.ellipse(w / 2, h / 2, w * 0.38, h * 0.32, 0, 0.5, 5.6), g.stroke(), g.beginPath(); for (let k = 0; k < 4; k++) g.moveTo(w * (0.3 + 0.1 * k), h * 0.42), g.lineTo(w * (0.34 + 0.1 * k), h * 0.6); g.stroke(); };
const group = (g, w, h) => { ground(g, w, h, '#2a3a80'), g.save(), g.translate(w / 2, h / 2), g.rotate(-Math.PI / 2), says(g, 'DIAMANDINO GROUP', 0, 0, h * 0.94, 'plain', w * 0.42, '#c8cde0', 800), g.restore(); };
const TERRA = 0xa06c5c;
const corner = {
  name: 'karolou-akominatou cafe', at: AT, seed: 25099, levels: 6, gf: 4.3, fh: 3, back: 0, first: 3, paint: 0xb79a8a, slab: [0.24, 0xc7b9ac],
  flats: { rail: 'bars', iron: 0x5b5753, cloth: false },
  ring: [[-17.3, 4.5, 1], [-8.2, 7.2, 1], [-10.8, 21.9, 0], [-18.1, 19.8, 2], [-17.1, 13.8, 2], [-18.9, 13.1, 0]],
  frames: { K: { wall: 0 }, S: { wall: 1 }, A: { wall: 1, from: [0, -3], to: [11.75, -3] }, B: { wall: 0, from: [2.62, -3.5], to: [9.47, -3.5] }, endS: { wall: 1, from: [0, 0], to: [0, -3] }, endK: { wall: 0, from: [9.47, -3.5], to: [9.47, 0] } },
  storeys: { 0: [[9.49, 'flats']], 1: [[7.1, 'flats'], [8.3, 'blind'], [14.93, 'flats']] },
  plain: [['A', 0, null, -0.8, 4.3, 0, 0x6b4c44], ['B', 0, null, -0.8, 4.3, 0, 0x6b4c44], ['endS', 0, null, -0.8, 4.3, 0, TERRA], ['endK', 0, null, -0.8, 4.3, 0, TERRA]],
  panes: [['A', 2, 4.8, 0.1, 3, 0.05, BIG, SMALL, 2]],
  boxes: [
    ['K', 1.7, 2.4, -0.8, 4.3, -1.9, -1.2, TERRA], ['K', 4.4, 5, -0.8, 4.3, -1.8, -1.2, TERRA], ['K', 7, 7.6, -0.8, 4.3, -1.8, -1.2, TERRA], ['K', 8.8, 9.45, -0.8, 4.3, -0.7, 0, TERRA],
    ['S', 0.02, 1.7, -0.8, 4.3, -0.7, 0, 0x2a3a80], ['S', 4, 5, -0.8, 4.3, -0.7, 0, TERRA], ['S', 7, 8, -0.8, 4.3, -0.7, 0, TERRA], ['S', 7.35, 7.5, -0.6, 19, 0, 0.14, 0xd9d6d0],
    ...[4.1, 7.15, 10.2].flatMap((y) => [['K', 0, 9.4, y, y + 0.3, 0, 0.35, 0xc7b9ac], ['S', 8.3, 15.2, y + 0.01, y + 0.29, 0, 0.35, 0xc7b9ac], ['S', 0, 7.1, y + 0.01, y + 0.29, 0, 0.2, 0xc7b9ac]]),
    ['S', 7.55, 8.25, 4.5, 7.1, 0, 0.1, 0xc09592], ['S', 13.3, 14, -0.2, 1.35, 0.9, 1.35, 0x2f4238], ['S', 14.15, 14.85, -0.2, 1.35, 0.9, 1.35, 0x2f4238],
    ['A', 5.2, 6.8, 0, 1.4, 0, 0.35, 0xc9c6bf], ['A', 5.2, 6.1, 2.6, 3.2, 0, 0.35, 0xd6d5cf],
    ...[[8.7, 9.9], [10.2, 11.5]].map(([a, z]) => ['S', a, z, -0.3, 0.4, -1.1, -0.7, 0x8f4f3c]), ...[[2.6, 4.2], [5.2, 6.8]].map(([a, z]) => ['K', a, z, -0.3, 0.4, -1.7, -1.3, 0x8f4f3c]),
  ],
  floors: [['S', [[0, 0], [14.93, 0], [14.93, -3.05], [0, -3.05]], 4.28, false, 0xa98273], ['K', [[2.9, 0], [9.47, 0], [9.47, -3.55], [2.9, -3.55]], 4.25, false, 0xa98273]],
  hedges: [['S', 8.75, 9.85, -0.9, 0.75], ['S', 10.25, 11.45, -0.9, 0.75], ['K', 2.7, 4.1, -1.5, 0.75]],
  boards: [
    ['A', 7, 11.7, 0, 4.25, 0.06, 'cafe', 0.25], ['B', 0.05, 4.75, 0, 4.25, 0.06, 'cafe', 0.25], ['A', 5.3, 6.7, 1.45, 2.4, 0.1, 'swirl'], ['S', 0.1, 1.6, 0.2, 4, 0.03, 'group'],
    ...[[4.45, 'brand'], [7.5, 'model']].flatMap(([y, name]) => [['K', 0.05, 9.3, y, y + 2.65, 0.08, name], ['S', 8.35, 14.9, y, y + 2.65, 0.08, name]]), ['S', 0.1, 7, 4.45, 7.1, 0.08, 'brand'],
  ],
  pictures: { cafe: [480, 434, cafe], brand: [560, 190, tinted('DIAMANDINO', true)], model: [480, 160, tinted('e-model', false)], swirl: [140, 95, swirl], group: [150, 380, group] },
  glows: [['A', 9.3, 1.2, 3.5, 2.4, 2, 1.3], ['B', 2.4, 1.2, 3.5, 2.4, 2, 1.3]],
  street: [['clear', 'S', 0.3, 1.8, 2, 'tree'], ['mulberry', 'S', 2.7, 2, 0.95], ...[2, 4, 6, 8].map((u) => ['bollard', 'K', u, 2.6])],
};

const nafsika = {
  name: 'karolou-akominatou nafsika', at: AT, seed: 25101, levels: 6, gf: 4, fh: 3, back: 0, first: 1, paint: 0xcfcac0, slab: [0.2, 0xdcd8ce], flats: { rail: 'bars', iron: 0x8d8b86, cloth: false },
  ring: [[-32, 1, 1], [-17.3, 4.5, 0], [-19.6, 16.9, 2], [-31.6, 13.6, 0]],
  frames: { K: { wall: 0 }, A: { wall: 0, from: [0, -3], to: [15.1, -3] }, east: { wall: 0, from: [0, 0], to: [0, -3] }, west: { wall: 0, from: [15.1, -3], to: [15.1, 0] }, sign: { wall: 0, from: [0.8, 0.2], to: [0.8, 1.2] }, back: { wall: 0, from: [0.9, 1.2], to: [0.9, 0.2] } },
  storeys: { 0: [[1.2, 'blind'], [14.7, 'flats'], [15.11, 'blind']] },
  plain: [['A', 0, null, -0.8, 4, 0, 0x5c5650], ['east', 0, null, -0.8, 4, 0, 0xbdb8ae], ['west', 0, null, -0.8, 4, 0, 0xbdb8ae]],
  panes: [['A', 0.6, 4, 0.1, 3, 0.05, BIG, CAFE, 2], ['A', 4.6, 6.4, 0, 2.8, 0.05, DOOR], ['A', 7, 14.4, 0.1, 3, 0.05, BIG, OFFICE, 4]],
  boxes: [...[0, 3.4, 6.9, 10.6, 14.3].map((u) => ['K', u + 0.05, u + 0.75, -0.8, 4, -0.65, 0, 0xd8d5cc]), ['K', 0, 15.1, 3.7, 4, -0.3, 0, 0xcfcac0], ['K', 0.82, 0.88, 6, 18, 0, 1.2, 0x4a5a86]],
  floors: [['K', [[0, 0], [15.1, 0], [15.1, -3.05], [0, -3.05]], 3.98, false, 0xb5b0a6]],
  boards: [['sign', 0, 1, 6, 18, 0.03, 'letters', 0.2], ['back', 0, 1, 6, 18, 0.03, 'letters', 0.2]],
  pictures: { letters: [50, 600, (g, w, h) => { down('HOTELNAFSIKA', '#2f4c8c', '#f2f2ee')(g, w, h); (g.fillStyle = '#d9dce2'); for (let k = 1; k < 12; k++) g.fillRect(0, (h * k) / 12 - 2, w, 4); }] },
  street: [['mulberry', 'K', 4.6, 1.9, 0.85], ['mulberry', 'K', 7.7, 1.9, 0.85], ['mulberry', 'K', 10.9, 1.9, 0.85], ...range(9).map((k) => ['bollard', 'K', 0.6 + 1.5 * k, 2.6])],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '13_22': { 31582: minoa, 30676: arcade, 25099: corner, 25101: nafsika } };
