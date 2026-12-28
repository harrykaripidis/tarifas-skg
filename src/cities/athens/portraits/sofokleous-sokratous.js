// Σοφοκλέους with Σωκράτους. Measured on Mapillary 3373872166108761, 1838584980186526, 1394130178893477, 1406619754444049, 4179851648994858 (December 2025), and on 910405926735822, 937898397517983 (March 2023)
// and 695150515139398 (April 2022) for the ground floors that cars and shade hide later. Surnames on the signs are left out on purpose: the trade alone stands there, or strokes.
import { BIG, DOOR, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [-770, -638];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
/** Spray paint that nobody can read. */
const tag = (g, x, y, w, h, col, s, line = '#15171a') => {
  const r = dice(s), n = Math.max(3, Math.round(w / h / 0.42)), b = w / n;
  for (const [style, fat] of [[line, h * 0.3], [col, h * 0.19]]) {
    (g.strokeStyle = style), (g.lineWidth = fat), (g.lineCap = g.lineJoin = 'round'); const q = dice(s);
    for (let k = 0; k < n; k++) g.beginPath(), g.moveTo(x + b * (k + 0.3 + 0.2 * q()), y + h * (0.2 + 0.1 * q())), g.quadraticCurveTo(x + b * (k + 1.1 * q()), y + h * 0.5, x + b * (k + 0.4 + 0.4 * q()), y + h * (0.7 + 0.15 * q())), g.lineTo(x + b * (k + 0.8), y + h * (0.3 + 0.4 * q())), g.stroke();
  }
  (g.strokeStyle = 'rgba(255,255,255,.5)'), (g.lineWidth = Math.max(1, h * 0.03)); for (let k = 0; k < n; k++) g.beginPath(), g.arc(x + b * (k + 0.4), y + h * (0.3 + 0.2 * r()), h * 0.07, 3, 5), g.stroke();
};
const scrawl = (g, x, y, w, h, col, s) => { const r = dice(s); (g.strokeStyle = col), (g.lineWidth = Math.max(1.5, h * 0.08)), (g.lineCap = 'round'), g.beginPath(), g.moveTo(x, y + h * r()); for (let k = 1; k < 11; k++) g.quadraticCurveTo(x + (w * (k - 1.4 * r())) / 10, y + h * (1.6 * r() - 0.3), x + (w * (k - 0.6 * r())) / 10, y + h * r()); g.stroke(); };
const slats = (g, x, y, w, h, col, dark, step = 7) => { (g.fillStyle = col), g.fillRect(x, y, w, h), (g.fillStyle = dark); for (let k = 3; k < h; k += step) g.fillRect(x, y + k, w, 2); };
const goods = (g, x, y, w, h, s, cols) => { const r = dice(s); for (let k = 0; k < (w * h) / 170; k++) (g.fillStyle = cols[k % cols.length]), g.fillRect(x + (w - 14) * r(), y + (h - 14) * r(), 4 + 10 * r(), 4 + 10 * r()); const f = g.createLinearGradient(0, y, 0, y + h); f.addColorStop(0, 'rgba(14,13,12,.72)'), f.addColorStop(1, 'rgba(14,13,12,.3)'), (g.fillStyle = f), g.fillRect(x, y, w, h); };
const stain = (g, w, h, s) => { const r = dice(s); for (let k = 0; k < 40; k++) (g.fillStyle = `rgba(30,24,18,${0.04 + 0.1 * r()})`), g.fillRect(w * r(), h * r() * 0.7, 3 + 12 * r(), h * (0.1 + 0.3 * r())); };

// ---- the old stone house with the pink one beside it. Its front on Σωκράτους lies in the shade all day in the game: its paint is lighter there, or the brown would turn black.
function petals(g, w, h) { // the board of the packaging shop has a hump in the middle, the wall shows beside it
  ground(g, w, h, '#54483a'); (g.fillStyle = '#e4e2dc'), g.beginPath(), g.moveTo(3, h * 0.3), g.lineTo(w * 0.3, h * 0.3), g.quadraticCurveTo(w * 0.38, h * 0.28, w * 0.4, h * 0.14), g.quadraticCurveTo(w * 0.5, -h * 0.08, w * 0.6, h * 0.14), g.quadraticCurveTo(w * 0.62, h * 0.28, w * 0.7, h * 0.3), g.lineTo(w - 3, h * 0.3), g.lineTo(w - 3, h - 3), g.lineTo(3, h - 3), g.closePath(), g.fill(), (g.strokeStyle = '#3b3c40'), (g.lineWidth = 3), g.stroke();
  (g.fillStyle = '#33353a'), g.beginPath(), g.arc(w / 2, h * 0.36, h * 0.24, 0, 7), g.fill(), says(g, 'π', w / 2, h * 0.34, w * 0.2, 'slab', h * 0.38, '#e4e2dc');
  scrawl(g, w * 0.09, h * 0.44, w * 0.26, h * 0.14, '#4a4b50', 5), scrawl(g, w * 0.65, h * 0.44, w * 0.24, h * 0.14, '#4a4b50', 8), says(g, 'απορρυπαντικά, είδη συσκευασίας', w / 2, h * 0.79, w * 0.86, 'slab', h * 0.15, '#33353a');
}
function dim(g, w, h) { // shutters under the two awnings, dark with paint
  ground(g, w, h, '#2f2a25'); for (let k = 0; k < 3; k++) slats(g, w * (0.04 + 0.33 * k), h * 0.08, w * 0.27, h * 0.9, '#3a3733', '#25221f');
  tag(g, w * 0.03, h * 0.45, w * 0.3, h * 0.36, '#5f6a66', 11), tag(g, w * 0.38, h * 0.4, w * 0.28, h * 0.42, '#77756f', 21), tag(g, w * 0.7, h * 0.44, w * 0.27, h * 0.36, '#8a8984', 31);
}
function pink(g, w, h) {
  ground(g, w, h, '#b9a49e'), stain(g, w, h, 3); (g.fillStyle = '#23282a'), g.fillRect(w * 0.06, h * 0.16, w * 0.48, h * 0.84), goods(g, w * 0.08, h * 0.45, w * 0.44, h * 0.5, 4, ['#4f7a7a', '#a9b4b0', '#7a5a3c', '#30465a']);
  (g.fillStyle = '#d9dcd9'); for (const x of [0.06, 0.21, 0.37, 0.53]) g.fillRect(w * x, h * 0.16, 5, h * 0.84); (g.fillStyle = '#1f3a33'), g.fillRect(w * 0.02, h * 0.02, w * 0.56, h * 0.13);
  tag(g, w * 0.6, h * 0.3, w * 0.36, h * 0.6, '#c22a22', 14, '#7d120f'), scrawl(g, w * 0.62, h * 0.06, w * 0.32, h * 0.13, '#5a3a78', 6);
}
function den(g, w, h) { ground(g, w, h, '#1c1815'), goods(g, 4, h * 0.45, w - 8, h * 0.52, 9, ['#6b4a2c', '#8a7a52', '#3f5a3c', '#70302a']), (g.fillStyle = '#c23a2a'), g.fillRect(w * 0.2, h * 0.28, w * 0.45, 5); }
function painted(g, w, h) {
  ground(g, w, h, '#a99a88'), stain(g, w, h, 7), tag(g, w * 0.02, h * 0.36, w * 0.5, h * 0.36, '#c98f92', 41), tag(g, w * 0.5, h * 0.38, w * 0.47, h * 0.36, '#b9bbb8', 43), scrawl(g, w * 0.2, h * 0.14, w * 0.3, h * 0.13, '#5b3b86', 44), scrawl(g, w * 0.55, h * 0.16, w * 0.24, h * 0.12, '#b6c12c', 45), scrawl(g, w * 0.1, h * 0.8, w * 0.7, h * 0.12, '#e3e3df', 46), (g.fillStyle = '#8f8f8b'), g.fillRect(w * 0.5, h * 0.36, w * 0.15, h * 0.26);
}
function tins(g, w, h) { // open in 2025: goods in the dark between the painted shutters
  ground(g, w, h, '#3a322b'); const cols = ['#a5281f', '#c9c7bd', '#2f5f8f', '#7f8a86', '#d07a22']; (g.fillStyle = '#15130f'), g.fillRect(w * 0.02, h * 0.02, w * 0.33, h * 0.98), g.fillRect(w * 0.4, h * 0.02, w * 0.44, h * 0.98);
  goods(g, w * 0.03, h * 0.42, w * 0.31, h * 0.56, 51, cols), goods(g, w * 0.41, h * 0.42, w * 0.42, h * 0.56, 53, cols), slats(g, w * 0.86, 0, w * 0.13, h, '#6d6558', '#4b453b'), tag(g, w * 0.4, h * 0.08, w * 0.42, h * 0.3, '#46b3a4', 55), tag(g, w * 0.05, h * 0.1, w * 0.27, h * 0.26, '#a3b72c', 57);
}
function chinese(g, w, h) { // the letters of the game have no Chinese ones and would give empty boxes: strokes of that shape instead
  ground(g, w, h, '#d6d2cc'); const r = dice(63); (g.strokeStyle = '#4d7f9c'), (g.lineWidth = 3);
  for (let k = 0; k < 8; k++) { const x = w * (0.09 + 0.104 * k), a = w * 0.082, y = h * 0.16; g.beginPath(); for (let i = 0; i < 4; i++) g.moveTo(x + a * 0.25 * r(), y + a * (0.1 + 0.27 * i)), g.lineTo(x + a * (0.75 + 0.25 * r()), y + a * (0.1 + 0.27 * i)); for (let i = 0; i < 2; i++) { const c = x + a * (0.25 + 0.45 * i); g.moveTo(c, y), g.lineTo(c - a * 0.15 * r(), y + a * 1.05); } g.stroke(); }
  says(g, 'ΧΟΝΔΡΙΚΗ - ΛΙΑΝΙΚΗ', w / 2, h * 0.72, w * 0.8, 'plain', 24, '#3a3a3c');
}
const glassy = (g, w, h) => { ground(g, w, h, '#c9d0d4'); for (let k = 0; k < 6; k++) { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#2f7cc4'), f.addColorStop(1, '#7dbbe6'), (g.fillStyle = f), g.fillRect(w * (0.03 + 0.158 * k), h * 0.16, w * 0.145, h * 0.62); } };
const old = (col, bars) => (g, w, h) => { ground(g, w, h, '#4a4034'), (g.fillStyle = col), g.fillRect(6, 7, w - 12, h - 10), (g.fillStyle = '#20242a'); for (const x of [0.16, 0.55]) for (const y of [0.1, 0.38, 0.66]) g.fillRect(w * x, h * y, w * 0.29, h * 0.22); if (bars) { (g.fillStyle = '#17140f'); for (let x = 9; x < w - 6; x += 9) g.fillRect(x, 4, 2, h - 8); } };

const STONE = 0xa3917a, PINK = 0xf6e2da, TILE = 0x7d4f3b, TIN = 0x57504a;
const stone = {
  name: 'sofokleous-sokratous stone', at: AT, seed: 31075, levels: 3, gf: 3.2, fh: 2.95, back: 0, first: 9, sun: false, paint: STONE, slab: [0.2, 0x8b7b66], worn: 0.35,
  ring: [[-3.9, 1.4, 1], [-5.9, 13.1, 0], [-20.3, 9.9, 0], [-18.1, -1.4, 1]],
  frames: { K: { wall: 0 }, F: { wall: 3 } },
  storeys: { 0: [[2.3, 'blind', { tint: 0xdad8d1, worn: 0.2 }], [6.4, 'blind', { tint: PINK, worn: 0.1 }], [11.87, 'blind', { tint: 0xcdbda5, worn: 0.2 }]], 3: [[10.9, 'blind'], [14.49, 'blind', { tint: 0x9a8f82, worn: 0.7 }]] },
  panes: [],
  plain: [['K', 0, 2.3, -0.8, 3.2, 0, 0x8f8c85], ['K', 2.3, 6.4, -0.8, 3.2, 0, PINK], ['K', 6.4, null, -0.8, 3.2, 0, STONE], ['F', 0, null, -0.8, 3.2, 0, STONE, 0.6]],
  boxes: [
    ['K', 6.35, 11.87, 5.5, 5.66, 0, 0.08, 0x8a7a62], ['F', 0, 10.9, 5.5, 5.66, 0, 0.08, 0x8a7a62], ['K', 2.3, 6.38, 5.55, 5.75, 0, 0.2, 0xdac4bd], ['K', 2.3, 6.38, 8.5, 9.02, 0, 0.25, 0xdac4bd], ['K', 0, 2.28, 6.3, 6.5, 0, 0.15, 0xcfcdc6],
    ...[0, 1, 2, 3].map((k) => ['K', 6.25 + 0.75 * k, 12.25 - 0.75 * k, 9.03 + 0.27 * k, 9.3 + 0.27 * k, -11 + 0.75 * k, 0.42 - 0.75 * k, TILE]),
    ['K', 0.2, 5.6, 9.05, 17, -11.8, -5, 0xc4c8ca], ['F', 0.1, 11, 3.12, 3.2, 0, 1.5, TIN], ['F', 3.6, 6.7, 5.95, 6.1, 0, 0.95, 0x5e5244], ['F', 10.9, 11.15, 3.2, 9.05, 0, 0.12, 0x5b4f41],
    ['K', 2.4, 5.1, 3.22, 3.3, 0, 0.8, 0x35443f],
  ],
  rails: [['F', 3.65, 6.65, 6.1, 0.95, 0.9, 'bars', 0x6e3d2c], ['F', 12.6, 14.4, 3.7, 4.9, 0.5, 'net', 0xa8977a]],
  cloths: [['K', 6.45, 9.1, 3.95, 1.5, 0.75, 0xaaa391], ['K', 9.2, 11.8, 3.95, 1.5, 0.75, 0xb3ac9a]],
  boards: [
    ['K', 7.5, 11.5, 4.05, 5.35, 0.12, 'petals', 0.05], ['K', 6.5, 11.75, 0, 3.1, 0.05, 'dim'], ['K', 2.4, 6.3, 0, 3.15, 0.05, 'pink'], ['K', 0.1, 2.2, 0, 3.1, 0.05, 'den', 0.05], ['K', 2.5, 5.2, 3.85, 4.95, 0.1, 'trade', 0.05],
    ...[7, 8.8, 10.6].map((u) => ['K', u, u + 0.7, 6.15, 7.65, 0.05, 'pale']), ...[2.75, 4, 5.25].map((u) => ['K', u, u + 0.8, 6.25, 7.65, 0.05, 'blue']), ['K', 0.2, 2.1, 4.5, 5.8, 0.05, 'blue'], ['K', 5.5, 6.2, 3.7, 5, 0.05, 'blue'],
    ...[1.7, 4.7, 8].flatMap((u, k) => [['F', u, u + 1, 3.5, 5.05, 0.05, k < 2 ? 'barred' : 'pale'], ['F', u, u + 1, 6.12, 7.85, 0.05, 'pale']]), ['F', 11.8, 12.8, 4.2, 5.5, 0.05, 'pale'],
    ['F', 0.1, 4.2, 0, 3.05, 0.05, 'painted'], ['F', 4.25, 11, 0, 2.35, 0.05, 'tins', 0.05], ['F', 11.2, 14.4, 0, 3, 0.05, 'dim'], ['F', 4.3, 7.2, 2.36, 3.1, 0.1, 'empties', 0.04], ['F', 7.35, 10.4, 2.36, 3.1, 0.1, 'phones', 0.04],
    ['F', 0.15, 0.75, 4.55, 4.95, 0.05, 'corner'], ['K', 0.4, 5.4, 10.2, 16.6, -4.95, 'glassy'],
  ],
  pictures: {
    petals: [440, 143, petals], dim: [420, 248, dim], pink: [351, 283, pink], den: [170, 250, den], painted: [410, 305, painted], tins: [610, 212, tins], glassy: [216, 256, glassy], pale: [64, 120, old('#59605c')], blue: [70, 120, old('#8796a3')], barred: [64, 100, old('#57422c', true)],
    trade: [300, 122, chinese],
    empties: plate(330, 84, '#dcd8c8', [['ΕΜΠΟΡΙΟ ΚΕΝΩΝ ΔΟΧΕΙΩΝ', 0.3, 'plain', 28, '#b3261e'], ['ΤΕΝΕΚΕΔΟΥΠΟΛΗ', 0.7, 'plain', 25, '#33425c']]),
    phones: [330, 80, (g, w, h) => { ground(g, w, h, '#3b93b3'), scrawl(g, w * 0.08, h * 0.16, w * 0.6, h * 0.26, '#c23528', 71), scrawl(g, w * 0.08, h * 0.56, w * 0.5, h * 0.16, '#e6eef0', 72), (g.fillStyle = '#d5d6d2'), g.fillRect(w * 0.8, h * 0.1, w * 0.18, h * 0.8); }],
    corner: plate(80, 53, '#1f4c9a', [['ΟΔΟΣ', 0.28, 'plain', 13, '#fff'], ['ΣΟΦΟΚΛΕΟΥΣ', 0.66, 'plain', 14, '#fff']]),
  },
  glows: [['F', 7.6, 1.2, 2.6, 2.4, 1.6, 0.6]],
};

// ---- the low blue house with the stalls
function osmc(g, w, h) { ground(g, w, h, '#7d91a3'), tag(g, w * 0.03, h * 0.22, w * 0.94, h * 0.7, '#2fc6bd', 81), scrawl(g, w * 0.3, h * 0.03, w * 0.6, h * 0.16, '#23272c', 82); }
function golden(g, w, h) { ground(g, w, h, '#7d91a3'); for (let k = 0; k < 3; k++) scrawl(g, w * (0.12 + 0.1 * k), h * (0.08 + 0.29 * k), w * 0.5, h * 0.22, '#a58a45', 85 + k); scrawl(g, w * 0.45, h * 0.85, w * 0.5, h * 0.1, '#1e2124', 90); }
const stall = (s, low) => (g, w, h) => {
  ground(g, w, h, '#1b1d1c'); const r = dice(s), cols = ['#c8332a', '#d9a83a', '#e4d9b0', '#2f7a58', '#2f6f9c', '#cf6a2a', '#8a5a34']; goods(g, 4, h * low, w - 8, h * (0.96 - low), s, cols);
  for (let k = 0; k < w / 26; k++) (g.fillStyle = cols[Math.floor(7 * r())]), g.beginPath(), g.ellipse(14 + (w - 28) * r(), h * (0.16 + 0.22 * r()), 7 + 5 * r(), 16 + 12 * r(), 0, 0, 7), g.fill();
  (g.fillStyle = '#2d4f86'), g.fillRect(0, 0, w, h * 0.06);
};
function shutters(g, w, h) { // from the stall to the far end: green, blue and yellow paint
  ground(g, w, h, '#5d666b'), slats(g, w * 0.01, h * 0.04, w * 0.37, h * 0.96, '#3e4a42', '#2b332e'), tag(g, w * 0.02, h * 0.38, w * 0.35, h * 0.42, '#7d9c2c', 91), scrawl(g, w * 0.1, h * 0.16, w * 0.22, h * 0.14, '#b02a24', 92);
  slats(g, w * 0.41, h * 0.04, w * 0.15, h * 0.96, '#4d7f96', '#3a6478'), tag(g, w * 0.415, h * 0.3, w * 0.14, h * 0.4, '#7fc0d6', 93); (g.fillStyle = '#17181a'), g.fillRect(w * 0.59, h * 0.06, w * 0.2, h * 0.94), goods(g, w * 0.6, h * 0.45, w * 0.18, h * 0.5, 94, ['#7a6a4a', '#58483a', '#8d8f8a']);
  slats(g, w * 0.82, h * 0.04, w * 0.17, h * 0.96, '#3f4536', '#2c3026'), tag(g, w * 0.825, h * 0.4, w * 0.16, h * 0.36, '#9aa52e', 95);
}
function letters(g, w, h) { ground(g, w, h, '#7d8b98'), tag(g, w * 0.04, h * 0.2, w * 0.92, h * 0.5, '#3b63a8', 97, '#a42c3a'), goods(g, 4, h * 0.72, w - 8, h * 0.26, 98, ['#d9d6cc', '#9b7a52', '#7a2f2a']); }

const BLUE = 0xcad7e1, STEEL = 0xbccad5;
const azure = {
  name: 'sofokleous-sokratous azure', at: AT, seed: 2521, levels: 2, gf: 3, fh: 2.8, back: 0, first: 9, sun: false, paint: BLUE, slab: [0.15, STEEL], worn: 0.25,
  ring: [[-16.2, -19.1, 0], [-1.7, -16.4, 1], [-3.6, -6.2, 1], [-18.1, -8.9, 0]],
  frames: { E: { wall: 1 }, S: { wall: 2 } },
  storeys: { 1: [[10.43, 'blind']], 2: [[14.77, 'blind']] },
  panes: [],
  plain: [['E', 0, null, -0.8, 3, 0, STEEL], ['S', 0, null, -0.8, 3, 0, STEEL]],
  boxes: [
    ...[0, 1, 2, 3].map((k) => ['E', -0.4 + 0.95 * k, 10.4 - 0.95 * k, 5.78 + 0.26 * k, 6.04 + 0.26 * k, -14.6 + 0.95 * k, 0.4 - 0.95 * k, 0x9a7a5f]),
    ['E', 0, 10.4, 5.5, 5.76, 0, 0.2, 0xa3b4c2], ['S', 0, 14.77, 5.5, 5.76, 0, 0.2, 0xa3b4c2], ['E', 0, 0.4, -0.8, 5.5, 0, 0.06, 0x9db0bf], ['S', 14.37, 14.77, -0.8, 5.5, 0, 0.06, 0x9db0bf],
    ['E', 0.45, 5.6, 2.84, 2.93, 0, 1.5, 0x3d3833], ['E', 6.6, 10.4, 3, 3.25, 0, 1.6, 0xa9adad], ['S', 7.6, 10.4, 2.78, 2.86, 0, 1.4, 0x35322f],
  ],
  cloths: [['S', 10.5, 14.4, 3.2, 1.5, 0.45, 0xb05a45], ['E', 0.45, 1.7, 3.2, 1.5, 0.25, 0xb05a45], ['E', 6.7, 10.3, 2.98, 1.5, 0.5, 0x8f8a80]],
  boards: [
    ['E', 0.45, 3.9, 3.35, 5.2, 0.05, 'osmc'], ['E', 4.9, 5.7, 3.35, 4.85, 0.05, 'gone'], ['E', 8.6, 9.5, 3.4, 4.85, 0.05, 'gone'], ['S', 12.2, 14.35, 3.3, 5.45, 0.05, 'golden'], ['S', 10.6, 11.4, 3.4, 4.9, 0.05, 'gone'], ['S', 5, 5.8, 3.4, 4.9, 0.05, 'gone'],
    ['E', 0.45, 3.2, 0, 2.8, 0.05, 'stall', 0.08], ['E', 3.3, 10.4, 0, 2.6, 0.05, 'shutters'], ['S', 11, 14.3, 0, 2.7, 0.05, 'bags', 0.08], ['S', 7.8, 10.9, 0, 2.7, 0.05, 'letters'], ['S', 0.3, 7.6, 0, 2.6, 0.05, 'shutters'],
  ],
  pictures: { osmc: [345, 185, osmc], golden: [200, 200, golden], gone: [64, 116, old('#4b4a47')], stall: [275, 280, stall(5, 0.45)], bags: [330, 270, stall(23, 0.5)], shutters: [640, 234, shutters], letters: [270, 235, letters] },
  glows: [['E', 1.8, 1.2, 2.6, 2.4, 1.8, 0.8], ['S', 12.6, 1.2, 2.8, 2.4, 1.8, 0.8]],
  street: [['basket', 'S', 11.6, 1], ['basket', 'S', 13.2, 1], ['basket', 'E', 1.2, 1]],
};

// ---- the pink house with the blue balconies
const louvre = (g, w, h) => { ground(g, w, h, '#d9ccc6'); for (const x of [0.1, 0.53]) slats(g, w * x, h * 0.05, w * 0.37, h * 0.92, '#7c5f52', '#4d3830', 6); (g.fillStyle = '#241c1a'), g.fillRect(w * 0.47, h * 0.05, w * 0.06, h * 0.92); };
const grille = (g, w, h) => { ground(g, w, h, '#cfc4b8'), (g.fillStyle = '#3b352f'), g.fillRect(6, 6, w - 12, h - 12), (g.fillStyle = '#b8aa90'); for (let x = 12; x < w - 6; x += 11) g.fillRect(x, 6, 2, h - 12); for (let y = 14; y < h - 6; y += 14) g.fillRect(6, y, w - 12, 2); };
const pan = plate(260, 100, '#a8286a', [['PAN ASIA', 0.32, 'plain', 34, '#f3e6ee'], ['MOBILE SERVICE', 0.72, 'plain', 25, '#f3e6ee']]);
const rolled = (cols, s) => (g, w, h) => { slats(g, 0, 0, w, h, '#8d8b84', '#6d6b65'), tag(g, w * 0.05, h * 0.25, w * 0.9, h * 0.32, cols[0], s), tag(g, w * 0.08, h * 0.62, w * 0.84, h * 0.26, cols[1], s + 7); };
const kiosk = (g, w, h) => { ground(g, w, h, '#23262b'), goods(g, 4, h * 0.1, w - 8, h * 0.85, 61, ['#2f5fa0', '#c9c9c4', '#b03058', '#d5b63a', '#4d8a6a']), (g.fillStyle = '#b9bab6'), g.fillRect(w * 0.62, 0, 5, h), g.fillRect(0, h - 6, w, 6); };
function socks(g, w, h) { // the trade only: the rest of the board is the owner's name
  ground(g, w, h, '#4d86a8'), stain(g, w, h, 13), says(g, 'ΚΑΛΤΣΕΣ - ΕΣΩΡΟΥΧΑ', w * 0.68, h * 0.5, w * 0.58, 'plain', h * 0.15, '#17324a'), scrawl(g, w * 0.42, h * 0.12, w * 0.5, h * 0.16, '#17324a', 14); for (const [k, t] of ['Φανέλες', 'Μπλούζες', 'Πυτζάμες'].entries()) says(g, t, w * 0.19, h * (0.24 + 0.24 * k), w * 0.3, 'plain', h * 0.14, '#17324a'); (g.fillStyle = '#b52c28'), g.fillRect(w * 0.6, h * 0.68, w * 0.16, h * 0.18);
}
const marks = (s) => (g, w, h) => { ground(g, w, h, '#a5a6a3'), stain(g, w, h, s); for (let k = 0; k < 5; k++) scrawl(g, w * 0.1, h * (0.08 + 0.18 * k), w * 0.8, h * 0.13, ['#23252a', '#3a3f8a', '#23252a', '#7a2a5a', '#2d6f6a'][k], s + k); };

const ROSE = 0xd9cac5, GREY = 0xa5a6a3, PALE = 0xe6dcd6, IRON = 0x7fa9bd;
const rose = {
  name: 'sofokleous-sokratous rose', at: AT, seed: 16034, levels: 3, gf: 6.4, fh: 3.7, back: 0, first: 9, sun: false, paint: ROSE, slab: [0.2, PALE], worn: 0.2,
  ring: [[23.3, -20.9, 2], [22.7, -17.7, 2], [20.4, -18.2, 2], [19.6, -14.4, 2], [22.8, -13.8, 2], [20.8, -3.8, 1], [5.6, -6.7, 1], [8.9, -23.7, 2]],
  frames: { S: { wall: 5 }, V: { wall: 6 } },
  storeys: { 5: [[15.48, 'blind']], 6: [[17.27, 'blind']] },
  plain: [['S', 0, null, -0.8, 4.7, 0, GREY, 0.4], ['V', 0, null, -0.8, 4.7, 0, GREY, 0.4], ['S', 0, null, 4.7, 6.4, 0, ROSE], ['V', 0, null, 4.7, 6.4, 0, ROSE]],
  panes: [['S', 8.9, 10.4, 0.1, 3.2, 0.05, SHOP, SMALL], ['S', 6.1, 8.2, 0.1, 3.2, 0.05, BIG, SMALL], ['S', 12, 13.2, 0.1, 3, 0.05, SHOP, SMALL], ['S', 13.8, 15.1, 0, 2.9, 0.05, DOOR], ['V', 0.4, 1.7, 0, 2.8, 0.05, DOOR]],
  boxes: [
    ...['S', 'V'].flatMap((f) => { const l = f === 'S' ? 15.48 : 17.27; return [[f, 0, l, 6.2, 6.42, 0, 0.22, PALE], [f, 0, l, 9.95, 10.07, 0, 0.1, PALE], [f, 0, l, 13.55, 13.8, 0, 0.35, PALE], [f, 0, l, 13.8, 14, -0.6, 0.85, 0x8d5a45], ...Array.from({ length: 11 }, (_, k) => [f, 0.3 + (k * (l - 0.8)) / 10, 0.5 + (k * (l - 0.8)) / 10, 13.3, 13.78, 0, 0.7, 0x8ea3b0])]; }),
    ...[0, 2.9, 5.4, 8.3, 11].map((u) => ['S', u, u + 0.75, -0.8, 4.6, 0, 0.18, 0xb0b1ae]), ...[2.1, 11.4, 15.3, 16.4].map((u) => ['V', u, u + 0.85, -0.8, 4.6, 0, 0.18, 0xb0b1ae]),
    ...[6.45, 10.15].flatMap((y) => [['S', 7, 12.6, y, y + 0.16, 0, 1, PALE], ['V', 5.6, 9.8, y, y + 0.16, 0, 1, PALE], ['V', 12.6, 16.4, y, y + 0.16, 0, 1, PALE]]),
  ],
  rails: [6.61, 10.31].flatMap((y) => [['S', 7.05, 12.55, y, 0.95, 0.95, 'ornate', IRON], ['V', 5.65, 9.75, y, 0.95, 0.95, 'ornate', IRON], ['V', 12.65, 16.35, y, 0.95, 0.95, 'ornate', IRON]]),
  cloths: [['S', 0.5, 2.9, 5.3, 1.1, 0.5, 0xc2bcb2], ['S', 3.7, 6.9, 4.5, 1.7, 0.7, 0xc2563a], ['S', 7.1, 13.6, 4.7, 1.8, 0.6, 0xc9c3b8], ['V', 0.1, 11.2, 4.95, 1.8, 0.8, 0xcfc8ba], ['V', 12.3, 15.2, 5.9, 1.1, 0.5, 0xb5aca0]],
  boards: [
    ...[6.7, 10.4].flatMap((y) => [...[0.8, 4.3, 7.6, 10.8].map((u) => ['S', u, u + 1.15, y, y + 2.45, 0.05, 'louvre']), ...[2, 6, 8.4, 11, 14].map((u) => ['V', u, u + 1.15, y, y + 2.45, 0.05, 'louvre'])]),
    ...[3.3, 6.3].map((u) => ['V', u, u + 1.8, 5, 6, 0.05, 'grille']), ['S', 0.8, 2.85, 3.3, 4.1, 0.1, 'pan', 0.25], ['S', 0.8, 2.85, 0, 3.25, 0.05, 'kiosk', 0.12], ['S', 3.7, 5.35, 0, 3.2, 0.05, 'kiosk', 0.15], ['S', 3.7, 5.35, 3.25, 3.75, 0.1, 'plainly', 0.05],
    ['V', 12.4, 15.2, 4, 5.05, 0.1, 'pan', 0.15], ['V', 12.4, 15.2, 0, 3.9, 0.05, 'yellow'], ['V', 3.4, 5, 0, 3.5, 0.05, 'teal'], ['V', 5.1, 8.7, 2.4, 3.7, 0.1, 'socks', 0.04], ['V', 5.1, 8.7, 0, 2.35, 0.05, 'marks'], ['V', 9, 11.2, 0, 3.6, 0.05, 'bluish'], ['V', 0.1, 1.9, 3, 3.6, 0.1, 'balkan', 0.04],
    ['S', 0.04, 0.72, 0.2, 3, 0.2, 'pier'], ['V', 16.45, 17.2, 0.2, 3, 0.2, 'pier'], ['S', 2.95, 3.6, 0.2, 2.6, 0.2, 'pier'], ['V', 11.45, 12.2, 0.2, 2.6, 0.2, 'pier'],
  ],
  pictures: {
    louvre: [92, 190, louvre], grille: [130, 74, grille], pan, kiosk: [205, 320, kiosk], yellow: [250, 340, rolled(['#e2b81f', '#a9aca8'], 101)], teal: [160, 340, rolled(['#a5433c', '#3f8f83'], 111)], bluish: [220, 350, rolled(['#4d87a5', '#6d8c98'], 121)], socks: [400, 145, socks], marks: [320, 208, marks(131)], pier: [70, 260, marks(141)],
    plainly: [160, 50, (g, w, h) => { ground(g, w, h, '#d8d3c6'), scrawl(g, w * 0.1, h * 0.2, w * 0.8, h * 0.5, '#8a2a26', 151); }], balkan: plate(180, 60, '#3d4145', [['ΒΑΛΚΑΝΙΑ', 0.54, 'plain', 28, '#b9bdbd']]),
  },
  glows: [['S', 1.8, 1.2, 2.8, 2.2, 2, 1.1], ['S', 7, 1.2, 2.8, 3, 2, 0.8]],
  street: [...[2, 4.4, 6.8, 9.2, 11.6].map((u) => ['bollard', 'S', u, 2.3])],
};

// ---- the office block on pillars
const office = (name) => (g, w, h) => { slats(g, 0, h * 0.24, w, h * 0.76, '#2c3a30', '#1c261f'), tag(g, w * 0.08, h * 0.42, w * 0.84, h * 0.34, name, 161), (g.fillStyle = '#d9d5cc'), g.fillRect(0, 0, w, h * 0.23), says(g, 'ΛΟΓΙΣΤΙΚΟ ΓΡΑΦΕΙΟ', w / 2, h * 0.08, w * 0.94, 'plain', h * 0.075, '#b3261e'), scrawl(g, w * 0.15, h * 0.15, w * 0.7, h * 0.05, '#2b2b2e', 162); };
const gate = (g, w, h) => { ground(g, w, h, '#1d1c1b'), (g.fillStyle = '#d8d6cf'); for (let x = 3; x < w; x += 13) g.fillRect(x, 0, 4, h); for (const y of [0, 0.32, 0.36, 0.97]) g.fillRect(0, h * y, w, 6); };
const column = (g, w, h) => { ground(g, w, h, '#8b867d'), stain(g, w, h, 171); for (let k = 0; k < 6; k++) scrawl(g, w * 0.08, h * (0.05 + 0.15 * k), w * 0.84, h * 0.1, ['#1d1f22', '#e2e2de', '#2f8f8a', '#1d1f22', '#e2e2de', '#1d1f22'][k], 172 + k); };

const CONC = 0x8a847a, PIER = 0x6a625a, L = { N: 16.2, W: 15.55 };
const floor = (k) => 4.5 + 3.15 * k;
const cols = { N: [2.4, 5.15, 7.9, 10.65, 13.4], W: [0.9, 3.85, 6.8, 9.75, 12.7] };
const block = {
  name: 'sofokleous-sokratous block', at: AT, seed: 24204, levels: 7, gf: 4.5, fh: 3.15, back: 0, first: 9, sun: false, paint: CONC, slab: [0.2, CONC], worn: 0.45,
  // The map leaves a notch where the arcade turns: the storeys above go on to the corner, over the pillar with the street sign.
  ring: [[16.2, 21, 0], [0.5, 17.9, 1], [3.3, 2.6, 1], [19.2, 5.7, 0]],
  frames: { W: { wall: 1 }, N: { wall: 2 }, A: { wall: 2, from: [0, -4], to: [13, -4] }, B: { wall: 1, from: [4, -3.2], to: [15.55, -3.2] }, endN: { wall: 2, from: [0, 0], to: [0, -4] }, endW: { wall: 1, from: [15.55, -3.2], to: [15.55, 0] } },
  storeys: { 1: [[15.55, 'blind']], 2: [[16.2, 'blind']] },
  plain: ['A', 'B', 'endN', 'endW'].map((f) => [f, 0, null, -0.8, 4.5, 0, 0x4a4641]),
  panes: [...['N', 'W'].flatMap((f) => [0, 1, 2, 3, 4, 5].flatMap((k) => cols[f].map((u) => [f, u, u + 2, floor(k) + 0.95, floor(k) + 2.6, 0.04, WINDOW, 0, 1, k + 1]))), ['A', 4.3, 6.3, 0, 2.8, 0.05, DOOR]],
  boxes: [
    ...['N', 'W'].flatMap((f) => [...[0, 1, 2, 3, 4, 5, 6].map((k) => [f, 0, L[f], floor(k) - 0.32, floor(k) + 0.28, k ? 0 : -0.4, 0.4, CONC]), ...cols[f].slice(1).map((u) => [f, u - 0.68, u - 0.07, 4.78, 23.05, 0, 0.16, PIER])]),
    ['N', 0, 2.3, 4.78, 23.4, 0, 0.3, 0x857e73], ['N', 15.5, 16.2, 4.78, 23.05, 0, 0.16, PIER],
    ['N', 0.4, 1.7, -0.8, 4.2, -0.9, 0, CONC], ['N', 7, 7.75, -0.8, 4.2, -0.75, 0, CONC], ['N', 15.45, 16.2, -0.8, 4.2, -0.75, 0, CONC], ['W', 6.6, 7.35, -0.8, 4.2, -0.75, 0, CONC], ['W', 12.8, 13.55, -0.8, 4.2, -0.75, 0, CONC],
  ],
  floors: [['N', [[0, 0], [16.2, 0], [16.2, -4.05], [0, -4.05]], 4.46, false, 0x6d675e], ['W', [[4, 0], [15.55, 0], [15.55, -3.25], [4, -3.25]], 4.45, false, 0x6d675e]],
  cloths: [['N', 8.2, 15.6, 4.1, 2, 0.6, 0xc4b9a8], ['W', 0.6, 6.4, 4.1, 1.8, 0.7, 0xb8b0a2]],
  boards: [
    ['A', 2.1, 4, 0, 3.2, 0.06, 'gate'], ['A', 6.6, 8.6, 0, 3.4, 0.06, 'booksA', 0.04], ['A', 9.4, 12.5, 0, 3.4, 0.06, 'booksB', 0.04], ['B', 0.5, 3.6, 0, 3.2, 0.06, 'roller'], ['B', 4.2, 7.3, 0, 3.2, 0.06, 'roller'], ['B', 7.9, 11, 0, 3.2, 0.06, 'roller'],
    ...[[0.45, 1.65], [7.02, 7.73], [15.47, 16.18]].map(([a, z]) => ['N', a, z, 0.1, 3.1, 0.03, 'column']), ...[[0.02, 0.73], [6.62, 7.33], [12.82, 13.53]].map(([a, z]) => ['W', a, z, 0.1, 3.1, 0.03, 'column']),
    ['N', 15.52, 16.12, 3.2, 3.6, 0.04, 'plaque'],
  ],
  pictures: { gate: [150, 250, gate], booksA: [200, 340, office('#3a78b5')], booksB: [310, 340, office('#5d8f5a')], roller: [250, 256, rolled(['#8a8f94', '#a24a42'], 181)], column: [80, 300, column], plaque: plate(80, 53, '#1f4c9a', [['ΟΔΟΣ', 0.28, 'plain', 13, '#fff'], ['ΣΟΦΟΚΛΕΟΥΣ', 0.66, 'plain', 14, '#fff']]) },
  glows: [['A', 8, 1.5, 3, 3, 2.4, 0.7]],
  street: [['bollard', 'N', 10, 1.6], ['bollard', 'N', 12, 1.6]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '14_24': { 31075: stone, 2521: azure, 16034: rose, 24204: block } };
