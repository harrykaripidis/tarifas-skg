// Αγίου Κωνσταντίνου with Ομόνοια, the corner of the bakery. Measured on Mapillary 1337059065136552, 1769455267054792 and 2005479290232855 (21 December 2025), 1414902456644041 and 845617931651758 (19 December 2025).
// The map gives the front on the square 6.6 m, about half of what it has: its three wide bays are kept, narrower, and the bay of the entrance at no. 21 is left out, since the next house of the map stands there.
import { BAKERY, BIG, OFFICE, ground, says } from './draw.js';

const AT = [-652, -959];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const STONE = 0xbcac92, BAND = 0xb3a895, MARBLE = 0xdedcd6, PALE = 0xd3cdbf, BLACK = 0x1e2020;

const letters = (g, w, h) => {
  ground(g, w, h, '#dedcd6'); const s = h * 0.86, y = h * 0.07;
  (g.fillStyle = '#c3262c'), g.fillRect(2, y, s, s), (g.strokeStyle = '#f3dedb'), (g.lineWidth = h * 0.06);
  g.beginPath(), g.arc(2 + s * 0.42, y + s * 0.52, s * 0.3, 0.5, 6), g.stroke(), g.beginPath(), g.arc(2 + s * 0.42, y + s * 0.52, s * 0.13, 0, 5), g.stroke();
  for (let k = 0; k < 4; k++) g.beginPath(), g.moveTo(s * 0.8, y + s * (0.2 + 0.19 * k)), g.lineTo(s * 0.98, y + s * (0.14 + 0.19 * k)), g.stroke();
  const mid = s + (w - s) / 2 + 3, wide = w - s - 14;
  says(g, 'ΑΤΤΙΚΑ ΑΡΤΟΠΟΙΕΙΑ', mid + 4, h * 0.6, wide, 'slab', h * 0.86, '#3b2a18', 700), says(g, 'ΑΤΤΙΚΑ ΑΡΤΟΠΟΙΕΙΑ', mid, h * 0.53, wide, 'slab', h * 0.86, '#a8701f', 700);
};
/** The mark of the optician: two round glasses, one cut, over the two words. */
const mark = (g, x, y, a, col) => {
  (g.fillStyle = col), g.beginPath(), g.arc(x - a * 0.13, y - a * 0.2, a * 0.11, 0, 7), g.fill(), g.beginPath(), g.arc(x + a * 0.13, y - a * 0.2, a * 0.11, 0, Math.PI), g.fill();
  says(g, 'OMONIA', x, y + a * 0.06, a * 0.8, 'plain', a * 0.17, col, 600), says(g, 'OPTICS', x, y + a * 0.24, a * 0.8, 'plain', a * 0.17, col, 600);
};
const posters = (what) => (g, w, h) => {
  const a = w / what.length; ground(g, w, h, '#8f938f');
  what.forEach(([back, kind], k) => {
    const x = k * a, m = x + a / 2; (g.fillStyle = back), g.fillRect(x + 2, 3, a - 4, h - 6);
    if (kind === 'glasses') { (g.strokeStyle = '#e9e2da'), (g.lineWidth = 5), (g.fillStyle = '#3c4478'); for (const d of [-0.2, 0.2]) g.beginPath(), g.ellipse(m + d * a, h * 0.46, a * 0.16, h * 0.17, 0, 0, 7), g.fill(), g.stroke(); g.beginPath(), g.moveTo(m - a * 0.42, h * 0.36), g.lineTo(m + a * 0.42, h * 0.36), g.stroke(); }
    else if (kind === 'frames') { (g.strokeStyle = '#c9c9c2'), (g.lineWidth = 4); for (const y of [0.35, 0.62]) g.beginPath(), g.moveTo(x + a * 0.2, h * y), g.lineTo(x + a * 0.8, h * (y + 0.03)), g.stroke(); }
    else if (kind === 'plain') { (g.fillStyle = 'rgba(255,255,255,.2)'), g.beginPath(), g.ellipse(m, h * 0.5, a * 0.3, h * 0.2, -0.3, 0, 7), g.fill(); }
    else mark(g, m, h * 0.52, h * 0.95, kind);
  });
};
const upright = (g, w, h) => { ground(g, w, h, '#24445c'); (g.fillStyle = '#8fa9b8'), g.fillRect(w / 2 - 2, 0, 4, h); [...'OMONIA'].forEach((c, k) => says(g, c, w * 0.24, h * (0.1 + 0.16 * k), w * 0.4, 'plain', h * 0.13, '#dfe9ee')), [...'OPTICS'].forEach((c, k) => says(g, c, w * 0.76, h * (0.1 + 0.16 * k), w * 0.4, 'plain', h * 0.13, '#dfe9ee')); };

/** Shutters down in a pale frame, with a low fretwork before them. leaves: how many side by side */
const shutters = (leaves) => (g, w, h) => {
  ground(g, w, h, '#d8d1c1'); const b = w / leaves;
  for (let k = 0; k < leaves; k++) {
    const x = k * b + w * 0.035, a = b - w * 0.07; (g.fillStyle = '#5d5a54'), g.fillRect(x, h * 0.04, a, h * 0.93);
    (g.fillStyle = 'rgba(30,28,26,.28)'); for (let y = h * 0.06; y < h * 0.8; y += 5) g.fillRect(x, y, a, 1.6);
    (g.fillStyle = 'rgba(20,18,16,.45)'), g.fillRect(x, h * 0.04, a, h * 0.05);
    (g.strokeStyle = '#d2c9b6'), (g.lineWidth = 3); g.strokeRect(x + 1, h * 0.82, a - 2, h * 0.14);
    for (let j = 0; j < 4; j++) { const p = x + (a * j) / 4, q = a / 4; g.beginPath(), g.moveTo(p, h * 0.95), g.lineTo(p + q / 2, h * 0.83), g.lineTo(p + q, h * 0.95), g.moveTo(p, h * 0.83), g.lineTo(p + q / 2, h * 0.95), g.lineTo(p + q, h * 0.83), g.stroke(); }
  }
};
function optics(g, w, h) {
  ground(g, w, h, '#b51f26'); (g.fillStyle = '#1b1c1e'), g.fillRect(0, 0, w, h * 0.34), mark(g, w / 2, h * 0.19, w * 0.8, '#eeeeea');
  says(g, 'FURLA', w / 2, h * 0.41, w * 0.5, 'plain', h * 0.055, '#f5e6e4'); const r = dice(9);
  (g.fillStyle = '#3a1719'), g.fillRect(w * 0.1, h * 0.48, w * 0.8, h * 0.48);
  for (let k = 0; k < 5; k++) { const y = h * (0.56 + 0.095 * k); (g.fillStyle = '#d9c9c4'), g.fillRect(w * 0.12, y, w * 0.76, 4); for (let j = 0; j < 6; j++) (g.fillStyle = ['#e9ded6', '#2a2425', '#a8565a', '#c5b7a5'][(r() * 4) | 0]), g.fillRect(w * (0.14 + 0.125 * j), y - h * 0.045, w * 0.085, h * 0.045); }
}
/** The counter seen through the glass: trays of bread over dark wood. */
function counter(g, w, h) {
  ground(g, w, h, '#2b1c14'); const r = dice(21);
  for (let row = 0; row < 3; row++) { (g.fillStyle = '#8a6a3f'), g.fillRect(4, h * (0.17 + 0.17 * row), w - 8, 4); for (let k = 0; k < 24; k++) (g.fillStyle = ['#c98a3c', '#a8642a', '#e0b469', '#8d4d22'][(r() * 4) | 0]), g.beginPath(), g.ellipse(w * (0.03 + 0.041 * k), h * (0.12 + 0.17 * row), w * 0.021, h * 0.05, 0, 0, 7), g.fill(); }
  (g.fillStyle = '#4a2c1c'), g.fillRect(0, h * 0.58, w, h * 0.42), (g.strokeStyle = '#2c1910'), (g.lineWidth = 3); for (let k = 0; k < 5; k++) g.strokeRect(w * (0.02 + 0.195 * k), h * 0.64, w * 0.175, h * 0.29);
}

const floors = [1, 2, 3, 4].map((k) => 4.9 + 3.1 * k);
const north = [1, 4.7, 8.4, 12.1], east = [0.3, 2.45, 4.6];
const shops = [0.9, 4.4, 7.9, 11.4, 14.9];
const doors = [[2.4, 4.2], [4.55, 6.15]];
const lamps = [['N', 1], ['N', 4.3], ['N', 7.8], ['N', 11.3], ['N', 14.8], ['E', 2.3], ['E', 4.4], ['E', 6.4]];
const bakery = {
  name: 'ag-konstantinou-h5 bakery', at: AT, seed: 15484, levels: 6, gf: 4.9, fh: 3.1, back: 0, first: 9, sun: false, paint: STONE, slab: [0.2, BAND], worn: 0.25,
  ring: [[-10.2, -1.8, 1], [7, 1.8, 1], [5.9, 8.3, 0], [-13, 4.4, 0]],
  frames: { N: { wall: 0 }, E: { wall: 1 } },
  storeys: { 0: [[17.57, 'blind']], 1: [[6.59, 'blind']] },
  plain: [['N', 0, null, -0.8, 4.9, 0, MARBLE], ['E', 0, null, -0.8, 4.9, 0, MARBLE]],
  panes: [
    ...shops.map((u) => ['N', u, Math.min(u + 2.7, 17.5), 0.3, 3.85, 0.05, BIG, BAKERY]),
    ...doors.flatMap(([a, z]) => [['E', a, z, 0, 2.6, 0.05, BIG, BAKERY], ['E', a, z, 2.8, 3.85, 0.05, BIG, BAKERY]]),
    ['E', 0.05, 7.15, 5.5, 7.3, 0.64, BIG, OFFICE, 5, 1],
  ],
  boxes: [
    ['N', -0.6, 15.6, 5.4, 7.4, 0, 0.6, 0x5e6a6c], ['E', 0, 6.58, 5.41, 7.39, 0, 0.6, 0x5e6a6c],
    ['N', -0.72, 15.7, 4.75, 5.48, 0, 0.72, BAND], ['E', 0, 6.58, 4.76, 5.47, 0, 0.72, BAND],
    ['N', -0.72, 15.7, 7.32, 7.85, 0, 0.72, BAND], ['E', 0, 6.58, 7.33, 7.84, 0, 0.72, BAND],
    ['N', -0.8, 15.78, 7.85, 7.97, 0, 0.8, PALE], ['E', 0, 6.58, 7.86, 7.96, 0, 0.8, PALE],
    ['N', -0.45, 17.57, 20.2, 20.55, 0, 0.45, PALE], ['E', 0, 6.58, 20.21, 20.54, 0, 0.45, PALE],
    ...doors.flatMap(([a, z]) => [['E', a, z, 2.6, 2.8, 0, 0.12, BLACK], ['E', a, z, 3.1, 3.3, 0.05, 0.3, 0xe9e9e6]]),
    ...shops.map((u) => ['N', u, Math.min(u + 2.7, 17.5), -0.8, 0.3, 0, 0.08, BLACK]),
    ...floors.flatMap((y) => [...north.map((u) => ['N', u - 0.08, u + 2.98, y + 0.25, y + 0.35, 0, 0.16, PALE]), ...east.map((u) => ['E', u - 0.08, u + 1.78, y + 0.25, y + 0.35, 0, 0.16, PALE])]),
    ...lamps.map(([f, u]) => [f, u, u + 0.12, 4.55, 4.74, 0.1, 0.4, 0xeeeeea]),
  ],
  boards: [
    ['N', 0.2, 8.3, 3.95, 4.62, 0.08, 'n letters', 0.35], ['E', 2.15, 6.45, 3.98, 4.5, 0.08, 'e letters', 0.35],
    ['N', -0.58, 7.5, 5.5, 7.3, 0.63, 'posters a', 0.12], ['N', 7.5, 15.58, 5.5, 7.3, 0.63, 'posters b', 0.12],
    ...[0.1, 2.5, 5].map((u) => ['E', u, u + 0.75, 5.5, 7.3, 0.67, 'upright', 0.1]),
    ['E', 0.25, 2.05, 0, 3.85, 0.06, 'optics', 0.35],
    ...shops.slice(0, 4).map((u) => ['N', u + 0.06, u + 2.64, 0.32, 1.35, 0.08, 'counter', 0.4]), ['E', 2.45, 3.4, 0.05, 1.2, 0.08, 'counter', 0.4],
    ...floors.flatMap((y) => [...north.map((u) => ['N', u, u + 2.9, y + 0.35, y + 2.7, 0.05, 'pair']), ...east.map((u) => ['E', u, u + 1.7, y + 0.35, y + 2.7, 0.05, 'pair']), ['N', 15.9, 17.2, y + 0.35, y + 2.7, 0.05, 'one']]),
    ['N', 16, 17.1, 5.5, 7.2, 0.05, 'one'],
  ],
  pictures: {
    'n letters': [700, 58, letters], 'e letters': [516, 62, letters],
    'posters a': [560, 125, posters([['#a9aeaa', '#4b504f'], ['#5560a0', 'glasses'], ['#2d3535', '#e6e8e4'], ['#b4554c', 'glasses']])],
    'posters b': [560, 125, posters([['#a9b4ae', '#4b504f'], ['#343b3a', 'frames'], ['#4089b0', 'plain'], ['#2d3535', '#e6e8e4']])],
    upright: [72, 172, upright], optics: [216, 462, optics], counter: [310, 124, counter], pair: [210, 170, shutters(2)], one: [100, 180, shutters(1)],
  },
  glows: [['N', 5, 1.2, 3.2, 3, 2, 1], ['E', 4.3, 1.2, 3.2, 3, 2, 1]],
  street: [
    ['clear', 'N', -0.3, 4.2, 1.5, 'tree'],
    ['planter', 'E', 2.2, 1], ['bush', 'E', 2.2, 1, 1.8], ['planter', 'E', 6.5, 1], ['bush', 'E', 6.5, 1, 1.8], ['bush', 'E', 4.37, 0.7, 0.8],
  ],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '15_23': { 15484: bakery } };
