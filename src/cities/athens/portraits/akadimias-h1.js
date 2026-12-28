// Ακαδημίας at Κάνιγγος: the rounded colonnade, the palazzo beside it and the euroTRAINING slab across the street. Measured on Mapillary 841657305507116 and 1625301845019692 (December 2025) for the front on Ακαδημίας,
// and on 147926897731623, 306714914867806, 375535674554460, 403849761566273, 1121445138430789, 261493226110743 (April 2022), 1541595036225547 and 2028196697354411 (March 2022) for the rest. See src/world/portrait.js for what the numbers are.
import { BIG, CAFE, OFFICE, SHOP, SMALL, ground, plate, says } from './draw.js';

// The windows are BIG and not WINDOW, which brings a wall of its own round a small window.
const AT = [-295, -1079];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
/** Spray paint that says nothing. */
const spray = (g, x, y, w, h, seed, cols, n = 9, thick = 0.05) => {
  const r = dice(seed); g.lineJoin = g.lineCap = 'round';
  for (let k = 0; k < n; k++) {
    const a = x + (w * (k + 0.1)) / n, b = (w / n) * 0.95; (g.strokeStyle = cols[k % cols.length]), (g.lineWidth = h * thick), g.beginPath(), g.moveTo(a, y + h * r());
    for (let j = 0; j < 7; j++) g.quadraticCurveTo(a + b * r(), y + h * r(), a + b * r(), y + h * r()); g.stroke();
  }
};
const slats = (g, x, y, w, h, col, dark, step = 6) => { (g.fillStyle = col), g.fillRect(x, y, w, h), (g.fillStyle = dark); for (let k = y + 2; k < y + h; k += step) g.fillRect(x, k, w, 1.6); };
/** One facet of a picture that runs round the curve. */
const facet = (k, n, draw) => (g, w, h) => { g.save(), g.translate(-k * w, 0), draw(g, w * n, h), g.restore(); };

function pavsanias(g, w, h) {
  const Y = (y) => h - (y / 4.2) * h; ground(g, w, h, '#aaa7ab');
  (g.fillStyle = '#2a2023'), g.fillRect(w * 0.05, Y(4.1), w * 0.87, Y(2.75) - Y(4.1)), (g.fillStyle = '#8f2a30'); for (let k = 0; k < 6; k++) g.fillRect(w * 0.05, Y(4.02 - 0.21 * k), w * 0.87, h * 0.024);
  says(g, 'PAVSANIAS', w * 0.45, Y(3.35), w * 0.72, 'plain', h * 0.2, '#d0202c', 800);
  slats(g, w * 0.07, Y(2.6), w * 0.4, h * 0.62, '#8d8a8d', '#666468'), slats(g, w * 0.5, Y(2.6), w * 0.41, h * 0.62, '#858287', '#5f5d62');
  spray(g, w * 0.09, Y(1.9), w * 0.36, h * 0.38, 7, ['#1e1c20', '#26242a', '#d5d2d6'], 8, 0.07), spray(g, w * 0.52, Y(1.8), w * 0.36, h * 0.36, 23, ['#222026', '#c9c6ca'], 7, 0.07);
}
const progress = (g, w, h) => { ground(g, w, h, '#6e675d'), says(g, 'ΕΥΡΩΠΡΟΟΔΟΣ', w / 2, h * 0.34, w * 0.94, 'plain', h * 0.52, '#efece4', 800), says(g, 'ΕΚΠΑΙΔΕΥΤΙΚΟΣ ΟΜΙΛΟΣ', w / 2, h * 0.78, w * 0.8, 'plain', h * 0.3, '#e2ded4'); };
function europ(g, w, h) {
  ground(g, w, h, '#f3f0ea'), (g.fillStyle = '#e2662a'), g.beginPath(), g.moveTo(w, 0), g.lineTo(w, h), g.lineTo(w * 0.86, h), g.quadraticCurveTo(w * 0.9, h * 0.4, w * 0.8, 0), g.fill(), g.fillRect(0, 0, w * 0.13, h);
  (g.fillStyle = '#f7f3ec'), g.beginPath(), g.arc(w * 0.1, h * 0.45, h * 0.3, 0, 7), g.fill(), (g.fillStyle = '#c8322b'), g.beginPath(), g.arc(w * 0.1, h * 0.45, h * 0.17, 0, 7), g.fill();
  says(g, 'ΕΥΡΩΠΡΟΟΔΟΣ', w * 0.52, h * 0.44, w * 0.66, 'plain', h * 0.42, '#c8322b', 800), says(g, 'ΕΚΠΑΙΔΕΥΤΙΚΟΣ ΟΜΙΛΟΣ', w * 0.58, h * 0.8, w * 0.5, 'plain', h * 0.17, '#33406b');
}
function ticket(g, w, h) {
  const f = g.createLinearGradient(0, 0, w, 0); f.addColorStop(0, '#1b8ab4'), f.addColorStop(0.5, '#1776a3'), f.addColorStop(0.56, '#1c3f74'), f.addColorStop(1, '#1b3566'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  says(g, '★', w * 0.77, h * 0.2, 40, 'plain', h * 0.18, '#fff'), says(g, 'Trip365.gr', w * 0.77, h * 0.4, w * 0.36, 'plain', h * 0.15, '#fff'), says(g, 'tickethat', w * 0.76, h * 0.8, w * 0.42, 'plain', h * 0.25, '#fff', 800);
}
function optics(g, w, h) {
  const m = h / 4.9, Y = (y) => h - y * m; ground(g, w, h, '#ddd9d0');
  (g.fillStyle = '#d9c7a4'), g.fillRect(0, Y(4.75), w, m * 0.95), says(g, 'ΟΠΤΙΚΑ', w / 2, Y(4.27), w * 0.7, 'plain', m * 0.5, '#3e3d3b');
  (g.fillStyle = '#7f8a86'), g.fillRect(m * 0.85, Y(3.6), m * 1.95, m * 0.65), (g.fillStyle = '#c9c4ba'), g.fillRect(m * 0.6, Y(2.62), m * 2.5, m * 0.2);
  const f = g.createLinearGradient(0, Y(2.4), w, h); f.addColorStop(0, '#8fa39d'), f.addColorStop(1, '#55645f'), (g.fillStyle = f), g.fillRect(m * 0.8, Y(2.4), m * 2, m * 2.3);
  (g.fillStyle = '#e9e9e4'), g.fillRect(m * 1, Y(1.9), m * 0.95, m * 0.36), says(g, 'ΟΠΤΙΚΑ', m * 1.47, Y(1.72), m * 0.85, 'plain', m * 0.2, '#2a2a2a'), (g.fillStyle = '#b63036'), g.fillRect(m * 1.15, Y(1.42), m * 0.6, m * 0.18);
  (g.fillStyle = '#25a3b8'), g.beginPath(), g.arc(m * 1.2, Y(0.8), m * 0.16, 0, 7), g.fill(), (g.strokeStyle = '#c4cdc9'), (g.lineWidth = 3), g.strokeRect(m * 0.8, Y(2.4), m * 2, m * 2.3), g.beginPath(), g.moveTo(m * 2, Y(2.4)), g.lineTo(m * 2, Y(0.1)), g.stroke();
}
const sprayed = (g, w, h) => { slats(g, 0, 0, w, h, '#a3a3a0', '#7b7b79'), spray(g, w * 0.04, h * 0.32, w * 0.9, h * 0.55, 31, ['#26232a', '#2d2a30', '#5fb7a8', '#d8d6d2'], 13, 0.08), spray(g, w * 0.1, h * 0.1, w * 0.7, h * 0.13, 5, ['#4a474c'], 8, 0.012); };
const dark = (g, w, h) => { slats(g, 0, 0, w, h, '#37383a', '#232426', 5), spray(g, w * 0.1, h * 0.35, w * 0.8, h * 0.4, 12, ['#8f9290'], 6, 0.025); };
function group(g, w, h) {
  ground(g, w, h, '#e9e8e6'), (g.strokeStyle = '#3d4152'), (g.lineWidth = h * 0.09), g.beginPath(), g.ellipse(w * 0.46, h * 0.33, w * 0.27, h * 0.17, -0.2, 0.5, 5.6), g.stroke(), g.beginPath(), g.ellipse(w * 0.5, h * 0.33, w * 0.13, h * 0.1, 0.4, 2.4, 7.4), g.stroke();
  says(g, 'GROUP', w * 0.68, h * 0.58, w * 0.4, 'plain', h * 0.12, '#3d4152', 800), says(g, 'ΟΜΙΛΟΣ ΕΚΠΑΙΔΕΥΣΗΣ', w / 2, h * 0.75, w * 0.88, 'plain', h * 0.09, '#3d4152'), says(g, '& ΠΙΣΤΟΠΟΙΗΣΗΣ', w / 2, h * 0.87, w * 0.88, 'plain', h * 0.09, '#3d4152');
}
/** Logos of colleges, some of which cannot be read: those stay strokes. */
const colleges = (cols, rows, first) => (g, w, h) => {
  ground(g, w, h, '#d5d3ce'); const a = w / cols, b = h / rows;
  for (let k = 0; k < cols * rows; k++) {
    const x = a * (k % cols), y = b * Math.floor(k / cols), s = Math.min(a, b); if (!k && first) { says(g, first, x + a / 2, y + b / 2, a * 0.8, 'plain', s * 0.5, '#34353b'); continue; }
    (g.strokeStyle = ['#b5392f', '#2f6f9c', '#2c8d86'][k % 3]), (g.lineWidth = s * 0.09); for (const d of [0.35, 0.5, 0.65]) g.beginPath(), g.ellipse(x + a * 0.3, y + b * d, s * 0.24, s * 0.05, -0.2, 0, 3.4), g.stroke();
    (g.fillStyle = '#6b6c70'), g.fillRect(x + a * 0.52, y + b * 0.4, a * 0.34, s * 0.09), g.fillRect(x + a * 0.52, y + b * 0.56, a * 0.24, s * 0.07);
  }
};
const fms = (g, w, h) => { ground(g, w, h, '#17191a'), says(g, 'ΑΝΔΡΙΚΑ', w * 0.24, h * 0.17, w * 0.42, 'plain', h * 0.22, '#f1f1ee'), says(g, 'ΓΥΝΑΙΚΕΙΑ', w * 0.24, h * 0.4, w * 0.42, 'plain', h * 0.22, '#f1f1ee'), says(g, 'FMS', w * 0.72, h * 0.18, w * 0.4, 'plain', h * 0.34, '#f1f1ee', 800), says(g, 'BRANDS', w * 0.72, h * 0.43, w * 0.36, 'plain', h * 0.18, '#f1f1ee'); (g.fillStyle = '#f1f1ec'), g.fillRect(0, h * 0.56, w, h * 0.44), says(g, 'ΕΠΩΝΥΜΑ ΡΟΥΧΑ', w / 2, h * 0.77, w * 0.92, 'plain', h * 0.32, '#17191a', 800), (g.fillStyle = '#2f9a55'), g.fillRect(0, h * 0.95, w * 0.3, h * 0.05), (g.fillStyle = '#c93434'), g.fillRect(w * 0.7, h * 0.95, w * 0.3, h * 0.05); };
const brand = (g, w, h) => { ground(g, w, h, '#17191a'), says(g, 'MEN', w / 2, h * 0.17, w * 0.8, 'plain', h * 0.24, '#f1f1ee'), says(g, 'WOMEN', w / 2, h * 0.42, w * 0.8, 'plain', h * 0.24, '#f1f1ee'), (g.fillStyle = '#f1f1ec'), g.fillRect(0, h * 0.58, w, h * 0.32), says(g, 'BRAND CLOTHES', w / 2, h * 0.75, w * 0.92, 'plain', h * 0.25, '#17191a', 800), (g.fillStyle = '#c93434'), g.fillRect(w * 0.3, h * 0.92, w * 0.7, h * 0.06); };
const outlet = (g, w, h) => [...'OUTLET'].forEach((c, k) => ((g.fillStyle = k % 2 ? '#f1f1ec' : '#17191a'), g.fillRect(0, (h * k) / 6, w, h / 6 + 1), says(g, c, w / 2, (h * (k + 0.53)) / 6, w, 'plain', h * 0.13, k % 2 ? '#17191a' : '#f1f1ec', 800)));
const list = (g, w, h) => { ground(g, w, h, '#e9e8e3'), (g.fillStyle = '#e5cf2e'), g.fillRect(0, 0, w, h * 0.2), says(g, 'FMS', w / 2, h * 0.07, w * 0.9, 'plain', h * 0.09, '#1a1a1a', 800), says(g, 'BRANDS', w / 2, h * 0.15, w * 0.9, 'plain', h * 0.05, '#1a1a1a'), (g.fillStyle = '#55565a'); for (let k = 0; k < 13; k++) g.fillRect(w * (0.2 + 0.03 * (k % 3)), h * (0.25 + 0.055 * k), w * (0.6 - 0.06 * (k % 3)), h * 0.018); };
const voucher = (g, w, h) => { ground(g, w, h, '#e4e6ea'), (g.fillStyle = '#3f7fb5'), g.beginPath(), g.arc(w * 0.1, h * 0.4, h * 0.14, 0, 7), g.fill(), g.fillRect(w * 0.18, h * 0.33, w * 0.32, h * 0.13), (g.fillStyle = '#8a8f98'), g.fillRect(w * 0.18, h * 0.56, w * 0.26, h * 0.06), says(g, 'VOUCHER', w * 0.76, h * 0.35, w * 0.4, 'plain', h * 0.28, '#b8333a', 800), (g.fillStyle = '#b8333a'), g.fillRect(0, h * 0.86, w, h * 0.14); };

const GREY = 0x857a6b, PALE = 0xbab3a4, LILAC = 0xaaa6a6, INNER = 0x74493e, fh = 3.04, gf = 5.2, COLS = [4.4, 8.9, 13.2];
const up = (k) => gf + fh * k, F = ['F1', 'F2', 'F3', 'F4'];
const curve = (r, y0, y1, col) => ['K', 10.45, -9.2, r, y0, y1, col, 0, 45.3, null, 4];
const colonnade = {
  // The upper wall stands 0.8 m behind the map's line, which is that of the ground floor and of the columns.
  name: 'akadimias-h1 colonnade', at: AT, seed: 20250, levels: 8, gf, fh, back: 2, first: 1, paint: GREY, slab: [0.2, PALE], worn: 0.5,
  ring: [[31, -4.9, 0], [34.9, 2.3, 0], [37.6, 0.9, 0], [38.9, 3.3, 0], [40.8, 2.4, 2], [43.4, 6.9, 2], [40.7, 8.8, 2], [43.8, 14.2, 2], [40.8, 15.8, 2], [43.2, 19.8, 0], [23.28, 32.58, 1], [9.14, 9.711, 1], [8.345, 8.083, 1], [7.884, 6.322, 1], [7.779, 4.509, 1], [8.031, 2.711, 1], [10.5, -7.44, 0]],
  frames: { A: { wall: 10 }, F4: { wall: 11 }, F3: { wall: 12 }, F2: { wall: 13 }, F1: { wall: 14 }, K: { wall: 15 } },
  storeys: { 10: [[26.89, 'blind']], 11: [[1.812, 'blind']], 12: [[1.82, 'blind']], 13: [[1.816, 'blind']], 14: [[1.816, 'blind']], 15: [[10.45, 'blind']] },
  plain: ['A', ...F, 'K'].map((f) => [f, 0, null, -0.8, gf, 0, LILAC]),
  panes: [
    ...[0, 1, 2, 3, 4].flatMap((k) => [
      ...[[0.8, 3.7], [5.1, 8.2], [9.6, 12.5], [13.9, 16.7], [18.2, 21.4], [22.6, 25.7]].map(([a, z]) => ['A', a, z, up(k) + 0.85, up(k) + 2.45, 0.06, BIG, OFFICE, 3, k + 1]),
      ...F.map((f) => [f, 0.3, 1.5, up(k) + 0.85, up(k) + 2.45, 0.06, BIG, OFFICE, 1, k + 1]),
      ['K', 5.1, 9.6, up(k) + 0.85, up(k) + 2.45, 0.06, BIG, OFFICE, 3, k + 1], ['K', 1.2, 2.7, up(k) + 0.85, up(k) + 2.45, 0.85, BIG, OFFICE, 1, k + 1],
    ]),
    ['A', 11.9, 13.7, 0.1, 3.4, 0.85, SHOP, SMALL],
  ],
  boxes: [
    ['A', 0, 26.89, -0.8, gf, 0, 0.8, LILAC], ['K', 0, 10.45, -0.8, gf, 0, 0.8, LILAC], ['K', 0, 3.8, gf, 20.4, 0, 0.8, PALE], ['K', 3.8, 4.7, gf, 17.2, 0, 0.95, PALE],
    ['A', 17.1, 17.9, gf, 17.2, 0, 0.85, PALE], ['A', 26, 26.89, gf, 20.4, 0, 0.85, PALE],
    ...['A', ...F, 'K'].flatMap((f) => { const z = f === 'A' ? 26.89 : f === 'K' ? 10.45 : 1.81; return [['1', 0], ['2', 1], ['3', 2]].map(([, k]) => [f, 0, z, up(k) + 2.75, up(k) + 3, 0, 0.1, 0x9c9384]).concat([[f, 0, z, 17.9, 20.4, 0, 0.03, INNER]]); }),
    ['A', 0, 26.89, 17.2, 17.9, 0, 1, PALE], ['K', 3.8, 10.45, 17.2, 17.9, 0, 1, PALE], ['A', 0, 26.89, 20.4, 20.95, 0, 1.5, 0xb9b0a0], ['K', 0, 10.45, 20.4, 20.95, 0, 1.5, 0xb9b0a0],
    ['A', 0, 26.89, gf - 0.25, gf + 0.05, 0.8, 0.95, PALE], ['K', 3.8, 10.45, gf - 0.25, gf + 0.05, 0.8, 0.95, PALE],
    ...COLS.map((u) => ['A', u - 0.15, u + 0.15, 17.9, 20.4, 0.6, 0.9, PALE]), ['A', 17.35, 17.65, 17.9, 20.4, 0.6, 0.9, PALE],
    ['A', 3, 11.7, 4.35, 4.72, 0.8, 3, 0x4c4842], ['A', 3.7, 5.6, 0, 3.7, 0.8, 0.83, 0x2b2a29], ['A', 6.2, 9.8, 0, 3.7, 0.8, 0.83, 0x2b2a29], ['A', 5.65, 6.15, 0, 4.35, 0.8, 1, PALE], ['A', 3.2, 3.65, 0, 4.35, 0.8, 1, PALE], ['A', 9.85, 10, 0, 4.35, 0.8, 1, PALE], ['A', 11.1, 11.7, 0, 4.35, 0.8, 1, PALE],
    ...F.map((f) => [f, -0.07, 1.88, gf + 0.85, gf + 0.97, 0.66, 0.8, PALE]), ['A', 0.4, 26, gf + 0.85, gf + 0.97, 0.6, 0.78, PALE],
    ...[[2.2, 1], [7.4, 3], [11.6, 2], [15.9, 1], [19.5, 2], [24.9, 3]].map(([u, k]) => ['A', u, u + 0.8, up(k) + 0.25, up(k) + 0.8, 0.02, 0.4, 0xdad8d0]), ['K', 8.6, 9.4, up(1) + 0.2, up(1) + 0.75, 0.02, 0.4, 0xdad8d0], ['F2', 0.2, 1, up(1) + 0.2, up(1) + 0.75, 0.02, 0.4, 0xdad8d0],
  ],
  rounds: [
    curve(10, -0.8, gf, LILAC), curve(10.15, gf - 0.25, gf + 0.05, PALE), curve(10.2, 17.2, 17.9, PALE), curve(10.7, 20.4, 20.95, 0xb9b0a0),
    ['K', 10.45, 0.35, 0.46, gf, 17.2, PALE], ...[0.1, ...COLS].map((u) => ['A', u, 0.35, 0.46, gf, 17.2, PALE]), ['K', 10.45, 0.6, 0.16, 17.9, 20.4, PALE], ['A', 0.1, 0.6, 0.16, 17.9, 20.4, PALE],
  ],
  rails: [...F.map((f) => [f, -0.07, 1.88, gf + 0.05, 0.85, 0.73, 'bars', PALE]), ['A', 0.5, 26, gf + 0.05, 0.85, 0.7, 'bars', PALE], ['A', 10, 11, 0, 3.4, 0.86, 'bars', 0x55524c], ['A', 24.2, 26.8, -0.1, 0.95, 4.6, 'bars', 0x3d3a36]],
  boards: [
    ...F.map((f, k) => [f, -0.07, 1.88, 0, 4.2, 0.85, `akadimias-h1 pav${k}`]), ['F2', 0, 1.81, 7.72, 8.4, 0.12, 'akadimias-h1 pro0', 0.05], ['F3', 0, 1.81, 7.72, 8.4, 0.12, 'akadimias-h1 pro1', 0.05], ['F3', -0.3, 2.1, 10.3, 12.7, 0.6, 'akadimias-h1 group', 0.08],
    ['K', 0, 3.8, 0, 4.9, 0.85, 'akadimias-h1 optics', 0.1], ['K', 4.5, 10.2, 2.5, 4.5, 1, 'akadimias-h1 ticket', 0.2], ['K', 4.5, 10.2, 0, 2.45, 0.85, 'akadimias-h1 sprayed'], ['K', 4.9, 9.9, 4.6, 5.95, 1, 'akadimias-h1 europ', 0.15], ['K', 5.6, 8.2, 8.6, 14.2, 0.7, 'akadimias-h1 banner', 0.05],
    ['A', 0.4, 3, 0, 2.5, 0.85, 'akadimias-h1 dark'], ['A', 6.3, 9.7, 0, 3, 0.86, 'akadimias-h1 dark'], ['A', 0.2, 3.1, 2.6, 3.8, 0.95, 'akadimias-h1 voucher', 0.15], ['A', 13.9, 16.7, 0, 2.7, 0.85, 'akadimias-h1 dark'], ['A', 17.7, 22.3, 0, 2.3, 0.85, 'akadimias-h1 dark'], ['A', 23.4, 26, 0, 2.3, 0.85, 'akadimias-h1 dark'],
    ['A', 17.7, 22.4, 2.35, 3.75, 0.95, 'akadimias-h1 fms', 0.15], ['A', 23.4, 26.1, 2.35, 3.75, 0.95, 'akadimias-h1 brand', 0.15], ['A', 22.5, 23.3, 0.2, 3.75, 0.95, 'akadimias-h1 outlet', 0.1], ['A', 16.85, 17.6, 0.2, 3.9, 0.9, 'akadimias-h1 list'], ['A', 26.15, 26.88, 0.2, 3.9, 0.9, 'akadimias-h1 list'],
  ],
  pictures: {
    ...Object.fromEntries([0, 1, 2, 3].map((k) => [`akadimias-h1 pav${k}`, [125, 269, facet(k, 4, pavsanias)]])), 'akadimias-h1 pro0': [150, 56, facet(0, 2, progress)], 'akadimias-h1 pro1': [150, 56, facet(1, 2, progress)],
    'akadimias-h1 group': [200, 200, group], 'akadimias-h1 optics': [290, 374, optics], 'akadimias-h1 ticket': [440, 154, ticket], 'akadimias-h1 sprayed': [400, 172, sprayed], 'akadimias-h1 europ': [360, 97, europ], 'akadimias-h1 banner': [104, 224, colleges(1, 6)],
    'akadimias-h1 dark': [220, 160, dark], 'akadimias-h1 voucher': [240, 100, voucher], 'akadimias-h1 fms': [400, 120, fms], 'akadimias-h1 brand': [240, 124, brand], 'akadimias-h1 outlet': [64, 284, outlet], 'akadimias-h1 list': [64, 316, list],
  },
  street: [['clear', 'A', 3.6, 3, 2, 'tree'], ['clear', 'A', 9.3, 4, 2, 'tree'], ['clear', 'A', 13.1, 3.9, 2, 'tree'], ['clear', 'K', -2.5, 5.8, 3, 'tree'], ...[3.8, 9.5, 15.5, 21.3].map((u) => ['mulberry', 'A', u, 4.1, 1.2])],
  glows: [['A', 12.8, 2, 2.4, 1.6, 2, 1]],
};

/** The rusticated foot of the palazzo. The windows are boarded up behind their fanlights. holes: middles in metres, plaques likewise. */
const rustic = (holes, plaques, door) => (g, w, h) => {
  const m = h / 4.9, Y = (y) => h - y * m; ground(g, w, h, '#e3d6b6'), (g.fillStyle = '#dcbfa4'), g.fillRect(0, Y(1.85), w, m * 1.35), (g.fillStyle = '#e9e4d8'), g.fillRect(0, Y(0.5), w, m * 0.5);
  (g.fillStyle = '#a8997a'); for (let y = 2.35; y < 4.6; y += 0.32) g.fillRect(0, Y(y), w, 1.6); (g.fillStyle = '#f0e8d3'), g.fillRect(0, Y(2.05), w, m * 0.18), (g.fillStyle = '#a8997a'), g.fillRect(0, Y(1.87), w, 2), g.fillRect(0, Y(1.15), w, 1.4);
  const arch = (x, a, top) => { g.beginPath(), g.moveTo(x - a, h), g.lineTo(x - a, Y(top - a / m)), g.arc(x, Y(top - a / m), a, Math.PI, 0), g.lineTo(x + a, h), g.closePath(); };
  holes.forEach((u, k) => {
    const x = u * m, own = door && !k; if (own) arch(x, m * 1.15, 4.2), (g.fillStyle = '#c9bb99'), g.fill(); const a = m * (own ? 0.6 : 0.75), top = own ? 3.7 : 4;
    arch(x, a + m * 0.12, top + 0.12), (g.fillStyle = '#eee4c9'), g.fill(), arch(x, a, top), (g.fillStyle = '#c4b8a2'), g.fill(), g.save(), g.clip(), (g.fillStyle = '#23282a'), g.fillRect(x - a, 0, a * 2, Y(own ? 2.85 : 3.1)), (g.fillStyle = '#77807f'); for (let j = -2; j <= 2; j++) g.fillRect(x + j * a * 0.38 - 1, 0, 2.5, Y(own ? 2.85 : 3.1));
    if (!own) (g.fillStyle = ['#b1aca4', '#1f1b19', '#24201c'][Math.round(u) % 3]), g.fillRect(x - a, Y(1.75), a * 2, m * 1.8); g.restore();
    spray(g, x - a * 0.85, Y(1.75), a * 1.7, m * 1.3, 40 + 9 * k + Math.round(u), own ? ['#2a2825'] : [['#c9c4bb', '#96504a'], ['#d9692a', '#e0913a'], ['#e0cd8e', '#cdb878']][Math.round(u) % 3], own ? 4 : 6, 0.035);
  });
  for (const u of plaques) (g.fillStyle = '#5c5955'), g.fillRect((u - 0.42) * m, Y(1.75), m * 0.84, m * 0.8), (g.fillStyle = '#87837b'), g.fillRect((u - 0.25) * m, Y(1.5), m * 0.5, m * 0.05), g.fillRect((u - 0.12) * m, Y(1.35), m * 0.24, m * 0.22);
};
const cloth = (kind) => (g, w, h) => {
  ground(g, w, h, kind === 'eu' ? '#24449a' : kind === 'gr' ? '#2c6db5' : '#ece8ea');
  if (kind === 'gr') { (g.fillStyle = '#eef1f4'); for (let k = 1; k < 9; k += 2) g.fillRect(w * 0.12 * (k - 1), 0, w * 0.11, h); }
  if (kind === 'eu') for (let k = 0; k < 12; k++) (g.fillStyle = '#e8c93a'), g.fillRect(w * (0.5 + 0.3 * Math.cos(k * 0.5236)) - 2, h * 0.45 + w * 0.3 * Math.sin(k * 0.5236) - 2, 5, 5);
  if (kind === 'own') (g.fillStyle = '#a8476a'), g.fillRect(w * 0.3, h * 0.2, w * 0.35, h * 0.5);
  (g.fillStyle = 'rgba(20,25,45,.22)'), g.fillRect(w * 0.28, 0, w * 0.12, h), g.fillRect(w * 0.7, 0, w * 0.1, h);
};
const CREAM = 0xe6dabb, TRIM = 0xefe7d2, IRON = 0x35363a, BAYS = [2.3, 6, 9.1, 12.1];
const balcony = (a, z, y, o) => [['P', a, z, y - 0.18, y, 0, o, TRIM]];
const palazzo = {
  name: 'akadimias-h1 palazzo', at: AT, seed: 13158, levels: 3, gf: 4.9, fh: 3.4, back: 0, first: 1, sun: true, paint: CREAM, slab: [0.2, TRIM],
  ring: [[9.75, -7.63, 1], [12.3, -21.4, 0], [33.3, -17.6, 2], [31, -4.9, 0]],
  frames: { P: { wall: 0 } }, storeys: { 0: [[14, 'blind']] }, plain: [['P', 0, null, -0.8, 4.9, 0, CREAM]],
  panes: BAYS.flatMap((u) => [['P', u - 0.6, u + 0.6, 5, 7.3, 0.05, BIG, OFFICE, 1, 1], ['P', u - 0.6, u + 0.6, 8.4, 10.6, 0.05, BIG, OFFICE, 1, 2]]),
  boxes: [
    ...BAYS.flatMap((u) => [5, 8.4].flatMap((y) => [['P', u - 0.8, u - 0.6, y, y + 2.35, 0, 0.1, TRIM], ['P', u + 0.6, u + 0.8, y, y + 2.35, 0, 0.1, TRIM], ['P', u - 0.9, u + 0.9, y + 2.32, y + 2.55, 0, 0.18, TRIM]])),
    ['P', 0, 0.55, 4.9, 11.5, 0, 0.08, TRIM], ['P', 3.75, 4.3, 4.9, 11.5, 0, 0.08, TRIM], ['P', 13.45, 14, 4.9, 11.5, 0, 0.08, TRIM],
    ['P', 0, 14, 4.62, 4.88, 0, 0.16, TRIM], ['P', 0, 14, 11.3, 11.55, 0, 0.3, TRIM], ['P', 0, 14, 11.55, 11.9, 0, 0.6, TRIM], ['P', 0, 14, 11.9, 12.5, -0.3, 0.05, CREAM],
    ...balcony(7.2, 11, 4.95, 1.2), ...balcony(5.2, 6.8, 4.95, 0.45), ...balcony(11.3, 12.9, 4.95, 0.45), ...balcony(8, 10.2, 8.32, 0.9), ...balcony(5.2, 6.8, 8.32, 0.45), ...balcony(11.3, 12.9, 8.32, 0.45),
    ['P', 7.45, 7.85, 4.1, 4.77, 0.08, 0.9, TRIM], ['P', 10.35, 10.75, 4.1, 4.77, 0.08, 0.9, TRIM], ['P', 8.15, 8.4, 7.7, 8.14, 0, 0.6, TRIM], ['P', 9.8, 10.05, 7.7, 8.14, 0, 0.6, TRIM],
    // The gable over the entrance: its slopes are steps, too low to be told from the street.
    ['P', 0.1, 3.9, 12.5, 14.1, -4, 0, CREAM], ...[0, 1, 2, 3, 4, 5, 6].map((k) => ['P', -0.05 + 0.28 * k, 4.05 - 0.28 * k, 14.1 + 0.15 * k, 14.26 + 0.15 * k, -4, 0.12 - 0.005 * k, TRIM]),
    ['P', 1.45, 1.6, 12.6, 14, 0, 0.1, TRIM], ['P', 2.4, 2.55, 12.6, 14, 0, 0.1, TRIM],
    ...[4.95, 7.5, 10.9].map((u) => ['P', u, u + 0.05, 5.3, 7.7, 1.22, 1.27, 0xd8d5cc]),
  ],
  rails: [['P', 7.2, 11, 4.95, 0.95, 1.14, 'ornate', IRON], ['P', 5.2, 6.8, 4.95, 0.95, 0.4, 'ornate', IRON], ['P', 11.3, 12.9, 4.95, 0.95, 0.4, 'ornate', IRON], ['P', 8, 10.2, 8.32, 0.95, 0.84, 'ornate', IRON], ['P', 5.2, 6.8, 8.32, 0.95, 0.4, 'ornate', IRON], ['P', 11.3, 12.9, 8.32, 0.95, 0.4, 'ornate', IRON], ['P', 0, 9.9, -0.1, 0.95, 3, 'bars', 0x8fa5ad]],
  boards: [['P', 0, 7, 0, 4.62, 0.05, 'akadimias-h1 foot0'], ['P', 7, 14, 0, 4.62, 0.05, 'akadimias-h1 foot1'], ['P', 1.6, 2.4, 12.65, 13.9, 0.06, 'akadimias-h1 niche'], ['P', 4.2, 4.95, 5.6, 7.5, 1.25, 'akadimias-h1 gr'], ['P', 7.55, 8.1, 5.6, 7.5, 1.25, 'akadimias-h1 own'], ['P', 10.95, 11.6, 5.6, 7.5, 1.25, 'akadimias-h1 eu']],
  pictures: { 'akadimias-h1 foot0': [448, 296, rustic([2.3, 6], [], true)], 'akadimias-h1 foot1': [448, 296, rustic([2.1, 5.1], [0.5, 3.6], false)], 'akadimias-h1 niche': [48, 76, (g, w, h) => { ground(g, w, h, '#e6dabb'), (g.fillStyle = '#6d7676'), g.beginPath(), g.moveTo(4, h), g.lineTo(4, w / 2), g.arc(w / 2, w / 2, w / 2 - 4, Math.PI, 0), g.lineTo(w - 4, h), g.fill(); }], 'akadimias-h1 gr': [56, 140, cloth('gr')], 'akadimias-h1 own': [40, 140, cloth('own')], 'akadimias-h1 eu': [48, 140, cloth('eu')] },
  street: [['clear', 'P', 10.7, 6.5, 2, 'tree']],
};

const sun = (g, x, y, r, a, b) => { for (let k = 0; k < 8; k++) { const t = k * 0.785; (g.fillStyle = k % 2 ? a : b), g.beginPath(), g.arc(x + r * 0.55 * Math.cos(t), y + r * 0.55 * Math.sin(t), r * 0.2, 0, 7), g.fill(), g.beginPath(), g.arc(x + r * 0.95 * Math.cos(t), y + r * 0.95 * Math.sin(t), r * 0.13, 0, 7), g.fill(); } };
const training = (back, size) => (g, w, h) => {
  ground(g, w, h, back); const s = h * size; g.font = `800 ${s}px sans-serif`; g.textBaseline = 'middle';
  sun(g, w * 0.14, h / 2, s * 0.62, '#e5a52c', '#e9e6dc'), says(g, 'euro', w * 0.36, h * 0.5, w * 0.24, 'plain', s, '#ecebe6', 800), says(g, 'TRAINING', w * 0.7, h * 0.52, w * 0.42, 'plain', s * 0.92, '#e5a52c', 800);
};
function entry(g, w, h) {
  ground(g, w, h, '#1d2021'), (g.fillStyle = '#3b4040'); for (const x of [0.02, 0.32, 0.66, 0.98]) g.fillRect(w * x - 3, 0, 6, h); g.fillRect(0, h * 0.3, w, 4);
  (g.fillStyle = 'rgba(255,214,130,.4)'); for (const x of [0.12, 0.24, 0.44, 0.56, 0.76, 0.88]) g.fillRect(w * x, h * 0.08, w * 0.06, 4);
  says(g, 'ΕΓΓΡΑΦΩΝ', w * 0.17, h * 0.4, w * 0.24, 'plain', h * 0.09, '#c9c8c2'), says(g, 'IEK', w * 0.45, h * 0.37, w * 0.1, 'plain', h * 0.08, '#e9e6dc'), says(g, 'euroTRAINING', w * 0.51, h * 0.45, w * 0.24, 'plain', h * 0.06, '#e5a52c'), says(g, 'IEK', w * 0.82, h * 0.42, w * 0.2, 'plain', h * 0.13, '#c9c8c2');
  (g.strokeStyle = '#e0c51f'), (g.lineWidth = h * 0.05), g.strokeRect(w * 0.36, h * 0.53, w * 0.26, h * 0.5), (g.strokeStyle = '#8a908f'), (g.lineWidth = 2), g.strokeRect(w * 0.4, h * 0.58, w * 0.09, h * 0.42), g.strokeRect(w * 0.49, h * 0.58, w * 0.09, h * 0.42);
}
const post = (g, w, h) => { ground(g, w, h, '#e0a92a'), (g.fillStyle = '#3a3630'), g.beginPath(), g.arc(w / 2, h * 0.2, w * 0.13, 0, 7), g.fill(), sun(g, w / 2, h * 0.36, w * 0.3, '#fff', '#3a3630'), says(g, 'IEK', w / 2, h * 0.52, w * 0.8, 'plain', w * 0.4, '#3a3630', 800), (g.fillStyle = '#6a5a2c'); for (let k = 0; k < 5; k++) g.fillRect(w * 0.2, h * (0.62 + 0.05 * k), w * 0.6, 4); };
const union = (g, w, h) => { ground(g, w, h, '#cfc2ae'), (g.fillStyle = '#a8483f'); const r = dice(9); for (let x = w * 0.05; x < w * 0.93; ) { const a = 5 + 9 * r(); g.fillRect(x, h * 0.25, a * 0.6, h * 0.42), g.fillRect(x, h * (0.25 + 0.3 * r()), a, h * 0.12), (x += a + 4); } };
const mikel = (g, w, h) => { ground(g, w, h, '#201d1b'), (g.fillStyle = '#b23a2a'), g.beginPath(), g.arc(h * 0.6, h / 2, h * 0.38, 0, 7), g.fill(), says(g, 'mikel', w * 0.42, h * 0.52, w * 0.36, 'brush', h * 0.8, '#e08a2c'), says(g, 'coffee', w * 0.78, h * 0.52, w * 0.36, 'brush', h * 0.72, '#ece8e0'); };

const MAROON = 0x5b4543, DUSK = 0x4a4543, base = (k) => 3.95 + 2.9 * k;
const slab = {
  name: 'akadimias-h1 slab', at: AT, seed: 20764, levels: 8, gf: 3.95, fh: 2.9, back: 0, first: 1, paint: MAROON, slab: [0.2, MAROON], worn: 0.3,
  ring: [[-28.8, 12.1, 1], [-9.6, 16.1, 1], [-3.2, 25.8, 0], [-17.7, 34.2, 0], [-16.6, 36.2, 2], [-18.4, 41.8, 2], [-23.5, 40.9, 2], [-22, 30.8, 2], [-32, 29.3, 0]],
  frames: { N: { wall: 0 }, E: { wall: 1 }, GN: { wall: 0, from: [1.04, -2.5], to: [19.62, -2.5] }, GE: { wall: 1, from: [0, -2.5], to: [10.55, -2.5] }, endN: { wall: 0, from: [19.62, -2.5], to: [19.62, 0] }, endE: { wall: 1, from: [0, 0], to: [0, -2.5] } },
  storeys: { 0: [[19.62, 'blind']], 1: [[11.62, 'blind']] },
  plain: ['GN', 'GE', 'endN', 'endE'].map((f) => [f, 0, null, -0.8, 3.95, 0, DUSK]),
  panes: [
    ...[0, 1, 2, 3, 4, 5, 6].flatMap((k) => [['N', 0.1, 18.3, base(k) + 1.3, base(k) + 2.8, 0.05, BIG, OFFICE, 14, k + 1], ['E', 0.2, 11.5, base(k) + 1.3, base(k) + 2.8, 0.05, BIG, OFFICE, 9, k + 1]]),
    ['GE', 0.8, 6.4, 0.9, 2.9, 0.05, BIG, CAFE, 3], ['GE', 6.8, 10.3, 0.1, 2.9, 0.05, BIG, OFFICE, 2], ['GN', 0.4, 8.6, 0.1, 3, 0.05, BIG, OFFICE, 4],
  ],
  boxes: [
    ...[0, 1, 2, 3, 4, 5, 6].flatMap((k) => [['N', 0, 18.5, base(k), base(k) + 1.28, 0, 0.3, MAROON], ['E', 0, 11.59, base(k), base(k) + 1.28, 0, 0.3, MAROON]]), ['N', 0, 18.5, 23.95, 24.6, 0, 0.3, MAROON], ['E', 0, 11.59, 23.95, 24.6, 0, 0.3, MAROON],
    ['N', 18.5, 19.62, -0.8, 24.6, 0, 0.35, 0xc4bdb0], ['N', 18.5, 19.62, -0.8, 3.95, -0.8, 0, 0xc4bdb0],
    ['N', 2.2, 3, -0.8, 3.95, -0.8, 0, 0xb9b2a4], ['N', 10, 10.7, -0.8, 3.95, -0.8, 0, 0x4d5154], ['E', 0.2, 0.95, -0.8, 3.95, -0.8, 0, 0xb9b2a4], ['E', 10.3, 11.05, -0.8, 3.95, -0.8, 0, 0xb9b2a4],
    ['GE', 0.8, 6.4, 0, 0.9, 0, 0.3, 0xb0713a],
    ...[[1.6, 3], [5.9, 2], [8.2, 4], [13.4, 2], [16.8, 3], [11.5, 6], [4.1, 6]].map(([u, k]) => ['N', u, u + 0.85, base(k) + 1.32, base(k) + 1.9, 0.08, 0.45, 0xdad8d0]), ...[[1, 0], [6.6, 1], [3, 2], [8.4, 3], [2.2, 4], [4.8, 5], [7.4, 5], [1.4, 6]].map(([u, k]) => ['E', u, u + 0.85, base(k) + 1.32, base(k) + 1.9, 0.08, 0.45, 0xdad8d0]),
  ],
  floors: [['N', [[0, 0], [19.62, 0], [19.62, -2.55], [1.04, -2.55]], 3.93, false, 0x6a6460], ['E', [[0, 0], [11.59, 0], [10.55, -2.55], [0, -2.55]], 3.93, false, 0x6a6460]],
  boards: [
    ['N', 1, 16.6, 15.6, 20.9, 0.6, 'akadimias-h1 big', 0.15], ['N', 6.2, 17.6, 3.75, 4.75, 0.5, 'akadimias-h1 fascia', 0.6], ['N', 0.1, 2.1, 4.8, 6.8, 0.5, 'akadimias-h1 group2', 0.1], ['N', 2.3, 18.2, 4.8, 6.8, 0.45, 'akadimias-h1 cert', 0.12],
    ['N', 1, 13.5, 6.95, 7.95, 0.36, 'akadimias-h1 union'], ['N', 9.1, 15.6, 9.8, 10.95, 0.36, 'akadimias-h1 hong', 0.1],
    ['GN', 9.2, 16.8, 0, 3.7, 0.06, 'akadimias-h1 entry', 0.35], ['N', 2.18, 3.02, 0, 3.9, 0.05, 'akadimias-h1 post', 0.1], ['GE', 0.8, 5.2, 2.95, 3.7, 0.1, 'akadimias-h1 mikel', 0.6], ['GE', 7, 10.2, 2.95, 3.6, 0.1, 'akadimias-h1 iek', 0.3],
  ],
  pictures: {
    'akadimias-h1 big': [470, 160, training('#26282d', 0.42)], 'akadimias-h1 fascia': [520, 46, training('#3a3e42', 0.8)], 'akadimias-h1 group2': [160, 160, group], 'akadimias-h1 cert': [540, 68, colleges(6, 1, 'iCERT')], 'akadimias-h1 union': [280, 23, union],
    'akadimias-h1 hong': plate(340, 60, '#e6e2da', [['CHINESE EXAM &', 0.3, 'slab', 24, '#b3343a'], ['LEARNING CENTER', 0.72, 'slab', 24, '#33477a']]), 'akadimias-h1 entry': [340, 166, entry], 'akadimias-h1 post': [56, 260, post], 'akadimias-h1 mikel': [240, 41, mikel], 'akadimias-h1 iek': [200, 41, training('#c98f22', 0.55)],
  },
  street: [['mulberry', 'E', 5.8, 4.5, 1.2]],
  glows: [['GN', 13, 1.4, 3.4, 3, 2.2, 1.2], ['GE', 3.6, 1.4, 3, 2.6, 2, 1.4]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '16_22': { 20250: colonnade, 13158: palazzo, 20764: slab } };
