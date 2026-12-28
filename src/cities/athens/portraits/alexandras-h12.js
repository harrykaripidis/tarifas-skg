// Λεωφόρος Αλεξάνδρας, the School of Public Health. Measured on Mapillary 779601743081912, 1166535867240190, 1639551249774335 and 3296285677363810, trees and pavement also on 745521429896432 and 166865685890503 (all July 2022).
// The photographs stand about 2.8 m nearer to the house than their coordinates say: heights and widths read off the straightened fronts are scaled down by 0.8, which also makes the middle as long as on the map.
import { BIG, OFFICE, ground, says } from './draw.js';

const AT = [2149, -1242];
const CREAM = 0xe4dac3, TRIM = 0xcdd3d8, FRAME = 0xb4b8bd, SILL = 0xcfc5b0, YELLOW = 0xd8c294, COPING = 0x9a8878, IRON = 0x24211f, MARBLE = 0xc6c7ca;

/** One tall casement: two leaves with a light above them, in a pale surround. */
const window = (f, c, y0, y1, wide, o, storey) => {
  const a = c - wide / 2, z = c + wide / 2, bar = y0 + (y1 - y0) * 0.67;
  return {
    pane: [f, a, z, y0, y1, o + 0.04, BIG, OFFICE, 1, storey],
    boxes: [[f, a - 0.12, a, y0, y1 + 0.12, o, o + 0.09, TRIM], [f, z, z + 0.12, y0, y1 + 0.12, o, o + 0.09, TRIM], [f, a, z, y1, y1 + 0.12, o, o + 0.09, TRIM], [f, a - 0.2, z + 0.2, y0 - 0.14, y0, o, o + 0.17, SILL],
      [f, a, z, bar, bar + 0.1, o, o + 0.08, FRAME], ...(wide > 1 ? [[f, c - 0.05, c + 0.05, y0, bar, o, o + 0.075, FRAME]] : [])],
  };
};
const LEFT = [1.7, 4.85, 8.0, 11.15], RIGHT = [4.3, 7.4, 10.5];
const upper = [[8.6, 10.95, 1], [12.95, 15.05, 2]], ground0 = [3.75, 6.25, 0];
const windows = [
  ...[ground0, ...upper].flatMap(([a, z, k]) => [...LEFT.map((u) => window('L', u, a, z, 1.25, 0, k)), ...RIGHT.map((u) => window('R', u, a, z, 1.25, 0, k)), window('R', 1.6, a, z, 0.55, 0, k)]),
  ...upper.flatMap(([a, z, k]) => [2.45, 5.98, 9.5].map((u) => window('N', u, a, z, 1.3, 0, k))),
  window('A', 2.45, 3.8, 6.3, 1.3, 0, 0), window('A', 9.5, 3.0, 6.3, 1.3, 0, 0),
];

function letters(g, w, h) {
  ground(g, w, h, '#c9bea7');
  (g.fillStyle = '#b9ae99'); for (const y of [0.2, 0.4, 0.66, 0.86]) g.fillRect(0, h * y, w, 1.5);
  says(g, 'ΠΑΝΕΠΙΣΤΗΜΙΟ ΔΥΤΙΚΗΣ ΑΤΤΙΚΗΣ', w / 2 + 2, h * 0.3 + 2, w * 0.96, 'slab', h * 0.42, '#5f5b54'), says(g, 'ΠΑΝΕΠΙΣΤΗΜΙΟ ΔΥΤΙΚΗΣ ΑΤΤΙΚΗΣ', w / 2, h * 0.3, w * 0.96, 'slab', h * 0.42, '#ffffff');
  says(g, 'ΣΧΟΛΗ ΔΗΜΟΣΙΑΣ ΥΓΕΙΑΣ', w / 2, h * 0.76, w * 0.82, 'slab', h * 0.42, '#6f6a61');
}
const scrawl = (back, col, seed) => (g, w, h) => {
  ground(g, w, h, back); let s = seed; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  (g.strokeStyle = col), (g.lineWidth = Math.max(3, h * 0.035)), (g.lineCap = 'round');
  for (let k = 0; k < 7; k++) { const x = w * (0.14 + 0.11 * k), y = h * (0.3 + 0.2 * r()); g.beginPath(), g.moveTo(x, y), g.bezierCurveTo(x + w * 0.2 * r(), y - h * 0.25, x - w * 0.1, y + h * 0.4, x + w * 0.14, y + h * 0.3 * r()), g.stroke(); }
};
const greek = (g, w, h) => { ground(g, w, h, '#e8ebee'); (g.fillStyle = '#2f62a8'); for (let k = 0; k < 3; k++) g.fillRect(w * (0.08 + 0.34 * k), 0, w * 0.17, h); };
const europe = (g, w, h) => { ground(g, w, h, '#27408f'); (g.fillStyle = '#e8c63a'); for (let k = 0; k < 8; k++) g.beginPath(), g.arc(w * (0.5 + 0.24 * Math.cos(k * 0.785)), h * (0.5 + 0.2 * Math.sin(k * 0.785)), 2.2, 0, 7), g.fill(); };

const FENCE = 5.6, STEPS = 11;
// The pavement of the game climbs along this front and lies well above the zero of the house: house and fence are lifted by what the first pictures showed.
const LIFT = 0.9, soil = (u) => 0.75 + 0.037 * u;
const lifted = (rows, ...at) => rows.map((row) => row.map((v, k) => (at.includes(k) && v > -0.8 ? v + LIFT : v)));
/** Pieces short enough for a level railing to follow the slope. */
const runs = (a, z) => { const n = Math.ceil((z - a) / 2.4), d = (z - a) / n; return Array.from({ length: n }, (_, k) => [a + k * d, a + (k + 1) * d, soil(a + (k + 0.5) * d)]); };
const pillar = (c, half, high, top = high + soil(c)) => [['N', c - half, c + half, -0.8, top, FENCE - half, FENCE + half, YELLOW], ['N', c - half - 0.09, c + half + 0.09, top, top + 0.13, FENCE - half - 0.09, FENCE + half + 0.09, COPING]];
const school = {
  name: 'alexandras-h12 school', at: AT, seed: 2880, levels: 3, gf: 8.3 + LIFT, fh: 4.67, back: 0, first: 9, paint: CREAM, slab: [0.2, SILL],
  ring: [[-8.5, 0.2, 1], [-8, -2.4, 1], [3.7, 0.2, 1], [3.1, 2.8, 1], [15.4, 5.5, 0], [13.9, 13.1, 2], [7.6, 11.7, 2], [3.2, 31.6, 2], [-3.9, 30, 2], [0.8, 8.9, 2], [-9.6, 6.6, 2], [-14.2, 27.1, 2], [-21.1, 25.6, 2], [-16.4, 4.9, 2], [-22.2, 4.1, 0], [-20.9, -2.1, 1]],
  // The middle stands on columns: its ground floor is the wall A, in line with the wings, and the porch is open at both ends.
  frames: { E: { wall: 0 }, N: { wall: 1 }, W: { wall: 2 }, L: { wall: 3 }, R: { wall: 15 }, A: { wall: 1, from: [0, -2.64], to: [11.98, -2.64] } },
  storeys: { 0: [[2.64, 'blind']], 1: [[11.98, 'blind']], 2: [[2.66, 'blind']], 3: [[12.59, 'blind']], 15: [[12.61, 'blind']] },
  worn: 0.2,
  plain: lifted([['L', 0, null, -0.8, 8.3, 0, CREAM], ['R', 0, null, -0.8, 8.3, 0, CREAM], ['A', 0, null, -0.8, 8.3, 0, 0xdfd0b6], ...['N', 'E', 'W'].map((f) => [f, 0, null, 6.9, 8.3, 0, CREAM])], 3, 4),
  panes: lifted([...windows.map((w) => w.pane), ['A', 5.1, 6.85, 2.3, 6.2, 0.04, BIG, OFFICE, 1, 0], ...LEFT.map((u) => ['L', u - 0.5, u + 0.5, 1.4, 2.1, 0.04, BIG, OFFICE, 1, 0])], 3, 4),
  boxes: [...lifted([
    ...windows.flatMap((w) => w.boxes),
    ...[5.02, 5.93, 6.8].map((u) => ['A', u, u + 0.1, 2.3, 6.25, 0, 0.1, IRON]), ...[2.3, 3.2, 4.6, 5.4, 6.15].map((y) => ['A', 5.1, 6.85, y, y + 0.09, 0, 0.09, IRON]),
    ['N', -0.9, 12.88, 17.64, 17.95, 0, 0.9, SILL], ['L', 0, 12.59, 17.65, 17.94, 0, 0.9, SILL], ['R', 0, 13, 17.65, 17.94, 0, 0.9, SILL], ['E', 0, 2.64, 17.66, 17.93, 0, 0.88, SILL], ['W', 0, 2.66, 17.66, 17.93, 0, 0.88, SILL],
    ['N', 0, 11.98, -0.8, 2.3, -2.62, 0.45, 0xb9b4aa],
    ...Array.from({ length: STEPS }, (_, k) => ['N', 0.5, 11.48, -0.8, 2.3 - (k + 1) * 0.19, 0.45 + k * 0.29, 0.45 + (k + 1) * 0.29, k % 2 ? MARBLE : 0xb4b6bb]),
    ...[0.15, 11.48].flatMap((u) => [0, 1, 2, 3].map((k) => ['N', u, u + 0.35, -0.8, 2.45 - k * 0.52, 0.45 + k * 0.8, 0.45 + (k + 1) * 0.8, 0xd9d4c8])),
    ], 3, 4),
    ...[[-12.4, 4.9], [9.65, 24.4]].flatMap(([a, z]) => runs(a, z)).flatMap(([a, z, y]) => [['N', a, z, -0.8, y + 0.9, FENCE - 0.18, FENCE + 0.18, YELLOW], ['N', a, z, y + 0.9, y + 0.97, FENCE - 0.21, FENCE + 0.21, COPING]]),
    ...pillar(5.3, 0.4, 3.05), ...pillar(9.25, 0.4, 3.05), ...pillar(-5.6, 0.35, 2.75),
    ['N', 5.75, 8.8, soil(7.2) + 0.12, soil(7.2) + 0.92, FENCE - 0.03, FENCE + 0.03, IRON], ['N', 7.2, 7.34, soil(7.2) + 0.1, soil(7.2) + 2.6, FENCE - 0.07, FENCE + 0.07, IRON],
    ...[-12.3, -9, -2.2, 1.4, 13, 16.6, 20.2, 24.2].map((u) => ['N', u, u + 0.12, soil(u) + 0.9, soil(u) + 2.62, FENCE - 0.06, FENCE + 0.06, IRON]),
  ],
  floors: [['N', [[0, 0], [11.98, 0], [11.98, -2.64], [0, -2.64]], 6.9 + LIFT, false, 0xcbbfa8]],
  rounds: lifted([...[0.6, 4.2, 7.78, 11.38].map((u) => ['N', u, -0.35, 0.31, 2.3, 6.9, 0xd9d3c6]), ['N', 11.9, 3.9, 0.05, 0, 9.4, 0xe4e4e2], ['N', 12.75, 3.9, 0.05, 0, 10.3, 0xe4e4e2]], 4, 5),
  rails: [...[[-12.4, -5.95], [-5.25, 4.9], [9.65, 24.4]].flatMap(([a, z]) => runs(a, z)).map(([a, z, y]) => ['N', a, z, y + 0.97, 1.45, FENCE, 'bars', IRON]), ['N', 5.75, 8.8, soil(7.2) + 0.92, 1.6, FENCE, 'bars', IRON],
    ...[[-12, -7.4], [-6, -1.4], [0, 4.6], [10, 14.6], [16, 20.6]].flatMap(([a, z]) => runs(a, z)).map(([a, z, y]) => ['N', a, z, y, 0.95, 9.8, 'bars', 0x25302c])],
  boards: lifted([['N', 0.9, 11.1, 6.98, 8.2, 0.05, 'letters'], ['N', 4.95, 5.65, 1.3, 2.4, FENCE + 0.43, 'black'], ['N', 5.8, 8.75, 0.16, 0.88, FENCE + 0.06, 'pink'], ['N', 11.4, 11.88, 7.2, 9.2, 3.9, 'europe'], ['N', 12.3, 12.72, 8, 10.1, 3.9, 'greek'],
    ['N', -5.92, -5.28, 0.2, 2.3, FENCE + 0.38, 'blue'], ['N', 17.2, 19.3, 0.6, 1.2, FENCE + 0.21, 'blueLow']], 3, 4),
  pictures: { letters: [700, 84, letters], black: [70, 110, scrawl('#d8c294', '#26231f', 7)], pink: [240, 60, scrawl('#24211f', '#c9679a', 23)], blue: [64, 210, scrawl('#d8c294', '#3563a5', 41)], blueLow: [240, 75, scrawl('#d8c294', '#5b7fae', 77)], greek: [42, 140, greek], europe: [48, 140, europe] },
  street: [['clear', 'N', 7.8, 9.4, 2, 'tree'],
    ['orange', 'L', 10.6, 5, 1.6], ['mulberry', 'L', 2.4, 5.2], ['orange', 'R', 3, 5.2, 1.4], ['orange', 'R', 8.6, 5, 1.7], ['bush', 'L', 7.6, 5.6], ['bush', 'R', 5.6, 5.8],
    ['mulberry', 'N', -10, 9.2], ['mulberry', 'N', -3.4, 9.2], ['mulberry', 'N', 15.3, 9.2], ['mulberry', 'N', 21.4, 9.2], ['planter', 'N', 2.2, 4.6]],
};

/** By piece of the map, and there by the number the map has for the house. No house stands on 26_21, but the trees at the kerb do, and without it they are neither cleared nor planted. */
export const PORTRAITS = { '26_22': { 2880: school }, '26_21': {} };
