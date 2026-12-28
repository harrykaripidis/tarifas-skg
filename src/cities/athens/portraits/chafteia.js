// Χαυτεία: Πανεπιστημίου with Πατησίων and Αιόλου, measured on panoramas of 2023 and December 2025 (Mapillary 1420690379458344, 877851598531681, 848243501159255, 2363159627197035, 278637737992363, 837260474489130, 1254214900099584, 3360766737406892, 1196916382390167).
// The places those photos came with were up to ten metres off, so heights are to about half a metre. The scribbles on the hoarding are only shapes, and the wreaths of that Christmas are left out.
import { ground, plate, says } from './draw.js';

const AT = [-476, -934];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const shine = (g, w, h, a, z) => { const f = g.createLinearGradient(0, 0, w * 0.4, h); f.addColorStop(0, a), f.addColorStop(1, z), (g.fillStyle = f), g.fillRect(0, 0, w, h); };
/** Roller shutter. */
const shutter = (g, w, h) => { ground(g, w, h, '#6d6e6e'); (g.fillStyle = '#525354'); for (let y = 0; y < h; y += 7) g.fillRect(0, y, w, 2); };

// The house of Εθνική Τράπεζα, with a shop for Christmas trees and toys below
const RED = '#93242a', CREAM = 0xf8e8c8, TRIM = 0xd5cec2, GREY = 0x85878a;
/** A window without the stone round it: that is made of boxes, since pictures shine a little at night. */
const sash = (sort, glass) => (g, w, h) => {
  ground(g, w, h, sort === 'arch' ? '#a8a298' : glass), g.save(), g.beginPath(); if (sort === 'arch') g.arc(w / 2, w / 2, w / 2, Math.PI, 0), g.lineTo(w, h), g.lineTo(0, h); else g.rect(0, 0, w, h);
  g.clip(), ground(g, w, h, glass); if (glass !== RED) shine(g, w, h, '#657c90', '#23292e'), (g.fillStyle = '#4b4539'), g.fillRect(w / 2 - 3, 0, 6, h), g.fillRect(0, h * 0.3, w, 5), g.fillRect(0, h * 0.64, w, 3), g.fillRect(0, 0, 4, h), g.fillRect(w - 4, 0, 4, h);
  g.restore();
};
function toys(g, w, h) {
  const r = dice(5); shine(g, w, h, '#3d2f22', '#17120f');
  for (let k = 0; k < 24; k++) (g.fillStyle = '#ffe9b8'), g.fillRect(w * r(), h * (0.16 + 0.1 * r()), 4, 3);
  for (const y of [0.45, 0.58, 0.7, 0.82]) { (g.fillStyle = '#cfc6b2'), g.fillRect(0, h * y, w, 3); for (let x = 4; x < w; x += 15) (g.fillStyle = ['#8d3a38', '#3f5e47', '#a58a52', '#cfc9bc', '#5f7a86', '#6d3c50'][Math.floor(6 * r())]), g.fillRect(x, h * y - 8 - 18 * r(), 7 + 8 * r(), 26); }
  (g.fillStyle = '#2c4d38'), g.beginPath(), g.moveTo(w * 0.2, h * 0.36), g.lineTo(w * 0.36, h * 0.84), g.lineTo(w * 0.04, h * 0.84), g.fill();
  for (let k = 0; k < 14; k++) (g.fillStyle = ['#e33', '#fc6', '#6cf'][k % 3]), g.fillRect(w * (0.12 + 0.16 * r()), h * (0.55 + 0.28 * r()), 4, 4);
  (g.fillStyle = '#7d7464'), g.fillRect(0, 0, w, h * 0.12), g.fillRect(0, h * 0.86, w, h * 0.14); for (const x of [0, 0.33, 0.66]) g.fillRect(w * x, 0, 7, h); g.fillRect(w - 7, 0, 7, h);
  (g.fillStyle = '#f4f1ea'), g.fillRect(w * 0.14, h * 0.15, w * 0.72, h * 0.13), says(g, 'MEGA', w * 0.28, h * 0.18, w * 0.2, 'plain', h * 0.035, '#a34a3a'), says(g, 'FTHINOPOLIS', w * 0.5, h * 0.23, w * 0.66, 'thin', h * 0.075, '#a34a3a', 700);
}
function loggia(g, w, h) {
  ground(g, w, h, '#8a2126'); (g.fillStyle = 'rgba(40,0,0,.35)'), g.fillRect(0, 0, w, h * 0.22);
  (g.fillStyle = '#d5cec2'), g.fillRect(w * 0.39, h * 0.26, w * 0.22, h * 0.74), (g.fillStyle = '#39454f'), g.fillRect(w * 0.42, h * 0.31, w * 0.16, h * 0.7), (g.fillStyle = '#5a5347'), g.fillRect(w * 0.495, h * 0.31, w * 0.01, h);
}
function gate(g, w, h) {
  ground(g, w, h, '#bdb5a6'); (g.fillStyle = '#7b6c50'), g.fillRect(w * 0.28, h * 0.16, w * 0.44, h * 0.84), (g.strokeStyle = '#57492f'), (g.lineWidth = 3);
  for (const x of [0.3, 0.41, 0.52, 0.63]) for (const y of [0.2, 0.46, 0.72]) g.strokeRect(w * x, h * y, w * 0.08, h * 0.22);
  (g.fillStyle = '#25282a'), g.fillRect(w * 0.06, h * 0.22, w * 0.13, h * 0.3), g.fillRect(w * 0.81, h * 0.22, w * 0.13, h * 0.3);
}
/** Blocks of stone with deep joints. */
const blocks = (col, joint) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = joint); for (let k = 1; k < 7; k++) g.fillRect(0, (h * k) / 7 - 2, w, 4); };
function bankName(g, w, h) {
  ground(g, w, h, '#d5cec2'), says(g, 'ΕΘΝΙΚΗ ΤΡΑΠΕΖΑ', w * 0.23, h * 0.54, w * 0.42, 'plain', h * 0.62, '#3c3a36'), says(g, 'NATIONAL BANK', w * 0.77, h * 0.54, w * 0.42, 'plain', h * 0.62, '#3c3a36');
  (g.fillStyle = '#3c3a36'), g.fillRect(w / 2 - h * 0.38, h * 0.12, h * 0.76, h * 0.76), (g.strokeStyle = '#d5cec2'), (g.lineWidth = 2), g.beginPath(), g.arc(w / 2, h / 2, h * 0.22, 0, 7), g.stroke();
}
const L1 = 5.75, L2 = 10.4, TOP = 19.5, MID = 20.9;
const axes = {
  S: [2.7, 5.2, 7.8, 12, 15.1, 26.7, 29.8, 34, 36.6, 39.1].map((u) => [u, u === 5.2 || u === 36.6]), E: [2.3, 5.3, 7.8, 10.7, 14.8, 18.8, 21.7, 24.6].map((u) => [u, false]), W: [2.4, 5.8, 9.2, 12.6].map((u) => [u, false]),
};
const shops = { S: [[2.2, 4.6], [6.2, 9], [11.8, 14.4], [27.4, 30], [32.8, 35.5], [37.3, 39.7]], E: [[1.3, 3.3], [4.3, 6.2], [6.8, 8.6], [9.7, 11.5], [17.7, 19.6], [20.3, 22.2], [22.8, 24.7]], W: [[1.6, 4.2], [5.8, 8.8], [10.4, 13]] };
const balconies = [['S', 1.8, 8.7], ['S', 33.1, 40], ['E', 3.7, 9.4], ['E', 20.3, 25.7]];
const long = { S: 41.72, E: 28.03, W: 14.81 }, every = (f) => Object.keys(long).flatMap(f);
const athinopolis = {
  name: 'chafteia-bank', at: AT, seed: 8485, levels: 4, gf: L1, fh: (TOP - L1) / 3, back: 0, first: 9, paint: CREAM,
  ring: [[-7.8, -17.4, 1], [-48.9, -24.6, 1], [-46.4, -39.2, 0], [-24.5, -35.4, 2], [-22.2, -48.3, 0], [-2.9, -45, 1]],
  frames: { S: { wall: 0 }, W: { wall: 1 }, E: { wall: 5 } },
  storeys: { 0: [[20.9, 'blind'], [41.73, 'blind']], 1: [[14.81, 'blind']], 5: [[28.03, 'blind']] },
  plain: every((f) => [[f, 0, null, -0.8, L1, 0, CREAM]]), panes: [],
  boxes: [
    ...every((f) => [[f, 0, long[f], -0.8, 0.95, 0, 0.12, GREY]]),
    // pillars of grey marble between two windows of a shop, and the pilasters over them
    ...[['S', 4.6, 6.2], ['S', 35.5, 37.3], ['E', 6.2, 6.8], ['E', 22.2, 22.8], ['E', 19.6, 20.3]].map(([f, a, z]) => [f, a, z, 0.95, 4.7, 0, 0.2, GREY]),
    ...every((f) => [0.05, long[f] - 0.75].flatMap((u) => [[f, u, u + 0.7, L2, 18.6, 0, 0.13, TRIM]])), ...[10, 16.9, 24.3, 31.8].map((u) => ['S', u - 0.35, u + 0.35, L2, 18.6, 0, 0.13, TRIM]), ...[4.1, 9.2, 12.7, 16.8].map((u) => ['E', u - 0.35, u + 0.35, L2, 18.6, 0, 0.13, TRIM]),
    // the stone round the windows
    ...every((f) => axes[f].flatMap(([u]) => [[f, u - 0.86, u + 0.86, 6.2, 9.3, 0, 0.06, TRIM], [f, u - 0.45, u + 0.45, 9.3, 9.5, 0, 0.06, TRIM], [f, u - 0.74, u + 0.74, 10.65, 13.45, 0, 0.06, TRIM], [f, u - 0.92, u + 0.92, 13.5, 13.75, 0, 0.24, TRIM], [f, u - 0.62, u + 0.62, 15.55, 17.68, 0, 0.06, TRIM]])),
    // the middle, which stands forward with a loggia on every floor
    ...[[-4.4, -2.7], [2.7, 4.4]].flatMap(([a, z]) => [['S', MID + a, MID + z, 0.95, 18.6, 0, 0.55, TRIM]]), ...[[4.5, 5.95], [9.6, 10.75], [13.9, 15.4], [17.9, 18.6]].map(([a, z]) => ['S', MID - 2.7, MID + 2.7, a, z, 0, 0.55, TRIM]),
    ...[-1.25, 1.25].flatMap((d) => [[5.95, 9.6], [10.75, 13.9], [15.4, 17.9]].map(([a, z]) => ['S', MID + d - 0.2, MID + d + 0.2, a, z, 0.14, 0.5, 0xe2dcd0])), ...[1.4, -1.8].map((d) => ['S', MID + d, MID + d + 0.4, 0, 4.5, 0.1, 0.65, 0xc9c1b2]),
    ...balconies.flatMap(([f, a, z]) => [L1, L2].flatMap((y) => [[f, a, z, y - 0.05, y + 0.2, 0, 1.15, TRIM], ...[0.25, 0.37, 0.63, 0.75].map((t) => a + (z - a) * (t * 1.9 - 0.45)).map((u) => [f, u - 0.17, u + 0.17, y - 0.7, y - 0.05, 0.1, 0.85, 0xbcb3a2])])),
    // the parapet over the cornice, with its higher pieces
    ...every((f) => [[f, 0.1, long[f] - 0.1, TOP, 20.15, -0.6, -0.15, TRIM]]), ...[['S', MID - 4.4, MID + 4.4], ['S', 40, 41.6], ['S', 0.1, 1.7], ['S', 33, 34], ['S', 7.8, 8.8], ['S', 35.4, 37.8], ['S', 4, 6.4], ['E', 0.1, 1.2], ['E', 3.7, 9.6], ['E', 12.4, 13.5], ['E', 20.3, 23.4], ['E', 26.6, 27.9]].map(([f, a, z]) => [f, a, z, TOP, 20.7, -0.62, -0.05, TRIM]),
  ],
  rails: [...balconies.flatMap(([f, a, z]) => [L1, L2].map((y) => [f, a, z, y + 0.2, 0.95, 1.1, 'ornate', 0xc9c6bf])), ...[5.95, 10.75, 15.4].map((y) => ['S', MID - 2.7, MID + 2.7, y, 0.8, 0.53, 'ornate', 0xe2dcd0])],
  sweeps: [
    [[0, 4.7], [0.14, 4.7], [0.14, 5.45], [0.3, 5.55], [0.3, 5.75], [0, 5.78]], [[0, 9.7], [0.12, 9.7], [0.12, 10.1], [0.3, 10.2], [0.3, 10.4], [0, 10.43]], [[0, 14.15], [0.16, 14.15], [0.16, 14.95], [0.3, 15.05], [0.3, 15.2], [0, 15.23]], [[0, 18.55], [0.2, 18.7], [0.3, 19], [0.95, 19.15], [1, 19.45], [0, 19.52]],
  ].map((profile) => ({ path: [['W', 0], ['W'], ['S'], ['E']], col: TRIM, profile })),
  boards: [
    ...every((f) => axes[f].flatMap(([u, red]) => [[f, u - 0.53, u + 0.53, 6.35, 9, 0.09, red ? 'archRed' : 'arch'], [f, u - 0.5, u + 0.5, 10.75, 13.3, 0.09, red ? 'tallRed' : 'tall'], [f, u - 0.42, u + 0.42, 15.7, 17.5, 0.09, red ? 'lowRed' : 'low']])),
    ...every((f) => shops[f].map(([a, z]) => [f, a, z, 0.96, 4.66, 0.06, 'toys', 0.4])), ...[['S', 0.1, 2.1], ['S', 9.2, 11.6], ['S', 14.6, 16.4], ['S', 25.4, 27.2], ['S', 30.2, 32.6], ['S', 39.8, 41.65], ['E', 0.08, 1.2], ['E', 3.4, 4.2], ['E', 8.7, 9.6], ['E', 11.6, 13], ['E', 16.4, 17.6], ['E', 24.8, 27.9]].map(([f, a, z]) => [f, a, z, 0.96, 4.68, 0.05, 'blocks']),
    ...[[5.95, 9.6], [10.75, 13.9], [15.4, 17.9]].map(([a, z]) => ['S', MID - 2.7, MID + 2.7, a, z, 0.05, 'loggia']), ['S', MID - 2.7, MID + 2.7, 0, 4.5, 0.05, 'gate'], ['E', 13.1, 16.3, 0.3, 4.6, 0.13, 'poster'], ['E', 0.8, 7.4, 14.3, 14.85, 0.18, 'name'], ['S', MID - 3.3, MID + 3.3, 14.35, 14.9, 0.58, 'name'],
  ],
  pictures: {
    arch: [70, 175, sash('arch', '#333')], archRed: [70, 175, sash('arch', RED)], tall: [66, 168, sash('tall', '#333')], tallRed: [66, 168, sash('tall', RED)], low: [60, 126, sash('low', '#333')], lowRed: [60, 126, sash('low', RED)],
    toys: [260, 380, toys], blocks: [40, 220, blocks('#e6d2a6', '#a8946c')], loggia: [300, 200, loggia], gate: [300, 250, gate], name: [480, 40, bankName],
    poster: [160, 215, (g, w, h) => { ground(g, w, h, '#85878a'), (g.fillStyle = '#c9c9c4'), g.fillRect(w * 0.27, 0, w * 0.46, h), says(g, 'FTHINO', w / 2, h * 0.24, w * 0.42, 'thin', 21, '#55524d', 700), says(g, 'POLIS', w / 2, h * 0.34, w * 0.42, 'thin', 21, '#55524d', 700), (g.strokeStyle = '#6b6862'), (g.lineWidth = 2), g.beginPath(), g.arc(w / 2, h * 0.29, w * 0.21, 0, 7), g.stroke(); }],
  },
  glows: [['S', 34.4, 1.2, 3.4, 2.6, 2, 1.3], ['S', 38.5, 1.2, 3, 2.6, 2, 1.3], ['E', 2.3, 1.2, 2.8, 2.6, 2, 1.3], ['E', 6.5, 1.2, 3.2, 2.6, 2, 1.3], ['E', 21.2, 1.2, 3.2, 2.6, 1.6, 1.2]],
};

const BLUE = 0x14233d, NAVY = 0x0e192c, SANDY = 0xd3c5b6;
/** The briki that this coffee house has had as its mark, and its name in gold. */
function loumidi(g, w, h) {
  ground(g, w, h, '#13223e'), (g.strokeStyle = '#0c1a33'), (g.lineWidth = 3), g.strokeRect(w * 0.06, h * 0.1, w * 0.88, h * 0.8), g.strokeRect(w * 0.02, h * 0.3, w * 0.96, h * 0.4);
  const x = w * 0.21, y = h * 0.52, s = h * 0.36; (g.fillStyle = '#d8b573');
  g.beginPath(), g.moveTo(x - s * 0.55, y - s * 0.55), g.lineTo(x + s * 0.55, y - s * 0.55), g.lineTo(x + s * 0.4, y - s * 0.2), g.lineTo(x + s * 0.6, y + s * 0.65), g.quadraticCurveTo(x, y + s * 1.05, x - s * 0.6, y + s * 0.65), g.lineTo(x - s * 0.4, y - s * 0.2), g.fill();
  g.beginPath(), g.ellipse(x, y - s * 0.62, s * 0.62, s * 0.3, 0, Math.PI, 0), g.fill(), g.fillRect(x - s * 0.08, y - s * 1.1, s * 0.16, s * 0.25), says(g, '1920', x, y + s * 0.2, s, 'plain', s * 0.4, '#13223e');
  says(g, 'ΚΑΦΕΚΟΠΤΕΙΑ', w * 0.61, h * 0.34, w * 0.52, 'didot', h * 0.23, '#dcbb7c'), says(g, 'ΛΟΥΜΙΔΗ', w * 0.61, h * 0.63, w * 0.54, 'didot', h * 0.42, '#dcbb7c');
}
function coffee(g, w, h) {
  const r = dice(9); shine(g, w, h, '#4a3a26', '#1a1511');
  for (const x of [0.2, 0.36, 0.7]) (g.fillStyle = '#ffd58a'), g.fillRect(w * x, h * 0.1, w * 0.045, h * 0.17);
  for (const y of [0.36, 0.52]) { (g.fillStyle = '#2b2118'), g.fillRect(0, h * y, w, 4); for (let x = 5; x < w; x += 17) (g.fillStyle = y < 0.4 ? '#c6b45a' : '#dbe6e6'), g.fillRect(x, h * y - 22, 13, 22), (g.fillStyle = y < 0.4 ? '#57502a' : '#3b6f8f'), g.fillRect(x + 3, h * y - 14, 7, 8); }
  for (let k = 0; k < 5; k++) for (let i = 0; i <= k; i++) (g.fillStyle = i % 2 ? '#3f8fb4' : '#2c6f96'), g.fillRect(w * 0.3 - k * 9 + i * 18, h * 0.58 + k * 13, 15, 11);
  for (let x = 4; x < w; x += 14) (g.fillStyle = ['#8f3a3a', '#d8d2c4', '#48684f', '#b09356', '#86a7ae'][Math.floor(5 * r())]), g.fillRect(x, h * (0.84 + 0.05 * r()), 11, h * 0.12);
  (g.fillStyle = 'rgba(200,220,240,.13)'), g.beginPath(), g.moveTo(w * 0.5, h), g.lineTo(w * 0.75, 0), g.lineTo(w * 0.95, 0), g.lineTo(w * 0.7, h), g.fill();
}
/** A row of windows in deep frames, each of two leaves. */
const row = (n) => (g, w, h) => {
  ground(g, w, h, '#847a6e');
  for (let k = 0; k < n; k++) { const a = (w * k) / n + 5, b = w / n - 10; g.save(), g.translate(a, h * 0.24), g.beginPath(), g.rect(0, 0, b, h * 0.7), g.clip(), shine(g, b, h * 0.7, '#6d8799', '#2a343c'), (g.fillStyle = '#aba69c'), g.fillRect(0, 0, b, 4), g.fillRect(0, 0, 4, h), g.fillRect(b - 4, 0, 4, h), g.fillRect(b / 2 - 3, 0, 6, h), g.restore(); }
  (g.fillStyle = 'rgba(0,0,0,.28)'), g.fillRect(0, 0, w, h * 0.12);
};
function centro(g, w, h) {
  const r = dice(3); shine(g, w, h, '#f0d9ae', '#7a5a3e'), (g.fillStyle = '#e8e6df'), g.fillRect(0, h * 0.14, w, h * 0.15), says(g, 'centro', w * 0.3, h * 0.21, w * 0.4, 'didot', h * 0.13, '#22201e');
  for (let k = 0; k < 8; k++) { const x = w * (0.08 + k * 0.12), y = h * (0.5 + 0.08 * r()); (g.fillStyle = ['#efeae0', '#1d1b1c', '#8f2f33', '#d9cdb8'][k % 4]), g.fillRect(x, y, w * 0.075, h * 0.25), (g.fillStyle = ['#2a2627', '#5b3a34'][k % 2]), g.fillRect(x + 3, y + h * 0.25, w * 0.055, h * 0.2), (g.fillStyle = '#e8d7c3'), g.beginPath(), g.arc(x + w * 0.037, y - 7, 6, 0, 7), g.fill(); }
  (g.fillStyle = '#b9b7b0'), g.fillRect(w * 0.6, 0, 4, h);
}
const UP = 5.45, FH = 3;
const stripes = (f, spans) => spans.flatMap(([a, z, n]) => Array.from({ length: n - 1 }, (_, k) => [f, a + ((z - a) * (k + 1)) / n - 0.09, a + ((z - a) * (k + 1)) / n + 0.09, UP + 0.2, 26.2, 0, 0.34, SANDY]));
const coffeeHouse = {
  name: 'chafteia-coffee', at: AT, seed: 8404, levels: 8, gf: UP, fh: FH, back: 0, first: 9, paint: SANDY,
  ring: [[4.1, 16.4, 1], [18.9, 18.9, 0], [16.1, 34.5, 0], [2, 31.9, 1]],
  frames: { N: { wall: 0 }, W: { wall: 3 } }, storeys: { 0: [[15.01, 'blind']], 3: [[15.64, 'blind']] },
  plain: [['N', 0, 4.6, -0.8, UP, 0, 0xbfae97], ['N', 4.6, null, -0.8, UP, 0, BLUE], ['W', 0, 11.7, -0.8, UP, 0, BLUE], ['W', 11.7, null, -0.8, UP, 0, 0xa79b8b]], panes: [],
  boxes: [
    ['N', 0, 2.1, UP, 26.2, 0, 0.42, SANDY], ['N', 5, 5.7, UP, 26.2, 0, 0.42, SANDY], ['N', 13.8, 15.43, UP, 26.2, 0, 0.42, SANDY], ['W', 0, 1.1, UP, 26.2, 0, 0.42, SANDY], ['W', 10.9, 11.8, UP, 26.2, 0, 0.42, SANDY], ['W', 15.3, 15.64, UP, 26.2, 0, 0.42, SANDY],
    ...stripes('N', [[2.1, 5, 2], [5.7, 13.8, 6]]), ...stripes('W', [[1.1, 10.9, 6], [11.8, 15.3, 2]]),
    ...Array.from({ length: 7 }, (_, k) => UP + k * FH).flatMap((y) => [['N', 2.1, 5], ['N', 5.7, 13.8], ['W', 1.1, 10.9], ['W', 11.8, 15.3]].map(([f, a, z]) => [f, a, z, y, y + 0.82, 0, 0.38, 0xc7b8a8])),
    // the blue front of the coffee house: pillars, what is under the windows, and a cornice that carries the glass roof
    ...[[4.7, 5.4], [8.2, 8.85], [10.95, 11.55], [13.95, 15.1]].map(([a, z]) => ['N', a, z, -0.8, 5, 0, 0.16, BLUE]), ...[[0, 0.95], [3.95, 4.5], [7.5, 8.05], [11.05, 11.7]].map(([a, z]) => ['W', a, z, -0.8, 5, 0, 0.16, BLUE]),
    ['N', 5.4, 8.2, -0.8, 1, 0, 0.12, 0xd9622a], ['N', 11.55, 13.95, -0.8, 0.95, 0, 0.12, NAVY], ...[[0.95, 3.95], [4.5, 7.5], [8.05, 11.05]].map(([a, z]) => ['W', a, z, -0.8, 0.95, 0, 0.12, NAVY]),
    ['N', 4.6, 15.4, 5, 5.42, 0, 0.45, NAVY], ['W', 0, 11.75, 5, 5.42, 0, 0.45, NAVY],
    // iron under the glass
    ...[4.8, 6.8, 8.8, 10.8, 12.8, 14.8].map((u) => ['N', u, u + 0.07, 5.46, 5.58, 0.42, 2.5, 0x17181a]), ...[0.3, 2.3, 4.3, 6.3, 8.3, 10.3, 11.6].map((u) => ['W', u, u + 0.07, 5.46, 5.58, 0.42, 2.5, 0x17181a]),
    ['N', 1.9, 2.3, -0.8, 5, 0, 0.18, 0xcbbba4], ['N', 4.3, 4.68, -0.8, 5, 0, 0.18, 0xcbbba4], ['N', 0.1, 4.68, 4.5, 5.2, 0, 0.24, 0xcbbba4],
  ],
  cloths: [['W', 11.85, 15.6, 4.95, 1.2, 0.5, 0xb9a98d]],
  floors: [['N', [[4.5, 0.42], [17.4, 0.42], [17.4, 2.5], [4.5, 2.5]], 5.61, true, 0xd9dcd6], ['N', [[4.5, 0.42], [17.4, 0.42], [17.4, 2.5], [4.5, 2.5]], 5.6, false, 0xe4e4da], ['W', [[-0.4, 0.42], [11.7, 0.42], [11.7, 2.5], [-0.4, 2.5]], 5.61, true, 0xd9dcd6], ['W', [[-0.4, 0.42], [11.7, 0.42], [11.7, 2.5], [-0.4, 2.5]], 5.6, false, 0xe4e4da]],
  rails: [['N', 4.5, 17.4, 5.36, 0.32, 2.52, 'ornate', 0x17181a], ['W', -2.5, 11.7, 5.36, 0.32, 2.52, 'ornate', 0x17181a]],
  sweeps: [{ path: [['N', 0], ['N'], ['W']], col: 0xc9bcae, profile: [[0, 26.1], [1.15, 26.3], [1.2, 26.55], [0, 26.6]] }],
  boards: [
    ...Array.from({ length: 7 }, (_, k) => UP + 0.8 + k * FH).flatMap((y) => [['N', 2.1, 5, y, y + 2.2, 0.05, 'two'], ['N', 5.7, 13.8, y, y + 2.2, 0.05, 'six'], ['W', 1.1, 10.9, y, y + 2.2, 0.05, 'six'], ['W', 11.8, 15.3, y, y + 2.2, 0.05, 'two']]),
    ...[['N', 11.55, 13.95], ['W', 0.95, 3.95], ['W', 4.5, 7.5], ['W', 8.05, 11.05]].flatMap(([f, a, z]) => [[f, a, z, 0.95, 3.05, 0.06, 'coffee', 0.45], [f, a, z, 3.05, 4.1, 0.1, 'loumidi', 0.3], [f, a, z, 4.1, 5, 0.06, 'fan', 0.1]]),
    ['N', 8.85, 10.95, 0, 3.05, 0.06, 'door', 0.4], ['N', 8.85, 10.95, 3.1, 4.05, 0.1, 'loumidi', 0.3], ['N', 8.85, 10.95, 4.1, 5, 0.06, 'fan', 0.1], ['N', 5.4, 8.2, 1, 3.05, 0.06, 'counter', 0.5], ['N', 5.4, 8.2, 3.05, 4.1, 0.1, 'loumidi', 0.3], ['N', 5.4, 8.2, 4.1, 5, 0.06, 'counterTop', 0.3],
    ['N', 14.1, 14.95, 2.9, 3.45, 0.19, 'street'], ['N', 2.3, 4.3, 0, 4.4, 0.05, 'shutter'], ['W', 11.9, 15.4, 0, 4, 0.05, 'centro', 0.5],
  ],
  pictures: {
    six: [400, 105, row(6)], two: [134, 105, row(2)], coffee: [300, 210, coffee], loumidi: [300, 100, loumidi], fan: [200, 60, (g, w, h) => { shine(g, w, h, '#9fb6c6', '#3a4650'), (g.strokeStyle = '#101d35'), (g.lineWidth = 3), g.strokeRect(0, 0, w, h); for (let x = 10; x < w; x += 20) g.beginPath(), g.arc(x, h - 12, 9, 0, 7), g.stroke(); }],
    door: [210, 300, (g, w, h) => { coffee(g, w, h), (g.fillStyle = '#101d35'), g.fillRect(0, 0, 16, h), g.fillRect(w - 16, 0, 16, h), g.fillRect(w / 2 - 9, 0, 18, h), g.fillRect(0, h * 0.86, w, h * 0.14); }],
    counter: [260, 190, (g, w, h) => { coffee(g, w, h), (g.fillStyle = '#d9622a'), g.fillRect(0, 0, w, 14), g.fillRect(0, h - 40, w, 40), g.fillRect(0, 0, 10, h), g.fillRect(w - 10, 0, 10, h), says(g, 'TAKE AWAY', w / 2, h - 20, w * 0.8, 'plain', 22, '#fff'); }],
    counterTop: plate(200, 64, '#c9561f', []), street: plate(100, 64, '#d8d6cc', [['ΟΔΟΣ', 0.2, 'plain', 9, '#33302c'], ['ΕΛ. ΒΕΝΙΖΕΛΟΥ', 0.45, 'plain', 12, '#33302c'], ['ΑΠΟ 59 - 69', 0.75, 'plain', 10, '#33302c']]),
    shutter: [120, 260, shutter], centro: [320, 370, centro],
  },
  glows: [['N', 6.8, 1.3, 3, 3, 1.9, 1], ['N', 12, 1.3, 3.4, 2.8, 2.1, 1.3], ['W', 2.5, 1.3, 3, 2.8, 2.1, 1.3], ['W', 8, 1.3, 3.4, 2.8, 2.1, 1.3], ['W', 13.6, 1.3, 3, 3, 2.4, 1.7]],
};

const CONCRETE = 0xcdbfad, SOFFIT = 0xa79c8e;
/** Windows side by side, two in each bay between the ribs. */
const ribbon = (bays) => (g, w, h) => { ground(g, w, h, '#4a3f36'); for (let k = 0; k < bays * 2; k++) { const b = w / bays / 2; g.save(), g.translate(k * b + (k % 2 ? 1 : 4), 3), shine(g, b - 5, h - 6, ['#5f707d', '#434e57', '#68798a', '#343c43'][(k * 7) % 4], '#2b3238'), g.restore(); } };
const blinds = (bays, name) => (g, w, h) => {
  ground(g, w, h, '#777f74'); (g.fillStyle = 'rgba(50,60,54,.45)'); for (let x = 0; x < w; x += 7) g.fillRect(x, 0, 2, h);
  (g.fillStyle = '#6d5d43'); for (let k = 0; k <= bays; k++) g.fillRect((w * k) / bays - 3, 0, 6, h); g.fillRect(0, 0, w, 3), g.fillRect(0, h - 3, w, 3);
  if (name) for (const k of [0.5, 2.5, 3.5]) says(g, name, (w * k) / bays, h * 0.55, (w / bays) * 0.8, 'plain', h * 0.24, '#3f453f');
};
const bays = (f, a, step, n) => Array.from({ length: n + 1 }, (_, k) => [f, a + k * step - 0.07, a + k * step + 0.07, 4.5, 26.9, 0, 0.14, 0xb5a898]);
const FLOORS = [15, 17.5, 20, 22.5, 25];
const offices = {
  name: 'chafteia-offices', at: AT, seed: 7253, levels: 9, gf: 4.5, fh: 2.875, back: 0, first: 99, paint: CONCRETE,
  ring: [[-34.5, 38.1, 0], [-32.1, 26.1, 2], [-38.6, 24.5, 0], [-35.2, 7.2, 1], [-18.4, 10.3, 1], [-19.2, 15.4, 1], [-14.3, 16.2, 1], [-18.9, 41.3, 0]],
  frames: { N: { wall: 3 }, turn: { wall: 4 }, step: { wall: 5 }, E: { wall: 6 }, inE: { wall: 6, from: [0, -4.9], to: [25.5, -4.9] }, inN: { wall: 3, from: [0.7, -4], to: [17, -4] }, inTurn: { wall: 4, from: [0, 0], to: [1.2, 0] }, end: { wall: 3, from: [17, -4], to: [17, 0] }, south: { wall: 6, from: [0.05, 0], to: [0.05, -4.9] } },
  storeys: { 3: [[17.08, 'blind']], 4: [[5.16, 'blind']], 5: [[4.96, 'blind']], 6: [[25.52, 'blind']] },
  plain: [['inE', 0, null, -0.8, 4.5, 0, 0x8d8375], ['inN', -0.8, null, -0.8, 4.5, 0, 0x8d8375], ['inTurn', 0, null, -0.8, 4.5, 0, 0x8d8375], ['end', 0, null, -0.8, 4.5, 0, 0x8d8375], ['south', 0, null, -0.8, 4.5, 0, 0x8d8375]], panes: [],
  boxes: [
    ...bays('E', 0.3, 3.55, 7), ...bays('N', 0.4, 4.05, 4), ['E', 0, 25.54, 4.35, 4.85, 0, 0.16, CONCRETE], ['N', 0, 17, 4.35, 4.85, 0, 0.16, CONCRETE],
    // the terrace that runs round over the shops' storeys
    ['E', -0.5, 27, 12.6, 13, 0, 1.9, 0xb0a494], ['N', -0.2, 17, 12.6, 13, 0, 1.5, 0xb0a494],
    ...[[6.6, 7.8], [17.1, 18.2], [24.4, 25.5]].map(([a, z]) => ['E', a, z, -0.8, 4.5, -1, -0.02, 0xc2b19b]), ...[[0.05, 0.9], [7.9, 8.9], [15.9, 16.95]].map(([a, z]) => ['N', a, z, -0.8, 4.5, -0.9, -0.02, 0xc2b19b]),
    ['E', 6.55, 7.85, 0.3, 2.75, -1.05, 0.04, 0x24407e], ['inE', 0.2, 5.6, 3, 3.9, 0, 0.5, 0x1c1c1e],
  ],
  floors: [['E', [[0, 0], [25.54, 0], [25.54, -4.9], [0, -4.9]], 4.49, false, SOFFIT], ['N', [[0, 0], [17, 0], [17, -4], [0, -4]], 4.49, false, SOFFIT]],
  rails: [['E', -0.5, 27, 13, 1.3, 1.85, 'bars', 0x4d5048], ['N', -0.2, 17, 13, 1.3, 1.45, 'bars', 0x4d5048]],
  boards: [
    ...FLOORS.flatMap((y) => [['E', 0.3, 25.15, y, y + 1.15, 0.05, 'ribbon7'], ['N', 0.4, 16.6, y, y + 1.15, 0.05, 'ribbon4'], ['turn', 1.9, 3.3, y, y + 1.05, 0.05, 'ribbon1']]), ['E', 0.3, 25.15, 10.7, 11.9, 0.05, 'ribbon7'], ['N', 0.4, 16.6, 10.7, 11.9, 0.05, 'ribbon4'], ['turn', 0.9, 4.4, 10.7, 11.9, 0.05, 'ribbon1'],
    ['E', 0.3, 25.15, 7.2, 9.4, 0.05, 'blinds7'], ['E', 7.4, 25.15, 4.95, 7.05, 0.05, 'blinds5'], ['N', 0.4, 16.6, 7.2, 9.4, 0.05, 'blinds4'], ['N', 0.4, 16.6, 4.95, 7.05, 0.05, 'named'], ['turn', 0.9, 4.4, 7.2, 9.4, 0.05, 'blinds1'], ['turn', 0.9, 4.4, 4.95, 7.05, 0.05, 'blinds1'], ['step', 0.9, 4.1, 7.2, 9.4, 0.05, 'blinds1'], ['step', 0.9, 4.1, 4.95, 7.05, 0.05, 'blinds1'],
    ['E', 0.35, 7.3, 4.95, 7.05, 0.18, 'music', 0.35], ['inE', 0.2, 5.6, 3.02, 3.88, 0.52, 'neon', 1.6], ['inE', 0.3, 5.5, 0.1, 3, 0.05, 'guitars', 0.3], ['inE', 6.4, 9.6, 0.1, 3.6, 0.05, 'mobing', 0.5], ['inE', 10.4, 13.6, 0.1, 3.6, 0.05, 'phones', 0.5], ['inE', 14.4, 19, 0, 3.2, 0.05, 'shutter'], ['inE', 20, 24, 0.4, 3.2, 0.05, 'blinds1'],
    ['inN', 1, 5.4, 0, 3.2, 0.05, 'shutter'], ['inN', 6.4, 10, 0.1, 3.2, 0.05, 'phones', 0.4], ['inN', 11, 15.4, 0, 3.2, 0.05, 'shutter'], ['E', 6.57, 7.83, 0.32, 2.73, 0.06, 'pillar', 0.1],
  ],
  pictures: {
    ribbon7: [560, 26, ribbon(7)], ribbon4: [360, 26, ribbon(4)], ribbon1: [80, 26, ribbon(1)], blinds7: [700, 62, blinds(7)], blinds5: [500, 60, blinds(5)], blinds4: [460, 62, blinds(4)], named: [560, 74, blinds(4)], blinds1: [110, 70, blinds(1)], shutter: [160, 120, shutter],
    music: plate(420, 127, '#3a443d', [['ΜΟΥΣΙΚΑ', 0.29, 'plain', 56, '#d9cf3c'], ['ΟΡΓΑΝΑ', 0.72, 'plain', 50, '#d9cf3c']]), neon: plate(320, 52, '#120d0e', [['ΜΟΥΣΙΚΑ ΟΡΓΑΝΑ', 0.36, 'plain', 25, '#ff3b2c'], ['ΦΘΗΝΕΣ ΤΙΜΕΣ', 0.76, 'plain', 14, '#39d06a']]),
    guitars: [300, 168, (g, w, h) => { shine(g, w, h, '#3a2a20', '#120e0c'); for (let k = 0; k < 9; k++) { const x = w * (0.07 + k * 0.108), y = h * (0.55 + 0.12 * (k % 2)); (g.fillStyle = ['#b5702f', '#7a2620', '#d9a558', '#26201f'][k % 4]), g.beginPath(), g.arc(x, y + 14, 12, 0, 7), g.arc(x, y - 4, 9, 0, 7), g.fill(), (g.fillStyle = '#2b1c12'), g.fillRect(x - 2, y - 62, 4, 60), g.beginPath(), g.arc(x, y + 4, 4, 0, 7), g.fill(); } }],
    mobing: [220, 240, (g, w, h) => { ground(g, w, h, '#b9b6ab'), says(g, 'MOBing', w / 2, h * 0.1, w * 0.8, 'plain', 38, '#6b6a60'), says(g, 'MOBILES · ACCESSORIES · SERVICE', w / 2, h * 0.25, w * 0.9, 'plain', 14, '#55544c'), g.save(), g.translate(14, h * 0.32), shine(g, w - 28, h * 0.68, '#e7e3d2', '#6d6f6a'), g.restore(), (g.fillStyle = '#fff'); for (const y of [0.45, 0.6, 0.75]) g.fillRect(24, h * y, w - 48, 3); }],
    phones: [220, 240, (g, w, h) => { ground(g, w, h, '#27448c'), says(g, 'SERVICE - ΑΞΕΣΟΥΑΡ', w / 2, h * 0.13, w * 0.9, 'plain', 21, '#fff'), g.save(), g.translate(w * 0.2, h * 0.3), shine(g, w * 0.6, h * 0.7, '#cfd9dc', '#39434a'), g.restore(); for (let y = 0.4; y < 0.95; y += 0.11) for (let x = 0.24; x < 0.76; x += 0.08) (g.fillStyle = ['#2c6fb0', '#c43a34', '#f2f2ee', '#222'][Math.floor(x * 50 + y * 70) % 4]), g.fillRect(w * x, h * y, w * 0.05, h * 0.07); }],
    pillar: plate(130, 250, '#24407e', [['mobing', 0.07, 'plain', 24, '#e8d94a'], ['ΑΓΟΡΑ', 0.2, 'plain', 25, '#fff'], ['ΠΩΛΗΣΗ', 0.31, 'plain', 25, '#fff'], ['ΑΞΕΣΟΥΑΡ', 0.45, 'plain', 21, '#fff'], ['SERVICE', 0.67, 'plain', 24, '#fff'], ['MOBILE', 0.79, 'plain', 24, '#fff'], ['LAPTOP', 0.9, 'plain', 24, '#fff']]),
  },
  glows: [['inE', 3, 1.5, 3, 3.2, 0.8, 0.6], ['inE', 8, 1.3, 2.6, 2, 2, 1.8], ['inE', 12, 1.3, 2.6, 1.7, 2, 2.3], ['inN', 8.2, 1.3, 2.8, 1.7, 2, 2.3]],
};

// The yellow house that was empty behind boards at the end of 2025
const LEMON = 0xfff5cc, PALE = 0xe4e1d8;
const osb = (seed, pieces) => (g, w, h) => {
  const r = dice(seed); ground(g, w, h, '#b98650');
  for (let k = 0; k < 500; k++) (g.fillStyle = ['rgba(120,75,35,.3)', 'rgba(225,180,120,.3)'][k % 2]), g.fillRect(w * r(), h * r(), 9, 3);
  (g.fillStyle = 'rgba(60,35,15,.6)'); for (let x = 0; x < w; x += w / 5) g.fillRect(x, 0, 2, h);
  g.lineJoin = g.lineCap = 'round';
  // fat loops wound into one another, which are nobody's letters
  for (const [x0, wide, high, fill, edge] of pieces) {
    const knots = Array.from({ length: 11 }, (_, k) => [w * (x0 + (wide * (k + r() * 1.6 - 0.8)) / 10), h * (0.6 + high * (k % 2 ? 0.5 : -0.5) * (0.5 + 0.6 * r()))]), path = () => { g.beginPath(), g.moveTo(...knots[0]); for (let k = 1; k < 10; k++) g.quadraticCurveTo(...knots[k], (knots[k][0] + knots[k + 1][0]) / 2, (knots[k][1] + knots[k + 1][1]) / 2); g.stroke(); };
    for (const [col, line] of [[edge, 30], [fill, 22], [edge, 2]]) (g.strokeStyle = col), (g.lineWidth = line), path();
  }
  for (const col of ['#8d2d2a', '#5b3a86', '#1d1c1e', '#c24a3a', '#1d1c1e', '#3c7f9c']) { const x = w * (0.03 + 0.85 * r()), y = h * (0.12 + 0.3 * r()); (g.strokeStyle = col), (g.lineWidth = 3), g.beginPath(), g.moveTo(x, y); for (let k = 1; k < 8; k++) g.quadraticCurveTo(x + k * 8 + 14 * (r() - 0.5), y + 34 * (r() - 0.5), x + k * 8, y + 22 * (r() - 0.5)); g.stroke(); }
};
const yellowWindow = (g, w, h) => { shine(g, w, h, '#55636a', '#23292c'), (g.strokeStyle = '#51655a'), (g.lineWidth = 12), g.strokeRect(2, 2, w - 4, h), (g.fillStyle = '#51655a'), g.fillRect(w / 2 - 4, 0, 8, h), g.fillRect(0, h * 0.24, w, 6); };
const E1 = 5.9, STEP = 4, eaves = E1 + 3 * STEP, sWin = [2.2, 5, 8.2, 11.3], wWin = [1.7, 4.6, 7.6, 11, 14.2, 16];
const bal = [['S', 1.3, 3.1, 1], ['S', 4, 9.2, 1], ['S', 10.4, 12.2, 1], ['W', 0.8, 2.6, 1], ['W', 3.6, 8.6, 1], ['W', 10, 12, 1], ['W', 13.2, 16.9, 1], ['S', 1.3, 3.1, 2], ['S', 4.1, 5.9, 2], ['S', 7.3, 9.1, 2], ['S', 10.4, 12.2, 2], ['W', 3.6, 8.6, 2], ['W', 10, 12, 2], ['W', 13.2, 16.9, 2]];
const lemon = {
  name: 'chafteia-yellow', at: AT, seed: 19109, levels: 4, gf: E1, fh: STEP, back: 0, first: 9, paint: LEMON,
  ring: [[23.5, -28.2, 2], [21.3, -18, 2], [23.2, -17.5, 0], [21.4, -9.1, 1], [8.4, -11.9, 1], [12.4, -30.6, 0]],
  frames: { S: { wall: 3 }, W: { wall: 4 } }, storeys: { 3: [[13.30, 'blind']], 4: [[19.12, 'blind']] },
  plain: [['S', 0, null, -0.8, E1, 0, LEMON], ['W', 0, null, -0.8, E1, 0, LEMON]], panes: [],
  boxes: [
    ...['S', 'W'].flatMap((f) => (f === 'S' ? [0.05, 12.45] : [0.05, 18.25]).map((u) => [f, u, u + 0.8, E1, eaves - 0.5, 0, 0.12, PALE])),
    ...bal.flatMap(([f, a, z, k]) => { const y = E1 + (k - 1) * STEP, out = z - a > 2.5 ? 1.05 : 0.6; return [[f, a, z, y, y + 0.18, 0, out, PALE], [f, a + 0.25, a + 0.5, y - 0.42, y, 0, out * 0.8, PALE], [f, z - 0.5, z - 0.25, y - 0.42, y, 0, out * 0.8, PALE], [f, a, a + 0.18, y + 0.18, y + 1.1, out - 0.2, out, PALE], [f, z - 0.18, z, y + 0.18, y + 1.1, out - 0.2, out, PALE]]; }),
    ...[['S', sWin], ['W', wWin]].flatMap(([f, l]) => l.flatMap((u) => [0.18, STEP + 0.18, 2 * STEP + 0.4].flatMap((y) => [[f, u - 0.76, u + 0.76, E1 + y, E1 + y + 2.6, 0, 0.06, PALE], [f, u - 0.88, u + 0.88, E1 + y + 2.66, E1 + y + 2.84, 0, 0.2, PALE]]))),
    ['W', 0, 19.6, -0.8, 2.75, 0.2, 0.5, 0xa9773f], ['S', 0, 10.6, -0.8, 2.75, 0.2, 0.5, 0xa9773f],
  ],
  rails: [...bal.map(([f, a, z, k]) => [f, a + 0.18, z - 0.18, E1 + (k - 1) * STEP + 0.18, 0.9, (z - a > 2.5 ? 1.05 : 0.6) - 0.08, 'ornate', 0x587465]), ...[['S', sWin], ['W', wWin]].flatMap(([f, l]) => l.map((u) => [f, u - 0.6, u + 0.6, E1 + 2 * STEP + 0.4, 0.8, 0.14, 'ornate', 0x587465]))],
  sweeps: [
    { path: [['W', 0], ['W'], ['S']], col: PALE, profile: [[0, 5.2], [0.12, 5.2], [0.14, 5.65], [0.3, 5.75], [0.3, 5.9], [0, 5.92]] }, { path: [['W', 0], ['W'], ['S']], col: PALE, profile: [[0, eaves - 0.75], [0.15, eaves - 0.6], [0.2, eaves - 0.25], [0.75, eaves - 0.1], [0.75, eaves + 0.05], [0, eaves + 0.06]] },
    { path: [['W', 0], ['W'], ['S']], col: 0xb98262, profile: [[0.82, eaves + 0.06], [0.82, eaves + 0.16], [-0.5, eaves + 0.55]] },
  ],
  boards: [
    ...[['S', sWin], ['W', wWin]].flatMap(([f, l]) => l.flatMap((u) => [0.18, STEP + 0.18, 2 * STEP + 0.4].map((y) => [f, u - 0.5, u + 0.5, E1 + y, E1 + y + 2.4, 0.09, 'window']))),
    ...[['S', 1.9, 5], ['S', 5.4, 6.5], ['S', 7.6, 10.2], ['W', 1.6, 4.4], ['W', 5.6, 8.6], ['W', 9.8, 11.4], ['W', 12.7, 16.7]].map(([f, a, z]) => [f, a, z, 0.6, 4.6, 0.05, 'shutter']), ...[['S', 0.05, 1.8], ['S', 6.6, 7.5], ['S', 12.4, 13.25], ['W', 0.05, 1.5], ['W', 4.5, 5.5], ['W', 8.7, 9.7], ['W', 11.5, 12.6], ['W', 16.8, 19.03]].map(([f, a, z]) => [f, a, z, 0, 5.15, 0.05, 'blocks']),
    ['S', 10.8, 12.2, 0, 3.9, 0.07, 'paper'], ['W', 0, 9.8, 0, 2.75, 0.52, 'osb'], ['W', 9.8, 19.6, 0, 2.75, 0.52, 'osbCorner'], ['S', -0.5, 10.6, 0, 2.75, 0.52, 'osb'], ['W', 17.3, 18.5, 3.2, 3.8, 0.09, 'street'],
  ],
  pictures: {
    window: [70, 160, yellowWindow], shutter: [150, 200, shutter], blocks: [40, 260, blocks('#f0e3a8', '#b5a870')], osb: [540, 150, osb(17, [[0.05, 0.22, 0.5, '#4a3c30', '#211b17'], [0.4, 0.2, 0.42, '#dff2fb', '#4d9fd0'], [0.72, 0.22, 0.5, '#c9b9dc', '#4c3270']])], osbCorner: [540, 150, osb(41, [[0.06, 0.16, 0.36, '#dff2fb', '#4d9fd0'], [0.34, 0.5, 0.62, '#141416', '#cfe0ee']])], paper: plate(110, 300, '#e9e7df', [['ΕΝΟΙΚΙΑΖΕΤΑΙ', 0.2, 'plain', 17, '#c07a4a'], ['ΠΛΗΡΟΦΟΡΙΕΣ', 0.27, 'plain', 11, '#8b8f94']]),
    street: plate(110, 56, '#6b5142', [['ΟΔΟΣ', 0.22, 'plain', 11, '#2b1f18'], ['28ης ΟΚΤΩΒΡΙΟΥ', 0.52, 'plain', 14, '#2b1f18'], ['ΑΠΟ 8', 0.82, 'plain', 11, '#2b1f18']]),
  },
};

/** The ball of the sports shop: a white disc with a Z and a C in it. */
const zc = (g, x, y, r) => { (g.fillStyle = '#f4f4f4'), g.beginPath(), g.arc(x, y, r, 0, 7), g.fill(), says(g, 'Z', x - r * 0.25, y - r * 0.05, r, 'plain', r * 1.1, '#17181a'), says(g, 'C', x + r * 0.3, y + r * 0.15, r, 'plain', r * 0.95, '#c8202c'); };
function billboard(g, w, h) {
  ground(g, w, h, '#eceff0'), says(g, 'ZAKCRET', w * 0.42, h * 0.12, w * 0.6, 'plain', h * 0.15, '#17181a'), (g.fillStyle = '#d5434a'), g.beginPath(), g.moveTo(0, h * 0.35), g.lineTo(w, h * 0.27), g.lineTo(w, h * 0.33), g.lineTo(0, h * 0.42), g.fill();
  ['DREAM', 'FOR', 'SPORTS'].forEach((t, k) => says(g, t, w * 0.42, h * (0.24 + k * 0.095), w * 0.4, 'thin', h * 0.1, '#5a5d60', 400));
  for (let k = 0; k < 6; k++) (g.fillStyle = '#4a4d50'), g.fillRect(w * (0.14 + 0.27 * (k % 3)), h * (0.6 + 0.12 * Math.floor(k / 3)), w * 0.12, h * 0.035);
  says(g, 'shop online | zakcret.gr', w / 2, h * 0.91, w * 0.86, 'plain', h * 0.085, '#26282a');
}
function trainers(g, w, h) {
  shine(g, w, h, '#4b5563', '#15171a'); (g.fillStyle = '#2f3bd0'), g.fillRect(w * 0.03, h * 0.12, w * 0.19, h * 0.75), says(g, 'ALL', w * 0.125, h * 0.4, w * 0.16, 'plain', 24, '#59e3a0'), says(g, 'FOR YOU', w * 0.125, h * 0.55, w * 0.16, 'plain', 18, '#59e3a0');
  for (let y = 0.2; y < 0.95; y += 0.12) { (g.fillStyle = '#d9dcde'), g.fillRect(w * 0.68, h * y + 9, w * 0.29, 3); for (let x = 0.69; x < 0.96; x += 0.055) (g.fillStyle = ['#f1f1ee', '#c43a3a', '#2c3e63', '#e0913a'][Math.floor(x * 90 + y * 50) % 4]), g.fillRect(w * x, h * y, w * 0.042, 9); }
  (g.fillStyle = '#c9cdd0'); for (const x of [0.25, 0.64]) g.fillRect(w * x, 0, 9, h); (g.fillStyle = '#ece8dc'), g.fillRect(w * 0.3, h * 0.05, w * 0.3, 5);
}
const sports = {
  name: 'chafteia-sports', at: AT, seed: 19103, levels: 4, gf: 5.2, fh: 3.1, back: 0, first: 9, paint: 0x8b9196,
  ring: [[24.8, -24.9, 2], [33.5, -23.3, 0], [30.2, -7.2, 1], [21.4, -9.1, 0]], frames: { S: { wall: 2 } }, storeys: { 2: [[9.00, 'blind']] },
  plain: [['S', 0, null, -0.8, 5.2, 0, 0x7d8388]], panes: [],
  boxes: [['S', 0, 0.8, -0.8, 14.5, 0, 0.16, 0x9aa0a4], ['S', 8.3, 9, -0.8, 14.5, 0, 0.16, 0x9aa0a4], ['S', 0.85, 6.4, 3.35, 4.5, 0, 0.18, 0x141517], ['S', 0.6, 8.3, 6, 13.4, 0.1, 0.4, 0x6e7478], ['S', 0.8, 8.3, 4.75, 5.1, 0, 0.3, 0x6e7478], ...[2, 4.5, 7].map((u) => ['S', u, u + 0.08, 13.4, 13.9, 0.2, 0.9, 0x34383a])],
  boards: [['S', 0.65, 8.25, 6.05, 13.35, 0.42, 'billboard', 0.15], ['S', 0.9, 6.35, 3.38, 4.47, 0.2, 'sign', 0.7], ['S', 0.85, 6.4, 0, 3.3, 0.06, 'trainers', 0.6], ['S', 6.55, 8.2, 0.2, 4.6, 0.06, 'offer', 0.35]],
  pictures: { billboard: [420, 403, billboard], sign: [440, 88, (g, w, h) => { ground(g, w, h, '#141517'), zc(g, h * 0.55, h * 0.5, h * 0.4), says(g, 'ZAKCRET', w * 0.6, h * 0.42, w * 0.7, 'plain', h * 0.62, '#f4f4f4'), says(g, 'SPORTS', w * 0.78, h * 0.85, w * 0.3, 'plain', h * 0.22, '#c8202c'); }], trainers: [440, 260, trainers],
    offer: [130, 340, (g, w, h) => { ground(g, w, h, '#17181b'), says(g, 'SMART', w / 2, h * 0.09, w * 0.8, 'plain', 27, '#fff'), says(g, 'PRICE', w / 2, h * 0.17, w * 0.8, 'plain', 27, '#fff'), says(g, '40€', w * 0.65, h * 0.45, w * 0.5, 'plain', 28, '#fff'), (g.fillStyle = '#6f8fa5'), g.beginPath(), g.ellipse(w * 0.5, h * 0.66, w * 0.36, h * 0.05, 0.35, 0, 7), g.fill(), (g.fillStyle = '#e8eaea'), g.beginPath(), g.ellipse(w * 0.5, h * 0.69, w * 0.38, h * 0.02, 0.35, 0, 7), g.fill(); }] },
  glows: [['S', 3.5, 1.3, 3.4, 2.4, 2.4, 2.5]],
};

// all five together would be half as much again as a corner may have for pictures: those that are not signs are drawn smaller
const SIGNS = ['loumidi', 'name', 'street', 'neon', 'sign', 'music'], LESS = 0.77;
for (const { pictures } of [athinopolis, coffeeHouse, offices, lemon, sports]) for (const [k, [w, h, draw]] of Object.entries(pictures)) if (!SIGNS.includes(k)) pictures[k] = [Math.round(w * LESS), Math.round(h * LESS), (g) => { g.save(), g.scale(LESS, LESS), draw(g, w + 1, h + 1), g.restore(); }];

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '15_23': { 8485: athinopolis, 7253: offices }, '16_23': { 8404: coffeeHouse, 19109: lemon, 19103: sports } };
