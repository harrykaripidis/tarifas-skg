// The school on Φωκίωνος Νέγρη's upper corner in Κυψέλη. Measured on Mapillary 1139839833550470, 1263029884533554 (August 2022), 638188277748540,
// 169504018927100, 1943929675997812 (July 2022), 149072300969554 and 2196343477208445 (April 2022).
// The map's outline takes in the yard at the south-west end: two photographs put the real corner of the building ten metres before it, so the yard has its own walls here.
import { ground } from './draw.js';

const AT = [30, -2286];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const poly = (g, w, h, col, ...p) => { (g.fillStyle = col), g.beginPath(); p.forEach(([x, y], k) => (k ? g.lineTo(x * w, y * h) : g.moveTo(x * w, y * h))); g.closePath(), g.fill(); };
const oval = (g, w, h, col, x, y, a, b, turn = 0) => { (g.fillStyle = col), g.beginPath(), g.ellipse(x * w, y * h, a * w, b * h, turn, 0, 7), g.fill(); };

const STROKES = [[[0.2, 1], [0.15, 0], [0.8, 0.2], [0.3, 0.5], [0.9, 1]], [[0.1, 0], [0.3, 1], [0.7, 0.9], [0.85, 0]], [[0.9, 0.1], [0.2, 0.15], [0.1, 0.8], [0.8, 0.95], [0.85, 0.55], [0.5, 0.55]], [[0.1, 1], [0.45, 0], [0.9, 1], [0.7, 0.6], [0.25, 0.65]], [[0.15, 0], [0.2, 1], [0.2, 0.5], [0.8, 0.5], [0.8, 0], [0.85, 1]], [[0.85, 0.1], [0.2, 0.2], [0.8, 0.7], [0.1, 0.95]]];
/** Fat outlined shapes like the letters of a tag, none of which can be read. */
function tag(g, x, y, wide, high, fill, line, seed) {
  const r = dice(seed), n = Math.max(3, Math.round(wide / (high * 0.75))), b = wide / n;
  g.lineJoin = g.lineCap = 'round';
  for (let k = 0; k < n; k++) {
    const p = STROKES[Math.floor(r() * STROKES.length)].map(([a, c]) => [a + 0.24 * (r() - 0.5), c + 0.2 * (r() - 0.5)]);
    for (const [col, thick] of [[line, 0.36], [fill, 0.21]]) { (g.strokeStyle = col), (g.lineWidth = high * thick), g.beginPath(); p.forEach(([a, c], i) => (i ? g.lineTo(x + (k + a) * b, y + c * high) : g.moveTo(x + (k + a) * b, y + c * high))); g.stroke(); }
  }
}
const specks = (g, w, y0, y1, cols, n, seed) => { const r = dice(seed); for (let k = 0; k < n; k++) (g.fillStyle = cols[k % cols.length]), (g.globalAlpha = 0.65), g.beginPath(), g.ellipse(w * r(), y0 + (y1 - y0) * r(), 10 + 34 * r(), 6 + 20 * r(), 3 * r(), 0, 7), g.fill(); g.globalAlpha = 1; };
const lattice = (g, x, y, w, h, nx, ny) => { ground0(g, x, y, w, h, '#4d5250'), (g.fillStyle = '#d5d2c8'); for (let k = 0; k <= nx; k++) g.fillRect(x + (w * k) / nx - 1.5, y, 3, h); for (let k = 0; k <= ny; k++) g.fillRect(x, y + (h * k) / ny - 1.5, w, 3); };
const ground0 = (g, x, y, w, h, col) => ((g.fillStyle = col), g.fillRect(x, y, w, h));

/** The wall behind the pillars: blue foot under tags, cream above it, windows as [from, to, top, foot] in metres. */
const under = (wide, tall, wins, tags, seed) => (g, w, h) => {
  const m = w / wide, Y = (y) => h - (y / tall) * h;
  ground(g, w, h, '#cdb98a'), ground0(g, 0, Y(1.95), w, h, '#2f74a6'), specks(g, w, Y(1.8), h, ['#3b8fc0', '#7a4a8c', '#3f8f5c', '#b8485a', '#24527f'], 46, seed);
  for (const [a, z, top, low, nx, ny] of wins) lattice(g, a * m, Y(top), (z - a) * m, (top - low) * m, nx, ny);
  tags.forEach(([a, z, fill, line], k) => tag(g, a * m, Y(1.55), (z - a) * m, 1.3 * m, fill, line, seed + 31 * k));
};
const wall = (back, cols, tags, seed) => (g, w, h) => { ground(g, w, h, back), specks(g, w, 0, h, cols, 26, seed); tags.forEach(([a, z, fill, line], k) => tag(g, a * w, h * 0.17, (z - a) * w, h * 0.66, fill, line, seed + 17 * k)); };

const BLUE = '#2d639c', NAVY = '#27384f', RED = '#b92f38', PALE = '#d5d8d6';
/** A woman in a red headscarf and a blue skirt, over a second bent shape, before blocks of blue, white and red. */
function mural(g, w, h) {
  ground(g, w, h, PALE); const p = (col, ...q) => poly(g, w, h, col, ...q);
  (g.fillStyle = BLUE), g.fillRect(0, 0, w * 0.45, h * 0.4), ground0(g, w * 0.45, 0, w * 0.32, h * 0.16, NAVY), ground0(g, w * 0.77, 0, w * 0.15, h * 0.16, BLUE), ground0(g, w * 0.92, 0, w * 0.08, h * 0.16, RED);
  for (const [x, y, a, b] of [[0.2, 0, 0.05, 0.2], [0.4, 0, 0.045, 0.2], [0, 0.13, 0.45, 0.035], [0, 0.27, 0.1, 0.02]]) ground0(g, x * w, y * h, a * w, b * h, '#e6e8e6');
  ground0(g, 0, h * 0.5, w * 0.1, h * 0.24, RED), ground0(g, w * 0.45, h * 0.26, w * 0.13, h * 0.14, '#a8464a');
  p('#1f2229', [0.08, 0.36], [0.17, 0.33], [0.22, 0.5], [0.17, 0.74], [0.04, 0.86], [0.07, 0.6]);
  p('#a9bdb0', [0.17, 0.42], [0.25, 0.31], [0.4, 0.29], [0.56, 0.36], [0.55, 0.52], [0.36, 0.56], [0.2, 0.62]), oval(g, w, h, '#6d7f7b', 0.3, 0.34, 0.11, 0.045);
  p('#2f69a8', [0.57, 0.42], [0.84, 0.42], [1, 0.62], [0.96, 0.66], [0.8, 0.63], [0.74, 0.74], [0.47, 0.76], [0.48, 0.55]);
  p('#5d7fa0', [0.5, 0.5], [0.6, 0.46], [0.6, 0.72], [0.48, 0.74]), p('#26303c', [0.55, 0.66], [0.68, 0.6], [0.66, 0.86], [0.5, 0.86]);
  oval(g, w, h, '#b5404a', 0.3, 0.6, 0.15, 0.08, -0.4), oval(g, w, h, '#4e7d74', 0.36, 0.55, 0.12, 0.05), oval(g, w, h, '#28548a', 0.31, 0.68, 0.13, 0.1, 0.3), oval(g, w, h, '#d08a55', 0.33, 0.67, 0.1, 0.085, 0.3);
  p('#e9e7e1', [0.42, 0.68], [0.5, 0.64], [0.47, 0.8], [0.38, 0.78]);
  p('#25272e', [0.62, 0.2], [0.58, 0.26], [0.36, 0.24], [0.34, 0.2], [0.5, 0.19]), p('#dcae98', [0.35, 0.2], [0.35, 0.235], [0.25, 0.2], [0.27, 0.17]);
  p('#eceae5', [0.6, 0.19], [0.78, 0.18], [0.84, 0.28], [0.82, 0.36], [0.57, 0.36]), p('#24262e', [0.78, 0.18], [0.88, 0.22], [1, 0.33], [0.88, 0.42], [0.83, 0.39], [0.88, 0.33], [0.79, 0.27]);
  p(RED, [0.56, 0.35], [0.83, 0.34], [0.84, 0.41], [0.55, 0.425]), p('#24262e', [0.54, 0.34], [0.64, 0.35], [0.62, 0.41], [0.55, 0.39]);
  oval(g, w, h, '#c22f3c', 0.71, 0.12, 0.105, 0.075, 0.3), p('#c22f3c', [0.62, 0.14], [0.8, 0.13], [0.79, 0.2], [0.66, 0.21]), oval(g, w, h, '#e0b8a4', 0.665, 0.125, 0.04, 0.036);
  p('#1f2229', [0.64, 0.63], [1, 0.63], [1, 0.74], [0.9, 0.71], [0.74, 0.72]), ground0(g, w * 0.86, h * 0.74, w * 0.06, h * 0.14, RED), ground0(g, w * 0.92, h * 0.74, w * 0.08, h * 0.14, BLUE);
  p(RED, [0.26, 0.8], [0.48, 0.76], [0.52, 0.87], [0.28, 0.87]), p('#b9766a', [0.7, 0.8], [0.84, 0.78], [0.88, 0.9], [0.68, 0.9]);
  ground0(g, 0, h * 0.88, w, h * 0.12, '#d3d5d2'), ground0(g, 0, h * 0.88, w * 0.12, h * 0.12, BLUE), ground0(g, w * 0.12, h * 0.94, w * 0.16, h * 0.06, RED);
  for (const x of [0.13, 0.31]) lattice(g, w * x, h * 0.8, w * 0.13, h * 0.12, 4, 7);
  tag(g, w * 0.34, h * 0.9, w * 0.62, h * 0.08, '#c9ccca', '#4b4f52', 77);
}
/** A gallery without glass: its sunlit ceiling and the dark of its back wall. */
const gallery = (g, w, h) => { ground(g, w, h, '#8d7447'); poly(g, w, h, '#d9b978', [0, 0], [1, 0], [0.86, 0.42], [0.14, 0.42]), poly(g, w, h, '#b7985f', [0, 0], [0.14, 0.42], [0.14, 1], [0, 1]), ground0(g, w * 0.3, h * 0.5, w * 0.5, h * 0.5, '#5d503a'); };
const school = (g, w, h) => {
  ground(g, w, h, '#d9d8d2'); const n = 4;
  for (let k = 0; k < n; k++) { const x = (k * w) / n + 3; ground0(g, x, 4, w / n - 6, h * 0.26, '#6f7f8b'), ground0(g, x, h * 0.34, w / n - 6, h * 0.6, k % 2 ? '#6b7680' : '#828b90'), ground0(g, x + 4, h * 0.36, w / n - 22, h * 0.56, 'rgba(205,212,214,.35)'); }
};
const door = (g, w, h) => { ground(g, w, h, '#dfe3dc'), ground0(g, w * 0.08, h * 0.24, w * 0.84, h * 0.76, '#2f8a68'), ground0(g, w * 0.49, h * 0.24, 3, h * 0.76, '#1f5e47'), lattice(g, w * 0.08, h * 0.04, w * 0.84, h * 0.18, 7, 2); };
const entry = (g, w, h) => { ground(g, w, h, '#1d2b4c'); ground0(g, w * 0.3, h * 0.2, w * 0.45, h * 0.8, '#141a2b'), specks(g, w, h * 0.35, h, ['#2f5b9a', '#40508a', '#23406b'], 12, 5); };
const plaque = (g, w, h) => { ground(g, w, h, '#2b559c'), (g.fillStyle = '#dfe6f0'); for (const [y, a] of [[0.2, 0.7], [0.45, 0.4], [0.7, 0.62]]) for (let x = 0; x < a * w; x += 7) g.fillRect(w * (0.5 - a / 2) + x, h * y, 5, h * 0.12); };
const bird = (g, w, h) => {
  ground(g, w, h, '#b73a2b'), oval(g, w, h, '#e3b57d', 0.68, 0.1, 0.16, 0.08), oval(g, w, h, '#2b2a33', 0.46, 0.34, 0.24, 0.1, 0.5), oval(g, w, h, '#2b2a33', 0.68, 0.24, 0.12, 0.06), poly(g, w, h, '#2b2a33', [0.3, 0.32], [0.1, 0.52], [0.36, 0.44]), poly(g, w, h, '#e6d9c4', [0.78, 0.23], [0.94, 0.21], [0.79, 0.27]);
  oval(g, w, h, '#4c86b3', 0.45, 0.72, 0.24, 0.12), poly(g, w, h, '#e0a23b', [0.45, 0.72], [0.68, 0.7], [0.5, 0.84]), poly(g, w, h, '#e8e0d2', [0.45, 0.72], [0.24, 0.68], [0.42, 0.6]);
};
const boat = (g, w, h) => {
  ground(g, w, h, '#3f5f4c'), (g.fillStyle = '#dfe5dc'); for (let k = 0; k < 7; k++) g.fillRect(w * (0.24 + 0.07 * k), h * 0.07, w * 0.045, h * 0.035);
  ground0(g, w * 0.38, h * 0.17, w * 0.24, h * 0.13, '#c9c6b4'), poly(g, w, h, '#2f5488', [0.2, 0.66], [0.8, 0.66], [0.88, 1], [0.12, 1]), oval(g, w, h, '#e2bd9c', 0.5, 0.52, 0.22, 0.13), oval(g, w, h, '#1e1f22', 0.5, 0.44, 0.27, 0.11), poly(g, w, h, '#e8b83c', [0.28, 0.72], [0.74, 0.72], [0.74, 0.95], [0.28, 0.95]), poly(g, w, h, '#c4452f', [0.36, 0.86], [0.66, 0.86], [0.6, 0.92], [0.42, 0.92]), poly(g, w, h, '#f2ede0', [0.5, 0.75], [0.5, 0.85], [0.62, 0.85]);
};

const GREY = 0xe0dcd2, WHITE = 0xe6e1d5, PIPE = 0x9fa09a, BEIGE = 0xcfc3ab, TEAL = 0x7fb8a4, PEACH = 0xdcb692;
const bays = [4.1, 7.75, 11.35, 14.75, 18.2, 21.5];
const hoops = [0.8, 4.6, 7.2, 9.8, 12.4, 15, 17.6, 20.2, 24.6, 28.6];
const school26910 = {
  name: 'kypselis-fokionos-h10 school', at: AT, seed: 26910, levels: 3, gf: 3.5, fh: 3.3, back: 0, first: 9, paint: GREY, slab: [0.2, GREY], worn: { N: 0.25, F: 0.3, T: 0.25, W: 0.15 },
  ring: [[29.2, -7.1, 1], [1.9, 17.4, 1], [-5.1, 6.5, 1], [10.5, -7.7, 1], [8.7, -9.7, 1], [27.4, -26, 0], [35, -19.3, 2], [32.6, -16.8, 2], [37.6, -10.6, 2], [34.5, -8, 1], [31.5, -10.4, 2], [28.6, -7.7, 2]],
  frames: {
    S: { wall: 0 }, W: { wall: 1 }, N: { wall: 2 }, T: { wall: 3 }, F: { wall: 4 }, A: { wall: 4, from: [3.7, -2.7], to: [24.8, -2.7] }, end: { wall: 4, from: [3.7, 0], to: [3.7, -2.7] },
    Y1: { wall: 1, from: [0, 0], to: [0.16, 9.4] }, Y2: { wall: 1, from: [0.16, 9.4], to: [5.6, 7.9] }, Y3: { wall: 1, from: [5.6, 7.9], to: [12.9, 0.1] },
  },
  storeys: { 0: [[36.68, 'blind', { tint: WHITE }]], 1: [[12.95, 'blind', { tint: WHITE }]], 2: [[21.09, 'blind']], 3: [[2.69, 'blind']], 4: [[24.8, 'blind']], 9: [[3.84, 'blind']] },
  plain: [['S', 0, null, -0.8, 3.5, 0, WHITE], ['W', 0, null, -0.8, 3.5, 0, WHITE], ['N', 0, null, -0.8, 3.5, 0, GREY], ['F', 0, 3.7, -0.8, 3.5, 0, GREY], ['A', 0, null, -0.8, 3.5, 0, 0xcdb98a], ['end', 0, null, -0.8, 3.5, 0, 0x4a4a55]],
  panes: [],
  boxes: [
    ...[7.2, 10.8, 14.3, 17.7, 21.1, 24.3].flatMap((u) => [['F', u, u + 0.5, 1.95, 3, -0.5, 0, GREY], ['F', u, u + 0.5, 0.75, 1.95, -0.5, 0, 0x2f74a6], ['F', u, u + 0.5, -0.8, 0.75, -0.5, 0, 0x3f8f5c]]),
    ['F', 3.7, 24.8, 3, 3.5, -0.3, 0, GREY], ['T', 0, 2.69, 3, 3.5, -0.3, 0, GREY],
    ...[7.45, 11.05, 14.55, 17.95, 21.35].map((u) => ['F', u - 0.08, u + 0.08, 3, 10.1, 0, 0.14, PIPE]), ['F', 3.35, 3.5, -0.8, 10.6, 0, 0.14, PIPE],
    ['F', 3.7, 24.8, 10.1, 11, -0.25, 0, GREY], ['T', 0.26, 2.69, 10.1, 11, -0.25, 0, GREY],
    ...bays.flatMap((u) => [4.05, 7.35].map((y) => ['F', u - 0.05, u + 3, y - 0.1, y, 0, 0.1, 0xb9b4a8])),
    ['N', 6.2, 6.35, 0, 9.9, 0, 0.13, PIPE], ['N', 20.45, 20.6, 0, 9.9, 0, 0.13, PIPE], ['N', 10.38, 10.56, -0.8, 10.1, 0, 0.12, GREY],
    ['S', 14.6, 14.85, -0.8, 10.5, 0, 0.3, PEACH], ['S', 20.7, 22.2, -0.8, 11.2, 0, 0.7, PEACH], ['S', 20.68, 22.22, 5.7, 7.25, 0, 0.72, TEAL], ['S', 14.85, 20.7, 5.7, 7.25, 0, 0.04, TEAL], ['S', 22.2, 36.68, 5.95, 7.05, 0, 0.04, TEAL],
    ['S', 26.4, 26.6, 0, 10.1, 0, 0.2, PEACH], ['S', 30.6, 30.8, 0, 10.1, 0, 0.2, PEACH], ['S', 34.4, 34.6, 0, 10.1, 0, 0.2, PEACH],
    ['Y1', 0.02, 9.4, -0.8, 2.1, -0.2, 0, 0x8f9a3a], ['Y2', 0, 5.64, -0.8, 2.1, -0.2, 0, 0x4b4d52], ['Y3', 0, 10.6, -0.8, 2.1, -0.2, 0, 0x9a968e],
    ['S', 5.6, 7.7, -0.8, 2.4, 5.4, 5.6, 0xb73a2b], ['S', 7.7, 9, -0.8, 2.3, 5.4, 5.6, 0xd9cf45], ['S', 9, 11.2, -0.8, 2.3, 5.4, 5.6, 0x3f5f4c],
    ...hoops.flatMap((u) => [['N', u, u + 0.09, -0.8, 0.4, 4.45, 4.52, BEIGE], ['N', u + 1.5, u + 1.59, -0.8, 0.4, 4.45, 4.52, BEIGE], ['N', u, u + 1.59, 0.4, 0.47, 4.45, 4.52, BEIGE]]),
  ],
  floors: [['F', [[3.7, 0], [24.8, 0], [24.8, -2.7], [3.7, -2.7]], 3.02, false, 0xb9ad90], ['W', [[0, 0], [0.16, 9.4], [5.6, 7.9], [12.9, 0]], 0.05, true, 0xa39c8f]],
  rails: [['Y2', 0, 5.64, 2.1, 1.7, -0.1, 'bars', BEIGE], ['Y3', 0, 10.6, 2.1, 1.7, -0.1, 'bars', BEIGE], ['S', 11.3, 24, -0.2, 2.3, 5.5, 'bars', 0x23272a], ['S', 0, 5.5, -0.2, 2.3, 5.5, 'bars', BEIGE]],
  boards: [
    ...bays.flatMap((u) => [4.05, 7.35].map((y) => ['F', u, u + 2.95, y, y + 1.6, 0.05, 'school'])),
    ['A', 0, 10.55, 0, 3, 0.05, 'under1'], ['A', 10.55, 21.1, 0, 3, 0.05, 'under2'],
    ['N', 0, 7.6, 0, 3, 0.05, 'under3'], ['N', 7.7, 10.1, 0, 2.95, 0.05, 'entry'], ['N', 7.8, 8.95, 3.15, 3.85, 0.06, 'plaque'],
    ...[4.35, 7.6].flatMap((y) => [['N', 4.5, 5.9, y, y + 1.4, 0.05, 'lattice'], ['N', 6.7, 9.7, y, y + 1.4, 0.05, 'lattice2'], ['N', 17.75, 20.2, y - 0.1, y + 1.6, 0.05, 'gallery']]),
    ['N', 10.6, 17.6, 0, 10.05, 0.05, 'mural'], ['N', 17.8, 18.8, 1, 2.7, 0.06, 'lattice'], ['N', 19.2, 20.2, 1, 2.7, 0.06, 'lattice'], ['N', 17.65, 21.05, 0, 0.95, 0.05, 'pale'],
    ...[4.25, 7.5].flatMap((y) => [0.3, 3.5, 6.7, 9.9].map((u) => ['W', u, u + 2.75, y, y + 1.75, 0.05, 'gallery'])),
    ['W', 2.6, 4.6, 0, 2.6, 0.05, 'door'], ['W', 5.6, 6.6, 0.8, 2.7, 0.05, 'lattice'], ['W', 7.4, 8.4, 0.8, 2.7, 0.05, 'lattice'],
    ...[4.25, 7.5].map((y) => ['S', 1.9, 5, y, y + 1.75, 0.05, 'gallery']), ['S', 1.7, 3.5, 1.4, 2.7, 0.05, 'lattice2'], ['S', 9.7, 12.7, 1.4, 2.7, 0.05, 'lattice2'], ['S', 15, 16.8, 0, 2.6, 0.05, 'door'],
    ...[14.95, 17.8, 23, 27, 31.1].flatMap((u) => [4.15, 7.35].map((y) => ['S', u, u + 2.8, y, y + 1.5, 0.05, 'school'])), ...[23, 27, 31.1].map((u) => ['S', u, u + 2.8, 1.3, 2.8, 0.05, 'lattice2']),
    ['Y1', 0.02, 9.42, 0, 2.05, 0.03, 'yellow'], ['Y2', 0.03, 5.6, 0, 2.05, 0.03, 'black'], ['Y3', 3, 8, 0.2, 1.9, 0.03, 'scrawl'],
    ['S', 5.62, 7.68, 0, 2.35, 5.63, 'bird'], ['S', 9.02, 11.18, 0, 2.25, 5.63, 'boat'],
  ],
  pictures: {
    school: [180, 98, school], gallery: [150, 90, gallery], door: [120, 156, door], entry: [130, 160, entry], plaque: [110, 67, plaque], mural: [448, 640, mural],
    lattice: [70, 90, (g, w, h) => lattice(g, 2, 2, w - 4, h - 4, 5, 6)], lattice2: [160, 76, (g, w, h) => lattice(g, 2, 2, w - 4, h - 4, 10, 5)],
    under1: [630, 180, under(10.55, 3, [[0.4, 3, 2.75, 2.2, 6, 1], [3.9, 6.5, 2.75, 2.2, 6, 1], [7.3, 10, 2.75, 2.2, 6, 1]], [[0.2, 3, '#b5533f', '#2a1a22'], [3.4, 6.8, '#9aa39c', '#16181a'], [7.2, 10.4, '#c97f78', '#141416']], 11)],
    under2: [630, 180, under(10.55, 3, [[3.6, 4.9, 2.7, 1.2, 5, 6], [5.7, 7, 2.7, 1.2, 5, 6], [7.9, 9.3, 2.7, 1.2, 5, 6]], [[0.1, 3.2, '#e0837a', '#17181b'], [3.5, 6.6, '#d8d8cf', '#1b1c20'], [7, 10.4, '#c9a3b4', '#3a1c30']], 23)],
    under3: [456, 180, (g, w, h) => { under(7.6, 3, [[4.6, 5.9, 2.7, 1.2, 5, 6]], [[0.2, 4, '#d5dad8', '#2b3140'], [4.4, 7.4, '#c93b3b', '#5e161c']], 41)(g, w, h); }],
    pale: [200, 56, wall('#cfd0ca', ['#b9bcb8', '#dcdcd6'], [[0.04, 0.96, '#aeb2b0', '#3f4346']], 7)], yellow: [560, 123, wall('#a9a52c', ['#c9b92f', '#5f8a3a', '#d6c23a', '#7d9a35'], [[0.03, 0.97, '#17181a', '#d8b02c']], 13)],
    black: [360, 132, wall('#26282c', ['#33507c', '#1a1b1e', '#4d5560'], [[0.02, 0.45, '#e4e4e0', '#0f1012'], [0.5, 0.97, '#3c4a63', '#101116']], 19)], scrawl: [300, 102, wall('#9a968e', ['#8f8b83', '#a6a29a'], [[0.1, 0.35, '#8b4a4a', '#8f8b83'], [0.45, 0.85, '#2b2b2d', '#8f8b83']], 29)],
    bird: [165, 188, bird], boat: [172, 180, boat],
  },
  street: [
    ['clear', 'N', -0.7, 4, 1.5, 'tree'], ['clear', 'N', 7.8, 4, 1.5, 'tree'],
    ['orange', 'N', 2.7, 3.8, 0.9], ['orange', 'N', 23.4, 3.8, 0.85], ['orange', 'N', 27.2, 3.8, 0.85], ['orange', 'N', 30.4, 3.8, 0.95],
    ...[1, 4.5, 8, 11.5, 15, 18.5, 22].map((u) => ['clear', 'S', u, 6.8, 2.4, 'fence']),
    ['thicket', 'S', 1.2, 4.2, 0.55], ['thicket', 'S', 3.4, 4.2, 0.55], ['mulberry', 'S', 5.2, 2.2, 0.6], ['thicket', 'S', 15, 4.2, 0.6], ['thicket', 'S', 18, 4.2, 0.6],
  ],
};

export const PORTRAITS = { '18_17': { 26910: school26910 } };
