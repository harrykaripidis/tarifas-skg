// Λεωφόρος Συγγρού with Φραντζή, opposite the brewery of Φιξ. Measured on Mapillary 875451668207456, 24744832585215798, 1710263876600533, 1145731401056507, 1136971215249437 and 1581535293201041 (November 2025),
// and, for what stood hidden there, 378765950781011, 488593146296151, 1919541591578343 and 350392670447820 (2022). See src/world/portrait.js for what the numbers are.
import { BAKERY, BIG, CAFE, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [-896, 1403];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const sky = (g, x, y, w, h, a, b) => { const f = g.createLinearGradient(x, y, x + w * 0.3, y + h); f.addColorStop(0, a), f.addColorStop(1, b), (g.fillStyle = f), g.fillRect(x, y, w, h); };

/** A storey of the bronze offices: panes between dark fins, and under them the plates that look like folded cardboard. */
const curtain = (n, seed) => (g, w, h) => {
  const r = dice(seed), b = w / n;
  ground(g, w, h, '#2b2724');
  for (let k = 0; k < n; k++) {
    const x = k * b, t = r();
    sky(g, x + 2, h * 0.07, b - 4, h * 0.6, t > 0.75 ? '#b9c4c6' : t > 0.4 ? '#67716f' : '#474d4d', t > 0.8 ? '#8d989a' : '#33393a');
    (g.fillStyle = 'rgba(20,18,16,.8)'), g.fillRect(x, h * 0.2, b, 2);
    sky(g, x + 1, h * 0.7, b - 3, h * 0.28, '#a3906f', '#7d6c51');
    (g.fillStyle = 'rgba(255,240,205,.16)'), g.beginPath(), g.moveTo(x + 1, h * 0.7), g.lineTo(x + b - 2, h * 0.7), g.lineTo(x + b / 2, h * 0.84), g.fill();
    (g.fillStyle = '#191715'), g.fillRect(x - 1.5, 0, 3, h);
  }
};
/** Shutters of tin, grey brown, with the grille over them. */
function shutters(g, w, h) {
  ground(g, w, h, '#6e6660');
  (g.fillStyle = '#4a4541'); for (let y = 4; y < h * 0.36; y += 7) g.fillRect(0, y, w, 4);
  (g.fillStyle = '#3a3633'), g.fillRect(0, h * 0.36, w, 4); for (let k = 0; k <= 6; k++) g.fillRect((w * k) / 6 - 1.5, 0, 3, h);
  (g.fillStyle = 'rgba(170,60,60,.35)'); for (let k = 0; k < 9; k++) g.fillRect(w * (0.2 + 0.03 * k), h * 0.62 + (k % 3) * 2, w * 0.02, 5);
}
function night(g, w, h) { // the café-bar, with nothing to be seen behind the panes
  ground(g, w, h, '#131416'); sky(g, 0, 0, w, h * 0.34, '#0f5f66', '#0a3a42');
  says(g, 'CAFÉ - BAR', w * 0.5, h * 0.18, w * 0.5, 'plain', h * 0.17, '#f3f1ea');
  for (let k = 0; k < 6; k++) sky(g, (w * k) / 6 + 4, h * 0.42, w / 6 - 8, h * 0.56, '#2c3033', '#17191b');
}
const ledger = (g, w, h) => { ground(g, w, h, '#141311'); says(g, 'SEX SHOP', w * 0.5, h * 0.36, w * 0.86, 'slab', h * 0.42, '#c79a4a'), says(g, 'DVD · 24 ΩΡΕΣ', w * 0.5, h * 0.76, w * 0.6, 'plain', h * 0.16, '#a5813f'); };
const down = (text, back, col, face = 'plain') => (g, w, h) => { ground(g, w, h, back); [...text].forEach((c, k) => says(g, c, w / 2, h * ((k + 0.6) / (text.length + 0.2)), w, face, Math.min(w * 0.8, (h / text.length) * 0.8), col)); };

const BRONZE = 0x8f7d5f, FIN = 0xe4e2dc, INK = 0x1c1b1a;
const row = (f, u0, u1, pics, o = 0.05) => Array.from({ length: 6 }, (_, k) => [f, u0, u1, 5.2 + 3.15 * k, 5.2 + 3.15 * (k + 1), o, pics[k % pics.length], 0.04]);
const fin = (f, u, w, y0 = 4.1) => ['F', 'S', 'I'].includes(f) && [f, u, u + w, y0, 25.4, 0, 0.55, FIN];
const bronze = {
  name: 'syngrou-frantzi bronze', at: AT, seed: 3556, levels: 7, gf: 5.2, fh: 3.15, back: 0, first: 9, paint: 0xdedbd3,
  ring: [[-22.4, -11.2, 1], [-26, -7.8, 1], [-21.8, -3.4, 1], [-32, 5.6, 0], [-41.4, -4.6, 2], [-37, -9.3, 2], [-39.1, -11.6, 0], [-30.9, -19.5, 1]],
  frames: { I: { wall: 0 }, N: { wall: 1 }, S: { wall: 2 }, F: { wall: 7 }, hall: { wall: 1, from: [-0.05, -2.6], to: [6.08, -2.6] }, wing: { wall: 0, from: [0, 0], to: [0, -2.6] } },
  storeys: { 0: [[4.95, 'blind']], 1: [[6.08, 'blind']], 2: [[13.6, 'blind']], 7: [[11.88, 'blind']] },
  plain: [['F', 0, null, -0.8, 5.2, 0, INK], ['I', 0, null, -0.8, 5.2, 0, INK], ['S', 0, 11, -0.8, 5.2, 0, INK], ['S', 11, null, 4.5, 5.2, 0, FIN], ['N', 0, null, 4.5, 5.2, 0, FIN], ['hall', 0, null, -0.8, 5.2, 0, 0x2a2927]],
  panes: [['hall', 1.2, 3.2, 0, 2.6, 0.05, DOOR], ['F', 7.6, 9.4, 0, 2.6, 0.05, DOOR]],
  boxes: [
    fin('S', 0.1, 0.6), fin('S', 12.95, 0.62, -0.8), fin('F', 0.02, 0.55), fin('F', 11.2, 0.6), fin('I', 0, 0.35), fin('I', 4.4, 0.5),
    ['S', 0.72, 12.95, 4.05, 5.18, 0, 0.32, BRONZE], ['F', 0.58, 11.2, 4.05, 5.18, 0, 0.32, BRONZE], ['I', 0.36, 4.4, 4.05, 5.18, 0, 0.32, BRONZE],
    ['S', 0.72, 12.95, 24.12, 25.2, 0, 0.35, BRONZE], ['F', 0.58, 11.2, 24.12, 25.2, 0, 0.35, BRONZE], ['I', 0.36, 4.4, 24.12, 25.2, 0, 0.35, BRONZE],
    ['F', 11.2, 11.85, -0.8, 4.05, 0, 0.1, 0xcfc9bd], ['I', 4.4, 4.9, -0.8, 4.05, 0, 0.5, INK], ['S', 0.1, 0.7, -0.8, 4.05, 0, 0.5, FIN],
  ],
  floors: [['N', [[-0.1, 0], [6.08, 0], [6.08, -2.7], [-0.1, -2.7]], 4.5, false, 0x5a5751]],
  hedges: [['hall', 3.6, 5.9, 1.6, 0.75], ['hall', 0.2, 1.1, 1.6, 0.75]],
  rails: [['S', 0.7, 12.95, 25.2, 0.75, 0.3, 'bars', 0x3a3633], ['F', 0.6, 11.2, 25.2, 0.75, 0.3, 'bars', 0x3a3633]],
  boards: [...row('S', 0.72, 12.95, ['wide1', 'wide2']), ...row('F', 0.58, 11.2, ['wide2', 'wide1']), ...row('I', 0.36, 4.4, ['slim1', 'slim2']),
    ['S', 0.75, 10.9, 0, 4, 0.06, 'night', 0.1], ['F', 0.6, 7.1, 0, 4, 0.06, 'shutters'], ['I', 0.4, 4.36, 2.55, 4, 0.08, 'gold', 0.2], ['I', 4.42, 4.88, 0.1, 3.4, 0.53, 'gilt', 0.2], ['S', 12.98, 13.55, 4.6, 5.6, 0.58, 'red', 0.8]],
  pictures: { wide1: [390, 100, curtain(12, 5)], wide2: [390, 100, curtain(12, 77)], slim1: [130, 100, curtain(4, 31)], slim2: [130, 100, curtain(4, 8)], night: [500, 200, night], shutters: [260, 160, shutters], gold: [300, 110, ledger], gilt: [40, 260, down('SEX SHOP', '#141311', '#c79a4a')],
    red: plate(80, 140, '#5a1512', [['CAFÉ', 0.35, 'plain', 28, '#ff5d47'], ['BAR', 0.68, 'plain', 28, '#ff5d47']]) },
};

/** The factory of the bakery's sign: a chimney and a saw-tooth roof. */
function works(g, x, y, w, h, col) {
  (g.fillStyle = col), g.beginPath(), g.moveTo(x, y + h), g.lineTo(x + w * 0.04, y), g.lineTo(x + w * 0.13, y), g.lineTo(x + w * 0.17, y + h * 0.55);
  for (let k = 0; k < 4; k++) g.lineTo(x + w * (0.35 + 0.2 * k), y + h * 0.3), g.lineTo(x + w * (0.37 + 0.2 * k), y + h * 0.62);
  g.lineTo(x + w, y + h * 0.4), g.lineTo(x + w, y + h), g.fill();
}
function bread(g, w, h) { ground(g, w, h, '#17171a'), works(g, w * 0.02, h * 0.06, w * 0.31, h * 0.84, '#c9200f'), says(g, 'BREAD FACTORY', w * 0.67, h * 0.55, w * 0.6, 'plain', h * 0.72, '#cf2412', 800); }
function sweets(g, w, h) {
  ground(g, w, h, '#a5231f'); const r = dice(3); says(g, 'BREAD FACTORY', w / 2, h * 0.2, w * 0.4, 'slab', h * 0.2, '#f0c15a');
  for (let k = 0; k < 9; k++) for (let q = 0; q < 10; q++) { const t = Math.floor(q / 4), x = w * (0.06 + 0.11 * k) + (q % 4) * 9 - 14 + t * 5, y = h * (0.84 - 0.13 * t) - (k % 2) * h * 0.06; (g.fillStyle = ['#c87a35', '#5b2f1c', '#f3ead9'][k % 3]), g.beginPath(), g.arc(x, y, 5 + r(), 0, 7), g.fill(); }
  (g.fillStyle = '#f6f3ee'), g.fillRect(0, h * 0.92, w, h * 0.08);
}
/** What is painted along Φραντζή: a fork, bows of red and white, and a chequerboard of small drawings. */
function mural(g, w, h) {
  const X = (m) => (m / 18) * w, Y = (m) => h - (m / 4.1) * h, blob = (col, ...p) => { (g.fillStyle = col), g.beginPath(), g.moveTo(X(p[0]), Y(p[1])); for (let k = 2; k < p.length; k += 6) g.bezierCurveTo(X(p[k]), Y(p[k + 1]), X(p[k + 2]), Y(p[k + 3]), X(p[k + 4]), Y(p[k + 5])); g.closePath(), g.fill(); };
  ground(g, w, h, '#17191c'), (g.fillStyle = '#1d4f6b'), g.fillRect(0, 0, X(2.6), h);
  blob('#dfe1df', 0, 0, 1.2, 0.4, 1.3, 2.2, 0, 2.6), blob('#dfe1df', 1.4, 0, 1.4, 2, 3, 2.4, 2.7, 4.1, 3.4, 4.1, 3.8, 2.4, 2.8, 0);
  blob('#d9352a', 0.1, 4.1, 0.2, 2.8, 0.3, 2, 1.1, 1.2, 2, 0.9, 1.6, 1.8, 2.7, 2.1, 1.7, 2.4, 1.4, 3.2, 0.7, 4.1);
  blob('#d9352a', 3.1, 2.3, 3.2, 1.2, 4.8, 1.2, 5, 0, 5.8, 0, 6, 0, 6, 0, 6, 2.2, 7.6, 3, 7.3, 4.1, 5.4, 4.1, 3.2, 3.8, 3.1, 2.3);
  blob('#e4e5e2', 6, 0, 6, 1.6, 8, 2.2, 8, 3.6, 9.2, 2.6, 8.4, 0.6, 7, 0);
  (g.fillStyle = '#24597a'), g.fillRect(X(8.6), Y(2.6), X(5), X(0.5));
  blob('#d9352a', 7, 0, 8, 0.6, 8.4, 1.4, 9, 1.1, 10.2, 0.8, 11.8, 1.8, 11.8, 0), blob('#e4e5e2', 8.8, 1.05, 9.6, 2.6, 11.6, 2.8, 12.5, 1.9, 13, 1.2, 12.7, 0.6, 12.6, 0, 12, 0, 11.8, 0, 11.8, 0, 11.6, 1.5, 10.4, 0.9, 8.8, 1.05);
  blob('#d9352a', 12.6, 0, 12.4, 1.2, 12.8, 2, 13.4, 2.8, 13.6, 2, 13.5, 0.6, 13.6, 0);
  const c = 0.62; for (let i = 0; i < 7; i++) for (let j = 0; j < 4; j++) {
    const x = X(13.5 + i * c), y = Y(0.05 + (j + 1) * c), s = X(c), k = (i * 3 + j * 2 + ((i * j) % 2)) % 4; (g.fillStyle = ['#e6e7e4', '#1f5570', '#d9352a', '#e6e7e4'][k]), g.fillRect(x, y, s + 1, s + 1);
    g.strokeStyle = k % 3 ? '#e6e7e4' : '#2b4c60', g.lineWidth = 1.4, g.beginPath(), (i + j) % 2 ? g.arc(x + s / 2, y + s * 0.58, s * 0.22, Math.PI, 0) : g.rect(x + s * 0.28, y + s * 0.4, s * 0.42, s * 0.22), g.closePath(), g.stroke();
  }
  (g.strokeStyle = '#17181a'), (g.lineWidth = 1.6), g.beginPath(); for (let x = 2.6; x < 5; x += 0.28) g.moveTo(X(x), 0), g.lineTo(X(x), h); for (let y = 0; y < 4.1; y += 0.28) g.moveTo(X(2.6), Y(y)), g.lineTo(X(5), Y(y)); g.stroke();
}
function lattice(g, w, h) {
  ground(g, w, h, '#241a1b'), (g.fillStyle = '#8f2620'), g.fillRect(0, 0, w * 0.62, h), (g.fillStyle = '#ca362b'), g.fillRect(w * 0.08, h * 0.52, w * 0.1, h * 0.48), g.fillRect(w * 0.42, h * 0.52, w * 0.1, h * 0.48), g.fillRect(w * 0.76, h * 0.52, w * 0.1, h * 0.48);
  (g.strokeStyle = '#0f0f10'), (g.lineWidth = 2.4), g.beginPath(); for (let x = 0; x < w; x += 12) g.moveTo(x, 0), g.lineTo(x, h); for (let y = 0; y < h; y += 12) g.moveTo(0, y), g.lineTo(w, y); g.stroke();
  ['COFFEE', 'BAKERY', 'DELI', 'PASTRY', 'KITCHEN'].forEach((t, k) => says(g, t, w * 0.79, h * (0.16 + 0.07 * k), w * 0.34, 'plain', h * 0.062, '#e9e6e0'));
}
/** A storey of the offices over it: broad windows in white frames between ribs. */
const offices = (n, seed) => (g, w, h) => {
  const r = dice(seed), b = w / n; ground(g, w, h, '#a3a19b');
  for (let k = 0; k < n; k++) { const x = k * b + 5; (g.fillStyle = '#dddcd6'), g.fillRect(x, h * 0.2, b - 12, h * 0.56); for (let q = 0; q < 3; q++) sky(g, x + 2 + (q * (b - 14)) / 3, h * 0.24, (b - 14) / 3 - 2, h * 0.48, r() > 0.6 ? '#b8c8cb' : '#6f7d82', '#4d585d'); }
  (g.fillStyle = 'rgba(0,0,0,.3)'), g.fillRect(0, 0, w, h * 0.16);
};
const gallery = (n) => (g, w, h) => { ground(g, w, h, '#e6e5df'); const b = w / n; for (let k = 0; k < n; k++) sky(g, k * b + 2, h * 0.07, b - 3, h * 0.62, k % 5 === 3 ? '#87979c' : '#c2d3d3', '#93a7a8'), sky(g, k * b + 2, h * 0.73, b - 3, h * 0.22, '#aebcbc', '#8fa0a1'); };
const teal = (g, w, h) => { ground(g, w, h, '#36b39d'), says(g, 'The Food Hall', w * 0.42, h * 0.5, w * 0.5, 'slab', h * 0.4, '#309f8c'); };
const stripes = (g, w, h) => { for (let x = 0, k = 0; x < w; x += 8, k++) (g.fillStyle = k % 2 ? '#26272a' : '#e8e6e0'), g.fillRect(x, 0, 8, h); };
const pastry = (g, w, h) => { ground(g, w, h, '#3a3331'), (g.fillStyle = '#8c2f2a'), g.beginPath(), g.arc(h * 0.55, h / 2, h * 0.44, 0, 7), g.fill(), (g.fillStyle = '#e4c79a'), g.beginPath(), g.arc(h * 0.55, h / 2, h * 0.24, 0, 7), g.fill(), says(g, 'ΚΩΝΣΤΑΝΤΙΝΙΔΗΣ', w * 0.58, h * 0.54, w * 0.78, 'slab', h * 0.62, '#eceae6'); };

const PALE = 0xdcdad3, STEEL = 0x94958f, CHARCOAL = 0x1d1e20;
const storey = (f, u0, u1, pic) => [0, 1, 2, 3, 4].map((k) => [f, u0, u1, 8.4 + 2.85 * k, 8.25 + 2.85 * (k + 1), 0.05, pic, 0.04]);
const ledges = (f, u0, u1, n) => [0, 1, 2, 3, 4].flatMap((k) => { const y = 8.2 + 2.85 * k; return [[f, u0, u1, y, y + 0.2, 0, 0.95, PALE], [f, u0 + 0.05, u1 - 0.05, y + 0.27, y + 1.02, 0.85, 0.92, STEEL]]; }).concat(Array.from({ length: n + 1 }, (_, k) => [f, u0 + ((u1 - u0 - 0.24) * k) / n, u0 + ((u1 - u0 - 0.24) * k) / n + 0.24, 8.2, 22.4, 0, 0.3, PALE]));
const factory = {
  name: 'syngrou-frantzi factory', at: AT, seed: 27798, levels: 6, gf: 8.2, fh: 2.85, back: 0, first: 9, paint: 0xcfcdc6,
  ring: [[20.4, -44.4, 1], [-2.6, -22.5, 1], [-6.3, -26.5, 1], [-10.8, -21.8, 1], [-27.6, -40.1, 1], [4.2, -63.6, 2]],
  frames: { S: { wall: 0 }, J: { wall: 1 }, K: { wall: 2 }, F: { wall: 3 }, B: { wall: 4 }, G: { wall: 3, from: [25.6, 2.2], to: [30.05, -6.4] }, R: { wall: 0, from: [0, -2.2], to: [31.77, -2.2] }, end: { wall: 0, from: [31.77, -2.2], to: [31.77, 0] } },
  storeys: { 0: [[31.76, 'blind']], 1: [[5.45, 'blind']], 2: [[6.51, 'blind']], 3: [[24.84, 'blind']], 4: [[39.52, 'blind']] },
  plain: [['R', 0, null, -0.8, 4.7, 0, CHARCOAL], ['end', 0, null, -0.8, 4.7, 0, 0x8d8b85], ['S', 0, null, 4.6, 8.2, 0, PALE], ['J', 0, 3.3, -0.8, 4.7, 0, CHARCOAL], ['J', 0, null, 4.6, 8.2, 0, 0xcfcdc6], ['K', 0, null, -0.8, 4.7, 0, CHARCOAL], ['K', 0, null, 4.6, 8.2, 0, 0xcfcdc6], ['F', 0, null, -0.8, 8.2, 0, 0xc9c7c0], ['B', 0, null, -0.8, 8.2, 0, 0xc2bfb7]],
  panes: [
    ['K', 0.4, 3.2, 0.05, 3, 0.05, BIG, BAKERY, 1], ['K', 3.5, 6.2, 0.05, 3, 0.05, BIG, BAKERY, 1], ['J', 0.4, 3.1, 0.05, 3, 0.05, SHOP, BAKERY], ['R', 0.8, 4.7, 0.4, 3.2, 0.05, BIG, BAKERY, 2], ['R', 9.4, 12, 0.1, 3, 0.05, BIG, CAFE], ['R', 12.6, 16.9, 0.1, 3, 0.05, BIG, CAFE, 2], ['R', 19.2, 24.3, 0.1, 3.1, 0.05, BIG, BAKERY, 2], ['R', 25.9, 28.6, 0.1, 2.9, 0.05, BIG, SMALL], ['R', 29, 31, 0.1, 2.9, 0.05, SHOP, OFFICE],
    ...[0, 1, 2, 3, 4].map((k) => ['J', 0.4, 1.5, 8.7 + 2.85 * k, 10.7 + 2.85 * k, 0.05, WINDOW, 0, 1, 1]), ...[2, 9, 16, 23, 30].map((u) => ['B', u, u + 5, 0.1, 3.2, 0.05, BIG, OFFICE, 2]),
  ],
  boxes: [
    // the great canopy goes along Φραντζή and shelters the whole corner
    ['F', 0, 25.6, 4.6, 4.95, 0.01, 2.2, 0xd6d4cd], ['G', 0, 9.6, 4.6, 4.95, -0.12, 0, 0xd6d4cd],
    ['S', 0, 31.76, 4.6, 5.35, 0, 0.6, PALE], ['S', 0, 31.76, 8, 8.2, 0, 0.6, PALE],
    ['S', 0, 0.75, -0.8, 4.6, -0.75, 0, CHARCOAL], ['S', 4.75, 5.5, -0.8, 3.7, -0.75, 0, CHARCOAL], ['S', 4.75, 5.5, 3.7, 4.6, -0.75, 0, PALE], ['S', 11.1, 11.8, -0.8, 3.3, -0.7, 0, 0xa8713a], ['S', 17, 17.8, -0.8, 3.3, -0.7, 0, 0xa8713a], ['S', 18.2, 18.65, -0.8, 4.6, -0.6, 0, PALE], ['S', 24.6, 25.3, -0.8, 4.6, -0.6, 0, PALE], ['S', 30.9, 31.7, -0.8, 4.6, -0.6, 0, PALE],
    ['S', 9, 18.1, 3.2, 4.35, -0.12, 0.1, 0x36b39d], ['F', 2, 2.7, -0.8, 4.6, 0, 0.35, PALE], ['R', 5.7, 9, -0.6, 3.2, 0, 0.08, 0x3c3d3e],
    ['S', 0, 31.76, 22.45, 22.85, 0, 1.7, PALE], ['F', 0, 24.84, 22.45, 22.85, 0, 1.7, PALE],
    ...ledges('S', 0.3, 31.4, 8), ...ledges('F', 0.3, 24.5, 6),
    ...[5.6, 7.3, 9.6, 12.2, 13.3, 15.5, 18.2, 20.6, 21.9].map((u) => ['F', u, u + 0.85, 4.95, 5.6, 1.3, 1.65, 0xd8d8d4]),
  ],
  floors: [['S', [[0, 0], [31.77, 0], [31.77, -2.3], [0, -2.3]], 4.6, false, 0x77756f], ['F', [[24.84, 2.2], [25.6, 2.2], [30.05, -6.4], [24.84, -6.5]], 4.61, false, 0xb9b7b0], ['F', [[24.84, 2.2], [25.6, 2.2], [30.05, -6.4], [24.84, -6.5]], 4.94, true, 0xc5c3bc]],
  cloths: [['S', 12, 18.15, 3.2, 0.9, 0.35, 0x8c8b88, 0.02]],
  hedges: [['S', 1.1, 4.5, -0.6, 0.85], ['S', 19.3, 24, 0.2, 0.7]],
  boards: [...storey('S', 0.3, 31.4, 'long'), ...storey('F', 0.3, 24.5, 'short'), ...storey('B', 0.3, 39.2, 'long'),
    ['S', 0.02, 31.74, 5.37, 7.98, 0.04, 'glass', 0.06], ['F', 0.05, 24.8, 5, 7.9, 0.04, 'glassy', 0.06], ['J', 2.4, 5.43, 5.37, 7.98, 0.05, 'pane', 0.06],
    ['F', 2.75, 20.75, 0.1, 4.2, 0.06, 'mural'], ['F', 20.9, 24.8, 0, 4.2, 0.08, 'lattice'], ['S', -5.4, 1.1, 3.05, 4.1, 0.12, 'bread', 0.12], ['S', 1.25, 5.1, 2.95, 4, 0.14, 'sweets', 0.15], ['S', 9.02, 18.08, 3.22, 4.33, 0.13, 'teal', 0.05], ['S', 12, 18.15, 2.64, 2.86, 0.96, 'stripes'],
    ['S', 19.3, 24.55, 3.35, 4.15, 0.06, 'pastry', 0.2], ['S', 25.7, 28.5, 3.3, 4.1, 0.06, 'oval', 0.2], ['S', 0.1, 0.65, 0.4, 2.7, 0.03, 'bf', 0.3], ['K', 1.2, 5.2, 16.2, 17.4, 0.12, 'grid', 0.1], ['S', 13.2, 16, 14.95, 15.8, 1, 'grid', 0.1]],
  pictures: { long: [560, 52, offices(8, 9)], short: [430, 52, offices(6, 21)], glass: [520, 44, gallery(30)], glassy: [500, 56, gallery(22)], pane: [90, 76, gallery(4)], mural: [700, 160, mural], lattice: [220, 236, lattice], bread: [620, 100, bread], sweets: [340, 93, sweets], teal: [500, 61, teal], stripes: [336, 12, stripes], pastry: [440, 67, pastry],
    oval: [220, 64, (g, w, h) => { ground(g, w, h, '#3a3331'), (g.fillStyle = '#8f2c27'), g.beginPath(), g.ellipse(w / 2, h / 2, w * 0.42, h * 0.45, 0, 0, 7), g.fill(), (g.strokeStyle = '#e0b56c'), (g.lineWidth = 4), g.stroke(); }],
    bf: [60, 250, (g, w, h) => { ground(g, w, h, '#1d1e20'), works(g, w * 0.2, h * 0.04, w * 0.55, h * 0.1, '#e9e6e0'), says(g, 'B', w / 2, h * 0.7, w, 'plain', 58, '#e23a2b'), says(g, 'F', w / 2, h * 0.88, w, 'plain', 58, '#e23a2b'); }],
    grid: plate(200, 60, '#2d4a86', [['ΔΕΔΔΗΕ', 0.54, 'plain', 44, '#e9edf2']]) },
  glows: [['K', 3.2, 1.6, 3.6, 3, 2.1, 1.2], ['S', 2.7, -0.6, 3, 3, 2.1, 1.2], ['S', 14.5, -0.6, 3.4, 2.4, 2, 1.4], ['S', 21.8, -0.6, 3.4, 2.8, 2.1, 1.3], ['F', 14, 1.2, 3, 1.8, 1.8, 1.8]],
};

/** The front of the Indian restaurant: slats of wood over dark panes, an orange plinth, and its carved door. */
const slats = (door) => (g, w, h) => {
  ground(g, w, h, '#17181a'); for (let x = 2; x < w; x += 9) (g.fillStyle = x % 27 ? '#6b3a26' : '#7f4830'), g.fillRect(x, 0, 6, h * 0.27);
  (g.fillStyle = '#2a2220'), g.fillRect(0, h * 0.4, w, 9), sky(g, 6, h * 0.44, w - 12, h * 0.34, '#4a5254', '#202426');
  (g.fillStyle = '#c4751f'), g.fillRect(0, h * 0.79, w, h * 0.21), (g.fillStyle = '#8f5316'); for (let x = 5; x < w; x += 9) g.fillRect(x, h * 0.82, 3, h * 0.15);
  if (!door) return;
  (g.fillStyle = '#b3a48c'), g.fillRect(w * 0.5, h * 0.47, w * 0.2, h * 0.53), (g.fillStyle = '#d98a1f'), g.fillRect(w * 0.525, h * 0.54, w * 0.15, h * 0.46), (g.fillStyle = '#2a211c'), g.beginPath(), g.ellipse(w * 0.6, h * 0.72, w * 0.045, h * 0.13, 0, 0, 7), g.fill();
  (g.fillStyle = '#26221f'), g.beginPath(), g.arc(w * 0.5, h * 0.17, h * 0.13, 0, 7), g.fill(), says(g, 'Indian', w * 0.5, h * 0.13, h * 0.22, 'slab', h * 0.065, '#efe9dc'), says(g, 'Chef', w * 0.5, h * 0.21, h * 0.22, 'slab', h * 0.075, '#e2952e');
};
function screen(g, w, h) { ground(g, w, h, '#1b1c1d'), sky(g, 0, h * 0.24, w, h * 0.76, '#4a4f50', '#232627'); for (let x = 1; x < w; x += 9) (g.fillStyle = x % 5 ? '#7a452c' : '#643722'), g.fillRect(x, 0, 6, h * 0.24), x % 4 && g.fillRect(x, h * 0.32, 4, h * 0.66); (g.fillStyle = '#121314'); for (let k = 0; k < 4; k++) g.fillRect((w * k) / 3 - 3, 0, 6, h); g.fillRect(0, h * 0.25, w, 6); }
const chef = (g, w, h) => { ground(g, w, h, '#3b221a'); for (let y = 0; y < h; y += 11) (g.fillStyle = 'rgba(0,0,0,.25)'), g.fillRect(0, y, w, 1.5); says(g, 'INDIAN', w * 0.24, h * 0.54, w * 0.3, 'plain', h * 0.42, '#eee7da'), says(g, 'Chef', w * 0.47, h * 0.54, w * 0.18, 'slab', h * 0.42, '#e2a33e'); (g.strokeStyle = '#e8e2d6'), (g.lineWidth = 3); for (const x of [0.66, 0.79, 0.92]) g.beginPath(), g.arc(w * x, h * 0.5, h * 0.24, 0, 7), g.stroke(); };
const scrawl = (seed, cols) => (g, w, h) => { const r = dice(seed); g.lineCap = g.lineJoin = 'round'; for (const [k, c] of cols.entries()) { (g.strokeStyle = c), (g.lineWidth = h * 0.045); g.beginPath(), g.moveTo(w * r(), h * r()); for (let q = 0; q < 7; q++) g.quadraticCurveTo(w * r(), h * (0.2 * k + 0.5 * r()), w * (0.1 + 0.8 * r()), h * (0.1 + 0.8 * r())); g.stroke(); } };

/** Tags as high as storeys, on the bare wall that looks over the low house. Nothing can be read in them. */
const wild = (back, seed, cols) => (g, w, h) => { ground(g, w, h, back), scrawl(seed, cols)(g, w, h); };

const LIME = 0xd6d2c8, PANEL = 0xa9a8a1;
const chefs = {
  name: 'syngrou-frantzi chef', at: AT, seed: 11715, levels: 2, gf: 5, fh: 2.6, back: 0, first: 9, paint: PANEL,
  ring: [[-11.1, 26.1, 1], [-4.3, 18.5, 1], [-0.8, 21.6, 1], [3.3, 17.1, 1], [14.9, 27.3, 0], [7.3, 35.8, 2], [4.8, 33.6, 2], [1.6, 37.2, 0]],
  frames: { S: { wall: 0 }, J: { wall: 1 }, K: { wall: 2 }, F: { wall: 3 } },
  storeys: { 0: [[10.2, 'blind']], 1: [[4.68, 'blind']], 2: [[6.09, 'blind']], 3: [[15.45, 'blind']] },
  plain: [['S', 0, null, -0.8, 5, 0, LIME], ['J', 0, null, -0.8, 5, 0, 0x3a2f2a], ['K', 0, null, -0.8, 5, 0, 0x3a2f2a], ['F', 0, null, -0.8, 5, 0, 0xdedbd2]],
  panes: [['J', 0.4, 4.3, 0.1, 3, 0.05, BIG, CAFE, 1], ['K', 0.4, 3, 0.1, 3, 0.05, BIG, CAFE], ['K', 3.4, 5.7, 0.1, 3, 0.05, SHOP, CAFE], ['F', 0.6, 2.3, 3.55, 4.6, 0.04, WINDOW, 0, 1, 1], ['F', 2.6, 3.4, 0, 2.1, 0.04, DOOR],
    ...[[0.9, 1.6], [4.2, 4.9], [8, 8.7]].map(([a, z]) => ['S', a, z, 5.9, 6.6, 0.05, SHOP, OFFICE]), ...[[1.5, 2.1], [6, 6.6], [11, 11.6]].map(([a, z]) => ['F', a, z, 5.9, 6.6, 0.05, SHOP, OFFICE])],
  boxes: [
    ['S', 0, 0.42, -0.8, 4.65, 0, 0.14, LIME], ['S', 5.6, 6, -0.8, 4.65, 0, 0.14, LIME], ['S', 8.7, 9.1, -0.8, 4.65, 0, 0.14, LIME], ['F', 13.1, 13.9, -0.8, 4.65, 0, 0.14, LIME], ['F', 8.15, 8.4, -0.8, 4.65, 0, 0.08, 0x8a8781],
    // both slabs go on, sharp, over the corner where the tables are
    ['S', 0, 10.2, 4.66, 5.02, 0.01, 1.3, 0xe2dfd7], ['S', -7.4, 0, 4.66, 5.02, -4.6, 1.3, 0xe2dfd7], ['F', 0, 15.45, 4.67, 5.01, 0.01, 1.3, 0xe2dfd7],
    ['S', 0, 10.2, 7.55, 7.95, -0.3, 1.8, 0xc9c5ba], ['S', -7.9, 0, 7.55, 7.95, -4.6, 1.8, 0xc9c5ba], ['F', 0, 15.45, 7.56, 7.94, -0.3, 1.8, 0xc9c5ba],
    ...[0, 3, 6, 9.8].map((u) => ['S', u, u + 0.35, 5.02, 7.55, 0, 0.12, 0xc7beac]), ...[0, 5, 10, 15].map((u) => ['F', u, u + 0.35, 5.02, 7.55, 0, 0.12, 0xc7beac]),
    ['F', 0.05, 3.5, 2.75, 3.5, 0, 0.95, 0xe2dfd7], ['F', 4.2, 4.9, 4, 4.5, 0, 0.35, 0xc7c6c0], ['S', 9.15, 9.95, 3.6, 4.1, 0, 0.35, 0xc7c6c0],
    ['S', -6, 0, 3.4, 4.35, -0.06, 0.06, 0x3b221a], ['S', -6.1, -5.7, -0.8, 4.66, -0.2, 0.2, LIME], ['S', -5.6, -0.1, -0.2, 0.75, -0.1, 0.02, 0xb46a1e],
  ],
  rails: [['S', -7.3, 10.2, 5.02, 0.9, 1.2, 'bars', 0x8d8f8e], ['F', 0, 15.4, 5.02, 0.9, 1.2, 'bars', 0x8d8f8e], ['F', 0.05, 3.5, 3.5, 0.55, 0.9, 'bars', 0x55514c]],
  boards: [['S', 0.45, 5.58, 0, 4.5, 0.06, 'door', 0.12], ['S', 6.02, 8.68, 0, 4.5, 0.06, 'slats', 0.12], ['F', 8.42, 13.08, 0, 4.6, 0.06, 'screen', 0.1], ['S', -5.95, -0.05, 3.42, 4.33, 0.1, 'chef', 0.4], ['K', 0.3, 5.8, 3.3, 4.25, 0.1, 'chef', 0.3], ['S', 1.9, 3.3, 5.3, 6.4, 0.07, 'tag']],
  pictures: { door: [320, 280, slats(true)], slats: [165, 280, slats(false)], screen: [250, 247, screen], chef: [520, 80, chef], tag: [120, 90, (g, w, h) => (ground(g, w, h, '#a9a8a1'), scrawl(44, ['#5b5d60'])(g, w, h))] },
  glows: [['S', 3, 1.2, 3, 2.8, 1.9, 1], ['S', -3, -1.5, 3.2, 2.8, 1.9, 1]],
};

function like(g, w, h) {
  ground(g, w, h, '#77797b'); for (let x = 0; x < w; x += 9) (g.fillStyle = '#4b4d50'), g.fillRect(x, 0, 3, h);
  sky(g, w * 0.07, h * 0.14, w * 0.38, h * 0.62, '#4b3a34', '#8a5f48'), (g.strokeStyle = '#d9d7d2'), (g.lineWidth = 3), g.strokeRect(w * 0.07, h * 0.14, w * 0.38, h * 0.62);
  says(g, 'Like', w * 0.72, h * 0.4, w * 0.44, 'slab', h * 0.46, '#f1f0ec'), (g.fillStyle = '#191a1b'), g.fillRect(w * 0.62, h * 0.7, w * 0.32, h * 0.18), says(g, 'Music Club', w * 0.78, h * 0.795, w * 0.28, 'slab', h * 0.12, '#f1f0ec');
}
const ribbon = (g, w, h) => { ground(g, w, h, '#3a3a3a'); for (let k = 0; k < 4; k++) sky(g, (w * k) / 4 + 3, h * 0.08, w / 4 - 6, h * 0.84, ['#a9b3b6', '#59636a', '#8b979c', '#6a747a'][k], '#454d52'); };
const club = {
  name: 'syngrou-frantzi club', at: AT, seed: 11706, levels: 8, gf: 7, fh: 2.9, back: 0, first: 9, paint: 0xb9b3a6,
  ring: [[-17.8, 32.8, 1], [-11.1, 26.1, 0], [1.6, 37.2, 2], [-4.8, 45.1, 0]],
  frames: { S: { wall: 0 }, side: { wall: 1 } },
  storeys: { 0: [[9.48, 'blind']] },
  plain: [['S', 0, null, -0.8, 7, 0, 0x232425]],
  panes: [['S', 1, 5, 0.1, 2.8, 0.05, BIG, CAFE, 1], ['S', 6.2, 8, 0, 2.6, 0.05, DOOR]],
  boxes: [...[0, 1, 2, 3, 4, 5, 6, 7].map((k) => ['S', 0, 9.48, 7 + 2.9 * k, 8.15 + 2.9 * k, 0, 0.75, k === 7 ? 0xc6c3bb : 0xd2cfc7]), ['S', 0, 0.4, -0.8, 7, 0, 0.3, 0xa9a59b], ['S', 9.1, 9.48, -0.8, 7, 0, 0.3, 0xa9a59b]],
  boards: [...[0, 1, 2, 3, 4, 5, 6].map((k) => ['S', 0.1, 9.38, 8.15 + 2.9 * k, 9.9 + 2.9 * k, 0.05, 'ribbon', 0.04]), ['S', 0.45, 9.05, 3.2, 6.6, 0.32, 'like', 0.25], ['S', 0.1, 9.38, 7.05, 8.1, 0.78, 'salsa', 0.05], ['S', 0.1, 9.38, 21.55, 22.6, 0.78, 'telly', 0.05], ['side', 13.4, 15.4, 13, 21.5, 0.05, 'yellow'], ['side', 10.6, 12.6, 16, 21, 0.05, 'pale'], ['side', 9, 13.1, 24.6, 26.8, 0.05, 'black']],
  pictures: { yellow: [70, 290, wild('#97938b', 12, ['#8a7a2c', '#e0c31f'])], pale: [80, 200, wild('#97938b', 91, ['#8f8f8c', '#dcdcd8'])], black: [190, 100, wild('#97938b', 23, ['#2c2c2d'])], ribbon: [240, 46, ribbon], like: [430, 170, like], salsa: [420, 48, (g, w, h) => (ground(g, w, h, '#e4e2dc'), says(g, 'S', w * 0.07, h * 0.5, 60, 'slab', h * 0.9, '#b7282b'), says(g, 'LA SECTA', w * 0.16, h * 0.62, 60, 'plain', h * 0.3, '#3a3a3c'), says(g, 'Salsa Dance Studio', w * 0.55, h * 0.5, w * 0.5, 'plain', h * 0.52, '#3a3a3c'))],
    telly: plate(380, 43, '#d9dad8', [['ΤΗΛΕΟΠΤΙΚΕΣ ΠΑΡΑΓΩΓΕΣ', 0.54, 'plain', 28, '#39536e']]) },
  glows: [['S', 3, 1.2, 3, 1.8, 1.8, 2]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '14_32': { 3556: bronze, 27798: factory, 11715: chefs, 11706: club } };
