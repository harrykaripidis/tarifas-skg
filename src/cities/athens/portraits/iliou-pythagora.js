// Ηλία Ηλιού with Πυθαγόρα and Εκαταίου in Νέος Κόσμος. Measured on Mapillary 380819063965686, 139948001890937, 514639476972758 (March 2022), 5045017992247110, 1117821675725654 (April 2022),
// 158177113470131, 560652612426403, 3304586106455222, 123789343727563, 5445757612157307, 461216478943766, 1121189242139873 and 616188756865610 (July 2022).
// The map draws the ground plan of whatever sticks out furthest: the shops stand 3 to 4 m behind it, under the upper storeys, hence the inner frames A.
import { BIG, DOOR, OFFICE, SMALL, ground, plate, says } from './draw.js';

const AT = [-289, 1900];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const up = (n, f) => Array.from({ length: n }, (_, k) => f(k)).flat();
const roller = (col, dark) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2.5); };
const letters = (w, h, back, rows, x = 0.5, wide = 0.94) => [w, h, (g) => { ground(g, w, h, back); for (const [t, y, size] of rows) says(g, t, w * x + 2, h * y + 2, w * wide, 'plain', size, '#232326', 800), says(g, t, w * x, h * y, w * wide, 'plain', size, '#f1f0ee', 800); }];

/** Tins of paint on red shelves behind glass. */
function tins(g, w, h) {
  ground(g, w, h, '#2a1a1a'); const r = dice(7), n = 11, b = h / n;
  for (let k = 0; k < n; k++) {
    for (let x = 4; x < w - 8; x += 8) (g.fillStyle = ['#9a968c', '#2c4f44', '#7d6a35', '#525e66', '#837e74', '#34343a'][Math.floor(r() * 6)]), g.fillRect(x, b * k + b * (0.25 + 0.3 * r()), 6, b);
    (g.fillStyle = '#c3221f'), g.fillRect(0, b * (k + 1) - 5, w, 5);
  }
  (g.fillStyle = 'rgba(200,215,220,.13)'), g.fillRect(w * 0.2, 0, w * 0.2, h), (g.fillStyle = '#2b2c2e'), g.fillRect(0, 0, w, 5), g.fillRect(0, h - 6, w, 6), g.fillRect(0, 0, 5, h), g.fillRect(w - 5, 0, 5, h), g.fillRect(w / 2 - 2, 0, 4, h);
}
function poster(g, w, h) {
  ground(g, w, h, '#3b2c22'); const b = w * 0.52;
  (g.fillStyle = '#1d3a2c'), g.fillRect(5, 5, b - 8, h - 10), says(g, 'Η ΕΠΙΤΥΧΙΑ', b / 2, h * 0.08, b * 0.85, 'plain', 17, '#f2efe6'), says(g, 'ΣΤΗ ΒΑΦΗ', b / 2, h * 0.17, b * 0.85, 'plain', 17, '#f2efe6');
  for (const [c, a] of [['#d6c22e', 0.36], ['#3fa04a', 0.29], ['#2a7fb0', 0.22], ['#7a2f86', 0.15], ['#101214', 0.08]]) (g.fillStyle = c), g.beginPath(), g.ellipse(b / 2, h * 0.52, b * a * 1.2, h * a * 0.62, -0.3, 0, 7), g.fill();
  for (let k = 0; k < 4; k++) (g.fillStyle = ['#c6c9c4', '#5e9a56', '#cf9a34', '#8d2f2a'][k]), g.fillRect(12 + k * 26, h * 0.82, 20, h * 0.12);
  (g.fillStyle = '#6b4a35'), g.fillRect(b + 4, 4, w - b - 8, h - 8), (g.fillStyle = '#20211f'); for (const x of [0, 1]) g.fillRect(b + 12 + (x * (w - b - 14)) / 2, h * 0.08, (w - b) / 2 - 16, h * 0.84);
}
function entry(g, w, h) {
  ground(g, w, h, '#c21b1c'), (g.fillStyle = '#1c1b1d'), g.beginPath(), g.moveTo(w * 0.1, h * 0.17), g.lineTo(w * 0.9, h * 0.17), g.lineTo(w * 0.82, h), g.lineTo(w * 0.18, h), g.fill();
  (g.fillStyle = '#5b1c1b'), g.fillRect(w * 0.24, h * 0.3, w * 0.2, h * 0.5), g.fillRect(w * 0.56, h * 0.3, w * 0.2, h * 0.5), (g.fillStyle = '#b9bcbc'), g.fillRect(w * 0.48, h * 0.17, 4, h * 0.83);
}
function gate(g, w, h) {
  ground(g, w, h, '#26262a'), (g.fillStyle = '#57534e'), g.fillRect(4, 6, w * 0.49, h); (g.strokeStyle = '#35322f'), (g.lineWidth = 1.5), g.beginPath();
  for (let x = 4; x < w * 0.49; x += 9) g.moveTo(x, 6), g.lineTo(x, h); for (let y = 6; y < h; y += 9) g.moveTo(4, y), g.lineTo(w * 0.49, y); g.stroke();
  (g.fillStyle = '#c11a20'), g.fillRect(w * 0.51, 6, w * 0.48, h), (g.fillStyle = '#7d0f14'), g.fillRect(w * 0.745, 6, 2, h), (g.fillStyle = '#d9b6b2'), g.fillRect(w * 0.71, h * 0.42, 3, h * 0.16), g.fillRect(w * 0.78, h * 0.42, 3, h * 0.16);
}
const sheet = (g, w, h) => { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#2f6257'), f.addColorStop(1, '#3f7a6c'), (g.fillStyle = f), g.fillRect(0, 0, w, h), (g.fillStyle = 'rgba(15,40,36,.35)'); const r = dice(5); for (let k = 0; k < 14; k++) g.beginPath(), g.ellipse(w * r(), h * r() * 0.5, 18 * r() + 8, 12, r(), 0, 7), g.fill(); (g.strokeStyle = '#1f2b2a'), (g.lineWidth = 5), g.strokeRect(2, 2, w - 4, h - 4), (g.lineWidth = 2), g.strokeRect(w / 2, 0, 1, h); };

const GREY = 0x5d5b5e, DARK = 0x3f3e42, MARBLE = 0xd3d4d4, LEAD = 0x504f53;
const paints = {
  name: 'iliou-pythagora paints', at: AT, seed: 18032, levels: 4, gf: 7.8, fh: 2.95, back: 0, first: 9, paint: GREY, slab: [0.2, GREY],
  ring: [[9.2, -25.1, 2], [10.5, -20.4, 2], [14.2, -21.4, 0], [16.2, -14, 1], [5.7, -11.2, 1], [4.87, -14.29, 1], [0.5, -13.1, 1], [-1.9, -22.1, 0]],
  frames: { I: { wall: 3 }, S: { wall: 4 }, C: { wall: 5 }, P: { wall: 6 }, A: { wall: 3, from: [0, -3.2], to: [10.86, -3.2] }, end: { wall: 3, from: [10.86, -3.2], to: [10.86, 0] } },
  storeys: { 3: [[10.87, 'blind']], 4: [[3.2, 'blind']], 5: [[4.53, 'blind']], 6: [[9.31, 'blind']] },
  plain: [['I', 0, null, 6.2, 7.8, 0, DARK], ['S', 0, null, 6.2, 7.8, 0, DARK], ['C', 0, null, -0.8, 5, 0, MARBLE], ['C', 0, null, 5, 7.8, 0, GREY], ['P', 0, 3.95, -0.8, 5, 0, DARK], ['P', 3.95, null, -0.8, 5, 0, MARBLE], ['P', 0, null, 5, 7.8, 0, GREY], ['A', 0, null, -0.8, 6.2, 0, MARBLE], ['end', 0, null, -0.8, 6.2, 0, 0xdcdcda]],
  panes: [
    ...up(3, (k) => [[0.15, 3.3], [3.75, 7], [7.45, 10.6]].map(([a, z]) => ['I', a, z, 8.6 + 2.95 * k, 10.05 + 2.95 * k, 0.04, BIG, OFFICE, 2, k + 1])),
    ...up(3, (k) => [['P', 5.9, 8.4, 8.6 + 2.95 * k, 10.05 + 2.95 * k, 0.04, BIG, OFFICE, 2, k + 1]]),
    ['P', 5.9, 8.4, 5.3, 6.5, 0.04, BIG, OFFICE, 2], ['C', 1.1, 3.6, 5.3, 6.5, 0.04, BIG, OFFICE, 2], ['A', 0.2, 10.4, 5.1, 5.75, 0.04, BIG, OFFICE, 6],
  ],
  boxes: [
    ['C', -0.25, 4.53, 3.95, 5, 0, 0.25, LEAD], ['P', 3.95, 9.55, 3.95, 5, 0, 0.25, LEAD], ['A', 0, 10.8, 3.95, 5, 0, 0.25, LEAD],
    ['A', 0.5, 0.95, -0.8, 3.93, 0, 0.85, 0xc21b1c], ['A', 3.3, 3.75, -0.8, 3.93, 0, 0.85, 0xc21b1c], ['A', 0.5, 3.75, 3.3, 3.94, 0, 0.9, 0xc21b1c],
    ['I', 9.7, 10.4, -0.8, 6.2, -0.75, -0.05, 0x39383c], ...[0.3, 2.6, 4.9, 7.2].map((u) => ['I', u, u + 0.25, 5.8, 6.19, -3.15, -0.05, 0x2b2b2e]),
    ...up(3, (k) => [['I', 0, 10.87, 10.55 + 2.95 * k, 10.6 + 2.95 * k, 0, 0.03, DARK], ['S', 0.02, 3.2, 10.55 + 2.95 * k, 10.6 + 2.95 * k, 0, 0.03, DARK], ['C', 0, 4.5, 10.55 + 2.95 * k, 10.6 + 2.95 * k, 0, 0.03, DARK], ['P', 0, 9.3, 10.55 + 2.95 * k, 10.6 + 2.95 * k, 0, 0.03, DARK]]),
  ],
  floors: [['I', [[0, 0], [10.87, 0], [10.87, -3.2], [0, -3.2]], 6.2, false, 0x2e2e31]],
  rails: [['I', 0.1, 10.8, 16.7, 0.7, -0.2, 'bars', 0x7d4a40], ['C', 0.4, 4.4, -0.1, 0.85, 6, 'bars', 0x8d9092], ['P', 4.4, 7, -0.1, 0.85, 2.2, 'bars', 0x8d9092], ['P', 7.8, 10, -0.1, 0.85, 2.2, 'bars', 0x8d9092]],
  boards: [
    ['I', 0.1, 10.77, 6.3, 7.7, 0.04, 'tower'], ['C', 1.7, 4.5, 4, 4.95, 0.28, 'paint'], ['A', 0.9, 10.2, 4, 4.95, 0.28, 'cars'], ['P', 4.2, 8.9, 3.98, 4.98, 0.28, 'three'], ['P', 0.1, 3.9, 2.75, 4.9, 0.04, 'firm'], ['P', 0.02, 3.93, -0.05, 2.72, 0.05, 'gate'],
    ['P', 4.3, 8.4, 0.9, 3.85, 0.05, 'sheet'], ['C', 1.1, 3.6, 0.45, 3.85, 0.05, 'tins', 0.3], ['A', 3.85, 6.9, 0.45, 3.85, 0.05, 'tins', 0.3], ['A', 7.3, 10.1, 0.1, 3.85, 0.05, 'poster', 0.2], ['A', 0.95, 3.3, 0, 3.3, 0.06, 'entry', 0.2], ['A', 1, 3.25, 3.4, 3.85, 0.93, 'lintel', 0.2],
    ['C', 0.25, 0.85, 3.1, 3.5, 0.04, 'plateI'], ['P', 8.6, 9.2, 3.1, 3.5, 0.04, 'plateP'],
  ],
  pictures: {
    tower: letters(700, 92, '#3f3e42', [['ΜΠΙΣΙΑΣ Α.Ε.  ΧΡΩΜΑΤΑ ΑΥΤΟΚΙΝΗΤΩΝ – ΟΙΚΟΔΟΜΩΝ', 0.5, 40]]), paint: letters(260, 88, '#504f53', [['ΧΡΩΜΑΤΑ', 0.5, 56]]), cars: letters(700, 72, '#504f53', [['ΑΥΤΟΚΙΝΗΤΩΝ – ΟΙΚΟΔΟΜΩΝ', 0.5, 52]]),
    three: letters(420, 90, '#504f53', [['ΧΡΩΜΑΤΑ', 0.19, 30], ['ΑΥΤΟΚΙΝΗΤΩΝ', 0.51, 30], ['ΟΙΚΟΔΟΜΩΝ', 0.83, 30]]), firm: letters(340, 192, '#3f3e42', [['ΜΠΙΣΙΑΣ Α.Ε.', 0.3, 48]]), lintel: letters(225, 45, '#c21b1c', [['ΜΠΙΣΙΑΣ Α.Ε.', 0.52, 32]]),
    gate: [240, 170, gate], sheet: [260, 187, sheet], tins: [230, 280, tins], poster: [230, 300, poster], entry: [180, 250, entry],
    plateI: plate(72, 48, '#1d3f86', [['ΟΔΟΣ', 0.25, 'plain', 11, '#eef1f6'], ['ΗΛΙΑ ΗΛΙΟΥ', 0.6, 'plain', 13, '#eef1f6']]), plateP: plate(72, 48, '#1d3f86', [['ΟΔΟΣ', 0.25, 'plain', 11, '#eef1f6'], ['ΠΥΘΑΓΟΡΑ', 0.6, 'plain', 13, '#eef1f6']]),
  },
  glows: [['A', 2.1, 1.4, 3, 2.6, 2, 1], ['C', 2.3, 1.2, 2.8, 2.4, 1.8, 1]],
  // The trees of the strip keep their leaves in winter, which the game's mulberry does not: hence large orange trees.
  street: [
    ['clear', 'I', 1.5, 4.2, 2, 'tree'], ['clear', 'I', 10, 3.9, 2, 'tree'], ...[-14, -5, 4, 13, 22, 31].flatMap((u) => ['tree', 'stuff'].map((kind) => ['clear', 'I', u, 13.5, 5, kind])), ['clear', 'P', 5.9, 5.2, 2, 'tree'],
    ...[-4.3, 0.6, 5.4, 10.2, 15, 20, 25, 30].map((u, k) => ['orange', 'I', u, 13, [2, 1.8, 2.1][k % 3]]), ['mulberry', 'P', -2.2, 1.7, 1.6], ['mulberry', 'P', -7.5, 1.7, 1.5],
  ],
};

const strip = (g, w, h) => { ground(g, w, h, '#c9d3d6'); for (const [t, x] of [['ΣΤΕΓΝΟΚΑΘΑΡΙΣΤΗΡΙΑ', 0.17], ['WET & DRY CLEANING', 0.5], ['ΣΤΕΓΝΟΚΑΘΑΡΙΣΤΗΡΙΑ', 0.83]]) says(g, t, w * x, h * 0.54, w * 0.29, 'plain', h * 0.62, '#5b6570'); };
/** Grey glass in frames; logo: where the name of the cleaner's stands. */
const glass = (bars, col, logo) => (g, w, h) => {
  const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, col), f.addColorStop(1, '#4b5a5a'), (g.fillStyle = f), g.fillRect(0, 0, w, h), (g.fillStyle = 'rgba(225,235,235,.12)'), g.fillRect(w * 0.1, h * 0.15, w * 0.35, h * 0.3), g.fillRect(w * 0.6, h * 0.1, w * 0.25, h * 0.35);
  (g.fillStyle = '#2c3437'); for (let k = 0; k <= bars; k++) g.fillRect((w * k) / bars - 2, 0, 4, h); g.fillRect(0, 0, w, 4), g.fillRect(0, h - 4, w, 4);
  if (logo) says(g, 'PRESTIGE', w * logo, h * 0.42, w * 0.34, 'slab', h * 0.17, '#2f79ae'), says(g, 'Cleaners', w * (logo + 0.06), h * 0.56, w * 0.2, 'brush', h * 0.13, '#b8453a');
};
function hall(g, w, h) {
  ground(g, w, h, '#b9b3a8'); (g.strokeStyle = '#8f8a81'), (g.lineWidth = 2), g.beginPath(); for (let x = 0; x < w; x += w / 5) g.moveTo(x, h * 0.2), g.lineTo(x, h); for (let y = h * 0.2; y < h; y += h * 0.2) g.moveTo(0, y), g.lineTo(w, y); g.stroke();
  (g.fillStyle = '#e4e4e0'), g.fillRect(w * 0.3, h * 0.12, w * 0.38, h * 0.88), (g.fillStyle = '#323b40'), g.fillRect(w * 0.36, h * 0.18, w * 0.26, h * 0.78), (g.fillStyle = '#dfe0dc'), g.fillRect(w * 0.47, h * 0.18, 4, h * 0.78), g.fillRect(w * 0.42, h * 0.3, w * 0.09, h * 0.12);
}
const sima = (g, w, h) => { ground(g, w, h, '#dcdedd'), says(g, 'DIGITAL', w * 0.5, h * 0.27, w * 0.8, 'plain', h * 0.34, '#6d7276', 800), (g.fillStyle = '#17181a'), g.fillRect(w * 0.14, h * 0.48, w * 0.72, h * 0.44), says(g, 'SIMA', w * 0.5, h * 0.72, w * 0.6, 'plain', h * 0.42, '#f3f3f1', 800); };

const CHALK = 0xd6d3cc, BUFF = 0xdac6a6, BLUE = 0x86bccd, GOLD = 0xd6b67c;
const bays = [0.25, 5.85, 11.4];
const cleaners = {
  name: 'iliou-pythagora cleaners', at: AT, seed: 30498, levels: 4, gf: 5.6, fh: 3.2, back: 0, first: 9, paint: CHALK, slab: [0.25, CHALK],
  // The upper storeys begin 3.4 m further east than the ground floor, where the roof of the arcade is a terrace.
  ring: [[-22.7, -12.3, 1], [-16.9, -7.2, 1], [-19.5, -5.8, 1], [-18.1, -2.3, 1], [-34.1, 3.3, 2], [-37.1, -5.85, 2], [-30.3, -9.7, 0], [-26.1, -9.5, 0]],
  frames: { E: { wall: 0 }, K: { wall: 1 }, G: { wall: 2 }, V: { wall: 3 }, L: { wall: 4 }, A: { wall: 3, from: [-3.4, -4], to: [16.8, -4] }, end: { wall: 3, from: [-3.4, 0], to: [-3.4, -4] } },
  storeys: { 0: [[7.68, 'blind']], 1: [[2.95, 'blind']], 2: [[3.77, 'blind', { tint: 0xe2d8c6 }]], 3: [[16.95, 'blind']], 4: [[9.63, 'blind', { tint: BUFF }]] },
  plain: [['E', 0, null, -0.8, 5.6, 0, BUFF], ['K', 0, null, -0.8, 5.6, 0, BUFF], ['A', 0, 10.4, -0.8, 5.6, 0, 0xcfcac0], ['A', 10.4, null, -0.8, 5.6, 0, GOLD], ['end', 0, null, -0.8, 5.6, 0, 0xc4c0b8], ['L', 0, null, -0.8, 5.6, 0, BUFF]],
  panes: [
    ...up(3, (k) => bays.map((u) => ['V', u + 0.15, u + 5.1, 7.35 + 3.2 * k, 8.65 + 3.2 * k, 0.04, BIG, OFFICE, 4, k + 1])), ...up(3, (k) => [['E', 1, 6.8, 7.35 + 3.2 * k, 8.65 + 3.2 * k, 0.04, BIG, OFFICE, 5, k + 1]]),
    ['A', 1.3, 5.4, 3.1, 4.7, 0.05, BIG, SMALL, 3], ['A', 11, 14.5, 3, 4.6, 0.05, BIG, SMALL, 3], ['A', 15.8, 19.8, 3, 4.6, 0.05, BIG, SMALL, 3], ['A', 15.8, 19.8, 0, 2.5, 0.05, BIG, SMALL, 3], ['E', 0.5, 6.7, 2.95, 4.6, 0.05, BIG, SMALL, 5], ['K', 0.4, 2.7, 2.95, 4.6, 0.05, BIG, SMALL, 2],
  ],
  boxes: [
    ['V', -3.4, 0, 5.05, 5.6, -8.5, 1, CHALK], ['V', 0, 17.1, 5.35, 5.6, 0, 1, CHALK], ['V', -3.4, 17.1, 5.6, 6.35, 0.85, 1, CHALK], ['V', 0, 16.9, 5.1, 5.59, -0.3, 0, CHALK],
    ...[1.2, 6, 11.4, 16.3].map((u) => ['V', u, u + 0.5, 5.6, 6.75, 0.8, 1.06, CHALK]),
    ...[[-2.8, CHALK], [1.6, CHALK], [6.8, BLUE], [11.7, GOLD], [16.2, BLUE]].map(([u, c]) => ['V', u, u + 0.55, -0.8, 5.34, -2.5, -1.95, c]),
    ...[0, 5.5, 11.05, 16.6].map((u) => ['V', u, u + 0.3, 5.6, 15.6, 0, 0.3, 0xe2e0da]), ['V', 0, 16.95, 15.2, 15.6, 0, 0.35, 0xe2e0da], ...[1, 2].map((k) => ['V', 0.3, 16.6, 5.5 + 3.2 * k, 5.75 + 3.2 * k, 0, 0.18, 0xe2e0da]),
    ['V', 5.6, 11.3, 8.6, 8.8, 0.18, 1.3, CHALK], ['V', 5.6, 11.3, 8.8, 9.55, 1.15, 1.3, CHALK],
    ['E', 0, 0.45, -0.8, 5.4, 0, 0.12, BLUE], ['E', 0.45, 6.8, 2.7, 2.95, 0, 0.1, BLUE], ['E', 6.75, 7.65, -0.8, 5.4, 0, 0.1, GOLD], ['E', 0, 7.68, 5.35, 5.6, 0, 1, CHALK], ['K', 0, 2.95, 5.35, 5.59, 0, 0.9, CHALK],
    ...up(3, (k) => [['E', 0, 7.68, 5.6 + 3.2 * k, 6.35 + 3.2 * k, 0.85, 1, CHALK]]), ...[1, 2].map((k) => ['E', 0, 7.68, 5.4 + 3.2 * k, 5.6 + 3.2 * k, 0, 1, CHALK]),
    ['A', 10.4, 10.9, -0.8, 5, 0, 0.15, GOLD], ['A', 14.7, 15.4, -0.8, 5, 0, 0.12, BLUE],
  ],
  floors: [['V', [[-3.4, 0], [16.95, 0], [16.8, -4], [-3.4, -4]], 5.34, false, 0xb9b5ac]],
  rails: [['V', -3.3, 17, 6.35, 0.35, 0.93, 'bars', 0xc9c9c6], ['V', 0.1, 16.8, 15.6, 0.8, 0, 'bars', 0xb9b9b6], ['E', -1.4, 4.4, -0.1, 0.95, 1.6, 'bars', 0xd8c75a]],
  boards: [
    ['E', 0.5, 6.7, 0.1, 2.68, 0.05, 'wash', 0.05], ['E', 0.5, 6.7, 2.62, 2.86, 0.13, 'strip'], ['K', 0.4, 2.7, 0.1, 2.68, 0.05, 'pale'], ['K', 0.4, 2.7, 2.68, 2.92, 0.08, 'strip'], ['A', 11, 14.5, 0.1, 2.68, 0.06, 'wash', 0.05], ['A', 11, 14.6, 2.7, 2.94, 0.08, 'strip'], ['A', 15.5, 19.9, 2.7, 2.94, 0.13, 'strip'],
    ['A', 1.3, 5.4, 0.1, 2.9, 0.05, 'pale'], ['A', 6.1, 9.5, 0, 2.95, 0.05, 'hall'], ['A', 6.7, 8.5, 3.15, 4.05, 0.08, 'sima'], ['G', 0.6, 3, 12.4, 13.9, 0.06, 'sima'], ['E', 6.9, 7.5, 3.3, 3.75, 0.13, 'plateE'],
  ],
  pictures: { wash: [400, 166, glass(3, '#7d8d8c', 0.52)], pale: [200, 136, glass(4, '#94a09f')], strip: [600, 26, strip], hall: [240, 208, hall], sima: [170, 90, sima], plateE: plate(72, 54, '#1d3f86', [['ΟΔΟΣ', 0.25, 'plain', 11, '#eef1f6'], ['ΠΥΘΑΓΟΡΑ', 0.6, 'plain', 13, '#eef1f6']]) },
  glows: [['A', 17.8, 1.4, 3, 2.6, 2, 1]],
  street: [['clear', 'V', 8, 11.5, 14, 'tree'], ...[-4.5, -2.6, -0.5, 7.3, 13.3, 14.8, 19.9].map((u) => ['clear', 'V', u, 11.6, 1.4, 'stuff'])],
};

function tag(g, w, h) {
  ground(g, w, h, '#a5a39f'), (g.fillStyle = '#c9836f'), g.fillRect(w * 0.55, h * 0.1, w * 0.12, h * 0.5), g.fillRect(w * 0.55, h * 0.1, w * 0.3, h * 0.08); const r = dice(23);
  for (const c of ['#1f2023', '#3a4f9a', '#1f2023', '#8a2f3a']) { (g.strokeStyle = c), (g.lineWidth = 3), g.beginPath(), g.moveTo(w * r(), h * (0.4 + 0.5 * r())); for (let k = 0; k < 7; k++) g.quadraticCurveTo(w * r(), h * (0.35 + 0.6 * r()), w * r(), h * (0.4 + 0.5 * r())); g.stroke(); }
}
function agency(g, w, h) {
  ground(g, w, h, '#2b2b2f'), (g.fillStyle = '#b51b26'), g.fillRect(w * 0.12, h * 0.1, w * 0.7, h * 0.8), (g.fillStyle = '#7f858a'); for (let x = w * 0.12; x < w * 0.84; x += 8) g.fillRect(x, h * 0.08, 3, 3), g.fillRect(x, h * 0.9, 3, 3);
  says(g, 'CREATIVITY THAT DELIVERS', w * 0.47, h * 0.76, w * 0.45, 'plain', h * 0.15, '#e6b9b8');
}
const WHITE = 0xe9eae8;
const tower = {
  name: 'iliou-pythagora tower', at: AT, seed: 18031, levels: 7, gf: 6, fh: 2.8, back: 0, first: 9, paint: WHITE, slab: [0.2, WHITE],
  ring: [[12.4, -28.1, 2], [17.4, -29.5, 2], [19.2, -22.9, 2], [22.8, -23.9, 2], [24.9, -16.4, 1], [16.2, -14, 0]],
  frames: { T: { wall: 4 }, R: { wall: 3 }, A: { wall: 4, from: [0, -3], to: [9.02, -3] }, end: { wall: 4, from: [9.02, -3], to: [9.02, 0] }, left: { wall: 4, from: [0, 0], to: [0, -3] } },
  storeys: { 4: [[9.02, 'blind']], 3: [[7.79, 'blind']] },
  plain: [['A', 0, null, -0.8, 6, 0, 0x4a4b4e], ['end', 0, null, -0.8, 6, 0, 0xb4b4b1], ['left', 0, null, -0.8, 6, 0, 0xd5d6d4], ['R', 0, null, -0.8, 6, 0, 0xcfcfcb]],
  panes: [...up(6, (k) => [['T', 1, 8.1, 6.8 + 2.8 * k, 8.15 + 2.8 * k, 0.04, BIG, OFFICE, 4, k + 1]]), ['A', 0.6, 8.4, 4.4, 5.6, 0.05, BIG, OFFICE, 5], ['A', 0.7, 1.9, 0, 2.8, 0.05, DOOR], ['A', 2, 3.8, 0.1, 2.8, 0.05, BIG, OFFICE]],
  boxes: [
    ['T', 0.02, 0.75, -0.8, 6, -0.8, 0, WHITE], ['T', 8.25, 9, -0.8, 6, -0.8, 0, WHITE], ['T', 0.75, 8.25, 5.6, 6, -0.4, 0, WHITE], ['T', 0, 9.02, 22.8, 23.7, -0.25, 0, WHITE],
    ...[1.7, 3.3, 4.9, 6.5, 7.9].map((u) => ['T', u, u + 0.12, 5.65, 5.93, -2.95, -0.4, 0xb9bab8]), ...[-1.2, -2].map((o) => ['T', 0.8, 8.2, 5.66, 5.92, o, o + 0.12, 0xb9bab8]),
    ['T', 1.2, 8.1, 13.7, 15, 0.05, 1.1, 0x8b908f], ['T', 9.1, 10.9, -0.8, 3.2, -3.4, -3, 0xa5a39f],
  ],
  rounds: [['T', 4.65, 1.1, 2, 13.7, 15, 0x8b908f, -90, 90]],
  floors: [['T', [[0, 0], [9.02, 0], [9.02, -3], [0, -3]], 5.94, false, 0xd8d9d6]],
  boards: [['A', 0.2, 8.8, 3.1, 4.3, 0.06, 'agency'], ['A', 4, 8.3, 0, 2.95, 0.06, 'shut'], ['end', 0.1, 2.1, 0, 3, 0.04, 'tag'], ['T', 9.12, 10.88, 0, 3.15, -2.96, 'tag']],
  pictures: { agency: [560, 78, agency], shut: [150, 150, roller('#8f918f', '#66686a')], tag: [170, 230, tag] },
  street: [['clear', 'T', -0.9, 3.9, 2, 'tree']],
};

/** The big painting on the school. A boy holds the books there; this city shows no people, so his books, colours and town stand alone. */
function mural(g, w, h) {
  ground(g, w, h, '#b7c0b6'); const blot = (x, y, r, c) => { const f = g.createRadialGradient(w * x, h * y, 2, w * x, h * y, w * r); f.addColorStop(0, c), f.addColorStop(1, 'rgba(183,192,182,0)'), (g.fillStyle = f), g.fillRect(0, 0, w, h); };
  blot(0.08, 0.6, 0.15, '#5aa79c'), blot(0.62, 0.55, 0.15, '#57b089'), blot(0.72, 0.82, 0.13, '#c9b843'), blot(0.88, 0.06, 0.18, '#4fb08f'), blot(0.86, 0.68, 0.12, '#8fb7b0');
  (g.strokeStyle = '#26282a'), (g.lineWidth = 3), (g.lineJoin = 'round');
  [['#d9c88a', '#efe9d6'], ['#c88f8f', '#eee3d6'], ['#8fae6a', '#e9ead8'], ['#d8a27c', '#efe6d6'], ['#7fa79a', '#e6eae0']].forEach(([c, page], k) => {
    const x = w * (0.2 + 0.006 * k), y = h * (0.36 + 0.1 * k), a = w * 0.25, b = h * 0.095;
    (g.fillStyle = c), g.beginPath(), g.moveTo(x, y), g.lineTo(x + a * 0.62, y - h * 0.05), g.lineTo(x + a * 0.62, y + b - h * 0.05), g.lineTo(x, y + b), g.closePath(), g.fill(), g.stroke();
    (g.fillStyle = page), g.beginPath(), g.moveTo(x + a * 0.62, y - h * 0.05), g.lineTo(x + a, y + h * 0.005), g.lineTo(x + a, y + b), g.lineTo(x + a * 0.62, y + b - h * 0.05), g.closePath(), g.fill(), g.stroke();
  });
  (g.fillStyle = '#b9d08c'), g.beginPath(), g.moveTo(w * 0.206, h * 0.36), g.lineTo(w * 0.355, h * 0.31), g.lineTo(w * 0.45, h * 0.365), g.lineTo(w * 0.3, h * 0.42), g.closePath(), g.fill(), g.stroke();
  g.save(), g.beginPath(), g.moveTo(w * 0.48, h * 0.98), g.bezierCurveTo(w * 0.42, h * 0.7, w * 0.5, h * 0.55, w * 0.58, h * 0.58), g.bezierCurveTo(w * 0.7, h * 0.62, w * 0.68, h * 0.9, w * 0.62, h * 0.98), g.closePath(), g.clip();
  for (let k = 0; k < 12; k++) (g.strokeStyle = ['#6fae5e', '#5d4f86', '#2b2d33', '#9cc58a'][k % 4]), (g.lineWidth = h * 0.045), g.beginPath(), g.moveTo(w * 0.38, h * (0.5 + 0.045 * k)), g.quadraticCurveTo(w * 0.55, h * (0.42 + 0.045 * k), w * 0.74, h * (0.56 + 0.045 * k)), g.stroke();
  g.restore(), town(g, w, h, 0.84, 15, 41), says(g, 'URBAN ACT', w * 0.93, h * 0.93, w * 0.1, 'plain', 11, '#2b2d30'), (g.fillStyle = 'rgba(90,96,94,.5)'), g.fillRect(0, h * 0.13, w, 2), g.fillRect(0, h * 0.52, w, 2);
}
/** Outlines of houses, one before the other. */
function town(g, w, h, top, n, seed) {
  const r = dice(seed); (g.strokeStyle = '#1d1e21'), (g.lineWidth = 2.5);
  for (let k = 0; k < n; k++) { const x = (w * k) / n - 6, a = (w / n) * (1 + 0.6 * r()), y = h * (top + (1 - top) * 0.75 * r()); (g.fillStyle = ['#8f9298', '#9fa2a6', '#858990'][k % 3]), g.fillRect(x, y, a, h), g.strokeRect(x, y, a, h), g.strokeRect(x - 4, y, a + 8, 7); if (k % 3 === 0) g.strokeRect(x + a * 0.3, y + 16, a * 0.25, 12); }
}
function lower(g, w, h) {
  ground(g, w, h, '#92959a'), town(g, w, h, 0.05, 11, 77), town(g, w, h, 0.42, 9, 19);
  const x = w * 0.62, y = h * 0.3; (g.fillStyle = '#a4a7ab'), g.fillRect(x, y + 28, 92, 60), g.strokeRect(x, y + 28, 92, 60), g.beginPath(), g.moveTo(x + 22, y + 28), g.lineTo(x + 46, y + 8), g.lineTo(x + 70, y + 28), g.closePath(), g.fill(), g.stroke(), g.beginPath(), g.arc(x + 46, y + 4, 14, Math.PI, 0), g.closePath(), g.fill(), g.stroke();
  for (let k = 0; k < 4; k++) g.beginPath(), g.arc(x + 14 + 21 * k, y + 60, 6, Math.PI, 0), g.lineTo(x + 20 + 21 * k, y + 78), g.lineTo(x + 8 + 21 * k, y + 78), g.closePath(), g.stroke();
  (g.strokeStyle = '#c2536b'), (g.lineWidth = 3), g.beginPath(), g.moveTo(w * 0.24, h * 0.3), g.bezierCurveTo(w * 0.3, h * 0.7, w * 0.36, h * 0.2, w * 0.34, h * 0.62), g.stroke(), (g.strokeStyle = '#3d5fa0'), g.beginPath(), g.moveTo(w * 0.8, h * 0.1), g.bezierCurveTo(w * 0.86, h * 0.3, w * 0.78, h * 0.3, w * 0.86, h * 0.42), g.stroke();
  for (const u of [0.1, 0.89]) (g.fillStyle = '#6c625c'), g.fillRect(w * u, h * 0.34, w * 0.055, h * 0.4), (g.fillStyle = '#a59a90'), [0, 1, 2, 3, 4, 5].forEach((k) => g.fillRect(w * u, h * (0.36 + 0.065 * k), w * 0.055, 3));
}
const PLASTER = 0xb4b9b3;
const school = {
  name: 'iliou-pythagora school', at: AT, seed: 11409, levels: 3, gf: 5.2, fh: 4, back: 0, first: 9, paint: PLASTER, slab: [0.2, PLASTER],
  // The long walls have a corner in their middle because nothing may be hung more than 20 m from one.
  ring: [[-0.5, 22.7, 2], [7.5, 50.9, 2], [15.5, 79.1, 2], [3.4, 82.5, 1], [-4.6, 54.3, 1], [-12.6, 26.1, 1]],
  frames: { M: { wall: 5 }, W: { wall: 3 }, U: { wall: 4 }, O: { wall: 0 }, Q: { wall: 1 } },
  storeys: { 0: [[29.31, 'blind']], 1: [[29.31, 'blind']], 3: [[29.31, 'blind']], 4: [[29.31, 'blind']], 5: [[12.56, 'blind']] },
  plain: [['M', 0, null, -0.8, 5.2, 0, 0x92959a], ...['W', 'U', 'O', 'Q'].map((f) => [f, 0, null, -0.8, 5.2, 0, 0xa3a7a4])],
  panes: ['W', 'U', 'O', 'Q'].flatMap((f) => [[1.4, 3.4], [6.4, 8.3, 1], [10.4, 12.3, 2]].map(([a, z, ...storey]) => [f, 1.5, 27.5, a, z, 0.04, BIG, OFFICE, 10, ...storey])),
  boxes: [['M', -0.1, 12.6, 5, 5.25, 0, 0.7, 0xb9bab6], ['M', 0, 12.56, 13.2, 13.45, -0.2, 0.05, PLASTER], ['M', 1.7, 3, -0.8, 1.6, 5.8, 6.9, 0xc8262a], ['M', 1.75, 2.95, 1.2, 1.7, 6.9, 6.93, 0x5e1214], ['M', 1.75, 2.95, 0.2, 1, 6.9, 6.93, 0xc9ccc8]],
  rails: [['M', 0.2, 12.5, -0.3, 2.3, 1.8, 'bars', 0x7fa9c4], ['M', 3.4, 13, -0.1, 0.95, 4.2, 'bars', 0xdcc23a], ['M', 3.4, 13, -0.1, 0.95, 6.9, 'bars', 0xdcc23a]],
  boards: [['M', 0.02, 12.54, 5.27, 13.18, 0.05, 'mural'], ['M', 0.02, 12.54, 0, 4.98, 0.05, 'lower']],
  pictures: { mural: [640, 404, mural], lower: [600, 239, lower] },
  street: [['clear', 'M', -3.5, 9.3, 1.5, 'tree'], ['bush', 'M', 14.5, 5, 1.3]],
};

const CREAM = 0xe6e1d3, STEEL = 0x2f7099, LATTICE = 0xb3a78f;
/** Tall panes with blinds let down behind them. */
const hallPanes = (n, top, foot, blind, bar) => (g, w, h) => {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, top), f.addColorStop(1, foot), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = blind), g.fillRect(0, h * 0.04, w, h * 0.34), g.fillRect(0, h * 0.54, w, h * 0.16), (g.fillStyle = 'rgba(200,220,230,.09)'), g.fillRect(w * 0.15, 0, w * 0.18, h), g.fillRect(w * 0.6, 0, w * 0.1, h);
  (g.fillStyle = bar); for (let k = 0; k <= n; k++) g.fillRect((w * k) / n - 3, 0, 6, h); for (const y of [0, 0.4, 0.52, 0.985]) g.fillRect(0, h * y, w, 5);
};
const beams = [0.3, 2.2, 4.1];
const offices = {
  name: 'iliou-pythagora offices', at: AT, seed: 13352, levels: 7, gf: 4.6, fh: 3, back: 0, first: 9, paint: 0xe8e9e6, slab: [0.2, 0xe8e9e6],
  // The map gives one height to the tower and to the glass hall before it: the ring is the tower alone, the hall is a box.
  ring: [[51.1, 18, 2], [46.6, 19.3, 1], [50.5, 33.5, 0], [32.1, 38.4, 2], [30.3, 32, 1], [24.3, 10.4, 1], [41.9, 5.6, 1], [43.5, 11.4, 1], [48.9, 10, 1]],
  frames: { W: { wall: 4 }, N: { wall: 5 }, X: { wall: 6 }, Y: { wall: 7 }, Z: { wall: 8 }, B: { wall: 1 }, G: { wall: 4, from: [6.1, 0], to: [6.1, 14.1] }, H: { wall: 4, from: [6.1, 14.1], to: [14.4, 14.1] } },
  storeys: { 1: [[14.73, 'blind']], 4: [[22.42, 'blind']], 5: [[18.24, 'blind']], 6: [[6.02, 'blind']], 7: [[5.58, 'blind']], 8: [[8.3, 'blind']] },
  plain: ['W', 'N', 'X', 'Y', 'Z', 'B'].map((f) => [f, 0, null, -0.8, 4.6, 0, CREAM]),
  panes: [
    ...up(6, (k) => [['N', 0.4, 17.8, 14], ['W', 0.6, 20, 14], ['X', 0.5, 5.5, 4], ['Y', 0.5, 5.1, 4], ['Z', 0.5, 7.8, 5], ['B', 0.6, 14, 9]].map(([f, a, z, n]) => [f, a, z, 5.6 + 3 * k, 7.15 + 3 * k, 0.04, BIG, OFFICE, n, k + 1])),
    ['N', 0.8, 8.8, 0.2, 4, 0.04, BIG, OFFICE, 5], ['N', 9.6, 17.6, 0.2, 4, 0.04, BIG, OFFICE, 5], ['W', 0.6, 5.6, 0.2, 4, 0.04, BIG, OFFICE, 3],
  ],
  boxes: [
    ['W', 6.1, 14.4, -0.8, 6.2, 0, 14.1, CREAM], ['W', 22.1, 22.4, -0.8, 3, 0, 14, 0xb3b4b2],
    ...up(6, (k) => [['N', 0, 18.24, 4.75 + 3 * k, 4.95 + 3 * k, 0, 0.35, 0xf0f0ed], ['W', 0, 22.4, 4.75 + 3 * k, 4.95 + 3 * k, 0, 0.35, 0xf0f0ed]]), ['N', 0, 18.24, 22.3, 22.9, -0.2, 0.35, 0xf0f0ed], ['W', 0, 22.4, 22.3, 22.9, -0.2, 0.34, 0xf0f0ed],
    ...beams.flatMap((o) => [['G', 0, 14.8, 6.3, 6.48, o, o + 0.16, STEEL], ['G', 0, 14.8, 7.3, 7.46, o, o + 0.16, STEEL]]), ...[0.1, 2.5, 4.9, 7.3, 9.7, 12.1, 14.5].flatMap((u) => [['G', u, u + 0.16, 6.5, 6.64, 0, 4.3, STEEL], ['G', u, u + 0.12, 6.48, 7.3, 4.12, 4.24, STEEL]]),
    ...[[2.8, 14.5], [5.6, 12], [8.4, 9.5]].map(([u, y]) => ['G', u, u + 0.16, 7.4, y, 0.3, 0.46, STEEL]), ...up(26, (k) => [['G', 0.4 * k, 0.4 * k + 0.42, 16.8 - 0.36 * k, 17.24 - 0.36 * k, 0.28, 0.48, STEEL]]), ['G', 0, 5.6, 12, 12.16, 0.3, 0.46, STEEL], ['G', 0, 8.4, 9.5, 9.66, 0.3, 0.46, STEEL],
    ...[[14.6, 0.5], [16.4, 0.5], [14.6, 2.3], [16.4, 2.3]].map(([u, o]) => ['W', u, u + 0.14, -0.8, 24.5, o, o + 0.14, LATTICE]), ...up(8, (k) => [['W', 14.6, 16.54, 2.9 + 3 * k, 3.02 + 3 * k, 0.5, 2.44, LATTICE]]),
  ],
  boards: [['G', 0.4, 8.7, 0.25, 5.8, 0.05, 'smoked', 0.04], ['G', 9.5, 13.4, 0.25, 5.8, 0.05, 'smoked2', 0.04], ['H', 0.3, 1.7, 0.1, 4.8, 0.05, 'green1', 0.04], ['H', 2.3, 7.6, 0.1, 4.8, 0.05, 'green', 0.04], ['G', 13.5, 14.05, 3.1, 3.5, 0.04, 'plateI']],
  pictures: { smoked: [330, 220, hallPanes(3, '#2c3a44', '#16191b', 'rgba(74,74,60,.6)', '#4c5355')], smoked2: [155, 220, hallPanes(2, '#2c3a44', '#16191b', 'rgba(74,74,60,.6)', '#4c5355')], green1: [56, 188, hallPanes(1, '#7f9aa6', '#2b3230', 'rgba(150,158,126,.8)', '#c3c7c4')], green: [212, 188, hallPanes(3, '#7d8872', '#2b3230', 'rgba(150,158,126,.8)', '#c3c7c4')], plateI: plate(72, 52, '#1d3f86', [['ΟΔΟΣ', 0.25, 'plain', 11, '#eef1f6'], ['ΗΛΙΑ ΗΛΙΟΥ', 0.6, 'plain', 13, '#eef1f6']]) },
  street: [...[0.8, 3, 4.8, 7.6].map((u, k) => ['bush', 'H', u, 1.6, [1, 0.8, 1.2, 0.9][k]]), ['mulberry', 'H', -0.6, 3.6, 1], ['mulberry', 'H', 9, 3.6, 1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '16_34': { 18032: paints, 30498: cleaners, 18031: tower, 11409: school, 13352: offices } };
