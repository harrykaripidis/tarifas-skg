// The painted factory and the SMK showroom beside it on Πειραιώς. Measured on Mapillary 6496603867051062, 1643147852811929, 790385662507876, 3547265562228359 and 550189317275751 (January 2023).
// The mural is one drawing over 33 m of wall, cut into boards because a single picture would be too wide. Phone numbers on the notices are left as strokes.
import { BIG, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [-5092, 2167];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
// The two straightened photographs stood off the true wall, so their pixels are stretched about the place of the camera to agree with each other.
const A = (px) => 31.4 + ((px - 80) / 40 - 21.8) * 1.05, B = (px) => 45.6 + ((px - 80) / 40 - 15.8) / 0.88;

const GREY = '#b7bab8', PINK = '#d58fa6', INK = '#2b2c30';
/** Draws in metres of the wall: u from u0, y from y0 up. */
const wall = (u0, u1, y0, y1, back, draw) => (g, w, h) => {
  const m = w / (u1 - u0), X = (u) => (u - u0) * m, Y = (y) => h - ((y - y0) / (y1 - y0)) * h; ground(g, w, h, back);
  draw({ g, m, X, Y, box: (a, b, c, d, col) => ((g.fillStyle = col), g.fillRect(X(a), Y(d), (b - a) * m, Y(c) - Y(d))), blob: (u, y, a, b, col, turn = 0) => ((g.fillStyle = col), g.beginPath(), g.ellipse(X(u), Y(y), a * m, b * m, turn, 0, 7), g.fill()) });
};
const bricks = (p, a, b, c, d, seed, part = 0.8) => {
  const r = dice(seed); let row = 0;
  for (let y = c; y < d; y += 0.2, row++) for (let u = a + (row % 2) * 0.24; u < b - 0.3; u += 0.48) if (r() < part) p.box(u, u + 0.45, y, y + 0.17, '#e4e6e3'), p.box(u + 0.03, u + 0.42, y + 0.02, y + 0.13, '#484b50');
};
const swirls = (p, a, b, c, d, seed) => {
  const r = dice(seed), { g, m, X, Y } = p; p.box(a, b, c, d, PINK);
  for (let k = 0; k < (b - a) * 5; k++) {
    let u = a + (b - a) * r(), y = c + (d - c) * r(); (g.strokeStyle = ['#c9cbc9', '#eeeeea', '#b9bcbb', '#b84f76'][k % 4]), (g.lineWidth = m * (0.06 + 0.09 * r())), g.beginPath(), g.moveTo(X(u), Y(y));
    for (let j = 0; j < 3; j++) { const v = u + (r() - 0.5) * 1.1, z = c + (d - c) * r(); g.quadraticCurveTo(X(u + (r() - 0.5)), Y(y + (r() - 0.5) * 0.8), X(v), Y(z)), (u = v), (y = z); } g.stroke();
  }
};
/** Steel window with small panes; `shut` are the lights closed with brown board, `open` the black ones. */
const steel = (p, a, b, c, d, n, shut = [], open = []) => {
  const s = (b - a) / n; p.box(a - 0.06, b + 0.06, c - 0.06, d + 0.06, '#33434e');
  for (let k = 0; k < n; k++) for (let j = 0; j < 4; j++) { const e = (d - c) / 4, low = j < 3; p.box(a + k * s + 0.03, a + (k + 1) * s - 0.03, c + j * e + 0.03, c + (j + 1) * e - 0.03, low && shut.includes(k) ? '#6d5a4c' : low && open.includes(k) ? '#14171a' : ['#5b7b98', '#66869f', '#4d6b88'][(k * 2 + j) % 3]); }
};
const wheel = (p, u, y, r) => { p.blob(u, y, r, r, '#222326'), p.blob(u, y, r * 0.62, r * 0.62, '#8d9090'), p.blob(u, y, r * 0.42, r * 0.42, '#2a2b2e'), p.blob(u, y, r * 0.16, r * 0.16, '#d5d6d3'); };
const strokes = (p, a, b, y, high, col, seed) => { const r = dice(seed); for (let u = a; u < b - 0.05; u += 0.12 + 0.05 * r()) p.box(u, u + 0.08, y, y + high * (0.7 + 0.3 * r()), col); };

const wake = wall(8, 25.6, 4, 8.4, GREY, (p) => {
  const { g, m, X, Y } = p; swirls(p, A(120), A(210), 4.4, 5.7, 5), swirls(p, A(545), 25.6, 4.4, 5.6, 7);
  bricks(p, A(90), A(560), 4, 4.5, 3), bricks(p, A(150), A(480), 5.75, 6.3, 9), bricks(p, A(315), A(350), 6.2, 8.2, 4), bricks(p, A(560), 25.6, 5.6, 5.85, 12, 0.7);
  for (const [t, a, b] of [['E', 215, 285], ['UP', 355, 495]]) (g.lineWidth = m * 0.16), (g.strokeStyle = '#8c5660'), (g.lineJoin = 'round'), says(g, t, X((A(a) + A(b)) / 2) + 3, Y(5.05) + 3, m * 4, 'plain', m * 1.75, '#7c4f59', 900), says(g, t, X((A(a) + A(b)) / 2), Y(5.05), m * 4, 'plain', m * 1.75, '#eec3b4', 900);
  p.blob(A(365), 7.15, 1.25, 0.95, PINK, -0.3); for (let k = 0; k < 4; k++) p.blob(A(338 + 17 * k), 7 + 0.14 * k, 0.24, 0.72, INK, -0.25), p.blob(A(338 + 17 * k), 7.05 + 0.14 * k, 0.19, 0.64, '#e3e4e1', -0.25), p.blob(A(338 + 17 * k), 7.45 + 0.14 * k, 0.12, 0.16, '#8e9192'); p.blob(A(385), 6.55, 0.6, 0.24, '#d8dad7', -0.35);
  steel(p, A(262), A(308), 6.25, 8.25, 2, [0, 1]), steel(p, A(417), A(448), 6.75, 8.1, 2, [0, 1]), steel(p, A(499), A(541), 5.2, 7.95, 3), steel(p, A(626), A(673), 5.8, 7.7, 2, [0, 1]);
});
const wheels = wall(25.6, 41, 4.2, 8.4, GREY, (p) => {
  bricks(p, 25.7, 41, 5.6, 5.95, 21, 0.75), bricks(p, A(995), A(1050), 5.9, 6.4, 23, 0.7), bricks(p, A(1265), 41, 5.9, 6.5, 22, 0.8), swirls(p, 25.6, 41, 4.35, 5.65, 31), bricks(p, 25.6, 41, 4.2, 4.4, 24, 0.6);
  steel(p, A(772), A(990), 6, 7.85, 9, [5, 6], [2, 3]), steel(p, A(1057), A(1262), 6, 7.85, 9, [2, 3], [5, 6]), p.box(A(772), A(940), 7.95, 8.25, '#cbb78d');
  wheel(p, A(905), 5.1, 0.66), wheel(p, A(1090), 5.0, 0.72), p.box(A(1113), A(1193), 4.55, 5.65, '#e9dfb4'), says(p.g, 'ΠΩΛΕΙΤΑΙ', p.X(A(1153)), p.Y(5.36), p.m * 1.9, 'plain', p.m * 0.42, '#a8671d'), strokes(p, A(1125), A(1180), 4.95, 0.17, '#5d4a30', 3), strokes(p, A(1120), A(1187), 4.64, 0.2, '#4a3f33', 8);
});
const face = wall(41, 58, 4.2, 9.9, GREY, (p) => {
  const { g, m, X, Y } = p; bricks(p, 41, 57, 5.9, 6.5, 41, 0.75), bricks(p, B(700), B(890), 8.2, 8.6, 43, 0.5), bricks(p, B(1090), 58, 4.2, 7.6, 42, 0.9), swirls(p, 41, B(1100), 4.25, 6.05, 47), swirls(p, B(1010), B(1075), 5.8, 8.4, 48);
  steel(p, B(587), B(703), 6.05, 8.2, 6, [2, 3]), steel(p, B(729), B(886), 6.05, 8.2, 8, [1, 2, 5, 6]), steel(p, B(905), B(1013), 6.05, 8.2, 6, [3]);
  p.blob(B(690), 5.95, 1.1, 0.36, INK, 0.1), p.blob(B(690), 6.02, 0.95, 0.24, '#8d9091', 0.1), p.blob(B(905), 5.95, 1.1, 0.36, INK, -0.1), p.blob(B(905), 6.02, 0.95, 0.24, '#8d9091', -0.1);
  const u = B(803); p.blob(u, 5, 2.1, 0.62, '#3a3b3f'), p.blob(u, 6.1, 0.98, 1.28, INK), p.blob(u, 6.15, 0.86, 1.16, '#9a9d9d'), p.blob(u, 6.8, 0.55, 0.36, '#c4c6c4'), p.blob(u - 0.55, 6, 0.3, 0.75, '#5b5e61'), p.blob(u + 0.55, 6, 0.3, 0.75, '#5b5e61'), p.blob(u, 7.2, 0.8, 0.22, INK), p.blob(u - 0.2, 6.9, 0.34, 0.05, '#77797b', 0.15), p.blob(u + 0.2, 6.7, 0.34, 0.05, '#77797b', -0.15);
  for (const s of [-1, 1]) p.blob(u + s * 0.36, 6.24, 0.32, 0.15, '#1c1d20', -s * 0.35), p.blob(u + s * 0.34, 6.17, 0.13, 0.045, '#f0f0ec', -s * 0.3), p.blob(u + s * 0.93, 6.2, 0.14, 0.3, '#707375'), p.blob(u + s * 0.55, 5.65, 0.16, 0.36, '#55575b', s * 0.4), p.blob(u + s * 0.38, 6.47, 0.42, 0.09, '#222326', -s * 0.45);
  p.blob(u, 5.88, 0.15, 0.24, '#d2d4d1'), p.blob(u, 5.43, 0.42, 0.15, '#1c1d20'), p.box(u - 0.34, u + 0.34, 5.37, 5.5, '#e8e8e3'); for (let k = -2; k < 3; k++) p.box(u + 0.13 * k - 0.012, u + 0.13 * k + 0.012, 5.36, 5.51, INK);
  const v = B(1075); p.blob(v + 0.1, 7.45, 0.55, 0.62, INK), p.blob(v + 0.55, 7.95, 0.4, 0.26, INK, -0.4), p.blob(v - 0.15, 7.25, 0.34, 0.44, '#c9cbc8'), p.blob(v + 0.15, 6.2, 0.55, 0.95, '#6d7073', 0.25), p.blob(v, 6.3, 0.34, 0.7, '#b6b9b7', 0.25), p.blob(v - 0.65, 6.55, 0.8, 0.17, '#8d9091', 0.5), p.blob(v - 0.1, 5.1, 0.95, 0.42, '#3a3b3f', -0.2), p.blob(v - 0.25, 5.2, 0.7, 0.24, '#a3a6a5', -0.2), p.blob(v + 0.2, 4.55, 0.75, 0.26, '#55575b');
  // the legs of the man on the tower hang down to here
  p.blob(B(905), 9.2, 0.26, 0.95, '#4c4e52', 0.2), p.blob(B(903), 9.2, 0.13, 0.75, '#b3b6b4', 0.2), p.blob(B(985), 9.1, 0.3, 1, '#4c4e52', -0.5), p.blob(B(983), 9.1, 0.15, 0.8, '#b3b6b4', -0.5);
  (g.strokeStyle = '#d06f92'), (g.lineWidth = m * 0.06), g.beginPath(); const r = dice(6); for (let k = 0; k < 14; k++) { const a = B(890 + 150 * r()), y = 8.3 + 1.4 * r(); g.moveTo(X(a), Y(y)), g.quadraticCurveTo(X(a + 0.5), Y(y + 0.4), X(a + 0.2), Y(y - 0.5)); } g.stroke();
});
const climber = wall(50.5, 55.7, 9.9, 14.4, '#bcc0bd', (p) => {
  const { g, m, X, Y } = p, r = dice(77); p.box(50.5, 55.7, 13.9, 14.4, '#d9d9d3'); for (let k = 0; k < 26; k++) p.blob(52.5 + 3 * r(), 12.4 + 1.9 * r(), 0.12 + 0.4 * r(), 0.1 + 0.25 * r(), ['#d5d6d0', '#c8cbc6', '#a9ada9'][k % 3]);
  (g.strokeStyle = '#d06f92'), (g.lineWidth = m * 0.07), g.beginPath(); for (let k = 0; k < 26; k++) { const side = k % 2 ? 50.7 + 0.6 * r() : 53.6 + 1 * r(), y = 10 + 2.3 * r(); g.moveTo(X(side), Y(y)), g.bezierCurveTo(X(side + 0.7), Y(y + 0.3), X(side - 0.4), Y(y + 0.6), X(side + 0.3), Y(y + 0.8)); } g.stroke();
  for (const [u, y, a, b, t] of [[51.3, 12.9, 0.24, 0.85, 0.1], [51.8, 12.3, 0.3, 0.8, -0.5], [54, 13.1, 0.3, 0.9, 0.5], [53.4, 12.6, 0.5, 0.5, 0], [52.7, 12, 0.85, 0.95, 0.2], [52.6, 10.9, 0.62, 0.9, 0.1], [51.7, 10.4, 0.34, 0.85, 0.5], [53.1, 10.3, 0.36, 0.8, -0.2]])
    p.blob(u, y, a, b, '#45474b', t), p.blob(u - 0.06, y + 0.06, a * 0.72, b * 0.78, '#8f9292', t), p.blob(u - 0.1, y + 0.14, a * 0.36, b * 0.45, '#d9dbd8', t);
  p.blob(53, 13.25, 0.36, 0.46, '#3a3b3f'), p.blob(52.95, 13.2, 0.25, 0.34, '#b9bcba');
});
const gate = wall(12, 25.6, 0, 4, GREY, (p) => {
  const G = (a, b, c, d, col) => p.box(A(a), A(b), c, d, col); p.box(12, 25.6, 0, 0.85, '#58a0a2'), bricks(p, A(445), 25.6, 2.8, 4, 55, 0.6);
  G(215, 441, 0, 3.7, '#4f6963'); for (const x of [290, 365]) G(x, x + 2, 0, 3.7, '#38504b'); G(343, 430, 2, 3.95, '#2c2f31'), G(348, 425, 2.1, 3.85, '#a9adac'); const r = dice(12); for (let k = 0; k < 16; k++) p.blob(A(355 + 62 * r()), 2.3 + 1.4 * r(), 0.12 + 0.2 * r(), 0.15 + 0.25 * r(), ['#e6e7e4', '#3f4245', '#85898a'][k % 3]);
  G(446, 524, 0, 3, '#c3aa83'); for (let k = 0; k < 40; k++) p.blob(A(448 + 72 * r()), 3 * r(), 0.09, 0.07, ['#a98b63', '#d8c6a4'][k % 2]); G(462, 506, 0, 2.3, '#33474a'), G(466, 502, 1.2, 2.2, '#151a1c'); for (let k = 0; k < 4; k++) G(466, 502, 1.35 + 0.22 * k, 1.39 + 0.22 * k, '#8b9a98');
  steel(p, A(499), A(537), 3.2, 3.95, 2), G(575, 706, 0.75, 2.6, '#75797a'), G(578, 630, 0.8, 2.55, '#b08d5e'), G(633, 703, 0.8, 2.55, '#e0e2dc'), G(655, 661, 0.8, 2.55, '#6c7274'); for (let x = 636; x < 702; x += 7) G(x, x + 2, 0.85, 2.5, '#c0c5c0');
  G(588, 690, 2.65, 3.4, '#8a5b42'); for (let k = 0; k < 24; k++) p.blob(A(592 + 94 * r()), 2.75 + 0.55 * r(), 0.2, 0.06, ['#b98a68', '#6b4230'][k % 2]);
});
const gym = wall(0, 7, 0, 3, '#7f8f89', (p) => { // the sun-bleached window of a gym that has gone
  const { g, m, X, Y } = p; p.box(0, 7, 2.35, 3, '#39443f'), says(g, '108€', X(3.4), Y(2.7), m * 2, 'plain', m * 0.45, '#aebdb3'); p.box(2.5, 7, 0, 2.35, '#93a69e');
  for (let k = 0; k < 9; k++) (g.fillStyle = k % 2 ? '#486b62' : '#bccac2'), g.beginPath(), g.moveTo(X(2.9 + 0.42 * k), Y(0.1)), g.lineTo(X(3.35 + 0.42 * k), Y(0.1)), g.lineTo(X(3.9 + 0.3 * k), Y(1.5)), g.lineTo(X(3.65 + 0.3 * k), Y(1.5)), g.fill(); for (let k = 0; k < 8; k++) p.box(3.7 + 0.4 * k, 3.75 + 0.4 * k, 1.3, 2.2, '#dde3dc');
  p.box(0, 2.5, 0, 3, '#d8cdb7'); [['SUPER', 2.75, 0.3], ['ΠΡΟΣΦΟΡΑ', 2.42, 0.32], ['ΕΤΗΣΙΑ', 2.1, 0.28], ['ΣΥΝΔΡΟΜΗ', 1.8, 0.28], ['59 €', 1.25, 0.72], ['99 €', 0.5, 0.72]].forEach(([t, y, s], k) => says(g, t, X(k > 3 ? 1.55 : 1.25), Y(y), m * 2.3, 'plain', m * s, k > 1 && k < 4 ? '#4c443d' : '#b8483c', 800));
  p.box(0, 7, 0, 0.06, '#d9dad5'), p.box(6.9, 7, 0, 3, '#d9dad5'), p.box(2.47, 2.53, 0, 3, '#5a5f5b');
});
const elf = (g, w, h) => { ground(g, w, h, '#26282d'), says(g, 'elf', w * 0.38, h * 0.48, w * 0.5, 'plain', h * 0.5, '#f4f4f2', 900); const x = w * 0.71, y = h * 0.52, r = h * 0.17; (g.fillStyle = '#f1f1ef'), g.fillRect(x - r, y - r, 2 * r, 2 * r), (g.fillStyle = '#d5333a'), g.beginPath(), g.moveTo(x - r, y - r), g.lineTo(x + r * 1.2, y - r * 1.2), g.lineTo(x + r, y + r * 0.6), g.fill(), (g.fillStyle = '#3d6fb4'), g.beginPath(), g.moveTo(x - r, y), g.lineTo(x + r * 0.4, y + r * 1.2), g.lineTo(x - r, y + r * 1.1), g.fill(); };
const total = (g, w, h) => {
  ground(g, w, h, '#f1f1ee'); const x = h * 0.55, y = h * 0.5, r = h * 0.3; (g.lineWidth = h * 0.17), [['#d8402f', 3.4, 5.6], ['#e9a53a', 5.6, 7.2], ['#3b66b0', 0.9, 2.6], ['#6fa6d4', 2.6, 3.4]].forEach(([c, a, b]) => ((g.strokeStyle = c), g.beginPath(), g.arc(x, y, r, a, b), g.stroke())); says(g, 'TOTAL', w * 0.65, h * 0.54, w * 0.6, 'plain', h * 0.44, '#cf4a35');
};
const moved = wall(0, 2.8, 0, 2.8, '#f1f1ee', (p) => { says(p.g, 'ΜΕΤΑΦΕΡΘΗΚΑΜΕ', p.X(1.4), p.Y(2.5), p.m * 2.6, 'plain', p.m * 0.36, '#c43b41', 800); for (let k = 0; k < 6; k++) strokes(p, 0.6, 2.2 - 0.1 * (k % 3), 1.85 - 0.27 * k, 0.13, k ? '#8a8c8c' : '#c43b41', k + 2); });
const hager = wall(0, 7, 0, 5.7, '#1b9bd7', (p) => {
  const { g, m, X, Y } = p; says(g, 'Design', X(3.6), Y(4.35), m * 2, 'plain', m * 0.52, '#45d6c0', 500), says(g, '& καινοτομία', X(4.1), Y(3.92), m * 2.6, 'plain', m * 0.4, '#f1f7f9', 500), strokes(p, 3.2, 5, 5.05, 0.13, '#d8edf5', 4), says(g, ':hager', X(4), Y(0.52), m * 2, 'plain', m * 0.55, '#f4f9fb', 800);
  for (const [a, b, c, d] of [[1.65, 2.65, 2.55, 3.5], [2.85, 4.05, 1.65, 3.5], [4.3, 5.25, 2.45, 3.3]]) p.box(a + 0.05, b + 0.05, c - 0.06, d - 0.06, '#1677a6'), p.box(a, b, c, d, '#e8ebea'); p.box(3, 3.9, 2.65, 3.4, '#cfd4d4'), p.box(3, 3.9, 1.75, 2.5, '#cfd4d4'), p.blob(3.45, 2.12, 0.29, 0.29, '#8b9293'), p.blob(3.35, 2.12, 0.05, 0.05, INK), p.blob(3.55, 2.12, 0.05, 0.05, INK), p.blob(5.9, 2.85, 0.55, 0.55, '#e8ebea'), p.blob(5.9, 2.85, 0.12, 0.28, '#26292b');
});
const letting = wall(0, 3.2, 0, 1.35, '#565a5a', (p) => { strokes(p, 0.2, 2.9, 0.8, 0.3, '#d4d6d2', 5), strokes(p, 0.2, 2.6, 0.2, 0.42, '#eceeea', 9); });

const WHITE = 0xf6f6f3, STAIN = 0xb7bab8, TEAL = 0x58a0a2, DARK = 0x55524e;
// The long front has two more corners in a straight line: the game takes for loose whatever lies over 20 m from a corner of its house.
const factory = {
  name: 'pireos-h1 factory', at: AT, seed: 20878, levels: 2, gf: 5, fh: 4.9, back: 0, first: 9, paint: STAIN, slab: [0.2, 0x9b9c98], worn: 0.1,
  ring: [[-27.5, -29.2, 2], [-14.8, -33.7, 2], [-16.7, -38.9, 2], [-12.3, -40.5, 1], [3.2, 3.3, 1], [-15.36, 9.83, 1], [-34.23, 16.46, 1], [-53.1, 23.1, 2], [-61.9, -1.9, 2], [-50.8, -5.9, 2], [-58, -26.3, 2], [-44.8, -30.9, 2], [-38.8, -13.8, 2], [-23.9, -19.1, 2]],
  frames: { E: { wall: 3 }, N: { wall: 6, from: [0, 0], to: [59.68, 0] }, back: { wall: 6, from: [25.9, -8], to: [32.2, -8] }, left: { wall: 6, from: [25.9, 0], to: [25.9, -8] }, right: { wall: 6, from: [32.2, -8], to: [32.2, 0] }, tower: { wall: 6, from: [50.5, -15], to: [50.5, 0] } },
  storeys: { 3: [[46.46, 'blind']], 4: [[19.68, 'blind']], 5: [[20, 'blind']], 6: [[20, 'blind']] },
  plain: [['E', 0, null, -0.8, 5, 0, WHITE], ['N', 0, 12, -0.8, 0.85, 0, TEAL], ['N', 0, 12, 0.85, 5, 0, STAIN], ['N', 12, 25.9, -0.8, 5, 0, STAIN], ['N', 32.2, null, -0.8, 5, 0, WHITE], ['back', 0, null, -0.8, 5, 0, 0x35322e], ['left', 0, null, -0.8, 5, 0, 0xb5a88f, 0.8], ['right', 0, null, -0.8, 5, 0, 0x7d7566, 0.6]],
  panes: [['left', 1, 2.3, 0.9, 2.7, 0.04, WINDOW, 0, 1, 1], ['left', 4.2, 5.2, 0, 2.4, 0.04, DOOR], ['tower', 9.5, 13.5, 11.8, 13.4, 0.04, BIG, OFFICE, 3, 1], ['N', 1.5, 2.9, 1.2, 3, 0.04, WINDOW, 0, 1, 1], ['N', 7.5, 9.3, 1.2, 3.2, 0.04, WINDOW, 0, 1, 1], ['N', 2.5, 3.8, 6.2, 8.2, 0.04, WINDOW, 0, 1, 1], ['N', 6, 7.3, 6.2, 8.2, 0.04, WINDOW, 0, 1, 1]],
  boxes: [
    ['N', 25.6, 40.6, 4.05, 4.3, 0, 1.3, DARK], ['N', 25.9, 32.2, 4.3, 5, -0.4, 0, DARK], ['N', 25.6, 25.95, -0.8, 4.05, 0, 0.2, 0x4d6a68], ['N', 39.5, 40.2, -0.8, 4.05, 0, 0.5, 0xd4d3cd],
    ['N', 25.6, 50.5, 9.9, 10.25, -0.3, 0.05, 0x77756f], ['N', 26.8, 31, 9.2, 10.4, 0.05, 0.12, 0xe2e1dc], ['N', 25.55, 25.75, 4.4, 9.9, 0, 0.12, 0x8f9290], ['N', 55.7, 59.65, 9.9, 10.05, -0.3, 0.05, 0x77756f],
    ['N', 50.5, 55.7, 9.6, 14.4, -15, 0, 0xb3afa1], ['N', 50.3, 55.9, 14.4, 14.6, -15.2, 0.12, 0x8b877d], ['N', 51.3, 54.9, 14.6, 14.85, -13, -0.8, 0x8f8b80],
    ['N', 59.5, 65.1, -0.8, 2.8, -0.45, 0, WHITE], ['N', 58, 65.1, 2.75, 8.5, -0.4, 0.14, 0x1a83b5], ['N', 63, 64.9, -0.4, 2.55, 0, 0.04, 0x81868a],
    ['N', 40.6, 58, 5.38, 5.44, 0.25, 0.3, WHITE], ['N', 40.6, 58, 4.4, 4.46, 0.25, 0.3, WHITE], ['N', 40.6, 58, 3.3, 3.4, 0, 0.3, WHITE], ...[0, 1, 2, 3, 4, 5, 6, 7, 8].map((k) => ['N', 40.7 + 2.15 * k, 40.76 + 2.15 * k, 3.4, 5.44, 0.24, 0.29, WHITE]),
    ['N', 6, 19, -0.2, 0.22, 2.7, 3.1, 0xb9ad97],
  ],
  rounds: [['N', 33.6, -2.5, 1.2, 9.8, 11.3, 0x7a5e4e], ['N', 33.6, -2.5, 1.7, 11.3, 11.75, 0x65554b], ['N', 33.6, -2.5, 2.2, 11.75, 12.25, 0x4b4541]],
  floors: [['N', [[25.9, 0], [32.2, 0], [32.2, -8], [25.9, -8]], 4.2, false, 0x8f8878]],
  rails: [['N', 32.4, 39.4, 0, 0.85, 0.35, 'bars', 0xd9dad5]],
  boards: [['N', 8, 25.55, 4, 8.4, 0.05, 'pireos-h1 wake'], ['N', 25.75, 41, 4.32, 8.4, 0.05, 'pireos-h1 wheels'], ['N', 41, 58, 4.2, 9.9, 0.05, 'pireos-h1 face'], ['N', 50.5, 55.7, 9.9, 14.4, 0.05, 'pireos-h1 climber'], ['N', 12, 25.6, 0, 4, 0.05, 'pireos-h1 gate'],
    ['N', 32.3, 39.4, 0.85, 4, 0.12, 'pireos-h1 gym'], ['N', 41.8, 45.2, 1, 3, 0.06, 'pireos-h1 elf'], ['N', 46, 49.8, 1.35, 2.6, 0.06, 'pireos-h1 total'], ['N', 50.6, 53.4, 0.3, 3, 0.06, 'pireos-h1 moved'], ['N', 58, 65.1, 2.75, 8.5, 0.18, 'pireos-h1 hager', 0.1], ['N', 12.4, 15.7, 8.55, 9.85, 0.08, 'pireos-h1 letting'], ['back', 1.6, 4.6, 0.9, 3, 0.05, 'pireos-h1 far']],
  pictures: { 'pireos-h1 wake': [700, 175, wake], 'pireos-h1 wheels': [700, 191, wheels], 'pireos-h1 face': [700, 235, face], 'pireos-h1 climber': [312, 270, climber], 'pireos-h1 gate': [660, 194, gate], 'pireos-h1 gym': [480, 206, gym], 'pireos-h1 elf': [320, 188, elf], 'pireos-h1 total': [300, 99, total], 'pireos-h1 moved': [200, 200, moved], 'pireos-h1 hager': [420, 342, hager], 'pireos-h1 letting': [130, 55, letting], 'pireos-h1 far': [30, 20, (g, w, h) => { ground(g, w, h, '#a9aca6'), (g.fillStyle = '#7f8580'), g.fillRect(0, h * 0.6, w, h * 0.4); }] },
  street: [...[4, 16, 28, 40, 52, 59].map((u) => ['clear', 'N', u, 6, 8.5, 'tree']), ['mulberry', 'N', 8.6, 1.7, 1], ['mulberry', 'N', 2.2, 1.8, 0.9], ['bush', 'N', 6.4, 1.8, 0.85], ['bush', 'N', 11.2, 1.8, 0.9], ['bush', 'N', 15.3, 1.9, 0.8], ['bush', 'N', 10, 2, 0.7], ['bush', 'N', 5, 1.6, 0.9], ['cabinet', 'N', 3.6, 2.6]],
};

const NAVY = '#283a78', RED = '#c9353f';
/** The two drops that make the S of the firm. */
const drops = (g, x, y, r, one, two) => { (g.lineCap = 'round'), (g.lineWidth = r * 0.75); (g.strokeStyle = one), g.beginPath(), g.arc(x + r * 0.25, y - r * 0.45, r * 0.55, 2.4, 5.4), g.stroke(); (g.strokeStyle = two), g.beginPath(), g.arc(x - r * 0.25, y + r * 0.45, r * 0.55, -0.75, 2.3), g.stroke(); };
const logo = (g, w, h) => { ground(g, w, h, '#f2f2f0'), drops(g, w * 0.17, h * 0.5, h * 0.36, NAVY, RED), says(g, 'S M K', w * 0.65, h * 0.34, w * 0.62, 'plain', h * 0.52, NAVY), (g.fillStyle = RED), g.fillRect(w * 0.35, h * 0.6, w * 0.6, h * 0.035), says(g, 'G R O U P', w * 0.65, h * 0.8, w * 0.6, 'plain', h * 0.27, NAVY); };
const icons = (g, w, h) => {
  ground(g, w, h, '#f2f2f0'); const s = h * 0.92, t = (w - s) / 5; (g.strokeStyle = '#f3e9e8'), (g.lineWidth = h * 0.07);
  for (let k = 0; k < 6; k++) { const x = k * t + s / 2, y = h / 2, r = s * 0.27; (g.fillStyle = '#c23a42'), g.fillRect(k * t, h * 0.04, s, s), g.beginPath();
    if (k === 2 || k === 1) for (let j = 0; j < 4; j++) g.moveTo(x + r * Math.cos(j * 0.785), y + r * Math.sin(j * 0.785)), g.lineTo(x - r * Math.cos(j * 0.785), y - r * Math.sin(j * 0.785));
    else if (k === 5) g.arc(x, y - r * 0.2, r * 0.75, 0, 7), g.moveTo(x - r * 0.3, y + r), g.lineTo(x + r * 0.3, y + r); else g.moveTo(x - r * 0.5, y - r), g.lineTo(x + r * 0.5, y - r), g.lineTo(x + r * (k === 0 ? 0.3 : 0.95), y), g.lineTo(x - r * (k === 0 ? 0.3 : 0.95), y), g.closePath(), g.moveTo(x, y), g.lineTo(x, y + r); g.stroke(); }
};
const lights = (g, w, h) => { ground(g, w, h, '#f2f2f0'), says(g, 'MY', w * 0.7, h * 0.27, w * 0.5, 'plain', h * 0.46, NAVY, 900), says(g, 'LIGHTS', w * 0.5, h * 0.74, w * 0.96, 'plain', h * 0.46, NAVY, 900); };
const entry = (g, w, h) => { ground(g, w, h, '#43474c'), drops(g, w * 0.17, h * 0.5, h * 0.3, '#f3f3f1', '#f3f3f1'), says(g, 'SMK', w * 0.63, h * 0.42, w * 0.6, 'plain', h * 0.52, '#f3f3f1', 800), says(g, 'G R O U P', w * 0.65, h * 0.77, w * 0.55, 'plain', h * 0.18, '#e6e6e4'); };
const arc = (g, w, h) => { ground(g, w, h, '#262b2d'), (g.fillStyle = '#e4e5e2'), g.beginPath(), g.moveTo(0, 0), g.bezierCurveTo(w * 0.55, 0, w, h * 0.4, w, h), g.lineTo(0, h), g.fill(); };
const offer = (g, w, h) => { ground(g, w, h, '#23282a'); (g.lineCap = 'round'); for (const [c, d] of [['#d9828f', 13], ['#f3e6e6', 6]]) { (g.strokeStyle = c), (g.lineWidth = d); for (let k = 0; k < 3; k++) { const y = h * (0.25 + 0.25 * k), a = w * (k === 1 ? 0.12 : 0.24); g.beginPath(), g.moveTo(a, y); for (let j = 1; j < 9; j++) g.lineTo(a + (w * 0.64 * j) / 8, y + (j % 2 ? -7 : 7)); g.stroke(); } } };

const CLEAN = 0xfafaf8, FILM = 0xdfe2de, MILK = 0xb9cbc3;
const smk = {
  name: 'pireos-h1 smk', at: AT, seed: 20880, levels: 4, gf: 4.65, fh: 3.55, back: 0, first: 9, paint: CLEAN, slab: [0.2, CLEAN], worn: 0,
  ring: [[2, -17.6, 2], [14.8, -22.1, 1], [20.1, -7.1, 1], [17.15, -3.92, 1], [8, -0.7, 2]],
  frames: { E: { wall: 1 }, C: { wall: 2 }, N: { wall: 3 }, W: { wall: 4 } },
  storeys: { 1: [[15.91, 'blind']], 2: [[4.34, 'blind']], 3: [[9.7, 'blind']] },
  plain: [['E', 0, null, -0.8, 4.65, 0, CLEAN], ['C', 0, null, -0.8, 4.65, 0, CLEAN], ['N', 0, null, -0.8, 4.65, 0, CLEAN]],
  panes: [
    ['N', 0.45, 5.4, 0.15, 3.4, 0.04, SHOP, SMALL, 2], ['N', 6.2, 9, 0.15, 3.4, 0.04, SHOP, SMALL], ['N', 0.45, 5.4, 5.1, 7.35, 0.04, BIG, SMALL, 3, 1], ['N', 6.2, 9, 5.1, 7.35, 0.04, BIG, SMALL, 2, 1],
    ['N', 0.6, 5.3, 9, 9.45, 0.04, BIG, OFFICE, 3, 2], ['N', 0.6, 5.3, 12.4, 12.8, 0.04, BIG, OFFICE, 3, 3], ['N', 6.2, 9, 8.15, 8.85, 0.04, BIG, OFFICE, 1, 2], ['N', 6.2, 9, 11.2, 11.9, 0.04, BIG, OFFICE, 1, 3],
    ['C', 0.55, 3.8, 0.05, 2.65, 0.04, BIG, SMALL, 4], ['C', 0.75, 3.5, 5.1, 7.35, 0.04, BIG, SMALL, 1, 1], ['C', 0.75, 3.5, 8.15, 8.8, 0.04, BIG, OFFICE, 1, 2], ['C', 0.75, 3.5, 11.2, 11.85, 0.04, BIG, OFFICE, 1, 3],
    ['W', 12.2, 17.2, 10.9, 13.3, 0.04, BIG, OFFICE, 3, 3], ['W', 12.2, 17.2, 8.6, 10.1, 0.04, BIG, OFFICE, 3, 2], ...[0, 1, 2].map((k) => ['E', 1.6, 5.4, 5.1 + 3.55 * k, 7.35 + 3.55 * k, 0.04, BIG, OFFICE, 2, k + 1]),
  ],
  boxes: [
    ['N', 0.45, 5.4, 3.4, 4.2, 0, 0.06, FILM], ['N', 6.2, 9, 3.4, 4.2, 0, 0.06, FILM], ['N', 2.95, 3, 3.4, 4.2, 0.06, 0.08, 0x9a9d9b], ['N', 0.3, 5.7, 4.2, 4.28, 0, 0.12, 0xb9bab6], ['N', 6.05, 9.15, 4.2, 4.28, 0, 0.12, 0xb9bab6],
    ['N', 0.15, 5.75, 7.75, 9, 0, 1.1, CLEAN], ['N', 0.15, 5.75, 11.05, 12.35, 0, 1.1, CLEAN], ['N', 0.6, 5.3, 9.45, 10.35, 0, 0.06, FILM], ['N', 0.6, 5.3, 12.8, 13.25, 0, 0.06, FILM],
    ['N', 6.2, 9, 8.85, 10.2, 0, 0.06, FILM], ['N', 6.2, 9, 11.9, 13.1, 0, 0.06, FILM], ['C', 0.75, 3.5, 8.8, 10.2, 0, 0.06, MILK], ['C', 0.75, 3.5, 11.85, 13.1, 0, 0.06, MILK], ['C', 0.55, 3.7, 4.72, 4.95, 0, 0.35, CLEAN],
    ['C', -0.3, 4.5, 2.68, 2.74, 0, 1.3, 0xcfd8d6], ...[0, 1, 2].flatMap((k) => [['E', 1, 6.2, 4.7 + 3.55 * k, 4.95 + 3.55 * k, 0, 1.3, CLEAN], ['E', 1, 6.2, 4.95 + 3.55 * k, 5.85 + 3.55 * k, 1.2, 1.3, CLEAN]]),
  ],
  boards: [['N', 0.1, 4.3, 13.42, 15.2, 0.08, 'pireos-h1 logo', 0.15], ['N', 4.5, 9.4, 13.85, 14.65, 0.08, 'pireos-h1 icons', 0.15], ['C', 1.1, 3.6, 13.6, 14.95, 0.08, 'pireos-h1 lights', 0.15], ['C', 0.6, 3.8, 2.85, 4.4, 0.1, 'pireos-h1 entry', 0.2], ['N', 0.45, 2.35, 0.15, 1.75, 0.07, 'pireos-h1 arc'], ['N', 3.4, 4.7, 1.35, 2.4, 0.07, 'pireos-h1 offer', 0.3]],
  pictures: { 'pireos-h1 logo': [300, 127, logo], 'pireos-h1 icons': [360, 59, icons], 'pireos-h1 lights': [150, 81, lights], 'pireos-h1 entry': [320, 155, entry], 'pireos-h1 arc': [95, 80, arc], 'pireos-h1 offer': [110, 89, offer] },
  glows: [['N', 3, 1.3, 3.4, 3, 2.1, 1], ['N', 7.6, 1.3, 2.6, 2.6, 2.1, 1]],
  street: [['clear', 'N', 5, 7, 9, 'tree'], ['clear', 'N', 14, 6, 8, 'tree']],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '-3_35': { 20878: factory, 20880: smk } };
