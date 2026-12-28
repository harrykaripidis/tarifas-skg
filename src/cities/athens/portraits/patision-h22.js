// Μαράσλειο on Πατησίων, behind its gate. Measured on Mapillary 662553685206143 (June 2023) and 490203216062278 (August 2022); the back on 1369381076814017, 468778381408483 and 483315593288536 (February 2022).
// The camera of the first stands 3 m off by its own numbers: the gate is set on the axis of the middle front, as the picture has it. The ground of the game is flat, so the whole climb is in the stairs.
import { ground, says } from './draw.js';

const AT = [-204, -2067];
const CREAM = 0xf0e3b4, WHITE = 0xe9e6da, STONE = 0x75624f, IRON = 0x141a18, GATE = 0x233a31, MARBLE = 0xcfc9bb, STEP = 0xb5afa3, TERRA = 0xa8502f, GREEN = 0x55663a, PATINA = 0x8fae9f;
const FLOOR = 4.4, FENCE = 36.4, MID = 8.3;

const grid = (g, w, h) => { ground(g, w, h, '#262a2e'); (g.fillStyle = '#dcdad0'); for (let k = 0; k <= 4; k++) g.fillRect((w * k) / 4 - 2.5, 0, 5, h); for (const y of [0, 0.3, 1]) g.fillRect(0, h * y - 3, w, 6); };
const sash = (g, w, h) => { ground(g, w, h, '#23262a'), (g.fillStyle = '#4a3d33'), g.fillRect(0, 0, w, h * 0.3); (g.fillStyle = '#3a2f28'); for (let y = 4; y < h * 0.3; y += 7) g.fillRect(0, y, w, 2); (g.fillStyle = '#d5d0c0'); for (const x of [0, 0.5, 1]) g.fillRect(w * x - 3, h * 0.3, 6, h * 0.7); for (const y of [0.62, 1]) g.fillRect(0, h * y - 3, w, 6); };
const door = (g, w, h) => {
  ground(g, w, h, '#3a1f18'), (g.fillStyle = '#17120f'), g.fillRect(w * 0.08, h * 0.32, w * 0.84, h * 0.68), (g.fillStyle = '#54392a'), g.fillRect(w * 0.08, h * 0.05, w * 0.84, h * 0.17);
  (g.fillStyle = '#8a5a2c'), g.fillRect(0, h * 0.24, w, h * 0.035), (g.fillStyle = '#4a2a20'), g.fillRect(w * 0.08, h * 0.32, w * 0.16, h * 0.68), g.fillRect(w * 0.76, h * 0.32, w * 0.16, h * 0.68);
};
const title = (g, w, h) => { ground(g, w, h, '#e9e6da'), says(g, 'ΜΑΡΑΣΛΕΙΟ ΜΕΓΑΡΟΝ', w / 2, h * 0.54, w * 0.94, 'plain', h * 0.62, '#6f7274'); };
// Only the shape of the notice can be made out: two blocks of small blue lines and a dark head between them.
const notice = (g, w, h) => {
  ground(g, w, h, '#e4e6e4'), (g.fillStyle = '#5f7486');
  for (const [x, a] of [[0.24, 0.2], [0.56, 0.22]]) for (let k = 0; k < 3; k++) g.fillRect(w * (x + 0.012 * k), h * (0.2 + 0.24 * k), w * (a - 0.024 * k), h * 0.11);
  (g.fillStyle = '#33383c'), g.fillRect(w * 0.47, h * 0.08, w * 0.06, h * 0.84), (g.fillStyle = '#a9a8a2'), g.beginPath(), g.ellipse(w * 0.5, h * 0.45, w * 0.017, h * 0.26, 0, 0, 7), g.fill();
};

const ROWS = [[3.5, 5.2], [6.5, 9.4], [10.9, 13.5], [15.2, 17.3]];
const windows = (f, mids, wide, rows = ROWS) => mids.flatMap((u) => rows.map(([a, z]) => [f, u - wide / 2, u + wide / 2, a, z, 0.06, 'sash']));
const frames = (f, mids, wide, rows = ROWS) => mids.flatMap((u) => rows.map(([a, z]) => [f, u - wide / 2 - 0.16, u + wide / 2 + 0.16, a - 0.18, z + 0.16, 0, 0.03, WHITE]));
const ledges = (f, long) => [[f, 0, long, 5.7, 5.95, 0, 0.14, WHITE], [f, 0, long, 14.15, 14.5, 0, 0.4, PATINA], [f, 0, long, 18.1, 18.55, 0, 0.5, WHITE]];
const pilasters = (f, mids) => mids.map((u) => [f, u - 0.5, u + 0.5, 5.95, 14.15, 0, 0.16, WHITE]);

/** The four street and court fronts of the two wings: [frame, length, middles of the windows, of the pilasters] */
const WINGS = [
  ['N', 13.1, [4.3, 7.8, 11], [6.05, 9.6]], ['NC', 11.03, [1.6, 4.9, 8.2], [3.25, 6.55]], ['NL', 24.07, [2, 5.3, 8.6, 11.9, 15.2, 18.5, 21.8], []],
  ['S', 11.3, [2.1, 5.3, 8.8], [3.55, 7.05]], ['SC', 10.92, [2.7, 6, 9.3], [4.35, 7.65]], ['SL', 23.31, [1.7, 5, 8.3, 11.6, 14.9, 18.2, 21.4], []],
];
const DOORS = [MID - 3.45, MID, MID + 3.45];
const PIERS = [3.45, 6.07, 10.53, 13.15];
const EAST = [[5.2, 7.2], [8.8, 13.2]], BACK = [[7.2, 10], [13, 14.6]];

const school = {
  name: 'patision-h22 marasleio', at: AT, seed: 10471, style: 5, levels: 4, gf: 5.9, fh: 4.2, back: 0, first: 9, paint: CREAM, slab: [0.2, WHITE],
  ring: [[-29.8, -21.9, 0], [-18.9, -20.1, 2], [-19.2, -19, 2], [-4.2, -16, 2], [-3.4, -19.8, 2], [-7.3, -20.2, 2], [-6.1, -26.8, 2], [-16.1, -28, 0], [-14.9, -35, 0], [-12, -49.8, 1], [23.6, -42.1, 0], [22.3, -34.1, 2], [19.7, -20.8, 2], [11.9, -22.2, 1], [10.8, -13.6, 2],
    [18.3, -12.3, 2], [29.9, -9.8, 1], [27.5, 2.4, 2], [8.7, -1.3, 1], [8.1, 1.7, 2], [31, 6.2, 1], [28.1, 21.1, 2], [5.4, 16.6, 1], [4.5, 21.3, 2], [22.4, 24.8, 1], [20.6, 33.8, 2], [-4, 28.9, 2], [-4.2, 30, 2], [-11.6, 28.6, 2], [-11.3, 26.9, 2],
    [-27.1, 23.8, 2], [-27.3, 25, 2], [-37.8, 23, 1], [-35.6, 11.9, 2], [-24.8, 14, 2], [-25, 14.7, 2], [-2.1, 19.2, 2], [-1.1, 14.4, 2], [-2.8, 14.1, 2], [0.4, -2.2, 2], [2, -1.9, 2], [2.3, -3.3, 2], [-21.4, -7.9, 2], [-21.6, -7, 2], [-32.4, -9.1, 1]],
  frames: {
    M: { wall: 38 }, N: { wall: 44 }, NC: { wall: 43 }, NL: { wall: 41 }, S: { wall: 32 }, SC: { wall: 33 }, SL: { wall: 35 }, R: { wall: 36 }, E: { wall: 20 }, B: { wall: 16 },
    G: { wall: 38, from: [-13.5, FENCE], to: [32.1, FENCE] }, F: { wall: 20, from: [0, 4.8], to: [30.7, 4.8] },
    L1: { wall: 38, from: [3.95, FENCE], to: [3.95, FENCE - 1.6] }, L2: { wall: 38, from: [6.6, FENCE], to: [6.6, FENCE - 1.75] }, L3: { wall: 38, from: [10, FENCE], to: [10, FENCE - 1.75] }, L4: { wall: 38, from: [12.65, FENCE], to: [12.65, FENCE - 1.6] },
    HL: { wall: 38, from: [2.6, 34], to: [2.6, 22] }, HR: { wall: 38, from: [14, 34], to: [14, 22] },
  },
  storeys: { 38: [[16.62, 'blind']], 44: [[13.11, 'blind']], 43: [[11.03, 'blind']], 41: [[24.07, 'blind']], 32: [[11.3, 'blind']], 33: [[10.92, 'blind']], 35: [[23.31, 'blind']], 36: [[4.9, 'blind']], 20: [[15.21, 'blind']], 16: [[12.44, 'blind']] },
  worn: 0.2,
  plain: ['M', 'N', 'NC', 'NL', 'S', 'SC', 'SL', 'R', 'E', 'B'].map((f) => [f, 0, null, -0.8, 5.9, 0, CREAM]),
  boxes: [
    ...WINGS.flatMap(([f, long, mids, between]) => [...frames(f, mids, 1.6), ...ledges(f, long), ...pilasters(f, between)]),
    ...frames('R', [1.5, 3.1], 1.05, ROWS.slice(1)), ['R', 0, 4.9, 18.1, 18.55, 0, 0.4, WHITE],
    ...frames('E', [3.9, 6.2, 8.4], 1.4, EAST), ['E', 0, 15.21, 4.1, 4.35, 0, 0.14, WHITE], ['E', 0, 15.21, 16, 16.5, 0, 0.6, WHITE],
    ...frames('B', [4.1, 6.3], 1.4, BACK), ['B', 0, 12.44, 12.1, 12.5, 0, 0.35, WHITE], ['B', 0, 12.44, 16.2, 16.6, 0, 0.45, WHITE],
    // The middle stands a storey's half above the wings.
    ['M', 0, 16.62, 18.4, 19.8, -9, 0.1, WHITE], ['M', -0.3, 16.92, 19.8, 20.3, -9.3, 0.6, WHITE], ['M', 0.8, 15.8, 20.3, 21.6, -8.5, -0.8, CREAM],
    ...DOORS.flatMap((u) => [['M', u - 1.3, u + 1.3, FLOOR, 8.6, 0, 0.12, WHITE], ['M', u - 0.9, u + 0.9, 10.65, 11.2, 0, 0.1, TERRA], ['M', u - 1.1, u + 1.1, 11.3, 11.48, 0, 0.16, WHITE], ['M', u - 1.05, u + 1.05, 15.55, 15.75, 0, 0.14, WHITE]]),
    ...[-1.5, -0.5, 0.5, 1.5].map((k) => ['M', MID + 3.45 * k - (Math.abs(k) > 1 ? 0.3 : 0.5), MID + 3.45 * k + (Math.abs(k) > 1 ? 0.3 : 0.5), 10.4, 18.4, 0, 0.22, WHITE]),
    ['M', 2.8, 13.8, 8.75, 8.95, 0, 0.3, WHITE], ['M', 2.8, 13.8, 9.95, 10.2, 0, 0.3, WHITE],
    ...Array.from({ length: 20 }, (_, k) => ['M', 3.3, 13.3, k ? 0.12 + 0.214 * k : -0.4, 0.12 + 0.214 * (k + 1), 0, 20.7 - 0.85 * k, k % 2 ? STEP : 0xbdb7ab]),
    ...[[-1.35, 3.3], [13.3, 21.3]].flatMap(([a, z]) => [['M', a, z, -0.4, 2.3, 0, 20.9, 0xdccd9d], ['M', a, z, 2.3, 4.3, 0, 11, 0xdccd9d], ['M', a + 0.3, z - 0.3, 2.3, 2.42, 11, 20.6, GREEN]]),
    ['M', 2.3, 3.3, 2.3, 3.5, 11, 12.4, MARBLE], ['M', 13.3, 14.3, 2.3, 3.5, 11, 12.4, MARBLE],
    ['M', 3, 13.6, -0.6, 0.12, 20.7, 35.6, MARBLE], ['M', 3, 13.6, -0.8, -0.1, 35.6, 36.9, MARBLE], ['M', -1.3, 3, -0.4, 0.2, 20.9, 36.2, GREEN], ['M', 13.6, 21.2, -0.4, 0.2, 20.9, 36.2, GREEN],
    ...PIERS.flatMap((u) => [['M', u - 0.45, u + 0.45, -0.8, 3.5, FENCE - 0.45, FENCE + 0.45, STONE], ['M', u - 0.54, u + 0.54, 3.5, 3.75, FENCE - 0.54, FENCE + 0.54, 0x6a5846]]),
    ...[[0, 16.5], [27.1, 45.6]].flatMap(([a, z]) => [['G', a, z, -0.8, 0.55, -0.2, 0.2, 0xcfc4a2], ['G', a, z, -0.8, -0.14, 0.2, 1.3, GREEN], ['G', a, z, -0.8, -0.08, 1.3, 1.5, 0xc9c2ae]]),
    ...['L1', 'L2', 'L3', 'L4'].map((f) => [f, 0.05, 1.55, 0.2, 0.95, -0.03, 0.03, GATE]),
    ['F', 0, 30.7, -0.4, 0.4, -0.15, 0.15, 0xbdb5a0],
  ],
  rounds: PIERS.flatMap((u) => [[0.2, 3.75, 3.85], [0.3, 3.85, 4.2], [0.19, 4.2, 4.32]].map(([r, a, z]) => ['M', u, FENCE, r, a, z, 0xf1f0ea])),
  rails: [
    ['G', 0, 16.5, 0.55, 2.7, 0, 'bars', IRON], ['G', 27.1, 45.6, 0.55, 2.7, 0, 'bars', IRON], ['F', 0, 30.7, 0.4, 2.3, 0, 'bars', IRON],
    ...['L1', 'L2', 'L3', 'L4'].map((f) => [f, 0, 1.6, 0.95, 2.3, 0, 'bars', GATE]),
  ],
  hedges: [['G', 0.3, 16, -0.9, 3], ['G', 27.6, 45.2, -0.9, 3], ['F', 0.3, 30.4, -0.9, 1.9], ['HL', 0, 12, 0, 1], ['HR', 0, 12, 0, 1]],
  boards: [
    ...WINGS.flatMap(([f, , mids]) => windows(f, mids, 1.6)), ...windows('R', [1.5, 3.1], 1.05, ROWS.slice(1)),
    ...windows('E', [3.9, 6.2, 8.4], 1.4, EAST), ...windows('B', [4.1, 6.3], 1.4, BACK),
    ...DOORS.flatMap((u) => [['M', u - 0.95, u + 0.95, FLOOR + 0.02, 8.2, 0.15, 'door'], ['M', u - 0.9, u + 0.9, 11.5, 14.7, 0.05, 'grid'], ['M', u - 0.9, u + 0.9, 15.8, 17.8, 0.05, 'grid']]),
    ['M', 4.2, 12.4, 18.65, 19.45, 0.13, 'title'], ['M', 2.9, 13.7, 9, 9.9, 0.06, 'notice'],
  ],
  pictures: { door: [150, 300, door], grid: [130, 220, grid], sash: [90, 150, sash], title: [660, 64, title], notice: [690, 58, notice] },
  street: [
    ['clear', 'G', 18.3, 4.3, 3, 'stuff'], ['plane', 'G', 24, 3.2, 0.7], ['plane', 'N', 9.2, 7, 1], ['plane', 'N', 12.8, 5.2, 0.4],
    ['plane', 'M', 0.6, 27, 0.5], ['plane', 'M', 1, 23, 0.4], ['plane', 'M', 16.5, 26, 0.5], ['bush', 'M', 2.4, 15, 1], ['bush', 'M', 14.4, 15, 1],
    ['clear', 'E', 2, 8.4, 1.5, 'tree'], ['clear', 'E', 11.5, 8.3, 1.5, 'tree'], ['mulberry', 'E', 5.4, 8.3, 0.7], ['mulberry', 'E', 11.6, 8.3, 0.7],
    ...[2, 7, 12, 19, 25].map((u) => ['orange', 'E', u, 2.8, 1.1]), ...[7, 8.6, 10.2, 13.4].map((u) => ['bollard', 'E', u, 8.8]),
  ],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_18': { 10471: school } };
