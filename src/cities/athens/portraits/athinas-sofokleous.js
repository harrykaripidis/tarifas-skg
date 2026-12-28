// Αθηνάς with Σοφοκλέους, measured on panoramas of December 2025 (Mapillary 871926485319584, 736473956166322, 1588323155687900, 3514085885409297, 800340086361978, 756393623459800,
// 1327795532709126) that were stood upright first. See src/world/portrait.js for what the numbers are.
import { BIG, CAFE, MARKET, OFFICE, SMALL, ground, plate, says } from './draw.js';

const AT = [-663, -617];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const box = (g, col, x, y, w, h) => ((g.fillStyle = col), g.fillRect(x, y, w, h));
const oval = (g, col, x, y, a, b) => ((g.fillStyle = col), g.beginPath(), g.ellipse(x, y, a, b, 0, 0, 7), g.fill());
const dome = (g, col, x, y, r) => ((g.fillStyle = col), g.beginPath(), g.arc(x, y, r, Math.PI, 0), g.fill());
const line = (g, col, wide, ...pts) => { (g.strokeStyle = col), (g.lineWidth = wide), g.beginPath(), pts.forEach(([x, y], k) => g[k ? 'lineTo' : 'moveTo'](x, y)), g.stroke(); };
const glass = (g, x, y, w, h, a = '#7d8c93', b = '#2f383c') => { const f = g.createLinearGradient(x, y, x + w * 0.6, y + h); f.addColorStop(0, a), f.addColorStop(1, b), (g.fillStyle = f), g.fillRect(x, y, w, h); };
function sprayed(g, x, y, w, h, s, n, cols) {
  const r = dice(s); g.lineCap = g.lineJoin = 'round';
  for (let k = 0; k < n; k++) { let a = x + w * (0.05 + 0.75 * r()), b = y + h * (0.2 + 0.6 * r()); g.strokeStyle = cols[k % cols.length], g.lineWidth = 1.5 + 2 * r(), g.beginPath(), g.moveTo(a, b); for (let q = 0; q < 6; q++) g.quadraticCurveTo(a + 16 * (r() - 0.3), b - 22 * r(), (a += 9 * r() + 1), (b += 20 * (r() - 0.5))); g.stroke(); }
}
const many = (n, f) => Array.from({ length: n }, (_, k) => f(k));

// --- north-east: Notos Home, concrete ribs with red slats between them, over an arcade ---
const RIB = 0xc6cac8, PANEL = 0xe6eae3, CLAD = 0x85898d;
/** One bay from the grey plates up to the roof, 2.5 m by 20.8. */
function slats(g, w, h) {
  const m = h / 20.8; ground(g, w, h, '#8496a3');
  for (let y = 0; y < 7 * m; y += 0.62 * m) box(g, '#c3ccd0', 0, y, w, 2.5), box(g, '#5f707d', 0, y + 2.5, w, 2);
  g.fillStyle = '#7e2c1c', g.beginPath(), g.moveTo(0, 5.9 * m), g.lineTo(w * 0.62, 5.9 * m), g.lineTo(w * 0.62, 6.5 * m), g.lineTo(w * 0.82, 6.5 * m), g.lineTo(w * 0.82, 7.3 * m), g.lineTo(w, 7.3 * m), g.lineTo(w, h), g.lineTo(0, h), g.fill();
  for (let y = 7.3 * m; y < h; y += 5) box(g, '#561a10', 0, y, w, 1.7), box(g, '#96402c', 0, y + 2.6, w, 1.1);
  for (let y = 5.9 * m; y < 7.3 * m; y += 5) box(g, '#561a10', 0, y, w * 0.6, 1.7);
}
const clover = (g, x, y, r) => [['#3f9a4a', -1, -1], ['#7dbb57', 1, -1], ['#2f8f8b', -1, 1], ['#5fae9b', 1, 1]].forEach(([c, a, b]) => (oval(g, c, x + a * r, y + b * r, r * 0.92, r * 0.92), oval(g, '#eef2ea', x + a * r, y + b * r, r * 0.36, r * 0.36)));
function upright(g, w, h) {
  ground(g, w, h, '#b9beb5'), clover(g, w * 0.5, h - w * 0.55, w * 0.25);
  g.save(), g.translate(w * 0.5, h * 0.42), g.rotate(-Math.PI / 2), says(g, 'notos home', 0, 0, h * 0.78, 'thin', w * 0.95, '#1d2022'), g.restore();
}
const board = (g, w, h) => { ground(g, w, h, '#3f4f49'), clover(g, h * 0.62, h * 0.5, h * 0.13), says(g, 'notos home', w * 0.58, h * 0.52, w * 0.62, 'thin', h * 0.5, '#eef1ee'); };
const WB = 23.655 / 7, SB = 52.5 / 15;
const ribs = (f, n, b) => many(n + 1, (k) => k * b).flatMap((u) => { const a = Math.max(0, u - 0.45), z = Math.min(n * b, u + 0.45); return [[f, a, z, 5.6, 32.35, 0, 0.55, RIB], [f, a, z, 4.7, 5.6, -0.35, 0.55, RIB], [f, Math.max(0, u - 0.7), z, 3, 4.7, -0.35, 0.5, RIB], [f, a, z, -0.8, 3, -0.35, 0.4, 0xb4b5b0]]; });
const plates = (f, n, b) => many(n, (k) => [f, k * b + 0.45, k * b + b - 0.45]).flatMap(([f, a, z]) => [[f, a, z, 5.85, 5.97, 0, 0.12, 0x6d7174], [f, a, z, 7.5, 7.55, 0, 0.04, 0x5f6366], [f, a, z, 9.2, 9.32, 0, 0.35, 0xa9adaf], [f, a, z, 11.1, 11.25, 0, 0.1, 0x6d7174]]);
const notos = {
  name: 'athinas-sofokleous-notos', at: AT, seed: 450, style: 2, levels: 8, gf: 5.9, fh: 3.7, back: 0, first: 99, paint: CLAD,
  // the corner is cut out: a pale wall with the name on it, and another across
  ring: [[72.9, -21, 2], [67.5, 7, 1], [15.64, -1.17, 1], [16.57, -5.78, 1], [11.33, -6.61, 1], [16, -29.8, 2]],
  frames: { S: { wall: 1 }, across: { wall: 2 }, hall: { wall: 2, from: [0.4, -2.6], to: [4.7, -2.6] }, name: { wall: 3 }, W: { wall: 4 }, Wb: { wall: 4, from: [0, -5.6], to: [23, -5.6] }, Sb: { wall: 1, from: [0.45, -5.2], to: [52.5, -5.2] }, endN: { wall: 4, from: [0.02, 0], to: [0.02, -5.6] }, endE: { wall: 1, from: [52.48, -5.2], to: [52.48, 0] } },
  storeys: { 1: many(5, (k) => [k === 4 ? 52.49 : 10.5 * (k + 1), 'blind']), 2: [[4.703, 'blind', { tint: PANEL }]], 3: [[5.305, 'blind', { tint: PANEL }]], 4: [[12, 'blind'], [23.656, 'blind']] },
  plain: [['hall', 0, null, -0.6, 5.85, 0, 0x2b2928], ['Wb', 0, null, -0.6, 5.9, 0, 0x4a4c4c], ['Sb', 0, null, -0.6, 5.9, 0, 0x4a4c4c], ['endN', 0, null, -0.6, 5.9, 0, 0x77787a], ['endE', 0, null, -0.6, 5.9, 0, 0x77787a]],
  panes: [['hall', 0.2, 4.1, 0, 3.4, 0.05, BIG, SMALL, 2], ['Wb', 0.4, 9.8, 0, 3, 0.05, BIG, MARKET, 3], ['Wb', 10.6, 16.6, 0, 3, 0.05, BIG, SMALL, 2], ['Wb', 17.2, 22.8, 0, 3, 0.05, BIG, MARKET, 2], ['Sb', 0.3, 12, 0, 3, 0.05, BIG, OFFICE, 4], ['Sb', 13, 26, 0, 3, 0.05, BIG, SMALL, 4], ['Sb', 27, 39, 0, 3, 0.05, BIG, OFFICE, 4], ['Sb', 40, 51.5, 0, 3, 0.05, BIG, MARKET, 4]],
  boxes: [
    ...ribs('W', 7, WB), ...ribs('S', 15, SB), ...plates('W', 7, WB), ...plates('S', 15, SB),
    ['W', 0, 23.655, 32.1, 32.4, -0.4, 0.35, 0xaeb3b2], ['S', 0, 52.5, 32.1, 32.4, -0.4, 0.35, 0xaeb3b2],
    ...[9.6, 13.4, 17.2, 21, 24.8, 28.6].flatMap((y) => [['name', 0.02, 5.2, y, y + 0.04, 0, 0.02, 0xa6aba7], ['across', 0.05, 4.68, y, y + 0.04, 0, 0.02, 0xa6aba7]]),
    ['name', 0, 5.3, 5.75, 5.95, 0, 0.06, 0x6d7174], ['across', 0, 4.7, 5.75, 5.95, 0, 0.06, 0x6d7174],
  ],
  floors: [['W', [[0, 0], [23.655, 0], [23, -5.6], [0, -5.6]], 5.9, false, 0x8a8c8c], ['S', [[0, 0], [52.49, 0], [52.49, -5.2], [0.45, -5.2]], 5.91, false, 0x8a8c8c]],
  cloths: [['S', 0.6, 3.1, 4.5, 1.2, 0.7, 0x8d4a45], ['across', 0.1, 3.9, 4.6, 0.8, 0.5, 0x8d4a45]],
  boards: [
    ...many(7, (k) => ['W', k * WB + 0.44, k * WB + WB - 0.44, 11.25, 32.05, 0.06, 'slats']), ...many(15, (k) => ['S', k * SB + 0.44, k * SB + SB - 0.44, 11.25, 32.05, 0.06, 'slats']),
    ['name', 1.2, 3.1, 9.7, 23.5, 0.05, 'upright'],
    ...[0, 1, 5, 6].map((k) => ['W', k * WB + 0.5, k * WB + WB - 0.5, 5.02, 5.78, 0.05, 'board', 0.7]), ...[0, 1, 5, 9, 13].map((k) => ['S', k * SB + 0.5, k * SB + SB - 0.5, 5.02, 5.78, 0.05, 'board', 0.7]), ['across', 0.5, 3.8, 5, 5.72, 0.08, 'board', 0.7], ['name', 0.9, 4.2, 5, 5.72, 0.08, 'board', 0.7],
    ['Wb', 17.3, 20.4, 3.1, 4.6, 0.08, 'pets', 0.5], ['Wb', 11, 14, 3.1, 4.3, 0.08, 'grey', 0.1], ['Sb', 14, 17, 3.1, 4.3, 0.08, 'grey', 0.1],
  ],
  pictures: { slats: [78, 624, slats], upright: [78, 566, upright], board: [264, 82, board], pets: [230, 110, (g, w, h) => (ground(g, w, h, '#e8e4d6'), says(g, 'Pets &', w * 0.5, h * 0.32, w * 0.7, 'round', h * 0.38, '#d8772c'), says(g, 'Friends', w * 0.5, h * 0.68, w * 0.8, 'round', h * 0.42, '#3a8a4c'))], grey: plate(60, 24, '#6b7174', []) },
  glows: [['W', 20, -1.5, 5, 2.6, 2.6, 2.3], ['S', 4, -1.5, 5, 2.6, 2.6, 2.3], ['W', 6, -1.5, 4, 2, 2, 1.8]],
};

// --- south-east: offices over an arcade full of tools ---
const CREAM = 0xd3cbb0, POST = 0xb9b4a6;
const offices = (n, s) => (g, w, h) => {
  const r = dice(s), b = w / n; ground(g, w, h, '#d3cbb0');
  for (let k = 0; k < n; k++) {
    const x = k * b + b * 0.1, ww = b * 0.8, y = h * 0.1, hh = h * 0.55, pale = r() < 0.35;
    box(g, '#8f9290', x, h * 0.66, ww, h * 0.24), box(g, '#4b4f50', x, y - 2, ww, hh + 4);
    for (let q = 0; q < 4; q++) glass(g, x + 2 + (q * (ww - 2)) / 4, y, (ww - 2) / 4 - 2, hh, pale ? '#cfd2ce' : '#7b8b95', pale ? '#8f9697' : '#39444c');
    if (r() < 0.4) box(g, '#aeb2ae', x + 2, y, ww - 4, hh * (0.2 + 0.5 * r()));
  }
};
const decker = (g, w, h) => { ground(g, w, h, '#7d7667'), oval(g, '#c9572a', h * 0.3, h * 0.27, h * 0.17, h * 0.17), says(g, 'BLACK & DECKER', w * 0.56, h * 0.28, w * 0.78, 'plain', h * 0.36, '#1d1e20', 800), box(g, '#5f594d', 0, h * 0.53, w, 2), says(g, '“ΕΡΓΑΛΕΙΑ ΒΙΟΜΗΧΑΝΙΚΑ”', w * 0.5, h * 0.67, w * 0.86, 'plain', h * 0.17, '#5b2320'), says(g, 'ΕΙΣΑΓΩΓΕΣ', w * 0.5, h * 0.87, w * 0.5, 'plain', h * 0.17, '#2b3a6b'); };
const bosch = (g, w, h) => { ground(g, w, h, '#7d7667'); g.strokeStyle = '#8f2626', g.lineWidth = 4, g.beginPath(), g.arc(h * 0.45, h * 0.33, h * 0.2, 0, 7), g.stroke(), box(g, '#8f2626', h * 0.33, h * 0.29, h * 0.24, h * 0.08), says(g, 'BOSCH', w * 0.6, h * 0.35, w * 0.6, 'plain', h * 0.46, '#a3231f', 800), box(g, '#8a1f1d', 0, h * 0.66, w, h * 0.34), says(g, 'ΕΡΓΑΛΕΙΑ', w * 0.5, h * 0.84, w * 0.7, 'plain', h * 0.25, '#efe7da'); };
const tools = (g, w, h) => {
  const r = dice(17); ground(g, w, h, '#1d1b19');
  for (let y = 0.1; y < 0.95; y += 0.17) { box(g, '#4a4640', 0, h * (y + 0.15), w, 3); for (let x = 3; x < w - 12; x += 7 + 9 * r()) box(g, ['#8a4024', '#8f7026', '#2c456f', '#5f6466', '#7a2226', '#2a5440', '#8f8c82', '#3a3834', '#4c4842'][Math.floor(9 * r())], x, h * (y + 0.15 - 0.12 * r() - 0.02), 5 + 6 * r(), h * 0.12); }
  for (let k = 0; k < 7; k++) oval(g, '#fff0cf', w * r(), h * 0.05, 8, 2.5);
};
const tall = {
  name: 'athinas-sofokleous-tools', at: AT, seed: 28041, style: 2, levels: 9, gf: 5.9, fh: 3.25, back: 0, first: 99, paint: CREAM,
  ring: [[33.6, 22.5, 0], [28.6, 21.5, 0], [28.3, 22.8, 0], [6.9, 18.6, 1], [8.7, 8.9, 1], [13.4, 9.8, 1], [14.4, 5.5, 1], [35.9, 10.1, 0]],
  frames: { W: { wall: 3 }, in1: { wall: 4 }, in2: { wall: 5 }, N: { wall: 6 }, Wb: { wall: 3, from: [0.58, -3.4], to: [9.86, -3.4] }, Nb: { wall: 6, from: [0, -5], to: [23.48, -5] }, endS: { wall: 3, from: [9.84, -3.4], to: [9.84, 0] }, endE: { wall: 6, from: [0.02, 0], to: [0.02, -5] } },
  storeys: { 3: [[9.865, 'blind']], 4: [[4.785, 'blind']], 5: [[4.415, 'blind']], 6: [[11, 'blind'], [21.987, 'blind']] },
  plain: [['Wb', 0, null, -0.6, 5.9, 0, 0x8d8a80], ['Nb', 0, null, -0.6, 5.9, 0, 0x8d8a80], ['endS', 0, null, -0.6, 5.9, 0, 0x9a978c], ['endE', 0, null, -0.6, 5.9, 0, 0x9a978c]],
  panes: [['Nb', 0.5, 12, 0, 3, 0.05, BIG, MARKET, 4]],
  boxes: [
    ...[0.32, 3.4, 6.5, 9.5].map((u) => ['W', u - 0.32, u + 0.32, -0.8, 5.9, -0.6, 0.02, POST]), ...[0.4, 3.9, 7.4, 10.9, 14.4, 17.9, 21.6].map((u) => ['N', u - 0.32, u + 0.32, -0.8, 5.9, -0.6, 0.02, POST]),
    // a bed of slabs and posts that stands out a little from the windows
    ...many(9, (k) => 5.9 + 3.25 * k).flatMap((y) => [['W', 0, 9.865, y - 0.02, y + 0.3, 0, 0.16, CREAM], ['N', 0, 21.98, y - 0.02, y + 0.3, 0, 0.16, CREAM]]),
    ...[0.15, 3.29, 6.58, 9.72].map((u) => ['W', u - 0.15, u + 0.15, 5.9, 31.9, 0, 0.2, CREAM]), ...many(8, (k) => 0.15 + k * 3.097).map((u) => ['N', u - 0.15, u + 0.15, 5.9, 31.9, 0, 0.2, CREAM]),
    // the dark strip of small windows where the two pale walls meet
    ...many(8, (k) => 5.9 + 3.25 * k).flatMap((y) => [['in1', 3.55, 4.7, y + 0.9, y + 2.7, 0, 0.03, 0x39454b], ['in1', 3.55, 4.7, y - 0.55, y + 0.9, 0, 0.025, 0x858985]]), ...many(5, (k) => 9 + 5 * k).flatMap((y) => [['in1', 0.05, 3.5, y, y + 0.03, 0, 0.02, 0xb1aa92], ['in2', 0.05, 4.35, y, y + 0.03, 0, 0.02, 0xb1aa92]]),
    ...[[3, 9.4], [6, 12.6], [9.5, 9.4], [12.2, 15.9], [15.5, 9.4], [18.4, 12.6], [20.4, 19.2]].map(([u, y]) => ['N', u, u + 0.8, y, y + 0.55, 0.16, 0.5, 0xd8d8d2]), ...[[4.6, 12.6], [1.2, 19.2], [7.6, 9.4]].map(([u, y]) => ['W', u, u + 0.8, y, y + 0.55, 0.16, 0.5, 0xd8d8d2]),
    ['Wb', 0, 9.28, 2.95, 3.1, 0, 0.3, 0x6b675e], ['Nb', 12.4, 23.45, 2.95, 3.1, 0, 0.3, 0x6b675e],
  ],
  floors: [['W', [[0, 0], [9.865, 0], [9.865, -3.4], [0.58, -3.4]], 5.9, false, 0xa9a596], ['N', [[0, 0], [21.99, 0], [23.48, -5], [0, -5]], 5.91, false, 0xa9a596], ['in1', [[0, 0], [4.78, 0], [4.78, -1], [0, -1]], 5.92, false, 0xa9a596]],
  cloths: [['Nb', 17, 23.6, 3.1, 1.5, 0.5, 0x2f7f63, 0.3], ['Wb', 0, 4.4, 3.1, 1.2, 0.5, 0x2f7f63, 0.3]],
  sweeps: [{ path: [['N', 0], ['N']], col: 0xc2baa0, profile: [[0, 31.9], [1.1, 32], [1.1, 32.2], [0, 32.3]] }, { path: [['W', -0.9], ['W']], col: 0xc2baa0, profile: [[0, 31.9], [1.1, 32], [1.1, 32.2], [0, 32.3]] }],
  boards: [
    ...many(8, (k) => ['W', 0.02, 9.84, 6.2 + 3.25 * k, 9.13 + 3.25 * k, 0.04, 'west', 0.05]), ...many(8, (k) => ['N', 0.02, 21.96, 6.2 + 3.25 * k, 9.13 + 3.25 * k, 0.04, k % 2 ? 'odd' : 'even', 0.05]),
    ['Wb', 0.1, 4.6, 3.15, 5.4, 0.08, 'decker', 0.08], ['Wb', 4.9, 9, 3.15, 5.4, 0.08, 'bosch', 0.08], ['Nb', 18.7, 23.3, 3.15, 5.4, 0.08, 'decker', 0.08], ['Nb', 13.6, 17.7, 3.15, 5.4, 0.08, 'bosch', 0.08],
    ['Wb', 0.1, 4.6, 0.05, 2.9, 0.08, 'tools', 0.3], ['Wb', 4.8, 9.1, 0.05, 2.9, 0.08, 'tools', 0.3], ['Nb', 18.7, 23.3, 0.05, 2.9, 0.08, 'tools', 0.3], ['Nb', 13.2, 17.8, 0.05, 2.9, 0.08, 'tools', 0.3],
  ],
  pictures: { west: [260, 76, offices(3, 5)], odd: [560, 76, offices(7, 11)], even: [560, 76, offices(7, 23)], decker: [400, 200, decker], bosch: [300, 165, bosch], tools: [300, 190, tools] },
  glows: [['W', 5, -1.6, 4, 2.6, 2.4, 1.9], ['in2', 2, 1, 4, 2.6, 2.4, 1.9]],
};

// --- south-west: the house of 1927 with the cheese shop, arches under an iron canopy ---
const OCHRE = 0xd7bd86, SOOT = 0x2a2725, WHITE = 0xd9d6cc;
const wall = (g, w, h, m) => { ground(g, w, h, '#d7bd86'), box(g, '#a7a49c', 0, h - 4.1 * m, w, 4.1 * m); for (const y of [3.3, 2.5, 1.7, 0.9]) box(g, '#98958c', 0, h - y * m, w, 1); box(g, '#8b887f', 0, h - 0.7 * m, w, 0.7 * m); };
/** One arch with what is in it, 3.9 m by 6.9. */
const arch = (kind, s) => (g, w, h) => {
  const m = h / 6.9, x = w / 2, r = 1.27 * m, y = h - 4.72 * m; wall(g, w, h, m);
  dome(g, '#b99a62', x, y, r + 0.1 * m), dome(g, '#2b2c2b', x, y, r), box(g, '#2b2c2b', x - r, y, 2 * r, h - y);
  g.strokeStyle = '#6d6f69', g.lineWidth = 2.5; for (const a of [0.25, 0.5, 0.75]) g.beginPath(), g.moveTo(x, y), g.lineTo(x - Math.cos(a * Math.PI) * r, y - Math.sin(a * Math.PI) * r), g.stroke(); g.beginPath(), g.arc(x, y, r * 0.55, Math.PI, 0), g.stroke();
  box(g, '#8f928c', x - r, y, 2 * r, 0.18 * m), box(g, '#6f726d', x - r, y + 0.18 * m, 2 * r, 0.35 * m);
  const top = y + 0.55 * m, tall = h - top - 0.1 * m;
  if (kind === 'shut' || kind === 'olympias') { for (let q = top; q < h - 0.1 * m; q += 4) box(g, '#9a9b95', x - r + 2, q, 2 * r - 4, 2.6), box(g, '#74756f', x - r + 2, q + 2.6, 2 * r - 4, 1.4); sprayed(g, x - r, top + tall * 0.4, 2 * r, tall * 0.55, s, 9, ['#2d4f8a', '#26282b', '#3c8f86', '#8f3f6a']); }
  else { glass(g, x - r + 5, top, 2 * r - 10, tall, '#59625f', '#1c1f1f'); for (const q of [0.33, 0.67]) box(g, '#33302c', x - r + 2 * r * q, top, 4, tall); box(g, '#33302c', x - r, top + tall * 0.62, 2 * r, 4); }
  if (kind === 'olympias' || kind === 'bar') box(g, '#3b4141', x - r, y, 2 * r, 0.75 * m), says(g, kind === 'bar' ? '1927' : 'OLYMPIAS', x, y + 0.38 * m, 1.8 * r, 'thin', 0.42 * m, '#dfe2dc');
  if (kind === 'main') box(g, '#262827', x - r, y - 0.3 * m, 2 * r, 1.1 * m), says(g, 'ΑΘΗΝΑΣ 57', x, y + 0.2 * m, 1.8 * r, 'thin', 0.48 * m, '#e4e6e0'), ['#3a6fae', '#d9b23c', '#c94f38', '#49a08c', '#7b4f9a'].forEach((c, k) => box(g, c, x - r + 6 + k * (r * 0.38), y + 0.85 * m, r * 0.34, 0.3 * m));
};
function man(g, x, y, k) { // the one who carries the cheeses on his back
  g.save(), g.translate(x, y), g.scale(k, k);
  oval(g, '#2a211d', 1, -30, 9, 9), oval(g, '#d9a981', 6, -25, 6, 6), box(g, '#8f2f2a', -8, -19, 17, 20), oval(g, '#d6a637', -16, -17, 11, 14), line(g, '#7a5a1e', 2, [-26, -20], [-6, -22]), line(g, '#7a5a1e', 2, [-26, -12], [-6, -12]);
  g.lineCap = 'round', line(g, '#24507a', 7, [-3, 2], [-11, 18]), line(g, '#24507a', 7, [3, 2], [13, 16]), line(g, '#1d1a18', 5, [-13, 21], [-5, 22]), line(g, '#1d1a18', 5, [12, 19], [21, 18]), line(g, '#8f2f2a', 5, [6, -14], [17, -6]);
  g.restore();
}
function karatza(g, w, h) {
  ground(g, w, h, '#efe5bd'), man(g, w * 0.2, h * 0.58, h / 66);
  says(g, 'Τυριά', w * 0.68, h * 0.15, w * 0.3, 'brush', h * 0.24, '#b5281f'), says(g, 'Βούτυρα', w * 0.66, h * 0.39, w * 0.42, 'brush', h * 0.24, '#1f6b42'), says(g, 'ΚΑΡΑΤΖΑ', w * 0.67, h * 0.68, w * 0.58, 'slab', h * 0.3, '#b5281f'), says(g, 'από το 1930', w * 0.66, h * 0.91, w * 0.36, 'comic', h * 0.12, '#26282b');
}
const small = (g, w, h) => { ground(g, w, h, '#e9e8e0'), man(g, w * 0.5, h * 0.62, h / 95), says(g, 'Τυριά Βούτυρα', w / 2, h * 0.1, w * 0.86, 'brush', h * 0.14, '#3a3f63'), says(g, 'ΚΑΡΑΤΖΑ', w / 2, h * 0.92, w * 0.8, 'slab', h * 0.13, '#b5281f'); };
/** The bay of the cheese shop, 6 m by 6.9: at (0 to 1) stands the middle of its arch. */
const cheese = (at, open) => (g, w, h) => {
  const m = h / 6.9, x = w * at, y = h - 4.72 * m, r = 1.3 * m; wall(g, w, h, m);
  dome(g, '#b99a62', x, y, r + 0.1 * m), dome(g, '#2f2f2c', x, y, r); g.strokeStyle = '#77776f', g.lineWidth = 2.5; for (const a of [0.25, 0.5, 0.75]) g.beginPath(), g.moveTo(x, y), g.lineTo(x - Math.cos(a * Math.PI) * r, y - Math.sin(a * Math.PI) * r), g.stroke(); g.beginPath(), g.arc(x, y, r * 0.5, Math.PI, 0), g.stroke();
  const top = h - 3.05 * m; box(g, '#1d3a2b', x - r, top, 2 * r, h - top), glass(g, x - r + 5, top + 4, 2 * r - 10, 2.2 * m, open ? '#6b5a40' : '#46524c', '#1a1b19');
  const d = dice(9); for (let q = 0; q < 26; q++) oval(g, ['#e6d29a', '#d9b45e', '#efe7cf', '#a5452c'][q % 4], x - r + 9 + (2 * r - 18) * d(), top + (1 + 1.1 * d()) * m, 5, 3.5);
  for (const q of [0.28, 0.66]) box(g, '#efeee8', x - r + 2 * r * q, top + 0.5 * m, 0.22 * m, 0.42 * m); box(g, '#1d3a2b', x - 2, top, 5, h - top);
  if (!open) { g.strokeStyle = '#c0392f', g.lineWidth = 3; g.beginPath(), g.arc(w * 0.83, h - 1 * m, 0.5 * m, 0.6, 5.4), g.stroke(), g.strokeRect(w * 0.88, h - 1.5 * m, 0.35 * m, 1.1 * m), sprayed(g, w * 0.76, h - 2.6 * m, w * 0.22, m, 5, 5, ['#2d4f8a']); }
};
const pair = (g, w, h) => {
  const r = w * 0.21; ground(g, w, h, '#d7bd86'); for (const x of [w * 0.25, w * 0.75]) dome(g, '#a78853', x, r + 3, r + 2), box(g, '#a78853', x - r - 2, r + 3, 2 * r + 4, h), dome(g, '#8d989a', x + 1, r + 8, r - 3), box(g, '#8d989a', x - r + 4, r + 8, 2 * r - 6, h), box(g, '#4a5355', x - r + 4, h * 0.55, 2 * r - 6, h), box(g, '#c9ccc6', x - 1, h * 0.55, 3, h);
  box(g, '#dcd9ce', w * 0.5 - 4, r + 6, 8, h), box(g, '#e4e1d7', w * 0.5 - 8, r + 2, 16, 7);
};
const lone = (g, w, h) => { const r = w * 0.42; ground(g, w, h, '#d7bd86'), dome(g, '#a78853', w / 2, r + 2, r), box(g, '#a78853', w / 2 - r, r + 2, 2 * r, h), dome(g, '#8d989a', w / 2 + 1, r + 6, r - 4), box(g, '#8d989a', w / 2 - r + 5, r + 6, 2 * r - 8, h), box(g, '#4a5355', w / 2 - r + 5, h * 0.6, 2 * r - 8, h); };
const fan = (g, w, h) => { const r = w * 0.46; ground(g, w, h, '#d7bd86'), dome(g, '#a78853', w / 2, r + 1, r), box(g, '#a78853', w / 2 - r, r + 1, 2 * r, h), dome(g, '#4d5654', w / 2, r + 5, r - 5), box(g, '#4d5654', w / 2 - r + 5, r + 5, 2 * r - 10, h); g.strokeStyle = '#e4e4dc', g.lineWidth = 3; for (const q of [1, 0.55]) g.beginPath(), g.arc(w / 2, r + 5, (r - 5) * q, Math.PI, 0), g.stroke(); for (let k = 1; k < 6; k++) line(g, '#e4e4dc', 2.5, [w / 2, r + 5], [w / 2 - Math.cos((k * Math.PI) / 6) * (r - 5), r + 5 - Math.sin((k * Math.PI) / 6) * (r - 5)]); for (const x of [0.06, 0.28, 0.5, 0.72, 0.94]) box(g, '#e4e4dc', w * x - 1, r + 5, 3, h); };
const sash = (g, w, h) => { ground(g, w, h, '#a78853'), box(g, '#d9dad4', 4, 5, w - 6, h), box(g, '#a9b0ae', 6, 7, w - 10, h * 0.5), box(g, '#414b4e', 6, h * 0.55, w - 10, h * 0.45), box(g, '#d9dad4', w / 2 - 1, h * 0.55, 3, h); };
const hole = (g, w, h) => { ground(g, w, h, '#a78853'), box(g, '#3c4344', 4, 5, w - 6, h), box(g, '#b9beb9', w * 0.55, 5, 3, h); };
const NC = [8.5, 12.4, 16.2], EC = [24.4, 20.6, 16.8, 13, 9.2];
const above = (f, corner, pairs, ones) => [
  ...[corner, ...ones.slice(1)].flatMap((u) => [[f, u - 0.6, u + 0.6, 11.7, 13.7, 0.04, 'sash', 0.04]]), [f, corner - 0.6, corner + 0.6, 15.3, 17.5, 0.04, 'sash', 0.04], [f, corner - 0.55, corner + 0.55, 7.9, 9.7, 0.04, 'hole'],
  ...ones.map((u) => [f, u - 0.7, u + 0.7, 15.2, 18, 0.04, 'lone', 0.03]), ...pairs.map((u) => [f, u - 1.4, u + 1.4, 14.95, 18.1, 0.04, 'pair', 0.03]),
  ...pairs.flatMap((u) => [-0.68, 0.68].map((d) => [f, u + d - 0.5, u + d + 0.5, 11.35, 13.8, 0.04, 'sash', 0.04])), ...[corner, ...pairs, ...ones].map((u) => [f, u - 0.6, u + 0.6, 19.7, 21, 0.04, 'hole']), ...[...pairs, ...ones].map((u) => [f, u - 1.1, u + 1.1, 7.9, 10, 0.04, 'fan', 0.05]),
];
const iron = (f, us) => us.flatMap((u) => [[f, u, u + 0.09, 5.95, 6.9, 0, 0.1, SOOT], [f, u, u + 0.09, 6.6, 6.72, 0, 2.9, SOOT], [f, u, u + 0.09, 6.25, 6.6, 0, 0.7, SOOT]]);
const terrace = (f, a, z) => [[f, a, z, 10.95, 11.3, 0, 1.45, 0xbdb9ae], ...many(6, (k) => a + 0.4 + (k * (z - a - 1)) / 5).map((u) => [f, u, u + 0.22, 10.5, 10.95, 0, 1.2, 0xbdb9ae]), ...many(4, (k) => a + (k * (z - a - 0.4)) / 3).map((u) => [f, u, u + 0.4, 11.3, 12.5, 1.05, 1.47, WHITE])];
const olympias = {
  name: 'athinas-sofokleous-olympias', at: AT, seed: 24212, style: 1, levels: 5, gf: 7.2, fh: 3.75, back: 0, first: 99, paint: OCHRE,
  ring: [[-28.1, 18.7, 2], [-23.9, 19.5, 2], [-21.8, 8.7, 2], [-25.3, 8.1, 2], [-26.2, 13.1, 2], [-38.7, 10.6, 0], [-35.6, -5.1, 1], [-9.4, 0, 1], [-15.7, 31.5, 2], [-30.1, 28.7, 0]],
  frames: { N: { wall: 6 }, E: { wall: 7 } },
  storeys: { 6: [[13, 'blind'], [26.69, 'blind']], 7: [[16, 'blind'], [32.124, 'blind']] },
  plain: [['N', 0, null, -0.8, 7.2, 0, OCHRE], ['E', 0, null, -0.8, 7.2, 0, OCHRE]], panes: [],
  boxes: [
    ...iron('N', [0.9, 6.4, 10.3, 14.2, 18, 21.8, 26]), ...iron('E', [0.5, 3.5, 7.2, 11, 14.8, 18.6, 22.4, 26.2, 31]), ...terrace('N', 6.7, 20.5), ...terrace('E', 7.3, 26.2),
    ...NC.map((u) => ['N', u - 1.3, u + 1.3, 14.7, 14.95, 0, 0.3, 0xcdb27c]), ...EC.map((u) => ['E', u - 1.3, u + 1.3, 14.7, 14.95, 0, 0.3, 0xcdb27c]),
    ['N', 6.45, 6.57, -0.4, 22, 0.05, 0.17, 0xb5a988], ['N', 22, 22.12, 7, 22, 0.05, 0.17, 0xb5a988], ['E', 26.4, 26.52, -0.4, 22, 0.05, 0.17, 0xb5a988],
    ['N', 1.95, 4.85, 3.06, 3.62, 0.05, 0.4, 0x1f5c40], ['E', 27.6, 30.4, 3.06, 3.62, 0.05, 0.4, 0x1f5c40], ['N', 5.1, 5.95, 4.5, 5.1, 0.05, 0.4, 0xd8d8d2],
    // banners of the bar on the roof, on the piers at both sides of the door
    ['E', 15.03, 15.17, 4.4, 4.46, 0, 0.1, 0x8c8c86], ['E', 18.4, 18.95, 0.9, 4.4, 0.05, 0.1, 0x2f6b46], ['E', 14.6, 15.15, 0.9, 4.4, 0.05, 0.1, 0x2f6b46],
    ['E', 30.75, 32.05, 3.5, 4.9, 0.3, 0.42, 0xdad9d1],
  ],
  rails: [['N', 6.8, 20.4, 11.3, 1.05, 1.4, 'ornate', 0x34332f], ['E', 7.4, 26.1, 11.3, 1.05, 1.4, 'ornate', 0x34332f], ...NC.map((u) => ['N', u - 1.25, u + 1.25, 14.95, 0.95, 0.27, 'ornate', 0x4a4a45]), ...EC.map((u) => ['E', u - 1.25, u + 1.25, 14.95, 0.95, 0.27, 'ornate', 0x4a4a45])],
  sweeps: [
    { path: [['E', 0], ['E', 30.2], ['E', 31.6], ['N', 0.55], ['N', 1.95], ['N', 26.69]], col: SOOT, profile: [[-0.5, 6.85], [3.1, 6.55], [3.1, 7], [-0.5, 7.15]] },
    { path: [['E', 0], ['E'], ['N', 26.69]], col: 0xa39a86, profile: [[0, 21.75], [0.25, 21.8], [1.6, 22.2], [1.6, 22.5], [0, 23.1]] },
  ],
  boards: [
    ['N', 0, 6.44, 0, 6.9, 0.03, 'corner', 0.08], ...[[6.56, 10.4, 'door'], [10.4, 14.3, 'shutA'], [14.3, 18.1, 'door'], [18.1, 22, 'shutB'], [22, 26.65, 'shutA']].map(([a, z, p]) => ['N', a, z, 0, 6.9, 0.03, p]),
    ['E', 26.52, 32.12, 0, 6.9, 0.03, 'shop', 0.3], ...[[22.5, 26.4, 'bar'], [18.7, 22.5, 'main'], [14.9, 18.7, 'olymp'], [11.1, 14.9, 'shutB'], [7.3, 11.1, 'shutA'], [3.6, 7.3, 'shutB'], [0, 3.6, 'shutA']].map(([a, z, p]) => ['E', a, z, 0, 6.9, 0.03, p, p === 'bar' || p === 'main' ? 0.2 : 0]),
    ['N', 1.95, 4.95, 3.65, 5, 0.12, 'karatza', 0.35], ['E', 27.5, 30.45, 3.65, 5, 0.12, 'karatza', 0.35], ['N', 0.35, 1.65, 3.5, 4.9, 0.14, 'small', 0.2], ['E', 30.75, 32.05, 3.5, 4.9, 0.44, 'small', 0.2],
    ...above('N', 3.4, NC, [20, 23.9]), ...above('E', 28.9, EC, [5.3, 1.9]), ['E', 11.2, 22.4, 18.35, 19.35, 0.05, 'name'],
  ],
  pictures: { corner: [240, 276, cheese(0.53, false)], shop: [224, 276, cheese(0.44, true)], door: [150, 266, arch('door', 1)], shutA: [150, 266, arch('shut', 71)], shutB: [150, 266, arch('shut', 19)], bar: [150, 266, arch('bar', 1)], main: [150, 266, arch('main', 1)], olymp: [150, 266, arch('olympias', 37)], karatza: [340, 153, karatza], small: [130, 140, small],
    pair: [84, 96, pair], lone: [46, 90, lone], fan: [72, 70, fan], sash: [40, 66, sash], hole: [40, 44, hole], name: [450, 40, (g, w, h) => (ground(g, w, h, '#d7bd86'), says(g, 'O L Y M P I A S', w / 2, h * 0.52, w * 0.95, 'plain', h * 0.9, '#4b4436', 500))] },
  glows: [['N', 3.4, 1.3, 3, 2.2, 2.1, 1.5], ['E', 29, 1.3, 3, 2.6, 2.3, 1.5], ['E', 20.6, 1.3, 3, 1.8, 1.7, 1.4]],
};

// --- north-west: Athens Fresh Hotel, the old house at the corner and the white one behind it with coloured panes ---
const GREY = 0x3a4341, TRIM = 0xd0d4d1, IRON = 0x3c4242;
const portal = (open) => (g, w, h) => { // 3.48 m by 7.3
  const m = h / 7.3, x = w / 2, y = h - 4.95 * m, r = 1.2 * m; ground(g, w, h, '#3a4341');
  dome(g, '#c9cccb', x, y, r + 0.44 * m), dome(g, '#e6e8e6', x, y, r + 0.4 * m), dome(g, '#d2d5d3', x, y, r + 0.12 * m), box(g, '#e2e4e2', 0, y, w, 0.24 * m), box(g, '#c4c8c6', 0, y + 0.24 * m, w, 2), box(g, '#dfe2e0', 0, y + 0.26 * m, w, 0.5 * m);
  dome(g, '#2c3234', x, y, r), dome(g, '#14181a', x, y - 3, r - 6), line(g, '#2c3234', 5, [x, y], [x - r * 0.62, y - r * 0.75]), line(g, '#2c3234', 5, [x, y], [x + r * 0.62, y - r * 0.75]);
  box(g, '#3a4341', x - r - 0.02 * m, y + 0.24 * m, 2 * r + 0.04 * m, 1), box(g, '#181d1f', x - r, y + 0.26 * m, 2 * r, h); for (const q of [0.04, 0.36, 0.68]) glass(g, x - r + 2 * r * q, y + 0.36 * m, 2 * r * 0.28, 0.6 * m, '#22292d', '#0a0c0d');
  const top = y + 1.15 * m;
  if (open) { const f = g.createLinearGradient(0, top, 0, h); f.addColorStop(0, '#040303'), f.addColorStop(0.6, '#0b0704'), f.addColorStop(1, '#0a0705'), (g.fillStyle = f), g.fillRect(x - r + 6, top, 2 * r - 12, h - top); for (let k = 0; k < 6; k++) oval(g, '#ffe2a8', x - r * 0.6 + k * r * 0.24, top + (0.9 + 0.2 * (k % 2)) * m, 3, 4); box(g, '#c08a4c', x - r * 0.7, h - 1.3 * m, r * 1.4, 0.25 * m); }
  else for (const q of [0.05, 0.53]) for (let k = 0; k < 3; k++) glass(g, x - r + 2 * r * q + 3, top + k * 1.02 * m, 2 * r * 0.42 - 6, 0.94 * m, '#1b2022', '#060707');
  if (!open) box(g, '#1c2224', x - 1, top, 3, h);
};
const casement = (g, w, h) => { ground(g, w, h, '#4c5456'); for (const q of [0.08, 0.54]) for (const [y, t] of [[0.04, 0.44], [0.52, 0.44]]) glass(g, w * q, h * y, w * 0.38, h * t, '#b9c6cc', '#4d585d'); };
const storey = (g, w, h) => { // the white house, one floor of it: a recess with panes of all colours, a white wall before it
  const r = dice(41); ground(g, w, h, '#4c5557'); for (let k = 0; k < 4; k++) { const b = w / 4; glass(g, k * b + 4, 2, b - 14, h * 0.62, '#93b3bd', '#445157'), box(g, ['#d86a2a', '#3f9e63', '#c5467a', '#e0b13a', '#4aa3b8', '#d8d9d5'][Math.floor(6 * r())], k * b + b - 9, 0, 6, h * 0.66); }
  box(g, '#eceeed', 0, h * 0.64, w, h * 0.36), box(g, '#c9d5d8', 0, h * 0.64, w, 2);
};
const EW = [2.1, 5.6, 9.1, 12.4, 15.6], SW = [26.8, 30.4, 34, 37.8];
const hotel = {
  name: 'athinas-sofokleous-fresh', at: AT, seed: 20456, style: 1, levels: 3, gf: 8, fh: 4.25, back: 0, first: 99, paint: GREY,
  // the map leaves out the old house at the corner; its south front goes on in line with the other
  ring: [[-49.8, -40.9, 0], [-32.1, -37.2, 2], [-33, -32.9, 2], [-23.7, -31.2, 2], [-22.9, -26.8, 0], [-8.3, -24, 1], [-11.9, -6.95, 1], [-51.6, -14.9, 1], [-51, -17.5, 1], [-54.5, -18.2, 1]],
  frames: { E: { wall: 5 }, S: { wall: 6 }, under: { wall: 6, from: [0, -4], to: [24.2, -4] }, side: { wall: 6, from: [24.2, -4], to: [24.2, 0] } },
  storeys: { 5: [[17.426, 'blind']], 6: [[12, 'blind', { tint: 0xdfe1df }], [24.3, 'blind', { tint: 0xdfe1df }], [32, 'blind'], [40.488, 'blind']] },
  plain: [['E', 0, null, -0.8, 8, 0, GREY], ['S', 24.2, null, -0.8, 8, 0, GREY], ['under', 0, null, -0.6, 4.1, 0, 0x6b6e6c], ['side', 0, null, -0.6, 4.1, 0, 0x7f8584], ['S', 0, 24.2, 4.1, 8, 0, 0x4b4741]],
  panes: [['under', 1, 12, 0, 3.4, 0.05, BIG, CAFE, 4], ['under', 13, 23.5, 0, 3.4, 0.05, BIG, OFFICE, 4]],
  boxes: [
    ['E', 0, 17.42, 7.95, 8.3, 0, 0.14, TRIM], ['S', 24.4, 40.49, 7.95, 8.3, 0, 0.14, TRIM], ['E', 0, 17.42, 16.3, 16.7, 0, 0.35, 0x767c7b], ['S', 24.3, 40.49, 16.3, 16.7, 0, 0.35, 0x767c7b],
    ...many(5, (k) => k * 3.485).flatMap((u) => [['E', Math.max(0, u - 0.52), u + 0.52, -0.8, 0.95, 0, 0.12, TRIM]]), ['E', 16.9, 17.42, -0.8, 0.95, 0, 0.12, TRIM], ...[40.49, 37, 33.5, 30.05].map((u) => ['S', u - 0.52, Math.min(40.49, u + 0.52), -0.8, 0.95, 0, 0.12, TRIM]),
    // the balcony of stone over the door, and another above it
    ['E', 7.9, 13.7, 8.3, 8.55, 0, 1.15, TRIM], ['E', 7.9, 13.7, 12.75, 13, 0, 1.15, TRIM], ...[8.3, 10.7, 13.1].flatMap((u) => [['E', u, u + 0.25, 7.95, 8.3, 0.14, 0.8, 0xcfd2d0], ['E', u, u + 0.25, 12.35, 12.75, 0, 0.7, 0xcfd2d0]]),
    // ribs of the glass roof
    ...many(9, (k) => 0.2 + k * 2.12).map((u) => ['E', u, u + 0.07, 7.28, 7.42, 0, 2.9, IRON]), ...many(8, (k) => 25 + k * 2.15).map((u) => ['S', u, u + 0.07, 7.28, 7.42, 0, 2.9, IRON]), ['E', 0, 17.42, 7.1, 7.3, 0, 0.1, IRON], ['S', 24.4, 40.49, 7.1, 7.3, 0, 0.1, IRON],
    ...[0.9, 1.9, 2.85].flatMap((o) => [['E', 0, 17.42, 7.3, 7.4, o, o + 0.05, IRON], ['S', 24.4, 40.49, 7.3, 7.4, o, o + 0.05, IRON]]),
    // the glass storey on top, set back
    ['E', 1.5, 16.4, 16.6, 19.6, -9, -2.2, 0x77878d], ['E', 1.2, 16.7, 19.6, 19.8, -9.3, -1.8, 0x50585a],
    // the white house over its row of pillars
    ['S', 0, 24.1, 7.6, 21.5, -9, 0.25, 0xe3e5e4], ...[2.4, 7.4, 12.4, 17.4, 22.4].map((u) => ['S', u, u + 0.6, -0.6, 4.1, -0.9, -0.2, 0xa5a7a4]), ['S', 0, 24.2, 3.9, 4.2, -0.2, 0.3, 0xa5a7a4], ['S', 0, 24.1, 5.8, 7.6, 0, 0.3, 0xa08767],
    ...many(5, (k) => 7.6 + 2.75 * k).map((y) => ['S', 0, 24.1, y - 0.08, y + 0.08, 0.25, 0.62, 0xeceeed]),
    ...[0.15, 3.485, 6.97, 10.455, 13.94, 17.1].map((u) => ['E', Math.max(0.1, u - 0.35), Math.min(17.4, u + 0.35), -0.3, 0.62, 0.3, 1, 0x5a5f5e]),
  ],
  floors: [['S', [[0, 0], [24.2, 0], [24.2, -4], [0, -4]], 4.1, false, 0x9a9c99]],
  rails: [['E', 7.95, 13.65, 8.55, 1, 1.1, 'ornate', IRON], ['E', 7.95, 13.65, 13, 1, 1.1, 'ornate', IRON], ['E', 0, 17.42, 7.42, 0.32, 2.96, 'ornate', IRON], ['S', 24.4, 40.49, 7.42, 0.32, 2.96, 'ornate', IRON]],
  hedges: [0.15, 3.485, 6.97, 10.455, 13.94, 17.1].map((u) => ['E', u - 0.02, u + 0.3, 0.65, 2.3]),
  sweeps: [{ path: [['S', 24.4], ['S', 38.9], ['S', 40.05], ['E', 0.45], ['E', 1.6], ['E', 17.42]], col: 0xe6f1f2, profile: [[-0.4, 7.42], [3, 7.44], [3.15, 7.5], [-0.4, 7.6]] }],
  boards: [
    ...many(5, (k) => ['E', k * 3.485, k * 3.485 + 3.486, 0, 7.12, 0.03, k === 1 ? 'open' : 'shut', k === 1 ? 0.08 : 0.02]), ...many(4, (k) => ['S', 40.48 - (k + 1) * 3.48, 40.48 - k * 3.48, 0, 7.12, 0.03, 'shut', 0.03]),
    ...[9.35, 13.6].flatMap((y) => [...EW.map((u, k) => ['E', u - 0.62, u + 0.62, y - (k === 2 || k === 3 ? 0.6 : 0), y + 2.1, 0.03, 'casement', 0.12]), ...SW.map((u) => ['S', u - 0.62, u + 0.62, y, y + 2.1, 0.03, 'casement', 0.12])]),
    ['E', 6.6, 14.6, 11.85, 12.3, 0.05, 'letters', 0.3], ...many(10, (k) => ['S', 0.05 + (k % 2) * 12, 12.05 + (k % 2) * 12, 7.7 + 2.75 * (k >> 1), 10.3 + 2.75 * (k >> 1), 0.29, 'storey', 0.2]),
  ],
  pictures: { open: [190, 389, portal(true)], shut: [190, 389, portal(false)], casement: [56, 96, casement], storey: [300, 65, storey], letters: [520, 30, (g, w, h) => (ground(g, w, h, '#3a4341'), says(g, 'A T H E N S', w * 0.17, h * 0.55, w * 0.3, 'thin', h * 0.6, '#33393a'), says(g, 'F R E S H', w * 0.52, h * 0.52, w * 0.34, 'thin', h, '#33393a'), says(g, 'H O T E L', w * 0.85, h * 0.55, w * 0.25, 'thin', h * 0.6, '#33393a'))] },
  glows: [['E', 5.2, 1.4, 4, 3, 2.3, 1.4], ['E', 12, 1.4, 4, 2.4, 1.9, 1.2], ['S', 36, 1.4, 4, 2.2, 1.7, 1.1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '15_24': { 450: notos, 28041: tall, 24212: olympias, 20456: hotel } };
