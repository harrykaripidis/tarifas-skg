// Μάρνη with Αβέρωφ. Measured on Mapillary 232954759681957, 987768078907956, 5526030434166138, 1321521758749386, 1660452164429677, 859493922283949 (summer 2023), and on 687932775756751, 559741538810775, 711892123389834,
// 120059730636718, 131361569483457, 3092726100945026 (April 2022, trees bare) for what leaves and cars hid later.
// The banner of the summer of 2023 on the corner block is left out on purpose: it was a call to a strike.
import { BIG, DOOR, OFFICE, PHARMACY, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [-466, -1476];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const slats = (g, w, h, col, dark) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2); };
/** Fat letters that say nothing, in a row across the place. */
const throwUp = (g, x, y, w, h, n, fill, line, seed) => {
  const r = dice(seed), a = w / n; (g.lineJoin = 'round'), (g.lineWidth = Math.max(3, h * 0.05)), (g.strokeStyle = line), (g.fillStyle = fill);
  for (let k = 0; k < n; k++) {
    const l = x + k * a, t = y + h * 0.12 * r(), b = y + h * (0.88 + 0.12 * r()), m = l + a * (0.35 + 0.3 * r());
    const cut = [[[0, 0], [0.9, 0.05], [1, 0.3], [0.45, 0.35], [0.95, 0.6], [0.9, 1], [0, 0.95]], [[0.1, 0], [0.45, 0.05], [0.5, 0.6], [1, 0.62], [1, 1], [0.05, 0.96]], [[0.3, 0], [0.75, 0], [1.05, 1], [0.7, 1], [0.5, 0.7], [0.35, 1], [-0.05, 1]], [[0, 0.05], [0.35, 0], [0.55, 0.45], [0.7, 0], [1, 0.04], [0.7, 1], [0.3, 0.97]], [[0, 0], [1, 0.02], [1, 0.32], [0.68, 0.34], [0.72, 1], [0.32, 1], [0.34, 0.36], [0, 0.32]]][(k * 2 + seed) % 5];
    g.beginPath(), cut.forEach(([p, q], c) => g[c ? 'lineTo' : 'moveTo'](l + a * (p + 0.08 * r()), t + (b - t) * q)), g.closePath(), g.fill(), g.stroke();
    g.beginPath(), g.moveTo(m, y + h * 0.3), g.lineTo(m + a * 0.1, y + h * 0.42), g.stroke();
  }
};
const scrawl = (g, x, y, w, h, n, col, seed, thick = 3) => {
  const r = dice(seed), a = w / n; (g.strokeStyle = col), (g.lineWidth = thick), (g.lineCap = g.lineJoin = 'round');
  for (let k = 0; k < n; k++) { const l = x + a * k, P = () => [l + a * (0.05 + 0.9 * r()), y + h * r()]; g.beginPath(), g.moveTo(l + a * 0.3 * r(), y + h * 0.2 * r()), g.lineTo(l + a * 0.3 * r(), y + h * (0.8 + 0.2 * r())), g.lineTo(...P()), g.quadraticCurveTo(...P(), ...P()), g.lineTo(l + a, y + h * r()), g.stroke(); }
};

const WHITE = 0xe3ddd0, MARBLE = 0xb9b4aa;
const slabs = [6.2, 9.1, 12, 14.9, 17.8, 20.7];
const lens = (g, w, h) => { // one bay of the electrical shop, with the machines on its window reduced to shapes
  ground(g, w, h, '#4b4f52'), (g.fillStyle = '#d9d6d0'), g.fillRect(w * 0.06, h * 0.05, w * 0.88, h * 0.12), says(g, 'Panasonic', w * 0.5, h * 0.11, w * 0.6, 'plain', h * 0.08, '#4a4d55');
  (g.fillStyle = '#8b8a88'), g.fillRect(w * 0.06, h * 0.2, w * 0.88, h * 0.74), (g.fillStyle = '#2b2d31'), g.fillRect(w * 0.14, h * 0.34, w * 0.42, h * 0.16), g.fillRect(w * 0.22, h * 0.56, w * 0.3, h * 0.14), g.fillRect(w * 0.62, h * 0.3, w * 0.12, h * 0.5), g.fillRect(w * 0.8, h * 0.42, w * 0.08, h * 0.4);
};
const block = {
  name: 'marni-averof block', at: AT, seed: 13784, levels: 8, gf: 6.2, fh: 2.9, back: 1, first: 1, sun: true, paint: WHITE, slab: [0.2, 0xcfc4ac],
  flats: { rail: 'bars', iron: 0x6c6a64, cloth: false },
  ring: [[-2, -30.1, 2], [-3.1, -25.8, 2], [-0.7, -25.2, 2], [4.2, -28.9, 0], [10.8, -21.2, 1], [-6.5, -8.3, 1], [-18, -11, 1], [-13.4, -32.3, 0]],
  frames: { M: { wall: 4 }, C: { wall: 5 }, V: { wall: 6 } },
  storeys: { 4: [[2.6, 'blind'], [6, 'flats'], [9, 'blind'], [14.8, 'flats'], [17.7, 'blind'], [21.4, 'flats'], [21.58, 'blind']], 5: [[2.8, 'blind'], [11.1, 'flats'], [11.75, 'blind']], 6: [[4.5, 'flats'], [7, 'blind'], [13, 'flats'], [15.5, 'blind'], [20, 'flats'], [21.76, 'blind']] },
  plain: [['M', 0, null, -0.8, 6.2, 0, MARBLE], ['C', 0, null, -0.8, 6.2, 0, 0xd5d0c6], ['V', 0, null, -0.8, 6.2, 0, 0xcbc5b8]],
  panes: [
    ['M', 8, 11.8, 0.3, 2.8, 0.04, BIG, SMALL], ['M', 13.8, 15.5, 0, 2.8, 0.04, DOOR], ['M', 16.6, 20, 0.3, 2.8, 0.04, BIG, SMALL, 2], ['M', 6.9, 20.8, 4.3, 5.6, 0.04, SHOP, OFFICE, 8], ['M', 1.5, 4, 0.4, 2.9, 0.04, SHOP, PHARMACY],
    ['C', 2.95, 5.3, 0.3, 3.4, 0.04, BIG, SMALL], ['C', 9.2, 10.8, 0, 3, 0.04, SHOP, PHARMACY], ['C', 2.9, 5.6, 4.9, 5.9, 0.04, SHOP, OFFICE, 3], ['C', 6.4, 8.8, 4.9, 5.9, 0.04, SHOP, OFFICE, 2],
    ['V', 17.2, 20, 0.3, 3.4, 0.04, BIG, SMALL], ['V', 12.6, 16, 0.3, 3.2, 0.04, BIG, OFFICE, 2],
    ...slabs.flatMap((y, k) => [['M', 6.3, 8.8, y + 0.02, y + 2.88, 0.04, WINDOW, 0, 1, k + 1], ['M', 15, 17.5, y + 0.02, y + 2.88, 0.04, WINDOW, 0, 1, k + 1]]),
  ],
  boxes: [
    ['M', 6.7, 7.1, -0.8, 4, 0, 0.12, 0xcac6bd], ['M', 12, 12.7, -0.8, 4, 0, 0.12, 0xcac6bd], ['M', 15.8, 16.3, -0.8, 4, 0, 0.12, 0xcac6bd], ['M', 20.3, 20.9, -0.8, 4, 0, 0.12, 0xcac6bd], ['M', 6.7, 20.9, 4, 4.28, 0, 0.14, 0xcac6bd],
    ['C', 5.35, 6.1, -0.8, 4, 0, 0.12, 0xe6e3dc], ['C', 11, 11.7, -0.8, 6.1, 0, 0.12, 0xc9c5bb], ['C', 9, 11, 3.1, 4.4, 0, 0.12, 0xbdb7a6],
    ['M', 2.9, 3.9, 4.7, 5.4, 0, 0.35, 0xd8d6cf], ['C', 9.6, 10.6, 4.9, 5.5, 0, 0.35, 0xd8d6cf],
  ],
  rounds: [['C', 2.05, 0.35, 0.5, -0.8, 6.15, 0xe6dfd0]],
  rails: [['M', 2.6, 21.4, 6.25, 0.9, 1.15, 'bars', 0xb9ab90], ['M', 0.2, 6.6, -0.1, 0.95, 4.8, 'bars', 0x2c2c2b]],
  cloths: [['C', 2.8, 8.9, 4.85, 1, 0.9, 0x17171a]],
  boards: [
    ['M', 1.2, 6.5, 3.05, 4.3, 0.08, 'chemist', 0.12], ['C', 9.05, 10.95, 3.3, 4.2, 0.16, 'chemist', 0.2], ['M', 4.3, 6.2, 0.4, 2.9, 0.06, 'poster'], ['M', 8, 11.8, 0.3, 2.8, 0.07, 'lens'],
    ['M', 8.5, 11.8, 2.95, 3.9, 0.16, 'wind', 0.3], ['M', 13.1, 15.9, 2.95, 3.9, 0.16, 'santel', 0.4], ['M', 16.9, 20.3, 2.95, 3.9, 0.16, 'brands', 0.3],
    ['C', 2.9, 6.3, 3.95, 4.75, 0, 'nova', 0.3, 'cloth'], ['C', 6.2, 8.7, 0, 3.6, 0.06, 'grey'], ['V', 17.2, 20.2, 3.5, 4.5, 0.1, 'nova', 0.3], ['V', 1, 11.5, 0, 3.4, 0.06, 'roller'],
    ...['E', 'K', 'A'].map((c, k) => ['V', 20.25, 21.5, 16.6 - 2.9 * k, 18.4 - 2.9 * k, 0.08, 'big' + c]),
  ],
  pictures: {
    chemist: plate(420, 100, '#b5ad97', [['ΦΑΡΜΑΚΕΙΟ', 0.52, 'plain', 62, '#1f6b43']]),
    wind: plate(330, 95, '#1d1f24', [['WIND', 0.54, 'plain', 56, '#3aa0dc']]),
    santel: [290, 98, (g, w, h) => { ground(g, w, h, '#1b1c20'), says(g, 'SANTEL', w * 0.6, h * 0.44, w * 0.7, 'plain', 52, '#f1efec', 800), (g.fillStyle = '#d8342c'), g.beginPath(), g.moveTo(12, 48), g.lineTo(58, 18), g.lineTo(46, 46), g.lineTo(60, 60), g.lineTo(30, 70), g.fill(), (g.fillStyle = '#b9b6b1'), g.fillRect(84, 74, 180, 5); }],
    brands: [340, 95, (g, w, h) => { ground(g, w, h, '#1d1f24'), says(g, 'LG', w * 0.46, h * 0.36, 60, 'plain', 34, '#e6e4e0'), says(g, 'PECS', w * 0.82, h * 0.7, 90, 'plain', 28, '#d9d6d1', 800); (g.fillStyle = '#d9d6d1'); for (let k = 0; k < 3; k++) g.fillRect(34, 22 + 14 * k, 34, 8); g.fillRect(236, 26, 86, 4), g.fillRect(30, 72, 180, 4); }],
    nova: plate(340, 100, '#17171a', [['NOVA', 0.54, 'plain', 74, '#eceae6']]),
    poster: [150, 200, (g, w, h) => { ground(g, w, h, '#d9c25c'), (g.fillStyle = '#e8ddcb'), g.fillRect(12, 14, w - 24, h - 28), (g.fillStyle = '#7fa58c'), g.fillRect(12, h * 0.62, w - 24, h * 0.24), (g.fillStyle = '#b98b6a'), g.beginPath(), g.ellipse(w * 0.5, h * 0.4, 32, 42, 0, 0, 7), g.fill(); }],
    lens: [330, 220, lens], grey: [150, 200, (g, w, h) => { ground(g, w, h, '#d8d5cd'), (g.fillStyle = '#77868f'), g.fillRect(8, 6, w - 16, h - 6), (g.fillStyle = '#5d6a72'), g.fillRect(w / 2 - 2, 6, 4, h); }],
    roller: [260, 90, (g, w, h) => { slats(g, w, h, '#8a857b', '#625e56'), (g.fillStyle = '#cbc5b8'), g.fillRect(84, 0, 10, h), g.fillRect(172, 0, 10, h); }],
    bigE: plate(90, 130, '#d9d0c0', [['Ε', 0.54, 'plain', 120, '#a8322b']]), bigK: plate(90, 130, '#d9d0c0', [['Κ', 0.54, 'plain', 120, '#a8322b']]), bigA: plate(90, 130, '#d9d0c0', [['Α', 0.54, 'plain', 120, '#a8322b']]),
  },
  glows: [['M', 14.6, 1.2, 3, 2.4, 1.8, 1.1], ['C', 10, 1.2, 2.4, 1.6, 2, 1.2], ['C', 4.2, 1.2, 3, 2.4, 1.9, 1.1]],
  street: [['clear', 'M', 10.4, 4.8, 1.5, 'tree'], ['clear', 'C', 2.8, 2, 1.5, 'tree'], ['clear', 'C', 3.2, 12, 1.5, 'tree'], ['mulberry', 'M', 4.5, 4.2, 1], ['mulberry', 'C', -1.2, 2.5, 1]],
};

/** The empty shop: black boards, glass behind lattice, papers of the agent. */
const lattice = (papers, seed) => (g, w, h) => {
  ground(g, w, h, '#3a3938'), (g.fillStyle = '#5b5a56'), g.fillRect(8, 10, w - 16, h - 24); (g.strokeStyle = 'rgba(20,20,20,.55)'), (g.lineWidth = 1.5), g.beginPath(); for (let x = -h; x < w; x += 10) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h); g.stroke();
  (g.fillStyle = '#d9d7d1'); for (let k = 0; k < papers; k++) g.fillRect(w * (0.22 + 0.34 * k), h * 0.36, w * 0.16, h * 0.2); (g.fillStyle = '#1b1a1a'), g.fillRect(w * 0.49, 0, 5, h), scrawl(g, w * 0.55, h * 0.68, w * 0.35, h * 0.14, 6, '#c9c6c0', seed);
};
const BLACK = 0x232122;
const black = {
  name: 'marni-averof black', at: AT, seed: 18905, levels: 6, gf: 5.7, fh: 3, back: 0, first: 1, sun: true, paint: 0xc9b99c, slab: [0.24, 0xbfb196],
  flats: { rail: 'bars', iron: 0x8f959a, cloth: false },
  ring: [[9.7, 22, 2], [5.4, 23.9, 0], [-4.4, 13.1, 1], [4.3, 6.9, 1], [12.7, 8.3, 0]],
  frames: { M: { wall: 2 }, V: { wall: 3 } },
  storeys: { 2: [[0.9, 'blind'], [10.68, 'flats']], 3: [[8.52, 'blind']] },
  plain: [['M', 0, null, -0.8, 5.7, 0, BLACK], ['V', 0, null, -0.8, 5.7, 0, BLACK]],
  panes: [
    ['V', 0.4, 2, 0, 2.8, 0.05, DOOR],
    ...[0, 1, 2, 3, 4].flatMap((k) => [['V', 5.2, 7.9, 5.74 + 3 * k, 8.68 + 3 * k, 0.04, WINDOW, 0, 1, k + 1], ['V', 1, 3.7, 5.74 + 3 * k, 8.68 + 3 * k, 0.04, WINDOW, 0, 1, k + 1]]),
  ],
  boxes: [['M', 0, 10.68, 5.5, 5.72, 0, 0.5, 0xbfb196], ['V', 0, 8.52, 5.51, 5.71, 0, 0.45, 0xbfb196], ['M', 0, 10.68, 3.1, 4.2, 0, 0.1, 0x1b191a], ['V', 0, 8.52, 3.1, 4.2, 0, 0.1, 0x1b191a], ['V', 0.1, 4, -0.2, 0.08, 0, 0.4, 0xb4b0a7]],
  boards: [['M', 0.2, 2.9, 0.1, 3.05, 0.06, 'latticeA'], ['M', 3.8, 6.4, 0.1, 3.05, 0.06, 'latticeB'], ['M', 6.9, 10.1, 0.1, 3.05, 0.06, 'latticeA'], ['V', 2.2, 3.8, 0.1, 2.9, 0.06, 'latticeB'], ['V', 4.2, 7.9, 0.1, 3, 0.06, 'latticeA'], ['V', 4.4, 7, 3.25, 4.1, 0.13, 'tag'], ['M', 3.1, 3.6, 0.4, 2.6, 0.06, 'bills'],
    // to let in all the photographs: as pictures these windows stay dark at night
    ...[[ 'M', 0.6, 3.2], ['M', 3.8, 6.4], ['M', 7, 10.2], ['V', 0.5, 3.8], ['V', 4.6, 7.9]].map(([f, a, z]) => [f, a, z, 4.3, 5.4, 0.06, 'let'])],
  pictures: {
    latticeA: [300, 270, lattice(2, 5)], latticeB: [200, 200, lattice(1, 9)], tag: [260, 85, (g, w, h) => { ground(g, w, h, '#1b191a'), scrawl(g, 18, 20, w - 36, 46, 9, '#dedcd8', 23, 5); }],
    let: [260, 100, (g, w, h) => { ground(g, w, h, '#cfccc4'); for (const x of [8, 136]) { const f = g.createLinearGradient(x, 0, x + 116, h); f.addColorStop(0, '#7b8a92'), f.addColorStop(1, '#39434a'), (g.fillStyle = f), g.fillRect(x, 8, 116, h - 16); } (g.fillStyle = '#dfe4e0'), g.fillRect(170, 28, 44, 44); }],
    bills: [50, 200, (g, w, h) => { ground(g, w, h, '#8b877f'); for (let k = 0; k < 6; k++) (g.fillStyle = k % 3 ? '#d0672e' : '#e0ddd5'), g.fillRect(8, 12 + 31 * k, 34, 24); }],
  },
  street: [['clear', 'V', -1.7, 1.3, 1.6, 'tree'], ['mulberry', 'M', 7.2, 3, 1.05], ['mulberry', 'M', 10.3, 3, 1], ['mulberry', 'V', 0, 1.6, 1.05], ['bollard', 'V', 3.1, 2], ['bollard', 'V', 5.5, 2]],
  rails: [['M', 3, 10.4, -0.1, 0.95, 3.7, 'bars', 0x2c2c2b]],
};

const CREAM = 0xddd2bd, IVORY = 0xe9e3d6;
const balcony = {
  name: 'marni-averof cream', at: AT, seed: 18903, levels: 7, gf: 5.6, fh: 2.95, back: 0, first: 1, sun: true, paint: CREAM, slab: [0.24, IVORY],
  flats: { rail: 'bars', iron: 0xeee8dc, cloth: false },
  ring: [[3.3, 21.6, 2], [-1.9, 25.2, 2], [3.3, 30.4, 2], [3.9, 39.7, 2], [6.7, 43.4, 2], [2.7, 45.6, 2], [-13.1, 34.3, 0], [-18.6, 24.3, 1], [-4.4, 13.1, 0]],
  frames: { M: { wall: 7 } },
  storeys: { 7: [[16.6, 'flats'], [18.08, 'blind']] },
  plain: [['M', 0, null, -0.8, 5.6, 0, 0xcfc8b8], ['M', 10.6, 18.0, -0.8, 5.6, 0.02, 0x77736b]],
  panes: [['M', 5.1, 7.1, 0, 2.9, 0.05, DOOR], ['M', 8.4, 10.3, 0, 3.1, 0.05, DOOR], ['M', 1.2, 7.8, 5.05, 5.5, 0.05, SHOP, OFFICE, 5]],
  boxes: [['M', 0.6, 9.6, 4.15, 5.02, 0, 0.45, 0xcdbfa6], ['M', 10.6, 18, 4.5, 5, 0, 0.5, 0x8a857b], ['M', 7.6, 8.2, -0.8, 4.1, 0, 0.12, 0xd8d2c5], ['M', 18.1, 20.6, -0.8, 3.8, -0.15, 0, 0x8f9190]],
  cloths: [['M', 0.6, 15.5, 22.9, 1.6, 0.4, 0x8d8a80], ['M', 8.6, 15.5, 20, 1.5, 0.4, 0x8fa9bd]],
  boards: [
    ['M', 1.1, 9.4, 4.2, 4.98, 0.49, 'athens', 0.06], ['M', 0.03, 0.55, 0.3, 2.9, 0.05, 'orange'], ['M', 0.65, 3, 0, 3.7, 0.06, 'green'], ['M', 10.7, 17.9, 0, 4.45, 0.06, 'long'], ['M', 5.05, 7.2, 2.95, 3.4, 0.08, 'atm', 0.3], ['M', 3.6, 4.4, 3.5, 4.1, 0.3, 'cross', 0.6], ['M', 18.12, 20.55, 0, 3.75, 0.04, 'fence'],
  ],
  pictures: {
    // the rest of the name is behind a pole and leaves in every photograph
    athens: [640, 62, (g, w, h) => { ground(g, w, h, '#c9bba2'), says(g, 'Athens', w * 0.24, h * 0.52, 190, 'slab', 46, '#28407f'), says(g, 'C', w * 0.46, h * 0.52, 40, 'slab', 46, '#28407f'), scrawl(g, w * 0.5, 22, w * 0.16, 24, 5, '#4d5c86', 3, 5); }],
    orange: [60, 220, (g, w, h) => { ground(g, w, h, '#d08a24'); (g.fillStyle = '#5b3c14'); for (let y = 10; y < h; y += 18) g.fillRect(8, y, 26 + (y % 5) * 3, 7); }],
    green: [230, 300, (g, w, h) => { slats(g, w, h, '#2f302f', '#1f2020'), (g.fillStyle = '#141414'), g.fillRect(0, 0, w, 50), scrawl(g, 30, 90, 170, 40, 8, '#a8a8a4', 31), throwUp(g, 8, 150, w - 20, 120, 3, '#4c9a35', '#dfe6da', 7); }],
    long: [640, 350, (g, w, h) => { slats(g, w, h, '#8f8c85', '#6b6861'), (g.fillStyle = '#55524d'), g.fillRect(w * 0.31, 0, 7, h), scrawl(g, 20, 80, 150, 30, 7, '#c9c6be', 41), throwUp(g, 250, 60, 220, 74, 5, '#c4c3bf', '#2a2a2b', 13), throwUp(g, 18, 150, w - 40, 165, 5, '#a9a7a1', '#161617', 19); }],
    // a blue sign one cannot read
    atm: [200, 42, (g, w, h) => { ground(g, w, h, '#17191f'), (g.fillStyle = '#2b4fc0'), g.fillRect(120, 4, 74, 34), scrawl(g, 130, 12, 54, 18, 5, '#b9c8f0', 11); }],
    cross: [70, 60, (g, w, h) => { ground(g, w, h, '#142018'), (g.fillStyle = '#35b765'), g.fillRect(w / 2 - 8, 8, 16, 44), g.fillRect(w / 2 - 22, 22, 44, 16); }],
    fence: [240, 330, (g, w, h) => { ground(g, w, h, '#a9acab'), (g.fillStyle = '#74787a'); for (let x = 4; x < w; x += 14) g.fillRect(x, 0, 5, h); throwUp(g, 6, 160, w - 16, 100, 4, '#c9cac8', '#161617', 29); }],
  },
  street: [['mulberry', 'M', 4.5, 3, 1.05], ['mulberry', 'M', 10.1, 3, 1]],
};

const NAVY = 0x2b2f52, bays = [6, 9.6, 13.2, 16.8, 20.4];
const office = {
  name: 'marni-averof office', at: AT, seed: 18906, levels: 6, gf: 6, fh: 3.6, back: 0, first: 1, sun: false, paint: 0xc8c9c8, slab: [0.2, 0xb9bab8],
  ring: [[21.9, 38.5, 2], [6.8, 35.2, 0], [12.7, 8.3, 1], [27.9, 11.6, 0]],
  frames: { V: { wall: 2 } },
  storeys: { 2: [[15.55, 'blind']] },
  plain: [['V', 0, null, -0.8, 6, 0, 0xc0bdb5]],
  panes: [...bays.map((y) => ['V', 0.2, 15.3, y + 1.15, y + 3.4, 0.05, BIG, OFFICE, 12]), ['V', 0.9, 4.2, 4.4, 5.5, 0.05, SHOP, OFFICE, 3], ['V', 1.3, 3.6, 0, 2.8, 0.05, DOOR]],
  boxes: [
    ...Array.from({ length: 13 }, (_, k) => ['V', 0.12 + 1.27 * k, 0.24 + 1.27 * k, 6, 24, 0, 0.16, NAVY]), ['V', -0.4, 4.35, 2.9, 4.1, 0, 0.7, 0x6d7073],
    ...[4.35, 7.65, 10.95, 14.2].map((u) => ['V', u, u + 0.32, -0.8, 5.7, 0, 0.14, NAVY]), ['V', 14.55, 15.5, -0.8, 6, 0, 0.12, 0xc9c8c4], ['V', 0, 15.5, 5.75, 6.02, 0, 0.2, 0xb4b3ae],
    ['V', 2.55, 3.35, 0.75, 1.95, 1, 1.45, 0xe0b81c], ['V', 3.3, 3.4, -0.4, 1.6, 1.15, 1.25, 0xc9a51a],
  ],
  boards: [['V', -0.3, 4.3, 2.95, 4.05, 0.74, 'hesperia'], ['V', 4.7, 7.62, 0.1, 5.7, 0.06, 'one'], ['V', 8, 10.92, 0.1, 5.7, 0.06, 'two'], ['V', 11.3, 14.18, 0.1, 5.7, 0.06, 'three'], ['V', 2.6, 3.3, 0.8, 1.6, 1.49, 'post']],
  pictures: {
    // only the first letters stand free of leaves
    hesperia: [460, 110, (g, w, h) => { ground(g, w, h, '#74777a'), g.save(), g.translate(70, 54), g.rotate(0.78), (g.strokeStyle = '#a58a5c'), (g.lineWidth = 6), g.strokeRect(-20, -20, 40, 40), g.strokeRect(-8, -8, 16, 16), g.restore(), says(g, 'HESP', 185, 46, 130, 'slab', 38, '#2a2320'), scrawl(g, 256, 34, 90, 24, 6, '#2a2320', 5, 5), (g.fillStyle = '#4b4a48'), g.fillRect(122, 76, 200, 4); }],
    one: [240, 460, (g, w, h) => { slats(g, w, h, '#a5a39d', '#7c7a74'), throwUp(g, 6, 130, 130, 70, 2, '#3fae9c', '#3fae9c', 3), throwUp(g, 6, 225, w - 20, 60, 6, '#b5b3ae', '#17171a', 51), (g.fillStyle = '#2c2745'), g.fillRect(0, 305, w, 145), throwUp(g, 8, 318, w - 24, 110, 4, '#26243a', '#cfccda', 53); }],
    two: [240, 460, (g, w, h) => { slats(g, w, h, '#a5a39d', '#7c7a74'), throwUp(g, 8, 95, w - 22, 125, 4, '#8f2a30', '#4e1519', 61), (g.fillStyle = '#c0642c'), g.fillRect(0, 225, w, 225), throwUp(g, 8, 235, w - 22, 95, 5, '#7fb0d8', '#24406e', 67), throwUp(g, 8, 345, w - 22, 95, 4, '#6a4a9c', '#2c1c4a', 71); }],
    three: [240, 460, (g, w, h) => { slats(g, w, h, '#a5a39d', '#7c7a74'), scrawl(g, 40, 130, 130, 60, 7, '#3b3442', 73, 9), (g.fillStyle = '#4a3a5c'), g.fillRect(0, 225, w * 0.42, 215), (g.fillStyle = '#8f3040'), g.fillRect(w * 0.42, 225, w * 0.58, 215), scrawl(g, 10, 240, 90, 180, 8, '#cfc3cf', 79), scrawl(g, 115, 240, 112, 180, 9, '#e3c9c9', 83, 4); }],
    post: [70, 80, (g, w, h) => { ground(g, w, h, '#1f3f8f'), (g.fillStyle = '#e0b81c'), g.fillRect(0, 0, w, 14), (g.fillStyle = '#c9ccd4'), g.fillRect(14, 28, 42, 34); }],
  },
  street: [['clear', 'V', 6.3, 1.4, 1.5, 'tree'], ['clear', 'V', 13.8, 1.2, 1.5, 'tree'], ['mulberry', 'V', 4.3, 1.4, 0.9]],
};

const MAUVE = 0xa8958a;
const old = {
  name: 'marni-averof mauve', at: AT, seed: 4991, levels: 7, gf: 4.3, fh: 3.25, back: 1, first: 1, sun: true, paint: MAUVE, slab: [0.24, 0xb3a598], worn: 0.4,
  flats: { rail: 'bars', iron: 0x8d857c, cloth: 0x3c4a44 },
  ring: [[1.7, -31.9, 2], [11.1, -39.8, 2], [10, -41, 2], [13.8, -44.2, 0], [23.9, -32.3, 1], [10.8, -21.2, 0]],
  frames: { M: { wall: 4 } },
  storeys: { 4: [[3.1, 'flats'], [6.8, 'blind'], [11.7, 'flats'], [14.3, 'blind'], [17.17, 'flats']] },
  plain: [['M', 0, null, -0.8, 4.3, 0, 0x9c8b80, 0.4]],
  panes: [['M', 7.2, 8.8, 0, 2.6, 0.06, DOOR], ...[4.3, 7.55, 10.8, 14.05, 17.3].flatMap((y, k) => [['M', 3.6, 6.3, y + 0.03, y + 3.22, 0.04, WINDOW, 0, 1, k + 1], ['M', 11.75, 14.25, y + 0.03, y + 3.22, 0.04, WINDOW, 0, 1, k + 1]])],
  boxes: [['M', 0.05, 2.6, 2.45, 3.55, 0, 0.3, 0x77716c], ['M', 3.1, 14.3, 4.1, 4.32, 0, 1.15, 0xb3a598], ['M', 6.8, 7.15, -0.8, 2.95, 0, 0.1, 0xc9b79a], ['M', 8.85, 9.2, -0.8, 2.95, 0, 0.1, 0xc9b79a], ['M', 6.8, 9.2, 2.62, 2.95, 0, 0.11, 0xc9b79a], ['M', 13.35, 13.8, -0.8, 3.4, 0, 0.1, 0x3a3532], ['M', 9.7, 17, 3.1, 3.5, 0, 0.12, 0x24221f], ['M', 16.4, 17.1, 2.95, 3.6, 0.15, 0.5, 0xd8d6cf]],
  rails: [['M', 3.1, 14.3, 4.32, 0.95, 1.1, 'bars', 0xaaa096], ['M', 0.4, 7.6, -0.1, 0.95, 4.9, 'bars', 0x2c2c2b]],
  cloths: [['M', 9.6, 17, 4, 1.7, 0.6, 0x25423a], ['M', 2.7, 6.8, 4.05, 1.4, 0.4, 0x2c4a94]],
  boards: [['M', 0.05, 2.6, 2.45, 3.55, 0.34, 'symbol', 0.15], ['M', 0.2, 2.4, 0, 2.4, 0.06, 'steel'], ['M', 2.75, 6.6, 0, 3.6, 0.06, 'blue'], ['M', 9.9, 13.3, 0, 3.05, 0.06, 'wild'], ['M', 13.85, 16.9, 0, 3.05, 0.06, 'dim']],
  pictures: {
    symbol: [300, 130, (g, w, h) => { ground(g, w, h, '#77716c'), (g.fillStyle = '#b5402c'), g.fillRect(0, 88, w, 42), g.fillRect(0, 0, w, 5), says(g, 'adSymbol', w * 0.6, 48, 190, 'slab', 42, '#e4dfd8', 500), (g.strokeStyle = '#d2452f'), (g.lineWidth = 6), g.beginPath(), g.arc(46, 48, 17, 0, 5), g.stroke(), (g.fillStyle = '#e8d2c8'), g.fillRect(12, 104, 270, 3), g.fillRect(12, 114, 230, 3); }],
    steel: [180, 200, (g, w, h) => { slats(g, w, h, '#5f5a57', '#45413f'), (g.fillStyle = '#8c8580'), g.fillRect(w * 0.62, 0, 8, h), scrawl(g, w * 0.68, 60, 48, 70, 5, '#1c1a1a', 91); }],
    blue: [380, 355, (g, w, h) => { ground(g, w, h, '#5b6c9c'), (g.fillStyle = '#8c9ac0'); for (let k = 0; k < 6; k++) g.fillRect(8 + 61 * k, 8, 55, 40); g.save(), g.translate(26, 58), slats(g, w - 70, h - 58, '#6d7aa0', '#4d5880'), g.restore(), (g.fillStyle = '#5a2c34'), g.fillRect(40, 105, 280, 90), throwUp(g, 50, 112, 260, 74, 5, '#d8d2cc', '#1b181a', 97), (g.fillStyle = '#4b4448'), g.fillRect(40, 205, 280, 150), throwUp(g, 50, 215, 260, 110, 6, '#8a7f80', '#221d1f', 101); }],
    wild: [340, 305, (g, w, h) => { slats(g, w, h, '#aeb0a4', '#83867c'), (g.fillStyle = '#2f7a4d'), g.fillRect(6, 80, w - 12, 150), throwUp(g, 14, 92, w - 34, 120, 5, '#3a8f5c', '#173a26', 103), scrawl(g, 40, 22, 260, 44, 10, '#28282a', 107, 4), (g.fillStyle = '#e2dfd8'), g.fillRect(220, 176, 46, 38), (g.fillStyle = '#26262a'), g.fillRect(0, 240, w, 65); }],
    dim: [300, 300, (g, w, h) => { slats(g, w, h, '#9a9d94', '#73766e'), (g.fillStyle = '#4b5f5c'), g.fillRect(10, 90, w - 20, 140), scrawl(g, 20, 100, 250, 110, 9, '#23302f', 109, 8), (g.fillStyle = '#26262a'), g.fillRect(0, 240, w, 60); }],
  },
  street: [['clear', 'M', 7.5, 5.3, 1.6, 'tree'], ['clear', 'M', 16.9, 5.9, 1.6, 'tree'], ['mulberry', 'M', 3.8, 4.1, 1], ['mulberry', 'M', 9.6, 4.4, 1.1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '16_21': { 13784: block, 18905: black, 18903: balcony, 18906: office }, '16_20': { 4991: old } };
