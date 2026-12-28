// Μεσογείων, the BXB office furniture showroom. Measured on Mapillary 290795126085076 and 776772906544206 (September 2020).
// Both photographs put the house 1.8 m further right along the avenue than the map does, and 9.1 m wide instead of 8: hence the ring.
// The stone front is a skin of boxes 0.4 m before the wall, because the deep window holes are what one sees of it from a car.
import { BIG, OFFICE, WINDOW, ground, says } from './draw.js';

const AT = [4599, -2787];
const STONE = 0xc9b59c, BAND = 0xc2ad93, GLASS = 0x5aa595, STEEL = 0x34423f;
const WIDE = 9.1, HIGH = 4.4, PPM = 115;

/** The glass front in three pieces, since one picture as wide as the house would be too coarse for the lettering. */
const front = (from) => (g, w, h) => {
  const X = (u) => (u - from) * PPM, Y = (y) => h - y * PPM, m = PPM;
  const box = (u0, u1, y0, y1, col) => ((g.fillStyle = col), g.fillRect(X(u0), Y(y1), (u1 - u0) * m, (y1 - y0) * m));
  const sky = g.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, '#34506b'), sky.addColorStop(0.4, '#5b7488'), sky.addColorStop(0.52, '#5d696c'), sky.addColorStop(0.66, '#2b3233'), sky.addColorStop(0.85, '#1d2224'), sky.addColorStop(1, '#3d4142');
  ground(g, w, h, sky);
  for (const [a, z, top] of [[-0.2, 1.5, 2.15], [1.5, 3.1, 2.4], [3.1, 4.7, 2.2], [5.4, 7, 2.35], [7, 9.3, 2.1]]) {
    const f = g.createLinearGradient(0, Y(top), 0, Y(1.2)); f.addColorStop(0, 'rgba(176,164,144,.42)'), f.addColorStop(1, 'rgba(110,108,98,0)');
    (g.fillStyle = f), g.fillRect(X(a), Y(top), (z - a) * m, (top - 1.2) * m);
    for (let y = 1.6; y < top - 0.15; y += 0.27) for (let u = a + 0.12; u < z - 0.2; u += 0.34) box(u, u + 0.2, y, y + 0.13, 'rgba(38,48,54,.35)');
  }
  // seeded by the place on the front, so that a tree cut by the edge of one picture goes on in the next
  for (const u of [0.9, 2.3, 3, 6.3, 7.5]) for (let k = 0; k < 26; k++) {
    const a = k * 2.4, b = Math.sqrt(k / 26);
    (g.fillStyle = k % 3 ? 'rgba(34,50,36,.4)' : 'rgba(74,92,62,.35)'), g.beginPath(), g.arc(X(u + 0.42 * b * Math.cos(a)), Y(1.55 + 0.3 * b * Math.sin(a)), m * (0.07 + 0.02 * (k % 4)), 0, 7), g.fill();
  }
  for (const u of [0.2, 5.2]) (g.fillStyle = 'rgba(215,230,240,.07)'), g.beginPath(), g.moveTo(X(u), h), g.lineTo(X(u + 1.9), 0), g.lineTo(X(u + 3), 0), g.lineTo(X(u + 1.1), h), g.fill();
  for (const [u, y] of [[1.4, 4.1], [2.6, 3.95], [3.3, 4.15], [5.8, 4.1], [6.9, 3.95], [7.8, 4.15]]) box(u, u + 0.12, y, y + 0.04, 'rgba(240,245,250,.7)');
  for (const u of [0.45, 7.85]) {
    const f = g.createLinearGradient(X(u), 0, X(u + 0.55), 0); f.addColorStop(0, '#8fa6b8'), f.addColorStop(0.4, '#c3d2dc'), f.addColorStop(1, '#8096a8');
    (g.fillStyle = f), g.fillRect(X(u), 0, m * 0.55, Y(0.2));
  }
  for (const u of [1.2, 2.2, 5.9, 6.8]) {
    box(u, u + 0.85, 0.72, 0.78, '#8f9491'), box(u + 0.04, u + 0.08, 0.2, 0.72, '#8d918f'), box(u + 0.76, u + 0.8, 0.2, 0.72, '#8d918f'), box(u + 0.3, u + 0.62, 0.8, 1.05, '#15181a');
    box(u + 0.25, u + 0.6, 0.42, 0.5, '#111416'), box(u + 0.22, u + 0.28, 0.5, 0.95, '#111416'), box(u + 0.41, u + 0.45, 0.22, 0.42, '#7d8283');
  }
  box(8.5, 8.75, 0.12, 0.42, '#15181a'), box(8.75, 8.93, 0.95, 1.12, '#dfe3e2');
  says(g, 'BEZZA  SINETICA  MARTEX', X(1.62), Y(2.6), m * 2.75, 'plain', m * 0.22, '#dfe6ea'), says(g, 'OFFICE FURNITURE', X(1.75), Y(2.3), m * 1.7, 'plain', m * 0.17, '#dfe6ea');
  says(g, 'BXB  DAUPHIN  SITLAND', X(7.25), Y(2.6), m * 2.7, 'plain', m * 0.22, '#dfe6ea'), says(g, 'OFFICE FURNITURE', X(7.25), Y(2.3), m * 1.7, 'plain', m * 0.17, '#dfe6ea');
  const lx = X(4.4), ly = Y(3.4);
  (g.fillStyle = '#8fbf3a'), g.beginPath(), g.arc(lx - m * 0.05, ly, m * 0.64, 0, 7), g.fill(), (g.fillStyle = '#eef0ec'), g.beginPath(), g.arc(lx + m * 0.03, ly, m * 0.55, 0, 7), g.fill();
  says(g, 'B', lx - m * 0.27, ly, m, 'plain', m * 0.42, '#4a4f52'), says(g, 'X', lx + m * 0.03, ly, m, 'plain', m * 0.42, '#8fbf3a'), says(g, 'B', lx + m * 0.33, ly, m, 'plain', m * 0.42, '#4a4f52');
  box(3.36, 5.3, 0, 2.2, 'rgba(24,29,31,.55)'), box(4.31, 4.35, 0, 2.2, '#8d8a84');
  for (const u of [4.16, 4.44]) box(u, u + 0.05, 0.3, 2, '#d4d2cc');
  box(0, WIDE, 0, 0.05, '#8d8a84'), box(0, WIDE, HIGH - 0.06, HIGH, '#5a6266');
  for (const u of [1.6, 7.1]) box(u, u + 0.015, 0, HIGH, 'rgba(225,235,240,.45)');
};

const holes = [1.85, 3.6, 5.4, 7.2].map((c) => [c - 0.55, c + 0.55]);
const rows = [[8.6, 11], [12, 14.7], [17.1, 18.6]];
const piers = [[0, holes[0][0]], [holes[0][1], holes[1][0]], [holes[1][1], holes[2][0]], [holes[2][1], holes[3][0]], [holes[3][1], WIDE]];
const beams = (f, a, z, o0, o1) => { const n = Math.round((z - a) / 1.7); return Array.from({ length: n + 1 }, (_, k) => a + 0.1 + ((z - a - 0.2) * k) / n).map((u) => [f, u - 0.05, u + 0.05, 5.4, 5.62, o0, o1, STEEL]); };
const canopy = (f, a, z, o0) => [[f, a, z, 5.64, 5.68, o0 + 0.1, o0 + 0.95, GLASS], [f, a, z, 5.74, 5.78, o0 + 0.9, o0 + 1.8, GLASS], ...beams(f, a, z, o0, o0 + 1.65)];

const bxb = {
  name: 'mesogion-h11 bxb', at: AT, seed: 1339, levels: 4, gf: 7.9, fh: 3.7, back: 0, first: 9, paint: STONE, slab: [0.2, BAND],
  ring: [[4.89, -2.31, 2], [17.26, 15.16, 2], [9.83, 20.42, 2], [-2.54, 2.95, 1]],
  frames: { L: { wall: 0 }, B: { wall: 1 }, R: { wall: 2 }, F: { wall: 3 } },
  storeys: { 0: [[21.4, 'blind']], 1: [[9.1, 'blind']], 2: [[21.4, 'blind']], 3: [[9.1, 'blind']] },
  plain: ['L', 'B', 'R', 'F'].map((f) => [f, 0, null, -0.8, 7.9, 0, STONE]),
  panes: [
    ...rows.slice(0, 2).flatMap(([y0, y1], k) => holes.map(([a, z]) => ['F', a, z, y0, y1, 0.04, WINDOW, 0, 1, k + 1])),
    ...rows.slice(0, 2).flatMap(([y0, y1], k) => [2.5, 6.5, 10.5, 14.5, 18.2].flatMap((u) => [['L', u, u + 1.1, y0, y1, 0.04, WINDOW, 0, 1, k + 1], ['R', 20.3 - u, 21.4 - u, y0, y1, 0.04, WINDOW, 0, 1, k + 1]])),
    ['L', 14.9, 21.35, -0.1, 4.5, 0.04, BIG, OFFICE, 3], ['R', 0.05, 6.5, -0.1, 4.5, 0.04, BIG, OFFICE, 3],
  ],
  boxes: [
    ['F', 0, WIDE, -0.15, 4.5, 0, 0.38, 0x4a5c68], ['F', -0.1, WIDE + 0.1, -0.8, -0.15, 0, 0.75, 0xb5aa9a],
    ['F', -0.15, WIDE + 0.15, 4.5, 5.35, 0, 0.55, BAND], ['L', 14.7, 21.4, 4.5, 5.35, 0, 0.15, BAND], ['R', 0, 6.7, 4.5, 5.35, 0, 0.15, BAND],
    ...[[5.35, 8.6], [11, 12], [14.7, 17.1], [18.6, 19.05]].map(([a, z]) => ['F', 0, WIDE, a, z, 0, 0.4, STONE]),
    ...rows.flatMap(([y0, y1]) => piers.map(([a, z]) => ['F', a, z, y0, y1, 0, 0.4, STONE])),
    // the topmost holes have nothing but sky behind them
    ...holes.map(([a, z]) => ['F', a, z, 17.1, 18.6, 0, 0.03, 0xa9c3d8]),
    ['F', 3.18, 3.38, -0.15, 2.3, 0.4, 0.62, 0x857d74], ['F', 5.28, 5.48, -0.15, 2.3, 0.4, 0.62, 0x857d74], ['F', 3.18, 5.48, 2.1, 2.3, 0.4, 0.63, 0x857d74],
    ...canopy('F', 0.3, 8.8, 0.55), ...canopy('L', 15, 21.6, 0.15), ...canopy('R', -0.2, 6.4, 0.15),
  ],
  rails: rows.slice(0, 2).flatMap(([y]) => holes.map(([a, z]) => ['F', a, z, y, 0.4, 0.3, 'bars', 0x4a4744])),
  boards: [['F', 0, 3.18, -0.15, 4.5, 0.42, 'mesogion-h11 a', 0.12], ['F', 3.18, 5.48, -0.15, 4.5, 0.42, 'mesogion-h11 b', 0.12], ['F', 5.48, WIDE, -0.15, 4.5, 0.42, 'mesogion-h11 c', 0.12]],
  pictures: { 'mesogion-h11 a': [366, 506, front(0)], 'mesogion-h11 b': [265, 506, front(3.18)], 'mesogion-h11 c': [416, 506, front(5.48)] },
  street: [['clear', 'F', 2.1, 5.5, 2.5, 'pole'], ...[-0.1, 1.6, 3.3, 5.1].map((u) => ['bollard', 'F', u, 4.85]), ['bollard', 'F', 9.4, 1.1]],
  glows: [['F', 4.5, 1.6, 4, 2.6, 2, 1.1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '36_15': { 1339: bxb } };
