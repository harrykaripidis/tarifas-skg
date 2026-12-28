// Κυδαντιδών with Καλλισθένους in Άνω Πετράλωνα: the taverna on the corner. Mapillary 328647065712139 and 449113090252587 (November 2021), 1009113799697914 and 355986789796927 (February 2022).
// The newer two were taken on a market day, when stalls and sheets hid the front: the ground floor follows the older ones.
import { ground, says } from './draw.js';

const AT = [-1845, 652];
const CREAM = 0xeadcb8, PEACH = 0xd3ad90, SALMON = 0xb98a70, RED = 0x84483a, IVORY = 0xd9d2c4, WOOD = 0xc78f3e;
const GF = 4.5, FH = 3;

const NAVY = '#1c365f', YELLOW = '#ecd9a6';
/** What stands in one bay between the red pillars. parts: [from, to, 'glass' | 'door' | 'sign'] in metres. */
const bay = (wide, parts) => (g, w, h) => {
  const m = w / wide, Y = (y) => h - y * m; ground(g, w, h, NAVY);
  for (const [a, z, kind] of parts) {
    const x = a * m, b = (z - a) * m, low = kind === 'door' ? 0.75 : 1.02;
    const f = g.createLinearGradient(x, 0, x + b, h); f.addColorStop(0, '#1b2024'), f.addColorStop(0.5, '#0e1114'), f.addColorStop(1, '#15191b');
    (g.fillStyle = f), g.fillRect(x + 7, 8, b - 14, Y(low) - 8);
    (g.fillStyle = 'rgba(190,205,215,.05)'), g.beginPath(), g.moveTo(x + b * 0.2, Y(low)), g.lineTo(x + b * 0.42, 8), g.lineTo(x + b * 0.6, 8), g.lineTo(x + b * 0.38, Y(low)), g.fill();
    if (kind === 'door') { (g.fillStyle = '#1c3a69'), g.fillRect(x + 12, Y(0.65), b - 24, 0.5 * m); continue; }
    (g.fillStyle = '#b9705a'), g.fillRect(x, Y(0.93), b, 0.93 * m);
    const n = Math.max(1, Math.round((z - a) / 2)), c = Y(0.47);
    for (let k = 0; k < n; k++) for (const [r, col] of [[1, '#34548a'], [0.76, '#c98a72'], [0.55, '#34548a'], [0.32, '#c98a72']]) {
      const cx = x + (b * (k + 0.5)) / n; (g.fillStyle = col), g.beginPath(), g.moveTo(cx - 0.72 * m * r, c), g.lineTo(cx, c - 0.35 * m * r), g.lineTo(cx + 0.72 * m * r, c), g.lineTo(cx, c + 0.35 * m * r), g.fill();
    }
    if (kind === 'sign') {
      const cx = x + b / 2, cy = Y(1.85), gold = '#d8c39a'; (g.strokeStyle = gold), (g.lineWidth = 2.5), g.beginPath(), g.ellipse(cx, cy, b * 0.42, 0.46 * m, 0, 0, 7), g.stroke();
      says(g, 'Εστιατόριο', cx, cy - 0.27 * m, b * 0.5, 'comic', 0.16 * m, gold), says(g, 'Το Θεραπευτήριο', cx, cy + 0.27 * m, b * 0.62, 'comic', 0.16 * m, gold);
      for (let k = -2; k <= 2; k++) g.fillRect(cx + k * 0.1 * m - 1, cy - 0.13 * m, 2, 0.2 * m), g.beginPath(), g.arc(cx + k * 0.1 * m, cy + 0.1 * m, 0.035 * m, 0, 7), g.fill();
    }
  }
};
const roller = (g, w, h) => { ground(g, w, h, '#74513f'); (g.fillStyle = '#573a2d'); for (let y = 4; y < h; y += 6) g.fillRect(0, y, w, 2); g.fillRect(0, 0, 3, h), g.fillRect(w - 3, 0, 3, h); };
const hem = (g, w, h) => { ground(g, w, h, YELLOW); says(g, 'Το Θεραπευτήριο', w / 2, h * 0.54, w * 0.9, 'comic', h * 0.62, '#6b6458'); };

/** By day the chairs stand upside down on the tables, as in the photographs. */
const table = (u) => [
  ['N', u, u + 0.8, 0.7, 0.75, 0.75, 1.45, 0xe9e6df], ...[[0.03, 0.78], [0.72, 0.78], [0.03, 1.37], [0.72, 1.37]].map(([a, o]) => ['N', u + a, u + a + 0.05, -0.2, 0.7, o, o + 0.05, 0xe3e0d8]),
  ...[0.02, 0.43].flatMap((a) => [['N', u + a, u + a + 0.36, 0.76, 0.82, 0.9, 1.3, 0xb98a45], ...[[0, 0.9], [0.32, 0.9], [0, 1.26], [0.32, 1.26]].map(([b, o]) => ['N', u + a + b, u + a + b + 0.04, 0.82, 1.28, o, o + 0.04, WOOD]), ['N', u + a + 0.04, u + a + 0.32, 1.05, 1.09, 1.265, 1.295, WOOD]]),
];
/** A balcony that goes round the corner, its concrete edge as high as a low wall. */
const round = (y, end, start, out) => [
  ['N', -out, end, y - 0.1, y + 0.1, 0, out, SALMON], ['S', start, 14.76, y - 0.1, y + 0.1, 0, out, SALMON],
  ['N', -out - 0.02, end, y - 0.12, y + 0.6, out - 0.1, out + 0.02, PEACH], ['S', start, 14.76 + out - 0.1, y - 0.12, y + 0.6, out - 0.1, out + 0.02, PEACH],
  ['N', end - 0.1, end + 0.02, y - 0.12, y + 0.6, 0, out - 0.1, PEACH], ['S', start - 0.02, start + 0.1, y - 0.12, y + 0.6, 0, out - 0.1, PEACH],
];

const taverna = {
  name: 'kydantidon-h1 taverna', at: AT, seed: 6039, levels: 3, gf: GF, fh: FH, back: 0, first: 9, paint: 0xc0a68a, slab: [0.2, PEACH], worn: 0.35,
  // The map counts the balcony over Καλλισθένους as part of the house: its wall stands 1.4 m further in.
  ring: [[12.1, -9.3, 1], [7.18, 1.53, 1], [-6.22, -4.67, 0], [-2.8, -12.1, 2], [1.2, -10.3, 2], [2.7, -13.6, 0]],
  frames: { N: { wall: 0 }, S: { wall: 1 } },
  storeys: { 0: [[11.88, 'blind']], 1: [[14.76, 'blind']] },
  plain: [['N', 0, 10.9, -0.8, GF, 0, RED], ['N', 10.9, null, -0.8, GF, 0, 0x8f8a82], ['S', 0, 4.4, -0.8, GF, 0, 0xc4a083], ['S', 4.4, null, -0.8, GF, 0, RED]],
  panes: [],
  boxes: [
    ...[[0, 0.65], [6.05, 6.5], [10.2, 10.9]].map(([a, z]) => ['N', a, z, -0.8, GF - 0.12, 0, 0.14, RED]),
    ...[[4.4, 4.9], [9.2, 9.65], [14.1, 14.76]].map(([a, z]) => ['S', a, z, -0.8, GF - 0.12, 0, 0.14, RED]),
    ...round(GF, 11.5, 0.6, 1.2), ...round(GF + FH, 11.1, 1.2, 1),
    ['N', -0.7, 11.88, 10.42, 10.64, 0, 0.7, 0xb9a592], ['S', 0, 14.76, 10.42, 10.64, 0, 0.7, 0xb9a592],
    ...[0.95, 2.95, 5.3, 7.2, 9.1].flatMap(table),
  ],
  rails: [['N', -1.15, 11.45, 5.1, 0.42, 1.15, 'ornate', IVORY], ['S', 0.65, 15.9, 5.1, 0.42, 1.15, 'ornate', IVORY], ['N', -0.95, 11.05, 8.1, 0.42, 0.95, 'ornate', IVORY], ['S', 1.25, 15.7, 8.1, 0.42, 0.95, 'ornate', IVORY]],
  cloths: [['N', -0.2, 6.85, 4.32, 2.2, 1.45, CREAM], ['N', 6.92, 11.85, 4.32, 2.2, 1.45, CREAM], ['S', 4.6, 11, 4.32, 1.6, 1.2, CREAM], ['N', 4.9, 11, 10.3, 1.1, 0.5, 0xe4dfd3]],
  boards: [
    ['N', 0.65, 6.05, 0, 3.4, 0.05, 'left', 0.12], ['N', 6.5, 10.2, 0, 3.4, 0.05, 'right', 0.12], ['S', 4.9, 9.2, 0, 3.4, 0.05, 'right', 0.12], ['S', 9.65, 14.1, 0, 3.4, 0.05, 'right', 0.12],
    // The game's awnings are all striped, and this one is known for its plain yellow.
    ...[[-0.2, 6.85], [6.92, 11.85]].flatMap(([a, z]) => [['N', a, z, 2.88, 4.31, 0, 'plain', 0, 'cloth'], ['N', a, z, 2.65, 2.87, 2.24, 'plain']]), ['S', 4.6, 11, 3.13, 4.31, 0, 'plain', 0, 'cloth'],
    ['N', 2.7, 4.2, 2.66, 2.86, 2.27, 'hem'], ['N', 8.6, 10.1, 2.66, 2.86, 2.27, 'hem'],
    ...[[2.6, 4.2], [7.8, 9.3]].map(([a, z]) => ['N', a, z, 4.7, 6.85, 0.05, 'roller']), ...[[1, 2.4], [5.6, 7.4]].map(([a, z]) => ['N', a, z, 7.7, 9.85, 0.05, 'roller']),
    ...[4.7, 7.7].flatMap((y) => [[2.6, 4.1], [7, 8.5], [11.4, 12.9]].map(([a, z]) => ['S', a, z, y, y + 2.15, 0.05, 'roller'])),
  ],
  pictures: { left: [648, 408, bay(5.4, [[0, 1.95, 'glass'], [1.95, 3, 'door'], [3, 5.4, 'sign']])], right: [444, 408, bay(3.7, [[0, 1.85, 'glass'], [1.85, 3.7, 'glass']])], roller: [90, 130, roller], hem: [220, 30, hem], plain: [16, 16, (g, w, h) => ground(g, w, h, YELLOW)] },
  glows: [['N', 3.4, 1.2, 3, 2.8, 1.9, 1.2], ['N', 8.4, 1.2, 3, 2.8, 1.9, 1.2]],
  street: [['clear', 'S', 9, 2, 6, 'tree'], ['orange', 'S', 12.6, 2.1, 1.35], ['orange', 'S', 7.4, 2.1, 1.15], ['planter', 'N', -1.3, 1.6]],
};

export const PORTRAITS = { '10_29': { 6039: taverna } };
