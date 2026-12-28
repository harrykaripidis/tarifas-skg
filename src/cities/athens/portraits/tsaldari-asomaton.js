// Παναγή Τσαλδάρη with Αγίων Ασωμάτων and Θερμοπυλών, measured on panoramas of 2022 and 2023 (Mapillary 1735972550151623, 798578074989957, 1423603085057257, 170308472248566, 419977053555351,
// 592125869203310, 1339103086586414, 379514200762089, 195089356250255, 525555489064699, 702485274127246, 1008046929918729, 314844817327434, 349799806927691) that tools/fronts-flat.py straightened. The map has blocks of flats where a show room, a row of shops of one storey and two old houses stand.
import { BIG, CLOTHES, DOOR, OFFICE, SHOP, SMALL, ground, plate, says } from './draw.js';

const AT = [-1358, -523];
const dice = (seed) => { let s = seed * 7919 + 104729; const next = () => (s = (s * 16807) % 2147483647) / 2147483647; next(), next(); return next; };
/** Tags that say nothing. */
function scrawl(g, x, y, w, h, col, seed) {
  const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = Math.max(1.5, h * 0.06)), (g.lineCap = g.lineJoin = 'round'), g.beginPath(), g.moveTo(x, y + h * r());
  for (let k = 1; k <= 7; k++) g.quadraticCurveTo(x + (w * (k - 0.8 + 0.5 * r())) / 7, y + h * r(), x + (w * k) / 7, y + h * r());
  g.stroke();
}
/** Letters as fat as balloons, which nobody can read. */
function balloons(g, x, y, w, h, fill, line, halo, seed) {
  const r = dice(seed), n = Math.max(3, Math.round(w / h / 0.75)), one = Array.from({ length: n }, (_, k) => [x + (w * (k + 0.5)) / n, y + h * (0.46 + 0.1 * r()), (w / n) * (0.52 + 0.14 * r()), h * (0.36 + 0.1 * r()), r() - 0.5]);
  for (const [grow, col] of [[h * 0.13, halo], [h * 0.055, line], [0, fill]]) (g.fillStyle = col), one.forEach(([a, b, p, q, t]) => { g.beginPath(), g.ellipse(a, b, p + grow, q + grow, t, 0, 7), g.fill(), g.beginPath(), g.ellipse(a + p * 0.4, b + q * 0.45, p * 0.55 + grow, q * 0.55 + grow, 0, 0, 7), g.fill(); });
  (g.strokeStyle = line), (g.lineWidth = h * 0.05), (g.lineCap = 'round');
  one.forEach(([a, b, p, q, t], k) => { g.beginPath(), g.moveTo(a - p * 0.5, b - q * 0.6), g.quadraticCurveTo(a + p * t, b, a - p * 0.1, b + q * 0.7), g.stroke(); if (k % 2) g.beginPath(), g.arc(a + p * 0.15, b - q * 0.2, q * 0.2, 0, 7), g.stroke(); });
}
const slats = (g, x, y, w, h, light, dark) => { (g.fillStyle = light), g.fillRect(x, y, w, h), (g.fillStyle = dark); for (let q = y; q < y + h; q += 5) g.fillRect(x, q, w, 2); };
/** Pictures of colour strips: the blinds behind the windows of the upper floor, a white post between every two. */
const strips = (n, seed) => (g, w, h) => {
  ground(g, w, h, '#f0efec'); const r = dice(seed), C = ['#e0692e', '#2f8fa6', '#46b84c', '#f0d23a', '#c4475f', '#e8e6a8'];
  for (let k = 0; k < n; k++) {
    const a = (w * k) / n + 5, b = w / n - 10; (g.fillStyle = '#4b5658'), g.fillRect(a, 6, b, h - 14); let c = Math.floor(6 * r());
    for (let q = 0; q < 5; q++) (g.fillStyle = C[(c + q) % 6]), g.fillRect(a + 1 + (q * b) / 5, 12, b / 5 - 1.5, h * (0.62 + 0.24 * r()));
    (g.fillStyle = 'rgba(225,240,245,.22)'), g.beginPath(), g.moveTo(a, 6), g.lineTo(a + b * 0.6, 6), g.lineTo(a, h * 0.7), g.fill();
  }
};
/** The raised white letters, with the smile under «go», and signs of another script of which only the look is kept. */
const fashion = (at, go, far) => (g, w, h) => {
  ground(g, w, h, '#b4b7bb'); (g.fillStyle = '#d9dadc'), g.fillRect(0, h * 0.5, w, h * 0.08);
  for (const [d, col] of [[3, '#6f7276'], [0, '#ffffff']]) {
    says(g, 'FASHION', at + d, h * 0.52 + d, 192, 'plain', h * 0.8, col, 900), says(g, 'go', go + d, h * 0.42 + d, 44, 'round', h * 0.56, col);
    (g.strokeStyle = col), (g.lineWidth = 4), (g.lineCap = 'round'), g.beginPath(), g.arc(go + d, h * 0.42 + d, h * 0.42, 0.18 * Math.PI, 0.82 * Math.PI), g.stroke();
    const r = dice(77); for (let k = 0; k < 5; k++) for (let q = 0; q < 5; q++) { const x = far + k * h * 0.64 + d, y = h * (0.24 + 0.13 * q) + d, t = 0.2 * r(); (g.lineWidth = 3), g.beginPath(), q % 2 ? (g.moveTo(x + h * t, y - h * 0.14), g.quadraticCurveTo(x + h * 0.26, y, x + h * (0.1 + t), y + h * 0.2)) : (g.moveTo(x, y + h * 0.05), g.lineTo(x + h * (0.34 + t), y - h * 0.04)), g.stroke(); }
  }
};
const roller = (seed, fill, line, halo) => (g, w, h) => { slats(g, 0, 0, w, h, '#8d8a86', '#6d6a67'); balloons(g, w * 0.06, h * 0.42, w * 0.86, h * 0.44, fill, line, halo, seed), scrawl(g, w * 0.55, h * 0.2, w * 0.35, h * 0.16, '#26262a', seed + 5); };
const wild = (g, w, h) => { slats(g, 0, 0, w, h, '#9a8b80', '#7b6e65'); (g.fillStyle = '#5b4a42'), g.fillRect(w * 0.48, 0, w * 0.03, h); balloons(g, w * 0.03, h * 0.34, w * 0.88, h * 0.52, '#cfc6bb', '#231d1c', '#b0402f', 31), scrawl(g, w * 0.3, h * 0.16, w * 0.3, h * 0.14, '#3f9c86', 8); };
const yellowPiece = (g, w, h) => { ground(g, w, h, '#e9e2da'); balloons(g, w * 0.08, h * 0.42, w * 0.8, h * 0.4, '#d8a92c', '#4d3a12', '#2c6f64', 17), scrawl(g, w * 0.5, h * 0.3, w * 0.22, h * 0.06, '#2c6f64', 3); };
const tagged = (seed) => (g, w, h) => { ground(g, w, h, '#efedea'); scrawl(g, w * 0.15, h * 0.35, w * 0.6, h * 0.14, seed % 2 ? '#b8508a' : '#2b2b30', seed), scrawl(g, w * 0.2, h * 0.58, w * 0.6, h * 0.12, '#33323a', seed + 9), scrawl(g, w * 0.15, h * 0.76, w * 0.6, h * 0.12, seed % 2 ? '#b8508a' : '#4c4b88', seed + 4); };

const IRON = 0x3d3a36, WHITE = 0xf0efec, GREY = 0x8f8c8a;
const showroom = {
  name: 'tsaldari-asomaton-fashion', at: AT, seed: 12210, levels: 2, gf: 4.95, fh: 3.35, back: 0, first: 9, paint: WHITE,
  ring: [[-35.1, -11, 2], [-33, -12.1, 2], [-37.5, -19.6, 0], [-21.5, -29.2, 1], [-13.4, -14.4, 1], [-15.8, -4.1, 1], [-27.2, 2.3, 0]],
  frames: { S: { wall: 5 }, E: { wall: 4 }, T: { wall: 3 }, s: { wall: 5, from: [0, -3], to: [11.75, -3] }, e: { wall: 4, from: [1.32, -3], to: [9.43, -3] }, t: { wall: 3, from: [1.15, -3], to: [16.87, -3] }, end: { wall: 5, from: [0, 0], to: [0, -3] }, stop: { wall: 3, from: [16.87, -3], to: [16.87, 0] } },
  storeys: { 5: [[13.07, 'blind']], 4: [[10.57, 'blind']], 3: [[16.87, 'blind']] },
  plain: [['S', 0, null, 3.75, 4.95, 0, WHITE], ['E', 0, null, 3.75, 4.95, 0, WHITE], ['T', 0, null, 3.75, 4.95, 0, WHITE], ['s', 0, null, -0.4, 3.8, 0, GREY], ['e', 0, null, -0.4, 3.8, 0, GREY], ['t', 0, null, -0.4, 3.8, 0, 0xb9b6b2], ['end', 0, null, -0.4, 3.8, 0, 0xe9e2da], ['stop', 0, null, -0.4, 3.8, 0, 0xe9e2da]],
  panes: [['t', 2.2, 4.1, 0.3, 2.9, 0.04, BIG, CLOTHES], ['t', 5.1, 7, 0.3, 2.9, 0.04, BIG, CLOTHES], ['t', 12.2, 14.6, 0.1, 2.9, 0.04, BIG, CLOTHES]],
  boxes: [
    ...[[0, 0.5], [4.5, 5.1], [9.3, 9.85]].map(([a, z]) => ['S', a, z, -0.8, 3.76, -0.5, 0.02, WHITE]), ...[[1.4, 1.95], [7, 7.65]].map(([a, z]) => ['E', a, z, -0.8, 3.76, -0.5, 0.02, WHITE]), ...[[1.5, 2.1], [6.2, 7.3], [10.5, 11.7], [15.2, 16.8]].map(([a, z]) => ['T', a, z, -0.8, 3.76, -0.5, 0.02, WHITE]),
    ...[['S', 13.07, 8], ['E', 10.57, 5], ['T', 16.87, 10]].flatMap(([f, l, n]) => [...Array.from({ length: n + 1 }, (_, k) => ['S', 'E', 'T'].includes(f) && [f, Math.max(0, (l * k) / n - 0.1), Math.min(l, (l * k) / n + 0.1), 5, 7.35, 0, 0.16, WHITE]), [f, 0, l, 7.35, 8.42, 0, 0.18, 0xf6f5f2], [f, 0, l, 4.93, 5.05, 0, 0.2, 0xf6f5f2]]),
    ['s', 3.5, 4.5, -0.4, 2.7, 0, 0.05, 0x3f3431],
  ],
  floors: [['S', [[0, 0], [13.07, 0], [11.75, -3.05], [0, -3.05]], 3.76, false, 0xdedbd6], ['E', [[0, 0], [10.57, 0], [9.43, -3.05], [1.32, -3.05]], 3.76, false, 0xdedbd6], ['T', [[0, 0], [16.87, 0], [16.87, -3.05], [1.15, -3.05]], 3.76, false, 0xdedbd6]],
  boards: [['S', 0.1, 12.97, 5.06, 7.34, 0.04, 'strips8', 0.12], ['E', 0.1, 10.47, 5.06, 7.34, 0.04, 'strips5', 0.12], ['T', 0.1, 16.77, 5.06, 7.34, 0.04, 'strips10', 0.12],
    ['S', 0.05, 13.02, 3.82, 4.9, 0.05, 'signS', 0.1], ['E', 0.05, 10.52, 3.82, 4.9, 0.05, 'signE', 0.1], ['T', 0.05, 16.8, 3.82, 4.9, 0.05, 'signT', 0.1],
    ['end', 0.2, 2.8, 0, 2.6, 0.03, 'yellow'], ['s', 5.2, 7.4, 0, 2.8, 0.05, 'rollA'], ['s', 8.2, 10.8, 0, 2.8, 0.05, 'rollB'], ['e', 1.4, 6.4, 0.05, 3, 0.05, 'wild'], ['e', 6.8, 7.9, 0, 2.8, 0.05, 'rollA'], ['t', 8.4, 10.6, 0, 2.9, 0.05, 'rollB'],
    ['S', 9.32, 9.83, 0.2, 2.6, 0.035, 'tagA'], ['E', 1.42, 1.93, 0.2, 2.6, 0.035, 'tagB'], ['E', 7.05, 7.6, 0.2, 2.6, 0.035, 'tagC'], ['T', 6.25, 7.25, 0.4, 2.4, 0.035, 'tagA']],
  rails: [['S', 0.5, 12.6, -0.1, 0.95, 3.1, 'bars', IRON], ['E', 0.6, 4.2, -0.1, 0.95, 3.1, 'bars', IRON], ['E', 5.2, 8.4, -0.1, 0.95, 3.1, 'bars', IRON]],
  // T reaches over Θερμοπυλών into the garden round the church, whose palms and dark trees close the view
  street: [['clear', 'S', 10.1, 3.4, 3, 'tree'], ['clear', 'T', 3, 23, 11, 'tree'], ['lamp', 'E', 4.6, 2.6], ['mulberry', 'E', 0.2, 2.5, 0.5], ...[1, 3.4, 5.8, 8.2, 10.6, 13, 15.4].map((u) => ['bollard', 'T', u, 2.8]),
    ['palm', 'T', -3, 17.8, 1.1], ['palm', 'T', -2, 15.6, 1.5], ['fan', 'T', -5, 17.6, 0.8], ['mulberry', 'T', 11.5, 17, 1.3], ['mulberry', 'T', 8, 17, 1.5], ['pine', 'T', -5.4, 20.4, 0.9], ['plane', 'T', -6.2, 26.6, 1.7], ['mulberry', 'T', 28, 17, 1.4], ['thicket', 'T', 6, 16.5, 1], ['thicket', 'T', -4, 18.5, 1], ['bush', 'T', -5.5, 22, 1]],
  pictures: { strips8: [460, 80, strips(8, 5)], strips5: [350, 80, strips(5, 23)], strips10: [580, 80, strips(10, 41)], signS: [640, 54, fashion(195, 372, 435)], signE: [520, 54, fashion(205, 418, 900)], signT: [700, 46, fashion(300, 428, 34)],
    yellow: [160, 160, yellowPiece], rollA: [150, 190, roller(9, '#8fb3cf', '#dfe6ea', '#4a4e58')], rollB: [170, 184, roller(14, '#e5e6ea', '#3c5f94', '#a9b4c2')], wild: [320, 190, wild], tagA: [44, 200, tagged(3)], tagB: [44, 200, tagged(6)], tagC: [44, 200, tagged(11)] },
  glows: [['T', 4, -1.5, 3, 1.4, 1.3, 1.1]],
};

const LETTER = '#7d8388';
const atro = {
  name: 'tsaldari-asomaton-atro', at: AT, seed: 12200, levels: 6, gf: 5, fh: 3.2, back: 0, first: 9, paint: 0xefe9dc,
  ring: [[-33.4, -22, 0], [-37, -28, 2], [-41.9, -25.1, 2], [-44.4, -29.2, 0], [-27.4, -39.1, 1], [-21.5, -29.2, 1]],
  frames: { T: { wall: 4 }, S: { wall: 5 } },
  storeys: { 4: [[11.52, 'blind', { tint: 0xdfae5e }]], 5: [[13.9, 'blind', { tint: 0xf1efe9 }]] },
  plain: [['T', 0, null, -0.8, 5, 0, 0xd48f5a]],
  panes: [['T', 1.4, 4.4, 0, 3.6, 0.04, BIG, OFFICE], ['T', 5.4, 7.6, 0, 3.4, 0.04, DOOR], ['T', 8.4, 10.6, 0.3, 3.6, 0.04, BIG, OFFICE], ...[5.6, 8.8, 12, 15.2].flatMap((y) => [1.4, 4.9, 8.4].map((u) => ['T', u, u + 1.9, y, y + 2, 0.04, BIG, OFFICE]))],
  boxes: [['S', 0, 13.9, 16.6, 17.1, 0, 0.05, 0xe8c45c], ...[3.2, 7.2, 11.9].map((u) => ['S', u, u + 0.4, 12.4, 16.6, 0, 0.04, 0xe8c45c]), ['T', 0, 11.52, 4.7, 5.1, 0, 0.25, 0xe9d2a0], ['T', 0, 11.52, 20.5, 21, 0, 0.4, 0xe9d2a0], ...[0, 3.8, 7.3, 11].map((u) => ['T', u, u + 0.5, 5.1, 20.5, 0, 0.14, 0xe9c98c])],
  boards: [['S', 2.4, 8, 17.7, 20, 0.06, 'atro', 0.12], ['S', 8.8, 13.6, 17.7, 20, 0.06, 'goods', 0.12]],
  pictures: { atro: [260, 105, (g, w, h) => { ground(g, w, h, '#f1efe9'), says(g, 'ATRO', w * 0.48 + 3, h * 0.55 + 3, w * 0.86, 'plain', 88, '#3e4448', 900), says(g, 'ATRO', w * 0.48, h * 0.55, w * 0.86, 'plain', 88, LETTER, 900); }], goods: plate(250, 105, '#f1efe9', [['ΕΠΙΠΛΑ', 0.3, 'plain', 34, '#85898c'], ['ΔΙΑΚΟΣΜΗΤΙΚΑ', 0.72, 'plain', 30, '#85898c']]) },
};

/** Tall window with its shutters closed, in a frame of plaster. */
const shut = (wall, frame, wood, hood = true) => (g, w, h) => {
  ground(g, w, h, wall); (g.fillStyle = frame), g.fillRect(w * 0.07, h * 0.08, w * 0.86, h * 0.92); if (hood) g.fillRect(0, 0, w, h * 0.07); (g.fillStyle = 'rgba(0,0,0,.3)'), g.fillRect(w * 0.07, h * 0.075, w * 0.86, h * 0.015);
  (g.fillStyle = '#2b2a26'), g.fillRect(w * 0.2, h * 0.14, w * 0.6, h * 0.86);
  for (const x of [0.22, 0.51]) { (g.fillStyle = wood), g.fillRect(w * x, h * 0.15, w * 0.27, h * 0.84), (g.fillStyle = 'rgba(0,0,0,.32)'); for (let y = 0.19; y < 0.94; y += 0.022) if (Math.abs(y - 0.56) > 0.03) g.fillRect(w * (x + 0.04), h * y, w * 0.19, h * 0.009); }
};
const ruinShop = (g, w, h) => { ground(g, w, h, '#d8d0c2'); (g.fillStyle = '#6d5a4a'), g.fillRect(0, 0, w, h * 0.09), (g.fillStyle = '#b1ada0'), g.fillRect(w * 0.06, h * 0.1, w * 0.88, h * 0.9), balloons(g, w * 0.02, h * 0.28, w * 0.94, h * 0.5, '#f3e9ec', '#c05a78', '#e2a9ba', 57); };
const ruinDoor = (g, w, h) => { ground(g, w, h, '#e8e5de'); (g.fillStyle = '#4b463e'), g.fillRect(w * 0.1, h * 0.05, w * 0.8, h * 0.95), (g.fillStyle = '#a89c62'), g.fillRect(w * 0.15, h * 0.34, w * 0.7, h * 0.64), scrawl(g, w * 0.16, h * 0.12, w * 0.66, h * 0.18, '#c23a4a', 21), scrawl(g, w * 0.16, h * 0.55, w * 0.66, h * 0.2, '#3d3b34', 33); };
const crumbled = (g, w, h) => { ground(g, w, h, '#ead9ab'); const r = dice(91); for (let k = 0; k < 40; k++) (g.fillStyle = ['#d9a08c', '#e3c593', '#d98f78', '#f1e6c6'][k % 4]), g.beginPath(), g.ellipse(w * r(), h * r(), 8 + 26 * r(), 4 + 9 * r(), r(), 0, 7), g.fill(); };
const gate = (g, w, h) => { ground(g, w, h, '#4a463c'); (g.fillStyle = '#7d8a63'), g.fillRect(0, h * 0.3, w, h * 0.35), (g.strokeStyle = '#1d1c1a'), (g.lineWidth = 3); for (let x = 3; x < w; x += 11) g.beginPath(), g.moveTo(x, 0), g.lineTo(x, h), g.stroke(); for (const y of [0.08, 0.36, 0.66]) g.fillStyle = '#1d1c1a', g.fillRect(0, h * y, w, 5); balloons(g, w * 0.06, h * 0.76, w * 0.86, h * 0.18, '#c9c83e', '#2d5a34', '#e6e3cf', 66); };
const daytona = (g, w, h) => { ground(g, w, h, '#f3f1ee'); says(g, 'Daytona', w * 0.55, h * 0.42, w * 0.8, 'fat', h * 0.46, '#c9283a'), says(g, 'MOTORS', w * 0.72, h * 0.8, w * 0.4, 'plain', h * 0.2, '#c9283a'); };
const lattice = (g, w, h) => { ground(g, w, h, '#23272b'); (g.fillStyle = '#4d565b'), g.fillRect(0, h * 0.45, w, h * 0.3), (g.strokeStyle = 'rgba(165,170,172,.4)'), (g.lineWidth = 1), g.beginPath(); for (let x = -h; x < w; x += 9) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h); g.stroke(); };
const silver = (word) => plate(190, 56, '#e6d8b4', [[word, 0.3, 'slab', 19, '#a08f70'], ['925', 0.68, 'slab', 20, '#8b7a5e']]);
const OLD = 0xe6d6a6, QUOIN = 0xd3917c, BRICK = 0xcb6f45;
const ruin = {
  name: 'tsaldari-asomaton-ruin', at: AT, seed: 12196, levels: 2, gf: 4.1, fh: 3.3, back: 0, first: 9, paint: 0x9c8268, worn: 0.5,
  ring: [[-27.2, 2.3, 1], [-33.4, 5.8, 2], [-44.3, -13.4, 0], [-42.8, -14.3, 2], [-41.1, -11.2, 2], [-36.7, -13.7, 0]],
  frames: { S: { wall: 0 } },
  panes: [],
  storeys: { 0: [[7.12, 'blind', { tint: OLD, worn: 0.6 }]] },
  plain: [['S', 0, null, -0.8, 4.1, 0, OLD, 0.6]],
  boxes: [
    ['S', 0, 7.12, 7.15, 7.4, 0, 0.45, 0xb98a72], ['S', 2.5, 4.75, 3.55, 3.72, 0, 0.8, 0xcdbf9d], ...[2.7, 4.4].map((u) => ['S', u, u + 0.16, 3.2, 3.55, 0, 0.55, 0xb9a988]),
    ...[[0, 0.45], [2.35, 2.75], [4.5, 4.9], [6.67, 7.12]].flatMap(([a, z]) => Array.from({ length: 9 }, (_, k) => ['S', a, z, 0.1 + k * 0.78, 0.74 + k * 0.78, 0, 0.05, k < 4 ? BRICK : QUOIN])),
    // the low shop and the gate to the yard stand on the same plot, with the sky above them
    ['S', -4.2, -1.85, -0.8, 5.3, -20, 0, 0x77787a], ['S', -1.85, -1.5, -0.8, 3.6, -0.4, 0, OLD], ['S', -0.4, -0.02, -0.8, 3.6, -0.4, 0, OLD], ['S', -1.85, -0.02, 3.6, 3.85, -0.5, 0.1, 0xb9a988],
  ],
  rails: [['S', 2.52, 4.73, 3.72, 0.95, 0.77, 'ornate', 0x3a342e], ['S', -4, 6.8, -0.1, 0.95, 2.6, 'bars', IRON]],
  cloths: [['S', 0.45, 2.3, 3.2, 0.75, 0.62, 0xe6d8b4], ['S', 4.95, 6.7, 3.2, 0.75, 0.62, 0xe6d8b4]],
  boards: [['S', 0.05, 7.07, 7.42, 8.05, 0.1, 'crumbled'], ['S', 1, 1.95, 4.4, 6.3, 0.03, 'shut'], ['S', 3.1, 4.1, 3.74, 6.3, 0.03, 'shut'], ['S', 5.3, 6.25, 4.4, 6.3, 0.03, 'shut'], ['S', 0.9, 2.05, 0, 2.6, 0.04, 'door'], ['S', 3.05, 4.2, 0, 2.9, 0.04, 'door'], ['S', 5.15, 6.45, 0.1, 2.6, 0.04, 'shop'],
    ['S', 0.55, 2.2, 2.62, 3.12, 0, 'silverA', 0, 'cloth'], ['S', 5.05, 6.6, 2.62, 3.12, 0, 'silverB', 0, 'cloth'], ['S', -1.5, -0.4, 0, 3.6, -0.2, 'gate'], ['S', -4.15, -1.9, 3.3, 4.2, 0.05, 'daytona', 0.2], ['S', -4.1, -2, 0.3, 3.1, 0.05, 'lattice', 0.1]],
  street: [['clear', 'S', -1.8, 3.4, 2.5, 'tree'], ['mulberry', 'S', 0.1, 1.7, 0.7], ['lamp', 'S', 4.7, 1.9]],
  pictures: { crumbled: [440, 40, crumbled], shut: [70, 170, shut('#e6d6a6', '#efe6c8', '#5d574a')], door: [80, 200, ruinDoor], shop: [150, 260, ruinShop], gate: [110, 330, gate], daytona: [250, 100, daytona], lattice: [160, 210, lattice], silverA: silver('ΑΣΗΜΙΚΑ'), silverB: silver('HAND MADE SILVER') },
};

/* The motorcycle shop, black all over, under the board of a taverna; the club beside it, and the old red house that the map has in the same block */
const COAL = 0x37302f, BROWNISH = '#43352e';
function hexagon(g, x, y, r, col) { (g.strokeStyle = col), (g.lineWidth = r * 0.16), g.beginPath(); for (let k = 0; k <= 6; k++) g[k ? 'lineTo' : 'moveTo'](x + r * Math.sin((k * Math.PI) / 3), y - r * Math.cos((k * Math.PI) / 3)); g.stroke(), g.beginPath(), g.ellipse(x - r * 0.18, y, r * 0.2, r * 0.42, 0.5, 0, 7), g.ellipse(x + r * 0.2, y, r * 0.2, r * 0.42, 0.5, 0, 7), g.stroke(); }
const taverna = (g, w, h) => {
  ground(g, w, h, BROWNISH); const x = w * 0.5, f = g.createLinearGradient(w * 0.2, 0, w * 0.8, 0); for (let k = 0; k <= 6; k++) f.addColorStop(k / 6, k % 2 ? '#d3a04a' : '#fbf6ea');
  says(g, 'Λαδάδικα', x, h * 0.37, w * 0.66, 'brush', h * 0.58, f);
  (g.strokeStyle = '#c9a565'), (g.lineWidth = 2.5), (g.lineCap = 'round');
  for (const s of [-1, 1]) { g.beginPath(), g.moveTo(x + s * 12, h * 0.71), g.bezierCurveTo(x + s * w * 0.1, h * 0.6, x + s * w * 0.18, h * 0.8, x + s * w * 0.32, h * 0.68), g.stroke(); for (const q of [0.09, 0.17, 0.25]) g.beginPath(), g.arc(x + s * w * q, h * 0.71, h * 0.035, 0, 5), g.stroke(); }
  hexagon(g, x, h * 0.71, h * 0.055, '#c9a565');
  says(g, 'φαγητό & μουσική', w * 0.18, h * 0.88, w * 0.28, 'brush', h * 0.13, '#d9bd85'), says(g, '...ήρθαν στην Αθήνα!', w * 0.79, h * 0.84, w * 0.34, 'brush', h * 0.14, '#ead6ac');
};
const brand = (kind) => (g, w, h) => {
  const [back, name] = { piaggio: ['#1b86c9', 'PIAGGIO'], vespa: ['#5fcfb4', ''], gilera: ['#141416', 'GILERA'], aprilia: ['#c4182c', 'aprilia'], vans: ['#2170b8', 'PIAGGIO'] }[kind]; ground(g, w, h, back);
  if (kind === 'vespa') return says(g, 'Vespa', w / 2, h * 0.5, w * 0.8, 'brush', h * 0.4, '#f2fbf8');
  if (kind === 'aprilia') return says(g, name, w / 2, h * 0.5, w * 0.84, 'soft', h * 0.3, '#fff');
  hexagon(g, w / 2, h * 0.36, h * 0.22, '#fff'), says(g, name, w / 2, h * 0.73, w * 0.84, 'plain', h * 0.17, '#fff'); if (kind === 'vans') says(g, 'COMMERCIAL VEHICLES', w / 2, h * 0.89, w * 0.84, 'plain', h * 0.1, '#fff');
};
const makes = (g, w, h) => {
  ground(g, w, h, '#f1efea'); (g.fillStyle = '#c8202c'), g.beginPath(), g.moveTo(8, h * 0.62), g.lineTo(48, h * 0.16), g.lineTo(44, h * 0.42), g.lineTo(52, h * 0.44), g.lineTo(38, h * 0.7), g.fill();
  says(g, 'HONDA', w * 0.19, h * 0.5, w * 0.19, 'slab', h * 0.6, '#c8202c'), says(g, 'S', w * 0.325, h * 0.5, 30, 'fat', h * 0.6, '#c8202c'), says(g, 'SUZUKI', w * 0.44, h * 0.5, w * 0.18, 'fat', h * 0.52, '#22418e');
  (g.strokeStyle = '#c8202c'), (g.lineWidth = 4), g.beginPath(), g.arc(w * 0.575, h * 0.5, h * 0.27, 0, 7), g.stroke(), says(g, 'YAMAHA', w * 0.72, h * 0.48, w * 0.2, 'fat', h * 0.58, '#c8202c'), says(g, 'PEUGEOT', w * 0.915, h * 0.55, w * 0.13, 'plain', h * 0.32, '#2c3040');
};
const spares = (g, w, h) => { ground(g, w, h, '#efedf0'); says(g, 'ΑΝΤΑΛΛΑΚΤΙΚΑ', w * 0.24, h * 0.53, w * 0.44, 'tight', h * 0.72, '#27418f'), says(g, '- ΑΞΕΣΟΥΑΡ', w * 0.62, h * 0.53, w * 0.27, 'tight', h * 0.72, '#27418f'), says(g, 'SERVICE', w * 0.88, h * 0.53, w * 0.2, 'tight', h * 0.72, '#c3222e'); };
/** The window full of scooters, wheel to wheel, under lamps. */
const scooters = (seed) => (g, w, h) => {
  const r = dice(seed), f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#161618'), f.addColorStop(0.6, '#242324'), f.addColorStop(1, '#35302d'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = '#f4ead0'); for (let x = 14; x < w; x += 46) g.fillRect(x, h * 0.08, 24, 3);
  (g.fillStyle = '#3c3936'), g.fillRect(0, h * 0.22, w, h * 0.2), (g.fillStyle = '#c9483c'), g.fillRect(w * 0.06, h * 0.25, w * 0.2, h * 0.12), (g.fillStyle = '#d9dcda'), g.fillRect(w * 0.6, h * 0.25, w * 0.26, h * 0.12);
  for (let x = 8; x < w - 50; x += 62 + 12 * r()) {
    const c = ['#b9d8cf', '#1c1d20', '#c93a30', '#d8d6cf', '#2a4a86', '#d9a83a'][Math.floor(6 * r())]; g.save(), g.translate(x + 10, h * 0.88), g.scale(1.3, 1.4);
    (g.fillStyle = '#111'); for (const d of [0, 32]) g.beginPath(), g.arc(d, 0, 8, 0, 7), g.fill(); (g.fillStyle = '#8d9092'); for (const d of [0, 32]) g.beginPath(), g.arc(d, 0, 3.4, 0, 7), g.fill();
    (g.fillStyle = c), g.beginPath(), g.ellipse(4, -12, 12, 8, 0, 0, 7), g.fill(), g.beginPath(), g.moveTo(22, -5), g.lineTo(29, -36), g.lineTo(36, -34), g.lineTo(36, -5), g.lineTo(6, -1), g.fill();
    (g.fillStyle = '#1a1716'), g.fillRect(-6, -23, 20, 5), g.fillRect(24, -41, 14, 2.5), (g.fillStyle = '#f2efe6'), g.beginPath(), g.arc(32, -36, 3.5, 0, 7), g.fill(), g.restore();
  }
  (g.fillStyle = 'rgba(205,225,230,.16)'), g.beginPath(), g.moveTo(w * 0.1, h), g.lineTo(w * 0.36, 0), g.lineTo(w * 0.52, 0), g.lineTo(w * 0.26, h), g.fill();
  (g.strokeStyle = 'rgba(210,225,225,.35)'), (g.lineWidth = 3), g.strokeRect(1, 1, w - 2, h - 2);
};
const PINK = 0xc98472, PLASTER = 0xdcc68f;
const redDoor = (g, w, h) => { ground(g, w, h, '#dcc68f'); (g.fillStyle = '#2f3a30'), g.fillRect(w * 0.12, h * 0.05, w * 0.76, h * 0.2), (g.fillStyle = '#a4c0a0'), g.fillRect(w * 0.12, h * 0.27, w * 0.76, h * 0.73), (g.fillStyle = '#4c5a4c'); for (const x of [0.2, 0.55]) g.fillRect(w * x, h * 0.33, w * 0.22, h * 0.32); g.fillRect(w * 0.49, h * 0.27, 3, h); };
const mural = (g, w, h) => { ground(g, w, h, '#c98472'); const r = dice(63); for (let k = 0; k < 26; k++) (g.fillStyle = ['#e7c23f', '#2f6f86', '#a8406a', '#5a9a52', '#e8e2d4', '#2b2a35'][k % 6]), g.beginPath(), g.moveTo(w * r(), h * (0.2 + 0.7 * r())), g.quadraticCurveTo(w * r(), h * r(), w * r(), h * (0.3 + 0.6 * r())), g.quadraticCurveTo(w * r(), h * r(), w * r(), h * (0.3 + 0.6 * r())), g.fill(); };
const tiles = (g, w, h) => { ground(g, w, h, '#8a4a3a'); for (let x = 0; x < w; x += 11) (g.fillStyle = '#b5684f'), g.beginPath(), g.arc(x + 5, h * 0.5, 4.5, 0, 7), g.fill(), (g.fillStyle = '#5b2f26'), g.fillRect(x + 10, 0, 1.5, h); };
const motorcycles = {
  name: 'tsaldari-asomaton-ladadika', at: AT, seed: 3544, levels: 2, gf: 4, fh: 2.8, back: 0, first: 9, paint: COAL,
  ring: [[-19.7, 22.3, 1], [-0.5, 11.5, 1], [10.5, 31, 2], [-8.7, 41.8, 0]],
  frames: { N: { wall: 0 }, E: { wall: 1 }, flank: { wall: 1, from: [8.6, 0], to: [8.6, -11] } },
  storeys: { 0: [[22.03, 'blind']], 1: [[8.6, 'blind', { tint: PINK, worn: 0.35 }], [22.39, 'blind']] },
  plain: [['N', 0, null, -0.8, 4, 0, COAL], ['E', 0, 8.6, -0.8, 4, 0, PINK, 0.35], ['E', 8.6, null, -0.8, 4, 0, COAL], ['E', 0, 8.6, 6.8, 10, 0.01, PINK, 0.35], ['flank', 0, null, 6.8, 10, 0.02, PINK, 0.6]],
  panes: [['N', 13.1, 16.3, 0.1, 2.9, 0.04, BIG, SMALL], ['N', 16.4, 18.05, 0.1, 2.9, 0.04, SHOP, SMALL], ['N', 18.7, 21.2, 0.35, 2.9, 0.04, BIG, SMALL]],
  boxes: [
    ['E', 0, 8.6, 6.75, 10, -11, 0, PINK], ['E', -0.1, 8.72, 9.75, 10.05, -11.1, 0.35, PLASTER], ['E', -0.15, 8.78, 10.05, 10.35, -11.2, 0.5, 0x8a4a3a], ...Array.from({ length: 13 }, (_, k) => ['E', 0.1 + k * 0.68, 0.32 + k * 0.68, 10.35, 10.68, 0.38, 0.48, 0x9d5a48]),
    ['E', 0, 8.6, 5.3, 5.5, 0, 0.12, PLASTER], ['E', 0, 8.6, 1.9, 2, 0, 0.07, PLASTER], ...[[0, 0.3], [8.3, 8.6]].map(([a, z]) => ['E', a, z, 5.5, 9.75, 0, 0.1, PLASTER]), ...[1.7, 4.2, 6.8].map((u) => ['E', u - 0.95, u + 0.95, 5.4, 5.56, 0, 0.6, PLASTER]),
    // the club: corrugated black, and its iron canopy
    ['E', 8.65, 13.55, 3.95, 4.1, 0, 1.3, 0x232224], ['E', 9, 13.2, -0.3, 2.85, 0, 0.04, 0x1f1f21],
    ['N', 0, 12.45, 2.95, 3.85, 0, 0.14, 0xe4e2e0], ['E', 13.65, 22.39, 2.95, 3.85, 0, 0.14, 0xe4e2e0],
    ...[[9.3, 10.5, 0xc4182c], [10.62, 11.8, 0x2170b8], [0.6, 1.75, 0x1b86c9], [1.85, 3, 0x5fcfb4]].map(([a, z, c]) => ['N', a, z, 2.82, 3.98, 0.1, 0.28, c]), ...[[14.1, 15.3, 0x1b86c9], [15.36, 16.56, 0x5fcfb4], [16.62, 17.85, 0x141416]].map(([a, z, c]) => ['E', a, z, 2.82, 3.98, 0.1, 0.28, c]),
    ['N', 13.2, 21.3, 2.95, 3.8, 0, 0.6, 0x1b1b1d], ['N', 13.2, 21.3, 2.86, 3.06, 0.02, 0.63, 0x6fb52e], ['N', 0, 22.03, 6.75, 6.86, -0.1, 0.12, 0x2a2524], ['E', 8.7, 22.39, 6.75, 6.86, -0.1, 0.12, 0x2a2524],
    ...[0.3, 0.55, 7.45, 7.7, 12.2, 12.5, 12.8, 18.2, 18.45, 21.4, 21.7].map((u) => ['N', u, u + 0.1, -0.4, 2.9, 0, 0.05, 0x4a4240]), ...[2, 4.5, 7, 9.5].map((u) => ['N', u, u + 0.06, 6.86, 7.1, 0.1, 0.7, 0x222222]), ...[15, 17.5, 20].map((u) => ['E', u, u + 0.06, 6.86, 7.1, 0.1, 0.7, 0x222222]),
  ],
  rails: [...[1.7, 4.2, 6.8].map((u) => ['E', u - 0.93, u + 0.93, 5.56, 0.95, 0.57, 'ornate', 0x24221f]), ['N', 0.8, 11.4, -0.1, 0.95, 4.1, 'bars', IRON], ['N', 14.8, 22, -0.1, 0.95, 4.1, 'bars', IRON]],
  street: [['clear', 'E', 13.8, 2.1, 1.5, 'tree'], ['mulberry', 'E', 6.6, 3, 1.3], ['bush', 'E', 9.9, 2.9, 1], ['bush', 'E', 14.4, 2.6, 0.9], ...[1, 4, 8.2, 11.8, 16.6, 19.6].map((u) => ['bollard', 'E', u, 3.3]), ['lamp', 'N', 21.6, 3.5]],
  boards: [['N', 0.05, 12.4, 3.98, 6.72, 0.04, 'taverna', 0.35], ['E', 13.7, 22.34, 3.98, 6.72, 0.04, 'taverna2', 0.35], ['N', 3.1, 9.2, 2.97, 3.83, 0.16, 'firm', 0.3], ['E', 17.95, 22.3, 2.97, 3.83, 0.16, 'firm', 0.3],
    ['N', 0.6, 1.75, 2.82, 3.98, 0.3, 'piaggio', 0.5], ['N', 1.85, 3, 2.82, 3.98, 0.3, 'vespa', 0.5], ['N', 9.3, 10.5, 2.82, 3.98, 0.3, 'aprilia', 0.5], ['N', 10.62, 11.8, 2.82, 3.98, 0.3, 'vans', 0.5], ['E', 14.1, 15.3, 2.82, 3.98, 0.3, 'piaggio', 0.5], ['E', 15.36, 16.56, 2.82, 3.98, 0.3, 'vespa', 0.5], ['E', 16.62, 17.85, 2.82, 3.98, 0.3, 'gilera', 0.5],
    ['N', 1.1, 4.3, 2.45, 2.85, 0.07, 'spares', 0.2], ['N', 4.45, 7.3, 2.45, 2.85, 0.07, 'spares', 0.2], ['E', 14, 17.4, 2.45, 2.85, 0.07, 'spares', 0.2],
    ['N', 1.1, 4.3, 0.35, 2.45, 0.05, 'bikesA', 0.35], ['N', 4.45, 7.3, 0.35, 2.45, 0.05, 'bikesB', 0.35], ['N', 8, 12.05, 0.35, 2.75, 0.05, 'bikesA', 0.35], ['E', 14, 17.4, 0.25, 2.45, 0.05, 'bikesB', 0.35], ['E', 17.7, 21.8, 0.2, 2.75, 0.05, 'bikesA', 0.35],
    ['N', 13.1, 21.95, 4.12, 4.95, 0.05, 'makes', 0.3], ['N', 14.2, 19.3, 5.45, 6.35, 0.05, 'kymco', 0.3], ['N', 13.22, 21.28, 3.08, 3.78, 0.62, 'kawasaki', 0.3], ['E', 9.8, 12.4, 3, 3.8, 0.05, 'arcane', 0.3],
    ...[1.7, 4.2, 6.8].map((u) => ['E', u - 0.75, u + 0.75, 5.56, 8.6, 0.03, 'green']), ['E', 0.9, 2.4, 2, 4.6, 0.03, 'green'], ['E', 3.4, 4.9, 2, 4.6, 0.03, 'green'], ['E', 5.6, 8, 0, 4.7, 0.03, 'door'], ['E', 0.4, 3.2, 0.1, 1.85, 0.03, 'mural'], ['E', 3.6, 4.7, 0.1, 1.6, 0.03, 'low'], ['E', -0.1, 8.7, 10.08, 10.32, 0.52, 'tiles']],
  pictures: { taverna: [560, 124, taverna], taverna2: [400, 126, taverna], firm: plate(460, 66, '#e4e2e0', [['ΑΦΟΙ ΤΣΑΡΑΜΙΑΔΗ Ο.Ε.', 0.54, 'plain', 34, '#34343a']]), piaggio: [100, 100, brand('piaggio')], vespa: [100, 100, brand('vespa')], aprilia: [100, 100, brand('aprilia')], vans: [100, 100, brand('vans')], gilera: [100, 100, brand('gilera')],
    spares: [330, 40, spares], bikesA: [280, 158, scooters(12)], bikesB: [250, 170, scooters(47)], makes: [560, 53, makes], kawasaki: [560, 48, (g, w, h) => { ground(g, w, h, '#1b1b1d'), says(g, 'Kawasaki', w * 0.12, h * 0.5, w * 0.19, 'slab', h * 0.66, '#f1f1ee'); }],
    kymco: [330, 58, (g, w, h) => { ground(g, w, h, '#efede8'); (g.strokeStyle = '#8a8c90'), (g.lineWidth = 5), g.beginPath(), g.ellipse(w * 0.2, h * 0.5, 30, 19, 0, 0, 7), g.stroke(), says(g, 'K', w * 0.2, h * 0.52, 30, 'slab', 28, '#8a8c90'), says(g, 'KYMCO', w * 0.62, h * 0.53, w * 0.56, 'fat', 42, '#c8283a'); }],
    arcane: [220, 68, (g, w, h) => { ground(g, w, h, '#37302f'), says(g, 'ΛRCΛNE', w / 2, h * 0.38, w * 0.8, 'thin', 38, '#cfcdca'), says(g, 'ΛTHENS', w / 2, h * 0.78, w * 0.3, 'thin', 15, '#cfcdca'); }],
    green: [90, 180, shut('#c98472', '#dcc68f', '#9dbb98')], door: [150, 290, redDoor], mural: [220, 138, mural], low: [80, 110, (g, w, h) => { ground(g, w, h, '#dcc68f'), (g.fillStyle = '#9dbb98'), g.fillRect(w * 0.12, h * 0.1, w * 0.76, h * 0.84), (g.fillStyle = '#4c5a4c'); for (let x = 0.2; x < 0.85; x += 0.14) g.fillRect(w * x, h * 0.1, 2.5, h * 0.84); }], tiles: [330, 20, tiles] },
  glows: [['N', 4.5, 1.4, 3.4, 2.4, 2.2, 1.9], ['N', 10, 1.4, 3, 2.4, 2.2, 1.9], ['N', 17, 1.4, 3.2, 2.2, 2.1, 1.9], ['E', 18, 1.4, 3.6, 2.4, 2.2, 1.9]],
};

const CREAM = 0xd8cbb6, ORANGE = 0xd9a064, SLAB = 0xdcd8cf, PIER = 0xa79a8a;
const linen = (g, w, h) => {
  ground(g, w, h, '#4c3d38'); const r = dice(29); for (let y = 0.1; y < 0.95; y += 0.17) { for (let x = 4; x < w - 12; x += 17) (g.fillStyle = ['#efece4', '#d9d3c8', '#b7c3cf', '#d8b9a8', '#8f8577', '#c9c4ba'][Math.floor(6 * r())]), g.fillRect(x, h * y + 7 * r(), 14, h * 0.13); (g.fillStyle = '#6d5a50'), g.fillRect(0, h * (y + 0.15), w, 3); }
  (g.fillStyle = '#d5d2cc'); for (const x of [0, 0.49, 0.985]) g.fillRect(w * x, 0, 5, h);
};
const curtains = (g, w, h) => { ground(g, w, h, '#e9e4dc'); (g.fillStyle = '#2f2725'), g.fillRect(0, 0, w, h * 0.12), (g.fillStyle = '#b32a2c'); for (const [x, y, q] of [[0.04, 0.2, 0.14], [0.9, 0.5, 0.2], [0.1, 0.8, 0.12]]) g.beginPath(), g.ellipse(w * x, h * y, w * q * 0.5, h * q, 0.4, 0, 7), g.fill(); says(g, 'ΧΟΝΔΡΙΚΗ', w * 0.5, h * 0.25, w * 0.4, 'plain', h * 0.13, '#8d2320'), says(g, 'ΛΕΥΚΑ ΕΙΔΗ', w * 0.5, h * 0.5, w * 0.72, 'plain', h * 0.23, '#2a2322', 900), says(g, 'ΚΟΥΡΤΙΝΕΣ', w * 0.5, h * 0.78, w * 0.72, 'plain', h * 0.23, '#2a2322', 900); };
const blueTag = (g, w, h) => { ground(g, w, h, '#4a4342'); balloons(g, w * 0.14, h * 0.4, w * 0.7, h * 0.5, '#27305f', '#cfd3e6', '#3a4488', 71); };
const pierTag = (back, seed) => (g, w, h) => { ground(g, w, h, back); scrawl(g, w * 0.12, h * 0.08, w * 0.72, h * 0.13, '#26262c', seed), scrawl(g, w * 0.12, h * 0.32, w * 0.72, h * 0.2, '#2d2c33', seed + 3), scrawl(g, w * 0.12, h * 0.62, w * 0.72, h * 0.22, seed % 2 ? '#2f8f86' : '#9b5a94', seed + 7); };
const N = [[0, 1.05], [3.6, 4.4], [6.4, 7.2], [9.2, 10], [12, 12.7]];
const flats = {
  name: 'tsaldari-asomaton-arcade', at: AT, seed: 6272, levels: 7, gf: 4.6, fh: 3, back: 0, first: 1, paint: CREAM, slab: [0.28, SLAB], flats: { rail: 'bars', iron: 0x2c2b2a, cloth: 0x3a4658, stripes: false },
  ring: [[15.6, -0.9, 1], [29, -8.2, 0], [35.4, 2.7, 2], [27, 7.3, 2], [28, 9.1, 0], [18, 14.4, 1], [13.8, 6.8, 1]],
  frames: { N: { wall: 0 }, W: { wall: 6 }, S: { wall: 5 }, n: { wall: 0, from: [0, -3.2], to: [13.83, -3.2] }, w: { wall: 6, from: [1.43, -3.2], to: [6.68, -3.2] }, s: { wall: 5, from: [1.23, -3.2], to: [8.68, -3.2] }, left: { wall: 0, from: [0, 0], to: [0, -3.2] }, right: { wall: 5, from: [8.68, -3.2], to: [8.68, 0] } },
  storeys: { 0: [[4.2, 'blind'], [9.7, 'flats', { tint: ORANGE }], [15.26, 'flats', { tint: ORANGE }]], 6: [[3.95, 'flats', { tint: CREAM, cloth: 0x404a54 }], [7.91, 'flats', { tint: ORANGE, cloth: 0x404a54 }]], 5: [[6.4, 'flats', { cloth: 0x3e4c5c }], [8.68, 'blind']] },
  plain: [['N', 0, null, 4.05, 4.6, 0, ORANGE], ['W', 0, null, 4.05, 4.6, 0, 0xd8cdbd], ['S', 0, null, 4.05, 4.6, 0, ORANGE], ['n', 0, null, -0.4, 4.1, 0, 0x5c4a45], ['w', 0, null, -0.4, 4.1, 0, 0x6d5d56], ['s', 0, null, -0.4, 4.1, 0, 0x5a504c], ['left', 0, null, -0.4, 4.1, 0, PIER], ['right', 0, null, -0.4, 4.1, 0, 0x4e4a48]],
  panes: [['n', 6.6, 9.2, 0, 2.8, 0.04, DOOR], ['n', 3.7, 6, 0.3, 2.9, 0.04, BIG, OFFICE], ['s', 2.6, 4.8, 0.1, 2.7, 0.04, BIG, SMALL], ...[1, 2, 3, 4, 5, 6].flatMap((k) => { const y = 4.6 + (k - 1) * 3 + 1; return [['N', 1.8, 3.3, y, y + 1.4, 0.04, BIG, OFFICE], ['S', 6.85, 8.35, y, y + 1.4, 0.04, BIG, OFFICE]]; })],
  boxes: [...N.map(([a, z]) => ['N', a, z, -0.8, 4.06, -0.75, 0.02, PIER]), ['W', 0.02, 0.62, -0.8, 4.06, -0.6, 0.02, 0xe6e3dd], ['W', 7.2, 7.88, -0.8, 4.06, -0.6, 0.02, 0xe6e3dd], ['S', 2.9, 3.7, -0.8, 4.06, -0.7, 0.02, PIER], ['S', 6.1, 6.7, -0.8, 4.06, -0.7, 0.02, PIER], ['S', 8.1, 8.66, -0.8, 4.06, -0.7, 0.02, PIER], ['n', 0.9, 3.5, 2.6, 3.4, 0, 0.12, 0xa8472f], ['W', 0.7, 7.1, 3.7, 4.02, -0.5, -0.42, 0xcfc8bd]],
  cloths: [['N', 4.4, 6.9, 7.35, 1.45, 1.25, 0x35405a], ['N', 12.3, 14.9, 7.35, 1.45, 1.4, 0x35405a], ['W', 0.4, 3.9, 7.35, 1.45, 1.5, 0x3c4248], ['W', 4.05, 7.6, 7.35, 1.45, 1.5, 0x3c4248], ['S', 0.5, 6.2, 7.35, 1.45, 1.4, 0x3e4c5c]],
  rails: [['N', -2, 6.9, -0.1, 0.95, 1.6, 'bars', IRON], ['N', 8.2, 12.6, -0.1, 0.95, 1.6, 'bars', IRON]],
  street: [['clear', 'W', 2.2, 2.2, 2, 'tree'], ['clear', 'W', 10.2, 5.2, 2, 'tree'], ['clear', 'S', -1.8, 5.4, 2, 'tree'], ['clear', 'S', 5.7, 5.4, 2, 'tree'], ['mulberry', 'N', 3.9, 1.05, 0.7], ['lamp', 'N', 9, 1.1], ['mulberry', 'N', 13.2, 1, 0.45], ['mulberry', 'S', 6.4, 2.1, 0.6]],
  floors: [['N', [[0, 0], [15.26, 0], [13.83, -3.25], [0, -3.25]], 4.07, false, 0xa89a8a], ['W', [[0, 0], [7.91, 0], [6.68, -3.25], [1.43, -3.25]], 4.07, false, 0xa89a8a], ['S', [[0, 0], [8.68, 0], [8.68, -3.25], [1.23, -3.25]], 4.07, false, 0xa89a8a]],
  boards: [['n', 0.9, 3.5, 0, 2.55, 0.05, 'rollA'], ['n', 9.8, 11.8, 0, 2.7, 0.05, 'linen', 0.3], ['n', 12.2, 13.5, 0, 2.8, 0.05, 'blue'], ['w', 0.3, 4.2, 0, 2.75, 0.05, 'linen', 0.35], ['w', 0.6, 4, 2.85, 3.95, 0.08, 'curtains', 0.3], ['w', 4.35, 5.2, 0, 2.8, 0.05, 'blue'], ['s', 0.3, 2.3, 0, 2.6, 0.05, 'blue'], ['s', 5, 7.3, 1.2, 2.6, 0.05, 'curtains', 0.2],
    ['W', 0.04, 0.6, 0.1, 2.5, 0.035, 'white1'], ['W', 7.24, 7.86, 0.1, 2.5, 0.035, 'white2'], ['N', 12.02, 12.68, 0.1, 2.3, 0.035, 'grey1'], ['N', 6.42, 7.18, 0.1, 2.2, 0.035, 'grey2'], ['S', 2.92, 3.68, 0.1, 2.3, 0.035, 'grey1']],
  pictures: { rollA: [170, 170, roller(38, '#b8b4ac', '#3a3633', '#8d5a48')], linen: [270, 190, linen], curtains: [300, 100, curtains], blue: [90, 190, blueTag], white1: [50, 210, pierTag('#e6e3dd', 5)], white2: [50, 210, pierTag('#e6e3dd', 18)], grey1: [56, 180, pierTag('#a79a8a', 40)], grey2: [56, 180, pierTag('#a79a8a', 53)] },
  glows: [['W', 3, -1.4, 3.2, 2.2, 1.9, 1.4], ['N', 10.8, -1.4, 3, 1.8, 1.5, 1.1]],
};

const service = (g, w, h) => {
  ground(g, w, h, '#e6e5e5'); const a = w * 0.19;
  [['piaggio', 0, 0], ['gilera', 1, 0], ['vespa', 0, 1], ['vans', 1, 1]].forEach(([kind, x, y]) => { g.save(), g.beginPath(), g.rect(x * (a + 6), (y * h) / 2 + 2, a, h / 2 - 4), g.clip(), g.translate(x * (a + 6), (y * h) / 2 + 2), brand(kind)(g, a, h / 2 - 4), g.restore(); });
  says(g, 'SERVICE', w * 0.7, h * 0.35, w * 0.3, 'plain', h * 0.25, '#3a3a44'), says(g, 'ΑΦΟΙ ΤΣΑΡΑΜΙΑΔΗ Ο.Ε.', w * 0.7, h * 0.68, w * 0.52, 'plain', h * 0.22, '#3a3a44');
};
const mesh = (g, w, h) => { lattice(g, w, h); (g.fillStyle = '#2c2c30'), g.fillRect(w * 0.31, 0, w * 0.03, h), g.fillRect(0, h * 0.36, w, h * 0.02), (g.fillStyle = '#c9cdd0'), g.fillRect(w * 0.04, h * 0.37, w * 0.24, h * 0.08), (g.fillStyle = '#27418f'), g.fillRect(w * 0.36, h * 0.38, w * 0.16, h * 0.05), says(g, 'MICHELIN', w * 0.44, h * 0.405, w * 0.14, 'plain', h * 0.04, '#f1efea'); };
const workshop = {
  name: 'tsaldari-asomaton-service', at: AT, seed: 8514, levels: 2, gf: 4.2, fh: 1.8, back: 0, first: 9, paint: 0x5d5a5c,
  ring: [[18.5, 14.6, 0], [36.4, 5.3, 0], [39.4, 10.5, 2], [21.9, 20.5, 1]],
  frames: { W: { wall: 3 } },
  panes: [],
  storeys: { 3: [[6.8, 'blind']] },
  plain: [['W', 0, null, -0.8, 4.2, 0, 0x4a474a]],
  boxes: [['W', 0, 0.55, -0.8, 5.9, 0, 0.12, PIER]],
  boards: [['W', 0.6, 6.75, 4.25, 5.6, 0.06, 'service', 0.25], ['W', 0.7, 6.7, 0, 4.15, 0.05, 'mesh', 0.12]],
  pictures: { service: [600, 132, service], mesh: [360, 250, mesh] },
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '12_24': { 12210: showroom, 12200: atro, 12196: ruin, 6272: flats, 8514: workshop }, '12_25': { 3544: motorcycles } };
