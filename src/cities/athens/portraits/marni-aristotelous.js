// Μάρνη with Αριστοτέλους. Measured on Mapillary 733353684439733, 594699702057561, 3248027495417435, 3284925318409104, 989494465270345, 304099541870768, 409855477645142 and 416533143646527 (April 2022),
// 779315717062977, 1217568598947797 and 6623102141061218 (June 2023), 941800383195348 (November 2021). See src/world/portrait.js for what the numbers are.
import { BIG, DOOR, OFFICE, SHOP, SMALL, ground, plate, says } from './draw.js';

const AT = [-627, -1355];
const roller = (col, dark, tag) => (g, w, h) => {
  ground(g, w, h, col), (g.fillStyle = dark); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2.5);
  if (tag) { (g.strokeStyle = tag), (g.lineWidth = h * 0.07), (g.lineJoin = 'round'), g.beginPath(); for (let k = 0; k < 9; k++) g.lineTo(w * (0.12 + 0.095 * k), h * (k % 2 ? 0.36 : 0.62)); g.stroke(); }
};
const louvres = (g, w, h) => { ground(g, w, h, '#dddcd6'); for (const x of [0.06, 0.54]) { (g.fillStyle = '#c3c2bc'), g.fillRect(w * x, h * 0.03, w * 0.4, h * 0.94), (g.fillStyle = '#8f908c'); for (let y = h * 0.05; y < h * 0.94; y += 6) g.fillRect(w * (x + 0.05), y, w * 0.3, 2.5); } };
const grid = (g, w, h) => { ground(g, w, h, '#25282a'), (g.fillStyle = '#80837f'); for (let x = 2; x < w; x += 9) g.fillRect(x, 0, 3, h); g.fillRect(0, h * 0.45, w, 3); };
const oak = (g, w, h) => {
  ground(g, w, h, '#6b4326'), (g.fillStyle = '#2b2a28'), g.fillRect(w * 0.08, h * 0.04, w * 0.38, h * 0.17), g.fillRect(w * 0.54, h * 0.04, w * 0.38, h * 0.17);
  for (const x of [0.08, 0.54]) for (const [y, a] of [[0.27, 0.36], [0.67, 0.27]]) (g.fillStyle = '#4e2f1a'), g.fillRect(w * x, h * y, w * 0.38, h * a), (g.fillStyle = '#7d5231'), g.fillRect(w * x + 5, h * y + 5, w * 0.38 - 10, h * a - 10);
  (g.fillStyle = '#3a2314'), g.fillRect(w * 0.49, h * 0.23, 3, h * 0.77);
};
const wrought = (g, w, h) => {
  ground(g, w, h, '#1b1f20'), (g.strokeStyle = '#6f7673'), (g.lineWidth = 3); for (const x of [0.02, 0.51]) g.strokeRect(w * x, 3, w * 0.47, h - 6);
  g.beginPath(), g.moveTo(0, h * 0.24), g.lineTo(w, h * 0.24), g.moveTo(0, h * 0.6), g.lineTo(w, h * 0.6), g.stroke(), (g.lineWidth = 2);
  for (const x of [0.14, 0.26, 0.38, 0.62, 0.74, 0.86]) for (const y of [0.33, 0.42, 0.51, 0.7, 0.8, 0.9]) g.beginPath(), g.arc(w * x, h * y, w * 0.05, 0, 5), g.stroke();
};
const sash = (g, w, h) => {
  ground(g, w, h, '#d5d4ce'); for (const x of [0.1, 0.53]) for (const [y, a] of [[0.04, 0.22], [0.3, 0.31], [0.64, 0.32]]) (g.fillStyle = '#3a454b'), g.fillRect(w * x, h * y, w * 0.37, h * a), (g.fillStyle = '#5d6c74'), g.fillRect(w * x, h * y, w * 0.13, h * a);
};
const blind = (g, w, h) => { ground(g, w, h, '#d3d0c7'), (g.fillStyle = '#b9b5aa'); for (let y = 5; y < h * 0.7; y += 6) g.fillRect(w * 0.05, y, w * 0.9, 2); (g.fillStyle = '#39434a'), g.fillRect(w * 0.06, h * 0.7, w * 0.42, h * 0.25), g.fillRect(w * 0.52, h * 0.7, w * 0.42, h * 0.25); };
const wares = (g, w, h) => { ground(g, w, h, '#1d2023'); for (let k = 0; k < 26; k++) (g.fillStyle = ['#b9a77e', '#8d8f8c', '#d8d5ca', '#7c3a33'][k % 4]), g.fillRect(((k * 37) % 97) / 100 * w, h * (0.5 + 0.2 * (k % 2)), w * 0.06, h * 0.22); (g.fillStyle = '#55595b'), g.fillRect(0, 0, w, 4), g.fillRect(0, h - 5, w, 5), g.fillRect(w / 2 - 2, 0, 4, h); };
const bars = (g, w, h) => { ground(g, w, h, '#24282a'), (g.fillStyle = '#4b5557'); for (let k = 0; k < 6; k++) g.fillRect((w * k) / 6 + 6, h * 0.08, w / 6 - 14, h * 0.5); (g.fillStyle = '#8b8a82'); for (let k = 0; k <= 6; k++) g.fillRect((w * k) / 6 - 2, 0, 4, h); for (const y of [0.05, 0.35, 0.62, 0.97]) g.fillRect(0, h * y, w, 3); };
const sym = (g, w, h) => { ground(g, w, h, '#ecebe6'), (g.fillStyle = '#c3222b'), g.beginPath(), g.arc(w * 0.26, h * 0.28, h * 0.17, 0, 7), g.fill(), says(g, 'SYM', w * 0.55, h * 0.29, w * 0.4, 'plain', h * 0.42, '#28357c', 800), (g.fillStyle = '#2f9a56'), g.fillRect(0, h * 0.58, w, h * 0.42), (g.fillStyle = '#e6eee6'), g.fillRect(w * 0.34, h * 0.63, w * 0.62, h * 0.32), (g.fillStyle = '#4d9a68'), g.fillRect(w * 0.42, h * 0.75, w * 0.46, h * 0.07); };
const scrawl = (g, w, h) => {
  ground(g, w, h, '#a9a398'); let n = 5; const r = () => (n = (n * 16807) % 2147483647) / 2147483647;
  for (let k = 0; k < 11; k++) { (g.strokeStyle = ['#2b2b30', '#7d4444', '#4a5672', '#3a3a3c'][k % 4]), (g.lineWidth = 1.5 + 2 * r()); let x = w * (0.1 + 0.4 * r()); const y = h * (0.06 + 0.085 * k); g.beginPath(), g.moveTo(x, y); for (let j = 0; j < 4; j++) { const t = x + w * (0.05 + 0.13 * r()); g.quadraticCurveTo(x + w * 0.2 * r(), y + h * 0.08 * (r() - 0.5), t, y + h * 0.05 * (r() - 0.5)), (x = t); } g.stroke(); }
};

const WHITE = 0xf7f6f3, SHADE = 0xcfcdc7, GROOVE = 0xa5a39d, IRON = 0x33353a, GF = 5.35;
const LINES = [1.45, 2.05, 2.65, 3.25, 3.85, 4.45];
const turn = ['R1', 'R2', 'R3'], tall = { M: 8.75, A: 17.7, S: 11.16 };
const bays = { M: [[1.4, 2.5], [3.4, 4.5, 1], [5.3, 6.45]], A: [[2.5, 3.6], [4.7, 5.8, 1], [6.9, 8], [11.5, 12.4], [13.95, 15.15, 1]], S: [[1.2, 2.1], [3.8, 4.7, 1], [6.1, 7], [8.8, 9.7]], R1: [[0.45, 1.4]], R2: [[0.4, 1.45, 1]], R3: [[0.45, 1.4]] };
const wood = { M: 1, A: 1 }, iron = [['M', 2.1, 5], ['A', 3.9, 7.6], ['A', 12.8, 16.3], ['S', 3.2, 5.3]];
const SHUT = new Set(['M0', 'M2', 'A0', 'A1', 'S2']);
const art = {
  name: 'marni-aristotelous art', at: AT, seed: 16342, levels: 4, gf: GF, fh: 4.05, back: 0, first: 9, worn: 0, paint: WHITE, slab: [0.2, SHADE],
  ring: [[18.3, 9.7, 2], [13.3, 14.1, 2], [10.3, 18.8, 2], [11.2, 20.5, 0], [9.2, 32.3, 1], [-1.6, 29.5, 1], [2.07, 12.18, 1], [2.66, 10.42, 1], [3.64, 8.85, 1], [4.94, 7.54, 1], [11.8, 2.1, 0]],
  frames: { S: { wall: 4 }, A: { wall: 5 }, R3: { wall: 6 }, R2: { wall: 7 }, R1: { wall: 8 }, M: { wall: 9 }, ...Object.fromEntries(iron.flatMap(([f, a, z], k) => [a, z].map((u, j) => [`b${k}${j}`, { wall: { M: 9, A: 5, S: 4 }[f], from: [u, j ? 0.9 : 0], to: [u, j ? 0 : 0.9] }]))) },
  storeys: { 4: [[11.16, 'blind']], 5: [[17.7, 'blind']], 6: [[1.86, 'blind']], 7: [[1.85, 'blind']], 8: [[1.85, 'blind']], 9: [[8.75, 'blind']] },
  plain: ['M', 'R1', 'R2', 'R3', 'A', 'S'].map((f) => [f, 0, null, -0.8, GF, 0, WHITE]),
  // WINDOW is a whole bay of wall round a small window: these tall ones are glass on the ground floor, where offices are lit, and pictures above.
  panes: Object.entries(bays).flatMap(([f, list]) => list.flatMap(([a, z, door]) => (door && (wood[f] || f === 'R2') ? [] : [[f, a + 0.08, z - 0.08, 2.3, 4.45, 0.09, BIG, OFFICE]]))),
  boxes: [
    ...Object.entries({ ...tall, R1: 1.85, R2: 1.85, R3: 1.86 }).flatMap(([f, w]) => [...LINES.map((y) => [f, 0, w, y, y + 0.06, 0, 0.02, GROOVE]), [f, 0, w, -0.8, 1.2, 0, 0.03, 0xd2d0ca], [f, 0, w, 13.05, 13.2, 0, 0.1, SHADE], [f, 0, w, 16.55, 16.68, 0, 0.1, SHADE]]),
    ...Object.entries(tall).flatMap(([f, w]) => [[f, 0, w, 5.1, 5.35, 0, 0.14, WHITE], [f, 0, w, 13.75, 14.05, 0, 0.45, WHITE], [f, 0, w, 14.05, 14.35, 0, 0.85, WHITE], [f, 0, w, 17.3, 17.55, 0, 0.18, WHITE]]),
    ...[['M', 6.75, 7.75], ['A', 0.7, 1.5], ['A', 8.5, 9.5], ['A', 10.3, 11.2], ['A', 16.5, 17.5]].flatMap(([f, a, z]) => [[f, a, z, 5.7, 12.7, 0, 0.1, WHITE], [f, a - 0.08, z + 0.08, 12.4, 12.75, 0, 0.17, WHITE], [f, a - 0.05, z + 0.05, 5.5, 6.5, 0, 0.15, WHITE]]),
    ...iron.flatMap(([f, a, z]) => [5.4, 9.6].flatMap((y) => [[f, a, z, y, y + 0.18, 0, 0.95, SHADE], ...[a + 0.2, z - 0.45].map((u) => [f, u, u + 0.25, y - 0.55, y, 0, 0.6, 0xb7aa94])])),
    ...turn.flatMap((f) => [4.9, 9.05].map((y) => [f, 0.8, 1.05, y, y + 0.55, 0, 0.6, 0xb7aa94])),
    ['M', 3.1, 3.38, -0.4, 4.85, 0, 0.12, WHITE], ['M', 4.55, 4.83, -0.4, 4.85, 0, 0.12, WHITE], ['A', 4.35, 4.65, -0.4, 4.85, 0, 0.12, WHITE], ['A', 5.9, 6.2, -0.4, 4.85, 0, 0.12, WHITE], ['A', 4.3, 6.2, -0.4, 0.45, 0, 0.7, 0xcfccc4], ['M', 3.2, 4.7, -0.4, 0.4, 0, 0.35, 0xcfccc4],
    ['M', 8.62, 8.74, 0.2, 13.6, 0, 0.12, 0xd6d4ce], ['A', 0.02, 0.14, 0.2, 13.6, 0, 0.12, 0xd6d4ce],
  ],
  rounds: [[5.4, 5.58, 0.95, SHADE, 2, 38], [9.6, 9.78, 0.95, SHADE, 2, 38], [13.76, 14.04, 0.45, WHITE, 0, 39.6], [14.05, 14.34, 0.85, WHITE, 0, 39.6], [17.31, 17.54, 0.18, WHITE, 0, 39.6]].map(([a, z, out, col, from, to]) => ['M', 8.75, -8.05, 8.05 + out, a, z, col, from, to]),
  rails: [
    ...[5.58, 9.78].flatMap((y) => [...iron.flatMap(([f, a, z], k) => [[f, a, z, y, 1, 0.9, 'ornate', IRON], [`b${k}0`, 0, 0.9, y, 1, 0, 'ornate', IRON], [`b${k}1`, 0, 0.9, y, 1, 0, 'ornate', IRON]]), ['R1', 0.25, 1.95, y, 1, 0.9, 'ornate', IRON], ['R2', -0.1, 1.95, y, 1, 0.9, 'ornate', IRON], ['R3', -0.1, 1.6, y, 1, 0.9, 'ornate', IRON]]),
    ['M', 0, 4.4, -0.05, 0.95, 4.2, 'bars', 0x2c2b2a],
  ],
  boards: [
    ...Object.entries(bays).flatMap(([f, list]) => list.flatMap(([a, z, door], k) => [
      ...(door && (wood[f] || f === 'R2') ? [] : [[f, a, z, 2.22, 4.53, 0.06, 'frame']]), ...(SHUT.has(f + k) ? [] : [[f, a, z, door ? 5.6 : 6.3, 8.5, 0.06, 'sash']]), [f, a, z, door ? 9.8 : 10.55, 12.35, 0.06, 'sash'], [f, a + 0.1, z - 0.1, 14.85, 16.05, 0.06, 'sash']])),
    ['M', 3.4, 4.53, 0.4, 4.6, 0.06, 'oak'], ['A', 4.67, 5.88, 0.45, 4.6, 0.06, 'oak'], ['R2', 0.35, 1.5, 0.2, 3.75, 0.06, 'wrought'], ['R2', 0.3, 1.55, 3.78, 4.7, 0.1, 'art', 0.25],
    ...[...SHUT].map((s) => { const [a, z] = bays[s[0]][s[1]]; return [s[0], a - 0.05, z + 0.05, 6.25, 8.5, 0.07, 'louvres']; }),
    ...[['M', 1.4], ['M', 5.4], ['A', 2.6], ['A', 7], ['A', 14.1], ['S', 1.2], ['S', 3.8], ['S', 6.1]].map(([f, u]) => [f, u, u + 1, 0.1, 1.05, 0.06, 'grid']),
    ['M', 8, 8.4, 2.9, 3.12, 0.05, 'brass'], ['A', 16.9, 17.4, 2.9, 3.15, 0.13, 'brass'], ['A', 16.9, 17.5, 2.4, 2.7, 0.05, 'street'], ['R1', 1.35, 1.82, 1.6, 2.05, 0.06, 'dark'],
  ],
  pictures: { sash: [90, 190, sash], frame: plate(16, 16, '#d5d4ce', []), oak: [130, 440, oak], wrought: [130, 380, wrought], louvres: [70, 150, louvres], grid: [70, 66, grid], brass: plate(50, 28, '#c9a13a', [['ΜΑΡΝΗ', 0.5, 'plain', 11, '#4a3a14']]), street: plate(70, 34, '#2563a8', [['ΑΡΙΣΤΟΤΕΛΟΥΣ', 0.5, 'plain', 10, '#eef2f6']]), dark: plate(56, 54, '#2e2c2c', [['Art', 0.5, 'brush', 24, '#b9b3aa']]), art: plate(150, 110, '#d29d1c', [['Art', 0.48, 'brush', 72, '#f3ead0']]) },
  glows: [['R2', 0.9, 1.2, 2.6, 1.6, 1.6, 0.9]],
  street: [['clear', 'A', 0.2, 1, 2.2, 'tree']],
};

const CONCRETE = 0xb0a89c, PIER = 0xa9a398, DARK = 0x55585a, TOP = 5.5;
const up = [0, 1, 2, 3, 4, 5, 6, 7];
const moto = {
  name: 'marni-aristotelous moto', at: AT, seed: 13143, levels: 9, gf: TOP, fh: 3.1, back: 0, first: 1, paint: CONCRETE, slab: [0.22, 0xa39b90], worn: 0.4, flats: { rail: 'bars', iron: 0x4a4a48, cloth: false },
  ring: [[-33.7, -6.4, 2], [-34.3, -7.8, 2], [-31.3, -10.1, 2], [-30, -8.4, 2], [-26.7, -11, 0], [-23.4, -12.7, 0], [-21, -23.7, 1], [-3.3, -21, 1], [-5.5, -9.9, 1], [-24, 5.6, 0]],
  frames: { N: { wall: 6 }, E: { wall: 7 }, W: { wall: 8 }, I: { wall: 8, from: [0, -4], to: [21.14, -4] }, J: { wall: 6, from: [5.49, -10.88], to: [5, 0] }, end: { wall: 8, from: [0.15, 0], to: [0.15, -4] } },
  storeys: { 6: [[4.8, 'blind'], [10.6, 'flats', { tint: 0xb8a690 }], [16.4, 'flats', { tint: 0xb8a690 }], [17.88, 'blind']], 7: [[2, 'flats', { tint: 0xb8a690 }], [4.6, 'blind'], [10.2, 'flats', { tint: 0xb8a690 }], [11.25, 'blind']], 8: [[0.3, 'blind'], [5.6, 'flats', { tint: 0xb8a690 }], [8.8, 'blind'], [14.4, 'flats', { tint: 0xb8a690 }], [17.4, 'blind'], [23.4, 'flats', { tint: 0xb8a690 }], [24.14, 'blind']] },
  plain: [['N', 5, null, -0.8, TOP, 0, DARK], ['I', 0, null, -0.8, TOP, 0, 0x7d756a], ['J', 0, null, -0.8, TOP, 0, 0x6a6a68], ['end', 0, null, -0.8, TOP, 0, PIER]],
  panes: [
    ['I', 9.4, 11.8, 0, 2.9, 0.05, DOOR], ['I', 5, 8.6, 0.3, 3.1, 0.05, BIG, OFFICE, 2], ['J', 0.6, 3.6, 0.4, 3.2, 0.05, SHOP, SMALL],
  ],
  boxes: [
    ...[5.2, 8.55, 11.75, 15.9].map((u) => ['N', u, u + 0.4, -0.8, TOP, 0, 0.14, 0x64676a]), ['N', 16.4, 17.85, -0.8, TOP, 0, 0.2, PIER],
    ['N', 1, 1.65, -0.8, TOP, -0.9, -0.1, PIER], ...[1.7, 5.1, 8.9].map((u) => ['E', u, u + 0.65, -0.8, TOP, -1.2, -0.1, PIER]), ...[0.3, 5.9, 11.6, 17.4, 21.8].map((u) => ['W', u, u + 0.6, -0.8, TOP, -1, -0.1, PIER]),
    ['N', 0, 5, 5.05, TOP, -0.3, 0, CONCRETE], ['E', 0, 11.25, 5.06, TOP, -0.3, 0, CONCRETE], ['W', 0, 24.14, 5.05, TOP, -0.3, 0, CONCRETE],
    ['N', 0, 17.88, 30.3, 30.6, 0, 0.5, 0xa39b90], ['E', 0, 11.25, 30.31, 30.59, 0, 0.5, 0xa39b90], ['W', 0, 24.14, 30.3, 30.6, 0, 0.5, 0xa39b90],
  ],
  rounds: [['N', 5, 0.05, 0.36, -0.4, TOP, 0xd9d8d2]],
  floors: [['W', [[0, 0], [24.14, 0], [21.14, -4], [0, -4]], TOP - 0.02, false, 0xb9b3a8], ['N', [[0, 0], [5, 0], [5.49, -10.88], [0.5, -11.31]], TOP - 0.02, false, 0xb9b3a8]],
  rails: [['J', 3.9, 6.6, 0, 1.5, 0.7, 'bars', 0xdcdcd6], ['W', 0.6, 9.2, -0.05, 0.9, 1.9, 'bars', 0x3a3a38]],
  boards: [
    ...up.flatMap((k) => [['N', 2.1], ['E', 2.6], ['W', 6.5], ['W', 15.2]].map(([f, u]) => [f, u, u + 1.4, TOP + 3.1 * k + 0.95, TOP + 3.1 * k + 2.4, 0.05, 'blind'])),
    ...[[5.65, 8.5], [9, 11.7], [12.2, 15.85]].flatMap(([a, z], k) => [['N', a, z, 0, 3.25, 0.06, 'steel'], ['N', a, z, 4.2, 5.35, 0.06, 'wares', 0.04], ['N', a, z, 3.3, 4.15, 0.1, ['sym', 'parts', 'honda'][k], 0.15]]),
    ['N', 4.72, 5.28, 4.2, 4.65, 0.44, 'benelli'], ['N', 4.72, 5.28, 1.8, 4.15, 0.44, 'brands'],
    ['J', 7, 10.4, 0, 3.25, 0.06, 'tagged'], ['J', 7, 10.4, 3.3, 4.2, 0.1, 'sym', 0.15], ['J', 7, 10.4, 4.25, 5.3, 0.06, 'wares', 0.04],
    ['I', 12.4, 18, 0, 3.4, 0.06, 'bars'], ['I', 12.6, 17.8, 3.5, 4.3, 0.1, 'flags', 0.12], ['I', 0.8, 4.6, 0, 3.2, 0.06, 'ochre'],
    ...[1.7, 5.1, 8.9].map((u) => ['E', u + 0.02, u + 0.63, 0.2, 2.4, -0.07, 'scrawl']), ['N', 1.02, 1.63, 0.2, 2.4, -0.07, 'scrawl'], ['W', 21.82, 22.38, 0.2, 2.4, -0.07, 'scrawl'], ['N', 1.02, 1.63, 3.5, 3.85, -0.06, 'marni'],
  ],
  pictures: {
    blind: [90, 94, blind], steel: [150, 170, roller('#8b8f91', '#696d70')], tagged: [240, 230, roller('#7f8385', '#606467', '#c9b428')], ochre: [190, 160, roller('#9a7c35', '#745c25')], wares: [260, 105, wares], bars: [420, 255, bars], scrawl: [70, 250, scrawl], sym: [290, 87, sym],
    parts: [290, 87, (g, w, h) => { ground(g, w, h, '#e4e2dc'), says(g, 'MOTO PLACE', w / 2, h * 0.26, w * 0.8, 'plain', h * 0.32, '#b8242c', 800), (g.fillStyle = '#8b8f91'), g.fillRect(0, h * 0.5, w, 3), says(g, 'ΑΝΤΑΛΛΑΚΤΙΚΑ', w / 2, h * 0.76, w * 0.9, 'plain', h * 0.36, '#b8242c'); }],
    honda: [340, 80, (g, w, h) => { ground(g, w, h, '#8f1f27'), (g.fillStyle = '#ecebe6'), g.fillRect(w * 0.48, 0, w * 0.52, h), says(g, 'HONDA', w * 0.74, h * 0.54, w * 0.44, 'plain', h * 0.55, '#c3222b', 800); }],
    benelli: plate(70, 56, '#e9e8e3', [['Benelli', 0.5, 'plain', 18, '#26282b']]), brands: plate(70, 290, '#e2e1dc', [['MODENAS', 0.2, 'plain', 14, '#8a2a55'], ['YAMAHA', 0.52, 'plain', 14, '#2b2d30'], ['SYM', 0.82, 'plain', 22, '#28357c']]),
    marni: plate(70, 40, '#2563a8', [['ΜΑΡΝΗ', 0.5, 'plain', 15, '#eef2f6']]),
    flags: [560, 86, (g, w, h) => { ground(g, w, h, '#d9d5c8'), (g.fillStyle = '#a8322f'), g.fillRect(0, 0, w * 0.1, h), g.fillRect(w * 0.9, 0, w * 0.1, h), says(g, 'ΣΗΜΑΙΟΣΤΟΛΙΣΤΙΚΗ', w / 2, h * 0.34, w * 0.74, 'plain', h * 0.42, '#3a3432'), says(g, 'ΣΗΜΑΙΕΣ', w / 2, h * 0.76, w * 0.4, 'plain', h * 0.28, '#3a3432'); }],
  },
  street: [['clear', 'N', 1.5, 9.1, 2, 'tree'], ['clear', 'N', 10, 9.4, 2, 'tree'], ['clear', 'W', 7.2, 2.6, 2, 'tree'], ['mulberry', 'N', 12.5, 3.3, 0.8], ['mulberry', 'N', 6.9, 2.9, 0.6], ['mulberry', 'W', 4.6, 1.4, 1], ['mulberry', 'W', 10.6, 1.4, 0.9], ['scooter', 'W', 15.4, 1, 0], ['scooter', 'W', 19.6, 1, 0], ['scooter', 'N', 13.9, 1.6, 90]],
};

const PEACH = 0xc98a58, PLUM = 0xa56c66, HIGH = 5.6, ROOF = 5.6 + 6 * 3.15;
const prints = {
  name: 'marni-aristotelous prints', at: AT, seed: 16340, levels: 7, gf: HIGH, fh: 3.15, back: 0, first: 1, paint: 0xd9b67e, slab: [0.24, 0xb98079], flats: { rail: 'bars', iron: 0x2f2d2c, cloth: false },
  ring: [[11.8, 2.1, 1], [22.3, -5.9, 0], [30.4, 3.2, 2], [22.3, 10.8, 2], [19.6, 11.5, 2], [18.3, 9.7, 0]],
  frames: { P: { wall: 0 }, B: { wall: 0, from: [0, -3.2], to: [13.2, -3.2] }, l: { wall: 0, from: [0.08, 0], to: [0.08, -3.2] }, r: { wall: 0, from: [12.92, -3.2], to: [13.1, 0] } },
  storeys: { 0: [[1, 'blind'], [6.6, 'flats', { tint: 0xdfbd80 }], [12.2, 'flats', { tint: 0xdfbd80 }], [13.2, 'blind']] },
  plain: [['B', 0, null, -0.8, HIGH, 0, 0x4d443d], ['l', 0, null, -0.8, HIGH, 0, 0xc9a06c], ['r', 0, null, -0.8, HIGH, 0, 0xc9a06c]],
  panes: [['B', 3.9, 6.4, 0.3, 3.1, 0.05, BIG, SMALL, 2], ['B', 6.7, 8.1, 0, 3.1, 0.05, DOOR], ['B', 8.4, 12.4, 0.3, 2.7, 0.05, BIG, OFFICE, 2], ['B', 3.9, 8.1, 3.6, 4.8, 0.05, BIG, SMALL, 3]],
  boxes: [
    ...[[0.35, 1.05], [3.05, 3.7], [9.1, 9.65], [11.9, 12.7]].map(([a, z]) => ['P', a, z, -0.8, HIGH, -0.6, 0, PEACH]), ['P', 0, 13.2, 5, HIGH, -0.35, 0, 0xcf9f66], ['P', -0.05, 13.2, HIGH, 5.84, 0, 1.3, 0xb98079],
    ...[[0, 0.95], [12.25, 13.2]].flatMap(([a, z]) => [['P', a, z, 5.84, ROOF + 0.9, 0, 0.8, PLUM], ...[1, 2, 3, 4, 5].map((k) => ['P', a - 0.01, z + 0.01, HIGH + 3.15 * k - 0.1, HIGH + 3.15 * k + 0.2, 0, 0.83, 0xd9cfc4])]),
    ['P', 0, 0.35, -0.8, HIGH, -0.3, 0, PLUM], ['P', 12.7, 13.2, -0.8, HIGH, -0.3, 0, PLUM], ...[1.2, 3.4, 5.1, 7.6, 9.8].map((u, k) => ['P', u, u + 1.9, ROOF, ROOF + 0.8 + 0.3 * (k % 3), 0.1, 0.8, k % 2 ? 0x4c6b3a : 0x5a7a45]),
    ['P', 3, 3.75, -0.4, 1.3, -0.62, 0.02, 0x4c4f4a],
  ],
  floors: [['P', [[0, 0], [13.2, 0], [13.2, -3.2], [0, -3.2]], HIGH - 0.02, false, 0x8f8578]],
  rails: [['P', 1.05, 3.05, 0, 1.5, -0.3, 'bars', 0x1f1f20], ['P', 3.7, 9.1, 0, 1.5, -0.3, 'bars', 0x1f1f20], ['P', 9.65, 11.9, 0, 1.5, -0.3, 'bars', 0x1f1f20], ['P', 4.85, 13.2, -0.05, 0.95, 4.2, 'bars', 0x2c2b2a]],
  boards: [['P', 3.08, 3.52, 1.6, 3.35, 0.06, 'red', 0.2], ['B', 3.9, 6.5, 3.15, 3.55, 0.1, 'copies', 0.15], ['B', 8.4, 12.4, 2.75, 3.4, 0.1, 'digital', 0.15], ['B', 8.4, 12.4, 3.45, 4.7, 0.08, 'samples', 0.1], ['P', 0.45, 0.88, 2.9, 3.35, 0.06, 'n25'], ['P', 9.15, 9.6, 2.7, 3.15, 0.06, 'n25'], ['l', 0.9, 2.1, 2.2, 3.6, 0.06, 'poster']],
  pictures: {
    red: [60, 236, (g, w, h) => { ground(g, w, h, '#b51f28'); [...'ΕΚΤΥΠΩΣΕΙΣ'].forEach((c, k) => says(g, c, w / 2, h * (0.08 + 0.093 * k), w * 0.7, 'plain', h * 0.085, '#f3eeea')); }],
    copies: plate(340, 52, '#dedbd3', [['ΔΑΚΤΥΛΟΓΡΑΦΗΣΕΙΣ & ΦΩΤΟΤΥΠΙΕΣ', 0.52, 'plain', 20, '#a3292d']]), digital: plate(440, 72, '#dedbd3', [['ΨΗΦΙΑΚΕΣ ΕΚΤΥΠΩΣΕΙΣ', 0.52, 'plain', 36, '#a3292d']]),
    samples: [300, 94, (g, w, h) => { ground(g, w, h, '#c9c7c0'); for (let k = 0; k < 14; k++) (g.fillStyle = ['#8c9aa0', '#b58d7c', '#9aa486', '#a9a5b4'][k % 4]), g.fillRect(w * (0.04 + 0.135 * (k % 7)), h * (k < 7 ? 0.14 : 0.56), w * 0.08, h * 0.28); }],
    n25: plate(56, 58, '#1f4488', [['ΜΑΡΝΗ', 0.27, 'plain', 13, '#eef2f6'], ['25', 0.66, 'plain', 26, '#eef2f6']]), poster: plate(100, 116, '#a5232b', []),
  },
  glows: [['B', 6, 1.2, 3, 3, 2.2, 0.8]],
  street: [['mulberry', 'P', 3, 3.6, 0.9]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '15_21': { 16342: art, 13143: moto, 16340: prints } };
