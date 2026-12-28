// Ηρώδου Αττικού with Λυκείου, across from the National Garden. Measured on Mapillary 709648526792225, 392746806298461, 764440318021270 and 1108700936658642 (May 2022),
// and on 650240042859241, 375292357742207, 4818628031520048 and 683601942823199 (November 2021).
// The two houses north of Λυκείου stand some 4 m further back than the map has them: two photos of the same window from different places cross there.
import { BIG, DOOR, OFFICE, SMALL, WINDOW, ground } from './draw.js';

const AT = [487, 137];
const WHITE = 0xdfe0dc, IVORY = 0xdcd6ca, PALE = 0xe6e4de, STONE = 0xcfc8ba, MARBLE = 0xd3cdc4, IRON = 0x2b2e31, BLUE = 0x27447f;

const pierced = (g, w, h) => { ground(g, w, h, '#d9d8d2'); (g.fillStyle = '#8b8a84'); for (let y = 5; y < h - 6; y += 13) for (let x = 5; x < w - 6; x += 13) g.fillRect(x, y, 8, 8); };
const grille = (g, w, h) => { ground(g, w, h, '#d8d8d3'); (g.fillStyle = '#4c4e4d'); for (let x = 3; x < w - 3; x += 8) g.fillRect(x, 3, 4, h - 6); };
const scroll = (g, w, h) => {
  ground(g, w, h, '#8f908b'); (g.strokeStyle = '#26282a'), (g.lineWidth = 3);
  for (let x = 0; x < w; x += h * 0.8) g.strokeRect(x, 3, h * 0.8, h - 6), g.beginPath(), g.arc(x + h * 0.4, h * 0.5, h * 0.27, 0, 7), g.moveTo(x, 3), g.lineTo(x + h * 0.8, h - 3), g.moveTo(x + h * 0.8, 3), g.lineTo(x, h - 3), g.stroke();
};
// The plate cannot be read in the photos: only its colours are certain.
const nameplate = (g, w, h) => { ground(g, w, h, '#1f4a9a'); (g.fillStyle = '#dfe6f2'); for (let k = 0; k < 7; k++) g.fillRect(w * (0.14 + 0.105 * k), h * 0.22, w * 0.07, h * 0.24), g.fillRect(w * (0.2 + 0.09 * k), h * 0.62, w * 0.05, h * 0.13); };

const GF = 4.2, FH = 3.3;
const up = [0, 1, 2, 3].map((k) => GF + FH * k);
const bays = [[1.3, 4.2, 0.9], [4.9, 9.7, 1.5], [10.4, 13.2, 0.9]];
const balcony = (y, [a, z, d]) => [
  ['R', a, z, y - 0.12, y + 0.12, 0, d, PALE], ['R', a, z, y + 0.12, y + 0.3, d - 0.12, d, PALE], ['R', a, z, y + 0.85, y + 1, d - 0.14, d + 0.02, PALE],
  ['R', a, a + 0.12, y + 0.12, y + 0.98, 0, d - 0.01, PALE], ['R', z - 0.12, z, y + 0.12, y + 0.98, 0, d - 0.01, PALE],
  ...(z - a > 4 ? [a, a + 1.5, z - 1.8, z - 0.3] : [a, z - 0.3]).map((u) => ['R', u, u + 0.3, y + 0.3, y + 0.85, d - 0.12, d + 0.01, PALE]),
];
const urn = (f, u, o) => [[f, u, o, 0.2, 2.75, 2.9, PALE], [f, u, o, 0.12, 2.9, 3.0, PALE], [f, u, o, 0.3, 3.0, 3.28, 0xb9907a]];
const pillar = (f, u, o) => [[f, u - 0.35, u + 0.35, -0.4, 2.55, o - 0.35, o + 0.35, PALE], [f, u - 0.45, u + 0.45, 2.55, 2.75, o - 0.45, o + 0.45, PALE], [f, u - 0.45, u + 0.45, -0.4, 0.45, o - 0.45, o + 0.45, STONE]];

const corner = {
  name: 'attikou-lykeiou ivory', at: AT, seed: 29811, levels: 7, gf: GF, fh: FH, back: 2, first: 1, paint: IVORY, slab: [0.22, PALE],
  ring: [[49.9, -13.7, 2], [51.4, -23.8, 2], [67.5, -21.5, 2], [69.6, -11.9, 0], [67.4, 2.4, 1], [24.57, -3.18, 1], [26.57, -17.02, 0]],
  frames: { L: { wall: 4 }, R: { wall: 5 } },
  flats: { rail: 'wall', iron: PALE, cloth: false },
  storeys: { 4: [[5.2, 'blind'], [14.5, 'flats'], [20, 'blind'], [30, 'flats'], [36, 'blind'], [43.18, 'flats']], 5: [[13.98, 'blind']] },
  plain: [['R', 0, null, -0.8, GF, 0, IVORY], ['L', 0, null, -0.8, GF, 0, MARBLE]],
  panes: [
    ...up.flatMap((y) => [['R', 1.9, 3.6, y + 0.12, y + 2.6, 0.04, BIG, SMALL], ['R', 5.4, 9.2, y + 0.12, y + 2.7, 0.04, BIG, SMALL, 2], ['R', 11, 12.7, y + 0.12, y + 2.6, 0.04, BIG, SMALL], ['L', 2, 4.2, y, y + FH - 0.05, 0.04, WINDOW, 0, 1, 1], ['L', 15.2, 19.4, y, y + FH - 0.05, 0.04, WINDOW, 0, 2, 1], ['L', 31, 35.2, y, y + FH - 0.05, 0.04, WINDOW, 0, 2, 1]]),
    ['R', 1.7, 3.8, 1, 3, 0.04, BIG, SMALL], ['R', 6.2, 8.4, 0, 2.9, 0.04, DOOR], ['R', 10.8, 12.9, 1, 3, 0.04, BIG, SMALL],
    ...[2, 7, 11.4, 15.8, 20.2, 24.6, 29, 33.4, 37.8].map((u) => ['L', u, u + 2.2, 0.5, 3.8, 0.04, WINDOW, 0, 1, 0]),
  ],
  boxes: [
    ...up.slice(1).flatMap((y) => bays.flatMap((b) => balcony(y, b))), ...balcony(GF, bays[0]), ...balcony(GF, [4.9, 13.2, 2.4]),
    ['R', 0, 13.98, 17.15, 17.45, 0, 0.6, PALE], ['L', 0, 43.18, 17.16, 17.44, 0, 0.5, PALE],
    ...pillar('R', 13.9, 14.5), ...pillar('R', 8.4, 14.5), ...pillar('R', 6.2, 14.5), ['R', 8.8, 13.5, -0.4, 0.75, 14.3, 14.7, STONE], ['R', 0, 5.8, -0.4, 0.75, 14.3, 14.7, STONE],
  ],
  rounds: [...[5.3, 8.9, 12.7].flatMap((u) => [['R', u, 2, 0.24, -0.4, 3.85, PALE], ['R', u, 2, 0.34, 3.85, 4.08, PALE]]), ...urn('R', 13.9, 14.5), ...urn('R', 8.4, 14.5), ...urn('R', 6.2, 14.5)],
  rails: [['R', 8.8, 13.5, 0.75, 1.3, 14.5, 'bars', IRON], ['R', 0, 5.8, 0.75, 1.3, 14.5, 'bars', IRON], ['R', 6.6, 8, 0.05, 2.1, 14.5, 'bars', IRON]],
  hedges: [['R', 8.9, 13.4, 13.6, 1.5], ['R', 0.2, 5.7, 13.6, 1.4]],
  cloths: [['R', 1.4, 4.1, 17, 1.4, 1, 0xd8d5cc], ['R', 10.5, 13.1, 17, 1.4, 1, 0xd8d5cc], ['R', 5, 9.6, 10.4, 1.5, 0.5, BLUE], ['R', 1.4, 4.1, 10.4, 1.3, 0.4, BLUE], ['R', 10.5, 13.1, 10.4, 1.3, 0.4, BLUE], ['R', 5, 9.6, 17, 1.5, 0.4, 0xd8d5cc]],
  boards: [...up.slice(1).flatMap((y) => [['R', 5.2, 9.4, y + 0.3, y + 0.85, 1.45, 'scroll'], ['R', 1.6, 3.9, y + 0.3, y + 0.85, 0.85, 'scroll'], ['R', 10.7, 12.9, y + 0.3, y + 0.85, 0.85, 'scroll']]), ['R', 5.2, 12.9, GF + 0.3, GF + 0.85, 2.35, 'scroll']],
  pictures: { scroll: [300, 40, scroll] },
};

const LF = 3.35, rows = [0, 1, 2, 3, 4].map((k) => 3.7 + LF * k);
const loggia = {
  name: 'attikou-lykeiou white', at: AT, seed: 29782, levels: 7, gf: 3.7, fh: LF, back: 1, first: 1, paint: WHITE, slab: [0.24, PALE],
  ring: [[47.3, -32.9, 2], [44.6, -14.4, 0], [26.57, -17.02, 1], [29.26, -35.42, 0]],
  frames: { C: { wall: 2 } },
  flats: { rail: 'bars', iron: IRON, cloth: false },
  storeys: { 2: [[5.1, 'blind'], [13.5, 'flats'], [18.59, 'blind']] },
  plain: [['C', 0, null, -0.8, 3.7, 0, MARBLE]],
  panes: [...rows.flatMap((y) => [['C', 1.5, 3.9, y, y + LF - 0.05, 0.04, WINDOW, 0, 1, 1], ['C', 14.9, 17.3, y, y + LF - 0.05, 0.04, WINDOW, 0, 1, 1]]), ['C', 2, 3.6, 1.1, 2.7, 0.05, BIG, SMALL], ['C', 15.1, 16.7, 1.1, 2.7, 0.05, BIG, SMALL], ['C', 5.6, 13, 0, 2.9, 0.04, BIG, OFFICE, 3]],
  boxes: [['C', 0, 18.59, 3.5, 3.72, 0, 0.1, PALE], ['C', 0, 18.59, 20.2, 20.5, 0, 0.45, PALE], ...[0.9, 1.8, 2.75].flatMap((y) => [['C', 0, 1.9, y, y + 0.03, 0, 0.02, 0xaaa59b], ['C', 3.7, 5.4, y, y + 0.03, 0, 0.02, 0xaaa59b], ['C', 13.2, 15, y, y + 0.03, 0, 0.02, 0xaaa59b], ['C', 16.8, 18.59, y, y + 0.03, 0, 0.02, 0xaaa59b]])],
  hedges: [['C', 5.6, 9, 3, 1.5], ['C', 10.4, 13.2, 3, 1.5]],
  boards: rows.flatMap((y) => [['C', 2.3, 3.1, y + 0.1, y + 0.55, 0.06, 'grille'], ['C', 15.7, 16.5, y + 0.1, y + 0.55, 0.06, 'grille']]),
  pictures: { grille: [80, 45, grille] },
  street: [['mulberry', 'C', 10, 12.6, 0.9]], // a pepper tree in truth, for which the game has no kind
};

const SF = 3.2, G = 3.3, sides = [0, 1, 2, 3, 4].map((k) => G + SF * k);
const SLATS = { rail: 'bars', iron: 0xe9e8e3, cloth: BLUE, stripes: false };
const south = {
  name: 'attikou-lykeiou blue', at: AT, seed: 8771, levels: 7, gf: G, fh: SF, back: 1, first: 1, paint: PALE, slab: [0.3, 0xe9e8e3],
  ring: [[52.4, 12.0, 2], [50.3, 27.4, 0], [17.2, 23.0, 1], [19.3, 7.5, 1]],
  frames: { W: { wall: 2 }, K: { wall: 3 } },
  flats: SLATS,
  storeys: { 2: [[4.1, 'blind'], [15.3, 'flats'], [15.64, 'blind']], 3: [[7.8, 'blind'], [12.4, 'flats', { cloth: false }], [17.4, 'blind'], [23.6, 'flats', { cloth: false }], [33.4, 'blind']] },
  plain: [['W', 0, null, -0.8, G, 0, 0xd8d7d1], ['K', 0, null, -0.8, G, 0, PALE]],
  panes: [
    ...sides.flatMap((y) => [['K', 26.8, 29, y, y + SF - 0.05, 0.04, WINDOW, 0, 1, 1], ['K', 30.4, 32.6, y, y + SF - 0.05, 0.04, WINDOW, 0, 1, 1], ['K', 12.8, 17, y, y + SF - 0.05, 0.04, WINDOW, 0, 2, 1], ['K', 5, 7.2, y, y + SF - 0.05, 0.04, WINDOW, 0, 1, 1]]),
    ...[5, 13, 15.2, 19, 26.8, 30.4].map((u) => ['K', u, u + 2.2, 0, 3.2, 0.04, WINDOW, 0, 1, 0]), ['W', 6, 14.6, 0.1, 2.7, 0.04, BIG, SMALL, 4],
  ],
  boxes: [['W', 15.3, 15.6, -0.8, 19.3, 0, 1.3, 0xe9e8e3]],
  hedges: [['W', 0.8, 15, 3.2, 1.3]],
  boards: [['W', 2.1, 3.4, G, 18.9, 0.05, 'pierced'], ['K', 24.2, 25, G, 18.9, 0.05, 'pierced'], ['W', 0.3, 0.95, 3.1, 3.5, 0.05, 'plate']],
  pictures: { pierced: [65, 390, pierced], plate: [84, 52, nameplate] },
  street: [
    ...[4.5, -1.5, -7, -12, -17, -24, -30].map((u) => ['clear', 'W', u, 26.2, 2.9, 'tree']), ...[-32, -27, -21, -15, 5, 11].map((u) => ['clear', 'W', u, 17, 3, 'tree']),
    ...[[4.5, 1], [-1.5, 1], [-7, 1.05], [-12, 0.85], [-17, 0.6], [-24, 0.8], [-30, 0.8]].map(([u, k]) => ['orange', 'W', u, 26.2, k]),
    ...[-32, -26, -20.5, -15, 5, 11].map((u) => ['orange', 'W', u, 16.6, 1]),
    ['bush', 'W', 1.2, 2.2, 0.6], ['bush', 'W', 3.6, 2.6, 1.3], ['bush', 'W', 12, 5, 1.2], ['bollard', 'W', -10.5, 16.8], ['bollard', 'W', -12, 16.8],
  ],
};
const next = {
  name: 'attikou-lykeiou blue 2', at: AT, seed: 8772, levels: 7, gf: G, fh: SF, back: 1, first: 1, paint: PALE, slab: [0.3, 0xe9e8e3],
  ring: [[50.3, 27.4, 2], [48.7, 39.4, 0], [15.6, 35.0, 1], [17.2, 23.0, 0]],
  frames: { W: { wall: 2 } }, flats: SLATS,
  storeys: { 2: [[11.8, 'flats'], [12.1, 'blind']] },
  plain: [['W', 0, null, -0.8, G, 0, 0xd8d7d1]],
  panes: [['W', 0.8, 8.4, 0.1, 2.7, 0.04, BIG, SMALL, 4], ['W', 9.6, 11.4, 0.3, 2.8, 0.05, DOOR]],
  boxes: [['W', 11.8, 12.1, -0.8, 19.3, 0, 1.3, 0xe9e8e3], ['W', 9, 12, -0.4, 0.1, 0, 1.2, 0xd9d9d6], ['W', 9, 12, -0.4, 0.25, 0, 0.8, 0xd9d9d6]],
  hedges: [['W', 0.3, 8.6, 3.2, 1.3]], boards: [], pictures: {},
  street: [['clear', 'W', 3.5, 17, 3, 'tree'], ['clear', 'W', 9, 17, 3, 'tree'], ['orange', 'W', 3.5, 16.6, 1], ['orange', 'W', 9, 16.6, 1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '20_27': { 29811: corner, 29782: loggia, 8771: south, 8772: next }, '19_27': {} };
