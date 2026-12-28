// The curved office block on Ακαδημίας (akadimias-h6). Measured on Mapillary 476597461080608, 165014009522201, 440653038133178 and 151560460677504 (August 2022), and on 1449476348819178 and 729472618054616 (November 2021).
// Its front stands on pillars, with an arcade behind them: hence frames of their own for the shutters at the back.
import { BIG, DOOR, OFFICE, WINDOW, ground } from './draw.js';

const AT = [251, -202];
const WHITE = 0xd8d9d7, BAND = 0xdfe0de, FIN = 0xd0d1cf, METAL = 0xa3a9a8, BROWN = 0x6d5140, DEEP = 4;
const GF = 8.2, FH = 3.4, FLOORS = [0, 1, 2, 3, 4], TOP = GF + 5 * FH;
const ring = [[-15.6, 26.7, 0], [-29.8, 2.8, 0], [-6.8, -11.2, 1], [3, 4.2, 1], [5.5, 9.1, 1], [6.6, 14.2, 1], [6.8, 19.8, 0], [-4.9, 18.9, 0]];
const long = (k) => Math.hypot(ring[k + 1][0] - ring[k][0], ring[k + 1][1] - ring[k][1]);
const FRONTS = [2, 3, 4, 5].map((k) => ['W' + k, long(k), Math.round(long(k) / 0.98)]);
// The arcade ends here: left of it the photographs show a closed white wall.
const END = 3.4;

const roller = (posts, scrawl) => (g, w, h) => {
  ground(g, w, h, '#453c35');
  for (let y = 2; y < h; y += 6) (g.fillStyle = '#2f2823'), g.fillRect(0, y, w, 2);
  (g.fillStyle = '#5f5850'), g.fillRect(0, 0, w, h * 0.05);
  for (let k = 0; k <= posts; k++) g.fillRect((w * k) / posts - 3, 0, 6, h);
  if (!scrawl) return;
  (g.strokeStyle = '#a9a49c'), (g.lineWidth = 2), g.beginPath(), g.moveTo(w * 0.4, h * 0.3);
  for (let k = 1; k < 16; k++) g.lineTo(w * (0.4 + 0.017 * k), h * (0.3 + (k % 2 ? 0.14 : -0.03) + 0.03 * (k % 3)));
  g.stroke();
};
const limp = (cols) => (g, w, h) => { cols.forEach((c, k) => { (g.fillStyle = c), g.fillRect((w * k) / cols.length, 0, w / cols.length + 1, h); }); const f = g.createLinearGradient(0, 0, w, 0); f.addColorStop(0, 'rgba(0,0,0,.35)'), f.addColorStop(0.4, 'rgba(0,0,0,0)'), f.addColorStop(1, 'rgba(0,0,0,.3)'), (g.fillStyle = f), g.fillRect(0, 0, w, h); };

const pillar = (f, u, wide = 0.65) => ['W' + f, u, u + wide, -0.8, 7.6, -0.45, 0.32, WHITE];
const offices = {
  name: 'akadimias-h6 curve', at: AT, seed: 27295, levels: 6, gf: GF, fh: FH, back: 0, first: 9, paint: WHITE, slab: [0.2, BAND], worn: 0.25,
  ring,
  frames: {
    W2: { wall: 2 }, W3: { wall: 3 }, W4: { wall: 4 }, W5: { wall: 5 },
    A2: { wall: 2, from: [0.19, -DEEP], to: [long(2), -DEEP] }, A3: { wall: 3, from: [0.53, -DEEP], to: [long(3) - 0.19, -DEEP] },
    A4: { wall: 4, from: [0.35, -DEEP], to: [long(4) - 0.53, -DEEP] }, A5: { wall: 5, from: [END, -DEEP], to: [long(5) - 0.35, -DEEP] },
    left: { wall: 5, from: [END, 0], to: [END, -DEEP] }, right: { wall: 2, from: [long(2), -DEEP], to: [long(2), 0] },
  },
  storeys: Object.fromEntries([2, 3, 4, 5].map((k) => [k, [[long(k), 'blind']]])),
  plain: [
    ...FRONTS.map(([f]) => [f, 0, null, 3.5, GF, 0, WHITE]), ['W5', 0, END, -0.8, 3.5, 0, WHITE],
    ['A2', 0, null, -0.8, 3.5, 0, 0x5d564e], ['A3', 0, null, -0.8, 3.5, 0, 0x5d564e], ['A4', 0, null, -0.8, 3.5, 0, 0x8b8984], ['A5', 0, null, -0.8, 3.5, 0, 0xc4c1b7],
    ['left', 0, null, -0.8, 3.5, 0, 0xcfccc3], ['right', 0, null, -0.8, 3.5, 0, 0xb5b1a7],
  ],
  panes: [
    ...FRONTS.flatMap(([f, l, n]) => [
      [f, 0.05, l - 0.05, 4.65, 7.35, 0.04, BIG, OFFICE, Math.max(3, Math.round(l / 1.7)), 1],
      ...FLOORS.map((k) => [f, 0, l, GF + FH * k + 0.35, GF + FH * (k + 1) - 0.4, 0.04, WINDOW, OFFICE, n, k + 1]),
    ]),
    ['A2', 14.6, 17.8, 0, 1.3, 0.05, BIG, OFFICE, 2], ['A3', 3.6, 4.5, 0, 2.3, 0.05, DOOR],
  ],
  boxes: [
    ...FRONTS.flatMap(([f, l, n]) => [
      [f, -0.02, l + 0.02, 3.45, 4.65, -0.3, 0.2, BAND], [f, 0, l, 5.2, 5.28, 0, 0.1, METAL], [f, -0.03, l + 0.03, 7.35, GF + 0.4, 0, 0.45, BAND],
      ...FLOORS.slice(1).map((k) => [f, -0.03, l + 0.03, GF + FH * k - 0.42, GF + FH * k + 0.38, 0, 0.45, BAND]),
      [f, -0.03, l + 0.03, TOP - 0.42, TOP + 0.75, 0, 0.45, BAND],
      ...Array.from({ length: n }, (_, k) => [f, (l * k) / n - 0.06, (l * k) / n + 0.06, GF + 0.3, TOP - 0.3, 0, 0.4, FIN]),
      ...Array.from({ length: Math.max(3, Math.round(l / 1.7)) + 1 }, (_, k, c = Math.max(3, Math.round(l / 1.7))) => [f, (l * k) / c - 0.04, (l * k) / c + 0.04, 4.65, 7.35, 0, 0.12, METAL]),
      ...FLOORS.map((k) => [f, 0, l, GF + FH * k + 0.85, GF + FH * k + 0.93, 0, 0.12, METAL]),
      // The top storey has no slats in any photograph.
      ...FLOORS.slice(0, 4).flatMap((k) => [0.62, 0.84, 1.06].map((d) => [f, 0, l, GF + FH * (k + 1) - d, GF + FH * (k + 1) - d + 0.07, 0.05, 0.3, FIN])),
    ]),
    pillar(2, 5.7), pillar(2, 12.9), pillar(2, long(2) - 0.6, 0.6), pillar(3, long(3) - 0.62), pillar(4, 4),
    ['A2', 13.85, 14.4, -0.8, 3.5, 0, 0.2, BROWN], ['A3', 4.55, 4.75, -0.8, 3.5, 0, 0.3, BROWN], ['A2', 5.1, 5.9, -0.8, 3.5, 0, 0.12, 0x9b958a],
    ['W2', 6, 6.05, 8.62, 8.67, 0.4, 0.95, METAL], ['W2', 14.1, 14.15, 8.62, 8.67, 0.4, 0.95, METAL],
    ['W4', -0.3, 1, 0.15, 1.2, 0.5, 1.4, 0x1b3f73], ['W4', 1.3, 2.5, 0.15, 1.2, 0.5, 1.4, 0x25332b],
  ],
  floors: [
    ['W2', [[0, 0], [long(2), 0], [long(2), -DEEP], [0.19, -DEEP]], 3.46, false, 0x9a9994], ['W3', [[0, 0], [long(3), 0], [long(3) - 0.19, -DEEP], [0.53, -DEEP]], 3.46, false, 0x9a9994],
    ['W4', [[0, 0], [long(4), 0], [long(4) - 0.53, -DEEP], [0.35, -DEEP]], 3.46, false, 0x9a9994], ['W5', [[END, 0], [long(5), 0], [long(5) - 0.35, -DEEP], [END, -DEEP]], 3.46, false, 0x9a9994],
  ],
  boards: [
    ['A2', 0.1, 5.1, 0, 3.35, 0.06, 'akh6 two'], ['A2', 5.95, 9.2, 0, 3.35, 0.06, 'akh6 one'], ['A2', 9.25, 13.83, 0, 3.35, 0.06, 'akh6 two'], ['A2', 14.45, 17.95, 1.2, 3.35, 0.08, 'akh6 half'],
    ['A3', 0, 0.9, 0, 3, 0.06, 'akh6 one'], ['A3', 1.2, 3.3, 0, 2.5, 0.06, 'akh6 way'], ['A4', 1.2, 4.2, 0, 3.2, 0.06, 'akh6 one'],
    ['W2', 5.9, 6.14, 7.45, 8.62, 0.8, 'akh6 greek'], ['W2', 14, 14.24, 7.45, 8.62, 0.8, 'akh6 blue'],
  ],
  pictures: {
    'akh6 two': [400, 280, roller(2)], 'akh6 one': [280, 280, roller(1)], 'akh6 half': [340, 190, roller(1, true)],
    'akh6 way': [160, 190, (g, w, h) => { ground(g, w, h, '#a5a199'), (g.fillStyle = '#17181a'), g.fillRect(w * 0.07, h * 0.12, w * 0.86, h * 0.88); }],
    'akh6 greek': [40, 140, limp(['#2a56a5', '#e4e8ee', '#2a56a5', '#dfe4ec', '#2a56a5'])], 'akh6 blue': [40, 140, limp(['#20357f', '#263f92'])],
  },
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '18_26': { 27295: offices } };
