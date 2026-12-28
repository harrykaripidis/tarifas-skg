// Παρασίου with Αλκιβιάδου near Αττικής. Measured on Mapillary 1201279590455691, 3392036454453671, 520224266603480 and 1059210548102841 (August 2022), and on 393292135984130, 1052852585579488, 318358343757826,
// 568462704506204, 673128870656676, 1385397351934500, 544187377321088 and 1140894090081051 (April 2022), when the bare trees showed more.
// The photographs stand some metres off their true places, so the parts of a front are measured from corner to corner of the house and stretched to the wall of the map.
import { BIG, DOOR, MARKET, OFFICE, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [-748, -2211];
const roller = (col, dark) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2.5); };
const louvre = (g, w, h) => { ground(g, w, h, '#3c423f'); for (let x = 2; x < w; x += 9) (g.fillStyle = '#8d948c'), g.fillRect(x, 0, 4, h); (g.fillStyle = '#6d726c'), g.fillRect(0, 0, w, 4), g.fillRect(0, h - 5, w, 5); };
const lattice = (g, w, h) => {
  ground(g, w, h, '#23282a'); (g.fillStyle = 'rgba(170,185,185,.25)'), g.fillRect(w * 0.55, 0, w * 0.3, h); (g.strokeStyle = '#b4b3ab'), (g.lineWidth = 1.8), g.beginPath();
  for (let x = -h; x < w + h; x += 13) g.moveTo(x, 0), g.lineTo(x + h * 0.7, h), g.moveTo(x, 0), g.lineTo(x - h * 0.7, h); g.stroke(); (g.strokeStyle = '#c9c8c2'), (g.lineWidth = 7), g.strokeRect(0, 0, w, h);
};
const scrawl = (back, ink, big) => (g, w, h) => {
  ground(g, w, h, back); (g.strokeStyle = ink), (g.lineWidth = big), (g.lineJoin = 'round'); let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let k = 0; k < 7; k++) { g.beginPath(), g.moveTo(w * (0.06 + 0.13 * k), h * (0.25 + 0.2 * r())); for (let n = 0; n < 4; n++) g.lineTo(w * (0.06 + 0.13 * k + 0.1 * r()), h * (0.2 + 0.62 * r())); g.stroke(); }
};
const shutters = (g, w, h) => { ground(g, w, h, '#a08c66'); (g.fillStyle = '#542f22'), g.fillRect(w * 0.06, h * 0.03, w * 0.88, h * 0.94), (g.fillStyle = '#4c281b'); for (let y = h * 0.06; y < h * 0.95; y += 6) g.fillRect(w * 0.1, y, w * 0.8, 2); g.fillRect(w * 0.49, h * 0.03, 3, h * 0.94); };
const grille = (g, w, h) => { ground(g, w, h, '#2c2a27'); (g.fillStyle = '#d8d4c8'); for (let x = 3; x < w; x += 11) g.fillRect(x, 0, 3, h); g.fillRect(0, 0, w, 4), g.fillRect(0, h * 0.5, w, 4), g.fillRect(0, h - 4, w, 4); };
const street = (name) => plate(120, 66, '#1d3f86', [['ΟΔΟΣ', 0.27, 'plain', 16, '#eef1f5'], [name, 0.64, 'plain', 21, '#eef1f5']]);

function grocerSign(g, w, h) {
  ground(g, w, h, '#1b8fa3'), (g.fillStyle = '#0f6f86'), g.fillRect(0, h * 0.86, w, h * 0.14);
  says(g, 'OBAIDUR &', w * 0.24, h * 0.28, w * 0.4, 'plain', h * 0.38, '#f4f6f4', 800), says(g, 'ADRIAN', w * 0.24, h * 0.66, w * 0.4, 'plain', h * 0.38, '#f4f6f4', 800);
  says(g, 'ΠΑΝΤΟΠΩΛΕΙΟ', w * 0.72, h * 0.46, w * 0.5, 'plain', h * 0.56, '#f2e04a', 800);
}
const GLASS = (g, w, h) => { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#5f706c'), f.addColorStop(1, '#2c3534'), (g.fillStyle = f), g.fillRect(0, 0, w, h); };
const curtain = (g, x, y, w, h) => { (g.fillStyle = '#93a59a'), g.fillRect(x, y, w, h), (g.fillStyle = 'rgba(50,70,64,.35)'); for (let k = x; k < x + w; k += 12) g.fillRect(k, y, 5, h); };
function plane(g, x, y, s) {
  g.save(), g.translate(x, y), g.rotate(-0.42), (g.fillStyle = '#eceff0'), g.beginPath(), g.ellipse(0, 0, s, s * 0.13, 0, 0, 7), g.fill();
  (g.fillStyle = '#b9c2c8'), g.beginPath(), g.moveTo(s * 0.15, 0), g.lineTo(-s * 0.35, s * 0.5), g.lineTo(-s * 0.15, s * 0.5), g.lineTo(s * 0.4, 0), g.fill();
  (g.fillStyle = '#b3323a'), g.beginPath(), g.moveTo(-s * 0.95, 0), g.lineTo(-s * 1.05, -s * 0.42), g.lineTo(-s * 0.85, -s * 0.42), g.lineTo(-s * 0.55, -s * 0.05), g.fill(), g.restore();
}
function travelFront(g, w, h) {
  GLASS(g, w, h); says(g, 'HAROUN', w * 0.5, h * 0.33, w * 0.86, 'slab', h * 0.13, '#5fa3b4');
  ['Tourism travel', 'and', 'tourist services'].forEach((t, k) => says(g, t, w * 0.5, h * (0.48 + 0.07 * k), w * 0.8, 'plain', h * 0.05, '#eef1ee'));
  plane(g, w * 0.5, h * 0.8, w * 0.32), (g.fillStyle = '#e8e8e3'), g.fillRect(0, 0, 6, h), g.fillRect(w - 6, 0, 6, h), g.fillRect(0, h - 8, w, 8);
}
function travelSide(g, w, h) {
  GLASS(g, w, h), curtain(g, w * 0.08, h * 0.36, w * 0.84, h * 0.6); (g.fillStyle = '#c4cbc4'), g.fillRect(0, h * 0.24, w, h * 0.1), (g.fillStyle = '#2f6d5d'), g.fillRect(w * 0.32, 0, w * 0.32, h * 0.18);
  plane(g, w * 0.26, h * 0.56, w * 0.2), says(g, 'للسفر والسياحة', w * 0.72, h * 0.63, w * 0.42, 'plain', h * 0.075, '#f0f3f0');
  (g.fillStyle = '#3f87a4'), g.fillRect(w * 0.45, h * 0.76, w * 0.5, h * 0.2), (g.fillStyle = '#eef0ee'), g.beginPath(), g.moveTo(w * 0.52, h * 0.85), g.lineTo(w * 0.9, h * 0.85), g.lineTo(w * 0.85, h * 0.91), g.lineTo(w * 0.56, h * 0.91), g.fill(), g.fillRect(w * 0.59, h * 0.8, w * 0.22, h * 0.05);
  (g.fillStyle = '#e8e8e3'), g.fillRect(0, 0, w, 6), g.fillRect(0, h - 8, w, 8), g.fillRect(0, 0, 6, h), g.fillRect(w - 6, 0, 6, h);
}
function travelMiddle(g, w, h) {
  GLASS(g, w, h), curtain(g, w * 0.06, h * 0.45, w * 0.88, h * 0.52); says(g, 'مكتب', w * 0.5, h * 0.2, w * 0.5, 'plain', h * 0.09, '#dfe6e2'), says(g, 'هارون', w * 0.5, h * 0.35, w * 0.7, 'plain', h * 0.15, '#5fa3b4');
  (g.fillStyle = '#e8e8e3'), g.fillRect(0, 0, 6, h), g.fillRect(w - 6, 0, 6, h), g.fillRect(0, h - 8, w, 8);
}
const hair = (g, w, h) => { ground(g, w, h, '#17171a'), says(g, "Mary's Hair Salon", w * 0.46, h * 0.46, w * 0.78, 'brush', h * 0.34, '#eceae6'); (g.strokeStyle = '#eceae6'), (g.lineWidth = 4), g.beginPath(), g.moveTo(w * 0.07, h * 0.74), g.quadraticCurveTo(w * 0.5, h * 0.9, w * 0.93, h * 0.44), g.stroke(); };
const upright = (g, w, h) => { ground(g, w, h, '#17171a'); [...'ΚΟΜΜΩΤΗΡΙΟ'].forEach((c, k) => says(g, c, w / 2, h * (0.07 + 0.095 * k), w * 0.8, 'plain', h * 0.085, '#e8e6e0')); };
const IVORY = '#d8d0bd';
const cleaner = (g, w, h) => { ground(g, w, h, IVORY), says(g, 'ΣΤΕΓΝΟΚΑΘΑΡΙΣΤΗΡΙΟ', w / 2, h * 0.2, w * 0.86, 'slab', h * 0.15, '#4a3f38'), says(g, 'KING', w / 2, h * 0.5, w * 0.6, 'slab', h * 0.38, '#3b2f2c', 800), says(g, 'DRY CLEANING', w / 2, h * 0.8, w * 0.6, 'plain', h * 0.12, '#8c3f38'); };
const butcher = (cow) => (g, w, h) => {
  ground(g, w, h, IVORY); const x = w * (cow ? 0.6 : 0.5);
  says(g, 'ΚΡΕΟΠΩΛΕΙΟ', x, h * 0.3, w * 0.7, 'slab', h * 0.33, '#a3262b', 800), says(g, 'εκλεκτά ντόπια κρέατα', x, h * 0.58, w * 0.62, 'plain', h * 0.14, '#a3262b');
  (g.fillStyle = '#26408f'), g.fillRect(0, h * 0.76, w, h * 0.24), says(g, 'ΠΑΡΑΣΙΟΥ 9', w * 0.5, h * 0.89, w * 0.4, 'plain', h * 0.15, '#f0f1f4');
  if (cow) (g.fillStyle = '#3a3532'), g.beginPath(), g.moveTo(w * 0.05, h * 0.32), g.quadraticCurveTo(w * 0.1, h * 0.14, w * 0.16, h * 0.24), g.lineTo(w * 0.22, h * 0.52), g.lineTo(w * 0.18, h * 0.62), g.lineTo(w * 0.12, h * 0.48), g.lineTo(w * 0.06, h * 0.6), g.fill();
};
const oldLetters = (g, w, h) => { ground(g, w, h, '#a8a69c'); (g.fillStyle = '#356f86'); for (let k = 0; k < 15; k++) if (k % 6 !== 1) g.fillRect(w * (0.04 + 0.062 * k), h * 0.24, w * 0.014, h * 0.52), g.fillRect(w * (0.04 + 0.062 * k), h * (k % 2 ? 0.24 : 0.62), w * 0.042, h * 0.14); };
const salon = (g, w, h) => { ground(g, w, h, '#8d1f4a'), (g.fillStyle = '#e9dfe2'), g.fillRect(0, 0, w, h * 0.12), says(g, 'Hair', w * 0.55, h * 0.45, w * 0.7, 'brush', h * 0.4, '#f3e9ec'), (g.fillStyle = '#d9a9b9'), g.fillRect(w * 0.2, h * 0.75, w * 0.6, h * 0.06); };

const ROSE = 0xb58a83, STONE = 0xb7ab96, OCHRE = 0xb59a6d;
const bays4 = [[0.5, 3.4], [3.9, 7.1], [7.6, 9.6]], bays5 = [[12.4, 15.6], [16.2, 18.9], [19.6, 23.2]];
const grocer = {
  name: 'parasiou-alkiviadou grocer', at: AT, seed: 17169, levels: 6, gf: 5, fh: 3, back: 0, first: 1, paint: 0xc6b596, slab: [0.28, ROSE],
  ring: [[-19.2, 17.4, 2], [-16.5, 17.5, 2], [-16.3, 13.8, 0], [-33.3, 13, 0], [-32.8, 2.9, 1], [-4.1, 4.4, 1], [-5.3, 28.2, 1], [-19.7, 27.4, 0]],
  frames: { P: { wall: 4 }, L: { wall: 5 }, S: { wall: 6 } }, worn: 0.3, flats: { rail: 'bars', iron: 0xb9aca4, cloth: 0x2f7d68 },
  storeys: { 4: [[5, 'flats'], [8.2, 'blind'], [14.2, 'flats'], [16.2, 'blind'], [22.4, 'flats', { cloth: 0xb9703c }], [28.74, 'flats', { cloth: 0xb9703c }]], 5: [[6, 'flats'], [12, 'flats'], [18, 'flats'], [23.83, 'flats']], 6: [[7.2, 'flats'], [14.38, 'flats']] },
  plain: [['P', 0, 12.4, -0.8, 5, 0, STONE], ['P', 12.4, null, -0.8, 5, 0, 0xa48d6b], ['L', 0, 7.5, -0.8, 5, 0, OCHRE], ['L', 7.5, null, -0.8, 5, 0, STONE], ['S', 0, null, -0.8, 5, 0, 0xa07f58]],
  panes: [...bays4.map(([a, b]) => ['P', a, b, 0.1, 2.95, 0.05, SHOP, MARKET]), ...bays5.map(([a, b]) => ['L', a, b, 0.1, 2.95, 0.05, SHOP, MARKET]), ['L', 8.6, 10.8, 0, 2.7, 0.06, DOOR],
    ...[0, 1, 2, 3, 4].map((k) => ['P', 5.9, 7.3, 5.9 + 3 * k, 7.4 + 3 * k, 0.04, WINDOW, 0, 1, k + 1])],
  boxes: [
    ...[0, 3.42, 7.12, 9.65, 12].map((u) => ['P', u, u + 0.45, -0.8, 4.72, 0, 0.16, 0xc4baa6]), ...[12, 15.65, 19, 23.35].map((u) => ['L', u, u + 0.46, -0.8, 4.72, 0, 0.16, 0xc4baa6]),
    ['L', 8.4, 8.58, -0.2, 2.9, 0, 0.14, 0x8a1f2b], ['L', 10.82, 11, -0.2, 2.9, 0, 0.14, 0x8a1f2b], ['L', 8.58, 10.82, 2.7, 2.9, 0, 0.14, 0x8a1f2b], ['L', 7.5, 7.9, -0.8, 4.72, 0, 0.12, 0xcdbf9c],
    ['L', 1.5, 3.5, 2.42, 2.52, 0, 0.35, 0xbfae8c], ['L', 4.6, 6.6, 2.42, 2.52, 0, 0.35, 0xbfae8c], ['P', 14.2, 16.2, 5, 20, 0, 0.5, 0xb9a888],
  ],
  rails: [['L', 1.5, 3.5, 2.52, 0.55, 0.33, 'bars', 0x5a3a30], ['L', 4.6, 6.6, 2.52, 0.55, 0.33, 'bars', 0x5a3a30]],
  boards: [
    ['P', 3.92, 7.08, 3, 3.5, 0.2, 'grocer', 0.35], ['L', 19.62, 23.18, 3, 3.5, 0.2, 'grocer', 0.35], ['P', 0.52, 3.38, 3, 3.4, 0.2, 'mini', 0.3], ['P', 7.62, 9.58, 3, 3.4, 0.2, 'mini', 0.3], ['L', 16.2, 18.9, 3, 3.4, 0.2, 'mini', 0.3], ['L', 12.5, 15.6, 3, 3.35, 0.2, 'pink', 0.2],
    ...bays4.map(([a, b]) => ['P', a, b, 3.5, 4.7, 0.06, 'louvre']), ...bays5.map(([a, b]) => ['L', a, b, 3.5, 4.7, 0.06, 'louvre']),
    ['P', 10.15, 11.95, 0, 3, 0.06, 'grille'], ['P', 12.9, 15.7, 0, 3, 0.06, 'roller'], ['P', 16.6, 19.4, 0, 3, 0.06, 'roller'], ['P', 20.4, 23.2, 0, 3, 0.06, 'roller'], ['P', 24.2, 27.2, 0, 3, 0.06, 'roller'],
    ['L', 1.7, 3.3, 2.55, 4.35, 0.05, 'shutters'], ['L', 4.8, 6.4, 2.55, 4.35, 0.05, 'shutters'], ['L', 0.9, 3.6, 0.2, 1.4, 0.05, 'grille'], ['L', 4.7, 7.1, 0.2, 1.4, 0.05, 'grille'], ['L', 4.6, 7.2, 1.55, 2.1, 0.09, 'sundries', 0.1], ['L', 1, 3, 1.5, 2.2, 0.04, 'tags'],
    ['S', 1, 4.6, 0, 3, 0.06, 'garage'], ['L', 0.1, 0.8, 3.4, 3.8, 0.06, 'alkiviadou'],
  ],
  pictures: { grocer: [420, 62, grocerSign], mini: plate(300, 42, '#1b8fa3', [['MINI MARKET', 0.54, 'plain', 28, '#f2f5f2']]), pink: plate(280, 32, '#c4848c', [['MINI MARKET', 0.55, 'plain', 21, '#f3ece8']]), louvre: [240, 96, louvre], grille: [150, 110, grille], roller: [160, 170, roller('#77736a', '#524e47')], garage: [150, 130, roller('#5b2a22', '#40201a')],
    shutters: [110, 124, shutters], sundries: plate(260, 56, '#eeebe4', [['ΨΙΛΙΚΑ', 0.3, 'plain', 25, '#b3242e'], ['MINI MARKET', 0.74, 'plain', 23, '#24262b']]), tags: [180, 64, scrawl('#b59a6d', '#3b3530', 2.5)], alkiviadou: street('ΑΛΚΙΒΙΑΔΟΥ') },
  glows: [['P', 4.5, 1.2, 3, 3.6, 2, 1.2], ['L', 19.5, 1.2, 3, 3.6, 2, 1.2]],
  street: [['clear', 'P', 6, 1.9, 5, 'stuff'], ['clear', 'P', 18, 1.9, 8, 'stuff'], ...[1.8, 8, 14.6, 21.4].map((u) => ['mulberry', 'P', u, 1.9, 1])],
};

const PALE = 0xd6d1c5, WHITE = 0xdedbd2;
const lattices = {
  name: 'parasiou-alkiviadou lattices', at: AT, seed: 19541, levels: 6, gf: 4.4, fh: 3, back: 0, first: 1, paint: PALE, slab: [0.22, 0xcfcabd],
  ring: [[-11.6, -29.8, 0], [-2.1, -29.4, 1], [-3.3, -5.6, 1], [-12.7, -6, 0]],
  frames: { L: { wall: 1 }, P: { wall: 2 } }, worn: { P: 0.35, L: 0.2 }, flats: { rail: 'bars', iron: 0x34363a, cloth: 0x2c7a62 },
  storeys: { 1: [[3.4, 'flats', { cloth: 0x2b3350 }], [5.9, 'blind'], [12, 'flats'], [13, 'blind'], [15.2, 'flats'], [15.5, 'blind'], [23.8, 'flats']], 2: [[2.5, 'blind'], [9.45, 'flats']] },
  plain: [['P', 0, null, -0.8, 4.4, 0, WHITE], ['L', 0, 15.3, -0.8, 4.4, 0, 0xd3ccbc], ['L', 15.3, null, -0.8, 4.4, 0, 0xd8cdb4]],
  panes: [['L', 0.6, 3.2, 0, 2.8, 0.05, SHOP, OFFICE], ['L', 6.2, 8, 0, 2.7, 0.05, DOOR], ['L', 16.6, 17.8, 2.4, 4, 0.04, WINDOW, 0, 1, 1], ['L', 19.4, 20.6, 2.4, 4, 0.04, WINDOW, 0, 1, 1],
    ...[0, 1, 2, 3, 4].map((k) => ['L', 4, 5.3, 5.3 + 3 * k, 6.8 + 3 * k, 0.07, WINDOW, 0, 1, k + 1])],
  boxes: [['P', 0, 9.45, 3, 3.12, 0, 0.1, 0xc5c2b8], ['P', 5.65, 6.4, -0.8, 3, 0, 0.12, WHITE], ['P', 8.78, 9.45, -0.8, 3, 0, 0.12, WHITE], ['P', 5.2, 6.2, 3.15, 3.85, 0, 0.36, 0xe2e1dc], ['L', 3.4, 5.9, 4.4, 10.3, 0, 0.05, 0xb99b74],
    ['L', 3.45, 4.2, 3.6, 4.15, 0, 0.35, 0xdcdad4], ['L', 8.2, 15.2, 3.62, 3.72, 0, 1.1, 0x5b5147], ['L', 16.2, 18.2, 2.2, 2.3, 0, 0.4, 0xc7bda8], ['L', 19, 21, 2.2, 2.3, 0, 0.4, 0xc7bda8]],
  rails: [['L', 16.2, 18.2, 2.3, 0.8, 0.38, 'bars', 0x3a3a3a], ['L', 19, 21, 2.3, 0.8, 0.38, 'bars', 0x3a3a3a]],
  boards: [['P', 0.35, 1.65, 0, 2.9, 0.06, 'lattice'], ['P', 1.75, 3.65, 0, 2.9, 0.08, 'lattice'], ['P', 3.7, 5.6, 0, 2.9, 0.08, 'lattice'], ['P', 6.45, 7.55, 0, 2.9, 0.08, 'lattice'], ['P', 7.6, 8.7, 0, 2.9, 0.08, 'lattice'], ['L', 3.6, 5.6, 0, 2.6, 0.06, 'lattice'], ['L', 0.4, 3.3, 2.9, 3.4, 0.09, 'bluish', 0.1],
    ...[[8.4, 10.3], [10.6, 12.4], [12.7, 14.9]].flatMap(([a, b]) => [['L', a, b, 0, 2.7, 0.06, 'shut'], ['L', a, b, 2.75, 3.5, 0.08, 'black']]), ['L', 15.8, 18, 0, 1.9, 0.06, 'shut'], ['L', 18.6, 20.8, 0, 1.9, 0.06, 'bluedoor'],
    ['P', 8.5, 9.3, 3.55, 4, 0.06, 'parasiou'], ['L', 0.1, 0.9, 3.6, 4.05, 0.06, 'alkiviadou2']],
  pictures: { lattice: [170, 230, lattice], bluish: [280, 48, (g, w, h) => { ground(g, w, h, '#dfe0d6'); (g.fillStyle = '#2c6f93'); for (let k = 0; k < 13; k++) g.fillRect(w * (0.05 + 0.07 * k), h * 0.18, w * 0.045, h * 0.26), g.fillRect(w * (0.08 + 0.066 * k), h * 0.6, w * 0.04, h * 0.18); }],
    shut: [160, 170, roller('#726e66', '#4f4c46')], black: [180, 68, (g, w, h) => { ground(g, w, h, '#2a201c'), (g.fillStyle = '#a83a32'), g.beginPath(), g.ellipse(w / 2, h / 2, w * 0.2, h * 0.32, 0, 0, 7), g.fill(), (g.fillStyle = '#e6ddd0'), g.fillRect(w * 0.36, h * 0.42, w * 0.28, h * 0.14); }], bluedoor: [140, 120, roller('#46566f', '#333f54')],
    parasiou: street('ΠΑΡΑΣΙΟΥ'), alkiviadou2: street('ΑΛΚΙΒΙΑΔΟΥ') },
  street: [['mulberry', 'P', 0.6, 1.9, 0.7], ['mulberry', 'P', 5.3, 1.9, 0.75], ['orange', 'L', 1.6, 1.6, 1.2]],
};

const CREAM = 0xe4d2a6, FRAME = 0xe3e2dc;
const travel = {
  name: 'parasiou-alkiviadou travel', at: AT, seed: 19555, levels: 6, gf: 5.4, fh: 3.1, back: 0, first: 1, paint: CREAM, slab: [0.3, 0xe0dccf],
  ring: [[14.6, -20.2, 2], [14.5, -18.4, 2], [20.9, -17.9, 0], [19.9, -4.7, 1], [4.2, -5.9, 1], [5.3, -20.9, 0]],
  frames: { P: { wall: 3 }, L: { wall: 4 } }, flats: { rail: 'wall', iron: 0x6a4a45, cloth: 0xd3c283 },
  storeys: { 3: [[5.2, 'flats'], [10.4, 'flats'], [15.74, 'flats']], 4: [[5, 'flats', { iron: 0x72677f }], [10, 'flats', { iron: 0x72677f }], [15.06, 'flats', { iron: 0x72677f }]] },
  plain: [['P', 0, 12.7, -0.8, 5.4, 0, FRAME], ['P', 12.7, null, -0.8, 5.4, 0, 0x9c9384], ['L', 0, 8.7, -0.8, 5.4, 0, 0x6f6257], ['L', 8.7, null, -0.8, 5.4, 0, FRAME]],
  panes: [['P', 7.05, 8, 0.1, 5, 0.05, BIG, OFFICE], ['P', 8.2, 12.3, 3.45, 5.1, 0.05, BIG, SMALL, 3], ['L', 4.4, 8.4, 4, 5.1, 0.05, BIG, SMALL, 3]],
  boxes: [
    ['P', 0, 0.6, -0.8, 5.1, 0, 0.18, FRAME], ['P', 3.35, 3.82, -0.8, 5.1, 0, 0.18, FRAME], ['P', 6.5, 7, -0.8, 5.1, 0, 0.18, FRAME], ['P', 12.35, 12.75, -0.8, 5.1, 0, 0.18, 0xcac7bd],
    ['L', 14.25, 15.05, -0.8, 5.1, 0, 0.18, FRAME], ['L', 8.6, 9, -0.8, 5.1, 0, 0.18, FRAME], ['L', 3, 8.55, 3.4, 3.85, 0, 0.6, 0x9a8672], ['L', 3.6, 4.9, 3.9, 4.5, 0.05, 0.6, 0xc9c6bd], ['L', 6.3, 7.7, 3.9, 4.6, 0.05, 0.6, 0xd3d0c6], ['P', 12.9, 13.8, 4.1, 4.7, 0, 0.4, 0xd5d2c8],
  ],
  cloths: [['P', 0.8, 5, 11.4, 1.6, 0.8, 0xd3c283], ['P', 5.6, 10.2, 17.6, 1.6, 0.8, 0xd3c283]],
  boards: [['P', 0.65, 3.3, 0.1, 5, 0.06, 'travelA', 0.1], ['P', 3.85, 6.45, 0.1, 5, 0.06, 'travelC', 0.1], ['L', 9.05, 14.2, 0.1, 5, 0.06, 'travelB', 0.1], ['P', 8.2, 12.3, 0, 2.85, 0.06, 'blue'], ['P', 8.1, 12.4, 2.9, 3.35, 0.2, 'accounts', 0.15],
    ['L', 0.4, 3.7, 4, 5.1, 0.1, 'hair', 0.15], ['L', 1.45, 4.2, 0, 3.2, 0.06, 'shutter3'], ['L', 0.75, 1.3, 0.3, 3.2, 0.09, 'upright', 0.05], ['L', 7.6, 8.55, 0, 2.6, 0.06, 'gate'], ['L', 4.4, 7.5, 0, 3.2, 0.06, 'cave'],
    ['P', 13, 15.6, 0.3, 1.9, 0.04, 'graffiti'], ['L', 14.3, 15, 3, 3.4, 0.2, 'alkiviadou3'], ['P', 0.02, 0.58, 3, 3.35, 0.2, 'parasiou3']],
  pictures: { travelA: [225, 414, travelFront], travelB: [400, 380, travelSide], travelC: [210, 396, travelMiddle], blue: [240, 170, roller('#2166a0', '#174a78')], accounts: plate(470, 50, '#2583b5', [['ΛΟΓΙΣΤΙΚΟ ΦΟΡΟΤΕΧΝΙΚΟ ΓΡΑΦΕΙΟ', 0.54, 'plain', 27, '#f1f4f5']]), hair: [330, 110, hair], upright: [50, 264, upright], shutter3: [160, 180, roller('#85817b', '#5b5853')], gate: [90, 240, grille], cave: [120, 120, roller('#3d332c', '#2b231e')],
    graffiti: [240, 148, scrawl('#9c9384', '#e0ddd4', 7)], alkiviadou3: street('ΑΛΚΙΒΙΑΔΟΥ'), parasiou3: street('ΠΑΡΑΣΙΟΥ') },
  street: [['mulberry', 'P', 2.9, 1.9, 0.75], ['mulberry', 'P', 7.3, 1.9, 0.75]],
};

const MILK = 0xdcd2bd;
const meat = {
  name: 'parasiou-alkiviadou meat', at: AT, seed: 10744, levels: 6, gf: 5.4, fh: 3.05, back: 0, first: 1, paint: MILK, slab: [0.24, 0xd5cfc0],
  ring: [[17.6, 6.9, 0], [17.2, 14, 2], [15.4, 14, 2], [15, 22.2, 2], [14.2, 22.1, 2], [13.7, 34.4, 0], [2.8, 33.9, 1], [4.1, 6.3, 1]],
  frames: { L: { wall: 6 }, P: { wall: 7 } }, worn: 0.2, flats: { rail: 'bars', iron: 0xcfcabd, cloth: 0x2d5c94 },
  storeys: { 6: [[5.6, 'flats'], [8, 'blind'], [15.8, 'flats'], [18, 'blind'], [27.63, 'flats']], 7: [[0.8, 'blind'], [6.1, 'flats'], [11.6, 'flats'], [13.53, 'blind']] },
  plain: [['P', 0, null, -0.8, 5.4, 0, 0xcdc3ad], ['L', 0, null, -0.8, 5.4, 0, 0xd5cbb5]],
  panes: [['P', 1.95, 5.05, 0, 3.4, 0.05, BIG, SMALL], ['P', 5.7, 7.9, 1.1, 3.1, 0.05, SHOP, MARKET], ['P', 8.3, 12.3, 0.2, 3.6, 0.05, SHOP, MARKET, 2], ['L', 0.9, 4.9, 1, 3.6, 0.05, SHOP, MARKET, 2],
    ['L', 18.6, 20, 2.95, 4.75, 0.04, WINDOW, 0, 1, 1], ['L', 22.5, 23.8, 2.75, 4.75, 0.04, WINDOW, 0, 1, 1], ['L', 25.7, 27, 2.95, 4.75, 0.04, WINDOW, 0, 1, 1], ['L', 7, 8.3, 2.95, 4.75, 0.04, WINDOW, 0, 1, 1], ['L', 11, 12.3, 2.95, 4.75, 0.04, WINDOW, 0, 1, 1]],
  boxes: [['P', 5.12, 5.6, -0.8, 3.85, 0, 0.12, 0xc9c1af], ['P', 12.4, 13.5, -0.8, 3.85, 0, 0.12, 0xc4c6c4], ['L', 0.03, 0.8, -0.8, 3.85, 0, 0.12, 0xc4c6c4], ['P', 6.1, 7, 3.15, 3.75, 0, 0.36, 0xdedcd5],
    ['L', 21.7, 24.4, 2.55, 2.72, 0, 0.7, 0xd0c8b6], ['L', 24.6, 25.4, 3.9, 4.45, 0, 0.35, 0xdedcd5]],
  rails: [['L', 21.7, 24.4, 2.72, 0.9, 0.66, 'bars', 0x2f2d2b], ['L', 25.5, 27.2, 2.75, 0.8, 0.25, 'bars', 0x2f2d2b], ['L', 18.4, 20.2, 2.75, 0.8, 0.25, 'bars', 0x2f2d2b]],
  boards: [['P', 1.5, 5.3, 3.9, 5.1, 0.14, 'king', 0.1], ['P', 5.7, 13.5, 3.9, 5.1, 0.14, 'butcher', 0.15], ['L', 0.03, 5.4, 3.9, 5.1, 0.14, 'butcher2', 0.15], ['P', 1.95, 5.05, 0, 2.6, 0.08, 'bars4'], ['P', 0.35, 1.3, 0, 2.7, 0.06, 'door4'],
    ['L', 21.3, 22.5, 0, 2.2, 0.06, 'grey'], ['L', 22.6, 23.8, 0, 2.2, 0.06, 'pale'], ['L', 23.9, 24.9, 0, 2.2, 0.06, 'grey'], ['L', 25.2, 27.3, 0, 2.2, 0.06, 'wood'], ['L', 9, 11.4, 0, 2.2, 0.06, 'grey'], ['L', 14.2, 16.6, 0, 2.2, 0.06, 'grey'], ['L', 0.08, 0.76, 3.1, 3.5, 0.14, 'alkiviadou4']],
  pictures: { king: [390, 123, cleaner], butcher: [680, 105, butcher(false)], butcher2: [520, 116, butcher(true)], bars4: [250, 160, grille], door4: [80, 220, (g, w, h) => { ground(g, w, h, '#8f8675'), (g.fillStyle = '#4b4a45'), g.fillRect(w * 0.18, h * 0.08, w * 0.64, h * 0.3); }],
    grey: [120, 120, roller('#8e8f8c', '#666764')], pale: [110, 130, grille], wood: [150, 130, roller('#7a4a35', '#553224')], alkiviadou4: street('ΑΛΚΙΒΙΑΔΟΥ') },
  glows: [['P', 10.3, 1.2, 3, 3.4, 2, 1]],
  street: [['clear', 'P', 2.6, 1.9, 2, 'pole'], ...[-13, -8.4, -2.6, 2, 7.1, 12.2].map((u) => ['mulberry', 'P', u, 1.9, 1])],
};

const BROWN = 0x7a6250, SAND = 0xcfc3b0;
const terraces = {
  name: 'parasiou-alkiviadou terraces', at: AT, seed: 19542, levels: 7, gf: 5.3, fh: 3.05, back: 1, first: 1, paint: 0xc9bdaa, slab: [0.4, 0xd3c5b4],
  ring: [[-34, -19.2, 2], [-30.5, -32.6, 2], [-17.6, -32.9, 2], [-17.7, -29.9, 2], [-11.6, -29.8, 0], [-12.7, -6, 1], [-34.7, -7.5, 0]],
  frames: { P: { wall: 5 } }, flats: { rail: 'bars', iron: 0x3a3532, cloth: 0xcfc4b0 },
  storeys: { 5: [[5.3, 'flats'], [6.3, 'blind'], [14.9, 'flats'], [15.9, 'blind'], [21.5, 'flats', { cloth: 0x2f7d68 }], [22.05, 'blind']] },
  plain: [['P', 0, null, -0.8, 5.3, 0, BROWN]],
  panes: [['P', 8, 10.6, 0.1, 3.2, 0.05, BIG, SMALL], ['P', 13.6, 16, 0.4, 3.2, 0.05, SHOP, SMALL], ['P', 16.6, 19.6, 0, 3.2, 0.05, SHOP, SMALL], ['P', 13.6, 16, 3.75, 4.9, 0.05, BIG, SMALL, 2], ['P', 16.6, 21.3, 3.75, 4.9, 0.05, BIG, SMALL, 3]],
  boxes: [...[1.6, 7.4, 13, 16.05, 21.5].map((u) => ['P', u, u + 0.5, -0.8, 5, 0, 0.2, 0x8f7a68]), ['P', 5.35, 6.25, 5.3, 20.5, 0, 1, SAND], ['P', 14.95, 15.85, 5.3, 20.5, 0, 1, SAND]],
  cloths: [['P', 0.2, 6.9, 4.7, 1.5, 0.9, 0xe4e0d6], ['P', 7, 9.6, 4.5, 1.3, 0.6, 0xe4e0d6]],
  boards: [['P', 0.1, 1.5, 0, 3, 0.06, 'cream'], ['P', 2.2, 7.2, 0, 2.9, 0.06, 'mesh'], ['P', 8, 10.6, 0, 2.5, 0.08, 'mesh'], ['P', 8.7, 10.4, 2.6, 3.5, 0.3, 'salon', 0.2], ['P', 10.8, 12.9, 0, 3, 0.06, 'cream'], ['P', 13.6, 16, 3.25, 3.7, 0.09, 'letters'], ['P', 16.6, 21.4, 3.25, 3.7, 0.09, 'letters'], ['P', 19.8, 21.4, 0, 3.1, 0.06, 'mesh']],
  pictures: { mesh: [240, 150, lattice], cream: [110, 150, roller('#c9c2ac', '#9c9682')], salon: [160, 86, salon], letters: [360, 36, oldLetters] },
  street: [...[3.5, 11.6, 18.2].map((u) => ['mulberry', 'P', u, 1.9, 0.75])],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '14_18': { 17169: grocer, 19541: lattices, 19542: terraces }, '15_18': { 19555: travel, 10744: meat } };
