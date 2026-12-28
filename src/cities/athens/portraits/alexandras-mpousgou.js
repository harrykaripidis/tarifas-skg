// Λεωφόρος Αλεξάνδρας with Μπούσγου, measured on panoramas of 2021 and 2022 (Mapillary 1143697753046830, 350945927012222, 361349432443434, 486392076546996, 5076097182472962, 723884012124828, 159945829724899,
// 4873546036056161, 1126068234677532, 1490530041415396, 854009702440151, 1301558386991257, 5013879318670568, 265652065645441, 461359865536482) that tools/fronts-flat.py straightened; those of May 2025 were taken at night and show no more than that the houses stand. See src/world/portrait.js
// for what the numbers are. The map has the storeys of the two eastern houses the wrong way round, and leaves out the offices beside the blue flats. The motorcycle shop has its shutters down in all of them, so it is shut here too. What is sprayed on the walls is only like it: shapes without words.
import { BIG, DOOR, OFFICE, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [174, -1713];
const COOLER = 6;
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const up = (n, y0, fh, f) => Array.from({ length: n }, (_, k) => f(y0 + k * fh, k)).flat();
const slats = (g, x, y, w, h, back, line, step = 7) => { (g.fillStyle = back), g.fillRect(x, y, w, h), (g.fillStyle = line); for (let q = y + 3; q < y + h; q += step) g.fillRect(x, q, w, 2.2); };
/** Fat letters of no alphabet, as spray leaves them. */
function fat(g, x, y, w, h, n, fill, edge, seed) {
  const r = dice(seed), d = w / n; (g.lineJoin = 'round');
  for (let k = 0; k < n; k++) {
    const a = x + k * d, t = y + h * 0.12 * r(), b = y + h * (0.88 + 0.12 * r()), m = y + h * (0.4 + 0.2 * r()), e = r(), i = r();
    g.beginPath(), g.moveTo(a + d * 0.1, t + h * 0.1), g.bezierCurveTo(a + d * 0.5, t - h * 0.1, a + d * 1.1, t, a + d * (0.8 + 0.3 * e), m), g.quadraticCurveTo(a + d * 1.25, b, a + d * 0.6, b), g.lineTo(a + d * (0.35 + 0.2 * i), m + h * 0.15), g.lineTo(a + d * 0.3, b), g.quadraticCurveTo(a - d * 0.15, m, a + d * 0.1, t + h * 0.1), g.closePath();
    (g.strokeStyle = edge), (g.lineWidth = Math.min(h * 0.12, d * 0.16)), g.stroke(), (g.fillStyle = fill), g.fill();
  }
}
function scrawl(g, x, y, w, h, ink, thick, seed) {
  const r = dice(seed); (g.strokeStyle = ink), (g.lineWidth = thick), (g.lineCap = g.lineJoin = 'round'), g.beginPath(), g.moveTo(x, y + h / 2);
  for (let k = 1; k < 9; k++) g.quadraticCurveTo(x + (w * (k - 0.6 * r())) / 8, y + h * r(), x + (w * k) / 8, y + h * (0.2 + 0.6 * r())); g.stroke();
}

/* The low showroom of motorcycles under its great slab */
const SMOKE = 0x77767e, SMOKES = '#4c4b52', SLAB = 0x9b9aa2, HIGH = 5.4;
function mondo(g, w, h) {
  ground(g, w, h, SMOKES); (g.fillStyle = '#3e3d44'); for (let y = 2; y < h; y += 9) g.fillRect(0, y, w, 2);
  for (const [d, col] of [[3, '#4f1016'], [1.5, '#7a141d'], [0, '#d02b3a']]) { says(g, 'moпDo Di moto', w / 2 + d, h * 0.52 + d, w * 0.95, 'round', h * 0.62, col, 900), (g.strokeStyle = col), (g.lineWidth = 2.5), g.strokeText('moпDo Di moto', w / 2 + d, h * 0.52 + d, w * 0.95); }
}
/** A shutter that is down, sprayed in two rows: [fill, edge, how many letters] from above. */
const down = (back, rows, seed) => (g, w, h) => {
  slats(g, 0, 0, w, h, back, 'rgba(0,0,0,.28)', 6);
  rows.forEach(([fill, edge, n, bed], k) => { const y = h * (0.05 + (0.94 / rows.length) * k), t = (h * 0.84) / rows.length; if (bed) (g.fillStyle = bed), g.fillRect(0, y, w, t * 1.1); fat(g, w * 0.07, y + t * 0.06, w * 0.8, t * 0.88, n, fill, edge, seed + 13 * k); });
  scrawl(g, w * 0.72, h * 0.44, w * 0.22, h * 0.14, '#d3d1d6', 2, seed + 5), (g.fillStyle = 'rgba(0,0,0,.2)'); for (let y = 3; y < h; y += 6) g.fillRect(0, y, w, 1.5);
};
const tagged = (g, w, h) => { ground(g, w, h, '#77767e'), (g.fillStyle = '#3f8f83'), g.fillRect(0, h * 0.3, w, h * 0.08); for (let k = 0; k < 5; k++) scrawl(g, w * 0.1, h * (0.38 + 0.11 * k), w * 0.75, h * 0.09, k % 2 ? '#d3d1d6' : '#26252b', 2, 11 + k); };
const redPost = (g, w, h) => { ground(g, w, h, '#a92a35'), scrawl(g, w * 0.15, h * 0.1, w * 0.6, h * 0.3, '#ece8e6', 3, 5), scrawl(g, w * 0.1, h * 0.5, w * 0.8, h * 0.35, '#1c1b1f', 4, 8); };
const ledge = (g, w, h) => { ground(g, w, h, '#77767e'), (g.fillStyle = '#1d2b4d'), g.fillRect(w * 0.03, h * 0.06, w * 0.55, h * 0.9), fat(g, w * 0.06, h * 0.14, w * 0.48, h * 0.7, 6, '#4aa3dc', '#16223f', 33), scrawl(g, w * 0.64, h * 0.2, w * 0.3, h * 0.6, '#d3d1d6', 3, 21); };
const sideArt = (g, w, h) => { ground(g, w, h, '#6d6c73'), (g.fillStyle = '#2c7a3f'), g.fillRect(w * 0.05, h * 0.15, w * 0.9, h * 0.8), fat(g, w * 0.1, h * 0.25, w * 0.78, h * 0.58, 4, '#5fc05a', '#173a20', 9); };
const moto = {
  name: 'alexandras-mpousgou moto', at: AT, seed: 6192, levels: 1, gf: 6.3, fh: 3, back: 0, first: 9, paint: SMOKE, worn: 0.2,
  ring: [[-6, 18.8, 1], [8.8, 23, 0], [7.2, 30, 0], [-11.9, 35.4, 2], [-14.9, 20.6, 1]],
  frames: { N: { wall: 0 }, C: { wall: 4 }, W: { wall: 3 }, S: { wall: 2 } },
  storeys: { 0: [[15.38, 'blind']], 4: [[9.08, 'blind']], 3: [[15.1, 'blind']] },
  plain: [['N', 0, null, -0.8, 6.3, 0, SMOKE], ['C', 0, null, -0.8, 6.3, 0, SMOKE], ['W', 0, null, -0.8, 6.3, 0, SMOKE]],
  panes: [['W', 0.5, 3.4, 0.9, 3.3, 0.05, BIG, SMALL], ['W', 10.6, 11.8, 0, 2.4, 0.05, DOOR]],
  boxes: [
    ...[[0.2, 4.85], [5.45, 9.75], [10.25, 14.6]].map(([a, z]) => ['N', a, z, 3.32, 3.72, 0, 0.3, 0xa3a2a6]), ...[[0.45, 4.15], [4.65, 8.3]].map(([a, z]) => ['C', a, z, 3.32, 3.72, 0, 0.3, 0xa3a2a6]), ['N', 4.85, 5.45, -0.6, 3.9, 0, 0.12, 0x8a8990], ['N', 9.75, 10.25, -0.6, 3.9, 0, 0.12, 0x8a8990], ['N', 14.65, 15.3, -0.6, 3.9, 0, 0.12, 0x8a8990], ['N', 5.8, 7.5, 0.32, 0.44, 0.05, 0.5, 0x5f5e64], ['N', 7.8, 9.5, 0.32, 0.44, 0.05, 0.5, 0x5f5e64],
    ['N', 0, 15.38, 3.85, 3.98, 0, 0.14, 0x3c3b42], ['C', 0, 9.08, 3.85, 3.98, 0, 0.14, 0x3c3b42], ['N', 0, 15.38, 5.12, 5.25, 0, 0.14, 0x3c3b42], ['C', 0, 9.08, 5.12, 5.25, 0, 0.14, 0x3c3b42], ['C', 0.45, 8.3, -0.6, 0.82, 0, 0.35, 0x7d7c84], ['W', 4.2, 5, 2.4, 3, 0.02, 0.36, 0xdedcd4, COOLER], ['W', 4.2, 5, 1.6, 2.2, 0.02, 0.36, 0xdedcd4, COOLER],
  ],
  sweeps: [{ path: [['N', 0], ['N'], ['C'], ['W', 9]], col: SLAB, profile: [[0, HIGH], [2.5, HIGH + 0.12], [2.6, HIGH + 1], [0, HIGH + 1.1]] }],
  boards: [['N', 5.4, 15, 4.02, 5.08, 0.1, 'name'], ['C', 0.5, 8.6, 4.02, 5.08, 0.1, 'name'], ['N', 0.25, 4.82, 0.05, 3.3, 0.05, 'black'], ['N', 5.48, 9.72, 0.5, 3.3, 0.05, 'cyan'], ['N', 10.28, 14.6, 0.3, 3.3, 0.05, 'orange'], ['C', 0.5, 4.1, 0.85, 3.3, 0.05, 'skull'], ['C', 4.7, 8.25, 0.85, 3.3, 0.05, 'knife'], ['N', 4.88, 5.42, 0.1, 3.3, 0.14, 'tagged'], ['N', 9.78, 10.22, 0.1, 3.3, 0.14, 'tagged'],
    ['C', 4.15, 4.62, 0.1, 3.3, 0.06, 'red'], ['C', 8.35, 9.03, 0.1, 3.3, 0.06, 'red'], ['C', 0.5, 8.25, 0.05, 0.78, 0.37, 'ledge'], ['W', 5.6, 9.8, 0.1, 2.3, 0.05, 'art']],
  pictures: {
    name: [640, 76, mondo], black: [360, 256, down('#5c5d5c', [['#1d1c20', '#e6e4e8', 4], ['#747873', '#3f5a47', 3]], 14)], cyan: [340, 224, down('#66656a', [['#2f9fb4', '#17434f', 4], ['#4b463c', '#2a2824', 4]], 31)],
    orange: [340, 236, down('#5f5e64', [['#c9512c', '#5f2a1f', 5], ['#d9dbe0', '#1f2a3a', 4, '#2b5f9a']], 52)], skull: [280, 190, down('#a5202e', [['#1a191d', '#e9e6e8', 3], ['#a5202e', '#1a191d', 5]], 23)], knife: [280, 190, down('#a5202e', [['#26252b', '#e9e6e8', 4]], 67)],
    tagged: [54, 290, tagged], red: [44, 230, redPost], ledge: [430, 42, ledge], art: [210, 110, sideArt],
  },
  rails: [['N', 0.2, 4.4, -0.1, 0.95, 2.6, 'bars', 0x2b2a2a], ['C', 0.6, 5, -0.1, 0.95, 2.8, 'bars', 0x2b2a2a]],
  street: [['planter', 'W', 1.8, 1.3], ['bush', 'W', 1.8, 1.3, 2]],
};

/* The flats behind the mulberries, with their ground floor lifted over the cellars */
const SAND = 0xbdb19b, SANDS = '#b3a894';
const balusters = (n) => (g, w, h) => { ground(g, w, h, '#5f584e'); (g.fillStyle = '#c4bcad'), g.fillRect(0, 0, w, h * 0.12), g.fillRect(0, h * 0.86, w, h * 0.14); for (let k = 0; k <= n; k++) g.fillRect((w * k) / n - 2.5, 0, 5, h); };
const shuttered = (g, w, h) => { ground(g, w, h, '#cfc8ba'), slats(g, w * 0.08, h * 0.06, w * 0.84, h * 0.88, '#8f949a', '#70757b', 5); };
/** What runs along the foot of the wall, one piece different from the next. */
const foot = (kind) => (g, w, h) => {
  ground(g, w, h, SANDS);
  const grille = (x, a) => { (g.fillStyle = '#3a3a3e'), g.fillRect(w * x, h * 0.3, w * a, h * 0.55), (g.fillStyle = '#8d8c8a'); for (let q = 0; q < w * a; q += 7) g.fillRect(w * x + q, h * 0.3, 2, h * 0.55); };
  if (kind === 1) fat(g, w * 0.04, h * 0.1, w * 0.5, h * 0.5, 3, '#3d8f4e', '#22402a', 7), grille(0.62, 0.3);
  if (kind === 2) (g.fillStyle = '#6fb0d6'), g.fillRect(w * 0.3, h * 0.04, w * 0.3, h * 0.9), fat(g, w * 0.33, h * 0.1, w * 0.24, h * 0.76, 3, '#b9b7bf', '#26252c', 22), grille(0.62, 0.17), g.beginPath(), g.ellipse(w * 0.9, h * 0.5, w * 0.06, h * 0.36, 0, 0, 7), (g.fillStyle = '#c9c4bc'), g.fill(), (g.strokeStyle = '#1f1e22'), (g.lineWidth = 4), g.stroke(), scrawl(g, w * 0.86, h * 0.3, w * 0.08, h * 0.4, '#1f1e22', 3, 3), grille(0.06, 0.17);
  if (kind === 3) fat(g, w * 0.12, h * 0.06, w * 0.76, h * 0.5, 3, '#5bb552', '#1f3d24', 40), grille(0.3, 0.4);
};
const hall = (g, w, h) => { const f = g.createLinearGradient(0, 0, w, 0); f.addColorStop(0, '#a5a7a4'), f.addColorStop(1, '#8a8d8b'), (g.fillStyle = f), g.fillRect(0, 0, w, h); (g.fillStyle = '#35302c'), g.fillRect(w * 0.72, h * 0.26, w * 0.24, h * 0.56), (g.fillStyle = '#d6d4cc'); for (let k = 0; k < 4; k++) g.fillRect(0, h * (0.84 + 0.04 * k), w, h * 0.025); };
const flats = {
  name: 'alexandras-mpousgou flats', at: AT, seed: 6188, levels: 7, gf: 4.4, fh: 3, back: 1, first: 1, paint: SAND, slab: [0.24, 0xb0a693], flats: { rail: 'bars', iron: 0x4a4640, cloth: 0xb9b09c }, worn: 0.3,
  ring: [[8.8, 23, 1], [35.6, 28.2, 0], [33, 40.7, 2], [28.6, 40, 2], [28.8, 36.6, 2], [22.6, 35.3, 2], [21.9, 38.7, 2], [17.1, 37.7, 2], [16.6, 39.1, 2], [6.7, 36.6, 0], [7.2, 30, 0]],
  frames: { N: { wall: 0 } },
  storeys: { 0: [[0.4, 'blind'], [6.6, 'flats'], [11, 'blind'], [18.6, 'flats'], [21.3, 'blind'], [27, 'flats'], [27.3, 'blind']] },
  plain: [['N', 0, null, -0.8, 4.4, 0, SAND]],
  panes: up(6, 4.4, 3, (y, k) => [['N', 7.2, 10.4, y, y + 2.98, 0.03, WINDOW, 0, 1, k + 1], ['N', 18.65, 21.25, y, y + 2.98, 0.03, WINDOW, 0, 1, k + 1]]),
  boxes: [['N', 0, 16.4, 4.2, 4.36, 0, 0.12, 0x9f9583], ['N', 19.2, 27.3, 4.2, 4.36, 0, 0.12, 0x9f9583], ['N', 16.4, 16.62, -0.6, 4.3, 0, 0.3, 0xd5d1c7], ['N', 19.05, 19.25, -0.6, 4.3, 0, 0.3, 0xd5d1c7], ['N', 21.9, 27.1, 1.62, 1.8, 0, 0.75, 0xb0a693], ['N', 13.8, 16.3, 1.62, 1.8, 0, 0.75, 0xb0a693], ['N', 1, 6.4, 1.62, 1.8, 0, 0.75, 0xb0a693],
    ...[[21.2, 2.4], [24.3, 3.3], [15.2, 2.7], [5, 3.2]].map(([u, y]) => ['N', u, u + 0.85, y, y + 0.6, 0.02, 0.36, 0xdedcd4, COOLER]),
    ...[[4.6, 8.2], [11.6, 14.6]].flatMap(([a, z]) => [['N', a - 0.1, z + 0.1, 2.5, 2.62, 2, 3.5, 0x8f9192], ['N', a, z, 2.36, 2.5, 3.36, 3.46, 0x2c2e30], ['N', a, a + 0.08, -0.2, 2.5, 2.1, 2.18, 0x2c2e30], ['N', z - 0.08, z, -0.2, 2.5, 2.1, 2.18, 0x2c2e30], ['N', z - 0.08, z, -0.2, 2.5, 3.36, 3.44, 0x2c2e30], ['N', a + 0.8, z - 0.5, 0.42, 0.5, 2.15, 2.5, 0x3a3c3e]]),
    ['N', 11.6, 11.72, 0.2, 2.2, 2.2, 3.4, 0xa3205c], ['N', 4.6, 4.72, 0.1, 2.4, 2.2, 3.4, 0x2f3032], ['N', 19, 20.5, 0.15, 1.15, 3.1, 4, 0x24509c], ['N', 18.95, 20.55, 1.15, 1.28, 3.05, 4.05, 0x1d4488]],
  boards: [['N', 21.9, 27.1, 1.8, 2.75, 0.76, 'long'], ['N', 13.8, 16.3, 1.8, 2.75, 0.76, 'short'], ['N', 1, 6.4, 1.8, 2.75, 0.76, 'long'], ...[19.7, 22.7, 25.4, 11.7, 8.6, 1.7, 4].map((u, k) => ['N', u, u + 1.35, 2.05, 3.75, 0.05, 'shuttered', k === 3 ? 0.3 : 0]), ['N', 16.62, 19.05, 0, 4.15, 0.05, 'hall', 0.12],
    ['N', 19.3, 21.6, 0.05, 1.6, 0.04, 'footC'], ['N', 21.9, 27.1, 0.05, 1.58, 0.04, 'footB'], ['N', 10.6, 16.3, 0.05, 1.58, 0.04, 'footA']],
  pictures: { long: [330, 60, balusters(32)], short: [160, 60, balusters(15)], shuttered: [86, 108, shuttered], hall: [150, 256, hall], footA: [370, 100, foot(1)], footB: [340, 100, foot(2)], footC: [160, 108, foot(3)] },
  street: [['clear', 'N', 10.3, 3.7, 2, 'tree'], ['mulberry', 'N', 3.6, 4, 0.9], ['mulberry', 'N', 10.6, 4, 1], ['mulberry', 'N', 15.4, 4, 1], ['mulberry', 'N', 21.4, 4, 0.7],
    // the green strip in the middle of the avenue
    ...[[24.3, 16.8], [30, 16.6], [35.5, 16], [43.5, 15.3], [56.7, 14]].map(([u, o]) => ['plane', 'N', u, o, 1.1]), ...[26, 27.6, 29].map((u) => ['thicket', 'N', u, 16.4, 0.2]), ...[[50.1, 14.4], [51, 14.5], [7, 15.6], [7.9, 15.6]].map(([u, o]) => ['palm', 'N', u, o, 0.42]), ['clear', 'N', 11, 15.5, 2, 'tree'], ['cypress', 'N', 11.1, 15.7, 0.8], ['bush', 'N', 9.5, 15.6, 0.8], ['bush', 'N', 15.2, 15.6, 0.7]],
};

/* The blue flats with the coffee shop on the corner, and in one with them, for the map has nothing there, the white offices beside them */
const BLUE = 0x9db9c6, CEMENT = 0xb5b1a8, MARBLE = 0xcfcdc9, MAUVE = 0xc9c5d3, BAND = 0xcbcbc8, SEAM = 14.8, END = 28.48, TALL = 4.9;
function coffee(g, w, h) {
  ground(g, w, h, '#1a1718'); const cup = (x, s, col) => { (g.fillStyle = col), g.beginPath(), g.moveTo(x - s, h * 0.32), g.lineTo(x + s, h * 0.32), g.lineTo(x + s * 0.7, h * 0.74), g.lineTo(x - s * 0.7, h * 0.74), g.fill(), (g.fillStyle = '#6b3f22'), g.beginPath(), g.ellipse(x, h * 0.32, s, h * 0.07, 0, 0, 7), g.fill(); };
  cup(w * 0.09, h * 0.24, '#8fc3d8'), cup(w * 0.2, h * 0.13, '#e8e2d6'), cup(w * 0.74, h * 0.14, '#d9d2c4'), (g.fillStyle = '#f0962a'), g.fillRect(w * 0.84, h * 0.24, w * 0.055, h * 0.54), g.fillRect(w * 0.905, h * 0.34, w * 0.04, h * 0.44);
  (g.lineJoin = 'round'), (g.strokeStyle = '#f6eee4'), (g.lineWidth = 5), says(g, 'coffee', w * 0.47, h * 0.4, w * 0.36, 'fat', h * 0.56, '#c62f28'), g.strokeText('coffee', w * 0.47, h * 0.4, w * 0.36), says(g, 'coffee', w * 0.47, h * 0.4, w * 0.36, 'fat', h * 0.56, '#c62f28');
  (g.fillStyle = '#f2d233'); for (let k = 0; k < 5; k++) { g.beginPath(); for (let q = 0; q < 10; q++) { const t = (q * Math.PI) / 5 - Math.PI / 2, s = q % 2 ? h * 0.045 : h * 0.1; g.lineTo(w * (0.37 + 0.05 * k) + s * Math.cos(t), h * 0.8 + s * Math.sin(t)); } g.fill(); }
}
const counter = (g, w, h) => {
  ground(g, w, h, '#a9b6bd'); (g.fillStyle = '#2a211d'), g.fillRect(w * 0.05, h * 0.06, w * 0.28, h * 0.5), g.fillRect(w * 0.4, h * 0.04, w * 0.57, h * 0.94); (g.fillStyle = '#f7dca0'); for (const x of [0.46, 0.62, 0.8]) g.beginPath(), g.arc(w * x, h * 0.14, 5, 0, 7), g.fill();
  const r = dice(8); for (let k = 0; k < 26; k++) (g.fillStyle = ['#b0713a', '#d9b06c', '#8c3a2c', '#e6dcc6'][k % 4]), g.fillRect(w * (0.42 + 0.5 * r()), h * (0.24 + 0.1 * (k % 3)), 9, 7); (g.fillStyle = 'rgba(205,225,230,.5)'), g.fillRect(w * 0.42, h * 0.52, w * 0.54, h * 0.13), (g.fillStyle = '#ddd8cc'), g.fillRect(w * 0.42, h * 0.65, w * 0.54, h * 0.33);
};
const sideDoor = (g, w, h) => { ground(g, w, h, '#c9c5d3'); (g.fillStyle = '#92a5b0'), g.fillRect(w * 0.06, 0, w * 0.4, h), (g.fillStyle = '#4a5358'), g.fillRect(w * 0.13, h * 0.1, w * 0.26, h * 0.5), (g.fillStyle = '#92a5b0'), g.fillRect(w * 0.48, 0, w * 0.5, h * 0.58), (g.fillStyle = '#23211f'), g.fillRect(w * 0.51, h * 0.05, w * 0.44, h * 0.48), (g.fillStyle = '#131114'), g.fillRect(w * 0.6, h * 0.1, w * 0.3, h * 0.13), says(g, 'DISTRETTO', w * 0.75, h * 0.17, w * 0.27, 'didot', h * 0.07, '#e6dccb'); };
const grille = (g, w, h) => { ground(g, w, h, '#7f95a3'); (g.fillStyle = '#26292c'), g.fillRect(w * 0.04, h * 0.06, w * 0.92, h * 0.86), (g.fillStyle = '#93a6b1'); for (let k = 0; k < 16; k++) g.fillRect(w * (0.05 + 0.058 * k), h * 0.3, 2.5, h * 0.62); g.fillRect(0, h * 0.28, w, 4), g.fillRect(w * 0.49, 0, 6, h); };
const entrance = (g, w, h) => { ground(g, w, h, '#b9a988'); (g.fillStyle = '#201f20'); for (const x of [0.02, 0.18, 0.62, 0.81]) g.fillRect(w * x, h * 0.03, w * 0.15, h * 0.94); (g.strokeStyle = '#8f7f5e'), (g.lineWidth = 1.5), g.beginPath(); for (const x of [0.02, 0.18, 0.62, 0.81]) for (let k = 0; k < 4; k++) g.moveTo(w * x, h * (0.05 + 0.23 * k)), g.lineTo(w * (x + 0.15), h * (0.26 + 0.23 * k)), g.moveTo(w * (x + 0.15), h * (0.05 + 0.23 * k)), g.lineTo(w * x, h * (0.26 + 0.23 * k)); g.stroke(); const f = g.createLinearGradient(w * 0.35, 0, w * 0.6, h); f.addColorStop(0, '#d2c39f'), f.addColorStop(1, '#a08f6c'), (g.fillStyle = f), g.fillRect(w * 0.355, h * 0.06, w * 0.245, h * 0.91); };
const above = (g, w, h) => { ground(g, w, h, '#1f2124'); const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#5d7486'), f.addColorStop(1, '#2b3438'), (g.fillStyle = f); for (let k = 0; k < 4; k++) g.fillRect(w * (0.02 + 0.245 * k), h * 0.06, w * 0.225, h * 0.88); };
function grivas(g, w, h) {
  ground(g, w, h, '#66646b'); (g.strokeStyle = '#2f3f78'), (g.lineWidth = h * 0.07), g.beginPath(), g.arc(w * 0.5, h * 0.24, h * 0.13, 0.5, 4.3), g.stroke(), (g.fillStyle = '#e4e4e8'), g.fillRect(w * 0.5, h * 0.12, h * 0.07, h * 0.2), g.fillRect(w * 0.5, h * 0.2, h * 0.16, h * 0.06);
  says(g, 'ΓΡΙΒΑΣ', w * 0.5, h * 0.54, w * 0.72, 'plain', h * 0.2, '#e6e6ea'), (g.fillStyle = '#d5d6dc'), g.fillRect(w * 0.08, h * 0.69, w * 0.84, h * 0.24), says(g, 'Προηγμένες τεχνολογίες', w * 0.5, h * 0.76, w * 0.78, 'plain', h * 0.09, '#2f3f78'), says(g, 'Τεχνική υποστήριξη', w * 0.5, h * 0.87, w * 0.64, 'plain', h * 0.09, '#2f3f78');
}
const redDoor = (g, w, h) => { ground(g, w, h, '#7d2a2a'); (g.fillStyle = '#6f4a34'), g.fillRect(w * 0.14, h * 0.14, w * 0.72, h * 0.84), (g.strokeStyle = '#201a18'), (g.lineWidth = 4), g.beginPath(), g.ellipse(w * 0.45, h * 0.36, w * 0.2, h * 0.12, 0, 0, 7), g.moveTo(w * 0.34, h * 0.48), g.quadraticCurveTo(w * 0.16, h * 0.7, w * 0.4, h * 0.9), g.moveTo(w * 0.6, h * 0.46), g.quadraticCurveTo(w * 0.85, h * 0.66, w * 0.62, h * 0.9), g.stroke(), (g.fillStyle = '#d8d4cc'), g.fillRect(w * 0.66, h * 0.3, w * 0.22, h * 0.24); };
const hestia = (g, w, h) => { ground(g, w, h, '#dddcd9'); g.save(), g.translate(w * 0.13, h * 0.5), g.rotate(Math.PI / 4), (g.strokeStyle = '#7d5f45'), (g.lineWidth = 4); for (const s of [0.27, 0.15]) g.strokeRect(-h * s, -h * s, h * s * 2, h * s * 2); g.restore(), says(g, 'HESTIA', w * 0.42, h * 0.42, w * 0.34, 'didot', h * 0.52, '#3a2f2b'), (g.fillStyle = '#a89a8e'), g.fillRect(w * 0.26, h * 0.78, w * 0.33, 3); };
const tilesSign = (g, w, h) => { ground(g, w, h, '#d9d9d6'), says(g, 'ΠΛΑΚΑΚΙΑ', w * 0.5, h * 0.54, w * 0.86, 'slab', h * 0.72, '#26377c'); };
const barsDown = (g, w, h) => { ground(g, w, h, '#4b3a33'); (g.fillStyle = '#8c8178'); for (let x = 3; x < w; x += 12) g.fillRect(x, 0, 5, h); (g.fillStyle = '#6a3a30'), g.fillRect(0, h * 0.72, w, h * 0.28); };
const grey = (g, w, h) => slats(g, 0, 0, w, h, '#7f7c78', '#5f5c59');
const LEVEL = 2.8, FIRST = 4;
const blue = {
  name: 'alexandras-mpousgou blue', at: AT, seed: 5343, levels: 6, gf: TALL, fh: 3.15, back: 0, first: 1, paint: BLUE, slab: [0.3, CEMENT], flats: { rail: 'bars', iron: 0x8f8d88, cloth: false }, worn: 0.15,
  ring: [[-47.96, 10.99, 1], [-20, 16.4, 1], [-16.6, 38.1, 0], [-28.1, 40.3, 2], [-31.1, 33.3, 2], [-38.5, 32.2, 2], [-38.1, 28.3, 2], [-50.5, 25.9, 2]],
  frames: { N: { wall: 0 }, E: { wall: 1 }, W: { wall: 7 } },
  storeys: { 0: [[3.9, 'flats'], [8.3, 'blind'], [14.2, 'flats'], [SEAM, 'blind'], [END, 'blind', { tint: 0x9c9ea2 }]], 1: [[1.5, 'blind'], [8.6, 'flats'], [12.6, 'blind'], [21.96, 'flats']], 7: [[15.12, 'blind', { tint: 0xa7a9ad }]] },
  plain: [['N', 0, SEAM, -0.8, 4.4, 0, MARBLE], ['N', 0, SEAM, 4.4, TALL, 0, BLUE], ['N', SEAM, null, -0.8, TALL, 0, 0x85868a], ['E', 0, 13.5, -0.8, 4.4, 0, 0xa59c8e], ['E', 13.5, null, -0.8, 4.4, 0, MARBLE], ['E', 0, null, 4.4, TALL, 0, BLUE], ['W', 0, null, -0.8, TALL, 0, 0xa7a9ad]],
  panes: [
    ...up(5, TALL, 3.15, (y, k) => [['N', 4.6, 7.8, y, y + 3.13, 0.03, WINDOW, 0, 1, k + 1], ['E', 9, 12.2, y, y + 3.13, 0.03, WINDOW, 0, 1, k + 1]]), ...up(6, FIRST, LEVEL, (y, k) => [['N', 15.7, 27.9, y + 0.22, y + LEVEL - 0.05, 0.05, BIG, OFFICE, 5, k + 1]]),
    ['N', 8.2, 9.8, 0.1, 3.85, 0.05, BIG, OFFICE], ['N', 10.5, 12.8, 0.1, 3.85, 0.05, BIG, OFFICE], ['E', 8.6, 12.4, 0.3, 2.95, 0.05, BIG, SMALL, 2], ['E', 2.9, 3.9, 0, 2.5, 0.05, DOOR],
  ],
  boxes: [
    ...up(6, FIRST, LEVEL, (y) => [['N', SEAM + 0.5, END - 0.1, y - 0.1, y + 0.16, 0, 1.36, BAND], ['N', SEAM + 0.5, END - 0.1, y - 0.1, y + 1.12, 1.36, 1.5, BAND], ['N', SEAM + 0.5, SEAM + 0.62, y + 0.16, y + 1.12, 0, 1.36, BAND], ['N', END - 0.22, END - 0.1, y + 0.16, y + 1.12, 0, 1.36, BAND]]),
    ...[[SEAM + 0.5, 15.6], [16, 17.8], [21.6, 22.3], [27.2, END]].map(([a, z]) => ['N', a, z, -0.8, 3.9, 0, 0.55, 0x9c9ea2]), ['N', 15.4, 20.3, 2.72, 3.42, 0.6, 0.72, 0xd2d1ce], ['N', 17.85, 19.6, -0.2, 3.8, 0, 0.06, 0x2f61ad], ['N', 22.35, 24.4, -0.2, 3.8, 0, 0.06, 0x2f61ad],
    // the frame of the terrace on the roof
    ['N', 16, 27.6, 22.5, 22.66, -3, -2.86, 0x3a3b3f], ['N', 16, 27.6, 22.5, 22.66, -0.3, -0.16, 0x3a3b3f], ...[16, 19.8, 23.7, 27.45].flatMap((u) => [['N', u, u + 0.14, 20.6, 22.5, -0.3, -0.16, 0x3a3b3f], ['N', u, u + 0.14, 22.5, 22.66, -3, -0.2, 0x3a3b3f]]),
    ['N', 0.45, 3.3, 2.9, 3.95, 0, 0.42, MAUVE], ['N', 0, SEAM, 4.28, 4.42, 0, 0.16, CEMENT], ['E', 9.8, 21.96, 4.28, 4.42, 0, 0.16, CEMENT], ['N', 3.3, 7.6, 2.86, 3, 0, 0.3, CEMENT], ['N', 7.55, 8.1, -0.6, 4.3, 0, 0.12, 0xbdb9b0], ['N', 9.85, 10.45, -0.6, 4.3, 0, 0.1, 0xbdb9b0], ['N', 12.85, 13.15, -0.6, 4.3, 0, 0.1, 0xbdb9b0], ['N', 13.2, 14.6, 2.6, 4.25, 0, 0.06, 0xc9c6c1],
    ['E', 13.9, 21.3, 2.95, 4.25, 0, 0.05, MAUVE], ['E', 17.7, 18.1, -0.6, 4.28, 0, 0.1, MARBLE], ['E', 13.3, 13.8, -0.6, 4.28, 0, 0.12, 0xa79c88], ['E', 7.9, 8.4, -0.6, 4.28, 0, 0.12, 0xa79c88], ['E', 18.1, 21.3, 2.3, 2.76, 0, 0.32, 0x1a1718],
    ['N', 2.3, 2.75, 3.2, 3.6, 0.42, 0.5, 0x33343a],
  ],
  cloths: [['E', 8.4, 12.8, 3.95, 1.3, 0.35, 0x8d8a82]],
  sweeps: [{ path: [['E', 0], ['E'], ['N', SEAM]], col: CEMENT, profile: [[0, 20.4], [0.95, 20.48], [1, 20.78], [0, 20.84]] }],
  rails: [...up(6, FIRST, LEVEL, (y) => [['N', SEAM + 0.6, END - 0.2, y + 1.12, 0.32, 1.43, 'bars', 0x3a3b3f]]), ['N', 2.9, 7.4, -0.1, 0.95, 3.3, 'bars', 0x2b2a2a], ['N', 8.3, 11.7, -0.1, 0.95, 1.5, 'bars', 0x2b2a2a]],
  street: [['bollard', 'N', 12.8, 1.5], ['planter', 'N', 4.2, 2.6], ['bush', 'N', 4.2, 2.6, 0.5], ...[3.7, 4.6].map((u) => ['palm', 'N', u, 12.6, 0.42]),
    // the tall pines of the park, which close the view across the avenue
    ...[-4, 8, 21].map((u) => ['pine', 'N', u, 29.5, 1.4])],
  boards: [['N', 0.5, 3.25, 2.24, 2.86, 0.3, 'coffee', 0.6], ['E', 18.1, 21.3, 2.3, 2.76, 0.34, 'coffee', 0.4], ['N', 0.5, 3.2, 0.05, 2.2, 0.05, 'counter', 0.45], ['E', 18.15, 21.25, 0.05, 2.28, 0.05, 'side', 0.2], ['E', 14.2, 17.4, 1.2, 2.8, 0.06, 'grille'], ['N', 3.55, 7.45, 0.1, 2.35, 0.05, 'entrance', 0.12], ['N', 3.55, 7.35, 3.05, 4.2, 0.05, 'above'],
    ['N', 9.75, 11.6, 2.55, 3.95, 0.14, 'grivas', 0.2], ['N', 13.2, 14.6, 0.05, 2.58, 0.06, 'red'], ['N', 15.4, 20.3, 2.74, 3.4, 0.74, 'hestia', 0.25], ['N', 24.5, 27.1, 0.05, 3.75, 0.05, 'bars'], ['E', 8.5, 12.6, 2.98, 3.56, 0.08, 'tiles', 0.15], ['E', 4.3, 7.8, 0.05, 2.9, 0.05, 'grey'], ['E', 0.3, 2.6, 0.05, 2.9, 0.05, 'grey']],
  pictures: { coffee: [340, 72, coffee], counter: [270, 215, counter], side: [230, 226, sideDoor], grille: [190, 162, grille], entrance: [320, 184, entrance], above: [200, 60, above], grivas: [220, 166, grivas], red: [120, 216, redDoor], hestia: [460, 62, hestia], bars: [200, 224, barsDown], tiles: [360, 45, tilesSign], grey: [180, 128, grey] },
  glows: [['N', 1.8, 1.3, 2.8, 2.6, 2, 1.2], ['N', 11, 1.4, 2.4, 1.6, 1.7, 1.8]],
};

export const PORTRAITS = { '18_20': { 5343: blue, 6192: moto, 6188: flats } };
