// Ηρώων Πολυτεχνείου in Piraeus, the domed bank on the corner. Mapillary 1374700983269671, 457288159813993, 546295453507683 and 681324270175961 (October 2022).
// Their cameras stand some 6 m off the map: everything measured here was shifted by (5.5, 3.4) first.
// The tower is made of rounds about one axis, because the facets of the map would show; the ring only hides inside it and carries the glass of the porch.
import { BIG, DOOR, OFFICE, ground, says } from './draw.js';

const AT = [-7802, 3722];
const CREAM = 0xf0e3c2, PALE = 0xf7f0de, SHADE = 0xdccba4, GREY = 0x77766f, SOFFIT = 0x57504a, IRON = 0x2f4a3c;
const cream = '#f0e3c2', pale = '#f7f0de', dim = '#dccba4';
const U = 10.41, O = -2.24, rad = Math.PI / 180;
const ring = (r, y0, y1, col, a, b, ...more) => ['S', U, O, r, y0, y1, col, ...(a === undefined ? [] : [a, b, ...more])];
const post = (deg, at, r, y0, y1, col) => ['S', +(U + at * Math.sin(deg * rad)).toFixed(3), +(O + at * Math.cos(deg * rad)).toFixed(3), r, y0, y1, col];

const half = (g, x, y, r) => { g.beginPath(), g.arc(x, y, r, Math.PI, 0), g.closePath(); };
/** The head of the great arch: three windows between two pilasters under a stepped moulding. */
function head(g, w, h) {
  const m = w / 5.9, x = w / 2; ground(g, w, h, cream);
  for (const [r, col] of [[2.93, dim], [2.86, pale], [2.7, dim], [2.64, cream], [2.5, '#a89873']]) half(g, x, h, r * m), (g.fillStyle = col), g.fill();
  g.save(), half(g, x, h, 2.45 * m), g.clip();
  const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#8fa3aa'), f.addColorStop(1, '#46545a'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  g.fillStyle = '#d3cfc3'; for (const u of [0.95, 2.95, 4.95]) g.fillRect(u * m - 2, 0, 4, h); g.fillRect(0, h * 0.62, w, 4), g.fillRect(0, h - 5, w, 5);
  for (const u of [1.65, 3.8]) (g.fillStyle = dim), g.fillRect(u * m, 0, 0.45 * m, h), (g.fillStyle = cream), g.fillRect((u + 0.05) * m, 0, 0.3 * m, h), (g.fillStyle = '#a89873'), g.fillRect((u - 0.03) * m, h * 0.3, 0.5 * m, 0.16 * m);
  g.restore();
}
const mark = (g, x, y, s) => {
  (g.fillStyle = '#17324f'), g.fillRect(x, y, s, s), (g.strokeStyle = '#f2f4f4'), (g.lineWidth = s * 0.13);
  g.beginPath(), g.moveTo(x + s * 0.2, y + s * 0.8), g.lineTo(x + s * 0.58, y + s * 0.18), g.lineTo(x + s * 0.74, y + s * 0.8), g.moveTo(x + s * 0.4, y + s * 0.76), g.lineTo(x + s * 0.74, y + s * 0.76), g.stroke();
};
/** The arch of the bank on the street: a glazed fanlight, the pale band with the name, filmed panes below. */
function bank(g, w, h) {
  const m = w / 5.9, x = w / 2, Y = (y) => h - y * m; ground(g, w, h, cream);
  const arch = (a, top) => { g.beginPath(), g.moveTo(x - a * m, h), g.lineTo(x - a * m, Y(2.7)), g.ellipse(x, Y(2.7), a * m, (top - 2.7) * m, 0, Math.PI, 0), g.lineTo(x + a * m, h), g.closePath(); };
  arch(2.9, 4.4), (g.fillStyle = dim), g.fill(), arch(2.72, 4.25), (g.fillStyle = '#4a4f4e'), g.fill(), g.save(), g.clip();
  const f = g.createLinearGradient(0, Y(4.2), w, Y(2.7)); f.addColorStop(0, '#6d7a7b'), f.addColorStop(1, '#39464a'), (g.fillStyle = f), g.fillRect(0, 0, w, Y(2.75));
  g.fillStyle = '#2d3232'; for (const u of [1.35, 2.95, 4.55]) g.fillRect(u * m - 3, 0, 6, h);
  (g.fillStyle = '#c9cbc4'), g.fillRect(0, Y(2.8), w, 0.5 * m), mark(g, 1.6 * m, Y(2.76), 0.42 * m), says(g, 'attica bank', 3.35 * m, Y(2.54), 2.3 * m, 'plain', 0.36 * m, '#17324f');
  for (let k = 0; k < 4; k++) {
    const a = (0.3 + 1.34 * k) * m, b = 1.26 * m; (g.fillStyle = '#6f807c'), g.fillRect(a, Y(2.2), b, 2 * m), (g.fillStyle = '#93a39d'), g.fillRect(a, Y(1), b, 0.75 * m);
    (g.fillStyle = '#e4e6e0'), g.fillRect(a + b * 0.2, Y(1.95), b * 0.6, 0.62 * m), (g.fillStyle = '#7d9bb0'), g.fillRect(a + b * 0.25, Y(1.9), b * 0.5, 0.3 * m), (g.fillStyle = '#b5523c'), g.fillRect(a + b * 0.25, Y(1.55), b * 0.3, 0.07 * m);
  }
  (g.fillStyle = '#8d8778'), g.fillRect(0, Y(0.2), w, 0.2 * m), g.restore();
}
const name = (g, w, h) => { ground(g, w, h, '#b9bdb8'), mark(g, h * 0.12, h * 0.12, h * 0.76), says(g, 'attica bank', w * 0.58, h * 0.52, w * 0.74, 'plain', h * 0.66, '#17324f'); };

/** One street front: great arch about c, cornice with its blocks, canopy on brackets. */
const front = (F, long, c) => ({
  panes: [[6.1, 7.8, 1], [8.6, 11.6, 2]].flatMap(([y, z, s]) => [[-2.75, -1.3], [-0.85, 0.85], [1.3, 2.75]].map(([a, b]) => [F, c + a, c + b, y, z, 0.04, BIG, OFFICE, 1, s])),
  boxes: [
    ...[-1.3, 0.85].map((a) => [F, c + a, c + a + 0.45, 5.6, 12.2, 0, 0.2, CREAM]), ...[-2.95, 2.75].map((a) => [F, c + a, c + a + 0.2, 5.6, 12.2, 0, 0.12, PALE]),
    [F, c - 2.75, c + 2.75, 7.8, 8.6, 0, 0.08, GREY], [F, c - 2.75, c + 2.75, 11.6, 12.2, 0, 0.08, GREY],
    [F, 0, long, 15.75, 16.1, 0, 1, PALE], [F, 0, long, 15.3, 15.45, 0, 0.12, SHADE], [F, 0.1, long - 0.1, 16.1, 17.5, -0.35, -0.05, PALE],
    ...Array.from({ length: Math.floor(long / 0.62) }, (_, k) => [F, 0.15 + 0.62 * k, 0.45 + 0.62 * k, 15.45, 15.75, 0, 0.75, SHADE]),
    [F, 0, long, 5.05, 5.6, 0, 1.6, PALE], [F, 0.2, long - 0.2, 5.02, 5.06, 0, 1.42, SOFFIT],
  ],
  boards: [[F, c - 2.95, c + 2.95, 12.2, 15.15, 0.1, 'iroon-h2 head'], [F, c - 2.95, c + 2.95, 0, 4.5, 0.06, 'iroon-h2 bank', 0.12]],
});
const bracket = (F, u) => [[F, u, u + 0.6, 4.72, 5.03, 0, 1.25, SHADE], [F, u + 0.08, u + 0.52, 4.45, 4.72, 0, 0.75, SHADE]];
const s = front('S', 8.7, 3.8), n = front('N', 12.27, 6.1);
const PILLARS = [-15, 25, 65, 105];
const BAYS = [[-32, -18], [-12, 22], [28, 62], [68, 102], [108, 122]];
const ROWS = [[6.3, 8, 1], [8.8, 11.8, 2], [12.8, 15.4, 3], [16.8, 18.8, 4]];

const attica = {
  name: 'iroon-polytechniou-h2 bank', at: AT, seed: 9426, levels: 5, gf: 5.6, fh: 3.45, back: 1, first: 9, paint: CREAM, slab: [0.2, PALE],
  ring: [[-8, -17, 1], [2.08, -10.06, 1], [2.83, -9.87, 1], [4.35, -8.82, 1], [4.76, -6.58, 1], [3.72, -5.05, 1], [3.03, -4.57, 1], [-1.9, 2.6, 0], [-15.3, -6.6, 0]],
  frames: { N: { wall: 0 }, a: { wall: 1 }, R: { wall: 2 }, D: { wall: 3 }, L: { wall: 4 }, b: { wall: 5 }, S: { wall: 6 } },
  storeys: { 0: [[12.24, 'blind']], 1: [[0.78, 'blind']], 2: [[1.85, 'blind']], 3: [[2.28, 'blind']], 4: [[1.85, 'blind']], 5: [[0.84, 'blind']], 6: [[8.7, 'blind']] },
  plain: ['N', 'a', 'R', 'D', 'L', 'b', 'S'].map((F) => [F, 0, null, -0.8, 5.6, 0, CREAM]),
  panes: [
    ...s.panes, ...n.panes,
    ['D', 0.08, 0.7, 0.15, 2.7, 0.05, BIG, OFFICE], ['D', 0.7, 1.58, 0.15, 2.7, 0.05, DOOR], ['D', 1.58, 2.2, 0.15, 2.7, 0.05, BIG, OFFICE], ['D', 0.08, 2.2, 3.2, 4.6, 0.05, BIG, OFFICE, 2],
    ['L', 0.1, 1.75, 0.15, 4.4, 0.05, BIG, OFFICE], ['R', 0.1, 1.75, 0.15, 4.4, 0.05, BIG, OFFICE],
  ],
  boxes: [
    ...s.boxes, ...n.boxes, ...[0.1, 7.2].flatMap((u) => bracket('S', u)), ...[2.2, 9.4, 11.5].flatMap((u) => bracket('N', u)),
    ['S', 0, 0.5, 5.6, 15.3, 0, 0.15, PALE], ['N', 11.7, 12.24, 5.6, 15.3, 0, 0.15, PALE],
    ['S', 8, 9, -0.8, 5.05, -0.3, 0.4, CREAM], ['N', -0.3, 0.7, -0.8, 5.05, -0.3, 0.4, CREAM],
    ['D', -0.32, 0.14, -0.8, 4.1, 0.3, 0.8, CREAM], ['D', 2.14, 2.6, -0.8, 4.1, 0.3, 0.8, CREAM],
    ['S', 8.38, 8.62, 2.5, 3, 0.4, 0.6, 0x3a3a34], ['N', 0.15, 0.95, 7.9, 8.7, 0, 0.3, 0x17324f],
  ],
  rounds: [
    ring(2.8, 5.6, 19.9, CREAM), ring(5.3, 5.05, 5.62, PALE), ring(4.95, 5.01, 5.06, SOFFIT),
    ...[-28, 20, 70, 118].flatMap((a) => [ring(4.7, 4.72, 5.03, SHADE, a - 4, a + 4), ring(4, 4.5, 4.74, SHADE, a - 4, a + 4)]),
    ring(3.4, 4, 5.03, CREAM, -45, 135), ring(3.46, 4.55, 4.7, PALE, -45, 135),
    // steps stand for the quarter arches beside the door: nothing here can cut a curve out of a round wall
    ...[[-45, -20, 3.2], [-20, -10, 3.6], [-10, 0, 3.82]].flatMap(([a, b, y]) => [ring(3.4, y, 4.01, CREAM, a, b), ring(3.4, y, 4.01, CREAM, 90 - b, 90 - a)]),
    ring(3.65, -0.5, 0.13, 0xd9d3c4),
    ...BAYS.flatMap(([a, b]) => ROWS.map(([y, z, k]) => ring(2.84, y, z, 0, a, b, BIG, b - a > 20 ? 2 : 1, OFFICE, k))),
    ...PILLARS.map((a) => post(a, 2.78, 0.25, 5.6, 19.6, PALE)),
    ...[8.35, 12.15, 15.85].map((y) => ring(2.92, y, y + 0.16, SHADE)),
    ring(3.05, 19.2, 19.5, SHADE), ring(3.8, 19.95, 20.3, PALE), ring(3.6, 19.9, 19.96, GREY),
    ...Array.from({ length: 16 }, (_, k) => ring(3.7, 19.7, 19.93, CREAM, 22.5 * k - 3, 22.5 * k + 3)),
    ring(2, 20.3, 21.9, PALE), ...[0, 1, 2, 3, 4, 5].map((k) => ring(+(1.85 * Math.cos(k * 15 * rad)).toFixed(2), +(21.9 + 1.85 * Math.sin(k * 15 * rad)).toFixed(2), +(21.9 + 1.85 * Math.sin((k + 1) * 15 * rad)).toFixed(2), 0xdedbd0)),
    // the real mast is some 2 m taller: the tests let nothing stand more than 5 m above the roof
    ring(0.04, 23.7, 24.3, 0xb9b9b4),
  ],
  rails: [
    ['S', 0.2, 8.2, 17.5, 0.7, -0.2, 'ornate', 0xd9d9d2], ['N', 0.4, 12, 17.5, 0.7, -0.2, 'ornate', 0xd9d9d2],
    ['S', -0.4, 1.1, -0.1, 0.95, 4.6, 'bars', IRON], ['S', 11, 12.4, -0.1, 0.95, 5.2, 'bars', IRON],
    ...[-4.2, 0.2, 3, 5.8, 8.6].map((u) => ['N', u, u + 1.9, -0.1, 0.95, 3.7, 'bars', IRON]),
  ],
  boards: [...s.boards, ...n.boards, ['D', 0.06, 2.22, 2.74, 3.16, 0.1, 'iroon-h2 name', 0.35], ['N', 0.18, 0.92, 7.93, 8.67, 0.32, 'iroon-h2 mark', 0.4]],
  pictures: { 'iroon-h2 head': [354, 177, head], 'iroon-h2 bank': [620, 473, bank], 'iroon-h2 name': [260, 50, name], 'iroon-h2 mark': [80, 80, (g, w) => mark(g, 0, 0, w)] },
  street: [['clear', 'D', 1.1, 3, 4, 'tree'], ['clear', 'N', 3, 3, 3, 'tree'], ['clear', 'N', 9, 3, 4, 'tree'], ['mulberry', 'S', 0.55, 3.7, 1], ['lamp', 'S', 9.4, 4.6], ['lamp', 'N', -4.6, 3.3]],
  glows: [['D', 1.14, 1.2, 2.6, 2.4, 2, 1]],
};

export const PORTRAITS = { '-14_41': { 9426: attica } };
