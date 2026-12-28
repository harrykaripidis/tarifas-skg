// The old municipal building in the garden of Koumoundourou square, on Παναγή Τσαλδάρη. Measured on Mapillary 926914501972305 (January 2023), and on 1315773342584300, 4941138765986721, 1236380967156938 (August 2022),
// 345907290742874, 1008393013218892 and 101984849092477 (November 2021) for the railing and what trees hid.
// The map makes the arcade shorter than five arches need beside the pavilions, so both pavilions gave it a metre.
// The low side wings are boxes and not part of the ring, because a house has one height only.
import { ground } from './draw.js';

const AT = [-1181, -602];
const CREAM = 0xf3e4b8, WHITE = 0xf0ebdf, STONE = 0xd6c9ae, RED = 0x74302a, IRON = 0x34332f, DARK = 0x7d5444;
const GF = 7.8, TOP = 13.1, LONG = 13.36, SIDE = 20.99, PITCH = 2.472, FLOOR = 1.9;
const col = (k) => 0.5 + PITCH * k, mid = (k) => 0.5 + PITCH * (k + 0.5);

/** The five round arches; what is under them lies in the shade of the arcade. */
function arches(g, w, h) {
  const m = w / LONG, r = 0.98 * m;
  ground(g, w, h, '#f3e4b8');
  for (let k = 0; k < 5; k++) {
    const x = mid(k) * m;
    (g.fillStyle = '#e9e4d8'), g.beginPath(), g.arc(x, h, r + 0.2 * m, Math.PI, 0), g.fill();
    const f = g.createLinearGradient(0, h - r, 0, h); f.addColorStop(0, '#3d2620'), f.addColorStop(1, '#6a3128');
    (g.fillStyle = f), g.beginPath(), g.arc(x, h, r, Math.PI, 0), g.fill();
  }
}
/** Rings side by side cut out of white stone: under the windows, between the columns and on the wings. */
const lattice = (n) => (g, w, h) => {
  ground(g, w, h, '#8d8371'); const b = w / n;
  (g.strokeStyle = '#ebe6da'), (g.lineWidth = h * 0.13);
  for (let k = 0; k < n; k++) g.beginPath(), g.arc((k + 0.5) * b, h / 2, h * 0.3, 0, 7), g.moveTo(k * b, h * 0.1), g.lineTo(k * b + b * 0.25, h * 0.3), g.moveTo((k + 1) * b, h * 0.1), g.lineTo((k + 1) * b - b * 0.25, h * 0.3), g.moveTo(k * b, h * 0.9), g.lineTo(k * b + b * 0.25, h * 0.7), g.moveTo((k + 1) * b, h * 0.9), g.lineTo((k + 1) * b - b * 0.25, h * 0.7), g.stroke();
  (g.fillStyle = '#ebe6da'), g.fillRect(0, 0, w, h * 0.12), g.fillRect(0, h * 0.88, w, h * 0.12);
};

/** Tall dark casements: the game's own windows are too small and pale for this house. */
const casement = (door) => (g, w, h) => {
  ground(g, w, h, '#4a4b43');
  for (const x of [0.09, 0.54]) for (const [y, t] of [[0.04, 0.2], [0.27, 0.32], [0.62, door ? 0.35 : 0.34]]) {
    const f = g.createLinearGradient(0, h * y, w * 0.4, h * (y + t)); f.addColorStop(0, '#39413f'), f.addColorStop(1, '#1c2121');
    (g.fillStyle = f), g.fillRect(w * x, h * y, w * 0.37, h * t);
  }
};

/** A pavilion's front: a pair of tall windows on each floor between white pilasters, and a gable. */
const pavilion = (f) => {
  const wide = 7.99, c = wide / 2, steps = 12, out = [];
  for (const [y0, y1] of [[2.4, 4.9], [8.5, 10.8]]) {
    for (const [a, z] of [[c - 1.33, c - 1.06], [c - 0.14, c + 0.14], [c + 1.06, c + 1.33]]) out.push([f, a, z, y0 - 0.1, y1 + 0.2, 0, 0.12, WHITE]);
    out.push([f, c - 1.5, c + 1.5, y1 + 0.2, y1 + 0.55, 0, 0.24, WHITE], [f, c - 1.45, c + 1.45, y0 - 0.35, y0 - 0.1, 0, 0.2, WHITE]);
  }
  out.push([f, 0, 0.55, -0.8, 12.4, 0, 0.09, WHITE], [f, wide - 0.55, wide, -0.8, 12.4, 0, 0.09, WHITE], [f, 0, wide, 7.25, 7.8, 0, 0.2, WHITE], [f, -0.35, wide + 0.35, 12.4, TOP, 0, 0.45, WHITE]);
  for (let k = 0; k < steps; k++) {
    const y = TOP + 0.115 * k, a = -0.35 + ((c + 0.35) * k) / steps, e = Math.min(a + 0.95, c);
    out.push([f, a, e, y, y + 0.115, -8, 0.45, WHITE], [f, wide - e, wide - a, y, y + 0.115, -8, 0.45, WHITE]);
    if (e < c) out.push([f, e, wide - e, y, y + 0.115, -8, 0.06, CREAM]);
  }
  out.push([f, -0.3, -0.05, TOP + 0.1, TOP + 0.55, 0.1, 0.35, DARK], [f, wide + 0.05, wide + 0.3, TOP + 0.1, TOP + 0.55, 0.1, 0.35, DARK]);
  return out;
};
const CASE = 'tsaldari-h10 casement';
const pair = (f) => [[2.4, 4.9], [8.5, 10.8]].flatMap(([y0, y1]) => [[f, 2.94, 3.85, y0, y1, 0.04, CASE], [f, 4.14, 5.05, y0, y1, 0.04, CASE]]);
/** A side wing on the long wall f, from u = a to z. */
const wing = (f, a, z, neck) => [
  [f, a, z, -0.8, 6.2, 1.5, 6.55, CREAM], [f, ...neck, -0.8, 5.6, 0, 1.5, CREAM],
  [f, a - 0.15, z + 0.15, 6.2, 6.45, 1.35, 6.7, WHITE], [f, a, z, 6.45, 7.15, 1.5, 6.55, WHITE],
];

// F runs along the railing of the garden, four metres before the pavilions
const POSTS = [0, 3.2, 6.4, 9.6, 12.8, 22.1, 25.3, 28.5, 31.7, 34.9];
const old = {
  name: 'tsaldari-h10 municipal', at: AT, seed: 21193, levels: 2, gf: GF, fh: 5.3, back: 0, first: 9, paint: CREAM, slab: [0.2, WHITE], worn: 0.25,
  ring: [[-6.94, 0.55, 1], [-5.74, 2.75, 1], [6.04, -3.55, 1], [4.84, -5.75, 1], [11.9, -9.5, 1], [21.9, 9, 2], [13.9, 13.2, 2], [11.7, 9.1, 2], [9.6, 10.2, 2], [10.3, 11.5, 2], [4.4, 14.6, 2], [3.7, 13.3, 2], [1.6, 14.4, 2], [3.8, 18.6, 2], [-4.1, 22.8, 1], [-14, 4.3, 1]],
  frames: {
    P: { wall: 0 }, A: { wall: 1 }, Q: { wall: 2 }, E: { wall: 3 }, S: { wall: 4 }, T: { wall: 14 }, W: { wall: 15 },
    I: { wall: 1, from: [0, -2.6], to: [LONG, -2.6] }, il: { wall: 1, from: [0, 0], to: [0, -2.6] }, ir: { wall: 1, from: [LONG, -2.6], to: [LONG, 0] },
    en: { wall: 4, from: [14.05, 6.55], to: [14.05, 1.5] }, ee: { wall: 4, from: [7, 6.55], to: [14.05, 6.55] }, wn: { wall: 14, from: [6.95, 1.5], to: [6.95, 6.55] },
    F: { wall: 3, from: [-3, 4], to: [32.35, 4] },
  },
  storeys: { 0: [[2.51, 'blind']], 1: [[LONG, 'blind']], 2: [[2.51, 'blind']], 3: [[7.99, 'blind']], 4: [[21.03, 'blind']], 14: [[20.98, 'blind']], 15: [[7.99, 'blind']] },
  plain: [...['P', 'Q', 'E', 'W', 'S', 'T'].map((f) => [f, 0, null, -0.8, GF, 0, CREAM]), ['I', 0, null, -0.8, GF, 0, RED], ['il', 0, null, -0.8, GF, 0, 0xc9a98a], ['ir', 0, null, -0.8, GF, 0, 0xc9a98a]],
  boxes: [
    ...pavilion('E'), ...pavilion('W'), ...wing('S', 7, 14.05, [9, 12.05]), ...wing('T', 6.95, 14, [8.95, 12]),
    ...['S', 'T'].flatMap((f) => [[f, 0, SIDE, 7.26, 7.79, 0, 0.18, WHITE], [f, 0, SIDE, 12.41, TOP - 0.01, 0, 0.43, WHITE]]),
    // arcade
    ['A', 0, LONG, -0.8, FLOOR, -2.6, 0.05, WHITE], ['A', 0, LONG, 6.2, GF, -0.5, 0, CREAM],
    ...[0, 1, 2, 3, 4, 5].flatMap((k) => [['A', Math.max(0, col(k) - 0.26), Math.min(LONG, col(k) + 0.26), FLOOR, 5.95, -0.5, -0.02, WHITE], ['A', Math.max(0, col(k) - 0.34), Math.min(LONG, col(k) + 0.34), 5.95, 6.2, -0.56, 0.07, WHITE]]),
    ...[0, 1, 3, 4].map((k) => ['A', col(k) + 0.26, col(k + 1) - 0.26, FLOOR, 2.65, -0.32, -0.2, WHITE]),
    ...[0, 1, 2, 3, 4].map((k) => ['I', mid(k) - 0.72, mid(k) + 0.72, 5, 5.3, 0, 0.12, WHITE]),
    ['A', 0, LONG, GF, 8.2, 0, 0.25, WHITE], ['A', 0, LONG, 12.4, TOP - 0.02, 0, 0.4, WHITE],
    ...[0, 1, 2, 3, 4].map((k) => ['A', mid(k) - 0.7, mid(k) + 0.7, 11.3, 11.55, 0, 0.16, WHITE]),
    ...Array.from({ length: 22 }, (_, k) => ['A', 0.3 + 0.6 * k, 0.46 + 0.6 * k, TOP - 0.02, TOP + 0.22, 0.15, 0.33, DARK]),
    // garden behind its wall, and the steps from the gate
    ['F', 0, 15.2, -0.4, 1.12, -0.4, 0, STONE], ['F', 20.15, 35.35, -0.4, 1.12, -0.4, 0, STONE],
    ['F', 0.05, 15.15, -0.4, 1, -3.95, -0.4, 0x6f6a4c], ['F', 20.2, 35.3, -0.4, 1, -3.95, -0.4, 0x6f6a4c], ['F', 11.05, 15.15, -0.4, 0.98, -6.4, -3.95, 0x6f6a4c], ['F', 20.2, 24.3, -0.4, 0.98, -6.4, -3.95, 0x6f6a4c],
    ...[0, 1, 2, 3, 4, 5, 6, 7, 8].map((k) => ['F', 15.2, 20.15, -0.4, 0.2 * (k + 1), -6.42, -2.6 - 0.38 * k, WHITE]),
    ...POSTS.flatMap((u) => [['F', u, u + 0.5, 1.12, 2.8, -0.45, 0.03, STONE], ['F', u - 0.07, u + 0.57, 2.8, 2.95, -0.52, 0.1, WHITE]]),
    ...[15.2, 19.3].flatMap((u) => [['F', u, u + 0.85, -0.4, 3.2, -0.8, 0.05, STONE], ['F', u - 0.1, u + 0.95, 3.2, 3.42, -0.9, 0.15, WHITE]]),
  ],
  rounds: [15.62, 19.72].map((u) => ['F', u, -0.37, 0.24, 3.42, 3.85, WHITE]),
  // the map's bus shelter stands where the photos have more railing at the kerb: that part is left out
  rails: [
    ...POSTS.map((u, k) => ['F', u + 0.5, k === 4 ? 15.2 : POSTS[k + 1] ?? 35.35, 1.12, 1.45, -0.2, 'bars', IRON]), ['F', 20.15, 22.1, 1.12, 1.45, -0.2, 'bars', IRON],
    ['F', 16.05, 19.3, 0.05, 2.7, -0.35, 'bars', IRON], ['F', 24, 35, -0.1, 0.95, 3.2, 'bars', IRON],
  ],
  hedges: [['F', 0.6, 15, -1.2, 1.9], ['F', 20.4, 35, -1.2, 1.9]],
  boards: [
    ...pair('E'), ...pair('W'),
    ...[0, 1, 2, 3, 4].map((k) => ['A', mid(k) - 0.5, mid(k) + 0.5, 9.7, 11.3, 0.04, CASE]),
    ...[0, 1, 3, 4].map((k) => ['I', mid(k) - 0.55, mid(k) + 0.55, 2.4, 5, 0.05, CASE]), ['I', mid(2) - 0.65, mid(2) + 0.65, FLOOR, 5, 0.05, 'tsaldari-h10 door'],
    ...[2, 5.5, 15.4, 18.6].flatMap((u) => [['S', u - 0.5, u + 0.5, 8.5, 10.8, 0.04, CASE], ['T', SIDE - u - 0.5, SIDE - u + 0.5, 8.5, 10.8, 0.04, CASE]]),
    ...[15.4, 18.6].flatMap((u) => [['S', u - 0.5, u + 0.5, 2.4, 4.9, 0.04, CASE], ['T', SIDE - u - 0.5, SIDE - u + 0.5, 2.4, 4.9, 0.04, CASE]]),
    ['A', 0, LONG, 6.2, GF - 0.02, 0.03, 'tsaldari-h10 arches'],
    ...[0, 1, 2, 3, 4].map((k) => ['A', mid(k) - 0.7, mid(k) + 0.7, 9.05, 9.6, 0.04, 'tsaldari-h10 rings']), ...[0, 1, 3, 4].map((k) => ['A', col(k) + 0.28, col(k + 1) - 0.28, FLOOR + 0.02, 2.63, -0.17, 'tsaldari-h10 rings']),
    ['en', 0.05, 5, 6.5, 7.1, 0.03, 'tsaldari-h10 long'], ['ee', 0.05, 7, 6.5, 7.1, 0.03, 'tsaldari-h10 long'], ['wn', 0.05, 5, 6.5, 7.1, 0.03, 'tsaldari-h10 long'],
    ...['en', 'wn'].flatMap((f) => [1.6, 3.3].map((u) => [f, u, u + 0.28, 3.4, 4.4, 0.03, 'tsaldari-h10 slit'])),
  ],
  pictures: { 'tsaldari-h10 casement': [100, 250, casement(false)], 'tsaldari-h10 door': [130, 300, casement(true)], 'tsaldari-h10 arches': [700, 83, arches], 'tsaldari-h10 rings': [150, 58, lattice(3)], 'tsaldari-h10 long': [420, 50, lattice(8)], 'tsaldari-h10 slit': [16, 48, (g, w, h) => ground(g, w, h, '#2b2a27')] },
  street: [
    ['clear', 'F', 4, 0, 5, 'fence'], ['clear', 'F', 12, 0, 5, 'fence'], ['clear', 'F', 20, 0, 5, 'fence'], ['clear', 'F', 28, 0, 5, 'fence'], ['clear', 'F', 34, 0, 4, 'fence'],
    ['mulberry', 'F', -2.8, 2.8, 1.3], ['mulberry', 'F', 10.8, 2.8, 1.1], ['mulberry', 'F', 22, 2.8, 1.1],
    ['orange', 'E', 1.4, 2.1, 0.8], ['orange', 'A', 1, 4.4, 0.8], ['orange', 'A', 3.4, 4.4, 0.8], ['orange', 'A', 10.2, 4.4, 0.8], ['orange', 'W', 0.3, 2.1, 0.8],
    ['bush', 'F', -3.4, -4.6], ['lamp', 'F', 7.6, 2.8],
  ],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '13_24': { 21193: old } };
