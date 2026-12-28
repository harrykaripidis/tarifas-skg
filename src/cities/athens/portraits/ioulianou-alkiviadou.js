// Ιουλιανού with Αλκιβιάδου. Measured on Mapillary 124620783507860, 360765519326128, 400492158576125, 166065002487746, 520423136467397, 341886118008598, 728108035013744, 121694897132815 and 1254232808710567 (April 2022).
// Ιουλιανού is wider than the map has it: the two southern houses give way at the corner and meet the map's line again at their far ends, so that no neighbour is left standing out.
import { BIG, CLOTHES, DOOR, MARKET, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [-768, -1830];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const box = (g, col, x, y, w, h) => ((g.fillStyle = col), g.fillRect(x, y, w, h));
const glass = (g, x, y, w, h, a = '#3b4648', b = '#14191b') => { const f = g.createLinearGradient(x, y, x + w * 0.5, y + h); f.addColorStop(0, a), f.addColorStop(1, b), (g.fillStyle = f), g.fillRect(x, y, w, h); };
const goods = (g, x, y, w, h, n, cols, seed) => { const r = dice(seed); for (let k = 0; k < n; k++) box(g, cols[k % cols.length], x + (w - 16) * r(), y + (h - 14) * Math.floor(r() * 5) / 5, 9 + 9 * r(), 11); };
const lattice = (g, x, y, w, h, col, step = 11) => { g.save(), g.beginPath(), g.rect(x, y, w, h), g.clip(), (g.strokeStyle = col), (g.lineWidth = 1.6), g.beginPath(); for (let k = -h; k < w; k += step) g.moveTo(x + k, y), g.lineTo(x + k + h, y + h), g.moveTo(x + k + h, y), g.lineTo(x + k, y + h); g.stroke(), g.restore(); };
const slats = (g, x, y, w, h, col, dark) => { box(g, col, x, y, w, h); for (let k = 3; k < h; k += 7) box(g, dark, x, y + k, w, 2); };
/** Sprayed strokes that say nothing. */
const spray = (g, x, y, w, h, n, cols, seed) => {
  const r = dice(seed); (g.lineCap = 'round'), (g.lineJoin = 'round');
  for (let k = 0; k < n; k++) { let a = x + w * 0.85 * r(), b = y + h * (0.2 + 0.6 * r()); const s = h * (0.1 + 0.12 * r()); (g.strokeStyle = cols[k % cols.length]), (g.lineWidth = 2 + 2.5 * r()), g.beginPath(), g.moveTo(a, b); for (let j = 0; j < 7; j++) g.quadraticCurveTo(a + s * (r() - 0.3), b + s * 2 * (r() - 0.5), (a += s * 0.55), b + s * 1.6 * (r() - 0.5)); g.stroke(); }
};
const roller = (seed) => (g, w, h) => { slats(g, 0, 0, w, h, '#8d8a84', '#6b6862'), spray(g, 0, 0, w, h, 5, ['#2b2b30', '#9b3a3a', '#d8d6d0'], seed); };

function mint(g, w, h) { ground(g, w, h, '#e9e5da'); for (const [x, a] of [[0.02, 0.47], [0.51, 0.47]]) glass(g, w * x, h * 0.02, w * a, h * 0.96, '#bccdc3', '#8fa59b'); box(g, '#f1efe8', 0, h * 0.68, w, h * 0.32); for (let k = 0; k < 8; k++) box(g, ['#5b4337', '#2c2522', '#8a6248', '#3a2c28'][k % 4], w * (0.04 + 0.12 * k), h * 0.72, w * 0.08, h * 0.1), box(g, ['#2c2522', '#8a6248'][k % 2], w * (0.04 + 0.12 * k), h * 0.86, w * 0.08, h * 0.1); box(g, '#c8202b', w * 0.1, h * 0.52, w * 0.12, h * 0.14), box(g, '#ffffff', w * 0.12, h * 0.58, w * 0.08, h * 0.03); }
function posters(g, w, h) { // the faces of its posters are left out, only their colours stay
  ground(g, w, h, '#c9b6a4'); for (let k = 0; k < 3; k++) glass(g, (w * k) / 3 + 3, 3, w / 3 - 6, h * 0.44, ['#dcc6b8', '#d3b5ae', '#cdbba8'][k], '#a08078'); const r = dice(8); for (let k = 0; k < 9; k++) (g.fillStyle = ['rgba(160,80,95,.5)', 'rgba(120,80,84,.5)', 'rgba(232,213,200,.7)'][k % 3]), g.beginPath(), g.ellipse(w * r(), h * 0.44 * r(), 16, 7, r() * 3, 0, 7), g.fill();
  box(g, '#a5566a', 0, h * 0.45, w, h * 0.09); for (let k = 0; k < 6; k++) box(g, '#ead9d0', w * (0.05 + 0.16 * k), h * 0.48, w * 0.11, h * 0.025); goods(g, 6, h * 0.58, w - 12, h * 0.4, 60, ['#e0d6c8', '#a9b592', '#c9a3a4', '#b39c88'], 21); (g.strokeStyle = '#6e5c50'), (g.lineWidth = 4), g.strokeRect(2, 2, w - 4, h - 4);
}
function fiorellino(g, w, h) { ground(g, w, h, '#35302e'), box(g, '#ece6e2', 0, 0, w, h * 0.17), says(g, 'fiorellino', w * 0.5, h * 0.085, w * 0.8, 'plain', h * 0.12, '#b3202e'); glass(g, w * 0.04, h * 0.2, w * 0.92, h * 0.77, '#8f9a98', '#4d5656'); goods(g, w * 0.08, h * 0.4, w * 0.8, h * 0.5, 22, ['#d9cfc4', '#a4504c', '#4a5a78', '#e9e4da'], 5); for (const x of [0.02, 0.34, 0.64, 0.95]) box(g, '#e3e0da', w * x, h * 0.18, w * 0.03, h * 0.82); }
function yellow(g, w, h) { ground(g, w, h, '#2e2a22'), box(g, '#e4c61c', 0, 0, w, h * 0.17); for (let k = 0; k < 7; k++) box(g, '#a3231f', w * (0.08 + 0.12 * k), h * 0.06, w * 0.08, h * 0.06); goods(g, 8, h * 0.24, w - 16, h * 0.66, 60, ['#d9b92a', '#bb3a2e', '#e8e3d4', '#4f7a4a', '#3b5f9a'], 12), box(g, '#c9ad22', 0, h * 0.17, w * 0.06, h), box(g, '#c9ad22', w * 0.94, h * 0.17, w * 0.06, h), box(g, '#15140f', w * 0.42, h * 0.34, w * 0.2, h * 0.66); }
function clothes(g, w, h) { ground(g, w, h, '#17181a'), box(g, '#b9bcbc', w * 0.04, 0, w * 0.92, h * 0.1), box(g, '#eef1ee', w * 0.1, h * 0.13, w * 0.8, h * 0.02); const r = dice(31); for (let row = 0; row < 2; row++) for (let k = 0; k < 17; k++) { const c = ['#d8d5cf', '#8f2f36', '#2c2f3a', '#77736d'][Math.floor(r() * 4)], x = w * (0.07 + 0.051 * k), y = h * (0.2 + 0.38 * row); box(g, c, x, y, w * 0.042, h * (0.2 + 0.1 * r())); for (let j = 1; j < 4; j++) box(g, 'rgba(10,10,14,.45)', x, y + h * 0.07 * j, w * 0.042, h * 0.012); } }

const PALE = 0xf3f0e8, SMOKE = 0xaaa297;
const beauty = {
  name: 'ioulianou-alkiviadou beauty', at: AT, seed: 19686, levels: 6, gf: 5.3, fh: 3.05, back: 0, first: 1, sun: true, paint: SMOKE, slab: [0.24, 0xcbc4b6], worn: 0.35,
  flats: { rail: 'bars', iron: 0xc9c6bd, cloth: 0xc98a4c, stripes: false },
  ring: [[44.5, 7.6, 0], [43.7, 18.1, 2], [13.6, 15.8, 2], [13.4, 18.5, 2], [1.8, 17.7, 1], [2.4, 7.4, 1]],
  frames: { W: { wall: 4 }, N: { wall: 5 }, S: { wall: 3 } },
  storeys: { 3: [[11.63, 'blind', { tint: 0xe5d9bd }]], 4: [[1.3, 'blind'], [10.32, 'flats']], 5: [[6.8, 'flats'], [13.6, 'flats'], [20.4, 'flats'], [27.2, 'flats'], [34, 'flats'], [40.8, 'flats'], [42.1, 'blind']] },
  plain: [['W', 0, null, -0.8, 5.3, 0, PALE, 0.05], ['N', 0, 35.1, -0.8, 5.3, 0, 0x6b645b], ['N', 35.1, null, -0.8, 5.3, 0, PALE, 0.05], ['S', 0, null, -0.8, 5.3, 0, 0xe5d9bd]],
  panes: [['N', 1, 5.6, 0.1, 3, 0.04, BIG, SMALL, 2], ['N', 6.6, 9, 0, 2.8, 0.04, DOOR], ['N', 9.8, 13.6, 0.1, 3, 0.04, BIG, MARKET, 2], ['N', 1, 34.6, 3.9, 4.9, 0.04, WINDOW, 0, 12, 1]],
  boxes: [
    ...[0, 5.8, 9.2, 13.9, 18, 22.2, 26.3, 30, 34.8].map((u) => ['N', u, u + 0.45, -0.8, 3.7, 0, 0.16, 0x8d857a]), ['N', 0, 35, 3.45, 3.72, 0, 0.35, 0x8b8276],
    ['W', 4.15, 4.6, -0.8, 3.1, 0, 0.1, 0xf0ece1], ['W', 9.45, 10.3, -0.8, 3.1, 0, 0.1, 0xd9d3c5], ['W', 1.4, 1.9, 4.8, 5, 0, 0.45, 0x3a3a38], ['W', 5.2, 5.7, 4.8, 5, 0, 0.45, 0x3a3a38],
    ['N', 31.5, 32.4, 4, 4.6, 0, 0.35, 0xd8d8d2], ['N', 21, 21.9, 4, 4.6, 0, 0.35, 0xd8d8d2],
  ],
  cloths: [['W', 6, 10.2, 5, 1.8, 1.5, 0xa89c88], ['N', 14.4, 17.9, 3.4, 1.3, 0.6, 0xb8b0a0]],
  boards: [['W', 0.4, 6.2, 3.65, 4.2, 0.05, 'hair'], ['W', 0.75, 4.1, 0.25, 3, 0.05, 'mint', 0.15], ['W', 4.65, 5.95, 0.25, 3, 0.05, 'mint', 0.15], ['W', 6.5, 9.4, 0.2, 3, 0.05, 'posters', 0.12],
    ['N', 38.7, 41.8, 3.3, 4.45, 0.05, 'color'], ['N', 38.8, 41.6, 0.25, 3, 0.05, 'mint', 0.15], ['N', 35.3, 38.4, 0, 3.4, 0.05, 'fiorellino', 0.25], ['N', 31.6, 34.75, 0, 3.4, 0.05, 'yellow', 0.3],
    ['N', 30.5, 31.5, 0, 3, 0.05, 'shut'], ['N', 26.8, 29.9, 0, 3, 0.05, 'shut2'], ['N', 22.7, 26.2, 0, 3.4, 0.05, 'clothes', 0.3], ['N', 18.5, 22.1, 0, 3, 0.05, 'shut'], ['N', 14.4, 17.9, 0, 3.4, 0.05, 'yellow', 0.3]],
  pictures: {
    hair: plate(600, 56, '#e4ded1', [['ΠΡΟΣΘΕΤΙΚΗ  ΜΑΛΛΙΩΝ • EXTENSIONS', 0.54, 'plain', 34, '#26272a']]), color: plate(320, 118, '#e4ded1', [['Color & Beauty', 0.36, 'brush', 54, '#1d1d20'], ['ΚΟΜΜΩΤΗΡΙΟ', 0.82, 'plain', 20, '#1d1d20']]),
    mint: [270, 230, mint], posters: [260, 250, posters], fiorellino: [270, 296, fiorellino], yellow: [270, 290, yellow], clothes: [270, 262, clothes], shut: [180, 160, roller(3)], shut2: [180, 160, roller(9)],
  },
  glows: [['N', 24.4, 1.2, 3, 2.4, 1.9, 1.2], ['N', 33.2, 1.2, 3, 2.4, 1.9, 1.2]],
  street: [['clear', 'N', 25, 2.6, 2, 'tree'], ['mulberry', 'N', 25, 2.5, 0.65], ['mulberry', 'N', 29.4, 2.6, 0.6], ['mulberry', 'N', 18.5, 2.3, 0.65],
    ...[33, 36.4, 39.4, 41.9].map((u) => ['bollard', 'N', u, 3]), ['bollard', 'W', 1.8, 1.5], ['bollard', 'W', 0, 1.6]],
};

const PINK = 0xd9aaa2, STUCCO = 0x9d8c7d;
function gate(g, w, h) { ground(g, w, h, '#8fa197'); goods(g, w * 0.1, h * 0.66, w * 0.8, h * 0.3, 14, ['#5d9c8c', '#c98a3c', '#3c6f68', '#d9d4c4'], 14), box(g, '#e9e6dd', w * 0.4, h * 0.42, w * 0.16, h * 0.2); lattice(g, 0, 0, w, h, '#d9c9c4'), slats(g, 0, 0, w, h * 0.22, '#d2aba5', '#b18c87'), spray(g, w * 0.1, h * 0.3, w * 0.7, h * 0.3, 2, ['#c25b56'], 6), (g.strokeStyle = '#c39a94'), (g.lineWidth = 6), g.strokeRect(0, 0, w, h); }
function travel(g, w, h) {
  ground(g, w, h, '#e8eaea'), box(g, '#3f7f94', 0, 0, w * 0.72, h * 0.1), says(g, 'TRAVEL', w * 0.42, h * 0.055, w * 0.5, 'plain', h * 0.075, '#dfeef0'), box(g, '#f4f4f2', 0, h * 0.02, w * 0.14, h * 0.1), box(g, '#cf2430', 0, h * 0.05, w * 0.14, h * 0.045);
  glass(g, w * 0.04, h * 0.18, w * 0.29, h * 0.5, '#5a666c', '#1c2226'), glass(g, w * 0.36, h * 0.18, w * 0.28, h * 0.5, '#4a565c', '#171c20'), box(g, '#f2f2ee', w * 0.06, h * 0.32, w * 0.24, h * 0.1);
  (g.fillStyle = '#ee7a1c'), g.beginPath(), g.arc(w * 0.42, h * 0.36, w * 0.065, 0, 7), g.fill(), says(g, 'ria', w * 0.42, h * 0.36, w * 0.1, 'plain', h * 0.05, '#ffffff'); (g.fillStyle = '#f4f6f6'), g.beginPath(), g.ellipse(w * 0.53, h * 0.45, w * 0.08, h * 0.012, -0.25, 0, 7), g.fill();
  for (let k = 0; k < 5; k++) box(g, '#b3262c', w * (0.07 + 0.05 * k), h * 0.55, w * 0.035, h * 0.08); goods(g, w * 0.02, h * 0.71, w * 0.65, h * 0.26, 14, ['#c9d3d8', '#d8b9b6', '#aabfcb'], 3), goods(g, w * 0.74, h * 0.2, w * 0.24, h * 0.76, 22, ['#d3dadd', '#cf5a55', '#5c88b0', '#e0b45c', '#ffffff'], 9), box(g, '#b9bcbc', w * 0.69, h * 0.1, w * 0.025, h);
}
function amal(g, w, h) { ground(g, w, h, '#b3134c'), glass(g, w * 0.06, h * 0.03, w * 0.28, h * 0.24, '#3a2c34', '#1a1418'), box(g, '#d42a5c', w * 0.38, h * 0.02, w * 0.6, h * 0.26), says(g, 'AMAL SHOP', w * 0.68, h * 0.07, w * 0.55, 'plain', h * 0.055, '#ffd9e2'); for (let k = 0; k < 5; k++) box(g, ['#f0a3b8', '#7d1236'][k % 2], w * (0.42 + 0.11 * k), h * 0.13, w * 0.06, h * 0.12); glass(g, w * 0.08, h * 0.42, w * 0.26, h * 0.56, '#3d2a34', '#150e12'), glass(g, w * 0.4, h * 0.42, w * 0.42, h * 0.34, '#4b3540', '#1b1216'); for (let k = 0; k < 12; k++) box(g, '#d8265f', w * (0.02 + 0.075 * k), h * 0.3, w * 0.02, h * (k > 4 ? 0.12 : 0.7)); goods(g, w * 0.84, h * 0.42, w * 0.15, h * 0.55, 12, ['#ec7f9e', '#f3d3dc', '#80123a'], 4); }
function daubed(g, w, h) { ground(g, w, h, '#9d8c7d'); const r = dice(77); for (let k = 0; k < 500; k++) box(g, ['rgba(80,66,56,.35)', 'rgba(200,186,170,.3)'][k % 2], w * r(), h * r(), 3, 2); for (let k = 0; k < 9; k++) box(g, 'rgba(60,48,40,.10)', w * r(), 0, 14, h * (0.3 + 0.6 * r())); spray(g, 0, h * 0.1, w, h * 0.8, 15, ['#2f2c30', '#a8403f', '#4a4246', '#7d5a86'], 41); }
const barred = (g, w, h) => { ground(g, w, h, '#cfc6b8'), glass(g, w * 0.08, h * 0.05, w * 0.84, h * 0.9, '#4a3a34', '#1d1816'); for (let k = 0; k < 8; k++) box(g, '#d5d0c5', w * (0.1 + 0.11 * k), h * 0.45, 3, h * 0.52); box(g, '#d5d0c5', 0, h * 0.45, w, 4), box(g, '#d5d0c5', 0, h * 0.94, w, 4); };
const entry = (g, w, h) => { ground(g, w, h, '#c2b39c'), box(g, '#5a3524', w * 0.1, h * 0.05, w * 0.8, h * 0.95); for (const [x, a] of [[0.14, 0.2], [0.38, 0.24], [0.66, 0.2]]) glass(g, w * x, h * 0.09, w * a, h * 0.16, '#a88a5c', '#4a3520'), glass(g, w * x, h * 0.3, w * a, h * 0.64, '#94713f', '#2a1c14'); box(g, '#efece2', w * 0.45, h * 0.52, w * 0.1, h * 0.07); };
const upW = [0, 1, 2, 3, 4].map((k) => 4.3 + 3.1 * k);
const pink = {
  name: 'ioulianou-alkiviadou pink', at: AT, seed: 17861, levels: 6, gf: 4.3, fh: 3.1, back: 0, first: 1, sun: true, paint: STUCCO, slab: [0.26, 0xd8d3c8], worn: 0.25,
  flats: { rail: 'bars', iron: 0xb9b6ad, cloth: 0x8197a6, stripes: false },
  ring: [[13.7, -22.4, 0], [12.7, -4.6, 1], [4, -5.1, 1], [3.3, -23, 0]],
  frames: { S: { wall: 1 }, W: { wall: 2 } },
  storeys: { 1: [[8.2, 'flats', { tint: 0xf6f4ef }], [8.71, 'blind']], 2: [[2.9, 'blind', { tint: 0xc9b794 }], [9.4, 'flats', { tint: 0xcdc8c0 }], [13, 'blind'], [17.91, 'flats', { tint: 0xf6f4ef }]] },
  plain: [['S', 0, 5.1, -0.8, 4.3, 0, PINK], ['S', 5.1, null, -0.8, 4.3, 0, 0xd2c69b], ['W', 0, 2.95, -0.8, 4.3, 0, 0xc4b189], ['W', 2.95, 12.75, -0.8, 4.3, 0, STUCCO], ['W', 12.75, null, -0.8, 4.3, 0, PINK]],
  panes: upW.map((y, k) => ['W', 10.6, 11.9, y + 0.95, y + 2.4, 0.04, WINDOW, 0, 1, k + 1]),
  boxes: [
    ['S', 0, 0.45, -0.8, 3, 0, 0.14, 0xe0bab3], ['S', 2.35, 2.85, -0.8, 3, 0, 0.14, 0xe0bab3], ['S', 4.5, 5.15, -0.8, 3, 0, 0.14, 0xe0bab3], ['W', 12.75, 13.2, -0.8, 3, 0, 0.14, 0xe0bab3], ['W', 17.35, 17.9, -0.8, 3, 0, 0.14, 0xe0bab3],
    ['S', 2.95, 3.85, 3.15, 3.8, 0, 0.36, 0xe2e2dc], ['S', 7.55, 8.2, 2.95, 3.45, 0, 0.36, 0xe2e2dc], ['W', 6.5, 7.2, 2.65, 3.1, 0, 0.35, 0xdadad4], ['W', 9.1, 9.8, 2.65, 3.1, 0, 0.35, 0xdadad4],
    ['W', 10.1, 10.22, -0.6, 4.3, 0, 0.12, 0x6d6a62], ['W', 10.6, 12.75, 2.72, 2.9, 0, 0.25, 0xc9bda8], ['W', 10.6, 12.7, -0.6, 0.12, 0, 0.35, 0xc9c1b2],
  ],
  cloths: [['W', 0.1, 2.9, 3, 1.5, 0.5, 0x3c8f95], ['S', 0.3, 8, 13.3, 1.6, 1.1, 0xb6bcc0], ['W', 13.3, 17.6, 13.3, 1.6, 1.1, 0xa9b4bc], ['W', 3.2, 9.2, 16.4, 1.6, 0.9, 0x5f8fb4], ['W', 13.3, 17.6, 16.4, 1.6, 0.9, 0x5f8fb4]],
  boards: [['S', 0.47, 2.33, 0, 3, 0.05, 'gate', 0.02], ['S', 2.87, 4.48, 0, 3, 0.05, 'gate', 0.02], ['S', 5.2, 8.4, 0, 3.15, 0.05, 'travel', 0.3], ['W', 13.22, 17.33, 0, 3, 0.05, 'gate', 0.02],
    ['W', 0.1, 2.85, 0, 4.2, 0.05, 'amal', 0.3], ['W', 3, 10.05, 0.1, 2.6, 0.04, 'daubed'], ['W', 5.5, 6.9, 1.2, 2.95, 0.08, 'barred'], ['W', 8, 9.4, 1.2, 2.95, 0.08, 'barred'], ['W', 10.75, 12.6, 0.1, 2.7, 0.06, 'entry', 0.15]],
  pictures: { gate: [210, 250, gate], travel: [320, 315, travel], amal: [250, 380, amal], daubed: [640, 226, daubed], barred: [110, 138, barred], entry: [180, 250, entry] },
  glows: [['S', 6.4, 1.2, 2.6, 2.2, 1.9, 1.2], ['W', 1.4, 1.2, 2.4, 2, 1.9, 1.2]],
  street: [...[0.2, 2, 3.8, 5.9].map((u) => ['bollard', 'S', u, 1.5]), ['bollard', 'W', 17.6, 1.6], ['bollard', 'W', 15.8, 1.5]],
};

function vitrine(g, w, h) { ground(g, w, h, '#b9b3a4'), slats(g, 0, 0, w, h * 0.12, '#b5a08c', '#8f7a68'); for (let k = 0; k < 3; k++) { glass(g, (w * k) / 3 + 5, h * 0.15, w / 3 - 10, h * 0.66, '#aab69c', '#59624f'); for (let j = 0; j < 3; j++) box(g, '#e4e2cf', (w * k) / 3 + 5, h * (0.3 + 0.17 * j), w / 3 - 10, 3), goods(g, (w * k) / 3 + 8, h * (0.21 + 0.17 * j), w / 3 - 18, 16, 6, ['#c9c08e', '#e0dccb', '#7b8f5e'], 5 + k + j * 3); } lattice(g, 0, h * 0.13, w, h * 0.7, 'rgba(120,112,98,.55)', 14); }
function drinks(g, w, h) { ground(g, w, h, '#4a4640'), glass(g, w * 0.04, h * 0.03, w * 0.92, h * 0.94, '#4d4a44', '#16171a'); goods(g, w * 0.08, h * 0.1, w * 0.84, h * 0.55, 34, ['#a3322b', '#d6d1c2', '#c5872f', '#3f6a4c', '#39598c'], 19); for (let k = 0; k < 3; k++) box(g, ['#b32a26', '#2b4f8f', '#23407a'][k], w * 0.1, h * (0.62 + 0.12 * k), w * 0.34, h * 0.1); box(g, '#d9d6cd', w * 0.56, 0, w * 0.035, h), box(g, '#d9d6cd', w * 0.9, 0, w * 0.035, h); }
function mender(g, w, h) { ground(g, w, h, '#8a4234'); for (let y = 0; y < h; y += 7) box(g, '#6d3127', 0, y, w, 1.5); box(g, '#5fae2f', w * 0.02, 0, w * 0.96, h * 0.13), says(g, 'ΕΠΙΔΙΟΡΘΩΣΕΙΣ ΡΟΥΧΩΝ', w * 0.5, h * 0.07, w * 0.86, 'plain', h * 0.075, '#f3e34a'); glass(g, w * 0.04, h * 0.18, w * 0.24, h * 0.8, '#53605c', '#20282a'), glass(g, w * 0.32, h * 0.18, w * 0.64, h * 0.6, '#7d3a3a', '#2f2a28'), box(g, '#c5d334', w * 0.34, h * 0.64, w * 0.6, h * 0.12), box(g, '#d9d8d0', w * 0.28, h * 0.16, w * 0.03, h * 0.84); }
function transfer(g, w, h) {
  ground(g, w, h, '#3c78a8'), box(g, '#efeff0', 0, 0, w, h * 0.21), box(g, '#cf2a30', 0, h * 0.2, w, h * 0.02), (g.fillStyle = '#d3262d'), g.beginPath(), g.arc(w * 0.12, h * 0.1, h * 0.055, 0, 7), g.fill(); says(g, 'MoneyGram', w * 0.33, h * 0.09, w * 0.34, 'plain', h * 0.105, '#c4242b'), says(g, 'money transfer', w * 0.31, h * 0.17, w * 0.24, 'plain', h * 0.045, '#55565a'), says(g, 'OPA OPA TOURS', w * 0.82, h * 0.1, w * 0.3, 'plain', h * 0.07, '#8d2a35');
  glass(g, w * 0.02, h * 0.26, w * 0.42, h * 0.58, '#a5c6d6', '#5f93b3'), says(g, 'OPA-OPA', w * 0.22, h * 0.33, w * 0.32, 'plain', h * 0.08, '#e6f1f4'); for (const [x, y] of [[0.05, 0.45], [0.25, 0.45], [0.05, 0.64], [0.25, 0.64]]) box(g, 'rgba(238,246,248,.65)', w * x, h * y, w * 0.15, h * 0.13);
  box(g, '#24508a', w * 0.45, h * 0.24, w * 0.05, h * 0.76), glass(g, w * 0.51, h * 0.26, w * 0.24, h * 0.72, '#7a8c92', '#262e33'), box(g, '#e6eaec', w * 0.54, h * 0.34, w * 0.16, h * 0.1), box(g, '#27549a', w * 0.77, h * 0.24, w * 0.22, h * 0.76); for (let k = 0; k < 7; k++) box(g, '#dfe8ef', w * 0.79, h * (0.28 + 0.095 * k), w * 0.18, h * 0.045);
}
function laundry(g, w, h) { slats(g, 0, h * 0.3, w, h * 0.7, '#85837d', '#64625c'), lattice(g, 0, h * 0.3, w, h * 0.7, '#a9a79f', 12), box(g, '#e8bd1e', 0, 0, w, h * 0.3), says(g, 'LAUNDRY', w * 0.4, h * 0.08, w * 0.68, 'plain', h * 0.1, '#c3352b'), box(g, '#c3352b', w * 0.1, h * 0.17, w * 0.5, h * 0.03); (g.fillStyle = '#f1efe6'), g.beginPath(), g.arc(w * 0.82, h * 0.18, h * 0.07, 0, 7), g.fill(); }
function snacks(g, w, h) { ground(g, w, h, '#6d665c'), box(g, '#dda63a', 0, 0, w, h * 0.22); for (let k = 0; k < 8; k++) (g.fillStyle = ['#b4452c', '#e9d9a6', '#7f8f3a', '#8d3b22'][k % 4]), g.beginPath(), g.ellipse(w * (0.07 + 0.123 * k), h * 0.12, w * 0.045, h * 0.06, 0, 0, 7), g.fill(); slats(g, w * 0.03, h * 0.26, w * 0.3, h * 0.72, '#8b8983', '#6a6862'), glass(g, w * 0.38, h * 0.26, w * 0.24, h * 0.72), slats(g, w * 0.66, h * 0.26, w * 0.31, h * 0.4, '#9a978f', '#78756d'), glass(g, w * 0.66, h * 0.66, w * 0.31, h * 0.32), spray(g, w * 0.03, h * 0.3, w * 0.3, h * 0.6, 2, ['#40404a'], 8); }

const CREAM = 0xdccb9f, FASCIA = 0xf4f2ec;
const cream = {
  name: 'ioulianou-alkiviadou cream', at: AT, seed: 21339, levels: 6, gf: 5.4, fh: 3.05, back: 0, first: 1, sun: true, paint: CREAM, slab: [0.24, 0xcfc3a4], worn: 0.3,
  flats: { rail: 'bars', iron: 0x6d6a63, cloth: 0xb9bab4, stripes: false },
  ring: [[-33.4, 2.5, 1], [-9, 6, 1], [-6.8, 8, 1], [-7.1, 18.5, 0], [-20.5, 17.8, 2], [-21.1, 30.6, 2], [-31.2, 30.1, 2], [-30.8, 22.1, 2], [-26.7, 22.3, 2], [-26.4, 17.2, 2], [-34.1, 16.8, 0]],
  frames: { N: { wall: 0 }, C: { wall: 1 }, E: { wall: 2 } },
  storeys: { 0: [[6.2, 'flats'], [12.3, 'flats'], [18.4, 'flats'], [24.65, 'flats']], 1: [[2.97, 'flats']], 2: [[3.6, 'flats'], [6.3, 'blind'], [10.5, 'flats']] },
  plain: [['N', 0, null, -0.8, 5.4, 0, CREAM], ['C', 0, null, -0.8, 5.4, 0, 0xc9bea6], ['E', 0, null, -0.8, 5.4, 0, CREAM]],
  panes: [['E', 1, 3.2, 0, 2.7, 0.04, DOOR], ['N', 12.2, 14.2, 0, 2.6, 0.04, DOOR], ...[0, 1, 2, 3, 4].map((k) => ['E', 4.4, 5.6, 6.3 + 3.05 * k, 7.8 + 3.05 * k, 0.04, WINDOW, 0, 1, k + 1])],
  boxes: [
    ['E', 4, 10.5, 2.75, 3.9, 0, 0.14, FASCIA], ['C', 0, 2.97, 2.75, 3.9, 0, 0.14, FASCIA], ['N', 0, 2.5, 2.75, 3.9, 0, 0.14, FASCIA],
    ['E', 3.4, 3.95, -0.8, 5.3, 0, 0.1, 0xb9ad92], ['E', 10.1, 10.5, -0.8, 2.75, 0, 0.12, 0xa79f90], ['N', 11.65, 12, -0.8, 3.6, 0, 0.1, 0xb9ad92], ['N', 14.4, 14.75, -0.8, 3.6, 0, 0.1, 0xb9ad92],
    ['E', 6.6, 7.6, 3.3, 3.95, 0.14, 0.5, 0xdcdcd6], ['N', 4, 4.8, 3.45, 3.9, 0, 0.36, 0xdcdcd6], ['N', 7.2, 8, 3.65, 4.15, 0, 0.36, 0xdcdcd6], ['N', 10.6, 11.5, 3.65, 4.15, 0, 0.36, 0xdcdcd6],
  ],
  cloths: [['E', 6.7, 10.3, 11.4, 1.6, 1.2, 0xd5d3cb], ['E', 6.7, 10.3, 14.4, 1.5, 0.5, 0x56685e]],
  boards: [
    ...[[1, 3.2], [4.1, 6.5], [7, 10]].map(([a, z]) => ['E', a, z, 4.05, 4.95, 0.05, 'brown']), ['C', 0.4, 2.6, 4.05, 4.95, 0.05, 'brown'], ...[0.3, 3.3, 6.4, 9.4, 12.4, 15.4, 18.4, 21.4].map((u) => ['N', u, u + 2.3, 4.2, 5.05, 0.05, 'brown']),
    ['E', 0, 0.75, 0, 3.2, 0.05, 'blue'], ['E', 4.1, 6.4, 0, 2.7, 0.05, 'drinks', 0.25], ['E', 6.8, 10, 0.1, 2.7, 0.05, 'vitrine', 0.2], ['C', 0.3, 2.65, 0, 2.7, 0.05, 'drinks', 0.25], ['N', 0.15, 2.3, 0, 2.7, 0.05, 'drinks', 0.25],
    ['N', 2.55, 5.55, 0, 3.3, 0.05, 'mender', 0.25], ['N', 5.7, 11.55, 0, 3.5, 0.05, 'transfer', 0.35], ['N', 14.9, 17.3, 0, 3.6, 0.05, 'laundry', 0.1], ['N', 17.7, 23.5, 0, 3.6, 0.05, 'snacks', 0.15]],
  pictures: {
    brown: [200, 80, (g, w, h) => { ground(g, w, h, '#c9bd9f'); for (let k = 0; k < 4; k++) slats(g, 4 + (w / 4) * k, 5, w / 4 - 6, h - 10, k === 1 ? '#3a2a26' : '#6e3a30', '#4d2620'); }],
    blue: [60, 240, (g, w, h) => ground(g, w, h, '#2f6da8')], drinks: [210, 240, drinks], vitrine: [300, 244, vitrine], mender: [290, 318, mender], transfer: [560, 335, transfer], laundry: [200, 300, laundry], snacks: [440, 273, snacks],
  },
  glows: [['N', 8.6, 1.2, 4, 2.6, 2, 1.2], ['C', 1.5, 1.1, 2.6, 2.2, 1.9, 1.2], ['E', 8.4, 1.1, 2.6, 2.2, 1.9, 1.2]],
  street: [['mulberry', 'N', 5.6, 2.7, 0.6], ['mulberry', 'N', 11.6, 2.3, 0.65], ['mulberry', 'N', 18.6, 1.7, 0.65], ['bollard', 'N', 0.6, 3.2], ['bollard', 'N', 2.4, 3], ['bollard', 'N', 9, 2.5], ['bollard', 'N', 13.6, 2.1], ['bollard', 'C', 1.4, 2.6], ['bollard', 'E', 9.6, 1.4]],
};

const ROSE = 0xc59d94, STONE = 0xcdc4b8, AXES = [2.7, 5.9, 8.7, 12.3];
const hole = (g, w, h) => { ground(g, w, h, '#b9aca0'), glass(g, w * 0.08, h * 0.04, w * 0.84, h * 0.96, '#3a2f2d', '#110e0e'), box(g, '#5b463d', w * 0.08, h * 0.3, w * 0.84, 4), box(g, '#5b463d', w * 0.48, h * 0.3, 5, h * 0.7); };
const arch = (g, w, h) => { ground(g, w, h, '#c59d94'), (g.fillStyle = '#cdc4b8'), g.beginPath(), g.arc(w / 2, w / 2, w / 2, Math.PI, 0), g.lineTo(w, h), g.lineTo(0, h), g.fill(), (g.fillStyle = '#1b1615'), g.beginPath(), g.arc(w / 2, w / 2, w * 0.4, Math.PI, 0), g.lineTo(w * 0.9, h), g.lineTo(w * 0.1, h), g.fill(); };
function ruinDoor(g, w, h) { ground(g, w, h, '#c6bdb1'), glass(g, w * 0.2, h * 0.08, w * 0.6, h * 0.28, '#3a302e', '#141010'), box(g, '#4d4440', w * 0.2, h * 0.36, w * 0.6, h * 0.64); for (const x of [0.24, 0.52]) (g.strokeStyle = '#6f645d'), (g.lineWidth = 3), g.strokeRect(w * x, h * 0.41, w * 0.23, h * 0.28), g.strokeRect(w * x, h * 0.73, w * 0.23, h * 0.2); }
function boarded(g, w, h) { ruinDoor(g, w, h), box(g, '#d8d6d0', w * 0.28, h * 0.4, w * 0.42, h * 0.3), box(g, '#eeece6', w * 0.44, h * 0.32, w * 0.24, h * 0.2), spray(g, w * 0.2, h * 0.45, w * 0.5, h * 0.25, 2, ['#8f2f2c'], 4); }
const base = (seed, blue) => (g, w, h) => { ground(g, w, h, '#b58f87'); const r = dice(seed); for (let k = 0; k < 14; k++) box(g, 'rgba(90,70,64,.16)', w * r(), h * r() * 0.5, 30 + 50 * r(), h * 0.5); box(g, '#a89c91', 0, h * 0.52, w, h * 0.05); if (blue) { box(g, '#2f5a94', w * 0.1, h * 0.55, w * 0.2, h * 0.42), (g.strokeStyle = '#a9bdd0'), (g.lineWidth = 2); for (let k = 0; k < 5; k++) g.strokeRect(w * (0.1 + 0.04 * k), h * (k % 2 ? 0.55 : 0.68), w * 0.04, h * 0.2); } spray(g, 0, 0, w, h, 20, ['#2a272a', '#2f8f78', '#b83038', '#4a4448', '#d9d4cc'], seed); };
const face = (f, wide, axes, doors) => ({
  boxes: [
    [f, 0, wide, 5.15, 5.5, 0, 0.4, STONE], [f, 0, wide, 14.6, 15, 0, 0.35, STONE], [f, 0, wide, 15, 15.5, 0, 0.6, STONE],
    ...axes.flatMap((u, k) => (doors.includes(k) ? [] : [[f, u - 1.55, u - 1.05, -0.8, 5.15, 0, 0.12, STONE], [f, u + 1.05, u + 1.55, -0.8, 5.15, 0, 0.12, STONE], [f, u - 1.05, u + 1.05, 2.05, 2.25, 0, 0.2, STONE]])),
    ...axes.flatMap((u) => [[f, u - 1.4, u - 0.95, 5.5, 14.6, 0, 0.16, STONE], [f, u + 0.95, u + 1.4, 5.5, 14.6, 0, 0.16, STONE], [f, u - 0.9, u + 0.9, 9.2, 9.45, 0, 0.12, STONE]]),
  ],
  boards: axes.flatMap((u, k) => [[f, u - 0.8, u + 0.8, 6.1, 9, 0.05, 'hole'], [f, u - 0.8, u + 0.8, 10.2, 13.6, 0.05, 'arch'], doors.includes(k) ? [f, u - 1, u + 1, 0, 4.9, 0.08, k === doors[0] ? 'boarded' : 'door'] : [f, u - 0.9, u + 0.9, 2.25, 4.7, 0.05, 'hole']]),
});
const east = face('E', 16.52, AXES, [1, 2]), south = face('S', 17.43, [2.2, 5.5, 8.7, 11.9, 15.2], []);
const ruin = {
  name: 'ioulianou-alkiviadou ruin', at: AT, seed: 17850, levels: 3, gf: 5.5, fh: 5.1, back: 0, first: 9, sun: false, paint: ROSE, slab: [0.2, STONE], worn: 0.45,
  ring: [[-22.5, -18.7, 2], [-15.3, -18.3, 2], [-15, -23.9, 0], [-4.8, -23.3, 1], [-5.7, -6.8, 1], [-23.1, -7.8, 0]],
  frames: { E: { wall: 3 }, S: { wall: 4 } },
  storeys: { 3: [[16.52, 'blind']], 4: [[17.43, 'blind']] },
  plain: [['E', 0, null, -0.8, 5.5, 0, ROSE, 0.45], ['S', 0, null, -0.8, 5.5, 0, ROSE, 0.45]],
  panes: [],
  boxes: [...east.boxes, ...south.boxes, ['S', 7.1, 10.3, 5.5, 5.7, 0, 1, STONE]],
  rails: [['S', 7.15, 10.25, 5.7, 0.9, 0.95, 'bars', 0x2f2b29]],
  boards: [...east.boards, ...south.boards, ['E', 0.05, 4.85, 0, 2.05, 0.03, 'base'], ['E', 9.75, 16.4, 0, 2.05, 0.03, 'base2'], ['S', 0.05, 8.6, 0, 2.05, 0.03, 'base2'], ['S', 8.65, 17.38, 0, 2.05, 0.03, 'base']],
  pictures: { hole: [110, 170, hole], arch: [100, 200, arch], door: [180, 420, ruinDoor], boarded: [180, 420, boarded], base: [480, 160, base(23, true)], base2: [480, 160, base(58, false)] },
  street: [['clear', 'E', 5, 1.4, 3, 'stuff'], ['bush', 'E', 2.4, 0.5, 0.35], ['bush', 'E', 7.3, 0.5, 0.3], ['bush', 'E', 11, 0.5, 0.3], ['mulberry', 'S', 13.5, 1.5, 0.5]],
};

function alnur(g, w, h) {
  ground(g, w, h, '#d9dadb'), box(g, '#1f49b0', 0, 0, w, h * 0.13), says(g, 'AL NUR', w * 0.22, h * 0.07, w * 0.3, 'slab', h * 0.12, '#f08a96'), says(g, 'Restaurant', w * 0.54, h * 0.07, w * 0.28, 'brush', h * 0.11, '#f08a96'); const dish = (x, y, r) => { (g.fillStyle = '#efe9da'), g.beginPath(), g.arc(x, y, r, 0, 7), g.fill(), (g.fillStyle = '#c1692c'), g.beginPath(), g.arc(x, y, r * 0.7, 0, 7), g.fill(); };
  for (let k = 0; k < 4; k++) dish(w * (0.76 + 0.065 * k), h * 0.065, h * 0.045);
  for (const x of [0, 0.485]) { box(g, '#2255bd', w * x, h * 0.14, w * 0.095, h * 0.84); for (let k = 0; k < 8; k++) box(g, '#e9d9b8', w * (x + 0.015), h * (0.17 + 0.1 * k), w * 0.065, h * 0.07), box(g, ['#c4642d', '#a5402a', '#d19a3c'][k % 3], w * (x + 0.025), h * (0.185 + 0.1 * k), w * 0.045, h * 0.04); }
  for (const [x, a] of [[0.11, 0.2], [0.325, 0.15], [0.595, 0.15], [0.76, 0.225]]) glass(g, w * x, h * 0.16, w * a, h * 0.8, '#41494c', '#15191b'); for (const [x, a] of [[0.11, 0.2], [0.325, 0.15], [0.76, 0.225]]) { box(g, '#21409c', w * x, h * 0.66, w * a, h * 0.27); for (let k = 0; k < 4; k++) dish(w * (x + a * (0.17 + 0.22 * k)), h * (k % 2 ? 0.74 : 0.84), h * 0.045); }
}
function butcher(g, w, h) { ground(g, w, h, '#1d1b1b'), box(g, '#2f8a43', 0, 0, w, h * 0.13), says(g, 'ΚΡΕΟΠΩΛΕΙΟ', w * 0.2, h * 0.07, w * 0.32, 'plain', h * 0.085, '#f4efe4'); for (const x of [0.02, 0.36, 0.68]) glass(g, w * x, h * 0.17, w * 0.3, h * 0.8, '#4a4038', '#1a1716'); goods(g, w * 0.04, h * 0.2, w * 0.27, h * 0.7, 36, ['#d8c9a4', '#b8533a', '#4f7f8f', '#e6e1d4'], 6), goods(g, w * 0.38, h * 0.25, w * 0.26, h * 0.62, 22, ['#c9a23c', '#eeeae0', '#7f2f2a'], 16), goods(g, w * 0.7, h * 0.4, w * 0.26, h * 0.5, 26, ['#b3262c', '#3a62a8', '#e6e1d4', '#d28a2c'], 26); for (const x of [0.33, 0.655]) box(g, '#b9b5ab', w * x, h * 0.14, w * 0.02, h * 0.86); }
const diner = {
  name: 'ioulianou-alkiviadou diner', at: AT, seed: 17860, levels: 6, gf: 5.4, fh: 3.05, back: 0, first: 1, sun: true, paint: 0xd5cfc2, slab: [0.36, 0xdcd3c6], worn: 0.2,
  flats: { rail: 'bars', iron: 0xd9d6cd, cloth: 0xc9ccca, stripes: false },
  ring: [[13.5, -19, 2], [35, -17.7, 0], [34.2, -3.3, 1], [12.7, -4.6, 0]],
  frames: { S: { wall: 2 } },
  storeys: { 2: [[0.6, 'blind'], [7.5, 'flats'], [14.5, 'flats'], [21.54, 'flats']] },
  plain: [['S', 0, 0.8, -0.8, 5.4, 0, 0xcfc4a4], ['S', 0.8, 6.9, -0.8, 5.4, 0, 0x59544d], ['S', 6.9, null, -0.8, 5.4, 0, 0x4c4742]],
  panes: [['S', 8.4, 9.9, 0, 2.6, 0.04, DOOR], ['S', 17.4, 21.1, 0.1, 2.9, 0.04, BIG, CLOTHES, 2]],
  boxes: [['S', 0.8, 6.7, 3.38, 3.68, 0, 0.7, 0xc9c3b7], ['S', 7, 10.1, 2.8, 3.3, 0, 0.75, 0xaaa193], ['S', 6.75, 7.05, -0.8, 3.3, 0, 0.12, 0xb3a996], ['S', 10.1, 10.4, -0.8, 5, 0, 0.12, 0x8d8578], ['S', 16.9, 17.25, -0.8, 5, 0, 0.12, 0x8d8578]],
  rails: [['S', 0.9, 6.6, 3.68, 0.85, 0.66, 'bars', 0x8f8c84]],
  cloths: [['S', 10.8, 16.7, 3.9, 1.6, 0.7, 0xb39c86], ['S', 17.2, 21.3, 3.9, 1.6, 0.7, 0xb39c86], ['S', 0.9, 7.2, 11.3, 1.6, 1.2, 0xd9dbd8]],
  boards: [['S', 0.5, 6.7, 0, 3.35, 0.05, 'alnur', 0.35], ['S', 10.45, 16.85, 0, 3.15, 0.05, 'butcher', 0.3], ['S', 1.6, 6.4, 3.75, 4.95, 0.04, 'dim'], ['S', 7.4, 10, 3.6, 4.9, 0.04, 'dim']],
  pictures: { alnur: [600, 324, alnur], butcher: [500, 246, butcher], dim: [200, 70, (g, w, h) => { ground(g, w, h, '#77726a'); for (let k = 0; k < 4; k++) glass(g, 3 + (w / 4) * k, 4, w / 4 - 6, h - 8, '#4c5250', '#1f2323'); }] },
  glows: [['S', 3.6, 1.2, 4, 2.6, 2, 1.2], ['S', 13.6, 1.2, 4, 2.4, 1.9, 1.2]],
  street: [...[0.9, 6.3, 11.4, 18.3].map((u) => ['mulberry', 'S', u, 1.4, 0.6]), ...[2.2, 4.3, 14.6].map((u) => ['bollard', 'S', u, 1.5])],
};

// The pictures are drawn at the size in which they were measured; all together they would be more than one corner may hold.
const LESS = 0.72;
const less = (house) => ({ ...house, pictures: Object.fromEntries(Object.entries(house.pictures).map(([name, [w, h, draw]]) => [name, [Math.round(w * LESS), Math.round(h * LESS), (g) => (g.scale(LESS, LESS), draw(g, w, h))]])) });

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '15_19': { 19686: less(beauty), 17860: less(diner) }, '14_19': { 17861: less(pink), 21339: less(cream), 17850: less(ruin) } };
