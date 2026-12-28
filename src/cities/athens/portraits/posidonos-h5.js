// Λεωφόρος Ποσειδώνος by the footbridge: the yacht shop and the hotel. Mapillary 380863727813210, 384138914057972, 1659536417904160, 358359493483710, 691801589717700, 1332537524037675 (December 2023).
// The positions these photos carry lie 9 to 12 m too far north-west along the avenue (the hotel's own corner gives it away): metres were taken after moving them back.
import { BIG, DOOR, OFFICE, SHOP, SMALL, ground, says } from './draw.js';

const AT = [-2062, 7147];
const GREY = 0x55565a, CREAM = 0xe6dcc0, PALE = 0xcdc7b9, BRICK = 0x9c7159;

const brick = (g, w, h) => {
  ground(g, w, h, '#9c7159');
  for (let y = 0, r = 0; y < h; y += 6, r++) {
    (g.fillStyle = '#7f5a47'), g.fillRect(0, y, w, 1.5);
    for (let x = (r % 2) * 9; x < w; x += 18) g.fillRect(x, y, 1.5, 6), (r * 7 + x) % 5 < 1 && ((g.fillStyle = '#ab8067'), g.fillRect(x + 2, y + 2, 15, 4), (g.fillStyle = '#7f5a47'));
  }
};
const boat = (g, x, y, s) => {
  (g.fillStyle = '#2f6fae'), g.beginPath(), g.moveTo(x, y - s), g.quadraticCurveTo(x + s, y - s * 0.2, x + s * 0.7, y + s * 0.4), g.lineTo(x, y + s * 0.4), g.fill();
  (g.strokeStyle = '#d9b44a'), (g.lineWidth = s * 0.14), g.beginPath(), g.arc(x, y, s * 1.05, 0.5, 3.4), g.stroke();
};
const nautilus = (g, w, h) => { ground(g, w, h, '#dcd8cd'); says(g, 'NAUTILUS', w / 2, h * 0.36, w * 0.9, 'plain', h * 0.6, '#33344f', 800); says(g, 'YACHT EQUIPMENT', w / 2, h * 0.82, w * 0.72, 'plain', h * 0.2, '#6f8f8c'); };
const small = (g, w, h) => { ground(g, w, h, '#ecebe5'); boat(g, w * 0.14, h * 0.5, h * 0.3); says(g, 'NAUTILUS', w * 0.6, h * 0.53, w * 0.68, 'plain', h * 0.5, '#3a4058'); };
const flag = (g, w, h) => {
  ground(g, w, h, '#e9e9ea'); boat(g, w * 0.5, h * 0.13, w * 0.24); says(g, 'NAUTILUS', w / 2, h * 0.27, w * 0.86, 'plain', w * 0.2, '#3a4a78');
  (g.fillStyle = '#7d86a0'); for (let k = 0; k < 8; k++) g.fillRect(w * (0.2 + 0.03 * (k % 3)), h * (0.36 + 0.063 * k), w * (0.6 - 0.06 * (k % 3)), h * 0.018);
};
const disc = (g, w, h) => {
  ground(g, w, h, '#55565a'); (g.fillStyle = '#efece4'), g.beginPath(), g.arc(w / 2, h / 2, w * 0.48, 0, 7), g.fill();
  (g.strokeStyle = '#8b8a86'), (g.lineWidth = w * 0.035), g.beginPath(), g.arc(w * 0.5, h * 0.5, w * 0.16, -0.5, -5.9, true), g.lineTo(w * 0.52, h * 0.52), g.stroke();
  g.beginPath(), g.moveTo(w * 0.42, h * 0.32), g.quadraticCurveTo(w * 0.62, h * 0.3, w * 0.7, h * 0.18), g.stroke();
  (g.fillStyle = '#b5b2aa'), g.fillRect(w * 0.34, h * 0.76, w * 0.32, h * 0.025);
};
const gee = (g, w, h) => { ground(g, w, h, '#e4dfd1'); says(g, 'G', w / 2, h * 0.54, w, 'plain', h * 0.8, '#8f8c84', 500); };
const shutter = (back, ink) => (g, w, h) => {
  ground(g, w, h, back); (g.lineWidth = w * 0.07), (g.lineCap = 'round');
  for (let k = 0; k < 9; k++) (g.strokeStyle = ink[k % ink.length]), g.beginPath(), g.moveTo(w * (0.12 + 0.09 * k), h * (0.25 + 0.05 * (k % 3))), g.bezierCurveTo(w * (0.3 + 0.07 * k), h * 0.4, w * 0.09 * k, h * 0.6, w * (0.16 + 0.08 * k), h * (0.86 - 0.05 * (k % 2))), g.stroke();
  (g.fillStyle = 'rgba(30,25,25,.3)'); for (let y = 0; y < h; y += 9) g.fillRect(0, y, w, 2);
};

const wave = (a, z, y0, y1, out, col, step = 0.4) => {
  const n = Math.round((z - a) / step), d = (z - a) / n;
  return Array.from({ length: n }, (_, k) => ['N', a + d * k, a + d * (k + 1), y0, y1, 0, out((k + 0.5) / n), col]);
};
const handrail = (a, z, y, out) => { const n = 25, d = (z - a) / n; return Array.from({ length: n }, (_, k) => ['N', a + d * k, a + d * (k + 1), y, y + 0.05, out((k + 0.5) / n) - 0.14, out((k + 0.5) / n) - 0.06, 0x8d8f90]); };
const belly = (t) => 1.75 + 0.75 * Math.cos(t * Math.PI * 1.25 - 0.3), crest = (t) => 1.7 - 0.95 * Math.cos(t * Math.PI * 1.35);
const FLOORS = [5.6, 9.2, 12.8];
// the kiosk stands free on the pavement: its middle and half its width
const K = 13, O = 7.5, B = 1.2;

const yachts = {
  name: 'posidonos-h5 yachts', at: AT, seed: 31082, levels: 4, gf: 5.6, fh: 3.6, back: 0, first: 1, sun: true, paint: PALE, slab: [0.2, PALE],
  ring: [[14, -8.5, 0], [2.7, 3.1, 1], [-7.6, -6.8, 1], [-3.4, -11.1, 1], [-5.8, -13.4, 2], [1.4, -20.8, 2]],
  frames: {
    N: { wall: 1 }, L: { wall: 2 }, M: { wall: 3 }, pier: { wall: 1, from: [11.2, 0], to: [11.2, 0.9] }, flag: { wall: 1, from: [6.4, 6.6], to: [6.4, 7.5] },
    kf: { wall: 1, from: [K - B, O + B], to: [K + B, O + B] }, kl: { wall: 1, from: [K - B, O - B], to: [K - B, O + B] }, kr: { wall: 1, from: [K + B, O + B], to: [K + B, O - B] },
  },
  storeys: { 1: [[14.28, 'blind']], 2: [[6.01, 'blind']], 3: [[3.32, 'blind']] },
  plain: [['N', 0, null, -0.8, 5.6, 0, 0x8c867b], ['L', 0, null, -0.8, 5.6, 0, PALE], ['M', 0, null, -0.8, 5.6, 0, PALE]],
  panes: [
    ['N', 0.8, 8.8, 0.45, 2.95, 0.05, SHOP, SMALL, 3], ['N', 9.3, 10.9, 0.45, 3, 0.05, DOOR],
    ...FLOORS.flatMap((y, k) => [['N', 0.6, 9, y + 0.1, y + 2.9, 0.04, BIG, OFFICE, 4, k + 1], ['N', 9.9, 11.1, y + 0.1, y + 3.1, 0.04, BIG, OFFICE, 1, k + 1], ['L', 1, 5, y + 0.9, y + 2.6, 0.04, BIG, OFFICE, 2, k + 1]]),
  ],
  boxes: [
    ['N', 11.2, 14.26, -0.8, 16.1, 0, 0.9, BRICK], ['N', 9.05, 9.75, 5.6, 16.1, 0, 0.35, BRICK],
    ...FLOORS.flatMap((y) => [...wave(0, 10.2, y - 0.4, y + 0.75, belly, PALE), ...handrail(0, 10.2, y + 1.02, belly)]),
    ...wave(1.4, 14.2, 16.02, 17, crest, PALE),
    ['N', 0, 11.1, -0.8, 0.14, 0, 2.6, 0xc9bfa9], ['N', 0, 11.1, 0.14, 0.29, 0, 2.2, 0xc9bfa9], ['N', 0, 11.1, 0.29, 0.43, 0, 1.8, 0xc9bfa9],
    ['N', 6.6, 9.2, -0.8, 0.65, 3.6, 5.2, BRICK],
    ['N', 6.37, 6.4, -0.3, 3.4, 6.55, 6.6, 0x444444], ['N', 6.41, 6.43, 0.5, 3.4, 6.6, 7.5, 0xe9e9ea],
    ['N', K - B, K + B, -0.6, 2.5, O - B, O + B, 0x9a968c],
    // the hipped awning in thin steps, since boxes cannot slope
    ...Array.from({ length: 9 }, (_, k) => { const r = 2.1 - 0.13 * k; return ['N', K - r, K + r, 2.4 + 0.1 * k, 2.5 + 0.1 * k + (k ? 0 : 0.001), O - r, O + r, 0xd8d2c4]; }),
    ['N', K - 0.95, K + 0.95, 3.3, 3.95, O - 0.95, O + 0.95, 0xcbc5b8],
  ],
  boards: [
    ['N', 0.6, 9, 3.15, 5.1, 0.08, 'nautilus', 0.25], ['N', 5.2, 8.2, 2.35, 2.95, 0.12, 'small', 0.2], ['flag', 0, 0.9, 0.5, 3.4, 0.03, 'flag'],
    ...[-0.2, 3.4, 7, 10.6].flatMap((y) => [['N', 11.2, 14.26, y, y + 3.6, 0.92, 'brick'], ['pier', 0, 0.9, y, y + 3.6, 0.02, 'brickside']]),
    ['N', 11.2, 14.26, 14.2, 16, 0.92, 'bricktop'], ['pier', 0, 0.9, 14.2, 16, 0.02, 'brickside'],
    ['kf', 0.2, 2.2, 0.1, 2.3, 0.03, 'green'], ['kl', 0.2, 2.2, 0.1, 2.3, 0.03, 'red'], ['kr', 0.2, 2.2, 0.1, 2.3, 0.03, 'red'],
  ],
  pictures: {
    nautilus: [700, 164, nautilus], small: [330, 66, small], flag: [110, 350, flag], brick: [306, 360, brick], bricktop: [306, 180, brick], brickside: [90, 360, brick],
    green: [200, 220, shutter('#8d8a84', ['#2f9c86', '#38b09a', '#2f9c86', '#c4574a'])], red: [200, 220, shutter('#77706a', ['#8e2f48', '#a63b56', '#8e2f48', '#23202a'])],
  },
  glows: [['N', 4.6, 1.4, 4, 3, 2, 1]],
  street: [['clear', 'N', 7.5, 6.5, 5, 'tree'], ['clear', 'N', K, O, 2.4],
    ['orange', 'N', 7.8, 4.4, 1.1], ['bush', 'N', 6.9, 4.3, 0.8], ['bush', 'N', 8.8, 4.4, 0.9], ['scooter', 'N', 10.7, 8.2, 30]],
};

const DOORS = [1, 3.9, 6.9, 9.9, 12.9], STOREYS = [3.6, 6.8, 10, 13.2, 16.4], ROOF = 19.6;
const slats = (f, a, z, o) => Array.from({ length: 8 }, (_, k) => [f, a, z, 0.1 + 0.2 * k, 0.27 + 0.2 * k, o, o + 0.05, 0x7d8891]);
const hotel = {
  name: 'posidonos-h5 hotel', at: AT, seed: 31069, levels: 6, gf: 3.6, fh: 3.2, back: 0, first: 1, sun: true, paint: CREAM, slab: [0.2, GREY],
  // the map's outline is that of the balconies: the walls stand 1.4 m behind it on both streets
  ring: [[14, -8.5, 2], [25.1, 2.2, 1], [14.77, 12.82, 1], [3.67, 2.1, 0]],
  frames: { S: { wall: 1 }, N: { wall: 2 } },
  storeys: { 1: [[14.82, 'blind']], 2: [[15.43, 'blind']] },
  plain: [['N', 0, null, -0.8, 3.6, 0, 0x77756f], ['S', 0, null, -0.8, 3.6, 0, 0xd9d2bf]],
  panes: [
    ['N', 5.2, 7.4, 0, 2.5, 0.05, DOOR], ['N', 9, 14.6, 0.2, 2.8, 0.05, BIG, SMALL, 3],
    ...STOREYS.flatMap((y, s) => [...DOORS.filter((u) => s || u !== 6.9).map((u) => ['N', u - 0.7, u + 0.7, y + 0.05, y + 2.4, 0.04, BIG, OFFICE, 2, s + 1]), ...[7, 11.5].map((u) => ['S', u - 0.7, u + 0.7, y + 0.05, y + 2.4, 0.04, BIG, OFFICE, 2, s + 1])]),
  ],
  boxes: [
    ...[...STOREYS, ROOF].flatMap((y) => [
      ['N', 0, 15.43, y - 0.2, y, 0, 1.25, 0xd8d0bb], ['N', 0, 16.83, y - 0.35, y + 0.22, 1.25, 1.4, GREY],
      // at the corner the band runs on as a bare beam, held by white brackets
      ['S', -1.25, 14.8, y - 0.35, y + 0.22, 1.25, 1.4, GREY], ['S', 5, 14.8, y - 0.2, y, 0, 1.25, 0xd8d0bb], ...[0.3, 2.6].map((u) => ['S', u, u + 0.3, y - 0.3, y + 0.1, 0, 1.25, 0xece8dc]),
    ]),
    ...STOREYS.flatMap((y, s) => [2.45, 5.4, 8.4, 11.4].filter((u) => s || u > 9).map((u) => ['N', u, u + 0.06, y, y + 1.75, 0, 1.15, GREY])),
    ['N', 4.4, 8.3, 3.4, 6.45, 0, 1.38, GREY],
    ...[[0, 2.75, 2.98], [0.18, 2.98, 3.16], [0.5, 3.16, 3.32], [0.95, 3.32, 3.45]].map(([d, a, b]) => ['N', 4.4 + d, 8.3 - d, a, b, 1.42, 6, 0xe4dfd1]),
    ...[4.45, 8.15].map((u) => ['N', u, u + 0.1, -0.5, 2.75, 5.8, 5.9, 0x3f4443]),
    ['N', 8.7, 15, 2.35, 2.5, 0.05, 4.6, 0x6d7274],
    ...slats('N', 8.5, 18.8, 6), ...slats('S', -6.03, 14.6, 3.37),
    ...Array.from({ length: 10 }, (_, k) => ['N', 0.4 + 1.63 * k, 0.5 + 1.63 * k, ROOF + 0.2, ROOF + 2.4, 1.12, 1.22, 0xd9d9d4]), ['N', 0.4, 15.2, ROOF + 2.36, ROOF + 2.46, 1.1, 1.24, 0xd9d9d4], ['N', 0.4, 15.2, ROOF + 1.5, ROOF + 1.55, 1.13, 1.21, 0xd9d9d4],
    ['N', 15.1, 15.3, ROOF, ROOF + 4, 0.6, 0.8, 0xd5d3cc],
  ],
  rails: [
    ...STOREYS.flatMap((y, s) => [['N', s ? 0.05 : 8.35, 15.4, y + 0.2, 0.85, 1.18, 'bars', 0x33302e], ['S', 5, 14.7, y + 0.2, 0.85, 1.18, 'bars', 0x33302e]]),
    ['N', 0.45, 15.15, ROOF + 0.2, 2.2, 1.17, 'glass', 0x9dbccb], ['S', 0.3, 9, ROOF + 0.2, 2.2, 1.1, 'glass', 0x9dbccb],
  ],
  boards: [['N', 5.4, 7.3, 4.4, 6.3, 1.42, 'disc', 0.3], ['N', 6.1, 6.6, 2.8, 3.3, 6.03, 'gee', 0.15]],
  pictures: { disc: [230, 230, disc], gee: [60, 60, gee] },
  glows: [['N', 6.3, 3.4, 3, 2.6, 2.2, 1]],
  street: [['clear', 'N', 8, 6, 9, 'tree'], ['orange', 'N', 0.2, 4.2, 1.8], ['orange', 'N', 2.2, 3.6, 1.6], ['bush', 'N', 0.2, 4.2, 1.3], ['bush', 'N', 2.2, 4.3, 1.2],
    ['planter', 'N', 4, 6.6], ['planter', 'N', 5.6, 10.3], ['planter', 'N', 7, 10.3],
    // evergreens as thick as a wall hide the side street's front up to the third storey
    ...[[16.9, 3, 1.1], [16.8, 1.2, 0.95], [18, 1.9, 0.9]].map(([u, o, z]) => ['cypress', 'N', u, o, z]), ...[[2.6, 1.1], [4.4, 1.25], [6.2, 1.1], [8.2, 1.2], [10.4, 1.1], [12.6, 1.2]].map(([u, z]) => ['cypress', 'S', u, 2.4, z]),
    ['bush', 'N', 15.6, 4.2, 1.1], ['bush', 'N', 17.9, 4.4, 1.1], ['bush', 'S', 3.5, 2.3, 1], ['bush', 'S', 7.2, 2.3, 1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '9_55': { 31082: yachts, 31069: hotel } };
