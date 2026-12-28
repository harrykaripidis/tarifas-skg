// Μάρνη with Βίκτωρος Ουγκώ and Βερανζέρου. Measured on Mapillary 1292270379669398, 909609961958637, 918304304393501, 1654980569086684, 1634707234444250 (August 2025), and on 115020587851760, 1145032476052428, 767355881231045,
// 507649364702987, 1253596402069491, 654381946011294 (2022) for what trees and cars hid later.
// The map has the tower on the south side too far north: rays from four photos put its front from the corner pillar to the side street, with an open pavement before it.
import { BIG, DOOR, MARKET, OFFICE, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [-868, -1178];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const slats = (g, x, y, w, h, col, dark) => { (g.fillStyle = col), g.fillRect(x, y, w, h), (g.fillStyle = dark); for (let k = y + 3; k < y + h; k += 7) g.fillRect(x, k, w, 2); };
/** Walls and shop windows need fewer pixels than signs: the whole corner has to stay under 1.2 million. */
const small = (k, [w, h, draw]) => [Math.round(w * k), Math.round(h * k), (g) => { g.save(), g.scale(k, k), draw(g, w, h), g.restore(); }];
/** Tags nobody can read. */
const scribble = (g, x, y, w, h, col, seed, n = 5, line = 4) => {
  const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = line), (g.lineJoin = 'round');
  for (let k = 0; k < n; k++) { const a = x + (w * k) / n, b = w / n; g.beginPath(), g.moveTo(a, y + h * r()); for (let j = 0; j < 4; j++) g.quadraticCurveTo(a + b * r(), y + h * r(), a + b * 1.1 * r(), y + h * r()); g.stroke(); }
};
/** Fat letters of a mural: blobs with an outline, no word. */
const blobs = (g, x, y, w, h, cols, edge, seed, n) => {
  const r = dice(seed), b = w / n;
  for (let k = 0; k < n; k++) {
    const a = x + b * k, t = y + h * 0.2 * r(); g.beginPath(), g.moveTo(a, y + h), g.lineTo(a + b * 0.1, t), g.quadraticCurveTo(a + b * 0.6, t - h * 0.12, a + b * 1.02, t + h * 0.1), g.lineTo(a + b * 0.8, y + h * 0.5), g.lineTo(a + b * 1.08, y + h), g.closePath();
    (g.fillStyle = cols[k % cols.length]), g.fill(), (g.strokeStyle = edge), (g.lineWidth = 6), g.stroke(), (g.fillStyle = edge), g.beginPath(), g.ellipse(a + b * 0.5, y + h * (0.4 + 0.2 * r()), b * 0.1, h * 0.1, 0.4, 0, 7), g.fill();
  }
};

const CRIMSON = 0x9c2440, CREAM = 0xe6d3a0, SAND = 0xe0ab68, GRANITE = 0x8b8580, SOFFIT = 0xdcc48c, IRON = 0x35322f;
const emptied = (note) => (g, w, h) => { // closed down in 2025: white cupboards behind the glass, the old notice still on one pane
  ground(g, w, h, '#a9a7a1'), (g.fillStyle = '#15191b'), g.fillRect(6, 6, w - 12, h - 12);
  const box = (x, y, a, b, col) => { (g.fillStyle = col), g.fillRect(w * x, h * y, w * a, h * b), (g.fillStyle = 'rgba(20,24,28,.45)'), g.fillRect(w * (x + a * 0.5), h * y, 2, h * b), g.fillRect(w * (x + a) - 5, h * y, 5, h * b); };
  if (note) box(0.36, 0.66, 0.2, 0.31, '#6f7678'), box(0.6, 0.56, 0.26, 0.1, '#6b5942'), box(0.6, 0.66, 0.26, 0.31, '#7e8586'), box(0.05, 0.72, 0.17, 0.25, '#8d9292'), box(0.27, 0.77, 0.26, 0.2, '#a0a4a2'), box(0.55, 0.74, 0.17, 0.23, '#949998');
  else box(0.05, 0.62, 0.2, 0.35, '#7b8283'), box(0.27, 0.74, 0.17, 0.23, '#989c9a'), box(0.72, 0.68, 0.2, 0.29, '#6f7677'), (g.strokeStyle = '#8a6a35'), (g.lineWidth = 6), g.strokeRect(w * 0.51, h * 0.66, w * 0.13, h * 0.14), g.strokeRect(w * 0.51, h * 0.8, w * 0.13, h * 0.16);
  (g.fillStyle = 'rgba(190,210,215,.07)'), g.beginPath(), g.moveTo(w * 0.45, 6), g.lineTo(w * 0.72, 6), g.lineTo(w * 0.45, h - 6), g.lineTo(w * 0.2, h - 6), g.fill();
  if (note) (g.fillStyle = '#d6d2ca'), g.fillRect(w * 0.05, h * 0.52, w * 0.26, h * 0.11), says(g, 'ΜΕΓΑΛΕΣ', w * 0.18, h * 0.55, w * 0.24, 'plain', h * 0.05, '#a32a2a'), says(g, 'ΠΡΟΣΦΟΡΕΣ', w * 0.18, h * 0.6, w * 0.24, 'plain', h * 0.05, '#a32a2a');
};
/** Petrol blue letters standing on the granite. */
const letters = (text) => (g, w, h) => { ground(g, w, h, '#58534f'), says(g, text, w / 2 + 2, h * 0.55, w * 0.96, 'slab', h * 0.8, '#2c2a29', 800), says(g, text, w / 2, h * 0.52, w * 0.96, 'slab', h * 0.8, '#17495a', 800); };
function alpha(g, w, h) {
  ground(g, w, h, '#77736d'), (g.fillStyle = '#25292b'), g.fillRect(0, 0, w, h * 0.24), says(g, 'ALPHA', w / 2, h * 0.1, w * 0.7, 'slab', h * 0.12, '#d9dcd8'), says(g, 'RESIDENCE', w / 2, h * 0.19, w * 0.66, 'plain', h * 0.05, '#c3c8c5');
  (g.fillStyle = '#c8ccca'), g.fillRect(w * 0.16, h * 0.29, w * 0.68, h * 0.7), (g.fillStyle = '#7f929b'), g.fillRect(w * 0.21, h * 0.32, w * 0.36, h * 0.64), g.fillRect(w * 0.62, h * 0.32, w * 0.18, h * 0.64);
}
function bd(g, w, h) {
  ground(g, w, h, '#57222f'), says(g, 'BD MARKET', w * 0.26, h * 0.34, w * 0.48, 'plain', h * 0.44, '#f1eeea', 800);
  (g.fillStyle = '#e9e6df'), g.fillRect(0, h * 0.64, w, h * 0.36), says(g, 'বিডি মার্কেট', w * 0.24, h * 0.82, w * 0.36, 'plain', h * 0.26, '#54303a'), says(g, 'BD MARKET', w * 0.8, h * 0.82, w * 0.34, 'plain', h * 0.28, '#54303a', 800);
  (g.fillStyle = '#e6c21f'), g.fillRect(w * 0.52, 0, w * 0.48, h * 0.62), says(g, 'ΠΑΝΤΟΠΩΛΕΙΟ', w * 0.75, h * 0.2, w * 0.4, 'plain', h * 0.24, '#a3261e', 800), says(g, 'BD MARKET', w * 0.75, h * 0.46, w * 0.3, 'plain', h * 0.18, '#a3261e');
  (g.fillStyle = '#2a0d10'), g.fillRect(w * 0.51, h * 0.6, w * 0.12, h * 0.2), says(g, 'OPEN', w * 0.57, h * 0.7, w * 0.1, 'plain', h * 0.15, '#ff4a3c');
}
function goods(g, w, h) {
  ground(g, w, h, '#1b1d20'); const r = dice(23), col = ['#a8473a', '#c79c3f', '#4d7f9b', '#d2cdbf', '#5e8a5b', '#7b5a86'];
  for (const [a, z] of [[0.02, 0.27], [0.55, 0.86]]) for (let y = 0; y < 6; y++) { (g.fillStyle = '#8d8c86'), g.fillRect(w * a, h * (0.2 + 0.13 * y), w * (z - a), 3); for (let x = w * a; x < w * z - 9; x += 11) (g.fillStyle = col[(r() * 6) | 0]), g.fillRect(x, h * (0.2 + 0.13 * y) - h * 0.08, 9, h * 0.08); }
  (g.fillStyle = '#0e1012'), g.fillRect(w * 0.3, h * 0.06, w * 0.2, h * 0.94); for (let k = 0; k < 6; k++) (g.fillStyle = ['#d07a2a', '#c43a2f', '#d8c13a'][k % 3]), g.beginPath(), g.arc(w * (0.51 + 0.03 * (k % 2)), h * (0.2 + 0.09 * k), 9, 0, 7), g.fill();
  (g.fillStyle = '#e4e1d9'), g.fillRect(w * 0.88, 0, w * 0.12, h); for (let y = 0; y < 4; y++) for (let x = 0; x < 2; x++) (g.fillStyle = '#c9c3b8'), g.fillRect(w * (0.888 + 0.056 * x), h * (0.02 + 0.2 * y), w * 0.046, h * 0.17), (g.strokeStyle = '#3a3432'), (g.lineWidth = 4), g.beginPath(), g.moveTo(w * (0.9 + 0.056 * x), h * (0.04 + 0.2 * y)), g.lineTo(w * (0.925 + 0.056 * x), h * (0.16 + 0.2 * y)), g.stroke();
  (g.fillStyle = '#b9bab5'); for (const x of [0, 0.28, 0.52, 0.86]) g.fillRect(w * x, 0, 5, h);
}
function silver(g, w, h) {
  ground(g, w, h, '#d9a05c'), scribble(g, w * 0.02, h * 0.04, w * 0.2, h * 0.18, '#4b3a78', 3, 3), scribble(g, w * 0.34, h * 0.05, w * 0.2, h * 0.14, '#b52a28', 5, 4, 3), scribble(g, w * 0.62, h * 0.03, w * 0.28, h * 0.12, '#c0392b', 8, 6, 3);
  (g.fillStyle = '#2f8a63'); for (const x of [0.12, 0.4, 0.68, 0.9]) g.beginPath(), g.ellipse(w * x, h * 0.36, w * 0.06, h * 0.12, 0, 0, 7), g.fill();
  blobs(g, w * 0.03, h * 0.34, w * 0.92, h * 0.66, ['#b6b0a8', '#a9a39c', '#bdb8b0'], '#2c2a2c', 14, 8);
}
function back(g, w, h) { ground(g, w, h, '#1d1c1c'); const r = dice(6); (g.fillStyle = '#d5d2ca'), g.fillRect(0, 0, w, h * 0.13), says(g, 'BD MARKET', w * 0.27, h * 0.07, w * 0.42, 'plain', h * 0.09, '#54303a', 800), (g.fillStyle = '#2a0d10'), g.fillRect(w * 0.54, h * 0.01, w * 0.46, h * 0.11), says(g, 'MARKET', w * 0.77, h * 0.065, w * 0.4, 'plain', h * 0.08, '#ff4a3c'); for (let k = 0; k < 40; k++) (g.fillStyle = ['#8f5a3a', '#6f7f86', '#b9a24a', '#a33f36'][k % 4]), g.fillRect(w * (0.06 + 0.85 * r()), h * (0.3 + 0.12 * (k % 5)), 14, h * 0.08); (g.fillStyle = '#8f8b84'), g.fillRect(w * 0.48, h * 0.13, 5, h); }
/** A door on to a balcony. */
const leaf = (left, right) => (g, w, h) => { ground(g, w, h, '#d8d2c4'); [left, right].forEach((c, k) => (c === 'glass' ? ((g.fillStyle = '#4a5358'), g.fillRect(w * (0.06 + 0.46 * k), h * 0.03, w * 0.42, h * 0.95), (g.fillStyle = '#c9c4b6'), g.fillRect(w * (0.1 + 0.46 * k), h * 0.05, w * 0.18, h * 0.9)) : slats(g, w * (0.06 + 0.46 * k), h * 0.03, w * 0.42, h * 0.95, c, 'rgba(0,0,0,.3)'))); };

const five = [0, 1, 2, 3, 4], at1 = (k) => 4.1 + 3.1 * k;
const HALF = 1.2, IN = -0.327, R = 1.244, OUT = 1.1, TURN = 74.75;
const bow = (deg) => [HALF + (R + OUT) * Math.sin((deg * Math.PI) / 180), IN + (R + OUT) * Math.cos((deg * Math.PI) / 180)];
const chords = [0, 1, 2, 3, 4].map((k) => [-TURN + (2 * TURN * k) / 5, -TURN + (2 * TURN * (k + 1)) / 5]);
const band = (f, a, z, y) => [[f, a, z, y - 0.35, y + 0.5, 0, OUT, CRIMSON], [f, a, z, y - 0.5, y - 0.35, 0, OUT - 0.06, SOFFIT]];
const dima = {
  name: 'marni-ougko dima', at: AT, seed: 24058, levels: 6, gf: 4.1, fh: 3.1, back: 0, first: 9, paint: CREAM, slab: [0.2, 0xdcc48c],
  ring: [[10.2, -16.5, 1], [-5.4, -5.9, 1], [-7.225, -7.463, 1], [1.4, -25.6, 0]],
  frames: { M: { wall: 0 }, C: { wall: 1 }, V: { wall: 2 }, ...Object.fromEntries(chords.map(([a, z], k) => ['c' + k, { wall: 1, from: bow(a), to: bow(z) }])) },
  storeys: { 0: [[18.86, 'blind']], 1: [[2.4, 'blind']], 2: [[20.08, 'blind', { tint: SAND }]] },
  plain: [['M', 0, null, -0.8, 4.1, 0, GRANITE], ['C', 0, null, -0.8, 4.1, 0, GRANITE], ['V', 0, 12.2, -0.8, 4.1, 0, 0xd9a05c], ['V', 12.2, null, -0.8, 4.1, 0, 0x7f7873]],
  panes: [
    ...five.flatMap((k) => [['M', 5.4, 7.8, at1(k), at1(k) + 3.05, 0.04, WINDOW, 0, 1, k + 1], ['M', 9.5, 11.9, at1(k), at1(k) + 3.05, 0.04, WINDOW, 0, 1, k + 1], ['V', 6.2, 8.6, at1(k), at1(k) + 3.05, 0.04, WINDOW, 0, 1, k + 1]]),
    ['V', 16.7, 19.1, 0.4, 3.1, 0.05, SHOP, SMALL],
  ],
  rounds: [
    ['C', HALF, IN, R, -0.8, 4.1, GRANITE, -TURN, TURN, null], ['C', HALF, IN, R, 4.1, 19.6, CREAM, -TURN, TURN, null],
    ['C', HALF, IN, R + 0.05, 0.4, 3.2, 0, -52, 8, SHOP, 2, SMALL, 0], ['C', HALF, IN, R + 0.05, 0.1, 3.2, 0, 22, 62, SHOP, 1, SMALL, 0],
    ...five.flatMap((k) => [['C', HALF, IN, R + OUT, at1(k) - 0.35, at1(k) + 0.5, CRIMSON, -TURN, TURN], ['C', HALF, IN, R + OUT - 0.06, at1(k) - 0.5, at1(k) - 0.35, SOFFIT, -TURN, TURN]]),
    ['C', HALF, IN, R + OUT - 0.3, 19.55, 19.85, 0xe9dcb4, -TURN, TURN],
  ],
  boxes: [
    ...five.flatMap((k) => [...band('M', 0, k ? 4.7 : 14, at1(k)), ...(k ? band('M', 12.9, 16.6, at1(k)) : []), ...band('V', 9, 20.08, at1(k)), ...band('V', 0, 2.9, at1(k))]),
    ...[1, 2, 3, 4].map((k) => ['M', 3.7, 4.5, at1(k) + 1.9, at1(k) + 2.5, 0, 0.35, 0xd9dad6]), ['M', 4.7, 5.5, 5.1, 5.7, 0, 0.35, 0xd9dad6], ['M', 11.8, 12.6, 5.1, 5.7, 0, 0.35, 0xd9dad6],
    ['V', 7.4, 8.4, 2.9, 3.5, 0, 0.4, 0xb8a98c], ['V', 10, 11, 2.95, 3.55, 0, 0.4, 0xb8a98c], ['V', 3.6, 4.7, 2.6, 3.4, 0, 0.45, 0xd5d0c4],
    ['M', 0, 18.86, 19.55, 19.85, 0, 0.8, 0xe9dcb4], ['V', 0, 20.08, 19.55, 19.85, 0, 0.5, 0xe9dcb4], ['M', 7, 9.5, 2.95, 3.05, 0, 0.4, 0x9a968d],
  ],
  rails: [
    ...five.flatMap((k) => [['M', 0, k ? 4.7 : 14, at1(k) + 0.5, 0.42, OUT - 0.04, 'bars', IRON], ['V', 9, 20.08, at1(k) + 0.5, 0.42, OUT - 0.04, 'bars', IRON], ...chords.map((_, i) => ['c' + i, 0, 1.2, at1(k) + 0.5, 0.42, -0.04, 'bars', IRON])]),
    ['M', 8, 17.2, -0.1, 0.95, 3.3, 'bars', 0x3d3a36],
  ],
  boards: [
    ['M', 0.9, 3.8, 0.1, 3.05, 0.06, 'emptied'], ['M', 4.4, 6.8, 0.1, 3.05, 0.06, 'cleared'], ['M', 0.05, 1.4, 3.08, 3.54, 0.05, 'dima'], ['M', 2.2, 6.1, 3.08, 3.54, 0.05, 'club'], ['V', 12.5, 15.1, 3.1, 3.54, 0.05, 'dima'], ['V', 15.8, 19.6, 3.1, 3.54, 0.05, 'club'],
    ['M', 7.2, 9.4, 0, 2.95, 0.06, 'alpha', 0.1], ['M', 9.9, 16.2, 2.55, 3.55, 0.14, 'bd', 0.4], ['M', 9.9, 16.9, 0, 2.55, 0.06, 'goods', 0.3],
    ['V', 5, 12.15, 0, 2.7, 0.05, 'silver'], ['V', 0.7, 3.6, 0, 2.9, 0.06, 'back', 0.25],
    ...five.flatMap((k) => [['M', 2.1, 3.5, at1(k) + 0.05, at1(k) + 2.4, 0.05, k % 2 ? 'half' : 'glazed'], ['V', 10.6, 12.1, at1(k) + 0.05, at1(k) + 2.4, 0.05, 'brown'], ['V', 14.6, 16.1, at1(k) + 0.05, at1(k) + 2.4, 0.05, k % 2 ? 'brown' : 'half'], ['V', 17.8, 19.2, at1(k) + 0.05, at1(k) + 2.4, 0.05, 'glazed'], ['V', 0.8, 2.2, at1(k) + 0.05, at1(k) + 2.4, 0.05, 'half'], ['V', 4.4, 5.1, at1(k) + 0.9, at1(k) + 2.4, 0.05, 'glazed'], ['M', k ? 14 : 12.8, k ? 15.4 : 13.8, at1(k) + 0.05, at1(k) + 2.4, 0.05, 'half']]),
  ],
  pictures: {
    emptied: small(0.66, [280, 285, emptied(true)]), cleared: small(0.66, [280, 285, emptied(false)]), dima: [220, 72, letters('DIMA S.A.')], club: [420, 72, letters('Fashion Club')],
    alpha: small(0.75, [220, 295, alpha]), bd: [660, 105, bd], goods: small(0.66, [640, 232, goods]), silver: small(0.6, [640, 242, silver]), back: small(0.66, [260, 260, back]), brown: [84, 140, leaf('#7a3f33', '#7a3f33')], half: [84, 140, leaf('#7a3f33', 'glass')], glazed: [84, 140, leaf('glass', 'glass')],
  },
  street: [['mulberry', 'M', 7.3, 2.6, 1], ['mulberry', 'M', 13.4, 2.6, 1.15]],
  glows: [['M', 13, 1.2, 3, 3, 1.9, 1.3]],
};

const WHITE = 0xe4e2dc, GREY = 0x9b9994, PEACH = 0xcfa88c;
function bet(g, w, h) {
  ground(g, w, h, '#1a2a3d'), (g.fillStyle = '#0f7f8c'), g.fillRect(0, 0, w, h * 0.16), says(g, 'ΟΠΑΠ', w * 0.16, h * 0.085, w * 0.2, 'plain', h * 0.12, '#f2f6f5', 800);
  const r = dice(9); for (let k = 0; k < 9; k++) (g.fillStyle = ['#2f6fa8', '#3c89b5', '#24507c'][k % 3]), g.fillRect(w * (0.04 + 0.105 * k), h * (0.26 + 0.1 * r()), w * 0.08, h * 0.2); (g.fillStyle = '#e8c72c'), g.fillRect(w * 0.42, h * 0.5, w * 0.12, h * 0.06);
  (g.fillStyle = '#4b5258'), g.fillRect(0, h * 0.72, w, h * 0.28), (g.fillStyle = '#a9adab'); for (let k = 0; k <= 4; k++) g.fillRect((w - 6) * (k / 4), h * 0.16, 6, h);
}
function curtains(g, w, h) { ground(g, w, h, '#1e1d1b'); for (const s of [0, 1]) for (let k = 0; k < 6; k++) { const x = (t) => (s ? w - t : t); (g.strokeStyle = k % 2 ? '#c9c79e' : '#b0ae85'), (g.lineWidth = w * 0.045), g.beginPath(), g.moveTo(x(w * (0.03 + 0.07 * k)), 0), g.quadraticCurveTo(x(w * (0.03 + 0.05 * k)), h * 0.5, x(w * (0.02 + 0.018 * k)), h * 0.75), g.stroke(); } (g.fillStyle = '#4d6b45'); for (const x of [0.25, 0.4, 0.72]) g.beginPath(), g.ellipse(w * x, h * 0.8, w * 0.1, h * 0.13, 0, 0, 7), g.fill(); (g.fillStyle = '#d8d5cd'), g.fillRect(0, 0, w, 5), g.fillRect(0, 0, 5, h), g.fillRect(w - 5, 0, 5, h); }
function mural(g, w, h) { ground(g, w, h, '#8f8b86'), blobs(g, 0, h * 0.12, w * 0.46, h * 0.88, ['#3d6fa0', '#d8b52e', '#4f9ab0', '#c9573a'], '#20242c', 31, 4), blobs(g, w * 0.46, h * 0.1, w * 0.54, h * 0.9, ['#a82f34', '#b8433c', '#8f2a3a'], '#2a1a20', 12, 4), (g.fillStyle = '#7fae8c'); for (let k = 0; k < 12; k++) g.beginPath(), g.arc(w * (0.04 + 0.085 * k), h * 0.1, 8, 0, 7), g.fill(); }
const three = [0, 1, 2], up = (k) => 4.4 + 3.05 * k;
const hotel = {
  name: 'marni-ougko vergina', at: AT, seed: 24057, levels: 4, gf: 4.4, fh: 3.05, back: 0, first: 9, paint: WHITE, slab: [0.2, 0xc9c7c1],
  ring: [[24.5, -26.3, 1], [10.2, -16.5, 0], [1.4, -25.6, 1], [3.3, -31.1, 0]],
  frames: { M: { wall: 0 }, V: { wall: 2 } },
  storeys: { 0: [[17.34, 'blind']], 2: [[5.82, 'blind', { tint: PEACH, worn: 0.5 }]] },
  plain: [['M', 0, null, -0.8, 4.4, 0, 0xbab6af], ['V', 0, null, -0.8, 4.4, 0, GREY, 0.5]],
  panes: [...three.flatMap((k) => [['M', 0.7, 3.1, up(k), up(k) + 3, 0.04, WINDOW, 0, 1, k + 1], ['M', 10.2, 12.6, up(k), up(k) + 3, 0.04, WINDOW, 0, 1, k + 1], ['V', 1.4, 3.8, up(k), up(k) + 3, 0.04, WINDOW, 0, 1, k + 1]]), ['M', 6.2, 7.5, 0, 2.6, 0.05, DOOR], ['M', 15, 17, 0.2, 2.7, 0.05, SHOP, SMALL]],
  boxes: [
    ['M', -0.1, 14, 3.75, 3.95, 0, 1, 0x8d8b87], ...[1, 2].map((k) => ['M', 3.3, 10, up(k) - 0.2, up(k) + 0.65, 0, 1, 0xb3b1ac]), ['M', 3.3, 10, 13.2, 13.45, 0, 1.1, 0x9f9d98], ['M', 3.3, 10, 4.4, 5, 0, 0.9, 0xb3b1ac],
    ...[1, 2].flatMap((k) => [4.2, 6.5, 8.7].map((u) => ['M', u, u + 0.75, up(k) + 1.9, up(k) + 2.45, 0, 0.35, 0xdcdcd8])), ['M', 10.6, 11.4, 4.45, 5, 0, 0.35, 0xcfcfca],
    ['M', 14.4, 17.34, 4.1, 4.35, 0, 1.1, 0xd6d3cc], ['M', 14.4, 14.9, -0.8, 4.1, 0, 0.12, 0xcfc4ae], ['M', 0, 17.34, 13.5, 13.75, 0, 0.3, WHITE], ['V', 0, 5.82, 13.5, 13.72, 0, 0.35, 0x8a7c70],
  ],
  rails: [['M', 14.5, 17.3, 4.35, 0.95, 1.05, 'bars', IRON], ['M', 0.4, 17, -0.1, 0.95, 3.3, 'bars', 0x3d3a36]],
  boards: [
    ['M', 0.15, 5.5, 0, 3, 0.06, 'bet', 0.4], ['M', 5.9, 10.4, 2.95, 3.55, 0.06, 'vergina', 0.15], ['M', 8, 10.4, 0.25, 2.8, 0.06, 'curtains', 0.15], ['M', 10.9, 13.4, 0, 2.65, 0.06, 'roller'], ['M', 11.3, 13.1, 2.8, 3.45, 0.1, 'psilika'], ['M', 13.55, 14.35, 0.4, 2.4, 0.04, 'tags'],
    ['V', 0, 5.8, 0, 2.2, 0.05, 'mural'], ['V', 3, 4, 2.4, 3.4, 0.05, 'grille'], ...[1, 2].flatMap((k) => [['M', 5, 6.4, up(k) + 0.05, up(k) + 2.4, 0.05, 'door'], ['M', 7.2, 8.6, up(k) + 0.05, up(k) + 2.4, 0.05, 'door']]), ['M', 5.2, 8.4, 4.9, 6.9, 0.05, 'door'],
  ],
  pictures: {
    bet: small(0.66, [535, 300, bet]), vergina: plate(440, 76, '#b5b0a8', [['HOTEL ✺ VERGINA', 0.54, 'slab', 54, '#9a6a2c']]), curtains: small(0.66, [260, 276, curtains]), roller: [200, 212, (g, w, h) => slats(g, 0, 0, w, h, '#8d8b88', '#6a6866')],
    psilika: [200, 72, (g, w, h) => { ground(g, w, h, '#d9d2c6'), says(g, 'ΨΙΛΙΚΑ - ΤΣΙΓΑΡΑ', w / 2, h * 0.24, w * 0.9, 'plain', 24, '#a52a35', 800), (g.fillStyle = '#23508c'), g.fillRect(0, h * 0.48, w, h * 0.52), says(g, 'ΑΝΑΨΥΚΤΙΚΑ - ΠΑΓΩΤΑ', w / 2, h * 0.74, w * 0.9, 'plain', 19, '#eef0f0'); }],
    tags: [80, 200, (g, w, h) => { ground(g, w, h, '#bab6af'); for (let k = 0; k < 4; k++) scribble(g, 6, h * (0.06 + 0.23 * k), w - 12, h * 0.16, ['#2b2a2c', '#2b2a2c', '#a4574a', '#3a4a6a'][k], 7 + k, 3, 3); }],
    mural: small(0.66, [580, 220, mural]), grille: [80, 80, (g, w, h) => { ground(g, w, h, '#d9d6d0'), (g.fillStyle = '#1b1a1a'), g.fillRect(6, 6, w - 12, h - 12), (g.fillStyle = '#6a3a34'); for (let k = 1; k < 5; k++) g.fillRect(w * 0.2 * k - 2, 6, 4, h - 12); }], door: [84, 140, leaf('glass', 'glass')],
  },
  street: [['mulberry', 'M', 0.3, 2.6, 0.95], ['mulberry', 'M', 4.3, 2.6, 1], ['mulberry', 'M', 9.3, 2.6, 0.7], ['mulberry', 'M', 14.2, 2.6, 1]],
  glows: [['M', 2.8, 1.2, 3, 2.6, 1.9, 1.2]],
};

/** The bags of the luggage shops hang from the ceiling and stand in rows. */
function bags(g, w, h) { // painted much darker than the goods are: the arcade is black in the photos, and the game lights the picture up
  ground(g, w, h, '#09090a'); const r = dice(41), col = ['#131217', '#1b161a', '#111a24', '#2a1217', '#0e1f22', '#1d181d', '#2b1424', '#17171b'];
  for (let y = 0; y < 5; y++) for (let x = -10; x < w; x += 25) { const a = x + 9 * r(), b = h * (0.02 + 0.125 * y) + 8 * r(), s = 20 + 8 * r(); (g.fillStyle = col[(r() * 8) | 0]), g.beginPath(), g.moveTo(a, b + 34), g.lineTo(a, b + 8), g.quadraticCurveTo(a + s / 2, b - 6, a + s, b + 8), g.lineTo(a + s, b + 34), g.fill(), (g.fillStyle = 'rgba(150,150,165,.12)'), g.fillRect(a + 3, b + 20, s - 6, 2); }
  for (let x = 6; x < w - 26; x += 33) { const t = h * (0.7 + 0.07 * r()); (g.fillStyle = ['#12343d', '#2c1633', '#55261c', '#141519', '#431119', '#5f4316'][(r() * 6) | 0]), g.fillRect(x, t, 27, h * 0.97 - t), (g.fillStyle = 'rgba(0,0,0,.35)'), g.fillRect(x + 8, t, 2, h * 0.97 - t), g.fillRect(x + 17, t, 2, h * 0.97 - t), (g.strokeStyle = '#4b4b4e'), (g.lineWidth = 2), g.strokeRect(x + 8, t - 13, 11, 13); }
}
const CASES = [0x1c6570, 0xa04836, 0x4b2a5c, 0x26272b, 0x9b9ea2, 0x74202d, 0xa8712a, 0x213b59];
const cases = (f, a, z, o) => Array.from({ length: Math.floor((z - a) / 0.6) }, (_, k) => [f, a + 0.6 * k, a + 0.6 * k + 0.47, 0.06, 0.62 + 0.14 * ((k * 5) % 3), o, o + 0.28, CASES[(k * 3 + 1) % 8]]);
const eight = [0, 1, 2, 3, 4, 5, 6, 7], fl = (k) => 5.2 + 3 * k;
const tower = {
  name: 'marni-ougko tower', at: AT, seed: 7139, levels: 9, gf: 5.2, fh: 3, back: 0, first: 9, paint: 0xd9dad7, slab: [0.2, 0xd9dad7],
  ring: [[4.1, 29.1, 0], [5.8, 18.2, 2], [5.8, 14.6, 0], [2.3, 9.8, 1], [16.3, 13.3, 1], [12, 30.5, 0]],
  frames: { N: { wall: 3 }, E: { wall: 4 }, A: { wall: 3, from: [0, -3.8], to: [9.87, -3.8] }, end: { wall: 3, from: [9.87, -3.8], to: [14.43, 0] } },
  storeys: { 3: [[14.43, 'blind']], 4: [[17.73, 'blind']] },
  plain: [['A', 0, null, -0.8, 5.2, 0, 0x2f2c2b], ['end', 0, null, -0.8, 5.2, 0, 0x2a2726], ['E', 0, 13.93, -0.8, 5.2, 0, 0x8d8983, 0.4]],
  panes: eight.flatMap((k) => [['N', 0.3, 14.1, fl(k) + 0.95, fl(k) + 2.55, 0.05, BIG, OFFICE, 6, k + 1], ['E', 0.3, 17.4, fl(k) + 0.95, fl(k) + 2.55, 0.05, BIG, OFFICE, 7, k + 1]]),
  boxes: [
    ...eight.flatMap((k) => [['N', -0.35, 14.43, fl(k) + (k ? -0.4 : 0.05), fl(k) + 0.9, 0, 0.35, 0xe6e6e2], ['E', 0, 17.72, fl(k) + (k ? -0.39 : 0.06), fl(k) + 0.89, 0, 0.35, 0xe6e6e2]]),
    ['N', -0.35, 14.43, 28.8, 29.6, 0, 0.35, 0xe6e6e2], ['E', 0, 17.72, 28.81, 29.59, 0, 0.35, 0xe6e6e2], ['N', 0, 14.43, 4.7, 5.2, -0.4, 0.05, 0x77736d], ['E', 13.93, 17.68, 4.7, 5.19, -0.4, 0.05, 0x77736d],
    ...[0.02, 4.7, 9.3, 13.4].map((u) => ['N', u, u + 0.6, -0.8, 4.7, -0.6, 0, 0xcfccc6]), ...cases('N', 9, 13.2, 0.3), ...cases('A', 6, 9.4, 0.5),
    ['N', 13.45, 13.95, 0, 1.5, 0.06, 0.4, 0xd9b01f],
  ],
  floors: [['N', [[0, 0], [14.43, 0], [9.87, -3.8], [0, -3.8]], 5.18, false, 0x8f8b85]],
  rails: [['N', 9.4, 14.2, -0.1, 0.95, 4, 'bars', 0x3d3a36]],
  boards: [['A', 0.3, 4.4, 0, 3.1, 0.06, 'pink'], ['A', 4.8, 9.7, 0, 3.7, 0.06, 'bags', 0.05], ['end', 0.2, 5.1, 0, 3.7, 0.06, 'bags', 0.05], ['N', 8.6, 13.4, 5.35, 6.05, 0.4, 'ochre'], ['N', 13.45, 13.95, 1.55, 3.3, 0.03, 'posters']],
  pictures: {
    bags: small(0.66, [480, 362, bags]), pink: small(0.66, [330, 250, (g, w, h) => { slats(g, 0, 0, w, h, '#77767a', '#5a595d'), blobs(g, w * 0.06, h * 0.3, w * 0.86, h * 0.62, ['#c77f9b', '#d9d6dc', '#b05a7c'], '#2a2030', 19, 4); }]),
    ochre: [380, 72, (g, w, h) => { ground(g, w, h, '#8a5a1c'), scribble(g, w * 0.08, h * 0.2, w * 0.84, h * 0.6, '#e8b93a', 27, 9, 5); }],
    posters: [50, 175, (g, w, h) => { ground(g, w, h, '#b9b6b0'); const r = dice(77); for (let k = 0; k < 16; k++) (g.fillStyle = ['#4f86a6', '#d6d8d6', '#3b617c', '#a9b7bd'][k % 4]), g.fillRect(w * 0.7 * r(), h * 0.9 * r(), 18, 22); }],
  },
  street: [['mulberry', 'N', 11.8, 2.9, 1.15], ['mulberry', 'N', 5.6, 2.7, 1]],
  glows: [['end', 2.6, 1.2, 3, 2.6, 2, 1.1]],
};

const MAUVE = 0xb7a69c, BROWN = 0x6b5c55, PALE = 0xc9c4bd, floor5 = (k) => 6.9 + 3.05 * k;
function mini(g, w, h) { ground(g, w, h, '#cfd6d4'); for (const [a, z] of [[0, 0.27], [0.7, 1]]) for (let k = 0; k < 10; k++) (g.fillStyle = ['#b5643f', '#7f9a4a', '#c79a45', '#8f3f34', '#d8cbb0'][(k * 3) % 5]), g.fillRect(w * (a + 0.02 + ((z - a - 0.03) * (k % 5)) / 5), h * (0.14 + 0.4 * ((k / 5) | 0)), w * 0.045, h * 0.32); (g.fillStyle = '#e9e4da'), g.beginPath(), g.ellipse(w * 0.48, h * 0.5, w * 0.22, h * 0.62, 0, 0, 7), g.fill(), says(g, 'HOSSEN', w * 0.48, h * 0.36, w * 0.3, 'plain', h * 0.34, '#b02a3a', 800), says(g, 'Mini Market', w * 0.48, h * 0.72, w * 0.3, 'plain', h * 0.28, '#2d3f78'); }
const flats7138 = {
  name: 'marni-ougko mauve', at: AT, seed: 7138, levels: 6, gf: 6.9, fh: 3.05, back: 0, first: 9, paint: MAUVE, slab: [0.2, 0xb0a8a2],
  ring: [[5.8, 14.6, 2], [4.2, 16.3, 2], [5.8, 18.2, 0], [4.7, 25.5, 2], [1.5, 22.8, 2], [-2.9, 26.2, 0], [-10.5, 18.2, 1], [2.3, 9.8, 0]],
  frames: { M: { wall: 6 }, A: { wall: 6, from: [-0.17, -3.5], to: [13.8, -3.5] }, left: { wall: 6, from: [0, 0], to: [-0.17, -3.5] }, right: { wall: 6, from: [13.8, -3.5], to: [13.8, 0] } },
  storeys: { 6: [[15.31, 'blind']] },
  plain: [['A', 0, null, -0.8, 4, 0, 0x2c2827], ['left', 0, null, -0.8, 4, 0, 0x272322], ['right', 0, null, -0.8, 4, 0, 0x7a726c], ['M', 13.8, null, -0.8, 4, 0, 0xa39a93], ['M', 0, null, 4, 6.9, 0, BROWN]],
  panes: [['M', 0.3, 13.5, 4.55, 6.25, 0.05, BIG, OFFICE, 8, 1], ...five.slice(0, 4).flatMap((k) => [['M', 3.4, 5.8, floor5(k), floor5(k) + 3, 0.04, WINDOW, 0, 1, k + 1], ['M', 7.6, 10, floor5(k), floor5(k) + 3, 0.04, WINDOW, 0, 1, k + 1]])],
  boxes: [
    ...[0, 3, 6.65, 10, 13.4].map((u) => ['M', u + 0.01, u + 0.4, -0.8, 4, -0.5, 0, PALE]), ['M', 0, 13.8, 4, 4.45, 0, 0.12, 0x5a4e4a], ['M', 0, 13.8, 6.35, 6.7, 0, 0.12, 0x5a4e4a], ['M', 0, 13.8, 3.8, 4, -0.4, 0, 0x5a4e4a],
    ...five.slice(0, 4).flatMap((k) => [['M', 0.05, 2.9, floor5(k) - 0.18, floor5(k), 0, 1.1, 0xb0a8a2], ['M', 10.3, 13.5, floor5(k) - 0.18, floor5(k), 0, 1.1, 0xb0a8a2]]), ['M', 0.05, 13.6, 18.9, 19.1, 0, 1.3, 0xb0a8a2], ['M', 0, 15.31, 22.1, 22.35, 0, 1, 0xb0a8a2],
    ['M', 7.9, 8.6, 16.4, 17, 0, 0.35, 0xd6d6d2], ...cases('M', 0.5, 2.9, -0.4), ...cases('M', 4.1, 6.4, -0.6),
  ],
  floors: [['M', [[0, 0], [13.8, 0], [13.8, -3.5], [-0.17, -3.5]], 3.98, false, 0x8a827c]],
  rails: [...five.slice(0, 4).flatMap((k) => [['M', 0.05, 2.9, floor5(k), 1, 1.05, 'bars', 0xb9b5b0], ['M', 10.3, 13.5, floor5(k), 1, 1.05, 'bars', 0xb9b5b0]]), ['M', 0.05, 13.6, 19.1, 1, 1.25, 'bars', 0xb9b5b0], ['M', 0.2, 3.6, -0.1, 0.95, 4.6, 'bars', 0x3d3a36], ['M', 12.8, 15.2, -0.1, 0.95, 4.6, 'bars', 0x3d3a36]],
  cloths: [['M', 0.2, 6.2, 21.9, 1.3, 0.7, 0x2f7f6c], ['M', 7.4, 13.5, 21.9, 1.3, 0.6, 0x3c8874], ['M', 0.1, 2.8, 18.7, 1.2, 0.6, 0xb9b0a4]],
  boards: [
    ['A', 0.2, 3.2, 0, 3.6, 0.06, 'bags', 0.05], ['A', 3.6, 6.7, 0, 3.6, 0.06, 'bags', 0.05], ['left', 0.1, 3.4, 0, 3.6, 0.06, 'bags', 0.05], ['A', 7.1, 13, 2.75, 3.65, 0.12, 'mini', 0.3], ['A', 7.1, 9.9, 0, 2.7, 0.06, 'grocer', 0.3], ['A', 10.2, 12.6, 0, 2.7, 0.06, 'roll'], ['A', 12.7, 13.3, 0.4, 2.7, 0.08, 'food'],
    ...five.flatMap((k) => [['M', 0.8, 2.2, floor5(k) + 0.03, floor5(k) + 2.3, 0.05, k % 2 ? 'glazed' : 'brown'], ['M', 11.2, 12.6, floor5(k) + 0.03, floor5(k) + 2.3, 0.05, k % 2 ? 'brown' : 'glazed']]), ['M', 4.4, 5.8, 19.13, 21.4, 0.05, 'glazed'], ['M', 7.8, 9.2, 19.13, 21.4, 0.05, 'brown'],
  ],
  pictures: {
    bags: small(0.66, [480, 362, bags]), mini: [590, 90, mini], glazed: [84, 140, leaf('glass', 'glass')], brown: [84, 140, leaf('#6d5046', '#6d5046')], roll: small(0.66, [240, 270, (g, w, h) => { slats(g, 0, 0, w, h, '#4d4848', '#393535'), scribble(g, w * 0.05, h * 0.15, w * 0.9, h * 0.6, '#c9c9cc', 33, 3, 6); }]),
    food: [60, 230, (g, w, h) => { ground(g, w, h, '#d9cfc2'); for (let k = 0; k < 7; k++) (g.fillStyle = ['#b5573a', '#c98b3d', '#8a9a48'][k % 3]), g.fillRect(6, 6 + k * 32, w - 12, 24); }],
    grocer: small(0.66, [280, 270, (g, w, h) => { ground(g, w, h, '#1b1c1e'); const r = dice(52); for (let y = 0; y < 6; y++) for (let x = 0; x < 9; x++) (g.fillStyle = ['#a3553c', '#b99a45', '#58805a', '#c9c4b7'][(r() * 4) | 0]), g.fillRect(x < 4 ? 8 + x * 20 : 80 + x * 20, h * (0.2 + 0.13 * y), 16, h * 0.08); (g.fillStyle = '#d6d3cb'), g.fillRect(w * 0.86, 0, w * 0.14, h); }]),
  },
  street: [['mulberry', 'M', 5, 3.9, 1.1], ['mulberry', 'M', 9.8, 3.9, 1.05], ['mulberry', 'M', 15.6, 3.9, 1.1], ['bush', 'M', 13.6, 3.8, 0.9], ['bush', 'M', 14.7, 3.6, 1]],
  glows: [['A', 8.6, 1.4, 3.2, 2.8, 2, 1.2]],
};

const STUCCO = 0xcdbfa8, LIGHT = 0xd9d5cb, PERGOLA = 0x8a3a28, story = (k) => 4.9 + 3.1 * k;
const shutters = (back, dark, cols, seed) => (g, w, h) => { slats(g, 0, 0, w, h, back, dark), blobs(g, w * 0.05, h * 0.4, w * 0.9, h * 0.52, cols, '#1d2422', seed, 5), scribble(g, w * 0.1, h * 0.08, w * 0.8, h * 0.2, '#d6cdbd', seed + 3, 5, 3); };
const pilotis = {
  name: 'marni-ougko pilotis', at: AT, seed: 30661, levels: 7, gf: 4.9, fh: 3.1, back: 1, first: 1, sun: true, paint: STUCCO, slab: [0.2, 0xd6cebd],
  flats: { rail: 'bars', iron: 0xb9b6ae, cloth: 0xd8cdb6, stripes: false },
  ring: [[-10.5, -23.3, 1], [-19.3, -9.4, 1], [-21.4, -9.0, 1], [-39.4, -12.0, 0], [-35.1, -33.4, 2], [-28.8, -32.0, 2], [-29.9, -26.7, 2], [-26.8, -26.0, 2], [-24.8, -30.1, 0]],
  frames: { E: { wall: 0 }, C: { wall: 1 }, S: { wall: 2 }, A: { wall: 0, from: [1.19, -3], to: [9.5, -3] }, right: { wall: 0, from: [9.5, -3], to: [9.5, 0] }, B: { wall: 2, from: [11, -3], to: [17.95, -3] }, left: { wall: 2, from: [11, 0], to: [11, -3] } },
  storeys: { 0: [[3, 'blind'], [9.2, 'flats'], [16.45, 'flats']], 1: [[2.14, 'blind']], 2: [[5.5, 'flats'], [11, 'flats'], [18.25, 'blind']] },
  plain: [['E', 9.5, null, -0.8, 4.9, 0, 0xbdb3a2], ['S', 0, 11, -0.8, 4.9, 0, 0xbdb3a2], ['A', 0, null, -0.8, 4.9, 0, 0x6b5a4c], ['right', 0, null, -0.8, 4.9, 0, 0xa39a8b], ['B', 0, null, -0.8, 4.9, 0, 0x6b5a4c], ['left', 0, null, -0.8, 4.9, 0, 0xa39a8b]],
  panes: [
    ...five.flatMap((k) => [['E', 0.35, 2.75, story(k), story(k) + 3.05, 0.04, WINDOW, 0, 1, k + 1], ['S', 11.6, 14, story(k), story(k) + 3.05, 0.04, WINDOW, 0, 1, k + 1], ['S', 15.2, 17.6, story(k), story(k) + 3.05, 0.04, WINDOW, 0, 1, k + 1]]),
    ['S', 0.8, 4.6, 0.1, 3, 0.05, BIG, MARKET, 2], ['S', 5.8, 10.2, 0.1, 3, 0.05, BIG, SMALL, 2], ['E', 10.4, 13, 0.1, 3, 0.05, BIG, SMALL],
  ],
  boxes: [
    ['E', 0.02, 0.6, -0.8, 4.6, -0.6, 0, LIGHT], ['E', 3.1, 3.7, -0.8, 4.6, -0.6, 0, LIGHT], ['E', 6, 6.65, -0.8, 4.6, -0.6, 0, LIGHT], ['E', 9, 9.5, -0.8, 4.6, -0.6, 0, LIGHT], ...[0.02, 3.1, 6, 9].map((u) => ['E', u - 0.01, u + 0.62, -0.8, 0.8, -0.58, 0.03, 0x77756f]),
    ['S', 17.6, 18.2, -0.8, 4.6, -0.6, 0, LIGHT], ['S', 14.2, 14.8, -0.8, 4.6, -0.6, 0, LIGHT], ['S', 11, 11.5, -0.8, 4.6, -0.6, 0, LIGHT],
    ['E', 0, 9.5, 4.6, 4.9, -0.4, 0.06, LIGHT], ['C', 0, 2.14, 4.61, 4.89, -0.3, 0.06, LIGHT], ['S', 11, 18.25, 4.6, 4.9, -0.4, 0.06, LIGHT],
    ['E', 0.7, 3.1, 2.85, 3, 0, 0.9, PERGOLA], ['E', 0.75, 0.9, -0.4, 2.85, 0.7, 0.85, PERGOLA], ['E', 2.85, 3, -0.4, 2.85, 0.7, 0.85, PERGOLA],
    ['E', 0, 16.45, 20.35, 20.6, 0, 0.4, 0xd6cebd], ['C', 0, 2.14, 20.36, 20.59, 0, 0.4, 0xd6cebd], ['S', 0, 18.25, 20.35, 20.6, 0, 0.4, 0xd6cebd],
  ],
  floors: [['E', [[0, 0], [9.5, 0], [9.5, -3], [1.19, -3]], 4.88, false, 0xb5afa3], ['S', [[11, 0], [18.25, 0], [17.95, -3], [11, -3]], 4.88, false, 0xb5afa3], ['C', [[0, 0], [1.07, 0], [2.14, 0], [0.76, -2.91]], 4.88, false, 0xb5afa3]],
  cloths: [['S', 11.6, 17.5, 3.1, 1.3, 0.45, 0xe2dccb], ['S', 0.6, 10.4, 3.6, 1.4, 0.8, 0xd8cdb6], ['E', 3.3, 9, 14, 1.4, 0.9, 0xe0d8c4], ['E', 3.3, 9, 17.1, 1.4, 0.8, 0xe0d8c4], ['E', 9.6, 13, 13.9, 1.3, 1, 0x2fa389]],
  boards: [['A', 0.1, 2.6, 0, 3, 0.06, 'maroon'], ['A', 2.8, 4.3, 0, 3.4, 0.06, 'entry'], ['A', 4.4, 8.2, 0, 3.4, 0.06, 'yellow'], ['right', 0.1, 2.9, 0, 3.2, 0.06, 'yellow'], ['B', 0.2, 3, 0, 3, 0.06, 'yellow'], ['B', 3.3, 6.7, 0, 3, 0.06, 'teal']],
  pictures: {
    teal: small(0.66, [330, 290, shutters('#6d5a4e', '#54443b', ['#4fa394', '#69b5a4'], 61)]), maroon: small(0.66, [250, 300, shutters('#5e2d27', '#47211d', ['#7a3a30', '#3f8a80', '#6a332b'], 71)]),
    yellow: small(0.66, [330, 300, (g, w, h) => { ground(g, w, h, '#c39a2e'), (g.fillStyle = '#8f7a4a'), g.fillRect(0, 0, w, h * 0.2), scribble(g, w * 0.05, h * 0.3, w * 0.9, h * 0.55, '#231f1f', 81, 5, 8), scribble(g, w * 0.05, h * 0.25, w * 0.9, h * 0.3, '#5a2430', 85, 6, 3); }]),
    entry: small(0.66, [140, 310, (g, w, h) => { ground(g, w, h, '#4c4038'), (g.fillStyle = '#c9c4b8'), g.fillRect(w * 0.1, h * 0.05, w * 0.8, h * 0.1), (g.fillStyle = '#17181a'), g.fillRect(w * 0.12, h * 0.28, w * 0.76, h * 0.72); }]),
  },
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '14_22': { 24058: dima, 24057: hotel, 7139: tower, 7138: flats7138, 30661: pilotis } };
