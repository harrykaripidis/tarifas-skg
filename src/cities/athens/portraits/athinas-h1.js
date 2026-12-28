// Αθηνάς, the two neoclassical houses under one iron canopy. Measured on Mapillary 1152248007069603, 843323741882841 and 1906675259885452 (December 2025).
// The map puts the party wall between them 1.2 m too far north: in all three photos the cream house ends right of its last white pillar, so the shared corner is moved.
import { ground, says } from './draw.js';

const AT = [-607, -853];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const WHITE = 0xe6e3da, IRON = 0x25211f, CREAM = 0xe8dcb4, YELLOW = 0xeeddA0, STONE = 0xd2cfc6;

/** A tall window with its shutters folded back, in a white surround. */
const tall = (leaf, line) => (g, w, h) => {
  ground(g, w, h, '#e6e3da'); (g.fillStyle = '#c4c0b4'), g.fillRect(w * 0.13, h * 0.03, w * 0.74, h * 0.97);
  for (const x of [0.15, 0.7]) { (g.fillStyle = leaf), g.fillRect(w * x, h * 0.05, w * 0.15, h * 0.95), (g.fillStyle = line); for (let y = h * 0.08; y < h * 0.96; y += 5) g.fillRect(w * (x + 0.02), y, w * 0.11, 1.6); }
  (g.fillStyle = '#f1efe8'), g.fillRect(w * 0.3, h * 0.05, w * 0.4, h * 0.95);
  for (const x of [0.335, 0.52]) for (const [a, b] of [[0.08, 0.15], [0.27, 0.42]]) { const f = g.createLinearGradient(0, h * a, w * 0.2, h * (a + b)); f.addColorStop(0, '#71808a'), f.addColorStop(1, '#2b3238'), (g.fillStyle = f), g.fillRect(w * x, h * a, w * 0.145, h * b); }
  (g.fillStyle = '#d2cfc6'), g.fillRect(w * 0.335, h * 0.74, w * 0.145, h * 0.2), g.fillRect(w * 0.52, h * 0.74, w * 0.145, h * 0.2);
};
const WOOD = '#2a1a18', EDGE = '#442d28';
const panel = (g, x, y, w, h) => ((g.strokeStyle = EDGE), (g.lineWidth = 2), g.strokeRect(x, y, w, h));
/** The grocer in the old wooden front, 7.95 m by 4.9 m. */
function market(g, w, h) {
  const m = w / 7.95, Y = (y) => h - y * m, r = dice(11); ground(g, w, h, WOOD);
  const lit = (a, b, y0, y1) => {
    const f = g.createLinearGradient(0, Y(y1), 0, Y(y0)); f.addColorStop(0, '#e4d3a2'), f.addColorStop(0.35, '#b49a68'), f.addColorStop(1, '#4e4130'), (g.fillStyle = f), g.fillRect(a * m, Y(y1), (b - a) * m, (y1 - y0) * m);
    for (let y = y0 + 0.1; y < y1 - 0.8; y += 0.27) { (g.fillStyle = '#4a3b2a'), g.fillRect(a * m, Y(y), (b - a) * m, 2); for (let x = a; x < b - 0.07; x += 0.05 + 0.05 * r()) (g.fillStyle = ['#8d5040', '#b5975a', '#71785a', '#c9bfa6', '#6a5040', '#94805e'][Math.floor(r() * 6)]), g.fillRect(x * m, Y(y + 0.1 + 0.1 * r()), 0.05 * m, 0.2 * m), (g.fillStyle = '#5a4732'), g.fillRect(a * m, Y(y) + 2, (b - a) * m, 0.05 * m); }
    (g.fillStyle = '#fff6d8'); for (let k = 0; k < 3; k++) g.fillRect((a + (b - a) * (0.15 + 0.28 * k)) * m, Y(y1 - 0.25), 0.3 * m, 3);
  };
  lit(0.15, 2.38, 1.4, 3.5), lit(5.5, 7.83, 1.4, 3.4), lit(3.15, 3.95, 0.15, 3.4), lit(4.15, 4.55, 1.2, 2.9), lit(4.85, 5.05, 1.4, 3.3), lit(2.8, 2.98, 1.4, 3.3);
  (g.fillStyle = WOOD); for (const x of [0.75, 1.75, 6.05, 7.2]) g.fillRect(x * m, Y(3.5), 0.09 * m, 2.1 * m);
  for (const [a, b] of [[0.15, 0.75], [0.9, 1.7], [1.85, 2.38], [5.5, 6.05], [6.2, 7.15], [7.3, 7.83]]) panel(g, a * m, Y(1.25), (b - a) * m, 1 * m);
  panel(g, 4.1 * m, Y(1.05), 0.5 * m, 0.85 * m);
  for (const [a, b] of [[0.15, 1.2], [1.3, 2.38], [2.95, 3.9], [4, 5], [5.5, 6.6], [6.7, 7.83]]) (g.fillStyle = '#3b3a38'), g.fillRect(a * m, Y(4.7), (b - a) * m, 0.62 * m), panel(g, a * m, Y(4.7), (b - a) * m, 0.62 * m);
  (g.fillStyle = '#1f3a2c'), g.fillRect(0.95 * m, Y(2.1), 0.4 * m, 0.55 * m);
  (g.fillStyle = '#e0672a'), g.beginPath(), g.ellipse(3.02 * m, Y(3.77), 0.15 * m, 0.11 * m, -0.6, 0, 7), g.fill();
  says(g, 'ΣΚΛΑΒΕΝΙΤΗΣ', 4.2 * m, Y(3.76), 1.95 * m, 'plain', 0.27 * m, '#e9e6df');
}
function doors(g, w, h) {
  ground(g, w, h, WOOD); (g.fillStyle = '#35302d'), g.fillRect(w * 0.08, h * 0.05, w * 0.84, h * 0.16);
  for (const x of [0.1, 0.54]) { panel(g, w * x, h * 0.27, w * 0.36, h * 0.7), (g.fillStyle = '#87918f'), g.fillRect(w * (x + 0.09), h * 0.42, w * 0.18, h * 0.27), panel(g, w * (x + 0.07), h * 0.74, w * 0.22, h * 0.19); }
}
/** The row of small panes over each shop, one pattern for the whole yellow house. */
const lights = (g, w, h) => { (g.fillStyle = '#c9c8c1'), g.fillRect(0, 0, w, h * 0.3); for (const x of [0.07, 0.53]) for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) (g.fillStyle = j ? '#4b4f4c' : '#5d625e'), g.fillRect(w * (x + 0.135 * i), h * (0.05 + 0.105 * j), w * 0.115, h * 0.09); };
/** A clothes shop: its name on the grey lintel, clothes in cold light, a red price sheet. */
const brands = (name, atm, notes, sheet) => (g, w, h) => {
  ground(g, w, h, '#c9c8c1'), lights(g, w, h); const r = dice(name.length + sheet * 90 + 3), y = h * 0.4;
  says(g, name, w / 2, h * 0.345, w * 0.94, 'slab', h * 0.042, '#2f2f2d');
  const f = g.createLinearGradient(0, y, 0, h); f.addColorStop(0, '#dfe9ee'), f.addColorStop(0.3, '#8d9aa3'), f.addColorStop(1, '#3a3d42'), (g.fillStyle = f), g.fillRect(w * 0.04, y, w * 0.92, h - y);
  for (const [top, long] of [[0.53, 0.13], [0.74, 0.17]]) { (g.fillStyle = '#d5dade'), g.fillRect(w * 0.05, h * top - 3, w * 0.9, 2); for (let x = 0.05; x < 0.92; x += 0.022 + 0.014 * r()) { const c = w * x, d = h * (long + 0.05 * r()); (g.fillStyle = ['#23242a', '#4a3835', '#6d727a', '#343d4c', '#75614f', '#17181c', '#9b9690'][Math.floor(r() * 7)]), g.beginPath(), g.moveTo(c + w * 0.02, h * top), g.lineTo(c + w * 0.044, h * (top + 0.02)), g.lineTo(c + w * 0.048, h * top + d), g.lineTo(c, h * top + d), g.lineTo(c, h * (top + 0.02)), g.fill(); } }
  (g.fillStyle = '#eeeae6'), g.fillRect(w * 0.06, y + 3, w * 0.88, h * 0.075), says(g, notes, w * (atm ? 0.68 : 0.5), y + h * 0.043, w * (atm ? 0.5 : 0.82), 'plain', h * 0.045, '#b3262d', 800);
  if (sheet) { const x = w * sheet; (g.fillStyle = '#ece6e4'), g.fillRect(x, h * 0.5, w * 0.36, h * 0.38); ['ΡΟΥΧΑ', '1,99€', 'ΜΠΟΥΦΑΝ', '4,99€'].forEach((t, k) => says(g, t, x + w * 0.18, h * (0.555 + 0.085 * k), w * 0.32, 'plain', h * (k % 2 ? 0.06 : 0.036), '#b3262d', 800)); }
  if (atm) (g.fillStyle = '#12692f'), g.fillRect(0, h * 0.38, w * 0.36, h * 0.62), says(g, 'ATM', w * 0.18, h * 0.45, w * 0.24, 'plain', h * 0.045, '#f0f4ee', 800), (g.strokeStyle = '#3fe06a'), (g.lineWidth = 3), g.strokeRect(w * 0.06, h * 0.52, w * 0.24, h * 0.36), (g.fillStyle = '#1c2a24'), g.fillRect(w * 0.09, h * 0.55, w * 0.18, h * 0.12);
  (g.fillStyle = '#dcdbd5'), g.fillRect(w * 0.965, h * 0.3, w * 0.035, h * 0.7), g.fillRect(w * (atm ? 0.36 : 0), h * 0.38, w * 0.035, h * 0.62);
};
function red(g, w, h) { ground(g, w, h, '#c9c8c1'), lights(g, w, h), (g.fillStyle = '#b32a18'), g.fillRect(w * 0.05, h * 0.32, w * 0.9, h * 0.68), (g.fillStyle = '#1c1715'), g.fillRect(w * 0.53, h * 0.45, w * 0.37, h * 0.55); (g.fillStyle = '#5d2a20'), g.fillRect(w * 0.14, h * 0.48, w * 0.26, h * 0.2); (g.strokeStyle = '#861c10'), (g.lineWidth = 2), g.strokeRect(w * 0.14, h * 0.73, w * 0.26, h * 0.2), g.strokeRect(w * 0.1, h * 0.35, w * 0.8, h * 0.08); }
/** What little shows behind the kiosk: a dark front with goods hung out. */
function dark(g, w, h) { ground(g, w, h, '#c9c8c1'), lights(g, w, h), (g.fillStyle = '#1d1b1c'), g.fillRect(w * 0.04, h * 0.33, w * 0.92, h * 0.67); const r = dice(7); for (let k = 0; k < 26; k++) (g.fillStyle = ['#d8d2c2', '#2f4f8a', '#8a3a35', '#5b5f62'][k % 4]), g.fillRect(w * (0.07 + 0.8 * r()), h * (0.45 + 0.4 * r()), w * 0.06, h * 0.055); }
function warm(g, w, h) { ground(g, w, h, '#c9c8c1'), lights(g, w, h); const f = g.createLinearGradient(0, h * 0.33, 0, h); f.addColorStop(0, '#e0a45c'), f.addColorStop(0.5, '#a8713a'), f.addColorStop(1, '#4a3324'), (g.fillStyle = f), g.fillRect(w * 0.05, h * 0.33, w * 0.9, h * 0.67), (g.fillStyle = '#6a4427'), g.fillRect(w * 0.1, h * 0.72, w * 0.8, h * 0.2); for (let k = 0; k < 7; k++) (g.fillStyle = k % 2 ? '#c8502c' : '#d9b04a'), g.fillRect(w * (0.13 + 0.105 * k), h * 0.67, w * 0.08, h * 0.05); }
function snacks(g, w, h) {
  ground(g, w, h, '#3a2c25'), (g.fillStyle = '#56504a'), g.fillRect(w * 0.06, h * 0.03, w * 0.88, h * 0.26), (g.fillStyle = '#c07a3c'), g.fillRect(w * 0.03, h * 0.35, w * 0.94, h * 0.13);
  for (let k = 0; k < 6; k++) (g.fillStyle = k % 2 ? '#e8cf9a' : '#8b3b22'), g.beginPath(), g.ellipse(w * (0.14 + 0.145 * k), h * 0.42, w * 0.055, h * 0.028, 0, 0, 7), g.fill();
  (g.fillStyle = '#d8b98a'), g.fillRect(w * 0.42, h * 0.52, w * 0.5, h * 0.2), (g.fillStyle = '#b79c74'), g.fillRect(w * 0.05, h * 0.52, w * 0.32, h * 0.46); const r = dice(5);
  for (let k = 0; k < 40; k++) (g.fillStyle = ['#3f7d8c', '#c44f3a', '#e2d7bd', '#54713f'][k % 4]), g.fillRect(w * (0.07 + 0.045 * (k % 6)), h * (0.54 + 0.06 * Math.floor(k / 6)), w * 0.035, h * (0.03 + 0.015 * r()));
}
/** The cast border along the edge of the canopy. */
const lace = (g, w, h) => { ground(g, w, h, '#25211f'); (g.strokeStyle = '#4f4943'), (g.lineWidth = 2); for (let x = h / 2; x < w; x += h * 0.8) g.beginPath(), g.arc(x, h * 0.55, h * 0.27, 0, 7), g.stroke(); (g.fillStyle = '#4a443f'), g.fillRect(0, 0, w, h * 0.14); };

/** Balcony: slab, front railing, the two returns, consoles. */
const slab = (f, a, b, y, deep) => [[f, a, b, y - 0.18, y, 0, deep, STONE], ...[a + 0.25, b - 0.45].map((u) => [f, u, u + 0.2, y - 0.6, y - 0.18, 0, deep * 0.65, WHITE])];
const ends = (f, a, b, y, deep, col) => [a, b - 0.05].map((u) => [f, u, u + 0.05, y + 0.86, y + 0.92, 0, deep - 0.03, col]);
const canopy = (f, len, pillars) => [[f, 0, len, 5.5, 5.62, 0, 2.7, IRON], ...pillars.flatMap((u) => [[f, u, u + 0.08, 5.3, 5.5, 0, 2.6, IRON], [f, u, u + 0.08, 4.9, 5.3, 0, 0.9, IRON]])];
/** Stepped, since a painted triangle would bring a square of another yellow with it. */
const gable = (f, u, y) => [[f, u - 1.05, u + 1.05, y, y + 0.14, 0, 0.4, WHITE], ...[0, 1, 2, 3, 4, 5].map((k) => [f, u - 0.96 + 0.16 * k, u + 0.96 - 0.16 * k, y + 0.14 + 0.08 * k, y + 0.22 + 0.08 * k, 0, 0.3, WHITE])];
const lintel = (f, u, y, w = 1) => [[f, u - w, u + w, y, y + 0.16, 0, 0.32, WHITE], [f, u - w + 0.1, u + w - 0.1, y - 0.2, y, 0, 0.14, WHITE]];

const OLIVE = 0xa9ad86, L = 13.64, bays = [3, 6.65, 8.35, 12], up = [6.2, 10.9, 15.6];
const cream = {
  name: 'athinas-h1 cream', at: AT, seed: 31332, levels: 4, gf: 6.2, fh: 4.7, back: 0, first: 1, paint: CREAM, slab: [0.2, STONE],
  ring: [[22.17, -0.42, 0], [0.77, -4.62, 1], [3.4, -18, 0], [30, -12.8, 0], [28.4, -4.7, 2], [23.2, -5.7, 2]],
  frames: { A: { wall: 1 } },
  storeys: { 1: [[L, 'blind']] },
  plain: [['A', 0, null, -0.8, 6.2, 0, 0xcfccc2, 0.4]],
  boxes: [
    ...canopy('A', L, [1.5, 5, 7.4, 10.3, 13]),
    ...[[1.05, 2.03], [10, 10.65], [12.55, 13.6]].flatMap(([a, b]) => [['A', a, b, -0.8, 4.75, 0, 0.28, WHITE], ['A', a - 0.05, b + 0.03, 4.75, 4.95, 0, 0.36, WHITE], ['A', a - 0.03, b + 0.02, -0.8, 0.35, 0, 0.34, STONE]]),
    ...[0, 1, 2, 3, 4, 5].map((k) => ['A', 0, 1, -0.2 + 0.85 * k, 0.55 + 0.85 * k, 0, 0.16, 0xd9c48c]),
    ...[0, 1, 2, 3, 4, 5, 6].map((k) => ['A', 0, L, 6.75 + 0.55 * k, 6.79 + 0.55 * k, 0, 0.02, 0xb9ae8c]),
    ['A', 0, L, 10.35, 10.6, 0, 0.2, WHITE], ['A', 0, 1.1, 10.9, 19.4, 0, 0.1, WHITE], ['A', L - 0.9, L, 10.9, 19.4, 0, 0.1, WHITE],
    ['A', 0, L, 6.02, 6.2, 0, 1, STONE], ...ends('A', 0.3, L - 0.1, 6.2, 1, OLIVE),
    ...up.slice(1).flatMap((y) => [[2.05, 3.95], [5.6, 9.4], [11.05, 12.95]].flatMap(([a, b]) => [...slab('A', a, b, y, 0.85), ...ends('A', a, b, y, 0.85, OLIVE)])),
    ...up.slice(1).flatMap((y) => [[3, 1], [7.5, 1.9], [12, 1]].flatMap(([u, w]) => lintel('A', u, y + 3.45, w))),
    ...bays.map((u) => ['A', u - 0.4, u + 0.4, 19.5, 20, 0, 0.03, 0x3d4042]),
    ['A', 0, L, 20.15, 20.5, 0, 0.35, WHITE], ['A', 0, L, 20.5, 20.75, 0, 0.8, STONE], ['A', 0, L, 20.75, 21.2, 0, 0.3, WHITE],
    ['A', 2.9, 3, -0.2, 3.3, 3, 3.1, 0x2a6fd0],
  ],
  rails: [['A', 0.3, L - 0.1, 6.2, 0.92, 0.97, 'ornate', OLIVE], ...up.slice(1).flatMap((y) => [[2.05, 3.95], [5.6, 9.4], [11.05, 12.95]].map(([a, b]) => ['A', a, b, y, 0.92, 0.82, 'ornate', OLIVE]))],
  boards: [['A', 2.05, 10, 0, 4.9, 0.06, 'athinas-h1 market', 0.3], ['A', 10.65, 12.55, 0, 4.9, 0.06, 'athinas-h1 doors'], ['A', 0, L, 5.28, 5.66, 2.73, 'athinas-h1 lace'],
    ...up.flatMap((y) => bays.map((u) => ['A', u - 0.82, u + 0.82, y, y + 3.25, 0.07, 'athinas-h1 green']))],
  pictures: { 'athinas-h1 market': [690, 425, market], 'athinas-h1 doors': [114, 294, doors], 'athinas-h1 lace': [682, 19, lace], 'athinas-h1 green': [115, 228, tall('#bcc7a3', '#8f9c7a')] },
  glows: [['A', 5.9, 1.4, 3.6, 3, 2.3, 1.2]],
  street: [['clear', 'A', 10.9, 4.5, 1.5, 'tree'], ['lamp', 'A', 1.6, 3], ['bollard', 'A', 2.3, 3.3], ['basket', 'A', 3.4, 2.9]],
};

const M = 17.04, GREY = 0x9aa3a8, six = [2, 4.6, 7.25, 9.85, 12.5, 15.1], posts = [[0, 0.12], [2.1, 2.3], [5.5, 5.7], [7.3, 7.4], [9.9, 10.15], [12.4, 12.6], [15.05, 15.45], [16.85, 17.04]];
const yellow = {
  name: 'athinas-h1 yellow', at: AT, seed: 31330, levels: 3, gf: 6.2, fh: 4.75, back: 0, first: 1, paint: YELLOW, slab: [0.2, STONE],
  ring: [[24, 17.2, 0], [-2.5, 12.1, 1], [0.77, -4.62, 0], [27.17, 0.48, 0]],
  frames: { B: { wall: 1 } },
  storeys: { 1: [[M, 'blind']] },
  plain: [['B', 0, null, -0.8, 6.2, 0, 0xc9c8c1, 0.4]],
  boxes: [
    ...canopy('B', M, [0.05, 2.15, 5.55, 9.95, 12.45, 15.2, 16.9]),
    ...posts.map(([a, b]) => ['B', a, b, -0.8, 4.95, 0, 0.2, WHITE]), ['B', 0, M, 4.95, 5.15, 0, 0.24, WHITE],
    ...[[3.55, 5.65], [6, 11.1], [11.45, 13.55]].flatMap(([a, b]) => [...slab('B', a, b, 6.25, 0.85), ...ends('B', a, b, 6.25, 0.85, GREY)]),
    ...[4.6, 7.25, 9.85, 12.5].flatMap((u) => [...slab('B', u - 0.9, u + 0.9, 11, 0.6), ...ends('B', u - 0.9, u + 0.9, 11, 0.6, GREY), ...gable('B', u, 9.35)]),
    ...[2, 15.1].flatMap((u) => [...lintel('B', u, 9.55), ['B', u - 0.95, u + 0.95, 6.55, 6.75, 0, 0.2, WHITE], ['B', u - 0.95, u + 0.95, 11.1, 11.3, 0, 0.2, WHITE]]),
    ...six.flatMap((u) => lintel('B', u, 14.3)),
    ['B', 0, 0.7, 6.2, 15, 0, 0.1, WHITE], ['B', M - 0.7, M, 6.2, 15, 0, 0.1, WHITE],
    ['B', 0, M, 15, 15.3, 0, 0.06, 0xa83a42], ['B', 0, M, 15.3, 15.7, 0, 0.35, WHITE], ['B', 0, M, 15.7, 15.95, 0, 0.8, STONE], ['B', 0, M, 15.95, 16.8, 0, 0.12, WHITE], ['B', 0, M, 16.8, 16.95, 0, 0.22, STONE],
  ],
  rails: [...[[3.55, 5.65], [6, 11.1], [11.45, 13.55]].map(([a, b]) => ['B', a, b, 6.25, 0.92, 0.82, 'ornate', GREY]), ...[4.6, 7.25, 9.85, 12.5].map((u) => ['B', u - 0.9, u + 0.9, 11, 0.92, 0.57, 'ornate', GREY])],
  boards: [['B', 0.12, 2.1, 0, 4.9, 0.06, 'athinas-h1 red'], ['B', 2.3, 5.5, 0, 4.9, 0.06, 'athinas-h1 dark'], ['B', 5.7, 7.3, 0, 4.9, 0.06, 'athinas-h1 warm', 0.3],
    ['B', 7.4, 9.9, 0, 4.9, 0.06, 'athinas-h1 one', 0.3], ['B', 10.15, 12.4, 0, 4.9, 0.06, 'athinas-h1 two', 0.3], ['B', 12.6, 15.05, 0, 4.9, 0.06, 'athinas-h1 three', 0.3], ['B', 15.45, 16.85, 0, 4.9, 0.06, 'athinas-h1 snacks', 0.15],
    ['B', 0, M, 5.28, 5.66, 2.73, 'athinas-h1 lace2'],
    ...[4.6, 7.25, 9.85, 12.5].flatMap((u) => [['B', u - 0.82, u + 0.82, 6.25, 9.3, 0.07, 'athinas-h1 grey'], ['B', u - 0.82, u + 0.82, 11, 14.1, 0.07, 'athinas-h1 grey']]), ...[2, 15.1].flatMap((u) => [['B', u - 0.82, u + 0.82, 6.75, 9.35, 0.07, 'athinas-h1 grey'], ['B', u - 0.82, u + 0.82, 11.3, 14.1, 0.07, 'athinas-h1 grey']])],
  pictures: { 'athinas-h1 red': [120, 294, red], 'athinas-h1 dark': [160, 245, dark], 'athinas-h1 warm': [96, 294, warm], 'athinas-h1 one': [250, 490, brands('ALL ABOUT BRANDS', true, 'ΕΠΩΝΥΜΑ', 0.5)], 'athinas-h1 two': [225, 490, brands('BRAND STORE', false, 'BRANDS', 0)], 'athinas-h1 three': [245, 490, brands('ALL ABOUT BRANDS', false, "WOMEN'S   MEN'S", 0.3)],
    'athinas-h1 snacks': [112, 392, snacks], 'athinas-h1 lace2': [852, 19, lace], 'athinas-h1 grey': [115, 220, tall('#9ba4ab', '#737d85')] },
  glows: [['B', 11.2, 1.4, 3.6, 3.4, 2, 1.2]],
  // Both trees are feathery and still green in December; the game's mulberry stands bare then.
  street: [['clear', 'B', 6.8, 4.5, 1.5, 'tree'], ['kiosk', 'B', 3.9, 2.2, 2.4], ['orange', 'B', 0, 3, 0.8], ['plane', 'B', 8.9, 3, 0.8], ['lamp', 'B', 11.3, 3], ['scooter', 'B', 10.1, 2.7], ['bollard', 'B', 1.6, 3.3], ['bollard', 'B', 6.4, 3.3], ['bollard', 'B', 13.2, 3.3], ['bollard', 'B', 15.6, 3.3]],
};

export const PORTRAITS = { '15_23': { 31332: cream, 31330: yellow } };
