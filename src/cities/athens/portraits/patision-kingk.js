// Πατησίων with Ουίλλιαμ Κινγκ and Ανάφης. Measured on Mapillary 782578599839854, 997472947615933, 185838347234046, 5658902340807451 and 121623967285572 (July 2022), and on 491589359331996, 285918966998634, 375896930714091 and 137941922053056 (February 2022).
// The map puts the Ανάφης front of the arcade house 4 m too far into the street: two photos from either end agree on the line used here.
import { BIG, CLOTHES, DOOR, MARKET, PHARMACY, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [25, -3552];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const scribble = (g, x, y, w, h, col, seed, thick = 4) => {
  const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = thick), (g.lineJoin = 'round'), g.beginPath(), g.moveTo(x, y + h * 0.6);
  for (let k = 1; k <= 9; k++) g.quadraticCurveTo(x + (w * (k - 0.7)) / 9, y + h * r(), x + (w * k) / 9, y + h * (k % 2 ? 0.15 + 0.2 * r() : 0.7 + 0.3 * r()));
  g.stroke();
};
const strokes = (g, x, y, w, h, col, rows, seed) => { const r = dice(seed); g.fillStyle = col; for (let k = 0; k < rows; k++) for (let a = 0; a < w - 4; ) { const b = 5 + 14 * r(); g.fillRect(x + a, y + (h * k) / rows, Math.min(b, w - a), (h / rows) * 0.55), (a += b + 4); } };
const roller = (col, dark, tag) => (g, w, h) => { ground(g, w, h, col), (g.fillStyle = dark); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2.5); if (tag) scribble(g, w * 0.08, h * 0.4, w * 0.84, h * 0.4, tag, 23, 9); };

// ---- ΚΟΚΕΤΙΚΟ
const fascia = (left, right, at = 0.5) => (g, w, h) => {
  ground(g, w, h, '#c9b3a4'), (g.fillStyle = '#b39c8d'); for (let x = 0; x < w; x += 9) g.fillRect(x, 0, 1.5, h);
  says(g, 'ΚΟΚΕΤΙΚΟ', w * at + 3, h * 0.4 + 3, w * 0.52, 'plain', h * 0.38, '#8d776a', 800), says(g, 'ΚΟΚΕΤΙΚΟ', w * at, h * 0.4, w * 0.52, 'plain', h * 0.38, '#2d2422', 800);
  says(g, left, w * 0.25, h * 0.82, w * 0.38, 'plain', h * 0.19, '#3f2f2b'), says(g, right, w * 0.76, h * 0.82, w * 0.28, 'plain', h * 0.19, '#3f2f2b');
};
const offers = (g, w, h) => {
  ground(g, w, h, '#17191b'); (g.fillStyle = '#2b2f31'), g.fillRect(w * 0.06, h * 0.08, w * 0.88, h * 0.86);
  (g.strokeStyle = 'rgba(170,170,170,.35)'), (g.lineWidth = 1), g.beginPath(); for (let y = 8; y < h; y += 9) g.moveTo(0, y), g.lineTo(w, y); g.stroke();
  says(g, 'ΜΕΓΑΛΕΣ', w * 0.5, h * 0.3, w * 0.7, 'plain', h * 0.13, '#eeeeea'), says(g, 'ΠΡΟΣΦΟΡΕΣ', w * 0.5, h * 0.45, w * 0.76, 'plain', h * 0.13, '#eeeeea'), says(g, '-10...-50', w * 0.5, h * 0.6, w * 0.6, 'plain', h * 0.13, '#eeeeea');
  (g.fillStyle = '#d9c93c'), g.fillRect(w * 0.08, h * 0.68, w * 0.09, h * 0.08);
};
const cosmos = (g, w, h) => {
  ground(g, w, h, '#b3262b'), (g.strokeStyle = '#f2e9e4'), (g.lineWidth = h * 0.12), g.beginPath(), g.arc(h * 0.75, h * 0.5, h * 0.27, 0.7, 5.6), g.stroke(), (g.fillStyle = '#7fae3c'), g.beginPath(), g.arc(h * 0.8, h * 0.5, h * 0.1, 0, 7), g.fill();
  says(g, 'COSMOS', w * 0.44, h * 0.52, w * 0.46, 'plain', h * 0.56, '#f4ece6', 800), says(g, 'Super', w * 0.83, h * 0.35, w * 0.24, 'plain', h * 0.26, '#f4ece6'), says(g, 'Market', w * 0.83, h * 0.66, w * 0.24, 'plain', h * 0.26, '#f4ece6');
};
const hair = (g, w, h) => { ground(g, w, h, '#b5281f'), (g.fillStyle = '#e8bd2c'), g.fillRect(w * 0.18, h * 0.38, w * 0.64, h * 0.52), says(g, 'ΚΟΜΜΩΤΗΡΙΟ', w * 0.5, h * 0.2, w * 0.86, 'plain', h * 0.2, '#f3d23f'), strokes(g, w * 0.24, h * 0.48, w * 0.52, h * 0.36, '#8a2a1c', 2, 5); for (const x of [0.09, 0.91]) (g.fillStyle = '#3a221b'), g.beginPath(), g.arc(w * x, h * 0.6, h * 0.15, 0, 7), g.fill(); };
const dots = (g, w, h) => { ground(g, w, h, '#a92a35'), (g.strokeStyle = '#e3a5a5'), (g.lineWidth = 3); for (let k = 0; k < 6; k++) g.beginPath(), g.arc(w / 2, (h * (k + 0.5)) / 6, w * 0.3, 0, 7), g.stroke(); };
const office = (g, w, h) => { ground(g, w, h, '#c6c8c4'), strokes(g, w * 0.08, h * 0.18, w * 0.84, h * 0.7, '#4d5b70', 2, 9); };
const tagged = (back, col) => (g, w, h) => { ground(g, w, h, back), scribble(g, w * 0.03, h * 0.2, w * 0.4, h * 0.6, col, 41, 3), scribble(g, w * 0.55, h * 0.1, w * 0.4, h * 0.6, '#5f6c7c', 77, 3); };

const BROWN = 0x94857a, PALE = 0xd2cabf, OLIVE = 0x66703c;
const W3 = [0, 1, 2].map((k) => 5 + 3.05 * k);
const koketiko = {
  name: 'patision-kingk koketiko', at: AT, seed: 18044, levels: 5, gf: 5, fh: 3.05, back: 1, first: 1, sun: true, paint: BROWN, slab: [0.3, PALE],
  ring: [[31.5, -2.8, 1], [10.2, -3.7, 1], [10.2, -26.7, 0], [31.7, -25.7, 0]], frames: { S: { wall: 0 }, W: { wall: 1 } },
  flats: { rail: 'ornate', iron: 0xb9b3a8, cloth: 0x17805e, stripes: false },
  storeys: { 0: [[10.3, 'flats'], [17.1, 'blind'], [21.32, 'flats']], 1: [[1, 'blind'], [9, 'flats'], [15.4, 'blind'], [23, 'flats']] },
  plain: [['W', 0, null, -0.8, 5, 0, 0x5f5650], ['S', 0, 8.3, -0.8, 5, 0, 0xb9a79a], ['S', 8.3, null, -0.8, 5, 0, 0xb5a493, 0.5]],
  panes: [
    ...W3.flatMap((y, k) => [['W', 9.55, 12.05, y, y + 3.03, 0.04, WINDOW, 0, 1, k + 1], ['W', 12.25, 14.75, y, y + 3.03, 0.04, WINDOW, 0, 1, k + 1], ['S', 11.9, 14.05, y, y + 3.03, 0.04, WINDOW, 0, 1, k + 1], ['S', 14.05, 16.4, y, y + 3.03, 0.04, WINDOW, 0, 1, k + 1]]),
    ['W', 2.4, 6, 0.3, 2.6, 0.05, BIG, MARKET], ['W', 6.2, 8.6, 0, 2.6, 0.05, SHOP, MARKET], ['W', 0.2, 2, 0.2, 3, 0.05, BIG, SMALL], ['W', 12.8, 15.2, 0.1, 2.6, 0.05, SHOP, SMALL],
    ['S', 9.3, 10.9, 0, 2.7, 0.05, DOOR], ['S', 14.1, 16.3, 0.9, 3.6, 0.04, WINDOW, 0, 1, 1], ['S', 17, 19.4, 0.9, 3.6, 0.04, WINDOW, 0, 1, 1],
  ],
  boxes: [
    ['W', 0, 23, 4.42, 4.66, 0, 1.3, PALE], ['S', -1.3, 10.3, 4.42, 4.66, 0, 1.28, PALE],
    ['W', 15.4, 15.9, -0.8, 2.8, 0, 0.1, 0x6b5a50], ['W', 18.6, 19.4, -0.8, 2.8, 0, 0.1, 0x3b3936], ['W', 22, 23, -0.8, 2.8, 0, 0.12, OLIVE], ['S', 0, 1, -0.8, 2.8, 0, 0.12, OLIVE], ['S', 4.35, 5.25, -0.8, 2.8, 0, 0.12, OLIVE], ['S', 7.7, 8.3, -0.8, 2.8, 0, 0.12, OLIVE],
    ['S', 8.9, 14, 3.35, 3.55, 0, 1, PALE], ['S', 0.4, 1.4, 3.75, 4.4, 0.12, 0.5, 0xd5d5cf], ['S', 1.8, 2.8, 3.7, 4.4, 0.12, 0.5, 0xd5d5cf],
    ...W3.flatMap((y) => [['S', 10.4, 17, y - 0.05, y + 0.07, 0, 0.06, 0xaea092], ['W', 9.1, 15.3, y - 0.05, y + 0.07, 0, 0.06, 0xaea092]]),
    ...[10.6, 12.1, 14.1, 16.9].map((u) => ['S', u, u + 0.06, 5, 14.1, 0, 0.05, 0xaea092]), ...[9.7, 12.1, 14.9].map((u) => ['W', u, u + 0.06, 5, 14.1, 0, 0.05, 0xaea092]),
  ],
  cloths: [['W', 1.2, 8.8, 7.5, 1.5, 1.2, 0x1b6d55], ['W', 9.9, 11.7, 10.4, 0.6, 0.5, 0x7fa283], ['W', 15.7, 22.8, 13.8, 1.3, 0.5, 0x17805e], ['S', 0.3, 9.8, 13.8, 1.3, 0.5, 0x17805e]],
  boards: [
    ['W', 15.4, 22.98, 2.8, 4.4, 0.14, 'koketiko-w', 0.12], ['S', 0.02, 8.3, 2.8, 4.4, 0.1, 'koketiko-s', 0.12], ['W', 16, 18.55, 0.05, 2.78, 0.06, 'offers', 0.12], ['W', 19.45, 21.95, 0.05, 2.78, 0.06, 'offers', 0.12],
    ['S', 1.05, 4.3, 0.05, 2.78, 0.06, 'red'], ['S', 5.3, 7.65, 0.05, 2.78, 0.06, 'red'], ['W', 2.2, 8.7, 2.7, 3.9, 0.14, 'cosmos', 0.3], ['W', 8.85, 11.5, 3, 4.35, 0.14, 'hair', 0.25], ['W', 8.9, 11.9, 0, 2.95, 0.06, 'grey'], ['W', 12, 12.7, 0, 2.7, 0.08, 'dots'], ['W', 12.5, 15.3, 2.75, 3.6, 0.12, 'office'],
    ['S', 11.2, 13.6, 0.1, 1.7, 0.03, 'tags'], ['S', 15, 21, 0.1, 1.5, 0.03, 'tags'],
  ],
  pictures: { 'koketiko-w': [680, 143, fascia('ΓΥΝ. ΕΝΔΥΜΑΤΑ', 'ΠΛΕΚΤΑ')], 'koketiko-s': [690, 133, (g, w, h) => { fascia('', '', 0.66)(g, w, h), strokes(g, w * 0.12, h * 0.75, w * 0.24, h * 0.16, '#4a3733', 1, 3), strokes(g, w * 0.66, h * 0.75, w * 0.22, h * 0.16, '#4a3733', 1, 8); }], offers: [240, 256, offers], red: [230, 193, roller('#661a28', '#43101b')], grey: [160, 157, roller('#4b4a49', '#302f2f')], cosmos: [640, 118, cosmos], hair: [270, 137, hair], dots: [60, 230, dots], office: [260, 79, office], tags: [360, 90, tagged('#b8a897', '#8c3a3a')] },
  glows: [['W', 5.4, 1.4, 3, 3, 2.4, 1.4], ['W', 19.2, 1.4, 3, 3, 2.2, 1.2]],
  street: [['clear', 'W', 4, 3, 5, 'tree'], ['clear', 'W', 14, 3, 5, 'tree'], ['mulberry', 'W', 5.2, 3.3, 1.25], ['orange', 'W', 14.2, 3.3, 1.1]],
};

// ---- GET IN
const getin = (g, w, h) => {
  ground(g, w, h, '#d6d2c6'), says(g, 'GET', w * 0.27, h * 0.42, w * 0.36, 'plain', h * 0.52, '#1d1b1b', 500), says(g, 'IN', w * 0.76, h * 0.42, w * 0.2, 'plain', h * 0.52, '#1d1b1b', 500);
  g.fillStyle = '#b3232e'; for (const [x, y] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) g.beginPath(), g.arc(w * 0.54 + x * h * 0.09, h * 0.4 + y * h * 0.09, h * 0.08, 0, 7), g.fill(); g.fillRect(w * 0.54 - 2, h * 0.2, 4, h * 0.46);
  says(g, 'U.K. fashion & more', w * 0.66, h * 0.82, w * 0.56, 'plain', h * 0.15, '#45413d', 500);
};
const display = (sale) => (g, w, h) => {
  ground(g, w, h, '#1c1b1c'), (g.fillStyle = '#34383a'), g.fillRect(6, 6, w - 12, h - 12); const r = dice(sale ? 6 : 13);
  if (sale) (g.fillStyle = '#c4202c'), g.fillRect(w * 0.18, h * 0.1, w * 0.62, h * 0.8), says(g, '2', w * 0.38, h * 0.52, w * 0.3, 'plain', h * 0.7, '#f4efec', 800), strokes(g, w * 0.52, h * 0.3, w * 0.22, h * 0.4, '#f0d9d6', 3, 4);
  else for (let k = 0; k < 9; k++) (g.fillStyle = ['#c9c6bd', '#a23a35', '#4f8a93', '#d9d5cc'][k % 4]), g.fillRect(w * (0.05 + 0.1 * k), h * (0.45 + 0.2 * r()), w * 0.075, h * 0.28);
};
const eloise = (g, w, h) => { ground(g, w, h, '#8f8a82'), (g.fillStyle = '#161515'), g.fillRect(0, h * 0.72, w, h * 0.28), says(g, 'Eloise', w * 0.5, h * 0.38, w * 0.8, 'brush', h * 0.62, '#a02a2a'), says(g, 'ΚΟΜΜΩΤΗΡΙΟ', w * 0.5, h * 0.87, w * 0.86, 'plain', h * 0.17, '#d9d6d0'); };

const PINK = 0xe2bca4, DARK = 0x4b4745, BAND = 0xecd3c2;
const G4 = [0, 1, 2, 3].map((k) => 4.4 + 3.1 * k);
const pink = {
  name: 'patision-kingk get in', at: AT, seed: 9136, levels: 5, gf: 4.4, fh: 3.1, back: 0, first: 1, sun: true, paint: PINK, slab: [0.32, BAND],
  ring: [[-24.2, -15.6, 2], [-19.6, -15.4, 2], [-19.8, -16.5, 2], [-20.5, -17.3, 2], [-24.1, -17.6, 0], [-24, -22.4, 2], [-20.3, -22.3, 2], [-20.4, -21.7, 2], [-18.5, -21.7, 2], [-18.2, -23, 0], [-8.3, -22.8, 1], [-8.5, -5, 1], [-24.7, -5.5, 0]],
  frames: { V: { wall: 10 }, S: { wall: 11 } }, flats: { rail: 'bars', iron: 0xcfc8c0, cloth: false },
  storeys: { 10: [[4.9, 'flats'], [11.4, 'blind'], [17.8, 'flats']], 11: [[8.4, 'flats'], [16.21, 'flats']] },
  plain: [['V', 0, null, -0.8, 4.4, 0, DARK], ['S', 0, null, -0.8, 4.4, 0, DARK]],
  panes: [
    ...G4.flatMap((y, k) => [['V', 4.95, 8.15, y, y + 3.08, 0.99, WINDOW, 0, 1, k + 1], ['V', 8.15, 11.35, y, y + 3.08, 0.99, WINDOW, 0, 1, k + 1]]),
    ['V', 5.2, 6.75, 0, 2.15, 0.05, SHOP, CLOTHES], ['V', 7.4, 8.6, 0, 2.5, 0.05, DOOR], ['S', 5, 6.6, 0, 2.6, 0.05, DOOR], ['S', 1, 4, 1, 3.2, 0.05, BIG, SMALL],
  ],
  boxes: [
    ['V', 4.9, 11.4, 4.4, 16.8, 0, 0.95, PINK], ['V', 4.85, 11.45, 4.2, 4.42, 0, 1, BAND], ...G4.map((y) => ['V', 4.88, 11.42, y + 0.55, y + 0.72, 0, 1.02, BAND]),
    ['V', 7, 7.35, -0.8, 3, 0, 0.12, 0x9a8470], ['V', 8.65, 9, -0.8, 3, 0, 0.12, 0x9a8470], ['V', 7, 9, 2.6, 3, 0, 0.14, 0x9a8470], ['V', 15.6, 15.85, -0.8, 4.2, 0, 0.14, 0x55524f],
    ['V', 0, 17.8, 16.6, 16.85, 0, 0.6, BAND], ['S', 0, 16.21, 16.61, 16.84, 0, 0.6, BAND],
  ],
  boards: [
    ['V', 2.3, 4.9, 2.9, 3.85, 0.08, 'getin', 0.2], ['V', 5.1, 6.8, 2.18, 2.8, 0.08, 'getin', 0.2], ['V', 11.1, 14.1, 2.85, 3.85, 0.08, 'getin', 0.2], ['S', 11.6, 14.8, 2.9, 3.95, 0.08, 'getin', 0.2],
    ['V', 0.9, 4.1, 0.9, 2.6, 0.06, 'display', 0.08], ['V', 9.4, 12.2, 1.05, 2.6, 0.06, 'display', 0.08], ['V', 12.7, 15.2, 1.05, 2.6, 0.06, 'display', 0.08], ['S', 8.4, 10.8, 0.8, 2.7, 0.06, 'display', 0.08], ['S', 12.2, 15.2, 0.9, 2.6, 0.06, 'sale', 0.12],
    ['V', 1.5, 3.9, 0.2, 0.8, 0.03, 'tag'], ['V', 16, 17.75, 0, 2.75, 0.06, 'shut'], ['V', 15.9, 17.78, 2.8, 3.95, 0.1, 'eloise', 0.12],
  ],
  pictures: { getin: [330, 112, getin], display: [280, 155, display(false)], sale: [300, 170, display(true)], tag: [240, 60, (g, w, h) => { ground(g, w, h, '#4b4745'), scribble(g, 8, 8, w - 16, h - 16, '#c9c6c0', 19, 5); }], shut: [180, 280, roller('#8b8781', '#5e5a55', '#1f1f22')], eloise: [200, 122, eloise] },
  glows: [['V', 6, 1.3, 2.6, 2.4, 2, 1]],
  street: [['clear', 'V', 5, 2, 6, 'tree'], ['clear', 'V', 14, 2, 6, 'tree'], ['mulberry', 'V', 7, 2.5, 1.25], ['mulberry', 'V', 12, 2.5, 1.3], ['mulberry', 'V', 16.5, 2.5, 1.2], ...[1.5, 4, 9.4, 14.4].map((u) => ['bollard', 'V', u, 3])],
};

// ---- the arcade
const redshop = (seed) => (g, w, h) => { ground(g, w, h, '#2a2523'), (g.fillStyle = '#8d2529'), g.fillRect(0, 0, w, h * 0.22), strokes(g, w * 0.15, h * 0.05, w * 0.7, h * 0.13, '#e9dcd4', 1, seed), (g.fillStyle = '#a5322f'), g.fillRect(w * 0.06, h * 0.3, w * 0.4, h * 0.5), strokes(g, w * 0.1, h * 0.36, w * 0.32, h * 0.22, '#eadfd8', 3, seed + 3), (g.fillStyle = '#4b5355'), g.fillRect(w * 0.53, h * 0.28, w * 0.41, h * 0.68); };
const bills = (g, w, h) => { ground(g, w, h, '#33302e'); const r = dice(31); for (let k = 0; k < 16; k++) (g.fillStyle = ['#cfcac0', '#7d5a9c', '#c9b9a6', '#a9545a'][k % 4]), g.fillRect(w * (0.04 + 0.22 * (k % 4)), h * (0.18 + 0.19 * (k >> 2) + 0.03 * r()), w * 0.19, h * 0.16); };
const pillar = (g, w, h) => { ground(g, w, h, '#b3aa9c'), scribble(g, 4, h * 0.45, w - 8, h * 0.12, '#3c4f94', 7, 3), scribble(g, 4, h * 0.62, w - 8, h * 0.1, '#6b4a5c', 12, 3), strokes(g, w * 0.2, h * 0.28, w * 0.6, h * 0.09, '#e2ded4', 2, 3); };
const cross = (g, w, h) => { ground(g, w, h, '#0d2a1c'), (g.fillStyle = '#35e07c'), g.fillRect(w * 0.36, h * 0.08, w * 0.28, h * 0.84), g.fillRect(w * 0.08, h * 0.36, w * 0.84, h * 0.28); };

const DUST = 0xb0a08d, POST = 0xb3aa9c;
const A5 = [0, 1, 2, 3, 4].map((k) => 3.9 + 3.05 * k);
const arcade = {
  name: 'patision-kingk arcade', at: AT, seed: 15523, levels: 6, gf: 3.9, fh: 3.05, back: 0, first: 1, sun: true, paint: DUST, slab: [0.24, 0xbcb1a2],
  ring: [[-28.7, 6, 1], [-7.6, 6.1, 1], [-7.7, 11.3, 2], [-8.4, 11.3, 1], [-8.5, 26.8, 2], [-7.8, 26.8, 1], [-7.9, 31.5, 2], [-27.1, 31.4, 2], [-26.8, 24.3, 2], [-24.1, 24.3, 2], [-24.6, 21.1, 2], [-24.4, 19.2, 2], [-29.3, 18.8, 0]],
  frames: { N: { wall: 0 }, T: { wall: 1 }, P: { wall: 3 }, Q: { wall: 5 }, A: { wall: 3, from: [0, -3], to: [20.7, -3] } },
  flats: { rail: 'bars', iron: 0x4a4744, cloth: 0x2f5f9c, stripes: false },
  storeys: { 0: [[11.9, 'blind'], [19.4, 'flats'], [21.1, 'blind']], 1: [[5.2, 'blind']], 3: [[7.7, 'flats'], [15.5, 'flats']], 5: [[4.7, 'flats']] },
  plain: [['N', 3.8, null, -0.8, 3.9, 0, 0x8f7f66, 0.4], ['A', 0, null, -0.8, 3.9, 0, 0x6f665c], ['Q', 0, null, -0.8, 3.9, 0, 0x8d8172]],
  panes: [
    ...A5.flatMap((y, k) => [['T', 1.25, 3.75, y, y + 3.03, 0.04, WINDOW, 0, 1, k + 1], ['N', 5.45, 7.75, y, y + 3.03, 0.04, WINDOW, 0, 1, k + 1], ['N', 9.65, 11.95, y, y + 3.03, 0.04, WINDOW, 0, 1, k + 1]]),
    ['A', 1, 4.4, 0.1, 2.7, 0.05, BIG, SMALL], ['A', 5, 8.4, 0.1, 2.7, 0.05, BIG, PHARMACY], ['N', 4.4, 6.8, 0.3, 2.8, 0.05, BIG, SMALL], ['N', 11, 14, 0.3, 2.8, 0.05, BIG, SMALL, 2], ['N', 8, 9.3, 0, 2.5, 0.05, DOOR], ['Q', 0.6, 4, 0.1, 2.8, 0.05, BIG, SMALL],
  ],
  boxes: [
    ...[0.1, 3.8, 7.6, 11.4, 14.8].map((u) => ['P', u, u + 0.6, -0.8, 3.9, -0.6, 0, POST]), ['T', 0.3, 0.9, -0.8, 3.9, -0.6, 0, POST], ['T', 4.5, 5.18, -0.8, 3.9, -0.6, 0, POST],
    ['P', 0, 15.5, 3.55, 3.9, -0.3, 0, DUST], ['T', 0, 5.2, 3.55, 3.9, -0.3, 0, DUST], ['N', 0.3, 3.8, 3.56, 3.9, -0.3, 0, DUST],
    ['N', 0, 21.1, 19, 19.25, 0, 0.6, 0xbcb1a2], ['T', 0, 5.2, 19.01, 19.24, 0, 0.5, 0xbcb1a2], ['P', 0, 15.5, 19, 19.25, 0, 0.8, 0xbcb1a2],
  ],
  rails: [['T', 1.6, 3.4, 4.5, 0.9, 0.4, 'bars', 0x4a4744]],
  floors: [['P', [[0, 0], [15.5, 0], [15.5, -3.05], [0, -3.05]], 3.88, false, 0x8f8576], ['T', [[0, 0], [5.2, 0], [5.2, -3.8], [0, -3.8]], 3.87, false, 0x8f8576]],
  cloths: [['P', 0.5, 7.4, 6.8, 1.6, 0.9, 0x2a5aa0], ['P', 8, 15.2, 6.8, 1.6, 0.8, 0x2a5aa0], ['N', 12.1, 19.2, 6.8, 1.6, 0.9, 0x2f5f9c], ['N', 10.8, 14.2, 3.4, 1.2, 0.5, 0x263a2c]],
  boards: [['A', 9, 12, 0, 3.4, 0.06, 'red-a', 0.2], ['A', 12.4, 15.4, 0, 3.4, 0.06, 'red-b', 0.2], ['A', 16, 19.4, 0, 2.9, 0.06, 'bills', 0.05], ['A', 4.6, 7.4, 2.85, 3.4, 0.1, 'chemist', 0.6], ['T', 4.52, 5.16, 0, 3.5, 0.03, 'pillar'], ['T', 0.32, 0.88, 0, 3.5, 0.03, 'pillar'], ['P', 14.82, 15.38, 0, 3.5, 0.03, 'pillar'], ['P', 11.42, 11.98, 0, 3.5, 0.03, 'pillar'], ['N', 14.6, 19, 0, 2.6, 0.06, 'garage'], ['P', 11.3, 12.1, 2.7, 3.5, 0.12, 'cross', 0.9]],
  pictures: { 'red-a': [260, 290, redshop(5)], 'red-b': [260, 290, redshop(18)], bills: [240, 205, bills], pillar: [64, 350, pillar], garage: [220, 130, roller('#a39c90', '#7d776d', '#4d5668')], cross: [70, 70, cross], chemist: plate(320, 56, '#1d4a33', [['ΦΑΡΜΑΚΕΙΟ', 0.54, 'plain', 38, '#d9efe0']]) },
  glows: [['A', 6.7, 1.4, 3, 3, 2.4, 1.4], ['A', 12.2, 1.4, 3, 3, 2.2, 1.2]],
  street: [['clear', 'T', 2, 1.5, 4, 'tree'], ['clear', 'P', 6, 1.5, 4, 'tree'], ['clear', 'P', 13, 1.5, 5, 'tree'], ...[1, 2.6, 4.2].map((u) => ['bollard', 'T', u, 2.4])],
};

// ---- the tower across Ουίλλιαμ Κινγκ
const orange = (g, w, h) => { ground(g, w, h, '#d9d3c8'), (g.fillStyle = '#d9641f'), g.fillRect(0, 0, w, h * 0.2), g.fillRect(0, 0, w * 0.14, h), strokes(g, w * 0.25, h * 0.05, w * 0.6, h * 0.1, '#f7ead9', 1, 6), (g.fillStyle = '#2c2f30'), g.fillRect(w * 0.2, h * 0.27, w * 0.74, h * 0.7); const r = dice(12); for (let k = 0; k < 18; k++) (g.fillStyle = ['#c98a3a', '#b7b2a4', '#9c3b2c'][k % 3]), g.fillRect(w * (0.23 + 0.62 * r()), h * (0.42 + 0.17 * (k % 3)), w * 0.07, h * 0.08); };
const tent = (g, w, h) => { ground(g, w, h, '#2a2222'), (g.fillStyle = '#a3222a'), g.fillRect(0, 0, w, h * 0.32), (g.fillStyle = '#24407c'), g.fillRect(w * 0.4, h * 0.34, w * 0.5, h * 0.12), strokes(g, w * 0.44, h * 0.365, w * 0.42, h * 0.07, '#dfe5ee', 1, 4); const r = dice(8); for (let k = 0; k < 14; k++) (g.fillStyle = ['#b98b3c', '#c9c3b4', '#8c3a2c'][k % 3]), g.fillRect(w * (0.05 + 0.24 * r()), h * (0.5 + 0.03 * k), w * 0.1, h * 0.03); };
const SAND = 0xb9a898, GREY = 0xcac4ba;
const T5 = [0, 1, 2, 3, 4].map((k) => 4.8 + 3.15 * k);
const tower = {
  name: 'patision-kingk tower', at: AT, seed: 11282, levels: 6, gf: 4.8, fh: 3.15, back: 0, first: 1, sun: true, paint: SAND, slab: [0.24, GREY],
  ring: [[15.6, 8.8, 1], [15.8, 5.3, 1], [48.4, 7.1, 0], [47.9, 13.6, 2], [45.2, 13.5, 2], [45.1, 14.7, 0], [10.8, 13, 1], [11, 8.6, 1]],
  frames: { C: { wall: 0 }, K: { wall: 1 }, T: { wall: 6 }, B: { wall: 7 }, A: { wall: 6, from: [0, -3], to: [4.4, -3] } },
  flats: { rail: 'ornate', iron: 0x6f7780, cloth: 0xb9b5aa, stripes: false },
  storeys: { 0: [[3.5, 'blind']], 1: [[8, 'flats'], [16.7, 'flats'], [20.2, 'blind'], [25, 'flats'], [26, 'blind'], [32.65, 'flats']], 6: [[4.4, 'flats']], 7: [[4.6, 'blind']] },
  plain: [['K', 0, null, -0.8, 4.8, 0, 0xc6b38d, 0.3], ['C', 0, null, -0.8, 4.8, 0, 0xd9d3c8], ['B', 0, 1.7, -0.8, 4.8, 0, SAND], ['A', 0, null, -0.8, 4.8, 0, 0x5d5148]],
  panes: [
    ...T5.map((y, k) => ['C', 0.55, 2.95, y, y + 3.13, 0.04, WINDOW, 0, 1, k + 1]), ...T5.map((y, k) => ['K', 17.05, 19.35, y, y + 3.13, 0.04, WINDOW, 0, 1, k + 1]),
    ...[14.8, 17.2, 19.6, 24.8, 27.1].map((u) => ['K', u - 0.6, u + 1.8, 1, 3.7, 0.04, WINDOW, 0, 1, 1]), ['K', 29.8, 31.4, 0, 2.9, 0.05, DOOR], ['K', 2, 4.6, 0.3, 2.8, 0.05, BIG, SMALL],
  ],
  boxes: [
    ['T', 0, 0.5, -0.8, 4.8, -0.6, 0, GREY], ['T', 3.9, 4.42, -0.8, 4.8, -0.6, 0, GREY], ['T', 0, 4.42, 4.4, 4.8, -0.3, 0, GREY], ['K', 31.9, 32.65, -0.8, 3.9, 0, 0.1, 0xd9641f],
    ['K', 0, 32.65, 20.5, 20.75, 0, 0.7, GREY], ['C', 0, 3.5, 20.51, 20.74, 0, 0.4, GREY], ['T', 0, 4.4, 20.5, 20.75, 0, 0.9, GREY],
  ],
  floors: [['T', [[0, 0], [4.42, 0], [4.42, -3.05], [0, -3.05]], 4.78, false, 0x958a7c]],
  cloths: [['C', 0.1, 3.4, 4, 1.4, 0.5, 0xd5d3cc], ['K', 20.4, 24.8, 7.6, 1.7, 1.1, 0xb9b5aa], ['K', 20.4, 24.8, 10.75, 1.7, 1.1, 0xb9b5aa], ['T', 0.2, 4.2, 7.6, 1.2, 0.4, 0xaaa79f]],
  boards: [['C', 0.05, 3.45, 0, 3.4, 0.06, 'orange', 0.25], ['A', 0.2, 4.3, 0, 3.9, 0.06, 'tent', 0.2], ['K', 21.7, 23.8, 0, 2.9, 0.06, 'gate'], ['K', 24.4, 29, 0.2, 1.5, 0.03, 'daub']],
  pictures: { orange: [330, 330, orange], tent: [330, 314, tent], gate: [150, 200, roller('#8a8378', '#655f56')], daub: [360, 100, tagged('#c3b08b', '#a5505a')] },
  glows: [['C', 1.7, 1.3, 2.8, 2.6, 2.2, 1.2], ['A', 2.2, 1.4, 2.8, 2.6, 2.2, 1.2]],
  street: [['clear', 'T', 5, 3, 4, 'tree'], ['clear', 'T', 13, 3, 5, 'tree'], ['mulberry', 'T', 5.4, 3.3, 1], ['mulberry', 'T', 13.7, 3.3, 1.35]],
};

export const PORTRAITS = { '18_12': { 18044: koketiko, 9136: pink, 15523: arcade, 11282: tower } };
