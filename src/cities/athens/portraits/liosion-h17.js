// The long public building behind the stone garden wall on Λιοσίων. Measured on Mapillary 133891979162181, 1328417284353300 and 1180276262716984 (February 2022).
// Two photographs from different places put its street wall 1.1 m behind the line of the map, so the ring is moved back by that.
import { ground } from './draw.js';

const AT = [-1206, -3822];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

const SHUTTER = '#4d4643', FRAME = '#dcdad3';
/** One wide window of two halves; down: how far each roller shutter is let down, 0 to 1. */
const halves = (down) => (g, w, h) => {
  ground(g, w, h, '#6d5d53');
  down.forEach((d, k) => {
    const x = 5 + (k * (w - 6)) / 2, b = w / 2 - 8, y = 5, t = h - 10;
    const f = g.createLinearGradient(x, y, x + b, y + t); f.addColorStop(0, '#5a6e86'), f.addColorStop(1, '#23292f'), (g.fillStyle = f), g.fillRect(x, y, b, t);
    (g.strokeStyle = FRAME), (g.lineWidth = 6); for (const s of [0, 1]) g.strokeRect(x + 3 + (s * b) / 2, y + 3, b / 2 - 6, t - 6);
    slats(g, x, y, b, t * d);
  });
};
function slats(g, x, y, b, t) { (g.fillStyle = SHUTTER), g.fillRect(x, y, b, t), (g.fillStyle = '#3b3533'); for (let s = y + 5; s < y + t; s += 7) g.fillRect(x, s, b, 1.6); }

function cellar(g, w, h) {
  ground(g, w, h, '#8d7d68'), (g.fillStyle = '#211f20'), g.fillRect(5, 5, w - 10, h - 10), (g.fillStyle = '#77716a');
  for (let k = 1; k < 4; k++) g.fillRect((w * k) / 4 - 3, 5, 6, h - 10);
  (g.fillStyle = '#3f3a37'); for (let x = 12; x < w - 6; x += 12) g.fillRect(x, 5, 2.5, h - 10);
}
function rubble(g, w, h) {
  ground(g, w, h, '#75695c'); const r = dice(23), tones = ['#aca598', '#9c9488', '#b9b1a3', '#928a80', '#a69c8d'];
  const rows = 4, high = (h - 8) / rows;
  for (let k = 0; k < rows; k++) for (let x = -8 - 14 * r(); x < w;) {
    const b = 24 + 20 * r(), y = 8 + k * high, j = () => 5 * r();
    (g.fillStyle = tones[Math.floor(r() * 5)]), g.beginPath(), g.moveTo(x + 5 + j(), y + 1 + j() / 2), g.lineTo(x + b - 6 - j(), y + j() / 2), g.lineTo(x + b - 2, y + high * 0.5 + j()), g.lineTo(x + b - 5 - j(), y + high - 2), g.lineTo(x + 4 + j(), y + high - 1 - j() / 2), g.lineTo(x + 1, y + high * 0.45 + j()), g.closePath(), g.fill();
    x += b;
  }
  (g.fillStyle = '#a99d8b'), g.fillRect(0, 0, w, 7);
}
function cooler(g, w, h) {
  ground(g, w, h, '#d3d0c6'), (g.fillStyle = '#3a3b3c'), g.beginPath(), g.arc(w * 0.38, h * 0.5, h * 0.38, 0, 7), g.fill();
  (g.strokeStyle = '#a9a8a2'), (g.lineWidth = 2); for (const q of [0.14, 0.26]) g.beginPath(), g.arc(w * 0.38, h * 0.5, h * q, 0, 7), g.stroke();
}

const CREAM = 0xd3c09b, LOW = 0xc8b38e, EDGE = 0xc6baa3, STONE = 0x9c8f7c, EARTH = 0x5f5340, IRON = 0x37302c;
const LONG = 37.71, SIDE = 11.1, END = 44, GARDEN = 6.2;
const wide = [[4.1, 6.9], [7.3, 10.05], [10.45, 13.6], [14, 17], [17.5, 20.7], [21.1, 24.3], [24.7, 27.8], [28.3, 31], [31.5, 34.2]];
const above = ['low', 'left', 'left', 'shut', 'shut', 'left', 'low', 'right', 'open'];
const below = ['right', 'shut', 'low', 'shut', 'left', 'low', 'shut', 'right', 'low'];
const short = [[1, 3.9], [4.2, 7.1], [7.4, 10.3]];
const units = [[5.7, 5.35], [8.1, 5.35], [11.9, 5.35], [15.4, 5.35], [20.6, 5.35], [27.9, 5.35], [29, 5.35], [33.9, 5.35], [36.8, 5.35], [5.9, 1.85]];
const bays = Array.from({ length: 7 }, (_, k) => [(END * k) / 7, (END * (k + 1)) / 7]);

const school = {
  name: 'liosion-h17 long', at: AT, seed: 24621, levels: 2, gf: 5.1, fh: 4.1, back: 0, first: 9, paint: CREAM, slab: [0.2, EDGE], worn: 0.3,
  ring: [[-12.7, 0.9, 1], [-2.33, -3.01, 1], [11.07, 32.29, 1], [0.6, 36.2, 1]],
  frames: { E: { wall: 0 }, L: { wall: 1 }, S: { wall: 2 }, B: { wall: 3 }, R: { wall: 1, from: [END, GARDEN], to: [END, -8] } },
  storeys: { 0: [[SIDE, 'blind']], 1: [[LONG, 'blind']], 2: [[SIDE, 'blind']], 3: [[LONG, 'blind']] },
  plain: ['L', 'E', 'S', 'B'].map((f) => [f, 0, null, -0.8, 5.1, 0, LOW, 0.3]),
  boxes: [
    ['L', -1.2, LONG + 1.2, 9.15, 9.42, -0.3, 1.25, EDGE], ['L', -0.9, LONG + 0.9, 5.08, 5.24, 0, 0.95, EDGE],
    ...['E', 'S'].flatMap((f) => [[f, 0, SIDE, 9.16, 9.41, -0.3, 1.2, EDGE], [f, 0, SIDE, 5.09, 5.23, 0, 0.9, EDGE]]),
    ['L', 0, LONG, 1.3, 1.42, 0, 0.1, EDGE], ['L', 0.8, 0.92, -0.4, 9.15, 0, 0.1, 0xb7a88c], ['L', 36.9, 37.02, -0.4, 9.15, 0, 0.1, 0xb7a88c],
    ...wide.map(([, z]) => ['L', z + 0.06, z + 0.34, -0.4, 1.3, 0, 0.1, LOW]),
    ...units.map(([u, y]) => ['L', u - 0.42, u + 0.42, y, y + 0.62, 0.08, 0.42, 0xcfccc2]),
    ['L', 0, END - 0.35, -0.4, 0.3, 0.1, GARDEN - 0.3, EARTH],
    ['L', 0, END, -0.4, 0.92, GARDEN - 0.35, GARDEN, STONE], ['L', END - 0.35, END, -0.4, 0.92, -8, GARDEN - 0.35, STONE],
  ],
  rails: [['L', 0.05, END - 0.1, 0.92, 1, GARDEN - 0.17, 'bars', IRON], ['R', 0.2, 14.1, 0.92, 1, -0.17, 'bars', IRON], ['L', -1.1, LONG + 1.1, 9.42, 0.3, 1.1, 'bars', 0x4a4642]],
  boards: [
    ...wide.flatMap(([a, z], k) => [['L', a, z, 6.4, 7.95, 0.05, above[k]], ['L', a, z, 2.6, 4, 0.05, below[k]], ['L', a, z, 0.35, 1.2, 0.05, 'cellar']]),
    ...['E', 'S'].flatMap((f) => short.flatMap(([a, z], k) => [[f, a, z, 6.4, 7.95, 0.05, ['left', 'low', 'shut'][k]], [f, a, z, 2.6, 4, 0.05, ['shut', 'right', 'low'][k]]])),
    ...units.map(([u, y]) => ['L', u - 0.4, u + 0.4, y + 0.02, y + 0.6, 0.45, 'cooler']),
    ...bays.map(([a, z]) => ['L', a, z, -0.05, 0.92, GARDEN + 0.03, 'rubble']),
    ['R', 0, 7.1, -0.05, 0.92, 0.03, 'rubble'], ['R', 7.1, 14.2, -0.05, 0.92, 0.03, 'rubble'],
  ],
  pictures: { shut: [270, 140, halves([1, 1])], low: [270, 140, halves([1, 0.75])], left: [270, 140, halves([0.12, 0.7])], right: [270, 140, halves([0.75, 0.1])], open: [270, 140, halves([0.15, 0.15])], cellar: [270, 80, cellar], cooler: [80, 58, cooler], rubble: [640, 98, rubble] },
  street: [
    ...[-0.6, 7.9, 16.4, 24.9].map((u) => ['clear', 'L', u, 7.7, 2, 'tree']), ['clear', 'L', 20.6, 1.6, 2, 'tree'],
    ...[[9.5, 1.25], [12.8, 1.3], [17.4, 1.45], [21.2, 1.45], [24.3, 1.35], [26.9, 1.4], [30.3, 1.4], [33.9, 1.35], [37.6, 1.3], [40.8, 1.25]].map(([u, s]) => ['orange', 'L', u, 4.8, s]),
    ['bush', 'L', 4.6, 4.4, 0.8], // The conifer at the corner is dark down to the ground, which the pine of the game, all trunk below, is not.
    ['cypress', 'L', 41.6, 0.6, 1.3], ['cypress', 'L', 42.2, -1.8, 1.4], ['cypress', 'L', 41.2, -4, 1.2], ['cabinet', 'L', 40.2, 6.65],
  ],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '13_11': { 24621: school } };
