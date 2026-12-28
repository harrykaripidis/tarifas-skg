// Λιοσίων, the low house of Coffee Island beside the unfinished block. Measured on Mapillary 1146066499456287, 429316232586660, 3219780978350485 and 753954848992143 (July 2022).
// The map takes the house a metre too far to the right: two photographs from different places put its last pillar at 11.9 m, where the hoarding of the block begins.
import { WINDOW, ground, says } from './draw.js';

const AT = [-1120, -2685];
const YELLOW = '#f2c211', BROWN = '#7d5f50', MAUVE = '#a29da3', INK = '#3a302d';

const blob = (g, x, y, a, b, col, turn = 0) => { (g.fillStyle = col), g.beginPath(), g.ellipse(x, y, a, b, turn, 0, 7), g.fill(); };
const flower = (g, x, y, r, col) => { for (let k = 0; k < 6; k++) { const t = (k * Math.PI) / 3 + 0.3; blob(g, x + Math.cos(t) * r * 0.55, y + Math.sin(t) * r * 0.55, r * 0.46, r * 0.2, col, t); } };
const turned = (g, x, y, angle, text, wide, size, col) => { g.save(), g.translate(x, y), g.rotate(angle), says(g, text, 0, 0, wide, 'plain', size, col, 800), g.restore(); };

/** The foot of the yellow sign, as parts of its width and height. */
const FOOT = [[0, 0.02], [0.09, 0.34], [0.18, 0.62], [0.3, 0.8], [0.42, 0.83], [0.54, 0.9], [0.67, 1], [0.8, 0.94], [0.91, 0.55], [1, 0.02]];
const foot = (t) => { const k = Math.max(1, FOOT.findIndex(([a]) => a >= t)), [a, p] = FOOT[k - 1], [b, q] = FOOT[k]; return p + ((q - p) * (t - a)) / (b - a); };
const SIGN = { u: 5.3, wide: 6.2, top: 4.5, high: 1.4, n: 10 };
// A board is a rectangle and the sign is not: cut in strips, each ends about where the curve does.
const strips = Array.from({ length: SIGN.n }, (_, k) => {
  const a = k / SIGN.n, b = (k + 1) / SIGN.n, deep = Math.max(0.12, foot(a), foot(b), foot((a + b) / 2)), W = 680, H = 154;
  return { board: ['F', SIGN.u + SIGN.wide * a, SIGN.u + SIGN.wide * b, SIGN.top - SIGN.high * deep, SIGN.top, 1.4, `liosion-h3 s${k}`, 0.25],
    picture: [W / SIGN.n, Math.round(H * deep), (g, w, h) => {
      ground(g, w, h, '#77706f'), g.save(), g.translate(-a * W, 0);
      (g.fillStyle = YELLOW), g.beginPath(), g.moveTo(0, 0); for (const [t, d] of FOOT) g.lineTo(t * W, d * H); g.lineTo(W, 0), g.fill();
      says(g, 'COFFEE ISLAND', W * 0.484, H * 0.42, W * 0.68, 'plain', H * 0.42, '#4a3510', 900), says(g, 'COFFEE ISLAND', W * 0.49, H * 0.36, W * 0.68, 'plain', H * 0.42, '#ffffff', 900);
      (g.fillStyle = '#4c3b14'); for (let j = 0; j < 11; j++) g.fillRect(W * (0.655 + 0.0155 * j), H * 0.64, W * 0.01, H * 0.06);
      g.restore();
    }] };
});

function coffee(g, w, h) {
  const m = w / 6.63, X = (u) => (u - 5.25) * m, Y = (y) => h - y * m, box = (a, z, lo, hi, col) => ((g.fillStyle = col), g.fillRect(X(a), Y(hi), (z - a) * m, (hi - lo) * m));
  ground(g, w, h, MAUVE), box(5.25, 6.5, 0, 3.3, BROWN);
  blob(g, X(5.72), Y(2), m * 0.42, m * 0.47, '#e0a23a'), blob(g, X(5.75), Y(1.2), m * 0.36, m * 0.2, '#b9b6b8', -0.15), blob(g, X(6.24), Y(1.43), m * 0.2, m * 0.17, '#e3b3a6');
  (g.strokeStyle = INK), (g.lineWidth = 2); for (const u of [5.6, 5.8]) g.beginPath(), g.arc(X(u), Y(2.02), 4, 0, Math.PI), g.stroke();
  box(6.5, 9.35, 0, 3.3, '#191817'), box(6.55, 8.2, 1.45, 2.2, '#3b342e');
  for (let k = 0; k < 12; k++) box(6.62 + 0.13 * k, 6.71 + 0.13 * k, 1.5 + 0.3 * (k % 2), 1.62 + 0.3 * (k % 2), ['#b98a4c', '#d8c9a8', '#8d5a35'][k % 3]);
  box(6.55, 8.25, 1.38, 1.44, '#c9c5bd'), box(6.52, 8.25, 0.1, 1.38, '#8a6b59');
  (g.fillStyle = YELLOW), g.beginPath(), g.moveTo(X(7.65), Y(1.38)), g.quadraticCurveTo(X(7.72), Y(0.6), X(8.25), Y(0.15)), g.lineTo(X(8.25), Y(1.38)), g.fill();
  flower(g, X(7.35), Y(0.78), m * 0.32, INK), turned(g, X(6.86), Y(0.76), -1.45, 'COFFEE', m * 0.75, m * 0.2, INK), turned(g, X(7.84), Y(0.8), 1.45, 'ISLAND', m * 0.75, m * 0.2, INK);
  box(8.32, 9.3, 0.1, 3.3, '#2b2d2c'), box(8.4, 9.2, 0.2, 3.2, '#4a4d49'), blob(g, X(8.72), Y(1.25), m * 0.2, m * 0.2, '#69b04c');
  box(9.35, 10.05, 0, 3.3, YELLOW), box(10.05, 10.85, 1.35, 3.3, '#1c1b1b'), box(10.12, 10.78, 1.5, 3.2, '#3a3b3c'), box(10.05, 10.85, 1.28, 1.36, '#d0ccc6');
  (g.fillStyle = MAUVE), g.beginPath(), g.moveTo(X(9.55), Y(0)), g.quadraticCurveTo(X(9.65), Y(1), X(10.05), Y(1.28)), g.lineTo(X(10.05), Y(0)), g.fill();
  blob(g, X(11.35), Y(1.95), m * 0.33, m * 0.42, '#d98f9c');
  ['ENTER', 'AND SHAKE', 'YOUR', 'SENSES'].forEach((t, k) => says(g, t, X(11.35), Y(2.4 - 0.2 * k), m * 0.85, 'plain', m * 0.17, INK, 800));
  blob(g, X(11.3), Y(1), m * 0.27, m * 0.3, '#a9674f'), (g.strokeStyle = INK), (g.lineWidth = 2.5);
  for (let k = 0; k < 6; k++) g.beginPath(), g.moveTo(X(11.38), Y(1.15)), g.bezierCurveTo(X(11.1 + 0.12 * k), Y(0.9), X(11.6 - 0.05 * k), Y(0.6), X(11.08 + 0.13 * k), Y(0.32)), g.stroke();
  blob(g, X(11.4), Y(1.2), m * 0.13, m * 0.17, INK);
}
function grill(g, w, h) {
  const m = w / 3.6, bx = (a, z, lo, hi, col) => ((g.fillStyle = col), g.fillRect(a * m, h - hi * m, (z - a) * m, (hi - lo) * m));
  ground(g, w, h, '#b9b5b1'), bx(0.55, 2.7, 0.1, 2.35, '#2a1c1a'), bx(0.6, 1.2, 0.2, 2.3, '#5b2320'), bx(1.3, 2.65, 0.75, 1.4, '#7fae35');
  for (const u of [1.65, 2.3]) blob(g, u * m, h - 1.08 * m, m * 0.24, m * 0.17, '#ece7da'), blob(g, u * m, h - 1.08 * m, m * 0.16, m * 0.1, '#b9803e');
  bx(1.3, 2.65, 0.1, 0.72, '#8f8b86'), bx(0.05, 0.5, 0.1, 2.3, '#a3261f'); for (let k = 0; k < 6; k++) bx(0.12, 0.42, 0.3 + 0.33 * k, 0.45 + 0.33 * k, '#e2b23a');
  bx(2.75, 3.5, 0.1, 2.35, '#e6e4e0'), bx(2.85, 3.4, 0.25, 2.25, '#5d6c70');
  bx(0.5, 3.5, 2.45, 2.9, '#8e2a1f'), bx(1.75, 3.45, 2.5, 2.85, '#c78a3a'), says(g, 'ΨΗΤΟΠΩΛΕΙΟ', 1.95 * m, h - 2.67 * m, 2.7 * m, 'plain', m * 0.32, '#f4d23c', 800);
}
function gate(g, w, h) {
  ground(g, w, h, '#e3e1dc'); (g.strokeStyle = '#d9d6cf'), (g.lineWidth = 2);
  for (const [a, b] of [[0.04, 0.25], [0.3, 0.86]]) {
    (g.fillStyle = '#363533'), g.fillRect(w * 0.12, h * a, w * 0.76, h * (b - a)), g.beginPath();
    for (let k = 1; k < 5; k++) g.moveTo(w * (0.12 + 0.152 * k), h * a), g.lineTo(w * (0.12 + 0.152 * k), h * b); g.stroke();
  }
  for (let k = 0; k < 4; k++) for (const s of [0.36, 0.2]) g.beginPath(), g.ellipse(w / 2, h * (0.37 + 0.14 * k), w * s, h * 0.066 * (s / 0.36), 0, 0, 7), g.stroke();
}
const slats = (col, dark, step, upright) => (g, w, h) => { ground(g, w, h, col), (g.fillStyle = dark); for (let k = 2; k < (upright ? w : h); k += step) upright ? g.fillRect(k, 0, 2.5, h) : g.fillRect(0, k, w, 1.5); };
function mural(g, w, h) {
  ground(g, w, h, '#cf8878'), blob(g, w * 0.5, h * 0.24, w * 0.21, h * 0.25, '#b5b0b4');
  ['I WILL', 'BE THERE', 'EVERY', 'MORNING'].forEach((t, k) => says(g, t, w * 0.5, h * (0.15 + 0.115 * k), w * 0.46, 'plain', h * 0.115, INK, 900));
  turned(g, w * 0.21, h * 0.31, -1.42, 'COFFEE', h * 0.31, h * 0.085, INK), turned(g, w * 0.79, h * 0.33, 1.42, 'ISLAND', h * 0.31, h * 0.085, INK);
  blob(g, w * 0.11, h * 0.89, w * 0.1, h * 0.13, '#3a8d84'), blob(g, w * 0.58, h * 0.82, w * 0.11, h * 0.16, '#e2ac2b', -0.25), blob(g, w * 0.76, h * 0.88, w * 0.1, h * 0.12, '#a62f45', 0.3), blob(g, w * 0.92, h * 0.93, w * 0.09, h * 0.1, '#a62f45');
}
const badge = (g, w, h) => (ground(g, w, h, '#8b878d'), flower(g, w / 2, h / 2, h * 0.32, '#e2a92b'));

const SLAB = 0xc9c5bf, MAST = 0xdcdcda;
// In the photographs the mast on the roof goes up to some 30 m; the test for floating things allows no more than this.
const legs = [[2.2, -8.6], [3.6, -8.6], [2.2, -7.2], [3.6, -7.2]];
const island = {
  name: 'liosion-h3 island', at: AT, seed: 19702, levels: 2, gf: 4.9, fh: 3.9, back: 0, first: 9, paint: 0xf0ede6, slab: [0.2, SLAB], worn: 0.2, flats: { rail: 'none', cloth: false, stripes: false },
  ring: [[-5.3, -1.9, 1], [0.3, -1.7, 1], [0.5, 3.9, 2], [4.7, 7.3, 2], [6.3, 7.3, 1], [6.35, 10.83, 1], [-5.5, 10, 0]],
  frames: { B: { wall: 0 }, C: { wall: 1 }, G: { wall: 2 }, H: { wall: 3 }, E: { wall: 4 }, F: { wall: 5 } },
  storeys: { 0: [[5.6, 'blind']], 1: [[5.6, 'blind']], 2: [[5.4, 'blind']], 3: [[1.6, 'blind']], 4: [[3.53, 'blind']], 5: [[2.35, 'blind', { tint: 0xc6c4c6 }], [7.3, 'blind'], [11.88, 'blind', { tint: 0xa7a19c }]] },
  plain: [['F', 0, 3.6, -0.8, 4.9, 0, 0xb9b5b1], ['F', 3.6, 5.25, -0.8, 4.9, 0, 0xc4c0bf], ['F', 5.25, 6.5, -0.8, 4.9, 0, 0x7d5f50], ['F', 6.5, null, -0.8, 4.9, 0, 0xa29da3], ['E', 0, null, -0.8, 4.9, 0, 0xb0abb2], ...['B', 'C', 'G', 'H'].map((f) => [f, 0, null, -0.8, 4.9, 0, 0xc4c0ba])],
  panes: [['F', 0.3, 0.95, 5.3, 7.1, 0.04, WINDOW, 0, 1, 1], ['F', 8.8, 10.6, 4.95, 7.2, 0.04, WINDOW, 0, 1, 1]],
  boxes: [
    ['F', 0, 11.9, 4.5, 4.9, 0, 1.36, SLAB], ['F', 0, 2.35, 7.85, 8.05, 0, 1.3, SLAB], ['F', 7.2, 11.9, 8.15, 8.4, 0, 1.4, SLAB],
    ['F', 11.55, 11.86, 3.55, 4.5, 0, 1.33, 0x8b878d], ['F', 7.32, 7.38, 5.7, 8.15, 0.1, 1.36, 0xe0cfa4],
    ['F', 3.85, 5.2, -0.6, 0.22, 0, 0.75, 0xcdc9c3], ['F', 3.85, 5.2, 0.22, 0.44, 0, 0.4, 0xd6d2cc],
    ['F', 1.75, 2.3, 6.9, 7.5, 0, 0.4, 0xb8b2a8], ['F', 11.2, 11.82, 4.92, 5.6, 0.75, 1.1, 0xd9d8d4], ['F', 11.3, 11.85, 6.7, 7.2, 0, 0.35, 0xd9d8d4],
    ['F', 9.05, 9.6, -0.2, 1, 0.45, 0.9, 0x7a4232], ['E', 0.05, 0.15, 0, 8.7, 0, 0.1, 0x9a969a],
    ['F', 2.65, 3.15, 8.7, 16, -8.15, -7.65, MAST],
    ...legs.map(([u, o]) => ['F', u - 0.05, u + 0.05, 8.7, 14.5, o - 0.05, o + 0.05, MAST]),
    ...[10.4, 12.2].flatMap((y) => [-8.6, -7.2].map((o) => ['F', 2.2, 3.6, y, y + 0.07, o - 0.03, o + 0.03, MAST])),
  ],
  rails: [['F', 7.35, 11.15, 4.9, 1, 1.32, 'bars', 0x4b4444]],
  cloths: [['F', 0.03, 3.4, 4.3, 1.75, 1.75, 0xe4e1da, 0.25], ['F', 5.05, 11.5, 3.15, 1.75, 0.8, 0xc9c4c4, 0.22], ['F', 7.9, 11.8, 8.12, 2.1, 1, 0xd9d2cc]],
  boards: [...strips.map((s) => s.board), ['F', 5.26, 11.87, 0, 3.3, 0.05, 'liosion-h3 coffee', 0.12], ['F', 0.02, 3.58, 0, 3, 0.05, 'liosion-h3 grill', 0.1], ['F', 3.98, 5, 0.44, 3.4, 0.05, 'liosion-h3 gate'],
    ['F', 2.9, 4.3, 5.75, 7.45, 0.05, 'liosion-h3 shutter'], ['F', 5.35, 6.75, 5.75, 7.45, 0.05, 'liosion-h3 shutter'], ['F', 1.2, 1.7, 5.3, 7.1, 0.05, 'liosion-h3 shutter'],
    ['F', 7.4, 11.1, 4.92, 5.86, 1.28, 'liosion-h3 screen'], ['F', 7.35, 8.4, 5.95, 8.12, 1.38, 'liosion-h3 sail'], ['F', 7.9, 11.8, 6.88, 7.12, 2.12, 'liosion-h3 red'],
    ['E', 0.18, 3.1, 5.4, 8.7, 0.04, 'liosion-h3 mural'], ['E', -1.3, -0.05, 3.6, 4.45, 0.04, 'liosion-h3 badge']],
  pictures: {
    ...Object.fromEntries(strips.map((s, k) => [`liosion-h3 s${k}`, s.picture])),
    'liosion-h3 coffee': [663, 330, coffee], 'liosion-h3 grill': [360, 300, grill], 'liosion-h3 gate': [104, 300, gate], 'liosion-h3 mural': [292, 330, mural], 'liosion-h3 badge': [125, 85, badge],
    'liosion-h3 shutter': [112, 136, slats('#dedcd7', '#b3b0ab', 6, false)], 'liosion-h3 screen': [296, 75, slats('#5d5150', '#332c2d', 7, true)], 'liosion-h3 sail': [84, 170, slats('#e3d2a6', '#d3c092', 21, true)], 'liosion-h3 red': [32, 8, (g, w, h) => ground(g, w, h, '#a5302e')],
  },
  glows: [['F', 8, 1.2, 3, 2.6, 2, 1.1], ['F', 1.8, 1.2, 2.6, 2.2, 2, 0.9]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '13_16': { 19702: island } };
