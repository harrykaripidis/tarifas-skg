// Σταδίου with Αιόλου. Measured on Mapillary 856175280736305, 1201913188712569, 847892288142004 and 867968942275794 (December 2025), 653002483350609 and 1324523598103152 (June 2023), and on 517871273496320, 1144897429714497, 158037193539316 and 464901435655591 (August 2022) for what buses hid later.
// The block under ochre sheeting between the two streets is missing here because the map has no house there, only pavement. The trees that the map has in its place are cleared as far as a front reaches; its kerb railing is out of reach.
// The trees are of the kind that keeps its leaves: the photographs of December show them full.
import { BIG, CLOTHES, DOOR, OFFICE, SHOP, SMALL, ground, plate, says } from './draw.js';

const AT = [-519, -856];
const scrawl = (g, x, y, w, col, thick) => { (g.strokeStyle = col), (g.lineWidth = thick), g.beginPath(), g.moveTo(x, y); for (let k = 1; k <= 14; k++) g.lineTo(x + (w * k) / 14, y + Math.sin(k * 2.3) * thick * 2.2); g.stroke(); };
const slats = (g, x, y, w, h, col, dark) => { (g.fillStyle = col), g.fillRect(x, y, w, h), (g.fillStyle = dark); for (let k = y + 4; k < y + h; k += 7) g.fillRect(x, k, w, 2); };
const box = (g, x, y, w, h, col) => ((g.fillStyle = col), g.fillRect(x, y, w, h));

const STONE = 0xd6cabb, RIBS = 0xb9bbbb;
function snack(g, w, h) {
  ground(g, w, h, '#17191a'), box(g, 0, h * 0.4, w * 0.62, h * 0.1, '#77756e'), slats(g, w * 0.04, h * 0.5, w * 0.56, h * 0.5, '#565248', '#403d36');
  box(g, w * 0.64, h * 0.1, w * 0.34, h * 0.4, '#8a6a2c'), (g.fillStyle = '#3a2a14'), g.beginPath(), g.arc(w * 0.81, h * 0.28, w * 0.07, Math.PI, 0), g.fill();
  box(g, w * 0.64, h * 0.52, w * 0.34, h * 0.48, '#2a1d12'), box(g, w * 0.66, h * 0.56, w * 0.3, h * 0.1, '#e0a648'), box(g, w * 0.66, h * 0.76, w * 0.3, h * 0.22, '#a9824a');
}
function hall(g, w, h) {
  ground(g, w, h, '#15171a'), box(g, w * 0.02, h * 0.12, w * 0.2, h * 0.46, '#5a4620');
  for (let k = 0; k < 4; k++) box(g, w * (0.26 + 0.18 * k), h * 0.04, 4, h * 0.5, '#3c4144');
  box(g, w * 0.18, h * 0.5, w * 0.26, h * 0.1, '#0c0c0d'), scrawl(g, w * 0.21, h * 0.55, w * 0.2, '#c9b9a0', 3), box(g, w * 0.2, h * 0.62, w * 0.22, h * 0.36, '#2e4a35'), box(g, w * 0.2, h * 0.62, w * 0.22, h * 0.03, '#8fe0a2');
  for (const x of [0.52, 0.68]) box(g, w * x, h * 0.6, w * 0.14, h * 0.4, '#8d918f'), box(g, w * (x + 0.015), h * 0.62, w * 0.11, h * 0.36, '#22282a');
}
function bakery(g, w, h) {
  ground(g, w, h, '#6e1613');
  for (let k = 0; k < 4; k++) { const x = w * (0.03 + 0.18 * (k % 2)), y = h * (k < 2 ? 0.05 : 0.29); box(g, x, y, w * 0.16, h * 0.21, '#d9cfba'), (g.fillStyle = '#b57a34'), g.beginPath(), g.ellipse(x + w * 0.08, y + h * 0.07, w * 0.055, h * 0.035, 0, 0, 7), g.fill(), says(g, ['1.10', '0.95', '0.90', '0.30'][k], x + w * 0.08, y + h * 0.155, w * 0.14, 'plain', h * 0.06, '#3a2a20'); }
  box(g, w * 0.41, h * 0.02, w * 0.57, h * 0.55, '#e8b90f'), scrawl(g, w * 0.48, h * 0.27, w * 0.42, '#4a3208', 4), scrawl(g, w * 0.6, h * 0.42, w * 0.18, '#4a3208', 3);
  box(g, w * 0.03, h * 0.54, w * 0.35, h * 0.06, '#c98d4d'), box(g, 0, h * 0.62, w, h * 0.38, '#3a160f'), box(g, w * 0.04, h * 0.65, w * 0.92, h * 0.14, '#f0cd77'), box(g, w * 0.04, h * 0.82, w * 0.92, h * 0.16, '#a5641f');
  for (let k = 0; k < 16; k++) box(g, w * (0.06 + 0.056 * k), h * 0.72, w * 0.04, h * 0.055, k % 3 ? '#a8641f' : '#d9a04a');
}
const floors = [0, 1, 2, 3, 4, 5, 6].map((k) => 8 + 2.55 * k);
const bay = (f, a, z, n) => floors.map((y) => [f, a, z, y + 1.05, y + 2.35, 0.04, BIG, OFFICE, n]);
const ribs = (f, a, z) => floors.map((y) => [f, a, z, y + 0.12, y + 0.92, 0, 0.1, RIBS]);
const corner = {
  name: 'stadiou-aiolou corner', at: AT, seed: 31318, levels: 8, gf: 8, fh: 2.55, back: 0, first: 9, sun: true, paint: STONE, slab: [0.2, 0xcfc3b4],
  ring: [[-4.3, 39.9, 2], [-2.7, 31.1, 0], [-6.9, 24.8, 0], [3, 18, 1], [13.6, 33.7, 1], [13.4, 36.7, 1], [12.4, 43, 0]],
  frames: { S: { wall: 3 }, C: { wall: 4 }, L: { wall: 5 } },
  storeys: { 3: [[18.92, 'blind']], 4: [[3.01, 'blind']], 5: [[6.4, 'blind']] },
  plain: [['S', 0, null, -0.8, 8, 0, 0x3a3835], ['C', 0, null, -0.8, 8, 0, 0x3a3835], ['L', 0, null, -0.8, 8, 0, 0x3a3835]],
  panes: [
    ...bay('S', 0.3, 5.1, 3), ...bay('S', 6.2, 11.6, 4), ...bay('S', 12.7, 17.9, 4), ...bay('C', 0.25, 2.76, 2), ...bay('L', 0.4, 6, 4),
    ['S', 0.3, 5.2, 5.25, 7.1, 0.04, BIG, OFFICE, 2], ['S', 6.1, 11.7, 5.25, 7.1, 0.04, BIG, OFFICE, 2], ['S', 12.6, 18, 5.25, 7.1, 0.04, BIG, OFFICE, 2], ['C', 0.25, 2.76, 5.25, 7.1, 0.04, BIG, OFFICE, 1], ['L', 0.4, 6, 5.25, 7.1, 0.04, BIG, OFFICE, 2],
    ['C', 0.3, 2.7, 0.1, 4.2, 0.05, SHOP, SMALL], ['L', 0.5, 5.9, 0.1, 4.2, 0.05, SHOP, SMALL, 2],
  ],
  boxes: [
    ...[['S', 18.92], ['C', 3.01], ['L', 6.4]].flatMap(([f, w]) => [[f, 0, w, 4.4, 5.2, 0, 0.45, STONE], [f, 0, w, 7.1, 8, 0, 0.45, STONE], [f, 0, w, 25.7, 26.5, -0.3, 0.2, STONE]]),
    ...[[5.2, 0.8], [11.75, 0.8], [18.1, 0.8]].map(([u, w]) => ['S', u, u + w, -0.8, 4.4, 0, 0.42, 0xc9bfb1]), ['S', 0, 0.3, -0.8, 4.4, 0, 0.42, 0xc9bfb1], ['L', 5.95, 6.38, -0.8, 4.4, 0, 0.42, 0xc9bfb1],
    ['S', 5.25, 6.05, 8, 25.7, 0, 0.22, RIBS], ['S', 11.75, 12.55, 8, 25.7, 0, 0.22, RIBS],
    ...ribs('S', 0.3, 5.1), ...ribs('S', 6.2, 11.6), ...ribs('S', 12.7, 17.9), ...ribs('C', 0.25, 2.76), ...ribs('L', 0.4, 6),
    ...[[0.8, 0], [1.7, 0], [3.8, 0], [9, 0], [4, 1], [6.6, 1], [10.4, 1], [13, 1], [17, 1]].map(([u, k]) => ['S', u, u + 0.75, floors[k] + 0.35, floors[k] + 0.9, 0.12, 0.45, 0xd9d8d2]),
  ],
  boards: [['S', 0.32, 5.18, 0, 4.38, 0.06, 'stadiou-aiolou snack', 0.25], ['S', 6.02, 11.73, 0, 4.38, 0.06, 'stadiou-aiolou hall', 0.12], ['S', 12.57, 18.08, 0, 4.38, 0.06, 'stadiou-aiolou bakery', 0.5]],
  pictures: { 'stadiou-aiolou snack': [486, 438, snack], 'stadiou-aiolou hall': [571, 438, hall], 'stadiou-aiolou bakery': [551, 438, bakery] },
  glows: [['S', 15.3, 1.2, 3, 2.8, 2, 1.2]],
};

const PINK = 0xcfae98, PALE = 0xded3c2, NET = 0x1c9478, POLE = 0xc4d6d0;
const high = [0, 1, 2, 3].map((k) => 5.2 + 3.4 * k);
const netted = {
  name: 'stadiou-aiolou netted', at: AT, seed: 31297, levels: 5, gf: 5.2, fh: 3.4, back: 0, first: 9, sun: false, paint: PINK, slab: [0.2, PALE],
  ring: [[-17, 10.2, 0], [-7.2, 3.4, 1], [3, 18, 0], [-6.9, 24.8, 0]],
  frames: { S: { wall: 1 } },
  storeys: { 1: [[17.79, 'blind']] },
  plain: [['S', 0, null, -0.8, 5.2, 0, PINK]],
  panes: [...high.flatMap((y) => [1.3, 4.5, 8.1, 11.7, 14.9].map((u) => ['S', u, u + 1.5, y + 0.5, y + 2.8, 0.04, BIG, OFFICE, 2])), ['S', 1.2, 5.6, 0.2, 3.9, 0.05, SHOP, SMALL, 2], ['S', 7.4, 10.3, 0, 3.6, 0.05, DOOR], ['S', 12, 16.6, 0.2, 3.9, 0.05, SHOP, SMALL, 2]],
  boxes: [
    ...high.map((y) => ['S', 0, 17.79, y - 0.15, y + 0.15, 0, 0.35, PALE]), ['S', 0, 17.79, 18.5, 19, 0, 0.7, PALE], ['S', 0, 17.79, 19, 19.7, -0.3, 0, PINK],
    ...[0.5, 3.9, 10.9, 16.6].map((u) => ['S', u, u + 0.6, 19, 20.4, -0.35, 0.05, PALE]), ...[0.2, 3.5, 7.1, 10.4, 13.9, 17].map((u) => ['S', u, u + 0.5, 5.35, 18.5, 0, 0.14, PALE]),
    ...[0.05, 3.6, 7.1, 10.7, 14.2, 17.66].map((u) => ['S', u, u + 0.08, -0.3, 18.9, 1.24, 1.32, POLE]), ...[2.2, 4.4, 6.6, 8.8, 11, 13.2, 15.4, 17.6].map((y) => ['S', 0.05, 17.74, y, y + 0.07, 1.25, 1.31, POLE]),
  ],
  boards: [], pictures: {},
  rails: [['S', 0.05, 17.74, 1.6, 17.2, 1.18, 'net', NET]],
  street: [['clear', 'S', 9.59, 22.07, 1.5, 'tree'], ['clear', 'S', 13.86, 28.71, 1.5, 'tree'], ['clear', 'S', -4.57, 18.76, 5.6],
    ['orange', 'S', 6.2, 3, 1.6], ['orange', 'S', 14.7, 3, 1.5]],
};

const MARBLE = 0xcdc4b8, GREY = 0xa9a59f;
const rows = [0, 1, 2, 3, 4, 5].map((k) => 6.4 + 2.6 * k);
function posters(g, w, h) { // the shop behind these windows sells by poster: here they are strokes, as no word of them is certain
  ground(g, w, h, '#4b4f52'); const n = 14, b = w / n;
  for (let k = 0; k < n; k++) { box(g, k * b + 3, 4, b - 6, h - 8, ['#7d3a34', '#a89f92', '#6f3532', '#8c8478', '#84503a'][k % 5]); for (let j = 0; j < 4; j++) box(g, k * b + b * 0.2, h * (0.14 + 0.2 * j), b * (0.4 + 0.2 * (j % 2)), h * 0.08, k % 5 === 1 || k % 5 === 3 ? '#8a3a33' : '#b99a55'); }
}
function passage(g, w, h) {
  ground(g, w, h, '#1a1b1d'), slats(g, 0, h * 0.24, w * 0.13, h * 0.76, '#8b8c8b', '#666766'), box(g, w * 0.16, h * 0.08, w * 0.32, h * 0.26, '#3b3e41'), box(g, w * 0.55, h * 0.24, w * 0.4, h * 0.06, '#4c2744');
  (g.fillStyle = '#6d6a64'), g.beginPath(), g.moveTo(w * 0.3, h), g.lineTo(w * 0.45, h * 0.8), g.lineTo(w * 0.75, h * 0.8), g.lineTo(w * 0.95, h), g.fill(), box(g, w * 0.86, h * 0.42, w * 0.08, h * 0.46, '#d8b23a');
}
const shutter = (g, w, h) => (ground(g, w, h, '#1b1c1e'), slats(g, w * 0.04, h * 0.3, w * 0.92, h * 0.7, '#5b5a57', '#403f3d'));
const office = {
  name: 'stadiou-aiolou office', at: AT, seed: 31307, levels: 8, gf: 6.4, fh: 2.6, back: 0, first: 9, sun: true, paint: GREY, slab: [0.2, MARBLE],
  ring: [[-26.7, -3.6, 0], [-16.6, -10.5, 1], [-7.2, 3.4, 0], [-17, 10.2, 0]],
  frames: { S: { wall: 1 } },
  storeys: { 1: [[16.8, 'blind']] },
  plain: [['S', 0, null, -0.8, 6.4, 0, 0x37352f]],
  panes: [...rows.slice(1).map((y) => ['S', 0.8, 16, y + 0.45, y + 2.4, 0.04, BIG, OFFICE, 14]), ['S', 5.2, 8, 0.1, 4.7, 0.05, SHOP, SMALL]],
  boxes: [
    ['S', 0, 0.75, -0.8, 25.2, 0, 0.4, MARBLE], ['S', 16.05, 16.79, -0.8, 25.2, 0, 0.4, MARBLE], ['S', 0.75, 16.05, 4.8, 5.4, 0, 0.42, MARBLE], ['S', 0.75, 16.05, 5.5, 6.5, 0, 0.3, MARBLE],
    ...rows.slice(1).map((y) => ['S', 0.75, 16.05, y - 0.25, y + 0.4, 0, 0.2, MARBLE]), ['S', 0.75, 16.05, 21.7, 22.4, 0, 0.3, MARBLE], ['S', 0.75, 16.05, 22.4, 24.1, 0, 0.03, 0x2c2a2d], ['S', 0.75, 16.05, 24.1, 25, -0.3, 0.3, MARBLE],
    ['S', 4.4, 5.1, -0.8, 4.8, 0, 0.35, MARBLE], ['S', 8.1, 9, -0.8, 4.8, 0, 0.35, MARBLE],
    ...[[2.2, 1], [5.8, 1], [7.6, 1], [1.4, 2], [5.2, 2], [7.4, 2], [10.4, 2], [14.4, 2], [2, 3], [4.8, 3], [8.6, 3], [11.6, 3], [14.6, 3], [4.6, 4], [7.6, 4], [10.8, 4], [13.6, 4], [2.2, 5], [6, 5], [7.8, 5], [11.8, 5], [14.8, 5]].map(([u, k]) => ['S', u, u + 0.7, rows[k] + 0.4, rows[k] + 0.95, 0.06, 0.45, 0xc9c8c2]),
    ['S', -0.4, 4.4, 2.72, 2.85, 1.5, 3.1, 0xd4d2c6], ['S', -0.3, -0.2, -0.3, 2.72, 1.6, 1.7, 0x26282a], ['S', 4.2, 4.3, -0.3, 2.72, 1.6, 1.7, 0x26282a], ['S', 1.2, 2.9, 0.42, 0.5, 1.6, 2, 0x26282a],
  ],
  cloths: [['S', 9.3, 13.4, 4.75, 1.1, 0.4, 0xc4552b]],
  boards: [['S', 0.77, 4.38, 0, 4.78, 0.06, 'stadiou-aiolou passage', 0.1], ['S', 9.02, 16.03, 0, 4.78, 0.06, 'stadiou-aiolou shutter'], ['S', 0.8, 16, 6.55, 8.7, 0.05, 'stadiou-aiolou posters', 0.05], ['S', 0.1, 3, 5.6, 6.35, 0.46, 'stadiou-aiolou coffee', 0.25]],
  pictures: { 'stadiou-aiolou passage': [324, 430, passage], 'stadiou-aiolou shutter': [420, 287, shutter], 'stadiou-aiolou posters': [700, 100, posters], 'stadiou-aiolou coffee': plate(319, 82, '#a31f22', [['COFFEE LAND', 0.52, 'slab', 40, '#efcf3f']]) },
  street: [['orange', 'S', 5.4, 3, 1.6]],
};

const CREAM = 0xdcc592, WHITE = 0xd3cbbf;
function sfera(g, w, h) {
  ground(g, w, h, '#121315'), box(g, w * 0.03, h * 0.03, w * 0.94, h * 0.24, '#23282a'), says(g, '( Sfera )', w * 0.5, h * 0.37, w * 0.4, 'slab', h * 0.12, '#f3f1ec', 600);
  box(g, w * 0.03, h * 0.47, w * 0.22, h * 0.5, '#30363a'), box(g, w * 0.75, h * 0.47, w * 0.22, h * 0.5, '#30363a'), box(g, w * 0.28, h * 0.47, w * 0.44, h * 0.53, '#2a201b');
  for (let k = 0; k < 7; k++) box(g, w * (0.31 + 0.055 * k), h * 0.68, w * 0.035, h * 0.18, ['#7c2f2a', '#b7a58c', '#43474e'][k % 3]), box(g, w * (0.32 + 0.055 * k), h * 0.5, w * 0.02, h * 0.015, '#ffe3ad');
  for (const x of [0.1, 0.18, 0.82, 0.9]) box(g, w * x, h * 0.62, w * 0.03, h * 0.3, '#b9b3a8');
}
function gate(g, w, h) {
  ground(g, w, h, '#d8d3c8'), box(g, w * 0.06, h * 0.03, w * 0.88, h * 0.22, '#3a3b3a'), (g.strokeStyle = '#d8d3c8'), (g.lineWidth = 3), g.beginPath();
  for (let k = 0; k < 9; k++) g.moveTo(w * (0.1 + 0.1 * k), h * 0.03), g.lineTo(w * (0.1 + 0.1 * k), h * 0.25); g.moveTo(w * 0.06, h * 0.14), g.lineTo(w * 0.94, h * 0.14), g.stroke();
  for (const x of [0.06, 0.52]) { box(g, w * x, h * 0.31, w * 0.42, h * 0.45, '#33352f'), g.beginPath(); for (let k = 1; k < 5; k++) g.moveTo(w * (x + 0.084 * k), h * 0.31), g.lineTo(w * (x + 0.084 * k), h * 0.76); g.stroke(), g.beginPath(), g.ellipse(w * (x + 0.21), h * 0.5, w * 0.09, h * 0.07, 0, 0, 7), g.stroke(); }
  box(g, w * 0.49, h * 0.28, 3, h * 0.72, '#8f8a80');
}
const up = [0, 1, 2].map((k) => 8.2 + 3.25 * k);
const shop = {
  name: 'stadiou-aiolou sfera', at: AT, seed: 31302, levels: 5, gf: 8.2, fh: 3.25, back: 0, first: 9, sun: true, paint: CREAM, slab: [0.2, WHITE],
  ring: [[-34, -13.9, 0], [-23.8, -20.9, 1], [-16.6, -10.5, 0], [-26.7, -3.6, 2]],
  frames: { S: { wall: 1 } },
  storeys: { 1: [[12.68, 'blind']] },
  plain: [['S', 0, null, -0.8, 8.2, 0, WHITE]],
  panes: [
    ...up.flatMap((y) => [[1.4, 2.7], [4.1, 5.1], [5.8, 6.8], [7.5, 8.5], [9.9, 11.2]].map(([a, z]) => ['S', a, z, y + 0.7, y + 2.5, 0.04, BIG, OFFICE, 2])),
    ...[[1.4, 2.7], [4.1, 5.1], [5.8, 6.8], [7.5, 8.5], [9.9, 11.2]].map(([a, z]) => ['S', a, z, 18.5, 20.2, 0.04, BIG, OFFICE, 2]),
    ['S', 1.3, 2.8, 5.9, 7.2, 0.04, BIG, OFFICE, 2], ['S', 4.4, 8.2, 5.9, 7.2, 0.04, BIG, OFFICE, 4], ['S', 9.8, 11.3, 5.9, 7.2, 0.04, BIG, OFFICE, 2], ['S', 0.9, 2.2, 0.3, 2.85, 0.05, SHOP, CLOTHES],
  ],
  boxes: [
    ['S', 0, 12.68, 8, 8.35, 0, 0.3, WHITE], ['S', 0, 12.68, 17.95, 18.3, 0, 0.4, WHITE], ['S', 0, 12.68, 21, 21.7, 0, 0.9, WHITE], ['S', 0.3, 12.3, 21.7, 22.7, -0.3, 0, CREAM], ['S', 2.9, 3.7, 21.7, 23.3, -0.35, 0.1, CREAM], ['S', 8.9, 9.7, 21.7, 23.3, -0.35, 0.1, CREAM],
    ...[3.55, 5.25, 6.95, 8.65].map((u) => ['S', u, u + 0.4, 8.35, 17.95, 0, 0.2, WHITE]), ...[0.8, 2.85, 3.6, 5.3, 7, 8.65, 9.4, 11.35].map((u) => ['S', u, u + 0.32, 18.3, 21, 0, 0.24, WHITE]),
    ['S', 0.35, 2.85, 3.95, 4.25, 0, 0.35, WHITE], ['S', 8.1, 10.8, 3.95, 4.25, 0, 0.35, WHITE], ['S', 0.45, 0.8, -0.8, 3.95, 0, 0.14, WHITE], ['S', 2.35, 2.7, -0.8, 3.95, 0, 0.14, WHITE], ['S', 8.2, 8.5, -0.8, 3.95, 0, 0.14, WHITE], ['S', 10.2, 10.6, -0.8, 3.95, 0, 0.14, WHITE],
  ],
  rails: [['S', 0.9, 3.2, 8.35, 0.8, 0.28, 'bars', 0x3a3632], ['S', 9.4, 11.7, 8.35, 0.8, 0.28, 'bars', 0x3a3632]],
  boards: [['S', 3.1, 7.6, 0, 4.4, 0.06, 'stadiou-aiolou sfera', 0.4], ['S', 8.52, 10.18, 0, 3.7, 0.06, 'stadiou-aiolou gate'], ['S', 0.85, 2.3, 2.95, 3.7, 0.06, 'stadiou-aiolou grille']],
  pictures: { 'stadiou-aiolou sfera': [495, 484, sfera], 'stadiou-aiolou gate': [166, 370, gate], 'stadiou-aiolou grille': [145, 75, (g, w, h) => { ground(g, w, h, '#3a3b3a'); for (let k = 0; k <= 8; k++) box(g, (w * k) / 8 - 1, 0, 3, h, '#d8d3c8'); box(g, 0, h / 2, w, 3, '#d8d3c8'); }] },
  glows: [['S', 5.3, 1.2, 3, 2.8, 2, 1.2]],
  street: [['orange', 'S', 4.7, 3.1, 1.7]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '15_23': { 31318: corner, 31297: netted, 31307: office, 31302: shop } };
