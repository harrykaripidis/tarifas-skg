// Σταδίου and Καραγιώργη Σερβίας where they leave Σύνταγμα, measured on panoramas of 2022 to 2025 (Mapillary 1437104133477478, 1430026240821574, 158961236764469, 651501686500495, 755204323591557, 854839940466023,
// 1514749976465968, 1952151085655100, 4116658328584074, 707350045502661, 791699971884215, 1377870633805021, 799052949820700). The hotels and banks on the square itself are models of their own.
import { BIG, CAFE, CLOTHES, DOOR, OFFICE, PHARMACY, SHOP, SMALL, ground, plate, says } from './draw.js';

const AT = [-37, -78];
/** More layers of the wall shader: a plain window, doors to a balcony, a band of office windows. */
const PLAIN = 2, FRENCH = 3, BAND = 6;
const range = (n) => Array.from({ length: n }, (_, k) => k);

const CONCRETE = 0xb5aea3, PALE = 0xc9c4ba, BLACK = 0x18181a, UP = 32.76, BAY = UP / 10, FH = 2.9;
// the long front, and the three short ones that turn it towards the square, with their bays
const FRONTS = [['S', UP, 10], ['X', 3.98, 1], ['Y', 4.19, 1], ['Z', 2.96, 1]];
const cells = (f) => FRONTS.flatMap(([s, l, n]) => range(n).flatMap((k) => f(s, (k * l) / n, ((k + 1) * l) / n, k)));
const shut = (g, x, y, w, h) => { (g.fillStyle = '#26262a'), g.fillRect(x, y, w, h); for (let t = y; t < y + h; t += 6) (g.fillStyle = '#101012'), g.fillRect(x, t, w, 2); };
const offices = {
  name: 'syntagma-stadiou offices', at: AT, seed: 27055, levels: 8, gf: 6.2, fh: FH, back: 0, first: 9, style: 5, paint: CONCRETE,
  ring: [[-24.1, -73.4, 1], [-5.3, -46.5, 1], [-3.6, -43, 1], [-2.6, -38.9, 1], [-2.7, -35.9, 0], [-20.5, -38.9, 2], [-22.9, -37.9, 2], [-28.6, -46.8, 2], [-26.7, -48.2, 2], [-30.5, -54.4, 2], [-32, -53.8, 2], [-38.5, -63.9, 0]],
  frames: { S: { wall: 0 }, X: { wall: 1 }, Y: { wall: 2 }, Z: { wall: 3 } },
  storeys: Object.fromEntries(FRONTS.map(([, l], i) => [i, [[l, 'blind']]])),
  plain: [...['X', 'Y', 'Z'].map((f) => [f, 0, null, -0.8, 6.2, 0, BLACK]), ['S', 0, BAY, -0.8, 6.2, 0, BLACK], ['S', BAY, 2 * BAY, -0.8, 6.2, 0, 0xd8dcde], ['S', 2 * BAY, 4 * BAY, -0.8, 6.2, 0, BLACK], ['S', 4 * BAY, 5 * BAY, -0.8, 6.2, 0, 0xb9ac98], ['S', 5 * BAY, 8 * BAY, -0.8, 6.2, 0, BLACK], ['S', 8 * BAY, 9 * BAY, -0.8, 6.2, 0, 0xd9d6ce], ['S', 9 * BAY, null, -0.8, 6.2, 0, 0x35363a]],
  panes: [
    ...cells((s, a, z) => range(6).map((k) => [s, a + 0.38, z - 0.38, 7.1 + k * FH, 8.75 + k * FH, 0.04, BAND, 0, 1, k + 1])), ...cells((s, a, z) => [[s, a + 0.3, z - 0.3, 24.75, 26.1, 0.04, BAND, 0, 1, 7]]),
    ...[['X', 3.98], ['Y', 4.19], ['Z', 2.96], ['S', BAY]].map(([s, l]) => [s, 0.4, l - 0.4, 0.1, 3, 0.04, BIG, SMALL, 1]),
    ['S', BAY + 0.5, 2 * BAY - 0.5, 0.35, 3, 0.04, BIG, SMALL, 1], ['S', BAY + 0.4, 2 * BAY - 0.4, 4.1, 5.8, 0.04, BIG, OFFICE, 1], ['S', 2 * BAY + 0.4, 3 * BAY - 0.4, 0.1, 3, 0.04, BIG, SMALL, 1], ['S', 3 * BAY + 0.4, 4 * BAY - 0.4, 0.1, 3.3, 0.04, SHOP, SMALL, 1], ['S', 3 * BAY + 0.4, 4 * BAY - 0.4, 4.4, 5.8, 0.04, BIG, SMALL, 1],
    ['S', 4 * BAY + 0.35, 4 * BAY + 1.45, 0, 3, 0.04, DOOR], ['S', 5 * BAY + 0.4, 6 * BAY - 0.4, 0, 3.4, 0.04, DOOR], ['S', 7 * BAY + 0.35, 8 * BAY - 0.35, 0, 3, 0.04, SHOP, CLOTHES, 1], ['S', 8 * BAY + 0.35, 9 * BAY - 0.35, 0, 3.6, 0.04, BIG, CAFE, 1], ['S', 9 * BAY + 0.6, 10 * BAY - 0.6, 0, 3, 0.04, DOOR],
  ],
  boxes: [
    // the grid of piers and sills; the piers go on to the ground in marble
    ...cells((s, a, z, k) => [[s, a, a + 0.26, 6.2, 24.2, 0, 0.34, PALE], [s, z - 0.26, z, 6.2, 24.2, 0, 0.34, PALE], [s, a, a + 0.28, -0.7, 5.9, 0, 0.26, 0xdcd9d1], [s, z - 0.28, z, -0.7, 5.9, 0, 0.26, 0xdcd9d1], ...range(6).flatMap((j) => [[s, a + 0.26, z - 0.26, 8.78 + j * FH, 8.95 + j * FH, 0, 0.26, CONCRETE], [s, a + 0.26, z - 0.26, 6.2 + j * FH, 7.05 + j * FH, 0, 0.12, PALE], [s, (a + z) / 2 - 0.3, (a + z) / 2 + 0.3, 6.35 + j * FH, 6.8 + j * FH, 0.12, 0.135, 0x6f6961]]),
      ...(s === 'S' ? range(6).filter((j) => (k * 5 + j * 3) % 7 < 2).map((j) => [s, a + 0.5, a + 1.3, 7.1 + j * FH, 7.7 + j * FH, 0.15, 0.5, 0xdfddd6]) : [])]),
    ...FRONTS.flatMap(([s, l]) => [[s, 0, l, 5.9, 6.25, 0, 0.55, PALE], [s, 0, l, 24.1, 24.45, 0, 0.95, PALE], [s, 0, l, 26.2, 26.5, 0, 0.8, PALE]]),
    ['S', BAY + 0.28, 2 * BAY - 0.28, 3.15, 3.95, 0, 0.2, 0x8db4d2], ['S', 4 * BAY + 1.5, 5 * BAY - 0.28, 0.6, 5, 0, 0.14, 0xcbbda5], ['S', 4 * BAY + 0.3, 5 * BAY - 0.3, 3.5, 3.54, 0.05, 1.3, 0xbcd0d8], ['S', 5 * BAY + 0.3, 6 * BAY - 0.3, 3.6, 4.2, 0, 0.2, 0x2f3a34], ['S', 8 * BAY + 0.3, 9 * BAY - 0.3, 3.6, 3.82, 0.1, 0.5, 0x232427], ['S', 10 * BAY - 0.34, 10 * BAY - 0.28, 0, 5.8, 0.26, 0.3, 0xe8dc8a],
  ],
  rails: [...['X', 'Y', 'Z'].map((s, i) => [s, 0.3, [3.98, 4.19, 2.96][i] - 0.3, 6.25, 0.8, 0.45, 'bars', 0x55514b]), ['S', 0.3, 4 * BAY, 6.25, 0.8, 0.45, 'bars', 0x55514b], ...[1, 2].map((j) => ['S', 5 * BAY + 0.3, 8 * BAY - 0.3, 6.25 + j * FH, 0.75, 0.3, 'bars', 0x55514b])],
  cloths: [['S', 3 * BAY + 0.3, 4 * BAY - 0.3, 4.3, 1.2, 0.6, 0x2a2421], ['S', 5 * BAY + 0.3, 6 * BAY - 0.3, 3.6, 1.3, 0.5, 0xb8ab97]],
  boards: [
    ...[['X', 3.98], ['Y', 4.19], ['S', BAY]].map(([s, l]) => [s, 0.35, l - 0.35, 3.05, 5.8, 0.05, 'imanoglou', 0.4]), ['Z', 0.35, 2.61, 3.05, 5.8, 0.05, 'black'],
    ['S', 2 * BAY + 0.35, 3 * BAY - 0.35, 3.05, 5.8, 0.05, 'hublot', 0.4], ['S', 4 * BAY + 1.55, 5 * BAY - 0.33, 3.7, 4.9, 0.16, 'gofas'], ['S', 6 * BAY + 0.33, 7 * BAY - 0.33, 0.3, 3.1, 0.05, 'flowers', 0.25], ['S', 6 * BAY + 0.33, 7 * BAY - 0.33, 3.15, 5.8, 0.05, 'black'],
    ['S', 7 * BAY + 0.33, 8 * BAY - 0.33, 3.05, 5.8, 0.05, 'legami', 0.35], ['S', 8 * BAY + 0.32, 9 * BAY - 0.32, 3.85, 5.8, 0.05, 'zimari', 0.25], ['S', 9 * BAY + 0.32, 10 * BAY - 0.36, 3.1, 5.8, 0.05, 'mandelou', 0.3], ['S', 8 * BAY - 0.2, 8 * BAY + 0.2, 2.5, 2.72, 0.28, 'three'],
  ],
  pictures: {
    imanoglou: [330, 275, (g, w, h) => {
      ground(g, w, h, '#17171a'), shut(g, 0, 0, w, h * 0.42), says(g, 'IMANOGLOU', w / 2, h * 0.62, w * 0.72, 'tech', 36, '#f3f3f1');
      (g.fillStyle = '#c9c9c6'), range(5).forEach((k) => g.fillRect(w * (0.13 + k * 0.155), h * 0.78, w * 0.11, 5));
    }],
    black: [64, 64, (g, w, h) => shut(g, 0, 0, w, h)],
    hublot: [330, 275, (g, w, h) => { ground(g, w, h, '#17171a'), shut(g, 0, 0, w, h * 0.6), says(g, 'HUBLOT', w / 2, h * 0.79, w * 0.66, 'plain', 42, '#f3f3f1'); }],
    gofas: plate(170, 144, '#cbbda5', [['GOFAS', 0.5, 'didot', 38, '#5d5548'], ['JEWELRY', 0.74, 'thin', 12, '#5d5548']]),
    flowers: [180, 193, (g, w, h) => {
      ground(g, w, h, '#1d2a52'); let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
      for (let k = 0; k < 620; k++) { const x = w * r(), y = h * r(), a = 6.3 * r(); (g.fillStyle = ['#2f77b0', '#3aa0c0', '#254a86', '#e7a9a0', '#f1dfd2', '#4d5a3a'][k % 6]), g.beginPath(), g.ellipse(x, y, k % 6 > 2 ? 3 : 9, 3, a, 0, 7), g.fill(); }
    }],
    legami: [300, 316, (g, w, h) => { ground(g, w, h, '#1c1c1f'), shut(g, 0, 0, w, h * 0.45); (g.fillStyle = '#c4202c'), g.beginPath(), g.roundRect(w * 0.24, h * 0.52, w * 0.52, h * 0.38, 16), g.fill(), says(g, 'LEGAMi', w / 2, h * 0.67, w * 0.42, 'comic', 46, '#fff'), says(g, 'MILANO', w / 2, h * 0.82, w * 0.34, 'plain', 17, '#fff'); }],
    zimari: [300, 224, (g, w, h) => {
      ground(g, w, h, '#dcdad3'); (g.fillStyle = '#2c2d30'), g.fillRect(w * 0.05, 0, w * 0.4, h * 0.42), g.fillRect(w * 0.55, 0, w * 0.4, h * 0.42);
      (g.fillStyle = '#e2ad27'), g.beginPath(), g.moveTo(w * 0.24, h * 0.68), g.lineTo(w / 2, h * 0.4), g.lineTo(w * 0.76, h * 0.68), g.lineTo(w / 2, h * 0.98), g.fill(), says(g, 'ZIMARI', w / 2, h * 0.69, w * 0.32, 'fat', 30, '#2a2417');
    }],
    mandelou: [300, 310, (g, w, h) => { ground(g, w, h, '#3b3c41'); (g.fillStyle = '#141518'), g.beginPath(), g.arc(w / 2, h * 0.45, w * 0.36, Math.PI, 0), g.lineTo(w * 0.86, h * 0.62), g.lineTo(w * 0.14, h * 0.62), g.fill(); (g.fillStyle = '#7fa6c4'), g.beginPath(), g.arc(w / 2, h * 0.47, w * 0.31, Math.PI, 0), g.lineTo(w * 0.81, h * 0.59), g.lineTo(w * 0.19, h * 0.59), g.fill(), says(g, 'CHRISTOS MANDELOU', w / 2, h * 0.79, w * 0.8, 'tech', 26, '#e3b878'); }],
    three: plate(48, 27, '#1f63a8', [['3', 0.54, 'plain', 21, '#fff']]),
  },
  glows: [['S', 1.6, 1.4, 2.6, 2.2, 2, 1.5], ['S', 4.9, 1.4, 2.8, 2.6, 2, 1.1], ['S', 24.5, 1.4, 2.8, 2.3, 1.9, 1.5], ['S', 27.8, 1.4, 3, 2.7, 1.9, 1.1]],
};

const PORCH = 3.6, COLUMNS = [0.35, 5.7, 11.1, 16.5, 21.85], LONG = 22.16;
const lined = (w, h, back, rows) => [w, h, (g, W, H) => { ground(g, W, H, back); for (const [t, y, font, size, ink, bg, y0, y1] of rows) bg && ((g.fillStyle = bg), g.fillRect(0, H * y0, W, H * (y1 - y0))), says(g, t, W / 2, H * y, W * 0.84, font, size, ink); }];
const arcade = {
  name: 'syntagma-stadiou arcade', at: AT, seed: 27084, levels: 7, gf: 5.3, fh: FH, back: 0, first: 9, style: 5, paint: 0xe9e7e1,
  ring: [[-36.3, -91.9, 1], [-24.1, -73.4, 0], [-52.3, -54.9, 2], [-63.3, -71.5, 0], [-62.8, -74.8, 0]],
  frames: { S: { wall: 0 }, shops: { wall: 0, from: [0, -PORCH], to: [LONG, -PORCH] }, right: { wall: 0, from: [LONG - 0.05, -PORCH], to: [LONG - 0.05, 0] }, left: { wall: 0, from: [0.05, 0], to: [0.05, -PORCH] } },
  storeys: { 0: [[LONG, 'blind']] },
  plain: [['shops', 0, 5.6, -0.6, 4.6, 0, 0x2a211c], ['shops', 5.6, null, -0.6, 4.6, 0, 0xc8bca8], ['right', 0, null, -0.6, 4.6, 0, 0xbfb8aa], ['left', 0, null, -0.6, 4.6, 0, 0xbfb8aa], ['S', 0, null, 4.5, 5.3, 0, 0xeceae5]],
  panes: [...range(6).map((k) => ['S', 0.25, LONG - 0.25, 6.35 + k * FH, 8 + k * FH, 0.04, BAND, 0, 7, k + 1]), ['shops', 0.7, 5.2, 0, 2.7, 0.04, BIG, PHARMACY, 1], ['shops', 6.3, 10.6, 0.1, 2.9, 0.04, BIG, CLOTHES, 1], ['shops', 11.7, 16, 0.1, 2.9, 0.04, BIG, CLOTHES, 1], ['shops', 17.1, 21.4, 0.1, 2.9, 0.04, BIG, SMALL, 1]],
  boxes: [...range(6).map((k) => ['S', 0, LONG, 5.25 + k * FH, 6.3 + k * FH, 0, 0.14, 0xefede8]), ['S', 0, LONG, 22.45, 22.75, 0, 0.3, 0xefede8], ...COLUMNS.map((u) => ['S', Math.max(0, u - 0.32), Math.min(LONG, u + 0.32), -0.7, 4.5, -0.7, -0.02, 0xd9d4c9]),
    // the two green crosses of the chemist's hang out over the pavement
    ...[0.7, 6.2].flatMap((u) => [['S', u, u + 0.12, 3.4, 3.72, 0.12, 1.16, 0x1fb85a], ['S', u, u + 0.12, 3.05, 4.07, 0.48, 0.8, 0x1fb85a]])],
  floors: [['S', [[0, 0], [LONG, 0], [LONG, -PORCH], [0, -PORCH]], 4.52, false, 0xd8cdbd]],
  boards: [['S', 0.05, 0.65, 0.3, 3.9, 0.02, 'chemist', 0.2], ['S', 5.42, 5.98, 0.9, 4.2, 0.02, 'list', 0.15], ['S', 10.82, 11.38, 1.4, 4, 0.02, 'names', 0.1], ['shops', 0.7, 5.2, 2.8, 3.7, 0.05, 'pharmacy', 0.35], ['shops', 6.3, 10.6, 2.95, 3.9, 0.05, 'white', 0.4], ['shops', 11.7, 16, 2.95, 3.9, 0.05, 'pinko', 0.4], ['shops', 17.1, 21.4, 2.95, 3.9, 0.05, 'tag', 0.4]],
  pictures: {
    chemist: [70, 400, (g, w, h) => { ground(g, w, h, '#17181a'), g.translate(w / 2, h * 0.52), g.rotate(-Math.PI / 2), says(g, 'pharmacie centrale', 0, 0, h * 0.8, 'plain', 36, '#dfe5e0'); }],
    list: lined(72, 400, '#e4e2dc', [['SOP Coins', 0.36, 'slab', 15, '#33302c'], ['FIROTECH', 0.55, 'plain', 14, '#24437e'], ['pharmacie', 0.7, 'plain', 14, '#5fae7a', '#17181a', 0.62, 1], ['centrale', 0.76, 'plain', 14, '#5fae7a'], ['', 0.1, 'plain', 10, '#fff', '#3a2320', 0, 0.2]]),
    names: lined(72, 320, '#e4e2dc', [['', 0.2, 'plain', 10, '#fff', '#22314a', 0.1, 0.28], ['', 0.2, 'plain', 10, '#fff', '#e3b52c', 0.75, 0.92]]),
    pharmacy: plate(430, 86, '#1b1c1d', [['pharmacie centrale', 0.53, 'plain', 42, '#8fd0a4']]), white: plate(430, 95, '#191a1c', [['Off-White', 0.53, 'slab', 56, '#f3c98a']]), pinko: plate(430, 95, '#ece7dc', [['PINKO', 0.53, 'plain', 56, '#1b1b1d']]), tag: plate(430, 95, '#1b1c1e', [['TAG Heuer', 0.53, 'plain', 50, '#f0f0ee']]),
  },
  glows: [['S', 3, -1.5, 3.4, 1.9, 2.1, 2], ['S', 8.4, -1.5, 3.4, 2.4, 2, 1.4], ['S', 13.8, -1.5, 3.4, 2.3, 2, 1.6], ['S', 19.2, -1.5, 3.4, 2.2, 2, 1.7]],
};

const FIN = 0xf0eee8, ROW = 3.3, DECK = 7.2, STEP = 16.1 / 12;
const art = (g, w, h, y0, y1, n) => { let s = 9; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; for (let k = 0; k < n; k++) { const x = w * r(), y = h * (y0 + (y1 - y0) * r()), a = 6.3 * r(); (g.fillStyle = ['#e39a3c', '#d8752a', '#3f78b8', '#e8c27a', '#8a4b2a'][k % 5]), g.beginPath(), g.ellipse(x, y, 13, 6, a, 0, 7), g.fill(); } };
const fins = {
  name: 'syntagma-stadiou fins', at: AT, seed: 27081, levels: 7, gf: DECK, fh: ROW, back: 0, first: 9, style: 5, paint: 0xe9e6df,
  ring: [[-51.1, -53.7, 2], [-41.4, -52, 2], [-42.2, -47, 2], [-28, -44.6, 0], [-32.6, -17.3, 1], [-56.6, -21.4, 0]],
  // the passage of the exchange office goes into the house
  frames: { K: { wall: 4 }, blue: { wall: 4, from: [10.1, 0], to: [10.1, -5] }, end: { wall: 4, from: [10.1, -5], to: [13.45, -5] }, side: { wall: 4, from: [13.45, -5], to: [13.45, 0] } }, storeys: { 4: [[24.35, 'blind']] },
  plain: [['K', 0, 3.3, -0.8, 6.6, 0, 0x4b4a48], ['K', 3.3, 10.1, -0.8, 6.6, 0, 0xe4e1da], ['K', 13.45, null, -0.8, 6.6, 0, 0xe4e1da], ['K', 0, null, 6.6, DECK, 0, 0xe4e1da], ['blue', 0, null, -0.8, 6.6, 0, 0x1f7fc0], ['end', 0, null, -0.8, 6.6, 0, 0x4a4744], ['side', 0, null, -0.8, 6.6, 0, 0xd9d2c4]],
  panes: [
    ...range(6).flatMap((k) => [['K', 2.75, 18.85, DECK + 0.55 + k * ROW, DECK + 2.8 + k * ROW, 0.04, PLAIN, 0, 12, k + 1], ['K', 0.35, 2.4, DECK + 0.25 + k * ROW, DECK + 2.6 + k * ROW, 0.04, FRENCH, 0, 1, k + 1], ['K', 19.3, 22.1, DECK + 0.25 + k * ROW, DECK + 2.6 + k * ROW, 0.04, FRENCH, 0, 2, k + 1]]),
    ['K', 0.4, 3, 0, 3, 0.04, BIG, CAFE, 1], ['K', 4, 8.2, 0, 3.15, 0.04, SHOP, OFFICE, 1], ['blue', 0.6, 4.6, 0, 2.5, 0.04, BIG, OFFICE, 1], ['end', 0.5, 2.9, 0, 3, 0.04, DOOR], ['K', 13.9, 18.4, 0, 3, 0.04, BIG, CAFE, 1],
  ],
  boxes: [
    ...range(7).map((k) => ['K', 0, 22.4, DECK - 0.25 + k * ROW, DECK + 0.1 + k * ROW, 0, 0.95, FIN]), ...range(6).flatMap((k) => range(13).map((j) => ['K', 2.68 + j * STEP, 2.82 + j * STEP, DECK + 0.1 + k * ROW, DECK - 0.25 + (k + 1) * ROW, 0, 0.75, FIN])),
    ['K', 22.4, 24.3, -0.7, DECK + 6 * ROW + 0.1, 0, 0.95, FIN], ['K', 8.5, 10.1, -0.7, 6.95, 0, 0.35, 0xe9e7e2], ['K', 3.2, 3.8, -0.7, 6.95, 0, 0.35, 0xe9e7e2], ['K', 18.65, 19, -0.7, 6.95, 0, 0.35, 0xe9e7e2], ['K', 13.4, 13.7, -0.7, 6.95, 0, 0.35, 0x8d9698],
    ['K', 3.8, 8.5, 3.25, 5.3, 0, 0.3, 0x1f86c8], ['K', 13.7, 18.65, 4.1, 5.85, 0, 0.3, 0xf1f1ee],
    ...[19.05, 22.05].flatMap((u) => [['K', u - 0.05, u + 0.4, 3.42, 3.57, 0.3, 0.42, 0x2c9a4c], ['K', u + 0.1, u + 0.25, 3.27, 3.72, 0.3, 0.42, 0x2c9a4c]]),
  ],
  floors: [['K', [[10.1, 0], [13.45, 0], [13.45, -5], [10.1, -5]], 6.58, false, 0xcdbda6]],
  rails: range(6).flatMap((k) => [['K', 0.05, 2.65, DECK + 0.1 + k * ROW, 0.95, 0.88, 'bars', 0xc9ccca], ['K', 18.95, 22.4, DECK + 0.1 + k * ROW, 0.95, 0.88, 'bars', 0xc9ccca]]),
  cloths: [['K', 13.6, 18.7, 4.05, 2.4, 1.6, 0x5a564f, 0.3], ['K', 0.2, 3.2, 3.5, 1.4, 0.5, 0x6f6a63]],
  boards: [['K', 3.85, 8.45, 3.3, 5.28, 0.32, 'one', 0.4], ['K', 3.85, 8.45, 5.35, 6.6, 0.05, 'blue', 0.15], ['K', 0.2, 3.1, 4.4, 6.5, 0.05, 'blue', 0.15], ['blue', 0.2, 4.8, 2.7, 5.4, 0.05, 'exchange', 0.4], ['K', 13.75, 18.6, 4.15, 5.8, 0.32, 'gregory', 0.3], ['K', 19.05, 22.35, 0, 3.15, 0.05, 'door', 0.3], ['K', 19.05, 22.35, 3.2, 4.45, 0.2, 'chemist', 0.45], ['K', 19.05, 22.35, 4.5, 6.3, 0.05, 'art', 0.2], ['K', 19.3, 21.9, 11.1, 11.55, 0.96, 'vivify']],
  pictures: {
    one: [460, 198, (g, w, h) => {
      ground(g, w, h, '#1f86c8'); (g.fillStyle = '#16171a'), g.fillRect(0, 0, w * 0.48, h * 0.3), (g.fillStyle = '#f2c618'), g.fillRect(w * 0.48, 0, w * 0.52, h * 0.3), says(g, 'WesternUnion', w * 0.27, h * 0.16, w * 0.36, 'fat', 26, '#f2c618'), says(g, 'Money Transfer', w * 0.73, h * 0.16, w * 0.4, 'plain', 26, '#1b1b1b');
      says(g, 'ONE', w * 0.4, h * 0.65, w * 0.34, 'fat', 84, '#23246e'), (g.fillStyle = '#23246e'), g.beginPath(), g.arc(w * 0.86, h * 0.66, 25, 0, 7), g.fill();
    }],
    blue: [64, 64, (g, w, h) => { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#1d6e9c'), f.addColorStop(1, '#2a8cb8'), (g.fillStyle = f), g.fillRect(0, 0, w, h); }],
    exchange: [400, 235, (g, w, h) => { ground(g, w, h, '#1f7fc0'), (g.fillStyle = '#f4f4f1'), g.beginPath(), g.arc(w * 0.2, h * 0.2, 34, 0, 7), g.fill(), says(g, 'O€', w * 0.2, h * 0.2, 50, 'fat', 34, '#23246e'), says(g, 'EXCHANGE', w * 0.52, h * 0.5, w * 0.8, 'plain', 62, '#fff'), says(g, 'ΣΥΝΑΛΛΑΓΜΑ', w * 0.52, h * 0.73, w * 0.8, 'plain', 46, '#fff'), (g.fillStyle = '#f2c618'), g.fillRect(0, h * 0.88, w, h * 0.12); }],
    gregory: [485, 165, (g, w, h) => { ground(g, w, h, '#f2f2ef'); let s = 5; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; for (let k = 0; k < 420; k++) (g.fillStyle = '#c6c8c4'), g.fillRect(w * r(), h * r(), 3, 3); says(g, 'Γρηγόρης', w * 0.5, h * 0.5, w * 0.46, 'brush', 72, '#6cb52d'); }],
    door: [330, 315, (g, w, h) => { ground(g, w, h, '#f1efe9'), art(g, w, h, 0.4, 0.98, 46), (g.fillStyle = '#26282b'), g.fillRect(w * 0.6, h * 0.24, w * 0.24, h * 0.76), says(g, 'PHARMACY', w * 0.3, h * 0.12, w * 0.4, 'plain', 25, '#d9b81f'), says(g, 'Downtown', w * 0.3, h * 0.22, w * 0.3, 'plain', 20, '#6a6a66'), says(g, 'KORRES', w * 0.76, h * 0.14, w * 0.24, 'plain', 18, '#33415e'); }],
    chemist: [330, 125, (g, w, h) => { ground(g, w, h, '#8a9289'), says(g, 'ΦΑΡΜΑΚΕΙΟ', w / 2, h * 0.27, w * 0.96, 'fat', 48, '#5cc14e'), says(g, 'Pharmacie', w / 2, h * 0.75, w * 0.7, 'slab', 46, '#5cc14e'); }],
    art: [240, 131, (g, w, h) => { ground(g, w, h, '#f1efe9'), art(g, w * 0.68, h, 0.08, 0.92, 30), (g.fillStyle = '#5d625f'), g.fillRect(w * 0.7, h * 0.08, w * 0.28, h * 0.84); }],
    vivify: plate(260, 45, '#ddd9cf', [['VIVIFY', 0.54, 'thin', 36, '#5a5750']]),
  },
  glows: [['K', 11.8, -2, 3, 2, 2, 2], ['K', 6, 1.6, 3, 1.6, 2, 2.4], ['K', 16.2, 1.6, 3, 2.6, 2, 1.2], ['K', 20.7, 1.6, 3, 1.6, 2.4, 1.6]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_26': { 27055: offices, 27084: arcade, 27081: fins } };
