// Λιοσίων, the orange block with the Mercedes banner and the white care home over the taxi dealer. Mapillary 817063242989713, 1174064949837051, 560815485776425, 129692842908631, 152355510799555, 725588275199464, 580034763596182, 3027832994174297 (July 2022).
// The map has the white tower and the long low wing beside it as one ring: here the ring is the tower alone, and the wing is made of boxes in the line of its street wall.
import { BIG, DOOR, OFFICE, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [-1072, -3459];
/** Stands for small print, and for the names of persons, which are not to be shown. */
const strokes = (g, x, y, w, h, col) => { g.fillStyle = col; const n = Math.max(3, Math.round(w / h / 0.8)); for (let k = 0; k < n; k++) if (k % 7 !== 5) { const a = x + (w * k) / n, b = (w / n) * 0.62; g.fillRect(a, y - h / 2, b * 0.35, h), g.fillRect(a, y + (k % 3 - 1) * h * 0.4 - h * 0.08, b, h * 0.16); } };
const flower = (g, x, y, r, col) => { g.strokeStyle = col; g.lineWidth = Math.max(1, r * 0.09); for (let k = 0; k < 8; k++) g.beginPath(), g.ellipse(x + Math.cos(k * 0.785) * r * 0.5, y + Math.sin(k * 0.785) * r * 0.5, r * 0.5, r * 0.24, k * 0.785, 0, 7), g.stroke(); };
const star = (g, x, y, r, col) => { (g.strokeStyle = col), (g.lineWidth = r * 0.1), g.beginPath(), g.arc(x, y, r, 0, 7), g.stroke(), g.beginPath(); for (const a of [-1.571, 0.524, 2.618]) g.moveTo(x, y), g.lineTo(x + r * Math.cos(a), y + r * Math.sin(a)); g.stroke(); };

function taxi(g, w, h) { ground(g, w, h, '#2b2b30'), strokes(g, w * 0.1, h * 0.2, w * 0.8, h * 0.2, '#e8e8e6'), strokes(g, w * 0.3, h * 0.44, w * 0.42, h * 0.11, '#e8e8e6'), says(g, 'TAXI', w * 0.5, h * 0.75, w * 0.62, 'plain', h * 0.42, '#f0b51f', 800); }
function deals(g, w, h) {
  ground(g, w, h, '#2b2b30'), strokes(g, w * 0.2, h * 0.13, w * 0.6, h * 0.11, '#dededc');
  says(g, 'ΑΥΤΟΚΙΝΗΤΑ', w / 2, h * 0.36, w * 0.9, 'plain', h * 0.18, '#f0f0ee'), says(g, 'ΑΓΟΡΕΣ - ΠΩΛΗΣΕΙΣ - ΑΝΤΑΛΛΑΓΕΣ', w / 2, h * 0.57, w * 0.92, 'plain', h * 0.12, '#f0f0ee');
  says(g, 'Ι.Χ. -', w * 0.34, h * 0.78, w * 0.3, 'plain', h * 0.18, '#f0f0ee'), says(g, 'TAXI', w * 0.66, h * 0.78, w * 0.3, 'plain', h * 0.18, '#f0a51f');
}
function crown(g, w, h) {
  ground(g, w, h, '#77797b'), flower(g, w * 0.045, h * 0.4, h * 0.26, '#f0eee8'), says(g, 'CENTAUREA', w * 0.045, h * 0.82, w * 0.08, 'plain', h * 0.15, '#f0eee8');
  (g.fillStyle = '#f4f5f6'), g.fillRect(w * 0.1, h * 0.06, w * 0.1, h * 0.88), says(g, 'Ίριδα', w * 0.15, h * 0.66, w * 0.09, 'comic', h * 0.36, '#2d5d95'), flower(g, w * 0.15, h * 0.28, h * 0.16, '#3d78b8');
  says(g, 'μονάδα φροντίδας ηλικιωμένων', w * 0.6, h * 0.5, w * 0.76, 'plain', h * 0.5, '#fbfbfa', 600);
}
function banner(g, w, h) { // its lower half is a photograph of two people: only the colours are left of it
  ground(g, w, h, '#77797b'), flower(g, w / 2, h * 0.07, w * 0.2, '#f0eee8'), says(g, 'CENTAUREA', w / 2, h * 0.14, w * 0.8, 'plain', w * 0.15, '#f0eee8');
  (g.fillStyle = '#eef1f3'), g.fillRect(0, h * 0.17, w, h * 0.12), says(g, 'Ίριδα', w * 0.45, h * 0.23, w * 0.8, 'comic', w * 0.3, '#2d5d95');
  (g.fillStyle = '#3673b4'), g.fillRect(0, h * 0.29, w, h * 0.18); ['σύγχρονα', 'κέντρα', 'φροντίδας'].forEach((t, k) => says(g, t, w / 2, h * (0.325 + 0.053 * k), w * 0.86, 'plain', w * 0.17, '#f6f8fa'));
  (g.fillStyle = '#e4e6e8'), g.fillRect(0, h * 0.47, w, h * 0.1), strokes(g, w * 0.12, h * 0.5, w * 0.76, h * 0.011, '#6a7076'), strokes(g, w * 0.12, h * 0.54, w * 0.76, h * 0.011, '#6a7076');
  const f = g.createLinearGradient(0, h * 0.57, w, h); f.addColorStop(0, '#a9b98a'), f.addColorStop(0.45, '#d9c3ac'), f.addColorStop(0.6, '#4b5c82'), f.addColorStop(1, '#8a93a8'), (g.fillStyle = f), g.fillRect(0, h * 0.57, w, h * 0.43);
}
function faded(g, w, h) { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#c9a87c'), f.addColorStop(0.5, '#e0c49c'), f.addColorStop(1, '#cfae86'), (g.fillStyle = f), g.fillRect(0, 0, w, h), flower(g, w / 2, h * 0.14, w * 0.34, '#ecdcc0'), strokes(g, w * 0.15, h * 0.3, w * 0.7, h * 0.02, '#efe2cb'); (g.fillStyle = 'rgba(160,112,78,.3)'); for (const [x, y, r] of [[0.35, 0.58, 0.3], [0.68, 0.66, 0.28], [0.45, 0.82, 0.36]]) g.beginPath(), g.ellipse(w * x, h * y, w * r, w * r * 1.3, 0.3, 0, 7), g.fill(); }
/** The photographs on the panes: tables and warm colours, since no people are to be shown. */
function scene(g, x, y, w, h, s) { const f = g.createLinearGradient(x, y, x, y + h); f.addColorStop(0, '#e9e2d6'), f.addColorStop(0.5, '#d2b79a'), f.addColorStop(1, '#b98a62'), (g.fillStyle = f), g.fillRect(x, y, w, h); for (let k = 0; k < 16; k++) (g.fillStyle = ['#c9583f', '#6aa9a5', '#f0e6d2', '#d99a4a', '#8d6a52'][(k + s) % 5]), g.beginPath(), g.ellipse(x + w * (0.1 + ((k * 0.37 + s * 0.13) % 0.8)), y + h * (0.42 + ((k * 0.23) % 0.48)), w * 0.06, h * 0.05, k, 0, 7), g.fill(); }
function care(g, w, h) { ground(g, w, h, '#33423d'); for (const k of [0, 1]) scene(g, w * (0.01 + 0.5 * k), h * 0.02, w * 0.48, h * 0.23, k + 2), scene(g, w * (0.01 + 0.5 * k), h * 0.27, w * 0.48, h * 0.71, k); }
function film(g, w, h) {
  ground(g, w, h, '#2f3b38'); const cols = [[0, 0.11, 0], [0.11, 0.37, 1], [0.37, 0.63, 2], [0.63, 0.75, 0], [0.75, 0.88, 0], [0.88, 1, 0]];
  for (const [a, b, kind] of cols) {
    const x = w * a + 4, p = w * (b - a) - 8;
    (g.fillStyle = '#0fa583'), g.fillRect(x, h * 0.7, p, h * 0.27);
    if (kind === 0) g.fillRect(x, h * 0.03, p, h * 0.14), (g.fillStyle = '#8b9492'), g.fillRect(x, h * 0.2, p, h * 0.47);
    if (kind === 1) (g.fillStyle = '#b3aaa2'), g.fillRect(x, h * 0.03, p, h * 0.64), flower(g, x + p / 2, h * 0.28, h * 0.17, '#f4f0ea'), says(g, 'CENTAUREA', x + p / 2, h * 0.55, p * 0.7, 'plain', h * 0.08, '#f4f0ea');
    if (kind === 2) scene(g, x, h * 0.03, p, h * 0.64, 1);
  }
}
const brand = (back, small) => (g, w, h) => { ground(g, w, h, back), flower(g, w / 2, h * 0.28, h * 0.2, '#d8c690'), says(g, 'CENTAUREA', w / 2, h * 0.64, w * 0.8, 'slab', h * 0.24, '#e6dcb8', 500); if (small) strokes(g, w * 0.14, h * 0.88, w * 0.72, h * 0.07, '#c9bd94'); };

function ribbon(g, w, h) {
  ground(g, w, h, '#25292d'); const n = 14, b = w / n;
  for (let k = 0; k < n; k++) {
    const x = k * b + 2, p = b - 4, f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#56708a'), f.addColorStop(1, '#8fa9b8'), (g.fillStyle = f), g.fillRect(x, 4, p, h - 8);
    if (k % 5 !== 3) for (let c = 0; c < 6; c++) (g.fillStyle = c % 2 ? '#b9cbd0' : '#9db4bd'), g.fillRect(x + (p * c) / 6, 10, p / 6, h - 14);
    if (k % 2) (g.fillStyle = '#25292d'), g.fillRect(x - 5, 0, 6, h);
  }
}
function doors(g, w, h) { ground(g, w, h, '#17302b'); for (const k of [0, 1, 2]) (g.fillStyle = k === 1 ? '#1d3a35' : '#138a70'), g.fillRect(w * (0.04 + 0.32 * k), h * 0.05, w * 0.28, h * 0.92), (g.fillStyle = 'rgba(220,240,235,.16)'), g.fillRect(w * (0.1 + 0.32 * k), h * 0.05, w * 0.07, h * 0.92); }

function benz(g, w, h) {
  ground(g, w, h, '#d4d5d6'), strokes(g, w * 0.05, h * 0.09, w * 0.24, h * 0.05, '#55585c'), says(g, 'Mercedes-Benz', w * 0.3, h * 0.24, w * 0.52, 'slab', h * 0.15, '#3a3d42', 500), strokes(g, w * 0.4, h * 0.42, w * 0.52, h * 0.07, '#4a4d52');
  for (const x of [0.27, 0.74]) {
    (g.fillStyle = '#6f7479'), g.beginPath(), g.moveTo(w * (x - 0.2), h * 0.82), g.lineTo(w * (x - 0.19), h * 0.7), g.lineTo(w * (x - 0.09), h * 0.66), g.lineTo(w * (x - 0.03), h * 0.55), g.lineTo(w * (x + 0.1), h * 0.55), g.lineTo(w * (x + 0.19), h * 0.68), g.lineTo(w * (x + 0.2), h * 0.82), g.fill();
    (g.fillStyle = '#26292d'), g.beginPath(), g.moveTo(w * (x - 0.06), h * 0.66), g.lineTo(w * (x - 0.02), h * 0.575), g.lineTo(w * (x + 0.09), h * 0.575), g.lineTo(w * (x + 0.14), h * 0.66), g.fill();
    for (const d of [-0.12, 0.12]) (g.fillStyle = '#26292d'), g.beginPath(), g.arc(w * (x + d), h * 0.82, h * 0.075, 0, 7), g.fill(), (g.fillStyle = '#b9bcc0'), g.beginPath(), g.arc(w * (x + d), h * 0.82, h * 0.045, 0, 7), g.fill();
  }
}
function dark(g, w, h) { ground(g, w, h, '#4a4c52'), star(g, w * 0.76, h * 0.5, h * 0.33, '#d5d7da'), strokes(g, w * 0.06, h * 0.3, w * 0.42, h * 0.1, '#a9abb0'), strokes(g, w * 0.06, h * 0.56, w * 0.36, h * 0.07, '#a9abb0'); }
function parts(g, w, h) { ground(g, w, h, '#2f3034'), (g.fillStyle = '#b9bcbe'), g.fillRect(0, 0, w * 0.24, h), star(g, w * 0.12, h * 0.45, h * 0.28, '#4a4d52'), strokes(g, w * 0.3, h * 0.24, w * 0.6, h * 0.2, '#e6e6e4'), says(g, 'ΑΝΤΑΛΛΑΚΤΙΚΑ', w * 0.62, h * 0.57, w * 0.7, 'plain', h * 0.3, '#f0f0ee', 800), strokes(g, w * 0.3, h * 0.87, w * 0.64, h * 0.09, '#b9bcbe'); }
function poster(g, w, h) { ground(g, w, h, '#17181b'); for (const [x, r] of [[0.2, 0.42], [0.55, 0.36], [0.84, 0.42]]) { (g.strokeStyle = '#80848a'), (g.lineWidth = h * 0.09), g.beginPath(), g.arc(w * x, h * 0.55, h * r, 0, 7), g.stroke(), (g.lineWidth = h * 0.05), g.beginPath(); for (let k = 0; k < 6; k++) g.moveTo(w * x, h * 0.55), g.lineTo(w * x + h * r * Math.cos(k * 1.047), h * 0.55 + h * r * Math.sin(k * 1.047)); g.stroke(); } (g.fillStyle = '#8e2323'), g.fillRect(w * 0.93, h * 0.2, w * 0.05, h * 0.5), (g.fillStyle = '#0c0d0f'); for (const x of [0, 0.36, 0.7, 0.985]) g.fillRect(w * x, 0, 5, h); }
const roller = (col, line, tag) => (g, w, h) => { ground(g, w, h, col), (g.fillStyle = line); for (let y = 4; y < h; y += 8) g.fillRect(0, y, w, 2); if (tag) { g.lineWidth = 3; for (const [x, c] of [[0.12, '#2a2a2e'], [0.45, '#7fa0b4'], [0.68, '#a8433c']]) { (g.strokeStyle = c), g.beginPath(), g.moveTo(w * x, h * 0.55); for (let k = 1; k < 7; k++) g.lineTo(w * (x + 0.03 * k), h * (0.55 + (k % 2 ? 0.16 : -0.1))); g.stroke(); } } };

const WHITE = 0xe3e3e1, PILLAR = 0xc3c8ca, MINT = 0x86b8a0, PALE = 0x9fc0b0, GRANITE = 0x35383a;
const floor = [0, 1, 2, 3].map((k) => 7.6 + 3.2 * k);
const white = {
  name: 'liosion-h5 white', at: AT, seed: 7028, levels: 5, gf: 7.6, fh: 3.2, back: 0, first: 9, paint: WHITE, slab: [0.2, 0xd2d3d2],
  ring: [[18.8, -19.3, 2], [17.7, -3.2, 1], [2.5, -4.3, 1], [0.5, -6.5, 1], [3.5, -20.4, 0]],
  frames: { E: { wall: 0 }, V: { wall: 1 }, C: { wall: 2 }, L: { wall: 3 }, G: { wall: 3, from: [0, -5.6], to: [15.5, -5.6] }, end: { wall: 3, from: [0, 0], to: [0, -5.6] } },
  storeys: { 0: [[16.14, 'blind']], 1: [[15.24, 'blind']], 2: [[2.97, 'blind']], 3: [[14.22, 'blind']] },
  plain: [['V', 3.2, null, -0.8, 7.6, 0, PALE], ['G', 0, null, -0.8, 7.6, 0, 0x4a4f52], ['end', 0, null, -0.8, 7.6, 0, 0x7f8584]],
  panes: [
    ['G', 2.4, 8.3, 0.1, 5.8, 0.05, BIG, SMALL, 2], ['G', 8.6, 15.3, 0.1, 5.8, 0.05, BIG, OFFICE, 2], ['V', 3.5, 8.9, 0.1, 5.7, 0.05, BIG, SMALL, 2],
    ['V', 9.2, 15.2, 4.4, 5.8, 0.05, BIG, OFFICE, 4], ['V', 19.4, 34, 4.3, 5.8, 0.06, BIG, OFFICE, 8],
  ],
  boxes: [
    ['V', 15.26, 41, -0.8, 7.5, -16.2, 0, PALE], ['V', 41, 44.6, -0.8, 7.5, -10.3, 0, PALE],
    // the far end of the wing is no more than long bands: single things may not stand so far from the ring
    ['V', 19.4, 44.3, 4.3, 5.8, 0, 0.03, 0x2b3437], ['V', 19.4, 44.3, 1.15, 3.2, 0, 0.03, 0x7f8a87], ['V', 19.4, 44.3, 0.25, 1.15, 0, 0.03, 0x0fa583],
    ['V', 3.4, 44.6, 5.95, 7.35, 0, 1.5, MINT],
    ...floor.flatMap((y) => [['V', 0, 15.2, y + 1.06, y + 1.14, 0, 0.1, 0xb9bcbc], ['L', 0, 14.2, y + 1.06, y + 1.14, 0, 0.1, 0xb9bcbc]]),
    ['V', 0, 15.24, 20.3, 22, -0.25, 0.02, WHITE], ['C', 0, 2.97, 20.3, 21.99, -0.25, 0.02, WHITE], ['L', 0, 14.22, 20.3, 22, -0.25, 0.02, WHITE], ['E', 0, 16.1, 20.3, 21.98, -0.25, 0.02, WHITE],
    ['V', 15.7, 16.35, -0.8, 4.35, 0, 0.12, GRANITE], ['V', 18.45, 19.2, -0.8, 4.35, 0, 0.12, GRANITE], ['V', 16.35, 18.45, 3.12, 4.35, 0, 0.12, GRANITE],
    ['V', 15.5, 19.3, 4.4, 5.1, 0, 2.3, 0x4fb490], ['V', 10, 10.9, 3.5, 4.15, 0.02, 0.4, 0xd9d9d4], ['V', 12, 12.9, 3.5, 4.15, 0.02, 0.4, 0xd9d9d4],
    ['V', 15.3, 44.6, 8.6, 8.8, 0.9, 1.1, 0x6d4a35], ...[16, 20, 24, 28, 32].map((u) => ['V', u, u + 0.2, 7.35, 8.6, 0.9, 1.1, 0x6d4a35]), ...Array.from({ length: 12 }, (_, k) => ['V', 15.6 + 1.55 * k, 15.72 + 1.55 * k, 8.8, 8.95, -2.6, 1.6, 0x6d4a35]),
    ['L', -3, 20, -0.4, 0.8, 12.6, 12.85, 0x8e8f8e], ['L', 19.75, 20, -0.4, 0.8, 7, 12.6, 0x8e8f8e],
  ],
  rounds: [...[2.3, 8.2, 13.9].map((u) => ['L', u, -0.45, 0.3, -0.8, 7.6, PILLAR]), ['V', 1.5, -0.45, 0.3, -0.8, 7.6, PILLAR]],
  floors: [['L', [[0, 0], [14.22, 0], [15.9, -2.4], [15.5, -5.6], [0, -5.6]], 7.58, false, 0xb9bcbb]],
  rails: [['L', 0.2, 14, 22, 0.8, -0.5, 'bars', 0xb9bcbc], ['V', 0.2, 15, 22, 0.8, -0.5, 'bars', 0xb9bcbc]],
  boards: [
    ['L', 8.55, 13.55, 5.3, 7.5, -0.1, 'liosion-h5 taxi', 0.15], ['C', 0.1, 2.87, 5.4, 7.5, 0.03, 'liosion-h5 deals', 0.15], ['L', 0.3, 13.9, 20.4, 21.9, 0.08, 'liosion-h5 crown'], ['L', 7.3, 9.6, 9, 18.9, 0.2, 'liosion-h5 banner'], ['C', 0.3, 2.67, 8.4, 19.6, 0.08, 'liosion-h5 faded'],
    ['V', 9.2, 15.4, 0.3, 3.3, 0.06, 'liosion-h5 care'], ...floor.flatMap((y) => [['V', 0.3, 15, y + 1.2, y + 2.95, 0.05, 'liosion-h5 ribbon'], ['L', 0.4, 13.9, y + 1.2, y + 2.95, 0.05, 'liosion-h5 ribbon']]), ['V', 16.4, 18.4, 0, 3.1, 0.06, 'liosion-h5 doors', 0.1],
    ...[0, 1].map((k) => ['V', 19.5 + 6.9 * k, 26.3 + 6.9 * k, 0.25, 3.2, 0.06, 'liosion-h5 film']),
    ['V', 16.4, 18.4, 3.15, 4.33, 0.15, 'liosion-h5 entry', 0.1], ['V', 16.4, 18.4, 4.42, 5.08, 2.33, 'liosion-h5 canopy', 0.1],
  ],
  pictures: {
    'liosion-h5 ribbon': [700, 84, ribbon], 'liosion-h5 doors': [180, 280, doors],
    'liosion-h5 taxi': [500, 220, taxi], 'liosion-h5 deals': [300, 228, deals], 'liosion-h5 crown': [700, 78, crown], 'liosion-h5 banner': [140, 600, banner], 'liosion-h5 faded': [96, 448, faded],
    'liosion-h5 care': [440, 214, care], 'liosion-h5 film': [500, 236, film], 'liosion-h5 entry': [200, 118, brand('#35383a', true)], 'liosion-h5 canopy': [200, 66, brand('#4fb490', false)],
  },
  glows: [['G', 11, 1.4, 4, 3, 3, 1.2], ['V', 17.4, 1.2, 2.6, 2, 2.4, 1.2]],
  street: [['clear', 'L', 8, 14, 11, 'tree'], ['clear', 'L', 12, 12.7, 3, 'stuff'], ['clear', 'L', 6, 12.7, 3, 'stuff'], ['orange', 'L', 18.4, 4.6], ['orange', 'L', 18.6, 2.4], ['mulberry', 'L', 1.2, 11.6]],
};

const ORANGE = 0xe0942f, SLATE = 0x62666f, BEIGE = 0xd9b48c, LIGHT = 0xc9ccce;
const up = [0, 1, 2, 3].map((k) => 5.5 + 3 * k);
const orange = {
  name: 'liosion-h5 orange', at: AT, seed: 8608, levels: 6, gf: 5.5, fh: 3, back: 0, first: 1, paint: ORANGE, slab: [0.24, SLATE], flats: { rail: 'wall', iron: SLATE, cloth: false },
  ring: [[-2.5, 20, 1], [-0.7, 5.7, 1], [13.6, 6.7, 2], [12.9, 16.6, 2], [11.7, 16.6, 2], [11.6, 20.9, 0]],
  frames: { F: { wall: 0 }, S: { wall: 1 }, W: { wall: 2 }, A: { wall: 0, from: [0, -2.8], to: [14.36, -2.8] }, end: { wall: 0, from: [14.36, -2.8], to: [14.36, 0] } },
  storeys: { 0: [[0.2, 'blind'], [6.9, 'flats', { deep: 1.5 }], [7.6, 'blind'], [14.2, 'flats', { deep: 1.5 }], [14.41, 'blind']], 1: [[5, 'blind', { tint: BEIGE }], [11.8, 'flats', { deep: 1.2 }], [14.33, 'blind']], 2: [[9.93, 'blind', { tint: BEIGE }]] },
  plain: [['W', 0, null, -0.8, 5.5, 0, BEIGE], ['S', 0, 5, -0.8, 5.5, 0, BEIGE], ['S', 5, 11.53, -0.8, 5.5, 0, ORANGE], ['A', 0, null, -0.8, 5.5, 0, ORANGE], ['end', 0, null, -0.8, 5.5, 0, SLATE]],
  panes: [['S', 6.2, 7.4, 0, 2.5, 0.05, DOOR], ['S', 9.4, 10.5, 3.4, 4.5, 0.04, WINDOW, 0, 1, 1], ...[0, 1, 2, 3, 4].map((k) => ['S', 2.8, 3.4, 6.9 + 3 * k, 7.5 + 3 * k, 0.04, WINDOW, 0, 1, k + 1])],
  boxes: [
    ...[1.7, 7.4, 13.4].map((u) => ['F', u, u + 0.95, -0.8, 5.5, -1, -0.05, SLATE]), ['F', 0, 14.36, 5, 5.48, -1, -0.02, SLATE],
    ...[1.7, 7.4, 13.4].flatMap((u) => [1, 1.9, 2.8, 3.7].map((y) => ['F', u - 0.01, u + 0.96, y, y + 0.04, -0.6, -0.03, 0x44474e])),
    ...up.flatMap((y) => [['S', 12.6, 15.8, y - 0.24, y, 0, 1.4, SLATE], ['S', 12.6, 15.8, y, y + 0.9, 1.3, 1.4, SLATE], ['S', 12.6, 12.7, y, y + 0.9, 0, 1.3, SLATE]]),
    ['F', -1.2, 14.36, 20.5, 20.85, -1, 1.3, SLATE], ['S', 0, 14.33, 20.51, 20.84, -1, 1.2, SLATE],
    ['S', 5.9, 8.4, 2.9, 3.1, 0, 0.8, SLATE], ['S', 0.4, 4.6, 2.7, 3.2, 0, 0.3, 0x3f5f80],
  ],
  floors: [['F', [[0, 0], [14.36, 0], [14.36, -2.85], [0, -2.85]], 5.47, false, 0xc98a35]],
  rails: [...up.slice(0, 3).flatMap((y) => [['F', 0.4, 6.7, y + 0.95, 0.3, 1.45, 'bars', LIGHT], ['F', 7.8, 14, y + 0.95, 0.3, 1.45, 'bars', LIGHT]]), ['F', 0, 14.3, 20.85, 0.8, 1.1, 'bars', LIGHT], ['S', 0.2, 14.3, 20.85, 0.8, 1, 'bars', LIGHT], ['S', 11.5, 14, -0.1, 0.9, 1.7, 'bars', 0xdcdcd8], ['S', 14.6, 17.2, -0.1, 0.9, 1.7, 'bars', 0xdcdcd8]],
  boards: [
    ['F', 0.9, 6.7, 9.2, 11.4, 1.62, 'liosion-h5 benz'], ['S', 12.6, 15.8, 9.2, 11.4, 1.5, 'liosion-h5 dark'],
    ['A', 3, 6.4, 0, 2.5, 0.06, 'liosion-h5 roller'], ['A', 9.1, 13.2, 0, 2.6, 0.06, 'liosion-h5 roller'], ['A', 2.9, 6.6, 2.75, 3.75, 0.08, 'liosion-h5 parts', 0.1], ['A', 3, 6.4, 3.9, 4.9, 0.06, 'liosion-h5 poster'], ['A', 9.1, 13.2, 3.9, 4.9, 0.06, 'liosion-h5 poster'],
    ['S', 0.6, 4.4, 0, 2.7, 0.06, 'liosion-h5 garage'], ['S', 9.3, 10.6, 0.7, 2.5, 0.05, 'liosion-h5 roller'],
  ],
  pictures: { 'liosion-h5 benz': [580, 220, benz], 'liosion-h5 dark': [320, 220, dark], 'liosion-h5 roller': [200, 140, roller('#33363f', '#24262d')], 'liosion-h5 parts': [440, 119, parts], 'liosion-h5 poster': [340, 100, poster], 'liosion-h5 garage': [300, 213, roller('#c9b190', '#b39c7c', true)] },
  street: [['bollard', 'S', 18, 1.7], ['bollard', 'S', 19.2, 1.7]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '13_13': { 7028: white, 8608: orange } };
