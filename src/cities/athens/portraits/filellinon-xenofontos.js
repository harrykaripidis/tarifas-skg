// Φιλελλήνων with Ξενοφώντος. Measured on Mapillary 1223335713049852, 1377109847404875, 1417104763103381, 1150747220557904, 848720951370543 and 1582316312950891 (December 2025), and on 849364853092262,
// 378337341071988, 1878690602316552, 5207649665964788, 742675283773565, 1057866341480671 (2022) for what trees and shutters hid later. See src/world/portrait.js for what the numbers are.
// The bank and the office house stand on pillars: their ground floors are frames of their own, in the line of the inner wall.
import { BIG, CAFE, DOOR, OFFICE, ground, plate, says } from './draw.js';

const AT = [-75, 144];
// The street trees keep their leaves in the December photos, and the mulberry of the game is bare by then: hence large orange trees in their place.
const row = (n, f) => Array.from({ length: n }, (_, k) => f(k));
const shutter = (col, dark) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 2; y < h; y += 7) g.fillRect(0, y, w, 2.5); };
const blossom = (g, x, y, r) => { (g.fillStyle = '#c8342f'); for (let k = 0; k < 5; k++) g.beginPath(), g.arc(x + r * Math.cos(k * 1.257), y + r * Math.sin(k * 1.257), r * 0.62, 0, 7), g.fill(); (g.fillStyle = '#5d1512'), g.beginPath(), g.arc(x, y, r * 0.3, 0, 7), g.fill(); };
const twigs = (g, w, h, x0, dir) => { (g.strokeStyle = '#b9b3ad'), (g.lineWidth = 3), g.beginPath(), g.moveTo(x0, h), g.quadraticCurveTo(x0 + dir * h * 0.2, h * 0.5, x0 + dir * h * 0.6, h * 0.1), g.stroke(); for (const [a, b, r] of [[0.1, 0.72, 9], [0.32, 0.5, 11], [0.55, 0.22, 8], [0.05, 0.3, 7], [0.5, 0.75, 6]]) blossom(g, x0 + dir * h * a, h * b, r); };

const STONE = 0xcfc3ae, GRANITE = 0x3b3937, BRICK = 0x9c3a26;
/** Curtain wall of the top storey: blue panes with pale joints. */
function sky(g, w, h) {
  const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#5f93c4'), f.addColorStop(0.5, '#3a6ea3'), f.addColorStop(1, '#6d9fc9'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = '#a9c0d2'); for (let k = 0; k <= 8; k++) g.fillRect((w * k) / 8 - 1, 0, 2, h); g.fillRect(0, h * 0.5, w, 2), g.fillRect(0, 0, w, 2);
}
const EF = 2.95, EG = 4.7;
const holes = (front, n, from, step, skip = () => false) => row(6, (s) => row(n, (k) => (skip(s, k) ? null : [front, from + step * k, from + step * k + 1.05, EG + EF * s + 1, EG + EF * s + 2.1, 0.04, BIG, OFFICE, 1, s + 1])).filter(Boolean)).flat();
const euro = {
  name: 'filellinon-xenofontos bank', at: AT, seed: 31587, levels: 8, gf: EG, fh: EF, back: 0, first: 9, paint: STONE, slab: [0.2, STONE],
  ring: [[-37.9, -4.9, 1], [-14.64, -1.39, 1], [-15.38, 3.56, 1], [-10.84, 4.25, 1], [-14.1, 26, 2], [-27.5, 24, 2], [-26.4, 16.4, 2], [-34.4, 15.2, 2], [-35, 19.3, 2], [-41.4, 18.3, 2]],
  frames: {
    N: { wall: 0 }, C: { wall: 1 }, K: { wall: 2 }, E: { wall: 3 }, P: { wall: 4 },
    A: { wall: 0, from: [0, -3.5], to: [23.5, -3.5] }, Aend: { wall: 0, from: [23.5, -3.5], to: [23.5, 0] },
    B: { wall: 3, from: [0, -3.5], to: [22, -3.5] }, Bleft: { wall: 3, from: [0, 0], to: [0, -3.5] }, Bright: { wall: 3, from: [22, -3.5], to: [22, 0] },
  },
  storeys: { 0: [[23.52, 'blind']], 1: [[5, 'blind']], 2: [[4.59, 'blind']], 3: [[21.99, 'blind']], 4: [[13.55, 'blind']] },
  plain: [['C', 0, 1.5, -0.8, EG, 0, GRANITE], ['K', 0, null, -0.8, EG, 0, GRANITE], ['P', 0, null, -0.8, EG, 0, 0xe2ddd0], ['A', 0, null, -0.8, EG, 0, 0x4a403a], ['Aend', 0, null, -0.8, EG, 0, GRANITE], ['B', 0, null, -0.8, EG, 0, 0x4b3f3b], ['Bleft', 0, null, -0.8, EG, 0, GRANITE], ['Bright', 0, null, -0.8, EG, 0, GRANITE]],
  panes: [
    ...holes('E', 10, 0.7, 2.13), ...holes('N', 11, 0.6, 2.1, (s, k) => s > 3 && k < 3), ...holes('C', 1, 3.2, 2), ...row(3, (s) => ['K', 1.5, 2.55, EG + EF * (s + 3) + 1, EG + EF * (s + 3) + 2.1, 0.04, BIG, OFFICE, 1, s + 4]),
    ['K', 1.2, 4.4, 0.1, 4.1, 0.05, BIG, OFFICE, 2], ['K', 1.2, 4.4, EG + 0.2, EG + 3 * EF - 0.2, 0.05, BIG, OFFICE, 3],
    ['A', 0.6, 5.6, 0.2, 3.5, 0.05, BIG, OFFICE, 3], ['A', 6.6, 11.4, 0.2, 3.5, 0.05, BIG, OFFICE, 3], ['A', 12.4, 17.2, 0.2, 3.5, 0.05, BIG, OFFICE, 3],
  ],
  boxes: [
    ...[0.05, 5.4, 10.7, 16, 20.95].map((u) => ['E', u, u + 1, -0.8, EG, -1, 0, GRANITE]), ...[[0, 0x7d5138], [5.7, GRANITE], [11.4, GRANITE], [17.1, GRANITE], [22.5, GRANITE]].map(([u, c]) => ['N', u, u + 0.98, -0.8, EG, -0.98, 0, c]),
    ['B', 0, 22, 3.75, 4.05, 0, 0.1, BRICK], ['A', 0, 23.5, 3.75, 4.05, 0, 0.1, BRICK], ['E', 0, 22, 4.35, EG, -0.4, -0.02, BRICK], ['N', 1, 23.5, 4.35, EG, -0.4, -0.02, BRICK], ['K', 0, 0.9, EG, EG + 3 * EF, 0, 0.08, GRANITE],
  ],
  floors: [['E', [[0, 0], [22, 0], [22, -3.5], [0, -3.5]], EG - 0.02, false, 0x8d4a3a], ['N', [[0, 0], [23.5, 0], [23.5, -3.5], [0, -3.5]], EG - 0.02, false, 0x6d4c3e]],
  boards: [
    ['E', 0, 11, EG + 6 * EF, EG + 7 * EF, 0.05, 'sky'], ['E', 11, 21.98, EG + 6 * EF, EG + 7 * EF, 0.05, 'sky'], ['N', 0, 11.8, EG + 6 * EF, EG + 7 * EF, 0.05, 'sky'], ['N', 11.8, 23.5, EG + 6 * EF, EG + 7 * EF, 0.05, 'sky'], ['N', 0, 6.3, EG + 4 * EF, EG + 6 * EF, 0.05, 'sky'],
    ['C', 0, 4.98, EG + 6 * EF, EG + 7 * EF, 0.05, 'sky'], ['K', 0, 4.58, EG + 6 * EF, EG + 7 * EF, 0.05, 'sky'],
    ['K', 1.2, 3.9, 4.15, 5.05, 0.3, 'eurobank', 0.7], ...[0.4, 5.9, 11.2, 16.6].map((u) => ['B', u + 0.6, u + 4.4, 0, 3.5, 0.06, 'shutter']),
  ],
  pictures: { sky: [300, 80, sky], shutter: [150, 140, shutter('#5a4d47', '#3b322e')], eurobank: [300, 100, (g, w, h) => { ground(g, w, h, '#1d1b1c'); (g.strokeStyle = '#d8392f'), (g.lineWidth = 6), g.beginPath(), g.arc(w * 0.13, h * 0.42, h * 0.14, 0.6, 5.6), g.stroke(); says(g, 'EUROBANK', w * 0.58, h * 0.43, w * 0.7, 'plain', h * 0.33, '#f1efec'); }] },
  street: [['clear', 'E', 7.4, 2.1, 1.5, 'tree'], ['orange', 'E', 7, 3.6, 2.08], ['orange', 'E', 15.4, 3.6, 2.24], ['kiosk', 'E', 24.3, 0.3, 2.8]],
  rails: [['E', 1, 20.5, -0.1, 0.95, 4.2, 'bars', 0x3d3a36]],
  glows: [['A', 9, 1.4, 5, 3, 2.4, 0.9], ['K', 2.6, 1.2, 3, 2.6, 2, 1]],
};

const PLASTER = 0xcfc0a0, IRON = 0x24382f, GREY = 0x77746f;
function ikuraLong(g, w, h) { // the letters are drawn like cut paper: the slab face comes nearest
  ground(g, w, h, '#26211f'), twigs(g, w, h, w * 0.01, 1), twigs(g, w, h, w * 0.99, -1);
  says(g, 'IKURA', w * 0.5, h * 0.42, w * 0.5, 'slab', h * 0.62, '#d23a30', 900), says(g, 'SUSHI · ASIAN KITCHEN', w * 0.5, h * 0.85, w * 0.5, 'plain', h * 0.15, '#d9d4cd');
}
function samurai(g, w, h) {
  ground(g, w, h, '#e9e6e1'), (g.fillStyle = '#1f2022'), g.fillRect(0, 0, w * 0.27, h), (g.fillStyle = 'rgba(200,210,215,.18)'), g.fillRect(w * 0.06, 0, w * 0.08, h);
  (g.fillStyle = '#c4231f'), g.beginPath(), g.arc(w * 0.56, h * 0.42, h * 0.31, 0, 7), g.fill();
  (g.fillStyle = '#1a1718'), g.beginPath(), g.arc(w * 0.57, h * 0.25, h * 0.07, 0, 7), g.fill(), g.beginPath(), g.moveTo(w * 0.5, h * 0.33), g.lineTo(w * 0.65, h * 0.33), g.lineTo(w * 0.74, h), g.lineTo(w * 0.4, h), g.fill();
  (g.strokeStyle = '#1a1718'), (g.lineWidth = 6), g.beginPath(), g.moveTo(w * 0.36, h * 0.6), g.lineTo(w * 0.5, h * 0.05), g.stroke();
  (g.strokeStyle = '#c4231f'), (g.lineWidth = 4); for (let k = 0; k < 3; k++) { const y = h * (0.2 + 0.24 * k), x = w * 0.9; g.beginPath(), g.moveTo(x - 11, y), g.lineTo(x + 11, y - 3), g.moveTo(x, y - 14), g.lineTo(x - 3, y + 18), g.moveTo(x - 11, y + 12), g.lineTo(x + 12, y + 16), g.stroke(); }
}
function kostas(g, w, h) {
  ground(g, w, h, '#8a857d'), (g.fillStyle = '#e4dfd3'), g.fillRect(0, 0, w, h * 0.27), says(g, 'ο', w * 0.13, h * 0.15, w * 0.1, 'plain', h * 0.12, '#1d1c1b'), says(g, 'ΚΩΣΤΑΣ', w * 0.56, h * 0.135, w * 0.76, 'plain', h * 0.2, '#1d1c1b', 800);
  (g.fillStyle = '#cbd0cd'), g.fillRect(w * 0.2, h * 0.33, w * 0.38, h * 0.62), (g.fillStyle = '#e9e4d8'), g.fillRect(w * 0.2, h * 0.33, w * 0.38, h * 0.11), says(g, 'ο ΚΩΣΤΑΣ', w * 0.39, h * 0.385, w * 0.33, 'plain', h * 0.07, '#2c2a28');
  (g.strokeStyle = '#8d8a84'), (g.lineWidth = 2); for (let k = 0; k < 7; k++) g.strokeRect(w * (0.23 + 0.045 * k), h * (0.55 + 0.04 * (k % 3)), 20, 26); (g.fillStyle = '#1b1a19'), g.fillRect(w * 0.62, h * 0.33, w * 0.2, h * 0.67);
}
function market(g, w, h) {
  ground(g, w, h, '#5e5a52'), (g.fillStyle = '#17707a'), g.fillRect(0, 0, w, h * 0.26), says(g, 'ins mini market', w * 0.47, h * 0.13, w * 0.8, 'plain', h * 0.14, '#e6f0ee');
  (g.fillStyle = '#2a4b4a'), g.fillRect(w * 0.03, h * 0.31, w * 0.68, h * 0.63), (g.fillStyle = 'rgba(190,220,215,.25)'); for (let k = 0; k < 5; k++) g.fillRect(w * (0.06 + 0.13 * k), h * 0.36, w * 0.09, h * 0.5);
  (g.fillStyle = '#1e8f8c'), g.fillRect(w * 0.74, h * 0.28, w * 0.24, h * 0.72), (g.fillStyle = '#ef8a1c'), g.fillRect(w * 0.76, h * 0.3, w * 0.2, h * 0.14), says(g, 'ATM', w * 0.86, h * 0.37, w * 0.17, 'plain', h * 0.09, '#fff4e2'), (g.fillStyle = '#10292b'), g.fillRect(w * 0.79, h * 0.5, w * 0.14, h * 0.16);
}
function moved(g, w, h) {
  ground(g, w, h, '#d9505a'), (g.fillStyle = '#a98350'), g.fillRect(w * 0.06, h * 0.17, w * 0.88, h * 0.8), (g.fillStyle = '#7d5f37'); for (const x of [0.33, 0.62]) g.fillRect(w * x, h * 0.17, 3, h * 0.8);
  says(g, 'APIVITA', w * 0.5, h * 0.09, w * 0.5, 'plain', h * 0.08, '#fbeeea'); (g.fillStyle = '#eceae5'), g.fillRect(w * 0.3, h * 0.3, w * 0.42, h * 0.46);
  ['MOVED', 'TO', 'AMALIAS', '4'].forEach((t, k) => says(g, t, w * 0.51, h * (0.37 + 0.105 * k), w * 0.36, 'plain', h * 0.085, '#1c1c1c', 800));
}
const KG = 5, KF = 3.15;
const storey = (k) => KG + KF * k;
const kos = {
  name: 'filellinon-xenofontos kostas', at: AT, seed: 17983, levels: 6, gf: KG, fh: KF, back: 1, first: 9, paint: PLASTER, slab: [0.2, PLASTER], worn: 0.25,
  ring: [[11.1, -6.5, 1], [15.5, -31.7, 0], [34.9, -28.4, 0], [30.5, -3.1, 1]],
  frames: { W: { wall: 0 }, S: { wall: 3 } },
  storeys: { 0: [[25.58, 'blind']], 3: [[19.7, 'blind']] },
  plain: [['W', 0, 9.4, -0.8, KG, 0, 0x7c8076, 0.8], ['W', 9.4, null, -0.8, KG, 0, GREY], ['S', 0, null, -0.8, KG, 0, GREY]],
  panes: [
    ...row(4, (s) => [[10, 11.7], [12.9, 14.4], [15.6, 18.2], [19.5, 21.4], [22.8, 24.6]].map(([a, z]) => ['W', a, z, storey(s) + 0.85, storey(s) + 2.55, 0.04, BIG, OFFICE, z - a > 2 ? 3 : 2, s + 1])).flat(),
    ...row(4, (s) => [[1.8, 3.5], [6, 7.7], [11.6, 14.2], [16.6, 18.3]].map(([a, z]) => ['S', a, z, storey(s) + 0.85, storey(s) + 2.55, 0.04, BIG, OFFICE, z - a > 2 ? 3 : 2, s + 1])).flat(),
    ['W', 12.9, 14.1, 0, 2.9, 0.05, DOOR], ['S', 10, 16.2, 0, 3.3, 0.05, BIG, CAFE, 3],
  ],
  boxes: [
    ['W', 9.5, 25.6, 4.05, 4.25, 2.5, 2.62, IRON], ...row(11, (k) => ['W', 9.5 + 1.6 * k, 9.6 + 1.6 * k, 4.08, 4.2, 0.02, 2.5, IRON]),
    ...row(4, (s) => [['W', 9.8, 11.9, storey(s) - 0.02, storey(s) + 0.2, 0, 0.8, PLASTER], ['W', 22.5, 24.9, storey(s) - 0.02, storey(s) + 0.2, 0, 0.8, PLASTER], ['W', 19.4, 21.5, storey(s) + 0.72, storey(s) + 0.84, 0, 0.12, 0xe0d6bf]]).flat(),
    ...row(3, (s) => ['W', 15, 18.8, storey(s + 1) - 0.02, storey(s + 1) + 0.2, 0, 1, PLASTER]),
    ['S', 9, 19.6, KG, storey(4), 0, 0.03, 0xc9b998], ['S', 9, 19.6, KG - 0.3, KG, 0, 0.35, PLASTER], ...[9.6, 17.6].map((u) => ['S', u, u + 1, KG - 0.75, KG - 0.3, 0, 0.3, 0xe6e0d2]), ['S', 9, 17.5, 3.4, 4.2, 0, 0.06, 0x3a3532],
    ['W', 9.4, 25.6, storey(4) - 0.05, storey(4) + 0.22, 0, 0.6, 0x7f8f6a], ['S', 0, 19.67, storey(4) - 0.05, storey(4) + 0.22, 0, 0.6, 0x7f8f6a],
  ],
  floors: [['W', [[9.5, 0], [25.6, 0], [25.6, 2.5], [9.5, 2.5]], 4.27, false, 0xaebfc0]],
  rails: [
    ...row(4, (s) => [['W', 9.85, 11.85, storey(s) + 0.2, 0.85, 0.75, 'ornate', 0x2b2d2b], ['W', 22.55, 24.85, storey(s) + 0.2, 0.85, 0.75, 'ornate', 0x2b2d2b]]).flat(), ...row(3, (s) => ['W', 15.05, 18.75, storey(s + 1) + 0.2, 0.85, 0.95, 'bars', 0x2b2d2b]),
    ['W', 0, 9.3, 3, 14.5, 0.5, 'net', 0x2f6a4c], ['W', 1, 21, -0.1, 0.95, 4.2, 'bars', 0x3d3a36],
  ],
  boards: [['W', 9.7, 12.6, 0, 3.7, 0.07, 'moved', 0.05], ['W', 14.2, 17.3, 0, 3.7, 0.07, 'market', 0.4], ['W', 17.4, 21.2, 0, 3.9, 0.07, 'kostas', 0.25], ['W', 21.4, 25.55, 2.85, 3.95, 0.16, 'ikura', 0.5], ['W', 21.5, 25.4, 0, 2.85, 0.07, 'green'],
    ['S', 0.1, 6.9, 2.85, 4.1, 0.16, 'ikura', 0.5], ['S', 0.3, 6.7, 0, 2.85, 0.07, 'samurai', 0.06], ['S', 17.2, 18.1, 3.1, 4, 0.4, 'cross', 0.9]],
  pictures: {
    moved: [300, 383, moved], market: [330, 394, market], kostas: [380, 390, kostas], ikura: [560, 140, ikuraLong], green: [190, 140, shutter('#2f4032', '#1b271e')], samurai: [500, 223, samurai],
    cross: [90, 90, (g, w, h) => { ground(g, w, h, '#77746f'); (g.fillStyle = '#17a85a'), g.fillRect(w * 0.33, 0, w * 0.34, h), g.fillRect(0, h * 0.33, w, h * 0.34); }],
  },
  street: [['clear', 'W', 11.6, 3.2, 1.5, 'tree'], ['orange', 'W', 4, 3.5, 1.76], ['orange', 'W', 11, 3.5, 1.44], ['orange', 'W', 16.4, 3.5, 1.76]],
  glows: [['W', 15.7, 1.3, 3, 2.4, 2, 1], ['S', 13, 1.3, 5, 2.6, 2, 0.9]],
};

const WHITE = 0xe0ded8, SPANDREL = 0x8d8d8f, AG = 5.2, AF = 2.94;
function alphaSign(g, w, h) { ground(g, w, h, '#c9ccce'), (g.fillStyle = '#1f3f73'), g.fillRect(w * 0.03, h * 0.12, h * 0.76, h * 0.76), (g.strokeStyle = '#eef1f4'), (g.lineWidth = 4), g.beginPath(), g.arc(w * 0.03 + h * 0.38, h * 0.5, h * 0.24, 0, 7), g.stroke(), says(g, 'ALPHA BANK', w * 0.58, h * 0.53, w * 0.68, 'plain', h * 0.62, '#1f3f73'); }
function tattoo(g, w, h) { shutter('#2f2f31', '#1c1c1e')(g, w, h), (g.fillStyle = '#15211d'), g.fillRect(w * 0.04, h * 0.28, w * 0.92, h * 0.2), (g.fillStyle = '#c8452a'), g.beginPath(), g.arc(w * 0.15, h * 0.38, h * 0.085, 0, 7), g.fill(), says(g, 'Tattoo', w * 0.62, h * 0.385, w * 0.6, 'brush', h * 0.17, '#e79a3c'); }
const curtain = (a, b) => (g, w, h) => { ground(g, w, h, a); (g.fillStyle = b); for (let x = 3; x < w; x += 9) g.fillRect(x, 0, 4, h); };
const lit = (front, step, n) => row(5, (s) => row(n, (k) => ((k * 7 + s * 5) % 11 < 5 - s ? [front, 0.1 + step * k, step * (k + 1) - 0.02, AG + AF * s + 1.02, AG + AF * s + 2.88, 0.07, (k + s) % 3 ? 'amber' : 'brown'] : null)).filter(Boolean)).flat();
const alpha = {
  name: 'filellinon-xenofontos alpha', at: AT, seed: 18018, levels: 8, gf: AG, fh: AF, back: 0, first: 9, paint: WHITE, slab: [0.2, WHITE],
  ring: [[-29.8, -26.5, 2], [-18.9, -24.9, 2], [-18.4, -27.7, 0], [-5.2, -25.6, 1], [-7.67, -9.58, 1], [-31.9, -13.3, 0]],
  frames: { E: { wall: 3 }, S: { wall: 4 }, A: { wall: 4, from: [0, -3], to: [21.5, -3] }, B: { wall: 3, from: [3, -3], to: [16.2, -3] }, Aend: { wall: 4, from: [0, 0], to: [0, -3] }, Bend: { wall: 3, from: [16.2, -3], to: [16.2, 0] } },
  storeys: { 3: [[16.21, 'blind']], 4: [[24.51, 'blind']] },
  plain: [['S', 0, null, 4.3, AG, 0, WHITE], ['E', 0, null, 4.3, AG, 0, WHITE], ['A', 0, null, -0.8, AG, 0, 0xb39c79], ['B', 0, null, -0.8, AG, 0, 0x4a4a4a], ['Aend', 0, null, -0.8, AG, 0, 0xb39c79], ['Bend', 0, null, -0.8, AG, 0, 0xc9bda5]],
  panes: [
    ...row(7, (s) => [['S', 0.1, 24.4, AG + AF * s + 1, AG + AF * s + 2.9, 0.04, BIG, OFFICE, 15, s + 1], ['E', 0.1, 16.1, AG + AF * s + 1, AG + AF * s + 2.9, 0.04, BIG, OFFICE, 10, s + 1]]).flat(),
    ['A', 4.9, 7.2, 0, 3.6, 0.05, DOOR], ['A', 8, 14.3, 0.3, 3.1, 0.05, BIG, OFFICE, 3], ['A', 14.6, 21.3, 0.3, 3.1, 0.05, BIG, OFFICE, 3], ['B', 0.3, 5, 0.3, 3.1, 0.05, BIG, OFFICE, 2], ['B', 5.6, 10.4, 0.3, 3.1, 0.05, BIG, OFFICE, 2], ['B', 11.1, 12.6, 0, 2.6, 0.05, DOOR],
  ],
  boxes: [
    ...[0.5, 11.7].map((u) => ['S', u, u + 0.85, -0.8, 4.3, -0.85, 0, 0xcfccc4]), ['S', 23.6, 24.5, -0.8, 4.3, -0.9, 0, 0xcfccc4], ...[6, 12.6].map((u) => ['E', u, u + 0.85, -0.8, 4.3, -0.85, 0, 0xcfccc4]),
    ...row(7, (s) => [['S', 0, 24.5, AG + AF * s + 0.12, AG + AF * s + 0.95, 0, 0.1, SPANDREL], ['E', 0, 16.2, AG + AF * s + 0.12, AG + AF * s + 0.95, 0, 0.1, SPANDREL]]).flat(),
    ...row(16, (k) => ['S', Math.max(0, 1.627 * k - 0.05), Math.min(24.5, 1.627 * k + 0.05), AG, AG + 7 * AF, 0, 0.28, WHITE]), ...row(11, (k) => ['E', Math.max(0, 1.61 * k - 0.05), Math.min(16.2, 1.61 * k + 0.05), AG, AG + 7 * AF, 0, 0.28, WHITE]),
    ['A', 10.7, 13.2, -0.8, 0.25, 0, 0.1, 0xb39c79],
  ],
  floors: [['S', [[0, 0], [24.5, 0], [24.5, -3], [0, -3]], 4.3, false, 0xc9c5bc], ['E', [[3, 0], [16.2, 0], [16.2, -3], [3, -3]], 4.3, false, 0xc9c5bc]],
  boards: [...lit('S', 1.627, 15), ...lit('E', 1.61, 10), ['A', 0.3, 4.3, 0, 3.8, 0.07, 'tattoo', 0.1], ['A', 11, 16.6, 3.2, 3.95, 0.2, 'alpha', 0.6], ['B', 4.6, 9.4, 3.2, 3.85, 0.2, 'alpha', 0.6], ['S', 23.65, 24.45, 2.6, 3, 0.03, 'plaque'], ['S', 23.65, 24.45, 3.1, 3.5, 0.03, 'plaque2']],
  pictures: { alpha: [500, 68, alphaSign], tattoo: [300, 285, tattoo], amber: [60, 70, curtain('#c98a2e', '#b0721f')], brown: [60, 70, curtain('#7a4d34', '#643c27')], plaque: plate(100, 50, '#1d3f86', [['ΞΕΝΟΦΩΝΤΟΣ', 0.36, 'plain', 14, '#fff'], ['XENOFONTOS', 0.7, 'plain', 11, '#fff']]), plaque2: plate(100, 50, '#1d3f86', [['ΦΙΛΕΛΛΗΝΩΝ', 0.36, 'plain', 14, '#fff'], ['FILELLINON', 0.7, 'plain', 11, '#fff']]) },
  street: [['orange', 'E', 11, 3.4, 1.76]],
  rails: [['E', 5, 16, -0.1, 0.95, 4.1, 'bars', 0x3d3a36]],
  glows: [['A', 15, 1.4, 5, 3, 2.4, 0.9], ['B', 7, 1.4, 4, 3, 2.4, 0.9]],
};

const LG = 5, LF = 3.05;
function arches(g, w, h) {
  ground(g, w, h, '#3b3936'), (g.fillStyle = '#d8ccb2'), g.fillRect(0, h * 0.14, w, h); const b = w / 4;
  for (let k = 0; k < 4; k++) { const x = b * (k + 0.5), r = b * 0.4, top = h * 0.2; const arch = (m) => { g.beginPath(), g.moveTo(x - r * m, h), g.lineTo(x - r * m, top + r), g.arc(x, top + r, r * m, Math.PI, 0), g.lineTo(x + r * m, h), g.closePath(); }; arch(1), (g.fillStyle = '#b9ab8d'), g.fill(), arch(0.88), (g.fillStyle = '#262b2a'), g.fill(); (g.fillStyle = '#8f8b80'), g.fillRect(x - r * 0.88, top + r, r * 1.76, 3); }
  (g.strokeStyle = '#ddd8cc'), (g.lineWidth = 5), g.beginPath(), g.arc(b * 1.5, h * 0.7, b * 0.24, 0, 7), g.stroke();
}
const ribbon = {
  name: 'filellinon-xenofontos arches', at: AT, seed: 18000, levels: 7, gf: LG, fh: LF, back: 0, first: 9, paint: 0xe3e1db, slab: [0.2, 0xe3e1db],
  ring: [[-26.4, -28.9, 2], [-24.3, -42.3, 0], [-3.1, -39.1, 1], [-5.2, -25.6, 0]],
  frames: { E: { wall: 2 } },
  storeys: { 2: [[13.66, 'blind']] },
  plain: [['E', 0, null, -0.8, LG, 0, 0xc9bda5]],
  panes: [...row(6, (s) => row(3, (k) => ['E', 0.5 + 4.35 * k, 4.4 + 4.35 * k, LG + LF * s + 1.05, LG + LF * s + 2.6, 0.04, BIG, OFFICE, 3, s + 1])).flat(), ['E', 0.15, 0.95, 0, 2.6, 0.05, DOOR]],
  boxes: [['E', 0, 13.6, 4.45, 4.95, 0, 0.9, 0xd9d6ce], ...row(6, (s) => ['E', 0.3, 13.3, LG + LF * s + 0.75, LG + LF * s + 0.95, 0, 0.3, 0xd2cfc7]), ...row(4, (k) => ['E', Math.max(0, 4.35 * k + 0.05), 4.35 * k + 0.45, LG, LG + 6 * LF, 0, 0.3, 0xe9e7e1])],
  boards: [['E', 1.1, 9.5, 0, 4.3, 0.06, 'arches']],
  pictures: { arches: [560, 287, arches] },
  street: [['clear', 'E', 7.2, 1.4, 1.5, 'tree'], ['orange', 'E', 7, 3.4, 1.76]],
  rails: [['E', 0, 13, -0.1, 0.95, 4.1, 'bars', 0x3d3a36]],
};

const SLATE = 0x9199a0, TRIM = 0xb9b3a5, SNOW = 0xd9dbda, MG = 6.3, MF = 5.5, TOP = MG + MF;
const WA = [2.4, 6.9, 11.3], NA = [1.9, 5.3, 8.7, 12.1];
const frame = (f, u, y0, y1) => [[f, u - 0.95, u - 0.68, y0, y1, 0, 0.12, TRIM], [f, u + 0.68, u + 0.95, y0, y1, 0, 0.12, TRIM], [f, u - 1.15, u + 1.15, y1, y1 + 0.3, 0, 0.3, TRIM], [f, u - 1.05, u + 1.05, y0 - 0.2, y0, 0, 0.2, TRIM]];
const sash = (f, u, y0, y1, s) => [f, u - 0.66, u + 0.66, y0, y1, 0.05, BIG, OFFICE, 2, s];
function stones(g, w, h) { ground(g, w, h, '#9c8c6c'); (g.strokeStyle = '#6f624a'), (g.lineWidth = 2); for (let r = 0; r < 4; r++) for (let k = -1; k < 6; k++) (g.fillStyle = ['#a59575', '#938363', '#9d8f72'][(k + r + 3) % 3]), g.fillRect((k + (r % 2) / 2) * (w / 5), (r * h) / 4, w / 5, h / 4), g.strokeRect((k + (r % 2) / 2) * (w / 5), (r * h) / 4, w / 5, h / 4); }
const mansion = {
  name: 'filellinon-xenofontos mansion', at: AT, seed: 30898, levels: 2, gf: MG, fh: MF, back: 0, first: 9, paint: SLATE, slab: [0.2, TRIM], worn: 0.5,
  ring: [[41.1, 8.5, 0], [38.8, 27.6, 2], [35.7, 27, 2], [34, 35.2, 0], [23.7, 33.5, 1], [25, 26.3, 1], [27.3, 6.2, 1]],
  frames: { V: { wall: 4 }, W: { wall: 5 }, N: { wall: 6 } },
  storeys: { 4: [[7.32, 'blind']], 5: [[20.23, 'blind']], 6: [[13.99, 'blind']] },
  plain: [['W', 0, 13.7, -0.8, MG, 0, SLATE, 0.5], ['W', 13.7, null, -0.8, MG, 0, SNOW], ['V', 0, null, -0.8, MG, 0, SNOW], ['N', 0, null, -0.8, MG, 0, SLATE, 0.5]],
  panes: [
    ...WA.flatMap((u) => [sash('W', u, 2.5, 5.1, 0), sash('W', u, MG + 0.7, MG + 3.5, 1), ['W', u - 0.5, u + 0.5, 0.5, 1.1, 0.1, DOOR]]), ...NA.flatMap((u) => [sash('N', u, 2.5, 5.1, 0), sash('N', u, MG + 0.7, MG + 3.5, 1)]),
    ...[15, 17.6].flatMap((u) => [[2.6, 4.2], [6.3, 7.9], [9.3, 10.7]].map(([a, z], k) => ['W', u - 0.1, u + 1.1, a, z, 0.1, BIG, OFFICE, 2, k])), ...[1.2, 4.6].flatMap((u) => [[2.6, 4.2], [6.3, 7.9], [9.3, 10.7]].map(([a, z], k) => ['V', u, u + 1.2, a, z, 0.1, BIG, OFFICE, 2, k])),
  ],
  boxes: [
    ...WA.flatMap((u) => [...frame('W', u, 2.5, 5.1), ...frame('W', u, MG + 0.7, MG + 3.5), ['W', u - 1.35, u + 1.35, MG + 0.25, MG + 0.48, 0, 0.95, TRIM], ['W', u - 1.35, u + 1.35, MG + 1.3, MG + 1.42, 0.8, 0.95, TRIM], ['W', u - 1, u - 0.8, MG - 0.25, MG + 0.25, 0, 0.6, TRIM], ['W', u + 0.8, u + 1, MG - 0.25, MG + 0.25, 0, 0.6, TRIM]]), ...NA.flatMap((u) => [...frame('N', u, 2.5, 5.1), ...frame('N', u, MG + 0.7, MG + 3.5)]),
    ...[['W', 13.7], ['N', 14.05]].flatMap(([f, z]) => [[f, 0, z, 1.65, 1.9, 0, 0.16, TRIM], [f, 0, z, MG - 0.35, MG - 0.05, 0, 0.14, TRIM], [f, 0, z, TOP - 0.55, TOP - 0.2, 0, 0.35, TRIM], [f, 0, z, TOP - 0.2, TOP + 0.05, 0, 0.65, TRIM], [f, 0, z, TOP + 0.85, TOP + 1, -0.25, 0.05, TRIM], ...row(4, (k) => [f, (k * (z - 0.5)) / 3, (k * (z - 0.5)) / 3 + 0.5, TOP + 0.05, TOP + 1, -0.3, 0.1, TRIM])]),
    ['W', 0, 0.45, 1.9, MG - 0.35, 0, 0.1, TRIM], ['N', 13.6, 14.05, 1.9, MG - 0.35, 0, 0.1, TRIM], ['W', 13.7, 20.2, MG, TOP + 0.6, 0, 0.06, SNOW], ['V', 0, 7.3, MG, TOP + 0.6, 0, 0.06, SNOW],
  ],
  rails: [...WA.map((u) => ['W', u - 1.35, u + 1.35, MG + 0.48, 0.85, 0.88, 'ornate', 0xc4beb0]), ['W', 0.5, 13.2, TOP + 0.05, 0.82, -0.1, 'bars', 0xc4beb0], ['N', 0.5, 13.5, TOP + 0.05, 0.82, -0.1, 'bars', 0xc4beb0]],
  boards: [...[0, 4.55, 9.1].map((u) => ['W', u, u + 4.55, -0.3, 1.65, 0.07, 'stones']), ...[0, 4.68, 9.36].map((u) => ['N', u, u + 4.68, -0.3, 1.65, 0.07, 'stones'])],
  pictures: { stones: [270, 116, stones] },
  street: [['orange', 'W', 12.6, 2.7, 1.44], ['orange', 'W', 18.5, 2.7, 1.44], ['cabinet', 'W', 4.6, 0.6], ['cabinet', 'W', 9.1, 0.6]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_27': { 31587: euro, 17983: kos, 18018: alpha, 18000: ribbon, 30898: mansion } };
