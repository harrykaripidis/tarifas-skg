// The corner house with Body Move on the avenue in Παπάγου. Measured on Mapillary 681164180213724, 1236692756948383 and 470888298402618 (all December 2022).
// The photographs lie some 8 m off along the avenue and show the front about 13.5 m wide: the shops are stretched to the 15.1 m of the map, in the same order and proportion.
import { BIG, SMALL, ground, says } from './draw.js';

const AT = [3256, -224];
const CREAM = 0xdccbaa, WHITE = 0xe6e3da, SLAB = 0xd9d3c5, TEAL = 0x2a9476, IRON = 0xb9ae9c, DARK = 0x2b2724;

function flag(g, x, y, w, h) {
  ground2(g, x, y, w, h, '#e9e4e2'), (g.fillStyle = '#a79fa3');
  for (let k = 0; k < 4; k++) g.fillRect(x, y + (h * (2 * k + 1)) / 9, w, h / 9);
  ground2(g, x, y, w * 0.38, h * 0.55, '#a79fa3'), ground2(g, x, y + h * 0.22, w * 0.38, h * 0.11, '#f2eeec'), ground2(g, x + w * 0.15, y, w * 0.07, h * 0.55, '#f2eeec');
}
function ground2(g, x, y, w, h, col) { (g.fillStyle = col), g.fillRect(x, y, w, h); }

function move(g, w, h) {
  ground(g, w, h, '#3b2926');
  says(g, 'ΚΕΝΤΡΟ ΕΛΛΗΝΙΚΟΥ ΡΟΥΧΟΥ', w / 2, h * 0.15, w * 0.92, 'slab', h * 0.17, '#c3ad98');
  ground2(g, w * 0.2, h * 0.35, w * 0.6, h * 0.18, '#c4808a'), says(g, 'ΠΡΑΤΗΡΙΟ', w / 2, h * 0.45, w * 0.3, 'slab', h * 0.14, '#f3e6e2');
  flag(g, w * 0.03, h * 0.32, w * 0.21, h * 0.27), flag(g, w * 0.76, h * 0.32, w * 0.21, h * 0.27);
  says(g, 'BODY MOVE', w / 2, h * 0.81, w * 0.92, 'plain', h * 0.31, '#f4efe9', 800);
  (g.fillStyle = '#d8384c'), g.beginPath(), g.moveTo(w * 0.53, h * 0.57), g.lineTo(w * 0.63, h * 0.57), g.lineTo(w * 0.58, h * 0.71), g.fill();
}
// Its lettering is too blurred in every photograph to be read: strokes only.
function orange(g, w, h) {
  ground(g, w, h, '#cfc6b8'), ground2(g, w * 0.015, h * 0.06, w * 0.2, h * 0.88, '#7d2f35');
  (g.fillStyle = '#dd7348'), g.beginPath(), g.moveTo(w * 0.2, h * 0.4), g.lineTo(w * 0.9, h * 0.12), g.quadraticCurveTo(w * 1.02, h * 0.5, w * 0.9, h * 0.88), g.lineTo(w * 0.2, h * 0.62), g.fill();
  for (const [r, c] of [[0.38, '#58a9d4'], [0.22, '#e8f1f4'], [0.1, '#2f7fb4']]) (g.fillStyle = c), g.beginPath(), g.arc(w * 0.19, h * 0.48, h * r, 0, 7), g.fill();
  (g.fillStyle = '#9a4a34'); for (let k = 0; k < 17; k++) if (k !== 7) g.fillRect(w * (0.36 + 0.032 * k), h * 0.41, w * 0.02, h * 0.17);
  (g.fillStyle = '#f2ece2'); for (let k = 0; k < 6; k++) g.fillRect(w * (0.3 + 0.028 * k), h * 0.75, w * 0.018, h * 0.1);
}
function clothes(g, w, h) {
  ground(g, w, h, '#25211f'), ground2(g, 0, 0, w, h * 0.3, '#37302b'), ground2(g, w * 0.1, h * 0.03, w * 0.12, h * 0.25, '#6d5f50');
  for (let k = 0; k < 8; k++) {
    const x = w * (0.05 + 0.088 * k), c = ['#27364f', '#1d2635', '#c4302f', '#2c3f5c', '#d9d6cf', '#22304a', '#30343a', '#20293a'][k];
    ground2(g, x, h * 0.36, w * 0.07, h * 0.24, c), ground2(g, x + w * 0.01, h * 0.6, w * 0.05, h * 0.16, '#191d26');
  }
  for (let k = 0; k < 13; k++) ground2(g, w * (0.03 + 0.055 * k), h * (0.8 + 0.03 * (k % 2)), w * 0.045, h * 0.09, ['#7d2f3c', '#2c3c63', '#c9c3b8', '#3b3b45'][k % 4]);
  ground2(g, 0, h * 0.93, w, h * 0.07, '#c08a3c'), ground2(g, w * 0.76, h * 0.27, w * 0.24, h * 0.73, '#17130f'), ground2(g, w * 0.84, h * 0.62, w * 0.12, h * 0.34, '#c8862c');
  (g.fillStyle = '#4a433c'); for (const x of [0, 0.36, 0.745, 0.985]) g.fillRect(w * x, 0, w * 0.015, h); g.fillRect(0, h * 0.29, w * 0.76, 5);
}
function open(g, w, h) {
  ground(g, w, h, '#1c1614'), ground2(g, 0, 0, w * 0.06, h, '#7c2a26');
  for (const [x, y, a, b, c] of [[0.09, 0.3, 0.09, 0.5, '#d9942a'], [0.19, 0.18, 0.09, 0.6, '#a92f42'], [0.32, 0.1, 0.08, 0.5, '#3a3f55'], [0.5, 0.35, 0.1, 0.4, '#c98a2d'], [0.63, 0.15, 0.08, 0.45, '#46403d'], [0.68, 0.72, 0.1, 0.2, '#2f7d53']]) ground2(g, w * x, h * y, w * a, h * b, c);
  (g.fillStyle = '#cfd2d2'), g.fillRect(w * 0.83, 0, 5, h), g.fillRect(w * 0.92, 0, 5, h); for (let k = 0; k < 6; k++) g.fillRect(w * 0.83, h * (0.1 + 0.16 * k), w * 0.1, 5);
}
function shelves(g, w, h) {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#59605a'), f.addColorStop(1, '#2a2f2e'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  ground2(g, w * 0.1, h * 0.06, w * 0.8, h * 0.05, '#a9b0a6');
  for (let r = 0; r < 3; r++) {
    const y = h * (0.58 + 0.15 * r); ground2(g, w * 0.03, y, w * 0.94, 4, '#d3d6d2');
    for (let k = 0; k < 15; k++) { const t = h * (0.05 + 0.02 * ((k * 5 + r) % 4)); ground2(g, w * (0.04 + 0.062 * k), y - t, w * 0.04, t, ['#1b1d1f', '#d8d6cf', '#3b4347', '#b4622f', '#1b1d1f', '#7f8a8c'][(k + 2 * r) % 6]); }
  }
  (g.fillStyle = '#e4e4df'); for (const x of [0, 0.31, 0.68, 0.985]) g.fillRect(w * x, 0, w * 0.015, h); g.fillRect(0, 0, w, 5), g.fillRect(0, h * 0.95, w, h * 0.05);
}
function map(g, w, h) { ground(g, w, h, '#3a3431'), ground2(g, 6, 6, w - 12, h - 12, '#8d8a83'), (g.strokeStyle = '#6a6863'), (g.lineWidth = 2), g.beginPath(); for (let k = 0; k < 6; k++) g.moveTo(10, h * (0.2 + 0.12 * k)), g.lineTo(w - 10, h * (0.75 - 0.1 * k)); g.stroke(); }

const up = [0, 1, 2].map((k) => 4.7 + 3 * k);
const body = {
  name: 'papagou-h4 body', at: AT, seed: 9617, levels: 4, gf: 4.7, fh: 3, back: 0, first: 1, sun: true, paint: CREAM, slab: [0.24, SLAB],
  ring: [[-2.5, -14.9, 2], [2.4, -13.3, 2], [4.7, -20.4, 0], [14.2, -17.2, 1], [7.6, 2.8, 1], [-6.8, -1.9, 0]],
  frames: { N: { wall: 4 }, R: { wall: 3 } },
  flats: { rail: 'bars', iron: IRON, cloth: false, stripes: false },
  storeys: { 3: [[5, 'blind'], [12.6, 'flats'], [20.2, 'flats'], [21.11, 'blind']], 4: [[1.1, 'blind'], [7.65, 'flats'], [14.2, 'flats'], [15.09, 'blind']] },
  worn: { N: 0.3 },
  plain: [['N', 0, 10.05, -0.8, 4.7, 0, 0xd8cfbf], ['N', 10.05, null, -0.8, 4.7, 0, WHITE], ['R', 0, 0.7, -0.8, 4.7, 0, WHITE], ['R', 0.7, null, -0.8, 4.7, 0, CREAM]],
  panes: [['N', 10.5, 14.6, 3.35, 4.1, 0.05, BIG, SMALL, 3]],
  boxes: [
    ['N', 0, 0.45, -0.8, 4.65, 0, 0.12, WHITE], ['N', 9.85, 10.25, -0.8, 4.65, 0, 0.2, WHITE], ['N', 14.75, 15.09, -0.8, 4.65, 0, 0.12, WHITE],
    ['N', 5.02, 5.1, 2.4, 4.6, 0, 1.2, 0xb3aea5], ['N', 5.3, 9.82, 2.7, 3.05, 0, 0.3, 0x8b8d86],
    ['N', 10.25, 14.75, 2.35, 3.05, 0, 0.3, 0xf0eee8], ['N', 10.25, 14.75, 4.12, 4.2, 0, 0.3, 0x55524e],
    ['N', -0.05, 15.15, 13.7, 13.92, 0, 1.1, SLAB], ['R', 0, 21.11, 13.71, 13.91, 0, 0.4, SLAB],
    // the bus shelter
    ['N', 0.6, 5.1, 2.42, 2.54, 3.3, 4.9, DARK], ...[0.7, 2.8, 4.95].map((u) => ['N', u, u + 0.08, -0.2, 2.42, 3.4, 3.48, DARK]), ['N', 1, 2.7, 0.42, 0.5, 3.55, 3.95, DARK], ['N', 1.2, 1.28, -0.2, 0.42, 3.7, 3.78, DARK], ['N', 2.45, 2.53, -0.2, 0.42, 3.7, 3.78, DARK],
    ['N', 2.95, 4.85, 1.1, 2.1, 3.4, 3.46, DARK],
    // the blue post of the stop
    ['N', 7.5, 7.6, -0.2, 2.5, 3.5, 3.6, 0x2f62ad], ['N', 7.3, 7.8, 2.5, 2.95, 3.45, 3.65, 0x2f62ad],
  ],
  rails: [['N', 0.05, 15, 13.92, 0.8, 0.9, 'bars', 0xb5afa4]],
  cloths: [
    ['N', 0.05, 4.75, 4.6, 1.3, 0.85, 0xe0d5bf], ['N', 5.15, 9.8, 2.95, 1.2, 0.7, 0xd4513a],
    ['N', 1.2, 7.5, up[0] + 2.8, 1.4, 2.05, TEAL], ['N', 7.75, 10.9, up[0] + 2.8, 1.4, 2.05, TEAL], ['N', 10.95, 14.1, up[0] + 2.8, 1.4, 2.05, TEAL],
    ['N', 1.2, 7.5, up[1] + 2.8, 1.4, 1.85, 0x2fa587], ['N', 7.75, 14.1, up[1] + 2.8, 1.3, 0.25, TEAL],
    ['N', 1.2, 5.4, up[2] + 2.8, 1.1, 0.25, TEAL], ['N', 5.6, 9.7, up[2] + 2.8, 1.1, 0.25, TEAL], ['N', 9.9, 14.1, up[2] + 2.8, 1.2, 0.5, 0x35a98a],
  ],
  street: [['clear', 'N', 10.8, 5, 1.5, 'tree'], ['clear', 'N', 10.5, 5, 2.5, 'stuff'], ['clear', 'N', 13, 5, 2, 'stuff'], ['lamp', 'N', 5.6, 4.9]],
  boards: [
    ['N', 0.47, 4.98, 0, 3.75, 0.06, 'clothes', 0.25], ['N', 5.3, 9.82, 3.05, 4.55, 0.3, 'move', 0.3], ['N', 5.3, 9.82, 0, 2.7, 0.06, 'open', 0.25],
    ['N', 10.9, 14.15, 2.95, 3.75, 0.36, 'orange', 0.3], ['N', 10.28, 14.72, 0, 2.35, 0.06, 'shelves', 0.3], ['N', 3, 4.8, 1.15, 2.05, 3.48, 'map'],
  ],
  pictures: { clothes: [451, 375, clothes], move: [588, 195, move], open: [407, 243, open], orange: [390, 96, orange], shelves: [488, 258, shelves], map: [126, 63, map] },
  glows: [['N', 2.4, 1.2, 3, 2.4, 1.8, 1.2], ['N', 7.5, 1.2, 3, 2.6, 1.8, 1.2], ['N', 12.5, 1.2, 3, 2.4, 1.9, 1.3]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '31_26': { 9617: body } };
