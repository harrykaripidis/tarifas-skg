// Old brown house beside the little square in Ζωγράφου. Measured on Mapillary 1157380465500883, 1173108143929340 and 803487371919905 (all July 2024, at night, so colours are brightened guesses).
// The map lets the house run 8 m further north; two of the photos put trees there and its corner behind them, so the ring is cut back to that corner.
import { ground } from './draw.js';

const AT = [3209, -154];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

function stall(g, w, h) {
  ground(g, w, h, '#2b2723'); const r = dice(7), m = w / 6.3;
  (g.fillStyle = '#b9b6ac'), g.fillRect(0, 0, 3.4 * m, h * 0.2), (g.fillStyle = '#8d8a80'), g.fillRect(0, h * 0.17, 3.4 * m, 4);
  for (let row = 0; row < 3; row++) {
    const y = h * (0.36 + 0.17 * row);
    for (let k = 0; k < 40; k++) (g.fillStyle = ['#4d6a35', '#6f7f3a', '#3c5530', '#8a4a2c'][(k * 7 + row) % 4]), g.beginPath(), g.arc(3.2 * m * r() + 6, y - 6 * r(), 7, 0, 7), g.fill();
    (g.fillStyle = '#b5893f'), g.fillRect(0, y, 3.3 * m, h * 0.045);
  }
  (g.fillStyle = '#b98a45'), g.fillRect(0, h * 0.8, 3.3 * m, h * 0.2);
  for (let k = 0; k < 6; k++) (g.fillStyle = '#c9ccca'), g.fillRect(3.4 * m, h * (0.2 + 0.12 * k), 1.1 * m, h * 0.075);
  (g.fillStyle = '#c7a93a'), g.beginPath(), g.ellipse(5.4 * m, h * 0.3, 0.55 * m, h * 0.06, 0.1, 0, 7), g.fill();
  (g.fillStyle = '#56603f'), g.fillRect(4.7 * m, h * 0.42, 1.4 * m, h * 0.2), (g.fillStyle = '#a9aaa2'), g.fillRect(4.6 * m, h * 0.66, 1.6 * m, h * 0.34);
}
/** The front edge of the awning: a row of dark rings on pale cloth. */
const rings = (g, w, h) => { ground(g, w, h, '#b7ae9f'); (g.strokeStyle = '#4a4038'), (g.lineWidth = h * 0.13); for (let x = h; x < w - h * 0.6; x += h * 1.5) g.beginPath(), g.ellipse(x, h / 2, h * 0.55, h * 0.3, 0, 0, 7), g.stroke(); };
const scrawl = (g, w, h) => {
  ground(g, w, h, '#6f5f51'); const r = dice(23); g.lineCap = g.lineJoin = 'round';
  for (const [col, wide] of [['#2d2a29', 0.2], ['#b9b5ac', 0.1]]) {
    const q = dice(5); (g.strokeStyle = col), (g.lineWidth = h * wide);
    for (let k = 0; k < 9; k++) { const x = w * (0.05 + 0.1 * k), y = h * (0.62 - 0.02 * k); g.beginPath(), g.moveTo(x, y + h * (0.3 * q() - 0.2)); for (let n = 0; n < 4; n++) g.lineTo(x + h * 0.42 * q(), y + h * (0.6 * q() - 0.32)); g.stroke(); }
  }
  (g.lineWidth = 2), (g.strokeStyle = '#3b3633'); for (let k = 0; k < 8; k++) { const x = w * r(), y = h * (0.1 + 0.2 * r()); g.beginPath(), g.moveTo(x, y), g.quadraticCurveTo(x + 20, y - 14, x + 26, y + 12), g.stroke(); }
};
/** Old wooden window, its blind partly down. They are dark in all the photos, so nothing shines in them. */
const pane = (blind) => (g, w, h) => { ground(g, w, h, '#cfc8ba'), (g.fillStyle = '#23262a'), g.fillRect(w * 0.07, h * 0.06, w * 0.86, h * 0.88), (g.fillStyle = '#8b8071'), g.fillRect(w * 0.07, h * 0.06, w * 0.86, h * blind); (g.fillStyle = '#6d6457'); for (let y = h * 0.1; y < h * blind; y += 7) g.fillRect(w * 0.07, y, w * 0.86, 2); (g.fillStyle = '#b9b1a2'), g.fillRect(w * 0.48, h * (0.06 + blind), w * 0.04, h * (0.88 - blind)); };
const hatch = (g, w, h) => { ground(g, w, h, '#8a7566'), (g.fillStyle = '#6d4a3c'), g.fillRect(6, 6, w - 12, h - 12), (g.fillStyle = '#9c8c7f'); for (let x = 14; x < w - 8; x += 12) g.fillRect(x, 6, 3, h - 12); };

const BROWN = 0xb39c84, DARK = 0x8a7867, PALE = 0xb5a794, FRAME = 0xc9c4b8;
const GF = 5.6, FH = 2.95, floors = [0, 1, 2, 3].map((k) => GF + FH * k);
const framed = (f, a, z, lo, hi) => [[f, a - 0.12, z + 0.12, hi, hi + 0.12, 0, 0.07, FRAME], [f, a - 0.12, z + 0.12, lo - 0.12, lo, 0, 0.09, FRAME], [f, a - 0.12, a, lo, hi, 0, 0.07, FRAME], [f, z, z + 0.12, lo, hi, 0, 0.07, FRAME]];
const brown = {
  name: 'zografou-h6 brown', at: AT, seed: 5657, levels: 5, gf: GF, fh: FH, back: 0, first: 1, paint: BROWN, slab: [0.2, PALE], worn: 0.45,
  flats: { rail: 'bars', iron: 0x4a4541, cloth: 0x8f8a80, stripes: false },
  ring: [[-16.25, 5.1, 1], [-7.2, -2.5, 1], [12.9, 3.4, 0], [8, 13.7, 2], [6.9, 15.5, 0], [-1.5, 22.6, 1]],
  frames: { G: { wall: 0 }, B: { wall: 1 }, F: { wall: 5 } },
  storeys: { 0: [[11.81, 'blind']], 5: [[6.3, 'blind'], [13.5, 'flats'], [16.9, 'blind'], [22, 'flats'], [22.88, 'blind']] },
  plain: [['F', 0, 6.8, -0.8, GF, 0, BROWN, 0.45], ['F', 6.8, null, -0.8, GF, 0, DARK, 0.5], ['G', 0, null, -0.8, GF, 0, BROWN, 0.5], ['B', 0, null, -0.8, GF, 0, BROWN, 0.5]],
  boxes: [
    ...framed('F', 17.7, 18.8, 2.7, 4.3), ...framed('F', 20.2, 21.4, 2.8, 4.3), ...framed('F', 8.2, 9.3, 2.5, 4.7),
    ['F', 1.1, 1.45, 3.2, 17.4, 0, 0.22, PALE], ['F', 2, 2.25, 3.2, 17.4, 0, 0.12, BROWN], ['F', 22.1, 22.86, -0.8, 17.4, 0, 0.2, PALE],
    ['F', 6.4, 6.8, -0.8, 3, 0, 0.35, 0xc4bdae], ['F', 19.3, 19.95, 2.9, 3.5, 0, 0.32, 0xc9c7c0], ['F', 0, 22.88, 17.4, 17.65, -0.1, 0.4, PALE], ['G', 0, 11.81, 17.4, 17.65, -0.1, 0.2, PALE],
  ],
  rails: floors.map((y) => ['F', 0.05, 1.05, y, 0.95, 0.12, 'bars', 0x4a4541]),
  cloths: [['F', 0.1, 8.5, 3.3, 1.7, 0.45, 0xb7ae9f], ['F', 6.6, 13.3, floors[1] + 2.7, 1.5, 1.3, 0x99948a], ['F', 17.2, 21.8, floors[1] + 2.7, 1.5, 1.2, 0x8b867d]],
  boards: [
    ...floors.flatMap((y, k) => [['F', 3.1, 4.7, y + 0.95, y + 2.3, 0.05, k % 2 ? 'zh6 half' : 'zh6 open'], ['F', 14.5, 16.1, y + 0.95, y + 2.3, 0.05, k % 2 ? 'zh6 open' : 'zh6 half'], ['F', 0.15, 1, y + 0.05, y + 2.3, 0.05, 'zh6 door'], ['G', 7.6, 8.9, y + 0.95, y + 2.3, 0.05, 'zh6 half']]),
    ['F', 3.1, 4.5, 3.7, 4.95, 0.05, 'zh6 half'], ['F', 8.2, 9.3, 2.5, 4.7, 0.05, 'zh6 door'], ['F', 17.7, 18.8, 2.7, 4.3, 0.05, 'zh6 open'], ['F', 20.2, 21.4, 2.8, 4.3, 0.05, 'zh6 shut'],
    ['F', 0.05, 6.35, 0, 2.75, 0.06, 'zh6 stall', 0.12], ['F', 0.1, 8.5, 2.5, 2.85, 1.74, 'zh6 rings'], ['F', 12.6, 18.9, 0.7, 2.2, 0.05, 'zh6 scrawl'], ['F', 19.4, 21.9, 0.2, 1.5, 0.05, 'zh6 hatch']],
  pictures: { 'zh6 open': [130, 120, pane(0.12)], 'zh6 half': [130, 120, pane(0.45)], 'zh6 shut': [120, 150, pane(0.86)], 'zh6 door': [90, 200, pane(0.4)], 'zh6 stall': [630, 275, stall], 'zh6 rings': [700, 30, rings], 'zh6 scrawl': [630, 150, scrawl], 'zh6 hatch': [220, 115, hatch] },
  street: [['orange', 'F', -5.5, 2.6, 1.1], ['orange', 'F', -2.6, 2.4, 1.1], ['orange', 'F', 0.2, 2.8, 1.1], ['orange', 'F', 3.4, 2.8, 1.1], ['orange', 'F', 9, 2.8, 1.1], ['orange', 'F', 12, 2.8, 1], ['orange', 'F', 15.6, 2.8, 1.2], ['orange', 'F', 22.6, 2.8, 1], ['thicket', 'F', -4, 0.2, 1]],
};

export const PORTRAITS = { '30_26': { 5657: brown } };
