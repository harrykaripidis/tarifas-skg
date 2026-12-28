// Λακωνίας, the cream block between two side streets. Measured on Mapillary 1030172087844370, 364884751935266, 658823921903453, 926832214681684 and 370356301615280 (January 2022).
// The middle of the long front is hidden by trees and cars in every photo: only what shows between them is drawn there.
import { BIG, DOOR, SHOP, SMALL, WINDOW, ground, plate } from './draw.js';

const AT = [2575, -1741];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

/** Shop windows behind a folding lattice. */
const lattice = (bars) => (g, w, h) => {
  ground(g, w, h, '#b9b6a6'); const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#d2cfbd'), f.addColorStop(1, '#8f9184'), (g.fillStyle = f), g.fillRect(5, 8, w - 10, h - 14);
  (g.strokeStyle = '#6d6a62'), (g.lineWidth = 1.6), g.beginPath();
  for (let x = -h; x < w + h; x += 15) g.moveTo(x, 0), g.lineTo(x + h * 0.8, h), g.moveTo(x + h * 0.8, 0), g.lineTo(x, h);
  g.stroke(), (g.fillStyle = '#6b3a33'); for (let k = 0; k <= bars; k++) g.fillRect(((w - 6) * k) / bars, 0, 6, h);
  (g.fillStyle = '#6f6c66'), g.fillRect(0, 0, w, 7);
};
const slats = (g, w, h) => { ground(g, w, h, '#5f4334'); (g.fillStyle = '#3e2a20'); for (let y = 4; y < h; y += 7) g.fillRect(0, y, w, 2.5); };
const fan = (g, w, h) => { ground(g, w, h, '#e2e1db'); (g.strokeStyle = '#8d8f8c'), (g.lineWidth = 2); for (const k of [0.38, 0.27, 0.15]) g.beginPath(), g.arc(w * 0.4, h * 0.5, h * k, 0, 7), g.stroke(); (g.fillStyle = '#a9aba7'), g.fillRect(w * 0.76, h * 0.12, 2, h * 0.76); };
/** Low windows of the basement with yellow curtains. */
const curtains = (n) => (g, w, h) => {
  ground(g, w, h, '#dcd8cc');
  for (let k = 0; k < n; k++) { const x = (w * k) / n + 5, b = w / n - 10; (g.fillStyle = '#b9ac3a'), g.fillRect(x, 6, b, h - 12), (g.fillStyle = 'rgba(80,70,10,.3)'); for (let q = 4; q < b; q += 9) g.fillRect(x + q, 6, 3, h - 12); }
};
const scribble = (seed, col, wide) => (g, w, h) => {
  const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = wide), (g.lineCap = 'round');
  for (let x = w * 0.05; x < w * 0.9; x += w * 0.13) g.beginPath(), g.moveTo(x, h * (0.2 + 0.6 * r())), g.bezierCurveTo(x + w * 0.1 * r(), h * r(), x + w * 0.12 * r(), h * r(), x + w * 0.1, h * (0.2 + 0.6 * r())), g.stroke();
};
const panels = (g, w, h) => {
  ground(g, w, h, '#8d897d'); (g.fillStyle = '#68655c'); for (let k = 0; k <= 4; k++) g.fillRect(((w - 5) * k) / 4, 0, 5, h);
  g.save(), g.translate(w * 0.28, h * 0.3), scribble(23, '#2c2f2e', 4)(g, w * 0.42, h * 0.5), g.restore();
};
/** The lit shop: its sign cannot be read, so it is only light and strokes. */
const neon = (g, w, h) => { ground(g, w, h, '#5a1c18'); const r = dice(9); (g.fillStyle = '#ff5a48'); for (let x = 14; x < w - 24; x += 24) g.fillRect(x, h * 0.3, 8 + 9 * r(), h * 0.4); (g.fillStyle = '#e9d24a'), g.fillRect(w * 0.72, h * 0.12, w * 0.07, h * 0.76); };

const CREAM = 0xf0d8ac, SALMON = 0xdfae8c, PEACH = 0xe0b795, WHITE = 0xddd8cb, IRON = 0xd8d2c4, TEAL = 0x2b8088, CANVAS = 0xd9d5c8, SAND = 0xc9a878;
const GF = 4.5, FH = 3.2, ROOF = GF + 3 * FH, up = [0, 1, 2].map((k) => GF + FH * k);
const COOL = [['E', 2.2, 2.5], ['E', 5.15, 3], ['E', 13.1, 2.7], ['W', 0.7, 3.2], ['E', 1, GF + 0.3]];
const BLINDS = [
  ...[[0.8, 1.8], [3.9, 5], [6.2, 7.2], [8.8, 9.9], [11.4, 12.6], [14.2, 15.2]].map(([a, z]) => ['E', a, z, 2.6, 3.7]), ...[[7.6, 8.4], [11.2, 12.1], [12.9, 13.7]].map(([a, z]) => ['E', a, z, 0.7, 1.6]),
  ['L', 3, 3.85, 2.3, 3.4], ['W', 2.35, 3.9, 2.1, 3.5], ['W', 6.4, 7.8, 1.45, 3.6], ['W', 10, 11.5, 2.2, 3.6],
];

// The scrawl is of thin strips, since a picture would show its edge on the worn wall.
const r = dice(5), scrawl = [0.8, 1.2, 1.6, 2, 2.9, 3.3, 9.2, 9.6, 10.6, 11, 11.5, 12].flatMap((u) => { const y = 1.25 + 0.15 * r(), h = 0.35 + 0.2 * r(), low = y + h * r(); return [['W', u, u + 0.04, y, y + h, 0, 0.012, 0x4a4641], ['W', u + 0.04, u + 0.28, low, low + 0.04, 0, 0.012, 0x4a4641]]; });

const house = {
  name: 'lakonias-h1 cream', at: AT, seed: 20784, levels: 5, gf: GF, fh: FH, back: 1, first: 1, sun: true, paint: CREAM, slab: [0.26, PEACH],
  ring: [[2.3, -14.7, 2], [0.7, -12.6, 2], [3.5, -10.5, 2], [4.5, -11.9, 2], [7.9, -9.4, 2], [10.9, -12.9, 0], [22.5, -3.7, 1], [13.2, 9.2, 1], [-12.2, -9.6, 1], [-4.5, -19.8, 0]],
  frames: { E: { wall: 6 }, L: { wall: 7 }, W: { wall: 8 } },
  flats: { rail: 'ornate', iron: IRON, cloth: false },
  storeys: {
    6: [[3.9, 'blind'], [9.9, 'flats'], [15.87, 'flats']],
    7: [[0.2, 'blind'], [3.4, 'flats', { tint: SALMON }], [7, 'blind'], [13.8, 'flats'], [20.6, 'flats'], [27.6, 'flats'], [31.58, 'blind']],
    8: [[3, 'blind'], [12.3, 'flats', { tint: SALMON }], [12.82, 'blind']],
  },
  plain: [['E', 0, null, -0.8, GF, 0, CREAM], ['L', 0, 5.2, -0.8, GF, 0, CREAM], ['L', 5.2, 28.2, -0.8, GF, 0, 0xcfc3a8], ['L', 28.2, null, -0.8, GF, 0, CREAM], ['W', 0, null, -0.8, GF, 0, CREAM, 0.4]],
  panes: [
    ['L', 1.8, 2.5, -0.1, 1.75, 0.07, DOOR], ['L', 5.6, 8.4, 0.2, 2.3, 0.05, BIG, SMALL, 2], ['L', 9.6, 12.4, 0.2, 2.3, 0.05, SHOP, SMALL, 2], ['L', 24.3, 27.8, 0.35, 2.2, 0.05, SHOP, SMALL, 3],
    ...up.flatMap((y, k) => [['E', 0.8, 1.9, y + 0.95, y + 2.3, 0.04, WINDOW, 0, 1, k + 1], ['L', 4, 4.9, y + 0.95, y + 2.3, 0.04, WINDOW, 0, 1, k + 1], ['W', 1.35, 2.6, y + 0.9, y + 2.3, 0.04, WINDOW, 0, 1, k + 1]]),
    ['E', 9.2, 9.9, -0.1, 2, 0.05, DOOR],
  ],
  boxes: [
    ...scrawl,
    ...BLINDS.map(([f, a, z, y0, y1]) => [f, a - 0.09, z + 0.09, y0 - 0.09, y1 + 0.09, 0, 0.04, WHITE]), ...COOL.map(([f, u, y]) => [f, u, u + 0.85, y, y + 0.6, 0.05, 0.38, 0xe2e1db]),
    ['E', 0, 6.5, 1.75, 1.95, 0, 0.1, WHITE],
    ['L', 0.3, 2.6, -0.8, 4.1, 0, 0.03, SALMON], ['L', 0.42, 1.28, 1.35, 3.63, 0.03, 0.05, WHITE], ['L', 0.25, 1.75, 1.15, 1.33, 0, 0.6, PEACH], ['L', 1.7, 2.65, 1.8, 1.92, 0, 0.35, WHITE],
    ...[5.2, 8.6, 12.6, 16.4, 20.2, 23.8].map((u) => ['L', u, u + 0.4, -0.8, 3.2, 0, 0.12, 0xb9b19d]),
    ['W', 6.2, 8, 1.2, 1.38, 0, 0.5, PEACH], ['W', 5, 12.6, 1.02, 1.12, 0, 0.08, WHITE],
    ['W', 0.15, 0.27, -0.8, ROOF, 0, 0.12, 0xd6c49f],
    ['E', 0, 15.87, ROOF, ROOF + 0.22, 0, 0.6, PEACH], ['L', 0, 31.58, ROOF + 0.01, ROOF + 0.21, 0, 0.6, PEACH], ['W', 0, 12.82, ROOF, ROOF + 0.22, 0, 0.6, PEACH],
  ],
  rails: [['L', 0.28, 1.72, 1.33, 0.85, 0.56, 'ornate', IRON], ['W', 6.23, 7.97, 1.38, 0.8, 0.46, 'ornate', IRON], ['E', 0.2, 15.7, ROOF + 0.22, 0.9, 0.1, 'bars', IRON]],
  cloths: [
    ['W', 3.2, 12.1, GF + FH - 0.15, 1.7, 1.5, TEAL], ['W', 3.2, 12.1, ROOF - 0.1, 1.5, 0.35, 0xb7a79c],
    ['L', 0.4, 3.3, GF + 2 * FH - 0.15, 1.4, 1.3, CANVAS], ['L', 0.4, 3.3, ROOF - 0.1, 1.4, 1.3, CANVAS],
    ...up.flatMap((y, k) => [[7.2, 13.6], [14, 20.4], [20.8, 27.4]].map(([a, z], i) => ['L', a, z, y + FH - 0.15, 1.5, [1.2, 0.6, 1.4][(k + i) % 3], CANVAS])),
    ['E', 4.1, 9.7, ROOF - 0.1, 1.6, 1.2, SAND], ['E', 10.1, 15.7, ROOF - 0.1, 1.6, 1.1, 0xd0a578],
  ],
  hedges: [['W', 3.2, 6, GF + FH, 0.7]],
  boards: [
    ...BLINDS.map((b) => [...b, 0.06, 'lakonias-h1 blind']), ['L', 0.45, 1.25, 1.35, 3.6, 0.07, 'lakonias-h1 blind'], ...COOL.map(([f, u, y]) => [f, u, u + 0.85, y, y + 0.6, 0.4, 'lakonias-h1 cooler']),
    ['E', 0.4, 3.1, -0.3, 1.72, 0.06, 'lakonias-h1 lattice'], ['E', 3.7, 6.2, -0.3, 1.72, 0.06, 'lakonias-h1 lattice'],
    ['W', 5.2, 12.5, 0.4, 1, 0.05, 'lakonias-h1 curtains'], ['L', 0.35, 1.65, 0.1, 1, 0.06, 'lakonias-h1 curtain'], ['L', 2.9, 4.8, 0.3, 1.5, 0.05, 'lakonias-h1 glass'],
    ['W', 12, 12.6, 3.75, 4.1, 0.05, 'lakonias-h1 plate'], ['L', 2.62, 2.92, 3.55, 3.75, 0.05, 'lakonias-h1 plate'],
    ['L', 13.2, 16.2, 0, 2.4, 0.05, 'lakonias-h1 panels'], ['L', 17, 20, 0, 2.4, 0.05, 'lakonias-h1 panels'], ['L', 20.8, 23.6, 0, 2.4, 0.05, 'lakonias-h1 panels'], ['L', 28.4, 31.1, 0, 2.3, 0.05, 'lakonias-h1 panels'],
    ['L', 24.4, 27.6, 2.3, 2.7, 0.12, 'lakonias-h1 neon', 0.6],
  ],
  pictures: {
    'lakonias-h1 lattice': [300, 224, lattice(3)], 'lakonias-h1 blind': [120, 120, slats], 'lakonias-h1 cooler': [90, 64, fan], 'lakonias-h1 curtains': [600, 60, curtains(5)], 'lakonias-h1 curtain': [140, 96, curtains(1)], 'lakonias-h1 glass': [200, 126, (g, w, h) => { ground(g, w, h, '#d8d4c8'); (g.fillStyle = '#5f6d68'); for (let k = 0; k < 2; k++) g.fillRect(8 + (w / 2 - 2) * k, 8, w / 2 - 14, h - 16); }],
    'lakonias-h1 plate': plate(70, 40, '#2f6b9a', [['▬▬▬▬', 0.35, 'plain', 11, '#e8eef2'], ['▬▬▬', 0.7, 'plain', 9, '#e8eef2']]),
    'lakonias-h1 panels': [300, 240, panels], 'lakonias-h1 neon': [320, 40, neon],
  },
  glows: [['L', 26, 1.3, 3, 2, 1.8, 1]],
  street: [
    ['clear', 'L', 4.9, 2, 1.5, 'tree'], ['clear', 'L', 12.6, 1.9, 1.5, 'tree'],
    ...[4.7, 7.6, 11, 15.6, 20.5, 24.8, 28.3].map((u) => ['orange', 'L', u, 2, 1.15]), ['mulberry', 'W', 8.6, 2, 0.7],
  ],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '28_19': { 20784: house } };
