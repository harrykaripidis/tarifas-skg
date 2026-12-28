// The department store notos on Ηρώων Πολυτεχνείου in Πειραιάς. Measured on Mapillary 1365400657564854, 2788155317995583, 677750503915351 and 658444109287094 (October 2022).
// The photographs stand some 5 m nearer to the house than the map has it: widths and heights are scaled so that the front fills the map's wall.
// The two back walls are in no photograph: they repeat the street fronts.
import { BIG, SMALL, ground, says } from './draw.js';

const AT = [-7629, 3511];
const WHITE = 0xc3c5c4, BROWN = 0x523630, DARK = 0x2c2e31, CANOPY = 0x373a3d, MARBLE = 0x4a3a33;
const LOW = 7.1, HIGH = 24.1, TOP = 28.7, SOFFIT = 4.4;
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

const weave = (g, x, y, w, h) => {
  (g.fillStyle = '#583b35'), g.fillRect(x, y, w, h), (g.fillStyle = 'rgba(25,12,10,.38)');
  for (let k = y + 2; k < y + h; k += 5) g.fillRect(x, k, w, 2);
  for (let k = x + 3; k < x + w; k += 7) g.fillRect(k, y, 1.5, h);
};
const column = (g, w, h) => { weave(g, 0, 0, w, h); (g.fillStyle = '#c3c5c4'); for (let k = 1; k < 5; k++) g.fillRect(0, (h * k) / 5 - 3, w, 6); };
/** The empty frame of the great poster: weathered boards with pale battens. */
function straw(g, w, h) {
  ground(g, w, h, '#76583f'); const r = dice(9);
  for (let k = 0; k < 90; k++) (g.fillStyle = r() < 0.5 ? 'rgba(50,32,20,.13)' : 'rgba(190,160,120,.1)'), g.fillRect(w * r(), h * r(), 20 + 60 * r(), 3 + 8 * r());
  (g.fillStyle = 'rgba(40,25,18,.3)'); for (let y = 0; y < h; y += 8) g.fillRect(0, y, w, 1.5);
  (g.fillStyle = 'rgba(205,185,150,.4)'); for (let k = 1; k < 5; k++) g.fillRect((w * k) / 5 - 2, 0, 4, h);
}
const flower = (g, x, y, r) => { for (let k = 0; k < 6; k++) (g.fillStyle = ['#e8622c', '#d8324a', '#f0913a'][k % 3]), g.beginPath(), g.arc(x + r * Math.cos(k * 1.047), y + r * Math.sin(k * 1.047), r * 0.46, 0, 7), g.fill(); (g.fillStyle = '#f5c43c'), g.beginPath(), g.arc(x, y, r * 0.42, 0, 7), g.fill(); };
const upwards = (g, text, x, y, long, size, col) => { g.save(), g.translate(x, y), g.rotate(-Math.PI / 2), says(g, text, 0, 0, long, 'plain', size, col, 600), g.restore(); };
const tall = (g, w, h) => { ground(g, w, h, '#2c2e31'), upwards(g, 'notos', w * 0.5, h * 0.35, h * 0.6, w * 0.72, '#eceef0'), flower(g, w * 0.5, h * 0.84, w * 0.27); };
const poster = (g, w, h) => { ground(g, w, h, '#0f1012'), (g.strokeStyle = '#3c3f42'), (g.lineWidth = 5), g.strokeRect(2, 2, w - 4, h - 4), upwards(g, 'notos.gr', w * 0.52, h * 0.56, h * 0.7, w * 0.4, '#e4e6e6'); };
const fascia = (g, w, h) => { ground(g, w, h, '#222427'), flower(g, w * 0.36, h * 0.5, h * 0.22), says(g, 'notos', w * 0.56, h * 0.5, w * 0.3, 'plain', h * 0.52, '#c9cccd', 600); };
const shutter = (scrawl) => (g, w, h) => {
  ground(g, w, h, '#3a3c3e'), (g.fillStyle = '#212325'); for (let y = 2; y < h; y += 6) g.fillRect(0, y, w, 2.5);
  if (!scrawl) return;
  const r = dice(31); (g.strokeStyle = '#aeb3b3'), (g.lineWidth = 4), g.beginPath(), g.moveTo(w * 0.1, h * 0.35);
  for (let k = 1; k < 12; k++) { const x = w * (0.1 + 0.066 * k); g.bezierCurveTo(x - w * 0.09 * r(), h * (0.2 + 0.2 * r()), x + w * 0.07 * r(), h * (0.55 + 0.2 * r()), x, h * (0.3 + 0.35 * r())); } g.stroke();
};
const louvre = (g, w, h) => { ground(g, w, h, '#4a4d50'), (g.fillStyle = '#a9acab'); for (let y = 6; y < h - 6; y += 9) g.fillRect(w * 0.12, y, w * 0.76, 4); };

const boxes = [], rounds = [], boards = [];
/** White sheet metal that curves back into the dark at its sides. */
const shell = (f, a, b, left = true, right = true) => {
  const r = 0.6, p = left ? a + r : a, q = right ? b - r : b, mid = (a + b) / 2;
  boxes.push([f, p, q, LOW, HIGH, 0, r, WHITE], [f, mid - 0.04, mid + 0.04, LOW, HIGH, r, r + 0.03, 0x6f7373]);
  for (const u of [(p + mid) / 2, (q + mid) / 2]) boxes.push([f, u - 0.015, u + 0.015, LOW, HIGH, r, r + 0.015, 0x8d9191]);
  if (left) rounds.push([f, p, 0, r, LOW, HIGH, WHITE, -90, 0]);
  if (right) rounds.push([f, q, 0, r, LOW, HIGH, WHITE, 0, 90]);
};
const edges = (f, a, b) => boxes.push([f, a, a + 0.16, LOW, HIGH, 0, 0.8, WHITE], [f, b - 0.16, b, LOW, HIGH, 0, 0.8, WHITE]);
const brown = (f, a, b) => { edges(f, a, b), boxes.push([f, a + 0.16, b - 0.16, LOW, HIGH, 0, 0.55, BROWN]), boards.push([f, a + 0.16, b - 0.16, LOW, HIGH, 0.58, 'notos column']); };
const great = (f, a, b) => {
  edges(f, a, b), boxes.push([f, a + 0.16, b - 0.16, LOW, HIGH, 0, 0.55, BROWN]);
  boards.push([f, a + 0.16, b - 0.16, LOW, 10.6, 0.58, 'notos weave'], [f, a + 0.16, b - 0.16, 10.9, 20.8, 0.58, 'notos straw'], [f, a + 0.16, b - 0.16, 21.1, HIGH, 0.58, 'notos weave']);
  for (const y of [10.6, 20.8]) {
    boxes.push([f, a + 0.16, b - 0.16, y, y + 0.3, 0.55, 0.8, WHITE]);
    for (let k = 0; k < 4; k++) { const u = a + (b - a) * (0.16 + 0.226 * k); boxes.push([f, u - 0.04, u + 0.04, y + 0.1, y + 0.18, 0.8, 1.5, 0x9a9c9a], [f, u - 0.03, u + 0.03, y + 0.18, y + 0.8, 1.42, 1.5, 0x9a9c9a], [f, u - 0.16, u + 0.16, y + 0.8, y + 1.1, 1.3, 1.6, 0x1d1e20]); }
  }
};
/** The bands that run round the whole house; more: how far they reach past the ends, so that they close at the cut corner. */
const bands = (f, long, l, r, plates, dy = 0) => {
  boxes.push([f, 0, long, LOW, TOP - 0.05, 0, 0.05, DARK]);
  boxes.push([f, -l, long + r, 5.7 + dy, LOW + dy, 0, 0.75, WHITE], [f, -l, long + r, HIGH + dy, 26.05 + dy, 0, 0.9, WHITE], [f, -l, long + r, 27.2 + dy, TOP + dy, 0, 0.9, WHITE]);
  for (let k = 0; k < plates; k++) { const u = (long * (k + 0.9)) / plates; boxes.push([f, u - 0.12, u + 0.12, 25.6, 28.1, 0.05, 1.45, 0xaaa5a0]); }
  for (let u = 1.2; u < long; u += 1.2) boxes.push([f, u - 0.015, u + 0.015, 5.75, LOW - 0.05, 0.75, 0.765, 0x8d9191]);
};

const M = 21.21, L = 29.3, R = 22.45, Q = 2.76;
bands('M', M, 0, 0.36, 6), bands('S', L, 0.36, 0, 9), bands('K', 1.75, 0.33, 0.33, 0, 0.02), bands('R', R, 0, 0, 6), bands('Q', Q, 0.3, 0.3, 0, 0.02);
shell('M', 0, 2.1, false), brown('M', 2.15, 4.7), shell('M', 4.75, 8.9), brown('M', 8.95, 11.55), shell('M', 11.6, 15.7), great('M', 15.8, 21.2);
great('S', 0.02, 5.3), shell('S', 5.4, 8.95), brown('S', 9.05, 12), shell('S', 12.1, 15.95), brown('S', 16.05, 19.2), shell('S', 19.3, 22.8), brown('S', 22.9, 29.28);
brown('R', 0.02, 5.6), shell('R', 5.7, 9.6), brown('R', 9.7, 12.4), shell('R', 12.5, 16.5), brown('R', 16.6, 22.43), boxes.push(['Q', 0, Q, LOW, HIGH, 0, 0.5, WHITE]);
boxes.push(
  ['K', 0.1, 1.65, LOW, HIGH, 0, 0.7, DARK], ['K', 0.1, 1.65, HIGH, TOP + 0.2, 0, 1, DARK],
  ['M', 0, 20.8, SOFFIT, 5.7, 0, 0.9, CANOPY], ['S', 0.4, L, SOFFIT, 5.7, 0, 0.9, CANOPY], ['R', 0, R, SOFFIT, 5.7, 0, 0.9, CANOPY], ['Q', -0.3, Q + 0.3, SOFFIT + 0.02, 5.68, 0, 0.9, CANOPY],
  ...[1.6, 7.6, 13.6, 19.6, 25.6].map((u) => ['S', u, u + 0.75, -0.8, SOFFIT + 0.1, -0.85, -0.1, MARBLE]),
  ['A', 15.2, 15.85, -0.8, 4.48, 0, 0.12, MARBLE], ['A', 19, 19.6, -0.8, 4.48, 0, 0.12, MARBLE], ['B', 0, 0.6, -0.8, 4.48, 0, 0.12, MARBLE],
  ['M', 14.5, 15.3, 0, 2, 2.6, 3.4, 0xb3202a],
);
rounds.push(['M', 20.8, -1.6, 2.5, SOFFIT, 5.7, CANOPY, 0, 93]);
boards.push(
  ['K', 0.2, 1.55, 12.4, 17.9, 0.73, 'notos tall', 0.35], ['K', 0.25, 1.5, 26, 28.4, 1.03, 'notos louvre'],
  ['A', 0.05, 1.9, 0, 3.1, 0.06, 'notos shutter'], ['A', 2, 3.1, 0.35, 3, 0.1, 'notos poster', 0.1], ['A', 3.2, 8.3, 0, 3.1, 0.06, 'notos scrawl'], ['A', 8.4, 9.5, 0.35, 3, 0.1, 'notos poster', 0.1], ['A', 9.6, 13.1, 0, 3.1, 0.06, 'notos shutter'], ['A', 15.95, 18.95, 0, 3.1, 0.06, 'notos shutter'],
  ['A', 3.9, 7.6, 3.2, 4, 0.08, 'notos fascia', 0.25], ['A', 9.7, 13, 3.2, 4, 0.08, 'notos fascia', 0.25], ['A', 15.95, 18.95, 3.2, 4, 0.08, 'notos fascia', 0.25],
  ['B', 4.2, 8.2, 0, 3.1, 0.06, 'notos shutter'], ['B', 9, 13, 0, 3.1, 0.06, 'notos shutter'], ['B', 18.4, 22.4, 0, 3.1, 0.06, 'notos shutter'], ['B', 23.2, 27.2, 0, 3.1, 0.06, 'notos shutter'],
);

const notos = {
  name: 'iroon-polytechniou-h4 notos', at: AT, seed: 6531, levels: 8, gf: 4.5, fh: 24.2 / 7, back: 0, first: 1, paint: 0xa9a9a4, slab: [0.2, WHITE],
  // cut at the corner, where the dark stripe with the name runs up
  ring: [[20.6, 1.9, 2], [28.1, 7.1, 2], [31.4, 2.4, 0], [36.2, 5.7, 1], [23.3, 24.1, 1], [20.6, 24.3, 1], [-2.55, 6.34, 1], [-2.81, 4.61, 1], [9.3, -12.8, 0], [23.9, -2.8, 2]],
  frames: {
    R: { wall: 3 }, Q: { wall: 4 }, S: { wall: 5 }, K: { wall: 6 }, M: { wall: 7 },
    A: { wall: 7, from: [0, -2.6], to: [19.54, -2.6] }, B: { wall: 5, from: [1.25, -3], to: [L, -3] }, endM: { wall: 7, from: [0, 0], to: [0, -2.6] }, endS: { wall: 5, from: [L, -3], to: [L, 0] },
  },
  storeys: { 3: [[R, 'blind']], 4: [[Q, 'blind']], 5: [[L, 'blind']], 6: [[1.75, 'blind']], 7: [[M, 'blind']] },
  plain: [...['R', 'Q'].map((f) => [f, 0, null, -0.8, 4.5, 0, DARK]), ...['A', 'B', 'endM', 'endS'].map((f) => [f, 0, null, -0.8, 4.5, 0, 0x2f3133])],
  panes: [['A', 13.3, 15.1, 0.2, 3.1, 0.05, BIG, SMALL], ['B', 0.8, 3.6, 0.2, 3.1, 0.05, BIG, SMALL], ['B', 13.8, 17.6, 0.2, 3.1, 0.05, BIG, SMALL, 2]],
  floors: [['M', [[0, 0], [M, 0], [19.54, -2.6], [0, -2.6]], 4.48, false, 0x3b3c3d], ['S', [[0, 0], [L, 0], [L, -3], [1.25, -3]], 4.48, false, 0x3b3c3d], ['K', [[0, 0], [0.9, 0], [1.75, 0], [0.58, -3.03]], 4.48, false, 0x3b3c3d]],
  boxes, rounds, boards, glows: [['A', 17.4, 1.4, 3, 2.4, 2.6, 1]],
  pictures: { 'notos column': [84, 595, column], 'notos weave': [200, 130, (g, w, h) => weave(g, 0, 0, w, h)], 'notos straw': [220, 430, straw], 'notos tall': [120, 489, tall], 'notos louvre': [70, 134, louvre], 'notos poster': [120, 289, poster], 'notos fascia': [370, 80, fascia], 'notos shutter': [240, 200, shutter(false)], 'notos scrawl': [420, 255, shutter(true)] },
  street: [
    ['clear', 'M', 4, 3, 5, 'tree'], ['clear', 'M', 12, 3, 5, 'tree'], ['clear', 'M', 19, 3, 5, 'tree'],
    ['orange', 'M', 2.3, 3.8], ['mulberry', 'M', 6.4, 3.8], ['orange', 'M', 9.8, 3.8], ['orange', 'M', 15.9, 3.8], ['kiosk', 'M', 12.6, 3, 2.8], ['basket', 'M', 17.2, 3.4], ['scooter', 'M', 18.6, 2.2],
    ...[1, 3.4, 5, 8, 11.2, 13, 14.6, 17.4, 19].map((u) => ['bollard', 'M', u, 4.6]),
    ...[9, 14, 19, 24].map((u) => ['orange', 'S', u, 2.4]),
  ],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '-13_41': { 6531: notos } };
