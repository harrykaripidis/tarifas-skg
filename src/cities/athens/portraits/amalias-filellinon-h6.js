// Αμαλίας, the office block north of the side street by the church (amalias-filellinon-h6). Mapillary 171055018681552 and 1964207510435259 (April 2022), 701627741192755, 1624411811250583 and 352622283461686 (March 2022).
// The derelict house under scaffolding that the list gives for this number is its neighbour: on every photograph this plot carries the marble office block with the Chinese restaurant.
// The side street was straightened about 1.8 times too large (its storeys came out 6.5 m high), so its bays are taken from the count of three and not from the sheet.
import { BIG, CAFE, DOOR, OFFICE, SHOP, ground, says } from './draw.js';

const AT = [-89, 332];
const MARBLE = 0xbdb8ab, BAND = 0xb3aea1, CREAM = 0xd9d3a4, DARK = 0x37342f, FRAME = 0xc9ccca, BROWN = 0x5c2a1c, UNIT = 0xd4d2ca;
const GF = 4.85, FH = 3.35, TOP = GF + 6 * FH;
const floors = [0, 1, 2, 3, 4, 5].map((k) => GF + FH * k);
// Both fronts run a little past their ends at the corner, where the pillars of the two meet at a blunt angle.
const PIERS = { W: [[0, 0.65], [5.6, 6.15], [11.2, 11.75], [16.35, 17.04]], S: [[-0.18, 0.5], [4.75, 5.25], [9.65, 10.15], [14.5, 15.1]] };
const bays = (f) => PIERS[f].slice(1).map(([a], k) => [PIERS[f][k][1], a]);
const both = (make) => ['W', 'S'].flatMap(make);

const cloth = (g, w, h) => { ground(g, w, h, '#1b1c1e'); (g.fillStyle = 'rgba(255,255,255,.035)'); for (const x of [0.24, 0.5, 0.76]) g.fillRect(w * x, 0, 3, h); (g.fillStyle = '#34363a'), g.fillRect(0, h - 5, w, 5); };
/** Characters that the photographs do not give for certain: strokes only. */
const strokes = (g, x, y, s) => { g.beginPath(); g.moveTo(x, y + s * 0.2), g.lineTo(x + s, y + s * 0.2), g.moveTo(x + s * 0.5, y), g.lineTo(x + s * 0.45, y + s * 0.9), g.moveTo(x + s * 0.1, y + s * 0.55), g.lineTo(x + s * 0.9, y + s * 0.5), g.moveTo(x + s * 0.45, y + s * 0.55), g.lineTo(x, y + s), g.moveTo(x + s * 0.5, y + s * 0.55), g.lineTo(x + s, y + s); g.stroke(); };
function chinese(g, w, h) {
  cloth(g, w, h); const x = w * 0.19, s = h * 0.23;
  (g.strokeStyle = '#c3202c'), (g.lineWidth = 4);
  for (let k = 0; k < 3; k++) { const y = h * (0.12 + 0.265 * k); g.strokeRect(x, y, s, s * 0.95), strokes(g, x + 7, y + 6, s - 14); }
  g.beginPath(), g.ellipse(x + s * 1.35, h * 0.24, s * 0.32, s * 0.22, -0.4, 0, 7), g.moveTo(x + s, h * 0.32), g.lineTo(x + s * 1.7, h * 0.12), g.stroke();
  (g.fillStyle = '#c3202c'), g.fillRect(x + s * 1.2, h * 0.72, s * 0.24, s * 0.62);
  (g.strokeStyle = '#e9e7e1'), (g.lineWidth = 2.5); for (const k of [0, 1, 2, 4, 5, 6]) strokes(g, w * (0.48 + 0.041 * k), h * 0.34, h * 0.1);
  says(g, 'Authentic and Delicious', w * 0.63, h * 0.53, w * 0.34, 'plain', h * 0.075, '#dddbd5', 500);
  (g.fillStyle = '#dddbd5'), g.fillRect(w * 0.44, h * 0.6, w * 0.38, 2);
  says(g, 'CHINESE FOOD', w * 0.63, h * 0.71, w * 0.36, 'plain', h * 0.13, '#efede8', 500);
}
function sheet(g, w, h) { // a white cloth hangs over whatever was written here
  cloth(g, w, h); (g.fillStyle = '#d9d8d4'), g.beginPath(), g.moveTo(w * 0.17, h * 0.2), g.lineTo(w * 0.82, h * 0.2), g.lineTo(w * 0.83, h * 0.58), g.lineTo(w * 0.55, h * 0.52), g.lineTo(w * 0.18, h * 0.5), g.fill();
  (g.fillStyle = '#b8272b'), g.fillRect(w * 0.42, h * 0.24, w * 0.18, h * 0.08);
  (g.strokeStyle = 'rgba(90,90,90,.45)'), (g.lineWidth = 2), g.beginPath(); for (const [a, b] of [[0.2, 0.36], [0.4, 0.6], [0.62, 0.8]]) g.moveTo(w * a, h * 0.24), g.lineTo(w * b, h * 0.48); g.stroke();
}

const office = {
  name: 'amalias-filellinon-h6 office', at: AT, seed: 18597, levels: 7, gf: GF, fh: FH, back: 0, first: 1, paint: MARBLE, slab: [0.2, BAND], worn: 0.3, flats: { rail: 'none', cloth: false },
  ring: [[15.6, -10.4, 2], [11.2, -4.1, 2], [10, -5, 2], [4.3, 3.1, 1], [-8.1, -5.5, 1], [-5.5, -22.2, 1], [11.4, -19.6, 2], [11.1, -17.3, 2], [15.1, -16.7, 2], [14.3, -11.4, 2]],
  frames: {
    S: { wall: 3 }, W: { wall: 4 }, R: { wall: 5 },
    A: { wall: 4, from: [0, -2.2], to: [15.49, -2.2] }, B: { wall: 3, from: [1.37, -2.2], to: [15.1, -2.2] },
    north: { wall: 4, from: [0, 0], to: [0, -2.2] }, east: { wall: 3, from: [15.1, -2.2], to: [15.1, 0] },
  },
  storeys: { 3: [[15.1, 'blind']], 4: [[16.86, 'blind']], 5: [[17.07, 'blind']] },
  plain: [['A', 0, 5.8, -0.8, GF, 0, 0x8d8672], ['A', 5.8, null, -0.8, GF, 0, DARK], ['B', 0, null, -0.8, GF, 0, DARK], ['north', 0, null, -0.8, GF, 0, 0xa8a084], ['east', 0, null, -0.8, GF, 0, 0x8d8672], ['R', 0, null, -0.8, GF, 0, 0xa9a498, 0.5]],
  panes: [
    ...both((f) => bays(f).flatMap(([a, b]) => floors.map((y, k) => [f, a, b, y + 0.3, y + FH - 0.05, 0.04, BIG, OFFICE, 4, k + 1]))),
    ['A', 2, 4.7, 0, 3.5, 0.05, DOOR], ['A', 6.4, 15, 0.3, 3, 0.05, SHOP, CAFE, 3], ['B', 0.6, 3, 0, 2.7, 0.05, BIG, CAFE, 2], ['B', 3.9, 12.9, 0.3, 2.9, 0.05, BIG, CAFE, 4],
  ],
  boxes: [
    ...both((f) => PIERS[f].flatMap(([a, b]) => [[f, a, b, GF, TOP, 0, 0.3, MARBLE], [f, a, b, 2.75, GF, -0.35, 0.3, MARBLE], [f, a, b, -0.8, 2.75, -0.35, 0.3, CREAM]])),
    ...both((f) => { const a = PIERS[f][0][0], b = PIERS[f][3][1]; return [[f, a, b, 4.6, 5.15, -0.3, 0.34, BAND], ...floors.slice(1).map((y) => [f, a, b, y - 0.08, y + 0.3, 0, 0.27, BAND]), [f, a, b, TOP - 0.08, TOP + 0.65, 0, 0.36, BAND]]; }),
    ...both((f) => bays(f).flatMap(([a, b]) => [0.25, 0.5, 0.75].map((t) => [f, a + (b - a) * t - 0.04, a + (b - a) * t + 0.04, 5.15, TOP - 0.08, 0.04, 0.13, FRAME]))),
    ...both((f) => floors.map((y) => [f, PIERS[f][0][1], PIERS[f][3][0], y + 1.08, y + 1.17, 0.04, 0.11, FRAME])),
    ['W', 5.75, 5.95, -0.8, 4.6, -2.2, -0.36, DARK], ['A', 1.3, 1.75, -0.8, 4.8, 0, 0.12, 0xbdb594], ['W', 6, 6.95, -0.1, 1.55, 0.85, 1.3, 0x9a9c98], ['B', 1.75, 1.85, 0, 2.7, 0, 0.12, BROWN], ['B', 0.5, 0.6, 0, 2.8, 0, 0.12, BROWN], ['B', 3, 3.1, 0, 2.8, 0, 0.12, BROWN], ['B', 0.5, 3.1, 2.7, 2.82, 0, 0.12, BROWN],
    ...[0.8, 1.9, 3.1].map((u) => ['W', u, u + 0.85, 5.2, 5.8, 0.15, 0.55, UNIT]), ['W', 3.3, 4.2, 19.1, 19.7, 0.15, 0.55, UNIT], ['W', 11.85, 12.8, 12, 12.65, 0.15, 0.55, UNIT], ['S', 5.4, 6.3, 5.25, 5.9, 0.15, 0.55, UNIT], ['S', 10.3, 11.2, 5.25, 5.9, 0.15, 0.55, UNIT],
  ],
  floors: [['W', [[0, 0], [16.86, 0], [15.49, -2.25], [0, -2.25]], GF - 0.04, false, 0x6f6a5f], ['S', [[0, 0], [15.1, 0], [15.1, -2.25], [1.37, -2.25]], GF - 0.05, false, 0x6f6a5f]],
  rails: [['W', 0, 16.8, -0.1, 0.95, 5.2, 'bars', 0x34332f], ['W', 1.3, 5.2, 0, 0.6, 0.9, 'bars', 0xc9c9c2]],
  hedges: [['A', 0.3, 1.25, 0.5, 1.6], ['W', 6.5, 11, 0.5, 1.8], ['W', 12.2, 14.4, 0.4, 1.4], ['S', 5.5, 9.4, 0.4, 0.8], ['S', 10.4, 14.2, 0.4, 0.8]],
  boards: [['W', 6.17, 11.18, 2.7, 4.6, 0.06, 'amalias-h6 chinese', 0.12], ['W', 11.77, 16.33, 2.7, 4.6, 0.06, 'amalias-h6 sheet'], ['S', 5.27, 9.63, 2.4, 4.6, 0.06, 'amalias-h6 cloth'], ['S', 10.17, 14.48, 2.4, 4.6, 0.06, 'amalias-h6 cloth']],
  pictures: { 'amalias-h6 chinese': [650, 246, chinese], 'amalias-h6 sheet': [456, 190, sheet], 'amalias-h6 cloth': [220, 110, cloth] },
  // Evergreen on the photographs of early April, when the mulberries of the game are still bare.
  street: [['orange', 'W', 6.9, 4.65, 1.3], ['orange', 'W', 13, 4.6, 1.3]],
  glows: [['W', 8.7, 1.2, 3, 2.4, 1.9, 1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_28': { 18597: office } };
