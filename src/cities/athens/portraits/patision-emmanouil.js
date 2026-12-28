// Πατησίων with Αντωνιάδου Εμμανουήλ, measured on panoramas of 2022 and 2023 (Mapillary 216972377892516, 642107404456493, 276125508288308, 3427901457523098, 1217437282243145, 599379415259078, 121696334002862, 209703894835352, 805801690903903, 576318784687114, 1259729458244554, 440675974741012, 634825927793378, 1061276128115331, 357148449722707, 188360743556271, 766800104382169, 5425145400939628)
// that tools/fronts-flat.py straightened. See src/world/portrait.js for what the numbers are. Trees hide the shops under the ΟΤΕ and those left of the bank: these are after what shows between the leaves.
import { BIG, CLOTHES, DOOR, OFFICE, SHOP, SMALL, ground, plate, says } from './draw.js';

const AT = [-259, -2016];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const long = (ring, i) => { const [a, b] = [ring[i], ring[(i + 1) % ring.length]]; return Math.hypot(a[0] - b[0], a[1] - b[1]); };
const up = (n, f) => Array.from({ length: n }, (_, k) => f(k)).flat();
const rect = (g, x, y, w, h, col) => ((g.fillStyle = col), g.fillRect(x, y, w, h));
/** Unreadable strokes of a pen. */
function tags(g, w, h, inks, seed, n, thick = 3) {
  const r = dice(seed); g.lineCap = g.lineJoin = 'round';
  for (let k = 0; k < n; k++) {
    let x = (w * (k + 0.3 * r())) / n, y = h * (0.3 + 0.4 * r());
    g.strokeStyle = inks[k % inks.length], g.lineWidth = thick * (0.6 + 0.7 * r()), g.beginPath(), g.moveTo(x, y);
    for (let q = 0; q < 6; q++) { const X = x + (w / n) * 0.2 * r(), Y = h * (0.12 + 0.76 * r()); g.quadraticCurveTo(x + 9, Y, X, (y + Y) / 2), (x = X), (y = Y); }
    g.stroke();
  }
}
/** Fat letters that say nothing: bends and strokes thrown together. */
const SHAPES = [[[0.8, 0.15], [0.2, 0.2], [0.25, 0.5], [0.8, 0.55], [0.7, 0.9], [0.15, 0.85]], [[0.15, 0.95], [0.45, 0.05], [0.85, 0.95], [0.65, 0.62], [0.3, 0.62]], [[0.5, 0.08], [0.12, 0.45], [0.45, 0.92], [0.88, 0.55], [0.55, 0.1]], [[0.2, 0.05], [0.25, 0.95], [0.3, 0.5], [0.85, 0.1], [0.45, 0.5], [0.9, 0.95]], [[0.85, 0.1], [0.2, 0.12], [0.25, 0.5], [0.7, 0.48], [0.25, 0.55], [0.2, 0.9], [0.9, 0.88]], [[0.1, 0.15], [0.35, 0.9], [0.55, 0.35], [0.7, 0.9], [0.95, 0.05]]];
function piece(g, x, y, w, h, fill, line, seed) {
  const r = dice(seed * 7919 + 11), n = Math.max(3, Math.round(w / h / 0.8)), d = w / n, cut = up(n, () => [{ s: Math.floor(r() * 997), t: 0.3 * (r() - 0.5), q: 0.16 * r(), p: up(7, () => [0.14 * (r() - 0.5)]) }]);
  const all = (dx = 0) => cut.forEach(({ s, t, q, p }, k) => { g.beginPath(); SHAPES[(s + k) % 6].forEach(([a, b], i) => { const X = x + dx + d * (k - 0.06 + 1.1 * (a + p[i] + t * (0.5 - b))), Y = y + dx + h * (0.12 + q + (0.74 - q) * (b + p[6 - i] * 0.6)); i ? g.lineTo(X, Y) : g.moveTo(X, Y); }), g.stroke(); });
  g.lineCap = g.lineJoin = 'round', (g.strokeStyle = line), (g.lineWidth = h * 0.27), all(h * 0.035), all(), (g.strokeStyle = fill), (g.lineWidth = h * 0.17), all(), (g.strokeStyle = 'rgba(255,255,255,.35)'), (g.lineWidth = h * 0.025), all(-h * 0.03);
}
const rolled = (col, seed, fill, line, inks = ['#22262b', '#7a2f58']) => (g, w, h) => { ground(g, w, h, col), (g.fillStyle = 'rgba(0,0,0,.2)'); for (let y = 0; y < h; y += 6) g.fillRect(0, y, w, 1.6); if (fill) piece(g, w * 0.05, h * 0.36, w * 0.9, h * 0.5, fill, line, seed); tags(g, w, h, inks, seed + 5, 6); };
/** Corrugated sheets with paint on them. */
const tin = (col, ink, seed) => (g, w, h) => { ground(g, w, h, col), piece(g, w * 0.03, h * 0.12, w * 0.94, h * 0.74, ink, '#1d1e22', seed), tags(g, w, h, [ink, '#a63a3a'], seed + 2, 5); for (let y = 0; y < h; y += 9) (g.fillStyle = 'rgba(0,0,0,.22)'), g.fillRect(0, y, w, 4), (g.fillStyle = 'rgba(255,255,255,.1)'), g.fillRect(0, y + 5, w, 2); };
/** Sheets that were pasted over each other and torn. */
const pasted = (back, seed) => (g, w, h) => { const r = dice(seed); ground(g, w, h, back); for (let k = 0; k < 16; k++) { const x = w * r() * 0.86, y = h * (0.05 + 0.7 * r()), a = w * 0.13, b = a * 1.4; rect(g, x, y, a, b, ['#d8d5cc', '#b5322c', '#e4e1d8', '#2b2c30', '#c9c4b8'][k % 5]), rect(g, x + a * 0.15, y + b * 0.15, a * 0.7, b * 0.3, ['#2f3035', '#e8e2d4', '#a8322e'][k % 3]); } tags(g, w, h, ['#1f2226', '#e8e6e0'], seed + 1, 3, 2); };
/** Hoarding before the portico: patches of paint, one beside the other. */
const mural = (seed, parts) => (g, w, h) => {
  const r = dice(seed); ground(g, w, h, '#b9b4a8');
  parts.forEach(([back, fill, line], k) => { const d = w / parts.length, x = d * k; rect(g, x + 2, h * 0.14, d - 4, h * 0.86, back); if (fill) piece(g, x + d * 0.06, h * 0.26, d * 0.88, h * 0.62, fill, line, seed + k); else for (let q = 0; q < 9; q++) (g.fillStyle = ['#2f7f6b', '#3f6fae', '#6d4a8c', '#4d9a86'][q % 4]), g.beginPath(), g.ellipse(x + d * r(), h * (0.35 + 0.5 * r()), d * 0.12 * (0.5 + r()), h * 0.16, r() * 3, 0, 7), g.fill(); });
  tags(g, w, h, ['#24262b', '#7d3b55', '#e5e2da'], seed + 9, 6, 2);
};
const glassy = (n, cols, frame) => (g, w, h) => { const f = g.createLinearGradient(0, 0, w, h); cols.forEach((c, k) => f.addColorStop(k / (cols.length - 1), c)), (g.fillStyle = f), g.fillRect(0, 0, w, h), (g.fillStyle = frame); for (let k = 0; k <= n; k++) g.fillRect((w * k) / n - 1.5, 0, 3, h); g.fillRect(0, h * 0.68, w, 2), g.fillRect(0, 0, w, 2), g.fillRect(0, h - 2, w, 2); };
/** A balcony with a breast of wall: its floor, its front and its two ends. */
const balcony = (f, a, z, y, out, col, high = 0.85, from = 0) => [[f, a, z, y - 0.16, y, from, out, col], [f, a, z, y, y + high, out - 0.1, out, col], [f, a, a + 0.1, y, y + high, from, out - 0.1, col], [f, z - 0.1, z, y, y + high, from, out - 0.1, col]];

/* ΟΤΕ, and the offices of glass that the map has in one house with it */
const STONE = 0xbdb59f, PALE = 0xb4b0ac, O = 15.3, AXES = up(9, (k) => [O + 7.95 + 3.8 * k]), ENDS = [O + 3.35, O + 43.2], TALL = [8.2, 11.8, 15.2], G1 = 7, F1 = 3.9;
const oteRing = [[-110.1, -51.9, 2], [-60.7, -42.6, 2], [-65, -20.3, 2], [-47.6, -17, 0], [-20.1, -12, 1], [-32.2, 48.8, 0], [-45.2, 46, 2], [-110.5, 33.8, 2], [-112, 40.6, 0], [-127, 37.7, 1]];
const letters = (side) => (g, w, h) => { ground(g, w, h, '#b8b09a'), says(g, 'ΟΡΓΑΝΙΣΜΟΣ ΤΗΛΕΠΙΚΟΙΝΩΝΙΩΝ ΤΗΣ ΕΛΛΑΔΟΣ Α.Ε.', side ? 2 : w + 2, h * 0.56, w * 1.94, 'tight', h * 0.86, '#d3ccb8'), says(g, 'ΟΡΓΑΝΙΣΜΟΣ ΤΗΛΕΠΙΚΟΙΝΩΝΙΩΝ ΤΗΣ ΕΛΛΑΔΟΣ Α.Ε.', side ? 0 : w, h * 0.52, w * 1.94, 'tight', h * 0.86, '#4c2c22'); };
const window1 = (f, u, y, w, h, col = 0x4f3a32) => [f, u - w / 2 - 0.07, u + w / 2 + 0.07, y - 0.07, y + h + 0.07, 0, 0.06, col];
const ote = {
  name: 'patision-emmanouil ote', at: AT, seed: 10957, style: 2, levels: 5, gf: G1, fh: F1, back: 0, first: 9, paint: STONE, ring: oteRing, worn: { E: 0.25 },
  frames: { E: { wall: 4 }, W: { wall: 9 }, hall: { wall: 4, from: [O + 5.9, -2.6], to: [O + 40.9, -2.6] }, near: { wall: 4, from: [O + 5.9, 0], to: [O + 5.9, -2.6] }, far: { wall: 4, from: [O + 40.9, -2.6], to: [O + 40.9, 0] } },
  storeys: { 4: [[O, 'blind', { tint: PALE }], [31, 'blind'], [46, 'blind'], [long(oteRing, 4), 'blind']], 9: [...up(5, (k) => [[15 * (k + 1), 'blind', { tint: 0xbcb8ae }]]), [long(oteRing, 9), 'blind', { tint: 0xbcb8ae }]] },
  plain: [['E', 0, O, -0.8, G1, 0, 0x8b8882], ['E', O, O + 5.9, -0.8, G1, 0, STONE], ['E', O + 5.9, O + 40.9, 5.7, G1, 0, STONE], ['E', O + 40.9, null, -0.8, G1, 0, STONE], ['hall', 0, null, -0.4, 5.75, 0, 0x837a66], ['near', 0, null, -0.4, 5.75, 0, 0x8d846f], ['far', 0, null, -0.4, 5.75, 0, 0x8d846f],
    ...up(6, (k) => [['W', 15 * k, k < 5 ? 15 * (k + 1) : null, -0.8, G1, 0, k % 2 ? 0x8b877e : 0x99958b]])],
  panes: [
    ...TALL.flatMap((y) => [...AXES, ...ENDS].map((u) => ['E', u - 0.68, u + 0.68, y, y + 1.95, 0.08, BIG, OFFICE, 1, 1])), ...AXES.map((u) => ['E', u - 1.3, u + 1.3, 19.4, 20.9, 0.08, BIG, OFFICE, 2, 4]), ...ENDS.map((u) => ['E', u - 0.68, u + 0.68, 19.4, 20.9, 0.08, BIG, OFFICE, 1, 4]),
    ...up(9, (k) => [['hall', 3.8 * k + 0.95, 3.8 * k + 3.15, 3.5, 5.5, 0.04, BIG, OFFICE, 1]]),
    ...up(4, (k) => up(6, (q) => [['W', 15 * q + 0.8, 15 * q + 14.2, 8 + 3.6 * k, 9.9 + 3.6 * k, 0.04, BIG, OFFICE, 5, k + 1]])),
  ],
  boxes: [
    ...TALL.flatMap((y) => [...AXES, ...ENDS].map((u) => window1('E', u, y, 1.36, 1.95))), ...AXES.map((u) => window1('E', u, 19.4, 2.6, 1.5)), ...AXES.map((u) => ['E', u - 0.14, u + 0.14, 19.3, 21, 0.09, 0.14, STONE]), ...ENDS.map((u) => window1('E', u, 19.4, 1.36, 1.5)),
    // flat pillars between the windows, from the base to the lower cornice
    ...up(10, (k) => [['E', O + 5.55 + 3.8 * k, O + 6.55 + 3.8 * k, 7.35, 18.1, 0, 0.14, 0xc5bda6], ['E', O + 5.65 + 3.8 * k, O + 6.45 + 3.8 * k, -0.8, 5.72, -0.55, 0.06, 0xb3ab95]]),
    ['E', O + 5.4, O + 41.4, 7.1, 7.35, 0, 0.2, 0xc5bda6], ['E', O + 5.4, O + 41.4, 17.9, 18.15, 0, 0.2, 0xc5bda6], ['E', O - 0.05, 61.95, 18.5, 18.95, 0, 0.7, 0xc0b8a1], ['E', O - 0.05, 61.95, 21.8, 22.65, 0, 0.6, 0xc0b8a1], ['E', O, 61.95, 6.75, 6.95, 0, 0.16, 0xc5bda6],
    ['hall', 0, 35, -0.8, 0.5, 0, 2.5, 0x9a907a],
    ['E', O + 1.9, O + 2.25, -0.4, 4.9, 0, 0.16, 0xc8c0aa], ['E', O + 4.45, O + 4.8, -0.4, 4.9, 0, 0.16, 0xc8c0aa], ['E', O + 1.8, O + 4.9, 4.9, 5.25, 0, 0.3, 0xc8c0aa], ['E', O + 41.9, O + 42.2, -0.4, 4.6, 0, 0.16, 0xc8c0aa], ['E', O + 45, O + 45.3, -0.4, 4.6, 0, 0.16, 0xc8c0aa], ['E', O + 41.8, O + 45.4, 4.6, 4.95, 0, 0.3, 0xc8c0aa],
    // boards that shut the portico
    ['E', O + 5.2, O + 41.5, -0.6, 4.02, 0.32, 0.4, 0xa9a498],
    // the offices of glass
    ...[[5.6, 8.1], [10.8, 11.9], [14.6, 15.4], [18.2, 19.6], [21.8, 23.3]].map(([a, z]) => ['E', 0, O, a, z, 0, 0.3, 0xbfbab7]), ['E', 0, 0.3, 8.1, 22, 0, 0.29, 0xbfbab7], ['E', O - 0.35, O - 0.02, 8.1, 22, 0, 0.29, 0xbfbab7], ...[0, 4.9, 9.9, O - 0.5].map((u) => ['E', u, u + 0.5, -0.6, 5.6, 0, 0.2, 0x77746e]),
  ],
  // the pavement here lies about 1.6 m above the zero of this long house, which stands on a slope
  rails: [['E', 35.4, 40.2, 1.5, 0.95, 4.6, 'bars', 0x3a3834], ['E', 41, 45.8, 1.5, 0.95, 4.6, 'bars', 0x3a3834]],
  street: [...[1.4, 20.4, 48.9, 58.4].map((u) => ['clear', 'E', u, 4, 1.5, 'tree']), ...[[8.7, 1], [13.6, 1], [20.9, 1.1], [25, 1.1], [29.5, 0.8]].map(([u, s]) => ['mulberry', 'E', u, 3.6, s]), ['bush', 'E', 35.6, 3.6, 1.6], ['plane', 'E', 46.4, 3.7, 1.3], ['plane', 'E', 50.2, 3.7, 1.1], ['mulberry', 'E', 58.4, 3.6, 0.9]],
  floors: [['E', [[O + 5.9, 0], [O + 40.9, 0], [O + 40.9, -2.6], [O + 5.9, -2.6]], 5.72, false, 0x9b927c]],
  boards: [
    ['E', O + 12.6, O + 22.9, 5.88, 6.62, 0.05, 'left', 0.06], ['E', O + 22.9, O + 33.2, 5.88, 6.62, 0.05, 'right', 0.06],
    ['E', O + 5.2, O + 17.3, 1.4, 4, 0.43, 'wallA'], ['E', O + 17.3, O + 29.4, 1.4, 4, 0.43, 'wallB'], ['E', O + 29.4, O + 41.5, 1.4, 4, 0.43, 'wallC'], ['E', O + 2.25, O + 4.45, 0, 4.9, 0.05, 'dark'], ['E', O + 42.2, O + 45, 0, 4.6, 0.05, 'gate'],
    ...[[8.1, 10.8], [11.9, 14.6], [15.4, 18.2], [19.6, 21.8]].map(([a, z], k) => ['E', 0.3, O - 0.35, a, z, 0.06, 'sky', k === 1 ? 0.2 : 0]), ['E', 0.5, 4.9, 0, 3.6, 0.05, 'gate'], ['E', 5.4, 9.9, 0, 3.6, 0.05, 'grey'], ['E', 10.4, 14.8, 0, 3.6, 0.05, 'gate'],
    ...up(6, (k) => [['W', 15 * k + 1, 15 * k + 7, 0, 3.4, 0.05, k % 2 ? 'grey' : 'gate']]),
  ],
  pictures: {
    left: [600, 43, letters(0)], right: [600, 43, letters(1)], sky: [420, 78, glassy(8, ['#7fa8cc', '#4c79a6', '#9dbfd8', '#3b638c'], '#4a5560')], dark: [60, 130, (g, w, h) => { ground(g, w, h, '#2a2623'), rect(g, 5, 5, w / 2 - 7, h - 5, '#3a322c'), rect(g, w / 2 + 2, 5, w / 2 - 7, h - 5, '#3a322c'); }],
    gate: [200, 160, rolled('#6d6a63', 13, '#a86f8b', '#25232b', ['#1f2226', '#cfccc2'])], grey: [200, 160, rolled('#87857e', 31, null, null, ['#24262b', '#5a3340'])],
    wallA: [560, 122, mural(41, [['#8f8d88', '#c9c7c2', '#26262a'], ['#1f2023', '#d5d3cc', '#1f2023'], ['#6e6b78']])], wallB: [560, 122, mural(57, [['#59727f'], ['#c5c2ba', '#4fa3a0', '#22262b'], ['#d7d3c8', '#c86f86', '#26232b']])], wallC: [560, 122, mural(73, [['#c3bfb2', '#b9c6cf', '#2b2d33'], ['#c4a94a', '#3b3a35', '#d9c67a'], ['#a59a92', '#7f6fa8', '#24222c'], ['#8f8a80', '#b4623e', '#28242a']])],
  },
};

/* The small house with the loggia under its roof, over a shop of clothes */
const LIME = 0xcfcabb, G2 = 4.6, F2 = 3.7;
const smallRing = [[-47.6, -17, 2], [-46.1, -25.6, 0], [-18.5, -20.7, 1], [-20.1, -12, 0]];
const upright = (text) => (g, w, h) => { ground(g, w, h, '#191a1c'), g.translate(w / 2, h / 2), g.rotate(-Math.PI / 2), says(g, text, 0, 1, h * 0.8, 'thin', w * 0.72, '#efeeea'); };
const clothes = (seed) => (g, w, h) => { const r = dice(seed), f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#3a3a3b'), f.addColorStop(0.4, '#6d6a66'), f.addColorStop(1, '#3b3937'), (g.fillStyle = f), g.fillRect(0, 0, w, h); for (let k = 0; k < 9; k++) rect(g, w * r() * 0.94, h * (0.3 + 0.1 * r()), w * 0.09, h * 0.24, ['#2d3a55', '#c8c4ba', '#8c2f38', '#1f2023', '#6d7f6a'][k % 5]); for (let k = 0; k < 2; k++) { const x = w * (0.28 + 0.44 * k); rect(g, x - 11, h * 0.36, 22, h * 0.3, ['#d8d4ca', '#30415f'][k]), rect(g, x - 9, h * 0.66, 7, h * 0.28, '#23252b'), rect(g, x + 2, h * 0.66, 7, h * 0.28, '#23252b'), (g.fillStyle = '#e0d8ca'), g.beginPath(), g.ellipse(x, h * 0.3, 5, 8, 0, 0, 7), g.fill(); } };
const loggia = {
  name: 'patision-emmanouil loggia', at: AT, seed: 6725, levels: 4, gf: G2, fh: F2, back: 0, first: 9, paint: LIME, ring: smallRing, worn: 0.5,
  frames: { E: { wall: 2 }, bay: { wall: 2, from: [5.4, 0.7], to: [7.9, 0.7] } }, storeys: { 2: [[long(smallRing, 2), 'blind']] },
  plain: [['E', 0, null, -0.8, G2, 0, 0xc4bfb0], ['bay', 0, null, 4.75, 12.1, 0, LIME]],
  panes: [['E', 0.25, 1.2, 0, 2.7, 0.04, DOOR], ...[5.3, 8.9].flatMap((y) => [['E', 1.6, 2.75, y, y + 2.4, 0.05, BIG, OFFICE, 1, 1], ['E', 3.05, 3.55, y, y + 2.4, 0.05, BIG, OFFICE, 1, 1], ['bay', 0.6, 1.9, y, y + 2.4, 0.05, BIG, OFFICE, 1, 1]])],
  rounds: [['E', 5.4, 0, 0.7, 4.75, 12.1, LIME, -90, 0, null], ['E', 7.9, 0, 0.7, 4.75, 12.1, LIME, 0, 90, null], ...[5.3, 8.9].flatMap((y) => [['E', 5.4, 0, 0.74, y, y + 2.3, 0, -68, -22, BIG, 1, OFFICE, 1], ['E', 7.9, 0, 0.74, y, y + 2.3, 0, 22, 68, BIG, 1, OFFICE, 1]])],
  boxes: [
    ['E', 1.3, 8.8, 3.35, 3.95, 0, 0.12, 0xe3e1da], ['E', 1.35, 1.62, -0.6, 3.4, 0, 0.1, 0xdedcd4], ['E', 8.6, 8.83, -0.6, 3.4, 0, 0.1, 0xdedcd4],
    ['E', 0.4, 4, 4.45, 4.6, 0, 0.75, 0xb9b3a4], ['E', 5.1, 8.2, 4.55, 4.75, 0, 1.15, 0xb9b3a4], ['E', 0, 8.8, 8, 8.15, 0, 0.1, 0xc2bcad],
    ['E', 0, 8.84, 12.1, 12.45, 0, 1, 0xd9d5c9], ['E', 0, 4.5, 12.45, 13.15, 0.85, 0.95, 0xd9d5c9], ['E', 0, 8.84, 15.1, 15.5, 0, 0.5, 0xc9c4b6], ...[0.05, 1.9, 3.7, 5.5, 7.2, 8.45].map((u) => ['E', u, u + 0.36, 12.45, 15.15, 0.1, 0.46, 0xd9d5c9]),
  ],
  floors: [['E', [[5.4, 0], [7.9, 0], [7.9, 0.7], [5.4, 0.7]], 4.76, false, 0xb9b3a4]],
  rails: [['E', 0.4, 4, 4.6, 0.95, 0.72, 'ornate', 0x25262a], ['E', 5.1, 8.2, 4.75, 0.95, 1.12, 'ornate', 0x25262a], ['E', 4.55, 8.8, 12.45, 0.9, 0.92, 'bars', 0x2b2a2a]],
  street: [['clear', 'E', 5.8, 3.9, 1.5, 'tree'], ['mulberry', 'E', 3, 1.9, 0.9], ['mulberry', 'E', 8.2, 1.9, 0.9], ...[2, 4.1, 6.2].map((u) => ['bollard', 'E', u, 4.5])],
  sweeps: [{ path: [['E', 0], ['E']], col: 0x5a3c30, profile: [[0, 15.5], [1, 15.42], [1, 15.55], [0, 16.2]] }],
  boards: [['E', 0.4, 8.45, 12.45, 15.1, 0.05, 'deep'], ['E', 1.62, 2.1, 0.3, 3.3, 0.13, 'eleven', 0.3], ['E', 4.65, 5.15, 0.3, 3.3, 0.13, 'outlet', 0.3], ['E', 8.1, 8.58, 0.3, 3.3, 0.13, 'eleven', 0.3], ['E', 2.1, 4.65, 0.15, 3.3, 0.06, 'men', 0.5], ['E', 5.15, 8.1, 0.15, 3.3, 0.06, 'women', 0.5], ['E', 2.05, 4.7, 3.42, 3.88, 0.14, 'head', 0.3], ['E', 5.1, 8.2, 3.42, 3.88, 0.14, 'head', 0.3], ['E', 1.1, 3.4, 4.7, 5.4, 0.78, 'school', 0.05]],
  pictures: { deep: [300, 98, (g, w, h) => { ground(g, w, h, '#332a28'), rect(g, 0, 0, w, h * 0.2, '#1c1817'); for (const x of [0.06, 0.3, 0.52, 0.74, 0.9]) rect(g, w * x, h * 0.24, w * 0.09, h * 0.76, '#4d2723'); }], eleven: [50, 300, upright('eleven')], outlet: [50, 300, upright('OUTLET')], men: [220, 270, clothes(5)], women: [250, 270, clothes(17)],
    head: [260, 42, (g, w, h) => { ground(g, w, h, '#1b1c1e'), (g.strokeStyle = '#e9e8e3'), (g.lineWidth = 2.5), g.beginPath(), g.arc(w / 2, h / 2, h * 0.3, 0, 7), g.stroke(), says(g, 'MAN', w * 0.16, h * 0.56, w * 0.2, 'plain', h * 0.38, '#e9e8e3', 400), says(g, 'WOMAN', w * 0.82, h * 0.56, w * 0.26, 'plain', h * 0.38, '#e9e8e3', 400); }],
    school: plate(230, 70, '#e9e7e0', [['ΑΝΩΤΕΡΑ ΣΧΟΛΗ', 0.3, 'slab', 22, '#a5302c'], ['ΔΡΑΜΑΤΙΚΗΣ ΤΕΧΝΗΣ', 0.7, 'slab', 20, '#a5302c']]) },
  glows: [['E', 3.4, 1.3, 2.6, 2.2, 2.1, 1.8], ['E', 6.6, 1.3, 2.8, 2.2, 2.1, 1.8]],
};

/* Flats of the thirties with round bays */
const SAND = 0xb9ae98, G3 = 4.4, F3 = 3.3, Y3 = (k) => G3 + F3 * k;
const bayRing = [[-46.1, -25.6, 2], [-43, -42.9, 1], [-15, -38, 1], [-18.5, -20.7, 0]];
const SIDE = [2.34, 15.1], MID = [6.95, 11.2];
const bays = {
  name: 'patision-emmanouil bays', at: AT, seed: 6724, levels: 7, gf: G3, fh: F3, back: 0, first: 9, paint: SAND, ring: bayRing, worn: { E: 0.4, N: 0.35 },
  frames: { E: { wall: 2 }, N: { wall: 1 }, bay: { wall: 2, from: [5.2, 0.9], to: [12.7, 0.9] } }, storeys: { 2: [[long(bayRing, 2), 'blind']], 1: [[14, 'blind', { tint: 0xcabfa6 }], [long(bayRing, 1), 'blind', { tint: 0xcabfa6 }]] },
  plain: [['E', 0, null, -0.8, G3, 0, 0x9f9583], ['N', 0, null, -0.8, G3, 0, 0xbdb299], ['bay', 0, null, Y3(1) - 0.2, Y3(4), 0, SAND]],
  panes: [
    ...up(6, (k) => SIDE.map((u) => ['E', u - 0.8, u + 0.8, k ? Y3(k) + 0.1 : 5.2, k ? Y3(k) + 2.4 : 6.6, 0.07, BIG, OFFICE, 1, k + 1])), ...[0, 4, 5].flatMap((k) => MID.map((u) => ['E', u - 0.8, u + 0.8, k ? Y3(k) + 0.1 : 5.2, k ? Y3(k) + 2.4 : 6.6, 0.07, BIG, OFFICE, 1, k + 1])), ...[1, 2, 3].flatMap((k) => MID.map((u) => ['bay', u - 6, u - 4.4, Y3(k) + 0.9, Y3(k) + 2.5, 0.07, BIG, OFFICE, 1, k + 1])),
    ['E', 1.3, 3.9, 0.2, 2.9, 0.04, BIG, SMALL], ['E', 4.7, 6.2, 0.1, 2.9, 0.04, SHOP, SMALL], ['E', 7.6, 10.2, 0.35, 3, 0.04, BIG, CLOTHES, 1], ['E', 11.1, 12.3, 0, 2.9, 0.04, DOOR], ['E', 12.9, 16.9, 0.1, 3.2, 0.1, BIG, CLOTHES, 2],
  ],
  rounds: [['E', 5.2, 0, 0.9, Y3(1) - 0.2, Y3(4), SAND, -90, 0, null], ['E', 12.7, 0, 0.9, Y3(1) - 0.2, Y3(4), SAND, 0, 90, null], ...[1, 2, 3].flatMap((k) => [['E', 5.2, 0, 0.94, Y3(k) + 0.9, Y3(k) + 2.5, 0, -70, -30, BIG, 1, OFFICE, k + 1], ['E', 12.7, 0, 0.94, Y3(k) + 0.9, Y3(k) + 2.5, 0, 30, 70, BIG, 1, OFFICE, k + 1]])],
  boxes: [
    ...up(6, (k) => SIDE.map((u) => window1('E', u, k ? Y3(k) + 0.1 : 5.2, 1.6, k ? 2.3 : 1.4, 0x8a7f6c))), ...[4, 5].flatMap((k) => MID.map((u) => window1('E', u, Y3(k) + 0.1, 1.6, 2.3, 0x8a7f6c))), ...[1, 2, 3].flatMap((k) => MID.map((u) => window1('bay', u - 5.2, Y3(k) + 0.9, 1.6, 1.6, 0x8a7f6c))),
    // blinds let half way down
    ...[[1, 0], [2, 0], [4, 0], [5, 0], [1, 1], [3, 1], [4, 1]].map(([k, s]) => ['E', SIDE[s] - 0.78, SIDE[s] + 0.78, Y3(k) + (s ? 1.2 : 1.5), Y3(k) + 2.4, 0.08, 0.12, 0x4d3b33]), ...[[1, 0], [2, 0], [2, 1], [3, 1]].map(([k, s]) => ['bay', MID[s] - 5.98, MID[s] - 4.42, Y3(k) + 1.5, Y3(k) + 2.5, 0.08, 0.12, 0x4d3b33]),
    ...[1, 2, 3, 5].flatMap((k) => SIDE.flatMap((u) => balcony('E', u - 1.25, u + 1.25, Y3(k), 0.95, 0xb3a78f, 0.7))), ...MID.flatMap((u) => balcony('E', u - 1.35, u + 1.35, Y3(5), 1.05, 0xb3a78f, 0.7)),
    ...balcony('E', 0.9, 4.3, Y3(4), 1, 0xb3a78f), ...balcony('E', 13.6, 16.7, Y3(4), 1, 0xb3a78f), ...balcony('E', 4.3, 13.6, Y3(4), 1.45, 0xb3a78f),
    ...[1, 2, 3].flatMap((k) => MID.map((u) => ['bay', u - 6.25, u - 4.15, Y3(k) + 0.55, Y3(k) + 0.78, 0, 0.4, 0xb3a78f])), ...balcony('E', 6, 12.2, G3 + 0.1, 0.9, 0xa89d88, 0.6),
    ['E', 0, 17.6, 23.55, 23.95, 0, 0.6, 0xb7ab95], ...[[0.05, 1.3], [4.5, 5.7], [8.3, 9.6], [12.2, 13.4], [16.4, 17.6]].map(([a, z]) => ['E', a, z, 24.2, 25.05, -0.35, 0, 0xb7ab95]),
    ...[[3.6, 1, 0], [13.75, 3, 0], [16.55, 2, 1], [16.55, 5, 1]].map(([u, k]) => ['E', u, u + 0.75, Y3(k) + 1.5, Y3(k) + 2.05, 0, 0.35, 0xd9d8d3]),
    // the ground floor
    ['E', 0.5, 6.6, 3, 3.85, 0, 0.3, 0x3a1f1c], ...[0.55, 4, 6.25].map((u) => ['E', u, u + 0.6, -0.6, 3, 0, 0.14, 0x6b4a34]), ['E', 6.9, 7.5, -0.6, 3.6, 0, 0.22, 0xd3cdbf], ['E', 10.3, 10.95, -0.6, 3.6, 0, 0.22, 0xd3cdbf], ['E', 6.9, 10.95, 3.1, 3.65, 0, 0.26, 0xd3cdbf], ['E', 7.5, 10.3, -0.6, 0.35, 0, 0.18, 0xd3cdbf], ['E', 12.55, 17.3, 3.25, 3.95, 0, 0.75, 0xe6e6e4], ['E', 12.55, 12.85, -0.6, 3.25, 0, 0.3, 0xdcdedd], ['E', 16.95, 17.3, -0.6, 3.25, 0, 0.3, 0xdcdedd],
  ],
  floors: [['E', [[5.2, 0], [12.7, 0], [12.7, 0.9], [5.2, 0.9]], Y3(1) - 0.19, false, 0xa99e88]],
  street: [...[6.5, 16].map((u) => ['clear', 'E', u, 3.9, 1.5, 'tree']), ['mulberry', 'E', 5.8, 3.8, 1.1], ['mulberry', 'E', 10.5, 3, 1.1], ['mulberry', 'E', 14, 4, 0.6], ['mulberry', 'E', 18, 4, 0.6], ...[7.4, 9.4, 11.6, 15.1].map((u) => ['bollard', 'E', u, 4.5])],
  rails: [...[[1.3, 4.5], [5.7, 8.3], [9.6, 12.2], [13.4, 16.4]].map(([a, z]) => ['E', a, z, 24.2, 0.75, -0.1, 'bars', 0x4a4a4a])],
  boards: [['E', 0.55, 6.55, 3.05, 3.8, 0.32, 'red', 0.1], ...[0.58, 4.03, 6.28].map((u) => ['E', u, u + 0.54, 0.7, 2.7, 0.16, 'figure']), ['E', 12.6, 17.25, 3.3, 3.9, 0.77, 'white', 0.35], ['E', 11.1, 12.3, 0.1, 2.9, 0.07, 'scrawl'], ['N', 22, 27, 1, 3.6, 0.05, 'blue']],
  pictures: {
    // letters of red tubes that the photographs do not let one read
    red: [420, 52, (g, w, h) => { ground(g, w, h, '#2a1513'), (g.strokeStyle = '#7d2a26'), (g.lineWidth = 3); for (let k = 0; k < 19; k++) { const x = w * (0.05 + 0.047 * k); if (k % 7 === 6) continue; g.strokeRect(x, h * 0.28, 9, h * 0.44), g.beginPath(), g.moveTo(x, h * (0.4 + 0.05 * (k % 3))), g.lineTo(x + 9, h * 0.5), g.stroke(); } g.translate(w * 0.55, 0), tags(g, w * 0.4, h, ['#d9d8d6'], 7, 3, 3); }],
    figure: [44, 150, (g, w, h) => { ground(g, w, h, '#cdbb94'), (g.strokeStyle = '#8a5a34'), (g.lineWidth = 3), g.strokeRect(3, 3, w - 6, h - 6), (g.fillStyle = '#b8632f'), g.beginPath(), g.ellipse(w / 2, h * 0.26, 6, 9, 0, 0, 7), g.fill(), g.beginPath(), g.moveTo(w * 0.3, h * 0.8), g.lineTo(w * 0.42, h * 0.34), g.lineTo(w * 0.62, h * 0.34), g.lineTo(w * 0.74, h * 0.8), g.fill(); }],
    white: [420, 54, (g, w, h) => { ground(g, w, h, '#eceded'), (g.strokeStyle = '#2a2b2e'), (g.lineWidth = 2.5), g.strokeRect(w * 0.72, h * 0.28, w * 0.07, h * 0.44), g.beginPath(), g.arc(w * 0.755, h * 0.5, h * 0.13, 0, 7), g.stroke(), (g.fillStyle = '#c23a4c'), g.beginPath(), g.moveTo(w * 0.86, h), g.lineTo(w * 0.9, 0), g.lineTo(w, 0), g.lineTo(w, h), g.fill(); }],
    scrawl: [110, 240, (g, w, h) => { ground(g, w, h, '#1c1b1c'), g.translate(0, h * 0.25), tags(g, w, h * 0.3, ['#d8d6d0'], 23, 2, 3); }], blue: [330, 170, (g, w, h) => { ground(g, w, h, '#bdb299'), piece(g, w * 0.04, h * 0.1, w * 0.9, h * 0.8, '#3f86b0', '#d8d2c2', 19); }],
  },
  glows: [['E', 14.9, 1.4, 3.2, 2.4, 2.4, 2.3]],
};

/* The mansion that falls to pieces, under a roof of tin that keeps the stones off the passers-by */
const ROT = 0xbdb3a2, LOW = 0xa58671, SHADE = 0x8f8374, G4 = 7.2;
const ruinRing = [[1.3, 25.5, 1], [4.4, 8, 1], [19.8, 10.8, 2], [17.9, 21.2, 2], [16, 20.9, 2], [14.7, 27.9, 0]];
const UPPER = [['W', 1.5], ['W', 6.35], ['W', 11.2], ['W', 15.85], ['N', 1.7], ['N', 5.8], ['N', 9.9], ['N', 13.9]];
const BOARDED = [['W', 2.2], ['W', 6.6], ['W', 11.9], ['N', 0.9], ['N', 5.3], ['N', 9.75], ['N', 14.1]];
const ruin = {
  name: 'patision-emmanouil ruin', at: AT, seed: 2173, levels: 2, gf: G4, fh: 4.8, back: 0, first: 9, paint: ROT, ring: ruinRing, worn: 0.9,
  frames: { W: { wall: 0 }, N: { wall: 1 }, E: { wall: 2 } }, storeys: { 0: [[long(ruinRing, 0), 'blind']], 2: [[long(ruinRing, 2), 'blind']], 1: [[long(ruinRing, 1), 'blind']] },
  plain: [['W', 0, null, 3.2, G4, 0, SHADE], ['W', 0, null, -0.8, 3.2, 0, 0x9c9182], ['N', 0, null, 3.2, G4, 0, LOW], ['N', 0, null, -0.8, 3.2, 0, 0x9d8a70], ['E', 0, null, -0.8, G4, 0, 0xa8937c]],
  panes: [],
  boxes: [
    ...UPPER.flatMap(([f, u]) => [[f, u - 0.95, u + 0.95, 8.3, 10.75, 0, 0.1, 0xc9c0ae], [f, u - 1.1, u + 1.1, 8.1, 8.32, 0, 0.3, 0xb0a593], [f, u - 1.15, u + 1.15, 10.75, 10.95, 0, 0.4, 0xb5aa98], [f, u - 0.8, u + 0.8, 10.95, 11.15, 0, 0.28, 0xb5aa98], [f, u - 0.4, u + 0.4, 11.15, 11.33, 0, 0.26, 0xb5aa98]]),
    ...BOARDED.flatMap(([f, u]) => [[f, u - 0.85, u + 0.85, 3.95, 5.05, 0, 0.07, 0x5b3d2d], [f, u - 1, u + 1, 3.3, 3.95, 0, 0.14, f === 'N' ? 0x9b8370 : 0x968b7b]]),
    ['W', 0, 17.75, 3.05, 3.28, 0, 0.18, 0xa39886], ['N', 0, 15.65, 3.05, 3.28, 0, 0.16, 0xab9880], ['W', 0, 17.75, 7.5, 7.72, 0, 0.16, 0xa99e8d], ['N', 0, 15.65, 7.5, 7.72, 0, 0.16, 0xa99e8d], ['W', 0.3, 4.6, 2.75, 3.2, 0.2, 0.9, 0x86807a],
    // the yellow telephone
    ['W', 14.35, 14.45, -0.5, 1.1, 0.65, 0.75, 0x4a4a48], ['W', 14.08, 14.72, 1.1, 1.2, 0.4, 1, 0xd9b21c], ['W', 14.08, 14.72, 2.05, 2.2, 0.4, 1, 0xd9b21c], ['W', 14.08, 14.17, 1.2, 2.05, 0.4, 1, 0xd9b21c], ['W', 14.63, 14.72, 1.2, 2.05, 0.4, 1, 0xd9b21c], ['W', 14.17, 14.63, 1.25, 1.95, 0.42, 0.62, 0x35383a],
    // what is left of the parapet
    ['W', 0, 17.75, 13.05, 13.2, 0.05, 0.4, 0xa89d8b], ['N', 0, 15.65, 13.05, 13.2, 0.05, 0.4, 0xa89d8b], ...[0, 4.2, 8.5, 12.9, 17.1].map((u) => ['W', u, u + 0.6, 12.3, 13.05, 0.05, 0.38, 0xaca08e]), ...[0, 5, 10, 15].map((u) => ['N', u, u + 0.6, 12.3, 13.05, 0.05, 0.38, 0xaca08e]),
    // the roof of tin stands on pipes
    ...[0.6, 6, 11.4, 16.8].map((u) => ['W', u, u + 0.13, -0.5, 5.68, 2.75, 2.88, 0x5d625f]), ...[1, 5.6, 10.2].map((u) => ['N', u, u + 0.13, -0.5, 5.4, 1.12, 1.25, 0x5a3a30]),
    ...up(9, (k) => [['W', 0.4 + 2.1 * k, 0.5 + 2.1 * k, 5.12, 5.24, 0.1, 2.9, 0x4a3027]]), ...up(7, (k) => [['N', 0.8 + 2.3 * k, 0.9 + 2.3 * k, 5.12, 5.24, 0.1, 1.3, 0x4a3027]]),
  ],
  sweeps: [
    { path: [['W', -1.35], ['W']], col: 0x66574d, profile: [[0, 5.45], [3, 5.85], [3, 5.65], [0, 5.25]] },
    { path: [['N', 0], ['N']], col: 0x66574d, profile: [[0, 5.45], [1.35, 5.63], [1.35, 5.43], [0, 5.25]] },
    { path: [['N', 0], ['N'], ['W', 17.75]], col: 0x9f9483, profile: [[0, 11.55], [0.45, 11.7], [0.9, 12], [0.9, 12.2], [0, 12.3]] },
  ],
  cloths: [['W', 14, 17.7, 5.05, 1.5, 0.4, 0x47605f]],
  rails: [['W', 0, 17.75, 12.25, 0.82, 0.22, 'bars', 0xb3a896], ['N', 0, 15.65, 12.25, 0.82, 0.22, 'bars', 0xb3a896], ...up(6, (k) => [['N', 1.6 + 2.3 * k, 2.8 + 2.3 * k, -0.1, 0.9, 1.65, 'bars', 0x242628]])],
  boards: [
    ...UPPER.map(([f, u], k) => [f, u - 0.65, u + 0.65, 8.35, 10.6, 0.12, k % 3 === 1 ? 'open' : 'green']), ...BOARDED.filter(([f]) => f === 'W').map(([f, u]) => [f, u - 0.8, u + 0.8, 4, 5, 0.09, 'open']),
    ['W', 14.4, 17.7, 3.32, 4.12, 0.2, 'stani', 0.08], ['W', 0.2, 3.9, 0, 2.7, 0.05, 'posters'], ['W', 4.2, 7.9, 0, 3, 0.05, 'mixed'], ['W', 8.05, 9.6, 0, 3, 0.05, 'cyan'], ['W', 9.7, 12.6, 0, 3, 0.05, 'pink'], ['W', 12.7, 14.5, 0, 3, 0.05, 'orange'], ['W', 14.6, 17.7, 0, 3, 0.05, 'posters'],
    ['N', 0.1, 6.6, -0.05, 3.02, 0.05, 'longA'], ['N', 6.7, 13.2, -0.05, 3.02, 0.05, 'longB'], ['N', 13.3, 15.6, -0.05, 3.9, 0.2, 'sheet'], ...[1.7, 5.2, 8.7].flatMap((u) => [['E', u - 0.6, u + 0.6, 4.2, 6.3, 0.05, 'open'], ['E', u - 0.6, u + 0.6, 8.35, 10.6, 0.05, 'open']]), ['E', 0, 7.6, -0.1, 3.9, 0.08, 'tinA'], ['E', 7.6, 10.55, -0.1, 3.9, 0.08, 'tinB'],
  ],
  pictures: {
    tinA: [440, 226, tin('#26241f', '#d3b62c', 111)], tinB: [180, 238, tin('#aaa9a4', '#4a86ab', 117)],
    green: [84, 146, (g, w, h) => { ground(g, w, h, '#6f8c78'), rect(g, w * 0.46, 0, w * 0.08, h, '#1f2422'), (g.fillStyle = 'rgba(25,40,32,.5)'); for (let y = 6; y < h; y += 6) g.fillRect(5, y, w * 0.38, 2), g.fillRect(w * 0.58, y, w * 0.36, 2); }],
    open: [84, 146, (g, w, h) => { ground(g, w, h, '#1b1816'), rect(g, 0, 0, w * 0.24, h, '#66806e'), rect(g, w * 0.8, 0, w * 0.2, h, '#5d7565'), rect(g, w * 0.3, h * 0.55, w * 0.44, h * 0.45, '#3b2c23'); }],
    stani: [330, 80, (g, w, h) => {
      ground(g, w, h, '#b9b4ab'), says(g, 'ΣΤΑΝΗ', w * 0.52, h * 0.54, w * 0.56, 'fat', h * 0.72, '#c4532e');
      for (const x of [0.11, 0.92]) { rect(g, w * x - 27, 6, 54, h - 12, '#c4532e'), (g.fillStyle = '#26304f'), g.beginPath(), g.moveTo(w * x - 21, 14), g.quadraticCurveTo(w * x, 34, w * x + 21, 14), g.lineTo(w * x + 7, h * 0.62), g.lineTo(w * x, h * 0.84), g.lineTo(w * x - 7, h * 0.62), g.fill(), (g.fillStyle = '#e5e2da'), g.beginPath(), g.arc(w * x - 5, h * 0.45, 2.5, 0, 7), g.arc(w * x + 5, h * 0.45, 2.5, 0, 7), g.fill(); }
      (g.fillStyle = 'rgba(70,50,40,.28)'), g.fillRect(0, h * 0.86, w, h);
    }],
    posters: [280, 210, pasted('#7d766c', 61)], mixed: [260, 210, rolled('#7a7468', 67, '#5c7f8c', '#24262b')], cyan: [110, 200, rolled('#3f7fa6', 71, null, null, ['#1d3450', '#d6e2e6'])], pink: [220, 210, rolled('#a8737c', 79, '#c48a92', '#4a2630')], orange: [140, 210, rolled('#b8683a', 83, '#c97c4a', '#4c2a1c')],
    longA: [520, 244, (g, w, h) => { ground(g, w, h, '#9a8768'), piece(g, w * 0.02, h * 0.3, w * 0.36, h * 0.56, '#4a4f6e', '#b5a78c', 87), rect(g, w * 0.42, h * 0.2, w * 0.24, h * 0.8, '#a8264f'), (g.strokeStyle = '#e08aa4'), (g.lineWidth = 4), g.beginPath(), g.arc(w * 0.54, h * 0.46, h * 0.15, 0, 5), g.stroke(), rect(g, w * 0.74, h * 0.3, w * 0.2, h * 0.36, '#241d1a'), (g.fillStyle = '#6b4a3a'); for (let k = 0; k < 7; k++) g.fillRect(w * (0.75 + 0.028 * k), h * 0.3, 3, h * 0.36); tags(g, w, h, ['#2b2a2d', '#7a4a3a'], 88, 5, 2.5); }],
    longB: [520, 244, (g, w, h) => { ground(g, w, h, '#a08a68'), piece(g, w * 0.03, h * 0.16, w * 0.44, h * 0.72, '#454d73', '#c0b193', 91), rect(g, w * 0.5, h * 0.3, w * 0.2, h * 0.36, '#241d1a'), (g.fillStyle = '#6b4a3a'); for (let k = 0; k < 7; k++) g.fillRect(w * (0.51 + 0.028 * k), h * 0.3, 3, h * 0.36); piece(g, w * 0.74, h * 0.08, w * 0.24, h * 0.36, '#b0508c', '#33233a', 93), piece(g, w * 0.72, h * 0.5, w * 0.27, h * 0.4, '#5a8cb8', '#d9d4c8', 94), tags(g, w, h, ['#2b2a2d', '#b5382f'], 95, 5, 2.5); }],
    sheet: [200, 330, (g, w, h) => { ground(g, w, h, '#c3bba9'), rect(g, 0, h * 0.42, w, h * 0.58, '#b2aa9d'), piece(g, w * 0.04, h * 0.46, w * 0.92, h * 0.26, '#d5d3cd', '#28282c', 97), tags(g, w, h, ['#1f2024', '#3f5a8c'], 98, 4, 3); }],
  },
  street: [['clear', 'W', 1.2, 2, 1.6, 'stuff'], ...[2, 6.5, 11, 15.5].map((u) => ['clear', 'W', u, 2.4, 3, 'tree']), ...[1.5, 5.5, 9.5, 13].map((u) => ['clear', 'N', u, 1.6, 2.6, 'tree']), ['mulberry', 'W', 1.1, 3.5, 0.9], ['mulberry', 'W', 4.3, 3.5, 1], ['mulberry', 'W', 8.7, 3.5, 1], ...[4.3, 9.1, 11.3].map((u) => ['mulberry', 'N', u, 1.6, 0.8]), ...[10.2, 12.5, 14.8, 17].map((u) => ['bollard', 'W', u, 3.7])],
};

/* The Competition Commission over a bank */
const ASH = 0xaaa392, BREAST = 0xb3ac9b, G5 = 5.2, F5 = 3.4, Y5 = (k) => G5 + F5 * k;
const boardRing = [[23.6, 29.5, 0], [19.4, 52, 1], [-2.8, 47.5, 1], [1.3, 25.5, 0]];
const commission = {
  name: 'patision-emmanouil commission', at: AT, seed: 2172, levels: 5, gf: G5, fh: F5, back: 0, first: 9, paint: ASH, ring: boardRing, worn: { W: 0.2 },
  frames: { W: { wall: 2 }, S: { wall: 1 } }, storeys: { 2: [[long(boardRing, 2), 'blind']], 1: [[long(boardRing, 1), 'blind']] },
  plain: [['W', 0, null, -0.8, G5, 0, 0xb5b1a8], ['S', 0, null, -0.8, G5, 0, 0x9f998a]],
  panes: [
    ...up(4, (k) => [['W', 1.9, 3.4, Y5(k) + 0.05, Y5(k) + 2.35, 0.05, BIG, OFFICE, 1, k + 1], k > 1 ? ['W', 8.7, 11.9, Y5(k) + 0.05, Y5(k) + 2.35, 0.05, BIG, OFFICE, 3, k + 1] : ['W', 9.5, 11.1, Y5(k) + 0.05, Y5(k) + 2.35, 0.05, BIG, OFFICE, 1, k + 1], ['W', 17.7, 19.2, Y5(k) + 0.05, Y5(k) + 2.35, 0.05, BIG, OFFICE, 1, k + 1], ...[6, 14.6].map((u) => ['W', u - 0.85, u + 0.85, Y5(k) + 0.95, Y5(k) + 2.4, 0.5, BIG, OFFICE, 2, k + 1]), ...[4, 9, 14, 19].map((u) => ['S', u - 0.7, u + 0.7, Y5(k) + 0.95, Y5(k) + 2.4, 0.05, BIG, OFFICE, 1, k + 1])]),
    ['W', 8.9, 12.2, 0.1, 3.2, 0.04, BIG, OFFICE, 2], ['W', 13, 13.9, 0, 2.7, 0.04, DOOR], ['W', 17.2, 20.9, 0.1, 3.2, 0.04, BIG, OFFICE, 2],
  ],
  rounds: [...up(4, (k) => [['W', 1.4, 0, 1.3, Y5(k) - 0.16, Y5(k) + 0.85, BREAST, -90, 0], ['W', 20.9, 0, 1.35, Y5(k) - 0.16, Y5(k) + 0.85, BREAST, 0, 90]]), ...[6, 14.6].map((u) => ['W', u, 0.45, 1.05, Y5(3) - 0.15, Y5(3) + 0.8, BREAST, -90, 90, undefined, 3])],
  boxes: [
    ...[[4, 8], [12.6, 16.6]].flatMap(([a, z]) => [['W', a, z, G5 - 0.1, 19.9, 0, 0.45, 0xaea796], ['W', a, a + 0.6, 19.9, 21.3, -0.5, 0.45, 0xaea796], ['W', z - 0.6, z, 19.9, 21.3, -0.5, 0.45, 0xaea796], ['W', a + 0.2, z - 0.2, 18.7, 18.95, 0.45, 1.05, BREAST]]),
    ...up(4, (k) => [...[6, 14.6].map((u) => ['W', u - 1, u + 1, Y5(k) + 0.8, Y5(k) + 2.5, 0.45, 0.48, 0x7e786b]), ['W', 1.4, 4, Y5(k) - 0.16, Y5(k), 0, 1.3, BREAST], ['W', 1.4, 4, Y5(k), Y5(k) + 0.85, 1.2, 1.3, BREAST], ['W', 8, 12.6, Y5(k) - 0.16, Y5(k), 0, 1.3, BREAST], ['W', 8, 12.6, Y5(k), Y5(k) + 0.85, 1.2, 1.3, BREAST], ['W', 16.6, 20.9, Y5(k) - 0.16, Y5(k), 0, 1.35, BREAST], ['W', 16.6, 20.9, Y5(k), Y5(k) + 0.85, 1.25, 1.35, BREAST]]),
    ['W', 0.1, 4, 18.6, 18.85, 0, 1.2, BREAST], ['W', 8, 12.6, 18.6, 18.85, 0, 1.1, BREAST], ['W', 16.6, 22.2, 18.6, 18.85, 0, 1.3, BREAST],
    // beams on the roof
    ['W', 3.7, 16.9, 21.3, 21.6, -0.3, 0.1, 0x9b7f70], ['W', 3.7, 16.9, 21.3, 21.6, -2.6, -2.2, 0x9b7f70], ...[4.15, 7.55, 12.75, 16.15].map((u) => ['W', u, u + 0.3, 21.6, 21.9, -2.9, 1.1, 0x9b7f70]),
    ...[0, 4, 8.1, 12.4, 16.6, 21.7].map((u) => ['W', u + 0.02, u + 0.6, -0.6, G5 - 0.3, 0, 0.16, 0xc9c6be]), ['W', 8.2, 14, 3.55, 4.25, 0, 0.3, 0xd3d1ca], ['W', 16.8, 21.8, 3.55, 4.25, 0, 0.3, 0xd3d1ca],
  ],
  rails: up(4, (k) => [['W', 1.4, 4, Y5(k) + 0.85, 0.2, 1.25, 'bars', 0x8a4c42], ['W', 8, 12.6, Y5(k) + 0.85, 0.2, 1.25, 'bars', 0x8a4c42], ['W', 16.6, 20.9, Y5(k) + 0.85, 0.2, 1.3, 'bars', 0x8a4c42]]),
  boards: [['W', 8.05, 12.55, Y5(2) + 0.08, Y5(2) + 0.78, 1.32, 'name', 0.05], ['W', 14, 16.4, 3.3, 4.5, 0.32, 'bank', 0.4], ['W', 8.2, 14, 3.55, 4.25, 0.32, 'band', 0.12], ['W', 16.8, 21.8, 3.55, 4.25, 0.32, 'band', 0.12], ['W', 0.7, 3.9, 0, 3.3, 0.05, 'shutA'], ['W', 4.7, 8, 0, 3.3, 0.05, 'shutB'], ['W', 14.2, 16.5, 0, 3, 0.05, 'shutB']],
  pictures: {
    name: [470, 73, (g, w, h) => { ground(g, w, h, '#b0a998'), says(g, 'ΕΠΙΤΡΟΠΗ ΑΝΤΑΓΩΝΙΣΜΟΥ', w / 2 + 2, h * 0.56, w * 0.94, 'plain', h * 0.6, '#8b8576'), says(g, 'ΕΠΙΤΡΟΠΗ ΑΝΤΑΓΩΝΙΣΜΟΥ', w / 2, h * 0.52, w * 0.94, 'plain', h * 0.6, '#4b4d50'); }],
    bank: [230, 115, (g, w, h) => { ground(g, w, h, '#f5bd1f'), says(g, 'ΤΡΑΠΕΖΑ ΠΕΙΡΑΙΩΣ', w / 2, h * 0.27, w * 0.86, 'plain', 24, '#1f3a6b'), rect(g, w * 0.38, h * 0.46, w * 0.24, h * 0.42, '#1f3a6b'), (g.strokeStyle = '#f5bd1f'), (g.lineWidth = 3.5); for (const d of [-9, 0, 9]) g.beginPath(), g.moveTo(w * 0.41, h * 0.62 + d), g.lineTo(w * 0.47, h * 0.6 + d), g.lineTo(w * 0.53, h * 0.74 + d), g.lineTo(w * 0.59, h * 0.72 + d), g.stroke(); }],
    band: [300, 36, (g, w, h) => { ground(g, w, h, '#d3d1ca'), rect(g, 0, h * 0.2, w, h * 0.42, '#f0b81f'); }], shutA: [230, 230, rolled('#8e8b84', 101, null, null, ['#26282c', '#4d5d7a'])], shutB: [230, 230, rolled('#9b988f', 107, null, null, ['#2a2b30', '#7a3340'])],
  },
  glows: [['W', 10.5, 1.3, 3, 2.4, 2.1, 1.4], ['W', 19, 1.3, 3, 2.4, 2.1, 1.4]],
};

/** Paint on walls needs fewer points than letters do. */
const FINE = ['left', 'right', 'eleven', 'outlet', 'head', 'school', 'red', 'white', 'stani', 'name', 'bank', 'band', 'green', 'open'];
for (const p of [ote, loggia, bays, ruin, commission]) for (const [name, [w, h, draw]] of Object.entries(p.pictures)) if (!FINE.includes(name)) p.pictures[name] = [Math.round(w * 0.75), Math.round(h * 0.75), (g) => { g.save(), g.scale(0.75, 0.75), draw(g, w, h), g.restore(); }];

export const PORTRAITS = { '16_18': { 10957: ote, 6725: loggia, 6724: bays }, '17_19': { 2173: ruin, 2172: commission }, '16_19': {}, '17_18': {} }; // the borders of the map run through this crossing: some of the trees stand on pieces without a house of ours
