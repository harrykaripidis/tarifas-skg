// The lettered plastics factory on Πειραιώς. Measured on Mapillary 978412020266160 and 1417006679062768 (January 2023).
// Both photographs make its front about 44 m long, from 14 m left of the outline of the map to 3 m short of its right end. The map has the neighbour's house on the first 8 m of that,
// so the five bays are drawn 13 % narrower and fill what is free, from the neighbour to the right end of the outline.
import { WINDOW, ground, says } from './draw.js';

const AT = [-5248, 2236];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const WALL = 0xf0ece2, CSS = '#f2efe6', FRAME = 0xf2efe6;
/** From metres of the photographs to metres of the narrower front. */
const K = 38.2 / 44.1, fit = (list) => list.map(([f, a, z, ...rest]) => [f, a * K, z * K, ...rest]);

// The letters are as white as the wall: what one reads is their shadow.
const raised = (g, text, x, y, wide, size) => { says(g, text, x + 2, y + 2, wide, 'plain', size, '#7f786b', 800), says(g, text, x - 1, y - 1, wide, 'plain', size, '#c9c2b2', 800); };
const letters = (lines) => (g, w, h) => { ground(g, w, h, CSS); for (const [text, x, y, wide, size] of lines) raised(g, text, w * x, h * y, w * wide, h * size); };
function logo(g, w, h) {
  ground(g, w, h, CSS);
  const draw = (col, d) => {
    (g.strokeStyle = col), (g.lineWidth = 5), (g.lineJoin = 'miter'), g.strokeRect(6 + d, 6 + d, w - 16, h * 0.56);
    g.beginPath(), g.moveTo(w * 0.5 + d, 6 + d), g.lineTo(w * 0.5 + d, h * 0.58 + d);
    g.moveTo(w * 0.07 + d, h * 0.52 + d), g.lineTo(w * 0.07 + d, h * 0.1 + d), g.lineTo(w * 0.43 + d, h * 0.1 + d), g.lineTo(w * 0.43 + d, h * 0.52 + d);
    g.moveTo(w * 0.16 + d, h * 0.52 + d), g.lineTo(w * 0.16 + d, h * 0.22 + d), g.lineTo(w * 0.34 + d, h * 0.22 + d), g.lineTo(w * 0.34 + d, h * 0.52 + d), g.moveTo(w * 0.16 + d, h * 0.36 + d), g.lineTo(w * 0.34 + d, h * 0.36 + d);
    g.moveTo(w * 0.83 + d, h * 0.12 + d), g.lineTo(w * 0.95 + d, h * 0.51 + d), g.lineTo(w * 0.7 + d, h * 0.51 + d), g.closePath(), g.moveTo(w * 0.83 + d, h * 0.27 + d), g.lineTo(w * 0.88 + d, h * 0.44 + d), g.lineTo(w * 0.77 + d, h * 0.44 + d), g.closePath();
    g.moveTo(w * 0.68 + d, h * 0.14 + d), g.arc(w * 0.62 + d, h * 0.28 + d, h * 0.13, -1, 1.6);
    g.moveTo(4 + d, h * 0.95 + d), g.lineTo(w - 8 + d, h * 0.95 + d), g.stroke();
  };
  draw('#7f786b', 2), draw('#c9c2b2', -1);
  raised(g, 'ΡΗΓΑΣ', w * 0.45, h * 0.78, w * 0.84, h * 0.3), raised(g, 'Α', w * 0.94, h * 0.7, w * 0.08, h * 0.13), raised(g, 'Ε', w * 0.94, h * 0.86, w * 0.08, h * 0.13);
}
/** The steel windows of the top floor; open: which of the nine lights stand open or have lost their glass. */
const steel = (open, blind, seed) => (g, w, h) => {
  ground(g, w, h, '#8d979a'); const r = dice(seed), n = 9, b = w / n;
  for (let k = 0; k < n; k++) for (let j = 0; j < 3; j++) (g.fillStyle = open.includes(k) ? ['#2b2623', '#3a302a', '#241f1d'][j] : blind.includes(k) ? '#c3aa8b' : ['#aab5b8', '#8f9da1', '#b9c0be', '#77858a'][Math.floor(r() * 4)]), g.fillRect(k * b, (j * h) / 3, b + 1, h / 3 + 1);
  (g.fillStyle = '#efece3'); for (let k = 0; k <= n; k++) { const t = k % 3 ? 3 : 8; g.fillRect(k * b - t / 2, 0, t, h); }
  for (let k = 0; k < n; k++) if (!open.includes(k)) for (const y of [0.33, 0.66]) g.fillRect(k * b, h * y, b, 3);
  g.fillRect(0, 0, w, 5), g.fillRect(0, h - 6, w, 6), g.fillRect(0, h * 0.74, w, 4);
};
/** The tall milky glazing downstairs, with the row of open vents under it. */
const milky = (bars, seed) => (g, w, h) => {
  const r = dice(seed), f = g.createLinearGradient(0, 0, 0, h * 0.78); f.addColorStop(0, '#b3bcb8'), f.addColorStop(0.5, '#8f9f9f'), f.addColorStop(1, '#a4b0ad'); ground(g, w, h, '#25272a'), (g.fillStyle = f), g.fillRect(0, 0, w, h * 0.78);
  for (let k = 0; k < 26; k++) (g.fillStyle = k % 2 ? 'rgba(235,240,235,.12)' : 'rgba(60,75,78,.1)'), g.fillRect(w * r(), 0, 6 + 30 * r(), h * 0.78);
  (g.fillStyle = '#6a5f52'), g.fillRect(0, 0, w, 6), (g.fillStyle = '#e9e6dd');
  for (const x of bars) g.fillRect(w * x - 4, 5, 7, h); g.fillRect(0, h * 0.76, w, 8), g.fillRect(0, h - 7, w, 7);
};
function paint(g, w, h) {
  ground(g, w, h, '#b9b7ad'); const r = dice(23); (g.lineCap = 'round');
  for (let k = 0; k < 40; k++) { const x = w * r(), y = h * (0.15 + 0.7 * r()); (g.strokeStyle = ['#2fa9b8', '#1f8f6a', '#7fd0d6', '#176a86', '#e4ece6', '#1d3c40'][k % 6]), (g.lineWidth = 6 + 16 * r()), g.beginPath(), g.moveTo(x, y), g.bezierCurveTo(x + 40 * r(), y - 50 * r(), x + 70 * r(), y + 50 * r(), x + 80 * r() - 20, y + 20 * r()), g.stroke(); }
}
function scrawl(g, w, h) {
  ground(g, w, h, '#dcd8cc'); const r = dice(9); (g.lineCap = 'round');
  for (let k = 0; k < 12; k++) { const x = w * (0.05 + 0.8 * r()), y = h * (0.3 + 0.5 * r()); (g.strokeStyle = k % 4 ? '#3a3836' : '#a98a62'), (g.lineWidth = 3 + 3 * r()), g.beginPath(), g.moveTo(x, y), g.bezierCurveTo(x + 30, y - 60 * r(), x + 50 * r(), y + 50, x + 60 * r(), y - 10), g.stroke(); }
}

const BAYS = [[1.2, 9.1], [10.1, 18], [19, 26.8], [27.7, 35.3], [36.1, 43.5]];
const PILLARS = [[0, 1.2], [9.1, 10.1], [18, 19], [26.8, 27.7], [35.3, 36.1], [43.5, 44.1]];
const factory = {
  name: 'pireos-h14 factory', at: AT, seed: 20885, levels: 3, gf: 7, fh: 5.95, back: 0, first: 9, sun: false, paint: WALL, slab: [0.2, FRAME],
  // A corner in the middle of each long wall: nothing may lie more than 20 m from a corner of the ring.
  ring: [[-29.14, -8.55, 2], [-11.41, -15.65, 2], [6.27, -22.74, 2], [13.18, -5.49, 1], [-4.50, 1.59, 1], [-22.23, 8.70, 2]],
  frames: { B: { wall: 0 }, C: { wall: 1 }, E: { wall: 2 }, N: { wall: 4, from: [0, 0], to: [38.15, 0] }, W: { wall: 5 } },
  storeys: { 0: [[19.1, 'blind']], 1: [[19.05, 'blind']], 2: [[18.58, 'blind']], 3: [[19.05, 'blind']], 4: [[19.1, 'blind']], 5: [[18.58, 'blind']] },
  plain: [['N', 0, null, -0.8, 7, 0, 0xdedacd, 0.3], ['E', 0, null, -0.8, 7, 0, WALL, 0.5], ['W', 0, null, -0.8, 7, 0, WALL, 0.4], ['B', 0, null, -0.8, 7, 0, WALL, 0.4], ['C', 0, null, -0.8, 7, 0, WALL, 0.4]],
  worn: { E: 0.4, W: 0.4, B: 0.4, C: 0.4 },
  panes: [['E', 1, 17.6, 13.4, 16.2, 0.04, WINDOW, 0, 6, 2], ['E', 1, 17.6, 8.2, 10.8, 0.04, WINDOW, 0, 6, 1]],
  boxes: fit([
    // Behind the letters, so that wall and picture are of one colour.
    ...BAYS.map(([a, z]) => ['N', a, z, 6.95, 13.12, 0, 0.03, FRAME]),
    ...PILLARS.map(([a, z]) => ['N', a, z, -0.8, 16.4, 0, 0.22, FRAME]),
    ['N', 0, 44.1, 16.4, 18.95, 0, 0.24, FRAME], ['N', -0.05, 44.15, 18.1, 18.24, 0.24, 0.34, 0xaeb0ad],
    ...BAYS.map(([a, z]) => ['N', a, z, 13.12, 13.36, 0, 0.2, FRAME]),
    ...[8.85, 17.75, 26.55, 35.05].map((u) => ['N', u, u + 0.16, 7.4, 13.1, 0, 0.16, 0xc6bd98]),
    // The low wing by the gate stands on ground of the same works, and the map has no house of its own for it.
    ['N', 44.12, 47.4, 4.8, 7.5, -4, -0.6, FRAME], ['N', 44.12, 47.4, -0.8, 2.9, -0.9, -0.6, 0xdcd8cc],
  ]),
  rails: fit([['N', 44.2, 47.3, 2.9, 0.8, -0.7, 'bars', 0xd8d4c8]]),
  boards: fit([
    ...BAYS.map(([a, z], k) => ['N', a, z, 13.36, 16.4, 0.06, ['top1', 'top2', 'top1', 'top2', 'top3'][k]]),
    ...BAYS.map(([a, z], k) => ['N', a, z, 2.9, 6.95, 0.06, k % 2 ? 'low2' : 'low1']),
    ['N', 1.5, 8.7, 8.6, 9.7, 0.05, 'machines'], ['N', 10.3, 17.2, 8.2, 12, 0.05, 'logo'], ['N', 19.2, 26, 8.4, 9.5, 0.05, 'raw'], ['N', 27.8, 34.9, 8.1, 9.9, 0.05, 'plastics'], ['N', 36.2, 43.4, 8.1, 9.9, 0.05, 'export'],
    ['N', 36.1, 43.5, 0.3, 2.6, 0.06, 'paint'], ['N', 44.2, 47.35, 0, 2.85, -0.56, 'scrawl'],
  ]),
  pictures: {
    top1: [474, 182, steel([4, 5, 7], [], 5)], top2: [474, 182, steel([1, 3, 4, 6], [8], 11)], top3: [474, 182, steel([], [3, 5], 7)],
    low1: [474, 243, milky([0.02, 0.2, 0.53, 0.88, 0.98], 3)], low2: [474, 243, milky([0.02, 0.17, 0.5, 0.83, 0.98], 8)],
    // Letters have fallen off this one.
    machines: [504, 77, letters([['ΜΗΧΑΝΗΜ', 0.36, 0.5, 0.68, 0.72], ['Α', 0.93, 0.5, 0.1, 0.72]])],
    raw: [476, 77, letters([['ΠΡΩΤΑΙ   ΥΛΑΙ', 0.5, 0.5, 0.94, 0.72]])],
    plastics: [497, 126, letters([['ΥΛΙΚΑ-ΜΕΛΕΤΑΙ-ΜΗΧΑΝΑΙ', 0.5, 0.26, 0.96, 0.32], ['ΠΛΑΣΤΙΚΩΝ', 0.48, 0.7, 0.76, 0.46]])],
    export: [504, 126, letters([['ΒΙΟΜΗΧΑΝΙΚΑΙ ΕΞΑΓΩΓΑΙ', 0.5, 0.26, 0.96, 0.32], ['RIGAS  EXPORT', 0.5, 0.7, 0.94, 0.46]])],
    logo: [483, 266, logo], paint: [444, 138, paint], scrawl: [252, 228, scrawl],
  },
  street: [
    ['clear', 'N', 9, 2.5, 9, 'stuff'], ['clear', 'N', 27, 2.5, 10, 'stuff'],
    ['bush', 'N', 2.2, 2.2, 2.6], ['bush', 'N', 4.9, 2.2, 2.4], ['bush', 'N', 7.4, 2.2, 2.6], ['bush', 'N', 10.0, 2.2, 3], ['bush', 'N', 13.2, 2.2, 2.7], ['bush', 'N', 17.7, 2.2, 3.4], ['bush', 'N', 20.4, 2.2, 3.7], ['bush', 'N', 23.2, 2.2, 2.9], ['bush', 'N', 26.0, 2.2, 3], ['bush', 'N', 28.9, 2.2, 3],
    ['orange', 'N', 34.4, 2.2, 1.5],
  ],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '-4_35': { 20885: factory } };
