// Τριών Ιεραρχών with Ηρακλειδών and Θεσσαλονίκης, by the flyover. Measured on Mapillary 430482362317931, 192694083144124, 1505036959917777 (August 2022), 429988102264141, 105412168796274 (March 2022), 1395580497568066, 710023196820363, 466343878562917, 148100031104125, 501964724948010 and 703379737598734 (February 2022), 520622799581232, 1809146249281925 and 483327956582439 (November 2021).
// The map has the white house of the tattoo shop in one piece with the two blocks of flats behind it. Here the ring is that of the flats, and the white house stands before it on frames of its own (C, H, I): it has half their height.
import { BIG, CAFE, DOOR, OFFICE, ground, plate, says } from './draw.js';

const AT = [-1853, -40];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const shade = (g, x, y, w, h, a, b) => { const f = g.createLinearGradient(x, y, x + w * 0.4, y + h); f.addColorStop(0, a), f.addColorStop(1, b), (g.fillStyle = f), g.fillRect(x, y, w, h); };
const slats = (g, x, y, w, h, col, dark) => { (g.fillStyle = col), g.fillRect(x, y, w, h), (g.fillStyle = dark); for (let k = y + 3; k < y + h; k += 7) g.fillRect(x, k, w, 2); };
const brick = (g, w, h, m) => { ground(g, w, h, '#a9654f'); const r = dice(9); for (let y = 0, k = 0; y < h; y += m * 0.09, k++) for (let x = (k % 2) * m * -0.13; x < w; x += m * 0.27) (g.fillStyle = ['#b06d56', '#9c5945', '#a4614c', '#b87a62'][Math.floor(4 * r())]), g.fillRect(x + 1, y + 1, m * 0.27 - 2, m * 0.09 - 2); };
/** Letters that nobody can read, as they are sprayed: fat, with an edge. */
function tag(g, x, y, w, h, fill, edge, seed) {
  const r = dice(seed), n = 5; g.lineJoin = g.lineCap = 'round';
  for (const [col, wide] of [[edge, h * 0.2], [fill, h * 0.11]]) {
    const q = dice(seed); (g.strokeStyle = col), (g.lineWidth = wide), g.beginPath();
    for (let k = 0; k < n; k++) { const a = x + (w * (k + 0.25)) / n; g.moveTo(a, y + h * (0.1 + 0.2 * q())); for (let j = 0; j < 4; j++) g.lineTo(a + (w / n) * (q() - 0.1), y + h * (0.1 + 0.8 * q())); }
    g.stroke();
  }
  (g.strokeStyle = edge), (g.lineWidth = 1.5), g.beginPath(); for (let k = 0; k < 9; k++) g.moveTo(x + w * r(), y + h * r()), g.lineTo(x + w * r(), y + h * r()); g.stroke();
}
const scrawl = (g, x, y, w, h, col, seed) => { const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = 2.5), (g.lineCap = 'round'), g.beginPath(), g.moveTo(x, y + h * r()); for (let k = 1; k < 9; k++) g.quadraticCurveTo(x + (w * (k - r())) / 8, y + h * r(), x + (w * k) / 8, y + h * r()); g.stroke(); };

function triple(g, w, h) {
  ground(g, w, h, '#f0eee8'); (g.fillStyle = '#c9c5bb'), g.fillRect(0, h - 7, w, 7);
  for (const [a, b] of [[0.05, 0.27], [0.31, 0.69], [0.73, 0.95]]) shade(g, w * a, h * 0.08, w * (b - a), h * 0.83, '#8ea0ac', '#39434c'), (g.strokeStyle = '#fbfaf6'), (g.lineWidth = 5), g.strokeRect(w * a, h * 0.08, w * (b - a), h * 0.83);
  (g.fillStyle = '#fbfaf6'), g.fillRect(w * 0.49, h * 0.08, w * 0.02, h * 0.83);
}
const plaque = (text) => (g, w, h) => {
  ground(g, w, h, '#f0dfc6'), (g.strokeStyle = '#fbf3e6'), (g.lineWidth = 6), g.strokeRect(3, 3, w - 6, h - 6), (g.strokeStyle = '#c9b7a4'), (g.lineWidth = 1.5), g.strokeRect(7, 7, w - 14, h - 14);
  says(g, text, w / 2 + 2, h * 0.55 + 2, w * 0.84, 'fat', h * 0.6, '#7d5a52'), says(g, text, w / 2, h * 0.55, w * 0.84, 'fat', h * 0.6, '#a01c26');
};
/** One bay of the ground floor: bricks with an arch in them. */
const arch = (shut, m = 90) => (g, w, h) => {
  brick(g, w, h, m); const a = w * 0.1, b = w * 0.9, s = h * 0.4, way = () => { g.beginPath(), g.moveTo(a, h), g.lineTo(a, s), g.quadraticCurveTo(a + (b - a) * 0.1, h * 0.11, w / 2, h * 0.1), g.quadraticCurveTo(b - (b - a) * 0.1, h * 0.11, b, s), g.lineTo(b, h), g.closePath(); };
  g.save(), way(), g.clip(), shade(g, a, 0, b - a, h, '#4d5557', '#1d2224');
  if (shut) { (g.strokeStyle = 'rgba(170,170,165,.45)'), (g.lineWidth = 1), g.beginPath(); for (let x = -h; x < w; x += 9) g.moveTo(x, s), g.lineTo(x + h, s + h), g.moveTo(x + h, s), g.lineTo(x, s + h); g.stroke(); }
  (g.strokeStyle = '#ece9e2'), (g.lineWidth = 5), g.beginPath(), g.moveTo(a, s), g.lineTo(b, s); for (const k of [0.36, 0.64]) g.moveTo(w * k, 0), g.lineTo(w * k, s); g.stroke(), g.restore();
  way(), (g.strokeStyle = '#d9d2c4'), (g.lineWidth = 8), g.stroke();
};
function greenArch(g, w, h) { arch(false)(g, w, h); (g.fillStyle = '#9fb3a0'), g.fillRect(w * 0.16, h * 0.42, w * 0.68, h * 0.58), (g.strokeStyle = '#e7e9e2'), (g.lineWidth = 5); for (const k of [0.16, 0.5]) g.strokeRect(w * k, h * 0.42, w * 0.34, h * 0.6); scrawl(g, w * 0.02, h * 0.45, w * 0.1, h * 0.2, '#25232a', 5); }
const sprayed = (kind) => (g, w, h) => {
  brick(g, w, h, 90), slats(g, w * 0.09, 0, w * 0.82, h, '#8b8d8c', '#626566');
  if (kind) { (g.fillStyle = '#5c4b9b'), g.fillRect(0, h * 0.5, w * 0.1, h * 0.5), (g.fillStyle = '#6a57ab'), g.fillRect(w * 0.88, h * 0.3, w * 0.12, h * 0.6); for (let k = 0; k < 14; k++) (g.fillStyle = ['#39a7c9', '#e0b544', '#4b63b5', '#7ac0cf'][k % 4]), g.beginPath(), g.arc(w * (0.12 + 0.055 * k), h * (0.5 + 0.12 * (k % 4)), h * 0.1, 0, 7), g.fill(); tag(g, w * 0.12, h * 0.25, w * 0.76, h * 0.68, '#58b9d8', '#1c2a55', 77); }
  else { const r = dice(23); for (let k = 0; k < 46; k++) (g.strokeStyle = k % 3 ? '#17181a' : '#e4e4e1'), (g.lineWidth = 2 + 6 * r()), g.beginPath(), g.arc(w * (0.14 + 0.72 * r()), h * (0.32 + 0.6 * r()), h * (0.03 + 0.08 * r()), 6 * r(), 6 * r() + 3), g.stroke(); scrawl(g, w * 0.91, h * 0.2, w * 0.09, h * 0.3, '#c22a45', 8); (g.fillStyle = '#2f8d63'), g.beginPath(), g.ellipse(w * 0.955, h * 0.62, w * 0.035, h * 0.2, 0, 0, 7), g.fill(); }
};
const school = plate(380, 88, '#eceae5', [['ΣΧΟΛΗ ΟΔΗΓΩΝ', 0.38, 'fat', 44, '#c2222c'], ['0 0 0 0 0 0 0', 0.8, 'plain', 14, '#8d8a88']]);
const theory = plate(340, 88, '#e6e5e1', [['ΚΕ.Θ.Ε.Υ.Ο.', 0.22, 'plain', 21, '#5b2a30'], ['ΚΕΝΤΡΟ ΘΕΩΡΗΤΙΚΗΣ ΕΚΠΑΙΔΕΥΣΗΣ', 0.53, 'plain', 19, '#c2333a'], ['ΥΠΟΨΗΦΙΩΝ ΟΔΗΓΩΝ', 0.81, 'plain', 19, '#c2333a']]);
function paradise(g, w, h) { ground(g, w, h, '#f0dfc6'), says(g, 'PARADISE', w * 0.57, h * 0.27, w * 0.72, 'didot', h * 0.44, '#4b4640'), (g.fillStyle = '#d5562c'), g.fillRect(w * 0.06, h * 0.08, w * 0.09, h * 0.18), (g.fillStyle = '#2d8a7c'), g.fillRect(w * 0.06, h * 0.26, w * 0.09, h * 0.16), (g.fillStyle = '#26357e'), g.fillRect(0, h * 0.55, w, h * 0.45), says(g, 'ΤΕΝΤΟΠΑΝΑ ΙΤΑΛΙΑΣ', w / 2, h * 0.79, w * 0.92, 'plain', h * 0.32, '#f1f1f1'); }
function upright(g, w, h) { ground(g, w, h, '#f0dfc6'), (g.strokeStyle = '#fbf3e6'), (g.lineWidth = 7), g.strokeRect(4, 4, w - 8, h - 8); says(g, 'Αφοί', w / 2, h * 0.09, w * 0.7, 'plain', w * 0.3, '#a01c26'); [...'ΜΙΧΑ'].forEach((c, k) => says(g, c, w / 2, h * (0.25 + k * 0.17), w, 'fat', w * 0.62, '#a01c26')); says(g, '1970', w / 2, h * 0.92, w * 0.8, 'fat', w * 0.3, '#a01c26'); }
const tents = plate(420, 118, '#d3cfcf', [['ΤΕΝΤΕΣ', 0.3, 'fat', 52, '#5b2147'], ['ΕΠΙΠΛΑ ΚΗΠΟΥ', 0.74, 'fat', 44, '#5b2147']]);
function garage(g, w, h) { ground(g, w, h, '#26272c'); for (let k = 0; k < 9; k++) (g.fillStyle = '#75827f'), g.fillRect(w * (0.03 + 0.105 * k), h * 0.1, w * 0.09, h * 0.1), (g.fillStyle = '#1b1c20'), g.fillRect(w * (0.03 + 0.105 * k), h * 0.26, 2, h * 0.7); for (const x of [0.36, 0.68]) (g.fillStyle = '#d6d6d2'), g.fillRect(w * x, h * 0.4, w * 0.1, h * 0.2), (g.strokeStyle = '#26272c'), (g.lineWidth = 4), g.beginPath(), g.arc(w * (x + 0.05), h * 0.5, h * 0.065, 0, 7), g.stroke(), says(g, 'P', w * (x + 0.05), h * 0.505, 40, 'plain', h * 0.1, '#26272c'); }

const CREAM = 0xe6d0b3, YELLOW = 0xe6dbab, BRICK = 0xa9654f, LINE = 0xf0eade, cols = [2.4, 6.7, 10.9, 15.05];
const michas = {
  name: 'ierarchon michas', at: AT, seed: 4127, levels: 4, gf: 4.3, fh: 3.35, back: 0, first: 9, paint: CREAM,
  ring: [[-0.7, 20.5, 1], [15.6, 20.05, 1], [17.1, 22.2, 1], [9.7, 29.5, 0], [7.6, 28, 0]],
  frames: { M: { wall: 0 }, N: { wall: 1 }, E: { wall: 2 } },
  storeys: { 0: [[16.31, 'blind']], 1: [[2.62, 'blind', { tint: YELLOW }]], 2: [[10.39, 'blind', { tint: 0xe0d9cb }]] },
  plain: [['M', 0, null, -0.8, 4.3, 0, BRICK], ['N', 0, null, -0.8, 4.3, 0, BRICK], ['E', 0, null, -0.8, 4.3, 0, 0xd8c7a6]],
  panes: [],
  boxes: [
    ...[[0, 0.5], [4.25, 4.85], [8.5, 9.1], [12.7, 13.3], [16.5, 17.11]].map(([a, z]) => ['M', a, z, 4.35, 14.5, 0, 0.09, YELLOW]), ['N', 0, 0.35, 4.35, 14.5, 0, 0.08, CREAM], ['N', 2.27, 2.62, 4.35, 14.5, 0, 0.08, CREAM],
    ['M', 0, 17.11, 4.14, 4.36, 0, 0.18, LINE], ['N', 0, 2.62, 4.15, 4.35, 0, 0.17, LINE],
    ['M', 0, 17.11, 13.25, 13.38, 0, 0.14, LINE], ['M', 0, 17.11, 14.35, 14.6, -0.3, 0.2, YELLOW], ['N', 0, 2.62, 14.36, 14.59, -0.3, 0.19, YELLOW],
    // the round gable over the two bays in the middle
    ...Array.from({ length: 16 }, (_, k) => { const u = 4.9 + k * 0.5, t = (u + 0.25 - 8.9) / 4.05; return ['M', u, u + 0.5, 14.6, 14.66 + 1.35 * Math.sqrt(1 - t * t), -0.3, 0.1, k % 2 ? CREAM : 0xe3cab1]; }),
    ...cols.flatMap((c) => [-0.9, -0.3, 0.3, 0.9].map((d) => ['M', c + d - 0.1, c + d + 0.1, 13.65, 14.1, 0, 0.03, 0x9db9b9])),
    // the awnings rolled up: dark red cloth with a white bar before it
    ...[[0.5, 4.3], [4.8, 8.6]].flatMap(([a, z]) => [['M', a, z, 3.86, 4.12, 0, 0.6, 0x5a1a2a], ['M', a - 0.05, z + 0.05, 3.7, 3.86, 0.5, 0.66, 0xe6e4e0]]), ['N', 0.3, 2.3, 3.9, 4.1, 0, 0.5, 0xd9dcdf],
    ['E', 0, 10.35, 3.3, 3.75, 0, 0.4, 0x1c1c20], ['E', 0, 4.2, -0.8, 2.85, 0, 0.3, 0xdccaa6], ['E', 0, 4.2, 2.85, 2.95, 0, 0.34, 0xb9b4a8], ['E', 2.9, 3.9, 0.9, 2.1, 0.3, 0.55, 0x9b9a96],
    ...[[3.7, 4.8], [5.05, 6.15]].map(([a, z]) => ['E', a, z, 4.15, 4.9, 0.02, 0.4, 0xd9d9d4]), ['E', 3.3, 9.1, 5.2, 6.7, 0, 0.3, 0xb4b2b2],
    ['M', 12.75, 13.3, 2.3, 2.85, 0.02, 0.35, 0xd9d9d4], ['M', 12.75, 13.3, 1.65, 2.2, 0.02, 0.35, 0xcfcfca],
  ],
  boards: [
    ...cols.flatMap((c) => [5.1, 8.3, 11.45].map((y) => ['M', c - 1.15, c + 1.15, y, y + 1.6, 0.07, 'triple', 0.05])), ...[5.75, 11.6].map((y) => ['N', 0.6, 2.02, y, y + 1.75, 0.07, 'pair', 0.05]), ...[8, 11.4].map((y) => ['E', 0.4, 1.8, y, y + 1.4, 0.05, 'pair']), ['E', 0.5, 1.8, 4.3, 5.6, 0.05, 'grille'], ['N', 0.75, 1.9, 4.75, 5.35, 0.07, 'calbari'], ['M', 1.25, 3.55, 4.42, 4.98, 0.1, 'net', 0.1],
    ...cols.map((c) => ['M', c - 1.15, c + 1.15, 10.35, 11.05, 0.08, 'number']), ['M', 5.55, 7.85, 7.2, 7.95, 0.08, 'house'], ['M', 9.75, 12.05, 7.2, 7.95, 0.08, 'awning'], ['M', 5.55, 7.85, 4.42, 4.95, 0.1, 'gross'], ['M', 9.75, 12.05, 4.42, 4.95, 0.1, 'retail'], ['M', 13.95, 16.15, 4.42, 4.98, 0.1, 'paradise'],
    ['M', 6.8, 11, 14.58, 15.5, 0.13, 'brothers', 0.05], ['N', 0.72, 1.9, 7.85, 11.35, 0.09, 'upright', 0.05],
    ['M', 0.3, 4.3, 0, 3.9, 0.05, 'arch', 0.12], ['M', 4.65, 8.65, 0, 3.9, 0.05, 'lattice', 0.05], ['M', 8.9, 12.7, 0, 3.15, 0.05, 'blue'], ['M', 8.95, 12.7, 3.2, 4.1, 0.12, 'school', 0.1], ['M', 13.3, 17.1, 0, 3.15, 0.05, 'black'], ['M', 13.35, 16.9, 3.2, 4.1, 0.12, 'theory', 0.1],
    ['N', 0.02, 2.6, 0, 3.9, 0.05, 'greenArch', 0.05], ['E', 5.3, 10.3, -0.2, 3.3, 0.06, 'garage'], ['E', 4.25, 5.25, -0.1, 3.3, 0.05, 'way'], ['E', 1.5, 2.8, 0.9, 2.3, 0.32, 'pink'], ['E', 0.5, 1.1, 0, 2.7, 0.45, 'parking', 0.15], ['E', 3.35, 9.05, 5.24, 6.66, 0.32, 'tents', 0.1],
  ],
  pictures: { triple: [184, 128, triple], number: [207, 63, plaque('0000000')], house: [207, 68, plaque('ΟΙΚΟΣ')], awning: [207, 68, plaque('ΤΕΝΤΑΣ')], gross: [207, 48, plaque('ΧΟΝΔΡΙΚΗ')], retail: [207, 48, plaque('ΛΙΑΝΙΚΗ')], paradise: [242, 62, paradise],
    brothers: [380, 83, (g, w, h) => { ground(g, w, h, '#e4cbb2'), says(g, 'Αφοί', w * 0.2, h * 0.52, w * 0.3, 'plain', h * 0.6, '#a01c26'), says(g, 'ΜΙΧΑ', w * 0.67, h * 0.52, w * 0.6, 'fat', h * 0.86, '#a01c26'); }], upright: [98, 298, upright],
    arch: [360, 351, arch(false)], lattice: [360, 351, arch(true)], blue: [342, 284, sprayed(1)], black: [342, 284, sprayed(0)], school, theory, greenArch: [236, 351, greenArch], grille: [110, 110, (g, w, h) => { ground(g, w, h, '#4a5052'), (g.fillStyle = '#eceae4'); for (let k = 0; k < 8; k++) g.fillRect((w * k) / 7 - 3, 0, 5, h); g.fillRect(0, 0, w, 6), g.fillRect(0, h - 6, w, 6); }],
    pair: [128, 158, (g, w, h) => { ground(g, w, h, '#f0eee8'), shade(g, w * 0.09, h * 0.07, w * 0.38, h * 0.85, '#8ea0ac', '#39434c'), shade(g, w * 0.53, h * 0.07, w * 0.38, h * 0.85, '#8ea0ac', '#39434c'); }], calbari: plate(150, 78, '#ecdccb', [['calbari', 0.4, 'round', 40, '#d8433a'], ['ıııııııııı', 0.78, 'plain', 14, '#4a68a8']]),
    net: [230, 56, (g, w, h) => { ground(g, w, h, '#f0dfc6'); ['#6a3f96', '#3f63b0', '#5aa04a', '#e08a34'].forEach((c, k) => { (g.strokeStyle = c), (g.lineWidth = 7), (g.lineCap = 'round'), g.beginPath(), g.arc(w * (0.09 + 0.06 * k), h * 0.5, h * 0.24, k, k + 2.6), g.stroke(); }); says(g, 'Ten Cate', w * 0.68, h * 0.52, w * 0.56, 'round', h * 0.5, '#4a58a0'); }],
    way: [90, 300, (g, w, h) => { ground(g, w, h, '#d9d2c0'), shade(g, w * 0.2, h * 0.14, w * 0.7, h * 0.86, '#8f8a7e', '#4e4b46'); }], pink: [130, 140, (g, w, h) => { ground(g, w, h, '#d8d6d0'), (g.fillStyle = '#cf9f88'), g.fillRect(w * 0.1, h * 0.1, w * 0.8, h * 0.8); }],
    parking: [72, 320, (g, w, h) => { ground(g, w, h, '#e9e9ea'), (g.fillStyle = '#c9342c'), g.fillRect(0, 0, w, h * 0.08); [...'ΓΚΑΡΑΖ'].forEach((c, k) => says(g, c, w / 2, h * (0.15 + 0.105 * k), w * 0.8, 'fat', h * 0.105, '#22387e')); says(g, 'ΕΙΣΟΔΟΣ', w / 2, h * 0.79, w * 0.86, 'plain', 14, '#22387e'), says(g, '24', w / 2, h * 0.91, w * 0.8, 'fat', 34, '#c9342c'); }], garage: [380, 211, garage], tents },
  street: [['clear', 'M', -3.1, 0.2, 2, 'tree'], ['clear', 'E', 11.5, 8.5, 1.5, 'tree'], ['clear', 'M', 8.8, 11.8, 3.5, 'tree'], ['cabinet', 'M', 11.4, 2.6], ['cabinet', 'M', 12.6, 2.6]],
  glows: [['M', 2.3, 1.2, 2.6, 2, 1.7, 1.3]],
};

// The map gives the slanted corner 2 m; in the photographs it carries an arch, a window and the upright name. It has got its width from the long front, whose bays move closer together for it.
for (const list of [michas.boxes, michas.boards]) for (const b of list) if (b[0] === 'M') (b[1] *= 16.31 / 17.11), (b[2] *= 16.31 / 17.11);

const FLAME = 0xdca24e, PALE = 0xe2cfa6;
function safe(g, w, h) {
  ground(g, w, h, '#ecd48f'), (g.strokeStyle = '#5c5a50'), (g.lineWidth = 4), g.strokeRect(2, 2, w - 4, h - 4);
  says(g, 'SAFE', w * 0.29, h * 0.36, w * 0.46, 'didot', h * 0.44, '#1f7fae'), says(g, 'GAS', w * 0.81, h * 0.36, w * 0.32, 'didot', h * 0.44, '#1f7fae');
  for (const [col, k] of [['#d2401f', 1], ['#f2a02c', 0.62]]) (g.fillStyle = col), g.beginPath(), g.moveTo(w * 0.59, h * (0.54 - 0.46 * k)), g.quadraticCurveTo(w * (0.59 + 0.06 * k), h * 0.32, w * (0.59 + 0.04 * k), h * 0.54), g.lineTo(w * (0.59 - 0.04 * k), h * 0.54), g.quadraticCurveTo(w * (0.59 - 0.06 * k), h * 0.34, w * 0.59, h * (0.54 - 0.46 * k)), g.fill();
  says(g, 'ΣΥΣΚΕΥΕΣ & ΕΓΚΑΤΑΣΤΑΣΕΙΣ ΦΥΣΙΚΟΥ ΑΕΡΙΟΥ', w / 2, h * 0.7, w * 0.92, 'plain', h * 0.14, '#b3282a'), says(g, 'τηλ.: 000 0000 000', w * 0.8, h * 0.88, w * 0.32, 'plain', h * 0.11, '#4a5580');
}
function chrome(g, w, h) {
  slats(g, 0, 0, w, h, '#2c2a2d', '#201f22'); g.lineJoin = 'bevel', g.lineCap = 'butt'; const X = (x) => x * w, Y = (y) => y * h;
  // three fat silver blocks with a black and a red edge
  for (const [col, wide] of [['#a51f33', 0.36], ['#121214', 0.29], ['#cdced0', 0.18]]) {
    (g.strokeStyle = col), (g.lineWidth = h * wide), g.beginPath();
    for (const line of [[[0.1, 0.4], [0.21, 0.24], [0.2, 0.86], [0.29, 0.62]], [[0.6, 0.24], [0.4, 0.26], [0.52, 0.52], [0.36, 0.82], [0.58, 0.76]], [[0.68, 0.3], [0.9, 0.22], [0.76, 0.55], [0.92, 0.7], [0.74, 0.86]]]) line.forEach(([x, y], k) => (k ? g.lineTo(X(x), Y(y)) : g.moveTo(X(x), Y(y))));
    g.stroke();
  }
  scrawl(g, w * 0.04, h * 0.01, w * 0.3, h * 0.08, '#d9d9d6', 6), scrawl(g, w * 0.62, h * 0.88, w * 0.1, h * 0.08, '#d9d9d6', 9);
}
function red(g, w, h) { ground(g, w, h, '#c22a2c'), (g.fillStyle = '#e2d3ae'), g.fillRect(0, 0, w, h * 0.12), scrawl(g, w * 0.05, 0, w * 0.6, h * 0.12, '#2f9a8c', 4); tag(g, w * 0.08, h * 0.2, w * 0.84, h * 0.4, '#e9e6e2', '#c22a2c', 33), tag(g, w * 0.1, h * 0.58, w * 0.8, h * 0.34, '#e9e6e2', '#8f1c22', 58); }
const panel = (g, w, h) => { ground(g, w, h, '#dfe1e0'), (g.strokeStyle = '#a9aba8'), (g.lineWidth = 3), g.strokeRect(2, 2, w - 4, h - 4), g.beginPath(), g.moveTo(w * 0.62, 0), g.lineTo(w * 0.62, h), g.stroke(), (g.fillStyle = '#8b9092'), g.fillRect(w * 0.68, h * 0.08, w * 0.26, h * 0.3); };
function posters(g, w, h) { ground(g, w, h, '#8f4a48'); const r = dice(14); for (let k = 0; k < 90; k++) (g.fillStyle = ['#b9b2a6', '#7d3f42', '#9aa3a6', '#5b5f6b', '#a86a5e', '#c9c3b6'][k % 6]), g.save(), g.translate(w * r(), h * r()), g.rotate(0.24 * (r() - 0.5)), g.fillRect(-w * 0.1, -h * 0.05, w * (0.08 + 0.14 * r()), h * (0.03 + 0.09 * r())), g.restore(); tag(g, w * 0.06, h * 0.34, w * 0.86, h * 0.26, '#c06a78', '#3a2230', 14); scrawl(g, w * 0.08, h * 0.68, w * 0.8, h * 0.2, '#26262a', 3); }
const dark = (n) => (g, w, h) => { ground(g, w, h, '#b9b3a2'); for (let k = 0; k < n; k++) shade(g, (w * k) / n + 4, 4, w / n - 8, h - 8, '#7f8987', '#454d4e'); };
function parquet(g, w, h) {
  ground(g, w, h, '#26252b'); (g.fillStyle = '#7d3d4a'); for (let k = 0; k < 6; k++) g.save(), g.translate(w * (0.11 + 0.035 * k), h * (0.42 + 0.03 * k)), g.rotate(-0.5), g.fillRect(0, 0, w * 0.022, h * 0.26), g.restore();
  (g.strokeStyle = '#d59aa0'), (g.lineWidth = h * 0.03), (g.lineCap = 'round'), g.beginPath(), g.moveTo(w * 0.31, h * 0.1), g.quadraticCurveTo(w * 0.12, h * 0.04, w * 0.08, h * 0.24), g.quadraticCurveTo(w * 0.07, h * 0.4, w * 0.13, h * 0.32), g.quadraticCurveTo(w * 0.16, h * 0.24, w * 0.1, h * 0.24), g.moveTo(w * 0.18, h * 0.12), g.lineTo(w * 0.16, h * 0.42), g.moveTo(w * 0.25, h * 0.12), g.lineTo(w * 0.25, h * 0.42), g.stroke();
  says(g, 'αρκέτα', w * 0.44, h * 0.31, w * 0.34, 'round', h * 0.27, '#a55c69'), says(g, 'Πρίγκουρης', w * 0.53, h * 0.56, w * 0.54, 'round', h * 0.27, '#ece9e4');
  ['ΔΑΠΕΔΑ', 'ΠΑΡΚΕΤΑ', 'LAMINATE'].forEach((t, k) => says(g, t, w * 0.9, h * (0.34 + 0.12 * k), w * 0.15, 'didot', h * 0.09, '#d9d6d0')), (g.fillStyle = '#cfcbc6'), g.fillRect(w * 0.02, h * 0.77, w * 0.96, 2), says(g, 'www.prigkouris.gr', w * 0.42, h * 0.88, w * 0.5, 'didot', h * 0.13, '#dddad4');
}
function lattice(g, w, h) { ground(g, w, h, '#17171a'), shade(g, w * 0.03, h * 0.05, w * 0.94, h * 0.9, '#3b3f40', '#141517'); (g.strokeStyle = 'rgba(150,150,150,.5)'), (g.lineWidth = 1), g.beginPath(); for (let x = -h; x < w; x += 9) g.moveTo(x, h * 0.05), g.lineTo(x + h, h), g.moveTo(x + h, h * 0.05), g.lineTo(x, h); g.stroke(), (g.fillStyle = '#b5b3ae'), g.fillRect(w * 0.03, h * 0.04, w * 0.94, 4); }
function entrance(g, w, h) { ground(g, w, h, '#e9e7e1'); for (const x of [0.05, 0.74]) shade(g, w * x, h * 0.2, w * 0.21, h * 0.72, '#6a5650', '#3a2f2e'); (g.fillStyle = '#5b4a47'), g.fillRect(w * 0.05, h * 0.03, w * 0.9, h * 0.13), (g.strokeStyle = '#bdbab2'), (g.lineWidth = 3), g.strokeRect(w * 0.3, h * 0.2, w * 0.4, h * 0.77); }
function dance(g, w, h) {
  ground(g, w, h, '#1b1b1f'); for (let k = 0; k < 4; k++) shade(g, w * (0.02 + 0.245 * k), h * 0.02, w * 0.22, h * 0.36, '#a3aaa9', '#5e6666');
  g.save(), (g.strokeStyle = '#d8d5d6'), (g.lineWidth = 3), g.beginPath(), g.ellipse(w * 0.17, h * 0.47, w * 0.11, h * 0.045, -0.2, 0, 7), g.stroke(), g.restore(), says(g, 'Danzarin', w * 0.62, h * 0.47, w * 0.56, 'tight', h * 0.1, '#f2f1ee');
  shade(g, w * 0.03, h * 0.56, w * 0.94, h * 0.42, '#3d3f44', '#17181b'), (g.fillStyle = '#c9c7c2'); for (let k = 0; k < 6; k++) g.fillRect(w * 0.12, h * (0.62 + 0.045 * k), w * (0.16 + 0.05 * (k % 3)), 3); (g.fillStyle = '#0f0f11'), g.fillRect(w * 0.49, h * 0.56, 5, h * 0.42);
}
const up = [0, 1, 2, 3, 4].map((k) => 5.2 + 2.8 * k);
const gas = {
  name: 'ierarchon safe gas', at: AT, seed: 4128, levels: 6, gf: 5.2, fh: 2.8, back: 0, first: 1, sun: true, paint: PALE, slab: [0.5, FLAME],
  ring: [[-19.7, 35, 1], [-9.4, 20.5, 1], [-0.7, 20.5, 0], [7.6, 28, 2], [5, 33.4, 2], [6.2, 34.8, 2], [4.5, 38.8, 2], [3, 38.2, 2], [-0.7, 45.4, 2], [-3.9, 43, 2], [-5.2, 44.9, 0]],
  frames: { L: { wall: 0 }, F: { wall: 1 } },
  storeys: { 0: [[8.9, 'flats', { deep: 1.7 }], [17.79, 'flats', { deep: 1.7 }]], 1: [[1, 'blind'], [8.7, 'flats', { deep: 1.7 }]] },
  plain: [['F', 0, null, -0.8, 5.2, 0, PALE], ['L', 0, null, -0.8, 5.2, 0, PALE]],
  panes: [],
  boxes: [
    // the orange band between the storeys, and the smoked glass along the balconies
    ...up.flatMap((y) => [['F', 0, 1, y + 2, y + 2.8, 0, 0.03, FLAME], ['F', 1.02, 8.7, y + 0.3, y + 0.85, 1.72, 1.76, 0x7b7e82], ['L', 0.02, 17.75, y + 0.3, y + 0.85, 1.72, 1.76, 0x7b7e82], ['F', 1.02, 8.7, y + 1.02, y + 1.1, 1.71, 1.78, 0xe6e6e4], ['L', 0.02, 17.75, y + 1.02, y + 1.1, 1.71, 1.78, 0xe6e6e4]]),
    ['F', 0, 0.2, -0.8, 5.2, 0, 0.1, 0xd9c598], ['F', 6.05, 6.3, -0.8, 5.2, 0, 0.1, 0xd9c598], ['F', 8.35, 8.7, -0.8, 5.2, 0, 0.1, 0xd9c598], ['L', 2.25, 2.5, -0.8, 5.2, 0, 0.12, 0xd9c598], ['L', 14.6, 15, -0.8, 5.2, 0, 0.14, 0xcfb487], ['L', 17.4, 17.79, -0.8, 5.2, 0, 0.14, 0xcfb487], ['L', 2.5, 7.3, -0.8, 0.15, 0, 0.1, 0xb9b0a4],
    ['L', 2.5, 7.3, 2.6, 2.95, 0, 0.12, 0x1f1f24], ['L', 4.75, 5.05, 0, 2.6, 0, 0.12, 0x1f1f24], ['L', 7.4, 7.75, -0.8, 2.9, 0, 0.08, 0x7f897c],
  ],
  cloths: [['L', 7.6, 9.9, 4.9, 1.1, 1, 0xa56a50], ['L', 2, 5, 10.75, 1.5, 0.5, 0xd8aa62], ['L', 8.6, 13, 10.75, 1.8, 1, 0xdfae62], ['L', 13.2, 17.3, 7.95, 1.8, 1.1, 0xe0b26a], ['L', 4.8, 9.2, 7.95, 1.5, 0.35, 0xc98f55], ['L', 9.6, 16.8, 13.55, 1.6, 0.6, 0xb9825c], ['L', 1.5, 9, 16.35, 1.6, 0.5, 0xc9a06a]],
  boards: [['F', 0.25, 6, 2.72, 4.3, 0.12, 'safe', 0.15], ['F', 0.25, 6, 4.36, 5.1, 0.06, 'four'], ['F', 6.35, 8.3, 2.72, 5.1, 0.06, 'one'], ['F', 0.25, 6, -0.1, 2.6, 0.06, 'chrome'], ['F', 6.35, 8.3, -0.1, 2.6, 0.06, 'posters'], ['L', 0.2, 2.2, 0, 2.45, 0.06, 'red'], ['L', 0.25, 2.15, 2.65, 4.6, 0.05, 'panel'],
    ['L', 2.52, 7.28, 2.95, 4.95, 0.16, 'parquet', 0.2], ['L', 2.55, 4.72, 0.15, 2.6, 0.06, 'lattice'], ['L', 5.08, 7.28, 0.15, 2.6, 0.06, 'lattice'], ['L', 7.8, 9.9, 0, 2.8, 0.06, 'entrance', 0.1], ['L', 10.2, 14.5, 0.05, 4.7, 0.06, 'dance', 0.2]],
  pictures: { safe: [580, 159, safe], four: [300, 39, dark(4)], one: [120, 146, dark(1)], chrome: [430, 202, chrome], posters: [130, 180, posters], red: [200, 245, red], panel: [120, 123, panel], parquet: [500, 210, parquet], lattice: [230, 220, lattice], entrance: [168, 224, entrance], dance: [344, 372, dance] },
  street: [['clear', 'F', 12.2, 11.4, 1.5, 'tree'], ['clear', 'F', 8.3, 18.3, 3.5, 'tree'], ['thicket', 'F', 9.6, 24, 0.25], ['thicket', 'F', 10.8, 23.9, 0.25]],
  glows: [['L', 12.4, 1.3, 2.8, 2, 1.8, 1.5]],
};

const WHITE = 0xe8e4d8, GREY = 0x6f6862;
const CLOTHS = [0x23a478, 0x1f9a70, 0x2b8f6c, 0x188f66];
function corrugated(g, w, h) { ground(g, w, h, '#ddd6c5'), (g.fillStyle = '#c3baa5'); for (let x = 0; x < w; x += 16) g.fillRect(x, 0, 7, h); (g.fillStyle = '#e9e5da'), g.fillRect(w * 0.3, h * 0.24, w * 0.4, h * 0.62), shade(g, w * 0.33, h * 0.29, w * 0.15, h * 0.52, '#7e878b', '#33393d'), shade(g, w * 0.52, h * 0.29, w * 0.15, h * 0.52, '#7e878b', '#33393d'); }
function shuttered(g, w, h) { corrugated(g, w, h), slats(g, w * 0.31, h * 0.25, w * 0.38, h * 0.6, '#7d5a48', '#5d4032'); }
function canteen(g, w, h) {
  // clear foil: the dark café behind it, chairs against the light of its far side, and a few creases
  shade(g, 0, 0, w, h, '#6b6a66', '#26262a'); const r = dice(6);
  for (let k = 0; k < 5; k++) (g.fillStyle = 'rgba(214,208,190,.30)'), g.fillRect(w * (0.06 + 0.19 * k), h * 0.1, w * 0.09, h * 0.3);
  (g.strokeStyle = '#a9a7a0'), (g.lineWidth = 2.5), g.beginPath();
  for (let k = 0; k < 17; k++) { const x = w * (0.02 + 0.057 * k + 0.012 * r()), y = h * (0.47 + 0.05 * r()); g.moveTo(x, h * 0.72), g.lineTo(x, y), g.lineTo(x + 15, y), g.lineTo(x + 15, h * 0.72), g.moveTo(x, y + 9), g.lineTo(x + 15, y + 9); }
  g.stroke(), (g.fillStyle = 'rgba(255,255,255,.13)'); for (let k = 0; k < 12; k++) { const x = w * r(); g.beginPath(), g.moveTo(x, 0), g.lineTo(x + 10, 0), g.lineTo(x + 34 * r(), h * 0.72), g.lineTo(x - 8, h * 0.72), g.fill(); }
  (g.fillStyle = '#6e1526'), g.fillRect(0, h * 0.72, w, h * 0.28), (g.fillStyle = 'rgba(0,0,0,.25)'); for (let k = 0; k < 40; k++) g.fillRect((w * k) / 40, h * 0.72, 4, h * 0.28);
  (g.fillStyle = '#d5d5d2'); for (let k = 0; k <= 4; k++) g.fillRect((w * k) / 4 - 3, 0, 5, h);
}
function menu(g, w, h) { ground(g, w, h, '#efece4'), (g.fillStyle = '#7d1c3a'), g.fillRect(0, 0, w, h * 0.17), says(g, 'ΚΑΦΕ', w / 2, h * 0.06, w * 0.9, 'plain', h * 0.055, '#f4eef0'), says(g, 'ΟΥΖΕΡΙ', w / 2, h * 0.125, w * 0.9, 'plain', h * 0.05, '#f4eef0'); ['#c98a3c', '#a8492c', '#8d9a4a', '#d6b06a'].forEach((c, k) => { (g.fillStyle = '#dcd6c9'), g.beginPath(), g.ellipse(w * 0.5, h * (0.28 + 0.19 * k), w * 0.38, h * 0.075, 0, 0, 7), g.fill(), (g.fillStyle = c), g.beginPath(), g.ellipse(w * 0.5, h * (0.275 + 0.19 * k), w * 0.26, h * 0.05, 0, 0, 7), g.fill(); }); }
function violet(g, w, h) { ground(g, w, h, '#cfc8bb'), tag(g, w * 0.05, h * 0.05, w * 0.9, h * 0.85, '#7b69b0', '#cac3d6', 51), tag(g, w * 0.1, h * 0.2, w * 0.8, h * 0.6, '#5a4a98', '#a99fce', 87); }
const five = [0, 1, 2, 3, 4].map((k) => 5.3 + 2.95 * k);
const green = {
  name: 'ierarchon green awnings', at: AT, seed: 31573, levels: 6, gf: 5.3, fh: 2.95, back: 0, first: 1, sun: true, paint: WHITE, slab: [0.28, 0xcfcabd],
  ring: [[39.5, -15.2, 1], [57.3, -15.3, 0], [55.8, 1.8, 2], [48, 2.2, 2], [47.4, -1.8, 0], [40.4, 14.3, 1], [25.8, 7.2, 1], [36.8, -11.7, 1], [39.4, -12.5, 1]],
  frames: { W: { wall: 6 }, S: { wall: 5 }, N: { wall: 0 }, Q: { wall: 7 }, R: { wall: 8 } },
  storeys: { 6: [[7.3, 'flats', { deep: 1.6 }], [14.6, 'flats', { deep: 1.6 }], [21.87, 'flats', { deep: 1.6 }]], 5: [[8, 'flats', { deep: 1.6 }], [16.24, 'flats', { deep: 1.6 }]], 0: [[8.9, 'flats', { deep: 1.5 }], [17.8, 'flats', { deep: 1.5 }]] },
  plain: [['W', 0, 4.2, -0.8, 5.3, 0, 0xa49c90], ['W', 4.2, null, -0.8, 5.3, 0, GREY], ['S', 0, null, -0.8, 5.3, 0, GREY], ['N', 0, null, -0.8, 5.3, 0, 0xcfc8ba], ['Q', 0, null, -0.8, 5.3, 0, 0xa49c90], ['R', 0, null, -0.8, 5.3, 0, 0xa49c90]],
  panes: [['W', 1, 3.8, 0.1, 2.9, 0.05, BIG, OFFICE], ['W', 4.8, 9, 0.1, 2.7, 0.05, BIG, OFFICE, 2], ['W', 9.6, 15, 0.1, 2.6, 0.05, BIG, CAFE, 2], ['W', 15.4, 21.3, 0.1, 2.6, 0.05, BIG, CAFE, 2], ['S', 0.6, 4, 0.1, 2.35, 0.05, BIG, CAFE], ['N', 2, 5, 0.1, 2.8, 0.05, BIG, OFFICE], ['N', 7, 8.4, 0, 2.7, 0.05, DOOR], ['N', 11, 15, 0.1, 2.8, 0.05, BIG, OFFICE]],
  boxes: [
    // the pane of coloured glass low in every railing
    ...five.flatMap((y) => [['W', 0.02, 21.85, y + 0.3, y + 0.72, 1.62, 1.66, 0x7fa07c], ['S', 0.02, 16.2, y + 0.3, y + 0.72, 1.62, 1.66, 0x86a883]]),
    ['S', 0.1, 4.4, 2.4, 3.05, 0, 0.1, 0x4d433a], ['S', 8.9, 12.6, 2.4, 3.05, 0, 0.1, 0x5a5046], ['W', 4.2, 21.87, 2.66, 3.05, 0, 0.1, 0x4d433a],
    ['W', 0, 21.87, 20.05, 20.25, -0.2, 1.6, 0xd3cec2], ['S', 0, 16.24, 20.06, 20.24, -0.2, 1.58, 0xd3cec2],
    ...[7, 10.6, 14.2, 17.8, 21.4].flatMap((u) => [['W', u - 1.6, u - 1.15, 5.03, 5.16, 0.6, 1, 0x3c3833]]),
    // the terrace of the café, closed with canvas and clear foil
    ['W', 9.6, 9.68, 0, 2.5, 2.96, 3.04, 0xd5d5d2], ['W', 21.6, 21.68, 0, 2.5, 2.96, 3.04, 0xd5d5d2],
    // the white tent of the café beside it
    ['W', 2.6, 8.9, 2.7, 2.78, 0.7, 3.1, 0xeceae4], ['W', 3.6, 7.9, 2.78, 2.95, 1.2, 2.6, 0xf1efea], ...[2.65, 8.8].flatMap((u) => [0.75, 3].map((o) => ['W', u, u + 0.06, 0, 2.7, o, o + 0.06, 0xb9b9b4])),
    ['S', 9.6, 10.4, 3.6, 4.2, 0.06, 0.4, 0xd6d6d0], ['W', 11.2, 12, 3.2, 3.8, 0.06, 0.4, 0xd6d6d0], ['W', 19, 19.8, 3.2, 3.8, 0.06, 0.4, 0xd6d6d0],
  ],
  cloths: [
    ['W', 9.6, 21.7, 3.15, 3.06, 0.65, 0x7d1629],
    ...[[2.6, 6, 0, 1.2], [6.2, 9, 0, 1.2], [9.1, 12.4, 0, 1.2], [12.6, 15.8, 0, 1.2], [16, 21.4, 0, 1.2], [7.5, 13.2, 1, 1.15], [13.4, 17, 1, 1], [17.2, 21.5, 1, 1.35], [1, 4.4, 1, 1.15], [0.4, 4.6, 2, 1.1], [5, 12, 2, 1.2], [16.4, 21.4, 3, 0.9], [0.4, 4.6, 3, 1], [5, 9, 3, 0.2], [9.2, 16, 3, 1.1], [0.4, 4.4, 4, 1], [4.8, 21, 4, 0.2]].map(([a, z, k, drop], i) => ['W', a, z, five[k] + 2.62, drop < 0.5 ? 1 : 1.75, drop, CLOTHS[i % 4]]),
    ...[[0.3, 7.6, 0, 0.3], [8.4, 15.8, 0, 1], [0.4, 8.2, 1, 1.05], [8.6, 14, 1, 1.2], [0.4, 7.8, 2, 0.25], [8.4, 15.8, 2, 1.1], [9, 15.6, 3, 1.1], [0.4, 8, 3, 0.3], [0.4, 15.8, 4, 0.25]].map(([a, z, k, drop], i) => ['S', a, z, five[k] + 2.62, drop < 0.5 ? 1 : 1.75, drop, CLOTHS[(i + 1) % 4]]),
  ],
  rails: [['W', 0, 21.87, 20.25, 1, 1.55, 'bars', 0xe8e8e4], ['S', 0, 16.24, 20.25, 1, 1.53, 'bars', 0xe8e8e4]],
  boards: [...[5, 8.6, 15.8, 19].map((u, k) => ['W', u, u + 2.8, 3.08, 5.25, 0.06, k < 2 ? 'shuttered' : 'corrugated', 0.04]), ['W', 12.2, 15, 3.08, 5.25, 0.06, 'corrugated', 0.04], ...[0.7, 5.1, 9.5].map((u) => ['S', u, u + 3.4, 3.08, 5.25, 0.06, 'corrugated', 0.04]), ['S', 13.2, 16, 3.08, 5.25, 0.06, 'shuttered'],
    ['W', 9.68, 21.6, 0, 2.45, 3, 'canteen', 0.18], ['W', 4.6, 9.2, 2.98, 3.75, 0.14, 'vet', 0.2], ['W', 2.6, 8.9, 2.42, 2.72, 3.12, 'beer', 0.05], ['S', 4.75, 8.5, 0, 3, 0.06, 'violet'], ['S', 8.9, 12.6, 0, 2.38, 0.06, 'roller'], ['S', 13, 16, 0, 2.6, 0.06, 'teal'], ['S', 0.02, 0.58, 0.2, 2.9, 0.14, 'menu', 0.2]],
  // the row of cut mulberries stands outside the terrace, nearer to the kerb than the map has it
  street: [['clear', 'W', 4.8, 1.9, 1.5, 'tree'], ['clear', 'W', 12.8, 2.2, 1.5, 'tree'], ...[[4.4, 9.1], [13.3, 9.4], [23.3, 10]].map(([u, o]) => ['clear', 'W', u, o, 1.5, 'tree']), ...[-0.3, 3.7, 7.9, 12.5, 16.9].map((u) => ['mulberry', 'W', u, 3.45, 0.65]), ['planter', 'W', 9.25, 3.4], ['planter', 'W', 14.6, 3.45], ['bollard', 'W', 0.8, 3.5], ['bollard', 'W', 2, 3.5]],
  pictures: { beer: plate(560, 28, '#f1efea', [['ΠΑΡΑΔΟΣΙΑΚΗ ΕΛΛΗΝΙΚΗ ΜΠΥΡΑ', 0.54, 'plain', 22, '#3b4a86']]), corrugated: [280, 218, corrugated], shuttered: [140, 109, shuttered], canteen: [715, 147, canteen], vet: plate(368, 68, '#dfe6df', [['ΚΤΗΝΙΑΤΡΕΙΟ', 0.54, 'plain', 50, '#3f8f6c']]), violet: [300, 240, violet], roller: [220, 142, (g, w, h) => slats(g, 0, 0, w, h, '#4d4b48', '#37352f')], menu: [62, 300, menu], teal: [180, 156, (g, w, h) => (ground(g, w, h, '#8f887d'), tag(g, 8, h * 0.3, w - 16, h * 0.55, '#2c8f83', '#1d3a3a', 19))] },
  glows: [['W', 12, 3.6, 3.4, 2.4, 1.7, 1.2], ['W', 18, 3.6, 3.4, 2.4, 1.7, 1.2], ['S', 2.2, 1.2, 2.6, 2.3, 1.7, 1.2]],
};

const PLASTER = 0xd3dde2, SKY = '#6e9fc6', GROOVE = 0xa9b6bd;
const rich = (g, x, y, w, h) => { (g.fillStyle = '#6d2f22'), g.fillRect(x, y, w, h), (g.strokeStyle = '#c78a3a'), (g.lineWidth = 3), g.strokeRect(x + 2, y + 2, w - 4, h - 4); };
/** A door of the tattoo shop: blue wood and glass, a painted board over it. neon: the one in the middle has the name in red tubes. */
const blueDoor = (neon) => (g, w, h) => {
  ground(g, w, h, SKY), shade(g, w * 0.08, h * 0.02, w * 0.84, h * 0.13, '#3f4a55', '#23292f'), (g.fillStyle = '#5b86aa'); for (let k = 1; k < 9; k++) g.fillRect(w * (0.08 + 0.093 * k), h * 0.02, 2, h * 0.13);
  if (neon) { (g.fillStyle = '#3a1014'), g.fillRect(w * 0.03, h * 0.16, w * 0.94, h * 0.17); g.shadowColor = '#ff2a1c', g.shadowBlur = 9; says(g, 'Electric Mama', w / 2, h * 0.21, w * 0.86, 'lady', h * 0.085, '#ff6a58'), says(g, 'tattoo', w * 0.55, h * 0.285, w * 0.6, 'lady', h * 0.085, '#ff6a58'), (g.shadowBlur = 0); }
  else { rich(g, w * 0.03, h * 0.17, w * 0.94, h * 0.14); (g.strokeStyle = '#d9a65a'), (g.lineWidth = 3), g.beginPath(); for (const s of [-1, 1]) for (let k = 0; k < 4; k++) g.moveTo(w * 0.5, h * 0.24), g.quadraticCurveTo(w * (0.5 + s * 0.2), h * (0.18 + 0.02 * k), w * (0.5 + s * 0.4), h * (0.21 + 0.022 * k)); g.stroke(), (g.fillStyle = '#8fc0b4'), g.beginPath(), g.arc(w * 0.5, h * 0.24, h * 0.022, 0, 7), g.fill(); }
  for (const x of [0.07, 0.53]) shade(g, w * x, h * 0.37, w * 0.4, h * 0.45, '#4b4a48', '#191b1f'), (g.fillStyle = '#3b1c1c'), g.fillRect(w * x, h * 0.85, w * 0.4, h * 0.1), (g.fillStyle = '#b5472e'), g.beginPath(), g.ellipse(w * (x + 0.2), h * 0.9, w * 0.14, h * 0.028, 0, 0, 7), g.fill();
  if (!neon) [...'TATTOO'].forEach((c, k) => says(g, c, w * 0.27, h * (0.42 + 0.068 * k), w * 0.2, 'slab', h * 0.05, '#c9a24a'));
};
const down = (text, back, ink) => (g, w, h) => { ground(g, w, h, '#2a1a16'), (g.fillStyle = back), g.fillRect(w * 0.12, h * 0.03, w * 0.76, h * 0.94), (g.fillStyle = '#e6b64c'); for (let k = 0; k < 24; k++) for (const x of [0.06, 0.94]) g.beginPath(), g.arc(w * x, h * (0.02 + 0.042 * k), 2, 0, 7), g.fill(); [...text].forEach((c, k) => says(g, c, w / 2, h * (0.03 + (0.94 * (k + 0.5)) / text.length), w * 0.8, 'slab', (h * 0.78) / text.length, ink)); };
function mama(g, w, h) { ground(g, w, h, '#d3dde2'), (g.fillStyle = '#c08a3c'), g.beginPath(), g.ellipse(w / 2, h / 2, w * 0.49, h * 0.48, 0, 0, 7), g.fill(), (g.fillStyle = '#7a3024'), g.beginPath(), g.ellipse(w / 2, h / 2, w * 0.45, h * 0.43, 0, 0, 7), g.fill(); says(g, 'ELECTRIC MAMA', w / 2, h * 0.36, w * 0.74, 'slab', h * 0.2, '#dfb05a'), says(g, 'TATTOO', w / 2, h * 0.62, w * 0.6, 'slab', h * 0.24, '#e8c47c'); }
function window(g, w, h) { ground(g, w, h, SKY), shade(g, w * 0.12, h * 0.06, w * 0.76, h * 0.88, '#6f7c83', '#2b3238'), (g.fillStyle = '#a9c3d6'), g.fillRect(w * 0.47, h * 0.06, w * 0.06, h * 0.88), g.fillRect(w * 0.12, h * 0.33, w * 0.76, h * 0.03); }
function barred(g, w, h) { window(g, w, h), (g.fillStyle = '#5587b0'); for (let k = 1; k < 7; k++) g.fillRect(w * (0.12 + 0.108 * k), h * 0.04, 2.5, h * 0.92); for (const y of [0.25, 0.5, 0.72]) g.fillRect(w * 0.1, h * y, w * 0.8, 2.5); (g.fillStyle = '#d99a22'), g.fillRect(w * 0.08, h * 0.88, w * 0.84, h * 0.09), (g.fillStyle = '#4c6b3a'); for (let k = 0; k < 7; k++) g.beginPath(), g.arc(w * (0.14 + 0.12 * k), h * 0.86, h * 0.03, 0, 7), g.fill(); }
const wood = (col, glass) => (g, w, h) => { ground(g, w, h, col), (g.strokeStyle = 'rgba(0,0,0,.35)'), (g.lineWidth = 3), g.strokeRect(w * 0.08, h * 0.05, w * 0.84, h * 0.9), shade(g, w * 0.26, h * 0.12, w * 0.48, h * 0.5, glass, '#23262a'), (g.strokeStyle = '#1e2023'), (g.lineWidth = 2), g.beginPath(); for (let k = 0; k < 5; k++) g.moveTo(w * 0.26, h * (0.12 + 0.1 * k)), g.lineTo(w * 0.74, h * (0.22 + 0.1 * k)), g.moveTo(w * 0.74, h * (0.12 + 0.1 * k)), g.lineTo(w * 0.26, h * (0.22 + 0.1 * k)); g.stroke(); };
function keys(g, w, h) { ground(g, w, h, '#e2c92e'), says(g, 'ΚΛΕΙΔΙΑ', w * 0.4, h * 0.34, w * 0.7, 'fat', h * 0.42, '#1f2430'), says(g, 'ΚΛΕΙΔΑΡΙΕΣ · ΚΛΕΙΔΙΑ', w * 0.42, h * 0.78, w * 0.74, 'plain', h * 0.17, '#c22d24'), (g.strokeStyle = '#d3221c'), (g.lineWidth = h * 0.09), g.beginPath(), g.arc(w * 0.93, h * 0.3, h * 0.13, 0, 7), g.moveTo(w * 0.9, h * 0.42), g.lineTo(w * 0.83, h * 0.86), g.stroke(); }
function lockshop(g, w, h) { ground(g, w, h, '#2b2f38'); const r = dice(41); shade(g, 5, 5, w - 10, h - 10, '#4a5058', '#20242b'); for (let k = 0; k < 40; k++) (g.fillStyle = ['#d8c23a', '#3a6fb0', '#c7cbd0', '#c2402f'][k % 4]), g.fillRect(w * (0.04 + 0.86 * r()), h * (0.06 + 0.8 * r()), 18 * r() + 6, 7); (g.fillStyle = '#c9cdd0'); for (const x of [0.33, 0.66]) g.fillRect(w * x, 0, 5, h); }
function travertine(g, w, h) { ground(g, w, h, '#b59d80'); const r = dice(3); for (let k = 0; k < 420; k++) (g.fillStyle = k % 2 ? 'rgba(120,96,72,.28)' : 'rgba(222,204,176,.28)'), g.fillRect(w * r(), h * r(), 40 * r() + 6, 2); slats(g, w * 0.12, h * 0.36, w * 0.15, h * 0.5, '#6d5440', '#4e3a2b'), shade(g, w * 0.7, h * 0.32, w * 0.26, h * 0.68, '#3a3630', '#1a1816'), (g.fillStyle = '#7a6248'), g.fillRect(w * 0.83, h * 0.48, w * 0.12, h * 0.52); tag(g, w * 0.34, h * 0.5, w * 0.24, h * 0.36, '#6f6148', '#1d1a17', 66); }

const TOP = 9.3, UPPER = 5.1;
const tattoo = {
  name: 'ierarchon tattoo', at: AT, seed: 31308, levels: 4, gf: 4.5, fh: 3.1, back: 0, first: 1, sun: true, paint: 0xb7a184, slab: [0.3, 0xa89a86],
  ring: [[41.8, 21.04, 1], [49.2, 23.7, 0], [45.7, 32.8, 0], [37.8, 36.5, 1], [33.36, 27.72, 0]],
  frames: { T: { wall: 0 }, K: { wall: 3 }, H: { wall: 3, from: [-11, 0], to: [0, 0] }, I: { wall: 0, from: [7.86, 0], to: [20.05, 0] }, C: { wall: 0, from: [20.05, 0], to: [21.52, -1.59] } },
  storeys: { 0: [[1, 'blind'], [6.8, 'flats'], [7.86, 'blind']], 3: [[9, 'flats', { deep: 1.7 }], [9.84, 'blind']] },
  plain: [['T', 0, null, -0.8, 4.5, 0, 0xb59d80], ['K', 0, null, -0.8, 4.5, 0, 0x8f8578], ...['H', 'I', 'C'].map((f) => [f, 0, null, -0.8, TOP, 0, PLASTER])],
  panes: [['K', 4.2, 9.2, 0.1, 2.7, 0.05, BIG, OFFICE, 2]],
  boxes: [
    ...['H', 'I', 'C'].flatMap((f, k) => { const e = [11, 12.19, 2.16][k], d = k * 0.004; return [[f, 0, e, UPPER, UPPER + 0.2, 0, 0.12 - d, 0xdde5e8], [f, 0, e, TOP - 0.3, TOP - d, -0.3, 0.45 - d, 0xdde5e8], [f, 0, e, -0.8, 0.75 - d, 0, 0.05 - d, 0x8e999f], ...[1.35, 1.95, 2.55, 3.15, 3.75, 4.35].map((y) => [f, 0, e, y, y + 0.025, 0, 0.015, GROOVE])]; }),
    // balconies on their consoles
    ['H', 3.1, 8.9, UPPER, UPPER + 0.18, 0, 1.05, 0xd3dce0], ...[3.4, 6, 8.4].map((u) => ['H', u, u + 0.22, UPPER - 0.55, UPPER, 0, 0.75, 0xc6d0d5]), ['C', 0.25, 1.9, UPPER, UPPER + 0.18, 0, 0.8, 0xd3dce0], ['C', 0.5, 1.65, UPPER - 0.45, UPPER, 0, 0.45, 0xc6d0d5], ['I', 5.4, 7.1, UPPER, UPPER + 0.16, 0, 0.8, 0xd3dce0],
    // steps before the doors
    ...[[0.5, 2.3], [3.3, 5.4], [5.6, 7.6]].flatMap(([a, z]) => [['H', a, z, -0.8, 0.45, 0, 0.75, 0xc9ccca], ['H', a, z, -0.8, 0.15, 0.75, 1.1, 0xc2c5c3]]), ['I', 1.6, 7.9, -0.8, 0.7, 0, 1, 0xa7b0b3],
    ['I', 1.9, 4.4, 3.35, 3.42, 0, 0.75, 0x6f97b6], ['I', 0.35, 1.25, 1.75, 2.55, 0.03, 0.4, 0xd9dad6], ['I', 0.4, 1.2, 0.8, 1.5, 0.03, 0.4, 0xcfd0cc], ['H', 2.75, 2.87, 0, TOP - 0.3, 0.02, 0.12, 0xc9d3d8],
    ['K', 9.84, 9.94, 0, 4.5, 0, 0.05, 0x8f8578], ['T', 6.9, 7.8, 13.8, 14, 0, 0.1, 0xa89a86], ['K', 3.9, 7.6, 2.8, 3.02, 0.1, 0.5, 0x2f9a52],
  ],
  floors: [['H', [[0, 0], [1.99, -0.86], [11, -10.7], [11, 0]], TOP - 0.02, true, 0xb9b6ae]],
  rails: [['H', 3.1, 8.9, UPPER + 0.18, 0.95, 1.02, 'ornate', 0x5b83a6], ['C', 0.25, 1.9, UPPER + 0.18, 0.95, 0.77, 'ornate', 0x5b83a6], ['I', 5.4, 7.1, UPPER + 0.16, 0.95, 0.77, 'ornate', 0x7f9cb2], ['I', 1.6, 9.6, 0.7, 0.95, 0.97, 'bars', 0x7da6c6], ['T', 0, 7.86, 13.8, 0.9, 0.1, 'bars', 0x4b4038], ['K', 0, 9.84, 13.8, 0.9, 1.6, 'bars', 0x5c5148]],
  cloths: [['K', 0.4, 8.8, 7.35, 1.9, 1.1, 0x9a8e7e], ['K', 0.4, 8.8, 10.45, 1.9, 0.9, 0x938777], ['T', 1.2, 6.6, 7.35, 1.5, 0.9, 0xa99e8c], ['T', 1.2, 6.6, 10.45, 1.5, 0.9, 0xa3978a], ['T', 1.2, 6.6, 13.5, 1.4, 0.7, 0xa99e8c], ['K', 4.8, 9.6, 4.3, 2, 1, 0x8d8a86]],

  boards: [
    ['H', 0.75, 2.05, 0.46, 4.75, 0.07, 'door', 0.25], ['H', 3.6, 5.1, 0.46, 4.75, 0.07, 'neon', 0.6], ['H', 5.85, 7.35, 0.46, 4.75, 0.07, 'door', 0.25], ['H', 8.9, 9.95, 0.46, 3.9, 0.07, 'red', 0.05], ['H', 0.12, 0.6, 1, 2.8, 0.09, 'piercing', 0.25], ['H', 0.1, 0.66, 3, 3.35, 0.08, 'street'],
    ['C', 0.72, 1.45, 0.7, 3.2, 0.07, 'shopwindow', 0.3], ['C', 0.62, 1.55, 3.25, 3.9, 0.09, 'red neon', 0.9], ['C', 0.08, 0.5, 1.1, 3.1, 0.09, 'tattoos', 0.2], ['C', 1.64, 2.1, 0.9, 3.4, 0.09, 'flash', 0.2], ['C', 0.7, 1.5, UPPER + 0.2, 7.7, 0.06, 'window'],
    ...[1.1, 3.7, 6, 9.6].map((u) => ['H', u, u + 1, UPPER + (u > 3 && u < 9 ? 0.2 : 0.8), 7.75, 0.06, 'window']), ...[1.9, 9.3].map((u) => ['I', u, u + 0.95, UPPER + 0.7, 7.75, 0.06, 'window']), ['I', 5.8, 6.7, UPPER + 0.2, 7.75, 0.06, 'window'],
    ['I', 2.4, 3.4, 0.72, 3.2, 0.07, 'blue', 0.1], ['I', 0.6, 1, 2.6, 3.5, 0.06, 'barred'], ['I', 4.7, 5.6, 1.45, 3.55, 0.07, 'barred', 0.08], ['I', 6.5, 7.4, 1.45, 3.55, 0.07, 'barred', 0.08], ['I', 7.8, 9.3, 2.05, 3.3, 0.08, 'mama', 0.15], ['I', 9.9, 11.1, 0, 1.9, 0.07, 'blue', 0.05],
    ['K', 0.3, 4.1, 3, 4.1, 0.12, 'keys', 0.4], ['K', 0.4, 3.9, 0, 2.95, 0.06, 'lockshop', 0.3], ['T', 0.02, 7.84, -0.1, 4.2, 0.05, 'travertine'],
  ],
  pictures: { door: [150, 430, blueDoor(false)], neon: [170, 430, blueDoor(true)], red: [95, 312, wood('#94202b', '#8a8f92')], blue: [100, 248, wood('#5b90bb', '#6e7d86')], window: [80, 180, window], barred: [100, 230, barred], mama: [195, 162, mama], piercing: [62, 230, down('PIERCING', '#b3222a', '#8fd0b8')], tattoos: [55, 260, down('TATTOO', '#8c2b22', '#e2b04a')], flash: [60, 320, down('♠♥♣♦★', '#24383c', '#d8903a')],
    street: plate(76, 48, '#2458a0', [['ΟΔΟΣ ΤΡΙΩΝ', 0.33, 'plain', 11, '#f0f0f0'], ['ΙΕΡΑΡΧΩΝ', 0.68, 'plain', 11, '#f0f0f0']]), shopwindow: [80, 260, (g, w, h) => (ground(g, w, h, SKY), shade(g, 7, 7, w - 14, h * 0.8, '#5a6266', '#22262b'), (g.fillStyle = '#7a2a26'), g.fillRect(7, h * 0.84, w - 14, h * 0.12))],
    'red neon': [112, 78, (g, w, h) => { ground(g, w, h, '#3a0f12'), (g.shadowColor = '#ff2a1c'), (g.shadowBlur = 8), says(g, 'TATTOO', w / 2, h * 0.54, w * 0.88, 'slab', h * 0.42, '#ff6250'), (g.shadowBlur = 0); }], keys: [420, 121, keys], lockshop: [280, 236, lockshop], travertine: [540, 297, travertine] },
  glows: [['H', 1.4, 1.3, 2.4, 2.2, 1.6, 1.3], ['H', 4.4, 1.3, 2.8, 2.6, 0.9, 0.7], ['C', 1.1, 1.3, 2.6, 2.6, 0.8, 0.6], ['K', 2.2, 1.4, 2.6, 2.2, 2, 1.2]],
};

// drawn large and kept smaller, so that all pictures of the corner stay within what one corner may have: what is only looked at in passing more so than what is read
const READ = ['safe', 'parquet', 'school', 'theory', 'mama', 'neon', 'keys', 'vet', 'beer', 'parking', 'calbari', 'net', 'tents', 'piercing', 'red neon', 'paradise', 'menu', 'street'];
for (const p of [michas, gas, green, tattoo]) for (const [name, [w, h, draw]] of Object.entries(p.pictures)) { const k = READ.includes(name) ? 0.85 : 0.58; p.pictures[name] = [Math.round(w * k), Math.round(h * k), (g) => { g.save(), g.scale(k, k), draw(g, w, h), g.restore(); }]; }

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '10_26': { 4127: michas, 4128: gas, 31573: green, 31308: tattoo } };
