// Μελισσού with Κοροίβου in Παγκράτι. Measured on Mapillary 690056562065926, 180868724269393, 574526450769604, 1152919245489156, 729738928455414, 400799451951817 and 1011130926267084 (February 2022), and 384727663203570 (March 2022).
// The photos lie some metres off against the map, so widths are fitted between the ends of the map's walls.
import { DOOR, SHOP, SMALL, WINDOW, ground, plate } from './draw.js';

const AT = [903, 1088];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const scrawl = (g, x, y, w, h, col, seed, n = 9) => {
  const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = Math.max(3, h * 0.11)), (g.lineCap = 'round'), g.beginPath(), g.moveTo(x, y + h * r());
  for (let k = 1; k <= n; k++) g.quadraticCurveTo(x + (w * (k - r())) / n, y + h * (r() * 1.4 - 0.2), x + (w * k) / n, y + h * r());
  g.stroke();
};
const shutter = (col, dark) => (g, w, h) => { ground(g, w, h, '#ddd8cc'); (g.fillStyle = col), g.fillRect(w * 0.07, h * 0.05, w * 0.86, h * 0.88), (g.fillStyle = dark); for (let y = h * 0.08; y < h * 0.92; y += 7) g.fillRect(w * 0.07, y, w * 0.86, 2); };
const name = (text) => plate(110, 70, '#1f4f9e', [['ΟΔΟΣ', 0.27, 'plain', 14, '#e8edf4'], [text, 0.64, 'plain', 21, '#f3f6fa']]);

const lattice = (g, w, h) => {
  ground(g, w, h, '#8f99a6'), (g.strokeStyle = '#22262b'), (g.lineWidth = 4), g.strokeRect(2, 2, w - 4, h - 4), g.beginPath(); const n = Math.max(1, Math.round(w / h));
  for (let k = 0; k < n; k++) { const a = (w * k) / n, b = (w * (k + 1)) / n; g.moveTo(a, 0), g.lineTo(b, h), g.moveTo(b, 0), g.lineTo(a, h), g.moveTo(b, 0), g.lineTo(b, h); }
  g.stroke();
};
/** Glass of the empty shop, smeared white inside up to a man's height. */
const smeared = (sign) => (g, w, h) => {
  ground(g, w, h, '#2b3233'); const r = dice(sign ? 5 : 9); (g.fillStyle = '#4d5856'), g.fillRect(w * 0.1, 0, w * 0.35, h * 0.4);
  if (!sign) { (g.fillStyle = '#6f7a76'), g.fillRect(0, h * 0.36, w, h * 0.64); for (let k = 0; k < 26; k++) (g.fillStyle = k % 2 ? 'rgba(150,162,157,.22)' : 'rgba(95,108,104,.25)'), g.fillRect(w * r() - 20, h * (0.34 + 0.6 * r()), 60, 14); }
  else (g.fillStyle = '#b06a2c'), g.fillRect(w * 0.62, h * 0.56, w * 0.3, h * 0.26), (g.fillStyle = '#f1f1ef'), g.fillRect(w * 0.12, h * 0.42, w * 0.5, h * 0.2), (g.fillStyle = '#c4262e'), g.fillRect(w * 0.12, h * 0.42, w * 0.5, h * 0.07), (g.fillStyle = '#1f4b96'), g.fillRect(w * 0.12, h * 0.555, w * 0.5, h * 0.065), scrawl(g, w * 0.17, h * 0.505, w * 0.4, h * 0.03, '#1f4b96', 3);
  (g.fillStyle = '#17191b'), g.fillRect(0, h * 0.32, w, 6), g.fillRect(w * 0.52, 0, 7, h), g.fillRect(0, 0, 5, h), g.fillRect(w - 5, 0, 5, h);
};
const vacant = (g, w, h) => { ground(g, w, h, '#2c3a37'); (g.fillStyle = '#43524d'), g.fillRect(w * 0.08, h * 0.08, w * 0.5, h * 0.3), (g.fillStyle = '#6d4a30'), g.fillRect(w * 0.3, h * 0.66, w * 0.45, h * 0.24), (g.fillStyle = '#4a3325'), g.fillRect(0, 0, w, 6), g.fillRect(0, 0, 6, h), g.fillRect(w - 6, 0, 6, h), g.fillRect(0, h - 6, w, 6); };
const whiteDoor = (g, w, h) => { ground(g, w, h, '#c9c8c2'); (g.fillStyle = '#a3a39d'); for (let x = 6; x < w; x += 12) g.fillRect(x, 6, 3, h - 6); g.fillRect(w / 2 - 2, 0, 4, h), scrawl(g, w * 0.1, h * 0.3, w * 0.7, h * 0.14, '#8e3a3a', 21); };
const tags = (g, w, h) => { ground(g, w, h, '#d5d3cc'), scrawl(g, w * 0.08, h * 0.12, w * 0.8, h * 0.3, '#25272a', 4), scrawl(g, w * 0.1, h * 0.58, w * 0.7, h * 0.22, '#3c7f7c', 8); };

const WHITE = 0xe3e3df, SOFFIT = 0x93a8bf;
const up = [0, 1, 2].map((k) => 4.2 + 3.1 * k);
const white = {
  name: 'melissou-koroivou white', at: AT, seed: 18498, levels: 5, gf: 4.2, fh: 3.1, back: 1, first: 1, paint: WHITE, slab: [0.24, 0xe6e6e2],
  ring: [[20.3, -14.8, 2], [18.8, -2.3, 1], [4.1, -4.1, 1], [5.7, -16.7, 2]],
  frames: { E: { wall: 0 }, S: { wall: 1 }, W: { wall: 2 }, F: { wall: 1, from: [14.9, 0.1], to: [20.2, 0.1] } },
  storeys: { 0: [[12.55, 'blind']], 1: [[14.77, 'blind']], 2: [[12.66, 'blind']] },
  plain: [['S', 0, null, -0.8, 4.2, 0, 0xd9d6cc], ['W', 0, null, -0.8, 4.2, 0, 0xd5d3cc, 0.3], ['E', 0, null, -0.8, 4.2, 0, 0xd9ccb0]],
  panes: [['W', 6.9, 8.5, 3.05, 3.85, 0.05, SHOP, SMALL], 
    ...up.flatMap((y, k) => [...[[1, 3.6], [4, 6.6], [7.3, 9.9], [10.8, 13.4]].map(([a, b]) => ['S', a, b, y, y + 3.08, 0.04, WINDOW, 0, 1, k + 1]), ...[[5.8, 8.4], [9.5, 12.1]].map(([a, b]) => ['W', a, b, y, y + 3.08, 0.04, WINDOW, 0, 1, k + 1]), ['E', 1.3, 3.9, y, y + 3.08, 0.04, WINDOW, 0, 1, k + 1], ['E', 7.3, 9.9, y, y + 3.08, 0.04, WINDOW, 0, 1, k + 1]])],
  boxes: [
    ...[0, 2.8, 5.65, 8.5, 11.35, 14.3].map((u) => ['S', u, u + 0.45, -0.8, 4.2, 0, 0.3, 0xe2dfd5]), ['W', 12.2, 12.64, -0.8, 4.2, 0, 0.3, 0xe2dfd5], ['W', 9.2, 9.6, -0.8, 4.2, 0, 0.2, 0xe2dfd5],
    ...up.flatMap((y) => [['S', 0, 14.5, y - 0.22, y + 0.02, 0, 1.2, SOFFIT], ['W', 4.9, 13.86, y - 0.22, y + 0.02, 0, 1.2, SOFFIT],
      ['S', -1.2, 14.5, y - 0.26, y + 0.95, 1.2, 1.32, WHITE], ['W', 4.9, 13.98, y - 0.26, y + 0.95, 1.2, 1.32, WHITE], ['S', 14.4, 14.52, y - 0.24, y + 0.94, 0, 1.2, WHITE], ['W', 4.88, 5, y - 0.24, y + 0.94, 0, 1.2, WHITE]]),
  ],
  rails: [['F', 0, 5.3, 0.05, 1.9, 0.1, 'bars', 0x1c2420]],
  boards: [
    ...[0.48, 3.28, 6.13].map((u) => ['S', u, u + 2.3, 0.05, 3.85, 0.06, 'smeared']), ['S', 8.98, 11.3, 0.05, 3.85, 0.06, 'agent'], ['S', 11.83, 14.25, 0.05, 3.85, 0.06, 'smeared'],
    ['W', 9.65, 12.15, 0.05, 3.85, 0.06, 'smeared'], ['E', 0.7, 4, 0.9, 3.7, 0.05, 'vacant'], ['W', 6.8, 8.5, 0, 2.5, 0.06, 'whiteDoor'], ['W', 8.55, 9.17, 1, 2.3, 0.05, 'tags'],
    ...up.flatMap((y) => [...[[0.6, 2.7], [11.8, 13.9]].map(([a, b]) => ['S', a, b, y + 0.08, y + 0.78, 1.35, 'wide']), ...[4.6, 7, 9.3].map((u) => ['S', u, u + 0.65, y + 0.12, y + 0.76, 1.35, 'small']), ...[[5.6, 7.6], [11.2, 13.2]].map(([a, b]) => ['W', a, b, y + 0.08, y + 0.78, 1.35, 'wide']), ['W', 9.1, 9.75, y + 0.12, y + 0.76, 1.35, 'small']]),
  ],
  pictures: { smeared: [230, 380, smeared(false)], agent: [230, 380, smeared(true)], vacant: [300, 255, vacant], whiteDoor: [170, 250, whiteDoor], tags: [70, 140, tags], wide: [180, 60, lattice], small: [64, 64, lattice] },
  street: [['orange', 'W', 3.2, 1.7, 1.2], ['mulberry', 'S', 12.9, 1.9, 0.4]],
};

const vents = (g, w, h) => { ground(g, w, h, '#b5ab9b'); (g.fillStyle = '#cfc6b6'), g.fillRect(6, 6, w - 12, h - 12), (g.fillStyle = '#6d6458'); for (let x = 12; x < w - 14; x += 13) for (const y of [0.14, 0.56]) g.fillRect(x, h * y, 6, h * 0.3); };
const smear = (g, w, h) => { ground(g, w, h, '#bba593'), scrawl(g, 8, h * 0.15, w * 0.45, h * 0.5, '#4f8a96', 12), scrawl(g, w * 0.6, h * 0.35, w * 0.32, h * 0.35, '#a8323a', 30); };
const BROWN = 0xbba593, PALE = 0xd6cdbd, TEAL = 0x2f9a70;
const eastWin = [2.2, 6.2, 9.6, 12.9, 16], southWin = [21.8, 25.4, 30.2, 33.2, 35.9];
const box = (f, u, w) => [[f, u - 0.15, u + w + 0.15, 1.95, 2.2, 0, 0.35, PALE]];
const brown = {
  name: 'melissou-koroivou brown', at: AT, seed: 16633, levels: 4, gf: 5, fh: 3.1, back: 0, first: 1, paint: 0xcbbfac, slab: [0.28, 0xd9d4c8], flats: { rail: 'bars', iron: 0xcfc8ba, cloth: false },
  ring: [[-38.4, -29.9, 2], [-0.9, -24.5, 1], [-3.8, -4.2, 1], [-41.3, -9.5, 0]],
  frames: { E: { wall: 1 }, S: { wall: 2 } },
  storeys: { 1: [[6.9, 'flats'], [13.7, 'flats'], [20.5, 'flats']], 2: [[7.6, 'flats'], [15.2, 'flats'], [22.8, 'flats'], [30.4, 'flats'], [37.87, 'flats']] },
  plain: [['E', 0, 12.2, -0.8, 5, 0, BROWN, 0.25], ['E', 12.2, null, -0.8, 5, 0, 0xc3beb4, 0.2], ['S', 0, null, -0.8, 5, 0, BROWN, 0.25]],
  panes: [['S', 17.6, 20.2, 0, 2.9, 0.06, DOOR]],
  boxes: [['E', -1.2, 20.5, 14.3, 14.56, 0, 1.25, 0xd9d4c8], ['S', 0, 37.85, 14.3, 14.56, 0, 1.24, 0xd9d4c8], ['E', 0, 20.5, -0.8, 1.75, 0, 0.1, 0xbdb3a4], ['E', -0.1, 20.5, 1.75, 1.95, 0, 0.18, PALE], ['S', 0, 17.4, -0.8, 1.75, 0, 0.1, 0xbdb3a4], ['S', 20.4, 37.85, -0.8, 1.75, 0, 0.1, 0xbdb3a4], ['S', 20.4, 38, 1.75, 1.95, 0, 0.18, PALE], ['S', 0, 17.4, 1.75, 1.95, 0, 0.18, PALE], ['E', 12.1, 12.35, 1.95, 5, 0, 0.14, PALE], ...eastWin.flatMap((u) => box('E', u, 1.3)), ...southWin.flatMap((u) => box('S', u, 1.2))],
  rails: [...eastWin.map((u, k) => ['E', u - 0.15, u + 1.45, 2.2, 0.8, 0.33, 'bars', k > 2 ? 0x2c2a28 : 0xd9d3c6]), ...southWin.map((u) => ['S', u - 0.15, u + 1.35, 2.2, 0.8, 0.33, 'bars', 0xcfc9bc])],
  cloths: [['E', 0.4, 9.2, 7.95, 1.7, 1.3, TEAL], ['E', 9.5, 16.2, 7.95, 1.7, 1.3, 0x2a9069], ['E', 13.6, 20.2, 11.05, 1.7, 1, 0x349f76], ['E', 0.4, 8.6, 14.15, 1.7, 1.2, TEAL], ['E', 8.9, 15.8, 14.15, 1.7, 1.2, 0x2a9069], ['E', 16.1, 20.3, 14.15, 1.6, 0.9, TEAL],
    ['S', 30.6, 37.4, 7.95, 1.6, 1.1, 0x8fa39b], ['S', 23, 30, 11.05, 1.6, 0.9, 0x8d9994], ['S', 30.6, 37.4, 14.15, 1.6, 1.1, TEAL], ['S', 5.6, 16.6, 4.9, 1.6, 1.1, 0x8b938f]],
  boards: [...eastWin.map((u) => ['E', u, u + 1.3, 2.2, 4.3, 0.05, 'brownShutter']), ...southWin.map((u) => ['S', u, u + 1.2, 2.2, 4.3, 0.05, 'brownShutter']), ...[1.6, 5, 13.2, 16.6].map((u) => ['E', u, u + 3, 0.35, 1.5, 0.13, 'vents']), ...[21, 25, 29, 33].map((u) => ['S', u, u + 3, 0.35, 1.5, 0.13, 'vents']),
    ['E', 3.7, 5.9, 2.25, 3.05, 0.03, 'smear'], ['E', 0.4, 1.1, 3.5, 3.95, 0.06, 'koroivou'], ['S', 37.25, 37.8, 3.5, 3.85, 0.06, 'melissou']],
  pictures: { brownShutter: [120, 190, shutter('#744538', '#5a3429')], vents: [300, 115, vents], smear: [220, 80, smear], koroivou: name('ΚΟΡΟΙΒΟΥ'), melissou: name('ΜΕΛΙΣΣΟΥ') },
  street: [['orange', 'S', 27.5, 1.7, 1]],
};

/** The marble band over the barred basement, written over many times. */
const band = (g, w, h) => { ground(g, w, h, '#cfcac0'); const c = ['#24262a', '#7c5a8c', '#b9553c', '#c8a23a', '#2d4a78']; for (let k = 0; k < 9; k++) scrawl(g, w * (0.01 + 0.11 * k), h * 0.2, w * 0.095, h * 0.55, c[(k * 2) % 5], 40 + k, 6); };
const bars = (g, w, h) => { ground(g, w, h, '#23251f'); (g.fillStyle = '#b9b7ad'); for (let x = 3; x < w; x += 15) g.fillRect(x, 0, 5, h); g.fillRect(0, 0, w, 5), g.fillRect(0, h * 0.5, w, 4), g.fillRect(0, h - 5, w, 5); };
const daub = (g, w, h) => { ground(g, w, h, '#a2ab8e'), scrawl(g, w * 0.02, h * 0.2, w * 0.5, h * 0.5, '#b4643c', 61, 12), scrawl(g, w * 0.55, h * 0.25, w * 0.18, h * 0.5, '#2a2c2e', 62), scrawl(g, w * 0.78, h * 0.3, w * 0.2, h * 0.4, '#a8443c', 63); };
const strip = (g, w, h) => { ground(g, w, h, '#26443c'); for (let k = 0; k < 4; k++) scrawl(g, w * (0.04 + 0.25 * k), h * 0.4, w * 0.15, h * 0.22, '#c9d2cc', 70 + k, 12); };
const GREEN = 0xa2ab8e, PEACH = 0xe3c58c, SMOKE = 0x6b6e7b;
const greenEast = [[0.9, 2.2], [4.1, 5.8], [7.7, 9.5], [12.8, 14.8]], greenNorth = [[1.8, 3.4], [4.7, 6.3], [7.6, 9.2], [12, 13.8], [16.4, 18.2], [20.6, 22.4]];
const green = {
  name: 'melissou-koroivou green', at: AT, seed: 5143, levels: 5, gf: 5.2, fh: 3.05, back: 1, first: 1, paint: GREEN, slab: [0.3, 0xe2dfd6], flats: { rail: 'glass', iron: SMOKE, cloth: false },
  ring: [[-26.6, 26.1, 0], [-28.1, 25.5, 2], [-17, 16.6, 2], [-16.1, 13.9, 2], [-24, 13.6, 2], [-24.2, 17.7, 2], [-31.8, 17.3, 0], [-30.4, 1.2, 1], [-5, 5.1, 1], [-7.4, 21.4, 1], [-21.7, 31.7, 0]],
  frames: { N: { wall: 7 }, E: { wall: 8 } },
  storeys: { 7: [[8.5, 'flats'], [17, 'flats'], [25.7, 'flats']], 8: [[6.4, 'flats', { tint: PEACH }], [8.8, 'blind', { tint: PEACH }], [16.48, 'flats']] },
  plain: [['N', 0, null, -0.8, 5.2, 0, GREEN, 0.2], ['E', 0, null, -0.8, 5.2, 0, GREEN, 0.2]],
  panes: [['N', 9.5, 11.3, 0, 2.5, 0.06, DOOR]],
  boxes: [['E', 0, 16.5, 2, 2.6, 0, 0.12, 0xcfcac0], ['E', 0, 16.5, -0.8, 0.5, 0, 0.12, 0xc4bfb4], ...[0, 4, 8, 12, 16.05].map((u) => ['E', u, u + 0.42, 0.5, 2, 0, 0.12, 0xcfcac0]), ['N', 0, 9.3, 2.5, 2.62, 0, 0.14, 0xcfcac0], ['N', 0, 9.3, -0.8, 0.5, 0, 0.12, 0xc4bfb4],
    ...greenEast.map(([a, b]) => ['E', a - 0.1, b + 0.1, 4.75, 5, 0, 0.12, 0x7a4635]), ...greenNorth.map(([a, b]) => ['N', a - 0.1, b + 0.1, 4.75, 5, 0, 0.12, 0x7a4635]), ['E', 10.4, 11.2, 3.6, 4.2, 0, 0.35, 0xdedcd4], ['E', 7.2, 7.9, 8.8, 9.3, 0, 0.35, 0xdedcd4]],
  boards: [['E', 0.05, 16.45, 2.05, 2.55, 0.14, 'band'], ['E', 6.2, 16, 2.7, 3.3, 0.03, 'daub'], ...[0.45, 4.45, 8.45, 12.45].map((u) => ['E', u, u + 3.53, 0.5, 2, 0.06, 'bars']), ...[0.3, 4.8].map((u) => ['N', u, u + 3.53, 0.5, 2, 0.06, 'bars']), ['N', 0.2, 9.2, 2.05, 2.45, 0.1, 'strip'],
    ...greenEast.map(([a, b]) => ['E', a, b, 3.35, 4.75, 0.05, 'redShutter']), ...greenNorth.map(([a, b]) => ['N', a, b, 3.35, 4.75, 0.05, 'redShutter']), ...[5.2, 8.25, 11.3].map((y) => ['E', 7, 8.3, y + 0.75, y + 2.35, 0.05, 'redShutter']),
    ['E', 15.55, 16.25, 3.6, 4.05, 0.06, 'koroivou2'], ['N', 0.3, 1, 3.6, 4.05, 0.06, 'melissou2']],
  pictures: { band: [690, 40, band], daub: [600, 40, daub], bars: [300, 130, bars], strip: [600, 28, strip], redShutter: [150, 130, shutter('#95513c', '#743b2b')], koroivou2: name('ΚΟΡΟΙΒΟΥ'), melissou2: name('ΜΕΛΙΣΣΟΥ') },
  street: [['orange', 'N', 12.4, 1.7, 1], ['orange', 'N', 16.2, 1.7, 1.1]],
};

const hall = (g, w, h) => { ground(g, w, h, '#c9c4b6'); (g.fillStyle = '#1d1e1f'), g.fillRect(w * 0.1, h * 0.05, w * 0.8, h * 0.95), (g.fillStyle = '#56605f'), g.fillRect(w * 0.16, h * 0.09, w * 0.3, h * 0.84), g.fillRect(w * 0.54, h * 0.09, w * 0.3, h * 0.84), (g.fillStyle = '#b39a55'), g.fillRect(w * 0.45, h * 0.09, 3, h * 0.84), g.fillRect(w * 0.53, h * 0.09, 3, h * 0.84); };
const CREAM = 0xe6dfc6, TRIM = 0xe9e5d8, IRON = 0x4b4842;
const f3 = [0, 1, 2].map((k) => 5.3 + 3.2 * k);
const northLow = [[1.9, 3.1], [4.1, 5.5], [7, 8.6], [14.1, 15.9]], westLow = [[1.2, 2.4], [3.6, 4.9], [6.2, 7.5], [11, 12.3]];
const northUp = [[0.3, 2.9], [3.1, 5.7], [5.9, 8.4], [8.5, 10.7], [10.9, 13.5], [14.2, 16.8]], westUp = [[0.8, 3.4], [3.5, 6.1], [6.5, 9.1], [10.7, 13.3]];
const cream = {
  name: 'melissou-koroivou cream', at: AT, seed: 14573, levels: 4, gf: 5.3, fh: 3.2, back: 0, first: 1, paint: CREAM, slab: [0.2, TRIM],
  ring: [[8.8, 26, 1], [0.5, 25.1, 1], [2.2, 8.5, 1], [20.3, 10.4, 0], [18.8, 21.9, 2], [9.4, 20.8, 1]],
  frames: { W: { wall: 1 }, N: { wall: 2 } },
  storeys: { 1: [[16.69, 'blind']], 2: [[18.2, 'blind']] },
  plain: [['N', 0, null, -0.8, 5.3, 0, CREAM], ['W', 0, null, -0.8, 5.3, 0, CREAM]],
  panes: f3.flatMap((y, k) => [...northUp.map(([a, b]) => ['N', a, b, y, y + 3.18, 0.05, WINDOW, 0, 1, k + 1]), ...westUp.map(([a, b]) => ['W', a, b, y, y + 3.18, 0.05, WINDOW, 0, 1, k + 1])]),
  boxes: [
    ['N', 0, 10.2, -0.8, 1.3, 0, 0.05, 0xa7a8a8], ['N', 12, 18.2, -0.8, 1.3, 0, 0.05, 0xa7a8a8], ['W', 0, 16.68, -0.8, 1.2, 0, 0.05, 0xb5b3aa],
    ['N', 10.2, 10.45, -0.8, 3.75, 0, 0.18, 0xcbc6b8], ['N', 11.75, 12, -0.8, 3.75, 0, 0.18, 0xcbc6b8], ['N', 9.95, 12.25, 3.75, 4, 0, 0.45, 0xaaa79c], ['N', 10.2, 12, -0.8, 0.3, 0, 0.6, 0xbab6aa], ['N', 10.45, 11.75, 0.3, 0.6, 0, 0.3, 0xbab6aa],
    ...f3.flatMap((y, k) => [['N', k === 2 ? 6 : 0.1, 17, y - 0.42, y + 0.04, 0, 1, CREAM], ['W', 0.8, 9.4, y - 0.42, y + 0.04, 0, 1, CREAM]]),
    ...northLow.map(([a, b]) => ['N', a - 0.12, b + 0.12, 2.75, 2.9, 0, 0.14, TRIM]), ...westLow.map(([a, b]) => ['W', a - 0.12, b + 0.12, 2.75, 2.9, 0, 0.14, TRIM]),
    ['N', 0, 18.2, 14.75, 15, 0, 0.3, TRIM], ['W', 0, 16.68, 14.76, 14.99, 0, 0.3, TRIM], ['N', 13.2, 14, 7.5, 8.05, 0, 0.35, 0xdedcd4],
  ],
  rails: f3.flatMap((y, k) => [['N', k === 2 ? 6 : 0.1, 17, y + 0.04, 0.9, 0.96, 'bars', IRON], ['W', 0.8, 9.4, y + 0.04, 0.9, 0.96, 'bars', IRON]]),
  boards: [...northLow.map(([a, b], k) => ['N', a, b, 2.9, 4.6, 0.05, k === 3 ? 'greyShutter' : 'rustShutter']), ...westLow.map(([a, b]) => ['W', a, b, 2.9, 4.6, 0.05, 'greyShutter']), ['N', 10.45, 11.75, 0.6, 3.75, 0.05, 'hall', 0.1], ['N', 17.1, 17.8, 3.6, 4.05, 0.06, 'melissou3'], ['W', 0.2, 0.9, 3.6, 4.05, 0.06, 'koroivou3']],
  pictures: { rustShutter: [150, 170, shutter('#85473d', '#69362e')], greyShutter: [150, 170, shutter('#6d675f', '#4e4a44')], hall: [140, 320, hall], koroivou3: name('ΚΟΡΟΙΒΟΥ'), melissou3: name('ΜΕΛΙΣΣΟΥ') },
  street: [['mulberry', 'N', 4.4, 1.9, 0.5], ['mulberry', 'N', 9.3, 1.9, 0.5], ['cabinet', 'W', 0.7, 0.5]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '21_31': { 16633: brown, 18498: white, 5143: green, 14573: cream } };
