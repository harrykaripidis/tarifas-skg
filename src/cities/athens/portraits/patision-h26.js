// The office slab between Πατησίων and the two streets behind it. Measured on Mapillary 121185277196319 and 578923210334811 (April 2022, east), 565567169083192, 1001003684599780 and 731895144473537 (north), 1308768520041732 and 565752925637813 (June 2023, west and both ends).
// The photographs put the concrete grid some 0.6 m nearer to the street than the outline of the map: so the ring stays, and the grid and the pillars stand out from it.
// The three fronts stand on arcades of different depth: hence their own frames for the inner walls.
import { OFFICE, BIG, ground, says } from './draw.js';

const AT = [-368, -1250];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const GRID = 0xada598, BACK = 0x61574f, PALE = 0xb5ada0, BAND = 0x5a5048, WALL = 0x82786c, CEIL = 0x6f675d;
const GF = 5.2, FH = 2.9, TALL = 1.86, TOP = GF + 6 * FH, LOW = 4.05, WEST = 4.7;

const row = (seed) => (g, w, h) => {
  const r = dice(seed), b = w / 8, mid = h * (1 - TALL / FH); ground(g, w, h, '#4b403b');
  for (let k = 0; k < 8; k++) {
    const x = k * b + 4, open = r();
    (g.fillStyle = '#2c2624'), g.fillRect(x, 3, b - 8, mid - 6);
    (g.fillStyle = '#54463f'); for (let y = 6; y < mid - 5; y += 5) g.fillRect(x, y, b - 8, 2);
    (g.fillStyle = open > 0.84 ? '#20262b' : '#5d4a43'), g.fillRect(x, mid + 4, b - 8, h - mid - 8);
    if (open > 0.84) (g.fillStyle = 'rgba(170,190,200,.28)'), g.fillRect(x + b * 0.1, mid + 8, b * 0.25, h - mid - 16), (g.fillStyle = '#8b8277'), g.fillRect(x + b * 0.42, mid + 4, 3, h - mid - 8);
    else { (g.fillStyle = '#463733'); for (let y = mid + 7; y < h - 6; y += 5) g.fillRect(x, y, b - 8, 2); if (open < 0.25) (g.fillStyle = '#1d1a1a'), g.fillRect(x, h * 0.78, b - 8, h * 0.2); }
  }
};
/** One lettering of fat shapes that spells nothing. */
const piece = (g, r, x, y, s, fill, line) => {
  g.lineJoin = 'round';
  for (let k = 0; k < 4; k++) {
    const cx = x + k * s * 0.62, t = (r() - 0.5) * s * 0.3; g.beginPath(), g.moveTo(cx, y + t);
    g.quadraticCurveTo(cx + s * 0.35, y - s * 0.3 + t, cx + s * 0.62, y + s * 0.1), g.lineTo(cx + s * (0.4 + 0.3 * r()), y + s * 0.5), g.quadraticCurveTo(cx + s * 0.7, y + s, cx + s * 0.3, y + s * 0.95), g.lineTo(cx - s * 0.08, y + s * (0.7 + 0.3 * r())), g.closePath();
    (g.strokeStyle = line), (g.lineWidth = s * 0.13), g.stroke(), (g.fillStyle = fill), g.fill(), (g.strokeStyle = '#17171a'), (g.lineWidth = s * 0.05), g.stroke();
  }
};
const tag = (g, r, x, y, s, col) => { (g.strokeStyle = col), (g.lineWidth = Math.max(2, s * 0.09)), g.beginPath(), g.moveTo(x, y); for (let k = 1; k < 7; k++) g.quadraticCurveTo(x + s * (k * 0.34 - 0.3 * r()), y + s * (r() - 0.9), x + s * k * 0.34, y + s * (r() - 0.5) * 0.9); g.stroke(); };
/** What closes the arcade behind: shutters, dark doors and wall, sprayed over. doors: [from, to, kind] in parts of the width */
const sprayed = (seed, doors, fats) => (g, w, h) => {
  const r = dice(seed); ground(g, w, h, '#82786c');
  for (const [a, z, kind] of doors) {
    const x = a * w, b = (z - a) * w, y = h * 0.2; (g.fillStyle = kind === 'dark' ? '#1b1a1b' : '#8a8274'), g.fillRect(x, y, b, h - y);
    if (kind === 'dark') { (g.fillStyle = '#4a4542'); for (let k = 0; k <= 6; k++) g.fillRect(x + (b * k) / 6 - 1, y, 2, h - y); g.fillRect(x, y + h * 0.3, b, 3), g.fillRect(x, y, b, 4); }
    else { (g.fillStyle = '#6a6257'); for (let q = y; q < h; q += 6) g.fillRect(x, q, b, 2); }
  }
  for (const [x, y, s, fill, line] of fats) piece(g, r, x * w, y * h, s * h, fill, line);
  for (let k = 0; k < 24; k++) tag(g, r, w * 0.9 * r(), h * (0.25 + 0.68 * r()), h * (0.12 + 0.2 * r()), ['#19191c', '#19191c', '#26304a', '#a32a30', '#d9d6cf'][k % 5]);
  (g.fillStyle = 'rgba(35,28,24,.3)'), g.fillRect(0, h * 0.95, w, h * 0.05);
};
const post = (seed, fill, line) => (g, w, h) => { const r = dice(seed); ground(g, w, h, '#a59d90'); if (fill) for (let k = 0; k < 2; k++) (g.lineWidth = 9), (g.strokeStyle = line), g.strokeRect(w * 0.2, h * (0.42 + 0.27 * k), w * 0.6, h * 0.2), (g.fillStyle = fill), g.fillRect(w * 0.2, h * (0.42 + 0.27 * k), w * 0.6, h * 0.2), tag(g, r, w * 0.2, h * (0.54 + 0.27 * k), w * 0.3, '#17171a'); for (let k = 0; k < 12; k++) tag(g, r, w * 0.2 * r(), h * (0.2 + 0.75 * r()), w * (0.3 + 0.15 * r()), ['#1c1c20', '#a5343a', '#2d3d66'][k % 3]); };
function blue(g, w, h) { ground(g, w, h, '#b5ada0'); const r = dice(23); g.lineCap = 'round'; for (let k = 0; k < 6; k++) (g.globalAlpha = 0.75), tag(g, r, w * (0.02 + 0.1 * k), h * (0.35 + 0.5 * r()), h * 0.42, k % 3 ? '#2a62b4' : '#6d9ad0'); g.globalAlpha = 1; }
function efka(g, w, h) {
  ground(g, w, h, '#d5d2cf'); const x = w * 0.36, y = h * 0.5, s = h * 0.42, c = ['#e0533a', '#a23d7c', '#3b4a9c', '#2f86c2', '#3aa59a', '#e79a3a'];
  for (let k = 0; k < 6; k++) (g.fillStyle = c[k]), g.beginPath(), g.moveTo(x, y), g.lineTo(x + s * Math.sin((k * Math.PI) / 3), y - s * Math.cos((k * Math.PI) / 3)), g.lineTo(x + s * Math.sin(((k + 1) * Math.PI) / 3), y - s * Math.cos(((k + 1) * Math.PI) / 3)), g.fill();
  says(g, 'ΕΦΚΑ', w * 0.58, h * 0.5, w * 0.3, 'plain', h * 0.55, '#2b4a86'); (g.fillStyle = '#8b94a8'), g.fillRect(w * 0.46, h * 0.84, w * 0.25, 3);
}

/** The concrete grid of one front: a wide row and a low one for each storey, and only the wide one under the roof. */
const grid = (f, long, cells) => {
  const p = long / cells, out = [];
  for (let k = 0; k <= cells; k++) { const u = Math.min(Math.max(k * p, 0.07), long - 0.07); out.push([f, u - 0.07, u + 0.07, GF, TOP - 0.45, 0, 0.6, GRID]); }
  for (let s = 0; s < 6; s++) { if (s) out.push([f, 0, long, GF + s * FH - 0.06, GF + s * FH + 0.06, 0, 0.58, GRID]); if (s < 5) out.push([f, 0, long, GF + s * FH + TALL - 0.05, GF + s * FH + TALL + 0.05, 0, 0.58, GRID]); }
  return [...out, [f, 0, long, TOP - 0.45, TOP + 0.1, 0, 0.66, GRID]];
};
const rows = (f, long, cells) => Array.from({ length: 6 * (cells / 8) }, (_, k) => { const s = Math.floor(k / (cells / 8)), q = k % (cells / 8), b = (long * 8) / cells; return [f, q * b, (q + 1) * b, GF + s * FH, GF + (s + 1) * FH, 0.04, (k + s) % 2 ? 'rowA' : 'rowB']; });
const pillars = (f, long, bays, top) => Array.from({ length: bays + 1 }, (_, k) => { const u = Math.min(Math.max((k * long) / bays, 0.24), long - 0.24); return [f, u - 0.24, u + 0.24, -0.8, top, -0.3, 0.56, PALE]; });
const band = (f, long) => [[f, 0, long, LOW, LOW + 0.16, 0, 0.7, GRID], [f, 0, long, LOW + 0.16, GF - 0.16, 0, 0.35, BAND], [f, 0, long, GF - 0.16, GF, 0, 0.7, GRID]];
/** Air conditioners stand in the cells: [cell, storey] */
const coolers = (f, p, list) => list.map(([c, s]) => [f, (c + 0.3) * p, (c + 0.3) * p + 0.8, GF + s * FH + 0.08, GF + s * FH + 0.63, 0.25, 0.64, 0xd6d3ca]);

const E = 24.18, N = 58.66, W = 24.47;
const blind = (long, tint) => [[long, 'blind', { tint }]];
const slab = {
  name: 'patision-h26 slab', at: AT, seed: 19135, levels: 7, gf: GF, fh: FH, back: 0, first: 9, paint: PALE, slab: [0.2, GRID], worn: 0.65,
  ring: [[-30.7, -22.7, 1], [26.8, -11.3, 1], [26.2, -8.1, 1], [29.9, -7.4, 1], [25.2, 16.3, 0], [3, 12, 2], [4.3, 5.4, 2], [10.3, 6.6, 2], [11.2, 2, 2], [-0.4, -0.3, 2], [-2.5, 10.4, 0], [-15.4, 7.9, 2], [-13.2, -3, 2], [-24.3, -5.2, 2], [-25.3, 0, 2], [-19.2, 1.2, 2], [-20.4, 7.1, 0], [-41.1, 3, 1], [-36.3, -21, 1], [-31.3, -20, 2]],
  frames: {
    N: { wall: 0 }, P: { wall: 1 }, Q: { wall: 2 }, E: { wall: 3 }, W: { wall: 17 }, R: { wall: 18 }, T: { wall: 19 },
    NI: { wall: 0, from: [0, -1.9], to: [N, -1.9] }, EI: { wall: 3, from: [0, -3.6], to: [E, -3.6] }, WI: { wall: 17, from: [0, -5.1], to: [W, -5.1] },
    EE: { wall: 3, from: [0, 0], to: [0, -3.6] }, WE: { wall: 17, from: [W, -5.1], to: [W, 0] },
  },
  storeys: { 0: blind(N, BACK), 1: blind(3.3, PALE), 2: blind(3.75, PALE), 3: blind(E, BACK), 17: blind(W, BACK), 18: blind(5.14, PALE), 19: blind(2.73, PALE), 5: blind(6.69, WALL), 6: blind(6.18, WALL), 7: blind(4.73, WALL), 8: blind(11.88, WALL), 9: blind(10.95, WALL), 11: blind(11.17, WALL), 12: blind(11.27, WALL), 13: blind(5.3, WALL), 14: blind(6.2, WALL), 15: blind(6.01, WALL) },
  plain: [
    ...['N', 'E', 'P', 'Q', 'T'].map((f) => [f, 0, null, LOW, GF, 0, PALE]), ['W', 0, null, WEST, GF, 0, PALE], ['R', 0, null, WEST, GF, 0, PALE],
    ['P', 0, 1.4, -0.8, LOW, 0, PALE], ['T', 1.9, null, -0.8, LOW, 0, PALE],
    ['NI', 0, null, -0.8, LOW, 0, WALL], ['EI', 0, null, -0.8, LOW, 0, WALL], ['EE', 0, null, -0.8, LOW, 0, WALL], ['WI', 0, null, -0.8, WEST, 0, WALL], ['WE', 0, null, -0.8, WEST, 0, WALL],
  ],
  panes: [['E', 9.17, 10.48, GF + 0.1, GF + 1.75, 0.06, BIG, OFFICE], ['E', 16.72, 18.04, GF + FH + 0.1, GF + FH + 1.75, 0.06, BIG, OFFICE]],
  boxes: [
    ...grid('E', E, 16), ...grid('N', N, 40), ...grid('W', W, 16), ...pillars('E', E, 8, LOW), ...pillars('N', N, 20, LOW), ...pillars('W', W, 8, WEST),
    ...band('E', E), ...band('N', N), ['W', 0, W, WEST, GF, 0, 0.7, GRID],
    ...coolers('E', E / 16, [[2, 0], [8, 0], [2, 1], [4, 1], [10, 1], [14, 1], [1, 4], [2, 4], [4, 4], [6, 4], [8, 4], [10, 4], [12, 4], [14, 4], [3, 5], [7, 5], [8, 5], [10, 5], [12, 5], [14, 5]]),
    ...coolers('N', N / 40, [[21, 0], [14, 1], [20, 1], [21, 1], [6, 3], [12, 5], [16, 5], [18, 5], [20, 5], [22, 5], [30, 5]]),
  ],
  floors: [['N', [[0, 0], [N, 0], [N, -1.95], [0, -1.95]], LOW - 0.02, false, CEIL], ['E', [[0, 0], [E, 0], [E, -3.65], [0, -3.65]], LOW - 0.02, false, CEIL], ['W', [[0, 0], [W, 0], [W, -5.15], [0, -5.15]], WEST - 0.02, false, CEIL]],
  rails: [['W', 9, 20, -0.1, 1, 3.6, 'bars', 0x2c3430]],
  boards: [
    ...rows('E', E, 16), ...rows('N', N, 40), ...rows('W', W, 16), ['E', 11.5, 16.8, 4.24, 5.02, 0.73, 'efka'], ['P', 0.05, 3.25, 4.3, 7.2, 0.05, 'blue'],
    ...[0, 1, 2, 3].map((k) => ['EI', 0.1 + 6 * k, 6 + 6 * k, 0, 3.5, 0.05, ['sprayA', 'sprayB', 'sprayC', 'sprayA'][k]]),
    ...[0, 1, 2, 3, 4, 5, 6, 7, 8].map((k) => ['NI', 0.3 + 6.45 * k, 6.5 + 6.45 * k, 0, 3.5, 0.05, ['sprayB', 'sprayC', 'sprayA'][k % 3]]),
    ...[0, 1, 2, 3].map((k) => ['WI', 0.2 + 6.05 * k, 6.1 + 6.05 * k, 0, 3.6, 0.05, ['sprayD', 'sprayD', 'sprayC', 'sprayD'][k]]),
    ...[1, 2, 3, 4, 5, 6, 7].map((k) => ['E', (k * E) / 8 - 0.23, (k * E) / 8 + 0.23, 0, 3.2, 0.59, k > 5 ? 'postB' : 'postA']),
    ...Array.from({ length: 19 }, (_, k) => ['N', ((k + 1) * N) / 20 - 0.23, ((k + 1) * N) / 20 + 0.23, 0, 3.2, 0.59, k % 4 === 1 ? 'postB' : 'postA']),
  ],
  pictures: {
    rowA: [480, 116, row(7)], rowB: [480, 116, row(91)], efka: [530, 80, efka], blue: [230, 200, blue],
    sprayA: [354, 210, sprayed(5, [[0.04, 0.3, 'shut'], [0.62, 0.9, 'dark']], [[0.3, 0.45, 0.32, '#5f9a7a', '#d9d3c6'], [0.02, 0.62, 0.24, '#c9c6c0', '#b23a42']])],
    sprayB: [354, 210, sprayed(31, [[0.03, 0.34, 'dark'], [0.4, 0.68, 'shut']], [[0.38, 0.5, 0.34, '#2a2b30', '#5fae6c'], [0.76, 0.6, 0.2, '#b9b6b0', '#d07a9a']])],
    sprayC: [354, 210, sprayed(77, [[0.1, 0.42, 'shut'], [0.7, 0.96, 'dark']], [[0.08, 0.5, 0.33, '#c4504a', '#e8dfd4'], [0.44, 0.6, 0.24, '#3f9a9c', '#22242a']])],
    sprayD: [354, 210, sprayed(12, [[0.05, 0.36, 'dark'], [0.62, 0.94, 'dark']], [[0.36, 0.55, 0.26, '#1c1c1f', '#d8d4cc']])],
    postA: [50, 330, post(3)], postB: [50, 330, post(9, '#8f9293', '#5aa56a')],
  },
};

// The one tree the photograph shows before this front stands well past the crossing: those of the map would hide the arcade.
slab.street = [...[1, 5.5, 10, 14.5, 19, 23].map((u) => ['clear', 'W', u, 3, 3, 'tree']), ['mulberry', 'W', 13.5, 2.7, 1.3], ['cabinet', 'E', 24.4, 1.8]];

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '16_21': { 19135: slab } };
