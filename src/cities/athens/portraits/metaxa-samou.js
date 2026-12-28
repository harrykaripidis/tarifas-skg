// Νεοφύτου Μεταξά with Σάμου. Measured on Mapillary 156247780106843, 686004089268443, 735986260895389, 395784962475215, 317422126953706, 137404521945297 and 1027138341246095 (February 2022).
// The cameras of that drive stand up to 5 m off, so widths are fitted to the walls of the map and heights to doors and storeys.
// The mulberries were pollarded that winter; here they have leaves, since nothing in the game is of one season.
import { BIG, CAFE, DOOR, OFFICE, SHOP, WINDOW, ground, plate, says } from './draw.js';

const AT = [-1167, -1703];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const floors = (n, gf, fh, make) => Array.from({ length: n }, (_, k) => make(gf + fh * k, k + 1)).flat();
/** Strokes like a sprayed tag, on purpose not readable. */
const tag = (g, x, y, w, h, col, seed) => {
  const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = Math.max(2, h * 0.08)), g.beginPath(), g.moveTo(x, y + h * r());
  for (let k = 1; k < 9; k++) g.quadraticCurveTo(x + (w * (k - r())) / 8, y + h * r(), x + (w * k) / 8, y + h * r()); g.stroke();
};
const stripes = (g, w, h) => { ground(g, w, h, '#d9d2c8'), (g.fillStyle = '#6e2a35'); for (let x = 0; x < w; x += 16) g.fillRect(x, 0, 8, h); (g.fillStyle = 'rgba(40,20,20,.35)'), g.fillRect(0, h * 0.8, w, 2); };

/** Lattice shutters with white paper behind them. */
const lattice = (door, seed) => (g, w, h) => {
  ground(g, w, h, '#8f999d'); (g.fillStyle = '#8b9496'), g.fillRect(0, 0, w, h * 0.17); (g.fillStyle = '#98a4a9'), g.fillRect(w * 0.08, h * 0.22, w * 0.38, h * 0.7), g.fillRect(w * 0.54, h * 0.22, w * 0.38, h * 0.7);
  (g.strokeStyle = 'rgba(70,72,70,.55)'), (g.lineWidth = 1), g.beginPath(); for (let x = -h; x < w; x += 9) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h); g.stroke();
  if (door) { (g.fillStyle = '#7d8483'), g.fillRect(w * 0.7, h * 0.16, w * 0.3, h * 0.84), (g.strokeStyle = '#e4dfd6'), (g.lineWidth = 3), g.strokeRect(w * 0.7 + 2, h * 0.16, w * 0.3 - 4, h * 0.83), g.beginPath(); for (let k = 1; k < 6; k++) g.moveTo(w * (0.7 + 0.05 * k), h * 0.16), g.lineTo(w * (0.7 + 0.05 * k), h); g.stroke(); }
  (g.strokeStyle = '#6d6f6b'), (g.lineWidth = 6), g.strokeRect(0, 0, w, h); if (seed) tag(g, w * 0.1, h * 0.42, w * 0.6, h * 0.2, '#a0565a', seed);
};
const tags = (col, seed, low) => (g, w, h) => { ground(g, w, h, low); tag(g, 4, h * 0.05, w - 8, h * 0.4, col, seed), tag(g, 6, h * 0.5, w - 12, h * 0.4, seed % 2 ? '#2a9a8c' : '#1d1f2a', seed + 5); };
const curtains = (g, w, h) => { ground(g, w, h, '#1b1816'); for (let x = 6; x < w - 6; x += 11) (g.fillStyle = x % 3 ? '#6f6a60' : '#8b8578'), g.fillRect(x, 6, 8, h - 10); (g.fillStyle = 'rgba(0,0,0,.35)'), g.fillRect(0, 0, w, h * 0.3); (g.fillStyle = '#2a2420'); for (let k = 0; k <= 3; k++) g.fillRect((w * k) / 3 - 3, 0, 6, h); };
const pierced = (g, w, h) => { ground(g, w, h, '#8d8577'); for (let y = 3; y < h; y += 13) for (let x = (y % 2) * 7 + 3; x < w; x += 15) (g.fillStyle = '#3a342d'), g.fillRect(x, y, 10, 8); };

const CREAM = 0xc9c1b0, MARBLE = 0xb3a99c, RUST = '#a5322b';
const cafe = {
  name: 'metaxa-samou cafeteria', at: AT, seed: 3893, levels: 6, gf: 5.7, fh: 3.1, back: 0, first: 1, sun: true, paint: CREAM, slab: [0.34, 0xc4beb2],
  flats: { rail: 'bars', iron: 0x8b8a84, cloth: 0x8a8174, stripes: false },
  ring: [[-18.4, 3.7, 1], [-4.1, 4.4, 1], [-6.6, 17.3, 0], [-14.1, 16.3, 2], [-14.2, 13.1, 2], [-18.2, 12.8, 0]],
  frames: { M: { wall: 0 }, Y: { wall: 1 } },
  storeys: { 0: [[8.9, 'flats'], [14.34, 'blind']], 1: [[4.2, 'blind'], [13.14, 'flats']] },
  plain: [['M', 0, null, -0.8, 1, 0, MARBLE], ['M', 0, null, 1, 5.7, 0, 0xd0c8b6], ['Y', 0, 8.6, -0.8, 5.7, 0, 0xa39a8b, 0.4], ['Y', 8.6, null, -0.8, 1, 0, MARBLE], ['Y', 8.6, null, 1, 5.7, 0, 0xcdc5b3]],
  panes: [['M', 5.1, 6.2, 0, 2.6, 0.05, DOOR], ['M', 9.9, 12.5, 3.4, 5.68, 0.04, WINDOW, 0, 1, 1], ['Y', 4.7, 6.4, 0, 2.5, 0.05, DOOR], ['Y', 0.8, 3.6, 2.7, 5.6, 0.04, WINDOW, 0, 1, 1],
    ...floors(5, 5.7, 3.1, (y, s) => [['M', 9.8, 12.8, y + 0.03, y + 3.07, 0.2, WINDOW, 0, 1, s], ['Y', 0.7, 3.6, y + 0.03, y + 3.07, 0.04, WINDOW, 0, 1, s]])],
  boxes: [['M', 9, 13.9, 5.72, 21.1, 0, 0.16, 0xc3bbaa], ['M', 0.2, 8.6, 3.35, 4.1, 0, 0.14, 0xd8d2c5], ['Y', 8.8, 12.7, 3.35, 4.1, 0, 0.14, 0xd8d2c5],
    ...[0.5, 3.2, 5.9].map((u) => ['M', u, u + 2.55, 4.25, 5.35, 0, 0.05, 0xbdb6a4]), ...[9, 10.3, 11.6].map((u) => ['Y', u, u + 1.15, 4.25, 5.35, 0, 0.05, 0xbdb6a4]),
    ['Y', 12.75, 12.93, 4.15, 5.2, 0.1, 1.1, 0xe6e6e2], ['Y', 4.3, 8.6, 2.6, 2.75, 0, 0.35, 0x8a8174], ['M', 0, 14.34, 21.1, 21.35, 0, 0.7, 0xc4beb2], ['Y', 0, 13.14, 21.11, 21.34, 0, 0.7, 0xc4beb2]],
  cloths: [['M', 0, 8.95, 3.3, 1.3, 0.75, 0xa58a84], ['M', 9.1, 14.2, 3.3, 1.3, 0.75, 0xa58a84]],
  boards: [['M', 0.25, 8.55, 3.38, 4.08, 0.17, 'metaxa-samou-cafeteria', 0.15], ['Y', 8.85, 12.65, 3.38, 4.08, 0.17, 'metaxa-samou-restaurant', 0.15],
    ['M', 0.02, 8.93, 2.62, 3.26, 0.1, 'metaxa-samou-stripes', 0, 'cloth'], ['M', 9.12, 14.18, 2.62, 3.26, 0.1, 'metaxa-samou-stripes', 0, 'cloth'],
    ['M', 0.6, 4.9, 0.95, 2.6, 0.06, 'metaxa-samou-curtains'], ['M', 6.25, 8.8, 0.95, 2.6, 0.06, 'metaxa-samou-curtains'], ['M', 9.5, 13.5, 0.95, 2.6, 0.06, 'metaxa-samou-curtains'], ['Y', 8.9, 12.6, 0.95, 3.3, 0.06, 'metaxa-samou-curtains'],
    ['Y', 4.4, 8.4, 2.8, 5.5, 0.06, 'metaxa-samou-pierced'], ['Y', 6.6, 8.4, 0.1, 2.55, 0.06, 'metaxa-samou-pierced'], ['Y', 0.3, 3.9, 0.1, 2.5, 0.05, 'metaxa-samou-tags']],
  pictures: {
    'metaxa-samou-cafeteria': [700, 60, (g, w, h) => { ground(g, w, h, '#d8d2c5'), says(g, 'CAFETERIA', w * 0.27, h * 0.32, w * 0.46, 'plain', h * 0.52, RUST, 800), says(g, 'RESTAURANT', w * 0.68, h * 0.7, w * 0.6, 'plain', h * 0.54, RUST, 800); }],
    'metaxa-samou-restaurant': [420, 78, (g, w, h) => { ground(g, w, h, '#d8d2c5'), says(g, 'RESTAURANT', w / 2, h * 0.55, w * 0.94, 'plain', h * 0.74, RUST, 800); }],
    'metaxa-samou-stripes': [512, 40, stripes], 'metaxa-samou-curtains': [260, 110, curtains], 'metaxa-samou-pierced': [260, 176, pierced],
    'metaxa-samou-tags': [216, 144, (g, w, h) => { ground(g, w, h, '#8f8678'), tag(g, 10, 20, w - 20, h * 0.4, '#3d7fa8', 3), tag(g, 20, h * 0.55, w * 0.7, h * 0.35, '#33302e', 8); }],
  },
  glows: [['M', 7, 1.2, 2.6, 3, 1.6, 0.8]],
  street: [['mulberry', 'M', 3, 1.7, 1], ['mulberry', 'Y', 8.7, 1.3, 0.8], ['bollard', 'M', 0.6, 2.1], ['bollard', 'Y', 12.4, 1.4]],
};

const HOTEL = 0xc4bdb0;
const hotel = {
  name: 'metaxa-samou hotel', at: AT, seed: 3895, levels: 6, gf: 5.7, fh: 3.1, back: 0, first: 1, sun: false, paint: HOTEL, slab: [0.5, 0xd6d1c7],
  flats: { rail: 'bars', iron: 0xd9dbdc, cloth: false },
  ring: [[-29.7, 2.7, 1], [-18.4, 3.7, 2], [-18.1, 22.9, 2], [-29.6, 23.0, 0]],
  frames: { H: { wall: 0 } },
  storeys: { 0: [[0.5, 'blind'], [11, 'flats'], [11.38, 'blind']] },
  plain: [['H', 0, null, -0.8, 5.7, 0, 0xc1b9ab]],
  panes: [['H', 0.7, 5.1, 3.95, 5.3, 0.05, BIG, OFFICE, 3], ['H', 6.2, 10.8, 3.95, 5.3, 0.05, BIG, OFFICE, 3], ['H', 1, 3.1, 0.05, 2.6, 0.05, SHOP, CAFE], ['H', 6.5, 8, 0.05, 2.7, 0.05, DOOR], ['H', 8.1, 10.9, 0.2, 2.7, 0.05, BIG, OFFICE]],
  boxes: [['H', 5.25, 8.45, 3.1, 3.85, 0, 0.18, 0xe2e2de], ['H', 0.02, 0.2, 3.3, 5.2, 0.1, 0.85, 0xe8e8e4], ['H', 0.4, 11.1, 21.2, 21.6, 0, 1.2, 0xd6d1c7]],
  rails: [['H', 0.4, 11.1, 21.6, 0.9, 1.15, 'bars', 0xd9dbdc]],
  cloths: [['H', 0.55, 5.2, 3.35, 1.2, 0.7, 0xa58a84], ['H', 8.5, 11.2, 3.35, 1.2, 0.7, 0xa58a84]],
  boards: [['H', 5.28, 8.42, 3.12, 3.83, 0.21, 'metaxa-samou-socrates', 0.35], ['H', 0.57, 5.18, 2.7, 3.31, 0.1, 'metaxa-samou-stripes2', 0, 'cloth'], ['H', 8.52, 11.18, 2.7, 3.31, 0.1, 'metaxa-samou-stripes2', 0, 'cloth'],
    ['H', 3.15, 5.2, 0.05, 2.6, 0.06, 'metaxa-samou-cafe', 0.1], ['H', 5.7, 6.2, 1.7, 2.15, 0.05, 'metaxa-samou-plaque']],
  pictures: {
    'metaxa-samou-socrates': [380, 86, (g, w, h) => { ground(g, w, h, '#e4e4e0'), says(g, 'HOTEL', w / 2, h * 0.24, w * 0.4, 'plain', h * 0.32, '#2c3080', 800), says(g, 'SOCRATES', w / 2, h * 0.66, w * 0.92, 'plain', h * 0.56, '#2c3080', 800); }],
    'metaxa-samou-stripes2': [512, 40, stripes],
    'metaxa-samou-cafe': [220, 260, (g, w, h) => { ground(g, w, h, '#241d18'); says(g, 'CAFE', w / 2, h * 0.27, w * 0.5, 'plain', 22, '#b5482f'), says(g, 'RESTAURANT', w / 2, h * 0.37, w * 0.6, 'plain', 20, '#b5482f'); (g.fillStyle = '#c9ccca'), g.fillRect(w * 0.12, h * 0.58, w * 0.64, h * 0.34); for (let k = 0; k < 6; k++) (g.fillStyle = ['#7a5a3a', '#4f5a4a', '#8a3a2c'][k % 3]), g.beginPath(), g.ellipse(w * (0.22 + 0.2 * (k % 3)), h * (0.67 + 0.15 * (k > 2)), 14, 9, 0, 0, 7), g.fill(); (g.fillStyle = '#4b4038'), g.fillRect(w * 0.83, 0, 6, h); }],
    'metaxa-samou-plaque': plate(60, 54, '#3b2f86', [['HOTEL', 0.35, 'plain', 14, '#e6e4f0'], ['★★', 0.7, 'plain', 14, '#e6e4f0']]),
  },
  glows: [['H', 7.3, 1.2, 2.6, 2.4, 1.9, 1.2]],
  street: [['clear', 'H', 4.6, 1.7, 1, 'tree'], ['planter', 'H', 9.6, 1], ['planter', 'H', 10.9, 1], ['fan', 'H', 10.9, 1, 0.45], ['bollard', 'H', 1.2, 2.1], ['bollard', 'H', 4, 2.1], ['bollard', 'H', 6.2, 2.1]],
};

const IVORY = 0xded5c2, BLUEISH = '#9096a6';
const shutters = [['W', 0.9, 2.8], ['W', 3.5, 5.6], ['W', 10.7, 12.2], ['W', 12.9, 15.3], ['K', 1.2, 4.6], ['K', 5.8, 8.5], ['K', 9.2, 12], ['K', 15.4, 18.1], ['O', 14.9, 18.1]];
const sicilia = {
  name: 'metaxa-samou sicilia', at: AT, seed: 26496, levels: 6, gf: 4.9, fh: 3.1, back: 1, first: 1, sun: true, paint: IVORY, slab: [0.45, 0xd0ccc2],
  flats: { rail: 'ornate', iron: 0x3c3a38, cloth: 0x8b8d8c, stripes: false }, worn: 0.35,
  ring: [[27.1, -24, 0], [26.8, -2.2, 1], [5.4, -4.3, 1], [8.7, -20.3, 1]],
  frames: { K: { wall: 1 }, W: { wall: 2 }, O: { wall: 3 } },
  storeys: { 1: [[8.3, 'flats'], [11.5, 'blind'], [15, 'flats'], [18.2, 'blind'], [20.5, 'flats'], [21.54, 'blind']], 2: [[4.4, 'flats'], [9.7, 'blind'], [16.38, 'flats']], 3: [[13, 'blind'], [18.76, 'flats']] },
  plain: ['K', 'W', 'O'].flatMap((f) => [[f, 0, null, -0.8, 0.95, 0, 0x9ba0ab, 0.4], [f, 0, null, 0.95, 4.9, 0, f === 'O' ? 0xa79d8c : 0xd6ccb8, 0.35]]),
  panes: [['K', 13.6, 14.8, 0.1, 2.9, 0.05, DOOR], ['O', 12.9, 13.9, 0.05, 2.6, 0.05, DOOR], ...[3.5, 7.4, 10.4, 12.9].map((u) => ['O', u, u + 1.2, 3.1, 4.4, 0.04, WINDOW, 0, 1, 1]),
    ...floors(4, 4.9, 3.1, (y, s) => [['K', 8.6, 11.4, y + 0.03, y + 3.07, 0.04, WINDOW, 0, 1, s], ['K', 15.2, 18.1, y + 0.03, y + 3.07, 0.04, WINDOW, 0, 1, s], ['W', 5.4, 8.7, y + 0.03, y + 3.07, 0.04, WINDOW, 0, 1, s], ['O', 2.7, 5.5, y + 0.03, y + 3.07, 0.04, WINDOW, 0, 1, s], ['O', 7.9, 10.7, y + 0.03, y + 3.07, 0.04, WINDOW, 0, 1, s]])],
  boxes: [['W', 10.6, 16.2, 3.45, 3.55, 0, 0.3, 0x3f6b4c], ['W', 13.1, 16.1, 3.68, 4.52, 0, 0.12, 0x2a3268], ['K', 0.6, 4.5, 3.68, 4.52, 0, 0.12, 0x2a3268], ['W', 7, 9.4, 3.75, 4.45, 0, 0.06, 0x6a625a]],
  boards: [...shutters.map(([f, a, z], k) => [f, a, z, 0.35, 3.4, 0.05, k % 2 ? 'metaxa-samou-shut' : 'metaxa-samou-shut2']), ['W', 6.3, 10, 0.2, 3.4, 0.05, 'metaxa-samou-grille'],
    ['W', 13.13, 16.07, 3.7, 4.5, 0.15, 'metaxa-samou-sicilia', 0.1], ['K', 0.63, 4.47, 3.7, 4.5, 0.15, 'metaxa-samou-sicilia', 0.1], ['W', 8, 9.35, 3.78, 4.42, 0.09, 'metaxa-samou-old'],
    ['W', 2.9, 3.4, 0.4, 2.3, 0.04, 'metaxa-samou-tag1'], ['W', 10.1, 10.6, 0.4, 2.3, 0.04, 'metaxa-samou-tag2'], ['W', 12.3, 12.8, 0.4, 2.3, 0.04, 'metaxa-samou-tag1'], ['W', 15.5, 16.2, 0.4, 2.6, 0.04, 'metaxa-samou-tag2'], ['K', 4.8, 5.6, 0.4, 2.5, 0.04, 'metaxa-samou-tag1'], ['K', 8.6, 9.1, 0.4, 2.5, 0.04, 'metaxa-samou-tag2'], ['O', 10.4, 12.6, 0.9, 2.7, 0.04, 'metaxa-samou-tag3'],
    ['W', 0.12, 0.72, 3, 3.35, 0.05, 'metaxa-samou-street'], ['K', 18.8, 20.5, 0.1, 3, 0.05, 'metaxa-samou-white']],
  pictures: {
    'metaxa-samou-shut': [260, 260, lattice(false, 0)], 'metaxa-samou-shut2': [260, 260, lattice(false, 0)], 'metaxa-samou-grille': [370, 300, lattice(true, 0)],
    'metaxa-samou-sicilia': [380, 98, (g, w, h) => { ground(g, w, h, '#2b3570'), says(g, 'SICILIA EXPRESS', w / 2, h * 0.38, w * 0.94, 'plain', h * 0.44, '#dfe3ea', 800), says(g, 'TRAVEL', w * 0.6, h * 0.78, w * 0.4, 'plain', h * 0.28, '#c23a4a', 800); }],
    'metaxa-samou-old': [140, 66, (g, w, h) => { ground(g, w, h, '#23264a'); for (let k = 0; k < 3; k++) (g.fillStyle = '#b9bccb'), g.fillRect(w * 0.12, h * (0.2 + 0.24 * k), w * (0.7 - 0.14 * k), h * 0.11); (g.fillStyle = '#7d5f4c'), g.fillRect(0, 0, w * 0.1, h); }],
    'metaxa-samou-tag1': [60, 200, tags('#28356e', 21, '#c9c0ae')], 'metaxa-samou-tag2': [60, 200, tags('#22243c', 34, '#c9c0ae')], 'metaxa-samou-tag3': [220, 180, tags('#7c2f3c', 45, '#a0968a')],
    'metaxa-samou-street': plate(90, 52, '#24509a', [['ΟΔΟΣ', 0.28, 'plain', 14, '#fff'], ['ΣΑΜΟΥ', 0.65, 'plain', 21, '#fff']]),
    'metaxa-samou-white': [150, 250, (g, w, h) => { ground(g, w, h, '#30413f'), (g.fillStyle = '#c9d2d0'), g.fillRect(w * 0.4, h * 0.3, w * 0.4, h * 0.42), (g.fillStyle = BLUEISH), g.fillRect(0, 0, w, h * 0.1), g.fillRect(w * 0.32, 0, 5, h); }],
  },
  street: [['mulberry', 'K', 4, 0.9, 0.8], ['mulberry', 'K', 10, 0.9, 0.8], ['bollard', 'K', 1, 1], ['bollard', 'W', 15.6, 1.4], ['bollard', 'W', 13.6, 1.4]],
};

const OCHRE = 0xa8916a, GREY = 0x9a9486, BAND = 0xcfcdc5, IRON = 0x742329;
const bands = (f, len) => [[2.75, 3.3], [5.65, 6.2], [8.95, 9.45]].map(([a, z]) => [f, 0, len, a, z, 0, 0.06, BAND]);
const school = {
  name: 'metaxa-samou school', at: AT, seed: 5666, levels: 3, gf: 3.4, fh: 3.4, back: 0, first: 9, sun: false, paint: GREY, slab: [0.2, BAND], worn: 0.3,
  ring: [[25.9, 21.8, 1], [25, 25.9, 2], [13.1, 23.1, 2], [9.2, 41.7, 2], [20.5, 43.8, 2], [18.8, 55.3, 2], [-4.7, 50.6, 1], [-3.4, 41.7, 2], [-1.8, 42.1, 1], [1.8, 24, 2], [3.6, 24.5, 1], [4.5, 19, 2], [1, 18.4, 1], [2.6, 9.5, 1], [26.8, 14.7, 0]],
  frames: { S: { wall: 13 }, G: { wall: 12 }, R: { wall: 10 }, L: { wall: 8 }, F: { wall: 13, from: [0, 6.5], to: [24.5, 2.8] } },
  storeys: Object.fromEntries([4.22, 12.23, 19.06, 11.52, 11.64, 23.91, 9.01, 1.58, 18.42, 1.82, 5.6, 3.59, 9.05, 24.75].map((len, k) => [k, [[len, 'blind']]])),
  plain: [['S', 0, 12.2, -0.8, 3.4, 0, OCHRE, 0.4], ['S', 12.2, null, -0.8, 3.4, 0, GREY, 0.3], ['G', 0, null, -0.8, 3.4, 0, 0x7d766a], ['R', 0, null, -0.8, 3.4, 0, 0x8f897c], ['L', 0, null, -0.8, 3.4, 0, 0xb4b2ae]],
  panes: [...[4.75, 8.05].flatMap((y, k) => [['S', 1, 3.7, y, y + 0.75, 0.06, BIG, OFFICE, 3, k + 1], ['S', 4.3, 7.8, y, y + 0.75, 0.06, BIG, OFFICE, 4, k + 1], ['S', 8.3, 11.9, y, y + 0.75, 0.06, BIG, OFFICE, 4, k + 1], ['L', 1, 17.4, y, y + 0.75, 0.06, BIG, OFFICE, 12, k + 1], ['R', 1.2, 4.8, y - 0.8, y + 0.7, 0.06, BIG, OFFICE, 4, k + 1]]),
    ['S', 4.6, 11.9, 1.9, 2.6, 0.06, BIG, OFFICE, 8], ['S', 16.7, 24.1, 1.2, 2.6, 0.06, BIG, OFFICE, 6]],
  boxes: [...bands('S', 24.75), ...bands('G', 9.05), ...bands('R', 5.6), ...bands('L', 18.42), ['S', 0.2, 12.2, 3.32, 5.63, 0, 0.03, OCHRE], ['S', 0.2, 12.2, 6.22, 8.93, 0, 0.03, OCHRE],
    ['S', 8, 8.15, 0, 9.6, 0.06, 0.2, 0xc9c7bf], ['S', 16.35, 16.5, 0, 9.6, 0.06, 0.2, 0xc9c7bf], ['L', 5.9, 13.4, -0.6, 2.7, 0, 0.03, 0x27241f],
    ['F', 0, 24.7, -0.8, 1, 0, 0.75, 0xb5b2a8], ...Array.from({ length: 9 }, (_, k) => ['F', 0.1 + 3.05 * k, 0.22 + 3.05 * k, 1, 2.6, 0.62, 0.74, IRON])],
  rails: [['F', 0, 24.7, 1, 1.55, 0.68, 'bars', IRON]],
  boards: [...[3.8, 7.1].flatMap((y) => [['S', 16.7, 20, y, y + 1.7, 0.06, 'metaxa-samou-pale'], ['S', 20.6, 24.1, y, y + 1.7, 0.06, 'metaxa-samou-pale']]), ['G', 0.1, 8.4, 0.05, 2.7, 0.05, 'metaxa-samou-wall']],
  pictures: { 'metaxa-samou-pale': [280, 144, (g, w, h) => { ground(g, w, h, '#8fa3ab'); for (let k = 0; k < 4; k++) (g.fillStyle = k % 2 ? '#a9bcc2' : '#9db1b9'), g.fillRect((w * k) / 4 + 4, 5, w / 4 - 8, h - 10); (g.fillStyle = '#dcdedb'); for (let k = 0; k <= 4; k++) g.fillRect((w * k) / 4 - 3, 0, 6, h); g.fillRect(0, 0, w, 5), g.fillRect(0, h - 5, w, 5); }],
    'metaxa-samou-wall': [680, 218, (g, w, h) => { // green ground with big white letters in the photographs, here only their shapes
    ground(g, w, h, '#7d766a'); tag(g, 10, 4, w * 0.8, h * 0.24, '#4d4a80', 71); (g.fillStyle = '#2c7a45'), g.fillRect(0, h * 0.27, w * 0.8, h * 0.7); const r = dice(9);
    for (let row = 0; row < 2; row++) for (let k = 0; k < 9 - row * 2; k++) { const x = 14 + k * 58, y = h * (0.32 + 0.33 * row), a = 46, b = h * 0.27; (g.fillStyle = '#15241a'), g.fillRect(x - 3, y - 3, a + 6, b + 6), (g.fillStyle = '#c9cfca'), g.fillRect(x, y, a, b), (g.fillStyle = '#2c7a45'), g.fillRect(x + a * (0.25 + 0.2 * r()), y + b * (0.3 + 0.3 * r()), a * 0.32, b * 0.4); }
    tag(g, w * 0.82, h * 0.35, w * 0.16, h * 0.5, '#6d4f86', 77); }] },
  street: [...Array.from({ length: 13 }, (_, k) => ['clear', 'F', 2 * k, 0.4, 2.2]), ['mulberry', 'F', 9, 1.6, 1], ['mulberry', 'G', 4.6, 1.2, 0.9], ['cabinet', 'F', 15.6, 1.2]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '13_20': { 3893: cafe, 3895: hotel, 26496: sicilia, 5666: school } };
