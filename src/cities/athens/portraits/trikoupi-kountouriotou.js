// Σπύρου Τρικούπη with Κουντουριώτου in Εξάρχεια. Measured on Mapillary 285431823800235, 863218645079016, 525663755953110, 353181546778131 and 1093955867857848 (April 2022).
// The theatre reaches 3.2 m further north than on the map: its door stands in the middle of the front and the third window would hang in the air otherwise.
// The house with the mural has two storeys, where the map has none and the game guessed seven.
import { BIG, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [21, -1456];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
/** Sprayed letters that nobody can read. */
const spray = (g, x, y, w, h, col, seed, thick = 4, n = 6) => {
  const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = thick), (g.lineCap = 'round'), (g.lineJoin = 'round');
  for (let k = 0; k < n; k++) { const a = x + (w * k) / n, b = w / n; g.beginPath(), g.moveTo(a + b * r() * 0.4, y + h * r()); for (let j = 0; j < 3; j++) g.quadraticCurveTo(a + b * r(), y + h * r(), a + b * (0.1 + 0.8 * r()), y + h * r()); g.stroke(); }
};
const lattice = (g, x, y, w, h, step, col, thick = 2) => { g.save(), g.beginPath(), g.rect(x, y, w, h), g.clip(), (g.strokeStyle = col), (g.lineWidth = thick), g.beginPath(); for (let k = -h; k < w; k += step) g.moveTo(x + k, y), g.lineTo(x + k + h, y + h), g.moveTo(x + k + h, y), g.lineTo(x + k, y + h); g.stroke(), g.restore(); };
const bars = (g, x, y, w, h, step, col, thick) => { (g.fillStyle = col); for (let k = 0; k <= w; k += step) g.fillRect(x + k, y, thick, h); };

const YELLOW = 0xf0d8a0, SALMON = 0xe7bfa2, MARBLE = 0xe9e6df;
function sash(g, w, h) {
  ground(g, w, h, '#ece8e0'), (g.strokeStyle = '#c9c4ba'), (g.lineWidth = 3), g.strokeRect(9, 9, w - 18, h);
  const x = w * 0.19, a = w * 0.62, y = h * 0.09, b = h * 0.87; (g.fillStyle = '#15191c'), g.fillRect(x, y, a, b);
  (g.fillStyle = '#8c8f8c'), g.fillRect(x + a * 0.48, y, 4, b), g.fillRect(x + a * 0.3, y + b * 0.24, a * 0.4, 4);
  for (const k of [0, 0.7]) { (g.fillStyle = '#3c454a'), g.fillRect(x + a * k, y, a * 0.3, b), (g.fillStyle = '#272e32'); for (let j = y + 6; j < y + b - 6; j += 6) g.fillRect(x + a * k + 5, j, a * 0.3 - 10, 2.5); }
}
function portal(g, w, h) {
  ground(g, w, h, '#dedbd4'); const m = w / 2.8; (g.fillStyle = '#b9b7b2'), g.fillRect(m * 0.28, m * 0.3, m * 0.06, h), g.fillRect(m * 2.46, m * 0.3, m * 0.06, h), g.fillRect(0, m * 1.62, w, m * 0.05);
  (g.fillStyle = '#efece6'), g.fillRect(m * 0.5, m * 1.2, m * 1.8, m * 0.4), (g.fillStyle = '#1c2327'), g.fillRect(m * 0.6, m * 0.38, m * 1.6, m * 0.76), lattice(g, m * 0.6, m * 0.38, m * 1.6, m * 0.76, 14, '#48545a');
  (g.fillStyle = '#1d2c40'), g.fillRect(m * 0.62, m * 1.67, m * 1.56, h); for (const k of [0.72, 1.46]) { (g.fillStyle = '#0d141c'), g.fillRect(m * k, m * 1.85, m * 0.62, m * 1.3), lattice(g, m * k, m * 1.85, m * 0.62, m * 1.3, 11, '#6d7d86'), (g.strokeStyle = '#33475d'), (g.lineWidth = 4), g.strokeRect(m * k, m * 3.4, m * 0.62, m * 1.1); }
  (g.fillStyle = '#0b1118'), g.fillRect(m * 1.39, m * 1.67, 3, h), (g.fillStyle = '#b79a54'), g.fillRect(m * 0.85, m * 3.24, m * 0.35, 5), g.fillRect(m * 1.6, m * 3.24, m * 0.35, 5);
}
const theatreName = (g, w, h) => { ground(g, w, h, '#efd7a0'), says(g, 'ΝΕΟ ΕΛΛΗΝΙΚΟ ΘΕΑΤΡΟ', w / 2, h / 2, w * 0.98, 'slab', h * 0.72, '#4b3a30'); };
const cornerTags = (g, w, h) => { ground(g, w, h, '#efd5a0'), spray(g, w * 0.15, h * 0.05, w * 0.32, h * 0.42, '#d2388f', 5, 5, 2), spray(g, w * 0.5, h * 0.02, w * 0.3, h * 0.2, '#79a08c', 8, 2, 4), spray(g, 4, h * 0.6, w * 0.6, h * 0.25, '#c3606a', 11, 3, 5), (g.fillStyle = '#d9532f'), g.fillRect(w * 0.66, h * 0.42, w * 0.3, h * 0.06), g.fillRect(w * 0.72, h * 0.52, w * 0.24, h * 0.08), g.fillRect(w * 0.7, h * 0.64, w * 0.26, h * 0.1); };
const sideTags = (g, w, h) => { ground(g, w, h, '#b9937c'), spray(g, w * 0.03, h * 0.3, w * 0.9, h * 0.28, '#26262a', 14, 5, 8), spray(g, w * 0.05, h * 0.64, w * 0.9, h * 0.26, '#26262a', 31, 5, 9), spray(g, w * 0.5, 4, w * 0.22, h * 0.3, '#26262a', 7, 3, 3); };
const grille = (g, w, h) => { ground(g, w, h, '#d9cfc6'), (g.fillStyle = '#191b1d'), g.fillRect(w * 0.08, h * 0.08, w * 0.84, h * 0.84), lattice(g, w * 0.08, h * 0.08, w * 0.84, h * 0.84, 10, '#59605f', 2); };
function stageDoor(g, w, h) {
  ground(g, w, h, '#e6e2da'), (g.fillStyle = '#a9aaa8'), g.fillRect(0, h * 0.62, w, h * 0.38); const x = w * 0.13, a = w * 0.74;
  (g.fillStyle = '#121315'), g.fillRect(x, h * 0.06, a, h), lattice(g, x + 6, h * 0.08, a - 12, h * 0.18, 13, '#45484a'); (g.strokeStyle = '#2f3336'), (g.lineWidth = 6), g.strokeRect(x + 4, h * 0.29, a / 2 - 6, h), g.strokeRect(x + a / 2 + 2, h * 0.29, a / 2 - 6, h);
  for (const k of [0.09, 0.57]) (g.fillStyle = '#23272a'), g.fillRect(x + a * k, h * 0.36, a * 0.34, h * 0.34), lattice(g, x + a * k, h * 0.36, a * 0.34, h * 0.34, 12, '#7b7a6c');
}
const notice = (g, w, h) => { ground(g, w, h, '#f1efea'), (g.strokeStyle = '#77736c'), (g.lineWidth = 4), g.strokeRect(2, 2, w - 4, h - 4), spray(g, w * 0.3, h * 0.3, w * 0.4, h * 0.25, '#d58a94', 9, 2, 2); };

const theatre = {
  name: 'trikoupi-kountouriotou theatre', at: AT, seed: 27603, levels: 2, gf: 6.4, fh: 6.9, back: 0, first: 9, paint: YELLOW, slab: [0.2, 0xe9e2d4],
  ring: [[3.1, -1.8, 1], [5.93, -15.94, 2], [20.4, -13, 0], [17.9, 1.2, 1]],
  frames: { W: { wall: 0 }, S: { wall: 3 } },
  storeys: { 0: [[14.42, 'blind']], 1: [[14.77, 'blind']], 3: [[15.1, 'blind']] },
  plain: [['W', 0, null, -0.8, 6.4, 0, YELLOW], ['S', 0, null, -0.8, 6.4, 0, SALMON]],
  panes: [],
  boxes: [
    ['W', 0, 14.4, -0.8, 0.25, 0, 0.06, 0xb9b4a9], ['S', 0, 15.08, -0.8, 0.4, 0, 0.06, 0xb9b0a6],
    ['W', 0, 14.4, 6.5, 6.9, 0, 0.14, 0xf0e3c4], ['S', 0, 15.08, 6.5, 6.9, 0, 0.14, 0xefdcc8],
    ['W', -0.1, 14.45, 11.9, 12.2, 0, 0.25, 0xf0e6cf], ['W', -0.2, 14.8, 12.2, 12.6, 0, 0.5, 0xefe5d0], ['S', -0.1, 15.08, 11.9, 12.2, 0, 0.25, 0xefe2d0], ['S', -0.2, 15.08, 12.21, 12.59, 0, 0.5, 0xefe2d0],
    ['W', -0.05, 14.5, 13.3, 13.5, -0.3, 0.16, 0x9c4f3a], ['S', -0.05, 15.08, 13.31, 13.49, -0.3, 0.16, 0x9c4f3a],
    ...[2.87, 11.24].flatMap((u) => [['W', u - 1.1, u + 1.1, 5, 5.22, 0, 0.28, 0xe5d8bc], ['W', u - 1.1, u + 1.1, 1.05, 1.2, 0, 0.62, MARBLE], ['W', u - 0.6, u + 0.6, 0, 1.03, 0, 0.08, 0x22344d], ['W', u - 1.15, u + 1.15, 11.1, 11.35, 0, 0.3, 0xeadfc6]]),
    ['W', 5.75, 8.15, 5, 5.22, 0, 0.3, 0xe5d8bc], ['W', 5.9, 8, 11.1, 11.35, 0, 0.3, 0xeadfc6], ['W', 5.5, 8.4, 7.05, 7.25, 0, 1.05, MARBLE],
    ...[2.08, 6.6, 11.1].flatMap((u) => [['S', u - 1.15, u + 1.15, 5.72, 5.95, 0, 0.28, 0xe6c9b2], ['S', u - 1.15, u + 1.15, 11.1, 11.35, 0, 0.3, 0xe9d6c4]]).filter((_, k) => k !== 4),
    ['S', 1.1, 3.1, 2.75, 2.9, 0, 0.16, MARBLE], ['S', 5.6, 7.6, 2.75, 2.9, 0, 0.16, MARBLE], ['S', 9.9, 13.7, 4.5, 4.62, 0, 1.2, 0x3a3a38], ['S', 0.45, 0.57, 0, 12, 0, 0.12, 0xdcb79c],
  ],
  rails: [...[2.87, 11.24].map((u) => ['W', u - 1.08, u + 1.08, 1.2, 1.1, 0.58, 'ornate', 0x2a2b2c]), ['W', 5.55, 8.35, 7.25, 1.05, 1, 'ornate', 0x2a2b2c], ['W', 8.2, 10.1, -0.1, 0.8, 0.85, 'bars', 0x8a8c8a], ['W', 12, 14, -0.1, 0.8, 0.85, 'bars', 0x8a8c8a]],
  cloths: [['W', 6, 7.9, 10.9, 0.9, 0.5, 0xe6c9a8]],
  boards: [
    ['W', 1.9, 3.84, 1.2, 5, 0.05, 'tk sash'], ['W', 10.27, 12.21, 1.2, 5, 0.05, 'tk sash'], ['W', 5.53, 8.33, 0, 4.98, 0.06, 'tk portal'], ['W', 5.05, 8.95, 5.55, 6.02, 0.07, 'tk name'],
    ['W', 1.9, 3.84, 7.8, 11.08, 0.05, 'tk sash'], ['W', 10.27, 12.21, 7.8, 11.08, 0.05, 'tk sash'], ['W', 5.98, 7.92, 7.26, 11.08, 0.05, 'tk sash'],
    ['W', 3.9, 5, 0.6, 1.95, 0.08, 'tk notice'], ['W', 8.6, 9.75, 0.6, 1.95, 0.08, 'tk notice'], ['W', 12.35, 14.3, 0.3, 1.9, 0.05, 'tk tags'],
    ['S', 1.1, 3.05, 2.9, 5.7, 0.05, 'tk sash'], ['S', 5.6, 7.6, 2.9, 5.7, 0.05, 'tk sash'], ['S', 2.95, 5.45, 0.9, 2.3, 0.04, 'tk side'], ['S', 1.15, 2.6, 0.45, 1.85, 0.07, 'tk grille'], ['S', 5.8, 7.4, 0.55, 1.7, 0.07, 'tk grille'],
    ...[2.08, 6.6, 11.1].map((u) => ['S', u - 0.97, u + 0.97, 7.8, 11.08, 0.05, 'tk sash']), ['S', 10.3, 13.3, 0, 4.2, 0.07, 'tk stage'],
  ],
  pictures: { 'tk sash': [176, 290, sash], 'tk portal': [266, 474, portal], 'tk name': [440, 53, theatreName], 'tk tags': [214, 176, cornerTags], 'tk notice': [90, 106, notice], 'tk side': [275, 154, sideTags], 'tk grille': [130, 120, grille], 'tk stage': [225, 315, stageDoor] },
};

const PINK = 0xe2c0b6, BAND = 0xe3d0c2, RUST = 0x946a52;
function cage(g, w, h) {
  ground(g, w, h, '#23201f'); const r = dice(9); for (let k = 0; k < 26; k++) (g.fillStyle = ['#6b6661', '#8d8a86', '#5a2e2c', '#39444c'][k % 4]), g.fillRect(w * r(), h * (0.1 + 0.6 * r()), 8 + 22 * r(), h * 0.25 * r() + 10);
  bars(g, 0, 0, w, h, 9, '#5e4641', 4), (g.fillStyle = '#5e4641'); for (const y of [0, 0.3, 0.62, 0.95]) g.fillRect(0, h * y, w, 5);
}
function garage(g, w, h) {
  ground(g, w, h, '#b9b3b2'); const m = w / 5.6; (g.fillStyle = '#17191c'), g.fillRect(0, h * 0.24, m * 2.6, h * 0.72), spray(g, m * 0.1, h * 0.3, m * 2.4, h * 0.56, '#8fc3d3', 17, 6, 5), spray(g, m * 0.4, h * 0.05, m * 2, h * 0.12, '#dcd8d6', 4, 3, 6);
  (g.fillStyle = '#41474a'), g.fillRect(m * 3, h * 0.14, m * 1.25, h), bars(g, m * 3.04, h * 0.16, m * 1.14, h, 13, '#a9b6b8', 6), (g.fillStyle = '#a9b6b8'), g.fillRect(m * 3, h * 0.5, m * 1.25, 5);
  (g.fillStyle = '#d9d2d0'), g.fillRect(m * 4.6, 0, m, h), spray(g, m * 4.75, h * 0.2, m * 0.6, h * 0.5, '#1d1d20', 41, 6, 2), spray(g, m * 4.7, h * 0.78, m * 0.7, h * 0.14, '#d8517b', 6, 4, 3), spray(g, m * 2.65, h * 0.4, m * 0.3, h * 0.5, '#c03350', 12, 2, 2);
}
const lintel = (g, w, h) => { ground(g, w, h, '#e6c5bd'), spray(g, w * 0.1, 4, w * 0.36, h - 8, '#66605f', 23, 3, 6), spray(g, w * 0.5, 5, w * 0.34, h - 10, '#6d679d', 29, 3, 7); };
const foot = (g, w, h) => { ground(g, w, h, '#ddd3cb'), (g.fillStyle = '#2b2a2b'), g.fillRect(w * 0.03, h * 0.5, w * 0.94, h * 0.42), bars(g, w * 0.03, h * 0.5, w * 0.94, h * 0.42, 8, '#8b8580', 3), spray(g, w * 0.05, 4, w * 0.35, h * 0.34, '#2b2b30', 37, 3, 8), spray(g, w * 0.5, 4, w * 0.4, h * 0.34, '#3f3a86', 43, 4, 8); };
const post = (g, w, h) => { ground(g, w, h, '#d9b9b0'), spray(g, 6, h * 0.12, w - 12, h * 0.1, '#222226', 3, 4, 3), spray(g, 6, h * 0.32, w - 12, h * 0.28, '#d0429b', 13, 5, 2), spray(g, 6, h * 0.66, w - 12, h * 0.1, '#4a4390', 19, 3, 3), spray(g, 8, h * 0.8, w - 16, h * 0.12, '#79d24a', 25, 7, 2); };
const fenced = (g, w, h) => { ground(g, w, h, '#33302e'), (g.fillStyle = '#1b1c1e'), g.fillRect(w * 0.04, h * 0.06, w * 0.92, h * 0.9), (g.fillStyle = 'rgba(190,200,200,.12)'), g.fillRect(w * 0.1, h * 0.1, w * 0.3, h * 0.35), bars(g, w * 0.04, h * 0.4, w * 0.92, h * 0.56, 10, '#5c4d49', 4), (g.fillStyle = '#5c4d49'), g.fillRect(w * 0.04, h * 0.4, w * 0.92, 5), g.fillRect(w * 0.04, h * 0.7, w * 0.92, 5), spray(g, w * 0.5, h * 0.12, w * 0.4, h * 0.16, '#b23a3c', 15, 4, 4); };

const up = (k) => 4.4 + 3.05 * k;
const arcade = {
  name: 'trikoupi-kountouriotou arcade', at: AT, seed: 13030, levels: 7, gf: 4.4, fh: 3.05, back: 0, first: 1, sun: true, paint: RUST, slab: [0.5, BAND], flats: { rail: 'glass', iron: 0xb4bab5, cloth: 0x2c5140, stripes: false },
  ring: [[1.4, -34.7, 1], [-4.3, -5.2, 1], [-20.1, -8.3, 0], [-17.6, -21.4, 2], [-12.7, -20.4, 2], [-11.8, -24.9, 2], [-17.5, -26, 0], [-16.8, -29.7, 2], [-13.6, -29.1, 2], [-12, -37.3, 0]],
  frames: { T: { wall: 0 }, K: { wall: 1 }, A: { wall: 0, from: [0, -3.3], to: [30.03, -3.3] }, end: { wall: 0, from: [30.03, -3.3], to: [30.03, 0] } },
  storeys: { 0: [[0.3, 'blind'], [10, 'flats'], [20, 'flats'], [29.8, 'flats'], [30.05, 'blind']], 1: [[0.3, 'blind'], [6, 'flats'], [12.7, 'blind'], [16.11, 'flats']] },
  plain: [['K', 0, 12.81, -0.8, 4.4, 0, 0xcfb7ae], ['A', 0, null, -0.8, 4.4, 0, 0x8a7e74], ['end', 0, null, -0.8, 4.4, 0, 0xb5a99c]],
  panes: [['K', 6.2, 12.5, 4.75, 7.1, 0.04, BIG, OFFICE, 5], ...[1, 2, 3, 4, 5].map((k) => ['K', 6.6, 12.3, up(k) + 0.1, up(k) + 2.4, 0.04, WINDOW, 0, 2, k + 1]), ...[6.2, 16.4, 21.6].map((u) => ['A', u, u + 3.8, 0.3, 3.2, 0.05, SHOP, SMALL]), ['A', 11.4, 13.2, 0, 2.7, 0.05, DOOR]],
  boxes: [
    ...[0, 4.9, 9.8, 14.7, 19.6, 24.5, 29.35].map((u) => ['T', u, u + 0.65, -0.8, 4.4, -0.6, 0, u ? 0xc9bdae : 0xd8d0c4]), ['T', 0, 30.03, 3.95, 4.4, -0.35, 0, BAND], ['K', 12.81, 16.1, 3.96, 4.39, -0.35, 0, BAND],
    ['K', 12.2, 12.81, -0.8, 4.4, -0.6, 0.06, 0xd9b9b0], ['K', 5.7, 12.2, 3.35, 3.95, 0, 0.3, PINK], ['K', 10.6, 11.7, 3.4, 4.2, 0.3, 0.8, 0xd3d2cc],
    ...[1, 2, 3, 4, 5].flatMap((k) => [['K', 6, 12.7, up(k) - 0.45, up(k) + 0.05, 0, 1.2, BAND]]),
  ],
  floors: [['T', [[0, 0], [30.03, 0], [30.03, -3.35], [0, -3.35]], 4.38, false, 0xa79a8c]],
  rails: [1, 2, 3, 4, 5].map((k) => ['K', 6, 12.7, up(k) + 0.05, 0.95, 1.15, 'glass', 0xb4bab5]),
  cloths: [['T', 1, 9.6, up(1) - 0.55, 0.9, 1.1, 0x2c5140], ['T', 10.4, 19.6, up(2) - 0.55, 0.9, 1.1, 0x2f5a46], ['T', 1, 9.6, up(3) - 0.55, 0.9, 1.1, 0x2c5140], ['K', 6.3, 12.4, up(2) - 0.55, 0.9, 1, 0x2c5140]],
  hedges: [['T', 13, 16, up(1) + 0.4, 1.2]],
  boards: [['K', 5.75, 12.15, 1.15, 3.33, 0.08, 'tk cage'], ['K', 0.05, 5.6, 0, 3.4, 0.05, 'tk garage'], ['K', 5.75, 10.5, 3.4, 3.9, 0.33, 'tk lintel'], ['K', 5.75, 12.15, 0, 1.12, 0.1, 'tk foot'], ['K', 12.24, 12.78, 0, 3.6, 0.09, 'tk post'],
    ...[0.6, 25.7].map((u) => ['A', u, u + 4, 0, 3.4, 0.06, 'tk fenced']), ['T', 4.95, 5.5, 1.1, 1.9, 0.03, 'tk bill']],
  pictures: { 'tk cage': [500, 170, cage], 'tk garage': [500, 306, garage], 'tk lintel': [430, 45, lintel], 'tk foot': [512, 90, foot], 'tk post': [60, 380, post], 'tk fenced': [280, 238, fenced], 'tk bill': [50, 72, (g, w, h) => { ground(g, w, h, '#ead22f'), spray(g, 8, 8, w - 16, h * 0.7, '#4a4520', 5, 2, 3); }] },
  street: [['bush', 'T', 0.6, 0.7, 0.85]],
};

const BUFF = 0xc9b59b, PALE = 0xe6ded0;
function shutters(g, w, h) {
  ground(g, w, h, '#5d4634'), (g.fillStyle = '#463325'); for (let y = 4; y < h; y += 7) g.fillRect(0, y, w, 2.5);
  (g.fillStyle = '#d8c63a'), g.fillRect(0, 0, w, h * 0.17), spray(g, 8, 5, w - 16, h * 0.12, '#24402f', 33, 5, 9), (g.fillStyle = '#8d8073'), g.fillRect(w * 0.48, h * 0.17, w * 0.04, h), spray(g, w * 0.06, h * 0.5, w * 0.36, h * 0.36, '#c0398a', 27, 5, 4), spray(g, w * 0.58, h * 0.45, w * 0.34, h * 0.3, '#d9d3c4', 39, 4, 5);
}
const metal = (g, w, h) => { ground(g, w, h, '#4b4643'), (g.fillStyle = '#2a2a2b'), g.fillRect(w * 0.05, h * 0.3, w * 0.9, h * 0.66), bars(g, w * 0.05, h * 0.5, w * 0.9, h * 0.46, 13, '#8a8782', 3), spray(g, w * 0.08, h * 0.06, w * 0.5, h * 0.14, '#c9c6c0', 45, 4, 6), spray(g, w * 0.1, h * 0.32, w * 0.5, h * 0.12, '#d3bc35', 47, 4, 5), spray(g, w * 0.66, h * 0.6, w * 0.26, h * 0.2, '#ded9cf', 51, 4, 3); };
const bills = (g, w, h) => { ground(g, w, h, '#cfc6b8'); const r = dice(77); for (let k = 0; k < 12; k++) (g.fillStyle = ['#e0c73b', '#efece4', '#d8598a', '#8f8a82'][k % 4]), g.fillRect(4 + 14 * r(), h * (0.06 + 0.075 * k), w * 0.65, h * 0.06); };
const south = {
  name: 'trikoupi-kountouriotou south', at: AT, seed: 17435, levels: 6, gf: 5.1, fh: 3, back: 1, first: 1, sun: true, paint: BUFF, slab: [0.25, PALE], flats: { rail: 'bars', iron: 0xe4e2dc, cloth: 0x6f93a8, stripes: false },
  ring: [[7.1, 3.2, 1], [23.2, 6.3, 0], [21, 17.5, 2], [14.9, 16.3, 2], [14, 21.2, 0], [0.6, 18.6, 1], [3.2, 5.6, 1], [6.5, 6.2, 1]],
  frames: { N: { wall: 0 }, P: { wall: 5 }, Q: { wall: 6 }, R: { wall: 7 }, A: { wall: 5, from: [0, -3.4], to: [13.27, -3.4] }, end: { wall: 5, from: [13.27, -3.4], to: [13.27, 0] }, fence: { wall: 5, from: [2.2, 3.4], to: [2.2, 9.4] } },
  storeys: { 0: [[0.3, 'blind'], [8.2, 'flats'], [16.4, 'flats']], 5: [[2.4, 'flats'], [7.8, 'flats'], [13.31, 'flats']], 6: [[3.42, 'flats']], 7: [[3.12, 'blind']] },
  plain: [['N', 0, null, -0.8, 5.1, 0, 0xb9a48b], ['R', 0, null, -0.8, 5.1, 0, 0xa99a88], ['A', 0, null, -0.8, 5.1, 0, 0x6f665e], ['end', 0, null, -0.8, 5.1, 0, 0x9b8d7d]],
  panes: [['A', 0.4, 2.8, 0, 2.8, 0.05, DOOR], ['A', 10.2, 12.8, 0.4, 3, 0.05, SHOP, SMALL]],
  boxes: [
    ...[0, 2.7, 6.4, 10, 12.7].flatMap((u) => [['P', u, u + 0.6, -0.8, 5.1, -0.6, 0, 0xb5a797], ['P', u + 0.02, u + 0.58, -0.8, 3.7, 0, 0.05, 0xe5e0d6]]), ['P', 0, 13.27, 4.65, 5.1, -0.4, 0, BUFF], ['Q', 0, 3.4, 4.66, 5.09, -0.4, 0, BUFF],
    ['N', 0, 0.5, -0.8, 5.1, 0, 0.12, 0xb7a58f], ['N', 7.8, 8.4, -0.8, 5.1, 0, 0.12, 0xb7a58f], ['N', 15.7, 16.3, -0.8, 5.1, 0, 0.12, 0xb7a58f],
  ],
  floors: [['P', [[0, 0], [13.31, 0], [13.31, -3.45], [0, -3.45]], 5.08, false, 0x9c8e7c]],
  rails: [['fence', 0, 6, -0.8, 2.4, 0, 'bars', 0xa9adad]],
  cloths: [['P', 2.5, 7.6, 10.7, 1.6, 1.2, 0x5f8dab], ['P', 2.5, 7.6, 7.75, 1.6, 1.2, 0x7e909a], ['P', 8, 13, 10.7, 1.4, 0.4, 0x4f7896], ['P', 8, 13, 13.7, 1.5, 0.5, 0xd8d0bd], ['P', 2.5, 7.6, 13.7, 1.5, 0.4, 0xcfc7b6]],
  boards: [['N', 0.8, 7.6, 0, 3.7, 0.06, 'tk shutters'], ['N', 8.7, 15.5, 0, 3.7, 0.06, 'tk shutters'], ['R', 0.1, 3, 0, 3.6, 0.06, 'tk metal'], ['A', 3.4, 6.2, 0, 3.4, 0.06, 'tk metal'], ['A', 6.8, 9.8, 0, 3.4, 0.06, 'tk metal'], ['N', 15.74, 16.26, 0.2, 2.6, 0.15, 'tk bills'], ['P', 2.75, 3.25, 0.2, 2.6, 0.08, 'tk bills']],
  pictures: { 'tk shutters': [440, 240, shutters], 'tk metal': [260, 300, metal], 'tk bills': [50, 230, bills] },
  street: [['mulberry', 'P', 1, 1.65, 1.1], ['mulberry', 'P', 4, 7.6, 1.2], ['mulberry', 'P', 3.8, 10.4, 1.2], ['mulberry', 'P', 3.5, 13.2, 1.1], ['bush', 'P', 3, 6, 0.8], ['bush', 'P', 3, 12, 0.7]],
};

const OCHRE = 0xc9a877;
function mural(g, w, h) {
  ground(g, w, h, '#6d5260'); const r = dice(61);
  const shards = (x, a, cols, n) => { for (let k = 0; k < n; k++) { const p = x + a * r(), q = h * (0.1 + 0.6 * r()); (g.fillStyle = cols[k % cols.length]), g.beginPath(), g.moveTo(p, q), g.lineTo(p + 12 + 26 * r(), q - 14 + 20 * r()), g.lineTo(p + 8 + 24 * r(), q + 30 + 40 * r()), g.lineTo(p - 10 * r(), q + 22 + 20 * r()), g.fill(); } };
  shards(0, w * 0.52, ['#7d4a80', '#b8923e', '#4f748c', '#a24a56', '#c9b792', '#8a5a34'], 90), spray(g, w * 0.01, h * 0.12, w * 0.5, h * 0.74, '#2b2030', 65, 5, 9), spray(g, w * 0.03, h * 0.2, w * 0.48, h * 0.6, '#d3c39c', 67, 2, 9);
  shards(w * 0.52, w * 0.1, ['#4a9494', '#c96a30'], 14), shards(w * 0.62, w * 0.14, ['#dcc42c', '#e6d350', '#c9ab20'], 30), spray(g, w * 0.62, h * 0.12, w * 0.17, h * 0.7, '#2a2618', 69, 6, 2);
  (g.fillStyle = '#a92c31'), g.fillRect(w * 0.8, h * 0.1, w * 0.2, h * 0.8), spray(g, w * 0.82, h * 0.25, w * 0.16, h * 0.5, '#d9a79a', 63, 3, 3);
}
/** Tall black strokes with a roller, as on that wall; they give no word. */
const roller = (g, w, h) => { ground(g, w, h, '#c3a274'), (g.fillStyle = '#26221f'); const r = dice(71); for (let k = 0; k < 9; k++) { if (k === 2) continue; const x = (w * (k + 0.1)) / 9, b = w / 12; g.fillRect(x, h * 0.1, 7, h * 0.8), g.fillRect(x, h * (0.1 + 0.3 * r()), b, 8), g.fillRect(x + b - 7, h * 0.15, 7, h * (0.35 + 0.4 * r())), r() > 0.4 && g.fillRect(x, h * 0.8, b, 8); } };
const shops = (g, w, h) => { ground(g, w, h, '#b99a63'); for (let k = 0; k < 5; k++) { const x = (w * (k + 0.1)) / 5, a = w * 0.16; (g.fillStyle = ['#6d6a62', '#4f6d52', '#3a3b3c', '#7c5a3a', '#5e6264'][k]), g.fillRect(x, h * 0.24, a, h * 0.74), (g.fillStyle = 'rgba(0,0,0,.25)'); for (let y = h * 0.28; y < h * 0.96; y += 7) g.fillRect(x, y, a, 2.5); (g.fillStyle = ['#d5b52f', '#3f8a5a', '#d5b52f', '#a3402f', '#d9cfb8'][k]), g.fillRect(x, h * 0.08, a, h * 0.12), spray(g, x + 4, h * 0.45, a - 8, h * 0.3, ['#c23f6c', '#e6e0d2', '#7fb6c2', '#e6e0d2', '#2a2a2c'][k], 80 + k, 4, 3); } };
const painted = {
  name: 'trikoupi-kountouriotou mural', at: AT, seed: 17763, levels: 2, gf: 4.1, fh: 3.7, back: 0, first: 1, paint: OCHRE, slab: [0.22, 0xbfae92], flats: { rail: 'bars', iron: 0x5b5a56, cloth: false }, worn: 0.35,
  ring: [[-37.9, -5.9, 1], [-21.4, -2.8, 1], [-23.4, 7.6, 2], [-29.7, 6.4, 1], [-30.5, 10.6, 0], [-40.7, 8.6, 1]],
  frames: { F: { wall: 0 }, M: { wall: 1 } },
  storeys: { 0: [[1, 'blind'], [8.4, 'flats'], [16.82, 'flats']], 1: [[10.6, 'blind']] },
  plain: [['F', 0, null, -0.8, 4.1, 0, OCHRE], ['M', 0, null, -0.8, 4.1, 0, 0xb89b75]],
  panes: [],
  boxes: [['M', 0, 10.58, 7.7, 7.9, -0.2, 0.08, 0xa8906c], ['F', 0, 16.8, 7.71, 7.89, -0.2, 0.3, 0xa8906c]],
  boards: [['M', 0.1, 10.5, 0.1, 3.9, 0.05, 'tk mural'], ['M', 0.6, 10.2, 4.9, 6.6, 0.05, 'tk roller'], ['F', 0.4, 16.4, 0, 3.7, 0.05, 'tk shops']],
  pictures: { 'tk mural': [520, 190, mural], 'tk roller': [400, 71, roller], 'tk shops': [560, 130, shops] },
};

const STEEL = 0x5f5a58, PANEL = 0xd6d2cb;
function glassFoot(g, w, h) {
  ground(g, w, h, '#4d4a49'), (g.fillStyle = '#8b938f'), g.fillRect(6, h * 0.04, w - 12, h * 0.3), (g.fillStyle = '#67716f'), g.fillRect(6, h * 0.37, w - 12, h * 0.31), (g.fillStyle = 'rgba(225,232,228,.25)'), g.fillRect(w * 0.2, h * 0.04, w * 0.25, h * 0.64), spray(g, w * 0.15, h * 0.42, w * 0.6, h * 0.16, '#c9b94c', 91, 3, 3);
  (g.fillStyle = '#7f7168'), g.fillRect(6, h * 0.7, w - 12, h * 0.3), bars(g, 10, h * 0.71, w - 24, h * 0.29, 13, '#b3a79c', 4);
}
const office = {
  name: 'trikoupi-kountouriotou office', at: AT, seed: 13042, levels: 8, gf: 5, fh: 2.97, back: 0, first: 9, paint: PANEL, slab: [0.2, 0xb8b2aa],
  ring: [[-20.1, -8.3, 1], [-37.1, -11.6, 1], [-34.5, -25.1, 0], [-23.2, -22.9, 2], [-23.9, -19.2, 2], [-18.2, -18.1, 0]],
  frames: { O: { wall: 0 }, W: { wall: 1 } },
  storeys: { 0: [[17.35, 'blind']] },
  plain: [['O', 0, 4.6, -0.8, 5, 0, 0xc9ad8c], ['O', 4.6, null, -0.8, 5, 0, STEEL], ['W', 0, null, -0.8, 5, 0, 0xc4b8a8]],
  panes: [['O', 0.4, 2.4, 0, 2.8, 0.05, DOOR], ...[0, 1, 2, 3, 4, 5, 6].map((k) => ['O', 0.15, 17.1, 5.95 + 2.97 * k, 7.7 + 2.97 * k, 0.04, BIG, OFFICE, 10])],
  boxes: [
    ['O', 4.4, 5.1, -0.8, 5, 0, 0.12, 0xe6e1d8], ['O', 0, 4.8, 3.6, 4.1, 0, 1.2, 0xd2c5b2], ['O', 0, 17.25, 5, 5.35, 0, 0.3, STEEL],
    ...Array.from({ length: 11 }, (_, k) => ['O', 0.05 + 1.71 * k, 0.17 + 1.71 * k, 5, 25.8, 0, 0.42, STEEL]), ...[1, 2, 3, 4, 5, 6].map((k) => ['O', 0.05, 17.25, 5.1 + 2.97 * k, 5.45 + 2.97 * k, 0, 0.2, 0x8a7f78]),
  ],
  boards: [0, 1, 2, 3, 4].map((k) => ['O', 5.15 + 2.42 * k, 7.5 + 2.42 * k, 0, 4.9, 0.06, 'tk glass']),
  pictures: { 'tk glass': [170, 350, glassFoot] },
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '18_21': { 27603: theatre, 13030: arcade, 17435: south }, '17_21': { 17763: painted, 13042: office } };
