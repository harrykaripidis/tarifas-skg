// Οδός Κονοπισοπούλου in Αμπελόκηποι, from Τριφυλίας to Χατζηκωνσταντή. Measured on Mapillary 832989051198133 (August 2022), 2124574757709424, 525290808951676, 554528649337219, 501030674841006, 414305203843170, 364897178920721,
// 726730228673454, 392141872780579, 673180750656823, 114635591070541, 461934675617963, 681857913020089 and 1058079258455945 (April 2022). See src/world/portrait.js for what the numbers are.
import { BIG, DOOR, MARKET, OFFICE, PHARMACY, SHOP, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [2500, -2140];
const box = (g, col, x, y, w, h) => ((g.fillStyle = col), g.fillRect(x, y, w, h));
const disc = (g, col, x, y, r) => ((g.fillStyle = col), g.beginPath(), g.arc(x, y, r, 0, 7), g.fill());
const roller = (col, dark) => (g, w, h) => { ground(g, w, h, col); for (let y = 3; y < h; y += 7) box(g, dark, 0, y, w, 2.5); };
const up = (n, gf, fh, f) => Array.from({ length: n }, (_, k) => f(gf + fh * k, k)).flat();

const STEEL = 0x55585a;
function coffee(g, w, h) {
  ground(g, w, h, '#e99a26'), box(g, '#2a1d18', 0, 0, w * 0.5, h * 0.64), box(g, '#a5552f', 0, h * 0.5, w * 0.5, h * 0.16);
  disc(g, '#5c3524', w * 0.12, h * 0.3, h * 0.2), disc(g, '#6d2f22', w * 0.42, h * 0.28, h * 0.2);
  (g.fillStyle = '#ddd5c8'), g.beginPath(), g.moveTo(w * 0.24, h * 0.2), g.lineTo(w * 0.35, h * 0.2), g.lineTo(w * 0.33, h * 0.6), g.lineTo(w * 0.26, h * 0.6), g.fill(), disc(g, '#6b5644', w * 0.295, h * 0.4, h * 0.08);
  (g.strokeStyle = '#c77a2c'), (g.lineWidth = 5), g.beginPath(), g.moveTo(w * 0.31, 0), g.lineTo(w * 0.295, h * 0.2), g.stroke();
  box(g, '#211d1d', 0, h * 0.66, w, h * 0.34); for (let x = 6; x < w * 0.98; x += 21) box(g, '#e99a26', x, h * 0.7, 12, h * 0.26);
  says(g, 'Coffee', w * 0.72, h * 0.2, w * 0.36, 'brush', h * 0.27, '#2a1d18'), says(g, 'to go', w * 0.74, h * 0.46, w * 0.3, 'brush', h * 0.27, '#2a1d18');
}
function shop365(g, w, h) {
  ground(g, w, h, '#211d1d');
  for (const [r, t] of [[0.41, 4], [0.33, 2]]) (g.strokeStyle = '#ece8e0'), (g.lineWidth = t), g.beginPath(), g.arc(w * 0.4, h * 0.5, h * r, 0, 7), g.stroke();
  box(g, '#211d1d', w * 0.27, h * 0.32, w * 0.26, h * 0.36), says(g, '365', w * 0.4, h * 0.51, w * 0.24, 'plain', h * 0.36, '#f4f0e8', 800), says(g, 'MARKET', w * 0.4, h * 0.25, w * 0.1, 'plain', h * 0.09, '#f4f0e8');
  ['ΕΙΔΗ ΠΑΝΤΟΠΩΛΕΙΟΥ', 'ΚΑΦΕΣ - ΠΟΤΑ', 'ΤΡΟΦΙΜΑ - ΣΝΑΚ', 'ΤΣΙΓΑΡΑ - ΤΥΠΟΣ'].forEach((t, k) => says(g, t, w * 0.81, h * (0.2 + 0.2 * k), w * 0.33, 'plain', h * 0.14, '#efeae1'));
  for (const [x, y, a, b] of [[0.06, 0.55, 8, 34], [0.12, 0.2, 9, 20], [0.17, 0.62, 13, 18], [0.58, 0.18, 14, 14], [0.59, 0.66, 11, 18]]) box(g, '#e6e0d5', w * x, h * y, a, b);
}
const orange = (g, w, h) => { ground(g, w, h, '#e99a26'), box(g, '#211d1d', 0, h * 0.8, w, h * 0.2); for (let x = 6; x < w; x += 21) box(g, '#e99a26', x, h * 0.83, 12, h * 0.14); says(g, 'mini market', w * 0.5, h * 0.42, w * 0.8, 'brush', h * 0.42, '#2a1d18'); };
const CREAM = 0xd8ccb2;
const market = {
  name: 'konopisopoulou 365', at: AT, seed: 5813, levels: 6, gf: 3.95, fh: 2.95, back: 1, first: 1, sun: true, paint: CREAM, slab: [0.22, 0xe2dac8], flats: { rail: 'bars', iron: 0xe6e1d5, cloth: 0xd98a2c },
  ring: [[-142.1, 8.1, 2], [-140.2, 8.9, 2], [-138.6, 5.2, 0], [-131.6, 8.3, 1], [-139, 25.1, 1], [-147.9, 21.3, 0]],
  frames: { E: { wall: 3 }, S: { wall: 4 } },
  storeys: { 3: [[7.6, 'flats'], [15.2, 'flats'], [18.36, 'blind', { tint: 0x8f8c84 }]], 4: [[0.4, 'blind'], [9.68, 'flats']] },
  plain: [['E', 0, 15.2, -0.8, 3.95, 0, STEEL], ['E', 15.2, null, -0.8, 3.95, 0, 0x8f8c84], ['S', 0, null, -0.8, 3.95, 0, STEEL]],
  panes: [],
  boxes: [...[0, 6, 11.3, 14.6].map((u) => ['E', u, u + 0.6, -0.8, 3.95, 0, 0.1, 0x5f6365]), ['E', 0, 15.2, 2.42, 2.56, 0, 0.16, 0x6a6e70], ...[0.1, 5.2, 9.05].map((u) => ['S', u, u + 0.6, -0.8, 3.95, 0, 0.1, 0x5f6365]), ['S', 0, 9.68, 2.42, 2.56, 0, 0.16, 0x6a6e70]],
  boards: [['E', 0.6, 7.9, 2.58, 3.88, 0.12, 'coffee', 0.25], ['E', 7.9, 14.6, 2.58, 3.88, 0.12, '365', 0.25], ['S', 0.7, 9.05, 2.58, 3.88, 0.12, 'orange', 0.25],
    ['E', 0.65, 5.95, 0, 2.4, 0.04, 'roller'], ['E', 6.65, 11.25, 0, 2.4, 0.04, 'roller'], ['E', 11.95, 14.55, 0, 2.4, 0.04, 'roller'], ['S', 0.75, 5.15, 0, 2.4, 0.04, 'roller'], ['S', 5.85, 9, 0, 2.4, 0.04, 'roller']],
  pictures: { coffee: [600, 107, coffee], 365: [600, 116, shop365], orange: [420, 66, orange], roller: [160, 120, roller('#8b8e8f', '#6a6d6f')] },
};

const CLARET = '#a3283a', WHITE = 0xe6e8e2, MINT = 0xbfd8d0;
const strom = (g, w, h) => { ground(g, w, h, '#cfd2d1'); (g.fillStyle = '#e4e2dd'), g.beginPath(), g.ellipse(w * 0.78, h * 0.62, w * 0.22, h * 0.34, -0.12, 0, 7), g.fill(), (g.fillStyle = '#b9bdc0'), g.beginPath(), g.ellipse(w * 0.72, h * 0.82, w * 0.26, h * 0.14, 0, 0, 7), g.fill(); says(g, 'LINEA', w * 0.2, h * 0.31, w * 0.32, 'slab', h * 0.46, CLARET, 800), says(g, 'STROM', w * 0.33, h * 0.73, w * 0.38, 'slab', h * 0.46, CLARET, 800); };
const fiery = (g, w, h) => { const f = g.createLinearGradient(0, 0, w, 0); f.addColorStop(0, '#b4512d'), f.addColorStop(0.5, '#d9a071'), f.addColorStop(1, '#cfc4b8'), (g.fillStyle = f), g.fillRect(0, 0, w, h), says(g, 'LINEA STROM', w * 0.6, h * 0.52, w * 0.7, 'slab', h * 0.62, CLARET, 800); };
const milk = (g, w, h) => { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#dfeee8'), f.addColorStop(0.7, '#e8f3ee'), f.addColorStop(0.74, '#a9d8c4'), f.addColorStop(1, '#8fc9b2'), (g.fillStyle = f), g.fillRect(0, 0, w, h), box(g, '#b9cfc6', w * 0.5 - 2, 0, 4, h), says(g, 'mat·a·mania', w * 0.24, h * 0.36, w * 0.3, 'plain', h * 0.05, '#587a70'); };
const mattress = {
  name: 'konopisopoulou strom', at: AT, seed: 6874, levels: 5, gf: 5.3, fh: 2.95, back: 1, first: 1, sun: true, paint: 0xcfd2cc, slab: [0.24, WHITE], flats: { rail: 'bars', iron: 0xf0f0ea, cloth: false },
  ring: [[-100.3, 0.4, 0], [-101.4, 14.9, 1], [-111.2, 18.6, 1], [-118, 14.6, 1], [-108.5, -3.7, 0]],
  frames: { S: { wall: 1 }, C: { wall: 2 }, W: { wall: 3 }, end: { wall: 3, from: [20.3, 1.9], to: [20.3, 0] } },
  storeys: { 1: [[8.4, 'flats'], [10.47, 'blind', { tint: 0x8b8987 }]], 2: [[7.89, 'flats']], 3: [[1, 'blind'], [10.8, 'flats'], [20.62, 'flats']] },
  plain: [['S', 0, null, -0.8, 5.3, 0, 0xd9dad4], ['C', 0, null, -0.8, 5.3, 0, 0xdcdeda], ['W', 0, null, -0.8, 5.3, 0, 0xd2d3cd]],
  panes: [['S', 4.6, 7.8, 0, 1.6, 0.04, DOOR], ['W', 2, 3.6, 0, 2.4, 0.04, DOOR], ['W', 5, 8, 1.6, 3.6, 0.04, BIG, SMALL], ['W', 9, 12.4, 1.6, 3.6, 0.04, BIG, SMALL], ['W', 14.2, 20.2, 1.45, 3.85, 1.92, BIG, SMALL, 3], ['end', 0.1, 1.8, 1.45, 3.85, 0.02, BIG, SMALL]],
  boxes: [
    ['C', -0.1, 8, 1.15, 1.35, 0, 0.9, 0xc9c8c2], ['S', -0.1, 9, 1.15, 1.35, 0, 0.9, 0xc9c8c2], ['C', 0.1, 0.75, 1.35, 5.3, 0, 0.2, WHITE], ['C', 7.2, 7.85, 1.35, 5.3, 0, 0.2, WHITE], ['C', 0.75, 7.2, -0.6, 1.1, 0, 0.04, 0x8c5048],
    ['W', 14, 20.3, -0.8, 1.4, 0, 1.9, 0xc9c0b0], ['W', 14, 20.3, 1.4, 3.9, 0, 1.88, 0x25282a], ['W', 13.9, 20.4, 3.9, 4.6, 0, 1.95, 0x3b3c3d],
    ...up(3, 5.3, 2.95, (y) => [['C', 0.9, 7, y + 2.3, y + 2.66, 0, 0.06, 0x8c3040], ['S', 0.5, 8, y + 2.3, y + 2.66, 0, 0.06, 0x8c3040]]), ['C', 0, 7.89, 5.02, 5.05, 0, 1.25, MINT], ['S', 0, 8.4, 5.02, 5.05, 0, 1.25, MINT],
  ],
  rails: [['C', 0, 7.89, 1.35, 0.85, 0.86, 'glass', 0xcad9c6], ['S', 0, 9, 1.35, 0.85, 0.86, 'glass', 0xcad9c6]],
  boards: [['C', 0.85, 7.1, 4, 5, 0.12, 'strom', 0.35], ['C', 0.85, 7.1, 1.4, 3.95, 0.06, 'milk', 0.2], ['S', 0.4, 3.9, 1.7, 5, 0.06, 'panel', 0.2], ['W', 14, 20.3, 3.93, 4.58, 1.97, 'fiery', 0.3], ['end', 0.02, 1.88, 3.93, 4.58, 0.12, 'short', 0.3]],
  pictures: { strom: [620, 100, strom], milk: [320, 130, milk], panel: [220, 207, (g, w, h) => { milk(g, w, h), g.save(), g.scale(1, 0.36), strom(g, w, h), g.restore(); }], fiery: [480, 50, fiery], short: [150, 52, fiery] },
};

const PALE = 0xf0eee8;
const pilotis = {
  name: 'konopisopoulou pilotis', at: AT, seed: 17544, levels: 8, gf: 2.95, fh: 2.95, back: 1, first: 1, sun: true, paint: 0xe9e4d8, slab: [0.24, PALE],
  // the house stands 3 m behind the line that the map gives to it: its garden is in between
  ring: [[-56.7, 34.3, 1], [-58.6, 23.6, 1], [-42.9, 20.8, 0], [-41.9, 26.1, 2], [-47, 26.9, 2], [-46.1, 32.4, 0]],
  frames: { W: { wall: 0 }, N: { wall: 1 }, A: { wall: 1, from: [0, -4.5], to: [15.95, -4.5] }, end: { wall: 1, from: [15.95, -4.5], to: [15.95, 0] }, start: { wall: 1, from: [0, 0], to: [0, -4.5] } },
  storeys: { 1: [[0.5, 'blind', { tint: 0xb9b1a2 }], [9.6, 'flats', { rail: 'wall', iron: PALE, cloth: false }], [10.7, 'blind', { tint: 0xb3a999 }], [15.95, 'flats', { rail: 'glass', iron: 0xb9ccc6, cloth: false }]], 0: [[1, 'blind'], [10.87, 'flats', { rail: 'wall', iron: PALE, cloth: 0xd9d4c6 }]] },
  plain: [['A', 0, null, -0.8, 2.95, 0, 0x8d8678], ['W', 0, null, -0.8, 2.95, 0, 0xcfc7b5], ['end', 0, null, -0.8, 2.95, 0, 0x99917f], ['start', 0, null, -0.8, 2.95, 0, 0x99917f]],
  panes: [['A', 6.2, 8.4, 0, 2.5, 0.04, DOOR], ['W', 4, 6, 0, 2.4, 0.04, DOOR]],
  boxes: [
    ...[0, 4.6, 9.7, 15.4].map((u) => ['N', u, u + 0.55, -0.8, 2.95, -0.75, 0, 0xc4bba8]), ['N', 0, 15.95, 2.6, 2.95, -0.3, 0, PALE], ['A', 0.7, 3.9, -0.4, 2.3, 0, 0.05, 0xd4cdbd],
    ['N', 4.6, 10.4, -0.6, 0.45, 2.6, 2.85, 0xcfc3a8], ['N', 0.1, 0.35, -0.6, 0.9, 0, 2.8, 0xd3cab6], ['N', 14.4, 18.9, -0.6, 0.45, 2.6, 2.85, 0xcfc3a8], ['W', -2.8, 7, -0.6, 0.45, 2.9, 3.15, 0xcfc3a8],
    ['N', 10.6, 11, -0.4, 1, 2.3, 2.65, 0xdb9b26], ['N', 11, 14.3, 0.78, 0.88, 2.4, 2.48, 0xe9e6de], ...[11.6, 12.6, 13.6].map((u) => ['N', u, u + 0.4, 0.77, 0.89, 2.39, 2.49, 0xb33a30]),
  ],
  boards: [], pictures: {},
  floors: [['N', [[0, 0], [15.95, 0], [15.95, -4.6], [0, -4.6]], 2.93, false, 0xb5ac9b]],
  rails: [['N', 4.6, 10.4, 0.45, 0.75, 2.72, 'bars', 0x2a2c2b], ['N', 14.4, 18.9, 0.45, 0.75, 2.72, 'bars', 0x2a2c2b], ['W', -2.8, 7, 0.45, 0.75, 3.02, 'bars', 0x2a2c2b]],
  hedges: [['N', 4.9, 10.2, 1.7, 1.1], ['N', 14.8, 18.4, 1.7, 0.8], ['W', -1.6, 6.8, 2, 1]],
  street: [['bush', 'N', 6.2, 0.9, 0.9], ['bush', 'N', 9.4, 0.9, 0.9], ['cypress', 'N', 17.2, 1.2, 0.5], ['bush', 'W', 3, 1.2, 0.9]],
};

const okBand = (g, w, h) => { ground(g, w, h, '#d9502c'); disc(g, '#f0c93a', w * 0.13, h * 0.5, h * 0.4), says(g, 'OK!', w * 0.13, h * 0.53, h * 0.7, 'plain', h * 0.4, '#1f6b46', 800), says(g, 'any time... markets', w * 0.4, h * 0.52, w * 0.4, 'plain', h * 0.5, '#fbeee4'), says(g, 'super markets', w * 0.82, h * 0.52, w * 0.28, 'plain', h * 0.46, '#fbeee4'); };
const okPane = (g, w, h) => { ground(g, w, h, '#59595a'), box(g, '#6b6b6b', w * 0.1, 0, w * 0.18, h * 0.84), box(g, '#d9502c', 0, h * 0.84, w, h * 0.16), says(g, 'super markets', w * 0.6, h * 0.92, w * 0.7, 'plain', h * 0.09, '#fbeee4'), disc(g, '#f0d13a', w * 0.38, h * 0.56, h * 0.08), says(g, 'OK!', w * 0.6, h * 0.56, w * 0.4, 'comic', h * 0.17, '#f0d13a', 800); };
const okPost = (g, w, h) => { ground(g, w, h, '#1f8a62'); for (let y = 8; y < h; y += 26) box(g, '#d7ebe0', w * 0.36, y, w * 0.28, 9); };
const GREEN = 0x1f8a62;
const okMarket = {
  name: 'konopisopoulou ok', at: AT, seed: 6876, levels: 5, gf: 4.5, fh: 2.95, back: 0, first: 1, sun: true, paint: 0xddd0b2, slab: [0.26, 0xe8e3d6], flats: { rail: 'wall', iron: 0x5b5e63, cloth: 0xd8ccb0, stripes: false },
  ring: [[-52, -10.1, 2], [-49.4, -10.6, 2], [-50.3, -15.1, 0], [-32.6, -18.4, 1], [-28.9, 1.1, 1], [-49.1, 4.9, 0]],
  frames: { E: { wall: 3 }, S: { wall: 4 }, hall: { wall: 4, from: [3, -2.2], to: [7, -2.2] }, left: { wall: 4, from: [3, 0], to: [3, -2.2] }, right: { wall: 4, from: [7, -2.2], to: [7, 0] } },
  storeys: { 3: [[4.6, 'flats'], [9.4, 'blind'], [14.6, 'flats'], [19.85, 'flats']], 4: [[0.4, 'blind'], [7, 'flats'], [13.8, 'flats'], [20.55, 'flats']] },
  plain: [['S', 0, 3, -0.8, 4.5, 0, 0xd6c9ab], ['S', 7, null, -0.8, 4.5, 0, 0x85878a], ['S', 3, 7, 3.6, 4.5, 0, 0x6f7276], ['hall', 0, null, -0.8, 4.5, 0, 0x5c5e61], ['left', 0, null, -0.8, 4.5, 0, 0x6f7276], ['right', 0, null, -0.8, 4.5, 0, 0xc9b99a], ['E', 0, 10.4, -0.8, 4.5, 0, 0x85878a], ['E', 10.4, null, -0.8, 4.5, 0, 0xd6c9ab]],
  panes: [['hall', 1, 3, 1.2, 3.5, 0.04, DOOR], ['S', 0.5, 2.3, 1.7, 3.7, 0.04, WINDOW, 0, 1, 1], ['S', 14.1, 16.9, 0.1, 2.55, 0.05, SHOP, MARKET, 2], ['S', 17.5, 20, 0.1, 2.55, 0.05, BIG, MARKET], ['E', 0.5, 5.8, 0.1, 2.55, 0.05, BIG, MARKET, 2], ['E', 14, 15.4, 0, 2.5, 0.04, DOOR], ['E', 11.2, 13, 1.7, 3.7, 0.04, WINDOW, 0, 1, 1], ['E', 16.6, 18.4, 1.7, 3.7, 0.04, WINDOW, 0, 1, 1]],
  boxes: [
    ['S', 2.55, 3, -0.8, 4.5, 0, 0.12, 0x6f7276], ['S', 7, 7.6, -0.8, 4.5, 0, 0.12, 0x6f7276], ['S', 0, 2.5, 1.2, 1.4, 0, 0.7, 0xe8e3d6], ['S', 0.1, 2.4, 1.4, 2.2, 0.62, 0.68, 0x43464c], ['S', 0.5, 2.2, 0, 0.8, 0, 0.03, 0x2d2c2b],
    ...[0, 1, 2, 3, 4, 5].map((k) => ['hall', 0, 4, -0.8, 0.2 * (k + 1), 0, 1.95 - 0.3 * k, 0x9a9a98]),
    ...[13.9, 17, 20.05].map((u) => ['S', u - 0.05, u + 0.4, -0.8, 2.6, 0, 0.14, GREEN]), ['S', 13.9, 20.5, 2.5, 2.62, 0, 0.16, GREEN], ['E', 0, 0.4, -0.8, 2.6, 0, 0.14, GREEN], ['E', 5.9, 6.3, -0.8, 2.6, 0, 0.14, GREEN], ['E', 9.95, 10.35, -0.8, 2.6, 0, 0.14, GREEN], ['E', 0, 10.35, 2.5, 2.62, 0, 0.16, GREEN], ['S', 10.6, 13.6, 0.02, 0.9, 0.1, 0.7, 0x2f5e49],
    ['S', 0, 20.5, 16.3, 17.2, 0.5, 0.56, 0x8d8c86],
  ],
  boards: [['S', 7.65, 20.5, 2.64, 3.2, 0.18, 'band', 0.4], ['E', 0, 10.35, 2.64, 3.2, 0.18, 'band', 0.4], ['E', 6.35, 9.9, 0, 2.5, 0.05, 'pane', 0.1], ['S', 7.65, 9.1, 0, 2.5, 0.05, 'post'], ['S', 9.15, 13.8, 0, 2.5, 0.05, 'pane', 0.1]],
  pictures: { band: [680, 34, okBand], pane: [340, 183, okPane], post: [70, 130, okPost] },
  street: [['clear', 'S', 9, 2, 2.2, 'tree'], ['clear', 'S', 15, 2, 2.2, 'tree'], ['orange', 'S', 9.4, 1.9, 1.05], ['orange', 'S', 14.4, 1.9, 1.05], ['orange', 'S', 20.2, 2, 1.1]],
  glows: [['S', 17, 1.2, 3, 1.8, 2.2, 1.4]],
};

const chemist = (g, w, h) => { ground(g, w, h, '#47494d'); box(g, '#35b04c', w * 0.045, h * 0.38, w * 0.1, h * 0.22), box(g, '#35b04c', w * 0.078, h * 0.22, w * 0.034, h * 0.54), says(g, 'Φ Α Ρ Μ Α Κ Ε Ι Ο', w * 0.58, h * 0.5, w * 0.8, 'plain', h * 0.62, '#35b04c', 800); };
const posters = (g, w, h) => { ground(g, w, h, '#c9c6c0'); [['#3b3230', '#c98f78'], ['#2d3a40', '#5f9d96'], ['#8d8b88', '#d5c1b6'], ['#2b2d30', '#a7b3a6']].forEach(([a, b], k) => { const x = w * (0.02 + 0.245 * k); box(g, a, x, h * 0.06, w * 0.215, h * 0.9), box(g, b, x + w * 0.03, h * 0.16, w * 0.15, h * 0.3), box(g, '#eceae5', x + w * 0.05, h * 0.55, w * 0.1, h * 0.16); }); };
const pharmacy = {
  name: 'konopisopoulou pharmacy', at: AT, seed: 6336, levels: 5, gf: 4.1, fh: 2.95, back: 0, first: 1, sun: true, paint: 0xc3c6cb, slab: [0.22, 0xe4e4e0], flats: { rail: 'bars', iron: 0xe4e4e0, cloth: 0xcfc1a6, stripes: false },
  // narrower than on the map: a garden with shrubs is on its left
  ring: [[-9.3, -20.8, 0], [-6.2, -1, 1], [-14.4, 1, 1], [-17.6, -19.7, 0]],
  frames: { S: { wall: 1 }, W: { wall: 2 } },
  storeys: { 1: [[7.7, 'flats'], [8.44, 'blind']], 2: [[1, 'blind'], [7.4, 'flats'], [13.8, 'flats'], [20.2, 'flats'], [20.95, 'blind']] },
  plain: [['S', 0, null, -0.8, 4.1, 0, 0xc9c6c0], ['W', 0, null, -0.8, 4.1, 0, 0xc3c6cb]],
  panes: [['S', 3.4, 4.9, 0.05, 2.65, 0.05, SHOP, PHARMACY], ['S', 6.1, 7.8, 0, 2.65, 0.05, BIG, PHARMACY], ['W', 3, 4.5, 1, 2.6, 0.04, WINDOW, 0, 1, 1], ['W', 8, 9.5, 1, 2.6, 0.04, WINDOW, 0, 1, 1], ['W', 13, 14.5, 1, 2.6, 0.04, WINDOW, 0, 1, 1]],
  boxes: [['S', 0.1, 8.3, 2.84, 3.95, 0, 0.3, 0x47494d], ['S', -0.4, 9.2, 2.7, 2.82, 0, 1.3, 0x74777a], ['S', 0.1, 8.2, 16.1, 17, 0.4, 0.46, 0xd6d6d2], ['S', -4.4, -0.2, -0.5, 0.55, 1.2, 1.45, 0xbab39f], ['W', 14, 20.9, -0.5, 0.5, 3.7, 3.9, 0xbab39f]],
  hedges: [['S', -3.9, -0.4, 0.6, 1.1], ['W', 15, 20.4, 1.8, 1.1]],
  boards: [['S', 0.12, 8.28, 2.86, 3.93, 0.32, 'chemist', 0.6], ['S', 0.4, 3.3, 0.15, 2.6, 0.05, 'posters', 0.15], ['S', 5, 6, 0.15, 2.6, 0.05, 'poster', 0.15]],
  pictures: { chemist: [680, 90, chemist], posters: [260, 180, posters], poster: [90, 180, (g, w, h) => { ground(g, w, h, '#33343a'), box(g, '#8d4a48', w * 0.15, h * 0.3, w * 0.7, h * 0.3), box(g, '#e8e4de', w * 0.2, h * 0.1, w * 0.6, h * 0.08); }] },
  street: [['clear', 'S', 4.2, 2, 3.4, 'tree'], ['bush', 'S', -2.6, 0.3, 0.9], ['orange', 'S', -3.4, 1.7, 0.7]],
  glows: [['S', 4.2, 1.6, 3.2, 1.4, 2.6, 1.7]],
};

function dramSign(g, w, h) { // the lion of the sign, rampant, near enough
  ground(g, w, h, '#dcc93f'), says(g, 'Wee', w * 0.19, h * 0.5, w * 0.32, 'slab', h * 0.36, '#7c2130'), says(g, 'Dram', w * 0.79, h * 0.5, w * 0.36, 'slab', h * 0.36, '#7c2130'), says(g, 'the', w * 0.44, h * 0.13, w * 0.2, 'brush', h * 0.17, '#7c2130'), says(g, 'Scottish Pub', w * 0.5, h * 0.9, w * 0.5, 'plain', h * 0.12, '#7c2130');
  (g.strokeStyle = '#a02a2e'), (g.lineCap = 'round'); for (const [t, ...p] of [[9, 0.5, 0.32, 0.46, 0.62], [5, 0.49, 0.4, 0.4, 0.3], [5, 0.48, 0.48, 0.38, 0.5], [6, 0.46, 0.62, 0.4, 0.78], [6, 0.47, 0.62, 0.53, 0.8], [4, 0.45, 0.64, 0.56, 0.52], [4, 0.56, 0.52, 0.58, 0.28]]) (g.lineWidth = t), g.beginPath(), g.moveTo(w * p[0], h * p[1]), g.lineTo(w * p[2], h * p[3]), g.stroke(); disc(g, '#a02a2e', w * 0.485, h * 0.27, h * 0.1);
}
/** Clear sheets between posts of wood, the pub behind them. */
const sheets = (trellis) => (g, w, h) => { ground(g, w, h, '#3b3834'); const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, 'rgba(180,180,170,.28)'), f.addColorStop(0.5, 'rgba(90,90,85,.1)'), f.addColorStop(1, 'rgba(190,185,170,.25)'), (g.fillStyle = f), g.fillRect(0, 0, w, h); if (trellis) { for (let x = 4; x < w; x += 13) box(g, 'rgba(128,78,44,.7)', x, h * 0.14, 4, h * 0.72); for (let y = h * 0.14; y < h * 0.86; y += 13) box(g, 'rgba(128,78,44,.7)', 0, y, w, 4); for (const x of [0.25, 0.5, 0.8]) disc(g, '#3e5a36', w * x, h * 0.35, 12), disc(g, '#4a683f', w * x + 9, h * 0.5, 9); } for (const x of [0, 0.5, 1]) box(g, '#8a4f2c', w * x - 7, 0, 14, h); box(g, '#8a4f2c', 0, h * 0.92, w, h * 0.08); };
function paints(g, w, h) {
  ground(g, w, h, '#e9e8e4'); for (let x = 0; x < w; x += 14) box(g, '#d2d0cb', x, 0, 2, h * 0.8);
  [['ΧΡΩΜΑΤΑ', 0.15, 0.12, '#b3262e'], ['ΣΙΔΗΡΙΚΑ', 0.4, 0.12, '#26262a'], ['ΗΛΕΚΤΡΙΚΑ', 0.67, 0.12, '#b3262e'], ['ΥΔΡΑΥΛΙΚΑ', 0.55, 0.36, '#26262a']].forEach(([t, x, y, c]) => says(g, t, w * x, h * y, w * 0.26, 'plain', h * 0.17, c));
  says(g, 'Α', w * 0.13, h * 0.52, w * 0.13, 'plain', h * 0.58, '#c0262c', 900), says(g, 'Κ', w * 0.255, h * 0.52, w * 0.13, 'plain', h * 0.58, '#1f1f22', 900);
  for (let k = 0; k < 9; k++) box(g, '#26262a', w * (0.35 + 0.065 * k), h * 0.58, w * 0.045, h * 0.05), box(g, '#26262a', w * (0.35 + 0.065 * k) + (k % 2) * 8, h * 0.6, w * 0.018, h * 0.14);
  ['#d9d2cf', '#f0efec', '#d7b23a', '#f0efec', '#2b2b2e', '#8fc3cf', '#c88aa0', '#d7b23a', '#69b3a0'].forEach((c, k) => { box(g, '#f7f6f2', w * (0.02 + 0.107 * k), h * 0.83, w * 0.1, h * 0.14), box(g, c, w * (0.035 + 0.107 * k), h * 0.86, w * 0.07, h * 0.08); });
}
const tools = (g, w, h) => { ground(g, w, h, '#2b2f33'); for (let k = 0; k < 40; k++) box(g, ['#7d8a90', '#b04a3a', '#c9b46a', '#4e6f86', '#dcdcd6'][k % 5], w * ((k * 0.137) % 0.94), h * (0.12 + 0.2 * (k % 4)), 9 + (k % 3) * 6, h * 0.11); for (let k = 0; k < 4; k++) disc(g, '#d9d6c6', w * 0.62, h * (0.16 + 0.2 * k), h * 0.075); for (const x of [0, 0.3, 0.36, 0.98]) box(g, '#e3e3df', w * x, 0, 8, h); for (let k = 0; k < 5; k++) box(g, ['#e8e8e4', '#4f8f63', '#e8e8e4'][k % 3], w * (0.42 + 0.1 * k), h * 0.84, 22, h * 0.14); };
const SAND = 0xd9cfb9;
const dram = {
  name: 'konopisopoulou dram', at: AT, seed: 5508, levels: 5, gf: 4.2, fh: 3, back: 0, first: 1, sun: true, paint: SAND, slab: [0.32, 0xe6e3da], flats: { rail: 'bars', iron: 0x6d685f, cloth: 0x3f6f97, stripes: false },
  ring: [[52, -26.3, 0], [52.9, -15, 1], [35.2, -12.4, 1], [34, -24.6, 0]],
  frames: { S: { wall: 1 }, W: { wall: 2 } },
  storeys: { 1: [[5.9, 'flats'], [11.6, 'flats'], [17.3, 'flats'], [17.89, 'blind']], 2: [[0.6, 'blind'], [6.4, 'flats'], [12.26, 'flats']] },
  plain: [['S', 0, 7.2, -0.8, 4.2, 0, 0xb39a72], ['S', 7.2, 9.6, -0.8, 4.2, 0, 0x8a705c], ['S', 9.6, null, -0.8, 4.2, 0, 0xd6d4cd], ['W', 0, null, -0.8, 4.2, 0, 0xb39a72]],
  panes: [['S', 7.6, 9.1, 0.1, 3.1, 0.04, DOOR]],
  boxes: [
    ['S', 0, 7, 0, 2.75, 0, 1.2, 0x5a4030], ['W', 1.5, 12.26, 0, 2.75, 0, 1.2, 0x5a4030], ['S', -1.2, 0, 0, 2.74, 0, 1.19, 0x5a4030],
    ['S', 9.6, 17.6, 2.85, 4.12, 0, 0.35, 0xe3e2dd], ['S', 7.2, 7.5, -0.8, 4.1, 0, 0.12, 0x6f5747], ['S', 9.3, 9.6, -0.8, 4.1, 0, 0.12, 0x6f5747], ['S', 0, 17.89, 16.2, 17.1, 1, 1.06, 0xd8d5cc], ['W', 0.6, 12.26, 16.2, 17.1, 1, 1.06, 0xd8d5cc],
    ['S', 3, 16.5, 18.6, 18.72, -3.4, 0.6, 0x9a5b45], ...[3.2, 9.6, 16].map((u) => ['S', u, u + 0.14, 16.2, 18.6, 0.3, 0.44, 0x8d8880]),
  ],
  cloths: [['S', -1.3, 7.2, 3.3, 1.55, 0.5, 0xd9cdb6], ['W', 1.3, 12.3, 3.3, 1.55, 0.5, 0xcfc6b4], ['S', 9.5, 17.6, 2.8, 1.5, 0.25, 0xe2dfd6],
    ...up(4, 4.2, 3, (y, k) => [[0.2, 5.8], [6, 11.5], [11.8, 17.2]].map(([a, z], n) => ['S', a, z, y + 2.6, 1.45, 0.75 + 0.15 * ((k + n) % 3), [0x44749c, 0x4d7ba0, 0x3c6890][(k + n) % 3]])), ...up(4, 4.2, 3, (y, k) => [['W', 1, 6.2, y + 2.6, 1.45, 0.8, 0x39669a], ['W', 6.6, 12.1, y + 2.6, 1.45, 1.1 - 0.2 * (k % 2), 0x3f70a4]])],
  boards: [['S', -0.5, 1.7, 3.32, 4.12, 0.12, 'dram', 0.4], ['S', 0, 2.6, 0.05, 2.72, 1.22, 'clear', 0.12], ['S', 2.6, 7, 0.05, 2.72, 1.22, 'trellis', 0.12], ['W', 1.5, 6.9, 0.05, 2.72, 1.22, 'clear', 0.1], ['W', 6.9, 12.2, 0.05, 2.72, 1.22, 'trellis', 0.12],
    ['S', 9.62, 17.58, 2.88, 4.1, 0.37, 'paints', 0.3], ['S', 9.8, 17.5, 0.02, 2.65, 0.06, 'tools', 0.15]],
  pictures: { dram: [230, 84, dramSign], clear: [220, 180, sheets(false)], trellis: [300, 180, sheets(true)], paints: [700, 107, paints], tools: [500, 171, tools] },
  street: [['clear', 'S', 8, 2.5, 5, 'tree'], ['clear', 'W', 7, 2, 4, 'stuff']],
  glows: [['S', 3.6, 2.4, 3.2, 2.6, 1.8, 1], ['S', 13.6, 1.4, 3.2, 2.2, 2, 1.6]],
};

const slats = (g, w, h) => { ground(g, w, h, '#928d86'); for (let x = 0; x < w; x += 10) box(g, x % 30 ? '#77726c' : '#68645e', x, 0, 2, h); for (const x of [0.08, 0.31, 0.52, 0.77]) box(g, '#5d5047', w * x, h * 0.05, 3, h * 0.13); };
/** Empty shops: dark panes, and notices with nothing that one could read. */
const vacant = (g, w, h) => { ground(g, w, h, '#33373a'); box(g, 'rgba(200,210,215,.08)', w * 0.1, 0, w * 0.2, h), box(g, '#cdccc6', w * 0.5 - 4, 0, 8, h), box(g, '#cdccc6', 0, 0, 7, h), box(g, '#cdccc6', w - 7, 0, 7, h), box(g, '#cdccc6', 0, 0, w, 7); box(g, '#efe9e4', w * 0.62, h * 0.3, w * 0.17, h * 0.13), box(g, '#c23a34', w * 0.64, h * 0.345, w * 0.13, h * 0.035); };
const cafe = (g, w, h) => {
  ground(g, w, h, '#2c302f'), box(g, '#b9c4ba', 0, 0, w * 0.05, h), box(g, '#b9c4ba', w * 0.95, 0, w * 0.05, h), box(g, '#b9c4ba', 0, h * 0.3, w, h * 0.02), box(g, '#b9c4ba', 0, h * 0.45, w * 0.66, h * 0.02); for (const x of [0.36, 0.66]) box(g, '#a7b3aa', w * x, 0, 4, h * 0.3);
  (g.strokeStyle = '#21a08e'), (g.lineWidth = 9), (g.lineCap = 'round'), g.beginPath(), g.moveTo(w * 0.12, h * 0.25), g.lineTo(w * 0.13, h * 0.12), g.quadraticCurveTo(w * 0.27, h * 0.05, w * 0.28, h * 0.25), g.stroke(), g.beginPath(), g.ellipse(w * 0.5, h * 0.17, w * 0.1, h * 0.075, 0, 0, 7), g.stroke(), g.beginPath(), g.ellipse(w * 0.79, h * 0.18, w * 0.08, h * 0.06, 0, 0, 7), g.stroke(), g.beginPath(), g.moveTo(w * 0.88, h * 0.11), g.lineTo(w * 0.89, h * 0.25), g.moveTo(w * 0.42, h * 0.05), g.lineTo(w * 0.58, h * 0.05), g.stroke();
  box(g, '#a9b9a2', w * 0.05, h * 0.78, w * 0.6, h * 0.22), box(g, '#17191a', w * 0.68, h * 0.34, w * 0.25, h * 0.66), box(g, '#e8b46a', w * 0.2, h * 0.55, w * 0.1, h * 0.015);
};
const YELLOW = 0xcfb27a, PEARL = 0xdedad0;
const noa = {
  name: 'konopisopoulou noa', at: AT, seed: 5515, levels: 6, gf: 4.6, fh: 2.95, back: 1, first: 1, sun: true, paint: YELLOW, slab: [0.36, PEARL], flats: { rail: 'wall', iron: 0x77756f, cloth: 0xe0d5c2, stripes: false },
  ring: [[62.2, -30.7, 2], [64.7, -31, 2], [64.6, -32.4, 0], [78.5, -33.7, 1], [78.5, -18.4, 1], [62.5, -16.8, 0]],
  frames: { E: { wall: 3 }, S: { wall: 4 } },
  storeys: { 3: [[7.4, 'flats'], [14.6, 'flats'], [15.3, 'blind']], 4: [[0.7, 'blind'], [5.8, 'flats'], [10.9, 'flats'], [16.08, 'flats']] },
  plain: [['S', 0, 4, -0.8, 4.6, 0, 0xb4bfb4], ['S', 4, null, -0.8, 4.6, 0, YELLOW], ['E', 0, 3, -0.8, 4.6, 0, YELLOW], ['E', 3, null, -0.8, 4.6, 0, 0xb8b0a0]],
  panes: [['E', 5, 6.6, 0, 2.5, 0.04, DOOR], ['E', 8.5, 10, 1.4, 3, 0.04, WINDOW, 0, 1, 1], ['E', 11.8, 13.3, 1.4, 3, 0.04, WINDOW, 0, 1, 1]],
  boxes: [['S', 4.1, 16.2, 2.6, 4.25, 0, 0.28, 0x89847d], ['E', -0.28, 2.6, 2.6, 4.24, 0, 0.28, 0x89847d], ['S', 3.95, 4.05, 2.35, 2.95, 0.1, 0.8, 0x1b9c8b], ...[8.15, 12.1, 15.55].map((u) => ['S', u, u + 0.5, -0.8, 2.6, 0, 0.12, YELLOW])],
  boards: [['S', 0.4, 3.85, 0.05, 4.1, 0.06, 'cafe', 0.25], ['S', 4.1, 16.2, 2.62, 4.23, 0.3, 'slats'], ['E', -0.28, 2.6, 2.62, 4.22, 0.3, 'slat'], ['S', 4.4, 8.1, 0, 2.55, 0.06, 'vacant'], ['S', 8.7, 12.05, 0, 2.55, 0.06, 'vacant'], ['S', 12.65, 15.5, 0, 2.55, 0.06, 'vacant'], ['E', 0.3, 2.5, 0, 2.55, 0.06, 'vacant']],
  pictures: { cafe: [300, 352, cafe], slats: [600, 80, slats], slat: [140, 80, slats], vacant: [220, 160, vacant] },
  glows: [['S', 2.1, 1.3, 2.6, 2.2, 2, 1.3]],
};

const wood = (word) => (g, w, h) => { ground(g, w, h, '#7d5a42'); for (let y = 0; y < h; y += 11) box(g, '#54392a', 0, y, w, 2.5); if (!word) return; const n = word.length, a = w * 0.42; [...word].forEach((c, k) => { const x = a + ((w * 0.55) * (k + 0.5)) / n; says(g, c, x + 3, h * 0.55, 99, 'comic', h * 0.6, '#2d1d15', 800), says(g, c, x, h * 0.51, 99, 'comic', h * 0.6, '#ece6dc', 800); }); says(g, 'παραδοσιακό', w * 0.27, h * 0.45, w * 0.24, 'brush', h * 0.36, '#2f1a14'); };
/** The round badge of the butcher, with three animals. */
const badge = (g, w, h) => { ground(g, w, h, '#7d5a42'); for (let y = 0; y < h; y += 11) box(g, '#54392a', 0, y, w, 2.5); disc(g, '#e9e5dc', w / 2, h / 2, h * 0.47), disc(g, '#2c2826', w / 2, h / 2, h * 0.43), disc(g, '#e9e5dc', w / 2, h / 2, h * 0.31); for (const [x, y, s] of [[0.37, 0.45, 1], [0.6, 0.47, 0.9], [0.5, 0.64, 0.6]]) box(g, '#2c2826', w * x - 9 * s, h * y - 5 * s, 20 * s, 9 * s), box(g, '#2c2826', w * x - 14 * s, h * y - 8 * s, 7 * s, 7 * s), box(g, '#2c2826', w * x - 8 * s, h * y, 3 * s, 9 * s), box(g, '#2c2826', w * x + 7 * s, h * y, 3 * s, 9 * s); };
const claret = (g, w, h) => { ground(g, w, h, '#5a1f29'), says(g, 'Λογιστικό - Φοροτεχνικό', w * 0.62, h * 0.07, w * 0.7, 'plain', h * 0.062, '#e2d3cf'), says(g, 'Γραφείο', w * 0.62, h * 0.15, w * 0.3, 'plain', h * 0.062, '#e2d3cf'); box(g, '#8a6a50', w * 0.3, h * 0.22, w * 0.62, h * 0.78), box(g, '#a99c8b', w * 0.32, h * 0.26, w * 0.3, h * 0.56), box(g, '#2b2624', w * 0.68, h * 0.26, w * 0.2, h * 0.74); disc(g, '#cfc5bd', w * 0.13, h * 0.2, h * 0.09); for (const [x, y] of [[0.06, 0.45], [0.16, 0.52], [0.09, 0.7]]) box(g, '#cfc5bd', w * x, h * y, w * 0.09, h * 0.07); };
const counter = (g, w, h) => { ground(g, w, h, '#241f1d'); box(g, '#6e5a48', w * 0.08, h * 0.18, w * 0.84, h * 0.2), box(g, '#c7ddd6', w * 0.1, h * 0.52, w * 0.8, h * 0.16), box(g, '#a84a42', w * 0.13, h * 0.58, w * 0.74, h * 0.08), box(g, '#dfe6e2', w * 0.1, h * 0.68, w * 0.8, h * 0.24); for (const x of [0, 0.5, 1]) box(g, '#3a302a', w * x - 5, 0, 10, h); disc(g, '#8f8a82', w * 0.28, h * 0.17, h * 0.1), disc(g, '#241f1d', w * 0.28, h * 0.17, h * 0.075); };
const ORANGE = 0xb9672c, ROUGH = 0xd3c8b2;
const butcher = {
  name: 'konopisopoulou butcher', at: AT, seed: 16926, levels: 5, gf: 5.6, fh: 2.95, back: 0, first: 1, sun: true, paint: ROUGH, slab: [0.36, 0xdfd8c9], flats: { rail: 'wall', iron: 0x57534d, cloth: 0xc8792f, stripes: false }, worn: 0.35,
  ring: [[62.4, -1.9, 1], [76.5, -4.5, 1], [77.4, 9, 0], [66.7, 9.9, 2], [66.4, 6.2, 2], [63, 6.5, 0]],
  frames: { N: { wall: 0 }, E: { wall: 1 } },
  storeys: { 0: [[3.7, 'blind', { tint: 0xd9d6cc }], [8.6, 'flats'], [13.5, 'flats'], [14.34, 'blind']], 1: [[0.6, 'blind'], [6.6, 'flats'], [12.6, 'flats'], [13.53, 'blind']] },
  plain: [['N', 0, null, -0.8, 5.6, 0, 0xb39a6c], ['E', 0, null, -0.8, 5.6, 0, 0xb39a6c]],
  panes: [['N', 0.5, 3.6, 3.75, 5.2, 0.04, BIG, OFFICE, 2], ['N', 4.2, 7.4, 3.75, 5.2, 0.04, BIG, OFFICE, 2], ['N', 8, 13.2, 3.75, 5.2, 0.04, BIG, OFFICE, 3], ['E', 9, 13, 3.75, 5.2, 0.04, BIG, OFFICE, 2], ['N', 13.1, 14.1, 0, 2.2, 0.04, DOOR], ['E', 3, 4.6, 0, 2.5, 0.04, DOOR], ['E', 6, 8, 1, 2.5, 0.04, WINDOW, 0, 1, 1],
    ...up(4, 5.6, 2.95, (y, k) => [['N', 1.2, 2.3, y + 0.9, y + 2.2, 0.04, WINDOW, 0, 1, k + 1]])],
  boxes: [['N', -0.25, 7.9, 2.75, 3.6, 0, 0.25, 0x7d5a42], ['E', 8.8, 13.53, 2.75, 3.59, 0, 0.25, 0x7d5a42], ['N', 8, 14.2, 2.8, 3.6, 0, 0.2, ORANGE], ['N', 0, 1.2, -0.8, 1.35, 0, 0.12, 0x8a4a30], ['N', 0, 0.3, 1.35, 2.75, 0, 0.12, 0x8a4a30], ['E', 13.1, 13.53, -0.8, 2.75, 0, 0.12, 0x8a4a30]],
  boards: [['N', 0, 1, 2.77, 3.58, 0.29, 'badge', 0.2], ['N', 1, 7.9, 2.77, 3.58, 0.27, 'name', 0.35], ['E', 8.8, 13.5, 2.77, 3.57, 0.27, 'wood', 0.1], ['N', 1.3, 7.8, 0.05, 2.7, 0.06, 'counter', 0.35], ['E', 9, 13, 0.05, 2.7, 0.06, 'counter', 0.35], ['N', 7.95, 13, 0, 2.75, 0.06, 'claret', 0.1]],
  pictures: { badge: [116, 94, badge], name: [660, 78, wood('ΚΡΕΟΠΩΛΕΙΟ')], wood: [300, 52, wood()], counter: [400, 163, counter], claret: [400, 218, claret] },
  street: [['clear', 'N', 7, 1.8, 5, 'tree']],
  glows: [['N', 4.4, 1.3, 3.4, 2.8, 2.2, 1.5]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '27_18': { 5813: market, 6874: mattress, 17544: pilotis, 6876: okMarket, 6336: pharmacy }, '28_18': { 5508: dram, 5515: noa, 16926: butcher } };
