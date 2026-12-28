// Λεωφόρος Μεσογείων, the dark-blue glass offices with the deep cantilevers and the round column. Measured on Mapillary 1381092885662514 and 141079318383840 (December 2021).
// The "ground floor" of the portrait reaches up to the top block: only that block fills the outline of the map, and everything under it stands back on frames of its own.
import { BIG, OFFICE } from './draw.js';

const AT = [3139, -1701];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
/** Mirror glass in a grid. trees: the park across the avenue, as the lower panes reflect it. */
const mirror = (cols, rows, seed, top, foot, trees) => (g, w, h) => {
  const r = dice(seed), f = g.createLinearGradient(0, 0, w * 0.25, h); f.addColorStop(0, top), f.addColorStop(1, foot), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  const a = w / cols, b = h / rows;
  for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) { const k = r(); (g.fillStyle = k < 0.5 ? `rgba(12,28,56,${0.16 * r()})` : `rgba(190,222,245,${0.07 * r()})`), g.fillRect(x * a, y * b, a, b); if (k > 0.985) (g.fillStyle = '#1d3354'), g.fillRect(x * a, y * b, a, b); }
  if (trees) for (let k = 0; k < 260; k++) { const x = r() * w, up = (0.16 + 0.12 * Math.sin(x / 47)) * h * r(); (g.fillStyle = ['rgba(24,40,44,.55)', 'rgba(38,58,52,.5)', 'rgba(20,32,48,.5)'][k % 3]), g.beginPath(), g.arc(x, h - up, 3 + 8 * r(), 0, 7), g.fill(); }
  (g.fillStyle = '#1b2a40'); for (let x = 0; x <= cols; x++) g.fillRect(x * a - 0.8, 0, 1.6, h); for (let y = 0; y <= rows; y++) g.fillRect(0, y * b - 0.8, w, 1.6);
};
/** The bank's panes have milky film up to above a man's head, so no room is seen behind them. */
const frost = (n) => (g, w, h) => {
  const f = g.createLinearGradient(0, 0, w * 0.2, h); f.addColorStop(0, '#2d5a6c'), f.addColorStop(0.3, '#4d8590'), f.addColorStop(1, '#6f9fa2'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = 'rgba(16,34,48,.45)'), g.fillRect(0, 0, w, h * 0.2), (g.fillStyle = '#1f4d78'); for (let k = 0; k <= n; k++) g.fillRect((w * k) / n - 3, 0, 6, h); g.fillRect(0, h - 5, w, 5);
};
function atm(g, w, h) { (g.fillStyle = '#e0b02c'), g.fillRect(0, 0, w, h), (g.fillStyle = '#28405f'), g.fillRect(w * 0.12, h * 0.3, w * 0.76, h * 0.5), (g.fillStyle = '#a9c4d6'), g.fillRect(w * 0.25, h * 0.36, w * 0.5, h * 0.16); }

const CONC = 0x68666d, SHADE = 0x4d4c53, DARK = 0x353539, NIGHT = 0x1c2430, BLUE = 0x3a648e, WHITE = 0xd9dadb;
const SOFFIT = [[0, 0], [46.4, 0], [46.8, -13.3], [20, -13], [-13.5, -12.1]];
const pier = (u, mid) => [['E', u, u + 0.6, 20.1, 25.4, 0, 0.45, CONC], ['E', u + 0.6, u + 1.1, 20.3, 25.1, 0, 0.2, mid], ['E', u + 1.1, u + 1.7, 20.1, 25.4, 0, 0.45, CONC]];
const lowPier = (u) => [['E', u, u + 0.6, 7.2, 13, -2, -1.6, CONC], ['E', u + 0.6, u + 1.1, 7.4, 12.8, -2, -1.8, DARK], ['E', u + 1.1, u + 1.7, 7.2, 13, -2, -1.6, CONC]];
const glass = {
  name: 'mesogion-h14 glass', at: AT, seed: 1208, levels: 2, gf: 20.6, fh: 4.4, back: 0, first: 9, paint: SHADE, slab: [0.2, CONC],
  ring: [[20.9, -19.9, 1], [5, 23.8, 1], [-11.2, 32.5, 0], [-0.6, 0.5, 2], [8.4, -25, 0]],
  frames: {
    E: { wall: 0 }, N: { wall: 1 }, B: { wall: 3 },
    G: { wall: 1, from: [2.8, 0], to: [20.1, -14.7] }, K: { wall: 0, from: [11.1, -9.8], to: [35.7, -9.8] },
    R: { wall: 1, from: [13.6, 0], to: [13.6, -2.5] }, Q: { wall: 0, from: [-1.9, -5.05], to: [3, -2.5] }, T: { wall: 0, from: [3, -2.5], to: [35.7, -2.5] },
    F: { wall: 0, from: [4.6, -7], to: [9.2, -2] }, U: { wall: 0, from: [18, -6], to: [35.7, -6] },
  },
  storeys: { 0: [[46.5, 'blind']], 1: [[18.39, 'blind']], 3: [[27.04, 'blind']] },
  plain: [
    ['N', 0, 2.8, -0.8, 20.6, 0, BLUE], ['N', 2.8, 13.6, 17.3, 20.6, 0, SHADE], ['G', 0, null, -0.8, 20.6, 0, NIGHT], ['K', 0, null, -0.8, 20.6, 0, NIGHT], ['B', 0, null, -0.8, 20.6, 0, SHADE],
    ['R', 0, null, 17.3, 20.6, 0, NIGHT], ['Q', 0, null, 17.3, 20.6, 0, NIGHT], ['T', 0, null, 17.3, 20.6, 0, NIGHT], ['F', 0, null, 7.4, 12.8, 0, CONC], ['U', 0, null, -0.8, 7.4, 0, DARK], ['E', 37, null, -0.8, 20.6, 0, NIGHT],
  ],
  panes: [['U', 1, 16.8, 1.1, 3.8, 0.05, BIG, OFFICE, 6], ['E', 38.5, 45.5, 0.1, 3.3, 0.05, BIG, OFFICE, 4]],
  boxes: [
    ['G', 0, 22.7, 3.4, 4.2, 0, 0.3, WHITE], ['G', 0, 22.7, 3.75, 3.92, 0.3, 0.33, 0xd9a92f],
    ['N', 12.2, 13.6, -0.8, 17.3, -6.2, -5, SHADE], ...[2.6, 6.2, 9.8, 13.4].map((y) => ['N', 13.6, 14.6, y, y + 1, -5.6, -4.6, SHADE]),
    ['N', 2.8, 18.4, 17.3, 18.1, -0.4, 0.06, CONC], ['E', 0, 35.7, 17.3, 18.1, -0.4, 0.06, CONC], ['N', 6, 16.6, 16.6, 17.3, -2.4, -1.5, CONC], ['E', 1.2, 35.7, 16.6, 17.3, -2.4, -1.5, CONC],
    ['N', 2.8, 18.4, 20.4, 21.2, 0, 0.08, CONC], ['E', 0, 35.7, 20.4, 21.2, 0, 0.08, CONC], ['N', 0, 2.8, 25, 26.2, -3, 0, BLUE],
    ...pier(0.1, DARK), ...pier(15.4, 0x7a4a3a), ...pier(29, DARK),
    ['E', 9.2, 35.7, 7.4, 12.8, -9.7, -2, CONC], ...lowPier(17.4), ...lowPier(33.6), ['E', 1, 4.6, 7.9, 11.8, -9.7, -7, SHADE],
    ['E', 10, 18, -0.8, 7.4, -9.7, -5, DARK], ['E', 18, 35.7, -0.8, 1, -6, -5.7, WHITE],
    ['E', 35.7, 37, -0.8, 25.2, -9.8, 0.3, SHADE],
  ],
  rounds: [['N', 15.2, -3.6, 1.15, -0.8, 17.3, CONC], ['E', 14.6, -3.6, 0.75, -0.8, 7.4, SHADE], ['E', 14.6, -4, 0.8, 12.8, 17.3, CONC], ['E', 28.6, -4, 0.8, 12.8, 17.3, CONC]],
  floors: [['E', SOFFIT, 20.58, false, DARK], ['E', SOFFIT, 17.3, false, 0x3c3b41], ['E', [[4.6, -7], [9.2, -2], [9.2, -9.8], [4.6, -9.8]], 7.4, false, SHADE]],
  rails: [['N', 13.7, 18.3, 18.1, 0.9, -0.1, 'bars', 0x3a3a3e], ['E', 0.1, 35.6, 18.1, 0.9, -0.1, 'bars', 0x3a3a3e], ['E', -11, 34, -0.1, 0.95, 3.7, 'bars', 0x2c2c2e]],
  boards: [
    ['G', 0, 22.7, 4.2, 17.28, 0.05, 'curtain'], ['K', 0, 24.6, 12.8, 17.28, 0.05, 'dim'],
    ['N', 0.05, 2.78, 0, 13, 0.05, 'strip'], ['N', 0.05, 2.78, 13, 26.15, 0.05, 'strip'],
    ['N', 2.95, 13.5, 18.15, 20.35, 0.1, 'band'], ['N', 2.95, 18, 21.25, 24.8, 0.1, 'high'],
    ['E', 1.9, 15.3, 21.25, 24.8, 0.1, 'high'], ['E', 17.2, 28.9, 21.25, 24.8, 0.1, 'high'], ['E', 30.8, 35.6, 21.25, 24.8, 0.1, 'high2'], ['E', 37.05, 46.4, 20.6, 24.8, 0.05, 'dim2'], ['E', 37.05, 46.4, 4, 20.6, 0.05, 'dim3'],
    ['E', 9.3, 17.3, 8.8, 12.3, -1.95, 'band'], ['E', 19.2, 33.5, 8.8, 12.3, -1.95, 'band'], ['F', 0.1, 6.7, 9.2, 12.1, 0.05, 'dim'], ['E', 1.1, 4.5, 8.7, 11.2, -6.95, 'dim2'],
    ['T', 0, 32.6, 18.1, 20.4, 0.05, 'dim'], ['G', 0.1, 15.5, 0, 3.4, 0.05, 'frost'], ['G', 16.4, 21, 0, 3.4, 0.05, 'frost2'], ['G', 21.1, 22, 0.1, 2.4, 0.1, 'atm', 0.3],
  ],
  pictures: {
    curtain: [690, 400, mirror(24, 12, 7, '#3f74a6', '#1f3f66', true)], strip: [90, 400, mirror(3, 12, 5, '#6496bf', '#40719f')],
    high: [450, 106, mirror(15, 3, 11, '#41709c', '#2b5280')], high2: [150, 106, mirror(5, 3, 13, '#41709c', '#2b5280')], band: [360, 74, mirror(12, 2, 3, '#6a9fc6', '#3c6c98')],
    dim: [400, 80, mirror(20, 3, 9, '#2c4059', '#1c2a3d')], dim2: [240, 106, mirror(9, 3, 15, '#345d86', '#213f62')], dim3: [240, 400, mirror(9, 15, 17, '#264a70', '#17283e')], frost: [500, 112, frost(9)], frost2: [150, 112, frost(3)], atm: [60, 140, atm],
  },
  street: [
    ...[-12.8, -8.1, -3.8, 0.7, 5.2, 9.7, 14.2, 18.7, 23.2, 27.7, 32.2, 36.7, 41.2].map((u, k) => ['plane', 'E', u, 2.9, 0.42 + 0.04 * (k % 3)]),
    ['palm', 'E', 21.5, 0.5, 0.8], ['palm', 'E', 7, 0.5, 0.45], ['bush', 'E', 11.5, 0.6, 1], ['bush', 'E', 13.5, 0.5, 1.1],
  ],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '30_20': { 1208: glass } };
