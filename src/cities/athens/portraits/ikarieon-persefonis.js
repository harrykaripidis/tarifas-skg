// Ικαριέων with Περσεφόνης in Γκάζι. Measured on Mapillary 366442201934794, 521933996191773, 674886657155009, 370570484987592, 3119033165026195, 145057568048837, 416955783094709, 1908019289587908 (April 2022)
// and 275538718093430, 709697490317628 (February 2022). The old corner house has one storey under tiles, not the five of the map, and ends before the yard gate; the "low" house 28154 is really the tall white one.
import { CAFE, DOOR, SHOP, WINDOW, ground, plate, says } from './draw.js';

const AT = [-2076, -323];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

const grille = (frame) => (g, w, h) => {
  ground(g, w, h, frame), (g.fillStyle = '#23262a'), g.fillRect(w * 0.1, h * 0.09, w * 0.8, h * 0.82), (g.fillStyle = '#4a4238'), g.fillRect(w * 0.48, h * 0.09, w * 0.05, h * 0.82), g.fillRect(w * 0.1, h * 0.35, w * 0.8, 4);
  (g.fillStyle = '#0f1012'); for (let k = 0; k < 9; k++) g.fillRect(w * (0.1 + 0.097 * k), h * 0.06, 3, h * 0.88); for (const y of [0.2, 0.5, 0.8]) g.fillRect(w * 0.07, h * y, w * 0.86, 3);
};
const door = (g, w, h) => {
  ground(g, w, h, '#b5a88f'), (g.fillStyle = '#26231f'), g.fillRect(w * 0.12, h * 0.04, w * 0.76, h * 0.9);
  (g.strokeStyle = '#4b453c'), (g.lineWidth = 3); for (const x of [0.17, 0.53]) for (const [y, a] of [[0.07, 0.14], [0.25, 0.3], [0.6, 0.28]]) g.strokeRect(w * x, h * y, w * 0.3, h * a);
  (g.strokeStyle = '#b9a23c'), g.beginPath(), g.moveTo(w * 0.25, h * 0.8), g.bezierCurveTo(w * 0.4, h * 0.6, w * 0.5, h * 0.9, w * 0.75, h * 0.68), g.stroke();
};
/** Spray of nobody's name: loops with an outline. */
const spray = (back, fat, line, loops, seed) => (g, w, h) => {
  back && ground(g, w, h, back); const r = dice(seed); g.lineJoin = g.lineCap = 'round';
  for (const [col, wide] of [[line, h * 0.3], [fat, h * 0.19]]) { const q = dice(seed); (g.strokeStyle = col), (g.lineWidth = wide); for (let k = 0; k < loops; k++) { const x = (w * (k + 0.5)) / loops, a = w / loops; g.beginPath(), g.moveTo(x - a * 0.25, h * (0.7 + 0.08 * q())), g.lineTo(x - a * 0.2 * q(), h * 0.28), g.lineTo(x + a * 0.25, h * (0.35 + 0.2 * q())), g.lineTo(x + a * 0.1, h * 0.72), g.stroke(); } }
  (g.fillStyle = line); for (let k = 0; k < loops * 2; k++) g.fillRect(w * r(), h * (0.3 + 0.4 * r()), 7, 4);
};
const mural = (g, w, h) => {
  spray('#918b81', '#2b2a38', '#c6d233', 6, 11)(g, w, h);
  (g.fillStyle = '#c4522a'), g.beginPath(), g.ellipse(w * 0.17, h * 0.52, w * 0.07, h * 0.36, 0, 0, 7), g.fill(), (g.strokeStyle = '#7e2f1b'), (g.lineWidth = 3); for (const x of [0.13, 0.17, 0.21]) g.beginPath(), g.moveTo(w * x, h * 0.2), g.lineTo(w * x, h * 0.84), g.stroke();
  (g.fillStyle = '#ecdccb'), g.beginPath(), g.ellipse(w * 0.17, h * 0.66, w * 0.05, h * 0.08, 0, 0, 7), g.fill();
};
/** The clear plastic round the tables: it mirrors the cars and the park. */
const foil = (g, w, h) => {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#5c6264'), f.addColorStop(0.45, '#3d423f'), f.addColorStop(1, '#1c1d1e'), (g.fillStyle = f), g.fillRect(0, 0, w, h); const r = dice(23);
  for (let k = 0; k < 5; k++) (g.fillStyle = 'rgba(190,196,196,.13)'), g.beginPath(), g.ellipse(w * (0.12 + 0.19 * k), h * 0.42, w * 0.07, h * 0.12, 0, 0, 7), g.fill();
  for (let k = 0; k < 6; k++) (g.fillStyle = '#7a4a30'), g.fillRect(w * (0.05 + 0.16 * k), h * 0.7, w * 0.09, 5), (g.fillStyle = '#17181a'), g.fillRect(w * (0.09 + 0.16 * k), h * 0.72, 5, h * 0.25);
  (g.strokeStyle = 'rgba(235,240,242,.3)'), (g.lineWidth = 2); for (let k = 0; k < 40; k++) { const x = w * r(); g.beginPath(), g.moveTo(x, 0), g.quadraticCurveTo(x + 14 * r(), h * 0.4, x - 8, h * (0.5 + 0.5 * r())), g.stroke(); }
  (g.fillStyle = '#17181b'); for (let k = 0; k <= 3; k++) g.fillRect((w * k) / 3 - 4, 0, 8, h); g.fillRect(0, h - 8, w, 8);
};
const myplate = (g, w, h) => {
  ground(g, w, h, '#1c1d24'), (g.strokeStyle = '#eceae4'), (g.lineWidth = h * 0.07); const x = w * 0.33, y = h / 2;
  g.beginPath(), g.arc(x, y, h * 0.27, 0, 7), g.stroke(), g.beginPath(), g.arc(x, y, h * 0.1, 0, 7), g.stroke(), g.beginPath(), g.moveTo(x - h * 0.6, y), g.lineTo(x - h * 0.27, y), g.moveTo(x + h * 0.27, y), g.lineTo(x + h * 0.5, y), g.stroke();
  says(g, 'myplate', w * 0.56, h * 0.52, w * 0.36, 'plain', h * 0.6, '#eceae4');
};
const cube = (g, w, h) => { ground(g, w, h, '#1c1d24'), (g.strokeStyle = '#eceae4'), (g.lineWidth = 5), g.beginPath(), g.arc(w / 2, h * 0.32, 20, 0, 7), g.stroke(), g.beginPath(), g.arc(w / 2, h * 0.32, 8, 0, 7), g.stroke(), says(g, 'myplate', w / 2, h * 0.66, w * 0.86, 'plain', 21, '#eceae4'); };
const blue = (n, m) => (g, w, h) => {
  ground(g, w, h, '#2f55a4'); const a = w / n, b = h / m;
  for (let k = 0; k < n; k++) for (let j = 0; j < m; j++) { const f = g.createLinearGradient(k * a, j * b, k * a + a, j * b + b); f.addColorStop(0, (k + j) % 3 ? '#8fa9bf' : '#5d768f'), f.addColorStop(1, '#34465a'), (g.fillStyle = f), g.fillRect(k * a + 4, j * b + 4, a - 8, b - 8); }
};
const shutter = (g, w, h) => {
  ground(g, w, h, '#a69c8f'), (g.fillStyle = '#857b70'); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2);
  for (const [col, d] of [['#d6d0c6', 5], ['#2f2826', 0]]) { g.fillStyle = col; for (let k = 0; k < 6; k++) g.beginPath(), g.ellipse(w * (0.13 + 0.15 * k), h * (0.6 - 0.05 * (k % 2)), w * 0.09 + d, h * 0.3 + d, 0.15 * (k % 3), 0, 7), g.fill(); }
  (g.strokeStyle = '#d6d0c6'), (g.lineWidth = 4), g.beginPath(), g.ellipse(w * 0.58, h * 0.58, w * 0.05, h * 0.18, 0, 0, 7), g.stroke();
};
/** What lies under the flats of the neighbour: a place for cars behind lattice gates. */
const carport = (g, w, h) => {
  ground(g, w, h, '#2a241f'), (g.fillStyle = '#5a4a36'), g.fillRect(0, 0, w, h * 0.3), (g.strokeStyle = '#15130f'), (g.lineWidth = 3), g.beginPath();
  for (let x = 0; x < w; x += 17) for (let y = h * 0.4; y < h; y += 26) g.moveTo(x, y), g.lineTo(x + 8, y + 13), g.lineTo(x, y + 26), g.moveTo(x + 17, y), g.lineTo(x + 8, y + 13), g.lineTo(x + 17, y + 26); g.stroke();
  (g.fillStyle = '#15130f'), g.fillRect(0, h * 0.38, w, 5), (g.fillStyle = '#e9e6e0'), g.fillRect(w * 0.4, h * 0.42, 22, 28), (g.strokeStyle = '#c0322b'), g.beginPath(), g.arc(w * 0.4 + 11, h * 0.42 + 11, 7, 0, 7), g.stroke();
};
const gate = (g, w, h) => { ground(g, w, h, '#2b2a28'), (g.fillStyle = '#0f0f0f'), g.fillRect(4, h * 0.45, w / 2 - 6, h * 0.5), g.fillRect(w / 2 + 2, h * 0.45, w / 2 - 6, h * 0.5), (g.fillStyle = '#7d7a72'); for (let x = 6; x < w; x += 11) g.fillRect(x, 6, 5, h * 0.36); };

/** The tiled roof in rows, each cut where the hip passes: a cloth can only be a rectangle. d: how far the lower edge of the row lies behind the wall. */
const ROWS = [0, 1, 2, 3].map((k) => ({ k, d: -0.45 + 1.11 * k, top: 6.5 + 0.45 * k })), TILE = [0xa9573c, 0xb0603f, 0xa5553a, 0xad5c40];
const slope = (front, left, right) => ROWS.map(({ k, d, top }) => [front + k, left(d + 0.55), right(d + 0.55), top, 1.13, 0.46, TILE[k]]);
const rowFrames = Object.fromEntries(ROWS.flatMap(({ k, d }) => { const x = d + 1.13; return [['P' + k, { wall: 3, from: [0, -x], to: [14.87, -x] }], ['I' + k, { wall: 2, from: [0, -x], to: [10.38, -x] }], ['B' + k, { wall: 1, from: [0, -x], to: [14.8, -x] }], ['T' + k, { wall: 3, from: [6.1 + x, -10.2], to: [6.1 + x, 0] }]]; }));
const OCHRE = 0xb98f55, LIME = 0xe2ddd2, IRON = 0x2a2927, BLACK = 0x1c1d24, SHEET = 0xe9e7e2;
const old = {
  name: 'ikarieon-persefonis old', at: AT, seed: 28158, levels: 1, gf: 5.1, fh: 3, back: 0, first: 1, paint: LIME, slab: [0.2, 0xcfc8ba],
  ring: [[16.3, 13.7, 2], [13.7, 23.8, 2], [0.13, 17.8, 1], [2.7, 7.7, 1]],
  frames: { E: { wall: 0 }, B: { wall: 1 }, I: { wall: 2 }, P: { wall: 3 }, ...rowFrames, Z: { wall: 3, from: [-4.2, 2.45], to: [-4.2, 3.3] } },
  storeys: { 2: [[10.38, 'blind']], 3: [[14.87, 'blind']] },
  plain: [['P', 0, null, -0.8, 5.1, 0, LIME, 0.35], ['I', 0, null, -0.8, 5.1, 0, OCHRE, 0.75], ['E', 0, null, -0.8, 5.1, 0, LIME, 0.4], ['B', 0, null, -0.8, 5.1, 0, 0xcbbf9f, 0.5]],
  // The game gives the flat roof under the tiles a parapet: these bands hide it.
  boxes: [
    ['P', 0, 15, 5.3, 6.02, 0, 0.2, 0xd8d2c5], ['P', 6.1, 15, 5.75, 6, 0.2, 0.36, 0xd2ccbf], ['I', -0.1, 10.4, 5.1, 6.02, 0, 0.2, OCHRE], ['I', -0.1, 10.4, 5.7, 6, 0.2, 0.36, 0xa98350], ['E', 0, 10.4, 5.1, 6.02, 0, 0.12, LIME], ['I', 0, 10.4, -0.8, 0.7, 0, 0.08, 0xa39780],
    ...[2.2, 5.7, 9.8].map((u) => ['I', u, u + 0.45, 0.7, 5.1, 0, 0.1, 0xc09a62]), ...[6.7, 11.1].map((u) => ['P', u, u + 0.4, 4, 5.3, 0, 0.08, 0xd8d2c5]),
    ['P', 1.6, 6.1, 5.75, 5.98, 0.2, 1, 0xc9c2b4], ['I', 3.2, 4.8, -0.4, 0.3, 0, 0.35, 0xb9b2a4],
    ['P', -1.4, 0, -0.8, 2.6, -0.3, 0, 0xcfc9bc], ['I', 10.4, 10.62, -0.8, 3.1, -0.3, 0.02, 0xc3a273], ['I', 12.3, 14.5, -0.8, 2.3, -0.3, 0, 0xa9834f],
    ['P', -3.9, 1.5, 1.98, 2.48, 2.86, 2.9, BLACK], ['P', 1.6, 7.9, 1.98, 2.48, 2.86, 2.9, BLACK], ['P', 8.2, 14.7, 1.98, 2.48, 2.86, 2.9, BLACK], ['P', -4.2, -3.95, 2.55, 3.9, 2.45, 3.3, BLACK],
  ],
  rails: [['P', 1.6, 6.1, 5.98, 0.95, 0.95, 'ornate', IRON], ['P', -1.4, 0, 2.6, 1.3, -0.15, 'bars', IRON]],
  cloths: [...slope('P', (d) => 6.1 + d, (d) => 14.9 - 1.18 * d), ...slope('I', (d) => 1.18 * d, (d) => 10.4 - 0.845 * d), ...slope('B', (d) => 0.845 * d, (d) => 7.1 - d), ...slope('T', (d) => d, (d) => 10.2 - d),
    ['P', -3.9, 1.5, 3.9, 2.9, 1.4, SHEET], ['P', 1.6, 7.9, 3.9, 2.9, 1.4, SHEET], ['P', 8.2, 14.7, 3.9, 2.9, 1.4, SHEET]],
  boards: [
    ...[3, 7.9, 12.5].map((u) => ['P', u, u + 1.6, 4.05, 5.35, 0.06, 'barred']), ['I', 0.3, 1.7, 2.9, 4.9, 0.06, 'window'], ['I', 7, 8.4, 2.9, 4.9, 0.06, 'window'], ['I', 7.1, 8.3, 0.2, 1.3, 0.1, 'window'], ['I', 3.2, 4.8, 0.3, 4.6, 0.12, 'door'],
    ['I', 6.3, 9.6, 1.4, 2.7, 0.06, 'tag'], ['I', 10.62, 12.3, 0, 3, -0.1, 'gate'],
    ['P', -3.85, 1.45, 0.05, 1.98, 2.86, 'foil', 0.12], ['P', 1.65, 7.85, 0.05, 1.98, 2.86, 'foil', 0.12], ['P', 8.25, 14.65, 0.05, 1.98, 2.86, 'foil', 0.12], ['Z', 0.03, 0.82, 2.6, 3.85, 0.02, 'cube', 0.2],
    ['P', -3.6, 1.2, 2, 2.46, 2.93, 'myplate', 0.25], ['P', 2.4, 7.2, 2, 2.46, 2.93, 'myplate', 0.25], ['P', 9, 14, 2, 2.46, 2.93, 'fix', 0.25], ['P', 14.1, 14.85, 4.5, 4.95, 0.12, 'street'], ['I', 0.05, 0.28, 3.1, 3.3, 0.1, 'street'],
  ],
  pictures: {
    barred: [130, 106, grille('#d5cfc2')], window: [120, 170, grille('#b89a68')], door: [150, 400, door], tag: [300, 118, spray('#b18a53', '#5e6b45', '#2f3026', 4, 5)], gate: [150, 268, gate],
    cube: [90, 140, cube], foil: [620, 196, foil], myplate: [500, 51, myplate], fix: plate(500, 51, '#1c1d24', [['FIX HELLAS', 0.54, 'slab', 38, '#eceae4']]), street: plate(100, 60, '#23499a', [['ΟΔΟΣ', 0.26, 'plain', 14, '#f2f2f2'], ['ΠΕΡΣΕΦΟΝΗΣ', 0.62, 'plain', 18, '#f2f2f2']]),
  },
  glows: [['P', 3.6, 1.6, 2.4, 2.8, 2, 1.2], ['P', 11, 1.6, 2.4, 2.8, 2, 1.2]],
  street: [
    ['mulberry', 'P', 1.55, 1.8, 1.5], ['mulberry', 'P', 8.05, 1.8, 1.4], ['mulberry', 'P', 12.6, 1.8, 1.5], ...[1.6, 5.7, 9.3, 13].map((u) => ['orange', 'I', u, 1.4, 0.9]),
    ...[-3, -1.2, 0.6, 2.6, 4.6, 6.6, 8.6, 10.6, 12.6].map((u) => ['bollard', 'P', u, 3.4]), ['mulberry', 'P', 18.7, 11.7, 0.7], ['mulberry', 'P', 1.3, 9.6, 0.6],
  ],
};

const WHITE = 0xe9e8e4, NAVY = 0x20232e;
const school = {
  name: 'ikarieon-persefonis school', at: AT, seed: 11953, levels: 6, gf: 4.3, fh: 3.1, back: 1, first: 1, paint: WHITE, slab: [0.25, 0xe4e2dc],
  ring: [[-9.9, -1.3, 1], [-10.6, 1.6, 1], [-7.7, 2.8, 1], [-11.7, 18.8, 0], [-22.8, 16.7, 1], [-21.1, 9.8, 2], [-25.6, 8.9, 2], [-22.6, -6.8, 1]],
  frames: { X: { wall: 0 }, Y: { wall: 1 }, K: { wall: 2 }, C: { wall: 7 }, O: { wall: 7, from: [0.2, 1.7], to: [11, 1.7] }, Q: { wall: 7, from: [11, 1.7], to: [0.2, 1.7] } },
  storeys: { 0: [[2.95, 'blind']], 1: [[3.16, 'blind']], 2: [[16.49, 'blind']], 4: [[7.11, 'flats']], 7: [[13.87, 'blind']] },
  plain: ['X', 'Y', 'K', 'C'].map((f) => [f, 0, null, -0.8, 4.3, 0, WHITE]),
  panes: [['C', 0.1, 11, 0.9, 3.2, 0.05, SHOP, CAFE, 4], ['K', 8.6, 16.3, 1.3, 3.5, 0.05, SHOP, CAFE, 4], ['C', 12.2, 13.7, 0, 3, 0.05, DOOR], ['X', 0.3, 2.6, 0.9, 3.2, 0.05, SHOP, CAFE], ['K', 1, 4, 11, 13, 0.04, WINDOW, 0, 2, 3], ['K', 9, 15, 11, 13.2, 0.04, WINDOW, 0, 3, 3], ['K', 9, 15, 14.1, 16.2, 0.04, WINDOW, 0, 3, 4]],
  boxes: [
    ['C', 2.4, 6.9, 7.4, 19.6, 0, 0.9, WHITE], ['C', 9, 13.8, 13.5, 14.8, 0, 1.2, WHITE], ['C', 9, 13.8, 16.6, 17.7, 0, 1.2, WHITE], ['C', 11.9, 13.87, 3.6, 4.1, 0, 0.9, WHITE], ['C', 0, 11.8, 0, 0.85, 0, 0.3, 0xdad8d2],
    ['K', 2.6, 7.9, -0.8, 3.7, 0, 1.2, 0xc9c0b0], ['K', 2.4, 8.3, 3.7, 3.88, 0, 1.5, 0xb9b3a8], ['K', 8.2, 16.5, -0.8, 1.2, 0, 0.35, 0xd6d3cb], ['K', 8.2, 16.5, 3.6, 3.75, 0, 1.1, 0xcfc8ba],
    ['K', 0.4, 16.4, 10.45, 10.7, 0, 1.2, WHITE], ['K', 0.4, 16.4, 10.7, 11.5, 1.1, 1.2, WHITE], ['K', 0.4, 16.4, 13.55, 13.8, 0, 1.2, WHITE], ['K', 0.4, 16.4, 13.8, 14.6, 1.1, 1.2, WHITE],
    ['O', 0, 5.3, 2.4, 2.68, 1.38, 1.42, NAVY], ['O', 5.5, 10.8, 2.4, 2.68, 1.38, 1.42, NAVY], ...[2.6, 8.1].map((u) => ['O', u, u + 0.1, -0.2, 3.6, -0.05, 0.05, 0x9aa3a6]), ...[0.2, 2, 3.8, 5.6, 7.4, 9.2, 11].map((u) => ['C', u, u + 0.08, -0.2, 1.55, 3, 3.08, BLACK]),
    ...[5, 5.9, 6.8].map((y) => ['C', 11.1, 11.9, y, y + 0.65, 0, 0.35, 0xd9d9d5]), ['C', 4.2, 5, 4.6, 5.25, 0, 0.35, 0xd9d9d5],
  ],
  hedges: [['C', 0.3, 5, 0.6, 1.3]],
  rails: [['C', 0.2, 11, 0.15, 1.3, 3.04, 'glass', 0x5d6a70], ['C', 12.1, 13.8, 0, 1.2, 1.3, 'bars', 0xe4e4e0]],
  cloths: [['O', 0, 5.3, 3.7, 1.4, 1, NAVY], ['O', 5.5, 10.8, 3.7, 1.4, 1, NAVY], ['Q', 0, 5.3, 3.7, 1.4, 0.8, NAVY], ['Q', 5.5, 10.8, 3.7, 1.4, 0.8, NAVY]],
  boards: [
    ['C', 0.6, 1.9, 4.7, 10.2, 0.05, 'strip'], ['C', 7.2, 8.7, 5, 18.8, 0.05, 'strip'], ['C', 11.95, 13.6, 7.6, 12, 0.05, 'glass'], ['C', 8.9, 10.9, 4.7, 6.6, 0.05, 'glass'], ['K', 8.6, 13.3, 4.5, 10.3, 0.05, 'glass'], ['K', 13.6, 16.3, 4.5, 10.3, 0.05, 'strip'], ['Y', 0.5, 2.7, 4.7, 10, 0.05, 'strip'],
    ['K', 2.8, 7.7, 0, 3.3, 1.24, 'shutter'], ['C', 9.4, 13.4, 16.9, 17.4, 1.24, 'fashion'],
  ],
  pictures: { strip: [120, 420, blue(2, 7)], glass: [320, 360, blue(5, 5)], shutter: [490, 330, shutter], fashion: plate(320, 40, '#e4e3df', [['FASHION SCHOOL', 0.54, 'plain', 27, '#30384c']]) },
  glows: [['C', 3, 1.7, 2.4, 2.6, 2, 1.2], ['C', 8.5, 1.7, 2.4, 2.6, 2, 1.2]],
  street: [['mulberry', 'C', 2.6, 2, 1.4], ['mulberry', 'C', 8.9, 2.1, 1.5], ['bush', 'C', 11.9, 1.7, 0.9], ['bush', 'K', 9, 1.1, 0.8], ['orange', 'K', 14.4, 1.4, 1], ...[1, 3.5, 6, 8.5, 11].map((u) => ['bollard', 'C', u, 3.4])],
};

const CREAM = 0xded5bb, PINK = 0xc98f85, floors = [0, 1, 2, 3, 4].map((k) => 3.3 + 3.1 * k);
const pink = {
  name: 'ikarieon-persefonis pink', at: AT, seed: 28152, levels: 6, gf: 3.3, fh: 3.1, back: 0, first: 1, paint: 0xe2d6b0, slab: [0.2, CREAM],
  ring: [[-23.7, -0.9, 2], [-29.2, -3.1, 2], [-31, -1.6, 2], [-36.3, -5.1, 0], [-33, -11.8, 1], [-22.6, -6.8, 0]],
  frames: { D: { wall: 4 } }, storeys: { 4: [[11.56, 'blind']] }, plain: [['D', 0, null, -0.8, 3.3, 0, 0xb39c70]],
  panes: floors.flatMap((y) => [['D', 2.8, 4.5, y + 0.05, y + 2.3, 0.04, WINDOW, 0, 1, 1], ['D', 8.6, 10.4, y + 0.05, y + 2.3, 0.04, WINDOW, 0, 1, 2]]),
  boxes: [
    ...floors.flatMap((y) => [['D', 0.1, 11.5, y - 0.2, y, 0, 1.4, CREAM], ['D', 0.1, 11.5, y - 0.2, y + 0.5, 1.4, 1.5, CREAM], ['D', 0.1, 11.5, y + 0.78, y + 1.1, 1.3, 1.56, PINK], ...[0.1, 3.8, 7.5, 11.2].map((u) => ['D', u, u + 0.3, y + 0.5, y + 0.78, 1.38, 1.5, PINK]), ['D', 5, 8.1, y, y + 2.7, 0, 0.06, 0xc9b79a]]),
    ...[0, 4.6, 7.9, 11.1].map((u) => ['D', u, u + 0.45, -0.8, 3.1, 0, 0.3, 0xc0ab80]), ['D', 0, 11.55, 2.85, 3.1, 0, 0.32, 0xb39c70],
  ],
  boards: [['D', 0.45, 4.6, 0, 2.85, 0.06, 'cars'], ['D', 5.05, 7.9, 0, 2.85, 0.06, 'cars'], ['D', 8.35, 11.1, 0, 2.85, 0.06, 'cars']],
  pictures: { cars: [330, 270, carport] },
  street: [['bush', 'D', 4.8, 0.8, 0.5], ['bush', 'D', 8.1, 0.8, 0.5]],
};

const PALE = 0xf6f5f1, up = [0, 1, 2, 3, 4].map((k) => 5.6 + 3.1 * k);
const tower = {
  name: 'ikarieon-persefonis tower', at: AT, seed: 28154, levels: 6, gf: 5.6, fh: 3.1, back: 0, first: 1, paint: PALE, slab: [0.25, PALE],
  ring: [[21.1, 13.2, 1], [28.2, 16.6, 0], [23.3, 32.8, 2], [17, 30.7, 2]],
  frames: { F: { wall: 0 }, S: { wall: 3 } }, storeys: { 0: [[7.87, 'blind']], 3: [[17.98, 'blind']] },
  plain: [['F', 0, null, -0.8, 5.6, 0, 0xd9d7d2], ['S', 0, null, -0.8, 5.6, 0, PALE]],
  panes: [['F', 0.3, 5.8, 0.1, 3.4, 0.05, SHOP, CAFE, 3], ['F', 6.3, 7.4, 0, 2.5, 0.05, DOOR], ['F', 6.3, 7.4, 3, 5, 0.05, SHOP], ...up.map((y) => ['F', 4.6, 6.8, y + 0.1, y + 2.4, 0.04, WINDOW, 0, 1, 2])],
  boxes: [
    ['F', 0.4, 2.4, 5.6, 21.1, 0, 0.3, 0xb5805f], ['F', 3.1, 3.6, 5.6, 21.1, 0, 0.3, PALE], ['F', 1.2, 7.8, 5.45, 5.7, 0, 1.2, PALE], ...up.slice(1, 4).flatMap((y) => [['F', 3.6, 7.8, y - 0.15, y + 0.1, 0, 1, PALE], ['F', 3.6, 7.8, y + 0.1, y + 0.9, 0.9, 1, PALE]]),
    ['F', 0.6, 7.8, up[4] - 0.2, up[4] + 0.1, 0, 1.4, PALE], ['F', 6.1, 7.8, 2.6, 2.75, 0, 0.8, PALE], ['S', 5, 14, 21.1, 23.4, -4, -0.2, PALE], ...up.map((y) => ['S', 17.9, 19.2, y - 0.15, y + 0.75, -5, -0.3, 0xe6dfcb]),
    ['F', 0, 6, 2.9, 3.3, 2.7, 2.75, BLACK],
  ],
  rails: [['F', 1.2, 7.8, 5.7, 1, 1.15, 'bars', 0x6d6f70], ['F', 0.6, 7.8, up[4] + 0.1, 1, 1.35, 'bars', 0xb9bcbd], ['F', 0.1, 5.9, 0.1, 1.2, 2.7, 'glass', 0x59646a]],
  cloths: [['F', 0, 6, 4.4, 2.75, 1.1, BLACK]],
  boards: [['F', 2.45, 3.05, 5.8, 20.6, 0.05, 'slit'], ['F', 0.02, 0.3, 1.2, 1.5, 0.06, 'disc']],
  pictures: { slit: [40, 420, blue(1, 10)], disc: plate(40, 40, '#d2562c', [['67', 0.54, 'plain', 24, '#2a2a2c']]) },
  glows: [['F', 3, 1.5, 2.6, 2.6, 2.2, 1.2]],
};

const PARK = 0x918b81;
const park = {
  name: 'ikarieon-persefonis mural', at: AT, seed: 21900, levels: 1, gf: 3.4, fh: 3, back: 0, first: 1, paint: PARK, slab: [0.12, 0x77736c],
  ring: [[14, -29.9, 2], [15.3, -30, 2], [16.7, -29.8, 2], [22.8, -24.8, 2], [23.3, -23, 2], [23.4, -21.6, 2], [23.1, -19.8, 2], [22.6, -18.3, 2], [21.8, -17.1, 1], [17, -13.9, 2], [15.5, -13.7, 2], [13.6, -13.9, 1], [8.8, -16.8, 2], [7.3, -23.9, 2], [8.9, -27, 2], [10.5, -28.5, 2]],
  frames: Object.fromEntries([...Array(16).keys()].map((k) => ['m' + k, { wall: k }])),
  storeys: { 8: [[5.77, 'blind']], 11: [[5.61, 'blind']] },
  plain: [...Array(16).keys()].map((k) => ['m' + k, 0, null, -0.8, 3.4, 0, PARK]),
  boards: [['m12', 0.1, 7.15, 0.5, 2.6, 0.05, 'mural'], ['m11', 0.05, 2.7, 0.4, 2.6, 0.05, 'mural2'], ['m11', 2.75, 5.55, 0.2, 2.9, 0.05, 'rosy']],
  pictures: { mural: [600, 180, mural], mural2: [220, 180, spray('#918b81', '#2b2a38', '#c6d233', 2, 31)], rosy: [240, 230, spray('#dcd9d2', '#c9517c', '#2f6b52', 3, 77)] },
  street: [['clear', 'm11', -0.9, 10.1, 1.5, 'tree'], ['clear', 'm12', -2.1, 7.6, 1.5, 'tree'], ['clear', 'm12', -0.6, 11.8, 1.5, 'tree'], ['clear', 'm12', 5, 1.5, 1.5, 'tree'],
    ['mulberry', 'm12', 4.6, 3, 1.1], ['bush', 'm12', 5.6, 2.2, 0.4], ['bush', 'm11', 5.4, 6, 1.3]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '9_25': { 28158: old, 11953: school, 28152: pink, 28154: tower, 21900: park } };
