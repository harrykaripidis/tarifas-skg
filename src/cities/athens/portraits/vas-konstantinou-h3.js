// The terraces on Βασιλέως Κωνσταντίνου opposite the stadium. Mapillary 725877958517990, 416703240525753, 734758984155816, 7039272579478470, 1098188697568537 and 151149040620525 (July 2022, November 2021).
// The outline of the map is the edge of the terraces; the wall itself stands 1.6 m behind it. Hence the inset ring, and the frames W, C, B and S that run along the edge.
import { BIG, OFFICE, WINDOW } from './draw.js';

const AT = [462, 556];
const WHITE = 0xeeebe4, SOFFIT = 0xcdbda6, WALL = 0x6e665d, GAP = 0x2b2927, WOOD = 0x74452c, IRON = 0xa9ad9e;
const LEAF = [0x3b5230, 0x4a6238, 0x5b6b45, 0x33492d];
// The pavement at the fence lies about half a metre lower than the foot of the house: hence the heights below 0 there.
const GF = 3.9, FH = 3.1, DEEP = 1.6;
const EDGE = [['W', 34.9], ['C', 11.78], ['B', 11.97], ['S', 12.3]];
const slabs = [0, 1, 2, 3, 4].map((k) => GF + FH * k);

// Slabs of neighbouring fronts overlap at the corners: each is a little lower than the last, or they would flicker.
const terraces = slabs.flatMap((y) => EDGE.flatMap(([f, long], i) => [
  [f, 0, long, y - 0.85, y - 0.03, -0.15, 0, WHITE], [f, 0, long, y + 0.15, y + 1.1, -0.15, 0, WHITE],
  [f, 0.05, long - 0.05, y - 0.03, y + 0.15, -0.14, -0.06, GAP], [f, 0.02, long - 0.02, y - 0.78 + 0.02 * i, y - 0.06 - 0.02 * i, -DEEP, -0.14, SOFFIT],
]));
const ends = slabs.flatMap((y) => [['W', 0, 0.15, y + 0.15, y + 1.09, -DEEP, -0.14, WHITE], ['S', 12.15, 12.3, y + 0.15, y + 1.09, -DEEP, -0.14, WHITE], ['N', 14.5, 20.55, y - 0.84, y - 0.04, 0, 0.1, WHITE], ['N', 14.5, 20.55, y + 0.16, y + 1.09, 0, 0.1, WHITE]]);

const windows = [0, 1, 2, 3].flatMap((k) => {
  const a = GF + FH * k + 0.05, z = a + 2.1;
  return [['w', 2, 8, 3], ['w', 9.6, 15.4, 3], ['w', 18, 23.4, 3], ['w', 25, 31, 3], ['c', 2, 8, 3], ['b', 2, 8, 3], ['s', 1.6, 5.4, 2], ['s', 6.6, 10, 2]].map(([f, u, v, n]) => [f, u, v, a, z, 0.04, WINDOW, 0, n, k + 1]);
});

const shrub = (f, u, o, y, r, h, c) => [[f, u, o, r, y, y + h * 0.6, LEAF[c]], [f, u + r * 0.2, o, r * 0.65, y + h * 0.6, y + h, LEAF[(c + 1) % 4]]];
const cypress = (f, u, o, y, h) => [[f, u, o, 0.5, y, y + h * 0.5, LEAF[3]], [f, u, o, 0.36, y + h * 0.5, y + h * 0.8, LEAF[3]], [f, u, o, 0.16, y + h * 0.8, y + h, LEAF[0]]];
const ROOF = slabs[4] + 0.6;
const garden = [
  ...[[2.8, 0.7, 1.3, 0], [4.2, 0.8, 1.4, 1], [5.7, 0.8, 1.3, 0], [7.2, 0.7, 1.2, 3], [9.6, 0.5, 1.6, 0], [12, 0.75, 1.9, 2], [14.2, 0.6, 2.2, 3], [15.6, 0.6, 2, 0], [22, 0.6, 1.5, 1], [23.2, 0.8, 2.6, 0], [26.4, 0.8, 1.2, 1], [32, 0.7, 1.5, 2], [33.6, 0.8, 2.5, 2]].flatMap(([u, r, h, c]) => shrub('W', u, -1.1, ROOF, r, h, c)),
  ...cypress('W', 28.4, -1.1, ROOF, 4), ...cypress('W', 30, -1.1, ROOF, 4.3),
  ...[[1, 0.6, 1.9, 0], [3.6, 0.7, 1.8, 3], [4.6, 0.6, 1.5, 1], [5.8, 0.55, 1.8, 0], [7.9, 0.6, 1.6, 3], [10, 0.7, 1.2, 1]].flatMap(([u, r, h, c]) => shrub('S', u, -1, ROOF, r, h, c)),
  ...shrub('W', 19, -0.5, GF + 0.3, 0.9, 2, 0), ...shrub('W', 17, -0.6, GF + FH + 0.4, 0.8, 1.6, 3), ...shrub('W', 18.8, -0.6, GF + FH + 0.4, 0.7, 1.4, 1), ...shrub('W', 17.8, -0.6, GF + 2 * FH + 0.4, 0.6, 1.5, 0),
  ...shrub('S', 6, -0.6, GF + 0.4, 0.8, 1.9, 3), ...shrub('S', 8, -0.6, GF + 0.4, 0.7, 1.7, 0), ...shrub('S', 7, -0.6, GF + FH + 0.4, 0.7, 1.6, 1),
  ...shrub('W', 18.6, 3.2, -0.6, 0.7, 1.5, 1), ...shrub('W', 22.6, 3.2, -0.6, 0.75, 1.6, 0),
];

const terrace = {
  name: 'vas-konstantinou-h3 terraces', at: AT, seed: 7845, levels: 5, gf: GF, fh: FH, back: 0, first: 1, sun: true, paint: WALL, slab: [0.2, WHITE],
  ring: [[-14.114,-19.19,2],[4.7,-16.7,2],[3.7,-9.1,2],[0,-5.9,2],[-0.8,2.5,2],[9.676,15.071,1],[1.154,22.323,1],[-8.172,16.506,1],[-18.524,13.986,1]],
  frames: { N: { wall: 0 }, s: { wall: 5 }, b: { wall: 6 }, c: { wall: 7 }, w: { wall: 8 }, S: { wall: 5, from: [-1.17,1.6], to: [11.173,1.6] }, B: { wall: 6, from: [0.257,1.6], to: [12.161,1.6] }, C: { wall: 7, from: [-1.438,1.6], to: [10.398,1.6] }, W: { wall: 8, from: [0.001,1.6], to: [34.905,1.6] } },
  storeys: { 5: [[11.19, 'blind']], 6: [[10.991, 'blind']], 7: [[10.655, 'blind']], 8: [[33.468, 'blind']] },
  plain: [['w', 0, null, -0.8, GF, 0, 0x5d554c], ['c', 0, null, -0.8, GF, 0, 0x5d554c], ['b', 0, null, -0.8, GF, 0, 0x5d554c], ['s', 0, null, -0.8, GF, 0, 0x5d554c]],
  panes: [...windows, ['w', 5, 11, 0.3, 2.7, 0.04, BIG, OFFICE, 3], ['w', 25.5, 31, 0.3, 2.7, 0.04, BIG, OFFICE, 3]],
  boxes: [...terraces, ...ends, ['w', 17, 23.5, -0.8, 3.1, 0, 0.08, WOOD], ['w', 18.5, 19.3, -0.6, 2.8, 0.08, 0.11, GAP], ['w', 20.5, 21.3, -0.6, 2.8, 0.08, 0.11, GAP],
    ['W', 11.5, 20.2, -1.2, -0.25, 6, 6.2, WHITE], ['W', 21.9, 34.9, -1.2, -0.25, 6, 6.2, WHITE], ['W', 13.5, 19.8, -1.2, 0.2, 3.9, 4.1, WHITE], ['W', 22.4, 28, -1.2, 0.2, 3.9, 4.1, WHITE],
    ['S', 13.2, 13.8, -0.6, 2.3, 3.4, 4, 0xc9c5ba]],
  rails: [['W', 11.5, 20.2, -0.25, 1.4, 6.1, 'bars', IRON], ['W', 20.2, 21.9, -0.5, 1.65, 6.1, 'bars', IRON], ['W', 21.9, 34.9, -0.25, 1.4, 6.1, 'bars', IRON], ['S', 8.9, 13.2, 0, 2, 3.7, 'bars', 0x8d9188]],
  cloths: [['w', 5, 17.6, GF + 2.2, 1.7, 1.4, 0xe9e4d8], ['w', 18.5, 32.4, GF + 2 * FH + 2.2, 1.6, 1.4, 0xe9e4d8]],
  rounds: garden,
  boards: [], pictures: {},
  hedges: [['C', -1, 12.4, 4, 2], ['B', 0, 12.2, 4, 2], ['W', 0, 11.3, 5.4, 2], ['W', 28.2, 34.9, 5.4, 2], ['S', 0, 8.7, 3.4, 2.4]],
  street: [
    ...[[1.8, 1.1], [6.6, 1.1], [11.3, 1.2], [16.2, 0.9], [20.1, 0.8], [25.1, 0.9], [30, 1], [34.4, 1.1]].map(([u, size]) => ['orange', 'W', u, 9.3, size]),
    ['cypress', 'W', 1.6, 3, 1.3], ['palm', 'W', -1, 3, 0.7], ['mulberry', 'S', 1.6, 2.4, 0.8], ['orange', 'S', 6, 2, 1.2], ['palm', 'S', 14.4, 1.8, 0.9],
  ],
};

export const PORTRAITS = { '19_29': { 7845: terrace } };
