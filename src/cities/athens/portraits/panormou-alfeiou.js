// Πανόρμου with Αλφειού. Measured on Mapillary 707807027311803, 1139954330114462 (April 2022), 773072187170570, 842419510055752, 626623632127999, 366229262364958, 434116435156784, 186365810441320,
// 147497011293879, 629111338425737, 126244063282967 and 1007550896602289 (July 2022). See src/world/portrait.js for what the numbers are.
// The map draws the east side up to the edge of the plots. Two photos from different places put the walls 3.1 to 3.6 m further back, behind forecourts, and the side of the sweet shop 2 m back: hence the rings.
import { BIG, DOOR, OFFICE, WINDOW, film, ground, says } from './draw.js';

const AT = [2095, -1602];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const slats = (g, x, y, w, h, col, dark, step = 6) => { (g.fillStyle = col), g.fillRect(x, y, w, h), (g.fillStyle = dark); for (let k = y + 3; k < y + h; k += step) g.fillRect(x, k, w, 1.6); };
/** Fat letters that say nothing. */
const scrawl = (g, x, y, w, h, n, fill, edge, seed) => {
  const r = dice(seed), b = w / n; (g.lineJoin = 'round');
  for (let k = 0; k < n; k++) {
    const a = x + b * k; g.beginPath(), g.moveTo(a + b * 0.1, y + h * (0.15 + 0.2 * r()));
    g.bezierCurveTo(a + b * 0.5, y - h * 0.1 * r(), a + b * 1.1, y + h * 0.1, a + b * (0.7 + 0.3 * r()), y + h * 0.5), g.bezierCurveTo(a + b * 1.2, y + h * 0.8, a + b * 0.6, y + h * 1.1, a + b * 0.2, y + h * (0.8 + 0.2 * r())), g.closePath();
    (g.strokeStyle = edge), (g.lineWidth = h * 0.12), g.stroke(), (g.fillStyle = fill), g.fill(), (g.lineWidth = h * 0.05), g.beginPath(), g.arc(a + b * 0.55, y + h * (0.4 + 0.2 * r()), h * 0.1, 0, 5), g.stroke();
  }
};
const squiggle = (g, x, y, w, h, col, seed) => { const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = 2), g.beginPath(), g.moveTo(x, y + h * r()); for (let k = 1; k < 14; k++) g.lineTo(x + (w * k) / 13, y + h * r()); g.stroke(); };
const glass = (g, x, y, w, h, a, b) => { const f = g.createLinearGradient(x, y, x + w * 0.5, y + h); f.addColorStop(0, a), f.addColorStop(1, b), (g.fillStyle = f), g.fillRect(x, y, w, h); };

// ---- the taverna behind its stone wall
const PINK = 0xc9aea1, POST = 0xc4a99c, IRON = 0x2b2c2b, RED = 0x7c2029;
function stones(g, w, h) {
  ground(g, w, h, '#b99a6b'); const r = dice(5);
  for (let y = 0; y < h; y += h / 6) for (let x = -10 * r(); x < w;) { const a = 14 + 26 * r(); (g.fillStyle = ['#cfa76c', '#d9bb86', '#b88a52', '#c9ae83', '#a87f50'][Math.floor(r() * 5)]), g.beginPath(), g.ellipse(x + a / 2, y + h / 12 + 2 * r(), a / 2 - 1, h / 13, 0.12 * (r() - 0.5), 0, 7), g.fill(), (x += a); }
}
const veil = (g, w, h) => { ground(g, w, h, '#23282a'); const r = dice(9); for (let k = 0; k < 9; k++) (g.fillStyle = `rgba(165,178,182,${0.05 + 0.1 * r()})`), g.beginPath(), g.moveTo(w * r(), 0), g.lineTo(w * r(), h), g.lineTo(w * r(), h), g.fill(); };
function gate(g, w, h) {
  ground(g, w, h, '#17191a'); glass(g, w * 0.45, h * 0.35, w * 0.5, h * 0.65, '#2c2a27', '#121212');
  (g.fillStyle = '#4c5a49'), g.fillRect(0, h * 0.62, w * 0.42, h * 0.38), (g.strokeStyle = '#5f6d5c'), (g.lineWidth = 3), g.strokeRect(2, h * 0.3, w * 0.4, h * 0.7);
  for (let k = 0; k < 4; k++) g.beginPath(), g.arc(w * 0.21, h * (0.36 + 0.07 * k), w * 0.1, 0, 5), g.stroke();
  g.strokeStyle = '#767b78'; for (let k = 0; k < 5; k++) g.beginPath(), g.arc(w * (0.14 + 0.18 * k), h * 0.16, w * 0.08, 0, 6), g.stroke(); g.beginPath(), g.arc(w / 2, h * 0.36, w * 0.52, Math.PI * 1.1, Math.PI * 1.9), g.stroke();
}
const mill = (g, w, h) => { ground(g, w, h, '#6f3f34'); (g.strokeStyle = '#e8d9cc'), (g.lineWidth = 3); for (let k = 0; k < 6; k++) g.beginPath(), g.arc(w / 2 + w * 0.12 * Math.cos(k * 1.047), h * 0.35 + w * 0.12 * Math.sin(k * 1.047), w * 0.09, 0, 7), g.stroke(); says(g, 'μυλόλιθος', w / 2, h * 0.78, w * 0.9, 'brush', h * 0.2, '#efe2d6'); };
const flowers = (g, w, h) => { ground(g, w, h, '#235c43'); const r = dice(3); for (let k = 0; k < 70; k++) (g.fillStyle = ['#4d7a35', '#3d6a2d', '#d8442f', '#e8c22c', '#c23a63'][Math.floor(r() * 5)]), g.beginPath(), g.arc(w * r(), h * 0.55 * r(), 3.5, 0, 7), g.fill(); };
const shutterWin = (u, a) => [['T', u, u + 0.4, 5.75, 7.15, 0, 0.07, RED], ['T', u + a - 0.4, u + a, 5.75, 7.15, 0, 0.07, RED]];
const taverna = {
  name: 'panormou-alfeiou taverna', at: AT, seed: 27669, levels: 2, gf: 5, fh: 3.8, back: 0, first: 9, paint: PINK, slab: [0.18, 0xc7a898],
  ring: [[18.9, 20, 2], [12.35, 17.7, 1], [15.95, 7.4, 2], [22.5, 9.7, 2]],
  frames: { T: { wall: 1 }, L: { wall: 2 }, B: { wall: 0 }, F: { wall: 1, from: [-1.64, 4.1], to: [13.4, 4.1] }, G: { wall: 1, from: [-1.64, 0], to: [-1.64, 4.1] } },
  storeys: { 0: [[6.94, 'blind']], 1: [[10.91, 'blind']], 2: [[6.94, 'blind']], 3: [[10.91, 'blind']] },
  plain: [['T', 0, null, -0.8, 5, 0, 0x8d7466], ['L', 0, null, -0.8, 5, 0, PINK], ['B', 0, null, -0.8, 5, 0, PINK]],
  panes: [],
  boxes: [
    ...shutterWin(1.9, 1.25), ...shutterWin(7.55, 1.35), ['T', 4.9, 5.3, 5.25, 7.25, 0, 0.07, RED], ['T', 5.95, 6.35, 5.25, 7.25, 0, 0.07, RED],
    ['T', 2.2, 9, 5.06, 5.22, 0, 0.8, 0xc7a898], ['T', 3.6, 7.6, 7.75, 7.9, 0, 0.6, 0xc7a898],
    ['T', 0.2, 10.7, 10.6, 10.72, -5, 0.1, 0x8a807a], ...[0.2, 3.6, 7.1, 10.6].map((u) => ['T', u, u + 0.08, 8.8, 10.6, -0.2, -0.12, 0xb9b4ae]),
    ['T', -1.5, 13.2, -0.6, 0.88, 0, 3.7, 0x9a8577],
    ['F', 0, 7.05, -0.8, 1.98, -0.32, 0, POST], ['F', 8.15, 15.04, -0.8, 1.98, -0.32, 0, POST], ['F', 0, 7.05, 1.98, 2.1, -0.34, 0.06, POST], ['F', 8.15, 15.04, 1.98, 2.1, -0.34, 0.06, POST],
    ...[[0, 0.55], [2.95, 3.6], [6.4, 7.05], [8.15, 8.8], [11.5, 12.1], [14.4, 15.04]].flatMap(([a, z]) => [['F', a, z, -0.8, 3.3, -0.4, 0.1, POST], ['F', a - 0.06, z + 0.06, 3.3, 3.45, -0.46, 0.16, 0xb98f80], ['F', a + 0.1, z - 0.1, 3.45, 3.62, -0.3, 0, 0x7a3026]]),
    ['F', 6.8, 8.4, -0.6, 0.25, 0.1, 1.15, 0xa79c92], ['F', 6.8, 8.4, -0.6, 0.55, 0.1, 0.75, 0xa79c92], ['F', 7.05, 8.15, -0.6, 0.85, -0.3, 0.4, 0xa79c92],
    ['G', 0, 3.7, -0.8, 2.1, -0.3, 0, POST],
  ],
  rails: [['T', 2.2, 9, 5.22, 0.8, 0.76, 'bars', IRON], ['T', 0.2, 10.7, 8.8, 0.95, -0.1, 'bars', 0x6d6a66], ['F', 0.55, 2.95, 2.1, 1.05, -0.1, 'bars', IRON], ['F', 3.6, 6.4, 2.1, 1.05, -0.1, 'bars', IRON], ['F', 8.8, 11.5, 2.1, 1.05, -0.1, 'bars', IRON], ['F', 12.1, 14.4, 2.1, 1.05, -0.1, 'bars', IRON], ['T', 9.7, 12.9, -0.05, 0.95, 6.2, 'bars', 0x2f4a3c]],
  cloths: [['T', -1.6, 13.3, 4.95, 4.5, 0.6, 0x857a74]],
  boards: [
    ...[[0.6, 2.9], [3.65, 6.35], [8.85, 11.45], [12.15, 14.35]].flatMap(([a, z]) => [['F', a, z, 0.95, 1.94, 0.03, 'stones'], ['F', a, z, 2.1, 4.35, -0.25, 'veil'], ['F', a + 0.3, z - 0.3, 2.1, 2.42, 0.08, 'flowers']]),
    ['T', 2.28, 2.77, 5.75, 7.12, 0.04, 'pane'], ['T', 5.28, 5.97, 5.25, 7.22, 0.04, 'pane'], ['T', 7.93, 8.52, 5.75, 7.12, 0.04, 'pane'],
    ['F', 7.07, 8.13, 0.85, 3.6, -0.2, 'gate'], ['F', 6.48, 6.97, 2.4, 2.95, 0.12, 'mill'], ['T', 0.4, 10.6, 9, 10.5, -0.25, 'veil'], ['G', 0.1, 3.6, 2.1, 4.35, -0.1, 'veil'],
  ],
  pictures: { pane: [50, 110, (g, w, h) => { ground(g, w, h, '#7c2029'), glass(g, 5, 5, w - 10, h - 10, '#59656a', '#1d2224'), (g.fillStyle = '#7c2029'), g.fillRect(w / 2 - 2, 0, 4, h), g.fillRect(0, h * 0.4, w, 4); }], stones: [270, 100, stones], veil: [160, 100, veil], gate: [110, 280, gate], mill: [90, 100, mill], flowers: [200, 32, flowers] },
  glows: [['F', 7.6, 0.8, 2.6, 1.6, 1.8, 1]],
  street: [['orange', 'T', 5.1, 5.1, 0.45], ['orange', 'T', 7.6, 5.1, 0.45], ['mulberry', 'T', 9.1, 5.8, 0.7]],
};

// ---- the cream block with its shutters down
const CREAM = 0xe9dcb6, PALE = 0xf0ead8;
const floorsUp = [5.9, 9.1, 12.3], cool = (u, y) => ['C', u, u + 0.85, y, y + 0.6, 0, 0.36, 0xdad8d0];
const shut = (g, w, h) => { slats(g, 0, 0, w, h, '#cdc4a8', '#958d76'); (g.fillStyle = '#b7ae93'), g.fillRect(0, h - 5, w, 5); };
function green(g, w, h) { slats(g, 0, 0, w, h, '#8d3158', '#6b2443'); const r = dice(8); for (let k = 0; k < 24; k++) (g.fillStyle = ['#d9b7c4', '#57305d', '#b65f86'][k % 3]), g.beginPath(), g.arc(w * r(), h * r(), 5 + 12 * r(), 0, 7), g.fill(); scrawl(g, w * 0.13, h * 0.24, w * 0.72, h * 0.54, 6, '#6fbf6a', '#1f4a30', 21); squiggle(g, 6, 3, w * 0.4, 12, '#3a3a3a', 4); }
function teal(g, w, h) { slats(g, 0, 0, w, h, '#cfc7ac', '#978f78'); scrawl(g, w * 0.04, h * 0.2, w * 0.9, h * 0.44, 4, '#39a59b', '#1c3f43', 33), scrawl(g, w * 0.3, h * 0.36, w * 0.5, h * 0.22, 3, '#dd8a3e', '#1c3f43', 14); squiggle(g, w * 0.1, h * 0.05, w * 0.7, h * 0.1, '#333333', 6); }
const cream = {
  name: 'panormou-alfeiou cream', at: AT, seed: 27675, levels: 6, gf: 5.9, fh: 3.2, back: 0, first: 9, paint: CREAM, slab: [0.2, PALE],
  ring: [[16.3, 5.3, 1], [21.1, -6.5, 0], [28.1, -3.3, 2], [25, 3.7, 2], [26.8, 4.5, 2], [24.7, 8.3, 2]],
  frames: { C: { wall: 0 }, R: { wall: 5 } },
  storeys: { 0: [[12.74, 'blind']], 5: [[8.92, 'blind']] },
  plain: [['C', 0, null, -0.8, 5.9, 0, CREAM], ['R', 0, null, -0.8, 5.9, 0, PALE]],
  panes: [
    ...floorsUp.flatMap((y, k) => [['C', 0.7, 5.8, y + 0.95, y + 2.6, 0.04, BIG, OFFICE, 4, k + 1], ['C', 7.1, 12, y + 0.95, y + 2.6, 0.04, BIG, OFFICE, 4, k + 1]]),
    ...[15.5, 18.7].flatMap((y, k) => [['C', 0.9, 5.4, y + 0.15, y + 2.5, 0.04, WINDOW, 0, 3, k + 4], ['C', 7.3, 11.8, y + 0.15, y + 2.5, 0.04, WINDOW, 0, 3, k + 4]]),
  ],
  boxes: [
    ['C', 0, 12.74, -0.6, 0.05, 0, 3.2, 0xb5ada0], ['C', 6.38, 6.6, 0, 15.3, 0, 0.12, PALE], ['C', 12.4, 12.74, -0.6, 21.9, 0, 0.14, PALE], ['C', 0, 0.35, -0.6, 21.9, 0, 0.14, PALE],
    ...floorsUp.flatMap((y) => [['C', 0.5, 6, y + 0.8, y + 0.93, 0, 0.22, PALE], ['C', 6.9, 12.2, y + 0.8, y + 0.93, 0, 0.22, PALE]]),
    ['C', 0.6, 6.25, 5.2, 5.42, 0, 0.32, PALE], ['C', 6.8, 12.35, 5.2, 5.42, 0, 0.32, PALE], ['C', 0.7, 6.2, 3.24, 3.42, 0, 0.18, PALE],
    ...[15.5, 18.7].flatMap((y) => [['C', 0, 12.74, y - 0.25, y + 0.05, 0, 2.2, PALE], ['C', 0.1, 5.8, y + 0.05, y + 0.65, 1.95, 2.3, CREAM], ['C', 6.9, 12.64, y + 0.05, y + 0.65, 1.95, 2.3, CREAM]]), ['C', 0, 12.74, 21.6, 22.3, 0, 2.2, PALE],
    cool(7.2, 2.95), cool(3.9, 6), cool(8, 6), cool(10.7, 6.05), cool(1.4, 9.2), cool(8, 9.4), cool(9.2, 9.4), cool(1.2, 12.6), cool(8.1, 12.6), cool(10.4, 12.7),
  ],
  rails: [['C', 0.1, 12.64, 15.55, 1, 2.12, 'bars', 0x5c5a55], ['C', 0.1, 12.64, 18.75, 1, 2.12, 'bars', 0x5c5a55], ['C', 1.4, 7.9, -0.05, 0.95, 5.7, 'bars', 0x2f4a3c]],
  boards: [['C', 0.8, 6.1, 3.45, 5.18, 0.05, 'shut'], ['C', 7, 12.2, 3.45, 5.18, 0.05, 'shut'], ['C', 0.9, 6, 1.4, 3.2, 0.05, 'green'], ['C', 8.2, 11.6, 0.06, 3.2, 0.05, 'teal']],
  pictures: { shut: [260, 86, shut], green: [360, 127, green], teal: [290, 268, teal] },
  street: [['clear', 'C', 4.8, 7.1, 2.5, 'tree'], ['mulberry', 'C', 4.9, 5.1, 0.95], ['mulberry', 'C', 14, 5.4, 0.5]],
};

// ---- the grey tower with the hair salon
const GREY = 0xb4bcc0, SLATE = 0x5f666c;
function salon(g, w, h) {
  glass(g, 0, 0, w, h, '#262b2e', '#0e1012'); (g.fillStyle = 'rgba(220,225,225,.3)'); for (let x = 6; x < w; x += 9) g.fillRect(x, h * 0.26, 1, h * 0.3);
  (g.fillStyle = '#ffe9c4'); for (let k = 0; k < 12; k++) g.fillRect(w * (0.08 + 0.073 * k), h * (0.6 + 0.02 * (k % 3)), 12, 2);
  (g.fillStyle = '#0a0b0c'), g.fillRect(0, h * 0.24, w, 4), g.fillRect(w * 0.5, 0, 3, h);
  says(g, 'PANOURGIAS', w * 0.52, h * 0.42, w * 0.4, 'plain', h * 0.095, '#f4f4f2', 600); const r = dice(12);
  for (let k = 0; k < 420; k++) { const x = w * r(); (g.strokeStyle = ['#7f9a45', '#5d7c33', '#a3b566'][k % 3]), (g.lineWidth = 1.5), g.beginPath(), g.moveTo(x, h), g.lineTo(x + 8 * (r() - 0.5), h * (0.83 + 0.07 * r())), g.stroke(); }
}
function care(g, w, h) {
  glass(g, 0, 0, w, h, '#2a2f31', '#111314'); (g.fillStyle = '#5b2b28'), g.fillRect(w * 0.12, h * 0.55, w * 0.34, h * 0.3), (g.fillStyle = '#d9cdb7'); for (let k = 0; k < 4; k++) g.fillRect(w * 0.55, h * (0.5 + 0.09 * k), w * 0.33, 3);
  (g.fillStyle = '#08090a'), g.fillRect(0, h * 0.3, w, 5), g.fillRect(w * 0.49, h * 0.3, 5, h), g.fillRect(0, 0, 5, h), g.fillRect(w - 5, 0, 5, h), says(g, 'SelfCare', w * 0.5, h * 0.38, w * 0.75, 'plain', h * 0.065, '#f4f4f2', 600);
}
function blue(g, w, h) {
  ground(g, w, h, '#36424d'); (g.fillStyle = '#15181b'), g.fillRect(0, h * 0.04, w, h * 0.17); squiggle(g, w * 0.25, h * 0.09, w * 0.5, h * 0.06, '#c39a45', 7), squiggle(g, w * 0.25, h * 0.09, w * 0.5, h * 0.06, '#c39a45', 19);
  for (let k = 0; k < 4; k++) glass(g, w * (0.05 + 0.235 * k), h * 0.29, w * 0.19, h * 0.42, '#46525a', '#15191c'), (g.strokeStyle = '#232c34'), (g.lineWidth = 2), g.strokeRect(w * (0.05 + 0.235 * k), h * 0.76, w * 0.19, h * 0.18);
}
const tower = {
  name: 'panormou-alfeiou salon', at: AT, seed: 27670, levels: 8, gf: 5.7, fh: 3.05, back: 0, first: 1, sun: true, paint: 0xdedbd2, slab: [0.28, 0xe4e2da],
  flats: { rail: 'glass', iron: 0xa9b6ba, cloth: 0xd8d4c8, stripes: false },
  ring: [[21.1, -6.5, 1], [27.15, -20.3, 0], [34.6, -16.4, 2], [28.1, -3.3, 0]],
  frames: { N: { wall: 0 } },
  storeys: { 0: [[0.4, 'blind'], [7.6, 'flats'], [14.7, 'flats'], [15.07, 'blind']] },
  plain: [['N', 0, null, -0.8, 5.7, 0, 0x1b1d1f]],
  panes: [['N', 3, 4.1, 0.05, 2.5, 0.05, DOOR]],
  boxes: [
    ['N', 0, 15.07, -0.6, 0.05, 0, 3.2, 0x9c9a95], ['N', 2.35, 2.95, -0.6, 5.3, 0, 0.35, SLATE], ['N', 13.75, 14.7, -0.6, 5.3, 0, 0.8, SLATE], ['N', 14.7, 15.07, -0.6, 5.3, 0, 0.1, PALE], ['N', 6.7, 7.8, -0.6, 5.3, 0, 0.12, 0x121314],
    ['N', 0.4, 14.9, 5.28, 5.68, 0, 2, GREY], ['N', 2.3, 2.95, 5.68, 12.05, 1.5, 1.95, 0xcfd5d7], ['N', 14.1, 14.75, 5.68, 12.05, 1.5, 1.95, 0xcfd5d7], ['N', 2.3, 14.75, 11.5, 12.05, 1.5, 1.97, 0xcfd5d7],
    ['N', 7.8, 13.7, 1.35, 1.75, 0, 0.55, 0xc4c8c6], ['N', 13.9, 14.05, -0.5, 1, 0.8, 3.1, 0xa7b3bb],
  ],
  rails: [['N', 0.9, 3.2, -0.05, 0.95, 5.7, 'bars', 0x2f4a3c]],
  boards: [['N', 7.85, 13.7, 1.75, 5.1, 0.06, 'salon', 0.25], ['N', 4.3, 6.65, 0.06, 5.1, 0.06, 'care', 0.25], ['N', 0.05, 2.3, 0.06, 4.2, 0.06, 'blue', 0.08], ['N', 3, 4.1, 2.6, 4.9, 0.05, 'louvre']],
  pictures: { salon: [480, 274, salon], care: [200, 420, care], blue: [140, 250, blue], louvre: [70, 140, (g, w, h) => slats(g, 0, 0, w, h, '#8f9392', '#55595a')] },
  glows: [['N', 10.8, 1.2, 4.4, 2.6, 2.4, 1.2]],
  street: [['clear', 'N', 1.1, 7, 2.5, 'tree'], ['clear', 'N', 10.6, 7, 2.5, 'tree'], ['mulberry', 'N', 4.4, 5.1, 0.9]],
};

// ---- the sweet shop on the corner
const WHITE = 0xe6e4dd, STEEL = 0x71767a;
const van = (g, x, y, a, col) => { (g.fillStyle = col), g.beginPath(), g.roundRect(x, y, a, a * 0.36, a * 0.07), g.fill(), g.fillRect(x + a * 0.8, y + a * 0.14, a * 0.28, a * 0.22); for (const k of [0.22, 0.86]) g.beginPath(), g.arc(x + a * k, y + a * 0.38, a * 0.08, 0, 7), g.fill(); };
function truck(g, w, h) {
  glass(g, 0, 0, w, h, '#3b3f42', '#1a1b1d'); (g.fillStyle = '#151618'), g.beginPath(), g.roundRect(w * 0.06, h * 0.2, w * 0.92, h * 0.74, 22), g.fill();
  glass(g, w * 0.26, h * 0.27, w * 0.6, h * 0.36, '#6a5139', '#2d2520'); const r = dice(6); for (let k = 0; k < 30; k++) (g.fillStyle = ['#f0e8da', '#c8402f', '#e2b13b', '#8a5a38'][k % 4]), g.fillRect(w * (0.28 + 0.54 * r()), h * (0.36 + 0.09 * (k % 3)), 13, 11);
  (g.fillStyle = '#2b2d30'), g.beginPath(), g.moveTo(w * 0.24, h * 0.27), g.lineTo(w * 0.88, h * 0.27), g.lineTo(w * 0.93, h * 0.12), g.lineTo(w * 0.19, h * 0.12), g.fill();
  (g.fillStyle = '#e9b92c'), g.fillRect(w * 0.22, h * 0.63, w * 0.68, h * 0.075); (g.fillStyle = '#d3392f'), g.beginPath(), g.arc(w * 0.9, h * 0.82, h * 0.05, 0, 7), g.fill(), (g.fillStyle = '#f3efe6'), g.beginPath(), g.arc(w * 0.9, h * 0.82, h * 0.025, 0, 7), g.fill();
}
function neon(g, w, h) {
  ground(g, w, h, '#1c1d20'); van(g, w * 0.42, h * 0.06, w * 0.3, '#08090a'); (g.shadowColor = '#ff3d8e'), (g.shadowBlur = 10), (g.strokeStyle = '#ff6aa6'), (g.lineWidth = 4), (g.lineJoin = 'round');
  g.beginPath(), g.moveTo(w * 0.07, h * 0.3), g.lineTo(w * 0.17, h * 0.26), g.lineTo(w * 0.27, h * 0.56), g.lineTo(w * 0.22, h * 0.6), g.closePath(), g.stroke(); for (let k = 1; k < 4; k++) g.beginPath(), g.moveTo(w * (0.07 + 0.037 * k), h * (0.3 + 0.075 * k)), g.lineTo(w * (0.17 + 0.025 * k), h * (0.26 + 0.075 * k)), g.stroke();
  for (const [x, y] of [[0.25, 0.68], [0.3, 0.75], [0.23, 0.77]]) g.beginPath(), g.arc(w * x, h * y, 5, 0, 7), g.stroke(); (g.shadowBlur = 0);
  (g.strokeStyle = '#eceae4'), (g.lineWidth = 4), g.strokeRect(w * 0.45, h * 0.42, w * 0.46, h * 0.38), g.beginPath(), g.moveTo(w * 0.55, h * 0.8), g.lineTo(w * 0.52, h * 0.88), g.lineTo(w * 0.62, h * 0.8), g.stroke();
  ['PLEASE', 'BE GENTLE', 'AND PICK', 'YOUR', 'FAVORITE', 'BOX!'].forEach((t, k) => says(g, t, w * 0.72, h * (0.47 + 0.055 * k), w * 0.3, 'plain', h * 0.045, '#f0c22f')); (g.fillStyle = '#f0c22f'), g.fillRect(w * 0.47, h * 0.67, w * 0.1, h * 0.08);
}
function rack(g, w, h) {
  glass(g, 0, 0, w, h, '#4a4d4e', '#1d1e20'); const r = dice(15); for (let k = 0; k < 22; k++) (g.fillStyle = ['#7fa6b8', '#c8614a', '#e6dfd0', '#3f6b58', '#d9a53b'][k % 5]), g.beginPath(), g.moveTo(w * (0.08 + 0.04 * k), h * 0.48), g.lineTo(w * (0.115 + 0.04 * k), h * 0.48), g.lineTo(w * (0.125 + 0.04 * k), h * (0.72 + 0.16 * r())), g.lineTo(w * (0.07 + 0.04 * k), h * 0.86), g.fill();
  (g.fillStyle = '#e9ecec'), g.beginPath(), g.arc(w * 0.27, h * 0.34, h * 0.13, 0, 7), g.fill(), (g.strokeStyle = '#3f9fb4'), (g.lineWidth = 7), g.beginPath(), g.arc(w * 0.27, h * 0.34, h * 0.095, 0, 7), g.stroke(), (g.fillStyle = '#d3483f'), g.fillRect(w * 0.23, h * 0.32, w * 0.08, h * 0.05);
  (g.fillStyle = '#a9adae'); for (const x of [0, 0.62, 0.985]) g.fillRect(w * x, 0, 6, h); g.fillRect(0, 0, w, 6);
}
function lobby(g, w, h) { ground(g, w, h, '#7b8185'); glass(g, w * 0.07, h * 0.03, w * 0.86, h * 0.35, '#8b8f8a', '#34393a'); (g.fillStyle = '#c3c6c6'), g.fillRect(0, h * 0.4, w, h * 0.05); glass(g, w * 0.3, h * 0.48, w * 0.5, h * 0.52, '#9da19f', '#5b6062'); (g.fillStyle = '#353a3c'); for (const x of [0.36, 0.57]) for (const y of [0.54, 0.68]) g.fillRect(w * x, h * y, w * 0.16, h * 0.1); }
const upright = (g, w, h) => { ground(g, w, h, '#efede6'); g.save(), g.translate(w / 2, h * 0.62), g.rotate(-Math.PI / 2), says(g, "JERRY'S", 0, 0, h * 0.5, 'slab', w * 0.62, '#202124'), g.restore(); for (let k = 0; k < 5; k++) says(g, ['THE', 'SWEET', 'FOOD', 'TRUCK', '·'][k], w / 2, h * (0.05 + 0.055 * k), w * 0.8, 'plain', w * 0.3, '#202124'); };
function happy(g, w, h) { ground(g, w, h, '#c6c3bb'); [["JERRY'S", 0.13, 0.2], ['MAKES ME', 0.38, 0.14], ['HAPPY', 0.6, 0.22]].forEach(([t, y, s]) => says(g, t, w / 2, h * y, w * 0.94, 'slab', h * s, '#26272a')); (g.fillStyle = '#e2b13b'), g.fillRect(w * 0.12, h * 0.75, w * 0.76, 3), (g.fillStyle = '#c8322c'), g.beginPath(), g.arc(w * 0.5, h * 0.86, h * 0.07, 0, 7), g.fill(); }
function porch(g, w, h) { glass(g, 0, 0, w, h, '#4b4e50', '#17181a'); (g.fillStyle = '#121315'), g.beginPath(), g.roundRect(w * 0.12, h * 0.3, w * 0.76, h * 0.62, 14), g.fill(); (g.fillStyle = '#c9b79a'), g.fillRect(w * 0.2, h * 0.38, w * 0.6, h * 0.17); for (let k = 0; k < 5; k++) (g.fillStyle = k % 2 ? '#c8402f' : '#f2ead9'), g.fillRect(w * (0.22 + 0.115 * k), h * 0.43, w * 0.09, h * 0.08); (g.fillStyle = '#d3392f'), g.fillRect(w * 0.18, h * 0.72, 9, 9), g.fillRect(w * 0.76, h * 0.72, 9, 9); }
const sweet = {
  name: 'panormou-alfeiou sweet', at: AT, seed: 19390, levels: 6, gf: 4.8, fh: 3, back: 1, first: 1, sun: true, paint: 0xd9d6cd, slab: [0.24, 0xdedcd4],
  flats: { rail: 'bars', iron: 0xd2d2cd, cloth: 0x2b4c80, stripes: false },
  ring: [[-14, -9.8, 1], [-23.8, -12.05, 0], [-20.7, -27, 2], [-18.9, -27, 0], [-8.3, -23.8, 1]],
  frames: { S: { wall: 0 }, P: { wall: 4 } },
  storeys: { 0: [[1.4, 'blind'], [9.8, 'flats'], [10.05, 'blind']], 4: [[0.25, 'blind'], [7.6, 'flats'], [14.8, 'flats'], [15.12, 'blind']] },
  plain: [['S', 0, null, -0.8, 4.8, 0, WHITE], ['P', 0, 7.7, -0.8, 4.8, 0, WHITE], ['P', 7.7, null, -0.8, 4.8, 0, STEEL]],
  panes: [],
  boxes: [
    ['P', 0, 7.6, 4.15, 4.72, 0, 0.7, 0x1f2228], ['S', 7, 10.05, 4.25, 4.72, 0, 0.7, 0x1f2228], ['P', 14.2, 15.1, -0.8, 4.6, 0, 0.16, 0x5f6468], ['P', 7.6, 7.95, -0.8, 4.6, 0, 0.14, 0x5f6468], ['P', 10.35, 10.6, -0.8, 4.6, 0, 0.14, 0x9ea2a4], ['P', 7.95, 10.35, 2.45, 2.6, 0, 0.5, 0xb5b8b8],
    ['S', 2, 3.2, 3.5, 4.6, 0, 0.5, 0xbfbcb2], ['S', 5.4, 6.2, -0.5, 2, 0, 0.05, 0xc4c3bd], ['S', 7.05, 7.4, -0.5, 3.4, 0, 0.12, 0xefede6],
  ],
  cloths: [['P', 0.5, 7.4, 10.65, 2, 1.6, 0x27477c], ['P', 7.8, 14.6, 10.65, 2, 1.6, 0x2b4d84], ['P', 0.5, 7.4, 13.65, 2, 1.6, 0x27477c], ['P', 7.8, 14.6, 13.65, 2, 1.5, 0x2b4d84], ['P', 7.8, 14.6, 16.65, 1.7, 0.8, 0x4c6f9c], ['S', 1.8, 9.5, 7.65, 1.9, 1.3, 0x2f5a44], ['S', 1.8, 9.5, 10.65, 1.7, 1, 0x3b5f86], ['S', 1.8, 9.5, 13.65, 1.6, 0.7, 0x6b8fb2]],
  boards: [
    ['P', 0.4, 4, 0.02, 3.25, 0.05, 'truck', 0.45], ['P', 4.05, 4.55, 0.02, 3.25, 0.08, 'upright', 0.12], ['P', 4.6, 7.45, 0.02, 3.95, 0.05, 'neon', 0.5], ['P', 0.15, 4.5, 3.4, 4.05, 0.05, 'words', 0.25], ['P', 2.4, 5.2, 4.27, 4.6, 0.73, 'small', 0.2],
    ['P', 7.97, 10.33, 0.02, 4.55, 0.05, 'lobby', 0.05], ['P', 10.62, 14.18, 0.02, 3.6, 0.05, 'rack', 0.4], ['P', 10.62, 14.18, 3.65, 4.6, 0.05, 'dim'],
    ['S', 2.5, 3.95, 0.95, 2.55, 0.05, 'happy'], ['S', 4.35, 4.95, 2.4, 3, 0.05, 'disc'], ['S', 7.55, 9.65, 0.02, 3.2, 0.05, 'porch', 0.4], ['S', 7.7, 9.6, 3.35, 4.15, 0.05, 'van'], ['S', 7.4, 9.8, 4.33, 4.63, 0.73, 'small', 0.2],
  ],
  pictures: {
    truck: [340, 305, truck], upright: [54, 320, upright], neon: [280, 380, neon], lobby: [180, 340, lobby], rack: [290, 292, rack], happy: [145, 160, happy], disc: [80, 80, (g, w, h) => { ground(g, w, h, '#c6c3bb'); (g.fillStyle = '#26272a'), g.beginPath(), g.arc(40, 40, 39, 0, 7), g.fill(), (g.fillStyle = '#f1efe8'), g.beginPath(), g.arc(40, 40, 33, 0, 7), g.fill(), says(g, "JERRY'S", 40, 41, 56, 'slab', 17, '#202124'); }], porch: [180, 280, porch], dim: [90, 30, (g, w, h) => glass(g, 0, 0, w, h, '#555a5b', '#2c3031')],
    words: [480, 72, (g, w, h) => { ground(g, w, h, '#efede6'); says(g, 'THE SWEET FOODTRUCK', w / 2, h * 0.52, w * 0.94, 'slab', h * 0.55, '#202124'); }], small: [240, 32, (g, w, h) => { ground(g, w, h, '#1f2228'); says(g, 'THE SWEET FOODTRUCK', w / 2, h * 0.54, w * 0.9, 'slab', h * 0.6, '#e8e6e0'); }],
    van: [170, 72, (g, w, h) => { ground(g, w, h, '#efede6'); van(g, w * 0.28, h * 0.06, w * 0.38, '#1d1f22'); says(g, 'THE SWEET FOODTRUCK', w / 2, h * 0.84, w * 0.9, 'slab', h * 0.2, '#202124'); }],
  },
  glows: [['P', 2.2, 1.3, 3.2, 3, 2.2, 1.2], ['S', 8.6, 1.2, 3, 2, 2, 1], ['P', 12.4, 1.2, 3, 2.6, 2, 1]],
  street: [['plane', 'P', 3.6, 5.7, 0.8], ['mulberry', 'P', 9.2, 5.7, 0.95], ['mulberry', 'P', 14.4, 5.7, 1.05], ['bollard', 'S', 9.4, 3], ['bollard', 'S', 10.7, 3]],
};

// ---- the closed café: a glass hall that stands 5 m out from the house, on the pavement
const posts = [-0.15, 1.1, 3.4, 5.7, 7.85, 10, 12.2];
const copper = (g, w, h) => { ground(g, w, h, '#a9705a'); (g.fillStyle = 'rgba(70,35,25,.28)'); for (let x = 0; x < w; x += 4) g.fillRect(x, 0, 1, h); for (let y = 0; y < h; y += 4) g.fillRect(0, y, w, 1); };
const moet = {
  name: 'panormou-alfeiou moet', at: AT, seed: 14655, levels: 6, gf: 4.2, fh: 3.1, back: 1, first: 1, sun: true, paint: 0xc4bdb0, slab: [0.24, 0xd3cec3],
  flats: { rail: 'wall', iron: 0xd6d3ca, cloth: 0xc9c6bb, stripes: false },
  ring: [[-36.6, 6.3, 2], [-33, -5.5, 1], [-18.7, -1.3, 1], [-22.3, 10.6, 0]],
  frames: { M: { wall: 2 }, A: { wall: 1 }, W: { wall: 0 }, H: { wall: 2, from: [0, 4.8], to: [12.6, 4.8] }, E: { wall: 2, from: [12.6, 4.8], to: [12.6, 0] }, K: { wall: 2, from: [0, 0], to: [0, 4.8] } },
  storeys: { 0: [[12.34, 'blind', { worn: 0.5 }]], 1: [[0.4, 'blind'], [7.4, 'flats'], [14.5, 'flats'], [14.9, 'blind']], 2: [[0.3, 'blind'], [6.2, 'flats'], [12.1, 'flats'], [12.43, 'blind']] },
  plain: [['M', 0, null, -0.8, 4.2, 0, 0x3a3835], ['A', 0, null, -0.8, 4.2, 0, 0xb3aa9b], ['W', 0, null, -0.8, 4.2, 0, 0xa39c91, 0.6]],
  panes: [],
  boxes: [
    ['H', -0.2, 12.8, 3.98, 4.16, -4.8, 0.3, 0xb9b2a6], ['H', -0.2, 12.8, 3.05, 3.98, -0.2, 0.2, 0xa9705a], ['E', 0.2, 4.7, 3.05, 3.98, -0.2, 0.2, 0xa9705a], ['K', 0, 4.6, 3.05, 3.98, -0.2, 0.2, 0xa9705a], ['H', -0.2, 12.8, 2.92, 3.05, -0.2, 0.26, 0xc9c4ba],
    ...posts.map((u) => ['H', u, u + 0.25, -0.8, 3, -0.2, 0.04, 0x1d1c1b]), ['H', -0.1, 12.4, -0.8, 0.1, -0.25, 0.02, 0x8f8a80], ['H', 10.25, 12.2, 0.85, 0.93, -0.1, 0.03, 0x1d1c1b], ['E', 0, 4.8, -0.8, 0.1, -0.25, 0.02, 0x8f8a80], ['E', 2.2, 2.4, 0.1, 3, -0.2, 0.04, 0x1d1c1b], ['K', 0, 4.8, -0.8, 0.1, -0.25, 0.02, 0x8f8a80],
  ],
  rails: [['H', -0.1, 12.7, 4.16, 0.85, 0, 'bars', 0x2c2b29]],
  boards: [
    ...posts.slice(0, -1).map((u, k) => ['H', u + 0.25, posts[k + 1], 0.1, 2.95, -0.05, k === 4 ? 'doors' : k === 3 ? 'poster' : 'milk']), ['E', 0.05, 2.2, 0.1, 2.95, -0.05, 'milk'], ['E', 2.4, 4.75, 0.1, 2.95, -0.05, 'milk'], ['K', 0.05, 2.4, 0.1, 2.95, -0.05, 'milk'], ['K', 2.4, 4.75, 0.1, 2.95, -0.05, 'milk'],
    ['H', -0.15, 6.3, 3.08, 3.95, 0.23, 'copper'], ['H', 6.3, 12.75, 3.08, 3.95, 0.23, 'cafe'], ['W', 0.9, 5.2, 0.7, 2.6, 0.05, 'tags'],
  ],
  pictures: {
    milk: [110, 140, film(2, '#a3b0a8')], copper: [320, 44, copper],
    poster: [130, 170, (g, w, h) => { film(2, '#a3b0a8')(g, w, h); (g.fillStyle = '#8c2348'), g.fillRect(w * 0.26, h * 0.56, w * 0.18, h * 0.2), (g.fillStyle = '#7fb6b8'), g.beginPath(), g.arc(w * 0.35, h * 0.65, w * 0.06, 0, 7), g.fill(), (g.fillStyle = '#c9cf9a'), g.fillRect(w * 0.1, h * 0.57, w * 0.14, h * 0.11); }],
    doors: [130, 170, (g, w, h) => { film(2, '#a3b0a8')(g, w, h); (g.fillStyle = '#26282a'), g.fillRect(w * 0.45, h * 0.3, 12, 14), g.fillRect(w * 0.38, h * 0.56, 13, 14), (g.fillStyle = '#c9a75a'), g.fillRect(w * 0.42, h * 0.68, 6, 6), g.fillRect(w * 0.55, h * 0.68, 6, 6), (g.fillStyle = '#e8e6e0'), g.fillRect(w * 0.16, h * 0.57, 11, 12); }],
    cafe: [640, 88, (g, w, h) => { copper(g, w, h); says(g, 'MOET CAFE', w * 0.57 + 2, h * 0.53 + 2, w * 0.58, 'plain', h * 0.66, '#4c2c1f', 800), says(g, 'MOET CAFE', w * 0.57, h * 0.53, w * 0.58, 'plain', h * 0.66, '#c9a04a', 800); }],
    tags: [340, 150, (g, w, h) => { ground(g, w, h, '#a39c91'); (g.fillStyle = '#3d9c93'), g.beginPath(), g.ellipse(w * 0.5, h * 0.6, w * 0.46, h * 0.24, 0, 0, 7), g.fill(), scrawl(g, w * 0.18, h * 0.36, w * 0.64, h * 0.42, 5, '#c4c0b6', '#22282a', 27), squiggle(g, 6, 6, w * 0.3, h * 0.2, '#2e2e2e', 11); }],
  },
  street: [['clear', 'M', -2.2, 7.9, 2.5, 'tree'], ['clear', 'M', 7.3, 8.5, 2.5, 'tree'], ['kiosk', 'M', 0.4, 6.9, 2.8], ['plane', 'M', 6.7, 7.3, 0.95], ['plane', 'M', -3.4, 7.5, 0.95]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '26_20': { 27669: taverna, 27675: cream, 27670: tower, 19390: sweet, 14655: moet } };
