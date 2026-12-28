// Υμηττού, the long white three-storey house with the cut corner. Measured on Mapillary 5510721232289092 and 159131903134701 (November 2021), 176398714921953 and 3191787851135527 (July 2022).
// The map gives it seven storeys and a sharp corner; the photographs show three, and a narrow third face with the signs of the car park.
import { CLOTHES, DOOR, SHOP, SMALL, ground, plate, says } from './draw.js';

const AT = [1232, 938];
const WHITE = 0xf3f1ec, TRIM = 0xf5f2ea, PEACH = 0xdba488, GREY = 0xa39c95, STONE = 0xc9c4bb, IRON = 0x24221f, CLOTH = 0xcbc8c3;
const cloth = '#cbc8c3', INK = '#4a4a4e';

const curl = (g, x, y, r, turn) => { g.beginPath(); for (let k = 0; k <= 30; k++) { const a = turn + k * 0.3, q = r * (1 - k / 34); g.lineTo(x + q * Math.cos(a), y + q * Math.sin(a)); } g.stroke(); };
const vine = (g, w, h, low) => {
  (g.strokeStyle = '#d9d7d2'), (g.lineWidth = w * 0.022);
  g.beginPath(), g.moveTo(w * 0.1, h * low), g.bezierCurveTo(w * 0.9, h * (low - 0.2), w * 0.1, h * 0.35, w * 0.6, h * 0.04), g.stroke();
  for (const [x, y, r, t] of [[0.2, low - 0.02, 0.17, 0], [0.62, low - 0.12, 0.2, 2], [0.36, low - 0.26, 0.14, 4], [0.76, low + 0.02, 0.15, 1]]) curl(g, w * x, h * y, w * r, t);
};
const poster = (name) => (g, w, h) => {
  ground(g, w, h, '#131315');
  if (name) {
    (g.strokeStyle = '#d9d7d2'), (g.lineWidth = w * 0.024); for (const [x, y, r, t] of [[0.2, 0.09, 0.15, 0], [0.13, 0.24, 0.11, 2], [0.24, 0.35, 0.13, 4], [0.1, 0.46, 0.08, 1], [0.14, 0.9, 0.1, 3], [0.34, 0.95, 0.08, 5]]) curl(g, w * x, h * y, w * r, t);
    g.save(), g.transform(1, 0, -0.22, 1, h * 0.092, 0), says(g, 'Ths', w * 0.58, h * 0.42, w * 0.7, 'brush', w * 0.5, '#f1efea'), g.restore();
  } else vine(g, w, h, 0.85), g.save(), g.translate(w, 0), g.scale(-1, 1), vine(g, w, h, 0.7), vine(g, w, h, 1), g.restore();
};
const flag = (g, w, h) => { ground(g, w, h, '#151517'), says(g, 'Ths', w / 2, h * 0.5, w * 0.8, 'brush', w * 0.5, '#efede8'); };
/** Dress forms without heads, as they stand in the window. */
const forms = (n, wear) => (g, w, h) => {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#8d9a90'), f.addColorStop(0.45, '#4b524d'), f.addColorStop(1, '#a3834f'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = '#f6f0dc'); for (let k = 0; k < 4; k++) g.fillRect(w * (0.2 + 0.18 * k), h * 0.04, w * 0.06, h * 0.012);
  for (let k = 0; k < n; k++) {
    const x = w * ((k + 0.75) / (n + 0.5)), b = w * 0.075;
    (g.fillStyle = '#c9ab8c'), g.fillRect(x - b * 0.7, h * 0.7, b * 0.5, h * 0.24), g.fillRect(x + b * 0.2, h * 0.7, b * 0.5, h * 0.24), g.fillRect(x - b * 0.2, h * 0.44, b * 0.4, h * 0.05);
    (g.fillStyle = wear[k % wear.length]), g.beginPath(), g.moveTo(x - b, h * 0.48), g.lineTo(x + b, h * 0.48), g.lineTo(x + b * 0.7, h * 0.6), g.lineTo(x + b * 1.2, h * 0.76), g.lineTo(x - b * 1.2, h * 0.76), g.lineTo(x - b * 0.7, h * 0.6), g.fill();
  }
  says(g, 'Ths', w * 0.5, h * 0.27, w * 0.4, 'brush', w * 0.2, '#1a1b1b');
  (g.strokeStyle = '#d5d2ca'), (g.lineWidth = 6), g.strokeRect(0, 0, w, h);
};
/** The window panes of the game come with much wall round them: these openings are narrow, with the shutter down flush in a deep reveal. */
const shutter = (g, w, h) => {
  ground(g, w, h, '#6f6a60'), (g.fillStyle = '#b3ad9c'), g.fillRect(w * 0.1, h * 0.07, w * 0.85, h * 0.93);
  (g.fillStyle = '#979180'); for (let y = h * 0.09; y < h; y += 5) g.fillRect(w * 0.1, y, w * 0.85, 1.5);
  (g.fillStyle = 'rgba(40,36,30,.35)'), g.fillRect(w * 0.1, h * 0.07, w * 0.85, h * 0.06);
};
const parking = (g, w, h) => {
  ground(g, w, h, '#2f86b8'), (g.fillStyle = '#1d5f9e'), g.fillRect(w * 0.1, h * 0.05, w * 0.8, h * 0.5), says(g, 'P', w / 2, h * 0.31, w * 0.7, 'plain', h * 0.42, '#f4f5f3', 800);
  (g.fillStyle = '#d9e4e6'), g.fillRect(w * 0.1, h * 0.62, w * 0.8, h * 0.3), (g.fillStyle = '#2f86b8'), g.beginPath(), g.moveTo(w * 0.75, h * 0.68), g.lineTo(w * 0.75, h * 0.86), g.lineTo(w * 0.28, h * 0.77), g.fill();
};
const oval = (g, w, h) => {
  ground(g, w, h, '#e3b51c'), says(g, 'P', w * 0.4, h * 0.53, w * 0.4, 'plain', h * 0.86, '#1d2a5c', 800);
  (g.strokeStyle = '#1d2a5c'), (g.lineWidth = h * 0.08), g.beginPath(), g.moveTo(w * 0.8, h * 0.3), g.lineTo(w * 0.8, h * 0.65), g.lineTo(w * 0.6, h * 0.65), g.stroke();
};

const rows = [[5.4, 7.4, 1], [9.2, 10.8, 2]], slabs = [4.68, 8.86];
const windows = (front, us, wide) => rows.flatMap(([a, b]) => us.map((u) => [front, u, u + wide, a, b, 0.04, 'shutter']));
const doors = (front, us, wide) => rows.flatMap(([, b, k]) => us.map((u) => [front, u, u + wide, slabs[k - 1] + 0.2, b, 0.04, 'shutter']));
const sills = (front, us, wide, col) => rows.flatMap(([a]) => us.map((u) => [front, u - 0.1, u + wide + 0.1, a - 0.14, a, 0, 0.12, col]));
const balcony = (front, u0, u1, out) => slabs.map((y) => [front, u0, u1, y, y + 0.18, 0, out, TRIM]);
const irons = (front, u0, u1, out) => slabs.map((y) => [front, u0 + 0.04, u1 - 0.04, y + 0.18, 0.95, out - 0.05, 'ornate', IRON]);
const brackets = (front, us) => slabs.flatMap((y) => us.map((u) => [front, u, u + 0.2, y - 0.35, y, 0, 0.55, TRIM]));
const M = [2.2, 4.4, 9, 11.2, 13.1, 15.2, 20.4], S = [2.1, 7.6, 10];

const white = {
  name: 'imittou-h6 white', at: AT, seed: 13812, levels: 3, gf: 4.5, fh: 4.25, back: 0, first: 1, sun: true, paint: WHITE, slab: [0.2, TRIM], worn: 0.12,
  ring: [[-10.1, -13.8, 1], [1.99, 3.09, 1], [1.46, 6.65, 1], [-16.7, 19.5, 0], [-30.3, 0.4, 0]],
  frames: { S: { wall: 0 }, C: { wall: 1 }, M: { wall: 2 } },
  storeys: { 0: [[11.8, 'blind'], [20.77, 'blind', { tint: PEACH }]], 1: [[3.6, 'blind']], 2: [[22.25, 'blind']] },
  plain: [['S', 0, 11.8, -0.8, 2, 0, GREY], ['S', 0, 11.8, 2, 4.5, 0, WHITE], ['S', 11.8, null, -0.8, 4.5, 0, STONE], ['C', 0, null, -0.8, 4.5, 0, WHITE], ['M', 0, null, -0.8, 4.5, 0, WHITE]],
  panes: [
    ['S', 12.3, 14, 0.2, 3.3, 0.05, SHOP, SMALL], ['S', 14.5, 16.4, 0, 3.3, 0.05, DOOR], ['S', 17.4, 19.4, 0.2, 3.3, 0.05, SHOP, SMALL], ['C', 1.1, 2.5, 0, 3.6, 0.05, DOOR],
    ...[[1.6, 3.4], [4.1, 6], [6.7, 8.5], [11.1, 12.8], [13.4, 15.1], [15.4, 17.1], [17.8, 19.2], [19.9, 21.7]].map(([a, b]) => ['M', a, b, 0.2, 3.7, 0.05, SHOP, CLOTHES]), ['M', 9.1, 10.6, 0, 3, 0.05, DOOR],
  ],
  boxes: [
    ...[['S', 0, 11.8, 0], ['C', 0, 3.6, 0.01], ['M', 0, 22.25, 0.02]].flatMap(([f, a, b, d]) => [[f, a, b, 4.3 + d, 4.5 + d, 0, 0.16, TRIM], [f, a, b, 8.55 + d, 8.7 + d, 0, 0.1, TRIM], [f, a, b, 12.2 + d, 12.32 + d, 0, 0.1, TRIM], [f, a, b, 12.8 + d, 13.05 + d, 0, 0.3, TRIM]]),
    ['S', 11.8, 20.77, 3.55, 3.8, 0, 0.2, STONE], ['S', 11.8, 20.77, 4.31, 4.49, 0, 0.14, STONE], ['S', 11.8, 20.77, 8.56, 8.69, 0, 0.1, PEACH], ['S', 11.8, 20.77, 12.81, 13.04, 0, 0.3, TRIM],
    ...[11.85, 14.05, 16.55, 19.5].map((u) => ['S', u, u + 0.35, -0.8, 3.55, 0, 0.12, STONE]), ...[0.7, 3.5, 6.1, 10.7, 17.25, 19.3].map((u) => ['M', u, u + 0.35, -0.8, 4.3, 0, 0.1, TRIM]),
    ...sills('M', M, 0.9, TRIM), ...sills('S', [...S, 12.6], 0.95, TRIM), ...S.map((u) => ['S', u, u + 0.95, 4.62, 5.2, 0, 0.03, PEACH]), ...S.map((u) => ['S', u, u + 0.95, 8.8, 9.02, 0, 0.03, PEACH]),
    ['S', 0, 11.8, 4.02, 4.29, 0, 0.03, PEACH], ['S', 9.62, 9.74, -0.6, 12.2, 0, 0.13, 0xc3bfb6],
    ...balcony('S', 3.9, 7, 1), ...brackets('S', [4.3, 6.4]), ...balcony('S', 14.3, 20.7, 1.1), ...brackets('S', [14.7, 17, 19.8]),
    ...balcony('M', 5.7, 8.6, 0.9), ...brackets('M', [6.1, 8]), ...balcony('M', 16.7, 19.8, 0.9), ...brackets('M', [17.1, 19.2]), ...balcony('C', 0.3, 3.3, 0.95), ...brackets('C', [0.7, 2.7]),
  ],
  rails: [...irons('S', 3.9, 7, 1), ...irons('S', 14.3, 20.7, 1.1), ...irons('M', 5.7, 8.6, 0.9), ...irons('M', 16.7, 19.8, 0.9), ...irons('C', 0.3, 3.3, 0.95), ['M', 0.5, 20.5, -0.1, 0.95, 5.9, 'bars', IRON]],
  cloths: [['M', 0.9, 6.3, 3.85, 1.7, 1.55, CLOTH], ['M', 6.5, 9, 3.85, 1.6, 1.5, CLOTH], ['M', 10.5, 13.2, 4.1, 1.7, 1.8, CLOTH], ['M', 13.35, 17.6, 4.1, 1.7, 1.8, CLOTH], ['S', 1.1, 4, 4.25, 0.7, 0.3, 0xc9b3a0]],
  boards: [
    ...windows('M', M, 0.9), ...doors('M', [6.7, 17.8], 0.9), ...windows('S', [...S, 12.6], 0.95), ...doors('S', [4.9, 15.4, 17.4, 19.4], 1),
    ['M', 1.5, 5.6, 3.87, 4.28, 0.1, 'celestino', 0.1], ['M', 6.7, 8.8, 2.5, 2.8, 0, 'calzedonia', 0, 'cloth'], ['M', 10.7, 13, 2.45, 2.85, 0, 'intimissimi', 0, 'cloth'], ['M', 14.2, 16.8, 2.65, 3.25, 0, 'isabelle', 0, 'cloth'],
    ['S', 1.4, 3.8, 0.3, 3.95, 0.05, 'three', 0.2], ['S', 4.4, 6.55, 0.3, 3.95, 0.05, 'two', 0.2], ['S', 7.15, 9.25, 0.3, 3.95, 0.05, 'ths'], ['S', 9.85, 11.35, 0.3, 3.95, 0.05, 'vine'],
    ['C', 0.15, 0.9, 2.3, 3.8, 0.12, 'flag'], ['C', 2.7, 3.45, 2.3, 3.8, 0.12, 'flag'], ['C', 1.15, 2.45, 4.9, 7.6, 0.06, 'parking'], ['C', 1.15, 2.45, 9.1, 11.5, 0.06, 'parking'], ['S', 16.7, 18.6, 3.75, 4.45, 1.2, 'oval', 0.2],
  ],
  pictures: {
    shutter: [60, 130, shutter],
    celestino: plate(410, 42, '#22232b', [['celestino', 0.52, 'plain', 34, '#e4e4e4']]), calzedonia: plate(210, 36, cloth, [['CALZEDONIA', 0.52, 'plain', 22, INK]]), intimissimi: plate(230, 46, cloth, [['intimissimi', 0.5, 'plain', 32, INK]]), isabelle: plate(260, 70, cloth, [['Isabelle', 0.52, 'slab', 52, INK]]),
    three: [240, 365, forms(3, ['#b9604f', '#3a3d45', '#cdb98f'])], two: [215, 365, forms(2, ['#8c5a4a', '#c9a878'])], ths: [252, 438, poster(true)], vine: [180, 438, poster(false)], flag: [75, 150, flag], parking: [104, 208, parking], oval: [190, 72, oval],
  },
  street: [['clear', 'M', 11.4, 5.8, 1.5, 'tree'], ['clear', 'M', 20.9, 5.8, 1.5, 'tree'], ['mulberry', 'M', 6.9, 3.8, 1], ['mulberry', 'M', 13.65, 3.8, 0.55], ['mulberry', 'M', 18.5, 3.8, 1], ['mulberry', 'M', 21.4, 3.8, 0.8]],
  glows: [['S', 4, 1.2, 3.4, 2.4, 2, 1.2], ['M', 12, 1.3, 3, 2.6, 2, 1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '22_30': { 13812: white } };
