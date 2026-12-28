// The hotel block at the Syntagma end of Σταδίου. Measured on Mapillary 1196342061843499, 2418882108559032 and 1375630334004454 (December 2025) for the upper storeys,
// and on 1437104133477478, 194138303083405, 478414524333807, 1221353028447295 and 1255375661982369 (October 2022) for the arcade, which buses hide in the later ones.
// The map gives 22.7 m; seven rows of balconies over a tall first floor need about 31.
import { BIG, CAFE, DOOR, OFFICE, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [-20, -120];
const CONCRETE = 0xb5aa98, STONE = 0xcdc2ae, METAL = 0x96938c, LIGHT = 0xd6cfc1, BROWN = 0x3f2e26, WOOD = 0x6d533c;
const GF = 5.3, ROW = 9.4, STEP = 3.15, TOP = GF + 8 * 3.27, OUT = 1.5;
const rows = [0, 1, 2, 3, 4, 5, 6].map((k) => ROW + STEP * k);

const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const shade = (g, x, y, w, h, a, b) => { const f = g.createLinearGradient(x, y, x + w * 0.4, y + h); f.addColorStop(0, a), f.addColorStop(1, b), (g.fillStyle = f), g.fillRect(x, y, w, h); };
const roller = (col, dark) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += 6) g.fillRect(0, y, w, 2); };
const ribs = (g, w, h) => { ground(g, w, h, '#96938c'); for (let k = 0; k < 8; k++) (g.fillStyle = k % 3 ? '#9d9a93' : '#8d8a84'), g.fillRect((w * k) / 8, 0, w / 8, h), (g.fillStyle = '#5f5d59'), g.fillRect((w * k) / 8 - 1, 0, 2, h); };
/** The olives stand on the terrace in tubs; nothing but a picture can be planted up there. */
const olives = (seed, back) => (g, w, h) => {
  const r = dice(seed); ground(g, w, h, '#33261f'); shade(g, 6, 6, w / 2 - 9, h - 12, back[0], back[1]), shade(g, w / 2 + 3, 6, w / 2 - 9, h - 12, back[1], back[0]);
  (g.fillStyle = 'rgba(70,38,16,.45)'); for (let k = 0; k < 5; k++) g.fillRect(w * r(), h * (0.45 + 0.3 * r()), w * 0.1, h * 0.5);
  for (const x of [0.2 + 0.08 * r(), 0.7 + 0.1 * r()]) {
    (g.strokeStyle = '#5b5140'), (g.lineWidth = 3), g.beginPath(), g.moveTo(w * x, h), g.lineTo(w * x, h * 0.5), g.stroke();
    for (let k = 0; k < 230; k++) { const a = 6.3 * r(), d = Math.sqrt(r()); (g.fillStyle = ['#7d8a62', '#98a27c', '#5f6d49', '#b3b898'][k % 4]), g.fillRect(w * x + Math.cos(a) * d * w * 0.15, h * 0.42 + Math.sin(a) * d * h * 0.32, 8, 4); }
  }
};
function chopard(g, w, h) {
  ground(g, w, h, '#c9bda8'); shade(g, w * 0.05, h * 0.27, w * 0.9, h * 0.66, '#4a4641', '#2f2c2a');
  (g.fillStyle = '#26231f'); for (let y = h * 0.28; y < h * 0.93; y += 6) g.fillRect(w * 0.05, y, w * 0.9, 2);
  says(g, 'Chopard', w * 0.5, h * 0.14, w * 0.5, 'brush', h * 0.13, '#fbf7ec');
}
function cafe(g, w, h) {
  ground(g, w, h, '#33261f'); for (const x of [0.02, 0.35, 0.68]) shade(g, w * x, h * 0.12, w * 0.3, h * 0.84, '#4b4a3c', '#1b1c19'), (g.fillStyle = '#a69f80'), g.fillRect(w * x, h * 0.12, w * 0.3, h * 0.2);
  for (let k = 0; k < 5; k++) (g.fillStyle = '#e9b765'), g.beginPath(), g.arc(w * (0.1 + 0.2 * k), h * (0.42 + 0.03 * (k % 2)), 5, 0, 7), g.fill();
  for (let k = 0; k < 4; k++) (g.fillStyle = '#c99a2a'), g.fillRect(w * (0.06 + 0.24 * k), h * 0.77, w * 0.12, h * 0.1), (g.fillStyle = '#6d5316'), g.fillRect(w * (0.07 + 0.24 * k), h * 0.87, 3, h * 0.1), g.fillRect(w * (0.17 + 0.24 * k), h * 0.87, 3, h * 0.1);
}
function lounge(g, w, h) {
  ground(g, w, h, '#3a2b23'); shade(g, w * 0.03, h * 0.02, w * 0.46, h * 0.94, '#8f9a78', '#4d5a4a'), shade(g, w * 0.52, h * 0.02, w * 0.45, h * 0.94, '#7f8c6d', '#46534a');
  (g.fillStyle = 'rgba(225,230,205,.35)'); for (let y = h * 0.68; y < h * 0.95; y += 6) g.fillRect(w * 0.03, y, w * 0.94, 2);
}
function entrance(g, w, h) {
  ground(g, w, h, '#c5b8a2'); shade(g, w * 0.2, h * 0.1, w * 0.6, h * 0.9, '#1c1612', '#0c0a08');
  for (let k = 0; k < 4; k++) shade(g, w * (0.22 + 0.143 * k), h * 0.28, w * 0.125, h * 0.7, '#2f2c26', '#0f0e0c'); (g.fillStyle = '#c9a35c'), g.fillRect(w * 0.22, h * 0.17, w * 0.56, h * 0.05);
  for (const x of [0.16, 0.84]) { (g.fillStyle = '#dedad0'), g.fillRect(w * x - 13, h * 0.86, 26, h * 0.14); for (let k = 0; k < 9; k++) (g.strokeStyle = k % 2 ? '#3f6b3a' : '#54834a'), (g.lineWidth = 4), g.beginPath(), g.moveTo(w * x, h * 0.87), g.quadraticCurveTo(w * x + (k - 4) * 5, h * 0.62, w * x + (k - 4) * 10, h * (0.6 + 0.02 * Math.abs(k - 4))), g.stroke(); }
}

/** One face with balconies: from, pitch and number of its bays. */
const face = (f, from, pitch, n) => {
  const joints = Array.from({ length: n + 1 }, (_, k) => from + pitch * k), bays = joints.slice(0, n);
  return {
    panes: rows.map((y, i) => [f, from + 0.3, from + pitch * n - 0.3, y + 0.05, y + 2.75, 0.04, WINDOW, 0, n, i + 2]),
    boxes: [
      ...joints.map((u) => [f, Math.max(from, u - 0.3), Math.min(from + pitch * n, u + 0.3), ROW - 0.9, TOP, 0, 0.3, CONCRETE]),
      ...rows.flatMap((y) => bays.flatMap((u) => [
        [f, u + 0.36, u + pitch - 0.36, y, y + 1.02, 0, OUT, METAL], [f, u + 0.36, u + pitch - 0.36, y - 0.1, y, 0, OUT - 0.08, WOOD],
        [f, u + 0.2, u + 0.36, y - 0.16, y + 1.1, 0, OUT + 0.06, LIGHT], [f, u + pitch - 0.36, u + pitch - 0.2, y - 0.16, y + 1.1, 0, OUT + 0.06, LIGHT],
      ])),
    ],
    boards: rows.flatMap((y) => bays.map((u) => [f, u + 0.37, u + pitch - 0.37, y + 0.01, y + 1.01, OUT + 0.02, 'ribs'])),
  };
};
/** The terrace over the arcade, a to z; lift keeps the two faces from flickering where they cross at the corner. */
const terrace = (f, a, z, lift) => [
  [f, a, z, GF - 0.1 + lift, GF + 0.5 + lift, 0, 1.6, METAL], [f, a, z, GF - 0.2 + lift, GF - 0.1 + lift, 0, 1.52, BROWN], [f, a, z, GF + 1.38 + lift, GF + 1.45 + lift, 1.5, 1.58, BROWN],
  ...Array.from({ length: Math.floor((z - a) / 2.14) + 1 }, (_, k) => [f, a + 2.14 * k, a + 2.14 * k + 0.06, GF + 0.5, GF + 1.4, 1.51, 1.57, BROWN]),
];
const P = 34.28 / 8, Q = 26.32 / 6, IN = -4, CUT = 1.74;
const stad = face('D', 0, P, 8), north = face('N', 0, Q, 6), square = face('S', 0.8, 4.28, 4);
const pillars = (f, pitch, n) => Array.from({ length: n + 1 }, (_, k) => [f, Math.max(0, pitch * k - 0.42), Math.min(pitch * n, pitch * k + 0.42), -0.8, GF - 0.7, -0.8, 0, CONCRETE]);
const upper = (f, pitch, n) => Array.from({ length: n }, (_, k) => [f, pitch * k + 0.45, pitch * (k + 1) - 0.45, 5.9, 8.45, 0.05, k % 3 === 1 ? 'olivesB' : 'olivesA', 0.25]);

const hotel = {
  name: 'stadiou-h2 hotel', at: AT, seed: 19625, levels: 9, gf: GF, fh: 3.27, back: 0, first: 1, style: 0, paint: CONCRETE, slab: [0.2, CONCRETE],
  ring: [[22.4, -20.4, 0], [25.5, -16.4, 0], [29.3, 0.2, 2], [26.1, 0.5, 2], [23.7, -3.4, 2], [19.3, -0.5, 2], [15.3, 19.9, 2], [20.5, 21.1, 0], [17.9, 36.5, 1], [-0.6, 33.5, 1], [0.3, 29, 1], [-4.8, 28.2, 1], [0.6, -5.6, 2]],
  frames: {
    S: { wall: 8 }, T: { wall: 9 }, R: { wall: 10 }, D: { wall: 11 }, N: { wall: 12 },
    A: { wall: 11, from: [CUT, IN], to: [34.28, IN] }, B: { wall: 12, from: [0, IN], to: [26.32 - CUT, IN] }, end: { wall: 12, from: [0, 0], to: [0, IN] },
    b2: { wall: 2 }, b3: { wall: 3 }, b4: { wall: 4 }, b5: { wall: 5 }, b6: { wall: 6 },
  },
  storeys: { 2: [[3.22, 'blind']], 3: [[4.56, 'blind']], 4: [[5.2, 'blind']], 5: [[20.86, 'blind']], 6: [[5.3, 'blind']], 8: [[18.72, 'blind']], 9: [[4.57, 'blind', { tint: STONE }]], 10: [[5.1, 'blind', { tint: STONE }]], 11: [[34.28, 'blind']], 12: [[26.32, 'blind']] },
  plain: [['S', 0, null, -0.8, GF, 0, STONE], ['T', 0, null, -0.8, GF, 0, STONE], ['A', 0, null, -0.8, GF, 0, 0x5b4a3e], ['B', 0, null, -0.8, GF, 0, 0x8b8172], ['end', 0, null, -0.8, GF, 0, CONCRETE],
    ...['b2', 'b3', 'b4', 'b5', 'b6'].map((f) => [f, 0, null, -0.8, GF, 0, CONCRETE])],
  panes: [
    ...stad.panes, ...north.panes, ...square.panes, ['S', 1.1, 17.6, 5.9, 8.4, 0.04, WINDOW, 0, 4, 1],
    ['A', 8.7 - CUT, 12.6 - CUT, 0.1, 4, 0.05, BIG, SMALL, 2], ['A', 13 - CUT, 16.9 - CUT, 0.1, 4, 0.05, BIG, OFFICE, 2], ['S', 1, 7.2, 0.3, 4.3, 0.05, BIG, CAFE, 4], ['S', 15.7, 17.2, 0, 3, 0.05, DOOR],
  ],
  boxes: [
    ...stad.boxes, ...north.boxes, ...square.boxes, ...pillars('D', P, 8), ...pillars('N', Q, 6),
    ['D', 0, 34.28, GF - 0.7, GF, -0.8, 0, CONCRETE], ['N', 0, 26.32, GF - 0.7, GF, -0.8, -0.01, CONCRETE], ['R', 0.8, 5.1, GF - 0.7, GF, -0.6, 0, CONCRETE], ['R', 4, 5.1, -0.8, GF - 0.7, -0.8, 0, STONE],
    ...terrace('D', -0.7, 34.28, 0), ...terrace('N', 0, 27, 0.02),
    ['T', 0, 4.57, 4.55, 5.2, 0, 0.12, BROWN], ['R', 0.9, 3.9, 2.1, 4.5, -0.3, -0.26, 0xc58f52],
    ['D', P - 0.55, P + 0.75, 3, 4.3, 0, 0.7, 0x25272a],
    // The pergola of the hotel is mesh between beams: a closed roof would darken the whole pavement.
    ...[0.1, 1.6, 3.1, 4.5].map((o) => ['S', -0.4, 17.8, 4.6, 4.95, o, o + 0.14, BROWN]), ...Array.from({ length: 11 }, (_, k) => ['S', -0.4 + 1.806 * k, -0.26 + 1.806 * k, 4.62, 4.9, 0.1, 4.6, BROWN]), ['S', -0.4, 17.8, 4.96, 5, 0.1, 4.6, 0x8a7a55],
    ...[['D', 34.28], ['N', 26.32], ['S', 18.72], ['T', 4.57], ['R', 5.1]].map(([f, z], k) => [f, 0, z, TOP - 0.9 + 0.01 * k, TOP + 0.3 + 0.01 * k, 0, 0.32, STONE]),
  ],
  floors: [['D', [[0, 0], [34.28, 0], [34.28, IN], [CUT, IN]], GF - 0.05, false, 0xd0ccc2], ['N', [[0, 0], [26.32, 0], [26.32 - CUT, IN], [0, IN]], GF - 0.05, false, 0xd0ccc2]],
  boards: [
    ...stad.boards, ...north.boards, ...square.boards, ...upper('D', P, 8), ...upper('N', Q, 6),
    ['A', 0.1, 4 - CUT, 0, 4, 0.06, 'green'], ['A', 4.4 - CUT, 8.5 - CUT, 0, 4, 0.06, 'chopard', 0.15],
    ...[4, 5, 6, 7].map((k) => ['A', P * k + 0.1 - CUT, P * (k + 1) - 0.1 - CUT, 0, 4.4, 0.06, 'cafe', 0.25]),
    ...[0, 1, 2, 3, 4].map((k) => ['B', Q * k + 0.4, Q * (k + 1) - 0.4, 0, 3.8, 0.06, 'brown']),
    ['T', 0.1, 2.9, 0.3, 4.5, 0.06, 'lounge', 0.1], ['S', 7.8, 14.6, 0, 4.3, 0.06, 'entrance', 0.25],
  ],
  pictures: {
    ribs: [240, 66, ribs], olivesA: [300, 224, olives(7, ['#a8743a', '#4f3420'])], olivesB: [300, 224, olives(31, ['#94703a', '#4a4a28'])], chopard: [410, 400, chopard], cafe: [410, 440, cafe],
    green: [160, 200, roller('#1f3a2e', '#12241c')], brown: [160, 180, roller('#6a5a4d', '#463a31')], lounge: [230, 330, lounge], entrance: [560, 354, entrance],
  },
  glows: [['A', 24, 1.6, 6, 3, 2.3, 1.2], ['A', 4.7, 1.4, 3, 2.4, 2.6, 0.8], ['S', 11.2, 1.8, 4, 3, 2.4, 1.3]],
  street: [['clear', 'D', 1.2, 4.9, 1.5, 'tree'], ['clear', 'D', 16.4, 1, 1.5, 'tree'], ['clear', 'S', 11.1, 5.7, 1.5, 'tree'],
    ['bollard', 'D', 27, 1.3], ['bollard', 'D', 29.5, 1.3], ['bollard', 'D', 32, 1.3], ['planter', 'T', 0.6, 0.6], ['planter', 'T', 2.2, 0.6]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_26': { 19625: hotel } };
