// Δορυλαίου with Γέλωνος and Π. Κυριάκου, by the small park. Measured on Mapillary 620371653027760, 2313343072156004, 172250691880552, 839346527488702, 750806429425450, 482052459927871 (May 2022),
// 511929570528077, 713871246283340, 163465342789744, 701730677682387 (April 2022) and 1341009743087235, 1599225927112414 (November 2021).
// The places of the cameras are some metres out, so widths are fitted to the walls of the map and heights to the doors.
import { BIG, CAFE, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [1700, -906];
const slats = (col, dark) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2); };
const gate = (back, bar) => (g, w, h) => { ground(g, w, h, back); (g.fillStyle = bar); for (let x = 2; x < w; x += 9) g.fillRect(x, 0, 3, h); g.fillRect(0, 0, w, 5), g.fillRect(0, h * 0.5, w, 5), g.fillRect(0, h - 5, w, 5), g.fillRect(w / 2 - 4, 0, 8, h); };

const TEAL = '#2f9fae', NAVY = '#26304a';
function medicals(g, w, h) {
  ground(g, w, h, '#1d2629'); const m = w / 6.4;
  (g.fillStyle = 'rgba(150,175,180,.25)'), g.fillRect(m * 2.9, 0, m * 0.7, h), g.fillRect(m * 5.2, 0, m * 0.5, h);
  (g.fillStyle = '#c9cdca'); for (let k = 0; k < 9; k++) g.fillRect(m * (2.3 + 0.42 * k), h * (0.62 + 0.09 * (k % 3)), m * 0.3, h * 0.07);
  (g.fillStyle = '#24454f'), g.fillRect(m * 0.15, 0, m * 1.9, h * 0.34), says(g, 'MEDICALS', m * 1.1, h * 0.13, m * 1.7, 'plain', m * 0.32, '#dfe9ea');
  (g.fillStyle = '#d5f0f2'); for (let k = 0; k < 3; k++) g.fillRect(m * 0.35, h * (0.21 + 0.035 * k), m * (1.4 - 0.2 * k), 3);
  (g.fillStyle = TEAL), g.fillRect(m * 0.15, h * 0.36, m * 1.9, h * 0.17), (g.fillStyle = '#e6f5f6'), g.fillRect(m * 0.35, h * 0.4, m * 1.4, 6), g.fillRect(m * 0.35, h * 0.46, m * 1.1, 6);
  (g.strokeStyle = '#d3a184'), (g.lineWidth = 7); for (const [x, y] of [[2.45, 0.1], [2.85, 0.1], [2.45, 0.22], [2.85, 0.22]]) g.beginPath(), g.arc(m * x, h * y, m * 0.15, 0, 7), g.stroke();
  (g.fillStyle = '#aeb4b4'); for (const x of [0, 2.15, 3.6, 4.55, 6.33]) g.fillRect(m * x, 0, 6, h); g.fillRect(0, 0, w, 5), g.fillRect(0, h - 9, w, 9);
}
function shelves(g, w, h) {
  ground(g, w, h, '#2b3335'); (g.fillStyle = '#e2e3df'), g.fillRect(w * 0.08, h * 0.36, w * 0.84, h * 0.6);
  for (let y = 0; y < 5; y++) for (let x = 0; x < 3; x++) (g.fillStyle = ['#6f7f82', '#8aa0a2', '#54666b'][(x + y) % 3]), g.fillRect(w * (0.12 + 0.27 * x), h * (0.38 + 0.115 * y), w * 0.23, h * 0.09), (g.fillStyle = ['#f0efe8', TEAL, '#d9d2c2'][(x * 2 + y) % 3]), g.fillRect(w * (0.15 + 0.27 * x), h * (0.42 + 0.115 * y), w * 0.12, h * 0.045);
  (g.fillStyle = '#b4b7b5'), g.fillRect(0, h * 0.62, w, 5), g.fillRect(0, 0, 5, h), g.fillRect(w - 5, 0, 5, h), g.fillRect(0, 0, w, 5);
}
function posters(g, w, h) {
  ground(g, w, h, '#d9ded9'), (g.fillStyle = '#2a3234'), g.fillRect(w * 0.55, 0, w * 0.45, h * 0.62);
  (g.fillStyle = '#48a7a6'), g.fillRect(w * 0.06, h * 0.3, w * 0.46, h * 0.24), (g.fillStyle = '#e9f5f3'); for (let k = 0; k < 4; k++) g.fillRect(w * 0.1, h * (0.33 + 0.045 * k), w * (0.36 - 0.05 * (k % 2)), 4);
  (g.fillStyle = '#3b3f94'), g.fillRect(w * 0.56, h * 0.64, w * 0.4, h * 0.3), (g.fillStyle = '#cfd3f0'), g.fillRect(w * 0.62, h * 0.7, w * 0.26, 6), g.fillRect(w * 0.62, h * 0.76, w * 0.18, 5);
  (g.strokeStyle = '#a9aeac'), (g.lineWidth = 6), g.strokeRect(3, 3, w - 6, h - 6);
}
function nails(g, w, h) {
  ground(g, w, h, '#f1ece9'); (g.strokeStyle = '#c4485a'), (g.lineWidth = 3), g.beginPath(), g.arc(w * 0.13, h * 0.42, h * 0.3, 0, 7), g.stroke(), g.beginPath(), g.ellipse(w * 0.13, h * 0.42, h * 0.11, h * 0.28, 0.3, 0, 7), g.stroke();
  says(g, 'Μανικιούρ - Πεντικιούρ', w * 0.62, h * 0.2, w * 0.68, 'plain', h * 0.2, '#b03348'), says(g, 'Αποτρίχωση', w * 0.62, h * 0.47, w * 0.5, 'plain', h * 0.2, '#b03348'), says(g, 'Ακρυλικά νύχια', w * 0.62, h * 0.73, w * 0.5, 'plain', h * 0.2, '#b03348');
}
function school(g, w, h) {
  ground(g, w, h, '#d9dcd9'), (g.fillStyle = '#c4202b'), g.fillRect(w * 0.02, h * 0.06, w * 0.05, h * 0.86), g.fillRect(w * 0.02, h * 0.7, w * 0.15, h * 0.22);
  says(g, 'ΣΧΟΛΕΣ ΟΔΗΓΩΝ', w * 0.55, h * 0.34, w * 0.82, 'plain', h * 0.42, '#27568f', 800); (g.strokeStyle = '#2b2d30'), (g.lineWidth = 4), g.beginPath(), g.moveTo(w * 0.24, h * 0.8); for (let k = 1; k < 16; k++) g.lineTo(w * (0.24 + 0.04 * k), h * (k % 2 ? 0.66 : 0.82)); g.stroke();
}
const sign = plate(280, 88, '#e9ecec', [['ANG MEDICALS', 0.45, 'plain', 36, '#2c4a7c']]);
const framed = (g, w, h) => { sign[2](g, w, h); (g.strokeStyle = '#30343a'), (g.lineWidth = 6), g.strokeRect(3, 3, w - 6, h - 6), (g.fillStyle = '#8296b4'), g.fillRect(w * 0.25, h * 0.76, w * 0.5, 4); };
const letters = plate(440, 74, '#dcd9d0', [['ANG MEDICALS', 0.54, 'plain', 60, NAVY]]);

const WHITE = 0xdcd9d0;
const ang = {
  name: 'dorylaiou-gelonos ang', at: AT, seed: 844, levels: 6, gf: 4.6, fh: 3.05, back: 1, first: 1, sun: true, paint: 0xdcc59a, slab: [0.26, 0xe3dfd4],
  ring: [[-29.6, 1.8, 2], [-33.9, 0.4, 0], [-30.7, -6.4, 1], [-16.2, -2.1, 1], [-15.3, 6.5, 1], [-19.5, 11.3, 0]],
  frames: { A: { wall: 2 }, E: { wall: 3 }, P: { wall: 4 } },
  flats: { rail: 'bars', iron: 0xe2e0d8, cloth: false },
  storeys: { 2: [[7.4, 'flats'], [14.6, 'flats'], [15.12, 'blind']], 3: [[8.65, 'flats']], 4: [[0.4, 'blind'], [6.38, 'flats']] },
  plain: [['A', 0, null, -0.8, 4.6, 0, WHITE, 0.25], ['E', 0, null, -0.8, 4.6, 0, WHITE], ['P', 0, null, -0.8, 4.6, 0, WHITE, 0.25]],
  panes: [['A', 0.75, 3.9, 0.3, 2.2, 0.05, BIG, SMALL], ['A', 4.4, 6.7, 0.15, 2.85, 0.05, DOOR], ['A', 7.4, 10, 0.1, 3.4, 0.05, SHOP, CAFE], ['A', 11, 13.6, 0.2, 2.3, 0.05, BIG, OFFICE], ['P', 0.35, 1.65, 0, 3, 0.05, DOOR]],
  boxes: [['A', 4.1, 6.95, 2.95, 3.12, 0, 0.45, 0x5d5b55], ['A', 4, 7, -0.6, 0.14, 0, 0.5, 0xc9c5ba], ['A', 10.2, 10.75, -0.8, 4.55, 0, 0.08, 0xc3bfb4], ['A', 14.1, 15.1, -0.8, 4.55, 0, 0.08, 0xaaa69b],
    ['E', 7.7, 8.6, -0.8, 4.55, 0, 0.08, 0xe6e4dc], ['E', 0.02, 0.6, -0.8, 3.2, 0, 0.06, 0xb9b8b4], ['P', 5.6, 6.3, -0.8, 4.55, 0, 0.08, 0xe6e4dc], ['P', 3.1, 3.45, -0.8, 4.55, 0, 0.08, 0xe6e4dc]],
  cloths: [['E', 0.9, 7.5, 3.45, 1.7, 0.7, 0xdccfb4]],
  boards: [['A', 1, 3.75, 2.25, 3.1, 0.12, 'framed', 0.25], ['A', 7.1, 10.1, 3.45, 4.35, 0.2, 'nails', 0.3], ['A', 7.8, 9, 2.75, 3, 0.1, 'led', 0.9], ['A', 10.9, 14, 2.4, 3.15, 0.16, 'school', 0.3],
    ['E', 1.1, 7.5, 0.1, 3.1, 0.06, 'medicals', 0.3], ['E', 1.9, 6.6, 3.6, 4.35, 0.08, 'letters', 0.3], ['P', 1.75, 3.05, 0.2, 3, 0.06, 'shelves', 0.2], ['P', 3.6, 5.5, 0.2, 3, 0.06, 'posters', 0.15]],
  pictures: { medicals: [640, 300, medicals], shelves: [143, 308, shelves], posters: [190, 280, posters], nails: [330, 99, nails], led: plate(132, 28, '#1a0807', [['ΜΑΝΙΚΙΟΥΡ', 0.55, 'plain', 22, '#ff4030']]), school: [330, 80, school], framed: [280, 88, framed], letters },
  hedges: [['P', 1, 9, 13, 1]],
  glows: [['E', 4.3, 1.4, 3.2, 3.2, 2, 1.1], ['A', 8.7, 1.2, 2.6, 2, 1.9, 1]],
  street: [['clear', 'P', 5.4, 2.2, 2, 'tree'], ['clear', 'P', -2.1, 12.2, 2.5, 'tree'], ['clear', 'P', 5.4, 12.2, 2.5, 'tree'],
    ['mulberry', 'P', 0.2, 2.2, 0.85], ['mulberry', 'P', 4.5, 2.2, 0.85], ['mulberry', 'P', 3.4, 11, 1], ['mulberry', 'P', 7.6, 11.2, 1.1],
    ['scooter', 'P', 2, 2.5], ['scooter', 'P', 3, 2.5]],
};

const BEIGE = 0xd2c8b2, STONE = 0xb39c82;
const garden = {
  name: 'dorylaiou-gelonos garden', at: AT, seed: 2807, levels: 6, gf: 4.2, fh: 3.05, back: 1, first: 1, sun: true, paint: BEIGE, slab: [0.24, 0xc9c4b8],
  ring: [[-28.5, -14, 0], [-23.5, -28.9, 2], [-21.6, -28.2, 2], [-18.4, -37.7, 2], [-8.9, -34.5, 2], [-8.1, -36.8, 2], [-0.2, -34.1, 1], [-9.2, -7.6, 1]],
  frames: { G: { wall: 6 }, H: { wall: 7 } },
  flats: { rail: 'bars', iron: 0xa9a89f, cloth: 0xd9c8a4, stripes: false },
  storeys: { 6: [[0.5, 'blind'], [8, 'flats'], [11.4, 'blind'], [19.4, 'flats'], [27.4, 'flats'], [27.98, 'blind']], 7: [[4.6, 'flats'], [15, 'blind'], [19.4, 'flats'], [20.33, 'blind']] },
  plain: [['G', 0, null, -0.8, 4.2, 0, 0xc6bca6], ['H', 0, null, -0.8, 4.2, 0, 0xd2c8b0, 0.1]],
  panes: [
    ...[0, 1, 2, 3].flatMap((k) => [['H', 5.7, 8.2, 4.25 + 3.05 * k, 7.2 + 3.05 * k, 0.04, WINDOW, 0, 1, k + 1], ['H', 8.6, 11.1, 4.25 + 3.05 * k, 7.2 + 3.05 * k, 0.04, WINDOW, 0, 1, k + 1], ['H', 11.9, 14.4, 4.25 + 3.05 * k, 7.2 + 3.05 * k, 0.04, WINDOW, 0, 1, k + 1], ['G', 8.5, 11, 4.25 + 3.05 * k, 7.2 + 3.05 * k, 0.04, WINDOW, 0, 1, k + 1]]),
    ['G', 8.8, 10.7, 0.9, 3.3, 0.05, DOOR], ['G', 11.75, 14.25, 1.42, 4.15, 0.04, WINDOW, 0, 1, 0], ['G', 15.55, 18.05, 1.42, 4.15, 0.04, WINDOW, 0, 1, 0], ['G', 20.15, 22.65, 1.42, 4.15, 0.04, WINDOW, 0, 1, 0], ['G', 23.95, 26.45, 1.42, 4.15, 0.04, WINDOW, 0, 1, 0],
  ],
  boxes: [
    ['G', 8.2, 11.3, 3.5, 3.75, 0, 1.1, 0xd8d3c6], ['G', 8.25, 8.55, -0.8, 3.5, 0.75, 1.05, 0xc9c4b8], ['G', 10.95, 11.25, -0.8, 3.5, 0.75, 1.05, 0xc9c4b8],
    ['G', 8.6, 10.9, -0.8, 0.85, 0, 1, 0xcfc8ba], ['G', 8.6, 10.9, -0.8, 0.55, 1, 1.35, 0xcfc8ba], ['G', 8.6, 10.9, -0.8, 0.28, 1.35, 1.7, 0xcfc8ba],
    ['G', 0.6, 7.6, 1.2, 1.4, 0, 0.9, 0xc9c4b8], ['G', 11.8, 27.2, 1.2, 1.4, 0, 0.9, 0xc9c4b8],
    ['G', 0, 8.4, -0.8, 0.2, 2.2, 2.5, STONE], ['G', 11.1, 27.9, -0.8, 0.2, 2.2, 2.5, STONE],
    ['H', 7.55, 8.6, -0.5, 2.15, 0, 0.03, 0x9a9486], ['H', 9.1, 10, 1.95, 2.02, 0, 0.12, 0xc9c4b8], ['H', 10.4, 11.3, 3.5, 4, 0, 0.34, 0xd9d8d2], ['H', 11.6, 12.5, 3.5, 4, 0, 0.34, 0xd9d8d2],
    ['H', 18.6, 19.3, 0, 1.2, 0.1, 0.45, 0xb9b6aa],
    ...[5, 9.7, 14.3, 18.6].map((u) => ['H', u, u + 0.1, 19.4, 21.9, -0.2, -0.1, 0xe2e0da]), ['H', 4.8, 19, 21.9, 22.05, -2.6, 0, 0x6d5d4c],
  ],
  rails: [['G', 0.65, 7.55, 1.4, 0.9, 0.86, 'bars', 0x77756e], ['G', 11.85, 27.15, 1.4, 0.9, 0.86, 'bars', 0x77756e], ['G', 0.05, 8.35, 0.2, 0.8, 2.35, 'bars', 0x2c2e2c], ['G', 11.15, 27.85, 0.2, 0.8, 2.35, 'bars', 0x2c2e2c]],
  hedges: [['G', 0.6, 7.8, 1.6, 1.1], ['G', 11.6, 20, 1.6, 1.1]],
  boards: [['H', 7.62, 8.53, 0, 2.08, 0.05, 'steel'], ['H', 9.1, 10.4, 2.05, 3.4, 0.05, 'shut'], ['H', 12.3, 13.7, 2.05, 3.4, 0.05, 'shut'], ['H', 16.6, 18, 2.05, 3.4, 0.05, 'shut'], ['H', 10.9, 11.8, 0.2, 0.85, 0.05, 'vent'],
    ['G', 1.6, 3.3, 1.5, 3.6, 0.05, 'blinds'], ['G', 5, 6.7, 1.5, 3.6, 0.05, 'blinds']],
  pictures: { steel: [80, 180, gate('#54524c', '#393833')], shut: [120, 120, slats('#93a19f', '#74817f')], vent: [80, 60, gate('#2e2c28', '#8b877c')], blinds: [130, 160, slats('#b9bab4', '#8f908a')] },
  street: [['palm', 'G', 2.2, 1.5, 0.4], ['mulberry', 'G', 5, 1.7, 0.8], ['cypress', 'G', 7.9, 1.7, 0.7], ['bush', 'G', 11.8, 1.6, 0.9], ['mulberry', 'G', 14.4, 1.8, 1.1], ['mulberry', 'G', 18.8, 1.8, 1.15]],
};

const SAND = 0xdcc190, BLUEISH = 0x8f929b;
const corner = {
  name: 'dorylaiou-gelonos sand', at: AT, seed: 7085, levels: 5, gf: 5, fh: 3.05, back: 0, first: 1, sun: true, paint: SAND, slab: [0.24, 0xe0dccf],
  // not the style of flats, though it is that: the number of this house makes the game put a scaffold before those, so its balconies are made by hand
  style: 2,
  ring: [[15.5, -27.1, 0], [25.5, -24.3, 2], [25.3, -21.5, 0], [17.8, 0.4, 1], [8.6, -3.2, 1]],
  frames: { S: { wall: 3 }, D: { wall: 4 } },
  hedges: [['S', 3, 15, 10.6, 1.1]],
  storeys: { 3: [[9.88, 'blind']], 4: [[24.88, 'blind']] },
  cloths: [['S', 0.3, 6.3, 13.8, 1.5, 1.1, 0xd5d0c2], ['D', 2.4, 6.2, 10.75, 1.5, 1, 0xd5d0c2], ['D', 15, 19.4, 13.8, 1.5, 1, 0xd5d0c2], ['D', 19.8, 24.2, 16.85, 1.5, 0.9, 0xcfc4a8]],
  plain: [['S', 0, null, -0.8, 1.95, 0, BLUEISH, 0.4], ['S', 0, null, 1.95, 5, 0, SAND, 0.2], ['D', 0, null, -0.8, 1.95, 0, 0x8d887d, 0.4], ['D', 0, null, 1.95, 5, 0, SAND]],
  panes: [['S', 2.1, 4.5, 2, 4.75, 0.05, WINDOW, 0, 1, 0], ['S', 6.7, 8.7, 2.97, 4.9, 0.05, WINDOW, 0, 1, 0], ['S', 6.5, 8.9, 0, 2.1, 0.05, DOOR], ['D', 11.4, 13.4, 1.5, 4.3, 0.05, DOOR],
    ...[0, 1, 2, 3].map((k) => ['D', 11.2, 13.8, 5.1 + 3.05 * k, 7.95 + 3.05 * k, 0.04, WINDOW, 0, 1, k + 1])],
  boxes: [
    ['S', 1.2, 2, 3.1, 3.7, 0, 0.34, 0xd9d8d2], ['S', 4.9, 5.7, 3.2, 3.8, 0, 0.34, 0xd9d8d2], ['S', 0.95, 1.07, -0.6, 5, 0, 0.12, 0x9a8a72], ['S', 5.6, 6.2, -0.8, 1.95, 0, 0.05, 0xa3a5ab],
    ['D', 2, 10.6, 1.85, 2.08, 0, 1.1, 0xd8d3c6], ['D', 14.3, 24.5, 1.85, 2.08, 0, 1.1, 0xd8d3c6],
    ['D', 11, 14, 4.35, 4.6, 0, 1.1, 0xb5aea0], ['D', 13.5, 14, -0.8, 4.35, 0, 1, 0x8f8a80], ['D', 11.1, 13.5, -0.8, 1.45, 0, 1, 0xb9b1a2], ['D', 11.1, 13.5, -0.8, 0.95, 1, 1.35, 0xb9b1a2], ['D', 11.1, 13.5, -0.8, 0.45, 1.35, 1.7, 0xb9b1a2],
    ['D', 1.6, 10.9, -0.8, 0.35, 2, 2.25, 0x9d9484], ['D', 14.2, 24.8, -0.8, 0.35, 2, 2.25, 0x9d9484],
  ],
  rounds: [['S', 7.7, 0, 1.7, 2.35, 2.95, 0xd2cabb, -90, 90]],
  rails: [['D', 2.05, 10.55, 2.08, 0.9, 1.05, 'ornate', 0x3f3b37], ['D', 14.35, 24.45, 2.08, 0.9, 1.05, 'ornate', 0x3f3b37], ['D', 1.65, 10.85, 0.35, 1, 2.12, 'bars', 0x5a5751], ['D', 14.25, 24.75, 0.35, 1, 2.12, 'bars', 0x5a5751]],
  boards: [['S', 1.7, 2.3, 0.35, 1.5, 0.06, 'gate'], ['S', 2.7, 5.4, 0, 1.75, 0.06, 'gate'], ...[7.1].flatMap((u) => [0, 1, 2, 3].map((k) => ['S', u, u + 1.3, 6 + 3.05 * k, 7.35 + 3.05 * k, 0.05, 'red'])),
    ...[2.6, 5.4, 8.4, 14.9, 17.8, 21.2].map((u) => ['D', u, u + 1.5, 2.1, 4.2, 0.05, 'red'])],
  pictures: { gate: [200, 140, gate('#3f444a', '#8a9097')], red: [130, 140, slats('#5f3830', '#452620')], glass: [120, 180, (g, w, h) => { ground(g, w, h, '#2b3236'), (g.fillStyle = 'rgba(190,205,210,.2)'), g.fillRect(w * 0.12, 0, w * 0.2, h), (g.fillStyle = '#d9d4c8'); for (const x of [0, 0.47, 0.94]) g.fillRect(w * x, 0, w * 0.06, h); g.fillRect(0, 0, w, 7), g.fillRect(0, h * 0.72, w, 5); }] },
  street: [['clear', 'D', 10.1, 3.2, 1.5, 'tree'], ['clear', 'D', 18.6, 2.8, 1.5, 'tree'], ['mulberry', 'D', 0.8, 3.1, 1.1], ['mulberry', 'D', 5.3, 3.1, 1.1], ['mulberry', 'D', 9.3, 3.1, 1.1], ['mulberry', 'D', 14.2, 3.1, 1.15],
    ['mulberry', 'S', 9.4, 1.7, 0.5],
    ['mulberry', 'S', 14.5, 11.6, 0.9], ['mulberry', 'S', 9, 12.5, 0.9], ['mulberry', 'S', 4, 12.2, 0.9], ['clear', 'S', 11, 9, 3, 'stuff'], ['clear', 'S', 15.5, 9, 3, 'stuff']],
};
// The park over the road has no house of its own: its green hoops at the kerb hang on this one.
corner.boxes.push(...[7, 10, 13, 16].flatMap((u) => [['S', u, u + 0.09, -0.3, 0.8, 7.92, 8.01, 0x2f5646], ['S', u + 1.67, u + 1.76, -0.3, 0.8, 7.92, 8.01, 0x2f5646], ['S', u, u + 1.76, 0.8, 0.9, 7.92, 8.01, 0x2f5646]]));

const IRON = 0x4a4641, CAST = 0xe0dccf;
for (let k = 0; k < 4; k++) {
  const y = 5 + 3.05 * k, slabs = [['D', 2, 10.7, 1.2], ['D', 14.3, 24.88, 1.2], ['S', -1.2, 6.6, 1.19]];
  for (const [f, a, z, o] of slabs) corner.boxes.push([f, a, z, y - 0.2 - (f === 'S' ? 0.01 : 0), y + 0.04 - (f === 'S' ? 0.01 : 0), 0, o, CAST]);
  corner.rails.push(['D', 2.05, 10.65, y + 0.04, 0.95, 1.14, 'ornate', IRON], ['D', 14.35, 26, y + 0.04, 0.95, 1.14, 'ornate', IRON], ['S', -1.14, 6.55, y + 0.04, 0.95, 1.13, 'ornate', IRON]);
  for (const [i, [f, u]] of [['D', 2.6], ['D', 5.4], ['D', 8.4], ['D', 15.2], ['D', 18.2], ['D', 21.8], ['S', 1], ['S', 4]].entries()) (i * 5 + k * 3) % 4 === 0 ? corner.boards.push([f, u, u + 1.5, y + 0.06, y + 2.3, 0.05, 'red']) : corner.boards.push([f, u, u + 1.5, y + 0.06, y + 2.3, 0.05, 'glass']);
}

corner.boxes.push(['D', 3, 23, 17, 19.9, -7.5, -2, SAND], ['D', 2, 24.4, 19.9, 20.1, -8, -0.8, CAST], ['D', 0.2, 24.88, 17, 17.25, 0, 1, CAST], ['S', -1, 6.6, 17.01, 17.24, 0, 0.99, CAST]);
corner.rails.push(['D', 0.3, 25.8, 17.25, 0.95, 0.93, 'ornate', IRON], ['S', -0.9, 6.5, 17.24, 0.95, 0.92, 'ornate', IRON]);

const MARBLE = 0xcfc7b8;
const marble = {
  name: 'dorylaiou-gelonos marble', at: AT, seed: 7080, levels: 6, gf: 3.8, fh: 3.05, back: 1, first: 1, sun: true, paint: 0xded6c5, slab: [0.28, 0xe6e3da],
  ring: [[25.3, -21.5, 2], [40.1, -16.5, 0], [32.6, 5.4, 1], [17.8, 0.4, 0]],
  frames: { N: { wall: 2 } },
  flats: { rail: 'bars', iron: 0xe4e2da, cloth: 0x2b3a5c, stripes: false },
  storeys: { 2: [[7, 'flats'], [13.8, 'flats'], [15.62, 'blind']] },
  plain: [['N', 0, null, -0.8, 3.8, 0, MARBLE, 0.3]],
  panes: [...[2.2, 4.7, 8.4, 10.8].map((u) => ['N', u - 0.3, u + 1.29, 0.3, 3.2, 0.05, WINDOW, 0, 1, 0]), ['N', 6, 8, 0, 2.6, 0.06, DOOR]],
  boxes: [['N', 5.8, 6, -0.8, 2.85, 0, 0.18, 0xb5aea0], ['N', 8, 8.2, -0.8, 2.85, 0, 0.18, 0xb5aea0], ['N', 5.8, 8.2, 2.65, 2.85, 0, 0.18, 0xb5aea0], ['N', 0, 14, 3.25, 3.75, 0, 0.05, 0xb29c86]],
  rails: [2.15, 4.65, 8.35, 10.75].map((u) => ['N', u, u + 1.2, 0.75, 0.85, 0.12, 'bars', 0x8c877c]),
  boards: [['N', 8.45, 9.45, 0, 0.55, 0.05, 'vent'], ['N', 10.85, 11.85, 0, 0.55, 0.05, 'vent']],
  pictures: { vent: [90, 50, gate('#4a4a48', '#b9b9b2')] },
  street: [['planter', 'N', 8.9, 1]],
};

const OCHRE = 0xd6b071;
function wooden(g, w, h) {
  ground(g, w, h, '#241c17'), (g.fillStyle = '#75441f'), g.fillRect(w * 0.32, h * 0.26, w * 0.42, h * 0.74), (g.fillStyle = '#5b3315'); for (const y of [0.32, 0.56, 0.78]) g.fillRect(w * 0.37, h * y, w * 0.32, 4);
  (g.fillStyle = '#6b4022'), g.fillRect(0, h * 0.22, w, 7), g.fillRect(w * 0.3, 0, 6, h), g.fillRect(w * 0.74, 0, 6, h);
}
const ochre = {
  name: 'dorylaiou-gelonos ochre', at: AT, seed: 833, levels: 5, gf: 4.3, fh: 3.05, back: 0, first: 1, sun: true, paint: OCHRE, slab: [0.24, 0xd8cdb4],
  ring: [[-36, 8.5, 2], [-29.6, 1.8, 0], [-19.5, 11.3, 1], [-26.5, 18, 0]],
  frames: { O: { wall: 2 } },
  flats: { rail: 'bars', iron: 0x5b4a40, cloth: false },
  storeys: { 2: [[7.6, 'flats'], [9.69, 'blind']] },
  plain: [['O', 0, null, -0.8, 1.2, 0, 0xc9c5bb], ['O', 0, null, 1.2, 4.3, 0, OCHRE]],
  panes: [['O', 0.2, 2.25, 1.3, 4.2, 0.05, WINDOW, 0, 1, 0]],
  boxes: [['O', 2.3, 2.55, -0.8, 3.3, 0, 0.12, 0xc9c5bb], ['O', 4.75, 5, -0.8, 3.3, 0, 0.12, 0xc9c5bb], ['O', 2.3, 5, 3.1, 3.3, 0, 0.3, 0xc9c5bb], ['O', 7.3, 7.7, -0.8, 4.3, 0, 0.08, 0xc4a779]],
  boards: [['O', 2.6, 4.7, 0, 3.05, 0.05, 'wooden'], ['O', 5.4, 6.6, 2.2, 3.3, 0.05, 'brown'], ['O', 0.8, 1.9, 0.1, 1.05, 0.05, 'brown'], ['O', 5.4, 6.6, 0.1, 1.05, 0.05, 'brown']],
  pictures: { wooden: [200, 290, wooden], brown: [120, 110, slats('#6b4f38', '#4c3726')] },
  street: [['clear', 'O', 0.3, 3.1, 1.5, 'tree'], ['clear', 'O', 8.7, 12.4, 2, 'tree'], ['mulberry', 'O', 0, 2.3, 0.9], ['mulberry', 'O', 4.8, 2.3, 0.9]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '24_23': { 7085: corner, 2807: garden, 844: ang, 7080: marble, 833: ochre } };
