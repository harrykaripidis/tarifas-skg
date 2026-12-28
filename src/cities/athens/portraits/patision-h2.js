// Πατησίων, the office slab with the red fins. Measured on Mapillary 1094594781468566, 1104597940264812, 479518453951400, 610051527387586 (July 2022),
// 1014874942792281, 157277926765985, 256999739954236, 285264243691510 and 481500837091300 (February 2022).
// The ring of the map is the outline of the canopy: the house itself stands 4.6 m behind it, and the tower hangs out over the canopy. The ring here is the tower, since a house may only be as high as its storeys: the low part hangs on it in frames of its own,
// and its back is 5 m shorter than on the map, because nothing may stand more than 20 m from a corner of the ring.
import { BIG, OFFICE, ground } from './draw.js';

const AT = [32, -4170];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const RED = 0x7d1c20, CREAM = 0xd0bb8c, PALE = 0xd9d2c0, GREY = 0x8d868a, DARK = 0x3a3332;

const checks = (seed) => (g, w, h) => {
  ground(g, w, h, '#d6cfbf'); const r = dice(seed), rows = 17, b = h / rows;
  for (let k = 0; k < rows; k++) { const right = (k + seed) % 2; (g.fillStyle = r() < 0.5 ? '#dcb064' : '#e0bd7c'), g.fillRect(right ? w * 0.52 : w * 0.08, k * b, w * (0.3 + 0.18 * r()), b); if (r() < 0.35) g.fillRect(right ? 0 : w * 0.72, k * b, w * 0.28, b); }
  (g.fillStyle = 'rgba(90,75,60,.16)'); for (let k = 1; k < rows; k++) g.fillRect(0, k * b, w, 1);
};
const shutter = (g, w, h) => { ground(g, w, h, '#e4e1d8'); (g.fillStyle = 'rgba(80,80,80,.16)'); for (let y = 4; y < h; y += 5) g.fillRect(0, y, w, 1); g.fillRect(0, h - 3, w, 3); };
const grille = (g, w, h) => { ground(g, w, h, '#5d1a1c'); (g.fillStyle = '#321011'); for (let y = 2; y < h; y += 8) for (let x = 2; x < w; x += 8) g.fillRect(x, y, 5, 5); };
/** Stained blocks with the rests of posters and scribble. */
const blocks = (g, w, h) => {
  ground(g, w, h, '#453f3f'); const r = dice(23);
  for (let y = 0; y < h; y += h / 9) for (let x = 0; x < w; x += w / 22) (g.fillStyle = `rgba(${r() < 0.5 ? '30,24,24' : '110,102,98'},${0.05 + 0.16 * r()})`), g.fillRect(x + 1, y + 1, w / 22 - 2, h / 9 - 2);
  for (let k = 0; k < 46; k++) (g.fillStyle = ['#b9b3aa', '#a39c95', '#8d8782', '#c7c2b8'][k % 4]), g.fillRect(w * r(), h * (0.35 + 0.4 * r()), 6 + 16 * r(), 5 + 12 * r());
  (g.strokeStyle = '#a8a3a0'), (g.lineWidth = 2.5); for (let k = 0; k < 3; k++) { g.beginPath(); for (let i = 0; i < 12; i++) g.lineTo(w * (0.08 + 0.3 * k) + i * 7, h * (0.12 + 0.1 * r())); g.stroke(); }
  (g.fillStyle = '#8a2224'); for (const x of [0.03, 0.27, 0.52, 0.77]) g.fillRect(w * x, h * 0.16, 5, h * 0.84), g.fillRect(w * x, h * 0.16, w * 0.05, 5);
};

/** The dark hall under the canopy: more frame and reflection than room. */
const glass = (g, w, h) => {
  ground(g, w, h, '#221c1c'); const r = dice(41), b = w / 10;
  for (let k = 0; k < 10; k++) { (g.fillStyle = ['#1c1a1b', '#232526', '#181516'][k % 3]), g.fillRect(k * b + 4, h * 0.26, b - 8, h * 0.66); (g.fillStyle = 'rgba(190,205,205,.09)'), g.fillRect(k * b + 6 + b * 0.4 * r(), h * 0.3, b * 0.3, h * (0.2 + 0.3 * r())); (g.fillStyle = '#302d2d'), g.fillRect(k * b + 4, h * 0.05, b - 8, h * 0.16); }
  (g.fillStyle = '#6a2022'); for (let k = 0; k <= 10; k += 2) g.fillRect(k * b - 2, 0, 5, h);
};

const FLOORS = [0, 1, 2, 3, 4, 5, 6, 7].map((k) => 8.1 + 2.7 * k), TOP = 29.7, LONG = 35.1, BAYS = 15, B = LONG / BAYS;
const r = dice(71);
const side = (F) => ({
  panes: FLOORS.map((y, k) => [F, 0.15, LONG - 0.15, y + 0.35, y + 2.45, 0.04, BIG, OFFICE, BAYS, k + 1]),
  boards: FLOORS.flatMap((y) => Array.from({ length: BAYS }, (_, i) => i).filter(() => r() < 0.8).map((i) => [F, i * B + 0.16, (i + 1) * B - 0.16, y + (r() < 0.4 ? 1.1 : 0.4), y + 2.42, 0.07, 'shutter'])),
  boxes: [...Array.from({ length: BAYS + 1 }, (_, i) => [F, Math.max(0.02, i * B - 0.09), Math.min(LONG - 0.02, i * B + 0.09), 8.1, 29.3, 0, 0.13, 0x8a3a2c]), ...[...FLOORS, 29.4].map((y) => [F, 0, LONG, y - 0.02, y + 0.3, 0, 0.2, CREAM])],
});
const south = side('TS'), north = side('TN');

const gap = 35.3 / 26;
const fins = (F, long, step, low) => Array.from({ length: Math.floor(long / step) + 1 }, (_, i) => [F, i * step, i * step + 0.14, low(i * step), 8.35, 0, 0.5, RED]);

const slab = {
  name: 'patision-h2 slab', at: AT, seed: 20723, levels: 9, gf: 8.1, fh: 2.7, back: 0, first: 99, paint: PALE, slab: [0.2, CREAM],
  // the long sides are cut in four only to have corners near the ends of the low part
  ring: [[-4.94, -18.6, 1], [-5.446, -3.81, 1], [-13.12, -4.07, 1], [-20.79, -4.33, 1], [-28.46, -4.59, 1], [-36.13, -4.85, 1], [-35.62, -19.64, 1], [-27.95, -19.38, 1], [-20.28, -19.12, 1], [-12.61, -18.86, 1]],
  frames: {
    E: { wall: 0, from: [-1.6, 0.3], to: [33.72, 0.3] }, S: { wall: 0, from: [-6.17, -39.87], to: [-1.6, 0.3] }, W: { wall: 0, from: [31.56, -39.65], to: [-6.17, -39.87] }, N: { wall: 0, from: [33.72, 0.3], to: [31.56, -39.65] },
    TE: { wall: 0, from: [0, 4.4], to: [14.8, 4.4] }, TB: { wall: 0, from: [5.4, 3.9], to: [9.4, 3.9] }, TG: { wall: 0, from: [4.4, 3.2], to: [10.4, 3.2] }, TS: { wall: 0, from: [0, -30.7], to: [0, 4.4] }, TN: { wall: 0, from: [14.8, 4.4], to: [14.8, -30.7] },
  },
  storeys: { 0: [[14.8, 'blind']], 5: [[14.8, 'blind']], ...Object.fromEntries([1, 2, 3, 4, 6, 7, 8, 9].map((k) => [k, [[7.68, 'blind']]])) },
  plain: [['E', 0, null, -0.8, 4.4, 0, DARK], ['S', 0, null, -0.8, 4.4, 0, 0x4d4543], ['W', 0, null, -0.8, 4.4, 0, 0x6d6664], ['N', 0, null, -0.8, 4.4, 0, 0x5d5654], ...['E', 'S', 'W', 'N'].map((F) => [F, 0, null, 4.4, 8.1, 0, GREY])],
  floors: [['E', [[0, 0], [35.32, 0], [33.16, -39.95], [-4.57, -40.17]], 8.1, true, 0x9a958c]],
  panes: [
    ['S', 28, 40, 0.5, 3.1, 0.04, BIG, OFFICE, 6],
    ...Array.from({ length: 26 }, (_, i) => ['E', i * gap + 0.3, (i + 1) * gap - 0.16, 5.1, 7, 0.04, BIG, OFFICE, 1, 1]),
    ...FLOORS.map((y, k) => ['TB', 0.35, 3.65, y + 0.45, y + 2.3, 0.04, BIG, OFFICE, 2, k + 1]),
    ...south.panes, ...north.panes,
  ],
  boxes: [
    ['E', -4.4, 32, 3.3, 4.45, 0.02, 4.6, CREAM], ['E', 32, 32.03, 3.6, 4.2, 3.2, 4.2, 0x2d5f9c],
    ['E', 1.6, 16.4, 7.2, TOP - 0.3, -0.3, 2.9, PALE], ['E', 1.6, 6, 7.2, TOP, 2.9, 4.1, PALE], ['E', 12, 16.4, 7.2, TOP, 2.9, 4.1, PALE], ['E', 7, 11, 7.4, TOP - 0.5, 2.9, 3.6, CREAM],
    ['E', 6, 7, 7.05, 7.22, 0.6, 3.6, RED], ['E', 11, 12, 7.05, 7.22, 0.6, 3.6, RED], ['E', 1.4, 16.6, TOP - 0.28, TOP - 0.02, -31.2, 2.88, CREAM],
    ...fins('E', 35.2, gap, (u) => (u < 32 ? 4.45 : 3.3)), ...fins('N', 39.8, 1.35, () => 3.3), ...fins('S', 40.2, 1.6, () => 3.3),
    ['E', 34.7, 35.3, 3.3, 8.35, 0, 0.3, RED], ['E', 0, 0.5, 4.45, 8.35, 0, 0.3, RED],
    ['S', 2, 41, -0.3, 0.45, 12.5, 12.75, 0xb4aa9a],
    ...south.boxes, ...north.boxes,
  ],
  rails: [['S', 2, 41, 0.45, 1, 12.62, 'bars', 0x23302a]],
  boards: [
    ['TE', 0.02, 4.38, 7.25, TOP - 0.05, 0.03, 'checksA'], ['TE', 10.42, 14.78, 7.25, TOP - 0.05, 0.03, 'checksB'], ['TG', 0.02, 0.98, 7.4, TOP - 0.6, 0.03, 'grille'], ['TG', 5.02, 5.98, 7.4, TOP - 0.6, 0.03, 'grille'],
    ['E', 0.3, 13.1, 0, 3.28, 0.05, 'glass'], ['E', 13.2, 26, 0, 3.28, 0.05, 'glass'], ['E', 26.2, 35.2, 0, 3.28, 0.05, 'blocks'], ['N', 0.1, 9.1, 0, 3.28, 0.05, 'blocks'], ['N', 9.1, 18.1, 0, 3.28, 0.05, 'blocks'],
    ...[0, 2, 3, 5, 6].map((k) => ['TB', 0.4, 1.95, FLOORS[k] + 0.9, FLOORS[k] + 2.28, 0.07, 'shutter']), ...[1, 3, 4, 6].map((k) => ['TB', 2.05, 3.6, FLOORS[k] + 0.7, FLOORS[k] + 2.28, 0.07, 'shutter']),
    ...south.boards, ...north.boards,
  ],
  pictures: { checksA: [132, 672, checks(5)], checksB: [132, 672, checks(8)], shutter: [80, 72, shutter], grille: [32, 512, grille], blocks: [630, 230, blocks], glass: [700, 180, glass] },
  glows: [['E', 13, 1.6, 3.4, 5, 2.4, 1.2]],
  street: [
    ['plane', 'E', 16.5, 7.6, 0.8], ['mulberry', 'E', 24.6, 7, 0.55], ['plane', 'E', -11, 7.6, 0.45],
    ...[3, 6.5, 10, 13.5, 17, 20.5, 24, 27.5, 31, 34.5, 38].map((u) => ['thicket', 'S', u, 10.6, 0.65]), ...[5, 12, 19, 26, 33, 38.5].map((u) => ['thicket', 'S', u, 7, 0.8]),
    ...[8, 17, 24, 35].map((u, i) => ['mulberry', 'S', u, 8.8 - (i % 2) * 2, 0.9]), ['palm', 'S', 28.5, 9.6, 1.1],
    ...[2, 3.2, 5, 7.4, 9, 16.5, 18, 20.4, 22, 28].map((u) => ['scooter', 'E', u, 1.7, 80]), ['cabinet', 'E', 23.8, 6.4],
    ...[3, 6, 9, 19, 22, 28, 31].map((u) => ['bollard', 'E', u, 7.9]),
  ],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '18_10': { 20723: slab } };
