// The Olympia theatre (Δημοτικό Μουσικό Θέατρο «Μαρία Κάλλας») in Ακαδημίας. Measured on Mapillary 5281270005224927, 525499178970518 and 524417262685600 (April 2022).
// The photographs place the front 2 m nearer to the road than the map does; the map's wall is kept, and all measures are reduced to it.
import { WINDOW, ground, says } from './draw.js';

const AT = [-125, -780];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const STONE = 0xb8a585, PALE = 0xcabb9f, YELLOW = 0xdcb233, BLUE = '#2a3fa6', WINE = '#5c2229';

/** Letters that stand free in the street. A picture has no clear ground here, so each gets the colour of what is seen behind it. */
const letters = (w, h, text, face, size, back, bars = 0) => [w, h, (g) => { ground(g, w, h, back); (g.fillStyle = '#c49f3a'); for (let k = 1; k < bars; k++) g.fillRect((w * k) / bars, 0, 3, h); says(g, text, w / 2, h * 0.54, w * 0.98, face, size, BLUE, 800); }];

function curtain(g, w, h) {
  ground(g, w, h, '#7f7e79');
  for (const [a, z] of [[0.03, 0.29], [0.34, 0.65], [0.7, 0.97]]) {
    (g.fillStyle = WINE), g.fillRect(w * a, h * 0.17, w * (z - a), h * 0.83);
    (g.fillStyle = '#8f7a72'), g.fillRect(w * a, h * 0.6, w * (z - a), h * 0.13);
    (g.fillStyle = 'rgba(30,8,12,.22)'); for (let x = w * a; x < w * z; x += 14) g.fillRect(x, h * 0.17, 5, h * 0.83);
  }
  const f = g.createLinearGradient(0, 0, w * 0.5, h); f.addColorStop(0, 'rgba(205,212,212,.42)'), f.addColorStop(0.6, 'rgba(170,175,175,.12)'), f.addColorStop(1, 'rgba(200,205,205,.25)'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = '#d8ae35'); for (let k = 0; k <= 16; k++) g.fillRect((w * k) / 16 - 2, 0, k % 4 ? 3 : 5, h);
  (g.fillStyle = '#c49f3a'); for (const y of [0.17, 0.38, 0.6, 0.81]) g.fillRect(0, h * y, w, 2.5);
}

function doors(g, w, h) {
  ground(g, w, h, '#1b1613'); const b = w / 5, top = h * 0.27;
  for (let k = 0; k < 5; k++) { const f = g.createLinearGradient(k * b, 0, k * b + b, h); f.addColorStop(0, '#3a322c'), f.addColorStop(1, '#14100e'), (g.fillStyle = f), g.fillRect(k * b, h * 0.06, b, h * 0.9); }
  (g.fillStyle = '#451419'), g.fillRect(0, top, b * 1.05, h * 0.66); (g.fillStyle = '#b98a62'); for (let k = 0; k < 4; k++) g.fillRect(b * 0.3, h * (0.38 + 0.03 * k), b * (0.45 - 0.07 * (k % 2)), 2.5);
  (g.fillStyle = '#d6d2c6'), g.fillRect(b * 2.35, h * 0.46, b * 0.28, h * 0.075);
  (g.fillStyle = '#94713a'); for (let k = 0; k <= 5; k++) g.fillRect(k * b - 4, h * 0.05, 8, h * 0.95);
  g.fillRect(0, top - 5, w, 10), g.fillRect(0, h * 0.05, w, 6), g.fillRect(0, h * 0.94, w, h * 0.06);
  (g.fillStyle = '#d0a75a'); for (const k of [2, 4]) g.fillRect(k * b - 12, h * 0.55, 4, h * 0.16), g.fillRect(k * b + 8, h * 0.55, 4, h * 0.16);
}

function shutter(g, w, h) {
  ground(g, w, h, '#4b5a52'); const r = dice(23);
  for (let k = 0; k < 46; k++) (g.strokeStyle = ['#5d8a58', '#3f7f86', '#6a6796', '#7f9a55', '#3a5a7c'][k % 5]), (g.globalAlpha = 0.6), (g.lineWidth = 7 + 9 * r()), g.beginPath(), g.arc(w * r(), h * (0.2 + 0.8 * r()), 12 + 28 * r(), 6 * r(), 6 * r() + 3), g.stroke();
  (g.globalAlpha = 1), (g.fillStyle = 'rgba(20,26,24,.5)'); for (let y = 4; y < h; y += 9) g.fillRect(0, y, w, 3);
}

function golden(g, w, h) {
  ground(g, w, h, '#cdc0a4'); says(g, 'Αρχοντικόν', w * 0.51, h * 0.56, w * 0.86, 'brush', h * 0.72, '#6b4d17'), says(g, 'Αρχοντικόν', w * 0.5, h * 0.53, w * 0.86, 'brush', h * 0.72, '#b88a2c');
}

function ties(g, w, h) {
  ground(g, w, h, '#191816'); (g.strokeStyle = '#8d8a80'), (g.lineWidth = 3), g.strokeRect(3, 3, w - 6, h - 6);
  const oval = (a, col) => { (g.fillStyle = col), g.beginPath(), g.ellipse(w * 0.5, h * 0.52, w * 0.35 * a, h * 0.38 * a, 0, 0, 7), g.fill(); };
  oval(1.05, '#d8d2bd'), oval(1.01, '#26231e'), oval(0.97, '#ddd6c0');
  says(g, 'Pagoni', w * 0.49, h * 0.52, w * 0.46, 'brush', h * 0.42, '#a5713a'), says(g, 'οίκος γραβατών', w * 0.58, h * 0.74, w * 0.27, 'plain', h * 0.095, '#4a4238', 500);
  (g.fillStyle = '#2b2824'), g.beginPath(), g.ellipse(w * 0.5, h * 0.245, 4, 9, 0, 0, 7), g.fill(), g.fillRect(w * 0.5 - 9, h * 0.26, 18, 3);
}

function posters(g, w, h) { // the shop is shut: a board with bills of plays stands behind the glass
  ground(g, w, h, '#1a1615'); (g.fillStyle = '#5a1418'), g.fillRect(w * 0.2, h * 0.17, w * 0.36, h * 0.14); (g.fillStyle = '#9c7850'), g.fillRect(w * 0.02, h * 0.37, w * 0.92, h * 0.61); const r = dice(9);
  for (let k = 0; k < 17; k++) {
    const x = w * (0.04 + 0.098 * (k % 9)), y = h * (k < 9 ? 0.4 : 0.58) + 5 * r(), a = w * 0.078, b = h * 0.15;
    (g.fillStyle = ['#cfcabd', '#a5322b', '#d9d3c4', '#c06a2c', '#2b2a2d', '#bdb9ae', '#3b6f9a'][(k * 5) % 7]), g.fillRect(x, y, a, b), (g.fillStyle = 'rgba(40,34,34,.55)'), g.fillRect(x + a * 0.2, y + b * 0.15, a * 0.6, b * 0.4), g.fillRect(x + a * 0.15, y + b * 0.7, a * 0.7, 2);
  }
  (g.fillStyle = '#39342e'), g.fillRect(w * 0.7, 0, 6, h), g.fillRect(0, 0, w, 7), g.fillRect(0, 0, 7, h), g.fillRect(w - 7, 0, 7, h);
}

function loggia(g, w, h) {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#4a4034'), f.addColorStop(1, '#85755c'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = '#2b2a29'), g.fillRect(w * 0.12, h * 0.25, w * 0.2, h * 0.75), g.fillRect(w * 0.5, h * 0.3, w * 0.34, h * 0.5); (g.fillStyle = '#b9b5a8'), g.fillRect(w * 0.66, h * 0.3, 4, h * 0.5), g.fillRect(w * 0.21, h * 0.25, 3, h * 0.75);
}

const PIERS = [[5.6, 5.95], [10.35, 10.75], [14.5, 14.9], [18.75, 19.1]];
const BAYS = [[0.3, 5.6], [5.95, 10.35], [10.75, 14.5], [14.9, 18.75], [19.1, 24.3]];
const side = [[1.5, 2.6], [2.85, 3.95], [4.2, 5.3], [20.2, 21.25], [21.5, 22.6], [22.85, 23.9]];
const theatre = {
  name: 'akadimias-h3 olympia', at: AT, seed: 18036, levels: 7, gf: 3.85, fh: 2.85, back: 0, first: 9, paint: STONE, slab: [0.2, PALE], worn: 0.45,
  ring: [[-4.6, -7.3, 1], [8.9, 13.3, 2], [-11.4, 26.5, 2], [-24.9, 6, 2]],
  frames: { N: { wall: 0 }, L: { wall: 0, from: [5.7, 0], to: [5.7, 2] }, R: { wall: 0, from: [20, 2], to: [20, 0] } },
  storeys: { 0: [[24.62, 'blind']] },
  plain: [['N', 0, 5.7, -0.8, 3.85, 0, 0xb3a488, 0.4], ['N', 5.7, 19.9, -0.8, 3.85, 0, 0x4a4038], ['N', 19.9, null, -0.8, 3.85, 0, 0xa09684, 0.4]],
  panes: [
    ...[4.55, 7.45, 10.35].flatMap((y, k) => side.map(([a, z]) => ['N', a, z, y, y + 1.2, 0.04, WINDOW, 0, 1, k + 1])),
    ...[...side.slice(0, 3), [6.3, 8], [8.3, 10], [11, 12.55], [12.8, 14.3], [15.1, 16.7], [16.95, 18.55], ...side.slice(3)].map(([a, z]) => ['N', a, z, 13.45, 14.6, 0.04, WINDOW, 0, 1, 4]),
    ...BAYS.map(([a, z]) => ['N', a + 0.2, z - 0.2, 18.55, 19.5, 0.04, WINDOW, 0, 4, 6]),
  ],
  boxes: [
    ['N', 5.7, 20, 3.85, 4.25, 0, 2, 0xc9c3b4],
    ...[[5.75, 6.6], [10.1, 10.9], [14.6, 15.5], [18.9, 19.9]].map(([a, z]) => ['N', a, z, -0.8, 3.85, 0, 0.4, PALE]),
    ['N', 5.75, 6.15, 4.25, 13.35, 0, 0.45, YELLOW], ['N', 19.35, 19.75, 4.25, 13.35, 0, 0.45, YELLOW], ['N', 6.15, 19.35, 12.95, 13.35, 0, 0.45, YELLOW],
    ['N', 0, 5.7, 4.05, 4.2, 0, 0.2, PALE], ['N', 20.02, 24.62, 4.38, 4.5, 0, 0.2, PALE],
    ...[7.28, 10.18].flatMap((y) => [['N', 1.3, 5.5, y, y + 0.14, 0, 0.12, PALE], ['N', 20, 24.1, y, y + 0.14, 0, 0.12, PALE]]),
    ['N', 0, 24.62, 15.1, 15.65, 0, 0.35, PALE], ['N', 0, 24.62, 17.5, 17.8, 0, 0.35, PALE], ...[[0, 0.3], ...PIERS, [24.3, 24.62]].map(([a, z]) => ['N', a, z, 15.65, 17.5, 0, 0.35, PALE]),
    ['N', 0, 24.62, 20.6, 20.9, 0, 0.9, PALE],
    ['N', 0.85, 1.2, -0.8, 3.1, 0, 0.12, PALE], ['N', 5.45, 5.73, -0.8, 3.1, 0, 0.12, PALE], ['N', 24.2, 24.6, -0.8, 3.1, 0, 0.12, PALE],
    ['N', 9.1, 9.95, 4.25, 4.95, 0.6, 0.95, 0xc6c4bc], ['N', 15.2, 16.05, 4.25, 4.95, 0.6, 0.95, 0xc6c4bc],
    ['N', 5.05, 5.3, 3.3, 3.6, 0, 0.08, 0x6d6a62],
  ],
  cloths: [['N', 0.95, 5.5, 3.12, 0.6, 0.45, 0x5b5856], ['N', 20, 24.4, 3.12, 0.5, 0.3, 0x4a4744]],
  boards: [
    ['N', 6.15, 19.35, 4.25, 12.95, 0.08, 'curtain', 0.08],
    ['N', 6.6, 10.1, 0, 3.6, 0.06, 'doors', 0.12], ['N', 10.9, 14.6, 0, 3.6, 0.06, 'doors', 0.12], ['N', 15.5, 18.9, 0, 3.6, 0.06, 'doors', 0.12],
    ['N', 8.4, 17.4, 4.27, 5, 1.95, 'name'], ['N', 11.1, 15.4, 3.4, 3.83, 1.9, 'maria'], ['L', 0.3, 1.9, 4.27, 4.9, 0.02, 'script'], ['R', 0.1, 1.7, 4.27, 4.9, 0.02, 'script'],
    ['N', 1.6, 4.95, 3.2, 4, 0.06, 'golden'], ['N', 1.2, 5.45, 0, 2.6, 0.05, 'shutter'], ['N', 0.1, 0.8, 0, 2.4, 0.05, 'dark'],
    ['N', 20.4, 24.4, 3.18, 4.35, 0.16, 'ties'], ['N', 20, 24.2, 0, 2.7, 0.06, 'posters', 0.05],
    ...BAYS.map(([a, z]) => ['N', a, z, 15.65, 17.5, 0.05, 'loggia']),
  ],
  pictures: {
    curtain: [640, 420, curtain], doors: [370, 360, doors], shutter: [430, 262, shutter], golden: [335, 80, golden], ties: [460, 135, ties], posters: [440, 283, posters], loggia: [220, 90, loggia], dark: [8, 8, (g, w, h) => ground(g, w, h, '#191716')],
    name: letters(690, 56, 'ΔΗΜΟΤΙΚΟ ΜΟΥΣΙΚΟ ΘΕΑΤΡΟ', 'plain', 50, '#a58c86', 11), maria: letters(430, 43, 'ΜΑΡΙΑ ΚΑΛΛΑΣ', 'plain', 42, '#aaa392'), script: letters(180, 70, 'Ολύμπια', 'brush', 58, '#c9c3b4'),
  },
  rails: [['N', 20.2, 24.6, -0.1, 0.95, 7.6, 'bars', 0x3d3a36]],
  street: [['clear', 'N', 21, 7, 3, 'stuff'], ['mulberry', 'N', 4.4, 7, 1.5], ['mulberry', 'N', 20, 7, 1.5]],
  glows: [['N', 12.8, 1.4, 5, 2.4, 1.8, 1.2]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_23': { 18036: theatre } };
