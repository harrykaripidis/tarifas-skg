// Concrete office block on Μεσογείων, two wings round a recess. Mapillary 159615102796213, 2927881850793932, 607747926864565 and 532897971404427 (September 2020).
// The map gives six storeys; the photographs show four, and both wings about 2 m further west than the map has them.
import { BIG, OFFICE, ground, film } from './draw.js';

const AT = [4790, -2881];
const CONCRETE = 0x948e82, PALE = 0xa29b8d, SHADE = 0x69645b, BLACK = 0x25211f, HOOP = 0x1f3b3c;
const ring = [[10.9, -4.75, 2], [16, 7.05, 1], [22.3, 4.7, 2], [17.2, -7.2, 1], [33.65, -14.7, 2], [41.2, 3.65, 2], [20, 12.7, 2], [10.5, 8.3, 2], [-3.1, 14.3, 1], [-7.8, 3.2, 1]];
const long = ring.map(([x, z], i) => { const [a, b] = ring[(i + 1) % ring.length]; return Math.hypot(a - x, b - z); });
const NAMES = ['R', 'K', 'L', 'N', 'E', 'B', 'C', 'D', 'W', 'A'];
const GF = 3.6, FH = 3.15, TOP = GF + 3 * FH;

const panes = [], boxes = [], boards = [];
/** One wall of the grid: glass flush below, two storeys of deep frames hung before it above. */
const grid = (wall, bays, glass) => {
  const f = NAMES[wall], p = long[wall] / bays;
  for (let k = 0; k <= bays; k++) boxes.push([f, Math.max(0, k * p - 0.27), Math.min(long[wall], k * p + 0.27), -0.8, TOP - 0.1, 0, 0.22, CONCRETE]);
  for (let k = 0; k < bays; k++) {
    const a = k * p + 0.14, b = (k + 1) * p - 0.14;
    // Real rooms only here and there: by day the photographs show dark glass, and at night a few offices should still be lit.
    for (const [n, y] of [[2, 7.2], [3, 10.27]]) (k + n + wall) % 3 ? boards.push([f, a + 0.22, b - 0.22, y, y + 2.33, 0.05, 'office', 0]) : panes.push([f, a + 0.24, b - 0.24, y, y + 2.3, 0.04, BIG, OFFICE, 3, n]);
    boards.push([f, a + 0.14, b - 0.14, 0.05, 3.38, 0.05, 'lobby', 0]);
    boxes.push([f, a, b, 3.38, 3.95, 0, 0.6, PALE], [f, a, b, 7.02, 7.2, 0, 0.85, PALE], [f, a, b, 9.5, 10.25, 0, 0.8, PALE], [f, a, b, 12.6, TOP + 0.08, 0, 0.92, CONCRETE],
      [f, a + 0.02, b - 0.02, 6.55, 7.02, 0, 0.36, SHADE],
      [f, a, a + 0.22, 7.2, 12.6, 0, 0.9, CONCRETE], [f, b - 0.22, b, 7.2, 12.6, 0, 0.9, CONCRETE]);
    boards.push([f, a + 0.16, b - 0.16, 3.97, 6.2, 0.05, glass[k % glass.length], 0], [f, a, b, 6.2, 7.04, 0.1, 'slope', 0, -0.74]);
  }
};
grid(9, 4, ['pale', 'half', 'pale', 'half']), grid(3, 4, ['teal']), grid(0, 3, ['dark']), grid(2, 3, ['dark']), grid(4, 4, ['dark']), grid(8, 3, ['dark']);

for (const wall of [1, 5, 6, 7]) for (let k = 1; k < 4; k++) panes.push([NAMES[wall], 1, long[wall] - 1, GF + FH * (k - 1) + 0.9, GF + FH * k - 0.4, 0.04, BIG, OFFICE, Math.round((long[wall] - 2) / 1.6), k]);

// The fence stands in blades as deep as they are wide apart: seen along the street it closes to a black wall, which thin bars would not do.
const FENCE = 2;
const fence = (f, from, to) => {
  for (let u = from; u < to; u += 0.25) boxes.push([f, u, u + 0.06, -0.3, 2.5, FENCE - 0.08, FENCE + 0.08, BLACK]);
  boxes.push([f, from, to, 1.98, 2.14, FENCE - 0.12, FENCE - 0.03, BLACK], [f, from, to, 0.3, 0.38, FENCE - 0.12, FENCE - 0.03, BLACK]);
};
fence('N', -0.4, long[3]), fence('A', -6.75, long[9] + 0.3);
boxes.push(['N', 3.8, 5.2, 0, 2.35, FENCE - 0.05, FENCE + 0.05, BLACK], ['N', 1.6, 2.7, -0.2, 1.35, 2.2, 2.75, 0x39342f], ['N', 2.75, 3.3, 0.45, 1.2, 2.2, 2.5, 0xa9aba6]);

const hoop = (f, u) => boxes.push([f, u, u + 0.07, -0.3, 0.85, 3.65, 3.72, HOOP], [f, u + 1.93, u + 2, -0.3, 0.85, 3.65, 3.72, HOOP], [f, u, u + 2, 0.85, 0.92, 3.65, 3.72, HOOP]);
for (const u of [6, 10, 14]) hoop('N', u);
for (const u of [-4.2, -0.2, 4, 8.2, 12.3, 16.4]) hoop('A', u);

const cooler = (f, u, y) => (boxes.push([f, u, u + 0.85, y, y + 0.65, 0.35, 0.68, 0xd3d2ca]), boards.push([f, u + 0.05, u + 0.6, y + 0.05, y + 0.6, 0.7, 'fan', 0]));
cooler('N', 5, 7.2), cooler('N', 6.6, 7.2), cooler('N', 13.9, 7.2), cooler('N', 6.8, 10.25), cooler('N', 11.4, 10.25), cooler('A', 7.2, 10.25);
boards.push(['A', 1.1, 1.75, 1.45, 1.8, FENCE + 0.1, 'notice', 0]);

/** Two panes with the blinds down behind them. */
const blinds = (left, right) => (g, w, h) => {
  film(2, left)(g, w, h);
  if (right) (g.fillStyle = right), g.fillRect(w / 2 + 3, 4, w / 2 - 6, h - 9);
  (g.fillStyle = 'rgba(255,255,255,.07)'); for (let y = 6; y < h; y += 9) g.fillRect(0, y, w, 2);
};
function slope(g, w, h) {
  ground(g, w, h, '#9c9484');
  for (let y = 0; y < h; y += 8) (g.fillStyle = y % 16 ? 'rgba(70,58,40,.13)' : 'rgba(255,245,220,.1)'), g.fillRect(0, y, w, 2);
  (g.fillStyle = 'rgba(60,50,38,.14)'); for (const x of [0.12, 0.37, 0.71, 0.9]) g.fillRect(w * x, 0, w * 0.03, h * 0.7);
}
/** The street mirrored in the glass of the ground floor: bright under the sill, dark green below. */
function lobby(g, w, h) {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#93a08c'), f.addColorStop(0.2, '#5f7a70'), f.addColorStop(0.34, '#274a4c'), f.addColorStop(1, '#152a2e'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = 'rgba(205,215,200,.3)'); for (const [x, b] of [[0.06, 0.16], [0.3, 0.1], [0.58, 0.2], [0.84, 0.09]]) g.fillRect(w * x, h * 0.04, w * b, h * 0.14);
  (g.fillStyle = '#1c2021'), g.fillRect(w / 2 - 3, 0, 6, h), g.fillRect(0, 0, w, 4);
}
function office(g, w, h) {
  const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#4a5868'), f.addColorStop(1, '#1b232c'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = 'rgba(190,190,180,.35)'), g.fillRect(w * 0.03, h * 0.2, w * 0.12, h * 0.8), g.fillRect(w * 0.8, h * 0.2, w * 0.15, h * 0.8);
  (g.fillStyle = '#15171a'); for (const x of [0, 0.17, 0.48, 0.78, 0.98]) g.fillRect(w * x, 0, 5, h); g.fillRect(0, h * 0.17, w, 5), g.fillRect(0, 0, w, 5);
}
const fan = (g, w, h) => { ground(g, w, h, '#d3d2ca'); (g.fillStyle = '#4a4c4b'), g.beginPath(), g.arc(w / 2, h / 2, w * 0.44, 0, 7), g.fill(), (g.fillStyle = '#8a8c89'), g.beginPath(), g.arc(w / 2, h / 2, w * 0.14, 0, 7), g.fill(); };
const notice = (g, w, h) => { ground(g, w, h, '#dfe2e2'); (g.fillStyle = '#5b6f86'); g.fillRect(w * 0.15, h * 0.25, w * 0.7, h * 0.18), g.fillRect(w * 0.1, h * 0.6, w * 0.8, h * 0.1); };

const house = {
  name: 'mesogion-h15 offices', at: AT, seed: 16700, levels: 4, gf: GF, fh: FH, back: 0, first: 9, paint: CONCRETE, slab: [0.2, PALE], worn: 0.4, ring,
  frames: Object.fromEntries(NAMES.map((n, wall) => [n, { wall }])),
  storeys: Object.fromEntries(long.map((l, wall) => [wall, [[l, 'blind']]])),
  plain: NAMES.map((n) => [n, 0, null, -0.8, GF, 0, SHADE]),
  panes, boxes, boards,
  pictures: { teal: [240, 130, blinds('#86b9c0')], pale: [240, 130, blinds('#a3b4c2')], half: [240, 130, blinds('#a3b4c2', '#39434d')], dark: [240, 130, blinds('#3a4648')], slope: [300, 64, slope], lobby: [240, 170, lobby], office: [240, 124, office], fan: [56, 56, fan], notice: [66, 36, notice] },
  street: [['clear', 'N', 8.5, 4.8, 3, 'tree'],
    ...[8.2, 10.5, 15.5, 17.5].map((u) => ['bush', 'N', u, 1.25, 0.6]), ...[0.6, 3.2, 5.9, 12.9, 15.1, 17.8].map((u) => ['bush', 'A', u, 1.25, 0.6]),
    ['scooter', 'N', 16.5, 1.2], ['scooter', 'A', 7.4, 1.2], ['plane', 'A', 23.5, 3, 0.8]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '37_15': { 16700: house } };
