// Ξάνθου with Σπευσίππου in Κολωνάκι. Mapillary 450060213713456, 1180326459197163, 554415862821122, 1516545782136470, 186057180551847, 1080780465878190 (July 2022), 499397528582898, 1026562004912000, 389384323194665, 977544262966770, 703407347772847, 573132657191927, 481339963772670 (April 2022).
// The map has one low house where a tall one stands on the corner and a low one behind it in Ξάνθου: the ring here is the tall one, the low one is made of boxes on its frames.
// The positions of the photos are out by up to seven metres in Ξάνθου, so the shops there are fitted to the length of the map's walls.
import { BIG, CLOTHES, DOOR, OFFICE, SHOP, SMALL, ground, says } from './draw.js';

const AT = [610, -311];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const long = (r, i) => { const a = r[i], b = r[(i + 1) % r.length]; return Math.hypot(a[0] - b[0], a[1] - b[1]); };
const strokes = (g, x, y, w, h, col) => { (g.strokeStyle = col), (g.lineWidth = Math.max(1.5, h * 0.14)), g.beginPath(); for (let k = 0; k < 7; k++) g.moveTo(x + (w * k) / 7, y + h * (k % 2)), g.lineTo(x + (w * (k + 0.6)) / 7, y + h * ((k + 1) % 2)); g.stroke(); };
/** A window with a frame: leaves side by side, and how far the shutter is down. */
const win = (frame, glass, n, shut = 0) => (g, w, h) => {
  ground(g, w, h, frame); const e = w * 0.07;
  for (let k = 0; k < n; k++) { const x = e + (k * (w - e)) / n, b = (w - e) / n - e; const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, glass), f.addColorStop(1, '#20262a'), (g.fillStyle = f), g.fillRect(x, e, b, h - 2 * e), (g.fillStyle = frame), g.fillRect(x, h * 0.3, b, e * 0.6); }
  if (shut) { (g.fillStyle = '#b9b4a8'), g.fillRect(e, e, w - 2 * e, h * shut); (g.fillStyle = '#948f84'); for (let y = e; y < h * shut; y += 6) g.fillRect(e, y, w - 2 * e, 1.5); }
};
// Boards take the full sun even where the wall behind lies in shade: dark things are painted darker than in the photos.
const tall = (g, w, h) => { ground(g, w, h, '#23211f'); (g.fillStyle = '#0c0f10'), g.fillRect(w * 0.12, h * 0.05, w * 0.76, h * 0.9); (g.strokeStyle = '#5f4c22'), (g.lineWidth = 2), g.strokeRect(w * 0.2, h * 0.1, w * 0.6, h * 0.8); (g.fillStyle = '#23211f'), g.fillRect(w * 0.47, 0, w * 0.06, h), g.fillRect(0, h * 0.3, w, h * 0.025); };
const lit = (seed) => (g, w, h) => { // a shop window in steel, warm inside
  ground(g, w, h, '#b9b6ae'); const r = dice(seed), f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#2c2620'), f.addColorStop(1, '#6e5431'), (g.fillStyle = f), g.fillRect(6, 6, w - 12, h - 12);
  for (let k = 0; k < 4; k++) (g.fillStyle = '#ffe3a0'), g.fillRect(w * (0.12 + 0.2 * k), h * (0.12 + 0.05 * (k % 2)), w * 0.13, 3);
  for (let k = 0; k < 16; k++) (g.fillStyle = ['#d8cbb4', '#7c3b32', '#36485a', '#b98d4b', '#1f1d1d'][k % 5]), g.fillRect(w * (0.08 + 0.78 * r()), h * (0.42 + 0.2 * r()), w * 0.07, h * 0.28);
  (g.fillStyle = '#8f8c85'), g.fillRect(w * 0.5, 0, 3, h);
};
const teo = (g, w, h) => { ground(g, w, h, '#3b3f47'), says(g, 'TEO', w / 2, h * 0.47, w * 0.7, 'plain', h * 0.3, '#e9e9e6', 500), strokes(g, w * 0.28, h * 0.7, w * 0.44, h * 0.05, '#aeb0b2'); };
const garland = (g, w, h) => { ground(g, w, h, '#4d5245'); const r = dice(7); for (let k = 0; k < 420; k++) (g.fillStyle = ['#b48bb0', '#d9c6d6', '#5c6d4b', '#8a5f8c', '#39432f'][k % 5]), g.fillRect(w * r(), h * r(), 5, 5); };
const mark = (g, w, h) => { ground(g, w, h, '#17181a'); (g.strokeStyle = '#eceae6'), (g.lineWidth = w * 0.11), g.beginPath(), g.moveTo(w * 0.2, h * 0.55), g.lineTo(w * 0.36, h * 0.25), g.lineTo(w * 0.5, h * 0.5), g.lineTo(w * 0.66, h * 0.25), g.lineTo(w * 0.8, h * 0.55), g.stroke(), strokes(g, w * 0.4, h * 0.68, w * 0.35, h * 0.08, '#c9c7c2'); };
const pole = (g, w, h) => { ground(g, w, h, '#17181a'); (g.strokeStyle = '#e8c02c'), (g.lineWidth = w * 0.32); for (let y = -h; y < h * 2; y += w * 0.8) g.beginPath(), g.moveTo(0, y + w), g.lineTo(w, y), g.stroke(); };
const milk = (g, w, h) => { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#9cc9c3'), f.addColorStop(1, '#6fa39f'), (g.fillStyle = f), g.fillRect(0, 0, w, h); };
const room = (g, w, h) => { ground(g, w, h, '#cfdcdc'); (g.fillStyle = '#25272b'), g.fillRect(0, 0, w * 0.46, h); says(g, 'Room', w * 0.23, h * 0.54, w * 0.36, 'plain', h * 0.5, '#f1f1ef', 500), says(g, 'Service', w * 0.71, h * 0.5, w * 0.46, 'plain', h * 0.5, '#4d5a60', 400); };
const pro = (g, w, h) => { ground(g, w, h, '#1b191a'), says(g, 'procare', w * 0.5, h * 0.42, w * 0.9, 'plain', h * 0.6, '#a9a7a4', 500), strokes(g, w * 0.4, h * 0.82, w * 0.5, h * 0.08, '#8b8987'); };
const notice = (g, w, h) => { ground(g, w, h, '#dfe9ea'); (g.fillStyle = '#7f979c'); for (let y = 0.1; y < 0.9; y += 0.06) g.fillRect(w * 0.2, h * y, w * (0.4 + 0.2 * ((y * 50) % 2 > 1)), 2); };
const vass = (g, w, h) => { ground(g, w, h, '#060505'), says(g, 'Vassilia', w / 2, h * 0.52, w * 0.62, 'brush', h * 0.42, '#d9c3a4', 400); };
const mesh = (g, w, h) => { ground(g, w, h, '#a39c90'); (g.strokeStyle = '#5d574f'), (g.lineWidth = 2); for (let r = 4; r < w; r += 6) g.beginPath(), g.arc(w * 0.62, h * 0.4, r, 0, 7), g.stroke(); };
const grille = (g, w, h) => { ground(g, w, h, '#141517'); (g.strokeStyle = '#3f4246'), (g.lineWidth = 1), g.beginPath(); for (let y = 2; y < h; y += 5) g.moveTo(0, y), g.lineTo(w, y); for (let x = 3; x < w; x += 9) g.moveTo(x, 0), g.lineTo(x, h); g.stroke(); };

const rTeo = [[23.6, 15.5, 0], [9.7, 18.8, 2], [8.5, 15.6, 2], [4, 15.7, 0], [-2.7, 6.8, 1], [0.4, 2.9, 1], [21.9, 8.7, 1]];
const up4 = [0, 1, 2, 3].map((k) => 4.5 + 3.05 * k);
const corner = {
  name: 'xanthou-speysippou teo', at: AT, seed: 20096, levels: 5, gf: 4.5, fh: 3.05, back: 0, first: 1, paint: 0xb3a48f, slab: [0.24, 0xb9b0a2], worn: 0.35, flats: { rail: 'bars', iron: 0xb4b0a6, cloth: false },
  ring: rTeo, frames: { W: { wall: 4 }, N: { wall: 5 }, E: { wall: 6 } },
  storeys: { 4: [[3.6, 'flats'], [long(rTeo, 4), 'blind']], 5: [[11.9, 'flats'], [15.6, 'blind'], [long(rTeo, 5), 'flats']], 6: [[1.6, 'blind'], [long(rTeo, 6), 'flats']] },
  plain: [['N', 0, 11.3, -0.8, 4.5, 0, 0xa99e8d], ['N', 11.3, null, -0.8, 4.5, 0, 0x8d8375], ['E', 0, null, -0.8, 4.5, 0, 0xb4b4b6], ['W', 0, null, -0.8, 4.5, 0, 0xa1978a]],
  panes: [['N', 12, 14.7, 0, 3, 0.05, DOOR], ['N', 17.1, 21.4, 0.1, 3.2, 0.05, BIG, SMALL, 2], ['W', 0.5, 2, 1.25, 3.3, 0.05, SHOP, CLOTHES], ['W', 2.2, 3.8, 1.25, 3.3, 0.05, SHOP, CLOTHES], ['E', 0.6, 3.6, -0.1, 2.25, 0.05, BIG, CLOTHES, 2], ['E', 4.3, 6.8, -0.1, 2.25, 0.05, BIG, CLOTHES, 2]],
  boxes: [
    ['N', 0, 11.2, -0.8, 1.2, 0, 0.05, 0x514e4f], ['N', 11.2, 11.7, -0.8, 4.2, 0, 0.2, 0xb5ab9b], ['N', 15.1, 15.6, -0.8, 4.2, 0, 0.2, 0xb5ab9b], ['N', 11.7, 15.1, 3.3, 4.2, 0, 0.12, 0x7d7468],
    ['N', 16.8, 21.7, 3.2, 4.1, 0, 0.1, 0x1b1b1d], ['N', 21.75, 22.3, -0.8, 4.3, 0, 0.12, 0xbab4aa], ['W', 0, 0.45, -0.8, 4.3, 0, 0.12, 0xbab4aa],
    ['W', 0.45, 3.9, 3.3, 3.7, 0, 0.1, 0x1b1b1d], ['W', 4.05, 4.25, -0.8, 16.6, 0, 0.18, 0xa69a86], ['W', 4.6, 4.75, -0.8, 16.6, 0, 0.14, 0x9d917e],
    ['E', 0, 0.6, -0.8, 2.3, 0, 0.08, 0x575c72], ['E', 3.6, 4.3, -0.8, 2.3, 0, 0.08, 0x575c72], ['N', 0, 0.9, -0.8, 2.3, 0, 0.09, 0x575c72],
    ['N', 0, 22.3, 16.7, 16.95, 0, 1.2, 0xb9b0a2], ['E', 1.6, 6.9, 16.71, 16.94, 0, 1.1, 0xb9b0a2], ['W', 0, 3.6, 16.71, 16.94, 0, 1, 0xb9b0a2],
  ],
  boards: [
    ...[1.6, 5.2, 8.7].map((u) => ['N', u, u + 2, 2.05, 4.05, 0.07, 'lit', 0.3]), ['N', 5.4, 7, 0.55, 1.15, 0.08, 'lit', 0.45], ['N', 1.7, 3.4, 0.55, 1.15, 0.08, 'lit', 0.45], ['N', 7.55, 8.4, 2.5, 3.35, 0.12, 'teo', 0.1],
    ['E', 2.3, 4.1, 2.75, 4.3, 0.07, 'lit', 0.3], ['E', 5.4, 6.8, 2.75, 4.3, 0.07, 'lit', 0.3], ['E', 4.4, 5.15, 3.1, 3.85, 0.12, 'teo', 0.1], ['E', 0.3, 6.9, 2.28, 2.62, 0.16, 'garland'], ['N', 0, 3.6, 1.5, 1.8, 0.16, 'garland'],
    ['N', 16.3, 16.6, 2, 3.1, 0.15, 'pole', 0.3], ['N', 21.75, 22.28, 2.3, 2.9, 0.15, 'mark', 0.2], ['W', 0.02, 0.44, 2.3, 2.8, 0.15, 'mark', 0.2], ['W', 0.6, 1.7, 0.15, 1.05, 0.05, 'milk'], ['W', 2.1, 3.8, 0, 1.05, 0.05, 'milk'],
    ...up4.map((y) => ['N', 13, 14.5, y + 1, y + 2.5, 0.05, 'shutter']),
  ],
  pictures: { lit: [190, 190, lit(11)], teo: [100, 100, teo], garland: [500, 32, garland], pole: [36, 130, pole], mark: [70, 80, mark], milk: [32, 32, milk], shutter: [100, 100, win('#d8d4ca', '#49545a', 2, 0.6)] },
  rails: [['W', 1.2, 4.2, -0.1, 0.95, 1.1, 'bars', 0x222325]],
  street: [['mulberry', 'N', 3.4, 1.8, 1], ['mulberry', 'N', 10.9, 1.7, 1], ['mulberry', 'N', 18.3, 1.7, 1.1], ['cabinet', 'N', 4.4, 0.6], ['orange', 'W', 7.5, 0.6, 0.8], ['orange', 'W', 11.5, 0.6, 0.8]],
  glows: [['N', 19, 1.2, 3, 2.4, 1.8, 1], ['E', 3.6, 1.2, 3, 2.4, 1.6, 1.2]],
};

const rRoom = [[-18.2, 10.2, 0], [-15.97, 2.35, 1], [-7.7, 4.7, 1], [-11.2, 10.17, 2]];
const WALL = 0xd9c5a9, PALE = 0xd0ccca, INK = 0x1c1a1b;
const service = {
  name: 'xanthou-speysippou room', at: AT, seed: 26812, levels: 5, gf: 4, fh: 3.1, back: 1, first: 1, paint: WALL, slab: [0.2, 0xd5cbb9], worn: 0.15,
  ring: rRoom, frames: { N: { wall: 1 }, X: { wall: 2 }, L: { wall: 2, from: [-2.77, 0], to: [0, 0] }, V: { wall: 2, from: [-11.8, -0.7], to: [-2.77, 0] } },
  storeys: { 1: [[long(rRoom, 1), 'blind']], 2: [[long(rRoom, 2), 'blind']], 3: [[long(rRoom, 3), 'blind']] },
  plain: [['N', 0, null, -0.8, 4, 0, PALE], ['X', 0, null, -0.8, 4, 0, 0xb08f60]],
  panes: [['N', 1.9, 3.3, 0.2, 2.9, 0.05, SHOP, SMALL], ['N', 4.2, 7.7, 0, 2.95, 0.05, BIG, SMALL, 2], ['X', 4.5, 6.2, 0.6, 2.9, 0.05, SHOP, SMALL],
    ['V', 5.9, 8.9, 0.5, 3.1, 0.05, BIG, CLOTHES, 2], ['L', 1.3, 2.6, 0, 3, 0.05, SHOP, CLOTHES], ['V', 3.4, 5.4, 0.9, 3, 0.05, BIG, OFFICE]],
  boxes: [
    ['V', 0, 9.06, -0.8, 7.2, -7, 0, 0xd6bd95], ['L', 0, 2.77, -0.8, 7.18, -7, 0, 0xd6bd95],
    ['V', 5.6, 9.06, 3.1, 4.1, 0, 0.12, INK], ['L', 0, 2.77, 3.1, 4.1, 0, 0.12, INK], ['V', 5.6, 5.9, -0.8, 3.1, 0, 0.1, INK], ['V', 5.9, 9, -0.8, 0.5, 0, 0.1, INK], ['L', 0, 1.2, -0.8, 3.1, 0, 0.1, INK], ['L', 2.6, 2.77, -0.8, 3.1, 0, 0.1, INK],
    ['V', 0, 0.4, -0.8, 3.7, 0, 0.14, 0x2455a8], ['V', 2.6, 3.1, -0.8, 3.7, 0, 0.14, 0x2455a8], ['V', 0.4, 2.6, 3, 3.7, 0, 0.14, 0x2455a8], ['V', 3.1, 5.6, -0.8, 0.6, 0, 0.1, 0xd9d5cb],
    ['V', 0, 9.06, 4.15, 4.4, 0, 0.9, 0xd9c39e], ['L', 0, 2.77, 4.16, 4.39, 0, 0.9, 0xd9c39e],
    ['N', 0, 8.6, 3.95, 4.1, 0, 0.18, 0xdcd8d0], ['N', 8.3, 8.45, 4.1, 13.2, 0, 0.14, 0xd8d2c6], ...[0.1, 0.75, 1.4, 2.05, 2.7, 3.35].map((y) => ['X', 0, 4.2, y, y + 0.03, 0, 0.025, 0x7d6545]), ['X', 4.2, 4.5, -0.8, 3.95, 0, 0.12, 0xdedbd7], ['X', 4.5, 6.4, 2.9, 3.95, 0, 0.12, 0xdedbd7], ['X', 2.4, 3.3, 3.3, 3.9, 0.05, 0.4, 0xdcdcd8],
    ['X', 0.6, 2.8, 7.1, 13.2, 0, 0.7, 0xd9c5a9],
  ],
  rails: [...[4, 7.1, 10.2].map((y) => ['N', 0.4, 2.5, y + 0.35, 0.95, 0.14, 'bars', 0xe6e4de]), ['V', 0, 6.4, 4.4, 0.9, 0.86, 'bars', 0xcfc3ac], ['V', 0, 9, 7.2, 0.9, -0.2, 'bars', 0xcfc3ac]],
  boards: [
    ['N', 4.2, 6.9, 3.05, 3.65, 0.1, 'room', 0.25], ['N', 4.35, 4.5, 0.5, 2.3, 0.1, 'tube', 0.9], ...[4, 7.1, 10.2].map((y) => ['N', 0.4, 2.5, y + 0.4, y + 2.5, 0.05, 'wide', 0.02]),
    ...[7.1, 10.2].map((y) => ['X', 0.9, 2.5, y + 0.8, y + 2.3, 0.75, 'wide', 0.02]), ...[4, 7.1, 10.2].map((y) => ['X', 4.4, 5.8, y + 0.8, y + 2.3, 0.05, 'wide', 0.02]),
    ['L', 0, 2.77, 3.1, 4.1, 0.14, 'vass'], ['V', 5.6, 9.06, 3.1, 4.1, 0.14, 'black'], ['V', 6.9, 9.0, 4.45, 6.6, 0.88, 'mesh'], ['L', 0.03, 2.7, 4.45, 6.6, 0.88, 'mesh'], ['V', 0.4, 2.6, -0.8, 3, 0.06, 'grille'], ['V', 0.7, 2.3, 3.15, 3.55, 0.18, 'blue'], ['V', 1, 2.6, 4.6, 6.7, 0.05, 'wide', 0.02], ['V', 4, 5.6, 4.6, 6.7, 0.05, 'wide', 0.02],
  ],
  pictures: { room: [330, 74, room], tube: [16, 64, (g, w, h) => ground(g, w, h, '#ffe9b0')], wide: [130, 130, win('#dcdad4', '#5d6a70', 2, 0.35)], vass: [305, 110, vass], black: [16, 16, (g, w, h) => ground(g, w, h, '#060505')], mesh: [200, 200, mesh], grille: [150, 230, grille], blue: [120, 30, (g, w, h) => { ground(g, w, h, '#dad9d6'), strokes(g, w * 0.15, h * 0.3, w * 0.7, h * 0.4, '#3d4048'); }] },
  street: [['orange', 'N', 2.6, 2, 1], ['orange', 'X', -2.2, 0.6, 0.75], ['orange', 'X', 2, 0.6, 0.75]],
  glows: [['N', 6, 1.2, 3, 2.4, 1.8, 1], ['L', 1.8, 1.2, 2, 1.4, 1.8, 0.5]],
};

const rPro = [[-25.2, -0.9, 1], [-15.97, 2.35, 0], [-18.2, 10.2, 2], [-28.2, 12, 2], [-32.8, 8, 2]];
const procare = {
  name: 'xanthou-speysippou procare', at: AT, seed: 26813, levels: 6, gf: 4, fh: 3.1, back: 1, first: 1, paint: 0xd8c7a6, slab: [0.24, 0xd2cec6], flats: { rail: 'bars', iron: 0xe4e4e0, cloth: false },
  ring: rPro, frames: { N: { wall: 0 } }, storeys: { 0: [[0.4, 'blind'], [long(rPro, 0), 'flats']] },
  plain: [['N', 0, 2.1, -0.8, 4, 0, PALE], ['N', 2.1, null, -0.8, 4, 0, INK]],
  panes: [['N', 0.2, 1.6, 0.1, 2.9, 0.05, SHOP, SMALL], ['N', 2.3, 3.4, 0.4, 2.9, 0.05, SHOP, OFFICE], ['N', 4.3, 6.7, 0, 2.9, 0.05, BIG, OFFICE, 2], ['N', 6.9, 9.5, 0.6, 2.9, 0.05, BIG, OFFICE, 2]],
  boxes: [['N', 2.1, 9.75, 3, 3.75, 0, 0.35, 0x201d1e], ['N', 6.8, 9.6, -0.8, 0.55, 0, 0.08, 0x77787a]],
  hedges: [['N', 0.8, 9, 5, 0.45]],
  boards: [['N', 6.6, 8.6, 3.05, 3.7, 0.39, 'pro', 0.3], ['N', 3.5, 4.15, 0.4, 2.7, 0.1, 'notice', 0.35]],
  pictures: { pro: [230, 75, pro], notice: [70, 240, notice] },
};

const rGrey = [[13.5, -0.2, 1], [-7.6, -6.5, 1], [-10.2, -9.9, 1], [-10.2, -11.6, 1], [-5.6, -21.2, 1], [-4.2, -22.3, 1], [8.1, -25.2, 2]];
const GREY = 0x92918d, SAGE = 0x97a593, RED = 0xa4574a, CREAM = 0xd9cfc0, FOOT = 0x85858b;
const all = [['S', 0], ['C', 1], ['D', 2], ['T', 3], ['U', 4], ['V', 5]];
const floor = [4.2, 7.15, 10.1];
const w1 = (f, u, o, rows = floor) => rows.map((y) => [f, u, u + 1.15, y + 0.65, y + (y > 10 ? 2 : 2.4), o, 'white', 0.02]);
const SOUTH = [2.2, 4.2, 6.6, 10.4, 12.5, 15.2, 18.3];
const grey = {
  name: 'xanthou-speysippou grey', at: AT, seed: 17743, levels: 4, gf: 4.2, fh: 2.95, back: 0, first: 1, paint: SAGE, slab: [0.2, CREAM], worn: 0.2,
  ring: rGrey, frames: Object.fromEntries(all.map(([f, wall]) => [f, { wall }])), storeys: Object.fromEntries(all.map(([, i]) => [i, [[long(rGrey, i), 'blind']]])),
  plain: [...all.map(([f]) => [f, 0, null, -0.8, 4.2, 0, 0xd2cfcc]), ...all.map(([f]) => [f, 0, null, 10.1, 12.4, 0.02, RED])],
  boxes: [
    ...all.map(([f, i], k) => [f, 0, long(rGrey, i), -0.8, 1.2 - 0.01 * (k % 2), 0, 0.06, FOOT]), ...all.map(([f, i], k) => [f, 0, long(rGrey, i), 4.05 + 0.01 * (k % 2), 4.25, 0, 0.14, 0xdcd9d4]),
    ...all.map(([f, i], k) => [f, 0, long(rGrey, i), 12.4 + 0.01 * (k % 2), 13.1 - 0.01 * (k % 2), 0, 0.75, CREAM]),
    ...SOUTH.flatMap((u) => [['S', u, u + 0.85, 1.45, 3.55, 0, 0.09, 0x3c3937], ['S', u, u + 0.85, 0.05, 1.05, 0, 0.11, 0x3c3937]]),
    ['S', 7.7, 8.25, -0.8, 3.3, 0, 0.2, 0xbdb8ae], ['S', 9.45, 10, -0.8, 3.3, 0, 0.2, 0xbdb8ae], ['S', 8.25, 9.45, 2.6, 3.3, 0, 0.2, 0xbdb8ae], ['S', 7.55, 10.15, 3.3, 3.48, 0, 0.32, 0xc9c4ba],
    ['S', 5.2, 10.9, 4.26, 10.1, 0, 0.45, GREY], ['T', 0, 6, 4.26, 10.1, 0, 0.45, GREY], ['C', 0.1, 4.2, 4.26, 4.4, 0, 0.95, 0xcfccc6],
  ],
  // Real glass on the south front: the low sun along Σπευσίππου bleaches every painted window there.
  panes: [...SOUTH.flatMap((u) => [['S', u + 0.08, u + 0.77, 1.53, 3.47, 0.12, SHOP, OFFICE], ['S', u + 0.08, u + 0.77, 0.12, 0.98, 0.14, SHOP, OFFICE]]), ['S', 8.25, 9.45, 0, 2.6, 0.09, DOOR]],
  rounds: [7.15, 10.1].map((y) => ['C', 1.7, -0.9, 2.5, y - 0.15, y + 0.85, 0xb4b9ae, -90, 90]),
  rails: [['C', 0.1, 4.2, 4.4, 0.95, 0.9, 'ornate', 0x2c2d2f]],
  boards: [
    ...[0.7, 5, 7.6].map((u) => ['T', u, u + 1.05, 0.95, 3.6, 0.09, 'tall', 0.06]), ['C', 1.5, 2.6, 1, 3.6, 0.09, 'tall', 0.06], ...[2, 5.5, 9].map((u) => ['V', u, u + 1.05, 1.3, 3.5, 0.09, 'tall', 0.06]),
    ...[2.6, 12.2, 15.6, 18.6].flatMap((u) => w1('S', u, 0.06)), ...[6.2, 8.7].flatMap((u) => [...w1('S', u, 0.5, [4.2, 7.15]), ...w1('S', u, 0.06, [10.1])]),
    ...[1, 3.9].flatMap((u) => [...w1('T', u, 0.5, [4.2, 7.15]), ...w1('T', u, 0.06, [10.1])]), ...w1('T', 8.6, 0.06), ...w1('C', 1.5, 0.06), ...[2, 5.5, 9].flatMap((u) => w1('V', u, 0.06)),
  ],
  pictures: { white: [110, 170, win('#ece9e2', '#7b8c94', 2)], tall: [90, 210, tall] },
  street: [['mulberry', 'S', 2.6, 2.1, 0.9], ['mulberry', 'S', 5.9, 2.1, 0.9], ['mulberry', 'S', 11.6, 2.1, 0.9], ['mulberry', 'S', 14.6, 2.1, 0.9], ['orange', 'T', -1, 2.3, 1.1], ['orange', 'T', 3.1, 2.3, 1.1], ['orange', 'T', 6.8, 2.3, 0.5], ['orange', 'T', 10.5, 2.3, 1.1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '20_25': { 20096: corner, 26812: service, 26813: procare, 17743: grey } };
