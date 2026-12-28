// Office block on Μεσογείων, piece 30_20 house 32001. Measured on Mapillary 700142951006308, 951074282263633, 1619216885097124, 1864703877046284, 1341175746402973 and 3118901885045283 (January 2022).
// All photographs stand on the slip road behind the hedge: what is under 4.5 m, and the walls away from it, is guessed.
import { BIG, OFFICE, WINDOW } from './draw.js';

const AT = [3163, -1742];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const WHITE = 0xe4e2dc, GREY = 0x8b8782, TAUPE = 0xa69c92, BLUE = 0x2f6ca8, ORANGE = 0xd98f45, DARK = 0x4c4744, STEEL = 0xc9ccd0;

/** Curtain wall: painted, because the panes of the game are not the strong blue that marks this house from afar. */
const curtain = (seed, cols, rows) => (g, w, h) => {
  const r = dice(seed), f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#2c6db3'), f.addColorStop(0.55, '#3f86c6'), f.addColorStop(1, '#2a5f9e'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  const a = w / cols, b = h / rows;
  for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) (g.fillStyle = r() < 0.5 ? `rgba(12,40,90,${0.28 * r()})` : `rgba(170,210,240,${0.26 * r()})`), g.fillRect(x * a, y * b, a, b);
  (g.fillStyle = 'rgba(18,44,84,.75)'); for (let x = 0; x <= cols; x++) g.fillRect(x * a - 1, 0, 2, h); for (let y = 0; y <= rows; y++) g.fillRect(0, y * b - 1, w, 2);
};
const orange = (g, w, h) => {
  g.fillStyle = '#d98f45', g.fillRect(0, 0, w, h);
  (g.fillStyle = 'rgba(90,50,20,.55)'); for (let k = 1; k < 11; k++) g.fillRect(0, (h * k) / 11, w, 2);
  for (let k = 0; k < 5; k++) { const y = h * (0.1 + 0.165 * k); (g.fillStyle = '#8d8a86'), g.beginPath(), g.arc(w * 0.43, y, w * 0.062, 0, 7), g.fill(), (g.fillStyle = '#20262c'), g.beginPath(), g.arc(w * 0.43, y, w * 0.047, 0, 7), g.fill(); }
};
const port = (g, w, h) => { g.fillStyle = '#e4e2dc', g.fillRect(0, 0, w, h); (g.fillStyle = '#9a9894'), g.beginPath(), g.arc(w / 2, h / 2, w * 0.46, 0, 7), g.fill(), (g.fillStyle = '#20262c'), g.beginPath(), g.arc(w / 2, h / 2, w * 0.36, 0, 7), g.fill(); };

/** White blinds behind greenish glass: the only storey one sees into from the slip road. */
const blinds = (g, w, h) => {
  const r = dice(9); (g.fillStyle = '#1f5f60'), g.fillRect(0, 0, w, h);
  for (let k = 0; k < 4; k++) { const x = (w * k) / 4 + 5, a = w / 4 - 10, f = g.createLinearGradient(x, 0, x + a, h); f.addColorStop(0, k === 2 ? '#3b4a48' : '#c9d8d3'), f.addColorStop(1, k === 2 ? '#1d2625' : '#9fb9b3'), (g.fillStyle = f), g.fillRect(x, 6, a, h - 12); (g.fillStyle = `rgba(255,255,255,${0.1 + 0.2 * r()})`), g.fillRect(x + a * 0.15, 6, a * 0.25, h - 12); }
};
// its lettering cannot be read in any photograph
const sign = (g, w, h) => { (g.fillStyle = '#24211f'), g.fillRect(0, 0, w, h); (g.fillStyle = '#d9d5cf'); for (let k = 0; k < 6; k++) g.fillRect(w * (0.12 + 0.13 * k), h * 0.25, w * 0.08, h * 0.24); g.fillRect(w * 0.45, h * 0.62, w * 0.42, h * 0.08); };

const GF = 4.8, FH = 3.3, UNDER = 21.3, TOP = 27.9, OUT = 1.6;
const bands = [11.1, 14.4, 17.7];
/** White parapets with a thin rail on them; `lift` keeps the tops of two walls from flickering where they cross. */
const parapets = (f, a, z, lift) => bands.map((y) => [f, a, z, y + lift, y + 1.45 + lift, 0, 1.4, WHITE]);
const handrails = (f, a, z) => bands.map((y) => [f, a, z, y + 1.45, 0.4, 1.3, 'bars', STEEL]);
const strips = (f, a, z, n) => [12.55, 15.85, 19.15].map((y, k) => [f, a, z, y - 0.1, y + 2, 0.04, BIG, OFFICE, n, k + 3]);
const tiles = (f, a, z, n, y0, y1, name) => Array.from({ length: n }, (_, k) => [f, a + ((z - a) * k) / n, a + ((z - a) * (k + 1)) / n, y0, y1, OUT + 0.04, k % 2 && name === 'blue1' ? 'blue2' : name]);

const offices = {
  name: 'mesogion-h20 offices', at: AT, seed: 32001, levels: 8, gf: GF, fh: FH, back: 0, first: 9, paint: TAUPE, slab: [0.1, 0xa69c92],
  // the corner at half length is on the straight wall: what stands before a wall may be 20 m at most from a corner
  ring: [[-36.0, -25.7, 2], [-17.2, -34.8, 1], [-8.5, -17.3, 1], [0.2, 0.2, 1], [10.2, 4.7, 1], [14.1, 14.7, 1], [10.4, 25.5, 2], [-3.1, 21.1, 0], [-15.6, 16.0, 2]],
  // G is the garden wall: it runs with the slip road, not with the house
  frames: { B: { wall: 0 }, L: { wall: 2, from: [0, 0], to: [39.04, 0] }, M: { wall: 3 }, R: { wall: 4 }, S: { wall: 5 }, C: { wall: 6 }, D: { wall: 8 }, end: { wall: 2, from: [19.5, 2.2], to: [19.5, 0] }, G: { wall: 3, from: [-12.83, 1.09], to: [32.9, 25.86] } },
  storeys: { 0: [[20.87, 'blind']], 1: [[19.55, 'blind']], 2: [[19.55, 'blind']], 3: [[11.03, 'blind']], 4: [[10.7, 'blind']], 5: [[11.48, 'blind']], 6: [[14.13, 'blind']], 8: [[46.49, 'blind']] },
  plain: [['L', 0, null, -0.8, GF, 0, 0xbdb39f], ['M', 0, null, -0.8, GF, 0, 0xbdb39f], ['R', 0, null, -0.8, GF, 0, 0xc9c4b8], ['S', 0, null, -0.8, GF, 0, 0xc9c4b8], ['B', 0, null, -0.8, GF, 0, TAUPE], ['C', 0, null, -0.8, GF, 0, TAUPE], ['D', 0, null, -0.8, GF, 0, TAUPE]],
  panes: [
    ...strips('L', 0.2, 17.3, 9), ...strips('M', 0.2, 10.8, 6), ...strips('R', 7.7, 10.6, 2),
    ['L', 22.2, 23.2, 0.2, UNDER, 0.05, BIG, OFFICE, 1, 2],
    ...[1, 2, 3, 4, 5].map((k) => ['L', 36.2, 38.9, GF + FH * k - 2.1, GF + FH * k - 0.5, 0.04, BIG, OFFICE, 2, k]),
    ...[1, 2, 3, 4, 5, 6].flatMap((k) => [['B', 1, 19.8, GF + FH * k - 2.3, GF + FH * k - 0.7, 0.04, WINDOW, 0, 8, k], ['C', 1, 13, GF + FH * k - 2.3, GF + FH * k - 0.7, 0.04, WINDOW, 0, 5, k], ['D', 1, 45, GF + FH * k - 2.3, GF + FH * k - 0.7, 0.04, WINDOW, 0, 16, k]]),
  ],
  boxes: [
    ['L', 0, 19.5, 8.1, 11, 0, 2.2, GREY], ['M', -0.7, 11.03, 8.08, 10.98, 0, 2.2, GREY], ['R', 3, 11.4, 8.1, 11, 0, 2.2, GREY], ['L', 17.4, 19.5, -0.8, 8.1, 0, 2.2, GREY],
    ['L', 0, 17.4, -0.8, 8.1, 0, 1.7, 0xbdb39f], ['M', -0.7, 11.03, -0.8, 8.08, 0, 1.7, 0xbdb39f], ['R', 7.5, 11.4, -0.8, 8.1, 0, 1.7, 0xbdb39f],
    ...parapets('L', 0, 17.5, 0), ...parapets('M', -0.55, 11.03, 0.02), ...parapets('R', 7.5, 11.25, 0),
    ['R', 0, 7.5, -0.8, UNDER, 0, 0.5, WHITE], ['S', 0, 11.65, -0.8, UNDER, 0, 0.5, WHITE],
    ['L', 0, 36, UNDER, TOP, 0, OUT, BLUE], ['M', -0.65, 11.03, UNDER, TOP - 0.02, 0, OUT, BLUE], ['R', -0.58, 11.35, UNDER, TOP, 0, OUT, BLUE], ['S', 0, 12.06, UNDER, TOP - 0.02, 0, OUT, BLUE],
    ['L', 0, 30, UNDER - 0.12, UNDER, 0, OUT - 0.03, DARK], ['M', -0.6, 11.03, UNDER - 0.14, UNDER, 0, OUT - 0.03, DARK], ['R', -0.5, 11.3, UNDER - 0.12, UNDER, 0, OUT - 0.03, DARK], ['S', 0, 12, UNDER - 0.14, UNDER, 0, OUT - 0.03, DARK],
    ['L', 29, 30, -0.8, UNDER, 0, OUT, TAUPE], ['L', 30, 36, -0.8, UNDER, 0, OUT, BLUE],
    ['L', 36, 39.04, 24.6, TOP - 0.02, 0, 1.2, BLUE], ...[8.1, 14.7, 21.3].map((y) => ['L', 36, 39.04, y - 0.3, y + 0.8, 0, 1, GREY]),
    ['G', 0, 52, -0.8, 1.1, -0.25, 0, 0xd0c9b6], ['G', 0, 0.25, -0.8, 1.08, -9, -0.25, 0xd0c9b6], ['G', 51.75, 52, -0.8, 1.08, -5, -0.25, 0xd0c9b6],
  ],
  floors: [['G', [[0.2, -0.2], [51.8, -0.2], [51.8, -5], [30, -9], [22, -12.5], [0.2, -9]], 0.95, false, 0x5d5140]],
  rails: [...handrails('L', 0, 17.4), ...handrails('M', -0.5, 11), ...handrails('R', 7.6, 11.2), ['G', 0, 28.3, -0.1, 0.95, 3.2, 'bars', 0x3b4a42]],
  hedges: [['G', 0.5, 17, -1, 3], ['G', 17, 30, -1, 3.4], ['G', 30, 51.5, -1, 2.6]],
  boards: [
    ...tiles('L', 0, 36, 6, UNDER, TOP, 'blue1'), ...tiles('L', 30, 36, 1, 0, UNDER, 'tall'), ...tiles('M', 0.65, 9.8, 2, UNDER, TOP, 'blue1'), ...tiles('R', -0.56, 11.3, 2, UNDER, TOP, 'blue1'), ...tiles('S', 0, 12, 2, UNDER, TOP, 'blue1'),
    ...[1.7, 6.93, 12.16].map((u) => ['L', u, u + 5.23, GF, 8.08, 1.74, 'blinds', 0.06]), ...[-0.6, 4.4].map((u) => ['M', u, u + 5, GF, 8.06, 1.74, 'blinds', 0.06]), ['R', 7.6, 11.3, GF, 8.08, 1.74, 'blinds', 0.06], ['end', 0.2, 2, 8.9, 10.1, 0.05, 'sign', 0.2],
    ['L', 23.2, 29, 0, UNDER - 0.12, 0.06, 'orange'], ...[9.8, 13.1, 16.4].map((y) => ['R', 5.3, 6.1, y + 2, y + 2.8, 0.54, 'port']),
  ],
  pictures: { blinds: [420, 264, blinds], sign: [150, 100, sign], blue1: [360, 396, curtain(5, 5, 6)], blue2: [360, 396, curtain(23, 5, 6)], tall: [240, 852, curtain(41, 5, 19)], orange: [232, 848, orange], port: [64, 64, port] },
  street: [
    ['clear', 'L', 24.9, 10.8, 1.5, 'tree'], ['clear', 'L', 33.3, 9.6, 1.5, 'tree'],
    ...[[7.5, 0.9], [13, 0.75], [17.5, 0.75], [21.8, 0.75], [27.4, 0.9], [46.3, 0.9], [52.3, 0.8]].map(([u, size]) => ['mulberry', 'G', u, 2.5, size]),
    // shrubs are counted from wall M: behind the garden wall G they would lie inside a front
    ['bush', 'M', -6.7, 2.4, 1.2], ['bush', 'M', -3.1, 4.1, 1.1], ['bush', 'M', 1, 6.1, 1.2], ['palm', 'S', 8, 4, 1],
  ],
};

export const PORTRAITS = { '30_20': { 32001: offices } };
