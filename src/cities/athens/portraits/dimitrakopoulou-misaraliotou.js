// Δημητρακοπούλου with Μισαραλιώτου and Πετμεζά. Measured on Mapillary 1350842623190144, 32255455280736894, 1418157483085611, 2253119421868770, 2264456940720781, 1096801139014494, 1829060937698021, 2744904782523678, 1133478175615818, 888562570360296 and 1120336729996451 (November 2025).
// The map gives the old stone house a yard of its neighbour, and makes one house of the souvlaki block and the grey one beside it: hence the shorter ring of the first and the two halves of the second.
import { BIG, CAFE, DOOR, OFFICE, SHOP, SMALL, ground, plate, says } from './draw.js';

const AT = [-606, 982];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const roller = (col, dark, scrawl) => (g, w, h) => {
  ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2.5);
  if (scrawl) { const r = dice(9); (g.strokeStyle = scrawl), (g.lineWidth = 5), g.beginPath(), g.moveTo(w * 0.1, h * 0.5); for (let k = 1; k < 26; k++) g.lineTo(w * (0.1 + 0.031 * k), h * (0.3 + 0.45 * r())); g.stroke(); }
};
const ashlar = (g, w, h) => {
  ground(g, w, h, '#4b463f'); const r = dice(23), n = 13, a = h / n;
  for (let k = 0; k < n; k++) for (let x = k % 2 ? -w / 8 : 0; x < w; x += w / 4) {
    const v = 84 + 20 * r(); (g.fillStyle = `rgb(${v},${v * 0.96},${v * 0.9})`), g.fillRect(x + 2, k * a + 2, w / 4 - 3, a - 3);
    (g.fillStyle = 'rgba(40,34,28,.2)'), g.fillRect(x + 2, k * a + a * 0.68, w / 4 - 3, a * 0.26), (g.fillStyle = 'rgba(255,245,225,.07)'), g.fillRect(x + 5, k * a + 3, w / 4 - 12, a * 0.2);
  }
};
const posters = (seed, green) => (g, w, h) => {
  ground(g, w, h, '#2a2725'); (g.fillStyle = green ? '#7d9090' : '#8d8271'), g.fillRect(0, 0, w, h * 0.42), (g.fillStyle = '#4a443c'), g.fillRect(w * 0.49, 0, 3, h * 0.42), g.fillRect(0, h * 0.41, w, 4);
  const r = dice(seed), cols = ['#8f3a2c', '#b5afa4', '#1c1c22', '#99692f', '#57405f', '#33484f', '#8d877c', '#6c2430'], a = w / 6, b = h * 0.145;
  for (let y = 0; y < 3; y++) for (let x = 0; x < 6; x++) {
    (g.fillStyle = cols[Math.floor(r() * 8)]), g.fillRect(x * a + 1, h * 0.44 + y * b, a - 2, b - 2);
    (g.fillStyle = cols[Math.floor(r() * 8)]), g.fillRect(x * a + a * 0.2, h * 0.44 + y * b + b * 0.2, a * 0.6, b * 0.4);
    (g.fillStyle = 'rgba(225,220,208,.55)'), g.fillRect(x * a + a * 0.15, h * 0.44 + y * b + b * 0.75, a * 0.7, 2);
  }
};
const oldDoor = (g, w, h) => { ground(g, w, h, '#77705f'); (g.fillStyle = '#23211e'), g.fillRect(w * 0.14, h * 0.07, w * 0.72, h * 0.93); (g.fillStyle = '#3f3a33'); for (const x of [0.18, 0.53]) g.fillRect(w * x, h * 0.3, w * 0.29, h * 0.3), g.fillRect(w * x, h * 0.64, w * 0.29, h * 0.3); (g.fillStyle = '#5c2f28'), g.fillRect(w * 0.53, h * 0.34, w * 0.29, h * 0.24); };
const shutters = (g, w, h) => { ground(g, w, h, '#23282a'); (g.fillStyle = '#6c7672'); for (const x of [0, 0.7]) { g.fillRect(w * x, 0, w * 0.3, h); } (g.fillStyle = '#46504d'); for (let y = 4; y < h; y += 7) g.fillRect(w * 0.04, y, w * 0.22, 3), g.fillRect(w * 0.74, y, w * 0.22, 3); (g.fillStyle = '#737a74'), g.fillRect(w * 0.48, 0, 4, h), g.fillRect(w * 0.3, h * 0.3, w * 0.4, 3); };
const loggia = (g, w, h) => { ground(g, w, h, '#d9cdb1'); (g.fillStyle = '#4b463e'), g.beginPath(), g.moveTo(w * 0.1, h), g.lineTo(w * 0.1, w * 0.42), g.arc(w / 2, w * 0.42, w * 0.4, Math.PI, 0), g.lineTo(w * 0.9, h), g.fill(); (g.fillStyle = '#7d8480'), g.fillRect(w * 0.3, h * 0.35, w * 0.4, h * 0.65), (g.fillStyle = '#2b2d2c'), g.fillRect(w * 0.35, h * 0.38, w * 0.13, h * 0.5), g.fillRect(w * 0.52, h * 0.38, w * 0.13, h * 0.5); };
const mural = (g, w, h) => { ground(g, w, h, '#5d6a5b'); (g.fillStyle = '#c56a3a'), g.beginPath(), g.arc(w * 0.5, h * 0.34, w * 0.32, 0, 7), g.fill(), (g.fillStyle = '#d9bd9c'), g.beginPath(), g.ellipse(w * 0.5, h * 0.42, w * 0.2, h * 0.14, 0, 0, 7), g.fill(), (g.fillStyle = '#2d4a4c'), g.fillRect(w * 0.2, h * 0.62, w * 0.6, h * 0.38); };

const CREAM = 0xdccfb2, RED = 0x74352b;
const upper = [6.1, 10.7];
const old = {
  name: 'dimitrakopoulou-misaraliotou stone', at: AT, seed: 9100, levels: 3, gf: 5, fh: 4.6, back: 0, first: 9, paint: CREAM, slab: [0.2, 0xcabd9f], worn: 0.3,
  ring: [[23.05, -2.45, 2], [14.64, 5.18, 1], [9.6, 0.5, 1], [18.7, -7.8, 0]],
  frames: { M: { wall: 1 }, D: { wall: 2 }, B: { wall: 0 } },
  storeys: { 0: [[11.35, 'blind']], 1: [[6.88, 'blind']], 2: [[12.32, 'blind']] },
  panes: [], cloths: [], floors: [], glows: [],
  plain: [['B', 0, null, -0.8, 5, 0, 0xbfae84], ['M', 0, null, -0.8, 5, 0, 0x6c655b], ['D', 0, null, -0.8, 5, 0, 0x6c655b]],
  boxes: [
    ['D', 0, 12.4, 4.95, 5.25, 0, 0.14, 0xb9ac90], ['M', -0.1, 6.88, 4.96, 5.24, 0, 0.14, 0xb9ac90],
    ['D', 0, 12.4, 13.5, 13.75, 0, 0.12, 0xcabd9f], ['M', -0.1, 6.88, 13.51, 13.74, 0, 0.12, 0xcabd9f], ['D', 0, 12.7, 14.2, 14.55, 0, 0.5, 0xd2c6a9], ['M', -0.45, 6.88, 14.21, 14.54, 0, 0.5, 0xd2c6a9],
    ...upper.flatMap((y) => [['D', 2.9, 5.5, y - 0.95, y - 0.7, 0, 1, RED], ['D', 3.1, 3.35, y - 1.35, y - 0.95, 0, 0.6, RED], ['D', 5.05, 5.3, y - 1.35, y - 0.95, 0, 0.6, RED], ['M', 2.3, 4.6, y - 0.95, y - 0.7, 0, 0.9, RED]]),
    ['M', 0.85, 2.35, -0.6, 0.35, 0, 0.8, 0xa9a295], ['M', 2.75, 4.25, -0.6, 0.35, 0, 0.8, 0xa9a295],
    // the neighbour's yard: his yellow wall stands back behind a low white one
    ['M', 6.9, 11.6, -0.8, 14.2, -10.5, -2.6, 0xc9b06f], ['M', 6.9, 11.62, -0.8, 2.5, -0.3, -0.06, 0xc4c4c0],
  ],
  rails: upper.flatMap((y) => [['D', 2.95, 5.45, y - 0.7, 0.95, 0.94, 'ornate', 0x6d7472], ['M', 2.35, 4.55, y - 0.7, 0.95, 0.84, 'ornate', 0x6d7472]]),
  boards: [
    ...[0, 1, 2, 3].map((k) => ['D', 3.08 * k, 3.08 * k + 3.08, -0.1, 4.95, 0.04, 'dms ashlar']), ['M', 0, 3.44, -0.1, 4.95, 0.04, 'dms ashlar'], ['M', 3.44, 6.88, -0.1, 4.95, 0.04, 'dms ashlar'],
    ['D', 0.2, 1.8, 0, 4.2, 0.08, 'dms door'], ['D', 3.1, 5.2, 0.3, 4.3, 0.08, 'dms posters a'], ['D', 7.9, 10.3, 0.3, 4.3, 0.08, 'dms posters b'],
    ['M', 1, 2.2, 0.35, 3.9, 0.08, 'dms posters c'], ['M', 2.9, 4.1, 0.35, 4.2, 0.08, 'dms posters c'], ['M', 4.75, 5.85, 0.3, 2.4, 0.08, 'dms graffiti'], ['M', 4.75, 5.85, 2.45, 4.3, 0.08, 'dms pale'],
    ...upper.flatMap((y) => [['D', 0.4, 1.6, y, y + 2.3, 0.05, 'dms shutters'], ['D', 3.5, 4.9, y - 0.7, y + 2.3, 0.05, 'dms shutters'], ['D', 8.4, 10, y, y + 2.3, 0.05, 'dms shutters'], ['M', 0.95, 1.85, y, y + 2.3, 0.05, 'dms shutters'], ['M', 2.6, 4.3, y - 0.7, y + 2.5, 0.05, 'dms loggia'], ['M', 5, 5.9, y, y + 2.3, 0.05, 'dms shutters']]),
    ['M', 7, 7.95, 0, 2.3, 0.03, 'dms mural'], ['D', 10.9, 11.7, 3.2, 3.75, 0.09, 'dms avenue'], ['M', 0.35, 0.95, 3, 3.45, 0.09, 'dms street'],
  ],
  pictures: {
    'dms ashlar': [230, 340, ashlar], 'dms door': [130, 330, oldDoor], 'dms posters a': [210, 390, posters(5)], 'dms posters b': [230, 390, posters(31)], 'dms posters c': [120, 340, posters(77, true)],
    'dms graffiti': [110, 200, roller('#3f6a58', '#2c4a3f', '#c26a72')], 'dms pale': [60, 100, (g, w, h) => ground(g, w, h, '#8b9a98')], 'dms shutters': [84, 150, shutters], 'dms loggia': [120, 220, loggia], 'dms mural': [95, 220, mural],
    'dms avenue': plate(100, 69, '#2a5f92', [['ΟΔΟΣ', 0.24, 'plain', 14, '#e8eef2'], ['Ν. ΔΗΜΗΤΡΑΚΟΠΟΥΛΟΥ', 0.64, 'plain', 15, '#e8eef2']]),
    'dms street': plate(80, 55, '#2a5f92', [['ΟΔΟΣ', 0.28, 'plain', 13, '#e8eef2'], ['ΠΕΤΜΕΖΑ', 0.66, 'plain', 15, '#e8eef2']]),
  },
  street: [
    ['clear', 'M', 9.8, 2, 2, 'tree'], ['orange', 'M', 8.5, 1.7, 1.1], ['mulberry', 'M', 11.4, 1.8, 1],
    ...[2.2, 4.1, 6.3, 7.4, 9.6].map((u) => ['bollard', 'M', u, 2.2]), ['cabinet', 'M', 0.4, 0.5, 0], ['bollard', 'D', 9, 2], ['bollard', 'D', 11, 2],
  ],
};

const souvlaki = (g, w, h) => {
  ground(g, w, h, '#c99b2f'); const m = w / 4.2, Y = (y) => h - y * m;
  (g.fillStyle = '#3a3226'), g.fillRect(m * 0.4, Y(5.4), m * 3.3, m * 0.95); (g.fillStyle = '#a07a22'); for (const x of [0.4, 1.45, 2.5, 3.6]) g.fillRect(m * x, Y(5.4), m * 0.1, m * 0.95);
  (g.fillStyle = '#7fbf86'), g.fillRect(m * 0.5, Y(2.9), m * 2.9, m * 2.9);
  for (const x of [0.65, 1.55, 2.5]) { (g.fillStyle = '#33403a'), g.fillRect(m * x, Y(2.75), m * 0.75, m * 1.95); (g.fillStyle = '#7fbf86'); for (let k = 1; k < 4; k++) g.fillRect(m * x, Y(2.75 - 0.49 * k), m * 0.75, 4); g.fillRect(m * (x + 0.36), Y(2.75), 4, m * 1.95); }
  (g.fillStyle = '#2a2a28'), g.fillRect(m * 3.6, Y(2.6), m * 0.2, m * 0.2);
};
const vending = (g, w, h) => { ground(g, w, h, '#15161a'); for (const x of [0.16, 0.58]) { (g.fillStyle = '#ddc88a'), g.fillRect(w * x, h * 0.3, w * 0.26, h * 0.5), (g.fillStyle = '#2d2a28'), g.fillRect(w * (x + 0.05), h * 0.33, w * 0.16, h * 0.44); const r = dice(12); for (let k = 0; k < 24; k++) (g.fillStyle = ['#b9423a', '#d9a93f', '#5c8f6a', '#d8d5cc'][k % 4]), g.fillRect(w * (x + 0.055 + 0.13 * r()), h * (0.35 + 0.07 * (k % 6)), 7, 9); } };
const travel = (g, w, h) => { ground(g, w, h, '#1f63b0'); (g.fillStyle = '#e0b92c'), g.beginPath(), g.moveTo(0, h * 0.45), g.lineTo(w, h * 0.25), g.lineTo(w, h * 0.8), g.lineTo(0, h * 0.95), g.fill(); (g.fillStyle = 'rgba(30,60,110,.6)'); for (let k = 0; k < 4; k++) g.fillRect(w * 0.15, h * (0.52 + 0.07 * k), w * 0.6, 4); says(g, 'travelguru', w / 2, h * 0.14, w * 0.85, 'plain', h * 0.1, '#f2f5f8'); };
const grille = (g, w, h) => { ground(g, w, h, '#2b2a27'); (g.strokeStyle = '#c9a02e'), (g.lineWidth = 2), g.beginPath(); for (let x = -h; x < w; x += 13) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h); g.stroke(); (g.fillStyle = '#c9a02e'); for (const x of [0, 0.32, 0.65, 0.97]) g.fillRect(w * x, 0, w * 0.03, h); };

const SAND = 0xb8aa8e, GREY = 0xb4b6b4, CONCRETE = 0x9a958a;
const block = {
  name: 'dimitrakopoulou-misaraliotou block', at: AT, seed: 11254, levels: 7, gf: 5.7, fh: 2.95, back: 1, first: 1, paint: SAND, slab: [0.24, 0xb7b3a8], flats: { rail: 'bars', iron: 0x8c999c, cloth: 0xd3d0c6, stripes: false },
  ring: [[-1.5, 28.3, 2], [2.5, 24.4, 2], [0.3, 22.4, 2], [-2.7, 24.6, 2], [-4.6, 23.1, 0], [-11.3, 14.8, 1], [-3.4, 7.9, 1], [-0.4, 10.8, 1], [1.6, 9.1, 1], [9.1, 17.4, 2], [7.8, 18.3, 1], [15.5, 25.9, 1], [5.5, 36.7, 0]],
  frames: { C: { wall: 5 }, K: { wall: 6 }, N: { wall: 7 }, S: { wall: 8 }, T: { wall: 9 }, G: { wall: 10 }, L: { wall: 11 }, A: { wall: 5, from: [0, -3.4], to: [10.49, -3.4] }, end: { wall: 5, from: [10.49, -3.4], to: [10.49, 0] } },
  storeys: { 8: [[2.2, 'blind', { tint: GREY }], [11.19, 'flats']], 10: [[10.82, 'blind', { tint: GREY }]], 9: [[1.58, 'blind', { tint: GREY }]] },
  plain: [['A', 0, null, -0.8, 5.7, 0, 0x8a8069], ['end', 0, null, -0.8, 5.7, 0, 0xb9b1a0], ['K', 0, 0.8, -0.8, 5.7, 0, 0x4c4a46], ['N', 0, null, -0.8, 5.7, 0, 0x4c4a46], ['S', 0, 2.2, -0.8, 5.7, 0, GREY], ['S', 2.2, null, -0.8, 5.7, 0, 0x45423d], ['T', 0, null, -0.8, 5.7, 0, GREY], ['G', 0, null, -0.8, 5.7, 0, GREY], ['L', 0, null, -0.8, 5.7, 0, 0xa7a9a7]],
  panes: [['A', 0.8, 9.6, 3.9, 5.2, 0.05, BIG, OFFICE, 5], ['A', 0.6, 1.6, 0, 2.5, 0.05, DOOR], ['S', 6.7, 11, 3.9, 5.3, 0.05, BIG, SMALL, 4], ['L', 1, 9, 0.2, 3.1, 0.05, BIG, OFFICE, 4]],
  boxes: [
    ['C', 0.3, 1, -0.8, 5.7, -0.7, 0, CONCRETE], ['C', 4.2, 5, -0.8, 5.7, -0.7, 0, CONCRETE], ['C', 9.3, 10.49, -0.8, 5.7, -0.7, 0, 0xb3aea2], ['C', 0, 10.49, 5.3, 5.7, -0.35, 0, CONCRETE],
    ['S', 1.5, 2.2, -0.8, 4.2, 0, 0.12, 0x86705a], ['S', 7.9, 8.9, 4.2, 4.9, 0, 0.4, 0xd2d2cc],
  ],
  floors: [['C', [[0, 0], [10.49, 0], [10.49, -3.4], [0, -3.4]], 5.68, false, 0x8f8a7e]],
  rounds: [['G', 1.2, -0.5, 2, 3.2, 21, 0x6b7072, -110, 110], ['G', 1.2, -0.5, 1.8, 0.7, 3.2, 0x4d6e68, -110, 110], ['G', 1.2, -0.5, 1.9, -0.8, 0.7, 0x55585a, -110, 110]],
  cloths: [['S', 2.5, 6.4, 3.35, 0.9, 0.35, 0xc9bda6], ['S', 6.6, 11.15, 4, 2, 1.1, 0xd9d8d2], ['N', 0.1, 2.5, 4, 1.5, 1.1, 0xd9d8d2], ['K', 0.1, 2.2, 4, 1.4, 1.1, 0xa8915a], ['S', 6.6, 11, 11.2, 1.6, 0.7, 0xd3d0c6], ['C', 0.6, 5, 14.1, 1.5, 0.8, 0xd3d0c6]],
  boards: [
    ['S', 2.25, 6.45, 0, 5.6, 0.05, 'dmb souvlaki', 0.12], ['S', 3, 6, 3.45, 4.25, 0.16, 'dmb sign', 0.5], ['S', 2.5, 6.4, 3.05, 3.33, 0.93, 'dmb gyros', 0.1], ['S', 6.55, 8.5, 0, 3.8, 0.05, 'dmb vending', 0.4], ['S', 8.55, 11.1, 0, 3.8, 0.05, 'dmb roller'], ['N', 0.05, 2.55, 0, 3.8, 0.05, 'dmb roller'],
    ['S', 0, 1.45, 0, 3.4, 0.05, 'dmb black'], ['G', 8.6, 9.8, 0.3, 2.5, 0.05, 'dmb black'],
    ['A', 2.4, 4, 0, 3.3, 0.05, 'dmb grille'], ['A', 5.2, 8.2, 0, 2.9, 0.05, 'dmb grille'], ['A', 5.1, 8.3, 2.95, 3.45, 0.1, 'dmb guru', 0.3], ['C', 4.2, 5, 0.4, 2.8, 0.04, 'dmb travel', 0.05], ['C', 9.35, 10.4, 0.9, 2.9, 0.04, 'dmb travel', 0.05],
  ],
  pictures: {
    'dmb souvlaki': [420, 560, souvlaki], 'dmb sign': [330, 88, (g, w, h) => { ground(g, w, h, '#d9dad6'), (g.strokeStyle = '#3a3a38'), (g.lineWidth = 5), g.strokeRect(2, 2, w - 4, h - 4), says(g, 'ΣΟΥΒΛΑΚΙΑ', w / 2, h * 0.42, w * 0.88, 'comic', h * 0.55, '#262a2c'), says(g, 'της Πετμεζά', w * 0.7, h * 0.8, w * 0.4, 'brush', h * 0.27, '#262a2c'); }],
    'dmb gyros': plate(430, 31, '#cbbfa8', [['ΧΕΙΡΟΠΟΙΗΤΟΣ ΓΥΡΟΣ - ΠΑΡΑΔΟΣΙΑΚΟ ΣΟΥΒΛΑΚΙ', 0.54, 'plain', 18, '#5a4032']]), 'dmb vending': [180, 350, vending], 'dmb roller': [200, 300, roller('#5b5852', '#3e3c38', '#a5a49d')],
    'dmb black': [70, 160, (g, w, h) => { ground(g, w, h, '#202226'), (g.fillStyle = '#6d7072'), g.fillRect(w * 0.3, h * 0.45, w * 0.6, 2), g.fillRect(w * 0.2, h * 0.35, 3, h * 0.3); }], 'dmb grille': [200, 200, grille], 'dmb guru': plate(300, 48, '#1f63b0', [['travelguru', 0.52, 'plain', 30, '#f2f5f8']]), 'dmb travel': [100, 260, travel],
  },
  street: [['clear', 'G', 3.9, 2, 2, 'tree'], ['mulberry', 'S', 2.7, 2, 1.15], ['orange', 'G', 6.1, 2, 0.9], ['orange', 'S', 10.2, 2, 0.75], ['bollard', 'C', 2, 2.2], ['bollard', 'C', 6.5, 2.2], ['scooter', 'C', 2.8, 0.9, 40]],
  glows: [['S', 4.4, 1.2, 3, 2.6, 1.9, 1.3], ['S', 7.5, 1, 2, 1.6, 1.6, 1]],
};

const TAN = 0xb7a582, MARBLE = 0xb9bcba;
const glassFront = (g, w, h) => { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#26302f'), f.addColorStop(1, '#3a4a47'), (g.fillStyle = f), g.fillRect(0, 0, w, h); (g.fillStyle = '#8a9690'), g.fillRect(w * 0.42, h * 0.38, w * 0.58, h * 0.12); (g.fillStyle = '#d99a52'); for (const x of [0.12, 0.2, 0.78]) g.beginPath(), g.arc(w * x, h * 0.36, 6, 0, 7), g.fill(); (g.fillStyle = '#17201f'); for (let k = 0; k < 7; k++) g.fillRect(w * (0.08 + 0.13 * k), h * 0.76, w * 0.08, 4), g.fillRect(w * (0.08 + 0.13 * k), h * 0.7, 3, h * 0.24); (g.strokeStyle = '#a9b0ac'), (g.lineWidth = 7), g.strokeRect(0, 0, w, h), g.fillRect(w * 0.33, 0, 3, h), g.fillRect(w * 0.66, 0, 3, h); };
const brown = (g, w, h) => { ground(g, w, h, '#7a5238'); (g.fillStyle = '#5b3b28'); for (let y = 3; y < h; y += 6) g.fillRect(0, y, w, 2); (g.strokeStyle = '#cfc6b2'), (g.lineWidth = 5), g.strokeRect(0, 0, w, h); };
const floorsUp = [0, 1, 2, 3, 4].map((k) => 4.3 + 3 * k);
const django = {
  name: 'dimitrakopoulou-misaraliotou gelato', at: AT, seed: 13640, levels: 6, gf: 4.3, fh: 3, back: 0, first: 1, paint: TAN, slab: [0.22, 0xb9b2a2], flats: { rail: 'bars', iron: 0x8f8f88, cloth: 0xcfcabd, stripes: false },
  ring: [[-2.9, -22.8, 1], [2.3, -27.4, 1], [10.8, -34, 0], [19.8, -21.6, 1], [7.7, -11.8, 1], [5.5, -14.3, 1], [2.3, -11.2, 1], [-4, -18, 1], [-0.8, -20.7, 1]],
  frames: { E: { wall: 3 }, J: { wall: 4 }, G: { wall: 5 }, R: { wall: 6 }, Q: { wall: 7 }, P: { wall: 8 }, O: { wall: 0 }, Z: { wall: 1 }, A: { wall: 3, from: [0, -3.2], to: [15.57, -3.2] }, end: { wall: 3, from: [15.57, -3.2], to: [15.57, 0] }, near: { wall: 3, from: [0, 0], to: [0, -3.2] } },
  storeys: { 3: [[3, 'blind'], [13.6, 'flats'], [15.57, 'blind']], 4: [[3.33, 'blind']], 5: [[4.46, 'flats']], 6: [[2.6, 'flats'], [9.27, 'blind']] },
  plain: [['A', 0, null, -0.8, 4.3, 0, 0x8a8373], ['end', 0, null, -0.8, 4.3, 0, 0xb5aa93], ['near', 0, null, -0.8, 4.3, 0, MARBLE], ['J', 0, null, -0.8, 4.3, 0, MARBLE], ['G', 0, null, -0.8, 4.3, 0, 0x3b3d3e], ['R', 0, null, -0.8, 4.3, 0, MARBLE], ['Q', 0, null, -0.8, 4.3, 0, MARBLE], ['P', 0, null, -0.8, 4.3, 0, 0x8d8678], ['O', 0, null, -0.8, 4.3, 0, 0x8d8678], ['Z', 0, null, -0.8, 4.3, 0, 0x8d8678]],
  panes: [['A', 1, 5, 0.1, 3.3, 0.05, BIG, CAFE, 2], ['A', 9.8, 14.8, 0.1, 3.3, 0.05, BIG, SMALL, 2], ['A', 5.6, 9.2, 0.1, 2.6, 0.05, SHOP, CAFE, 2], ['Q', 0.5, 3.6, 0.3, 3.2, 0.05, BIG, OFFICE, 2], ['Z', 1, 9, 0.2, 3.1, 0.05, BIG, SMALL, 4], ['G', 0.5, 3.9, 0, 3, 0.05, BIG, CAFE, 2]],
  boxes: [
    ...[0.1, 5, 9.1, 12.9].map((u) => ['E', u, u + 0.7, -0.8, 4.3, -0.7, 0, 0xb8b1a1]), ['E', 0, 15.57, 3.95, 4.3, -0.3, 0, TAN],
    ['G', 0, 0.45, -0.8, 4.3, 0, 0.12, 0x777a78], ['G', 4, 4.46, -0.8, 4.3, 0, 0.12, 0x777a78],
    ['E', 0, 15.57, 19.3, 19.55, 0, 0.6, 0xc4baa2], ['R', 0, 9.27, 19.3, 19.55, 0, 0.6, 0xc4baa2], ['J', 0, 3.33, 19.31, 19.54, 0, 0.4, 0xc4baa2],
  ],
  floors: [['E', [[0, 0], [15.57, 0], [15.57, -3.2], [0, -3.2]], 4.28, false, 0x9a9283]],
  cloths: [['E', 8.6, 13.4, 7.2, 1.4, 1, 0x2f8f74], ['E', 3.4, 8.2, 13.2, 1.5, 0.6, 0xcfcabd], ['E', 3.4, 13.2, 16.2, 1.5, 0.5, 0xcfcabd]],
  boards: [
    ['R', 5.1, 9.15, 0.2, 4, 0.06, 'dmg glass', 0.25], ['J', 0.3, 3.1, 0.2, 3.9, 0.06, 'dmg glass', 0.25], ['G', 0.1, 4.36, 3.1, 4.15, 0.16, 'dmg django', 0.4], ['A', 5.6, 9.2, 2.8, 3.7, 0.1, 'dmg orange', 0.2],
    ...floorsUp.flatMap((y) => [['R', 7, 8.6, y + 1, y + 2.3, 0.05, 'dmg brown'], ['E', 1, 2.3, y + 1, y + 2.3, 0.05, 'dmg brown'], ['J', 1.1, 2.2, y + 1, y + 2.3, 0.05, 'dmg brown']]),
  ],
  pictures: {
    'dmg glass': [400, 375, glassFront], 'dmg brown': [90, 74, brown], 'dmg orange': [260, 66, (g, w, h) => { ground(g, w, h, '#c98f2c'); (g.fillStyle = '#2a2622'), g.fillRect(w * 0.3, h * 0.25, w * 0.4, h * 0.3), g.fillRect(w * 0.2, h * 0.7, w * 0.6, 5); }],
    'dmg django': plate(430, 106, '#d4d6d3', [['DJANGO', 0.36, 'plain', 52, '#2b3034'], ['GELATO', 0.78, 'plain', 28, '#2b3034']]),
  },
  street: [['bollard', 'R', 5, 2.4], ['bollard', 'R', 8, 2.4], ['planter', 'E', 12.2, 0.6]],
  glows: [['G', 2.2, 1.2, 2.8, 2.4, 1.9, 1.3], ['R', 7, 1.2, 2.8, 2.6, 1.9, 1.2]],
};

const courses = (g, w, h) => {
  ground(g, w, h, '#a89a8b'); const r = dice(41), n = 26, a = h / n;
  for (let k = 0; k < n; k++) {
    if (k % 9 === 4) { (g.fillStyle = '#9a5642'), g.fillRect(0, k * a, w, a * 0.8); continue; }
    for (let x = -8 * r(); x < w; ) { const b = 14 + 18 * r(), v = 196 + 32 * r(); (g.fillStyle = `rgb(${v},${v * 0.94},${v * 0.87})`), g.fillRect(x, k * a + 1.5, b - 2, a - 3), (x += b); }
    if (k % 3 === 1) (g.fillStyle = 'rgba(112,62,50,.75)'), g.fillRect(0, k * a, w, 2);
  }
};
const arched = (n, brick) => (g, w, h) => {
  ground(g, w, h, brick); (g.fillStyle = 'rgba(225,205,185,.35)'); for (let y = 0; y < h; y += 8) g.fillRect(0, y, w, 1.5);
  const a = (w * 0.86) / n; for (let k = 0; k < n; k++) { const x = w * 0.07 + a * (k + 0.5), R = a * 0.4; (g.strokeStyle = '#d9cbb6'), (g.lineWidth = 5), (g.fillStyle = '#22282a'), g.beginPath(), g.moveTo(x - R, h * 0.94), g.lineTo(x - R, h * 0.12 + R), g.arc(x, h * 0.12 + R, R, Math.PI, 0), g.lineTo(x + R, h * 0.94), g.closePath(), g.fill(), g.stroke(); }
};
const portal = (g, w, h) => {
  const m = w / 5.2, Y = (y) => h - y * m; ground(g, w, h, '#c6b48c'); const arch = (c, half, foot, top, col) => { (g.fillStyle = col), g.beginPath(), g.moveTo(c - half * m, Y(foot)), g.lineTo(c - half * m, Y(top - half)), g.arc(c, Y(top - half), half * m, Math.PI, 0), g.lineTo(c + half * m, Y(foot)), g.fill(); };
  (g.fillStyle = '#cfc4b2'), g.fillRect(0, Y(2.7), w, 2.7 * m); (g.strokeStyle = 'rgba(120,70,56,.6)'), (g.lineWidth = 2), g.beginPath(); for (let y = 0.3; y < 2.7; y += 0.35) g.moveTo(0, Y(y)), g.lineTo(w, Y(y)); g.stroke();
  arch(w / 2, 1.75, 0, 4.9, '#97806a'), arch(w / 2, 1.4, 0, 4.5, '#ddd5c5'), arch(w / 2, 1, 0, 4, '#1d2f28'); (g.fillStyle = '#3f5a4c'), g.fillRect(w / 2 - 2, Y(2.9), 4, 2.9 * m);
  arch(w / 2, 1.7, 7.1, 10.1, '#a2523f'); for (const x of [-0.95, 0, 0.95]) arch(w / 2 + x * m, 0.4, 7.2, x ? 9 : 9.5, '#23282a'); (g.fillStyle = '#8d7a5a'), g.fillRect(w * 0.18, Y(6.9), w * 0.64, 5), g.fillRect(w * 0.24, Y(6.2), w * 0.52, 4);
};
const TILE = 0x9c5138, PINK = 0xc9b9a7, BRICK = '#a4553f';
const tiled = (front, wide, top) => { const n = Math.max(1, Math.round(wide / 6)); return Array.from({ length: n }, (_, k) => [front, (wide * k) / n, (wide * (k + 1)) / n, 0, top, 0.04, 'dmc courses']); };
const around = [['A0', 0, 1.63], ['A1', 1, 1.82], ['A2', 2, 1.91], ['A3', 3, 1.57], ['A4', 4, 1.82], ['A5', 5, 1.78], ['H', 6, 6.5], ['P', 7, 26.3], ['W0', 8, 4], ['W1', 9, 3], ['W2', 10, 10], ['W3', 11, 2.64], ['W4', 12, 4], ['NN', 13, 26.74], ['A14', 14, 4.72]];
const TURNS = [0, 30, 60, 90, 120, 150];
const church = {
  name: 'dimitrakopoulou-misaraliotou church', at: AT, seed: 22898, levels: 1, gf: 8.6, fh: 3, back: 0, first: 9, paint: PINK, slab: [0.2, TILE],
  ring: [[-18.9, -9.3, 1], [-17.4, -10.1, 1], [-15.6, -9.8, 1], [-14.2, -8.5, 1], [-13.5, -7.1, 2], [-13.8, -5.3, 1], [-14.9, -3.9, 1], [-11, 1.3, 1], [-32.1, 17, 2], [-34.5, 13.8, 1], [-36.9, 15.6, 2], [-42.9, 7.6, 1], [-40.8, 6, 2], [-43.2, 2.8, 1], [-21.7, -13.1, 1]],
  storeys: {}, panes: [], cloths: [], floors: [], rails: [], glows: [],
  // six bars across the middle, each turned by 30 degrees, make a dome of twelve sides: rounds may not reach that high above a low house
  frames: { ...Object.fromEntries(around.map(([n, wall]) => [n, { wall }])), ...Object.fromEntries(TURNS.map((d) => ['turn' + d, { wall: 7, from: [14.3, -9], to: [14.3 + 10 * Math.cos((d * Math.PI) / 180), -9 + 10 * Math.sin((d * Math.PI) / 180)] }])) },
  plain: around.map(([n]) => [n, 0, null, -0.8, 8.6, 0, PINK]),
  boxes: [
    ...around.map(([n, , w]) => [n, 0, w, 8.35, 8.7, 0, 0.3, TILE]),
    ['P', 10, 18.6, 8.7, 9.9, -18, 0, PINK], ['P', 9.8, 18.8, 9.9, 10.2, -18.2, 0.3, TILE], ['P', 5, 25, 8.7, 9.5, -13, -5, PINK], ['P', 4.8, 25.2, 9.5, 9.8, -13.2, -4.8, TILE],
    ['P', 11.7, 16.9, -0.8, 12.3, -0.6, 0.45, 0xc6b48c], ['P', 11.4, 17.2, 12.3, 12.65, -0.9, 0.75, TILE],
    ['P', 1.6, 6.4, 8.7, 16.5, -4.8, 0.02, PINK],
    // each part of the belfry goes down into the tower, on which it stands
    ['P', 1.75, 6.25, 13, 16.9, -4.65, -0.13, TILE], ['P', 2.8, 5.2, 13, 19.2, -3.6, -1.2, 0x2b2a2a], ['P', 3, 5, 13, 20.4, -3.4, -1.4, TILE],
    ...[2.4, 4.9].flatMap((u) => [-4, -1.5].map((o) => ['P', u, u + 0.7, 13, 19.5, o, o + 0.7, 0xcbb09b])), ['P', 3.95, 4.05, 13, 21.6, -2.45, -2.35, 0x4a4640], ['P', 14.25, 14.35, 13, 17.7, -9.05, -8.95, 0x4a4640],
    ...TURNS.flatMap((d) => [[4.25, 14], [3.85, 14.7], [3.25, 15.3], [2.4, 15.8], [1.4, 16.1]].map(([R, y]) => ['turn' + d, -0.966 * R, 0.966 * R, 13, y, -0.259 * R, 0.259 * R, 0xa85a40])),
  ],
  rounds: [
    ['P', 14.3, -9, 4.3, 9.6, 13.2, 0xc7a08a, 0, 360], ['P', 14.3, -9, 4.6, 13.2, 13.45, TILE, 0, 360],
    ...[-80, -50, -20, 10, 40, 70, 100].map((d) => { const t = (d * Math.PI) / 180; return ['P', 14.3 + 4 * Math.sin(t), -9 + 4 * Math.cos(t), 0.5, 11, 12.8, 0x2f2b2a, 0, 360]; }),
  ],
  boards: [
    ...around.flatMap(([n, , w]) => tiled(n, w, 8.35)), ['P', 1.6, 6.4, 8.7, 16.5, 0.06, 'dmc courses'], ['P', 10, 11.7, 8.7, 9.9, 0.05, 'dmc band'], ['P', 16.9, 18.6, 8.7, 9.9, 0.05, 'dmc band'],
    ['P', 11.7, 16.9, 0, 12.3, 0.49, 'dmc portal'],
    ['P', 2.9, 5.1, 1.5, 3.7, 0.1, 'dmc three'], ['P', 3.1, 4.9, 12, 14.8, 0.1, 'dmc one'], ['P', 3.3, 4.7, 9, 10.8, 0.1, 'dmc two'],
    ['P', 7.5, 9, 4.6, 6.3, 0.1, 'dmc two'], ['P', 7.6, 8.8, 1.3, 3.8, 0.1, 'dmc one'], ['P', 19.6, 21, 0.9, 5, 0.1, 'dmc one'], ['P', 23.4, 24.9, 1.2, 4, 0.1, 'dmc one'],
    ['H', 0.7, 1.9, 1.4, 4.6, 0.1, 'dmc one'], ['H', 4.2, 5.4, 1.4, 4.6, 0.1, 'dmc one'], ['A5', 0.4, 1.4, 1.6, 4.6, 0.1, 'dmc one'], ['A3', 0.3, 1.3, 1.6, 4.6, 0.1, 'dmc one'],
  ],
  pictures: { 'dmc courses': [360, 440, courses], 'dmc band': [100, 70, (g, w) => courses(g, w, 440)], 'dmc portal': [260, 615, portal], 'dmc one': [70, 160, arched(1, BRICK)], 'dmc two': [110, 120, arched(2, BRICK)], 'dmc three': [160, 150, arched(3, BRICK)] },
  street: [['orange', 'H', 2.6, 2.4, 2], ['orange', 'H', 5.8, 2.8, 1.9], ['bush', 'H', 4.4, 1.2, 1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '15_30': { 9100: old, 22898: church, 13640: django }, '15_31': { 11254: block } };
