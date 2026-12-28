// Κηφισίας 75 in Αμπελόκηποι, the Admiral sport shop under a curtain wall. Measured on Mapillary 606281750933860 (August 2022), and on 694507028227359, 1251900302259383 and 5073100106079903 (January 2022) for the ground floor.
// The real house begins 1.2 m further left than the map's: its widths are pressed by 0.935, so that it does not run into its neighbour.
import { BIG, DOOR, OFFICE, ground, says } from './draw.js';

const AT = [2683, -1703];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const WHITE = 0xe9eae6, CREAM = 0xe6d8bd;

const ROW = 1.49, TOP = 21.7;
/** Odd panes that caught another piece of sky in the photograph: they are what makes the front a chequerboard. */
const DEEP = new Set(['-1,3', '-1,5', '0,2', '1,0', '3,2', '3,7', '3,8']);
function curtain(g, w, h) {
  const m = w / 11, r = dice(31); ground(g, w, h, '#eef1ef');
  for (let row = -1; row < 10; row++) for (let c = 0; c < 10; c++) {
    const x = (c < 5 ? c * 0.98 : 5.65 + (c - 5) * 1.07) * m, a = (c < 5 ? 0.98 : 1.07) * m;
    const y = row < 0 ? 0 : (0.4 + row * ROW) * m, b = (row < 0 ? 0.4 : ROW) * m, low = row > (c < 5 ? 6 : 5);
    const opens = row >= 0 && row % 2 === 0 && [1, 3, 6, 8].includes(c), k = r();
    const f = g.createLinearGradient(x, y, x + a, y + b), [p, q] = DEEP.has(`${row},${c}`) ? ['#3f78c4', '#2f62ab'] : low ? [['#64809a', '#465c72'], ['#7f9fb8', '#58728a'], ['#566d85', '#3d5063']][Math.floor(k * 3)] : [['#a9d8ee', '#8cc4e4'], ['#8fc6e6', '#74b2dc'], ['#c3e6f2', '#a4d5ea']][Math.floor(k * 3)];
    f.addColorStop(0, p), f.addColorStop(1, q); const e = opens ? 4 : 1.5;
    (g.fillStyle = f), g.fillRect(x + e, y + e, a - 2 * e, b - 2 * e);
    if (!opens) continue;
    g.save(), g.translate(x + a / 2, y + b / 2);
    if (row < 3) (g.rotate(-1.05)), (g.fillStyle = 'rgba(245,248,250,.85)'), g.fillRect(-b * 0.42, -a * 0.17, b * 0.84, a * 0.34), says(g, 'ΓΡΑΨΑ', 0, 1, b * 0.8, 'plain', a * 0.32, '#3c5f92', 800);
    else if (row === 4 && (c === 1 || c === 6)) (g.fillStyle = '#e8ecee'), g.fillRect(-a * 0.34, -b * 0.34, a * 0.68, b * 0.68), (g.strokeStyle = '#c8322e'), (g.lineWidth = 4), g.beginPath(), g.moveTo(-a * 0.24, -2), g.lineTo(-a * 0.08, a * 0.14), g.lineTo(a * 0.24, -a * 0.24), g.stroke();
    else if (row === 4) ['GMAT', 'GRE', 'SAT', 'TOEFL', 'IELTS'].forEach((t, i) => says(g, t, 0, (i - 2) * b * 0.16, a * 0.7, 'plain', b * 0.13, '#f7fafb'));
    else (g.fillStyle = '#e9eef0'), g.fillRect(-a * 0.3, -2, a * 0.6, 3);
    g.restore();
  }
  (g.fillStyle = '#f1f2ef'), g.fillRect(4.92 * m, 0, 0.71 * m, h);
}

/** The crown over a striped shield. */
function crest(g, x, y, s, col, back) {
  (g.strokeStyle = col), (g.lineWidth = s * 0.09), g.beginPath(), g.arc(x, y - s * 0.36, s * 0.15, 0, 7), g.stroke();
  (g.fillStyle = col), g.beginPath(), g.moveTo(x - s * 0.52, y - s * 0.2), g.lineTo(x + s * 0.52, y - s * 0.2), g.lineTo(x + s * 0.44, y + s * 0.5), g.lineTo(x - s * 0.44, y + s * 0.5), g.fill();
  (g.fillStyle = back); for (const k of [-0.11, 0.02, 0.15]) g.fillRect(x - s * 0.5, y + s * k, s, s * 0.05);
  says(g, 'Admiral', x, y + s * 0.35, s * 0.8, 'plain', s * 0.22, back, 800);
}
/** The two leaning figures, back to back. */
function kappa(g, x, y, s, col) {
  (g.fillStyle = col); for (const d of [-1, 1]) g.beginPath(), g.arc(x + d * s * 0.2, y - s * 0.24, s * 0.12, 0, 7), g.fill(), g.beginPath(), g.moveTo(x + d * s * 0.06, y - s * 0.1), g.lineTo(x + d * s * 0.3, y - s * 0.12), g.lineTo(x + d * s * 0.62, y + s * 0.3), g.lineTo(x + d * s * 0.36, y + s * 0.3), g.lineTo(x + d * s * 0.26, y + s * 0.12), g.lineTo(x + d * s * 0.1, y + s * 0.3), g.fill();
}
const strokes = (g, x, y, w, col) => { (g.strokeStyle = col), (g.lineWidth = 1.5), g.beginPath(), g.moveTo(x, y); for (let k = 1; k < 9; k++) g.lineTo(x + (w * k) / 8, y + (k % 2 ? -3 : 3)); g.stroke(); };

function sign(g, w, h) {
  ground(g, w, h, '#5a4b49'); (g.strokeStyle = 'rgba(150,112,106,.45)'), (g.lineWidth = 1.2);
  for (let y = 9, k = 0; y < h; y += 17, k++) for (let x = (k % 2) * 13; x < w; x += 26) g.beginPath(), g.arc(x, y - 3, 3, 0, 7), g.moveTo(x - 8, y + 2), g.lineTo(x + 8, y + 2), g.moveTo(x - 7, y + 5), g.lineTo(x + 7, y + 5), g.stroke();
  const y = h * 0.79, b = h * 0.09;
  for (const [a, z, col] of [[0, 0.045, '#d23a34'], [0.045, 0.175, '#8d8580'], [0.175, 0.305, '#d23a34'], [0.69, 0.82, '#d23a34'], [0.82, 0.955, '#8d8580'], [0.955, 1, '#d23a34']]) (g.fillStyle = col), g.fillRect(w * a, y, w * (z - a) - 1, b);
  strokes(g, w * 0.075, y + b / 2, w * 0.08, '#3a3432');
  for (const x of [0.24, 0.755]) kappa(g, w * (x - 0.043), y + b * 0.5, b * 0.8, '#fff'), says(g, 'Kappa', w * (x + 0.014), y + b * 0.55, w * 0.08, 'plain', b * 1.05, '#fff', 800);
  says(g, 'STARTER', w * 0.895, y + b * 0.55, w * 0.09, 'plain', b * 0.95, '#2c2725', 800);
  crest(g, w * 0.29, h * 0.36, h * 0.5, '#f3edd2', '#4a3d3b');
  for (const [d, col] of [[3, '#2d2423'], [0, '#f3edd2']]) says(g, 'Admiral', w * 0.56 + d, h * 0.42 + d, w * 0.4, 'plain', h * 0.52, col, 900), says(g, 'sport shops', w * 0.5 + d * 0.7, h * 0.81 + d * 0.7, w * 0.36, 'plain', h * 0.23, col, 900);
  (g.strokeStyle = '#b9b2ab'), (g.lineWidth = 3), g.strokeRect(1, 1, w - 2, h - 2);
}

/** Shelves full of trainers on a wall of the shop. */
function shoes(g, x, y, w, h, n, seed) {
  const r = dice(seed), step = h / n; (g.fillStyle = '#1b1a1b'), g.fillRect(x, y, w, h);
  for (let k = 0; k < n; k++) for (let u = x + 3; u < x + w - 13; u += 15) {
    const v = y + step * (k + 0.78); (g.fillStyle = ['#d9d6d2', '#8d8f94', '#b8423c', '#efeeea', '#4d5566', '#c9c4bd'][Math.floor(r() * 6)]);
    g.beginPath(), g.moveTo(u, v), g.lineTo(u, v - 6), g.lineTo(u + 4, v - 5), g.lineTo(u + 12, v - 2), g.lineTo(u + 12, v), g.fill(), (g.fillStyle = '#eceae6'), g.fillRect(u, v, 12, 1.5);
  }
}
const WIDE = 9.7, HIGH = 3.5;
function shop(g, w, h) {
  const m = w / WIDE, Y = (y) => h - y * m, box = (a, z, lo, hi, col) => ((g.fillStyle = col), g.fillRect(a * m, Y(hi), (z - a) * m, (hi - lo) * m));
  ground(g, w, h, '#1d1a1b'), box(0, WIDE, 0, 0.25, '#8b8580');
  box(0, 0.88, 0, HIGH, '#6d6561');
  for (const [lo, col, what] of [[2.3, '#262122', 'Admiral'], [1.65, '#cf3431', 'Kappa'], [1, '#8a8681', ''], [0.3, '#262122', 'STARTER']]) {
    box(0.08, 0.8, lo, lo + 0.6, '#d5d0ca'), box(0.1, 0.78, lo + 0.02, lo + 0.58, col);
    if (what) says(g, what, 0.44 * m, Y(lo + 0.18), 0.6 * m, 'plain', 0.19 * m, '#f4f1ea', 800); else strokes(g, 0.2 * m, Y(lo + 0.2), 0.48 * m, '#2f2b29');
    if (what === 'Kappa') kappa(g, 0.44 * m, Y(lo + 0.42), 0.24 * m, '#fff');
  }
  box(0.9, 5.4, 2.62, HIGH, '#171415'), crest(g, 1.35 * m, Y(2.98), 0.55 * m, '#d9d3c4', '#171415');
  says(g, 'Admiral', 2.95 * m, Y(3.08), 2.1 * m, 'plain', 0.58 * m, '#e4dfd2', 900), box(1.95, 3.95, 2.68, 2.8, '#cf3431'), says(g, 'SPORT SHOPS', 2.95 * m, Y(2.735), 1.7 * m, 'plain', 0.1 * m, '#fff'), kappa(g, 4.65 * m, Y(3), 0.62 * m, '#e2504a');
  shoes(g, 1 * m, Y(2.5), 2.1 * m, 2.1 * m, 9, 5);
  (g.fillStyle = 'rgba(205,45,42,.9)'), g.beginPath(), g.arc(2 * m, Y(1.55), 0.3 * m, 0, 7), g.fill(), strokes(g, 1.8 * m, Y(1.55), 0.4 * m, '#fff');
  box(3.12, 3.5, 0.3, 2.5, '#2b2728'), box(3.2, 3.42, 0.4, 1.3, '#5b2a33'), box(3.2, 3.42, 1.35, 1.9, '#d8d5cf');
  box(3.55, 4.55, 0.05, 2.55, '#0e0d0e'), box(3.6, 4.5, 0.05, 2.5, '#262223'), box(3.75, 4.35, 0.5, 1.7, '#3a3132');
  box(4.62, 5.38, 0.3, 2.55, '#3a3938'); for (const [k, col] of [[0, '#d8dad6'], [1, '#93b83a'], [2, '#3c9a78'], [3, '#d9c23a']]) (g.fillStyle = col), g.beginPath(), g.arc(5.22 * m, Y(2.4 - 0.2 * k), 0.09 * m, 0, 7), g.fill();
  box(4.72, 5.02, 1.7, 2, '#e6e4de'), box(4.72, 5.08, 0.85, 1.25, '#dedcd6');
  box(5.42, 6.08, 0, HIGH, '#7b736e');
  for (const [lo, hi, col, what] of [[1.85, 3.4, '#cf3431', 'Kappa'], [0.25, 1.75, '#242021', 'Admiral']]) box(5.5, 6, lo, hi, '#e5e0d8'), box(5.53, 5.97, lo + 0.03, hi - 0.03, col), g.save(), g.translate(5.76 * m, Y((lo + hi) / 2)), g.rotate(-Math.PI / 2), says(g, what, 0, 0, 1.2 * m, 'plain', 0.32 * m, '#f5f2ea', 800), g.restore();
  box(6.12, 9.66, 0.25, HIGH, '#2a2c27'), box(6.12, 9.66, 2.75, HIGH, '#6f9a35'), box(9.3, 9.66, 0.25, HIGH, '#79b52f');
  (g.fillStyle = '#f7fbe9'); for (let k = 0; k < 7; k++) g.fillRect((6.4 + 0.42 * k) * m, Y(3.1 - 0.12 * (k % 2)), 7, 3);
  shoes(g, 6.45 * m, Y(2.5), 2.05 * m, 2.1 * m, 9, 12), box(8.62, 9.2, 0.5, 2.2, '#c9c6c0'); for (let k = 0; k < 6; k++) box(8.66, 9.16, 0.58 + 0.27 * k, 0.72 + 0.27 * k, ['#5a5553', '#a33a35', '#3a4152'][k % 3]);
  for (const [k, col] of [[0, '#e0a52e'], [1, '#cc3a33'], [2, '#d96b2b']]) (g.fillStyle = col), g.beginPath(), g.arc(6.28 * m, Y(2.6 - 0.35 * k), 0.12 * m, 0, 7), g.fill();
  (g.fillStyle = '#b9bdba'); for (const u of [0.9, 3.53, 4.56, 5.4, 6.1, 7.7, 9.64]) g.fillRect(u * m - 1, Y(u < 6 ? 2.6 : 3.4), 2.5, (u < 6 ? 2.4 : 3.2) * m);
}
function posters(g, w, h) {
  ground(g, w, h, '#e4dfd2'), (g.fillStyle = '#2d5c80'), g.fillRect(w * 0.5, h * 0.03, w * 0.3, h * 0.17), says(g, '75', w * 0.65, h * 0.135, w * 0.2, 'plain', h * 0.1, '#eef3f5');
  for (const x of [0.27, 0.74]) (g.fillStyle = '#f6f6f4'), g.fillRect(w * (x - 0.22), h * 0.26, w * 0.44, h * 0.62), (g.strokeStyle = '#3f8fc0'), (g.lineWidth = 3), g.beginPath(), g.ellipse(w * x, h * 0.43, w * 0.17, h * 0.12, -0.2, 0.6, 5.6), g.stroke(), says(g, 'ΓΡΑΨΑ', w * x, h * 0.44, w * 0.38, 'plain', h * 0.13, '#23344f', 900), strokes(g, w * (x - 0.16), h * 0.68, w * 0.32, '#c8322e'), (g.fillStyle = '#c8322e'), g.fillRect(w * (x - 0.2), h * 0.78, w * 0.4, h * 0.05);
}

const cell = (c, row) => { const u = 0.95 + (c < 5 ? c * 0.98 : 5.65 + (c - 5) * 1.07), y = TOP - 0.4 - row * ROW; return ['F', u + 0.05, u + (c < 5 ? 0.93 : 1.02), y - ROW + 0.05, y - 0.05, 0.09, BIG, OFFICE]; };
const admiral = {
  name: 'kifisias-h9 admiral', at: AT, seed: 20504, levels: 6, gf: 6.4, fh: 3.1, back: 0, first: 9, paint: WHITE, slab: [0.2, WHITE],
  ring: [[-3.7, 5.7, 0], [-11.1, 1, 2], [-13.2, -0.6, 2], [-5.6, -12.2, 0], [3.6, -5.7, 1]],
  frames: { F: { wall: 4 } },
  storeys: { 4: [[13.54, 'blind']] },
  plain: [['F', 0, null, -0.8, 6.4, 0, 0xe2ddd0]],
  panes: [['F', 9.85, 10.75, 0, 2.6, 0.05, DOOR], ['F', 10.95, 11.95, 4.95, 6.35, 0.05, BIG, OFFICE], ...[[0, 7], [4, 7], [2, 8], [5, 7], [9, 8], [7, 6], [9, 6]].map(([c, row]) => cell(c, row))],
  boxes: [
    ['F', 5.86, 6.56, 6.4, 21.7, 0, 0.16, WHITE], ['F', 0, 0.9, 6.4, 21.7, 0, 0.12, WHITE], ['F', 12, 13.2, 4.9, 21.7, 0, 0.12, WHITE], ['F', 0, 13.3, 21.72, 22.3, -0.25, 0.14, WHITE], ['F', 7.1, 9.2, 21.9, 23.2, -2.4, -0.3, WHITE],
    ['F', 0.05, 10.8, 3.8, 6.42, 0, 0.9, 0x54484a], ['F', 10.82, 13.4, 3.75, 4.85, 0, 1, WHITE], ['F', 12.35, 13.5, -0.4, 0.95, 0.95, 1.1, 0xe4dfd2], ['F', 12.35, 12.5, -0.4, 0.95, 0, 0.95, 0xe4dfd2],
    ...[1.3, 3.8, 6.2, 8.6].flatMap((u) => [['F', u, u + 0.05, 6.5, 6.55, 0.3, 1.75, 0x2b2a2a], ['F', u - 0.13, u + 0.18, 6.38, 6.5, 1.65, 1.85, 0x2b2a2a]]),
  ],
  // The game's pavement is wider than the real one: the railing goes with the kerb, not with its measured 4.6 m.
  rails: [['F', 0.1, 13.2, 22.3, 0.7, -0.05, 'bars', 0xd9dad6], ['F', 12.4, 13.45, 0.95, 0.6, 1.02, 'bars', 0x3a3836], ['F', 4.3, 8.3, -0.1, 0.95, 8, 'bars', 0x3d3a36]],
  cloths: [['F', 0.1, 6.3, 3.78, 1.6, 0.6, CREAM, 0.9], ['F', 6.4, 11.6, 3.74, 1.6, 0.6, CREAM, 0.9]],
  boards: [['F', 0.95, 11.95, 6.4, 21.7, 0.05, 'kifisias-h9 curtain'], ['F', 0.07, 10.78, 3.82, 6.4, 0.93, 'kifisias-h9 sign', 0.35], ['F', 0.05, 9.75, 0, 3.5, 0.06, 'kifisias-h9 shop', 0.45], ['F', 10.85, 12.3, 1.1, 3.1, 0.06, 'kifisias-h9 posters']],
  pictures: { 'kifisias-h9 curtain': [440, 612, curtain], 'kifisias-h9 sign': [700, 169, sign], 'kifisias-h9 shop': [698, 252, shop], 'kifisias-h9 posters': [150, 207, posters] },
  glows: [['F', 2.4, 1.4, 3.2, 2.8, 2, 1.2], ['F', 7.8, 1.4, 3.2, 2.8, 2, 1.2]],
  street: [['clear', 'F', 8.6, 7.9, 1.5, 'tree'], ['bush', 'F', 13, 0.5, 1.7], ['basket', 'F', 1.2, 3.6]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '28_20': { 20504: admiral } };
