// Πατησίων, the closed «Angela» with the fluted drum on its corner. Measured on Mapillary 135479305677958, 177843451341360, 344119880837970, 490062222623656 and 542282120619628 (February 2022).
// The camera stood nearer to the side street than the map says, so widths and heights of that front are taken from two photos and come out smaller than on one alone.
// The ring is only the high block that stands back, since a house has one height: the low wing, the side street and the drum are boxes and rounds before it.
// The flats of that block were a bare white frame under a crane, so they are boxes too: storeys of the game would come out glazed.
import { ground, says } from './draw.js';

const AT = [66, -4608];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const CREAM = 0xe9dfb4, TRIM = 0xd9d0b2, ORANGE = 0xd9904f, SALMON = 0xb9694a, SLAB = 0xb5ab9a, PILLAR = 0xc4b8a4, WHITE = 0xece8df, RED = 0xa9543a;

const sheets = (g, x, y, w, h, col = '#9a9792', dark = 'rgba(50,48,46,.3)') => { (g.fillStyle = col), g.fillRect(x, y, w, h), (g.fillStyle = dark); for (let k = x; k < x + w; k += 6) g.fillRect(k, y, 2.5, h); };
/** Tags that nobody can read: strokes only. */
const scrawl = (g, x, y, w, h, col, thick, n, seed) => {
  const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = thick), (g.lineJoin = 'round'), (g.lineCap = 'round');
  for (let k = 0; k < n; k++) { const a = x + (w * (k + 0.2)) / n, b = (w / n) * 0.8; g.beginPath(), g.moveTo(a, y + h * r()); for (let j = 0; j < 4; j++) g.quadraticCurveTo(a + b * r(), y + h * r(), a + b * r(), y + h * r()); g.stroke(); }
};
/** Fat blocks with an outline, as on the fence, without being letters. */
const blocks = (g, x, y, w, h, n, fills, line, seed) => {
  const r = dice(seed), b = w / n; (g.lineJoin = 'round'), scrawl(g, x - b * 0.1, y, w * 1.04, h, line, h * 0.05, n * 2, seed + 40);
  for (let k = 0; k < n; k++) {
    const a = x + k * b, s = b * 0.22 * (k % 2 ? 1 : -1); g.beginPath(), g.moveTo(a + s, y + h * 0.12 * r()), g.lineTo(a + b * 0.95, y + h * 0.15 * r()), g.lineTo(a + b * 0.7, y + h * 0.5), g.lineTo(a + b * 1.05 - s, y + h * (0.86 + 0.14 * r())), g.lineTo(a + b * 0.1, y + h * 0.97), g.lineTo(a + b * 0.3, y + h * 0.45), g.closePath();
    (g.strokeStyle = line), (g.lineWidth = h * 0.075), g.stroke(), (g.fillStyle = fills[k % fills.length]), g.fill();
    for (let j = 0; j < 7; j++) (g.fillStyle = ['#5e6f62', '#9db03f', '#4d9a9a'][j % 3]), g.beginPath(), g.arc(a + b * (0.25 + 0.5 * r()), y + h * (0.12 + 0.74 * r()), h * 0.035 * (0.6 + r()), 0, 7), g.fill();
  }
  scrawl(g, x, y + h * 0.1, w, h * 0.8, line, h * 0.03, n, seed + 11), (g.fillStyle = 'rgba(30,24,22,.2)'), g.fillRect(x - b, y - h, w + 2 * b, h * 3);
};
function wild(g, w, h) {
  ground(g, w, h, '#0f0d0e'), (g.fillStyle = '#5f564e'), g.fillRect(0, 0, w * 0.4, h), sheets(g, w * 0.4, h * 0.22, w * 0.6, h * 0.78);
  (g.fillStyle = '#1b1718'), g.fillRect(w * 0.6, h * 0.22, 3, h * 0.78);
  blocks(g, w * 0.03, h * 0.3, w * 0.55, h * 0.64, 4, ['#cfcbb8', '#d6d2c0', '#a3a94c', '#8d9a45'], '#7a1f48', 5);
  scrawl(g, w * 0.6, h * 0.4, w * 0.1, h * 0.4, '#a52a4a', 3, 3, 9), scrawl(g, w * 0.64, h * 0.6, w * 0.12, h * 0.25, '#1f1d1d', 4, 3, 3);
  (g.fillStyle = '#a89c8c'), g.fillRect(w * 0.77, 0, w * 0.06, h), scrawl(g, w * 0.775, h * 0.38, w * 0.05, h * 0.3, '#c1262f', 4, 1, 8);
}
function bay(g, w, h) {
  ground(g, w, h, '#151213'), sheets(g, 0, h * 0.18, w, h * 0.82, '#8a8783'), (g.fillStyle = '#a89c8c'), g.fillRect(0, 0, w * 0.1, h), scrawl(g, w * 0.01, h * 0.38, w * 0.08, h * 0.3, '#c1262f', 4, 1, 8);
  (g.fillStyle = '#2a1c1b'), g.fillRect(w * 0.14, h * 0.62, w * 0.62, h * 0.15), (g.fillStyle = '#d0a92c'), g.fillRect(w * 0.55, h * 0.36, w * 0.17, h * 0.26), (g.fillStyle = '#eee'), g.beginPath(), g.arc(w * 0.635, h * 0.45, h * 0.06, 0, 7), g.fill(), (g.strokeStyle = '#b5282c'), (g.lineWidth = 3), g.stroke();
  scrawl(g, w * 0.14, h * 0.36, w * 0.36, h * 0.2, '#b2333a', 4, 4, 21);
}
const green = (seed) => (g, w, h) => { sheets(g, 0, 0, w, h, '#a5a39d'); blocks(g, w * 0.02, h * 0.16, w * 0.94, h * 0.7, 3, ['#3f9a63', '#c9cf4a', '#8cc79a'], '#1d4a35', seed); scrawl(g, 0, h * 0.2, w, h * 0.7, '#1e2421', 4, 3, seed + 3); };
const arcade = (red) => (g, w, h) => {
  ground(g, w, h, '#171415'), sheets(g, 0, h * 0.24, w, h * 0.76, '#8d8780'); (g.fillStyle = '#9c8f82'); for (const x of [0, 0.32, 0.66, 0.97]) g.fillRect(w * x, 0, w * 0.03, h);
  if (red) blocks(g, w * 0.06, h * 0.36, w * 0.56, h * 0.55, 6, ['#a32631', '#b83a40'], '#4a1418', 13), scrawl(g, w * 0.69, h * 0.4, w * 0.26, h * 0.45, '#b9343c', 4, 5, 6);
  else scrawl(g, w * 0.05, h * 0.4, w * 0.9, h * 0.45, '#26221f', 5, 13, 31);
};
/** Milky glass in thin frames, blind from the street even by day. */
const glass = (n, rows, open) => (g, w, h) => {
  const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#a9b3b6'), f.addColorStop(1, '#8b979c'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  if (open) (g.fillStyle = '#231f1e'), g.fillRect(w * 0.27, h * 0.05, w * 0.46, h * 0.95), (g.fillStyle = '#6e3527'), g.fillRect(w * 0.3, h * 0.45, w * 0.4, 4), g.fillRect(w * 0.3, h * 0.65, w * 0.4, 4);
  g.fillStyle = '#6d7679'; for (let k = 0; k <= n; k++) if (!open || k < 3 || k > n - 3) g.fillRect((w * k) / n - 1.5, 0, 3, h);
  for (let k = 0; k < n; k++) if (!open || k < 2 || k >= n - 2) for (let j = 1; j < rows; j++) g.fillRect((w * k) / n, h * ((j + (k % 2) * 0.35) / rows), w / n, 2.5);
  (g.strokeStyle = '#cfc7ae'), (g.lineWidth = 5), g.strokeRect(0, 0, w, h);
};
function angela(g, w, h) {
  ground(g, w, h, '#e9dfb4'); (g.strokeStyle = '#c3b88f'), (g.lineWidth = 2);
  for (let k = 0; k < 7; k++) { g.beginPath(); for (let x = 0; x <= w; x += 8) g.lineTo(x, h * (0.12 + 0.125 * k) + Math.sin(x / 38 + k) * h * 0.035); g.stroke(); }
  g.save(), g.translate(w * 0.54, h * 0.55), g.rotate(-0.13), g.transform(1, 0, -0.3, 1, 0, 0), says(g, 'Angela', 5, 7, w * 0.8, 'brush', h * 0.66, '#9b8f6e'), says(g, 'Angela', 0, 0, w * 0.8, 'brush', h * 0.66, '#c4472f');
  (g.strokeStyle = '#c4472f'), (g.lineWidth = 9), (g.lineJoin = 'round'), g.strokeText('Angela', 0, 0, w * 0.8), g.restore();
  g.fillStyle = '#c4472f'; for (let k = 0; k < 5; k++) g.beginPath(), g.arc(w * 0.09 + Math.cos(k * 1.257) * h * 0.07, h * 0.36 + Math.sin(k * 1.257) * h * 0.07, h * 0.055, 0, 7), g.fill();
}

// The drum: its middle in metres along and out of the front on Πατησίων, and lobes round it
const cu = 42.15, co = -7.54, rad = Math.PI / 180;
const on = (r, a, t = 0) => [cu + r * Math.sin(a * rad) + t * Math.cos(a * rad), co + r * Math.cos(a * rad) - t * Math.sin(a * rad)];
const lobes = Array.from({ length: 11 }, (_, k) => -45 + 18 * k), slits = [9, 27, 45, 63], fence = [-22, 6, 34, 62, 90];
// Fronts of the low wing, in metres of the southern half of the high block's street wall; that wall runs from u 22 to 40 of the front on Πατησίων, 5.5 m behind it
const E = [-0.0364, 0.99934], OUT = [-0.99934, -0.0364];
const at = (u, o) => [1.4 + E[0] * u + OUT[0] * o, -35.4 + E[1] * u + OUT[1] * o];
const here = (x, z) => [(x - 1.4) * E[0] + (z + 35.4) * E[1] - 22, (x - 1.4) * OUT[0] + (z + 35.4) * OUT[1] + 5.5];
const move = ([u, o]) => [u - 22, o + 5.5];
const FLOORS = [11.8, 14.8, 17.8, 20.8, 23.8], BLOCKS = [[4.1, 14.3, 9.6], [15.5, 23.2, 18.8], [28.3, 40, 34.6]];

const house = {
  name: 'patision-h8 angela', at: AT, seed: 30577, levels: 7, gf: 4.1, fh: 3.28, back: 0, first: 9, paint: WHITE, slab: [0.2, SLAB], worn: 0.25,
  ring: [[...at(40, -5.5), 1], [...at(22, -5.5), 1], [...at(4.1, -5.5), 0], [...at(4.1, -13), 0], [...at(22, -13), 0], [...at(40, -13), 0]],
  frames: {
    H: { wall: 0 }, J: { wall: 1 }, W: { wall: 0, from: move([0, 0]), to: move([41.23, 0]) }, A: { wall: 0, from: move([0, -4]), to: move([41.1, -4]) }, end: { wall: 0, from: move([0, 0]), to: move([0, -4]) },
    K: { wall: 0, from: here(7.4, 10.42), to: here(20.3, 11.7) }, S: { wall: 0, from: here(-0.1, 5.8), to: here(3.9, 5.8) },
    ...Object.fromEntries(slits.map((a, k) => ['L' + k, { wall: 0, from: move(on(3.5, a, -0.5)), to: move(on(3.5, a, 0.5)) }])),
    ...Object.fromEntries(fence.slice(1).map((a, k) => ['G' + k, { wall: 0, from: move(on(3.6, fence[k])), to: move(on(3.6, a)) }])),
  },
  storeys: { 0: [[18, 'blind']], 1: [[17.9, 'blind']] },
  plain: [['H', 0, null, -0.8, 4.1, 0, 0x8f8579], ['J', 0, null, -0.8, 4.1, 0, 0x8f8579], ['end', 0, null, -0.8, 4.1, 0, 0xa89d8e]],
  rounds: [
    ['W', cu, co, 3.2, -0.8, 12.15, 0xe2d8ae], ['W', cu, co, 4.45, 3.83, 4.12, SLAB], ['W', cu, co, 3.45, 3.2, 3.83, 0x9d9184], ['W', cu, co, 3.3, 2.5, 3.2, 0x1c1819],
    ...lobes.map((a) => ['W', ...on(2.5, a), 1, 4.12, 12.3, CREAM]),
    ...[7, 10.8, 14.6, 18.5, 22.4, 26.3, 30].map((u) => ['W', u, -0.42, 0.34, -0.8, 4.08, PILLAR]),
  ],
  boxes: [
    ['W', 0, 6.9, 4.08, 9.9, -5.6, 0, CREAM], ['W', 6.9, 30.4, 4.08, 9, -5.6, 0, ORANGE], ['W', 30.4, 41.23, 4.08, 9.9, -5.6, 0, CREAM], ['W', 0.02, 41.1, -0.8, 4.08, -5.6, -4, 0x8f8579],
    ['W', 0.03, 4.3, -0.8, 9.01, -16, -5.5, 0xd5cdb4], ['W', 1.5, 19, -0.8, 9.02, -20, -12.9, 0xd5cdb4], ['W', 39, 42.2, -0.8, 9.6, -8, -4.02, CREAM], ['K', 0, 12.96, -0.8, 9.9, -19.5, 0, CREAM], ['K', 2.8, 7.2, 4.1, 9.7, 0, 0.03, SALMON],
    ...[0.3, 3.5, 33.6, 37.2, 40.55].map((u) => ['W', u, u + 0.65, -0.8, 4.08, -0.7, -0.03, PILLAR]),
    ['W', 0, 41.6, 3.85, 4.1, 0, 0.9, SLAB], ['S', 0, 3.9, 3.86, 4.09, 0, 0.8, SLAB], ['K', 0, 12.96, 3.85, 4.1, 0, 1, SLAB],
    ['W', 0, 6.95, 9.7, 9.92, 0, 0.45, TRIM], ['W', 30.35, 41.6, 9.7, 9.92, 0, 0.45, TRIM], ['S', 0, 4, 9.69, 9.91, 0, 0.45, TRIM], ['K', 0.6, 12.96, 9.7, 9.92, 0, 0.7, TRIM], ['W', 6.95, 30.35, 8.82, 9.04, 0, 0.35, 0xe0a56c],
    ['S', 0.6, 3.1, 4.1, 7.95, 0, 0.3, CREAM], ['S', 0.4, 3.3, 7.95, 8.13, 0, 0.6, TRIM],
    ['K', 0.2, 2.2, 4.1, 7.75, 0, 0.35, CREAM], ['K', 0, 2.45, 7.75, 7.93, 0, 0.65, TRIM], ['K', 7.75, 10, 4.1, 7.75, 0, 0.35, CREAM], ['K', 7.5, 10.25, 7.75, 7.93, 0, 0.65, TRIM],
    ['W', 26.9, 28.2, 9, 23.7, -5.5, -3, RED], ...FLOORS.map((y) => ['W', 23.3, 26.9, y - 0.9, y, -5.5, -3.6, 0xb9b8b3]),
    ...BLOCKS.flatMap(([a, z, m], b) => [
      ...FLOORS.map((y) => ['W', a, z, y - 0.3, y, -5.5, -2.5, WHITE]),
      ...[a, m, z - 0.25].map((u) => ['W', u, u + 0.25, 11.8, 23.5, -2.95, -2.52, WHITE]),
      ...FLOORS.slice(0, 4).map((y, k) => ['W', ...((k + b) % 2 ? [a + 0.4, a + 3] : [m - 2.7, m - 0.1]), y + 0.05, y + 0.85, -2.7, -2.15, WHITE]),
      ['W', a + 0.8, m - 0.8, 11.8, 23.4, -5.5, -5.44, RED],
      ...FLOORS.slice(0, 4).map((y) => ['W', m + 0.8, z - 0.9, y, y + 2.3, -5.5, -5.43, 0x4a4541]),
    ]),
  ],
  rails: [...BLOCKS.flatMap(([a, z]) => FLOORS.slice(0, 4).map((y) => ['W', a + 0.3, z - 0.3, y, 0.95, -2.75, 'bars', 0x8d8a86])), ['W', 7, 30.3, 9.04, 0.8, -0.3, 'bars', 0x9a938a]],
  boards: [
    ...[7.5, 11.3, 15.2, 19.1, 23, 26.9].map((u) => ['W', u, u + 2.75, 4.95, 6.6, 0.05, 'wide']),
    ...[[2.4, 3.8], [4.9, 6.2], [30.9, 32.3], [38.8, 40.4]].map(([a, z]) => ['W', a, z, 5, 8, 0.05, 'tall']), ['W', 32.7, 38.4, 5.3, 8.4, 0.05, 'angela'],
    ['S', 1, 2.7, 5.1, 7.6, 0.34, 'tall'], ['K', 0.55, 1.85, 5, 7.45, 0.39, 'tall'], ['K', 8.2, 9.6, 5, 7.45, 0.39, 'tall'], ['K', 10.9, 11.4, 5, 6.5, 0.04, 'slit'],
    ['K', 3.5, 6.6, 6.25, 7.8, 0.07, 'wide'], ['K', 3.5, 6.6, 4.15, 5.5, 0.07, 'broken'],
    ...slits.map((a, k) => ['L' + k, 0.2, 0.8, 5, 7.3, 0.07, 'slit']), ...[0, 1, 2, 3].map((k) => ['G' + k, 0, 1.74, 0, 2.8, 0.03, k % 2 ? 'greenA' : 'greenB']),
    ['K', 0, 7.5, 0, 3.83, 0.05, 'wild'], ['K', 7.5, 12.9, 0, 3.83, 0.05, 'bay'], ['A', 31, 41, 0, 3.8, 0.05, 'red'], ['A', 0.2, 10.2, 0, 3.8, 0.05, 'black'], ['A', 10.4, 20.4, 0, 3.8, 0.05, 'black'], ['A', 20.6, 30.6, 0, 3.8, 0.05, 'black'],
  ],
  pictures: { wide: [180, 108, glass(6, 2)], broken: [186, 81, glass(8, 2, true)], tall: [96, 190, glass(3, 4)], slit: [44, 160, glass(1, 3)], angela: [570, 310, angela], wild: [690, 352, wild], bay: [380, 270, bay], greenA: [174, 280, green(7)], greenB: [174, 280, green(19)], red: [600, 228, arcade(true)], black: [600, 228, arcade(false)] },
  street: [...[7, 12, 17, 21, 26, 32, 36.5, 40.6].map((u) => ['mulberry', 'W', u, 2.5, u > 40 ? 0.55 : 0.85]), ['bollard', 'S', 0.4, 4.2]],
};

export const PORTRAITS = { '18_8': { 30577: house } };
