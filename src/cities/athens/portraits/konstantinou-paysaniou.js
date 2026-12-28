// Βασιλέως Κωνσταντίνου with Παυσανίου and Πλατεία Σκουζέ, measured on panoramas of 2022 (Mapillary 1027219014654461, 414187870695218, 744152620235882, 621361199309600, 3306497582965763, 5554877037856697,
// 183493190753662, 185394160606019, 540372960952300, 119347020720107, 3195151757405771). Hardly a shop at this crossing: low flats with their shutters down, and paint on the walls.
import { DOOR, WINDOW, ground } from './draw.js';

const AT = [730, 391], BLIND = 1;
const range = (n) => Array.from({ length: n }, (_, k) => k), dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
/** Paint out of cans, that says nothing: fat shapes with a dark edge, thin strokes over them. */
const sprayed = (back, base, fills, edge, seed, n) => (g, w, h) => {
  const r = dice(seed); ground(g, w, h, back), (g.fillStyle = base), g.fillRect(0, h * 0.74, w, h * 0.26), (g.lineJoin = g.lineCap = 'round');
  for (let k = 0; k < n; k++) {
    const x = w * ((k + 0.5) / n), a = (w / n) * 0.62, y = h * (0.45 + 0.12 * r()), b = h * (0.26 + 0.12 * r());
    g.beginPath(), g.moveTo(x - a, y + b); for (const [p, q] of [[-0.8, -0.7], [-0.1, -1], [0.3, -0.2], [0.9, -0.9], [1, 0.6], [0.2, 0.9], [-0.3, 0.3], [-1, 1]]) g.quadraticCurveTo(x + a * (p - 0.2 + 0.4 * r()), y + b * (q - 0.3 + 0.6 * r()), x + a * p, y + b * q);
    g.closePath(), (g.fillStyle = fills[k % fills.length]), g.fill(), (g.strokeStyle = edge), (g.lineWidth = 5), g.stroke();
  }
  for (let k = 0; k < n * 2; k++) { g.strokeStyle = k % 2 ? '#26262a' : '#e9e6de', g.lineWidth = 2; let x = w * r(), y = h * (0.12 + 0.6 * r()); g.beginPath(), g.moveTo(x, y); for (let q = 0; q < 4; q++) g.bezierCurveTo(x + 8, y - 16, x - 3, y + 14, (x += 13), (y += 8 * (r() - 0.5))); g.stroke(); }
};
/** A white window of plastic, two leaves, and curtains behind. */
const white = (g, w, h) => { ground(g, w, h, '#eceae4'); for (const x of [0.07, 0.53]) (g.fillStyle = '#4e5b60'), g.fillRect(w * x, h * 0.07, w * 0.4, h * 0.86), (g.fillStyle = 'rgba(226,228,222,.55)'), g.fillRect(w * (x + 0.05), h * 0.07, w * 0.22, h * 0.86); };
const shut = (g, w, h) => { ground(g, w, h, '#b9b1a1'); for (let y = 0; y < h; y += 6) (g.fillStyle = '#8f887a'), g.fillRect(0, y, w, 2); };
const row = (f, levels, floor, list, back = 0) => range(levels - 1 - back).flatMap((k) => list.map(([a, z, layer, n = 1]) => [f, a, z, floor(k), floor(k) + 3, 0.03, Array.isArray(layer) ? layer[k % layer.length] : layer, 0, n, k + 1]));

/* The house on the corner itself */
const CREAM = 0xf6eedb, SAND = 0xcdbf9f, one = (k) => 3.7 + 3.05 * k;
const corner = {
  name: 'konstantinou-paysaniou corner', at: AT, seed: 22817, levels: 7, gf: 3.7, fh: 3.05, back: 0, first: 1, paint: CREAM, slab: [0.22, 0xd6c9a6], worn: { K: 0.2, Q: 0.2 },
  flats: { rail: 'bars', iron: 0xc9c7bf, cloth: false },
  ring: [[8.8, 8.5, 1], [15.2, 18, 1], [-0.1, 31.2, 0], [-7.8, 22.6, 1]],
  frames: { Q: { wall: 0 }, K: { wall: 3 } },
  // the plain ends are cut into more parts than one sees: which balconies the game glazes in goes by the number of the part, and here none is
  storeys: { 0: [[3.5, 'flats', { deep: 1.1 }], [6, 'blind'], [10.2, 'flats', { deep: 1.1 }], [10.6, 'blind'], [10.9, 'blind'], [11.2, 'blind'], [11.45, 'blind']], 3: [[4.3, 'blind'], [11, 'flats', { deep: 1.5 }], [17.7, 'flats', { deep: 1.5 }], [21.78, 'blind']], 1: [[20.21, 'flats']] },
  plain: [['K', 0, null, -0.8, 3.7, 0, SAND], ['Q', 0, null, -0.8, 3.7, 0, 0xc9bda3], ['K', 0, 12.4, -0.8, 1.1, 0.02, 0xd8d4c8], ['K', 15.6, 21.78, -0.8, 1.1, 0.02, 0xd8d4c8]],
  panes: [...row('K', 7, one, [[0.6, 3.8, [WINDOW, WINDOW, BLIND, WINDOW]], [18.2, 21.4, [BLIND, WINDOW, WINDOW]]]), ...row('Q', 7, one, [[3.8, 5.9, [WINDOW, WINDOW, BLIND]]])],
  boxes: [
    ...range(7).map((k) => ['K', 0, 21.78, one(k) - 0.1, one(k) - 0.02, 0, 0.05, 0xf0ece0]), ...range(7).map((k) => ['Q', 0, 11.45, one(k) - 0.1, one(k) - 0.02, 0, 0.05, 0xf0ece0]),
    // the door, dark marble on either side of it
    ['K', 12.4, 12.95, -0.7, 3.5, 0, 0.2, 0x4a4c49], ['K', 15.2, 15.75, -0.7, 3.5, 0, 0.2, 0x4a4c49],
    ['K', 1.8, 3.3, 1.75, 1.85, 0, 0.12, 0xe9e6dd], ['K', 16.1, 16.75, 2.4, 2.95, 0, 0.35, 0xdedcd4], ['K', 18.6, 19.2, 2.45, 2.95, 0, 0.35, 0xdedcd4],
    ['K', 5.8, 7, 0.35, 0.75, 0, 0.05, 0x55534c], ['K', 17.6, 18.3, 0.3, 0.8, 0, 0.05, 0x55534c],
    // cloth tied along the railing
    ['K', 13.2, 17.5, one(0) + 0.05, one(0) + 0.95, 1.54, 1.58, 0x2a3350],
  ],
  cloths: [['K', 12.6, 17.2, one(0) + 2.8, 1.6, 1.5, 0x323a52], ['K', 18.7, 20.9, one(0) + 2.6, 0.9, 0.7, 0x232a3d]], sun: true,
  rails: [['K', 0, null, 22, 0.9, 0.35, 'bars', 0xd5d3cb], ['Q', 0, null, 22, 0.9, 0.35, 'bars', 0xd5d3cb], ['K', 3.2, 20.2, -0.1, 0.95, 3.5, 'bars', 0x34382f]],
  sweeps: [{ path: [['Q', 0], ['Q'], ['K', null]], col: 0xeee9db, profile: [[0, 21.7], [0.55, 21.8], [0.55, 22], [0, 22]] }],
  // the map has the bushes of the middle strip in the lanes
  street: [['clear', 'K', 7, 3, 3, 'tree'], ['clear', 'K', 13, 3, 3, 'tree'], ['clear', 'K', 16, 10.5, 4, 'tree'], ['clear', 'K', 21, 10.5, 4, 'tree'], ['clear', 'K', -17, 11.5, 3, 'tree'], ['clear', 'K', -10, 11.5, 3.5, 'tree'], ['mulberry', 'K', 5.8, 2.7, 0.7], ['mulberry', 'K', 11.2, 2.7, 0.7], ['mulberry', 'K', 16.5, 2.7, 0.5], ['lamp', 'K', 8, 2.9]],
  boards: [['K', 0.1, 1.7, 0.3, 1.75, 0.06, 'face'], ['K', 3.5, 9.2, 0.35, 2.3, 0.06, 'mural'], ['K', 15.8, 20.6, 0.35, 1.75, 0.06, 'red'], ['Q', 5.6, 9.3, 0.2, 1.7, 0.05, 'violet'], ['K', 1.85, 3.25, 1.85, 3.1, 0.06, 'white'], ['K', 9.5, 10.7, 1.85, 3.1, 0.06, 'white'], ['K', 17.2, 18.2, 1.9, 3.1, 0.06, 'white'],
    ['Q', 9.1, 10.6, 1.85, 3, 0.06, 'white'], ['Q', 1.6, 3.4, 1.85, 3.1, 0.05, 'shut'], ['Q', 5.6, 6.6, 1.85, 3.1, 0.05, 'shut'], ['K', 12.95, 15.2, 0, 3.45, 0.06, 'door', 0.12]],
  pictures: {
    face: [150, 136, (g, w, h) => { ground(g, w, h, '#d3cab4'); for (const [x, y, r, c] of [[0.35, 0.35, 34, '#e8ecec'], [0.68, 0.45, 38, '#8fb9cc'], [0.42, 0.72, 34, '#dfe6e6']]) (g.fillStyle = c), (g.strokeStyle = '#1d2630'), (g.lineWidth = 6), g.beginPath(), g.arc(w * x, h * y, r, 0, 7), g.fill(), g.stroke(); (g.fillStyle = '#1d2630'); for (const [x, y] of [[0.3, 0.33], [0.42, 0.33], [0.62, 0.45], [0.76, 0.45]]) g.beginPath(), g.arc(w * x, h * y, 6, 0, 7), g.fill(); }],
    mural: [560, 192, sprayed('#cdbf9f', '#d8d4c8', ['#3f9f96', '#e9d23c', '#3f9f96', '#c8472f', '#efe9da', '#e9d23c', '#a83a3a'], '#2a2624', 13, 7)], red: [440, 128, sprayed('#cdbf9f', '#d8d4c8', ['#b8453c', '#a63a36', '#c25a4a'], '#7fa9b8', 29, 6)], violet: [360, 146, sprayed('#c9bda3', '#b9ae97', ['#8d7f8e', '#7c6e80'], '#2c2038', 41, 4)],
    white: [120, 108, white], shut: [110, 90, shut],
    door: [200, 306, (g, w, h) => { ground(g, w, h, '#33291a'); const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#7a6a4a'), f.addColorStop(1, '#40382a'), (g.fillStyle = f), g.fillRect(0, 0, w, h), (g.strokeStyle = '#d9a328'), (g.lineWidth = 11); for (const [x, y, a, b] of [[0.03, 0.02, 0.94, 0.26], [0.03, 0.29, 0.42, 0.7], [0.47, 0.29, 0.5, 0.7]]) g.strokeRect(w * x, h * y, w * a, h * b); g.fillStyle = '#e8b83a', g.fillRect(w * 0.52, h * 0.6, 7, h * 0.13); }],
  },
};

/* White above, red behind the balconies, turquoise below */
const PALE = 0xf6f6f8, TURQUOISE = 0x7fb6c0, two = (k) => 3.9 + 3.1 * k;
const turquoise = {
  name: 'konstantinou-paysaniou turquoise', at: AT, seed: 22821, levels: 7, gf: 3.9, fh: 3.1, back: 0, first: 1, paint: PALE, slab: [0.35, 0xf1f1ee],
  flats: { rail: 'bars', iron: 0xecebe6, cloth: 0x2a5f57, stripes: false },
  ring: [[-15.7, 44.5, 0], [-23.4, 35.7, 1], [-7.8, 22.6, 0], [-0.1, 31.2, 1]],
  frames: { T: { wall: 1 } },
  storeys: { 1: [[4.2, 'blind'], [10.6, 'flats', { deep: 1.5, tint: 0xb00008 }], [17, 'flats', { deep: 1.5, tint: 0xb00008 }], [20.37, 'blind']] },
  plain: [['T', 0, null, 1.1, 3.9, 0, TURQUOISE], ['T', 0, null, -0.8, 1.1, 0, 0x99968d]],
  panes: [...row('T', 7, two, [[1.2, 4.1, [WINDOW, BLIND, WINDOW, WINDOW]], [17.2, 20.2, [BLIND, WINDOW]]])],
  boxes: [
    ['T', 12.7, 14.7, -0.4, 3.45, 0, 0.05, 0x1d1c1b], ['T', 12.4, 12.7, -0.6, 3.7, 0, 0.18, TURQUOISE], ['T', 14.7, 15, -0.6, 3.7, 0, 0.18, TURQUOISE],
    ...[[2, 3.3], [5.5, 6.9], [9.2, 10.6], [16.2, 17.6]].flatMap(([a, z]) => [['T', a - 0.08, z + 0.08, 1.42, 1.5, 0, 0.12, 0xeef0ee], ['T', a - 0.08, z + 0.08, 3.3, 3.4, 0, 0.08, 0xeef0ee]]),
    // coolers and cabinets on the pavement
    ['T', 0.9, 1.8, 0.25, 0.95, 0.05, 0.42, 0xe4e3de], ['T', 3.9, 4.8, 0.25, 0.95, 0.05, 0.42, 0xe4e3de], ['T', 15.2, 16, 0.4, 1, 0.05, 0.42, 0xe4e3de], ['T', -0.9, 0, -0.1, 1.3, 0.3, 0.75, 0x2f4a3c], ['T', 0.05, 0.75, -0.1, 1.45, 0.3, 0.7, 0xd9d8d0],
    // the frame of beams over the last terrace
    ['T', 0, 20.37, 22.2, 22.45, 1.6, 1.8, 0xf1f1ee], ...range(11).map((k) => ['T', 0.1 + k * 2, 0.22 + k * 2, 22.2, 22.42, 0, 1.6, 0xf1f1ee]),
  ],
  cloths: [['T', 4.6, 13, two(5) + 2.7, 1.3, 0.7, 0x1d6a5e]], sun: true,
  rails: [['T', 1, 20.3, -0.1, 0.95, 3.5, 'bars', 0x34382f]],
  street: [['clear', 'T', 14.8, 3, 3, 'tree'], ...[0, 5, 10, 15, 20, 24].map((u) => ['clear', 'T', u, 10.5, 4, 'tree']), ['mulberry', 'T', 11.8, 2.8, 0.85], ['mulberry', 'T', 15.8, 2.8, 0.45], ['lamp', 'T', 0.6, 2.9], ['lamp', 'T', 19.6, 2.9]],
  boards: [...[[2, 3.3], [5.5, 6.9], [9.2, 10.6], [16.2, 17.6]].map(([a, z]) => ['T', a, z, 1.5, 3.3, 0.05, 'green', 0.15]), ['T', 5, 12.4, -0.4, 1.12, 0.03, 'stones'], ['T', 15, 20.3, -0.4, 1.12, 0.03, 'stones'], ['T', 13, 13.8, 0.05, 3.2, 0.07, 'leaf']],
  pictures: {
    green: [130, 170, (g, w, h) => { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#4fc48b'), f.addColorStop(1, '#2f9d6e'), ground(g, w, h, '#2c2a28'), (g.fillStyle = f), g.fillRect(7, 6, w - 14, h - 10), (g.fillStyle = '#28615a'); for (let k = 0; k < 5; k++) g.fillRect(w * (0.32 + 0.03 * k), h * (0.26 + 0.05 * k), w * (0.34 - 0.03 * k), 5); g.fillRect(w * 0.38, h * 0.62, w * 0.24, 3), (g.strokeStyle = '#28615a'), (g.lineWidth = 3), g.strokeRect(w * 0.3, h * 0.2, w * 0.4, h * 0.36); }],
    stones: [500, 110, (g, w, h) => { const r = dice(19); ground(g, w, h, '#6f6d68'); for (let y = 0; y < h; y += 18) for (let x = -20 * r(); x < w; ) { const l = 18 + 34 * r(); (g.fillStyle = ['#a5a199', '#8d8b86', '#b7b1a4', '#7f8288'][Math.floor(4 * r())]), g.fillRect(x, y, l - 2, 16), (x += l); } }],
    leaf: [80, 250, (g, w, h) => { ground(g, w, h, '#2b2320'), (g.strokeStyle = '#4b3c33'), (g.lineWidth = 5), g.strokeRect(6, 6, w - 12, h - 12), (g.fillStyle = '#c9c4b8'), g.fillRect(w * 0.12, h * 0.52, 5, h * 0.12); }],
  },
};

/* Beyond the trees of the square, with blue awnings */
const north = {
  name: 'konstantinou-paysaniou blue', at: AT, seed: 2844, levels: 7, gf: 4.6, fh: 3.05, back: 0, first: 2, paint: 0xf8f6ee, slab: [0.24, 0xe4e1d7],
  flats: { rail: 'bars', iron: 0xdcdbd4, cloth: 0x3c66a0, stripes: false },
  ring: [[34.2, 29.2, 1], [25.8, 15.6, 1], [35.4, 7.5, 0], [42.3, 15.8, 2], [40.1, 18.2, 2], [43.4, 22.1, 0]],
  frames: { E: { wall: 0 }, N: { wall: 1 } },
  storeys: { 0: [[1.2, 'blind'], [6.4, 'flats', { deep: 1.2 }], [8, 'blind'], [9.8, 'blind'], [15.98, 'flats', { deep: 1.2 }]], 1: [[0.9, 'blind'], [6, 'flats', { deep: 1.3 }], [11.4, 'flats', { deep: 1.3 }], [12.56, 'blind']] },
  plain: [['N', 0, null, -0.8, 3.7, 0, 0xc9c0ab], ['N', 0, null, 3.7, 4.6, 0.02, 0x85868a], ['E', 0, null, -0.8, 3.7, 0, 0xc9c0ab], ['E', 0, null, 3.7, 4.6, 0.02, 0x85868a]],
  panes: [...row('E', 7, (k) => 4.6 + 3.05 * k, [[6.5, 9.7, [WINDOW, BLIND, WINDOW]]]), ['N', 4.6, 6.6, 0, 2.8, 0.04, DOOR]],
  boxes: [['N', -0.02, 12.56, 22.7, 23, 0, 0.6, 0xefece2], ['E', 0, 15.98, 22.7, 23, 0, 0.6, 0xefece2], ...[4, 7, 11.2].map((u) => ['N', u, u + 0.45, -0.7, 3.7, 0, 0.2, 0xb5ab95]), ['E', 7.4, 8.8, 2.6, 3.5, 0, 0.06, 0xb9b8b0]],
  cloths: [['N', 1.2, 11.2, 4.6 + 3.05 * 5 - 0.35, 1.7, 1.45, 0x4f79ae], ['N', 1.2, 11.2, 4.6 + 3.05 * 3 - 0.35, 1.2, 0.3, 0x2f5583], ['E', 6.6, 9.6, 4.6 + 3.05 * 4 - 0.3, 0.9, 1.2, 0x6d86a8]], sun: true,
  rails: [['N', 0, null, 23, 0.9, 0.4, 'bars', 0xd9d8d2]],
  street: [['plane', 'N', 1, 15.2, 1.2], ['mulberry', 'N', 2, 6.8, 1], ['mulberry', 'N', 8.5, 6.8, 1], ['mulberry', 'N', 4, 13, 1]],
  boards: [['N', 1.2, 3.2, 1.2, 3, 0.05, 'low'], ['N', 8, 10.4, 1.2, 3, 0.05, 'low'], ['E', 1.8, 3.4, 1.8, 3.2, 0.05, 'low'], ['E', 11, 13.4, 1.4, 3, 0.05, 'low']],
  pictures: { low: [140, 120, shut] },
};

/* The peach-coloured one across Βασιλέως Κωνσταντίνου, with white tubes before its balconies */
const PEACH = 0xdcc09a, four = (k) => 5.2 + 3.05 * k;
const peach = {
  name: 'konstantinou-paysaniou peach', at: AT, seed: 7826, levels: 7, gf: 5.2, fh: 3.05, back: 0, first: 1, paint: PEACH, slab: [0.3, 0xdfc6a2], worn: 0.2,
  flats: { rail: 'bars', iron: 0xd3d2cc, cloth: 0xc9c4b6, stripes: false },
  ring: [[-48.9, -13.8, 1], [-39.8, -22, 1], [-23.7, -7.2, 1], [-34.3, 2.2, 0]],
  frames: { H: { wall: 1 }, J: { wall: 2 } },
  storeys: { 1: [[7, 'blind'], [11.5, 'flats', { deep: 1.2 }], [16, 'flats', { deep: 1.2 }], [21.87, 'blind']], 2: [[1.4, 'blind'], [5.4, 'flats', { deep: 1.2 }], [9.4, 'flats', { deep: 1.2 }], [14.17, 'blind']] },
  plain: [['H', 0, null, -0.8, 5.2, 0, PEACH], ['J', 0, null, -0.8, 5.2, 0, PEACH]],
  panes: [...row('J', 7, four, [[10.2, 13.2, [WINDOW, WINDOW, BLIND]]]), ...row('H', 7, four, [[4, 7, WINDOW], [16.2, 19, [BLIND, WINDOW]]])],
  boxes: [
    // solid lower halves of the balconies, and the tubes that hold their awnings
    ...range(6).flatMap((k) => [['J', 1.4, 9.4, four(k) - 0.3, four(k) + 0.4, 1.2, 1.28, PEACH], ['H', 7, 16, four(k) - 0.3, four(k) + 0.4, 1.2, 1.28, PEACH], ['J', 9.6, 13.6, four(k) - 0.06, four(k), 0, 0.04, 0xb59b78], ['H', 3.8, 7, four(k) - 0.06, four(k), 0, 0.04, 0xb59b78]]),
    ...[1.45, 5.4, 9.35].map((u) => ['J', u - 0.03, u + 0.03, 5.2, 23.2, 1.29, 1.35, 0xecebe5]), ...[7.05, 11.5, 15.95].map((u) => ['H', u - 0.03, u + 0.03, 5.2, 23.2, 1.29, 1.35, 0xecebe5]),
    ['J', 13.7, 13.95, 0, 23.5, 0, 0.12, 0xf0ede4], ['H', 3.4, 3.65, 0, 23.5, 0, 0.12, 0xf0ede4], ['H', 19, 19.25, 0, 23.5, 0, 0.12, 0xf0ede4],
    ['J', 1.4, 9.4, 23.2, 23.9, 0, 1.4, 0xd9cdb6], ['H', 7, 16, 23.2, 23.9, 0, 1.4, 0xd9cdb6], ['J', 9.1, 9.9, 3.75, 4.3, 0, 0.35, 0xdedcd4],
  ],
  sweeps: [{ path: [['J', 0], ['J'], ['H', null]], col: 0xcfc3ae, profile: [[0, 23.45], [0.9, 23.55], [0.9, 23.7], [0, 23.7]] }],
  cloths: [['J', 0, 5, 1.95, 0.7, 0.35, 0xdfe0dc], ['J', 1.5, 5.35, four(5) + 2.75, 0.25, 1.6, 0xb5b0a6, 1.05], ['J', 5.45, 9.3, four(5) + 2.75, 0.25, 1.6, 0xb5b0a6, 1.05], ['H', 7.1, 11.4, four(2) + 2.75, 0.25, 1.6, 0xd5d0c4, 1.05]], sun: true,
  rails: [['J', 0, 5.5, -0.1, 1, 1.3, 'bars', 0xc6c8c2], ['J', 7.8, 12.5, -0.1, 1, 1.3, 'bars', 0xc6c8c2], ['H', 0.5, 11.5, -0.1, 0.95, 3.3, 'bars', 0x34382f]],
  street: [['clear', 'H', 3.2, 11.2, 1.5, 'tree'], ['clear', 'H', 11.6, 9.8, 1.5, 'tree'], ['clear', 'H', 20, 8.5, 1.5, 'tree'], ['clear', 'J', -3.5, 8.5, 1.5, 'tree'], ['clear', 'J', 16.9, 6.6, 1.5, 'tree'],
    ['orange', 'H', 2.4, 2.6, 1.1], ['orange', 'H', 7.7, 2.6, 1.1], ['orange', 'H', 12.9, 2.6, 1.2], ['mulberry', 'H', 18.6, 2.8, 1.4], ['mulberry', 'J', 5.5, 3.3, 0.95], ['mulberry', 'J', -1.1, 3.3, 0.95]],
  boards: [['J', 10.2, 12.1, 2.3, 3.8, 0.05, 'white'], ['J', 0.6, 2.6, 2.3, 3.8, 0.05, 'white'], ['J', 5.4, 7.3, 2.3, 3.8, 0.05, 'white'], ['J', 0.1, 7.75, -0.1, 1.5, 0.05, 'low', 0.1], ['J', 10.1, 12.1, -0.1, 0.75, 0.05, 'white'], ['J', 12.3, 13.6, 1.1, 3.6, 0.05, 'tags'], ['H', 4.6, 6.2, 2.4, 3.9, 0.05, 'shut'], ['H', 8.2, 10, 2.4, 3.9, 0.05, 'shut'], ['H', 12.6, 14.4, 2.4, 3.9, 0.05, 'shut'], ['H', 0.5, 3.2, 0.1, 1.9, 0.05, 'black']],
  pictures: {
    // a shop half under the pavement: its red boards cannot be read
    low: [690, 146, (g, w, h) => { const m = w / 7.65; ground(g, w, h, '#d9d6cc'); for (const [u, a] of [[0.9, 0.95], [1.95, 0.9]]) (g.fillStyle = '#2b2f31'), g.fillRect(m * u, h * 0.24, m * a, h * 0.76); (g.fillStyle = '#c3262a'), g.fillRect(m * 2, h * 0.4, m * 0.85, h * 0.42);
      (g.fillStyle = '#eeeeea'), g.fillRect(m * 3.1, h * 0.36, m * 0.95, h * 0.5), (g.fillStyle = '#3a3d3e'), g.beginPath(), g.arc(m * 3.72, h * 0.6, h * 0.17, 0, 7), g.fill();
      (g.fillStyle = '#292625'), g.fillRect(m * 5.3, 0, m * 2.35, h), (g.fillStyle = '#c3202a'), g.fillRect(m * 5.4, h * 0.04, m * 2.2, h * 0.27), (g.fillStyle = '#d8b27a'), g.fillRect(m * 6.25, h * 0.31, m * 0.35, h * 0.69), (g.fillStyle = '#f0dcd6'); for (let k = 0; k < 9; k++) g.fillRect(m * (5.55 + 0.2 * k + (k > 4 ? 0.12 : 0)), h * 0.14, m * 0.13, h * 0.07); }],
    tags: [130, 250, (g, w, h) => { ground(g, w, h, '#dcc09a'); const r = dice(5); (g.fillStyle = '#c4b59a'), g.beginPath(), g.ellipse(w * 0.35, h * 0.85, 26, 34, 0, 0, 7), g.fill(), (g.lineWidth = 4), (g.lineCap = 'round'); for (let k = 0; k < 9; k++) { g.strokeStyle = k < 5 ? '#a8403c' : '#3c3a3a'; const x = w * (k < 5 ? 0.62 : 0.2 + 0.1 * (k - 5)), y = h * (k < 5 ? 0.08 + 0.08 * k : k < 7 ? 0.25 : 0.68); g.beginPath(), g.moveTo(x, y), g.lineTo(x + 14 * r(), y + 14), g.lineTo(x + 18, y + 4 * r()), g.lineTo(x + 30, y + 13 * r()), g.stroke(); }
      (g.fillStyle = '#28418c'), g.fillRect(w * 0.36, h * 0.44, 40, 20), (g.fillStyle = '#dfe4ee'), g.fillRect(w * 0.36 + 5, h * 0.44 + 5, 30, 3), g.fillRect(w * 0.36 + 5, h * 0.44 + 12, 30, 3); }],
    white: [120, 108, white], shut: [110, 90, shut],
    // a stencilled mask and strokes round it
    black: [280, 186, (g, w, h) => { ground(g, w, h, '#dcc09a'); const r = dice(77); g.lineCap = 'round', (g.strokeStyle = '#1d1c1c'); (g.fillStyle = '#1d1c1c'), g.beginPath(), g.ellipse(w * 0.24, h * 0.45, 38, 52, 0, 0, 7), g.fill(), (g.fillStyle = '#e8e4da'), g.beginPath(), g.ellipse(w * 0.24, h * 0.48, 26, 34, 0, 0, 7), g.fill(), (g.fillStyle = '#1d1c1c'), g.fillRect(w * 0.16, h * 0.4, 18, 8), g.fillRect(w * 0.26, h * 0.4, 18, 8), (g.fillStyle = '#5f9db8'), g.fillRect(w * 0.18, h * 0.54, 32, 14);
      g.lineWidth = 4; for (let k = 0; k < 4; k++) { let x = w * (0.45 + 0.13 * k), y = h * (0.4 + 0.3 * r()); g.beginPath(), g.moveTo(x, y); for (let q = 0; q < 4; q++) g.bezierCurveTo(x + 14, y - 24, x - 6, y + 22, (x += 12), (y += 12 * (r() - 0.4))); g.stroke(); } }] },
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '20_28': { 22817: corner, 22821: turquoise, 7826: peach }, '21_28': { 2844: north } };
