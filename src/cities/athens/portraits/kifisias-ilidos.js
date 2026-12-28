// Κηφισίας with Ήλιδος in Αμπελόκηποι. Measured on Mapillary 989767105254684, 2250082851798712, 251251823844863, 126254753269608, 949454152376053 and 968533083867526 (December 2021)
// and on 961949075198854, 468267735246325, 625311609045505, 782125842898595 and 133886799389559 (August 2022), the newer ones for the side of Κηφισίας.
// The brown house stands back from the line of the map: its garden with the railing lies there, and the pavement of the game would be too narrow for both.
import { BIG, CAFE, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [2637, -1584];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const fade = (g, x, y, w, h, a, b) => { const f = g.createLinearGradient(x, y, x + w * 0.4, y + h); f.addColorStop(0, a), f.addColorStop(1, b), (g.fillStyle = f), g.fillRect(x, y, w, h); };
const bar = (g, col, ...r) => { g.fillStyle = col; for (const [x, y, w, h] of r) g.fillRect(x, y, w, h); };
const strokes = (g, col, x, y, w, rows, step, seed) => { const r = dice(seed); g.fillStyle = col; for (let k = 0; k < rows; k++) g.fillRect(x, y + k * step, w * (0.55 + 0.45 * r()), step * 0.45); };
const roller = (col, dark) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2.5); };
const cooler = (g, w, h) => { ground(g, w, h, '#cfccc2'), (g.fillStyle = '#3d3f3f'), g.beginPath(), g.arc(w * 0.42, h * 0.5, h * 0.38, 0, 7), g.fill(), (g.strokeStyle = '#a9a8a0'), (g.lineWidth = 2); for (let k = 1; k < 4; k++) g.beginPath(), g.arc(w * 0.42, h * 0.5, h * 0.1 * k, 0, 7), g.stroke(); };

function dojies(g, w, h) {
  ground(g, w, h, '#a3a29a');
  bar(g, '#24406e', [w * 0.02, h * 0.02, w * 0.29, h * 0.96]), (g.strokeStyle = '#7c96bd'), (g.lineWidth = 1.5), g.beginPath();
  for (let y = -80; y < h; y += 9) g.moveTo(w * 0.02, y), g.lineTo(w * 0.31, y + 80), g.moveTo(w * 0.31, y), g.lineTo(w * 0.02, y + 80);
  g.stroke(), bar(g, '#a3a29a', [0, 0, w, 3], [w * 0.155, 0, 5, h], [w * 0.31, 0, w * 0.02, h], [0, h * 0.28, w * 0.31, 4]);
  fade(g, w * 0.33, h * 0.14, w * 0.48, h * 0.8, '#56625c', '#1c2321');
  const r = dice(7); for (let k = 0; k < 60; k++) (g.fillStyle = ['#3f5a3a', '#2d4530', '#587050'][k % 3]), g.beginPath(), g.ellipse(w * (0.42 + 0.3 * r()), h * (0.48 + 0.34 * r()), 9, 4, 6 * r(), 0, 7), g.fill();
  bar(g, '#8b5a44', [w * 0.44, h * 0.84, 22, 20], [w * 0.56, h * 0.84, 22, 20], [w * 0.68, h * 0.84, 22, 20]);
  bar(g, '#e7b92f', [w * 0.33, h * 0.02, w * 0.48, h * 0.12]), (g.fillStyle = '#3557a0'), g.beginPath(), g.moveTo(w * 0.33, h * 0.02), g.lineTo(w * 0.5, h * 0.02), g.lineTo(w * 0.33, h * 0.14), g.fill();
  says(g, "DOJIE'S", w * 0.65, h * 0.083, w * 0.29, 'slab', h * 0.085, '#c2301f');
  bar(g, '#b32a86', [w * 0.34, h * 0.24, w * 0.47, h * 0.135]), says(g, 'Κομμωτήριο', w * 0.575, h * 0.31, w * 0.44, 'plain', h * 0.095, '#fff');
  fade(g, w * 0.84, h * 0.14, w * 0.14, h * 0.8, '#59645e', '#262c2a'), bar(g, '#bfe0c4', [w * 0.84, h * 0.4, w * 0.14, h * 0.28]), bar(g, '#6d9c7c', [w * 0.87, h * 0.44, w * 0.08, h * 0.12]), bar(g, '#3fa79c', [w * 0.75, h * 0.4, w * 0.05, h * 0.22]);
}
function goods(g, w, h) {
  ground(g, w, h, '#23272a'); const r = dice(11);
  for (let y = 0; y < 5; y++) { bar(g, '#d9d8d2', [0, h * (0.27 + 0.13 * y), w * 0.72, 4]); for (let x = 4; x < w * 0.7; x += 10) (g.fillStyle = ['#c23b2c', '#e0b53a', '#e9e6dc', '#4b8a4d', '#3a68a8', '#d9772e'][Math.floor(r() * 6)]), g.fillRect(x, h * (0.18 + 0.13 * y), 8, h * 0.086); }
  bar(g, '#d9d8d2', [w * 0.34, h * 0.12, 5, h * 0.72], [w * 0.72, h * 0.1, 5, h * 0.75]), fade(g, w * 0.76, h * 0.1, w * 0.22, h * 0.86, '#5b6268', '#2a2e31');
  bar(g, '#f0efea', [w * 0.05, h * 0.78, w * 0.2, h * 0.17], [w * 0.42, h * 0.76, w * 0.36, 6], [w * 0.43, h * 0.76, 5, h * 0.22], [w * 0.75, h * 0.76, 5, h * 0.22]);
  for (let k = 0; k < 8; k++) bar(g, k % 2 ? '#dfe7ee' : '#b9cde0', [w * (0.45 + 0.07 * (k % 4)), h * (k < 4 ? 0.69 : 0.62), w * 0.06, h * 0.06]);
  bar(g, '#8f8f88', [0, 0, w, h * 0.07]), says(g, 'PHONE CARDS', w * 0.4, h * 0.13, w * 0.5, 'plain', h * 0.06, '#4aa3e0');
}
function dini(g, w, h) {
  ground(g, w, h, '#e4e2dc');
  for (const [a, b] of [[0.02, 0.42], [0.44, 0.61], [0.63, 0.98]]) fade(g, w * a, h * 0.03, w * (b - a), h * 0.92, '#7b7467', '#2a2623');
  bar(g, '#e4e2dc', [w * 0.44, h * 0.3, w * 0.17, 6]);
  for (let k = 0; k < 9; k++) (g.fillStyle = '#ffe9b5'), g.beginPath(), g.arc(w * (0.07 + 0.107 * k), h * (0.08 + 0.02 * (k % 2)), 3.5, 0, 7), g.fill();
  const dress = (x, col, s) => { (g.fillStyle = col), g.beginPath(), g.moveTo(x - 7 * s, h * 0.55), g.lineTo(x + 7 * s, h * 0.55), g.lineTo(x + 5 * s, h * 0.66), g.lineTo(x + 11 * s, h * 0.9), g.lineTo(x - 11 * s, h * 0.9), g.lineTo(x - 5 * s, h * 0.66), g.fill(); };
  ['#5b3358', '#17161a', '#d8d2c8', '#5a4a3a', '#3a2a38'].forEach((c, k) => dress(w * (0.08 + 0.07 * k), c, 1)), ['#cbb58d', '#121114', '#6b6660', '#2b2430'].forEach((c, k) => dress(w * (0.69 + 0.075 * k), c, 1.1));
  for (const x of [0.2, 0.8]) (g.fillStyle = 'rgba(226,222,206,.55)'), g.fillRect(w * (x - 0.17), h * 0.15, w * 0.34, h * 0.22), (g.strokeStyle = '#b5262a'), (g.lineWidth = 3), g.beginPath(), g.ellipse(w * x, h * 0.26, w * 0.12, h * 0.08, -0.1, 0, 7), g.stroke(), says(g, 'Di Ni', w * x, h * 0.26, w * 0.2, 'brush', h * 0.13, '#a81f26');
}
const asian = plate(330, 100, '#3fae3f', [['NEW ASIAN EXPRESS', 0.25, 'plain', 32, '#c4362a'], ['MINI MARKET', 0.57, 'plain', 27, '#c4362a'], ['ΗΛΙΔΟΣ 2 - ΚΗΦΙΣΙΑΣ 54', 0.85, 'plain', 15, '#d9763a']]);
const asianLong = plate(400, 48, '#45b83f', [['NEW ASIAN EXPRESS MINI MARKET', 0.38, 'plain', 25, '#c4362a'], ['ΗΛΙΔΟΣ 2 - ΚΗΦΙΣΙΑΣ 54', 0.82, 'plain', 11, '#e6e04a']]);
const manila = (g, w, h) => { ground(g, w, h, '#eceae4'), bar(g, '#2a49a0', [w * 0.12, h * 0.4, w * 0.76, h * 0.17]), bar(g, '#c22a33', [w * 0.12, h * 0.57, w * 0.76, h * 0.17]), (g.fillStyle = '#fff'), g.beginPath(), g.moveTo(w * 0.12, h * 0.4), g.lineTo(w * 0.5, h * 0.57), g.lineTo(w * 0.12, h * 0.74), g.fill(), strokes(g, '#a33', w * 0.14, h * 0.1, w * 0.7, 3, h * 0.08, 3); };
/** The house door: blue iron with a pattern over dark glass. */
const irons = (g, w, h) => { fade(g, 0, 0, w, h, '#8d9a90', '#1d2630'), (g.strokeStyle = '#23344f'), (g.lineWidth = 4); for (let k = 0; k <= 4; k++) g.strokeRect((w * k) / 4, 0, 1, h); for (let y = 0; y < h * 0.7; y += h * 0.12) g.beginPath(), g.moveTo(0, y), g.lineTo(w, y), g.moveTo(0, y), g.lineTo(w, y + h * 0.12), g.stroke(); bar(g, '#22395f', [0, h * 0.72, w, h * 0.28], [0, 0, w, 6], [w / 2 - 5, 0, 10, h]); };

const BROWN = 0x7d6a58, CONC = 0xb4aa98, GREY = 0xb6b3aa, IRON = 0x8b9088, FL = [4.7, 7.9];
const brown = {
  name: 'kifisias-ilidos brown', at: AT, seed: 9876, levels: 3, gf: 4.7, fh: 3.2, back: 0, first: 1, sun: false, paint: BROWN, slab: [0.28, 0x8d6c52], worn: 0.4,
  flats: { rail: 'bars', iron: 0xa9a69c, cloth: false },
  ring: [[2.09, 14.25, 1], [6.28, 7.46, 1], [18.2, 16.4, 0], [13.4, 22.6, 0]],
  frames: { K: { wall: 0 }, I: { wall: 1 }, S: { wall: 0, from: [-0.1, 0.2], to: [-0.1, 1.2] }, C: { wall: 0, from: [-0.1, 1.2], to: [0.9, 2.2] } },
  storeys: { 0: [[0.4, 'blind'], [5.2, 'flats'], [7.98, 'blind']], 1: [[0.8, 'blind'], [6.7, 'flats'], [10.4, 'blind'], [14.6, 'flats'], [14.9, 'blind']] },
  plain: [['K', 0, null, -0.8, 4.7, 0, 0x8a7360, 0.4], ['I', 0, null, -0.8, 4.7, 0, GREY, 0.35]],
  panes: [...FL.flatMap((y) => [['I', 7.2, 9.8, y + 0.02, y + 3.18, 0.04, WINDOW, 0, 1, 1], ['K', 5.3, 7.7, y + 0.02, y + 3.18, 0.04, WINDOW, 0, 1, 1]]), ['K', 0.8, 3.3, 1, 4, 0.04, WINDOW, 0, 1, 1]],
  boxes: [
    ['I', 0, 14.9, 4.45, 4.72, 0, 1.15, CONC], ['I', 0.8, 6.7, 11.05, 11.5, 0, 1.2, 0x8d6c52], ['I', 10.4, 14.88, 11.05, 11.5, 0, 1.2, 0x8d6c52], ['K', 0, 5.2, 11.06, 11.49, 0, 1.2, 0x8d6c52],
    ['I', 0, 0.5, -0.8, 4.45, 0, 0.14, 0xc6c2b8], ['I', 5.75, 6.35, -0.8, 4.45, 0, 0.14, 0xc6c2b8], ['I', 9.85, 10.3, -0.8, 4.45, 0, 0.14, 0xc6c2b8], ['I', 14.25, 14.88, -0.8, 4.45, 0, 0.14, 0xc6c2b8],
    ['I', 2.8, 3.8, 3.72, 4.35, 0, 0.5, 0xcfccc2], ['I', 4.6, 5.6, 3.72, 4.35, 0, 0.5, 0xcfccc2], ['I', 13.2, 14.1, 3.6, 4.25, 0, 0.45, 0xcfccc2],
    ['I', 6.3, 9.9, 3, 3.42, 0, 0.55, 0x3a7a37],
    ['K', 4.5, 6.7, -0.5, 1.05, 0, 0.8, CONC], ['K', 4.7, 6.5, -0.5, 0.7, 0.8, 1.15, CONC], ['K', 4.7, 6.5, -0.5, 0.35, 1.15, 1.5, CONC], ['K', 4.75, 4.95, 1.05, 3.95, 0, 0.1, 0xb99b7c], ['K', 6.35, 6.55, 1.05, 3.95, 0, 0.1, 0xb99b7c],
    ['K', 0.9, 4.6, -0.6, 0.6, 2, 2.2, CONC], ['K', 6.5, 7.98, -0.6, 0.6, 2, 2.2, CONC], ['S', 0, 1, -0.6, 0.6, -0.2, 0, CONC], ['C', 0, 1.41, -0.6, 0.6, -0.2, 0, CONC],
  ],
  rails: [['K', 0.9, 4.6, 0.6, 0.85, 2.1, 'bars', IRON], ['K', 6.5, 7.98, 0.6, 0.85, 2.1, 'bars', IRON], ['K', 4.6, 6.5, 0, 1.4, 2.1, 'bars', IRON], ['K', 2.2, 7.9, -0.1, 0.95, 3.7, 'bars', 0x2c2a29], ['S', 0, 1, 0.6, 0.85, -0.1, 'bars', IRON], ['C', 0, 1.41, 0.6, 0.85, -0.1, 'bars', IRON],
    ['I', 0.8, 6.7, 11.5, 0.5, 1.15, 'bars', 0xd6d3ca], ['I', 10.4, 14.85, 11.5, 0.5, 1.15, 'bars', 0xd6d3ca]],
  boards: [['I', 0.55, 5.7, 0.05, 3.6, 0.06, 'ki dojies', 0.1], ['I', 6.4, 9.8, 0.05, 3, 0.06, 'ki goods', 0.35], ['I', 6.35, 9.75, 3.5, 4.4, 0.1, 'ki asian', 0.15], ['I', 6.3, 9.9, 3, 3.42, 0.58, 'ki asianlong', 0.2], ['I', 9.85, 10.35, 2.1, 2.9, 0.3, 'ki manila'], ['I', 10.35, 14.2, 0.1, 3.4, 0.06, 'ki dini', 0.3],
    ['I', 2.8, 3.8, 3.72, 4.35, 0.53, 'ki cooler'], ['I', 4.6, 5.6, 3.72, 4.35, 0.53, 'ki cooler'], ['I', 13.2, 14.1, 3.6, 4.25, 0.48, 'ki cooler'], ['K', 4.95, 6.35, 1.05, 3.8, 0.06, 'ki irons']],
  pictures: { 'ki dojies': [300, 210, dojies], 'ki goods': [320, 280, goods], 'ki asian': asian, 'ki asianlong': asianLong, 'ki manila': [50, 80, manila], 'ki dini': [380, 325, dini], 'ki cooler': [90, 58, cooler], 'ki irons': [110, 216, irons] },
  glows: [['I', 8.1, 1.2, 2.8, 2, 1.8, 1.1], ['I', 12.3, 1.2, 3, 2, 1.8, 1.1]],
  street: [['plane', 'K', 0.9, 3.1, 1.6], ['bush', 'K', 0.7, 1.1, 2.1], ['bush', 'K', 2, 1, 1.3], ['fan', 'K', 3.2, 1, 0.45], ['bush', 'K', 7.3, 1.2, 0.8], ['cabinet', 'K', -1, 1.4], ['bollard', 'K', -1.6, 3], ['bollard', 'K', -2, 1.8]],
};

/** What hangs in the windows of the beauty shop: the photographs have faces there, here are only the wares. */
const beauty = (a, b, title) => (g, w, h) => {
  fade(g, 0, 0, w, h, a, b), (g.fillStyle = 'rgba(255,255,255,.35)'), g.beginPath(), g.ellipse(w * 0.32, h * 0.5, w * 0.27, h * 0.34, 0.2, 0, 7), g.fill();
  [0.6, 0.73, 0.86].forEach((x, k) => { const y = h * (0.36 + 0.08 * k); bar(g, '#1c1a1d', [w * x, y + h * 0.14, w * 0.09, h * 0.34]), (g.fillStyle = ['#b3202f', '#8c2350', '#d04a55'][k]), g.beginPath(), g.moveTo(w * x, y + h * 0.14), g.lineTo(w * x, y + h * 0.04), g.lineTo(w * (x + 0.09), y), g.lineTo(w * (x + 0.09), y + h * 0.14), g.fill(); });
  says(g, title, w * 0.6, h * 0.12, w * 0.7, 'plain', h * 0.08, '#2b2629'), bar(g, '#17181a', [0, 0, w, 5], [0, h - 5, w, 5], [0, 0, 5, h], [w - 5, 0, 5, h]);
};
function oggiDoor(g, w, h) {
  ground(g, w, h, '#1b1c1e'), fade(g, w * 0.02, h * 0.04, w * 0.96, h * 0.92, '#4c4640', '#8d826f'); const r = dice(23);
  for (let y = 0; y < 6; y++) { bar(g, '#1a1a1b', [w * 0.05, h * (0.38 + 0.09 * y), w * 0.36, 3]); for (let x = 0; x < 15; x++) (g.fillStyle = ['#c98a92', '#e4dcd2', '#7a3a48', '#39363a', '#d6b36a'][Math.floor(r() * 5)]), g.fillRect(w * (0.06 + 0.023 * x), h * (0.32 + 0.09 * y), 5, h * 0.055); }
  bar(g, '#d8d3c4', [w * 0.66, h * 0.62, w * 0.3, h * 0.33]), bar(g, '#b9b29f', [w * 0.66, h * 0.72, w * 0.3, 3], [w * 0.66, h * 0.82, w * 0.3, 3]), bar(g, '#22252a', [w * 0.43, 0, 5, h], [w * 0.63, 0, 5, h], [0, 0, w, 6]);
  for (let k = 0; k < 6; k++) bar(g, '#fff3d4', [w * (0.1 + 0.15 * k), h * 0.1, 14, 5]); says(g, 'oggi', w * 0.81, h * 0.42, w * 0.25, 'round', h * 0.13, '#f4f4f2');
}
const oggi = plate(320, 118, '#2b2c30', [['oggi', 0.47, 'round', 118, '#f6f6f4']]);
const lotto = (g, w, h) => { fade(g, 0, 0, w, h, '#4d534f', '#15181a'), bar(g, '#22211f', [w * 0.32, 0, 6, h], [0, 0, w, 6], [0, 0, 6, h], [w - 6, 0, 6, h]), bar(g, '#d9d63a', [w * 0.04, h * 0.06, w * 0.17, h * 0.09]), bar(g, '#e9e7df', [w * 0.52, h * 0.05, w * 0.42, h * 0.1]), says(g, '56', w * 0.25, h * 0.11, w * 0.12, 'plain', h * 0.09, '#c43a2c'); for (let k = 0; k < 9; k++) bar(g, ['#e6e2d6', '#d08a3a', '#9fb7a6'][k % 3], [w * (0.06 + 0.08 * (k % 3)), h * (0.3 + 0.13 * Math.floor(k / 3)), w * 0.06, h * 0.09]); bar(g, '#a49a86', [w * 0.45, h * 0.68, w * 0.5, h * 0.2]); };

const WHITE = 0xd9d7d0, BLACK = 0x2b2c30, MARBLE = 0xc3bcae, PALE = 0xd3c7a6, UP = [0, 1, 2, 3].map((k) => 4.9 + 3.2 * k);
const white = {
  name: 'kifisias-ilidos oggi', at: AT, seed: 4278, levels: 6, gf: 4.9, fh: 3.2, back: 1, first: 1, sun: true, paint: WHITE, slab: [0.22, 0xcfccc4],
  flats: { rail: 'ornate', iron: 0xd2d0c9, cloth: false },
  ring: [[32, -6.9, 2], [28.9, -2.4, 2], [30.7, -1.2, 0], [23.6, 9.2, 1], [9.3, -0.6, 1], [19.5, -15.4, 0]],
  frames: { I: { wall: 3 }, N: { wall: 4 } },
  storeys: { 3: [[1, 'blind'], [4.4, 'flats'], [7.4, 'blind'], [11.8, 'flats'], [17.33, 'blind']], 4: [[4.2, 'blind'], [13.3, 'flats', { tint: 0xd5865a }], [17.97, 'blind']] },
  plain: [['N', 0, 7.8, -0.8, 4.9, 0, PALE], ['N', 7.8, null, -0.8, 4.9, 0, BLACK], ['I', 0, 12.2, -0.8, 4.9, 0, BLACK], ['I', 12.2, null, -0.8, 4.9, 0, 0x8f8c86, 0.4]],
  panes: [
    ...UP.flatMap((y) => [['N', 1.5, 4.1, y + 0.02, y + 3.18, 0.04, WINDOW, 0, 1, 1], ['N', 14.1, 16.7, y + 0.02, y + 3.18, 0.04, WINDOW, 0, 1, 1], ['I', 4.45, 5.9, y + 0.02, y + 3.18, 0.04, WINDOW, 0, 1, 1], ['I', 5.95, 7.38, y + 0.02, y + 3.18, 0.04, WINDOW, 0, 1, 1], ['I', 12.8, 15.3, y + 0.02, y + 3.18, 0.04, WINDOW, 0, 1, 1]]),
    ['N', 5.7, 6.9, 0.1, 2.7, 0.05, DOOR],
  ],
  boxes: [
    ['N', 7.7, 17.97, 4.6, 4.86, 0, 1.2, 0x232427], ['I', 0, 12.2, 4.6, 4.86, 0, 1.2, 0x232427], ['N', 17.95, 19.1, 4.61, 4.85, 0, 1.19, 0x232427],
    ['N', 0.3, 1.2, -0.8, 3.7, 0, 0.1, MARBLE], ['N', 3.9, 5.6, -0.8, 3.7, 0, 0.1, MARBLE], ['N', 7, 7.8, -0.8, 3.7, 0, 0.1, MARBLE], ['N', 5.6, 7, 2.8, 3.7, 0, 0.1, MARBLE], ['N', 5.6, 5.72, 0.1, 2.8, 0, 0.14, 0xb08d3e], ['N', 6.88, 7, 0.1, 2.8, 0, 0.14, 0xb08d3e], ['N', 6.25, 6.33, 0.1, 2.7, 0, 0.12, 0xb08d3e],
    ['N', 4.5, 4.7, 2.2, 2.65, 0.1, 0.32, 0x24221f], ['N', 7.3, 7.5, 2.2, 2.65, 0.1, 0.32, 0x24221f],
    ['N', 7.9, 8.4, -0.8, 4.6, 0, 0.12, 0x36373b], ['N', 11.1, 12.2, -0.8, 4.6, 0, 0.12, 0x36373b], ['N', 16.4, 17.9, -0.8, 4.6, 0, 0.12, 0x36373b], ['N', 11.4, 17.6, -0.5, 0.12, 0, 0.7, 0xc9c6be],
    ['I', 10.3, 11, 3.3, 4, 0, 0.45, 0xcfccc2], ['N', 0.3, 0.9, -0.2, 0.9, 1, 1.3, 0xb8691f], ['N', 0, 4.2, 17.55, 17.75, 0, 0.35, WHITE], ['N', 13.3, 17.97, 17.55, 17.75, 0, 0.35, WHITE], ['I', 0, 17.3, 17.56, 17.74, 0, 0.35, WHITE],
  ],
  cloths: [['N', 4.6, 9, 17.3, 1.2, 0.5, 0xb9b5aa], ['N', 9.1, 13, 17.3, 1.2, 0.5, 0x8f3f36]],
  boards: [['N', 1.25, 3.85, 0.05, 3.1, 0.06, 'ki lotto', 0.15], ['N', 1, 4.2, 3.75, 4.5, 0.14, 'ki orange', 0.25], ['N', 8.45, 11.05, 0.25, 3.5, 0.06, 'ki lipstick', 0.2], ['N', 12.25, 16.35, 0.12, 3.5, 0.06, 'ki oggidoor', 0.4], ['N', 12.7, 16, 3.35, 4.5, 0.2, 'ki oggi', 0.7],
    ['I', 0.15, 2.65, 3.6, 4.5, 0.15, 'ki oggi', 0.7], ['I', 1.1, 3, 0.3, 3.4, 0.06, 'ki lipstick', 0.2], ['I', 3.5, 5.4, 0.3, 3.4, 0.06, 'ki volume', 0.2], ['I', 5.9, 7.8, 0.3, 3.4, 0.06, 'ki lipstick', 0.2],
    ['I', 10.3, 11, 3.3, 4, 0.48, 'ki cool2'], ['I', 13.8, 16.6, 0, 3.1, 0.06, 'ki garage']],
  pictures: { 'ki lotto': [210, 246, lotto], 'ki orange': [320, 75, (g, w, h) => { ground(g, w, h, '#dc8a22'), bar(g, '#8f2f22', [w * 0.94, 0, w * 0.06, h]), bar(g, '#e6d9b8', [w * 0.6, 0, w * 0.34, h]), strokes(g, '#7a3a18', w * 0.05, h * 0.2, w * 0.48, 3, h * 0.22, 5), strokes(g, '#3d4a86', w * 0.63, h * 0.25, w * 0.27, 2, h * 0.28, 8); }],
    'ki lipstick': [220, 280, beauty('#d9c4bd', '#a98a84', 'MATTE LIPSTICK')], 'ki volume': [190, 280, beauty('#cdb6d2', '#7b4f86', 'BIG VOLUME')], 'ki oggidoor': [350, 288, oggiDoor], 'ki oggi': oggi, 'ki cool2': [70, 70, cooler], 'ki garage': [140, 155, roller('#5b626c', '#434952')] },
  glows: [['N', 14.3, 1.4, 3.4, 2.6, 2, 1.3], ['N', 9.7, 1.2, 2.6, 2, 1.8, 0.9], ['I', 4.4, 1.2, 4, 2, 1.8, 0.8]],
  street: [['clear', 'N', 4.5, 1.6, 1.5, 'tree'], ['clear', 'N', 14, 1.4, 1.5, 'tree'], ['mulberry', 'N', -0.2, 1.6, 1.2], ['mulberry', 'N', -9.6, 1.6, 0.8], ['fan', 'N', -10.8, 0.8, 1.3], ['fan', 'N', -3.4, 0.8, 1.2], ['mulberry', 'I', 21.5, 1.1, 1], ['mulberry', 'I', 28.8, 1.1, 1]],
};

function atrium(g, w, h) {
  ground(g, w, h, '#77766f'); fade(g, w * 0.02, h * 0.02, w * 0.96, h * 0.16, '#c9cbbd', '#a9ab9c'), fade(g, w * 0.02, h * 0.2, w * 0.96, h * 0.32, '#6f9a92', '#2c3f3c'), fade(g, w * 0.02, h * 0.55, w * 0.5, h * 0.42, '#4d5551', '#1e2322');
  const r = dice(31); for (let k = 0; k < 22; k++) bar(g, ['#a7c9c0', '#d9ddd4', '#53766f'][k % 3], [w * (0.06 + 0.8 * r()), h * (0.28 + 0.18 * r()), 12, 10]); for (let k = 0; k < 9; k++) bar(g, ['#c9b89a', '#8d6a52', '#d8d6cc'][k % 3], [w * (0.05 + 0.4 * r()), h * (0.8 + 0.08 * r()), 16, 10]);
  bar(g, '#3a3c3a', [w * 0.55, h * 0.55, w * 0.42, h * 0.43]); for (let y = 0.57; y < 0.96; y += 0.025) bar(g, '#565955', [w * 0.57, h * y, w * 0.38, 3]); bar(g, '#d9dad5', [w * 0.68, h * 0.9, w * 0.17, h * 0.05]);
}
const lobby = (g, w, h) => { ground(g, w, h, '#4b4844'), fade(g, w * 0.04, h * 0.03, w * 0.4, h * 0.3, '#6d6f6a', '#393b39'), fade(g, w * 0.5, h * 0.03, w * 0.46, h * 0.3, '#7a7c76', '#3c3e3c'), bar(g, '#2c2a28', [0, h * 0.36, w, h * 0.1]), (g.strokeStyle = '#b9b5aa'), (g.lineWidth = 2), g.beginPath(), g.arc(w * 0.5, h * 0.41, h * 0.03, 0, 7), g.stroke(), fade(g, w * 0.05, h * 0.48, w * 0.3, h * 0.5, '#6c6d66', '#2a2b29'), fade(g, w * 0.4, h * 0.48, w * 0.5, h * 0.5, '#8b8a78', '#33342f'); };

const VIOLET = 0x55545e, STONE = 0x6e6860;
const violet = {
  name: 'kifisias-ilidos violet', at: AT, seed: 9873, levels: 7, gf: 5.6, fh: 3.05, back: 0, first: 1, sun: true, paint: 0xa1988e, slab: [0.36, 0xd3d5d4],
  flats: { rail: 'wall', iron: VIOLET, cloth: 0xb9a99c },
  ring: [[-8, 26.1, 1], [0.8, 13.3, 2], [12, 21.5, 2], [2.5, 34.6, 0]],
  rails: [['F', 0, 4.4, -0.1, 0.95, 2.1, 'bars', 0x2c2a29]],
  frames: { F: { wall: 0 } }, storeys: { 0: [[7.75, 'flats'], [15.53, 'flats']] },
  plain: [['F', 0, null, -0.8, 5.6, 0, STONE, 0.3]],
  panes: [['F', 1, 2.9, 0.1, 2.5, 0.05, SHOP, SMALL], ['F', 1, 2.9, 2.75, 4.7, 0.05, SHOP, SMALL], ['F', 10.5, 13.6, 0.05, 2.75, 0.05, BIG, CAFE, 2], ['F', 14, 15.4, 0.6, 2.7, 0.05, SHOP, CAFE]],
  boxes: [['F', 10.15, 10.3, -0.8, 5.2, 0, 0.3, 0x9c2a2c], ['F', 13.7, 13.85, -0.8, 5.2, 0, 0.3, 0x9c2a2c], ['F', 10.3, 13.7, 2.75, 3.25, 0, 0.5, 0x1b1a1a], ['F', 14, 15.5, -0.5, 0.95, 0.05, 0.6, 0xd6d4cd], ['F', 7.5, 10.1, -0.5, 0.15, 0, 0.6, 0xb9b3a6],
    ['F', 4.9, 12.4, 2.5, 2.66, 1.3, 2.4, 0x8b9a96], ['F', 4.95, 5.1, -0.5, 2.5, 1.35, 2.35, 0x34383a], ['F', 8.6, 8.7, -0.5, 2.5, 1.35, 1.45, 0x34383a], ['F', 12.25, 12.35, -0.5, 2.5, 1.35, 1.45, 0x34383a], ['F', 6, 11.6, 0.4, 0.48, 1.4, 1.8, 0x34383a]],
  cloths: [['F', 0.4, 7.5, 8.45, 1.6, 0.4, 0xbfae9f], ['F', 12.6, 15.4, 8.45, 1.6, 0.6, 0xc08a35], ['F', 0.4, 9, 11.5, 1.7, 0.5, 0x3c3a48], ['F', 5.4, 9.2, 17.6, 1.6, 1, 0xb5604f], ['F', 0.4, 5.2, 17.6, 1.6, 0.4, 0xc4aaa0], ['F', 9.6, 14, 17.6, 1.6, 0.5, 0x9db8ac]],
  boards: [['F', 4.2, 7.4, 0.05, 5.1, 0.06, 'ki atrium', 0.15], ['F', 7.55, 10.05, 0.15, 4.6, 0.06, 'ki lobby', 0.08], ['F', 10.4, 13.6, 3.7, 5.1, 0.12, 'ki delizia', 0.3], ['F', 10.3, 13.7, 2.75, 3.25, 0.53, 'ki bistro', 0.4], ['F', 13.9, 15.5, 3.4, 4.3, 0.3, 'ki kebab', 0.4]],
  pictures: { 'ki atrium': [220, 347, atrium], 'ki lobby': [160, 285, lobby], 'ki delizia': plate(290, 127, '#383431', [['Delizia', 0.32, 'plain', 46, '#e9e6e0'], ['café bistro', 0.72, 'plain', 38, '#e9e6e0']]), 'ki bistro': plate(340, 50, '#171616', [['Cafe Bistro', 0.54, 'slab', 38, '#efede8']]), 'ki kebab': plate(170, 95, '#e6e3dc', [['KEBAB', 0.4, 'slab', 48, '#a8242a']]) },
  glows: [['F', 12, 1.2, 3.2, 2, 1.8, 1.2]],
};

const mint = '#8fd9b6', RED = '#c4202c';
const fotoSign = (g, w, h) => { ground(g, w, h, mint), says(g, 'Φ', w * 0.08, h * 0.45, w * 0.16, 'brush', h * 0.95, '#c0304a'), says(g, 'ΩΤΟΤΥΠΙΚΟ ΚΕΝΤΡΟ', w * 0.57, h * 0.6, w * 0.8, 'comic', h * 0.42, '#23302c'); };
const redPanel = (g, w, h) => { ground(g, w, h, RED); for (let k = 0; k < 5; k++) bar(g, '#8a1a22', [w * 0.32, h * (0.38 + 0.1 * k), w * 0.42, h * 0.035]), bar(g, '#3b2326', [w * 0.82, h * (0.2 + 0.12 * k), w * 0.08, h * 0.035]); };
const copies = (seed, sign) => (g, w, h) => {
  fade(g, 0, 0, w, h, '#59645c', '#22261f'); const r = dice(seed);
  for (let k = 0; k < 26; k++) bar(g, ['#ecebe4', '#d9a63a', '#b8342f', '#5d8a56', '#9fb6c9'][Math.floor(r() * 5)], [w * r() * 0.92, h * (0.35 + 0.5 * r()), 14 + 16 * r(), 10 + 14 * r()]);
  bar(g, '#ecebe4', [w * 0.04, h * 0.3, w * 0.12, h * 0.55]), strokes(g, '#b0483f', w * 0.05, h * 0.34, w * 0.1, 7, h * 0.07, seed + 1);
  if (sign) bar(g, '#e8e4d4', [w * 0.3, h * 0.44, w * 0.56, h * 0.2]), says(g, 'SCANNING  PRINTING', w * 0.58, h * 0.54, w * 0.52, 'plain', h * 0.1, '#20303a');
  bar(g, '#24272a', [w * 0.24, 0, 6, h], [0, 0, w, 5], [0, h - 5, w, 5], [w - 5, 0, 5, h], [0, 0, 5, h]);
};
const money = (g, w, h) => { ground(g, w, h, RED), (g.fillStyle = '#fff'), g.beginPath(), g.arc(w * 0.1, h * 0.45, h * 0.24, 0, 7), g.fill(), says(g, 'MoneyGram', w * 0.36, h * 0.46, w * 0.4, 'plain', h * 0.34, '#fff'), strokes(g, '#f0d4d4', w * 0.63, h * 0.15, w * 0.32, 5, h * 0.15, 9); };
const cash = (g, w, h) => { ground(g, w, h, '#aeb0ab'); for (let y = 3; y < h * 0.24; y += 6) bar(g, '#82857f', [0, y, w, 2]); fade(g, w * 0.08, h * 0.25, w * 0.46, h * 0.75, '#5e5f58', '#2b2a27'), bar(g, '#e2d334', [w * 0.56, h * 0.62, w * 0.4, h * 0.34]), bar(g, RED, [w * 0.56, h * 0.28, w * 0.4, h * 0.13], [w * 0.56, h * 0.46, w * 0.4, h * 0.13]), says(g, 'MoneyGram', w * 0.76, h * 0.345, w * 0.36, 'plain', h * 0.05, '#fff'), says(g, 'MoneyGram', w * 0.76, h * 0.525, w * 0.36, 'plain', h * 0.05, '#fff'); };
const strip = (g, w, h) => { ground(g, w, h, '#eceae2'); [['#d2443c', 0.03], ['#4a8bc0', 0.24], ['#e6d02e', 0.42], ['#eceae2', 0.62], ['#b13a6a', 0.82]].forEach(([c, y], k) => (bar(g, c, [3, h * y, w - 6, h * 0.17]), strokes(g, k === 3 ? '#c0392f' : '#2a2a2c', w * 0.15, h * (y + 0.03), w * 0.7, 3, h * 0.045, 20 + k))); };
const nails = (g, w, h) => { ground(g, w, h, '#1c1c1e'); for (let x = 3; x < w; x += 9) bar(g, '#38383b', [x, 0, 3, h * 0.27]); for (let y = h * 0.3; y < h; y += 6) bar(g, '#303033', [0, y, w, 2.5]); says(g, 'MC', w * 0.5, h * 0.15, w * 0.3, 'round', h * 0.12, '#c99a4a'); };

const MINT = 0x8fd9b6, OCHRE = 0xbf9468;
const copy = {
  name: 'kifisias-ilidos copy', at: AT, seed: 9874, levels: 4, gf: 4.4, fh: 3.1, back: 1, first: 1, sun: false, paint: OCHRE, slab: [0.24, 0xbdb3a3], worn: 0.25,
  flats: { rail: 'bars', iron: 0xd0ccc2, cloth: 0xc8bfae },
  ring: [[13.4, 22.6, 0], [18.2, 16.4, 1], [36.3, 30.2, 1], [31.4, 36.4, 0]],
  frames: { P: { wall: 1 }, Q: { wall: 2 } }, storeys: { 1: [[0.6, 'blind'], [11.8, 'flats'], [17, 'blind'], [22.76, 'flats']], 2: [[7.9, 'flats']] },
  plain: [['P', 0, 13.9, -0.8, 4.4, 0, MINT], ['P', 13.9, null, -0.8, 4.4, 0, 0xa2917b, 0.3], ['Q', 0, null, -0.8, 4.4, 0, MINT]],
  panes: [...[4.4, 7.5].flatMap((y) => [['P', 11.85, 14.35, y + 0.02, y + 3.08, 0.04, WINDOW, 0, 1, 1], ['P', 14.4, 16.9, y + 0.02, y + 3.08, 0.04, WINDOW, 0, 1, 1]]), ['P', 0.6, 4, 0.5, 3, 0.05, BIG, OFFICE, 2], ['P', 14.6, 15.7, 0, 2.7, 0.05, DOOR], ['Q', 1, 6.8, 0.5, 3, 0.05, BIG, OFFICE, 3]],
  boxes: [['P', 0, 22.7, 4.15, 4.42, 0, 1, 0xbdb3a3], ['P', 0.5, 2.3, 3.06, 3.32, 0, 0.12, 0x2a1214], ['P', 10, 13.2, -0.5, 0.55, 0, 0.1, 0xa9a69e], ['P', 19.1, 20, 3.5, 4.05, 0, 0.45, 0xcfccc2]],
  boards: [['P', 3.4, 7.9, 3.2, 4.1, 0.05, 'ki foto', 0.15], ['P', 4.9, 7.9, 0.4, 3.1, 0.06, 'ki copies', 0.25], ['P', 8, 9.9, 0, 3.1, 0.12, 'ki red', 0.05], ['P', 10, 13.2, 0.55, 3.1, 0.06, 'ki scans', 0.25], ['P', 13.25, 13.85, 0.9, 2.8, 0.06, 'ki strip'], ['P', 15.9, 18.9, 3.1, 3.85, 0.3, 'ki money', 0.4], ['P', 16.2, 18.7, 0, 3.05, 0.06, 'ki cash', 0.2], ['P', 19.2, 22.5, 0, 4.1, 0.06, 'ki nails'],
    ['P', 0.5, 2.3, 3.06, 3.32, 0.15, 'ki led', 0.7]],
  pictures: { 'ki foto': [430, 86, fotoSign], 'ki copies': [250, 225, copies(41, false)], 'ki red': [110, 180, redPanel], 'ki scans': [290, 231, copies(57, true)], 'ki strip': [60, 190, strip], 'ki money': [300, 75, money], 'ki cash': [200, 244, cash], 'ki nails': [200, 248, nails], 'ki led': [120, 18, (g, w, h) => { ground(g, w, h, '#1a0d0e'); for (let x = 4; x < w - 4; x += 7) bar(g, '#e0392c', [x, 4 + (x % 3), 4, h - 9]); }] },
  glows: [['P', 9, 1.3, 5, 2, 1.9, 0.9], ['P', 17.4, 1.2, 2.2, 2, 1.8, 0.8]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '28_20': { 9876: brown, 4278: white, 9873: violet, 9874: copy } };
