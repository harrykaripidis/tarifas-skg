// Λεωφόρος Αλεξάνδρας with Σπυρίδωνος Τρικούπη, measured on panoramas of 2021 and 2022 (Mapillary 132663959514662, 5220117814763727, 598876851980021, 666137661288823, 109114271716657, 1112615959604491,
// 394459522271183, 399674202001083, 234845562194468, 489220705916448, 798864778103582, 652090109241533, 476706187334642, 681852019504055, 924138604933392, 329245572549821) that tools/fronts-flat.py straightened. See src/world/portrait.js for what the numbers are. Where they differ the shops are those of August 2022.
// What is sprayed on the shutters is only like it: shapes without words.
import { BAKERY, BIG, DOOR, OFFICE, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [72, -1727];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const up = (n, y0, fh, f) => Array.from({ length: n }, (_, k) => f(y0 + k * fh, k)).flat();
const slats = (g, x, y, w, h, back, line, step = 7) => { (g.fillStyle = back), g.fillRect(x, y, w, h), (g.fillStyle = line); for (let q = y + 3; q < y + h; q += step) g.fillRect(x, q, w, 2.2); };
/** Fat letters of no alphabet, as spray leaves them. */
function fat(g, x, y, w, h, n, fill, edge, seed) {
  const r = dice(seed), d = w / n; (g.lineJoin = 'round');
  for (let k = 0; k < n; k++) {
    const a = x + k * d, t = y + h * 0.12 * r(), b = y + h * (0.88 + 0.12 * r()), m = y + h * (0.4 + 0.2 * r());
    g.beginPath(), g.moveTo(a + d * 0.1, t + h * 0.1), g.bezierCurveTo(a + d * 0.5, t - h * 0.1, a + d * 1.1, t, a + d * (0.8 + 0.3 * r()), m), g.quadraticCurveTo(a + d * 1.25, b, a + d * 0.6, b), g.lineTo(a + d * (0.35 + 0.2 * r()), m + h * 0.15), g.lineTo(a + d * 0.3, b), g.quadraticCurveTo(a - d * 0.15, m, a + d * 0.1, t + h * 0.1), g.closePath();
    (g.strokeStyle = edge), (g.lineWidth = h * 0.12), g.stroke(), (g.fillStyle = fill), g.fill();
  }
}
function scrawl(g, x, y, w, h, ink, thick, seed) {
  const r = dice(seed); (g.strokeStyle = ink), (g.lineWidth = thick), (g.lineCap = g.lineJoin = 'round'), g.beginPath(), g.moveTo(x, y + h / 2);
  for (let k = 1; k < 9; k++) g.quadraticCurveTo(x + (w * (k - 0.6 * r())) / 8, y + h * r(), x + (w * k) / 8, y + h * (0.2 + 0.6 * r())); g.stroke();
}
/** A shutter that is down: [colour of the slats, line between them], then what has been sprayed on it. */
const shut = (back, line, marks) => (g, w, h) => { slats(g, 0, 0, w, h, back, line), marks(g, w, h); (g.fillStyle = 'rgba(30,30,34,.55)'), g.fillRect(0, 0, 4, h), g.fillRect(w - 4, 0, 4, h); };

/* The flats on the western corner, over the shop with the sweets of Θεσσαλονίκη */
const PALE = 0xbfc6c9, WHITE = 0xd6d3cb, CREAM = 0xcfbd93, LOW = 4.4, STEP = 3;
function thermaikou(g, w, h) {
  ground(g, w, h, '#dadce1');
  says(g, 'ΘΕΡΜΑΪΚΟΥ', w * 0.31, h * 0.34, w * 0.53, 'plain', h * 0.34, '#33479a'), g.save(), g.transform(1, 0, -0.2, 1, w * 0.03, 0), says(g, 'γεύσεις', w * 0.76, h * 0.4, w * 0.34, 'lady', h * 0.36, '#5a5f70'), g.restore();
  (g.strokeStyle = '#5a5f70'), (g.lineWidth = 2.5), g.beginPath(), g.moveTo(w * 0.58, h * 0.2), g.bezierCurveTo(w * 0.7, h * 0.02, w * 0.8, h * 0.1, w * 0.95, h * 0.2), g.moveTo(w * 0.6, h * 0.3), g.bezierCurveTo(w * 0.66, h * 0.6, w * 0.6, h * 0.95, w * 0.57, h * 0.7), g.stroke();
  for (const [t, x, y] of [['τρίγωνα πανοράματος', 0.22, 0.72], ['μπουγάτσα', 0.47, 0.86], ['πολίτικα γλυκά', 0.75, 0.74], ['καφέ', 0.93, 0.84]]) says(g, t, w * x, h * y, w * 0.32, 'slab', h * 0.13, '#4a5cab');
}
const foods = (words) => (g, w, h) => {
  ground(g, w, h, '#dfe3e6'); g.save(), g.translate(w * 0.2, h * 0.5), g.rotate(-Math.PI / 2), says(g, words, 0, 0, h * 0.9, 'plain', w * 0.24, '#33479a'), g.restore();
  for (let k = 0; k < 5; k++) { const y = h * (0.14 + 0.18 * k); (g.fillStyle = '#9fc9cf'), g.beginPath(), g.ellipse(w * 0.66, y, w * 0.28, h * 0.055, 0, 0, 7), g.fill(), (g.fillStyle = ['#c98f45', '#8c4a22', '#d8b36a', '#a86a35', '#e0c792'][k]), g.beginPath(), g.moveTo(w * 0.46, y + h * 0.03), g.lineTo(w * 0.66, y - h * 0.035), g.lineTo(w * 0.86, y + h * 0.03), g.fill(); }
};
const blueRoller = shut('#4a59a0', '#33407e', (g, w, h) => { for (let k = 0; k < 7; k++) scrawl(g, w * 0.1, h * (0.12 + 0.12 * k), w * 0.8, h * 0.07, '#cfd3e6', 1.5, 9 + k); });
function stereo(g, w, h) {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#eef2f4'), f.addColorStop(0.45, '#7fd0e4'), f.addColorStop(0.75, '#1a93b8'), f.addColorStop(0.8, '#e6e8ea'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = '#1a86ad'); [[0.5, 0.2], [0.54, 0.32], [0.575, 0.14], [0.61, 0.36], [0.66, 0.24], [0.7, 0.1], [0.735, 0.3], [0.78, 0.2], [0.83, 0.36]].forEach(([x, y]) => g.fillRect(w * x, h * y, w * 0.03, h * (0.62 - y)));
  says(g, 'STEREOPARK', w * 0.68, h * 0.78, w * 0.56, 'didot', h * 0.3, '#16222b'); (g.fillStyle = '#e8f4f8'); for (let k = 0; k < 4; k++) g.fillRect(w * 0.05, h * (0.24 + 0.12 * k), w * (0.16 - 0.03 * (k % 2)), h * 0.05);
}
function mesh(g, w, h) { // the shop of hi-fi behind the netting of its shutter
  ground(g, w, h, '#33363a'); (g.fillStyle = '#8b9092'), g.fillRect(w * 0.28, h * 0.08, w * 0.5, h * 0.12), says(g, 'SONY', w * 0.53, h * 0.145, w * 0.3, 'slab', h * 0.1, '#24282d');
  (g.fillStyle = '#6d6a62'); for (const [x, y, a, b] of [[0.1, 0.55, 0.2, 0.3], [0.38, 0.62, 0.16, 0.22], [0.62, 0.5, 0.26, 0.34]]) g.fillRect(w * x, h * y, w * a, h * b);
  (g.strokeStyle = 'rgba(190,192,190,.4)'), (g.lineWidth = 1), g.beginPath(); for (let x = -h; x < w; x += 8) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h); g.stroke();
}
const pasted = (seed) => (g, w, h) => { ground(g, w, h, '#c9c6bf'); const r = dice(seed); scrawl(g, w * 0.1, h * 0.04, w * 0.8, h * 0.16, '#b3262f', 4, seed + 3), scrawl(g, w * 0.15, h * 0.24, w * 0.7, h * 0.1, '#1d1d22', 3, seed + 7); for (let k = 0; k < 7; k++) (g.fillStyle = ['#e2d23a', '#1e1f22', '#e9e7e0', '#3c8fb3', '#1e1f22', '#d8d5cc', '#c65a34'][k]), g.fillRect(w * (0.06 + 0.45 * r()), h * (0.42 + 0.48 * r()), w * 0.44, h * 0.13); };
const SOUTH = [18, 18.77, 4.05];
const corner = {
  name: 'alexandras-trikoupi-b sweets', at: AT, seed: 13677, levels: 7, gf: LOW, fh: STEP, back: 0, first: 1, paint: PALE, slab: [0.4, WHITE], flats: { rail: 'bars', iron: WHITE, cloth: false },
  ring: [[-22, 8.7, 1], [-6.5, 12.2, 1], [-9.7, 30.7, 0], [-17.4, 28.7, 2], [-16.5, 24.6, 2], [-25.2, 22.7, 0]],
  frames: { N: { wall: 0 }, E: { wall: 1 }, A: { wall: 1, from: [0, -3.4], to: [18.9, -3.4] }, end: { wall: 1, from: [0, 0], to: [0, -3.4] } },
  storeys: { 0: [[14.9, 'flats'], [15.89, 'blind', { tint: CREAM }]], 1: [[1, 'blind', { tint: CREAM }], [8.4, 'flats'], [11.4, 'blind', { tint: CREAM }], [18.77, 'flats']] },
  plain: [['N', 3.4, null, -0.8, LOW, 0, WHITE], ['N', 0, 3.4, SOUTH[2], LOW, 0, WHITE], ['E', 0, null, SOUTH[2], LOW, 0, WHITE], ['A', 0, null, -0.8, LOW, 0, 0x8f877b], ['end', 0, null, -0.8, LOW, 0, 0xa79f92]],
  panes: [['N', 5.15, 7.75, 0.25, 2.88, 0.05, BIG, BAKERY], ['N', 8.7, 11.1, 0, 2.7, 0.05, DOOR, 0, 2], ['A', 13.4, 18, 0.5, 2.88, 0.05, BIG, BAKERY, 2]],
  boxes: [
    ...[SOUTH, [13.4, 14.05], [9, 9.65], [4.5, 5.15], [0, 0.65]].map(([a, z]) => ['E', a, z, -0.8, SOUTH[2], -0.9, 0.03, 0xcbc8c0]),
    ['N', 3.4, 3.75, -0.6, 3.9, 0, 0.1, 0x8a5a3e], ['N', 3.6, 8.5, 2.92, 3.98, 0, 0.3, 0xcfd1d6], ['A', 13.5, 18.4, 2.92, 3.98, 0, 0.3, 0xcfd1d6], ['N', 8.05, 8.6, -0.6, LOW, 0, 0.12, 0xcbc8c0], ['N', 11.2, 12.05, -0.6, LOW, 0, 0.12, 0xcbc8c0], ['N', 15.45, 15.89, -0.6, LOW, 0, 0.12, 0xcbc8c0], ['N', 8.6, 11.2, 2.78, 2.86, 0, 0.1, 0xb9bbb9],
    ['A', 9.4, 13, 2.9, 3.6, 0, 0.12, 0x6d675d], ['A', 1, 8.6, 2.9, 3.6, 0, 0.12, 0x6d675d],
  ],
  floors: [['E', [[0, 0], [18.77, 0], [18.77, -3.45], [0, -3.45]], LOW - 0.03, false, 0x9b988f]],
  sweeps: [{ path: [['E', 0], ['E'], ['N', null]], col: 0xb4b2ab, profile: [[0, 22.2], [0.9, 22.28], [0.95, 22.55], [0, 22.6]] }],
  rails: [['N', 2, 11.5, -0.1, 0.95, 2.4, 'bars', 0x2f2e2d], ['N', 0.4, 15.4, 22.6, 0.95, -0.7, 'bars', 0xb9bbbb], ['E', 0.6, 18, 22.6, 0.95, -0.7, 'bars', 0xb9bbbb]],
  boards: [['N', 3.65, 8.45, 2.95, 3.95, 0.32, 'name', 0.35], ['A', 13.55, 18.35, 2.95, 3.95, 0.32, 'name', 0.3], ['N', 3.8, 4.5, 0.1, 2.88, 0.05, 'blue'], ['N', 4.52, 5.12, 0.15, 2.88, 0.06, 'foodA', 0.1], ['N', 7.77, 8.04, 0.15, 2.88, 0.06, 'foodB', 0.1],
    ['N', 12.12, 15.4, 2.95, 3.72, 0.16, 'stereo', 0.3], ['N', 12.6, 14.7, 3.8, 4.3, 0.1, 'sony', 0.12], ['N', 12.15, 15.35, 0.15, 2.9, 0.05, 'mesh', 0.1], ['N', 8.7, 11.1, 2.88, 4.2, 0.05, 'above'], ['N', 0.05, 0.85, 0.1, 2.5, 0.06, 'pastedA'], ['E', 13.45, 14, 0.1, 2.4, 0.06, 'pastedB'], ['E', 9.05, 9.6, 0.1, 2.4, 0.06, 'pastedA'],
    ['A', 9.5, 12.9, 0.05, 2.88, 0.05, 'shutter'], ['A', 5, 8.4, 0.05, 2.88, 0.05, 'shutter'], ['A', 1.2, 4.6, 0.05, 2.88, 0.05, 'shutter']],
  pictures: { name: [460, 96, thermaikou], blue: [70, 270, blueRoller], foodA: [66, 280, foods('ΤΡΙΓΩΝΑ ΠΑΝΟΡΑΜΑΤΟΣ')], foodB: [34, 280, (g, w, h) => { ground(g, w, h, '#dfe3e6'); for (let k = 0; k < 5; k++) (g.fillStyle = ['#c98f45', '#8c4a22', '#d8b36a'][k % 3]), g.fillRect(w * 0.2, h * (0.08 + 0.18 * k), w * 0.6, h * 0.09); }], stereo: [340, 80, stereo], sony: plate(200, 48, '#d4d8dc', [['SONY', 0.54, 'slab', 38, '#22367a']]), mesh: [230, 196, mesh],
    above: [150, 82, (g, w, h) => { ground(g, w, h, '#2b2422'), (g.fillStyle = 'rgba(200,190,180,.12)'), g.fillRect(w * 0.1, h * 0.1, w * 0.3, h * 0.8); }], pastedA: [80, 230, pasted(5)], pastedB: [80, 230, pasted(23)], shutter: [200, 166, shut('#7d766b', '#5b554d', (g, w, h) => scrawl(g, w * 0.1, h * 0.35, w * 0.75, h * 0.4, '#22201f', 5, 14))] },
  // the plane, the palms and the bush stand on the island of the avenue: crossed from 798864778103582, 394459522271183 and the view from the north-east, then moved 2 m on to where the map has the island
  street: [['plane', 'N', 7.6, 13.6, 0.9], ['palm', 'N', 4.9, 13.6, 0.55], ['bush', 'N', 2, 13.7, 1], ['palm', 'N', 10, 13.5, 0.7], ['bollard', 'N', 12.6, 2.3], ['bollard', 'N', 14.4, 2.3]],
  glows: [['N', 5.8, 1.3, 3, 2.6, 2, 1.2], ['E', 15.7, -1.6, 3, 2.4, 1.8, 1.1]],
};

/* Its neighbour, with the yellow shop of bicycles */
const ASH = 0xb1b3b2;
function cycles(g, w, h) {
  ground(g, w, h, '#e6d52a'); (g.fillStyle = '#e9e6d2'), g.fillRect(0, 0, w * 0.33, h);
  (g.strokeStyle = '#33352c'), (g.lineWidth = 4), g.beginPath(), g.arc(w * 0.165, h * 0.52, h * 0.3, 0.75 * Math.PI, 2.25 * Math.PI), g.stroke(); (g.fillStyle = '#4b4b44'), g.beginPath(), g.moveTo(w * 0.09, h * 0.3), g.lineTo(w * 0.24, h * 0.3), g.lineTo(w * 0.235, h * 0.62), g.lineTo(w * 0.165, h * 0.82), g.lineTo(w * 0.095, h * 0.62), g.fill(), (g.fillStyle = '#c9c6b4'), g.fillRect(w * 0.1, h * 0.44, w * 0.13, h * 0.12);
  says(g, 'MERCIER', w * 0.67, h * 0.22, w * 0.5, 'plain', h * 0.17, '#b06a1c'), says(g, 'PEUGEOT', w * 0.67, h * 0.45, w * 0.56, 'plain', h * 0.2, '#b06a1c'); for (const y of [0.64, 0.76, 0.88]) scrawl(g, w * 0.4, h * y - 5, w * 0.54, 10, '#c79a24', 2, Math.round(y * 100));
}
const yellowDoor = (g, w, h) => { ground(g, w, h, '#e6d52a'); for (const [x, a] of [[0.05, 0.56], [0.67, 0.28]]) { const f = g.createLinearGradient(0, 0, w * 0.4, h); f.addColorStop(0, '#6f8478'), f.addColorStop(1, '#33423d'), (g.fillStyle = f), g.fillRect(w * x, h * 0.05, w * a, h * 0.9); } };
const lobby = (g, w, h) => { ground(g, w, h, '#a3a6a5'); (g.fillStyle = '#2f3336'), g.fillRect(w * 0.05, h * 0.03, w * 0.9, h * 0.44); for (const x of [0.05, 0.36, 0.67]) (g.fillStyle = '#3c4347'), g.fillRect(w * x, h * 0.51, w * 0.28, h * 0.46); (g.fillStyle = 'rgba(210,220,225,.16)'), g.fillRect(w * 0.1, h * 0.06, w * 0.2, h * 0.88); };
const cyclists = {
  name: 'alexandras-trikoupi-b bicycles', at: AT, seed: 13681, levels: 7, gf: LOW, fh: STEP, back: 1, first: 1, paint: ASH, slab: [0.4, 0xc9c8c2], flats: { rail: 'bars', iron: 0xc9c8c2, cloth: false }, worn: 0.2,
  ring: [[-41.7, 24.2, 1], [-37.4, 5.2, 1], [-22, 8.7, 0], [-25.2, 22.7, 2], [-30.4, 21.4, 2], [-30.8, 23.4, 2], [-34.4, 22.6, 2], [-35.1, 25.7, 0]],
  frames: { N: { wall: 1 }, W: { wall: 0 } },
  storeys: { 1: [[0.7, 'blind', { tint: CREAM }], [15.79, 'flats']], 0: [[3.2, 'flats'], [19.48, 'blind']] },
  plain: [['N', 0, null, -0.8, LOW, 0, 0xb9b8b3], ['W', 0, null, -0.8, LOW, 0, 0xa9a8a3]],
  panes: up(5, LOW, STEP, (y, k) => [['W', 6, 9.2, y, y + STEP - 0.02, 0.03, WINDOW, 0, 1, k + 1]]),
  boxes: [...[[0.5, 0.95], [4.35, 4.75], [7.75, 8.2], [11.25, 11.75], [15.2, 15.79]].map(([a, z]) => ['N', a, z, -0.6, LOW, 0, 0.12, 0xc9c8c2]), ['N', 8.2, 11.25, 3.35, 4.1, 0, 0.22, 0xc4c4bf], ['N', 11.75, 15.2, 3.35, 4.1, 0, 0.22, 0xc4c4bf]],
  boards: [['N', 1, 4.32, 2.7, 4.1, 0.08, 'cycles', 0.25], ['N', 1, 4.32, 0.05, 2.65, 0.06, 'yellow', 0.1], ['N', 4.8, 7.7, 0, 4.1, 0.05, 'lobby', 0.1], ['N', 8.25, 11.2, 0.05, 3.32, 0.05, 'shutA'], ['N', 11.8, 15.15, 0.05, 3.32, 0.05, 'shutB']],
  pictures: { cycles: [330, 140, cycles], yellow: [200, 157, yellowDoor], lobby: [180, 254, lobby], shutA: [190, 210, shut('#7f7e7c', '#605f5e', (g, w, h) => scrawl(g, w * 0.1, h * 0.55, w * 0.8, h * 0.35, '#232326', 4, 8))], shutB: [220, 210, shut('#7f7e7c', '#605f5e', (g, w, h) => { fat(g, w * 0.1, h * 0.45, w * 0.8, h * 0.45, 5, '#7f7e7c', '#1d1d20', 12); })] },
  rails: [['N', 1.3, 9.4, -0.1, 0.95, 1.9, 'bars', 0x2f2e2d]],
  street: [['clear', 'N', 9.6, 1.6, 1.5, 'tree']],
  glows: [['N', 2.6, 1.2, 2.6, 2.6, 2.3, 0.7]],
};

/* The concrete flats on the eastern corner, over an arcade full of posters */
const CONCRETE = 0x8f8e90, PANEL = 0xcac5ba, FOOT = 4.2, RISE = 2.95, INNER = -5.3;
const sprayed = (one) => shut('#74726f', '#575553', one);
const window8 = (g, w, h) => { ground(g, w, h, '#4b413d'); (g.fillStyle = '#5d6468'), g.fillRect(w * 0.1, h * 0.05, w * 0.8, h * 0.9), slats(g, w * 0.1, h * 0.05, w * 0.8, h * 0.4, '#6b5a50', '#4b3f39', 5), (g.fillStyle = '#4b413d'), g.fillRect(w * 0.48, h * 0.05, 4, h * 0.9); };
const concrete = {
  name: 'alexandras-trikoupi-b concrete', at: AT, seed: 5345, levels: 8, gf: FOOT, fh: RISE, back: 0, first: 1, paint: CONCRETE, slab: [0.55, 0x9d9c9d], flats: { rail: 'glass', iron: 0x6f6460, cloth: false }, worn: 0.3,
  ring: [[5.5, 18.9, 1], [6, 14.5, 1], [13.9, 16.4, 0], [11.8, 34.8, 2], [9.4, 34, 2], [7.8, 42.3, 0], [-4.9, 42.3, 1], [0.4, 17.4, 1]],
  frames: { R: { wall: 0 }, N: { wall: 1 }, W: { wall: 6 }, C: { wall: 7 }, A: { wall: 6, from: [0.41, INNER], to: [25.46, INNER] }, end: { wall: 6, from: [25.46, INNER], to: [25.46, 0] } },
  storeys: { 0: [[4.43, 'blind']], 1: [[0.35, 'blind'], [7.8, 'flats'], [8.12, 'blind']], 6: [[3.4, 'blind'], [25.46, 'flats']], 7: [[5.32, 'blind']] },
  plain: [['N', 0, null, -0.8, FOOT, 0, CONCRETE], ['R', 0, null, -0.8, FOOT, 0, 0x7f7d7d], ['C', 0, null, 3.75, FOOT, 0, CONCRETE], ['W', 0, null, 3.75, FOOT, 0, CONCRETE], ['A', 0, null, -0.8, FOOT, 0, 0x55514e], ['end', 0, null, -0.8, FOOT, 0, 0x55514e]],
  panes: [],
  boxes: [
    ...up(7, FOOT, RISE, (y) => [['R', 0.35, 4, y + 0.3, y + 2.75, 0, 0.06, PANEL], ['C', 2.2, 4.75, y + 0.3, y + 2.75, 0, 0.06, PANEL], ['W', 0.5, 3.15, y + 0.3, y + 2.75, 0, 0.06, PANEL]]),
    ...[[0, 0.75], [4.3, 5], [8.8, 9.5], [13.3, 14], [17.8, 18.5], [24.7, 25.46]].map(([a, z]) => ['W', a, z, -0.8, 3.75, -0.75, 0.02, CONCRETE]),
    ['N', 0.1, 1.5, 3.05, 3.45, 0, 0.25, 0x6a6867], ['N', 1.65, 6.85, 3.05, 3.45, 0, 0.25, 0x6a6867], ['N', 7, 8.12, -0.6, FOOT, 0, 0.08, 0x9d9c9d],
  ],
  floors: [['W', [[0, 0], [25.46, 0], [25.46, INNER - 0.05], [0, INNER - 0.05]], FOOT - 0.03, false, 0x5f5c5a]],
  street: [['mulberry', 'N', 8.3, 2.1, 0.7], ['mulberry', 'W', 9.7, 0.95, 0.45], ['mulberry', 'W', 13.5, 0.95, 0.45]],
  rails: [['N', 0.5, 7.6, -0.1, 0.95, 2.6, 'bars', 0x2f2e2d], ['N', 0.1, 8, 24.95, 1, 0.02, 'glass', 0xd8c7a0], ['C', 0.1, 5.2, 24.95, 1, 0.02, 'glass', 0xd8c7a0], ['W', 0.1, 25.3, 24.95, 1, 0.02, 'glass', 0xd8c7a0], ['R', 0.1, 4.3, 24.95, 1, 0.02, 'glass', 0xd8c7a0]],
  boards: [...up(7, FOOT, RISE, (y, k) => [['C', 0.35, 1.85, y + 0.35, y + 2.7, 0.05, 'window', k % 3 === 1 ? 0.35 : 0]]), ['N', 0.2, 1.45, 0.05, 3.02, 0.06, 'small'], ['N', 1.75, 6.75, 0.05, 3.02, 0.06, 'big'],
    ['A', 0.6, 4, 0.05, 3.1, 0.06, 'dark'], ['A', 4.7, 8.3, 0.05, 3.1, 0.06, 'house'], ['A', 9.6, 13, 0.05, 3.1, 0.06, 'dark'], ['A', 17.8, 21.4, 0.05, 3.1, 0.06, 'house'], ['R', 1, 3.6, 0.1, 2.4, 0.05, 'wall'],
    ['W', 0.08, 0.68, 0.1, 2.4, 0.05, 'paper'], ['W', 4.35, 4.95, 0.1, 2.4, 0.05, 'paperB'], ['W', 8.85, 9.45, 0.1, 2.4, 0.05, 'paper'], ['W', 13.35, 13.95, 0.1, 2.4, 0.05, 'paperB'], ['C', 4.6, 5.25, 0.1, 2.4, 0.05, 'paperB'], ['N', 7.1, 8.05, 0.1, 2.5, 0.1, 'paper']],
  pictures: { window: [80, 126, window8], paper: [80, 230, pasted(41)], paperB: [80, 230, pasted(77)],
    small: [100, 236, sprayed((g, w, h) => { fat(g, w * 0.08, h * 0.38, w * 0.8, h * 0.22, 4, '#d9862f', '#4a2b55', 3), fat(g, w * 0.08, h * 0.66, w * 0.8, h * 0.24, 5, '#d9862f', '#4a2b55', 19); })],
    big: [360, 214, sprayed((g, w, h) => { (g.fillStyle = '#2f7f6d'), g.fillRect(w * 0.04, h * 0.3, w * 0.92, h * 0.68), fat(g, w * 0.09, h * 0.36, w * 0.8, h * 0.54, 5, '#a9a8ac', '#1d1d20', 27), scrawl(g, w * 0.2, h * 0.2, w * 0.6, h * 0.12, '#c63a5c', 4, 6); })],
    dark: [230, 206, shut('#4a4744', '#383533', (g, w, h) => { fat(g, w * 0.08, h * 0.08, w * 0.8, h * 0.24, 6, '#4a4744', '#a19d98', 31), scrawl(g, w * 0.1, h * 0.45, w * 0.8, h * 0.45, '#8d8985', 6, 55); })],
    house: [230, 200, shut('#4a4744', '#383533', (g, w, h) => { (g.fillStyle = '#8f8c88'), g.beginPath(), g.moveTo(w * 0.1, h * 0.95), g.lineTo(w * 0.1, h * 0.6), g.lineTo(w * 0.3, h * 0.4), g.lineTo(w * 0.5, h * 0.6), g.lineTo(w * 0.5, h * 0.95), g.fill(), fat(g, w * 0.55, h * 0.45, w * 0.36, h * 0.45, 2, '#77736f', '#1f1d1c', 61); })],
    wall: [170, 150, (g, w, h) => { ground(g, w, h, '#7f7d7d'), scrawl(g, w * 0.1, h * 0.1, w * 0.7, h * 0.3, '#1f1e20', 5, 71), scrawl(g, w * 0.2, h * 0.5, w * 0.6, h * 0.35, '#5b3b7a', 4, 83); }] },
};

/* The office building of green glass: a tower that hangs out over two low storeys, and a bent front beside it. Measured from its eastern end, frame F; the house itself begins under the tower, for the low part is lower than it. */
const BETON = 0xb3aeae, BETONS = '#b3aeae', EAST = 5.7, WHOLE = 27.58;
function teal(g, x, y, w, h, nx, ny, seed) { // a mirror of sky and trees, in its bars
  const f = g.createLinearGradient(x, y, x + w * 0.3, y + h); f.addColorStop(0, '#8fc9cc'), f.addColorStop(0.35, '#5fb0b2'), f.addColorStop(0.7, '#7cc4bd'), f.addColorStop(1, '#4b9a96'), (g.fillStyle = f), g.fillRect(x, y, w, h);
  const r = dice(seed); for (let k = 0; k < nx * ny * 0.5; k++) (g.fillStyle = `rgba(${k % 2 ? '225,244,242' : '22,84,92'},${0.08 + 0.16 * r()})`), g.fillRect(x + (w * Math.floor(r() * nx)) / nx, y + (h * Math.floor(r() * ny)) / ny, w / nx, h / ny);
  (g.fillStyle = '#c4dcd8'); for (let k = 0; k <= nx; k++) g.fillRect(x + (w * k) / nx - 1, y, 2, h); for (let k = 0; k <= ny; k++) g.fillRect(x, y + (h * k) / ny - 1, w, 2);
}
const tower = (g, w, h) => teal(g, 0, 0, w, h, 6, 15, 3);
const strip = (g, w, h) => { teal(g, 0, 0, w, h, 6, 1, 8); (g.fillStyle = 'rgba(26,62,48,.55)'); const r = dice(12); for (let k = 0; k < 26; k++) g.beginPath(), g.ellipse(w * r(), h * (0.8 + 0.2 * r()), 14, h * 0.3 * r() + 5, 0, 0, 7), g.fill(); };
/** The bent front: its bands rise to the right as one stands before it, for that half comes forward. */
function bent(g, w, h) {
  ground(g, w, h, BETONS); const knee = w * 0.27;
  for (const [a, b, c, ny, from, to] of [[0.045, 0.02, -0.03, 1, 0, 0.62], [0.27, 0.25, 0.13, 4, 0, 1], [0.72, 0.7, 0.6, 1, 0, 1]]) {
    const deep = ny === 4 ? 0.36 : ny === 1 && a < 0.1 ? 0.12 : 0.16;
    g.save(), g.beginPath(), g.moveTo(w * from, h * a), g.lineTo(knee, h * b), g.lineTo(w * to, h * (b + (c - b) * to)), g.lineTo(w * to, h * (b + deep + (c - b) * to)), g.lineTo(knee, h * (b + deep)), g.lineTo(w * from, h * (a + deep)), g.closePath(), g.clip();
    teal(g, 0, 0, knee, h, 5, 22, 5 + ny), g.transform(1, (h * (c - b)) / (w - knee), 0, 1, 0, (-knee * h * (c - b)) / (w - knee)), teal(g, knee, -h * 0.1, w - knee, h * 1.3, 9, 28, 15 + ny), g.restore();
  }
  (g.fillStyle = 'rgba(60,54,52,.22)'); const r = dice(77); for (let k = 0; k < 60; k++) { const x = w * r(), t = x < knee ? 0.63 : 0.61 - (0.1 * (x - knee)) / (w - knee); g.fillRect(x, h * (t + 0.01), 2, h * 0.05 * r()); }
  (g.fillStyle = 'rgba(30,30,34,.3)'), g.fillRect(knee - 1, 0, 2, h);
}
/** The open terrace under it. */
function terrace(g, w, h) {
  ground(g, w, h, '#6f6a6c'); const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#4c484b'), f.addColorStop(1, '#8b8687'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  teal(g, 0, h * 0.3, w * 0.55, h * 0.24, 6, 1, 4), (g.fillStyle = 'rgba(20,30,34,.55)'), g.fillRect(0, h * 0.3, w * 0.55, h * 0.24), (g.fillStyle = '#8f8a8b'), g.fillRect(0, h * 0.54, w * 0.55, h * 0.12), (g.fillStyle = '#3f5a4c'), g.fillRect(0, h * 0.66, w * 0.5, h * 0.2);
  (g.fillStyle = '#c2bdbc'), g.beginPath(), g.moveTo(w * 0.55, h * 0.62), g.lineTo(w, h * 0.04), g.lineTo(w, h), g.lineTo(w * 0.55, h), g.fill(), (g.fillStyle = '#dcd9dc'), g.fillRect(w * 0.83, h * 0.2, w * 0.07, h * 0.6), (g.strokeStyle = '#4a3f8c'), (g.lineWidth = 3), g.beginPath(), g.moveTo(w * 0.85, h * 0.32), g.lineTo(w * 0.865, h * 0.46), g.lineTo(w * 0.885, h * 0.3), g.stroke();
  const r = dice(6); (g.fillStyle = '#46603c'); for (let k = 0; k < 22; k++) g.beginPath(), g.ellipse(w * (0.55 + 0.4 * r()), h * (0.88 + 0.06 * r()), 9, 7, 0, 0, 7), g.fill();
}
const physio = (g, w, h) => { ground(g, w, h, '#cbb9c4'), says(g, 'ΠΑΝΕΛΛΗΝΙΟΣ ΣΥΛΛΟΓΟΣ', w * 0.55, h * 0.33, w * 0.76, 'slab', h * 0.3, '#5b4a86'), says(g, 'ΦΥΣΙΚΟΘΕΡΑΠΕΥΤΩΝ', w * 0.55, h * 0.7, w * 0.62, 'slab', h * 0.3, '#5b4a86'), (g.strokeStyle = '#4a3f8c'), (g.lineWidth = 4), g.beginPath(), g.moveTo(w * 0.07, h * 0.25), g.lineTo(w * 0.095, h * 0.5), g.lineTo(w * 0.13, h * 0.22), g.moveTo(w * 0.095, h * 0.5), g.lineTo(w * 0.09, h * 0.82), g.stroke(); };
function travel(g, w, h) {
  ground(g, w, h, '#42343f'); (g.fillStyle = '#e8e4e2'), g.beginPath(), g.moveTo(w * 0.44, h * 0.42), g.lineTo(w * 0.485, h * 0.12), g.lineTo(w * 0.51, h * 0.26), g.lineTo(w * 0.53, h * 0.18), g.lineTo(w * 0.57, h * 0.42), g.fill(), (g.fillStyle = '#c0453a'), g.beginPath(), g.moveTo(w * 0.42, h * 0.46), g.quadraticCurveTo(w * 0.5, h * 0.28, w * 0.59, h * 0.46), g.quadraticCurveTo(w * 0.5, h * 0.36, w * 0.42, h * 0.46), g.fill();
  says(g, 'MOTO TRAVEL GREECE', w * 0.5, h * 0.7, w * 0.62, 'tech', h * 0.3, '#f0ecea');
}
const capone = (g, w, h) => { ground(g, w, h, '#1d1b1f'), says(g, 'CAPONE', w * 0.5, h * 0.4, w * 0.84, 'didot', h * 0.28, '#cbb98f'), scrawl(g, w * 0.14, h * 0.62, w * 0.72, h * 0.05, '#8d8168', 1.5, 9), scrawl(g, w * 0.2, h * 0.74, w * 0.6, h * 0.05, '#8d8168', 1.5, 13), scrawl(g, w * 0.2, h * 0.08, w * 0.6, h * 0.14, '#8fb0c0', 4, 20); };
const garage = (g, w, h) => { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#2a282a'), f.addColorStop(1, '#5d595b'), (g.fillStyle = f), g.fillRect(0, 0, w, h), slats(g, w * 0.08, h * 0.35, w * 0.6, h * 0.65, '#77757a', '#5a585c', 6); };
const glassy = {
  name: 'alexandras-trikoupi-b glass', at: AT, seed: 5341, levels: 6, gf: 3.8, fh: 3.56, back: 0, first: 9, paint: BETON, worn: 0.3,
  ring: [[13.9, 16.4, 1], [35.16, 21.56, 2], [32.4, 38.3, 0], [27.5, 37.3, 0], [18.6, 38.9, 2], [12, 33.5, 0]],
  frames: { N: { wall: 0 }, F: { wall: 0, from: [-EAST, 0], to: [WHOLE - EAST, 0] }, E: { wall: 1 } },
  storeys: { 0: [[21.88, 'blind']], 1: [[16.97, 'blind']] },
  plain: [['N', 0, null, -0.8, 3.8, 0, 0x6d6a74], ['E', 0, null, -0.8, 3.8, 0, BETON]],
  panes: [['F', 18.1, 21.9, 0.1, 3.5, 0.05, BIG, SMALL], ['F', 22.1, 25.9, 0.1, 3.5, 0.05, BIG, OFFICE]],
  boxes: [
    ['F', 0, EAST + 0.02, -0.8, 11.9, -13, 0, BETON], ['F', 0.02, 17.4, 3.75, 5.1, 0, 0.14, BETON], ['F', 0.02, 17.4, 7.35, 8.5, 0, 0.14, BETON], ['F', 0.02, 13.3, 10.65, 11.9, 0, 0.14, BETON], ...[[0, 0.45], [5.6, 6.05], [12.8, 13.3], [16.95, 17.4]].map(([a, z]) => ['F', a, z, 5.1, 10.7, 0, 0.12, BETON]),
    ['F', 5.6, 13.1, 11.3, 25.7, -6, 1.3, BETON], ['F', 17.35, 17.85, -0.6, 10.9, 0.02, 0.5, 0xc4bfbe], ['F', 13.2, 25.6, 10.7, 11.1, 0, 0.3, BETON], ['F', 26.1, WHOLE, -0.6, 21.9, 0, 0.35, BETON], ['F', 13.35, 13.75, -0.6, 3.75, 0, 0.2, BETON],
    ['F', 17.9, 26.1, 3.55, 4.9, 0, 1.1, 0x42343f], ['F', 18.7, 24.3, 5.15, 6.05, 0.3, 0.42, 0xb9a9b3], ['F', 0.2, 12.8, -0.6, 1, 3.1, 3.35, 0x8b8986],
  ],
  rails: [['F', 0.2, 12.8, 1, 0.35, 3.22, 'bars', 0x7f8fae]],
  boards: [['F', 0.25, 12.75, 0, 0.97, 3.37, 'low'], ['F', 6.05, 12.65, 11.6, 25.4, 1.33, 'tower', 0.06], ...[5.12, 8.5].flatMap((y) => [[0.45, 5.6], [6.05, 12.8], [13.3, 16.95]].map(([a, z]) => ['F', a, z, y, y + 2.2, 0.06, 'strip', 0.06])), ['F', 13.3, 26.1, 11.1, 21.5, 0.06, 'bent', 0.05], ['F', 17.85, 26.1, 4.95, 10.7, 0.05, 'terrace'],
    ['F', 18.75, 24.25, 5.18, 6.02, 0.44, 'physio', 0.1], ['F', 17.95, 26.05, 3.6, 4.85, 1.12, 'travel', 0.35], ['F', 0.4, 5, 0.1, 3.5, 0.05, 'sprayA'], ['F', 5.4, 9.8, 0.1, 3.5, 0.05, 'sprayB'], ['F', 10.3, 13.25, 0.9, 3.3, 0.06, 'capone', 0.08], ['F', 13.8, 17.3, 0, 3.3, 0.05, 'garage'], ['F', 20.4, 21.4, 2, 2.9, 0.08, 'yellow', 0.1]],
  pictures: { low: [690, 54, (g, w, h) => { ground(g, w, h, '#8b8986'), fat(g, w * 0.03, h * 0.12, w * 0.12, h * 0.76, 3, '#a65a9c', '#2a2730', 91), fat(g, w * 0.3, h * 0.1, w * 0.34, h * 0.8, 8, '#c9cf3c', '#23241f', 93), fat(g, w * 0.7, h * 0.14, w * 0.24, h * 0.7, 4, '#8b8986', '#2f2e30', 97); }], tower: [220, 440, tower], strip: [300, 100, strip], bent: [420, 341, bent], terrace: [270, 188, terrace], physio: [440, 67, physio], travel: [520, 80, travel], capone: [220, 178, capone], garage: [120, 113, garage], yellow: plate(80, 72, '#dcc93a', [['MOTO', 0.35, 'plain', 22, '#26262a'], ['TRAVEL', 0.68, 'plain', 18, '#26262a']]),
    sprayA: [270, 200, (g, w, h) => { ground(g, w, h, '#6d6a74'), fat(g, w * 0.05, h * 0.42, w * 0.88, h * 0.46, 5, '#d6d5d8', '#2a2930', 44), scrawl(g, w * 0.35, h * 0.12, w * 0.5, h * 0.2, '#24232a', 6, 51); }], sprayB: [260, 200, (g, w, h) => { ground(g, w, h, '#5d5a63'), fat(g, w * 0.36, h * 0.16, w * 0.56, h * 0.34, 3, '#c5505c', '#ecebee', 63), fat(g, w * 0.08, h * 0.62, w * 0.7, h * 0.3, 5, '#5d5a63', '#cfcdd2', 71); }] },
  glows: [['F', 22, 1.6, 3.6, 2, 2, 2.1]],
};

export const PORTRAITS = { '18_20': { 13677: corner, 13681: cyclists, 5345: concrete, 5341: glassy } };
