// Σπύρου Μερκούρη with Βρυάξιδος and Ευτυχίδου. Measured on Mapillary 1158148118365798, 148423631157264, 185164013901695, 348259650810807, 1097471527524457, 439049421593232, 585420926454430, 2881499875485205 (May 2022) and 1131296027661218 (November 2021).
// The photos stand about a quarter further from the south fronts than their positions say: widths there are taken from the map, heights scaled to match.
import { BAKERY, BIG, CAFE, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [1073, 855];
const PEACH = 0xf0d2b8, PALE = 0xe3dfd8, CEMENT = 0xd9d5cc;

const blinds = (n, extra) => (g, w, h) => {
  ground(g, w, h, '#8fa59d');
  const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, 'rgba(40,60,58,.45)'), f.addColorStop(0.6, 'rgba(190,210,200,.15)'), f.addColorStop(1, 'rgba(30,45,45,.4)'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  if (extra) extra(g, w, h);
  (g.fillStyle = '#c9cbc6'); for (let k = 0; k <= n; k++) g.fillRect((w * k) / n - 3, 0, 6, h); g.fillRect(0, 0, w, 5), g.fillRect(0, h - 6, w, 6);
};
const disc = (g, x, y, r, col) => ((g.fillStyle = col), g.beginPath(), g.arc(x, y, r, 0, 7), g.fill());
const red = (g, w, h) => { const x = w * 0.72, y = h * 0.3; disc(g, x, y, h * 0.07, '#c8202a'); (g.strokeStyle = '#c8202a'), (g.lineWidth = h * 0.06), g.beginPath(), g.moveTo(x, y), g.lineTo(x - h * 0.03, h * 0.58), g.lineTo(x - h * 0.14, h * 0.86), g.moveTo(x - h * 0.03, h * 0.58), g.lineTo(x + h * 0.12, h * 0.84), g.moveTo(x - h * 0.16, h * 0.34), g.lineTo(x, h * 0.42), g.lineTo(x + h * 0.15, h * 0.3), g.stroke(); };
const mice = (g, w, h) => {
  for (const [x, body, k] of [[0.2, '#c8202a', 1], [0.8, '#2f8fc4', -1]]) {
    const X = w * x, r = h * 0.1; disc(g, X - r, h * 0.24, r * 0.7, '#151515'), disc(g, X + r, h * 0.24, r * 0.7, '#151515'), disc(g, X, h * 0.36, r, '#151515'), disc(g, X + 4 * k, h * 0.39, r * 0.62, '#ecd2b8');
    (g.fillStyle = body), g.fillRect(X - r * 0.8, h * 0.47, r * 1.6, h * 0.17), (g.fillStyle = '#151515'), g.fillRect(X - r * 0.5, h * 0.64, 6, h * 0.17), g.fillRect(X + r * 0.3, h * 0.64, 6, h * 0.17);
    disc(g, X - r * 0.5, h * 0.83, r * 0.45, '#e3b52e'), disc(g, X + r * 0.6, h * 0.83, r * 0.45, '#e3b52e');
  }
};
const cat = (g, w, h) => { const x = w * 0.72; disc(g, x, h * 0.3, h * 0.09, '#b5643c'), (g.fillStyle = '#ece9e2'), g.fillRect(x - h * 0.07, h * 0.4, h * 0.14, h * 0.3), disc(g, x, h * 0.55, h * 0.1, '#ece9e2'); };
const entry = (g, w, h) => { ground(g, w, h, '#23282a'); (g.fillStyle = '#e9ead9'); for (let k = 0; k < 5; k++) g.fillRect(w * 0.08, h * (0.1 + 0.05 * k), w * 0.84, 3); (g.fillStyle = '#7b6a5f'); for (let k = 0; k < 12; k++) g.fillRect(w * (0.06 + 0.075 * k), h * (0.5 + 0.07 * (k % 3)), w * 0.05, h * 0.2); (g.fillStyle = '#b9bdba'); for (const x of [0, 0.32, 0.64, 0.975]) g.fillRect(w * x, 0, 7, h); g.fillRect(0, h * 0.2, w, 5); };

const PURPLE = '#4a2350';
const square = (g, x, y, a, words, col = '#c4172c') => { (g.fillStyle = col), g.fillRect(x, y, a, a); words.forEach((t, k) => says(g, t, x + a / 2, y + a * (0.3 + 0.38 * k), a * 0.84, 'plain', a * 0.36, '#ffffff', 800)); };
// the letters of the game have no Japanese: the four signs of the shop's name are drawn
const kana = (g, x, y, a, col = '#c4172c') => {
  (g.fillStyle = col), g.fillRect(x, y, a, a), (g.strokeStyle = '#ffffff'), (g.lineWidth = a * 0.07), g.beginPath();
  for (const l of [[0.42, 0.1, 0.12, 0.44], [0.15, 0.2, 0.42, 0.4], [0.86, 0.1, 0.56, 0.3], [0.72, 0.22, 0.72, 0.46], [0.14, 0.58, 0.2, 0.68], [0.42, 0.56, 0.18, 0.9], [0.72, 0.52, 0.72, 0.61], [0.56, 0.72, 0.56, 0.61, 0.88, 0.61, 0.84, 0.76, 0.66, 0.92]])
    for (let k = 0; k < l.length; k += 2) g[k ? 'lineTo' : 'moveTo'](x + a * l[k], y + a * l[k + 1]);
  g.stroke();
};
const life = (g, w, h) => {
  ground(g, w, h, '#6d4a86'); const f = g.createLinearGradient(0, 0, w, 0); f.addColorStop(0, '#8b7f9f'), f.addColorStop(1, '#5a2f6c'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  says(g, 'MINI', w * 0.74, h * 0.2, w * 0.4, 'plain', h * 0.15, '#efe8f2'), says(g, 'SO Life', w * 0.74, h * 0.36, w * 0.42, 'plain', h * 0.13, '#efe8f2'), square(g, w * 0.7, h * 0.56, h * 0.36, ['MINI', 'SO'], '#d62a78');
  (g.fillStyle = '#c9c6cc'), g.fillRect(w * 0.49, 0, 5, h), g.fillRect(0, 0, w, 5), g.fillRect(0, h - 5, w, 5);
};
const pandas = (g, w, h) => {
  ground(g, w, h, '#b9bccb'), says(g, 'WE BARE', w * 0.2, h * 0.12, w * 0.32, 'plain', h * 0.1, PURPLE, 800);
  const bear = (x, col, ear) => { disc(g, x - h * 0.1, h * 0.34, h * 0.05, ear), disc(g, x + h * 0.1, h * 0.34, h * 0.05, ear), disc(g, x, h * 0.42, h * 0.14, col), (g.fillStyle = col), g.beginPath(), g.ellipse(x, h * 0.72, h * 0.17, h * 0.23, 0, 0, 7), g.fill(); };
  bear(w * 0.3, '#f1f1f3', PURPLE), (g.fillStyle = PURPLE), g.fillRect(w * 0.2, h * 0.58, w * 0.2, h * 0.11), disc(g, w * 0.26, h * 0.42, h * 0.04, PURPLE), disc(g, w * 0.34, h * 0.42, h * 0.04, PURPLE);
  bear(w * 0.54, '#6b3a78', '#6b3a78'), bear(w * 0.78, '#f1f1f3', '#f1f1f3'); square(g, w * 0.72, h * 0.04, h * 0.14, ['MINI', 'SO']);
  (g.fillStyle = '#8d8f94'), g.fillRect(w * 0.49, 0, 4, h);
};
const love = (g, w, h) => {
  ground(g, w, h, '#33203f'); for (const [t, x, y, s] of [['LOVE', 0.22, 0.2, 0.25], ['Life', 0.17, 0.46, 0.25], ['LOVE', 0.33, 0.7, 0.15], ['MINISO', 0.33, 0.85, 0.14]]) says(g, t, w * x, h * y, w * 0.4, 'plain', h * s, '#f3eff5', 800);
  (g.fillStyle = '#542a66'), g.fillRect(w * 0.5, 0, w * 0.5, h), square(g, w * 0.53, h * 0.12, h * 0.38, ['MINI', 'SO'], '#c42c8c'), kana(g, w * 0.79, h * 0.16, h * 0.32, '#c42c8c');
  (g.fillStyle = '#c2b6cf'), g.fillRect(w * 0.55, h * 0.64, w * 0.22, h * 0.2), (g.fillStyle = '#8d8f94'), g.fillRect(w * 0.49, 0, 4, h);
};
const scrawl = (g, x, y, a, col, seed) => { (g.strokeStyle = col), (g.lineWidth = 2), g.beginPath(), g.moveTo(x, y); for (let k = 1; k < 13; k++) g.lineTo(x + (a * k) / 13, y + Math.sin(k * 2.3 + seed) * a * 0.12 + (k % 3) * 3); g.stroke(); };
const blank = (g, w, h) => {
  ground(g, w, h, '#d6d1c8'); const f = g.createLinearGradient(0, h * 0.5, 0, h); f.addColorStop(0, 'rgba(120,110,100,0)'), f.addColorStop(1, 'rgba(110,100,92,.35)'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  scrawl(g, w * 0.3, h * 0.16, w * 0.3, '#8b8b90', 1), scrawl(g, w * 0.28, h * 0.3, w * 0.34, '#5fa3ad', 2), scrawl(g, w * 0.1, h * 0.45, w * 0.36, '#2b2b2e', 3), scrawl(g, w * 0.06, h * 0.6, w * 0.3, '#3a3a40', 5), scrawl(g, w * 0.66, h * 0.52, w * 0.26, '#6b6b70', 7);
  (g.fillStyle = '#23211f'), g.fillRect(w * 0.38, h * 0.62, w * 0.16, h * 0.28), (g.fillStyle = '#7ba06d'), g.fillRect(w * 0.55, h * 0.62, w * 0.12, h * 0.17), (g.fillStyle = '#b8552f'), g.fillRect(w * 0.4, h * 0.66, w * 0.12, h * 0.05);
};
const grille = (g, w, h) => { ground(g, w, h, '#a98769'); (g.fillStyle = '#5d4636'); for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) g.fillRect(w * (0.04 + 0.16 * c), h * (0.06 + 0.24 * r), w * 0.11, h * 0.16); };
const sign = (words) => (g, w, h) => square(g, 0, 0, w, words);

const alfa = (g, w, h) => { ground(g, w, h, '#4c545c'); (g.strokeStyle = '#d6d6d2'), (g.lineWidth = 6), g.strokeRect(0, 0, w, h); (g.fillStyle = '#e9e5da'), g.beginPath(), g.ellipse(w * 0.22, h * 0.5, w * 0.12, h * 0.42, 0, 0, 7), g.fill(); says(g, 'Α', w * 0.22, h * 0.42, w * 0.2, 'slab', h * 0.55, '#b3202c'), says(g, 'ΑΛΦΑ', w * 0.54, h * 0.38, w * 0.26, 'plain', h * 0.3, '#f2f0ea', 800), says(g, 'STRONG', w * 0.54, h * 0.65, w * 0.26, 'plain', h * 0.22, '#f2f0ea', 800), says(g, '7ΑΡΑ', w * 0.83, h * 0.5, w * 0.28, 'plain', h * 0.42, '#d8434a', 800); };
const fringe = (g, w, h) => { ground(g, w, h, '#36507f'); for (const x of [0.22, 0.56, 0.9]) disc(g, w * x, h * 0.5, h * 0.42, '#e9e5da'), says(g, 'Α', w * x, h * 0.5, h, 'slab', h * 0.6, '#b3202c'), says(g, 'ΑΛΦΑ STRONG', w * (x - 0.13), h * 0.5, w * 0.17, 'plain', h * 0.42, '#eceae4'); };
const drinks = (g, w, h) => {
  ground(g, w, h, '#241f1d'); (g.fillStyle = '#e39a22'), g.fillRect(0, 0, w * 0.5, h * 0.62), says(g, 'SNACK', w * 0.3, h * 0.2, w * 0.3, 'plain', h * 0.17, '#fff6e2', 800), says(g, '& PLAY', w * 0.33, h * 0.4, w * 0.3, 'plain', h * 0.17, '#fff6e2', 800);
  (g.fillStyle = '#cf2a22'), g.fillRect(w * 0.52, h * 0.02, w * 0.48, h * 0.55), says(g, 'Coca-Cola', w * 0.76, h * 0.28, w * 0.4, 'brush', h * 0.22, '#ffffff');
  for (const x of [0.24, 0.4]) (g.fillStyle = '#e8781c'), g.fillRect(w * x, h * 0.58, w * 0.14, h * 0.42), says(g, 'FANTA', w * (x + 0.07), h * 0.72, w * 0.12, 'plain', h * 0.11, '#ffffff', 800);
  for (let k = 0; k < 14; k++) (g.fillStyle = ['#c9b23a', '#8c3a2c', '#4f7a58', '#c9c3b4'][k % 4]), g.fillRect(w * (0.57 + 0.03 * k), h * (0.64 + 0.12 * (k % 3)), w * 0.024, h * 0.1);
};
const side = (g, w, h) => { ground(g, w, h, '#2a2523'); (g.fillStyle = '#cf2a22'), g.fillRect(0, 0, w * 0.4, h * 0.6), says(g, 'Coca-Cola', w * 0.2, h * 0.3, w * 0.36, 'brush', h * 0.18, '#ffffff'); for (let k = 0; k < 40; k++) (g.fillStyle = ['#c9b23a', '#a5382c', '#4f7a58', '#d9d4c6', '#3f6fa0'][(k * 7) % 5]), g.fillRect(w * (0.44 + 0.055 * (k % 10)), h * (0.1 + 0.21 * Math.floor(k / 10)), w * 0.045, h * 0.15); };

const flat = [0, 1, 2, 3].map((k) => 7.4 + 3.05 * k);
const miniso = {
  name: 'merkouri-vryaxidos miniso', at: AT, seed: 15339, levels: 5, gf: 7.4, fh: 3.05, back: 0, first: 1, sun: true, paint: PEACH, slab: [0.2, 0xcfc4b4],
  ring: [[31.3, -17.6, 0], [29.5, -4.1, 1], [11.7, -6.5, 1], [12.5, -11.9, 2], [9.6, -12.3, 1], [10.6, -20.3, 0]],
  frames: { S: { wall: 1 }, C: { wall: 2 }, K: { wall: 3 }, W: { wall: 4 }, KW: { wall: 4, from: [1.3, 5.9], to: [8.1, 5.9] }, KS: { wall: 4, from: [8.1, 5.9], to: [8.1, 0.4] }, KN: { wall: 4, from: [1.3, 0.4], to: [1.3, 5.9] } },
  flats: { rail: 'bars', iron: 0x5b5149, cloth: 0xb9aa98, stripes: false },
  storeys: { 1: [[8.9, 'blind'], [17.4, 'flats'], [17.96, 'blind']], 2: [[5.46, 'blind']], 3: [[2.93, 'blind']], 4: [[0.3, 'blind'], [7.5, 'flats'], [8.06, 'blind']] },
  plain: [['S', 0, null, -0.8, 7.4, 0, CEMENT, 0.3], ['C', 0, null, -0.8, 7.4, 0, CEMENT], ['K', 0, null, -0.8, 7.4, 0, CEMENT, 0.5], ['W', 0, null, -0.8, 7.4, 0, CEMENT, 0.4]],
  panes: [
    ...flat.flatMap((y, k) => [['K', 0.8, 2.2, y, y + 3.02, 0.04, WINDOW, 0, 1, k + 1]]),
    ['W', 0.6, 2.9, 0, 3.4, 0.05, BIG, SMALL], ['W', 3.6, 6.9, 0.1, 3.4, 0.05, BIG, SMALL],
  ],
  boxes: [
    ['S', 0.3, 4.6, 7.42, 19.55, 0, 0.08, PALE],
    ['S', 0, 17.9, 7.2, 7.42, 0, 0.22, 0xe0dcd3], ['S', 0, 17.9, 3.45, 3.7, 0, 0.14, 0xe0dcd3], ['C', 0, 5.4, 7.2, 7.42, 0, 0.12, 0xe0dcd3], ['W', 0, 8.1, 7.2, 7.42, 0, 0.12, 0xe0dcd3],
    ...[0, 4.05, 8.45, 13.9, 17.35].map((u) => ['S', u, u + 0.45, -0.8, 7.2, 0, 0.12, 0xdedad1]), ...[0, 3.05, 7.15].map((u) => ['W', u, u + 0.4, -0.8, 7.2, 0, 0.1, 0xd2cdc2]),
    ['W', 0.4, 7.15, 3.6, 4.7, 0, 0.06, 0xd2cdc2],
    ['S', 0, 17.96, 19.6, 19.85, 0, 0.7, 0xcdb8a2], ['W', 0, 8, 19.6, 19.85, 0, 0.7, 0xcdb8a2],
    // the kiosk of the game stays whatever is cleared and stands where the real one is: this one is built round it and hides it
    ['W', 2, 7.3, -0.2, 2.1, 1, 5, 0x3a3330], ['W', 1.3, 8.1, 2.1, 2.85, 0.4, 5.9, 0x36507f], ['W', 1.9, 7.1, 2.85, 3.1, 0.9, 5, 0xd6cbb8], ['W', 2.35, 6.65, 3.1, 3.35, 1.3, 4.7, 0xd6cbb8], ['W', 2.8, 6.2, 3.35, 3.65, 1.7, 4.4, 0xd6cbb8], ['W', 3.5, 5.5, 3.65, 4.05, 2.1, 4.1, 0xe6e2d8],
  ],
  boards: [
    ['S', 0.5, 4, 0.5, 3.3, 0.06, 'w1', 0.12], ['S', 4.55, 8.4, 0.5, 3.3, 0.06, 'w2', 0.12], ['S', 8.95, 10.3, 0, 3.3, 0.06, 'entry', 0.3], ['S', 10.5, 13.8, 0, 3.3, 0.06, 'entry', 0.3], ['S', 14.4, 17.3, 0.5, 3.3, 0.06, 'w4', 0.12],
    ['S', 0.5, 4, 4.5, 6.8, 0.06, 'life', 0.1], ['S', 4.55, 8.4, 4.5, 6.8, 0.06, 'up'], ['S', 8.95, 13.8, 4.5, 6.8, 0.06, 'up'], ['S', 14.4, 17.3, 4.5, 6.8, 0.06, 'up'],
    ['S', 9.2, 10, 3.6, 4.4, 0.25, 'kana', 0.7], ['S', 11.5, 12.3, 3.6, 4.4, 0.25, 'latin', 0.7], ['S', 12.4, 13.2, 3.6, 4.4, 0.25, 'kana', 0.7],
    ['W', 0.5, 3, 4.8, 7, 0.06, 'pandas', 0.1], ['W', 3.7, 7, 4.8, 7, 0.06, 'love', 0.1],
    ['C', 0.05, 5.4, 0, 4.4, 0.03, 'blank'], ...flat.flatMap((y) => [['S', 5.6, 7.3, y + 1, y + 2.1, 0.03, 'grille'], ['S', 1.1, 3.5, y + 0.9, y + 2.4, 0.11, 'roller']]),
    ['W', 3.5, 5.5, 2.95, 3.59, 5.04, 'alfa', 0.4], ['KW', 0, 6.8, 2.3, 2.65, 0.03, 'fringe', 0.2], ['KS', 0, 5.5, 2.35, 2.62, 0.03, 'fringe', 0.2], ['KN', 0, 5.5, 2.35, 2.62, 0.03, 'fringe', 0.2], ['W', 2, 7.3, 0, 2.08, 5.04, 'drinks', 0.25], ['KS', 0.95, 4.85, 0, 2.08, -0.76, 'side', 0.3], ['KN', 0.65, 4.55, 0, 2.08, -0.66, 'side', 0.3], ['W', 3.5, 5.5, 3.68, 4.02, 4.14, 'hours', 0.4],
  ],
  pictures: {
    roller: [180, 112, (g, w, h) => { ground(g, w, h, '#4d5b66'), (g.fillStyle = '#c3c5c6'), g.fillRect(0, 0, w, h * 0.45), (g.fillStyle = '#989b9d'); for (let y = 6; y < h * 0.45; y += 7) g.fillRect(0, y, w, 2); (g.fillStyle = '#f0efeb'); for (const x of [0, 0.32, 0.65, 0.97]) g.fillRect(w * x, h * 0.45, 5, h * 0.55); g.fillRect(0, h - 5, w, 5); }],
    w1: [315, 252, blinds(2, red)], w2: [347, 252, blinds(3, mice)], w4: [261, 252, blinds(2, cat)], entry: [297, 297, entry], life: [315, 207, life], up: [260, 138, blinds(3)], kana: [96, 96, (g, w) => kana(g, 0, 0, w)], latin: [96, 96, sign(['MINI', 'SO'])],
    pandas: [250, 220, pandas], love: [330, 220, love], blank: [280, 230, blank], grille: [85, 55, grille], alfa: [242, 77, alfa], fringe: [488, 28, fringe], drinks: [480, 230, drinks], side: [338, 210, side],
    hours: [200, 36, (g, w, h) => { ground(g, w, h, '#e6e2d8'), says(g, '24ωρο', w / 2, h * 0.55, w * 0.8, 'slab', h * 0.85, '#b3202c'); }],
  },
  glows: [['S', 11, 1.3, 3.4, 3.4, 2, 1], ['W', 4.5, 5.9, 2.8, 2.4, 1.9, 1.2]],
  street: [['clear', 'C', 0.4, 5.9, 2, 'tree'], ['clear', 'W', 8.4, 3, 2, 'tree'],
    // the photos show an open crossing: no plane trees at its corners, no cypresses before the offices opposite
    ['clear', 'S', -7.3, 15.2, 2.5, 'tree'], ['clear', 'S', -14.7, 15.1, 2.5, 'tree'], ['clear', 'S', -18.3, 1.3, 3, 'tree'], ['clear', 'S', 2, 16.2, 3.2, 'tree'], ['mulberry', 'S', 2, 16.2, 1],
    ['clear', 'S', 6.4, 11.9, 2, 'tree'], ['mulberry', 'S', 6.4, 12.9, 0.85], ['clear', 'S', 15.9, 11.9, 2, 'tree'], ['mulberry', 'S', 15.9, 12.4, 0.85], ['bush', 'S', -3.1, 19.3, 1.2]],
};

const BROWN = 0x7d675b, shades = [1.35, 4.35, 7.25];
const italia = {
  name: 'merkouri-vryaxidos italia', at: AT, seed: 15345, levels: 6, gf: 4.6, fh: 3, back: 1, first: 1, sun: true, paint: 0xcbc9c2, slab: [0.24, 0xc4c5c1],
  ring: [[29.5, -28.7, 2], [28.1, -18, 0], [10.6, -20.3, 1], [12, -31, 0]],
  frames: { V: { wall: 2 } },
  flats: { rail: 'bars', iron: 0xa9afb1, cloth: 0x2d437c, stripes: false },
  storeys: { 2: [[1.2, 'blind'], [10.79, 'flats']] },
  plain: [['V', 0, null, -0.8, 4.6, 0, 0xc4c0b6, 0.3]],
  panes: [['V', 0.8, 7.6, 0, 2.9, 0.05, SHOP, CAFE, 3], ['V', 8.6, 10.2, 0, 3, 0.05, DOOR]],
  boxes: [
    ['V', 0, 0.6, -0.8, 4.4, 0, 0.06, 0x6d5a68], ['V', 7.75, 8.4, -0.8, 4.4, 0, 0.12, 0xd0ccc2], ['V', 10.3, 10.75, -0.8, 4.4, 0, 0.12, 0xd0ccc2],
    ...shades.flatMap((u) => [['V', u - 1.2, u + 1.2, 2.3, 2.52, 2.6, 4.9, BROWN], ['V', u - 0.8, u + 0.8, 2.52, 2.7, 3, 4.5, BROWN], ['V', u - 0.35, u + 0.35, 2.7, 2.86, 3.4, 4.1, BROWN], ['V', u - 0.04, u + 0.04, -0.2, 2.3, 3.71, 3.79, 0x2e2825]]),
  ],
  cloths: [['V', 0.7, 8.5, 4.3, 2.3, 1.35, 0x8c7265]],
  boards: shades.map((u) => ['V', u - 1.2, u + 1.2, 2.3, 2.52, 4.93, 'ciao']),
  pictures: { ciao: [312, 29, (g, w, h) => { ground(g, w, h, '#74604f'), says(g, 'Ciao', w * 0.6, h * 0.5, w * 0.2, 'brush', h * 0.95, '#c9a565'), says(g, 'ITALIA', w * 0.79, h * 0.55, w * 0.2, 'slab', h * 0.55, '#c9a565'); }] },
  glows: [['V', 4.2, 1.4, 3.4, 3.2, 2, 1]],
  street: [['clear', 'V', 3.4, 4.3, 2, 'tree'], ['mulberry', 'V', 2.8, 3.4, 0.55], ['orange', 'V', 5.85, 3.4, 0.55], ['planter', 'V', 0.2, 3.4], ['planter', 'V', 8.7, 1.4]],
};

const GREY = 0x929eae, WHITE = 0xeeeeeb, BLACK = 0x2b2a2a;
const pikantiko = {
  name: 'merkouri-vryaxidos pikantiko', at: AT, seed: 15338, levels: 2, gf: 4.7, fh: 4.1, back: 0, first: 9, sun: false, paint: WHITE, slab: [0.2, WHITE],
  ring: [[31.6, -20.4, 2], [35.6, -19.9, 2], [35.9, -21.5, 2], [40.8, -20.9, 2], [40.3, -17.2, 2], [43, -16.9, 0], [41.1, -2.6, 1], [29.5, -4.1, 0]],
  frames: { P: { wall: 6 } },
  storeys: { 0: [[4.03, 'blind']], 1: [[1.63, 'blind']], 2: [[4.94, 'blind']], 3: [[3.73, 'blind']], 4: [[2.72, 'blind']], 6: [[11.7, 'blind']] },
  plain: [['P', 0, null, -0.8, 4.7, 0, WHITE]],
  panes: [
    ['P', 1.1, 3, 0, 3, 0.05, SHOP, CAFE], ['P', 4.7, 7, 0, 2.5, 0.05, SHOP, CAFE, 2], ['P', 7.8, 9.1, 0.7, 2.9, 0.05, BIG, CAFE], ['P', 9.7, 10.6, 0, 2.9, 0.05, DOOR],
  ],
  boxes: [
    ...[[0, 1], [3.15, 4.5], [7.15, 7.65], [9.15, 9.6], [10.7, 11.65]].map(([a, z]) => ['P', a, z, -0.8, 0.9, 0, 0.06, 0x54565c]),
    ['P', 2.9, 6.7, 4.7, 10.4, 0, 0.2, GREY], ['P', 3.95, 5.65, 10.4, 10.75, 0, 0.2, GREY], ['P', 4.08, 5.52, 10.75, 11, 0, 0.2, GREY], ['P', 4.35, 5.25, 11, 11.2, 0, 0.2, GREY],
    ['P', 1.8, 2.9, 8.6, 9.5, 0, 0.95, GREY], ['P', 6.7, 8.45, 8.6, 9.5, 0, 0.95, GREY], ['P', 0, 0.85, 8.8, 9.5, 0, 0.15, WHITE], ['P', 9.4, 11.65, 8.8, 9.5, 0, 0.15, WHITE],
    ['P', 1.8, 2.9, 4.72, 4.92, 0, 0.95, WHITE], ['P', 6.7, 8.45, 4.72, 4.92, 0, 0.95, WHITE],
    ['P', 0.3, 11.2, 4.25, 4.55, 0, 1.7, BLACK],
    ...[0.6, 3.8, 7.4, 10.8].flatMap((u) => [['P', u, u + 0.06, 4, 4.25, 0, 1.4, BLACK], ['P', u, u + 0.06, 3.6, 4, 0, 0.5, BLACK]]),
  ],
  rounds: [
    ['P', 8.45, 0, 0.95, 8.6, 9.5, GREY, 0, 90], ['P', 1.8, 0, 0.95, 8.6, 9.5, GREY, -90, 0], ['P', 8.45, 0, 0.95, 4.72, 4.92, WHITE, 0, 90], ['P', 1.8, 0, 0.95, 4.72, 4.92, WHITE, -90, 0],
  ],
  rails: [['P', 0.95, 2.9, 4.92, 0.85, 0.9, 'bars', BLACK], ['P', 6.7, 9.3, 4.92, 0.85, 0.9, 'bars', BLACK]],
  boards: [
    ['P', 4.5, 7.1, 2.65, 3.5, 0.12, 'name', 0.5], ['P', 3.9, 5.7, 5.4, 7.3, 0.23, 'shutter'], ['P', 1.3, 2.4, 4.95, 7.4, 0.04, 'french'], ['P', 7.5, 8.7, 4.95, 7.4, 0.04, 'french'], ['P', 9.7, 10.6, 5.4, 7.3, 0.04, 'french'],
  ],
  pictures: {
    name: [312, 102, (g, w, h) => { ground(g, w, h, '#e4ddd0'), says(g, 'το', w * 0.2, h * 0.2, w * 0.2, 'slab', h * 0.24, '#a3202a'), says(g, 'ΠΙΚΑΝΤΙΚΟ', w * 0.5, h * 0.55, w * 0.92, 'slab', h * 0.42, '#b3202a', 800), (g.fillStyle = '#a3202a'), g.fillRect(w * 0.25, h * 0.84, w * 0.5, 4); }],
    shutter: [150, 158, (g, w, h) => { ground(g, w, h, '#39434d'); (g.fillStyle = '#a4a8ac'), g.fillRect(0, 0, w, h * 0.66), (g.fillStyle = '#7d8287'); for (let y = 6; y < h * 0.66; y += 8) g.fillRect(0, y, w, 2); (g.fillStyle = '#e8e8e6'); for (const x of [0, 0.31, 0.64, 0.96]) g.fillRect(w * x, h * 0.66, 6, h * 0.34); g.fillRect(0, h - 6, w, 6); }],
    french: [100, 200, (g, w, h) => { ground(g, w, h, '#e6e6e3'); (g.fillStyle = '#3d4852'); for (const x of [0.09, 0.55]) g.fillRect(w * x, h * 0.05, w * 0.36, h * 0.42), g.fillRect(w * x, h * 0.51, w * 0.36, h * 0.43); }],
  },
  glows: [['P', 5.8, 1.3, 3.2, 3, 2, 1]],
  street: [['clear', 'P', 7.5, 3.4, 2, 'tree'], ['clear', 'P', 7.4, 12, 2, 'tree'], ['mulberry', 'P', 7.4, 12.2, 0.8], ['orange', 'P', 8, 3.4, 0.95], ['orange', 'P', 12.7, 3.4, 0.8], ['scooter', 'P', 6.6, 3.2], ['scooter', 'P', 9.6, 3.2]],
};

const NAVY = '#262a4c';
const shards = (seed, name) => (g, w, h) => {
  const tones = ['#c7cacd', '#5fb3cd', '#c4317f', '#7f9094', '#c4317f', '#2f3350', '#5fb3cd', '#b4bcc0']; ground(g, w, h, '#b4bcc0');
  const step = w / 26; let n = seed;
  for (let k = -1; k < 27; k++) { n = (n * 16807) % 2147483647; const x = k * step, up = k % 2; (g.fillStyle = tones[n % tones.length]), g.beginPath(), g.moveTo(x, up ? h : 0), g.lineTo(x + step * 2, up ? h : 0), g.lineTo(x + step * (0.6 + (n % 9) / 10), up ? 0 : h), g.fill(); }
  if (name) {
    (g.fillStyle = NAVY), g.fillRect(w * 0.29, 0, w * 0.46, h), says(g, 'PLANET', w * 0.54, h * 0.42, w * 0.26, 'plain', h * 0.52, '#f1f1f4', 800), says(g, 'FITNESS AND MORE', w * 0.54, h * 0.78, w * 0.24, 'plain', h * 0.17, '#e4e4ea');
    disc(g, w * 0.375, h * 0.22, h * 0.08, '#5fb3cd'), (g.strokeStyle = '#f1f1f4'), (g.lineWidth = h * 0.07), g.beginPath(), g.moveTo(w * 0.355, h * 0.3), g.lineTo(w * 0.375, h * 0.45), g.lineTo(w * 0.4, h * 0.3), g.moveTo(w * 0.375, h * 0.42), g.lineTo(w * 0.37, h * 0.85), g.stroke();
  }
  (g.fillStyle = NAVY), g.fillRect(0, 0, w, h * 0.09), g.fillRect(0, h * 0.91, w, h * 0.09);
};
const CONCRETE = 0xb5b3b1, LEAD = 0x34343f;
const rows = [7.2, 10.3, 14, 17.7], office = { A: [[2.1, 4], [5, 6.3], [8.6, 9.9], [10.9, 12.8], [14.7, 17.8]], B: [[0.8, 3.6], [4.8, 6.6], [7.8, 10]], F: [0, 1, 2, 3, 4, 5].map((k) => [1.2 + 4 * k, 3.8 + 4 * k]) };
const long = { A: 18.74, B: 10.99, F: 25.28 };
const planet = {
  name: 'merkouri-vryaxidos planet', at: AT, seed: 13656, levels: 5, gf: 7, fh: 3.56, back: 0, first: 9, sun: false, paint: CONCRETE, slab: [0.2, CONCRETE],
  ring: [[48.6, 17, 0], [47.3, 26.6, 2], [41, 25.4, 2], [38.5, 28.5, 2], [47.3, 39.6, 2], [49.8, 38.1, 2], [52.6, 42.4, 0], [41.5, 50.5, 1], [26.7, 30, 1], [37.8, 14.9, 1]],
  frames: { F: { wall: 7 }, A: { wall: 8 }, B: { wall: 9 } },
  storeys: { 7: [[25.28, 'blind']], 8: [[18.74, 'blind']], 9: [[11, 'blind']] },
  plain: [['A', 0, null, -0.8, 7, 0, 0x55565a], ['B', 0, null, -0.8, 7, 0, LEAD], ['F', 0, null, -0.8, 7, 0, 0x4a4744]],
  panes: [
    ...Object.entries(office).flatMap(([f, us]) => rows.flatMap((y, k) => us.map(([a, z]) => [f, a, z, y, y + (k ? 1.6 : 1.2), 0.05, BIG, OFFICE, 1, k ? k + 1 : 1]))),
    ['A', 0.4, 3.6, 0, 2.9, 0.05, SHOP, BAKERY], ['A', 4.6, 8.8, 0, 3.4, 0.05, SHOP, OFFICE, 2], ['A', 9.4, 13.6, 0.4, 3.6, 0.05, BIG, SMALL, 2], ['B', 0.6, 5, 0, 3, 0.05, SHOP, CAFE, 2], ['B', 5.8, 10.4, 0, 3, 0.05, SHOP, CAFE, 2],
    ...[0, 1, 2, 3, 4].map((k) => ['F', 1 + 4.9 * k, 4.8 + 4.9 * k, 0, 4.2, 0.05, BIG, SMALL]),
  ],
  boxes: [
    ...Object.entries(long).flatMap(([f, l]) => [12.15, 15.8, 19.45].map((y) => [f, 0, l, y, y + 1.85, 0, 0.2, 0x262a4c])),
    ['A', 0, 14.6, 4.7, 6.9, 0, 0.5, LEAD], ['B', 0, 10.99, 4.7, 6.9, 0, 0.5, LEAD], ['A', 14.6, 15.3, -0.8, 7, 0, 0.35, CONCRETE], ['A', 18, 18.74, -0.8, 7, 0, 0.35, CONCRETE], ['A', 14.6, 18.74, 6.5, 7, 0, 0.35, CONCRETE],
    ...[0, 1, 2, 3, 4, 5].map((k) => ['F', 4.9 * k, 4.9 * k + 0.75, -0.8, 7, 0, 0.4, CONCRETE]), ['F', 0, 25.28, 6.3, 7, 0, 0.4, CONCRETE],
    // the top floor stands far back under a roof of bare concrete that comes out again over it
    ['A', 1, 14.5, 21.2, 22.9, -9, -2.2, 0x4b4d57], ['B', 1, 9, 21.2, 22.88, -8, -2.2, 0x4b4d57], ['F', 5, 23, 21.2, 22.86, -8, -2.2, 0x4b4d57],
    ['A', 0.6, 15, 21.32, 22.9, 0, 0.04, 0x4b4d57], ['B', 0.2, 10.4, 21.32, 22.88, 0, 0.04, 0x4b4d57], ['F', 4, 24.2, 21.32, 22.86, 0, 0.04, 0x4b4d57],
    ['A', 0, 15.2, 22.9, 24.7, -9, 0, 0xa6a29c], ['B', 0, 10.6, 22.88, 24.68, -8, 0, 0xa6a29c], ['F', 3.6, 24.6, 22.86, 24.66, -8, -0.3, 0xa6a29c],
  ],
  boards: [
    ...Object.entries(long).flatMap(([f, l]) => [['shards', 12.15], ['planet', 15.8], ['shards', 19.45]].map(([n, y]) => [f, 0, l, y, y + 1.85, 0.23, n, n === 'planet' ? 0.05 : 0])),
    ['A', 0.4, 3.4, 3, 4.65, 0.12, 'beneth', 0.3], ['A', 4.6, 8.8, 3.6, 4.6, 0.12, 'bank', 0.4],
  ],
  pictures: {
    shards: [600, 60, shards(7)], planet: [600, 60, shards(23, true)],
    beneth: [180, 99, (g, w, h) => { ground(g, w, h, '#253a3d'), (g.strokeStyle = '#b8bcae'), (g.lineWidth = 3), g.beginPath(), g.arc(w / 2, h * 0.32, h * 0.24, 0, 7), g.moveTo(w / 2, h * 0.14), g.lineTo(w / 2, h * 0.5), g.stroke(), says(g, 'BENETH', w / 2, h * 0.76, w * 0.7, 'slab', h * 0.27, '#d8dacd'); }],
    bank: [240, 57, (g, w, h) => { ground(g, w, h, '#eaa21c'), says(g, 'ΤΡΑΠΕΖΑ', w / 2, h * 0.54, w * 0.8, 'plain', h * 0.5, '#23345e'); }],
  },
  glows: [['A', 4, 1.6, 3.4, 4, 2, 1], ['B', 5.5, 1.5, 3, 3.6, 2, 1]],
  street: [
    ['clear', 'A', 13.4, 16.7, 3, 'tree'], ['clear', 'A', 13.5, 10.6, 3, 'tree'], ['clear', 'A', 15.3, 7.1, 5.5, 'tree'], ['clear', 'A', 3.9, 4.3, 2.2, 'tree'], ['clear', 'A', 7.1, 5.4, 2.2, 'tree'], ['clear', 'A', 10.6, 5.9, 2.2, 'tree'],
    ['mulberry', 'A', 3.9, 4.3, 0.65], ['mulberry', 'A', 7.1, 5.4, 0.7], ['mulberry', 'A', 10.6, 5.9, 0.9], ['orange', 'A', 15.5, 6.5, 1.1],
    ['bush', 'A', 19.4, 18.6, 1], ['bush', 'A', 22.2, 16.4, 1.1], ['bush', 'A', 14.5, 13, 1], ['mulberry', 'A', 20.6, 21, 0.45],
  ],
};

const SAND = 0xefd0b4, STONES = 0x6d6c70;
const ferries = {
  name: 'merkouri-vryaxidos ferries', at: AT, seed: 13665, levels: 7, gf: 4.4, fh: 3.1, back: 0, first: 1, sun: true, paint: SAND, slab: [0.18, 0xd5cbbd],
  ring: [[3, 40.7, 1], [18.5, 35.9, 1], [25.3, 45.7, 0], [16.7, 50.6, 2], [13.8, 47.2, 2], [12.3, 48.4, 2], [12, 54.2, 0], [1.4, 53.2, 1]],
  frames: { M: { wall: 0 }, E: { wall: 1 }, L: { wall: 7 } },
  flats: { rail: 'bars', iron: 0x4a4541, cloth: 0xd9d0c0, stripes: false },
  storeys: { 0: [[3.6, 'flats'], [6.1, 'blind'], [9.7, 'flats'], [12.4, 'blind'], [15.5, 'flats'], [16.22, 'blind']] },
  plain: [['M', 0, null, -0.8, 4.4, 0, 0xd2ab8d, 0.3], ['E', 0, null, -0.8, 4.4, 0, 0x7a6c60], ['L', 0, null, -0.8, 4.4, 0, 0xd2ab8d, 0.3]],
  panes: [
    ...[0, 1, 2, 3, 4, 5].flatMap((k) => [[4, 5.8], [10.2, 12]].map(([a, z]) => ['M', a, z, 4.4 + 3.1 * k, 7.47 + 3.1 * k, 0.04, WINDOW, 0, 1, k + 1])),
    ['M', 0.6, 2.7, 0, 3.6, 0.05, DOOR], ['M', 3.5, 6.6, 0.4, 2.9, 0.05, BIG, CAFE, 2], ['M', 7.5, 9.7, 0, 3.1, 0.05, DOOR], ['M', 13.7, 15.6, 0.5, 2.9, 0.05, BIG, SMALL],
    ['E', 0.8, 5.4, 0, 3, 0.05, SHOP, CAFE, 2], ['E', 6.4, 11.2, 0, 3, 0.05, SHOP, SMALL, 2], ['L', 1.5, 4.5, 0.3, 2.9, 0.05, BIG, SMALL], ['L', 7, 10.5, 0.3, 2.9, 0.05, BIG, SMALL],
  ],
  boxes: [['M', 7, 7.45, -0.8, 3.6, 0, 0.12, STONES], ['M', 9.75, 10.2, -0.8, 3.6, 0, 0.12, STONES], ['M', 7, 10.2, 3.15, 3.7, 0, 0.13, STONES], ['M', 0, 16.2, 23, 23.2, 0, 0.6, 0xd5cbbd]],
  cloths: [['M', 3.4, 6.7, 3.9, 1, 0.9, 0xdcd3c0], ['E', 0.4, 5.8, 3.9, 2.2, 1.2, 0xb9a48c]],
  boards: [['M', 10.4, 13, 0.1, 3.5, 0.08, 'ferries', 0.3]],
  pictures: { ferries: [160, 209, (g, w, h) => { ground(g, w, h, '#4d78a6'), (g.fillStyle = '#d98a2b'), g.fillRect(0, 0, w, h * 0.09), (g.fillStyle = '#2c4b93'), g.fillRect(0, h * 0.09, w, h * 0.2), says(g, 'Blue Star Ferries', w / 2, h * 0.19, w * 0.9, 'plain', h * 0.1, '#f3f5f8'), (g.fillStyle = '#35566f'), g.fillRect(0, h * 0.42, w, h * 0.16), (g.fillStyle = '#dfe6ea'), g.fillRect(w * 0.08, h * 0.66, w * 0.36, h * 0.24), g.fillRect(w * 0.55, h * 0.66, w * 0.36, h * 0.24); }] },
  rounds: [
    ['M', 7, 16.1, 0.9, -0.3, 1, 0x23272e], ['M', 7, 16.1, 0.98, 4.7, 5.3, 0x3a3d42],
    ...[0, 120, 240].flatMap((a) => [['M', 7, 16.1, 0.76, 1, 4.7, 0xe3dc1f, a, a + 96], ['M', 7, 16.1, 0.8, 1, 4.7, 0x23272e, a + 96, a + 120]]),
  ],
  glows: [['M', 11.7, 1.3, 2.8, 2.4, 1.8, 1]],
  street: [['clear', 'M', 4, 3, 3, 'tree'], ['clear', 'M', 12.5, 3, 3, 'tree'], ['orange', 'M', 5.2, 2, 0.9], ['orange', 'M', 14.4, 2, 1],
    ['clear', 'M', 7.9, 20.1, 6.5, 'tree'], ['bollard', 'M', 8.3, 21], ['bollard', 'M', 8.5, 19.5], ['bollard', 'M', 8.2, 17.8]],
};

// the photo has the column some six metres nearer to the crossing and a longer fence, but nothing may stand more than 20 m from a corner of its house
ferries.rails = [['M', 1.2, 5.6, 0, 0.5, 17.5, 'bars', 0x2d2f2c]];

const CREAM = 0xdccdbf, BRICK = 0x5a4238;
const attika = {
  name: 'merkouri-vryaxidos attika', at: AT, seed: 23730, levels: 7, gf: 6, fh: 3.1, back: 1, first: 1, sun: true, paint: CREAM, slab: [0.22, 0xd9d4cb],
  ring: [[-24.5, 31, 1], [-15.2, 37.3, 1], [-17.8, 57.1, 0], [-35.7, 54.9, 2], [-35.1, 50.7, 2], [-32.4, 51.1, 2], [-31.7, 45, 2], [-35.3, 43.9, 0]],
  frames: { R: { wall: 0 }, T: { wall: 1 } },
  flats: { rail: 'bars', iron: 0x63564f, cloth: 0xe0dacf, stripes: false },
  storeys: { 0: [[1.7, 'blind'], [11.23, 'flats']], 1: [[8.6, 'flats'], [16.8, 'flats'], [19.97, 'blind']] },
  plain: [['R', 0, null, -0.8, 6, 0, BRICK], ['T', 0, null, -0.8, 6, 0, BRICK]],
  panes: [
    ...[0, 1, 2, 3, 4].map((k) => ['T', 17.4, 19.4, 6 + 3.1 * k, 9.07 + 3.1 * k, 0.04, WINDOW, 0, 1, k + 1]),
    ...[0.5, 3.2, 5.9, 8.6].flatMap((u) => [['R', u, u + 2.2, 0, 2.9, 0.05, SHOP, BAKERY], ['R', u, u + 2.2, 3.1, 4.9, 0.05, BIG, BAKERY]]), ...[1, 6, 11, 16].flatMap((u) => [['T', u, u + 3.4, 0, 2.9, 0.05, SHOP, BAKERY], ['T', u, u + 3.4, 3.1, 4.9, 0.05, BIG, BAKERY]]),
  ],
  boxes: [['R', 0, 11.23, 5.5, 5.95, 0, 0.75, 0x2c2726], ['T', 9, 19.97, 5.5, 5.95, 0, 0.75, 0x2c2726], ['R', 0, 11.23, 5.15, 5.5, 0, 0.8, 0xa8232c], ['T', 9, 19.97, 5.15, 5.5, 0, 0.8, 0xa8232c]],
  boards: [['R', 5.3, 7.7, 5.1, 6.2, 0.84, 'attika', 0.5], ['T', 14.8, 17.2, 5.1, 6.2, 0.84, 'attika', 0.5]],
  pictures: { attika: [180, 82, (g, w, h) => { ground(g, w, h, '#3a302e'), (g.fillStyle = '#c9b9ac'), g.fillRect(0, 0, w, h * 0.48), says(g, 'ATTIKA', w / 2, h * 0.26, w * 0.9, 'slab', h * 0.44, '#8c2a2a'), disc(g, w * 0.14, h * 0.75, h * 0.17, '#c23a3a'), says(g, 'ΑΡΤΟΠΟΙΕΙΑ', w * 0.6, h * 0.76, w * 0.68, 'plain', h * 0.24, '#efe6de'); }] },
  glows: [['R', 5.6, 1.5, 3.6, 4.4, 2.2, 1.2], ['T', 14, 1.5, 3.4, 3.4, 2.2, 1.2]],
  street: [['clear', 'R', 14.1, 16.2, 3.5, 'tree'], ['bush', 'R', 14.1, 16.2, 1.3]],
};

const PALEBLUE = 0xb3c6d2, MAUVE = 0x85869a;
const pastry = {
  name: 'merkouri-vryaxidos pastry', at: AT, seed: 23731, levels: 6, gf: 5, fh: 3.1, back: 0, first: 1, sun: true, paint: PALEBLUE, slab: [0.2, 0xdde1e3],
  ring: [[-41.7, 34.8, 1], [-30.2, 26.4, 1], [-24.5, 31, 0], [-35.3, 43.9, 0]],
  frames: { X: { wall: 0 }, Y: { wall: 1 } },
  flats: { rail: 'wall', iron: 0xd8dde0, cloth: 0xe0dcd2, stripes: false },
  storeys: { 0: [[0.5, 'blind'], [7.3, 'flats'], [14.24, 'flats']], 1: [[1.2, 'blind'], [7.32, 'flats']] },
  plain: [['X', 0, null, -0.8, 5, 0, MAUVE], ['Y', 0, null, -0.8, 5, 0, MAUVE]],
  panes: [['Y', 1, 3.8, 0.1, 2.8, 0.05, SHOP, BAKERY], ['Y', 4.3, 7, 0.1, 2.8, 0.05, SHOP, BAKERY], ['X', 0.6, 6, 0.1, 2.8, 0.05, SHOP, BAKERY, 2], ['X', 7.6, 13, 0.1, 2.8, 0.05, BIG, SMALL, 2]],
  boxes: [['Y', 0.9, 3.9, 2.85, 3.02, 0, 0.7, 0x4f7ea6], ['Y', 4.2, 7.1, 2.85, 3.02, 0, 0.7, 0x4f7ea6], ['X', 0.5, 6.1, 2.85, 3.02, 0, 0.7, 0x4f7ea6]],
  boards: [['Y', 1, 3.8, 3.15, 4.8, 0.08, 'menu', 0.3], ['Y', 4.3, 7.1, 3.15, 4.8, 0.08, 'script', 0.3], ['X', 0.6, 3.4, 3.15, 4.8, 0.08, 'script', 0.3]],
  rails: [['Y', 0, 7.3, 20.5, 1, 0, 'bars', 0xe4e8ea], ['X', 0, 14.2, 20.5, 1, 0, 'bars', 0xe4e8ea]],
  pictures: {
    menu: [204, 120, (g, w, h) => { ground(g, w, h, '#d9d7d2'); ['Bakery', 'Pastry', 'Coffee', 'Juices'].forEach((t, k) => says(g, t, w / 2, h * (0.17 + 0.22 * k), w * 0.5, 'brush', h * 0.2, '#3c4160')); }],
    // the name is written by hand and cannot be read for certain
    script: [204, 120, (g, w, h) => { ground(g, w, h, '#d9d7d2'), scrawl(g, w * 0.15, h * 0.52, w * 0.7, '#2b2f4c', 4), scrawl(g, w * 0.16, h * 0.54, w * 0.68, '#2b2f4c', 4), (g.fillStyle = '#7b7fa3'), g.fillRect(w * 0.45, h * 0.1, w * 0.1, h * 0.16), (g.fillStyle = '#8b8d99'), g.fillRect(w * 0.2, h * 0.78, w * 0.6, 3); }],
  },
  glows: [['Y', 4, 1.3, 2.8, 3.4, 2, 1.1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '22_30': { 15339: miniso, 15345: italia, 15338: pikantiko, 13656: planet, 13665: ferries, 23730: attika, 23731: pastry } };
