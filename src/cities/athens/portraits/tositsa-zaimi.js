// Τοσίτσα with Ζαΐμη in Εξάρχεια. Measured on Mapillary 1378997272548570, 1569620583408902, 356999022739337, 1579431305753350, 623590072072342, 526595915392619, 406861247907472, 477837133819820, 143811664773016, 1059800684749859 (November 2021) and 1171800480316434 (April 2022).
// The photos put the walls up to 3 m beside the map's: what is on a front is spread over the length that the map gives it.
import { DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [-76, -1398];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

/** Fat letters of a throw-up that spell nothing. */
const bubbles = (g, x, y, w, h, n, fill, line, seed) => {
  const r = dice(seed), b = w / n;
  for (let k = 0; k < n; k++) {
    const X = x + b * k, t = y + h * 0.12 * r(), a = b * (0.95 + 0.2 * r()), c = h * (0.8 + 0.1 * r()), q = Math.min(a, c) * 0.36;
    g.save(), g.translate(X + a / 2, t + c / 2), g.rotate(0.3 * (r() - 0.5)), g.translate(-X - a / 2, -t - c / 2);
    g.beginPath(), g.moveTo(X + q, t), g.lineTo(X + a - q, t + c * 0.05), g.quadraticCurveTo(X + a, t, X + a, t + q), g.quadraticCurveTo(X + a * 0.78, t + c * 0.5, X + a, t + c - q), g.quadraticCurveTo(X + a, t + c, X + a - q, t + c), g.lineTo(X + q, t + c), g.quadraticCurveTo(X, t + c, X, t + c - q), g.quadraticCurveTo(X + a * 0.14, t + c * 0.5, X, t + q), g.quadraticCurveTo(X, t, X + q, t), g.closePath();
    (g.fillStyle = fill), g.fill(), (g.strokeStyle = line), (g.lineWidth = Math.max(3, h * 0.045)), g.stroke();
    g.beginPath(), g.ellipse(X + a * (0.4 + 0.2 * r()), t + c * 0.34, a * 0.1, c * 0.1, r(), 0, 7), g.moveTo(X + a * 0.3, t + c * (0.6 + 0.1 * r())), g.quadraticCurveTo(X + a * 0.6, t + c * 0.5, X + a * 0.62, t + c * 0.96);
    g.stroke(), g.restore();
  }
};
const tag = (g, x, y, w, h, col, seed, thick = 3) => {
  const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = thick), (g.lineJoin = g.lineCap = 'round');
  for (let k = 0; k < 5; k++) { const X = x + (w * k) / 5, b = w / 5, q = () => X + b * 1.3 * r(), v = () => y + h * r(); g.beginPath(), g.moveTo(X, v()), g.bezierCurveTo(q(), y, q(), y + h, X + b * 0.9, v()), g.bezierCurveTo(q(), v(), q(), v(), q(), v()), g.stroke(); }
};
const ribs = (g, w, h, col, dark, step = 7) => { ground(g, w, h, col), (g.fillStyle = dark); for (let y = 3; y < h; y += step) g.fillRect(0, y, w, 2); };
const dirt = (g, w, h, seed, col = 'rgba(40,34,30,.16)') => { const r = dice(seed); g.fillStyle = col; for (let k = 0; k < 26; k++) g.fillRect(w * r(), h * r(), 5 + 50 * r(), 3 + 24 * r()); };

/* ---- the brown block, SE ---- */
function wall1(g, w, h) {
  ground(g, w, h, '#6f6258'), dirt(g, w, h, 3);
  (g.fillStyle = '#5b5048'), g.fillRect(w * 0.07, 0, w * 0.15, h * 0.4), g.fillRect(w * 0.62, 0, w * 0.28, h * 0.4), (g.fillStyle = '#7b6e62'); for (let y = 4; y < h * 0.4; y += 7) g.fillRect(w * 0.08, y, w * 0.13, 3), g.fillRect(w * 0.63, y, w * 0.26, 3);
  bubbles(g, w * 0.27, h * 0.08, w * 0.34, h * 0.32, 6, '#4b4f45', '#33352f', 8), tag(g, w * 0.66, h * 0.1, w * 0.2, h * 0.2, '#c9b9bb', 9);
  g.lineJoin = 'round';
  bubbles(g, w * 0.02, h * 0.44, w * 0.94, h * 0.5, 8, '#8d2f7e', '#8d2f7e', 21), bubbles(g, w * 0.25, h * 0.33, w * 0.36, h * 0.3, 5, '#b9b52b', '#b9b52b', 5);
  bubbles(g, w * 0.03, h * 0.47, w * 0.5, h * 0.44, 4, '#c3c2c6', '#242127', 21), bubbles(g, w * 0.55, h * 0.45, w * 0.41, h * 0.46, 3, '#bdbcc1', '#242127', 33);
  for (let k = 0; k < 9; k++) (g.fillStyle = '#1f1d20'), g.beginPath(), g.arc(w * (0.05 + 0.11 * k), h * 0.94, 7 + (k % 3) * 3, 0, 7), g.fill();
}
const curls = (g, x, y, w, h, col, n, seed) => { const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = 3); for (let k = 0; k < n; k++) { const X = x + w * r(), Y = y + h * r(), R = 7 + 20 * r(); g.beginPath(), g.arc(X, Y, R, r() * 6, r() * 6 + 4), g.stroke(), g.beginPath(), g.arc(X, Y, R * 0.5, 0, 4), g.stroke(); } };
function murals1(g, w, h) {
  ground(g, w, h, '#5a4f48'), (g.fillStyle = '#17171a'), g.fillRect(0, 0, w * 0.54, h * 0.76); curls(g, w * 0.04, h * 0.1, w * 0.3, h * 0.55, '#a9adb4', 30, 12), tag(g, w * 0.38, h * 0.15, w * 0.12, h * 0.16, '#d9d9da', 14), tag(g, w * 0.39, h * 0.42, w * 0.13, h * 0.16, '#d9d9da', 15);
  (g.fillStyle = '#c9c4ba'), g.fillRect(w * 0.57, 0, w * 0.27, h * 0.78), (g.fillStyle = '#1b1a1b'), g.beginPath(), g.ellipse(w * 0.67, h * 0.42, w * 0.022, h * 0.22, 0, 0, 7), g.arc(w * 0.67, h * 0.17, h * 0.07, 0, 7), g.fill(), g.fillRect(w * 0.78, h * 0.14, 5, h * 0.5), g.fillRect(w * 0.81, h * 0.2, 5, h * 0.44);
  (g.fillStyle = '#a31f24'), g.fillRect(w * 0.84, 0, w * 0.16, h), (g.strokeStyle = '#17171a'), (g.lineWidth = 6), g.beginPath(), g.arc(w * 0.9, h * 0.2, 12, 1, 5), g.stroke(), curls(g, w * 0.92, h * 0.35, w * 0.08, h * 0.5, '#17171a', 9, 5);
  (g.fillStyle = '#6d6259'), g.fillRect(0, h * 0.78, w * 0.82, h * 0.22), (g.fillStyle = '#2f2b29'), g.fillRect(w * 0.06, h * 0.76, w * 0.2, h * 0.24), g.fillRect(w * 0.62, h * 0.8, w * 0.18, h * 0.2), tag(g, w * 0.5, h * 0.82, w * 0.09, h * 0.13, '#191718', 6, 4);
}
function murals2(g, w, h) {
  ground(g, w, h, '#5f544c'), (g.fillStyle = '#a31f24'), g.fillRect(0, 0, w * 0.24, h * 0.95), (g.fillStyle = '#151416'), g.beginPath(), g.ellipse(w * 0.12, h * 0.42, w * 0.07, h * 0.3, 0.4, 0, 7), g.fill(), curls(g, w * 0.05, h * 0.2, w * 0.13, h * 0.5, '#d8c9c2', 12, 9), curls(g, w * 0.02, h * 0.6, w * 0.18, h * 0.26, '#151416', 9, 19);
  (g.fillStyle = '#62715f'), g.fillRect(w * 0.26, h * 0.1, w * 0.26, h * 0.2), (g.fillStyle = '#94654e'), g.fillRect(w * 0.27, h * 0.3, w * 0.24, h * 0.36), (g.fillStyle = '#757f82'), g.fillRect(w * 0.27, h * 0.68, w * 0.36, h * 0.3), bubbles(g, w * 0.54, h * 0.12, w * 0.43, h * 0.6, 5, '#8c857f', '#4b4541', 31);
}
const BROWN = 0x7b6957;
const fl1 = [0, 1, 2].map((k) => 4.1 + 3.1 * k);
const brown = {
  name: 'tositsa-zaimi brown', at: AT, seed: 16994, levels: 6, gf: 4.1, fh: 3.1, back: 2, first: 1, sun: true, paint: BROWN, slab: [0.3, 0x8d7f73], worn: 0.45,
  flats: { rail: 'ornate', iron: 0x3a3532, cloth: false },
  ring: [[1.7, 5.5, 1], [19, 8.7, 0], [16, 24.8, 0], [-1.3, 21.5, 1]],
  frames: { T: { wall: 0 }, Z: { wall: 3 } },
  storeys: { 0: [[4.85, 'flats'], [11.6, 'blind'], [17.64, 'flats']], 3: [[5.6, 'flats'], [12.1, 'blind'], [16.36, 'flats']] },
  plain: [['T', 0, 9.9, -0.8, 4.1, 0, 0x9d9890, 0.75], ['T', 9.9, null, -0.8, 4.1, 0, 0x74665b, 0.5], ['Z', 0, null, -0.8, 4.1, 0, 0x6f6157, 0.6]],
  panes: [['T', 7.9, 9.5, 0, 2.7, 0.05, DOOR], ['T', 1.2, 3.3, 1.4, 2.9, 0.05, WINDOW, 0, 1, 1], ['T', 5.3, 6.9, 1.4, 2.9, 0.05, WINDOW, 0, 1, 1],
    ...fl1.flatMap((y, k) => [['T', 5.8, 7.6, y + 0.9, y + 2.4, 0.05, WINDOW, 0, 1, k + 1], ['T', 8.9, 10.7, y + 0.9, y + 2.4, 0.05, WINDOW, 0, 1, k + 1], ['Z', 6, 7.9, y + 0.9, y + 2.4, 0.05, WINDOW, 0, 1, k + 1], ['Z', 9.3, 11.2, y + 0.9, y + 2.4, 0.05, WINDOW, 0, 1, k + 1]])],
  boxes: [
    ['T', 0, 17.64, 3.05, 4.1, 0, 0.03, BROWN], ['T', 7.45, 7.85, -0.6, 3, 0, 0.14, 0xb5aea3], ['T', 9.55, 9.9, -0.6, 3, 0, 0.14, 0xb5aea3], ['T', 7.45, 9.9, 2.75, 3.04, 0, 0.16, 0xb5aea3],
    ...[[0.5, 1.9], [5.5, 7.1], [8.7, 10.3]].map(([a, z]) => ['Z', a, z, 2.72, 3.75, 0, 0.05, 0x54483f]), ['T', 3.6, 4.5, 6.6, 7.15, 0, 0.35, 0xd8d6d0], ['T', 3.6, 4.5, 9.7, 10.25, 0, 0.35, 0xd8d6d0],
  ],
  rails: [['T', 1.1, 3.4, 1.35, 1.6, 0.25, 'bars', 0x2b2826], ['T', 5.2, 7, 1.35, 1.6, 0.25, 'bars', 0x2b2826]],
  cloths: [['T', 8.8, 10.8, 6.5, 0.8, 0.8, 0x8f877c], ['Z', 9.2, 11.3, 6.5, 0.8, 0.9, 0x8f877c]],
  hedges: [['T', 1.3, 3.2, 0.3, 1.5]],
  boards: [['T', 10.1, 17.62, 0.1, 3, 0.05, 'tz wall1'], ['Z', 0.02, 8.1, 0.1, 2.65, 0.05, 'tz murals1'], ['Z', 8.1, 16.3, 0.1, 2.65, 0.05, 'tz murals2'], ['T', 16.7, 17.5, 3.2, 3.6, 0.07, 'tz street'], ['Z', 0.15, 0.95, 3.8, 4.08, 0.07, 'tz street']],
  street: [['clear', 'T', 9, 3, 9, 'tree'], ['mulberry', 'T', 2.3, 2.6, 0.65], ['mulberry', 'T', 10.4, 2.6, 0.65], ['mulberry', 'T', 15.8, 2.6, 0.7]],
  pictures: {
    'tz wall1': [690, 266, wall1], 'tz murals1': [620, 195, murals1], 'tz murals2': [620, 195, murals2],
    'tz street': [80, 40, (g, w, h) => { ground(g, w, h, '#2a5a9c'), (g.fillStyle = '#e6ebf2'), g.fillRect(12, 9, 56, 5), g.fillRect(16, 19, 48, 4), g.fillRect(20, 28, 40, 4); }],
  },
};

/* ---- the grey one with brick walls, SW ---- */
const darkGlass = (g, w, h) => { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#2b3634'), f.addColorStop(1, '#141a1a'), (g.fillStyle = f), g.fillRect(0, 0, w, h), (g.fillStyle = 'rgba(190,205,205,.1)'), g.beginPath(), g.moveTo(w * 0.1, h), g.lineTo(w * 0.35, 0), g.lineTo(w * 0.5, 0), g.lineTo(w * 0.25, h), g.fill(), (g.fillStyle = '#1f3a30'); for (let k = 0; k <= 3; k++) g.fillRect((w * k) / 3 - 3, 0, 6, h); g.fillRect(0, 0, w, 5), g.fillRect(0, h - 6, w, 6); };
const silver = (seed) => (g, w, h) => { ground(g, w, h, '#4b4d4e'), dirt(g, w, h, seed), bubbles(g, w * 0.05, h * 0.12, w * 0.86, h * 0.74, 5, '#d5d5d3', '#1d1d1f', seed); };
function oranges(g, w, h) { ground(g, w, h, '#2b2422'); bubbles(g, w * 0.05, h * 0.1, w * 0.85, h * 0.45, 3, '#c9803a', '#2a1c18', 6), bubbles(g, w * 0.08, h * 0.48, w * 0.8, h * 0.45, 3, '#9a5670', '#d6b04a', 16), curls(g, w * 0.1, h * 0.1, w * 0.8, h * 0.8, '#d9b65c', 10, 3); }
const GREY = 0x8b8d8d, DARK = 0x26302c, BLUE = 0x6f8a92;
const brick = {
  name: 'tositsa-zaimi brick', at: AT, seed: 17003, levels: 7, gf: 4.4, fh: 3.05, back: 1, first: 1, sun: true, paint: 0xa8543e, slab: [0.4, 0xa9adad], worn: 0.2,
  flats: { rail: 'bars', iron: 0xc9cccb, cloth: false },
  ring: [[-27.9, -0.8, 1], [-8.3, 2.9, 1], [-9.1, 6.9, 1], [-6.1, 7.5, 1], [-9.9, 26.7, 0], [-25.8, 23.7, 2], [-24.2, 15.6, 2], [-30.9, 14.3, 0]],
  frames: { T: { wall: 0 }, C: { wall: 1 }, N: { wall: 2 }, Z: { wall: 3 }, A: { wall: 3, from: [0, -3.06], to: [19.6, -3.06] }, end: { wall: 3, from: [0, 0], to: [0, -3.06] } },
  storeys: { 0: [[19.94, 'flats']], 1: [[1.5, 'blind', { tint: GREY }], [4.08, 'flats']], 2: [[3.01, 'blind', { tint: GREY }]], 3: [[19.6, 'flats']] },
  plain: [['T', 0, null, -0.8, 4.4, 0, 0x6b6e6e], ['C', 0, null, -0.8, 4.4, 0, DARK], ['A', 0, null, -0.8, 4.4, 0, 0x3a3938, 0.4], ['end', 0, null, -0.8, 4.4, 0, 0x565656]],
  panes: [['T', 9.2, 11.2, 0.45, 2.9, 0.05, DOOR], ['T', 12.8, 15.2, 2.5, 3.9, 0.05, WINDOW, 0, 1, 1], ['A', 11.9, 13.2, 0, 2.6, 0.05, DOOR]],
  boxes: [
    ...[[0, 0.6], [3.7, 4.3], [7.7, 8.4], [12, 12.6], [15.4, 16.1], [19.3, 19.94]].map(([a, z]) => ['T', a, z, -0.8, 4.4, 0, 0.35, GREY]), ['C', 3.5, 4.08, -0.8, 4.4, 0, 0.3, GREY], ['C', 0, 0.6, -0.8, 4.4, 0, 0.3, GREY],
    ['T', 0.6, 3.7, 2.25, 2.8, 0, 0.1, DARK], ['T', 4.3, 7.7, 2.25, 2.8, 0, 0.1, DARK], ['C', 0.6, 3.5, 2.25, 2.8, 0, 0.1, DARK],
    ['T', 8, 12.5, 3.1, 3.4, 0, 1.7, 0x9aa9ab], ['T', 8.5, 11.9, -0.6, 0.15, 0, 1.5, 0xa7a195], ['T', 8.5, 11.9, 0.15, 0.3, 0, 1.1, 0xb0aa9e], ['T', 8.5, 11.9, 0.3, 0.45, 0, 0.7, 0xb0aa9e], ['T', 16.1, 19.3, 2.35, 4.1, 0, 0.06, 0x8f3f31],
    ...[[3.6, 4.4], [7.3, 8], [11.1, 11.8], [14.7, 15.5], [18.7, 19.6]].map(([a, z]) => ['Z', a, z, -0.8, 4.4, -0.8, 0, GREY]), ['Z', 0, 19.6, 4.1, 4.4, -0.3, 0, BLUE], ['N', 0, 3.01, 4.12, 4.38, -0.3, 0, BLUE],
    ['A', 13.4, 14.4, 2.7, 3.5, 0, 0.4, 0xc9c8c2], ['A', 14.5, 15.4, 2.7, 3.5, 0, 0.4, 0xc9c8c2], ['A', 11.7, 13.4, 2.7, 2.95, 0, 0.08, 0x9c3a33],
  ],
  floors: [['Z', [[0, 0], [19.6, 0], [19.6, -3.1], [0, -3.1]], 4.38, false, BLUE]],
  rails: [['T', 12.7, 15.3, 2.4, 0.8, 0.4, 'bars', 0xd5d8d6]],
  boards: [...[['T', 0.65, 3.65], ['T', 4.35, 7.65], ['C', 0.65, 3.45]].flatMap(([f, a, z]) => [[f, a, z, 0.2, 2.22, 0.05, 'tz glass'], [f, a, z, 2.83, 4.1, 0.05, 'tz glass']]), ['A', 15.8, 18.9, 0.2, 3.3, 0.05, 'tz glass'],
    ['T', 12.65, 15.35, 0.5, 2.1, 0.06, 'tz silver a'], ['T', 16.15, 19.25, 0.5, 2.1, 0.06, 'tz silver b'], ['A', 8.3, 10.9, 0.2, 2.8, 0.06, 'tz oranges'], ['A', 1, 4.6, 0.2, 2.2, 0.06, 'tz silver b'], ['C', 3.55, 4.05, 2.6, 2.95, 0.32, 'tz street']],
  street: [['clear', 'T', 9, 3, 9, 'tree'], ['mulberry', 'T', 0.6, 3, 0.85], ['orange', 'T', 5.8, 2.6, 0.6], ['plane', 'T', 14.6, 3, 0.8], ['bush', 'Z', 8.6, 0.6, 0.9]],
  pictures: { 'tz glass': [240, 160, darkGlass], 'tz silver a': [270, 160, silver(41)], 'tz silver b': [300, 155, silver(77)], 'tz oranges': [240, 240, oranges], 'tz street': brown.pictures['tz street'] },
};

/* ---- the abandoned ochre house, NW ---- */
const STUCCO = 0xdcc08c, PALE = 0xc6b591;
function low1(g, w, h) {
  ground(g, w, h, '#77706a'), dirt(g, w, h, 11); (g.fillStyle = '#23292b'), g.fillRect(0, h * 0.02, w * 0.36, h * 0.98), bubbles(g, 0, h * 0.06, w * 0.19, h * 0.5, 2, '#4fa3b4', '#1e3a48', 8), tag(g, w * 0.21, h * 0.1, w * 0.13, h * 0.4, '#e0e0de', 22, 6), bubbles(g, w * 0.04, h * 0.6, w * 0.3, h * 0.38, 3, '#9a9a98', '#2b2b2d', 13);
  (g.fillStyle = '#2b2624'), g.fillRect(w * 0.38, h * 0.04, w * 0.17, h * 0.66), (g.fillStyle = '#6d4574'), g.fillRect(w * 0.56, 0, w * 0.44, h * 0.66), bubbles(g, w * 0.57, h * 0.05, w * 0.4, h * 0.54, 3, '#b8b6ba', '#2a2230', 51), (g.fillStyle = '#6fa67c'), g.fillRect(w * 0.6, h * 0.68, w * 0.24, h * 0.32), tag(g, w * 0.62, h * 0.72, w * 0.18, h * 0.2, '#2e5b3b', 61, 4);
}
function low2(g, w, h) {
  ground(g, w, h, '#a39a90'), dirt(g, w, h, 17), (g.fillStyle = '#6d4574'), g.fillRect(0, 0, w * 0.34, h * 0.72), bubbles(g, w * 0.02, h * 0.06, w * 0.31, h * 0.6, 3, '#aeacb2', '#2a2230', 71), (g.fillStyle = '#3a2b26'), g.fillRect(w * 0.42, h * 0.05, w * 0.13, h * 0.72), (g.strokeStyle = '#6b4a3d'), (g.lineWidth = 3), g.strokeRect(w * 0.43, h * 0.08, w * 0.11, h * 0.66);
  (g.fillStyle = '#4b3a55'), g.fillRect(w * 0.58, h * 0.02, w * 0.4, h * 0.56), bubbles(g, w * 0.59, h * 0.05, w * 0.36, h * 0.5, 5, '#e3b845', '#2b2540', 25), (g.fillStyle = '#b98d6b'), g.fillRect(w * 0.58, h * 0.6, w * 0.4, h * 0.14), bubbles(g, w * 0.6, h * 0.76, w * 0.34, h * 0.2, 6, '#8fb6bd', '#a2667f', 15);
}
function gate(g, w, h) { ground(g, w, h, '#7b3d78'), (g.fillStyle = '#a21f28'), g.fillRect(w * 0.1, h * 0.05, w * 0.8, h * 0.95), (g.fillStyle = '#131214'), g.beginPath(), g.ellipse(w * 0.5, h * 0.56, w * 0.34, h * 0.4, 0, 0, 7), g.fill(), curls(g, w * 0.2, h * 0.24, w * 0.6, h * 0.62, '#e4e0da', 22, 7); }
const shutters = (g, w, h) => { ground(g, w, h, '#55504a'), (g.fillStyle = '#77716a'); for (let y = 5; y < h - 4; y += 7) g.fillRect(6, y, w / 2 - 10, 3), g.fillRect(w / 2 + 4, y, w / 2 - 10, 3); (g.fillStyle = '#8d8274'), g.fillRect(0, 0, 4, h), g.fillRect(w - 4, 0, 4, h), g.fillRect(w / 2 - 2, 0, 4, h), g.fillRect(0, 0, w, 4); };
const scribbles = (cols, seed) => (g, w, h) => { ground(g, w, h, '#baaa88'); cols.forEach((c, k) => tag(g, w * (0.04 + 0.32 * (k % 3)), h * (0.06 + 0.48 * Math.floor(k / 3)), w * 0.26, h * 0.3, c, seed + k * 7, 2)); };
const old = {
  name: 'tositsa-zaimi ochre', at: AT, seed: 17776, levels: 3, gf: 6.6, fh: 5.1, back: 0, first: 9, sun: true, paint: STUCCO, slab: [0.2, 0x8f7f69], worn: 0.35,
  ring: [[-12.3, -36.8, 0], [1.6, -34.1, 1], [-2.2, -14.7, 1], [-16.1, -17.4, 0], [-13.7, -29.7, 2], [-11.2, -29.2, 2], [-10.5, -32.5, 2], [-13, -33, 2]],
  frames: { T: { wall: 2 }, Z: { wall: 1 } },
  storeys: { 2: [[14.14, 'blind']], 1: [[19.75, 'blind']] },
  plain: [['T', 0, null, -0.8, 6.6, 0, PALE, 0.6], ['Z', 0, null, -0.8, 6.6, 0, PALE, 0.4]],
  boxes: [
    ['T', 0, 14.2, 2.3, 2.5, 0, 0.14, 0x9b8d7a], ['Z', 0, 19.75, 2.3, 2.49, 0, 0.13, 0x9b8d7a],
    ['T', 5.4, 7.8, 2.5, 2.85, 0, 0.22, 0xa8a49c], ['T', 5.9, 7.3, 2.85, 3.15, 0, 0.2, 0xa8a49c],
    ['T', 4.6, 9.1, 7.7, 7.9, 0, 1.05, 0x7d6a55], ['T', 4.9, 9.3, 12.9, 13.1, 0, 1.05, 0x7d6a55],
    ...[5, 6.7, 8.4].flatMap((u) => [['T', u, u + 0.2, 7.35, 7.7, 0, 0.8, 0x6a5947], ['T', u + 0.2, u + 0.4, 12.55, 12.9, 0, 0.8, 0x6a5947]]),
    ...[0.1, 5.5, 9.4, 13.2].map((u) => ['T', u, u + 0.09, 2.5, 6.4, 0, 0.12, 0x5e574f]), ...[2, 8, 14].map((u) => ['Z', u, u + 0.09, 2.5, 6.4, 0, 0.12, 0x5e574f]),
    ['T', 0, 15.1, 16.75, 16.95, 0, 0.95, 0x8a6c4f], ['Z', 0, 19.75, 16.76, 16.94, 0, 0.95, 0x8a6c4f], ['T', 0, 14.2, 16.4, 16.75, 0, 0.25, 0xb38d5f], ['Z', 0, 19.75, 16.41, 16.75, 0, 0.24, 0xb38d5f],
    ['Z', 0.9, 1, 7.6, 9.4, 0, 0.75, 0xc9d3d8],
  ],
  panes: [],
  rails: [['T', 4.65, 9.05, 7.9, 1, 1, 'ornate', 0x5a5048], ['T', 4.95, 9.25, 13.1, 1, 1, 'ornate', 0xa39a8c]],
  cloths: [['T', 0, 15.6, 6.55, 1.5, 0.6, 0x6b5a4b], ['Z', 0, 19.7, 6.55, 1.5, 0.6, 0x6b5a4b]],
  boards: [
    ['T', 0.02, 5.6, 0, 2.28, 0.05, 'tz low1'], ['T', 5.7, 7.3, 0, 2.28, 0.05, 'tz gate'], ['T', 7.4, 14.1, 0, 2.28, 0.05, 'tz low2'], ['Z', 0.05, 6.7, 0, 2.28, 0.05, 'tz low2'], ['Z', 6.9, 12.4, 0, 2.28, 0.05, 'tz low1'],
    ...[[2.4, 3.6], [6.1, 7.4], [10.2, 11.4]].map(([a, z]) => ['T', a, z, 3.3, 5.6, 0.05, 'tz shutters']), ...[3, 7, 11, 15].map((u) => ['Z', u, u + 1.2, 3.3, 5.6, 0.05, 'tz shutters']),
    ...[8.4, 13.5].flatMap((y) => [[2.7, 4], [6.4, 7.8], [10.6, 11.9]].map(([a, z], k) => ['T', a, z, k === 1 ? y - 0.4 : y, y + 2.6, 0.05, 'tz shutters'])), ...[8.4, 13.5].flatMap((y) => [3, 7, 11, 15].map((u) => ['Z', u, u + 1.3, y, y + 2.6, 0.05, 'tz shutters'])),
    ['T', 3.7, 5.4, 2.6, 3.7, 0.03, 'tz tags a'], ['T', 11.6, 13.1, 2.6, 4.2, 0.03, 'tz tags b'], ['Z', 0.2, 1.8, 2.6, 4, 0.03, 'tz tags b'], ['T', 13.4, 14, 3.4, 3.8, 0.05, 'tz street'],
  ],
  street: [['clear', 'T', 7, 3, 8, 'tree'], ['mulberry', 'T', 4.1, 3.5, 0.7], ['mulberry', 'T', 9.7, 3.5, 0.95]],
  pictures: { 'tz low1': [500, 204, low1], 'tz low2': [600, 204, low2], 'tz gate': [150, 214, gate], 'tz shutters': [100, 180, shutters], 'tz tags a': [150, 100, scribbles(['#2a2829', '#3a3536', '#2a2829', '#23212a'], 5)], 'tz tags b': [160, 160, scribbles(['#2f3f86', '#4f9a6a', '#4f9a6a', '#cf6f3c', '#a33a78', '#2f3f86'], 9)], 'tz street': brown.pictures['tz street'] },
};

/* ---- the white block with the copy shop, NE ---- */
const WHITE = 0xe2dfd8, SAND = 0xb8a48c;
function copycat(g, w, h) {
  ground(g, w, h, '#e6e8ea');
  for (const x of [0.25, 0.75]) {
    says(g, 'COPY', w * (x - 0.115), h * 0.54, w * 0.2, 'plain', h * 0.62, '#c8372f', 800), says(g, 'CAT', w * (x + 0.13), h * 0.54, w * 0.15, 'plain', h * 0.62, '#c8372f', 800);
    const X = w * (x + 0.02), a = h * 0.2; (g.fillStyle = '#3568ad'), g.beginPath(), g.moveTo(X - a, h * 0.24), g.lineTo(X - a * 0.4, h * 0.38), g.lineTo(X + a * 0.4, h * 0.38), g.lineTo(X + a, h * 0.24), g.lineTo(X + a, h * 0.6), g.quadraticCurveTo(X, h * 1, X - a, h * 0.6), g.fill();
  }
}
function copyShut(g, w, h) { ribs(g, w, h, '#8f8b8b', '#6d6969'), (g.fillStyle = '#3aa655'), g.fillRect(0, 0, w, h * 0.16), g.fillRect(0, 0, w * 0.03, h), g.fillRect(w * 0.96, 0, w * 0.04, h * 0.8), tag(g, w * 0.05, 2, w * 0.3, h * 0.12, '#243229', 5, 4), bubbles(g, w * 0.04, h * 0.2, w * 0.9, h * 0.72, 7, '#a5a1a2', '#1c1b1d', 91); }
const silverShut = (g, w, h) => { ribs(g, w, h, '#7e7d7a', '#5d5c59'), bubbles(g, w * 0.04, h * 0.1, w * 0.88, h * 0.76, 4, '#c9c9c6', '#2c2b2d', 101); };
const redShut = (g, w, h) => { ribs(g, w, h, '#4f4a46', '#38342f'), bubbles(g, w * 0.04, h * 0.16, w * 0.88, h * 0.62, 5, '#a8433b', '#d6b13f', 111); };
const small = [0, 1, 2, 3, 4].map((k) => 5 + 3 * k);
const copy = {
  name: 'tositsa-zaimi copy', at: AT, seed: 17774, levels: 8, gf: 5, fh: 3, back: 2, first: 1, sun: true, paint: 0xd3cbbd, slab: [0.5, WHITE], worn: 0.15,
  flats: { rail: 'wall', iron: 0x8f9395, cloth: false },
  ring: [[22.9, -10.1, 1], [19.3, -10.8, 2], [19, -9.7, 1], [9.6, -11.5, 1], [10.3, -15.4, 1], [6.4, -16.2, 1], [8.5, -27.2, 0], [19.9, -25, 2], [19.4, -22.4, 2], [25.1, -21.3, 0]],
  frames: { E: { wall: 0 }, S: { wall: 2 }, C: { wall: 3 }, B: { wall: 4 }, Z: { wall: 5 }, A: { wall: 5, from: [0, -3.98], to: [11.23, -3.98] }, end: { wall: 5, from: [0, 0], to: [0, -3.98] } },
  storeys: { 0: [[3.71, 'blind']], 2: [[9.65, 'flats']], 3: [[3.97, 'flats']], 4: [[4.03, 'blind']], 5: [[3.6, 'blind', { tint: SAND }], [11.23, 'flats']] },
  plain: [['E', 0, null, -0.8, 5, 0, 0xddd3bd], ['S', 0, null, -0.8, 5, 0, 0xcfc9bc], ['C', 0, null, -0.8, 5, 0, 0xbdb9b0], ['A', 0, null, -0.8, 5, 0, 0x6b6056, 0.4], ['end', 0, null, -0.8, 5, 0, 0x8d8072]],
  panes: [['S', 0.3, 5.7, 3.6, 4.6, 0.05, SHOP, SMALL, 4], ['S', 8.45, 9.6, 0, 2.7, 0.05, DOOR], ['E', 0.4, 1.7, 0, 2.7, 0.05, SHOP, SMALL], ['C', 0.4, 3.5, 3.1, 4.4, 0.05, SHOP, OFFICE, 2], ['A', 2.1, 4.1, 0, 2.7, 0.05, DOOR],
    ...small.map((y, k) => ['Z', 1.1, 2.5, y + 1, y + 2.2, 0.05, WINDOW, 0, 1, k + 1])],
  boxes: [
    ['S', 5.8, 6.6, -0.8, 5, 0, 0.18, 0xaaa69d], ['S', 6.75, 8.2, -0.5, 2.7, 0, 0.05, 0xdfe0d6], ['S', 6.75, 8.2, 2.85, 3.3, 0, 0.05, 0x5b5852], ['S', 8.3, 9.65, 2.75, 2.95, 0, 0.1, 0xb8672c], ['S', 8.3, 8.42, -0.5, 2.75, 0, 0.1, 0xb8672c], ['E', 0.2, 1.9, 2.75, 2.95, 0, 0.1, 0xb8672c],
    ['C', 0, 3.97, 2.6, 2.95, 0, 0.12, 0xd9d9d5],
    ['Z', 0.05, 1.1, -0.8, 5, -0.7, 0, 0xd8d4ca], ['Z', 4.7, 5.25, -0.8, 5, -0.6, 0, 0x9a8d7e], ['Z', 7.8, 8.35, -0.8, 5, -0.6, 0, 0x9a8d7e], ['Z', 10.4, 11.23, -0.8, 5, -0.7, 0, 0x8d8176], ['Z', 0, 11.23, 4.6, 5, -0.3, 0, WHITE], ['B', 0, 4.03, 4.62, 4.98, -0.3, 0, WHITE],
  ],
  floors: [['Z', [[0, 0], [11.23, 0], [11.23, -4], [0, -4]], 4.98, false, 0x8f877b]],
  boards: [['S', 0.1, 5.75, 2.8, 3.5, 0.2, 'tz copycat'], ['S', 0.1, 5.75, 0, 2.5, 0.05, 'tz copyshut'], ['C', 0.3, 3.7, 0, 2.55, 0.05, 'tz silvershut'], ['A', 5, 8.2, 0, 2.7, 0.05, 'tz redshut'], ['A', 8.4, 11.1, 0, 2.7, 0.05, 'tz silvershut']],
  street: [['clear', 'S', 5, 3, 6, 'tree'], ['clear', 'Z', 5.6, 2, 6, 'tree'], ['mulberry', 'S', 4.9, 3, 0.85], ['mulberry', 'S', 10, 3, 0.7], ['orange', 'Z', 2.6, 1.5, 0.75], ['orange', 'Z', 6.4, 1.5, 0.7], ['bush', 'Z', 1.7, 0.7, 0.7], ['bush', 'Z', 3.8, 0.7, 0.8], ['bush', 'Z', 7, 0.6, 0.7]],
  pictures: { 'tz copycat': [600, 74, copycat], 'tz copyshut': [560, 248, copyShut], 'tz silvershut': [300, 220, silverShut], 'tz redshut': [280, 230, redShut] },
};

/* ---- the white block next to the brown one ---- */
const planks = (g, w, h) => { ground(g, w, h, '#4a2a1a'); for (let x = 0; x < w; x += 11) (g.fillStyle = x % 3 ? '#8d4f2c' : '#7d4526'), g.fillRect(x, 0, 9, h); };
const lattice = (g, w, h) => { ground(g, w, h, '#57564f'), (g.fillStyle = '#a4a298'); for (let x = 2; x < w; x += 9) g.fillRect(x, 0, 5, h); };
const white = {
  name: 'tositsa-zaimi white', at: AT, seed: 16993, levels: 7, gf: 4.8, fh: 3.05, back: 1, first: 1, sun: true, paint: 0xcfcac0, slab: [0.5, 0xe4e3df], worn: 0.15,
  flats: { rail: 'wall', iron: 0x6d7073, cloth: false },
  ring: [[19, 8.7, 1], [36.8, 12, 1], [33.4, 30.1, 0], [22.8, 28.1, 2], [23.6, 23.7, 2], [16.5, 22.3, 0]],
  frames: { T: { wall: 0 }, E: { wall: 1 } },
  storeys: { 0: [[1.3, 'blind', { tint: 0xdedcd8 }], [18.1, 'flats']], 1: [[10, 'flats'], [18.44, 'blind', { tint: 0xdedcd8 }]] },
  plain: [['T', 0, null, -0.8, 4.8, 0, 0xd3d1cb, 0.3], ['E', 0, null, -0.8, 4.8, 0, 0xcfcdc7, 0.3]],
  panes: [['T', 1.4, 5.4, 3.5, 4.5, 0.05, SHOP, OFFICE, 4], ['T', 8.2, 10, 0, 2.7, 0.05, DOOR], ['T', 12, 13.2, 3.3, 4.4, 0.05, WINDOW, 0, 1, 1], ['T', 14.1, 16.3, 3.3, 4.4, 0.05, WINDOW, 0, 1, 1]],
  boxes: [['T', 4.5, 11.6, 3.05, 3.35, 0, 1.3, 0xc2bfb6], ['T', 6.6, 7.7, -0.5, 3.05, 0, 0.1, 0x96938b], ['T', 13.35, 13.95, -0.8, 4.8, 0, 0.25, 0xb9a98c], ['T', 10.4, 16.5, 2.1, 3.05, 0, 0.03, 0x9f9a86]],
  boards: [['T', 1.4, 5.4, 0, 2.4, 0.05, 'tz lattice'], ['T', 10.5, 13.3, 0, 1.9, 0.1, 'tz planks'], ['T', 14, 16.5, 0, 2.2, 0.05, 'tz lattice']],
  street: [['clear', 'T', 9, 3, 9, 'tree'], ['mulberry', 'T', 1.4, 2.8, 0.65], ['mulberry', 'T', 8, 2.8, 0.8]],
  pictures: { 'tz lattice': [220, 130, lattice], 'tz planks': [220, 140, planks] },
};

export const PORTRAITS = { '17_21': { 16994: brown, 17003: brick, 17776: old, 17774: copy, 16993: white } };
