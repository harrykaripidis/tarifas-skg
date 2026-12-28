// Κωνσταντινουπόλεως with Σιδηροδρόμων and Συρράκου. Measured on Mapillary 154693586958973, 538777674564885, 751537299214683, 1045505699645039, 1293719981112165, 955923151963516,
// 3193036660956822, 1160401254728962, 1019011448734815 and 2183851388431395 (February 2022).
// The map draws the balconies of the two white houses as if they were walls: here their fronts run straight, as they do in the photos.
import { WINDOW, ground, says } from './draw.js';

const AT = [-1364, -1765];

/** White lattice grilles before the glass, two leaves. */
const lattice = (cells) => (g, w, h) => {
  ground(g, w, h, '#e9e6de'), (g.fillStyle = '#4d5150'), g.fillRect(5, 5, w - 10, h - 10);
  (g.strokeStyle = '#eceae3'), (g.lineWidth = 3), g.beginPath();
  const b = (w - 10) / cells, a = b * 1.7;
  for (let y = 5; y < h; y += a) for (let k = 0; k < cells; k++) { const x = 5 + k * b; g.moveTo(x, y), g.lineTo(x + b / 2, y + a / 2), g.lineTo(x + b, y), g.moveTo(x, y + a), g.lineTo(x + b / 2, y + a / 2), g.lineTo(x + b, y + a); }
  g.stroke(), (g.fillStyle = '#e9e6de'), g.fillRect(w / 2 - 5, 0, 10, h), g.fillRect(0, 0, w, 5), g.fillRect(0, h - 6, w, 6), g.fillRect(0, 0, 5, h), g.fillRect(w - 5, 0, 5, h);
};
const door = (g, w, h) => { ground(g, w, h, '#d8d6cf'), (g.strokeStyle = '#b5b3ab'), (g.lineWidth = 3), g.strokeRect(5, 5, w - 10, h - 10), (g.fillStyle = '#77746d'), g.fillRect(w * 0.82, h * 0.5, 6, 14); };
const street = (a, b) => (g, w, h) => { ground(g, w, h, '#2c4a7c'), (g.strokeStyle = '#c9d2de'), (g.lineWidth = 2), g.strokeRect(3, 3, w - 6, h - 6), says(g, a, w / 2, h * 0.36, w * 0.86, 'plain', h * 0.26, '#e8ecf2'), says(g, b, w / 2, h * 0.7, w * 0.8, 'plain', h * 0.18, '#e8ecf2'); };

const PEACH = 0xe9c39a, PALE = 0xebcda8;
const peach = {
  name: 'konstantinoupole-sidirodromon peach', at: AT, seed: 9143, levels: 2, gf: 3.3, fh: 3.1, back: 0, first: 1, sun: false, paint: PEACH, slab: [0.18, PALE],
  ring: [[-15.1, 9.8, 0], [-14.5, 5.8, 2], [-12.2, 6.2, 2], [-11.8, 3.1, 0], [-8.2, -0.7, 1], [-5, 2.6, 1], [-6.5, 10.5, 2], [-8, 10.2, 1], [-8.2, 11.2, 0]],
  frames: { M: { wall: 4 }, K: { wall: 5 }, E: { wall: 6 }, L: { wall: 7 } },
  storeys: { 4: [[4.58, 'blind']], 5: [[8.05, 'blind']], 6: [[1.56, 'blind']], 7: [[1.06, 'blind']] },
  panes: [],
  plain: [['M', 0, null, -0.8, 3.3, 0, PEACH], ['K', 0, null, -0.8, 3.3, 0, PEACH], ['E', 0, null, -0.8, 3.3, 0, PEACH], ['L', 0, null, -0.8, 3.3, 0, PEACH]],
  boxes: [
    ['K', 0.2, 8.55, 3.2, 3.4, 0, 1, PALE], ['M', -0.5, 4.7, 3.18, 3.38, 0, 1, PALE], ['K', 0, 8.3, 6.34, 6.56, 0, 0.6, PALE], ['M', -0.28, 4.6, 6.32, 6.54, 0, 0.6, PALE],
    ['K', 1.45, 2.8, -0.4, 0.16, 0, 0.5, 0xb9b2a4], ['K', 0.1, 3.8, 6.4, 8.3, -3.6, -0.5, PEACH], ['K', 0, 3.95, 8.3, 8.46, -3.7, -0.3, PALE], ['K', 1.7, 2.5, 7.5, 8, -0.5, -0.2, 0xd6d6d0],
    ['K', 2.6, 2.8, 1.45, 1.7, 0, 0.08, 0xe4e1d8],
  ],
  rails: [['K', 0.25, 8.5, 3.4, 0.95, 0.95, 'bars', 0xb9b3a6], ['M', -0.48, 4.65, 3.38, 0.95, 0.95, 'bars', 0xb9b3a6], ['K', 3.9, 8.2, 6.56, 0.85, 0.4, 'bars', 0xc4c0b6], ['M', -0.2, 4.5, 6.54, 0.85, 0.4, 'bars', 0xc4c0b6]],
  cloths: [['K', 4.1, 7.7, 6.25, 1.2, 0.7, 0xcfccc2]],
  rounds: [['K', 7.35, 1.3, 0.12, -0.3, 0.75, 0xb8262a], ['K', 7.35, 1.3, 0.17, 0.5, 0.62, 0xb8262a], ['K', 8.3, 1.4, 0.16, -0.4, 9, 0xa9a69d]],
  boards: [
    ['K', 0.1, 0.7, 1.7, 2.6, 0.05, 'lattice'], ['K', 1.73, 2.53, 0.16, 2.3, 0.05, 'leaf'], ['K', 2.94, 4.04, 1.2, 2.4, 0.05, 'pair'], ['K', 5.55, 6.65, 1.2, 2.4, 0.05, 'pair'], ['M', 2.35, 3.55, 1.2, 2.4, 0.05, 'pair'],
    ['K', 0.05, 0.65, 4.7, 5.6, 0.05, 'lattice'], ['K', 2.85, 3.95, 3.42, 5.6, 0.05, 'tall'], ['K', 5.5, 6.6, 3.42, 5.6, 0.05, 'tall'], ['M', 2.4, 3.6, 3.4, 5.6, 0.05, 'tall'],
    ['K', 6.95, 7.5, 2.42, 2.8, 0.05, 'signK'], ['M', 0.6, 1.1, 2.42, 2.78, 0.05, 'signM'],
  ],
  pictures: { lattice: [60, 90, lattice(4)], pair: [110, 120, lattice(8)], tall: [110, 218, lattice(8)], leaf: [80, 210, door], signK: [130, 90, street('ΚΩΝΣΤΑΝΤΙΝΟΥΠΟΛΕΩΣ', 'KONSTANTINOUPOLEOS')], signM: [120, 86, street('ΣΙΔΗΡΟΔΡΟΜΩΝ', 'SIDIRODROMON')] },
};

/** Bubbles as sprayers draw them; they spell nothing. at: [x, y, half width, half height, lean] in metres */
const bubbles = (g, m, Y, at, fill, edge) => {
  for (const [grow, col] of [[0.16, edge], [0.07, '#17161a'], [0, fill]]) for (const [x, y, a, b, r] of at) (g.fillStyle = col), g.beginPath(), g.ellipse(x * m, Y(y), (a + grow) * m, (b + grow) * m, r, 0, 7), g.fill();
  (g.strokeStyle = '#17161a'), (g.lineWidth = m * 0.05); for (const [x, y, a, b, r] of at) g.beginPath(), g.ellipse(x * m, Y(y), a * m, b * m, r, 0.3, 4.4), g.stroke(), g.beginPath(), g.ellipse(x * m, Y(y), a * 0.25 * m, b * 0.4 * m, r, 0, 7), g.stroke();
};
/** The old front from u metres on: both halves paint the whole, so that they meet. */
const ruin = (u) => (g, w, h) => {
  const m = 100, Y = (y) => h - y * m; g.save(), g.translate(-u * m, 0);
  ground(g, 1100, h, '#ae9c78');
  for (let k = 0; k < 60; k++) (g.fillStyle = k % 3 ? 'rgba(120,106,80,.10)' : 'rgba(205,190,155,.13)'), g.beginPath(), g.ellipse(((k * 197) % 1090), (k * 83) % h, 22 + (k * 13) % 50, 10 + (k * 7) % 28, k, 0, 7), g.fill();
  (g.fillStyle = '#dcaa78'), g.fillRect(0, 0, 2.5 * m, h);
  (g.fillStyle = '#7d84a0'), g.fillRect(1.2 * m, Y(2.05), 1.1 * m, 2.1 * m), (g.strokeStyle = '#666c88'), (g.lineWidth = 3), g.strokeRect(1.2 * m, Y(2.05), 1.1 * m, 2.1 * m);
  (g.fillStyle = '#918b80'), g.fillRect(6.2 * m, Y(2.65), 0.85 * m, 2.5 * m), (g.strokeStyle = '#706a60'), (g.lineWidth = 2);
  for (let k = 0; k <= 12; k++) g.beginPath(), g.moveTo(6.2 * m, Y(0.15 + k * 0.2)), g.lineTo(7.05 * m, Y(0.15 + k * 0.2)), g.stroke(), g.beginPath(), g.moveTo((6.42 + 0.4 * (k % 2)) * m, Y(0.15 + k * 0.2)), g.lineTo((6.42 + 0.4 * (k % 2)) * m, Y(0.35 + k * 0.2)), g.stroke();
  (g.fillStyle = 'rgba(190,110,130,.5)'), g.fillRect(2.9 * m, Y(1.95), 3.1 * m, 1.5 * m);
  bubbles(g, m, Y, [[3, 1.4, 0.2, 0.35, 0.3], [3.45, 1.1, 0.22, 0.5, -0.1], [3.95, 1.15, 0.25, 0.5, 0.1], [4.45, 1.2, 0.18, 0.5, 0], [4.95, 1.15, 0.26, 0.5, 0.2], [5.55, 1.15, 0.28, 0.52, -0.15]], '#b9b6ae', '#d7d3c8');
  (g.fillStyle = '#77725f'), g.beginPath(), g.ellipse(7.6 * m, Y(1.2), 34, 48, 0, 0, 7), g.fill();
  (g.fillStyle = '#b8b5b0'), (g.strokeStyle = '#17161a'), (g.lineWidth = 8), g.beginPath(), g.moveTo(7.6 * m, Y(0.1)), g.lineTo(8, Y(0.1)), g.moveTo(7.55 * m, Y(0.1)), g.lineTo(7.95 * m, Y(1.95)), g.lineTo(11 * m, Y(1.95)), g.lineTo(11 * m, Y(0.1)), g.closePath(), g.fill(), g.stroke();
  for (const [x, y, r] of [[9.35, 1.85, 0.38], [9.75, 1.15, 0.36]]) g.beginPath(), g.arc(x * m, Y(y), r * m, 0, 7), g.fill(), g.stroke();
  g.beginPath(), g.moveTo(9.2 * m, Y(0.1)), g.lineTo(9.45 * m, Y(1.6)), g.stroke();
  for (const [x, y, c] of [[8.3, 1.3, '#8a7f9c'], [8.6, 0.9, '#7f9a98'], [8.5, 1.6, '#a58089']]) (g.fillStyle = c), g.beginPath(), g.arc(x * m, Y(y), 12, 0, 7), g.fill();
  g.restore();
};
const old = (g, w, h) => { ground(g, w, h, '#23221f'); for (const x of [0, 0.62]) { (g.fillStyle = '#69695f'), g.fillRect(w * x, 0, w * 0.38, h), (g.fillStyle = '#4b4b44'); for (let y = 6; y < h - 6; y += 8) g.fillRect(w * (x + 0.05), y, w * 0.28, 3); } (g.strokeStyle = '#55564e'), (g.lineWidth = 6), g.strokeRect(3, 3, w - 6, h - 6); };
const bricks = (g, w, h) => { ground(g, w, h, '#9a7659'); (g.fillStyle = 'rgba(70,48,36,.45)'); for (let y = 0; y < h; y += 6) g.fillRect(0, y, w, 1.5); for (let y = 0, k = 0; y < h; y += 6, k++) for (let x = (k % 2) * 8; x < w; x += 16) g.fillRect(x, y, 1.5, 6); (g.fillStyle = '#ae9c78'), g.fillRect(0, 0, w * 0.36, h); };
const yard = (g, w, h) => {
  const m = w / 7.8, Y = (y) => h - y * m; ground(g, w, h, '#8d887b'); (g.fillStyle = 'rgba(70,66,56,.3)'); for (let y = 0; y < h; y += m * 0.22) g.fillRect(0, y, w, 1.5);
  (g.fillStyle = '#5f5c4e'), g.beginPath(), g.ellipse(0.3 * m, Y(1.2), 0.7 * m, 0.7 * m, 0, 0, 7), g.fill();
  (g.fillStyle = '#4f9dbb'); for (let k = 0; k < 26; k++) g.beginPath(), g.arc((1.3 + ((k * 0.73) % 4.8)) * m, Y(0.3 + ((k * 0.47) % 1.8)), m * (0.06 + 0.03 * (k % 4)), 0, 7), g.fill();
  bubbles(g, m, Y, [[2, 1.1, 0.42, 0.72, 0.1], [2.8, 0.95, 0.35, 0.68, -0.1], [3.65, 1.1, 0.5, 0.7, 0], [4.7, 1.1, 0.42, 0.75, 0.2]], '#2d1f2b', '#cfe0e6');
  (g.fillStyle = 'rgba(66,160,190,.85)'), g.fillRect(4.15 * m, Y(2), 0.22 * m, 2 * m);
  (g.strokeStyle = '#c9c7c0'), (g.lineWidth = 3), g.beginPath(); for (let k = 0; k < 4; k++) g.moveTo((3.4 + k * 0.15) * m, Y(1.3)), g.lineTo((3.45 + k * 0.17) * m, Y(1.55)); g.stroke();
};
const tin = (g, w, h) => { ground(g, w, h, '#a9acad'); for (let y = 0; y < h; y += 9) (g.fillStyle = '#c3c6c6'), g.fillRect(0, y, w, 3), (g.fillStyle = '#85898b'), g.fillRect(0, y + 5, w, 2); (g.fillStyle = '#5f6365'); for (const x of [0.36, 0.62, 0.85]) g.fillRect(w * x, 0, 3, h); };

const CLAY = 0xae9c78, TILE = 0x8a5540, BLOCK = 0x8d887b;
const old1 = {
  name: 'konstantinoupole-sidirodromon ruin', at: AT, seed: 9135, levels: 1, gf: 3.2, fh: 3, back: 0, first: 1, sun: false, paint: CLAY, slab: [0.12, TILE], worn: 0.5,
  ring: [[-11.8, 3.1, 2], [-18.2, -5.6, 2], [-14.8, -9.1, 1], [-8.2, -0.7, 0]],
  frames: { G: { wall: 1 }, S: { wall: 2 }, B: { wall: 2, from: [10.6, 0], to: [10.6, -4.6] } },
  storeys: { 1: [[4.88, 'blind']], 2: [[10.68, 'blind']] },
  panes: [],
  plain: [['S', 0, null, -0.8, 3.2, 0, CLAY], ['G', 0, null, -0.8, 3.2, 0, 0xa3957a]],
  boxes: [
    ['S', 8.1, 10.6, 3.1, 4.75, -4.6, 0, CLAY], ['S', 7.95, 10.75, 4.75, 4.92, -4.75, 0.22, TILE], ['S', 2.5, 8.08, 3.14, 3.32, -0.5, 0.2, TILE], ['S', 0, 2.5, 2.55, 2.72, 0, 0.2, 0xa04a3c],
    // the wall of the yard goes on in the line of the front, and the hoarding of the building site after it
    ['S', 10.7, 18.5, -0.8, 2.25, -0.28, -0.02, BLOCK], ['S', 18.5, 22, -0.8, 2.3, -0.12, -0.04, 0x9a9d9e],
  ],
  boards: [['S', 0.02, 5.4, 0, 2.55, 0.05, 'ruinA'], ['S', 5.4, 10.64, 0, 3.1, 0.05, 'ruinB'], ['S', 8.9, 9.75, 2.8, 4.3, 0.09, 'old'], ['B', 0.05, 4.55, 3.2, 4.72, 0.04, 'bricks'], ['S', 10.72, 18.48, 0, 2.24, 0.03, 'yard'], ['S', 18.52, 21.98, 0, 2.29, 0.02, 'tin']],
  pictures: { ruinA: [538, 255, ruin(0.02)], ruinB: [524, 310, ruin(5.4)], old: [85, 150, old], bricks: [270, 92, bricks], yard: [698, 202, yard], tin: [208, 138, tin] },
  street: [['clear', 'S', 4.4, 8.8, 1.5, 'tree'], ['orange', 'S', 5.1, 1.3, 1.1], ['mulberry', 'B', 3, 2.4, 1.3],
    // the two trees across the road, by the railway
    ['clear', 'S', -0.9, 20.7, 4, 'tree'], ['mulberry', 'S', -0.9, 20.7, 0.8], ['clear', 'S', -6.2, 13.9, 4, 'tree'], ['mulberry', 'S', -6.2, 13.9, 1.2]],
};

const shutters = (g, w, h) => { ground(g, w, h, '#7b3b33'); (g.fillStyle = '#54241f'); for (let y = 8; y < h - 8; y += 7) for (const x of [0.07, 0.54]) g.fillRect(w * x, y, w * 0.39, 3); g.fillRect(w / 2 - 1.5, 0, 3, h), (g.strokeStyle = '#8d4a40'), (g.lineWidth = 5), g.strokeRect(2, 2, w - 4, h - 4); };
const barred = (g, w, h) => { shutters(g, w, h); (g.fillStyle = '#b3b6b4'); for (let k = 0; k <= 7; k++) g.fillRect((w - 3) * (k / 7), 0, 3, h); for (const y of [0.08, 0.36, 0.64, 0.92]) g.fillRect(0, h * y, w, 3); };
const redDoor = (g, w, h) => { ground(g, w, h, '#6f332d'), (g.fillStyle = '#4e5658'), g.fillRect(w * 0.16, h * 0.06, w * 0.68, h * 0.74), (g.fillStyle = '#d2d3cc'); for (let k = 0; k <= 6; k++) g.fillRect(w * (0.16 + 0.68 * (k / 6)) - 1, h * 0.06, 3, h * 0.74); for (let k = 0; k <= 7; k++) g.fillRect(w * 0.16, h * (0.06 + 0.105 * k), w * 0.68, 2); };
const scrawl = (back, col) => (g, w, h) => { ground(g, w, h, back); (g.strokeStyle = col), (g.lineWidth = 5), g.beginPath(), g.moveTo(5, h * 0.4); for (let k = 1; k < 13; k++) g.quadraticCurveTo(w * ((k - 0.2) / 13), h * (k % 2 ? 0.95 : 0.05), w * (k / 13), h * (k % 3 ? 0.35 : 0.65)); g.stroke(); };

const CHALK = 0xe6e3da, EDGE = 0xc9c4b6;
const white = {
  name: 'konstantinoupole-sidirodromon chalk', at: AT, seed: 9144, levels: 2, gf: 3.6, fh: 3.7, back: 0, first: 1, sun: false, paint: CHALK, slab: [0.18, EDGE], worn: 0.12,
  ring: [[-16.6, 22.5, 2], [-15.6, 17.6, 2], [-17.2, 17.3, 2], [-15.7, 9.7, 0], [-8.2, 11.2, 1], [-10.7, 23.7, 0]],
  frames: { F: { wall: 4 } },
  storeys: { 4: [[12.75, 'blind']] },
  panes: [],
  plain: [['F', 0, null, -0.8, 3.6, 0, CHALK]],
  boxes: [['F', -0.05, 1.3, 2.62, 2.74, 0, 0.6, EDGE], ['F', 0, 12.7, 3.58, 3.68, 0, 0.05, EDGE], ['F', 5.4, 9, 3.6, 3.82, 0, 1.2, EDGE], ['F', 0, 12.7, 7.12, 7.36, 0, 0.4, EDGE], ['F', 5.55, 6, 4.1, 4.7, 0, 0.35, 0xd6d6d0], ['F', 1.75, 1.85, -0.4, 7.1, 0, 0.1, 0xbdb9ad]],
  rails: [['F', 5.42, 8.98, 3.82, 0.95, 1.14, 'ornate', 0x4a3a34], ['F', 0.1, 12.6, 7.36, 0.6, 0.2, 'bars', 0x5b5852]],
  boards: [
    ['F', 0.1, 0.98, 0, 2.3, 0.05, 'redDoor'], ['F', 0.1, 1.05, 2.85, 3.5, 0.05, 'dark'], ['F', 3.1, 4.05, 1, 2.85, 0.05, 'barred'], ['F', 6.1, 7.05, 1, 2.85, 0.05, 'barred'], ['F', 9.7, 10.65, 1, 2.85, 0.05, 'barred'],
    ['F', 0.1, 1.35, 4.75, 6.25, 0.05, 'shutters'], ['F', 3.05, 4.3, 4.75, 6.25, 0.05, 'shutters'], ['F', 6.1, 7.35, 3.84, 6.25, 0.05, 'shutters'], ['F', 9.6, 10.85, 4.75, 6.25, 0.05, 'shutters'], ['F', 4.4, 5.5, 1.5, 2, 0.04, 'tag'],
  ],
  pictures: { redDoor: [88, 230, redDoor], dark: [48, 32, (g, w, h) => ground(g, w, h, '#2b2a2b')], barred: [95, 185, barred], shutters: [100, 120, shutters], tag: [110, 50, scrawl('#e6e3da', '#3b3b3f')] },
  street: [['mulberry', 'F', 2.2, 1.6, 0.7], ['mulberry', 'F', 7.9, 1.6, 0.4]],
};

const roller = (col, dark) => (g, w, h) => { ground(g, w, h, col), (g.fillStyle = dark); for (let y = 4; y < h; y += 6) g.fillRect(0, y, w, 1.5); };
const cellar = (g, w, h) => { ground(g, w, h, '#77736c'), (g.fillStyle = '#4c4a46'); for (let k = 0; k < 12; k++) g.fillRect(6 + (w - 12) * (k / 12), 6, 4, h - 12); };
const hall = (g, w, h) => { ground(g, w, h, '#cfcdc6'), (g.fillStyle = '#2a2c2e'), g.fillRect(5, h * 0.22, w * 0.23, h * 0.76), g.fillRect(w * 0.75, h * 0.22, w * 0.22, h * 0.76), g.fillRect(5, 6, w - 10, h * 0.13), (g.fillStyle = '#ecebe7'), g.fillRect(w * 0.27, h * 0.2, w * 0.46, h * 0.8), (g.fillStyle = '#4b4e50'), g.fillRect(w * 0.44, h * 0.42, 6, h * 0.14), g.fillRect(w * 0.54, h * 0.42, 6, h * 0.14), g.beginPath(), g.arc(w * 0.5, h * 0.32, 10, Math.PI, 0), g.fill(); };

const LIME = 0xe8e6de, MUD = 0x8b8174;
const long = {
  name: 'konstantinoupole-sidirodromon long', at: AT, seed: 9145, levels: 3, gf: 3.8, fh: 3.2, back: 0, first: 1, sun: false, paint: LIME, slab: [0.2, 0xd2cec2], worn: 0.1, flats: { rail: 'bars', iron: 0x2b2a29, cloth: 0xc9c6bc, stripes: false },
  ring: [[-19.6, 29.7, 2], [-18.2, 29.9, 2], [-16.6, 22.5, 0], [-10.7, 23.7, 1], [-14.5, 40.65, 1], [-20.2, 40.6, 0]],
  frames: { F: { wall: 3 }, R: { wall: 4 } },
  storeys: { 3: [[17.37, 'blind']] },
  plain: [['F', 0, null, -0.8, 3.25, 0, LIME], ['F', 0, null, 3.25, 3.8, 0, MUD], ['R', 0, null, -0.8, 3.25, 0, LIME], ['R', 0, null, 3.25, 3.8, 0, MUD]],
  panes: [1, 2].flatMap((k) => [1, 5, 9.4, 13.2].map((u) => ['F', u, u + 2, 3.84 + 3.2 * (k - 1), 6.2 + 3.2 * (k - 1), 0.04, WINDOW, 0, 1, k])),
  boxes: [
    ...[3.7, 6.9, 10.1].map((y) => ['F', 0, 16.4, y, y + 0.22, 0, 1.35, 0xd8d4ca]),
    ['F', 6.8, 9.5, 2.82, 2.96, 0, 0.8, 0xd8d4ca], ['F', 7.4, 9.5, -0.4, 0.2, 0, 0.45, 0xb5b0a4], ['F', 6.35, 6.45, -0.4, 3.7, 0, 0.1, 0xb9b6ac], ['F', 15.7, 15.8, -0.4, 3.7, 0, 0.1, 0xb9b6ac],
  ],
  rails: [...[3.92, 7.12, 10.32].map((y) => ['F', 0.05, 16.35, y, 0.95, 1.28, 'bars', 0x2b2a29]), ['F', 10.6, 11.8, 1.45, 0.75, 0.16, 'bars', 0xc6c4bd], ['F', 13.5, 14.7, 1.45, 0.75, 0.16, 'bars', 0xc6c4bd], ['F', 1.1, 2.55, 1.45, 0.7, 0.4, 'bars', 0xc6c4bd], ['F', 4.3, 5.75, 1.45, 0.7, 0.4, 'bars', 0xc6c4bd]],
  cloths: [['F', 6, 15.6, 6.75, 1.7, 0.9, 0xc4934e], ['F', 5, 10.2, 9.95, 1.7, 0.8, 0xc9c8c4], ['F', 10.5, 16, 9.95, 1.7, 0.8, 0xc4c3bf]],
  boards: [
    ['F', 1.2, 2.45, 1.45, 3.2, 0.05, 'pale'], ['F', 4.4, 5.65, 1.45, 3.2, 0.05, 'pale'], ['F', 10.6, 11.8, 1.45, 3.2, 0.05, 'wine'], ['F', 13.5, 14.7, 1.45, 3.2, 0.05, 'wine'], ['F', 7.5, 9.4, 0.2, 2.8, 0.05, 'hall'],
    ...[1.2, 4.4, 10.6, 13.5].map((u) => ['F', u, u + 1.25, 0.2, 0.9, 0.05, 'cellar']), ['F', 3, 5.9, 0.98, 1.35, 0.04, 'tag'], ['F', 0.25, 0.8, 2.6, 2.95, 0.05, 'plate'],
  ],
  pictures: { pale: [100, 140, roller('#d3d1c9', '#aeaca4')], wine: [96, 140, roller('#662a30', '#481a20')], hall: [190, 260, hall], cellar: [110, 62, cellar], tag: [260, 34, scrawl('#e8e6de', '#55555a')], plate: [110, 70, street('ΚΩΝΣΤΑΝΤΙΝΟΥΠΟΛΕΩΣ', 'KONSTANTINOUPOLEOS')] },
  street: [['mulberry', 'F', 3, 2.3, 0.7], ['mulberry', 'F', 6.7, 2.3, 0.4], ['mulberry', 'F', 12.4, 2.3, 0.4]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '12_19': { 9143: peach, 9135: old1 }, '12_20': { 9144: white, 9145: long } };
