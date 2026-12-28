// Συγγρού, the blue mirror block of the bank. Mapillary 666527121089318, 5102574329837385, 354999123266122, 1196535701179103, 521395006036695 (February and March 2022), 632968281611945 (August 2022).
// The map has a plain box. The photographs, crossed from two places each, put the north-east front 1.4 m further in, and show terraces going down to the south-east:
// so the ring is the tall part only, the terraces are boxes beside it, and the frames W0, W1 and W2 run on along the whole block. The boxes are halved in depth because
// the test wants the middle of each within 20 m of a corner of the ring.
import { BIG, DOOR, OFFICE, ground, plate } from './draw.js';

const AT = [-1140, 1685];
const GF = 9.6, FH = 3.5, LOW = GF + 2 * FH, TOP = GF + 5 * FH;
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

/** A piece of the mirror wall. Sky and roofs are laid out in metres of the whole front, so that they run on from piece to piece. */
const mirror = (u0, u1, y0, y1, seed, high, low, ppm = 15) => [Math.round((u1 - u0) * ppm), Math.round((y1 - y0) * ppm), (g, w, h) => {
  const X = (u) => ((u - u0) / (u1 - u0)) * w, Y = (y) => h - ((y - y0) / (y1 - y0)) * h, r = dice(seed);
  const f = g.createLinearGradient(0, Y(27), 0, Y(6)); f.addColorStop(0, high), f.addColorStop(1, low), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  for (let k = 0; k < 16; k++) {
    const x = X(46 * r()), y = Y(9 + 17 * r()), a = ppm * (3 + 5 * r()), c = g.createRadialGradient(0, 0, 0, 0, 0, a);
    c.addColorStop(0, k % 3 ? 'rgba(214,224,240,.42)' : 'rgba(40,62,112,.4)'), c.addColorStop(1, 'rgba(120,140,180,0)');
    g.save(), g.translate(x, y), g.scale(1.6, 0.7), (g.fillStyle = c), g.fillRect(-a, -a, 2 * a, 2 * a), g.restore();
  }
  for (let u = -1; u < 46;) { const a = 3 + 5 * r(), t = 5.5 + 4 * r(); (g.fillStyle = ['#34405a', '#464e5e', '#2b374c'][Math.floor(r() * 3)]), g.fillRect(X(u), Y(t), a * ppm, h + 999); (g.fillStyle = 'rgba(18,26,40,.55)'); for (let y = t - 1.2; y > 2.5; y -= 1.6) g.fillRect(X(u + 0.4), Y(y), (a - 0.8) * ppm, 0.6 * ppm); u += a; }
  (g.fillStyle = 'rgba(20,28,40,.5)'), g.fillRect(0, Y(3.2), w, h);
  (g.fillStyle = 'rgba(186,194,212,.42)');
  for (let u = Math.ceil(u0 / 1.35) * 1.35; u < u1; u += 1.35) g.fillRect(Math.round(X(u)), 0, 1.3, h);
  for (let y = Math.ceil(y0 / 1.17) * 1.17; y < y1; y += 1.17) g.fillRect(0, Math.round(Y(y)), w, 1.3);
  for (let k = 0; k < 5; k++) { const u = 1.35 * Math.floor(3 + 28 * r()), y = 1.17 * Math.floor(10 + 9 * r()); (g.fillStyle = '#131a26'), g.fillRect(X(u), Y(y), 1.35 * ppm, 0.45 * ppm); }
}];

const YELLOW = '#f2ab12', NAVY = '#23356f';
const sign = plate(230, 130, YELLOW, [['ΤΡΑΠΕΖΑ ΠΕΙΡΑΙΩΣ', 0.24, 'plain', 25, NAVY]]);
const mark = ([w, h, draw]) => [w, h, (g) => { draw(g); (g.fillStyle = NAVY), g.fillRect(w * 0.4, h * 0.46, w * 0.2, h * 0.36); (g.strokeStyle = YELLOW), (g.lineWidth = 3); for (let k = 0; k < 3; k++) g.beginPath(), g.moveTo(w * 0.42, h * (0.55 + 0.09 * k)), g.lineTo(w * 0.58, h * (0.6 + 0.09 * k)), g.stroke(); }];
function bank(g, w, h) {
  const m = w / 6.9, Y = (y) => h - y * m; ground(g, w, h, '#5d666c');
  (g.fillStyle = '#e4e4e0'), g.fillRect(0, Y(3.75), w, 1.05 * m), (g.fillStyle = YELLOW), g.fillRect(0, Y(3.6), w, 0.28 * m);
  for (const [u, a] of [[0.15, 1.35], [1.65, 1], [2.7, 1], [3.75, 1]]) (g.fillStyle = '#7d8587'), g.fillRect(u * m, Y(2.6), a * m, 2.6 * m), (g.fillStyle = '#20282c'), g.fillRect((u + 0.1) * m, Y(2.45), (a - 0.2) * m, 2.2 * m), (g.fillStyle = 'rgba(190,205,210,.2)'), g.fillRect((u + 0.2) * m, Y(2.4), 0.22 * m, 2.1 * m);
  (g.fillStyle = '#e9e9e4'), g.fillRect(2 * m, Y(1.7), 0.25 * m, 0.35 * m), g.fillRect(3 * m, Y(1.75), 0.25 * m, 0.35 * m);
  (g.fillStyle = YELLOW), g.fillRect(5.2 * m, Y(2.75), 1.4 * m, 2.75 * m), (g.fillStyle = '#2a3038'), g.fillRect(5.5 * m, Y(1.9), 0.8 * m, 0.95 * m), (g.fillStyle = '#7fb4cf'), g.fillRect(5.62 * m, Y(1.8), 0.5 * m, 0.38 * m);
}
function poster(g, w, h) { ground(g, w, h, '#dcdedc'); (g.fillStyle = '#4bb0bd'), g.fillRect(w * 0.08, h * 0.12, w * 0.4, h * 0.76), (g.fillStyle = '#e79a3a'), g.fillRect(w * 0.08, h * 0.6, w * 0.4, h * 0.16), (g.fillStyle = '#f0f2f0'), g.fillRect(w * 0.14, h * 0.24, w * 0.24, h * 0.08); }

const GLASS = 0x5f789f, DARK = 0x1d2430, BLUE = 0x4a5f78, DEEP = 0x2d3854, ROSE = 0xcfae9f, GREY = 0x9ca2ad, CONCRETE = 0xb5afa5, WOOD = 0xa69c8a;
const E = ['#4468ac', '#8ea6d2'], P = ['#66799b', '#a3afc4'];
/** Blue steel lamp posts, the mark of this block on every side of it. */
const posts = [['W0', 12, 5.7], ['W0', 20.3, 5.7], ['W0', 28.4, 5.7], ['W3', 5, 8.6], ['W3', 13.1, 8.6], ['W3', 21, 8.6], ['W3', 29, 8.6], ['W2', 14.7, 6], ['W2', 22.7, 6], ['W2', 31.2, 6]];

const blue = {
  name: 'syngrou-h5 mirror', at: AT, seed: 1873, levels: 6, gf: GF, fh: FH, back: 0, first: 9, paint: GLASS, slab: [0.1, GLASS],
  ring: [[10.4, -10.1, 1], [28.94, 8.44, 1], [3.34, 33.74, 1], [-15.1, 15.2, 1]],
  frames: {
    W0: { wall: 0, from: [-17.2, 0], to: [26.2, 0] }, W1: { wall: 1, from: [0, 17.2], to: [36, 17.2] }, W2: { wall: 2, from: [0, 0], to: [43.35, 0] }, W3: { wall: 3 },
    B0: { wall: 0, from: [-17.2, -4], to: [26.2, -4] }, G0: { wall: 0, from: [0, -2], to: [24.2, -2] }, side0: { wall: 0, from: [0, -4], to: [0, -2] }, end0: { wall: 0, from: [-17.2, 0], to: [-17.2, -4] },
    B3: { wall: 3, from: [0, -4], to: [35.9, -4] }, G3: { wall: 3, from: [2, -2], to: [18, -2] }, bank: { wall: 3, from: [19.3, -1.5], to: [26.2, -1.5] },
    B2: { wall: 2, from: [0, -4], to: [9, -4] }, side2: { wall: 2, from: [9, -4], to: [9, 0] },
  },
  storeys: { 0: [[26.22, 'blind']], 1: [[36, 'blind']], 2: [[26.15, 'blind']], 3: [[35.9, 'blind']] },
  plain: [
    ['W1', 0, null, -0.8, GF, 0, GLASS], ['W2', 9, null, -0.8, GF, 0, GLASS],
    ['B0', 0, null, -0.8, GF, 0, DARK], ['B3', 0, null, -0.8, GF, 0, DARK], ['B2', 0, null, -0.8, GF, 0, DARK],
    ['G0', 0, null, -0.8, 8, 0, 0x46536a], ['G3', 0, null, -0.8, 8, 0, 0x46536a], ['side0', 0, null, -0.8, 8, 0, 0x46536a], ['end0', 0, null, -0.8, GF, 0, DARK], ['side2', 0, null, -0.8, GF, 0, 0x46536a], ['bank', 0, null, -0.8, GF, 0, 0x5d666c],
  ],
  floors: [
    ['W0', [[0, 0], [17.2, 0], [17.2, -4], [0, -4]], 4, false, 0x4a4f58], ['W0', [[17.2, 0], [43.4, 0], [43.4, -4.05], [17.2, -4.05]], GF - 0.03, false, 0x3a404b],
    ['W3', [[4, 0], [35.9, 0], [35.9, -4.05], [4, -4.05]], GF - 0.03, false, 0x3a404b], ['W2', [[0, 0], [9, 0], [9, -4], [0, -4]], 6, false, 0x3a404b],
  ],
  panes: [['G0', 18.3, 21.9, 0, 2.7, 0.08, DOOR, 0, 2], ['G3', 8.6, 10.8, 0, 2.7, 0.08, DOOR, 0, 2], ['B0', 1, 16.5, 0.1, 3.6, 0.05, BIG, OFFICE, 8]],
  boxes: [
    ...[[0, 3.7, LOW], [3.7, 7.7, LOW + FH], [7.7, 17.2, LOW + 2 * FH]].flatMap(([a, z, y]) => [['W0', a, z, GF, y, -18, 0, GLASS], ['W0', a, z, GF, y, -36, -18, GLASS]]),
    ['W0', 0, 17.2, 4, GF, -0.3, 0, GLASS], ['W2', 0, 9, 6, GF, -0.3, 0, GLASS], ['W0', 16.9, 17.2, 4, GF, -4, -0.3, DARK],
    ['W0', 34.7, 39.9, 3.1, 5.4, -2, 0.9, CONCRETE], ['W0', 34.7, 35.3, -0.8, 3.1, -2, 0.9, CONCRETE], ['W0', 39.3, 39.9, -0.8, 3.1, -2, 0.9, CONCRETE], ['W0', 34.3, 34.68, -0.4, 0.9, 0.9, 5, CONCRETE], ['W0', 39.92, 40.3, -0.4, 0.9, 0.9, 5, CONCRETE],
    ['W3', 18, 19.3, -0.8, GF - 0.05, -4, 0.5, GREY], ['W3', 26.2, 27.7, -0.8, GF - 0.05, -4, 0.5, GREY], ['W3', 19.3, 26.2, 4.75, 4.87, -1.5, 1.4, 0x9db4b6], ['W3', 18, 27.7, -0.4, 0.12, 0.5, 1.6, 0x9a968d],
    ['G3', 8.35, 8.6, 0, 2.95, 0, 0.3, DEEP], ['G3', 10.8, 11.05, 0, 2.95, 0, 0.3, DEEP], ['G3', 8.35, 11.05, 2.7, 2.95, 0, 0.32, DEEP],
    ['W3', 0.6, 2, -0.4, 2.8, 0.6, 1.8, DEEP], ...[1.9, 2.2, 2.5].map((y) => ['W3', 0.5, 2.1, y, y + 0.12, 0.5, 1.9, 0x1f2840]),
    ...[17.5, 22, 26.5, 31].map((u) => ['W0', u, u + 0.2, -0.4, 3.1, 3.4, 3.6, WOOD]), ['W0', 17, 31.7, 3.1, 3.3, 3.4, 3.6, WOOD], ['W0', 17, 31.7, 3.1, 3.3, 0.6, 0.8, WOOD], ...[17.5, 22, 26.5, 31].map((u) => ['W0', u, u + 0.2, 3.3, 3.45, 0.4, 3.9, WOOD]), ['W0', 22.4, 26.3, 3, 3.05, 0.8, 3.3, 0xcbb9a0],
    ...posts.flatMap(([f, u, o]) => [[f, u - 0.35, u - 0.08, -0.3, 3.1, o - 0.2, o + 0.2, BLUE], [f, u + 0.08, u + 0.35, -0.3, 2.85, o - 0.2, o + 0.2, BLUE], [f, u - 0.08, u + 0.08, -0.3, 2.7, o - 0.06, o + 0.06, DEEP]]),
  ],
  rounds: [
    ['W0', 3.3, -2.3, 0.5, -0.8, 4, ROSE], ['W0', 10.8, -2.3, 0.5, -0.8, 4, ROSE], ['W0', 41.9, -1.2, 0.6, -0.8, GF - 0.05, ROSE], ['W3', 33, -1.6, 0.55, -0.8, GF - 0.05, ROSE], ['W0', 24, -2.8, 0.4, 7.9, GF - 0.05, ROSE], ['W0', 32, -2.8, 0.4, 7.9, GF - 0.05, ROSE],
    ...[4.7, 6.1, 7.6].map((u) => ['W3', u, 3.5, 0.07, -0.3, 13, 0x25282e]),
    ...posts.flatMap(([f, u, o]) => [[f, u - 0.62, o, 0.24, 2.35, 2.5, 0xc9ced0], [f, u + 0.62, o, 0.24, 2.35, 2.5, 0xc9ced0]]),
  ],
  hedges: [['W0', 0.3, 28.8, 5, 1.7], ['W3', 3, 8.2, 2.2, 1]],
  boards: [
    ['W0', 17.2, 43.4, GF, TOP, 0.04, 'syngrou-h5 e1'], ['W0', 7.7, 17.2, 4, LOW + 2 * FH, 0.04, 'syngrou-h5 e2'], ['W0', 3.7, 7.7, 4, LOW + FH, 0.04, 'syngrou-h5 e3'], ['W0', 0, 3.7, 4, LOW, 0.04, 'syngrou-h5 e4'],
    ['W2', 0, 9, 6, TOP, 0.04, 'syngrou-h5 s1'], ['W2', 9, 26.15, 0, TOP, 0.04, 'syngrou-h5 s2'], ['W2', 26.15, 35.65, 0, LOW + 2 * FH, 0.04, 'syngrou-h5 s3'], ['W2', 35.65, 39.65, 0, LOW + FH, 0.04, 'syngrou-h5 s4'], ['W2', 39.65, 43.35, 0, LOW, 0.04, 'syngrou-h5 s5'],
    ['W3', 0, 35.9, GF, TOP, 0.04, 'syngrou-h5 n1'], ['W1', 0, 36, 0, LOW, 0.04, 'syngrou-h5 r1'],
    ['G0', 0, 24.2, 0, 8, 0.04, 'syngrou-h5 g0'], ['G3', 0, 16, 0, 8, 0.04, 'syngrou-h5 g3'],
    ['bank', 0, 6.9, 0.12, 4.7, 0.05, 'syngrou-h5 bank', 0.25], ['bank', 2.3, 4.6, 3.05, 4.35, 0.25, 'syngrou-h5 sign', 0.5], ['W0', 36.3, 38.6, 3.6, 4.9, 0.95, 'syngrou-h5 sign', 0.4],
    ['B3', 28.6, 32, 0.4, 2.9, 0.06, 'syngrou-h5 poster'],
  ],
  pictures: {
    'syngrou-h5 e1': mirror(17.2, 43.4, GF, TOP, 11, ...E), 'syngrou-h5 e2': mirror(7.7, 17.2, 4, LOW + 2 * FH, 11, ...E), 'syngrou-h5 e3': mirror(3.7, 7.7, 4, LOW + FH, 11, ...E), 'syngrou-h5 e4': mirror(0, 3.7, 4, LOW, 11, ...E),
    'syngrou-h5 s1': mirror(0, 9, 6, TOP, 23, ...P), 'syngrou-h5 s2': mirror(9, 26.15, 0, TOP, 23, ...P), 'syngrou-h5 s3': mirror(26.15, 35.65, 0, LOW + 2 * FH, 23, ...P), 'syngrou-h5 s4': mirror(35.65, 39.65, 0, LOW + FH, 23, ...P), 'syngrou-h5 s5': mirror(39.65, 43.35, 0, LOW, 23, ...P),
    'syngrou-h5 n1': mirror(0, 35.9, GF, TOP, 37, ...P), 'syngrou-h5 r1': mirror(0, 36, 0, LOW, 41, ...P, 9),
    'syngrou-h5 g0': mirror(17.2, 41.4, 0, 8, 11, ...E), 'syngrou-h5 g3': mirror(2, 18, 0, 8, 37, ...P),
    'syngrou-h5 bank': [518, 344, bank], 'syngrou-h5 sign': mark(sign), 'syngrou-h5 poster': [170, 125, poster],
  },
  glows: [['bank', 3.4, 1.4, 3, 2.6, 2.2, 0.5]],
  street: [
    ['clear', 'W0', -4.7, 3.5, 1.5, 'tree'], ['clear', 'W2', 37.9, 6.7, 1.5, 'tree'], ['clear', 'W2', 45.4, 6.9, 1.5, 'tree'], ['clear', 'W3', 14.8, 8.3, 1.5, 'tree'], ['clear', 'W3', 22.3, 8.4, 1.5, 'tree'], ['clear', 'W3', 29.8, 8.5, 1.5, 'tree'],
    ['pine', 'W0', 1.5, 1.6, 0.7], ['mulberry', 'W0', 33, 5.6, 0.8], ['bush', 'W0', 41.6, 2.6, 1], ['bush', 'W0', 32.6, 1.8, 0.8],
    ['plane', 'W3', 3.6, 6.5, 0.8], ['plane', 'W3', 16.4, 6.2, 0.9], ['mulberry', 'W3', 25.1, 4.6, 1], ['bush', 'W3', 6.6, 1.2, 1.1], ['mulberry', 'W3', 33, 3.6, 0.9],
    ['plane', 'W2', 18.3, 5.5, 0.8], ['plane', 'W2', 27.5, 5.5, 0.9], ['thicket', 'W2', 6, 2.2, 1.2], ['thicket', 'W2', 29, 2, 0.5], ['thicket', 'W2', 34, 2, 0.5],
  ],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '13_33': { 1873: blue } };
