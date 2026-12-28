// Βουλιαγμένης at the square of Άγιος Ιωάννης, the white perfume store. Measured on Mapillary 587789572850147, 706708263771733 and 111690621652573 (May 2022).
// The photographs show it while it was being fitted out: the skip, the rubble and the tape are left out, since they were there for some weeks only.
import { BIG, OFFICE, ground, says } from './draw.js';

const AT = [69, 2091];
const WHITE = 0xfcfcfb, EDGE = 0xffffff, LINE = 0xc3c4c2, BLACK = 0x25262b, GF = 5.5, TOP = 13.7;
const RED = '#cf1f38', PLUM = '#46304f';

// The drum over the entrance is bent and pictures are flat: four facets carry a quarter of the name each.
const R = 2.54, MID = 2.44, BACK = -1.74, HALF = 47, N = 4, STEP = (2 * HALF) / N;
const onDrum = (k) => { const a = ((-HALF + STEP * k) * Math.PI) / 180; return [MID + R * Math.sin(a), BACK + R * Math.cos(a)]; };
const facets = [0, 1, 2, 3], FACET = 2 * R * Math.sin((STEP * Math.PI) / 360);
// The letters of the shop are fatter than the heaviest cut of the typeface.
const fat = (g, text, x, y, wide, size, col, by) => { says(g, text, x, y, wide, 'plain', size, col, 900), (g.strokeStyle = col), (g.lineWidth = size * by), (g.lineJoin = 'round'), g.strokeText(text, x, y, wide); };
const quarter = (k) => (g, w, h) => {
  ground(g, w, h, '#f7f6f3'), g.save(), g.translate(-k * w, 0);
  fat(g, 'aroma', w * 2, h * 0.17, w * 3.6, h * 0.4, PLUM, 0.05), fat(g, 'nia', w * 2, h * 0.65, w * 3.6, h * 0.84, RED, 0.06), g.restore();
};

const strip = (g, w, h) => { ground(g, w, h, '#f7f6f3'), fat(g, 'aromania', w / 2, h * 0.45, w * 0.92, h * 1.12, RED, 0.07); };
/** Glass with whitewash or paper behind it, in black frames. */
const veiled = (bars, top, foot) => (g, w, h) => {
  const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, top), f.addColorStop(1, foot), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = 'rgba(255,255,255,.13)'), g.beginPath(), g.moveTo(w * 0.12, h), g.lineTo(w * 0.36, 0), g.lineTo(w * 0.54, 0), g.lineTo(w * 0.3, h), g.fill();
  (g.fillStyle = '#23262a'); for (let k = 0; k <= bars; k++) g.fillRect((w * k) / bars - 4, 0, 8, h); g.fillRect(0, 0, w, 6), g.fillRect(0, h - 7, w, 7);
};
/** The loggia over the drum: navy parapet, glass far back, its side walls painted slanting so that it looks deep. */
function loggia(g, w, h) {
  ground(g, w, h, '#2b2c42'); const a = w * 0.17, b = w * 0.9, t = h * 0.08, m = h * 0.5;
  (g.fillStyle = '#8f979b'), g.fillRect(a, t, b - a, m - t), (g.fillStyle = '#b9c0c2'), g.fillRect(a, t, b - a, (m - t) * 0.35);
  (g.fillStyle = '#d6d7d5'), g.beginPath(), g.moveTo(0, 0), g.lineTo(a, t), g.lineTo(a, m), g.lineTo(0, m * 1.12), g.fill();
  (g.fillStyle = '#6d777b'), g.beginPath(), g.moveTo(w * 0.03, h * 0.05), g.lineTo(a * 0.9, h * 0.1), g.lineTo(a * 0.9, m), g.lineTo(w * 0.03, m * 1.08), g.fill();
  (g.fillStyle = '#23243a'), g.fillRect(a, t - 6, b - a, 9), g.fillRect(a - 3, t, 6, h - t), g.fillRect(b, 0, w - b, h);
  (g.fillStyle = '#d9dcdb'); for (let k = 1; k < 5; k++) g.fillRect(a + ((b - a) * k) / 5 - 2, t, 4, m - t);
  (g.fillStyle = '#c9cccc'), g.fillRect(a, m - 4, b - a, 6), (g.fillStyle = '#9ea3a6'), g.fillRect(w * 0.36, h * 0.58, w * 0.24, h * 0.06);
}

const fin = (f, u, y0, y1, w = 0.22) => [f, u - w / 2, u + w / 2, y0, y1, 0, 0.16, BLACK];
const spots = (f, u, o = 0.14) => [5.45, 7.9, 10.5, 12.7].map((y) => [f, u - 0.12, u + 0.12, y, y + 0.36, 0, o, BLACK]);
const seam = (f, u) => [f, u - 0.03, u + 0.03, GF + 0.1, 10.9, 0, 0.03, LINE];
const BAYS = [[1.05, 4.35], [4.85, 8.05], [8.55, 11.6]];

const store = {
  name: 'vouliagmenis-h8 store', at: AT, seed: 15143, levels: 4, gf: GF, fh: 2.9, back: 0, first: 9, sun: false, paint: WHITE, slab: [0.2, EDGE],
  ring: [[11.2, 13.3, 0], [2.3, 14.7, 1], [-1.7, 3.3, 1], [0.7, -0.9, 1], [9.3, -1.9, 0]],
  frames: {
    V: { wall: 1 }, C: { wall: 2 }, S: { wall: 3 },
    A: { wall: 2, from: [0, -3], to: [4.84, -3] }, L: { wall: 2, from: [0, 0], to: [0, -3] }, E: { wall: 2, from: [4.84, -3], to: [4.84, 0] },
    ...Object.fromEntries(facets.map((k) => ['D' + k, { wall: 2, from: onDrum(k), to: onDrum(k + 1) }])),
  },
  storeys: { 1: [[12.09, 'blind']], 2: [[4.84, 'blind']], 3: [[8.66, 'blind']] },
  plain: [['V', 0, null, -0.8, GF, 0, WHITE], ['S', 0, null, -0.8, GF, 0, WHITE], ['A', 0, null, -0.8, GF, 0, 0xdcdad5], ['L', 0, null, -0.8, GF, 0, WHITE], ['E', 0, null, -0.8, GF, 0, WHITE]],
  panes: [
    ['S', 0.85, 3.6, 11.1, 13.4, 0.04, BIG, OFFICE, 1, 3], ['S', 4.5, 7.6, 11.1, 13.55, 0.04, BIG, OFFICE, 1, 3], ['S', 0.85, 3.6, 14.35, 16.1, 0.04, BIG, OFFICE, 1, 4],
    ...BAYS.map(([a, z]) => ['V', a, z, 11.1, 13.55, 0.04, BIG, OFFICE, 2, 3]),
  ],
  boxes: [
    // only the end towards the neighbour has a fifth storey
    ['S', 0, 4.05, 14.1, 16.3, -7, 0, WHITE], ['S', -0.05, 4.5, 16.3, 17.2, -7.2, 0.75, EDGE],
    // drawn out past the corners so that the three edges of the roof meet in a mitre
    ['S', 4.1, 9.2, TOP, 14.7, -0.3, 1.1, EDGE], ['C', -0.54, 5.36, TOP + 0.01, 14.69, -0.3, 1.1, EDGE], ['V', -0.52, 12.09, TOP + 0.02, 14.68, -0.3, 1.1, EDGE],
    ['C', 0, 0.6, -0.8, GF, -0.6, 0, WHITE], ['C', 4.24, 4.84, -0.8, GF, -0.6, 0, WHITE], ['C', 0, 0.58, GF, TOP, 0, 0.1, WHITE], ['C', 4.26, 4.84, GF, TOP, 0, 0.1, WHITE],
    fin('S', 4.05, 3.3, 5), fin('S', 4.05, 6.6, 7.9), fin('S', 4.05, 9.2, 10.4), fin('S', 4.05, 12.1, 13.2), ...spots('S', 0.35), ...spots('S', 8.3), seam('S', 1.3), seam('S', 3.1), seam('S', 5.2), seam('S', 7),
    ...[4.6, 8.3].flatMap((u) => [fin('V', u, 3.6, 5.1), fin('V', u, 7, 8.2), fin('V', u, 9.4, 10.5), fin('V', u, 12, 13.1)]), ...spots('V', 0.5), ...spots('V', 11.85), ...BAYS.flatMap(([a, z]) => [seam('V', a), seam('V', z)]),
    ['S', 0, 8.66, -0.8, 0.12, 0, 0.05, 0xb9b7b2], ['V', 0, 12.09, -0.8, 0.12, 0, 0.05, 0xb9b7b2],
  ],
  rounds: [['C', MID, BACK, R, GF, 8.3, 0xfaf9f7, -HALF, HALF, undefined, N]],
  floors: [['C', [[0, 0], [4.84, 0], [4.84, -3.05], [0, -3.05]], GF - 0.02, false, 0xe2e0db]],
  boards: [
    ...facets.map((k) => ['D' + k, 0, FACET, GF + 0.02, 8.28, 0.03, 'vh8 drum' + k, 0.1]), ['C', 0.6, 4.24, 8.3, TOP, 0.05, 'vh8 loggia'],
    ['S', 0.85, 3.6, 3.6, 5.1, 0.05, 'vh8 glass'], ['S', 4.5, 7.6, 3.6, 5.1, 0.05, 'vh8 glass'], ['S', 0.85, 3.6, 0.12, 2.95, 0.05, 'vh8 paper'], ['S', 4.5, 7.6, 0.12, 2.95, 0.05, 'vh8 doors'], ['S', 4.5, 7.6, 2.98, 3.5, 0.12, 'vh8 strip', 0.15],
    ...BAYS.map(([a, z]) => ['V', a, z, 0.12, 5.2, 0.05, 'vh8 tall']),
    ['L', 0.7, 2.9, 0.05, 2.95, 0.05, 'vh8 dark'], ['L', 0.7, 2.9, 2.98, 3.4, 0.08, 'vh8 strip', 0.15], ['L', 0.7, 2.9, 3.6, 5.1, 0.05, 'vh8 glass'],
    ['A', 2.7, 4.5, 0.05, 2.95, 0.05, 'vh8 dark'], ['A', 2.7, 4.5, 2.98, 3.36, 0.08, 'vh8 strip', 0.15], ['A', 2.7, 4.5, 3.6, 5.1, 0.05, 'vh8 glass'],
  ],
  pictures: {
    ...Object.fromEntries(facets.map((k) => ['vh8 drum' + k, [125, 330, quarter(k)]])), 'vh8 loggia': [328, 486, loggia], 'vh8 strip': [372, 62, strip],
    'vh8 glass': [310, 150, veiled(1, '#a9bab5', '#83958f')], 'vh8 paper': [275, 283, veiled(1, '#dcdfdf', '#c3c7c8')], 'vh8 doors': [310, 283, veiled(4, '#b9c3c1', '#8b9794')], 'vh8 dark': [240, 300, veiled(3, '#59646a', '#2e353a')], 'vh8 tall': [264, 406, veiled(2, '#8f9b99', '#69736f')],
  },
  street: [['clear', 'S', 2.7, 2.1, 1.5, 'tree'], ['clear', 'C', 3.5, 3.9, 1.5, 'tree'], ['basket', 'C', 5.2, 2]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '18_35': { 15143: store } };
