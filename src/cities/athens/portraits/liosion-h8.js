// Λιοσίων, the office block over the Σκλαβενίτης. Measured on Mapillary 462692169037688, 185469227189904, 440257658029926 and 1233801797434892 (July 2022), 975175109784910, 633621814397319 and 732957787694293 (February 2022).
// The ring of the map is the outline of the terrace on the third floor: walls and pillars stand 2 m behind it on the avenue. The flats above are turned out of the line of the street, so they are boxes on frames of their own.
import { BIG, DOOR, MARKET, OFFICE, SMALL, ground, says } from './draw.js';

const AT = [-1105, -3532];
const PEACH = 0xddcdb2, GREY = 0xa9abb3, WHITE = 0xdadbdc, DARK = 0x46464a, FRAME = 0xe2e2de;
const GF = 5.3, TOP = 11.7;

const band = (text, at, wide) => (g, w, h) => { ground(g, w, h, '#48484c'); (g.fillStyle = '#5a5a5e'), g.fillRect(0, 0, w, 3); says(g, text, w * at, h * 0.54, w * wide, 'plain', h * 0.62, '#eceae6', 800); };
/** The banners over the windows were painted white by their owner: red shows only at the edge. */
function banner(g, w, h) {
  ground(g, w, h, '#8e2a35'); (g.fillStyle = '#e9e6e4'), g.beginPath(), g.moveTo(w * 0.04, h * 0.3);
  for (let k = 0; k <= 24; k++) g.lineTo(w * (0.04 + 0.92 * k / 24), h * (0.2 + 0.09 * ((k * 7) % 3) / 2));
  for (let k = 24; k >= 0; k--) g.lineTo(w * (0.04 + 0.92 * k / 24), h * (0.8 - 0.1 * ((k * 5) % 3) / 2)); g.fill();
}
function emblem(g, w, h) {
  ground(g, w, h, '#3d3c40'); g.lineCap = 'round', (g.strokeStyle = '#b3262b'), (g.lineWidth = h * 0.13);
  g.beginPath(), g.ellipse(w / 2, h / 2, h * 0.27, h * 0.24, 0, 0.5, 5.6), g.stroke(); (g.fillStyle = '#c93a34'), g.beginPath(), g.arc(w / 2, h / 2, h * 0.1, 0, 7), g.fill();
}
function upright(g, w, h) { ground(g, w, h, '#d6d4cd'), g.save(), g.translate(w / 2, h / 2), g.rotate(-Math.PI / 2), says(g, 'super market', 0, 0, h * 0.96, 'plain', w * 0.78, '#a3282f', 800), g.restore(); }
function sale(g, w, h) {
  ground(g, w, h, '#dedcd2'), says(g, 'ΠΩΛΕΙΤΑΙ', w / 2, h * 0.25, w * 0.86, 'plain', h * 0.29, '#b0403c', 800), says(g, 'ΑΙΘΟΥΣΑ - ΓΡΑΦΕΙΑ', w / 2, h * 0.54, w * 0.86, 'plain', h * 0.15, '#4a5a50');
  (g.fillStyle = '#4a5a50'); for (let k = 0; k < 4; k++) g.fillRect(w * (0.34 + 0.09 * k), h * 0.7, w * 0.05, h * 0.13);
}
const strokes = (back, ink, n) => (g, w, h) => { ground(g, w, h, back); (g.fillStyle = ink); for (let k = 0; k < n; k++) g.fillRect(w * (0.08 + 0.84 * k / n), h * (0.3 + 0.08 * (k % 2)), w * 0.55 / n, h * 0.36); };

/** Two rows of office windows in their grey surround, the peach wall showing between them. */
const bay = (f, a, z, low = true) => ({
  boxes: [[f, a, z, 6.5, 11.4, 0, 0.05, GREY], [f, a + 0.55, z - 0.55, 8.35, 9.7, 0, 0.08, PEACH], [f, a + 0.5, z - 0.5, 9.82, 11.12, 0, 0.09, FRAME], ...(low ? [[f, a + 0.5, z - 0.5, 6.85, 8.15, 0, 0.09, FRAME]] : [])],
  panes: [[f, a + 0.57, z - 0.57, 9.89, 11.05, 0.12, BIG, OFFICE, 5, 2], ...(low ? [[f, a + 0.57, z - 0.57, 6.92, 8.08, 0.12, BIG, OFFICE, 5, 1]] : [])],
});
const bays = [bay('V', 1.7, 7.8), bay('V', 9.7, 15.9), bay('V', 17.8, 24.3), bay('S', 1.1, 4.8, false), bay('S', 6.2, 10.5), bay('S', 11.8, 15.9), bay('S', 17.2, 21.2)];

/** One of the two towers of flats: balconies three times over each other between white cheeks. */
const tower = (f, wide) => ({
  boxes: [
    [f, 0.2, wide - 0.2, TOP, 23.2, -7, -1.4, 0xc8c2b6], [f, -0.1, wide + 0.1, 23.2, 23.6, -7.1, 0.15, WHITE],
    [f, 0, 0.18, 13.9, 23.2, -1.5, 0, WHITE], [f, wide - 0.18, wide, 13.9, 23.2, -1.5, 0, WHITE],
    ...[0, 1, 2].map((k) => [f, 0.02, wide - 0.02, 13.88 + 3.1 * k, 14.1 + 3.1 * k, -1.45, 0.02, WHITE]), ...[0, 1, 2].map((k) => [f, 0.1, wide - 0.1, 14.1 + 3.1 * k, 14.95 + 3.1 * k, -0.12, 0.04, WHITE]),
  ],
  panes: [0, 1, 2].map((k) => [f, 0.9, wide - 0.9, 14.15 + 3.1 * k, 16.5 + 3.1 * k, -1.36, BIG, SMALL, 3, 4 + k]),
  cloths: [0, 1, 2].map((k) => [f, 0.4, wide - 0.4, 16.9 + 3.1 * k, 1.3, 0.7, 0x77767a]),
});
const towers = [tower('B', 8.4), tower('C', 8.4)];

const office = {
  name: 'liosion-h8 office', at: AT, seed: 20676, levels: 6, gf: GF, fh: 3.2, back: 3, first: 9, sun: true, paint: PEACH, slab: [0.2, WHITE],
  ring: [[-24.4, -3, 1], [-2.13, -2.2, 1], [1.8, 23.1, 1], [-9.8, 22.9, 1], [-9.7, 32.5, 2], [-24.3, 32.2, 1]],
  frames: {
    S: { wall: 0 }, V: { wall: 1 }, L: { wall: 2 }, M: { wall: 3 }, R: { wall: 4 }, H: { wall: 5 },
    A: { wall: 1, from: [0, -4], to: [18.2, -4] }, K: { wall: 1, from: [18.2, -4], to: [26.6, -5.4] },
    // The corner pillar stands askew: its one sign is read from both streets.
    P: { wall: 1, from: [24.9, 0.12], to: [25.72, -0.66] },
    T: { wall: 1, from: [20.2, 1.9], to: [25.75, 0.7] }, B: { wall: 1, from: [-0.4, -3], to: [7.1, 0.8] }, C: { wall: 1, from: [8.4, -3], to: [15.9, 0.8] }, E: { wall: 1, from: [17.2, -2.4], to: [23.9, 0.7] },
  },
  storeys: { 0: [[22.28, 'blind']], 1: [[25.6, 'blind']], 2: [[11.6, 'blind']], 3: [[9.6, 'blind']], 4: [[14.6, 'blind']], 5: [[35.2, 'blind']] },
  plain: [
    ['A', 0, null, -0.8, GF, 0, WHITE], ['K', 0, null, -0.8, GF, 0, DARK], ['S', 5.4, null, -0.8, GF, 0, WHITE], ['L', 0, 7.6, -0.8, GF, 0, WHITE],
    ['M', 0, null, -0.8, GF, 0, PEACH], ['R', 0, null, -0.8, GF, 0, PEACH], ['H', 0, null, -0.8, GF, 0, PEACH],
  ],
  floors: [['V', [[0, 0], [25.6, 0], [26.6, -5.4], [18.2, -4], [0, -4]], 5.1, false, 0x8f877a]],
  boxes: [
    ...bays.flatMap((b) => b.boxes), ...towers.flatMap((b) => b.boxes),
    ...[0.3, 8.4, 16.5].flatMap((u) => [['V', u, u + 0.75, -0.8, TOP, -0.7, 0.14, WHITE]]),
    ...[5.2, 10.8, 16.2, 21.5].map((u) => ['S', u, u + 0.7, -0.8, 16.4, -0.1, 0.14, WHITE]), ['S', 0, 0.7, GF, 16.4, -0.1, 0.13, WHITE], ['V', 24.85, 25.6, GF, TOP, -0.7, 0.14, WHITE], ['P', 0.08, 1.05, -0.8, GF + 0.02, -0.7, 0, WHITE],
    ['V', 0, 25.5, 4.75, GF, -0.45, 0, PEACH], ['S', 0.1, 5.3, 4.75, GF, -0.45, 0, PEACH], ['L', 7.6, 11.5, 4.75, GF, -0.4, 0, PEACH],
    ['V', -0.3, 20.3, 11.75, 13.2, -0.3, 1.9, WHITE], ['T', 0, 5.6, 11.76, 13.19, -2, 0, WHITE],
    // The wall on the side street goes on up past the terrace of the avenue.
    ['S', 0.02, 22.2, TOP, 16.4, -7, -0.02, PEACH], ['S', -0.05, 22.3, 16.4, 16.65, -7, 0.18, WHITE],
    ['S', 5.6, 11.1, 12.3, 13.7, 0, 1.35, WHITE], ['S', 4.8, 16.6, 18.6, 18.8, -5, 0.5, 0x6d5a4c], ...[5, 10.6, 16.2].map((u) => ['S', u, u + 0.15, 16.6, 18.6, -0.2, -0.05, 0x6d5a4c]),
    ['E', 0, 7.4, 14.3, 15.6, -4, 0, WHITE], ['E', 0.4, 7, TOP, 14.3, -4, -1.3, 0xb5aa98],
    ['A', 0.6, 9.5, 2.5, 3.3, 0, 0.1, 0x77777a], ['A', 13.4, 18.15, 2.6, 5.08, 0, 0.5, DARK], ['A', 13.4, 13.7, -0.8, 2.6, 0, 0.5, DARK], ['A', 17.85, 18.15, -0.8, 2.6, 0, 0.5, DARK],
    ['S', 11.5, 16.2, 3.6, 5.2, 0, 0.05, GREY], ['S', 16.9, 21.5, 3.6, 5.2, 0, 0.05, GREY], ['S', 11.5, 21.5, 1, 2.7, 0, 0.05, PEACH],
    ...[['V', 16.6, 10.4], ['V', 8.5, 9.6], ['S', 0.9, 11.3], ['S', 7, 9.1], ['S', 9.3, 9.1], ['S', 12.6, 9.1], ['S', 14.6, 9.1]].map(([f, u, y]) => [f, u, u + 0.8, y, y + 0.55, 0.05, 0.42, 0xcfcdc6]),
  ],
  panes: [
    ...bays.flatMap((b) => b.panes), ...towers.flatMap((b) => b.panes),
    ['A', 0.6, 9.5, 3.35, 4.95, 0.05, BIG, MARKET, 5], ['A', 10.3, 12.8, 0, 2.5, 0.05, DOOR, 0, 2], ['A', 13.75, 17.8, 0, 2.55, 0.05, BIG, MARKET, 2],
    ['K', 0.15, 8.2, 3.45, 5.05, 0.05, BIG, MARKET, 5], ['K', 0.15, 8.2, 0, 2.5, 0.05, BIG, MARKET, 5],
    ['S', 6, 10.7, 3.75, 5.1, 0.05, BIG, MARKET, 4], ['S', 6.3, 10.4, 1, 2.6, 0.05, BIG, OFFICE, 3], ['S', 6.2, 10.4, 13.6, 15.6, 0.05, BIG, SMALL, 3, 3],
  ],
  cloths: [...towers.flatMap((b) => b.cloths), ['S', 5.8, 10.9, 16, 1.4, 0.6, 0xcfcabd]],
  rails: [['E', 4.4, 7.4, 15.6, 1.1, -0.1, 'bars', 0x2e2c2b], ['S', 0.5, 2.5, -0.1, 0.85, 1.9, 'bars', 0x3d3a36]],
  boards: [
    ['K', 0.05, 8.35, 2.5, 3.42, 0.14, 'front', 0.35], ['S', 5.95, 10.75, 2.7, 3.7, 0.12, 'side', 0.35], ['A', 14.2, 17.4, 2.9, 4.8, 0.54, 'emblem', 0.2],
    ['P', 0.27, 0.86, 1.9, 4.7, 0.03, 'upright'],
    ['V', 10.3, 15.2, 8.85, 9.72, 0.2, 'banner'], ['V', 18.6, 23.6, 8.85, 9.72, 0.2, 'banner'], ['S', 1.3, 4.6, 8.95, 9.72, 0.2, 'banner'],
    ['S', 1.4, 4.5, 6.65, 8.4, 0.12, 'sale'], ['S', 11.6, 16.1, 2.8, 3.5, 0.12, 'red'], ['A', 0.8, 4.6, 1.6, 2.4, 0.06, 'notice'],
  ],
  pictures: {
    front: [700, 78, band('ΣΚΛΑΒΕΝΙΤΗΣ', 0.5, 0.62)], side: [500, 104, band('ΣΚΛΑΒΕΝΙΤΗΣ', 0.5, 0.9)], emblem: [256, 152, emblem], upright: [64, 300, upright],
    banner: [300, 52, banner], sale: [300, 170, sale], red: [300, 47, strokes('#4a4649', '#8e3034', 11)], notice: [260, 55, strokes('#d9d7d0', '#3a3a3c', 13)],
  },
  glows: [['K', 4.2, 1.6, 4, 3, 2.2, 1.3], ['A', 15.8, 1.6, 3, 2.6, 2.2, 1.1], ['S', 8.3, 1.2, 2.6, 2.2, 2.4, 0.9]],
  street: [['clear', 'V', -0.8, 7.3, 1.8, 'tree'], ['clear', 'V', 7.1, 7.3, 1.8, 'tree'], ['clear', 'V', 15.5, 6.2, 1.8, 'tree'], ['clear', 'V', 12, 8, 6, 'stuff'], ['mulberry', 'V', -1.5, 3, 1.3], ['mulberry', 'V', -3, -3, 1.1]],
};

export const PORTRAITS = { '13_12': { 20676: office } };
