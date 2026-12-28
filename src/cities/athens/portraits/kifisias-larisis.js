// Κηφισίας with Λαρίσης and Τρικάλων in Αμπελόκηποι. Measured on Mapillary 194364959725814, 1471890119979120, 1223971438150270 and 1839733019703979 (August 2022), 729378858062045, 1310817659427756 and 1278153769381318
// (April 2022), 1183579812404172, 1390774688062678, 381199510503340, 473608631070957, 498622818369014 and 481635826935622 (January 2022). See src/world/portrait.js for what the numbers are.
// The August photos lie some 2.5 m too near to the walls: their widths are stretched here to the length the map gives.
import { BAKERY, BIG, CAFE, CLOTHES, DOOR, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [2736, -1750];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const box = (g, col, x, y, w, h) => ((g.fillStyle = col), g.fillRect(x, y, w, h));
const column = (front, u0, u1, gf, fh, n) => Array.from({ length: n }, (_, k) => [front, u0, u1, gf + fh * k, gf + fh * k + fh - 0.02, 0.04, WINDOW, 0, 1, k + 1]);
const ironDoor = (back, leaf, glass) => (g, w, h) => {
  ground(g, w, h, back), box(g, glass, w * 0.08, h * 0.05, w * 0.84, h * 0.95); g.strokeStyle = leaf;
  for (const x of [0.1, 0.36, 0.64, 0.9]) box(g, leaf, w * x - 4, h * 0.05, 8, h * 0.95); box(g, leaf, 0, h * 0.24, w, 7), box(g, leaf, w * 0.36, h * 0.78, w * 0.28, h * 0.22);
  g.lineWidth = 3; for (let k = 0; k < 4; k++) g.beginPath(), g.arc(w * 0.5, h * (0.34 + 0.11 * k), w * 0.09, 0, 7), g.stroke();
};

function keySign(g, w, h) {
  ground(g, w, h, '#d9d8d0'); for (let x = 0; x < w; x += 11) box(g, '#a9a9a2', x, 0, 4, h);
  for (const x of [0.1, 0.88]) (g.fillStyle = '#1d1c1c'), g.beginPath(), g.arc(w * x, h * 0.3, h * 0.17, 0, 7), g.fill(), g.fillRect(w * x - 5, h * 0.4, 10, h * 0.5), g.fillRect(w * x, h * 0.72, 14, 8);
  says(g, 'κλειδιά', w * 0.49, h * 0.6, w * 0.6, 'slab', h * 0.52, '#b3322b');
}
function keyShop(g, w, h) {
  ground(g, w, h, '#d5d5cf'); box(g, '#28332f', w * 0.04, h * 0.05, w * 0.3, h * 0.9), box(g, '#35413d', w * 0.39, h * 0.05, w * 0.57, h * 0.9);
  const r = dice(9); for (let k = 0; k < 26; k++) box(g, ['#e8e6dc', '#4aa6a2', '#cfd6d2', '#7f8d88'][k % 4], w * (0.42 + 0.46 * r()), h * (0.08 + 0.45 * r()), 8 + 12 * r(), 8 + 9 * r());
  box(g, '#dfe2dd', w * 0.62, h * 0.58, w * 0.2, h * 0.33), box(g, '#4aa6a2', w * 0.08, h * 0.12, w * 0.2, h * 0.12), box(g, '#e8e6dc', w * 0.09, h * 0.3, w * 0.12, h * 0.1);
  g.save(), g.translate(w * 0.19, h * 0.7), g.rotate(0.85), box(g, '#c92a2a', -w * 0.16, -9, w * 0.32, 18), g.restore();
}
function keyBay(g, w, h) {
  ground(g, w, h, '#b7b4aa'), box(g, '#7d8a84', w * 0.03, h * 0.06, w * 0.6, h * 0.86), box(g, 'rgba(230,238,232,.2)', w * 0.1, h * 0.06, w * 0.14, h * 0.86);
  box(g, '#a48f6c', w * 0.68, h * 0.03, w * 0.29, h * 0.97), box(g, '#cdbf9f', w * 0.72, h * 0.12, w * 0.21, h * 0.46), says(g, 'KEYS', w * 0.825, h * 0.48, w * 0.18, 'plain', h * 0.1, '#2b2723');
}

const CREAM = 0xd8cdb8, MARBLE = 0xa97866;
const keys = {
  name: 'kifisias-larisis keys', at: AT, seed: 32284, levels: 6, gf: 4.4, fh: 3.1, back: 0, first: 1, sun: true, paint: CREAM, slab: [0.24, 0xcfc9bb],
  flats: { rail: 'bars', iron: 0x3a3733, cloth: false },
  ring: [[0.8, 29.6, 1], [12.9, 13.1, 1], [22.6, 21.1, 0], [13.1, 33.6, 2], [11.4, 37.3, 0]],
  frames: { K: { wall: 0 }, T: { wall: 1 } },
  storeys: { 0: [[1.4, 'blind'], [5.3, 'flats', { tint: 0xd9a26c }], [8, 'blind'], [13.6, 'flats', { tint: 0xd9a26c }], [16.1, 'blind'], [20.46, 'flats', { tint: 0xd9a26c }]], 1: [[0.8, 'blind'], [6.2, 'flats'], [11.8, 'flats'], [12.57, 'blind']] },
  plain: [['K', 0, null, -0.8, 4.4, 0, 0xcfc5b0], ['T', 0, null, -0.8, 4.4, 0, 0xcfc3a8]],
  panes: [...column('K', 5.6, 7.7, 4.4, 3.1, 5), ...column('K', 13.8, 15.9, 4.4, 3.1, 5), ['K', 13.3, 16.1, 0.05, 3.1, 0.05, BIG, SMALL, 3], ['K', 17, 20.1, 0.05, 3.1, 0.05, BIG, CAFE, 2], ['T', 2, 4, 1.2, 2.8, 0.05, SHOP, SMALL], ['T', 6.5, 8.5, 1.2, 2.8, 0.05, SHOP, SMALL]],
  boxes: [['K', -0.1, 20.4, 4.18, 4.4, 0, 1.3, 0xcfc9bb], ['K', 0, 0.55, -0.8, 4.15, 0, 0.12, 0xe0ddd2], ['K', 9.1, 9.9, -0.8, 3.9, 0, 0.1, MARBLE], ['K', 12, 12.8, -0.8, 3.9, 0, 0.1, MARBLE], ['K', 9.9, 12, 2.9, 3.9, 0, 0.1, MARBLE],
    ['K', -0.3, 20.4, 19.9, 20.15, 0, 1.5, 0xd3cec2], ['T', 0, 12.9, 19.91, 20.14, 0, 0.9, 0xd3cec2], ['K', 7, 8, 3.2, 3.9, 0, 0.35, 0xd3d3cc],
    // the terrace of the coffee shop: planks to the breast, black posts, a dark roof
    ['K', 15.9, 20.3, -0.2, 1.15, 4.7, 4.8, 0x9a5a2e], ['K', 15.9, 16, -0.2, 1.15, 1.6, 4.7, 0x9a5a2e], ['K', 15.85, 16, -0.2, 2.75, 4.65, 4.8, 0x1f1d1c], ['K', 20.2, 20.35, -0.2, 2.75, 4.65, 4.8, 0x1f1d1c]],
  rails: [['K', -0.3, 20.4, 20.15, 0.9, 1.45, 'bars', 0xc9cdca], ['T', 0, 12.8, 20.15, 0.9, 0.8, 'bars', 0xc9cdca]],
  cloths: [['K', 5, 9, 3.5, 1.7, 0.8, 0x6b4a50], ['K', 15.8, 20.4, 3.35, 4.9, 0.55, 0x34353b], ['K', 8.2, 13.4, 7.3, 1.6, 0.8, 0x2f8a68], ['K', 1.6, 5.2, 16.6, 1.5, 0.9, 0x2f7a74], ['K', 8.2, 13.4, 10.4, 1.5, 0.4, 0x2f7a68], ['K', 8.2, 13.4, 16.6, 1.5, 0.5, 0x2f7a74], ['K', 1.6, 5.2, 13.5, 1.5, 0.4, 0x2f7a74]],
  boards: [['K', 0.6, 4.4, 2.95, 4, 0.07, 'keySign', 0.1], ['K', 0.6, 4.4, 0, 2.9, 0.06, 'keyShop', 0.2], ['K', 5.1, 9, 0, 2.7, 0.06, 'keyBay'], ['K', 9.9, 12, 0, 2.9, 0.06, 'iron'], ['K', 13.2, 16.2, 3.15, 3.75, 0.08, 'barber', 0.2], ['K', 17, 20.1, 3.35, 4.1, 0.08, 'andoni', 0.25]],
  pictures: { keySign: [380, 105, keySign], keyShop: [342, 261, keyShop], keyBay: [270, 187, keyBay], iron: [150, 207, ironDoor('#b9b7b0', '#c9cac6', '#4e5654')], barber: plate(300, 60, '#3a3a3b', [['BARBER  HALL', 0.54, 'plain', 34, '#c9c7c0']]),
    andoni: plate(320, 78, '#45464a', [['Andoni', 0.42, 'slab', 48, '#efeee9'], ['coffee & snacks', 0.83, 'plain', 14, '#d5d4ce']]) },
  street: [['clear', 'K', 10, 4, 14, 'tree'], ...[2.6, 4.6, 6.6, 8.6, 10.6].map((u) => ['planter', 'K', u, 4.4]), ['planter', 'K', 13.4, 2.2], ['plane', 'K', 19.6, 5.9, 0.8]],
  glows: [['K', 18.4, 1.6, 3, 2.6, 2, 1.1], ['K', 2.5, 1.2, 2.6, 1.8, 1.9, 1.3]],
};

const GOLD = '#dcae3c';
function pawn(g, w, h) {
  ground(g, w, h, '#8f2a22'); box(g, '#74201b', 0, h * 0.88, w, h * 0.12); box(g, '#5d1a16', 0, h * 0.5, w, h * 0.36);
  says(g, 'ΕΝΕΧΥΡΟΔΑΝΕΙΣΤΗΡΙΟ', w * 0.5, h * 0.69, w * 0.72, 'slab', h * 0.31, GOLD); g.fillStyle = GOLD;
  g.beginPath(), g.ellipse(w * 0.45, h * 0.33, w * 0.075, h * 0.09, 0, 0, 7), g.ellipse(w * 0.45, h * 0.23, w * 0.04, h * 0.1, 0, 0, 7), g.fill();
  g.fillStyle = '#5d1a16'; for (const x of [0.41, 0.49]) g.beginPath(), g.arc(w * x, h * 0.41, h * 0.06, 0, 7), g.fill();
  g.fillStyle = GOLD; for (const [x, y] of [[0.8, 0.2], [0.825, 0.32], [0.85, 0.2]]) g.beginPath(), g.arc(w * x, h * y, h * 0.09, 0, 7), g.fill();
}
const goldStrip = (g, w, h) => { ground(g, w, h, '#e3cf3a'); [...'ΑΓΟΡΑ'].forEach((c, k) => says(g, c, w / 2, h * (0.06 + 0.077 * k), w, 'slab', h * 0.078, '#2a2417')); [...'ΧΡΥΣΟΥ'].forEach((c, k) => says(g, c, w / 2, h * (0.51 + 0.077 * k), w, 'slab', h * 0.078, '#2a2417')); };
function goldWindow(g, w, h) {
  ground(g, w, h, '#a5402c'), box(g, '#46524e', w * 0.05, h * 0.03, w * 0.9, h * 0.2), box(g, '#cfd9d2', w * 0.2, h * 0.06, w * 0.6, h * 0.12); says(g, 'ΑΓΟΡΑ ΧΡΥΣΟΥ', w / 2, h * 0.36, w * 0.88, 'plain', h * 0.12, '#e9dfd0');
  const r = dice(5); for (let k = 0; k < 12; k++) box(g, ['#d79a35', '#e6bd58', '#b8742a'][k % 3], w * (0.08 + 0.74 * r()), h * (0.62 + 0.26 * r()), w * 0.1, h * 0.06); box(g, '#e0b26a', w * 0.3, h * 0.5, w * 0.4, 5), box(g, '#e0b26a', w * 0.35, h * 0.56, w * 0.3, 4);
}
const SHELL = 0xdcd3c5, APRICOT = 0xcf7f58;
const pawnHouse = {
  name: 'kifisias-larisis gold', at: AT, seed: 14671, levels: 6, gf: 4.4, fh: 3.2, back: 1, first: 1, sun: true, paint: SHELL, slab: [0.24, 0xe2ddd2],
  flats: { rail: 'ornate', iron: 0xe4dfd4, cloth: 0x2d7365 },
  ring: [[45, -0.7, 0], [39.6, 10.6, 0], [33.8, 21.6, 1], [17.1, 7.7, 1], [26.1, -9.4, 1]],
  frames: { K: { wall: 3 }, T: { wall: 2 }, N: { wall: 4 } },
  storeys: { 3: [[4.2, 'blind'], [14.4, 'flats', { tint: APRICOT }], [19.33, 'blind']], 2: [[3.4, 'blind'], [11, 'flats', { tint: APRICOT }], [18.6, 'flats', { tint: APRICOT }], [21.73, 'blind']] },
  plain: [['K', 0, null, -0.8, 4.4, 0, 0xcfc6b7], ['T', 0, null, -0.8, 4.4, 0, 0xd8cdb9], ['N', 0, null, -0.8, 4.4, 0, 0xd0c7b7]],
  panes: [...column('K', 1.4, 3.4, 4.4, 3.2, 4), ...column('K', 15.8, 17.8, 4.4, 3.2, 4), ...column('T', 0.9, 2.9, 4.4, 3.2, 4), ['K', 0.4, 5.7, 0.1, 3, 0.05, BIG, CAFE, 4], ['K', 6.7, 8.6, 0.05, 3, 0.05, DOOR], ['K', 13.9, 15.2, 0.05, 2.7, 0.05, DOOR],
    ...[4.6, 8.4, 12.2, 16].map((u) => ['T', u, u + 2, 1.1, 2.9, 0.05, SHOP, SMALL])],
  boxes: [['K', 5.8, 6.5, -0.8, 4.1, 0, 0.14, 0xb9bcc6], ['K', 8.8, 9.4, -0.8, 4.1, 0, 0.14, 0xb9bcc6], ['K', 10.5, 18.9, 2.72, 2.95, 0, 0.35, 0xc39a3a], ['T', 0.3, 3.6, 2.72, 2.95, 0, 0.3, 0xc39a3a],
    // the low walls round the raised terrace
    ['K', 0.4, 3, -0.3, 0.75, 4.3, 5.1, 0xaaa69b], ['K', 6.4, 15.6, -0.3, 0.75, 4.3, 5.1, 0xaaa69b], ['K', 3, 6.4, -0.3, 0.14, 4.2, 4.9, 0xa8a499]],
  hedges: [['K', 6.6, 15.4, 4.7, 1.25], ['K', 0.6, 2.8, 4.7, 1.2]],
  cloths: [['K', 0.2, 5.7, 3.5, 2.9, 0.6, 0x9aa0ac], ['K', 4.5, 9.2, 13.8, 1.5, 0.7, 0x2a6a60], ['K', 9.4, 14.2, 13.8, 1.5, 0.5, 0x2a6a60], ['K', 4.5, 9.2, 10.5, 1.5, 1, 0x2f8068]],
  boards: [['K', 10.5, 18.9, 2.96, 4.3, 0.12, 'pawn', 0.2], ['T', 0.3, 3.6, 2.96, 4.3, 0.12, 'red', 0.05], ['T', 0.5, 3.4, 0.6, 2.7, 0.06, 'goldWindow', 0.12], ['K', 11.2, 13, 0.5, 2.7, 0.06, 'goldWindow', 0.12], ['K', 15.4, 17.6, 0.5, 2.7, 0.06, 'goldWindow', 0.12],
    ...[10.6, 13.15, 17.75].map((u) => ['K', u, u + 0.5, 0.2, 2.7, 0.08, 'goldStrip', 0.15])],
  pictures: { pawn: [640, 102, pawn], red: plate(200, 80, '#8f2a22', [['ΑΓΟΡΑ ΧΡΥΣΟΥ', 0.6, 'slab', 25, GOLD]]), goldWindow: [190, 200, goldWindow], goldStrip: [44, 220, goldStrip] },
  street: [['clear', 'K', 10, 5, 13, 'tree'], ['plane', 'K', 4.7, 5.8, 0.75], ['orange', 'K', 9.7, 2.6, 1.3], ['plane', 'K', 12, 5.9, 0.85], ['bollard', 'K', 15.4, 6.2], ['bollard', 'K', 17, 6], ['bollard', 'K', 18.6, 5.6]],
  glows: [['K', 14.5, 1.3, 3.4, 3, 2.2, 1.1], ['K', 3, 1.4, 3, 2.8, 2, 1.1]],
};

const PINK = '#d3246f';
const pink = (words, slab) => (g, w, h) => { ground(g, w, h, PINK); words.forEach((t, k) => says(g, t, w * (slab && k ? 0.62 : slab ? 0.42 : 0.5), h * (0.3 + 0.41 * k), w * (slab ? 0.6 : 0.9), slab ? 'slab' : 'plain', h * 0.37, '#f3e4e8')); };
function clothes(g, w, h) {
  ground(g, w, h, '#23232a'); const r = dice(23); for (const y of [0.16, 0.56]) for (let x = 0.03; x < 0.95; x += 0.034) box(g, ['#c9c2b8', '#3b4252', '#8f3f50', '#5b6a62', '#a08a70', '#17181c'][Math.floor(r() * 6)], w * x, h * y, w * 0.028, h * (0.24 + 0.1 * r()));
  box(g, '#8f8f90', 0, h * 0.15, w, 3), box(g, '#8f8f90', 0, h * 0.55, w, 3);
}
function sale(g, w, h) {
  clothes(g, w, h), box(g, 'rgba(24,24,30,.55)', 0, 0, w, h); says(g, 'ΑΝΔΡΙΚΑ - ΓΥΝΑΙΚΕΙΑ', w / 2, h * 0.27, w * 0.92, 'plain', h * 0.075, '#f1f1f1');
  says(g, 'ΟΛΑ', w * 0.68, h * 0.42, w * 0.5, 'plain', h * 0.2, '#f6f6f6', 800), says(g, '2,99€', w * 0.45, h * 0.6, w * 0.84, 'plain', h * 0.25, PINK, 800), says(g, 'ΦΘΙΝΟΠΩΡΟ - ΧΕΙΜΩΝΑΣ', w / 2, h * 0.77, w * 0.92, 'plain', h * 0.07, '#f1f1f1');
  for (const x of [0.12, 0.4, 0.68]) box(g, '#c4597f', w * x, h * 0.05, w * 0.2, h * 0.12); g.strokeStyle = '#c9c9c6', (g.lineWidth = 7), g.strokeRect(0, 0, w, h);
}
function tag(g, w, h) {
  ground(g, w, h, '#d5d5d0'); for (let x = 0; x < w; x += w / 4) box(g, '#a5a5a0', x, 0, 2, h); box(g, '#a5a5a0', 0, h * 0.5, w, 2);
  g.lineCap = 'round'; const wild = (col, wide) => { (g.strokeStyle = col), (g.lineWidth = wide), g.beginPath(), g.moveTo(w * 0.02, h * 0.8), g.bezierCurveTo(w * 0.2, 0, w * 0.3, h * 1.1, w * 0.5, h * 0.3), g.bezierCurveTo(w * 0.7, h * -0.1, w * 0.75, h * 1.1, w * 0.95, h * 0.25), g.stroke(); };
  wild('#2a2228', 34), wild('#c95a9c', 24); (g.strokeStyle = '#26262a'), (g.lineWidth = 4), g.beginPath(), g.moveTo(w * 0.2, h * 0.14), g.lineTo(w * 0.27, h * 0.04), g.lineTo(w * 0.31, h * 0.15), g.lineTo(w * 0.4, h * 0.05), g.stroke();
}
function fan(g, w, h) { ground(g, w, h, '#d9d8cf'); (g.fillStyle = '#3a3c3c'), g.beginPath(), g.arc(w * 0.42, h * 0.5, h * 0.38, 0, 7), g.fill(); (g.strokeStyle = '#8c8e8c'), (g.lineWidth = 2); for (const r of [0.12, 0.22, 0.31]) g.beginPath(), g.arc(w * 0.42, h * 0.5, h * r, 0, 7), g.stroke(); }
function tiles(g, w, h) { ground(g, w, h, '#e3e4e1'); for (let k = 0; k <= 6; k++) box(g, '#b4b6b3', (w * k) / 6 - 1, 0, 2, h); for (let k = 0; k <= 7; k++) box(g, '#b4b6b3', 0, (h * k) / 7 - 1, w, 2); }
const flask = (g, w, h) => { ground(g, w, h, '#eceeed'); (g.fillStyle = '#d96a35'), g.beginPath(), g.arc(w * 0.68, h * 0.66, h * 0.24, 0, 7), g.fill(), g.fillRect(w * 0.61, h * 0.12, w * 0.14, h * 0.4); (g.strokeStyle = '#5f86ad'), (g.lineWidth = 5), g.beginPath(), g.moveTo(w * 0.12, h * 0.7), g.quadraticCurveTo(w * 0.3, h * 0.2, w * 0.45, h * 0.6), g.stroke(); };

const WHITE = 0xe3e4e1, OUT = 1.2;
/** The glass front: a picture, since rooms behind real panes would show curtains where the photos show only sky and dark. */
function glass(g, w, h) {
  const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#6d8296'), f.addColorStop(0.5, '#34465a'), f.addColorStop(1, '#4a5f74'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  const r = dice(31); for (let i = 0; i < 6; i++) for (let k = 0; k < 8; k++) box(g, `rgba(${r() > 0.5 ? '190,208,222' : '14,22,32'},${0.22 * r()})`, (w * i) / 6, (h * k) / 8, w / 6, h / 8);
  for (let i = 0; i <= 6; i++) box(g, '#222a32', (w * i) / 6 - 2, 0, 4, h); for (let k = 0; k <= 8; k++) box(g, '#222a32', 0, (h * k) / 8 - (k % 2 ? 1 : 2), w, k % 2 ? 2 : 4);
}
const outlet = {
  name: 'kifisias-larisis outlet', at: AT, seed: 20508, levels: 4, gf: 5.2, fh: 3.5, back: 0, first: 9, sun: false, paint: WHITE, slab: [0.2, WHITE],
  ring: [[-29.3, -13.1, 1], [-18.2, -6.7, 1], [-26.1, 6.8, 0], [-35.7, 1.2, 2], [-33.8, -2, 2], [-35.3, -2.9, 0]],
  frames: { L: { wall: 0 }, K: { wall: 1 } },
  storeys: { 0: [[12.81, 'blind']], 1: [[15.64, 'blind']], 3: [[3.72, 'blind']], 4: [[1.75, 'blind']] },
  plain: [['L', 0, null, -0.8, 5.2, 0, 0xd6d6d2], ['K', 0, null, -0.8, 5.2, 0, 0xd6d6d2]],
  // the upper storeys stand out over the pavement, and the glass goes round the corner
  boxes: [['K', 0, 15.64 + OUT, 5.2, 15.9, 0, OUT, WHITE], ['L', -OUT + 0.01, 8.8, 5.21, 15.2, 0, OUT - 0.01, WHITE], ['L', 8.8, 12.8, 5.2, 17, 0, 0.35, 0xdadbd7],
    ['K', 10.9, 15.64 + OUT + 0.04, 6.4, 13.5, OUT, OUT + 0.04, 0x39434c], ['L', -OUT - 0.03, 8.6, 6.41, 13.49, OUT - 0.02, OUT + 0.04, 0x39434c], ['L', 8, 12.4, 3.1, 3.25, 0, 0.9, 0xc9c9c4], ['K', 0.25, 3.4, 9.2, 9.35, OUT, OUT + 0.1, 0xcfd0cc], ['K', 0.25, 3.4, 6.4, 7.3, OUT, OUT + 0.1, 0xd9dad6], ['K', 0.25, 3.4, 9.9, 10.7, OUT, OUT + 0.1, 0xd9dad6],
    ['K', 13.3, 14.8, 15.9, 17.2, -4, -2, 0xd0d0cb]],
  panes: [['K', 0.5, 2.1, 0.1, 2.8, 0.05, SHOP, CLOTHES], ['K', 2.5, 3.5, 0.1, 2.8, 0.05, SHOP, CLOTHES], ['K', 8.4, 11.2, 0.02, 2.75, 0.05, BIG, CLOTHES], ['L', 0.7, 3.3, 0.02, 2.8, 0.05, BIG, CLOTHES]],
  boards: [['K', 11, 15.64 + OUT, 6.5, 13.4, OUT + 0.07, 'glass'], ['L', -OUT, 8.5, 6.5, 13.4, OUT + 0.07, 'glass'], ['K', 3.5, 10.8, 6.5, 15.8, OUT + 0.03, 'tiles'], ['L', 8.85, 12.75, 5.3, 16.9, 0.38, 'tiles'], ['K', 0.3, 3.35, 7.3, 9.2, OUT + 0.03, 'dark'], ['K', 0.3, 3.35, 10.7, 12.9, OUT + 0.03, 'dark'], ['K', 6.6, 8.3, 10, 11.4, OUT + 0.06, 'flask'],
    ['K', 4.3, 7.6, 3.55, 4.4, 0.07, 'named', 0.2], ['K', 8.2, 11.4, 3.55, 4.4, 0.07, 'store', 0.2], ['K', 11.9, 15, 3.55, 4.4, 0.07, 'named', 0.2], ['K', 8.4, 11.2, 2.76, 3.15, 0.08, 'banner', 0.15], ['K', 4.3, 7.1, 0.1, 2.85, 0.06, 'sale', 0.25], ['K', 12, 14.7, 0.1, 2.85, 0.06, 'sale', 0.25],
    ['L', 0.5, 3.6, 3.55, 4.4, 0.07, 'store', 0.2], ['L', 4.1, 7.3, 3.55, 4.4, 0.07, 'named', 0.2], ['L', 4.2, 7.1, 0.1, 2.85, 0.06, 'sale', 0.25], ['L', 8.2, 12.6, 3.27, 5.1, 0.05, 'tag'], ['L', 8.7, 9.9, 3.3, 4.5, 0.7, 'fan'], ['L', 10, 11.2, 3.3, 4.5, 0.7, 'fan'], ['L', 8.9, 10.2, 0, 2.2, 0.05, 'steel']],
  pictures: { glass: [240, 260, glass], tiles: [180, 230, tiles], dark: plate(60, 40, '#4b4f50', []), flask: [120, 100, flask], named: [300, 80, pink(['ΕΠΩΝΥΜΑ ΡΟΥΧΑ', 'ΑΝΔΡΙΚΑ-ΓΥΝΑΙΚΕΙΑ'])], store: [300, 80, pink(['OUTLET', 'STORE'], true)], banner: plate(280, 39, PINK, [['ΕΠΩΝΥΜΑ ΡΟΥΧΑ ΑΝΔΡΙΚΑ-ΓΥΝΑΙΚΕΙΑ', 0.54, 'plain', 20, '#f3e4e8']]),
    sale: [270, 265, sale], tag: [352, 146, tag], fan: [90, 90, fan], steel: plate(70, 118, '#b9b9b6', [['~~', 0.3, 'brush', 22, '#7a5a74']]) },
  rails: [['K', 2, 6, -0.1, 0.95, 5, 'bars', 0x2a2826]],
  street: [['clear', 'K', 8, 4, 9, 'tree'], ['clear', 'L', 6, 4, 7, 'tree'], ['mulberry', 'K', 4.3, 4.3, 0.9], ['mulberry', 'L', 4, 3.4, 0.8], ...[7.2, 8.6, 10, 11.6, 13, 14.4].map((u) => ['bollard', 'K', u, 5])],
  glows: [['K', 9.8, 1.4, 3.4, 4, 2.3, 1.2], ['L', 3.5, 1.4, 3.2, 3, 2.2, 1.1]],
};

const RED = '#c3202f';
function clover(g, w, h) {
  ground(g, w, h, '#a9aca5'); (g.strokeStyle = '#4c9a72'), (g.lineWidth = 5); for (const x of [0.06, 0.14, 0.84, 0.92]) g.beginPath(), g.moveTo(w * x, h * 0.2), g.lineTo(w * (x + 0.02), h * 0.8), g.stroke();
  const leaf = (r, col) => { g.fillStyle = col; for (const [x, y] of [[0.5, 0.27], [0.32, 0.52], [0.68, 0.52]]) g.beginPath(), g.arc(w * (x - 0.06), h * y, r, 0, 7), g.arc(w * (x + 0.06), h * y, r, 0, 7), g.fill(); g.fillRect(w * 0.47, h * 0.5, w * 0.06, h * 0.4); };
  leaf(w * 0.135, '#1f2a22'), leaf(w * 0.115, '#259a45');
}
const cola = (n) => (g, w, h) => { ground(g, w, h, RED); for (let k = 0; k < n; k++) says(g, 'Coca-Cola', (w * (k + 0.5)) / n, h * 0.54, (w / n) * 0.7, 'brush', h * 0.82, '#f6efef'); };
function awning(g, w, h) { ground(g, w, h, '#edeeec'), box(g, '#a98358', w * 0.27, h * 0.2, w * 0.46, h * 0.6), box(g, '#d9c6a4', w * 0.27, h * 0.2, w * 0.17, h * 0.6), box(g, '#5b2018', w * 0.62, h * 0.32, w * 0.035, h * 0.46), box(g, RED, w * 0.615, h * 0.5, w * 0.045, h * 0.14); (g.fillStyle = RED), g.beginPath(), g.arc(w * 0.17, h * 0.34, h * 0.13, 0, 7), g.fill(); }
const wave = (g, w, h) => { ground(g, w, h, RED); (g.strokeStyle = '#f3efee'), (g.lineWidth = h * 0.16), g.beginPath(), g.moveTo(0, h * 0.7), g.bezierCurveTo(w * 0.35, h * 0.1, w * 0.6, h * 1.2, w, h * 0.45), g.stroke(); };
function nuts(g, w, h) { ground(g, w, h, '#45423f'), says(g, 'Delizioso', w * 0.36, h * 0.38, w * 0.62, 'plain', h * 0.42, '#c9a77a', 400), says(g, 'NUTS', w * 0.66, h * 0.78, w * 0.16, 'plain', h * 0.2, '#e6e0d6'), says(g, 'for you', w * 0.83, h * 0.78, w * 0.16, 'brush', h * 0.24, '#e6e0d6'); }
const X = 5.8, Z = 3.4;
const TAN = 0x9c9080;
const kioskHouse = {
  name: 'kifisias-larisis kiosk', at: AT, seed: 20497, levels: 6, gf: 4.3, fh: 3.1, back: 0, first: 1, sun: true, paint: TAN, slab: [0.24, 0xb3aa9b], worn: 0.4,
  flats: { rail: 'bars', iron: 0xa3a29b, cloth: 0x2a7d62 },
  ring: [[-33, 18.4, 0], [-43.1, 11.7, 2], [-35.7, 1.2, 0], [-26.1, 6.8, 1]],
  frames: { K: { wall: 3 } },
  storeys: { 3: [[0.2, 'blind'], [5, 'flats'], [7.2, 'blind', { tint: 0x86776a }], [12.8, 'flats'], [13.5, 'blind']] },
  plain: [['K', 0, null, -0.8, 4.3, 0, 0x8d8376]],
  panes: [['K', 0.3, 2.3, 0.1, 2.8, 0.05, BIG, BAKERY], ['K', 2.6, 5, 0.1, 2.8, 0.05, BIG, BAKERY, 2], ['K', 5.7, 7.2, 0, 2.7, 0.05, DOOR], ['K', 7.6, 9, 0.1, 2.8, 0.05, SHOP, SMALL], ['K', 9.5, 12.1, 0.1, 2.8, 0.05, BIG, SMALL, 2]],
  boxes: [['K', 0, 13.5, 4.08, 4.3, 0, 1.2, 0xb3aa9b], ['K', 9.15, 9.5, -0.8, 4, 0, 0.15, 0xb51f2b], ['K', 12.1, 12.5, -0.8, 4, 0, 0.15, 0xb51f2b], ['K', 0, 13.5, 19.8, 20, 0, 1.3, 0xb9b0a2],
    ['K', X - 1.2, X + 1.2, -0.2, 2.5, Z - 1.1, Z + 1.1, 0xa9aca5], ['K', X - 2, X + 2, 2.42, 2.75, Z - 1.7, Z + 1.7, 0xc3202f], ['K', X - 1.75, X + 1.75, 2.75, 3.05, Z - 1.4, Z + 1.35, 0xe6e7e5], ['K', X - 1.4, X + 1.4, 3.05, 3.4, Z - 1.1, Z + 1, 0xe6e7e5], ['K', X - 1.1, X + 1.1, 3.4, 3.85, Z - 0.8, Z + 0.7, 0xc3202f], ['K', X - 1.75, X - 1.25, -0.1, 1.7, Z - 0.6, Z + 0.4, 0xb51f2b]],
  rails: [['K', -0.4, 13.4, 20, 0.95, 1.2, 'bars', 0xa3a29b], ['K', -0.5, 3.6, -0.1, 0.95, 5, 'bars', 0x2a2826]],
  cloths: [['K', 0, 5, 4.05, 1.3, 0.6, 0x6f6257], ['K', 0.3, 4.9, 19.6, 1.5, 0.7, 0x23805f], ['K', 7.3, 12.7, 19.6, 1.5, 0.6, 0x23805f], ['K', 0.3, 4.9, 16.5, 1.5, 0.6, 0x2a7a60], ['K', 7.3, 12.7, 16.5, 1.5, 0.8, 0x2a7a60]],
  boards: [['K', 0.2, 5, 2.85, 3.75, 0.08, 'nuts', 0.15], ['K', 7.6, 9, 2.85, 3.8, 0.08, 'hair', 0.4], ['K', 9.15, 12.5, 2.85, 4, 0.17, 'nobacco', 0.3],
    ['K', X - 1.15, X + 1.15, 0, 2.4, Z + 1.13, 'clover'], ['K', X - 2, X + 2, 2.43, 2.74, Z + 1.73, 'cola', 0.2], ['K', X - 1.75, X + 1.75, 2.77, 3.4, Z + 1.7, 'awning', 0.1, 0.62], ['K', X - 1.1, X + 1.1, 3.42, 3.83, Z + 0.73, 'wave', 0.2]],
  pictures: { nuts: [480, 90, nuts], hair: plate(140, 95, '#26282c', [['ΚΟΜΜΩΣΕΙΣ', 0.3, 'plain', 22, '#dfe6ee'], ['ΓΥΝΑΙΚΩΝ', 0.7, 'plain', 22, '#ef5a3a']]), nobacco: plate(330, 113, '#b51f2b', [['NOBACCO', 0.55, 'plain', 50, '#e6e2df']]), clover: [220, 230, clover], cola: [400, 31, cola(3)], awning: [350, 90, awning], wave: [220, 41, wave] },
  street: [['clear', 'K', 6, 4, 9, 'tree'], ['clear', 'K', X, Z, 2.4], ['mulberry', 'K', 0.4, 4.2, 0.9], ['bush', 'K', -1.2, 3.8, 1]],
  glows: [['K', 10.8, 1.3, 2.8, 2.2, 2, 1.1], ['K', X, Z + 2, 2.6, 2, 2, 1.2]],
};

const NAVY = 0x36425a;
const moda = (g, w, h) => { ground(g, w, h, '#36425a'), says(g, 'MODA PER DUE', w / 2, h * 0.52, w * 0.62, 'slab', h * 0.3, '#dcdcd8', 400); };
function dressed(g, w, h) {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#d8c84e'), f.addColorStop(0.35, '#c9b27c'), f.addColorStop(1, '#8d7a5e'), (g.fillStyle = f), g.fillRect(0, 0, w, h); box(g, '#efe58a', 0, h * 0.13, w, h * 0.05);
  ['#2b2f3a', '#b9a892', '#7c3434', '#d8d3c8', '#39424f'].forEach((c, k) => { const x = w * (0.12 + 0.19 * k); box(g, '#d9cbb4', x - 3, h * 0.36, 6, h * 0.1), box(g, c, x - w * 0.035, h * 0.43, w * 0.07, h * 0.24), box(g, k % 2 ? '#25262b' : c, x - w * 0.028, h * 0.66, w * 0.056, h * 0.2); });
  for (const x of [0, 0.333, 0.667, 1]) box(g, '#5a5b5c', w * x - 3, 0, 6, h); box(g, '#5a5b5c', 0, h - 6, w, 6);
}
function photoShop(g, w, h) { ground(g, w, h, '#cfd0d2'); (g.fillStyle = '#3c5f9e'), g.beginPath(), g.ellipse(w / 2, h * 0.17, h * 0.13, h * 0.1, 0, 0, 7), g.fill(); says(g, 'Digital Photo Express', w / 2, h * 0.47, w * 0.72, 'plain', h * 0.19, '#5d7fae'), says(g, 'ΚΩΤΣΗΣ', w * 0.58, h * 0.76, w * 0.4, 'plain', h * 0.21, '#c98a5c'); }
function grille(g, w, h) { ground(g, w, h, '#33353a'), box(g, '#77797f', w * 0.42, h * 0.08, w * 0.5, h * 0.72); (g.strokeStyle = '#8b6a6a'), (g.lineWidth = 1.5), g.beginPath(); for (let x = -h; x < w; x += 13) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h); g.stroke(); }
function brownDoor(g, w, h) { ground(g, w, h, '#77787c'), box(g, '#1f2023', w * 0.1, h * 0.09, w * 0.8, h * 0.91), box(g, '#5a2e26', w * 0.42, h * 0.32, w * 0.46, h * 0.68), box(g, '#c9b27a', w * 0.6, h * 0.58, w * 0.12, 4); for (const x of [0.25, 0.42, 0.88]) box(g, '#4a4c50', w * x, h * 0.09, 4, h * 0.91); box(g, '#4a4c50', w * 0.1, h * 0.3, w * 0.8, 5); }
const IVORY = 0xdbd0bd;
const modaHouse = {
  name: 'kifisias-larisis moda', at: AT, seed: 2384, levels: 6, gf: 4.1, fh: 3.1, back: 0, first: 1, sun: true, paint: IVORY, slab: [0.24, 0xd3ccbf],
  flats: { rail: 'bars', iron: 0xa9aba8, cloth: 0x2e5f9f },
  ring: [[-9.4, -38.7, 1], [-15, -22.7, 1], [-24.9, -20.6, 1], [-35, -28.6, 1], [-27.5, -45.4, 0]],
  frames: { K: { wall: 0 }, S: { wall: 1 }, L: { wall: 2 }, B: { wall: 3 } },
  storeys: { 0: [[6.8, 'flats', { tint: 0xd9b48c }], [10.5, 'blind'], [14, 'flats', { tint: 0xd9b48c }], [14.9, 'blind'], [16.95, 'flats', { tint: 0xc4c4c0, rail: 'glass', cloth: false }]], 1: [[10.12, 'flats']] },
  plain: [['K', 0, null, -0.8, 4.1, 0, 0xcfc6b5], ['S', 0, null, -0.8, 4.1, 0, 0xcfc6b5], ['L', 0, null, -0.8, 4.1, 0, 0xc6bdac], ['B', 0, null, -0.8, 4.1, 0, 0xc6bdac]],
  panes: [...column('K', 7.6, 9.6, 4.1, 3.1, 5), ['K', 0.3, 2.4, 0.1, 2.8, 0.05, BIG, CLOTHES, 2], ['S', 0.9, 2.2, 0.1, 3.1, 0.05, SHOP, CLOTHES], ['S', 2.6, 4.7, 0.1, 3.1, 0.05, BIG, CLOTHES],
    ['K', 15.2, 16.8, 0.1, 2.7, 0.05, SHOP, SMALL], ...[0.8, 4.8, 8.8].map((u) => ['L', u, u + 3, 0.1, 2.9, 0.05, BIG, SMALL, 2])],
  boxes: [['K', 14.75, 15.05, -0.8, 4, 0, 0.12, 0xe0ddd5], ['S', 4.75, 5.3, -0.8, 4, 0, 0.1, 0xbdb5a6], ['K', 0, 16.9, 19.6, 19.85, 0, 1, 0xd3ccbf], ['S', 0, 10.1, 19.61, 19.84, 0, 1, 0xd3ccbf]],
  cloths: [['K', 2.6, 6.7, 3.85, 1.6, 1.05, NAVY], ['K', 0.1, 2.5, 3.85, 1.6, 1.05, NAVY], ['S', 5.2, 10, 3.85, 1.6, 1.05, NAVY], ['K', 10.7, 14.8, 3.95, 1.5, 1.15, 0xcfd0d2], ['K', 0.4, 6.6, 7, 1.5, 1.7, 0x56627a], ['K', 10.7, 13.9, 7, 1.5, 1.5, 0x56627a], ['K', 2.8, 6.6, 10.1, 1.5, 1.6, 0x34528c], ['K', 0.4, 6.6, 19.4, 1.5, 1, 0x2b5ea6], ['K', 10.7, 13.9, 19.4, 1.5, 1.2, 0x2b5ea6], ['S', 0.3, 9.9, 19.4, 1.5, 1, 0x2b6bb4], ['S', 6.6, 9.9, 7, 1.5, 1.8, 0x66748c]],
  boards: [['K', 2.9, 6.3, 0.1, 2.8, 0.06, 'dressed', 0.35], ['S', 5.4, 9.8, 0.1, 2.8, 0.06, 'dressed', 0.35], ['K', 2.6, 6.7, 2.86, 3.8, 0, 'moda', 0.12, 'cloth'], ['S', 5.2, 10, 2.86, 3.8, 0, 'moda', 0.12, 'cloth'], ['K', 10.7, 14.8, 2.86, 3.9, 0, 'photoShop', 0.08, 'cloth'], ['K', 11, 14.4, 0, 2.8, 0.06, 'grille'], ['K', 7.3, 9.9, 0, 3.5, 0.06, 'brownDoor'], ['K', 15.1, 16.9, 2.85, 3.75, 0.08, 'optics', 0.2],
    ['S', 2.7, 4.6, 2.4, 2.95, 0.09, 'dalou', 0.1], ['S', 3.8, 4.9, 5.7, 6.2, 0.1, 'clinic', 0.15]],
  pictures: { dressed: [360, 220, dressed], moda: [400, 105, moda], photoShop: [390, 120, photoShop], grille: [230, 190, grille], brownDoor: [208, 280, brownDoor], optics: plate(190, 95, '#55565a', [['ΟΠΤΙΚΑ', 0.36, 'slab', 38, '#d9d9d6'], ['ΦΑΚΟΙ ΕΠΑΦΗΣ', 0.76, 'slab', 18, '#d9d9d6']]), dalou: plate(180, 52, '#b98a52', [['Dalou', 0.55, 'brush', 42, '#3a2a22']]), clinic: plate(100, 45, '#e3ebe8', [['ΙΑΤΡΕΙΟ', 0.5, 'plain', 18, '#2f7f78']]) },
  rails: [['K', 0.5, 4.2, -0.1, 0.95, 6.2, 'bars', 0x2a2826], ['K', 8.5, 16.5, -0.1, 0.95, 6.2, 'bars', 0x2a2826]],
  street: [['clear', 'K', 8, 4, 10, 'tree'], ['clear', 'S', 5, 4, 6, 'tree'], ['mulberry', 'K', 12.8, 5.4, 1], ['mulberry', 'S', 3.2, 3.9, 0.9], ['mulberry', 'L', 10.5, 3.4, 0.9], ['basket', 'K', 7, 5.4]],
  glows: [['S', 7.5, 1.4, 3.4, 4, 2.3, 1.2], ['K', 4.4, 1.4, 3, 3, 2.1, 1.2], ['S', 3.4, 1.3, 2.6, 2, 2, 1.3]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '28_20': { 32284: keys, 20497: kioskHouse }, '29_20': { 14671: pawnHouse }, '28_19': { 20508: outlet, 2384: modaHouse } };
