// Ηρώων Πολυτεχνείου, the wedge over the bakery Δυτικοί Φούρνοι (seven storeys with the mezzanine sign). Mapillary 1495573391696380, 1397614771957043 and 2209129319580046 (October 2025).
// The map's ring is the line of the bays and of the sign; the walls of the upper storeys stand 0.9 m behind it, which is why the ring here is drawn in and the bays have frames of their own.
import { BAKERY, BIG, DOOR, ground, says } from './draw.js';

const AT = [-8216, 4312];
const IN = -0.9;
/** A point on a line of the map, u from its left end and o out of it. */
const line = ([ax, az], [bx, bz]) => { const l = Math.hypot(bx - ax, bz - az), x = (bx - ax) / l, z = (bz - az) / l; return (u, o) => [ax + x * u - z * o, az + z * u + x * o]; };
const west = line([-2.4, -10.5], [0.2, 1.1]), south = line([0.2, 1.1], [10.8, -0.7]), east = line([10.8, -0.7], [16, -5.8]);
/** The same point as u and o of the drawn-in south front. */
const seen = ([x, z]) => { const [ax, az] = south(1.7, IN), [bx, bz] = south(2.7, IN), dx = bx - ax, dz = bz - az; return [(x - ax) * dx + (z - az) * dz, -(x - ax) * dz + (z - az) * dx]; };

const CEMENT = 0xb3aa9b, WHITE = 0xe4e3df, SLAB = 0xdedcd6, BRICK = 0x6e2f1b, YELLOW = 0xe0a522, IRON = 0x9a9a96;
const GF = 4.9, FH = 3.05, floor = (k) => GF + FH * k;

const slats = (g, w, h) => {
  ground(g, w, h, '#4a4743'); const n = 4, b = (w - 10) / n;
  for (let k = 0; k < n; k++) {
    const x = 5 + k * b; (g.fillStyle = k % 2 ? '#8d8c8b' : '#989796'), g.fillRect(x + 1, 6, b - 2, h - 10);
    (g.fillStyle = '#3f4043'); for (const [y, t] of [[0.07, 0.24], [0.37, 0.24], [0.67, 0.24]]) g.fillRect(x + b * 0.3, h * y, b * 0.4, h * t);
  }
  (g.fillStyle = '#35322f'), g.fillRect(w / 2 - 1.5, 4, 3, h - 6);
};
function sign(g, w, h) {
  ground(g, w, h, '#6e2f1b'); (g.fillStyle = 'rgba(50,14,6,.28)'); for (let y = 5; y < h; y += 8) g.fillRect(0, y, w, 1.5);
  (g.fillStyle = '#e0a522'), g.fillRect(0, h * 0.9, w, h * 0.1);
  for (const [t, x, wide] of [['ΔΥΤΙΚΟΙ', 0.185, 0.31], ['ΦΟΥΡΝΟΙ', 0.795, 0.37]]) says(g, t, w * x + 3, h * 0.5 + 3, w * wide, 'plain', h * 0.52, '#35100a', 800), says(g, t, w * x, h * 0.5, w * wide, 'plain', h * 0.52, '#f0333d', 800);
  const x = w * 0.475; (g.fillStyle = '#e8b434'), g.beginPath(), g.moveTo(x - 20, h * 0.86), g.lineTo(x - 12, 0), g.lineTo(x + 12, 0), g.lineTo(x + 20, h * 0.86), g.fill(), g.fillRect(x - 44, h * 0.82, 88, h * 0.1);
  (g.strokeStyle = '#8a3b22'), (g.lineWidth = 3), g.strokeRect(x - 5, h * 0.36, 11, h * 0.46); for (const y of [0.5, 0.64]) g.beginPath(), g.moveTo(x - 5, h * y), g.lineTo(x + 6, h * y), g.stroke();
  (g.strokeStyle = '#e8b434'), (g.lineWidth = 7), g.beginPath(), g.moveTo(x - 38, h * 0.42), g.lineTo(x, h * 0.12), g.lineTo(x + 38, h * 0.42), g.stroke();
}
const goods = (g, w, h) => { ground(g, w, h, '#4a2015'); ['ψωμί', 'γλυκό', 'παγωτό', 'καφές'].forEach((t, k) => says(g, t, w * (0.13 + 0.245 * k), h * 0.5, w * 0.2, 'plain', h * 0.62, '#b8812c')); };
const awning = (g, w, h) => { ground(g, w, h, '#b5622a'); (g.fillStyle = '#dcb27c'); for (let x = 0; x < w; x += 14) g.fillRect(x, 0, 5, h); };

const shutters = (front, list, k, y0 = 0.6, y1 = 2.45, o = 0.05) => list.map(([a, z]) => [front, a, z, floor(k) + y0, floor(k) + y1, o, 'slats']);
const corner = seen(east(0.9, 0)), turn = seen(south(10.2, 0));
const upper = [2, 3, 4];

const bakery = {
  name: 'iroon-polytechniou-h9 bakery', at: AT, seed: 20071, levels: 6, gf: GF, fh: FH, back: 0, first: 1, sun: true, paint: WHITE, slab: [0.3, SLAB], worn: 0.15,
  ring: [[...east(7.28, IN), 1], [...east(1.2, IN), 1], [...south(9.6, IN), 1], [...south(1.7, IN), 1], [...west(10.2, IN), 1], [...west(0, IN), 0], [6.6, -12.2, 0]],
  frames: {
    E: { wall: 0 }, G: { wall: 1 }, S: { wall: 2 }, C: { wall: 3 }, W: { wall: 4 },
    step: { wall: 2, from: [3.5, 0], to: [4.3, 0.9] }, bay: { wall: 2, from: [4.3, 0.9], to: turn }, cut: { wall: 2, from: turn, to: corner },
    side: { wall: 0, from: [-0.3, 0.9], to: [3, 0.9] }, back: { wall: 0, from: [3, 0.9], to: [3, 0] },
    left: { wall: 4, from: [0, 0.9], to: [2.7, 0.9] }, slant: { wall: 4, from: [2.7, 0.9], to: [3.5, 0] },
  },
  storeys: { 0: [[6.08, 'blind']], 1: [[1.8, 'blind']], 2: [[7.9, 'blind']], 3: [[1.3, 'blind']], 4: [[10.2, 'blind']] },
  plain: [
    ...['E', 'G', 'S', 'C', 'W'].map((f) => [f, 0, null, -0.8, GF, 0, 0x6d625a]),
    ...['S', 'C', 'W', 'E'].map((f) => [f, 0, null, GF, floor(2), 0.02, CEMENT, 0.5]),
    ...['step', 'bay', 'left', 'slant'].map((f) => [f, 0, null, GF, floor(2) - 0.2, 0, CEMENT, 0.6]), ...['cut', 'side', 'back'].map((f) => [f, 0, null, 3.8, floor(2) - 0.2, 0, CEMENT, 0.6]),
  ],
  panes: [['S', 0.5, 7.6, 0.05, 2.75, 0.05, BIG, BAKERY, 4], ['W', 0.6, 5.2, 0.05, 2.75, 0.05, BIG, BAKERY, 3], ['W', 5.8, 9.8, 0.05, 2.75, 0.05, BIG, BAKERY, 2], ['E', 0.4, 3.2, 0.05, 2.75, 0.05, BIG, BAKERY, 2], ['E', 4.2, 5.4, 0, 2.5, 0.05, DOOR]],
  boxes: [
    ['S', -1.95, 9.18, 3.75, 4.95, 0, 1.15, BRICK], ['W', 0, 10.9, 3.76, 4.94, 0, 1.15, BRICK], ['S', -1.6, 9.18, 3.72, 3.84, 1.15, 1.24, YELLOW], ['E', -1.3, 6.08, 3.68, 3.82, 0, 1.4, 0x3d3b39],
    ['S', -0.4, 8.1, 3.2, 3.72, 0, 0.3, 0x4a2015], ['S', -0.35, 0.3, -0.8, 3.2, 0, 0.3, 0x8d8378], ['S', 7.7, 8.1, -0.8, 3.2, 0, 0.25, 0x5e554d],
    ['W', 0.2, 6.8, -0.3, 0.16, 3.6, 5.2, 0x8a4436], ['W', 0.35, 6.65, 0.1, 0.19, 3.75, 5.05, 0x8d6a4c],
    // the mill stands higher than the sign, and a picture ends at its frame
    ['S', 3.62, 3.84, 4.95, 5.35, 1.1, 1.18, YELLOW], ['S', 3.25, 4.2, 5.08, 5.17, 1.18, 1.22, YELLOW], ['W', 4.12, 4.34, 4.94, 5.34, 1.1, 1.18, YELLOW],
    ['S', -1.7, 3.95, floor(1) - 0.32, floor(1) + 0.05, 0, 0.95, SLAB], ['W', 3.5, 10.9, floor(1) - 0.31, floor(1) + 0.04, 0, 0.95, SLAB],
    ...[2, 3, 4, 5].flatMap((k) => { const y = floor(k); return [['S', -2.05, 9.2, y - 0.32, y + 0.05, 0, 1.25, SLAB], ['W', 0, 10.9, y - 0.31, y + 0.04, 0, 1.25, SLAB], ['E', -1.3, 6.08, y - 0.3, y + 0.03, 0, 1.25, SLAB]]; }),
    ['E', 3.1, 6, floor(1) - 0.3, floor(1) + 0.03, 0, 1.1, SLAB],
    ['S', 3.4, 4.1, floor(2) + 2.1, floor(2) + 2.6, 0, 0.35, 0xc9c8c2], ['S', 6.2, 6.9, floor(4) + 2.1, floor(4) + 2.6, 0, 0.35, 0xc9c8c2],
    ...[[-1.2, 0.5], [0.9, 1.3], [3.2, 1.1], [5.4, 0.7]].map(([u, l]) => ['S', u, u + l, floor(4) + 0.05, floor(4) + 0.6, 0.85, 1.1, 0x4c6338]),
    ['S', 3.6, 7.4, floor(5) + 0.05, floor(5) + 2.3, -4.6, -1.4, 0x8c857b],
  ],
  rails: [
    ['W', 9.2, 11.8, -0.1, 0.95, 5.4, 'bars', 0x2c4434],
    ['S', -1.65, 3.9, floor(1) + 0.05, 0.85, 0.9, 'bars', IRON], ['W', 3.55, 11.05, floor(1) + 0.05, 0.85, 0.9, 'bars', IRON], ['E', 3.15, 5.95, floor(1) + 0.05, 0.85, 1.05, 'bars', IRON],
    ...[2, 3, 4, 5].flatMap((k) => [['S', -2, 9.15, floor(k) + 0.05, 0.85, 1.2, 'bars', IRON], ['W', 0.05, 12, floor(k) + 0.05, 0.85, 1.2, 'bars', IRON], ['E', -1.25, 6, floor(k) + 0.05, 0.85, 1.2, 'bars', IRON]]),
  ],
  cloths: [['S', 0, 7.7, 3.2, 2.3, 0.75, 0xb5622a], ['W', 0.4, 5.3, 3.4, 2.2, 0.8, 0xb5622a], ['W', 5.6, 10, 3.4, 2.4, 0.6, 0xcfc4b2]],
  boards: [
    ['S', 0.5, 7.3, 3.77, 4.93, 1.18, 'sign', 0.2], ['W', 0.9, 7.7, 3.78, 4.92, 1.18, 'sign', 0.2], ['S', 0.3, 7.5, 3.24, 3.7, 0.33, 'goods', 0.08],
    ['S', 0.02, 7.68, 2.5, 3.16, 0, 'awning', 0, 'cloth'], ['W', 0.42, 5.28, 2.65, 3.36, 0, 'awning', 0, 'cloth'],
    ...[0, 1].flatMap((k) => [...shutters('S', [[0.3, 1.35], [1.85, 2.95]], k), ...shutters('step', [[0.3, 0.9]], k), ...shutters('bay', [[0.7, 1.9], [2.35, 3.6]], k), ...shutters('cut', [[0.2, 0.62], [0.82, 1.24]], k), ...shutters('side', [[1, 2.2]], k), ...shutters('left', [[0.8, 2]], k), ...shutters('W', [[5.4, 6.6], [8.2, 9.3]], k), ...shutters('E', [[4, 5.2]], k, 0.05)]),
    ...upper.flatMap((k) => [...shutters('S', [[0.4, 1.5], [1.9, 3.05]], k), ...shutters('S', [[4.5, 5.6]], k, 0.05), ...shutters('G', [[0.3, 0.8], [1.05, 1.55]], k), ...shutters('W', [[1, 2.2], [4.4, 5.6], [7.8, 9]], k), ...shutters('E', [[1, 2.1], [3.8, 5]], k, 0.05)]),
  ],
  pictures: { slats: [96, 160, slats], sign: [680, 116, sign], goods: [620, 40, goods], awning: [680, 60, awning] },
  glows: [['S', 3.8, 1.4, 4, 3, 2, 1.2], ['W', 5, 1.4, 4, 3, 2, 1.2]],
  street: [['clear', 'W', 6, 4, 6.5, 'tree'], ['mulberry', 'W', 5.6, 4.4, 0.75], ['bush', 'W', 2.6, 4.4, 1.4], ['bush', 'W', 0.9, 4.4, 1.4], ['bollard', 'W', 1.2, 5.7], ['bollard', 'W', 3.4, 5.7]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '-15_44': { 20071: bakery } };
