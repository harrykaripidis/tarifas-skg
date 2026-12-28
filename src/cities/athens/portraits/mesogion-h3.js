// Μεσογείων, the Ministry of Environment and Energy. Mapillary 1341175746402973, 1619216885097124, 1864703877046284, 3118901885045283, 700142951006308 and 951074282263633 (January 2022).
// The map has tower and forebuildings as one block of one height. The ring here is the tower alone, 7.3 m behind the building line; the low stone wings stand before it on frames of their own.
import { BIG, OFFICE, ground, plate } from './draw.js';

const AT = [3189, -1764];
const PALE = 0xe0dacb, SAND = 0xb8a98d, GREEN = 0x5f6f5b, DARK = 0x3a423e;
const GF = 4.7, FH = 3.1, TOP = 26.4, LOW = 5.2, HIGH = 6.3;

/** Slabs of stone with open joints. */
const slabs = (col, joint, across, down) => (g, w, h) => {
  ground(g, w, h, col);
  for (let j = 0; j < down; j++) for (let i = 0; i < across; i++) (g.fillStyle = (i * 7 + j * 5) % 3 ? 'rgba(255,250,235,.05)' : 'rgba(70,55,35,.05)'), g.fillRect((w * i) / across, (h * j) / down, w / across, h / down);
  g.fillStyle = joint;
  for (let i = 0; i < across; i++) g.fillRect((w * i) / across, 0, 1.5, h);
  for (let j = 0; j < down; j++) g.fillRect(0, (h * j) / down, w, 1.5);
};
const shutter = (g, w, h) => { ground(g, w, h, '#5b5a50'); g.fillStyle = '#3f3f38'; for (let y = 2; y < h; y += 6) g.fillRect(0, y, w, 2); };

const storey = (k) => GF + FH * (k - 1);
const bays = [[6.9, 9.8], [14, 16.9], [20.9, 23.8], [41.5, 44.3], [48.5, 51.2]];
const slits = [11, 12.5, 17.8, 19.3, 26.7, 28.1, 33.9, 35.3, 36.8, 45.3, 46.8];
const rows = [1, 2, 3, 4, 5, 6, 7];
const slit = (front, u, k) => [front, u, u + 0.7, storey(k) + 0.85, storey(k) + 2.25, 0.05, BIG, OFFICE, 1, k];

const ministry = {
  name: 'mesogion-h3 ministry', at: AT, seed: 30897, levels: 8, gf: GF, fh: FH, back: 0, first: 9, style: 2, paint: PALE, slab: [0.2, PALE],
  // The long sides are parted in three: nothing may be further than 20 m from a point of the ring.
  ring: [[-18.71, -25.55, 1], [-4.44, -36.02, 1], [6.05, -21.72, 1], [16.55, -7.43, 1], [27.04, 6.87, 1], [12.77, 17.34, 1], [2.28, 3.04, 1], [-8.22, -11.25, 1]],
  frames: {
    N: { wall: 0 }, B: { wall: 1, from: [-35.47, 0], to: [17.73, 0] }, S: { wall: 4 }, F: { wall: 7, from: [0, 0], to: [53.2, 0] },
    L: { wall: 7, from: [-12, 7.3], to: [18.76, 7.3] }, LS: { wall: 7, from: [18.76, 7.3], to: [18.7, 0] }, LE: { wall: 7, from: [-12, -17.7], to: [-12, 7.3] }, LB: { wall: 7, from: [0, -17.7], to: [-12, -17.7] },
    R: { wall: 7, from: [31.6, 0], to: [31.7, 4.9] }, Q: { wall: 7, from: [31.7, 4.9], to: [34.3, 7.2] }, E: { wall: 7, from: [34.3, 7.2], to: [38.07, 3.5] }, M: { wall: 7, from: [38.07, 3.5], to: [41.96, 6.96] },
    G: { wall: 7, from: [41.96, 6.96], to: [58.4, 6.73] }, GE: { wall: 7, from: [58.4, 6.73], to: [58.1, -9.6] }, GB: { wall: 7, from: [58.1, -9.6], to: [53.2, -9.6] },
  },
  storeys: { 0: [[17.7, 'blind']], 4: [[17.7, 'blind']], 5: [[17.73, 'blind']], 6: [[17.73, 'blind']], 7: [[17.73, 'blind']] },
  plain: [
    ...['N', 'B', 'S', 'F'].map((f) => [f, 0, null, -0.8, GF, 0, PALE]),
    ...['L', 'LS', 'LE', 'LB'].map((f) => [f, 0, null, -0.8, LOW, 0, SAND]),
    ...['R', 'Q', 'E', 'M', 'G', 'GE', 'GB'].map((f) => [f, 0, null, -0.8, HIGH, 0, SAND]),
  ],
  floors: [
    ['F', [[-12, 7.3], [18.76, 7.3], [18.7, 0], [0, 0], [0, -17.7], [-12, -17.7]], LOW - 0.02, true, 0x8f8a7e],
    ['F', [[31.6, 0], [31.7, 4.9], [34.3, 7.2], [38.07, 3.5], [41.96, 6.96], [58.4, 6.73], [58.1, -9.6], [53.2, -9.6], [53.2, 0]], HIGH - 0.02, true, 0x8f8a7e],
  ],
  panes: [
    ...bays.flatMap(([a, z]) => [1, 2, 3, 4, 5, 6].map((k) => ['F', a + 0.12, z - 0.12, storey(k) + 0.75, storey(k) + 2.75, 0.07, BIG, OFFICE, 2, k])),
    ['F', 21.02, 23.68, 0.6, 3.9, 0.07, BIG, OFFICE, 2, 1],
    ...slits.flatMap((u) => rows.filter((k) => k < 7 || (u > 26 && u < 40)).map((k) => slit('F', u, k))),
    ...[5.2, 24.7, 29.7, 40.2].map((u) => ['F', u, u + 0.6, 1.5, 25.4, 0.05, BIG, OFFICE, 1, 1]),
    ...rows.flatMap((k) => [['F', 0.1, 2.6, storey(k) + 0.15, storey(k) + 2.95, 0.07, BIG, OFFICE, 2, k], ['N', 15.1, 17.6, storey(k) + 0.15, storey(k) + 2.95, 0.07, BIG, OFFICE, 2, k], slit('F', 3.7, k)]),
    ['F', 6.1, 24.5, storey(7) + 1.2, storey(7) + 2.1, 0.05, BIG, OFFICE, 16, 7], ['F', 41.1, 50.2, storey(7) + 1.2, storey(7) + 2.1, 0.05, BIG, OFFICE, 8, 7],
    ...[2, 3, 4, 5, 6].flatMap((k) => [5, 6.5, 11, 12.5].flatMap((u) => [slit('N', u, k), slit('S', u, k)])),
    ...[[2.1, 5.3, 3], [9.35, 12.5, 3]].flatMap(([a, z, n]) => [['G', a, z, 2.75, 4.6, 0.07, BIG, OFFICE, n, 1], ['G', a, z, 0.5, 2.2, 0.07, BIG, OFFICE, n, 1]]),
    ...[0.55, 6.1, 7.75, 13.55].flatMap((u) => [['G', u, u + 0.75, 2.75, 4.6, 0.06, BIG, OFFICE, 1, 1], ['G', u, u + 0.75, 0.6, 2.1, 0.06, BIG, OFFICE, 1, 1]]),
    ['E', 1.1, 5.2, 0, 3.9, 0.06, BIG, OFFICE, 4, 1],
    ['R', 1.5, 2.1, 0.3, 3.8, 0.06, BIG, OFFICE, 1, 1], ['R', 3, 3.6, 0.3, 3.8, 0.06, BIG, OFFICE, 1, 1],
    ['LS', 3.2, 5.8, 0.3, 3, 0.06, BIG, OFFICE, 2, 1], ['L', 18.4, 20.6, 0.7, 2.7, 0.06, BIG, OFFICE, 2, 1], ['L', 27.3, 28.4, 0.7, 2.7, 0.06, BIG, OFFICE, 1, 1],
  ],
  boxes: [
    ...bays.map(([a, z]) => ['F', a, z, storey(1) + 0.4, storey(6) + 2.85, 0, 0.04, GREEN]), ['F', 20.9, 23.8, 0.4, storey(1) + 0.4, 0, 0.04, GREEN],
    ['F', 0, 2.7, GF, 25.4, 0, 0.04, DARK], ['N', 15, 17.7, GF, 25.4, 0, 0.04, DARK],
    ['F', 0, 53.2, TOP, 27.2, -0.3, 0, PALE], ['N', 0, 17.7, TOP, 27.19, -0.3, 0, PALE], ['S', 0, 17.7, TOP, 27.19, -0.3, 0, PALE], ['B', 0, 53.2, TOP, 27.2, -0.3, 0, PALE],
    ['G', 2.05, 5.35, 2.2, 2.75, 0, 0.09, GREEN], ['G', 9.3, 12.55, 2.2, 2.75, 0, 0.09, GREEN],
    ['G', 0.08, 0.26, -0.4, 4.7, 0, 0.18, 0xc9c5b8], ['G', 0, 0.45, 4.7, 5.3, 0, 0.35, 0xc9c5b8],
    ['F', 34.6, 42.4, 4.75, 4.95, 3, 8.4, DARK], ['F', 34.4, 42.6, 4.95, 5.2, 8.2, 8.5, 0x59645e],
    ['E', 1.1, 5.2, 2.45, 2.65, 0, 0.12, DARK],
    ['F', -12, 33, -0.8, 0.65, 9.3, 9.55, 0xc4b89c],
  ],
  rounds: [['E', 3.1, 0.3, 1.1, 0, 2.45, 0, -90, 90, BIG, 6, OFFICE, 1]],
  // The map has hardly any pavement here, and trees and bushes of the street list find no room on it.
  hedges: [['G', 2.2, 3.6, 0.5, 1.9], ['G', 4, 5.2, 0.5, 1], ['G', 6.9, 7.7, 0.5, 2.6], ['G', 8.6, 11.8, 0.5, 1.1], ['G', 13.5, 14.3, 0.5, 2.7], ['G', 14.8, 16.2, 0.5, 1.2]],
  boards: [
    ...[0, 1, 2, 3].map((k) => ['F', 13.3 * k, 13.3 * (k + 1), 0, TOP, 0.02, 'pale']), ['N', 0, 13.3, 0, TOP, 0.02, 'pale'], ['S', 2.2, 15.5, 0, TOP, 0.02, 'pale'],
    ['L', 0, 15.38, 0, LOW, 0.02, 'sand'], ['L', 15.38, 30.76, 0, LOW, 0.02, 'sand'], ['G', 0, 16.4, 0, HIGH, 0.02, 'sand'],
    ...[['LS', 7.3, LOW], ['R', 4.9, HIGH], ['Q', 3.47, HIGH], ['M', 5.2, HIGH]].map(([f, z, y]) => [f, 0, z, 0, y, 0.02, 'sandy']),
    ['LS', 1, 2.2, 0.2, 3, 0.06, 'shutter'], ['L', 9.4, 10.7, 0.8, 1.9, 0.06, 'shutter'], ['L', 12.6, 14.2, 0.8, 1.9, 0.06, 'shutter'],
    ['M', 0.7, 3.7, 1.05, 1.85, 0.1, 'plaque'],
  ],
  pictures: {
    pale: [320, 634, slabs('#e0dacb', 'rgba(120,110,92,.4)', 11, 26)], sand: [620, 236, slabs('#b8a98d', 'rgba(82,68,46,.6)', 12, 5)], sandy: [220, 230, slabs('#b8a98d', 'rgba(82,68,46,.6)', 4, 5)],
    shutter: [60, 100, shutter],
    plaque: plate(384, 102, '#2f3330', [['ΥΠΟΥΡΓΕΙΟ', 0.32, 'plain', 28, '#c9c8bf'], ['ΠΕΡΙΒΑΛΛΟΝΤΟΣ & ΕΝΕΡΓΕΙΑΣ', 0.68, 'plain', 24, '#c9c8bf']]),
  },
  street: [
    ['clear', 'L', 6.8, 1.3, 2, 'tree'], ['clear', 'L', 23.8, 1.7, 2, 'tree'], ['clear', 'L', -1.6, 1.1, 2, 'tree'], ['clear', 'F', 37.2, 9.6, 2.5, 'tree'], ['clear', 'F', 28.7, 9.4, 2, 'tree'], ['clear', 'M', 3.6, 5.1, 2, 'tree'],
    ...[0.6, 4.7, 10, 16, 22.4, 27.2, 32.2, 37.2, 42.6, 47.5, 52.4].map((u, k) => ['mulberry', 'F', u, 11.1, [0.8, 0.9, 0.75][k % 3]]),
    ['pine', 'F', 3.6, 8.5, 0.8], ['cypress', 'F', 13.4, 8.4, 0.8], ['cypress', 'F', 20.3, 8.2, 0.8], ['cypress', 'F', 21.8, 5, 0.6],
    ['bush', 'F', 28.2, 4.4, 3.2], ['bush', 'F', 25.2, 5.5, 1], ['bush', 'F', 31, 7.6, 1.2], ['bush', 'F', 10, 8.4, 1.3], ['bush', 'F', 7, 8.4, 1], ['bush', 'F', -4, 8.4, 1.3], ['bush', 'F', 17, 8.4, 1],
  ],
};

export const PORTRAITS = { '30_19': { 30897: ministry } };
