// Πριγκηποννήσων with Ευελπίδων. Measured on Mapillary 547232460329549, 683568479377034 and 337301278518706 (February 2022), 841106203550225, 511282197490570 and 155261260466559 (August 2022).
// The map draws the corner house as two storeys and the white one as six: the photos show eight and three.
import { BIG, DOOR, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [965, -2348];
const CREAM = 0xe2cda8, BAND = 0xe9dfcc, IRON = 0x40292a;

const lattice = (g, x, y, w, h, step, col) => { g.save(), g.beginPath(), g.rect(x, y, w, h), g.clip(), (g.strokeStyle = col), (g.lineWidth = 1.5), g.beginPath(); for (let k = -h; k < w + h; k += step) g.moveTo(x + k, y), g.lineTo(x + k + h * 0.6, y + h), g.moveTo(x + k + h * 0.6, y), g.lineTo(x + k, y + h); g.stroke(), g.restore(); };
const bars = (g, x, y, w, h, n, col) => { (g.fillStyle = col); for (let k = 0; k <= n; k++) g.fillRect(x + (w * k) / n - 1.5, y, 3, h); g.fillRect(x, y, w, 4), g.fillRect(x, y + h - 5, w, 4); };
const scrawl = (g, x, y, w, h, n, col) => { (g.strokeStyle = col), (g.lineWidth = h * 0.2), g.beginPath(); for (let k = 0; k < n; k++) { const a = x + (w * k) / n, b = (w / n) * 0.7; g.moveTo(a, y + h), g.lineTo(a, y + (k % 3) * h * 0.2), g.lineTo(a + b, y + h * (k % 2 ? 0.9 : 0.2)); } g.stroke(); };

function grooves(g, w, h) { ground(g, w, h, '#d59c86'); for (let y = 0; y < h; y += h / 19) (g.fillStyle = '#9d6759'), g.fillRect(0, y, w, 2); }
function brick(g, w, h) { ground(g, w, h, '#a88468'); for (let y = 0, r = 0; y < h; y += 6, r++) { (g.fillStyle = '#7d5d49'), g.fillRect(0, y, w, 1.5); for (let x = (r % 2) * 11; x < w; x += 22) (g.fillStyle = (x + r * 7) % 5 < 2 ? '#94705a' : '#b8947a'), g.fillRect(x, y + 1.5, 20, 4.5); } }
const parking = (back, scribble) => (g, w, h) => {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, back), f.addColorStop(1, '#5a4740'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  if (scribble) return scrawl(g, w * 0.25, h * 0.3, w * 0.5, h * 0.16, 4, '#2f5a48');
  (g.fillStyle = '#34363b'), g.beginPath(), g.ellipse(w * 0.5, h * 0.6, w * 0.36, h * 0.2, 0, Math.PI, 0), g.fill(), g.fillRect(w * 0.08, h * 0.6, w * 0.84, h * 0.16), (g.fillStyle = '#59616a'), g.fillRect(w * 0.28, h * 0.48, w * 0.44, h * 0.1);
};
function garage(g, w, h) {
  ground(g, w, h, '#dfcda9'); (g.fillStyle = '#a99675'); for (let k = 0; k <= 5; k++) g.fillRect(0, (h * k) / 5 - 1, w, 2); g.fillRect(0, 0, 8, h);
  (g.strokeStyle = '#a3262c'), (g.lineWidth = 4), g.beginPath(), g.arc(w * 0.46, h * 0.36, 9, 0, 7), g.stroke();
  ['ΕΝΟΙΚΙΑΖΟΝΤΑΙ', 'ΘΕΣΕΙΣ', 'ΣΤΑΘΜΕΥΣΗΣ'].forEach((t, k) => says(g, t, w * 0.46, h * (0.52 + 0.08 * k), w * 0.34, 'plain', h * 0.065, '#b0353a'));
}

const corner = {
  name: 'prigkiponnison-eyelpidon pink', at: AT, seed: 14321, levels: 8, gf: 3, fh: 2.9, back: 2, first: 2, sun: true, paint: CREAM, slab: [0.45, BAND],
  flats: { rail: 'bars', iron: IRON, cloth: 0xd6cab2, stripes: false },
  ring: [[-17, -29.9, 2], [-9.5, -36.4, 1], [-4.4, -30.9, 1], [-13.3, -22.3, 0]],
  frames: { C: { wall: 1 }, S: { wall: 2 } },
  storeys: { 1: [[3.4, 'blind'], [7.5, 'flats']], 2: [[9.9, 'flats'], [12.37, 'blind']] },
  plain: [['S', 0, null, -0.8, 3, 0, CREAM], ['C', 0, null, -0.8, 3, 0, CREAM]],
  panes: [['S', 6.9, 8.3, 3.05, 5.3, 0.05, BIG, SMALL], ['S', 2.4, 3.8, 3.05, 5.3, 0.05, BIG, SMALL], ['C', 4.4, 6.4, 3.05, 5.3, 0.05, BIG, SMALL]],
  boxes: [
    ['S', 0, 9.9, 2.55, 3.1, 0, 0.14, BAND], ['C', 3.4, 7.5, 2.55, 3.1, 0, 0.14, BAND], ['S', 0.9, 1.5, 0.6, 2, 0, 0.14, 0xd9d6cc],
    ['S', 10.6, 11.4, 3.5, 5.1, 0.02, 0.06, 0x9a8468], ['C', 1.2, 2.7, 3.5, 5.1, 0.02, 0.06, 0x9a8468], ['S', 10.6, 11.4, 6.3, 8, 0.02, 0.07, 0xd2c4a8], ['C', 1.2, 2.7, 6.3, 8, 0.02, 0.07, 0xd2c4a8],
    // the garage and the low wall between this house and the next, which the map counts to this one
    ['C', 7.5, 11.1, -0.8, 3.1, -5, -0.05, 0xa08a80],
    ...[14.6, 17.5, 20.4].flatMap((y) => [['S', 9.9, 11, y - 0.3, y + 0.5, 0, 1.2, BAND], ['C', 1.4, 3.4, y - 0.3, y + 0.5, 0, 1.2, BAND]]),
  ],
  rounds: [14.6, 17.5, 20.4].map((y) => ['S', 11, -1.4, 2.6, y - 0.3, y + 0.5, BAND, 0, 90]),
  rails: [['S', 5.2, 9.8, 3.1, 0.95, 0.16, 'bars', IRON], ['S', 0.1, 4.4, 3.1, 0.95, 0.16, 'bars', IRON], ['C', 3.5, 7.4, 3.1, 0.95, 0.16, 'bars', IRON], ['S', 10.6, 11.4, 3.5, 0.8, 0.1, 'bars', IRON], ['C', 1.2, 2.7, 3.5, 0.8, 0.1, 'bars', IRON]],
  cloths: [['S', 0.4, 9.5, 11.5, 1.2, 0.4, 0xd6cab2], ['S', 3.5, 9.5, 14.2, 1.3, 0.4, 0xd6cab2], ['C', 3.7, 7.3, 11.5, 1.2, 0.4, 0xd6cab2]],
  boards: [
    ['S', 9.92, 12.35, 3, 14.3, 0.02, 'grooves'], ['C', 0.02, 3.38, 3, 14.3, 0.02, 'grooves'], ['S', 9.92, 12.35, 0, 2.95, 0.03, 'brick'], ['C', 0.02, 3.38, 0, 2.95, 0.03, 'brick'],
    ['S', 2.95, 4.3, 0, 2.5, 0.04, 'bay'], ['S', 5.35, 7.35, 0, 2.5, 0.04, 'dark'], ['S', 7.5, 9.75, 0, 2.5, 0.05, 'garage'], ['C', 3.7, 7.1, 0, 2.5, 0.04, 'dark'], ['S', 9.1, 9.8, 2.6, 3.05, 0.2, 'moto', 0.1],
  ],
  pictures: { grooves: [90, 420, grooves], brick: [250, 220, brick], bay: [110, 200, parking('#8f7a62', true)], dark: [170, 200, parking('#1c1917')], garage: [270, 290, garage], moto: plate(100, 64, '#e9e4dc', [['ΜΟΤΟ', 0.3, 'plain', 26, '#b3242c'], ['PARKING', 0.68, 'plain', 20, '#b3242c']]) },
  street: [['clear', 'S', 11.8, 16, 2.5, 'tree'], ['mulberry', 'S', 13, 18.2, 1], ['mulberry', 'S', 6.2, 17.6, 1], ['bush', 'S', 10.9, 19.3, 1.2],
    ['bush', 'S', -15.5, 20.2, 0.8], ['bush', 'S', -12.3, 21.8, 0.8], ['bush', 'S', -10.6, 22.5, 0.8], ['bush', 'S', -9.0, 23.3, 0.8], ['bush', 'S', -7.3, 24.0, 0.8], ['bush', 'S', -4.1, 25.6, 0.8], ['bush', 'S', -2.4, 26.3, 0.8]],
};

const mesh = (panel, back) => (g, w, h) => { ground(g, w, h, back); if (panel) (g.fillStyle = panel), g.fillRect(w * 0.06, h * 0.42, w * 0.88, h * 0.32); (g.fillStyle = '#c4c5bd'), g.fillRect(0, 0, w, h * 0.2), lattice(g, 0, h * 0.2, w, h * 0.8, 11, '#8a7478'); };
function shutter(g, w, h) { ground(g, w, h, '#85868a'); (g.fillStyle = '#5f6064'); for (let y = h * 0.27; y < h; y += 7) g.fillRect(0, y, w, 2); (g.fillStyle = '#c9c8b8'), g.fillRect(0, 0, w, h * 0.25), lattice(g, 0, h * 0.27, w, h * 0.73, 12, '#a9a3a6'), (g.fillStyle = '#6b3038'), g.fillRect(0, h * 0.25, w, 4); }
const beige = {
  name: 'prigkiponnison-eyelpidon beige', at: AT, seed: 14322, levels: 6, gf: 4.4, fh: 3.1, back: 1, first: 1, sun: true, paint: 0xccb397, slab: [0.2, 0xc9c0b0],
  flats: { rail: 'bars', iron: 0xc2beb5, cloth: 0x1f7a5c, stripes: false },
  ring: [[-27.7, -24.9, 0], [-30.1, -27.3, 2], [-19.3, -32.7, 0], [-13.3, -22.3, 1], [-23.8, -17, 0]],
  frames: { B: { wall: 3 } },
  storeys: { 3: [[2.7, 'blind'], [11.3, 'flats'], [11.76, 'blind']] },
  plain: [['B', 0, 8, -0.8, 4.4, 0, 0x8f9296], ['B', 8, null, -0.8, 4.4, 0, 0xdccba4]],
  panes: [['B', 8.5, 10, 0.2, 2.7, 0.05, DOOR], ...[0, 1, 2, 3].map((k) => ['B', 0.8, 2.1, 4.4 + 3.1 * k, 7.45 + 3.1 * k, 0.04, WINDOW, 0, 1, k + 1])],
  boxes: [['B', 8.3, 10.2, -0.8, 0.18, 0, 0.35, 0xb9b5ab], ['B', 10.4, 10.75, 0.5, 2.3, 0, 0.16, 0xcfd0cb], ['B', 11.3, 11.74, -0.8, 4.4, 0, 0.12, 0xd8c8a4], ['B', 7.35, 7.9, 1.2, 1.75, 0, 0.1, 0xa9acae]],
  rails: [['B', 0.1, 11.6, 16.8, 1, 0.9, 'bars', 0xc2beb5]],
  cloths: [0, 1, 2, 3].map((k) => ['B', 2.9, k % 2 ? 11.1 : 7.2, 7.3 + 3.1 * k, 1.1, 0.5, 0x1f7a5c]),
  boards: [['B', 0.1, 1.3, 0.3, 3.2, 0.05, 'mesh'], ['B', 1.8, 4.3, 0.3, 3.2, 0.05, 'mesh2'], ['B', 4.8, 7.2, 0, 3.2, 0.05, 'shutter'], ['B', 3.4, 7.9, 3.3, 3.8, 0.08, 'blue']],
  pictures: { mesh: [130, 300, mesh('#33446e', '#363c46')], mesh2: [260, 300, mesh('#8fa39f', '#3b4149')], shutter: [250, 330, shutter], blue: [300, 34, (g, w, h) => { ground(g, w, h, '#2f4f8c'), scrawl(g, w * 0.2, h * 0.3, w * 0.6, h * 0.4, 14, '#b9c6dc'); }] },
  street: [['mulberry', 'B', 2.1, 1.65, 1], ['bollard', 'B', 0.4, 2.3], ['bollard', 'B', 8, 2.3], ['bollard', 'B', 10.9, 2.3]],
};

function phones(g, w, h) {
  ground(g, w, h, '#d9d9d5'); (g.fillStyle = '#f0f1ee'), g.fillRect(w * 0.03, h * 0.02, w * 0.94, h * 0.29);
  // the name is half behind leaves in every photo, so it stays unreadable
  (g.strokeStyle = '#3fa9b8'), (g.lineWidth = 5), g.strokeRect(w * 0.08, h * 0.05, w * 0.07, h * 0.1), scrawl(g, w * 0.2, h * 0.06, w * 0.62, h * 0.08, 8, '#3fa9b8');
  says(g, '• ΚΙΝΗΤΑ ΤΗΛΕΦΩΝΑ • LAPTOP • TABLET', w / 2, h * 0.2, w * 0.86, 'plain', h * 0.045, '#3c4144'), says(g, '• ΑΞΕΣΟΥΑΡ • ΕΠΙΣΚΕΥΕΣ - SERVICE', w / 2, h * 0.265, w * 0.86, 'plain', h * 0.045, '#3c4144');
  (g.fillStyle = '#2b3036'), g.fillRect(w * 0.07, h * 0.34, w * 0.86, h * 0.56); for (let k = 0; k < 18; k++) (g.fillStyle = ['#4f86a8', '#c9c5bb', '#7a4f86', '#35506b'][k % 4]), g.fillRect(w * (0.1 + 0.045 * k), h * (0.7 + 0.05 * (k % 3)), w * 0.035, h * 0.05);
  bars(g, w * 0.07, h * 0.45, w * 0.86, h * 0.44, 17, '#c8c9c6'), (g.fillStyle = '#d9d9d5'), g.fillRect(w * 0.62, h * 0.34, 7, h * 0.6);
}
function engineers(g, w, h) {
  ground(g, w, h, '#d4d4cf'); (g.fillStyle = '#3a4046'), g.fillRect(w * 0.05, 0, w * 0.9, h * 0.16), (g.fillStyle = '#ecedea'), g.fillRect(w * 0.02, h * 0.17, w * 0.96, h * 0.22);
  scrawl(g, w * 0.07, h * 0.2, w * 0.05, h * 0.05, 1, '#33383c'), says(g, 'group', w * 0.28, h * 0.22, w * 0.3, 'plain', h * 0.085, '#33383c', 800), says(g, 'ΠΟΛΙΤΙΚΟΙ ΜΗΧΑΝΙΚΟΙ', w * 0.29, h * 0.31, w * 0.48, 'plain', h * 0.045, '#33383c');
  (g.fillStyle = '#8b8f90'), g.fillRect(w * 0.56, h * 0.19, 2, h * 0.17), says(g, 'ΜΕΛΕΤΕΣ', w * 0.77, h * 0.23, w * 0.36, 'plain', h * 0.055, '#33383c'), says(g, 'ΚΑΤΑΣΚΕΥΕΣ', w * 0.77, h * 0.32, w * 0.38, 'plain', h * 0.055, '#33383c');
  (g.fillStyle = '#31373c'), g.fillRect(w * 0.06, h * 0.42, w * 0.88, h * 0.5), bars(g, w * 0.06, h * 0.45, w * 0.88, h * 0.45, 16, '#d3d4d1');
}
function black(g, w, h) { ground(g, w, h, '#1d1e20'); lattice(g, 0, h * 0.14, w, h * 0.86, 13, '#5b5a58'); (g.fillStyle = '#111213'), g.fillRect(0, 0, w, h * 0.14); for (const x of [0, 0.49, 0.97]) g.fillRect(w * x, 0, w * 0.03, h); (g.fillStyle = '#e4e3dd'), g.fillRect(w * 0.42, h * 0.45, 13, 17); }
function gate(g, w, h) { ground(g, w, h, '#a5a7a8'); (g.fillStyle = '#85888a'), g.fillRect(w * 0.08, h * 0.06, w * 0.54, h * 0.94), (g.fillStyle = '#9b9d9d'), g.fillRect(w * 0.11, h * 0.09, w * 0.48, h * 0.91), (g.fillStyle = '#4c4f51'), g.fillRect(w * 0.68, h * 0.06, w * 0.25, h * 0.94), lattice(g, w * 0.68, h * 0.06, w * 0.25, h * 0.94, 10, '#a9abab'); }
function grille(g, w, h) { ground(g, w, h, '#8f9296'); (g.fillStyle = '#2a2326'), g.fillRect(w * 0.12, 0, w * 0.72, h), bars(g, w * 0.14, 2, w * 0.68, h - 4, 9, '#6b4a4a'); for (const y of [0.25, 0.5, 0.75]) (g.fillStyle = '#6b4a4a'), g.fillRect(w * 0.12, h * y, w * 0.72, 4); }
function leaves(g, w, h) { ground(g, w, h, '#5b302c'); (g.fillStyle = '#41201e'); for (let y = 4; y < h; y += 6) g.fillRect(4, y, w - 8, 2); g.fillRect(w / 2 - 2, 0, 4, h); }

const WALL = 0xdcd9cd;
const white = {
  name: 'prigkiponnison-eyelpidon white', at: AT, seed: 14323, levels: 3, gf: 3.6, fh: 3.1, back: 0, first: 1, sun: true, paint: WALL, slab: [0.22, 0xcfccc2], worn: 0.25,
  flats: { rail: 'bars', iron: 0xb5afa8, cloth: false },
  ring: [[-39.4, -18.9, 0], [-41.6, -21.6, 2], [-38.9, -23.2, 2], [-39.6, -25, 2], [-31.6, -28.9, 0], [-27.7, -24.9, 0], [-23.8, -17, 1], [-35.5, -10.7, 0]],
  frames: { F: { wall: 6 } },
  storeys: { 6: [[7.9, 'blind'], [12.7, 'flats'], [13.29, 'blind']] },
  plain: [['F', 0, 11.4, -0.8, 3.6, 0, 0xcfcdc4], ['F', 11.4, null, -0.8, 3.6, 0, 0x8f9296]],
  panes: [],
  boxes: [['F', 0, 7.9, 3.42, 3.62, 0, 0.6, 0xcfccc2], ['F', 0, 7.9, 6.52, 6.72, 0, 0.6, 0xcfccc2], ['F', 0, 12.9, 9.6, 9.85, 0, 1.05, 0xcfccc2], ['F', 0.05, 0.6, 2.75, 3.3, 0, 0.35, 0xd5d6d2]],
  rails: [...[3.62, 6.72].flatMap((y) => [['F', 1, 3.2, y, 0.95, 0.55, 'bars', 0xb5afa8], ['F', 4.6, 6.8, y, 0.95, 0.55, 'bars', 0xb5afa8]]), ['F', 0.1, 12.8, 9.85, 1, 1, 'bars', 0xb5b4ae]],
  boards: [['F', 0.05, 2.9, 0, 3.2, 0.05, 'phones', 0.12], ['F', 3, 6.7, 0, 3.1, 0.05, 'black'], ['F', 6.85, 9.5, 0, 3.4, 0.05, 'engineers', 0.1], ['F', 9.65, 11.35, 0, 2.7, 0.05, 'gate'], ['F', 11.45, 13.2, 0, 2.9, 0.05, 'grille'],
    ...[3.62, 6.72].flatMap((y) => [['F', 1.3, 2.9, y, y + 2.3, 0.04, 'leaves'], ['F', 4.9, 6.5, y, y + 2.3, 0.04, 'leaves']])],
  pictures: { phones: [340, 380, phones], black: [330, 280, black], engineers: [320, 400, engineers], gate: [170, 260, gate], grille: [170, 280, grille], leaves: [80, 115, leaves] },
  street: [['clear', 'F', 11.2, 1.6, 1.5, 'tree'], ['mulberry', 'F', 4.2, 1.65, 1], ['mulberry', 'F', 11.2, 1.65, 1], ['scooter', 'F', 0.6, 1.3, 90], ['scooter', 'F', 2.6, 1.3, 90], ['bollard', 'F', 1.6, 2.3], ['bollard', 'F', 5.8, 2.3], ['bollard', 'F', 8.4, 2.3]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '21_17': { 14321: corner, 14322: beige, 14323: white } };
