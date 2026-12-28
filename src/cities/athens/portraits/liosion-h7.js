// Λιοσίων at the junction with Δημοκρατίας, the corner block with the café. Measured on Mapillary 3500080273606081, 651062796388511, 124091343602928 and 630949855365943 (August 2022),
// 706578810393349 and 578082746979623 (February 2022).
// The map has one house here, the photographs two: a grey one of three storeys at the tip and a lower pink one along Λιοσίων. The ring is the grey one only; the pink one is made of boxes,
// because the storeys of a portrait are all of one height. The map's front is also nearly 2 m longer than the real one.
import { BIG, CAFE, OFFICE, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [-1311, -4280];
const GREY = 0x7f868c, PALE = 0xb9bcbc, CREAM = 0xd9cfb2, BLACK = 0x232527, WOOD = 0x8a6040, PINK = 0xc4a08c, SLAB = 0xc9b9aa, IRON = 0x2b3a34;

/** The sign of the café: a small tree between the two words. */
const berry = (g, x, y, s, ink, red) => {
  (g.fillStyle = ink), g.fillRect(x - s * 0.05, y - s * 0.5, s * 0.1, s * 0.85);
  for (const [a, b, r] of [[-0.3, -0.75, 0.2], [0, -0.95, 0.24], [0.3, -0.75, 0.2], [-0.12, -0.65, 0.18], [0.14, -0.62, 0.18]]) g.beginPath(), g.arc(x + a * s, y + b * s, r * s, 0, 7), g.fill();
  says(g, 'coffee', x - s * 1.0, y, s * 1.7, 'plain', s * 0.62, red), says(g, 'berry', x + s * 0.95, y, s * 1.5, 'plain', s * 0.62, red);
};
const logo = (g, w, h) => { ground(g, w, h, '#d9cfb2'), berry(g, w / 2, h * 0.68, h * 0.6, '#26282a', '#3a2020'); };
const menu = (g, w, h) => {
  ground(g, w, h, '#34373a'), berry(g, w / 2, h * 0.17, h * 0.085, '#d8d8d4', '#d8d8d4'), says(g, 'Η καλύτερη στιγμή της ημέρας σου!', w / 2, h * 0.27, w * 0.86, 'plain', h * 0.052, '#e8e6e0', 400);
  ['#b9b3a0', '#6d6257', '#c9c6bd'].forEach((c, k) => {
    const x = w * (0.05 + 0.31 * k), b = w * 0.28, m = x + b / 2; (g.fillStyle = c), g.fillRect(x, h * 0.35, b, h * 0.46);
    if (k === 1) (g.fillStyle = '#efece4'), g.fillRect(m - b * 0.2, h * 0.46, b * 0.4, h * 0.26), (g.fillStyle = '#b5723a'), g.fillRect(m - b * 0.2, h * 0.55, b * 0.4, h * 0.08);
    else for (let j = 0; j < 7; j++) (g.fillStyle = ['#7a3b22', '#c98a3c', '#8c1f2c'][j % 3]), g.beginPath(), g.arc(m + b * 0.22 * Math.cos(j * 0.9), h * 0.58 + b * 0.22 * Math.sin(j * 0.9), b * 0.13, 0, 7), g.fill();
  });
};
const side = (g, w, h) => { ground(g, w, h, '#4a4d50'), berry(g, w / 2, h * 0.16, w * 0.24, '#c9c9c5', '#c9c9c5'); (g.fillStyle = '#a9aaa8'); for (let k = 0; k < 4; k++) g.fillRect(w * 0.25, h * (0.26 + 0.05 * k), w * 0.5, h * 0.015); };

const extra = (back, small) => (g, w, h) => {
  const f = g.createLinearGradient(0, 0, w, 0); f.addColorStop(0, back[0]), f.addColorStop(0.5, back[1]), f.addColorStop(1, back[2]), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  if (small) return says(g, 'eXtra', w * 0.55, h * 0.36, w * 0.8, 'plain', h * 0.6, '#e2b98c', 900), says(g, 'UNI SEX SHOP', w * 0.5, h * 0.82, w * 0.85, 'plain', h * 0.25, '#e2b98c');
  says(g, 'e', w * 0.05, h * 0.55, w * 0.06, 'plain', h * 1.1, '#2a2224', 900), says(g, 'X', w * 0.11, h * 0.5, w * 0.08, 'plain', h * 1.3, '#a8213c', 900), says(g, 'tra', w * 0.21, h * 0.52, w * 0.15, 'plain', h * 1.15, '#2a2224', 900);
  says(g, 'UNI', w * 0.45, h * 0.42, w * 0.1, 'plain', h * 0.6, '#a5702f'), says(g, 'SEX SHOP', w * 0.72, h * 0.38, w * 0.36, 'plain', h * 0.66, '#a8304a', 800);
  (g.fillStyle = '#5a3a34'); for (let k = 0; k < 16; k++) g.fillRect(w * (0.56 + 0.022 * k), h * 0.8, w * 0.015, h * 0.09);
};
const parts = (g, w, h) => {
  ground(g, w, h, '#3a3d40'); (g.strokeStyle = '#e6e4e0'), (g.lineWidth = h * 0.05), g.beginPath(), g.arc(w * 0.06, h * 0.5, h * 0.17, 0, 7), g.stroke(), (g.fillStyle = '#b3202a'), g.beginPath(), g.arc(w * 0.06, h * 0.5, h * 0.1, 0, 7), g.fill();
  g.beginPath(), g.moveTo(w * 0.12, h * 0.36), g.lineTo(w * 0.44, h * 0.16), g.lineTo(w * 0.44, h * 0.32), g.lineTo(w * 0.12, h * 0.48), g.fill(); // the firm bears a person's name: only the red of it
  says(g, 'Ανταλλακτικά Αυτοκινήτων', w * 0.29, h * 0.6, w * 0.34, 'plain', h * 0.15, '#e9e7e2');
  (g.fillStyle = '#c9ccce'), g.beginPath(), g.moveTo(w * 0.56, h * 0.62), g.quadraticCurveTo(w * 0.62, h * 0.4, w * 0.7, h * 0.36), g.quadraticCurveTo(w * 0.78, h * 0.12, w * 0.92, h * 0.2), g.lineTo(w * 0.98, h * 0.6), g.fill(), (g.fillStyle = '#25282b'), g.beginPath(), g.moveTo(w * 0.72, h * 0.36), g.quadraticCurveTo(w * 0.79, h * 0.18, w * 0.9, h * 0.25), g.lineTo(w * 0.9, h * 0.36), g.fill();
  for (const x of [0.64, 0.91]) g.beginPath(), g.arc(w * x, h * 0.62, h * 0.11, 0, 7), g.fill();
  for (let k = 0; k < 9; k++) (g.fillStyle = k % 3 ? '#d9d7d2' : '#b3202a'), g.fillRect(w * (0.12 + 0.045 * k), h * 0.76, w * 0.032, h * 0.13);
};
const lease = (g, w, h) => {
  ground(g, w, h, '#b02a38'), (g.fillStyle = '#e9e6df'), g.fillRect(0, 0, w, h * 0.36), says(g, 'AUTO', w / 2, h * 0.11, w * 0.8, 'slab', h * 0.14, '#8d2430'), says(g, 'AVANTAGE', w / 2, h * 0.26, w * 0.88, 'slab', h * 0.14, '#8d2430');
  ['ΑΓΟΡΕΣ', 'ΠΩΛΗΣΕΙΣ', 'ΕΝΟΙΚΙΑΣΕΙΣ', 'LEASING'].forEach((t, k) => says(g, t, w / 2, h * (0.45 + 0.145 * k), w * 0.88, 'plain', h * 0.125, '#f0e6e0'));
};
const entry = (g, w, h) => { ground(g, w, h, '#a3172c'), says(g, 'SEX', w / 2, h * 0.09, w * 0.85, 'plain', w * 0.36, '#f1ebe6'), says(g, 'SHOP', w / 2, h * 0.21, w * 0.85, 'plain', w * 0.3, '#f1ebe6'); [...'ΕΙΣΟΔΟΣ'].forEach((c, k) => says(g, c, w / 2, h * (0.34 + 0.085 * k), w * 0.6, 'plain', w * 0.32, '#f1ebe6')); (g.fillStyle = '#f1ebe6'), g.fillRect(w * 0.3, h * 0.94, w * 0.5, 4); };

const carb = (first) => (g, w, h) => {
  ground(g, w, h, '#ddd8cd'), (g.strokeStyle = '#8a8478'), (g.lineWidth = 4), g.strokeRect(2, 2, w - 4, h - 4);
  if (first) says(g, 'ΕΠΙΣΚΕΥΕΣ - ΡΥΘΜΙΣΕΙΣ', w * 0.5, h * 0.09, w * 0.6, 'slab', h * 0.1, '#4a4a52');
  says(g, 'ΚΑΡΜΠΥΡΑΤΕΡ', w * 0.5, h * 0.33, w * 0.9, 'slab', h * 0.36, '#b8352f'), says(g, 'INJECTION', w * 0.54, h * 0.65, w * 0.66, 'slab', h * 0.32, '#39457e');
  says(g, first ? 'ΚΑΡΤΕΣ  ΕΛΕΓΧΟΥ  ΚΑΥΣΑΕΡΙΩΝ' : 'ΕΛΕΓΧΟΣ     ΚΑΤΑΛΥΤΩΝ', w * 0.5, h * 0.9, w * 0.8, 'slab', h * 0.12, '#2d2d33');
};
const mpek = (g, w, h) => { ground(g, w, h, '#b3282a'); for (const [t, y, s] of [['ΕΛΕΓΧΟΣ', 0.14, 0.19], ['ΚΑΙ', 0.31, 0.12], ['ΚΑΘΑΡΙΣΜΟΣ', 0.46, 0.18], ['ΜΠΕΚ', 0.76, 0.34]]) says(g, t, w / 2, h * y, w * 0.9, 'plain', h * s, '#efe6df'); };
const strip = (g, w, h) => { ground(g, w, h, '#a8262a'), (g.fillStyle = '#e6d8d0'); for (let k = 0; k < 8; k++) g.fillRect(w * 0.3, h * (0.08 + 0.1 * k), w * 0.4, h * 0.06); };
const gate = (n) => (g, w, h) => {
  ground(g, w, h, '#1d1a1a'); for (let k = 0; k < n * 3; k++) (g.fillStyle = ['#5a2b26', '#6d6252', '#33424a'][k % 3]), g.fillRect((w * k) / (n * 3), h * (0.35 + 0.13 * (k % 4)), w / (n * 4), h * 0.12);
  (g.fillStyle = '#d2cdc4'); for (let k = 0; k <= n; k++) g.fillRect((w * k) / n - 1.5, 0, 3, h); for (const y of [0, 0.48, 0.96]) g.fillRect(0, h * y, w, h * 0.035);
};
const panels = (g, w, h) => { ground(g, w, h, '#b5ada0'), (g.strokeStyle = '#8b8377'), (g.lineWidth = 3); for (let y = 0; y < 5; y++) for (let x = 0; x < 2; x++) g.strokeRect(w * (0.06 + 0.46 * x), h * (0.03 + 0.195 * y), w * 0.4, h * 0.165); };

const tip = {
  name: 'liosion-h7 tip', at: AT, seed: 24402, levels: 3, gf: 4.7, fh: 3.15, back: 0, first: 9, paint: GREY, slab: [0.2, PALE],
  ring: [[7.07, -1.66, 1], [6.7, -0.5, 1], [6, 0.8, 1], [-7, -1.7, 1], [-8.65, -4.6, 2], [-7, -7.4, 2], [5.8, -5.6, 2]],
  frames: { S: { wall: 0 }, C: { wall: 1 }, D: { wall: 2 }, W: { wall: 3 }, P: { wall: 0, from: [0, 0], to: [16.14, 0] }, R: { wall: 2, from: [11.1, 5.1], to: [11.1, 0] } },
  storeys: { 0: [[1.22, 'blind']], 1: [[1.48, 'blind']], 2: [[13.24, 'blind']], 3: [[3.34, 'blind']], 4: [[3.25, 'blind']], 5: [[12.93, 'blind']], 6: [[4.14, 'blind']] },
  plain: [['S', 0, null, -0.8, 4.7, 0, 0xb8b0a2], ['C', 0, null, -0.8, 4.7, 0, CREAM], ['D', 0, null, -0.8, 4.7, 0, CREAM], ['W', 0, null, -0.8, 4.7, 0, CREAM]],
  panes: [
    ['D', 0.5, 4.3, 0.15, 2.95, 0.05, BIG, CAFE, 2], ['D', 4.7, 8.4, 0.15, 2.95, 0.05, BIG, CAFE, 2], ['D', 8.8, 12.8, 0.15, 2.95, 0.05, BIG, CAFE, 2],
    ...[4.75, 7.9].flatMap((y, k) => [['D', 1.5, 2.9, y, y + 2.4, 0.04, WINDOW, 0, 1, k + 1], ['D', 5.5, 6.9, y, y + 2.4, 0.04, WINDOW, 0, 1, k + 1], ['D', 10.8, 12.5, y, y + 2.4, 0.39, WINDOW, 0, 1, k + 1], ['W', 0.9, 2.4, y, y + 2.4, 0.04, WINDOW, 0, 1, k + 1]]),
    ...[3.1, 5.6, 7.2, 10.6, 12].map((u) => ['P', u, u + 1.1, 4.95, 7.25, 0.04, WINDOW, 0, 1, 1]), ['P', 2.7, 8.8, 4, 4.6, 0.04, BIG, SMALL, 4], ['P', 9.6, 14, 4, 4.6, 0.04, BIG, SMALL, 3],
  ],
  boxes: [
    ['D', 7.3, 13.22, 4.7, 10.9, 0, 0.35, GREY],
    ...[[4.5, 4.78], [7.65, 7.95], [10.75, 11.1]].flatMap(([a, b], k) => [['D', -0.5, 14, a, b, 0, 1.15, PALE], ['W', -0.1, 3.84, a + 0.01, b - 0.01, 0, 1.12, PALE], ['C', -0.3, 1.6, a + 0.02, b - 0.02, 0, 1.1, PALE], ['S', 0, 1.22, a + 0.015, b - 0.015, 0, 1.08, PALE]]),
    ['P', 1.22, 14.4, -0.8, 7.7, -5.6, 0, PINK], ['P', 1.3, 11.5, -0.8, 7.69, -9.5, -5.5, PINK], ['P', 1.32, 6.6, -0.8, 7.68, -13.5, -9.4, 0x8d9296],
    ['P', 1.23, 14.4, -0.8, 4.62, 0, 0.02, 0xc2bab0], ['P', 1.5, 14.2, 4.65, 4.9, 0, 1.3, SLAB], ['P', 1.3, 14.4, 7.66, 7.95, -0.2, 1.3, SLAB],
    ['P', 1.4, 14.35, 7.95, 8.85, 1.2, 1.26, 0x2c4037], ['P', 14.29, 14.35, 7.95, 8.85, -0.1, 1.2, 0x2c4037], ['D', 0.35, 12.95, -0.3, 3.05, 0, 0.03, BLACK],
    ['P', 8.95, 9.5, -0.8, 4.6, 0, 0.12, 0xcac2b8], ['P', 14.05, 14.38, -0.8, 4.6, 0, 0.12, 0xcac2b8],
    ['P', 6.75, 7.1, 6.95, 7.45, 0, 0.35, 0xd8d6d0], ['P', 8.6, 9.3, 6.9, 7.4, 0, 0.35, 0xd8d6d0], ['D', 12.65, 13.15, 4.8, 5.65, 0.35, 0.75, 0xd8d6d0], ['W', 0.2, 1.1, 0, 0.6, 0.1, 0.45, 0xd8d6d0],
    ['D', -0.6, 11.2, -0.3, 0.14, 0, 5.15, WOOD], ['D', -0.8, 11.3, 2.85, 2.97, 0.04, 5.2, BLACK], ['D', -0.8, 11.3, 2.62, 2.85, 5.08, 5.2, BLACK],
    ...[-0.75, 3, 6.6, 11.05].map((u) => ['D', u, u + 0.14, 0, 2.85, 4.95, 5.1, BLACK]),
    ['D', -0.6, 3, 1.05, 1.13, 4.85, 5.2, 0xa9713f], ['D', 6.7, 11.2, 1.05, 1.13, 4.85, 5.2, 0xa9713f], ['R', 0.3, 4.2, 1.05, 1.13, -0.25, 0.1, 0xa9713f],
    ['R', 0.1, 4.6, 0, 0.42, 0.12, 0.5, WOOD], ['D', 6.4, 6.9, 0, 0.42, 5.2, 5.6, WOOD], ['D', 2.7, 3.2, 0, 0.42, 5.2, 5.6, WOOD],
    ['D', 0.4, 9.2, 11, 11.5, 0.2, 0.24, 0x55585a], ['D', 9.2, 12.8, 11, 11.5, 0.2, 0.24, 0x55585a], ['D', 0.4, 9.2, 11.45, 13.7, 0.1, 0.25, 0x55585a], ['D', 9.2, 12.8, 11.45, 14.6, 0.1, 0.25, 0x55585a],
  ],
  floors: [['W', [[-4, 0.6], [-0.4, 0.6], [0.2, 4.4], [-3.6, 4.6]], 4.7, false, 0xa9a8a2]],
  rounds: [['W', -3.7, 2.4, 0.07, -0.4, 4.7, 0x77797a], ['W', -0.3, 2.4, 0.06, -0.4, 4.7, 0x77797a]],
  rails: [
    ['D', -0.4, 13.9, 4.78, 0.95, 1.1, 'bars', 0x33363a], ['W', 0, 3.7, 4.77, 0.95, 1.07, 'bars', 0x33363a], ['C', 0, 1.48, 4.76, 0.95, 1.05, 'bars', 0x33363a],
    ['D', -0.4, 13.9, 11.1, 0.95, 1.1, 'bars', 0x33363a], ['W', 0, 3.7, 11.09, 0.95, 1.07, 'bars', 0x33363a],
    ['P', 1.6, 14.15, 4.9, 0.95, 1.26, 'bars', IRON], 
    ['D', -0.6, 2.9, 0.14, 0.6, 5.12, 'bars', BLACK], ['D', 6.8, 11.1, 0.14, 0.6, 5.12, 'bars', BLACK], ['W', -3.6, -0.1, 0, 1.8, 0, 'bars', 0x9a9c9c],
  ],
  cloths: [['P', 2.4, 8.8, 4.62, 1.35, 0.55, 0xcfcac0], ['P', 9.3, 14.3, 4.62, 1.35, 0.55, 0xcfcac0]],
  hedges: [['R', 0.2, 4.5, 0.3, 0.8]],
  boards: [
    ['D', 3.3, 6.7, 3.32, 4.46, 0.05, 'liosion-h7 logo', 0.1], ['W', 0.4, 3, 3.3, 4.18, 0.05, 'liosion-h7 logo', 0.1], ['W', 0.65, 2.85, 0.65, 2.95, 0.06, 'liosion-h7 menu', 0.1], ['C', 0.1, 1.4, 0.2, 4, 0.05, 'liosion-h7 side'],
    ['D', -0.5, 13.98, 7.8, 9.2, 1.19, 'liosion-h7 extra', 0.15], ['W', 0, 3.6, 7.8, 9.2, 1.17, 'liosion-h7 small', 0.15],
    ['D', 0.4, 9.2, 11.5, 13.7, 0.29, 'liosion-h7 parts', 0.1], ['D', 9.2, 12.8, 11.5, 14.6, 0.29, 'liosion-h7 lease', 0.1], ['W', -4, -3.4, 2.5, 4.3, 2.5, 'liosion-h7 entry', 0.15],
    ['P', 1.3, 2.3, 0, 2.9, 0.06, 'liosion-h7 panels'], ['P', 2.6, 7.2, 2.6, 4, 0.16, 'liosion-h7 carb1', 0.1], ['P', 7.2, 8.92, 2.6, 4, 0.16, 'liosion-h7 mpek', 0.1], ['P', 9.05, 9.4, 2.6, 4, 0.16, 'liosion-h7 strip', 0.1], ['P', 9.6, 14.3, 2.6, 4, 0.16, 'liosion-h7 carb2', 0.1],
    ['P', 2.6, 3.7, 0.05, 2.5, 0.06, 'liosion-h7 gate1', 0.05], ['P', 4.2, 8.8, 0.05, 2.5, 0.06, 'liosion-h7 gate2', 0.05], ['P', 9.6, 14, 0.05, 2.5, 0.06, 'liosion-h7 gate2', 0.05],
  ],
  pictures: {
    'liosion-h7 logo': [300, 102, logo], 'liosion-h7 menu': [264, 276, menu], 'liosion-h7 side': [104, 304, side], 'liosion-h7 extra': [700, 70, extra(['#c98a5e', '#dcb676', '#b9747a'])], 'liosion-h7 small': [260, 100, extra(['#9c2440', '#a52a48', '#8f203a'], true)],
    'liosion-h7 parts': [600, 150, parts], 'liosion-h7 lease': [216, 186, lease], 'liosion-h7 entry': [66, 198, entry], 'liosion-h7 panels': [80, 232, panels], 'liosion-h7 carb1': [506, 154, carb(true)], 'liosion-h7 carb2': [506, 154, carb(false)],
    'liosion-h7 mpek': [190, 154, mpek], 'liosion-h7 strip': [40, 154, strip], 'liosion-h7 gate1': [100, 220, gate(8)], 'liosion-h7 gate2': [414, 220, gate(32)],
  },
  glows: [['D', 6, 2.5, 5, 3, 2.4, 1.3]],
  street: [
    ['clear', 'P', 14.1, 7.7, 1.5, 'tree'], ['clear', 'D', -1, 3, 1.5, 'tree'], ['clear', 'D', 7, 9.3, 1.5, 'tree'], ['clear', 'D', 15.1, 10.7, 1.5, 'tree'],
    ['clear', 'W', -2.9, 4.9, 1.5, 'tree'], ['clear', 'W', 5, 2.7, 1.5, 'tree'], ['clear', 'W', 6.8, 12.7, 1.5, 'tree'], ['clear', 'D', 5.5, 2.6, 5, 'stuff'],
    ['mulberry', 'P', 17.8, 6.2],
  ],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '12_9': { 24402: tip } };
