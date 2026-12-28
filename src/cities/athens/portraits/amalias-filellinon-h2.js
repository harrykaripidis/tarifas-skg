// Λεωφόρος Αμαλίας with Ξενοφώντος: the Hotel Amalia and the neoclassical house across. Measured on Mapillary 786866948956973, 681578613132049, 977531092955352, 1320364785121988, 499954415073975, 413355807459942, 676783557019244 and 2538557869613688 (April 2022). See src/world/portrait.js for what the numbers are.
// The hotel's wall on the avenue stands 1 m behind the line of the map: the grid of the loggias comes back out to that line, so that they are really deep.
import { BIG, OFFICE, ground, says } from './draw.js';

const AT = [23, 161];
const WHITE = 0xf6f4ef, SIDE = 0xf0ede6, NAVY = '#2b3350';
const FH = 3.07, GF = 4.3, TOP = GF + 6 * FH, ROOF = 25.85, L = 22.9, D = 28.78;
const six = [0, 1, 2, 3, 4, 5], floor = (k) => GF + FH * (k + 1);

const letters = (g, w, h) => {
  ground(g, w, h, '#f0ede6');
  [...'HOTEL AMALIA'].forEach((c, k) => c !== ' ' && says(g, c, w / 2, ((k + 0.5) * h) / 12, w * 0.9, 'slab', h * 0.062, NAVY));
};
const name = (g, w, h) => { ground(g, w, h, '#f6f4ef'), says(g, 'HOTEL AMALIA', w / 2, h * 0.54, w * 0.96, 'slab', h * 0.8, NAVY); };
const greek = (g, w, h) => {
  for (let k = 0; k < 9; k++) (g.fillStyle = k % 2 ? '#e8ebf0' : '#2c56a0'), g.fillRect((k * w) / 9, 0, w / 9 + 1, h);
  (g.fillStyle = '#2c56a0'), g.fillRect(0, 0, (w * 5) / 9, h * 0.36), (g.fillStyle = '#e8ebf0'), g.fillRect((w * 2) / 9, 0, w / 9, h * 0.36), g.fillRect(0, h * 0.145, (w * 5) / 9, h * 0.07);
};
const europe = (g, w, h) => {
  ground(g, w, h, '#27408f'), (g.fillStyle = '#e8c53a');
  for (let k = 0; k < 12; k++) g.beginPath(), g.arc(w / 2 + w * 0.3 * Math.sin(k * 0.5236), h / 2 + w * 0.3 * Math.cos(k * 0.5236), w * 0.045, 0, 7), g.fill();
};
const flags = (front, u, y, o) => [[u, 'europe'], [u + 2, 'greek']].map(([a, n]) => [front, a, a + 0.75, y + 0.5, y + 2, o, n]);
const poles = (front, u, y, o) => [u, u + 2].map((a) => [front, a - 0.06, a, y - 0.3, y + 2.2, o - 0.05, o + 0.01, 0xd8d8d4]);

const hotel = {
  name: 'amalias-filellinon-h2 hotel', at: AT, seed: 30897, levels: 7, gf: GF, fh: FH, back: 0, first: 9, sun: false, paint: SIDE, slab: [0.2, WHITE],
  ring: [[-25.6, -3.4, 1], [2.81, 1.24, 1], [-0.89, 23.84, 0], [-13.3, 21.9, 2], [-12.6, 17.7, 2], [-28.6, 15.1, 0]],
  frames: {
    W: { wall: 0 }, F: { wall: 1 },
    LO: { wall: 1, from: [0, -3], to: [L - 3, -3] }, X: { wall: 0, from: [3, -3], to: [D, -3] },
    south: { wall: 1, from: [0, 0], to: [0, -3] }, west: { wall: 0, from: [D, -3], to: [D, 0] },
  },
  storeys: { 0: [[D, 'blind']], 1: [[L, 'blind', { tint: 0xcfc8ba }]] },
  plain: [['LO', 0, null, -0.8, GF, 0, WHITE], ['X', 0, null, -0.8, GF, 0, 0xcdbf9f], ['south', 0, null, -0.8, GF, 0, WHITE], ['west', 0, null, -0.8, GF, 0, SIDE]],
  panes: [
    ['LO', 10.8, L - 3.05, 0.1, 3.2, 0.05, BIG, OFFICE, 7], ['LO', 8.4, 10.1, 0, 2.6, 0.05, BIG, OFFICE, 2],
    ['X', 0.05, 2.6, 0.7, 3.1, 0.05, BIG, OFFICE, 2], ...[3.4, 9.2, 15, 20.8].map((u) => ['X', u, u + 4.8, 0.7, 3.1, 0.05, BIG, OFFICE, 3]),
    ['F', 0.3, L - 0.05, GF + 0.15, 7.15, 0.05, BIG, OFFICE, 14, 1],
    ...six.map((k) => ['F', 0.1, L - 0.1, floor(k) + 0.1, floor(k) + 2.55, k === 5 ? 0.06 : 0.04, BIG, OFFICE, 12, k + 2]),
    ['W', 0.05, 1.3, GF + 0.15, 7.15, 0.05, BIG, OFFICE, 1, 1], ...[0, 1, 2, 3, 4, 5, 6, 7, 8].map((k) => ['W', 2 + 2.95 * k, 4.3 + 2.95 * k, GF + 0.15, 7, 0.05, BIG, OFFICE, 2, 1]),
    ...six.slice(0, 5).flatMap((k) => [['W', 6.1, 7.2, floor(k) + 0.8, floor(k) + 2.5, 0.05, BIG, OFFICE, 1, k + 2], ...[0, 1, 2, 3, 4, 5, 6].map((j) => ['W', 7.9 + 2.95 * j, 10.2 + 2.95 * j, floor(k) + 0.8, floor(k) + 2.5, 0.05, BIG, OFFICE, 2, k + 2])]),
  ],
  boxes: [
    // the slab on the avenue is one storey higher than the house behind it
    ['F', 0, L, TOP, ROOF, -6.5, 0, SIDE],
    ...six.map((k) => ['F', 0, L, floor(k) - 0.25, floor(k) + 0.12, 0, 1, WHITE]), ['F', 0, L, ROOF - 0.35, ROOF, 0, 1, WHITE],
    ...[0, 1, 2, 3, 4, 5].map((k) => ['F', k * 3.79, k * 3.79 + 0.2, floor(0), ROOF - 0.35, 0, 0.97, WHITE]), ['F', L - 0.22, L, floor(0) - 0.25, ROOF, 0, 1, SIDE],
    ['F', 1.8, L, 3.3, GF, -0.2, 2.2, WHITE], ['F', 1.8, L + 1.2, GF, 5.2, 2.03, 2.21, WHITE], ['F', 1.8, 1.98, GF, 5.2, 0, 2.03, WHITE],
    ['F', 0, 1.8, 3.3, GF, -0.2, 0.1, WHITE],
    ['W', -2.2, D, 3.3, GF, 0, 1.2, SIDE], ['F', 1.8, L + 1.2, 5.2, 5.27, 2.06, 2.16, 0xb9bcbb],
    ...[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((k) => ['W', 2.9 * k - 1, 2.9 * k + 0.05, -0.8, 3.3, -1.05, 0, 0xe9e4da]),
    ...[7.3, 10.2].map((u) => ['LO', u, u + 0.55, -0.8, 3.3, 0, 0.6, WHITE]),
    ...[5.2, 7.9, 10.9].map((u) => ['LO', u - 0.25, u + 0.25, -0.1, 0.65, 0.8, 1.3, 0x2a2826]),
    ...poles('F', 7.4, 5.2, 2.35),
    ['F', 17.7, 18.6, -0.1, 0.3, 5.1, 6, 0x9c3a35], ['F', 17.85, 18.45, 0.3, 1.5, 5.25, 5.85, 0x2c5a44], ['F', 17.8, 18.5, 1.5, 1.65, 5.2, 5.9, 0x9c3a35],
  ],
  floors: [['F', [[0, 0], [L, 0], [L, -3], [0, -3]], 3.32, false, 0xebe7de], ['W', [[3, 0], [D, 0], [D, -3], [3, -3]], 3.32, false, 0xdcd6ca]],
  rails: [
    ...six.map((k) => ['F', 0.2, L - 0.22, floor(k) + 0.12, 0.95, 0.9, 'glass', 0xc4dde2]), ['W', -2.15, D, GF, 0.95, 1.13, 'glass', 0xdfeee6],
    ['F', 0.1, L, ROOF, 0.8, 0.8, 'glass', 0xa9c6cb], ['W', 6.6, D, TOP, 0.95, -0.2, 'glass', 0xa3c7c0],
    ['W', 6, 7, -0.1, 0.9, 1.1, 'bars', 0x35506b], ['W', 13, 14, -0.1, 0.9, 1.1, 'bars', 0x35506b],
  ],
  hedges: [['LO', 4.95, 5.45, 0.65, 1.05], ['LO', 7.65, 8.15, 0.65, 1.05], ['LO', 10.65, 11.15, 0.65, 1.05]],
  boards: [['W', -0.75, 0.15, 11.4, 24.2, 0.08, 'letters'], ['F', 0.3, 4, 7.12, 7.47, 1.07, 'name'], ...flags('F', 7.4, 5.2, 2.36)],
  pictures: { letters: [90, 1280, letters], name: [370, 37, name], greek: [70, 140, greek], europe: [70, 140, europe] },
  street: [['clear', 'F', 15, 5.6, 2], ['thicket', 'F', 16.2, 5.6, 0.25], ['thicket', 'F', 15, 5.6, 0.25], ['thicket', 'F', 13.8, 5.6, 0.25], ['bollard', 'F', 20, 4.2], ['bollard', 'F', 21.8, 4.2]],
  glows: [['LO', 15, 1.4, 4, 3, 2.2, 1.2]],
};

const PEACH = 0xeecba6, CREAM = 0xe6ddcb, STONE = 0xb5b0a8, IRON = 0x35322f;
const shutter = (g, w, h) => {
  ground(g, w, h, '#e4ddcf'), (g.fillStyle = '#c9c1b2'), g.fillRect(w * 0.09, h * 0.06, w * 0.82, h * 0.9), (g.fillStyle = '#8d8a84'), g.fillRect(w * 0.13, h * 0.08, w * 0.74, h * 0.86);
  for (let k = 0; k < 4; k++) {
    const x = w * (0.15 + 0.178 * k), a = w * 0.165; (g.fillStyle = '#cfcfc9'), g.fillRect(x, h * 0.09, a, h * 0.84);
    (g.fillStyle = '#8f918d'); for (const [y0, y1] of [[0.24, 0.55], [0.6, 0.89]]) for (let y = h * y0; y < h * y1; y += 5) g.fillRect(x + a * 0.2, y, a * 0.6, 2.4);
  }
};
const mesh = (g, w, h) => {
  ground(g, w, h, '#22211f'), (g.strokeStyle = '#4a4743'), (g.lineWidth = 1), g.beginPath();
  for (let x = -h; x < w; x += 6) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h); g.stroke();
};
const meander = (g, w, h) => {
  ground(g, w, h, '#e0cfb8'), (g.strokeStyle = '#8f8270'), (g.lineWidth = h * 0.09), g.beginPath(); const n = Math.round(w / h), a = w / n;
  for (let k = 0; k < n; k++) { const x = k * a, p = (i, j) => [x + a * i, h * j]; g.moveTo(...p(0, 0.85)), g.lineTo(...p(0, 0.15)), g.lineTo(...p(0.8, 0.15)), g.lineTo(...p(0.8, 0.65)), g.lineTo(...p(0.4, 0.65)), g.lineTo(...p(0.4, 0.42)), g.moveTo(...p(0, 0.85)), g.lineTo(...p(1, 0.85)); } g.stroke();
};
const door = (g, w, h) => {
  ground(g, w, h, '#6d3f1c'), (g.fillStyle = '#1d1b1a'), g.fillRect(w * 0.06, h * 0.02, w * 0.88, h * 0.23), (g.strokeStyle = '#5a5651'), (g.lineWidth = 2);
  for (let k = 0; k < 6; k++) g.beginPath(), g.arc(w * (0.14 + 0.145 * k), h * 0.135, w * 0.07, 0, 7), g.stroke(), g.beginPath(), g.moveTo(w * (0.14 + 0.145 * k), h * 0.02), g.lineTo(w * (0.14 + 0.145 * k), h * 0.25), g.stroke();
  (g.fillStyle = '#8c5426'), g.fillRect(0, h * 0.25, w, h * 0.06);
  for (const x of [0.06, 0.52]) { (g.fillStyle = '#9a5f2a'), g.fillRect(w * x, h * 0.33, w * 0.42, h * 0.65); for (const [y, a] of [[0.36, 0.1], [0.49, 0.24], [0.76, 0.19]]) (g.strokeStyle = '#5b3314'), (g.lineWidth = 4), g.strokeRect(w * (x + 0.06), h * y, w * 0.3, h * a), (g.fillStyle = '#ad7136'), g.fillRect(w * (x + 0.11), h * (y + 0.02), w * 0.2, h * (a - 0.04)); }
  (g.fillStyle = '#c9a04a'), g.fillRect(w * 0.53, h * 0.68, w * 0.03, h * 0.05);
};
const plaque = (text) => (g, w, h) => { ground(g, w, h, '#2f62a8'), (g.strokeStyle = '#e8ebf0'), (g.lineWidth = 2), g.strokeRect(3, 3, w - 6, h - 6), says(g, text, w / 2, h * 0.53, w * 0.86, 'plain', h * 0.34, '#f0f2f5'); };

const E = 20.71, S = 28.92;
const east = [2.1, 6.5, 12.4, 16.8], north = [0, 1, 2, 3, 4, 5, 6].map((k) => 1.9 + 4.05 * k);
/** Closed shutters in a frame with a cornice over it. */
const windows = (front, us, y0, y1, half) => ({
  boards: us.map((u) => [front, u - half, u + half, y0, y1, 0.08, 'shutter']),
  boxes: us.flatMap((u) => [[front, u - half - 0.12, u + half + 0.12, y1, y1 + 0.22, 0, 0.24, CREAM], [front, u - half - 0.1, u + half + 0.1, y0 - 0.16, y0, 0, 0.2, CREAM]]),
});
const sets = [
  windows('E', east, 2.95, 5.1, 0.72), windows('E', [2.1, 6.5, 9.6, 12.4, 16.8], 7.5, 10.4, 0.75), windows('E', [2.1, 6.5, 9.6, 12.4, 16.8], 13.1, 15.4, 0.65),
  windows('S', north, 2.95, 5.1, 0.78), windows('S', north, 7.5, 10.4, 0.78), windows('S', north, 13.1, 15.4, 0.62),
];
const bands = [['E', E], ['S', S]].flatMap(([f, w]) => [
  [f, 0, w, 2.25, 2.42, 0, 0.12, CREAM], [f, 0, w, 6.12, 6.42, 0, 0.3, CREAM], [f, 0, w, 11.75, 12.2, 0, 0.35, CREAM], [f, 0, w, 16.3, 17, 0, 0.6, CREAM], [f, 0, w, 17, 17.2, 0, 0.7, 0x8f4436],
  ...[2.6, 3.1, 3.6, 4.1, 4.6, 5.1].map((y) => [f, 0, w, y, y + 0.04, 0, 0.02, 0xb98f6c]),
  ...[2.5, 3.2, 4.2, 5.05].flatMap((y) => [[f, 0, 0.7, y, y + 0.45, 0, 0.05, PEACH], [f, w - 0.7, w, y, y + 0.45, 0, 0.05, PEACH]]),
]);
const house = {
  name: 'amalias-filellinon-h2 neoclassical', at: AT, seed: 18019, levels: 3, gf: 6.2, fh: 5.4, back: 0, first: 9, sun: false, paint: PEACH, slab: [0.2, CREAM],
  ring: [[-21.7, -21.9, 2], [-18.2, -21.3, 2], [-17.1, -27.5, 2], [-12.8, -26.8, 2], [-11.9, -31.9, 0], [8.8, -28.3, 1], [5.2, -7.9, 1], [-23.3, -12.8, 2]],
  frames: { E: { wall: 5 }, S: { wall: 6 }, R: { wall: 7 } },
  storeys: { 0: [[3.5, 'blind']], 1: [[6.2, 'blind']], 2: [[4.3, 'blind']], 3: [[5.1, 'blind']], 5: [[E, 'blind']], 6: [[S, 'blind']], 7: [[9.24, 'blind']] },
  plain: [['E', 0, null, -0.8, 2.25, 0, 0xd9d3c8], ['E', 0, null, 2.25, 6.2, 0, PEACH], ['S', 0, null, -0.8, 2.25, 0, STONE], ['S', 0, null, 2.25, 6.2, 0, PEACH], ['R', 0, null, -0.8, 6.2, 0, PEACH]],
  boxes: [
    ...sets.flatMap((s) => s.boxes), ...bands,
    ['E', 8.05, 8.65, -0.8, 5, 0, 0.35, CREAM], ['E', 10.45, 11.05, -0.8, 5, 0, 0.35, CREAM], ['E', 7.95, 11.15, 4.75, 5.15, 0, 0.45, CREAM], ['E', 8.65, 10.45, -0.3, 0.3, 0, 0.6, 0xd8d3c8],
    ['E', 7.1, 12.1, 5.45, 5.53, 0, 1.7, IRON], ['E', 7.3, 7.38, 4.2, 5.45, 0, 0.5, IRON], ['E', 11.8, 11.88, 4.2, 5.45, 0, 0.5, IRON],
    ['E', 8.3, 10.9, 7, 7.18, 0, 1, CREAM], ['E', 1, 3.2, 12.55, 12.75, 0, 1, CREAM], ['E', 15.7, 17.9, 12.55, 12.75, 0, 1, CREAM],
    ...[4.35, 14.6].map((u) => ['E', u - 0.3, u + 0.3, 6.42, 16.3, 0, 0.12, CREAM]),
    ...poles('E', 8.7, 8, 1.15),
    ['E', 3.2, 5.4, 0, 2.2, 0.35, 1.6, 0x9a9c98], ['E', 3.4, 5.2, 1, 1.8, 1.6, 1.63, 0x3a4144],
    ...[6.6, 8.6].flatMap((u) => [['E', u - 0.65, u + 0.65, -0.1, 1.15, 3.35, 4.05, 0x2c5a44], ['E', u - 0.7, u + 0.7, 1.15, 1.27, 3.3, 4.1, 0xa2554a]]),
    ['E', 0.4, 1.9, -0.1, 1.2, 0.2, 0.75, 0x2c5a44],
  ],
  rails: [
    ['E', 7.1, 12.1, 4.98, 0.5, 1.7, 'ornate', IRON], ['E', 8.35, 10.85, 7.18, 0.95, 0.93, 'ornate', IRON],
    ['E', 1.05, 3.15, 12.75, 0.95, 0.93, 'ornate', IRON], ['E', 15.75, 17.85, 12.75, 0.95, 0.93, 'ornate', IRON],
  ],
  boards: [
    ...sets.flatMap((s) => s.boards), ['E', 8.67, 10.43, 0.3, 4.7, 0.06, 'door'],
    ...[6.5, 12.4, 16.8].map((u) => ['E', u - 0.65, u + 0.65, 0.7, 1.5, 0.05, 'mesh']), ...north.map((u, k) => ['S', u - 0.7, u + 0.7, k < 3 ? 0.2 : 0.95, 1.9, 0.05, 'mesh']),
    ...[0, 1, 2, 3].map((k) => ['E', (E / 4) * k, (E / 4) * (k + 1), 5.55, 5.98, 0.05, 'meander']), ...[0, 1, 2, 3, 4, 5].map((k) => ['S', (S / 6) * k, (S / 6) * (k + 1), 5.55, 5.98, 0.05, 'meander']),
    ['E', 0.8, 1.35, 2.72, 3.05, 0.13, 'avenue'], ['S', 27.5, 28.1, 3.7, 4.05, 0.13, 'lane'], ...flags('E', 8.7, 8, 1.16),
  ],
  pictures: { shutter: [150, 250, shutter], mesh: [130, 80, mesh], meander: [516, 43, meander], door: [190, 475, door], avenue: [110, 66, plaque('ΛΕΩΦ. ΑΜΑΛΙΑΣ')], lane: [120, 70, plaque('ΞΕΝΟΦΩΝΤΟΣ')], greek: [70, 140, greek], europe: [70, 140, europe] },
  street: [['clear', 'E', 15.5, 3.4, 2.5], ['kiosk', 'E', 15.8, 3.5, 3.2], ['mulberry', 'E', 13.1, 2.8, 0.8], ['mulberry', 'E', 18.9, 2.8, 0.8]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '18_27': { 30897: hotel, 18019: house } };
