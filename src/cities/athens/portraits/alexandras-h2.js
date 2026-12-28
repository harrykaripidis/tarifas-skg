// Police headquarters on Λεωφόρος Αλεξάνδρας. Measured on Mapillary 475951280588921, 785881065926405, 146102458100891, 784781066049489 and 116100414532295 (July 2022).
// The map's outline lies about 3 m too far out on the avenue and on the side street: both pairs of photos agree on it, so the ring is drawn in.
// The colonnade and the loggia over it are open, hence a "ground floor" as high as the whole building with only the parapet as a storey; the tower behind is another house of the map.
import { BIG, DOOR, OFFICE, WINDOW, ground, says } from './draw.js';

const AT = [1870, -1354];
const MARBLE = 0xd3cec3, INNER = 0xc9c1b1, SOFFIT = 0xa39c8f, DARK = 0x35332f, IRON = 0x2b2c2b, SOIL = 0x5d6840, STEP = 0xdad7ce;
const LOW = 7.2, SILL = 9.4, HEAD = 11.4, TOP = 12.5, W = 59.6, D = 56.2, B = 5.96, C = 7.025, IN = -4.9;

/** Slabs of marble, each a little different, as they are on the walls. */
const slabs = (nx, ny, base) => (g, w, h) => {
  let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  ground(g, w, h, base);
  for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
    const v = r(); (g.fillStyle = v > 0.5 ? `rgba(255,252,244,${(v - 0.5) * 0.4})` : `rgba(96,84,66,${(0.5 - v) * 0.36})`), g.fillRect((w * i) / nx, (h * j) / ny, w / nx, h / ny);
    (g.fillStyle = 'rgba(80,72,60,.35)'), g.fillRect((w * i) / nx, (h * j) / ny, 1, h / ny);
  }
  (g.fillStyle = 'rgba(80,72,60,.3)'); for (let j = 1; j < ny; j++) g.fillRect(0, (h * j) / ny, w, 1);
};
const band = (g, w, h) => { slabs(8, 1, '#d3cec3')(g, w, h), (g.fillStyle = '#4a4741'), g.fillRect(0, h * 0.1, w, 3); };
function sign(g, w, h) {
  ground(g, w, h, '#d3cec3');
  says(g, 'ΕΛΛΗΝΙΚΗ ΑΣΤΥΝΟΜΙΑ', w / 2, h * 0.33, w * 0.97, 'didot', h * 0.6, '#27418c', 800);
  says(g, 'ΓΕΝΙΚΗ ΑΣΤΥΝΟΜΙΚΗ ΔΙΕΥΘΥΝΣΗ ΑΤΤΙΚΗΣ', w / 2, h * 0.79, w * 0.97, 'didot', h * 0.34, '#27418c', 800);
}
function flag(g, w, h) {
  ground(g, w, h, '#f2f2ee'), (g.fillStyle = '#2a5fae'); for (let k = 0; k < 9; k += 2) g.fillRect(0, (h * k) / 9, w, h / 9);
  g.fillRect(0, 0, h * 0.555, h * 0.555), (g.fillStyle = '#f2f2ee'), g.fillRect(h * 0.222, 0, h * 0.111, h * 0.555), g.fillRect(0, h * 0.222, h * 0.555, h * 0.111);
}

const bays = (n) => [...Array(n).keys()];
const front = bays(11).map((k) => [Math.max(0, k * B - 0.4), Math.min(W, k * B + 0.4)]);
const side = bays(9).map((k) => [Math.max(0, k * C - 0.4), Math.min(D, k * C + 0.4)]);

// Corners in the straight walls too: a part may lie no more than 20 m from one.
const to = ([ax, az], [bx, bz], t) => [ax + (bx - ax) * t, az + (bz - az) * t, 1];
const BL = [-11.77, -63.02, 1], BR = [46.46, -50.32, 1], FR = [34.49, 4.59, 1], FL = [-23.74, -8.11, 1];
const ring = [BL, to(BL, BR, 1 / 3), to(BL, BR, 2 / 3), BR, to(BR, FR, 1 / 3), to(BR, FR, 2 / 3), FR, to(FL, FR, 39.3 / W), to(FL, FR, 20.3 / W), FL, to(FL, BL, 1 / 3), to(FL, BL, 2 / 3)];

const police = {
  name: 'alexandras-h2 police', at: AT, seed: 5667, levels: 2, gf: HEAD, fh: TOP - HEAD, back: 0, first: 9, sun: false, paint: MARBLE, slab: [0.2, MARBLE],
  ring,
  frames: {
    H: { wall: 2, from: [0, 0], to: [W, 0] }, E: { wall: 5, from: [0, 0], to: [D, 0] }, F: { wall: 8, from: [0, 0], to: [W, 0] }, G: { wall: 11, from: [0, 0], to: [D, 0] },
    A: { wall: 8, from: [4.9, IN], to: [20.3, IN] }, B: { wall: 8, from: [39.3, IN], to: [54.7, IN] }, M: { wall: 8, from: [20.3, IN], to: [39.3, IN] },
    L: { wall: 8, from: [20.3, IN], to: [20.3, -17] }, K: { wall: 8, from: [20.3, -17], to: [39.3, -17] }, R: { wall: 8, from: [39.3, -17], to: [39.3, IN] },
    S: { wall: 11, from: [0, IN], to: [D - 4.9, IN] }, Z: { wall: 11, from: [0, 0], to: [0, IN] },
    Q: { wall: 8, from: [54.7, IN], to: [54.7, -11.92] }, X: { wall: 8, from: [54.7, -11.92], to: [W, -11.92] },
  },
  storeys: Object.fromEntries(ring.map((a, k) => { const b = ring[(k + 1) % ring.length]; return [k, [[Math.hypot(b[0] - a[0], b[1] - a[1]), 'blind']]]; })),
  plain: [
    ['H', 0, null, -0.8, HEAD, 0, MARBLE], ['E', 11.92, null, -1.8, HEAD, 0, MARBLE],
    ...['A', 'B', 'S', 'Q', 'X', 'Z'].map((f) => [f, 0, null, -0.8, HEAD, 0, INNER]),
    ['M', 0, null, LOW, HEAD, 0, INNER], ['L', 0, null, -0.8, LOW, 0, INNER], ['R', 0, null, -0.8, LOW, 0, INNER], ['K', 0, null, -0.8, LOW, 0, DARK],
  ],
  panes: [
    ['K', 1, 18, 1.2, 4.6, 0.05, BIG, OFFICE, 6], ['K', 8.2, 10.8, 1.2, 3.6, 0.09, DOOR],
    ['A', 0.6, 14.8, 9.55, 11.2, 0.05, BIG, OFFICE, 6, 1], ['B', 0.6, 14.8, 9.55, 11.2, 0.05, BIG, OFFICE, 6, 1], ['M', 0.6, 18.4, 9.55, 11.2, 0.05, BIG, OFFICE, 7, 1], ['S', 36, 50.6, 9.55, 11.2, 0.05, BIG, OFFICE, 6, 1],
    ...[1, 2, 3, 4].map((k) => ['G', k * C + 1, k * C + 6, 9.6, 11.2, -1.26, WINDOW, 0, 3, 1]),
  ],
  boxes: [
    ...front.map(([a, z]) => ['F', a, z, -1.8, HEAD, -0.85, 0, MARBLE]),
    // on the side street the five bays at the back stand on deep piers, the three by the avenue on the same pillars as the front
    ...side.slice(0, 8).map(([a, z], k) => ['G', a, z, -1.8, HEAD, k && k < 6 ? -2.6 : -0.85, 0, MARBLE]),
    ['E', 5.56, 6.36, -1.8, HEAD, -0.85, 0, MARBLE], ['E', 11.5, 11.92, -1.8, HEAD, -0.85, 0, MARBLE],
    ['F', 0.4, W - 0.4, LOW, SILL, -0.45, -0.12, MARBLE], ['G', 0.4, D - 0.4, LOW, SILL, -0.45, -0.12, MARBLE], ['E', 0.4, 11.6, LOW, SILL, -0.45, -0.12, MARBLE],
    ['G', 0.4, 5 * C, SILL, HEAD, IN, -1.3, INNER], ['G', 0.4, C, SILL, HEAD, -1.3, -0.14, MARBLE],
    ['F', 4.95, W - 0.1, -1.8, 0.7, IN, 0.7, STEP], ['F', 20.3, 39.3, -1.8, 0.7, -17, IN, STEP], ['F', 20.35, 39.25, 0.7, 0.95, -17, -3.4, STEP], ['F', 20.35, 39.25, 0.95, 1.2, -17, -3.8, STEP],
    ...[0, 1, 2, 3].map((k) => ['F', 20.4, 37.8, -1.8, 0.56 - 0.14 * k, 0.7 + 0.4 * k, 1.1 + 0.4 * k, STEP]),
    ...[-7.5, -11, -14.5].flatMap((o) => [22.8, 36.2].map((u) => ['F', u, u + 0.6, 0.7, LOW, o, o + 0.6, MARBLE])),
    ['F', 0, 17, -1.8, 0.72, 0.75, 5.2, STEP], ['F', 17, 18.4, -1.8, 0.72, 0.75, 3.6, STEP], ['F', 41, 58.6, -1.8, 0.72, 0.75, 5.2, STEP], ['F', 37.85, 41, -1.8, 0.72, 0.75, 3.6, STEP],
    ['F', 0.25, 16.75, 0.72, 0.8, 1, 4.95, SOIL], ['F', 41.25, 58.35, 0.72, 0.8, 1, 4.95, SOIL], ['F', 38.1, 41.2, 0.72, 0.8, 1, 3.35, SOIL],
    ['F', 18.5, 20.3, 0.7, 1.7, 0.75, 2.3, 0xe4e5e2], ['F', 18.6, 20.2, 1.7, 2.6, 0.85, 2.2, 0x3a4a55], ['F', 18.4, 20.4, 2.6, 2.95, 0.65, 2.4, 0x2d5a9c],
    ...[[18.5, 18.64], [19.35, 19.47], [20.16, 20.3]].map(([a, z]) => ['F', a, z, 1.7, 2.6, 0.75, 2.3, 0xe4e5e2]),
    ['F', 29.76, 29.84, TOP, 17.2, -1.2, -1.12, 0xd8d8d4],
    ['G', 1.6, 11.5, -1.8, 2.3, -1.4, -0.9, 0x6d6c67],
  ],
  floors: [
    ['F', [[0, 0], [W, 0], [W, -11.92], [54.7, -11.92], [54.7, IN], [0, IN]], LOW, false, SOFFIT], ['F', [[0, 0], [W, 0], [W, -11.92], [54.7, -11.92], [54.7, IN], [0, IN]], HEAD - 0.03, false, 0x857d70],
    ['F', [[20.3, IN], [39.3, IN], [39.3, -17], [20.3, -17]], LOW, false, 0xb9b9b2],
    ['G', [[0, 0], [D - 4.9, 0], [D - 4.9, IN], [0, IN]], LOW, false, SOFFIT], ['G', [[5 * C, 0], [D - 4.9, 0], [D - 4.9, IN], [5 * C, IN]], HEAD - 0.03, false, 0x857d70],
  ],
  rails: [
    ...[2, 3, 4, 5, 6, 7].map((k) => ['F', k * B + (k === 3 ? 1.6 : 0.45), (k + 1) * B - 0.45, 0.7, 1, -0.6, 'bars', IRON]),
    ...[4, 5, 6, 7].map((k) => ['G', k * C + 0.45, (k + 1) * C - 0.45, 0, 1, -0.5, 'bars', IRON]),
    ['F', 0.2, 16.8, 0.72, 0.4, 5.05, 'bars', IRON], ['F', 41.2, 58.4, 0.72, 0.4, 5.05, 'bars', IRON], ['F', 38, 41, 0.72, 0.7, 3.45, 'bars', IRON],
  ],
  boards: [
    ...bays(10).map((k) => ['F', k * B + 0.4, (k + 1) * B - 0.4, LOW, SILL, -0.1, 'alexandras-h2 band']), ...bays(8).map((k) => ['G', k * C + 0.4, (k + 1) * C - 0.4, LOW, SILL, -0.1, 'alexandras-h2 band']),
    ['A', 0, 15.4, 0.7, LOW, 0.04, 'alexandras-h2 wall'], ['B', 0, 15.4, 0.7, LOW, 0.04, 'alexandras-h2 wall'], ['S', 4 * C + 1.5, D - 4.9, 0, LOW, 0.04, 'alexandras-h2 wall'],
    ['S', 3 * C, 4 * C + 1.5, 0, 5.4, 0.05, 'alexandras-h2 dark'], ['S', 2 * C, 3 * C, 0, 5.4, 0.05, 'alexandras-h2 dark'], ['S', C + 0.5, 2 * C - 1.4, 0, 4.6, 0.05, 'alexandras-h2 dark'],
    ['F', 24.3, 35.3, 11.42, 12.46, 0.05, 'alexandras-h2 sign', 0.12], ['F', 29.86, 31.5, 16, 17.1, -1.16, 'alexandras-h2 flag'],
  ],
  pictures: { 'alexandras-h2 band': [260, 110, band], 'alexandras-h2 wall': [520, 220, slabs(22, 4, '#c9c1b1')], 'alexandras-h2 dark': [32, 32, (g, w, h) => ground(g, w, h, '#23221f')], 'alexandras-h2 sign': [960, 100, sign], 'alexandras-h2 flag': [120, 80, flag] },
  street: [
    ['clear', 'F', 16.3, 13, 3, 'tree'], ['clear', 'F', 35.3, 12.5, 3, 'tree'], ['clear', 'G', 6.3, 5.2, 2.5, 'tree'], ['clear', 'G', 56.3, 7.4, 2.5, 'tree'],
    ['palm', 'F', 1.6, 3.1, 1.1], ['palm', 'F', 6.8, 3.1, 1.1], ['palm', 'F', 11.1, 3.1, 1.1], ['palm', 'F', 48.9, 3.5, 1.1],
    ['orange', 'F', 13.2, 3.9, 1.1], ['bush', 'F', 16, 3.2, 2], ['orange', 'F', 45.1, 4.5, 0.9], ['orange', 'F', 40.4, 2, 0.8],
    ...[2.8, 5, 9, 43, 47, 51.5, 55].map((u) => ['bush', 'F', u, 3.8, 1.5]),
    ['mulberry', 'G', 51, 6.1, 0.9], ['mulberry', 'G', 46, 6.3, 0.7],
  ],
  glows: [['F', 29.8, -6, 5, 8, 4, 1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '25_21': { 5667: police } };
