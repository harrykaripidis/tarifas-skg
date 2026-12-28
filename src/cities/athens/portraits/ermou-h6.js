// Ermou, the Lotus Center Hotel with La Vista on its roof. Mapillary 1574922283535076, 1594895091530104 (December 2025), 750527560408316, 637267881770731 (June 2023).
// The two photos of 2023 place the front some metres apart: the measures are the mean of both, stretched to the length the map gives.
// The wall of the ring stands 0.7 m behind the map's, for the loggias: the parapets and the middle bay come forward to the map's line.
import { BIG, CAFE, DOOR, WINDOW, ground, says } from './draw.js';

const AT = [-880, -149], L = 15.73;
const BEIGE = 0xb5a698, PALE = 0xc0b2a4, BLACK = 0x1b1b1c, IRON = 0x2a2624, BACK = '#a3968a';
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

const down = (text, size, pad) => (g, w, h) => {
  ground(g, w, h, '#232021'); const step = (h - 2 * pad) / text.length;
  [...text].forEach((c, k) => c !== ' ' && says(g, c, w / 2, pad + step * (k + 0.5), w * 0.9, 'slab', size, '#e9e6e0'));
};
function shop(g, w, h) {
  ground(g, w, h, '#131314'); const r = dice(11), top = h * 0.17;
  const f = g.createLinearGradient(0, top, w, h); f.addColorStop(0, '#30332f'), f.addColorStop(1, '#171a1a'), (g.fillStyle = f), g.fillRect(w * 0.04, top, w * 0.92, h * 0.78);
  for (let k = 0; k < 12; k++) (g.fillStyle = ['#cfc8b8', '#5d6f60', '#9a8a6e', '#b9c0c0'][k % 4]), g.fillRect(w * (0.1 + 0.8 * r()), h * (0.42 + 0.3 * r()), 12 + 10 * r(), h * (0.08 + 0.12 * r()));
  (g.fillStyle = '#d9d4c6'); for (const x of [0.3, 0.62, 0.83]) g.beginPath(), g.moveTo(w * x, h * 0.68), g.lineTo(w * x + 14, h * 0.92), g.lineTo(w * x - 14, h * 0.92), g.fill();
  (g.fillStyle = '#ffeebd'); for (const x of [0.2, 0.4, 0.6, 0.8]) g.fillRect(w * x, h * 0.22, 5, 5);
  (g.fillStyle = '#0d0d0e'); for (const x of [0.04, 0.34, 0.66, 0.955]) g.fillRect(w * x - 3, top, 6, h);
  g.fillRect(0, h * 0.95, w, h * 0.05), says(g, 'LOTUS', w * 0.14, h * 0.085, w * 0.2, 'plain', h * 0.075, '#dedbd4'), says(g, 'SHOP', w * 0.87, h * 0.085, w * 0.2, 'plain', h * 0.075, '#dedbd4');
}
function vista(g, w, h) {
  ground(g, w, h, '#1d1b1d'); (g.strokeStyle = '#c4304a'), (g.lineWidth = 6), g.beginPath(), g.moveTo(w * 0.07, h * 0.2), g.quadraticCurveTo(w * 0.13, h * 0.3, w * 0.13, h * 0.62), g.stroke();
  (g.fillStyle = '#c4304a'), g.beginPath(), g.arc(w * 0.18, h * 0.5, 7, 0, 7), g.arc(w * 0.225, h * 0.46, 7, 0, 7), g.fill(), g.beginPath(), g.moveTo(w * 0.155, h * 0.54), g.lineTo(w * 0.25, h * 0.5), g.lineTo(w * 0.22, h * 0.7), g.fill();
  says(g, 'La Vista', w * 0.62, h * 0.3, w * 0.62, 'brush', h * 0.42, '#f1eeea'), says(g, 'café · bar · bistrot', w * 0.63, h * 0.77, w * 0.62, 'brush', h * 0.21, '#e4dfda');
}
const hotel = (g, w, h) => { ground(g, w, h, '#1c1a1b'), says(g, 'LOTUS', w / 2, h * 0.3, w * 0.86, 'slab', h * 0.36, '#f0ede8'), says(g, 'HOTEL', w / 2, h * 0.72, w * 0.86, 'slab', h * 0.36, '#f0ede8'); };
const letters = (g, w, h) => { ground(g, w, h, BACK), says(g, 'LOTUS CENTER', w / 2, h * 0.28, w * 0.94, 'slab', h * 0.4, '#4a413a'), says(g, 'HOTEL', w / 2, h * 0.75, w * 0.6, 'slab', h * 0.36, '#4a413a'); };

const WOOD = [0x6e4a33, 0x553828, 0x7d583f, 0x614331];
/** One wooden screen from its lettered edge inwards: dir 1 has the letters at the left, -1 at the right. */
const screen = (edge, dir) => {
  const at = (a, b) => (dir > 0 ? [edge + a, edge + b] : [edge - b, edge - a]), out = [];
  for (const [y0, y1] of [[4.28, 7.34], [7.42, 10.46]]) for (let k = 0; k < 11; k++) { const a = 0.95 + k * 0.218; out.push(['N', ...at(a, a + (k % 3 === 1 ? 0.12 : 0.165)), y0, y1, 0.95, 1.02 + 0.03 * (k % 2), WOOD[(k * 3 + (y0 > 5 ? 1 : 0)) % 4]]); }
  out.push(['N', ...at(0, 0.14), 4.28, 10.46, 0.95, 1.08, WOOD[0]], ['N', ...at(0.15, 0.64), 4.28, 10.46, 0.95, 1.06, 0x232021], ['N', ...at(0.67, 0.92), 4.28, 10.46, 0.95, 1.04, 0x2c2624]);
  for (const y of [4.2, 7.34, 10.46]) out.push(['N', ...at(0, 3.33), y, y + 0.08, 0.86, 0.95, IRON]);
  for (const a of [0.3, 3]) out.push(['N', ...at(a, a + 0.06), 10.3, 10.36, 0, 0.9, IRON], ['N', ...at(a, a + 0.06), 4.6, 4.66, 0.69, 0.9, IRON]);
  return out;
};
const words = (edge, dir) => { const at = (a, b) => (dir > 0 ? [edge + a, edge + b] : [edge - b, edge - a]); return [['N', ...at(0.16, 0.63), 4.3, 10.44, 1.08, 'lotus', 0.15], ['N', ...at(0.68, 0.91), 5.1, 8.7, 1.06, 'garden', 0.1]]; };
const flank = (a, z) => [['N', a, z, 4, 5.2, 0, 0.7, BEIGE], ['N', a, z, 6.95, 8.35, 0, 0.7, BEIGE], ['N', a, z, 4.55, 4.58, 0.7, 0.715, 0x8c7f73], ['N', a, z, 7.4, 7.43, 0.7, 0.715, 0x8c7f73]];

const lotus = {
  name: 'ermou-h6 lotus', at: AT, seed: 7077, levels: 4, gf: 4, fh: 3, back: 0, first: 9, paint: BEIGE, slab: [0.2, PALE],
  ring: [[-11.32, -0.81, 1], [4.18, 1.89, 0], [2.1, 13.5, 2], [-13.3, 10.7, 0]],
  frames: { N: { wall: 0 }, A: { wall: 0, from: [0, -1.9], to: [L, -1.9] }, left: { wall: 0, from: [0, 0], to: [0, -1.9] }, right: { wall: 0, from: [L, -1.9], to: [L, 0] }, S: { wall: 0, from: [7, 2], to: [7, 0.95] }, R: { wall: 0, from: [6.9, 0.95], to: [6.9, 2] } },
  storeys: { 0: [[L, 'blind']] },
  plain: [['A', 0, null, -0.8, 4, 0, 0xa3968a], ['left', 0, null, -0.8, 4, 0, BEIGE], ['right', 0, null, -0.8, 4, 0, BEIGE]],
  panes: [
    ['N', 0.9, 4.65, 11, 12.75, 0.1, BIG, CAFE, 2, 3], ['N', 5.4, 9.6, 11, 12.75, 0.1, BIG, CAFE, 3, 3], ['N', 10.2, 14, 11, 12.75, 0.1, BIG, CAFE, 2, 3],
    ['N', 6.85, 7.75, 5.5, 6.9, 0.85, WINDOW, 0, 1, 1], ['N', 8.75, 9.65, 5.5, 6.9, 0.85, WINDOW, 0, 1, 1], ['N', 7.8, 8.65, 7.8, 9.85, 0.85, WINDOW, 0, 1, 2],
    ...[[0.75, 1.6], [11.05, 11.9], [14.3, 15.1]].flatMap(([a, z]) => [['N', a, z, 5.25, 6.7, 0.04, WINDOW, 0, 1, 1], ['N', a, z, 8.4, 9.8, 0.04, WINDOW, 0, 1, 2]]),
    ['A', 8.2, 9.4, 0, 2.6, 0.05, DOOR],
  ],
  boxes: [
    ['N', 0, L, 10.95, 12.85, 0, 0.05, 0x34373a], ['N', 0, L, 10.85, 10.97, 0, 0.14, PALE], ['N', 0, L, 12.85, 13.08, 0, 0.35, PALE],
    ...flank(0, 5.3), ...flank(10.9, L), ['N', 0, 0.5, 5.2, 6.95, 0, 0.69, BEIGE], ['N', 15.23, L, 5.2, 6.95, 0, 0.69, BEIGE],
    ['N', 5.3, 10.9, 4, 11.9, 0, 0.8, BEIGE], ['N', 5.3, 5.8, 4, 11.1, 0.8, 0.9, PALE], ['N', 10.4, 10.9, 4, 11.1, 0.8, 0.9, PALE], ['N', 5.26, 10.94, 11.8, 11.95, 0, 0.9, PALE], ['N', 5.8, 10.4, 10.5, 11.1, 0.8, 0.86, PALE],
    ['N', 5.8, 10.4, 7.18, 7.22, 0.8, 0.82, 0x8c7f73], ['N', 6.75, 7.85, 5.4, 7, 0.8, 0.83, 0xd8d2c8], ['N', 8.65, 9.75, 5.4, 7, 0.8, 0.83, 0xd8d2c8], ['N', 7.7, 8.75, 7.75, 9.95, 0.8, 0.83, 0xd0c6ba],
    ['N', 7.1, 9.3, 7.5, 7.75, 0.8, 1.8, BEIGE], ['N', 7.1, 7.25, 7.75, 8.6, 0.8, 1.8, BEIGE], ['N', 9.15, 9.3, 7.75, 8.6, 0.8, 1.8, BEIGE], ['N', 7.25, 7.75, 7.75, 8.6, 1.66, 1.79, BEIGE], ['N', 8.65, 9.15, 7.75, 8.6, 1.66, 1.79, BEIGE],
    ['N', 0, 0.5, -0.8, 4, 0.02, 0.69, BEIGE], ['N', 15.23, L, -0.8, 4, 0.02, 0.69, BEIGE], ['N', 5.65, 6.3, -0.8, 4, 0.05, 0.68, BLACK], ['N', 10.25, 10.9, -0.8, 4, 0.05, 0.68, BLACK],
    ['A', 10.05, 10.9, 1, 2.1, 0, 0.08, 0x1c1c1d], ['A', 10, 10.95, 0.92, 1, 0, 0.14, 0xc9c2b6], ['A', 11, 11.35, 1.35, 2, 0, 0.04, 0xdedbd2], ['N', 6.92, 6.98, 8.65, 9.45, 0.95, 2, BLACK],
    ...screen(1.45, 1), ...screen(14.75, -1),
    ['N', 2.4, 4.75, 5.2, 6.95, 0, 0.03, 0x4a423c], ['N', 11.92, 13.8, 5.2, 6.95, 0, 0.03, 0x4a423c],
    ...[0.82, 2.74, 4.65, 5.32, 6.76, 8.16, 9.6, 10.12, 12.06, 14].map((u) => ['N', u, u + 0.08, 10.97, 12.85, 0.05, 0.16, 0xa89a88]),
  ],
  floors: [['N', [[0, 0], [L, 0], [L, -1.92], [0, -1.92]], 3.98, false, 0x8b7f74]],
  rails: [['N', 7.75, 8.65, 7.75, 1.05, 1.73, 'ornate', IRON]],
  boards: [
    ['A', 1.4, 6.6, 0, 3.55, 0.06, 'shop', 0.2], ['A', 11.5, 15.5, 0, 3.55, 0.06, 'shop', 0.2], ['A', 7, 10, 2.85, 3.55, 0.05, 'letters'],
    ['N', 6.95, 9.35, 10.75, 11.7, 0.94, 'vista', 0.3], ['S', 0, 1.05, 8.65, 9.45, 0.02, 'hotel', 0.3], ['R', 0, 1.05, 8.65, 9.45, 0.02, 'hotel', 0.3],
    ...words(1.45, 1), ...words(14.75, -1),
  ],
  pictures: { shop: [520, 355, shop], letters: [270, 63, letters], vista: [264, 104, vista], hotel: [116, 88, hotel], lotus: [48, 630, down('LOTUS CENTER HOTEL', 38, 8)], garden: [22, 344, down('ROOF GARDEN', 18, 6)] },
  glows: [['A', 4, 1.2, 3.2, 2.4, 1.8, 1], ['A', 13.4, 1.2, 3, 2.4, 1.8, 1]],
  street: [['planter', 'N', 1.2, 0.5]],
};

export const PORTRAITS = { '14_26': { 7077: lotus } };
