// Παρασίου with Αλκαμένους. Measured on Mapillary 606824737847051, 430522245837883, 1226122148168911, 848326273204139, 193909106364252 and 1584161008671164 (August 2022), and on 369902095175781, 383769920145421, 2320798594737203 and 1643637042661832 (April 2022) for what the leaves hid later.
// The photographs of one front disagree by up to 3.7 m along the wall: where they do, the end of the house was taken as fixed and the rest moved with it.
import { BAKERY, BIG, DOOR, MARKET, SHOP, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [-904, -2220];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const roller = (col, dark) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2.5); };
/** Strokes in place of words that no photograph shows clearly. */
const strokes = (g, x, y, w, h, col, seed) => { const r = dice(seed); (g.fillStyle = col); for (let k = x; k < x + w - h * 0.6; k += h * 0.8) g.fillRect(k, y, h * 0.16, h), g.fillRect(k, y + h * (r() < 0.5 ? 0 : 0.42), h * 0.55, h * 0.16), r() < 0.5 && g.fillRect(k + h * 0.42, y, h * 0.16, h); };

/** Pictures come out much lighter in the game than the painted wall beside them: a veil of black brings them level. Signs that shine are spared. */
const level = (list, spared = []) => Object.fromEntries(Object.entries(list).map(([name, [w, h, draw]]) => [name, spared.includes(name) ? [w, h, draw] : [w, h, (g) => { draw(g, w, h), (g.fillStyle = 'rgba(0,0,0,.42)'), g.fillRect(0, 0, w, h); }]]));

const RED = '#8f1c26', GREEN = 0x1f9a5c;
const fascia = (w, h, text, x, wide, size) => [w, h, (g) => { ground(g, w, h, RED), (g.fillStyle = '#74141d'), g.fillRect(0, h * 0.9, w, h * 0.1), says(g, text, w * x + 2, h * 0.5 + 2, w * wide, 'plain', size, '#4a0c12'), says(g, text, w * x, h * 0.5, w * wide, 'plain', size, '#e6dfd6'); }];
const cakes = {
  name: 'parasiou-alkamenous cakes', at: AT, seed: 29394, levels: 7, gf: 4.2, fh: 3.05, back: 1, first: 1, sun: true, paint: 0xd8ccb2, slab: [0.24, 0xdedad0],
  flats: { rail: 'bars', iron: 0xd6d6d0, cloth: 0xcfc2a4 },
  ring: [[-20.1, 2.4, 1], [-6.3, 3, 1], [-7, 19.8, 0], [-19.7, 19.2, 2], [-19.5, 14.5, 2], [-20.6, 14.5, 0]],
  frames: { P: { wall: 0 }, K: { wall: 1 } },
  storeys: { 0: [[13.81, 'flats']], 1: [[16.81, 'flats']] },
  plain: [['P', 0, 8.3, -0.8, 4.2, 0, 0x7d1a22], ['P', 8.3, null, -0.8, 4.2, 0, 0x9a948a], ['K', 0, 9.2, -0.8, 4.2, 0, 0xd9cdb3], ['K', 9.2, null, -0.8, 4.2, 0, 0x7d1a22]],
  panes: [['P', 0.5, 2.5, 0.1, 3, 0.05, BIG, BAKERY], ['P', 2.95, 5.2, 0.1, 3, 0.05, BIG, BAKERY], ['P', 5.65, 7.8, 0.1, 3, 0.05, BIG, BAKERY], ['P', 9.2, 10.8, 0, 2.8, 0.05, DOOR], ['P', 11.4, 13.3, 0.3, 2.8, 0.05, SHOP, SMALL], ['K', 13.3, 14.7, 0.1, 3, 0.05, BIG, BAKERY], ['K', 15, 16.4, 0.1, 3, 0.05, BIG, BAKERY], ['K', 6.4, 7.6, 2.4, 3.6, 0.04, WINDOW, 0, 1, 1]],
  boxes: [
    ...[0, 2.5, 5.2, 7.8].map((u) => ['P', u, u + 0.45, -0.8, 3.05, 0, 0.2, GREEN]), ...[9.3, 12.8, 14.7, 16.36].map((u) => ['K', u, u + 0.45, -0.8, 3.05, 0, 0.2, GREEN]),
    ['K', 9.8, 12.75, 2.8, 3.05, 0, 0.22, 0xb9b7b0], ['K', 4.4, 5.3, 2.9, 3.6, 0, 0.4, 0xd6d6d0], ['K', 5.4, 6.2, 2.9, 3.6, 0, 0.4, 0xcac9c2], ['K', 4.9, 5.7, 2.2, 2.75, 0, 0.35, 0xd6d6d0], ['K', 8, 8.9, 2.9, 3.7, 0, 0.4, 0xd0d0ca],
  ],
  boards: [['P', 0, 2.55, 3.05, 3.95, 0.26, 'name', 0.12], ['P', 2.6, 8.3, 3.05, 4.05, 0.3, 'sweets', 0.12], ['K', 9.25, 16.81, 3.05, 4.05, 0.26, 'bread', 0.12], ['K', 9.8, 12.75, 0, 2.8, 0.08, 'roller'], ['K', 1.1, 3.4, 0, 2.8, 0.06, 'pale'], ['K', 5.9, 6.8, 0, 2.1, 0.06, 'pale']],
  pictures: level({ name: fascia(260, 92, 'ΣΤΡΑΤΗΣ', 0.5, 0.8, 44), sweets: fascia(570, 100, 'ΖΑΧΑΡΟΠΛΑΣΤΕΙΟ', 0.5, 0.9, 62), bread: fascia(640, 85, 'ΑΡΤΟΠΟΙΕΙΟ', 0.32, 0.5, 52), roller: [180, 170, roller('#8e8f8d', '#626462')], pale: [110, 130, roller('#c9c6ba', '#aeab9f')] }),
  glows: [['P', 4, 1.2, 3.2, 4, 2.2, 1.3]],
  street: [['clear', 'P', 3, 2, 3.5, 'stuff'], ['clear', 'P', 10, 2, 3.5, 'stuff'], ['clear', 'K', 12, 2, 4, 'stuff'], ['mulberry', 'P', 0.7, 1.75, 0.8], ['mulberry', 'P', 6.5, 1.75, 0.9], ['mulberry', 'P', 11.8, 1.75, 1]],
  cloths: [], floors: [],
};

function halal(g, w, h) { // its foot has a telephone number, which stays away
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#7c1420'), f.addColorStop(0.7, '#8d1a22'), f.addColorStop(0.86, '#6f7a2c'), f.addColorStop(1, '#4f8a2e'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  says(g, 'Gujranwala Halal Meat Store', w * 0.52, h * 0.2, w * 0.9, 'plain', h * 0.23, '#f4efe8', 800), says(g, 'Parasiou & Alkamenous', w * 0.5, h * 0.4, w * 0.4, 'plain', h * 0.1, '#e8c531');
  (g.fillStyle = '#e9e4da'), g.beginPath(), g.ellipse(w * 0.11, h * 0.68, w * 0.085, h * 0.17, 0, 0, 7), g.fill();
  for (const [x, y, c] of [[0.07, 0.62, '#b5322e'], [0.12, 0.58, '#c94a3f'], [0.15, 0.68, '#a32823'], [0.09, 0.73, '#d97b68'], [0.24, 0.74, '#dba68a'], [0.3, 0.78, '#e2b79a']]) (g.fillStyle = c), g.beginPath(), g.ellipse(w * x, h * y, w * 0.035, h * 0.09, 0.3, 0, 7), g.fill();
  const beast = (x, s, c) => { (g.fillStyle = c), g.beginPath(), g.ellipse(w * x, h * 0.68, s * 1.1, s * 0.6, 0, 0, 7), g.fill(), g.beginPath(), g.ellipse(w * x - s * 1.2, h * 0.68 - s * 0.7, s * 0.45, s * 0.32, 0.5, 0, 7), g.fill(), g.fillRect(w * x - s * 1.2, h * 0.68 - s * 0.6, s * 0.5, s * 0.7); for (const k of [-0.8, -0.45, 0.4, 0.75]) g.fillRect(w * x + s * k, h * 0.7, s * 0.16, s * 1.25); };
  beast(0.42, h * 0.16, '#ece7dc'), beast(0.54, h * 0.14, '#ddd6c8'), beast(0.63, h * 0.1, '#efeae0'), beast(0.78, h * 0.2, '#2b1a17');
  for (const x of [0.89, 0.93, 0.97]) (g.fillStyle = '#c98d7e'), g.fillRect(w * x, h * 0.34, w * 0.018, h * 0.5), (g.fillStyle = '#eadfd2'), g.fillRect(w * x + 3, h * 0.38, w * 0.005, h * 0.4);
}
function grocery(g, w, h) {
  ground(g, w, h, '#ebe7dc'), (g.strokeStyle = '#8d8a82'), (g.lineWidth = 3), g.strokeRect(1, 1, w - 2, h - 2);
  says(g, 'ΜΙΝΙ', w * 0.09, h * 0.45, w * 0.12, 'plain', h * 0.26, '#33343a'), says(g, 'ΠΑΝΤΟΠΩΛΕΙΟ', w * 0.45, h * 0.46, w * 0.54, 'plain', h * 0.5, '#c0272d', 800), says(g, 'MARKET', w * 0.86, h * 0.42, w * 0.22, 'plain', h * 0.28, '#33343a');
}
const grille = (g, w, h) => { ground(g, w, h, '#4b4238'); const r = dice(9); for (let k = 0; k < 26; k++) (g.fillStyle = ['#c9b48a', '#b8a78c', '#8a3f36', '#d8d0bd'][k % 4]), g.fillRect(w * r() * 0.9, h * r() * 0.85, w * 0.14, h * 0.14); (g.strokeStyle = '#a8323a'), (g.lineWidth = 6), g.strokeRect(w * 0.51, 3, w * 0.48, h - 6), g.strokeRect(3, 3, w * 0.46, h - 6), (g.strokeStyle = 'rgba(190,185,175,.6)'), (g.lineWidth = 1), g.beginPath(); for (let x = 0; x < w; x += 9) g.moveTo(x, 0), g.lineTo(x, h); for (let y = 0; y < h; y += 12) g.moveTo(0, y), g.lineTo(w, y); g.stroke(); };
const butcher = {
  name: 'parasiou-alkamenous butcher', at: AT, seed: 19689, levels: 8, gf: 4.5, fh: 3.05, back: 2, first: 1, sun: true, paint: 0xb9b0a0, slab: [0.24, 0xb4afa5],
  flats: { rail: 'bars', iron: 0x9b9d9c, cloth: 0xc58a44 },
  ring: [[0.8, 32.8, 1], [2.2, 5.3, 1], [33.2, 6.9, 1], [32.4, 22.2, 0], [24.9, 21.8, 2], [25.1, 18, 2], [15.4, 17.5, 2], [15.3, 19.9, 2], [12.4, 19.7, 2], [12.2, 22.9, 2], [14.8, 23, 2], [14.3, 33.5, 0]],
  frames: { K: { wall: 0 }, P: { wall: 1 }, B: { wall: 2 } },
  storeys: { 0: [[3.6, 'blind'], [10.6, 'flats'], [17.6, 'flats'], [24.6, 'flats'], [27.49, 'blind']], 1: [[3.4, 'blind'], [9.6, 'flats'], [16, 'flats'], [22, 'flats'], [27.4, 'flats'], [31, 'blind']], 2: [[0.8, 'blind'], [7.8, 'flats'], [14.8, 'flats'], [15.38, 'blind']] },
  plain: [['K', 0, 4.9, -0.8, 4.5, 0, 0xb3a994], ['K', 4.9, null, -0.8, 4.5, 0, 0x8b867c, 0.4], ['P', 0, 8.9, -0.8, 4.5, 0, 0xd3c4a2], ['P', 8.9, null, -0.8, 4.5, 0, 0xa39a88, 0.4], ['B', 0, null, -0.8, 4.5, 0, 0xcabd9f]],
  panes: [
    ['K', 1.7, 3.1, 4.7, 19.5, 0.03, WINDOW, 0, 1, 1], ['K', 25, 26.2, 4.7, 19.5, 0.03, WINDOW, 0, 1, 1],
    ['K', 5.6, 8.2, 0.1, 2.6, 0.05, BIG, SMALL], ['K', 9.2, 11.6, 0.1, 2.6, 0.05, SHOP, SMALL], ['K', 12.4, 14, 0, 2.6, 0.05, DOOR], ['K', 14.7, 17.6, 0.1, 2.6, 0.05, BIG, SMALL], ['K', 23.2, 27, 0.1, 2.8, 0.05, BIG, SMALL, 2],
    ['P', 1.2, 2.2, 5.2, 6.7, 0.04, WINDOW, 0, 1, 1], ['P', 4.6, 5.9, 0, 3, 0.05, DOOR], ['P', 13.6, 16.4, 0.1, 2.6, 0.05, BIG, SMALL], ['P', 24.2, 26.6, 0.1, 2.6, 0.05, SHOP, SMALL],
    ['B', 2, 6, 0.1, 2.8, 0.05, BIG, MARKET, 2], ['B', 9, 12, 0.1, 2.8, 0.05, BIG, SMALL],
  ],
  boxes: [
    ['K', 0, 22, 2.82, 3.02, 0, 0.7, 0xc9c5ba], ['P', 26.9, 31, 2.82, 3.02, 0, 0.7, 0xc9c5ba], ...[4.9, 8.5, 11.9, 14.3, 17.8, 22].map((u) => ['K', u, u + 0.4, -0.8, 4.45, 0, 0.25, 0x99948a]),
    ['P', 8.7, 9.1, -0.8, 4.45, 0, 0.12, 0xb7a98c], ['P', 17, 20.6, 2.5, 2.75, 0, 0.2, 0x9c2a2a], ['K', 26, 26.8, 3.65, 4.3, 0, 0.35, 0xd0d0ca],
  ],
  boards: [
    ['K', 0, 4.75, 3.04, 4.36, 0.16, 'halal', 0.05], ['P', 26.9, 31, 3.04, 4.36, 0.16, 'halal', 0.05], ['K', 0.45, 3.15, 0, 2.8, 0.06, 'roller'], ['K', 3.4, 4.7, 0, 2.8, 0.06, 'red'], ['P', 27.3, 30.6, 0, 2.5, 0.06, 'roller'], ['P', 27, 30.9, 2.5, 2.8, 0.08, 'red'],
    ['K', 18.3, 21.8, 0, 2.7, 0.06, 'roller'], ['K', 22.9, 27.2, 3, 3.5, 0.3, 'opap', 0.7], ['P', 0.15, 4.2, 2.7, 3.65, 0.12, 'grocery', 0.05], ['P', 0.3, 4.1, 0.1, 2.6, 0.06, 'grille', 0.04],
    ['P', 6.2, 8.5, 0, 2.7, 0.06, 'blue'], ['P', 9.6, 12.8, 0, 2.6, 0.06, 'green'], ['P', 13.4, 16.6, 2.8, 3.5, 0.1, 'orange', 0.05], ['P', 17, 20.6, 0, 2.5, 0.06, 'roller'], ['P', 21.2, 23.8, 0, 2.6, 0.06, 'green'], ['P', 23.9, 26.8, 2.9, 3.8, 0.1, 'orange', 0.05],
  ],
  pictures: level({
    halal: [560, 154, halal], grocery: [440, 104, grocery], grille: [330, 220, grille], roller: [200, 170, roller('#8b8d8e', '#5f6163')], blue: [140, 160, roller('#2c4f94', '#1d3768')], green: [160, 150, roller('#6d8436', '#4b5d22')], red: [60, 40, (g, w, h) => ground(g, w, h, '#8f1b22')],
    opap: [440, 52, (g, w, h) => { ground(g, w, h, '#1583bd'); const r = dice(5); for (let k = 0; k < 40; k++) (g.fillStyle = 'rgba(190,230,250,.35)'), g.fillRect(w * r(), h * r(), 9, 5); says(g, 'οπαπ', w * 0.5, h * 0.48, w * 0.4, 'plain', 34, '#ffffff', 800); }],
    orange: [300, 80, (g, w, h) => { ground(g, w, h, '#c98a45'), strokes(g, 24, 20, 250, 40, '#8f2a1f', 7); }],
  }, ['opap']),
  glows: [['K', 25, 1.3, 3, 3, 2, 1]],
  street: [['clear', 'K', 3, 2, 4, 'stuff'], ['clear', 'P', 28, 2, 4, 'stuff'], ['clear', 'P', 3, 2, 4, 'stuff'], ...[[7.4, 1], [12.7, 1.1], [17.6, 1.1], [23.2, 1], [28.4, 1]].map(([u, a]) => ['mulberry', 'P', u, 1.8, a])],
  cloths: [], floors: [],
};

function wild(g, w, h) {
  ground(g, w, h, '#8a2d38'), (g.fillStyle = 'rgba(190,190,185,.45)'); const r = dice(21); for (let k = 0; k < 40; k++) g.fillRect(w * r(), r() < 0.5 ? h * r() * 0.16 : h * (0.84 + 0.16 * r()), 22, 5);
  g.lineJoin = 'round'; // letters nobody can read, as on the shutter itself
  for (const [wide, col] of [[34, '#d5d0cb'], [26, '#1d2a2e'], [13, '#3f8f91'], [3, '#a9d2cf']]) { (g.strokeStyle = col), (g.lineWidth = wide); const q = dice(33); for (let k = 0; k < 6; k++) { const x = w * (0.1 + 0.145 * k); g.beginPath(), g.moveTo(x, h * 0.74), g.lineTo(x + 12 * q(), h * (0.26 + 0.1 * q())), g.lineTo(x + w * 0.08, h * (0.3 + 0.25 * q())), g.lineTo(x + w * 0.05, h * 0.55), g.lineTo(x + w * 0.1, h * (0.66 + 0.1 * q())), g.stroke(); } }
  (g.fillStyle = 'rgba(0,0,0,.16)'); for (let y = 3; y < h; y += 8) g.fillRect(0, y, w, 2);
}
const cooling = (g, w, h) => { ground(g, w, h, '#dfe2e3'), says(g, 'ΨΥΚΤΙΚΗ', w * 0.27, h * 0.2, w * 0.46, 'slab', h * 0.24, '#26418f', 800), says(g, 'ΕΠΙΣΚΕΥΑΣΤΙΚΗ', w * 0.74, h * 0.2, w * 0.48, 'slab', h * 0.24, '#26418f', 800), says(g, 'ΨΥΓΕΙΑ - ΠΛΥΝΤΗΡΙΑ - ΚΟΥΖΙΝΕΣ', w * 0.5, h * 0.48, w * 0.9, 'plain', h * 0.16, '#a8433c'), (g.fillStyle = '#26418f'), g.fillRect(w * 0.04, h * 0.64, w * 0.92, h * 0.2), says(g, 'ΕΠΙΣΚΕΥΕΣ - SERVICE', w * 0.5, h * 0.745, w * 0.8, 'plain', h * 0.15, '#e9ecee'); };
const iron = (g, w, h) => { ground(g, w, h, '#8fa39c'), (g.fillStyle = '#c4c6c0'), g.fillRect(0, 0, w, h * 0.36), (g.fillStyle = '#6a6d69'); for (let x = 4; x < w; x += 11) g.fillRect(x, 0, 3, h * 0.36); (g.fillStyle = '#b8bab4'), g.fillRect(0, h * 0.35, w, 6), g.fillRect(w * 0.49, h * 0.36, 6, h), g.fillRect(0, 0, 6, h), g.fillRect(w - 6, 0, 6, h); };

const STEEL = 0x8f8a83;
const grey = {
  name: 'parasiou-alkamenous grey', at: AT, seed: 21779, levels: 6, gf: 4.4, fh: 2.95, back: 0, first: 1, sun: true, paint: 0xa19a92, slab: [0.22, 0xb0aaa0],
  flats: { rail: 'bars', iron: 0xb9bbb8, cloth: 0xa88a80 },
  ring: [[18.4, -5.3, 1], [3.5, -6.4, 1], [5.2, -20.1, 0], [14.3, -19.3, 2], [14.1, -16, 2], [19.1, -15.7, 0]],
  frames: { P: { wall: 0 }, K: { wall: 1 } },
  storeys: { 0: [[4.4, 'flats'], [7.5, 'blind'], [14.5, 'flats'], [14.94, 'blind']], 1: [[2.6, 'blind'], [5.4, 'flats'], [7.9, 'blind', { tint: 0x81776d }], [10.6, 'flats'], [13.8, 'blind', { tint: 0xb4b5b6 }]] },
  plain: [['P', 0, null, -0.8, 4.4, 0, 0x5b534c], ['K', 0, 2.5, -0.8, 4.4, 0, 0xb5afa5], ['K', 2.5, null, -0.8, 4.4, 0, STEEL]],
  panes: [
    ...[0, 1, 2, 3, 4].flatMap((k) => [['K', 6, 7.6, 5.3 + 2.95 * k, 6.9 + 2.95 * k, 0.04, WINDOW, 0, 1, k + 1], ['P', 5.1, 6.8, 5.3 + 2.95 * k, 6.9 + 2.95 * k, 0.04, WINDOW, 0, 1, k + 1]]),
    ['K', 5.6, 7.8, 0, 3.7, 0.05, DOOR], ['K', 8.6, 12.8, 3.1, 4, 0.05, WINDOW, 0, 2, 1], ['P', 5.2, 6.4, 0, 2.6, 0.05, DOOR], ['P', 0.6, 4.9, 0.1, 2.8, 0.05, BIG, SMALL, 2],
  ],
  boxes: [
    // Pictures in these browns turned cream by day, so the dark fronts here and on the old house are built.
    ['P', 6.6, 8.5, 0.05, 2.7, 0, 0.05, 0x1f1c1a], ...[0, 1, 2, 3, 4, 5, 6, 7].map((k) => ['P', 6.72 + 0.23 * k, 6.77 + 0.23 * k, 0.05, 2.7, 0.05, 0.09, 0x4a4440]),
    ['P', 9.1, 11.7, 0, 2.9, 0, 0.05, 0x24211f], ['P', 9.25, 10.6, 0.15, 2.25, 0.05, 0.08, 0x9c907a], ['P', 10.8, 11.55, 0.15, 2.25, 0.05, 0.08, 0x9c907a], ['P', 12.1, 13.9, 0, 2.7, 0, 0.05, 0x2a2220], ['P', 12.75, 13.8, 0.05, 2.55, 0.05, 0.08, 0x6d1f1c],
    ['K', 5.1, 5.5, -0.8, 4.35, 0, 0.18, 0x85868a], ['K', 7.95, 8.4, -0.8, 4.35, 0, 0.18, 0x85868a], ['K', 13.05, 13.78, -0.8, 4.35, 0, 0.14, 0x9a9a98], ['K', 8.4, 13.05, 2.75, 3, 0, 0.2, 0xb1aea6],
    ['K', 2.45, 2.6, 0, 19, 0, 0.14, 0xb9b6ae], ['K', 2.65, 3.3, 3.85, 4.35, 0, 0.35, 0xd3d3cd], ['P', 0, 0.45, -0.8, 4.35, 0, 0.12, 0x8b867e], ['P', 8.6, 9, -0.8, 4.35, 0, 0.12, 0x4b4440], ['P', 14.4, 14.9, -0.8, 4.35, 0, 0.12, 0x4b4440],
  ],
  cloths: [['P', 0.2, 8.1, 3.9, 1.3, 1, 0xa8432f], ['P', 8.3, 14.6, 4.2, 1.4, 1.3, 0xb98c35], ['K', 0.1, 2.4, 3.6, 1.2, 0.5, 0xb9b3a8]],
  boards: [
    ['K', 0.25, 2.3, 0, 2.9, 0.06, 'roller'], ['K', 2.9, 5, 2.85, 3.75, 0.2, 'cooling', 0.05], ['K', 2.95, 4.95, 0.1, 2.8, 0.06, 'iron'], ['K', 8.45, 13, 0.1, 2.72, 0.07, 'wild'],
  ],
  pictures: level({ roller: [150, 180, roller('#9b9a95', '#74736f')], cooling: [250, 108, cooling], iron: [180, 220, iron], wild: [480, 276, wild] }),
  street: [['clear', 'P', 4, 2, 4, 'stuff'], ['clear', 'P', 11, 2, 4, 'stuff'], ['clear', 'K', 10, 2, 4, 'stuff'], ['mulberry', 'P', 2.5, 1.95, 0.9], ['mulberry', 'P', 7.3, 1.95, 1.1], ['mulberry', 'P', 13.3, 1.95, 1.1]],
  floors: [], glows: [],
};

/** Two louvred leaves, closed. */
const shutter = (f, u, y0, y1) => [[f, u, u + 1.05, y0, y1, 0, 0.03, 0x4a4841], ...[0.04, 0.55].flatMap((a) => [0, 1].map((k) => [f, u + a, u + a + 0.46, y0 + 0.05 + (k * (y1 - y0)) / 2, y0 - 0.04 + ((k + 1) * (y1 - y0)) / 2, 0.03, 0.06, 0x7d7b71]))];
/** A door of two leaves with panels, and panes above. */
const leaves = (f, u, wide, top, col, panel, low) => [[f, u, u + wide, 0, top, 0, 0.04, col], ...[0.08, wide / 2 + 0.04].flatMap((a) => [[0.15, 1, low], [1.12, 2, panel], [2.2, top - 0.12, 0x23211e]].map(([y0, y1, c]) => [f, u + a, u + a + wide / 2 - 0.12, y0, y1, 0.04, 0.07, c]))];
const TRIM = 0xb8ab94, TRIMP = 0xc7b08f;
/** Frame, hood and sill round a shuttered window. */
const around = (f, u, y0, y1, col) => [[f, u - 0.18, u, y0, y1, 0, 0.09, col], [f, u + 1.05, u + 1.23, y0, y1, 0, 0.09, col], [f, u - 0.18, u + 1.23, y1, y1 + 0.18, 0, 0.1, col], [f, u - 0.28, u + 1.33, y1 + 0.18, y1 + 0.32, 0, 0.24, col], [f, u - 0.24, u + 1.29, y0 - 0.14, y0, 0, 0.18, col]];
const S = [1.9, 5.75, 9.3], E = [1.5, 5.8, 9.9];
const old = {
  name: 'parasiou-alkamenous old', at: AT, seed: 21759, levels: 2, gf: 4.4, fh: 3.9, back: 0, first: 9, paint: 0xc3b6a2, slab: [0.1, TRIM], worn: 0.7,
  ring: [[-17.1, -21, 2], [-4.2, -20, 1], [-5.2, -6.9, 1], [-17.6, -7.6, 0]],
  frames: { K: { wall: 1 }, P: { wall: 2 } },
  storeys: { 0: [[12.94, 'blind']], 1: [[13.14, 'blind', { tint: 0xcfae98, worn: 0.55 }]], 2: [[12.42, 'blind', { tint: 0xbfb29f, worn: 0.55 }]] },
  plain: [['K', 0, null, -0.8, 4.4, 0, 0xd6c48f, 0.5], ['P', 0, null, 2.2, 4.4, 0, 0xb9ac97, 0.55], ['P', 0, null, -0.8, 2.2, 0, 0x8a857a, 0.5]],
  boxes: [
    ...['K', 'P'].flatMap((f) => { const long = f === 'K' ? 13.1 : 12.4, c = f === 'K' ? TRIMP : TRIM; return [[f, 0, long, 4.2, 4.42, 0, 0.16, c], [f, 0, long, 4.42, 4.56, 0, 0.3, c], [f, 0, long, 7.75, 7.95, 0, 0.14, c], [f, 0, long, 7.95, 8.15, 0, 0.34, c], [f, 0, long, 8.15, 8.34, 0, 0.5, c], [f, 0, long, 8.3, 8.95, -0.3, 0.02, 0xa3967f], ...[0.02, long - 0.66].flatMap((u) => [[f, u, u + 0.6, 4.56, 7.75, 0, 0.1, c], [f, u, u + 0.6, -0.8, 4.2, 0, 0.08, c]])]; }),
    ['K', 4.5, 4.9, 4.56, 7.75, 0, 0.1, TRIMP], ['K', 7.8, 8.2, 4.56, 7.75, 0, 0.1, TRIMP],
    ...[[4.6, 8.1, 8.95], [5.2, 7.5, 9.2], [5.8, 6.9, 9.4]].map(([a, z, y]) => ['K', a, z, y - 0.27, y, -0.25, 0.2, TRIMP]), ['P', 4.4, 8.3, 8.95, 9.4, -0.3, 0.02, 0x958872], ['P', 11.7, 12.4, 8.95, 9.6, -0.6, 0.02, 0x958872],
    ...S.flatMap((u) => around('P', u, u === 5.75 ? 4.7 : 5.2, 7.15, TRIM)), ...[S[0], S[2]].flatMap((u) => around('P', u, 1.35, 3.4, TRIM)), ...E.flatMap((u) => around('K', u, 5.2, 7.15, TRIMP)), ...[E[0], E[2]].flatMap((u) => around('K', u, 1.35, 3.4, TRIMP)),
    ...S.flatMap((u) => shutter('P', u, u === 5.75 ? 4.7 : 5.2, 7.15)), ...[S[0], S[2]].flatMap((u) => shutter('P', u, 1.35, 3.4)), ...E.flatMap((u) => shutter('K', u, 5.2, 7.15)), ...[E[0], E[2]].flatMap((u) => shutter('K', u, 1.35, 3.4)),
    ...leaves('P', 5.55, 1.4, 3.25, 0x4c443c, 0x5f564c, 0x5f564c), ...leaves('K', 5.65, 1.35, 3.2, 0x5a5449, 0xb5b3aa, 0xb5b3aa),
    ['P', 5.3, 5.55, -0.8, 3.25, 0, 0.14, TRIM], ['P', 6.95, 7.2, -0.8, 3.25, 0, 0.14, TRIM], ['P', 5.1, 7.4, 3.25, 3.42, 0, 0.35, TRIM], ['P', 5.45, 7.05, 3.42, 3.58, 0, 0.28, TRIM], ['P', 5.85, 6.65, 3.58, 3.74, 0, 0.22, TRIM],
    ['P', 5, 7.5, 4.4, 4.62, 0, 0.95, 0x9d917d], ['P', 5.2, 5.4, 4.0, 4.4, 0, 0.6, TRIM], ['P', 7.1, 7.3, 4.0, 4.4, 0, 0.6, TRIM],
    ['K', 5.45, 5.65, -0.8, 3.2, 0, 0.12, TRIMP], ['K', 7, 7.2, -0.8, 3.2, 0, 0.12, TRIMP], ['K', 5.3, 7.35, 3.2, 3.4, 0, 0.3, TRIMP], ['K', 0.12, 1.1, 0.1, 1.45, 0, 0.35, 0x353a37],
  ],
  rails: [['P', 5.05, 7.45, 4.62, 0.95, 0.88, 'ornate', 0x35322e]],
  boards: [], pictures: {},
  street: [['clear', 'P', 3, 2, 4, 'stuff'], ['clear', 'P', 9.5, 2, 4, 'stuff'], ['clear', 'K', 3, 2, 4, 'stuff'], ['clear', 'K', 9.5, 2, 4, 'stuff'], ['mulberry', 'P', 11.1, 2.3, 0.9], ['mulberry', 'P', 4, 2.3, 0.9], ['orange', 'K', 4.3, 2, 1.1], ['orange', 'K', 8.6, 2, 1.4]],
  panes: [], cloths: [], floors: [], glows: [],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '14_18': { 29394: cakes, 19689: butcher, 21779: grey, 21759: old } };
