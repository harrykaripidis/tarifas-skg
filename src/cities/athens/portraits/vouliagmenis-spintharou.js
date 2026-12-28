// Βουλιαγμένης with Σπινθάρου. Measured on Mapillary 3829698027255843, 548944216649553, 576145020137744, 1018623648756490, 1451805058587491, 5311239995593780, 526212975688327, 110292721518109 and 503784624730736 (all 26 February 2022).
// The first names and phone numbers on the two windscreen shops are strokes on purpose: no names of persons in the game.
import { BIG, DOOR, OFFICE, ground, says } from './draw.js';

const AT = [-57, 1730];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const scrawl = (g, x, y, w, h, col, n, seed, thick) => { const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = thick), (g.lineCap = 'round'), g.beginPath(); for (let k = 0; k < n; k++) { const a = x + (w * (k + 0.15)) / n, b = (w / n) * 0.7; g.moveTo(a, y + h * r()), g.quadraticCurveTo(a + b * r(), y + h * r(), a + b, y + h * r()); } g.stroke(); };
const lattice = (g, x, y, w, h) => { g.save(), g.beginPath(), g.rect(x, y, w, h), g.clip(), (g.strokeStyle = 'rgba(170,160,150,.3)'), (g.lineWidth = 1), g.beginPath(); for (let k = -h; k < w; k += 8) g.moveTo(x + k, y), g.lineTo(x + k + h, y + h), g.moveTo(x + k + h, y), g.lineTo(x + k, y + h); g.stroke(), g.restore(); };
const roller = (col, dark) => (g, w, h) => { ground(g, w, h, col), (g.fillStyle = dark); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2.5); };

const RED = '#4e1012', OFFWHITE = '#dedad2';
function windscreens(g, w, h) {
  ground(g, w, h, '#f0cd18'), (g.strokeStyle = '#3b3a2c'), (g.lineWidth = 5), g.strokeRect(0, 0, w, h);
  says(g, 'ΠΑΡ ΜΠΡΙΖ', w * 0.5, h * 0.29, w * 0.92, 'slab', h * 0.5, '#b8152b', 800);
  scrawl(g, w * 0.08, h * 0.57, w * 0.58, h * 0.15, '#20252c', 10, 5, 5), scrawl(g, w * 0.08, h * 0.83, w * 0.6, h * 0.09, '#b8152b', 9, 8, 4);
  (g.fillStyle = '#1f4a94'), g.beginPath(), g.ellipse(w * 0.84, h * 0.7, w * 0.11, h * 0.16, 0, 0, 7), g.fill(), says(g, '103', w * 0.84, h * 0.71, w * 0.16, 'plain', h * 0.25, '#f0cd18', 800);
}
/** Dark panes behind a folding grille, in red frames. bars: where the uprights stand, 0 to 1. */
const grille = (bars, top, low, words) => (g, w, h) => {
  ground(g, w, h, '#2c2829'); const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#4a4544'), f.addColorStop(1, '#211e1f'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  lattice(g, 0, h * top, w, h * (1 - top)), (g.fillStyle = RED); for (const b of bars) g.fillRect(w * b - 4, h * top, 8, h);
  g.fillRect(0, h * top, w, 7), g.fillRect(0, h * 0.45, w, 6), g.fillRect(0, h * (1 - low), w, h * low);
  (g.fillStyle = '#d8d6d0'), g.fillRect(w * 0.55, h * 0.52, 15, 19), g.fillRect(w * 0.8, h * 0.6, 12, 14);
  if (words) {
    (g.fillStyle = OFFWHITE), g.fillRect(0, 0, w, h * top), says(g, words[0], w / 2, h * top * (words[1] ? 0.28 : 0.52), w * 0.95, 'plain', h * top * (words[1] ? 0.4 : 0.6), '#4a3b46');
    if (words[1]) says(g, words[1], w / 2, h * top * 0.74, w * 0.95, 'plain', h * top * 0.42, '#a3233a'), (g.fillStyle = '#e8e2e0'), g.fillRect(w * 0.22, h * top * 0.6, w * 0.32, h * 0.15), says(g, 'ΠΩΛΕΙΤΑΙ', w * 0.38, h * top * 0.6 + h * 0.055, w * 0.3, 'plain', h * 0.09, '#b52338');
  }
};
const tags = (seed) => (g, w, h) => { ground(g, w, h, OFFWHITE), scrawl(g, w * 0.15, h * 0.1, w * 0.7, h * 0.2, '#26262a', 3, seed, 4), scrawl(g, w * 0.2, h * 0.36, w * 0.6, h * 0.16, '#26262a', 3, seed + 3, 4), scrawl(g, w * 0.08, h * 0.62, w * 0.84, h * 0.25, '#26262a', 5, seed + 9, 4); };
const annex = (g, w, h) => { ground(g, w, h, '#8a8880'), (g.fillStyle = '#c9c8c0'), g.fillRect(0, 0, w, h * 0.16), scrawl(g, w * 0.2, h * 0.04, w * 0.6, h * 0.08, '#222', 4, 21, 4), g.save(), g.translate(w * 0.1, h * 0.18), roller('#6d665f', '#453f3b')(g, w * 0.8, h * 0.82), g.restore(); };
const banner = (g, w, h) => { ground(g, w, h, '#d9d489'), [0.2, 0.42, 0.64, 0.84].forEach((y, k) => scrawl(g, w * 0.1, h * y - 4, w * 0.8, 8, '#76743f', 14, 31 + k, 2)); };

const WALL = 0xf3f0e9, SLAB = 0xe2dfd7, IRON = 0x77756f, FLOORS = [0, 1, 2].map((k) => 3.9 + 3.15 * k);
const parbriz = {
  name: 'vouliagmenis-spintharou parbriz', at: AT, seed: 14183, levels: 4, gf: 3.9, fh: 3.15, back: 0, first: 1, paint: WALL, slab: [0.22, SLAB], worn: 0.15,
  ring: [[16.5, 0.7, 0], [18.5, 9.3, 2], [15.9, 10.1, 2], [16.4, 12.3, 0], [4.3, 14.6, 1], [5.3, 3.5, 1]],
  frames: { V: { wall: 4 }, S: { wall: 5 } },
  storeys: { 4: [[11.19, 'blind']], 5: [[11.53, 'blind']] },
  plain: [['V', 0, null, -0.8, 3.9, 0, 0xe9e5dd, 0.25], ['S', 0, null, -0.8, 3.9, 0, 0xe9e5dd, 0.25]],
  panes: FLOORS.flatMap((y, k) => [['V', 2.5, 3.5, y + 0.05, y + 2.4, 0.04, BIG, OFFICE, 1, k + 1], ['V', 4.5, 8.4, y + 0.05, y + 2.5, 0.04, BIG, OFFICE, 4, k + 1], ['S', 0.4, 3.2, y + 0.05, y + 2.5, 0.04, BIG, OFFICE, 3, k + 1], ['S', 8.2, 9.5, y + 0.9, y + 2.3, 0.04, BIG, OFFICE, 2, k + 1]]),
  boxes: [
    // each slab runs on to the mitre of the two walls, so that the balcony goes round the corner in one piece
    ...FLOORS.flatMap((y) => [['V', -0.93, 9.4, y - 0.2, y + 0.02, 0, 1.1, SLAB], ['S', 0, 12.46, y - 0.19, y + 0.01, 0, 1.1, SLAB]]),
    ['V', -0.93, 9.4, 13.3, 13.52, 0, 1.1, SLAB], ['S', 0, 12.46, 13.31, 13.51, 0, 1.1, SLAB], ['V', 9.4, 11.19, 13.3, 13.52, 0, 0.12, SLAB],
    ['V', 5.1, 9.4, 3.2, 3.42, 0, 0.35, 0x8a6a4c], ['S', 10.75, 11.05, 3.3, 3.6, 0, 0.3, 0xd8d6d0], ['V', 0.12, 0.24, -0.4, 3.7, 0, 0.12, 0xb9b6ae],
  ],
  rails: FLOORS.flatMap((y) => [['V', -0.9, 9.35, y + 0.02, 0.95, 1.06, 'bars', IRON], ['S', 0.05, 12.43, y + 0.02, 0.95, 1.06, 'bars', IRON]]).concat([['V', 6.6, 11.1, -0.1, 0.95, 4.8, 'bars', 0x141517]]),
  boards: [
    ['V', 0.5, 4.7, 2.55, 3.6, 0.14, 'windscreens', 0.12], ['V', 0.5, 4.7, 0, 2.55, 0.06, 'shopV'], ['V', 5.2, 9.3, 0, 3.15, 0.06, 'red'], ['V', 9.7, 10.7, 0.5, 2.9, 0.05, 'tagsB'],
    ['S', 6, 10.7, 2.6, 3.65, 0.14, 'windscreens', 0.12], ['S', 5.8, 10.8, 0, 2.6, 0.06, 'shopS'], ['S', 2.95, 5.15, 0, 2.9, 0.06, 'red'], ['S', 0.1, 1.9, 0, 2.9, 0.08, 'annex'], ['S', 1.98, 2.88, 0.5, 2.7, 0.05, 'tagsA'], ['S', 10.85, 11.5, 0.3, 1.6, 0.05, 'tagsB'], ['S', 10.88, 11.48, 1.75, 2.35, 0.06, 'disc'],
    ['S', 6.2, 9.4, 4, 4.8, 1.12, 'banner'],
  ],
  pictures: {
    windscreens: [500, 115, windscreens], shopV: [380, 230, grille([0.02, 0.5, 0.72, 0.98], 0.2, 0.06, ['ΤΟΠΟΘΕΤΟΥΜΕ ΑΣΦΑΛΙΣΜΕΝΑ ΠΑΡ ΜΠΡΙΖ', 'ΧΩΡΙΣ ΔΙΚΗ ΣΑΣ ΕΠΙΒΑΡΥΝΣΗ'])], shopS: [400, 208, grille([0.01, 0.26, 0.5, 0.75, 0.99], 0.13, 0.08, ['ΑΣΦΑΛΙΣΜΕΝΑ ΠΑΡ-ΜΠΡΙΖ'])], red: [250, 190, grille([0.02, 0.34, 0.66, 0.98], 0.03, 0.12)],
    annex: [150, 230, annex], tagsA: [90, 210, tags(7)], tagsB: [80, 170, tags(40)], banner: [220, 56, banner],
    disc: [64, 64, (g, w, h) => { ground(g, w, h, OFFWHITE), (g.fillStyle = '#e8cb2c'), g.beginPath(), g.arc(32, 32, 30, 0, 7), g.fill(), (g.strokeStyle = '#1f4a94'), (g.lineWidth = 4), g.stroke(), says(g, '103', 32, 34, 48, 'plain', 26, '#1f4a94', 800); }],
  },
  street: [['mulberry', 'V', 5, 4, 0.8], ['mulberry', 'V', 10.6, 4, 0.7]],
};

/** Mirror glass: the sky, and the houses across the avenue in it. */
const mirror = (cols, rows, dim) => (g, w, h) => {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#5f92cc'), f.addColorStop(0.55, '#a9c6de'), f.addColorStop(1, '#4a6482'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = 'rgba(60,78,104,.75)'), g.beginPath(), g.moveTo(0, h), g.lineTo(0, h * 0.5), g.lineTo(w * 0.2, h * 0.42), g.lineTo(w * 0.24, h * 0.72), g.lineTo(w * 0.42, h * 0.76), g.lineTo(w * 0.7, h * 0.38), g.lineTo(w, h * 0.5), g.lineTo(w, h), g.fill();
  (g.fillStyle = 'rgba(225,230,232,.4)'); for (let k = 0; k < 4; k++) g.fillRect(w * 0.48, h * (0.6 + 0.09 * k), w * 0.42, h * 0.035);
  if (dim) (g.fillStyle = `rgba(28,40,64,${dim})`), g.fillRect(0, 0, w, h);
  (g.fillStyle = '#26374f'); for (let k = 0; k <= cols; k++) g.fillRect((w * k) / cols - 1, 0, 2, h); for (let k = 0; k <= rows; k++) g.fillRect(0, (h * k) / rows - 1, w, 2);
};
const zigzag = (n) => (g, w, h) => { ground(g, w, h, '#e3d68c'), (g.fillStyle = '#1f97a3'); for (let k = 0; k < n; k++) g.beginPath(), g.moveTo((w * k) / n, h), g.lineTo((w * (k + 0.5)) / n, h * 0.06), g.lineTo((w * (k + 1)) / n, h), g.fill(); (g.fillStyle = 'rgba(40,60,60,.5)'); for (let k = 0; k < n * 2; k++) g.fillRect((w * k) / n / 2, 0, 1.5, h); };
function posters(g, w, h) {
  ground(g, w, h, '#20252b'), (g.fillStyle = 'rgba(240,236,205,.75)'); for (let k = 0; k < 9; k++) g.fillRect(w * (0.02 + 0.11 * k), h * 0.12 + (k % 2) * 5, w * 0.08, 3);
  ['#cfd8c4', '#e4dccb', '#d9c9a8', '#2d5fae', '#26408c', '#dfe3e2', '#c8dbe6'].forEach((c, k) => {
    const x = w * (0.02 + 0.14 * k), a = w * 0.13; (g.fillStyle = c), g.fillRect(x, h * 0.36, a, h * 0.42);
    if (k === 3) { (g.fillStyle = '#e9eef2'); for (let j = 0; j < 4; j++) g.fillRect(x, h * (0.41 + 0.1 * j), a, h * 0.045); }
    else if (k !== 4) ['#b5532f', '#6d9a3c', '#d9a23a'].forEach((q, j) => { (g.fillStyle = q), g.beginPath(), g.ellipse(x + a * (0.28 + 0.22 * j), h * (0.6 + 0.05 * (j % 2)), a * 0.16, h * 0.09, 0, 0, 7), g.fill(); });
  });
  (g.fillStyle = '#e3d68c'), g.fillRect(0, h * 0.8, w, h * 0.2), (g.fillStyle = '#1f97a3'); for (let k = 0; k < 14; k++) g.beginPath(), g.moveTo((w * k) / 14, h), g.lineTo((w * (k + 0.5)) / 14, h * 0.81), g.lineTo((w * (k + 1)) / 14, h), g.fill();
  (g.fillStyle = '#23304f'); for (let k = 0; k <= 14; k++) g.fillRect((w * k) / 14 - 2, 0, 4, h);
}
const stone = (g, w, h) => { ground(g, w, h, '#cdb48a'), (g.fillStyle = '#5e4e3a'); for (let k = 1; k < 7; k++) g.fillRect(0, (h * k) / 7, w, 3); (g.fillStyle = '#23262c'), g.fillRect(w * 0.18, h * 0.24, w * 0.24, h * 0.76), (g.fillStyle = '#26356b'), g.fillRect(w * 0.18, h * 0.2, w * 0.24, 7), g.fillRect(w * 0.29, h * 0.24, 4, h * 0.76); };
const seams = (g, w, h) => { ground(g, w, h, '#e6e6e3'), (g.fillStyle = '#7f8585'); for (const y of [0.1, 0.13, 0.36, 0.39, 0.64, 0.67, 0.9, 0.93]) g.fillRect(0, h * y, w, 2); for (const [x, y] of [[0.3, 0.14], [0.4, 0.4], [0.7, 0.14], [0.55, 0.68], [0.8, 0.68], [0.25, 0.68], [0.75, 0.4]]) g.fillRect(w * x, h * y, 2, h * 0.21); };
const letter = (c) => [72, 72, (g, w, h) => { ground(g, w, h, '#ebdf86'), says(g, c, w / 2, h * 0.5, w * 0.94, 'plain', h * 1.05, '#147f92', 800); }];

const PALE = 0xe6e6e3, NAVY = 0x121a3a, SIGN = 'Γαλαξίας'.split('');
// The tower stands in the cut-off corner of the ring; its painted foot is a ring of flat pictures, since pictures cannot bend.
const HUB = [0.05, -2.45], ROUND = [-104, -77, -50, -23, 4].map((d) => (d * Math.PI) / 180).map((a) => [HUB[0] + 2.71 * Math.sin(a), HUB[1] + 2.71 * Math.cos(a)]);
const galaxias = {
  name: 'vouliagmenis-spintharou galaxias', at: AT, seed: 12784, levels: 5, gf: 5, fh: 2.9, back: 0, first: 1, paint: PALE, slab: [0.22, PALE],
  ring: [[-5.9, -41.8, 1], [-8.3, -7.1, 1], [-16.3, -7.4, 1], [-16.15, -4.9, 1], [-18.6, -2.25, 1], [-23.9, -2.3, 1], [-21.8, -15.1, 1], [-26.3, -15, 1], [-27.5, -20.4, 0], [-24.9, -20.9, 0], [-27.3, -32.3, 2], [-22.5, -33.6, 2], [-22.4, -37.8, 2], [-17.7, -38.6, 2], [-18.3, -42.9, 0]],
  frames: {
    W: { wall: 0 }, X: { wall: 1 }, T: { wall: 2 }, C: { wall: 3 }, L: { wall: 4 }, M: { wall: 5 }, O: { wall: 6 }, Q: { wall: 7 },
    A: { wall: 0, from: [0, -3.6], to: [34.78, -3.6] }, end: { wall: 0, from: [34.78, -3.6], to: [34.78, 0] }, sign: { wall: 0, from: [0.1, 0.12], to: [0.1, 1.12] }, back: { wall: 0, from: [0.26, 1.12], to: [0.26, 0.12] },
    ...Object.fromEntries([0, 1, 2, 3].map((k) => ['t' + k, { wall: 2, from: ROUND[k], to: ROUND[k + 1] }])),
  },
  storeys: { 0: [[34.78, 'blind']], 1: [[8.01, 'blind']], 2: [[2.5, 'blind']], 3: [[3.61, 'blind']], 4: [[5.3, 'blind']], 5: [[12.97, 'blind']], 6: [[4.5, 'blind']], 7: [[5.53, 'blind']] },
  plain: [['X', 0, 4.42, -0.8, 5, 0, PALE], ...['T', 'C', 'L', 'M', 'O', 'Q'].map((f) => [f, 0, null, -0.8, 5, 0, PALE]), ['A', 0, 24, -0.8, 5, 0, 0x4a4d52], ['A', 24, null, -0.8, 5, 0, 0x77757a, 0.6], ['end', 0, null, -0.8, 5, 0, 0x8f8e8c]],
  panes: [['X', 0.85, 1.75, 0, 2.45, 0.09, DOOR]],
  rounds: [['T', ...HUB, 2.6, -0.8, 19.6, PALE]],
  boxes: [
    ...[[0.05, 1.15], [15.3, 16.9], [23.4, 25], [33.6, 34.76]].map(([a, z]) => ['W', a, z, -0.8, 5, -0.9, 0, 0xd9d9d6]), ['W', 0, 34.78, 4.4, 5, -0.3, 0.1, 0xcfc49c], ['X', 4.42, 8.05, 4.4, 5, -0.3, 0.12, 0xb9b9b6], ['X', 4.1, 4.42, -0.8, 5, -0.4, 0.05, NAVY],
    ['X', 0.2, 4.3, 3.3, 3.45, 0, 1.6, NAVY], ['sign', 0.05, 0.98, 4.7, 13.2, -0.14, 0, 0xd8d8d2],
    ['X', 7.1, 8.3, -0.3, 1.75, 2.2, 3.2, 0xb8202a], ['X', 5.7, 6.9, -0.3, 1.1, 2.3, 3.1, 0x2f4a3a],
  ],
  floors: [['W', [[0, 0], [34.78, 0], [34.78, -3.65], [0, -3.65]], 4.97, false, 0xb4b4b1]],
  cloths: [['X', 0.25, 4.25, 4.1, 1.6, 0.6, 0xe0d3a2]],
  rails: [['W', 1.2, 15.2, -0.1, 0.95, 3.1, 'bars', 0x141517], ['W', 17, 33.5, -0.1, 0.95, 3.1, 'bars', 0x141517], ['X', 2.4, 4.4, 0, 0.95, 2, 'bars', 0x9a9c9e]],
  boards: [
    ['W', 1.8, 24, 5.3, 15.6, 0.05, 'mirror', 0.04], ['W', 24.2, 34.6, 5.3, 15.6, 0.05, 'dim', 0.04], ['X', 4.5, 7.8, 5.05, 14.2, 0.06, 'strip', 0.04], ['X', 0.05, 4.45, 5.05, 16.4, 0.04, 'seams'],
    ['W', 3, 11.4, 4.45, 4.98, 0.13, 'market', 0.35], ['W', 12.6, 23.2, 4.2, 5.5, 0.2, 'name', 0.5], ['X', 0.1, 4.1, -0.1, 3.3, 0.05, 'stone'],
    ['A', 0.4, 12, 0.2, 4.3, 0.06, 'posters', 0.4], ['A', 12, 23.6, 0.2, 4.3, 0.06, 'posters', 0.4], ['A', 24.6, 33.4, 0.1, 3.4, 0.06, 'paintwork'],
    ...[0, 1, 2, 3].map((k) => ['t' + k, 0, 1.265, -0.3, 2.95, 0, 'one']), ['L', 0, 2.65, -0.3, 2.95, 0.05, 'two'], ['L', 2.65, 5.3, -0.3, 2.95, 0.05, 'two'], ...[0, 1, 2, 3].map((k) => ['M', 0.1 + 3.2 * k, 3.3 + 3.2 * k, -0.3, 2.95, 0.05, 'two']), ['T', 1.2, 2.45, -0.3, 2.95, 0.05, 'one'],
    ...SIGN.flatMap((_, k) => [['sign', 0.05, 0.98, 12.2 - 1.06 * k, 13.06 - 1.06 * k, 0.02, 'g' + k, 0.4], ['back', 0.02, 0.95, 12.2 - 1.06 * k, 13.06 - 1.06 * k, 0.02, 'g' + k, 0.4]]),
    ['X', 7.15, 8.25, 0.3, 1.7, 3.22, 'recycle'],
  ],
  pictures: {
    mirror: [480, 224, mirror(16, 6, 0)], dim: [220, 218, mirror(8, 6, 0.45)], strip: [96, 266, mirror(3, 6, 0.25)], seams: [120, 300, seams],
    market: [440, 28, (g, w, h) => { ground(g, w, h, '#cfc49c'), says(g, 'SUPER MARKET', w / 2, h * 0.54, w * 0.96, 'slab', h * 0.95, '#8c2a3a', 800); }],
    name: [600, 74, (g, w, h) => { ground(g, w, h, '#4e6f8f'), says(g, 'Γαλαξίας', w / 2 + 4, h * 0.55, w * 0.9, 'plain', h * 0.98, '#1b8fa0', 800), says(g, 'Γαλαξίας', w / 2, h * 0.5, w * 0.9, 'plain', h * 0.98, '#f1f0e6', 800); }],
    stone: [240, 204, stone], posters: [500, 177, posters], one: [44, 113, zigzag(1)], two: [92, 113, zigzag(2)],
    paintwork: [260, 98, (g, w, h) => { ground(g, w, h, '#69666b'), scrawl(g, 12, 26, w * 0.5, 50, '#a9a4b0', 7, 51, 5), scrawl(g, w * 0.55, 20, w * 0.4, 55, '#3a3740', 6, 63, 5); }],
    recycle: [110, 140, (g, w, h) => { ground(g, w, h, '#b8202a'), says(g, 'RECYCOM', w / 2, h * 0.16, w * 0.9, 'plain', 20, '#f1e9e6', 800), (g.strokeStyle = '#f1e9e6'), (g.lineWidth = 9); for (let k = 0; k < 3; k++) g.beginPath(), g.arc(w / 2, h * 0.6, 28, k * 2.09, k * 2.09 + 1.5), g.stroke(); }],
    ...Object.fromEntries(SIGN.map((c, k) => ['g' + k, letter(c)])),
  },
  glows: [['A', 6, 1.4, 3.4, 5, 2.4, 1.2], ['A', 18, 1.4, 3.4, 5, 2.4, 1.2]],
  street: [['clear', 'W', 21.2, 2.7, 2.5, 'tree']],
};

const BROWN = '#3f2c23';
const pane = (g, x, y, w, h, light = '#46504f') => { const f = g.createLinearGradient(x, y, x + w, y + h); f.addColorStop(0, light), f.addColorStop(1, '#14181a'), (g.fillStyle = f), g.fillRect(x, y, w, h); };
function carparts(g, w, h) {
  ground(g, w, h, BROWN), pane(g, w * 0.03, h * 0.12, w * 0.32, h * 0.62), pane(g, w * 0.37, h * 0.06, w * 0.14, h * 0.94), pane(g, w * 0.62, h * 0.08, w * 0.35, h * 0.66);
  (g.fillStyle = '#4d7f6d'), g.fillRect(w * 0.6, h * 0.78, w * 0.38, h * 0.18), (g.fillStyle = '#b8b5aa'), g.fillRect(w * 0.03, h * 0.78, w * 0.32, h * 0.16);
  const r = dice(12); for (let k = 0; k < 26; k++) (g.fillStyle = ['#a33b30', '#c9c5b6', '#3f68a0', '#c9a23c'][k % 4]), g.fillRect(w * (0.05 + 0.27 * r()), h * (0.42 + 0.26 * r()), 9, 10);
  scrawl(g, w * 0.65, h * 0.2, w * 0.28, h * 0.12, '#e8e8e2', 7, 14, 3), scrawl(g, w * 0.66, h * 0.42, w * 0.25, h * 0.12, '#e8e8e2', 6, 19, 3);
}
function cornerdoors(g, w, h) {
  ground(g, w, h, BROWN), pane(g, w * 0.08, h * 0.12, w * 0.2, h * 0.6), scrawl(g, w * 0.1, h * 0.25, w * 0.16, h * 0.1, '#e8e8e2', 5, 23, 3), scrawl(g, w * 0.1, h * 0.45, w * 0.15, h * 0.1, '#e8e8e2', 4, 27, 3), (g.fillStyle = '#9da39c'), g.fillRect(w * 0.08, h * 0.76, w * 0.2, h * 0.2);
  (g.fillStyle = '#e4e4df'), g.fillRect(w * 0.31, h * 0.06, w * 0.61, h * 0.94); for (let k = 0; k < 3; k++) pane(g, w * (0.33 + 0.2 * k), h * 0.11, w * 0.17, h * 0.8), (g.fillStyle = '#ddd9cc'), g.fillRect(w * (0.36 + 0.2 * k), h * 0.2, 16, 20), scrawl(g, w * (0.35 + 0.2 * k), h * 0.5, w * 0.13, h * 0.12, '#dfe3df', 4, 33 + k, 2);
}
const cornersign = (g, w, h) => {
  ground(g, w, h, '#d9dbe0'), says(g, 'ΠΑΡΜΠΡΙΖ-SECURIT-TRIPLEX', w / 2, h * 0.12, w * 0.95, 'plain', h * 0.19, '#24336e', 800), says(g, 'ΤΣΙΜΟΥΧΕΣ ΦΙΛΕΤΑ ΛΑΣΤΙΧΑ', w / 2, h * 0.32, w * 0.95, 'plain', h * 0.18, '#a02f42', 800), says(g, 'ΚΡΥΣΤΑΛΛΩΝ ΘΥΡΩΝ ΠΑΡΜΠΡΙΖ', w / 2, h * 0.5, w * 0.95, 'plain', h * 0.16, '#24336e', 800);
  (g.fillStyle = '#b39a62'), g.fillRect(0, h * 0.6, w, h * 0.4), scrawl(g, w * 0.36, h * 0.65, w * 0.28, h * 0.1, '#f0ead8', 7, 71, 4), says(g, 'ΛΕΩΦ. ΒΟΥΛΙΑΓΜΕΝΗΣ 101', w / 2, h * 0.89, w * 0.7, 'plain', h * 0.13, '#f0ead8');
};
const bluesign = (g, w, h) => { ground(g, w, h, '#2b4a66'), says(g, 'Είδη αυτοκινήτων 101', w / 2, h * 0.2, w * 0.86, 'plain', h * 0.25, '#d5dde0', 800), scrawl(g, w * 0.34, h * 0.4, w * 0.32, h * 0.13, '#d5dde0', 7, 81, 3), scrawl(g, w * 0.08, h * 0.62, w * 0.84, h * 0.1, '#b08e4a', 16, 85, 4), scrawl(g, w * 0.08, h * 0.81, w * 0.84, h * 0.1, '#b08e4a', 16, 88, 4); };
const oldshop = (g, w, h) => { ground(g, w, h, '#b9b3a2'), (g.fillStyle = '#9d9786'), g.fillRect(0, 0, w, h * 0.2), pane(g, w * 0.06, h * 0.3, w * 0.52, h * 0.55), (g.fillStyle = '#26292a'), g.fillRect(w * 0.64, h * 0.28, w * 0.31, h * 0.72), (g.fillStyle = '#e2e1da'); for (let k = 0; k < 5; k++) g.fillRect(w * (0.65 + 0.065 * k), h * 0.28, 4, h * 0.72); g.fillRect(w * 0.64, h * 0.28, w * 0.31, 5), g.fillRect(w * 0.64, h * 0.6, w * 0.31, 5); };
// This front lies in shade, where the game lifts pictures: painted darker than it is in the photos.
const sideshop = (g, w, h) => { ground(g, w, h, '#1a100d'), (g.fillStyle = '#6b6860'), g.fillRect(0, h * 0.72, w, h * 0.28); for (let k = 0; k < 4; k++) pane(g, w * (0.03 + 0.245 * k), h * 0.36, w * 0.22, h * 0.32, '#1a1f20'); };
const gate = (g, w, h) => { ground(g, w, h, '#5f5b4f'), (g.fillStyle = '#0a0b0b'), g.fillRect(w * 0.1, h * 0.08, w * 0.8, h * 0.92), (g.fillStyle = '#2b2925'); for (let k = 0; k <= 8; k++) g.fillRect(w * (0.1 + 0.1 * k) - 1.5, h * 0.08, 3, h * 0.92); for (const y of [0.3, 0.62]) g.fillRect(w * 0.1, h * y, w * 0.8, 4); };

const blinds = (g, w, h) => { ground(g, w, h, '#3b2a22'), (g.fillStyle = '#1b1413'); for (let y = 8; y < h - 6; y += 6) g.fillRect(7, y, w / 2 - 10, 3), g.fillRect(w / 2 + 3, y, w / 2 - 10, 3); };
const curtain = (g, w, h) => { ground(g, w, h, '#3b2a22'); for (let k = 0; k < 3; k++) (g.fillStyle = k === 1 ? '#2a2c2e' : '#c9c8c0'), g.fillRect(w * (0.04 + 0.32 * k), h * 0.22, w * 0.28, h * 0.72); };
const CREAM = 0xe6dfca, EDGE = 0xd6cfbc, BARS = 0x55534e;
const lowhouse = {
  name: 'vouliagmenis-spintharou lowhouse', at: AT, seed: 14192, levels: 2, gf: 3.75, fh: 3.25, back: 0, first: 1, paint: CREAM, slab: [0.2, EDGE], worn: { P: 0.8, D: 0.2, K: 0.15, V: 0.2 },
  ring: [[13.7, -20.1, 2], [18.5, -22, 1], [20.2, -17.2, 1], [18.2, -16.4, 1], [20.8, -9.1, 1], [9.7, -6.1, 1], [6, -9.8, 1], [8, -20.6, 0]],
  frames: { R: { wall: 1 }, U: { wall: 2 }, P: { wall: 3 }, D: { wall: 4 }, K: { wall: 5 }, V: { wall: 6 } },
  storeys: { 1: [[5.09, 'blind']], 2: [[2.16, 'blind']], 3: [[7.75, 'blind', { tint: 0xcbb878 }]], 4: [[11.5, 'blind']], 5: [[5.23, 'blind']], 6: [[10.98, 'blind']] },
  plain: [['R', 0, null, -0.8, 3.75, 0, 0xbdb297, 0.8], ['U', 0, null, -0.8, 3.75, 0, 0xbdb297, 0.8], ['P', 0, null, -0.8, 3.75, 0, 0xcbb878, 0.9], ['D', 0, null, -0.8, 3.75, 0, 0xd9d2be, 0.25], ['K', 0, null, -0.8, 3.75, 0, 0x4a352a], ['V', 0, 3.1, -0.8, 3.75, 0, 0xb9b3a2, 0.4], ['V', 3.1, null, -0.8, 3.75, 0, 0x4a352a]],
  panes: [['D', 4.9, 5.9, 0, 2.3, 0.05, DOOR], ['D', 1.6, 2.8, 4.6, 6.1, 0.05, BIG, OFFICE, 2, 1], ['D', 5, 6.2, 3.85, 6.1, 0.05, BIG, OFFICE, 2, 1], ['D', 8.2, 9.4, 3.85, 6.1, 0.05, BIG, OFFICE, 2, 1]],
  boxes: [
    // slabs, eaves and rails are longer than their walls by what the mitre of the bend needs
    ['V', 0, 11.52, 3.55, 3.77, 0, 1.1, EDGE], ['K', -0.54, 5.78, 3.56, 3.76, 0, 1.1, EDGE], ['D', -0.55, 10.9, 3.55, 3.77, 0, 1.1, EDGE],
    ['V', 0, 11.42, 6.95, 7.15, 0, 0.9, EDGE], ['K', -0.44, 5.68, 6.96, 7.14, 0, 0.9, EDGE], ['D', -0.45, 11.4, 6.95, 7.15, 0, 0.9, EDGE],
    ['V', 6.4, 7.2, 5.7, 6.25, 0, 0.35, 0xd6d6d0], ['K', 4.4, 5.1, 5.6, 6.1, 0, 0.35, 0xd6d6d0], ['D', 0.6, 1.5, 2.5, 3.1, 0, 0.4, 0xc9c8c2], ['V', 3.1, 3.4, -0.8, 3.5, 0, 0.12, 0x3a2a22], ['D', 11, 11.46, -0.8, 7, 0, 0.14, 0x8f8878],
  ],
  rails: [['V', 0.05, 11.5, 3.77, 0.9, 1.05, 'bars', BARS], ['K', -0.52, 5.76, 3.77, 0.9, 1.05, 'bars', BARS], ['D', -0.52, 10.85, 3.77, 0.9, 1.05, 'bars', BARS]],
  cloths: [['V', 2.6, 8.8, 3.5, 1.9, 0.5, 0xc08a4a]],
  boards: [['V', 0.9, 2.3, 4.6, 6.2, 0.05, 'curtain'], ['V', 3.9, 6, 4.6, 6.2, 0.05, 'curtain'], ...[['V', 8.3, 9.5], ['K', 0.9, 1.9], ['K', 3, 4.1]].map((a) => [...a, 3.85, 6.1, 0.05, 'blinds']),
    ['V', 0.2, 3.05, 0, 3.2, 0.05, 'oldshop'], ['V', 3.5, 8.4, 2.25, 3.35, 0.12, 'bluesign', 0.06], ['V', 3.5, 8.7, 0, 2.25, 0.06, 'carparts', 0.12], ['K', 0.6, 4.7, 2.15, 3.45, 0.12, 'cornersign', 0.08], ['K', 0.3, 4.9, 0, 2.15, 0.06, 'cornerdoors', 0.12], ['D', 0.2, 4.4, 0, 3.3, 0.06, 'sideshop'], ['D', 7.2, 9.4, 0, 2.9, 0.06, 'gate']],
  pictures: { blinds: [100, 170, blinds], curtain: [150, 130, curtain], oldshop: [200, 225, oldshop], bluesign: [470, 106, bluesign], carparts: [400, 173, carparts], cornersign: [430, 136, cornersign], cornerdoors: [380, 178, cornerdoors], sideshop: [210, 165, sideshop], gate: [130, 171, gate] },
  glows: [['K', 2.8, 1.2, 2.6, 1.8, 1.8, 0.8]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_33': { 14183: parbriz, 12784: galaxias, 14192: lowhouse } };
