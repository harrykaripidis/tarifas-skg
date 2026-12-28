// Κυψέλης, two houses at the lights by Φωκίωνος Νέγρη. Measured on Mapillary 453064576725565, 682832853259726, 184709797307347, 1243096803172472 and 372034081780621 (July 2022).
// The photographs lie up to 1.5 m along the street from the map's walls and show the houses a little wider: the metres here are theirs, shifted and pressed into the map's fronts.
import { BIG, DOOR, OFFICE, WINDOW, ground, says } from './draw.js';

const AT = [417, -2727];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const slats = (g, x, y, w, h, col, dark, step = 7) => { (g.fillStyle = col), g.fillRect(x, y, w, h), (g.fillStyle = dark); for (let k = y + 3; k < y + h; k += step) g.fillRect(x, k, w, 2); };
const scrawl = (g, x, y, w, h, col, seed, n, thick) => {
  const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = thick), (g.lineCap = 'round'), g.beginPath();
  for (let k = 0; k < n; k++) { const a = x + (w * k) / n, b = w / n; g.moveTo(a, y + h * r()), g.bezierCurveTo(a + b * 2 * r(), y + h * r(), a - b * r(), y + h * r(), a + b * (0.6 + r() * 0.5), y + h * r()); }
  g.stroke();
};
const strokes = (g, x, y, w, h, col, seed) => { const r = dice(seed); g.fillStyle = col; for (let a = x; a < x + w; ) { const b = h * (0.25 + 0.4 * r()), low = r() < 0.4 ? h * 0.3 : 0; if (r() > 0.14) g.fillRect(a, y + low, Math.min(b, x + w - a), h - low); a += b + h * 0.22; } };
const RED = '#c8202b', PALE = '#ebe8e2';

const moneygram = (g, w, h) => {
  says(g, 'MoneyGram', w * 0.55, h * 0.5, w * 0.6, 'plain', h * 0.5, RED);
  (g.fillStyle = RED), g.beginPath(), g.arc(w * 0.16, h * 0.5, h * 0.26, 0, 7), g.fill();
};
const board = (g, w, h) => { ground(g, w, h, RED), (g.fillStyle = PALE), g.fillRect(w * 0.18, h * 0.08, w * 0.64, h * 0.6), g.save(), g.translate(w * 0.18, h * 0.08), moneygram(g, w * 0.64, h * 0.6), g.restore(), strokes(g, w * 0.25, h * 0.78, w * 0.5, h * 0.09, '#f3dcdc', 3); };
function exchange(g, w, h) {
  ground(g, w, h, '#d9d4c8'), slats(g, w * 0.05, h * 0.05, w * 0.9, h * 0.93, '#b9beb7', '#8d938d');
  (g.fillStyle = RED), g.fillRect(w * 0.05, 0, w * 0.9, h * 0.22), (g.fillStyle = '#eceae4'), g.beginPath(), g.ellipse(w * 0.5, h * 0.27, w * 0.46, h * 0.09, 0, 0, 7), g.fill();
  strokes(g, w * 0.25, h * 0.08, w * 0.5, h * 0.035, '#f6e6e4', 8);
  const r = dice(21); for (let k = 0; k < 26; k++) (g.fillStyle = ['#cf3a3c', '#e9e6dc', '#5f8f66', '#d9b64a'][k % 4]), g.fillRect(w * (0.08 + 0.74 * r()), h * (0.38 + 0.36 * r()), w * 0.09, h * 0.045);
  (g.fillStyle = RED), g.fillRect(w * 0.05, h * 0.78, w * 0.9, h * 0.15), says(g, 'Money Transfer', w * 0.5, h * 0.855, w * 0.8, 'plain', h * 0.07, '#fff');
}
function away(g, w, h) {
  slats(g, 0, 0, w, h, '#a5a7a6', '#868989'), (g.fillStyle = RED), g.fillRect(0, 0, w, h * 0.17), (g.fillStyle = PALE), g.fillRect(w * 0.03, h * 0.03, w * 0.4, h * 0.11), g.save(), g.translate(w * 0.03, h * 0.03), moneygram(g, w * 0.4, h * 0.11), g.restore();
  strokes(g, w * 0.52, h * 0.06, w * 0.4, h * 0.05, '#fff', 5), (g.fillStyle = 'rgba(235,235,232,.55)'), g.beginPath(), g.moveTo(w * 0.05, h * 0.2), g.lineTo(w * 0.3, h * 0.2), g.lineTo(w * 0.95, h), g.lineTo(w * 0.65, h), g.fill();
}
function hair(g, w, h) {
  ground(g, w, h, '#d5cfc2'), (g.fillStyle = RED), g.beginPath(), g.moveTo(w * 0.04, h * 0.02), g.lineTo(w * 0.96, h * 0.02), g.lineTo(w * 0.9, h * 0.065), g.lineTo(w * 0.96, h * 0.11), g.lineTo(w * 0.04, h * 0.11), g.lineTo(w * 0.1, h * 0.065), g.fill();
  strokes(g, w * 0.28, h * 0.045, w * 0.44, h * 0.04, '#f5ebe6', 11), says(g, 'hair style', w * 0.5, h * 0.155, w * 0.5, 'plain', h * 0.05, RED);
  (g.fillStyle = '#23262a'), g.fillRect(w * 0.06, h * 0.21, w * 0.88, h * 0.17), slats(g, w * 0.06, h * 0.36, w * 0.88, h * 0.63, '#8f8f8e', '#6b6c6c');
  scrawl(g, w * 0.1, h * 0.45, w * 0.78, h * 0.4, '#c33f77', 31, 6, 26), scrawl(g, w * 0.1, h * 0.45, w * 0.78, h * 0.4, '#e6e4e2', 31, 6, 14), scrawl(g, w * 0.08, h * 0.88, w * 0.82, h * 0.09, '#b02f63', 7, 9, 7);
  for (let k = 0; k < 7; k++) (g.fillStyle = RED), g.beginPath(), g.arc(w * 0.972, h * (0.4 + 0.08 * k), w * 0.016, 0, 7), g.fill();
}
const rites = (g, w, h) => { ground(g, w, h, '#8c98a3'), says(g, 'ΚΗΔΕΙΕΣ - ΜΝΗΜΟΣΥΝΑ', w * 0.5, h * 0.2, w * 0.9, 'plain', h * 0.24, '#20305f'), strokes(g, w * 0.08, h * 0.44, w * 0.84, h * 0.12, '#2c3a66', 9), strokes(g, w * 0.12, h * 0.7, w * 0.76, h * 0.12, '#2c3a66', 10); };
const arrows = (g, w, h) => { ground(g, w, h, RED), (g.fillStyle = '#fff'); for (let k = 0; k < 4; k++) g.beginPath(), g.moveTo(w * (0.05 + 0.09 * k), h * 0.5), g.lineTo(w * (0.13 + 0.09 * k), h * 0.2), g.lineTo(w * (0.13 + 0.09 * k), h * 0.8), g.fill(); strokes(g, w * 0.55, h * 0.35, w * 0.4, h * 0.3, '#f6dcdc', 24); };
const buttons = (g, w, h) => { ground(g, w, h, '#cfd2ca'), (g.fillStyle = '#4c5a55'); for (let k = 0; k < 6; k++) g.fillRect(w * 0.2, h * (0.07 + 0.15 * k), w * 0.6, h * 0.07); };
const eltech = (g, w, h) => { ground(g, w, h, PALE), (g.fillStyle = RED), g.fillRect(w * 0.02, h * 0.1, w * 0.27, h * 0.5), g.fillRect(0, h * 0.84, w, h * 0.16), says(g, 'ELTECH', w * 0.155, h * 0.36, w * 0.24, 'plain', h * 0.38, '#fff', 800), says(g, 'ΑΝΕΛΚΥΣΤΗΡΕΣ', w * 0.64, h * 0.29, w * 0.6, 'plain', h * 0.36, RED), says(g, 'ΣΥΝΤΗΡΗΣΕΙΣ - ΕΓΚΑΤΑΣΤΑΣΕΙΣ - ΕΠΙΣΚΕΥΕΣ', w * 0.63, h * 0.67, w * 0.7, 'plain', h * 0.17, '#33373f'); };
const funeral = (g, w, h) => { ground(g, w, h, PALE), says(g, 'ΔΙΕΘΝΗ ΓΡΑΦΕΙΑ ΤΕΛΕΤΩΝ', w * 0.5, h * 0.25, w * 0.92, 'plain', h * 0.32, '#23366f'), strokes(g, w * 0.08, h * 0.49, w * 0.84, h * 0.16, '#3a4b80', 13), (g.fillStyle = '#23366f'), g.fillRect(0, h * 0.75, w, h * 0.25), strokes(g, w * 0.1, h * 0.83, w * 0.8, h * 0.09, '#dfe3ee', 14); };
const led = (g, w, h) => { ground(g, w, h, '#0c1210'), strokes(g, w * 0.08, h * 0.2, w * 0.84, h * 0.22, '#35e07d', 15), strokes(g, w * 0.08, h * 0.58, w * 0.84, h * 0.22, '#35e07d', 16); };
const tags = (g, w, h) => { ground(g, w, h, '#b9ab90'), scrawl(g, w * 0.05, h * 0.1, w * 0.85, h * 0.3, '#5d7f96', 41, 7, 3), scrawl(g, w * 0.08, h * 0.45, w * 0.75, h * 0.45, '#2a2725', 42, 6, 6); };
const lattice = (g, w, h) => { ground(g, w, h, '#4d5355'), (g.fillStyle = '#d6d2c8'); for (let k = 0; k <= 4; k++) g.fillRect(((w - 5) * k) / 4, 0, 5, h), g.fillRect(0, ((h - 5) * k) / 4, w, 5); };
const grille = (g, w, h) => { ground(g, w, h, '#5c3b36'), (g.fillStyle = '#e0dbd0'); for (let k = 0; k <= 8; k++) g.fillRect(((w - 3) * k) / 8, 0, 3, h); g.fillRect(0, 0, w, 4), g.fillRect(0, h * 0.5, w, 3), g.fillRect(0, h - 4, w, 4); };

const BROWN = 0x98836e, SLAB = 0xb3a898, BRICK = 0x9a7263, FRAME = 0xd6d0c4, STONE = 0xbdb39f, BLUE = 0x2c4f86;
const G = 4.5, H = 3.3, up = [0, 1, 2].map((k) => G + H * k);
const lights = {
  name: 'kypselis-fokionos-h3 lights', at: AT, seed: 12286, levels: 5, gf: G, fh: H, back: 1, first: 1, sun: true, paint: BROWN, slab: [0.2, SLAB], worn: 0.45,
  flats: { rail: 'bars', iron: 0x3a3633, cloth: false },
  ring: [[29.4, -6, 0], [13.2, 11.4, 2], [11.7, 10.5, 2], [11.2, 11.1, 0], [6.4, 6.8, 2], [7.2, 6, 2], [4.5, 3.9, 2], [3.7, 4.8, 0], [-0.6, 0.9, 1], [15.4, -17.5, 1]],
  frames: { F: { wall: 8 }, R: { wall: 9 }, P: { wall: 8, from: [8.3, -1.3], to: [16.2, -1.3] }, a: { wall: 8, from: [8.3, 0], to: [8.3, -1.3] }, b: { wall: 8, from: [16.2, -1.3], to: [16.2, 0] } },
  storeys: { 8: [[6.2, 'blind'], [15.4, 'flats', { tint: BRICK }], [19, 'blind'], [24.47, 'flats', { tint: BRICK }]], 9: [[0.4, 'blind'], [7, 'flats', { tint: BRICK, iron: 0x8d857b }], [10, 'blind'], [14.2, 'flats', { tint: BRICK, iron: 0x8d857b }], [18.09, 'flats', { tint: BRICK, iron: 0x8d857b }]] },
  plain: [['F', 0, 8.3, -0.8, G, 0, 0xcfc6b4], ['F', 16.2, null, -0.8, G, 0, 0xc6bfb0], ['P', 0, null, -0.8, G, 0, 0xb9ab90], ['a', 0, null, -0.8, G, 0, 0xb9ab90], ['b', 0, null, -0.8, G, 0, 0xb9ab90], ['R', 0, 9.8, -0.8, G, 0, 0xb7a084], ['R', 9.8, null, -0.8, G, 0, 0xcfc6b4]],
  panes: [
    ...up.flatMap((y, k) => [[0.7, 1.9], [3.1, 5.3], [16.3, 18.4]].map(([a, z]) => ['F', a, z, y + 0.95, y + 2.45, 0.08, WINDOW, 0, 1, k + 1])),
    ['P', 0.9, 2.1, 1.6, 3.1, 0.05, WINDOW, 0, 1, 0], ['P', 3.9, 5.6, 0.25, 3, 0.05, DOOR], ['P', 6.4, 7.4, 1.8, 3.1, 0.05, WINDOW, 0, 1, 0], ['R', 0.5, 1.4, 0, 2.3, 0.05, DOOR], ['F', 16.4, 20.1, 0.1, 3.2, 0.05, BIG, OFFICE, 3], ['F', 20.5, 24.1, 0.1, 3.2, 0.05, BIG, OFFICE, 3],
  ],
  boxes: [
    ...up.flatMap((y) => [[0.7, 1.9], [3.1, 5.3], [16.3, 18.4]].map(([a, z]) => ['F', a - 0.14, z + 0.14, y + 0.81, y + 2.59, 0, 0.05, FRAME])),
    ['P', 0, 7.9, -0.8, 0.25, 0, 1.25, 0xb08a68], ...[8.3, 11.5, 14.1, 15.85].map((u) => ['F', u, u + 0.35, -0.8, G, -0.4, 0.02, STONE]), ['F', 8.3, 16.2, 4.05, G, -0.3, 0, STONE],
    ['F', 0, 24.47, G + 3 * H - 0.1, G + 3 * H + 0.15, 0, 0.6, SLAB], ['R', 0, 18.09, G + 3 * H - 0.09, G + 3 * H + 0.14, 0, 0.6, SLAB],
    ['F', 19.95, 20.7, 3.55, 4.2, 0.02, 0.4, 0xd9d8d2], ['F', 14.9, 16.1, 3.72, 4.18, 0.85, 0.95, 0x141816], ['F', 23.75, 24.05, 0.5, 3, 0.05, 0.09, 0xb8202a], ['R', 9.4, 10, -0.4, 1.3, 0.05, 0.45, 0x6c7f70],
  ],
  floors: [['F', [[8.3, 0], [16.2, 0], [16.2, -1.35], [8.3, -1.35]], G - 0.02, false, 0xa89c86]],
  cloths: [['F', 7.6, 15.2, up[2] - 0.2, 1.7, 0.9, BLUE], ['F', 6.6, 13, up[2] + H - 0.2, 1.5, 0.4, 0x2b3a58], ['F', 19.4, 24.2, up[2] - 0.2, 1.7, 0.9, 0x2d5c9c], ['F', 19.4, 24.2, up[2] + H - 0.2, 1.5, 0.5, 0x2b3a58], ['R', 3.6, 6.8, up[1] - 0.2, 1.6, 1.3, 0xc9bda8], ['R', 10.5, 14, up[1] - 0.2, 1.6, 1.3, 0xc9bda8], ['R', 10.5, 14, up[2] - 0.2, 1.6, 1, 0xc9bda8]],
  boards: [
    ['F', 0.8, 4.4, 3.25, 3.95, 0.12, 'kfh3 money', 0.4], ['F', 0.9, 4.3, 0, 3.2, 0.06, 'kfh3 exchange', 0.1], ['F', 4.7, 8.1, 0, 4, 0.06, 'kfh3 hair', 0.05],
    ['F', 16.7, 18.9, 0.6, 1.5, 0.09, 'kfh3 rites', 0.08], ['F', 16.35, 19.9, 3.3, 4.1, 0.12, 'kfh3 funeral', 0.3], ['F', 22, 24.05, 0.2, 0.5, 0.09, 'kfh3 arrows', 0.15], ['F', 23.05, 23.45, 0.75, 2.5, 0.09, 'kfh3 buttons', 0.1], ['F', 20.75, 24.3, 3.3, 4.05, 0.12, 'kfh3 eltech', 0.4],
    ['F', 14.95, 16.05, 3.75, 4.15, 0.98, 'kfh3 led', 0.9], ['P', 0.7, 2.5, 0.35, 1.5, 0.04, 'kfh3 tags'], ['P', 5.9, 7.7, 0.35, 1.6, 0.04, 'kfh3 tags'],
    ['R', 14.1, 17.6, 3.25, 3.95, 0.12, 'kfh3 money', 0.4], ['R', 14.2, 17.5, 0, 3.2, 0.06, 'kfh3 exchange', 0.1], ['R', 10.4, 13.3, 0, 3, 0.06, 'kfh3 away', 0.05],
    ...[2.4, 4, 5.6, 7.2].map((u) => ['R', u, u + 1.25, 1.5, 2.9, 0.06, 'kfh3 grille']), ...up.map((y) => ['R', 8.1, 9, y + 1.1, y + 2.2, 0.05, 'kfh3 lattice']),
  ],
  pictures: { 'kfh3 money': [400, 78, board], 'kfh3 exchange': [330, 310, exchange], 'kfh3 hair': [330, 390, hair], 'kfh3 rites': [264, 108, rites], 'kfh3 funeral': [470, 106, funeral], 'kfh3 arrows': [240, 36, arrows], 'kfh3 buttons': [48, 200, buttons], 'kfh3 eltech': [470, 100, eltech], 'kfh3 led': [120, 44, led], 'kfh3 tags': [180, 120, tags], 'kfh3 away': [270, 280, away], 'kfh3 grille': [90, 100, grille], 'kfh3 lattice': [60, 72, lattice] },
  street: [1.4, 3.5, 5.6, 7.7, 9.8, 11.9, 14, 16.1, 18.2, 20.3, 22.4].map((u) => ['bollard', 'F', u, 2.2]),
  glows: [['F', 18.2, 1.2, 3, 2.4, 2, 1], ['F', 22.3, 1.2, 3, 2.4, 2, 1]],
};

const CREAM = 0xcdc5b1, OCHRE = 0xbfa878, GREY = 0x9b978f, g2 = 4.9;
function dead(g, w, h) { ground(g, w, h, '#4b6a77'), (g.fillStyle = 'rgba(30,50,60,.2)'), g.fillRect(0, h * 0.3, w, h * 0.04), (g.fillStyle = '#141617'), g.fillRect(0, h * 0.34, w, h * 0.66), (g.strokeStyle = '#3b4042'), (g.lineWidth = 1.5), g.beginPath(); for (let x = -h; x < w; x += 10) g.moveTo(x, h * 0.36), g.lineTo(x + h * 0.6, h), g.moveTo(x + h * 0.6, h * 0.36), g.lineTo(x, h); g.stroke(), (g.fillStyle = '#4d5254'), g.fillRect(w * 0.66, h * 0.34, 5, h * 0.66), g.fillRect(0, h * 0.34, w, 4); }
function hall(g, w, h) {
  ground(g, w, h, '#c9b98f'); for (const x of [0, w * 0.84]) for (let k = 0; k < 11; k++) (g.fillStyle = k % 2 ? '#8a6f4c' : '#6d5a43'), g.beginPath(), g.moveTo(x + w * 0.08, (h * k) / 11), g.lineTo(x + w * 0.15, (h * (k + 0.5)) / 11), g.lineTo(x + w * 0.08, (h * (k + 1)) / 11), g.lineTo(x + w * 0.01, (h * (k + 0.5)) / 11), g.fill();
  (g.fillStyle = '#e6e1d2'), g.fillRect(w * 0.18, h * 0.26, w * 0.64, h * 0.72); for (const x of [0.22, 0.6]) for (let k = 0; k < 3; k++) (g.fillStyle = '#49545a'), g.fillRect(w * x, h * (0.3 + 0.13 * k), w * 0.18, h * 0.11);
  (g.fillStyle = '#b5ad9b'), g.fillRect(w * 0.415, h * 0.27, 2, h * 0.7), g.fillRect(w * 0.57, h * 0.27, 2, h * 0.7);
}
const books = (g, w, h) => { ground(g, w, h, '#d3cebf'), (g.fillStyle = '#e9ece4'), g.fillRect(0, h * 0.04, w, h * 0.21), says(g, 'ΛΟΓΙΣΤΙΚΑ ΦΟΡΟΛΟΓΙΚΑ', w * 0.5, h * 0.085, w * 0.94, 'plain', h * 0.06, RED), (g.fillStyle = '#4fa596'), g.fillRect(0, h * 0.13, w, h * 0.12), strokes(g, w * 0.08, h * 0.17, w * 0.8, h * 0.03, '#eef3ee', 17), slats(g, w * 0.04, h * 0.28, w * 0.92, h * 0.72, '#33393c', '#1e2325', 6), strokes(g, w * 0.2, h * 0.5, w * 0.6, h * 0.02, '#a9b0b0', 18), strokes(g, w * 0.25, h * 0.55, w * 0.5, h * 0.02, '#a9b0b0', 19); };
const antiques = (g, w, h) => {
  ground(g, w, h, '#17171a'), (g.fillStyle = '#2b2527'), g.fillRect(0, 0, w, h * 0.28), says(g, 'ΠΑΛΑΙΟΠΩΛΕΙΟ', w * 0.5, h * 0.07, w * 0.92, 'slab', h * 0.075, '#b9aca0'), strokes(g, w * 0.3, h * 0.125, w * 0.4, h * 0.02, '#8f8580', 20), (g.strokeStyle = '#a8433a'), (g.lineWidth = 4), g.beginPath(), g.arc(w * 0.45, h * 0.2, h * 0.025, 0, 7), g.stroke();
  (g.fillStyle = '#c9c4b8'), g.fillRect(0, h * 0.28, w, 5); const r = dice(23); for (let k = 0; k < 22; k++) (g.fillStyle = ['#54402e', '#6f6656', '#3d4744'][k % 3]), g.fillRect(w * (0.05 + 0.8 * r()), h * (0.55 + 0.35 * r()), w * 0.1, h * 0.06);
  (g.fillStyle = '#ffd596'); for (const x of [0.12, 0.3]) g.beginPath(), g.arc(w * x, h * 0.48, 5, 0, 7), g.fill(); (g.fillStyle = '#4b4f50'), g.fillRect(w * 0.52, h * 0.29, 5, h * 0.71);
};
const paint = (g, w, h) => { ground(g, w, h, '#8f8a80'); for (const [y, t, a, b] of [[0.1, 0.34, 53, 7], [0.5, 0.42, 57, 6]]) scrawl(g, w * 0.06, h * y, w * 0.84, h * t, '#1c1b1d', a, b, 20), scrawl(g, w * 0.06, h * y, w * 0.84, h * t, '#aaa59d', a, b, 6), scrawl(g, w * 0.06, h * y, w * 0.84, h * t, '#1c1b1d', a + 6, b + 3, 7); };
const stoa = {
  name: 'kypselis-fokionos-h3 stoa', at: AT, seed: 12283, levels: 5, gf: g2, fh: H, back: 1, first: 1, sun: true, paint: CREAM, slab: [0.24, 0xbeb8aa], worn: 0.35,
  flats: { rail: 'bars', iron: 0x6d6a66, cloth: false },
  ring: [[4.2, 5.2, 2], [3.4, 6.1, 2], [5.4, 7.9, 2], [6.4, 6.8, 0], [10.1, 10.1, 2], [8.1, 12.3, 2], [10.9, 14.8, 2], [12.7, 12.8, 2], [18.2, 17.7, 2], [9.2, 27.8, 0], [3.5, 23, 2], [5.5, 20.8, 2], [2.8, 18.4, 2], [1, 20.5, 0], [-9.7, 11.3, 1], [-0.6, 0.9, 0]],
  frames: { K: { wall: 14 }, A: { wall: 14, from: [0, -4.2], to: [13.79, -4.2] }, l: { wall: 14, from: [0, 0], to: [0, -4.2] }, r: { wall: 14, from: [13.79, -4.2], to: [13.79, 0] } },
  storeys: { 14: [[0.3, 'blind'], [7.2, 'flats'], [13.6, 'flats'], [13.79, 'blind']] },
  plain: [['A', 0, null, -0.8, g2, 0, 0xc9c2b0], ['l', 0, null, -0.8, g2, 0, 0x8f8a80], ['r', 0, null, -0.8, g2, 0, 0xa98a5e]],
  boxes: [
    ...[3.5, 7.1, 10.7].map((u) => ['K', u, u + 0.36, -0.8, 4.4, -1.1, 0, GREY]), ['K', 0, 0.45, -0.8, 4.4, -0.5, 0, GREY], ['K', 13.35, 13.79, -0.8, 4.4, -1.1, 0, GREY],
    ['K', 0, 7.46, 4.4, g2, -0.35, 0.01, OCHRE], ['K', 7.46, 13.79, 4.4, g2, -0.35, 0.01, 0xaaa496], ...[0.05, 3.5].map((u) => ['K', u - 0.02, u + 0.38, 3.1, 4.4, -0.4, 0.02, OCHRE]),
    ['A', 3.95, 4.15, -0.8, g2, 0, 0.12, OCHRE], ['A', 4.15, 7, -0.8, 0.12, 0, 0.5, 0xb9b09c],
    ['K', 12.3, 13.6, 0.05, 1.05, 1.15, 1.95, 0x233f73], ['K', 12.25, 13.65, 1.05, 1.2, 1.1, 2, 0x2b4b82],
  ],
  floors: [['K', [[0, 0], [13.79, 0], [13.79, -4.25], [0, -4.25]], g2 - 0.02, false, 0x9d978a]],
  cloths: [['K', 7.4, 13.5, g2 + H - 0.2, 1.8, 1, BLUE], ['K', 7.4, 13.5, g2 + 2 * H - 0.2, 1.5, 0.4, 0x3a4c5c], ['K', 7.4, 13.5, g2 + 3 * H - 0.2, 1.5, 0.4, 0x3b6da0]],
  boards: [['A', 1.2, 3.9, 0, 3.7, 0.06, 'kfh3 dead'], ['A', 4.2, 7, 0.12, 3.4, 0.06, 'kfh3 hall'], ['A', 7.15, 9.45, 0, 3.4, 0.06, 'kfh3 books', 0.05], ['A', 9.7, 12.4, 0, 3.9, 0.06, 'kfh3 antiques', 0.15], ['l', 0.6, 4, 0.2, 2.9, 0.05, 'kfh3 paint']],
  pictures: { 'kfh3 dead': [240, 330, dead], 'kfh3 hall': [260, 304, hall], 'kfh3 books': [230, 340, books], 'kfh3 antiques': [250, 360, antiques], 'kfh3 paint': [300, 238, paint] },
  street: [0.4, 2.7, 4.8, 6.9, 9, 11.1].map((u) => ['bollard', 'K', u, 2.2]),
  glows: [['A', 11, 1.2, 2.6, 2.2, 2, 1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '19_16': { 12283: stoa, 12286: lights } };
