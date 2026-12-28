// Οδός Πνυκός, from the pedestrian street below the Pnyx up to Αιγινήτου. Its mouth is measured on panoramas of March 2022 (Mapillary 1006623043301185, 681854052860361, 527971832329075, 485579499711757);
// no panorama goes up the street itself, so the low houses there are measured on photographs of August 2015 in the building archive of monumenta.org.
import { BIG, OFFICE, WINDOW, ground } from './draw.js';

const AT = [-1325, 264], TILE = 0x6d3e33, EAVE = 0xe9e4d6, MARBLE = 0xdedcd4;
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const box = (g, col, x, y, w, h) => ((g.fillStyle = col), g.fillRect(x, y, w, h));
const glass = (g, x, y, w, h, a = '#6f7c80', b = '#23292b') => { const f = g.createLinearGradient(x, y, x + w * 0.6, y + h); f.addColorStop(0, a), f.addColorStop(1, b), (g.fillStyle = f), g.fillRect(x, y, w, h); };
/** Closed shutters of wood in two leaves, in their frame. */
const shutters = (frame, wood, slat, edge = 0.1) => (g, w, h) => {
  const e = w * edge; ground(g, w, h, frame), box(g, 'rgba(0,0,0,.18)', e - 3, e - 3, w - 2 * e + 6, h - e + 3);
  for (const q of [0, 1]) { const a = e + (q * (w - 2 * e)) / 2 + 1, b = (w - 2 * e) / 2 - 2; box(g, wood, a, e, b, h - e); for (const [p, z] of [[0.04, 0.27], [0.33, 0.94]]) for (let y = e + (h - e) * p; y < e + (h - e) * z; y += 5) box(g, slat, a + 5, y, b - 10, 2.4); }
};
/** A window behind bars, its dark leaves folded back. */
const barred = (frame, leaf, iron) => (g, w, h) => {
  ground(g, w, h, leaf), glass(g, w * 0.17, 6, w * 0.66, h - 12), box(g, frame, w * 0.48, 6, w * 0.04, h - 12), box(g, frame, w * 0.17, h * 0.3, w * 0.66, 4), box(g, 'rgba(235,235,228,.5)', w * 0.2, h * 0.34, w * 0.25, h * 0.6);
  for (let x = 2; x < w; x += w / 9) box(g, iron, x, 0, 2, h); for (const y of [0.02, 0.5, 0.96]) box(g, iron, 0, h * y, w, 3);
};
/** The small windows of a cellar: a pale board behind a grille. */
const cellar = (g, w, h) => { ground(g, w, h, '#cfc9b6'), box(g, '#b5af9e', 5, 5, w - 10, h - 10); for (let x = 6; x < w; x += 9) box(g, '#8d8a80', x, 0, 2, h); for (const y of [0.12, 0.5, 0.88]) box(g, '#8d8a80', 0, h * y, w, 2); };
const scrolls = (g, x, y, w, h, col) => { g.strokeStyle = col, g.lineWidth = 2; for (let a = x + 8; a < x + w - 4; a += 16) g.beginPath(), g.arc(a, y + h * 0.3, 6, 0, 5), g.stroke(), g.beginPath(), g.arc(a, y + h * 0.72, 6, 2, 7), g.stroke(), g.beginPath(), g.moveTo(a + 8, y), g.lineTo(a + 8, y + h), g.stroke(); };
/** Strokes of the spray can that nobody can read. */
const tags = (g, x, y, w, h, s, n, cols) => {
  const r = dice(s); g.lineCap = g.lineJoin = 'round';
  for (let k = 0; k < n; k++) {
    let a = x + w * 0.85 * r(), b = y + h * (0.15 + 0.7 * r()); const q = 7 + 9 * r(); g.strokeStyle = cols[k % cols.length], g.lineWidth = 1.6 + 1.4 * r(), g.beginPath(), g.moveTo(a, b);
    for (let j = 0; j < 5; j++) g.bezierCurveTo(a - q * r(), b - q * 1.7 * r(), a + q * 1.5 * r(), b - q * r(), (a += q * (0.2 + 0.7 * r())), b + q * (1.4 * r() - 0.5)); g.stroke();
  }
};
/** Scratched plaster in courses, with rain and soot run down it. */
const sooty = (g, w, h, s) => {
  const r = dice(s); ground(g, w, h, '#aea192');
  for (let k = 0; k < 60; k++) { const x = w * r(), long = h * (0.2 + 0.6 * r()), f = g.createLinearGradient(0, 0, 0, long); f.addColorStop(0, `rgba(70,62,54,${0.05 + 0.13 * r()})`), f.addColorStop(1, 'rgba(70,62,54,0)'), (g.fillStyle = f), g.fillRect(x, 0, 5 + 22 * r(), long); }
  for (let k = 0; k < 24; k++) (g.fillStyle = `rgba(${r() < 0.5 ? '215,205,188' : '84,74,64'},.1)`), g.beginPath(), g.ellipse(w * r(), h * (0.6 + 0.4 * r()), 15 + 45 * r(), 6 + 14 * r(), 0, 0, 7), g.fill();
  for (const y of [0.25, 0.5, 0.75]) box(g, 'rgba(80,72,62,.3)', 0, h * y, w, 1.5);
};
/** Under the tiles: a cornice, and along their edge the palmettes of clay that all the old houses of this street have. */
const eaves = (f, u0, u1, y, col = EAVE) => [['cornice', { path: [[f, u0], [f, u1]], col, profile: [[0, y - 0.42], [0.1, y - 0.4], [0.14, y - 0.2], [0.3, y - 0.12], [0.36, y + 0.04], [0, y + 0.06]] }], ['tiles', [f, u0 - 0.1, u1 + 0.1, y + 0.05, y + 0.15, 0, 0.42, TILE]], ...Array.from({ length: Math.floor((u1 - u0) / 0.3) }, (_, k) => ['tiles', [f, u0 + 0.09 + k * 0.3, u0 + 0.21 + k * 0.3, y + 0.15, y + 0.29, 0.36, 0.42, TILE]])];
const cornices = (l) => l.filter(([k]) => k === 'cornice').map(([, v]) => v), tiles = (l) => l.filter(([k]) => k === 'tiles').map(([, v]) => v);
/** Round a window: jambs, lintel and sill. */
const frame = (f, u0, u1, y0, y1, col, t = 0.16, o = 0.09) => [[f, u0 - t, u0, y0, y1, 0, o, col], [f, u1, u1 + t, y0, y1, 0, o, col], [f, u0 - t - 0.05, u1 + t + 0.05, y1, y1 + t, 0, o + 0.04, col], [f, u0 - t - 0.05, u1 + t + 0.05, y0 - 0.12, y0, 0, o + 0.05, col]];
const steps = (f, u0, u1, y0, y1, col, n = 3) => Array.from({ length: n }, (_, k) => [f, u0 - 0.12 * (n - 1 - k), u1 + 0.12 * (n - 1 - k), y0 - 0.5, y0 + ((y1 - y0) * (k + 1)) / n, 0, 0.3 * (n - k), col]);

// --- the café in the point of the block: one storey, a terrace on its roof ---
const GREY = 0x8d8986, PALE = 0xc6c5c4;
const cafe = {
  name: 'odos-pnykos-cafe', at: AT, seed: 25185, levels: 1, gf: 3.3, fh: 3, back: 0, first: 9, paint: GREY,
  ring: [[35.8, -44.7, 1], [42.4, -42.7, 1], [45.5, -32.1, 0], [40, -29.2, 2], [30.2, -35.7, 1]],
  frames: { N: { wall: 0 }, E: { wall: 1 }, W: { wall: 4 } }, storeys: { 0: [[6.896, 'blind']], 1: [[11.044, 'blind']], 4: [[10.6, 'blind']] },
  plain: [['N', 0, null, -1, 4.1, 0, GREY], ['E', 0, null, -1, 4.1, 0, GREY], ['W', 0, null, -1, 4.1, 0, GREY]],
  panes: [['E', 0.9, 4, 0.75, 3.5, 0.04, BIG, OFFICE, 2], ['E', 4.35, 7.35, 0.75, 3.5, 0.04, BIG, OFFICE, 2], ['E', 7.7, 10.6, 0.75, 3.5, 0.04, BIG, OFFICE, 2], ['N', 0.8, 3.1, 0, 3.4, 0.04, BIG, OFFICE, 2], ['N', 3.6, 6.2, 0.75, 3.4, 0.04, BIG, OFFICE], ['W', 0.7, 3.2, 0.9, 3.4, 0.04, BIG, OFFICE]],
  boxes: [
    ...[0.5, 4, 7.35, 10.64].map((u) => ['E', u, u + 0.36, -0.8, 3.9, 0, 0.14, PALE]), ...[0.1, 3.14, 6.35].map((u) => ['N', u, u + 0.42, -0.8, 3.9, 0, 0.14, PALE]), ...[0.1, 3.4].map((u) => ['W', u, u + 0.4, -0.6, 3.9, 0, 0.14, PALE]),
    ...[[0.86, 4], [4.36, 7.35], [7.71, 10.64]].map(([a, z]) => ['E', a, z, 0.62, 0.73, 0, 0.12, MARBLE]), ['N', 3.56, 6.35, 0.62, 0.73, 0, 0.12, MARBLE],
    ...[1, 2, 3].map((k) => ['N', -0.2, 6.9, -1.2, -0.6 + 0.2 * k, 0, 1.9 - 0.4 * k, 0xb9b6ae]),
    // umbrellas folded up, as they stood before the tables
    ...[[0.8, 4.2], [3.6, 4.6]].flatMap(([u, o]) => [['N', u - 0.28, u + 0.28, -1, -0.62, o - 0.28, o + 0.28, 0xc9c7c0], ['N', u - 0.04, u + 0.04, -0.6, 1, o - 0.04, o + 0.04, 0xe6e4dd], ['N', u - 0.19, u + 0.19, 0.5, 2.1, o - 0.19, o + 0.19, 0xd9d3c4], ['N', u - 0.12, u + 0.12, 2.1, 2.45, o - 0.12, o + 0.12, 0xd9d3c4]]),
  ],
  street: [['planter', 'N', -0.4, 3], ['planter', 'N', 2.2, 3.4], ['planter', 'N', 5.8, 3]],
  sweeps: [{ path: [['E', 0], ['E'], ['N'], ['W']], col: 0xb4b1ad, profile: [[0, 3.95], [0.75, 4.02], [0.8, 4.34], [0, 4.36]] }],
  rails: [['E', -0.1, 11.7, 4.36, 0.95, 0.68, 'bars', 0x55524e], ['N', -0.68, 7.5, 4.36, 0.95, 0.68, 'bars', 0x55524e], ['W', -0.6, 10.6, 4.36, 0.95, 0.68, 'bars', 0x55524e]],
  boards: [...[[0.92, 3.98], [4.37, 7.33], [7.72, 10.58]].map(([a, z]) => ['E', a, z, 0.76, 2.05, 0.06, 'film']), ['N', 3.62, 6.18, 0.76, 2.05, 0.06, 'film'], ['N', 0.82, 3.08, 0.02, 3.38, 0.06, 'way']],
  pictures: {
    film: [240, 104, (g, w, h) => { glass(g, 0, 0, w, h, '#93a8a0', '#7a918a'); for (const x of [0, 0.495, 0.985]) box(g, '#26282a', w * x, 0, 5, h); }],
    way: [170, 250, (g, w, h) => { ground(g, w, h, '#2c2e31'); for (const [x, b] of [[0.04, 0.28], [0.36, 0.29], [0.69, 0.28]]) glass(g, w * x, h * 0.05, w * b, h * 0.2, '#4d5659', '#23282a'), glass(g, w * x, h * 0.28, w * b, h * 0.52, '#5c676a', '#1c2022'); box(g, '#dfe3e0', w * 0.4, h * 0.4, 26, 20); }],
  },
  glows: [['E', 5.5, 1.2, 3.4, 1.6, 1.4, 1], ['N', 2, 1.4, 2.8, 1.6, 1.4, 1]],
};

// --- the house like the bow of a ship between the two streets, with balconies all round ---
const BOW = 0xb0a89d, SLAB = 0xcfcbc2, RED = 0x6d3228;
const bow = {
  name: 'odos-pnykos-bow', at: AT, seed: 6920, levels: 3, gf: 3, fh: 3, back: 0, first: 1, paint: BOW, slab: [0.18, SLAB], flats: { rail: 'bars', iron: 0x6b6862, cloth: false },
  ring: [[8.9, -42.9, 1], [21.5, -49, 1], [24.9, -44.2, 1], [15.6, -30.1, 0]],
  frames: { A: { wall: 0 }, T: { wall: 1 }, F: { wall: 2 } }, storeys: { 0: [[13.999, 'flats']], 1: [[5.882, 'blind']], 2: [[16.891, 'blind']] },
  plain: [['A', 0, null, -1.2, 3, 0, BOW], ['T', 0, null, -1.2, 3, 0, BOW], ['F', 0, null, -1, 3, 0, BOW]],
  panes: [['T', 1.7, 4, 3.15, 5.6, 0.04, BIG, OFFICE, 2, 1], ['T', 1.5, 4.3, 6.15, 8.6, 0.04, BIG, OFFICE, 2, 2], ...[2, 6.2, 10.4, 14].flatMap((u) => [['F', u, u + 1.5, 6.15, 8.5, 0.04, WINDOW, 0, 1, 2], ['F', u, u + 1.5, 3.2, 5.5, 0.04, WINDOW, 0, 1, 1]])],
  boxes: [
    ['T', 1.2, 4.3, -0.9, 1.95, 0, 0.05, 0x3c4a44], ...[0, 0.5, 1, 1.5].map((y) => ['T', 1.2, 4.3, y - 0.35, y - 0.31, 0.05, 0.07, 0x2b3631]),
    ['T', 0.7, 5.2, 2.95, 3.12, 0, 1, SLAB],
    ...[1.45, 3.55, 5.65, 7.75, 9.85, 11.95, 13.45, 15.55].map((u) => ['F', u, u + 0.52, 6.15, 8.5, 0, 0.07, RED]), ['T', 4.35, 4.85, 6.15, 8.6, 0, 0.07, RED],
  ],
  sweeps: [{ path: [['F', 0], ['F'], ['T']], col: SLAB, profile: [[0, 5.95], [1.15, 5.95], [1.15, 6.12], [0, 6.12]] }, { path: [['F', 0], ['F'], ['T']], col: 0xc4c0b7, profile: [[0, 8.98], [1.35, 9], [1.35, 9.2], [0, 9.2]] }],
  rails: [['T', 0.75, 5.15, 3.12, 0.95, 0.96, 'bars', 0x5f5d59], ['F', 0, 17.7, 6.12, 0.95, 1.1, 'bars', 0xb9b7b0], ['T', -0.8, 6.6, 6.12, 0.95, 1.1, 'bars', 0xb9b7b0], ['F', 0, 17.9, 9.2, 1.15, 1.3, 'bars', 0xbdbbb5], ['T', -1, 6.8, 9.2, 1.15, 1.3, 'bars', 0xbdbbb5]],
  street: [['orange', 'F', 9, 1.6, 0.95], ['orange', 'F', 13.5, 1.6, 0.9]], boards: [], pictures: {},
};

// --- nº 5: a low house under tiles, straw-coloured above and oxblood below ---
const STRAW = 0xe3d9ac, BLOOD = 0x54302b, FRAME = 0xe9e8e3, five5 = eaves('F', 0, 15.179, 3.5);
const five = {
  name: 'odos-pnykos-5', at: AT, seed: 25186, style: 1, levels: 1, gf: 3.25, fh: 3, back: 0, first: 9, paint: STRAW, worn: 0.3,
  ring: [[12.2, -6.8, 1], [20.2, -19.7, 0], [28.8, -14.6, 2], [20.8, -1.6, 0]], frames: { F: { wall: 0 } }, storeys: { 0: [[15.179, 'blind']] },
  plain: [['F', 0, null, 0.8, 3.5, 0, STRAW], ['F', 0, null, -1.1, 0.8, 0.03, BLOOD, 0.75]], panes: [],
  boxes: [...tiles(five5), ...frame('F', 2.45, 3.4, -0.2, 2.75, FRAME, 0.22), ...steps('F', 2.3, 3.55, -0.5, -0.2, MARBLE, 2), ...frame('F', 6.1, 7.15, 0.72, 2.85, FRAME, 0.22), ...frame('F', 9.5, 10.5, 0.72, 2.85, FRAME, 0.22), ['F', 14.55, 14.85, 1.5, 1.95, 0, 0.12, 0x3c3e3d], ['F', 1.75, 4.05, 3.02, 3.07, 0.02, 0.95, 0x4d5350]],
  rails: [['F', 1.75, 4.05, 3.07, 0.25, 0.94, 'ornate', 0x4d5350]], sweeps: cornices(five5),
  boards: [['F', 2.45, 3.4, -0.2, 2.75, 0.06, 'door'], ['F', 6.1, 7.15, 0.72, 2.85, 0.06, 'shut'], ['F', 9.5, 10.5, 0.72, 2.85, 0.06, 'grille'], ['F', 0.3, 0.9, 2.55, 2.88, 0.04, 'street']],
  pictures: {
    door: [100, 290, (g, w, h) => { ground(g, w, h, '#b9bcbb'), glass(g, 8, 8, w - 16, h * 0.16, '#3d4547', '#1d2122'); for (const x of [0.08, 0.53]) box(g, '#a4a8a7', w * x, h * 0.22, w * 0.39, h * 0.35), box(g, '#a4a8a7', w * x, h * 0.61, w * 0.39, h * 0.33), box(g, '#c9cccb', w * x + 6, h * 0.24, w * 0.39 - 12, h * 0.31); }],
    shut: [105, 215, shutters('#d9d9d6', '#c9cac9', '#9a9b99', 0.06)],
    grille: [100, 215, (g, w, h) => { ground(g, w, h, '#2c2d2d'), scrolls(g, 0, 0, w, h * 0.5, '#6e6a62'), scrolls(g, 0, h * 0.5, w, h * 0.5, '#6e6a62'); }],
    street: [90, 50, (g, w, h) => { ground(g, w, h, '#e6e6df'), box(g, '#5b6470', w * 0.3, h * 0.2, w * 0.4, 7), box(g, '#5b6470', w * 0.16, h * 0.52, w * 0.68, 10); }],
  },
  street: [['clear', 'F', 4, 1.7, 4], ['clear', 'F', 11, 1.7, 4.5], ['orange', 'F', 4.6, 1.7, 0.75], ['orange', 'F', 9.2, 1.7, 1], ['lamp', 'F', 0.2, 1.9]],
};

// --- nº 7: two storeys, and beside it an iron gate ---
const CREAM = 0xe6dcb8, WHITE = 0xeeeae0, seven7 = eaves('F', 0, 6.964, 7.4), IRON = 0x2b2f38;
const seven = {
  name: 'odos-pnykos-7', at: AT, seed: 25172, style: 1, levels: 2, gf: 3.6, fh: 3.55, back: 0, first: 9, paint: CREAM,
  ring: [[7.8, 0.2, 1], [11.5, -5.7, 0], [19.97, -0.38, 2], [16.27, 5.52, 0]], frames: { F: { wall: 0 }, S: { wall: 1 } }, storeys: { 0: [[6.964, 'blind']], 1: [[10.002, 'blind']] },
  plain: [['F', 0, null, -0.9, 3.6, 0, CREAM]], panes: [],
  boxes: [...tiles(seven7), ['F', 0, 6.96, -0.9, 0.7, 0, 0.05, BLOOD], ['F', 0, 6.96, 3.5, 3.78, 0, 0.12, WHITE], ...[0, 6.44].map((u) => ['F', u, u + 0.52, 0.7, 6.95, 0, 0.09, WHITE]), ...[1.05, 3, 4.95].flatMap((u) => frame('F', u, u + 1.05, 4.5, 6.35, WHITE, 0.14)),
    // the wall behind the gate, so that one does not look through to the next street
    ['F', -1.38, 0, -0.9, 2.1, -4.2, -4, 0xcfc6a6], ...steps('F', -1.2, -0.2, -0.5, -0.1, MARBLE, 2)],
  cloths: [1.05, 3, 4.95].map((u) => ['F', u - 0.2, u + 1.25, 6.6, 0.8, 0.6, 0xc9c1ae]).concat([['S', 7.2, 8.7, 6.6, 0.8, 0.6, 0xc9c1ae]]),
  rails: [['F', -1.36, -0.02, -0.1, 2.6, 0, 'ornate', IRON]], sweeps: cornices(seven7),
  boards: [...[1.05, 3, 4.95].flatMap((u) => [['F', u, u + 1.05, 4.5, 6.35, 0.06, 'upper'], ['F', u - 0.1, u + 1.15, 0.85, 3.15, 0.1, 'lower']]), ['S', 7.4, 8.5, 4.5, 6.4, 0.05, 'upper']],
  pictures: { upper: [105, 185, barred('#d8d8d2', '#232a3e', 'rgba(0,0,0,0)')], lower: [120, 230, barred('#d8d8d2', '#232a3e', '#1d2026')] },
  street: [['clear', 'F', 3, 1.7, 3.6], ['orange', 'F', 5.8, 1.7, 0.9]],
};

// --- nº 9: a flat front of two storeys, and the door in a part of one ---
const nine = {
  name: 'odos-pnykos-9', at: AT, seed: 25178, levels: 1, gf: 2.75, fh: 3, back: 0, first: 9, paint: 0xe4dabb, worn: 0.25,
  ring: [[4.4, 5.9, 1], [7.8, 0.2, 0], [16.8, 5.5, 2], [13.4, 11.3, 0]], frames: { F: { wall: 0 } }, storeys: { 0: [[6.637, 'blind']] },
  plain: [['F', 0, null, -0.9, 3.7, 0, 0xe4dabb], ['F', 0, 3.4, 3.7, 6.75, 0, 0xe4dabb]], panes: [],
  boxes: [['F', 0, 3.38, 3.7, 6.74, -8, -0.02, 0xe4dabb], ['F', 0, 3.44, 6.72, 6.84, -8, 0.06, 0xd6ccb0], ['F', 3.4, 6.63, 3.64, 3.76, 0, 0.08, 0xcfc5a9], ...steps('F', 3.6, 4.8, 0, 0.32, MARBLE, 2), ['F', 3.2, 3.42, 1.55, 1.9, 0, 0.1, 0x1f5a3c], ['F', 5.95, 6.07, 0, 3.7, 0, 0.12, 0x5d6667]],
  boards: [['F', 1.25, 2.4, 4.55, 6.3, 0.05, 'upper'], ['F', 1.1, 2.55, 1, 3.2, 0.1, 'lower'], ['F', 3.7, 4.7, 0.32, 2.8, 0.05, 'door']],
  pictures: {
    upper: [115, 175, (g, w, h) => { ground(g, w, h, '#232d57'), box(g, '#e3e3de', 12, 8, w - 24, h - 16), glass(g, 16, 12, w - 32, 30, '#aab6bb', '#6b7a80'); for (let x = 18; x < w - 18; x += 8) box(g, 'rgba(140,145,150,.35)', x, 46, 3, h - 58); }],
    lower: [140, 215, barred('#dcdcd6', '#232d57', '#1b1d22')],
    door: [100, 248, (g, w, h) => { ground(g, w, h, '#3f4449'), glass(g, 14, 12, w - 28, h * 0.6, '#8b9595', '#3c4547'), scrolls(g, 14, h * 0.4, w - 28, h * 0.2, '#c6a08d'); g.strokeStyle = '#565c62', g.lineWidth = 4, g.beginPath(), g.moveTo(14, h * 0.7), g.lineTo(w - 14, h * 0.95), g.moveTo(w - 14, h * 0.7), g.lineTo(14, h * 0.95), g.stroke(); }],
  },
  street: [['clear', 'F', 3.3, 1.7, 3.3], ['orange', 'F', 5.4, 1.8, 1.1]],
};

// --- nº 13: a neoclassical house over a cellar, pale blue round its windows, and its blue gate ---
const LIME = 0xded8c3, BAND = 0xe7e2d2, SKY = 0xa3b6d3, thirteen13 = eaves('F', 0, 10.399, 4.85);
const thirteen = {
  name: 'odos-pnykos-13', at: AT, seed: 25176, style: 1, levels: 1, gf: 4.6, fh: 3, back: 0, first: 9, paint: LIME, worn: 0.2,
  ring: [[0.5, 11.9, 0], [7.9, 16.3, 2], [2.25, 25.03, 2], [-5.15, 20.63, 1]], frames: { F: { wall: 3 } }, storeys: { 3: [[10.399, 'blind']] },
  plain: [['F', 0, null, -0.9, 4.85, 0, LIME]], panes: [],
  boxes: [...tiles(thirteen13), ['F', 0, 10.4, 0.85, 0.99, 0, 0.09, SKY], ['F', 0, 10.4, -0.9, 0.85, 0, 0.06, 0xd6cfb8], ['F', 0, 10.4, 1.62, 1.72, 0, 0.09, BAND], ['F', 0, 10.4, 1.76, 1.92, 0, 0.12, SKY], ['F', 0, 10.4, 4.15, 4.24, 0, 0.07, BAND], ...[0, 9.95].map((u) => ['F', u, u + 0.45, 1.92, 4.15, 0, 0.05, BAND]),
    ...[1, 3.4, 5.9, 8.3].flatMap((u) => [['F', u - 0.15, u, 1.92, 3.9, 0, 0.08, SKY], ['F', u + 1, u + 1.15, 1.92, 3.9, 0, 0.08, SKY], ['F', u - 0.15, u + 1.15, 3.75, 3.9, 0, 0.09, SKY], ['F', u - 0.25, u + 1.25, 3.95, 4.08, 0, 0.2, BAND]]),
    // the gate: two pillars, three steps of marble, and the canopy over the door in the court
    ['F', 10.42, 10.8, -0.5, 3.25, -0.4, 0.05, SKY], ['F', 10.37, 10.85, 3.25, 3.38, -0.45, 0.1, BAND], ['F', 12.1, 12.55, -0.5, 3.25, -0.4, 0.05, SKY], ['F', 12.05, 12.6, 3.25, 3.38, -0.45, 0.1, BAND], ...steps('F', 10.85, 12.05, 0.5, 0.95, MARBLE),
    ['F', 10.8, 12.1, 0.95, 1.95, -0.2, -0.14, 0x8299bd], ['F', 10.45, 12, 3.95, 4.01, -2, -0.3, 0xe0ac2f], ['F', 10.45, 12.5, -0.5, 3, -6, -5.8, 0xe3dfd2]],
  rails: [['F', 10.8, 12.1, 1.95, 1.35, -0.17, 'ornate', 0x8fa6c8], ['F', 10.45, 12, 3.55, 0.6, -0.28, 'ornate', 0x9fb0c6]], sweeps: cornices(thirteen13),
  boards: [...[1, 3.4, 5.9, 8.3].map((u) => ['F', u, u + 1, 1.92, 3.75, 0.05, 'shut']), ['F', 0.95, 2.05, -0.1, 0.78, 0.09, 'cellar'], ['F', 3.4, 4.4, 0, 0.78, 0.09, 'cellar'], ['F', 6, 7, 0.22, 0.78, 0.09, 'cellar']],
  pictures: { shut: [100, 185, shutters('#c5cfdc', '#e3dfd0', '#b1ad9f', 0.04)], cellar: [100, 80, cellar] },
  street: [['clear', 'F', 3, 1.7, 4], ['clear', 'F', 9, 1.7, 4], ['orange', 'F', 1.4, 1.7, 0.95], ['orange', 'F', 6.8, 1.7, 0.95], ['lamp', 'F', 0, 1.9]],
};

// --- nº 17: a white house of one storey, black door and a lattice on the roof ---
const SNOW = 0xf0efeb, SILL = 0x8b8f94;
const seventeen = {
  name: 'odos-pnykos-17', at: AT, seed: 25187, style: 1, levels: 1, gf: 3.1, fh: 3, back: 0, first: 9, paint: SNOW,
  ring: [[-15.5, 36.8, 1], [-10.2, 28.5, 0], [-6.3, 35, 0], [-13.5, 39.2, 0]], frames: { F: { wall: 0 } }, storeys: { 0: [[9.848, 'blind']] },
  plain: [['F', 0, null, -1, 3.35, 0, SNOW]], panes: [],
  boxes: [['F', 4.35, 6.35, -0.9, 3.1, 0, 0.1, SNOW], ['F', 4.25, 6.45, 2.95, 3.15, 0, 0.22, SNOW], ['F', -0.05, 9.9, 3.2, 3.36, 0, 0.16, SNOW], ['F', -0.1, 9.95, 3.36, 3.48, -0.1, 0.32, 0xb0593f],
    ...Array.from({ length: 24 }, (_, k) => ['F', 0.05 + k * 0.41, 0.25 + k * 0.41, 3.48, 3.56, -0.1, 0.33, 0xc06a4c]),
    ...[[1.2, 2.05], [3, 3.9], [8.6, 9.5]].map(([a, z]) => ['F', a - 0.1, z + 0.1, 0.44, 0.54, 0, 0.12, SILL]), ['F', 5, 6.05, -0.6, -0.02, 0, 0.2, SILL], ['F', 3.95, 4.5, 1.55, 2, 0, 0.18, 0xe4e6e4], ['F', 6.9, 7.4, 0.35, 0.95, 0, 0.06, 0xb9bcb8], ['F', 3.75, 4.05, 2.62, 3, 0, 0.12, 0xdadbd6]],
  rails: [], rounds: [['F', 4, 0.55, 0.17, -0.4, 0.05, 0xb5633f]],
  boards: [['F', 1.2, 2.05, 0.54, 2.3, 0.05, 'shut'], ['F', 3, 3.9, 0.54, 2.35, 0.05, 'shut'], ['F', 8.6, 9.5, 0.54, 2.4, 0.05, 'shut'], ['F', 5.05, 6, -0.02, 2.3, 0.13, 'door'], ['F', 6, 9.7, 3.6, 4.85, -0.6, 'lattice']],
  pictures: {
    shut: [90, 180, shutters('#d5d3cb', '#e4e1d5', '#bab7ab', 0.03)],
    door: [95, 232, (g, w, h) => { ground(g, w, h, '#30322d'), box(g, '#42443d', 10, 12, w - 20, h - 24), glass(g, w * 0.25, h * 0.14, w * 0.5, h * 0.26, '#7f8a7c', '#4a534a'); for (let k = 1; k < 4; k++) box(g, '#23241f', w * (0.25 + 0.125 * k), h * 0.14, 2, h * 0.26), box(g, '#23241f', w * 0.25, h * (0.14 + 0.065 * k), w * 0.5, 2); box(g, '#2a2c27', w * 0.2, h * 0.6, w * 0.6, h * 0.3), box(g, '#c9c9c2', w * 0.45, h * 0.5, 9, 9); }],
    lattice: [330, 112, (g, w, h) => { ground(g, w, h, '#a98f80'); g.strokeStyle = '#8a4a35', g.lineWidth = 3, g.beginPath(); for (let a = -h; a < w; a += 11) g.moveTo(a, 0), g.lineTo(a + h, h), g.moveTo(a + h, 0), g.lineTo(a, h); g.stroke(); for (const x of [0, 0.33, 0.66, 0.985]) box(g, '#7a3f2d', w * x, 0, 5, h); box(g, '#7a3f2d', 0, 0, w, 5); }],
  },
  street: [['clear', 'F', 2.5, 1.7, 3.8], ['clear', 'F', 7.5, 1.7, 3.8], ['orange', 'F', 0.6, 1.8, 1.1], ['orange', 'F', 7.4, 1.8, 1.15], ['bush', 'F', 4, 0.6, 0.35]],
};

// --- the old house at the corner of Αιγινήτου, plaster gone grey, green shutters and a stair to its door ---
const DUSK = 0x9d9387, SAND = 0xaea192, RIM = 0xc4b9aa, aP = eaves('F', 0, 10.539, 8.5, 0xb5ac9e), aA = eaves('A', 0, 13.51, 8.5, 0xb5ac9e);
const RISE = 18, GO = 0.21, FROM = 0.45, LAND = 4.2;
const old = {
  name: 'odos-pnykos-aiginitou', at: AT, seed: 6917, style: 1, levels: 2, gf: 4.7, fh: 3.55, back: 0, first: 9, paint: DUSK, worn: 0.35,
  ring: [[-30.3, 39.5, 1], [-36.1, 48.3, 1], [-45.4, 38.5, 0], [-36.4, 33.6, 0]], frames: { F: { wall: 0 }, A: { wall: 1 } }, storeys: { 0: [[10.539, 'blind']], 1: [[13.51, 'blind']] },
  plain: [['F', 0, null, -0.9, 4.7, 0, SAND], ['A', 0, null, -0.6, 4.7, 0, SAND]], panes: [],
  boxes: [...tiles(aP), ...tiles(aA), ['F', 0, 10.54, 4.62, 4.8, 0, 0.09, RIM], ['A', 0, 13.51, 4.62, 4.8, 0, 0.09, RIM], 
    ...[2.75, 6.75].flatMap((u) => [['F', u - 0.35, u + 1.6, 4.66, 4.84, 0, 0.75, 0xcfc6b8], ['F', u - 0.15, u + 0.05, 4.36, 4.66, 0, 0.5, RIM], ['F', u + 1.2, u + 1.4, 4.36, 4.66, 0, 0.5, RIM]]),
    // the stair along the wall: a landing before the door, and down from it to the corner
    ['A', 4.4, 6.5, -0.6, LAND, 0, 1.2, SAND], ...Array.from({ length: RISE }, (_, k) => ['A', 6.5 + k * GO, 6.5 + (k + 1) * GO, -0.6, LAND - ((LAND - FROM) * (k + 1)) / (RISE + 1), 0, 1.15, k % 2 ? 0xc2b8a9 : 0xcac0b1]),
    ['A', 4.75, 5, LAND, 7.35, 0, 0.12, RIM], ['A', 6.05, 6.3, LAND, 7.35, 0, 0.12, RIM], ['A', 4.65, 6.4, 7.35, 7.6, 0, 0.2, RIM],
    ['F', 2, 2.6, 9, 9.7, -4, -3.4, 0xa79d90], ['F', 7.6, 8.2, 9, 9.7, -4, -3.4, 0xa79d90]],
  rails: [...[2.75, 6.75].map((u) => ['F', u - 0.32, u + 1.57, 4.84, 0.95, 0.72, 'ornate', 0xb9c2bd]), ['A', 4.42, 6.5, LAND, 0.95, 1.16, 'ornate', 0xaab2ae], ...Array.from({ length: 6 }, (_, k) => ['A', 6.5 + k * 3 * GO, 6.5 + (k + 1) * 3 * GO, LAND - ((LAND - FROM) * (3 * k + 2)) / (RISE + 1), 0.95, 1.12, 'ornate', 0xaab2ae])],
  sweeps: [...cornices(aP), ...cornices(aA)],
  boards: [...[2.75, 6.75].flatMap((u) => [['F', u, u + 1.25, 4.84, 7.55, 0.05, 'tall'], ['F', u, u + 1.25, 1.95, 4, 0.05, 'shut']]), ['F', 2.75, 4, 0.5, 1.15, 0.05, 'low'], ['F', 6.75, 8, 0.3, 1.1, 0.05, 'low'],
    ['A', 2, 2.95, 5.7, 7.35, 0.05, 'shut'], ['A', 8, 8.95, 5.7, 7.35, 0.05, 'shut'], ['A', 10.9, 11.9, 5.7, 7.35, 0.05, 'shut'], ['A', 1.6, 2.5, 1.6, 3.6, 0.05, 'shut'], ['A', 11, 12, 1.9, 3.9, 0.05, 'shut'], ['A', 5, 6.05, LAND, 7.35, 0.06, 'door'],
    ['F', 0, 10.54, -0.9, 4.6, 0.025, 'foot'], ['A', 0, 13.51, 0, 4.6, 0.025, 'side'], ['F', 0.1, 0.75, 3.4, 3.85, 0.04, 'name'], ['A', 12.65, 13.4, 3.3, 3.85, 0.04, 'name']],
  pictures: {
    tall: [120, 260, shutters('#b3a899', '#7f8c69', '#59654a', 0.05)], shut: [110, 180, shutters('#a99e90', '#7a8464', '#565f45', 0.05)], low: [110, 66, shutters('#a99e90', '#7d7a62', '#5b5844', 0.05)],
    door: [105, 315, (g, w, h) => { ground(g, w, h, '#7e8b98'), glass(g, 8, 8, w - 16, h * 0.13, '#565f63', '#2a2f31'); for (const x of [0.07, 0.53]) glass(g, w * x, h * 0.2, w * 0.4, h * 0.42, '#66727a', '#2f373b'), scrolls(g, w * x, h * 0.2, w * 0.4, h * 0.42, '#a9b6c0'), box(g, '#6c7986', w * x, h * 0.67, w * 0.4, h * 0.28); }],
    // the whole foot of both fronts in one picture each: paint on a separate board would show the edges of the board. In the middle big shapes in pink and blue that spell nothing
    foot: [632, 330, (g, w, h) => { sooty(g, w, h, 5); const r = dice(12), blobs = [0, 1, 2, 3, 4].map((k) => [282 + 27 * k, h - 130 + 12 * (k % 2 ? 1 : -1), 12 + 4 * r(), 30 + 9 * r(), r() - 0.5]); for (const [col, more] of [['#2f6da3', 8], ['#bf7f80', 0]]) for (const [x, y, q, z, turn] of blobs) (g.fillStyle = col), g.beginPath(), g.ellipse(x, y, q + more, z + more, turn, 0, 7), g.fill(); g.strokeStyle = '#2f6da3', g.lineWidth = 3; for (const [x, y, q, z] of blobs) g.beginPath(), g.moveTo(x - q * 0.5, y - z * 0.4), g.quadraticCurveTo(x + q * 0.8, y, x - q * 0.2, y + z * 0.5), g.stroke(); tags(g, 12, h - 220, 130, 110, 5, 9, ['#2a2b2f', '#3b7fae', '#2a2b2f', '#b8453f']), tags(g, 500, h - 170, 110, 90, 77, 6, ['#2a2b2f', '#2a2b2f', '#4a4d52']), box(g, 'rgba(38,33,30,.26)', 0, 0, w, h); }], // this front is in the shade most of the day, and a picture does not darken there as a wall does
    side: [608, 207, (g, w, h) => { sooty(g, w, h, 9), tags(g, 555, h - 120, 48, 80, 31, 4, ['#7d63a8', '#4a90c0', '#8fb52f']), tags(g, 20, h - 90, 50, 50, 41, 3, ['#7d63a8', '#b8453f']); }],
    name: [90, 60, (g, w, h) => { ground(g, w, h, '#2d5f9e'), box(g, '#dfe7ee', 4, 4, w - 8, 2), box(g, '#dfe7ee', 4, h - 6, w - 8, 2), box(g, '#dfe7ee', w * 0.3, h * 0.24, w * 0.4, 7), box(g, '#dfe7ee', w * 0.14, h * 0.5, w * 0.72, 9); }],
  },
  street: [['clear', 'A', 7, 1.8, 6], ['clear', 'F', 5, 1.7, 5.5], ['bush', 'A', 4, 0.7, 0.9], ['bush', 'A', 10.7, 0.7, 0.7]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '12_27': { 25185: cafe, 6920: bow }, '12_28': { 25186: five, 25172: seven, 25178: nine, 25176: thirteen, 25187: seventeen, 6917: old } };
