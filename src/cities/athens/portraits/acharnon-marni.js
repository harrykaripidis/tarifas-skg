// Πλατεία Βάθης: Αχαρνών, Μάρνη, Καποδιστρίου and Λιοσίων, measured on panoramas of 2022 and August 2025 (Mapillary 1447934983404975, 1178141787589480, 1490274115940731, 1449012662277418,
// 483756740302521, 192073286613900, 1066457490647688, 3397120557235813, 5477519332296247, 475808667812262, 172030498688856). See src/world/portrait.js for what the numbers are.
// Where both years show a front, 2025 is what stands here. Of offices only the trade is kept.
import { BIG, CAFE, OFFICE, SMALL, ground, plate, says } from './draw.js';

const AT = [-721, -1287];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const box = (g, col, x, y, w, h) => ((g.fillStyle = col), g.fillRect(x, y, w, h));
const oval = (g, col, x, y, a, b) => ((g.fillStyle = col), g.beginPath(), g.ellipse(x, y, a, b, 0, 0, 7), g.fill());
const glass = (g, x, y, w, h, a = '#a9c0cc', b = '#50666f') => { const f = g.createLinearGradient(x, y, x + w * 0.5, y + h); f.addColorStop(0, a), f.addColorStop(0.6, b), f.addColorStop(1, a), (g.fillStyle = f), g.fillRect(x, y, w, h); };
function sprayed(g, w, h, s, n, cols) {
  const r = dice(s);
  for (let k = 0; k < n; k++) { g.strokeStyle = cols[k % cols.length], g.lineWidth = 2 + 3 * r(), g.lineCap = 'round'; let x = w * (0.08 + 0.7 * r()), y = h * (0.3 + 0.5 * r()); g.beginPath(), g.moveTo(x, y); for (let q = 0; q < 6; q++) g.quadraticCurveTo(x + 22 * (r() - 0.3), y - 32 * r(), (x += 13 * r() + 3), (y += 28 * (r() - 0.5))); g.stroke(); }
}
const roller = (col, dark, tag) => (g, w, h) => { ground(g, w, h, col); for (let y = 0; y < h; y += 7) box(g, dark, 0, y, w, 2); if (tag) sprayed(g, w, h, tag, 11, ['#2b2f3a', '#6d4fa0', '#d9dcdc']); };

// --- east: the hotel Λωζάννη, yellow and wine red ---
const LEMON = 0xfbe9ae, WINE = 0x7d3b38, TRIM = 0xe9dfcc, SOFFIT = 0x93a49e;
/** A tall window with its shutters folded back; three: the wide one behind the long balcony. */
const tall = (three) => (g, w, h) => {
  ground(g, w, h, '#ddd2bd');
  const leaf = (x, ww) => { box(g, '#c3c6bb', x, h * 0.06, ww, h * 0.92); for (let y = h * 0.1; y < h * 0.94; y += 6) box(g, '#8f948a', x + 3, y, ww - 6, 2); };
  if (three) { box(g, '#3a3632', w * 0.38, h * 0.06, w * 0.24, h * 0.94), leaf(w * 0.03, w * 0.2), leaf(w * 0.27, w * 0.17), leaf(w * 0.56, w * 0.17), leaf(w * 0.77, w * 0.2); box(g, '#e6e2d6', w * 0.47, h * 0.1, w * 0.05, h * 0.9); }
  else box(g, '#3a3632', w * 0.12, h * 0.06, w * 0.76, h * 0.94), glass(g, w * 0.3, h * 0.1, w * 0.4, h * 0.22, '#a9b7b6', '#6a7777'), box(g, '#d9cfa9', w * 0.32, h * 0.36, w * 0.36, h * 0.62), box(g, '#a99f7a', w * 0.49, h * 0.36, 3, h * 0.62), leaf(w * 0.08, w * 0.2), leaf(w * 0.72, w * 0.2);
};
const band = (list) => (g, w, h) => { ground(g, w, h, '#74373a'); for (const [t, x, ww] of list) says(g, t, w * x, h * 0.54, w * ww, 'thin', h * 0.72, '#e6d8c8'); };
function plants(g, w, h) { const r = dice(9); ground(g, w, h, '#1c201b'); box(g, '#d8b430', w * 0.04, h * 0.55, w * 0.05, h * 0.45), box(g, '#2f6f96', w * 0.9, h * 0.1, w * 0.06, h * 0.9); for (let k = 0; k < 9; k++) { const x = w * (0.1 + 0.095 * k), t = h * (0.28 + 0.35 * r()); for (let q = 0; q < 46; q++) oval(g, ['#3f6b34', '#5c8a45', '#2c4f2a', '#7da05a'][q % 4], x + 34 * (r() - 0.5), t + (h * 0.86 - t) * r(), 6, 3); box(g, ['#9a5a3a', '#e4e0d6', '#6b4a38'][k % 3], x - 10, h * 0.86, 20, h * 0.14); } }
function flowers(g, w, h) { const r = dice(77); ground(g, w, h, '#3f5a30'); for (let k = 0; k < 420; k++) oval(g, ['#5c7a3a', '#2f4726', '#7f9450', '#4d6b35'][k % 4], w * r(), h * r(), 7, 4); for (let k = 0; k < 60; k++) { const x = w * r(), y = h * r(); oval(g, k % 5 ? '#e8b92e' : '#c23b4a', x, y, 5, 5), oval(g, '#5a3818', x, y, 2, 2); } }
function greengrocer(g, w, h) {
  const r = dice(15); ground(g, w, h, '#1e1f1b');
  for (let y = 0; y < 3; y++) for (let x = 0; x < 6; x++) { box(g, '#8a6a3f', w * (0.02 + x * 0.163), h * (0.62 + y * 0.12), w * 0.15, h * 0.1); for (let k = 0; k < 9; k++) oval(g, ['#d9622b', '#c8322c', '#6f9a3a', '#e0b838', '#7a4a6a', '#e7e0c8'][(x + y * 2) % 6], w * (0.035 + x * 0.163 + 0.12 * r()), h * (0.62 + y * 0.12 + 0.03 * r()), 5, 5); }
  for (const x of [0.12, 0.3, 0.85]) for (let k = 0; k < 14; k++) oval(g, k % 2 ? '#c9b94a' : '#8ea33a', w * (x + 0.05 * r()), h * (0.18 + 0.4 * r()), 5, 8);
}
function hardware(g, w, h) { const r = dice(5); ground(g, w, h, '#2b2e33'); for (let y = 0.08; y < 0.92; y += 0.1) { for (let x = 4; x < w - 12; x += 13 + 6 * r()) box(g, ['#c9cdd1', '#7f8f9c', '#d6c08a', '#a43a34', '#e9e7e0', '#4c6a86'][Math.floor(6 * r())], x, h * y, 11, h * 0.07); box(g, '#8c9094', 0, h * (y + 0.08), w, 2); } }
function barber(g, w, h) { ground(g, w, h, '#1b1b1d'), box(g, '#e8e8e6', w * 0.06, h * 0.04, w * 0.26, h * 0.94), glass(g, w * 0.09, h * 0.08, w * 0.2, h * 0.84, '#7e8a8d', '#33393c'), says(g, 'BARBER SHOP', w * 0.67, h * 0.14, w * 0.52, 'slab', h * 0.11, '#f2f2ee'), oval(g, '#eceae4', w * 0.67, h * 0.55, w * 0.13, h * 0.25), oval(g, '#1b1b1d', w * 0.67, h * 0.62, w * 0.09, h * 0.12), box(g, '#eceae4', w * 0.6, h * 0.55, w * 0.14, 5); }
const pantry = (words, sub) => (g, w, h) => {
  const r = dice(21); ground(g, w, h, '#3c8a4c'), box(g, '#d9764a', 0, h * 0.42, w, h * 0.58); says(g, words, w / 2, h * 0.22, w * 0.86, 'plain', h * 0.32, '#f4efe0'), says(g, sub, w / 2, h * 0.52, w * 0.7, 'plain', h * 0.15, '#fff4d8');
  for (let k = 0; k < 13; k++) oval(g, ['#f0d060', '#e9e3d0', '#b8362c', '#7fae4a'][k % 4], w * (0.06 + k * 0.074), h * (0.74 + 0.08 * r()), 11, h * 0.09);
};
function sacks(g, w, h) { ground(g, w, h, '#30312f'); for (let y = 0; y < 5; y++) for (let x = 0; x < 3; x++) oval(g, ['#e4ddca', '#d8cfae', '#c9d0d0', '#e8e4d8'][(x + y) % 4], w * (0.18 + x * 0.32), h * (0.24 + y * 0.13), w * 0.155, h * 0.06); for (let x = 0; x <= 4; x++) box(g, '#d9d6cc', (w * x) / 4 - 2, h * 0.15, 4, h); roller('#9aa09a', '#6d726d')(g, w, h * 0.16); }
const CONS = (f, from, to) => Array.from({ length: Math.floor((to - from) / 0.75) }, (_, k) => [f, from + 0.2 + k * 0.75, from + 0.42 + k * 0.75, 17.35, 17.62, 0, 0.75, 0xb7beb4]);
const LINESF = [['R', 0, 8.09], ['C', 0, 4.437], ['W', 0, 12.303], ['L', 0, 5.459]];
const axis = (f, u, y, wide = 0.75) => [[f, u - wide, u - wide + 0.16, y, y + 2.55, 0, 0.1, TRIM], [f, u + wide - 0.16, u + wide, y, y + 2.55, 0, 0.1, TRIM], [f, u - wide - 0.08, u + wide + 0.08, y + 2.5, y + 2.7, 0, 0.2, TRIM]];
const small = (f, u, y, half, deep) => [[f, u - half, u + half, y - 0.15, y, 0, deep, 0xd6cfbf], [f, u - half + 0.15, u - half + 0.33, y - 0.6, y - 0.15, 0, deep * 0.7, 0xd6cfbf], [f, u + half - 0.33, u + half - 0.15, y - 0.6, y - 0.15, 0, deep * 0.7, 0xd6cfbf]];
const BALC = [['W', 5.9, 5.35, 2.35, 0.95], ['W', 5.9, 9.5, 2.35, 0.95], ['C', 2.2, 5.35, 1.4, 0.95], ['C', 2.2, 9.5, 1.4, 0.95], ['R', 6.95, 5.35, 1.05, 0.95], ['R', 6.95, 9.5, 1.05, 0.95], ['L', 2.7, 5.35, 1.4, 0.95], ['L', 2.7, 9.5, 1.4, 0.95],
  ...[['W', 1.85], ['W', 5.9], ['W', 9.95], ['C', 2.2], ['R', 1.6], ['R', 4.2], ['R', 6.95], ['L', 2.7]].map(([f, u]) => [f, u, 13.85, 0.85, 0.5])];
const SINGLE = [['W', 1.85], ['W', 9.95], ['C', 2.2], ['R', 1.6], ['R', 4.2], ['R', 6.95], ['L', 2.7]];
const lausanne = {
  name: 'acharnon-marni-lausanne', at: AT, seed: 14058, levels: 4, gf: 5, fh: 4.1, back: 0, first: 9, paint: LEMON,
  ring: [[51.8, -3.2, 0], [48.5, 15.5, 1], [40.6, 13.75, 1], [37.2, 10.9, 1], [33.1, -0.7, 1], [33.9, -6.1, 0]],
  frames: { R: { wall: 1 }, C: { wall: 2 }, W: { wall: 3 }, L: { wall: 4 }, neon: { wall: 1, from: [0.35, 1.25], to: [0.35, 0.25] }, neonB: { wall: 1, from: [0.31, 0.25], to: [0.31, 1.25] } },
  storeys: { 1: [[8.0915, 'blind']], 2: [[4.4366, 'blind']], 3: [[12.3033, 'blind']], 4: [[5.4589, 'blind']] },
  plain: LINESF.map(([f]) => [f, 0, null, -0.8, 5, 0, 0x8d8577]), panes: [['R', 6.2, 7.8, 0, 2.7, 0.03, 22]],
  boxes: [
    // bands of wine red, the cornices, and brackets under eaves of pale green
    ...LINESF.flatMap(([f, a, z]) => [[f, a, z, 8.8, 9.3, 0, 0.05, WINE], [f, a, z, 12.75, 13.3, 0, 0.05, WINE], [f, a, z, 13.3, 13.5, 0, 0.2, TRIM], [f, a, z, 13.5, 13.7, 0, 0.42, 0xdcd7c8], [f, a, z, 4.72, 5, 0, 0.15, TRIM], [f, a, z, 17.62, 17.85, 0, 1, SOFFIT], [f, a, z, 17.85, 18.1, 0, 1.05, 0xb9bdb4], ...CONS(f, a, z)]),
    ...[['W', 0.05], ['W', 11.8], ['C', 0.02], ['C', 3.95], ['R', 0.45], ['R', 5.35], ['L', 0.05], ['L', 4.9]].flatMap(([f, u]) => [[f, u, u + 0.45, 5, 16.7, 0, 0.09, TRIM], [f, u - 0.02, u + 0.47, 12.6, 13.25, 0, 0.17, 0xd8cdb8]]),
    ...SINGLE.flatMap(([f, u]) => [5.85, 9.95, 13.9].flatMap((y) => axis(f, u, y))), ...[5.35, 9.5].flatMap((y) => axis('W', 5.9, y + 0.35, 1.65)), ...axis('W', 5.9, 13.9), ...BALC.flatMap(([f, u, y, half, deep]) => small(f, u, y, half, deep)),
    ...[1.85, 9.95].flatMap((u) => [5.3, 9.42].map((y) => ['W', u - 0.55, u + 0.55, y, y + 0.45, 0, 0.07, WINE])), ...[1.6, 4.2].flatMap((u) => [5.3, 9.42].map((y) => ['R', u - 0.55, u + 0.55, y, y + 0.45, 0, 0.07, WINE])),
    ['neon', 0, 1, 8, 13, -0.02, 0.02, 0x8b9296], ['W', 5.1, 5.9, 10.05, 10.65, 0.5, 0.85, 0xe3e1da], ['C', 0.9, 1.6, 5.5, 6.1, 0.4, 0.75, 0xe3e1da],
    ['R', 5.75, 8.05, -0.8, 4.4, 0, 0.1, 0x1b1b1d], ['R', 5.6, 8.09, 4.4, 4.6, 0, 1.3, 0xbfb8a6], ['C', 0, 0.55, -0.8, 3, 0, 0.12, 0x9c6b4a], ['C', 3.9, 4.437, -0.8, 3, 0, 0.12, 0x9c6b4a], ['W', 3.5, 3.75, -0.8, 4.7, 0, 0.12, 0x4d6f86], ['W', 7.75, 8, -0.8, 4.7, 0, 0.12, 0xe0ddd4], ['W', 11.75, 12.303, -0.8, 4.7, 0, 0.12, 0x34332f],
  ],
  rails: [...BALC.map(([f, u, y, half, deep]) => [f, u - half, u + half, y, 0.95, deep - 0.03, 'bars', 0xe4e0d6]), ...LINESF.map(([f, a, z]) => [f, a, z, 18.25, 0.85, 0.1, 'bars', 0xe9e9e4])],
  cloths: [['W', 3.8, 7.7, 4.75, 1.5, 2, 0x8d8a83], ['W', 0, 3.45, 2.95, 1.1, 0.35, 0x9c3f36], ['L', 0, 5.4, 2.95, 1.1, 0.35, 0x2f6f96],
    // one awning, blue and red and blue
    ['W', 8.1, 9.35, 4.75, 0.9, 2.3, 0x256d92], ['W', 9.35, 10.6, 4.75, 0.9, 2.3, 0xc8432f], ['W', 10.6, 11.85, 4.75, 0.9, 2.3, 0x256d92]],
  boards: [
    ['W', 0.6, 11.7, 16.82, 17.38, 0.06, 'greek', 0.1], ['C', 0.5, 3.94, 16.82, 17.38, 0.06, 'hotel', 0.1], ['R', 0.95, 8.05, 16.82, 17.38, 0.06, 'french', 0.1], ['L', 0.5, 4.9, 16.82, 17.38, 0.06, 'hotel', 0.1],
    ...SINGLE.flatMap(([f, u]) => [5.85, 9.95, 13.9].map((y) => [f, u - 0.59, u + 0.59, y, y + 2.5, 0.04, 'tall'])), ['W', 5.31, 6.49, 13.9, 16.4, 0.04, 'tall'], ...[5.7, 9.85].map((y) => ['W', 4.41, 7.39, y, y + 2.5, 0.04, 'three']),
    ['neon', 0.05, 0.95, 8, 13, 0.05, 'neon', 0.9], ['neonB', 0.05, 0.95, 8, 13, 0.05, 'neon', 0.9],
    ['W', 0.02, 3.45, 3, 4.7, 0.05, 'flowers'], ['L', 0.02, 5.4, 3, 4.7, 0.05, 'flowers'], ['W', 0.05, 3.45, 0, 2.95, 0.05, 'plants', 0.35], ['L', 0.1, 5.35, 0, 2.95, 0.05, 'plants', 0.35], ['W', 3.8, 7.7, 0, 2.8, 0.05, 'tools', 0.4], ['W', 8.05, 11.7, 0, 2.9, 0.05, 'barber', 0.4],
    ['C', 0.05, 4.4, 3.05, 4.65, 0.12, 'pantry', 0.3], ['C', 0.6, 3.85, 0, 3, 0.05, 'sacks', 0.3], ['R', 0.1, 2.9, 3.05, 4.65, 0.12, 'comilla', 0.4], ['R', 3, 5.55, 3.05, 4.65, 0.12, 'comilla', 0.4], ['R', 0.2, 2.6, 0, 3, 0.05, 'greens', 0.4], ['R', 3, 5.5, 0, 3, 0.05, 'tools', 0.4], ['R', 5.9, 7.95, 2.85, 3.75, 0.12, 'lozanni', 0.6],
  ],
  pictures: {
    greek: [560, 28, band([['ΞΕΝΟΔΟΧΕΙΟΝ - ΛΩΖΑΝΝΗ', 0.5, 0.84]])], hotel: [200, 32, band([['HOTEL', 0.5, 0.6]])], french: [360, 28, band([['LAUSANNE', 0.36, 0.5], ['• • •', 0.8, 0.2]])], tall: [84, 178, tall(false)], three: [200, 168, tall(true)],
    neon: [60, 330, (g, w, h) => { ground(g, w, h, '#6d7478'); oval(g, '#8f979b', w / 2, h * 0.07, w * 0.48, h * 0.055), says(g, 'HOTEL', w / 2, h * 0.075, w * 0.86, 'plain', 19, '#fff3da'); [...'ΛΩΖΑΝΝΗ'].forEach((c, k) => says(g, c, w / 2, h * (0.2 + k * 0.122), w, 'plain', 36, '#fff3da')); }],
    flowers: [240, 120, flowers], plants: [220, 170, plants], greens: [230, 190, greengrocer], tools: [240, 178, hardware], barber: [240, 189, barber], pantry: [330, 122, pantry('ΠΑΝΤΟΠΩΛΕΙΟ', 'ΤΡΟΦΙΜΑ ΑΠΟ ΟΛΟ ΤΟΝ ΚΟΣΜΟ')], comilla: [260, 146, pantry('COMILLA', 'MINI MARKET')], sacks: [170, 156, sacks], lozanni: plate(190, 84, '#1b1b1d', [['HOTEL', 0.28, 'didot', 24, '#e9e4d2'], ['ΛΩΖΑΝΝΗ', 0.68, 'didot', 32, '#e9e4d2']]),
  },
  glows: [['W', 2, 1.4, 3, 2.4, 2, 1.3], ['W', 6, 1.4, 3, 2.2, 2, 1.8], ['C', 2.2, 1.4, 3, 2.2, 2.2, 1.4], ['R', 3, 1.4, 4, 2.2, 2.3, 1.6]],
};

// --- south: flats over an arcade, and the low house of the kebab beside them ---
const DOVE = 0xb3aa9e, COLUMN = 0xcbc6bb;
const caption = (back, list) => (g, w, h) => { ground(g, w, h, back); for (const [t, x, y, ww, face, size, col] of list) says(g, t, w * x, h * y, w * ww, face, h * size, col); };
const arcade = {
  name: 'acharnon-marni-arcade', at: AT, seed: 11490, levels: 9, gf: 5.6, fh: 2.9, back: 0, first: 1, paint: DOVE, slab: [0.12, 0x6d8583],
  ring: [[4.3, 21.8, 1], [27.1, 26.7, 1], [33.4, 43.3, 2], [18.1, 40.2, 2], [18.8, 38.1, 2], [0.9, 34, 0]],
  frames: { N: { wall: 0 }, E: { wall: 1 }, side: { wall: 5 }, in: { wall: 0, from: [0.5, -3.2], to: [23.1, -3.2] }, endL: { wall: 0, from: [0.5, 0], to: [0.5, -3.2] }, endR: { wall: 0, from: [23.1, -3.2], to: [23.1, 0] } },
  storeys: { 0: [[1, 'blind'], [8.4, 'flats', { deep: 1.5 }], [15.6, 'flats', { deep: 1.5 }], [22.6, 'flats', { deep: 1.5 }], [23.32, 'blind']], 1: [[0.8, 'blind'], [8.6, 'flats', { deep: 1.4 }], [16.4, 'flats', { deep: 1.4 }], [17.756, 'blind']], 5: [[4.4, 'blind', { tint: 0xe3d3c2 }], [9.4, 'blind', { tint: 0xd6929a }], [12.665, 'blind', { tint: 0xe3d3c2 }]] },
  plain: [['in', 0, null, -0.8, 5.6, 0, 0x857b6e], ['endL', 0, null, -0.8, 5.6, 0, DOVE], ['endR', 0, null, -0.8, 5.6, 0, DOVE], ['N', 0, 0.5, -0.8, 5.6, 0, DOVE], ['N', 23.1, null, -0.8, 5.6, 0, DOVE], ['N', 0.5, 23.1, 4.95, 5.6, 0, 0xc6ad80], ['E', 0, null, -0.8, 5.6, 0, DOVE], ['side', 0, null, -0.8, 5.6, 0, 0xd9cfc0]],
  panes: [['in', 1.2, 4.6, 0.1, 2.8, 0.04, BIG, CAFE], ['in', 5.2, 8.6, 0.1, 2.8, 0.04, BIG, CAFE], ['in', 9.3, 10.6, 0, 2.6, 0.04, 22], ['in', 18, 20, 0.1, 2.8, 0.04, BIG, SMALL], ['in', 20.4, 22.4, 0.1, 2.8, 0.04, BIG, CAFE], ['E', 1.4, 4.8, 0.2, 2.8, 0.04, BIG, SMALL], ['E', 6, 9.4, 0.2, 2.8, 0.04, BIG, SMALL], ['E', 11, 14.4, 0.2, 2.8, 0.04, BIG, SMALL]],
  boxes: [
    ...[2.1, 5.55, 9.1, 12.6, 16.05, 19.5].flatMap((u) => [['N', u - 0.25, u + 0.25, -0.8, 5, -0.5, 0, COLUMN], ['N', u - 0.27, u + 0.27, -0.8, 0.5, -0.52, 0.02, 0xa9a49a]]),
    ['in', 0.8, 8.9, 2.85, 3.6, 0, 0.35, 0xa9bf2c], ['in', 9, 11.4, 2.85, 3.6, 0, 0.1, 0x6f675c], ['in', 11.5, 14.4, 2.9, 4.2, 0, 0.15, 0xc9c6be], ['in', 14.6, 17.6, 2.9, 4.2, 0, 0.18, 0xb8322c], ['in', 17.8, 22.5, 2.85, 3.5, 0, 0.18, 0x2f5f9a], ['in', 17.8, 22.5, 3.5, 4.9, 0, 0.05, 0xd8a23a],
    ['N', 10.3, 12.9, 8.8, 9.8, 1.5, 1.56, 0xe9e8e2],
  ],
  floors: [['N', [[0.5, 0], [23.1, 0], [23.1, -3.2], [0.5, -3.2]], 4.97, false, 0xb58f55]],
  boards: [['in', 0.85, 8.85, 2.87, 3.58, 0.37, 'zak', 0.5], ['in', 11.55, 14.35, 2.92, 4.18, 0.17, 'senko', 0.2], ['in', 14.65, 17.55, 2.92, 4.18, 0.2, 'mobile', 0.6], ['in', 17.85, 22.45, 2.87, 3.48, 0.2, 'greek', 0.3], ['in', 11.6, 14.3, 0, 2.85, 0.05, 'roll'], ['in', 14.8, 17.4, 0, 2.85, 0.05, 'phones', 0.5], ['N', 10.32, 12.88, 8.82, 9.78, 1.58, 'guild', 0.1]],
  pictures: {
    zak: [420, 38, caption('#a9bf2c', [['ZAK', 0.2, 0.54, 0.2, 'fat', 0.8, '#20301a'], ['καφέ · σάντουιτς · χυμοί', 0.62, 0.54, 0.5, 'round', 0.6, '#20301a']])], senko: [220, 100, caption('#d9d7d0', [['SENKO', 0.5, 0.3, 0.7, 'plain', 0.36, '#2c4d86'], ['ΕΙΔΗ ΔΩΡΩΝ', 0.5, 0.72, 0.7, 'plain', 0.2, '#33343a']])],
    mobile: [230, 100, (g, w, h) => { ground(g, w, h, '#b8322c'), oval(g, '#f3f1ec', w * 0.3, h * 0.34, w * 0.23, h * 0.24), says(g, 'HELLO', w * 0.3, h * 0.35, w * 0.38, 'fat', h * 0.24, '#b8322c'), says(g, 'MOBILE', w * 0.74, h * 0.36, w * 0.42, 'fat', h * 0.25, '#f3f1ec'), says(g, 'ΚΑΡΤΕΣ · SIM · SERVICE', w * 0.5, h * 0.8, w * 0.86, 'plain', h * 0.17, '#f7d9a0'); }],
    greek: [330, 46, caption('#2f5f9a', [['ΚΑΦΕΝΕΙΟ  «ΕΛΛΗΝΙΚΟΝ»', 0.5, 0.54, 0.86, 'slab', 0.62, '#f4f2ea']])], roll: [200, 200, roller('#8b8b86', '#666661', 91)], phones: [180, 190, (g, w, h) => { const r = dice(6); ground(g, w, h, '#a82a28'); for (let y = 0; y < 5; y++) for (let x = 0; x < 6; x++) box(g, ['#f0ede6', '#22252a', '#e8c54a', '#4d7fb0'][Math.floor(4 * r())], w * (0.05 + x * 0.155), h * (0.08 + y * 0.18), w * 0.12, h * 0.14); }],
    guild: plate(220, 84, '#eceae3', [['ΣΥΛΛΟΓΟΣ', 0.2, 'plain', 17, '#2a3a5c'], ['ΧΡΩΜΑΤΕΜΠΟΡΩΝ', 0.46, 'plain', 17, '#2a3a5c'], ['ΧΡΩΜΑΤΟΠΩΛΩΝ ΑΤΤΙΚΗΣ', 0.74, 'plain', 15, '#2a3a5c']]),
  },
  glows: [['N', 4, -1.4, 4, 2.4, 2.4, 1.2], ['N', 16, -1.4, 3, 2.8, 1.5, 1.2], ['N', 20.5, -1.4, 3, 2.6, 2, 1.1]],
};
const OCHRE = 0xd9a534;
function cups(g, w, h, x0, n, m) { for (let y = 0; y < m; y++) for (let x = 0; x < n; x++) { const a = x0 + ((w - x0 - 10) * (x + 0.5)) / n, b = (h * (y + 0.5)) / m; oval(g, '#efe6da', a, b, 13, 9), oval(g, ['#5a3420', '#8a5a34', '#c79a5a'][(x + y) % 3], a, b, 9, 6); } }
const low = {
  name: 'acharnon-marni-kebab', at: AT, seed: 11482, levels: 2, gf: 3.9, fh: 2.2, back: 0, first: 9, paint: 0xc9c2b5,
  ring: [[-17.9, 26.7, 1], [-9, 20.6, 1], [-6.7, 20.5, 1], [4.3, 21.8, 0], [0.9, 34, 2], [-6.6, 33.3, 2], [-8.2, 34.6, 2], [-8.7, 37.3, 2], [-12.9, 36.6, 0]],
  frames: { M: { wall: 0 }, C: { wall: 1 }, N: { wall: 2 } },
  storeys: { 0: [[10.7898, 'blind']], 1: [[2.3022, 'blind']], 2: [[11.0766, 'blind']] },
  plain: [['M', 0, null, -0.8, 3.9, 0, 0x4a3a33], ['C', 0, null, -0.8, 3.9, 0, 0x4a3a33], ['N', 0, null, -0.8, 3.9, 0, 0x4d433b]],
  panes: [['N', 2.7, 4.6, 0.1, 2.5, 0.04, BIG, CAFE], ['N', 5.4, 7.7, 0.1, 2.5, 0.04, BIG, CAFE], ['N', 0.3, 1.9, 0.1, 2.5, 0.04, BIG, CAFE], ['M', 1, 3.2, 0.1, 2.5, 0.04, BIG, SMALL]],
  boxes: [
    ...[2.15, 4.95, 8.05].flatMap((u) => [['N', u - 0.2, u + 0.2, -0.8, 6.1, 0, 0.5, 0xe2ddd2]]), ...[0, 3.5, 7, 10.4].map((u) => ['M', u, u + 0.38, -0.8, 3.9, 0, 0.45, OCHRE]), ['C', 0.95, 1.35, -0.8, 3.9, 0, 0.45, OCHRE],
    ['N', -0.1, 11.08, 6.1, 6.35, 0, 1.1, 0xb9b2a5], ['M', 0, 10.79, 6.1, 6.35, 0, 1.1, 0xb9b2a5], ['C', -0.4, 2.7, 6.1, 6.35, 0, 1.1, 0xb9b2a5], ['N', 2.35, 7.85, 2.6, 3.85, 0.3, 0.62, 0x9d2b27], ['N', 8.3, 11, 2.7, 3.4, 0, 0.3, 0x59564f],
    ['M', 0, 10.79, 3.9, 4.15, 0, 0.55, 0xd8d3c8], ['M', 0, 4.1, 2.8, 3.85, 0.46, 0.6, 0xe9e6de], ['C', 0, 2.3, 2.8, 3.85, 0.46, 0.6, 0xe9e6de], ['M', 4.3, 10.3, 2.75, 3.4, 0, 0.3, 0x35302c],
    // tables of the kebab house
    ...[1, 3.6, 6.4].flatMap((u) => [['N', u - 0.4, u + 0.4, 0.7, 0.75, 2.2, 3, 0xc39a58], ['N', u - 0.03, u + 0.03, 0, 0.7, 2.57, 2.63, 0x2b2b2b], ...[-0.85, 0.6].flatMap((d) => [['N', u + d, u + d + 0.42, 0.4, 0.46, 2.35, 2.8, 0xb3262a], ['N', u + d, u + d + 0.42, 0.46, 0.9, 2.76, 2.8, 0xb3262a]])]),
  ],
  boards: [['N', 2.37, 7.83, 2.62, 3.83, 0.64, 'kebab', 0.8], ['N', 2.4, 4.7, 4.25, 5.85, 0.06, 'cafe', 0.4], ['N', 5.2, 7.8, 4.25, 5.85, 0.06, 'coffees', 0.4], ['N', 8.35, 10.95, 4.1, 5.8, 0.04, 'dusty'], ['N', 0.1, 1.9, 4.1, 5.8, 0.04, 'dusty'], ['N', 8.4, 11, 0, 2.65, 0.04, 'roll'], ['N', 8.32, 10.98, 2.72, 3.38, 0.32, 'copies', 0.1],
    ['M', 0.05, 4.05, 2.82, 3.83, 0.62, 'golden', 0.4], ['C', 0.02, 2.28, 2.82, 3.83, 0.62, 'service', 0.4], ['M', 4.32, 10.28, 2.77, 3.38, 0.32, 'asian', 0.4], ['M', 4.1, 6.8, 0, 2.7, 0.04, 'fruit', 0.4], ['M', 7.5, 10.3, 0, 2.7, 0.04, 'roll'], ...[0.2, 3.7, 7.2].map((u) => ['M', u, u + 3.2, 4.3, 5.9, 0.04, 'dusty'])],
  pictures: {
    kebab: [560, 124, (g, w, h) => { ground(g, w, h, '#a92d29'), says(g, 'ATHENS KEBAB HOUSE', w * 0.17, h * 0.3, w * 0.29, 'slab', h * 0.17, '#f7efe2'), says(g, 'Café', w * 0.17, h * 0.55, w * 0.2, 'lady', h * 0.3, '#f7efe2'), says(g, 'TAKE AWAY · GRILLED CHICKEN · WINGS · ÇİĞKÖFTE', w * 0.5, h * 0.9, w * 0.8, 'plain', h * 0.12, '#f4d9a8'); g.save(), g.beginPath(), g.rect(w * 0.33, 0, w * 0.5, h * 0.8), g.clip(), g.translate(w * 0.33, 0), cups(g, w * 0.5, h * 0.8, 0, 6, 2), g.restore(); box(g, '#d98a3a', w * 0.89, h * 0.14, w * 0.06, h * 0.68), box(g, '#5a2b18', w * 0.89, h * 0.4, w * 0.06, h * 0.42), box(g, '#f2eadc', w * 0.88, h * 0.1, w * 0.08, h * 0.07); }],
    cafe: [180, 124, (g, w, h) => { ground(g, w, h, '#6d1f22'), says(g, 'Café', w * 0.5, h * 0.22, w * 0.7, 'lady', h * 0.3, '#f0e2cf'), cups(g, w, h * 0.55, 0, 3, 1); g.save(), g.translate(0, h * 0.42), cups(g, w, h * 0.55, 0, 3, 1), g.restore(); }], coffees: [200, 124, (g, w, h) => { ground(g, w, h, '#6d1f22'), cups(g, w, h, 8, 4, 3); }],
    dusty: [200, 110, (g, w, h) => { ground(g, w, h, '#4c4841'); for (let k = 0; k < 4; k++) glass(g, w * (0.02 + k * 0.245), h * 0.06, w * 0.22, h * 0.88, '#7d8380', '#3c4342'); }], roll: [190, 190, roller('#a9a69e', '#7d7a73', 44)], copies: plate(230, 58, '#59564f', [['ΛΟΓΙΣΤΙΚΟ ΓΡΑΦΕΙΟ', 0.54, 'plain', 23, '#e6e2d6']]),
    golden: [330, 84, caption('#eceae3', [['GOLDEN', 0.19, 0.45, 0.32, 'slab', 0.42, '#b98d2c'], ['service', 0.19, 0.78, 0.2, 'plain', 0.16, '#8d8a80'], ['ΑΣΦΑΛΕΙΕΣ', 0.66, 0.34, 0.56, 'plain', 0.36, '#22242a'], ['SERVICE', 0.66, 0.72, 0.44, 'plain', 0.34, '#22242a']])], service: [190, 84, caption('#eceae3', [['GOLDEN', 0.5, 0.42, 0.8, 'slab', 0.42, '#b98d2c'], ['SERVICE', 0.5, 0.76, 0.5, 'plain', 0.22, '#22242a']])],
    asian: [420, 44, caption('#35302c', [['ASIAN BEST FOODS', 0.5, 0.54, 0.7, 'slab', 0.7, '#e6d6a8']])], fruit: [200, 195, greengrocer],
  },
  glows: [['N', 5, 1.6, 4, 2.8, 1.9, 1.2], ['M', 5, 1.6, 4, 2.4, 2, 1.4]],
};

// --- north: the city's shelter for the homeless, cream, with a rounded corner ---
const CREAM = 0xf0e3cd, EDGE = 0xfaf2e2;
const barred = (door) => (g, w, h) => { ground(g, w, h, '#f7eedc'), box(g, '#2d3030', w * 0.1, h * 0.07, w * 0.8, h * (door ? 0.93 : 0.86)), box(g, '#5f625e', w * 0.4, h * 0.07, w * 0.2, h * 0.86); for (let k = 0; k < 7; k++) box(g, '#8d8a80', w * (0.17 + k * 0.11), h * 0.07, 1.5, h * 0.86); };
function banner(g, w, h) {
  const down = (t, x, y, size, col) => { g.save(), g.translate(x, y), g.rotate(-Math.PI / 2), says(g, t, 0, 0, h * 0.42, 'plain', size, col), g.restore(); };
  ground(g, w, h, '#eef0ee'), box(g, '#2f9db8', 0, 0, w * 0.52, h * 0.52), box(g, '#45c0c6', w * 0.5, 0, w * 0.5, h * 0.64); down('ΠΟΛΥΔΥΝΑΜΟ', w * 0.26, h * 0.3, w * 0.26, '#f4f8f8'), down('ΚΕΝΤΡΟ', w * 0.66, h * 0.17, w * 0.25, '#f4f8f8'), down('ΑΣΤΕΓΩΝ', w * 0.76, h * 0.46, w * 0.25, '#f4f8f8');
  ['ΚΕΝΤΡΟ ΗΜΕΡΑΣ', 'ΥΠΝΩΤΗΡΙΟ', 'ΞΕΝΩΝΑΣ'].forEach((t, k) => says(g, t, w * 0.5, h * (0.69 + k * 0.04), w * 0.8, 'plain', w * 0.1, '#5c6a72')); oval(g, '#22356b', w / 2, h * 0.87, w * 0.17, w * 0.17), oval(g, '#eef0ee', w / 2, h * 0.87, w * 0.11, w * 0.11), oval(g, '#22356b', w / 2, h * 0.87, w * 0.06, w * 0.06), says(g, 'ΔΗΜΟΣ ΑΘΗΝΑΙΩΝ', w / 2, h * 0.94, w * 0.8, 'plain', w * 0.09, '#22356b'), box(g, '#e0a83c', 0, h * 0.975, w, h * 0.025);
}
const NF = [5.6, 8.8, 12, 15.2, 18.4, 21.6];
const SHELTER = [['S', 12.182, [3.6, 7.6, 11], [7.6]], ['A', 2.7776, [1.4], []], ['B', 2.9379, [1.5], []], ['W', 23.3, [1.7, 5.2, 8.7, 12.2, 15.7, 19.2, 21.9], [5.2, 12.2, 19.2]], ['E', 36.785, [2, 5.8, 9.6, 13.4, 17.2, 21, 24.8, 28.6, 32.4, 35.4], [5.8, 13.4, 21, 28.6]]];
const shelter = {
  name: 'acharnon-marni-shelter', at: AT, seed: 2320, levels: 7, gf: 5.6, fh: 3.2, back: 0, first: 9, paint: CREAM,
  ring: [[-24.3, -69.4, 2], [-22.2, -66.7, 2], [-17.4, -70.1, 2], [-18.5, -72, 0], [-8.4, -76.5, 0], [-0.4, -76.2, 1], [-2.9, -39.5, 1], [-14.77, -42.24, 1], [-17.37, -43.22, 1], [-19.54, -45.2, 1], [-33.6, -63.9, 0]],
  frames: { E: { wall: 5 }, S: { wall: 6 }, B: { wall: 7 }, A: { wall: 8 }, W: { wall: 9 } },
  storeys: { 5: [[36.785, 'blind']], 6: [[12.182, 'blind']], 7: [[2.7786, 'blind']], 8: [[2.9375, 'blind']], 9: [[23.397, 'blind']] },
  plain: [['S', 0, null, -0.8, 5.6, 0, 0xd9cdb8], ['A', 0, null, -0.8, 5.6, 0, 0x4b4841], ['B', 0, null, -0.8, 5.6, 0, 0x4b4841], ['W', 0, null, -0.8, 5.6, 0, 0x57534b], ['E', 0, null, -0.8, 5.6, 0, 0x6d675d]],
  panes: [['S', 0.4, 3.4, 0.6, 3.4, 0.04, BIG, OFFICE], ['S', 4.2, 7.4, 0.6, 3.4, 0.04, BIG, OFFICE], ['S', 8.2, 11.5, 0.6, 3.4, 0.04, BIG, OFFICE], ...[14.4, 18, 21].map((u) => ['W', u - 1.2, u + 1.2, 0.2, 3.4, 0.04, BIG, OFFICE]), ...[3, 6.8, 10.6, 14.4, 18.2, 22, 25.8, 29.6, 33.4].map((u) => ['E', u - 1.3, u + 1.3, 0.2, 3.4, 0.04, BIG, SMALL])],
  boxes: [
    ...SHELTER.flatMap(([f, long]) => [[f, 0, long, 4.75, 5.1, 0, 0.75, EDGE], [f, 0, long, 21.35, 21.6, 0, 0.35, EDGE], [f, 0, long, 25, 25.35, 0, 0.85, EDGE], [f, 0, long, 25.35, 25.6, 0, 1, 0xd9cfba]]),
    ...SHELTER.flatMap(([f, , , doors]) => doors.flatMap((u) => NF.slice(1, 5).map((y) => [f, u - 1.35, u + 1.35, y - 0.1, y + 0.08, 0, 0.95, 0xe9dcc4]))),
    // round columns, as eight-sided as they get
    ...[['S', [0.5, 4, 7.9, 11.6]], ['A', [2.4]], ['B', [2.4]], ['W', [2.6, 5.6, 8.6, 11.6, 14.6, 17.6, 20.6, 23]], ['E', [0.5, 4.3, 8.1, 11.9, 15.7, 19.5, 23.3, 27.1, 30.9, 34.7, 36.4]]].flatMap(([f, us]) => us.flatMap((u) => [[f, u - 0.22, u + 0.22, -0.8, 4.75, 0.26, 0.6, EDGE], [f, u - 0.15, u + 0.15, -0.8, 4.75, 0.2, 0.66, EDGE]])),
    // the grey fence before the court, and the yellow notices of the shop at the corner
    ...[0.2, 3.1, 6, 8.9].map((u) => ['S', u, u + 2.75, 0, 1.45, 1.2, 1.25, 0xb4b7b4]), ['A', 0.3, 2.3, 3, 3.6, 0.03, 0.1, 0xdcb43a], ['B', 0.5, 2.1, 2.9, 3.5, 0.03, 0.1, 0xdcb43a], ['W', 1, 2.2, 1.7, 2.6, 0.03, 0.1, 0xdcb43a],
  ],
  rails: SHELTER.flatMap(([f, , , doors]) => doors.flatMap((u) => NF.slice(1, 5).map((y) => [f, u - 1.35, u + 1.35, y + 0.08, 0.95, 0.92, 'bars', 0x8f9490]))),
  boards: [
    ...SHELTER.flatMap(([f, , us, doors]) => us.flatMap((u) => NF.map((y, k) => doors.includes(u) && k > 0 && k < 5 ? [f, u - 0.7, u + 0.7, y + 0.1, y + 2.35, 0.04, 'door'] : [f, u - 0.75, u + 0.75, y + 0.85, y + 2.4, 0.04, 'barred']))),
    ['S', 0.45, 2.35, 8.1, 21.2, 0.12, 'banner', 0.15], ['E', 3.0, 4.8, 8.1, 21.2, 0.12, 'banner', 0.15], ['A', 0.1, 2.7, 0, 2.9, 0.04, 'roll'], ['W', 3, 5.4, 0, 3.3, 0.04, 'roll'], ['W', 6.1, 8.4, 0, 3.3, 0.04, 'roll'], ['W', 9, 11.4, 0, 3.3, 0.04, 'roll'],
  ],
  pictures: { door: [84, 135, barred(true)], barred: [90, 93, barred(false)], banner: [110, 640, banner], roll: [170, 190, roller('#6f706c', '#4f504d', 12)] },
  glows: [['S', 6, 1.6, 4, 1.8, 1.7, 1.5]],
};

// --- north-east: the grey offices with the blind strip, and the pink and yellow flats beside them ---
const SLATE = 0x7f858b, ROSE = 0xe2bdb6, ALMOND = 0xe6c48c;
const row = (n, down) => (g, w, h) => { ground(g, w, h, '#dfe1e0'); for (let k = 0; k < n; k++) { const x = (w * k) / n + 4, ww = w / n - 7; glass(g, x, 5, ww, h - 10, '#8397a1', '#43525b'), box(g, '#cfd3d3', x + ww * 0.48, 5, 3, h - 10); if ((k + down) % 3 === 0) box(g, '#aeb3ae', x, 5, ww * 0.48, h * 0.4); } };
const GF = Array.from({ length: 8 }, (_, k) => 5.6 + k * 2.85);
const offices = {
  name: 'acharnon-marni-offices', at: AT, seed: 3374, levels: 9, gf: 5.6, fh: 2.85, back: 0, first: 9, paint: SLATE,
  ring: [[39.3, -80.7, 2], [39, -77.4, 2], [43.8, -77.4, 2], [42.3, -53.7, 2], [23.7, -53.9, 0], [22.1, -32.5, 1], [14.3, -33.7, 1], [15.3, -41.1, 1], [11.9, -41.9, 1], [14, -83.9, 0]],
  frames: { S: { wall: 5 }, blank: { wall: 6 }, C: { wall: 7 }, W: { wall: 8 } },
  storeys: { 5: [[7.8918, 'blind']], 6: [[7.4673, 'blind', { tint: 0xeee0d4 }]], 7: [[3.4928, 'blind']], 8: [[42.0525, 'blind']] },
  plain: [['S', 0, null, -0.8, 5.6, 0, 0x3a3936], ['blank', 0, null, -0.8, 5.6, 0, 0x3a3936], ['C', 0, null, -0.8, 5.6, 0, 0x3a3936], ['W', 0, null, -0.8, 5.6, 0, 0x4a4844]], panes: [],
  boxes: [
    ['S', 0, 7.892, 4.6, 5.6, 0, 0.12, 0xc9b9a2], ['blank', 0, 7.467, 4.6, 5.6, 0, 0.12, 0xc9b9a2], ['C', 0, 3.493, 4.6, 5.6, 0, 0.12, 0xc9b9a2], ['W', 0, 42.05, 4.6, 5.6, 0, 0.12, 0xc9b9a2],
    ['S', 0, 0.7, -0.8, 4.6, 0, 0.18, 0xddd6c9], ['S', 7.1, 7.892, -0.8, 4.6, 0, 0.18, 0xddd6c9], ['blank', 6.7, 7.467, -0.8, 4.6, 0, 0.18, 0xddd6c9], ['C', 2.8, 3.493, -0.8, 4.6, 0, 0.18, 0xddd6c9], ...Array.from({ length: 8 }, (_, k) => ['W', k * 5.9, k * 5.9 + 0.7, -0.8, 4.6, 0, 0.18, 0xddd6c9]),
    ['S', 7.5, 7.892, 5.6, 29.3, 0, 0.3, ROSE], ['S', 0, 0.16, 5.6, 29.3, 0, 0.14, 0xe4e4e0], ['C', 3.33, 3.493, 5.6, 29.3, 0, 0.14, 0xe4e4e0],
    ...GF.flatMap((y) => [['S', 0.16, 7.5, y + 0.85, y + 0.93, 0, 0.14, 0xb9bdbf], ['C', 0, 3.33, y + 0.85, y + 0.93, 0, 0.14, 0xb9bdbf], ['W', 0, 42.05, y + 0.85, y + 0.93, 0, 0.14, 0xb9bdbf]]),
    ...[[0, 1.8], [0, 6], [1, 2.6], [2, 0.6], [3, 5.6], [4, 5], [5, 0.5], [6, 5.3]].map(([f, u]) => ['S', u, u + 0.85, GF[f] + 0.2, GF[f] + 0.8, 0.1, 0.5, 0xe1dfd8]), ...[[0, 2.2], [1, 1.9]].map(([f, u]) => ['C', u, u + 0.85, GF[f] + 0.2, GF[f] + 0.8, 0.1, 0.5, 0xe1dfd8]),
    // the yellow letter box
    ['C', 3.6, 4.15, 0, 1.75, 2.1, 2.6, 0xe6c21e],
  ],
  boards: [
    ...GF.flatMap((y, k) => [['S', 0.2, 7.45, y + 0.95, y + 2.5, 0.06, k % 2 ? 'four' : 'more'], ['C', 0.05, 3.3, y + 0.95, y + 2.5, 0.06, 'two'], ...[0, 1, 2, 3, 4, 5].map((q) => ['W', q * 7 + 0.05, q * 7 + 6.95, y + 0.95, y + 2.5, 0.06, (q + k) % 2 ? 'four' : 'more'])]),
    ['S', 1, 3.7, 0, 3.3, 0.04, 'roll'], ['S', 3.9, 6.9, 0, 3.3, 0.04, 'roll'], ['blank', 0.5, 3.3, 0, 3.3, 0.04, 'roll'], ['blank', 3.6, 6.4, 0, 3.3, 0.04, 'roll'], ...[0, 1, 2, 3, 4, 5].map((k) => ['W', k * 5.9 + 1.2, k * 5.9 + 5.4, 0, 3.3, 0.04, 'roll']),
  ],
  pictures: { four: [380, 82, row(4, 0)], more: [380, 82, row(4, 2)], two: [170, 82, row(2, 1)], roll: [150, 170, roller('#4f4d49', '#383734', 30)] },
};
const ledges = Array.from({ length: 8 }, (_, k) => 6.4 + k * 2.85);
const flats = {
  name: 'acharnon-marni-flats', at: AT, seed: 13146, levels: 9, gf: 6.4, fh: 2.85, back: 0, first: 1, paint: ALMOND, slab: [0.1, 0xece6da],
  ring: [[23.4, -50.7, 2], [31.3, -49.4, 2], [37.6, -50.8, 0], [42.9, -41.8, 1], [29.7, -31.8, 1], [22.1, -32.5, 0]],
  frames: { N: { wall: 3 }, S: { wall: 4 } },
  storeys: { 3: [[1.5, 'blind', { tint: ROSE }], [5.7, 'flats', { deep: 1.3 }], [8.3, 'blind', { tint: 0xe9c6a4 }], [12.7, 'flats', { deep: 1.3 }], [16.56, 'blind']], 4: [[5.7, 'flats', { deep: 1.2 }], [7.632, 'blind', { tint: ROSE }]] },
  plain: [['N', 0, null, -0.8, 6.4, 0, 0x4b443d], ['S', 0, null, -0.8, 6.4, 0, 0x4b443d], ['N', 0, null, 3.8, 6.4, 0.02, ALMOND], ['S', 0, null, 3.8, 6.4, 0.02, ALMOND]],
  panes: [['N', 6, 8.6, 0, 3, 0.04, 22]],
  boxes: [
    ...[0, 3.5, 7.13].map((u) => ['S', u, u + 0.5, -0.8, 3.8, 0, 0.2, ROSE]), ...[0, 3.3, 7.2, 11.4, 16.06].map((u) => ['N', u, u + 0.5, -0.8, 3.8, 0, 0.2, ROSE]), ['S', 0, 7.632, 3.7, 3.95, 0, 0.18, 0xd8b577], ['N', 0, 16.56, 3.7, 3.95, 0, 0.18, 0xd8b577],
    ['S', 1.2, 6.6, 2.9, 3.6, 0.02, 0.3, 0xc81e1e], ...ledges.map((y) => ['N', 6.35, 7.65, y + 0.72, y + 0.82, 0, 0.1, 0xe9e2d4]), ['S', 0, 7.632, 29.1, 29.35, 0, 0.7, 0xd9cfc0], ['N', 0, 16.56, 29.1, 29.35, 0, 0.7, 0xd9cfc0],
  ],
  sun: true,
  // the awnings that were down in the summer of 2022, and a green cloth on a railing
  cloths: [['S', 0.2, 5.5, ledges[4] + 2.5, 1.35, 0.8, 0x1f8a6a], ['S', 0.2, 5.5, ledges[6] + 2.5, 1.25, 0.35, 0xe0d8c6], ['N', 1.7, 5.4, ledges[2] + 2.5, 1.5, 1.1, 0x2f7f66], ['N', 8.6, 12.4, ledges[0] + 2.5, 1.6, 1.2, 0x1f8a6a], ['N', 1.7, 5.4, ledges[6] + 2.5, 1.4, 0.8, 0x5f9a80]],
  rails: [['N', 1.7, 5.5, ledges[1] + 0.17, 1, 1.32, 'canvas', 0x2c6b4c]],
  boards: [
    ['S', 1.25, 6.55, 2.92, 3.58, 0.32, 'voda', 0.5], ['S', 0.6, 3.4, 0, 2.85, 0.04, 'roll'], ['S', 4.1, 7, 0, 2.85, 0.04, 'roll'], ['N', 0.6, 3.2, 0, 3.4, 0.04, 'roll'], ['N', 3.9, 5.8, 0, 3.4, 0.04, 'roll'], ['N', 11.95, 15.9, 0, 3.4, 0.04, 'roll'],
    ['S', 0.3, 2.9, 4.3, 5.85, 0.05, 'mezz', 0.1], ['S', 3.3, 7.3, 4.3, 5.85, 0.05, 'mezz', 0.1], ['N', 0.5, 3.6, 4.3, 5.85, 0.05, 'mezz', 0.1], ['N', 4.1, 7.6, 4.3, 5.85, 0.05, 'mezz', 0.1], ['N', 8.3, 12, 4.3, 5.85, 0.05, 'mezz', 0.1], ['N', 12.6, 16, 4.3, 5.85, 0.05, 'mezz', 0.1], ...ledges.map((y) => ['N', 6.45, 7.55, y + 0.82, y + 2.2, 0.05, 'pair']),
  ],
  pictures: { voda: [420, 52, (g, w, h) => { ground(g, w, h, '#c81e1e'); for (const x of [0.09, 0.62]) oval(g, '#f6f2f0', w * x, h * 0.5, h * 0.36, h * 0.36), oval(g, '#c81e1e', w * x + 1, h * 0.54, h * 0.17, h * 0.17), box(g, '#c81e1e', w * x + 1, h * 0.24, h * 0.13, h * 0.26); says(g, 'vodafone', w * 0.35, h * 0.52, w * 0.36, 'round', h * 0.7, '#f6f2f0'); }], roll: [200, 200, roller('#5b5753', '#43403d', 58)], mezz: [260, 104, row(4, 1)], pair: [80, 100, row(2, 0)] },
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '15_21': { 14058: lausanne, 11490: arcade, 11482: low, 2320: shelter, 3374: offices, 13146: flats } };
