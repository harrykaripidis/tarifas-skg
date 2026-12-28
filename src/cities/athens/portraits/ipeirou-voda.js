// Ηπείρου with Μιχαήλ Βόδα. Measured on Mapillary 535748158078496, 106225092069193, 128247582898739, 521976266299382, 722399165442399, 371081408265949, 789918618656755, 1950679905117035,
// 190337413317194, 1045936849608101, 484622243360278 and 130857299524718 (all April 2022). The cameras stand some metres off across the street, so lengths are taken as shares of the map's walls.
import { BIG, CAFE, DOOR, MARKET, OFFICE, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [-864, -1684];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const scrawl = (g, x, y, w, h, col, seed, line) => { // angular strokes laid over each other: a tag that says nothing
  const r = dice(seed * 7919), n = Math.max(3, Math.round(w / h / 0.8)), b = w / n; (g.strokeStyle = col), (g.lineWidth = line), (g.lineCap = g.lineJoin = 'round'), g.beginPath();
  for (let k = 0; k < n; k++) {
    const a = x + b * k, X = () => a + b * (1.25 * r() - 0.1), top = y + h * 0.2 * r(), foot = y + h * (0.8 + 0.25 * r());
    g.moveTo(a + b * 0.15 * r(), top), g.lineTo(a + b * 0.3 * r(), foot);
    if (r() < 0.5) g.moveTo(a, top + h * 0.1), g.bezierCurveTo(a + b * 1.3, top - h * 0.1, a + b * 1.1, y + h * 0.6, a + b * 0.1, y + h * 0.5), g.lineTo(X(), foot); else g.moveTo(a + b * 0.95, top + h * 0.15), g.bezierCurveTo(a - b * 0.2, top - h * 0.2, a - b * 0.3, foot + h * 0.2, a + b * 0.9, foot - h * 0.1), g.quadraticCurveTo(a + b * 1.1, y + h * 0.4, a + b * 0.4, y + h * 0.5);
  }
  g.stroke();
};
const strokes = (g, x, y, w, h, col) => { g.fillStyle = col; for (let k = 0; k < w / h; k++) if (k % 6 !== 5) g.fillRect(x + k * h, y, h * 0.6, h); };
const lattice = (g, x, y, w, h, step, col) => { g.save(), g.beginPath(), g.rect(x, y, w, h), g.clip(), (g.strokeStyle = col), (g.lineWidth = 1.2), g.beginPath(); for (let a = -h; a < w; a += step) g.moveTo(x + a, y), g.lineTo(x + a + h, y + h), g.moveTo(x + a + h, y), g.lineTo(x + a, y + h); g.stroke(), g.restore(); };

const sheet = (paint) => (g, w, h) => {
  ground(g, w, h, '#8d9192'); for (let x = 0; x < w; x += 7) (g.fillStyle = x % 98 ? 'rgba(60,66,70,.35)' : 'rgba(40,44,48,.7)'), g.fillRect(x, 0, 2.5, h);
  paint(g, w, h);
};
const east1 = sheet((g, w, h) => { scrawl(g, w * 0.08, h * 0.18, w * 0.78, h * 0.62, '#26282b', 7, 7), scrawl(g, w * 0.02, h * 0.3, w * 0.08, h * 0.4, '#26282b', 5, 3); });
const east2 = sheet((g, w, h) => { scrawl(g, w * 0.04, h * 0.12, w * 0.8, h * 0.7, '#a3303a', 11, 8), scrawl(g, w * 0.05, h * 0.16, w * 0.8, h * 0.7, '#d9a3a5', 11, 1.5); });
const south = sheet((g, w, h) => {
  scrawl(g, w * 0.01, h * 0.15, w * 0.12, h * 0.55, '#eceeed', 3, 3), scrawl(g, w * 0.15, h * 0.28, w * 0.14, h * 0.5, '#c4262e', 9, 6), scrawl(g, w * 0.32, h * 0.4, w * 0.09, h * 0.42, '#c4262e', 21, 4);
  scrawl(g, w * 0.4, h * 0.12, w * 0.18, h * 0.5, '#6fa9c4', 13, 3), scrawl(g, w * 0.54, h * 0.06, w * 0.17, h * 0.2, '#2b2d30', 15, 4), scrawl(g, w * 0.63, h * 0.35, w * 0.06, h * 0.45, '#b98f35', 17, 4);
  for (const [grow, col] of [[7, '#4fd6c8'], [4, '#15191b'], [0, '#3dbcb4']]) { g.fillStyle = col; for (const [x, y, r] of [[0.77, 0.36, 0.17], [0.76, 0.66, 0.17], [0.81, 0.72, 0.2], [0.86, 0.55, 0.19], [0.9, 0.7, 0.2], [0.965, 0.3, 0.11]]) g.beginPath(), g.arc(w * x, h * y, h * r + grow, 0, 7), g.fill(); }
  scrawl(g, w * 0.76, h * 0.3, w * 0.15, h * 0.45, '#15191b', 4, 3);
});

const CHALK = 0xdcdad3, E7 = 27.95 / 7, S5 = 17.73 / 5, floors6 = [0, 1, 2, 3, 4, 5];
const office = {
  name: 'ipeirou-voda office', at: AT, seed: 23393, levels: 7, gf: 4.1, fh: 3.1, back: 0, first: 9, paint: CHALK, slab: [0.2, CHALK],
  ring: [[-3.7, -33.2, 1], [-4.5, -5.3, 1], [-22.2, -5.8, 0], [-21.8, -19.5, 2], [-13.7, -19.3, 2], [-13.3, -33.5, 0]],
  frames: { E: { wall: 0 }, S: { wall: 1 } },
  storeys: { 0: [[27.95, 'blind']], 1: [[17.73, 'blind']] },
  worn: 0.3,
  plain: [['E', 0, null, -0.8, 4.1, 0, 0xc9c6be], ['S', 0, null, -0.8, 4.1, 0, 0xc9c6be]],
  panes: [
    ['E', 0.7, 27.5, 2.3, 3.45, 0.04, BIG, OFFICE, 14], ['S', 0.4, 17, 2.3, 3.45, 0.04, BIG, OFFICE, 10],
    ...floors6.flatMap((k) => [['E', 0.15, 27.8, 4.5 + 3.1 * k, 6.75 + 3.1 * k, 0.04, BIG, OFFICE, 21, k + 1], ['S', 0.15, 17.2, 4.5 + 3.1 * k, 6.75 + 3.1 * k, 0.04, BIG, OFFICE, 15, k + 1]]),
  ],
  boxes: [
    ...floors6.flatMap((k) => [['E', 0, 27.95, 5.12 + 3.1 * k, 5.22 + 3.1 * k, 0, 0.1, 0xc2c1bb], ['S', 0, 17.2, 5.12 + 3.1 * k, 5.22 + 3.1 * k, 0, 0.1, 0xc2c1bb], ['E', 0, 27.95, 3.65 + 3.1 * k, 4.45 + 3.1 * k, 0, 0.18, CHALK], ['S', 0, 17.73, 3.65 + 3.1 * k, 4.45 + 3.1 * k, 0, 0.18, CHALK]]),
    ...[0, 1, 2, 3, 4, 5, 6, 7].map((k) => ['E', Math.min(k * E7, 27.7), Math.min(k * E7, 27.7) + 0.24, 3.6, 23.1, 0, 0.36, 0xe4e2dc]), ...[0, 1, 2, 3, 4].map((k) => ['S', k * S5, k * S5 + 0.24, 3.6, 23.1, 0, 0.36, 0xe4e2dc]),
    ['S', 5.2, 7.95, 2.35, 3.5, 0.04, 0.1, 0xd0d62a], ['S', 17.1, 17.73, -0.8, 22.7, 0, 0.2, 0xe4e2dc], ['E', 0, 0.6, -0.8, 3.65, 0, 0.2, 0xd6d3cb],
    ...[4.6, 8, 11.6].map((u) => ['S', u, u + 0.5, -0.8, 3.65, 0, 0.12, 0xdad8d0]), ...[1, 2, 3, 4, 5, 6].map((k) => ['E', k * E7, k * E7 + 0.4, -0.8, 3.65, 0, 0.12, 0xdad8d0]),
  ],
  rails: [['S', 0, 4.6, 0, 2.3, 0.5, 'bars', 0xd9dad6]],
  boards: [['E', 0.65, 13.6, 0, 2.2, 0.4, 'iv sheet black'], ['E', 13.6, 26.6, 0, 2.2, 0.4, 'iv sheet red'], ['S', 4.6, 17.05, 0, 2.3, 0.4, 'iv sheet south'], ['S', 12.6, 15.4, 2.3, 2.85, 0.14, 'iv moving'], ['E', 0.8, 3.3, 2.25, 2.65, 0.14, 'iv moving'], ['E', 7.2, 9.7, 2.25, 2.65, 0.14, 'iv moving']],
  pictures: {
    'iv sheet black': [560, 95, east1], 'iv sheet red': [560, 95, east2], 'iv sheet south': [600, 111, south],
    'iv moving': plate(300, 90,  '#c23a2c', [['Μεταφερόμαστε', 0.52, 'plain', 42, '#f6f1ec']]),
  },
  street: [['clear', 'E', 1.8, 8.2, 1, 'tree'], ['clear', 'E', 9.5, 1.3, 1.5, 'tree'], ['clear', 'E', 16.8, 8.8, 1, 'tree'], ['clear', 'E', 24.5, 1.9, 1.5, 'tree'],
    ['mulberry', 'E', 3.8, 1.7, 0.8], ['mulberry', 'E', 8.8, 1.7, 0.75], ['mulberry', 'E', 15, 1.7, 0.8], ['mulberry', 'E', 19.7, 1.7, 0.8], ['mulberry', 'E', 26.6, 1.7, 0.8],
    ['mulberry', 'S', 6.8, 1.9, 0.95], ['mulberry', 'S', 12.2, 1.9, 0.75], ...[10.2, 13.8, 15.6, 17].map((u) => ['bollard', 'S', u, 2.3])],
};

const bakery = (g, w, h) => { // the panes are covered inside by white paper with the shop's badge
  ground(g, w, h, '#dfe9dc'); const x = w * 0.5, y = h * 0.42;
  for (const [grow, col] of [[8, '#8c1f22'], [4, '#e8d51f']]) (g.fillStyle = col), g.beginPath(), g.arc(x, y - h * 0.1, h * 0.24 + grow, 0, 7), g.fill(), g.beginPath(), g.ellipse(x, y + h * 0.07, w * 0.27 + grow, h * 0.15 + grow, 0, 0, 7), g.fill();
  says(g, 'ΑΡΤΟΣ & ΓΛΥΚΑ', x, y - h * 0.22, w * 0.24, 'plain', h * 0.06, '#8c1f22'), says(g, 'ΨΩΜΙ ΜΕ ΠΡΟΖΥΜΙ', x, y + h * 0.05, w * 0.48, 'plain', h * 0.115, '#6d5312');
  (g.strokeStyle = '#8a6a14'), (g.lineWidth = 3); for (const d of [-14, 0, 14]) g.beginPath(), g.ellipse(x + d, y - h * 0.09, 4, 11, d * 0.03, 0, 7), g.stroke();
  (g.fillStyle = '#7d2024'), g.fillRect(0, h * 0.58, w, h * 0.14), says(g, 'ΨΩΜΙ - ΓΛΥΚΑ - ΚΑΦΕΔΕΣ - ΤΥΡΟΠΙΤΕΣ', x, h * 0.655, w * 0.94, 'plain', h * 0.1, '#ecd62a');
  (g.fillStyle = '#3a3029'), g.fillRect(0, h * 0.78, w, h * 0.22), (g.fillStyle = '#c9762a'), g.fillRect(0, h * 0.86, w * 0.6, h * 0.14);
};
const counter = (g, w, h) => {
  ground(g, w, h, '#2b2723'), (g.fillStyle = '#d8cfae'), g.fillRect(0, 0, w, h * 0.2), (g.fillStyle = '#c9b23a'), g.fillRect(w * 0.25, 0, w * 0.4, h * 0.1); const r = dice(5);
  for (let y = 0; y < 4; y++) { (g.fillStyle = '#b9b4aa'), g.fillRect(w * 0.03, h * (0.36 + 0.12 * y), w * 0.9, 3); for (let k = 0; k < 13; k++) (g.fillStyle = ['#c98f45', '#a8662c', '#d9b173'][Math.floor(3 * r())]), g.beginPath(), g.ellipse(w * (0.07 + 0.068 * k), h * (0.34 + 0.12 * y), 9, 5, 0, 0, 7), g.fill(); }
  (g.fillStyle = '#d07a24'), g.fillRect(0, h * 0.82, w * 0.6, h * 0.18), (g.fillStyle = '#8f8e8a'), g.fillRect(w * 0.6, h * 0.78, w * 0.4, h * 0.22);
};
const mini = (g, w, h) => {
  ground(g, w, h, '#b8b9c6'); for (let k = 0; k < 40; k++) (g.fillStyle = k % 2 ? '#7a4f63' : '#e8e4e0'), g.fillRect((w * k) / 40, 0, w / 40, 7), g.fillRect((w * k) / 40, h - 7, w / 40, 7);
  (g.fillStyle = '#3f6f9f'), g.fillRect(12, 11, w - 24, h - 22); says(g, 'MINI MARKET', w / 2, h * 0.26, w * 0.84, 'plain', h * 0.22, '#c32a4a', 800), says(g, 'BHUYAN', w / 2, h * 0.53, w * 0.7, 'plain', h * 0.23, '#e5d63c', 800);
  strokes(g, w * 0.36, h * 0.74, w * 0.28, 9, '#d9cf6a'), (g.fillStyle = '#e9edf2'), g.fillRect(w * 0.1, h * 0.72, 26, 16), (g.fillStyle = '#2d62a8'); for (const y of [0, 7, 13]) g.fillRect(w * 0.1, h * 0.72 + y, 26, 3); (g.fillStyle = '#1d6b4a'), g.fillRect(w * 0.84, h * 0.72, 26, 16), (g.fillStyle = '#c8303a'), g.beginPath(), g.arc(w * 0.84 + 12, h * 0.72 + 8, 5, 0, 7), g.fill();
};
const strip = (g, w, h) => { ground(g, w, h, '#e3d23a'); for (const [x, c] of [[0.03, '#3a6fae'], [0.1, '#c2453a'], [0.17, '#e9e7e0'], [0.74, '#4d8a5a'], [0.81, '#c2453a'], [0.88, '#3a6fae']]) (g.fillStyle = c), g.fillRect(w * x, 6, w * 0.055, h - 12); says(g, 'MINI MARKET', w * 0.48, h * 0.54, w * 0.44, 'plain', h * 0.68, '#b52c48', 800); };
const front = (g, w, h) => { mini(g, w, h * 0.83), g.save(), g.translate(0, h * 0.83), strip(g, w, h * 0.17), g.restore(); };
const stall = (g, w, h) => {
  ground(g, w, h, '#1f6fa3'); const r = dice(8); (g.fillStyle = '#20201f'), g.fillRect(w * 0.08, 0, w * 0.84, h);
  for (let k = 0; k < 90; k++) { const x = r(); if (x > 0.42 && x < 0.62) continue; (g.fillStyle = ['#d8c23a', '#c9c4b8', '#b63a34', '#4d8a5a', '#e4e1da', '#c97f2e'][k % 6]), g.beginPath(), g.arc(w * (0.1 + 0.8 * x), h * (0.08 + 0.86 * r()), 6 + 7 * r(), 0, 7), g.fill(); }
};
const railed = (g, w, h) => { ground(g, w, h, '#2f2d2a'), (g.fillStyle = '#242220'); for (let y = 0; y < h; y += 9) g.fillRect(0, y, w, 3); (g.fillStyle = '#85827a'); for (let x = 2; x < w; x += 8) g.fillRect(x, h * 0.05, 3, h * 0.95); g.fillRect(0, h * 0.12, w, 4), g.fillRect(0, h * 0.8, w, 4); };
const box = (f, u, y) => [f, u, u + 0.95, y, y + 0.72, 0, 0.42, 0xd6d3ca];

const GREY = 0x8d9095, DARK = 0x3b3a3a;
const baker = {
  name: 'ipeirou-voda baker', at: AT, seed: 20242, levels: 7, gf: 5.5, fh: 3.05, back: 1, first: 1, sun: true, paint: 0xb4aea3, slab: [0.24, 0xd3cfc4],
  ring: [[6.4, -4.5, 1], [7.1, -20.5, 0], [18.4, -20.0, 2], [18.3, -17.5, 2], [24.2, -17.3, 0], [23.5, -3.7, 1]],
  frames: { W: { wall: 0 }, S: { wall: 5 } },
  flats: { rail: 'wall', iron: 0xcfcabf, cloth: 0x4b6c98, stripes: false },
  storeys: { 0: [[8, 'flats'], [16.02, 'flats']], 5: [[8.6, 'flats'], [17.12, 'flats']] },
  plain: [['W', 0, null, -0.8, 5.5, 0, DARK], ['S', 0, 8.5, -0.8, 5.5, 0, DARK], ['S', 8.5, 11.9, -0.8, 5.5, 0, 0x6f6c66, 0.4], ['S', 11.9, null, -0.8, 5.5, 0, 0x4a4640, 0.6]],
  panes: [['W', 6, 9.6, 0.15, 2.75, 0.05, BIG, SMALL], ['S', 1.05, 2.65, 0, 2.7, 0.05, SHOP, CAFE], ['S', 9.1, 10.8, 0, 2.7, 0.05, DOOR], ['S', 8.95, 11.4, 3.75, 5.1, 0.05, BIG, 0, 3], ['S', 12.1, 16.9, 3, 5.1, 0.04, BIG, 0, 3]],
  boxes: [
    ['W', 5.85, 9.7, 2.85, 5.25, 0, 0.1, GREY], ['W', 10.75, 15.6, 2.85, 5.25, 0, 0.1, GREY], ['S', 1, 2.7, 3.3, 5.3, 0, 0.1, GREY], ['S', 1, 2.7, 2.75, 3.2, 0, 0.35, 0x5a5552], ['S', 3.2, 7.4, 2.85, 5.3, 0, 0.1, GREY],
    ['S', 0.1, 0.75, 2.6, 3, 0.15, 0.18, 0x24407c], ['S', 2.7, 3.1, -0.8, 5.4, 0, 0.12, 0x5f2229], ['S', 0, 0.85, -0.8, 5.4, 0, 0.15, 0x6c6a66], ['W', 15.65, 16.02, -0.8, 5.4, 0, 0.15, 0x6c6a66], ['W', 9.8, 10.6, -0.8, 5.4, 0, 0.12, 0x5a5856],
    ['S', 1.05, 1.4, 0, 2.7, 0.05, 0.1, 0xb4532a], ['S', 7.85, 8.45, 0, 2.7, 0, 0.08, 0x8e2b2a], ['S', 11.95, 17.05, 2.72, 2.92, 0, 0.12, 0x5f958f], ['S', 8.9, 11.5, 3.5, 3.65, 0, 0.5, 0x8a867e],
    box('W', 9.75, 3.1), box('W', 5.15, 3.4), box('S', 7.75, 3.2), box('S', 11.3, 3),
  ],
  rails: [['S', 8.95, 11.45, 3.65, 0.5, 0.48, 'bars', 0x2a2928]],
  cloths: [['W', 8.6, 15.4, 8.2, 1.6, 1, 0x5f7fa3], ['W', 1, 7.6, 11.25, 1.5, 0.6, 0x3f7f68], ['W', 8.6, 15.4, 11.25, 1.6, 0.9, 0x54779f], ['W', 1, 15.4, 14.3, 1.5, 0.5, 0x2f7f66], ['S', 0.5, 7.4, 8.2, 1.7, 1.1, 0x5f7fa8], ['S', 9.4, 16.6, 8.2, 1.6, 0.7, 0x6b86a6], ['S', 0.5, 8, 11.25, 1.7, 1.1, 0x44699b], ['S', 0.5, 8, 14.3, 1.5, 0.4, 0x2c8267], ['S', 0.5, 16.6, 20.4, 1.5, 0.7, 0x1f8f6a]],
  boards: [['W', 0.95, 5.1, 2.6, 5.15, 0.14, 'iv mini', 0.2], ['W', 0.95, 5.1, 0, 2.6, 0.06, 'iv stall', 0.15], ['W', 10.8, 15.55, 0.05, 2.8, 0.07, 'iv counter', 0.2], ['S', 3.25, 7.35, 0.05, 2.8, 0.07, 'iv bakery', 0.2], ['S', 12, 17, 0, 2.7, 0.12, 'iv railed']],
  pictures: {
    'iv mini': [340, 209, front], 'iv stall': [280, 176, stall], 'iv counter': [330, 191, counter], 'iv bakery': [360, 241, bakery], 'iv railed': [250, 135, railed],
  },
  glows: [['W', 3, 1.2, 3, 3, 2, 1], ['W', 13.2, 1.2, 2.6, 2.8, 1.9, 1], ['S', 3.5, 1.2, 2.8, 3, 1.9, 1]],
  street: [['clear', 'W', -1.2, 2.4, 1.5, 'tree'], ['clear', 'W', 6.1, 9.7, 1, 'tree'], ['clear', 'W', 13.8, 2.7, 1.5, 'tree'], ['clear', 'S', 1, 9, 1, 'tree'], ['clear', 'S', 16, 9.2, 1, 'tree'],
    ['mulberry', 'W', -0.8, 2.6, 0.8], ['mulberry', 'W', 11, 2.6, 0.85], ['mulberry', 'S', 7.5, 2.2, 0.9], ['mulberry', 'S', 14, 2.2, 1], ['bollard', 'S', 0.3, 2.4], ['bollard', 'S', 3.6, 2.4]],
};

const papered = (seed) => (g, w, h) => { // blue frame, pale blinds behind the glass, a grille over the cellar
  ground(g, w, h, '#3b4654'), (g.fillStyle = '#2f3f5a'), g.fillRect(5, 4, w - 10, h * 0.17), (g.fillStyle = '#a5aaa6'), g.fillRect(7, h * 0.2, w - 14, h * 0.55); (g.fillStyle = 'rgba(90,96,96,.35)'); for (let y = h * 0.21; y < h * 0.74; y += 6) g.fillRect(7, y, w - 14, 1.5);
  scrawl(g, w * 0.15, h * 0.5, w * 0.6, h * 0.08, '#3aa6b4', seed, 3), (g.fillStyle = '#23211f'), g.fillRect(5, h * 0.76, w - 10, h * 0.24), scrawl(g, w * 0.08, h * 0.67, w * 0.8, h * 0.09, '#dcdad2', seed + 4, 3);
  (g.strokeStyle = '#59544c'), (g.lineWidth = 2), g.beginPath(); for (let x = 12; x < w; x += 9) g.moveTo(x, h * 0.78), g.lineTo(x, h); g.stroke();
};
const arched = (g, w, h) => {
  ground(g, w, h, '#8c7050'), (g.fillStyle = '#191715'), g.beginPath(), g.moveTo(w * 0.08, h), g.lineTo(w * 0.08, h * 0.36), g.arc(w / 2, h * 0.36, w * 0.42, Math.PI, 0), g.lineTo(w * 0.92, h), g.fill();
  (g.strokeStyle = '#4c4842'), (g.lineWidth = 3), g.beginPath(); for (let k = 1; k < 9; k++) g.moveTo(w * (0.08 + 0.093 * k), h * 0.4), g.lineTo(w * (0.08 + 0.093 * k), h * 0.72); for (let k = 1; k < 7; k++) g.moveTo(w / 2, h * 0.35), g.lineTo(w / 2 - Math.cos((k * Math.PI) / 7) * w * 0.4, h * 0.35 - Math.sin((k * Math.PI) / 7) * w * 0.4); g.moveTo(w * 0.08, h * 0.37), g.lineTo(w * 0.92, h * 0.37), g.stroke();
  (g.fillStyle = '#0e0d0c'), g.fillRect(w * 0.49, h * 0.38, 4, h * 0.62), scrawl(g, w * 0.16, h * 0.78, w * 0.6, h * 0.12, '#c9c6bd', 6, 2.5);
};
const oak = (g, w, h) => { ground(g, w, h, '#1f1613'); (g.fillStyle = '#2f221d'); for (const x of [0.08, 0.54]) for (const [y, a] of [[0.24, 0.4], [0.68, 0.26]]) g.fillRect(w * x, h * y, w * 0.38, h * a); (g.fillStyle = '#17120f'); for (const x of [0.14, 0.6]) g.fillRect(w * x, h * 0.28, w * 0.26, h * 0.32); g.fillRect(w * 0.06, h * 0.03, w * 0.88, h * 0.15); };
const silver = (g, w, h) => { ground(g, w, h, '#93805a'); scrawl(g, w * 0.06, h * 0.12, w * 0.86, h * 0.62, '#22211f', 31, 24), scrawl(g, w * 0.06, h * 0.12, w * 0.86, h * 0.62, '#c6c8c6', 31, 15), scrawl(g, w * 0.1, h * 0.84, w * 0.7, h * 0.12, '#26241f', 12, 3); };

const CLAY = 0x94805f, TRIM = 0x7e6b4f, BROWN = 0x4a3c30, up = [4.5, 8.1];
const tall = (f, u, a) => up.map((y) => [f, u, u + a, y + 0.75, y + 3, 0.05, 'iv sash']);
const long = (f, u, a) => up.map((y) => [f, u, u + a, y + 0.1, y + 3, 0.05, 'iv sash long']);
const sash = (low) => (g, w, h) => {
  ground(g, w, h, '#c4bca8'); const top = h * 0.28, end = h * low; (g.fillStyle = '#2f3538'), g.fillRect(6, 6, w - 12, top - 9), g.fillRect(6, top, w / 2 - 9, end - top - 5), g.fillRect(w / 2 + 3, top, w / 2 - 9, end - top - 5);
  (g.fillStyle = 'rgba(196,196,184,.4)'), g.fillRect(6, top, w * 0.22, end - top - 5), g.fillRect(w * 0.72, top, w * 0.22, end - top - 5), (g.fillStyle = '#c4bca8'), g.fillRect(0, h * 0.55, w, 4); if (low < 1) (g.fillStyle = '#a59c86'), g.fillRect(9, end + 5, w / 2 - 15, h - end - 14), g.fillRect(w / 2 + 6, end + 5, w / 2 - 15, h - end - 14);
};
const surround = (f, u, a) => up.flatMap((y) => [[f, u - 0.2, u - 0.02, y + 0.55, y + 3.2, 0, 0.12, TRIM], [f, u + a + 0.02, u + a + 0.2, y + 0.55, y + 3.2, 0, 0.12, TRIM], [f, u - 0.25, u + a + 0.25, y + 3.05, y + 3.25, 0, 0.2, TRIM]]);
const old = {
  name: 'ipeirou-voda old', at: AT, seed: 26983, levels: 3, gf: 4.5, fh: 3.6, back: 0, first: 9, paint: CLAY, slab: [0.2, TRIM], worn: 0.65,
  ring: [[14.9, 24.3, 0], [3, 24.1, 1], [3.4, 7.3, 1], [15.3, 7.5, 0]],
  frames: { W: { wall: 1 }, N: { wall: 2 } },
  storeys: { 1: [[16.8, 'blind']], 2: [[11.9, 'blind']] },
  plain: [['W', 0, 7, -0.8, 4.5, 0, 0x9f8a5c, 0.5], ['W', 7, null, -0.8, 4.5, 0, 0x7f6d55, 0.7], ['N', 0, null, -0.8, 4.5, 0, 0x988359, 0.6]],
  panes: [['N', 1.15, 2, 0, 2.6, 0.05, DOOR]],
  boxes: [
    ['W', 2.7, 16.8, 4.35, 4.6, 0, 0.18, TRIM], ['N', 0, 9.3, 4.35, 4.6, 0, 0.18, TRIM], ['W', 0, 16.8, 11.5, 11.95, 0, 0.6, BROWN], ['N', 0, 11.9, 11.5, 11.95, 0, 0.6, BROWN],
    ['W', 7.6, 10.2, 4.5, 11.7, 0, 0.9, CLAY], ['W', 7.8, 10, 4.2, 4.5, 0, 0.6, TRIM], ['W', 8, 9.8, 3.95, 4.2, 0, 0.3, TRIM], ['W', 7.4, 10.4, 11.5, 12.9, 0, 1.15, BROWN], ...[7.6, 8.65, 10.05].map((u) => ['W', u, u + 0.15, 4.6, 11.5, 0.9, 1, TRIM]), ['W', 7.6, 10.2, 7.85, 8.2, 0.9, 1.02, TRIM],
    ...surround('W', 5.4, 1.1), ...surround('W', 11.3, 1), ...surround('N', 1.2, 1), ...surround('N', 6.3, 1),
    ['W', 5, 5.25, -0.1, 4, 0, 0.1, 0xc9b27c], ['W', 6.75, 7, -0.1, 4, 0, 0.1, 0xc9b27c], ['W', 5, 7, 3.85, 4.1, 0, 0.12, 0xc9b27c],
    ...up.flatMap((y) => [['W', 3, 4.7, y - 0.12, y + 0.05, 0.02, 0.75, TRIM], ['N', 3.3, 5, y - 0.12, y + 0.05, 0.02, 0.7, TRIM]]), ['W', 12.9, 16.5, 4.38, 4.55, 0.18, 1.1, TRIM], ['W', 13.7, 15.8, 7.98, 8.15, 0.02, 0.9, TRIM],
    ['N', 0.9, 2.1, 2.75, 3.2, 0, 0.08, 0xcfc696], ['W', 13.9, 16, 1.45, 1.6, 0, 0.45, 0x7a6248], ['W', 4, 4.9, 2.95, 3.6, 0, 0.4, 0xd2cfc6], ['N', 2.2, 3, 2.7, 3.3, 0, 0.4, 0xd2cfc6], ['N', 7.6, 8.4, 2.8, 3.45, 0, 0.4, 0xd2cfc6], ['W', 13.1, 14, 6.6, 7.2, 0, 0.4, 0xd2cfc6],
  ],
  rounds: [
    ['W', 1.15, -1.15, 1.9, 4.5, 11.6, CLAY, -143, 53], ['W', 1.15, -1.15, 1.72, 4.2, 4.5, TRIM, -140, 50], ['W', 1.15, -1.15, 1.45, 3.9, 4.2, TRIM, -128, 38], ['W', 1.15, -1.15, 1.98, 7.8, 8.15, TRIM, -143, 53], ['W', 1.15, -1.15, 2.4, 11.55, 12.05, BROWN, -170, 80], ['W', 1.15, -1.15, 2.05, 12.05, 12.7, 0x6a5139, -180, 180],
    ...up.flatMap((y, k) => [[-128, -98], [-62, -28], [8, 38]].map(([a, b]) => ['W', 1.15, -1.15, 1.94, y + 0.85, y + 3, 0, a, b, BIG, 2, 0, k + 1])),
  ],
  rails: [...up.flatMap((y) => [['W', 3, 4.7, y + 0.05, 0.95, 0.72, 'ornate', 0x2b2826], ['N', 3.3, 5, y + 0.05, 0.95, 0.67, 'ornate', 0x2b2826]]), ['W', 12.9, 16.5, 4.55, 0.95, 1.07, 'ornate', 0x2b2826], ['W', 13.7, 15.8, 8.15, 0.95, 0.87, 'ornate', 0x2b2826]],
  hedges: [['W', 13.95, 15.95, 1.6, 0.35]],
  boards: [...long('W', 3.3, 1.1), ...tall('W', 5.4, 1.1), ...tall('W', 11.3, 1), ...long('W', 14.1, 1.2), ...long('N', 3.6, 1.1), ...tall('N', 1.2, 1), ...tall('N', 6.3, 1), ...up.flatMap((y) => [['W', 7.8, 8.6, y + 0.75, y + 3, 0.95, 'iv sash'], ['W', 8.95, 9.95, y + 0.75, y + 3, 0.95, 'iv sash']]), ['W', 14.3, 15.6, 1.8, 3.5, 0.05, 'iv sash'],
    ['W', 0.05, 1.65, 0.5, 2.6, 0.04, 'iv silver'], ['N', 8.6, 11.6, 0.3, 2.7, 0.04, 'iv silver'], ['W', 1.75, 3.4, 0, 3.7, 0.06, 'iv papered'], ['W', 5.3, 6.7, 0, 3.7, 0.06, 'iv papered too'], ['N', 3.3, 4.6, 0, 3.6, 0.06, 'iv papered too'], ['N', 5.9, 7.05, 0, 3.6, 0.06, 'iv papered'], ['W', 7.8, 9.6, 0, 3.8, 0.06, 'iv arch'], ['W', 10.9, 12.2, 0, 3.8, 0.06, 'iv oak']],
  pictures: { 'iv sash': [90, 190, sash(1)], 'iv sash long': [90, 240, sash(0.75)], 'iv silver': [220, 176, silver], 'iv papered': [110, 242, papered(3)], 'iv papered too': [104, 242, papered(14)], 'iv arch': [140, 280, arched], 'iv oak': [110, 320, oak] },
  street: [['clear', 'W', 19.3, 8.2, 1, 'tree'], ['clear', 'N', 8.4, 2.9, 1.5, 'tree'], ['mulberry', 'W', 15.6, 2.4, 0.9], ['mulberry', 'N', 1.5, 2.6, 0.95], ['mulberry', 'N', 6.8, 2.6, 0.85], ...[0, 3, 4.6, 8.4, 10, 11.6].map((u) => ['bollard', 'N', u, 3])],
};

const clever = (g, w, h) => {
  ground(g, w, h, '#eef0ee'), (g.fillStyle = '#e2662c'), g.beginPath(), g.moveTo(0, 0), g.lineTo(w * 0.17, 0), g.lineTo(w * 0.12, h), g.lineTo(0, h), g.fill(); for (const [x, y, r] of [[0.06, 0.62, 0.15], [0.1, 0.42, 0.12], [0.1, 0.72, 0.1]]) (g.fillStyle = '#5fb7cf'), g.beginPath(), g.arc(w * x, h * y, h * r, 0, 7), g.fill();
  says(g, 'clever', w * 0.41, h * 0.45, w * 0.36, 'plain', h * 0.52, '#1f7f9a', 800), says(g, 'WASH', w * 0.79, h * 0.48, w * 0.32, 'plain', h * 0.4, '#3a3f46', 800), says(g, 'SELF SERVICE LAUNDRY', w * 0.6, h * 0.84, w * 0.68, 'plain', h * 0.14, '#3a3f46');
};
const laundry = (g, w, h) => {
  ground(g, w, h, '#1d6d92'); for (const x of [0.02, 0.52]) {
    const a = w * x, b = w * 0.46; (g.fillStyle = '#1b2f3d'), g.fillRect(a, 0, b, h * 0.14), strokes(g, a + b * 0.35, h * 0.05, b * 0.55, 9, '#dfe7ea'), (g.fillStyle = '#3fb0c4'), g.fillRect(a, 0, b * 0.3, h * 0.14);
    (g.fillStyle = '#c9ccc8'), g.fillRect(a, h * 0.17, b, h * 0.83), (g.fillStyle = '#58626a'), g.fillRect(a + 6, h * 0.19, b - 12, h * 0.6), (g.fillStyle = '#e06a22'), g.fillRect(a, h * 0.8, b, h * 0.2);
    for (let k = 0; k < 4; k++) (g.fillStyle = '#d5d9d8'), g.fillRect(a + b * (0.08 + 0.22 * k), h * 0.36, b * 0.18, h * 0.34), (g.fillStyle = '#272c30'), g.beginPath(), g.arc(a + b * (0.17 + 0.22 * k), h * 0.54, b * 0.07, 0, 7), g.fill();
    for (const [p, q, r, c] of [[0.55, 0.62, 0.13, '#2a86c6'], [0.4, 0.78, 0.12, '#1f5f9f'], [0.68, 0.8, 0.15, '#2f9ad0']]) (g.fillStyle = c), g.beginPath(), g.arc(a + b * p, h * q, b * r, 0, 7), g.fill(); says(g, '5', a + b * 0.68, h * 0.81, 40, 'plain', b * 0.2, '#ffffff', 800);
  }
};
const grid = (g, w, h) => { ground(g, w, h, '#25282a'), (g.fillStyle = '#c9ccc8'); for (const [x, y, a] of [[0.45, 0.24, 0.3], [0.4, 0.36, 0.42], [0.48, 0.47, 0.34], [0.42, 0.58, 0.4]]) g.globalAlpha = 0.6, strokes(g, w * x, h * y, w * a, 8, '#c9ccc8'); (g.globalAlpha = 1), lattice(g, 0, 0, w, h, 11, 'rgba(150,155,150,.5)'); };
const wash = {
  name: 'ipeirou-voda wash', at: AT, seed: 26980, levels: 5, gf: 4.9, fh: 3.2, back: 0, first: 1, sun: true, paint: 0xd9cda0, slab: [0.24, 0xd2ccba],
  ring: [[29, 20.9, 2], [15, 20, 0], [15.3, 7.5, 1], [29.8, 8.5, 0]],
  frames: { N: { wall: 2 } },
  flats: { rail: 'bars', iron: 0x2b2b2a, cloth: 0x2d8265, stripes: false },
  storeys: { 2: [[7.2, 'flats'], [14.53, 'flats']] },
  plain: [['N', 0, 7.7, -0.8, 4.9, 0, 0xbdb7a8], ['N', 7.7, 10.8, -0.8, 4.9, 0, 0x7b654c], ['N', 10.8, null, -0.8, 4.9, 0, 0xcfc594]],
  panes: [['N', 8.2, 10.3, 0, 3, 0.05, DOOR]],
  boxes: [['N', 0.1, 0.8, -0.8, 4.9, 0, 0.12, 0xa8a59c], ['N', 14, 14.45, -0.8, 4.9, 0, 0.12, 0xa8a59c], ['N', 11, 13.9, 3.05, 4.6, 0, 0.12, 0xe0d9a0], ['N', 7.9, 10.6, 3.1, 3.3, 0, 0.25, 0x5f4c39]],
  cloths: [['N', 0.4, 6.8, 11, 1.6, 0.7, 0x2b8a68], ['N', 4, 14, 17.4, 1.5, 0.5, 0x3a8068]],
  boards: [['N', 1, 7.55, 3.05, 4.55, 0.16, 'iv clever', 0.3], ['N', 1.05, 7.5, 0, 3, 0.06, 'iv laundry', 0.3], ['N', 11, 13.9, 0, 3, 0.06, 'iv grid'], ['N', 12.7, 14.4, 3.3, 4.5, 0.2, 'iv tax']],
  pictures: { 'iv clever': [480, 110, clever], 'iv laundry': [460, 214, laundry], 'iv grid': [180, 186, grid], 'iv tax': plate(190, 134, '#e4e8df', [['ΛΟΓΙΣΤΙΚΟ', 0.2, 'plain', 27, '#23583f'], ['ΦΟΡΟΤΕΧΝΙΚΟ', 0.5, 'plain', 25, '#23583f'], ['ΓΡΑΦΕΙΟ', 0.8, 'plain', 27, '#23583f']]) },
  glows: [['N', 4.3, 1.3, 3.2, 3, 2, 1]],
  street: [['clear', 'N', 0.6, 2.5, 1.5, 'tree'], ['clear', 'N', 8.1, 2.5, 1.5, 'tree'], ['mulberry', 'N', 2.9, 2.6, 0.95], ['mulberry', 'N', 7.6, 2.6, 0.7], ...[0.5, 5, 10.4, 12.4].map((u) => ['bollard', 'N', u, 2.9])],
};

const shutter = (seed) => (g, w, h) => {
  ground(g, w, h, '#2c2725'); (g.fillStyle = '#1f1b1a'); for (const x of [0, 0.49, 0.97]) g.fillRect(w * x, 0, w * 0.03, h); lattice(g, w * 0.03, 0, w * 0.94, h, 8, 'rgba(110,103,96,.35)'); const r = dice(seed);
  for (let k = 0; k < 5; k++) (g.fillStyle = 'rgba(150,146,138,.5)'), g.fillRect(w * r(), h * (0.2 + 0.5 * r()), 10, 13);
};
const autovend = (g, w, h) => { ground(g, w, h, '#a9a49b'), says(g, 'AUTOVEND', w * 0.25, h * 0.54, w * 0.45, 'plain', h * 0.66, '#a4383c', 800), (g.fillStyle = '#b9bcb8'), g.fillRect(w * 0.5, 4, w * 0.48, h - 8), strokes(g, w * 0.54, h * 0.25, w * 0.4, 7, '#7d8587'), strokes(g, w * 0.54, h * 0.6, w * 0.36, 6, '#7d8587'); };
const vending = (g, w, h) => { ground(g, w, h, '#a9a49b'), (g.fillStyle = '#4660a6'), g.fillRect(3, 4, w * 0.51, h - 8), says(g, 'WITTENBORG', w * 0.265, h * 0.54, w * 0.48, 'plain', h * 0.58, '#c5cfe4', 800), says(g, 'ΑΥΤΟΜΑΤΟΙ', w * 0.77, h * 0.3, w * 0.42, 'plain', h * 0.4, '#a4383c'), says(g, 'ΠΩΛΗΤΕΣ', w * 0.77, h * 0.72, w * 0.36, 'plain', h * 0.4, '#a4383c'); };
const under = (sign, seed) => (g, w, h) => { shutter(seed)(g, w, h), sign(g, w, Math.round(h * 0.2)); };
const kardasis = (g, w, h) => { ground(g, w, h, '#17171a'), says(g, 'Kardasis', w * 0.5, h * 0.42, w * 0.5, 'brush', h * 0.66, '#eceae4'), says(g, 'Έπιπλα', w * 0.62, h * 0.82, w * 0.3, 'comic', h * 0.26, '#eceae4'); };
const grocer = (g, w, h) => {
  ground(g, w, h, '#e9e6e2'), says(g, 'ΠΑΝΤΟΠΩΛΕΙΟ', w * 0.19, h * 0.3, w * 0.35, 'plain', h * 0.42, '#b8286e', 800), strokes(g, w * 0.02, h * 0.58, w * 0.33, h * 0.24, '#b8286e');
  for (const [x, c] of [[0.6, '#c43a44'], [0.65, '#c43a44'], [0.73, '#4d8a4a'], [0.79, '#d18a34'], [0.89, '#a9885c'], [0.95, '#c9b48c']]) (g.fillStyle = c), g.beginPath(), g.ellipse(w * x, h * 0.55, h * 0.24, h * 0.17, 0.3, 0, 7), g.fill();
};
const upright = (g, w, h) => { ground(g, w, h, '#17171a'); [...'ΕΠΙΠΛΟ&ΣΤΡΩΜΑ'].forEach((c, k, all) => says(g, c, w / 2, (h * (k + 0.6)) / (all.length + 0.2), w * 0.8, 'plain', h * 0.068, '#eceae4')); };

const DUST = 0xaa9f8f, MARBLE = 0x8b8880;
const bays = [[11.6, 14.3, 'iv autovend'], [15.2, 18.4, 'iv vending'], [19, 21.6, 'iv autovend'], [22.6, 25.5, 'iv vending']];
const vend = {
  name: 'ipeirou-voda vend', at: AT, seed: 30294, levels: 6, gf: 5, fh: 3.1, back: 0, first: 1, sun: true, paint: DUST, slab: [0.24, 0xb5ab9b], worn: 0.25,
  ring: [[-19.9, 31.1, 2], [-21.8, 20.7, 2], [-30.6, 20.2, 0], [-29.8, 4.3, 1], [-8.4, 5.3, 1], [-9.6, 31.4, 0]],
  frames: { N: { wall: 3 }, E: { wall: 4 } },
  flats: { rail: 'bars', iron: 0x8d887e, cloth: 0x4d6f9c, stripes: false },
  storeys: { 3: [[2.6, 'blind'], [8.6, 'flats'], [11.2, 'blind'], [14, 'blind'], [21.42, 'flats']], 4: [[7, 'flats'], [9.6, 'blind'], [15, 'flats'], [17.4, 'blind'], [24.4, 'flats'], [26.13, 'blind']] },
  plain: [['N', 0, null, -0.8, 5, 0, 0x6d655c], ['E', 0, 11, -0.8, 5, 0, 0xa3967f], ['E', 11, null, -0.8, 5, 0, 0x6d655c]],
  panes: [
    ...bays.map(([a, b]) => ['E', a, b, 3.05, 4.75, 0.05, BIG, 0, 2]), ['N', 0.7, 3.9, 3.05, 4.75, 0.05, BIG, 0, 2], ['N', 4.5, 7.9, 3.05, 4.75, 0.05, BIG, 0, 2],
    ['N', 8.7, 11.2, 0.05, 2.2, 0.05, SHOP, MARKET], ['N', 11.5, 13.9, 0.05, 2.2, 0.05, SHOP, MARKET], ['N', 14.6, 17.5, 0.1, 2.4, 0.05, BIG, SMALL], ['N', 18.2, 21, 0.1, 2.4, 0.05, BIG, SMALL], ['E', 8.6, 10.4, 0, 2.8, 0.05, DOOR],
    ...[0, 1, 2, 3, 4].flatMap((k) => [['N', 0.2, 2.5, 5 + 3.1 * k, 8.08 + 3.1 * k, 0.04, WINDOW, 0, 1, k + 1], ['N', 8.8, 11.1, 5 + 3.1 * k, 8.08 + 3.1 * k, 0.04, WINDOW, 0, 1, k + 1], ['N', 11.5, 13.8, 5 + 3.1 * k, 8.08 + 3.1 * k, 0.04, WINDOW, 0, 1, k + 1], ['E', 7.1, 9.5, 5 + 3.1 * k, 8.08 + 3.1 * k, 0.04, WINDOW, 0, 1, k + 1], ['E', 15.1, 17.3, 5 + 3.1 * k, 8.08 + 3.1 * k, 0.04, WINDOW, 0, 1, k + 1]]),
  ],
  boxes: [
    ...[11, 14.45, 18.45, 21.75].map((u) => ['E', u, u + 0.5, -0.8, 4.9, 0, 0.14, MARBLE]), ['E', 25.6, 26.17, -0.8, 4.9, 0, 0.16, MARBLE], ['N', 0, 0.6, -0.8, 4.9, 0, 0.16, MARBLE], ['N', 4, 4.4, -0.8, 4.9, 0, 0.14, MARBLE],
    ['N', 8.15, 8.55, -0.8, 3, 0, 0.16, 0x8a4326], ['N', 14, 14.4, -0.8, 3, 0, 0.16, 0x8a4326], ['N', 11.25, 11.45, -0.8, 2.25, 0, 0.12, 0x8a4326],
    ['E', 5, 7.8, 2.6, 3.4, 0, 0.12, 0x9cc04a], box('E', 13.5, 3.2), box('E', 17.4, 3.2), box('N', 7.3, 3.3),
    ['N', 8.6, 14, 3.02, 4.8, 0, 0.05, 0x5f4c30], ['N', 14.45, 21.25, 3.52, 4.8, 0, 0.08, 0x8f867a], ...Array.from({ length: 18 }, (_, k) => ['N', 8.65 + 0.3 * k, 8.8 + 0.3 * k, 3.02, 4.8, 0.05, 0.1, 0xa58a5c]),
    ['N', 0, 11.5, 5, 5.2, 0, 0.06, 0xb5ab9b], ['E', 25.63, 26.14, 2.5, 2.9, 0.16, 0.19, 0x24407c],
  ],
  cloths: [['E', 0.4, 6.6, 7.7, 1.8, 1.3, 0xb3ada1], ['E', 9.9, 14.7, 7.7, 1.8, 1.3, 0xb3ada1], ['E', 9.9, 14.7, 10.8, 1.6, 0.9, 0x4f79ae], ['E', 17.7, 24.1, 10.8, 1.7, 1.1, 0x3f74b0], ['E', 17.7, 24.1, 13.9, 1.7, 1, 0x4a80b8], ['E', 0.4, 6.6, 10.8, 1.6, 0.8, 0x3b63a0], ['N', 2.9, 8.3, 17, 1.6, 0.9, 0x3b5f94], ['N', 14.3, 21, 20.1, 1.5, 0.6, 0x24664e]],
  boards: [
    ...bays.map(([a, b, name]) => ['E', a - 0.1, b + 0.1, 0, 3, 0.1, name]), ['N', 0.65, 3.95, 0, 3, 0.1, 'iv autovend'], ['N', 4.45, 7.95, 0, 3, 0.1, 'iv vending'],
    ['N', 8.6, 13.95, 2.25, 3, 0.16, 'iv grocer', 0.25], ['N', 14.45, 21.25, 2.45, 3.5, 0.18, 'iv kardasis', 0.15], ['N', 17.55, 18.1, 0, 2.44, 0.16, 'iv upright'],
    ['E', 0.5, 4.4, 0, 2.6, 0.06, 'iv shutter'], ['E', 5, 7.8, 0, 2.58, 0.06, 'iv shutter'],
  ],
  pictures: {
    'iv autovend': [250, 220, under(autovend, 19)], 'iv vending': [290, 220, under(vending, 7)], 'iv shutter': [180, 135, shutter(3)], 'iv grocer': [560, 78, grocer], 'iv kardasis': [520, 81, kardasis], 'iv upright': [60, 270, upright],
  },
  glows: [['N', 11.3, 1.2, 3, 3, 1.9, 1], ['N', 17.8, 1.2, 2.6, 3, 1.9, 1]],
  street: [['clear', 'E', -2.4, 11.3, 1, 'tree'], ['clear', 'E', -2.3, 4.1, 1.5, 'tree'], ['clear', 'E', 5.2, 4.1, 1.5, 'tree'], ['mulberry', 'E', 12.6, 3.4, 0.85], ['mulberry', 'E', 22, 3.4, 0.8], ['mulberry', 'N', 13.4, 2.1, 1.05], ['mulberry', 'N', 20.4, 2.1, 0.95], ...[1, 5, 7.6, 10.8, 17].map((u) => ['bollard', 'N', u, 2.3]), ...[23.6, 25.2].map((u) => ['bollard', 'E', u, 3.7])],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '14_20': { 23393: office, 20242: baker, 26983: old, 26980: wash, 30294: vend } };
