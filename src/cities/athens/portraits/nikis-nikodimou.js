// Νίκης with Ναυάρχου Νικοδήμου in Σύνταγμα. Measured on Mapillary 1573621967324600, 865435815993479 and 1530143548216489 (December 2025), 1433465411449085 (December 2025),
// and on 687895795799534, 5086856691380823, 3291400661081160 and 670328510892615 (April 2022) for what trees and cars hid later. See src/world/portrait.js for what the numbers are.
// The panoramas stand some 3 m too far west on the map: the notch of the north-west house was found after moving them back.
import { BIG, CAFE, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [-164, 213];
const up = (n, gf, fh) => Array.from({ length: n }, (_, k) => gf + fh * k);

const NET = 0x1d5746, TUBE = 0xc08a2c;
const sheets = (g, w, h) => { ground(g, w, h, '#1f3d33'); (g.fillStyle = '#132821'); for (let y = 0; y < h; y += 8) g.fillRect(0, y, w, 3); (g.fillStyle = '#b07f2a'); for (let k = 0; k < 5; k++) g.fillRect((w * (k + 0.5)) / 5, 0, 4, h); };
const firm = (g, w, h) => {
  ground(g, w, h, '#e9e6e0'), (g.fillStyle = '#5b5556'), g.fillRect(w * 0.02, h * 0.06, w * 0.28, h * 0.86), (g.fillStyle = '#e9e6e0'); for (let k = 0; k < 3; k++) g.fillRect(w * 0.02, h * (0.12 + 0.09 * k), w * 0.28, h * 0.03);
  (g.fillStyle = '#7d1f33'), (g.strokeStyle = '#e9e6e0'), (g.lineWidth = 3), g.beginPath(), g.arc(w * 0.21, h * 0.5, h * 0.24, 0, 7), g.fill(), g.stroke();
  says(g, 'ΕΡΕΤΒΟ Α.Ε.', w * 0.65, h * 0.55, w * 0.64, 'plain', h * 0.34, '#5a2a38'), (g.fillStyle = '#9a9492'), g.fillRect(w * 0.33, h * 0.78, w * 0.64, h * 0.12);
};
const hoarding = (g, w, h) => {
  ground(g, w, h, '#264a33'), (g.fillStyle = '#1d3b28'); for (let x = 0; x < w; x += 9) g.fillRect(x, 0, 3, h);
  (g.strokeStyle = '#15201a'), (g.lineWidth = 5), g.beginPath(), g.moveTo(w * 0.42, h * 0.35), g.bezierCurveTo(w * 0.5, h * 0.2, w * 0.4, h * 0.9, w * 0.48, h * 0.8), g.bezierCurveTo(w * 0.52, h * 0.3, w * 0.54, h * 0.9, w * 0.6, h * 0.45), g.stroke();
  (g.fillStyle = '#d9d9d4'), g.fillRect(w * 0.87, h * 0.08, w * 0.08, h * 0.42), (g.fillStyle = '#c9a02a'), g.fillRect(w * 0.7, h * 0.2, w * 0.05, h * 0.2);
};
const site = {
  name: 'nikis scaffold', at: AT, seed: 31584, levels: 5, gf: 4.4, fh: 2.6, back: 0, first: 1, paint: 0x3c5248, slab: [0.2, 0x3c5248],
  ring: [[4.9, -16, 0], [19.4, -13.9, 0], [17.5, -1, 1], [2.9, -3.1, 1]],
  frames: { S: { wall: 2 }, W: { wall: 3 } },
  storeys: { 2: [[14.75, 'blind']], 3: [[13.05, 'blind']] },
  plain: [['S', 0, null, -0.8, 4.4, 0, 0x1b2a24], ['W', 0, null, -0.8, 4.4, 0, 0x1b2a24]],
  panes: [],
  boxes: [['S', 14.6, 14.7, -0.8, 14.6, 0, 1, NET], ['W', 0.05, 0.15, -0.8, 14.6, 0, 1, 0x20262a]],
  rounds: [...[0.3, 4, 7.6, 11.2, 14.4].map((u) => ['S', u, 1.12, 0.05, -0.4, 17.2, TUBE]), ...[0.4, 4.6, 8.8].map((u) => ['W', u, 1.12, 0.05, -0.4, 17.2, TUBE])],
  rails: [['S', -1, 14.7, 2.2, 12.2, 1, 'net', NET], ['W', 0.1, 14.05, 2.2, 12.2, 1, 'net', NET], ['S', -1, 14.7, 14.4, 2.6, 1, 'net', 0x4a87a0], ['W', 0.1, 14.05, 14.4, 2.6, 1, 'net', 0x4a87a0]],
  // the catching roof rises towards the street, hence the lean below nought
  boards: [['S', -1, 14.7, 4.5, 5.7, 1.2, 'sheets', 0, -1.1], ['W', 0.1, 14.05, 4.5, 5.7, 1.2, 'sheets', 0, -1.1], ['W', 7, 10.6, 3, 4.1, 1.1, 'firm'], ['W', 0.1, 14.05, -0.3, 2.2, 1.06, 'hoarding'], ['S', -1, 14.7, -0.3, 2.2, 1.06, 'hoarding']],
  pictures: { sheets: [400, 40, sheets], firm: [360, 110, firm], hoarding: [600, 108, hoarding] },
  glows: [],
  street: [['clear', 'S', 11.7, 7.8, 1.5, 'tree'], ['bush', 'S', 11.2, 1.7, 1.6], ['bush', 'S', 12.3, 1.7, 1.3]],
};

const WHITE = 0xeceae4;
const entry = (g, w, h) => {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0.2, '#171716'), f.addColorStop(0.7, '#3a3834'), f.addColorStop(1, '#6d6a62'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = '#8f8b80'), g.fillRect(0, 0, w, h * 0.2), (g.fillStyle = '#6d6a62'); for (let y = 0; y < h * 0.2; y += 6) g.fillRect(0, y, w, 2);
  (g.fillStyle = '#cfc9a8'); for (let k = 0; k < 9; k++) g.fillRect(w * (0.12 + 0.1 * k), h * 0.29, w * 0.04, 3); // lamps on the ceiling inside
  (g.fillStyle = '#26251f'); for (const x of [0.2, 0.36, 0.58, 0.7, 0.88]) g.fillRect(w * x, h * 0.24, w * 0.014, h * 0.6);
  for (const [x, a, y, b, c] of [[0.02, 0.05, 0.32, 0.58, '#c07f22'], [0.09, 0.05, 0.36, 0.1, '#c9a02c'], [0.27, 0.02, 0.5, 0.12, '#a52a22'], [0.3, 0.02, 0.5, 0.12, '#a52a22'], [0.44, 0.04, 0.4, 0.09, '#2d5b9a'], [0.62, 0.06, 0.38, 0.07, '#c9a02c'], [0.4, 0.025, 0.62, 0.26, '#d9b02a'], [0.76, 0.025, 0.62, 0.26, '#d9b02a']]) (g.fillStyle = c), g.fillRect(w * x, h * y, w * a, h * b);
  (g.fillStyle = '#d8d5cc'), g.fillRect(w * 0.42, h * 0.68, w * 0.15, 3), (g.fillStyle = '#b32a22'); for (let k = 0; k < 4; k++) g.fillRect(w * (0.44 + 0.035 * k), h * 0.68, w * 0.015, 3);
};
const garage = {
  name: 'nikis garage', at: AT, seed: 31586, levels: 8, gf: 4.6, fh: 2.4, back: 0, first: 1, paint: WHITE, slab: [0.2, WHITE],
  ring: [[20.9, -23.4, 0], [24.5, -22.8, 0], [24.8, -24.5, 0], [41.9, -22, 0], [38.2, 2.2, 1], [17.5, -1, 0]],
  frames: { G: { wall: 4 } }, storeys: { 4: [[20.95, 'blind']] },
  plain: [['G', 0, null, -0.8, 4.6, 0, WHITE]], panes: [],
  boxes: up(7, 4.2, 2.4).map((y) => ['G', 0, 20.94, y, y + 1.35, 0, 0.55, WHITE]).concat([['G', 0, 0.9, -0.8, 4.2, 0, 0.5, WHITE], ['G', 20, 20.94, -0.8, 4.2, 0, 0.5, WHITE]]),
  boards: [...up(7, 5.6, 2.4).map((y) => ['G', 0.6, 20.4, y, y + 1, 0.04, 'dark']), ['G', 0.95, 19.95, 0, 4.15, 0.05, 'entry', 0.25], ['G', 20.1, 20.8, 2.9, 3.6, 0.54, 'park', 0.4]],
  pictures: { dark: [32, 8, (g, w, h) => ground(g, w, h, '#77756f')], entry: [640, 140, entry], park: plate(80, 80, '#1d5fae', [['P', 0.54, 'plain', 64, '#ffffff']]) },
  glows: [['G', 10, 1.2, 3, 6, 2, 1]],
};

const PALE = 0xe6dcc3, TRIM = 0xf0ece0;
const menu = (g, w, h) => {
  ground(g, w, h, '#1d1a1e'), (g.fillStyle = '#e9e6de'), g.fillRect(0, 0, w, h * 0.2);
  for (let k = 0; k < 6; k++) { const y = h * (0.28 + 0.12 * k), x = w * (k % 2 ? 0.34 : 0.66); (g.fillStyle = '#e9e2e0'), g.beginPath(), g.ellipse(x, y, w * 0.27, h * 0.045, 0, 0, 7), g.fill(), (g.fillStyle = '#a4506a'), g.beginPath(), g.ellipse(x, y, w * 0.19, h * 0.028, 0, 0, 7), g.fill(), (g.fillStyle = '#d8d4cc'), g.fillRect(k % 2 ? w * 0.66 : w * 0.06, y - 2, w * 0.28, 4); }
  says(g, 'SOUVLAKI', w / 2, h * 0.965, w * 0.86, 'plain', h * 0.045, '#f2efe8');
};
const tavern = (sign) => (g, w, h) => {
  ground(g, w, h, '#1c1613'); const top = sign ? 0.2 : 0.06, warm = ['#33241a', '#4c2c1e', '#2a211d', '#6a5336'];
  for (let k = 0; k < 4; k++) {
    const x = w * (0.02 + 0.245 * k), a = w * 0.225, f = g.createLinearGradient(0, h * top, 0, h); f.addColorStop(0, '#3f2d1e'), f.addColorStop(0.5, '#241a14'), f.addColorStop(1, '#17120f'), (g.fillStyle = f), g.fillRect(x, h * top, a, h * 0.95 - h * top);
    for (let n = 0; n < 7; n++) (g.fillStyle = warm[(n + k) % 4]), g.fillRect(x + a * (0.06 + 0.13 * n), h * (0.5 + 0.03 * ((n * 3 + k) % 4)), a * 0.09, h * 0.1);
    (g.fillStyle = '#0f0c0b'), g.fillRect(x + a * 0.1, h * 0.74, a * 0.34, h * 0.03), g.fillRect(x + a * 0.56, h * 0.77, a * 0.34, h * 0.03), g.fillRect(x + a * 0.25, h * 0.74, 3, h * 0.18), g.fillRect(x + a * 0.72, h * 0.77, 3, h * 0.16);
    for (const u of [0.28, 0.72]) (g.fillStyle = '#ffdf9c'), g.beginPath(), g.arc(x + a * u, h * (top + 0.1), h * 0.02, 0, 7), g.fill();
    (g.fillStyle = '#6a4427'), g.fillRect(x + a * 0.48, h * top, w * 0.01, h * 0.95 - h * top), (g.fillStyle = 'rgba(200,215,220,.1)'), g.fillRect(x + a * 0.12, h * top, a * 0.2, h * 0.95 - h * top);
  }
  if (sign) says(g, 'GREEK SOUVLAKI - KEBAB', w * 0.5, h * 0.1, w * 0.6, 'plain', h * 0.075, '#eeeae2');
};
const white = {
  name: 'nikis notch', at: AT, seed: 17927, levels: 7, gf: 4, fh: 3, back: 1, first: 1, sun: false, paint: PALE, slab: [0.24, TRIM],
  flats: { rail: 'bars', iron: 0xd9d6cc, cloth: false },
  ring: [[-1.1, -18.5, 1], [-3.5, -6, 1], [-8.7, -6.9, 1], [-8.4, -4, 1], [-20.5, -6.2, 1], [-22, -22.4, 2]],
  frames: { N: { wall: 0 }, C: { wall: 1 }, B: { wall: 2 }, S: { wall: 3 }, L: { wall: 4 }, A: { wall: 3, from: [0, -2.4], to: [12.3, -2.4] }, end: { wall: 3, from: [0, 0], to: [0, -2.4] } },
  storeys: { 2: [[2.91, 'blind']] },
  plain: [['N', 0, null, -0.8, 4, 0, 0xcfc6b2], ['C', 0, null, -0.8, 4, 0, 0xcfc6b2], ['L', 0, null, -0.8, 4, 0, 0x6f6a62], ['A', 0, null, -0.8, 4, 0, 0x4b443d], ['end', 0, null, -0.8, 4, 0, 0xcfc6b2]],
  panes: [['A', 0.5, 3.6, 0, 3, 0.05, BIG, CAFE], ['N', 5.6, 8.2, 0, 2.9, 0.05, BIG, CAFE], ['N', 9.6, 11.6, 0, 2.7, 0.05, DOOR]],
  boxes: [...[0, 3.9, 11.75].map((u) => ['S', u, u + 0.5, -0.8, 4, -0.5, 0, 0xd8d3c6]), ['S', 0, 12.28, 3.6, 4, -0.3, 0, TRIM], ['N', 0, 0.45, -0.8, 4, 0, 0.12, 0xd8d3c6], ['C', 4.8, 5.26, -0.8, 4, 0, 0.12, 0xd8d3c6]],
  floors: [['S', [[0, 0], [12.3, 0], [12.3, -2.4], [0, -2.4]], 3.98, false, 0xcfcabd]],
  cloths: [['C', 0.2, 5.1, 3.6, 1.8, 0.7, 0xe4dfd2], ['N', 0.4, 5, 3.6, 1.6, 0.8, 0xe4dfd2], ['N', 5.4, 8.6, 3.6, 1.5, 0.7, 0xd5cebd], ['S', 0.6, 3.8, 3.5, 1.2, 0.5, 0xe4dfd2]],
  boards: [['A', 4.4, 8, 0, 3.1, 0.06, 'glazed', 0.3], ['A', 8.2, 11.8, 0, 3.1, 0.06, 'glazed', 0.3], ['S', 11.77, 12.23, 0.1, 2.9, 0.04, 'menu', 0.1], ['B', 0.03, 0.47, 0.1, 2.9, 0.04, 'menu', 0.1], ['S', 11.77, 12.23, 3.1, 3.4, 0.04, 'plaque'], ['C', 0.1, 4.7, 0, 3.4, 0.06, 'tavern', 0.35], ['N', 0.55, 5.2, 0, 3.4, 0.06, 'tavern', 0.35]],
  pictures: { menu: [90, 340, menu], tavern: [440, 320, tavern(true)], glazed: [360, 310, tavern(false)], plaque: plate(100, 64, '#24539b', [['ΝΙΚΗΣ', 0.5, 'plain', 28, '#ffffff']]) },
  glows: [['C', 2.4, 1.2, 3, 2.6, 2, 1], ['A', 8, 1.2, 3.4, 2.4, 2, 1]],
  street: [['clear', 'C', 3, 1.6, 2.4, 'stuff'], ['mulberry', 'N', 7.5, 1.1, 0.9]],
};

const SAND = 0xdfc698, BLACK = 0x23211f;
const crafts = (g, w, h) => {
  ground(g, w, h, '#1b1a19'); const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#d9b277'), f.addColorStop(1, '#6b4a30'), (g.fillStyle = f), g.fillRect(w * 0.05, h * 0.04, w * 0.9, h * 0.92);
  for (let r = 0; r < 5; r++) { for (let k = 0; k < 6; k++) (g.fillStyle = ['#8d3b2d', '#e6ddc8', '#3f6f7d', '#c99a3a', '#5a3d2b'][(k * 2 + r) % 5]), g.fillRect(w * (0.09 + 0.14 * k), h * (0.2 + 0.16 * r) - h * (0.06 + 0.02 * (k % 3)), w * 0.1, h * (0.06 + 0.02 * (k % 3))); (g.fillStyle = '#3a2a1e'), g.fillRect(w * 0.05, h * (0.2 + 0.16 * r), w * 0.9, h * 0.014); }
};
const decks = up(3, 3.9, 3); // one balcony runs round the corner on every storey, which the game's own do not
const sand = {
  name: 'nikis sand', at: AT, seed: 23287, levels: 4, gf: 3.9, fh: 3, back: 0, first: 1, sun: false, paint: SAND, slab: [0.28, 0xe4cfa6],
  flats: { rail: 'bars', iron: 0x4a4640, cloth: false },
  ring: [[-18.7, 7, 1], [-18.1, 6, 1], [-7.4, 3.93, 1], [-5.48, 5.3, 1], [-4.7, 11.5, 2], [-5.9, 11.6, 1], [-5.8, 12.3, 0], [-17.5, 14.3, 0]],
  frames: { T: { wall: 0 }, N: { wall: 1 }, X: { wall: 2 }, E: { wall: 3 }, R: { wall: 4 } },
  storeys: { 0: [[1.16, 'blind']], 1: [[7, 'blind'], [10.89, 'flats']], 2: [[2.36, 'blind']], 3: [[6.25, 'blind']], 4: [[1.2, 'blind']], 5: [[0.7, 'blind']] },
  plain: [['T', 0, null, -0.8, 3.9, 0, SAND], ['N', 0, null, -0.8, 3.9, 0, SAND], ['X', 0, null, -0.8, 3.9, 0, SAND], ['E', 0, null, -0.8, 3.9, 0, SAND], ['R', 0, null, -0.8, 3.9, 0, SAND]],
  panes: [['N', 1.9, 2.8, 0, 2.7, 0.05, DOOR], ['N', 5.2, 10.4, 0, 2.8, 0.05, BIG, CAFE, 2], ['E', 0.6, 1.8, 0, 2.5, 0.05, DOOR],
    ...decks.flatMap((y, k) => [['N', 1, 2.7, y + 0.25, y + 2.45, 0.04, WINDOW, 0, 1, k + 1], ['N', 4.6, 6.3, y + 0.25, y + 2.45, 0.04, WINDOW, 0, 1, k + 1], ['E', 0.8, 2.4, y + 0.25, y + 2.45, 0.04, WINDOW, 0, 1, k + 1], ['E', 3.8, 5.5, y + 0.25, y + 2.45, 0.04, WINDOW, 0, 1, k + 1]])],
  boxes: [
    ...decks.flatMap((y) => [['N', 0, 7, y - 0.05, y + 0.2, 0, 0.95, 0xe4cfa6], ['X', -0.35, 2.7, y - 0.06, y + 0.19, 0, 0.95, 0xe4cfa6], ['E', 0, 6.2, y - 0.05, y + 0.2, 0, 0.95, 0xe4cfa6]]),
    ['X', 0.45, 1.9, 4.6, 6.4, 0, 0.06, 0x7c3527], ['N', 1, 2.7, 4.15, 6.35, 0.05, 0.09, 0x7c3527], ['E', 3.8, 5.5, 4.15, 6.35, 0.05, 0.09, 0x7c3527],
    ['N', 0, 10.88, 12.88, 13.1, 0, 0.9, 0xe4cfa6], ['X', -0.2, 2.5, 12.87, 13.09, 0, 0.9, 0xe4cfa6], ['E', 0, 6.24, 12.88, 13.1, 0, 0.9, 0xe4cfa6], ['N', 0.3, 0.42, 2.5, 3, 0, 0.35, BLACK]],
  rails: [...decks.flatMap((y) => [['N', 0.35, 6.95, y + 0.2, 0.9, 0.9, 'bars', 0x4a4640], ['X', -0.35, 2.7, y + 0.2, 0.9, 0.9, 'bars', 0x4a4640], ['E', 0, 5.85, y + 0.2, 0.9, 0.9, 'bars', 0x4a4640]]), ['N', 0, 10.8, 13.1, 0.9, 0.8, 'bars', 0x4a4640], ['X', -0.2, 2.5, 13.1, 0.9, 0.8, 'bars', 0x4a4640], ['E', 0, 6.2, 13.1, 0.9, 0.8, 'bars', 0x4a4640]],
  cloths: [['N', 4.9, 10.6, 3.4, 2, 0.6, BLACK], ['E', 3, 6, 3.5, 0.9, 0.4, 0x4c4840]],
  boards: [['X', 0.3, 2.05, 0.4, 2.8, 0.06, 'crafts', 0.4], ['N', 0.5, 1.75, 0.4, 2.8, 0.06, 'crafts', 0.4], ['N', 2.95, 4.5, 0.4, 2.8, 0.06, 'crafts', 0.4], ['E', 3.9, 5.7, 0.4, 2.8, 0.06, 'crafts', 0.4], ['N', 1.8, 2.9, 2.95, 3.45, 0.08, 'shop', 0.2]],
  pictures: { crafts: [210, 290, crafts], shop: [130, 60, (g, w, h) => { ground(g, w, h, '#a8612c'), (g.strokeStyle = '#f0d9ae'), (g.lineWidth = 3), g.strokeRect(5, 5, w - 10, h - 10), g.beginPath(); for (let k = 0; k < 9; k++) g.lineTo(18 + k * 12, h * (k % 2 ? 0.38 : 0.62)); g.stroke(); }] },
  glows: [['X', 1.2, 1, 2.6, 2, 1.8, 0.9]],
  street: [['thicket', 'N', 4.7, 2.9, 1], ['orange', 'N', 4.7, 2.7, 1.3], ['plane', 'N', 8.5, 3, 0.9], ['planter', 'N', 7, 2.6]],
};

const CREAM = 0xe4d5b0, MARBLE = 0xddd6c6;
const five = up(5, 5, 3);
const arcade = {
  name: 'nikis arcade', at: AT, seed: 11115, levels: 7, gf: 5, fh: 3, back: 1, first: 1, sun: false, paint: CREAM, slab: [0.24, 0xefe8d6],
  flats: { rail: 'bars', iron: 0x3a4050, cloth: false },
  ring: [[5.1, 32.8, 1], [2, 9.9, 1], [5.7, 9.4, 1], [6, 5.8, 1], [18.5, 8.8, 2], [18.9, 17.9, 2], [22.2, 38.7, 1], [8.1, 43.5, 1]],
  frames: {
    W: { wall: 0 }, J: { wall: 1 }, K: { wall: 2 }, N: { wall: 3 }, Y: { wall: 6 }, Z: { wall: 7 },
    A: { wall: 3, from: [0, -2.8], to: [9.61, -2.8] }, B: { wall: 2, from: [3.26, -2.8], to: [5.86, -2.8] }, C: { wall: 1, from: [-2.25, -2.8], to: [3.72, -2.8] }, end: { wall: 3, from: [0, 0], to: [0, -2.8] },
  },
  storeys: { 0: [[4.6, 'blind'], [10.7, 'flats'], [16.9, 'flats'], [23.11, 'flats']], 2: [[3.61, 'blind']], 3: [[6, 'flats', { rail: 'wall', iron: 0x39445c }], [12, 'flats', { rail: 'wall', iron: 0x39445c }], [12.85, 'blind']] },
  plain: [['W', 2.8, null, -0.8, 5, 0, 0xd3c7a8], ['Y', 0, null, -0.8, 5, 0, 0xd3c7a8], ['Z', 0, null, -0.8, 5, 0, 0xd3c7a8], ['A', 0, null, -0.8, 5, 0, MARBLE], ['B', 0, null, -0.8, 5, 0, MARBLE], ['C', 0, null, -0.8, 5, 0, MARBLE], ['end', 0, null, -0.8, 5, 0, MARBLE]],
  panes: [
    ['A', 0.4, 4.4, 0, 3.9, 0.05, BIG, OFFICE, 2], ['A', 5.1, 9.2, 0, 3.9, 0.05, BIG, SMALL, 2], ['B', 0.3, 2.3, 0, 3.9, 0.05, SHOP, SMALL], ['C', 0.4, 5.5, 0, 3.9, 0.05, BIG, SMALL, 2],
    ...[6, 10.6, 15.2, 19].map((u) => ['W', u, u + 2.6, 0, 3.4, 0.05, BIG, OFFICE]),
    ...five.flatMap((y, k) => [['K', 0.7, 1.9, y + 0.9, y + 2.4, 0.04, WINDOW, 0, 1, k + 1], ['W', 1.4, 2.8, y + 0.9, y + 2.4, 0.04, WINDOW, 0, 1, k + 1]]),
  ],
  boxes: [
    ...[0.05, 4.1, 8.2, 12.2].map((u) => ['N', u, u + 0.6, -0.8, 5, -0.6, 0, MARBLE]), ['J', 3.1, 3.7, -0.8, 5, -0.6, 0, MARBLE], ['K', 2.95, 3.55, -0.8, 5, -0.6, 0, MARBLE],
    ['N', 0, 12.85, 4.6, 5, -0.25, 0, CREAM], ['K', 0, 3.6, 4.61, 4.99, -0.25, 0, CREAM], ['J', 0, 3.7, 4.6, 5, -0.25, 0, CREAM], ['W', 0, 2.8, 4.61, 4.99, -0.25, 0, CREAM],
    ...[4.9, 9.6, 14.3, 22.3].map((u) => ['W', u, u + 0.6, -0.8, 5, 0, 0.15, MARBLE]),
  ],
  floors: [['N', [[0, 0], [12.87, 0], [9.61, -2.8], [0, -2.8]], 4.98, false, 0xd8cfba], ['K', [[0, 0], [3.61, 0], [5.86, -2.8], [3.26, -2.8]], 4.98, false, 0xd8cfba], ['J', [[0, 0], [3.72, 0], [3.72, -2.8], [-2.25, -2.8]], 4.98, false, 0xd8cfba]],
  boards: [], pictures: {},
  glows: [['A', 7, 1, 3.6, 2.4, 1.8, 0.7]],
  street: [['clear', 'N', -1.9, 1.7, 1.5, 'tree'], ['clear', 'N', 5.6, 1.2, 1.5, 'tree'], ['mulberry', 'W', 8, 1.2, 1], ['mulberry', 'W', 13.5, 1.2, 1], ['mulberry', 'W', 19, 1.2, 1.1],
    ...[1.5, 3.5, 5.5, 7.5, 9.5].map((u) => ['bollard', 'N', u, 1.5]), ['planter', 'N', 2.4, 0.5], ['planter', 'N', 6.4, 0.5], ['planter', 'J', 1.5, 0.5]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_27': { 31584: site, 31586: garage, 17927: white, 23287: sand, 11115: arcade } };
