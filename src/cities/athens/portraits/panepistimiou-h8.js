// The block of the Αρσάκειο on Πανεπιστημίου with Αρσάκη. Measured on Mapillary 296566262638803, 949029165780994, 4850414755057739, 337358408272931 and 410249130439744 (Πανεπιστημίου, April 2022),
// 681703929817218 and 140944231784019 (Αρσάκη, April 2022) and 941322897212241 (January 2023).
// The photographs place the front some 10% shorter than the map; the ring of the map is kept, and everything on it is spread to match.
import { ground } from './draw.js';

const AT = [-316, -707];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const CREAM = 0xd9d2c0, TRIM = 0xe0d9c8, SHADE = 0xbfb7a4, YELLOW = 0xdabd80, TAN = 0xb3a68c, PLINTH = 0xa99c8c, IRON = 0x4a4f52;

const strokes = (g, x, y, w, h, n, col) => { const r = dice(7 + n); g.fillStyle = col; for (let k = 0; k < n; k++) g.fillRect(x, y + (h * k) / n, w * (0.45 + 0.55 * r()), (h / n) * 0.55); };
/** A shut shop: pale panel over the door, dark leaves behind a grille, now and then white sheets on them. */
const shut = (leaves, sheet) => (g, w, h) => {
  ground(g, w, h, '#23282a'); (g.fillStyle = '#7f897b'), g.fillRect(4, h * 0.08, w - 8, h * 0.09); (g.fillStyle = '#3a4340'); for (let k = 1; k < 4; k++) g.fillRect((w * k) / 4 - 1, h * 0.08, 3, h * 0.09);
  (g.strokeStyle = 'rgba(150,158,152,.22)'), (g.lineWidth = 1), g.beginPath(); for (let x = -h; x < w; x += 8) g.moveTo(x, h * 0.19), g.lineTo(x + h * 0.81, h), g.moveTo(x + h * 0.81, h * 0.19), g.lineTo(x, h); g.stroke();
  if (sheet) (g.fillStyle = '#a9aca8'), g.fillRect(w * 0.34, h * 0.42, w * 0.56, h * 0.44), strokes(g, w * 0.38, h * 0.45, w * 0.2, h * 0.38, 7, '#2b2d2e'), (g.strokeStyle = '#2b2d2e'), (g.lineWidth = 2), g.beginPath(), g.moveTo(w * 0.62, h * 0.5), g.lineTo(w * 0.86, h * 0.78), g.moveTo(w * 0.84, h * 0.52), g.lineTo(w * 0.64, h * 0.76), g.stroke();
  (g.fillStyle = '#4a544f'); for (let k = 0; k <= leaves; k++) g.fillRect(((w - 6) * k) / leaves, h * 0.17, 6, h * 0.83); g.fillRect(0, h * 0.17, w, 5), g.fillRect(0, h * 0.95, w, h * 0.05);
};
/** The arcade seen from the street: rows of pillars that run to a bright end. */
function arcade(g, w, h) {
  ground(g, w, h, '#17181a'); const cx = w * 0.45, cy = h * 0.62;
  (g.fillStyle = '#6e5a2f'), g.beginPath(), g.moveTo(w * 0.04, h), g.lineTo(cx - w * 0.05, cy + h * 0.1), g.lineTo(cx + w * 0.05, cy + h * 0.1), g.lineTo(w * 0.9, h), g.fill();
  for (let k = 0; k < 7; k++) { const t = 0.72 ** k, a = w * 0.47 * t, b = w * 0.035 * t; for (const s of [-1, 1]) (g.fillStyle = k % 2 ? '#3b3630' : '#4a443b'), g.fillRect(cx + s * a - b, cy - h * 0.58 * t, 2 * b, h * 0.96 * t); }
  (g.fillStyle = '#c9d0cf'), g.fillRect(cx - w * 0.045, cy - h * 0.1, w * 0.09, h * 0.16), (g.strokeStyle = '#4e5453'), (g.lineWidth = 2); for (let k = 1; k < 4; k++) g.beginPath(), g.arc(cx, cy - h * 0.1, w * 0.045 * k, Math.PI, 0), g.stroke();
}
const mesh = (g, w, h) => { ground(g, w, h, '#1d1c1b'); (g.fillStyle = '#4a4138'); for (let x = 0; x < w; x += 9) g.fillRect(x, 0, 2, h); for (let y = 0; y < h; y += 9) g.fillRect(0, y, w, 1.5); };
/** One length of the canopy: milky sheets, three by two, in a thin frame. */
function sheets(g, w, h) {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#565759'), f.addColorStop(0.5, '#48494c'), f.addColorStop(1, '#3a3a3d'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = 'rgba(200,208,214,.12)'), g.fillRect(w * 0.36, 0, w * 0.27, h * 0.52); (g.fillStyle = '#74787a'); for (let k = 0; k <= 3; k++) g.fillRect(((w - 4) * k) / 3, 0, 4, h); g.fillRect(0, h * 0.52, w, 4), g.fillRect(0, 0, w, 4), g.fillRect(0, h - 5, w, 5);
}
function ionic(g, w, h) {
  ground(g, w, h, '#ddd6c5'); (g.fillStyle = '#b3aa96'), g.fillRect(0, h * 0.2, w, 3), g.fillRect(w * 0.3, h * 0.62, w * 0.4, 3);
  for (const x of [0.2, 0.8]) for (const [r, c] of [[0.36, '#a89f8b'], [0.29, '#e4ddcd'], [0.17, '#a89f8b'], [0.1, '#e4ddcd']]) (g.fillStyle = c), g.beginPath(), g.arc(w * x, h * 0.58, h * r, 0, 7), g.fill();
}

/** A tall window: a pale panel over and under it, blue-grey glass in four parts between. */
const casement = (leaves) => (g, w, h) => {
  ground(g, w, h, '#a3a797'); (g.fillStyle = '#868b7d'), g.fillRect(w * 0.1, h * 0.86, w * 0.8, h * 0.11), g.fillRect(w * 0.1, h * 0.03, w * 0.8, h * 0.08);
  const f = g.createLinearGradient(0, h * 0.14, w * 0.5, h * 0.83); f.addColorStop(0, '#62707e'), f.addColorStop(1, '#2c343d'), (g.fillStyle = f), g.fillRect(0, h * 0.14, w, h * 0.69);
  (g.fillStyle = '#b9bcae'); for (let k = 0; k <= leaves; k++) g.fillRect(((w - 6) * k) / leaves, h * 0.14, 6, h * 0.69); g.fillRect(0, h * 0.13, w, 5), g.fillRect(0, h * 0.35, w, 5), g.fillRect(0, h * 0.82, w, 5);
};
const low = (leaves) => (g, w, h) => { ground(g, w, h, '#33383b'); (g.fillStyle = '#4d565c'), g.fillRect(0, h * 0.3, w, h * 0.35); (g.fillStyle = '#7d8078'); for (let k = 0; k <= leaves; k++) g.fillRect(((w - 4) * k) / leaves, 0, 4, h); g.fillRect(0, h - 5, w, 5); (g.fillStyle = 'rgba(0,0,0,.45)'), g.fillRect(0, 0, w, h * 0.16); };

const LOW = [8.4, 12.3], HIGH = [13.4, 17.1], FLOORS = [LOW, HIGH];
const PILLARS = [1.9, 7.4, 10.7, 18.4, 21.9, 29.6, 32.9, 38.4], SINGLE = [9.65, 13, 15.05, 17.1, 20.75, 24.4, 26.45, 28.5, 31.85], TRIPLE = [5.3, 36.25];
const DOORS = [[3.5, 7.4, 'wide'], [9.2, 10.6, 'door'], [21.1, 22.6, 'door'], [24.1, 25.7, 'door'], [26.5, 28.2, 'door'], [28.9, 30.4, 'door'], [31.9, 33.4, 'note'], [35, 38.5, 'notes']];
const SIDE = [[1.9, 3.4, 'note'], [4.5, 6.1, 'door'], [7.3, 8.8, 'door'], [11, 13.5, 'wide'], [14.4, 16.9, 'wide']], SLITS = [9.9, 11.05, 12.2, 13.35, 14.5];
const pillar = (f, u) => [[f, u, u + 1.2, 8.1, 17.35, 0, 0.3, TRIM], [f, u - 0.12, u + 1.32, 8.02, 8.5, 0, 0.4, TRIM]];
const volutes = (f, u) => [f, u - 0.22, u + 1.42, 17.3, 18.2, 0.36, 'ionic'];
const lengths = (f, from, to, n) => Array.from({ length: n }, (_, k) => [f, from + ((to - from) * k) / n, from + ((to - from) * (k + 1)) / n, 4.05, 5.5, 1.1, 'sheets', 0, -1]);
const brackets = (f, list) => list.flatMap((u) => [[f, u, u + 0.06, 3.1, 4.02, 0, 0.08, 0x7f8487], [f, u, u + 0.06, 3.5, 3.6, 0.08, 0.5, 0x7f8487], [f, u, u + 0.06, 3.6, 4, 0.44, 0.5, 0x7f8487]]);

const arsakeio = {
  name: 'panepistimiou-h8 arsakeio', at: AT, seed: 12913, levels: 3, gf: 7.3, fh: 6.85, back: 0, first: 9, paint: CREAM, slab: [0.2, TRIM], worn: 0.15,
  ring: [[-13.1, -19.8, 1], [1.5, -29.4, 1], [15.12, -8.58, 1], [24.2, 5.3, 0], [2.2, 19.8, 0], [-4.5, 9.7, 0], [3.3, 4.7, 0]],
  // the front is one, but it is cut in two in the ring: the test asks for a corner of the house within 20 m of all that hangs on it
  frames: { R: { wall: 0 }, P: { wall: 2, from: [0, 0], to: [41.47, 0] } },
  storeys: { 0: [[17.47, 'blind']], 1: [[24.88, 'blind']], 2: [[16.59, 'blind']] },
  plain: [
    ['P', 0, null, -0.8, 0.55, 0, PLINTH], ['P', 0, null, 0.55, 2.35, 0, YELLOW], ['P', 0, null, 2.35, 4.4, 0, TAN], ['P', 0, null, 4.4, 7.3, 0, CREAM],
    ['R', 0, null, -0.8, 0.9, 0, 0xc9c2b8], ['R', 0, 1.8, 0.9, 2.35, 0, YELLOW], ['R', 1.8, null, 0.9, 2.35, 0, 0xddd0b8], ['R', 0, null, 2.35, 4.4, 0, 0xc4b8a4], ['R', 0, null, 4.4, 7.3, 0, CREAM],
  ],
  panes: [],
  boxes: [
    ...PILLARS.flatMap((u) => pillar('P', u)), ...[0.7, 2.8, 5.1, 7.7].flatMap((u) => pillar('R', u)),
    ...FLOORS.flatMap(([a, b]) => [14.03, 16.08, 25.42, 27.47, ...TRIPLE.flatMap((u) => [u - 1.02, u + 1.02])].map((u) => ['P', u - 0.26, u + 0.26, a - 0.2, b, 0, 0.2, TRIM])),
    ...FLOORS.flatMap(([a, b]) => [9.55, 10.78, 11.93, 13.08, 14.23, 15.3].map((u) => ['R', u - 0.13, u + 0.16, a, b, 0, 0.2, TRIM])),
    ...[[3.1, 7.4], [8.6, 10.7], [11.9, 18.4], [19.6, 21.9], [23.1, 29.6], [30.8, 32.9], [34.1, 38.4]].flatMap(([a, b]) => [['P', a, b, 12.35, 12.95, 0, 0.24, TRIM], ['P', a, b, 12.95, 13.1, 0, 0.36, SHADE]]),
    ...[[1.9, 2.8], [4, 5.1], [6.3, 7.7]].map(([a, b]) => ['R', a, b, 12.6, 12.85, 0, 0.12, SHADE]), ['R', 9.4, 17.47, 12.35, 13.05, 0, 0.26, TRIM],
    // the cornices turn the corner: one of each pair reaches past it, the other is a hair lower
    ['P', 0, 41.95, 7.25, 7.6, 0, 0.3, SHADE], ['P', 0, 42.05, 7.6, 7.98, 0, 0.6, TRIM], ['R', -0.28, 17.47, 7.26, 7.59, 0, 0.3, SHADE], ['R', -0.58, 17.47, 7.61, 7.97, 0, 0.6, TRIM],
    ['P', 0, 41.6, 18.25, 18.5, 0, 0.38, SHADE], ['P', 0, 41.8, 19.9, 20.3, 0, 0.5, SHADE], ['P', -0.2, 42.4, 20.3, 21, 0, 1, TRIM],
    ['R', -0.36, 9.4, 18.26, 18.49, 0, 0.38, SHADE], ['R', -0.48, 9.4, 19.91, 20.29, 0, 0.5, SHADE], ['R', -0.98, 10, 20.31, 20.99, 0, 1, TRIM], ['R', 9.4, 17.47, 18.2, 18.9, 0, 0.7, TRIM],
    ['P', 0.2, 12, 21, 22, -1.2, -0.5, CREAM], ['P', 0.2, 3, 22, 22.7, -1.2, -0.4, TRIM], ['P', 6.8, 8.2, 22, 22.7, -1.2, -0.4, TRIM], ['P', 10.2, 11.6, 22, 22.7, -1.2, -0.4, TRIM],
    ['P', 0, 42.5, 3.98, 4.1, 0.95, 1.1, 0x8b9093], ['R', -1.08, 17.47, 3.99, 4.09, 0.95, 1.1, 0x8b9093], ['P', 0, 41.47, 4.12, 4.2, 0, 1.05, IRON], ['R', -1, 17.47, 4.13, 4.19, 0, 1.05, IRON],
    ...brackets('P', [0.6, 2.9, 8.2, 11.6, 19.9, 23.3, 28.5, 31.2, 34.2, 40]), ...brackets('R', [0.8, 3.9, 6.6, 9.8, 13.9, 17.2]),
    ['P', 26.4, 28.3, 0.75, 3, 0.07, 0.12, 0xcfae62], ['P', 14, 37.5, -0.1, 0.14, 4.2, 4.35, 0x8c3a34],
  ],
  hedges: [['P', 14.2, 37.4, 4.8, 0.9]],
  boards: [
    ...FLOORS.flatMap(([a, b]) => [...[...SINGLE, ...TRIPLE].map((u) => ['P', u - 0.7, u + 0.7, a, b, 0.05, 'casement']), ...TRIPLE.flatMap((u) => [u - 1.85, u + 1.3]).map((u) => ['P', u, u + 0.55, a, b, 0.05, 'slit']), ...SLITS.map((u) => ['R', u, u + 0.65, a, b, 0.05, 'slit'])]),
    ...DOORS.map(([a, b]) => ['P', a, b, 5.65, 6.75, 0.05, b - a > 3 ? 'lowWide' : 'low']), ...SIDE.map(([a, b]) => ['R', a, b, 5.65, 6.75, 0.05, b - a > 2 ? 'lowWide' : 'low']),
    ...DOORS.map(([a, b, p]) => ['P', a, b, 0, 3.9, 0.05, p]), ...SIDE.map(([a, b, p]) => ['R', a, b, 0, 3.9, 0.05, p]),
    ['P', 12.4, 19.5, 0, 3.95, 0.05, 'arcade'], ['P', 12.4, 19.5, 5.6, 6.9, 0.05, 'mesh'],
    ...PILLARS.map((u) => volutes('P', u)), ...[0.7, 2.8, 5.1, 7.7].map((u) => volutes('R', u)),
    ...lengths('P', -1, 43, 10), ...lengths('R', -1.6, 17.47, 4),
  ],
  pictures: { casement: [110, 300, casement(2)], slit: [46, 300, casement(1)], low: [110, 80, low(2)], lowWide: [250, 80, low(4)], wide: [300, 312, shut(2)], door: [150, 312, shut(1)], note: [150, 312, shut(1, true)], notes: [300, 312, shut(3, true)], arcade: [560, 312, arcade], mesh: [300, 60, mesh], sheets: [280, 110, sheets], ionic: [130, 72, ionic] },
  street: [['clear', 'P', 13, 4.8, 2, 'tree'], ['plane', 'P', 13, 4.8, 1.3], ['plane', 'P', 22.7, 4.8, 1.3], ['plane', 'P', 33.7, 4.8, 1.3], ['bush', 'P', 38.6, 4.8, 1.2]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '16_24': { 12913: arsakeio } };
