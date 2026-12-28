// Αθηνάς with Κακουργιοδικείου and Βορέου. Measured on Mapillary 2137250440350018, 2743127705862192, 1949154686012684, 1870203956964765, 641232369012151 (21 December 2025), 2018958691979242, 885817920544033, 1573677167151805
// (18 December 2025), and on 657138309083863, 802495224553490, 794505798966699, 797858081960507 and 1306322859975421 (June 2023) for what trees and cars hid later. See src/world/portrait.js for what the numbers are.
// The positions of these photos are several metres off across Αθηνάς, so heights there come from doors and passers-by, not from the straightened walls.
import { BIG, CLOTHES, DOOR, OFFICE, SHOP, SMALL, ground, plate, says } from './draw.js';

const AT = [-742, -222];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const box = (g, col, x, y, w, h) => ((g.fillStyle = col), g.fillRect(x, y, w, h));

/** Bubble letters nobody can read. */
const tag = (g, x, y, w, h, fill, edge, seed) => {
  const r = dice(seed), n = Math.max(2, Math.round(w / h / 0.6)), b = w / n;
  g.lineJoin = 'round';
  for (let k = 0; k < n; k++) {
    g.beginPath(), g.moveTo(x + b * (k + 0.1), y + h * (0.1 + 0.2 * r()));
    for (const [px, py] of [[0.6, 0], [1.1, 0.25], [0.75, 0.5], [1.1, 0.85], [0.5, 1], [0, 0.8], [0.3, 0.5]]) g.lineTo(x + b * (k + px + 0.15 * r()), y + h * Math.min(1, py + 0.12 * r()));
    g.closePath(), (g.fillStyle = fill), g.fill(), (g.strokeStyle = edge), (g.lineWidth = Math.max(2, h * 0.07)), g.stroke();
    g.beginPath(), g.moveTo(x + b * (k + 0.4), y + h * 0.3), g.lineTo(x + b * (k + 0.6), y + h * (0.6 + 0.2 * r())), g.stroke();
  }
};
const scrawl = (g, x, y, w, h, col, seed, thick = 2) => {
  const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = thick), (g.lineJoin = 'round'), g.beginPath(), g.moveTo(x, y + h * r());
  for (let k = 1; k <= 12; k++) { const X = x + (w * k) / 12; g.bezierCurveTo(X - w * 0.02, y + h * r(), X + w * (0.12 * r()), y + h * (k % 2), X - w * 0.03 * r(), y + h * (0.2 + 0.6 * r())); } g.stroke();
};
const ribs = (g, x, y, w, h, col, dark) => { box(g, col, x, y, w, h); for (let k = y + 3; k < y + h; k += 7) box(g, dark, x, k, w, 2); };
/** Clothes on hangers in the dark. */
const hung = (g, x, y, w, h, n, cols, seed) => { const r = dice(seed); for (let k = 0; k < n; k++) { const a = w * 0.07 * (0.8 + 0.5 * r()), b = h * (0.24 + 0.16 * r()); box(g, cols[k % cols.length], x + (w - a) * r(), y + (h - b) * r(), a, b); } };

// The jacarandas are still green in the photos of December, and the mulberry and the plane of the game are bare then: hence pines, whose high open crown comes nearest.
const YELLOW = 0xdcc284, TRIM = 0xd9d6cc, BROWN = 0x6b4a2c;
function shutter(g, w, h) {
  ground(g, w, h, '#e0ddd3'), box(g, '#8a5e3c', w * 0.1, h * 0.05, w * 0.8, h * 0.95), box(g, '#5a3a24', w * 0.48, h * 0.05, w * 0.04, h * 0.95);
  for (let y = h * 0.09; y < h * 0.96; y += 5) box(g, 'rgba(50,28,14,.45)', w * 0.15, y, w * 0.31, 2), box(g, 'rgba(50,28,14,.45)', w * 0.54, y, w * 0.31, 2);
  box(g, '#8a5e3c', w * 0.1, h * 0.6, w * 0.8, h * 0.04);
}
function rear(g, w, h) { // the back in Κακουργιοδικείου's side lane is covered with paint up to a man's reach
  ground(g, w, h, '#a49c8c'), box(g, '#cdb57c', 0, 0, w, h * 0.3);
  tag(g, w * 0.02, h * 0.1, w * 0.13, h * 0.35, '#c9c7c0', '#1b1a1c', 5), tag(g, w * 0.05, h * 0.45, w * 0.09, h * 0.45, '#6a4a9c', '#2a8f94', 9);
  tag(g, w * 0.27, h * 0.3, w * 0.13, h * 0.42, '#d88674', '#1f3b3d', 3), tag(g, w * 0.27, h * 0.72, w * 0.12, h * 0.25, '#b6b23a', '#33421f', 7);
  tag(g, w * 0.42, h * 0.3, w * 0.26, h * 0.32, '#b4b3b2', '#4a474e', 12), tag(g, w * 0.43, h * 0.62, w * 0.16, h * 0.36, '#9a3e46', '#29357c', 21);
  tag(g, w * 0.48, h * 0.03, w * 0.17, h * 0.28, '#48bcc0', '#1f3f94', 31), tag(g, w * 0.7, h * 0.3, w * 0.12, h * 0.35, '#c8c9c8', '#26272a', 41), tag(g, w * 0.7, h * 0.68, w * 0.1, h * 0.28, '#3a3b3c', '#b7b7b4', 47);
  tag(g, w * 0.92, h * 0.35, w * 0.07, h * 0.6, '#2f8d5a', '#1c2420', 51);
  scrawl(g, w * 0.3, 2, w * 0.1, h * 0.2, '#3a3430', 8), scrawl(g, w * 0.7, 3, w * 0.12, h * 0.2, '#a43f63', 18);
}
const chess = (g, w, h) => { ground(g, w, h, '#23262a'); const a = w / 5; for (let y = 0; y * a < h; y++) for (let x = 0; x < 5; x++) if ((x + y) % 2) box(g, y % 7 < 4 ? '#e8e6e0' : '#2f8f6a', x * a, y * a, a, a); };

const main = [2.7, 5.4, 9, 12.5, 15.2];
const pop = {
  name: 'athinas-kakourgiodikeiou pop', at: AT, seed: 12785, levels: 3, gf: 7, fh: 5, back: 0, first: 9, paint: YELLOW, slab: [0.2, TRIM],
  ring: [[-25.5, 10.2, 1], [-17.2, -4.6, 1], [-7.4, -0.9, 1], [-11, 16.7, 0]],
  frames: { R: { wall: 0 }, K: { wall: 1 }, A: { wall: 2 } },
  storeys: { 0: [[16.97, 'blind']], 1: [[10.47, 'blind']], 2: [[17.96, 'blind']] },
  plain: [['R', 0, null, -0.8, 7, 0, YELLOW], ['K', 0, null, -0.8, 7, 0, YELLOW], ['A', 0, null, -0.8, 7, 0, YELLOW]],
  panes: [...[[1.6, 3.8], [4.3, 6.5], [11.4, 13.6], [14.1, 16.3]].map(([a, b]) => ['A', a, b, 0.25, 5.2, 0.05, BIG, CLOTHES]), ['A', 7.6, 10.4, 0, 5.2, 0.05, BIG, CLOTHES, 2],
    ['K', 1.5, 3.9, 0.25, 5.2, 0.05, BIG, CLOTHES], ['K', 7.3, 9.3, 0.25, 5.2, 0.05, BIG, CLOTHES], ['R', 3, 4.4, 0, 3, 0.05, DOOR], ['R', 14, 15.4, 0, 3, 0.05, DOOR], ['R', 10, 11, 1.4, 3, 0.05, BIG, OFFICE, 1, 0],
    ...[3.7, 8, 12.4].map((u) => ['R', u, u + 1, 4.6, 5.9, 0.04, BIG, OFFICE, 1, 0])],
  boxes: [
    ...[[0, 1.6], [3.8, 4.3], [6.5, 7.6], [10.4, 11.4], [13.6, 14.1], [16.3, 17.96]].map(([a, b]) => ['A', a, b, -0.8, 5.35, 0, 0.16, TRIM]),
    ...[[0, 1.5], [3.9, 4.5], [6.8, 7.3], [9.3, 10.47]].map(([a, b]) => ['K', a, b, -0.8, 5.35, 0, 0.16, TRIM]),
    ['A', 0, 17.96, 5.35, 5.6, 0, 0.24, TRIM], ['K', 0, 10.47, 5.35, 5.6, 0, 0.24, TRIM],
    ...[['A', 17.96], ['K', 10.47], ['R', 16.97]].flatMap(([f, l]) => [[f, 0, l, 6.7, 7.05, 0, 0.42, TRIM], [f, 0, l, 11.8, 12.1, 0, 0.4, TRIM], [f, 0, l, 16.6, 17, 0, 0.55, TRIM], [f, 0, l, 17, 17.16, 0, 0.68, 0x9c553d]]),
    ...[1.6, 3.8, 4.3, 6.5].concat([11.4, 13.6, 14.1, 16.3]).map((u) => ['A', u - 0.18, u + 0.18, 7.05, 11.8, 0, 0.12, TRIM]), ['A', 0, 0.7, 7.05, 16.6, 0, 0.1, TRIM], ['A', 17.26, 17.96, 7.05, 16.6, 0, 0.1, TRIM],
    ['K', 0, 0.7, 7.05, 16.6, 0, 0.1, TRIM], ['K', 9.8, 10.47, 7.05, 16.6, 0, 0.1, TRIM],
    ...[[1.6, 6.5], [7.6, 10.4], [11.4, 16.3]].map(([a, b]) => ['A', a, b, 4.2, 4.32, 0, 0.1, BROWN]), ['K', 1.5, 9.3, 4.2, 4.32, 0, 0.1, BROWN],
    ['A', 6.8, 11.2, 6.95, 7.12, 0, 1.05, TRIM], ['K', 4.95, 5.55, 8.2, 10.4, 0, 0.06, 0xa3222a],
    ['R', 2.6, 4.8, 3.2, 3.45, 0, 0.25, TRIM], ['R', 13.6, 15.8, 3.2, 3.45, 0, 0.25, TRIM], ['R', 6.3, 7.3, 1.4, 3, 0, 0.03, 0xa9905c], ['R', 4.9, 5.5, 1.6, 2.9, 0, 0.03, 0xa9905c], ['R', 12.4, 13, 1.6, 2.9, 0, 0.03, 0xa9905c],
  ],
  rails: [['A', 6.85, 11.15, 7.12, 1, 1, 'ornate', 0x2b2927]],
  boards: [['A', 11.6, 16.1, 5.72, 6.6, 0.05, 'sign', 0.12], ['A', 1.8, 6.3, 5.72, 6.6, 0.05, 'sign', 0.12], ['K', 2.6, 7.1, 5.72, 6.6, 0.05, 'sign', 0.12], ['K', 4.5, 6.8, 0.2, 5.2, 0.05, 'chess'], 
    ...main.flatMap((u) => [['A', u - 0.75, u + 0.75, 7.6, 10.9, 0.05, 'shutter'], ['A', u - 0.65, u + 0.65, 12.9, 15.5, 0.05, 'shutter']]),
    ...[2.2, 8.2].flatMap((u) => [['K', u - 0.75, u + 0.75, 7.6, 10.9, 0.05, 'shutter'], ['K', u - 0.65, u + 0.65, 12.9, 15.5, 0.05, 'shutter']]),
    ...[1.6, 5.8, 10, 14.2].flatMap((u) => [['R', u, u + 1.4, 7.9, 10.5, 0.05, 'shutter'], ['R', u, u + 1.3, 12.8, 14.9, 0.05, 'shutter']]),
    ['R', 0.05, 2.95, 0, 2.5, 0.04, 'rearA'], ['R', 4.45, 13.95, 0, 2.5, 0.045, 'rear'], ['R', 15.45, 16.92, 0, 2.5, 0.04, 'rearA']],
  pictures: { sign: plate(460, 90, '#d9bd7c', [['POP-AIR', 0.54, 'slab', 66, '#191715']]), shutter: [90, 200, shutter], chess: [100, 230, chess], rear: [620, 163, rear],
    rearA: [140, 120, (g, w, h) => { ground(g, w, h, '#a49c8c'), tag(g, 6, 6, w - 14, h * 0.38, '#c9c7c0', '#1b1a1c', 5), tag(g, 14, h * 0.48, w * 0.72, h * 0.46, '#6a4a9c', '#2a8f94', 9); }] },
  glows: [['A', 13.8, 1.4, 3.4, 3.6, 2.2, 1.2], ['A', 9, 1.4, 3.4, 3, 2.2, 1.2]],
  street: [['clear', 'A', 5, 2.6, 2, 'tree'], ['pine', 'A', 4.05, 2.7, 1.1], ['pine', 'A', 13.85, 2.7, 1.1], ...[8, 10.4, 12, 16].map((u) => ['bollard', 'A', u, 3])],
};

const CREAM = 0xd3cba8;
function red(g, w, h) {
  ground(g, w, h, '#b8301f'); const top = h * 0.31;
  ribs(g, w * 0.03, top, w * 0.43, h - top, '#6f7a72', '#4c5650'), ribs(g, w * 0.6, top, w * 0.35, h - top, '#6f7a72', '#4c5650');
  tag(g, w * 0.06, h * 0.5, w * 0.36, h * 0.24, '#8f9a92', '#23262a', 6), tag(g, w * 0.63, h * 0.5, w * 0.28, h * 0.24, '#89938d', '#23262a', 14);
  scrawl(g, w * 0.48, h * 0.38, w * 0.09, h * 0.3, '#e8dcd6', 4, 4), scrawl(g, w * 0.49, h * 0.68, w * 0.08, h * 0.25, '#e8dcd6', 11, 3);
}
/** Work clothes: a sign with the trade, and the goods hanging out to the pavement. */
const clothes = (back, ink, words, seed) => (g, w, h) => {
  ground(g, w, h, '#17171a'), box(g, back, 0, 0, w, h * 0.22), says(g, words, w / 2, h * 0.12, w * 0.9, 'plain', h * 0.12, ink, 800);
  hung(g, 0, h * 0.25, w, h * 0.7, 46, ['#26303f', '#3b3a36', '#2b2f28', '#4d4a42', '#1f2a4a', '#5a4a38'], seed);
  hung(g, 0, h * 0.24, w, h * 0.45, 7, ['#c6dc2e', '#e8702a', '#c6dc2e'], seed + 5);
  box(g, '#0c0c0e', w * 0.44, h * 0.36, w * 0.17, h * 0.64), box(g, 'rgba(255,240,210,.7)', w * 0.47, h * 0.33, w * 0.1, 4);
};
function plants(g, w, h) {
  ground(g, w, h, '#17181a'), (g.fillStyle = '#c33a2a'), g.fillRect(0, h * 0.35, w, 4), says(g, 'Arotro', w * 0.55, h * 0.2, w * 0.7, 'plain', h * 0.1, '#c99a62');
  const r = dice(23); for (let k = 0; k < 60; k++) box(g, ['#2f5a33', '#3f7440', '#20422a', '#8f3a34'][k % 4], w * r(), h * (0.62 + 0.3 * r()), 12, 10); box(g, '#e8f0ee', w * 0.2, h * 0.46, w * 0.22, 3), box(g, '#e8f0ee', w * 0.6, h * 0.46, w * 0.22, 3);
}
function grille(g, w, h) {
  ground(g, w, h, '#4a4c48'); for (const x of [0.06, 0.53]) { box(g, '#1b1f22', w * x, h * 0.06, w * 0.41, h * 0.88); (g.strokeStyle = '#6d6f68'), (g.lineWidth = 1), g.beginPath(); for (let k = 0; k < 14; k++) g.moveTo(w * x, h * (0.06 + 0.062 * k)), g.lineTo(w * (x + 0.41), h * (0.1 + 0.062 * k)); g.stroke(), box(g, '#d8d5cc', w * (x + 0.1), h * 0.62, w * 0.2, h * 0.12); }
}
const cine = (g, w, h) => { ground(g, w, h, '#d3cba8'), tag(g, w * 0.02, h * 0.02, w * 0.52, h * 0.32, '#4bb3bd', '#1d3a4a', 5), scrawl(g, w * 0.08, h * 0.42, w * 0.55, h * 0.45, '#22201d', 9, 6), tag(g, w * 0.68, h * 0.24, w * 0.3, h * 0.68, '#86bf4a', '#1c2a16', 13); };
const lane = (g, w, h) => { ground(g, w, h, '#a7a294'), box(g, '#8d9294', 0, h * 0.55, w, h * 0.45); tag(g, w * 0.62, h * 0.3, w * 0.34, h * 0.6, '#9b4a5a', '#d6d3cc', 3), tag(g, w * 0.34, h * 0.42, w * 0.24, h * 0.5, '#3f7fae', '#1c2530', 8), tag(g, w * 0.06, h * 0.42, w * 0.24, h * 0.5, '#bcbcb6', '#2a2a2c', 16), scrawl(g, w * 0.4, h * 0.06, w * 0.4, h * 0.25, '#2b4f8f', 10, 3); };
const cream = {
  name: 'athinas-kakourgiodikeiou cream', at: AT, seed: 13386, levels: 2, gf: 4.7, fh: 4.6, back: 0, first: 9, paint: CREAM, slab: [0.2, 0xc9c4b2], worn: 0.35,
  ring: [[-2.4, -28.6, 1], [-6.5, -6.8, 1], [-17.3, -10.7, 0], [-13.3, -32.2, 0]],
  frames: { F: { wall: 0 }, L: { wall: 1 } },
  storeys: { 0: [[22.18, 'blind']], 1: [[11.48, 'blind']] },
  plain: [['F', 0, null, -0.8, 4.7, 0, 0xc8bf9d], ['L', 0, null, -0.8, 4.7, 0, 0xa7a294, 0.5]],
  panes: [['F', 5.7, 6.9, 6.3, 8, 0.05, BIG, OFFICE, 1, 1], ['F', 9.6, 10.8, 5.55, 8.1, 0.05, BIG, OFFICE, 1, 1], ['F', 13.6, 14.8, 5.55, 8.1, 0.05, BIG, OFFICE, 1, 1], ['F', 18, 19.2, 6.3, 8, 0.05, BIG, OFFICE, 1, 1], ['L', 3, 4.2, 6.3, 8, 0.05, BIG, OFFICE, 1, 1], ['L', 7.6, 8.8, 6.3, 8, 0.05, BIG, OFFICE, 1, 1]],
  boxes: [['F', 0, 22.18, 4.45, 4.68, 0, 1.1, 0xb9b8b0], ['F', 0, 22.18, 9.2, 9.4, 0, 0.3, 0xd9d5c4], ['L', 0, 11.48, 9.2, 9.4, 0, 0.3, 0xd9d5c4],
    ['F', 5.5, 7.1, 6.1, 6.3, 0, 0.12, 0xe6e3da], ['F', 5.5, 7.1, 8, 8.2, 0, 0.12, 0xe6e3da], ['F', 5.5, 5.7, 6.3, 8, 0, 0.1, 0xe6e3da], ['F', 6.9, 7.1, 6.3, 8, 0, 0.1, 0xe6e3da],
    ['F', 8.8, 15.6, 5.3, 5.5, 0, 1.05, 0xc2bda9], ['F', 2.8, 3.25, 1, 2.3, 0, 0.05, 0x39516b], ['L', 0, 11.48, 4.5, 4.68, 0, 0.5, 0xb9b8b0]],
  rails: [['F', 8.85, 15.55, 5.5, 1, 1, 'bars', 0x3a3835]],
  cloths: [['F', 0.3, 3, 4.35, 1.7, 1.1, 0x8d8f90], ['F', 8.3, 13.2, 4.3, 1.5, 0.5, 0x3c5550], ['F', 13.6, 17, 4.35, 1.8, 0.5, 0x9a9892]],
  boards: [['F', 0.45, 2.7, 0, 3.2, 0.05, 'grille'], ['F', 3.35, 8, 0, 4.4, 0.05, 'red'], ['F', 8.3, 13.3, 0, 4, 0.06, 'yellow', 0.1], ['F', 13.5, 19.3, 0, 4, 0.06, 'amber', 0.1], ['F', 19.55, 22.1, 0, 4.4, 0.06, 'plants', 0.15],
    ['F', 0.3, 5.4, 5, 6.7, 0.04, 'cine'], ['L', 0.1, 11.4, 0, 3, 0.04, 'lane']],
  pictures: { red: [352, 333, red], yellow: [400, 320, clothes('#c99a2c', '#3a2412', 'ΡΟΥΧΑ ΕΡΓΑΣΙΑΣ', 7)], amber: [406, 280, clothes('#8f5a26', '#2a1a10', 'ΕΙΔΗ ΕΡΓΑΣΙΑΣ', 19)], plants: [190, 328, plants], grille: [150, 213, grille], cine: [420, 140, cine], lane: [500, 133, lane] },
  glows: [['F', 10.8, 1.3, 3, 3, 1.8, 0.8], ['F', 16.4, 1.3, 3, 3, 1.8, 0.8]],
  street: [['clear', 'F', 4.6, 2.5, 1.5, 'tree'], ['clear', 'F', 23.6, 2.8, 1.5, 'tree'], ...[8.15, 14.5, 20.5].map((u) => ['pine', 'F', u, 2.7, 1.15]), ...[2.5, 4.5, 6.4, 10.5, 12.5, 16.5, 18.5].map((u) => ['bollard', 'F', u, 3]), ['cabinet', 'F', 11.5, 2.6]],
};

const WHITE = 0xd6d3ca;
function tools(g, w, h) {
  ground(g, w, h, '#1d1c1c'), box(g, '#2d5d7c', w * 0.02, 0, w * 0.96, h * 0.09), says(g, 'BOSCH', w * 0.16, h * 0.05, w * 0.2, 'plain', h * 0.07, '#d9534a'), says(g, 'DREMEL', w * 0.5, h * 0.05, w * 0.2, 'plain', h * 0.07, '#e8eef2'), says(g, 'BOSCH', w * 0.84, h * 0.05, w * 0.2, 'plain', h * 0.07, '#d9534a');
  const r = dice(31), cols = ['#c23a2a', '#2f6fb0', '#d9a72c', '#cfcac0', '#3f7a4c', '#7a4a2c', '#e07a2c', '#5c6064'];
  for (let k = 0; k < 230; k++) {
    const x = w * r(), y = h * (0.16 + 0.8 * r()), a = 5 + 13 * r(), b = 5 + 20 * r(); g.fillStyle = cols[(r() * 8) | 0];
    if (k % 3) g.save(), g.translate(x, y), g.rotate(r() - 0.5), g.fillRect(0, 0, a, b), g.restore(); else g.beginPath(), g.arc(x, y, a * 0.6, 0, 7), g.fill();
  }
  for (let k = 0; k < 16; k++) (g.strokeStyle = ['#d8c32e', '#b98a52', '#c23a2a', '#2f6fb0'][k % 4]), (g.lineWidth = 4), g.beginPath(), g.moveTo(w * (0.3 + 0.045 * k), h), g.lineTo(w * (0.24 + 0.045 * k), h * (0.25 + 0.2 * r())), g.stroke();
}
function forza(g, w, h) {
  ground(g, w, h, '#2c3237'), box(g, '#d8d3c6', w * 0.62, 0, w * 0.38, h);
  says(g, 'ΕΡΓΑΛΕΙΑ', w * 0.2, h * 0.24, w * 0.34, 'plain', h * 0.22, '#e8e8e4'), says(g, 'ΑΘΗΝΑΣ 10', w * 0.13, h * 0.48, w * 0.2, 'plain', h * 0.12, '#cfd2d2'), says(g, 'Forza Blue', w * 0.2, h * 0.78, w * 0.34, 'plain', h * 0.24, '#f0f0ec', 800);
  box(g, '#8d9498', w * 0.42, h * 0.42, w * 0.17, h * 0.12), box(g, '#6d7478', w * 0.5, h * 0.36, w * 0.06, h * 0.3); (g.strokeStyle = '#8d8f90'), (g.lineWidth = 4), g.beginPath(), g.arc(w * 0.69, h * 0.5, h * 0.14, 0, 7), g.stroke(), says(g, 'BOSCH', w * 0.85, h * 0.5, w * 0.22, 'plain', h * 0.3, '#c2392f', 800);
}
const up = [0, 1, 2, 3, 4].map((k) => 4.6 + 3.15 * k);
const office = (f, y, s, strips) => strips.map(([a, b, n]) => [f, a, b, y + 0.95, y + 2.6, 0.04, BIG, OFFICE, n, s]);
const bosch = {
  name: 'athinas-kakourgiodikeiou bosch', at: AT, seed: 2595, levels: 6, gf: 4.6, fh: 3.15, back: 0, first: 9, paint: WHITE, slab: [0.2, 0xc9c6bd],
  ring: [[22.3, 12.8, 0], [9, 7.8, 1], [10.7, -0.6, 0], [25.8, 4.6, 2]],
  frames: { W: { wall: 1 }, B: { wall: 3 } },
  storeys: { 1: [[8.57, 'blind']], 3: [[8.92, 'blind']] },
  plain: [['W', 0, null, -0.8, 4.6, 0, 0xcbc4b2, 0.3], ['B', 0, null, -0.8, 4.6, 0, 0x8f979d]],
  panes: [['W', 1.1, 3, 0, 3.5, 0.05, DOOR], ...up.flatMap((y, k) => [...office('W', y, k + 1, [[0.9, 3.9, 2], [4.7, 7.7, 2]]), ...office('B', y, k + 1, [[1, 7.6, 4]])])],
  boxes: [['W', 0, 8.57, 4.3, 4.6, 0, 2.6, 0xb9b9b5], ['W', 0, 0.95, -0.8, 3.1, 0, 0.05, 0x8e99a6], ...[0.45, 4.3, 8.15].map((u) => ['W', u - 0.12, u + 0.12, 4.6, 20.35, 0, 0.18, 0xe2dfd6]), ['W', 0, 8.57, 20.35, 20.6, 0, 0.35, 0xc9c6bd],
    ...up.map((y) => ['W', 0.6, 8, y + 0.8, y + 0.92, 0, 0.12, 0xa89a80]), ['W', 3.95, 4.15, 8.4, 9, 0, 0.35, 0xd9d9d4]],
  boards: [['W', 3.35, 8.5, 0, 2.95, 0.07, 'tools', 0.12], ['W', 3.35, 8.5, 2.98, 4.25, 0.12, 'forza', 0.1], ['B', 1.4, 8, 0.5, 2.4, 0.04, 'orange']],
  pictures: { tools: [464, 266, tools], forza: [600, 148, forza], orange: [264, 76, (g, w, h) => { ground(g, w, h, '#8f979d'), tag(g, 6, 8, w * 0.44, h - 18, '#c0653f', '#2a2422', 5), tag(g, w * 0.52, 8, w * 0.44, h - 18, '#c0653f', '#2a2422', 27); }] },
  glows: [['W', 6, 1.3, 2.8, 2.8, 1.8, 1]],
};

/** The dark shops deep in the arcade. */
const outlet = (g, w, h) => { ground(g, w, h, '#15161a'), box(g, '#d9d5d0', w * 0.04, h * 0.04, w * 0.92, h * 0.42), says(g, 'OUTLET', w / 2, h * 0.13, w * 0.8, 'plain', h * 0.14, '#b52a34', 800), says(g, 'BRAND', w * 0.58, h * 0.26, w * 0.6, 'plain', h * 0.11, '#1c1c20', 800), says(g, 'LOCKER', w * 0.58, h * 0.38, w * 0.6, 'plain', h * 0.11, '#1c1c20', 800), hung(g, w * 0.04, h * 0.52, w * 0.9, h * 0.42, 22, ['#8a8d94', '#3a4252', '#b9b4aa', '#6a3034'], 12); };
const crimson = (g, w, h) => { ground(g, w, h, '#17161a'), box(g, '#a01f30', 0, h * 0.02, w, h * 0.24), scrawl(g, w * 0.12, h * 0.08, w * 0.74, h * 0.1, '#e8cdd0', 6, 4), hung(g, 0, h * 0.34, w, h * 0.55, 34, ['#7a7d84', '#a8434a', '#c9c4ba', '#2f3b52'], 15); };
function rearB(g, w, h) { // the back has an open passage behind its pillars; here it is drawn on the wall
  ground(g, w, h, '#4c463e'); box(g, '#c9b894', w * 0.06, h * 0.1, w * 0.07, h * 0.9), box(g, '#b06a32', w * 0.14, h * 0.24, w * 0.11, h * 0.62), tag(g, w * 0.15, h * 0.36, w * 0.09, h * 0.34, '#3f7f5c', '#1d2a22', 5);
  box(g, '#b5341f', w * 0.38, h * 0.2, w * 0.06, h * 0.72), box(g, '#1a1512', w * 0.39, h * 0.3, w * 0.04, h * 0.6), box(g, '#b9a45c', w * 0.45, h * 0.32, w * 0.07, h * 0.45), ribs(g, w * 0.53, h * 0.24, w * 0.08, h * 0.66, '#5a5a4c', '#3c3c32');
  box(g, '#c9b894', w * 0.72, h * 0.1, w * 0.12, h * 0.9), scrawl(g, w * 0.73, h * 0.3, w * 0.09, h * 0.3, '#2c2826', 13, 3), box(g, '#2a2622', w * 0.86, h * 0.2, w * 0.12, h * 0.8);
  for (const x of [0, 0.335, 0.64, 0.985]) box(g, '#d2c8b0', w * x, 0, w * 0.02, h);
}
const strips = [[0.8, 7.4, 4], [8.8, 15.4, 4], [16.4, 23, 4], [24.2, 30.4, 4]];
const arcade = {
  name: 'athinas-kakourgiodikeiou arcade', at: AT, seed: 2596, levels: 6, gf: 4.6, fh: 3.15, back: 0, first: 9, paint: 0xcfccc3, slab: [0.2, 0xc2bfb6],
  ring: [[17.1, -31.1, 0], [21.9, -29, 0], [26.5, -26.5, 0], [28.4, -25.6, 0], [37, -21.4, 2], [33.5, -15.3, 2], [25.8, 4.6, 0], [10.7, -0.6, 1]],
  frames: { W: { wall: 7 }, B: { wall: 5 }, C: { wall: 4 }, I: { wall: 7, from: [0, -4], to: [31.16, -4] }, a: { wall: 7, from: [0, 0], to: [0, -4] }, z: { wall: 7, from: [31.16, -4], to: [31.16, 0] } },
  storeys: { 4: [[7.03, 'blind']], 5: [[21.34, 'blind']], 7: [[31.16, 'blind']] },
  plain: [['I', 0, null, -0.8, 4.6, 0, 0x8b867c], ['a', 0, null, -0.8, 4.6, 0, 0xa8a398], ['z', 0, null, -0.8, 4.6, 0, 0xa8a398], ['B', 0, null, -0.8, 4.6, 0, 0xcbb98f], ['C', 0, null, -0.8, 4.6, 0, 0xcbb98f]],
  panes: [['I', 0.8, 4, 0, 3.2, 0.05, BIG, SMALL], ['I', 4.6, 7.6, 0, 3.2, 0.05, BIG, OFFICE], ['I', 16.6, 18.6, 0, 3, 0.05, DOOR], ['I', 19, 21.6, 0, 3, 0.05, SHOP, SMALL], ['I', 22.6, 26, 0, 3.2, 0.05, BIG, SMALL], ['I', 26.6, 30.4, 0, 3.2, 0.05, BIG, CLOTHES],
    ...up.flatMap((y, k) => [...office('W', y, k + 1, strips), ...office('B', y, k + 1, [[0.8, 9.6, 5], [11.2, 20.4, 5]])])],
  boxes: [...[0, 11, 21.6, 30.5].map((u) => ['W', u, u + 0.66, -0.8, 4.6, -0.8, 0, 0xc6c1b4]), ['W', 0, 31.16, 4.05, 4.6, -0.35, 0.02, 0xcfccc3], ['W', 0, 31.16, 20.35, 20.6, 0, 1, 0xa39a86], ['B', 0, 21.34, 20.35, 20.6, 0, 0.6, 0xc2b695], ['B', 0, 21.34, 4.4, 4.62, 0, 0.3, 0xcbb98f],
    ...[[7.7, 5], [15.5, 8.2], [23.1, 8.2], [7.7, 14.6]].map(([u, y]) => ['W', u, u + 0.85, y, y + 0.6, 0.02, 0.4, 0xd9d8d2]), ...[[9.8, 5.2], [10, 11.4]].map(([u, y]) => ['B', u, u + 0.95, y, y + 0.7, 0.02, 0.45, 0xd2cfc4]), ['W', 11.8, 12.6, 0, 1.7, -0.6, -0.1, 0xd9b51f]],
  floors: [['W', [[0, 0], [31.16, 0], [31.16, -4.02], [0, -4.02]], 4.5, false, 0x9b978d]],
  cloths: [['W', 22.4, 25.6, 4.3, 1.9, 0.9, 0xcfc4ac], ['W', 25.8, 30.3, 4.3, 2, 1, 0x2f5788]],
  boards: [['I', 8, 11.4, 0, 3.6, 0.06, 'crimson', 0.15], ['I', 12, 16.2, 0, 3.6, 0.06, 'outlet', 0.15], ['I', 19, 21.6, 3.05, 3.6, 0.07, 'dim', 0.1], ['I', 22.6, 26, 3.25, 3.9, 0.07, 'orange', 0.15], ['W', 15.4, 18, 4.3, 5, 0.1, 'exile', 0.4], ['B', 0.05, 21.29, 0, 3.9, 0.04, 'rear']],
  pictures: { crimson: [238, 252, crimson], outlet: [252, 216, outlet], dim: [180, 38, (g, w, h) => { ground(g, w, h, '#2a2622'), scrawl(g, 16, 8, w - 32, h - 16, '#c9c0a8', 5, 3); }], orange: [220, 42, (g, w, h) => { ground(g, w, h, '#c9602a'), scrawl(g, 20, 9, w - 40, h - 18, '#f0dcc4', 9, 3); }], exile: plate(240, 64, '#1d3a30', [['EXILE', 0.54, 'plain', 48, '#e8ece6']]), rear: [600, 110, rearB] },
  glows: [['I', 14, 1.3, 3, 3, 1.8, 1], ['I', 24.4, 1.3, 3, 3, 1.8, 1], ['I', 20.3, 1.3, 3, 2, 1.8, 0.8]],
  street: [['clear', 'W', 5, 5.8, 1.5, 'tree'], ['clear', 'W', 14.5, 5.8, 1.5, 'tree'], ...[6, 12.5, 18.5].map((u) => ['pine', 'W', u, 5.8, 1.25]), ...[2, 4, 8, 10, 14.5, 16.5].map((u) => ['bollard', 'W', u, 6.1])],
};

const BLUE = 0xa8b8ca, FRAME = 0xe0dfd9, TEAL = 0x86a8a2;
const jamb = (f, a, b, y0, y1) => [[f, a - 0.22, a, y0, y1, 0, 0.12, FRAME], [f, b, b + 0.22, y0, y1, 0, 0.12, FRAME], [f, a - 0.35, b + 0.35, y1, y1 + 0.28, 0, 0.22, FRAME], [f, a - 0.22, b + 0.22, y0 - 0.9, y0, 0, 0.08, FRAME]];
const south = [[1.3, 2.7], [5.5, 6.9], [9.4, 10.8]], west = [[1, 2.4], [4.8, 6.2], [8.8, 10.2], [12.6, 14]];
const slats = (g, w, h) => ribs(g, 0, 0, w, h, '#c4c6c6', '#96999a');
const blue = {
  name: 'athinas-kakourgiodikeiou blue', at: AT, seed: 2594, levels: 2, gf: 5, fh: 5.2, back: 0, first: 9, paint: BLUE, slab: [0.2, 0xc4c6c6],
  ring: [[16.2, 27.6, 1], [5.7, 22.8, 1], [9, 7.8, 0], [22.3, 12.8, 2]],
  frames: { S: { wall: 0 }, W: { wall: 1 }, B: { wall: 3 } },
  storeys: { 0: [[11.55, 'blind']], 1: [[15.36, 'blind']], 3: [[16.01, 'blind']] },
  plain: [['S', 0, null, -0.8, 5, 0, 0x9fafc0], ['W', 0, 7.2, -0.8, 5, 0, 0xcdc9be, 0.3], ['W', 7.2, null, -0.8, 5, 0, 0x9fafc0], ['B', 0, null, -0.8, 5, 0, 0x9fafc0]],
  panes: [['S', 0.5, 2, 0.2, 2.8, 0.05, SHOP, CLOTHES], ['S', 2.1, 3.5, 0, 2.8, 0.05, DOOR], ['S', 5, 6.7, 0.7, 2.9, 0.05, SHOP, CLOTHES], ['S', 8, 11.1, 0.3, 4, 0.05, BIG, CLOTHES, 2],
    ['W', 8.3, 10.1, 0.3, 3.1, 0.05, BIG, CLOTHES], ['W', 10.4, 12.2, 0.3, 3.1, 0.05, BIG, CLOTHES], ['W', 12.8, 14.8, 0.3, 3.1, 0.05, BIG, CLOTHES], ['W', 3.6, 7, 0.3, 3, 0.05, BIG, CLOTHES], ['B', 3, 4.2, 6.6, 9, 0.05, BIG, OFFICE, 1, 1], ['B', 9, 10.2, 6.6, 9, 0.05, BIG, OFFICE, 1, 1]],
  boxes: [['S', 0.5, 3.5, 3.3, 3.75, 0, 0.05, TEAL], ['S', 5, 6.7, 3.3, 3.7, 0, 0.05, TEAL], ['W', 8.3, 14.8, 3.4, 3.85, 0, 0.05, TEAL], ['S', 3.8, 11.55, -0.8, 0.28, 0, 0.1, 0xb5ad98], ['W', 7.3, 15.36, -0.8, 0.25, 0, 0.12, 0xc9c5ba],
    ['S', -0.05, 11.55, 4.72, 5, 0, 1.6, 0xbfc3c4], ['W', 0, 15.36, 4.72, 5, 0, 2.6, 0xbfc3c4], ['S', 0, 11.55, 10.2, 10.6, 0, 0.7, FRAME], ['W', 0, 15.36, 10.2, 10.6, 0, 0.7, FRAME], ['S', 0, 11.55, 9.7, 10.2, 0, 0.15, FRAME], ['W', 0, 15.36, 9.7, 10.2, 0, 0.15, FRAME],
    ...south.flatMap(([a, b]) => jamb('S', a, b, 6.3, 8.9)), ...west.flatMap(([a, b]) => jamb('W', a, b, 6.3, 8.9)),
    ...[0.05, 3.75, 7.9].map((u) => ['S', u, u + 0.5, 5, 9.7, 0, 0.1, FRAME]), ...[3.2, 7.2, 11.1, 14.8].map((u) => ['W', u, u + 0.5, 5, 9.7, 0, 0.1, FRAME]), ['S', 4.7, 7.7, 5.95, 6.15, 0.1, 1, 0xd0d2d0],
    ['W', 0.9, 1.2, -0.8, 4.2, 0, 0.18, 0xdad5c8], ['W', 2.75, 3.1, -0.8, 4.2, 0, 0.18, 0xdad5c8], ['W', 0.9, 3.1, 4.2, 4.45, 0, 0.2, 0xdad5c8]],
  rails: [['S', 4.75, 7.65, 6.15, 0.95, 0.95, 'ornate', 0x2b2c2e]],
  boards: [['W', 1.2, 2.75, 0, 4.2, 0.06, 'teal'], ['W', 3.4, 7.2, 3.65, 4.68, 0.14, 'optimal', 0.12], ['W', 3.6, 7, 3.05, 3.6, 0.07, 'slats'], ['S', 2, 3.5, 2.85, 3.28, 0.07, 'noname', 0.3], ['W', 12.8, 14.8, 3.12, 3.38, 0.07, 'noname', 0.3], ['W', 7.4, 8.05, 0.9, 2.5, 0.08, 'poster'],
    ...south.map(([a, b]) => ['S', a, b, 6.3, 8.9, 0.05, 'slats']), ...west.map(([a, b]) => ['W', a, b, 6.3, 8.9, 0.05, 'slats'])],
  pictures: { slats: [80, 130, slats], noname: plate(190, 52, '#8f979c', [['NO NAME', 0.52, 'plain', 32, '#f4f5f4']]), optimal: plate(418, 114, '#dedbd3', [['optimaal', 0.42, 'plain', 72, '#17171a'], ['ATHENS', 0.83, 'plain', 16, '#3a3a3c']]),
    teal: [116, 315, (g, w, h) => { ground(g, w, h, '#1c2322'), box(g, '#1f7f86', w * 0.08, h * 0.03, w * 0.84, h * 0.14), says(g, 'NO NAME', w / 2, h * 0.1, w * 0.6, 'plain', 14, '#d9ecec'); for (let x = 0.1; x < 0.92; x += 0.09) box(g, '#46504e', w * x, h * 0.2, 3, h * 0.78); box(g, '#46504e', 0, h * 0.58, w, 4); }],
    poster: [60, 148, (g, w, h) => { ground(g, w, h, '#5f8fae'), box(g, '#8fb4c9', 0, 0, w, h * 0.3), box(g, '#e4ecef', w * 0.12, h * 0.66, w * 0.7, 5), box(g, '#e4ecef', w * 0.12, h * 0.74, w * 0.5, 4); }] },
  glows: [['W', 5.3, 1.3, 3, 2.6, 1.9, 1.2], ['W', 11.5, 1.3, 3, 4, 1.9, 1.2], ['S', 2, 1.3, 3, 2.6, 1.9, 1.2], ['S', 9.5, 1.3, 3, 2.6, 1.9, 1.2]],
  street: [['pine', 'W', 1.5, 5.6, 1.25], ['pine', 'W', 9.6, 5.2, 1.15], ...[2, 4.2, 6.4, 8.6].map((u) => ['bollard', 'S', u, 1.7])],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '14_26': { 12785: pop, 13386: cream }, '15_26': { 2595: bosch, 2596: arcade, 2594: blue } };
