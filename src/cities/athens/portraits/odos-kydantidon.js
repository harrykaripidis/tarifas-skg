// Κυδαντίδων in Πετράλωνα, at its crossings with Τριών Ιεραρχών, Τρώων and Καλλισθένους. Measured on Mapillary 564397645279284, 522073212921217, 1172429406926676, 543788907439316, 719129359330977, 804679827586867,
// 507524114200484, 698881564725580, 378916043871384, 980692876155879, 571672217150577, 1009113799697914, 355986789796927 and 338189238326840 (February 2022). See src/world/portrait.js for what the numbers are.
// At Τριών Ιεραρχών the walls of the map stand up to two metres too far into the street, as the photographs measure it: the houses there are set back by a part of that, no further, or the map's pavement would not reach them.
import { BIG, CAFE, DOOR, MARKET, SHOP, SMALL, WINDOW, ground, says } from './draw.js';

const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const rect = (g, col, x, y, w, h) => ((g.fillStyle = col), g.fillRect(x, y, w, h));
/** Rain and soot down a wall, and patches where the plaster has gone. */
function age(g, w, h, seed, runs, holes, under = '#8f7a66') {
  const r = dice(seed);
  for (let k = 0; k < runs; k++) { const x = w * r(), y = h * 0.7 * r(), l = h * (0.1 + 0.3 * r()), f = g.createLinearGradient(0, y, 0, y + l); f.addColorStop(0, 'rgba(70,58,44,.28)'), f.addColorStop(1, 'rgba(70,58,44,0)'), rect(g, f, x, y, 3 + 14 * r(), l); }
  for (let k = 0; k < holes; k++) { const x = w * r(), y = h * (r() < 0.5 ? 0.12 * r() : 0.75 + 0.25 * r()), q = 5 + 13 * r(); (g.fillStyle = under), g.beginPath(); for (let a = 0; a < 9; a++) g.lineTo(x + q * (1 + r()) * Math.cos(a * 0.7), y + q * 0.5 * (0.6 + r()) * Math.sin(a * 0.7)); g.fill(); }
}
/** Tags that say nothing. */
function scribble(g, x, y, w, h, col, seed) {
  const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = Math.max(2, h * 0.09)), (g.lineJoin = g.lineCap = 'round'), g.beginPath(), g.moveTo(x, y + h * r());
  for (let k = 1; k <= 7; k++) g.quadraticCurveTo(x + (w * (k - r())) / 7, y + h * (k % 2 ? -0.1 : 1.1), x + (w * k) / 7, y + h * r()); g.stroke();
}
/** A mesh of iron bars before what is there. */
function mesh(g, x, y, w, h, step, col, slant) {
  g.save(), g.beginPath(), g.rect(x, y, w, h), g.clip(), (g.strokeStyle = col), (g.lineWidth = 2), g.beginPath();
  for (let a = slant ? -h : 0; a < w + h; a += step) slant ? (g.moveTo(x + a, y), g.lineTo(x + a + h, y + h), g.moveTo(x + a, y), g.lineTo(x + a - h, y + h)) : (g.moveTo(x + a, y), g.lineTo(x + a, y + h));
  g.stroke(), g.restore();
}

// ---- Τριών Ιεραρχών
const T = [-2048, 567], PALE = 0xcfccc4;
function wineSign(g, w, h) {
  ground(g, w, h, '#642540'), rect(g, '#7d3a55', 0, 0, w, 4), rect(g, '#4a1a2e', 0, h - 5, w, 5);
  (g.fillStyle = '#c23237'), g.beginPath(), g.arc(h * 0.52, h * 0.52, h * 0.36, 0, 7), g.fill(), (g.strokeStyle = '#e9d9d4'), (g.lineWidth = 3), g.stroke(), rect(g, '#efe6e0', h * 0.2, h * 0.43, h * 0.64, h * 0.17);
  g.letterSpacing = '5px', says(g, 'wine & spirits', w * 0.54, h * 0.42, w * 0.6, 'plain', h * 0.34, '#efe8ea', 400), (g.letterSpacing = '0px'), rect(g, 'rgba(239,232,234,.6)', w * 0.32, h * 0.72, w * 0.44, 4);
  // the waiter that is a bottle
  (g.fillStyle = '#efe8ea'), g.beginPath(), g.ellipse(w * 0.93, h * 0.55, h * 0.1, h * 0.2, 0, 0, 7), g.fill(), g.fillRect(w * 0.93 - 4, h * 0.14, 8, h * 0.3), g.fillRect(w * 0.93 - 9, h * 0.7, 6, h * 0.16), g.fillRect(w * 0.93 + 3, h * 0.7, 6, h * 0.16);
}
function winePoster(g, w, h) {
  ground(g, w, h, '#c13a37'), rect(g, '#d9574c', 0, 0, w, h * 0.12);
  rect(g, '#eee0d8', 6, h * 0.16, 9, h * 0.8);
  (g.fillStyle = '#7f1f22'), g.fillRect(w * 0.42, h * 0.28, w * 0.13, h * 0.68), g.fillRect(w * 0.46, h * 0.16, w * 0.05, h * 0.16), rect(g, '#d6a24a', w * 0.42, h * 0.5, w * 0.13, h * 0.2);
  (g.strokeStyle = 'rgba(255,214,200,.75)'), (g.lineWidth = 4), (g.lineCap = 'round'), g.beginPath(), g.moveTo(w * 0.8, h * 0.3), g.lineTo(w * 0.79, h * 0.55), g.lineTo(w * 0.7, h * 0.72), g.moveTo(w * 0.79, h * 0.55), g.lineTo(w * 0.9, h * 0.72), g.moveTo(w * 0.72, h * 0.46), g.lineTo(w * 0.9, h * 0.42), g.stroke();
  (g.strokeStyle = '#e4dcd6'), (g.lineWidth = 4), g.strokeRect(1, 1, w - 2, h - 2), rect(g, '#e4dcd6', w * 0.33, 0, 3, h), rect(g, '#e4dcd6', w * 0.65, 0, 3, h), rect(g, '#e4dcd6', 0, h * 0.13, w, 3);
}
function wineGate(g, w, h) {
  ground(g, w, h, '#a3141f'); const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, 'rgba(40,0,6,.5)'), f.addColorStop(0.4, 'rgba(40,0,6,0)'), f.addColorStop(1, 'rgba(30,0,4,.45)'), rect(g, f, 0, 0, w, h);
  for (const x of [0.2, 0.3, 0.72]) (g.fillStyle = '#d7a79d'), g.beginPath(), g.ellipse(w * x, h * 0.55, w * 0.028, h * 0.13, 0, 0, 7), g.fill(), g.fillRect(w * x - 2, h * 0.3, 4, h * 0.16);
  (g.strokeStyle = '#e8cfc6'), (g.lineWidth = 3), g.beginPath(), g.arc(w * 0.73, h * 0.5, h * 0.13, 0, 7), g.stroke();
  mesh(g, 0, 0, w, h, w / 17, '#2a1216'), rect(g, '#23181a', 0, 0, w, 5), rect(g, '#23181a', 0, h * 0.48, w, 4), rect(g, '#23181a', 0, h - 6, w, 6), rect(g, '#23181a', w / 2 - 3, 0, 6, h);
}
function bottles(g, w, h) {
  ground(g, w, h, '#191517'); const r = dice(9);
  for (const y of [0.3, 0.46, 0.62, 0.78, 0.94]) { rect(g, '#6b5a48', 0, h * y, w, 4); for (let x = 5; x < w - 6; x += 10) { const c = ['#3f5a34', '#7c2a2e', '#b98b3c', '#d8d0bc', '#2c3d2e'][Math.floor(5 * r())]; rect(g, c, x, h * y - 22, 6, 22), rect(g, c, x + 2, h * y - 30, 2, 9); } }
  rect(g, 'rgba(255,240,205,.8)', w * 0.1, h * 0.12, w * 0.8, 5), rect(g, '#2c2a2c', w * 0.5 - 4, 0, 8, h), rect(g, '#2c2a2c', 0, h * 0.2, w, 7), (g.strokeStyle = '#2c2a2c'), (g.lineWidth = 9), g.strokeRect(0, 0, w, h);
}
function wineSide(g, w, h) {
  ground(g, w, h, '#6a2541'), rect(g, '#83405a', 0, 0, w, 3), says(g, 'ΚΩΝΣΤΑΝΤΑΚΟΠΟΥΛΟΣ', w * 0.5, h * 0.4, w * 0.6, 'plain', h * 0.32, '#efe8ea'), g.letterSpacing = '7px', says(g, 'ΚΑΒΑ', w * 0.5, h * 0.74, w * 0.3, 'plain', h * 0.2, '#efe8ea'), (g.letterSpacing = '0px');
  (g.fillStyle = '#efe8ea'), g.beginPath(), g.ellipse(w * 0.1, h * 0.55, h * 0.1, h * 0.2, 0, 0, 7), g.fill(), g.fillRect(w * 0.1 - 4, h * 0.14, 8, h * 0.3), (g.fillStyle = '#c23237'), g.beginPath(), g.arc(w * 0.9, h * 0.5, h * 0.33, 0, 7), g.fill(), (g.strokeStyle = '#efe8ea'), (g.lineWidth = 3), g.stroke();
}
/** A shop window behind white bars. */
const barred = (col) => (g, w, h) => { ground(g, w, h, '#3b3a3c'), rect(g, 'rgba(210,215,215,.28)', w * 0.1, 0, w * 0.3, h), (g.fillStyle = col), g.beginPath(), g.arc(w * 0.5, h * 0.5, h * 0.2, 0, 7), g.fill(), mesh(g, 0, 0, w, h, w / 14, '#d9d7d0'); for (const y of [0, 0.33, 0.66, 0.98]) rect(g, '#d9d7d0', 0, h * y, w, 4); };
const BAYS = [[0.7, 3.2], [3.9, 6.6], [7.3, 10.05], [10.8, 13.75]], POST = 0xd5d1c9;
const wine = {
  name: 'odos-kydantidon wine', at: T, seed: 19396, levels: 4, gf: 5.4, fh: 3.05, back: 0, first: 1, paint: PALE, slab: [0.26, 0xdad7cf], worn: 0.3, flats: { rail: 'wall', iron: 0x646b7a, cloth: 0xc8c3b7, stripes: false },
  ring: [[13.3, 22.8, 0], [-2.9, 15.9, 1], [1.6, 5.4, 1], [17.8, 12.3, 0]],
  frames: { N: { wall: 2 }, W: { wall: 1 } },
  storeys: { 2: [[17.61, 'flats']], 1: [[11.42, 'flats']] },
  plain: [['N', 0, null, -0.8, 5.4, 0, POST], ['W', 0, null, -0.8, 5.4, 0, POST]],
  panes: [['N', 10.85, 13.7, 2.5, 3.7, 0.05, BIG, MARKET]],
  boxes: [
    ...[[0, 0.7], [3.2, 3.9], [6.6, 7.3], [10.05, 10.8], [13.75, 14.35], [17.15, 17.61]].map(([a, z]) => ['N', a, z, -0.8, 5.38, 0, 0.16, POST]), ...[[0, 0.7], [3.4, 4.2], [7.3, 8.1], [11, 11.42]].map(([a, z]) => ['W', a, z, -0.8, 5.38, 0, 0.16, POST]),
    ['N', 12.55, 17.6, 4.06, 5.24, 0.17, 0.3, 0x55203a], ['W', 0.2, 5.2, 4.1, 5.15, 0.17, 0.29, 0x55203a], ['N', 0.7, 13.75, -0.8, 0.12, 0, 0.12, 0x8f8a82], ['W', 0, 11.42, -0.8, 0.12, 0, 0.12, 0x8f8a82],
  ],
  cloths: [['W', 0.3, 11, 3.98, 1.1, 0.4, 0x9a9c9b]],
  boards: [...BAYS.slice(0, 3).map(([a, z]) => ['N', a, z, 2.88, 4.9, 0.05, 'poster']), ...BAYS.map(([a, z]) => ['N', a, z, 0.1, 2.42, 0.06, 'gate']), ['W', 0.7, 3.4, 0.1, 3.7, 0.06, 'bottles', 0.3], ['W', 4.2, 7.3, 0.4, 3.7, 0.06, 'barred'], ['W', 8.1, 11, 0.4, 3.7, 0.06, 'barred'], ['W', 0.2, 5.2, 4.1, 5.15, 0.32, 'side', 0.12], ['N', 14.4, 17.1, 0.1, 3.7, 0.06, 'bottles', 0.35], ['N', 12.55, 17.6, 4.06, 5.24, 0.33, 'sign', 0.12]],
  pictures: { poster: [200, 150, winePoster], gate: [200, 176, wineGate], bottles: [200, 266, bottles], sign: [530, 124, wineSign], side: [500, 105, wineSide], barred: [150, 160, barred('#7c2440')] },
  glows: [['N', 15.7, 1.2, 3, 2.8, 2.2, 1.4]],
};

const PEACH = '#d9ab80', LIGHT = 0xdcd4c6;
/** Plaster scored like big bricks, with the joints left brown in short strokes. */
function scored(g, w, h) {
  ground(g, w, h, PEACH); const row = h / 9;
  for (let k = 0; k < 9; k++) { rect(g, '#c59a72', 0, k * row, w, 1); for (let x = (k % 2) * 13; x < w; x += 27) rect(g, '#a97a55', x, k * row, 16, 1.6); }
}
function porch(g, w, h) {
  ground(g, w, h, '#5b4334'), rect(g, '#a97e5c', w * 0.66, 0, w * 0.34, h);
  rect(g, '#1b1f23', w * 0.03, h * 0.06, w * 0.6, h * 0.86), (g.strokeStyle = '#4c565d'), (g.lineWidth = 3), g.strokeRect(w * 0.13, h * 0.15, w * 0.2, h * 0.7), g.strokeRect(w * 0.38, h * 0.15, w * 0.2, h * 0.7);
  mesh(g, w * 0.14, h * 0.2, w * 0.18, h * 0.6, 9, '#39434a', true), mesh(g, w * 0.39, h * 0.2, w * 0.18, h * 0.6, 9, '#39434a', true), rect(g, '#cfc6b8', 0, h * 0.92, w, h * 0.08);
}
function deli(g, w, h) {
  ground(g, w, h, '#2b332c'); const r = dice(21); for (const y of [0.4, 0.58, 0.76]) { rect(g, '#8a7a5c', 0, h * y, w, 3); for (let x = 6; x < w - 10; x += 13) rect(g, ['#d6b66a', '#a8583a', '#e3dcc6', '#6d8a4e'][Math.floor(4 * r())], x, h * y - 13, 9, 13); }
  (g.fillStyle = '#2f7f55'), g.beginPath(), g.ellipse(w * 0.45, h * 0.82, w * 0.17, h * 0.1, 0, 0, 7), g.fill(), (g.strokeStyle = '#e8efe6'), (g.lineWidth = 2), g.stroke(), rect(g, '#e8efe6', w * 0.34, h * 0.81, w * 0.22, 3);
  (g.strokeStyle = '#eee9df'), (g.lineWidth = 9), g.strokeRect(0, 0, w, h);
}
function garage(g, w, h) {
  ground(g, w, h, '#ddd9d0'); for (let y = h * 0.26; y < h; y += 7) rect(g, '#bdb8ae', 0, y, w, 2);
  for (const x of [0.03, 0.35, 0.67]) rect(g, '#39424a', w * x, h * 0.03, w * 0.3, h * 0.19); (g.strokeStyle = '#f0ece4'), (g.lineWidth = 6), g.strokeRect(0, 0, w, h);
}
/** The oval that hangs at the corner; what is written on it cannot be read for certain. */
function oval(g, w, h) {
  ground(g, w, h, PEACH), (g.fillStyle = '#d8b13c'), g.beginPath(), g.ellipse(w / 2, h / 2, w * 0.49, h * 0.47, 0, 0, 7), g.fill(), (g.strokeStyle = '#3d5a2c'), (g.lineWidth = 5), g.stroke();
  for (const [y, a, q] of [[0.27, 0.3, 5], [0.5, 0.42, 9], [0.72, 0.28, 5]]) for (let x = 0.5 - a; x < 0.5 + a; x += 0.05) rect(g, '#3d5a2c', w * x, h * y - q / 2, w * 0.034, q);
}
const IRON = 0x2b2422, SHELF = [[1.6, 4.1], [4.9, 11.4], [12.5, 16.9]];
const brick = {
  name: 'odos-kydantidon brick', at: T, seed: 19398, levels: 3, gf: 3.9, fh: 3.3, back: 0, first: 9, paint: 0xd9ab80, worn: 0.2,
  ring: [[22.2, 26.3, 2], [24.2, 21.8, 2], [19.9, 20, 2], [18.5, 23.3, 2], [13.9, 21.4, 0], [17.8, 12.3, 1], [34, 19.2, 1], [29.6, 29.4, 0]],
  frames: { N: { wall: 5 }, E: { wall: 6 } },
  storeys: { 5: [[17.61, 'blind']], 6: [[11.11, 'blind']] },
  plain: [['N', 0, null, -0.8, 3.9, 0, 0xd9ab80], ['E', 0, null, -0.8, 3.9, 0, 0xd9ab80]],
  panes: [['N', 2.3, 4.1, 0.05, 3.3, 0.08, SHOP, SMALL], ['N', 13.8, 15.6, 5.3, 6.9, 0.08, WINDOW, 0, 1, 1], ['N', 2.2, 3.4, 5.3, 6.9, 0.08, WINDOW, 0, 1, 1],
    ...[[5.3, 7.9], [8.5, 11]].map(([a, z]) => ['N', a, z, 4.1, 6.6, 0.08, BIG, 0, 1, 1]), ...[[2, 3.8], [5.3, 7.9], [8.5, 11], [13, 14.6], [14.9, 16.4]].map(([a, z]) => ['N', a, z, 7.4, 9.8, 0.08, BIG, 0, 1, 2]),
    ...[1.5, 6, 9].flatMap((u) => [['E', u, u + 1.5, 5, 6.7, 0.08, WINDOW, 0, 1, 1], ['E', u, u + 1.5, 8.3, 10, 0.08, WINDOW, 0, 1, 2]])],
  boxes: [
    // the balconies: parapets with iron let into them, and a slab over the topmost ones that is as large as they are
    ['N', 3.8, 12.8, 3.72, 3.95, 0, 1.45, LIGHT], ['N', 3.8, 12.8, 3.95, 5.1, 1.33, 1.45, LIGHT], ['N', 3.8, 3.92, 3.95, 5.1, 0, 1.33, LIGHT], ['N', 12.68, 12.8, 3.95, 5.1, 0, 1.33, LIGHT],
    ...SHELF.flatMap(([a, z]) => [['N', a, z, 7.05, 7.28, 0, 1.45, LIGHT], ['N', a, z, 7.28, 8.4, 1.33, 1.45, LIGHT], ['N', a, a + 0.12, 7.28, 8.4, 0, 1.33, LIGHT], ['N', z - 0.12, z, 7.28, 8.4, 0, 1.33, LIGHT], ['N', a, z, 10.15, 10.4, 0, 1.45, LIGHT], ['N', a, z, 10.4, 10.95, 1.35, 1.45, LIGHT], ['N', a, a + 0.1, 10.4, 10.95, 0, 1.35, LIGHT], ['N', z - 0.1, z, 10.4, 10.95, 0, 1.35, LIGHT]]),
    ['N', 4.42, 4.62, -0.8, 11.3, 0, 0.12, 0xe6e0d4], ['N', 11.7, 11.9, -0.8, 11.3, 0, 0.12, 0xe6e0d4], ['N', 13, 16.6, -0.2, 0.08, 0, 0.1, 0xb9b1a4], ['N', 0, 17.61, -0.8, 0.35, 0, 0.06, 0xc98e58],
  ],
  rails: [['N', 8.3, 11.4, 0.1, 1.15, 0.5, 'ornate', IRON]],
  boards: [...[0, 5.87, 11.74].flatMap((u) => [['N', u, u + 5.87, 0.35, 3.9, 0.03, 'scored'], ['N', u, u + 5.87, 3.9, 7.45, 0.03, 'scored'], ['N', u, u + 5.87, 7.45, 11, 0.03, 'scored']]), ...[0, 5.55].flatMap((u) => [['E', u, u + 5.55, 0.35, 3.9, 0.03, 'scored'], ['E', u, u + 5.55, 3.9, 7.45, 0.03, 'scored'], ['E', u, u + 5.55, 7.45, 11, 0.03, 'scored']]),
    ['N', 5.2, 8, 0.85, 3.5, 0.06, 'deli', 0.25], ['N', 8.2, 11.5, 0.05, 3.5, 0.06, 'porch'], ['N', 13.1, 16.5, 0.05, 3.85, 0.06, 'garage'], ['N', 2.05, 4.15, 3.02, 3.86, 0.14, 'oval'],
    ...[[5.9, 4.15], [8.8, 4.15], [2.15, 7.45], [5.5, 7.45], [8.5, 7.45], [12.8, 7.45], [14.8, 7.45]].map(([u, y]) => ['N', u, u + 1.45, y, y + 0.75, 1.47, 'iron'])],
  pictures: { scored: [264, 160, scored], deli: [196, 186, deli], porch: [198, 207, porch], garage: [204, 228, garage], oval: [230, 92, oval],
    iron: [146, 76, (g, w, h) => { ground(g, w, h, '#8d8478'), (g.strokeStyle = '#1f1a19'), (g.lineWidth = 3), g.strokeRect(2, 2, w - 4, h - 4); for (let k = 0; k < 5; k++) { const x = (w * (k + 0.5)) / 5; g.beginPath(), g.arc(x, h * 0.32, h * 0.2, 0.5, 5.5), g.stroke(), g.beginPath(), g.arc(x, h * 0.7, h * 0.2, 3.6, 8.6), g.stroke(), g.beginPath(), g.moveTo((w * k) / 5, 0), g.lineTo((w * k) / 5, h), g.stroke(); } }] },
  glows: [['N', 5, 1.2, 2.6, 2.6, 2, 1.3]],
};

const YELLOW = '#cbb07c', TEAL = 0x57777c;
const oldWall = (g, w, h, seed, grey) => {
  ground(g, w, h, YELLOW); if (grey) rect(g, '#aaa69c', w * grey, 0, w, h);
  age(g, w, h, seed, 46, 15);
  rect(g, 'rgba(90,72,52,.35)', 0, h * 0.13, w, 3), rect(g, 'rgba(120,112,100,.5)', 0, h * 0.93, w, h * 0.07);
};
const shutter = (g, x, y, w, h, col, dark) => { rect(g, dark, x - 3, y - 3, w + 6, h + 6), rect(g, col, x, y, w, h); for (let q = y + 4; q < y + h - 3; q += 5) rect(g, dark, x + 3, q, w / 2 - 5, 1.5), rect(g, dark, x + w / 2 + 2, q, w / 2 - 5, 1.5); };
/** The whole front, painted: there is hardly anything on it that stands out. From the photographs, where 36 is a metre. */
function oldLong(g, w, h) {
  const X = (u) => u * 36, Y = (y) => h - y * 36; oldWall(g, w, h, 5);
  shutter(g, X(1.7), Y(5.9), 45, 62, '#557a62', '#33463a'), shutter(g, X(7.9), Y(5.5), 43, 74, '#a9b7a8', '#40594a');
  rect(g, '#d8cdb8', X(4.3), Y(4.4), 60, 9), rect(g, '#4a4038', X(4.45), Y(4.15), 48, 24), mesh(g, X(4.45), Y(4.15), 48, 24, 8, '#8a7c6c', true), rect(g, '#3a332d', X(4.45), Y(3.4), 48, 106), mesh(g, X(4.45), Y(3.4), 48, 106, 9, '#7d7265', true), rect(g, '#d9d4ca', X(4.2), Y(0.45), 66, 17);
  rect(g, '#8d7a48', X(7.6), Y(2.2), 46, 76), mesh(g, X(7.6), Y(2.2), 46, 76, 7, '#cbb67a');
  rect(g, '#b9b5aa', X(11.2), Y(4.35), 62, 48), rect(g, '#6d6455', X(11.4), Y(1.85), 44, 62), mesh(g, X(11.4), Y(1.85), 44, 62, 7, '#a8875c', true), mesh(g, X(11.4), Y(1.85), 44, 62, 7, '#a8875c');
  rect(g, '#2c4b5c', X(15.4), Y(3.85), 58, 34), rect(g, '#8fb4bb', X(15.4), Y(2.9), 58, 100), rect(g, '#55808a', X(15.4) + 28, Y(2.9), 3, 100), rect(g, '#55808a', X(15.4) + 4, Y(1.5), 50, 3), rect(g, '#21406e', X(14.4), Y(3.2), 24, 13), rect(g, '#dfe6ee', X(14.4) + 4, Y(3.2) + 5, 16, 3);
  scribble(g, X(12.9), Y(2.6), 70, 24, '#6b655c', 3), scribble(g, X(11.3), Y(2.5), 44, 13, '#5f8c6c', 8), scribble(g, X(13), Y(1.4), 74, 22, '#8a8378', 12), rect(g, '#c9c3bb', X(13.6), Y(1.75), 26, 11), rect(g, '#b2557c', X(13.6), Y(1.75), 10, 11);
}
function oldSide(g, w, h) {
  const X = (u) => u * 36, Y = (y) => h - y * 36; oldWall(g, w, h, 17, 8 / 12.86);
  for (const [u, a] of [[1.1, 61], [4.75, 58]]) { rect(g, '#274a58', X(u), Y(3.85), a, 26), rect(g, '#a79f8b', X(u), Y(3.15), a, 87), mesh(g, X(u), Y(3.15), a, 87, 7, '#6d6a5c', true), rect(g, '#6f6a60', X(u) - 4, Y(0.75), a + 8, 14); }
  for (const u of [1.1, 4.8, 8.6]) rect(g, '#5a4a3c', X(u), Y(5.2), 62, 10);
  // torn paper with nothing left to read on it, and the big coloured letters on the wall beside
  for (const [u, y, a, b, c] of [[0.1, 1.9, 24, 20, '#c0547c'], [0.6, 1.5, 16, 14, '#c4433e'], [3.1, 1.9, 22, 28, '#a2485c'], [3.8, 1.95, 28, 34, '#d8cfc4'], [3.3, 1.2, 40, 18, '#cfc7ba']]) rect(g, c, X(u), Y(y), a, b), rect(g, 'rgba(255,255,255,.55)', X(u) + 4, Y(y) + 5, a - 8, 3);
  for (const [u, y, a, b, c] of [[2.95, 1.55, 18, 22, '#b8b2a6'], [4.15, 1.4, 16, 20, '#a8444c'], [6.5, 1.1, 34, 18, '#c9c2b6'], [7.1, 0.95, 20, 14, '#b44a52'], [0.15, 1.2, 22, 14, '#d5cdc1']]) rect(g, c, X(u), Y(y), a, b), rect(g, 'rgba(40,36,34,.4)', X(u) + 3, Y(y) + 5, a - 6, 2);
  for (const [u, y] of [[0.2, 0.6], [3.1, 0.6], [6.7, 0.6]]) scribble(g, X(u), Y(y), 44, 10, '#6f685c', u * 10 + 3);
  rect(g, '#c99a32', X(6.75), Y(1.7), 30, 30), rect(g, '#8b6a22', X(6.75) + 5, Y(1.7) + 6, 20, 4);
  scribble(g, X(0.2), Y(2.5), 28, 12, '#3f6f52', 4), scribble(g, X(3.1), Y(2.45), 52, 15, '#2f4a3c', 6), scribble(g, X(3.2), Y(3.7), 24, 30, '#2f2c2c', 9), scribble(g, X(6.7), Y(2.4), 36, 14, '#3c5e4a', 15);
  rect(g, '#b9a93f', X(8.5), Y(3.3), 142, 98), (g.fillStyle = '#6b4a86'), g.beginPath(); for (const [x, y] of [[8.6, 0.7], [9, 2.4], [9.6, 1.3], [10.1, 3], [10.8, 1.2], [11.4, 2.7], [12.3, 1.1], [12.2, 0.6]]) g.quadraticCurveTo(X(x - 0.5), Y(y > 1.5 ? 3.2 : 0.8), X(x), Y(y)); g.fill(), (g.strokeStyle = '#ded6b0'), (g.lineWidth = 3), g.stroke();
  for (const [u, y] of [[9.2, 2], [10.2, 1.9], [11.2, 2], [11.7, 2.7]]) rect(g, '#cbbfb4', X(u), Y(y), 25, 28), rect(g, '#a8424a', X(u) + 3, Y(y) + 4, 19, 11);
}
const old = {
  name: 'odos-kydantidon old', at: T, seed: 32534, levels: 2, gf: 4, fh: 3.5, back: 0, first: 9, paint: 0xcbb07c, worn: 0.8,
  ring: [[-15.3, -26.3, 2], [-10.5, -24.3, 2], [-11.7, -21.4, 2], [-7.2, -19.4, 2], [-6.1, -21.8, 0], [1.6, -18.4, 1], [-3.5, -6.6, 1], [-20.7, -14, 0]],
  frames: { S: { wall: 6 }, E: { wall: 5 } },
  storeys: { 6: [[18.72, 'blind']], 5: [[12.85, 'blind']] },
  plain: [['S', 0, null, -0.8, 4, 0, 0xcbb07c], ['E', 0, null, -0.8, 4, 0, 0xcbb07c]],
  panes: [],
  boxes: [
    ['S', 7.1, 9.7, 2.42, 2.55, 0, 0.55, 0xc9bda6], ['S', 4.2, 6.1, -0.8, 0.22, 0, 0.7, 0xc4beb2], ['S', 4.3, 6, -0.8, 0.42, 0, 0.35, 0xc4beb2], ['S', 10, 10.14, 0, 6.6, 0, 0.1, 0xb8a98c],
    ...[11, 13.6, 16.2, 18.4].flatMap((u) => [['S', u, u + 0.05, 3.2, 4.42, 0.06, 0.11, TEAL], ['S', u, u + 0.05, 4.34, 4.42, 0.06, 1.5, TEAL]]), ...[0.6, 3.6, 7.2, 10.6].flatMap((u) => [['E', u, u + 0.05, 3.2, 4.42, 0.06, 0.11, TEAL], ['E', u, u + 0.05, 4.34, 4.42, 0.06, 1.5, TEAL]]),
  ],
  cloths: [['E', 8.6, 12.8, 4.35, 2.2, 1, 0xb8ad97]],
  rails: [['S', 7.1, 9.7, 2.55, 0.95, 0.53, 'bars', 0x8f8a7c]],
  sweeps: [
    { path: [['S', 0], ['S'], ['E']], col: 0xc7b797, profile: [[0, 6.25], [0.16, 6.35], [0.2, 6.5], [0, 6.58]] }, { path: [['S', 0], ['S'], ['E']], col: 0xb3a58a, profile: [[0, 7.72], [0.14, 7.78], [0.14, 7.92], [0, 7.95]] },
    // the canopy of sheet iron: its underside still blue, its edge rust
    { path: [['S', 10.8], ['S'], ['E', 11.8]], col: TEAL, profile: [[0.02, 4.44], [1.6, 4.62]] }, { path: [['S', 10.8], ['S'], ['E', 11.8]], col: 0x8b5f48, profile: [[1.6, 4.6], [1.66, 4.6], [1.66, 4.74], [0.02, 4.53]] },
  ],
  boards: [['S', 0.02, 18.7, 0, 7.7, 0.03, 'long'], ['E', 0.02, 12.84, 0, 7.7, 0.03, 'side'], ['E', 1.9, 6.4, 3.35, 4.5, 1.72, 'torn']],
  pictures: { long: [672, 277, oldLong], side: [462, 277, oldSide], torn: [225, 58, (g, w, h) => { ground(g, w, h, '#b9b3a6'); for (let x = 0; x < w; x += 18) rect(g, '#3f7478', x, 0, 9, h); rect(g, 'rgba(50,40,30,.3)', 0, 0, w, h * 0.25); }] },
};

// ---- Τρώων
const R = [-1899, 632], CREAM = 0xf3e6c8, WHITE = 0xf4f1ea, DARK = 0x3b3d3f;
/** Grey double door with small panes, light over it and the box of its shutter between. */
const cafeDoor = (rolled) => (g, w, h) => {
  ground(g, w, h, '#8f8983'), rect(g, '#b7b1aa', 6, 6, w - 12, h * 0.17), rect(g, '#4b5054', 14, 12, w - 28, h * 0.12), rect(g, '#4a4542', 0, h * 0.2, w, h * 0.12);
  for (const x of [0.06, 0.53]) { rect(g, '#a39d96', w * x, h * 0.34, w * 0.41, h * 0.64), rect(g, '#262a2e', w * (x + 0.06), h * 0.38, w * 0.29, h * 0.33), rect(g, '#7e7871', w * (x + 0.06), h * 0.78, w * 0.29, h * 0.15); for (const y of [0.43, 0.65]) rect(g, '#a39d96', w * (x + 0.06), h * y, w * 0.29, 4); rect(g, '#a39d96', w * (x + 0.19), h * 0.38, 4, h * 0.33); }
  if (rolled) rect(g, '#77736c', 0, h * 0.32, w, h * 0.16), mesh(g, 0, h * 0.32, w, h * 0.16, 7, '#4e4a46', true);
};
function frieze(g, w, h) {
  ground(g, w, h, '#c6d3c6'); rect(g, '#ece8de', 0, 0, w, 5), rect(g, '#ece8de', 0, h - 4, w, 4);
  (g.strokeStyle = '#eef0e8'), (g.lineWidth = 5); for (let k = 0; k < 5; k++) { const x = (w * k) / 5; g.beginPath(), g.moveTo(x, h * 0.25), g.quadraticCurveTo(x + w / 10, h * 1.05, x + w / 5, h * 0.25), g.stroke(), (g.fillStyle = '#93a996'), g.beginPath(), g.arc(x + w / 10, h * 0.38, 5, 0, 7), g.fill(), (g.fillStyle = '#eef0e8'), g.beginPath(), g.arc(x, h * 0.3, 6, 0, 7), g.fill(); }
}
const casement = (g, w, h) => { ground(g, w, h, '#e9e6dd'); for (const x of [0.08, 0.54]) { rect(g, '#33404f', w * x, h * 0.05, w * 0.38, h * 0.19), rect(g, '#33404f', w * x, h * 0.29, w * 0.38, h * 0.66), rect(g, '#8496a8', w * x + 4, h * 0.42, 7, h * 0.3); for (const y of [0.4, 0.51, 0.84]) rect(g, '#e9e6dd', w * x, h * y, w * 0.38, 3); rect(g, '#e9e6dd', w * (x + 0.19) - 1.5, h * 0.05, 3, h * 0.46), rect(g, '#e9e6dd', w * (x + 0.19) - 1.5, h * 0.84, 3, h * 0.12); } };
function cafePlaque(g, w, h) {
  ground(g, w, h, '#a98b45'), (g.strokeStyle = '#6d5626'), (g.lineWidth = 4), g.strokeRect(2, 2, w - 4, h - 4), says(g, 'Έδεσμα', w * 0.38, h * 0.34, w * 0.62, 'brush', h * 0.38, '#3f6a3c'), scribble(g, w * 0.3, h * 0.6, w * 0.55, h * 0.16, '#3d3522', 7), (g.fillStyle = '#e0c23a'); for (const x of [0.8, 0.88]) g.beginPath(), g.ellipse(w * x, h * 0.27, h * 0.1, h * 0.13, 0.4, 0, 7), g.fill();
}
function parking(g, w, h) {
  ground(g, w, h, '#463c38'); for (let x = 0; x < w; x += 12) rect(g, '#352d2a', x, 0, 3, h); rect(g, '#2d2624', w / 2 - 2, 0, 4, h);
  rect(g, '#dcdcd6', w * 0.16, h * 0.52, 16, 18), says(g, 'P', w * 0.16 + 8, h * 0.52 + 10, 14, 'plain', 15, '#24303c'), rect(g, '#dcdcd6', w * 0.74, h * 0.5, 16, 18), rect(g, '#2c4f96', w * 0.74 + 3, h * 0.5 + 3, 10, 12), says(g, 'ΤΟ ΠΑΡΚΙΝΓΚ', w * 0.53, h * 0.48, w * 0.3, 'plain', 9, '#a5453e'), says(g, 'ΛΕΙΤΟΥΡΓΕΙ', w * 0.53, h * 0.58, w * 0.3, 'plain', 9, '#a5453e');
}
const framed = (f, u0, u1, y0, y1, col = WHITE, t = 0.22, o = 0.1) => [[f, u0 - t, u0, y0, y1 + t, 0, o, col], [f, u1, u1 + t, y0, y1 + t, 0, o, col], [f, u0, u1, y1, y1 + t, 0, o, col]];
const upper = (f, us) => us.flatMap(([a, z, y]) => [...framed(f, a, z, y, 8.35), ...(y > 6 ? [[f, a - 0.25, z + 0.25, y - 0.14, y, 0, 0.16, WHITE]] : [])]);
const NW = [[2.7, 3.75, 6.5], [6.85, 7.95, 5.4], [11, 12.1, 6.5]], EW = [[1.8, 2.9, 6.5], [4.2, 5.4, 5.4], [6.9, 8, 6.5]], CD = [[2.3, 4], [6.4, 8.1], [10.6, 12.3]], CE = [[1.4, 3.1], [4, 5.6], [6.9, 8.5]];
const cafe = {
  name: 'odos-kydantidon cafe', at: R, seed: 10191, levels: 2, gf: 5.2, fh: 4.2, back: 0, first: 9, style: 1, paint: 0xf8f3e8, worn: 0,
  ring: [[-29.8, 4.8, 0], [-26, -4, 1], [-7, 4.1, 1], [-10.8, 12.9, 0]],
  frames: { N: { wall: 1 }, E: { wall: 2 } },
  storeys: { 1: [[20.65, 'blind']], 2: [[9.59, 'blind']] },
  plain: [['N', 0, null, -0.8, 5.2, 0, CREAM], ['E', 0, null, -0.8, 5.2, 0, CREAM]],
  panes: [],
  boxes: [
    ...upper('N', NW), ...upper('E', EW), ...framed('N', 17.1, 18.2, 5.4, 8.35, 0xd6cfc2, 0.12, 0.05), ...CD.flatMap(([a, z]) => framed('N', a, z, 0, 4.15)), ...CE.flatMap(([a, z]) => framed('E', a, z, 0, 4.15)), ...framed('N', 16.9, 18.7, 3.25, 4.7),
    ['N', 5.7, 9.2, 5.18, 5.36, 0, 1, WHITE], ['E', 2.7, 6.7, 5.18, 5.36, 0, 1, WHITE], ['N', 15.9, 19.4, 5.05, 5.3, 0, 1, 0xd8d0c2],
    // what carries the two balconies comes through under the canopy
    ...[6.2, 8.5].map((u) => ['N', u, u + 0.28, 4.35, 4.74, 0, 0.5, WHITE]), ...[3.3, 5.9].map((u) => ['E', u, u + 0.28, 4.35, 4.74, 0, 0.5, WHITE]),
    ...[0.1, 2.5, 5, 7.5, 10, 12.4, 14.8].map((u) => ['N', u, u + 0.24, 9.1, 9.34, 0, 0.5, WHITE]), ...[0.1, 2.4, 4.7, 7, 9.2].map((u) => ['E', u, u + 0.24, 9.1, 9.34, 0, 0.5, WHITE]),
    ['N', 15.25, 20.65, 9.3, 10.4, -8, 0, 0xddd4c3], ['N', 15.2, 15.32, 0, 9.3, 0, 0.1, 0xd3cbbb],
    // tables and chairs of wood
    ...[1.5, 5.1].flatMap((u) => [['N', u, u + 0.75, 0.7, 0.75, 0.9, 1.6, 0xb08a5a], ['N', u + 0.34, u + 0.4, 0, 0.7, 1.2, 1.28, 0x8a6a44]]), ...[0.9, 2.5, 4.5, 6.05, 8.6, 9.1, 9.6].flatMap((u) => [['N', u, u + 0.4, 0.42, 0.47, 1, 1.4, 0xd09a3a], ['N', u, u + 0.4, 0, 0.42, 1.03, 1.06, 0xa9662c], ['N', u, u + 0.4, 0.47, 0.9, 1, 1.04, 0xa9662c]]),
    ...[1.5, 4.6, 7.4].flatMap((u) => [['E', u, u + 1.4, 0.7, 0.75, 1.7, 2.4, 0xb9a27c], ['E', u + 0.1, u + 0.16, 0, 0.7, 2, 2.06, 0xd8d2c4], ['E', u + 1.24, u + 1.3, 0, 0.7, 2, 2.06, 0xd8d2c4], ['E', u - 0.55, u - 0.15, 0.42, 0.47, 1.8, 2.2, 0xd09a3a], ['E', u - 0.55, u - 0.5, 0, 0.9, 1.8, 2.2, 0xa9662c], ['E', u + 1.5, u + 1.9, 0.42, 0.47, 1.8, 2.2, 0xd09a3a], ['E', u + 1.85, u + 1.9, 0, 0.9, 1.8, 2.2, 0xa9662c]]),
  ],
  cloths: [['E', 0.4, 9.2, 4.62, 3, 1.75, 0xd8d2c6]],
  rails: [['N', 5.75, 9.15, 5.36, 1, 0.95, 'ornate', 0x3a2f2c], ['E', 2.75, 6.65, 5.36, 1, 0.95, 'ornate', 0x3a2f2c], ['N', 15.95, 19.35, 5.3, 1, 0.95, 'bars', 0x3a3636]],
  sweeps: [
    { path: [['E', 0], ['E'], ['N', 14.6]], col: DARK, profile: [[0.02, 4.76], [1.9, 4.94], [1.9, 5.04], [0.02, 4.86]] },
    { path: [['E', 0], ['E'], ['N', 15.25]], col: WHITE, profile: [[0, 9.34], [0.6, 9.42], [0.66, 9.56], [0, 9.6]] }, { path: [['E', 0], ['E'], ['N', 15.25]], col: 0x7d4438, profile: [[0.66, 9.56], [0.72, 9.58], [0.72, 9.7], [-4.2, 11.1]] },
  ],
  hedges: [['N', 0.05, 0.5, 0.3, 3.7]],
  boards: [...CD.map(([a, z], k) => ['N', a, z, 0.15, 4.15, 0.05, k === 2 ? 'rolled' : 'door']), ...CE.map(([a, z]) => ['E', a, z, 0.15, 4.15, 0.05, 'door']), ...[0, 5.08, 10.16].map((u) => ['N', u + 0.02, u + 5.06, 8.65, 9.08, 0.03, 'frieze']), ...[0, 4.79].map((u) => ['E', u + 0.02, u + 4.77, 8.65, 9.08, 0.03, 'frieze']),
    ...NW.map(([a, z, y]) => ['N', a, z, y, 8.35, 0.05, 'casement']), ...EW.map(([a, z, y]) => ['E', a, z, y, 8.35, 0.05, 'casement']), ['N', 17.1, 18.2, 5.4, 8.35, 0.05, 'casement'], ['N', 4.75, 5.65, 2.55, 3.1, 0.05, 'plaque'], ['N', 15.5, 18.9, 0, 2.5, 0.05, 'parking'], ['N', 19.2, 20.4, 0, 2.6, 0.05, 'lattice'], ['N', 16.9, 18.7, 3.25, 4.7, 0.05, 'blinds']],
  pictures: { door: [136, 320, cafeDoor()], rolled: [136, 320, cafeDoor(true)], frieze: [300, 30, frieze], casement: [84, 170, casement], plaque: [150, 92, cafePlaque], parking: [272, 200, parking],
    lattice: [96, 208, (g, w, h) => { ground(g, w, h, '#5d6660'), mesh(g, 10, 10, w - 20, h - 50, 10, '#a3aca4', true), (g.strokeStyle = '#8b948d'), (g.lineWidth = 9), g.strokeRect(4, 4, w - 8, h - 8); }],
    blinds: [144, 116, (g, w, h) => { ground(g, w, h, '#c9c2b4'); for (let k = 0; k < 4; k++) for (let y = 14; y < h - 10; y += 6) rect(g, '#8d8678', k * 36 + 7, y, 22, 2); for (let k = 1; k < 4; k++) rect(g, '#efebe2', k * 36 - 2, 0, 4, h); }] },
  glows: [['N', 5, 1.4, 3.4, 2.8, 2, 1.1], ['E', 4.8, 2, 4, 2.8, 2, 1.1]],
};

const OCHRE = 0xdcb244, OCHRE2 = 0xcf9c38, BOTTLE = 0x2b3a2e, RED = 0xb04634;
const slats = (g, w, h) => { ground(g, w, h, '#9b9a90'), rect(g, '#5e5d56', w / 2 - 2, 0, 4, h); for (const x of [0.08, 0.56]) for (let y = 8; y < h - 6; y += 6) rect(g, '#6c6b63', w * x, y, w * 0.36, 2); (g.strokeStyle = '#7b7a71'), (g.lineWidth = 5), g.strokeRect(0, 0, w, h); };
const HIGH = [[1.75, 2.9], [4.2, 5.35]], SIDES = [[1.9, 3.1], [4.4, 5.7], [7.3, 8.6]], LOWER = [[2.2, 3.6], [4.9, 6.3], [8.1, 9.4]];
const tall = {
  name: 'odos-kydantidon ochre', at: R, seed: 7006, levels: 2, gf: 4.4, fh: 4.2, back: 0, first: 9, style: 1, paint: OCHRE, worn: 0.15,
  ring: [[-1.4, 16.3, 1], [2.7, 7, 1], [8.64, 9.64, 0], [4.9, 19, 0]],
  frames: { N: { wall: 1 }, W: { wall: 0 } },
  storeys: { 1: [[6.5, 'blind']], 0: [[10.16, 'blind']] },
  plain: [['N', 0, null, -0.8, 4.4, 0, OCHRE], ['W', 0, null, -0.8, 4.4, 0, OCHRE]],
  panes: [['N', 1.6, 2.85, 1.5, 3.4, 0.05, BIG, CAFE], ['N', 4, 5.25, 0.25, 2.95, 0.05, DOOR], ...LOWER.map(([a, z]) => ['W', a, z, 0.6, 3.1, 0.05, BIG, CAFE])],
  boxes: [
    ...framed('N', 1.6, 2.85, 0.1, 3.4), ...framed('N', 4, 5.25, 0.1, 3.4), ['N', 1.6, 2.85, 0.1, 1.5, 0, 0.09, BOTTLE], ['N', 4, 5.25, 2.95, 3.38, 0, 0.2, BOTTLE], ['N', 0, 6.5, -0.8, 0.1, 0, 0.1, 0xa89c86],
    ...HIGH.flatMap(([a, z]) => [...framed('N', a, z, 4.75, 8), ['N', a, z, 4.78, 5.6, 0, 0.07, RED]]), ...SIDES.flatMap(([a, z]) => [...framed('W', a, z, 4.75, 8), ['W', a, z, 4.78, 5.6, 0, 0.07, RED]]), ...LOWER.flatMap(([a, z]) => framed('W', a, z, 0.6, 3.1)), ['W', 4, 9.6, 4.5, 4.7, 0, 0.9, WHITE],
    ['N', 3.35, 3.5, 2.6, 3, 0.1, 0.28, 0x23211f], ['N', 5.85, 6, 2.7, 3.1, 0.1, 0.28, 0x23211f],
  ],
  cloths: [['W', 2, 10, 3.8, 2, 0.9, 0xdfdacd]],
  rails: [['W', 4.05, 9.55, 4.7, 1, 0.86, 'ornate', 0x8d9498]],
  sweeps: [
    { path: [['N', 0.7], ['N'], ['W']], col: 0x6c706c, profile: [[0.02, 3.86], [0.95, 3.94], [0.95, 4.02], [0.02, 3.96]] },
    { path: [['N', 0], ['N'], ['W']], col: WHITE, profile: [[0, 8.35], [0.12, 8.42], [0.2, 8.62], [0.38, 8.72], [0.42, 8.9], [0, 8.95]] }, { path: [['N', 0], ['N'], ['W']], col: 0x74503f, profile: [[0.42, 8.9], [0.48, 8.92], [0.48, 9.05], [-3.2, 10.2]] },
  ],
  boards: [...HIGH.map(([a, z]) => ['N', a, z, 5.62, 8, 0.05, 'slats']), ...SIDES.map(([a, z]) => ['W', a, z, 5.62, 8, 0.05, 'slats'])],
  pictures: { slats: [96, 196, slats] },
  glows: [['N', 2.3, 1.2, 2.4, 2.6, 1.9, 1]],
};

/** The dining room behind the wide windows: curtains, tables, pots of flowers on the sill. */
function dining(g, w, h) {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#2b211a'), f.addColorStop(1, '#4a3322'), rect(g, f, 0, 0, w, h);
  for (const [x, a] of [[0.05, 0.12], [0.8, 0.14]]) { rect(g, '#cfc0a0', w * x, 0, w * a, h * 0.82); for (let k = 1; k < 4; k++) rect(g, '#a8987a', w * (x + (a * k) / 4), 0, 2, h * 0.82); }
  rect(g, '#d8d2c2', w * 0.28, h * 0.1, 20, 26), rect(g, '#e2ddd0', w * 0.56, h * 0.07, 18, 26);
  for (const x of [0.3, 0.5, 0.68]) rect(g, '#6e4524', w * x, h * 0.58, 26, 4), rect(g, '#6e4524', w * x + 2, h * 0.42, 3, h * 0.36);
  rect(g, '#1d241f', w * 0.7, 0, 5, h), rect(g, '#1d241f', w * 0.36, 0, 4, h);
  for (const x of [0.16, 0.27, 0.42, 0.55]) (g.fillStyle = '#6d3f6a'), g.beginPath(), g.ellipse(w * x, h * 0.88, 12, 8, 0, 0, 7), g.fill(), rect(g, '#d6d2c6', w * x - 6, h * 0.91, 12, h * 0.08);
  (g.strokeStyle = '#1d241f'), (g.lineWidth = 9), g.strokeRect(0, 0, w, h);
}
const low = {
  name: 'odos-kydantidon ochre low', at: R, seed: 7005, levels: 2, gf: 4.6, fh: 4.2, back: 0, first: 9, paint: OCHRE2, worn: 0.25,
  ring: [[8.64, 9.64, 1], [15.6, 12.7, 0], [11.5, 22, 0], [4.9, 19, 0]],
  frames: { N: { wall: 0 } },
  storeys: { 0: [[7.6, 'blind']] },
  plain: [['N', 0, null, -0.8, 4.6, 0, OCHRE2]],
  panes: [],
  boxes: [
    // the part of the upper storey that stands out: closed on the right, a balcony with red walls on the left
    ['N', 3.5, 6.4, 4.65, 9.5, 0, 0.6, OCHRE2], ['N', 0, 3.5, 4.6, 4.9, 0, 0.6, OCHRE2], ['N', 0, 3.5, 8.2, 9.5, 0, 0.6, OCHRE2], ['N', 0, 0.15, 4.9, 8.2, 0, 0.6, OCHRE2], ['N', 0, 6.45, 9.5, 9.58, 0, 0.66, 0xb9b2a2],
    ['N', 0.3, 3.4, 3, 3.3, 0, 0.22, BOTTLE], ['N', 3.7, 6.2, 3, 3.3, 0, 0.22, BOTTLE], ['N', 0.3, 6.2, 0.78, 0.9, 0, 0.16, 0xc9c1ae], ['N', 0, 6.3, 3.68, 3.8, 0, 0.1, 0xb27f2a], ['N', 6.25, 7.6, 3.1, 3.24, 0, 0.35, 0xc28b2c],
    ['N', 6.3, 7.6, -0.8, 0.18, 0, 0.8, 0xc9c5bb], ['N', 6.35, 7.6, -0.8, 0.38, 0, 0.42, 0xc9c5bb], ['N', 3.45, 4.15, 7.5, 8, 0.6, 0.9, 0xd2cfc6],
  ],
  rails: [['N', 0.15, 3.5, 4.9, 0.95, 0.56, 'bars', 0x9a8f80], ['N', 0, 6.4, 9.58, 0.5, 0.55, 'bars', 0xb7b5ae]],
  boards: [['N', 0.3, 3.4, 0.9, 3, 0.05, 'dining', 0.3], ['N', 3.7, 6.2, 0.9, 3, 0.05, 'dining', 0.3], ['N', 0.15, 3.5, 4.9, 8.2, 0.04, 'red'], ['N', 4.4, 5.8, 6, 7.7, 0.63, 'slats2'], ['N', 6.45, 7.5, 0.38, 2.8, 0.05, 'lattice'], ['N', 6.45, 7.5, 3.4, 4.45, 0.05, 'grid'], ['N', 0.35, 3.3, 3.9, 4.45, 0.04, 'panel'], ['N', 3.7, 6.1, 3.9, 4.45, 0.04, 'panel']],
  pictures: { dining: [310, 210, dining], slats2: [120, 146, slats],
    red: [234, 230, (g, w, h) => { ground(g, w, h, '#ac4434'), g.save(), g.translate(w * 0.27, h * 0.06), g.beginPath(), g.rect(0, 0, 96, h * 0.76), g.clip(), slats(g, 96, h * 0.76), g.restore(); }],
    lattice: [100, 230, (g, w, h) => { ground(g, w, h, '#5a5f5c'), mesh(g, 14, 26, w - 28, h * 0.6, 12, '#c3c1b4', true), (g.strokeStyle = '#a7a898'), (g.lineWidth = 12), g.strokeRect(5, 5, w - 10, h - 5), rect(g, '#8c9490', 12, h * 0.75, w - 24, h * 0.22); }],
    grid: [100, 100, (g, w, h) => { ground(g, w, h, '#4b463d'), mesh(g, 0, 0, w, h, 20, '#8b8574', true), (g.strokeStyle = '#75705f'), (g.lineWidth = 6), g.strokeRect(0, 0, w, h); }],
    panel: [240, 48, (g, w, h) => { ground(g, w, h, '#c8ad72'), rect(g, '#8b5d36', w * 0.35, 6, w * 0.3, h - 12), (g.fillStyle = '#e3d8bb'), g.beginPath(), g.arc(w * 0.1, h / 2, 11, 0, 7), g.fill(), (g.strokeStyle = '#a97a2a'), (g.lineWidth = 5), g.strokeRect(0, 0, w, h); }] },
  glows: [['N', 3.3, 1.2, 3.4, 2.8, 2, 1.1]],
};
const CINEMA = 0x8f2f2f, WINE = '#8f2f2f';
/** Glass of the cinema under its bills: pictures of films that are none, and its lozenge. */
const bills = (two) => (g, w, h) => {
  ground(g, w, h, '#2b1c1e'), rect(g, '#5e2224', 0, 0, w, h * 0.24); const r = dice(two ? 3 : 8), n = two ? 4 : 3;
  for (let k = 0; k < n; k++) { const x = (w * (k + 0.12)) / n, a = (w * 0.76) / n; rect(g, ['#c8c4bd', '#34507c', '#8a8782', '#d8d4cc'][Math.floor(4 * r())], x, h * 0.32, a, h * 0.36), (g.fillStyle = ['#3a3634', '#c9a24a', '#96403a'][k % 3]), g.beginPath(), g.ellipse(x + a * 0.5, h * 0.52, a * 0.3, h * 0.11, 0, 0, 7), g.fill(); }
  (g.fillStyle = '#ece6df'), g.beginPath(), g.moveTo(w * 0.5, h * 0.58), g.lineTo(w * 0.5 + h * 0.13, h * 0.7), g.lineTo(w * 0.5, h * 0.82), g.lineTo(w * 0.5 - h * 0.13, h * 0.7), g.fill(), rect(g, '#a02a2c', w * 0.5 - h * 0.08, h * 0.68, h * 0.16, h * 0.04), (g.strokeStyle = '#6e2628'), (g.lineWidth = 6), g.strokeRect(0, 0, w, h);
};
function foyer(g, w, h) {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#5a4a22'), f.addColorStop(0.5, '#a88a2c'), f.addColorStop(1, '#4a3a20'), rect(g, f, 0, 0, w, h), rect(g, '#3a2a1c', w * 0.1, h * 0.5, w * 0.4, h * 0.5), rect(g, '#d8c27a', w * 0.62, h * 0.12, w * 0.2, h * 0.24), mesh(g, 0, 0, w, h, 11, 'rgba(60,44,34,.75)', true), (g.strokeStyle = '#6e2628'), (g.lineWidth = 8), g.strokeRect(0, 0, w, h);
}
function reels(g, w, h) {
  ground(g, w, h, WINE); for (const [x, y, q] of [[0.06, 0.6, 0.3], [0.17, 0.32, 0.2], [0.19, 0.75, 0.2], [0.31, 0.5, 0.36], [0.44, 0.3, 0.2], [0.47, 0.72, 0.22], [0.6, 0.5, 0.36], [0.73, 0.7, 0.24], [0.76, 0.28, 0.18], [0.9, 0.5, 0.34]]) { (g.fillStyle = '#231c1e'), g.beginPath(), g.arc(w * x, h * y, h * q, 0, 7), g.fill(), (g.fillStyle = WINE); for (let a = 0; a < 6; a++) g.beginPath(), g.arc(w * x + h * q * 0.6 * Math.cos(a * 1.047), h * y + h * q * 0.6 * Math.sin(a * 1.047), h * q * 0.24, 0, 7), g.fill(); }
}
// The summer cinema next door, a low red house where the map has seven storeys. On Mapillary 582030493290419 and 1408971849617788 (February 2022).
const cinema = {
  name: 'odos-kydantidon cinema', at: R, seed: 4609, levels: 1, gf: 4.7, fh: 3, back: 0, first: 9, paint: CINEMA, worn: 0.2,
  ring: [[-38.4, 1.1, 0], [-10.8, 12.9, 1], [-17.1, 27.6, 0], [-44.7, 15.9, 2]],
  frames: { E: { wall: 1 } },
  storeys: { 1: [[15.99, 'blind']] },
  plain: [['E', 0, null, -0.8, 4.7, 0, CINEMA]],
  panes: [['E', 0.7, 1.5, 0.6, 2.9, 0.05, DOOR]],
  boxes: [
    ['E', 0, 15.99, 4.3, 4.5, 0, 0.14, 0x7d2829], ...[1.75, 3.9, 6.35, 9.2, 11.75, 13.9].map((u) => ['E', u, u + 0.32, -0.8, 4.3, 0, 0.18, CINEMA]),
    ['E', 0.4, 14.2, -0.8, 0.3, 0, 0.9, 0xb9b5ac], ['E', 0.5, 14.1, -0.8, 0.6, 0, 0.5, 0xc4c0b7], ...[0, 1, 2, 3].map((k) => ['E', 5.7, 9.6, -0.8, 0.26 + 0.24 * k, 0, 1.75 - 0.35 * k, 0x3a393b]),
    ['E', 6.1, 11.7, 4.62, 5.02, 0, 2, 0x9b3a34], ['E', 8, 15.4, 4.7, 7.1, -4.2, -3.6, CINEMA],
    ['E', 5.9, 5.96, 5, 7.1, 0.2, 0.26, 0x9a8a6a], ['E', 9.64, 9.7, 5, 7.1, 0.2, 0.26, 0x9a8a6a],
  ],
  // the ends of its canopy are round
  rounds: [['E', 6.1, 1, 1, 4.63, 5.01, 0x9b3a34, -180, 0], ['E', 11.7, 1, 1, 4.63, 5.01, 0x9b3a34, 0, 180]],
  boards: [['E', 2.2, 3.8, 0.75, 3.7, 0.06, 'bill'], ['E', 4.3, 6.3, 0.75, 3.7, 0.06, 'bills', 0.15], ['E', 6.75, 9.15, 1, 3.5, 0.06, 'foyer', 0.6], ['E', 9.6, 11.7, 0.75, 3.7, 0.06, 'bills', 0.15], ['E', 12.15, 13.8, 0.75, 3.7, 0.06, 'bill'], ['E', 6.6, 9.3, 3.5, 4.5, 0.22, 'name', 0.8], ['E', 5.95, 9.65, 5.75, 7.05, 0.24, 'script', 0.3], ['E', 8, 15.4, 5.7, 7, -3.57, 'reels']],
  pictures: { bill: [130, 236, bills(false)], bills: [164, 240, bills(true)], foyer: [180, 186, foyer], reels: [370, 65, reels],
    name: [297, 110, (g, w, h) => { ground(g, w, h, '#8a2422'), says(g, 'ΖΕΦΥΡΟΣ', w * 0.48, h * 0.4, w * 0.88, 'plain', h * 0.56, '#f2cf3a'), says(g, 'artcinema', w * 0.72, h * 0.82, w * 0.4, 'brush', h * 0.22, '#e9ddd4', 400); }],
    script: [296, 104, (g, w, h) => { ground(g, w, h, '#7f8a92'), mesh(g, 0, 0, w, h, 8, '#8f7f62', true), says(g, 'Ζέφυρος', w * 0.5, h * 0.54, w * 0.86, 'brush', h * 0.62, '#4a3524'), says(g, 'Ζέφυρος', w * 0.49, h * 0.51, w * 0.86, 'brush', h * 0.62, '#e6d3a4'); }] },
  glows: [['E', 7.9, 2, 4, 3.2, 2.3, 1.1]],
};

// ---- Καλλισθένους
const K = [-1835, 660], BLUE = 0x2b3459, BRICK = 0x8c4a3a, GREYED = 0xaba79c, STAINED = 0x8f8b82, SAND = 0xd9c6a0;
/** Windows of the taverna in blue frames: clear above, frosted below. */
const blue = (n) => (g, w, h) => {
  ground(g, w, h, '#28315a'); const a = w / n;
  for (let k = 0; k < n; k++) { rect(g, '#1d2024', k * a + 6, 8, a - 12, h * 0.36), rect(g, 'rgba(150,165,175,.14)', k * a + a * 0.55, 8, a * 0.2, h * 0.36); const f = g.createLinearGradient(0, h * 0.42, 0, h * 0.86); f.addColorStop(0, '#918a7b'), f.addColorStop(1, '#6f695d'), rect(g, f, k * a + 6, h * 0.42, a - 12, h * 0.44); }
};
function movers(g, w, h) {
  ground(g, w, h, '#25305f'), rect(g, '#2a2d31', 6, 6, w * 0.56, h * 0.4), mesh(g, 6, 6, w * 0.56, h * 0.4, 11, '#c9ccd0'), rect(g, '#9a4632', 6, h * 0.9, w * 0.56, h * 0.1), rect(g, '#ebe7dd', 10, h * 0.5, w * 0.53, h * 0.34);
  says(g, 'ΜΕΤΑΦΟΡΙΚΗ', w * 0.31, h * 0.55, w * 0.5, 'plain', 16, '#27304f'); for (const [y, a] of [[0.61, 0.44], [0.66, 0.36], [0.71, 0.46], [0.76, 0.3]]) rect(g, '#b34a45', w * (0.31 - a / 2), h * y, w * a, 5);
  rect(g, '#aebcc0', w * 0.66, h * 0.36, w * 0.29, h * 0.62), rect(g, '#2a2d31', w * 0.66, 6, w * 0.29, h * 0.28);
}
function hallway(g, w, h) {
  ground(g, w, h, '#b9bdb8'), rect(g, '#777a74', w * 0.1, h * 0.1, w * 0.74, h * 0.9), rect(g, '#9a9684', w * 0.13, h * 0.13, w * 0.68, h * 0.24);
  rect(g, '#8a8d86', w * 0.13, h * 0.4, w * 0.2, h * 0.58), rect(g, '#8a8d86', w * 0.37, h * 0.4, w * 0.44, h * 0.58), (g.strokeStyle = '#c6cac5'), (g.lineWidth = 5), g.strokeRect(w * 0.13, h * 0.13, w * 0.68, h * 0.24), g.strokeRect(w * 0.37, h * 0.4, w * 0.44, h * 0.6);
}
const stool = (f, u, o) => [[f, u, u + 0.4, 0.42, 0.47, o, o + 0.4, 0xd0983c], [f, u, u + 0.05, 0, 0.9, o, o + 0.4, 0xb9772e], [f, u + 0.35, u + 0.4, 0, 0.42, o, o + 0.4, 0xb9772e]];
const board = (f, u, o) => [[f, u, u + 0.9, 0.7, 0.76, o, o + 0.8, 0xe2dfd6], [f, u + 0.05, u + 0.12, 0, 0.7, o + 0.35, o + 0.42, 0xcfcabf], [f, u + 0.78, u + 0.85, 0, 0.7, o + 0.35, o + 0.42, 0xcfcabf]];
const taverna = {
  name: 'odos-kydantidon taverna', at: K, seed: 7001, levels: 3, gf: 4.6, fh: 3.1, back: 0, first: 9, paint: 0xd8d5cb, slab: [0.28, 0xdcd8ce], worn: 0.3,
  ring: [[-18.7, -2.3, 1], [-6.3, 3.1, 1], [-10.1, 11.8, 0], [-22.5, 6.3, 0]],
  frames: { N: { wall: 0 }, E: { wall: 1 } },
  storeys: { 0: [[13.52, 'blind']], 1: [[9.49, 'blind']] },
  plain: [['N', 0, 7.3, -0.8, 4.6, 0, BRICK], ['N', 7.3, null, -0.8, 4.6, 0, 0xc3c6bf], ['E', 0, null, -0.8, 4.6, 0, BRICK]],
  panes: [1, 2].flatMap((k) => { const y = 1.5 + 3.1 * k; return [['N', 0.6, 5.8, y + 0.02, y + 2.4, 0.05, BIG, 0, 2, k], ['N', 7.2, 8.8, y + 0.9, y + 2.3, 0.05, WINDOW, 0, 1, k], ['N', 9.9, 12.3, y + 0.02, y + 2.4, 0.05, BIG, 0, 1, k], ['E', 0.8, 4.2, y + 0.02, y + 2.4, 0.05, BIG, 0, 1, k], ['E', 5.2, 8.8, y + 0.02, y + 2.4, 0.05, BIG, 0, 1, k]]; }),
  boxes: [
    // the balconies go round the corner
    ...[4.35, 7.45].flatMap((y) => [['N', -1.4, 12.8, y, y + 0.27, 0, 1.4, 0xdcd8ce], ['E', 0, 9.49, y + 0.005, y + 0.265, 0, 1.39, 0xdcd8ce]]), ['N', -1.5, 13.4, 10.75, 11.1, 0, 1.5, 0xcfcbc1], ['E', 0, 9.49, 10.755, 11.095, 0, 1.49, 0xcfcbc1],
    ...[[0, 0.35], [3.55, 4.25], [6.6, 7.25]].map(([a, z]) => ['N', a, z, -0.8, 4.58, 0, 0.14, BRICK]), ...[[0, 0.35], [3.1, 3.7], [6.4, 7], [9.1, 9.49]].map(([a, z]) => ['E', a, z, -0.8, 4.58, 0, 0.14, BRICK]), ['N', 12.65, 13.52, -0.8, 4.58, 0, 0.16, 0xd9cfb8],
    ['N', 0, 7.3, 4.02, 4.2, 0, 0.12, BLUE], ['E', 0, 9.49, 4.02, 4.2, 0, 0.12, BLUE],
    ...board('N', 0.8, 1), ...stool('N', 0.25, 1.2), ...stool('N', 1.85, 1.2), ...board('N', 3.2, 1), ...stool('N', 2.65, 1.2), ...stool('N', 4.25, 1.2), ...board('E', 1.6, 1), ...stool('E', 1.05, 1.2), ...stool('E', 2.65, 1.2), ...board('E', 5.4, 1), ...stool('E', 4.85, 1.2), ...stool('E', 6.45, 1.2),
    ...[0.9, 4.2, 7.6].map((u) => ['E', u, u + 0.07, 0, 2.62, 2.45, 2.52, 0x8d8b86]),
  ],
  // the awnings of the taverna, and at Καλλισθένους the orange cloth of its parasols before them
  rails: [['N', -1.36, 12.8, 4.62, 1, 1.36, 'bars', 0xdad8d1], ['E', 0, 10.85, 4.62, 1, 1.36, 'bars', 0xdad8d1], ['N', -1.36, 12.8, 7.72, 1, 1.36, 'bars', 0x3c4560], ['E', 0, 10.85, 7.72, 1, 1.36, 'bars', 0x3c4560]],
  cloths: [['N', 0, 6.4, 7.35, 1.9, 1.15, 0xaaa59a], ['E', 3, 9.4, 7.35, 1.9, 1.15, 0xaaa59a], ['N', 6.6, 12.4, 10.65, 1.8, 0.9, 0xb9b4a9], ['N', 0.1, 6.8, 4.3, 2.4, 1.15, 0xcfc8b8], ['E', 2.6, 9.3, 4.3, 1.5, 0.95, 0xcfc8b8], ['E', 0.4, 8.4, 2.95, 1.1, 0.35, 0xd8622f, 1.6]],
  boards: [['N', 0.38, 3.52, 0.1, 4, 0.06, 'three', 0.05], ['N', 4.28, 6.57, 0.1, 4, 0.06, 'two', 0.05], ['N', 7.35, 9.95, 0, 4, 0.06, 'hall'], ['N', 10, 12.6, 0, 4, 0.06, 'movers'], ...[[0.38, 3.07], [3.73, 6.37], [7.03, 9.07]].map(([a, z]) => ['E', a, z, 0.1, 4, 0.06, 'two', 0.05])],
  pictures: { three: [230, 280, blue(3)], two: [164, 280, blue(2)], hall: [170, 260, hallway], movers: [200, 300, movers] },
  glows: [['N', 2.5, 1.5, 3.6, 3, 2.1, 1.1], ['E', 5, 1.5, 3.8, 3, 2.1, 1.1]],
};

/** The empty shop: brown frames, blind with dust. */
function dusty(g, w, h) {
  ground(g, w, h, '#6d5844'); const n = 4, a = w / n, r = dice(31);
  for (let k = 0; k < n; k++) for (const [y, b] of [[0.02, 0.24], [0.28, 0.7]]) { const f = g.createLinearGradient(k * a, h * y, k * a + a, h * (y + b)); f.addColorStop(0, `rgb(${134 + 16 * r()},${128 + 14 * r()},${118 + 12 * r()})`), f.addColorStop(1, '#7b766d'), rect(g, f, k * a + 5, h * y, a - 10, h * b); rect(g, 'rgba(60,54,46,.1)', k * a + 5 + a * r() * 0.6, h * y, a * 0.14, h * b); }
  rect(g, '#d9d5ca', w * 0.42, h * 0.45, 17, 22);
}
function concrete(g, w, h) {
  ground(g, w, h, '#9d998f'); const r = dice(13); for (let k = 0; k < 26; k++) { const x = w * r(), f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, 'rgba(48,44,38,.5)'), f.addColorStop(1, 'rgba(48,44,38,0)'), rect(g, f, x, 0, 3 + 12 * r(), h * (0.4 + 0.6 * r())); }
  (g.strokeStyle = 'rgba(70,66,58,.7)'), (g.lineWidth = 3), g.strokeRect(9, 9, w - 18, h - 18), rect(g, '#4b4841', 0, 0, 3, h), rect(g, '#4b4841', w - 3, 0, 3, h);
}
const LONG = [0, 1, 2, 3, 4, 5, 6, 7].map((k) => k * 2.47), DEEP = [0, 1, 2, 3, 4].map((k) => k * 2.47);
const slabbed = {
  name: 'odos-kydantidon concrete', at: K, seed: 6658, levels: 2, gf: 4.1, fh: 3.1, back: 0, first: 9, paint: SAND, worn: 0.45,
  ring: [[-3.6, 17.7, 1], [1.1, 6.3, 1], [18.2, 13.2, 0], [14.8, 22.6, 2], [6.2, 18.9, 2], [4.8, 21.9, 0]],
  frames: { W: { wall: 0 }, N: { wall: 1 } },
  storeys: { 1: [[18.44, 'blind']], 0: [[12.33, 'blind']] },
  plain: [['N', 0, null, -0.8, 4.1, 0, SAND], ['W', 0, null, -0.8, 4.1, 0, SAND]],
  panes: [...[[0.5, 5], [6.3, 11.6], [12.6, 17.8]].map(([a, z]) => ['N', a, z, 4.15, 6.5, 0.05, BIG, 0, 2, 1]), ...[[0.8, 5.2], [6.6, 11.4]].map(([a, z]) => ['W', a, z, 4.15, 6.5, 0.05, BIG, 0, 2, 1]), ['N', 2.2, 3.6, 1.2, 2.8, 0.05, WINDOW, 0, 1, 0], ['N', 5.5, 6.9, 1.2, 2.8, 0.05, WINDOW, 0, 1, 0], ['N', 1.9, 3.4, 8.3, 9.5, -0.36, WINDOW, 0, 1, 2], ['N', 4.9, 6.4, 8.3, 9.5, -0.36, WINDOW, 0, 1, 2]],
  boxes: [
    ['N', 0, 19.8, 3.82, 4.12, 0, 1.4, 0xd2b195], ['W', 0, 12.33, 3.825, 4.115, 0, 1.3, 0xd2b195], ['N', 0, 19.8, 4.12, 4.72, 1.25, 1.4, 0xd2b195], ['W', -1.2, 12.33, 4.12, 4.72, 1.16, 1.31, 0xd2b195],
    // the terrace with its parapet of concrete blocks, the small top storey behind it, and the roof that reaches out over all of it
    ['N', 0, 19.75, 6.95, 7.2, 0, 1.4, STAINED], ['W', 0, 12.33, 6.95, 7.19, 0, 1.3, STAINED], ['N', 0, 19.75, 7.2, 8, 1.2, 1.4, GREYED], ['W', -1.1, 12.33, 7.2, 8, 1.1, 1.3, GREYED], ['N', 18.9, 19.78, 7.2, 8.6, 0.5, 1.43, GREYED],
    ['N', 0.2, 7.6, 7.2, 10.3, -7, -0.4, SAND], ['N', 7.6, 15, 7.2, 10.3, -7, -3.6, SAND],
    ['N', -0.1, 19.85, 10.3, 10.55, -8, 1.8, STAINED], ['N', -0.1, 19.85, 10.55, 11, 1.6, 1.8, GREYED], ['N', 19.65, 19.85, 10.55, 11, -8, 1.6, GREYED],
    ['N', 0, 18.44, -0.8, 0.1, 0, 0.08, 0x9d968a], ...[10.1, 18.2].map((u) => ['N', u, u + 0.24, -0.8, 4, 0, 0.14, SAND]), ['N', 7.95, 8.15, -0.8, 3.8, 0, 0.16, 0xaeaca5],
  ],
  rails: [['N', 0, 19.75, 4.72, 0.5, 1.33, 'ornate', 0x2c2a2a], ['W', -1.2, 12.33, 4.72, 0.5, 1.24, 'ornate', 0x2c2a2a]],
  cloths: [[0.3, 5.9], [6.1, 12.1], [12.3, 18.4]].map(([a, z]) => ['N', a, z, 6.9, 1.9, 1.15, 0xa19e96]).concat([[0.2, 6], [6.2, 12.1]].map(([a, z]) => ['W', a, z, 6.9, 1.8, 1.1, 0xaaa79f]), [['W', 1, 9.5, 2.95, 1.3, 0.4, 0xd8622f, 0.9]]),
  boards: [['N', 10.34, 14.25, 0.1, 3.8, 0.05, 'dusty'], ['N', 14.27, 18.18, 0.1, 3.8, 0.05, 'dusty'], ...[0.3, 4.3, 8.3].map((u) => ['W', u, u + 3.9, 0.1, 3.8, 0.05, 'dusty']), ['N', 8.15, 10.1, 0, 3.7, 0.05, 'hall'],
    ...LONG.map((u) => ['N', u, u + 2.45, 7.22, 7.98, 1.42, 'block']), ...LONG.map((u) => ['N', u, u + 2.45, 10.32, 10.98, 1.82, 'block']), ...DEEP.map((u) => ['W', u - 0.05, u + 2.4, 7.22, 7.98, 1.32, 'block'])],
  pictures: { dusty: [280, 264, dusty], hall: [140, 260, hallway], block: [172, 50, concrete] },
  street: [['orange', 'N', 3.6, 2, 0.8], ['orange', 'N', 8.4, 2, 0.8], ['orange', 'N', 14, 2, 0.95]],
};

export const PORTRAITS = { '9_29': { 19396: wine, 19398: brick, 32534: old }, '10_29': { 10191: cafe, 4609: cinema, 7006: tall, 7005: low, 7001: taverna, 6658: slabbed } };
