// Σόλωνος with Πατούσα. Measured on Mapillary 120936047224416, 553739606191615, 157437020086236, 556981042384343, 765291321123843 (3 April 2022), 1008713836708460, 696281981520232 (2 April 2022),
// 928122964554365, 1010670433191120, 134810105723526 (March 2022) and 474260984227406, 492993322318359 (November 2021).
// The map has two storeys of old stone for 14803 and 3183 where blocks of the sixties stand. 13156 and 4893 stand on arcades: their ground floors have frames of their own, a pace behind the wall above.
import { BIG, CAFE, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [-221, -1159];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const range = (n) => [...Array(n).keys()];
/** The shader draws a window with wall round it, so the pane is a whole storey high and wider than the opening. */
const win = (f, a, z, y, fh, o, k) => [f, a - 0.45, z + 0.45, y + 0.02, y + fh - 0.02, o, WINDOW, 0, 1, k + 1];

const tag = (g, x, y, w, h, r, line, fill, thick) => {
  const n = Math.max(3, Math.round(w / h * 1.6)), b = w / n; (g.lineJoin = g.lineCap = 'round'), (g.strokeStyle = line), (g.lineWidth = thick);
  for (let k = 0; k < n; k++) {
    const m = 5 + Math.floor(r() * 4), turn = r() * 6, at = (q, far) => [x + b * (k + 0.5 + 0.72 * far * Math.cos(turn + q * 6.283 / m)), y + h * (0.5 + 0.55 * far * Math.sin(turn + q * 6.283 / m))];
    const far = range(m).map(() => 0.45 + 0.6 * r()); g.beginPath(), g.moveTo(...at(0, far[0]));
    for (let q = 1; q <= m; q++) r() < 0.5 ? g.lineTo(...at(q, far[q % m])) : g.quadraticCurveTo(...at(q - 0.5, 1.15), ...at(q, far[q % m]));
    if (fill) (g.fillStyle = fill), g.fill(); g.stroke(), g.beginPath(), g.moveTo(...at(1, 0.3)), g.lineTo(...at(3, 0.35)), g.stroke();
  }
};
const slats = (g, w, h, col, dark) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 4; y < h; y += 8) g.fillRect(0, y, w, 2); };
/** A roller shutter with scrawls over it: marks are [x, y, wide, high, line, fill, thickness], in parts of the picture. */
const shutter = (col, dark, seed, marks) => (g, w, h) => { slats(g, w, h, col, dark); const r = dice(seed); for (const [x, y, a, b, line, fill, t] of marks) tag(g, x * w, y * h, a * w, b * h, r, line, fill, t); (g.fillStyle = 'rgba(0,0,0,.16)'); for (let y = 4; y < h; y += 8) g.fillRect(0, y, w, 1.5); };
const peak = (g, w, h) => { shutter('#b9b9b2', '#8b8c86', 5, [[0.1, 0.1, 0.75, 0.13, '#3b4448', null, 2]])(g, w, h); for (const [x, y, c] of [[0.5, 0.3, '#3f9d98'], [0.32, 0.5, '#2c3a40'], [0.68, 0.5, '#4fb0a8']]) (g.strokeStyle = c), (g.lineWidth = 7), g.beginPath(), g.moveTo(w * (x - 0.3), h), g.lineTo(w * x, h * y), g.lineTo(w * (x + 0.3), h), g.stroke(); };
const painted = (g, w, h) => { slats(g, w, h, '#3c4a4c', '#2a3334'); (g.fillStyle = '#28486e'), g.fillRect(0, 0, w, h * 0.3), (g.fillStyle = '#c6b92c'), g.fillRect(0, h * 0.34, w, h * 0.05), (g.fillStyle = '#4f8a45'), g.fillRect(0, h * 0.39, w, h * 0.03); (g.fillStyle = '#8b9698'), g.beginPath(), g.ellipse(w * 0.55, h * 0.22, w * 0.22, h * 0.05, -0.3, 0, 7), g.fill(); tag(g, w * 0.04, h * 0.48, w * 0.92, h * 0.46, dice(9), '#14181a', '#7d8482', 7); };
const grille = (g, w, h) => { ground(g, w, h, '#17191b'); (g.fillStyle = '#2c3032'), g.fillRect(w * 0.06, h * 0.08, w * 0.4, h * 0.86), g.fillRect(w * 0.54, h * 0.08, w * 0.4, h * 0.86); (g.strokeStyle = 'rgba(150,150,145,.5)'), (g.lineWidth = 1), g.beginPath(); for (let x = -h; x < w; x += 9) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h); g.stroke(); (g.fillStyle = '#6d6a63'), g.fillRect(w * 0.48, 0, w * 0.04, h), g.fillRect(0, 0, w, 5); };
function useful(g, w, h) { ground(g, w, h, '#e8e6e0'), (g.fillStyle = '#7d1518'), g.fillRect(0, 0, w * 0.38, h), (g.fillStyle = '#140c0d'), g.beginPath(), g.ellipse(w * 0.2, h * 0.66, w * 0.15, h * 0.12, -0.2, 0, 7), g.fill(); says(g, 'Χρήσιμα', w * 0.68, h * 0.3, w * 0.5, 'brush', h * 0.36, '#b8202a'), says(g, 'Αντικείμενα', w * 0.69, h * 0.7, w * 0.56, 'brush', h * 0.36, '#b8202a'); }
function market(g, w, h) {
  ground(g, w, h, '#1a1719'); (g.fillStyle = '#5b2242'), g.fillRect(0, 0, w, h * 0.09); const r = dice(21), c = ['#c33b36', '#d9c04a', '#3f7d4b', '#e7e2d6', '#7a4a2c', '#4a74a8'];
  (g.fillStyle = '#d9d8d2'), g.fillRect(w * 0.42, h * 0.17, w * 0.56, h * 0.8);
  for (let y = 0; y < 6; y++) (g.fillStyle = '#4a4642'), g.fillRect(w * 0.43, h * (0.19 + 0.13 * y), w * 0.54, h * 0.11); for (let y = 0; y < 6; y++) for (let x = 0; x < 34; x++) { const a = h * (0.03 + 0.05 * r()), foot = h * (0.295 + 0.13 * y), s = w * (0.435 + 0.0157 * x); (g.fillStyle = c[Math.floor(r() * 6)]), g.fillRect(s, foot - a, w * 0.011, a), g.fillRect(s + w * 0.003, foot - a - h * 0.015, w * 0.005, h * 0.015); }
  for (let k = 0; k < 6; k++) (g.fillStyle = ['#3fb0c4', '#e8d23c', '#e85a7a', '#58b85a'][k % 4]), g.beginPath(), g.arc(w * (0.05 + 0.05 * (k % 2)), h * (0.35 + 0.1 * k), 13, 0, 7), g.fill();
  (g.fillStyle = '#3a4650'), g.fillRect(w * 0.18, h * 0.17, w * 0.2, h * 0.8), (g.fillStyle = '#d7dde0'), g.fillRect(w * 0.22, h * 0.3, w * 0.06, h * 0.14);
}
function leaf(g, w, h) { ground(g, w, h, '#efece4'), (g.strokeStyle = '#b3272d'), (g.lineWidth = 6), g.strokeRect(3, 3, w - 6, h - 6); (g.fillStyle = '#b3272d'), g.beginPath(); for (let k = 0; k < 14; k++) { const a = k * Math.PI / 7, q = k % 2 ? 0.12 : 0.3; g.lineTo(w * (0.5 + q * Math.sin(a)), h * (0.48 - q * Math.cos(a))); } g.fill(), g.fillRect(w * 0.48, h * 0.55, w * 0.04, h * 0.28); }
function planks(g, w, h) { const r = dice(3), c = ['#6b3f26', '#7d4c2c', '#5a3320', '#c49a2f', '#5f8b86', '#8d9a4a', '#6b3f26']; for (let y = 0; y < h; y += 13) for (let x = -40 * r(); x < w;) { const a = 40 + 90 * r(); (g.fillStyle = c[Math.floor(r() * 7)]), g.fillRect(x, y, a, 12); x += a; } }
const emblem = (g, w, h) => { ground(g, w, h, '#1f7560'), (g.fillStyle = '#eeeae0'), g.beginPath(), g.ellipse(w / 2, h / 2, h * 0.42, h * 0.45, 0, 0, 7), g.fill(), says(g, 'Α', w / 2, h * 0.42, w, 'slab', h * 0.5, '#b3272d'), says(g, 'ANDA', w / 2, h * 0.76, w, 'plain', h * 0.14, '#1f4f42'); };
const sushi = (g, w, h) => { ground(g, w, h, '#17171a'), (g.strokeStyle = '#e4e2dc'), (g.lineWidth = 3), g.beginPath(), g.arc(w * 0.4, h * 0.45, h * 0.32, 1.2, 4.6), g.stroke(), says(g, 'SUSHI & NOODLES', w * 0.62, h * 0.52, w * 0.56, 'plain', h * 0.2, '#e4e2dc'); };
const street = (name) => plate(158, 66, '#1f4c9a', [[name, 0.36, 'plain', 30, '#f2f2ee'], [name === 'ΣΟΛΩΝΟΣ' ? 'SOLONOS' : 'PATOUSA', 0.76, 'plain', 19, '#f2f2ee']]);

/** A balcony: slab, railing in front, and the two short sides. */
const balcony = (f, a, z, y, o, slab, kind, iron, side) => ({ boxes: [[f, a, z, y - 0.24, y, 0, o, slab], [f, a, a + 0.04, y + 0.1, y + 0.95, 0.05, o - 0.05, side], [f, z - 0.04, z, y + 0.1, y + 0.95, 0.05, o - 0.05, side]], rails: [[f, a, z, y, 1, o - 0.05, kind, iron]] });
const all = (list, key) => list.flatMap((b) => b[key]);

const STONE = 0xdcd6c9, MOSS = 0x56615a, SLAB = 0xc4bdb0, GLASS = 0xb9c6c2, BROWN = 0x67462f;
const cy = range(3).map((k) => 4.4 + 3.3 * k);
const capBalconies = cy.flatMap((y) => [balcony('S', 3.3, 21.6, y + 0.02, 1.25, SLAB, 'glass', GLASS, 0x9aa5a2), balcony('Q', 0.4, 4.1, y + 0.02, 1.1, SLAB, 'glass', GLASS, 0x9aa5a2), balcony('Q', 12.3, 15.6, y + 0.02, 1.1, SLAB, 'glass', GLASS, 0x9aa5a2)]);
const cappuccino = {
  name: 'solonos-patousa cappuccino', at: AT, seed: 14803, levels: 5, gf: 4.4, fh: 3.3, back: 1, first: 1, sun: false, paint: STONE, slab: [0.22, SLAB], worn: 0.25,
  ring: [[16, 20.6, 1], [4.9, 1.8, 1], [18.5, -7.2, 2], [34, 5.1, 0], [28.9, 10.4, 2], [27.4, 8.6, 2], [23.3, 11, 2], [24.9, 13.6, 0]],
  frames: { S: { wall: 0 }, Q: { wall: 1 }, W: { wall: 2 } },
  storeys: { 0: [[21.83, 'blind']], 1: [[16.31, 'blind']], 2: [[0.6, 'blind'], [6.6, 'flats'], [12.8, 'flats'], [19, 'flats'], [19.79, 'blind']] },
  flats: { rail: 'glass', iron: GLASS, cloth: false },
  plain: [['S', 0, 12.4, -0.8, 4.4, 0, MOSS], ['S', 12.4, null, -0.8, 4.4, 0, 0x8d897f], ['Q', 0, 10.2, -0.8, 4.4, 0, 0xcfc8ba], ['Q', 10.2, null, -0.8, 4.4, 0, MOSS], ['W', 0, null, -0.8, 4.4, 0, 0xc7bfb0]],
  panes: [
    ...cy.flatMap((y, k) => [['S', 3.6, 21.3, y + 0.1, y + 2.75, 0.04, BIG, OFFICE, 9, k + 1], win('S', 1, 2.4, y, 3.3, 0.04, k), win('Q', 1.2, 3.2, y, 3.3, 0.04, k), win('Q', 13, 14.8, y, 3.3, 0.04, k), ['Q', 4.5, 11.8, y + 1, y + 2.75, 1.04, BIG, OFFICE, 4, k + 1]]),
    ['Q', 0.6, 4, 0.5, 3.2, 0.05, BIG, CAFE], ['S', 12.9, 14.6, 0, 2.9, 0.05, DOOR], ['S', 15.2, 18, 0.2, 3.2, 0.05, BIG, SMALL],
    ['W', 0.5, 3.4, 0.1, 3, 0.05, BIG, CAFE], ['W', 5, 7.8, 0.1, 3, 0.05, BIG, CAFE], ['W', 16.4, 19.2, 0.7, 3, 0.05, SHOP, CAFE],
  ],
  boxes: [
    ...all(capBalconies, 'boxes'), ['Q', 4.2, 12.1, 4.42, 14.28, 0, 1, STONE],
    ...cy.flatMap((y, k) => [['Q', 4.2, 12.1, y - 0.02, y + 0.1, 1, 1.04, SLAB], ...[[6.35, 8.1], [8.2, 9.95]].slice(k ? 0 : 1).map(([a, z]) => ['Q', a, z, y + 1.05, y + 2.7, 1.05, 1.08, BROWN])]),
    ['Q', 4.4, 5.1, -0.8, 4.1, 0, 0.12, 0xd8d1c3], ['Q', 9.6, 10.2, -0.8, 4.1, 0, 0.12, 0xd8d1c3], ['Q', 9.8, 12, 3.3, 4.2, 0, 0.7, 0x747b77], ['Q', 5.15, 9.55, 3.2, 4.1, 0, 0.1, 0x55565a],
    ['S', 0, 12.4, 4.12, 4.36, 0, 0.12, 0x3f4944], ['Q', 12, 16.3, 4.12, 4.36, 0, 0.12, 0x3f4944],
    ...[0.45, 3.2, 5.85].map((u) => ['S', u, u + 0.07, 1.8, 2.1, 0, 0.12, 0xc99a2a]), ...[11.4, 15].map((u) => ['Q', u, u + 0.07, 1.8, 2.1, 0, 0.12, 0xc99a2a]),
    ['W', 8.6, 8.8, 2.6, 4.1, 0, 0.95, 0x1b1b1e], ['S', 0, 21.8, 14.32, 14.6, 0, 0.35, SLAB], ['Q', 0, 16.3, 14.33, 14.61, 0, 0.35, SLAB],
  ],
  rails: [...all(capBalconies, 'rails'), ...cy.map((y) => ['S', 0.95, 2.45, y + 0.2, 0.9, 0.12, 'bars', 0x9a9a95])],
  cloths: [['S', 0.4, 3.2, 4.1, 0.7, 0.35, 0x34383a], ['Q', 12.2, 15.8, 4.1, 0.7, 0.35, 0x34383a], ['Q', 0.2, 4.3, 4.1, 0.9, 0.4, 0x2b2d2f], ['W', 0, 8.2, 4.25, 2.2, 0.9, 0x1f7560], ['W', 16, 19.6, 4, 1, 0.45, 0x34373b]],
  boards: [
    ['S', 0.8, 2.8, 0, 3.05, 0.05, 'peak'], ['S', 3.65, 5.45, 0, 3.05, 0.05, 'mint'], ['S', 6.3, 8.6, 0, 3.05, 0.05, 'painted'], ['S', 9.2, 12.1, 0, 2.85, 0.05, 'grille'], ['S', 9.1, 12.2, 2.95, 3.95, 0.22, 'useful', 0.4],
    ['S', 1.5, 3.9, 3.3, 3.75, 0.1, 'sign', 0.15], ['Q', 12.1, 14.5, 3.3, 3.75, 0.1, 'sign', 0.15], ['Q', 11.9, 14.5, 0, 3.05, 0.05, 'red'], ['Q', 10.25, 11.05, 0, 3.05, 0.05, 'mint'], ['Q', 5.15, 9.55, 0, 3.15, 0.06, 'market', 0.45],
    ['S', 18.5, 21.4, 0, 3.1, 0.05, 'plainshut'], ['W', 10.4, 15.4, 0, 2.8, 0.05, 'silver'], ['W', 11, 14.6, 2.9, 3.8, 0.12, 'sushi', 0.3], ['W', 3.5, 4.95, 0, 3.2, 0.06, 'planks'], ['W', 7.85, 8.6, 0, 3.2, 0.06, 'planks'],
    ['Q', 0.05, 0.85, 2.7, 3.5, 0.35, 'leaf', 0.3], ['W', 3.4, 4.8, 3.45, 4.2, 0, 'emblem', 0, 'cloth'],
  ],
  pictures: {
    peak: [200, 296, peak], painted: [210, 269, painted], grille: [190, 190, grille], useful: [330, 106, useful], market: [380, 268, market], leaf: [80, 80, leaf], planks: [150, 200, planks], emblem: [130, 70, emblem], sushi: [300, 76, sushi],
    mint: [160, 270, shutter('#aab3ad', '#7f8984', 11, [[0.05, 0.12, 0.9, 0.12, '#a83a36', null, 3], [0.02, 0.34, 0.9, 0.24, '#33413f', null, 3], [0.05, 0.64, 0.9, 0.3, '#2f6f68', '#8fc4b8', 4]])],
    red: [240, 285, shutter('#b6b3ad', '#8a8882', 7, [[0, 0.1, 1, 0.12, '#b8402f', null, 4], [0.02, 0.18, 0.96, 0.32, '#b8402f', '#24262a', 6], [0.04, 0.54, 0.92, 0.42, '#1f2224', '#d2d0c9', 8]])],
    silver: [270, 150, shutter('#7f8482', '#5c6160', 13, [[0.05, 0.08, 0.9, 0.5, '#1f2224', '#a4a8a6', 6], [0.1, 0.65, 0.8, 0.28, '#3c8a7a', null, 4]])],
    plainshut: [180, 190, shutter('#6f7170', '#505352', 17, [[0.1, 0.4, 0.8, 0.3, '#c9c9c4', null, 3]])],
    sign: [350, 66, (g, w, h) => { ground(g, w, h, '#56615a'), says(g, 'CAPPUCCINO', w / 2, h * 0.58, w * 0.94, 'plain', h * 0.72, '#6d4d14', 800), says(g, 'CAPPUCCINO', w / 2, h * 0.52, w * 0.94, 'plain', h * 0.72, '#cf9f35', 800); }],
  },
  glows: [['Q', 7.4, 1.2, 3, 2.4, 1.8, 1.2], ['Q', 2.3, 1.2, 2.6, 2, 1.8, 1]],
};

const WHITE = 0xd3d2ce, MARBLE = 0x55534f, INNER = 0x625950;
const wy = range(4).map((k) => 5.2 + 3.2 * k);
const whiteBalconies = wy.flatMap((y) => [balcony('S', 0.2, 3.65, y + 0.02, 1.15, WHITE, 'bars', 0xb9bab8, 0xb9bab8), balcony('S', 7.25, 13, y + 0.02, 1.15, WHITE, 'bars', 0xb9bab8, 0xb9bab8), balcony('P', 3.4, 9.4, y + 0.02, 1.15, WHITE, 'bars', 0xb9bab8, 0xb9bab8)]);
const arcade = {
  name: 'solonos-patousa arcade', at: AT, seed: 13156, levels: 5, gf: 5.2, fh: 3.2, back: 0, first: 1, sun: false, paint: WHITE, slab: [0.22, WHITE], worn: 0.15,
  ring: [[-1.6, 7.2, 1], [6.2, 18.8, 0], [-1.9, 23.5, 0], [-3, 21.1, 0], [-9.5, 12.6, 1]],
  frames: { S: { wall: 0 }, P: { wall: 4 }, A: { wall: 0, from: [0, -2.9], to: [11.08, -2.9] }, B: { wall: 4, from: [2.9, -2.9], to: [9.57, -2.9] }, endS: { wall: 0, from: [0, 0], to: [0, -2.9] }, endP: { wall: 4, from: [9.57, -2.9], to: [9.57, 0] } },
  storeys: { 0: [[13.98, 'blind']], 4: [[9.57, 'blind']] },
  plain: [['A', 0, null, -0.8, 5.2, 0, INNER], ['B', 0, null, -0.8, 5.2, 0, INNER], ['endS', 0, null, -0.8, 5.2, 0, 0x8c8880], ['endP', 0, null, -0.8, 5.2, 0, 0xb8ad86]],
  panes: [
    ...wy.flatMap((y, k) => [win('S', 1, 2.8, y, 3.2, 0.04, k), win('S', 4.8, 6.3, y, 3.2, 0.64, k), win('S', 8.6, 10.4, y, 3.2, 0.04, k), win('P', 5.2, 7.2, y, 3.2, 0.04, k)]),
    ['A', 0.6, 3.4, 3.2, 4.6, 0.05, BIG, OFFICE, 2], ['A', 4, 6.6, 3.2, 4.6, 0.05, BIG, OFFICE, 2], ['A', 7.4, 10.4, 3.2, 4.6, 0.05, BIG, OFFICE, 2], ['A', 7.3, 9.6, 0.05, 2.6, 0.05, BIG, OFFICE, 2], ['B', 0.4, 3.4, 3.2, 4.6, 0.05, BIG, OFFICE, 2],
  ],
  boxes: [
    ...all(whiteBalconies, 'boxes'), ['S', 3.65, 7.25, 5.22, 18, 0, 0.6, 0xc6c5c1],
    ...[0.2, 3.9, 7.3, 11.2].map((u) => ['S', u, u + 0.65, -0.8, 5.2, -0.65, 0, MARBLE]), ['S', 13.2, 13.93, -0.8, 5.2, -0.75, -0.02, MARBLE], ['P', 7.6, 8.7, -0.8, 5.2, -0.65, 0, MARBLE], ['P', 9.1, 9.4, -0.8, 5.2, -0.3, 0, 0xd8d4ca],
    ['A', 0, 11, 2.7, 3.1, 0, 0.08, 0x78695a], ['B', 0, 3.6, 2.7, 3.1, 0, 0.08, 0x78695a], ['S', 0, 13.9, 4.95, 5.2, -0.3, 0, WHITE], ['P', 0.1, 9.5, 4.96, 5.19, -0.3, 0, WHITE],
    ['S', -0.1, 13.9, 18, 18.25, 0, 1.2, WHITE], ['P', 0, 9.5, 18.01, 18.24, 0, 1.15, WHITE],
  ],
  floors: [['S', [[0, 0], [13.98, 0], [13.98, -2.9], [0, -2.9]], 5.18, false, 0xcfcbc0], ['P', [[2.9, 0], [9.57, 0], [9.57, -2.9], [2.9, -2.9]], 5.18, false, 0xcfcbc0]],
  rails: all(whiteBalconies, 'rails'),
  boards: [['A', 4, 6.7, 0.1, 2.6, 0.06, 'scrawl'], ['A', 0.6, 3.3, 0.1, 2.6, 0.06, 'scrawl'], ['B', 0.2, 3.5, 0.1, 2.6, 0.06, 'gold'], ['B', 4.3, 6.5, 0, 4, 0.06, 'green', 0.1], ['P', 7.7, 8.6, 3.4, 3.75, 0.03, 'patousa'], ['S', 13.25, 13.88, 3.4, 3.65, 0.03, 'solonos']],
  pictures: {
    scrawl: [270, 250, shutter('#1d1d1f', '#141416', 23, [[0.05, 0.15, 0.9, 0.7, '#d8d6cf', null, 4], [0.2, 0.3, 0.6, 0.5, '#a9a7a0', null, 2]])], gold: [330, 250, shutter('#1b1b1c', '#131314', 29, [[0.03, 0.08, 0.94, 0.42, '#cfccc2', null, 4], [0.05, 0.45, 0.9, 0.48, '#c2a02e', null, 4]])],
    green: [200, 360, (g, w, h) => { ground(g, w, h, '#6fb48c'), (g.fillStyle = '#e6efe6'), g.fillRect(w * 0.12, h * 0.1, w * 0.76, h * 0.2); for (const x of [0.28, 0.72]) (g.fillStyle = '#3f8a62'), g.beginPath(), g.arc(w * x, h * 0.18, 15, Math.PI, 0), g.fill(), g.fillRect(w * x - 15, h * 0.18, 30, 16); (g.strokeStyle = '#3f8a62'), (g.lineWidth = 7), g.beginPath(), g.moveTo(w * 0.44, h * 0.14), g.lineTo(w * 0.56, h * 0.24), g.moveTo(w * 0.56, h * 0.14), g.lineTo(w * 0.44, h * 0.24), g.stroke(); g.save(), g.translate(w * 0.08, h * 0.4), g.beginPath(), g.rect(0, 0, w * 0.84, h * 0.6), g.clip(), shutter('#a9aca8', '#7d817e', 31, [[0.05, 0.3, 0.9, 0.5, '#2b2e2f', null, 5]])(g, w * 0.84, h * 0.6), g.restore(); }],
    patousa: street('ΠΑΤΟΥΣΑ'), solonos: street('ΣΟΛΩΝΟΣ'),
  },
  street: [...[0.3, 3].map((u) => ['bollard', 'P', u, 1.6])],
};

const CREAM = 0xe2c79c, PLASTER = 0xcfc8bb, IRON = 0x4a4642;
const ey = range(4).map((k) => 4.8 + 3.1 * k);
const creamBalconies = ey.map((y) => balcony('C', 0.95, 3.8, y + 0.02, 1, CREAM, 'bars', IRON, IRON));
const pcolumns = [[1.6, 0], [5, 1], [8.4, 0], [11.8, 1], [15.2, 0], [18.8, 1]];
const bonus = {
  name: 'solonos-patousa cream', at: AT, seed: 4893, levels: 5, gf: 4.8, fh: 3.1, back: 0, first: 1, sun: false, paint: CREAM, slab: [0.2, CREAM], worn: 0.1,
  ring: [[-29.7, 6.5, 0], [-28.3, -0.3, 2], [-26.8, 0, 2], [-20.1, -5.8, 2], [-28, -7.4, 0], [-25.9, -17.6, 1], [-13.8, -15.2, 1], [-6.5, -5, 1], [-7.4, -0.3, 1], [-25.2, 12.7, 0]],
  frames: { F: { wall: 5 }, N: { wall: 6 }, C: { wall: 7 }, P: { wall: 8 }, A: { wall: 8, from: [0, -3], to: [20.86, -3] }, K: { wall: 7, from: [1.18, -3], to: [3.6, -3] }, B: { wall: 6, from: [1.18, -3], to: [12.54, -3] }, endP: { wall: 8, from: [0, 0], to: [0, -3] }, endN: { wall: 6, from: [12.54, -3], to: [12.54, 0] } },
  storeys: { 5: [[0.4, 'blind'], [6.2, 'flats'], [12, 'flats'], [12.34, 'blind']], 6: [[12.54, 'blind']], 7: [[4.79, 'blind']], 8: [[22.04, 'blind']] },
  flats: { rail: 'bars', iron: IRON, cloth: 0xcfc6b2 },
  plain: [['F', 0, null, -0.8, 4.8, 0, PLASTER], ['A', 0, null, -0.8, 4.8, 0, 0xb5a98f], ['K', 0, null, -0.8, 4.8, 0, 0xb5a98f], ['B', 0, null, -0.8, 4.8, 0, 0xb5a98f], ['endP', 0, null, -0.8, 4.8, 0, 0xb5a98f], ['endN', 0, null, -0.8, 4.8, 0, 0xb5a98f]],
  panes: [
    ...ey.flatMap((y, k) => [win('N', 6, 7.4, y, 3.1, 0.04, k), win('C', 1.5, 3.2, y, 3.1, 0.04, k), ...pcolumns.filter(([, shut]) => !shut).map(([u]) => win('P', u, u + 1.4, y, 3.1, 0.04, k))]),
    ['B', 5, 8, 0.1, 3.2, 0.05, BIG, SMALL, 2], ['B', 8.6, 10.8, 0.1, 3.2, 0.05, BIG, SMALL], ['A', 9.5, 12.6, 0.1, 3.2, 0.05, BIG, SMALL, 2], ['A', 5.6, 7.2, 0, 2.7, 0.05, DOOR], ['F', 1, 4.4, 0.1, 3.4, 0.05, BIG, SMALL, 2], ['F', 5.2, 8.6, 0.1, 3.4, 0.05, BIG, SMALL, 2],
  ],
  boxes: [
    ...all(creamBalconies, 'boxes'), ...ey.flatMap((y) => pcolumns.filter(([, shut]) => shut).map(([u]) => ['P', u, u + 1.4, y + 0.9, y + 2.5, 0, 0.05, 0x6b4335])),
    ...ey.map((y) => ['N', 5.2, 5.8, y + 0.9, y + 1.4, 0, 0.35, 0xd6d6d0]),
    ...[0.15, 5.4, 9.8, 11.75].map((u) => ['N', u, u + 0.7, -0.8, 4.8, -0.7, 0, PLASTER]), ...[0.1, 4.2, 8.5, 12.8, 17.1, 21.15].map((u) => ['P', u, u + 0.7, -0.8, 4.8, -0.7, 0, PLASTER]),
    ['N', 0, 12.5, 4.3, 4.8, -0.3, 0, PLASTER], ['P', 0, 22, 4.3, 4.8, -0.3, 0, PLASTER], ['C', 0.05, 4.74, 4.31, 4.79, -0.3, 0, PLASTER],
    ['N', 0, 12.5, 17.2, 17.4, 0, 0.25, CREAM], ['P', 0, 22, 17.2, 17.4, 0, 0.25, CREAM], ['C', 0, 4.79, 17.21, 17.39, 0, 0.9, CREAM],
  ],
  floors: [['P', [[0, 0], [22.04, 0], [20.86, -3], [0, -3]], 4.78, false, 0xc9c0ae], ['C', [[0, 0], [4.79, 0], [3.6, -3], [1.18, -3]], 4.78, false, 0xc9c0ae], ['N', [[0, 0], [12.54, 0], [12.54, -3], [1.18, -3]], 4.78, false, 0xc9c0ae]],
  rails: [...all(creamBalconies, 'rails'), ...ey.flatMap((y) => [['N', 5.9, 7.5, y + 0.05, 0.95, 0.25, 'bars', IRON], ...pcolumns.filter(([, shut]) => !shut).map(([u]) => ['P', u - 0.15, u + 1.55, y + 0.05, 0.95, 0.3, 'bars', IRON])])],
  boards: [
    ['K', 0.05, 2.35, 0, 3, 0.05, 'teal'], ['K', 0.1, 2.3, 3.15, 3.85, 0.12, 'bonus', 0.35], ['A', 17.3, 20.5, 0, 3, 0.05, 'pale'], ['A', 17.6, 20.2, 3.15, 3.85, 0.12, 'bonus', 0.35], ['A', 13.4, 16.6, 0, 3, 0.05, 'teal'],
    ['B', 0.3, 3.9, 0, 3, 0.05, 'pale'], ['B', 0.6, 3.2, 3.15, 3.85, 0.12, 'bonus', 0.35], ['P', 21.2, 21.8, 3.45, 3.7, 0.03, 'patousa'], ['N', 0.2, 0.8, 3.45, 3.7, 0.03, 'solonos'],
    ['P', 21.17, 21.83, 0.2, 2.4, 0.02, 'bills'], ['N', 0.17, 0.83, 0.2, 2.4, 0.02, 'bills'], ['P', 17.12, 17.78, 0.2, 2.4, 0.02, 'bills'], ['N', 5.42, 6.08, 0.2, 2.4, 0.02, 'bills'],
  ],
  pictures: {
    bonus: [270, 73, (g, w, h) => { ground(g, w, h, '#b9b5ac'), (g.fillStyle = '#a3201f'), g.fillRect(5, 5, w * 0.27, h - 10), (g.fillStyle = '#2a2a2c'), g.fillRect(w * 0.29, 5, w * 0.69, h - 10), says(g, 'PC', w * 0.155, h * 0.54, w * 0.22, 'plain', h * 0.6, '#f2efe8', 800), says(g, 'BONUS', w * 0.635, h * 0.54, w * 0.62, 'plain', h * 0.6, '#f2efe8', 800); }],
    teal: [260, 300, shutter('#a5a39b', '#7e7c75', 37, [[0.02, 0.1, 0.96, 0.18, '#a8323a', null, 4], [0.03, 0.3, 0.94, 0.38, '#17191b', '#5fae9c', 6], [0.05, 0.74, 0.9, 0.2, '#c3b23c', null, 4]])], pale: [300, 280, shutter('#8f7570', '#6c5955', 41, [[0.03, 0.16, 0.94, 0.62, '#d9d4ca', null, 4], [0.1, 0.3, 0.7, 0.4, '#a8323a', null, 3]])],
    bills: [70, 230, (g, w, h) => { ground(g, w, h, '#cfc8bb'); const r = dice(43); for (let k = 0; k < 6; k++) (g.fillStyle = ['#ece9e1', '#d9d5ca', '#3c3a3a'][k % 3]), g.fillRect(w * (0.08 + 0.3 * r()), h * (0.42 + 0.08 * k), w * 0.5, h * 0.09); tag(g, 4, h * 0.05, w - 8, h * 0.13, r, '#2a2c33', null, 3), tag(g, 4, h * 0.24, w - 8, h * 0.1, r, '#a8323a', null, 3); }],
    patousa: street('ΠΑΤΟΥΣΑ'), solonos: street('ΣΟΛΩΝΟΣ'),
  },
};

const METAL = 0x7f8583, DARK = 0x3b3e40, PINK = 0xc9beb4;
const music = {
  name: 'solonos-patousa ribbons', at: AT, seed: 13157, levels: 4, gf: 5.6, fh: 3.2, back: 0, first: 9, sun: false, paint: PINK, slab: [0.2, PINK], worn: 0.15,
  ring: [[6.2, 18.8, 1], [11.2, 27.5, 0], [-1.4, 34.8, 2], [-6.4, 26.1, 0]],
  frames: { S: { wall: 0 }, A: { wall: 0, from: [0, -2.6], to: [10.03, -2.6] }, left: { wall: 0, from: [0, 0], to: [0, -2.6] }, right: { wall: 0, from: [10.03, -2.6], to: [10.03, 0] } },
  storeys: { 0: [[10.03, 'blind']] },
  plain: [['A', 0, null, -0.8, 5.6, 0, DARK], ['left', 0, null, -0.8, 5.6, 0, DARK], ['right', 0, null, -0.8, 5.6, 0, DARK]],
  panes: [...[7.2, 10.3, 13.4].map((y, k) => ['S', 0.6, 9.5, y, y + 1.45, 0.04, BIG, OFFICE, 8, k + 1]), ['A', 8.2, 9.5, 0, 2.5, 0.05, DOOR], ['A', 8.2, 9.5, 2.8, 3.7, 0.05, BIG, OFFICE, 2]],
  boxes: [
    ['S', 0, 10, 5, 7.05, 0, 0.12, METAL], ...range(6).map((k) => ['S', 1.6 + 1.4 * k, 1.63 + 1.4 * k, 5, 7.05, 0.12, 0.135, 0x4c5150]), ['S', 0, 10, 6, 6.03, 0.12, 0.13, 0x4c5150], ['S', 0, 10, 5, 5.6, -0.3, -0.01, METAL],
    ['S', 0.1, 1.2, -0.8, 5, -0.8, 0.1, 0x55595a], ['S', 9.4, 10, -0.8, 5, -0.8, 0.1, 0x55595a], ['S', 0, 0.4, 7.05, 15.2, 0, 0.12, 0xb9b2aa], ['S', 9.65, 10, 7.05, 15.2, 0, 0.12, 0xb9b2aa],
    ['S', 0, 10, 15.2, 15.5, 0, 1.6, 0x9a948d], ['S', 0, 10, 15.5, 15.62, 0, 1.66, 0x3f7f8c],
  ],
  floors: [['S', [[0, 0], [10.03, 0], [10.03, -2.6], [0, -2.6]], 5, false, 0xb9b3a8]],
  boards: [['A', 1.3, 3.5, 0, 3.9, 0.05, 'mesh'], ['A', 3.6, 5.6, 0, 3.9, 0.05, 'mesh'], ['A', 5.7, 7.8, 0, 3.9, 0.05, 'mesh'], ['A', 3.6, 5.6, 2.5, 3.3, 0.14, 'music', 0.2], ['S', 0.2, 1.1, 0.3, 3, 0.12, 'bills'], ['S', 9.42, 9.98, 0.3, 3, 0.12, 'bills']],
  pictures: { mesh: [170, 300, grille], music: plate(210, 84, '#8c8880', [['ΜΟΥΣΙΚΗ', 0.34, 'plain', 28, '#a3282a'], ['ΕΤΑΙΡΕΙΑ', 0.72, 'plain', 20, '#26282a']]), bills: [90, 270, (g, w, h) => { ground(g, w, h, '#55595a'); const r = dice(47); (g.fillStyle = '#dcdad3'), g.fillRect(w * 0.15, h * 0.2, w * 0.62, h * 0.2), g.fillRect(w * 0.2, h * 0.44, w * 0.6, h * 0.16); (g.fillStyle = '#3a3c40'); for (let k = 0; k < 7; k++) g.fillRect(w * 0.22, h * (0.23 + 0.022 * k), w * (0.3 + 0.18 * r()), 2); tag(g, 5, h * 0.68, w - 10, h * 0.2, r, '#3f9a68', null, 4); }] },
  street: [...[0.6, 3.1, 5.6, 8.2].map((u) => ['bollard', 'S', u, 1.6])],
};

const PALE = 0xdfdacd;
const sy = range(5).map((k) => 4.4 + 3 * k);
const square = {
  name: 'solonos-patousa square', at: AT, seed: 3183, levels: 7, gf: 4.4, fh: 3, back: 1, first: 1, sun: false, paint: PALE, slab: [0.2, PALE], worn: 0.2,
  ring: [[-5.3, -33.1, 2], [-0.1, -32.1, 2], [0.3, -33, 2], [16.4, -27, 1], [15.3, -21.5, 1], [12.7, -22, 1], [12.1, -19.1, 1], [-7.4, -23.1, 0]],
  frames: { H: { wall: 3 }, G: { wall: 4 }, E: { wall: 5 }, S: { wall: 6 } },
  storeys: { 3: [[5.61, 'blind']], 4: [[2.65, 'blind']], 5: [[2.96, 'blind']], 6: [[19.91, 'blind']] },
  plain: [['H', 0, null, -0.8, 4.4, 0, 0xcbbfa8], ['G', 0, null, -0.8, 4.4, 0, 0xcbbfa8], ['E', 0, null, -0.8, 4.4, 0, 0xcbbfa8], ['S', 0, null, -0.8, 4.4, 0, PALE]],
  panes: [...sy.map((y, k) => ['S', 0.9, 19, y + 0.95, y + 2.45, 0.04, BIG, OFFICE, 11, k + 1]), ['S', 0.9, 4.2, 0, 3.6, 0.05, BIG, SMALL, 2], ['S', 7.7, 10.6, 0.1, 3.3, 0.05, BIG, CAFE, 2], ['S', 11, 15, 0.1, 3.3, 0.05, BIG, CAFE, 3], ['S', 15.4, 19.3, 0.1, 3.3, 0.05, BIG, CAFE, 3], ['E', 0.3, 2.7, 0.1, 3.3, 0.05, BIG, CAFE], ['H', 0.5, 4.6, 0.1, 3.3, 0.05, BIG, CAFE, 2]],
  boxes: [...sy.map((y) => ['S', 0, 19.9, y - 0.05, y + 0.18, 0, 0.3, 0xe6e1d6]), ['S', 6.6, 7.4, -0.8, 4.3, 0, 0.12, 0xd6d0c2], ['S', 0, 0.8, -0.8, 4.3, 0, 0.12, 0xe2ddd1], ['S', 0.3, 1.2, 4.7, 5.3, 0.3, 0.65, 0xd2d2cc], ['S', 2.6, 3.5, 4.7, 5.3, 0.3, 0.65, 0xd2d2cc], ['S', 0, 19.9, 19.4, 19.62, 0, 0.5, 0xe6e1d6]],
  cloths: [['S', 8, 19.6, 4.1, 1.8, 0.7, 0xcfc8b6], ['E', 0.1, 2.8, 4.1, 1.6, 1, 0x4b3a30], ['H', 0.1, 5.5, 4.1, 1.8, 1.1, 0x55524e]],
  boards: [['S', 4.5, 6.4, 0, 3.4, 0.05, 'white']],
  pictures: { white: [200, 350, shutter('#cbc8bf', '#aeaba2', 53, [[0.05, 0.12, 0.9, 0.12, '#3f4a44', null, 3], [0.05, 0.3, 0.9, 0.24, '#2b2e2f', '#b9b7ae', 4], [0.05, 0.62, 0.9, 0.3, '#2b2e2f', null, 4]])] },
  glows: [['S', 13.5, 1.4, 3, 3, 2, 1.1], ['E', 1.5, 1.2, 2.8, 2, 1.8, 1]],
  // the eucalyptus of the little square has no kind of its own: a pine is as tall and as green in winter
  street: [['pine', 'S', 12.6, 11.4, 1.3], ['mulberry', 'S', 7.7, 6, 0.8], ['orange', 'S', 20.5, 1.9, 1.1], ['thicket', 'S', 10.2, 7.7, 0.45], ['thicket', 'S', 12.6, 7.4, 0.5], ['thicket', 'S', 14.9, 6.4, 0.4], ['bush', 'S', 10.6, 10, 1], ['bush', 'S', 14.4, 9, 1], ['planter', 'S', 1.8, 2.6], ['planter', 'S', 5.4, 2.6], ['thicket', 'E', 1.6, 2.1, 0.3]],
};

// All signs of a piece of the map share one sheet 4096 high, the lowest first to fall off it, and 17_22 is full: so what is only a pattern is kept small, and what is to be read is higher than the 64 of the common signs.
for (const p of [cappuccino, arcade, bonus, music, square]) for (const [k, [w, h, draw]] of Object.entries(p.pictures)) if (h > 140) { const a = Math.round(w * 0.6), b = Math.round(h * 0.6); p.pictures[k] = [a, b, (g) => { g.save(), g.scale(a / w, b / h), draw(g, w, h), g.restore(); }]; }

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_22': { 14803: cappuccino, 13156: arcade, 4893: bonus, 13157: music, 3183: square } };
