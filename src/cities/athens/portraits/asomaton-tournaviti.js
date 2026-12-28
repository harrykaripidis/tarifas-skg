// Αγίων Ασωμάτων with Τουρναβίτη in Ψυρρή. Measured on Mapillary 3518661515018809, 3088252331471600, 823419698770272, 298427712539696, 940146860422678 and 663791512229006 (June 2023),
// and on 5134883526592489, 325730236328071, 565996028094328, 1078217546065599 and 1111341629425781 (April 2022) for the fronts that people and cars hide later.
// The hotel's ring stands a metre inside the map's, because the map has the edge of its balconies; the baths reach 1.3 m further to the crossing than the map says.
import { BIG, DOOR, OFFICE, SHOP, SMALL, ground, plate, says } from './draw.js';

const AT = [-1249, -332];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const poly = (g, col, pts) => { (g.fillStyle = col), g.beginPath(); pts.forEach(([x, y], k) => (k ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(), g.fill(); };

/** An old two-leaved window: the pane of the game leaves too much wall round itself for these. */
const sash = (g, w, h) => { ground(g, w, h, '#d9d6cc'); for (const x of [0.09, 0.53]) for (const [y, t] of [[0.04, 0.24], [0.32, 0.31], [0.66, 0.3]]) { const f = g.createLinearGradient(0, h * y, w, h * (y + t)); f.addColorStop(0, '#5a6a74'), f.addColorStop(1, '#262d33'), (g.fillStyle = f), g.fillRect(w * x, h * y, w * 0.38, h * t); } };

const PINK = 0xb3968e, SNOW = 0xe9e8e4, MILK = 0xe3e8e6, PIER = 0xa3948b;
const level = [0, 1, 2, 3].map((k) => 4.2 + 3.1 * k);
const letters = (g, w, h) => { ground(g, w, h, '#d9dbd9'); [...'HOTEL JASON INN'].forEach((c, k) => says(g, c, w / 2, h * ((k + 0.5) / 15), w * 0.86, 'plain', h / 16, '#1d1f22', 800)); };
const hotel = {
  name: 'asomaton-tournaviti hotel', at: AT, seed: 27624, levels: 4, gf: 4.2, fh: 3.1, back: 0, first: 1, paint: PINK, slab: [0.2, SNOW],
  ring: [[-4.63, -24.1, 2], [25.5, -39, 2], [27, -35.3, 2], [23, -33.1, 2], [24.7, -29.4, 2], [17.2, -25.8, 2], [20.5, -19.1, 0], [17.7, -11.7, 0], [15.9, -11.3, 0], [15.4, -4.6, 1], [4.96, -7.55, 1]],
  frames: { T: { wall: 9 }, S: { wall: 10 }, A: { wall: 10, from: [0, -3], to: [16.5, -3] }, B: { wall: 9, from: [0.21, -3.99], to: [4.4, 0] }, end: { wall: 10, from: [0, 0], to: [0, -3] }, sign: { wall: 10, from: [0.3, 2], to: [0.3, 1.1] } },
  storeys: { 9: [[10.85, 'blind']], 10: [[19.13, 'blind']] },
  plain: [['A', 0, null, -0.8, 4.2, 0, 0x9a857d], ['B', 0, null, -0.8, 4.2, 0, PINK], ['T', 4.4, null, -0.8, 4.2, 0, PINK], ['end', 0, null, -0.8, 4.2, 0, 0xd8d5ce]],
  panes: [
    ...[0, 1, 2].flatMap((k) => [...[1, 4.1, 7.2, 10.3, 13.4, 16.5].map((u) => ['S', u, u + 1.7, level[k] + 0.1, level[k] + 2.35, 0.04, SHOP, OFFICE, 2, k + 1]), ...[0.8, 4.1, 7.4].map((u) => ['T', u, u + 1.7, level[k] + 0.1, level[k] + 2.35, 0.04, SHOP, OFFICE, 2, k + 1])]),
    ['A', 4.4, 5.8, -0.55, 2.7, 0.05, DOOR], ['A', 7.1, 9.6, -0.55, 2.8, 0.05, BIG, OFFICE, 2], ['A', 11, 13.4, -0.55, 2.7, 0.05, BIG, OFFICE], ['A', 14.1, 16.2, 0.8, 2.1, 0.05, SHOP, OFFICE, 2],
    ['B', 1.1, 2.6, 0.8, 2.1, 0.05, SHOP, OFFICE], ['B', 4.1, 4.6, 0.7, 1.9, 0.05, SHOP, OFFICE], ['T', 5.9, 8.2, 1.2, 2.5, 0.05, SHOP, OFFICE, 2],
  ],
  boxes: [
    ...level.flatMap((y) => [['S', -0.1, 19.54, y - 0.3, y + 0.35, 0, 1, SNOW], ['T', -0.41, 10.95, y - 0.31, y + 0.34, 0, 1.01, SNOW]]),
    ...[0, 1, 2].flatMap((k) => [...[0.2, 3.3, 6.4, 9.5, 12.6, 15.7].map((u) => ['S', u, u + 0.2, level[k] + 0.35, level[k] + 2.1, 0, 0.8, SNOW]), ...[3.2, 6.6, 10.1].map((u) => ['T', u, u + 0.2, level[k] + 0.35, level[k] + 2.1, 0, 0.8, SNOW]), ['S', 0, 19.1, level[k] + 2.4, level[k] + 2.55, 0, 0.06, SNOW], ['T', 0, 10.8, level[k] + 2.4, level[k] + 2.55, 0, 0.06, SNOW]]),
    ...[0.6, 6.9, 12.7, 18.2].map((u) => ['S', u, u + 0.75, -0.8, 3.9, 0.1, 0.85, PIER]),
    ['T', 4.4, 10.85, -0.8, 0.12, 0, 0.03, SNOW], ['A', 9.9, 10.9, -0.8, 4.1, 0, 0.12, 0xd8d5ce], ['A', 10.05, 10.35, 0.6, 1.1, 0.12, 0.35, 0xd9a21e],
    // what is left of an old house between the hotel and Τουρναβίτη: the map has it inside the hotel
    ['T', 11, 13, -0.8, 3.7, -4, -0.2, 0x9a958b], ['T', 11, 13, 3.7, 7.5, -4, -0.15, 0xdcd8cd], ['T', 10.95, 13.1, 7.5, 7.75, -4, 0.15, 0x9d5a43], ['T', 11.3, 11.9, 4.7, 6.3, -0.15, -0.08, 0xb9925a], ['T', 12.2, 12.8, 4.7, 6.3, -0.15, -0.08, 0xb9925a],
  ],
  floors: [['S', [[0, 0], [19.13, 0], [22.28, -3.07], [16.5, -3.05], [0, -3.05]], 4.15, false, 0xc9c5be]],
  rails: level.flatMap((y) => [['S', -0.1, 19.54, y + 0.35, 0.9, 0.96, 'glass', MILK], ['T', -0.41, 10.95, y + 0.34, 0.9, 0.97, 'glass', MILK]]).concat([['S', 13, 13.9, -0.6, 0.8, 3.8, 'bars', 0x3a2a28], ['S', 17.4, 18.3, -0.6, 0.8, 3.8, 'bars', 0x3a2a28]]),
  boards: [['sign', 0.08, 0.82, 4.8, 13.2, 0, 'letters', 0.12]],
  pictures: { letters: [60, 660, letters] },
  glows: [['S', 11.5, -1.2, 3.2, 4, 2, 1.1]],
  street: [['clear', 'S', 9, 5, 2.2, 'pole'], ['clear', 'S', 4.8, 2.6, 2, 'tree'], ['clear', 'S', 12.3, 2.6, 2, 'tree'], ['clear', 'S', -2.7, 2.4, 2, 'tree'], // single bushes and no hedge: the pavement lies 0.6 m below the hotel's zero, and only what stands in the street follows it
    ...[2.2, 3.3, 4.4, 5.5, 14.3, 15.4, 16.5, 17.5].map((u) => ['bush', 'S', u, 0.6, 1]), ['bush', 'T', 2, 0.6, 1],
    ['bollard', 'T', 1.3, 1.9], ['bollard', 'T', 4.9, 1.7], ['bollard', 'T', 7.8, 1.5], ['bollard', 'T', 10.2, 1.4]],
};

/** The dazzle pattern of the old wheel factory: grey zigzags over white, some of them scribbled. holes: [from, to, foot, kind] in metres */
const dazzle = (from, wide, holes, seed) => (g, w, h) => {
  const m = w / wide, X = (u) => (u - from) * m, Y = (y) => h - y * m, r = dice(seed); ground(g, w, h, '#dedddb');
  const strip = (u, y, a, b, t, col) => poly(g, col, [[X(u), Y(y)], [X(u + a), Y(y + b)], [X(u + a), Y(y + b - t)], [X(u), Y(y - t)]]);
  for (let k = -1; k < 9; k++) {
    const u = k * 2.7 + 0.2; strip(u, 2.2, 1.35, 1, 0.75, '#8b8b8a'), strip(u + 1.35, 3.2, 1.35, -1, 0.75, '#77787a');
    strip(u + 0.2, 3.9, 1.1, -1, 1.15, '#3d3f42'), strip(u + 1.3, 2.9, 1, 1.2, 1.15, '#4a4c4f'), strip(u + 0.9, 5.4, 0.9, -0.7, 0.9, k % 2 ? '#3d3f42' : '#8b8b8a'), strip(u - 0.4, 1.3, 1.2, -0.6, 0.6, '#515356');
  }
  (g.strokeStyle = 'rgba(235,235,232,.55)'), (g.lineWidth = 1); g.beginPath(); for (let k = 0; k < wide * 60; k++) { const x = w * r(), y = Y(1.4 + 1.9 * r()); g.moveTo(x, y), g.lineTo(x + 4, y - 3); } g.stroke();
  (g.fillStyle = '#c8c5bd'), g.fillRect(0, Y(0.35), w, h);
  for (const [a, b, foot, kind] of holes) {
    const x = X(a), v = (b - a) * m;
    (g.fillStyle = '#c9c6ba'), g.fillRect(x - 2, Y(5.5), v + 4, Y(foot) - Y(5.5)), (g.fillStyle = '#2b3036'), g.fillRect(x + 2, Y(5.42), v - 4, 0.62 * m);
    (g.fillStyle = '#d6d6d0'); for (let q = x + 5; q < x + v - 3; q += 7) g.fillRect(q, Y(5.42), 1.5, 0.62 * m);
    if (kind === 'door') { (g.fillStyle = '#14171a'), g.fillRect(x, Y(5.5), v, 5.3 * m), (g.fillStyle = '#4d3a2c'), g.fillRect(x, Y(5.5), v, 0.9 * m), (g.fillStyle = '#c9c6ba'), g.fillRect(x, Y(3.6), v, 2), g.fillRect(x, Y(2.2), v, 2), (g.fillStyle = '#2c5f9e'), g.fillRect(x + v * 0.2, Y(2.8), v * 0.12, m); continue; }
    (g.fillStyle = '#8f908c'), g.fillRect(x + 3, Y(4.15), v - 6, (4.15 - foot) * m - 2), (g.fillStyle = '#74766f'); for (let y = Y(4.1); y < Y(foot) - 3; y += 5) g.fillRect(x + 3, y, v - 6, 1.6);
    (g.fillStyle = '#c9c6ba'), g.fillRect(x, Y(3.35), v, 3), g.fillRect(x + v / 2 - 1.5, Y(3.35), 3, (3.35 - foot) * m);
  }
};
const HOLES = [[1.3, 2.65, 1.4], [3.5, 5, 0.4], [6.2, 7.7, 0.4], [8.8, 10.35, 0.2, 'door'], [11.5, 13.05, 0.4], [14.5, 16, 0.4], [16.9, 18.4, 0.4]];
const LEMON = 0xf0e294, WOOD = 0x7d4a30, IRON = 0x5a4334;
const shutters = (f, a, b, y0, y1) => [[f, a - 0.42, a, y0, y1, 0, 0.09, WOOD], [f, b, b + 0.42, y0, y1, 0, 0.09, WOOD]];
const upstairs = [[1.6, 2.4], [3.8, 4.6], [6.6, 7.4], [9.3, 10.2], [12.1, 12.9], [15.3, 16.2], [17.7, 18.6]];
const wheels = {
  name: 'asomaton-tournaviti wheels', at: AT, seed: 6614, levels: 2, gf: 5.55, fh: 7, back: 0, first: 3, paint: LEMON, slab: [0.2, LEMON],
  ring: [[21.4, 20.7, 1], [10.7, 3.5, 1], [12.3, -0.6, 1], [18.2, 0.7, 0], [27.9, 16.9, 0]],
  frames: { W: { wall: 0 }, C: { wall: 1 }, L: { wall: 2 } },
  storeys: { 0: [[20.26, 'blind']], 1: [[4.4, 'blind']], 2: [[6.04, 'blind']] },
  plain: [['W', 0, null, -0.8, 5.55, 0, 0xd3d2cf], ['C', 0, null, -0.8, 5.55, 0, 0xd3d2cf], ['L', 0, null, -0.8, 5.55, 0, 0xc9c8c4]],
  panes: [],
  boxes: [
    ...upstairs.flatMap(([a, b], k) => shutters('W', a, b, k === 3 ? 7.95 : 8.1, 10.3)), ...shutters('C', 1.4, 2.3, 7.95, 10.3),
    ['W', -0.5, 20.4, 12.3, 12.6, 0, 0.6, 0xe6d98c], ['C', 0, 4.9, 12.31, 12.59, 0, 0.59, 0xe6d98c], ['L', 0, 6, 12.31, 12.59, 0, 0.4, 0xe6d98c], ['W', 5, 5.4, 5.55, 12.3, 0, 0.06, LEMON], ['W', 14.8, 15.2, 5.55, 12.3, 0, 0.06, LEMON],
    ...Array.from({ length: 12 }, (_, k) => ['W', 5 + 0.42 * k, 15.2 - 0.42 * k, 12.6 + 0.2 * k, 12.8 + 0.2 * k, -0.5, 0.45, k % 12 ? LEMON : 0xe6d98c]),
    ['W', 7.9, 11.9, 7.7, 7.92, 0, 1, 0xd8d2c0], ['W', 8.2, 8.5, 7, 7.7, 0, 0.6, 0xd8d2c0], ['W', 11.3, 11.6, 7, 7.7, 0, 0.6, 0xd8d2c0],
    ['C', 0.2, 3.6, 7.7, 7.92, 0, 1, 0xd8d2c0], ['C', 0.5, 0.8, 7, 7.7, 0, 0.6, 0xd8d2c0], ['C', 3, 3.3, 7, 7.7, 0, 0.6, 0xd8d2c0], ['C', 3.85, 3.97, 0.2, 12.3, 0, 0.12, 0xc9c6b4],
    ['W', 19.3, 19.36, 6, 12, 0, 1, 0x2f3d63], ['W', 0.08, 0.14, 3.9, 5.2, 0.1, 0.95, 0x2f3d63],
  ],
  rails: [['W', 7.9, 11.9, 7.92, 1, 0.96, 'bars', IRON], ['C', 0.2, 3.6, 7.92, 1, 0.96, 'bars', IRON]],
  boards: [
    ...upstairs.map(([a, b], k) => ['W', a, b, k === 3 ? 7.95 : 8.1, 10.3, 0.05, 'sash']), ['C', 1.4, 2.3, 7.95, 10.3, 0.05, 'sash'],
    ['W', 0, 10.12, 0, 5.55, 0.05, 'left'], ['W', 10.12, 20.24, 0, 5.55, 0.05, 'right'], ['C', 0, 4.4, 0, 5.55, 0.05, 'corner'], ['L', 0.8, 5.2, 0, 5.55, 0.05, 'corner'],
    ['W', 0.85, 5.25, 4.25, 4.85, 0.14, 'factory'], ['W', 0.5, 0.95, 3.55, 3.95, 0.09, 'street'],
  ],
  pictures: {
    sash: [54, 140, sash], left: [590, 323, dazzle(0, 10.12, HOLES, 5)], right: [590, 323, dazzle(10.12, 10.12, HOLES, 9)], corner: [286, 361, dazzle(0, 4.4, [[1, 2.6, 0.4]], 13)],
    factory: plate(484, 66, '#eceae5', [['ΠΡΩΗΝ ΕΡΓΟΣΤΑΣΙΟΝ ΤΡΟΧΩΝ ΧΕΙΡΑΜΑΞΩΝ', 0.5, 'plain', 25, '#4a4d52']]), street: plate(54, 48, '#1f5aa0', [['ΤΟΥΡΝΑΒΙΤΗ', 0.35, 'plain', 10, '#ffffff'], ['TOURNAVITI', 0.7, 'plain', 9, '#ffffff']]),
  },
  street: [['clear', 'W', -1.3, 4, 1.8, 'tree'], ['clear', 'W', 6.3, 4.3, 1.8, 'tree'], ['clear', 'W', 13.9, 4.5, 1.8, 'tree'], ['clear', 'W', 21.3, 4.8, 1.8, 'tree'], ['scooter', 'W', 3.2, 2.2, 90]],
};

/** One bay of the baths, so that the joints of the plaster and the arch are of one piece. */
const bay = (g, w, h) => {
  const m = h / 5.5, Y = (y) => h - y * m, c = w / 2, a = 0.95 * m; ground(g, w, h, '#dac594');
  (g.fillStyle = 'rgba(120,96,58,.42)'); for (let y = 0.7; y < 5.4; y += 0.52) g.fillRect(0, Y(y), w, 1.6);
  (g.fillStyle = '#e0cc9e'), g.fillRect(c - a * 1.12, Y(3.9), a * 2.24, 3.9 * m);
  (g.fillStyle = '#efeadd'), g.fillRect(c - a * 1.2, Y(5.05), a * 2.4, 0.95 * m), g.fillRect(c - 0.16 * m, Y(5.3), 0.32 * m, 0.4 * m), (g.fillStyle = '#26282a'), g.fillRect(c - a, Y(4.82), a * 2, 0.62 * m);
  (g.strokeStyle = '#6d6a62'), (g.lineWidth = 1.5), g.beginPath(); for (let k = 0; k < 6; k++) g.moveTo(c - a + (k * a) / 3, Y(4.2)), g.lineTo(c - a + ((k + 1) * a) / 3, Y(4.82)), g.moveTo(c - a + (k * a) / 3, Y(4.82)), g.lineTo(c - a + ((k + 1) * a) / 3, Y(4.2)); g.stroke();
  const arch = (s, col) => { (g.fillStyle = col), g.beginPath(), g.moveTo(c - s, Y(0.1)), g.lineTo(c - s, Y(2.65)), g.arc(c, Y(2.65), s, Math.PI, 0), g.lineTo(c + s, Y(0.1)), g.fill(); };
  arch(a, '#22302f'), arch(a * 0.9, '#5f7173'); (g.strokeStyle = '#22302f'), (g.lineWidth = 0.07 * m), g.beginPath();
  for (const q of [0.25, 0.5, 0.75]) g.moveTo(c, Y(2.62)), g.lineTo(c - Math.cos(q * Math.PI) * a, Y(2.62) - Math.sin(q * Math.PI) * a); g.stroke();
  (g.fillStyle = '#22302f'), g.fillRect(c - a, Y(2.68), a * 2, 0.12 * m), g.fillRect(c - a, Y(0.6), a * 2, 0.5 * m), g.fillRect(c - 0.05 * m, Y(2.6), 0.1 * m, 2.5 * m);
};
/** What is stuck on the two leaves of a bay: pictures of their own, because all five bays differ and whole bays would cost four times as much. */
const stuck = (...kinds) => (g, w, h) => {
  ground(g, w, h, '#22302f'); const r = dice(23), v = w * 0.46;
  const dots = (x, n, size, cols) => { for (let q = 0; q < n; q++) (g.fillStyle = cols[q % cols.length]), g.beginPath(), g.arc(x + v * (0.1 + 0.8 * r()), h * (0.08 + 0.84 * r()), size * (0.5 + r()), 0, 7), g.fill(); };
  kinds.forEach((kind, k) => {
    const x = k ? w * 0.54 : 0;
    if (kind === 'name') (g.fillStyle = '#17191a'), g.fillRect(x, 0, v, h), ['ha', 'mm', 'am'].forEach((t, q) => says(g, t, x + v / 2, h * (0.4 + 0.22 * q), v * 0.9, 'plain', h * 0.25, '#f0eee8'));
    if (kind === 'domes') { (g.fillStyle = '#e6ddcb'), g.fillRect(x, 0, v, h), (g.fillStyle = '#b5543a'); for (let q = 0; q < 6; q++) g.beginPath(), g.arc(x + v * (0.2 + 0.3 * (q % 3)), h * (0.24 + 0.28 * (q > 2) + 0.08 * (q % 2)), v * 0.16, Math.PI, 0), g.fill(); (g.fillStyle = '#5b9aa8'), g.fillRect(x, h * 0.76, v, h * 0.1); }
    if (kind === 'tiles') { (g.fillStyle = '#d8b79a'), g.fillRect(x, 0, v, h), (g.strokeStyle = '#a5432f'), (g.lineWidth = 2.5); for (let q = 0; q < 8; q++) for (const t of [0.2, 0.1]) g.beginPath(), g.arc(x + v * (0.27 + 0.46 * (q % 2)), h * (0.13 + 0.25 * (q >> 1)), v * t, 0, 7), g.stroke(); }
    if (kind === 'red') (g.fillStyle = '#7b2a22'), g.fillRect(x, 0, v, h), (g.fillStyle = '#d6a63c'), g.beginPath(), g.arc(x + v / 2, h * 0.15, v * 0.27, 0, 7), g.fill(), (g.fillStyle = '#3f9db4'), g.fillRect(x, h * 0.34, v, h * 0.1), (g.fillStyle = '#b5322a'), g.fillRect(x, h * 0.44, v, h * 0.2), says(g, 'HAMAM', x + v / 2, h * 0.54, v * 0.94, 'plain', h * 0.13, '#f3ead6'), (g.fillStyle = '#e0a93b'), g.fillRect(x + v * 0.15, h * 0.78, v * 0.7, h * 0.12);
    if (kind === 'drops') (g.fillStyle = '#23424f'), g.fillRect(x, 0, v, h), dots(x, 34, v * 0.05, ['#a9cfdb', '#6d9fb0', '#dcecf0']);
    if (kind === 'vault') { const f = g.createRadialGradient(x + v / 2, h * 0.45, 2, x + v / 2, h * 0.45, h * 0.55); f.addColorStop(0, '#a9743f'), f.addColorStop(0.5, '#4b2f22'), f.addColorStop(1, '#17120f'), (g.fillStyle = f), g.fillRect(x, 0, v, h), dots(x, 9, v * 0.025, ['#ffdc9a']); }
    if (kind === 'etching') { (g.fillStyle = '#d6d7d2'), g.fillRect(x, 0, v, h), (g.fillStyle = '#33383a'), g.fillRect(x, h * 0.3, v, h * 0.08), g.fillRect(x, h * 0.62, v, h * 0.06); for (let q = 0; q < 5; q++) g.fillRect(x + v * (0.06 + 0.2 * q), h * 0.38, v * 0.07, h * 0.24), g.beginPath(), g.arc(x + v * (0.1 + 0.2 * q), h * 0.3, v * 0.09, Math.PI, 0), g.fill(); }
    if (kind === 'marble') (g.fillStyle = '#5d6a69'), g.fillRect(x, 0, v, h), (g.strokeStyle = '#c9cfca'), (g.lineWidth = v * 0.17), (g.lineCap = 'round'), g.beginPath(), g.moveTo(x + v * 0.65, h * 0.2), g.quadraticCurveTo(x + v * 0.2, h * 0.45, x + v * 0.5, h * 0.62), g.quadraticCurveTo(x + v * 0.8, h * 0.75, x + v * 0.35, h * 0.85), g.stroke();
    if (kind === 'pool') { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#8fc6dd'), f.addColorStop(0.5, '#2f7fb4'), f.addColorStop(1, '#14507f'), (g.fillStyle = f), g.fillRect(x, 0, v, h), (g.fillStyle = '#e6eef0'), g.fillRect(x + v * 0.1, h * 0.46, v * 0.5, h * 0.12); }
    if (kind === 'jars') { (g.fillStyle = '#dcc9a4'), g.fillRect(x, 0, v, h), (g.fillStyle = '#7a4a24'); for (const y of [0.24, 0.72]) g.beginPath(), g.ellipse(x + v / 2, h * y, v * 0.34, h * 0.17, 0, 0, 7), g.fill(); (g.fillStyle = '#c98d3d'); for (const y of [0.18, 0.66]) g.beginPath(), g.ellipse(x + v / 2, h * y, v * 0.27, h * 0.06, 0, 0, 7), g.fill(); }
  });
};
const CREAM = 0xf2dfb2, TRIM = 0xeae4d5, TILE = 0x8c4a38;
const above = (f, us) => us.map((c) => [f, c - 0.65, c + 0.65, 7.2, 9.85, 0.05, 'sash']);
const cap = (f, us) => us.flatMap((c) => [[f, c - 0.85, c - 0.65, 7.2, 9.85, 0, 0.08, TRIM], [f, c + 0.65, c + 0.85, 7.2, 9.85, 0, 0.08, TRIM], [f, c - 1, c + 1, 9.85, 10.1, 0, 0.22, TRIM], [f, c - 0.6, c + 0.6, 10.1, 10.3, 0, 0.16, TRIM], [f, c - 0.25, c + 0.25, 10.3, 10.48, 0, 0.14, TRIM]]);
const EAST = [1.6, 4.4, 7.2, 10, 12.8], NORTH = [2.1, 4.7, 7.3];
const metal = (g, w, h) => { ground(g, w, h, '#dac594'); ['ha', 'mm', 'am'].forEach((t, k) => says(g, t, w / 2, h * (0.2 + 0.3 * k), w * 0.92, 'plain', h * 0.36, '#6b665c')); };
const baths = (g, w, h) => { ground(g, w, h, '#e4e1d8'); [...'BATHS'].forEach((c, k) => says(g, c, w / 2, h * (0.12 + 0.19 * k), w * 0.8, 'plain', h * 0.17, '#2c3036', 800)); };
const hammam = {
  name: 'asomaton-tournaviti hammam', at: AT, seed: 15085, levels: 2, gf: 5.6, fh: 6.6, back: 0, first: 3, paint: CREAM, slab: [0.2, TRIM],
  ring: [[3, 19, 0], [-2.3, 22, 2], [-5.1, 17.1, 2], [-10.5, 20.1, 0], [-13.1, 15.6, 0], [-11.6, 14.7, 0], [-11, 12.9, 2], [-12.21, 11.27, 2], [-4.54, 5.67, 1]],
  frames: { E: { wall: 8 }, N: { wall: 7 }, G: { wall: 6 } },
  storeys: { 8: [[15.32, 'blind']], 7: [[9.49, 'blind']], 6: [[2.02, 'blind']] },
  plain: [['E', 0, null, -0.8, 5.6, 0, CREAM], ['N', 0, null, -0.8, 5.6, 0, CREAM], ['G', 0, null, -0.8, 5.6, 0, CREAM]],
  panes: [],
  boxes: [
    ...cap('E', EAST), ...cap('N', NORTH), ['E', 0, 15.3, 0, 0.35, 0, 0.07, 0xcbb88c], ['N', 0, 9.4, 0, 0.35, 0, 0.07, 0xcbb88c],
    ['E', 0, 15.7, 11.4, 11.75, 0, 0.25, TRIM], ['E', 0, 15.9, 11.75, 12.1, 0, 0.55, TRIM], ['E', 0, 16, 12.1, 12.35, 0, 0.75, TILE], ['N', -0.2, 9.5, 11.41, 11.74, 0, 0.24, TRIM], ['N', -0.4, 9.55, 11.76, 12.09, 0, 0.54, TRIM], ['N', -0.5, 9.6, 12.11, 12.34, 0, 0.74, TILE],
    ['E', 0, 15.9, 5.62, 5.67, 0, 1.2, 0x9a9c92], ['N', -0.6, 9.4, 5.61, 5.66, 0, 1.19, 0x9a9c92],
    ...[0.2, 3, 5.8, 8.6, 11.4, 14.2].flatMap((u) => [['E', u, u + 0.05, 5.54, 5.62, 0, 1.15, 0x26282a], ['E', u, u + 0.05, 5.2, 5.54, 0, 0.4, 0x26282a]]), ...[0.9, 3.4, 6, 8.7].flatMap((u) => [['N', u, u + 0.05, 5.54, 5.61, 0, 1.14, 0x26282a], ['N', u, u + 0.05, 5.2, 5.54, 0, 0.4, 0x26282a]]),
    ['E', 5.6, 8.8, 6.95, 7.18, 0, 1, TRIM], ['E', 5.9, 6.15, 6.3, 6.95, 0, 0.6, TRIM], ['E', 8.25, 8.5, 6.3, 6.95, 0, 0.6, TRIM], ['N', 3.1, 6.3, 6.95, 7.18, 0, 1, TRIM], ['N', 3.4, 3.65, 6.3, 6.95, 0, 0.6, TRIM], ['N', 5.75, 6, 6.3, 6.95, 0, 0.6, TRIM],
    ['N', 9.5, 9.95, -0.8, 2.7, -0.4, 0.05, TRIM], ['E', 0.02, 0.35, 3.9, 4.6, 0.4, 0.7, 0x26282a], ['N', 8.55, 8.85, 3.9, 4.6, 0.4, 0.7, 0x26282a],
  ],
  rails: [['E', 5.6, 8.8, 7.18, 1, 0.96, 'ornate', 0x26282a], ['N', 3.1, 6.3, 7.18, 1, 0.96, 'ornate', 0x26282a], ['N', 9.95, 10.7, 0, 2, -0.1, 'bars', 0x26282a]],
  boards: [
    ...above('E', EAST), ...above('N', NORTH),
    ...EAST.flatMap((c, k) => [['E', c - 1.4, c + 1.4, 0, 5.5, 0.05, 'bay'], ['E', c - 0.92, c + 0.92, 0.65, 2.5, 0.08, `stuck${k}`]]), ...[0.85, 3.45, 6.05].map((u) => ['N', u, u + 2.5, 0, 5.5, 0.05, 'bay']),
    ['E', 2.72, 3.28, 2.95, 4.95, 0.28, 'baths'], ['E', 11.12, 11.68, 2.95, 4.95, 0.28, 'baths'], ['N', 5.72, 6.24, 2.95, 4.95, 0.28, 'baths'], ['E', 14.3, 15.25, 2.7, 4.3, 0.12, 'metal'],
  ],
  pictures: { sash: [70, 140, sash], bay: [230, 462, bay], stuck0: [184, 185, stuck('name', 'domes')], stuck1: [184, 185, stuck('tiles', 'red')], stuck2: [184, 185, stuck('drops', 'vault')], stuck3: [184, 185, stuck('etching', 'marble')], stuck4: [184, 185, stuck('pool', 'jars')], baths: [56, 200, baths], metal: [95, 160, metal] },
  glows: [['E', 7.2, 1.2, 3.5, 4, 2, 0.9], ['N', 4.7, 1.2, 3.5, 3, 2, 0.9]],
  street: [
    ...[3.2, 10.7].flatMap((u) => [['clear', 'E', u, 3.1, 1.8, 'tree']]), ['bush', 'N', 3.4, 1.9, 1], ['bush', 'N', 5.2, 2, 1.1], ['planter', 'N', 8.4, 0.8], ['planter', 'N', 1, 0.8], ['bush', 'N', 9, 1.2, 0.7], ['cypress', 'N', 18, 0.6, 0.8],
  ],
};

const CLAY = 0xd3946f, SAND = 0xe3d3b0;
const verse = (g, w, h) => {
  const Y = (y) => h - (y / 4) * h; ground(g, w, h, '#e3d3b0'); (g.strokeStyle = '#c9b78f'), (g.lineWidth = 4), g.strokeRect(3, 3, w - 6, h * 0.24);
  says(g, 'Επιπλώσεις...', w / 2, h * 0.135, w * 0.84, 'brush', h * 0.2, '#3f544c'), (g.fillStyle = '#6d7f79'), g.fillRect(0, Y(3), w, Y(0) - Y(3));
  for (let k = 0; k < 4; k++) { const x = w * (0.02 + 0.245 * k), v = w * 0.225; (g.fillStyle = '#39443f'), g.fillRect(x, Y(2.9), v, h * 0.12); const f = g.createLinearGradient(x, Y(2.3), x + v, Y(0.2)); f.addColorStop(0, '#3b4646'), f.addColorStop(0.5, '#1d2423'), f.addColorStop(1, '#12171a'), (g.fillStyle = f), g.fillRect(x, Y(2.32), v, h * 0.5); }
  (g.fillStyle = '#6b4630'), g.fillRect(w * 0.06, Y(1), w * 0.12, h * 0.1), g.fillRect(w * 0.8, Y(1.1), w * 0.12, h * 0.12);
};
const entry = (g, w, h) => {
  ground(g, w, h, '#cf8a62'), (g.fillStyle = '#ece3cf'), g.fillRect(0, h * 0.24, w, h), g.beginPath(), g.ellipse(w / 2, h * 0.24, w * 0.36, h * 0.09, 0, Math.PI, 0), g.fill();
  (g.strokeStyle = '#5b4a35'), (g.lineWidth = 3), g.beginPath(), g.arc(w / 2, h * 0.09, h * 0.06, 0, 7), g.stroke(), says(g, 'ΕΠΙΠΛΑ', w / 2, h * 0.21, w * 0.5, 'slab', h * 0.05, '#4c4030');
  (g.fillStyle = '#6d7f79'), g.fillRect(w * 0.1, h * 0.28, w * 0.8, h * 0.72), (g.fillStyle = '#20282a'); for (const x of [0.14, 0.52]) g.fillRect(w * x, h * 0.31, w * 0.34, h * 0.6);
};
const lamp = (f, a, b) => [[f, a, b, 1.2, 3.1, 0, 0.09, SAND], [f, (a + b) / 2 - 0.1, (a + b) / 2 + 0.1, 2, 2.45, 0.09, 0.33, 0x26282a]];
const joints = (f, a, b) => [0.6, 1.05, 3.4, 3.85].map((y) => [f, a, b, y, y + 0.03, 0, 0.012, 0x9d6144]);
const furniture = {
  name: 'asomaton-tournaviti furniture', at: AT, seed: 16056, levels: 1, gf: 4.7, fh: 3, back: 0, first: 3, paint: SAND, slab: [0.2, SAND],
  storeys: {},
  ring: [[-13.1, -10.1, 1], [-8.3, -1.7, 2], [-15.1, 2.1, 0], [-19.9, -6.4, 2]],
  frames: { E: { wall: 0 }, S: { wall: 1 }, N: { wall: 3 } },
  plain: [['E', 0, null, -0.8, 4.7, 0, CLAY], ['S', 0, 6.95, -0.8, 4.7, 0, SAND], ['S', 6.95, null, -0.8, 4.7, 0, CLAY], ['N', 0, null, -0.8, 4.7, 0, SAND]],
  panes: [['S', 5.6, 6.75, 0, 2.7, 0.05, DOOR], ['S', 0.8, 1.6, 3, 4.1, 0.04, SHOP, SMALL]],
  boxes: [
    ['E', -0.25, 9.75, 4.2, 4.5, 0, 0.25, TRIM], ['E', -0.45, 9.75, 4.5, 4.85, 0, 0.5, 0x8a4b39], ['S', 0, 7.99, 4.21, 4.49, 0, 0.24, TRIM], ['S', 0, 8.2, 4.51, 4.84, 0, 0.49, 0x8a4b39],
    ...lamp('E', 0.3, 0.95), ...lamp('E', 5.75, 6.5), ...lamp('E', 9.05, 9.5), ...lamp('S', 7.05, 7.6), ...joints('E', 0, 1), ...joints('E', 5.62, 6.75), ...joints('S', 6.95, 7.78),
    ['S', 5.5, 6.85, 2.7, 3.15, 0, 0.06, 0x7f9198], ['S', 0, 6.9, 1.02, 1.08, 0, 0.03, 0xcbbb95],
  ],
  boards: [['E', 1.1, 5.55, 0.1, 4.1, 0.08, 'verse'], ['E', 6.75, 8.95, 0.1, 4.15, 0.06, 'entry']],
  pictures: { verse: [445, 400, verse], entry: [176, 324, entry] },
  glows: [['E', 3.3, 1.2, 3, 3, 2, 1]],
  street: [
    ['clear', 'E', 5.3, 2.7, 1.8, 'tree'], ['clear', 'E', 12.8, 2.7, 1.8, 'tree'], ['mulberry', 'E', 7.1, 2.6, 0.75], ['mulberry', 'E', 12.6, 2.6, 0.8], ['planter', 'S', 0.6, 1], ['planter', 'S', 2.6, 0.8], ['planter', 'S', 4.7, 0.8],
  ],
};

const BLUE = 0x3f7fae;
const blue = {
  name: 'asomaton-tournaviti blue', at: AT, seed: 16055, levels: 2, gf: 4, fh: 3.7, back: 0, first: 3, paint: 0xe6dcc3, slab: [0.2, TRIM],
  boards: [1.4, 4.3, 7.2].flatMap((c) => [['S', c - 0.45, c + 0.45, 1.5, 3, 0.05, 'sash'], ['S', c - 0.45, c + 0.45, 4.9, 6.5, 0.05, 'sash']]), pictures: { sash: [70, 120, sash] },
  ring: [[-27.1, -2.5, 2], [-19.9, -6.4, 0], [-15.1, 2.1, 2], [-22.6, 6, 0]],
  frames: { S: { wall: 2 }, N: { wall: 0 } },
  storeys: { 2: [[8.45, 'blind']], 0: [[8.19, 'blind']] },
  plain: [['S', 0, null, -0.8, 4, 0, 0xe6dcc3], ['N', 0, null, -0.8, 4, 0, 0xe6dcc3]],
  panes: [],
  boxes: [
    ...[1.4, 4.3, 7.2].flatMap((c) => [[1.5, 3], [4.9, 6.5]].flatMap(([a, b]) => [['S', c - 0.88, c - 0.45, a, b, 0, 0.09, BLUE], ['S', c + 0.45, c + 0.88, a, b, 0, 0.09, BLUE], ['S', c - 1, c + 1, b, b + 0.18, 0, 0.06, TRIM]])),
    ['S', 0, 8.45, 4, 4.12, 0, 0.06, TRIM], ['S', -0.1, 8.45, 7.35, 7.6, 0, 0.3, TRIM], ['S', -0.1, 8.45, 7.6, 7.85, 0, 0.5, 0x8a4b39],
  ],
};

export const PORTRAITS = { '12_25': { 15085: hammam, 16056: furniture, 16055: blue }, '13_25': { 27624: hotel, 6614: wheels } };
