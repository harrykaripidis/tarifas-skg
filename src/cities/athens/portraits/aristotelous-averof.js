// Αριστοτέλους with Αβέρωφ. From Mapillary 1114554449399642, 697539344621215, 2150841188423272, 652379772506238, 741247476881163, 1362227910907447, 1131920390927593, 373131084728084 (April 2022)
// and 213051684973191, 651884876331203, 809314837513002, 979974113149580, 125239407253350 (June 2023). The planes were bare in April and full in June: they stand here as in June.
// The photos put both sides of Αριστοτέλους about a metre too far east, which is their position and not the houses: the walls are those of the map.
import { BIG, DOOR, MARKET, OFFICE, SHOP, SMALL, WINDOW, film, ground, plate, says } from './draw.js';

const AT = [-599, -1501];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const slats = (g, x, y, w, h, col, dark, step = 7) => { (g.fillStyle = col), g.fillRect(x, y, w, h), (g.fillStyle = dark); for (let k = y + 3; k < y + h; k += step) g.fillRect(x, k, w, 2); };
/** Fat letters that say nothing. */
const scrawl = (g, x, y, w, h, n, fill, line, seed) => {
  const r = dice(seed), b = w / n; (g.lineJoin = 'round');
  for (let k = 0; k < n; k++) {
    g.beginPath(), g.moveTo(x + b * (k + 0.1), y + h * (0.1 + 0.2 * r()));
    g.quadraticCurveTo(x + b * (k + 0.6), y - h * 0.1 * r(), x + b * (k + 1), y + h * 0.25), g.lineTo(x + b * (k + 0.65), y + h * (0.4 + 0.2 * r())), g.lineTo(x + b * (k + 1.05), y + h * 0.9), g.quadraticCurveTo(x + b * (k + 0.4), y + h * 1.1, x + b * k, y + h * (0.7 + 0.2 * r())), g.closePath();
    (g.fillStyle = fill), g.fill(), (g.strokeStyle = line), (g.lineWidth = Math.max(3, h * 0.05)), g.stroke();
    g.beginPath(), g.arc(x + b * (k + 0.5), y + h * 0.5, h * 0.09, 0, 5), g.stroke();
  }
};
const strokes = (g, x, y, w, h, col, seed) => { const r = dice(seed); (g.fillStyle = col); for (let k = x; k < x + w; k += h * 0.95) g.fillRect(k, y, h * 0.16, h), g.fillRect(k, y + (r() > 0.5 ? 0 : h * 0.42), h * 0.62, h * 0.16), r() > 0.4 && g.fillRect(k + h * 0.5, y, h * 0.16, h); };
const mesh = (g, x, y, w, h, col, s = 9) => { g.save(), g.beginPath(), g.rect(x, y, w, h), g.clip(), (g.strokeStyle = col), (g.lineWidth = 1), g.beginPath(); for (let k = x - h; k < x + w; k += s) g.moveTo(k, y), g.lineTo(k + h, y + h), g.moveTo(k + h, y), g.lineTo(k, y + h); g.stroke(), g.restore(); };
const tagged = (col, dark, n, fill, line, seed, top = 0.45) => (g, w, h) => { slats(g, 0, 0, w, h, col, dark), scrawl(g, w * 0.08, h * top, w * 0.84, h * (0.93 - top), n, fill, line, seed); };
const AC = (f, u, y) => [f, u, u + 0.95, y, y + 0.7, 0.05, 0.45, 0xc9c7bf];

function siamo(g, w, h) {
  ground(g, w, h, '#2b2e31'), (g.fillStyle = '#c8281f'); g.beginPath();
  for (const [x, y, a, b] of [[0.5, 0.45, 0.47, 0.24], [0.42, 0.3, 0.28, 0.24], [0.55, 0.7, 0.26, 0.24]]) g.moveTo(w * (x + a), h * y), g.ellipse(w * x, h * y, w * a, h * b, 0, 0, 7);
  g.fill(), says(g, 'SIAMO', w * 0.5, h * 0.46, w * 0.78, 'plain', h * 0.32, '#1f1c1c', 900);
}
function barber(g, w, h) {
  ground(g, w, h, '#17181a'), says(g, 'ΚΟΥΡΕΙΟ', w * 0.38, h * 0.08, w * 0.5, 'plain', h * 0.065, '#e2e2de'), says(g, 'ΚΙΡΜΑΣΑΝ', w * 0.62, h * 0.18, w * 0.5, 'plain', h * 0.065, '#e2e2de');
  (g.fillStyle = '#25282a'), g.fillRect(w * 0.05, h * 0.34, w * 0.9, h * 0.64), mesh(g, w * 0.05, h * 0.34, w * 0.9, h * 0.64, 'rgba(190,190,184,.6)', 10);
}
function red(g, w, h) {
  ground(g, w, h, '#d8d2c6'); const r = dice(8);
  for (let k = 0; k < 26; k++) (g.fillStyle = ['#c9483a', '#4f8f52', '#d9a53a', '#4a6fa8'][k % 4]), g.beginPath(), g.arc(w * (0.12 + 0.76 * r()), h * (0.04 + 0.16 * r()), 3 + 5 * r(), 0, 7), g.fill();
  strokes(g, w * 0.3, h * 0.09, w * 0.42, h * 0.035, '#7d4038', 5);
  (g.fillStyle = '#c4231d'), g.fillRect(0, h * 0.27, w, h * 0.73), (g.fillStyle = '#23262a'), g.fillRect(w * 0.06, h * 0.31, w * 0.88, h * 0.15), g.fillRect(w * 0.06, h * 0.5, w * 0.52, h * 0.36), (g.fillStyle = '#d9d3d2'), g.fillRect(w * 0.66, h * 0.5, w * 0.27, h * 0.45);
  for (let k = 0; k < 9; k++) (g.fillStyle = ['#b9874a', '#7e9a86', '#d8d2c0'][k % 3]), g.fillRect(w * (0.09 + 0.052 * k), h * (0.7 + 0.05 * (k % 2)), w * 0.045, h * 0.1);
}

const CLAY = 0xb9a48f, SLAB = 0xcfc8ba, DARK = 0x2b2e31, SLATE = 0x6d7175;
const doors = {
  name: 'aristotelous-averof siamo', at: AT, seed: 32450, levels: 6, gf: 4.1, fh: 3.05, back: 0, first: 1, paint: CLAY, slab: [0.2, SLAB], worn: 0.35, flats: { rail: 'bars', iron: 0xb9b6ad, cloth: false },
  ring: [[-29.1, -24.4, 2], [-25.3, -23.5, 2], [-25, -24.9, 2], [-18.7, -23.5, 2], [-18.1, -25.2, 0], [-2.5, -22.2, 1], [-5.9, -6.5, 1], [-31.8, -12.4, 0]],
  frames: { E: { wall: 5 }, S: { wall: 6 } },
  storeys: { 5: [[10.6, 'flats'], [13.1, 'blind'], [16.06, 'flats']], 6: [[1.6, 'blind'], [9.6, 'flats'], [12.4, 'blind'], [20.2, 'flats'], [22, 'blind'], [26.54, 'flats']] },
  plain: [['E', 0, 14, -0.8, 4.1, 0, SLATE], ['E', 14, null, -0.8, 4.1, 0, 0x8d857a], ['S', 0, 13, -0.8, 4.1, 0, 0xcbc2b1], ['S', 13, 16.3, -0.8, 4.1, 0, 0xc6b699], ['S', 16.3, null, -0.8, 4.1, 0, SLATE]],
  panes: [
    ['E', 1.05, 4, 0.25, 2.75, 0.05, BIG, SMALL], ['E', 5.2, 6.15, 0, 2.7, 0.05, DOOR], ['E', 6.25, 8.6, 0.25, 2.75, 0.05, BIG, SMALL], ['E', 9.4, 12.8, 0.25, 2.75, 0.05, BIG, SMALL, 2],
    ['S', 13.8, 15.6, 0, 2.9, 0.05, DOOR], ['S', 17.8, 19, 0, 2.6, 0.05, SHOP, SMALL], ['S', 19.9, 22.4, 0.2, 2.75, 0.05, BIG, SMALL, 2], ['S', 23.2, 25.2, 0.25, 2.75, 0.05, BIG, SMALL],
    ...[0, 1, 2, 3, 4].flatMap((k) => [['E', 11.2, 12.5, 5 + 3.05 * k, 6.5 + 3.05 * k, 0.04, WINDOW, 0, 1, k + 1], ['S', 10.3, 11.7, 5 + 3.05 * k, 6.5 + 3.05 * k, 0.04, WINDOW, 0, 1, k + 1]]),
  ],
  boxes: [
    ['E', -0.1, 13.9, 2.8, 4, 0, 0.14, DARK], ['S', 17.4, 26.64, 2.8, 4, 0, 0.14, DARK], ['S', 16.6, 17.5, -0.6, 2.4, 0, 0.06, 0x5b3322],
    ...[[0, 0.95], [4.1, 5.1], [8.65, 9.35], [12.9, 13.9]].map(([a, z]) => ['E', a, z, -0.8, 2.8, 0, 0.1, 0x7d8286]), ...[[19.15, 19.8], [22.5, 23.1], [25.4, 26.54]].map(([a, z]) => ['S', a, z, -0.8, 2.8, 0, 0.1, 0x7d8286]),
    ['S', 13, 13.6, -0.8, 3.7, 0, 0.12, 0xd3c4a6], ['S', 15.75, 16.3, -0.8, 3.7, 0, 0.12, 0xd3c4a6], ['S', 13, 16.3, 3.3, 3.7, 0, 0.16, 0xd3c4a6], ['S', 5.1, 5.65, -0.8, 3.8, 0, 0.08, 0xd9d4c8],
    AC('S', 16.4, 2.7), AC('E', 14.4, 2.5),
    ['E', 0, 16.06, 19.35, 19.6, 0, 0.8, SLAB], ['S', 0, 26.54, 19.35, 19.6, 0, 0.8, SLAB],
  ],
  cloths: [['S', 2, 9.4, 13.1, 1.5, 0.7, 0x1d8a60], ['S', 2, 9.4, 19.2, 1.5, 0.4, 0x2a7f60], ['S', 12.8, 20, 19.2, 1.5, 0.4, 0x3d7d64]],
  boards: [['E', 5.1, 10.9, 3.15, 3.67, 0.17, 'steel', 0.12], ['E', 2, 3.6, 2.85, 3.97, 0.17, 'siamo', 0.25], ['S', 18.1, 23.6, 3.15, 3.65, 0.17, 'steel', 0.12], ['S', 24.4, 26, 2.85, 3.97, 0.17, 'siamo', 0.25],
    ['S', 2.1, 4.95, 0, 2.9, 0.06, 'tag'], ['S', 2.2, 4.8, 3.05, 3.85, 0.06, 'high'], ['S', 5.8, 9.25, 0, 3.9, 0.06, 'barber', 0.1], ['S', 9.4, 12.65, 0, 3.9, 0.06, 'red', 0.1]],
  pictures: { siamo: [160, 112, siamo], steel: plate(600, 54, '#2b2e31', [['ΘΩΡΑΚΙΣΜΕΝΕΣ ΠΟΡΤΕΣ ΑΣΦΑΛΕΙΑΣ', 0.54, 'plain', 37, '#c3c6c8']]), tag: [230, 234, tagged('#bdbab2', '#96938b', 4, '#e6e6e2', '#1c1c1e', 5)], high: [130, 40, film(3, '#4c5557')], barber: [265, 300, barber], red: [250, 300, red] },
  glows: [['E', 2.5, 1.2, 3, 2.4, 1.8, 1.1], ['S', 24, 1.2, 3, 2.4, 1.8, 1.1]],
  street: [...[2, 9, 16, 23].map((u) => ['clear', 'S', u, 2, 4, 'tree']), ...[3.3, 7.2, 9.8, 12.5, 18.3, 22].map((u, k) => ['mulberry', 'S', u, 2.2, 0.72 + 0.05 * (k % 3)]), ['bollard', 'S', 25.2, 2.6], ['bollard', 'S', 23.6, 2.6], ['bollard', 'S', 20.4, 2.6]],
};

const YELLOW = 0xd9c27c, BROWN = 0x4a2a22, sign = (text, size) => (g, w, h) => { ground(g, w, h, '#dcc684'), says(g, text, w / 2, h * 0.5, w * 0.86, 'plain', size, '#b04a48', 800); };
function round(g, w, h) { ground(g, w, h, '#dcc684'), (g.strokeStyle = '#b04a48'), (g.lineWidth = 6), g.beginPath(), g.ellipse(w / 2, h / 2, h * 0.42, h * 0.4, 0, 0, 7), g.stroke(), says(g, 'MA', w / 2, h * 0.52, h * 0.62, 'plain', h * 0.46, '#b04a48'); }
function grille(g, w, h) { ground(g, w, h, '#2a1512'), (g.strokeStyle = '#4a241d'), (g.lineWidth = 4), g.strokeRect(3, 3, w - 6, h - 6), g.strokeRect(w / 2, 3, 1, h - 6), mesh(g, 4, 4, w - 8, h - 8, '#4a241d', 15); }
const market = {
  name: 'aristotelous-averof market', at: AT, seed: 2715, levels: 6, gf: 4.95, fh: 3.15, back: 0, first: 1, paint: 0xb8a18c, slab: [0.24, 0xc4bcae], worn: 0.25, flats: { rail: 'bars', iron: 0xb4b1a8, cloth: false },
  ring: [[29, 0.1, 1], [8.2, -3.9, 1], [12, -23.9, 0], [25, -21.4, 2], [24.1, -17, 2], [32, -15.5, 0]],
  frames: { S: { wall: 0 }, W: { wall: 1 } },
  storeys: { 0: [[5.2, 'blind'], [13, 'flats'], [21.26, 'flats']], 1: [[0.8, 'blind'], [9.8, 'flats'], [20.3, 'flats']] },
  plain: [['S', 0, 9.9, -0.8, 4.95, 0, YELLOW], ['S', 9.9, null, -0.8, 4.95, 0, 0x8f8574, 0.6], ['W', 0, 10.2, -0.8, 4.95, 0, 0x6a6864, 0.4], ['W', 10.2, null, -0.8, 4.95, 0, YELLOW]],
  panes: [
    ['W', 10.4, 13.1, 0.3, 2.95, 0.05, SHOP, MARKET], ['W', 13.5, 16.2, 0, 2.95, 0.05, SHOP, MARKET, 2], ['W', 16.6, 19.4, 0.4, 2.95, 0.05, SHOP, MARKET], ['W', 3.4, 6.2, 0.2, 3, 0.05, BIG, SMALL], ['W', 6.8, 9.6, 0.2, 3, 0.05, BIG, SMALL], ['W', 0.7, 2.6, 0, 2.7, 0.05, DOOR],
    ['S', 0.75, 3.9, 0.7, 2.8, 0.05, SHOP, MARKET], ['S', 10.3, 12.1, 0, 2.9, 0.05, DOOR],
    ...[0, 1, 2, 3, 4].map((k) => ['S', 1.9, 3.2, 5.95 + 3.15 * k, 7.4 + 3.15 * k, 0.04, WINDOW, 0, 1, k + 1]),
  ],
  boxes: [
    ...[10.2, 13.2, 16.3].map((u) => ['W', u, u + 0.22, -0.8, 4.75, 0, 0.12, BROWN]), ['W', 10.2, 20.3, 4.7, 4.93, 0, 0.12, BROWN], ['W', 19.5, 20.35, -0.8, 4.7, 0, 0.16, 0xd8cba4], ['S', -0.05, 0.65, -0.8, 4.7, 0, 0.16, 0xd8cba4], ['S', 0.65, 9.9, 4.7, 4.93, 0, 0.12, BROWN],
    ['W', 2.9, 3.2, -0.8, 4.9, 0, 0.2, 0x7d7a74], ['W', 6.3, 6.7, -0.8, 4.9, 0, 0.2, 0x7d7a74], ['W', 9.8, 10.18, -0.8, 4.9, 0, 0.2, 0x7d7a74], AC('W', 8.4, 3.3),
    ['S', 5.5, 6, -0.8, 4.7, 0, 0.14, 0xd8d2c0], ['S', 9.3, 9.9, -0.8, 4.7, 0, 0.1, BROWN], ['S', 12.4, 12.8, -0.8, 4.9, 0, 0.12, 0xb5ab98], ['S', 16, 16.4, -0.8, 4.9, 0, 0.12, 0xb5ab98], ['S', 19.9, 21.2, -0.8, 4.9, 0, 0.14, 0xc6c0b2],
    ['W', 0, 20.3, 20.7, 20.95, 0, 0.9, 0xc4bcae], ['S', 0, 21.26, 20.7, 20.95, 0, 0.9, 0xc4bcae],
  ],
  cloths: [['W', 13.3, 19.6, 3.35, 1.7, 0.7, 0xc4bcab, 0.1], ['S', 0.7, 5.4, 3.05, 0.5, 0.25, 0xd5d0c4], ['W', 1.2, 9.4, 20.5, 1.6, 0.8, 0xa8654c], ['W', 10.2, 19.8, 14.2, 1.6, 0.5, 0xbd8740], ['W', 1.2, 9.4, 7.95, 1.6, 1.2, 0x8c5646]],
  boards: [['W', 10.5, 13.15, 3.2, 4.65, 0.06, 'ma'], ['W', 13.5, 16.25, 3.2, 4.65, 0.06, 'mini'], ['W', 16.6, 19.45, 3.2, 4.65, 0.06, 'market'], ['S', 4, 5.45, 0, 2.8, 0.06, 'grille'], ['S', 6.1, 9.2, 0, 3.1, 0.06, 'garage'], ['S', 12.95, 15.85, 0, 3, 0.06, 'tags'], ['S', 16.55, 19.75, 0, 3, 0.06, 'tags'],
    ...[0, 1, 2, 3, 4].map((k) => ['S', 4.1, 4.8, 5.9 + 3.15 * k, 7.5 + 3.15 * k, 0.05, 'blocks'])],
  pictures: { ma: [265, 145, round], mini: [275, 145, sign('MINI', 92)], market: [285, 145, sign('MARKET', 84)], grille: [110, 210, grille], garage: [200, 200, (g, w, h) => { ground(g, w, h, '#8a7f66'), (g.fillStyle = '#5f5643'); for (let x = 4; x < w; x += 10) g.fillRect(x, 0, 3, h); g.fillRect(0, h * 0.5, w, 4); }],
    tags: [250, 240, tagged('#77756f', '#56544f', 5, '#a9a59d', '#26262a', 23, 0.4)], blocks: [30, 66, (g, w, h) => { ground(g, w, h, '#d2ccc0'), (g.fillStyle = '#8d877b'); for (let y = 3; y < h; y += 9) for (let x = 3; x < w; x += 9) g.fillRect(x, y, 5, 5); }] },
  glows: [['W', 15, 1.3, 3, 2.8, 2, 1.2], ['S', 2.3, 1.2, 3, 2.4, 1.8, 1]],
  street: [['clear', 'S', 5, 2, 5, 'tree'], ['clear', 'S', 14, 2, 5, 'tree'], ['mulberry', 'S', 14.2, 2.2, 1.25], ...[0.6, 2.2, 3.8].map((u) => ['bollard', 'S', u, 2.6]), ['bollard', 'W', 19.6, 3], ['bollard', 'W', 18, 3]],
};

function food(g, w, h) { ground(g, w, h, '#d9d3c1'); for (let k = 0; k < 4; k++) { const x = w * (0.1 + 0.2 * k), y = h * (0.3 + 0.12 * ((k + 1) % 2)); (g.fillStyle = '#4a2620'), g.fillRect(x, y, w * 0.11, h * 0.34), (g.fillStyle = ['#d9b98a', '#c0392b', '#d8a24a', '#b4462f'][k]), g.beginPath(), g.ellipse(x + w * 0.055, y + h * 0.18, w * 0.036, h * 0.1, 0, 0, 7), g.fill(); } }
function snack(g, w, h) { ground(g, w, h, '#dcd8cb'), says(g, 'ΚΑΦΕ', w * 0.42, h * 0.24, w * 0.34, 'plain', h * 0.3, '#b8433a', 800), says(g, 'SNACK BAR', w * 0.47, h * 0.56, w * 0.62, 'plain', h * 0.3, '#2f7d57', 800), strokes(g, w * 0.5, h * 0.8, w * 0.22, h * 0.09, '#55504a', 3), (g.fillStyle = '#b8433a'), g.fillRect(w * 0.86, h * 0.2, w * 0.08, h * 0.34); }
function peri(g, w, h) { ground(g, w, h, '#e4dcd9'), (g.strokeStyle = '#c03a55'), (g.lineWidth = 4), g.strokeRect(w * 0.05, h * 0.08, w * 0.9, h * 0.42), says(g, 'περίγραμμα', w / 2, h * 0.29, w * 0.8, 'plain', h * 0.28, '#c03a55'), says(g, 'ΦΩΤΟΤΥΠΙΕΣ - ΕΚΤΥΠΩΣΕΙΣ', w / 2, h * 0.65, w * 0.88, 'plain', h * 0.12, '#c03a55'), says(g, 'ΦΩΤΟΓΡΑΦΙΕΣ - ΑΝΑΛΩΣΙΜΑ', w / 2, h * 0.83, w * 0.88, 'plain', h * 0.12, '#c03a55'); }
function framed(g, w, h) { ground(g, w, h, '#43201b'); for (const [x, a] of [[0.05, 0.42], [0.53, 0.42]]) (g.fillStyle = '#2b2a28'), g.fillRect(w * x, h * 0.05, w * a, h * 0.18), g.fillRect(w * x, h * 0.28, w * a, h * 0.66); (g.fillStyle = '#8a6a4a'), g.fillRect(w * 0.55, h * 0.3, w * 0.38, h * 0.3), mesh(g, w * 0.05, h * 0.05, w * 0.9, h * 0.9, 'rgba(170,150,130,.4)', 9); }
const SAND = 0xc6b08e, MAUVE = 0x6f625f, PINE = 0x24453c;
const snackbar = {
  name: 'aristotelous-averof snack', at: AT, seed: 15061, levels: 6, gf: 4.2, fh: 3.05, back: 0, first: 1, paint: SAND, slab: [0.24, 0xc9c1b0], worn: 0.4, flats: { rail: 'bars', iron: 0xa9a69c, cloth: false },
  ring: [[-25.1, 15.9, 2], [-23.6, 8.9, 2], [-28.7, 7.7, 0], [-27.1, -0.2, 1], [-8.8, 4.1, 1], [-12.1, 18.7, 0]],
  frames: { N: { wall: 3 }, E: { wall: 4 } },
  storeys: { 3: [[2, 'blind'], [13.4, 'flats'], [18.76, 'blind']], 4: [[7.4, 'flats'], [14.7, 'flats'], [15.04, 'blind']] },
  plain: [['N', 0, 6.6, -0.8, 4.2, 0, 0x9c978d], ['N', 6.6, null, -0.8, 4.2, 0, 0xb5a588, 0.4], ['E', 0, null, -0.8, 4.2, 0, 0x9a958e, 0.4]],
  panes: [
    ['N', 0.5, 3.2, 0.2, 2.7, 0.05, BIG, SMALL], ['N', 3.5, 6.2, 0.2, 2.7, 0.05, BIG, SMALL], ['N', 7.4, 9.2, 0.1, 3.3, 0.05, DOOR], ['E', 11.3, 14.7, 0.4, 2.7, 0.05, BIG, SMALL, 2],
    ...[0, 1, 2, 3, 4].flatMap((k) => [['N', 0.4, 1.7, 5 + 3.05 * k, 6.6 + 3.05 * k, 0.04, WINDOW, 0, 1, k + 1], ['N', 14, 15.4, 5 + 3.05 * k, 6.6 + 3.05 * k, 0.04, WINDOW, 0, 1, k + 1]]),
  ],
  boxes: [
    ['N', 6.75, 7.3, -0.8, 3.75, 0, 0.14, 0xc9b48e], ['N', 9.3, 9.85, -0.8, 3.75, 0, 0.14, 0xc9b48e], ['N', 6.75, 9.85, 3.4, 3.75, 0, 0.18, 0xc9b48e], ['N', 7, 9.6, -0.4, 0.1, 0, 0.45, 0xbfb6a4],
    ['N', 10, 15.5, 3, 3.6, 0, 0.12, 0xb9aa8c], ['N', 15.6, 16.1, -0.8, 4.15, 0, 0.18, 0xaea48f], ['N', 15.8, 15.93, 0, 19.4, 0.18, 0.3, 0x9a958a], ['N', 18.3, 18.76, -0.8, 4.15, 0, 0.1, 0xaea48f],
    AC('N', 5, 3.2), AC('E', 3.35, 3.1), AC('E', 7.1, 3.1), ...[0, 3.6, 7, 10.85].map((u) => ['E', u, u + 0.24, -0.8, 3, 0, 0.12, 0x837d76]),
    ['N', 0, 18.76, 19.45, 19.7, 0, 0.9, 0xc9c1b0], ['E', 0, 15.04, 19.45, 19.7, 0, 0.9, 0xc9c1b0],
  ],
  cloths: [['N', 0.1, 6.4, 3, 2, 0.55, PINE], ['E', 0.1, 3.5, 2.85, 1.4, 0.75, MAUVE], ['E', 3.8, 6.9, 2.85, 1.4, 0.75, 0x75665f], ['E', 7.2, 10.8, 3.1, 0.7, 0.3, MAUVE], ['E', 11, 15, 3, 1.6, 0.7, PINE], ['E', 0.5, 7.2, 10.2, 1.6, 0.9, 0x5f917b]],
  hedges: [['N', 0.8, 6.3, 2.3, 1.1], ['E', 0.8, 5, 3, 1], ['E', 11.2, 14.4, 3, 1.1]],
  boards: [['E', 0.1, 3.2, 3.4, 4.15, 0.08, 'books', 0.05], ['E', 4.6, 6.7, 3.22, 4.17, 0.1, 'peri', 0.12], ['E', 11, 14.98, 3.1, 4.1, 0.1, 'food', 0.08], ['N', 0.06, 4.2, 3.1, 4.1, 0.1, 'snack', 0.12],
    ['E', 0.3, 3.5, 0, 2.7, 0.06, 'fat'], ['E', 3.9, 6.95, 0, 2.7, 0.06, 'fat'], ['E', 7.3, 10.8, 0, 2.8, 0.06, 'framed'], ['N', 10.1, 12.6, 0, 2.9, 0.06, 'framed'], ['N', 12.9, 15.4, 0, 2.9, 0.06, 'framed'], ['N', 16.25, 18.2, 0, 3, 0.06, 'shut']],
  pictures: { books: plate(370, 90, '#c9c7c0', [['Λογιστικόν', 0.32, 'brush', 46, '#a8322f'], ['ΒΙΒΛΙΟΧΑΡΤΟΠΩΛΕΙΟΝ', 0.74, 'plain', 32, '#3f4249']]), peri: [240, 108, peri], food: [380, 96, food], snack: [400, 97, snack], framed: [220, 240, framed],
    fat: [290, 245, tagged('#6f6966', '#524d4b', 3, '#8b7f7d', '#1d1a1e', 41, 0.3)], shut: [120, 180, (g, w, h) => slats(g, 0, 0, w, h, '#a19c90', '#7d786d')] },
  glows: [['N', 3, 1.2, 3, 2.4, 1.8, 1], ['E', 13, 1.2, 3, 2.4, 1.8, 1]],
  street: [['clear', 'N', 2, 2, 4, 'tree'], ['clear', 'N', 9, 2, 4, 'tree'], ['clear', 'N', 16, 2, 4, 'tree'], ['clear', 'E', 3.7, 3.2, 3, 'tree'], ['clear', 'E', 12, 3.2, 3, 'tree'],
    ['mulberry', 'N', 0.3, 2.3, 0.85], ['mulberry', 'N', 4.5, 2.3, 0.7], ['mulberry', 'N', 13, 2.3, 0.95], ['mulberry', 'E', 0.4, 3.2, 0.75], ['mulberry', 'E', 7.4, 3.2, 0.7], ['mulberry', 'E', 12.4, 3.2, 0.75], ['fan', 'E', 3, 3, 0.18],
    ...[10.4, 11.5, 13.7, 14.8].map((u) => ['planter', 'N', u, 0.7])],
};

const BLUE = 0x1f62ad, FRAME = 0xd6d0ba, GREY = 0x8f8d88, RED = 0x641e1c, CONCRETE = 0x8f8272, RUST = 0xb5642f, F = 3.6, G = 7.2, rows = [0, 1, 2, 3].map((k) => G + F * k);
/** The windows of the blue house come out of the wall in wedges, a row of them on each side. */
const wedges = [...Array(9).keys()].map((k) => ['W', 0, `w${k}`, 2.6 + 3.85 * k]).concat([0, 1, 2].map((k) => ['N', 1, `n${k}`, 12.6 + 3.85 * k]));
const bay = (f, a, z) => [[f, a, a + 0.35, -0.8, 4.6, 0, 0.3, GREY], [f, z - 0.35, z, -0.8, 4.6, 0, 0.3, GREY], [f, a + 0.35, z - 0.35, 3.05, 3.6, 0, 0.22, 0xb9b5ab], [f, a + 0.35, z - 0.35, -0.8, 0.3, 0, 0.22, 0x5d5a56]];
const westBays = [[0.7, 4], [4.3, 7.6], [7.9, 11.2], [11.5, 14.8], [15.1, 18.2], [21.7, 25]], northBays = [[10.7, 14.2], [14.6, 18.1], [18.5, 22]];
function grid(g, w, h) { ground(g, w, h, '#cfc8bb'), (g.fillStyle = '#7e3222'), g.fillRect(0, 0, w, h * 0.13), (g.fillStyle = '#b0652f'), g.fillRect(0, h * 0.36, w, h * 0.05), g.fillRect(0, h * 0.9, w, h * 0.1), (g.fillStyle = 'rgba(60,40,30,.3)'), g.fillRect(0, h * 0.13, w, h * 0.06); for (let k = 0; k < 4; k++) (g.fillStyle = '#c07a35'), g.fillRect(w * (0.045 + 0.2414 * k), h * 0.4, w * 0.18, h * 0.5), (g.fillStyle = '#4d5f80'), g.fillRect(w * (0.058 + 0.2414 * k), h * 0.43, w * 0.154, h * 0.45), (g.fillStyle = '#8298bb'), g.fillRect(w * (0.058 + 0.2414 * k), h * 0.43, w * 0.06, h * 0.45); }
const office = (n, a, b) => (g, w, h) => { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, a), f.addColorStop(1, b), (g.fillStyle = f), g.fillRect(0, 0, w, h), (g.fillStyle = '#c9c8c4'); for (let k = 0; k <= n; k++) g.fillRect((w * k) / n - 3, 0, 6, h); g.fillRect(0, 0, w, 3), g.fillRect(0, h - 4, w, 4); };
function letters(g, w, h) { ground(g, w, h, '#8f8272'), says(g, 'ΟΜΙΛΟΣ ΕΤΑΙΡΕΙΩΝ', w / 2, h * 0.54, w * 0.96, 'plain', h * 0.74, '#3b332c', 800); }
const blue = {
  name: 'aristotelous-averof blue', at: AT, seed: 7580, levels: 5, gf: G, fh: F, back: 0, first: 9, paint: BLUE, slab: [0.2, FRAME],
  ring: [[0.2, 42.8, 1], [7.1, 7.7, 1], [29.4, 12.1, 0], [25.9, 29.5, 2], [14.4, 27.2, 2], [13.7, 30.7, 2], [25.6, 33.1, 2], [22.8, 47.3, 0]],
  frames: { W: { wall: 0 }, N: { wall: 1 }, ...Object.fromEntries(wedges.flatMap(([, wall, n, u]) => [[`${n}a`, { wall, from: [u - 0.95, 0], to: [u, 0.75] }], [`${n}b`, { wall, from: [u, 0.75], to: [u + 0.95, 0] }]])) },
  storeys: { 0: [[35.8, 'blind']], 1: [[10, 'blind', { tint: 0xcfc8bb }], [22.68, 'blind']] },
  plain: [['W', 0, 25.2, -0.8, 5.7, 0, 0x4d2523], ['W', 25.2, null, -0.8, 5.7, 0, RED], ['W', 0, null, 5.7, G, 0, BLUE], ['N', 0, 10, -0.8, 5.7, 0, 0x9a9a98], ['N', 0, 10, 5.7, G, 0, 0xa79f92], ['N', 10, null, -0.8, 5.7, 0, 0x4d2523], ['N', 10, null, 5.7, G, 0, BLUE]],
  panes: [
    ...westBays.slice(0, 5).flatMap(([a, z]) => [['W', a + 0.35, z - 0.35, 0.3, 3.05, 0.05, BIG, OFFICE], ['W', a + 0.35, z - 0.35, 3.6, 4.55, 0.05, BIG, OFFICE]]), ['W', 22.05, 24.65, 3.6, 4.55, 0.05, BIG, OFFICE], ['W', 18.9, 20.9, 0, 2.9, 0.05, DOOR],
    ...northBays.map(([a, z]) => ['N', a + 0.35, z - 0.35, 3.6, 4.55, 0.05, BIG, OFFICE]),
  ],
  boxes: [
    ...westBays.flatMap(([a, z]) => bay('W', a, z)), ...northBays.flatMap(([a, z]) => bay('N', a, z)),
    ['W', 18.25, 18.7, -0.8, 4.6, 0, 0.3, RED], ['W', 21.1, 21.6, -0.8, 4.6, 0, 0.3, RED], ['W', 31, 31.5, -0.8, 4.7, 0, 0.2, 0x6c201d], ['W', 34.6, 35.8, -0.8, 4.7, 0, 0.2, 0x6c201d], ['W', 25.2, 34.6, 3.9, 4.7, 0, 0.15, RED],
    ['W', -0.03, 0.6, -0.8, 4.7, 0, 0.15, RED], ['N', 22.05, 22.7, -0.8, 4.7, 0, 0.15, RED],
    ['W', -2.4, 35.8, 4.75, 5.7, 0, 2.4, CONCRETE], ['N', 10, 22.68, 4.75, 5.7, 0, 2.4, CONCRETE],
    ['N', 0, 9.95, 4.75, 5.3, 0, 1.9, 0xa3a3a0], ['N', 0, 9.95, 5.3, 5.7, 0, 1.95, 0x35568c], ['N', 9.9, 10.25, -0.8, 4.75, 0, 0.35, 0x2f568f], ['N', 8.7, 10, G, 21.6, 0, 0.3, 0xcfcabd],
    ...[0, 2.1, 4.2, 6.3, 8.4].map((u) => ['N', u, u + 0.22, 5.7, 21.6, 0, 0.45, RUST]),
    ...rows.flatMap((y) => [['W', 0, 35.8, y + 0.94, y + 1.1, 0, 0.1, FRAME], ['W', 0, 35.8, y + 3.1, y + 3.26, 0, 0.1, FRAME], ['N', 10, 22.68, y + 0.94, y + 1.1, 0, 0.1, FRAME], ['N', 10, 22.68, y + 3.1, y + 3.26, 0, 0.1, FRAME]]),
    ...wedges.flatMap(([, , n]) => rows.flatMap((y) => ['a', 'b'].flatMap((s) => [[n + s, 0, 1.21, y + 0.93, y + 1.1, -0.05, 0.07, FRAME], [n + s, 0, 1.21, y + 3.1, y + 3.27, -0.05, 0.07, FRAME]]))),
    ['W', -0.9, 35.8, 22, 22.7, -2, 0.9, 0x2a6cae], ['N', 10, 22.68, 22, 22.7, -2, 0.9, 0x2a6cae], ['W', 0, 35.8, 21.6, 22, -0.4, -0.1, 0x3a4450], ['N', 0, 22.6, 21.6, 22, -0.4, -0.1, 0x3a4450],
  ],
  floors: [['W', [[-2.35, 0], [35.8, 0], [35.8, 2.35], [-2.35, 2.35]], 4.73, false, 0x802c21], ['N', [[10.02, 0], [22.68, 0], [22.68, 2.35], [10.02, 2.35]], 4.73, false, 0x802c21],
    ...wedges.flatMap(([f, , , u]) => rows.map((y) => [f, [[u, 0], [u + 0.95, 0], [u, 0.75], [u - 0.95, 0]], y + 0.95, false, 0xb9b39e]))],
  rails: [['W', -2.3, 35.7, 5.7, 0.6, 2.2, 'bars', 0x77746e], ['W', 3, 18.2, -0.1, 0.95, 3.6, 'bars', 0x2b2c2e], ['W', 21.2, 33, -0.1, 0.95, 3.6, 'bars', 0x2b2c2e], ['W', 22.05, 24.65, 0.3, 2.7, 0.2, 'bars', 0x9b9890]],
  boards: [['W', 4.5, 15, 4.85, 5.6, 2.43, 'letters'], ['W', 16, 27, 4.85, 5.6, 2.43, 'more'], ['W', 25.4, 30.9, 0, 3.9, 0.06, 'wide'], ['W', 31.6, 34.5, 0, 3.9, 0.06, 'slim'],
    ...northBays.map(([a, z]) => ['N', a + 0.35, z - 0.35, 0.3, 3.05, 0.06, 'pale', 0.06]), ['N', 0.2, 3.2, 0, 3.4, 0.06, 'roller'], ['N', 3.4, 6.2, 0, 3.4, 0.06, 'roller'], ['N', 6.4, 9, 0, 3.4, 0.06, 'gate'], ['N', 0.3, 6.1, 3.5, 3.85, 0.08, 'okana', 0.05], ...rows.map((y) => ['N', 0, 8.7, y, y + F, 0.03, 'grid']),
    // The office panes of the game show lit rooms by day; from the street this glass is dark and blue.
    ...rows.flatMap((y) => [...[0, 1, 2, 3, 4, 5, 6, 7, 8].map((k) => ['W', 0.65 + 3.85 * k, 4.5 + 3.85 * k, y + 1.1, y + 3.1, 0.04, 'glass', 0.05]), ['W', 35.3, 35.75, y + 1.1, y + 3.1, 0.04, 'dim', 0.05], ...[0, 1, 2].map((k) => ['N', 10.65 + 3.85 * k, 14.5 + 3.85 * k, y + 1.1, y + 3.1, 0.04, 'glass', 0.05])]),
    ...wedges.flatMap(([, , n]) => rows.flatMap((y) => [[`${n}a`, 0, 1.21, y + 1.1, y + 3.1, 0.03, 'dim', 0.05], [`${n}b`, 0, 1.21, y + 1.1, y + 3.1, 0.03, 'lit', 0.05]]))],
  pictures: { letters: [560, 40, letters], more: [560, 40, (g, w, h) => { ground(g, w, h, '#8f8272'), strokes(g, w * 0.03, h * 0.2, w * 0.94, h * 0.66, '#3b332c', 12); }], wide: [385, 273, tagged('#4b2f2e', '#392322', 5, '#8f7f9b', '#d5d0d6', 77, 0.5)], slim: [203, 273, tagged('#5d5250', '#453c3b', 4, '#d9d8d4', '#2a2628', 31, 0.5)],
    pale: [230, 226, film(1, '#a5a86f')], roller: [120, 136, (g, w, h) => slats(g, 0, 0, w, h, '#8f8069', '#6b5f4d', 6)], gate: [130, 170, (g, w, h) => { ground(g, w, h, '#92979c'), (g.strokeStyle = '#c98a1e'), (g.lineWidth = 5); for (const x of [0.02, 0.5]) { g.strokeRect(w * x + 2, 3, w * 0.46, h - 6); for (let k = 1; k < 6; k++) g.strokeRect(w * x + 2, (h * k) / 6, w * 0.46, 0.5); } }],
    okana: plate(640, 38, '#8c8a86', [['ΟΡΓΑΝΙΣΜΟΣ ΚΑΤΑ ΤΩΝ ΝΑΡΚΩΤΙΚΩΝ', 0.54, 'plain', 30, '#d8962a']]), grid: [430, 180, grid], glass: [200, 104, office(4, '#3f4a63', '#262d3f')], dim: [64, 104, office(1, '#39435b', '#232a3a')], lit: [64, 104, office(1, '#8d9ab2', '#5a6780')] },
  cloths: [],
  glows: [['W', 9.5, 1.3, 3, 3, 2, 1.1], ['N', 16.3, 1.3, 3, 3, 2, 1.1]],
  street: [['clear', 'W', 2.4, 3.3, 2.5, 'tree'], ['clear', 'W', 19.4, 3.2, 2.5, 'tree'], ['clear', 'N', 6, 2, 5, 'tree'], ['clear', 'N', 16, 2, 5, 'tree'], ['mulberry', 'W', 5, 3, 0.6], ['mulberry', 'W', 9, 3, 0.55], ['mulberry', 'N', 5, 2.3, 0.7], ['mulberry', 'N', 12.6, 2.3, 0.7]],
};

export const PORTRAITS = { '15_20': { 32450: doors, 2715: market }, '15_21': { 15061: snackbar, 7580: blue } };
