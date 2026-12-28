// The COSMOS tower on Λεωφόρος Κηφισίας, corner with its side street. Mapillary 7969644769728494 and 4987034384665905 (April 2022), 722204762263431, 5099632930164464, 555530676101817 (June 2022), 1035328387100932.
// The two photographs from the avenue lie about 3 m off the map; measured with that put right, the front fills the wall of the map exactly.
import { BIG, OFFICE, PHARMACY, SHOP, ground, says } from './draw.js';

const AT = [2834, -2076];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const BLUE = [62, 122, 168], PURPLE = [90, 77, 112], DUSK = [38, 52, 96], SMOKE = [66, 80, 92];
/** Mirror glass: cols by rows of panes, kind(col, row from below) gives the colour. Painted, because panes of the game show rooms and this glass shows only sky. */
const glass = (cols, rows, kind, seed = 5) => (g, w, h) => {
  const r = dice(seed), a = w / cols, b = h / rows; ground(g, w, h, '#1d2a3c');
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    const k = 0.93 + 0.14 * r() + 0.1 * (1 - j / rows); (g.fillStyle = `rgb(${kind(i, j).map((v) => Math.min(255, v * k) | 0)})`), g.fillRect(i * a + 0.7, h - (j + 1) * b + 0.7, a - 1.4, b - 1.4);
  }
};
const WHITE = '#c9c9cb';
/** The white band that climbs over the wedge in steps: corners as [part of the width, metres above the foot]. */
const climb = (tall, thick, ...pts) => (g, w, h) => {
  glass(4, 11, () => BLUE, 9)(g, w, h); const m = h / tall, line = (dx, dy, col) => { (g.strokeStyle = col), (g.lineWidth = thick * m), (g.lineJoin = 'miter'), g.beginPath(); pts.forEach(([x, y], k) => g[k ? 'lineTo' : 'moveTo'](x * w + dx, h - y * m + dy)), g.stroke(); };
  line(-0.35 * m, -0.35 * m, '#1c2740'), line(0, 0, WHITE);
};
const strokes = (g, x, y, w, n, step, col) => { g.fillStyle = col; for (let k = 0; k < n; k++) g.fillRect(x, y + k * step, w * (k % 2 ? 0.7 : 1), step * 0.42); };

function chemist(g, w, h) {
  ground(g, w, h, '#b9c2c0'); const m = w / 6.2;
  (g.fillStyle = '#e9ecee'), g.fillRect(0.1 * m, 0.55 * m, 2.5 * m, h); says(g, 'Fillerina', 1.1 * m, 0.85 * m, 1.7 * m, 'plain', 0.34 * m, '#4a4f58');
  (g.fillStyle = '#cfb3a4'), g.beginPath(), g.ellipse(1.5 * m, 2.1 * m, 0.75 * m, 0.8 * m, 0, 0, 7), g.fill(), (g.fillStyle = '#eef2f3'), g.fillRect(0.3 * m, 2.6 * m, 0.4 * m, 0.7 * m);
  (g.fillStyle = '#4f7a70'), g.fillRect(2.75 * m, 0.55 * m, 3.4 * m, h); const r = dice(3);
  for (let y = 0; y < 4; y++) for (let x = 0; x < 12; x++) (g.fillStyle = ['#a9b8b0', '#4f8f69', '#93a5a5', '#7397a0'][(r() * 4) | 0]), g.fillRect((2.9 + 0.27 * x) * m, (1.05 + 0.52 * y) * m, 0.2 * m, 0.34 * m);
  (g.fillStyle = '#e4e8e6'); for (const x of [2.7, 3.85, 5, 6.1]) g.fillRect(x * m, 0.5 * m, 0.07 * m, h);
  (g.fillStyle = '#8b9794'), g.fillRect(0, 0, w, 0.52 * m); says(g, 'ΦΑΡΜΑΚΕΙΟ', 2 * m, 0.27 * m, 3.4 * m, 'plain', 0.42 * m, '#3f7f58'); (g.fillStyle = '#123a22'), g.fillRect(3.9 * m, 0.08 * m, 2.2 * m, 0.38 * m), says(g, 'ΑΝΟΙΚΤΟ', 5 * m, 0.28 * m, 2 * m, 'plain', 0.3 * m, '#35f06a');
}
const cross = (g, x, y, a, col) => { (g.fillStyle = col), g.fillRect(x - a / 2, y - a / 6, a, a / 3), g.fillRect(x - a / 6, y - a / 2, a / 3, a); };
const pharmacy = (g, w, h) => { ground(g, w, h, '#dfe5e2'), says(g, 'PHARMACY', w * 0.4, h * 0.5, w * 0.7, 'plain', h * 0.42, '#4b6a63'), cross(g, w * 0.87, h * 0.5, h * 0.7, '#2f9c74'); };
const plus = (g, w, h) => { ground(g, w, h, '#0e2417'), cross(g, w / 2, h / 2, w * 0.9, '#25e45c'); };
const cosmos = (g, w, h) => { ground(g, w, h, WHITE), says(g, 'C O S M O S', w * 0.4, h * 0.52, w * 0.58, 'plain', h * 0.55, '#7d6a48', 800), says(g, 'center', w * 0.82, h * 0.56, w * 0.22, 'plain', h * 0.38, '#7d6a48'); };
/** The advert of the college; the graduate on it is left out. */
const college = (left) => (g, w, h) => {
  ground(g, w, h, left ? '#3b3f7c' : '#23242f'); (g.fillStyle = '#d9692f'), g.beginPath(), g.moveTo(0, h * 0.62), g.quadraticCurveTo(w * 0.3, h * 0.95, w * 0.75, h), g.lineTo(w * 0.55, h), g.quadraticCurveTo(w * 0.2, h * 0.98, 0, h * 0.8), g.fill();
  (g.fillStyle = '#33408c'), g.beginPath(), g.moveTo(0, h * 0.8), g.quadraticCurveTo(w * 0.2, h * 0.98, w * 0.5, h), g.lineTo(0, h), g.fill();
  const x = left ? w * 0.8 : w * 0.2; (g.fillStyle = left ? '#d9692f' : '#2f62b4'), g.fillRect(x - w * 0.09, h * 0.08, w * 0.18, h * 0.42), says(g, 'IEF', x, h * 0.3, w * 0.15, 'plain', h * 0.2, '#f2f2f4', 800);
  if (left) return (g.fillStyle = '#8d93bd'), g.fillRect(w * 0.12, h * 0.15, w * 0.45, h * 0.36), (g.fillStyle = '#b9bdd8'), g.fillRect(w * 0.2, h * 0.22, w * 0.2, h * 0.2);
  strokes(g, w * 0.36, h * 0.14, w * 0.24, 5, h * 0.09, '#d8d8de'), says(g, 'www.ief.gr', w * 0.17, h * 0.88, w * 0.24, 'plain', h * 0.09, '#f2f2f4');
  (g.fillStyle = '#0c0c10'), g.beginPath(), g.moveTo(w * 0.66, h * 0.3), g.lineTo(w * 0.8, h * 0.18), g.lineTo(w * 0.95, h * 0.3), g.lineTo(w * 0.81, h * 0.42), g.fill(), g.fillRect(w * 0.73, h * 0.38, w * 0.15, h * 0.16);
};
function olive(g, w, h) {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#8fb6dc'), f.addColorStop(0.62, '#5b8fc6'), f.addColorStop(0.66, '#2f64a4'), f.addColorStop(1, '#3a6f9f'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = '#5d7446'), g.beginPath(), g.moveTo(w * 0.35, h), g.quadraticCurveTo(w * 0.7, h * 0.78, w, h * 0.8), g.lineTo(w, h), g.fill(); const r = dice(8);
  const tree = (x, y, a) => { (g.strokeStyle = '#4c4438'), (g.lineWidth = a * 0.3), g.beginPath(), g.moveTo(x, y), g.lineTo(x + a * 0.15, y + a * 1.6), g.stroke(); for (let k = 0; k < 60; k++) (g.fillStyle = ['#4d5c48', '#5f6f57', '#3e4b3c'][k % 3]), g.beginPath(), g.arc(x + (r() - 0.5) * a * 2, y - r() * a * 1.2, a * 0.26, 0, 7), g.fill(); };
  tree(w * 0.42, h * 0.45, h * 0.24), tree(w * 0.8, h * 0.66, h * 0.09), strokes(g, w * 0.36, h * 0.42, w * 0.24, 3, h * 0.05, '#e6edf2');
}
const marble = (g, w, h) => { ground(g, w, h, '#cfcac0'); g.fillStyle = '#aaa59b'; for (let x = 0; x < w; x += w / 8) g.fillRect(x, 0, 1.5, h); for (let y = 0; y < h; y += h / 14) g.fillRect(0, y, w, 1.5); };

const STONE = 0xc6c4c0, SIDE = 0x26345e, FOOT = 4.4, TOP = 28.4;
const left = [[3, 6.1], [2.1, 5.3], [1, 4.3], [-0.2, 3]], right = [[23.9, 26.9], [24.9, 27.9], [25.8, 28.9], [26.7, 29.8]];
const cubes = [left, right].flatMap((side) => side.map(([a, z], k) => [a, z, 8.4 + 4 * k]));
const flanks = [[14, 19, 12.4], [6, 11.5, 16.4], [19, 25, 20.4], [30, 35, 12.4], [46.5, 50.5, 16.4], [50.5, 56, 8.4]];
const windows = [1.5, 5, 8.5, 12, 15.5, 19, 22.5, 26, 30.5];
// The side street wall is one straight line of 62 m; it has two more points in the ring because nothing may stand further than 20 m from one.
const cosmosTower = {
  name: 'kifisias-h4 cosmos', at: AT, seed: 28898, levels: 7, gf: FOOT, fh: 4, back: 0, first: 9, paint: 0x4a6f92, slab: [0.2, 0x3a4f6c],
  ring: [[19.2, -26.9, 1], [16.71, -21.16, 1], [15.34, -21.76, 1], [13.67, -17.9, 1], [12.29, -18.5, 1], [7.36, -7.13, 1], [10.11, -5.94, 1], [7.4, 0.3, 1], [1, -2.3, 2], [0, 0.3, 1], [-16.49, -6.29, 1], [-37.67, -14.74, 1], [-58.1, -22.9, 0], [-55.6, -29.1, 2], [-57, -46.1, 1], [-44.5, -58.1, 0], [-24.7, -47.7, 0]],
  frames: { RT: { wall: 0 }, a: { wall: 1 }, NB: { wall: 2 }, b: { wall: 3 }, R: { wall: 4 }, c: { wall: 5 }, F: { wall: 6, from: [0, 0], to: [29.66, 0] }, LT: { wall: 6 }, V: { wall: 7 }, J: { wall: 8 }, S: { wall: 11, from: [0, 0], to: [62.56, 0] }, W: { wall: 14 },
    WL: { wall: 6, from: [9.2, -3], to: [13, 0] }, WR: { wall: 6, from: [13, 0], to: [16.7, -3] } },
  storeys: { 0: [[6.26, 'blind']], 1: [[1.5, 'blind']], 2: [[4.21, 'blind']], 3: [[1.5, 'blind']], 4: [[12.4, 'blind']], 5: [[3, 'blind']], 6: [[6.8, 'blind']], 7: [[6.89, 'blind']], 8: [[2.79, 'blind']], 9: [[17.76, 'blind']], 10: [[22.8, 'blind']], 11: [[22, 'blind']], 13: [[17.06, 'blind']], 14: [[17.33, 'blind']] },
  plain: [...['RT', 'a', 'NB', 'b', 'c', 'LT', 'V', 'J', 'S', 'W'].map((f) => [f, 0, null, -0.8, FOOT, 0, STONE]), ['R', 0, null, -0.8, FOOT, 0, 0x4a4642], ['WL', 0, null, 7, TOP, 0, 0x3e7aa8], ['WR', 0, null, 7, TOP, 0, 0x3e7aa8]],
  panes: [['F', 7.5, 10, 0.9, 3.3, -2.95, SHOP, PHARMACY], ['F', 10.6, 16.6, 0.9, 3.9, -2.95, BIG, OFFICE, 3], ['F', 10.3, 16.4, 5.2, 6.9, -0.7, BIG, OFFICE, 4],
    ...windows.map((u) => ['S', u, u + 2.4, 1.5, 3.7, 0.04, BIG, OFFICE]), ['S', 37.6, 42.6, 1.4, 4.1, 0.04, BIG, OFFICE, 3], ['S', 37.6, 42.6, 8.6, 12, 0.08, BIG, OFFICE, 4], ['S', 46, 55.5, 1, 4.2, 0.04, BIG, OFFICE, 5]],
  boxes: [
    ...cubes.map(([a, z, y]) => ['F', a, z, y, y + 3.98, 0, 1, SIDE]), ...flanks.map(([a, z, y]) => ['S', a, z, y, y + 3.98, 0, 0.8, SIDE]),
    ['F', 6.2, 7.2, -0.8, 9.3, 0.02, 0.4, STONE], ['F', 6.2, 9.9, 8.4, 9.32, -2.9, 0.42, STONE], ['F', 16.3, 17.1, -0.8, 23.6, -2.95, -1.9, STONE],
    ['F', 10, 16.5, 4.1, 5.1, -2.95, -0.2, STONE], ['F', 10.2, 16.4, 5.1, 7, -2.95, -0.74, 0x33363c],
    ['F', 0, 17.5, -1.5, 0, -2.95, 2.5, 0xb2afaa], ['F', 0, 17.5, 0, 0.3, -2.95, 2.1, 0xbdbab5], ['F', 0, 17.5, 0.3, 0.6, -2.95, 1.7, 0xc8c5c0], ['F', 0, 17.5, 0.6, 0.9, -2.95, 1.3, 0xd0cdc8],
    ['S', 36, 37.4, -0.8, 13.4, 0, 1.4, 0xd8d3c8], ['S', 42.8, 44.8, -0.8, 13.4, 0, 1.4, 0xd8d3c8], ['S', 37.4, 42.8, 12.2, 13.38, 0, 1.38, 0xd8d3c8], ['S', 37.4, 42.8, 4.4, 5.5, 0, 1.7, 0xd8d3c8], ['S', 37.4, 42.8, 5.5, 8.4, 0, 0.3, 0xcfc9bc],
    ...[0, 1, 2, 3].map((k) => ['S', 37.4, 42.8, k ? 0.35 * k - 0.01 : -0.8, 0.35 * (k + 1), 0, 3.4 - 0.5 * k, 0xd3cdc2]),
    ['S', 12, 35.8, -0.8, 0.75, 3.9, 4.15, 0xcdc7bb], ['S', 45, 57, -0.8, 0.75, 3.9, 4.15, 0xcdc7bb], ['S', 0, 36, 4.2, 4.5, 0, 0.12, 0xd8d3c8],
  ],
  floors: [['F', [[9.2, -3], [13, 0], [13, 0], [16.7, -3]], 7, false, 0x2b2d33], ['F', [[9.2, -3], [13, 0], [13, 0], [16.7, -3]], TOP, true, 0x6a7078]],
  rails: [['V', 0.3, 6.8, 0, 1, 2, 'bars', 0x858a8c]],
  boards: [
    ['F', 0, 6.8, FOOT, TOP, 0.04, 'towerL'], ['RT', 0, 6.26, FOOT, TOP, 0.04, 'towerR'], ['NB', 0, 4.21, FOOT, TOP, 0.04, 'narrow'], ['R', 0, 3, FOOT, TOP, 0.04, 'purple'], ['R', 9.4, 12.4, FOOT, TOP, 0.04, 'purple'],
    ['c', 0, 3, FOOT, TOP, 0.04, 'dusk'], ['a', 0, 1.5, FOOT, TOP, 0.04, 'dusk'], ['b', 0, 1.5, FOOT, TOP, 0.04, 'dusk'], ['WL', 0, 4.84, 7, TOP, 0.04, 'wedgeL'], ['WR', 0, 4.76, 7, TOP, 0.04, 'wedgeR'],
    ...cubes.map(([a, z, y]) => ['F', a, z, y, y + 3.98, 1.03, 'cube']), ...flanks.map(([a, z, y]) => ['S', a, z, y, y + 3.98, 0.83, 'cube']),
    ['V', 0, 6.89, FOOT, TOP, 0.04, 'towerV'], ['V', 0.3, 6.8, 0.9, 4.2, 0.06, 'olive', 0.1],
    ...[[0, 12], [12, 24], [24, 36], [44.8, 56]].map(([a, z]) => ['S', a, z, 4.5, TOP, 0.04, 'flank']), ['S', 36, 44.8, 13.4, TOP, 0.04, 'flank'], ['S', 57.2, 60.4, 0.8, TOP, 0.04, 'strip'], ['S', 60.4, 62.5, 0, TOP, 0.05, 'marble'], ['S', 56, 57.2, 0, TOP, 0.05, 'marble'], ['J', 0, 2.79, 0, TOP, 0.04, 'marble'], ['W', 0, 17.3, FOOT, TOP, 0.04, 'flank'],
    ['F', 0, 6.18, 0.92, 4.38, 0.06, 'chemist', 0.35], ['F', 7.6, 9.9, 3.4, 4, -2.8, 'pharmacy', 0.5], ['F', 10, 16.5, 4.15, 5.05, -0.16, 'cosmos', 0.1], ['S', 37.5, 42.7, 4.55, 5.35, 1.74, 'cosmos', 0.1],
    ['NB', 0.05, 4.16, 0.8, 4, 0.07, 'collegeL', 0.1], ['RT', 0.05, 6.2, 0.8, 4, 0.07, 'collegeR', 0.1], ['F', -0.1, 0.9, 4.5, 5.5, 1.2, 'plus', 0.9], ['V', 6, 7, 4.5, 5.5, 0.6, 'plus', 0.9],
  ],
  pictures: {
    towerL: [204, 720, glass(6, 12, (i, j) => (j < 1 ? PURPLE : i < (j < 5 ? 3 : j < 8 ? 2 : 1) ? PURPLE : BLUE))], towerR: [188, 720, glass(6, 12, (i, j) => (j < 1 ? PURPLE : i > (j < 5 ? 2 : j < 8 ? 3 : 4) ? PURPLE : BLUE), 7)],
    narrow: [126, 600, glass(3, 12, () => BLUE, 11)], purple: [70, 480, glass(2, 12, () => PURPLE)], dusk: [70, 480, glass(2, 12, () => DUSK)], cube: [120, 150, glass(3, 2, () => [72, 136, 178], 4)],
    wedgeL: [170, 749, climb(21.4, 0.75, [0.08, 0], [0.08, 5.9], [0.55, 5.9], [0.55, 10], [0.86, 10], [0.86, 16.2], [1.1, 16.2])], wedgeR: [167, 749, climb(21.4, 0.75, [-0.1, 16.2], [0.9, 16.2], [0.9, 0])],
    towerV: [200, 700, glass(6, 12, (i, j) => (i > 4 && j > 2 && j < 10 ? PURPLE : i === 4 && j > 5 && j < 8 ? PURPLE : BLUE), 13)], strip: [80, 600, glass(3, 13, (i, j) => (j < 5 ? (i === 1 ? DUSK : [72, 58, 78]) : i === 2 ? PURPLE : BLUE), 3)],
    flank: [300, 598, glass(10, 12, (i, j) => (j < 2 ? (i > 2 && i < 7 ? [72, 63, 66] : SMOKE) : j < 5 ? (i > 5 && i < 9 && j - 1 > 8 - i ? DUSK : i < 3 ? SMOKE : [52, 84, 118]) : i + j > 13 && i + j < 16 ? PURPLE : BLUE), 21)],
    marble: [60, 600, marble], olive: [560, 284, olive], chemist: [600, 335, chemist], pharmacy: [230, 60, pharmacy], cosmos: [560, 78, cosmos], collegeL: [330, 256, college(true)], collegeR: [500, 260, college(false)], plus: [80, 80, plus],
  },
  glows: [['F', 3.8, 1.2, 3.4, 2.4, 2.4, 1.6], ['F', 13.2, 0.6, 4, 2.6, 2.2, 1.5]],
  street: [
    ['clear', 'F', -1.7, 9.8, 1.5, 'tree'], ['clear', 'V', 5, 11.5, 1.5, 'tree'], ...[[0, 9.5], [7.5, 9.4], [30, 9.2], [52.5, 8.9]].map(([u, o]) => ['clear', 'S', u, o, 1.5, 'tree']),
    ['mulberry', 'F', 23.2, 8.3, 0.8], ['mulberry', 'F', 28.9, 8.5, 0.8], ['mulberry', 'F', -3.5, 8.6, 0.8], ['planter', 'F', 19.2, 2], ['planter', 'F', 21.1, 2], ['planter', 'F', 23.4, 2],
    ['cypress', 'S', 14.8, 2.8, 0.6], ['cypress', 'S', 27.1, 2.8, 0.7], ['cypress', 'S', 33.6, 2.8, 0.7], ['cypress', 'S', 51.5, 2.8, 0.6], ['pine', 'S', 55, 2.8, 0.4],
    ...[17.5, 19.5, 21.5, 23.5, 29, 31, 47, 49].map((u) => ['bush', 'S', u, 2.9, 1]), ['bush', 'S', 59.5, 1.6, 0.8],
  ],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '29_18': { 28898: cosmosTower } };
