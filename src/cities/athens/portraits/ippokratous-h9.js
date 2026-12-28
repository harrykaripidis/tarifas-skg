// Ιπποκράτους between Ακαδημίας and Σόλωνος, the offices with the scalloped canopy. Mapillary 5424388727614565, 1328691854603237 and 1935007910040623 (August 2022).
// The shops lie some 3 m behind the fins, under the canopy: two photographs from different places give the depth, and the widths of the shops come from there too.
// All shutters are down because they are in every photograph.
import { BIG, OFFICE, ground, says } from './draw.js';

const AT = [1, -760], L = 24.62, BAY = L / 7, DEEP = 2.9, GF = 5.3, FH = 2.85;
const CREAM = 0xcbc2ab, DARK = 0x232428, TOP = 4.5;
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const slats = (g, x, y, w, h, col, line) => { (g.fillStyle = col), g.fillRect(x, y, w, h), (g.fillStyle = line); for (let k = y + 4; k < y + h; k += 8) g.fillRect(x, k, w, 2); };
const scrawl = (g, x, y, w, h, col, n, seed, thick = 3) => {
  const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = thick), (g.lineCap = 'round');
  for (let k = 0; k < n; k++) { const b = w / n, a = x + b * (k + 0.5); g.beginPath(), g.ellipse(a, y + h * (0.35 + 0.3 * r()), b * (0.3 + 0.25 * r()), h * (0.2 + 0.2 * r()), r() - 0.5, 6 * r(), 6 * r() + 4), g.lineTo(a + b * (r() - 0.3), y + h * r()), g.stroke(); }
};
/** Shutters side by side below a dark lintel. */
const shutters = (n, col, line) => (g, w, h) => { ground(g, w, h, '#1b1a1b'), slats(g, 0, h * 0.06, w, h * 0.92, col, line), (g.fillStyle = '#19191b'); for (let k = 0; k <= n; k++) g.fillRect((w * k) / n - 5, 0, 10, h); };

function left(g, w, h) {
  shutters(1, '#5b5750', '#3f3c37')(g, w, h), scrawl(g, w * 0.1, h * 0.55, w * 0.8, h * 0.3, '#8d3b35', 4, 5, 7), scrawl(g, w * 0.1, h * 0.6, w * 0.8, h * 0.28, '#d5d0c4', 5, 9, 4);
}
function gold(g, w, h) {
  shutters(1, '#343334', '#282728')(g, w, h), (g.fillStyle = '#1d1a19'), g.fillRect(0, h * 0.18, w, h * 0.15);
  says(g, 'ΚΟΥΡΚΑΚΗΣ', w * 0.45, h * 0.255, w * 0.62, 'plain', h * 0.085, '#cfab4e'), (g.fillStyle = '#c9b88a'), g.fillRect(w * 0.82, h * 0.215, h * 0.075, h * 0.075);
}
function foreign(g, w, h) {
  ground(g, w, h, '#1f1a1c'), slats(g, 8, h * 0.06, w - 16, h * 0.92, '#241b1e', '#1a1416'), (g.fillStyle = '#171315'); for (const x of [0.33, 0.66]) g.fillRect(w * x, h * 0.06, 6, h);
  says(g, 'ΤΣΙΓΑΡΙΔΑΣ ΞΕΝΟΓΛΩΣΣΑ ΒΙΒΛΙΑ', w * 0.44, h * 0.36, w * 0.76, 'plain', h * 0.07, '#c3bdb4');
  (g.fillStyle = '#a99f92'), g.beginPath(), g.arc(w * 0.91, h * 0.35, h * 0.055, 0, 7), g.fill(), scrawl(g, w * 0.88, h * 0.32, w * 0.06, h * 0.06, '#4a3f3c', 3, 3, 2);
}
function copy(g, w, h) {
  shutters(1, '#373332', '#282625')(g, w, h);
  (g.fillStyle = '#15161d'), g.fillRect(6, h * 0.26, w - 12, h * 0.13), (g.fillStyle = '#b9bcc0'), g.fillRect(6, h * 0.39, w - 12, h * 0.022);
  (g.fillStyle = '#27329a'), g.beginPath(), g.ellipse(w * 0.56, h * 0.325, w * 0.07, h * 0.04, -0.3, 0, 7), g.fill();
  says(g, 'Planet Copy', w * 0.27, h * 0.32, w * 0.46, 'plain', h * 0.075, '#eceef0', 500), says(g, 'ΨΗΦΙΑΚΗ ΕΚΤΥΠΩΣΗ', w * 0.81, h * 0.295, w * 0.32, 'plain', h * 0.028, '#c9ccd2');
  (g.fillStyle = '#8b8f98'), g.fillRect(w * 0.67, h * 0.33, w * 0.28, 2), g.fillRect(w * 0.67, h * 0.355, w * 0.24, 2);
  scrawl(g, w * 0.2, h * 0.52, w * 0.6, h * 0.36, '#151314', 6, 21, 6), scrawl(g, w * 0.22, h * 0.54, w * 0.56, h * 0.3, '#8a8582', 6, 8, 2);
}
function greek(g, w, h) {
  shutters(2, '#3d3836', '#2d2928')(g, w, h);
  const x = w * 0.45, y = h * 0.16, a = h * 0.05; (g.fillStyle = '#24386f'), (g.strokeStyle = '#c4cad6'), (g.lineWidth = 3), g.beginPath(), g.moveTo(x - a, y), g.lineTo(x + a, y), g.lineTo(x + a, y + a * 1.5), g.lineTo(x, y + a * 2.2), g.lineTo(x - a, y + a * 1.5), g.closePath(), g.fill(), g.stroke();
  g.beginPath(), g.moveTo(x - a * 0.5, y + a * 0.5), g.lineTo(x, y + a * 0.85), g.lineTo(x + a * 0.5, y + a * 0.5), g.moveTo(x - a * 0.5, y + a * 1.1), g.lineTo(x, y + a * 1.45), g.lineTo(x + a * 0.5, y + a * 1.1), g.stroke();
  says(g, 'ΕΛΛΗΝΟΕΚΔΟΤΙΚΗ', w * 0.5 + 2, h * 0.335 + 2, w * 0.86, 'slab', h * 0.085, '#26211f'), says(g, 'ΕΛΛΗΝΟΕΚΔΟΤΙΚΗ', w * 0.5, h * 0.335, w * 0.86, 'slab', h * 0.085, '#c8c8ca');
  scrawl(g, w * 0.55, h * 0.58, w * 0.35, h * 0.04, '#7a322c', 7, 4, 2);
}
function side(g, w, h) {
  ground(g, w, h, '#b7a888'), (g.fillStyle = '#6b6558'), g.fillRect(w * 0.1, h * 0.06, w * 0.8, h * 0.1), slats(g, w * 0.08, h * 0.24, w * 0.84, h * 0.76, '#c5b794', '#9b8e70');
  (g.fillStyle = '#6a2a28'), g.fillRect(w * 0.08, h * 0.68, w * 0.84, h * 0.2), scrawl(g, w * 0.12, h * 0.69, w * 0.76, h * 0.17, '#ded6c8', 8, 31, 4), scrawl(g, w * 0.25, h * 0.48, w * 0.5, h * 0.1, '#2b2a2c', 5, 14, 4);
}
function posters(g, w, h) {
  ground(g, w, h, '#bfb08e'), (g.fillStyle = '#5d6a70'), g.fillRect(w * 0.1, h * 0.12, w * 0.76, h * 0.07), (g.fillStyle = '#a58a5c'), g.fillRect(w * 0.1, h * 0.19, w * 0.76, h * 0.13), (g.fillStyle = '#4f7377'), g.fillRect(w * 0.1, h * 0.32, w * 0.76, h * 0.12);
  (g.fillStyle = '#4b3a2c'), g.beginPath(), g.ellipse(w * 0.46, h * 0.255, w * 0.13, h * 0.045, 0, 0, 7), g.fill();
  scrawl(g, w * 0.15, h * 0.37, w * 0.62, h * 0.03, '#b8c4c2', 12, 6, 2), scrawl(g, w * 0.1, h * 0.52, w * 0.8, h * 0.09, '#2e2c2e', 6, 17, 4), scrawl(g, w * 0.08, h * 0.66, w * 0.5, h * 0.18, '#37343a', 7, 23, 4);
}

// Thin slices near the fins, where both curves are steep: the canopy has no other way to be round.
const SLICES = 30, R = 1.15;
const canopy = [...Array(7).keys()].flatMap((b) => [...Array(SLICES).keys()].map((k) => {
  const at = (n) => (1 - Math.cos((Math.PI * n) / SLICES)) / 2, a = at(k), z = at(k + 1), x = Math.abs(a + z - 1), edge = ((1 - x) * BAY) / 2;
  const low = 4.15 + 0.8 * (1 - x ** 2.4) ** 0.8, high = 5.75 + (edge < R ? R - Math.sqrt(R * R - (R - edge) ** 2) : 0);
  return ['N', (b + a) * BAY, (b + z) * BAY, low, high, -0.25, 0.5, CREAM];
}));
const bays = [0, 1, 2, 3, 4, 5, 6], floors = [0, 1, 2, 3, 4];
const fin = (k) => Math.min(Math.max(k * BAY, 0.13), L - 0.13);
const HIGH = GF + 5 * FH;

const house = {
  name: 'ippokratous-h9 scallops', at: AT, seed: 21267, levels: 6, gf: GF, fh: FH, back: 0, first: 1, paint: CREAM, slab: [0.2, 0xc4baa0],
  // the front 0.8 m behind that of the map: so the photographs have it, and else no tree fits before the kerb
  ring: [[-9.47, 7.48, 1], [11.33, -5.62, 0], [17.2, 3.4, 2], [5.1, 11.1, 2], [7.1, 14.2, 2], [-1.7, 19.8, 0]],
  frames: { N: { wall: 0 }, B: { wall: 2 }, C: { wall: 3 }, D: { wall: 4 }, A: { wall: 0, from: [0, -DEEP], to: [L, -DEEP] }, e0: { wall: 0, from: [0, 0], to: [0, -DEEP] }, e1: { wall: 0, from: [L, -DEEP], to: [L, 0] } },
  storeys: { 0: [[L, 'blind']] },
  plain: [['A', 0, null, -0.8, GF, 0, 0x2a2727], ['e0', 0, null, -0.8, GF, 0, 0xb5a98d], ['e1', 0, null, -0.8, GF, 0, 0xbfb08e], ...['B', 'C', 'D'].map((f) => [f, 0, null, -0.8, GF, 0, 0xb9ae94])],
  panes: floors.flatMap((s) => bays.flatMap((b) => [[0.42, 1.55], [1.63, 2.8]].map(([a, z]) => ['N', b * BAY + 0.16, (b + 1) * BAY - 0.16, GF + s * FH + a, GF + s * FH + z, 0.07, BIG, OFFICE, 2, s + 1]))),
  boxes: [
    ['N', 0, L, GF, HIGH, 0, 0.04, DARK], ...canopy,
    ...[...bays, 7].map((k) => ['N', fin(k) - 0.13, fin(k) + 0.13, 5.6, HIGH + 1.05, 0, 0.62, CREAM]),
    ...floors.slice(1).map((s) => ['N', 0, L, GF + s * FH + 0.02, GF + s * FH + 0.38, 0, 0.14, 0x3a3836]),
    ['N', 0, L, HIGH - 0.02, HIGH + 0.75, -0.2, 0.2, 0x9b978b],
    ['N', 0, 0.55, -0.8, 4.6, -0.6, 0.42, CREAM], ['N', L - 0.55, L, -0.8, 4.6, -0.6, 0.42, CREAM],
    ['N', 23.2, 23.9, -0.2, 1.4, -0.75, -0.3, 0xd2d2cc],
    ...[[0.3, 12.6], [3.8, 13], [6.1, 16.6], [9.5, 17], [9.5, 15], [16.6, 15.4], [20, 17.2], [23.5, 7.2]].map(([u, y]) => ['N', u, u + 0.85, y, y + 0.6, 0.2, 0.6, 0xd4d2ca]),
  ],
  floors: [['N', [[0, 0], [L, 0], [L, -DEEP - 0.05], [0, -DEEP - 0.05]], GF - 0.02, false, 0x35302d]],
  boards: [['A', 0.1, 1.8, 0, TOP, 0.05, 'ippokratous-h9 left'], ['A', 2.7, 6.2, 0, TOP, 0.05, 'ippokratous-h9 gold'], ['A', 6.25, 11.8, 0, TOP, 0.05, 'ippokratous-h9 foreign'], ['A', 11.9, 16.15, 0, TOP, 0.05, 'ippokratous-h9 copy'],
    ['A', 16.2, 21.1, 0, TOP, 0.05, 'ippokratous-h9 greek'], ['A', 21.15, L - 0.02, 0, TOP, 0.05, 'ippokratous-h9 side'], ['e1', 0.05, 2.25, 0, TOP, 0.05, 'ippokratous-h9 posters']],
  pictures: {
    'ippokratous-h9 left': [153, 405, left], 'ippokratous-h9 gold': [350, 450, gold], 'ippokratous-h9 foreign': [555, 450, foreign], 'ippokratous-h9 copy': [425, 450, copy],
    'ippokratous-h9 greek': [490, 450, greek], 'ippokratous-h9 side': [310, 405, side], 'ippokratous-h9 posters': [200, 405, posters],
  },
  street: [['mulberry', 'N', 20.1, 1.2, 1.15], ['mulberry', 'N', 16.8, 1.2, 0.95], ['mulberry', 'N', 13, 1.2, 0.95], ['mulberry', 'N', 9.4, 1.2, 0.85], ['mulberry', 'N', 5.5, 1.2, 0.6], ['bollard', 'N', 23.9, 1.6]],
};

/** By piece of the map, and there by the number the map has for the house. 17_23 has none, but the front ends at its edge and half of the trees stand on it. */
export const PORTRAITS = { '18_23': { 21267: house }, '17_23': {} };
