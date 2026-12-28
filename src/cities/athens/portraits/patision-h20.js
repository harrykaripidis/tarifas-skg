// Πατησίων, the supermarket block with the parking behind an arcade. Measured on Mapillary 604459854566065, 481085966683951, 767891777853657 and 749147102959462 (July 2022).
// The whole ground floor lies back behind five piers, so its shop wall and side wall stand on frames of their own.
import { BIG, DOOR, MARKET, OFFICE, ground, says } from './draw.js';

const AT = [36, -3668];
const GREY = 0x8e8e8a, PIER = 0x868683, INNER = 0x4c4a47, GROOVE = 0x6c6c69, WALL = '#85847f';
const BLUE = '#1b86b8';

const round = (g, x, y, w, h, r) => { g.beginPath(), g.moveTo(x + r, y), g.arcTo(x + w, y, x + w, y + h, r), g.arcTo(x + w, y + h, x, y + h, r), g.arcTo(x, y + h, x, y, r), g.arcTo(x, y, x + w, y, r), g.closePath(); };
function ab(g, w, h) {
  ground(g, w, h, WALL), round(g, 1, 1, w - 2, h - 2, w * 0.13), (g.fillStyle = BLUE), g.fill();
  says(g, 'A', w / 2, h * 0.29, w * 0.72, 'plain', h * 0.5, '#f6f8f8', 800);
  round(g, w * 0.1, h * 0.52, w * 0.8, h * 0.41, w * 0.08), (g.fillStyle = '#f6f8f8'), g.fill(), says(g, 'B', w / 2, h * 0.74, w * 0.6, 'plain', h * 0.43, BLUE, 800);
}
// The shadow under the letters is painted: they stand well off the wall and at noon it is half of what one sees.
function name(g, w, h) {
  ground(g, w, h, WALL);
  for (const [text, y, size, col, dark] of [['Βασιλόπουλος', 0.3, 0.54, '#c42a36', '#7f1822'], ['...και του πουλιού το γάλα!', 0.79, 0.25, '#2583b3', '#17506e']])
    for (const [d, c] of [[0.05, '#64635f'], [0.02, dark], [0, col]]) says(g, text, w / 2 + d * h * 0.4, h * (y + d), w * 0.985, 'plain', h * size, c, 800);
}
// The offices above are empty and to let: glass that mirrors the sky and stays dark at night.
const glass = (n) => (g, w, h) => { const f = g.createLinearGradient(0, 0, w * 0.4, h); f.addColorStop(0, '#5c7391'), f.addColorStop(0.6, '#8197ae'), f.addColorStop(1, '#4d5c70'), (g.fillStyle = f), g.fillRect(0, 0, w, h); (g.fillStyle = '#33363d'); for (let k = 0; k <= n; k++) g.fillRect((w * k) / n - 3, 0, 6, h); g.fillRect(0, 0, w, 6), g.fillRect(0, h - 4, w, 4); };
// The telephone number of the bill is left as strokes.
function toLet(g, w, h) {
  ground(g, w, h, '#e9eaec'); const t = 'ΕΝΟΙΚΙΑΖΕΤΑΙ', p = w / 7;
  for (let k = 0; k < 6; k++) says(g, t.slice(2 * k, 2 * k + 2), p * (k + 0.5), h * 0.3, p * 0.85, 'plain', h * 0.42, '#b8323c');
  (g.fillStyle = '#4a4c52'); for (let k = 0; k < 6; k++) g.fillRect(p * (k + 0.2), h * 0.66, p * 0.26, h * 0.2), g.fillRect(p * (k + 0.55), h * 0.66, p * 0.24, h * 0.2);
  g.fillRect(p * 6.2, h * 0.28, p * 0.6, h * 0.1), g.fillRect(p * 6.3, h * 0.52, p * 0.4, h * 0.08);
  (g.fillStyle = '#3c4452'); for (let k = 0; k <= 7; k++) g.fillRect(p * k - 1.5, 0, 3, h);
}
const disc = (g, x, y, r) => { (g.fillStyle = '#c62a2c'), g.beginPath(), g.arc(x, y, r, 0, 7), g.fill(), (g.fillStyle = '#eeeeea'), g.beginPath(), g.arc(x, y, r * 0.7, 0, 7), g.fill(), says(g, '10', x, y + 1, r * 1.2, 'plain', r * 0.9, '#222'); };
const arrow = (g, x, y, s) => { (g.fillStyle = '#f0f2f4'), g.fillRect(x - s * 0.12, y - s * 0.5, s * 0.24, s * 0.6), g.beginPath(), g.moveTo(x - s * 0.36, y), g.lineTo(x + s * 0.36, y), g.lineTo(x, y + s * 0.5), g.fill(); };
function parking(g, w, h) {
  ground(g, w, h, '#2b2927'); const y = h * 0.56, b = h * 0.4;
  (g.fillStyle = '#b92a2b'), g.fillRect(w * 0.02, y, w * 0.33, b), (g.fillStyle = '#26418c'), g.fillRect(w * 0.09, y, w * 0.19, b), says(g, 'ΕΞΟΔΟΣ', w * 0.185, y + b * 0.54, w * 0.17, 'plain', b * 0.72, '#e6a92e');
  (g.fillStyle = '#f0eeea'), g.fillRect(w * 0.032, y + b * 0.38, w * 0.045, b * 0.24), g.fillRect(w * 0.293, y + b * 0.38, w * 0.045, b * 0.24);
  disc(g, w * 0.405, y + b * 0.5, b * 0.5), disc(g, w * 0.61, y + b * 0.5, b * 0.5);
  (g.fillStyle = '#23272f'), g.fillRect(w * 0.38, h * 0.05, w * 0.27, h * 0.4), says(g, 'PARKING', w * 0.515, h * 0.26, w * 0.25, 'plain', h * 0.32, '#e8eaec');
  (g.fillStyle = '#26418c'), g.fillRect(w * 0.66, y, w * 0.33, b), says(g, 'ΕΙΣΟΔΟΣ', w * 0.825, y + b * 0.54, w * 0.2, 'plain', b * 0.72, '#e6a92e'), arrow(g, w * 0.69, y + b / 2, b * 0.8), arrow(g, w * 0.96, y + b / 2, b * 0.8);
}
const led = (g, w, h) => { ground(g, w, h, '#14181a'), says(g, 'P', w * 0.2, h * 0.55, w * 0.3, 'plain', h * 0.7, '#e8ecee'), says(g, '158', w * 0.64, h * 0.66, w * 0.5, 'plain', h * 0.5, '#3df06a'); };
const gate = (g, w, h) => { ground(g, w, h, '#2b2826'); (g.fillStyle = '#211f1d'); for (let y = 4; y < h; y += 9) g.fillRect(0, y, w, 3); };
function offers(g, w, h) {
  ground(g, w, h, '#77756f'), (g.fillStyle = '#23365c'), g.fillRect(w * 0.02, 0, w * 0.96, h * 0.24);
  for (let k = 0; k < 3; k++) { const x = w * (0.02 + 0.33 * k); (g.fillStyle = '#e9e7e2'), g.fillRect(x, h * 0.3, w * 0.3, h * 0.68), (g.fillStyle = '#c4292e'), g.fillRect(x + w * 0.04, h * 0.42, w * 0.2, h * 0.1), g.fillRect(x + w * 0.1, h * 0.72, w * 0.15, h * 0.14), (g.fillStyle = '#8e9aa0'), g.fillRect(x + w * 0.04, h * 0.57, w * 0.15, h * 0.1); }
}
function panel(g, w, h) {
  ground(g, w, h, '#81796f'), (g.fillStyle = '#3b2d28'), g.fillRect(w * 0.14, h * 0.3, w * 0.34, h * 0.32), (g.fillStyle = '#c98a4c'), g.fillRect(w * 0.2, h * 0.4, w * 0.12, h * 0.13), (g.fillStyle = '#b9483a'), g.fillRect(w * 0.34, h * 0.36, w * 0.1, h * 0.12);
  (g.fillStyle = '#d9d5cd'); for (const [x, y, a] of [[0.14, 0.18, 0.34], [0.14, 0.7, 0.26], [0.62, 0.22, 0.24]]) g.fillRect(w * x, h * y, w * a, h * 0.05);
  (g.strokeStyle = '#d9d5cd'), (g.lineWidth = 3), g.beginPath(), g.arc(w * 0.74, h * 0.52, w * 0.08, 0, 7), g.stroke();
}
const notice = (g, w, h) => { ground(g, w, h, '#b5642c'), (g.fillStyle = '#2b2a29'), g.fillRect(w * 0.09, h * 0.4, w * 0.82, h * 0.53), (g.fillStyle = '#e6e6e2'), g.fillRect(0, 0, w, h * 0.34), (g.fillStyle = '#25447e'), g.beginPath(), g.arc(w / 2, h * 0.17, h * 0.12, 0, 7), g.fill(); };
const bills = (g, w, h) => { ground(g, w, h, '#d9d6d0'); ['#c0403c', '#eceae6', '#4d4a4c', '#d99aa0', '#eceae6', '#7a7f86'].forEach((c, k) => { (g.fillStyle = c), g.fillRect(w * (0.06 + 0.48 * (k % 2)), h * (0.04 + 0.32 * (k >> 1)), w * 0.42, h * 0.28); }); };

const LOW = [5.65, 7.4], HIGH = [9.8, 11.5], IN = -3.6;
const market = {
  name: 'patision-h20 market', at: AT, seed: 12622, levels: 3, gf: 4.3, fh: 4.6, back: 0, first: 9, paint: GREY, slab: [0.2, GREY], worn: 0.2,
  ring: [[48.5, -24.1, 2], [47.9, -12.7, 2], [44.3, -12.4, 2], [44.2, 7.8, 2], [0.2, 8, 1], [0.3, -19.8, 2]],
  frames: { S: { wall: 3 }, W: { wall: 4 }, A: { wall: 4, from: [0, IN], to: [27.8, IN] }, end: { wall: 4, from: [0.02, 0], to: [0.02, IN] } },
  storeys: { 3: [[43.96, 'blind']], 4: [[27.8, 'blind']] },
  plain: [['A', 0, null, -0.8, 4.3, 0, INNER], ['end', 0, null, -0.8, 4.3, 0, 0x5a5956], ['S', 3.6, null, -0.8, 4.3, 0, 0x7a7975]],
  panes: [
    ['A', 14.6, 19.5, 0, 3.1, 0.05, BIG, MARKET, 3], ['A', 9.6, 10.8, 1, 2.9, 0.05, BIG, OFFICE], ['A', 22.6, 24.1, 0, 2.7, 0.05, DOOR], ['A', 24.3, 25.2, 1, 2.7, 0.05, BIG, MARKET],
  ],
  boxes: [
    ...[[0, 1.2], [7.8, 8.65], [13.2, 13.9], [19.25, 20], [26.9, 27.8]].map(([a, z]) => ['W', a, z, -0.8, 4.3, -0.7, 0, PIER]),
    ['W', 0, 27.8, 3.95, 4.3, -0.5, -0.01, GREY], ['S', 0.5, 3.6, 3.95, 4.3, -0.5, -0.01, GREY],
    ...[[0.1, 27.7, 8.45], [0.1, 8, 7.75], [20, 26.7, 7.75], [0.1, 27.7, 12.4], [0.1, 27.7, 9.3]].map(([a, z, y]) => ['W', a, z, y, y + 0.04, 0, 0.02, GROOVE]),
    ...[7.85, 19.7].map((u) => ['W', u, u + 0.04, 8.5, 13.4, 0, 0.022, GROOVE]), ...[1.1, 3.1, 5.1, 7.1, 20.3, 22.1, 24.1, 26.6].map((u) => ['W', u, u + 0.03, 4.3, 7.75, 0, 0.022, GROOVE]),
    ...[6.2, 8.45, 10.7].map((y) => ['S', 0.1, 30, y, y + 0.04, 0, 0.02, GROOVE]), ['S', 3.3, 3.42, 5.3, 12.6, 0, 0.12, 0x77776f], ['S', 9.6, 9.72, 5.3, 11.5, 0, 0.12, 0x77776f],
    // The roofed way in between this house and the pharmacy: the map has only a gap there.
    ['S', 0.03, 15, 4.5, 5.3, 0, 4.7, GREY], ['S', 0.1, 0.8, -0.8, 4.5, 4.1, 4.68, PIER], ['S', 9, 9.2, -0.8, 4.5, 0.02, 4.66, 0x3a3b3b],
    ['A', 26.2, 27.3, -0.8, 1.95, 0.06, 0.7, 0x44782f], ['A', 14.4, 19.7, 3.1, 3.5, 0, 0.1, 0x33292a],
    ['W', 25.4, 26.6, -0.8, 1.75, 0.1, 1.1, 0x9a2026],
  ],
  floors: [['W', [[0, 0], [27.8, 0], [27.8, IN], [0, IN]], 4.28, false, 0x5e5750]],
  boards: [
    ...[1.6, 3.6, 5.65, 20.7, 22.6, 24.6].flatMap((u) => [LOW, HIGH].map(([a, z]) => ['W', u, u + 0.88, a, z, 0.04, 'patision-h20 glass'])),
    ['W', 16.9, 17.9, 9.7, 11.6, 0.05, 'patision-h20 glass'], ['S', 7.3, 8.2, ...LOW, 0.04, 'patision-h20 glass'], ['S', 7.3, 8.2, ...HIGH, 0.04, 'patision-h20 glass'], ['S', 11.9, 19, 8.2, 9.9, 0.04, 'patision-h20 strip'],
    ['W', 8.2, 10.55, 4.55, 7.2, 0.3, 'patision-h20 ab', 0.35], ['W', 10.85, 20.1, 4.8, 7.1, 0.12, 'patision-h20 name'],
    ['W', 9.7, 16.9, 9.7, 11.6, 0.06, 'patision-h20 let'],
    ['A', 2, 8.4, 0, 2.75, 0.05, 'patision-h20 gate'], ['A', 2, 8.4, 2.75, 3.75, 0.08, 'patision-h20 parking', 0.15], ['A', 8.6, 9.4, 2.5, 2.9, 0.08, 'patision-h20 led', 0.5],
    ['A', 11.1, 14, 0.9, 2.9, 0.06, 'patision-h20 panel'], ['A', 21, 21.9, 0.9, 3.2, 0.06, 'patision-h20 notice'], ['end', 0.9, 3.3, 1, 2.5, 0.05, 'patision-h20 offers'],
    ...[[8, 8.45], [13.3, 13.75], [19.4, 19.85]].map(([a, z]) => ['W', a, z, 1, 1.9, 0.03, 'patision-h20 bills']),
  ],
  pictures: {
    'patision-h20 ab': [260, 293, ab], 'patision-h20 name': [700, 174, name], 'patision-h20 glass': [60, 116, glass(1)], 'patision-h20 strip': [280, 68, glass(5)],
    'patision-h20 let': [560, 148, toLet], 'patision-h20 gate': [160, 70, gate], 'patision-h20 parking': [640, 100, parking], 'patision-h20 led': [90, 45, led], 'patision-h20 panel': [260, 180, panel],
    'patision-h20 notice': [80, 204, notice], 'patision-h20 offers': [240, 150, offers], 'patision-h20 bills': [50, 100, bills],
  },
  glows: [['A', 17, 1.6, 3.4, 3, 2.4, 1.3], ['A', 10.5, 1.5, 3, 2.4, 2.4, 0.8]],
  street: [['clear', 'W', 13.1, 2.3, 1.5, 'tree'], ['clear', 'W', 22.7, 2.3, 1.5, 'tree'], ['clear', 'S', -2.5, 4.3, 1.5, 'tree']],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '18_12': { 12622: market } };
