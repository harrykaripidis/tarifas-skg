// Κυδαντιδών, the apricot flats on open parking bays. Measured on Mapillary 147326444537361, 1008993293311452, 538194754624432 and 561910091629948 (February 2022).
// The photographs were taken further from the wall than the map says, so widths come from the height of a storey and not from the map.
import { BIG, DOOR, OFFICE, WINDOW, ground } from './draw.js';

const AT = [-2098, 541], GF = 2.9, FH = 2.95;
const APRICOT = 0xf2dcb2, BAND = 0xe9dcc4, IRON = 0x69727a, CLOTH = 0xdfdcd3, LEAF = 0x4c6b35, LEAF2 = 0x6a8442, DARK = 0x6a6152;
const floors = [1, 2, 3, 4, 5], at = (k) => GF + FH * (k - 1);

// The game's own balconies are straight; these have cut corners, so every facet is a frame of its own.
// [name, frame it is measured in, its outline from the left wall end to the right one]
const L = 14.45;
const SHAPES = [
  ['l', 'M', [[0.15, 0], [0.15, 1.2], [2.8, 1.2], [3.9, 0.45], [3.9, 0]]],
  ['c', 'M', [[7.7, 0], [7.7, 0.6], [8.6, 1.3], [13.6, 1.3], [L + 1.3, -0.85], [L + 1.3, -9.6], [L + 0.6, -10.4], [L, -10.4]]],
  ['b', 'S', [[11, 0], [11, 1.5], [15.2, 1.5], [15.9, 0.9], [15.9, 0]]],
  ['s', 'S', [[17.05, 0], [17.05, 0.6], [18.1, 1.2], [19.6, 1.2], [19.6, 0]]],
];
const wallOf = { M: 6, S: 5 }, frames = {}, bands = [], irons = [], soffits = [];
for (const [name, on, line] of SHAPES) {
  line.slice(1).forEach((to, i) => {
    const from = line[i], id = name + i, long = Math.hypot(to[0] - from[0], to[1] - from[1]);
    frames[id] = { wall: wallOf[on], from, to };
    for (const k of floors) bands.push([id, 0, long, at(k) - 0.2, at(k) + 0.42, -0.12, 0, BAND]), irons.push([id, 0.02, long - 0.02, at(k) + 0.42, 0.68, -0.06, 'bars', IRON]);
  });
  const flat = name === 'c' ? [...line, [L, 0]] : line;
  for (const k of floors) soffits.push([on, flat, at(k) - 0.18, false, 0xf0e6d2]);
}

function shutter(g, w, h) {
  ground(g, w, h, '#d8d0be'); (g.fillStyle = '#b3aa98'); for (let y = 4; y < h; y += 9) g.fillRect(0, y, w, 2);
  (g.fillStyle = '#6d675c'); for (let r = 0; r < 3; r++) for (let k = 0; k < 6; k++) g.fillRect(w * (0.3 + 0.07 * k), h * (0.4 + 0.05 * r), w * 0.045, h * 0.025);
}
function sign(g, w, h) { ground(g, w, h, '#e4dccb'); (g.fillStyle = '#3f6f9c'), g.fillRect(0, h * 0.55, w, h * 0.45); (g.strokeStyle = '#4a4a48'), (g.lineWidth = 4), g.beginPath(), g.arc(w / 2, h * 0.27, h * 0.17, 0, 7), g.stroke(); (g.fillStyle = '#dfe7ec'), g.fillRect(w * 0.15, h * 0.7, w * 0.7, 3), g.fillRect(w * 0.25, h * 0.83, w * 0.5, 3); }

// The shader keeps a margin of wall inside a WINDOW pane, so it gets the whole storey and more width than the window has.
const small = (f, mid, k) => [f, mid - 0.95, mid + 0.95, at(k) + 0.02, at(k) + FH - 0.02, 0.04, WINDOW, 0, 1, k];
const closed = (f, a, z, k) => [f, a, z, at(k) + 0.02, at(k) + 2.35, 0.05, 'kydantidon-h2 closed'];
function rolled(g, w, h) { ground(g, w, h, '#efeadd'); (g.fillStyle = '#d3ccbc'), g.fillRect(w * 0.06, h * 0.12, w * 0.88, h * 0.88); (g.fillStyle = '#aaa393'); for (let y = h * 0.14; y < h; y += 6) g.fillRect(w * 0.06, y, w * 0.88, 1.5); }
// Residents park under the house by day and night; the game puts no cars there, so they are painted on the back wall.
function bay(g, w, h) {
  ground(g, w, h, '#2e2a25'); const m = w / 15.5;
  for (const [u, col, dark] of [[1.2, '#d9dad8', '#8f9294'], [3.5, '#9aa0a5', '#63686d'], [7.4, '#4b5560', '#2f363d']]) {
    const x = u * m, b = 1.8 * m, y = (t) => h - ((t + 0.1) / 2.7) * h;
    (g.fillStyle = col), g.beginPath(), g.moveTo(x, y(0.25)), g.lineTo(x, y(0.95)), g.lineTo(x + b * 0.16, y(1.5)), g.lineTo(x + b * 0.84, y(1.5)), g.lineTo(x + b, y(0.95)), g.lineTo(x + b, y(0.25)), g.fill();
    (g.fillStyle = '#1b2025'), g.beginPath(), g.moveTo(x + b * 0.1, y(0.98)), g.lineTo(x + b * 0.2, y(1.42)), g.lineTo(x + b * 0.8, y(1.42)), g.lineTo(x + b * 0.9, y(0.98)), g.fill();
    (g.fillStyle = dark), g.fillRect(x + b * 0.25, y(0.7), b * 0.5, m * 0.2), (g.fillStyle = '#eef0ec'), g.fillRect(x + b * 0.04, y(0.8), b * 0.16, m * 0.14), g.fillRect(x + b * 0.8, y(0.8), b * 0.16, m * 0.14);
    (g.fillStyle = '#121212'), g.fillRect(x + b * 0.05, y(0.25), b * 0.16, m * 0.28), g.fillRect(x + b * 0.79, y(0.25), b * 0.16, m * 0.28);
  }
}
// One cylinder looks like a drum: three of different widths pass for a potted shrub.
const shrub = (f, u, o, k, r, tall, col) => [[0, 0.7, 0.45, 0.35], [0.12, 1, 0.75, 0.3], [-0.1, 0.55, 1, 0.6]].map(([du, wide, top, low]) => [f, u + du, o - 0.1 * wide, r * wide * 0.85, at(k) + 0.4 + (tall - 0.4) * (low - 0.35), at(k) + 0.4 + (tall - 0.4) * top, col, -180, 180]);
const house = {
  name: 'kydantidon-h2 apricot', at: AT, seed: 331, levels: 7, gf: GF, fh: FH, back: 1, first: 1, sun: true, paint: APRICOT, slab: [0.22, BAND],
  flats: { rail: 'bars', iron: IRON, cloth: CLOTH, stripes: false },
  ring: [[0.4, -18.3, 2], [4.6, -16.4, 2], [9.1, -26.5, 2], [5.2, -28.2, 2], [6.8, -31.7, 0], [19.7, -26, 1], [6.8, 2.8, 1], [-6.4, -3, 0]],
  frames: {
    M: { wall: 6 }, S: { wall: 5 }, ...frames,
    A: { wall: 5, from: [0.4, -3.2], to: [15.9, -3.2] }, Al: { wall: 5, from: [0.4, 0], to: [0.4, -3.2] }, Ar: { wall: 5, from: [15.9, -3.2], to: [15.9, 0] },
    B: { wall: 5, from: [17.1, -3.2], to: [19.7, -3.2] }, Bl: { wall: 5, from: [17.1, 0], to: [17.1, -3.2] }, Br: { wall: 5, from: [19.7, -3.2], to: [19.7, 0] },
    C: { wall: 6, from: [7.9, -3], to: [10.3, -3] }, Cl: { wall: 6, from: [7.9, 0], to: [7.9, -3] }, Cr: { wall: 6, from: [10.3, -3], to: [10.3, 0] },
  },
  storeys: { 6: [[L, 'blind']], 5: [[20, 'blind'], [25.6, 'flats'], [31.6, 'flats']] },
  plain: [
    ['M', 0, 7.9, -0.8, GF, 0, APRICOT], ['M', 10.3, null, -0.8, GF, 0, APRICOT],
    ['S', 0, 0.4, -0.8, GF, 0, APRICOT], ['S', 15.9, 17.1, -0.8, GF, 0, APRICOT], ['S', 19.7, null, -0.8, GF, 0, APRICOT],
    ...['A', 'Al', 'Ar', 'B', 'Bl', 'Br', 'C', 'Cl', 'Cr'].map((f) => [f, 0, null, -0.8, GF, 0, DARK]),
  ],
  panes: [
    ['M', 3.2, 4.5, 0, 2.3, 0.05, DOOR],
    ...floors.flatMap((k) => [small('M', 5.2, k), small('M', 6.85, k), small('S', 15.05, k), ['S', 11.7, 14.1, at(k) + 0.05, at(k) + 2.3, 0.05, BIG, OFFICE, 2, k], ['S', 1.6, 3.8, at(k) + 0.05, at(k) + 2.3, 0.05, BIG, OFFICE, 2, k], ['S', 17.8, 18.8, at(k) + 0.05, at(k) + 2.3, 0.05, BIG, OFFICE, 1, k]]),
  ],
  boxes: [
    ...bands,
    ['S', 5.7, 6.2, -0.8, GF, -0.6, 0, APRICOT], ['S', 11.5, 12.1, -0.8, GF, -0.6, 0, APRICOT],
    ['S', 0.4, 15.9, 2.55, GF, -0.35, 0, APRICOT], ['S', 17.1, 19.7, 2.55, GF, -0.35, 0, APRICOT], ['M', 7.9, 10.3, 2.55, GF, -0.35, 0, APRICOT],
    ['M', 10.6, 13.4, -0.3, 0.45, 0.25, 1, 0xddd2bd],
  ],
  rails: irons,
  floors: [...soffits, ['S', [[0.4, 0], [15.9, 0], [15.9, -3.2], [0.4, -3.2]], GF - 0.02, false, 0x9a8f7c], ['S', [[17.1, 0], [19.7, 0], [19.7, -3.2], [17.1, -3.2]], GF - 0.02, false, 0x9a8f7c], ['M', [[7.9, 0], [10.3, 0], [10.3, -3], [7.9, -3]], GF - 0.02, false, 0x9a8f7c]],
  cloths: [
    ['M', 8.8, 13.3, at(2) + 2.6, 1.5, 1.8, CLOTH], ['S', 1.2, 5, at(2) + 2.6, 1.5, 1.8, CLOTH], ['S', 5.2, 9.4, at(2) + 2.6, 1.5, 1.8, CLOTH], ['S', 11.2, 15, at(2) + 2.6, 1.5, 1.8, CLOTH],
    ['M', 8.8, 13.3, at(4) + 2.6, 1.5, 1.8, CLOTH], ['S', 1.2, 9.4, at(3) + 2.6, 1.5, 1.8, CLOTH], ['S', 11.2, 15, at(4) + 2.6, 1.5, 1.8, CLOTH], ['M', 0.4, 2.8, at(3) + 2.6, 1.5, 1.8, CLOTH], ['M', 0.4, 2.8, at(5) + 2.6, 1.5, 1.8, CLOTH],
  ],
  rounds: [
    shrub('M', 13.3, 0.95, 2, 0.4, 2.1, LEAF), shrub('M', 12.7, 1, 2, 0.3, 1.5, LEAF2), shrub('S', 9.2, 0.95, 2, 0.35, 1.7, LEAF2), shrub('M', 2.7, 0.8, 2, 0.35, 1.7, LEAF2), shrub('M', 2.1, 0.9, 2, 0.3, 1.3, LEAF),
    shrub('S', 11.5, 1.1, 1, 0.38, 1.6, LEAF), shrub('S', 1, 0.9, 3, 0.35, 1.5, LEAF), shrub('S', 9, 0.9, 4, 0.4, 1.8, LEAF), shrub('M', 13, 0.9, 4, 0.4, 1.7, LEAF), shrub('M', 9.2, 0.9, 5, 0.4, 1.6, LEAF2), shrub('M', 13.2, 0.9, 5, 0.45, 2, LEAF2), shrub('S', 18.4, 0.8, 3, 0.35, 1.5, LEAF),
  ].flat(),
  boards: [...floors.flatMap((k) => [closed('M', 0.9, 2.3, k), closed('M', 8.7, 10.6, k), closed('M', 11.6, 13.2, k), closed('S', 5.2, 6.1, k), closed('S', 7.3, 9.4, k)]), ['A', 0, 15.5, -0.1, 2.6, 0.04, 'kydantidon-h2 bay'], ['M', 0.35, 2.95, 0, 2.5, 0.05, 'kydantidon-h2 shutter'], ['S', 11.55, 12.05, 1.3, 2.2, 0.03, 'kydantidon-h2 sign']],
  pictures: { 'kydantidon-h2 closed': [120, 150, rolled], 'kydantidon-h2 bay': [690, 120, bay], 'kydantidon-h2 shutter': [286, 275, shutter], 'kydantidon-h2 sign': [60, 108, sign] },
  street: [['clear', 'M', 4, 1.4, 4, 'stuff'], ['clear', 'S', 5, 1.4, 5, 'stuff'], ['clear', 'S', 13, 1.4, 4, 'stuff'], ['clear', 'S', 5, 1.4, 5, 'fence'], ['fan', 'M', 5.9, 0.8, 0.7], ['bush', 'M', 11.4, 0.62, 0.5], ['bush', 'S', 16.5, 0.6, 0.6], ['planter', 'S', 12.6, 0.8]],
};

export const PORTRAITS = { '9_29': { 331: house } };
