// Αχαρνών with Λεμεσού, the white streamline house. Mapillary 1859262020934563, 714791669936594, 382232820464817 and 169558152159605 (April 2022).
// The map's front is the edge of the covered terrace; the wall itself stands 1.8 m behind it, where the side street sees its corner.
import { BIG, CAFE, DOOR, WINDOW, ground, says } from './draw.js';

const AT = [-567, -3203];
const WHITE = 0xe3dfd5, SLATE = 0xbcc1cb, CREAM = 0xcdc6b6, WINE = 0x3f121b, IRON = 0x34312f, JOINT = 0x7d828c;

/** The old letters run over two pictures, so that they stay sharp: from says where on the 12 m the picture begins. */
const old = (from) => (g, w, h) => {
  ground(g, w, h, '#e6e2dc');
  const m = w / 6, X = (u) => (u - from) * m;
  const letter = (c, u, col, edge) => {
    says(g, c, X(u) + 3, h * 0.44 + 3, m * 1.2, 'plain', h * 0.66, edge, 800);
    says(g, c, X(u), h * 0.44, m * 1.2, 'plain', h * 0.66, col, 800);
  };
  // The first three have lost their red and show only by their shadow.
  for (const [c, u] of [['Ψ', 1.45], ['Η', 2.5], ['Τ', 3.5]]) letter(c, u, '#efece7', '#b9b3ae');
  for (const [c, u] of [['Ο', 4.6], ['Π', 5.75], ['Ω', 6.95], ['Λ', 8.2], ['Ε', 9.35], ['Ι', 10.2]]) letter(c, u, '#cf8296', '#a9939a');
  g.lineWidth = m * 0.09;
  for (const [u, col] of [[0.5, '#c2bdb8'], [11.1, '#d08c9c']]) (g.strokeStyle = col), g.beginPath(), g.moveTo(X(u - 0.2), h * 0.24), g.lineTo(X(u + 0.2), h * 0.62), g.lineTo(X(u + 0.25), h * 0.36), g.stroke();
  g.fillStyle = '#4c4648'; // a telephone number hangs here: strokes only
  for (const u of [3.6, 3.85, 4.1, 4.75, 5, 5.65, 5.9, 6.55, 6.8, 7.05]) g.fillRect(X(u), h * 0.82, m * 0.15, h * 0.11);
  g.fillStyle = 'rgba(110,100,88,.16)';
  for (let k = 0; k < 9; k++) g.fillRect(((k * 137) % 97) / 97 * w, 0, 5, h * (0.3 + 0.08 * (k % 5)));
};
function grill(g, w, h) {
  ground(g, w, h, '#e3dfd5');
  const m = w / 7;
  (g.strokeStyle = '#a81f2b'), (g.lineWidth = m * 0.07), g.beginPath(), g.ellipse(m * 0.5, h * 0.46, m * 0.32, h * 0.2, -0.45, 0, 7), g.stroke();
  g.beginPath(), g.moveTo(m * 0.3, h * 0.54), g.lineTo(m * 0.42, h * 0.42), g.lineTo(m * 0.5, h * 0.5), g.lineTo(m * 0.7, h * 0.38), g.stroke(); // its small word cannot be read
  says(g, 'ΚΑΤΙ ΨΗΝΕΤΑΙ', m * 3.85, h * 0.44, m * 5.8, 'plain', h * 0.66, '#7c1520', 800);
  says(g, 'ΚΑΤΙ ΨΗΝΕΤΑΙ', m * 3.82, h * 0.42, m * 5.8, 'plain', h * 0.66, '#b9202d', 800);
  (g.fillStyle = '#b5525a'); for (let k = 0; k < 9; k++) g.fillRect(m * (4.2 + 0.17 * k), h * 0.85, m * 0.11, h * 0.09);
}
function school(g, w, h) {
  ground(g, w, h, '#dcdad2');
  for (const [t, y] of [['·ΕΝΙΑΙΟ ΛΥΚΕΙΟ', 0.17], ['·ΓΥΜΝΑΣΙΟ', 0.44], ['·Τ.Ε.Ε.', 0.7]]) says(g, t, w * 0.5, h * y, w * 0.9, 'plain', h * 0.24, '#3d4a4c');
  (g.fillStyle = '#a5545a'); for (let k = 0; k < 12; k++) g.fillRect(w * (0.3 + 0.052 * k), h * 0.86, w * 0.035, h * 0.08);
}
function goods(g, w, h) {
  ground(g, w, h, '#1b1a1a');
  for (let k = 0; k < 70; k++) (g.fillStyle = ['#4a4340', '#6a4a42', '#39424a', '#7a7468', '#2c2a2b'][k % 5]), g.fillRect(((k * 53) % 89) / 89 * w, h * (0.12 + 0.12 * (k % 7)), 13, 15);
}
const lattice = (g, w, h) => {
  ground(g, w, h, '#25272a'), (g.fillStyle = '#8b8a84');
  for (let k = 0; k <= 7; k++) g.fillRect((w * k) / 7 - 2, 0, 4, h);
  for (let k = 0; k <= 9; k++) g.fillRect(0, (h * k) / 9 - 2, w, 4);
};
const slats = (g, w, h) => { ground(g, w, h, '#3a322e'), (g.fillStyle = '#28221f'); for (let y = 3; y < h; y += 6) g.fillRect(0, y, w, 2); };

const joints = [0.6, 1.32, 2.04, 2.76, 3.48, 4.2, 4.86];
const house = {
  name: 'acharnon-h13 streamline', at: AT, seed: 99, levels: 2, gf: 5.4, fh: 4.1, back: 0, first: 9, paint: 0xf4f0e6, slab: [0.2, WHITE], worn: 0,
  ring: [[1.7, -6.7, 0], [10.56, -4.36, 1], [7.06, 9.25, 1], [-1.9, 6.9, 0]],
  frames: { A: { wall: 1 }, L: { wall: 2 }, G: { wall: 1, from: [0.1, 0], to: [0.1, 1.8] }, B: { wall: 2, from: [3.7, 1.1], to: [3.7, 0] } },
  storeys: { 1: [[14.06, 'blind']], 2: [[9.27, 'blind']] },
  plain: [['A', 0, 0.9, -0.8, 4.1, 0, SLATE], ['A', 0.9, null, -0.8, 4.1, 0, 0xc9c3b7], ['A', 0, null, 4.1, 5.4, 0, 0xf4f0e6], ['L', 0, 3.6, -0.8, 5.4, 0, CREAM, 0.5], ['L', 3.6, null, -0.8, 5.4, 0, SLATE]],
  panes: [
    ['A', 1, 5.1, 0.05, 3.3, 0.05, BIG, CAFE, 2], ['A', 5.6, 9.4, 0.05, 3.3, 0.05, BIG, CAFE, 2], ['A', 9.9, 12.1, 0.05, 3.1, 0.05, BIG, CAFE],
    ['A', 0.9, 2.9, 6.5, 8.3, 0.04, WINDOW, 0, 1, 1], ['A', 5.1, 6.4, 6, 8.4, 0.04, WINDOW, 0, 1, 1], ['A', 7.9, 10.1, 6.5, 8.3, 0.04, WINDOW, 0, 1, 1],
    ['L', 5, 7.2, 0.9, 3.8, 0.05, BIG, CAFE], ['L', 2.35, 3.2, 0, 2.2, 0.05, DOOR], ['L', 5.4, 6.9, 6.3, 8.4, 0.04, WINDOW, 0, 1, 1],
    ['L', 0.25, 3.45, 6.9, 8.3, 1.14, WINDOW, 0, 2, 1], ['B', 0.12, 0.98, 6.9, 8.3, 0.04, WINDOW, 0, 1, 1],
  ],
  boxes: [
    ['A', 0, 12.5, 5.4, 6.7, 0, 1.1, WHITE], ['L', 3.7, 9.27, 5.4, 6.7, 0, 1.1, WHITE],
    ['A', 0, 14.06, 9.2, 9.75, 0, 1.1, WHITE], ['L', 3.7, 9.27, 9.2, 9.75, 0, 1.1, WHITE], ['L', 0, 3.7, 5.4, 9.76, 0, 1.1, WHITE],
    ['A', 0, 12.4, 6.95, 7, 1.02, 1.06, IRON], ['L', 3.7, 9.27, 6.82, 6.86, 1.02, 1.06, IRON], ['L', 3.7, 9.27, 6.98, 7.02, 1.02, 1.06, IRON],
    ...[4.6, 6, 7.4, 8.8].map((u) => ['L', u, u + 0.04, 6.7, 7, 1.02, 1.06, IRON]),
    ['A', 4.4, 5.05, 5.9, 8.45, 0, 0.09, 0x54463d], ['A', 6.45, 7.1, 5.9, 8.45, 0, 0.09, 0x54463d], ['A', 3.6, 4.1, 6.7, 9.2, 0, 0.35, WHITE],
    ...joints.map((y) => ['L', 3.62, y > 0.9 && y < 3.8 ? 4.9 : 9.25, y, y + 0.03, 0, 0.015, JOINT]), ...joints.filter((y) => y > 0.9 && y < 3.8).map((y) => ['L', 7.3, 9.25, y, y + 0.03, 0, 0.015, JOINT]),
    ...joints.slice(0, 5).map((y) => ['A', 0.02, 0.88, y, y + 0.03, 0, 0.015, JOINT]),
    ['L', 4.9, 7.3, 0.75, 0.9, 0, 0.15, 0xd0d2d6], ['L', 5, 7.2, 1.85, 1.93, 0.05, 0.1, 0x8f97a8], ['L', 5, 7.2, 2.75, 2.83, 0.05, 0.1, 0x8f97a8],
    ['L', 0.05, 3.5, 2.42, 2.58, 0, 0.8, CREAM], ['L', 8.6, 9.05, 2.95, 3.2, 0, 0.03, 0x3b2f58],
    ['A', 5.15, 5.5, -0.8, 4, 0, 0.25, WHITE], ['A', 9.45, 9.85, -0.8, 4, 0, 0.25, WHITE], ['A', 12.15, 12.6, -0.8, 5.4, 0, 0.2, WHITE],
    ['A', 0.1, 12.6, 2.94, 3.06, 2.28, 2.34, 0xe8e4dc], ['A', 1, 4.9, 2.45, 2.9, 1.9, 1.93, 0xcfc48f],
    ['A', 7.5, 7.8, 4.75, 5.05, 0, 0.04, 0x8d8a80], ['A', 8.6, 8.9, 4.75, 5.05, 0, 0.04, 0x8d8a80], ['A', 9.5, 10.7, 4.7, 5, 0, 0.4, 0x9c9a92], ['A', 11, 11.95, 4.4, 5.2, 0, 0.4, 0xd9d8d2],
    ...[[1.3, 2.5], [2.75, 3.95], [4.2, 5.4], [6, 8.3], [8.6, 11.8]].map(([a, z]) => ['A', a, z, -0.3, 0.38, 1.85, 2.4, 0xdedcd6]),
    ['A', 12.6, 14.06, 3.1, 3.5, 0, 0.9, 0xb9b1a0],
  ],
  rounds: [['A', 0, 0, 1.1, 5.4, 6.7, WHITE, -90, 0], ['A', 0, 0, 1.1, 9.2, 9.75, WHITE, -90, 0], ['A', 0, 0, 1.06, 6.95, 7, IRON, -90, 0]],
  rails: [['L', 0.08, 3.47, 2.58, 0.9, 0.76, 'bars', IRON], ['A', 0.2, 12.4, 9.75, 0.4, 0.85, 'bars', 0x6c6a66], ['G', 0, 1.8, 0, 2.6, 0.02, 'glass', 0xcad3d0], ['A', 3.4, 13.8, -0.1, 0.95, 7.5, 'bars', IRON]],
  cloths: [['A', 0.1, 4.7, 4.1, 2.3, 1, WINE], ['A', 4.75, 12.6, 4.1, 2.3, 1, 0x34101a]],
  hedges: [['A', 1.3, 5.4, 2.1, 1.2], ['A', 6, 11.8, 2.1, 1]],
  street: [['mulberry', 'A', 8.3, 6.8, 1.7]],
  boards: [
    ['A', 0.3, 6.3, 5.42, 6.92, 1.14, 'acharnon-h13 old a'], ['A', 6.3, 12.3, 5.42, 6.92, 1.14, 'acharnon-h13 old b'],
    ['A', 0.05, 7.05, 4.3, 5.35, 0.04, 'acharnon-h13 grill'], ['A', 3.7, 7, 8.5, 9.8, 1.14, 'acharnon-h13 school'],
    ['A', 12.65, 14, 0, 3.1, 0.05, 'acharnon-h13 goods'], ['L', 0.3, 1.75, 0, 2.1, 0.05, 'acharnon-h13 lattice'],
    ['L', 0.4, 2.3, 3.5, 5.05, 0.05, 'acharnon-h13 slats'], ['L', 2.4, 3.3, 2.6, 5.05, 0.05, 'acharnon-h13 slats'],
  ],
  pictures: {
    'acharnon-h13 old a': [660, 165, old(0)], 'acharnon-h13 old b': [660, 165, old(6)], 'acharnon-h13 grill': [700, 105, grill], 'acharnon-h13 school': [330, 130, school],
    'acharnon-h13 goods': [135, 310, goods], 'acharnon-h13 lattice': [145, 210, lattice], 'acharnon-h13 slats': [100, 150, slats],
  },
  glows: [['A', 3.2, 1.2, 3.4, 2.8, 2, 1.2], ['A', 7.6, 1.2, 3.4, 2.8, 2, 1.2]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '15_14': { 99: house } };
