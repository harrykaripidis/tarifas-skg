// Πατησίων with Σίφνου and Αγίου Λουκά, by πλατεία Κολιάτσου. Measured on Mapillary 625485495557081, 390829386545510, 1390539424802086 and 811379816910338 (July 2022), and on 490946355806523, 719363492769906, 1537814029937093,
// 117795874060726, 173556241687054, 683375602878604, 707470113897290 and 405390274317587 (February 2022) for the west side and for what cars hid later.
// The photographs stand about 1.8 m further south than the houses of the map: every measure along Πατησίων has been moved by that much.
import { BIG, CAFE, DOOR, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [31, -3864];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const shade = (g, x, y, w, h, a, b) => { const f = g.createLinearGradient(x, y, x + w * 0.4, y + h); f.addColorStop(0, a), f.addColorStop(1, b), (g.fillStyle = f), g.fillRect(x, y, w, h); };
const box = (g, col, x, y, w, h) => ((g.fillStyle = col), g.fillRect(x, y, w, h));
/** Wares: small things strewn over a place in rows. */
const wares = (g, seed, x, y, w, h, cols, n, size) => { const r = dice(seed * 7919); size *= 0.75, (g.globalAlpha = 0.8); for (let k = 0; k < n * 1.7; k++) box(g, cols[k % cols.length], x + (w - size) * r(), y + (h - size) * r(), size * (0.5 + 0.6 * r()), size * (0.5 + 0.8 * r())); g.globalAlpha = 1; };
const slats = (col, dark, upright, step) => (g, w, h) => { ground(g, w, h, col); for (let p = 2; p < (upright ? w : h); p += step) upright ? box(g, dark, p, 0, 2, h) : box(g, dark, 0, p, w, 2); };
/** Loops of a spray can that say nothing. */
const scrawl = (g, seed, x, y, w, h, n, col, wide) => {
  const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = wide), (g.lineCap = 'round'); const s = w / n;
  for (let k = 0; k < n; k++) { const a = x + k * s; g.beginPath(), g.moveTo(a, y + h * r()), g.bezierCurveTo(a + s * r(), y, a + s * 1.2 * r(), y + h, a + s * 0.85, y + h * r()), g.stroke(); }
};

const NAVY = '#222264', BLUE = 0x2f78b4, WHITE = 0xd6d0c4, PEACH = 0xd9c6a8;
/** The betting shop: navy frames, a striped blue band across the panes. */
const opap = (wide, name) => (g, w, h) => {
  const m = w / wide; ground(g, w, h, NAVY); const n = Math.round(wide / 1.5), b = w / n;
  for (let k = 0; k < n; k++) shade(g, k * b + m * 0.09, h * 0.06, b - m * 0.18, h * 0.88, '#2e333b', '#101217'), box(g, 'rgba(205,220,235,.13)', k * b + b * 0.3, h * 0.36, b * 0.2, h * 0.58);
  for (let k = 0; k < n; k++) if (k % 2 === 0) wares(g, 5 + k, k * b + m * 0.2, h * 0.5, b - m * 0.4, h * 0.16, ['#d8dde2', '#c44a3a', '#e0c24a', '#6f8fc0'], 26, m * 0.13);
  box(g, '#1d2f7a', 0, h * 0.16, w, h * 0.17), box(g, '#3f86d0', 0, h * 0.2, w, h * 0.018), box(g, '#3f86d0', 0, h * 0.27, w, h * 0.018), box(g, '#6db2e8', 0, h * 0.235, w, h * 0.012);
  if (name) box(g, '#1c3480', name * m - m * 0.75, h * 0.14, m * 1.5, h * 0.21), says(g, 'οπαπ', name * m, h * 0.24, m * 1.2, 'plain', h * 0.15, '#f1f4f8', 800);
};
function mobile(g, w, h) {
  ground(g, w, h, '#1b1a1d'); box(g, '#b8322b', 0, 0, w, h * 0.13), says(g, 'HALIMA MOBILE', w * 0.36, h * 0.038, w * 0.66, 'plain', h * 0.06, '#f6efe6', 800), says(g, 'PLACE SERVICE', w * 0.36, h * 0.098, w * 0.66, 'plain', h * 0.06, '#f6efe6', 800), says(g, 'Money transfer', w * 0.85, h * 0.05, w * 0.26, 'plain', h * 0.035, '#f2c94a');
  box(g, '#e4dcd4', 0, h * 0.13, w, h * 0.1), wares(g, 3, 0, h * 0.135, w, h * 0.09, ['#b8322b', '#3a3a40', '#7d8794', '#c9695a'], 34, w * 0.07);
  shade(g, 0, h * 0.23, w, h * 0.77, '#39343a', '#141316');
  for (let k = 0; k < 8; k++) box(g, ['#6c2633', '#2c3350', '#7a3040', '#3b3b40'][k % 4], w * (0.03 + 0.12 * k), h * 0.27, w * 0.1, h * 0.13);
  wares(g, 9, w * 0.02, h * 0.42, w * 0.5, h * 0.3, ['#c9c4ba', '#a4473c', '#4f6fa0', '#d5b04a', '#5f8a68'], 90, w * 0.055);
  wares(g, 12, w * 0.66, h * 0.42, w * 0.32, h * 0.36, ['#c9c4ba', '#a4473c', '#4f6fa0', '#7c6a8c'], 50, w * 0.055);
  for (const x of [0.13, 0.34]) (g.strokeStyle = '#9fc0cc'), (g.lineWidth = 3), g.beginPath(), g.arc(w * x, h * 0.72, w * 0.085, 0, 7), g.stroke(), box(g, '#9fc0cc', w * x - 2, h * 0.72, 4, h * 0.2);
  box(g, '#d0457c', w * 0.14, h * 0.82, w * 0.08, h * 0.13), box(g, '#d0457c', w * 0.25, h * 0.82, w * 0.08, h * 0.13), box(g, '#b03030', w * 0.38, h * 0.81, w * 0.14, h * 0.14), box(g, '#2c2c34', w * 0.54, h * 0.79, w * 0.1, h * 0.16);
}
function linen(g, w, h) {
  ground(g, w, h, '#c3bcae'); box(g, '#5e2c26', 0, h * 0.04, w * 0.93, h * 0.085), says(g, 'ΛΕΥΚΑ ΕΙΔΗ ΑΜΕΡΙΚΗΣ', w * 0.465, h * 0.085, w * 0.88, 'slab', h * 0.068, '#e9d3b0');
  box(g, '#22284c', 0, h * 0.125, w * 0.93, h * 0.045), says(g, 'ΚΑΛΥΜΜΑΤΑ · ΚΟΥΡΤΙΝΕΣ', w * 0.465, h * 0.15, w * 0.8, 'plain', h * 0.035, '#e6e6ea');
  shade(g, w * 0.02, h * 0.19, w * 0.89, h * 0.75, '#4a443f', '#17161a'); wares(g, 21, w * 0.06, h * 0.42, w * 0.8, h * 0.36, ['#8a7a6c', '#b9b0a2', '#54505a', '#7d3f3a'], 46, w * 0.1);
  g.fillStyle = '#d5d0c6'; g.beginPath(), g.moveTo(w * 0.05, h * 0.9), g.lineTo(w * 0.16, h * 0.62), g.lineTo(w * 0.42, h * 0.72), g.lineTo(w * 0.55, h * 0.9), g.fill();
  box(g, '#8f8a82', w * 0.45, h * 0.19, 4, h * 0.75), box(g, 'rgba(220,225,225,.14)', w * 0.6, h * 0.19, w * 0.14, h * 0.75);
}
function flowers(g, w, h) { shade(g, 0, 0, w, h, '#3a3530', '#1c1a18'); for (let k = 0; k < 5; k++) box(g, '#6a4a36', w * (0.1 + 0.13 * k), h * 0.42, w * 0.07, h * 0.4); wares(g, 31, 0, h * 0.25, w, h * 0.7, ['#3f5a34', '#567543', '#2f4529', '#a5523c'], 120, w * 0.1); }

const arcade = 4.36, SOFFIT = 0xa89780;
const opapHouse = {
  name: 'patision-sifnou arcade', at: AT, seed: 23126, levels: 6, gf: 5.3, fh: 3.1, back: 0, first: 1, sun: true, paint: 0x9a8f8a, slab: [0.24, 0xcfc9bd], worn: 0.3,
  flats: { rail: 'bars', iron: 0x8d8a84, cloth: 0x2f8a64, stripes: false },
  ring: [[28.7, 7.5, 2], [22.1, 8.7, 0], [9.3, 7.5, 1], [9.8, -6.4, 1], [14.1, -6.2, 1], [14.2, -9.8, 1], [30.9, -9, 0]],
  frames: { W: { wall: 2 }, C: { wall: 3 }, G: { wall: 4 }, N: { wall: 5 }, A: { wall: 2, from: [0, -arcade], to: [13.9, -arcade] }, end: { wall: 2, from: [13.9, -arcade], to: [13.9, 0] } },
  storeys: { 2: [[13.91, 'flats']], 3: [[4.3, 'blind']], 4: [[3.6, 'flats']], 5: [[0.5, 'blind'], [16.72, 'flats']] },
  plain: [['A', 0, null, -0.8, 5.3, 0, 0x8f857b], ['end', 0, null, -0.8, 5.3, 0, WHITE, 0.3], ['G', 0, null, -0.8, 5.3, 0, 0x27277c], ['N', 0, null, -0.8, 5.3, 0, 0xa89d95, 0.3]],
  panes: [['N', 13.6, 16.2, 0.2, 3, 0.05, BIG, SMALL], ['N', 9.6, 11.2, 0, 2.6, 0.05, DOOR]],
  boxes: [
    ['W', 0.02, 0.62, -0.8, 4.5, -0.6, -0.02, BLUE], ['W', 3.95, 4.5, -0.8, 4.5, -0.6, -0.02, BLUE], ['W', 7.4, 7.95, -0.8, 4.5, -0.6, -0.02, WHITE], ['W', 10.9, 11.45, -0.8, 4.5, -0.6, -0.02, WHITE], ['W', 13.3, 13.86, -0.8, 4.5, -0.6, -0.02, WHITE],
    ['W', 0, 13.9, 4.5, 5.28, -0.62, 0, PEACH], ['C', 0, 4.28, 4.5, 5.27, -0.3, 0.01, PEACH],
    ['W', 4.5, 7.4, 3.65, 4.5, -0.4, -0.25, 0xd4cec2], ['W', 7.95, 10.9, 4.35, 4.5, -0.4, -0.2, 0xd4cec2],
    ['A', 8.02, 8.55, -0.8, 3.7, 0, 0.12, 0xcfc8bb], ['A', 11.5, 11.9, -0.8, 3.7, 0, 0.12, 0xd6d0c4],
  ],
  floors: [['W', [[0, 0], [13.9, 0], [13.9, -arcade], [0, -arcade]], 5.26, false, SOFFIT]],
  cloths: [['W', 7.95, 10.9, 4.42, 0.35, 0.95, 0xd8d0bd], ['W', 0.8, 6.6, 11.2, 1.7, 0.6, 0x2f9068], ['W', 7.2, 13.4, 8.1, 1.7, 0.7, 0x3a9a72], ['W', 0.8, 6.6, 17.3, 1.6, 0.4, 0x3f9f7c]],
  boards: [['A', 0.02, 5.25, 0, 3.75, 0.05, 'patision-sifnou opap', 0.35], ['G', 0.02, 3.56, 0, 3.75, 0.05, 'patision-sifnou opap side', 0.35], ['A', 5.3, 8, 0, 3.95, 0.05, 'patision-sifnou mobile', 0.3], ['A', 8.58, 11.48, 0, 3.6, 0.05, 'patision-sifnou linen', 0.25], ['A', 11.92, 13.88, 0, 3.4, 0.05, 'patision-sifnou flowers', 0.1],
    ['W', 7.45, 7.9, 0.3, 2.1, 0.0, 'patision-sifnou tag'], ['W', 4.52, 7.38, 3.67, 4.48, -0.22, 'patision-sifnou roller']],
  pictures: {
    'patision-sifnou opap': [420, 300, opap(5.23, 3)], 'patision-sifnou opap side': [240, 255, opap(3.54, 0)], 'patision-sifnou mobile': [230, 336, mobile], 'patision-sifnou linen': [250, 310, linen], 'patision-sifnou flowers': [140, 240, flowers],
    'patision-sifnou tag': [44, 170, (g, w, h) => { ground(g, w, h, '#d6d0c4'), scrawl(g, 8, 6, 4, w - 12, h * 0.4, 2, '#26262a', 3), scrawl(g, 19, 6, h * 0.45, w - 12, h * 0.5, 2, '#26262a', 3); }], 'patision-sifnou roller': [80, 60, slats('#d4cec2', '#a9a397', false, 7)],
  },
  hedges: [['W', 11.5, 13.2, -0.9, 0.7]],
  glows: [['A', 2.6, 1.4, 3.6, 3, 2.2, 1.2], ['A', 6.7, 1.3, 2.8, 2.4, 2, 1.1], ['A', 10, 1.3, 2.8, 2.4, 2, 1]],
  street: [...[1.7, 3.4, 5.1, 7.4, 9.1, 10.8, 12.5].map((u) => ['bollard', 'W', u, 2.9]), ['bush', 'W', 11.2, 0.6, 0.7]],
};

const cross = (g, x, y, r, col) => { box(g, col, x - r, y - r * 0.32, 2 * r, r * 0.64), box(g, col, x - r * 0.32, y - r, r * 0.64, 2 * r); };
function chemist(g, w, h) {
  ground(g, w, h, '#1c6b43'); box(g, '#dfe3dc', w * 0.09, h * 0.04, w * 0.05, h * 0.42);
  shade(g, w * 0.17, h * 0.08, w * 0.58, h * 0.9, '#80868a', '#3c4144'); box(g, '#ddd9d0', w * 0.37, h * 0.12, w * 0.16, h * 0.2), box(g, '#8e2a2c', w * 0.37, h * 0.34, w * 0.16, h * 0.2), box(g, '#a63a3c', w * 0.37, h * 0.7, w * 0.16, h * 0.18), box(g, '#b52f36', w * 0.6, h * 0.05, w * 0.14, h * 0.1);
  (g.strokeStyle = 'rgba(225,230,230,.34)'), (g.lineWidth = 1), g.beginPath(); for (let x = w * 0.17; x < w * 0.75; x += 9) for (let y = h * 0.08; y < h * 0.96; y += 9) g.moveTo(x, y), g.lineTo(x + 9, y + 9), g.moveTo(x + 9, y), g.lineTo(x, y + 9); g.stroke();
  box(g, '#e6ebe6', w * 0.79, h * 0.03, w * 0.16, h * 0.64), cross(g, w * 0.87, h * 0.36, w * 0.055, '#2f9a5c'); for (const k of [0.09, 0.14, 0.19, 0.5, 0.55, 0.6]) box(g, '#7fae93', w * 0.81, h * k, w * 0.12, 2);
  box(g, '#e4d8cf', w * 0.8, h * 0.72, w * 0.13, h * 0.16), box(g, '#c0453f', w * 0.82, h * 0.78, w * 0.09, h * 0.07);
}
function awning(g, w, h) {
  ground(g, w, h, '#f0efe8'); const t = 'ΦΑΡΜΑΚΕΙΟ', n = t.length;
  for (let k = 0; k < n; k++) { const a = (k - (n - 1) / 2) / n; g.save(), g.translate(w * (0.5 + a * 0.86), h * (0.3 + a * a * 1.1)), g.rotate(a * 0.55), says(g, t[k], 0, 0, w * 0.1, 'plain', h * 0.3, '#8ccb86', 800), g.restore(); }
  cross(g, w * 0.5, h * 0.72, h * 0.17, '#8ccb86');
}
function travel(g, w, h) {
  ground(g, w, h, '#77717f'); for (const y of [0.24, 0.5, 0.75]) box(g, '#5f5967', 0, h * y, w, 2);
  says(g, 'KOTSIRIS', w * 0.34, h * 0.075, w * 0.56, 'plain', h * 0.115, '#c9cbe6', 800), says(g, 'KOTSIRIS', w * 0.335, h * 0.07, w * 0.56, 'plain', h * 0.115, '#2b3596', 800), says(g, 'travel', w * 0.82, h * 0.08, w * 0.3, 'brush', h * 0.12, '#5fc3d6');
  box(g, '#1c1113', w * 0.17, h * 0.15, w * 0.44, h * 0.075), says(g, 'ΚΑΤΑΚΟΛΟ', w * 0.39, h * 0.19, w * 0.4, 'plain', h * 0.058, '#ff4a35');
  shade(g, w * 0.13, h * 0.24, w * 0.74, h * 0.72, '#a9b2b2', '#59605f'); box(g, '#565b5e', w * 0.33, h * 0.24, 4, h * 0.72);
  wares(g, 41, w * 0.15, h * 0.45, w * 0.17, h * 0.2, ['#e8e6de', '#d8b43c', '#4f86b8', '#c4473c'], 16, w * 0.06);
  box(g, '#e9ebe8', w * 0.35, h * 0.26, w * 0.52, h * 0.13), box(g, '#2f3a40', w * 0.35, h * 0.4, w * 0.52, h * 0.1);
  box(g, '#7fb0bd', w * 0.36, h * 0.51, w * 0.5, h * 0.16), box(g, '#27343c', w * 0.38, h * 0.53, w * 0.46, h * 0.055); for (const x of [0.46, 0.76]) (g.fillStyle = '#20262a'), g.beginPath(), g.arc(w * x, h * 0.67, h * 0.022, 0, 7), g.fill();
  for (let r = 0; r < 3; r++) for (let k = 0; k < 8; k++) box(g, ['#e6e2cf', '#bfe0d8', '#e9d9a8', '#d9dfe8'][(k + r) % 4], w * (0.36 + 0.063 * k), h * (0.71 + 0.08 * r), w * 0.054, h * 0.068);
}
const chemistHouse = {
  name: 'patision-sifnou chemist', at: AT, seed: 23125, levels: 6, gf: 4.1, fh: 3.15, back: 1, first: 1, sun: true, paint: 0xe2dccd, slab: [0.2, 0xe8e4da],
  flats: { rail: 'ornate', iron: 0x6d6c66, cloth: 0x2f8462, stripes: false },
  ring: [[22.1, 8.7, 2], [24.6, 9.2, 2], [23.8, 16.2, 2], [26.1, 19.9, 0], [8.8, 18.8, 1], [9.3, 7.5, 0]],
  frames: { F: { wall: 4 } },
  storeys: { 4: [[0.6, 'blind'], [11, 'flats'], [11.31, 'blind']] },
  plain: [['F', 0, 0.35, -0.8, 4.1, 0, 0xddd7c9], ['F', 0.35, 4.75, -0.8, 4.1, 0, 0x1c6b43], ['F', 4.75, 7.3, -0.8, 4.1, 0, 0xa9a49c], ['F', 7.3, null, -0.8, 4.1, 0, 0x77717f]],
  panes: [],
  boxes: [['F', 4.8, 7.28, 3.35, 4.05, 0, 0.06, 0xdcd6c8], ['F', 5.4, 6.45, -0.2, 2.35, 0, 0.05, 0xa7adc0], ['F', 5.4, 6.45, 2.4, 3.1, 0, 0.04, 0x4c5358], ['F', 6.5, 6.85, 0, 3.1, 0, 0.04, 0x4c5358], ['F', 5.3, 6.95, 3.1, 3.2, 0, 0.1, 0x8a877f],
    ['F', 2.3, 3.1, 4.4, 5.05, 0.5, 0.85, 0xd3d1c9], ['F', 3.4, 4.2, 4.4, 5.05, 0.5, 0.85, 0xd3d1c9]],
  cloths: [['F', 0.45, 5.05, 4.06, 1.6, 1.3, 0xf0efe8], ['F', 0.8, 6.2, 10, 1.7, 1.1, 0x35936c], ['F', 7.6, 10.8, 7, 1.5, 1.4, 0x2a7a62], ['F', 0.8, 10.8, 16.5, 1.3, 0.4, 0x2d7a60]],
  boards: [['F', 0.36, 4.74, 0, 2.95, 0.05, 'patision-sifnou chemist', 0.15], ['F', 0.5, 5, 2.8, 4.02, 0, 'patision-sifnou awning', 0.1, 'cloth'], ['F', 0.45, 5.05, 2.42, 2.76, 1.63, 'patision-sifnou valance', 0.1], ['F', 7.35, 11.28, 0, 3.95, 0.05, 'patision-sifnou travel', 0.35]],
  pictures: { 'patision-sifnou chemist': [340, 229, chemist], 'patision-sifnou awning': [430, 125, awning], 'patision-sifnou valance': plate(400, 30, '#f0efe8', [['ΦΑΡΜΑΚΕΙΟ 258', 0.55, 'plain', 25, '#3d9a58']]), 'patision-sifnou travel': [360, 362, travel] },
  glows: [['F', 9.3, 1.3, 3, 2.4, 2, 1.2], ['F', 2.6, 1.3, 3, 2.4, 2, 0.9]],
  street: [0.6, 2.3, 4, 7.4, 9.1, 10.8].map((u) => ['bollard', 'F', u, 2.9]),
};

function tools(g, w, h) {
  ground(g, w, h, '#a28a72'); for (let y = 4; y < h * 0.34; y += 12) box(g, '#7d6853', 0, y, w, 2);
  shade(g, w * 0.3, h * 0.36, w * 0.4, h * 0.6, '#3d3a3c', '#17161a'); for (let k = 0; k < 14; k++) box(g, k % 3 ? '#cfd4da' : '#4a6fa8', w * (0.01 + 0.02 * k), h * 0.3, w * 0.008, h * 0.4);
  wares(g, 51, 0, h * 0.5, w * 0.3, h * 0.42, ['#c0392f', '#d9d4c8', '#c9702c', '#3d6a9a'], 60, w * 0.045), wares(g, 57, w * 0.7, h * 0.34, w * 0.29, h * 0.56, ['#c0392f', '#d9d4c8', '#3f8a5a', '#d9b23c'], 70, w * 0.04), wares(g, 61, w * 0.34, h * 0.4, w * 0.3, h * 0.2, ['#9a2a34', '#33405e', '#c9c4ba'], 16, w * 0.06);
}
const GREY = 0x85838a, MAGENTA = 0xa8175a;
const cafeHouse = {
  name: 'patision-sifnou creperie', at: AT, seed: 23124, levels: 5, gf: 4.5, fh: 3.2, back: 0, first: 1, sun: true, paint: 0xa8a29f, slab: [0.45, 0xa79c92],
  flats: { rail: 'bars', iron: 0x3c3a3c, cloth: 0xcdc6b4, stripes: false },
  ring: [[25.3, 19.8, 2], [25.1, 30.4, 0], [8.5, 29.9, 1], [8.8, 18.8, 0]],
  frames: { F: { wall: 2 }, B: { wall: 2, from: [0.5, -4], to: [5.7, -4] }, left: { wall: 2, from: [0.5, 0], to: [0.5, -4] }, right: { wall: 2, from: [5.7, -4], to: [5.7, 0] } },
  storeys: { 2: [[1.3, 'blind'], [11.1, 'flats']] },
  plain: [['F', 0, 0.5, -0.8, 4.5, 0, GREY], ['F', 0.5, 5.7, 4, 4.5, 0, GREY], ['F', 5.7, null, -0.8, 4.5, 0, GREY], ['B', 0, null, -0.8, 4.5, 0, 0x9c866f], ['left', 0, null, -0.8, 4.5, 0, 0xb5a793], ['right', 0, null, -0.8, 4.5, 0, 0x6f6a6c]],
  panes: [['F', 6.35, 11.05, 0.05, 3, 0.05, BIG, CAFE, 3]],
  boxes: [...[6.3, 7.85, 9.4, 10.95].map((u) => ['F', u, u + 0.1, -0.6, 2.35, 1.3, 1.4, 0xe6e4e0]), ['F', 6.3, 11.05, 1.1, 1.2, 1.31, 1.39, 0xe6e4e0], ['F', 6.3, 11.05, 2.27, 2.37, 1.31, 1.39, 0xe6e4e0],
    ...[0, 1, 2, 3, 4, 5].map((k) => ['F', 1.6 + 1.5 * k, 2.8 + 1.5 * k, 5.2, 5.45, 1.35, 1.6, 0xa03f45])],
  floors: [['F', [[0.5, 0], [5.7, 0], [5.7, -4], [0.5, -4]], 4.46, false, 0x8d857d]],
  cloths: [['F', 0.6, 5.6, 4.15, 0.7, 0.6, 0xd9caa0], ['F', 6.1, 11.05, 4.35, 1.5, 1.1, MAGENTA, 0.12], ['F', 1.6, 10.8, 7.5, 1.6, 0.7, 0xd2cbb9], ['F', 1.6, 10.8, 10.7, 1.6, 0.9, 0xd5cfc0], ['F', 1.6, 10.8, 13.9, 1.5, 0.3, 0xc9c3b2]],
  boards: [['B', 0.02, 5.18, 0, 3, 0.05, 'patision-sifnou tools', 0.2], ['F', 0.04, 0.46, 0.3, 3.9, 0.04, 'patision-sifnou trips', 0.05], ['F', 5.55, 6.65, 2.75, 3.5, 1.56, 'patision-sifnou creperie', 0.5]],
  pictures: {
    'patision-sifnou tools': [300, 174, tools], 'patision-sifnou trips': [36, 300, (g, w, h) => { ground(g, w, h, '#8fc6d2'); for (let k = 0; k < 16; k++) box(g, k % 4 === 3 ? '#5a5f86' : '#e8f3f4', 4, 6 + k * 18, w - 8, k % 4 === 3 ? 14 : 6); }],
    'patision-sifnou creperie': [150, 102, (g, w, h) => { ground(g, w, h, '#a8175a'); (g.fillStyle = '#8f8a84'), g.beginPath(), g.ellipse(w / 2, h / 2, w * 0.49, h * 0.49, 0, 0, 7), g.fill(), (g.fillStyle = '#efe8de'), g.beginPath(), g.ellipse(w / 2, h / 2, w * 0.45, h * 0.44, 0, 0, 7), g.fill(); says(g, 'CAFE CREPERIE', w / 2, h * 0.24, w * 0.6, 'slab', 13, '#5b2a30'), says(g, 'FRAMBOISE', w / 2, h * 0.78, w * 0.6, 'slab', 14, '#5b2a30'); for (const [x, y] of [[0.43, 0.48], [0.56, 0.46], [0.5, 0.58]]) (g.fillStyle = '#c4303c'), g.beginPath(), g.arc(w * x, h * y, 9, 0, 7), g.fill(); }],
  },
  hedges: [['F', 2.6, 5, 2.4, 0.5]],
  glows: [['F', 8.6, 1.5, 3.4, 2.6, 2, 1.2], ['B', 2.6, 1.3, 3, 2.4, 2, 1]],
  street: [...[0.6, 2.2, 6, 7.6, 10.4].map((u) => ['bollard', 'F', u, 2.9]), ['bush', 'F', 3.8, 2.4, 0.9], ['bush', 'F', 8.9, 2.4, 0.9]],
};

function fish(g, w, h) {
  const m = w / 6.9, Y = (y) => h - (y / 3.5) * h; ground(g, w, h, '#a9cfe6'); box(g, '#2f6fb0', 0, Y(1.15), w, h);
  shade(g, 0.1 * m, Y(2.7), 1.15 * m, 1.5 * m, '#8fa7b4', '#c9d2d2'); (g.fillStyle = '#6d7f8c'), g.beginPath(), g.ellipse(0.66 * m, Y(1.9), 0.45 * m, 0.2 * m, -0.5, 0, 7), g.fill(), (g.fillStyle = '#e6e2da'), g.beginPath(), g.ellipse(0.72 * m, Y(1.8), 0.3 * m, 0.08 * m, -0.5, 0, 7), g.fill();
  box(g, '#e8e0d6', 1.3 * m, Y(3.45), 3.05 * m, 0.6 * m), says(g, 'ΨΑΡΑΔΙΚΟ', 2.8 * m, Y(3.18), 2.7 * m, 'plain', 0.42 * m, '#c2343a', 800);
  shade(g, 1.35 * m, Y(2.85), 2.9 * m, 2.85 * m, '#8c8f8e', '#4a4e50'); box(g, '#d9dcda', 1.35 * m, Y(2.5), 2.9 * m, 0.9 * m);
  for (const x of [1.8, 2.7, 3.6]) (g.fillStyle = '#fff6dc'), g.beginPath(), g.arc(x * m, Y(2.45), 0.09 * m, 0, 7), g.fill();
  for (let r = 0; r < 3; r++) box(g, '#e9eeee', (1.5 + 0.12 * r) * m, Y(1.55 - 0.38 * r), 2.6 * m, 0.32 * m), wares(g, 70 + r, (1.55 + 0.12 * r) * m, Y(1.52 - 0.38 * r), 2.5 * m, 0.25 * m, ['#8d9ba4', '#c98a7c', '#66747e', '#b9c3c8'], 34, 0.2 * m);
  box(g, '#3f7fb4', 4.95 * m, Y(2.85), 1.1 * m, 1.75 * m); for (let r = 0; r < 4; r++) for (let k = 0; k < 2; k++) box(g, ['#b7c9cc', '#8fb0ba', '#cbb8b2'][(r + k) % 3], (5.02 + 0.5 * k) * m, Y(2.78 - 0.42 * r), 0.46 * m, 0.36 * m), box(g, '#5c7480', (5.1 + 0.5 * k) * m, Y(2.6 - 0.42 * r), 0.3 * m, 0.08 * m);
}
function fishSide(g, w, h) {
  ground(g, w, h, '#a9cfe6'); box(g, '#2f6fb0', 0, h * 0.72, w, h * 0.28); box(g, '#e6e6e0', w * 0.1, h * 0.27, w * 0.56, h * 0.43), shade(g, w * 0.13, h * 0.3, w * 0.5, h * 0.37, '#5d7078', '#2a3238');
  (g.fillStyle = '#23386f'), g.beginPath(), g.moveTo(0, 0), g.lineTo(w * 0.78, 0), g.lineTo(w * 0.72, h * 0.3), g.lineTo(w * 0.4, h * 0.24), g.lineTo(w * 0.06, h * 0.33), g.fill(); scrawl(g, 77, w * 0.12, h * 0.09, w * 0.52, h * 0.08, 7, '#dfe5ee', 4); scrawl(g, 83, w * 0.76, h * 0.42, w * 0.18, h * 0.12, 2, '#2a2c33', 3);
}
const posters = (g, w, h) => { ground(g, w, h, '#5c6b76'); shade(g, 6, 6, w - 12, h - 10, '#39434a', '#22282c'); for (let r = 0; r < 4; r++) for (let k = 0; k < 2; k++) box(g, (r + k) % 2 ? '#d9d6cf' : '#b7b3ac', w * (0.14 + 0.38 * k), h * (0.12 + 0.2 * r), w * 0.32, h * 0.16), box(g, '#4a4a4e', w * (0.18 + 0.38 * k), h * (0.15 + 0.2 * r), w * 0.22, h * 0.06); };
const LIME = 0xf0eee8, TILE = 0x9c5a40, BAND = 0x8f4a44, up = (f, u, a, y = 4.9, z = 6.5) => [f, u, u + a, y, z, 0.05, 'patision-sifnou sash'];
const fishHouse = {
  name: 'patision-sifnou fish', at: AT, seed: 7011, levels: 2, gf: 3.9, fh: 3.4, back: 0, first: 9, sun: true, paint: LIME, slab: [0.12, 0xcfcac0], worn: 0.12,
  ring: [[-6.2, -11.9, 1], [-6.4, -5, 1], [-16.8, -4.3, 1], [-17.3, -12, 0]],
  frames: { P: { wall: 0 }, S: { wall: 1 }, W: { wall: 2 } },
  storeys: { 0: [[6.9, 'blind']], 1: [[10.42, 'blind']], 2: [[7.72, 'blind']] },
  plain: [['P', 0, null, -0.8, 3.9, 0, 0xa9cfe6], ['S', 0, 7.4, -0.8, 3.9, 0, 0x93a4b2, 0.3], ['S', 7.4, null, -0.8, 3.9, 0, 0xa9cfe6], ['W', 0, null, -0.8, 3.9, 0, 0xcfccd0, 0.4]],
  panes: [['W', 2.4, 3.35, 0, 2.7, 0.05, DOOR]],
  boxes: [
    ['P', -0.02, 6.9, 3.78, 3.92, 0, 0.07, BAND], ['S', 7.4, 10.44, 3.78, 3.92, 0, 0.07, BAND], ['W', 0, 7.72, 3.78, 3.92, 0, 0.07, BAND],
    ['P', -0.3, 6.9, 7.2, 7.42, -0.2, 0.35, TILE], ['S', -0.3, 10.7, 7.21, 7.41, -0.2, 0.34, TILE], ['W', 0, 8, 7.2, 7.4, -0.2, 0.33, TILE],
    ['P', 1, 6.9, 7.3, 7.8, -8.9, -1, 0x935239], ['P', 2.2, 6.9, 7.7, 8.2, -7.6, -2.3, 0x8b4c36],
    ['P', 2.1, 4.4, 4, 4.14, 0, 0.85, 0xc9c5bc], ['S', 3.6, 7.3, 3.62, 3.8, 0, 0.9, 0xd2cec5], ['S', 0, 3.55, 3.72, 3.98, 0, 1, 0xe0ddd5],
  ],
  rails: [['P', 2.12, 4.38, 4.14, 0.9, 0.82, 'ornate', 0x7c7c78], ['S', 3.65, 7.25, 3.8, 0.95, 0.86, 'ornate', 0x7c7c78]],
  cloths: [['P', 0.1, 6.4, 3.77, 0.7, 0.28, 0x2c55a0]],
  boards: [up('P', 1.3, 0.8), up('P', 4.95, 0.8), up('S', 2.75, 0.8), up('S', 7.95, 0.85), up('W', 2.4, 0.8), up('W', 4.9, 0.8), up('P', 2.75, 1, 4.16), up('S', 5, 0.95, 3.82),
    ['P', 0.02, 6.88, 0, 3.45, 0.05, 'patision-sifnou fish', 0.3], ['S', 7.42, 10.4, 0, 3.6, 0.05, 'patision-sifnou fish side', 0.05], ['S', 1, 1.9, 0, 2.7, 0.05, 'patision-sifnou posters'], ['S', 2.45, 3.35, 0, 2.7, 0.05, 'patision-sifnou posters'],
    ['S', 3.95, 7.38, 0, 2.8, 0.05, 'patision-sifnou turquoise'], ['S', 3.95, 7.38, 2.8, 3.6, 0.05, 'patision-sifnou white slats'], ['S', 5.7, 6.6, 0.1, 2.6, 0.07, 'patision-sifnou posters'], ['S', 0.5, 2.6, 4.9, 6.6, 0.03, 'patision-sifnou spray'], ['S', 6.1, 7.8, 5, 6.5, 0.03, 'patision-sifnou spray'], ['W', 4.1, 7.4, 1, 2.4, 0.03, 'patision-sifnou mask'],
    ['P', 0.3, 0.85, 4.2, 4.55, 0.04, 'patision-sifnou name'], ['W', 6.9, 7.45, 3.2, 3.55, 0.04, 'patision-sifnou name'], ['S', 9.4, 9.95, 4.2, 4.55, 0.04, 'patision-sifnou name']],
  pictures: {
    'patision-sifnou fish': [510, 256, fish], 'patision-sifnou fish side': [220, 264, fishSide], 'patision-sifnou posters': [70, 200, posters], 'patision-sifnou turquoise': [150, 60, slats('#2fa6b8', '#1f8494', true, 9)], 'patision-sifnou white slats': [150, 30, slats('#dcdad2', '#a9a79f', true, 9)],
    'patision-sifnou sash': [70, 130, (g, w, h) => { ground(g, w, h, '#8f8a80'), shade(g, 7, 7, w - 14, h - 11, '#4e565c', '#22262b'), box(g, '#b5b0a5', w / 2 - 3, 7, 6, h - 11), box(g, '#b5b0a5', 7, h * 0.3, w - 14, 4); }],
    'patision-sifnou spray': [170, 130, (g, w, h) => { ground(g, w, h, '#d3cec4'), scrawl(g, 5, 6, 8, w - 12, h * 0.4, 5, '#55565c', 2.5), scrawl(g, 23, 14, h * 0.52, w * 0.8, h * 0.38, 4, '#55565c', 2.5); }],
    'patision-sifnou mask': [260, 110, (g, w, h) => { ground(g, w, h, '#cfccd0'); (g.strokeStyle = '#1f1d22'), (g.lineWidth = 4), g.beginPath(), g.ellipse(w * 0.1, h * 0.42, w * 0.065, h * 0.32, 0, 0, 7), g.stroke(); for (const x of [0.075, 0.125]) (g.fillStyle = '#1f1d22'), g.beginPath(), g.ellipse(w * x, h * 0.36, 4, 7, 0, 0, 7), g.fill(); box(g, '#1f1d22', w * 0.08, h * 0.58, w * 0.04, 3); scrawl(g, 91, w * 0.24, h * 0.1, w * 0.7, h * 0.16, 15, '#4a3a86', 3), scrawl(g, 97, w * 0.22, h * 0.3, w * 0.72, h * 0.14, 15, '#4a3a86', 3), scrawl(g, 99, w * 0.2, h * 0.5, w * 0.66, h * 0.18, 10, '#1f1d22', 4); }],
    'patision-sifnou name': [56, 36, (g, w, h) => { ground(g, w, h, '#2a55a4'); for (const [y, a] of [[0.2, 0.4], [0.45, 0.8], [0.7, 0.7]]) box(g, '#e8edf5', w * (0.5 - a / 2), h * y, w * a, 4); }],
  },
  glows: [['P', 2.9, 1.2, 3, 2.6, 2.1, 1.2]],
  street: [0.9, 2.7, 4.5, 6.3].map((u) => ['bollard', 'P', u, 2]),
};

const SKIN = 0xd2ab8e, DEEP = 3;
function jewels(g, w, h) {
  const m = w / 5.1, Y = (y) => h - (y / 4.1) * h; ground(g, w, h, '#cfa88c'); box(g, '#4b3a3a', 0.2 * m, Y(2.95), 4.7 * m, h); shade(g, 0.27 * m, Y(2.85), 4.55 * m, 2.75 * m, '#5a4a48', '#231d20');
  wares(g, 13, 0.35 * m, Y(1.7), 2.6 * m, 1.3 * m, ['#e6e2dc', '#c9b48a', '#d8c8c0', '#9aa4ac'], 60, 0.16 * m), wares(g, 17, 3.9 * m, Y(1.7), 0.85 * m, 1.3 * m, ['#e6e2dc', '#c9b48a', '#9aa4ac'], 24, 0.16 * m);
  box(g, '#a81f2c', 3.05 * m, Y(2.75), 0.75 * m, 2.7 * m), box(g, '#3a2226', 3.17 * m, Y(2.55), 0.5 * m, 1.7 * m);
  (g.fillStyle = '#8e1f2a'), g.beginPath(), g.moveTo(1.7 * m, Y(3)), g.lineTo(1.7 * m, Y(3.4)), g.arc(2.35 * m, Y(3.4), 0.65 * m, Math.PI, 0), g.lineTo(3 * m, Y(3)), g.fill(); box(g, '#3a2226', 1.72 * m, Y(3.3), 1.26 * m, 0.32 * m), says(g, 'Ρουμπίνι', 2.35 * m, Y(3.14), 1.15 * m, 'brush', 0.3 * m, '#f0e6d2');
}
function dim(g, w, h) { ground(g, w, h, '#3b3a38'); shade(g, 6, h * 0.34, w - 12, h * 0.62, '#4c5354', '#1b1d1f'); box(g, '#2c2e30', w * 0.06, h * 0.03, w * 0.8, h * 0.2); for (let r = 0; r < 4; r++) for (let k = 0; k < 3; k++) box(g, '#a9aaa6', w * (0.1 + 0.25 * k), h * (0.055 + 0.042 * r), w * 0.2, 3); box(g, '#1a0c0c', w * 0.1, h * 0.25, w * 0.42, h * 0.08), scrawl(g, 33, w * 0.13, h * 0.265, w * 0.36, h * 0.05, 5, '#ff3b2a', 3); box(g, '#707472', w * 0.55, h * 0.34, 4, h * 0.62); }
const rows = [0, 1, 2, 3, 4].map((k) => 5.4 + 3 * k);
const ruby = {
  name: 'patision-sifnou ruby', at: AT, seed: 7012, levels: 6, gf: 5.4, fh: 3, back: 0, first: 1, sun: true, paint: 0xbdb7ae, slab: [0.2, 0xc9c4bb], worn: 0.35,
  flats: { rail: 'bars', iron: 0x8a8882, cloth: 0x3a8a74, stripes: false },
  ring: [[-4.6, -26.2, 1], [-5.6, -11.9, 2], [-17.3, -12, 1], [-18.6, -27.6, 0], [-5.3, -27.3, 1], [-5.3, -26.2, 2]],
  frames: { T: { wall: 0 }, L: { wall: 2 }, A: { wall: 0, from: [0, -DEEP], to: [14.33, -DEEP] }, near: { wall: 0, from: [0, 0], to: [0, -DEEP] }, far: { wall: 0, from: [14.33, -DEEP], to: [14.33, 0] } },
  storeys: { 0: [[5.9, 'flats'], [10.2, 'blind'], [14.33, 'flats']], 1: [[11.7, 'blind']], 2: [[3, 'blind'], [7.3, 'flats', { rail: 'wall' }], [11, 'blind'], [15.65, 'flats', { rail: 'wall' }]] },
  plain: [['A', 0, 6.1, -0.8, 5.4, 0, SKIN], ['A', 6.1, 12.2, -0.8, 5.4, 0, 0x55514c], ['A', 12.2, null, -0.8, 5.4, 0, 0x86a53a], ['near', 0, null, -0.8, 5.4, 0, SKIN], ['far', 0, null, -0.8, 5.4, 0, 0x86a53a], ['L', 0, 10.4, -0.8, 5.4, 0, 0x6f675e, 0.5], ['L', 10.4, null, -0.8, 5.4, 0, 0x9d978d, 0.4]],
  panes: [['A', 7.4, 9, 0, 2.7, 0.05, DOOR], ['A', 12.5, 14.1, 0.1, 3, 0.05, SHOP, SMALL], ['L', 8, 9.1, 0, 3.4, 0.05, DOOR], ...rows.map((y, k) => ['L', 8, 10.2, y + 0.02, y + 2.95, 0.04, WINDOW, 0, 1, k + 1])],
  boxes: [
    ['T', 0.02, 0.65, -0.8, 4.5, -0.6, -0.02, SKIN], ['T', 5.7, 6.3, -0.8, 4.5, -0.6, -0.02, SKIN], ['T', 9.6, 10.3, -0.8, 4.5, -0.6, -0.02, 0xb9b3a8], ['T', 13.2, 13.9, -0.8, 4.5, -0.6, -0.02, 0xb9b3a8],
    ['T', 0, 6.3, 4.5, 5.38, -0.62, 0, SKIN], ['T', 6.3, 14.33, 4.5, 5.38, -0.62, 0, 0xc3b7a4],
    ...rows.flatMap((y) => [['T', 7.1, 8.95, y + 0.85, y + 2.4, 0, 0.05, 0x8a4c46], ['T', 7, 9.05, y + 0.72, y + 0.84, 0, 0.12, 0xc9c4bb]]),
    ['L', 11.1, 13.7, 1.2, 3.5, 0, 0.05, 0xc9c6be], ['L', 14.6, 15.6, 1.2, 3.5, 0, 0.05, 0xc9c6be], ['L', 0.2, 2.6, 0, 3.4, 0, 0.05, 0x5b5246], ['L', 3.7, 6.2, 1.2, 3.6, 0, 0.05, 0x34302d],
    ['T', 6.9, 8.2, 0.12, 1.25, 1.5, 2.3, 0x2f5a40], ['T', 6.85, 8.25, 1.25, 1.38, 1.45, 2.35, 0x274c36],
  ],
  floors: [['T', [[0, 0], [14.33, 0], [14.33, -DEEP], [0, -DEEP]], 5.36, false, 0xb59c86]],
  cloths: [['T', 0.5, 5.4, 11.2, 1.5, 0.8, 0x3a9a86]],
  boards: [['A', 0.8, 5.9, 0, 4.1, 0.05, 'patision-sifnou jewels', 0.3], ['T', 1.7, 4.3, 4.62, 5.22, 0.04, 'patision-sifnou ruby', 0.3], ['A', 9.2, 12.15, 0, 4, 0.05, 'patision-sifnou dim', 0.15], ['L', 3.3, 6.5, 3.75, 4.4, 0.1, 'patision-sifnou electric', 0.1], ['T', 9.65, 10.25, 0.8, 1.9, 0, 'patision-sifnou ruby tag']],
  pictures: {
    'patision-sifnou jewels': [350, 281, jewels], 'patision-sifnou dim': [160, 217, dim], 'patision-sifnou ruby': plate(300, 69, '#8a2a28', [['Ρουμπίνι', 0.52, 'brush', 60, '#ecdcb4']]),
    'patision-sifnou electric': plate(300, 61, '#d9b02c', [['ΗΛΕΚΤΡΟΛΟΓΙΚΟ ΥΛΙΚΟ', 0.3, 'plain', 24, '#27408c'], ['ΕΠΙΣΚΕΥΕΣ ΕΓΚΑΤΑΣΤΑΣΕΙΣ', 0.74, 'plain', 20, '#b3302a']]),
    'patision-sifnou ruby tag': [48, 88, (g, w, h) => { ground(g, w, h, '#b9b3a8'), scrawl(g, 15, 5, 8, w - 10, h - 16, 3, '#2a2a2e', 3); }],
  },
  glows: [['A', 3.3, 1.3, 3.4, 2.6, 2.1, 1.2], ['A', 10.7, 1.3, 2.6, 2.2, 2, 0.8]],
  street: [...[0.6, 2.4, 4.2].map((u) => ['bollard', 'T', u, 2]), ['mulberry', 'T', 9.4, 2, 1.1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '18_11': { 7011: fishHouse, 23126: opapHouse, 23125: chemistHouse, 7012: ruby, 23124: cafeHouse } };
