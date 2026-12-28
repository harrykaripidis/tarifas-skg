// The lower tower of the Athens Tower complex, off Βασιλίσσης Σοφίας. Mapillary 657030855501882, 626402301989617, 3055778691306989 and 1077075386170024 (all December 2021).
// This is not the tall tower: that one stands next door to the north-west. Here the map's 47.5 m agree with the photographs, so the height is kept.
// No photograph shows B, C and E near enough: they repeat the bays of N.
import { BIG, OFFICE, ground } from './draw.js';

const AT = [2261, -968];
const WHITE = 0xf0eee8, FIN = 0xdedbd5, BROWN = 0x8b5748, RECESS = 0x4b322c, CREAM = 0xd9d0bb;
const FOOT = 13.7, PITCH = 2.75, FLOORS = 12, TOP = 47.6, POST = 0.7;
const LONG = { N: 14.25, S: 16.48, R: 15.17, B: 19.29, C: 18.83, E: 13.45 };
// S is glazed only as far as the stairs
const GLAZED = { ...LONG, S: 9.5 };
const COUNT = { N: 3, S: 2, R: 3, B: 4, C: 4, E: 3 };
const fronts = Object.keys(LONG);
const step = (f) => (GLAZED[f] - POST) / COUNT[f];
const bays = (f) => Array.from({ length: COUNT[f] }, (_, k) => [k * step(f) + POST, (k + 1) * step(f)]);
const floors = Array.from({ length: FLOORS }, (_, k) => k);

// the name on the shop is a white script nobody can read for certain
const script = (g, x, y, s, col) => {
  (g.strokeStyle = col), (g.lineWidth = s * 0.11), (g.lineCap = 'round'), g.beginPath(), g.moveTo(x, y + s * 0.4);
  g.bezierCurveTo(x + s * 0.5, y - s * 0.9, x + s * 0.6, y - s * 0.3, x + s * 0.35, y + s * 0.45), g.bezierCurveTo(x + s * 0.8, y - s * 0.5, x + s, y - s * 0.1, x + s, y + s * 0.25);
  g.bezierCurveTo(x + s * 1.3, y - s * 0.3, x + s * 1.5, y + s * 0.5, x + s * 2.6, y + s * 0.3), g.stroke();
};
const sign = (g, w, h) => { ground(g, w, h, '#1f86c8'), (g.fillStyle = '#d8e6ee'), g.fillRect(0, 0, w, 3), g.fillRect(0, h - 3, w, 3), script(g, w * 0.4, h * 0.5, h * 0.55, '#f4f8fa'); };
const entrance = (g, w, h) => {
  ground(g, w, h, '#dedbd3'); const x = w * 0.08, b = w * 0.36, y = h * 0.1;
  (g.fillStyle = '#2b1c1e'), g.fillRect(x, y, b, h * 0.9), (g.fillStyle = '#cfcac4');
  for (let k = 0; k <= 3; k++) g.fillRect(x + (b * k) / 3 - 2, y, 4, h * 0.9); for (let k = 0; k <= 5; k++) g.fillRect(x, y + h * 0.17 * k, b, 4);
  (g.fillStyle = '#c3c1ba'), g.fillRect(w * 0.52, h * 0.12, w * 0.4, h * 0.88), (g.fillStyle = '#eceae4'), g.fillRect(w * 0.54, h * 0.15, w * 0.36, h * 0.6);
};
const pale = (g, w, h) => { ground(g, w, h, '#59645f'), (g.fillStyle = '#7f8b85'), g.fillRect(w * 0.03, h * 0.05, w * 0.45, h * 0.9), g.fillRect(w * 0.52, h * 0.05, w * 0.45, h * 0.9), script(g, w * 0.2, h * 0.55, h * 0.24, '#eef0ec'); };

const dark = (g, w, h) => { ground(g, w, h, '#b9b8b2'); for (const x of [0.02, 0.51]) { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#5c6b62'), f.addColorStop(0.3, '#39443f'), f.addColorStop(1, '#1b2021'), (g.fillStyle = f), g.fillRect(w * x, h * 0.03, w * 0.47, h * 0.94); } };

const tower = {
  name: 'vas-sofias-h1 tower', at: AT, seed: 30756, levels: FLOORS + 1, gf: FOOT, fh: PITCH, back: 0, first: 99, paint: BROWN, slab: [0.2, WHITE],
  ring: [[8.2, -19.5, 2], [13.5, -7.1, 2], [-0.2, -0.5, 2], [-10.4, 12.4, 1], [-21.3, 3.3, 2], [-8.9, -11.5, 2]],
  frames: { E: { wall: 0 }, R: { wall: 1 }, S: { wall: 2 }, N: { wall: 3 }, B: { wall: 4 }, C: { wall: 5 } },
  storeys: { 0: [[LONG.E, 'blind']], 1: [[LONG.R, 'blind']], 2: [[GLAZED.S, 'blind'], [LONG.S, 'blind', { tint: CREAM }]], 3: [[LONG.N, 'blind']], 4: [[LONG.B, 'blind']], 5: [[LONG.C, 'blind']] },
  plain: [
    ...fronts.map((f) => [f, 0, null, -0.8, 12.2, 0, WHITE]),
    ...fronts.filter((f) => f !== 'S').map((f) => [f, 0, null, 12.2, FOOT, 0, RECESS]), ['S', 0, GLAZED.S, 12.2, FOOT, 0, RECESS], ['S', GLAZED.S, null, 12.2, FOOT, 0, CREAM],
  ],
  panes: [
    ...fronts.flatMap((f) => floors.map((k) => [f, POST, GLAZED[f] - POST, FOOT + 0.95 + PITCH * k, FOOT + 2.4 + PITCH * k, 0.04, BIG, OFFICE, COUNT[f] * 2, k + 5])),
    ...floors.map((k) => ['S', 11.6, 14.6, FOOT + 1.35 + PITCH * k, FOOT + 2.15 + PITCH * k, 0.04, BIG, OFFICE, 3, k + 5]),
    ...fronts.flatMap((f) => bays(f).flatMap(([a, z]) => [[3.3, 5.1], [5.7, 7.6], [8.7, 10.9]].map(([y0, y1], k) => [f, a + 0.1, z - 0.1, y0, y1, 0.04, BIG, OFFICE, 2, k + 1]))),
  ],
  boxes: [
    ...fronts.flatMap((f) => Array.from({ length: COUNT[f] + 1 }, (_, k) => [f, k * step(f) - (k || f === 'R' ? 0 : 0.24), k * step(f) + POST, -0.8, TOP - 1.2, 0, 0.25, WHITE])),
    ...fronts.flatMap((f) => bays(f).flatMap(([a, z]) => [0.2, 0.5, 0.8].map((p) => [f, a + (z - a) * p - 0.035, a + (z - a) * p + 0.035, FOOT, TOP - 1.2, 0, 0.12, FIN]))),
    ...fronts.flatMap((f) => bays(f).map(([a, z]) => [f, (a + z) / 2 - 0.08, (a + z) / 2 + 0.08, 3.1, 12.2, 0, 0.16, WHITE])),
    ...fronts.flatMap((f) => bays(f).map(([a, z]) => [f, a, z, FOOT - 0.12, FOOT + 0.06, 0, 0.18, FIN])),
    ...fronts.map((f) => [f, f === 'R' ? 0 : -0.24, LONG[f], TOP - 1.2, TOP, -0.3, 0.27, WHITE]),
    ['N', 5.3, 7.05, 5.15, 5.65, 0, 0.08, 0xe9bd1f], ['N', 9.75, 11.55, 5.15, 5.65, 0, 0.08, 0x3f9fc9],
  ],
  // the parasols of the café, folded
  rounds: [[11.2, 2.7], [12.8, 2.4]].flatMap(([u, o]) => [[0.04, 0, 0.8, 0x8d8a84], [0.2, 0.8, 1.3, 0xee9420], [0.15, 1.3, 1.9, 0xee9420], [0.09, 1.9, 2.5, 0xee9420], [0.04, 2.5, 2.75, 0xee9420]].map(([r, y0, y1, col]) => ['N', u, o, r, y0, y1, col])),
  hedges: [['N', 0.8, 8.6, 2, 1]],
  // two lines of sight cross at o 5.5, but the game's kerb is nearer than that; the game has no eucalyptus: the plane comes nearest in size
  street: [['plane', 'N', 3.7, 3.6, 1.4], ['bush', 'N', 9.7, 2.6, 1]],
  boards: [...fronts.flatMap((f) => bays(f).filter((_, k) => !(f === 'N' && k === 2) && !(f === 'S' && k === 0)).map(([a, z]) => [f, a + 0.1, z - 0.1, 0.1, 2.25, 0.06, 'vas-sofias-h1 dark'])),
    ['N', 9.6, 14.3, 2.35, 3, 0.32, 'vas-sofias-h1 sign', 0.4], ['N', 9.8, 13.5, 0, 2.3, 0.06, 'vas-sofias-h1 entrance', 0.1], ['S', 0.8, 4.3, 0.1, 2.3, 0.06, 'vas-sofias-h1 pale', 0.05]],
  pictures: { 'vas-sofias-h1 dark': [300, 180, dark], 'vas-sofias-h1 sign': [517, 72, sign], 'vas-sofias-h1 entrance': [370, 230, entrance], 'vas-sofias-h1 pale': [350, 220, pale] },
  glows: [['N', 11.8, 1.3, 3, 2.8, 2, 1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '27_23': { 30756: tower } };
