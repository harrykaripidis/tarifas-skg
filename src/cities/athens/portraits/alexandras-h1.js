// Λεωφόρος Αλεξάνδρας, the lime-green tower and the long block of white bands beside it. Mapillary 1200791837415261, 558415129244902, 559173148954204 (February 2022), 5990608641066532, 1304203287111225 (January 2023).
// The cameras stand some 8 m further from the walls than the map has them: the measures are taken on a plane moved back by that much.
import { BIG, CAFE, DOOR, OFFICE, SHOP, SMALL, ground, plate, says } from './draw.js';

const AT = [1106, -1533];
const LIME = 0x7cc51f, RED = 0xa63546, WHITE = 0xe2e2dc, GREY = 0x74767a;
const floor = (k) => 7.7 + 3 * k, rows = [0, 1, 2, 3, 4, 5, 6], low = rows.slice(0, 4), high = rows.slice(4);

const solar = (n) => (g, w, h) => { ground(g, w, h, '#1f2949'); const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, 'rgba(120,140,190,.28)'), f.addColorStop(0.6, 'rgba(20,26,50,.1)'), (g.fillStyle = f), g.fillRect(0, 0, w, h); (g.fillStyle = '#8d98ae'); for (let k = 0; k <= n; k++) g.fillRect((w * k) / n - 1, 0, 2, h); g.fillRect(0, h / 2 - 1, w, 2), g.fillRect(0, h - 4, w, 4); };
const clothes = (g, x, y, s, col) => { (g.fillStyle = col), g.beginPath(), g.moveTo(x - s * 0.2, y), g.lineTo(x + s * 0.2, y), g.lineTo(x + s * 0.5, y + s * 0.3), g.lineTo(x + s * 0.28, y + s * 0.4), g.lineTo(x + s * 0.4, y + s), g.lineTo(x - s * 0.4, y + s), g.lineTo(x - s * 0.28, y + s * 0.4), g.lineTo(x - s * 0.5, y + s * 0.3), g.fill(); };
const HUES = ['#c9a24a', '#b8433f', '#d8cdbb', '#7c98a0', '#c9785a', '#8f9d6a'];
function band(g, w, h) {
  ground(g, w, h, '#191a1c');
  [['Τσάντες & Αξεσουάρ', 0, 0.26], ['', 0.26, 0.41], ['Γυναικεία Ρούχα', 0.41, 0.72], ['Γυναικεία Ρούχα', 0.72, 1]].forEach(([t, a, z], n) => {
    if (t) says(g, t, (w * (a + z)) / 2, h * 0.2, w * (z - a) * 0.8, 'plain', h * 0.2, '#e8e6e0');
    for (let k = 0, m = Math.round((z - a) * 22); k < m; k++) clothes(g, w * (a + ((k + 0.5) / m) * (z - a)), h * 0.42, h * 0.42, HUES[(k + n) % 6]);
    (g.fillStyle = '#5b6058'), g.fillRect(w * z - 3, 0, 5, h);
  });
}
function display(g, w, h) {
  ground(g, w, h, '#55605c'); (g.fillStyle = '#c9c8a8'), g.fillRect(0, 0, w, h * 0.36), (g.fillStyle = '#f1f0ea'), g.fillRect(0, h * 0.36, w, h * 0.22);
  for (let k = 0; k < 9; k++) clothes(g, w * (0.08 + 0.105 * k), h * 0.62, h * 0.24, ['#b5544c', '#d98a84', '#3c4a5c', '#c46a5e', '#b04d4a', '#4b6b70', '#e08a2a', '#e9e6df', '#4a4540'][k]);
  (g.fillStyle = 'rgba(190,220,210,.35)'), g.fillRect(0, h * 0.8, w, h * 0.2), (g.fillStyle = '#4c524f'); for (const x of [0, 0.6, 0.985]) g.fillRect(w * x, 0, w * 0.015, h);
}
function hanger(g, w, h) {
  ground(g, w, h, '#151517'); (g.strokeStyle = '#d8d6d2'), (g.lineWidth = 4), g.strokeRect(w * 0.05, h * 0.03, w * 0.9, h * 0.94);
  (g.lineWidth = 6), g.beginPath(), g.arc(w / 2, h * 0.13, w * 0.06, Math.PI, Math.PI * 2.4), g.lineTo(w / 2, h * 0.23), g.lineTo(w * 0.14, h * 0.36), g.lineTo(w * 0.86, h * 0.36), g.lineTo(w / 2, h * 0.23), g.stroke();
  says(g, "Sanny's", w / 2, h * 0.31, w * 0.6, 'plain', h * 0.1, '#d32f72'), says(g, 'STUDIO', w * 0.72, h * 0.385, w * 0.3, 'plain', h * 0.035, '#e8e6e0'), says(g, 'Γυναικεία Ρούχα & Αξεσουάρ', w / 2, h * 0.45, w * 0.8, 'plain', h * 0.045, '#e8e6e0');
  says(g, 'Ωράριο Καταστήματος', w / 2, h * 0.61, w * 0.7, 'plain', h * 0.045, '#e8e6e0'), says(g, 'Καθημερινά 09:00 - 21:00', w / 2, h * 0.67, w * 0.7, 'plain', h * 0.045, '#e8e6e0'), (g.fillStyle = '#d8d6d2'), g.fillRect(w * 0.15, h * 0.73, w * 0.7, 3);
}
const slabs = (g, w, h) => { ground(g, w, h, '#d9d3c5'); (g.fillStyle = 'rgba(120,105,90,.35)'), g.fillRect(w * 0.42, 0, w * 0.13, h); (g.fillStyle = 'rgba(110,100,88,.3)'); for (let y = 0; y < h; y += h / 6) g.fillRect(0, y, w, 2); };
const garage = (g, w, h) => { ground(g, w, h, '#e6e5df'); (g.fillStyle = '#b5b4ad'); for (let k = 1; k < 4; k++) g.fillRect(0, (h * k) / 4, w, 2); };

/** The three legs of the red mast, from the foot [u, o] to the head under the fifth balcony. No slanting box exists, so each is a pile of low ones. */
const leg = ([u, o], [v, p]) => Array.from({ length: 46 }, (_, k) => { const t = k / 45, a = u + (v - u) * t, b = o + (p - o) * t; return ['T', a - 0.24, a + 0.24, 0.15 + 0.405 * k, 0.56 + 0.405 * k, b - 0.2, b + 0.2, RED]; });
/** The roof leans out over the pavement and rises on its way: the board is its underside, the boxes fill what lies above. */
const wing = Array.from({ length: 8 }, (_, k) => ['T', 0, 10.9, 28.75 + 0.24 * (k + 1), 31, 0.2 + 0.5 * k, 0.7 + 0.5 * k, LIME]);

const tower = {
  name: 'alexandras-h1 tower', at: AT, seed: 1007, levels: 9, gf: 4.7, fh: 3, back: 0, first: 20, sun: false, paint: WHITE, slab: [0.3, LIME],
  ring: [[13.2, -17.3, 2], [18.2, -16.5, 2], [18.3, -15, 2], [24.1, -14.6, 0], [22.4, 5.8, 1], [12, 3.7, 0]],
  frames: { T: { wall: 4 }, L: { wall: 5 }, C: { wall: 4, from: [1.6, 0.05], to: [3.6, 1.6] } },
  storeys: { 4: [[10.57, 'blind']], 5: [[21.03, 'blind']] },
  plain: [['T', 0, 3.4, -0.8, 4.7, 0, GREY], ['T', 3.4, null, -0.8, 4.7, 0, 0xcfccc2], ['L', 0, null, 19.6, 28.7, 0.01, 0xa3c274], ...low.map((k) => ['C', 0, null, floor(k) - 0.4, floor(k) + 1.1, 0, LIME])],
  panes: [
    ['T', 2.1, 3.15, 0.5, 3.2, 0.05, DOOR], ['T', 6.4, 8.4, 1.3, 3.2, 0.05, BIG, SMALL, 2], ['T', 3, 10.3, 5.7, 7.2, 0.04, BIG, OFFICE, 7, 1],
    ...rows.map((k) => ['T', k < 4 ? 1.8 : 0.3, 10.3, floor(k) + 0.9, floor(k) + 2.5, 0.04, BIG, OFFICE, 7, k + 2]),
  ],
  boxes: [
    ['T', 0, 10.57, 4.2, 5.65, 0, 1.6, LIME],
    ...low.map((k) => ['T', 3.6, 10.57, floor(k) - 0.4, floor(k) + 1.1, 0, 1.6, LIME]), ...high.map((k) => ['T', 0, 10.57, floor(k) - 0.4, floor(k) + 1.1, 0, 1.6, LIME]),
    ...leg([1.2, 3], [1.1, 1.1]), ...leg([1.75, 1.9], [1.5, 0.6]), ...leg([4.1, 3], [1.3, 1.35]),
    ...wing, ['T', 0, 10.57, 28.7, 31, -5, 0.2, LIME],
    ['T', 0.7, 4.5, -0.6, 0.15, 0, 3.4, 0x4d4744], ['T', 0.7, 3.4, 0.15, 0.5, 0, 1, 0xd9d5ca], ['T', 0.3, 0.55, -0.6, 1, 0, 3.4, 0x2b86a6],
    ['T', 3.45, 6.3, 1.15, 1.32, 0, 1, WHITE], ['T', 6.3, 10.57, -0.6, 1.3, 0, 0.9, 0xcfcabd], ...[0, 1, 2, 3, 4].map((k) => ['T', 6.15, 6.35, -0.6, 1.35 - 0.26 * k, 0.9 * k + 0.9, 0.9 * k + 1.8, 0xbdb7a8]),
  ],
  floors: low.flatMap((k) => [[floor(k) + 1.1, true], [floor(k) - 0.4, false]].map(([y, up]) => ['T', [[1.6, 0], [3.6, 1.6], [3.6, 0.8], [3.6, 0]], y, up, LIME])),
  rails: [['T', 3.5, 6.2, 1.32, 0.7, 0.95, 'glass', 0xb9cfc6], ['T', 0.2, 10.7, 31, 0.9, 4, 'bars', 0xb9bcbc]],
  boards: [
    ...rows.map((k) => ['T', k < 4 ? 3.75 : 2, 9.95, floor(k) - 0.02, floor(k) + 1.2, 1.64, k < 4 ? 'solar' : 'solar long']),
    ['T', 0, 10.9, 28.75, 30.67, 0.2, 'under', 0, -4], ['T', 7.2, 10.3, 4.55, 5.3, 1.63, 'blank'],
    ['T', 3.45, 10.5, 3.62, 4.18, 0.07, 'band', 0.3], ['T', 3.45, 6.25, 1.32, 3.6, 0.06, 'display', 0.3], ['T', 6.4, 8.4, 3.22, 3.6, 0.08, 'sanny', 0.5], ['T', 8.55, 10.5, 1.32, 3.6, 0.08, 'hanger', 0.25],
    ['T', 3.6, 6.1, 0, 1.13, 0.05, 'garage'], ['T', 6.35, 10.5, 0.02, 1.3, 5.4, 'slabs', 0, 4.5],
  ],
  pictures: {
    solar: [310, 60, solar(6)], 'solar long': [400, 60, solar(8)], under: [64, 16, (g, w, h) => ground(g, w, h, '#62a81c')], blank: plate(64, 16, '#eceee6', []),
    band: [700, 56, band], display: [290, 236, display], hanger: [220, 256, hanger], garage: [160, 72, garage], slabs: [200, 220, slabs],
    sanny: [220, 42, (g, w, h) => { ground(g, w, h, '#17171a'), says(g, "Sanny's", w * 0.48, h * 0.48, w * 0.6, 'plain', h * 0.72, '#d32f72'), says(g, 'STUDIO', w * 0.87, h * 0.76, w * 0.2, 'plain', h * 0.26, '#e8e6e0'); }],
  },
  glows: [['T', 6, 1.6, 3.4, 2.6, 2.4, 1.2]],
  street: [['clear', 'T', 10.8, 10.5, 1.5, 'tree'], ['bollard', 'T', 5, 10.7], ['bollard', 'T', 7, 10.7], ['bollard', 'T', 9, 10.7]],
};

const BAND = 0xe9e8e3, DARK = 0x6a625a, YELLOW = '#ffdc00', NAVY = '#1d3c78';
const deck = (k) => 4.9 + 2.95 * k, decks = [0, 1, 2, 3, 4];
const len = 44.21, bays = [0.8, 6.2, 11.6, 17, 22.4, 27.8, 33.2, 38.6];
function piraeus(g, w, h) {
  ground(g, w, h, YELLOW), says(g, 'ΤΡΑΠΕΖΑ ΠΕΙΡΑΙΩΣ', w / 2, h * 0.27, w * 0.93, 'plain', h * 0.2, NAVY);
  (g.fillStyle = NAVY), g.fillRect(w * 0.39, h * 0.52, w * 0.22, h * 0.32), (g.strokeStyle = YELLOW), (g.lineWidth = 4); for (const k of [0, 1, 2]) g.beginPath(), g.moveTo(w * (0.41 + 0.06 * k), h * 0.62), g.lineTo(w * (0.46 + 0.06 * k), h * 0.74), g.stroke();
}
const atm = (g, w, h) => { ground(g, w, h, YELLOW); (g.fillStyle = NAVY), g.fillRect(w * 0.36, h * 0.05, w * 0.28, h * 0.09), (g.fillStyle = '#9a9c9a'), g.fillRect(w * 0.1, h * 0.24, w * 0.8, h * 0.48), (g.fillStyle = '#26374f'), g.fillRect(w * 0.22, h * 0.32, w * 0.5, h * 0.14), (g.fillStyle = '#4b4d4e'), g.fillRect(w * 0.2, h * 0.53, w * 0.6, h * 0.08); };
function tail(g, w, h) {
  const f = g.createLinearGradient(0, 0, w, 0); f.addColorStop(0, '#f0f0ec'), f.addColorStop(0.5, '#c3c5c5'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = '#fff'), g.beginPath(), g.arc(w * 0.1, h * 0.5, h * 0.42, 0, 7), g.fill(), (g.fillStyle = '#3d9a45'), g.beginPath(), g.arc(w * 0.1, h * 0.42, h * 0.2, 0, 7), g.fill(), g.fillRect(w * 0.1 - 2, h * 0.5, 4, h * 0.28), says(g, 'www.piraeusbank.gr', w * 0.72, h * 0.72, w * 0.45, 'plain', h * 0.22, '#55606e');
}
const poster = (g, w, h) => { ground(g, w, h, '#7f8a8c'); (g.fillStyle = '#1f6fa8'), g.fillRect(0, h * 0.06, w * 0.45, h * 0.86), (g.fillStyle = '#e59a35'), g.fillRect(0, h * 0.06, w * 0.08, h * 0.86), (g.fillStyle = '#58a9c9'), g.fillRect(w * 0.12, h * 0.2, w * 0.28, h * 0.4), (g.fillStyle = 'rgba(235,240,240,.6)'); for (let k = 0; k < 4; k++) g.fillRect(w * 0.55, h * (0.2 + 0.07 * k), w * (0.3 - 0.05 * k), 3); };
const scrawl = (g, w, h) => { ground(g, w, h, '#77746f'); (g.lineWidth = 3); for (const [x, y, s, c] of [[0.1, 0.3, 26, '#4f7f63'], [0.5, 0.34, 30, '#a04a4a'], [0.25, 0.55, 34, '#37305e'], [0.7, 0.5, 24, '#2b2b2b']]) { (g.strokeStyle = c), g.beginPath(), g.moveTo(w * x, h * y); for (let k = 1; k < 7; k++) g.quadraticCurveTo(w * x + s * k * 0.35, h * y + (k % 2 ? -s : s) * 0.7, w * x + s * k * 0.42, h * y); g.stroke(); } };
function repro(g, w, h) {
  ground(g, w, h, '#1c1e1f'); (g.fillStyle = '#b9bab6'), g.fillRect(0, 0, w, h * 0.2), says(g, 'modern | repro', w * 0.4, h * 0.11, w * 0.62, 'plain', h * 0.14, '#2c2e30'), (g.fillStyle = '#6aa03c'), g.beginPath(), g.arc(w * 0.235, h * 0.115, h * 0.032, 0, 7), g.fill();
  (g.fillStyle = '#c9d234'), g.beginPath(), g.ellipse(w * 0.13, h * 0.42, w * 0.07, h * 0.17, 0, 0, 7), g.fill();
  (g.fillStyle = '#b08a5e'); for (let k = 0; k < 4; k++) g.fillRect(w * (0.3 + 0.1 * k), h * 0.58, w * 0.085, h * 0.12);
  ['#55b86a', '#e8d23c', '#ee7a34', '#d64a86'].forEach((c, k) => { (g.strokeStyle = c), (g.lineWidth = h * 0.045), g.beginPath(), g.moveTo(0, h * (0.76 + 0.04 * k)), g.bezierCurveTo(w * 0.3, h * (0.6 + 0.04 * k), w * 0.55, h * (0.95 + 0.02 * k), w, h * (0.72 + 0.05 * k)), g.stroke(); });
  (g.fillStyle = '#c4c5c1'); for (const x of [0, 0.33, 0.66, 0.985]) g.fillRect(w * x, h * 0.2, w * 0.015, h * 0.8); g.fillRect(0, h * 0.95, w, h * 0.05);
}
const upright = (g, w, h) => { ground(g, w, h, '#f2c500'); (g.fillStyle = '#6a3b1c'); for (let k = 0; k < 9; k++) g.fillRect(w * 0.25, h * (0.06 + 0.1 * k), w * (k % 3 ? 0.5 : 0.36), h * 0.055); };
const small = (g, w, h) => { ground(g, w, h, YELLOW); (g.fillStyle = '#33383c'); for (let k = 0; k < 8; k++) g.fillRect(w * (0.06 + 0.11 * k), h * 0.16, w * (k % 3 ? 0.08 : 0.05), h * 0.24); says(g, '91', w * 0.62, h * 0.7, w * 0.4, 'plain', h * 0.46, '#33383c'); };
const hoarding = (g, w, h) => { ground(g, w, h, '#1583ab'); for (const x of [0.05, 0.53]) (g.fillStyle = '#e8ecea'), g.fillRect(w * x, h * 0.08, w * 0.42, h * 0.5), (g.fillStyle = '#9aa8aa'), g.fillRect(w * x, h * 0.32, w * 0.42, 3); };

const posts = [0.1, 2.7, 4.05, 5.25, 6.6, 9.25, 11.9, 13.4, 15.5];
const block = {
  name: 'alexandras-h1 block', at: AT, seed: 1008, levels: 7, gf: 4.9, fh: 2.95, back: 1, first: 1, sun: false, paint: DARK, slab: [0.4, BAND], flats: { rail: 'glass', iron: 0x6f777a, cloth: false },
  ring: [[-8.5, -30.6, 2], [-9.8, -25.6, 2], [13.3, -20.6, 0], [12, 3.7, 1], [-9.5, -1.4, 1], [-31, -6.5, 1], [-24.1, -33.8, 2]],
  // a corner in the middle of the straight front, for nothing may be further than 20 m from one
  frames: { B: { wall: 4, from: [0, 0], to: [len, 0] }, S: { wall: 5 } },
  storeys: { 3: [[len / 2, 'blind']], 4: [[len / 2, 'blind']], 5: [[1, 'blind'], [14, 'flats'], [27, 'flats'], [28.18, 'blind']] },
  plain: [['B', 0, 18.4, -0.8, 4.9, 0, 0x6c6a67], ['B', 18.4, 26, -0.8, 4.9, 0, 0x4a4643], ['B', 26, 28.8, -0.8, 4.9, 0, 0x7a4a30], ['B', 28.8, 33.9, -0.8, 4.9, 0, 0x8c8578], ['B', 33.9, null, -0.8, 4.9, 0, 0x4b4039], ['S', 0, null, -0.8, 4.9, 0, 0x8d8a84]],
  panes: [
    ...posts.slice(0, -1).map((u, k) => ['B', u + 0.2, posts[k + 1] - 0.05, k === 1 || k === 4 ? 0 : 0.4, 2.45, 0.05, k === 1 || k === 4 ? DOOR : BIG, OFFICE]),
    ...posts.slice(0, -1).filter((_, k) => k !== 1 && k !== 4).map((u) => ['B', u + 0.2, posts[posts.indexOf(u) + 1] - 0.05, 2.6, 3.5, 0.05, BIG, OFFICE]),
    ['B', 24.3, 26, 0, 3.4, 0.05, DOOR], ['B', 29, 32.3, 0.1, 2.9, 0.05, SHOP, CAFE, 2], ['B', 34.1, 40.1, 0.3, 3.2, 0.05, BIG, CAFE, 4], ['B', 40.6, 44, 0.3, 3.2, 0.05, SHOP, SMALL, 2],
    ...decks.flatMap((k) => bays.map((u, n) => ['B', u, u + 2.8, deck(k) + 0.15, deck(k) + 2.4, 0.04, BIG, (n + k) % 3 ? SMALL : OFFICE, 2, k + 1])),
  ],
  boxes: [
    ['B', -0.6, len, 3.9, 4.95, 0, 2, BAND], ['B', -0.6, 17.2, 4.32, 4.6, 2, 2.03, 0xffdc00],
    ...[1, 2, 3, 4, 5].map((k) => ['B', -0.4, len, deck(k) - 0.4, deck(k) + 0.14, 0, 1.8, BAND]),
    ...posts.map((u) => ['B', u, u + 0.15, -0.8, 3.9, 0, 0.12, 0xc9cac7]), ['B', 0.1, 15.65, 2.45, 2.6, 0, 0.1, 0xc9cac7],
    ['B', 2.9, 4, 2.6, 3.5, 0, 0.14, 0xa9a49a], ['B', 6.8, 9.2, 2.6, 3.5, 0, 0.14, 0xa9a49a],
    ['B', 28.9, 32.9, 2.9, 3.4, 0, 0.12, 0xa3232b], ['B', 33, 33.85, -0.8, 3.9, 0, 0.3, 0xaaa69c],
    ...[2.2, 3.7, 7.4, 16.1, 17.7, 19.2, 24, 31.6].map((u) => ['B', u, u + 0.85, 4.95, 5.55, 1.15, 1.5, 0xd9d8d2]),
    ...decks.flatMap((k) => bays.map((u, n) => ['B', u + 2.9, u + 2.9 + ((n + k) % 2 ? 1.5 : 0.9), deck(k) + 0.15, deck(k) + 2.4, 0, 0.08, 0x5b3a31])),
    // greenery hangs over the rail of the third balcony, and stands on two others: no plant can be set so high, so it is many small uneven boxes
    ...[[14.5, 11, 3], [4.5, 4, 1], [11.5, 4, 1], [33.5, 4.5, 0], [39, 2, 0]].flatMap(([u, w, k]) => Array.from({ length: Math.round(w / 0.33) }, (_, n) => { const a = (n * 7 + k) % 5, c = (n * 3 + k) % 4; return ['B', u + n * 0.33, u + n * 0.33 + 0.36, deck(k) + 0.62 - 0.11 * c, deck(k) + 1 + 0.09 * a, 1.45 + 0.03 * a, 1.84 + 0.05 * c, [0x4f6b2c, 0x6d8433, 0x5c7630, 0x8b9238][c]]; })),
  ],
  rails: [...[1, 2, 3, 4, 5].map((k) => ['B', -0.35, len - 0.1, deck(k) + 0.14, 0.75, 1.74, 'glass', 0x7a8486]), ['B', 0, len - 0.1, 4.95, 0.8, 1, 'glass', 0x5d6567], ['B', 9, 13.4, 0, 0.95, 10.7, 'bars', 0x2f4a3c], ['B', 15, 18.5, 0, 0.95, 10.7, 'bars', 0x2f4a3c]],
  cloths: [['B', 34, 41.5, 3.85, 3.4, 0.9, 0x2c5f4a]],
  boards: [
    ['B', 9.2, 11.8, 3.7, 5.15, 2.1, 'piraeus', 0.5], ['B', 17.2, 20.2, 3.95, 4.9, 2.05, 'tail', 0.2], ['B', 1.6, 2.6, 0.2, 2.42, 0.09, 'atm', 0.5], ['B', 4.25, 5.2, 0.2, 2.42, 0.09, 'atm', 0.5], ['B', 9.45, 11.85, 0.4, 2.42, 0.08, 'poster', 0.15],
    ['B', 15.7, 18.35, 0, 3.4, 0.05, 'scrawl'], ['B', 18.5, 24.2, 0, 3.7, 0.06, 'repro', 0.2], ['B', 32.35, 32.95, 0.4, 3.3, 0.16, 'upright', 0.4], ['B', 30.4, 32.4, 3.75, 4.6, 2.08, 'small', 0.3], ['B', 41.4, 44.1, 0, 1.75, 2.6, 'hoarding'],
  ],
  pictures: { piraeus: [300, 168, piraeus], tail: [300, 95, tail], atm: [90, 200, atm], poster: [220, 185, poster], scrawl: [220, 282, scrawl], repro: [570, 370, repro], upright: [50, 240, upright], small: [180, 77, small], hoarding: [240, 156, hoarding] },
  glows: [['B', 5, 1.4, 3.4, 2.6, 2.2, 1.1], ['B', 21, 1.3, 3, 2, 2, 1], ['B', 31, 1.3, 3, 2.4, 2, 1.1], ['B', 37, 1.4, 3.4, 2.6, 2, 1.1]],
  street: [['clear', 'B', 26.8, 10.3, 1.5, 'tree'], ...[8, 14.2, 21, 29.5, 37].map((u) => ['mulberry', 'B', u, 10.3, 0.5]), ['planter', 'B', 17.6, 3.6], ['planter', 'B', 19.6, 3.6], ['planter', 'B', 27, 3.4], ['planter', 'B', 32.2, 3.4], ['scooter', 'B', 13.5, 3.4], ['scooter', 'B', 29.6, 3.4]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '22_20': { 1007: tower, 1008: block } };
