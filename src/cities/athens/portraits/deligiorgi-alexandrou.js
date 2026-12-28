// Δεληγιώργη with Μεγάλου Αλεξάνδρου in Μεταξουργείο. Measured on Mapillary 517893846446636, 284826683724597, 1573686449666933, 1108820413014763, 5034073346662212, 472428001305004,
// 727249601769759, 367402372093405, 385869466750402 and 1190646358431478 (April 2022). See src/world/portrait.js for what the numbers are.
// The bank's corner is cut off although the map draws it sharp; the unfinished block's walls lie 1.6 m behind its frame, so that columns and floors stand free as they do there.
import { BIG, DOOR, OFFICE, SMALL, WINDOW, film, ground, plate, says } from './draw.js';

const AT = [-1121, -1061];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const STONE = 0xc6bdae, BAND = 0xa9a196, COLUMN = 0xd0c8ba;
const up = [1, 2, 3, 4, 5].map((k) => 5.4 + 3.1 * k);

function food(g, w, h) {
  ground(g, w, h, '#2a1a14'); const r = dice(9), n = Math.max(1, Math.round(w / 50)), b = w / n;
  for (let y = b / 2; y < h; y += b * 0.8) for (let k = 0; k < n; k++) {
    const x = b * (k + 0.5); (g.fillStyle = '#e9e4da'), g.beginPath(), g.ellipse(x, y, b * 0.42, b * 0.31, 0, 0, 7), g.fill();
    for (let i = 0; i < 6; i++) (g.fillStyle = ['#b5522a', '#d99a3a', '#7d9a3c', '#a32f22'][(r() * 4) | 0]), g.beginPath(), g.arc(x + b * 0.4 * (r() - 0.5), y + b * 0.25 * (r() - 0.5), b * 0.1, 0, 7), g.fill();
  }
}
function market(g, w, h) {
  ground(g, w, h, '#201d1c'); const r = dice(5);
  for (let y = h * 0.34; y < h * 0.93; y += h * 0.1) for (let x = 6; x < w - 8; x += 9) (g.fillStyle = ['#a33a2c', '#c9a13f', '#4d7f98', '#d8d4c8', '#5b7f4a'][(r() * 5) | 0]), g.fillRect(x, y, 7, h * 0.065);
  (g.fillStyle = '#17181a'), g.fillRect(w * 0.42, h * 0.34, w * 0.24, h * 0.66), (g.fillStyle = '#ddd6c9'), g.fillRect(0, 0, w, h * 0.17), (g.fillStyle = '#e8e2d6'), g.fillRect(0, h * 0.2, w, h * 0.1);
  says(g, 'DAILY FOOD MARKET', w / 2, h * 0.25, w * 0.9, 'plain', h * 0.07, '#b8322a'); (g.fillStyle = '#7e4a40'); for (let k = 0; k < 9; k++) g.fillRect(w * (0.08 + 0.095 * k), h * 0.06, w * 0.07, h * 0.05);
}
function atm(g, w, h) {
  ground(g, w, h, '#59605f'), (g.fillStyle = '#b5261f'), g.fillRect(0, h * 0.27, w * 0.3, h * 0.73), (g.fillStyle = '#23272b'), g.fillRect(w * 0.06, h * 0.45, w * 0.18, h * 0.17), (g.fillStyle = '#c9ccca'), g.fillRect(w * 0.06, h * 0.68, w * 0.18, h * 0.05);
  (g.fillStyle = '#c6c9c4'), g.fillRect(w * 0.34, h * 0.24, w * 0.6, h * 0.5), (g.fillStyle = '#8f9da0'), g.fillRect(w * 0.38, h * 0.38, w * 0.52, h * 0.33), (g.fillStyle = '#6f7776'), g.fillRect(w * 0.4, h * 0.28, w * 0.36, h * 0.025);
}
function grille(g, w, h) {
  ground(g, w, h, '#1b1a1b'), (g.fillStyle = '#d3ccbd'), g.fillRect(0, 0, w, h * 0.2), (g.fillStyle = '#4a5663'); for (let k = 0; k < 7; k++) g.fillRect(w * (0.06 + 0.13 * k), h * 0.05, w * 0.1, h * 0.05), g.fillRect(w * (0.06 + 0.1 * k), h * 0.13, w * 0.07, h * 0.025);
  (g.fillStyle = '#0c0d10'); for (let x = 4; x < w; x += 12) g.fillRect(x, h * 0.42, 4, h * 0.58); g.fillRect(0, h * 0.47, w, 6), g.fillRect(0, h * 0.93, w, 6);
  (g.fillStyle = '#b9b3a6'), g.fillRect(w * 0.3, h * 0.2, w * 0.04, h * 0.8), g.fillRect(w * 0.66, h * 0.2, w * 0.04, h * 0.8);
}
function plans(g, w, h) {
  ground(g, w, h, '#26282b'); const b = w / 4;
  for (let k = 0; k < 4; k++) for (let j = 0; j < 2; j++) {
    const x = b * k + 4, y = (h / 2) * j + 4; (g.fillStyle = '#e2e0d8'), g.fillRect(x, y, b - 8, h / 2 - 8), (g.fillStyle = '#4b4d50');
    for (let i = 0; i < 5; i++) g.fillRect(x + b * 0.25, y + h * (0.08 + 0.06 * i), b * (0.2 + 0.07 * ((i * 3 + k + j) % 4)), 3); if (k) g.fillRect(x + b * 0.36, y + h * 0.05, b * 0.15, h * 0.33);
  }
}

const bank = {
  name: 'deligiorgi-alexandrou bank', at: AT, seed: 14983, levels: 7, gf: 5.4, fh: 3.1, back: 0, first: 9, paint: STONE, slab: [0.2, BAND], worn: 0.25,
  ring: [[-20.8, 16.8, 1], [-4.1, 7.4, 1], [1.6, 10.8, 1], [17.5, 38.8, 0], [0.1, 48.5, 2], [-9.7, 31, 2], [-2.3, 26.9, 2], [-4.4, 23.3, 2], [-14.1, 28.7, 0]],
  frames: { S: { wall: 0 }, K: { wall: 1 }, D: { wall: 2 }, AS: { wall: 0, from: [1.5, -2.6], to: [19.16, -2.6] }, AK: { wall: 1, from: [0.69, -2.6], to: [5.14, -2.6] }, AD: { wall: 2, from: [0, -2.6], to: [31.5, -2.6] },
    e0: { wall: 0, from: [19.16, -2.6], to: [19.16, 0] }, e1: { wall: 2, from: [0, 0], to: [0, -2.6] } },
  storeys: { 0: [[19.16, 'blind']], 1: [[6.64, 'blind']], 2: [[32.2, 'blind']] },
  plain: [['AS', 0, null, -0.8, 5.4, 0, 0x8c857b], ['AK', 0, null, -0.8, 5.4, 0, 0x8c857b], ['AD', 0, null, -0.8, 5.4, 0, 0x6b665f], ['e0', 0, null, -0.8, 5.4, 0, 0x9d968a], ['e1', 0, null, -0.8, 5.4, 0, 0x9d968a]],
  panes: [
    ['S', 0.3, 18.9, 5.75, 7.75, 0.04, BIG, OFFICE, 12, 1], ['K', 0.2, 3, 5.75, 7.75, 0.04, BIG, OFFICE, 2, 1], ['D', 0.3, 31.9, 5.75, 7.75, 0.04, BIG, OFFICE, 20, 1],
    ...up.flatMap((y, k) => [['S', 0.4, 18.8, y + 0.75, y + 2.6, 0.04, BIG, OFFICE, 12, k + 2], ['K', 1.7, 2.6, y + 0.4, y + 2.4, 0.04, WINDOW, 0, 1, k + 2], ['K', 4.2, 5.5, y + 0.4, y + 2.4, 0.04, WINDOW, 0, 1, k + 2], ['D', 0.4, 31.8, y + 0.7, y + 2.6, 0.04, BIG, OFFICE, 20, k + 2]]),
    ['AK', 1.3, 3.2, 0.05, 2.8, 0.05, DOOR], ['AS', 14.3, 16.6, 0.1, 2.9, 0.05, BIG, SMALL], ['AD', 14.2, 17.5, 0.1, 2.9, 0.05, BIG, OFFICE, 2],
  ],
  boxes: [
    ['S', -0.52, 19.16, 4.5, 5.4, -0.1, 0.9, 0xc9c1b4], ['K', -0.24, 7.16, 4.515, 5.385, -0.1, 0.9, 0xc9c1b4], ['D', 0, 32.44, 4.5, 5.4, -0.1, 0.9, 0xbdb5a8],
    ['S', 0, 7.2, 4.05, 4.5, -0.12, 0.06, 0x27376f], ['K', 0, 6.64, 4.06, 4.5, -0.12, 0.05, 0x27376f], ['D', 19.6, 32.2, 4.05, 4.5, -0.12, 0.06, 0x27376f],
    ...[0.05, 6.4, 12.6, 18.5].map((u) => ['S', u, u + 0.62, -0.8, 4.5, -0.72, 0, COLUMN]), ['K', 0.15, 0.75, -0.8, 4.5, -0.72, -0.02, COLUMN],
    ...[0.6, 6.8, 13, 19.2, 25.3, 31.4].map((u) => ['D', u, u + 0.62, -0.8, 4.5, -0.72, 0, COLUMN]),
    ...up.flatMap((y, k) => [['S', -0.2, 19.16, y - 0.35, y + 0.3, 0, 0.4, BAND], ['K', -0.1, 6.84, y - 0.34, y + 0.29, 0, 0.4, BAND], ['D', 0, 32.3, y - 0.35, y + 0.3, 0, 0.4, BAND], ['K', 1.3, 3.5, y - 0.1, y + 0.28, 0.4, 1, BAND], ...(k < 4 ? [['S', [6.4, 0.3, 9.5, 3.4][k], [9.4, 3.3, 12.5, 6.3][k], y + 0.3, y + 1.2, 0, 0.38, 0xcfc7b8]] : [])]),
    ['S', -0.2, 19.16, 23.55, 24.3, 0, 0.42, BAND], ['K', -0.1, 6.84, 23.56, 24.29, 0, 0.42, BAND], ['D', 0, 32.3, 23.55, 24.3, 0, 0.42, BAND],
    ...[0, 3.2, 6.35, 9.45, 12.55, 15.7, 18.85].map((u) => ['S', u, u + 0.3, 8.5, 23.55, 0, 0.36, 0xbdb4a5]), ...[0, 3.2, 6.4, 9.6, 12.8, 16, 19.2, 22.4, 25.6, 28.8, 31.9].map((u) => ['D', u, u + 0.3, 8.5, 23.55, 0, 0.36, 0xb1a899]), ['K', 3.35, 3.6, 8.5, 23.55, 0, 0.36, 0xbdb4a5],
  ],
  floors: [['S', [[0, 0], [19.16, 0], [19.16, -2.6], [1.5, -2.6]], 4.5, false, 0xb0a89b], ['K', [[0, 0], [6.64, 0], [5.14, -2.6], [0.69, -2.6]], 4.5, false, 0xb0a89b], ['D', [[0, 0], [32.2, 0], [31.51, -2.6], [0, -2.6]], 4.5, false, 0xa0988c]],
  rails: [['S', 0.3, 18.85, 21.2, 0.9, 0.3, 'bars', 0xe4e2dc], ['D', 0.3, 31.9, 21.2, 0.9, 0.3, 'bars', 0xe4e2dc], ...up.map((y) => ['K', 1.35, 3.45, y + 0.28, 0.85, 0.96, 'bars', 0x77736c]), ['AD', 13.5, 19, 0, 1.5, 1.9, 'bars', 0xc9c7c0]],
  boards: [
    ['K', 2.1, 4.3, 3.85, 4.6, 0.95, 'euro', 0.6], ['S', 2.3, 4, 3.9, 4.45, 0.12, 'euro', 0.6], ['D', 27, 28.8, 3.9, 4.45, 0.12, 'euro', 0.6], ['AK', 0.9, 3.6, 3, 3.5, 0.08, 'euro', 0.4],
    ['AK', 3.4, 4.4, 0.1, 3.9, 0.06, 'glass'], ['AS', 0.1, 3.9, 0, 3.6, 0.06, 'atm', 0.12], ['AS', 5, 8, 0, 4, 0.06, 'grille'], ['AS', 8.2, 11.6, 0, 4, 0.06, 'market', 0.3], ['AS', 11.75, 12.6, 0.3, 3.8, 0.08, 'dishes', 0.15], ['AS', 13.2, 14.1, 0.3, 3.8, 0.08, 'dishes', 0.15], ['AS', 16.7, 17.5, 0.3, 3.8, 0.08, 'dishes', 0.15], ['AS', 14.2, 16.65, 3, 3.7, 0.08, 'tavern', 0.4],
    ['AD', 20.3, 31.2, 0.1, 4, 0.06, 'glass', 0.1], ['AD', 1, 6.4, 0, 3.6, 0.06, 'roller'], ['AD', 7.4, 12.8, 0, 3.6, 0.06, 'roller'],
    ['K', 3.2, 6.4, 5.7, 8.05, 0.1, 'plans'], ['S', 8.3, 16.3, 8.15, 8.8, 0.45, 'papakosmas', 0.1],
  ],
  pictures: {
    euro: plate(220, 62, '#d23a22', [['Eurobank', 0.52, 'plain', 38, '#f6efe6']]), glass: [302, 108, film(6, '#58766e', '#c8352a')], atm: [288, 274, atm], grille: [216, 288, grille], market: [259, 302, market], dishes: [80, 330, food], plans: [230, 169, plans],
    tavern: [250, 72, (g, w, h) => { ground(g, w, h, '#d9772a'), (g.fillStyle = '#f3e4c4'); for (let k = 0; k < 8; k++) g.fillRect(w * (0.12 + 0.1 * k), h * 0.3, w * 0.06, h * 0.4); }],
    papakosmas: plate(480, 39, '#e4e4e0', [['ΠΑΠΑΚΟΣΜΑΣ  Datatechnika', 0.54, 'plain', 28, '#2d4f93']]), roller: [160, 110, (g, w, h) => { ground(g, w, h, '#625e59'), (g.fillStyle = '#403d3a'); for (let y = 3; y < h; y += 6) g.fillRect(0, y, w, 2); }],
  },
  glows: [['AK', 2.2, 1.2, 3, 3, 2, 1.2], ['AS', 10, 1.2, 3, 3, 2, 1.2]],
  street: [
    ['clear', 'S', 1.8, 8.1, 1.5, 'tree'], ['clear', 'S', 9.3, 8.2, 1.5, 'tree'], ['mulberry', 'S', 0.4, 7.2, 0.8], ['mulberry', 'S', 4.8, 8.2, 0.65], ['mulberry', 'S', 10.3, 8.2, 0.7],
    ['orange', 'D', 4.5, 2, 1.5], ['orange', 'D', 9.8, 2, 1.5], ['orange', 'D', 15, 2, 1.5], ...[2.4, 3.8, 5.2, 8.2].map((u) => ['bollard', 'S', u, 1.7]),
  ],
};

const CEMENT = 0x9a9287, floorsUp = [0, 1, 2, 3, 4, 5, 6, 7].map((k) => 4 + 3.3 * k);
/** Big fat letters that nobody can read. */
const tags = (back, fill, line, n, seed, sheet) => (g, w, h) => {
  ground(g, w, h, back); const r = dice(seed); (g.fillStyle = 'rgba(0,0,0,.16)');
  if (sheet) for (let x = 0; x < w; x += 9) g.fillRect(x, 0, 3, h); else for (let y = 0, k = 0; y < h; y += 14, k++) { g.fillRect(0, y, w, 2); for (let x = (k % 2) * 16; x < w; x += 32) g.fillRect(x, y, 2, 14); }
  const b = (w * 0.94) / n, signs = [[0, 1, 0.1, 0, 0.9, 1, 1, 0], [0.9, 0.1, 0.1, 0.1, 0.1, 0.55, 0.9, 0.5, 0.8, 1, 0, 0.95], [0.1, 1, 0, 0, 0.8, 0.1, 0.7, 0.5, 0.1, 0.5, 1, 1], [0.9, 0.2, 0.3, 0, 0, 0.6, 0.4, 1, 1, 0.8, 0.6, 0.5], [0, 0, 0.5, 0.6, 1, 0.1, 0.5, 0.6, 0.4, 1]];
  (g.lineJoin = 'round'), (g.lineCap = 'round');
  const all = Array.from({ length: n }, (_, k) => [signs[(r() * 5) | 0], w * 0.03 + b * (k + 0.2), h * (0.24 + 0.08 * r()), b * 0.66, h * (0.48 + 0.08 * r())]);
  for (const [col, wide] of [[line, 0.46], [fill, 0.34]]) for (const [z, x, y, a, c] of all) { (g.strokeStyle = col), (g.lineWidth = Math.min(b, h * 0.6) * wide), g.beginPath(), g.moveTo(x + a * z[0], y + c * z[1]); for (let i = 2; i < z.length; i += 2) g.lineTo(x + a * z[i], y + c * z[i + 1]); g.stroke(); }
  for (let k = 0; k < n * 3; k++) { (g.strokeStyle = ['#3f3b6b', '#2b2b2b', '#8c3b48'][k % 3]), (g.lineWidth = 2.5), g.beginPath(); let x = w * r(), y = h * (0.05 + 0.85 * r()); g.moveTo(x, y); for (let i = 0; i < 6; i++) g.lineTo((x += 7), y + (r() - 0.5) * 24); g.stroke(); }
};
function fresh(g, w, h) {
  food(g, w, h * 0.58), (g.fillStyle = '#a3231f'), g.fillRect(0, h * 0.8, w, h * 0.2);
  (g.fillStyle = '#ece6da'), g.fillRect(0, h * 0.58, w, h * 0.23), says(g, 'WE COOK & SERVE FRESH FOOD ALL DAY', w / 2, h * 0.7, w * 0.94, 'plain', h * 0.17, '#2b2422'), says(g, 'SPECIAL PRICES FOR FAMILIES & GROUPS', w / 2, h * 0.905, w * 0.94, 'plain', h * 0.13, '#f4e9d8');
}
const nCols = [-0.3, 3.45, 7.2, 11, 14.95], qCols = [2.6, 6.3], dCols = [3.5, 8.1, 12.85];
const frame = {
  name: 'deligiorgi-alexandrou frame', at: AT, seed: 29342, levels: 8, gf: 4, fh: 3.3, back: 0, first: 9, paint: 0x15120f, slab: [0.2, CEMENT],
  ring: [[21.2, 24.55, 1], [15.6, 12.4, 1], [18.45, 7.1, 1], [32.4, 9.9, 2], [29.4, 21, 0]],
  frames: { D: { wall: 0 }, Q: { wall: 1 }, N: { wall: 2 }, E: { wall: 3 } },
  storeys: { 0: [[13.38, 'blind']], 1: [[6.02, 'blind']], 2: [[14.23, 'blind']], 3: [[11.5, 'blind']] },
  plain: [['D', 0, null, -0.8, 4, 0, 0x15120f], ['Q', 0, null, -0.8, 4, 0, 0x15120f], ['N', 0, null, -0.8, 4, 0, 0x15120f], ['E', 0, null, -0.8, 4, 0, 0x8d867b]],
  boxes: [
    ...floorsUp.flatMap((y) => [['N', -0.3, 15.4, y - 0.28, y, 0, 1.62, CEMENT], ['Q', -1.15, 6.75, y - 0.27, y - 0.01, 0, 1.6, 0x8f877c], ['D', -0.8, 13.35, y - 0.26, y - 0.02, 0, 1.58, 0x8f877c]]),
    ...nCols.map((u) => ['N', u, u + 0.45, -0.8, 29.5, 1.12, 1.57, CEMENT]), ...qCols.map((u) => ['Q', u, u + 0.45, -0.8, 29.5, 1.1, 1.55, CEMENT]), ...dCols.map((u) => ['D', u, u + 0.45, -0.8, 29.5, 1.08, 1.53, CEMENT]),
    ['N', -0.3, 15.4, 29.2, 29.55, 1.1, 1.6, CEMENT], ['Q', -1.15, 6.75, 29.21, 29.54, 1.08, 1.58, CEMENT], ['D', -0.8, 13.35, 29.22, 29.53, 1.06, 1.56, CEMENT],
    ['N', 0.1, 15, -0.8, 2.1, 1.2, 1.42, 0xb7b0a6], ['Q', -0.9, 6.4, -0.8, 3, 1.2, 1.35, 0x6f7376], ['D', -0.4, 12.9, -0.8, 2.9, 1.2, 1.35, 0x6f7376],
  ],
  boards: [['N', 0.2, 14.9, 0.02, 2.1, 1.45, 'wall'], ['N', 9.2, 14.4, 2.2, 3.65, 1.66, 'fresh'], ['Q', -0.6, 2.55, 0.05, 3, 1.38, 'blue'], ['Q', 3.1, 6.25, 0.05, 3, 1.38, 'red'], ['D', 4, 8, 0.05, 2.9, 1.38, 'grey']],
  pictures: { wall: [504, 72, tags('#b9b2a8', '#cfcbc4', '#53262b', 6, 3, false)], fresh: [360, 101, fresh], blue: [216, 202, tags('#676c74', '#2f6f96', '#dfe3e4', 4, 11, true)], red: [216, 202, tags('#5d5a5c', '#a01f2c', '#d9c9c9', 3, 21, true)], grey: [216, 155, tags('#6a6d6e', '#9aa0a2', '#2c2c30', 4, 31, true)] },
  rails: [['N', -0.3, 9.8, 0, 0.95, 5.5, 'bars', 0x33403a], ['N', 11.8, 15.4, 0, 0.95, 5.5, 'bars', 0x33403a]],
  street: [['clear', 'N', 13.5, 5.5, 3, 'stuff'], ['orange', 'Q', -1.7, 6.1, 1.3], ['pine', 'N', 5.2, 4.7, 0.6]],
};

/** The painted wall: a woman in profile with a ship in her hair, whose dress turns into a fish. */
function mural(g, w, h) {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#c3ced3'), f.addColorStop(0.6, '#a9b4ba'), f.addColorStop(0.78, '#6d757b'), f.addColorStop(1, '#3a3f45'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  const X = (x) => x * w, Y = (y) => y * h, path = (p, fill, line, wide = 2) => { g.beginPath(), g.moveTo(X(p[0]), Y(p[1])); for (let i = 2; i < p.length; i += 4) g.quadraticCurveTo(X(p[i]), Y(p[i + 1]), X(p[i + 2]), Y(p[i + 3])); if (fill) (g.fillStyle = fill), g.fill(); if (line) (g.strokeStyle = line), (g.lineWidth = wide), g.stroke(); };
  for (let k = 0; k < 9; k++) path([0.3, 0.86, 0.12, 0.84 + 0.02 * k, 0.02, 0.8 + 0.025 * k], null, '#23272b', 3), path([0.78, 0.84, 0.9, 0.8 + 0.025 * k, 0.99, 0.74 + 0.03 * k], null, '#23272b', 3);
  path([0.5, 0, 0.6, 0.12, 0.94, 0.1, 0.96, 0.05, 0.98, 0, 0.7, 0.04, 0.5, 0], '#5b6268', '#22262a', 3); for (const x of [0.62, 0.74, 0.86]) path([x, -0.02, x + 0.1, 0.03, x + 0.02, 0.075, x - 0.03, 0.04, x, -0.02], '#d5dadb', '#30353a');
  path([0.33, 0.13, 0.5, 0.06, 0.7, 0.13, 0.78, 0.24, 0.7, 0.36, 0.6, 0.4, 0.5, 0.36, 0.42, 0.28, 0.33, 0.13], '#33383d'); path([0.6, 0.27, 0.68, 0.2, 0.75, 0.27, 0.8, 0.36, 0.68, 0.38, 0.58, 0.36, 0.6, 0.27], '#d9dcda', '#3a3f44');
  path([0.34, 0.13, 0.25, 0.17, 0.25, 0.26, 0.235, 0.3, 0.19, 0.33, 0.22, 0.345, 0.215, 0.36, 0.2, 0.39, 0.24, 0.42, 0.24, 0.45, 0.34, 0.46, 0.42, 0.45, 0.44, 0.53, 0.34, 0.6, 0.6, 0.62, 0.66, 0.6, 0.57, 0.52, 0.57, 0.38, 0.52, 0.2, 0.34, 0.13], '#d3d7d7', '#6b7277');
  path([0.27, 0.27, 0.31, 0.25, 0.345, 0.275], null, '#262a2e', 4), path([0.49, 0.29, 0.54, 0.28, 0.52, 0.35], null, '#54595e', 3), path([0.215, 0.375, 0.25, 0.375, 0.27, 0.38], null, '#54595e', 3);
  path([0.26, 0.57, 0.45, 0.68, 0.7, 0.57, 0.82, 0.7, 0.8, 0.9, 0.6, 0.98, 0.42, 0.97, 0.3, 0.94, 0.34, 0.8, 0.24, 0.7, 0.26, 0.57], '#aab0b2', '#24282c', 4);
  for (let k = 0; k < 11; k++) path([0.29 + 0.012 * k, 0.6 + 0.012 * k, 0.44 + 0.01 * k, 0.72 + 0.02 * k, 0.36 + 0.035 * k, 0.95 - 0.008 * k], null, k % 2 ? '#3c4247' : '#dfe2e1', 4);
  (g.lineWidth = 2), (g.strokeStyle = '#2b3034'); for (let j = 0; j < 11; j++) for (let k = 0; k < 7; k++) g.beginPath(), g.arc(X(0.6 + 0.03 * k + 0.015 * (j % 2)), Y(0.67 + 0.022 * j), w * 0.016, 0, Math.PI), g.stroke();
  (g.fillStyle = '#23272b'), g.beginPath(), g.arc(X(0.73), Y(0.62), w * 0.035, 0, 7), g.fill(), (g.strokeStyle = '#dfe2e1'), (g.lineWidth = 3), g.stroke();
}
const horizon = (g, w, h) => {
  ground(g, w, h, '#cfd0cc'), says(g, 'HORIZON', w * 0.5, h * 0.17, w * 0.86, 'plain', h * 0.2, '#a4a9ab'), says(g, 'SARANDE - TIRANE - KORÇE - PERMET', w / 2, h * 0.42, w * 0.94, 'plain', h * 0.075, '#a23a44');
  (g.fillStyle = '#8f9490'), g.fillRect(0, h * 0.49, w, 4), says(g, 'M', w * 0.2, h * 0.72, w * 0.3, 'plain', h * 0.32, '#8d9599'), (g.fillStyle = '#8d9599'), g.beginPath(), g.moveTo(w * 0.42, h * 0.88), g.quadraticCurveTo(w * 0.46, h * 0.62, w * 0.63, h * 0.62), g.lineTo(w * 0.55, h * 0.88), g.fill(), says(g, 'ALB', w * 0.77, h * 0.67, w * 0.24, 'plain', h * 0.13, '#b0525c'), says(g, 'TRANS', w * 0.78, h * 0.81, w * 0.24, 'plain', h * 0.08, '#8d9599');
};
const alb = (back, wing, red, grey) => (g, w, h) => { ground(g, w, h, back), (g.fillStyle = wing), g.beginPath(), g.moveTo(w * 0.05, h * 0.85), g.quadraticCurveTo(w * 0.1, h * 0.2, w * 0.36, h * 0.15), g.lineTo(w * 0.28, h * 0.85), g.fill(), says(g, 'ALB', w * 0.65, h * 0.35, w * 0.5, 'plain', h * 0.42, red), says(g, 'TRANS', w * 0.65, h * 0.74, w * 0.5, 'plain', h * 0.26, grey); };
function hair(g, w, h) {
  ground(g, w, h, '#2f2e30'), (g.fillStyle = '#6a2a38'), g.fillRect(0, 0, w * 0.17, h), (g.strokeStyle = '#a86a78'), (g.lineWidth = 2); for (let k = 0; k < 5; k++) g.beginPath(), g.ellipse(w * 0.085, h * 0.55, w * (0.02 + 0.013 * k), h * (0.12 + 0.07 * k), 0.3, 0, 7), g.stroke();
  says(g, 'papageorgiou', w * 0.53, h * 0.4, w * 0.5, 'plain', h * 0.2, '#e9e6e0', 500), says(g, 'interior design + hair', w * 0.52, h * 0.6, w * 0.46, 'plain', h * 0.085, '#b9b5ae', 400);
}
function salon(g, w, h) {
  film(5, '#55625f')(g, w, h), (g.fillStyle = 'rgba(20,22,24,.55)'), g.fillRect(0, h * 0.4, w, h * 0.6), (g.fillStyle = '#8b9a98'); for (let k = 0; k < 9; k++) g.fillRect(w * (0.04 + 0.11 * k), h * 0.47, w * 0.07, 4);
  says(g, 'papageorgiou', w * 0.5, h * 0.33, w * 0.5, 'plain', h * 0.1, '#1f2224', 500), (g.fillStyle = '#c3232c'); for (const [x, y] of [[0, 0], [7, -5], [9, 4], [2, 8]]) g.beginPath(), g.arc(w * 0.76 + x, h * 0.27 + y, 7, 0, 7), g.fill();
}
const rows = [0, 1, 2, 3, 4].map((k) => 9.6 + 3.35 * k), WHITE = 0xdedcd5, GREY = 0xb9b7ae;
const painted = {
  name: 'deligiorgi-alexandrou mural', at: AT, seed: 25106, levels: 6, gf: 9.6, fh: 3.35, back: 0, first: 9, paint: 0xbfc0ba, slab: [0.2, WHITE], worn: { M: 0.2 },
  ring: [[13.7, -45.7, 0], [12.1, -35.4, 0], [13.1, -29.3, 1], [2.3, -23.1, 1], [-1.8, -33.4, 1], [1.2, -48.9, 0]],
  frames: { M: { wall: 2 }, W: { wall: 3 }, Z: { wall: 4 }, A: { wall: 3, from: [0, -3.6], to: [10.58, -3.6] }, end: { wall: 3, from: [0, 0], to: [0, -3.6] } },
  storeys: { 2: [[12.45, 'blind']], 3: [[11.09, 'blind']], 4: [[15.79, 'blind']] },
  plain: [['M', 4.1, null, -0.8, 5, 0, GREY, 0.4], ['M', 0, null, 5, 9.6, 0, 0xc3c1b8, 0.3], ['W', 0, null, 5, 9.6, 0, 0x2f2e30], ['Z', 0, null, -0.8, 5, 0, 0x8c8a84], ['Z', 0, null, 5, 9.6, 0, 0x2f2e30], ['A', 0, null, -0.8, 5, 0, 0x85827b], ['end', 0, null, -0.8, 5, 0, GREY]],
  panes: [...rows.flatMap((y, k) => [['W', 0.1, 11, y + 1.2, y + 3.15, 0.04, BIG, OFFICE, 9, k + 1], ['Z', 11.8, 15.7, y + 1.2, y + 3.15, 0.04, BIG, OFFICE, 3, k + 1]]), ['Z', 1, 14.6, 0.2, 3.9, 0.05, BIG, SMALL, 5]],
  boxes: [
    ...rows.flatMap((y, k) => [['W', 0, 11.09, y, y + 1.2, 0, 0.3, k === 2 ? 0xd9d3a0 : WHITE], ['Z', 11.7, 15.79, y + 0.01, y + 1.19, 0, 0.3, k === 2 ? 0xd9d3a0 : WHITE]]),
    ['W', 0, 11.09, 26, 26.9, 0, 0.42, WHITE], ['Z', 11.7, 15.79, 26.01, 26.89, 0, 0.42, WHITE], ...Array.from({ length: 10 }, (_, k) => ['W', 0.02 + 1.21 * k, 0.16 + 1.21 * k, 9.6, 26, 0, 0.5, 0x6f6b66]),
    ['M', 0.05, 0.95, -0.8, 5, -0.8, 0, 0xc9c4b8], ['W', 0.1, 0.8, -0.8, 5, -0.8, 0, 0xb9b3a7], ['W', 5, 5.7, -0.8, 5, -0.8, 0, 0xb9b3a7], ['W', 0, 11.09, 5, 5.12, 0, 0.12, 0xaaa59b],
    ['M', 5.1, 5.26, -0.8, 6.3, 0, 0.12, 0xa3a29b], ['M', 8.8, 9.05, -0.8, 6.3, 0, 0.15, 0x9a9a95], ['M', 9.1, 12.4, -0.8, 2.7, 0, 0.5, 0x92908d],
  ],
  floors: [['W', [[0, 0], [11.09, 0], [10.58, -3.6], [0, -3.6]], 5, false, 0xc9b8a8]],
  boards: [['M', 0.9, 12.1, 11.9, 26.2, 0.05, 'mural'], ['M', 4.2, 10.5, 6.4, 11.2, 0.12, 'horizon'], ['M', 7.4, 8.7, 3.1, 3.9, 0.2, 'alb', 0.2], ['W', 0.05, 11.05, 5.4, 9.4, 0.06, 'hair', 0.08], ['A', 0.2, 7, 0.05, 4.3, 0.06, 'salon', 0.2], ['A', 7.3, 10.4, 0, 3.9, 0.06, 'shut'], ['Z', 0.3, 11.4, 11, 25.5, 0.05, 'grey']],
  pictures: {
    mural: [288, 367, mural], horizon: [302, 230, horizon], alb: [140, 90, alb('#e6e6e0', '#4b3a78', '#a4304a', '#4c4f58')], hair: [396, 144, hair], salon: [346, 216, salon],
    shut: [158, 194, (g, w, h) => { film(3, '#4f5856')(g, w, h), (g.fillStyle = '#8a7a6d'), g.fillRect(0, h * 0.2, w * 0.55, h * 0.18), (g.fillStyle = '#6b5d53'); for (let y = h * 0.21; y < h * 0.38; y += 7) g.fillRect(0, y, w * 0.55, 2); }],
    grey: [165, 215, (g, w, h) => { ground(g, w, h, '#b4bab9'), (g.strokeStyle = '#6d7576'), (g.lineWidth = 11); const r = dice(8); for (let j = 0; j < 3; j++) for (let k = 0; k < 4; k++) g.strokeRect(w * (0.08 + 0.23 * k), h * (0.08 + 0.2 * j), w * 0.12, h * (0.09 + 0.04 * r())); g.beginPath(), g.arc(w * 0.5, h * 0.82, w * 0.22, 0, 7), g.stroke(); }],
  },
  glows: [['A', 4, 1.2, 3, 3, 2, 1.2]],
  street: [['clear', 'M', -1.7, 8.5, 3, 'tree'], ['clear', 'W', -3.2, 4.9, 1.5, 'tree'], ['clear', 'W', 6.2, 6.5, 1.5, 'tree'], ['clear', 'W', 13.5, 6.9, 1.5, 'tree'], ['pine', 'W', -3.2, 4.9, 0.8], ['pine', 'W', 6.1, 5.2, 0.8], ['pine', 'W', 13.5, 5, 0.8], ['scooter', 'W', 2.4, 1.1], ['scooter', 'W', 3.6, 1.1], ['scooter', 'W', 7, 1.1]],
};

const PILLAR = 0x8b898b;
function office(g, w, h) {
  ground(g, w, h, '#1f2729'), (g.fillStyle = '#8a6f22'), g.fillRect(0, h * 0.1, w * 0.42, h * 0.6), (g.fillStyle = '#24365f'), g.fillRect(w * 0.42, 0, w * 0.1, h), (g.fillStyle = '#a9cdbd'), g.fillRect(w * 0.54, h * 0.1, w * 0.45, h * 0.5);
  says(g, 'HORIZON', w * 0.765, h * 0.24, w * 0.36, 'plain', h * 0.12, '#1f7f93'), (g.strokeStyle = '#47686a'), (g.lineWidth = 3), g.beginPath(), g.arc(w * 0.765, h * 0.41, h * 0.06, 0, 7), g.stroke(), (g.fillStyle = '#6b7776'); for (const x of [0.2, 0.42, 0.53, 0.78]) g.fillRect(w * x, 0, 4, h); g.fillRect(0, h * 0.62, w, 4);
}
function lines(g, w, h) {
  ground(g, w, h, '#a9cdbd'); [['SARANDE - DELVINE', '#d2562c'], ['TIRANE', '#5a8f7a'], ['KORÇE', '#3c9a5c'], ['PERMET', '#2f7f9a']].forEach(([t, c], k) => { (g.fillStyle = c), g.beginPath(), g.moveTo(w * 0.04, h * (0.27 + 0.16 * k)), g.lineTo(w * 0.11, h * (0.31 + 0.16 * k)), g.lineTo(w * 0.04, h * (0.35 + 0.16 * k)), g.fill(), says(g, t, w * (k ? 0.29 : 0.45), h * (0.31 + 0.16 * k), w * (k ? 0.32 : 0.64), 'plain', h * 0.11, '#a23038'); });
  says(g, 'STACION AUTOBUZASH', w / 2, h * 0.11, w * 0.9, 'plain', h * 0.08, '#2e4a48'), (g.fillStyle = '#7a4a8c'), g.fillRect(w * 0.58, h * 0.52, w * 0.36, h * 0.26), (g.fillStyle = '#26303a'), g.fillRect(w * 0.6, h * 0.55, w * 0.32, h * 0.1), g.fillRect(w * 0.64, h * 0.76, w * 0.05, h * 0.06), g.fillRect(w * 0.83, h * 0.76, w * 0.05, h * 0.06);
}
const buses = {
  name: 'deligiorgi-alexandrou buses', at: AT, seed: 25104, levels: 1, gf: 5.1, fh: 3, back: 0, first: 9, paint: 0xa5a3a0, slab: [0.2, PILLAR],
  ring: [[13.1, -29.3, 0], [12.1, -35.4, 0], [26.7, -35.3, 2], [29.4, -35, 2], [28.4, -25.9, 1], [18, -27, 1]],
  frames: { G: { wall: 4 }, R: { wall: 5 } },
  storeys: {},
  plain: [['R', 0, null, -0.8, 5.1, 0, 0x77757a], ['G', 0, null, -0.8, 5.1, 0, 0xa5a3a0]],
  panes: [['G', 4.6, 9.8, 0.2, 3.6, 0.05, BIG, OFFICE, 2]],
  boxes: [['R', 0.3, 6.8, 4.4, 5.1, 0, 2.8, PILLAR], ['G', 0.8, 10.4, 3.9, 4.4, 0, 0.35, PILLAR], ['G', 4.1, 4.5, -0.8, 3.9, 0, 0.3, PILLAR], ['G', 9.9, 10.3, -0.8, 3.9, 0, 0.3, PILLAR]],
  rounds: [['R', 0.95, 2.4, 0.33, -0.8, 4.4, PILLAR], ['R', 6.3, 2.4, 0.33, -0.8, 4.4, PILLAR]],
  rails: [['R', -4.8, 14, 0, 1.75, 6.5, 'net', 0x9a9c9a]],
  boards: [['R', 0.1, 5.3, 0.1, 4.2, 0.06, 'office', 0.2], ['G', 0.9, 4, 0.6, 3.8, 0.06, 'lines', 0.1], ['R', 0.1, 4.8, 0.75, 1.5, 6.56, 'andeisa'], ['R', 6.4, 11, 0.6, 1.9, 6.56, 'white']],
  pictures: { office: [338, 266, office], lines: [223, 230, lines], andeisa: plate(480, 78, '#a8283a', [['TRANSPORT NDERKOMBETAR', 0.15, 'plain', 14, '#f0dcd8'], ['ANDEISA', 0.6, 'slab', 50, '#f4efe8']]), white: [288, 81, alb('#ebe8e2', '#e0a78e', '#e3d6cc', '#d9a48e')] },
  glows: [['R', 2.6, 1.3, 3, 2.6, 2, 1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '13_22': { 14983: bank, 29342: frame, 25106: painted, 25104: buses } };
