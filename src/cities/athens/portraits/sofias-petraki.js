// Βασιλίσσης Σοφίας with Μονής Πετράκη. Measured on Mapillary 3190212801201863, 1042679753077477, 849777289343434, 407807091333612, 807592573937130 (July 2022) and 839119363618987, 3117574531791574, 3143426289263343, 1339038686601533 (November 2021).
// The photographs lie about 1.6 to 2 m to the left of the map here, so every u is what was read off plus that; heights are less 0.8, because the pavement is higher than the avenue the camera stood on.
import { BIG, CAFE, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [1423, -215];
const WHITE = 0xdedad0, MARBLE = 0x8b8b90, FRAME = 0x2b2c2e;

function hertz(g, w, h) {
  ground(g, w, h, '#f2dc12');
  says(g, 'Hertz', w * 0.27, h * 0.47, w * 0.34, 'plain', h * 0.58, '#1b1b1b', 800), says(g, 'Thrifty', w * 0.6, h * 0.55, w * 0.22, 'plain', h * 0.36, '#1d4f9e', 800), says(g, 'Autohellas', w * 0.85, h * 0.76, w * 0.22, 'plain', h * 0.22, '#1b1b1b');
}
function lobby(g, w, h) {
  ground(g, w, h, '#1b1d20'); const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#2f3a36'), f.addColorStop(1, '#15171a'), (g.fillStyle = f), g.fillRect(6, 6, w - 12, h - 12);
  (g.fillStyle = '#4a4e54'); for (const x of [0.0, 0.3, 0.68, 0.98]) g.fillRect(w * x, 0, 6, h); g.fillRect(0, h * 0.42, w * 0.7, 5), g.fillRect(0, 0, w, 6);
  (g.fillStyle = '#dcd9d0'), g.fillRect(w * 0.03, h * 0.88, w * 0.28, h * 0.12), g.fillRect(w * 0.36, h * 0.88, w * 0.26, h * 0.12), (g.fillStyle = '#4a2f3c'), g.fillRect(w * 0.03, h * 0.79, w * 0.28, h * 0.09), g.fillRect(w * 0.36, h * 0.79, w * 0.26, h * 0.09);
}
function green(g, w, h) { ground(g, w, h, '#3f8a72'); for (let x = 0; x < w; x += 9) (g.fillStyle = x % 18 ? '#4f9c82' : '#35795f'), g.fillRect(x, 6, 5, h - 12); (g.fillStyle = '#2b2c2e'), g.fillRect(0, 0, w, 5), g.fillRect(0, h - 5, w, 5), g.fillRect(0, 0, 5, h), g.fillRect(w - 5, 0, 5, h); }

const Y1 = [0, 1, 2, 3, 4].map((k) => 5.6 + 3.1 * k);
const hire = {
  name: 'sofias-petraki hertz', at: AT, seed: 26462, levels: 6, gf: 5.6, fh: 3.1, back: 0, first: 1, sun: true, paint: WHITE, slab: [0.22, 0xe2ded4],
  ring: [[-33.2, -19.5, 2], [-28.6, -23.7, 2], [-29.3, -25.5, 0], [-19.7, -28.5, 1], [-16.8, -17.3, 1], [-26, -10.4, 0]],
  frames: { A: { wall: 4 }, B: { wall: 3 } },
  flats: { rail: 'bars', iron: 0xd8d6d0, cloth: 0xb87a4a, stripes: false },
  storeys: { 4: [[3.9, 'blind'], [11.51, 'flats', { rail: 'none', cloth: false, deep: 1.3 }]], 3: [[0.6, 'blind'], [6, 'flats'], [11.54, 'flats']] },
  plain: [['A', 0, null, -0.8, 5.6, 0, WHITE], ['B', 0, null, -0.8, 5.6, 0, 0xcfcabd]],
  panes: [
    ['A', 0.1, 2.9, 3.25, 4.5, 0.05, BIG, OFFICE, 2], ['A', 3.5, 7.6, 3.25, 4.5, 0.05, BIG, OFFICE, 2], ['A', 8, 11, 3.25, 4.5, 0.05, BIG, OFFICE, 2],
    ['A', 7.95, 10.9, 0.45, 2.05, 0.05, SHOP, SMALL, 2], ['B', 1, 4.4, 3.25, 4.5, 0.05, BIG, OFFICE, 2], ['B', 5.4, 8.8, 3.25, 4.5, 0.05, BIG, OFFICE, 2], ['B', 8.9, 10.4, 0, 2.4, 0.05, DOOR],
    ...Y1.map((y, k) => ['A', 2, 3.4, y + 1.1, y + 2.3, 0.04, WINDOW, 0, 1, k + 1]),
  ],
  boxes: [
    ...[[2.95, 3.4], [7.45, 7.9], [11, 11.5]].map(([a, z]) => ['A', a, z, -0.8, 2.65, 0, 0.12, MARBLE]), ['A', 0, 11.51, 2.67, 3.15, 0, 0.1, 0xe6e2d8],
    ['A', 3.65, 3.9, 5.6, 21.1, 0, 0.3, 0xe6e2d8], ['A', 0, 11.5, 5.35, 5.58, 0, 0.35, 0xd2cdc1],
    ...Y1.flatMap((y) => [0.28, 0.56, 0.84].map((d) => ['A', 3.95, 11.45, y + d, y + d + 0.17, 1.24, 1.3, 0xe9e8e4])),
    ['A', 0, 11.5, 21.1, 21.35, 0, 0.9, 0xd8d3c8], ['B', 0, 11.5, 21.11, 21.34, 0, 0.8, 0xd8d3c8],
  ],
  cloths: [['A', 4.1, 11.3, 20.8, 1.5, 0.5, 0x9a5a3c], ['A', 4.1, 11.3, 17.7, 1.4, 0.4, 0xc08a52], ['A', 4.1, 11.3, 11.5, 1.35, 0.3, 0xc79a4c]],
  hedges: [['A', 0.2, 5, 4.6, 1.2], ['A', 7.2, 8.9, 4.6, 1.1]],
  rails: [['A', 0, 9, -0.1, 0.95, 18.5, 'bars', 0x3a3a38]],
  boards: [['A', 7.92, 10.98, 2.08, 2.63, 0.13, 'hertz', 0.6], ['A', 3.42, 7.43, 0, 2.62, 0.06, 'lobby', 0.06], ['A', 0.1, 2.9, 0.5, 2.55, 0.06, 'green', 0.05]],
  pictures: { hertz: [400, 72, hertz], lobby: [320, 210, lobby], green: [168, 123, green] },
  glows: [['A', 9.4, 1.2, 2.6, 2.6, 1.7, 1]],
  street: [
    ['clear', 'A', 1, 28, 9, 'tree'], ['clear', 'A', 14, 28, 6, 'tree'], ['palm', 'A', 16.3, 27.9, 1.05],
    ['clear', 'A', 8, 29.3, 3, 'stuff'], ['thicket', 'A', 6.5, 29.6, 0.3], ['thicket', 'A', 9.5, 29.1, 0.3], ['bush', 'A', 13, 28.5, 0.9],
    ['mulberry', 'B', 4, 2.4, 1], ['mulberry', 'B', 9.5, 2.4, 0.9], ['cabinet', 'A', 11.6, 6.1],
  ],
};

const BLUE = 0x7d9cc0;
function door(g, w, h) {
  ground(g, w, h, '#2f6058'); const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#3d7468'), f.addColorStop(1, '#234a44'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = '#a9a7a2'), g.fillRect(w * 0.24, 0, w * 0.4, h), (g.fillStyle = '#77756f'), g.fillRect(w * 0.53, 0, 3, h);
  for (let k = 0; k < 5; k++) for (const x of [0.33, 0.43]) (g.fillStyle = '#26302f'), g.fillRect(w * x, h * (0.08 + 0.18 * k), w * 0.06, h * 0.1);
  (g.fillStyle = '#d5d4cf'), g.fillRect(w * 0.88, h * 0.3, w * 0.12, h * 0.7), g.fillRect(w * 0.05, h * 0.26, w * 0.08, h * 0.08), g.fillRect(w * 0.05, h * 0.42, w * 0.08, h * 0.08);
}
function veined(g, w, h) {
  ground(g, w, h, '#4b4b55'); (g.strokeStyle = 'rgba(205,205,215,.45)'), (g.lineWidth = 1.5);
  for (let k = 0; k < 16; k++) { const x = (w * ((k * 37) % 100)) / 100; g.beginPath(), g.moveTo(x, h * ((k * 0.31) % 1)), g.lineTo(x + 24, h * ((k * 0.31 + 0.3) % 1)), g.lineTo(x + 60, h * ((k * 0.31 + 0.18) % 1)), g.stroke(); }
}
const Y2 = [0, 1, 2, 3, 4].map((k) => 4.9 + 3.15 * k);
const office = {
  name: 'sofias-petraki office', at: AT, seed: 26471, levels: 6, gf: 4.9, fh: 3.15, back: 0, first: 1, sun: false, paint: 0xd9d8d3, slab: [0.22, 0xd9d6cd],
  ring: [[-43.7, -11.9, 2], [-40.6, -14.4, 2], [-41.3, -15.2, 2], [-37.9, -17.9, 2], [-36.8, -16.6, 2], [-33.2, -19.5, 0], [-26, -10.4, 1], [-36.1, -2.3, 0]],
  frames: { A: { wall: 6 } },
  storeys: { 6: [[12.96, 'blind']] },
  plain: [['A', 0, null, -0.8, 4.9, 0, 0xcfcdc6]],
  panes: [['A', 0.3, 3.3, 2.5, 4, 0.05, BIG, OFFICE, 2], ['A', 3.95, 7.2, 2.5, 4, 0.05, BIG, OFFICE, 2], ...Y2.map((y, k) => ['A', 0.3, 11.6, y + 0.05, y + 2.5, 0.05, BIG, OFFICE, 6, k + 1])],
  boxes: [
    ['A', 3.35, 3.9, -0.8, 4.05, 0, 0.3, 0xd9d6cd], ['A', 7.25, 7.9, -0.8, 4.05, 0, 0.3, 0xe4e3df], ['A', 11, 11.7, -0.8, 4.05, 0, 0.3, 0xe4e3df], ['A', 0, 11.7, 4.05, 4.88, 0, 1.3, 0xd3cfc5],
    ...Y2.flatMap((y) => [['A', 0.1, 11.7, y - 0.22, y + 0.02, 0, 1.25, 0xd9d6cd], ['A', 0.1, 11.7, y + 2.55, y + 2.9, 0, 0.1, 0x6f5a48]]),
    ['A', 0, 12.9, 20.65, 20.95, 0, 1.25, 0xd9d6cd], ['A', 11.7, 12.94, 4.9, 20.65, 0, 0.2, 0xe4e3df],
    ...[0, 1, 2, 3, 4].map((k) => ['A', 7.95, 10.95, -0.4, 1.1 - 0.2 * k, 0.34 * k, 0.34 * (k + 1), 0xcfcfcd]),
    ['A', 4.2, 9, -0.4, 0.12, 2.2, 5.6, 0x4c7a35], ['A', 11.1, 12.9, -0.4, 0.75, 2.4, 5.2, 0x767a80],
    ['A', 0.2, 0.5, -0.2, 1, 5.7, 6, 0xb52a35], ['A', 0.5, 4.1, 0.82, 0.92, 5.8, 5.88, 0xe8e6e2], ['A', 4.1, 4.2, -0.2, 0.92, 5.78, 5.9, 0xb52a35],
  ],
  rounds: [['A', 6.4, 4.4, 0.32, 0.12, 0.72, 0xb9bcbe, 0, 360], ['A', 5.9, 4.8, 0.17, 0.12, 0.42, 0xb9bcbe, 0, 360], ['A', 6.8, 4.9, 0.17, 0.12, 0.42, 0xb9bcbe, 0, 360]],
  rails: [...Y2.map((y) => ['A', 0.1, 11.7, y + 0.02, 0.95, 1.2, 'glass', BLUE]), ['A', 0.1, 11.7, 20.95, 0.9, 1.1, 'glass', 0x9aa7b4], ['A', 0.5, 12.9, -0.1, 0.95, 18.5, 'bars', 0x3a3a38]],
  hedges: [['A', 11.2, 12.8, 3.6, 1.6]],
  boards: [['A', 7.95, 10.95, 1.1, 4.03, 0.07, 'door', 0.05], ['A', 0.1, 3.33, 1.55, 2.48, 0.08, 'veined'], ['A', 3.92, 7.23, 1.55, 2.48, 0.08, 'veined']],
  pictures: { door: [330, 322, door], veined: [330, 94, veined] },
  street: [['mulberry', 'A', 8.6, 6.3, 1.15], ['mulberry', 'A', 1.6, 6.3, 1.05], ['bush', 'A', 5, 2, 0.5]],
};

const PALE = 0xe6dfd0, BRICK = 0x8f5f4a;
function leoni(g, w, h) {
  ground(g, w, h, '#1c1f45'); says(g, 'Leoni', w * 0.32, h * 0.52, w * 0.46, 'slab', h * 0.5, '#f2f1ec', 800);
  // no photograph shows the end of the name, a tree stands before it
  (g.fillStyle = 'rgba(242,241,236,.55)'); for (const [x, a, b] of [[0.6, 0.4, 0.66], [0.66, 0.36, 0.66], [0.72, 0.42, 0.66], [0.79, 0.38, 0.64], [0.86, 0.42, 0.66]]) g.fillRect(w * x, h * a, w * 0.035, h * (b - a));
}
const Y3 = 4.2;
const shop = {
  name: 'sofias-petraki pale', at: AT, seed: 1323, levels: 7, gf: Y3, fh: 3.1, back: 0, first: 2, sun: true, paint: PALE, slab: [0.24, 0xf0ece2],
  ring: [[8.1, -38.4, 1], [-3.3, -27.6, 1], [-6.4, -30.5, 1], [-10.5, -48.2, 0], [-0.8, -51.8, 0]],
  frames: { A: { wall: 0 }, C: { wall: 1 }, B: { wall: 2 } },
  flats: { rail: 'bars', iron: 0xeceae4, cloth: 0x2f5f50, stripes: false },
  storeys: { 0: [[7.4, 'flats'], [14.9, 'flats'], [15.7, 'blind']], 1: [[4.23, 'flats']], 2: [[6, 'flats'], [12, 'flats'], [18.19, 'flats']] },
  plain: [['A', 0, null, -0.8, Y3, 0, 0xe2ddd2], ['C', 0, null, -0.8, Y3, 0, 0xe2ddd2], ['B', 0, null, -0.8, Y3, 0, 0xd8d2c5]],
  panes: [['A', 3.6, 6, 0, 2.6, 0.05, SHOP, CAFE], ['A', 7.4, 10.2, 0.1, 2.5, 0.05, BIG, OFFICE, 3], ['B', 3, 5.4, 0.9, 2.5, 0.05, BIG, OFFICE, 2], ['B', 7.4, 9.8, 0.9, 2.5, 0.05, BIG, OFFICE, 2], ['B', 11.5, 13, 0, 2.4, 0.05, DOOR]],
  boxes: [
    ['A', 14.95, 15.68, -0.8, 22.8, 0, 0.14, BRICK], ['A', 12.1, 13.5, -0.2, 2.4, 0, 0.05, 0x8d887e], ['A', 3.4, 3.6, -0.2, 2.6, 0, 0.1, FRAME], ['A', 6, 6.2, -0.2, 2.6, 0, 0.1, FRAME],
    ['A', 0.2, 5.4, -0.4, 0.5, 4.9, 5.1, 0xe9e6de], ['A', 9, 13.4, -0.4, 0.5, 4.9, 5.1, 0xe9e6de], ['A', 13.4, 13.6, -0.4, 0.5, 2.4, 5.1, 0xe9e6de], ['A', 14.1, 15.6, -0.4, 0.8, 3.2, 5.2, BRICK],
    ['A', 0, 15.7, 22.8, 23.05, 0, 1.1, 0xf0ece2], ['B', 0, 18.19, 22.81, 23.04, 0, 1, 0xf0ece2], ['C', 0, 4.23, 22.8, 23.04, 0, 1, 0xf0ece2],
  ],
  cloths: [['A', 0.4, 7.2, 22.6, 1.7, 0.9, 0x2f5f50], ['A', 7.7, 14.6, 22.6, 1.7, 0.9, 0x2f5f50], ['C', 0.3, 3.9, 22.6, 1.6, 0.9, 0x2f5f50]],
  hedges: [['A', 0.3, 5.3, 4.4, 1], ['A', 9.1, 13.3, 4.4, 0.9]],
  boards: [['A', 3.35, 6.25, 2.68, 3.6, 0.12, 'leoni', 0.5]],
  pictures: { leoni: [348, 110, leoni] },
  glows: [['A', 4.8, 1.2, 2.4, 2.2, 1.7, 1.2]],
  street: [['cypress', 'A', 12.6, 3.4, 1.9], ['orange', 'A', 10.6, 3.8, 0.9], ['mulberry', 'A', 4.6, 6.4, 1.05], ['mulberry', 'A', 10.6, 6.4, 1.05], ['fan', 'A', 14.8, 4.2, 0.2]],
};

const SHINE = 0xe6e6e4, STRIP = 0x8f9594;
const affidea = (g, w, h) => {
  ground(g, w, h, '#e6e6e4'); (g.fillStyle = '#2f86c4');
  for (const [x, y, r] of [[0.09, 0.4, 0.1], [0.14, 0.55, 0.12], [0.08, 0.68, 0.1], [0.18, 0.74, 0.09]]) g.beginPath(), g.ellipse(w * x, h * y, h * r * 1.6, h * r, -0.5, 0, 7), g.fill();
  says(g, 'affidea', w * 0.61, h * 0.52, w * 0.7, 'plain', h * 0.62, '#2f86c4', 800);
};
// The balconies run round the corner in one curve: a circle that touches the two long walls, and straight bands from where it leaves them.
const Y4 = [0, 1, 2, 3, 4, 5, 6].map((k) => 3.6 + 3.15 * k);
const runs = [['N', 4.9, 6.75], ['T', 0.86, 4.6], ['W', -0.1, 15.4]];
const round = {
  name: 'sofias-petraki round', at: AT, seed: 26974, levels: 8, gf: 3.6, fh: 3.15, back: 1, first: 1, sun: true, paint: 0xd6d1c4, slab: [0.22, 0xe4e1d8],
  ring: [[20.1, 19.5, 1], [35.3, 37.1, 0], [16, 44.5, 1], [12.7, 29.4, 1], [12.5, 24.9, 1], [14.2, 22.9, 1]],
  frames: { N: { wall: 5 }, K: { wall: 4 }, T: { wall: 3 }, W: { wall: 2 }, E: { wall: 0 } },
  storeys: { 5: [[6.81, 'blind']], 4: [[2.62, 'blind']], 3: [[4.5, 'blind']], 2: [[15.46, 'blind']], 0: [[7.8, 'flats'], [15.5, 'flats'], [23.25, 'flats']] },
  plain: [['N', 0, null, -0.8, 3.6, 0, 0xc9c6bc], ['K', 0, null, -0.8, 3.6, 0, 0xc9c6bc], ['T', 0, null, -0.8, 3.6, 0, 0xc9c6bc], ['W', 0, null, -0.8, 3.6, 0, 0xc9c6bc], ['E', 0, null, -0.8, 3.6, 0, 0xc9c6bc]],
  panes: Y4.slice(0, 6).flatMap((y, k) => [['N', 5.1, 6.6, y + 0.05, y + 2.3, 0.04, WINDOW, 0, 1, k + 1], ['K', 0.4, 2.2, y + 0.05, y + 2.3, 0.04, WINDOW, 0, 1, k + 1], ['T', 0.8, 3.8, y + 0.05, y + 2.3, 0.04, WINDOW, 0, 2, k + 1], ['W', 0.8, 14.6, y + 0.05, y + 2.3, 0.04, WINDOW, 0, 7, k + 1]])
    .concat([['T', 0.6, 4, 0.4, 2.7, 0.05, BIG, OFFICE, 2], ['W', 1, 8, 0.4, 2.7, 0.05, BIG, OFFICE, 4], ['W', 9.5, 11.2, 0, 2.6, 0.05, DOOR]]),
  boxes: [
    ...Y4.flatMap((y, k) => runs.flatMap(([f, a, z], n) => [[f, a, z, y - 0.25 - n * 0.004, y + (k ? 0.45 : 0.75) - n * 0.004, 0, 1.2, SHINE], ...(k < 6 ? [[f, a, z, y + (k ? 0.45 : 0.75), y + 1.05, 1.08, 1.14, STRIP]] : [])])),
    ...runs.map(([f, a, z]) => [f, a, z, Y4[1] - 0.36, Y4[1] - 0.26, 0, 1.22, 0x2f86c4]),
    ['N', 1.9, 4.85, -0.8, 25.4, 0, 0.5, 0xdcd9d0], ['N', 0.2, 6.6, -0.4, 0.5, 4.5, 4.7, 0xcfccc2], ['T', 0.4, 4.5, -0.4, 0.5, 4.5, 4.7, 0xcfccc2],
  ],
  rounds: [
    ...Y4.flatMap((y, k) => [['K', 1.11, -3.11, 4.5, y - 0.25, y + (k ? 0.45 : 0.75), SHINE, -20, 43], ...(k < 6 ? [['K', 1.11, -3.11, 4.43, y + (k ? 0.45 : 0.75), y + 1.05, STRIP, -20, 43]] : [])]),
    ['K', 1.11, -3.11, 4.52, Y4[1] - 0.36, Y4[1] - 0.26, 0x2f86c4, -20, 43],
  ],
  cloths: [['N', 5, 6.7, 6.3, 1.5, 0.9, 0xcfc8b8], ['T', 0.9, 4.4, 6.3, 1.5, 0.9, 0xcfc8b8], ['W', 0.3, 7, 6.3, 1.5, 0.9, 0xcfc8b8], ['T', 0.9, 4.4, 3.3, 1.3, 0.6, 0xcfc8b8], ['W', 0.3, 7, 3.3, 1.3, 0.6, 0xcfc8b8]],
  hedges: [['N', 0.2, 6.6, 4, 1.3], ['T', 0.4, 4.5, 4, 1.4]],
  boards: [['K', 0, 2.3, 3.5, 4.25, 1.44, 'affidea', 0.3]],
  pictures: { affidea: [276, 90, affidea] },
  // the last three stand on the middle strip of the avenue, too far from the houses opposite to be counted from there
  street: [['clear', 'T', 1.3, 12.4, 1.5, 'tree'], ['clear', 'N', 2.3, 7.7, 1.5, 'tree'], ['cypress', 'N', 3.2, 2.4, 2], ['palm', 'N', 0.3, 3, 0.7], ['mulberry', 'N', -0.6, 7.3, 0.8], ['mulberry', 'N', 6.4, 7.3, 0.8], ['bush', 'T', 1.5, 3, 1.1], ['bush', 'N', 6.2, 3, 0.9], ['cabinet', 'N', 5.2, 6.6], ['mulberry', 'N', 17.8, 19.3, 0.8], ['bush', 'N', 22.3, 17.6, 1.1], ['bush', 'N', 24.7, 16.8, 1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '23_26': { 26462: hire, 26471: office, 26974: round }, '23_25': { 1323: shop } };
