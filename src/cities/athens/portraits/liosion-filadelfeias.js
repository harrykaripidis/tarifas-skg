// Λιοσίων with Φιλαδελφείας and Ιουλιανού, measured on panoramas of February 2022 (Mapillary 729855328350968, 729029818140303, 654320055664407, 349850096905353, 4754217951373957, 665148741205896, 1148279839266425,
// 3189912214614163, 544042143847785, 401544358564908, 698211321291752, 963525897636211, 2463139877150934 and 1007325769905791) that tools/fronts-flat.py straightened. See src/world/portrait.js for what the numbers are.
// The map has the pink house as six storeys: the photographs show two.
import { BIG, CAFE, DOOR, SMALL, ground, plate, says } from './draw.js';

const AT = [-1009, -1841];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const cloth = (f, a, z, k, gf, fh, col, out = 1.45, drop = 1) => [f, a, z, gf + fh * k - 0.3, out, drop, col];
/** What sprays left: unreadable, each wall with a seed of its own. fat: filled letters with a rim, else lines. */
const spray = (g, x, y, wide, high, seed, inks, fat) => {
  const r = dice(seed), n = Math.max(2, Math.round(wide / high)); g.lineJoin = g.lineCap = 'round';
  for (let k = 0; k < n; k++) {
    const X = x + (wide * (k + 0.1)) / n, a = (wide / n) * 0.85; g.beginPath(), g.moveTo(X, y + high * (0.7 + 0.3 * r()));
    for (let q = 0; q < 4; q++) g.quadraticCurveTo(X + a * r(), y + high * r(), X + a * (0.15 + 0.28 * q), y + high * (q % 2 ? 0.05 + 0.3 * r() : 0.65 + 0.35 * r()));
    if (fat) { g.lineWidth = high * 0.34, (g.strokeStyle = inks[0]), g.stroke(), (g.lineWidth = high * 0.22), (g.strokeStyle = inks[1 + (k % (inks.length - 1))]), g.stroke(); } else (g.lineWidth = high * 0.07), (g.strokeStyle = inks[k % inks.length]), g.stroke();
  }
};
const strokes = (g, x, y, wide, high, col, seed) => { const r = dice(seed); (g.fillStyle = col); for (let q = x; q < x + wide; q += high * 0.72) g.fillRect(q, y + high * 0.12 * r(), high * 0.2, high), g.fillRect(q, y + high * (0.05 + 0.6 * r()), high * 0.5, high * 0.2); };
const stains = (g, w, h, seed, n = 9) => { const r = dice(seed); for (let k = 0; k < n; k++) { const x = w * r(), d = w * (0.01 + 0.05 * r()); (g.fillStyle = `rgba(60,50,40,${0.05 + 0.1 * r()})`), g.fillRect(x, h * 0.3 * r(), d, h * (0.2 + 0.7 * r())); } };
/** Bars before dark glass, as all the windows of the old shop have them. */
const grille = (n, seed) => (g, w, h) => { ground(g, w, h, '#2b2e31'); const r = dice(seed); for (let k = 0; k < 14; k++) (g.fillStyle = ['#5b6468', '#7c3a34', '#3d7f8c', '#8b8a82', '#44505c'][k % 5]), g.fillRect(w * r(), h * (0.35 + 0.5 * r()), w * 0.13, h * 0.12); (g.fillStyle = '#b9bcb9'); for (let k = 0; k <= n; k++) g.fillRect((w * k) / n - 1.5, 0, 3, h); g.fillRect(0, h * 0.8, w, 4), g.fillRect(0, 0, w, 5), g.fillRect(0, h - 5, w, 5); };

/* The flats on pillars */
const GREY = 0xa79d90, COLUMN = 0x5d6c82, GREEN = 0x1f6e58, G1 = 4, F1 = 2.95;
const vacuums = (g, w, h) => {
  ground(g, w, h, '#c9a93a'), stains(g, w, h, 4); says(g, 'Electrolux', w * 0.36, h * 0.2, w * 0.4, 'slab', h * 0.32, '#5d6a80'), says(g, 'ΣΚΟΥΠΕΣ - ΠΑΡΚΕΤΕΖΕΣ', w * 0.34, h * 0.52, w * 0.56, 'plain', h * 0.24, '#5d6a80'), strokes(g, w * 0.12, h * 0.72, w * 0.44, h * 0.17, '#6d7686', 8);
  (g.fillStyle = '#b5583f'); for (let k = 0; k < 10; k++) g.beginPath(), g.ellipse(w * (0.68 + 0.065 * (k % 5)), h * (k < 5 ? 0.35 : 0.68) - k, h * 0.13, h * 0.08, -0.5, 0, 7), g.fill();
};
const repairs = (g, w, h) => { ground(g, w, h, '#d9b51f'), says(g, 'electrofot', w * 0.6, h * 0.2, w * 0.66, 'soft', h * 0.34, '#2d5fa6'), says(g, 'AEG', w * 0.3, h * 0.46, w * 0.16, 'plain', h * 0.18, '#b0302a'), says(g, 'Rohnson / Stirella', w * 0.68, h * 0.46, w * 0.5, 'slab', h * 0.17, '#b0302a'), says(g, 'ΑΝΤΑΛΛΑΚΤΙΚΑ - ΕΠΙΣΚΕΥΕΣ', w * 0.5, h * 0.72, w * 0.94, 'plain', h * 0.15, '#26231a'), stains(g, w, h, 9, 5); };
const mesh = (g, w, h) => { ground(g, w, h, '#33353a'), (g.fillStyle = '#8c9496'), g.fillRect(w * 0.12, h * 0.12, w * 0.26, h * 0.44), g.fillRect(w * 0.52, h * 0.16, w * 0.26, h * 0.4), (g.fillStyle = '#7d6a52'), g.fillRect(w * 0.1, h * 0.6, w * 0.7, h * 0.14), (g.strokeStyle = '#8f9290'), (g.lineWidth = 1.2), g.beginPath(); for (let x = -h; x < w; x += 11) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h); g.stroke(); };
/** The shop under the arcade: a lit door among things that hang outside. */
const bazaar = (g, w, h) => { ground(g, w, h, '#1c1b1c'); const r = dice(6); (g.fillStyle = '#d9d2bd'), g.fillRect(w * 0.4, h * 0.3, w * 0.16, h * 0.62), (g.strokeStyle = '#d23a30'), (g.lineWidth = 4), g.strokeRect(w * 0.4, h * 0.3, w * 0.16, h * 0.62); for (let k = 0; k < 90; k++) { const x = w * r(); if (x > w * 0.38 && x < w * 0.57) continue; (g.fillStyle = ['#7d4a36', '#8d8a80', '#3f5f7a', '#a58f3a', '#5f7a4c', '#9b3a34'][k % 6]), g.fillRect(x, h * (0.25 + 0.65 * r()), 5 + 8 * r(), 6 + 9 * r()); } (g.fillStyle = '#4a4038'), g.fillRect(0, h * 0.04, w, h * 0.15), strokes(g, w * 0.3, h * 0.07, w * 0.4, h * 0.08, '#8b7f70', 3); };
const remains = (g, w, h) => {
  ground(g, w, h, '#94806a'); const r = dice(41); for (let y = 0; y < h; y += 5) for (let x = -9 * r(); x < w; x += 12) (g.fillStyle = ['#9c7157', '#a58468', '#8a7460', '#b09a80'][Math.floor(4 * r())]), g.fillRect(x, y, 10.5, 3.8);
  for (const [x, a, c] of [[0.04, 0.29, '#c3cabb'], [0.36, 0.3, '#cdb3a5'], [0.72, 0.25, '#bdb4a4']]) (g.fillStyle = c), g.fillRect(w * x, h * 0.2, w * a, h * 0.56);
  spray(g, w * 0.06, h * 0.36, w * 0.25, h * 0.32, 17, ['#22242a']), spray(g, w * 0.38, h * 0.36, w * 0.26, h * 0.32, 29, ['#22242a']), stains(g, w, h, 12);
};
const flats = {
  name: 'liosion-filadelfeias pillars', at: AT, seed: 21120, levels: 6, gf: G1, fh: F1, back: 0, first: 1, sun: true, paint: GREY, slab: [0.2, 0xb1aaa0], worn: 0.6,
  flats: { rail: 'bars', iron: 0xb7b7b2, cloth: false },
  ring: [[12.1, -37.9, 1], [18.6, -18.4, 1], [6.9, -15, 1], [5.5, -19.2, 1], [1.8, -17.9, 1], [-2.1, -34, 0]],
  frames: { Q: { wall: 0 }, S: { wall: 1 }, T: { wall: 2 }, P: { wall: 3 }, W: { wall: 4 }, A: { wall: 4, from: [0, -4.1], to: [16.57, -4.1] }, end: { wall: 4, from: [0, 0], to: [0, -4.1] } },
  storeys: { 0: [[13, 'blind', { tint: 0xc9bda6 }], [20.55, 'flats', { deep: 1 }]], 1: [[1.3, 'blind', { tint: 0xc2b49d }], [11.7, 'flats', { deep: 1 }], [12.18, 'blind', { tint: 0xc2b49d }]], 2: [[4.43, 'blind', { tint: 0xc2b49d }]], 3: [[0.4, 'blind', { tint: 0xc2b49d }], [3.92, 'flats', { deep: 1 }]], 4: [[0.4, 'blind'], [16.1, 'flats', { deep: 1.4 }], [16.57, 'blind', { tint: 0xc2b49d }]] },
  plain: [['Q', 0, null, -0.8, G1, 0, 0xa08f7a, 0.8], ['S', 0, null, -0.8, G1, 0, 0x6b6e76], ['T', 0, null, -0.8, G1, 0, 0x5f636b], ['A', 0, null, -0.8, G1, 0, 0x4b4744], ['end', 0, null, -0.8, G1, 0, 0x6d6862]],
  panes: [['A', 12.9, 14.6, 0, 2.7, 0.04, DOOR]],
  boxes: [
    ...[[0, 0.6], [4, 4.65], [7.9, 8.55], [11.9, 12.55], [15.9, 16.57]].map(([a, z]) => ['W', a, z, -0.8, G1, -0.6, 0, COLUMN]), ['P', 0, 0.35, -0.8, G1, -0.6, 0.02, COLUMN], ['W', 0, 16.57, 3.55, 3.98, -0.35, 0.01, 0x7d8592], ['P', 0, 3.92, 3.55, 3.98, -0.35, 0.01, 0x7d8592],
    ...[0, 4.1, 8.3, 11.7].map((u) => ['S', u, u + 0.4, -0.8, 2.8, 0, 0.1, COLUMN]), ['S', 0.4, 11.7, 2.5, 2.75, 0, 0.12, 0x8a8a86],
    ['P', 0.35, 0.95, 0.2, 1.7, 0.02, 0.35, 0xc5c5c0],
    ...[1, 3.6].map((u) => ['S', u, u + 0.08, 0, 0.9, 1.7, 1.78, 0xa3362c]), ['S', 1, 3.68, 0.85, 0.93, 1.7, 1.78, 0xa3362c],
  ],
  floors: [['W', [[0, 0], [16.57, 0], [16.57, -4.1], [0, -4.1]], 3.99, false, 0x8b8780]],
  cloths: [
    cloth('W', 0.6, 8, 1, G1, F1, GREEN, 1.6, 1.7), cloth('W', 8.2, 16, 1, G1, F1, GREEN, 1.6, 1.8), cloth('W', 0.6, 8, 2, G1, F1, GREEN, 1.7, 1.5), cloth('W', 0.6, 8, 3, G1, F1, 0x2f7a66, 1.5, 0.6), cloth('W', 8.2, 16, 3, G1, F1, 0x7f8a4e, 1.8, 0.9), cloth('W', 8.2, 16, 4, G1, F1, 0x6d8a52, 1.8, 0.9), cloth('W', 0.6, 8, 5, G1, F1, 0x2a5a4e, 1.5, 0.3), cloth('W', 8.2, 16, 5, G1, F1, 0xb3a68f, 1.8, 0.7),
    cloth('P', 0.5, 3.8, 1, G1, F1, 0x1f7a5c, 1.2, 0.5), cloth('P', 0.5, 3.8, 2, G1, F1, 0x8f8678, 1.4, 1.2), cloth('P', 0.5, 3.8, 3, G1, F1, 0x2d8a70, 1.2, 0.6), cloth('P', 0.5, 3.8, 4, G1, F1, 0x8fa06a, 1.1, 0.4), cloth('P', 0.5, 3.8, 5, G1, F1, 0xb9ac94, 1.3, 0.5),
    cloth('S', 1.6, 6.4, 1, G1, F1, 0x1f7a5c, 1.3, 1.7), cloth('S', 1.6, 6, 2, G1, F1, 0x8f8678, 1.2, 0.7), cloth('S', 1.6, 6.4, 4, G1, F1, 0x7f9160, 1.2, 0.5), cloth('S', 6.8, 11.5, 4, G1, F1, 0x1f7a5c, 1.4, 0.9), cloth('S', 6.8, 11.5, 5, G1, F1, 0x2d5a4e, 0.8, 0.3),
    ['T', 0.3, 4.2, 2.7, 1.5, 0.7, 0xb5b5b2], ['S', 0.6, 9.5, 2.75, 1.2, 0.3, 0x9a9995],
  ],
  street: [['clear', 'W', 7.7, 1.5, 1.5, 'tree'], ['clear', 'W', 16.2, 1.6, 1.5, 'tree'], ['clear', 'W', -0.8, 1.3, 1.5, 'tree'], ...[1.5, 3, 4.5, 6].map((u) => ['bollard', 'S', u, 2.6])],
  rails: [['W', 0.3, 16.4, G1 + 5 * F1, 1, 0, 'bars', 0x3c4a54], ['P', 0.1, 3.8, G1 + 5 * F1, 1, 0, 'bars', 0x3c4a54], ['S', 0.2, 12, G1 + 5 * F1, 1, 0, 'bars', 0x3c4a54]],
  hedges: [['W', 0.6, 4, 1.05, 16.5], ['W', 7.2, 8.8, 1.05, 16.9]],
  boards: [['Q', 0.1, 13, 0, 3.95, 0.05, 'remains'], ['S', 0, 9, 2.78, 3.96, 0.1, 'vacuums'], ['T', 0.05, 4.4, 2.72, 3.96, 0.06, 'repairs', 0.1], ['S', 0.45, 4.05, 0.1, 2.48, 0.04, 'mesh'], ['S', 4.55, 8.25, 0.1, 2.48, 0.04, 'mesh'], ['T', 0.5, 4, 0.1, 2.3, 0.04, 'mesh'], ['A', 0.9, 7, 0, 3.5, 0.05, 'bazaar', 0.5], ['A', 7.4, 12.4, 0, 3.5, 0.05, 'bazaar', 0.12]],
  pictures: { vacuums: [520, 72, vacuums], repairs: [330, 94, repairs], mesh: [260, 172, mesh], remains: [480, 146, remains], bazaar: [330, 190, bazaar] },
  glows: [['A', 3.6, 1.6, 3.2, 2.8, 2.2, 1.4]],
};

/* The low pink house in the point between Ιουλιανού and Χορμοβίτου */
const BRICK = 0x8b5548, ROSE = 0xb9786c, TRIM = 0xc4c0b8, G2 = 3.55, F2 = 2.75;
/** Behind the glass a rolled grille; on it hang two tall painted panels. */
const depot = (g, w, h) => { ground(g, w, h, '#3b3228'), (g.fillStyle = '#a58c62'); for (let y = 0.1; y < 0.95; y += 0.075) g.fillRect(w * 0.16, h * y, w * 0.82, h * 0.022); (g.fillStyle = '#2a2520'); for (const x of [0.36, 0.56, 0.8]) g.fillRect(w * x, 0, w * 0.018, h); (g.fillStyle = '#c9ccc9'), g.fillRect(w * 0.6, h * 0.16, w * 0.13, h * 0.62), (g.fillStyle = '#2a2520'), g.fillRect(w * 0.615, h * 0.2, w * 0.1, h * 0.54); for (const [y, c] of [[0.06, '#34508c'], [0.53, '#2c3f74']]) (g.fillStyle = c), g.fillRect(w * 0.02, h * y, w * 0.12, h * 0.42), (g.fillStyle = '#a9bdd6'), g.beginPath(), g.ellipse(w * 0.08, h * (y + 0.19), w * 0.042, h * 0.16, 0, 0, 7), g.fill(), (g.fillStyle = '#26305a'), g.fillRect(w * 0.085, h * (y + 0.24), w * 0.005, h * 0.14), g.beginPath(), g.arc(w * 0.087, h * (y + 0.24), h * 0.045, 0, 7), g.fill(); (g.fillStyle = 'rgba(255,255,255,.1)'), g.beginPath(), g.moveTo(w * 0.3, h), g.lineTo(w * 0.42, 0), g.lineTo(w * 0.52, 0), g.lineTo(w * 0.4, h), g.fill(); };
const redTag = (g, w, h) => { ground(g, w, h, '#8a8d90'), (g.fillStyle = '#c5c77a'), g.beginPath(), g.moveTo(0, h * 0.26), g.bezierCurveTo(w * 0.3, h * 0.12, w * 0.6, h * 0.34, w, h * 0.2), g.lineTo(w, h), g.lineTo(0, h), g.fill(); for (const y of [0.34, 0.56, 0.78]) (g.fillStyle = '#241c1e'), g.fillRect(w * 0.05, h * y - 4, w * 0.86, h * 0.2 + 8), (g.fillStyle = '#8e2536'), g.fillRect(w * 0.09, h * y, w * 0.76, h * 0.19); (g.fillStyle = 'rgba(0,0,0,.2)'); for (let y = 0; y < h; y += 5) g.fillRect(0, y, w, 1.5); };
const ribbon = (n) => (g, w, h) => { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#8fa5ab'), f.addColorStop(1, '#46555b'), (g.fillStyle = f), g.fillRect(0, 0, w, h), (g.fillStyle = 'rgba(205,208,200,.55)'); for (let k = 0; k < n; k += 2) g.fillRect((w * k) / n, 0, w / n, h * 0.8); (g.fillStyle = '#24282a'); for (let k = 0; k <= n; k++) g.fillRect((w * k) / n - 3, 0, 6, h); g.fillRect(0, 0, w, 5), g.fillRect(0, h - 5, w, 5); };
const slats = (g, w, h) => { ground(g, w, h, '#7d8082'), (g.fillStyle = 'rgba(30,32,34,.45)'); for (let y = 0; y < h; y += 6) g.fillRect(0, y, w, 2); spray(g, w * 0.1, h * 0.35, w * 0.8, h * 0.35, 61, ['rgba(205,208,210,.6)']); };
const racks = (g, w, h) => { ground(g, w, h, '#23211f'); for (let k = 0; k < 6; k++) { const x = w * (0.05 + 0.16 * k), a = w * 0.1; (g.fillStyle = '#9a5f2a'), g.fillRect(x, h * 0.15, 5, h * 0.8), g.fillRect(x + a, h * 0.15, 5, h * 0.8), g.fillRect(x, h * 0.15, a, 4), (g.fillStyle = '#a9a294'); for (let y = 0.24; y < 0.9; y += 0.09) g.fillRect(x - 6, h * y, a + 16, 2); } (g.fillStyle = '#8d9294'); for (const x of [0, 0.33, 0.66, 0.99]) g.fillRect(w * x, 0, 4, h); };
/** Night sky with a green hand over a white strip of dancing figures; the painter's name is left out. */
const mural = (g, w, h) => {
  ground(g, w, h, '#1d1c1f'); const r = dice(53); (g.fillStyle = '#e4e2dc'); for (let k = 0; k < 46; k++) g.beginPath(), g.arc(w * r(), h * 0.62 * r(), 1.5, 0, 7), g.fill();
  g.fillRect(0, h * 0.64, w, h * 0.36), (g.strokeStyle = '#8a2450'), (g.lineCap = 'round'), (g.lineWidth = 5);
  for (let k = 0; k < 13; k++) { const x = w * (0.04 + 0.077 * k), y = h * (0.76 + 0.08 * (k % 2)); g.beginPath(), g.moveTo(x - 12, y - 8 + 8 * r()), g.lineTo(x, y), g.lineTo(x + 12, y - 9 * r()), g.moveTo(x, y), g.lineTo(x + 5, y + 9), g.lineTo(x - 5, y + 19), g.moveTo(x + 5, y + 9), g.lineTo(x + 14, y + 16), g.stroke(), (g.fillStyle = '#8a2450'), g.beginPath(), g.arc(x + 1, y - 7, 4.5, 0, 7), g.fill(); }
  (g.fillStyle = '#2f9a72'), g.beginPath(), g.ellipse(w * 0.68, h * 0.47, 15, 21, 0.2, 0, 7), g.fill(), g.fillRect(w * 0.655, h * 0.56, 20, h * 0.26), (g.strokeStyle = '#2f9a72'), (g.lineWidth = 8), g.beginPath(), g.moveTo(w * 0.69, h * 0.4), g.lineTo(w * 0.73, h * 0.14), g.moveTo(w * 0.67, h * 0.36), g.lineTo(w * 0.7, h * 0.26), g.stroke();
};
const pinkHouse = {
  name: 'liosion-filadelfeias pink', at: AT, seed: 17836, levels: 2, gf: G2, fh: F2, back: 0, first: 9, paint: ROSE, worn: 0.25,
  ring: [[36.8, -6.2, 1], [12.4, -7.4, 1], [11.7, -8.3, 1], [12.4, -10.3, 1], [33.3, -16.1, 2]],
  frames: { S: { wall: 0 }, C: { wall: 1 }, W: { wall: 2 }, N: { wall: 3 } },
  storeys: { 0: [[24.43, 'blind']], 1: [[1.14, 'blind']], 2: [[2.12, 'blind']], 3: [[11.4, 'blind', { tint: 0xc4bfb6 }], [21.69, 'blind']] },
  plain: ['S', 'C', 'W', 'N'].map((f) => [f, 0, null, -0.8, G2, 0, BRICK]),
  panes: [['S', 1.2, 7.2, 0.35, 2.75, 0.04, BIG, SMALL, 2], ['S', 12.4, 18.2, 0.3, 2.75, 0.04, BIG, CAFE, 2], ['S', 19.6, 20.9, 0, 2.5, 0.04, DOOR], ['N', 12.8, 20.7, 0.2, 2.75, 0.04, BIG, SMALL, 3]],
  boxes: [
    ['S', 1, 7.4, 2.78, 3.1, 0, 0.2, 0x8f9496], ['S', 12.2, 18.4, 2.78, 3.1, 0, 0.2, 0x4d5152], ['N', 12.6, 20.9, 2.78, 3.1, 0, 0.2, 0x8f9496], ['S', 1, 7.4, 0.1, 0.33, 0, 0.12, 0xa79a92], ...[[1, 1.15], [7.25, 7.4], [12.2, 12.35], [18.25, 18.4]].map(([a, z]) => ['S', a, z, 0.2, 2.8, 0, 0.1, 0x55595b]),
    ...[1.6, 2.4, 3.2, 4, 4.8].map((u) => ['N', 21.4 - u, 21.45 - u, 6.6, 7.9, -1.2, -1.15, 0x9a948c]), ['S', 13.5, 23.5, 6.5, 7.6, -5, -2.2, 0xa5a9a8],
  ],
  sweeps: [[G2 - 0.3, 0.55, 0.32], [G2 + F2 - 0.12, 0.6, 0.38]].map(([y, out, high]) => ({ path: [['N', 0], ['N'], ['W'], ['C'], ['S', null]], col: TRIM, profile: [[0, y - 0.05], [out, y + 0.06], [out + 0.04, y + high], [0, y + high + 0.03]] })),
  boards: [['S', 1.22, 7.18, 0.37, 2.74, 0.06, 'depot', 0.15], ['W', 0.25, 1.9, 0, 2.7, 0.05, 'redTag'], ['S', 8.8, 11, 0, 2.7, 0.05, 'slats'], ['S', 1.2, 7.3, 4.25, 5.75, 0.05, 'ribbon', 0.12], ['S', 12.3, 18.4, 4.25, 5.75, 0.05, 'ribbon', 0.12], ['W', 0.35, 1.8, 4.25, 5.75, 0.05, 'one'], ['N', 0.05, 11.3, 0, 3.2, 0.05, 'mural'], ['N', 12.82, 20.68, 0.22, 2.74, 0.06, 'racks', 0.12], ['N', 13.1, 20.6, 4.25, 5.75, 0.05, 'ribbon', 0.12], ['S', 8.7, 11, 4.25, 5.75, 0.05, 'one']],
  street: [['clear', 'S', 21.4, 3.2, 1.5, 'tree'], ['bollard', 'C', 0.2, 2.2], ['bollard', 'W', 0.3, 2.2], ['bollard', 'W', 1.8, 2.2], ['bollard', 'N', 20.5, 1.6], ['bollard', 'N', 18.8, 1.6]],
  rounds: [['S', 21.8, -0.02, 0.32, 4.85, 5.5, 0x3a4246, -80, 80]],
  pictures: { depot: [460, 183, depot], racks: [440, 141, racks], mural: [480, 137, mural], redTag: [150, 245, redTag], slats: [190, 233, slats], ribbon: [420, 103, ribbon(4)], one: [100, 103, ribbon(1)] },
  glows: [['S', 15.3, 1.4, 3.4, 2.6, 2, 1.3]],
};

/* The old house of the cleaning machines */
const PLASTER = 0xb3a597, CHALK = 0xc6c3bb, TEAL = 0x55807c, G3 = 4.9, F3 = 3.75;
const blue = (g, w, h) => { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#7fc3dc'), f.addColorStop(0.35, '#b9d8de'), f.addColorStop(0.6, '#e2e3dd'), f.addColorStop(1, '#dcdcd6'), (g.fillStyle = f), g.fillRect(0, 0, w, h), (g.fillStyle = '#3f8fb3'), g.fillRect(0, h * 0.93, w, h * 0.07); };
const cleanfix = (g, x, y, wide, high) => { (g.strokeStyle = '#2b4470'), (g.lineWidth = high * 0.1), g.beginPath(), g.roundRect(x - wide / 2, y - high / 2, wide, high, high * 0.25), g.stroke(), says(g, 'cleanfix', x, y, wide * 0.84, 'soft', high * 0.62, '#2b4470'); };
/** The long blue sign with the makes of machines. */
const makes = (g, w, h) => { blue(g, w, h), says(g, 'Hako', w * 0.19, h * 0.2, w * 0.28, 'fat', h * 0.36, '#b8868c'), says(g, 'ΕΠΑΓΓΕΛΜΑΤΙΚΑ', w * 0.8, h * 0.14, w * 0.34, 'plain', h * 0.17, '#33485c'), says(g, 'ΜΗΧΑΝΗΜΑΤΑ ΚΑΘΑΡΙΣΜΟΥ', w * 0.68, h * 0.31, w * 0.58, 'plain', h * 0.17, '#33485c'), cleanfix(g, w * 0.53, h * 0.52, w * 0.22, h * 0.2), says(g, 'KÄRCHER', w * 0.17, h * 0.77, w * 0.22, 'plain', h * 0.17, '#22262c', 800), says(g, 'Electrolux', w * 0.53, h * 0.77, w * 0.36, 'slab', h * 0.26, '#7d9fb0'), says(g, 'NILFISK', w * 0.86, h * 0.8, w * 0.17, 'plain', h * 0.14, '#3c4252'); };
const makesShort = (g, w, h) => { blue(g, w, h), says(g, 'Hako', w * 0.2, h * 0.2, w * 0.3, 'fat', h * 0.34, '#8ab8ce'), says(g, 'ΕΠΑΓΓΕΛΜΑΤΙΚΑ', w * 0.76, h * 0.13, w * 0.42, 'plain', h * 0.16, '#33485c'), says(g, 'ΜΗΧΑΝΗΜΑΤΑ ΚΑΘΑΡΙΣΜΟΥ', w * 0.67, h * 0.29, w * 0.62, 'plain', h * 0.15, '#33485c'), cleanfix(g, w * 0.5, h * 0.52, w * 0.3, h * 0.2), says(g, 'KÄRCHER', w * 0.3, h * 0.8, w * 0.3, 'plain', h * 0.16, '#22262c', 800), says(g, 'Electrolux', w * 0.73, h * 0.77, w * 0.5, 'slab', h * 0.26, '#7d9fb0'); };
const machine = (g, w, h) => { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#a5bfc4'), f.addColorStop(1, '#8b8478'), (g.fillStyle = f), g.fillRect(0, 0, w, h), (g.fillStyle = '#c08a6c'), g.fillRect(w * 0.13, h * 0.08, w * 0.27, h * 0.36), (g.fillStyle = '#d9a42e'), g.fillRect(w * 0.5, h * 0.42, w * 0.22, h * 0.3), (g.fillStyle = '#2f3230'), g.fillRect(w * 0.46, h * 0.7, w * 0.32, h * 0.14), g.beginPath(), g.arc(w * 0.72, h * 0.85, h * 0.07, 0, 7), g.fill(), (g.strokeStyle = '#2f3230'), (g.lineWidth = 4), g.beginPath(), g.moveTo(w * 0.7, h * 0.44), g.lineTo(w * 0.86, h * 0.28), g.stroke(), says(g, 'ΑΝΤΑΛΛΑΚΤΙΚΑ', w * 0.24, h * 0.62, w * 0.36, 'plain', h * 0.09, '#e6e4dc'), says(g, 'SERVICE', w * 0.24, h * 0.76, w * 0.24, 'plain', h * 0.09, '#e6e4dc'); };
const yellow = (g, w, h) => { ground(g, w, h, '#d9c23a'), (g.fillStyle = '#26376b'), g.fillRect(w * 0.04, h * 0.05, h * 0.27, h * 0.27), (g.fillStyle = '#d9c23a'), g.beginPath(), g.arc(w * 0.04 + h * 0.13, h * 0.185, h * 0.08, 0, 7), g.fill(), says(g, 'Electrolux', w * 0.6, h * 0.22, w * 0.7, 'slab', h * 0.3, '#26376b'), says(g, 'Σκούπες Παρκετέζες', w * 0.5, h * 0.44, w * 0.92, 'plain', h * 0.17, '#c07a35'), says(g, 'ΠΩΛΗΣΕΙΣ · ΕΠΙΣΚΕΥΕΣ · ΑΝΤΑΛΛΑΚΤΙΚΑ', w * 0.5, h * 0.62, w * 0.94, 'plain', h * 0.12, '#26376b'), says(g, 'MIELE  PHILIPS  HOOVER', w * 0.45, h * 0.78, w * 0.8, 'plain', h * 0.12, '#f2eedc'), says(g, 'AEG  SIEMENS', w * 0.6, h * 0.92, w * 0.5, 'plain', h * 0.12, '#f2eedc'); };
/** The tall banner on the cut corner; its telephone is left out. */
const banner = (g, w, h) => { ground(g, w, h, '#d3bf55'), (g.fillStyle = '#c9cfc8'), g.fillRect(w * 0.06, h * 0.05, w * 0.88, h * 0.15), cleanfix(g, w * 0.5, h * 0.125, w * 0.8, h * 0.11); for (const [t, y] of [['ΕΠΑΓΓΕΛΜΑΤΙΚΑ', 0.29], ['ΜΗΧΑΝΗΜΑΤΑ', 0.38], ['ΚΑΘΑΡΙΣΜΟΥ', 0.47]]) says(g, t, w / 2, h * y, w * 0.86, 'plain', h * 0.065, '#7f7a3e'); (g.fillStyle = '#3f78a8'), g.fillRect(0, h * 0.53, w, h * 0.23); for (const [t, y] of [['ΣΑΚΟΥΛΕΣ', 0.575], ['ΑΝΤΑΛΛΑΚΤΙΚΑ', 0.645], ['ΓΙΑ ΟΛΕΣ ΤΙΣ ΣΚΟΥΠΕΣ', 0.715]]) says(g, t, w / 2, h * y, w * 0.86, 'plain', h * 0.055, '#d5dde0'); strokes(g, w * 0.12, h * 0.81, w * 0.76, h * 0.04, '#8b8545', 7), strokes(g, w * 0.12, h * 0.9, w * 0.76, h * 0.04, '#8b8545', 8); };
const electrofot = (g, w, h) => { ground(g, w, h, '#4fa3c4'), (g.fillStyle = '#dfe6e4'), g.fillRect(w * 0.04, h * 0.36, w * 0.92, h * 0.5), (g.fillStyle = '#e4ebea'), g.fillRect(w * 0.1, h * 0.16, w * 0.36, h * 0.13), g.fillRect(w * 0.54, h * 0.16, w * 0.36, h * 0.13), strokes(g, w * 0.14, h * 0.05, w * 0.7, h * 0.06, '#dfe6e4', 4), says(g, 'electrofot', w / 2, h * 0.62, w * 0.88, 'soft', h * 0.36, '#2c3f86'); };
const list = (seed) => (g, w, h) => { ground(g, w, h, '#d5d3cc'); const L = seed ? ['επαγ/τικών', 'μηχανών', 'καθαρισμού', '& χημικά'] : ['σακούλες', 'ανταλ/κά', 'για όλες τις', 'ηλεκτρικές', 'σκούπες']; L.forEach((t, k) => says(g, t, w / 2, h * ((k + 0.7) / (L.length + 0.4)), w * 0.9, 'soft', h * 0.13, '#39393b')); };
const down = (g, w, h) => { ground(g, w, h, '#c3c1ba'), [...'service'].forEach((c, k) => says(g, c, w / 2, h * (0.09 + 0.137 * k), w, 'plain', h * 0.12, '#4c4d50')); };
/** A tall window with its shutters: open beside it, closed, or one leaf ajar. */
const tall = (kind) => (g, w, h) => {
  ground(g, w, h, '#a89a8c'), (g.fillStyle = '#25282b'), g.fillRect(w * 0.12, h * 0.04, w * 0.76, h * 0.94); const leaf = (x, a) => { (g.fillStyle = '#5d5e5e'), g.fillRect(x, h * 0.05, a, h * 0.92), (g.fillStyle = '#3c3e40'); for (let y = h * 0.09; y < h * 0.93; y += 6) g.fillRect(x + 4, y, a - 8, 2.5); };
  if (kind) leaf(w * 0.14, w * 0.35), leaf(w * 0.51, w * 0.35); else { (g.fillStyle = '#7e93a3'), g.fillRect(w * 0.36, h * 0.3, w * 0.3, h * 0.64), (g.fillStyle = '#d5d2ca'), g.fillRect(w * 0.49, h * 0.28, 4, h * 0.7), leaf(w * 0.1, w * 0.22), leaf(w * 0.68, w * 0.22); }
};
const travel = plate(200, 62, '#d3d6cf', [['Travel', 0.32, 'comic', 28, '#7a8f7d'], ['again', 0.7, 'comic', 28, '#7a8f7d']]);
const FE = [3.1, 6.2, 9.6, 12.8], FS = [1.8, 4.9, 7.6, 10.3, 13.4], ROWS = [G3 + 0.55, G3 + F3 + 0.45];
const house = {
  name: 'liosion-filadelfeias cleaners', at: AT, seed: 32400, levels: 3, gf: G3, fh: F3, back: 0, first: 9, paint: PLASTER, worn: 0.65,
  ring: [[-26.5, -32.9, 2], [-26.5, -35.3, 0], [-16.6, -35.7, 1], [-13.5, -20.8, 1], [-14.2, -17.3, 1], [-31, -18.2, 2], [-30.3, -33, 2]],
  frames: { E: { wall: 2 }, C: { wall: 3 }, S: { wall: 4 } },
  storeys: { 2: [[15.22, 'blind']], 3: [[3.57, 'blind']], 4: [[16.82, 'blind']] },
  plain: ['E', 'C', 'S'].map((f) => [f, 0, null, -0.8, G3, 0, CHALK, 0.4]),
  panes: [],
  boxes: [
    ...[0, 4.2, 7.3, 10.5, 13.9].map((u, k) => ['E', u, u + [2, 0.85, 1.1, 1.1, 1.3][k], -0.8, 1.35, 0, 0.12, 0xb9b6ae]), ...[0, 3.3, 6.3, 9.2, 14.9].map((u, k) => ['S', u, u + [1.6, 1, 0.7, 0.4, 1.9][k], -0.8, 1.1, 0, 0.12, 0xb9b6ae]),
    // the balconies on their brackets
    ...ROWS.flatMap((y) => [['E', 4.5, 11.3, y - 0.5, y - 0.28, 0, 1.05, 0xaaa195], ['S', 3.7, 11.8, y - 0.5, y - 0.28, 0, 1.05, 0xaaa195], ...[4.7, 7.7, 10.8].map((u) => ['E', u, u + 0.25, y - 1.05, y - 0.5, 0, 0.7, 0xa09789]), ...[3.9, 7.6, 11.3].map((u) => ['S', u, u + 0.25, y - 1.05, y - 0.5, 0, 0.7, 0xa09789])]),
    ...['E', 'S'].map((f) => [f, 0, f === 'E' ? 15.22 : 16.82, G3 + F3 - 0.5, G3 + F3 - 0.4, 0, 0.05, 0xc0b3a4]), ...[0, 3.9, 7.8, 11.7, 14.6].map((u) => ['E', u, u + 0.6, 12.95, 13.35, -0.3, 0, 0xb5aea3]), ...[0, 4, 8, 12, 16.2].map((u) => ['S', u, u + 0.6, 12.95, 13.35, -0.3, 0, 0xb5aea3]), ['C', 0.3, 3.2, 12.95, 13.7, -0.3, 0, 0xb5aea3],
    ['S', 1.5, 3.4, 2.75, 3, 0, 0.35, 0xb3aea4],
    ...[4.2, 7].map((u) => ['S', u, u + 2.1, 3.45, 4.7, 0, 0.03, 0x5a5550]), ['E', 0, 7.75, 3.15, 4.85, 0, 0.12, 0x3f8fb3], ['S', 11.3, 16.75, 3.15, 4.7, 0, 0.12, 0x3f8fb3], ['C', 0, 3.57, 3.15, 4.75, 0, 0.12, 0x4fa3c4],
  ],
  sweeps: [{ path: [['S', 0], ['S'], ['C'], ['E', null]], col: 0x9f978b, profile: [[0, 11.9], [0.35, 12.05], [0.8, 12.5], [0.85, 12.75], [0, 12.95]] }],
  rails: ROWS.flatMap((y) => [['E', 4.5, 11.3, y - 0.28, 1, 1, 'ornate', TEAL], ['S', 3.7, 11.8, y - 0.28, 1, 1, 'ornate', TEAL]]),
  street: [['clear', 'E', 11.3, 3.9, 1.5, 'tree'], ['mulberry', 'S', 2.7, 1.8, 0.45], ['mulberry', 'S', 8.9, 2.2, 0.45], ['cabinet', 'E', 1.6, 0.5], ['cabinet', 'E', 4.6, 0.5]],
  cloths: [['S', 9.6, 13.4, 2.85, 1.3, 0.75, 0x9b9994]],
  boards: [
    ...ROWS.flatMap((y, r) => [...FE.map((u, k) => ['E', u - 0.7, u + 0.7, y + (k % 3 ? -0.25 : 0.1), y + 2.15, 0.05, (k + r) % 2 ? 'closed' : 'open']), ...FS.map((u, k) => ['S', u - 0.65, u + 0.65, y + (k % 4 ? -0.25 : 0.1), y + 2.15, 0.05, (k + r) % 3 ? 'closed' : 'open'])]),
    ['C', 1.1, 2.5, ROWS[1] + 0.2, ROWS[1] + 2.2, 0.05, 'closed'],
    ['E', 0.05, 7.7, 3.17, 4.83, 0.14, 'makes', 0.1], ['E', 7.8, 10.85, 3.15, 4.8, 0.1, 'machine', 0.05], ['E', 10.95, 14.3, 2.95, 4.8, 0.12, 'yellow', 0.05], ['S', 11.35, 16.72, 3.17, 4.68, 0.14, 'makesShort', 0.1], ['C', 0.05, 3.52, 3.17, 4.73, 0.14, 'electrofot', 0.12], ['C', 0.25, 3.35, 5.55, 9.5, 0.08, 'banner'], ['C', 0.15, 3.45, 4.85, 5.5, 0.1, 'rent'],
    ...[2.05, 5.1, 8.45, 11.65].map((u) => ['E', u, u + 2.1, 0.35, 2.95, 0.04, 'grille', 0.1]), ['C', 0.6, 3, 0.35, 2.95, 0.04, 'grille', 0.1], ['S', 13.2, 14.85, 0.5, 2.95, 0.04, 'grille', 0.1],
    ['E', 0.5, 1.75, 1.45, 3.05, 0.04, 'list0'], ['E', 7.45, 7.95, 1.4, 3.1, 0.04, 'down'], ['S', 15.2, 16.4, 1.5, 3, 0.04, 'list1'], ['S', 4.25, 6.25, 2.7, 3.4, 0.05, 'travel'], ['S', 7.05, 9.1, 2.75, 3.4, 0.05, 'faded'], ['S', 4.3, 6.25, 0.1, 2.6, 0.04, 'blinds'], ['S', 7.1, 9.1, 0.1, 2.6, 0.04, 'blinds'], ['S', 9.9, 12.9, 0.6, 2.1, 0.04, 'curtain'], ['S', 1.75, 3.15, 0, 2.6, 0.04, 'gate'],
  ],
  pictures: { closed: [84, 146, tall(true)], open: [84, 146, tall(false)], makes: [660, 143, makes], machine: [220, 119, machine], yellow: [300, 166, yellow], makesShort: [460, 129, makesShort], electrofot: [280, 126, electrofot], banner: [220, 280, banner], rent: plate(260, 51, '#dcd9d3', [['ΕΝΟΙΚΙΑΖΕΤΑΙ', 0.54, 'plain', 34, '#93273a']]), grille: [150, 186, grille(11, 5)], list0: [110, 141, list(0)], list1: [110, 138, list(1)], down: [40, 136, down], travel,
    faded: [200, 62, (g, w, h) => { ground(g, w, h, '#d6d3ca'), (g.fillStyle = '#c98b4a'), g.beginPath(), g.arc(w * 0.17, h * 0.55, h * 0.2, 0, 7), g.fill(), strokes(g, w * 0.32, h * 0.14, w * 0.55, h * 0.16, '#a9785a', 5), says(g, 'FRAGLINE', w * 0.62, h * 0.66, w * 0.6, 'slab', h * 0.32, '#5a5650'); }], blinds: [120, 153, (g, w, h) => { ground(g, w, h, '#aab0ae'), (g.fillStyle = '#8b918f'); for (let x = 0; x < w; x += 9) g.fillRect(x, 0, 2, h); (g.fillStyle = '#c2c0b8'), g.fillRect(w * 0.48, 0, 5, h), g.fillRect(0, h * 0.94, w, h * 0.06); }],
    curtain: [170, 86, (g, w, h) => { ground(g, w, h, '#a7a68c'), (g.fillStyle = '#8d8c74'); for (let x = 0; x < w; x += 12) g.fillRect(x, 0, 5, h); (g.fillStyle = '#c2c0b8'), g.fillRect(w * 0.33, 0, 5, h); }], gate: [100, 184, (g, w, h) => { ground(g, w, h, '#b7b4ab'), (g.fillStyle = '#1b1c1e'), g.fillRect(w * 0.08, h * 0.05, w * 0.84, h * 0.93), (g.strokeStyle = '#8b8f8f'), (g.lineWidth = 3), g.beginPath(); for (const x of [0.12, 0.54]) for (let k = 0; k < 4; k++) g.rect(w * (x + 0.05 * k), h * (0.12 + 0.06 * k), w * (0.34 - 0.1 * k), h * (0.76 - 0.12 * k)); g.stroke(); }] },
};

/* The bare wall over the plot */
const LIME = 0xc9c4b8, G4 = 3.9, F4 = 3.1;
const wallTags = (seed) => (g, w, h) => { ground(g, w, h, '#c6c1b5'), stains(g, w, h, seed, 6), spray(g, w * 0.02, h * 0.1, w * 0.9, h * 0.3, seed, ['#2f3b66', '#33373f', '#2f3b66']), spray(g, w * 0.04, h * 0.52, w * 0.92, h * 0.4, seed + 7, ['#2e3036', '#b9bcc2', '#a3a8b4', '#c3b7bc'], true); };
const cellar = (g, w, h) => { ground(g, w, h, '#cfcabf'), (g.fillStyle = '#8f7fa3'), g.fillRect(w * 0.02, h * 0.42, w * 0.94, h * 0.24), spray(g, w * 0.04, h * 0.42, w * 0.9, h * 0.22, 23, ['#4d3d63', '#b3a3c4', '#8c6f9f'], true), (g.fillStyle = '#23252a'), g.fillRect(w * 0.05, h * 0.7, w * 0.5, h * 0.3), g.fillRect(w * 0.64, h * 0.72, w * 0.3, h * 0.28), (g.fillStyle = '#2b2d30'), g.fillRect(w * 0.36, h * 0.1, w * 0.38, h * 0.24), (g.fillStyle = '#d9d7d0'); for (let k = 0; k < 9; k++) g.fillRect(w * (0.37 + 0.042 * k), h * 0.1, 3, h * 0.24); };
/** The street climbs along the plot, while a house stands on one level: the wall climbs with it in four steps, from the corner to the house. */
const RISE = [0.9, 0.65, 0.4, 0.12];
const block = {
  name: 'liosion-filadelfeias bare', at: AT, seed: 28624, levels: 5, gf: G4, fh: F4, back: 0, first: 1, sun: true, paint: LIME, slab: [0.18, 0xbdb8ae], worn: { E: 0.55, N: 0.35 },
  flats: { rail: 'bars', iron: 0x9b9d9c, cloth: false },
  ring: [[-35.8, 2.5, 1], [-25.9, 3.3, 1], [-23.5, 18.8, 2], [-27.6, 19.3, 2], [-28.5, 16, 2], [-33.4, 17.5, 0]],
  frames: { N: { wall: 0 }, E: { wall: 1 }, V: { wall: 0, from: [-19.1, 4.6], to: [0.1, 0.35] } },
  storeys: { 0: [[1.1, 'blind'], [9.93, 'flats', { deep: 1.35 }]], 1: [[15.68, 'blind']] },
  plain: [['N', 0, null, -0.8, G4, 0, 0xcfcabf, 0.3], ['E', 0, null, -0.8, G4, 0, LIME, 0.5]],
  panes: [['N', 4.6, 6.6, 0, 3.4, 0.04, DOOR]],
  boxes: [
    ['N', 4.2, 4.55, -0.6, 3.6, 0, 0.1, 0xb5b0a4], ['N', 6.65, 7, -0.6, 3.6, 0, 0.1, 0xb5b0a4], ['N', 0.3, 1.2, 2.9, 3.5, 0, 0.4, 0xc6c4bb], ['E', 0, 15.68, 16.3, 17, -0.25, 0, LIME], ['N', 0, 9.93, 16.3, 16.6, 0, 1.3, 0xbdb8ae],
    // the wall of the empty plot, and the posts of its fence
    ...RISE.flatMap((y, k) => [['V', 4.915 * k, 4.915 * (k + 1), -0.8, 1.05 + y, -0.22, 0, 0x8a857b], ...[0.1, 2.5].map((u) => ['V', 4.915 * k + u, 4.915 * k + u + 0.07, 1.05 + y, 3.1 + y, -0.15, -0.08, 0x4b3f38]), ['V', 4.915 * k + 0.1, 4.915 * (k + 1), 3.02 + y, 3.08 + y, -0.14, -0.09, 0x6b6f70]]),
  ],
  street: [['clear', 'N', 2.1, 1.6, 1.5, 'tree'], ['mulberry', 'N', 1.6, 2.6, 0.7], ['scooter', 'N', 3, 2.4], ['clear', 'N', -18.6, 2.2, 5, 'tree'], ['plane', 'N', -18.6, 2.2, 0.9]],
  rails: [['E', 0.2, 15.5, 17, 0.9, -0.15, 'bars', 0x8f9292], ['N', 0.2, 9.8, 16.6, 0.9, 1.2, 'bars', 0x8f9292]],
  cloths: [cloth('N', 1.3, 9.6, 3, G4, F4, 0xb9b3a4, 1.5, 0.4), cloth('N', 1.3, 9.6, 4, G4, F4, 0x5a5650, 1.5, 0.3), ['N', 1.6, 3.9, 3.5, 1, 0.8, 0xb7b5ae]],
  boards: [['E', 0.4, 7.6, 0, 3.6, 0.04, 'one'], ['E', 7.7, 15.2, 0, 3.6, 0.04, 'two'], ['N', 1.2, 4.1, 0, 3.1, 0.04, 'cellar'], ['N', 7.2, 9.8, 0, 3.1, 0.04, 'cellar'], ...RISE.map((y, k) => ['V', 4.915 * k + 0.02, 4.915 * (k + 1) - 0.02, y, 1.03 + y, 0.02, k % 2 ? 'low' : 'lowWarm'])],
  pictures: { one: [340, 170, wallTags(31)], two: [340, 163, wallTags(88)], cellar: [220, 235, cellar], lowWarm: [300, 63, (g, w, h) => { ground(g, w, h, '#8a5f45'), spray(g, w * 0.03, h * 0.12, w * 0.92, h * 0.74, 73, ['#2a2024', '#c9a3a8', '#b9b3b0', '#d08a4c'], true); }], low: [300, 63, (g, w, h) => { ground(g, w, h, '#77736a'), spray(g, w * 0.03, h * 0.12, w * 0.4, h * 0.72, 12, ['#26262a', '#a3a7b8', '#8d92a6'], true), spray(g, w * 0.5, h * 0.12, w * 0.46, h * 0.72, 45, ['#3a2c30', '#b58a86', '#8c6f9f', '#a5727c'], true); }] },
};

/* The ruin at the other end of the plot: a low shop, and a house of two storeys whose neighbour is gone. The map has nothing where it stands, and has a block of flats behind it that no photograph shows:
   that block gives its number, and the ring is the line of the street through the houses further south, where the photographs of four places meet. */
const OLD = 0xbdb8ab, TOP = 8.9, LOW = 5.3;
const stones = (g, w, h) => {
  ground(g, w, h, '#7f786a'); const r = dice(77), s = h / 52;
  for (let y = 0; y < h; y += s) for (let x = -s * r(); x < w; ) { const a = s * (1.2 + 1.6 * r()); (g.fillStyle = ['#958b79', '#877d6b', '#8f8472', '#7a7163', '#9d9482', '#827663'][Math.floor(6 * r())]), g.fillRect(x, y, a - 1.2, s - 1.2), (x += a); }
  stains(g, w, h, 15), (g.fillStyle = '#2b2724'), g.fillRect(w * 0.32, h * 0.03, w * 0.14, h * 0.05), spray(g, w * 0.06, h * 0.68, w * 0.4, h * 0.12, 19, ['#4fa08a', '#141416', '#1c1c20'], true);
};
const brokenWall = (g, w, h) => { ground(g, w, h, '#7f7d76'), stains(g, w, h, 37), (g.fillStyle = '#93806a'), g.fillRect(0, 0, w, h * 0.16), (g.fillStyle = '#a3937b'); for (let x = 0; x < w; x += 9) g.fillRect(x, h * (0.8 + 0.04 * ((x / 9) % 3)), 7, 6); spray(g, w * 0.1, h * 0.36, w * 0.75, h * 0.26, 27, ['#4f7a5c', '#b9bdb8', '#a9b3ac'], true); };
const shops = (g, w, h) => {
  ground(g, w, h, '#bcb7aa'), stains(g, w, h, 21, 12); const m = w / 12.2, Y = (y) => h - (y / LOW) * h;
  (g.fillStyle = '#8f887b'), g.fillRect(0, 0, w, m * 0.35), (g.fillStyle = '#6b6459'), g.fillRect(0, Y(3.75), w, m * 0.12);
  (g.fillStyle = '#5b574c'), g.fillRect(m * 2.2, Y(3.6), m * 2.1, m * 3.6), (g.fillStyle = '#6f6a5e'), g.fillRect(m * 2.35, Y(3.3), m * 1.8, m * 3.3), (g.fillStyle = '#6a6258'), g.fillRect(m * 2.9, Y(4.6), m * 1.4, m * 0.65);
  (g.fillStyle = '#e2e2dd'), g.fillRect(m * 4.5, Y(4.85), m * 5.6, m * 0.9), (g.fillStyle = '#d6b43a'), g.fillRect(m * 4.5, Y(3.95), m * 5.6, m * 0.3), says(g, 'ΟΡΘΟΠΕΔΙΚΗ ΣΤΡΩΜΑΤΟΠΟΙΙΑ', m * 7.3, Y(4.67), m * 5.3, 'plain', m * 0.28, '#b04a50'), says(g, 'FOM', m * 5.6, Y(4.2), m * 1.2, 'plain', m * 0.42, '#3a9a8c'), says(g, 'STROM', m * 7.8, Y(4.2), m * 1.8, 'plain', m * 0.42, '#22242a');
  (g.fillStyle = '#c9b7a4'), g.fillRect(m * 7.2, Y(3.3), m * 2.1, m * 1.8), (g.fillStyle = '#dcd0c0'), g.fillRect(m * 7.9, Y(3.2), m * 0.9, m * 1.65);
  spray(g, m * 0.1, Y(2.8), m * 1.9, m * 1.7, 8, ['#4a2024', '#b8303a', '#a92a34'], true), spray(g, m * 4.5, Y(3.1), m * 2.6, m * 1.3, 14, ['#5a3a50', '#c991a8', '#b983a0'], true), spray(g, m * 4.4, Y(1.6), m * 2.8, m * 1.2, 16, ['#5a3a50', '#c991a8', '#b983a0'], true), spray(g, m * 9.7, Y(2.4), m * 2.4, m * 1.7, 24, ['#2a2a3c', '#8f86b0', '#7f8fae'], true);
};
const ruin = (g, w, h) => {
  ground(g, w, h, '#c3bfb3'), stains(g, w, h, 33, 14); const m = w / 12.9, Y = (y) => h - (y / TOP) * h;
  (g.fillStyle = '#a29b8d'), g.fillRect(0, Y(8.75), w, m * 0.2), g.fillRect(0, Y(5), w, m * 0.14);
  for (const [a, b, low] of [[2.2, 1.7, 5.9], [6.7, 1.7, 5.4], [10.2, 1.6, 6.1]]) (g.fillStyle = '#26232a'), g.fillRect(m * a, Y(8.3), m * b, m * (8.3 - low)), (g.fillStyle = '#4b3b46'), g.fillRect(m * a, Y(8.3), m * 0.4, m * (8.3 - low)), g.fillRect(m * (a + b), Y(8.2), m * 0.35, m * (8.2 - low));
  (g.fillStyle = '#5d5452'), g.fillRect(m * 5.7, Y(4.5), m * 6.4, m * 1.05), says(g, 'ΕΠΙΣΚΕΥΕΣ ΠΑΝΤΟΣ ΤΥΠΟΥ', m * 8.9, Y(4.2), m * 6, 'slab', m * 0.36, '#a5a6b4'), strokes(g, m * 6.2, Y(3.92), m * 5.2, m * 0.22, '#8f91a4', 6);
  (g.fillStyle = '#4a433d'), g.fillRect(m * 1.8, Y(3), m * 1.9, m * 3), (g.fillStyle = '#5a5148'), g.fillRect(m * 6.8, Y(3), m * 1.35, m * 3), (g.fillStyle = '#8a6f58'), g.fillRect(m * 10.4, Y(2.7), m * 1.2, m * 2.7), (g.fillStyle = '#8f897d'), g.fillRect(m * 6.1, Y(3.4), m * 0.65, m * 3.4), g.fillRect(m * 9.7, Y(3.4), m * 0.65, m * 3.4);
  spray(g, m * 0.1, Y(2.5), m * 3.6, m * 1.9, 52, ['#33305a', '#8f86b0', '#a9a2c4', '#7f8fae'], true), spray(g, m * 3.95, Y(2.4), m * 2.1, m * 1.9, 58, ['#22a05c', '#c5cfc6', '#b5bdc0'], true), spray(g, m * 8.25, Y(2.3), m * 1.4, m * 1.8, 66, ['#22a05c', '#c5cfc6', '#c9b8a0'], true), spray(g, m * 11.7, Y(2.3), m * 1.1, m * 1.8, 68, ['#22a05c', '#c5cfc6'], true);
};
const old = {
  name: 'liosion-filadelfeias ruin', at: AT, seed: 28618, levels: 1, gf: LOW, fh: 3, back: 0, first: 9, paint: OLD, worn: 0.8,
  ring: [[-14.5, 12.6, 1], [-3, 10.3, 1], [2, 34.9, 1], [-9.5, 37.2, 0]],
  frames: { N: { wall: 0 }, E: { wall: 1 }, S: { wall: 2 }, L: { wall: 1, from: [25.1, 0], to: [35.7, -1.4] } },
  storeys: { 0: [[11.73, 'blind']], 1: [[25.1, 'blind']], 2: [[11.73, 'blind']] },
  plain: [['N', 0, null, -0.8, LOW, 0, 0x8b7b66, 0.8], ['E', 0, null, -0.8, LOW, 0, OLD, 0.8], ['S', 0, null, -0.8, LOW, 0, 0xb5a58c, 0.8]],
  panes: [],
  boxes: [
    ['E', 12.2, 25.08, LOW - 0.1, TOP, -8.2, -0.02, OLD], ['E', 11.95, 25.3, TOP, TOP + 0.16, -8.4, 0.35, 0x4a3b34],
    // the frame of a poster wall on the low roof
    ['E', 2, 8, 6, 8.7, -1.3, -1.2, 0x5d5f5e], ...[2, 7.9].map((u) => ['E', u, u + 0.12, LOW, 8.85, -1.2, -1.05, 0xb5b5ae]),
    ['E', 15.2, 20.7, 5.2, 5.4, 0, 0.8, 0x9b9486],
    // the wall of the empty plot, and the posts of its fence
    ['L', 0, 10.7, -0.8, 1.05, -0.22, 0, 0x8a857b], ...[0.15, 3.2, 6.3, 9.4, 10.6].map((u) => ['L', u, u + 0.07, 1.05, 3.1, -0.15, -0.08, 0x4b3f38]), ['L', 0.15, 10.6, 3.02, 3.08, -0.14, -0.09, 0x6b6f70],
  ],
  street: [3, 8, 13, 18, 23].map((u) => ['clear', 'E', u, 1.5, 2.9, 'tree']),
  rails: [['E', 15.2, 20.7, 5.4, 0.95, 0.75, 'ornate', 0x2f2f30]],
  boards: [['E', 0.03, 12.2, 0, LOW - 0.02, 0.05, 'shops'], ['E', 12.23, 25.05, 0, TOP - 0.03, 0.06, 'ruin'], ['N', 0.05, 8.2, 0, TOP - 0.03, 0.06, 'stones'], ['N', 8.22, 11.7, 0, LOW - 0.02, 0.05, 'broken'], ['L', 0.05, 5.3, 0, 1.03, 0.02, 'mushrooms'], ['L', 5.35, 10.65, 0, 1.03, 0.02, 'letters']],
  pictures: { shops: [470, 204, shops], ruin: [450, 310, ruin], stones: [240, 261, stones], broken: [120, 182, brokenWall],
    mushrooms: [420, 61, (g, w, h) => { ground(g, w, h, '#5d4a4c'); for (let k = 0; k < 5; k++) { const x = w * (0.1 + 0.18 * k), s = h * (0.4 + 0.12 * (k % 2)); (g.fillStyle = '#b9aa8e'), g.fillRect(x - s * 0.3, h * 0.5, s * 0.6, h * 0.5), (g.fillStyle = k % 3 === 2 ? '#a89a3c' : '#b8642c'), g.beginPath(), g.ellipse(x, h * 0.52, s, s * 0.95, 0, Math.PI, 0), g.fill(), (g.fillStyle = '#d6b27a'); for (let q = 0; q < 4; q++) g.beginPath(), g.arc(x + s * (0.4 * q - 0.6), h * (0.4 - 0.08 * (q % 2)), 2.6, 0, 7), g.fill(); } }],
    letters: [420, 61, (g, w, h) => { ground(g, w, h, '#6d6a72'), spray(g, w * 0.02, h * 0.1, w * 0.46, h * 0.76, 71, ['#33323c', '#b3b2c4', '#8f8fb0', '#c9c2cf'], true), spray(g, w * 0.53, h * 0.1, w * 0.45, h * 0.76, 93, ['#2c2b33', '#9aa0a8', '#7f86a0', '#b0a08c'], true); }] },
};

/** All pictures of a corner together may have only so many pixels: the walls with nothing to read on them give way to the signs. */
const smaller = (house, s) => ({ ...house, pictures: Object.fromEntries(Object.entries(house.pictures).map(([k, [w, h, draw]]) => [k, [Math.round(w * s), Math.round(h * s), (g) => { g.scale(s, s), draw(g, w, h); }]])) });

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '13_19': { 21120: smaller(flats, 0.8), 32400: smaller(house, 0.93), 28624: smaller(block, 0.75), 28618: smaller(old, 0.85) }, '14_19': { 17836: smaller(pinkHouse, 0.8) } };
