// Αμβροσίου Φραντζή with Καπετάν Ρέμπελου. Measured on Mapillary 2219991941535444, 3311630409092645, 1690246604685891, 554641956438490 and 2257348351085090 (July 2022), and on 116122567713402, 1402702123517913, 400272928240200, 277481184463400 and 324405212946698 (February 2022) for what cars and leaves hid later.
// The shops that carry the surname of their owner have only strokes in its place; telephone numbers are left out.
import { BIG, DOOR, OFFICE, SHOP, SMALL, ground, plate, says } from './draw.js';

const AT = [-465, 1835];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const box = (g, col, x, y, w, h) => ((g.fillStyle = col), g.fillRect(x, y, w, h));
/** Stands for a name: strokes as thick and as close as letters, that make no word. */
const strokes = (g, x, y, w, h, col, thick = 3, seed = 5) => {
  const r = dice(seed * 7919), b = h * 0.72, n = Math.max(3, Math.round(w / b)); (g.strokeStyle = col), (g.lineWidth = thick), (g.lineCap = 'butt'), g.beginPath();
  for (let k = 0; k < n; k++) { const a = x + (w * k) / n, e = a + (w / n) * 0.68, m = y + h * (0.35 + 0.3 * r()); g.moveTo(a + h * 0.12, y), g.lineTo(a, y + h); if (r() > 0.4) g.moveTo(a, m), g.lineTo(e, m); if (r() > 0.45) g.moveTo(e + h * 0.12, y), g.lineTo(e, y + h); else g.moveTo(a + h * 0.1, y + h * 0.05), g.lineTo(e, y + h * (r() > 0.5 ? 0.05 : 0.95)); }
  g.stroke();
};
const lines = (g, x, y, w, n, gap, col) => { for (let k = 0; k < n; k++) box(g, col, x + (k % 2) * 4, y + k * gap, w - (k % 3) * 9, 2); };
/** Dark glass with goods on shelves behind it, dim, and the street mirrored over them. */
const goods = (g, x, y, w, h, seed, cols = ['#8f2f2c', '#b9b6ae', '#5b6066', '#a98a3a']) => {
  const f = g.createLinearGradient(x, y, x + w * 0.4, y + h); f.addColorStop(0, '#3b4244'), f.addColorStop(1, '#15181a'), (g.fillStyle = f), g.fillRect(x, y, w, h);
  const r = dice(seed * 7919); g.save(), g.beginPath(), g.rect(x, y, w, h), g.clip(), (g.globalAlpha = 0.5);
  for (let s = 0; s < 4; s++) { const foot = y + h * (0.46 + 0.16 * s); for (let a = x + 3; a < x + w; ) { const b = 4 + 11 * r(), c = h * (0.04 + 0.08 * r()); if (r() > 0.25) (g.fillStyle = cols[Math.floor(r() * cols.length)]), g.fillRect(a, foot - c, b, c); a += b + 1 + 5 * r(); } box(g, '#6a6d6c', x, foot, w, 1.5); }
  (g.globalAlpha = 1), (g.fillStyle = 'rgba(190,205,205,.10)'), g.beginPath(), g.moveTo(x + w * 0.1, y + h), g.lineTo(x + w * 0.35, y), g.lineTo(x + w * 0.55, y), g.lineTo(x + w * 0.3, y + h), g.fill(), g.restore();
};
const frames = (g, x, y, w, h, n, col, t = 4) => { for (let k = 0; k <= n; k++) box(g, col, x + (w - t) * k / n, y, t, h); box(g, col, x, y, w, t), box(g, col, x, y + h - t, w, t); };
const slats = (g, x, y, w, h, col, dark) => { box(g, col, x, y, w, h); for (let k = y + 2; k < y + h; k += 6) box(g, dark, x, k, w, 2); };

function moto(g, w, h) {
  ground(g, w, h, '#24262a'), box(g, '#17181b', w * 0.03, h * 0.02, w * 0.94, h * 0.25);
  (g.fillStyle = '#c8332c'); for (const [x, y] of [[0.07, 0.07], [0.1, 0.13], [0.13, 0.07], [0.07, 0.19]]) g.save(), g.translate(w * x, h * y), g.transform(1, 0, -0.4, 1, 0, 0), g.fillRect(0, 0, w * 0.035, h * 0.05), g.restore();
  says(g, 'LAPOUTIS', w * 0.37, h * 0.12, w * 0.36, 'plain', h * 0.085, '#e8e8e6', 800), says(g, 'MOTO SERVICE', w * 0.73, h * 0.12, w * 0.32, 'plain', h * 0.07, '#d23a31'), lines(g, w * 0.2, h * 0.21, w * 0.6, 1, 4, '#9a9a98');
  box(g, '#101113', 0, h * 0.29, w, h * 0.07), lines(g, w * 0.1, h * 0.32, w * 0.75, 1, 4, '#8b3a36');
  box(g, '#0f1012', w * 0.1, h * 0.39, w * 0.84, h * 0.61); const r = dice(9); for (let k = 0; k < 30; k++) box(g, ['#3c3f44', '#6d2623', '#555a5e'][k % 3], w * (0.13 + 0.76 * r()), h * (0.55 + 0.35 * r()), 12, 8);
  box(g, '#b32c26', w * 0.62, h * 0.42, w * 0.1, h * 0.05), box(g, '#cfcfcb', w * 0.2, h * 0.41, w * 0.26, 3);
}
function txt(g, w, h) {
  ground(g, w, h, '#d9d9d3'), box(g, '#f0f0ec', 3, h * 0.05, w - 6, h * 0.31), says(g, 'TXT', w * 0.18, h * 0.15, w * 0.28, 'plain', h * 0.15, '#24458f', 900), box(g, '#cc2f2b', w * 0.13, h * 0.09, w * 0.05, h * 0.03);
  says(g, 'Ανταλλακτικά Αυτοκινήτων', w * 0.66, h * 0.1, w * 0.62, 'plain', h * 0.045, '#24458f'), strokes(g, w * 0.4, h * 0.14, w * 0.52, h * 0.08, '#24458f', 5), says(g, 'ΚΑΙΝΟΥΡΙΑ - ΜΕΤΑΧΕΙΡΙΣΜΕΝΑ - ΓΝΗΣΙΑ', w * 0.5, h * 0.27, w * 0.92, 'plain', h * 0.045, '#33363c'), lines(g, w * 0.06, h * 0.325, w * 0.85, 1, 3, '#7a7d84');
  goods(g, 6, h * 0.4, w - 12, h * 0.5, 13, ['#d8d6d0', '#b04a86', '#b9c93c', '#3b3d42']), box(g, '#d9d9d3', 0, h * 0.53, w, 4), frames(g, 3, h * 0.39, w - 6, h * 0.53, 5, '#e6e6e1', 5), box(g, '#c5c4bc', 0, h * 0.92, w, h * 0.08);
}
function boxesShop(g, w, h) {
  ground(g, w, h, '#17935a'); box(g, '#8cc6a2', w * 0.28, h * 0.04, w * 0.55, h * 0.3), says(g, 'ΕΤΟΙΜΑ', w * 0.55, h * 0.09, w * 0.4, 'plain', h * 0.075, '#0f7a49', 800), says(g, 'ΧΑΡΤΟΚΙΒΩΤΙΑ', w * 0.555, h * 0.18, w * 0.52, 'plain', h * 0.09, '#0f7a49', 800), says(g, 'ΕΙΔΗ ΣΥΣΚΕΥΑΣΙΑΣ', w * 0.555, h * 0.27, w * 0.5, 'plain', h * 0.055, '#0f7a49');
  for (const [x, y] of [[0.03, 0.1], [0.05, 0.72], [0.88, 0.26]]) box(g, '#c08a5a', w * x, h * y, w * 0.09, h * 0.1), box(g, '#9c6a40', w * x, h * y, w * 0.09, h * 0.025);
  (g.save(), g.translate(w * 0.22, h * 0.42), g.rotate(-Math.PI / 2), strokes(g, -h * 0.35, -6, h * 0.7, 13, '#c8332c', 4, 3), g.restore());
  box(g, '#e8efe8', w * 0.29, h * 0.36, w * 0.53, h * 0.09), strokes(g, w * 0.33, h * 0.375, w * 0.42, h * 0.05, '#17935a', 4, 8);
  box(g, '#d6d7d2', 0, h * 0.42, w * 0.13, h * 0.12), (g.fillStyle = '#5b5e5e'), g.beginPath(), g.arc(w * 0.05, h * 0.48, h * 0.04, 0, 7), g.fill();
  goods(g, w * 0.28, h * 0.47, w * 0.55, h * 0.47, 21, ['#cbb48f', '#e3e0d6', '#a88a63']), frames(g, w * 0.28, h * 0.46, w * 0.55, h * 0.52, 4, '#eceeea', 6);
  box(g, '#0f7d4b', w * 0.86, h * 0.5, w * 0.11, h * 0.38), lines(g, w * 0.875, h * 0.54, w * 0.09, 7, 11, '#a7d6ba'), box(g, '#d9dcd6', w * 0.9, h * 0.04, w * 0.07, h * 0.1), box(g, '#c8332c', w * 0.94, h * 0.04, w * 0.03, h * 0.1);
}
const bolt = (g, x, y, r, col) => { (g.strokeStyle = col), (g.lineWidth = r * 0.16), g.beginPath(), g.arc(x, y, r, 0, 7), g.stroke(), (g.fillStyle = col), g.beginPath(), g.moveTo(x - r * 1.2, y + r * 0.12), g.lineTo(x + r * 0.3, y - r * 0.22), g.lineTo(x + r * 0.05, y), g.lineTo(x + r * 1.2, y - r * 0.12), g.lineTo(x - r * 0.3, y + r * 0.22), g.lineTo(x - r * 0.05, y), g.fill(); };
function opel(g, w, h) {
  ground(g, w, h, '#2a2c2c'), box(g, '#2a4c96', 0, h * 0.02, w * 0.22, h * 0.32), bolt(g, w * 0.11, h * 0.13, h * 0.055, '#e4e7ea'), says(g, 'OPEL', w * 0.11, h * 0.29, w * 0.18, 'plain', h * 0.06, '#eef0f2');
  box(g, '#ead22c', w * 0.22, h * 0.02, w * 0.78, h * 0.25), says(g, 'ΑΝΤΑΛΛΑΚΤΙΚΑ ΑΥΤΟΚΙΝΗΤΩΝ', w * 0.57, h * 0.055, w * 0.62, 'plain', h * 0.045, '#23262b'), box(g, '#2a4c96', w * 0.92, h * 0.03, w * 0.07, h * 0.05);
  strokes(g, w * 0.32, h * 0.1, w * 0.48, h * 0.08, '#cf2b27', 6, 7), says(g, 'ΦΡΑΝΤΖΗ', w * 0.5, h * 0.235, w * 0.34, 'plain', h * 0.05, '#23262b'), says(g, '72', w * 0.8, h * 0.225, w * 0.16, 'plain', h * 0.085, '#23262b', 800);
  box(g, '#e9ebee', w * 0.22, h * 0.27, w * 0.78, h * 0.07), lines(g, w * 0.28, h * 0.3, w * 0.64, 2, 6, '#2a4c96');
  goods(g, 0, h * 0.35, w, h * 0.58, 31, ['#a8302b', '#8d9196', '#3d4a45', '#c23b34']), box(g, '#2a4c96', w * 0.41, h * 0.37, w * 0.12, h * 0.1), says(g, '72', w * 0.47, h * 0.42, w * 0.1, 'plain', h * 0.08, '#fff', 800), frames(g, 0, h * 0.35, w, h * 0.6, 3, '#4b4d4c', 4), box(g, '#a7a295', 0, h * 0.94, w, h * 0.06);
}
function shelves(g, w, h) {
  ground(g, w, h, '#33302d'), box(g, '#1d1c1c', 4, 4, w - 8, h * 0.38), box(g, '#6d6a64', w * 0.75, h * 0.08, w * 0.2, h * 0.2), box(g, '#b9b7b0', 0, h * 0.3, w, 4); const r = dice(12);
  for (let k = 0; k < 9; k++) for (let j = 0; j < 4; j++) { const x = w * (0.03 + 0.103 * k), y = h * (0.42 + 0.12 * j); box(g, '#b3b1ab', x, y, w * 0.1, h * 0.115), box(g, ['#4c1c1b', '#2a2526', '#7c2422'][Math.floor(r() * 3)], x + 2, y + 2, w * 0.1 - 5, h * 0.09); }
  box(g, '#c4d62b', w * 0.2, 0, w * 0.19, h * 0.46), bolt(g, w * 0.295, h * 0.13, h * 0.05, '#55601c'), box(g, '#8d877c', 0, h * 0.92, w, h * 0.08);
}
const CREAM = 0xe2d3ae, WHITE = 0xe3dfd4, BROWN = 0x71503f, AWN = 0xb7ad9b, SAFFRON = 0xdc9a26;
const cream = {
  name: 'frantzi-rempelou cream', at: AT, seed: 5326, levels: 5, gf: 4.7, fh: 2.95, back: 0, first: 1, paint: CREAM, slab: [0.36, WHITE], flats: { rail: 'bars', iron: BROWN, cloth: false },
  ring: [[-11.2, 15.6, 1], [-0.3, 4, 1], [14.7, 19.6, 0], [7.2, 26.4, 2], [5.2, 24.5, 2], [2.3, 26.8, 0], [-3.9, 19, 0], [-7.6, 21.5, 0]],
  frames: { R: { wall: 0 }, F: { wall: 1 } },
  storeys: { 0: [[8, 'flats'], [15.95, 'flats']], 1: [[7.2, 'flats'], [14.4, 'flats'], [21.67, 'flats']] },
  plain: [['F', 0, null, -0.8, 4.7, 0, 0xcfc8ba], ['R', 0, null, -0.8, 4.7, 0, 0xc2b39c]],
  panes: [['R', 9.2, 12.4, 0, 2.7, 0.05, BIG, SMALL]],
  boxes: [['F', 21.1, 21.75, -0.8, 4.34, 0, 0.12, SAFFRON], ['R', -0.12, 0.8, -0.8, 4.34, 0, 0.12, SAFFRON], ['F', 0, 0.8, -0.8, 4.34, 0, 0.12, 0xe0ddd4], ['F', 16.4, 16.72, -0.8, 4.34, 0, 0.1, 0xb9ac95],
    ['R', 5.85, 5.97, -0.8, 4.34, 0, 0.12, 0xc9c5bb], ['R', 6.1, 6.22, -0.8, 4.34, 0, 0.12, 0xb9b4a9], ['R', 6.6, 7.5, 3.1, 3.7, 0, 0.35, 0xd5d3cb], ['R', 13.1, 15.8, 2.75, 3.15, 0, 0.1, 0x8e2430],
    // the two skips of the council, which have stood at this corner in every photo
    ['R', 1.6, 3.2, 0.15, 1.15, 1.1, 2, 0x20382b], ['R', 1.55, 3.25, 1.15, 1.25, 1.05, 2.05, 0x182b21], ['R', 3.6, 5.2, 0.15, 1.15, 1.1, 2, 0x23468f], ['R', 3.55, 5.25, 1.15, 1.25, 1.05, 2.05, 0x1b3878]],
  cloths: [['F', 11.6, 21.3, 7.5, 1.8, 2, AWN], ['F', 0.6, 6, 10.45, 1.7, 1, 0xc0a98c], ['F', 0.6, 14, 13.4, 1.4, 1, AWN], ['F', 14.6, 21.2, 16.3, 1.4, 1, AWN]],
  boards: [['F', 0.85, 7.05, 0, 4.1, 0.06, 'moto', 0.1], ['F', 7.25, 11.35, 0, 4.2, 0.06, 'txt', 0.12], ['F', 11.45, 16.35, 0, 4.2, 0.06, 'cartons', 0.12], ['F', 16.75, 21.05, 0, 4.2, 0.06, 'opel', 0.15],
    ['R', 0.85, 5.75, 0, 4.2, 0.06, 'shelves', 0.12], ['R', 6.45, 8.7, 0, 2.95, 0.05, 'shutter'], ['R', 13.2, 15.7, 0, 2.7, 0.05, 'shutter'], ['R', 9.8, 11.4, 3.1, 4.1, 0.05, 'grille']],
  pictures: { moto: [372, 246, moto], txt: [308, 315, txt], cartons: [368, 315, boxesShop], opel: [323, 315, opel], shelves: [294, 252, shelves], shutter: [80, 90, (g, w, h) => slats(g, 0, 0, w, h, '#aeb0a4', '#8c8e84')], grille: [80, 50, (g, w, h) => { ground(g, w, h, '#4a463f'); for (let k = 0; k < 9; k++) box(g, '#d8cdb4', k * 10, 0, 4, h); box(g, '#d8cdb4', 0, h / 2, w, 3); }] },
  glows: [['F', 18.9, 1.2, 3, 2.4, 1.8, 1]],
  street: [['clear', 'F', 10, 7.8, 14, 'tree']],
};

function display(g, w, h) {
  goods(g, 0, 0, w, h, 6, ['#d5d6d2', '#8d9296', '#3a3f44', '#b9bcbb']); box(g, '#77756c', 0, h * 0.2, w, h * 0.13), box(g, '#6d3034', w * 0.3, h * 0.25, w * 0.16, h * 0.05);
  box(g, '#8f918d', w * 0.08, h * 0.36, w * 0.38, h * 0.36), box(g, '#4b3436', w * 0.1, h * 0.44, w * 0.34, h * 0.26), says(g, 'Wohntrend hellas', w * 0.27, h * 0.4, w * 0.34, 'plain', h * 0.06, '#33363a');
  for (const [x, y, a, b] of [[0.08, 0.76, 0.16, 0.18], [0.27, 0.72, 0.1, 0.24], [0.4, 0.62, 0.07, 0.3], [0.68, 0.55, 0.09, 0.2], [0.8, 0.68, 0.14, 0.26]]) box(g, '#a3a5a2', w * x, h * y, w * a, h * b), box(g, '#2d3236', w * (x + 0.01), h * (y + 0.03), w * (a - 0.02), h * b * 0.55);
  frames(g, 0, 0, w, h, 2, '#33302f', 3);
}
const RED = 0xa31f35, FASCIA = 0x959ba3;
/** The red pillars lean outwards and widen upwards: steps of 0.2 m look straight from a car. */
const leaning = (f, u0, u1, to) => Array.from({ length: 19 }, (_, k) => [f, u0 + (to < 0 ? -to : 0) * (1 - k / 18), u1 - (to > 0 ? to : 0) * (1 - k / 18), k ? k * 0.2 : -0.8, (k + 1) * 0.2, 0, 0.25 + 0.0275 * k, RED]);
const radio = {
  name: 'frantzi-rempelou red', at: AT, seed: 5338, levels: 5, gf: 5.2, fh: 3, back: 0, first: 1, paint: 0xcfb7a0, slab: [0.24, 0xcac6bd], flats: { rail: 'bars', iron: 0xc6c2b8, cloth: false },
  ring: [[-14.1, -7.4, 1], [-6.5, -0.6, 1], [-21.9, 16.7, 2], [-26.1, 7.5, 2], [-20.5, 2.1, 2], [-22, 0.5, 0]],
  frames: { F: { wall: 0 }, R: { wall: 1 } },
  storeys: { 0: [[8.2, 'flats'], [10.17, 'blind', { tint: 0xa8a39b }]], 1: [[3, 'blind'], [9.8, 'flats'], [16.4, 'flats'], [23.14, 'flats']], 2: [[10.1, 'blind', { tint: 0xd9ab96, worn: 0.4 }]] },
  plain: [['F', 0, null, -0.8, 5.2, 0, 0x5a5554], ['R', 0, 16.6, -0.8, 5.2, 0, 0xd2b79c], ['R', 16.6, null, -0.8, 5.2, 0, 0x5a5554]],
  panes: [['F', 2.05, 3.45, 0, 2.2, 0.05, SHOP, OFFICE], ['R', 17.5, 19.6, 0.3, 3.7, 0.05, SHOP, OFFICE], ['R', 20.3, 22.3, 0.3, 3.7, 0.05, SHOP, OFFICE], ['R', 12.8, 14.2, 0, 2.6, 0.05, DOOR]],
  boxes: [['F', -0.9, 10.17, 3.8, 5.16, 0, 0.9, FASCIA], ['R', 16.6, 23.14, 3.8, 5.16, 0, 0.9, FASCIA], ...leaning('F', 0.75, 1.95, -0.5), ...leaning('F', 3.5, 4.35, -0.3), ...leaning('F', 9.35, 9.85, 0), ...leaning('R', 22.3, 23.1, 0.3), ...leaning('R', 19.6, 20.3, 0.25), ...leaning('R', 16.8, 17.5, 0.25),
    ['F', 9.5, 9.95, 0, 1, 0.8, 1.15, 0xe0bb22], ['R', 4.6, 5.4, 2.5, 3.1, 0, 0.35, 0xd8d6cf], ['R', 4.6, 5.4, 3.3, 3.9, 0, 0.35, 0xd8d6cf]],
  rails: [['R', 2, 3.4, -0.1, 0.9, 1.4, 'bars', 0x222324], ['R', 5.2, 6.6, -0.1, 0.9, 1.4, 'bars', 0x222324], ['R', 8.4, 9.8, -0.1, 0.9, 1.4, 'bars', 0x222324]],
  cloths: [['F', 3.5, 8, 8, 1.6, 1.1, 0x17795f], ['F', 3.5, 8, 11, 1.6, 1.1, 0x17795f], ['F', 0.2, 8, 17, 1.6, 1.2, 0x14876c]],
  boards: [['F', 0.9, 9.9, 3.9, 5.1, 0.93, 'letters'], ['F', 4.4, 9.3, 0.1, 3.75, 0.05, 'display', 0.2], ['F', 2, 3.45, 2.25, 3.78, 0.06, 'seventy'],
    ['R', 0.8, 3.4, 0, 2, 0.05, 'garage'], ['R', 3.9, 5.6, 0, 2, 0.05, 'garage'], ['R', 1.2, 2.6, 2.6, 4.2, 0.05, 'pale'], ['R', 6.8, 8.2, 1.5, 3.2, 0.05, 'pale'], ['R', 9.8, 11.2, 1.5, 3.2, 0.05, 'pale']],
  pictures: { letters: [700, 94, (g, w, h) => { ground(g, w, h, '#959ba3'); says(g, 'ου', w * 0.09, h * 0.54, w * 0.05, 'slab', h * 0.34, '#d9d9d2'); for (const [d, c] of [[3, '#4d2738'], [0, '#a2476a']]) says(g, 'ηλεκτρονικα & ηχος', w * 0.55 + d, h * 0.5 + d, w * 0.77, 'slab', h * 0.66, c, 900); }],
    display: [294, 219, display], seventy: plate(110, 116, '#c4c3bb', [['70', 0.6, 'plain', 42, '#a31f35']]), garage: [130, 100, (g, w, h) => { ground(g, w, h, '#c9c6ba'); for (let k = 0; k < 4; k++) box(g, '#84938c', 4 + k * 32, 5, 27, h - 9); }],
    pale: [70, 80, (g, w, h) => { ground(g, w, h, '#bdb7aa'), slats(g, 6, 6, 27, h - 12, '#a39d90', '#868073'), slats(g, 37, 6, 27, h - 12, '#a39d90', '#868073'); }] },
  glows: [['F', 6.8, 1.3, 3, 2.6, 1.8, 1]],
  street: [['clear', 'F', 5.5, 9.4, 9, 'tree']],
};

function service(g, w, h) {
  const f = g.createLinearGradient(0, 0, w, 0); f.addColorStop(0, '#7c2a1e'), f.addColorStop(0.3, '#4d3a24'), f.addColorStop(1, '#3a4628'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = '#c2331f'), g.beginPath(), g.moveTo(0, h * 0.25), g.quadraticCurveTo(w * 0.15, h * 0.1, w * 0.25, h * 0.5), g.lineTo(w * 0.17, h * 0.95), g.lineTo(0, h * 0.9), g.fill();
  for (const [r, c] of [[0.36, '#17181a'], [0.24, '#a9abad'], [0.08, '#2b2c2e']]) (g.fillStyle = c), g.beginPath(), g.arc(w * 0.13, h * 0.62, h * r, 0, 7), g.fill();
  says(g, 'Car', w * 0.36, h * 0.36, w * 0.17, 'plain', h * 0.52, '#b9c332', 800), says(g, 'SERVICE', w * 0.7, h * 0.36, w * 0.5, 'plain', h * 0.52, '#d8cf3a', 800), says(g, 'www.c-service.gr', w * 0.43, h * 0.82, w * 0.3, 'plain', h * 0.2, '#e8e6dc'), lines(g, w * 0.68, h * 0.8, w * 0.25, 2, 6, '#d5d3c8');
}
function workshop(g, w, h) {
  ground(g, w, h, '#121315'); const r = dice(3); for (let k = 0; k < 40; k++) box(g, ['#2f3338', '#4a2a28', '#2c4b6e', '#59595a'][k % 4], w * r(), h * (0.3 + 0.55 * r()), 8 + 12 * r(), 7);
  (g.fillStyle = '#5c6266'), g.beginPath(), g.ellipse(w * 0.3, h * 0.72, w * 0.14, h * 0.2, 0, 0, 7), g.fill(), box(g, '#1c2023', w * 0.21, h * 0.55, w * 0.18, h * 0.11), box(g, '#e4e6e0', w * 0.18, h * 0.74, w * 0.03, h * 0.06), box(g, '#e4e6e0', w * 0.39, h * 0.74, w * 0.03, h * 0.06);
  box(g, '#28356f', 0, 0, 7, h), box(g, '#28356f', w - 7, 0, 7, h), box(g, '#8d2a2a', 7, 0, 3, h), box(g, '#d8d6cc', w * 0.3, h * 0.08, w * 0.12, 3), box(g, '#d8d6cc', w * 0.62, h * 0.08, w * 0.12, 3);
}
const SAGE = 0x87938a;
const garage = {
  name: 'frantzi-rempelou service', at: AT, seed: 5339, levels: 5, gf: 5.1, fh: 2.95, back: 0, first: 1, paint: 0xa3aba2, slab: [0.4, 0x6d7b72], flats: { rail: 'bars', iron: 0x353a3a, cloth: false },
  ring: [[-20.7, -14, 1], [-14.1, -7.4, 0], [-22, 0.5, 2], [-28.6, -6.1, 0]],
  frames: { F: { wall: 0 } },
  storeys: { 0: [[8, 'flats'], [9.32, 'blind']] },
  plain: [['F', 0, null, -0.8, 5.1, 0, SAGE], ['F', 7.9, null, -0.8, 3.4, 0.01, 0x55585a]],
  panes: [['F', 6.8, 7.85, 0.1, 4.2, 0.05, SHOP, OFFICE]],
  boxes: [['F', 0.02, 0.45, -0.8, 4.65, 0, 0.12, 0x747f77], ['F', 6.2, 6.7, -0.8, 4.65, 0, 0.12, 0x5a5e5e], ['F', 0.7, 6.1, 3.42, 4.38, 0, 0.12, 0x3c3f3c]],
  rails: [['F', 0.1, 8, 16.9, 1, 1, 'bars', 0x8a8f93]],
  cloths: [['F', 0.4, 6.3, 3.4, 1.9, 1.5, 0x33343a], ...[7.95, 10.9, 13.85, 16.8].map((y) => ['F', 0.2, 7.9, y, 1.5, 1.2, 0xbdb5a8])],
  boards: [['F', 0.75, 6.05, 3.46, 4.34, 0.14, 'service', 0.15], ['F', 0.5, 6.15, 0, 3.4, 0.05, 'workshop', 0.12]],
  pictures: { service: [530, 88, service], workshop: [285, 171, workshop] },
  glows: [['F', 3.3, 1.2, 2.6, 2.4, 1.8, 0.9]],
  street: [['clear', 'F', 4.5, 9.7, 9, 'tree']],
};

const upright = (word) => (g, w, h) => { ground(g, w, h, '#d9ccb8'); const n = [...word]; n.forEach((c, k) => says(g, c, w / 2, h * (k + 0.5) / n.length, w * 0.7, 'plain', h / n.length * 0.95, '#b3262c')); };
/** The windows of the parts shop: makes on a white strip, black glass with letters on it. */
const parts = (makes) => (g, w, h) => {
  ground(g, w, h, '#17191b'), box(g, '#cfd0cc', 0, 0, w, h * 0.24), says(g, 'ΑΝΤΑΛΛΑΚΤΙΚΑ', w / 2, h * 0.07, w * 0.92, 'plain', h * 0.1, '#5b93b8', 800); makes.forEach(([t, c], k) => { const x = w * (k + 0.5) / makes.length, b = w / makes.length - 6; box(g, c, x - b / 2, h * 0.14, b, h * 0.085), says(g, t, x, h * 0.185, b * 0.86, 'plain', h * 0.055, '#f2f2ee'); });
  goods(g, 4, h * 0.27, w - 8, h * 0.66, 17, ['#7c2321', '#55595d', '#8e2b28', '#2b2f33']), box(g, 'rgba(14,16,18,.75)', 4, h * 0.27, w - 8, h * 0.36), says(g, 'ΜΕΤΑΧΕΙΡΙΣΜΕΝΑ', w * 0.46, h * 0.34, w * 0.74, 'plain', h * 0.075, '#eceae4', 800), says(g, 'ΚΑΘΡΕΠΤΕΣ', w * 0.32, h * 0.44, w * 0.46, 'plain', h * 0.065, '#b3312c'), says(g, 'ΦΑΝΑΡΙΑ', w * 0.4, h * 0.53, w * 0.4, 'plain', h * 0.065, '#b3312c'), says(g, '67', w * 0.78, h * 0.47, w * 0.2, 'plain', h * 0.13, '#f2f2ee', 800), box(g, '#a79c8b', 0, h * 0.93, w, h * 0.07);
};
function entrance(g, w, h) {
  goods(g, 0, 0, w, h, 23, ['#6b2321', '#4d5155', '#2b2f33']), box(g, '#d9d8d2', 0, 0, w, h * 0.23), strokes(g, w * 0.1, h * 0.055, w * 0.78, h * 0.12, '#b3262c', 6, 11);
  frames(g, w * 0.25, h * 0.27, w * 0.5, h * 0.7, 2, '#8e9396', 4), says(g, '67', w * 0.13, h * 0.36, w * 0.2, 'plain', h * 0.15, '#f2f2ee', 800), says(g, '67', w * 0.87, h * 0.36, w * 0.2, 'plain', h * 0.15, '#f2f2ee', 800);
}
function closed(g, w, h) {
  ground(g, w, h, '#1e1d1c'), box(g, '#a9a59b', 0, h * 0.55, w, h * 0.45); for (let k = 0; k < 3; k++) box(g, '#8b8a85', w * k / 3 + 2, h * 0.31, w / 3 - 4, h * 0.23), box(g, '#2c2c2b', w * k / 3 + 6, h * 0.34, w / 3 - 12, h * 0.18);
  strokes(g, w * 0.05, h * 0.6, w * 0.25, h * 0.12, '#5d5c59', 3, 4), strokes(g, w * 0.4, h * 0.58, w * 0.5, h * 0.12, '#4a4a48', 4, 15), strokes(g, w * 0.06, h * 0.78, w * 0.3, h * 0.08, '#6f9a86', 2, 19);
}
const SAND = 0xd9ccb8, BLUE = 0x2f55a0;
const smart = {
  name: 'frantzi-rempelou smart', at: AT, seed: 6456, levels: 5, gf: 4.4, fh: 3, back: 0, first: 1, paint: 0xddd5c3, slab: [0.3, 0xe2ded3], flats: { rail: 'bars', iron: 0xcfc08a, cloth: false },
  ring: [[16.7, -17.9, 2], [18.3, -16.1, 2], [22.4, -19, 2], [23.5, -16.6, 2], [25.5, -16.8, 0], [29.2, -6.1, 1], [16.4, -1.9, 1], [8.4, -10.5, 0]],
  frames: { R: { wall: 5 }, F: { wall: 6 } },
  storeys: { 5: [[6.4, 'flats'], [12.6, 'flats'], [13.52, 'blind']], 6: [[5.9, 'flats'], [11.82, 'flats']] },
  plain: [['R', 0, null, -0.8, 4.4, 0, SAND], ['F', 0, null, -0.8, 4.4, 0, SAND]],
  panes: [['R', 5.3, 7.2, 0.2, 3, 0.05, DOOR], ['F', 0.35, 3.85, 3.05, 4.05, 0.05, SHOP, SMALL, 2], ['F', 4.5, 7.4, 3.05, 4.05, 0.05, SHOP, SMALL, 2], ['F', 7.95, 11, 3.05, 4.05, 0.05, SHOP, SMALL, 2]],
  boxes: [['R', 0.8, 3.95, 0, 2.85, 0, 0.06, 0xefede6], ['R', 1.83, 1.86, 0.1, 2.8, 0.06, 0.08, 0xaaa8a2], ['R', 2.88, 2.91, 0.1, 2.8, 0.06, 0.08, 0xaaa8a2], ['R', 7.2, 7.7, -0.8, 4.05, 0, 0.1, 0xe0d5c0], ['R', 5.25, 7.2, 3.1, 4.05, 0, 0.04, 0x7a6a4c]],
  cloths: [...[[7.35, BLUE], [13.35, 0x3a7fae]].flatMap(([y, c]) => [['R', 0.4, 6.2, y, 1.7, 1.5, c], ['R', 6.6, 12.4, y, 1.7, 1.5, c]]), ['R', 6.6, 12.4, 10.35, 1.7, 1.5, BLUE], ['R', 0.4, 12.4, 16.3, 1.2, 0.8, BLUE], ['F', 6.2, 11.6, 7.35, 1.6, 1.2, BLUE], ['F', 0.3, 6.6, 10.35, 1.6, 1.2, 0xb9bcc4], ['F', 0.3, 11, 13.35, 1.5, 1.1, 0xd9dad6]],
  boards: [['R', 0.8, 3.95, 2.9, 4.05, 0.07, 'smart', 0.1], ['R', 0.1, 0.65, 0.9, 4, 0.05, 'used'], ['R', 4, 4.5, 0.9, 4, 0.05, 'fresh'], ['R', 7.8, 12.5, 0, 3.95, 0.05, 'closed'],
    ['F', 0.35, 3.85, 0, 3, 0.05, 'left', 0.12], ['F', 4.5, 7.4, 0, 3, 0.05, 'entrance', 0.12], ['F', 7.95, 11, 0, 3, 0.05, 'right', 0.12], ['F', 11.15, 11.7, 0.9, 4, 0.05, 'used']],
  pictures: { smart: [315, 115, (g, w, h) => { ground(g, w, h, '#26282b'); (g.strokeStyle = '#c9ccce'), (g.lineWidth = 7), g.beginPath(), g.arc(w * 0.17, h * 0.38, h * 0.14, 0.9, 5.4), g.stroke(), (g.fillStyle = '#c8402f'), g.beginPath(), g.moveTo(w * 0.18, h * 0.25), g.lineTo(w * 0.24, h * 0.38), g.lineTo(w * 0.18, h * 0.51), g.fill(); says(g, 'smart', w * 0.6, h * 0.36, w * 0.6, 'plain', h * 0.44, '#eceeee', 800), says(g, 'ΑΝΤΑΛΛΑΚΤΙΚΑ', w * 0.52, h * 0.8, w * 0.7, 'plain', h * 0.18, '#eceeee'); }],
    used: [40, 225, upright('ΜΕΤΑΧΕΙΡΙΣΜΕΝΑ')], fresh: [40, 225, upright('ΚΑΙΝΟΥΡΙΑ')], closed: [235, 197, closed], left: [262, 225, parts([['Audi', '#b3262c'], ['SEAT', '#7d8286'], ['ALFA', '#2f6b4a'], ['CITROËN', '#b3262c'], ['Ford', '#2a4c96']])], right: [229, 225, parts([['SKODA', '#2f6b4a'], ['HONDA', '#b3262c'], ['FIAT', '#2a4c96']])], entrance: [218, 225, entrance] },
  glows: [['F', 6, 1.2, 3, 2.4, 1.8, 0.9]],
  street: [['clear', 'F', 5, 8.8, 10, 'tree'], ['clear', 'R', -2.8, 10.6, 2, 'tree'], ['plane', 'F', 8.4, 2.6, 0.8]],
};

function noExit(g, w, h) {
  ground(g, w, h, '#2f3133'); for (const x of [0.12, 0.42]) box(g, '#c9c7bf', w * x, h * 0.02, w * 0.21, h * 0.14), (g.fillStyle = '#54575a'), g.beginPath(), g.arc(w * (x + 0.08), h * 0.09, h * 0.055, 0, 7), g.fill();
  const mark = (x, y, a) => { says(g, 'NO  E', x - a * 0.2, y, a * 0.6, 'plain', a * 0.2, '#d5d5d1', 900), says(g, 'IT', x + a * 0.36, y, a * 0.2, 'plain', a * 0.2, '#d5d5d1', 900), (g.strokeStyle = '#b3262c'), (g.lineWidth = a * 0.045), g.beginPath(), g.moveTo(x + a * 0.13, y - a * 0.12), g.lineTo(x + a * 0.25, y + a * 0.12), g.moveTo(x + a * 0.29, y - a * 0.16), g.lineTo(x + a * 0.07, y + a * 0.17), g.stroke(); };
  mark(w * 0.5, h * 0.27, w * 0.8); slats(g, w * 0.13, h * 0.42, w * 0.24, h * 0.56, '#3f4245', '#35383a'), slats(g, w * 0.4, h * 0.42, w * 0.42, h * 0.56, '#3f4245', '#35383a'), mark(w * 0.6, h * 0.52, w * 0.36);
  for (const [x, s] of [[0.25, 0.8], [0.62, 1.1]]) { (g.strokeStyle = '#a9abaa'), (g.lineWidth = 3), g.beginPath(), g.arc(w * x, h * 0.86, 17 * s, 0, 7), g.stroke(), g.beginPath(), g.moveTo(w * x - 26 * s, h * 0.66), g.lineTo(w * x, h * 0.71), g.lineTo(w * x + 26 * s, h * 0.66), g.moveTo(w * x - 8, h * 0.71), g.lineTo(w * x - 6, h * 0.86), g.moveTo(w * x + 8, h * 0.71), g.lineTo(w * x + 6, h * 0.86), g.stroke(); }
}
function twoMakes(g, w, h) {
  ground(g, w, h, '#24282a'), box(g, '#33363a', 0, 0, w * 0.46, h * 0.27), box(g, '#d9ac22', w * 0.5, 0, w * 0.5, h * 0.27), says(g, 'PEUGEOT', w * 0.23, h * 0.23, w * 0.4, 'plain', h * 0.05, '#dcdcd8'), says(g, 'RENAULT', w * 0.75, h * 0.24, w * 0.4, 'plain', h * 0.05, '#23262b');
  (g.strokeStyle = '#23262b'), (g.lineWidth = 5), g.beginPath(), g.moveTo(w * 0.75, h * 0.02), g.lineTo(w * 0.87, h * 0.11), g.lineTo(w * 0.75, h * 0.2), g.lineTo(w * 0.63, h * 0.11), g.closePath(), g.stroke();
  box(g, '#17191b', 0, h * 0.29, w, h * 0.09), says(g, 'Ανταλλακτικά', w * 0.5, h * 0.335, w * 0.9, 'plain', h * 0.055, '#f0f0ec'), goods(g, 0, h * 0.4, w, h * 0.55, 41), frames(g, 0, h * 0.4, w, h * 0.55, 2, '#777b7c', 4);
}
const OLIVE = 0xc79a55;
const exit = {
  name: 'frantzi-rempelou exit', at: AT, seed: 6457, levels: 4, gf: 3.8, fh: 2.95, back: 0, first: 1, paint: 0xb3a594, slab: [0.24, 0xaea89d], flats: { rail: 'wall', iron: 0x4b5453, cloth: false },
  ring: [[8.1, -29, 2], [18.5, -19.6, 0], [8.4, -10.5, 1], [-2, -19.3, 0]],
  frames: { F: { wall: 2 } },
  storeys: { 2: [[6.8, 'flats'], [13.4, 'flats'], [13.59, 'blind']] },
  plain: [['F', 0, 5.9, -0.8, 3.8, 0, 0x9c8b74], ['F', 5.9, null, -0.8, 3.8, 0, 0x2f3133]],
  panes: [['F', 2.9, 5, 0.1, 2.7, 0.05, DOOR]],
  boxes: [['F', 2.8, 5.1, 2.75, 3.5, 0, 0.05, 0x2b2622]],
  cloths: [['F', 0.2, 4.6, 6.6, 1.7, 1.3, OLIVE], ['F', 4.7, 9.6, 6.6, 1.7, 1.3, OLIVE], ['F', 9.9, 13.2, 6.6, 1.2, 1, 0xcbbf9f], ['F', 0.2, 6.6, 12.5, 1.6, 1.1, 0x2b8068], ['F', 6.9, 13.2, 12.5, 1.6, 1.1, 0x2b8068]],
  boards: [['F', 0.05, 1.95, 0, 3.45, 0.05, 'makes', 0.1], ['F', 5.4, 5.85, 0.4, 2.3, 0.05, 'auto'], ['F', 5.95, 9.5, 2.3, 3.45, 0.07, 'sign'], ['F', 5.95, 9.5, 0, 2.25, 0.05, 'spares', 0.12], ['F', 9.55, 13.1, 0, 3.45, 0.05, 'exit']],
  pictures: { makes: [114, 207, twoMakes], auto: [36, 152, (g, w, h) => { ground(g, w, h, '#d5d8da'), box(g, '#2a4c96', 0, 0, w, h * 0.2), says(g, 'AUTO', w / 2, h * 0.1, w * 0.86, 'plain', 13, '#fff'), lines(g, 5, h * 0.27, w - 8, 9, 11, '#54709f'); }],
    sign: [355, 115, (g, w, h) => { ground(g, w, h, '#c9c6b9'), strokes(g, w * 0.04, h * 0.08, w * 0.24, h * 0.14, '#2f4f8f', 3, 2), says(g, 'ΕΥΡΩΠΑΪΚΑ - ΙΑΠΩΝΙΚΑ', w * 0.7, h * 0.15, w * 0.54, 'plain', h * 0.16, '#33363a'), says(g, 'ΑΝΤΑΛΛΑΚΤΙΚΑ ΑΥΤΟΚΙΝΗΤΩΝ', w * 0.66, h * 0.35, w * 0.62, 'plain', h * 0.16, '#33363a'), strokes(g, w * 0.1, h * 0.52, w * 0.78, h * 0.16, '#2a3f86', 4, 6), says(g, 'ΦΡΑΝΤΖΗ 65Β', w * 0.18, h * 0.86, w * 0.28, 'plain', h * 0.13, '#33363a'), lines(g, w * 0.4, h * 0.84, w * 0.54, 2, 6, '#5b5e62'); }],
    spares: [213, 135, (g, w, h) => { goods(g, 0, 0, w, h, 51), says(g, 'ΚΑΘΡΕΠΤΕΣ', w * 0.24, h * 0.18, w * 0.36, 'plain', h * 0.11, '#6f8fd0'), says(g, 'ΦΑΝΑΡΙΑ', w * 0.24, h * 0.31, w * 0.34, 'plain', h * 0.12, '#52b06a'), frames(g, 0, 0, w, h, 3, '#8b8e8d', 4); }], exit: [320, 311, noExit] },
  glows: [['F', 7.7, 1.2, 2.6, 2.4, 1.8, 0.9]],
  street: [['clear', 'F', 7, 8.4, 11, 'tree'], ['plane', 'F', 5.2, 2.2, 0.65], ['plane', 'F', 13.1, 2.2, 0.75]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '16_34': { 5326: cream, 5338: radio, 5339: garage, 6456: smart, 6457: exit } };
