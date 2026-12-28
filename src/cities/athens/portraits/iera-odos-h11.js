// Ιερά Οδός, the black and salmon glassware house behind the level crossing. Measured on Mapillary 526665315780597, 4942160235833136, 1606128193073411, 476373677553699, 1963263834061182 and 358190996231717 (April 2022).
// The ring of the map follows the edge of the eaves: the walls below stand about 2 m further back, as two photographs from different places show.
import { BIG, OFFICE, WINDOW, ground, plate, says } from './draw.js';

const AT = [-2044, -559];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const SALMON = 0xbf7a66, BLACK = 0x1e1d20, EDGE = 0x2b2a2d, PALE = 0xd3ccbf, ALU = 0xb9bab8;

/** Fat letters that no one can read. */
const scrawl = (g, r, x, y, w, h, col, thick) => {
  (g.strokeStyle = col), (g.lineWidth = thick), (g.lineJoin = g.lineCap = 'round'); const n = Math.max(4, Math.round(w / h / 0.8)), a = w / n;
  for (let k = 0; k < n; k++) {
    const X = x + a * k, Y = y + h * 0.15 * r(), H = h * (0.75 + 0.2 * r()); g.beginPath();
    if (k % 3 === 0) g.moveTo(X, Y), g.lineTo(X + a * 0.15, Y + H), g.lineTo(X + a * 0.8, Y + H * 0.8), g.moveTo(X, Y + H * 0.5), g.lineTo(X + a * 0.7, Y + H * 0.25);
    else if (k % 3 === 1) g.ellipse(X + a * 0.4, Y + H * 0.5, a * 0.32, H * 0.45, 0.2, 0.6, 6.1);
    else g.moveTo(X + a * 0.7, Y), g.quadraticCurveTo(X - a * 0.3, Y + H * 0.3, X + a * 0.4, Y + H * 0.5), g.quadraticCurveTo(X + a, Y + H * 0.8, X, Y + H);
    g.stroke();
  }
};
/** One bay: dark panes above, torn posters on the plaster below. */
const bay = (seed, back, inks) => (g, w, h) => {
  const r = dice(seed), top = h * 0.42; ground(g, w, h, back);
  (g.fillStyle = '#2d2b2b'), g.fillRect(0, 0, w, top), (g.fillStyle = '#4a4543');
  for (let k = 0; k <= 6; k++) g.fillRect((w * k) / 6 - 1.5, 0, 3, top);
  g.fillRect(0, top * 0.5, w, 3), scrawl(g, r, w * 0.12, top * 0.3, w * 0.7, top * 0.5, '#aaa7a5', 4);
  for (let k = 0; k < 62; k++) {
    const a = w * (0.07 + 0.06 * r()), b = a * 1.4, x = (w - a) * r(), y = top + (h * 0.44 - b) * r();
    (g.fillStyle = ['#d9d6cf', '#c4c3c0', '#1f2024', '#b9c4c9', '#d8d0c0', '#3a3336'][k % 6]), g.fillRect(x, y, a, b);
    (g.fillStyle = inks[k % inks.length]), g.fillRect(x + a * 0.15, y + b * 0.12, a * 0.7, b * 0.38), g.fillRect(x + a * 0.15, y + b * 0.62, a * 0.6, 2), g.fillRect(x + a * 0.15, y + b * 0.76, a * 0.7, 2);
  }
  for (let k = 0; k < 26; k++) (g.fillStyle = k % 2 ? back : '#cfc8bd'), g.fillRect(w * r(), top + h * 0.5 * r(), 4 + 16 * r(), 3 + 9 * r());
  scrawl(g, r, w * 0.25, h * 0.8, w * 0.4, h * 0.1, '#3f7f8c', 2);
};
/** The bays with a railing before the glass; the white bars are thick with old paper. */
const barred = (seed, tag) => (g, w, h) => {
  const r = dice(seed); ground(g, w, h, '#7c3230'), (g.fillStyle = '#2b2728');
  for (let k = 0; k < 4; k++) g.fillRect((w * k) / 4 + 4, 5, w / 4 - 8, h * 0.4), g.fillRect((w * k) / 4 + 4, h * 0.46, w / 4 - 8, h * 0.4);
  scrawl(g, r, w * 0.1, h * 0.06, w * 0.4, h * 0.13, '#b9b5b3', 3), scrawl(g, r, w * 0.48, h * 0.23, w * 0.42, h * 0.16, tag, 8);
  (g.fillStyle = '#cfcac2'), g.fillRect(0, h * 0.46, w, 5), g.fillRect(0, h * 0.86, w, 5);
  for (let x = 4; x < w; x += w / 22) g.fillRect(x, h * 0.46, 4, h * 0.4), r() > 0.45 && g.fillRect(x, h * (0.48 + 0.15 * r()), w / 20, h * 0.2);
};
const redDoor = (g, w, h) => {
  const r = dice(9); ground(g, w, h, '#6f2a28'), (g.fillStyle = '#2c2627');
  for (let k = 0; k < 4; k++) for (let j = 0; j < 3; j++) g.fillRect((w * k) / 4 + 5, h * (0.02 + 0.22 * j), w / 4 - 10, h * 0.19);
  scrawl(g, r, w * 0.1, h * 0.08, w * 0.7, h * 0.2, '#a9a4a2', 3), scrawl(g, r, w * 0.35, h * 0.72, w * 0.5, h * 0.18, '#b6a12c', 7);
};
const papers = (g, w, h) => {
  const r = dice(21); ground(g, w, h, '#a8604f');
  for (let k = 0; k < 16; k++) { const y = h * 0.9 * r(); (g.fillStyle = ['#d8d4cc', '#c9c7c4', '#26262a', '#e0dcd2'][k % 4]), g.fillRect(w * 0.45 * r(), y, w * 0.5, h * 0.11), (g.fillStyle = '#55504e'), g.fillRect(w * 0.2, y + 5, w * 0.35, 2); }
};
// The second line of the sign is a person's name: strokes only.
const sign = (g, w, h) => {
  ground(g, w, h, '#28332f'), says(g, 'ΕΙΣΑΓΩΓΕΣ', w / 2, h * 0.24, w * 0.8, 'plain', h * 0.38, '#cfcdc2', 800);
  (g.fillStyle = '#b98a2a'); for (let k = 0; k < 17; k++) g.fillRect(w * (0.05 + 0.053 * k), h * 0.5, w * 0.036, h * (k % 3 ? 0.2 : 0.15));
  says(g, 'ΠΩΛΗΣΗ ΧΟΝΔΡΙΚΗ - ΛΙΑΝΙΚΗ', w / 2, h * 0.86, w * 0.9, 'plain', h * 0.17, '#cfcdc2');
};

const floors = [4.45, 7.7, 10.95];
const bays = [[0.8, 5.1], [5.9, 9.4], [10.1, 13.4], [13.9, 16.9], [17.5, 21.4], [21.7, 25.5]];
const rear = [[0.8, 4.8], [5.4, 9.2], [9.8, 13.6], [14.2, 18], [18.6, 22.2], [22.8, 26.6]];
// The house is black for the light under the eaves: only its blind sides are salmon to the top.
const pink = (to) => [[to, 'blind', { tint: SALMON }]];
const dark = (to) => [[to, 'blind', { tint: BLACK }]];
const cooler = (f, u, y) => ['' + f, u, u + 0.85, y, y + 0.6, 0.05, 0.4, 0xc9c6bd];

const glass = {
  name: 'iera-odos-h11 glass', at: AT, seed: 21794, levels: 4, gf: 4.45, fh: 3.25, back: 0, first: 9, paint: BLACK, slab: [0.2, EDGE],
  ring: [[2.5, -3.8, 0], [5.7, -1.7, 0], [9.9, 3.1, 0], [13, 8.77, 1], [-9.38, 22.1, 1], [-12.87, 18.69, 1]],
  frames: { N: { wall: 3 }, F: { wall: 4 }, R: { wall: 5 }, P0: { wall: 0 }, P1: { wall: 1 }, P2: { wall: 2 } },
  storeys: { 0: pink(3.82), 1: pink(6.38), 2: pink(6.46), 3: dark(26.05), 4: dark(4.88), 5: dark(27.24) },
  plain: [['N', 0, null, -0.8, 4.45, 0, SALMON, 0.55], ['F', 0, null, -0.8, 4.45, 0, SALMON, 0.6], ['R', 0, null, -0.8, 4.45, 0, SALMON, 0.55], ...['P0', 'P1', 'P2'].map((f) => [f, 0, null, -0.8, 4.45, 0, SALMON, 0.4])],
  panes: floors.flatMap((y, k) => [
    ...bays.map(([a, z]) => ['N', a, z, y + 1.25, y + 2.95, 0.04, BIG, OFFICE, 3, k + 1]),
    ...rear.map(([a, z]) => ['R', a, z, y + 1.25, y + 2.95, 0.04, BIG, OFFICE, 3, k + 1]),
    ['F', 0.8, 4.1, y + (k ? 1.1 : 0.1), y + 2.9, 0.04, k ? BIG : WINDOW, k ? OFFICE : 0, k ? 2 : 3, k + 1],
  ]),
  boxes: [
    ...floors.flatMap((y) => [...bays.map((b) => ['N', ...b]), ...rear.map((b) => ['R', ...b])].flatMap(([f, a, z]) => [[f, a, z, y + 1.2, y + 1.27, 0, 0.1, ALU], [f, a, z, y + 2.92, y + 2.99, 0, 0.1, ALU], ...[0.22, 0.6].map((q) => [f, a + (z - a) * q, a + (z - a) * q + 0.07, y + 1.27, y + 2.92, 0, 0.09, ALU])])),
    ['N', -1.23, 26.05, 4.2, 4.45, 0, 1.6, PALE], ['F', -1.3, 6.1, 4.21, 4.46, 0, 1.6, PALE], ['R', 0, 28.5, 4.19, 4.44, 0, 1.4, PALE],
    ...[7.7, 10.95, 14.25].flatMap((y) => [['N', -1.23, 26.05, y - 0.22, y, 0, 1.6, EDGE], ['F', -1.3, 6.1, y - 0.21, y + 0.01, 0, 1.6, EDGE], ['R', 0, 28.5, y - 0.23, y - 0.01, 0, 1.4, EDGE]]),
    ['F', 0.2, 4.7, -0.8, 0.25, 0, 0.5, 0xb3a596],
    cooler('N', 1.6, 4.5), cooler('N', 6.4, 4.5), ['N', 15.6, 16.6, 4.5, 5.75, 0.05, 0.45, 0xc9c6bd], cooler('N', 18, 4.5), cooler('N', 19.6, 4.5), cooler('N', 22, 4.5), cooler('N', 24.5, 4.5),
    cooler('N', 9.6, 7.75), cooler('N', 20.8, 7.75), cooler('F', 2, 7.75), cooler('R', 4, 4.5), cooler('R', 14, 7.75),
    ['R', 6, 6.15, 14.2, 15.2, -0.6, -0.45, EDGE], ['R', 10.85, 11, 14.2, 15.2, -0.6, -0.45, EDGE], ['R', 5.8, 11.2, 15, 16.7, -0.44, -0.3, EDGE],
  ],
  rails: [['F', -1.1, 5.9, 4.46, 0.95, 1.5, 'bars', 0x1d1c1e]],
  boards: [
    ['N', 0.8, 5.1, 0.35, 3.5, 0.05, 'barsA'], ['N', 5.9, 9.4, 0.3, 3.5, 0.05, 'bayA'], ['N', 10.1, 13.4, 0.3, 3.5, 0.05, 'bayB'], ['N', 13.9, 16.9, 0.3, 3.5, 0.05, 'bayC'], ['N', 17.5, 21.4, 0.3, 3.5, 0.05, 'bayA2'], ['N', 21.7, 25.5, 0, 3.5, 0.05, 'door'],
    ['F', 0.7, 4.1, 0.4, 3.4, 0.05, 'barsB'], ['F', 0.05, 0.6, 0.4, 3.2, 0.05, 'papers'], ['F', 4.25, 4.8, 0.4, 3.2, 0.05, 'papers'], ['F', 0.15, 4.75, 3.45, 4.17, 0.12, 'sign'],
    ...rear.map(([a, z], k) => ['R', a, z, 0.3, 3.5, 0.05, ['bayB', 'bayA', 'bayC', 'bayA2', 'bayB', 'barsA'][k]]),
    ['R', 5.85, 11.15, 15.05, 16.65, -0.28, 'roof'],
  ],
  pictures: {
    bayA: [350, 320, bay(5, '#a8705f', ['#4b4a4e', '#8d2f2c'])], bayB: [330, 320, bay(13, '#a07a70', ['#36363a', '#7b2a2a', '#59666c'])], bayC: [300, 320, bay(29, '#3d4c5c', ['#54697c', '#2b2b30'])], bayA2: [350, 320, bay(41, '#9c6f64', ['#9a2f2a', '#3a393d'])],
    barsA: [400, 293, barred(3, '#8f8b89')], barsB: [380, 335, barred(7, '#8fc42c')], door: [340, 313, redDoor], papers: [66, 336, papers], sign: [560, 88, sign],
    roof: plate(318, 96, '#c9a62e', [['ΕΙΣΑΓΩΓΕΣ', 0.3, 'plain', 38, '#1f1e1c'], ['ΥΑΛΙΚΩΝ', 0.72, 'plain', 38, '#1f1e1c']]),
  },
  street: [['mulberry', 'N', 18, 1.8, 0.55], ['mulberry', 'N', 22, 1.6, 0.55], ['cabinet', 'F', 3.7, 1.3]],
};

export const PORTRAITS = { '9_24': { 21794: glass } };
