// Λεωφόρος Αλεξάνδρας with Μπουμπουλίνας, measured on panoramas of 2021 and 2022 (Mapillary 1069161763784933, 1147941119477405, 1502589370187997, 1031308611062771, 144874624622285, 259541089695520,
// 482603880266904, 497520005295999, 953849732003426) that tools/fronts-flat.py straightened. See src/world/portrait.js for what the numbers are. The map has the storeys of the two eastern houses the wrong way round: the low one
// is the empty club, the tall one stands over the bar. What is sprayed on the walls is only like it: shapes without words.
// The torn wall next to the flats is from 1406828839808838 and 525092868909542, which stand two to three metres apart from the map: its places are stretched between its two ends.
import { DOOR, SMALL, WINDOW, SHOP, ground, says } from './draw.js';

// The trees on the pavement are mulberries. Here they are small planes, because the game turns the mulberries of this part of the town into bitter oranges.
const AT = [-63, -1754];
const COOLER = 6;
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const up = (n, y0, fh, f) => Array.from({ length: n }, (_, k) => f(y0 + k * fh, k)).flat();

const LETTERS = '#e9e7ee';
const roiMat = (g, w, x, y, wide) => (says(g, 'Roi Mat', x, y, wide, 'lady', wide * 0.27, LETTERS), says(g, 'music bar', x, y + wide * 0.21, wide * 0.4, 'thin', wide * 0.075, '#c9c6d2'));
function barDoor(g, w, h) {
  ground(g, w, h, '#0f0f12'), (g.fillStyle = '#1b1b20'), g.fillRect(w * 0.1, h * 0.08, w * 0.8, h * 0.28), roiMat(g, w, w * 0.5, h * 0.19, w * 0.7);
  (g.fillStyle = '#17171b'), g.fillRect(w * 0.07, h * 0.38, w * 0.4, h * 0.6), (g.fillStyle = '#050506'), g.fillRect(w * 0.5, h * 0.38, w * 0.42, h * 0.6), (g.strokeStyle = '#34343c'), (g.lineWidth = 3), g.strokeRect(w * 0.06, h * 0.37, w * 0.88, h * 0.62);
  (g.fillStyle = '#d6d6dc'), g.beginPath(), g.arc(w * 0.36, h * 0.44, w * 0.028, 0, 7), g.fill();
}
const barSign = (g, w, h) => { ground(g, w, h, '#1a1a1f'), roiMat(g, w, w * 0.5, h * 0.42, w * 0.84); };
const roller = (g, w, h) => { ground(g, w, h, '#8b857b'); (g.fillStyle = '#5f5a52'); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2.5); };

const CREAM = 0xd0c4a6, BLACK = 0x18181b, PANEL = 0x9b9ea8, LILAC = 0x857f8b, TALL = 4.9, RISE = 3.3;
const bar = {
  name: 'alexandras-mpoumpoulinas bar', at: AT, seed: 3865, levels: 6, gf: TALL, fh: RISE, back: 0, first: 1, paint: CREAM, slab: [0.28, 0xc9c2b2], flats: { rail: 'bars', iron: 0x3a3632, cloth: false }, worn: 0.25,
  ring: [[2, 13.4, 1], [13.1, 15.8, 0], [10.2, 29.6, 2], [8.2, 29.3, 2], [4.8, 47.4, 1], [-4.1, 45.7, 1]],
  frames: { N: { wall: 0 }, W: { wall: 5 } },
  storeys: { 0: [[0.35, 'blind'], [11, 'flats'], [11.36, 'blind']], 5: [[4.7, 'blind'], [11.4, 'flats'], [17.6, 'blind'], [24.4, 'flats'], [28.4, 'blind'], [32.85, 'flats']] },
  plain: [['N', 0, null, -0.8, TALL, 0, BLACK], ['W', 0, 17.8, -0.8, TALL, 0, BLACK], ['W', 17.8, null, -0.8, TALL, 0, 0xb3a58c]],
  panes: [...up(5, TALL, RISE, (y, k) => [1.4, 13, 25].map((u) => ['W', u, u + 3, y, y + RISE - 0.02, 0.03, WINDOW, 0, 1, k + 1])), ['W', 19.2, 21, 0, 2.7, 0.05, DOOR], ['W', 26.4, 28.6, 0.6, 3, 0.05, SHOP, SMALL]],
  boxes: [
    ['N', 0.26, 3.3, 0.12, 4.1, 0, 0.06, PANEL], ['N', 3.72, 7.42, 0.1, 4.22, 0, 0.06, PANEL], ['N', 7.9, 10.95, 0.12, 4.15, 0, 0.06, PANEL], ['N', 0.26, 3.3, 1.2, 1.27, 0.06, 0.1, 0x7c7f89], ['N', 7.9, 10.95, 1.2, 1.27, 0.06, 0.1, 0x7c7f89],
    ['W', 0.5, 5.05, 0.35, 4.35, 0, 0.06, LILAC], ['W', 5.85, 10.7, 0.35, 4.35, 0, 0.06, LILAC], ['W', 15.5, 17.4, 0.2, 3.6, 0, 0.06, 0xa3a0a2], ['W', 0.5, 5.05, 1.85, 1.89, 0.06, 0.08, 0x6d6874], ['W', 5.85, 10.7, 1.85, 1.89, 0.06, 0.08, 0x6d6874],
    ['W', 5.35, 5.5, 0, 21.2, 0.02, 0.17, 0xc9c5ba], ...[11.5, 14].map((u) => ['W', u, u + 1.1, 3.1, 4.3, 0.02, 0.5, 0xdedcd4, COOLER]), ['W', 11.3, 15.4, 2.92, 3.02, 0, 0.55, 0x2c2a2c],
    // the pergola on the roof, which one sees from far along the avenue
    ...[[1.2, -3.4], [6.6, -3.4], [1.2, -0.9], [6.6, -0.9]].map(([u, o]) => ['N', u, u + 0.12, 21.4, 24.2, o, o + 0.12, 0xe8e6df]), ...Array.from({ length: 9 }, (_, k) => ['N', 1.1 + k * 0.67, 1.2 + k * 0.67, 24.2, 24.34, -3.7, -0.5, 0xe8e6df]), ['N', 1, 6.9, 24.08, 24.2, -0.92, -0.8, 0xe8e6df],
    // the pots with small cypresses before the door
    ['N', 1.6, 4.1, -0.3, 0.32, 2.2, 2.7, 0x2b2725], ['N', 7, 10.4, -0.3, 0.32, 2.2, 2.7, 0x2b2725],
  ],
  hedges: [1.7, 2.6, 3.5, 7.1, 8, 8.9, 9.8].map((u, k) => ['N', u, u + 0.5, 2.45, 0.75 + 0.12 * (k % 3)]),
  street: [['clear', 'N', 2, 2, 2.5, 'tree'], ['clear', 'N', 6, 2, 2.5, 'tree'], ['clear', 'N', 10, 2, 2.5, 'tree'], ['plane', 'N', 0.7, 2.6, 0.6]],
  rails: [['N', 1.6, 10.4, 0, 0.8, 2.95, 'bars', 0x26302c]],
  sweeps: [{ path: [['N', 0], ['N'], ['W', null]], col: 0xc9c2b2, profile: [[0, 21.18], [0.75, 21.26], [0.8, 21.55], [0, 21.6]] }],
  boards: [['N', 4.35, 6.8, 0.02, 3.55, 0.09, 'door', 0.12], ['W', 0.95, 3.5, 2.95, 4.05, 0.1, 'sign', 0.15], ['W', 11.5, 13.2, 0.05, 2.8, 0.05, 'roller'], ['W', 22, 25.6, 0.05, 3, 0.05, 'roller']],
  pictures: { door: [230, 330, barDoor], sign: [290, 124, barSign], roller: [170, 150, roller] },
  glows: [['N', 5.6, 1.2, 2.4, 1.6, 1.3, 2.2]],
};

const GREY = 0x74747f, GREYS = '#74747f';
/** Torn posters, layer on layer. */
function posters(g, x, y, w, h, seed, cols) {
  const r = dice(seed);
  g.save(), g.beginPath(), g.rect(x, y, w, h), g.clip();
  for (let k = 0; k < (w * h) / 260; k++) (g.fillStyle = cols[Math.floor(r() * cols.length)]), g.beginPath(), g.moveTo(x + w * r(), y + h * r()), g.lineTo(x + w * r(), y + h * r()), g.lineTo(x + w * r(), y + h * r()), g.globalAlpha = 0.35, g.fill(), (g.globalAlpha = 1), g.fillRect(x + w * r(), y + h * r(), 5 + 12 * r(), 4 + 11 * r());
  g.restore();
}
/** Fat letters of no alphabet, as spray leaves them. */
function fat(g, x, y, w, h, n, fill, edge, seed) {
  const r = dice(seed), d = w / n; (g.lineJoin = 'round');
  for (let k = 0; k < n; k++) {
    const p = new Path2D(), a = x + k * d, t = y + h * 0.12 * r(), b = y + h * (0.88 + 0.12 * r()), m = y + h * (0.4 + 0.2 * r());
    p.moveTo(a + d * 0.1, t + h * 0.1), p.bezierCurveTo(a + d * 0.5, t - h * 0.1, a + d * 1.1, t, a + d * (0.8 + 0.3 * r()), m), p.quadraticCurveTo(a + d * 1.25, b, a + d * 0.6, b), p.lineTo(a + d * (0.35 + 0.2 * r()), m + h * 0.15), p.lineTo(a + d * 0.3, b), p.quadraticCurveTo(a - d * 0.15, m, a + d * 0.1, t + h * 0.1), p.closePath();
    (g.strokeStyle = edge), (g.lineWidth = h * 0.13), g.stroke(p), (g.fillStyle = fill), g.fill(p);
  }
}
/** Along the whole foot of the empty club: the great skull, the ticket window, boarded doors under posters. X: metres from its left end, Y: up from the pavement. */
function clubFoot(g, w, h) {
  const m = w / 16.3, X = (u) => u * m, Y = (y) => h - y * m;
  ground(g, w, h, GREYS); const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, 'rgba(20,18,26,.45)'), f.addColorStop(0.5, 'rgba(20,18,26,0)'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  posters(g, X(0.35), Y(3.5), X(4), 3.3 * m, 3, ['#a9a9b0', '#8a8a94', '#c4c4c8', '#6f8f9a', '#5d5d66', '#b9b6b2']);
  // the skull with its green band
  const cx = X(1.75), cy = Y(1.25), s = 0.72 * m;
  (g.lineJoin = 'round'), (g.strokeStyle = '#121214'), (g.lineWidth = s * 0.16);
  g.beginPath(), g.ellipse(cx - s * 1.25, cy - s * 0.1, s * 0.34, s * 0.5, -0.3, 0, 7), (g.fillStyle = '#dcdcde'), g.fill(), g.stroke();
  g.beginPath(), g.moveTo(cx - s * 1.05, cy + s * 0.2), g.bezierCurveTo(cx - s * 1.3, cy - s * 1.5, cx + s * 1.3, cy - s * 1.5, cx + s * 1.15, cy), g.lineTo(cx + s * 0.95, cy + s * 0.45), g.lineTo(cx + s * 0.95, cy + s * 1.25), g.quadraticCurveTo(cx + s * 0.3, cy + s * 1.6, cx - s * 0.2, cy + s * 1.1), g.closePath(), (g.fillStyle = '#e4e4e6'), g.fill(), g.stroke();
  (g.fillStyle = '#121214'); for (const [x, y, a, b] of [[0.2, 0, 0.27, 0.3], [0.85, 0, 0.2, 0.28], [0.58, 0.42, 0.1, 0.16]]) g.beginPath(), g.ellipse(cx + s * x, cy + s * y, s * a, s * b, 0, 0, 7), g.fill();
  (g.lineWidth = 2), g.beginPath(); for (let k = 0; k < 6; k++) g.moveTo(cx + s * (0.2 + k * 0.13), cy + s * 0.72), g.lineTo(cx + s * (0.2 + k * 0.13), cy + s * 1.05); g.moveTo(cx + s * 0.15, cy + s * 0.88), g.lineTo(cx + s * 0.92, cy + s * 0.88), g.stroke();
  (g.strokeStyle = '#2f9c92'), (g.lineWidth = s * 0.16), g.beginPath(), g.moveTo(cx - s * 0.05, cy - s * 1.12), g.quadraticCurveTo(cx - s * 0.5, cy - s * 0.3, cx - s * 0.25, cy + s * 0.9), g.stroke();
  (g.fillStyle = '#b9b9bd'), g.fillRect(X(2.85), Y(1.75), 1.1 * m, 0.75 * m), (g.fillStyle = '#4a2420'), g.fillRect(X(2.95), Y(1.65), 0.9 * m, 0.55 * m);
  (g.fillStyle = '#8f8f97'), g.fillRect(X(4.45), Y(2.7), 0.75 * m, 2.7 * m), (g.fillStyle = '#b4602e'), g.fillRect(X(4.45), Y(2.75), 0.75 * m, 0.8 * m);
  posters(g, X(5.95), Y(2.75), 3.1 * m, 2.6 * m, 9, ['#d95fa0', '#e58fbd', '#e9e7e6', '#cfcdd0', '#c6417f', '#8a8a94']);
  for (const u of [6.75, 7.85]) (g.fillStyle = '#17171a'), g.fillRect(X(u), Y(1.9), 0.42 * m, 0.62 * m);
  posters(g, X(10.4), Y(2.7), 1.1 * m, 2.6 * m, 21, ['#8f3a40', '#77757f', '#a2606a', '#4e4c55']);
  (g.fillStyle = '#75688a'), g.fillRect(X(11.5), 0, 4.3 * m, h * 0.52), (g.fillStyle = '#17171a'), g.fillRect(X(11.55), Y(1.95), 4.1 * m, 1.9 * m);
  fat(g, X(11.8), Y(1.85), 3.5 * m, 1.65 * m, 4, '#b9bcc2', '#17171a', 6), (g.fillStyle = '#b32630'); for (const [u, y] of [[12.1, 0.7], [13.35, 0.9], [14.6, 1.3]]) g.beginPath(), g.ellipse(X(u), Y(y), 3, 9, 0, 0, 7), g.fill();
  (g.fillStyle = '#26262b'), g.fillRect(X(5.5), 0, 0.42 * m, h), g.fillRect(X(9.85), 0, 0.42 * m, h);
}
/** The upper floor behind its frame of white iron: the glass is gone, one sees the peeling wall. */
function lattice(g, w, h) {
  ground(g, w, h, '#8a8a90'); const r = dice(5);
  for (let k = 0; k < 60; k++) (g.fillStyle = ['#9c9ca2', '#77777e', '#a8a6a6', '#6a6a72'][k % 4]), g.beginPath(), g.ellipse(w * r(), h * (0.4 + 0.6 * r()), 6 + 22 * r(), 3 + 9 * r(), 0, 0, 7), g.fill();
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#26252d'), f.addColorStop(0.32, '#3a3942'), f.addColorStop(0.42, 'rgba(58,57,66,0)'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = '#3b2a2c'), g.fillRect(w * 0.085, h * 0.68, w * 0.03, h * 0.32);
  (g.fillStyle = '#cfccc4'); for (let k = 0; k <= 12; k++) g.fillRect((w * k) / 12 - 2, 0, 4, h); for (const y of [0.02, 0.4, 0.72, 0.97]) g.fillRect(0, h * y, w, 2.5);
}
const slingshot = (g, w, h) => { ground(g, w, h, GREYS); g.save(), g.transform(1, 0, -0.18, 1, w * 0.02, 0), says(g, 'σφεντόνα', w * 0.51 + 2, h * 0.5 + 2, w * 0.94, 'didot', h * 0.8, '#3c3540'), says(g, 'σφεντόνα', w * 0.51, h * 0.5, w * 0.94, 'didot', h * 0.8, '#a4546f'), g.restore(); };
const club = {
  name: 'alexandras-mpoumpoulinas club', at: AT, seed: 3866, levels: 2, gf: 4.2, fh: 4.2, back: 0, first: 9, paint: GREY, worn: 0.75,
  ring: [[13.1, 15.8, 1], [29.1, 19.1, 1], [21.6, 55.5, 1], [2.9, 51.6, 1], [3.8, 47.2, 2], [6.5, 47.8, 2]],
  frames: { N: { wall: 0 }, E: { wall: 1 }, S: { wall: 2 }, W: { wall: 3 } },
  storeys: { 0: [[16.33, 'blind']], 1: [[37.17, 'blind']], 2: [[19.1, 'blind']], 3: [[4.5, 'blind']] },
  plain: [['N', 0, null, -0.8, 4.2, 0, GREY], ['E', 0, null, -0.8, 4.2, 0, GREY], ['S', 0, null, -0.8, 4.2, 0, GREY], ['W', 0, null, -0.8, 4.2, 0, GREY]],
  panes: [],
  boxes: [
    ['N', 0, 16.33, 4.12, 5.28, 0, 1.2, 0x7d7d87], ['N', 0, 16.33, 7.62, 8.6, 0, 1.2, GREY], ['N', 0, 1.15, 5.28, 7.62, 0, 1.2, GREY], ['N', 15.85, 16.33, 5.28, 7.62, 0, 1.2, GREY], ['N', 0, 0.32, -0.6, 4.12, 0, 0.16, GREY], ['N', 15.95, 16.33, -0.6, 4.12, 0, 0.16, GREY],
    ['N', 2.6, 14.4, 2.98, 3.06, 0, 1.05, 0x34333a], ['N', 5.55, 5.85, -0.6, 4.12, 0.05, 0.3, 0x26262b], ['N', 9.9, 10.2, -0.6, 4.12, 0.05, 0.3, 0x26262b],
    // floodlights that once shone on the name
    ...[2, 4.6, 7.4, 10.4, 13.2].flatMap((u) => [['N', u, u + 0.06, 8.6, 9.35, 0.5, 0.56, 0x3a3a40], ['N', u - 0.2, u + 0.24, 8.95, 9.3, 0.56, 0.86, 0xb9b8b2]]),
  ],
  boards: [['N', 0.02, 16.31, 0, 4.1, 0.04, 'foot'], ['N', 1.15, 15.85, 5.28, 7.62, 1.12, 'lattice'], ['N', 7.2, 11.2, 7.72, 8.5, 1.23, 'name']],
  street: [['clear', 'N', 2, 2, 2.5, 'tree'], ['clear', 'N', 6, 2, 2.5, 'tree'], ['clear', 'N', 10, 2, 2.5, 'tree'], ['clear', 'N', 14, 2, 2.5, 'tree'], ['plane', 'N', 0.4, 2.6, 0.55], ['bush', 'N', 13.4, 2.5, 0.8], ['bush', 'N', 15, 2.5, 0.9]],
  pictures: { foot: [700, 176, clubFoot], lattice: [590, 94, lattice], name: [360, 70, slingshot] },
};

const TAUPE = 0xaba196, LIME = 0xc6c4ca, LIMES = '#c6c4ca', STONE = 0xc9c2b6, LOW = 3.3, STEP = 3.05, TOP = LOW + 4 * STEP;
/** A window of the ground floor: blind, behind wrought iron, scrawled over. */
const barred = (seed) => (g, w, h) => {
  ground(g, w, h, '#8f8c8a'), (g.fillStyle = '#2b2a2e'), g.fillRect(w * 0.06, h * 0.07, w * 0.88, h * 0.86); (g.fillStyle = '#4a484c'); for (let y = h * 0.12; y < h * 0.9; y += 6) g.fillRect(w * 0.06, y, w * 0.88, 2);
  (g.strokeStyle = '#111113'), (g.lineWidth = 2.5), g.beginPath(); for (let k = 1; k < 9; k++) g.moveTo((w * k) / 9, h * 0.05), g.lineTo((w * k) / 9, h * 0.95); g.moveTo(w * 0.05, h * 0.7), g.lineTo(w * 0.95, h * 0.7), g.stroke();
  const r = dice(seed); (g.strokeStyle = 'rgba(150,72,66,.7)'), (g.lineWidth = 4), g.beginPath(), g.moveTo(w * 0.15, h * 0.5); for (let k = 1; k < 8; k++) g.lineTo(w * (0.12 + 0.1 * k), h * (0.25 + 0.4 * r())); g.stroke();
};
/** One stroke of the can. */
const tag = (seed, thick) => (g, w, h) => {
  ground(g, w, h, LIMES); const r = dice(seed); (g.strokeStyle = '#1d1c20'), (g.lineCap = g.lineJoin = 'round'), (g.lineWidth = thick), g.beginPath(), g.moveTo(w * 0.06, h * 0.45);
  for (let k = 1; k < 9; k++) g.bezierCurveTo(w * (0.1 * k), h * r(), w * (0.1 * k + 0.08 * r()), h * r(), w * (0.1 * k + 0.05), h * (0.3 + 0.45 * r())); g.stroke();
};
const throwUp = (g, w, h) => { ground(g, w, h, LIMES), fat(g, w * 0.08, h * 0.1, w * 0.82, h * 0.78, 3, '#2a292d', '#17171a', 17), (g.strokeStyle = '#d6d4da'), (g.lineWidth = 2.5); const r = dice(4); for (let k = 0; k < 5; k++) g.beginPath(), g.ellipse(w * (0.2 + 0.14 * k), h * 0.5, w * 0.05, h * (0.2 + 0.1 * r()), 0.4 * r(), 0, 5), g.stroke(); };
const cellar = (g, w, h) => { ground(g, w, h, '#2a2a2d'); (g.fillStyle = '#55545a'); for (let x = 4; x < w; x += 9) g.fillRect(x, 0, 2, h); };
const rooms = (g, w, h) => { ground(g, w, h, '#8c2446'); [...'ROOMS ARES'].forEach((c, k) => says(g, c, w / 2, h * (0.055 + 0.099 * k), w * 0.7, 'plain', 30, '#f2dfe6')); };
const flats = {
  name: 'alexandras-mpoumpoulinas flats', at: AT, seed: 22637, levels: 7, gf: LOW, fh: STEP, back: 2, first: 1, paint: TAUPE, slab: [0.24, 0xb8b0a4], flats: { rail: 'ornate', iron: 0x2f2d2c, cloth: false }, worn: 0.35,
  // the map lets the side step out by two metres behind the corner; the photographs show it running straight to the avenue
  ring: [[-7.1, 10.2, 1], [-11.6, 32.2, 0], [-27.6, 29, 0], [-23.4, 7.3, 1]],
  frames: { N: { wall: 3 }, E: { wall: 0 }, sign: { wall: 0, from: [-3.2, 5], to: [-3.2, 3.4] }, back: { wall: 0, from: [-3.24, 3.4], to: [-3.24, 5] } },
  storeys: { 3: [[0.3, 'blind'], [3.35, 'flats'], [8.1, 'blind'], [15.8, 'flats', { rail: 'bars', iron: STONE }], [16.55, 'blind']], 0: [[6.4, 'flats'], [14.5, 'blind'], [21.6, 'flats'], [22.45, 'blind']] },
  plain: [['N', 0, null, -0.8, LOW, 0, LIME], ['E', 0, null, -0.8, LOW, 0, 0xc2bfbb]],
  panes: [...up(4, LOW, STEP, (y, k) => [['N', 4.2, 7.2, y, y + STEP - 0.02, 0.48, WINDOW, 0, 1, k + 1], ['E', 7.1, 13.9, y, y + STEP - 0.02, 0.03, WINDOW, 0, 2, k + 1]]), ['N', 8.9, 12, 0, 2.85, 0.05, DOOR, 0, 2], ['E', 8.1, 10.3, 0, 2.7, 0.05, DOOR]],
  boxes: [
    ['N', 3.4, 8.02, LOW, TOP, 0, 0.45, TAUPE], ['N', 3.35, 8.07, LOW - 0.12, LOW + 0.06, 0, 0.52, STONE], ['N', 0, 16.55, -0.6, 0.14, 0, 0.08, 0x8f8b88], ['E', 0, 22.45, -0.6, 0.3, 0, 0.08, 0x9a9693], ['E', 0, 22.45, LOW - 0.1, LOW + 0.05, 0, 0.1, STONE],
    ['N', 8.55, 8.88, -0.4, 2.95, 0, 0.12, 0xd9d6d4], ['N', 12.02, 12.35, -0.4, 2.95, 0, 0.12, 0xd9d6d4], ...[[1, 2.8], [4.9, 6.6], [13.1, 14.9]].map(([a, z]) => ['N', a, z, -0.3, 0.26, 0.1, 1.15, 0xd3cecb]),
    ['E', 21.4, 22.2, 2.4, 3, 0.02, 0.36, 0xdedcd4, COOLER], ['E', 14.2, 15, 2.55, 3.15, 0.02, 0.36, 0xdedcd4, COOLER],
  ],
  sweeps: [{ path: [['E', 0], ['E'], ['N', null]], col: 0xb8b0a4, profile: [[0, TOP - 0.2], [1.25, TOP - 0.1], [1.3, TOP + 0.35], [1.15, TOP + 0.35], [1.12, TOP + 0.06], [0, TOP + 0.04]] }],
  rails: [['N', 8.5, 13.2, 0, 1.15, 1.35, 'bars', 0x1f1f22], ['N', -1.1, 16.5, TOP + 0.35, 0.7, 1.22, 'bars', 0x3a3734], ['E', 0, 23.5, TOP + 0.35, 0.7, 1.22, 'bars', 0x3a3734], ['N', 2, 11.8, 0, 0.8, 2.95, 'bars', 0x26302c], ['N', 14.4, 16.5, 0, 0.8, 2.95, 'bars', 0x26302c]],
  street: [['clear', 'N', 2, 2, 2.5, 'tree'], ['clear', 'N', 6, 2, 2.5, 'tree'], ['clear', 'N', 10, 2, 2.5, 'tree'], ['clear', 'N', 14, 2, 2.5, 'tree']],
  boards: [...[1.5, 4.9].map((u, k) => ['N', u, u + 1.7, 1.15, 2.6, 0.05, k ? 'barB' : 'barA']), ['N', 13.2, 14.6, 1.6, 2.85, 0.05, 'barA'], ...[1.3, 4.1, 11.5, 16.2, 19.1].map((u, k) => ['E', u, u + 1.75, 1.35, 2.75, 0.05, k % 2 ? 'barB' : 'barA']), ['E', 1.4, 3, 0.38, 0.95, 0.05, 'cellar'], ['E', 4.2, 5.8, 0.38, 0.95, 0.05, 'cellar'],
    ['N', 3.25, 4.85, 0.75, 1.85, 0.04, 'tag'], ['N', 6.65, 8.45, 0.2, 1.3, 0.04, 'fat'], ['N', 14.95, 16.3, 0.35, 1.7, 0.04, 'round'], ['sign', 0, null, 4.6, 13.4, 0, 'rooms', 0.25], ['back', 0, null, 4.6, 13.4, 0, 'rooms', 0.25]],
  pictures: { barA: [110, 92, barred(7)], barB: [110, 92, barred(31)], tag: [130, 90, tag(12, 5)], fat: [150, 92, throwUp], round: [110, 110, tag(40, 9)], cellar: [80, 30, cellar], rooms: [62, 341, rooms] },
};

const SPAN = 21.83, SILL = 3.3, CREST = 7.8;
const blotch = (g, r, x, y, wide, high, col) => { (g.fillStyle = col), g.beginPath(); for (let k = 0; k < 9; k++) { const a = (k / 9) * 6.283, q = 0.6 + 0.5 * r(); g.lineTo(x + Math.cos(a) * wide * q, y + Math.sin(a) * high * q); } g.fill(); };
/** The bare upper wall: rows of holes where beams or tiles sat, brick where the plaster fell, and black remains of painted letters. */
function torn(g, w, h) {
  const m = w / SPAN, r = dice(23); ground(g, w, h, '#b5afa5');
  for (let k = 0; k < 90; k++) blotch(g, r, w * r(), h * r(), m * (0.3 + 0.9 * r()), m * (0.15 + 0.4 * r()), ['#c6c0b2', '#a9a49c', '#cfc7b2', '#b9b0a2'][k % 4]);
  for (let k = 0; k < 150; k++) { const u = r(); blotch(g, r, w * (k % 3 ? u * 0.32 : 0.75 + 0.25 * u), h * (k % 2 ? 0.05 + 0.25 * r() : 0.6 + 0.4 * r()), m * (0.08 + 0.34 * r() * r()), m * (0.06 + 0.24 * r()), ['#ab8c7a', '#a07f6d', '#b39a89'][k % 3]); }
  (g.fillStyle = '#8b8378'), g.fillRect(0, 0, w, h * 0.05), (g.fillStyle = '#a28f80'), g.fillRect(w * 0.25, h * 0.15, w * 0.6, 4), (g.fillStyle = '#7f6455'), g.fillRect(0, h * 0.95, w, h * 0.05);
  for (let y = 0.27; y < 0.92; y += 0.12) for (let u = 0.4; u < SPAN; u += 0.55) if (r() > 0.25) (g.fillStyle = r() > 0.5 ? '#8d867c' : '#756d64'), g.beginPath(), g.arc(u * m, h * y, 1.9, 0, 7), g.fill();
  for (let k = 0; k < 9; k++) {
    const x = (6.8 + k * 0.95) * m, top = h * (0.3 + 0.12 * (k % 3) * r()), low = h * (0.86 - 0.1 * r() * (k % 2 + 1));
    (g.fillStyle = '#3b3742'), g.fillRect(x, top, m * 0.24, low - top), g.fillRect(x, low - m * 0.24, m * 0.72, m * 0.22), g.fillRect(x + m * 0.1, top + (low - top) * 0.4 * r(), m * 0.65, m * 0.22); if (k % 2 === 0) g.fillRect(x + m * 0.5, top + m * 0.2, m * 0.22, (low - top) * 0.8);
    for (let j = 0; j < 9; j++) (g.fillStyle = '#bdb6a8'), g.fillRect(x + m * 0.8 * r(), top + (low - top) * r(), 2 + 6 * r(), 2 + 5 * r());
  }
}
/** Its foot under paper and paint, in two halves so that it stays sharp beside the pavement: from = metres where the half begins. */
const paper = (from) => (g, w, h) => {
  const m = w / (SPAN / 2), Y = (y) => h - y * m; g.save(), g.translate(-from * m, 0);
  ground(g, SPAN * m, h, '#85767a');
  posters(g, 0, 0, SPAN * m, h, 11, ['#8c7c7c', '#a39c9b', '#77696d', '#99888a', '#6d6266']);
  posters(g, 3 * m, 0, 11 * m, 0.95 * m, 12, ['#7fa3b8', '#c9cdd0', '#5b86a6', '#e0dfdb', '#8e5a55']);
  posters(g, 12.5 * m, 0, 9.3 * m, 0.8 * m, 13, ['#6b2c2a', '#7d3a34', '#c4bfbb', '#9a8f8d']);
  posters(g, 0.3 * m, Y(2), 3 * m, 1.4 * m, 14, ['#79a287', '#a8a5a2', '#8a7a7f', '#c9c8c4']);
  (g.strokeStyle = '#5b4f52'), (g.lineWidth = 2); for (const y of [0.7, 1.3, 1.9]) g.beginPath(), g.moveTo(1 * m, Y(y)), g.lineTo(8 * m, Y(y)), g.stroke();
  posters(g, 7.3 * m, Y(2.4), 1.4 * m, 2 * m, 15, ['#dcdcda', '#b9c3c8', '#8fa0ab', '#efeeea']);
  fat(g, 8.9 * m, Y(2.35), 4.2 * m, 2 * m, 5, '#3f9fc4', '#1f5876', 8);
  posters(g, 13.3 * m, Y(2.4), 0.9 * m, 2.1 * m, 16, ['#d9d9dc', '#6d7fb0', '#b7b9c2', '#efeeea']);
  fat(g, 14.5 * m, Y(2.3), 3.1 * m, 1.5 * m, 4, '#8b8190', '#1c1a20', 19);
  for (let k = 0; k < 4; k++) (g.fillStyle = k % 2 ? '#a5a6a6' : '#939595'), g.fillRect((17.8 + k * 0.72) * m, Y(2.55), 0.66 * m, 2.45 * m), (g.strokeStyle = '#6d6c70'), (g.lineWidth = 2), g.strokeRect((17.9 + k * 0.72) * m, Y(2.4), 0.46 * m, 2.1 * m);
  (g.strokeStyle = '#96404e'), (g.lineWidth = 3), g.beginPath(), g.ellipse(18.6 * m, Y(1.7), 0.3 * m, 0.45 * m, 0.2, 0, 6), g.stroke();
  (g.fillStyle = 'rgba(40,34,36,.35)'), g.fillRect(0, Y(0.25), SPAN * m, 0.25 * m); g.restore();
};
const RUIN = 0xb0a89c;
const ruin = {
  name: 'alexandras-mpoumpoulinas ruin', at: AT, seed: 3864, levels: 2, gf: SILL, fh: CREST - SILL, back: 0, first: 9, paint: RUIN, worn: 0.8,
  ring: [[-44.8, 3, 1], [-23.4, 7.3, 0], [-25.8, 19.4, 2], [-47.3, 15.1, 0]],
  frames: { N: { wall: 0 }, S: { wall: 2 } },
  storeys: { 0: [[21.83, 'blind']], 2: [[21.89, 'blind']] },
  plain: [['N', 0, null, -0.8, SILL, 0, 0x85767a], ['S', 0, null, -0.8, SILL, 0, RUIN]],
  panes: [],
  boxes: [['N', 0, SPAN, SILL - 0.08, SILL + 0.12, 0, 0.16, 0x8a7263], ['N', 0, SPAN, CREST - 0.12, CREST + 0.1, -0.3, 0.14, 0x8b8378], ['N', 20.95, 21.45, -0.6, 3, 0.05, 0.22, 0xa3a19e]],
  rails: [['N', 13.5, 18.3, 0, 0.8, 2.95, 'bars', 0x26302c]],
  street: [['clear', 'N', 3, 2, 3, 'tree'], ['clear', 'N', 9, 2, 3, 'tree'], ['clear', 'N', 15, 2, 3, 'tree'], ['clear', 'N', 20, 2, 2.5, 'tree'], ['plane', 'N', 0.7, 2.5, 0.6]],
  // from about its middle the pavement of this wall lies in the next piece of the map, where `street` of this house puts nothing: so the bush is a hedge, and the second tree (u 19.2, o 2.3) is missing
  hedges: [['N', 11.5, 13, 2.45, 1.1]],
  boards: [['N', 0, SPAN / 2, 0, SILL - 0.08, 0.04, 'paperA'], ['N', SPAN / 2, SPAN, 0, SILL - 0.08, 0.04, 'paperB'], ['N', 0, SPAN, SILL + 0.12, CREST - 0.12, 0.04, 'torn']],
  pictures: { paperA: [700, 206, paper(0)], paperB: [700, 206, paper(SPAN / 2)], torn: [700, 137, torn] },
};

export const PORTRAITS = { '17_20': { 3864: ruin, 3865: bar, 3866: club, 22637: flats } };
