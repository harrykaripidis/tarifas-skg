// Κυρίλλου Λουκάρεως with Παράσχου in Αμπελόκηποι. Measured on Mapillary 595951778770723, 1200601420697164, 602702724845107, 2076893212501553 and 812956279872041 (May 2022), and on 565259685713982 and 271728408530254 (January 2023) for Παράσχου.
// The map draws Παράσχου some 5 m too narrow: the house of the copy shop begins that much further back than its outline there, or its side with the shop windows could not be seen from Λουκάρεως.
// Παράσχου falls away to the west and the game's street does not: the shop front there stands a little higher than on Λουκάρεως, so that a door fits under it.
import { BIG, DOOR, OFFICE, WINDOW, ground, plate, says } from './draw.js';

const AT = [1507, -1494];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const strokes = (g, x, y, w, h, rows, col, seed = 5) => { const r = dice(seed); g.fillStyle = col; for (let k = 0; k < rows; k++) g.fillRect(x, y + (h * k) / rows, w * (0.55 + 0.45 * r()), Math.max(1.5, (h / rows) * 0.42)); };
const scribble = (col, back, seed) => (g, w, h) => {
  ground(g, w, h, back); const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = 2.6), (g.lineCap = 'round');
  for (let k = 0; k < 6; k++) { let x = w * (0.06 + 0.15 * k), y = h * (0.3 + 0.4 * r()); g.beginPath(), g.moveTo(x, y); for (let n = 0; n < 4; n++) g.quadraticCurveTo(x + w * 0.12 * r(), h * r(), (x += w * 0.045), (y = h * (0.15 + 0.7 * r()))); g.stroke(); }
};

const LEAF = '#4f7d33', BLACK = '#2c2b2a';
const sunset = (g, x, y, r, col) => { g.fillStyle = col; g.beginPath(), g.arc(x, y, r, Math.PI, 0), g.fill(); for (let k = 0; k < 3; k++) g.fillRect(x - r * (0.95 - 0.2 * k), y + r * (0.12 + 0.24 * k), r * (1.9 - 0.4 * k), r * 0.12); };
function artcopy(g, w, h) { ground(g, w, h, '#e9ebea'), sunset(g, w * 0.55, h * 0.5, w * 0.27, '#8d9391'), says(g, 'art copy', w * 0.5, h * 0.6, w * 0.8, 'plain', h * 0.2, '#2f5a35'); }
function insurer(g, w, h) {
  ground(g, w, h, '#1c4f63'), (g.fillStyle = '#d5e3e6'), g.fillRect(0, 0, w, 3), g.fillRect(0, h - 3, w, 3);
  says(g, 'BK', w * 0.17, h * 0.32, w * 0.26, 'plain', h * 0.44, '#eef5f5', 800), strokes(g, w * 0.42, h * 0.12, w * 0.45, h * 0.4, 2, '#dfeaec');
  says(g, 'ΑΣΦΑΛΙΣΤΙΚΟ ΠΡΑΚΤΟΡΕΙΟ', w * 0.5, h * 0.68, w * 0.92, 'plain', h * 0.17, '#f2f6f6'), strokes(g, w * 0.08, h * 0.86, w * 0.8, h * 0.08, 1, '#9fbcc4');
}
const fascia = (wide, words) => (g, w, h) => { ground(g, w, h, BLACK); for (const [text, u, a] of words) says(g, text, (u / wide) * w, h * 0.5, (a / wide) * w, 'plain', h * 0.68, '#ecebe6', 500); };
/** The shop windows: glass between white frames, with goods and posters behind. what: [from, to, 'glass' | 'poster' | 'green' | 'door'] as parts of the width */
const shop = (what) => (g, w, h) => {
  ground(g, w, h, '#c9c9c2'); const r = dice(23);
  for (const [a, z, kind] of what) {
    const x = a * w + 3, b = (z - a) * w - 6;
    if (kind === 'green') { (g.fillStyle = LEAF), g.fillRect(x - 3, 0, b + 6, h), strokes(g, x + 4, h * 0.08, b * 0.8, h * 0.5, 9, '#c9dcb4', 7), sunset(g, x + b * 0.4, h * 0.76, b * 0.24, '#dfe9d2'), says(g, 'art copy', x + b * 0.5, h * 0.85, b * 0.85, 'plain', h * 0.07, '#ffffff'); continue; }
    const f = g.createLinearGradient(x, 0, x + b, h); f.addColorStop(0, '#5a6e6c'), f.addColorStop(1, '#23292a'), (g.fillStyle = f), g.fillRect(x, 4, b, h - 8);
    if (kind === 'glass') for (let k = 0; k < 18; k++) (g.fillStyle = ['#3f7f9c', '#d6d2c4', '#a8573a', '#e8e6de', '#7b8f56'][k % 5]), g.fillRect(x + (b - 22) * r(), h * (0.35 + 0.5 * r()), 8 + 13 * r(), h * 0.09);
    if (kind === 'poster') { (g.fillStyle = '#d8d2b8'), g.fillRect(x + 4, 8, b - 8, h - 16), (g.fillStyle = '#8b6b3f'); for (let k = 0; k < 5; k++) g.fillRect(x + 8 + (b - 40) * r(), h * (0.1 + 0.65 * r()), 24, h * 0.13); (g.fillStyle = '#a98a5a'), g.beginPath(); for (let k = 0; k < 6; k++) g.lineTo(x + b / 2 + b * 0.36 * Math.cos((k * Math.PI) / 3), h * 0.5 + b * 0.36 * Math.sin((k * Math.PI) / 3)); g.fill(), says(g, 'art copy', x + b / 2, h * 0.46, b * 0.55, 'plain', h * 0.08, '#e6efd8'), says(g, 'η ποιότητα', x + b / 2, h * 0.55, b * 0.55, 'plain', h * 0.07, '#ffffff'); }
    if (kind === 'door') (g.fillStyle = '#c9c9c2'), g.fillRect(x, h * 0.55, b, 5), (g.fillStyle = '#e6e6e0'), g.fillRect(x + b * 0.78, h * 0.4, 5, h * 0.2);
  }
};
const french = (g, w, h) => { ground(g, w, h, '#e3e1da'); for (const x of [0.06, 0.54]) { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#6d7c80'), f.addColorStop(1, '#2a3032'), (g.fillStyle = f), g.fillRect(w * x, h * 0.05, w * 0.4, h * 0.9), (g.fillStyle = 'rgba(225,222,210,.5)'), g.fillRect(w * (x + 0.04), h * 0.07, w * 0.13, h * 0.86); } };
const lattice = (g, w, h) => { ground(g, w, h, '#ded9cd'); (g.fillStyle = '#4b4741'); for (let i = 0; i < 4; i++) for (let k = 0; k < 6; k++) g.fillRect(w * (0.08 + 0.225 * i), h * (0.04 + 0.16 * k), w * 0.15, h * 0.105); };
const roller = (col, dark) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2); };
function gate(g, w, h) {
  ground(g, w, h, '#8f9fb8'); g.strokeStyle = '#6f7f99'; g.lineWidth = 3; for (let i = 0; i < 4; i++) for (let k = 0; k < 3; k++) g.strokeRect(w * (0.02 + 0.245 * i), h * (0.03 + 0.325 * k), w * 0.23, h * 0.3);
  for (const x of [0.32, 0.56, 0.8]) (g.fillStyle = '#e8eaec'), g.fillRect(w * x, h * 0.4, w * 0.09, h * 0.13), (g.strokeStyle = '#b03a34'), (g.lineWidth = 2), g.beginPath(), g.arc(w * (x + 0.045), h * 0.465, w * 0.026, 0, 7), g.stroke();
}
const CLAY = 0xb8ad9a, TAUPE = 0x91877a, MARBLE = 0x6c6965, CLOTH = 0xd6cbb9, PALE = 0xe4dcc8;
const railGreen = 0x1f5b45;
const pergola = (f, long) => [[f, -1.4, long, 16.2, 16.42, 1.35, 1.5, PALE], ...Array.from({ length: Math.floor(long / 1.05) + 1 }, (_, k) => [f, 0.1 + 1.05 * k, 0.24 + 1.05 * k, 16.22, 16.4, 0, 1.35, PALE])];
const copy = {
  name: 'loukareos-paraschou copy', at: AT, seed: 27335, levels: 5, gf: 4.7, fh: 2.9, back: 0, first: 1, sun: true, paint: CLAY, slab: [0.28, 0xd2c9b7],
  flats: { rail: 'bars', iron: 0x6b665f, cloth: false },
  ring: [[-14.9, -20.2, 2], [-12, -19.5, 2], [-11.1, -23.4, 0], [-1.7, -21.4, 1], [-5, -7, 1], [-17.3, -9.9, 2]],
  frames: { E: { wall: 3 }, P: { wall: 4 } },
  storeys: { 3: [[9.6, 'flats'], [14.77, 'flats']], 4: [[6.2, 'flats'], [12.64, 'flats']] },
  plain: [['E', 0, null, -0.8, 4.7, 0, TAUPE, 0.2], ['P', 0, null, -0.8, 4.7, 0, 0xb5ae9f, 0.25]],
  panes: [['E', 7.6, 10.1, 0.1, 2.5, 0.07, DOOR], ['E', 7.6, 10.1, 2.75, 4, 0.07, BIG, OFFICE]],
  boxes: [
    ['E', 7.2, 11.2, -0.8, 4.42, 0, 0.04, MARBLE], ['E', 7.6, 10.1, 2.5, 2.75, 0, 0.12, 0xa7aaa8], ['E', 14.05, 14.17, 0, 4.42, 0, 0.1, 0xb9b2a4],
    ['E', 0, 0.32, -0.8, 2.9, 0, 0.06, 0x4f7d33], ['P', 12.1, 12.64, -0.8, 2.9, 0, 0.06, 0x4f7d33], ['E', -1.45, -0.02, 3, 3.6, 0, 0.1, 0x1c4f63],
    ['P', 0.3, 1.3, 3.2, 3.95, 0, 0.4, 0xd9d8d1], ['P', 7, 7.1, 0, 4.42, 0, 0.1, 0x8d877b], ['P', 1.45, 1.6, 2.1, 4.4, 0, 0.08, 0x9d968a], ['P', 3.2, 3.35, 2.1, 4.4, 0, 0.08, 0x9d968a],
    ['P', -2.6, -0.02, -0.8, 2.55, -0.35, -0.2, 0x8f9fb8], ['E', 3.9, 4.6, 3.3, 3.85, 0, 0.35, 0xd9d8d1],
    ...pergola('E', 14.7), ...pergola('P', 12.6),
  ],
  rails: [['E', 1.75, 3.5, 1.68, 0.8, 0.12, 'bars', 0xd9d6cd], ['E', 5.75, 7.1, 1.68, 0.8, 0.12, 'bars', 0xd9d6cd], ['E', 11.9, 13.3, 1.68, 0.8, 0.12, 'bars', 0xc9c5ba], ['P', 1.6, 3.2, 2.36, 0.8, 0.12, 'bars', 0xc9c5ba],
    ['P', -2.6, -0.02, 2.55, 0.45, -0.28, 'bars', 0xb9bdc4],
    ['E', 0.5, 2.2, 0, 0.95, 1.9, 'bars', railGreen], ['E', 5.2, 6.7, 0, 0.95, 1.9, 'bars', railGreen], ['E', 11.8, 13.4, 0, 0.95, 1.9, 'bars', railGreen]],
  cloths: [['E', 0.2, 4.4, 7.4, 2, 1.7, CLOTH], ['E', 4.6, 9.2, 7.4, 2, 1.6, CLOTH], ['E', 10.4, 13.6, 7.4, 1.9, 1.6, CLOTH], ['E', 0.2, 4.6, 10.3, 2, 1.7, CLOTH], ['E', 4.8, 9.2, 10.3, 2, 1.7, CLOTH], ['E', 0.2, 4.6, 13.2, 2, 1.7, CLOTH], ['E', 4.8, 9.2, 13.2, 2, 1.6, CLOTH],
    ['P', 0.4, 6, 7.4, 2, 1.7, CLOTH], ['P', 6.4, 12.4, 7.4, 2, 1.7, CLOTH], ['P', 0.4, 6, 13.2, 2, 1.7, CLOTH], ['P', 6.4, 12.4, 13.2, 2, 1.7, CLOTH]],
  boards: [
    ['E', 0.34, 7.15, 1.27, 1.62, 0.1, 'signE', 0.15], ['E', 11.3, 14, 1.27, 1.62, 0.1, 'arts', 0.15], ['E', 0.34, 7.15, 0.08, 1.25, 0.05, 'shopE', 0.15], ['E', 11.4, 13.9, 0.08, 1.25, 0.05, 'shopS', 0.12],
    ['E', 0.4, 1.6, 1.75, 2.85, 0.12, 'logo', 0.1], ['E', 3.6, 5.65, 1.75, 2.8, 0.12, 'insurer', 0.15], ['E', -1.44, -0.03, 3.02, 3.58, 0.13, 'insurer', 0.15], ['E', 11.9, 13.3, 2.4, 3.65, 0.06, 'shutter'], ['E', 1.75, 3.5, 1.68, 3.65, 0.05, 'french'], ['E', 5.75, 7.1, 1.68, 3.65, 0.05, 'french'],
    ['P', 0.35, 2.82, 1.95, 2.3, 0.1, 'arts', 0.15], ['P', 3.65, 6.95, 1.95, 2.3, 0.1, 'books', 0.15], ['P', 7.15, 12.05, 1.95, 2.3, 0.1, 'photo', 0.15],
    ['P', 0.35, 6.95, 0, 1.93, 0.06, 'shopP', 0.15], ['P', 7.15, 12.05, 0, 1.93, 0.06, 'shopQ', 0.15], ['P', 1.6, 3.2, 2.36, 4.35, 0.05, 'shutter'], ['P', 4.3, 5, 3, 4.1, 0.05, 'lattice'], ['P', 6.1, 6.8, 3, 4.1, 0.05, 'lattice'],
    ['P', 3.42, 3.72, 2.75, 2.95, 0.05, 'n147'], ['E', 9.65, 10.05, 2.53, 2.73, 0.14, 'n17'], ['P', -2.58, -0.04, 0, 2.5, -0.17, 'gate'],
  ],
  pictures: {
    signE: [680, 36, fascia(6.8, [['βιβλιοχαρτοπωλείο', 2, 3], ['φωτοτυπικό κέντρο', 5.2, 2.9]])], arts: [270, 36, fascia(2.7, [['γραφικές τέχνες', 1.35, 2.3]])], books: [330, 36, fascia(3.3, [['βιβλιοχαρτοπωλείο', 1.65, 2.9]])], photo: [490, 36, fascia(4.9, [['φωτοτυπικό κέντρο', 2.4, 3]])],
    shopE: [680, 118, shop([[0, 0.2, 'glass'], [0.2, 0.46, 'glass'], [0.46, 0.53, 'green'], [0.53, 0.78, 'glass'], [0.78, 1, 'glass']])], shopS: [250, 118, shop([[0, 0.34, 'poster'], [0.34, 0.68, 'glass'], [0.68, 1, 'glass']])],
    shopP: [660, 193, shop([[0, 0.15, 'door'], [0.15, 0.37, 'poster'], [0.37, 0.5, 'green'], [0.5, 0.65, 'glass'], [0.65, 0.77, 'door'], [0.77, 1, 'glass']])], shopQ: [490, 193, shop([[0, 0.3, 'glass'], [0.3, 0.62, 'glass'], [0.62, 1, 'glass']])],
    french: [170, 190, french], logo: [130, 119, artcopy], insurer: [246, 126, insurer], shutter: [100, 134, roller('#a59d90', '#827a6d')], lattice: [70, 110, lattice], gate: [254, 250, gate],
    n147: plate(40, 27, '#2a3b7a', [['147', 0.54, 'plain', 18, '#f2f2ee']]), n17: plate(50, 25, '#b9bcba', [['17', 0.54, 'plain', 20, '#2b2b2b']]),
  },
  street: [['clear', 'E', 3, 2, 4, 'tree'], ['clear', 'E', 11, 2, 4, 'tree'], ['mulberry', 'E', 4.3, 1.5, 0.75], ['mulberry', 'E', 14.5, 1.5, 0.75]],
  glows: [['P', 5, 1.2, 3, 2.4, 1.6, 0.9], ['E', 3.6, 1.2, 3, 1.4, 1.2, 0.7]],
};

const HONEY = 0xd3bb8c, WORN = '#c2a772', TRIM = 0xe2dccd;
const slats = (g, w, h) => { ground(g, w, h, '#b9a988'); (g.fillStyle = '#8b7d62'), g.fillRect(w * 0.49, 0, 3, h); for (let i = 0; i < 6; i++) for (let k = 0; k < 7; k++) g.fillRect(w * (0.05 + 0.158 * i), h * (0.06 + 0.13 * k), w * 0.09, h * 0.07); };
function irondoor(g, w, h) { ground(g, w, h, '#25221f'); g.strokeStyle = '#8f8570'; g.lineWidth = 2; for (let i = 0; i < 4; i++) for (let k = 0; k < 8; k++) g.beginPath(), g.arc(w * (0.14 + 0.24 * i), h * (0.07 + 0.123 * k), w * 0.1, 0, 7), g.stroke(); g.strokeRect(2, 2, w - 4, h - 4), g.fillRect(w * 0.49, 0, 3, h); }
const UP = [0, 1, 2].map((k) => 4.6 + 2.95 * k);
// the window that the shader draws fills only the middle half of its pane, so a pane is as large as a storey; y is the sill
const win = (f, mid, y, storey) => [f, mid - 1.45, mid + 1.45, y - 0.65, y + 2.25, 0.04, WINDOW, 0, 1, storey];
const honey = {
  name: 'loukareos-paraschou honey', at: AT, seed: 4843, levels: 5, gf: 4.6, fh: 2.95, back: 1, first: 1, sun: true, paint: HONEY, slab: [0.24, 0xd8c8a2],
  flats: { rail: 'bars', iron: 0x6d6456, cloth: 0xcfc6b2 },
  ring: [[-22.7, 0.9, 1], [-9.1, 3.9, 1], [-12.8, 20.2, 2], [-26.4, 17.1, 2]],
  frames: { K: { wall: 0 }, M: { wall: 1 } },
  storeys: { 0: [[4.2, 'flats'], [9.6, 'blind'], [13.93, 'flats']], 1: [[4.4, 'flats'], [11.4, 'blind'], [16.71, 'flats']] },
  plain: [['K', 0, null, -0.8, 4.6, 0, HONEY, 0.25], ['M', 0, null, -0.8, 4.6, 0, HONEY, 0.2]],
  panes: [
    win('M', 9.7, 2, 1), win('M', 13.8, 2, 1), win('K', 2.7, 2.3, 1), win('K', 7.9, 2.3, 1), win('K', 12.3, 2.3, 1),
    ...UP.flatMap((y, k) => [win('M', 6.35, y + 0.67, k + 1), win('M', 9.3, y + 0.67, k + 1), win('K', 7.2, y + 0.67, k + 1)]),
  ],
  boxes: [
    ['M', 0, 16.7, 1.3, 1.36, 0, 0.05, 0xc2aa7c], ['K', 0, 13.9, 1.86, 1.92, 0, 0.04, 0xc2aa7c],
    ['M', 5.5, 6.05, -0.8, 3.3, 0, 0.12, TRIM], ['M', 7.95, 8.5, -0.8, 3.3, 0, 0.12, TRIM], ['M', 6.05, 7.95, 2.7, 3.3, 0, 0.12, TRIM],
    ...[['M', 9, 10.4, 2], ['M', 13.1, 14.5, 2], ['M', 2, 3.6, 2], ['K', 1.9, 3.5, 2.3], ['K', 7.1, 8.7, 2.3], ['K', 11.6, 13, 2.3]].map(([f, a, z, y]) => [f, a - 0.08, z + 0.08, y - 0.1, y, 0, 0.12, TRIM]),
    ['M', 11, 11.9, 2.6, 3.2, 0, 0.35, 0xdad9d2], ['K', 2.2, 3.1, 1.72, 2.18, 0, 0.35, 0xdad9d2], ['K', 10.3, 11.1, 3, 3.6, 0, 0.35, 0xdad9d2],
    ['K', 0, 13.93, 13.45, 13.7, 0, 0.12, 0xd8c8a2], ['M', 0, 16.71, 13.45, 13.7, 0, 0.12, 0xd8c8a2],
  ],
  rails: [['M', 4.6, 5.9, 0, 0.95, 1.9, 'bars', railGreen], ['M', 11, 12.4, 0, 0.95, 1.9, 'bars', railGreen], ['M', 14.4, 16, 0, 0.95, 1.9, 'bars', railGreen]],
  cloths: [['M', 11.8, 16.4, 10.2, 1.9, 1.7, 0xb9b1a2], ['K', 0.3, 4, 13.2, 1.6, 0.9, 0xd9cfae]],
  hedges: [['M', 0.8, 5.4, 13.6, 0.2]],
  boards: [
    ['M', 6.06, 7.94, 0, 2.68, 0.06, 'iron'], ['K', 5.7, 6.8, 0, 2.2, 0.05, 'iron'], ['M', 2, 3.6, 2, 3.5, 0.05, 'blind'],
    ...[[4, 5.1], [9.4, 10.5], [13.2, 14.5]].map(([a, z]) => ['M', a, z, 0.15, 1.1, 0.05, 'slats']), ['K', 1.9, 3.4, 0.1, 1.6, 0.05, 'slats'], ['K', 7.2, 8.8, 0.2, 1.75, 0.05, 'slats'], ['K', 11.8, 13, 0.2, 1.75, 0.05, 'slats'],
    ['M', 15.2, 16.55, 1.65, 2.15, 0.05, 'typing'], ['K', 0.7, 1.4, 1.95, 2.3, 0.05, 'typing'], ['M', 15.8, 16.5, 2.45, 2.85, 0.05, 'loukareos'], ['K', 0.15, 0.85, 2.5, 2.9, 0.05, 'paraschou'],
    ['M', 1.4, 3.8, 1.42, 1.86, 0.05, 'tagA'], ['K', 3.8, 5.5, 0.9, 1.7, 0.05, 'tagB'], ['K', 0.1, 1.7, 0.7, 1.6, 0.05, 'tagA'], ['K', 9.4, 11.3, 0.8, 1.75, 0.05, 'tagB'],
  ],
  pictures: {
    iron: [150, 210, irondoor], slats: [120, 110, slats], blind: [120, 112, roller('#b9b8a4', '#96957f')],
    typing: [170, 63, (g, w, h) => { ground(g, w, h, '#cdbd98'), says(g, 'ΕΠΙΔΟΣΕΙΣ - ΕΚΤΕΛΕΣΕΙΣ', w / 2, h * 0.2, w * 0.96, 'plain', h * 0.3, '#2c3f78'), strokes(g, w * 0.06, h * 0.42, w * 0.88, h * 0.28, 2, '#5a628c'), strokes(g, w * 0.06, h * 0.78, w * 0.9, h * 0.2, 1, '#a8412f'); }],
    loukareos: plate(100, 57, '#23599a', [['ΟΔΟΣ', 0.2, 'plain', 13, '#eef3f7'], ['ΚΥΡΙΛΛΟΥ', 0.5, 'plain', 16, '#eef3f7'], ['ΛΟΥΚΑΡΕΩΣ', 0.8, 'plain', 16, '#eef3f7']]), paraschou: plate(100, 57, '#23599a', [['ΟΔΟΣ', 0.25, 'plain', 14, '#eef3f7'], ['ΠΑΡΑΣΧΟΥ', 0.65, 'plain', 18, '#eef3f7']]),
    tagA: [200, 60, scribble('#4a4238', WORN, 11)], tagB: [180, 80, scribble('#3b3631', WORN, 29)],
  },
  street: [['clear', 'M', 3, 2, 4, 'tree'], ['clear', 'M', 12, 2, 4, 'tree'], ['mulberry', 'M', 4.3, 1.5, 0.95], ['mulberry', 'M', 13.2, 1.5, 0.8]],
};

const SAND = 0xd9c8a6, JADE = 0x7fae9a, ROSE = 0xa65d66;
function glazing(g, w, h) {
  const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#5f8b8c'), f.addColorStop(0.5, '#35585a'), f.addColorStop(1, '#4b7a70'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  const rows = [0, 0.13, 0.24, 0.42, 0.52, 0.62, 0.86, 1]; rows.slice(1).forEach((y, k) => { if (k % 2) (g.fillStyle = 'rgba(110,165,145,.55)'), g.fillRect(0, rows[k] * h, w, (y - rows[k]) * h); });
  g.fillStyle = '#b4c2bd'; for (const y of rows) g.fillRect(0, y * h - 2, w, 4); for (let k = 0; k <= 5; k++) g.fillRect((w * k) / 5 - 2, 0, 4, h);
}
function garage(g, w, h) {
  ground(g, w, h, '#1b1a1a'); const f = g.createLinearGradient(0, 0, w, 0); f.addColorStop(0, '#5b1c1c'), f.addColorStop(0.45, '#2a1a19'), f.addColorStop(1, '#141414'), (g.fillStyle = f), g.fillRect(0, 0, w, h * 0.8);
  (g.fillStyle = '#6a3a30'), g.fillRect(0, h * 0.86, w, h * 0.14); for (const [x, c] of [[0.1, '#3a3d42'], [0.44, '#a9adb0']]) (g.fillStyle = c), g.beginPath(), g.roundRect(w * x, h * 0.55, w * 0.26, h * 0.3, 10), g.fill(), g.beginPath(), g.roundRect(w * (x + 0.04), h * 0.38, w * 0.18, h * 0.24, 9), g.fill(), (g.fillStyle = '#14181b'), g.fillRect(w * (x + 0.06), h * 0.42, w * 0.14, h * 0.13);
}
const passage = (g, w, h) => { ground(g, w, h, '#1f1d1c'); (g.fillStyle = '#6d4f43'), g.fillRect(w * 0.05, 0, w * 0.5, h * 0.85), (g.fillStyle = '#8d8175'), g.fillRect(0, h * 0.86, w, h * 0.14), (g.fillStyle = '#39454a'), g.fillRect(w * 0.6, h * 0.12, w * 0.32, h * 0.72); };
const noparking = (g, w, h) => { ground(g, w, h, '#eceeed'); (g.strokeStyle = '#b8332e'), (g.lineWidth = 4), g.beginPath(), g.arc(w / 2, h * 0.42, w * 0.32, 0, 7), g.moveTo(w * 0.28, h * 0.22), g.lineTo(w * 0.72, h * 0.62), g.stroke(), strokes(g, w * 0.15, h * 0.82, w * 0.7, h * 0.12, 1, '#333'); };
const jade = {
  name: 'loukareos-paraschou jade', at: AT, seed: 27330, levels: 6, gf: 2.5, fh: 2.9, back: 0, first: 1, sun: true, paint: SAND, slab: [0.24, SAND],
  ring: [[-8.9, -22.8, 2], [-7.7, -28.9, 2], [-12.2, -29.8, 2], [-10.9, -36, 1], [0.8, -33.6, 1], [-1.7, -21.4, 0]],
  frames: { W: { wall: 4 } },
  storeys: { 3: [[11.94, 'blind']], 4: [[12.45, 'blind']] },
  plain: [['W', 0, null, -0.8, 2.5, 0, JADE]],
  panes: [
    ...[8.6, 11.5, 14.4].map((y, k) => ['W', 0.7, 6.9, y, y + 2.1, 0.04, BIG, OFFICE, 4, k + 3]),
    ...[5.9, 8.8, 11.7].flatMap((y, k) => [['W', 8.3, 9.4, y, y + 1.2, 0.04, BIG, OFFICE, 1, k + 2], ['W', 10.1, 11.3, y, y + 1.2, 0.04, BIG, OFFICE, 1, k + 2]]), ['W', 8.6, 11, 14.5, 16.7, 0.06, BIG, OFFICE, 2, 5],
  ],
  boxes: [
    ['W', 0, 1.15, 2.5, 8, 0, 0.1, JADE], ['W', 1.2, 12.45, 2.2, 2.5, 0, 0.08, 0xc9bda2], ['W', 0, 7.2, 7.95, 9, 0, 1, SAND],
    ...[11.2, 14.1, 17].flatMap((y) => [['W', -0.3, 7.3, y - 0.42, y - 0.14, 0, 1.75, ROSE], ['W', -0.3, 7.3, y - 0.14, y, 0, 1.8, 0xd9d3c6]]),
    ['W', 7.4, 8.4, 14.1, 18, 0, 0.3, JADE], ['W', 11.2, 12.45, 14.1, 18, 0, 0.3, JADE], ['W', 8.4, 11.2, 16.9, 18, 0, 0.3, JADE], ['W', 7.85, 8.15, 0.6, 1.95, 0, 0.12, 0xb9bdb9],
  ],
  rails: [...[11.2, 14.1, 17].map((y) => ['W', -0.25, 7.25, y, 0.9, 1.7, 'bars', 0xdcdad2]), ['W', 11.35, 12.4, 0, 0.95, 1.9, 'bars', railGreen]],
  hedges: [['W', 0.5, 6.8, 8.95, 0.5]],
  boards: [['W', 1.2, 6.75, 2.55, 7.9, 0.07, 'glazing'], ['W', 1.4, 6.85, 0, 2.18, 0.04, 'garage', 0.05], ['W', 8.4, 11.3, 0, 2.18, 0.04, 'passage', 0.05], ['W', 0.6, 0.9, 1.2, 1.6, 0.04, 'nopark'], ['W', 7.1, 7.4, 1.2, 1.6, 0.04, 'nopark']],
  pictures: { glazing: [330, 320, glazing], garage: [380, 152, garage], passage: [200, 150, passage], nopark: [40, 53, noparking] },
  street: [['clear', 'W', 6, 2, 5, 'tree'], ['mulberry', 'W', 10.9, 1.5, 0.85]],
};

/** By piece of the map, and there by the number the map has for the house. The trees of the copy shop fall into the piece next to its own, and the test of planted trees looks at the first house that has any: so one whose trees are in its own piece comes first. */
export const PORTRAITS = { '23_21': { 4843: honey }, '23_20': { 27335: copy }, '24_20': { 27330: jade } };
