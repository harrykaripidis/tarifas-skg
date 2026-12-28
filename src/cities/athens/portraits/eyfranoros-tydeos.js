// Ευφράνορος with Τυδέως in Παγκράτι. Measured on Mapillary 5331081450332551, 5967985689882822, 366520705661444, 428685995968844, 754971048948132 (July 2022)
// and on 740974990675916, 246070044402966, 348575087376812, 775768860104426, 185780473803430 (February 2022), when the trees were bare.
// The two houses on the north-east side stand about 3 m behind the line of the map, and the play centre 1 m: photos from two places each agree on it.
import { BIG, DOOR, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [965, 1007];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const shade = (g, x, y, w, h, a, b) => { const f = g.createLinearGradient(x, y, x + w * 0.4, y + h); f.addColorStop(0, a), f.addColorStop(1, b), (g.fillStyle = f), g.fillRect(x, y, w, h); };
const lines = (back, col, step, thick, across) => (g, w, h) => { ground(g, w, h, back); (g.fillStyle = col); if (across) for (let y = 2; y < h; y += step) g.fillRect(0, y, w, thick); else for (let x = 2; x < w; x += step) g.fillRect(x, 0, thick, h); };
/** Tags that nobody can read, on a strip of the wall they are sprayed on. */
const scrawl = (back, cols, seed, foot) => (g, w, h) => {
  ground(g, w, h, back); if (foot) (g.fillStyle = foot), g.fillRect(0, h * 0.62, w, h * 0.38);
  const r = dice(seed); g.lineCap = 'round';
  cols.forEach((c, k) => { let x = w * ((k + 0.12) / cols.length); const y = h * (0.25 + 0.3 * r()), a = h * (0.1 + 0.08 * r()); (g.strokeStyle = c), (g.lineWidth = 2 + 2 * r()), g.beginPath(), g.moveTo(x, y); for (let n = 0; n < 9; n++) (x += (w / cols.length) * 0.085), g.lineTo(x, y + (n % 2 ? -a : a) * (0.4 + r())); g.stroke(); });
};

const BLUE = '#2a62a0';
const GAY = ['#e0483c', '#ef8f2c', '#f0cf3a', '#4fae58', '#3f8fd0', '#b35bb0'];
/** A bay of the play centre: glass above, the blue beam, glass below. */
const bay = (kind) => (g, w, h) => {
  ground(g, w, h, '#d8d3c6'); const r = dice(kind === 'name' ? 7 : 23), top = h * 0.36;
  shade(g, 0, 0, w, top, '#59645f', '#2c3634'), shade(g, 0, h * 0.47, w, h * 0.53, '#3b4644', '#171d1f');
  (g.fillStyle = '#4d8a45'); for (let x = 0; x < w; x += 7) g.fillRect(x, top - 8 - 9 * r(), 6, 20);
  for (let k = 0; k < 5; k++) (g.fillStyle = GAY[k]), g.beginPath(), g.arc(w * (0.12 + 0.19 * k), top - 12 - 12 * r(), 7 + 4 * r(), 0, 7), g.fill();
  if (kind !== 'toys') [...'ΠΑΙΔΟΤΟΠΟΣ'].forEach((c, k) => says(g, c, w * (0.09 + 0.091 * k), h * (0.17 + 0.012 * Math.sin(k)), w * 0.1, 'plain', w * 0.115, GAY[k % 6], 800));
  (g.fillStyle = BLUE), g.fillRect(0, top, w, h * 0.1); (g.fillStyle = '#e6e3da'), g.fillRect(0, top + h * 0.1, w, h * 0.012);
  if (kind === 'door') (g.strokeStyle = '#1f3f86'), (g.lineWidth = 14), g.strokeRect(w * 0.17, h * 0.5, w * 0.64, h * 0.52), (g.fillStyle = '#101416'), g.fillRect(w * 0.21, h * 0.52, w * 0.56, h * 0.48);
  (g.fillStyle = '#c9cbc7'), g.fillRect(w * 0.49, 0, 5, top), g.fillRect(w * 0.49, h * 0.47, 5, h * 0.53), g.fillRect(0, 0, w, 4), g.fillRect(0, h - 5, w, 5), g.fillRect(0, 0, 4, h), g.fillRect(w - 4, 0, 4, h);
};
function teal(g, w, h) { ground(g, w, h, '#4fb3bd'); (g.strokeStyle = '#17333a'), (g.lineWidth = 3); for (let k = 0; k < 4; k++) g.beginPath(), g.arc(w * (0.2 + 0.2 * k), h * (0.4 + 0.1 * (k % 2)), w * 0.09, k, k + 4), g.stroke(); (g.strokeStyle = '#eef3f0'), g.beginPath(), g.arc(w * 0.6, h * 0.45, w * 0.13, 0, 7), g.stroke(); }

const WHITE = 0xdedacf, NAVY = 0x2b3144;
const up = (n, gf, fh) => Array.from({ length: n }, (_, k) => gf + fh * k);
const play = {
  name: 'eyfranoros-tydeos play', at: AT, seed: 16067, levels: 5, gf: 5.1, fh: 3.1, back: 0, first: 1, sun: true, paint: WHITE, slab: [0.55, 0xe6e3da],
  flats: { rail: 'wall', iron: NAVY, cloth: false },
  ring: [[-16.7, 16.8, 1], [-3.8, 8.2, 1], [1.98, 17.18, 0], [-11.2, 24.7, 0]],
  frames: { T: { wall: 0 }, E: { wall: 1 } },
  storeys: { 0: [[4, 'flats'], [7.5, 'blind'], [12.9, 'flats'], [15.5, 'blind']], 1: [[0.6, 'blind'], [10.67, 'flats']] },
  plain: [['T', 0, 12.9, -0.8, 5.1, 0, 0xd6d0c1], ['T', 12.9, null, -0.8, 5.1, 0, 0xc4a98a], ['E', 0, null, -0.8, 5.1, 0, 0xd6d0c1]],
  panes: [['T', 7.6, 9.6, 3.3, 4.7, 0.05, BIG, SMALL], ['T', 10.2, 11.9, 3.3, 4.7, 0.05, BIG, SMALL], ['T', 13.4, 15.2, 0.3, 2.8, 0.05, SHOP, SMALL], ...up(4, 5.1, 3.1).map((y, k) => ['T', 5.2, 6.4, y + 0.9, y + 2.6, 0.04, WINDOW, 0, 1, k + 1])],
  boxes: [
    ['E', 0.2, 2.8, 2.75, 5, 0, 0.03, 0x2b2c2b], ...[0.2, 0.68, 1.16, 1.64, 2.12, 2.6].map((u) => ['E', u, u + 0.2, 2.75, 5, 0.03, 0.4, 0xd9d2bf]), ['E', 0.05, 3.05, 2.4, 2.75, 0, 0.42, 0xd9d2bf],
    ['E', 0.2, 2.3, 0, 2.4, 0, 0.04, 0x1c2022], ['E', 0.2, 2.3, 0.75, 0.83, 0.04, 0.08, 0xcfcfc9], ['E', 2.35, 3.05, 0, 2.35, 0, 0.06, 0xd8d3c0],
    ['E', 3.15, 3.75, -0.8, 5.1, 0, 0.28, WHITE], ['E', 6.75, 7.25, -0.8, 5.1, 0, 0.28, WHITE], ['E', 10.1, 10.67, -0.8, 5.1, 0, 0.28, WHITE],
    ['T', 0, 0.35, -0.8, 5.1, 0, 0.12, WHITE], ['T', 3.45, 3.8, -0.8, 5.1, 0, 0.12, WHITE], ['T', 7.1, 7.5, -0.8, 5.1, 0, 0.12, WHITE], ['T', 9.65, 10.15, -0.8, 5.1, 0, 0.12, WHITE], ['T', 12, 12.45, -0.8, 5.1, 0, 0.12, WHITE],
    // the balconies run round the corner in one piece, and the game ends them at each wall
    ...up(4, 5.1, 3.1).flatMap((y) => [['E', 10.67, 11.85, y - 0.54, y - 0.01, 0, 1.18, 0xe6e3da], ['E', 10.67, 11.85, y, y + 0.95, 1.08, 1.16, NAVY], ['T', -1.16, 0, y, y + 0.95, 1.08, 1.15, NAVY]]),
    ['T', 12.6, 12.72, 0, 17.3, 0, 0.14, 0xb9b4a8], ['T', 12.8, 12.92, 0, 17.3, 0, 0.14, 0xb9b4a8], ['E', 4.9, 5.5, 4.95, 5.08, 0.5, 0.8, 0x3b3d3e],
    ['T', 0, 12.9, 17.45, 17.75, 0, 1, 0xe6e3da], ['E', 0, 10.67, 17.46, 17.74, 0, 1, 0xe6e3da],
  ],
  rails: [['E', 0.1, 10.6, 17.75, 0.9, 0.95, 'glass', 0x9fb0bb], ['T', 0.1, 12.8, 17.75, 0.9, 0.95, 'glass', 0x9fb0bb]],
  boards: [['T', 0.37, 3.43, 0.1, 4.95, 0.06, 'name', 0.12], ['T', 3.82, 7.08, 0.1, 4.95, 0.06, 'toys', 0.12], ['E', 3.8, 6.7, 0.1, 4.95, 0.06, 'way', 0.12], ['E', 7.3, 10.05, 0.1, 4.95, 0.06, 'toys', 0.12], ['T', 7.6, 9.6, 0.3, 2.6, 0.06, 'teal'], ['T', 10.2, 11.9, 0.3, 2.6, 0.06, 'teal'], ['T', 0.02, 0.33, 2.75, 3.15, 0.14, 'plateT']],
  pictures: { name: [240, 380, bay('name')], toys: [240, 380, bay('toys')], way: [240, 380, bay('door')], teal: [160, 180, teal], plateT: plate(64, 60, '#24479a', [['ΟΔΟΣ', 0.28, 'plain', 14, '#f2f2ee'], ['ΤΥΔΕΩΣ', 0.68, 'plain', 17, '#f2f2ee']]) },
  street: [['mulberry', 'E', 4.4, 3.4, 0.4], ['mulberry', 'E', 9.7, 3.4, 0.65], ['mulberry', 'T', 5.8, 1.5, 0.5], ['mulberry', 'T', 10.4, 1.5, 0.5], ['bollard', 'E', 10.2, 3.6], ['bollard', 'T', 0.6, 1.9], ['bollard', 'T', 2.2, 1.9], ['bollard', 'T', 3.8, 1.9]],
  glows: [['T', 2, 1.2, 3, 2.6, 2, 0.8]],
};

function carport(g, w, h) {
  ground(g, w, h, '#25272a'), shade(g, w * 0.03, 0, w * 0.94, h, '#4c4b48', '#2d2d2d');
  shade(g, w * 0.13, h * 0.09, w * 0.21, h * 0.75, '#e8cf8c', '#a98e50'), (g.fillStyle = '#f1e2b5'), g.fillRect(w * 0.35, h * 0.06, w * 0.04, h * 0.6);
  (g.fillStyle = '#121315'), g.fillRect(w * 0.57, h * 0.06, w * 0.08, h * 0.7), g.fillRect(w * 0.7, h * 0.06, w * 0.16, h * 0.5);
  (g.fillStyle = '#5b5e60'), g.fillRect(0, h * 0.75, w, h * 0.25), (g.fillStyle = '#73777a'); for (let k = 0; k < 4; k++) g.fillRect(0, h * (0.55 + 0.055 * k), w, 3); for (const x of [0, 0.53, 0.65, 0.985]) g.fillRect(w * x, h * 0.53, 6, h * 0.47);
}
const LIME = 0xe3e0d7;
const tower = {
  name: 'eyfranoros-tydeos tower', at: AT, seed: 16066, levels: 8, gf: 3.4, fh: 3.07, back: 0, first: 1, sun: true, paint: LIME, slab: [0.5, 0xeceae3],
  flats: { rail: 'bars', iron: 0x74797c, cloth: false },
  ring: [[2.46, 16.9, 1], [7.55, 23.8, 0], [-1, 29.9, 2], [-6.7, 22.2, 0]],
  frames: { E: { wall: 0 } },
  storeys: { 0: [[0.3, 'blind'], [4.1, 'flats'], [7.95, 'flats', { rail: 'wall', iron: 0xeceae3, cloth: false }], [8.57, 'blind', { tint: 0x8d8780 }]] },
  plain: [['E', 0, 7.95, -0.8, 3.4, 0, 0xd8d5cb], ['E', 7.95, null, -0.8, 3.4, 0, 0x9d978d]],
  boxes: [['E', 0.05, 0.75, -0.8, 3.3, 0, 0.12, LIME], ['E', 7.45, 7.9, -0.8, 3.3, 0, 0.12, LIME], ['E', 0, 8, 24.95, 25.2, 0, 1.4, 0xeceae3], ['E', -0.1, 8.1, 25.2, 25.4, 0, 1.55, 0x4d4a4b], ['E', 7.95, 8.5, 0, 1.4, 0, 0.4, 0xa9a79f]],
  boards: [['E', 0.78, 7.42, 0, 2.8, 0.06, 'carport', 0.12]],
  pictures: { carport: [520, 219, carport] },
  street: [['clear', 'E', 7.9, 3.4, 2, 'tree'], ['mulberry', 'E', 7.7, 3, 0.65]],
  glows: [['E', 2.2, 1, 2.4, 2, 1.8, 0.7]],
};

const BROWN = 0xb0896c, MARBLE = 0xcfc9bd;
const blinds = (g, w, h) => { lines('#66635e', '#4c4a46', 7, 2, true)(g, w, h); };
const besk = {
  name: 'eyfranoros-tydeos brown', at: AT, seed: 16908, levels: 5, gf: 4.6, fh: 3.2, back: 0, first: 1, sun: true, paint: 0xbb9a7e, slab: [0.24, 0xcdb7a0], worn: 0.3,
  flats: { rail: 'bars', iron: 0xb9c0b8, cloth: 0xc9c2b4 },
  ring: [[-21.6, -14.1, 1], [-10.3, 1.8, 1], [-21, 9.3, 0], [-28.9, -1.9, 2], [-25.3, -4.5, 2], [-28.6, -9.2, 2]],
  frames: { E: { wall: 0 }, T: { wall: 1 } },
  storeys: { 0: [[4.3, 'flats'], [7.8, 'blind'], [17.3, 'flats'], [19.52, 'blind', { tint: 0xdcd3bd }]], 1: [[13.07, 'flats']] },
  plain: [['E', 0, 17.3, -0.8, 4.6, 0, BROWN, 0.35], ['E', 17.3, null, -0.8, 4.6, 0, 0xdcd3bd], ['T', 0, null, -0.8, 4.6, 0, BROWN, 0.35]],
  panes: [...[1.4, 5.5, 11.6, 14.6].map((u) => ['E', u, u + 1.4, 1.95, 4.05, 0.04, WINDOW, 0, 1, 1]), ['E', 17.9, 19.1, 1.9, 4, 0.04, WINDOW, 0, 1, 1], ['T', 1.9, 3.1, 2.25, 3.95, 0.04, WINDOW, 0, 1, 1], ['T', 4.6, 5.4, 2.6, 3.95, 0.04, WINDOW, 0, 1, 1], ['T', 7.2, 8.5, 2.35, 3.95, 0.04, WINDOW, 0, 1, 2], ['T', 9.8, 11.1, 2.35, 3.95, 0.04, WINDOW, 0, 1, 2],
    ...up(4, 4.6, 3.2).map((y, k) => ['E', 5.3, 6.7, y + 0.9, y + 2.6, 0.04, WINDOW, 0, 1, k + 1])],
  boxes: [
    ['E', 0, 8.35, -0.8, 1.7, 0, 0.05, MARBLE], ['E', 10.85, 17.3, -0.8, 1.7, 0, 0.05, MARBLE], ['T', 0.8, 13.07, -0.8, 1, 0, 0.05, 0xc7bfb0], ['T', 0, 0.8, -0.8, 4.6, 0, 0.2, 0xd8d2c6],
    ['T', 5.2, 6.1, 2.85, 3.5, 0.06, 0.4, 0xd9d5ca], ['T', 11.75, 12.45, 3.2, 3.8, 0.06, 0.4, 0xd9d5ca], ['E', 8.35, 8.5, 0, 4.4, 0, 0.12, 0x26221f], ['E', 10.7, 10.85, 0, 4.4, 0, 0.12, 0x26221f], ['E', 8.35, 10.85, 4.25, 4.45, 0, 0.14, 0x26221f],
    ['E', 17.3, 17.42, 0, 17.3, 0, 0.12, 0xc9c0ae], ['T', 0, 13.07, 17.4, 17.6, 0, 1.2, 0xcdb7a0], ['E', 0, 17.3, 17.41, 17.61, 0, 1.2, 0xcdb7a0],
  ],
  rails: [1.4, 5.5, 11.6, 14.6].map((u) => ['E', u - 0.1, u + 1.5, 1.95, 0.85, 0.22, 'bars', 0xa9aba6]),
  cloths: [['E', 8, 17, 14.1, 1.6, 0.7, 0xbdb7aa], ['E', 8, 12, 7.7, 1.8, 1.2, 0xcfc8ba], ['E', 0.2, 4.2, 14.1, 1.5, 0.6, 0x2c8468], ['T', 0.4, 12.6, 17.3, 1.6, 0.7, 0xd9a24a], ['T', 0.4, 6.4, 7.7, 1.5, 0.5, 0xcac3b5]],
  boards: [...[1.4, 5.5, 11.6, 14.6].map((u) => ['E', u, u + 1.4, 0.15, 1.5, 0.07, 'blind']), ...[4.8, 7.2, 9.8].map((u) => ['T', u, u + 1.3, 0.05, 0.85, 0.07, 'blind']), ['E', 8.5, 10.7, 0, 4.25, 0.05, 'hall', 0.06], ['T', 6.7, 12.95, 1, 2.25, 0.06, 'tags'], ['E', 2.95, 5.4, 1.1, 2.2, 0.07, 'tagsE'], ['T', 12.5, 12.98, 3.05, 3.55, 0.06, 'plate']],
  pictures: {
    blind: [120, 90, blinds], tags: [560, 112, scrawl('#7f624e', ['#7d1626', '#3a3634', '#3a3634', '#4aa08e', '#2a2828'], 5, '#8d7a69')], tagsE: [220, 99, scrawl('#957660', ['#3a3436', '#3f8f9a', '#7a3040'], 11)],
    hall: [198, 382, (g, w, h) => { ground(g, w, h, '#1b1a19'), shade(g, 8, h * 0.05, w - 16, h * 0.42, '#55584f', '#24231f'), shade(g, 8, h * 0.52, w - 16, h * 0.44, '#3a3a34', '#15130f'); (g.fillStyle = '#8a5a30'), g.fillRect(0, h * 0.76, w, 8); (g.fillStyle = '#0e0d0c'), g.fillRect(w * 0.32, h * 0.5, 6, h * 0.5), g.fillRect(w * 0.68, h * 0.5, 6, h * 0.5); }],
    plate: plate(68, 71, '#24479a', [['ΟΔΟΣ', 0.18, 'plain', 14, '#f2f2ee'], ['ΤΥΔΕΩΣ', 0.45, 'plain', 17, '#f2f2ee'], ['TYDEOS', 0.76, 'plain', 13, '#f2f2ee']]),
  },
  street: [['mulberry', 'E', 1, 2.6, 0.9], ['mulberry', 'E', 5.8, 2.6, 0.9], ['mulberry', 'E', 12, 2.6, 1], ['mulberry', 'E', 16.6, 2.6, 0.95], ['bollard', 'T', 7.2, 1.7], ['bollard', 'T', 9.8, 1.7], ['bollard', 'T', 12.4, 1.7]],
};

const CREAM = 0xe6d9b8;
const grille = (g, w, h) => { lines('#3c403f', '#a9aca6', 13, 5)(g, w, h); (g.fillStyle = '#a9aca6'); for (const y of [0.02, 0.35, 0.68, 0.95]) g.fillRect(0, h * y, w, 5); };
const cream = {
  name: 'eyfranoros-tydeos cream', at: AT, seed: 24440, levels: 5, gf: 5.3, fh: 3.1, back: 0, first: 1, sun: true, paint: 0xe4dfd2, slab: [0.24, 0xe9e5da],
  flats: { rail: 'bars', iron: 0xc9cac5, cloth: 0xd3cec2 },
  ring: [[28.9, -4.4, 2], [26.3, -2.5, 2], [31.1, 4.1, 0], [22.5, 10.7, 1], [13, -2.3, 1], [24.7, -10.3, 0]],
  frames: { E: { wall: 3 }, T: { wall: 4 } },
  storeys: { 3: [[16.1, 'flats']], 4: [[14.17, 'flats']] },
  plain: [['E', 0, null, -0.8, 5.3, 0, CREAM, 0.15], ['T', 0, null, -0.8, 5.3, 0, CREAM, 0.15]],
  panes: [...[2, 5.4, 12.2].map((u) => ['E', u, u + 1.45, 2.3, 4.3, 0.04, WINDOW, 0, 1, 1]), ...[0.3, 2.6, 5.6, 8.3, 10.8].map((u) => ['T', u, u + 1.4, 3.05, 5, 0.04, WINDOW, 0, 1, 1])],
  boxes: [
    ['T', 1.25, 1.65, -0.8, 2.75, 0, 0.12, 0xe9e4d6], ['T', 4.75, 5.3, -0.8, 2.75, 0, 0.12, 0xe9e4d6], ['T', 1.5, 2.4, 4.1, 4.75, 0, 0.35, 0xd5d3ca], ['T', 1.2, 2.1, 2.75, 3.3, 0, 0.35, 0xd5d3ca], ['T', 10.2, 10.3, 0, 5.3, 0, 0.1, 0xcfc9ba],
    ['E', 3.7, 4.5, 3, 3.6, 0, 0.35, 0xd5d3ca], ['E', 0, 16.1, 17.7, 17.95, 0, 1.2, 0xe9e5da], ['T', 0, 14.17, 17.71, 17.94, 0, 1.2, 0xe9e5da], ['E', 2, 3.5, 2.25, 2.45, 0.24, 0.5, 0xa5553a], ['E', 5.35, 6.9, 2.25, 2.45, 0.24, 0.5, 0xa5553a],
  ],
  rails: [...[2, 5.4, 12.2].map((u) => ['E', u - 0.1, u + 1.55, 2.2, 0.8, 0.22, 'bars', 0xb7b9b4]), ...[0.3, 2.6, 5.6, 8.3, 10.8].map((u) => ['T', u - 0.15, u + 1.55, 2.95, 0.9, 0.25, 'bars', 0xb7b9b4]), ['E', 0.1, 16, 17.95, 0.9, 1.1, 'bars', 0xc9cac5]],
  cloths: [['E', 0.3, 8.6, 11.3, 1.9, 1.3, 0xc6c1b6], ['E', 0.3, 8.4, 17.5, 1.7, 0.9, 0xe0dbcf], ['E', 8.8, 15.8, 17.5, 1.7, 1.2, 0xbcb8b0]],
  boards: [
    ['T', 0.02, 1.22, 0, 2.6, 0.05, 'board'], ['T', 1.68, 4.72, 0, 2.6, 0.06, 'black'], ['T', 5.5, 9.6, 0, 2.5, 0.06, 'garage'], ['T', 11, 13.8, 0.1, 2.2, 0.06, 'grille'], ['T', 9.7, 10.9, 0.6, 2.9, 0.05, 'tag1'], ['T', 12.2, 13.9, 2.25, 2.9, 0.05, 'tag2'], ['T', 5.7, 7, 3, 4.1, 0.32, 'green'], ['T', 10.8, 12.1, 2.7, 3.9, 0.32, 'green'],
    ['E', 0.75, 2.3, 0.1, 1.5, 0.05, 'cellar'], ['E', 5.3, 7.4, 0.3, 1.4, 0.05, 'grille'], ['E', 8.2, 10.2, 0, 4.2, 0.05, 'hall', 0.06], ['E', 10.9, 15.6, 0.75, 1.9, 0.05, 'tag3'], ['E', 0.1, 0.65, 3, 3.45, 0.05, 'plate'],
  ],
  pictures: {
    board: [110, 234, (g, w, h) => { ground(g, w, h, '#6f6a62'), (g.fillStyle = '#c99a5c'), g.fillRect(w * 0.08, h * 0.16, w * 0.84, h * 0.84); (g.fillStyle = '#ece9e0'); for (const x of [0.06, 0.34, 0.62, 0.9]) g.fillRect(w * x, h * 0.16, 5, h * 0.84); for (const y of [0.16, 0.38, 0.6, 0.82]) g.fillRect(w * 0.06, h * y, w * 0.88, 5); }],
    black: [280, 239, (g, w, h) => { ground(g, w, h, '#17171a'), shade(g, w * 0.42, h * 0.1, w * 0.56, h * 0.86, '#c9bb7c', '#a3965e'); (g.fillStyle = '#54504a'); for (let x = 6; x < w * 0.38; x += 10) g.fillRect(x, h * 0.1, 3, h * 0.88); }],
    garage: [370, 226, (g, w, h) => { lines('#e0dac8', '#b9b3a2', 45, 3, true)(g, w, h); (g.fillStyle = '#f4f2ec'), g.fillRect(w * 0.54, h * 0.1, 24, 30); (g.strokeStyle = '#c0332c'), (g.lineWidth = 3), g.beginPath(), g.arc(w * 0.54 + 12, h * 0.1 + 13, 8, 0, 7), g.stroke(); }],
    grille: [260, 195, grille], cellar: [120, 108, (g, w, h) => { ground(g, w, h, '#d9d6cb'), shade(g, 6, 6, w - 12, h - 12, '#7e8482', '#4c5150'); }],
    tag1: [120, 230, scrawl('#e2d5b5', ['#33302e'], 9)], tag2: [170, 65, scrawl('#e2d5b5', ['#d0405c', '#d0405c'], 21)], tag3: [420, 103, scrawl('#e4d8b9', ['#2e2c2b', '#2e2c2b', '#2e2c2b', '#4a4745'], 31)],
    green: [100, 90, (g, w, h) => { ground(g, w, h, '#3f5a2c'); const r = dice(3); for (let k = 0; k < 240; k++) (g.fillStyle = ['#5f7f3a', '#2c421f', '#7a9148'][k % 3]), g.fillRect(w * r(), h * r(), 4, 9); }],
    hall: [170, 357, (g, w, h) => { ground(g, w, h, '#24211f'), shade(g, 8, 8, w - 16, h * 0.24, '#4d5150', '#2b2c2b'), shade(g, 8, h * 0.32, w - 16, h * 0.66, '#3d3b36', '#171513'); (g.fillStyle = '#8f8a80'), g.fillRect(0, h * 0.27, w, 8); (g.fillStyle = '#8a5a30'), g.fillRect(w * 0.1, h * 0.7, w * 0.8, 6); }],
    plate: plate(76, 62, '#24479a', [['ΟΔΟΣ', 0.28, 'plain', 14, '#f2f2ee'], ['ΕΥΦΡΑΝΟΡΟΣ', 0.68, 'plain', 14, '#f2f2ee']]),
  },
  street: [['clear', 'E', 9.7, 6.4, 2.5, 'tree'], ['mulberry', 'E', 2.6, 5, 1], ['mulberry', 'E', 7.6, 5, 1], ['mulberry', 'E', 13, 5, 0.9], ['orange', 'T', 12.6, 1.6, 0.8], ['bollard', 'T', 11, 1.9], ['bollard', 'T', 13.8, 2]],
};

function drinks(g, w, h) { // the shop's own window film: goods in rows under the name of the drink
  ground(g, w, h, '#d9dcd6'); says(g, 'Coca-Cola', w * 0.23, h * 0.13, w * 0.25, 'brush', h * 0.17, '#d0202c'), says(g, 'Coca-Cola', w * 0.75, h * 0.13, w * 0.25, 'brush', h * 0.17, '#d0202c'); const r = dice(13);
  for (let k = 0; k < 44; k++) { const x = w * (0.03 + 0.95 * r()), y = h * (0.36 + 0.3 * (k % 3) * 0.72), a = 9 + 7 * r(); (g.fillStyle = ['#c22a2a', '#e8b52c', '#3f8f48', '#7a2a22', '#e06a2a', '#2f5fa8'][k % 6]), g.fillRect(x, y, a, h * 0.17), (g.fillStyle = 'rgba(255,255,255,.35)'), g.fillRect(x + 2, y + 4, 2, h * 0.1); }
  (g.fillStyle = '#8a8f8a'), g.fillRect(w * 0.49, 0, 5, h);
}
function market(g, w, h) { ground(g, w, h, '#2f8fbe'); says(g, 'ΜΙΝΙ ΜΑΡΚΕΤ', w / 2, h * 0.2, w * 0.9, 'plain', h * 0.25, '#f4f2ea', 800); for (let k = 0; k < 14; k++) (g.fillStyle = ['#d8402f', '#f0c23a', '#e9e6dc', '#7a3a24'][k % 4]), g.fillRect(w * (0.05 + 0.065 * k), h * (0.45 + 0.06 * (k % 3)), w * 0.045, h * 0.4); }
const SAND = 0xd3bfa5, LEAF = 0x2f9a80;
const mini = {
  name: 'eyfranoros-tydeos market', at: AT, seed: 23197, levels: 5, gf: 4.3, fh: 3, back: 0, first: 1, sun: true, paint: SAND, slab: [0.24, 0xd9cfbf],
  flats: { rail: 'ornate', iron: 0x8f897e, cloth: LEAF },
  ring: [[6.3, -30.1, 2], [10.4, -24.4, 2], [12.6, -26, 0], [18.9, -17.4, 1], [5.8, -7.95, 1], [-4.55, -22.25, 0]],
  frames: { T: { wall: 3 }, E: { wall: 4 } },
  storeys: { 3: [[4.4, 'blind'], [13.3, 'flats'], [16.1, 'blind', { tint: 0xc9a58a }]], 4: [[1.8, 'blind', { tint: 0xdcd3bd }], [17.6, 'flats']] },
  plain: [['T', 0, 13.3, -0.8, 4.3, 0, 0xc9b69c, 0.3], ['T', 13.3, null, -0.8, 4.3, 0, 0xc9a58a], ['E', 0, 1.8, -0.8, 4.3, 0, 0xdcd3bd], ['E', 1.8, null, -0.8, 4.3, 0, 0xe0ddd4]],
  panes: [['T', 4.55, 6.3, 0.9, 2.75, 0.05, BIG, SMALL], ['T', 10.4, 11.5, 2.4, 3.7, 0.04, WINDOW, 0, 1, 1], ['T', 14, 15.4, 1.2, 2.9, 0.04, WINDOW, 0, 1, 1], ['E', 11.2, 13.3, 0, 3.9, 0.05, DOOR], ['E', 14, 16.9, 0.05, 2.6, 0.05, SHOP, SMALL], ['E', 7.95, 10.5, 0.05, 2.7, 0.05, SHOP, SMALL],
    ...up(4, 4.3, 3).map((y, k) => ['T', 0.7, 1.9, y + 0.95, y + 2.5, 0.04, WINDOW, 0, 1, k + 1])],
  boxes: [
    ['T', 0, 0.5, -0.8, 4.2, 0, 0.1, 0xddd2c0], ['T', 4, 4.5, -0.8, 4.2, 0, 0.1, 0xd0bfa6], ['T', 6.4, 6.9, -0.8, 4.2, 0, 0.1, 0xc8b496], ['T', 9.6, 10.1, -0.8, 4.2, 0, 0.1, 0xc8b496], ['T', 6.95, 9.9, 2.7, 2.95, 0, 0.9, 0xa99f92], ['T', 6.5, 7.5, 3, 3.6, 0.1, 0.5, 0xd5d3ca], ['T', 8.7, 9.5, 3, 3.5, 0, 0.4, 0xd5d3ca],
    ['E', 4.75, 5.05, -0.8, 4.2, 0, 0.1, 0xe9e6dd], ['E', 7.55, 7.9, -0.8, 4.2, 0, 0.1, 0xe9e6dd], ['E', 10.6, 11.1, -0.8, 4.2, 0, 0.1, 0xe9e6dd], ['E', 13.4, 13.9, -0.8, 4.2, 0, 0.1, 0xe9e6dd], ['E', 17.05, 17.6, -0.8, 4.2, 0, 0.1, 0xddd2c0], ['E', 7.95, 10.5, 3.3, 3.95, 0, 0.08, 0x2a9d90],
    ['T', 0, 13.3, 16.35, 16.6, 0, 1.1, 0xd9cfbf], ['E', 1.8, 17.6, 16.36, 16.59, 0, 1.1, 0xd9cfbf],
  ],
  rails: [['E', 2.2, 4.6, 0, 2.2, 0.12, 'bars', 0xeceae4], ['T', 10.2, 13, 2.35, 0.8, 0.4, 'ornate', 0x9d9588]],
  cloths: [['T', 0.5, 6.6, 4.1, 2, 0.45, 0x4f9a80], ['E', 13.9, 17.4, 4.05, 1.8, 1.5, 0x2a9478], ['E', 7.9, 10.6, 3.25, 0.9, 0.6, 0x2c3f86], ['E', 5.05, 7.6, 3.4, 0.7, 0.35, 0xc9cac6], ['E', 9.3, 17.4, 7, 1.7, 1.4, LEAF], ['E', 2.2, 9, 7, 1.7, 1.1, 0x2a8a74], ['E', 2.2, 7, 10, 1.6, 1, 0x3a8f74], ['E', 12, 17.4, 10, 1.6, 0.8, LEAF], ['T', 4.7, 8.8, 7, 1.7, 1.2, 0x2c7f70], ['T', 8.9, 13.1, 7, 1.7, 1, 0xd8c3a0], ['T', 4.7, 13.1, 13, 1.7, 1, 0xb9ae9f]],
  boards: [['T', 0.55, 3.98, 0.95, 2.85, 0.06, 'drinks', 0.1], ['T', 0.55, 3.98, 2.85, 3.5, 0.05, 'dark'], ['T', 7, 9.55, 0, 2.65, 0.06, 'shutter'], ['T', 10.2, 13, 0.7, 2.1, 0.05, 'tags'], ['E', 5.1, 7.5, 0, 2.9, 0.05, 'shutter'], ['E', 14, 16.9, 2.65, 3.65, 0.08, 'market', 0.35], ['T', 0.02, 0.48, 2.55, 2.95, 0.12, 'plate']],
  pictures: {
    drinks: [380, 210, drinks], market: [340, 117, market], dark: [170, 32, (g, w, h) => shade(g, 0, 0, w, h, '#4a4f49', '#2a2e2b')], shutter: [170, 176, lines('#7f7b73', '#5a5750', 7, 3, true)],
    tags: [280, 140, scrawl('#c3ad92', ['#57514c', '#3a3634', '#57514c'], 41)], plate: plate(68, 59, '#24479a', [['ΟΔΟΣ', 0.28, 'plain', 14, '#f2f2ee'], ['ΤΥΔΕΩΣ', 0.68, 'plain', 17, '#f2f2ee']]),
  },
  street: [['orange', 'T', 1.9, 2, 0.55], ['bollard', 'T', 0.3, 2.1], ['bollard', 'T', 1.3, 2.1], ['mulberry', 'E', 1.8, 5, 0.9], ['mulberry', 'E', 10.8, 5, 0.6], ['mulberry', 'E', 15.6, 5, 0.6]],
  glows: [['E', 15.4, 1.2, 2.6, 2.4, 2, 1], ['E', 9.2, 1.2, 2.4, 2, 1.8, 0.8]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '21_31': { 16067: play, 16066: tower, 16908: besk, 24440: cream }, '21_30': { 23197: mini } };
