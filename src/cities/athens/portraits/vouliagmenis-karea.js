// Βουλιαγμένης with Καρέα and Περραιβού. Measured on Mapillary 183613360750285, 1217663229022213, 452252853461255, 583352736624764, 599293638256053, 579579600303894, 1093383631614960 and 1431514193989357 (July 2022),
// and on 1313776985772294 and 309584731248755 (April 2022) for the brick back in the lane.
// The map has 7 and 8 storeys for houses that show 5 in the photos. All three on the avenue stand over an arcade, hence the inner frames A.
import { BIG, DOOR, OFFICE, CAFE, SMALL, ground, says } from './draw.js';

const AT = [-131, 1022];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const WHITE = 0xe2ddd2, BRICK = 0x7d5847, SAND = 0xb9ab96, PINK = 0xd9bdb3, DARK = 0x3a3b3d;

const blue = (rows, cols) => (g, w, h) => {
  const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#6fa3c4'), f.addColorStop(0.5, '#3f7396'), f.addColorStop(1, '#2b5470'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = 'rgba(225,238,245,.22)'), g.beginPath(), g.moveTo(w * 0.15, h), g.lineTo(w * 0.4, 0), g.lineTo(w * 0.62, 0), g.lineTo(w * 0.37, h), g.fill();
  g.fillStyle = '#2a2d31'; for (let k = 0; k <= rows; k++) g.fillRect(0, (h * k) / rows - 2, w, 4); for (let k = 0; k <= cols; k++) g.fillRect((w * k) / cols - 2, 0, 4, h);
};
function brick(g, w, h) {
  ground(g, w, h, '#c9a88c'); const r = dice(9);
  for (let y = 0, k = 0; y < h; y += 8, k++) for (let x = -(k % 2) * 13; x < w; x += 26) (g.fillStyle = ['#ad6c4c', '#b57452', '#a56446'][Math.floor(r() * 3)]), g.fillRect(x, y, 24.5, 6.6);
}
/** Fat letters that are none, as sprayers paint them. */
const fat = (g, x0, x1, y, high, n, fill, line, seed) => {
  const r = dice(seed), b = (x1 - x0) / n; g.lineJoin = 'round';
  for (let k = 0; k < n; k++) {
    const x = x0 + b * k, t = y - high * (0.9 + 0.12 * r());
    const at = (a, c) => [x + b * a, y - (y - t) * c], kind = Math.floor(r() * 3 + k) % 3;
    const edge = [[[0, 0], [0.08, 1], [0.95, 0.94], [0.98, 0.55], [0.72, 0.5], [1.12, 0.02], [0.7, 0], [0.42, 0.34], [0.4, 0]], [[0.02, 0.1], [0, 0.9], [0.3, 1.02], [0.9, 0.98], [1.04, 0.7], [1, 0.12], [0.75, -0.02], [0.2, 0]], [[0, 0], [0.05, 0.98], [0.38, 1], [0.66, 0.5], [0.68, 1], [1.05, 1.03], [1, 0], [0.7, 0], [0.36, 0.5], [0.36, 0]]][kind];
    g.beginPath(); for (const e of edge) g.lineTo(...at(...e)); g.closePath();
    (g.fillStyle = fill), g.fill(), (g.strokeStyle = line), (g.lineWidth = high * 0.075), g.stroke();
    if (kind < 2) g.beginPath(), g.moveTo(...at(0.42, kind ? 0.3 : 0.7)), g.lineTo(...at(0.6, 0.74)), g.stroke();
  }
};
const scrawl = (g, x, y, w, col, seed) => { const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = 2.5), g.beginPath(), g.moveTo(x, y); for (let k = 1; k < 9; k++) g.quadraticCurveTo(x + (w * (k - r())) / 8, y - 26 * r(), x + (w * k) / 8, y + 10 * r()); g.stroke(); };
function wild(g, w, h) {
  ground(g, w, h, '#33332f'); (g.fillStyle = '#47433b'), g.fillRect(0, 0, w, h * 0.38), (g.fillStyle = '#5c1838'), g.fillRect(0, h * 0.42, w, h * 0.58);
  const r = dice(5); for (let k = 0; k < 60; k++) (g.fillStyle = '#c2708f'), g.fillRect(w * r(), h * (0.44 + 0.5 * r()), 3, 3);
  fat(g, w * 0.03, w * 0.95, h * 0.95, h * 0.46, 8, '#c9c8c6', '#201c20', 31); g.fillStyle = '#1f1f1f'; for (let k = 0; k <= 5; k++) g.fillRect((w * k) / 5 - 3, 0, 6, h * 0.42);
}
function spray(g, w, h) { ground(g, w, h, '#b5ab99'), (g.fillStyle = '#5f8f6c'), g.fillRect(w * 0.04, h * 0.1, w * 0.9, h * 0.12), fat(g, w * 0.03, w * 0.95, h * 0.95, h * 0.78, 5, '#cfc8b8', '#33242a', 77); }
const disc = (g, x, y, r) => { (g.strokeStyle = '#eceae6'), (g.lineWidth = r * 0.17), g.beginPath(), g.arc(x, y, r, 0, 7), g.stroke(), g.beginPath(), g.moveTo(x - r * 0.4, y + r * 0.4), g.lineTo(x + r * 0.4, y - r * 0.4), g.moveTo(x - r * 0.25, y - r * 0.1), g.lineTo(x + r * 0.2, y + r * 0.35), g.stroke(); };
const topos = (left) => (g, w, h) => { ground(g, w, h, '#3b3c40'), says(g, 'TOPOS', w * (left ? 0.32 : 0.8), h * 0.52, w * 0.4, 'plain', h * 0.42, '#eceae6', 800), disc(g, w * (left ? 0.86 : 0.24), h * 0.5, h * 0.33); };
function idle(g, w, h) { // the empty shop in the shade of the arcade
  const m = w / 12, Y = (y) => h - y * m; ground(g, w, h, '#3b3f3b');
  (g.fillStyle = '#25282a'), g.fillRect(0, 0, w, h * 0.22), (g.fillStyle = '#77765a'), g.fillRect(0.4 * m, Y(2.95), 7.8 * m, 0.85 * m), says(g, 'IN', 7.9 * m, Y(2.5), m, 'plain', m * 0.8, '#26282a', 800);
  (g.fillStyle = '#59625b'), g.fillRect(0.3 * m, Y(2), 8 * m, 1.9 * m); g.fillStyle = '#23262a'; for (const u of [0.3, 3, 4.8, 8.3]) g.fillRect(u * m, 0, 4, h);
  fat(g, 1.2 * m, 3 * m, Y(0.4), 1.4 * m, 3, '#e6d920', '#d98a9c', 12), scrawl(g, 5.4 * m, Y(1.2), 2.4 * m, '#26262a', 8), scrawl(g, 0.4 * m, Y(1.3), 0.8 * m, '#d8d8d4', 3);
  (g.fillStyle = '#7b7b7b'), g.fillRect(8.4 * m, Y(1.7), 0.7 * m, 1.7 * m), g.fillRect(10.7 * m, Y(1.7), 0.7 * m, 1.7 * m), (g.fillStyle = '#7f9a95'), g.fillRect(9.15 * m, Y(2.1), 1.4 * m, 2.1 * m), (g.fillStyle = '#a9b3b0'), g.fillRect(9.15 * m, Y(3.6), 1.4 * m, 1.4 * m);
  (g.fillStyle = '#e8e8e4'), g.fillRect(9.4 * m, Y(1.55), 0.25 * m, 0.2 * m), g.fillRect(9.2 * m, Y(1.1), 1.2 * m, 4);
}
function danos(g, w, h) { ground(g, w, h, '#b3242f'), says(g, 'Danos', w * 0.42, h * 0.45, w * 0.3, 'plain', h * 0.52, '#f6efec'), (g.fillStyle = '#f0dedb'), g.fillRect(w * 0.28, h * 0.8, w * 0.28, 3), (g.fillStyle = '#2f8a5f'), g.fillRect(w * 0.7, h * 0.28, h * 0.4, h * 0.4), (g.fillStyle = '#f0dedb'), g.fillRect(w * 0.8, h * 0.35, w * 0.14, 4), g.fillRect(w * 0.8, h * 0.55, w * 0.12, 4); }
const strip = (g, w, h) => { ground(g, w, h, '#dcdad4'); for (let k = 0; k < 5; k++) { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, k % 3 ? '#7fa6b8' : '#b9c6c8'), f.addColorStop(1, '#45606c'), (g.fillStyle = f), g.fillRect((w * k) / 5 + 4, 5, w / 5 - 8, h - 10); } };
const shutter = (g, w, h) => { ground(g, w, h, '#8f9090'); g.fillStyle = '#65676a'; for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2.5); };

const up = (gf, fh) => [0, 1, 2, 3].map((k) => gf + fh * k);
const F = up(4.6, 3.2), G = up(4.7, 3.1), H = up(5, 2.95), P = up(4.2, 3.05);
const BAYS = [[0.6, 6.6], [7.2, 13], [13.6, 19.2]];

const office = {
  name: 'vouliagmenis-karea office', at: AT, seed: 32317, levels: 5, gf: 4.6, fh: 3.2, back: 0, first: 9, sun: true, paint: WHITE, slab: [0.2, WHITE],
  ring: [[12.1, 8.2, 1], [18.7, 12.5, 1], [14.3, 19.3, 1], [5.7, 39.7, 1], [2.9, 26.5, 1], [0.9, 6.8, 1]],
  frames: { E: { wall: 0 }, L: { wall: 1 }, B: { wall: 2 }, V: { wall: 3 }, W: { wall: 4 }, K: { wall: 5 }, A: { wall: 4, from: [0, -4], to: [19.82, -4] }, end: { wall: 4, from: [19.82, -4], to: [19.82, 0] } },
  storeys: { 0: [[7.88, 'blind', { tint: BRICK }]], 1: [[8.08, 'blind', { tint: BRICK }]], 2: [[22.16, 'blind', { tint: BRICK }]], 3: [[13.56, 'blind']], 4: [[19.82, 'blind']], 5: [[3.5, 'blind', { tint: BRICK }], [11.29, 'blind']] },
  plain: [['E', 0, null, -0.8, 4.6, 0, BRICK], ['L', 0, null, -0.8, 4.6, 0, BRICK], ['B', 0, null, -0.8, 4.6, 0, BRICK], ['V', 0, null, -0.8, 4.6, 0, WHITE, 0.4], ['K', 0, 3.5, -0.8, 4.6, 0, BRICK], ['K', 3.5, 7.3, -0.8, 4.6, 0, 0xc9bba3, 0.4], ['A', 0, null, -0.8, 4.6, 0, DARK], ['end', 0, null, -0.8, 4.6, 0, WHITE, 0.4]],
  panes: [['A', 13.4, 19.4, 0.1, 3.4, 0.05, BIG, OFFICE, 3], ['V', 0.8, 12.6, 0.2, 3.5, 0.05, BIG, OFFICE, 5], ['B', 7.4, 12.6, 0.1, 3.2, 0.05, BIG, SMALL, 3], ['E', 5.4, 7.2, 0, 2.6, 0.05, DOOR]],
  boxes: [
    ...[0, 6.6, 13, 19.2].map((u) => ['W', u, u + 0.6, -0.8, u ? 17.6 : 18.9, -0.6, 0.3, WHITE]),
    ['W', 0.6, 19.2, 4.25, 4.6, -0.3, 0, WHITE], ['K', 7.3, 11, 4.25, 4.6, -0.3, 0, WHITE],
    ...BAYS.flatMap(([a, z]) => [['W', a, z, 4.3, 5.4, 0, 0.9, 0xd9d3c6], ['W', a, z, F[2] - 0.2, F[2] + 0.85, 0, 1.5, WHITE], ['W', a, z, F[3] - 0.2, F[3] + 0.85, 0, 1.5, WHITE], ['W', a, z, 17.2, 17.9, 0, 1.2, WHITE]]),
    ['V', 0, 13.56, 17.2, 17.9, 0, 0.3, WHITE], ...F.map((y) => ['V', 0, 13.56, y - 0.15, y + 0.5, 0, 0.2, WHITE]),
    ...F.map((y) => ['K', 3.5, 7.2, y - 0.2, y + 0.12, 0, 1.2, 0xd2c6b2]), ...F.map((y) => ['E', 0.4, 7.6, y - 0.2, y + 0.12, 0, 1.1, 0xd2c6b2]),
    ['K', 1.3, 3.5, -0.8, 17.9, 0, 0.3, BRICK], ['K', 7.2, 7.5, 0, 17, 0, 0.12, 0x2c2f33],
    ['K', 3.7, 7.6, -0.8, 0.75, 0.6, 1.1, BRICK], ['K', 4.4, 5.3, 0.8, 1.7, 0.02, 0.42, 0xd5d3cc], ['K', 5.5, 6.4, 0.8, 1.7, 0.02, 0.42, 0xd5d3cc],
    ['B', 0, 22.16, 12.6, 17.4, 0, 0.12, 0xd6d2c8], ['L', 0, 8.08, 14.2, 17.4, 0, 0.5, 0xd6d2c8], ['B', 7.2, 12.8, 3.3, 4, 0, 0.5, 0xd9d5cc], ['B', 11.6, 15, -0.8, 1, 0.1, 1.5, BRICK], ['L', 3, 7.8, -0.8, 1.2, 0.8, 1.2, BRICK],
  ],
  floors: [['W', [[0, 0], [19.82, 0], [19.82, -4.05], [0, -4.05]], 4.58, false, 0xb9a996]],
  rails: [...F.map((y) => ['K', 3.6, 7.1, y + 0.12, 0.9, 1.14, 'bars', 0x25272a]), ...F.map((y) => ['E', 0.5, 7.5, y + 0.12, 0.9, 1.04, 'bars', 0x25272a])],
  // The gardens on the roof are what one sees first from up the avenue; hedges only stand on the pavement.
  rounds: [[1.6, 0.9, 1.5], [3, 1.1, 2.3], [4.5, 0.9, 1.7], [5.8, 0.8, 1.2], [8.2, 0.8, 1.3], [9.6, 1.1, 2.1], [11.2, 0.9, 1.5]].map(([u, a, h], k) => ['W', u, 0.2, a, 17.3, 18.2 + h, k % 2 ? 0x3f5a35 : 0x4b6a3d]),
  boards: [
    ...BAYS.flatMap(([a, z]) => [['W', a, z, 5.4, F[1] - 0.1, 0.06, 'blue'], ['W', a, z, F[1] + 0.1, F[2] - 0.2, 0.06, 'blue'], ['W', a, z, F[2] + 0.85, F[3] - 0.2, 0.06, 'blue'], ['W', a, z, F[3] + 0.85, 17.2, 0.06, 'blue']]),
    ...F.map((y) => ['V', 0.3, 13.3, y + 0.5, y + 3.05, 0.06, 'blue']), ...F.map((y) => ['K', 3.6, 7.15, y + 0.12, y + 2.9, 0.06, 'blue']), ...F.map((y) => ['E', 0.6, 7.4, y + 0.12, y + 2.9, 0.06, 'blue']), ...F.slice(1).map((y) => ['K', 9.2, 10.3, y + 0.8, y + 2.6, 0.06, 'blue']),
    ...[0, 6.6, 13].map((u) => ['W', u + 0.02, u + 0.58, 0.1, 2.5, 0.33, 'tags']), ['K', 10.72, 11.22, 8.6, 11.4, 0.08, 'magenta'], ['A', 0.2, 10.6, 0, 4.1, 0.06, 'wild'],
    ['K', 1.32, 3.48, 0, 2.2, 0.32, 'brick'], ['K', 0.05, 1.3, 0, 2.2, 0.05, 'brick'], ['K', 2.2, 2.9, 2.5, 2.8, 0.33, 'plate'],
    ...[13, 15.2, 17.4, 19.6].map((u) => ['B', u, u + 2.2, 0, 2.2, 0.05, 'brick']), ['L', 0.1, 2.3, 0, 2.2, 0.05, 'brick'],
    ['B', 7.3, 12.6, 3.95, 4.85, 0.53, 'danos', 0.15], ['B', 7.4, 12.6, 5.6, 7.9, 0.06, 'blue'], ...[14.2, 15, 17.3].map((u) => ['B', u, u + 0.4, 5.4, 11.4, 0.05, 'slit']), ['L', 0.4, 1.2, 1.2, 13, 0.05, 'slit'], ['L', 5.6, 7.9, 5, 13.6, 0.05, 'blue'],
  ],
  pictures: { tags: [70, 300, (g, w, h) => { ground(g, w, h, '#dcd6ca'); for (const [k, c] of ['#b03a4c', '#3f4f92', '#b03a4c', '#26262a', '#26262a'].entries()) scrawl(g, 6, h * (0.2 + 0.17 * k), 56, c, 40 + k), scrawl(g, 10, h * (0.26 + 0.17 * k), 44, c, 60 + k); }], blue: [256, 160, blue(4, 4)], slit: [40, 240, blue(6, 1)], magenta: [16, 60, (g, w, h) => ground(g, w, h, '#d6337c')], wild: [680, 268, wild], brick: [208, 208, brick], plate: [70, 30, (g, w, h) => { ground(g, w, h, '#1f4d8f'), (g.fillStyle = '#e8ecf2'), g.fillRect(12, 9, 46, 3), g.fillRect(16, 18, 38, 3); }], danos: [480, 82, danos] },
  street: [...[1.2, 3.6, 6, 8.4, 10.8, 13.2].map((u) => ['bollard', 'W', u, 1.7]), ['lamp', 'W', 15.5, 1.1], ['pine', 'W', 20, 15.5, 1.1]],
  glows: [['A', 16.4, 1.4, 3, 2.6, 2, 0.8]],
};

const rows = (f, u0, u1, ys, a, b) => ys.map((y) => [f, u0, u1, y + a, y + b, 0.05, 'strip']);
const cooler = (f, u, y) => [f, u, u + 0.8, y, y + 0.6, 0.02, 0.4, 0xd8d6cf];
const cafe = {
  name: 'vouliagmenis-karea topos', at: AT, seed: 286, levels: 5, gf: 4.7, fh: 3.1, back: 0, first: 9, sun: true, paint: SAND, slab: [0.2, SAND],
  ring: [[12.6, 0.7, 1], [3.8, -3.3, 1], [5.2, -6.2, 1], [0.1, -8.6, 1], [3.5, -15.8, 0], [13, -11.4, 2], [11.7, -8.5, 2], [15.9, -6.5, 0]],
  frames: { S: { wall: 0 }, C: { wall: 1 }, T: { wall: 2 }, V: { wall: 3 }, A: { wall: 3, from: [0, -3.2], to: [7.97, -3.2] } },
  storeys: { 0: [[9.67, 'blind']], 1: [[3.22, 'blind']], 2: [[5.64, 'blind']], 3: [[7.96, 'blind']] },
  plain: [['S', 0, null, -0.8, 4.7, 0, SAND, 0.4], ['C', 0, null, -0.8, 4.7, 0, SAND, 0.4], ['T', 3.2, null, -0.8, 4.7, 0, 0x8d8a84, 0.4], ['A', 0, null, -0.8, 4.7, 0, DARK]],
  panes: [['A', 0.8, 5.4, 0.35, 3.4, 0.05, BIG, CAFE, 3], ['A', 6, 7.4, 0, 2.6, 0.05, DOOR], ['S', 1, 2.4, 0.4, 3.6, 0.05, BIG, CAFE], ['S', 8.4, 9.4, 0, 2.3, 0.05, DOOR]],
  boxes: [
    ['V', 0, 0.45, -0.8, 4.7, -0.5, 0, 0xcfc4b0], ['V', 5.5, 6, -0.8, 4.7, -0.5, 0, 0xcfc4b0], ['V', 7.5, 7.96, -0.8, 4.7, -0.5, 0, 0xcfc4b0],
    ['V', 0, 7.96, 3.45, 4.7, -0.3, 0, DARK], ['T', 0.02, 3.2, 3.45, 4.7, -0.3, 0, DARK], ['S', 0, 0.5, -0.8, 17.1, 0, 0.12, 0xc6baa6],
    ['S', 0, 9.67, 17, 17.9, -0.2, 0.05, SAND], ['V', 0, 7.96, 17, 17.9, -0.2, 0.05, SAND], ['T', 0, 5.6, 17.01, 17.89, -0.2, 0.05, SAND], ['C', 0, 3.2, 17.01, 17.89, -0.2, 0.04, SAND],
    cooler('T', 2.4, 5), cooler('T', 3.5, 5),
  ],
  floors: [['V', [[0, 0], [7.96, 0], [7.96, -3.25], [0, -3.25]], 4.68, false, 0x8d857a]],
  rails: [['V', 0.1, 7.9, 17.9, 0.8, -0.1, 'bars', 0x7a4038], ['T', 0.1, 5.5, 17.9, 0.8, -0.1, 'bars', 0x7a4038], ['S', 0.1, 9.5, 17.9, 0.8, -0.1, 'bars', 0x7a4038]],
  boards: [...rows('V', 0.7, 6.9, G, 1, 2.4), ...rows('T', 0.9, 5.2, G, 1, 2.4), ...rows('S', 1, 5.3, G, 1, 2.4), ['V', 0.6, 7.4, 3.5, 4.6, 0.05, 'long'], ['T', 0.3, 5.5, 3.5, 4.6, 0.05, 'short'], ['S', 2.55, 8.1, 0.15, 2.25, 0.05, 'spray']],
  pictures: { strip: [300, 80, strip], long: [600, 97, topos(false)], short: [480, 101, topos(true)], spray: [500, 190, spray] },
  street: [['clear', 'V', 3.2, 10.8, 1.5, 'tree'], ['mulberry', 'V', 8.6, 10.6, 0.6], ['orange', 'V', 13, 10.3, 1.4], ['thicket', 'V', 10.8, 10.4, 1], ['thicket', 'V', 5.6, 10.6, 1], ['lamp', 'V', 3.6, 1.8], ['bollard', 'V', 1, 2.3], ['bollard', 'T', 2, 1.6], ['bollard', 'T', 4, 1.6]],
  glows: [['A', 3, 1.4, 3, 3, 2, 1.2], ['S', 1.7, 1, 2, 1.4, 1.9, 1]],
};

const rust = {
  name: 'vouliagmenis-karea rust', at: AT, seed: 285, levels: 5, gf: 5, fh: 2.95, back: 0, first: 9, sun: true, paint: PINK, slab: [0.2, PINK],
  ring: [[3.5, -15.8, 1], [8.6, -26.7, 0], [19.2, -21.8, 2], [14.2, -10.9, 0]],
  frames: { R: { wall: 0 }, A: { wall: 0, from: [0, -3.2], to: [12.03, -3.2] }, end: { wall: 0, from: [0, 0], to: [0, -3.2] } },
  storeys: { 0: [[12.03, 'blind']] },
  plain: [['A', 0, null, -0.8, 5, 0, DARK], ['end', 0, null, -0.8, 5, 0, 0xcfc8bb]],
  boxes: [
    ['R', 0, 12.03, 3.75, 4.85, -0.3, 0.12, 0x5c3526], ['R', 0, 0.4, -0.8, 3.75, -0.5, 0, 0xc9c0b1], ['R', 11.6, 12.03, -0.8, 3.75, -0.5, 0, 0xcfc4b0],
    ...H.map((y) => ['R', 0.02, 12, y - 0.12, y + 0.62, 0, 0.1, 0xf0ede6]), cooler('R', 1, 5.1), cooler('R', 10.7, 5.1), cooler('R', 4.4, 8.05), cooler('R', 10.6, 8.05), ['R', 0, 12.03, 16.7, 17.2, -0.2, 0.05, PINK],
  ],
  floors: [['R', [[0, 0], [12.03, 0], [12.03, -3.25], [0, -3.25]], 4.98, false, 0x857d72]],
  rails: [['R', 0.1, 11.9, 17.2, 0.7, -0.1, 'bars', 0x7a5048]],
  boards: [...[0.2, 6.1].flatMap((u) => rows('R', u, u + 5.75, H, 0.62, 1.95)), ['A', 0.02, 12, 0, 4.4, 0.06, 'idle']],
  pictures: { strip: [300, 80, strip], idle: [660, 241, idle] },
  street: [['clear', 'R', 5.7, 11.7, 1.5, 'tree'], ['clear', 'R', 15.2, 10.8, 1.5, 'tree'], ['mulberry', 'R', 1.65, 2, 0.5], ['mulberry', 'R', 5.9, 1.8, 0.5], ...[4.4, 7.4, 9, 10.5].map((u) => ['bollard', 'R', u, 2.4])],
};

const rosy = {
  name: 'vouliagmenis-karea pink', at: AT, seed: 287, levels: 5, gf: 4.2, fh: 3.05, back: 0, first: 1, sun: true, paint: 0xd6b3a4, slab: [0.2, 0xd9ccb4],
  ring: [[18.7, 3.5, 1], [12.6, 0.7, 2], [19.7, -14.5, 2], [25.8, -11.7, 0]],
  frames: { N: { wall: 0 } },
  storeys: { 0: [[3, 'blind'], [6.71, 'flats', { rail: 'ornate', iron: 0x4a4a4a, cloth: false }]] },
  plain: [['N', 0, null, -0.8, 4.2, 0, 0xd2b2a3, 0.3]],
  panes: [['N', 0.5, 2.3, 0, 2.5, 0.05, DOOR]],
  boxes: [['N', 0.2, 2.7, 2.75, 2.87, 0, 1, 0xbfb49a], ...P.slice(0, 3).map((y) => cooler('N', 1.9, y + 0.2))],
  boards: [...rows('N', 0.5, 2.7, P, 0.95, 2.3), ['N', 3.2, 6.2, 0, 2.8, 0.05, 'shutter']],
  pictures: { strip: [300, 80, strip], shutter: [200, 187, shutter] },
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_31': { 32317: office, 286: cafe, 285: rust, 287: rosy } };
