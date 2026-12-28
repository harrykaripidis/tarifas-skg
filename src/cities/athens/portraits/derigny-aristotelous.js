// Δεριγνύ with Αριστοτέλους, below Πλατεία Βικτωρίας. Measured on Mapillary 625801466163504, 790164996140279, 763733245541532 and 281272281018990 (June 2023), on 157007453621250, 178218218051836, 500893551497786 and 1044774742875069 (August 2022),
// and on 117703970915937, 471685778042989, 292819483040801, 1041597566737644, 529044428800018 and 789936552196809 (April 2022) for what the leaves hide later. See src/world/portrait.js for what the numbers are.
// Bakery and chemist's are narrower in the photographs than on the map: their fronts are spread over the walls of the map, so that nothing stands open towards the houses beside them.
import { BAKERY, BIG, DOOR, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [-469, -2169];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const slats = (g, x, y, w, h, col, dark, step = 7) => { (g.fillStyle = col), g.fillRect(x, y, w, h), (g.fillStyle = dark); for (let k = 2; k < h; k += step) g.fillRect(x, y + k, w, 2); };
/** Words nobody can read, as lines of small strokes. */
const lines = (g, x, y, w, n, step, col, seed = 5) => { const r = dice(seed); g.fillStyle = col; for (let k = 0; k < n; k++) for (let a = 0; a < w * (0.7 + 0.3 * r()); ) { const b = 4 + 12 * r(); g.fillRect(x + a, y + k * step, Math.min(b, w - a), step * 0.45), (a += b + 3); } };
/** Fat letters of the wall painters that spell nothing. */
const tag = (g, x, y, w, h, n, fill, edge, seed) => {
  const r = dice(seed), b = w / n; (g.lineJoin = 'round'), (g.lineCap = 'round');
  for (const [thick, col] of [[h * 0.42, edge], [h * 0.26, fill]]) {
    const q = dice(seed); (g.strokeStyle = col), (g.lineWidth = thick);
    for (let k = 0; k < n; k++) { const a = x + b * (k + 0.5); g.beginPath(), g.moveTo(a - b * 0.3 * q(), y + h * 0.22), g.quadraticCurveTo(a + b * (q() - 0.4), y + h * q(), a - b * 0.2 * q(), y + h * 0.78), g.lineTo(a + b * 0.35, y + h * (0.55 + 0.25 * q())), g.stroke(); }
  }
  g.fillStyle = 'rgba(255,255,255,.75)'; for (let k = 0; k < n; k++) g.beginPath(), g.arc(x + b * (k + 0.2 + 0.6 * r()), y + h * (0.2 + 0.5 * r()), h * 0.035, 0, 7), g.fill();
};
const scrawl = (g, x, y, w, h, col, seed, thick = 3) => { const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = thick), g.beginPath(), g.moveTo(x, y + h * r()); for (let k = 1; k < 8; k++) g.quadraticCurveTo(x + (w * (k - 0.5)) / 7, y + h * r(), x + (w * k) / 7, y + h * r()); g.stroke(); };
const cross = (g, x, y, a, col) => { (g.fillStyle = col), g.fillRect(x - a / 6, y - a / 2, a / 3, a), g.fillRect(x - a / 2, y - a / 6, a, a / 3); };
const sheet = (g, x, y, w, h, back, ink, seed) => { (g.fillStyle = back), g.fillRect(x, y, w, h), (g.fillStyle = ink), g.fillRect(x + w * 0.1, y + h * 0.1, w * 0.8, h * 0.35), lines(g, x + w * 0.12, y + h * 0.55, w * 0.74, 3, h * 0.12, ink, seed); };

/* the bakery */
const PANEL = '#8d9094', BLACK = 0x1f2023, PLASTER = 0xd8c6b2, SLAB = 0xcdc9bf;
const panel = (words) => (g, w, h) => {
  ground(g, w, h, PANEL), (g.strokeStyle = '#c9cacb'), (g.lineWidth = 5), g.strokeRect(2, 2, w - 4, h - 4);
  if (words.length > 1) return words.forEach((t, k) => says(g, t, w / 2, h * (0.3 + 0.42 * k), w * 0.84, 'slab', h * 0.3, '#f1f0ec'));
  (g.fillStyle = '#4a3423'), g.beginPath(), g.moveTo(w * 0.5, h * 0.05), g.lineTo(w * 0.68, h * 0.32), g.lineTo(w * 0.5, h * 0.6), g.lineTo(w * 0.32, h * 0.32), g.fill();
  (g.fillStyle = '#c08a3c'), g.fillRect(w * 0.34, h * 0.25, w * 0.32, h * 0.14), lines(g, w * 0.37, h * 0.29, w * 0.26, 1, h * 0.12, '#3a281a');
  says(g, words[0], w / 2, h * 0.79, w * 0.8, 'slab', h * 0.28, '#f1f0ec');
};
const red = (g, w, h) => { ground(g, w, h, '#17120f'), lines(g, w * 0.06, h * 0.3, w * 0.88, 1, h * 0.95, '#c5502e', 31); };
const bakery = {
  name: 'derigny bakery', at: AT, seed: 4915, levels: 6, gf: 5.1, fh: 3, back: 0, first: 1, sun: true, paint: PLASTER, slab: [0.28, SLAB],
  ring: [[22.9, -14.2, 0], [20.3, 0.3, 1], [6.4, -2.2, 1], [9, -16.7, 0]],
  frames: { S: { wall: 1 }, W: { wall: 2 } },
  flats: { rail: 'bars', iron: 0xd6d4cd, cloth: 0x1f8f78, stripes: false },
  storeys: { 1: [[6.8, 'flats'], [13.7, 'flats'], [14.12, 'blind']], 2: [[0.7, 'blind'], [7.4, 'flats', { cloth: false }], [14.73, 'flats', { cloth: false }]] },
  plain: [['S', 0, null, -0.8, 5.1, 0, BLACK], ['W', 0, 0.8, -0.8, 5.1, 0, PLASTER, 0.5], ['W', 0.8, null, -0.8, 5.1, 0, BLACK]],
  panes: [['W', 1.5, 4.9, 0.4, 3, 0.05, BIG, BAKERY, 2], ['W', 5.5, 7.1, 0, 2.9, 0.05, SHOP, BAKERY], ['W', 7.5, 9.1, 0, 2.9, 0.05, SHOP, BAKERY], ['W', 9.8, 14, 0.4, 3, 0.05, BIG, BAKERY, 2],
    ['S', 0.8, 5, 0.4, 3, 0.05, BIG, BAKERY, 2], ['S', 5.6, 9.2, 0.4, 3, 0.05, BIG, BAKERY, 2], ['S', 10.2, 11.8, 0, 2.7, 0.05, DOOR]],
  boxes: [
    ['W', 5.1, 5.35, -0.8, 5, 0, 0.12, 0x2b2c30], ['W', 9.3, 9.55, -0.8, 5, 0, 0.12, 0x2b2c30], ['S', 5.15, 5.4, -0.8, 5, 0, 0.12, 0x2b2c30], ['S', 9.4, 9.65, -0.8, 5, 0, 0.12, 0x2b2c30],
    ['W', 0.15, 0.75, 3.1, 3.6, 0, 0.35, 0xc9c8c2], ['W', 10.3, 11.1, -0.2, 1.75, 0.5, 1.15, 0xd9b01c], ['W', 10.4, 11, 0.75, 1.55, 1.15, 1.18, 0x2c2a26],
  ],
  cloths: [['W', 1, 5.1, 3.45, 2.1, 0.75, 0xb9b7b2], ['W', 5.2, 9.3, 3.45, 2.1, 0.75, 0xc1bfb9], ['W', 9.4, 14.3, 3.45, 2.1, 0.75, 0xb9b7b2], ['W', 1, 7.2, 7.95, 1.7, 1.4, 0x1fa08c], ['W', 7.7, 14.4, 7.95, 1.7, 1.4, 0x23a893], ['W', 1, 14.4, 16.95, 1.6, 0.8, 0x1f8f78], ['W', 1, 7.2, 19.95, 1.6, 0.7, 0x2b8573]],
  boards: [['W', 1.6, 4.9, 3.62, 4.85, 0.07, 'artos', 0.12], ['W', 5.55, 9.1, 3.62, 4.85, 0.07, 'kafes', 0.12], ['W', 9.8, 14, 3.62, 4.85, 0.07, 'pites', 0.12],
    ['S', 1, 5, 3.4, 4.85, 0.07, 'artos', 0.12], ['S', 5.6, 9.2, 3.4, 4.85, 0.07, 'kafes', 0.12], ['S', 10, 13.8, 3.4, 4.85, 0.07, 'pites', 0.12], ['W', 1.7, 4.7, 2.5, 2.85, 0.08, 'red', 0.3], ['S', 1.2, 4.6, 2.5, 2.85, 0.08, 'red', 0.3]],
  pictures: { artos: [330, 122, panel(['ΑΡΤΟΣ', 'ΓΛΥΚΑ'])], kafes: [350, 122, panel(['ΚΑΦΕΔΕΣ'])], pites: [400, 122, panel(['ΤΥΡΟΠΙΤΕΣ', 'ΠΑΓΩΤΑ'])], red: [240, 30, red] },
  rails: [['W', 1.6, 9.2, -0.1, 0.95, 2.4, 'bars', 0x2b2a28]],
  street: [['clear', 'S', 2.2, 1.7, 2, 'tree'], ['mulberry', 'S', 2.4, 1.7, 1.15], ['mulberry', 'S', 7.4, 1.7, 1.1], ['mulberry', 'S', 12.2, 1.7, 1.1], ['mulberry', 'W', 0.9, 1.9, 0.9], ['planter', 'W', 13.6, 1.2], ['planter', 'S', 0.9, 0.7], ['planter', 'S', 4.6, 0.7]],
  glows: [['W', 7.5, 1.4, 3, 4, 2, 1], ['S', 5, 1.4, 3, 3.4, 2, 1]],
};

/* the chemist's */
const drugs = (g, w, h) => {
  ground(g, w, h, '#4a5658'); const b = w * 0.6;
  (g.fillStyle = '#eef3ee'), g.fillRect(8, h * 0.06, b, h * 0.86), (g.fillStyle = '#4fb34a'), g.fillRect(8, h * 0.06, b, h * 0.26), lines(g, 24, h * 0.13, b * 0.7, 2, h * 0.08, '#e8f6e4', 3), says(g, 'ΦΑΡΜΑΚΕΙΟ', 8 + b / 2, h * 0.52, b * 0.8, 'plain', h * 0.09, '#5d7d70');
  sheet(g, w * 0.66, h * 0.08, w * 0.14, h * 0.36, '#d9654a', '#f4ddcf', 9), sheet(g, w * 0.83, h * 0.08, w * 0.13, h * 0.36, '#e9ece8', '#5a80a8', 10), sheet(g, w * 0.66, h * 0.5, w * 0.14, h * 0.4, '#345f96', '#dfe8ef', 11), sheet(g, w * 0.83, h * 0.5, w * 0.13, h * 0.4, '#c9443f', '#f3e4d8', 12);
  (g.strokeStyle = 'rgba(225,230,232,.55)'), (g.lineWidth = 1), g.beginPath(); for (let x = -h; x < w; x += 11) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h); g.stroke();
};
const greens = (g, w, h) => {
  ground(g, w, h, '#5a6668'), (g.fillStyle = '#dfe8e4'), g.fillRect(w * 0.06, h * 0.06, w * 0.88, h * 0.86), cross(g, w * 0.5, h * 0.48, h * 0.42, '#57c23c');
  for (const [x, y] of [[0.16, 0.2], [0.82, 0.2], [0.16, 0.78], [0.82, 0.78]]) (g.fillStyle = '#4b9fb0'), g.beginPath(), g.arc(w * x, h * y, h * 0.06, 0, 7), g.fill();
};
const posters = (g, w, h) => {
  ground(g, w, h, '#272d33'); (g.fillStyle = '#24519a'), g.fillRect(w * 0.03, h * 0.05, w * 0.26, h * 0.9), lines(g, w * 0.06, h * 0.14, w * 0.2, 7, h * 0.11, '#cfdcf0', 21);
  sheet(g, w * 0.36, h * 0.08, w * 0.2, h * 0.6, '#dfe3e2', '#6d8fa8', 22); for (let k = 0; k < 3; k++) (g.fillStyle = '#e6e2dc'), g.beginPath(), g.arc(w * 0.62, h * (0.2 + 0.26 * k), h * 0.1, 0, 7), g.fill(), (g.fillStyle = '#b0453c'), g.beginPath(), g.arc(w * 0.62, h * (0.2 + 0.26 * k), h * 0.05, 0, 7), g.fill();
  cross(g, w * 0.84, h * 0.45, h * 0.42, '#58cc3e'), (g.fillStyle = '#6b7276'); for (const x of [0, 0.32, 0.68, 0.985]) g.fillRect(w * x, 0, 5, h);
};
const drugSign = (g, w, h) => { ground(g, w, h, '#454a50'), says(g, 'ΦΑΡΜΑΚΕΙΟ', w * 0.43, h * 0.48, w * 0.54, 'plain', h * 0.36, '#6fd6a8'), cross(g, w * 0.85, h * 0.48, h * 0.62, '#2fd68a'); };
const stripes = (g, w, h) => { ground(g, w, h, '#e6ece8'); for (const [x, b] of [[0.06, 0.04], [0.14, 0.08], [0.26, 0.03]]) (g.fillStyle = '#35c391'), g.fillRect(w * x, 0, w * b, h); (g.strokeStyle = '#6b7075'), (g.lineWidth = 5), g.strokeRect(2, 2, w - 4, h - 4); };
const louvre = (g, w, h) => { slats(g, 0, 0, w, h, '#5b5f64', '#26282b', 8), (g.fillStyle = '#75797e'); for (let k = 0; k <= 3; k++) g.fillRect((w - 4) * (k / 3), 0, 4, h); };
const scribbled = (col, dark, seed) => (g, w, h) => { slats(g, 0, 0, w, h, col, dark, 6); for (let k = 0; k < 7; k++) scrawl(g, w * 0.06, h * (0.12 + 0.1 * k), w * 0.88, h * 0.2, k % 3 ? '#17181a' : '#d8d6d0', seed + k, 4); };
const kiosk = (g, w, h) => {
  ground(g, w, h, '#b9b1a3'), (g.fillStyle = '#e4ded4'), g.fillRect(0, 0, w, h * 0.17), lines(g, w * 0.08, h * 0.05, w * 0.84, 2, h * 0.06, '#b04a40', 41);
  (g.fillStyle = '#1b1c1f'), g.fillRect(w * 0.12, h * 0.23, w * 0.76, h * 0.74); const r = dice(8); for (let k = 0; k < 40; k++) (g.fillStyle = ['#b5432f', '#d6b23c', '#d9d5cb', '#4b7d55'][k % 4]), g.fillRect(w * (0.16 + 0.64 * r()), h * (0.3 + 0.12 * (k % 5)), 9, 11);
  scrawl(g, 2, h * 0.5, w * 0.12, h * 0.3, '#a8382f', 6);
};
const PALE = 0xc6cace, WHITE = 0xe9e8e3, BLUEGREY = 0x8d96a3;
const upper = [0, 1, 2, 3, 4].map((k) => 5 + 3 * k);
const chemist = {
  name: 'derigny chemist', at: AT, seed: 30374, levels: 6, gf: 5, fh: 3, back: 0, first: 1, sun: true, paint: PALE, slab: [0.3, WHITE],
  ring: [[21.2, 9.6, 2], [19.1, 19.2, 2], [16.1, 18.5, 2], [15.7, 20.7, 0], [3.4, 18.1, 1], [5.9, 6.4, 1]],
  frames: { W: { wall: 4 }, N: { wall: 5 } },
  flats: { rail: 'wall', iron: WHITE, cloth: 0x3fa583, stripes: false },
  storeys: { 4: [[0.5, 'blind'], [7.4, 'flats'], [11.96, 'blind']], 5: [[3.6, 'blind'], [10.4, 'flats'], [15.63, 'blind']] },
  plain: [['W', 0, 7.4, -0.8, 5, 0, 0x6c7177], ['W', 7.4, null, -0.8, 5, 0, BLUEGREY, 0.3], ['N', 0, 9.7, -0.8, 5, 0, 0xaaa79f, 0.5], ['N', 9.7, null, -0.8, 5, 0, 0x54595f]],
  panes: [['N', 3.3, 5.3, 0, 3, 0.05, DOOR], ...upper.flatMap((y, k) => [['W', 8.3, 9.4, y + 0.9, y + 2.4, 0.04, WINDOW, 0, 1, k + 1], ['N', 1.6, 2.5, y + 0.9, y + 2.4, 0.04, WINDOW, 0, 1, k + 1]])],
  boxes: [
    ['W', 0.2, 7.2, 3.12, 3.3, 0, 0.5, 0x2c6a4c], ['N', 9.9, 15.5, 3.02, 3.2, 0, 0.5, 0x2c6a4c], ['W', 7.4, 7.65, -0.8, 5, 0, 0.12, PALE], ['W', 3.95, 4.25, -0.8, 3.12, 0, 0.1, 0x7d8388],
    ['N', 3, 3.25, -0.8, 3.4, 0, 0.12, 0xc4beb0], ['N', 5.35, 5.6, -0.8, 3.4, 0, 0.12, 0xc4beb0], ['N', 3, 5.6, 3.4, 3.6, 0, 0.3, 0xc4beb0], ['N', 0.3, 2.6, 3.35, 3.5, 0, 0.7, 0xc9c5bb],
    ['W', 0.05, 0.2, 3.45, 4.45, 0.75, 1.05, 0x16a067], ['W', 0.04, 0.21, 3.8, 4.1, 0.4, 1.4, 0x16a067], ['N', 9.95, 10.75, 3.75, 4.3, 0, 0.32, 0xd3d3ce],
    ['W', -1.1, 11.96, 20, 20.28, 0, 1.1, WHITE], ['N', 0, 15.63, 20, 20.28, 0, 1.1, WHITE],
    ...upper.map((y) => ['N', 11, 15.6, y + 0.2, y + 1.5, 0, 0.03, 0xb1aa9b]),
  ],
  rails: [['N', 0.35, 2.55, 3.5, 0.85, 0.66, 'bars', 0x8d8a83], ['W', 5.6, 11.6, -0.1, 0.95, 2.4, 'bars', 0x2b2a28]],
  cloths: [['W', 7.8, 11.8, 3.15, 1.3, 0.75, 0x6f9db0], ['W', 0.8, 7.1, 10.85, 1.4, 0.8, 0x43b48d]],
  rounds: [['W', 9.8, 0, 1.3, 3.2, 3.36, 0xd5d8da, -90, 90]],
  boards: [['W', 0.35, 3.85, 3.45, 4.7, 0.07, 'sign', 0.5], ['W', 4.35, 7.15, 3.45, 4.7, 0.07, 'stripes', 0.4], ['W', 0.35, 3.85, 0.45, 3.05, 0.07, 'drugs', 0.2], ['W', 4.35, 7.15, 0.45, 3.05, 0.07, 'greens', 0.2],
    ['W', 7.9, 11.6, 3.42, 4.8, 0.06, 'louvre'], ['W', 7.9, 11.6, 0, 3.1, 0.06, 'tags'], ['N', 0.4, 2.5, 0, 3.3, 0.06, 'little', 0.12], ['N', 6.1, 9.5, 0, 3.4, 0.06, 'roller'],
    ['N', 10.9, 15.3, 3.35, 4.6, 0.07, 'sign', 0.5], ['N', 10, 15.4, 0.4, 2.95, 0.07, 'posters', 0.2]],
  pictures: { sign: [350, 125, drugSign], stripes: [150, 70, stripes], drugs: [350, 260, drugs], greens: [224, 208, greens], louvre: [185, 80, louvre], tags: [260, 218, scribbled('#8b8f93', '#5d6165', 60)], little: [210, 330, kiosk], roller: [130, 130, (g, w, h) => slats(g, 0, 0, w, h, '#4a4b4d', '#303133', 6)], posters: [486, 230, posters] },
  street: [['clear', 'W', 12.7, 1.6, 1.5, 'tree'], ['clear', 'W', 4.2, 1.7, 1.8, 'tree'], ['mulberry', 'W', 4.2, 1.7, 0.75], ['mulberry', 'W', 9.6, 1.7, 0.85], ['mulberry', 'N', 7.5, 1.8, 1.15]],
  glows: [['W', 3.6, 1.2, 3, 3, 2, 1], ['N', 12.7, 1.2, 3, 3, 2, 1]],
};

/* the accountant's house of the thirties */
const CREAM = 0xe8e2d0, GREY = 0xcfcbc2, DADO = 0x6f7277;
const persiana = (g, w, h) => { ground(g, w, h, '#3b2420'); for (const x of [0.05, 0.52]) slats(g, w * x, h * 0.03, w * 0.43, h * 0.94, '#6a3d33', '#42241f', 6); };
const barred = (g, w, h) => { ground(g, w, h, '#e2dfd6'), (g.fillStyle = '#4b5154'), g.fillRect(w * 0.1, h * 0.06, w * 0.36, h * 0.86), g.fillRect(w * 0.54, h * 0.06, w * 0.36, h * 0.86), (g.fillStyle = '#f0eee8'); for (let k = 0; k < 7; k++) g.fillRect(w * (0.06 + 0.145 * k), 0, 3, h); g.fillRect(0, h * 0.3, w, 3), g.fillRect(0, h * 0.7, w, 3); };
const mural = (g, w, h) => {
  ground(g, w, h * 0.35, '#cfcbc2'), (g.fillStyle = '#cfcbc2'), g.fillRect(0, 0, w, h), (g.fillStyle = '#6f7277'), g.fillRect(0, h * 0.5, w, h * 0.5);
  (g.fillStyle = '#2aa79c'), g.strokeStyle = '#11302f', (g.lineWidth = 4);
  for (const x of [0.055, 0.1]) g.beginPath(), g.ellipse(w * x, h * 0.2, w * 0.016, h * 0.2, x < 0.08 ? -0.2 : 0.25, 0, 7), g.fill(), g.stroke();
  g.beginPath(), g.ellipse(w * 0.08, h * 0.62, w * 0.055, h * 0.3, 0, 0, 7), g.fill(), g.stroke();
  for (const x of [0.062, 0.098]) (g.fillStyle = '#f3f3ee'), g.beginPath(), g.arc(w * x, h * 0.52, h * 0.09, 0, 7), g.fill(), (g.fillStyle = '#16191a'), g.beginPath(), g.arc(w * x, h * 0.54, h * 0.04, 0, 7), g.fill();
  (g.fillStyle = '#d98fae'), g.beginPath(), g.arc(w * 0.08, h * 0.7, h * 0.06, 0, 7), g.fill(), tag(g, w * 0.16, h * 0.28, w * 0.82, h * 0.7, 7, '#1f9f96', '#e4efec', 77);
  scrawl(g, w * 0.3, h * 0.03, w * 0.12, h * 0.2, '#2a2a2c', 12), scrawl(g, w * 0.72, h * 0.02, w * 0.16, h * 0.2, '#8a5f9c', 13);
};
const taxes = (g, w, h) => { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#2c62b0'), f.addColorStop(1, '#dfe8f2'), (g.fillStyle = f), g.fillRect(0, 0, w, h), says(g, 'ΛΟΓΙΣΤΙΚΑ - ΦΟΡΟΤΕΧΝΙΚΑ', w / 2, h * 0.13, w * 0.92, 'plain', h * 0.11, '#ffffff'), lines(g, w * 0.14, h * 0.3, w * 0.72, 5, h * 0.12, '#27426e', 14); };
const notes = (g, w, h) => { ground(g, w, h, '#cfcbc2'); for (let k = 0; k < 5; k++) (g.fillStyle = k % 2 ? '#e6edf4' : '#2f66ae'), g.fillRect(w * 0.06, h * (0.02 + 0.2 * k), w * 0.88, h * 0.15), lines(g, w * 0.14, h * (0.06 + 0.2 * k), w * 0.7, 1, h * 0.13, k % 2 ? '#3d5f92' : '#e8eef6', 15 + k); };
const gate = (g, w, h) => { slats(g, 0, 0, w, h, '#70757a', '#4c5054', 6), (g.fillStyle = '#23272a'), g.fillRect(w * 0.55, h * 0.1, w * 0.4, h * 0.88), (g.fillStyle = '#9aa0a4'), g.fillRect(w * 0.52, 0, 5, h), (g.fillStyle = '#4a9a8c'), g.fillRect(w * 0.6, h * 0.45, w * 0.12, h * 0.07); };
const mesh = (g, w, h) => { ground(g, w, h, '#4d5054'), (g.strokeStyle = '#a7abad'), (g.lineWidth = 1.5), g.beginPath(); for (let x = -h; x < w; x += 10) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h); g.stroke(); };
const yellow = (g, w, h) => { ground(g, w, h, '#cdb888'), (g.fillStyle = '#4a443c'), g.fillRect(w * 0.36, h * 0.2, w * 0.4, h * 0.8), scrawl(g, w * 0.08, h * 0.3, w * 0.18, h * 0.5, '#d0632f', 16, 4), scrawl(g, w * 0.8, h * 0.35, w * 0.15, h * 0.4, '#d0632f', 18, 4); };
const roofTag = (g, w, h) => { ground(g, w, h, '#e4dfce'); for (let k = 0; k < 6; k++) scrawl(g, w * (0.03 + 0.16 * k), h * 0.2, w * 0.12, h * 0.5, '#5673a5', 90 + k, 3); };
const house = {
  name: 'derigny accountant', at: AT, seed: 5442, levels: 3, gf: 4.2, fh: 3.5, back: 0, first: 1, sun: true, paint: CREAM, slab: [0.3, CREAM],
  ring: [[-4.6, -17.4, 1], [-7, -6.5, 1], [-18.2, -8.8, 0], [-17.3, -16.9, 2], [-14.1, -15.7, 2], [-13.3, -19.3, 0]],
  frames: { E: { wall: 0 }, S: { wall: 1 } },
  storeys: { 0: [[11.16, 'blind']], 1: [[11.43, 'blind']] },
  panes: [],
  plain: [['E', 0, 9.1, -0.8, 4.2, 0, GREY], ['E', 9.1, null, -0.8, 4.2, 0, 0xcdb888], ['S', 0, null, -0.8, 4.2, 0, GREY]],
  boxes: [
    ['E', 0, 2.75, -0.8, 1, 0, 0.04, DADO], ['E', 4.95, 9.1, -0.8, 1, 0, 0.04, DADO], ['S', 6, 7.9, -0.8, 1, 0, 0.04, DADO], ['S', 10.1, 11.43, -0.8, 1, 0, 0.04, DADO],
    ...[4.2, 7.7].flatMap((y) => [['E', -1.1, 5.2, y - 0.3, y + 0.35, 0, 1.1, CREAM], ['S', 9.9, 11.41, y - 0.3, y + 0.35, 0, 1.1, CREAM], ['S', 0.8, 6.4, y - 0.3, y + 0.35, 0, 1.1, CREAM]]),
    ['E', -1.1, 5.2, 11, 11.25, 0, 1.1, CREAM], ['S', 9.9, 11.41, 11, 11.25, 0, 1.1, CREAM], ['S', 0.8, 6.4, 11, 11.25, 0, 1.1, CREAM],
    ['E', 0, 11.1, 11.25, 12.05, -0.2, 0.02, CREAM], ['S', 0, 11.4, 11.25, 12.05, -0.2, 0.02, CREAM],
    ['E', 8.35, 8.95, 3.1, 3.6, 0, 0.32, 0xd3d3ce], ['S', 6.4, 7.05, 3.15, 3.65, 0, 0.32, 0xd3d3ce], ['S', 7.2, 7.8, 3.15, 3.65, 0, 0.32, 0xc9c9c4], ['E', 9.1, 9.2, 4.2, 11.2, 0, 0.12, 0xcfc9b8],
  ],
  rails: [...[4.55, 8.05].flatMap((y) => [['E', -1.05, 5.15, y, 0.45, 1.04, 'bars', 0x5b3a33], ['S', 9.95, 11.4, y, 0.45, 1.04, 'bars', 0x5b3a33], ['S', 0.85, 6.35, y, 0.45, 1.04, 'bars', 0x5b3a33]]), ['E', 0, 11, 12.05, 0.35, -0.1, 'bars', 0x5b3a33], ['S', 0, 11.4, 12.05, 0.35, -0.1, 'bars', 0x5b3a33], ['E', 5.4, 8.8, -0.1, 0.95, 2.4, 'bars', 0x2b2a28]],
  boards: [['E', 2.7, 5, 3.42, 3.88, 0.12, 'accounts', 0.15], ['S', 7.9, 10.1, 3.42, 3.88, 0.12, 'accounts', 0.15], ['E', 2.8, 4.9, 0, 3.4, 0.06, 'gate'], ['S', 8, 10, 0, 3.4, 0.06, 'mesh'], ['E', 5.05, 6.75, 1.65, 3.05, 0.06, 'taxes'], ['E', 7, 8.2, 1.4, 3.4, 0.06, 'barred'],
    ['S', 1.9, 2.9, 1.75, 3.5, 0.06, 'barred'], ['S', 4.9, 5.9, 1.75, 3.5, 0.06, 'barred'], ['E', 1.5, 2.45, 1.3, 2.9, 0.06, 'notes'], ['S', 10.35, 11.15, 1.3, 2.7, 0.06, 'notes'], ['S', 0.05, 5.95, 0, 1.72, 0.05, 'mural'], ['E', 9.25, 11.1, 0, 3.3, 0.06, 'yellow'],
    ...[4.2, 7.7].flatMap((y) => [['E', 2.9, 4.1, y + 0.36, y + 2.5, 0.05, 'persiana'], ['E', 6.9, 8.5, y + 0.8, y + 2.6, 0.05, 'persiana'], ['E', 9.7, 10.8, y + 0.8, y + 2.6, 0.05, 'persiana'], ['S', 2, 3.1, y + 0.36, y + 2.5, 0.05, 'persiana'], ['S', 4.5, 5.5, y + 0.36, y + 2.5, 0.05, 'persiana'], ['S', 7.6, 9.2, y + 0.8, y + 2.6, 0.05, 'persiana']]),
    ['E', 0.1, 11, 11.3, 12, 0.04, 'roof'], ['S', 0.1, 11.3, 11.3, 12, 0.04, 'roof']],
  pictures: { accounts: plate(276, 56, '#1d49a0', [['ΛΟΓΙΣΤΙΚΟ ΓΡΑΦΕΙΟ', 0.54, 'plain', 30, '#ffffff']]), gate: [168, 272, gate], mesh: [160, 272, mesh], taxes: [220, 180, taxes], barred: [100, 170, barred], notes: [90, 150, notes], mural: [600, 176, mural], yellow: [150, 260, yellow], persiana: [96, 130, persiana], roof: [500, 32, roofTag] },
  street: [['clear', 'S', 4.4, 1.3, 1.5, 'tree'], ['mulberry', 'S', 1.6, 1.4, 0.8], ['mulberry', 'S', 6.5, 1.4, 0.85], ['mulberry', 'E', 9.6, 1.9, 0.95]],
};

/* the old house with the tiles */
const OLD = 0xd6d6d2, TRIM = 0xc4c4bf, AWN = 0xb08a54;
const french = (g, w, h) => { ground(g, w, h, '#c9cac6'); for (const x of [0.07, 0.53]) (g.fillStyle = '#43494c'), g.fillRect(w * x, h * 0.04, w * 0.4, h * 0.92), slats(g, w * (x + 0.04), h * 0.06, w * 0.32, h * 0.88, '#d5d6d2', '#8b8f8f', 7); };
const painted = (g, w, h) => {
  ground(g, w, h, '#c99a2b'); (g.fillStyle = '#6b4a25'), g.fillRect(w * 0.09, h * 0.12, w * 0.24, h * 0.88); for (let k = 0; k < 3; k++) sheet(g, w * (0.11 + 0.07 * k), h * 0.5, w * 0.06, h * 0.26, '#26221f', '#b9b3a6', 24 + k);
  scrawl(g, w * 0.12, h * 0.12, w * 0.18, h * 0.3, '#2e1f14', 19, 8), slats(g, w * 0.36, 0, w * 0.64, h, '#4d4a3c', '#33312a', 7);
  tag(g, w * 0.37, h * 0.2, w * 0.61, h * 0.42, 5, '#d1a62f', '#1f4d7c', 101), tag(g, w * 0.38, h * 0.55, w * 0.6, h * 0.42, 6, '#3d8a6b', '#20211f', 105);
};
const beast = (g, w, h) => { slats(g, 0, 0, w, h, '#9a9a96', '#75756f', 7), tag(g, w * 0.04, h * 0.04, w * 0.92, h * 0.55, 2, '#151517', '#e9e9e5', 111), tag(g, w * 0.04, h * 0.45, w * 0.92, h * 0.5, 2, '#151517', '#e9e9e5', 118); };
const bills = (g, w, h) => { ground(g, w, h, '#8d8f8e'), (g.fillStyle = '#a5a7a5'), g.fillRect(w * 0.08, 0, w * 0.84, h * 0.36); for (let k = 0; k < 12; k++) sheet(g, w * (0.04 + 0.31 * (k % 3)), h * (0.36 + 0.16 * Math.floor(k / 3)), w * 0.3, h * 0.155, ['#4f9ccf', '#c8402f', '#d8d4cb'][(k * 2 + (k > 5)) % 3], ['#f0ece4', '#e9d9cf', '#3f6f9d'][(k * 2 + (k > 5)) % 3], 30 + k); };
const niche = (g, w, h) => { ground(g, w, h, '#c2bcad'), scrawl(g, w * 0.3, h * 0.12, w * 0.4, h * 0.14, '#2e7a5c', 33, 4), tag(g, w * 0.04, h * 0.4, w * 0.92, h * 0.28, 3, '#1a1a1c', '#d9d7d0', 121), tag(g, w * 0.04, h * 0.68, w * 0.92, h * 0.28, 3, '#1a1a1c', '#d9d7d0', 127); };
const doorway = (g, w, h) => { ground(g, w, h, '#1d1b19'), (g.fillStyle = '#5c4b34'), g.fillRect(w * 0.05, h * 0.05, w * 0.28, h * 0.95); const r = dice(3); for (let k = 0; k < 22; k++) (g.fillStyle = ['#7a5a35', '#8f8875', '#53614c'][k % 3]), g.fillRect(w * (0.38 + 0.52 * r()), h * (0.45 + 0.4 * r()), 12, 14); };
const smear = (g, w, h) => { ground(g, w, h, '#cfcdc6'), (g.fillStyle = '#c9a03c'), g.fillRect(0, h * 0.2, w, h * 0.5), sheet(g, w * 0.15, h * 0.42, w * 0.7, h * 0.28, '#25221f', '#c9b26a', 44), scrawl(g, 0, h * 0.75, w, h * 0.2, '#a8412f', 45, 4), scrawl(g, 0, h * 0.8, w, h * 0.15, '#26262a', 46, 3); };
const eastWin = [1, 4.6, 8.4, 11.6, 14.8], northWin = [1.4, 4.1, 6.8];
const old = {
  name: 'derigny old house', at: AT, seed: 3276, levels: 2, gf: 4.9, fh: 4.1, back: 0, first: 1, sun: true, paint: OLD, slab: [0.2, TRIM], worn: 0.45,
  ring: [[-21.2, 19.6, 0], [-18.5, 2.6, 1], [-10.4, 3.8, 1], [-13.1, 20.9, 0]],
  frames: { N: { wall: 1 }, E: { wall: 2 } },
  storeys: { 1: [[8.19, 'blind']], 2: [[17.31, 'blind']] },
  plain: [['N', 0, null, -0.8, 4.9, 0, OLD, 0.6], ['E', 0, null, -0.8, 4.9, 0, OLD, 0.6]],
  panes: [],
  boxes: [
    ['E', 0, 17.31, 4.85, 5.05, 0, 0.14, TRIM], ['N', 0, 8.19, 4.86, 5.04, 0, 0.14, TRIM], ['E', -0.1, 17.6, 8.75, 9.05, 0, 0.35, TRIM], ['N', -0.34, 8.19, 8.76, 9.04, 0, 0.35, TRIM], ['E', -0.1, 17.7, 9.05, 9.25, -0.4, 0.5, 0x8d5f48], ['N', -0.48, 8.19, 9.06, 9.24, -0.4, 0.5, 0x8d5f48],
    ...eastWin.flatMap((u) => [['E', u - 0.8, u + 0.8, 8.02, 8.22, 0, 0.25, TRIM], ['E', u - 0.72, u - 0.56, 5.4, 8.02, 0, 0.08, TRIM], ['E', u + 0.56, u + 0.72, 5.4, 8.02, 0, 0.08, TRIM]]), ...northWin.flatMap((u) => [['N', u - 0.8, u + 0.8, 8.02, 8.22, 0, 0.25, TRIM], ['N', u - 0.72, u - 0.56, 5.4, 8.02, 0, 0.08, TRIM], ['N', u + 0.56, u + 0.72, 5.4, 8.02, 0, 0.08, TRIM]]),
    ['E', 13.5, 16.1, 5.1, 5.24, 0, 0.95, 0x8f8b80], ['E', 13.8, 14, 4.6, 5.1, 0, 0.7, 0x8f8b80], ['E', 15.6, 15.8, 4.6, 5.1, 0, 0.7, 0x8f8b80], ['N', 2.8, 5.4, 5.1, 5.24, 0, 0.95, 0x8f8b80], ['N', 3.1, 3.3, 4.6, 5.1, 0, 0.7, 0x8f8b80], ['N', 4.9, 5.1, 4.6, 5.1, 0, 0.7, 0x8f8b80], ['E', -0.2, 1.9, 5.1, 5.24, 0, 0.95, 0x8f8b80],
    ['N', 7.1, 7.9, -0.8, 1.35, 0, 0.45, 0x4f5a4c], ['E', 5.1, 6.4, -0.8, 4.5, 0, 0.1, OLD],
  ],
  rails: [['E', 13.5, 16.1, 5.24, 0.95, 0.9, 'ornate', 0x23232a], ['N', 2.8, 5.4, 5.24, 0.95, 0.9, 'ornate', 0x23232a], ['E', 0, 1.9, 5.24, 0.95, 0.9, 'ornate', 0x23232a]],
  cloths: [['E', 1.5, 4.9, 4.45, 1.5, 0.75, 0x8d7a5a], ['E', 6, 17.1, 4.5, 1.9, 0.8, 0xa18a62], ['N', 0.3, 4.6, 4.3, 0.5, 0.3, AWN], ['N', 4.7, 7.9, 4.4, 1.6, 0.9, AWN]],
  boards: [...eastWin.map((u) => ['E', u - 0.55, u + 0.55, 5.4, 8, 0.05, 'french']), ...northWin.map((u) => ['N', u - 0.55, u + 0.55, 5.4, 8, 0.05, 'french']),
    ['E', 6.6, 16.2, 0, 3.7, 0.06, 'painted'], ['E', 1.7, 4.8, 0, 3.6, 0.06, 'doorway'], ['E', 16.4, 17.25, 0, 3.2, 0.06, 'smear'], ['N', 0.05, 0.65, 0, 3.2, 0.06, 'smear'], ['N', 0.8, 2.5, 0, 2.7, 0.06, 'beast'], ['N', 3, 4.6, 0, 3.8, 0.06, 'bills'], ['N', 5.2, 6.7, 0, 3.6, 0.06, 'niche']],
  pictures: { french: [92, 210, french], painted: [690, 266, painted], doorway: [180, 210, doorway], smear: [70, 260, smear], beast: [180, 286, beast], bills: [160, 380, bills], niche: [135, 324, niche] },
  street: [['clear', 'E', 13.6, 4.6, 1.5, 'tree'], ['mulberry', 'E', 11.4, 4.2, 0.65], ['mulberry', 'E', 4, 4.2, 0.7]],
};

/* the block with the two shut shops */
const spicy = (g, w, h) => { ground(g, w, h, '#e9d9c4'), says(g, 'Simply Spicy', w * 0.5, h * 0.36, w * 0.62, 'slab', h * 0.5, '#c0392c'), says(g, 'STREET FOOD', w * 0.5, h * 0.8, w * 0.45, 'plain', h * 0.24, '#4a3a30'); for (const x of [0.08, 0.92]) (g.fillStyle = '#c4772f'), g.beginPath(), g.arc(w * x, h * 0.5, h * 0.4, 0, 7), g.fill(), (g.fillStyle = '#a5341f'), g.fillRect(w * x - h * 0.3, h * 0.45, h * 0.6, h * 0.15); };
const dishes = (g, w, h) => { ground(g, w, h, '#eadfce'); for (let k = 0; k < 6; k++) (g.fillStyle = '#8c2f22'), g.fillRect(w * 0.08, h * (0.01 + 0.166 * k), w * 0.84, h * 0.145), (g.fillStyle = ['#d99a3d', '#c9682c', '#e0c06a'][k % 3]), g.beginPath(), g.ellipse(w * 0.5, h * (0.08 + 0.166 * k), w * 0.32, h * 0.05, 0.3, 0, 7), g.fill(); };
const outline = (g, w, h) => { slats(g, 0, 0, w, h, '#9b9d9a', '#767976', 6), tag(g, w * 0.03, h * 0.2, w * 0.94, h * 0.7, 3, '#969a97', '#1c5a54', 131); };
const cosmetics = (g, w, h) => {
  ground(g, w, h, '#cfc6b0'), (g.fillStyle = '#b7ae98'); for (let x = 0; x < w; x += 12) g.fillRect(x, 0, 2, h * 0.5);
  const text = 'Natural Cosmetics', R = w * 0.36; (g.textAlign = 'center'), (g.textBaseline = 'middle');
  [...text].forEach((c, k) => { const a = Math.PI * (-1.02 + 1.04 * (k / (text.length - 1))); g.save(), g.translate(w * 0.5 + R * Math.cos(a), h * 0.4 + h * 0.31 * Math.sin(a)), g.rotate((a + Math.PI / 2) * 0.8), says(g, c, 0, 0, 60, 'slab', w * 0.09, '#6d2027'), g.restore(); });
  cross(g, w * 0.5, h * 0.24, w * 0.09, '#d79a6a'), (g.fillStyle = '#dcd8cf'), g.fillRect(w * 0.2, h * 0.33, w * 0.6, h * 0.1), lines(g, w * 0.25, h * 0.35, w * 0.5, 2, h * 0.035, '#a8584f', 51);
  slats(g, 0, h * 0.5, w, h * 0.5, '#8f9390', '#6b6f6c', 6), tag(g, w * 0.03, h * 0.53, w * 0.9, h * 0.42, 3, '#25a5b4', '#17201f', 141); for (let k = 0; k < 3; k++) sheet(g, w * (0.1 + 0.27 * k), h * 0.6, w * 0.16, h * 0.17, ['#8f7fa8', '#b9d08a', '#2a2a30'][k], ['#efe9f2', '#50623a', '#c9c2b6'][k], 52 + k);
};
const DUN = 0xaea69b;
const block = {
  name: 'derigny spicy block', at: AT, seed: 5443, levels: 6, gf: 5.1, fh: 2.95, back: 0, first: 1, sun: true, paint: DUN, slab: [0.28, 0xbab3a8],
  ring: [[-2, -29.8, 1], [-4.6, -17.4, 0], [-15.2, -19.7, 2], [-12.6, -32.1, 0]],
  frames: { E: { wall: 0 } },
  flats: { rail: 'bars', iron: 0x34302d, cloth: 0xb4aea3, stripes: false },
  storeys: { 0: [[0.5, 'blind'], [10.6, 'flats'], [12.67, 'blind']] },
  plain: [['E', 0, null, -0.8, 5.1, 0, 0xb5ab99, 0.4]],
  panes: [['E', 5, 7.2, 0.1, 2.9, 0.05, SHOP, SMALL]],
  boxes: [['E', 0, 0.5, -0.8, 5.1, 0, 0.15, DUN], ['E', 4.6, 4.9, -0.8, 5.1, 0, 0.15, DUN], ['E', 7.4, 7.7, -0.8, 5.1, 0, 0.15, DUN], ['E', 11.1, 11.6, -0.8, 5.1, 0, 0.15, DUN], ['E', 4.9, 7.4, 3, 3.18, 0, 0.6, 0xc9c4b8], ['E', 1.25, 3.95, 3.3, 4.6, 0, 0.05, 0xd3d3a4], ['E', 4.95, 7.35, 3.3, 4.6, 0, 0.05, 0x7f8374], ['E', 1.6, 1.95, 4, 4.35, 0.05, 0.09, 0x1c1c1c], ['E', 11.75, 12.6, -0.8, 3, 0, 0.04, 0x8d8579]],
  cloths: [['E', 0.8, 6.8, 7.9, 1.6, 0.9, 0xa9a49a], ['E', 6.2, 10.3, 10.85, 1.5, 0.7, 0xbcb7ac]],
  boards: [['E', 0.65, 4.5, 2.75, 3.25, 0.12, 'spicy', 0.12], ['E', 0.6, 1.15, 0.1, 2.7, 0.07, 'dishes'], ['E', 4.05, 4.55, 0.1, 2.7, 0.07, 'dishes'], ['E', 1.25, 3.95, 0, 2.7, 0.06, 'outline'], ['E', 7.8, 11, 0, 4.6, 0.06, 'cosmetics']],
  pictures: { spicy: [420, 54, spicy], dishes: [56, 260, dishes], outline: [230, 230, outline], cosmetics: [320, 460, cosmetics] },
  rails: [['E', 0.6, 5.8, -0.1, 0.95, 2.4, 'bars', 0x2b2a28], ['E', 8, 12.4, -0.1, 0.95, 2.4, 'bars', 0x2b2a28]],
  street: [['orange', 'E', 1.7, 1.6, 0.7], ['mulberry', 'E', 6.9, 1.6, 0.9], ['mulberry', 'E', 12.4, 1.6, 0.9]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '16_18': { 4915: bakery, 30374: chemist, 5442: house, 3276: old, 5443: block } };
