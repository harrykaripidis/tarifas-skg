// Λεωφόρος Θησέως, the block of flats over the supermarket. Measured on Mapillary 2242602739253400, 623282749436097, 448228093804034, 457957053035340 and 342345071410372 (August 2022).
// Only the avenue side is in the photos: the other two street sides follow it in colour and height, without shops or signs.
import { WINDOW, ground, says } from './draw.js';

const AT = [-1940, 1479];
const BAND = '#3b3f4c', RIB = '#2a2d38', WALL = 0x9c917e, EDGE = 0x9d9987, BASE = 0x23242b;
const GF = 5.4, FH = 3.3, ROOF = GF + 4 * FH;
const ceil = (k) => GF + FH * k - 0.3;

const ribs = (g, w, h) => { ground(g, w, h, BAND); (g.fillStyle = RIB); for (let k = 0; k <= 5; k++) g.fillRect(0, (h * k) / 5 - 1, w, 2); };
const mark = (g, x, y, r, back, core) => { (g.fillStyle = back), g.beginPath(), g.roundRect(x - r, y - r, 2 * r, 2 * r, r * 0.6), g.fill(), (g.fillStyle = core), g.beginPath(), g.arc(x, y, r * 0.5, 0, 7), g.fill(); };

/** Glass above, and below it the film on the panes, here and there with food on it. food: which panes have a poster, and its two colours */
const shopfront = (n, food) => (g, w, h) => {
  ground(g, w, h, '#1f2326'); const b = w / n, cut = h * 0.36;
  for (let k = 0; k < n; k++) {
    const x = k * b + 3, f = g.createLinearGradient(x, 0, x + b, cut); f.addColorStop(0, '#59645f'), f.addColorStop(1, '#2a3130'), (g.fillStyle = f), g.fillRect(x, 5, b - 6, cut - 8);
    const p = food[k]; (g.fillStyle = p ? p[0] : '#85888c'), g.fillRect(x, cut + 3, b - 6, h - cut - 8);
    if (p) for (const [dx, dy, r] of [[0.34, 0.66, 0.24], [0.62, 0.78, 0.22], [0.55, 0.52, 0.16]]) (g.fillStyle = p[1]), g.beginPath(), g.arc(x + b * dx, h * dy, b * r, 0, 7), g.fill();
    else if (k % 2) mark(g, x + b * 0.5, h * 0.68, b * 0.13, '#b04a38', '#85888c');
  }
};

const cloth = (k, a, z, out, drop, col) => ['A', a, z, ceil(k), out, drop, col];
const block = {
  name: 'thiseos-h7 block', at: AT, seed: 11905, levels: 5, gf: GF, fh: FH, back: 0, first: 1, sun: true, paint: WALL, slab: [0.4, EDGE], worn: 0.3,
  flats: { rail: 'bars', iron: 0xa8a498, cloth: false },
  ring: [[1.9, -0.6, 0], [13, 15.1, 2], [-5.5, 20.4, 2], [-6.3, 18.5, 2], [-10.4, 21, 2], [-7.7, 24.7, 2], [-5.2, 23.4, 2], [1.5, 31, 0], [-16.3, 46.1, 1], [-35.4, 22.5, 1], [-31.6, 9.2, 1]],
  frames: { A: { wall: 10 }, B: { wall: 9 }, C: { wall: 8 } },
  // with a wide first part the game glazes two balconies in by the left end; in the photos they are open
  storeys: { 10: [[1.9, 'flats'], [14.9, 'flats'], [26.2, 'flats'], [34.9, 'flats']] },
  plain: [['A', 0, null, -0.8, GF, 0, 0x6f6459], ['B', 0, null, -0.8, GF, 0, 0x8b8273], ['C', 0, null, -0.8, GF, 0, 0x9d9382],
    // these two flats have painted their own piece of the wall; it hides the windows of the game, hence those in `panes`
    ['A', 15, 26.1, GF, GF + 2.9, 0.045, 0xb8964a], ['A', 4.4, 14.8, GF + 2 * FH, GF + 2 * FH + 2.9, 0.045, 0x828650]],
  panes: [...[[0, 15.8, 17.1], [0, 18, 19.4], [0, 22.4, 23.9], [2, 5.8, 7.2], [2, 9.7, 11.1], [2, 11.9, 13.2]].map(([k, a, z]) => ['A', a, z, GF + FH * k + 0.02, GF + FH * k + 2.3, 0.075, WINDOW, 0, 1, k + 1]),
    ['A', 16, 25.4, ROOF + 0.2, ROOF + 2.3, -2.45, WINDOW, 0, 4, 5], ['A', 27, 34, ROOF + 0.2, ROOF + 2.3, -2.45, WINDOW, 0, 3, 5]],
  boxes: [
    ['A', 0, 34.9, ROOF - 0.28, ROOF + 0.12, 0, 1.45, EDGE],
    ['A', 0, 17.4, -0.8, 1, 0, 0.14, BASE], ['A', 21.7, 34.9, -0.8, 1, 0, 0.14, BASE],
    ['A', 17.4, 17.8, -0.8, 3.4, 0, 0.2, 0x8a6a52], ['A', 21.1, 21.7, -0.8, 3.4, 0, 0.2, 0x8a6a52],
    ...[0, 1, 2, 3].map((k) => ['A', 17.8, 21.1, -0.8, 0.18 * (4 - k), 0, 0.5 + 0.32 * k, 0x8f8c86]),
    ['A', 17.2, 21.9, 3.4, 3.75, 0, 1.5, 0x2b2623],
    ['A', 15, 34.5, ROOF, ROOF + 2.7, -9, -2.5, 0xc2b8a6], ['A', 14.9, 26, ROOF + 2.7, ROOF + 2.85, -9.2, -0.6, 0x6d5549], ['A', 26.1, 34.7, ROOF + 2.72, ROOF + 2.95, -9.2, -0.8, 0x8b8078],
  ],
  cloths: [
    cloth(1, 4.4, 14.2, 1.7, 1.3, 0x96594f), cloth(1, 0.2, 4.1, 1.5, 0.3, 0xb27a45), cloth(1, 26.4, 34.7, 1.6, 0.4, 0xc08442),
    cloth(2, 4.6, 14.2, 1, 0.3, 0xa87868), cloth(2, 26.4, 34.7, 1.7, 0.7, 0xc49a55),
    cloth(3, 4.6, 14.2, 1, 0.25, 0xb87a48), cloth(3, 26.4, 34.7, 1.8, 1.1, 0xb27c70),
    cloth(4, 4.5, 14.7, 1.7, 1.4, 0xc4822f), cloth(4, 15.1, 26, 1.7, 0.9, 0xbd8468), cloth(4, 26.6, 34.7, 1.8, 1.1, 0xae9286),
  ],
  rails: [['A', -5, 36, 0, 0.65, 16.8, 'bars', 0x3a4640], ['A', 0, 34.9, ROOF + 0.12, 0.9, 1.4, 'bars', 0xa8a498]],
  hedges: [['A', 0.4, 4.3, 5, 1.1], ['A', 25.5, 31, 5, 1.2]],
  boards: [
    ['A', 0, 17.4, 3.4, 5.1, 0.16, 'thiseos-h7 band'], ['A', 21.7, 34.9, 3.4, 5.1, 0.16, 'thiseos-h7 band'], ['A', 17.4, 21.7, 3.75, 5.1, 0.16, 'thiseos-h7 band'],
    ['A', 0.4, 1.8, 3.6, 5, 0.2, 'thiseos-h7 logo', 0.4], ['A', 3.3, 10.9, 3.8, 4.8, 0.2, 'thiseos-h7 name', 0.4], ['A', 29.4, 33.4, 3.95, 4.6, 0.2, 'thiseos-h7 super', 0.4],
    ...[0, 1, 2].map((k) => ['A', 5.8 * k, 5.8 * (k + 1) - 0.02, 1, 3.4, 0.06, k === 1 ? 'thiseos-h7 plain' : 'thiseos-h7 food', 0.15]),
    ['A', 17.8, 21.1, 0.72, 3.4, 0.06, 'thiseos-h7 door'],
    ['A', 21.7, 28.28, 1, 3.4, 0.06, 'thiseos-h7 food', 0.15], ['A', 28.3, 34.9, 1, 3.4, 0.06, 'thiseos-h7 plain', 0.15],
  ],
  pictures: {
    'thiseos-h7 band': [64, 80, ribs],
    'thiseos-h7 door': [280, 230, (g, w, h) => { ground(g, w, h, '#3a1c18'); for (let k = 0; k < 4; k++) (g.fillStyle = '#5b2a22'), g.fillRect((w * k) / 4 + 6, 8, w / 4 - 12, h - 14), (g.fillStyle = '#2a1512'), g.fillRect((w * k) / 4 + 16, 20, w / 4 - 32, h * 0.6); }],
    'thiseos-h7 logo': [140, 140, (g, w, h) => { ribs(g, w, h), mark(g, w / 2, h / 2, w * 0.44, '#d8722c', '#5a3350'); }],
    'thiseos-h7 name': [700, 92, (g, w, h) => { ground(g, w, h, BAND), says(g, 'ΣΚΛΑΒΕΝΙΤΗΣ', w / 2, h * 0.54, w * 0.98, 'plain', h * 0.98, '#dcdcda', 800); }],
    'thiseos-h7 super': [400, 65, (g, w, h) => { ground(g, w, h, BAND), says(g, 'super market', w / 2, h * 0.48, w * 0.96, 'plain', h * 0.88, '#d9482f', 800); }],
    'thiseos-h7 food': [580, 240, shopfront(8, { 2: ['#7fa03a', '#c9d36a'], 3: ['#d8c9a4', '#b0683a'], 4: ['#d8b52e', '#e8d27c'] })],
    'thiseos-h7 plain': [580, 240, shopfront(8, { 5: ['#c98a4a', '#e6cf9c'], 6: ['#5f8a35', '#a8c451'] })],
  },
  glows: [['A', 4, 1.4, 4, 2.6, 2, 1], ['A', 12, 1.4, 4, 2.6, 2, 1], ['A', 28, 1.4, 4, 2.6, 2, 1]],
  street: [
    ['clear', 'A', 37.2, 3.7, 1.5, 'tree'], ...[-4, 0, 4, 8, 12, 16, 20, 24, 28, 32, 36].map((u) => ['clear', 'A', u, 14, 4.2, 'tree']),
    ...[9.2, 15.6, 22.8, 27.6, 32].map((u) => ['orange', 'A', u, 4.8, 1.2]),
    // the palms of the middle strip hide half the house from the far carriageway, so they belong to its look
    ...[-3.7, 2.6, 9.5, 15.2, 21.5, 27.5, 33.5].map((u) => ['palm', 'A', u, 15.5, 0.7]),
  ],
};

// the pavement and the middle strip lie in the next piece of the map, which has to ask for this file too
export const PORTRAITS = { '10_33': { 11905: block }, '10_32': {} };
