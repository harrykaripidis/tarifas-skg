// Two houses on Καλλιρρόης: the Hotel Ilissos and the gutted offices beside it. From Mapillary 463304665499975, 125539986662810, 210092847974502, 638066137400359 (November 2021) and, for the back street, 957327101539165 (February 2022).
// The cameras are really some 8 m further out than their positions say, so metres read off the straightened photos are 1.75 times too small: the lengths here come from the fronts of the map, the heights from the same scale.
import { BIG, CAFE, OFFICE, ground, says } from './draw.js';

const AT = [-1236, 1571];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

const MARBLE = 0xcfcecb, FASCIA = 0xaaa29a, BRONZE = 0x85806f;
const F0 = 5.2, FH = 2.95, TOP = F0 + 6 * FH;
/** Bays of the hotel; the two over the entrance share one parapet. */
const BAYS = [[0.45, 2.95], [3.3, 5.8], [6.15, 8.65], [9, 11.5], [11.9, 17.3], [17.75, 20.05], [20.5, 22.9]];
const PIERS = [[0, 0.62], [2.65, 3.35], [5.6, 6.3], [8.5, 9.15], [11.45, 12.05], [17.15, 17.8], [19.9, 20.55], [22.75, 23.5]];
const six = [0, 1, 2, 3, 4, 5];
const grid = (f) => [
  ...PIERS.map(([a, z]) => [f, a, z, -0.8, TOP, 0, 0.18, MARBLE]), [f, 14.35, 14.8, F0, TOP, 0, 0.16, MARBLE],
  ...six.flatMap((k) => BAYS.map(([a, z]) => [f, a, z, F0 + FH * k, F0 + FH * k + 0.78, 0, 1.05, FASCIA])),
  [f, 0, 23.5, TOP - 0.02, TOP + 0.9, 0, 1.1, FASCIA],
];
const rows = (f) => six.map((k) => [f, 0.3, 23.2, F0 + FH * k + 0.78, F0 + FH * k + 2.6, 0.05, BIG, OFFICE, 24, k + 1]);

const canopy = (g, w, h) => {
  ground(g, w, h, '#a39786'); says(g, 'HOTEL ILISSOS', w * 0.5, h * 0.54, w * 0.54, 'slab', h * 0.5, '#f1eee6');
  (g.fillStyle = '#e9e5da'); for (const x of [0.13, 0.87]) { for (const d of [-0.022, 0, 0.022]) g.fillRect(w * (x + d) - 3, h * 0.17, 6, h * 0.66); g.fillRect(w * (x - 0.03), h * 0.46, w * 0.06, 5); }
};
const crown = (g, w, h) => { ground(g, w, h, '#a99d8e'); says(g, '★★★★', w * 0.09, h * 0.55, w * 0.16, 'plain', h * 0.42, '#e6e4dc'); says(g, 'HOTEL ILISSOS', w * 0.59, h * 0.54, w * 0.78, 'slab', h * 0.86, '#f0eee8'); };
const blade = (g, w, h) => { ground(g, w, h, '#a8977c'); [...'HOTEL ILISSOS'].forEach((c, k) => says(g, c, w / 2, h * (0.045 + 0.0757 * k), w * 0.8, 'slab', w * 0.72, '#f3efe4')); };
/** A flag hanging from a slanting pole: its stripes run down the cloth. */
const flag = (...cols) => [32, 110, (g, w, h) => { cols.forEach((c, k) => ((g.fillStyle = c), g.fillRect((w * k) / cols.length, 0, w / cols.length + 1, h))); (g.fillStyle = 'rgba(0,0,0,.18)'), g.fillRect(w * 0.42, 0, w * 0.12, h), g.fillRect(w * 0.85, 0, w * 0.15, h); }];
const FLAGS = ['white', 'europe', 'britain', 'dutch', 'german', 'french', 'italian', 'spanish', 'greek'];

const hotel = {
  name: 'kallirois-h3 ilissos', at: AT, seed: 25636, levels: 7, gf: F0, fh: FH, back: 0, first: 9, paint: 0xcbc5bb, slab: [0.2, FASCIA],
  ring: [[-5.6, -23.3, 0], [-6.2, 1.7, 1], [-29, 7.5, 0], [-29.8, -7.3, 2], [-15.1, -10.5, 2], [-15.7, -14.6, 2], [-29.8, -14.6, 0], [-29.9, -24.4, 1]],
  frames: { N: { wall: 1 }, B: { wall: 7 }, right: { wall: 1, from: [23.36, 1.5], to: [23.36, 0.2] }, left: { wall: 1, from: [23.1, 0.2], to: [23.1, 1.5] } },
  storeys: { 1: [[23.55, 'blind']], 7: [[24.41, 'blind']] },
  plain: [['N', 0, null, -0.8, F0, 0, MARBLE], ['B', 0, null, -0.8, F0, 0, MARBLE]],
  panes: [
    ...rows('N'), ...rows('B'),
    ...[[0.62, 2.65], [3.35, 5.6], [6.3, 8.5], [9.15, 11.45]].flatMap(([a, z]) => [['N', a, z, 0.45, 3.7, 0.05, BIG, CAFE, 3], ['N', a, z, 3.76, F0, 0.05, BIG, OFFICE, 3]]),
    ['N', 12.05, 17.15, 0.02, 2.5, 0.05, BIG, CAFE, 5], ['N', 12.05, 17.15, 3.2, F0, 0.05, BIG, OFFICE, 3],
    ...[[17.8, 19.9], [20.55, 22.75]].flatMap(([a, z]) => [['N', a, z, 0.6, 2.45, 0.05, BIG, CAFE, 3], ['N', a, z, 4, F0, 0.05, BIG, OFFICE, 3]]),
    ...PIERS.slice(1).map(([z], k) => ['B', PIERS[k][1], z, 0.2, F0, 0.05, BIG, OFFICE, z - PIERS[k][1] > 3 ? 5 : 3]),
  ],
  boxes: [
    ...grid('N'), ...grid('B'),
    ...BAYS.flatMap(([a, z]) => [a, z - 0.09].map((u) => ['N', u, u + 0.09, F0 + 0.78, TOP, 0.94, 1.03, BRONZE])),
    ...six.flatMap((k) => BAYS.map(([a, z]) => ['N', a + 0.09, z - 0.09, F0 + FH * k + 1.38, F0 + FH * k + 1.46, 0.95, 1.02, BRONZE])),
    ...[[0.62, 2.65], [3.35, 5.6], [6.3, 8.5], [9.15, 11.45]].map(([a, z]) => ['N', a, z, 3.68, 3.78, 0, 0.1, BRONZE]),
    ['N', 11.3, 17.3, 2.5, 3.2, 0, 1.3, 0xa39786], ['N', 23.12, 23.34, 8.2, 21.2, 0.18, 1.5, 0xa8977c],
    ...FLAGS.map((_, k) => ['N', 18.1 + 0.57 * k, 18.13 + 0.57 * k, 5.02, 5.06, 0.1, 0.85, 0xd8d6d0]),
  ],
  boards: [
    ['N', 11.32, 17.28, 2.52, 3.18, 1.32, 'canopy', 0.5], ['N', 5, 16, TOP + 0.04, TOP + 0.86, 1.13, 'crown', 0.5],
    ['right', 0.02, 1.28, 8.25, 21.15, 0.03, 'blade', 0.35], ['left', 0.02, 1.28, 8.25, 21.15, 0.03, 'blade', 0.35],
    ...FLAGS.map((name, k) => ['N', 18 + 0.57 * k, 18.25 + 0.57 * k, 3.8 + 0.12 * (k % 3), 5.02, 0.85, name]),
  ],
  pictures: {
    canopy: [600, 68, canopy], crown: [640, 48, crown], blade: [54, 550, blade],
    white: flag('#e8e8e4', '#d9dcdc', '#eceae6'), europe: flag('#1f3f94', '#24479f', '#d8b93a', '#1f3f94'), britain: flag('#23356f', '#e6e4e0', '#b8232f', '#e6e4e0', '#23356f'), dutch: flag('#b3262f', '#e9e7e2', '#27478f'),
    german: flag('#1d1c1c', '#b3262b', '#d9ab2a'), french: flag('#27418f', '#e9e7e2', '#bf2a33'), italian: flag('#22804a', '#e9e7e2', '#bf2a33'), spanish: flag('#b8262c', '#e0b02e', '#e0b02e', '#b8262c'), greek: flag('#2a5cab', '#e9e9e6', '#2a5cab', '#e9e9e6', '#2a5cab'),
  },
  glows: [['N', 14.6, 1.6, 4.5, 3, 2.2, 1.2]],
  street: [
    ...[[5.8, 9.9], [10.8, 10.3], [12.2, 10.5], [14.3, 10.5], [20.4, 10.7], [22.3, 11.1], [24.7, 11]].map(([u, o]) => ['clear', 'N', u, o, 0.9, 'tree']),
    ['orange', 'N', 0.5, 10.5, 0.45], ['planter', 'N', 11.5, 0.75], ['planter', 'N', 17.6, 0.75],
  ],
};

const BLUE = 0x5b6c78, GREY = 0x949596, FRAME = 0xc6c7c6, TILE = 0x938f81, LEDGE = 0x827d75, CREAM = 0xc6c0b5, DARK = 0x1c1a19, RUBBLE = 0x9a8a74;
const G = 5.3, H = 3.2, ROOF = G + 4 * H;
/** Lines that look like writing from a car and cannot be read. */
const scrawl = (g, r, x, y, wide, tall, col, line) => { (g.strokeStyle = col), (g.lineWidth = line), (g.lineJoin = 'round'), g.beginPath(), g.moveTo(x, y + tall * r()); for (let k = 1; k <= 9; k++) g.quadraticCurveTo(x + (wide * (k - 0.8 * r())) / 9, y + tall * (k % 2 ? -0.2 : 1.2), x + (wide * k) / 9, y + tall * r()); g.stroke(); };
const sheets = (g, w, h, col, step) => { ground(g, w, h, col); (g.fillStyle = 'rgba(50,45,38,.28)'); for (let x = 0; x < w; x += step) g.fillRect(x, 0, 2, h); };
/** Fat outlined shapes, the size of the letters in the photo but no letters. */
const blobs = (g, r, x, y, wide, tall, n, fill, edge) => {
  for (let k = 0; k < n; k++) {
    const a = wide / n, cx = x + a * (k + 0.5), cy = y + tall / 2, tilt = (r() - 0.5) * 0.5;
    g.save(), g.translate(cx, cy), g.rotate(tilt), g.scale(k % 2 ? -1 : 1, k % 3 === 1 ? -1 : 1), g.beginPath(), g.moveTo(-a * 0.42, -tall * 0.45), g.quadraticCurveTo(a * 0.1, -tall * 0.62, a * 0.42, -tall * 0.3), g.quadraticCurveTo(a * 0.1, -tall * 0.05, a * 0.46, tall * 0.12), g.quadraticCurveTo(a * 0.5, tall * 0.5, a * 0.05, tall * 0.44), g.lineTo(-a * 0.36, tall * 0.48), g.quadraticCurveTo(-a * 0.18, 0, -a * 0.42, -tall * 0.45), g.closePath();
    (g.fillStyle = fill), g.fill(), (g.strokeStyle = edge), (g.lineWidth = tall * 0.06), g.stroke(), g.beginPath(), g.ellipse(a * 0.02, (k % 2 ? -1 : 1) * tall * 0.17, a * 0.1, tall * 0.09, 0, 0, 7), (g.fillStyle = edge), g.fill(), g.restore();
  }
};
const splash = (g, r, w, h, x0, x1, cols) => { for (let k = 0; k < 90; k++) (g.fillStyle = cols[k % cols.length]), g.beginPath(), g.ellipse(x0 + (x1 - x0) * r(), h * (0.1 + 0.85 * r()), 14 + 22 * r(), 10 + 16 * r(), r() * 3, 0, 7), g.fill(); };
const tags = (g, w, h) => {
  sheets(g, w, h, '#a29a84', w / 8); const r = dice(11);
  (g.fillStyle = '#d9c12c'), g.beginPath(), g.arc(w * 0.62, h * 0.8, w * 0.14, Math.PI, 0), g.fill(), (g.strokeStyle = '#2b2a28'), (g.lineWidth = 3), g.stroke();
  scrawl(g, r, w * 0.05, h * 0.2, w * 0.4, h * 0.12, '#4a4740', 3), scrawl(g, r, w * 0.5, h * 0.35, w * 0.45, h * 0.18, '#2a2927', 5), scrawl(g, r, w * 0.06, h * 0.75, w * 0.35, h * 0.1, '#33507e', 3);
};
const piece = (g, w, h) => {
  sheets(g, w, h, '#a09883', 46); const r = dice(23); splash(g, r, w, h, w * 0.02, w * 0.97, ['#b5437f', '#3d8f78', '#7d4a94', '#cc7a35', '#b63a4a', '#4c9a86']);
  blobs(g, r, w * 0.04, h * 0.1, w * 0.9, h * 0.8, 5, '#c9c7c6', '#3a2338');
};
const rest = (g, w, h) => {
  sheets(g, w, h, '#9a927e', 30); const r = dice(37);
  scrawl(g, r, w * 0.04, h * 0.1, w * 0.3, h * 0.24, '#c4586c', 4), blobs(g, r, w * 0.02, h * 0.52, w * 0.3, h * 0.42, 5, '#a8a08c', '#2c2a28');
  (g.fillStyle = '#5e9a72'), g.fillRect(w * 0.4, h * 0.18, w * 0.27, h * 0.68), blobs(g, r, w * 0.41, h * 0.18, w * 0.25, h * 0.64, 3, '#c9809a', '#5a2540');
  (g.fillStyle = '#8b8f8e'), g.fillRect(w * 0.76, 0, w * 0.24, h * 0.52), (g.fillStyle = 'rgba(40,45,46,.3)'); for (let x = w * 0.76; x < w; x += 9) g.fillRect(x, 0, 3, h * 0.52);
  (g.fillStyle = '#a77a45'), g.fillRect(w * 0.74, h * 0.52, w * 0.26, h * 0.48), (g.fillStyle = '#6e4d2c'), g.fillRect(w * 0.6, h * 0.55, w * 0.4, 4);
};
const band = (g, w, h) => { ground(g, w, h, '#5b6c78'); const r = dice(5); scrawl(g, r, w * 0.05, h * 0.15, w * 0.9, h * 0.65, '#3c454d', 9); };

/** Windows and grey panels take turns along the front. */
const WIN = [[1.15, 2.65], [4, 6.4], [7.75, 10.05], [11.45, 13.8], [15.2, 17.5], [18.95, 21.3], [22.7, 24.2]];
const COLS = [[6.4, 7.75], [10.05, 11.45], [13.8, 15.2], [17.5, 18.95], [21.3, 22.7]];
const HOLES = [[7.9, 10.4], [11.3, 13.8], [14.7, 17.2], [18.1, 20.7], [21.6, 23.6]];
const ruin = {
  name: 'kallirois-h3 ruin', at: AT, seed: 16654, levels: 5, gf: G, fh: H, back: 0, first: 9, paint: 0xb5ab99, slab: [0.2, LEDGE], worn: 0.6,
  ring: [[18.5, -3.6, 1], [-6.2, 1.7, 0], [-5.6, -23.3, 1], [19.2, -23.2, 0], [19, -18.7, 2], [16, -18.9, 2], [15.8, -13.4, 2], [18.8, -13.2, 0]],
  frames: { N: { wall: 0 }, B: { wall: 2 } },
  // The wall itself is what one sees through the empty frames, so it is dark, and the panels stand before it.
  storeys: { 0: [[25.24, 'blind', { tint: DARK }]], 2: [[24.76, 'blind']] },
  plain: [['N', 0, null, -0.8, G, 0, DARK], ['B', 0, null, -0.8, G, 0, 0xa1978a, 0.8]],
  panes: [['N', 1.9, 3.6, 3.2, 4.6, 0.34, BIG, OFFICE, 2], ['N', 4.5, 7, 3.2, 4.6, 0.34, BIG, OFFICE, 2]],
  boxes: [
    ['N', 0, 1.15, -0.8, ROOF + 0.3, 0, 0.36, CREAM], ['N', 24.2, 25.24, -0.8, ROOF + 0.3, 0, 0.36, CREAM],
    ['N', 1.15, 24.2, -0.8, 2.4, 0, 0.3, TILE], ['N', 1.15, 24.2, 4.85, G - 0.05, 0, 0.3, TILE], ['N', 1.15, 7.9, 2.4, 4.85, 0, 0.3, TILE],
    ...HOLES.map(([, z], k) => ['N', z, HOLES[k + 1]?.[0] ?? 24.2, 2.4, 4.85, 0, 0.3, TILE]),
    ...[[1.8, 3.7], [4.4, 7.1]].map(([a, z]) => ['N', a, z, 3.1, 4.7, 0.3, 0.33, 0xdededa]),
    ...[2, 4.8].map((u) => ['N', u, u + 0.85, 2.5, 3.05, 0.3, 0.62, 0xd3d3ce]),
    ['N', 1, 24.4, G - 0.05, G + 0.17, 0, 0.75, LEDGE], ['N', 1.15, 24.3, 8.45, 8.67, 0, 0.65, LEDGE], ['N', 1.15, 24.2, ROOF - 0.05, ROOF + 0.25, 0, 0.45, LEDGE],
    ...WIN.flatMap(([a, z], k) => [[G + 0.17, k === 2 || k === 4 ? 5.9 : 6.35], [k === 4 ? 8.2 : 7.5, 8.45], [8.67, 9.15], [10.5, k < 2 ? 11.35 : 12.7], [k < 2 ? 14.5 : 13.85, k === 6 ? 15.4 : 16], [17.2, ROOF - 0.05]].map(([y0, y1]) => ['N', a, z, y0, y1, 0, 0.2, BLUE])),
    ...COLS.flatMap(([a, z]) => [['N', a, z, G + 0.17, 8.45, 0, 0.25, GREY], ['N', a, z, 8.67, ROOF - 0.05, 0, 0.25, GREY]]),
    ...[[G + 0.17, 8.45], [10.5, 12.2], [13.65, 15.5], [17, ROOF - 0.05]].map(([y0, y1]) => ['N', 2.65, 4, y0, y1, 0, 0.25, GREY]),
    ...WIN.slice(1).flatMap(([a, z], k) => [a, ...(k < 5 ? [z] : [])].map((u) => ['N', u - 0.03, u + 0.03, G + 0.17, ROOF - 0.05, 0.2, 0.28, FRAME])),
    ...[[7.75, 10.05], [15.2, 17.5]].map(([a, z]) => ['N', a + 0.03, z - 0.03, 5.85, 6.3, 0, 0.17, 0xb3aea6]),
    ['N', 10.1, 11.4, 13.9, 15.8, 0.2, 0.27, RUBBLE], ['N', 3, 3.8, G + 0.17, 7.2, 0.2, 0.27, RUBBLE],
    ['N', 18.9, 22.7, 12.15, 12.4, 0.25, 0.4, LEDGE], ['N', 19, 22.6, 15.85, 16.05, 0.25, 0.4, LEDGE], ['N', 18.8, 21.8, 6.2, 6.42, 0.25, 0.4, LEDGE],
  ],
  rails: [['N', 1.2, 24, ROOF + 0.25, 0.8, 0.1, 'bars', 0x6d5c50]],
  boards: [
    ['N', 1.17, 4.3, 0, 2.38, 0.33, 'tags'], ['N', 4.3, 14, 0, 2.38, 0.33, 'piece'], ['N', 14, 24.18, 0, 2.38, 0.33, 'rest'],
    ...[[7.8, 10], [11.5, 13.75], [15.25, 17.45]].map(([a, z]) => ['N', a, z, 14.85, 15.8, 0.23, 'band']),
  ],
  pictures: { tags: [313, 238, tags], piece: [700, 172, piece], rest: [700, 164, rest], band: [130, 56, band] },
  street: [[-2.7, 10.8], [-0.8, 11.2], [1.6, 10.9], [11.8, 10.6], [22.7, 10.7], [25.8, 2.7]].map(([u, o]) => ['clear', 'N', u, o, 0.9, 'tree']),
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '12_33': { 25636: hotel }, '13_33': { 16654: ruin } };
