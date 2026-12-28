// Παναγή Τσαλδάρη with Γερανίου. Measured on Mapillary 165056389215542, 769370974001357, 182100720817269 (April 2022), 1148758379012591, 160864169885002 (August 2022), 300060178968727, 481258850407902, 140552178537992 (April 2022),
// 472462097869117 (November 2021) and 1362939334545056, 750312380174579, 748375713636694 (January 2023).
// The photos of 2023 are measured from the places their own data give: moved along the street, as the sheets had them, their fronts slope.
// The white block stands 3.5 m behind its wall on the map: only so do two photos agree on where it begins and ends.
import { BIG, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [-790, -840];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const raised = (lines, back, face, dark, light) => (g, w, h) => { ground(g, w, h, back); for (const [t, y, size, wide] of lines) [5, 4, 3, 2, 1].forEach((k) => says(g, t, w / 2 + k * 0.7, h * y + k * 0.8, w * wide, face, size, dark)), says(g, t, w / 2, h * y, w * wide, face, size, light); };
/** Unreadable on purpose. */
const scrawl = (g, x, y, w, h, col, seed, thick = 3) => { const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = thick), g.beginPath(), g.moveTo(x, y + h / 2); for (let k = 1; k < 12; k++) g.quadraticCurveTo(x + (w * (k - r())) / 12, y + h * r(), x + (w * k) / 12, y + h * r()); g.stroke(); };
/** Fat letters that are none. */
const bubbles = (g, x, y, w, h, fill, edge, n) => { for (let k = 0; k < n; k++) g.beginPath(), g.roundRect(x + (w * k) / n, y + h * 0.12 * (k % 2), (w / n) * 1.12, h * 0.85, (w / n) * 0.45), (g.fillStyle = fill), g.fill(), (g.strokeStyle = edge), (g.lineWidth = 5), g.stroke(), g.beginPath(), g.moveTo(x + (w * (k + 0.4)) / n, y + h * 0.4), g.lineTo(x + (w * (k + 0.75)) / n, y + h * (0.4 + 0.15 * (k % 3))), g.stroke(); };
/** Lights of a window with pale curtains and sky in them: by day these fronts are never black. */
const sashes = (n, seed) => (g, w, h) => { ground(g, w, h, '#5e5d58'); const r = dice(seed); r(); for (let k = 0; k < n; k++) { const f = g.createLinearGradient(0, 0, 0, h), c = ['#a9bccb', '#c3c8c6', '#8398a8', '#d0cdc2'][Math.floor(r() * 4)]; f.addColorStop(0, c), f.addColorStop(1, '#69767d'), (g.fillStyle = f), g.fillRect((w * k) / n + 3, 3, w / n - 5, h * 0.25), g.fillRect((w * k) / n + 3, h * 0.25 + 6, w / n - 5, h * 0.75 - 9); } };
const slats = (g, x, y, w, h, col, dark) => { (g.fillStyle = col), g.fillRect(x, y, w, h), (g.fillStyle = dark); for (let k = y + 3; k < y + h; k += 7) g.fillRect(x, k, w, 2); };

const OCHRE = 0xa68d55, FRAME = 0xc0aa77, MARBLE = 0xb3aaa0, YELLOW = 0xd6ac62;
function grille(g, w, h) {
  ground(g, w, h, '#25282a'); (g.fillStyle = '#4b4a45'); for (let k = 0; k <= 5; k++) g.fillRect((w * k) / 5 - 3, 0, 6, h);
  for (const y of [0, 0.3, 0.62, 0.98]) g.fillRect(0, h * y, w, 5);
  (g.strokeStyle = 'rgba(165,155,130,.4)'), (g.lineWidth = 1), g.beginPath(); for (let x = -h; x < w; x += 13) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h); g.stroke();
}
function gate(g, w, h) {
  ground(g, w, h, '#c9beae'); const x = w * 0.09, y = h * 0.07, a = w * 0.82; (g.fillStyle = '#34342f'), g.fillRect(x, y, a, h);
  (g.fillStyle = '#6a675a'); for (let k = 0; k <= 16; k++) g.fillRect(x + (a * k) / 16 - 1, y, 3, h); g.fillRect(x, h * 0.33, a, 6);
  (g.strokeStyle = '#7d7969'), (g.lineWidth = 5), g.strokeRect(w * 0.24, h * 0.36, w * 0.26, h * 0.62), g.strokeRect(w * 0.5, h * 0.36, w * 0.26, h * 0.62);
}
function toLet(g, w, h) {
  ground(g, w, h, '#eceae4'); (g.fillStyle = '#b0614a'), g.beginPath(), g.roundRect(w * 0.07, h * 0.1, w * 0.53, h * 0.42, 10), g.fill(), g.beginPath(), g.moveTo(w * 0.2, h * 0.5), g.lineTo(w * 0.32, h * 0.5), g.lineTo(w * 0.32, h * 0.65), g.fill();
  says(g, 'ΔΙΑΤΙΘΕΤΑΙ', w * 0.335, h * 0.31, w * 0.48, 'plain', h * 0.17, '#f5efe9'), (g.fillStyle = '#2f8068'), g.beginPath(), g.roundRect(w * 0.63, h * 0.32, w * 0.3, h * 0.33, 8), g.fill();
  (g.fillStyle = '#cfe2da'), g.fillRect(w * 0.67, h * 0.41, w * 0.22, 4), g.fillRect(w * 0.67, h * 0.52, w * 0.22, 4), says(g, 'PRODEA', w * 0.52, h * 0.83, w * 0.4, 'plain', h * 0.15, '#3d5a56');
}
const up = [0, 1, 2, 3].map((k) => 5.9 + 3.15 * k);
const bank = {
  name: 'tsaldari-geraniou bank', at: AT, seed: 14393, levels: 5, gf: 5.9, fh: 3.15, back: 0, first: 1, paint: OCHRE, slab: [0.2, 0xb5a070], worn: 0.25,
  ring: [[-2.4, 23.1, 1], [0.3, 11.4, 1], [3.9, 7.7, 1], [8.8, 4.5, 0], [15.8, 21.3, 2], [12.2, 23.7, 2]],
  frames: { G: { wall: 0 }, C: { wall: 1 }, T: { wall: 2 } },
  storeys: { 0: [[12.01, 'blind']], 1: [[5.16, 'blind']], 2: [[5.85, 'blind']] },
  plain: ['G', 'C', 'T'].map((f) => [f, 0, null, -0.8, 5.9, 0, OCHRE]),
  panes: [
    ...up.flatMap((y, k) => [['T', 0.95, 4.45, y + 0.75, y + 2.6, 0.04, BIG, OFFICE, 2, k + 1], ['G', 0.55, 3.35, y + 0.75, y + 2.6, 0.04, BIG, OFFICE, 2, k + 1], ['G', 3.95, 6.75, y + 0.75, y + 2.6, 0.04, BIG, OFFICE, 2, k + 1], ['G', 7.35, 10.15, y + 0.75, y + 2.6, 0.04, BIG, OFFICE, 2, k + 1], ['C', 1.8, 3.4, y + 0.1, y + 2.6, 0.04, BIG, OFFICE, 1, k + 1]]),
    ['G', 9.6, 11, 0, 3.6, 0.05, DOOR], ['G', 14.9, 15.9, 5.5, 7.6, 0.04, WINDOW, 0, 1, 1], ['G', 15.2, 16.2, 2.6, 4.5, 0.04, WINDOW, 0, 1, 1],
  ],
  boxes: [
    ...up.flatMap((y) => [['T', 0.7, 4.7, y + 0.55, y + 0.75, 0, 0.2, FRAME], ['T', 0.7, 4.7, y + 2.6, y + 2.8, 0, 0.2, FRAME], ['T', 0.7, 0.95, y + 0.75, y + 2.6, 0, 0.2, FRAME], ['T', 4.45, 4.7, y + 0.75, y + 2.6, 0, 0.2, FRAME],
      ['G', 0.35, 10.35, y + 0.55, y + 0.75, 0, 0.2, FRAME], ['G', 0.35, 10.35, y + 2.6, y + 2.8, 0, 0.2, FRAME], ...[0.35, 3.35, 6.75, 10.15].map((u) => ['G', u, u + (u > 1 && u < 9 ? 0.6 : 0.2), y + 0.75, y + 2.6, 0, 0.18, FRAME])]),
    ...up.slice(1).map((y) => ['C', 1.1, 4.1, y - 0.12, y + 0.06, 0, 1, FRAME]),
    ...[['T', 5.85], ['C', 5.16], ['G', 12]].flatMap(([f, l]) => [[f, 0, l, 18.5, 18.95, 0, 0.18, FRAME], [f, 0, l, 5.82, 5.96, 0, 0.1, FRAME]]),
    ['T', 0, 5.85, -0.8, 1.5, 0, 0.05, MARBLE], ['C', 0, 0.95, -0.8, 1.5, 0, 0.05, MARBLE], ['C', 4.2, 5.16, -0.8, 1.5, 0, 0.05, MARBLE], ['G', 0, 9.4, -0.8, 1.5, 0, 0.05, MARBLE], ['G', 11.2, 12, -0.8, 1.5, 0, 0.05, MARBLE],
    ['T', 0.75, 4.75, 1.5, 1.68, 0, 0.16, FRAME], ['T', 0.75, 4.75, 4.62, 4.8, 0, 0.16, FRAME], ['G', 0.5, 7.5, 1.5, 1.68, 0, 0.16, FRAME], ['G', 0.5, 7.5, 4.5, 4.68, 0, 0.16, FRAME], ['G', 9.35, 11.25, 3.62, 4.6, 0, 0.06, 0xb58f68],
    // The low house next door stands on the same piece of the map as the bank.
    ['G', 12.03, 17.6, -0.8, 9.3, -9, -0.02, YELLOW], ['G', 11.98, 17.9, 9.3, 9.6, -9.2, 0.35, 0xa9553a], ['G', 14.1, 17.6, -0.8, 2.3, -0.02, 0.05, 0xb39a7c], ['G', 14.1, 17.6, 4.85, 5, -0.02, 0.12, 0xe0c48e], ['G', 12.1, 14, -0.8, 2.2, -0.02, 0.04, 0x8a7563],
  ],
  rails: up.slice(1).flatMap((y) => [['C', 1.1, 4.1, y + 0.06, 0.95, 0.97, 'ornate', 0x3c3a34]]).concat([['T', 0, 5.8, 0, 0.95, 1.8, 'bars', 0x3d3a36]]),
  boards: [
    ...up.flatMap((y, k) => [['T', 0.95, 4.45, y + 0.75, y + 2.6, 0.07, 'sash'], ['G', [0.55, 3.95, 7.35, 0.55][k], [3.35, 6.75, 10.15, 3.35][k], y + 0.75, y + 2.6, 0.07, 'sash'], ['G', [7.35, 0.55, 3.95, 3.95][k], [10.15, 3.35, 6.75, 6.75][k], y + 0.75, y + 2.6, 0.07, 'sash']]),
    ['T', 0.6, 5, 4.86, 5.8, 0.03, 'greek'], ['G', 0.2, 11, 4.92, 5.7, 0.03, 'long'], ['C', 1, 4.2, 4.5, 5.75, 0.03, 'english'], ['C', 0.98, 4.18, 0, 4.4, 0.07, 'gate'],
    ['T', 0.95, 4.55, 1.68, 4.62, 0.06, 'grille'], ['G', 0.7, 3.8, 1.68, 4.5, 0.06, 'grille'], ['G', 4.3, 7.3, 1.68, 4.5, 0.06, 'grille'], ['G', 0.75, 3.75, 2.35, 3.75, 0.12, 'toLet'], ['T', 1.4, 5.4, 0.75, 1.4, 0.07, 'scribble'],
  ],
  pictures: {
    sash: [200, 120, sashes(4, 77)], greek: [484, 104, raised([['ΕΘΝΙΚΗ ΤΡΑΠΕΖΑ', 0.27, 44, 0.96], ['ΤΗΣ ΕΛΛΑΔΟΣ', 0.76, 44, 0.8]], '#a68d55', 'serif', '#3f2c17', '#dcb780')], long: [700, 50, raised([['ΕΘΝΙΚΗ ΤΡΑΠΕΖΑ ΤΗΣ ΕΛΛΑΔΟΣ', 0.52, 42, 0.98]], '#a68d55', 'serif', '#3f2c17', '#dcb780')],
    english: [330, 128, raised([['NATIONAL BANK', 0.28, 40, 0.94], ['OF GREECE', 0.74, 40, 0.7]], '#a68d55', 'serif', '#3f2c17', '#dcb780')], gate: [300, 400, gate], grille: [270, 220, grille], toLet: [330, 154, toLet],
    scribble: [360, 58, (g, w, h) => { ground(g, w, h, '#b3aaa0'); for (let k = 0; k < 4; k++) scrawl(g, 8 + k * 90, 8, 74, h - 16, '#2b2928', 31 + k, 5); }],
  },
};

const SAND = 0xcbbb9a, POST = 0x9f9079;
function shutters(g, w, h) {
  ground(g, w, h, '#2b2523'), slats(g, 8, h * 0.2, w / 2 - 14, h * 0.8, '#5d3d33', '#3a2620'), slats(g, w / 2 + 6, h * 0.2, w / 2 - 14, h * 0.8, '#5d3d33', '#3a2620');
  (g.fillStyle = '#17171a'), g.fillRect(0, 0, w, h * 0.18), says(g, 'EUROBANK', w * 0.5, h * 0.1, w * 0.5, 'plain', h * 0.075, '#c9c6c0');
  bubbles(g, w * 0.06, h * 0.45, w * 0.36, h * 0.25, '#8b8f9c', '#d5d8de', 4), scrawl(g, w * 0.56, h * 0.4, w * 0.36, h * 0.26, '#17181c', 12, 5), scrawl(g, w * 0.6, h * 0.72, w * 0.3, h * 0.16, '#b9bdc4', 19, 4);
}
const floorsB = [1, 2, 3, 4, 5, 6].map((k) => 5.2 + 3.3 * (k - 1));
const euro = {
  name: 'tsaldari-geraniou arcade', at: AT, seed: 14383, levels: 7, gf: 5.2, fh: 3.3, back: 0, first: 2, paint: SAND, slab: [0.28, 0xb9ab92], worn: 0.3, flats: { rail: 'bars', iron: 0x86857c, cloth: false },
  ring: [[8.8, 4.5, 1], [27.8, -6.1, 0], [34.9, 7, 2], [24, 12.3, 2], [26.3, 17.9, 2], [28.5, 18.4, 0], [28, 21, 2], [27, 29.6, 0], [19.1, 28.3, 0]],
  frames: { S: { wall: 0 }, A: { wall: 0, from: [0, -3.6], to: [21.76, -3.6] }, l: { wall: 0, from: [0, 0], to: [0, -3.6] }, r: { wall: 0, from: [21.76, -3.6], to: [21.76, 0] } },
  storeys: { 0: [[3.2, 'blind'], [10.6, 'flats', { deep: 1.5 }], [18, 'flats', { deep: 1.5 }], [21.76, 'blind']] },
  plain: [['A', 0, null, -0.8, 5.2, 0, 0x5d5148], ['l', 0, null, -0.8, 5.2, 0, 0x7d7060], ['r', 0, null, -0.8, 5.2, 0, 0x7d7060]],
  panes: [...floorsB.flatMap((y, k) => [['S', 0.8, 2.6, y + 0.9, y + 2.5, 0.04, WINDOW, 0, 1, k + 1], ['S', 18.8, 20.6, y + 0.9, y + 2.5, 0.04, WINDOW, 0, 1, k + 1]]), ['A', 8.1, 10.1, 0, 3.6, 0.05, DOOR], ['A', 5, 6.6, 1, 2.8, 0.05, BIG, OFFICE]],
  boxes: [
    ...[[0, 0.8], [3.4, 4.3], [7.2, 8.1], [13.6, 14.4], [17.3, 18.1], [20.9, 21.74]].map(([a, z]) => ['S', a, z, -0.8, 5.2, -0.9, -0.03, POST]),
    ['S', 0.02, 21.7, 4.75, 5.15, 0, 1.6, 0xa9a18f], ...floorsB.flatMap((y) => [['S', 0.65, 2.75, y + 0.78, y + 0.9, 0, 0.14, 0xb3a588], ['S', 18.65, 20.75, y + 0.78, y + 0.9, 0, 0.14, 0xb3a588]]),
    ['S', 0, 21.76, 25, 25.4, 0, 0.35, 0xb9ab92], ['A', 7.8, 8.08, 0, 3.9, 0, 0.1, 0xa88a55], ['A', 10.12, 10.4, 0, 3.9, 0, 0.1, 0xa88a55], ['A', 7.8, 10.4, 3.62, 3.9, 0, 0.12, 0xa88a55],
  ],
  floors: [['S', [[0, 0], [21.76, 0], [21.76, -3.62], [0, -3.62]], 5.17, false, 0x8b8171]],
  rails: [['S', 0.05, 21.65, 5.15, 0.9, 1.56, 'bars', 0x86857c], ['S', 11, 21.7, 0, 0.95, 1.8, 'bars', 0x3d3a36]],
  // Bare wall this deep under a house is drawn black, a picture is not.
  boards: [['A', 0.02, 21.7, 0, 5.1, 0.03, 'stone'], ['l', 0.02, 3.5, 0, 5.1, 0.03, 'stone'], ['r', 0.1, 3.55, 0, 5.1, 0.03, 'stone'], ['A', 0.6, 4.6, 0, 3.7, 0.06, 'shutters'], ['A', 11.4, 15.4, 0, 3.7, 0.06, 'shutters'], ['A', 15.8, 19.8, 0, 3.7, 0.06, 'shutters']],
  pictures: { stone: [10, 10, (g, w, h) => ground(g, w, h, '#6f6355')], shutters: [400, 370, shutters] },
  street: [['clear', 'S', 6.6, 1.2, 1.6, 'tree'], ['clear', 'S', 16.1, 1.3, 1.6, 'tree']],
};

const WHITE = 0xe3e1da, GREY = 0x9b958c;
const shelves = (frame, back, name, seed) => (g, w, h) => {
  ground(g, w, h, frame); (g.fillStyle = back), g.fillRect(w * 0.06, h * 0.24, w * 0.88, h * 0.74); const r = dice(seed);
  for (let y = 0; y < 5; y++) for (let x = 0; x < 12; x++) (g.fillStyle = ['#8a2f2a', '#c9b26a', '#46617c', '#e4e0d6', '#3f6a4d'][Math.floor(r() * 5)]), g.fillRect(w * (0.09 + 0.045 * x), h * (0.32 + 0.125 * y), w * 0.032, h * 0.075);
  (g.fillStyle = '#22262a'), g.fillRect(w * 0.67, h * 0.28, w * 0.24, h * 0.7), (g.fillStyle = 'rgba(225,235,235,.35)'), g.fillRect(w * 0.7, h * 0.32, w * 0.07, h * 0.6);
  (g.fillStyle = name), g.fillRect(w * 0.04, h * 0.04, w * 0.92, h * 0.15); scrawl(g, w * 0.14, h * 0.07, w * 0.7, h * 0.09, '#e9e2d2', seed + 3, 4);
};
const plates = (g, x, y, w, h, n, m) => { (g.fillStyle = '#e6ddcb'), g.fillRect(x, y, w, h); for (let a = 0; a < n; a++) for (let b = 0; b < m; b++) (g.fillStyle = ['#a8622f', '#c08a3c', '#7b4a2a', '#8a9a48'][(a * 3 + b) % 4]), g.beginPath(), g.ellipse(x + (w * (a + 0.5)) / n, y + (h * (b + 0.5)) / m, (w / n) * 0.36, (h / m) * 0.3, 0, 0, 7), g.fill(); };
function grill(g, w, h) {
  ground(g, w, h, '#c9491f'); (g.fillStyle = '#1d1c1d'), g.fillRect(w * 0.03, h * 0.3, w * 0.94, h * 0.68), (g.fillStyle = '#e9e7dc'), g.fillRect(w * 0.08, h * 0.35, w * 0.25, 6), g.fillRect(w * 0.55, h * 0.37, w * 0.3, 6);
  plates(g, 0, h * 0.16, w, h * 0.12, 16, 1), plates(g, w * 0.04, h * 0.44, w * 0.2, h * 0.5, 3, 5), slats(g, w * 0.5, h * 0.62, w * 0.24, h * 0.36, '#d8602c', '#efe2d2');
  (g.fillStyle = '#d8521f'), g.fillRect(w * 0.3, h * 0.28, w * 0.035, h * 0.72), g.fillRect(w * 0.45, h * 0.28, w * 0.035, h * 0.72), (g.fillStyle = '#8d231c'), g.fillRect(0, 0, w, h * 0.14), scrawl(g, w * 0.2, h * 0.03, w * 0.6, h * 0.08, '#f0dca8', 5, 4);
}
const menu = (g, w, h) => { ground(g, w, h, '#8a2a20'), scrawl(g, w * 0.12, h * 0.05, w * 0.7, h * 0.12, '#efd9a2', 41, 3), plates(g, w * 0.06, h * 0.24, w * 0.88, h * 0.7, 5, 4); };
const bars = [0, 1, 2, 3, 4, 5, 6].map((k) => 1.4 + 3.23 * k), rows = [0, 1, 2, 3, 4, 5, 6, 7].map((k) => 5.4 + 3 * k);
const post = (f, u, w, o) => [[f, u, u + w, 2.2, 5.4, -o, -0.03, WHITE], [f, u, u + w, -0.8, 2.2, -o, -0.03, GREY]];
const white = {
  name: 'tsaldari-geraniou white', at: AT, seed: 31560, levels: 9, gf: 5.4, fh: 3, back: 0, first: 1, paint: WHITE, slab: [0.2, WHITE], worn: 0.15,
  ring: [[-37, -12.5, 2], [-38.4, -16, 2], [-34.8, -17.7, 2], [-33.4, -15, 2], [-29.1, -17.1, 2], [-29.8, -19.7, 2], [-28.8, -21.3, 0], [-16.6, -16.4, 0], [-7.6, -17.1, 1], [-9.5, -8.9, 1], [-28.96, 1.32, 0]],
  frames: { K: { wall: 8 }, W: { wall: 9 }, A: { wall: 9, from: [0, -3.5], to: [22.36, -3.5] }, B: { wall: 8, from: [2.9, -2], to: [8.42, -2] }, l: { wall: 9, from: [0, 0], to: [0, -3.5] }, r: { wall: 8, from: [8.42, -2], to: [8.42, 0] } },
  storeys: { 8: [[8.42, 'blind']], 9: [[21.98, 'blind']] },
  plain: [['A', 0, null, -0.8, 5.4, 0, 0x6b625a], ['B', 0, null, -0.8, 5.4, 0, 0x6b625a], ['l', 0, null, -0.8, 5.4, 0, 0xa39c91], ['r', 0, null, -0.8, 5.4, 0, 0xa39c91]],
  panes: [...rows.flatMap((y, k) => [['W', 1.4, 20.8, y + 0.95, y + 2.65, 0.04, BIG, OFFICE, 6, k + 1], ['K', 0.4, 8, y + 0.95, y + 2.65, 0.04, BIG, OFFICE, 2, k + 1]]), ['A', 12.3, 15.2, 0, 3.3, 0.05, DOOR]],
  boxes: [
    ...rows.flatMap((y) => [['W', 1.4, 20.8, y + 0.3, y + 0.9, 0, 0.03, 0xa9aeab], ['K', 0.4, 8, y + 0.3, y + 0.9, 0, 0.03, 0xa9aeab], ['W', 0, 21.98, y - 0.05, y + 0.28, 0, 0.12, WHITE], ['K', 0, 8.42, y - 0.05, y + 0.28, 0, 0.12, WHITE]]),
    ...bars.map((u) => ['W', u - 0.25, u + 0.25, 5.4, 29.4, 0, 0.16, WHITE]), ...bars.slice(0, 6).map((u) => ['W', u + 1.55, u + 1.68, 5.7, 29.4, 0, 0.09, WHITE]), ...[0.15, 4, 7.95].map((u) => ['K', u, u + 0.45, 5.4, 29.4, 0, 0.16, WHITE]), ...[2.2, 6.1].map((u) => ['K', u, u + 0.13, 5.7, 29.4, 0, 0.09, WHITE]),
    ['K', 0.62, 3.98, 21, 23.1, 0, 0.08, 0x9a8b7c], ['K', 0.62, 3.98, 24, 26.1, 0, 0.08, 0x9a8b7c], ['W', 0, 21.98, 29.3, 29.7, 0, 0.2, WHITE], ['K', 0, 8.42, 29.31, 29.69, 0, 0.2, WHITE],
    ...bars.flatMap((u) => post('W', u - 0.3, 0.6, 0.7)), ...post('K', 0.05, 0.6, 0.6), ...post('K', 4, 0.6, 0.6), ...post('K', 7.75, 0.6, 0.6),
    // The boxes of the air conditioning, which hang all over this front.
    ...[[2.3, 1], [5.6, 0], [8.4, 2], [11.9, 3], [15.2, 1], [18.3, 3], [6.1, 4], [12.4, 0], [18.9, 1], [9.3, 5], [3, 4], [16, 5], [5.4, 7]].map(([u, k]) => ['W', u, u + 0.8, rows[k] + 0.32, rows[k] + 0.9, 0.03, 0.4, 0xd2d0c8]), ...[[1.2, 2], [6.9, 1], [6.6, 3], [5.2, 5]].map(([u, k]) => ['K', u, u + 0.8, rows[k] + 0.32, rows[k] + 0.9, 0.03, 0.4, 0xd2d0c8]),
  ],
  floors: [['W', [[0, 0], [21.98, 0], [22.36, -3.52], [0, -3.52]], 5.36, false, 0xa9a398], ['K', [[0, 0], [8.42, 0], [8.42, -2.02], [2.9, -2.02]], 5.34, false, 0xa9a398]],
  cloths: [['K', 4.7, 7.7, 4.9, 0.9, 0.7, 0x8a5a44]],
  boards: [...rows.flatMap((y, k) => [0, 1, 2].filter((n) => (n + k) % 3).map((n) => ['W', 1.4 + 6.46 * n, 7.86 + 6.46 * n, y + 0.95, y + 2.65, 0.07, (n + k) % 2 ? 'glass' : 'other'])), ...rows.filter((y, k) => k % 3).map((y) => ['K', 0.4, 8, y + 0.95, y + 2.65, 0.07, 'other']),
    // As under the arcade across the street: bare wall would be black here.
    ['A', 0.02, 22.3, 0, 5.3, 0.03, 'stone'], ['B', 0.05, 5.4, 0, 5.3, 0.03, 'stone'], ['l', 0.02, 3.4, 0, 5.3, 0.03, 'stone'], ['r', 0.05, 1.95, 0, 5.3, 0.03, 'stone'],
    ['A', 0.4, 3.2, 0, 2.8, 0.06, 'shut'], ['A', 3.5, 5.7, 0, 3.1, 0.06, 'pale', 0.5], ['A', 5.9, 9.1, 0, 3.1, 0.06, 'orange', 0.35], ['A', 9.3, 11.8, 0, 3.1, 0.06, 'purple', 0.2], ['A', 15.8, 18.2, 0, 2.8, 0.06, 'shut'], ['A', 18.4, 22.3, 0, 3.2, 0.06, 'grill', 0.35], ['B', 0.05, 5.4, 0, 3.2, 0.06, 'grill', 0.35], ['K', 5.9, 7.6, 2.75, 4.1, -0.3, 'menu', 0.1], ['K', 5.5, 7.5, 2.3, 2.65, -0.3, 'led', 0.9],
    ...[1, 3, 5].map((k) => ['W', bars[k] - 0.28, bars[k] + 0.28, 0.4, 1.9, 0, 'tag']), ['K', 0.07, 0.63, 0.4, 1.9, 0, 'tag'], ['K', 4.02, 4.58, 0.4, 1.9, 0, 'tag']],
  pictures: {
    stone: [10, 10, (g, w, h) => ground(g, w, h, '#7d756b')], glass: [330, 86, sashes(8, 5)], other: [330, 86, sashes(8, 91)], shut: [220, 220, (g, w, h) => { ground(g, w, h, '#6d6a65'), slats(g, 6, 8, w - 12, h, '#8b8880', '#5e5b56'), scrawl(g, 20, h * 0.4, w - 40, h * 0.35, '#2d2c30', 23, 5); }], pale: [220, 310, shelves('#d9d6cc', '#f0eee6', '#5b5a58', 3)], orange: [320, 310, shelves('#cf5425', '#3a302c', '#a12f20', 8)], purple: [250, 310, shelves('#33302f', '#2a2430', '#6a3b78', 13)],
    grill: [480, 290, grill], menu: [190, 150, menu], led: [220, 40, (g, w, h) => { ground(g, w, h, '#0c120e'), says(g, 'ΜΑΓΕΙΡΕΥΤΑ', w / 2, h * 0.54, w * 0.92, 'plain', 28, '#3df08c'); }], tag: [60, 160, (g, w, h) => { ground(g, w, h, '#9b958c'); for (let k = 0; k < 4; k++) scrawl(g, 6, 8 + k * 38, w - 12, 30, k === 2 ? '#a03a78' : '#2f2d2f', 51 + k, 3); }],
  },
  rails: [['W', 1.8, 10.6, 0, 0.95, 4.6, 'bars', 0x3d3a36], ['W', 13.8, 16, 0, 0.95, 4.6, 'bars', 0x3d3a36]],
  street: [['mulberry', 'W', 1.3, 3.9, 0.7], ['mulberry', 'W', 6.8, 3.9, 0.65], ['mulberry', 'W', 14.1, 3.9, 0.75], ['mulberry', 'W', 20, 3.9, 0.7], ['mulberry', 'K', 3.7, 1.8, 0.75], ['bush', 'K', 10, 1.2, 1.2], ['mulberry', 'K', 12.6, 1.6, 0.9], ['cabinet', 'W', 5, 3.9]],
  glows: [['A', 7, 1.4, 3, 2.6, 2.2, 1], ['B', 2.7, 1.2, 3, 2.6, 2.2, 1.2]],
};

const CREAM = 0xe2dac9, TILE = 0xdcd5c6, PANEL = 0xd0c4aa;
const letters = (g, w, h) => { ground(g, w, h, '#e2dac9'); [...'DORIAN INN HOTEL'].forEach((c, k) => { if (c !== ' ') says(g, c, w / 2 + 2, (h * (k + 0.5)) / 16 + 2, w, 'plain', 36, '#b5ab98'), says(g, c, w / 2, (h * (k + 0.5)) / 16, w, 'plain', 36, '#4b4742'); }); };
const tower = [3, 4, 5, 6, 7, 8, 9].map((k) => 5.3 + 3.05 * (k - 1));
const hotel = {
  name: 'tsaldari-geraniou hotel', at: AT, seed: 21362, levels: 10, gf: 5.3, fh: 3.05, back: 0, first: 3, paint: CREAM, slab: [0.45, 0xe4ded0], flats: { rail: 'glass', iron: 0xa9c6d2, cloth: false },
  ring: [[-35.2, 28, 1], [-10.7, 12.9, 1], [-7.9, 19.7, 1], [-11.9, 41.3, 0], [-23, 40.5, 2], [-23.9, 44.3, 2], [-30.2, 42.8, 2], [-32.1, 39, 0], [-29.9, 37.8, 0]],
  frames: { H: { wall: 0 }, E: { wall: 1 }, G: { wall: 2 } },
  storeys: { 0: [[0.3, 'blind'], [7.4, 'flats'], [14.5, 'flats'], [21.6, 'flats'], [28.78, 'flats']], 1: [[7.35, 'blind']], 2: [[21.97, 'blind']] },
  plain: ['H', 'E', 'G'].map((f) => [f, 0, null, -0.8, 5.3, 0, TILE]),
  panes: [
    ['H', 2.1, 5.7, 0, 3.7, 0.05, BIG, OFFICE, 2], ['H', 8.6, 11.4, 0.1, 4.4, 0.05, SHOP, SMALL], ['H', 15.2, 17.2, 0.6, 4.4, 0.05, SHOP, SMALL], ['H', 23, 25, 0, 3, 0.05, DOOR], ['H', 1, 17, 7.7, 9.7, 0.17, BIG, OFFICE, 8, 1],
    ['E', 0.4, 5.1, 0, 4.7, 0.05, BIG, OFFICE, 3], ['E', 0.2, 4.4, 7.3, 8.7, 0.17, BIG, OFFICE, 3, 1], ['G', 2, 6, 0, 4.6, 0.05, BIG, OFFICE, 2], ['G', 7.9, 13, 0, 4.6, 0.05, BIG, OFFICE, 3], ['G', 16.6, 21.7, 0, 4.6, 0.05, BIG, OFFICE, 3], ['G', 0.6, 21.8, 7.3, 8.7, 0.17, BIG, OFFICE, 10, 1],
    ...tower.map((y, k) => ['G', 0.6, 21.4, y + 0.3, y + 2.5, 0.04, WINDOW, 0, 7, k + 3]),
  ],
  boxes: [
    ...[['H', 28.78], ['E', 7.35], ['G', 21.97]].map(([f, l]) => [f, 0, l, 5, 11.4, 0, 0.13, PANEL]), ...[7.2, 13.8, 20].map((u) => ['H', u, u + 1.2, -0.8, 5, 0, 0.3, TILE]), ['E', 0, 0.35, -0.8, 5, 0, 0.12, TILE], ['G', 6, 7.8, -0.8, 5, 0, 0.3, TILE],
    ...['H', 'E'].flatMap((f) => [1.3, 2.6, 3.9].map((y) => [f, f === 'H' ? 0.05 : 5.4, f === 'H' ? 1.9 : 7.3, y, y + 0.03, 0, 0.02, 0xa79f90])),
    ...tower.flatMap((y) => [['G', 0.5, 21.5, y - 0.1, y + 0.2, 0, 0.7, 0xe4ded0], ...[0, 1, 2, 3, 4, 5, 6, 7].map((k) => ['G', 0.5 + 2.97 * k - 0.15, 0.5 + 2.97 * k + 0.25, y + 0.2, y + 2.95, 0, 0.7, TILE])]),
    ...[['H', 28.78], ['E', 7.35], ['G', 21.97]].map(([f, l]) => [f, 0, l, 32.6, 33.3, 0, 0.14, 0xe4ded0]),
  ],
  rails: [...tower.map((y) => ['G', 0.5, 21.5, y + 0.2, 0.9, 0.66, 'glass', 0xa9c6d2]), ['H', 1.6, 6, 0, 0.95, 1.8, 'bars', 0x3d3a36]],
  boards: [['H', 6.6, 19.8, 5.7, 7.2, 0.2, 'big', 0.12], ['H', 2.2, 5.6, 3.72, 4.3, 0.1, 'small', 0.15], ['E', 4.7, 6.3, 12.4, 31.4, 0.05, 'letters']],
  pictures: { big: [700, 80, raised([['DORIAN INN HOTEL', 0.54, 76, 0.98]], '#d0c4aa', 'plain', '#4a3d2a', '#f3ecdc')], small: [340, 58, raised([['DORIAN INN HOTEL', 0.54, 38, 0.94]], '#b99f70', 'plain', '#5b4a2e', '#efe5cc')], letters: [56, 660, letters] },
  street: [['planter', 'E', 2.6, 1.1], ['bush', 'E', 3.6, 1, 1], ['bush', 'G', 11.5, 1, 0.8]],
  glows: [['E', 2.7, 1.3, 3, 2.8, 2.2, 1], ['H', 3.9, 1.2, 3, 2, 2, 1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '14_23': { 14393: bank, 14383: euro, 31560: white, 21362: hotel } };
