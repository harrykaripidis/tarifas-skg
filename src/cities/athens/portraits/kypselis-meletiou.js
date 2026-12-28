// Κυψέλης with Αγίου Μελετίου. Measured on Mapillary 450944230078270, 356131826717136, 1020123272016040, 2304359726397930, 2663411143793895 (July 2022)
// and 388386379286904, 431857282067531, 439184387896735 (February 2022, their places on the map are some metres off: widths are taken from the angles in the panoramas).
import { BIG, CAFE, DOOR, MARKET, OFFICE, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [348, -2650];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const roller = (col, dark, scrawl) => (g, w, h) => {
  ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2.5);
  if (!scrawl) return; const r = dice(scrawl); (g.lineWidth = 4);
  for (let k = 0; k < 4; k++) { (g.strokeStyle = ['#c9c6bd', '#3c5a86', '#1f1f22', '#8a3f55'][k]), g.beginPath(), g.moveTo(w * (0.08 + 0.2 * k), h * 0.75); for (let n = 0; n < 4; n++) g.quadraticCurveTo(w * (0.02 + 0.2 * k + 0.25 * r()), h * (0.4 + 0.5 * r()), w * (0.05 + 0.2 * k + 0.2 * r()), h * (0.45 + 0.4 * r())); g.stroke(); }
};
/** Bills pasted one over the other; the strokes stand for text nobody can read in the photos. */
const bills = (back, seed, n) => (g, w, h) => {
  ground(g, w, h, back); const r = dice(seed), a = Math.min(w * 0.42, h * 0.15);
  for (let k = 0; k < n; k++) {
    const x = r() * (w - a), y = h * (0.05 + 0.65 * r()), b = a * 1.35; (g.fillStyle = ['#c2bcae', '#a1493a', '#b89f4c', '#5f8791', '#cfcabd', '#8d887d'][k % 6]), g.fillRect(x, y, a, b);
    (g.fillStyle = 'rgba(25,25,30,.6)'), g.fillRect(x + a * 0.12, y + b * 0.12, a * 0.7, b * 0.13); for (let q = 0; q < 3; q++) g.fillRect(x + a * 0.12, y + b * (0.42 + 0.15 * q), a * 0.6, b * 0.05);
  }
};

const TAN = 0xb9ad98, PILLAR = 0x6d675e, INNER = 0xc9b68e;
const market = (g, w, h) => { ground(g, w, h, '#b3202a'); (g.fillStyle = '#7d1219'), g.fillRect(0, h * 0.86, w, h * 0.14); for (let k = 0; k < 5; k++) (g.fillStyle = k % 2 ? '#e9e1d4' : '#d4a73a'), g.fillRect(w * (0.03 + 0.195 * k), h * 0.16, w * 0.16, h * 0.58), (g.fillStyle = '#a21a24'), g.fillRect(w * (0.05 + 0.195 * k), h * 0.3, w * 0.09, h * 0.1), g.fillRect(w * (0.05 + 0.195 * k), h * 0.5, w * 0.12, h * 0.08); };
const upright = (g, w, h) => {
  ground(g, w, h, '#e9e7e0'); (g.fillStyle = '#22252a'), g.beginPath(), g.arc(w / 2, h * 0.055, w * 0.36, 0, 7), g.fill(), says(g, '24h', w / 2, h * 0.057, w * 0.6, 'plain', w * 0.34, '#f2efe8');
  [...'MARKET'].forEach((c, k) => says(g, c, w / 2, h * (0.19 + 0.135 * k), w * 0.8, 'plain', w * 0.86, '#c0202c', 800));
};
const grill = (g, w, h) => {
  ground(g, w, h, '#4a2219'); (g.fillStyle = '#5d2d20'); for (let y = 0; y < h; y += 16) g.fillRect(0, y, w, 8);
  (g.fillStyle = '#17181a'), g.beginPath(), g.arc(w * 0.5, h * 0.27, h * 0.19, 0, 7), g.fill(), (g.strokeStyle = '#8f8a84'), (g.lineWidth = 3), g.stroke();
  g.save(), g.translate(w * 0.5, h * 0.26), g.rotate(-0.1), says(g, 'ο Βαρδάρης', 0, 0, w * 0.72, 'brush', h * 0.13, '#e9dfd6'), g.restore();
  (g.fillStyle = '#16130f'), g.fillRect(w * 0.06, h * 0.5, w * 0.36, h * 0.5), g.fillRect(w * 0.48, h * 0.5, w * 0.48, h * 0.26); (g.fillStyle = '#b98645'), g.fillRect(w * 0.5, h * 0.54, w * 0.44, h * 0.05), g.fillRect(w * 0.1, h * 0.55, w * 0.26, h * 0.04);
  (g.fillStyle = '#c9c4ba'), g.fillRect(w * 0.47, h * 0.75, w * 0.5, h * 0.03); (g.fillStyle = '#6a3022'), g.fillRect(w * 0.48, h * 0.78, w * 0.48, h * 0.22);
};
const optics = (g, w, h) => {
  ground(g, w, h, '#c7ae78'); (g.fillStyle = '#efe6cc'), g.fillRect(w * 0.12, h * 0.02, w * 0.76, h * 0.17); (g.strokeStyle = '#d2571f'), (g.lineWidth = 6), g.beginPath(), g.arc(w * 0.22, h * 0.105, h * 0.045, 0.7, 5.6), g.stroke();
  says(g, 'ΟΠΤΙΚΑ', w * 0.58, h * 0.07, w * 0.5, 'plain', h * 0.055, '#3b3226'), says(g, 'ΦΑΚΟΙ ΕΠΑΦΗΣ', w * 0.58, h * 0.14, w * 0.5, 'plain', h * 0.05, '#3b3226');
  (g.fillStyle = '#6a5838'); for (let k = 0; k < 14; k++) g.fillRect(w * (0.08 + 0.06 * k), h * 0.235, w * 0.04, h * 0.045);
  (g.fillStyle = '#1b1d1f'), g.fillRect(w * 0.05, h * 0.32, w * 0.9, h * 0.68); const r = dice(9);
  for (let k = 0; k < 60; k++) (g.fillStyle = ['#e7ddc6', '#9fb4ba', '#c78d4c'][k % 3]), g.fillRect(w * (0.08 + 0.82 * r()), h * (0.36 + 0.5 * r()), 7, 4);
  (g.fillStyle = '#77736a'), g.fillRect(w * 0.6, h * 0.32, 5, h * 0.68), g.fillRect(w * 0.05, h * 0.93, w * 0.9, 4);
};
const rows = [1.5, 5.2, 8.6, 11.8, 14.8, 18.2];
const long = {
  name: 'kypselis-meletiou market', at: AT, seed: 11127, levels: 6, gf: 4.2, fh: 3.05, back: 1, first: 1, sun: true, paint: TAN, slab: [0.24, 0xcac2b2], flats: { rail: 'bars', iron: 0x6f675c, cloth: 0xd3b566, stripes: false },
  ring: [[29.8, -4.9, 2], [25.6, -0.1, 2], [29.1, 2.6, 2], [32.8, -2.8, 2], [45.6, 7.8, 2], [35.2, 22.5, 0], [21.7, 11.9, 2], [25.6, 6.9, 2], [22.7, 4.7, 2], [18.6, 9.9, 0], [4.7, -0.1, 1], [15.6, -15.3, 0]],
  frames: { N: { wall: 10 }, A: { wall: 10, from: [0, -1.8], to: [18.7, -1.8] }, end: { wall: 10, from: [0, 0], to: [0, -1.8] } },
  storeys: { 10: [[0.3, 'blind'], [6.4, 'flats'], [12.5, 'flats'], [18.4, 'flats'], [18.7, 'blind']] },
  plain: [['A', 0, null, -0.8, 4.2, 0, INNER, 0.3], ['end', 0, null, -0.8, 4.2, 0, 0x9a8f7c]],
  panes: [['A', 1.9, 4.9, 0.1, 2.9, 0.05, SHOP, MARKET, 2], ['A', 5.5, 8.4, 0.1, 2.9, 0.05, BIG, MARKET, 2], ['A', 9.1, 11.3, 2.75, 3.8, 0.05, BIG, OFFICE, 2]],
  boxes: [...rows.map((u) => ['N', u - 0.27, u + 0.27, -0.8, 4.2, -0.55, 0, PILLAR]), ['N', 0, 18.7, 3.85, 4.2, -0.35, 0, TAN],
    ['A', 5.6, 8.3, 0, 0.75, 0.3, 1.1, 0x4c6b3a], ['A', 5.7, 6.5, 0.75, 0.9, 0.35, 1.05, 0xd9812c], ['A', 6.6, 7.4, 0.75, 0.9, 0.35, 1.05, 0xb8322a], ['A', 7.5, 8.2, 0.75, 0.9, 0.35, 1.05, 0x7fa23a],
    ['N', 15.6, 15.9, 0.62, 0.7, 0.25, 0.55, 0xe0b21f], ['N', 15.7, 15.8, 0, 0.62, 0.35, 0.45, 0xe0b21f], ['N', 16.9, 17.2, 0.62, 0.7, 0.3, 0.6, 0xb8262a], ['N', 17, 17.1, 0, 0.62, 0.4, 0.5, 0xb8262a]],
  floors: [['N', [[0, 0], [18.7, 0], [18.7, -1.85], [0, -1.85]], 4.18, false, 0xb7ab93]],
  cloths: [['N', 0.6, 6.2, 13, 1.7, 1, 0xd3b566], ['N', 6.7, 12.3, 13, 1.7, 0.9, 0xd8bd74], ['N', 12.8, 18.2, 13, 1.7, 0.6, 0xcfae5c], ['N', 0.6, 6.2, 9.95, 1.7, 0.9, 0xcfae5c], ['N', 6.7, 12.3, 9.95, 1.7, 1, 0xd3b566]],
  boards: [['A', 5.3, 8.5, 3, 3.75, 0.12, 'red', 0.5], ['A', 1.8, 5, 3, 3.75, 0.12, 'red', 0.35], ...rows.slice(0, 3).map((u) => ['N', u - 0.26, u + 0.26, 0.5, 4.1, 0.04, 'upright', 0.25]),
    ['A', 9, 11.4, 0, 2.7, 0.06, 'entry'], ['A', 12.1, 14.6, 0, 3.8, 0.06, 'optics', 0.25], ['A', 15, 18, 0, 3.8, 0.06, 'grill', 0.3], ...rows.slice(3, 5).map((u) => ['N', u - 0.26, u + 0.26, 0.2, 2.5, 0.03, 'billsA'])],
  pictures: {
    red: [330, 76, market], upright: [64, 440, upright], optics: [260, 390, optics], grill: [300, 380, grill], billsA: [54, 230, bills('#77716a', 5, 7)],
    entry: [210, 236, (g, w, h) => { ground(g, w, h, '#a99b7c'); (g.fillStyle = '#d6bd6a'), g.fillRect(w * 0.02, 0, w * 0.8, h * 0.18); (g.fillStyle = '#6b5a33'); for (let k = 0; k < 3; k++) g.fillRect(w * 0.08, h * (0.035 + 0.045 * k), w * 0.66, 3); for (const [x, a] of [[0.03, 0.42], [0.48, 0.48]]) (g.fillStyle = '#dedcd4'), g.fillRect(w * x, h * 0.22, w * a, h * 0.78), (g.fillStyle = '#6f7d80'), g.fillRect(w * (x + 0.05), h * 0.26, w * (a - 0.1), h * 0.32), g.fillRect(w * (x + 0.05), h * 0.63, w * (a - 0.1), h * 0.3); }],
  },
  street: [2.2, 5.2, 8.2, 11.2, 14.2, 17.2].map((u) => ['bollard', 'N', u, 1.6]),
  glows: [['A', 6.9, 1.6, 2.8, 2.6, 2, 1.3], ['A', 16.4, 1.4, 2.6, 2, 1.9, 1.1]],
};

const YELLOW = 0xd8c08d, SHADE = 0xc4ab78, BROWN = 0x8b806c;
/** The old bill of the theatre shows people and a slogan, so only its colours are kept. */
const strip = (word) => (g, w, h) => {
  ground(g, w, h, '#cdc4b8'); const r = dice(word ? 21 : 33); for (let k = 0; k < 46; k++) (g.globalAlpha = 0.55), (g.fillStyle = ['#a9745a', '#7b4a38', '#c79a7c', '#5a3a2c', '#b98a45', '#8c8f86'][k % 6]), g.beginPath(), g.ellipse(w * r(), h * (0.35 + 0.6 * r()), h * (0.1 + 0.2 * r()), h * (0.12 + 0.25 * r()), 3 * r(), 0, 7), g.fill(); g.globalAlpha = 1;
  if (word) (g.fillStyle = '#d8d0c4'), g.fillRect(0, 0, w * 0.2, h), g.save(), g.translate(w * 0.1, h * 0.42), g.rotate(-0.1), says(g, 'HAIR', 0, 0, w * 0.17, 'plain', h * 0.42, '#a8446a', 800), g.restore();
  (g.fillStyle = '#e3ded4'), g.fillRect(0, 0, w, 4), g.fillRect(0, h - 4, w, 4);
};
const wood = (lines) => (g, w, h) => { ground(g, w, h, '#c08a2a'); (g.fillStyle = 'rgba(70,40,8,.28)'); for (let x = 0; x < w; x += 17) g.fillRect(x, 0, 3, h); for (const [t, x, y, a, face, s, c] of lines) says(g, t, w * x, h * y, w * a, face, h * s, c); };
const steps = (g, w, h) => {
  ground(g, w, h, '#b79f70'); (g.fillStyle = '#5a2f1f'), g.fillRect(w * 0.42, 0, w * 0.58, h * 0.74); (g.fillStyle = '#74402a'), g.fillRect(w * 0.44, h * 0.08, w * 0.17, h * 0.66), g.fillRect(w * 0.83, h * 0.08, w * 0.15, h * 0.66); (g.fillStyle = '#241c1a'), g.fillRect(w * 0.63, h * 0.1, w * 0.18, h * 0.64);
  (g.fillStyle = '#5b574f'), g.fillRect(w * 0.16, h * 0.2, w * 0.15, h * 0.66);
};
const theatre = {
  name: 'kypselis-meletiou theatre', at: AT, seed: 11126, levels: 6, gf: 4.5, fh: 2.95, back: 1, first: 1, sun: true, paint: YELLOW, slab: [0.22, 0xc9bda0], flats: { rail: 'bars', iron: 0x5a5247, cloth: 0x4d7a5c, stripes: false },
  ring: [[18.6, 9.9, 2], [21.7, 11.9, 0], [36.5, 23.5, 2], [26.8, 37, 2], [29.6, 38.9, 2], [24.4, 47.5, 2], [-6.8, 28.5, 0], [-12.2, 25.7, 1], [-5.2, 14.6, 2], [6.6, 23.1, 1], [9.8, 18.3, 2], [-1.4, 9.2, 1], [4.7, -0.1, 0]],
  frames: { T: { wall: 7 }, S: { wall: 8 }, B: { wall: 9 }, R: { wall: 10 }, H: { wall: 11 }, A: { wall: 7, from: [0, -2], to: [13.16, -2] }, tEnd: { wall: 7, from: [13.16, -2], to: [13.16, 0] }, I: { wall: 11, from: [0, -1.8], to: [11.1, -1.8] }, east: { wall: 7, from: [-3.4, 1.2], to: [-3.4, 2.5] }, west: { wall: 7, from: [-3.46, 2.5], to: [-3.46, 1.2] } },
  storeys: { 7: [[0.4, 'blind'], [6.6, 'flats'], [12.8, 'flats'], [13.16, 'blind']], 11: [[0.3, 'blind'], [5.5, 'flats'], [10.8, 'flats'], [11.1, 'blind']], 9: [[5.76, 'blind']] },
  plain: [['A', 0, null, -0.8, 4.5, 0, SHADE], ['tEnd', 0, null, -0.8, 4.5, 0, BROWN], ['I', 0, null, -0.8, 4.5, 0, 0x8f836d, 0.4], ['S', 0, 12.5, -0.8, 4.5, 0, YELLOW, 0.2], ['B', 0, null, -0.8, 4.5, 0, SHADE], ['R', 1.8, null, -0.8, 4.5, 0, YELLOW, 0.2]],
  panes: [['A', 1.2, 4, 0.1, 3.05, 0.05, SHOP, CAFE, 2], ['A', 4.3, 6.5, 0.1, 3.05, 0.05, SHOP, CAFE, 2], ['S', 7.7, 12.2, 0.4, 3, 0.05, SHOP, CAFE, 3], ['R', 2.3, 6, 0.2, 3.4, 0.05, BIG, SMALL, 2], ['B', 0.4, 2, 5, 7, 0.04, WINDOW, 0, 1, 1]],
  boxes: [
    ...[[0.05, 0.75], [5.1, 5.8], [11, 11.6]].map(([a, z]) => ['T', a, z, -0.8, 4.5, -0.6, 0, BROWN]), ['T', 0, 13.16, 4.05, 4.5, -0.35, 0, SHADE],
    ...[[0, 0.4], [3.8, 4.3], [6.7, 7.2], [9.5, 10.15]].map(([a, z]) => ['H', a, z, -0.8, 4.5, -0.55, 0, BROWN]), ['H', 0, 11.1, 4.1, 4.5, -0.35, 0, SHADE],
    // one balcony spans the court in the photos: without it the gap between the two halves reads as a side street
    ['T', -6.5, -0.02, 4.1, 4.5, -0.9, 1.2, 0xc9bda0],
    ...[0, 1, 2, 3].map((k) => ['B', 1.6, 5.7, -0.5, 0.18 + 0.18 * k, 0.1, 1.9 - 0.4 * k, 0xaba595]), ['S', 5.2, 6.1, 2.7, 3.3, 0, 0.35, 0xd8d6ce], ['S', 6.3, 7.2, 2.7, 3.3, 0, 0.35, 0xcfccc2], ['R', 7.4, 8.2, 3, 3.6, 0, 0.35, 0xd8d6ce],
    ['R', 9, 10.6, -0.4, 2.7, 0, 0.05, 0x55524b],
  ],
  floors: [['T', [[0, 0], [13.16, 0], [13.16, -2.05], [0, -2.05]], 4.48, false, 0xc2b08a], ['H', [[0, 0], [11.1, 0], [11.1, -1.85], [0, -1.85]], 4.48, false, 0xc2b08a]],
  rails: [['T', -6.5, -0.02, 4.5, 1, 1.15, 'bars', 0x5a5247]],
  cloths: [['T', 0.8, 6.4, 16.1, 1.5, 0.6, 0x4d7a5c], ['H', 0.6, 5.2, 16.1, 1.5, 0.6, 0x3f8068], ['H', 5.8, 10.6, 16.1, 1.5, 0.5, 0x4d7a5c], ['H', 0.6, 5.2, 13.15, 1.5, 0.4, 0x3f8068]],
  boards: [['T', 5.2, 11.6, 4.1, 5.5, 1.5, 'hair', 0.04], ['T', -6.5, -0.05, 4.05, 5.25, 1.26, 'strip', 0.04], ['east', 0, 1.3, 2.75, 5.3, 0, 'rialto', 0.35], ['west', 0, 1.3, 2.75, 5.3, 0, 'rialto', 0.35],
    ['A', 1.1, 6.7, 3.15, 4, 0.12, 'greg', 0.4], ['S', 7.5, 12.4, 3.1, 4, 0.12, 'juice', 0.4], ['A', 7, 10.6, 3.2, 4, 0.1, 'stage', 0.1], ['A', 7, 10.6, 0, 3.15, 0.06, 'shutA'], ['A', 10.9, 13, 0, 3.4, 0.06, 'shutB'],
    ['H', 0.45, 3.75, 3.5, 4.1, 0.08, 'actor', 0.15], ['I', 0.6, 3.6, 0.5, 3.2, 0.06, 'pasted'], ['I', 4.5, 6.5, 0, 2.7, 0.06, 'shutB'], ['I', 6.9, 9.4, 0.5, 3.2, 0.06, 'pasted'], ['I', 9.8, 11.05, 0, 3, 0.06, 'shutB'],
    ['B', 0, 5.76, 0.72, 4.3, 0.06, 'steps'], ['T', 0.08, 0.72, 0.2, 2.7, 0.03, 'billsB'], ['T', 5.13, 5.77, 0.2, 2.9, 0.03, 'billsC'], ['T', 11.02, 11.58, 0.2, 2.9, 0.03, 'billsC'], ['H', 9.53, 10.12, 0.2, 2.9, 0.03, 'billsB']],
  pictures: {
    hair: [560, 122, strip(true)], strip: [480, 90, strip(false)], greg: [480, 74, wood([['Γρηγόρης', 0.5, 0.52, 0.5, 'brush', 0.66, '#2b1a0c']])], juice: [420, 78, wood([['Καφές', 0.22, 0.52, 0.3, 'brush', 0.6, '#2b1a0c'], ['ΚΡΥΟΙ ΧΥΜΟΙ', 0.7, 0.2, 0.5, 'plain', 0.24, '#2b1a0c'], ['ΖΑΧΑΡΩΔΗ', 0.7, 0.5, 0.5, 'plain', 0.24, '#2b1a0c'], ['ΠΟΤΑ', 0.7, 0.8, 0.5, 'plain', 0.24, '#a3241c']])],
    rialto: [130, 255, (g, w, h) => { ground(g, w, h, '#a3172a'); (g.strokeStyle = '#d9c3bd'), (g.lineWidth = 3), g.strokeRect(5, 5, w - 10, h - 10); says(g, 'Θέατρο', w / 2, h * 0.11, w * 0.8, 'slab', 25, '#f0e6df'); [...'ΡΙΑΛΤΟ'].forEach((c, k) => says(g, c, w / 2, h * (0.25 + 0.13 * k), w, 'slab', 31, '#f0e6df')); }],
    stage: plate(300, 66, '#231f1e', [['ΘΕΑΤΡΟ', 0.54, 'plain', 36, '#cfc8bc']]), actor: plate(400, 72, '#ddd8ca', [['ΘΕΑΤΡΟ ΑΛ. ΑΛΕΞΑΝΔΡΑΚΗΣ', 0.54, 'plain', 30, '#7c2f2a']]),
    shutA: [220, 190, roller('#6f6a63', '#4b4742')], shutB: [130, 190, roller('#59554f', '#3c3935', 12)], pasted: [260, 230, (g, w, h) => { bills('#3a3733', 41, 22)(g, w, h); (g.fillStyle = '#6a5a45'); for (const x of [0, 0.33, 0.66, 0.98]) g.fillRect(w * x, 0, 6, h); g.fillRect(0, h * 0.24, w, 5); }],
    steps: [340, 210, steps], billsB: [56, 210, bills('#7b7365', 15, 7)], billsC: [56, 210, bills('#4c8fa0', 8, 6)],
  },
  street: [...[1.5, 4.5, 7.5, 10.5].map((u) => ['bollard', 'H', u, 1.6]), ...[-4.8, -1.8, 1.2, 4.2, 7.2, 10.2].map((u) => ['bollard', 'T', u, 1.6]), ['scooter', 'S', 5.6, 1.6], ['scooter', 'S', 7.6, 1.5], ['bush', 'B', 1, 0.9, 0.7]],
  glows: [['A', 3.8, 1.3, 3, 2.8, 2, 1.2], ['S', 10, 1.2, 2.8, 2.4, 1.9, 1.1]],
};

const GREY = 0x77787a, WHITE = 0xe2e1dc, BRICK = 0x94604a;
const kiosk = (g, w, h) => {
  ground(g, w, h, '#45464d'); const x = h * 0.42, y = h * 0.42, r = h * 0.2; // a heart, one half red and one green
  for (const [s, c] of [[-1, '#d8372f'], [1, '#4fa845']]) (g.fillStyle = c), g.beginPath(), g.moveTo(x, y + r * 1.7), g.bezierCurveTo(x + s * r * 1.9, y + r * 0.4, x + s * r * 1.6, y - r * 1.4, x, y - r * 0.5), g.closePath(), g.fill();
  says(g, "KIOSKY'S", w * 0.6, h * 0.37, w * 0.7, 'plain', h * 0.42, '#f2f1ec', 800), says(g, 'CONVENIENCE STORE', w * 0.6, h * 0.76, w * 0.68, 'plain', h * 0.18, '#e4e3de');
};
const stripes = (n) => (g, w, h) => { ground(g, w, h, '#e6e5e4'); (g.fillStyle = '#23243a'); for (let k = 0; k < n; k++) g.fillRect((w * k) / n, 0, w / n / 2, h); };
const drinks = (g, w, h) => { ground(g, w, h, '#1b1416'); const r = dice(77); for (let k = 0; k < 40; k++) (g.fillStyle = ['#8f1a28', '#6d1220', '#a83a40', '#b9aca6'][k % 4]), g.beginPath(), g.arc(w * r(), h * r(), k % 4 === 3 ? 2 : 6, 0, 7), g.fill(); (g.strokeStyle = '#2f3036'), (g.lineWidth = 7), g.strokeRect(0, 0, w, h); };
const wares = (g, w, h) => { ground(g, w, h, '#1b1c1f'); const r = dice(31); for (let y = 0; y < 8; y++) for (let x = w * 0.04; x < w * 0.94; ) { const a = 7 + 15 * r(), b = h * (0.05 + 0.04 * r()); (g.fillStyle = ['#8f3f36', '#a8944a', '#48708a', '#b5b0a4', '#4e7350', '#7d5a6c', '#3a3a3e'][Math.floor(r() * 7)]), g.fillRect(x, h * (0.18 + 0.105 * y) - b, a, b), (x += a + 3); } (g.fillStyle = '#8d9094'), g.fillRect(0, 0, w, 5), g.fillRect(w * 0.48, 0, 6, h), (g.fillStyle = '#26272a'), g.fillRect(w * 0.51, h * 0.06, w * 0.2, h * 0.94); };
const sky = (g, w, h) => { const f = g.createLinearGradient(0, 0, w * 0.4, h); f.addColorStop(0, '#6f8ba8'), f.addColorStop(1, '#33465c'), (g.fillStyle = f), g.fillRect(0, 0, w, h); (g.fillStyle = '#c4c6c6'); for (const x of [0, 0.333, 0.666, 0.985]) g.fillRect(w * x, 0, 4, h); g.fillRect(0, h * 0.7, w, 4); };
const bar = (g, w, h) => { ground(g, w, h, '#1c1613'); const r = dice(5); (g.fillStyle = '#8a5a2c'), g.fillRect(0, h * 0.2, w, h * 0.05), g.fillRect(0, h * 0.42, w, h * 0.04); for (let k = 0; k < 44; k++) (g.fillStyle = ['#d8a552', '#b5452f', '#e7ddc8', '#56704b'][k % 4]), g.fillRect(w * r(), h * (k % 2 ? 0.09 : 0.31), 7, h * 0.11); (g.fillStyle = '#d9b06a'), g.fillRect(0, h * 0.56, w, h * 0.05); (g.fillStyle = '#6d4428'), g.fillRect(0, h * 0.61, w, h * 0.39); };
const up1 = (f, a, b) => [f, a, b, 5.5, 8, 0.06, 'sky'];
const corner = {
  name: 'kypselis-meletiou kiosk', at: AT, seed: 26498, levels: 6, gf: 5.2, fh: 3.02, back: 1, first: 2, sun: true, paint: WHITE, slab: [0.3, WHITE], flats: { rail: 'wall', iron: 0xe6e5e0, cloth: false },
  ring: [[-21.6, -9.8, 1], [-17.2, -9.2, 2], [-17, -10.3, 1], [-14.5, -9.9, 2], [-14.1, -11.5, 1], [-7.2, -10.8, 1], [-5.9, -8.1, 1], [-6.4, -4, 1], [-9.4, 0, 1], [-7.3, 1.6, 1], [-12.4, 8.4, 2], [-14.1, 7.4, 1], [-14.6, 8.6, 1], [-20.4, 5.4, 2], [-19.1, 3.2, 2], [-18.4, -1.4, 2], [-22.5, -1.7, 0]],
  frames: { O: { wall: 0 }, o1: { wall: 1 }, G: { wall: 2 }, g1: { wall: 3 }, M: { wall: 4 }, N: { wall: 5 }, C: { wall: 6 }, K: { wall: 7 }, J: { wall: 8 }, L: { wall: 9 }, P: { wall: 11 }, Q: { wall: 12 } },
  storeys: { 0: [[4.44, 'blind', { tint: BRICK }]], 1: [[1.12, 'blind', { tint: BRICK }]], 2: [[2.53, 'blind', { tint: BRICK }]], 3: [[1.65, 'blind', { tint: BRICK }]], 4: [[6.94, 'flats']], 5: [[3, 'blind']], 6: [[4.13, 'flats']], 7: [[5, 'flats']], 8: [[2.64, 'blind']], 9: [[8.5, 'flats']] },
  plain: [...['O', 'o1', 'G', 'g1'].map((f) => [f, 0, null, -0.8, 5.2, 0, BRICK]), ...['M', 'N', 'C', 'K', 'J', 'L', 'P', 'Q'].map((f) => [f, 0, null, -0.8, 5.2, 0, GREY])],
  panes: [['G', 1.5, 2.3, 6, 7, 0.04, BIG, OFFICE], ['G', 1.5, 2.3, 9, 10, 0.04, BIG, OFFICE], ['C', 0.7, 1.9, 0.5, 2.6, 0.05, BIG, MARKET], ['C', 2.3, 3.5, 0.5, 2.6, 0.05, BIG, MARKET], ['L', 0.8, 4, 0.2, 3.4, 0.05, BIG, OFFICE, 2], ['L', 4.6, 7.8, 0.2, 3.4, 0.05, BIG, MARKET, 2]],
  boxes: [
    ['K', -0.3, 4.45, 4.2, 4.95, 0, 2.7, 0x8f9093], ['K', -0.3, 0.2, -0.8, 4.2, 2.15, 2.65, 0x828386], ['K', 3.85, 4.4, -0.8, 4.2, 2.1, 2.65, 0x828386],
    ['C', 0, 0.35, -0.8, 5.2, 0, 0.15, 0x67686c], ['C', 3.78, 4.12, -0.8, 5.2, 0, 0.15, 0x67686c], ['M', 1.25, 1.6, -0.8, 5.2, 0, 0.14, 0x67686c], ['M', 6.6, 6.94, -0.8, 5.2, 0, 0.14, 0x67686c],
    ['M', 1.7, 6.5, 1, 1.1, 0.02, 0.5, 0xc79c5c], ...[2.4, 3.5, 4.6, 5.7].flatMap((u) => [['M', u, u + 0.34, 0.68, 0.76, 0.65, 0.99, 0x1f1c1b], ['M', u + 0.12, u + 0.2, 0, 0.68, 0.78, 0.86, 0x1f1c1b]]),
    ...[['N', 3], ['J', 2.64]].flatMap(([f, w]) => [0, 1, 2].map((k) => [f, 0, w, 7.95 + 3.02 * k, 9.15 + 3.02 * k, 0, 0.3, 0xe6e5e0])),
    ['O', 0.05, 4.4, -0.5, 0.35, 0.1, 1.1, 0x8d897f],
  ],
  rails: [['K', -0.25, 4.4, 4.95, 1, 2.6, 'bars', 0xa3a6a8]],
  cloths: [['M', 1.5, 6.7, 3.55, 1.9, 1, 0xe6e5e4]],
  boards: [up1('M', 0.3, 3.4), up1('M', 3.5, 6.6), up1('N', 0.2, 2.8), up1('C', 0.2, 3.9), up1('K', 0.2, 4.8), up1('J', 0.2, 2.4), up1('L', 0.3, 4.2), up1('L', 4.3, 8.2),
    ...[0, 1, 2].flatMap((k) => [['N', 0.3, 2.7, 9.2 + 3.02 * k, 10.9 + 3.02 * k, 0.06, 'sky'], ['J', 0.3, 2.3, 9.2 + 3.02 * k, 10.9 + 3.02 * k, 0.06, 'sky']]),
    ['K', 0.9, 4.1, 2.95, 4.05, 0.08, 'kiosk', 0.6], ['M', 1.8, 6.4, 3.75, 4.95, 0.1, 'kiosk', 0.6], ['K', 0.5, 3, 0, 2.7, 0.06, 'wares', 0.4], ['K', 3.4, 4.7, 0.5, 2.6, 0.06, 'drinks', 0.15], ['N', 0.35, 1.35, 0.4, 2.7, 0.06, 'drinks', 0.2], ['N', 1.65, 2.65, 0.4, 2.7, 0.06, 'drinks', 0.2], ['M', 0.15, 1.15, 0.4, 2.7, 0.06, 'drinks', 0.2],
    ['M', 1.65, 6.55, 0, 2.7, 0.05, 'bar', 0.4], ['M', 1.5, 6.7, 2.6, 3.5, 0, 'stripes', 0, 'cloth'], ['G', 0.15, 1.35, 0, 2.8, 0.05, 'garage'], ['G', 1.6, 2.4, 0, 2.3, 0.05, 'door'], ['G', 1.36, 1.6, 1.5, 1.9, 0.07, 'park']],
  pictures: { sky: [200, 150, sky], kiosk: [420, 144, kiosk], stripes: [520, 90, stripes(20)], wares: [250, 270, wares], drinks: [90, 206, drinks], bar: [440, 243, bar],
    garage: [120, 280, (g, w, h) => { ground(g, w, h, '#3b3b3b'); (g.fillStyle = '#c99a2c'); for (const y of [0.6, 0.78]) for (let k = 0; k < 5; k++) g.fillRect(w * 0.2 * k, h * y, w * 0.12, 7); (g.fillStyle = '#d8d6d0'), g.fillRect(w * 0.3, h * 0.36, w * 0.4, h * 0.07); }], door: [80, 230, (g, w, h) => { ground(g, w, h, '#25302d'), (g.fillStyle = '#4d5c58'), g.fillRect(9, 9, w - 18, h - 18), (g.fillStyle = '#c9ccc8'), g.fillRect(w * 0.76, h * 0.4, 5, h * 0.25); }], park: plate(48, 80, '#e8e6e0', [['NO', 0.5, 'plain', 14, '#b3202a'], ['PARKING', 0.72, 'plain', 11, '#b3202a']]) },
  street: [['orange', 'L', 6.2, 2.2, 1.35], ['orange', 'L', 2.8, 2.2, 1.25], ['thicket', 'O', 2.4, 0.7, 1], ['bush', 'O', 3.8, 0.8, 1.2], ['bush', 'O', 1, 0.7, 0.8], ...[1, 4].map((u) => ['bollard', 'K', u, 3.6]), ...[0.4, 3].map((u) => ['bollard', 'C', u, 2.4]), ...[1, 3.6, 6.2].map((u) => ['bollard', 'M', u, 2.3])],
  glows: [['K', 2, 1.3, 3, 2.6, 2, 1.3], ['M', 4, 1.2, 2.6, 2.6, 1.9, 1.2]],
};

const CEMENT = 0xc2beb4, FRAME = 0x77756f;
const chemist = (g, w, h) => {
  ground(g, w, h, '#50555a'); (g.fillStyle = '#c9dfd6'), g.fillRect(w * 0.03, h * 0.04, w * 0.94, h * 0.92); (g.fillStyle = '#31443f'), g.fillRect(w * 0.03, h * 0.04, w * 0.94, h * 0.26); says(g, 'PHARMACY', w * 0.36, h * 0.17, w * 0.6, 'plain', h * 0.11, '#58d64c');
  const r = dice(3); for (let y = 0; y < 3; y++) for (let k = 0; k < 16; k++) (g.fillStyle = ['#f1f0ea', '#8fb7c9', '#d99a8a', '#7fae7d'][Math.floor(r() * 4)]), g.fillRect(w * (0.06 + 0.055 * k), h * (0.37 + 0.09 * y), w * 0.04, h * 0.065);
  (g.fillStyle = '#e7ebea'), g.fillRect(w * 0.05, h * 0.65, w * 0.26, h * 0.3), (g.fillStyle = '#2f8fc4'), g.fillRect(w * 0.33, h * 0.65, w * 0.36, h * 0.3), (g.fillStyle = '#eef3f4'), g.fillRect(w * 0.37, h * 0.7, w * 0.2, h * 0.04), g.fillRect(w * 0.37, h * 0.77, w * 0.26, h * 0.03);
  (g.fillStyle = '#4cc23f'), g.fillRect(0, h * 0.3, w, h * 0.035), g.fillRect(w * 0.71, h * 0.04, w * 0.03, h * 0.92), g.fillRect(0, h * 0.95, w, h * 0.05);
};
const vacant = (g, w, h) => {
  ground(g, w, h, '#6d6f6c'); (g.fillStyle = '#2b3130'), g.fillRect(w * 0.03, h * 0.04, w * 0.94, h * 0.36); for (const [x, a] of [[0.03, 0.29], [0.34, 0.3], [0.66, 0.31]]) (g.fillStyle = '#a9cbbb'), g.fillRect(w * x, h * 0.42, w * a, h * 0.54);
  (g.strokeStyle = '#d3293a'), (g.lineWidth = 5); for (const [y, n] of [[0.17, 8], [0.29, 6]]) for (let k = 0; k < n; k++) g.beginPath(), g.moveTo(w * (0.34 + 0.055 * k), h * (y + 0.04)), g.lineTo(w * (0.355 + 0.055 * k), h * (y - 0.04)), g.lineTo(w * (0.375 + 0.055 * k), h * (y + 0.04)), g.stroke();
  (g.fillStyle = '#e3dc4a'), g.fillRect(w * 0.55, h * 0.42, w * 0.16, h * 0.08), (g.fillStyle = '#efeee8'), g.fillRect(w * 0.76, h * 0.47, w * 0.14, h * 0.1), (g.fillStyle = '#d0503f'), g.fillRect(w * 0.36, h * 0.52, w * 0.08, h * 0.05);
};
const charisma = (g, w, h) => {
  ground(g, w, h, '#35334a'); (g.fillStyle = '#a9cfe2'), g.beginPath(), g.arc(w * 0.13, h * 0.45, h * 0.24, 0, 7), g.fill(), (g.fillStyle = '#35334a'), g.beginPath(), g.arc(w * 0.16, h * 0.42, h * 0.21, 0, 7), g.fill();
  says(g, 'CHARISMA', w * 0.57, h * 0.47, w * 0.72, 'plain', h * 0.28, '#dfe6ea', 800), says(g, 'HANDMADE JEWELRY', w * 0.57, h * 0.7, w * 0.62, 'plain', h * 0.11, '#c9d3da'); (g.fillStyle = '#8fc3dd'), g.beginPath(); for (let k = 0; k < 10; k++) { const a = (k * Math.PI) / 5 - Math.PI / 2, r = h * (k % 2 ? 0.045 : 0.1); g.lineTo(w * 0.6 + r * Math.cos(a), h * 0.17 + r * Math.sin(a)); } g.fill();
};
const cross = (g, w, h) => { ground(g, w, h, '#1d2420'); (g.fillStyle = '#3fbf5a'), g.fillRect(w * 0.36, h * 0.08, w * 0.28, h * 0.84), g.fillRect(w * 0.08, h * 0.36, w * 0.84, h * 0.28); };
const pharmacy = {
  name: 'kypselis-meletiou pharmacy', at: AT, seed: 28609, levels: 6, gf: 4.6, fh: 3, back: 0, first: 1, sun: true, paint: CEMENT, slab: [0.28, 0xcfccc4], flats: { rail: 'bars', iron: 0x77766f, cloth: 0x4c83ad, stripes: false }, worn: { E: 0.3 },
  ring: [[-25.5, -36.1, 2], [-22.2, -35.5, 2], [-22.4, -54.2, 2], [-14.5, -53.3, 2], [-12, -37.6, 2], [4.6, -35.3, 0], [12.6, -28.7, 1], [4.8, -20, 1], [-27, -24.3, 0]],
  frames: { E: { wall: 6 }, W: { wall: 7 }, sideA: { wall: 6, from: [8.2, 0.1], to: [8.2, 1] }, sideB: { wall: 6, from: [8.14, 1], to: [8.14, 0.1] } },
  storeys: { 6: [[11.68, 'blind', { tint: 0xc9b994 }]], 7: [[0.4, 'blind'], [6.6, 'flats'], [12.9, 'flats'], [19.2, 'flats'], [25.5, 'flats', { rail: 'wall', iron: 0xc9c6bd }], [31.6, 'flats'], [32.09, 'blind']] },
  plain: [['E', 0, null, -0.8, 4.6, 0, FRAME], ['W', 0, null, -0.8, 4.6, 0, 0x8d8a82]],
  panes: [['W', 7.4, 11.9, 0.1, 2.75, 0.05, SHOP, SMALL, 2], ['W', 12.4, 17, 0.1, 2.8, 0.05, BIG, SMALL, 3], ['W', 17.7, 22.5, 0.1, 2.6, 0.05, BIG, OFFICE, 3], ['W', 1.2, 3.1, 0, 2.5, 0.05, DOOR], ['E', 4.7, 7.8, 0.2, 3.2, 0.05, BIG, OFFICE, 2], ['E', 8.9, 11.3, 0.2, 2.8, 0.05, SHOP, SMALL]],
  boxes: [['W', 12.1, 17.3, 2.95, 4, 0, 1.2, 0xdedcd6], ['W', 17.5, 22.7, 2.7, 2.95, 0, 0.9, 0x9d9a93], ['W', 3.4, 6.9, 2.75, 3.1, 0, 0.7, 0x6b4a42], ['E', 0, 0.5, -0.8, 4.6, 0, 0.12, 0xaaa69c], ['E', 4.15, 4.6, -0.8, 4.6, 0, 0.12, 0xaaa69c], ['E', 7.95, 8.6, -0.8, 4.6, 0, 0.3, 0xaaa69c],
    ...[22.75, 27.1, 31.7].map((u) => ['W', u, u + 0.35, -0.8, 4.6, 0, 0.12, 0xaaa69c]), ['W', 23.1, 31.7, 4.15, 4.6, 0, 0.1, 0xb7b4ab]],
  cloths: [['W', 13.2, 19, 10.3, 1.6, 1, 0x4c83ad], ['W', 6.8, 12.6, 10.3, 1.6, 0.8, 0x5a8fb5], ['W', 25.8, 31.4, 7.3, 1.6, 1.4, 0x3f86b8], ['W', 0.8, 6.4, 13.3, 1.6, 0.8, 0x4c83ad], ['E', 8.8, 11.5, 3.7, 1.2, 0.7, 0xa8322f]],
  boards: [['W', 7, 12, 2.85, 4.5, 0.14, 'charisma', 0.25], ['W', 3.5, 6.8, 0, 2.7, 0.06, 'shut'], ['W', 17.6, 22.6, 3, 4.5, 0.06, 'louvre'], ['W', 23.12, 27.08, 0.1, 4.1, 0.06, 'vacant', 0.05], ['W', 27.47, 31.68, 0.1, 4.1, 0.06, 'chemist', 0.5], ['E', 0.55, 4.1, 0.2, 4.1, 0.06, 'chemist', 0.5], ['E', 8, 8.55, 0.2, 2.6, 0.33, 'billsD'], ['sideA', 0, 0.9, 3.3, 4.2, 0, 'cross', 0.8], ['sideB', 0, 0.9, 3.3, 4.2, 0, 'cross', 0.8]],
  pictures: { charisma: [500, 165, charisma], shut: [220, 180, roller('#7d7a74', '#5a5751', 23)], louvre: [220, 66, roller('#a5a29a', '#85827b')], vacant: [380, 384, vacant], chemist: [400, 380, chemist], billsD: [55, 240, bills('#b9b6ae', 61, 6)], cross: [80, 80, cross] },
  street: [...[2, 5, 8, 11].map((u) => ['bollard', 'E', u, 2.5]), ...[23, 26, 29].map((u) => ['bollard', 'W', u, 2.3])],
  glows: [['W', 29.6, 1.2, 3, 2.6, 2.1, 1.1], ['E', 2.3, 1.2, 3, 2.4, 2, 1.1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '19_16': { 11127: long, 11126: theatre, 26498: corner, 28609: pharmacy } };
