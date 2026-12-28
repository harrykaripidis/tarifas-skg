// Σταδίου with Εμμανουήλ Μπενάκη. Measured on Mapillary 1402369981276948, 4246767498910823, 873545488457005, 1425725871255106, 877296614948607, 1964639490780974, 1540326257164082 and 3332088710283554 (December 2025);
// the long front of the clothes shops, which no newer photo shows from outside, on 503225161263737 (August 2022).
// The block across Μπενάκη is under scaffolding in all the new photos, so its old white front is not built.
import { BIG, CLOTHES, OFFICE, SHOP, ground, plate, says } from './draw.js';

const AT = [-475, -790];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const span = (n, f) => Array.from({ length: n }, (_, k) => f(k)).flat();

function arch(g, w, h) {
  const m = w / 2.7, Y = (y) => h - y * m, c = w / 2, r = 0.92 * m, spring = Y(3.85);
  ground(g, w, h, '#a19a8d');
  (g.strokeStyle = 'rgba(70,64,56,.45)'), (g.lineWidth = 2); for (let y = 0.9; y < 3.9; y += 0.5) g.beginPath(), g.moveTo(0, Y(y)), g.lineTo(w, Y(y)), g.stroke();
  (g.fillStyle = '#6e685e'), g.fillRect(0, Y(0.75), w, 0.75 * m), (g.fillStyle = '#c0b9aa'), g.fillRect(0, Y(4), w, 0.18 * m);
  (g.fillStyle = '#c4bdae'), g.beginPath(), g.arc(c, spring, r + 0.24 * m, Math.PI, 0), g.fill(), (g.strokeStyle = '#7f786c'), (g.lineWidth = 3), g.beginPath(), g.arc(c, spring, r + 0.12 * m, Math.PI, 0), g.stroke();
  (g.fillStyle = '#16191a'), g.beginPath(), g.arc(c, spring, r, Math.PI, 0), g.lineTo(c + r, h), g.lineTo(c - r, h), g.fill();
  (g.fillStyle = 'rgba(120,135,140,.35)'), g.beginPath(), g.arc(c, spring, r * 0.86, Math.PI, 0), g.fill();
  (g.strokeStyle = '#2a2a27'), (g.lineWidth = 5); for (const a of [0.25, 0.5, 0.75]) g.beginPath(), g.moveTo(c, spring), g.lineTo(c - r * Math.cos(Math.PI * a), spring - r * Math.sin(Math.PI * a)), g.stroke();
  (g.fillStyle = '#4d4a45'), g.fillRect(c - r * 0.9, Y(3.7), r * 1.8, 3.7 * m); (g.fillStyle = '#35332f'); for (let y = Y(3.65); y < h; y += 9) g.fillRect(c - r * 0.9, y, r * 1.8, 3);
  (g.fillStyle = '#d2cbbc'), g.fillRect(c - 0.16 * m, Y(5.1), 0.32 * m, 0.42 * m), g.fillRect(0, Y(5.75), w, 0.14 * m), (g.fillStyle = '#7d766a'), g.fillRect(0, Y(5.58), w, 0.06 * m);
}

const STONE = 0xa19a8d, PLASTER = 0xcdc7ba, TRIM = 0xe0dbd0, IRON = 0x24241f, HIGH = [6.5, 11.3];
/** One storey of the old house: window, frame round it, cornice over it and sill. */
const old = (f, u) => HIGH.flatMap((y) => [[f, u - 0.92, u - 0.64, y + 0.35, y + 3.35, 0, 0.12, TRIM], [f, u + 0.64, u + 0.92, y + 0.35, y + 3.35, 0, 0.12, TRIM], [f, u - 0.95, u + 0.95, y + 3.35, y + 3.6, 0, 0.14, TRIM], [f, u - 1.1, u + 1.1, y + 3.6, y + 3.78, 0, 0.36, TRIM]]);
const pane = (g, w, h) => { ground(g, w, h, '#77716a'); for (const x of [0.09, 0.53]) for (const [y, b] of [[0.03, 0.22], [0.28, 0.69]]) { const f = g.createLinearGradient(0, h * y, w, h * (y + b)); f.addColorStop(0, '#4a5358'), f.addColorStop(1, '#1f2427'), (g.fillStyle = f), g.fillRect(w * x, h * y, w * 0.38, h * b); } };
const glass = (f, u) => HIGH.map((y) => [f, u - 0.64, u + 0.64, y + 0.35, y + 3.35, 0.04, 'pane']);
const balcony = (f, a, z, y) => [[f, a, z, y - 0.06, y + 0.16, 0, 0.95, TRIM], ...[a, z - 0.04].flatMap((u) => [[f, u, u + 0.04, y + 1.02, y + 1.08, 0, 0.9, IRON], [f, u, u + 0.04, y + 0.6, y + 0.64, 0, 0.9, IRON]]), ...[a + 0.3, z - 0.5].map((u) => [f, u, u + 0.2, y - 0.5, y - 0.06, 0, 0.6, TRIM])];
const front = span(6, (k) => [1.72 + 2.72 * k]), side = span(7, (k) => [1.95 + 2.84 * k]);
const neo = {
  name: 'stadiou-mpenaki neoclassical', at: AT, seed: 800, levels: 3, gf: 6.5, fh: 4.8, back: 0, first: 1, sun: true, paint: PLASTER, slab: [0.2, TRIM], worn: 0.3,
  ring: [[35.4, -5.9, 2], [33.1, -4.4, 2], [34.4, -2.4, 2], [19.4, 7.8, 1], [9.8, -6.2, 1], [27.3, -17.6, 0]],
  frames: { S: { wall: 3 }, B: { wall: 4 } },
  storeys: { 3: [[16.99, 'blind']], 4: [[20.93, 'blind']] },
  plain: [['S', 0, null, -0.8, 6.5, 0, STONE], ['B', 0, null, -0.8, 6.5, 0, STONE]],
  panes: [],
  boxes: [
    ...front.flatMap((u) => old('S', u)), ...side.flatMap((u) => old('B', u)),
    ...balcony('S', 0.35, 11.2, 6.5), ...balcony('S', 14, 16.65, 6.5), ...balcony('S', 0.35, 3.1, 11.3), ...balcony('S', 14, 16.65, 11.3), ...balcony('B', 17.6, 20.6, 6.5), ...balcony('B', 17.6, 20.6, 11.3),
    ...['S', 'B'].flatMap((f) => { const L = f === 'S' ? 16.99 : 20.93; return [[f, 0, L, 6.05, 6.4, 0, 0.3, TRIM], [f, 0, L, 10.75, 11, 0, 0.16, TRIM], [f, 0, L, 15.5, 15.75, 0, 0.2, TRIM], [f, 0, L, 16, 16.35, 0, 0.75, TRIM], [f, 0, L, 16.35, 16.55, 0, 0.6, 0xa8694a]]; }),
    ...span(26, (k) => [['S', 0.2 + 0.66 * k, 0.4 + 0.66 * k, 15.75, 16, 0, 0.55, TRIM]]),
    ...span(9, (k) => [['S', 0, k % 2 ? 0.42 : 0.62, 0.1 + 0.66 * k, 0.68 + 0.66 * k, 0, 0.14, 0xb5ac9b], ['B', k % 2 ? 20.51 : 20.31, 20.93, 0.1 + 0.66 * k, 0.68 + 0.66 * k, 0, 0.14, 0xb5ac9b]]),
  ],
  rails: [['S', 0.35, 11.2, 6.66, 0.95, 0.9, 'bars', IRON], ['S', 14, 16.65, 6.66, 0.95, 0.9, 'bars', IRON], ['S', 0.35, 3.1, 11.46, 0.95, 0.9, 'bars', IRON], ['S', 14, 16.65, 11.46, 0.95, 0.9, 'bars', IRON], ['B', 17.6, 20.6, 6.66, 0.95, 0.9, 'bars', IRON], ['B', 17.6, 20.6, 11.46, 0.95, 0.9, 'bars', IRON],
    ['S', 6, 17, -0.1, 0.95, 6.2, 'bars', IRON]],
  boards: [...front.map((u) => ['S', u - 1.35, u + 1.35, 0, 6.02, 0.06, 'arch']), ...side.map((u) => ['B', u - 1.35, u + 1.35, 0, 6.02, 0.06, 'arch']), ...front.flatMap((u) => glass('S', u)), ...side.flatMap((u) => glass('B', u))],
  pictures: { arch: [256, 571, arch], pane: [96, 225, pane] },
  street: [['clear', 'S', 9.7, 5.7, 1.5, 'tree'], ['plane', 'S', 11, 5.5, 0.75], ['plane', 'S', 16.6, 5.5, 0.8]],
};

/** Net of the scaffold: folds, the seams of its lengths, and the poles that show through. */
function veil(g, w, h) {
  const r = dice(31); ground(g, w, h, '#1d5d72');
  for (let k = 0; k < 60; k++) { const x = w * r(), y = h * r(), b = 14 + 50 * r(); (g.fillStyle = r() > 0.5 ? 'rgba(8,45,66,.28)' : 'rgba(110,190,205,.16)'), g.beginPath(), g.moveTo(x, y), g.lineTo(x + b, y + 20 * r()), g.lineTo(x + b * 0.4, y + 50 + 70 * r()), g.fill(); }
  (g.strokeStyle = 'rgba(12,55,72,.4)'), (g.lineWidth = 2); for (let y = h / 14; y < h; y += h / 14) g.beginPath(), g.moveTo(0, y), g.quadraticCurveTo(w / 2, y + 5 * r(), w, y), g.stroke();
  (g.strokeStyle = 'rgba(12,55,72,.25)'); for (let x = w / 6; x < w; x += w / 6) g.beginPath(), g.moveTo(x, 0), g.lineTo(x + 3, h), g.stroke();
}
function poles(g, w, h) {
  ground(g, w, h, '#20292c'); for (let k = 0; k < 9; k++) (g.fillStyle = '#59605f'), g.fillRect(0, (h * k) / 9, w, 7), (g.fillStyle = '#7c6a4c'), g.fillRect(0, (h * k) / 9 + 22, w, 4);
  (g.strokeStyle = '#a9b0ae'), (g.lineWidth = 3); for (const x of [0.12, 0.5, 0.88]) g.beginPath(), g.moveTo(w * x, 0), g.lineTo(w * x, h), g.stroke();
  for (let k = 0; k < 9; k++) g.beginPath(), g.moveTo(w * (k % 2), (h * k) / 9), g.lineTo(w * (1 - (k % 2)), (h * (k + 1)) / 9), g.stroke();
}
const sheet = (g, w, h) => { ground(g, w, h, '#716d67'); for (let x = 0; x < w; x += 10) (g.fillStyle = '#4b4844'), g.fillRect(x, 0, 4, h), (g.fillStyle = '#88847d'), g.fillRect(x + 5, 0, 2, h); (g.fillStyle = 'rgba(60,50,40,.25)'), g.fillRect(0, h * 0.85, w, h); };

const NET = 0x1b5062;
const works = {
  name: 'stadiou-mpenaki scaffold', at: AT, seed: 11966, levels: 10, gf: 5, fh: 3, back: 0, first: 1, sun: false, paint: 0x8d9190, slab: [0.2, 0x8d9190],
  ring: [[-6.7, -30.1, 0], [4.1, -37.5, 2], [9.8, -29.3, 2], [12.4, -30.7, 2], [7.4, -38.2, 0], [15, -43.8, 0], [25.5, -28, 1], [4.6, -14.5, 1]],
  frames: { B: { wall: 6 }, S: { wall: 7 } },
  storeys: { 1: [[9.96, 'blind']], 2: [[2.95, 'blind']], 3: [[8.99, 'blind']], 6: [[24.93, 'blind']], 7: [[19.22, 'blind']] },
  plain: [['S', 0, null, -0.8, 5, 0, 0x2a2d2d], ['B', 0, null, -0.8, 5, 0, 0x2a2d2d]],
  panes: [],
  boxes: [
    ['S', 0, 16.9, 5, 32.6, 0, 1.1, NET], ['S', 19, 20.32, 5, 32.6, 0, 1.1, NET], ['B', 0, 24.93, 5, 32.6, 0, 1.1, NET],
    ['S', 0, 20.6, 4.55, 4.8, 0, 2, 0x4a4f50], ['B', 0, 24.93, 4.55, 4.8, 0, 1.5, 0x4a4f50],
    ['S', 0, 14.6, -0.4, 2.6, 1.3, 1.4, 0x77736c], ['S', 17.9, 20.7, -0.4, 2.6, 1.3, 1.4, 0x77736c], ['B', 0, 24.93, -0.4, 2.6, 1.3, 1.4, 0x77736c],
    ...[0.6, 5, 9.6, 14.2, 18.4].map((u) => ['S', u, u + 0.6, -0.8, 4.55, 0, 0.6, 0x7d8183]), ...[3, 8, 13, 18, 23].map((u) => ['B', u, u + 0.6, -0.8, 4.55, 0, 0.6, 0x7d8183]),
  ],
  rails: [['S', 14.6, 17.9, -0.1, 1.1, 1.35, 'net', 0xe0662c], ['S', 0, 16.8, 4.8, 1, 1.95, 'bars', 0x9aa1a1], ['S', 1, 18, -0.1, 0.95, 6.2, 'bars', IRON], ['S', 18.1, 28, -0.1, 0.95, 17.7, 'bars', IRON]],
  boards: [['S', 0, 8.45, 5, 18.8, 1.13, 'veil'], ['S', 8.45, 16.9, 5, 18.8, 1.13, 'veil'], ['S', 0, 8.45, 18.8, 32.6, 1.13, 'veil'], ['S', 8.45, 16.9, 18.8, 32.6, 1.13, 'veil'], ['S', 16.9, 19, 5, 32, 0.3, 'poles'],
    ...[0, 8.31, 16.62].flatMap((u) => [['B', u, u + 8.31, 5, 18.8, 1.13, 'veil'], ['B', u, u + 8.31, 18.8, 32.6, 1.13, 'veil']]),
    ['S', 0, 7.3, 0, 2.6, 1.43, 'sheet'], ['S', 7.3, 14.6, 0, 2.6, 1.43, 'sheet'], ['S', 17.9, 20.7, 0, 2.6, 1.43, 'sheet'], ...[0, 8.31, 16.62].map((u) => ['B', u, u + 8.31, 0, 2.6, 1.43, 'sheet']),
    ['S', 6, 9.4, 3, 4.1, 1.5, 'notice']],
  pictures: { veil: [260, 425, veil], poles: [64, 512, poles], sheet: [360, 128, sheet], notice: [200, 65, (g, w, h) => { ground(g, w, h, '#d9dcda'); for (let k = 0; k < 5; k++) (g.fillStyle = '#8b9192'), g.fillRect(12, 9 + 10 * k, w * (0.85 - 0.09 * (k % 3)), 3); }] },
  street: [['clear', 'S', 19.1, 5.9, 1.5, 'tree'], ['plane', 'S', 8.4, 5.5, 0.85], ['plane', 'S', 13.3, 5.5, 0.75]],
};

const WHITE = 0xe2dfd8, PINK = 0xb79db0;
function suits(g, w, h) {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#cfe0dc'), f.addColorStop(1, '#a9bdb9'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  says(g, 'Παπαβασιλόπουλος', w * 0.3, h * 0.24, w * 0.4, 'plain', h * 0.1, '#23282a');
  for (let k = 0; k < 8; k++) {
    const x = w * (0.07 + 0.123 * k), y = h * 0.42, s = h * 0.1; (g.fillStyle = ['#23262b', '#3a2c25', '#2b3038', '#1f2226'][k % 4]);
    g.beginPath(), g.moveTo(x - s * 0.3, y), g.lineTo(x + s * 0.3, y), g.lineTo(x + s * 0.85, y + s * 0.35), g.lineTo(x + s * 0.95, y + s * 2.4), g.lineTo(x - s * 0.95, y + s * 2.4), g.lineTo(x - s * 0.85, y + s * 0.35), g.fill();
    g.fillRect(x - s * 0.55, y + s * 2.3, s * 0.5, s * 2.4), g.fillRect(x + s * 0.05, y + s * 2.3, s * 0.5, s * 2.4), (g.fillStyle = '#d8d8d2'), g.fillRect(x - s * 0.12, y, s * 0.24, s * 0.8), g.fillRect(x + s * 0.3, y + s * 1.2, s * 0.25, s * 0.2);
  }
  (g.fillStyle = '#1b2422'), g.fillRect(0, h * 0.93, w, h), (g.fillStyle = '#5c605c'), g.fillRect(0, 0, 6, h), g.fillRect(w - 6, 0, 6, h);
}
/** Letters of a painted wall as shapes only: nobody's name is spelled. */
const daub = (n, back, cols) => (g, w, h) => {
  const r = dice(77); ground(g, w, h, back); const s = h / n;
  for (let k = 0; k < n; k++) {
    const cy = s * (k + 0.5), turn = 6 * r(), at = (q, f) => [w / 2 + Math.cos(q + turn) * w * 0.44 * f, cy + Math.sin(q + turn) * s * 0.47 * f], far = Array.from({ length: 7 }, () => 0.62 + 0.38 * r());
    (g.fillStyle = cols[k % cols.length]), g.beginPath(); far.forEach((f, j) => { const q = (j * Math.PI * 2) / 7; j ? g.quadraticCurveTo(...at(q - 0.45, 1), ...at(q, f)) : g.moveTo(...at(q, f)); }); g.closePath(), g.fill();
    (g.strokeStyle = back), (g.lineWidth = w * 0.11), g.beginPath(), g.moveTo(...at(0.4, 0.95)), g.quadraticCurveTo(...at(2, 0.3), ...at(3 + r(), 0.35)), g.stroke();
  }
};
const redShut = (g, w, h) => { ground(g, w, h, '#2a1416'); (g.fillStyle = '#5b1f22'), g.fillRect(0, 0, w, h * 0.3); for (const [a, z] of [[0.03, 0.44], [0.6, 0.97]]) { (g.fillStyle = '#4c4644'), g.fillRect(w * a, h * 0.34, w * (z - a), h * 0.66); (g.fillStyle = '#332e2d'); for (let y = h * 0.36; y < h; y += 7) g.fillRect(w * a, y, w * (z - a), 2.5); } says(g, 'STONES', w * 0.24, h * 0.16, w * 0.36, 'slab', h * 0.1, '#a98a70'); (g.strokeStyle = '#b9c3cf'), (g.lineWidth = 4), g.beginPath(), g.moveTo(w * 0.63, h * 0.85); for (let k = 1; k < 9; k++) g.quadraticCurveTo(w * (0.61 + 0.038 * k), h * (k % 2 ? 0.55 : 0.95), w * (0.63 + 0.036 * k), h * 0.78); g.stroke(); };
const barb = (g, w, h) => { ground(g, w, h, '#7a2b30'); says(g, 'ΜΠΑΡΜΠΑΛΙΑΣ', w * 0.38, h * 0.52, w * 0.7, 'slab', h * 0.68, '#efe6da'), says(g, 'ΑΝΔΡΙΚΑ', w * 0.88, h * 0.24, w * 0.2, 'slab', h * 0.2, '#efe6da'), says(g, 'ΕΝΔΥΜΑΤΑ', w * 0.88, h * 0.48, w * 0.2, 'slab', h * 0.2, '#efe6da'), says(g, 'από το 1957', w * 0.88, h * 0.74, w * 0.2, 'slab', h * 0.17, '#efe6da'); };
const pap = (g, w, h) => { ground(g, w, h, '#d8c98c'); (g.fillStyle = '#c79a35'), g.fillRect(w * 0.18, 0, w * 0.32, h), g.fillRect(w * 0.55, 0, w * 0.27, h), says(g, 'Pap', w * 0.29, h * 0.3, w * 0.2, 'slab', h * 0.32, '#2f4a35'), says(g, 'Bill', w * 0.38, h * 0.64, w * 0.2, 'slab', h * 0.34, '#2f4a35'); };

const rows = span(6, (k) => [5.8 + 2.85 * k]), step = 25.6 / 15;
const shops = {
  name: 'stadiou-mpenaki clothes', at: AT, seed: 1996, levels: 8, gf: 5.8, fh: 2.85, back: 0, first: 1, sun: true, paint: WHITE, slab: [0.2, WHITE],
  ring: [[-14, 49.2, 2], [-11, 49.9, 2], [-10.3, 47.3, 2], [-9.2, 47.6, 2], [-8.5, 44.7, 2], [-7.3, 45, 2], [-6.9, 42.9, 2], [-6.3, 43, 2], [-3, 38.4, 2], [-0.4, 36.3, 2], [-2.6, 32.6, 2], [-2.2, 24.8, 1], [3.9, 20.6, 1], [18.5, 42.4, 0], [9.2, 48.2, 2], [8.1, 46.7, 2], [4.1, 49.4, 2], [4.8, 50.4, 2], [2.2, 52.1, 2], [2.7, 52.9, 2], [0.4, 54.3, 2], [0.9, 55.5, 2], [-2.1, 57.5, 2], [-4.8, 56.7, 1], [-7.9, 54.2, 2], [-9, 55.4, 1], [-15.1, 53.6, 0]],
  frames: { G: { wall: 11 }, S: { wall: 12 }, L: { wall: 11, from: [7.45, 0.3], to: [7.45, 40] }, K: { wall: 11, from: [9.6, 0.5], to: [9.6, 20] } },
  storeys: { 10: [[7.85, 'blind', { worn: 0.5 }]], 11: [[7.41, 'blind', { tint: 0xeeebe4, worn: 0.25 }]], 12: [[26.24, 'blind']] },
  plain: [['S', 0, null, -0.8, 5.8, 0, 0x3a3533], ['G', 0, null, -0.8, 5.8, 0, 0xb9b9c6]],
  panes: [
    ...rows.map((y) => ['S', 0.3, 25.9, y + 0.75, y + 2.5, 0.04, BIG, OFFICE, 15]), ['S', 0.3, 25.9, 23, 25.3, 0.04, BIG, OFFICE, 10],
    ['S', 5.4, 7.6, 0.1, 3.1, 0.05, SHOP, CLOTHES], ['S', 8, 16.4, 0.1, 3.7, 0.05, BIG, CLOTHES, 4], ['S', 16.9, 25.8, 0.3, 3.4, 0.05, BIG, CLOTHES, 4],
  ],
  boxes: [
    ...span(16, (k) => [['S', 0.12 + step * k, 0.48 + step * k, 5.8, 22.9, 0, 0.28, WHITE]]), ...rows.map((y) => ['S', 0, 26.24, y, y + 0.7, 0, 0.2, WHITE]), ['S', 0, 26.24, 22.75, 23, 0, 0.32, WHITE],
    ...span(6, (k) => [['S', 0.1 + 5.12 * k, 0.5 + 5.12 * k, 23, 25.6, 0, 0.24, 0xc9c5bb]]), ['S', -0.1, 26.4, 25.6, 25.85, 0, 1.3, 0xb9b3a6],
    ['S', 0, 26.24, 3.85, 4.12, 0, 2.2, 0x8f8c86], ['G', -1.2, 7.41, 4.15, 4.4, 0, 0.8, WHITE], ['G', 0.2, 7.2, 4.4, 5.75, 0, 0.35, WHITE],
    ['S', 16.45, 26.2, 3.45, 3.85, 0, 0.3, PINK], ...[[3.3, 3.6, 0.2], [3.6, 3.88, 0.4], [3.88, 4.15, 0.6]].map(([a, z, o]) => ['G', 0, 6.7, a, z, 0, o, PINK]),
    ['L', 0, 19, -0.4, 0.6, -0.12, 0.12, 0x6d6f6f], ...span(8, (k) => [['L', 2.6 * k - 0.04, 2.6 * k + 0.04, 0.6, 2.35, -0.05, 0.05, 0x2c5a40]]), ['L', 0, 19, 2.3, 2.36, -0.04, 0.04, 0x2c5a40],
  ],
  rails: [['S', 0.2, 5, 4.12, 0.9, 2.1, 'bars', 0x3a3a38], ['S', 0.5, 25.8, 23, 0.9, 0.3, 'bars', 0xd7d3ca], ['L', 0, 19, 0.6, 1.7, 0, 'net', 0x35664a], ['L', 3, 19, -0.1, 0.95, 10.2, 'bars', IRON]],
  cloths: [['S', 5.2, 13.4, 3.6, 2.6, 0.45, 0xcfcfca]],
  boards: [['S', 0.1, 5.1, 0, 3.8, 0.07, 'red'], ['S', 5.3, 16.2, 4.14, 5.74, 0.32, 'barb', 0.15], ['S', 16.4, 22.2, 4.2, 5.6, 0.32, 'pap', 0.1],
    ['G', 0.12, 6.5, 0, 3.28, 0.06, 'suits', 0.45], ['G', 0.8, 6.8, 4.6, 5.6, 0.38, 'name', 0.1], ['G', 1, 3.2, 9.4, 21.6, 0.04, 'tall']],
  pictures: { red: [380, 289, redShut], barb: [700, 103, barb], pap: [400, 97, pap], suits: [600, 308, suits], tall: [96, 532, daub(5, '#dbd8d1', ['#cf4638'])], name: plate(540, 90, '#e4e2dc', [['Παπαβασιλόπουλος', 0.52, 'plain', 60, '#5b5560']]) },
  glows: [['G', 3.3, 1.2, 3, 3.2, 1.8, 1.2], ['S', 12, 1.4, 2.8, 4, 1.8, 1.2], ['S', 21, 1.4, 2.8, 4, 1.8, 1.2]],
  street: [['clear', 'G', -2.7, 9.2, 1.5, 'tree'], ...span(6, (k) => [['thicket', 'K', 1.8 + 2.7 * k, 0.4 + 0.3 * (k % 3), 0.45 + 0.1 * (k % 2)]]), ['plane', 'L', 40, 8.6, 0.9], ['kiosk', 'L', 36.5, 7.2, 2.8]],
};

const LIME = 0xe6e2da;
const tags = (g, w, h) => { ground(g, w, h, '#d9d5cc'); const r = dice(5); for (const [c, n, a] of [['#23262e', 11, 0.6], ['#c0436a', 3, 0.22]]) { (g.strokeStyle = c), (g.lineWidth = 5); for (let k = 0; k < n; k++) { const x = w * (0.04 + (0.92 * (k + 0.5 * r())) / n), y = h * a, d = () => [x + 34 * (r() - 0.3), y + h * 0.42 * (r() - 0.5)]; g.beginPath(), g.moveTo(...d()), g.bezierCurveTo(...d(), ...d(), ...d()), g.lineTo(...d()), g.stroke(); } } };
const gable = {
  name: 'stadiou-mpenaki gable', at: AT, seed: 1998, levels: 9, gf: 4, fh: 3, back: 0, first: 1, sun: true, paint: 0x9c8268, slab: [0.2, 0xa8917a],
  ring: [[-30.8, 31.6, 2], [-28.7, 20.3, 1], [-15.1, 23.1, 1], [-6.6, 27.3, 2], [-8.5, 36.4, 0]],
  frames: { W: { wall: 1 }, N: { wall: 2 }, E: { wall: 3 }, M: { wall: 1, from: [4.36, 11.76], to: [10.1, 17.3] } },
  storeys: { 1: [[13.89, 'blind', { tint: LIME, worn: 0.35 }]], 2: [[9.48, 'blind', { tint: LIME, worn: 0.5 }]] },
  plain: [['W', 0, null, -0.8, 4, 0, LIME, 0.35], ['N', 0, null, -0.8, 4, 0, LIME, 0.5], ['E', 0, null, -0.8, 4, 0, 0x8a7560]],
  panes: [],
  boxes: span(8, (k) => [['N', 1.6, 2.4, 4.3 + 3 * k, 6.5 + 3 * k, 0, 0.05, 0x35322f]]).concat([['M', 0, 7.97, -0.4, 0.6, -0.12, 0.12, 0x6d6f6f], ['M', 0, 7.97, 2.3, 2.36, -0.04, 0.04, 0x2c5a40]], span(4, (k) => [['M', 2.6 * k, 2.6 * k + 0.08, 0.6, 2.35, -0.05, 0.05, 0x2c5a40]])),
  rails: [['M', 0, 7.97, 0.6, 1.7, 0, 'net', 0x35664a]],
  boards: [['W', 0.6, 2.8, 8, 26, 0.04, 'letters'], ['N', 2.7, 9.3, 3.4, 5.6, 0.04, 'tags'], ['W', 3, 10, 3.2, 5.4, 0.04, 'tags']],
  pictures: { letters: [90, 700, daub(7, '#d9d5cc', ['#33445f', '#33445f', '#5f8a55', '#c4473c'])], tags: [420, 140, tags] },
  street: [['thicket', 'W', 1, 5, 0.6], ['thicket', 'W', 5, 8, 0.5], ['bush', 'W', 7.5, 12, 1], ['thicket', 'W', 9, 6, 0.55], ['bush', 'N', 4, 3, 1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '16_23': { 800: neo, 11966: works, 1998: gable }, '16_24': { 1996: shops } };
