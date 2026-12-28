// Ιπποκράτους, the buff office block on the corner of the café street, beside the curtain wall with the PARKING blade. Mapillary 515878746805090, 687433006017562, 2976355189290935, 443829547511383, 538348534299800, 4896218563810554 and 691605808652731 (April 2022).
// The map draws a plain corner. In the photos the upper storeys step back there, and the front part stands on pillars over an arcade: hence the two extra walls and the frames of its own below.
// The map gives 16.5 m; two photos from different places agree on about 20, so the storeys are measured from them.
import { BIG, CAFE, DOOR, OFFICE, SMALL, ground, plate, says } from './draw.js';

const AT = [207, -902];
const BUFF = 0x988b75, JOINT = 0x776c58, CREAM = 0xd9d2bd, YELLOW = 0xd8c77c, FRAME = 0xd5d7d4, DARK = 0x34363b, BLACK = 0x1f2023, MINT = 0x6fa595;
// The pavement lies about 0.6 above y 0 here: what stands on it begins there.
const GF = 5.8, FH = 3.35;
const rows = [[7, 9.15], [10.3, 12.3], [13.65, 15.65], [17, 19]];

const ribbon = (front, a, z, n) => rows.flatMap(([y0, y1]) => [
  [front, a - 0.06, z + 0.06, y0 - 0.1, y0, 0, 0.1, FRAME], [front, a - 0.06, z + 0.06, y1, y1 + 0.08, 0, 0.1, FRAME],
  ...Array.from({ length: n + 1 }, (_, k) => { const u = a + ((z - a) * k) / n; return [front, u - 0.045, u + 0.045, y0, y1, 0, 0.09, FRAME]; }),
]);
const glass = (front, a, z, n) => rows.map(([y0, y1], k) => [front, a, z, y0, y1, 0.04, BIG, OFFICE, n, k + 1]);
// A different depth on each wall keeps the ends from flickering where two meet at a corner.
const bands = (front, a, z, o) => [9.35, 19.25].flatMap((y) => [[front, a, z, y, y + 0.27, 0, o, CREAM], [front, a, z, y + 0.27, y + 0.5, 0, o + 0.01, YELLOW], [front, a, z, y + 0.5, y + 0.8, 0, o, CREAM]]);
const joints = (front, z, us) => [...us.map((u) => [front, u - 0.02, u + 0.02, GF, 19.2, 0, 0.025, JOINT]), ...[9.2, 12.95, 16.3].map((y) => [front, 0, z, y - 0.02, y + 0.02, 0, 0.022, JOINT])];

const scrawl = (g, x, y, w, h, n, col, thick) => { (g.strokeStyle = col), (g.lineWidth = thick), (g.lineJoin = 'round'); for (let k = 0; k < n; k++) { const b = w / n, at = (i, j) => [x + b * (k + ((k * 7 + i * 5) % 9) / 9), y + h * (((k * 5 + j * 4) % 7) / 6)]; g.beginPath(), g.moveTo(...at(0, 0)), g.quadraticCurveTo(...at(1, 1), ...at(2, 3)), g.quadraticCurveTo(...at(3, 5), ...at(4, 2)), g.stroke(); } };
function shutter(g, w, h) {
  ground(g, w, h, '#77726a'); (g.fillStyle = '#5b5750'); for (let y = 4; y < h; y += 9) g.fillRect(0, y, w, 2.5);
  scrawl(g, w * 0.06, h * 0.32, w * 0.88, h * 0.5, 5, '#2c2b2c', 20), scrawl(g, w * 0.06, h * 0.32, w * 0.88, h * 0.5, 5, '#b9b7ae', 9);
}
function panels(g, w, h) {
  ground(g, w, h, '#5a2a2a'), (g.fillStyle = '#c9bfae'), g.fillRect(6, h * 0.06, w - 12, h * 0.36), g.fillRect(6, h * 0.5, w - 12, h * 0.44);
  (g.fillStyle = '#8a4a44'); for (let k = 0; k < 9; k++) g.fillRect(w * (0.08 + 0.095 * k), h * 0.17, w * 0.065, h * 0.12);
  says(g, 'ΦΩΤΟΑΝΤΙΓΡΑΦΑ', w / 2, h * 0.64, w * 0.88, 'plain', h * 0.17, '#8a2f2c'), says(g, 'ΣΧΟΛΙΚΑ', w / 2, h * 0.83, w * 0.6, 'plain', h * 0.15, '#8a2f2c');
}
function tariff(g, w, h) {
  ground(g, w, h, '#24368c'), (g.fillStyle = '#f1f2f4'), g.beginPath(), g.moveTo(w * 0.1, h * 0.06), g.lineTo(w * 0.62, h * 0.06), g.lineTo(w * 0.62, h * 0.02), g.lineTo(w * 0.94, h * 0.09), g.lineTo(w * 0.62, h * 0.16), g.lineTo(w * 0.62, h * 0.12), g.lineTo(w * 0.1, h * 0.12), g.fill();
  says(g, '2', w * 0.28, h * 0.38, w * 0.5, 'plain', h * 0.32, '#f1f2f4', 800), says(g, 'P', w * 0.72, h * 0.28, w * 0.4, 'plain', h * 0.18, '#f1f2f4', 800), says(g, 'ΩΡΕΣ', w * 0.72, h * 0.45, w * 0.46, 'plain', h * 0.09, '#f1f2f4');
  says(g, '6€', w * 0.55, h * 0.68, w * 0.8, 'plain', h * 0.24, '#f1f2f4', 800), says(g, '24 ΩΡΕΣ', w * 0.5, h * 0.91, w * 0.88, 'plain', h * 0.1, '#f1f2f4');
}
// What is written there is a slogan: only its strokes are kept.
const parapet = (g, w, h) => { ground(g, w, h, '#1d1e20'), scrawl(g, w * 0.08, h * 0.3, w * 0.84, h * 0.4, 9, '#8d8f8c', 3); };
function neon(g, w, h) { ground(g, w, h, '#17181a'), (g.strokeStyle = '#ffc928'), (g.lineWidth = w * 0.12), g.beginPath(), g.moveTo(w * 0.12, h * 0.05), g.lineTo(w * 0.88, h * 0.95), g.stroke(); }
function vent(g, w, h) { ground(g, w, h, '#b9bab6'), (g.fillStyle = '#4b4c4e'); for (let y = 6; y < h - 4; y += 9) g.fillRect(5, y, w - 10, 4); }
function redvent(g, w, h) { ground(g, w, h, '#6e2a30'), (g.fillStyle = '#33191d'); for (let y = 4; y < h; y += 9) g.fillRect(3, y, w - 6, 4); }

const block = {
  name: 'ippokratous-h2 buff', at: AT, seed: 8002, levels: 5, gf: GF, fh: FH, back: 0, first: 9, paint: BUFF, slab: [0.2, 0xb5a88f], worn: 0.25,
  ring: [[-2.7, 1.7, 0], [-7.6, -6.7, 2], [-5.6, -8.1, 2], [-7.9, -11.9, 2], [-9.8, -10.8, 2], [-12.1, -14.3, 0], [-4.6, -18.9, 1], [2.69, -6.3, 1], [0.33, -4.91, 1], [2.44, -1.31, 1]],
  frames: { I: { wall: 6 }, J: { wall: 7 }, S: { wall: 8 }, F: { wall: 9 }, A: { wall: 9, from: [0, -4.18], to: [5.96, -4.18] }, end: { wall: 9, from: [0, 0], to: [0, -4.18] } },
  storeys: { 6: [[14.56, 'blind']], 7: [[2.74, 'blind']], 8: [[4.17, 'blind']], 9: [[5.96, 'blind']] },
  plain: [['I', 0, 11.3, -0.8, GF, 0, DARK], ['I', 11.3, null, -0.8, GF, 0, BUFF], ['J', 0, null, -0.8, GF, 0, DARK], ['A', 0, null, -0.8, GF, 0, 0x4c4240], ['end', 0, null, -0.8, GF, 0, 0x978a72]],
  panes: [
    ...glass('F', 0.75, 5.7, 5), ...glass('I', 0.25, 14.1, 12),
    ['I', 0.4, 5.4, 4.12, 5.4, 0.04, BIG, CAFE, 3], ['I', 0.4, 5.4, 0.9, 3.8, 0.04, BIG, CAFE, 3], ['I', 5.6, 9.2, 1.75, 3.8, 0.04, BIG, CAFE, 3], ['I', 9.5, 11.1, 0.6, 3.6, 0.04, BIG, CAFE],
    ['I', 11.8, 13.9, 4.45, 5.65, 0.04, BIG, OFFICE, 3], ['I', 12.1, 13.4, 1.05, 3.6, 0.04, DOOR],
    ['J', 0.1, 2.4, 0.9, 3.8, 0.04, BIG, CAFE, 2], ['J', 0.1, 2.4, 4.12, 5.4, 0.04, BIG, CAFE, 2],
    ['A', 3, 4.4, 0.55, 3.2, 0.05, DOOR], ['A', 4.6, 5.9, 0.8, 3.8, 0.05, BIG, CAFE], ['A', 0.2, 2.8, 4.72, 5.38, 0.05, BIG, SMALL, 2], ['F', 1, 5, 20.2, 21.4, -1.46, BIG, OFFICE, 4],
  ],
  boxes: [
    ...ribbon('F', 0.75, 5.7, 5), ...ribbon('I', 0.25, 14.1, 12),
    ...bands('F', 0, 6.02, 0.06), ...bands('S', 0, 4.17, 0.05), ...bands('J', 0, 2.8, 0.06), ...bands('I', 0, 14.56, 0.05),
    ...joints('S', 4.17, [2.1]), ...joints('J', 2.74, [1.37]),
    ['F', 0, 5.96, 19.2, 20.05, -0.2, 0, BUFF], ['S', 0, 4.17, 19.2, 20.04, -0.2, 0, BUFF], ['J', 0, 2.74, 19.2, 20.05, -0.2, 0, BUFF], ['I', 0, 14.56, 19.2, 20.04, -0.2, 0, BUFF],
    ['F', 0.3, 5.6, 19.2, 21.7, -4, -1.5, 0xb08a78], ['F', 0.1, 5.8, 21.7, 21.9, -4.2, -1.1, 0x4f9a86],
    ['F', 0.05, 0.8, -0.8, GF, -0.65, -0.02, 0x9a8d76], ['F', 5.36, 5.94, -0.8, GF, -0.6, -0.02, 0xb0a48c], ['F', 0, 5.96, 5.4, GF, -0.35, -0.01, BUFF], ['S', 0, 4.17, 5.4, GF, -0.35, -0.01, BUFF],
    // The empty frame of a sign, across the pavement from the corner pillar.
    ['F', 5.6, 5.68, 4.4, 5.55, 0.05, 0.13, 0x6e3b30], ['F', 5.6, 5.68, 4.4, 5.55, 1.8, 1.88, 0x6e3b30], ...[4.45, 4.8, 5.15, 5.48].map((y) => ['F', 5.61, 5.67, y, y + 0.06, 0.1, 1.84, 0xd8d6cf]),
    ['I', 0, 0.35, -0.8, 5.5, 0, 0.1, 0xb9b3a2], ['J', 2.44, 2.8, -0.8, 5.5, 0, 0.1, 0xb9b3a2],
    ['I', 0.35, 11.3, 3.84, 4.08, 0, 0.12, BLACK], ['J', 0, 2.44, 3.84, 4.08, 0, 0.12, BLACK], ['I', 0, 11.3, 5.48, GF, 0, 0.1, 0x26282c], ['J', 0, 2.8, 5.48, GF, 0, 0.11, 0x26282c],
    ...[7, 8.45, 9.9].map((u) => ['I', u - 0.02, u + 0.02, 4.1, 5.46, 0, 0.025, 0x24262a]),
    ['I', 0.5, 5.3, 0.9, 1.08, 0.1, 0.55, 0x8a5b36], ['J', 0.1, 2.3, 0.9, 1.08, 0.1, 0.55, 0x8a5b36], ['I', 5.45, 5.6, -0.8, 3.84, 0, 0.12, BLACK], ['I', 9.2, 9.5, -0.8, 3.84, 0, 0.12, BLACK],
    ['I', 11.3, 14.5, 3.75, 4.05, 0, 1.1, 0x4a4b4c], ['I', 11.4, 12, -0.8, 3.75, 0, 0.35, 0xa7a294], ['I', 13.5, 14.2, -0.8, 3.75, 0, 0.35, 0xa7a294],
    ['I', 12, 13.5, -0.8, 1.05, 0, 0.4, 0xb9b2a2], ['I', 12, 13.5, -0.8, 0.83, 0.4, 0.75, 0xb9b2a2],
    ['I', 6.6, 7.5, 6.2, 6.85, 0.05, 0.4, 0xd9d8d2], ['I', 10.2, 11, 6.2, 6.8, 0.05, 0.4, 0xd9d8d2], ['F', 0.9, 1.75, 6.15, 6.8, 0.05, 0.42, 0xd9d8d2],
    ['F', 0.6, 3.6, 0, 1.1, 2.5, 2.95, MINT], ['F', 3.8, 6.4, 0, 1.1, 2.5, 2.95, MINT], ['F', 6.6, 9.4, 0, 1.1, 2.5, 2.95, MINT],
    ['F', 8.75, 9.4, 0, 3.2, 1, 1.08, 0x24368c],
  ],
  floors: [['F', [[0, 0], [5.96, 0], [5.96, -4.18], [0, -4.18]], 5.78, false, 0x8d8069]],
  cloths: [['I', 0, 5.3, 4.05, 2.4, 0.5, 0x26272b], ['I', 5.4, 9.3, 4.02, 1.9, 0.95, 0x2b2d33], ['J', 0.1, 2.7, 4, 1.4, 0.4, 0x2b2c30]],
  hedges: [['F', 0.7, 3.5, 2.72, 1.8], ['F', 3.9, 6.3, 2.72, 1.9], ['F', 6.7, 9.3, 2.72, 1.6]],
  boards: [
    ['A', 0.1, 2.8, 0.5, 3.4, 0.06, 'ippokratous-h2 shutter'], ['A', 0.1, 2.8, 3.45, 4.65, 0.08, 'ippokratous-h2 panels'], ['F', 8.77, 9.38, 1.35, 3.18, 1.11, 'ippokratous-h2 tariff'],
    ['I', 5.6, 9.2, 0.5, 1.72, 0.07, 'ippokratous-h2 parapet'], ['I', 6, 6.55, 1.9, 3, 0.09, 'ippokratous-h2 neon', 0.7],
    ['I', 1.2, 2.4, 2.35, 2.41, 0.09, 'ippokratous-h2 pink', 0.9], ['I', 2.8, 4, 2.42, 2.48, 0.09, 'ippokratous-h2 green', 0.9],
    ['I', 6.2, 6.7, 4.8, 5.15, 0.05, 'ippokratous-h2 vent'], ['I', 9.1, 9.4, 4.15, 5.45, 0.05, 'ippokratous-h2 redvent'],
  ],
  pictures: {
    'ippokratous-h2 shutter': [300, 328, shutter], 'ippokratous-h2 panels': [330, 165, panels], 'ippokratous-h2 tariff': [100, 300, tariff], 'ippokratous-h2 parapet': [360, 122, parapet], 'ippokratous-h2 neon': [55, 110, neon],
    'ippokratous-h2 pink': plate(32, 8, '#ff3f9a', []), 'ippokratous-h2 green': plate(32, 8, '#3dff7a', []), 'ippokratous-h2 vent': [50, 35, vent], 'ippokratous-h2 redvent': [30, 130, redvent],
  },
  glows: [['I', 3, 1.3, 3.4, 3, 2, 1.2], ['I', 7.4, 1.2, 3, 2.6, 2, 1.2]],
  street: [
    ['clear', 'F', 2, 2, 3.5], ['clear', 'F', 7, 2, 3], ['clear', 'I', 3, 1.8, 3], ['clear', 'I', 9, 1.8, 3.5], ['clear', 'I', 13, 0.5, 3.5],
    ['orange', 'F', 0.9, 2.2, 1.2], ['orange', 'F', 4.5, 2.2, 1.2], ['mulberry', 'F', 8.2, 2.2, 0.7], ['orange', 'I', 4.5, 2.7, 0.7],
    ['lamp', 'I', 1.4, 2.7], ['lamp', 'I', 8.4, 2.7], ['bench', 'I', 2.9, 1.5, 0], ['bench', 'I', 7.2, 1.5, 0],
  ],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '18_23': { 8002: block } };
