// Συγγρού at the foot of the flyover: the Emirates house, the DKG tower and Interamerican. Measured on Mapillary 5719109551487215, 820652348958125, 656416259074093, 412384704190488, 793919058532811,
// 166160299404512 and 1992836984251079 (August 2022).
// The slip road really falls away beside the Emirates house; the game is flat there, so its stone foot is lower than in the photographs and the storeys stay level with the front.
// The seam between the Emirates house and the tower lies 3 m further south-west than the map has it: both rings are moved to where the photographs show it.
import { BIG, OFFICE, SHOP, SMALL, ground, says } from './draw.js';

const AT = [-1227, 1667];
const CREAM = 0xdccdb6, CREAMS = '#cbbca5', STEEL = 0x8fa6a8, STONE = 0xe9e1cf;

/** A curtain wall: sky above, the houses opposite as a dark skyline below. */
const curtain = (cols, rows, top, low, bar, skyline) => (g, w, h) => {
  const f = g.createLinearGradient(0, 0, w * 0.3, h); f.addColorStop(0, top), f.addColorStop(1, low), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  for (let k = 0; k < cols * rows; k++) (g.fillStyle = `rgba(${k % 3 ? '255,255,255' : '10,20,40'},${0.03 + 0.025 * ((k * 7) % 4)})`), g.fillRect(((k % cols) * w) / cols, (Math.floor(k / cols) * h) / rows, w / cols, h / rows);
  if (skyline) { (g.fillStyle = 'rgba(38,42,46,.55)'); for (let k = 0; k < 7; k++) g.fillRect((k * w) / 7, h * (0.62 + 0.05 * ((k * 5) % 4)), w / 7 + 1, h); }
  (g.fillStyle = bar); for (let k = 0; k <= cols; k++) g.fillRect((k * w) / cols - 1.2, 0, 2.4, h); for (let k = 0; k <= rows; k++) g.fillRect(0, (k * h) / rows - 1.2, w, 2.4);
};
const swirl = (g, x, y, r, a, b) => {
  (g.fillStyle = a), g.beginPath(), g.moveTo(x - r, y + r * 0.35), g.bezierCurveTo(x - r * 1.1, y - r * 0.9, x + r * 0.2, y - r * 1.25, x + r * 0.95, y - r * 0.85), g.bezierCurveTo(x + r * 0.1, y - r * 0.7, x + r * 0.1, y + r * 0.1, x - r, y + r * 0.35), g.fill();
  (g.fillStyle = b), g.beginPath(), g.moveTo(x + r, y - r * 0.35), g.bezierCurveTo(x + r * 1.1, y + r * 0.9, x - r * 0.2, y + r * 1.25, x - r * 0.95, y + r * 0.85), g.bezierCurveTo(x - r * 0.1, y + r * 0.7, x - r * 0.1, y - r * 0.1, x + r, y - r * 0.35), g.fill();
};
function volton(g, w, h) { // the letters hang over the roller boxes: those go on behind them
  ground(g, w, h, CREAMS); (g.fillStyle = '#8d8d92'), g.fillRect(0, h * 0.7, w * 0.34, h * 0.3), g.fillRect(w * 0.585, h * 0.7, w * 0.415, h * 0.3);
  swirl(g, w * 0.115, h * 0.5, h * 0.42, '#1669ae', '#2fa35a'), says(g, 'volton', w * 0.62, h * 0.55, w * 0.72, 'plain', h * 1.05, '#1669ae', 800);
}
const grey = (g, w, h) => { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#7d8083'), f.addColorStop(0.6, '#9da0a1'), f.addColorStop(1, '#85888a'), (g.fillStyle = f), g.fillRect(0, 0, w, h); for (let k = 0; k < 60; k++) (g.fillStyle = 'rgba(255,255,255,.55)'), g.fillRect((k * 97) % w, h * (0.42 + 0.12 * Math.sin(k * 1.7)), 2, 2); };
const small = (g, w, h) => { grey(g, w, h), swirl(g, w * 0.25, h * 0.29, w * 0.08, '#f2f3f3', '#f2f3f3'), says(g, 'volton', w * 0.61, h * 0.29, w * 0.5, 'plain', w * 0.17, '#f2f3f3'); };
function bulb(g, w, h) {
  grey(g, w, h); const x = w * 0.38, y = h * 0.45;
  (g.fillStyle = '#a0685c'), g.beginPath(), g.moveTo(0, h), g.lineTo(0, h * 0.86), g.quadraticCurveTo(w * 0.1, h * 0.55, w * 0.36, h * 0.36), g.lineTo(w * 0.375, h * 0.4), g.quadraticCurveTo(w * 0.24, h * 0.55, w * 0.24, h * 0.64), g.lineTo(w * 0.35, h * 0.68), g.lineTo(w * 0.35, h * 0.73), g.quadraticCurveTo(w * 0.17, h * 0.82, w * 0.09, h), g.fill();
  (g.fillStyle = 'rgba(235,240,242,.55)'), g.beginPath(), g.arc(x, y, h * 0.13, 0, 7), g.fill(), g.fillRect(x - h * 0.05, y + h * 0.1, h * 0.1, h * 0.13), (g.strokeStyle = '#eef1f2'), (g.lineWidth = 2), g.beginPath(), g.arc(x, y + h * 0.05, h * 0.27, Math.PI, 0), g.stroke();
  for (const [a, b] of [[0.17, 0.46], [0.24, 0.25], [0.38, 0.15], [0.51, 0.25], [0.56, 0.46]]) g.beginPath(), g.arc(w * a, h * b, h * 0.05, 0, 7), g.stroke();
  (g.fillStyle = '#4f9a62'), g.fillRect(w * 0.67, h * 0.1, w * 0.33, h * 0.9), (g.fillStyle = '#dcebdd'); for (let k = 0; k < 4; k++) g.fillRect(w * (0.73 + 0.02 * (k % 2)), h * (0.4 + 0.05 * k), w * (0.2 - 0.04 * (k % 2)), 3);
  (g.fillStyle = '#5d6062'); for (const a of [0, 0.35, 0.655, 0.99]) g.fillRect(w * a, 0, w * 0.014, h); g.fillRect(0, h * 0.1, w, 5), g.fillRect(0, h * 0.985, w, h * 0.02);
}
const offer = (g, w, h) => { ground(g, w, h, '#c6dc2c'), says(g, '70%', w / 2, h * 0.4, w * 0.8, 'plain', h * 0.25, '#23402c', 800); (g.fillStyle = '#23402c'), g.fillRect(w * 0.2, h * 0.16, w * 0.6, 4), g.fillRect(w * 0.2, h * 0.64, w * 0.25, h * 0.14), g.fillRect(w * 0.55, h * 0.7, w * 0.25, h * 0.14); };
const word = (text, col, face, size) => (g, w, h) => { ground(g, w, h, CREAMS), says(g, text, w / 2, h * 0.54, w * 0.98, face, h * size, col, 800); };
const crest = (g, w, h) => { ground(g, w, h, CREAMS); (g.strokeStyle = '#c0283a'), (g.lineWidth = 5), g.beginPath(), g.arc(w * 0.6, h * 0.36, h * 0.2, 0.5, 5), g.moveTo(w * 0.45, h * 0.1), g.quadraticCurveTo(w * 0.75, h * 0.3, w * 0.4, h * 0.6), g.stroke(), says(g, 'Emirates', w / 2, h * 0.8, w * 0.95, 'slab', h * 0.32, '#c0283a'); };
const five = (g, w, h) => { ground(g, w, h, CREAMS), says(g, '5', w / 2, h * 0.38, w, 'plain', h * 0.66, '#6f6792', 800), says(g, 'CHAPTER FIVE', w / 2, h * 0.84, w * 0.96, 'plain', h * 0.2, '#5d5875'); };
const flag = (g, w, h) => { ground(g, w, h, '#eef0f1'); g.save(), g.translate(w / 2, h * 0.42), g.rotate(-Math.PI / 2), says(g, 'volton', 0, 0, h * 0.6, 'plain', w * 0.5, '#1669ae', 800), g.restore(), swirl(g, w / 2, h * 0.85, w * 0.3, '#1669ae', '#2fa35a'); };
const slats = (g, w, h) => { ground(g, w, h, '#a9a595'); (g.fillStyle = '#8b8879'); for (let y = 6; y < h; y += 11) g.fillRect(0, y, w, 2); };
const shutter = (g, w, h) => { ground(g, w, h, '#77716a'); (g.fillStyle = '#57524d'); for (let y = 3; y < h; y += 8) g.fillRect(0, y, w, 2); };
/** Office glass deep in its stone: the shadow of the reveal lies above and on one side. */
const deep = (n) => (g, w, h) => {
  const f = g.createLinearGradient(0, 0, w * 0.4, h); f.addColorStop(0, '#46566a'), f.addColorStop(1, '#7488a0'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = '#a39478'), g.fillRect(0, 0, w, h * 0.13), g.fillRect(0, 0, (w / n) * 0.16, h), (g.fillStyle = '#2e353d'), g.fillRect(0, h * 0.13, w, 3), g.fillRect(0, h * 0.68, w, 2);
  for (let k = 1; k <= n; k++) g.fillRect((k * w) / n - 3, h * 0.13, 3, h);
};
function slabs(g, w, h) {
  ground(g, w, h, '#c3b49e'); for (let k = 0; k < 24; k++) (g.fillStyle = `rgba(${k % 2 ? '255,245,225' : '110,90,70'},${0.03 + 0.02 * (k % 4)})`), g.fillRect(((k % 12) * w) / 12, k < 12 ? 0 : h * 0.45, w / 12, h * 0.55);
  (g.fillStyle = '#8b7f6e'); for (let k = 1; k < 12; k++) g.fillRect((k * w) / 12, 0, 1.5, h); g.fillRect(0, h * 0.45, w, 1.5);
}
const stand = (g, w, h) => { ground(g, w, h, '#e4e6e5'), swirl(g, w / 2, h * 0.32, h * 0.18, '#1669ae', '#2fa35a'), says(g, 'volton', w / 2, h * 0.72, w * 0.7, 'plain', h * 0.28, '#2b5f8c'); };
const vent = (g, w, h) => { ground(g, w, h, '#a9aaa4'); (g.fillStyle = '#5c5f5c'); for (let y = 3; y < h; y += 7) g.fillRect(3, y, w - 6, 3); };

const rows = [9.9, 13.1, 16.3, 19.5];
const cols = [[0.75, 1.7], [2.7, 3.65], [5.05, 6], [6.8, 7.75], [8.6, 9.55], [10.4, 11.35], [13, 13.95], [14.8, 15.75], [16.6, 17.55], [18.5, 19.45]];
const emirates = {
  name: 'syngrou-h1 emirates', at: AT, seed: 10333, levels: 7, gf: 5.1, fh: 3.2, back: 0, first: 9, paint: CREAM, slab: [0.2, CREAM],
  ring: [[-12.5, -12, 1], [3.9, 4.2, 1], [-10.3, 18.5, 0], [-21.7, 6.2, 2], [-13.7, -1.7, 2], [-18.2, -5.9, 0]],
  frames: { R: { wall: 0 }, N: { wall: 1 } },
  storeys: { 0: [[23.05, 'blind']], 1: [[20.15, 'blind']], 3: [[11.23, 'blind']], 4: [[6.21, 'blind']] },
  plain: [['N', 0, null, -0.8, 5.1, 0, CREAM], ['R', 0, null, -0.8, 5.1, 0, 0xcfc3b0]],
  panes: [
    ['N', 14.9, 19.7, 0.05, 4, 0.05, SHOP, SMALL, 3],
    ...[[0.5, 4.5, 3], [5.1, 12, 5], [12.8, 19.5, 5]].map(([a, z, n]) => ['N', a, z, 22.7, 23.95, 0.04, BIG, OFFICE, n, 6]),
    ['R', 6.3, 13.3, 5.5, 7.8, 0.04, BIG, OFFICE, 4, 1], ['R', 6.3, 9, 2.3, 4.5, 0.04, BIG, OFFICE, 2], ['R', 16.4, 20, 2.9, 4.7, 0.04, BIG, OFFICE, 1],
    ...[5.5, ...rows, 22.7].map((y, r) => ['R', 20.7, 22.2, y - 0.3, y + 1.6, 0.04, BIG, OFFICE, 1, r + 1]),
  ],
  boxes: [
    ['N', 0, 20.15, 24.3, 25.4, -0.4, 0.02, CREAM], ['R', 0, 23.05, 24.3, 25.39, -0.4, 0.02, CREAM],
    ['N', 2.9, 5.7, 4, 4.45, 0, 0.3, 0x8d8d92], ['N', 7.2, 13.4, 4, 4.45, 0, 0.3, 0x8d8d92], ['N', 14.8, 19.8, 4, 4.45, 0, 0.3, 0x8d8d92], ['N', 2, 2.85, 0, 4.4, 0, 0.05, 0x8b8f92],
    ['N', 20.4, 22, -0.4, 0.9, 6.5, 7.6, 0xcfc8ba], ['N', 6, 18.6, 0.3, 0.34, 8.18, 8.22, 0x3b3a38], ['R', 0, 16.1, 2.1, 2.3, 0, 0.12, CREAM],
  ],
  boards: [
    // the rooms of the game stay black behind panes as small as these, where the photographs show blue sky in the glass
    ['N', 2.6, 5.7, 5.5, 7.8, 0.05, 'syngrou-h1 pair'], ['N', 7.6, 12.4, 5.5, 7.8, 0.05, 'syngrou-h1 four'], ['R', 0.9, 4.4, 2.32, 4.9, 0.05, 'syngrou-h1 pair'], ['R', 9.1, 13.3, 2.32, 4.5, 0.06, 'syngrou-h1 shutter'], ['R', 0, 16.1, 0, 2.1, 0.05, 'syngrou-h1 slabs'],
    ...rows.flatMap((y, r) => [...cols.slice(0, [7, 9, 10, 10][r]).map(([a, z]) => ['N', a, z, y, y + 1.35, 0.05, 'syngrou-h1 one']), ...[[2.2, 3.4], [6.1, 7.4], [9.3, 10.6], [12.3, 13.6]].map(([a, z]) => ['R', a, z, y, y + 1.35, 0.05, 'syngrou-h1 one'])]),
    ['N', 14.1, 15, 0.12, 0.82, 8.5, 'syngrou-h1 stand'], ['N', 16.9, 17.8, 0.12, 0.82, 8.5, 'syngrou-h1 stand'],
    ['N', 3, 5.6, 0.05, 4, 0.06, 'syngrou-h1 small', 0.15], ['N', 7.3, 13.3, 0.05, 4, 0.06, 'syngrou-h1 bulb', 0.15], ['N', 11.1, 17.6, 4, 5.5, 0.34, 'syngrou-h1 volton', 0.08], ['N', 15.6, 16.4, 1.4, 2.5, 0.09, 'syngrou-h1 offer', 0.1],
    ['N', 13, 20.15, 5.4, 8.1, 0.06, 'syngrou-h1 navy'], ['N', 14.7, 20.15, 8.1, 11.3, 0.06, 'syngrou-h1 navy'], ['N', 18.3, 20.15, 11.3, 14.4, 0.06, 'syngrou-h1 navy'], ['R', 0, 3.3, 5.4, 8.1, 0.06, 'syngrou-h1 navy'], ['R', 0, 0.75, 8.1, 14.4, 0.06, 'syngrou-h1 navy'],
    ['N', 8.8, 16.6, 23.98, 25.38, 0.1, 'syngrou-h1 emirates', 0.12], ['N', 17.2, 19.5, 24, 25.35, 0.1, 'syngrou-h1 crest', 0.12], ['N', 15.9, 19.6, 14.62, 15.9, 0.1, 'syngrou-h1 skf', 0.12], ['N', 10.4, 13.2, 8.15, 9.8, 0.08, 'syngrou-h1 five'],
    ['R', 16.2, 19.9, 0, 2.3, 0.06, 'syngrou-h1 slats'], ['R', 9.8, 11.1, 0.35, 1.45, 0.09, 'syngrou-h1 vent'], ['N', 18.92, 19.47, 2.5, 5.5, 7.8, 'syngrou-h1 flag'],
  ],
  pictures: {
    'syngrou-h1 small': [200, 304, small], 'syngrou-h1 bulb': [540, 356, bulb], 'syngrou-h1 volton': [585, 135, volton], 'syngrou-h1 offer': [80, 110, offer], 'syngrou-h1 navy': [180, 120, curtain(5, 3, '#4a5d80', '#27314a', '#aab2ba')],
    'syngrou-h1 emirates': [390, 70, word('Emirates', '#c0283a', 'slab', 0.98)], 'syngrou-h1 crest': [120, 70, crest], 'syngrou-h1 skf': [222, 77, word('SKF', '#1d5fa8', 'plain', 1.05)], 'syngrou-h1 five': [170, 100, five],
    'syngrou-h1 flag': [45, 170, flag], 'syngrou-h1 slats': [148, 92, slats], 'syngrou-h1 vent': [90, 76, vent], 'syngrou-h1 shutter': [120, 96, shutter],
    'syngrou-h1 one': [48, 68, deep(1)], 'syngrou-h1 pair': [150, 112, deep(2)], 'syngrou-h1 four': [240, 112, deep(4)], 'syngrou-h1 slabs': [580, 76, slabs], 'syngrou-h1 stand': [90, 70, stand],
  },
  rounds: [['N', 18.85, 7.8, 0.05, 0, 5.7, 0xe4e5e4], ...[6, 7.8, 9.6, 11.4, 13.2, 15.6, 16.6, 18.6].map((u) => ['N', u, 8.2, 0.15, -0.2, 0.5, 0xcbc2b0])],
  rails: [['R', 5, 5.6, -0.1, 0.45, 1.6, 'bars', 0xd6a021], ['R', 8.9, 9.5, -0.1, 0.45, 1.6, 'bars', 0xd6a021]],
  street: [['bush', 'N', 21.2, 7.05, 1.5]],
  glows: [['N', 17.3, 1.4, 3.4, 3, 2.2, 1.2]],
};

function entry(g, w, h) {
  const m = w / 6.36, Y = (y) => h - (y / 4.3) * h; ground(g, w, h, '#25282b');
  for (const [a, b, c, d] of [[0.1, 0.9, 0.1, 2.5], [0.1, 0.9, 2.65, 4.2], [4.2, 6.25, 0.1, 2.5], [4.2, 6.25, 2.65, 4.2]]) { const f = g.createLinearGradient(a * m, Y(d), b * m, Y(c)); f.addColorStop(0, '#50575b'), f.addColorStop(1, '#2c2a27'), (g.fillStyle = f), g.fillRect(a * m, Y(d), (b - a) * m, (d - c) * m); }
  (g.fillStyle = '#8d918b'), g.fillRect(1 * m, Y(2.5), 3.1 * m, 2.5 * m), (g.fillStyle = '#8a4a32'), g.fillRect(1 * m, Y(2.2), 0.3 * m, 2.2 * m);
  for (const a of [1.4, 2.6]) (g.fillStyle = '#4a4f52'), g.fillRect(a * m, Y(2.2), 1.17 * m, 2.2 * m), (g.fillStyle = '#1f2224'), g.fillRect((a + 0.14) * m, Y(2.05), 0.9 * m, 1.85 * m);
  (g.fillStyle = '#d5d8d8'), g.fillRect(2.42 * m, Y(1.35), 5, 0.36 * m), g.fillRect(2.68 * m, Y(1.35), 5, 0.36 * m);
  (g.fillStyle = '#20254a'), g.fillRect(1.1 * m, Y(4.2), 2.95 * m, 1.55 * m), says(g, 'ΔΙΑΤΙΘΕΤΑΙ', 2.15 * m, Y(3.75), 1.7 * m, 'plain', 0.36 * m, '#eceef2'), (g.fillStyle = '#e8d32f'), g.fillRect(3.55 * m, Y(3.95), 0.36 * m, 0.36 * m), (g.fillStyle = '#c9cddb'), g.fillRect(1.35 * m, Y(3.1), 2.3 * m, 0.09 * m);
}
function dkg(g, w, h) {
  ground(g, w, h, '#d3d3cd'); const x = w * 0.34, y = h * 0.5, r = h * 0.3; (g.strokeStyle = '#2467a8'), (g.lineWidth = h * 0.13), g.beginPath(); for (let k = 0; k < 6; k++) g.lineTo(x + r * Math.sin((k * Math.PI) / 3), y - r * Math.cos((k * Math.PI) / 3)); g.closePath(), g.stroke();
  g.fillStyle = '#2467a8', g.fillRect(x - 3, y, 6, r), says(g, 'DKG', w * 0.57, y + 2, w * 0.3, 'plain', h * 0.6, '#2467a8', 800);
}
const WHITE = 0xd3d3cd;
const tower = {
  name: 'syngrou-h1 dkg', at: AT, seed: 10335, levels: 7, gf: 4.3, fh: 3.54, back: 0, first: 9, paint: 0xc9c5bb, slab: [0.2, WHITE],
  ring: [[-10.3, 18.5, 1], [-14.8, 23, 2], [-26.4, 12.4, 2], [-32.9, 21.2, 2], [-39.1, 17.4, 0], [-47.6, 10.9, 2], [-34.3, -3.9, 2], [-21.7, 6.2, 0]],
  frames: { N: { wall: 0 }, Q: { wall: 1 } },
  storeys: { 0: [[6.36, 'blind']], 1: [[15.71, 'blind']], 2: [[10.94, 'blind']], 3: [[7.27, 'blind']], 5: [[19.9, 'blind']], 6: [[16.15, 'blind']] },
  panes: [],
  plain: [['N', 0, null, -0.8, 4.3, 0, 0x33373a], ['Q', 0, null, -0.8, 4.3, 0, 0x3a3f44]],
  boxes: [
    ['N', 0, 6.34, 10.6, 16.5, 0, 0.02, 0x3b4046], ['N', 0, 6.34, 11.2, 12.8, 0, 1.3, WHITE], ['N', 0, 6.34, 13.3, 14.9, 0, 0.3, WHITE], ['N', 0, 6.34, 16.3, 16.55, 0, 1.2, WHITE], ['N', 0, 6.34, 16.55, 25.7, 0, 1.1, 0x55708f],
    ['N', 0, 6.34, 4.2, 4.42, 0, 0.12, 0x2b2f33], ['N', 5.95, 6.34, -0.8, 25.7, 0, 0.2, 0xdedbd2],
  ],
  rounds: [['N', 0.4, 0.8, 0.32, 10.5, 16.4, 0xd9d8d2], ['N', 5.6, 0.7, 0.24, 0, 0.85, 0xb08a5e]],
  boards: [['N', 0, 5.95, 0, 4.2, 0.06, 'syngrou-h1 entry', 0.06], ['N', 0, 5.95, 4.42, 10.6, 0.1, 'syngrou-h1 low'], ['N', 0, 6.34, 16.55, 25.7, 1.14, 'syngrou-h1 sky'], ['N', 0.1, 5.9, 13.32, 14.88, 0.34, 'syngrou-h1 dkg', 0.25], ['Q', 0, 15.7, 4.4, 25.5, 0.06, 'syngrou-h1 side']],
  pictures: { 'syngrou-h1 entry': [470, 318, entry], 'syngrou-h1 low': [190, 196, curtain(6, 5, '#5d81a6', '#4a5f76', '#24303e', true)], 'syngrou-h1 sky': [190, 270, curtain(6, 7, '#5b84b0', '#7ba1c4', '#24303e')], 'syngrou-h1 dkg': [300, 81, dkg], 'syngrou-h1 side': [220, 290, curtain(9, 13, '#54799f', '#6f90ad', '#24303e')] },
  street: [['orange', 'N', -0.6, 3.2, 1.25], ['planter', 'N', 7.4, 1.8], ['bush', 'N', 7.4, 1.8, 0.8], ['lamp', 'N', 6.6, 2.6]],
  glows: [['N', 2.6, 1.3, 2.4, 1.6, 2, 0.8]],
};

function base(g, w, h) { // one arch in stone cut in courses: every front repeats it
  ground(g, w, h, '#e6ddca'); (g.fillStyle = 'rgba(120,105,82,.5)'); for (let y = h * 0.1; y < h; y += h * 0.075) g.fillRect(0, y, w, 2);
  const x = w / 2, r = w * 0.19, y = h * 0.42; const arch = (a) => (g.beginPath(), g.moveTo(x - a, h), g.lineTo(x - a, y), g.arc(x, y, a, Math.PI, 0), g.lineTo(x + a, h), g.closePath());
  arch(r * 1.18), (g.fillStyle = '#efe7d6'), g.fill(), arch(r), (g.fillStyle = '#4b5a5a'), g.fill(); g.save(), g.clip();
  (g.fillStyle = '#7f9692'), g.fillRect(0, h * 0.62, w, h), (g.fillStyle = '#b98a5c'), g.fillRect(0, h * 0.52, w, h * 0.09), (g.fillStyle = '#39474a'); for (let k = -2; k <= 2; k++) g.fillRect(x + k * r * 0.48 - 2, 0, 4, h); g.fillRect(0, h * 0.8, w, 4), g.restore();
}
function bay(g, w, h) {
  ground(g, w, h, '#a9bfbf'); for (let r = 0; r < 4; r++) for (let k = 0; k < 6; k++) {
    const x = (k * w) / 6, y = (r * h) / 4, f = g.createLinearGradient(0, y, 0, y + h * 0.17); f.addColorStop(0, '#8fb9b4'), f.addColorStop(0.6, '#5f8f88'), f.addColorStop(1, '#a5d0c2');
    (g.fillStyle = f), g.fillRect(x + 3, y + h * 0.03, w / 6 - 6, h * 0.17), (g.fillStyle = '#4b6466'), g.fillRect(x + w / 12, y + h * 0.03, 2, h * 0.13), g.fillRect(x + 3, y + h * 0.16, w / 6 - 6, 2), (g.fillStyle = '#d5e2e0'), g.fillRect(x + w / 24, y + h * 0.222, w / 12, 3);
  }
}
function attic(g, w, h) {
  ground(g, w, h, '#9fb3b5'); for (let k = 0; k < 8; k++) (g.fillStyle = k % 2 ? '#7d9aa3' : '#8fb0b6'), g.fillRect((k * w) / 8 + 3, h * 0.48, w / 8 - 6, h * 0.44); (g.fillStyle = '#5d7175'); for (let k = 0; k < 12; k++) g.fillRect(w * 0.32 + k * w * 0.03, h * 0.14, w * 0.018, h * 0.2); (g.fillStyle = '#c3d0d0'); for (let k = 0; k <= 4; k++) g.fillRect((k * w) / 4 - 3, 0, 6, h);
}
const inter = (g, w, h) => { ground(g, w, h, '#e9e1cf'); (g.strokeStyle = '#6d6a63'), (g.lineWidth = 4); for (const x of [0.045, 0.075]) g.strokeRect(w * x - 7, h / 2 - 7, 14, 14); says(g, 'INTERAMERICAN', w * 0.56, h * 0.54, w * 0.86, 'plain', h * 0.8, '#6d6a63'); };

const long = { E: 15.24, S: 39.67, W: 10.05, C: 12.39, L: 11.03, M: 39.47 };
/** Bays of a front: [front, from, to] */
const bays = [['W', 0, 10.05], ['L', 0, 11.03], ...[0, 1].map((k) => ['E', k * 7.62, k * 7.62 + 7.62]), ...['S', 'M'].flatMap((f) => [0, 1, 2, 3].map((k) => [f, (k * long[f]) / 4, ((k + 1) * long[f]) / 4]))];
const front = (make) => Object.entries(long).flatMap(([f, w], i) => make(f, w, i * 0.012)); // a hair higher from front to front, for they cross at the corners and would flicker
const landmark = {
  name: 'syngrou-h1 interamerican', at: AT, seed: 27570, levels: 6, gf: 7.1, fh: 3.06, back: 0, first: 9, paint: STONE, slab: [0.2, STONE],
  ring: [[45, -52, 1], [52.8, -38.9, 1], [22, -13.9, 1], [16.8, -22.5, 1], [9.9, -32.8, 1], [6.5, -43.3, 1]],
  frames: { E: { wall: 0 }, S: { wall: 1 }, W: { wall: 2 }, C: { wall: 3 }, L: { wall: 4 }, M: { wall: 5 } },
  storeys: Object.fromEntries(Object.values(long).map((w, k) => [k, [[w, 'blind']]])),
  panes: [],
  plain: front((f) => [[f, 0, null, -0.8, 7.1, 0, STONE]]),
  boxes: [
    ['C', 0, 12.39, 7.1, 18.2, 0, 0.5, STONE], ['C', -0.1, 12.49, 18.2, 18.7, 0, 0.9, STONE], ['C', -0.2, 12.59, 18.7, 19.2, 0, 1.3, 0xefe8d8],
    ...front((f, w, e) => [[f, -0.1, w + 0.1, 6.9 + e, 7.3 + e, 0, 0.55, 0xefe8d8], [f, -0.35, w + 0.35, 22.3 + e, 22.55 + e, 0, 1.6, STEEL], [f, -0.7, w + 0.7, 22.75 + e, 23 + e, -0.5, 3.1, 0x9db0b2]]),
    ...front((f, w) => Array.from({ length: Math.round(w / 1.6) + 1 }, (_, k, u = 0.1 + (k * (w - 0.2)) / Math.round(w / 1.6)) => [f, u - 0.06, u + 0.06, 22.5, 22.74, 0, 3, 0x6d8286])),
    ...front((f, w, e) => (f === 'C' ? [] : [[f, 0, w, 18.2 + e, 19.2 + e, 0, 0.5, STEEL]])),
  ],
  rounds: bays.flatMap(([f, a, z]) => [a + 0.9, z - 0.5].map((u) => [f, u, 0.32, 0.18, 7.3, 18.2, 0xb9cccd])),
  boards: [
    ...[...bays, ['C', 0.7, 11.7]].map(([f, a, z]) => [f, a + 0.02, z - 0.02, 0, 6.9, 0.06, 'syngrou-h1 base']), ...bays.map(([f, a, z]) => [f, a + 0.2, z - 0.2, 7.3, 18.2, 0.06, 'syngrou-h1 bay']),
    ...[...bays, ['C', 0, 12.39]].map(([f, a, z]) => [f, a, z, 19.25, 22.3, 0.06, 'syngrou-h1 attic']), ['C', 2.6, 9.8, 15.62, 16.32, 0.56, 'syngrou-h1 inter'],
    ...[2.2, 5.55, 8.9].flatMap((u) => [[7.5, 9.6], [10.7, 12.4], [13.6, 15.3], [16.6, 17.5]].map(([a, z]) => ['C', u, u + 1.3, a, z, 0.55, 'syngrou-h1 pair'])),
  ],
  pictures: { 'syngrou-h1 pair': [150, 112, deep(2)], 'syngrou-h1 base': [430, 290, base], 'syngrou-h1 bay': [290, 330, bay], 'syngrou-h1 attic': [300, 92, attic], 'syngrou-h1 inter': [430, 42, inter] },
  // the clipped evergreens of the photographs: of the round trees the game has, only this one keeps its leaves in winter
  street: [['orange', 'W', 2.1, 5.1, 1.3], ['orange', 'W', 5.7, 4.3, 1.7], ['orange', 'W', 9.1, 3.6, 1.3], ['bush', 'W', 10.6, 3.4, 1.1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '13_33': { 10333: emirates, 27570: landmark }, '12_33': { 10335: tower } };
