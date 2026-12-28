// Βαλαωρίτου 15, one house of the lane. Measured on Mapillary 2955107738040030, 534130228296340 and 106362851930457 (March 2022).
// The map calls the street front an open side; it is wall 0. The photos' own positions lie on or in the wall, so lengths were fitted to the map's 24.74 m, not taken from the cameras.
// Two storeys stand back: from the lane only three are seen above the shops, while the map has six levels and 19.6 m.
import { BIG, CAFE, CLOTHES, DOOR, OFFICE, SHOP, WINDOW, ground, plate, says } from './draw.js';

const AT = [122, -312];
const SAND = 0xd9bf9b, LEDGE = 0xd2bfa0, WHITE = 0xe6e2d8, MARBLE = 0xc6b48f, SLATE = 0x3c3d3b, BLACK = 0x1c1e20, OCHRE = 0xa8862a, RUST = 0x6b4836;

function passage(g, w, h) {
  ground(g, w, h, '#d8cfbd'); const x0 = w * 0.3, x1 = w * 0.55, y0 = h * 0.24, y1 = h * 0.58;
  const face = (col, ...p) => { (g.fillStyle = col), g.beginPath(); p.forEach(([x, y], k) => (k ? g.lineTo(x, y) : g.moveTo(x, y))); g.fill(); };
  face('#b9b2a4', [0, 0], [w, 0], [x1, y0], [x0, y0]), face('#54452c', [w, 0], [w, h * 0.8], [x1, y1], [x1, y0]), face('#d9d0bf', [w, h * 0.8], [w, h], [x1, y1]);
  face('#b49f80', [0, h], [w, h], [x1, y1], [x0, y1]), face('#8d9490', [x0, y0], [x1, y0], [x1, y1], [x0, y1]), (g.fillStyle = '#5d6a6a'), g.fillRect(x0 + 8, y0 + 12, x1 - x0 - 16, y1 - y0 - 14);
  (g.strokeStyle = '#2a2722'), (g.lineWidth = 8), g.strokeRect(0, 0, w, h * 2);
}
function leaves(g, w, h) {
  ground(g, w, h, '#17697c'); const cols = ['#c23a2c', '#e0b52e', '#4d9a3f', '#2b8fae', '#d9772b'];
  for (let k = 0; k < 15; k++) {
    g.save(), g.translate(w * (0.14 + 0.36 * (k % 3)), h * (0.08 + 0.17 * Math.floor(k / 3))), g.rotate(0.5 + (k % 4) * 0.7);
    (g.fillStyle = cols[(k * 2) % 5]), (g.strokeStyle = '#1b2a2c'), (g.lineWidth = 2), g.beginPath(), g.ellipse(0, 0, w * 0.13, h * 0.12, 0, 0, 7), g.fill(), g.stroke(), g.beginPath(), g.moveTo(0, -h * 0.12), g.lineTo(0, h * 0.12), g.stroke(), g.restore();
  }
  (g.fillStyle = '#1f86a3'), g.fillRect(0, h * 0.86, w, h * 0.14);
}
// In relief, since a painted board never quite takes the white of the wall round it. Strokes on a field 4 wide and 6 high: x0, x1, y0, y1.
const GLYPHS = {
  a: [[0, 3, 3, 4], [2, 3, 0, 3], [0, 2, 0, 0.8], [0, 1, 0.8, 2.2], [1, 2, 1.6, 2.2]], e: [[0, 1, 0, 4], [1, 3, 3.2, 4], [1, 3, 1.6, 2.3], [2, 3, 2.3, 3.2], [1, 3, 0, 0.8]],
  s: [[0, 3, 3.2, 4], [0, 1, 2.3, 3.2], [0, 3, 1.6, 2.3], [2, 3, 0.8, 1.6], [0, 3, 0, 0.8]], t: [[0.8, 1.8, 0, 5.4], [0, 3, 3.2, 4], [1.8, 3, 0, 0.8]], h: [[0, 1, 0, 6], [1, 3, 3.2, 4], [2, 3, 0, 3.2]],
};
const relief = (word, u, y, wide, m) => [...word].flatMap((c, k) => GLYPHS[c].map(([a, b, d, e]) => ['N', u + k * wide + a * m, u + k * wide + b * m, y + d * m, y + e * m, 0, 0.07, 0xa9853a]));

const FH = 3.08, GF = 4.2, floor = (k) => GF + FH * k, UP = [0, 1, 2], OUT = 1.1;
const BAYS = [[4.7, 9.6], [14.8, 19.7]], ENDS = [[0.25, 4.7], [19.7, 24.4]];
const house = {
  name: 'valaoritou-h1 marble', at: AT, seed: 28970, levels: 6, gf: GF, fh: FH, back: 2, first: 1, sun: true, paint: SAND, slab: [0.2, LEDGE], worn: 0.25,
  ring: [[-6.7, -10.4, 1], [7.1, 10.2, 0], [-2.7, 16.7, 2], [-4.7, 13.6, 2], [-18.5, 22.8, 0], [-22.1, 17.5, 2], [-19.1, 15.5, 2], [-22.2, 10.9, 2], [-23.7, 11.9, 2], [-28.8, 4.4, 0]],
  frames: { N: { wall: 0 }, HL: { wall: 0, from: [2.66, 0.05], to: [2.66, 1.05] }, HR: { wall: 0, from: [2.76, 1.05], to: [2.76, 0.05] } },
  storeys: { 0: [[24.74, 'blind']] },
  plain: [['N', 0, 14.3, -0.8, GF, 0, 0xf4f1ea, 0.05], ['N', 14.3, 24.25, -0.8, GF, 0, SLATE], ['N', 24.25, null, -0.8, GF, 0, 0xcfcabd]],
  panes: [
    ['N', 3.2, 5.4, 0.5, 2.75, 0.05, BIG, CLOTHES], ['N', 6.1, 8.85, 0.5, 2.75, 0.05, BIG, CLOTHES], ['N', 8.9, 9.8, 0.15, 2.75, 0.05, SHOP, CLOTHES],
    ['N', 11.2, 12.9, 0.3, 3, 0.05, DOOR], ['N', 14.8, 18.4, 0.75, 2.85, 0.05, BIG, CAFE, 2], ['N', 19.3, 21.2, 0.75, 2.85, 0.05, BIG, CAFE], ['N', 21.9, 23.5, 0.15, 2.6, 0.05, SHOP, CAFE],
    ...UP.flatMap((k) => [
      ...BAYS.map(([a, b]) => ['N', (a + b) / 2 - 1.35, (a + b) / 2 + 1.35, floor(k) + 0.95, floor(k) + 2.45, OUT + 0.09, BIG, OFFICE, 3, k + 1]),
      ...ENDS.map(([a, b]) => ['N', a + 0.5, b - 0.5, floor(k), floor(k) + 3.05, 0.04, WINDOW, 0, 1, k + 1]),
      ['N', 10.8, 13.6, floor(k), floor(k) + 3.05, 0.04, WINDOW, 0, 1, k + 1],
    ]),
  ],
  boxes: [
    ['N', 0, 14.8, 3.9, GF, 0, OUT + 0.15, WHITE], ['N', 0, 14.8, GF, GF + 0.3, 0, OUT + 0.2, LEDGE],
    ...BAYS.map(([a, b]) => ['N', a, b, GF, floor(3), 0, OUT, SAND]),
    ...UP.flatMap((k) => BAYS.flatMap(([a, b]) => { const m = (a + b) / 2, y = floor(k); return [['N', m - 1.55, m + 1.55, y + 0.78, y + 2.62, OUT, OUT + 0.06, WHITE], ['N', m - 1.7, m + 1.7, y + 0.62, y + 0.78, OUT, OUT + 0.25, WHITE]]; })),
    ...UP.flatMap((k) => ENDS.flatMap(([a, b]) => [['N', a, b, floor(k) - 0.18, floor(k), 0, OUT + 0.1, LEDGE], ['N', a, b, floor(k), floor(k) + 0.75, OUT - 0.02, OUT + 0.1, SAND]])),
    ...[1, 2].map((k) => ['N', 10.9, 13.5, floor(k) + 0.1, floor(k) + 0.75, 0, 0.65, SAND]),
    ['N', 0, 24.74, floor(3) - 0.1, floor(3) + 0.25, 0, OUT + 0.45, LEDGE],
    ['N', 9.9, 10.75, -0.8, 3.9, 0, 0.3, MARBLE], ['N', 13.4, 14.3, -0.8, 3.9, 0, 0.3, MARBLE], ['N', 10.75, 13.4, 3.05, 3.9, 0, 0.3, MARBLE],
    ['N', 10.75, 11.18, -0.8, 3.05, 0, 0.12, 0x26332d], ['N', 12.92, 13.4, -0.8, 3.05, 0, 0.12, 0x26332d],
    ['N', 10.3, 13.9, -0.4, 0.15, 0, 1, 0xcfcabd], ['N', 10.75, 13.4, 0.15, 0.3, 0, 0.6, 0xcfcabd], ['N', 8.7, 9.88, -0.4, 0.15, 0, 0.45, 0xcfcabd],
    ['N', 2.68, 2.74, 2.8, 3.25, 0.05, 1.05, OCHRE], ['N', 0.05, 0.17, 0, 3.9, 0, 0.12, 0xe0dcd1], ['N', 0.35, 0.65, 3.15, 3.4, 0, 0.12, 0xd88a3a],
    ['N', 14.45, 24.6, 3.5, 3.78, 0.02, 2.7, BLACK], ...Array.from({ length: 16 }, (_, k) => ['N', 14.7 + 0.62 * k, 15 + 0.62 * k, 3.47, 3.51, 0.1, 2.62, 0xe4e1d8]),
    ['N', 14.8, 21.3, 0.35, 0.47, 0.05, 0.5, 0xa57743], ['N', 14.8, 21.3, 0.47, 0.75, 0.05, 0.12, 0xa57743],
    ...relief('aesthet', 6.15, 3.03, 0.3, 0.078),
    // clear glass cannot be had, so the screen of the terrace is its black frame alone
    ['N', 14.6, 22.2, 1.05, 1.12, 2.62, 2.69, BLACK], ...[14.6, 17.1, 19.6, 22.13].map((u) => ['N', u, u + 0.07, 0, 1.05, 2.62, 2.69, BLACK]), ['N', 14.5, 14.57, 1.05, 1.12, 0.6, 2.69, BLACK],
    ['N', 14.7, 18.3, 0, 0.32, 2.7, 3, RUST], ['N', 18.5, 22.1, 0, 0.32, 2.7, 3, RUST],
    ['N', -0.95, -0.1, 0, 1.25, 0.12, 0.6, 0x39474a],
  ],
  hedges: [['N', 14.8, 18.2, 2.85, 0.55], ['N', 18.6, 22, 2.85, 0.55]],
  street: [['clear', 'N', 10.9, 2.7, 2.5, 'tree'], ['planter', 'N', 2.8, 0.6], ['planter', 'N', 9.75, 0.75]],
  boards: [
    ['N', 0.4, 2.1, 0, 2.75, 0.05, 'passage'], ['HL', 0.02, 0.98, 2.82, 3.23, 0, 'hang'], ['HR', 0.02, 0.98, 2.82, 3.23, 0, 'hang'],
    ['N', 21.75, 23.65, 2.75, 3.2, 0.12, 'pasteria', 0.5], ['N', 10.15, 10.5, 1.95, 2.2, 0.32, 'number'], ['N', -0.93, -0.12, 0.02, 1.23, 0.62, 'leaves'],
  ],
  pictures: {
    passage: [170, 275, passage], hang: plate(120, 51, '#a8862a', [['aesthet', 0.5, 'plain', 27, '#f2ecd9']]),
    pasteria: plate(228, 54, '#151315', [['La Pasteria', 0.54, 'slab', 38, '#d2302a']]), number: plate(42, 30, '#c6b48f', [['15', 0.54, 'plain', 26, '#4a3f2c']]), leaves: [100, 150, leaves],
  },
  glows: [['N', 7.5, 1.2, 3, 2.4, 1.9, 1.1], ['N', 19, 1.4, 4, 2.4, 2, 1.1]],
};

export const PORTRAITS = { '18_25': { 28970: house } };
