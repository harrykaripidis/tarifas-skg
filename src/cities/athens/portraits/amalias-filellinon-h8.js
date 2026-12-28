// The old rounded house on Φιλελλήνων at the pedestrian lane, near Αμαλίας. Mapillary 1964207510435259, 183281680688189, 1267290804057487 (April 2022) and 142513678289842 (March 2022).
// The map has a sharp corner; the photographs show it round with the entrance in the middle of the curve, hence the three short walls C3, C2 and C1.
// The house itself has no shop: the umbrellas belong to the place across the lane.
import { ground } from './draw.js';

const AT = [-117, 296];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const CREAM = 0xe6d5ac, BROWN = 0xa8927a, SLAB = 0xb5a184, BASE = 0xb9aa8d, IRON = 0x34302d, MARBLE = 0xe6e3db;
const G = 4.9, H = 3.85, TOP = G + 3 * H;

const shutter = (g, w, h) => {
  ground(g, w, h, '#4a3a30'); (g.fillStyle = '#75594a'), g.fillRect(6, 6, w / 2 - 8, h - 12), g.fillRect(w / 2 + 2, 6, w / 2 - 8, h - 12);
  (g.fillStyle = '#4f3c32'); for (let y = 12; y < h - 10; y += 7) g.fillRect(10, y, w / 2 - 16, 3), g.fillRect(w / 2 + 6, y, w / 2 - 16, 3);
};
const flutes = (g, w, h) => { ground(g, w, h, '#b7a47f'); (g.fillStyle = '#8b7a5e'); for (let x = 5; x < w; x += 12) g.fillRect(x, 5, 4, h - 10); };
function door(g, w, h) {
  ground(g, w, h, '#d9d2c2'); const Y = (y) => h - (y / 3.7) * h;
  (g.fillStyle = '#39403f'), g.fillRect(w * 0.03, Y(3.1), w * 0.11, h * 0.62), g.fillRect(w * 0.86, Y(3.1), w * 0.11, h * 0.62);
  (g.fillStyle = '#59625f'), g.beginPath(), g.moveTo(w * 0.19, h), g.lineTo(w * 0.19, Y(3.2)), g.quadraticCurveTo(w * 0.5, Y(3.95), w * 0.81, Y(3.2)), g.lineTo(w * 0.81, h), g.fill();
  (g.fillStyle = '#7d8a88'), g.fillRect(w * 0.23, Y(3.2), w * 0.25, h * 0.15), g.fillRect(w * 0.52, Y(3.2), w * 0.25, h * 0.15);
  for (const x of [0.22, 0.51]) {
    (g.fillStyle = '#2d3231'), g.fillRect(w * x, Y(2.5), w * 0.27, h * 0.66), (g.fillStyle = '#7b3d38'), g.fillRect(w * (x + 0.04), Y(2.3), w * 0.19, h * 0.36);
    (g.fillStyle = '#23282a'); for (let k = 0; k < 6; k++) g.fillRect(w * (x + 0.04 + 0.037 * k), Y(2.4), 3, h * 0.4); for (const y of [2.3, 1.7, 1.1]) g.fillRect(w * (x + 0.02), Y(y), w * 0.23, 4);
  }
}
function base(g, w, h) {
  ground(g, w, h, '#aa9d85'); const r = dice(23);
  (g.fillStyle = 'rgba(70,60,48,.2)'); for (let k = 0; k < 24; k++) g.fillRect(w * r(), h * r() * 0.6, 8 + 40 * r(), h * 0.5);
  for (const x of [0.12, 0.42, 0.72]) { (g.fillStyle = '#2f2d2a'), g.fillRect(w * x, h * 0.32, w * 0.13, h * 0.45), (g.fillStyle = '#6d675c'); for (let k = 1; k < 9; k++) g.fillRect(w * (x + 0.0145 * k), h * 0.32, 2, h * 0.45); }
  for (const [x, col] of [[0.02, '#a63f36'], [0.28, '#26272a'], [0.57, '#32698f'], [0.87, '#26272a']]) {
    (g.strokeStyle = col), (g.lineWidth = 3), g.beginPath(), g.moveTo(w * x, h * 0.6); for (let k = 1; k < 9; k++) g.quadraticCurveTo(w * (x + 0.012 * k), h * (0.1 + 0.8 * r()), w * (x + 0.012 * k + 0.005), h * (0.25 + 0.5 * r())); g.stroke();
  }
}
/** Tall casements with a light above; the game's own windows leave too much wall round them for these narrow groups. */
const glass = (n) => (g, w, h) => {
  ground(g, w, h, '#d8cfb8'); const b = (w - 8) / n;
  for (let k = 0; k < n; k++) for (const [y, a] of [[6, h * 0.2], [h * 0.2 + 12, h * 0.8 - 18]]) { const f = g.createLinearGradient(0, y, w, y + a); f.addColorStop(0, '#6d7c82'), f.addColorStop(1, '#2b3337'), (g.fillStyle = f), g.fillRect(6 + b * k, y, b - 4, a); }
};
const grille = (g, w, h) => { ground(g, w, h, '#33302c'); (g.strokeStyle = '#8b8373'), (g.lineWidth = 2), g.beginPath(); for (let x = 5; x < w; x += 10) g.moveTo(x, 0), g.lineTo(x, h); g.moveTo(0, h / 2), g.lineTo(w, h / 2), g.stroke(); };
const blue = (g, w, h) => { ground(g, w, h, '#2a5f9e'); (g.fillStyle = '#dfe7ee'); for (const [y, a] of [[0.24, 0.3], [0.48, 0.7], [0.74, 0.6]]) g.fillRect(w * (0.5 - a / 2), h * y, w * a, 4); };

/** Three windows in a group, the middle one a door; c is the middle, o the wall they are in. */
const triple = (f, c, k, o) => { const y = G + k * H; return [[f, c - 0.62, c + 0.62, y + 0.1, y + 3.1, o, 'wide'], [f, c - 1.62, c - 1, y + 0.85, y + 3.1, o, 'slim'], [f, c + 1, c + 1.62, y + 0.85, y + 3.1, o, 'slim']]; };
const LBAY = 7.4, FBAY = 1.75, FAR = 13.1;
const singles = [['L', 1.5], ['L', 3.9], ['F', 5], ['F', 7.4], ['F', 9.7]];
const shut = new Set(['L1.52', 'F52', 'F7.42', 'F9.70']);
const up = singles.flatMap(([f, c]) => [0, 1, 2].map((k) => [f, c, k]));
/** A balcony that goes round: how far each wall's piece must reach past its ends so that they meet a metre out. */
const ROUND = [['L', LBAY - 2.35, 11.06], ['C3', -0.05, 2.9], ['C2', -0.21, 4.54], ['C1', -0.28, 2.2], ['F', -0.08, 3.95]];
const EAVE = [['L', 0, 11.06], ['C3', -0.05, 2.9], ['C2', -0.21, 4.54], ['C1', -0.28, 2.2], ['F', -0.08, 16.53]];
const seats = [[9.4, 9.2], [11.8, 9.4], [5.4, 9.2], [7.6, 9.4]];

const old = {
  name: 'amalias-filellinon-h8 round', at: AT, seed: 18132, levels: 4, gf: G, fh: H, back: 0, first: 9, paint: CREAM, slab: [0.2, SLAB],
  ring: [[9.7, -22.8, 1], [7.81, -6.37, 1], [7.23, -4.33, 1], [4.09, -1.45, 1], [1.54, -0.61, 1], [-9.2, 1.8, 2], [-9.2, -9.5, 2], [-0.4, -11, 2], [3.3, -22.9, 0]],
  frames: { F: { wall: 0 }, C1: { wall: 1 }, C2: { wall: 2 }, C3: { wall: 3 }, L: { wall: 4 }, W: { wall: 5 }, Y: { wall: 6 }, Z: { wall: 7 } },
  storeys: { 0: [[16.54, 'blind']], 1: [[2.12, 'blind']], 2: [[4.26, 'blind']], 3: [[2.68, 'blind']], 4: [[11.01, 'blind']], 5: [[11.3, 'blind']], 6: [[8.93, 'blind']], 7: [[12.46, 'blind']] },
  worn: { F: 0.5, C1: 0.25, C2: 0.2, C3: 0.2, L: 0.3 },
  plain: [...['F', 'C1', 'C2', 'C3', 'L', 'W', 'Y', 'Z'].map((f) => [f, 0, null, -0.8, G, 0, 0xe2d2ab, f === 'F' ? 0.45 : 0.2]),
    ['F', 3.7, 11.2, G + 2 * H - 0.4, TOP, 0.02, BROWN, 0.6], ['F', 11.2, 16.5, G + 1.6 * H, TOP, 0.02, BROWN, 0.65], ['L', 0, 4.9, G + 2 * H, TOP, 0.02, 0xc0a486, 0.4]],
  boxes: [
    ...[['L', LBAY], ['F', FBAY], ['F', FAR]].map(([f, c]) => [f, Math.max(0.01, c - 1.95), c + 1.95, G, G + 2 * H - 0.2, 0, 0.35, CREAM]),
    ...[['L', LBAY], ['F', FBAY], ['F', FAR]].flatMap(([f, c]) => [0, 1].flatMap((k) => [-1.8, -0.81, 0.81, 1.8].map((d) => [f, c + d - 0.13, c + d + 0.13, G + k * H + 0.1, G + k * H + 3.25, 0.35, 0.45, 0xcdb98f]))),
    ...[0, 1].flatMap((k) => ROUND.map(([f, a, z], n) => [f, a, z, G + k * H - 0.2 + 0.004 * n, G + k * H + 0.004 * n, 0, 1, SLAB])),
    ...[['L', LBAY], ['F', FBAY], ['F', FAR]].map(([f, c]) => [f, c - 1.95, c + 1.95, G + 2 * H - 0.2, G + 2 * H, 0, 0.95, SLAB]),
    ...[0, 1].map((k) => ['F', FAR - 2.05, FAR + 2.05, G + k * H - 0.2, G + k * H, 0, 0.7, SLAB]),
    ...EAVE.map(([f, a, z], n) => [f, a, z, TOP - 0.05 + 0.004 * n, TOP + 0.22 + 0.004 * n, 0, 1, 0x857461]),
    ['L', 1, 14, TOP + 0.2, TOP + 1.9, -6, -2, 0xe2e1dc],
    ['L', 0, 9.7, -0.8, 1.15, 0, 0.12, BASE], ['L', 0, 9.8, 1.15, 1.3, 0, 0.32, 0xd5c7a8], ['F', 0, 16.5, -0.8, 1.15, 0, 0.1, BASE], ['F', 0, 16.5, 1.15, 1.3, 0, 0.2, 0xb9aa8d],
    ['C1', 0, 2.1, -0.8, 1.15, 0, 0.1, BASE], ['C1', 0, 2.1, 1.15, 1.3, 0, 0.2, 0xb9aa8d],
    ['C2', 0.15, 0.95, -0.8, 0.85, 0, 0.4, MARBLE], ['C2', 3.31, 4.11, -0.8, 0.85, 0, 0.4, MARBLE], ['C2', 0.1, 4.16, 3.72, 4.05, 0, 0.45, MARBLE],
    ...[[2.2, 0x2f9c8a], [3, 0x3aa08d], [6.4, 0xc9672f], [7.2, 0xc9672f], [8, 0xb85f31]].flatMap(([u, col]) => [['L', u, u + 0.6, 1.3, 1.46, 0.1, 0.3, col], ['L', u + 0.04, u + 0.56, 1.46, 1.68, 0.12, 0.28, 0x54753a]]),
    ...[8, 11.8].flatMap((u) => [[1.8, 2.5, 2.6], [1.15, 2.6, 2.78], [0.5, 2.78, 2.93]].map(([a, y0, y1]) => ['L', u - 1 - a, u - 1 + a, y0, y1, 9.3 - a, 9.3 + a, 0xcbc6b8])),
    ...seats.flatMap(([u, o]) => [-0.85, 0.6].map((d) => ['L', u + d, u + d + 0.4, 0.4, 0.46, o - 0.2, o + 0.2, 0x3a332d])),
    ...seats.flatMap(([u, o]) => [-0.87, 0.98].map((d) => ['L', u + d, u + d + 0.04, 0, 0.88, o - 0.2, o + 0.2, 0x3a332d])),
  ],
  rounds: [
    ...[0.36, 0.76, 3.5, 3.9].map((u) => ['C2', u, 0.2, 0.15, 0.85, 3.72, MARBLE]),
    ...[7, 10.8].map((u) => ['L', u, 9.3, 0.05, 0, 2.5, 0x5b5148]),
    ...seats.flatMap(([u, o]) => [['L', u, o, 0.38, 0.72, 0.76, 0x4b4038], ['L', u, o, 0.04, 0, 0.72, 0x2e2b29]]),
  ],
  rails: [
    ...[0, 1].flatMap((k) => ROUND.map(([f, a, z]) => [f, a, z, G + k * H + 0.02, 0.95, 0.94, 'bars', IRON])),
    ...[['L', LBAY], ['F', FBAY], ['F', FAR]].map(([f, c]) => [f, c - 1.9, c + 1.9, G + 2 * H, 0.95, 0.89, 'bars', IRON]),
    ...[0, 1].map((k) => ['F', FAR - 0.7, FAR + 0.7, G + k * H, 0.95, 0.62, 'bars', IRON]),
    ['L', 6.3, 8.6, 1.3, 0.9, 0.31, 'ornate', 0x6b5a4a], ['F', FBAY - 0.8, FBAY + 0.8, 1.3, 0.8, 0.19, 'bars', IRON], ['F', FAR - 0.8, FAR + 0.8, 1.3, 0.8, 0.19, 'bars', IRON],
  ],
  boards: [
    ...[0, 1].flatMap((k) => [...triple('L', LBAY, k, 0.39), ...triple('F', FBAY, k, 0.39), ...triple('F', FAR, k, 0.39)]), ...triple('F', FBAY, 2, 0.05), ...triple('F', FAR, 2, 0.05), ...triple('L', LBAY, 2, 0.05),
    ...[0, 1].flatMap((k) => triple('C2', 2.13, k, 0.05)),
    ...up.filter(([f, c, k]) => !shut.has(f + c + k)).map(([f, c, k]) => [f, c - 0.55, c + 0.55, G + k * H + 1, G + k * H + 3, 0.05, 'wide']),
    ...up.filter(([f, c, k]) => shut.has(f + c + k)).map(([f, c, k]) => [f, c - 0.55, c + 0.55, G + k * H + 1, G + k * H + 3, 0.05, 'shutter']),
    ...up.map(([f, c, k]) => [f, c - 0.55, c + 0.55, G + k * H + 0.1, G + k * H + 0.95, 0.05, 'flutes']),
    ['C2', 1.5, 2.76, G + 2 * H + 0.9, G + 2 * H + 3, 0.05, 'shutter'], ['C2', 0.5, 1.12, G + 2 * H + 0.9, G + 2 * H + 3, 0.05, 'shutter'], ['C2', 3.14, 3.76, G + 2 * H + 0.9, G + 2 * H + 3, 0.05, 'shutter'], ['C2', 0.5, 3.76, G + 2 * H + 0.2, G + 2 * H + 0.8, 0.05, 'flutes'],
    ...[['L', 1.6], ['L', 4.2], ['F', FBAY], ['F', 5], ['F', 7.4], ['F', 9.7], ['F', FAR]].map(([f, c]) => [f, c - 0.55, c + 0.55, 1.65, 4.05, 0.05, 'shutter']), ['L', 6.85, 8.05, 1.32, 4.1, 0.05, 'shutter'],
    ['C2', 0.96, 3.3, 0, 3.7, 0.05, 'door'],
    ['F', 0.05, 8.25, 0.02, 1.13, 0.13, 'base'], ['F', 8.27, 16.45, 0.02, 1.13, 0.13, 'base'],
    ...[1.6, 4.2, 7.4].map((c) => ['L', c - 0.75, c + 0.75, 0.3, 0.95, 0.15, 'grille']),
    ['C3', 0.7, 1.25, 3.05, 3.4, 0.05, 'blue'],
  ],
  pictures: { shutter: [120, 230, shutter], wide: [120, 260, glass(2)], slim: [64, 230, glass(1)], flutes: [120, 90, flutes], door: [260, 410, door], base: [700, 95, base], grille: [150, 65, grille], blue: [66, 42, blue] },
  street: [
    ['clear', 'F', -1.2, 2.3, 1.5, 'tree'], ['clear', 'F', 17.8, 3.2, 1.5, 'tree'],
    ['orange', 'F', 9.1, 2.3, 1.2], ['bush', 'L', 5.4, 0.9, 0.6],
  ],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_28': { 18132: old } };
