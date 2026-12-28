// Πειραιώς with Αιγηίδων. Mapillary 1387077415418810, 971901874223244, 926763831774908, 1280836699501873, 124303340618270 (January 2023), and 5169743303047594, 697746974635059,
// 1137640920333672, 137847372088757, 3178391412376124, 677837826752787 (February 2022) for the side of the showroom.
// The map gives these plots three to six storeys; what stands there are old sheds behind their gable walls. The gables are columns of boxes because a front can only end level.
import { BIG, OFFICE, ground, plate, says } from './draw.js';

const AT = [-2608, 409];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const LIME = 0xf1eee8, lime = '#f1eee8', RUST = 0x8a6a58;

const height = (line, u) => { let k = 1; while (k < line.length - 1 && line[k][0] < u) k++; const [a, h] = line[k - 1], [b, j] = line[k]; return h + ((j - h) * (u - a)) / (b - a); };
/** The wall above `from`, and lower behind it the roofs of the sheds. */
const gables = (F, line, from, deep) => {
  const end = line[line.length - 1][0], out = [];
  const cut = (n, o0, o1, less, col) => { for (let k = 0; k < n; k++) { const a = (end * k) / n, b = (end * (k + 1)) / n, y = height(line, (a + b) / 2) - less; if (y > from + 0.04) out.push([F, a, b, from - 0.02, y, o0, o1, col]); } };
  cut(Math.round(end / 0.5), -0.4, 0, 0, LIME), cut(Math.round(end / 1.1), -deep, -0.4, 0.22, RUST); return out;
};

/** Old limewash: patches of ochre where it has come off, soot at the top, damp at the foot. */
const wash = (g, w, h, seed, back = lime, spots = ['#d8bd8c', '#cbbfa8', '#f0eade', '#d9cbae']) => {
  const r = dice(seed); ground(g, w, h, back);
  for (let k = 0; k < 900; k++) (g.fillStyle = k % 3 ? 'rgba(120,105,85,.2)' : 'rgba(255,252,244,.4)'), g.fillRect(w * r(), h * r(), 3 + 9 * r(), 2 + 2 * r());
  for (let k = 0; k < 9; k++) { (g.globalAlpha = 0.6), (g.fillStyle = spots[k % 4]), g.beginPath(); const x = w * r(), y = h * r(), a = 10 + 28 * r(); for (let i = 0; i < 9; i++) g.lineTo(x + Math.cos(i * 0.7) * a * (0.6 + 0.6 * r()), y + Math.sin(i * 0.7) * a * (0.3 + 0.35 * r())); g.fill(); }
  g.globalAlpha = 1; for (let k = 0; k < 30; k++) (g.fillStyle = 'rgba(95,85,60,.22)'), g.fillRect(w * r(), h * (0.93 + 0.05 * r()), 30 * r(), h * 0.07);
};
const FORMS = [
  [[0, 0], [1, 0.08], [0.95, 0.35], [0.4, 0.3], [0.42, 0.68], [1, 0.62], [0.9, 1], [0.05, 0.95]], [[0.1, 0], [0.55, 0.05], [0.5, 0.4], [1, 0.95], [0.6, 1], [0.38, 0.65], [0.4, 1], [0, 0.96]],
  [[0.3, 0.05], [0.7, 0], [1, 1], [0.68, 0.96], [0.5, 0.62], [0.3, 1], [0, 0.94]], [[0, 0.02], [1, 0], [0.96, 0.3], [0.66, 0.32], [0.7, 1], [0.32, 0.97], [0.34, 0.3], [0.02, 0.34]],
  [[0.1, 0.1], [0.95, 0], [0.9, 0.28], [0.45, 0.36], [1, 0.55], [0.85, 1], [0, 0.94], [0.05, 0.7], [0.55, 0.68], [0, 0.45]],
];
/** Fat letters that nobody can read: x, y the middle, a and b wide and high. */
const tag = (g, x, y, a, b, n, fill, line, glow, seed) => {
  const r = dice(seed), s = a / n; (g.lineJoin = 'round');
  if (glow) (g.fillStyle = glow), g.beginPath(), g.ellipse(x, y, a * 0.56, b * 0.62, 0, 0, 7), g.fill();
  for (let k = 0; k < n; k++) {
    const l = x - a / 2 + s * k, t = y - b / 2 + b * 0.16 * r(), form = FORMS[Math.floor(FORMS.length * r())], lean = s * 0.3 * (r() - 0.5);
    g.beginPath(); for (const [i, j] of form) g.lineTo(l + s * 1.12 * i + lean * (1 - j), t + b * j); g.closePath();
    (g.strokeStyle = line), (g.lineWidth = Math.max(5, b * 0.14)), g.stroke(), (g.fillStyle = fill), g.fill();
  }
};
const scrawl = (g, x, y, a, b, col, seed) => { const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = 2), g.beginPath(), g.moveTo(x, y); for (let k = 1; k < 8; k++) g.lineTo(x + (a * k) / 8, y + b * (r() - 0.5)); g.stroke(); };

const U = 50; // pixels per metre of the long wall
const long1 = (g, w, h) => {
  wash(g, w, h, 11), (g.fillStyle = 'rgba(214,180,125,.6)'), g.fillRect(U * 0.8, U * 0.3, U * 3.2, U * 1.3);
  (g.fillStyle = '#d5cbb6'), g.fillRect(U * 5.2, U * 0.45, U * 3.5, h), (g.fillStyle = '#4b3f35'), g.fillRect(U * 5.1, U * 0.35, U * 3.7, 7), g.fillRect(U * 5.1, U * 0.35, 5, h);
  tag(g, U * 3.8, U * 2.95, U * 2.6, U * 1.1, 3, '#4a4a4c', '#232326', 0, 5), tag(g, U * 6.6, U * 2.85, U * 2.5, U * 1.6, 3, '#dedcd6', '#2b2b2e', 0, 8), tag(g, U * 8.7, U * 3.05, U * 1.1, U * 0.7, 2, '#dba3bb', '#a5527c', 0, 3);
  (g.fillStyle = '#eeece6'), g.beginPath(), g.arc(U * 5.8, U * 1.45, U * 0.42, 0, 7), g.fill(), (g.strokeStyle = '#77756f'), (g.lineWidth = 2), g.stroke(), says(g, 'P', U * 5.8, U * 1.47, U, 'plain', U * 0.6, '#55534f'), scrawl(g, U * 1.2, U * 2, U, 16, '#b5703f', 4), scrawl(g, U * 9.5, U * 2.4, U * 0.8, 24, '#3c3b3a', 9);
};
const long2 = (g, w, h) => {
  wash(g, w, h, 23), tag(g, U * 3.2, U * 0.95, U * 4, U * 1.6, 4, '#b9b6ae', '#6d6b68', 0, 14), tag(g, U * 2.2, U * 2.9, U * 4.2, U * 0.95, 5, '#77736f', '#29282a', 0, 21);
  (g.strokeStyle = '#7d7468'), (g.lineWidth = 3), g.strokeRect(U * 6.5, U * 1, U * 2.2, U * 3.2), (g.fillStyle = '#efede7'), g.fillRect(U * 6.7, U * 1.6, U * 0.8, U * 0.8), says(g, 'P', U * 7.1, U * 2, U, 'plain', U * 0.6, '#7a7874'), scrawl(g, U * 9.4, U * 2.7, U, 20, '#46423e', 6);
  (g.fillStyle = '#4e463d'), g.fillRect(U * 10.5, 0, 5, h);
};
const long3 = (g, w, h) => {
  wash(g, w, h, 37); const r = dice(51); (g.fillStyle = 'rgba(60,56,52,.75)'), g.beginPath(), g.ellipse(U * 0.7, U * 0.8, U * 0.28, U * 0.75, 0.15, 0, 7), g.fill();
  scrawl(g, U * 2, U * 1, U * 1.6, 26, '#8b8478', 3), scrawl(g, U * 0.4, U * 2, U * 1.3, 22, '#38342f', 8), tag(g, U * 1.5, U * 2.8, U * 2, U * 0.7, 3, '#bcd8cb', '#5b9c8b', 0, 4);
  (g.fillStyle = '#dedbd2'), g.fillRect(U * 2, U * 2.9, U * 1.1, U * 1.3), (g.fillStyle = '#5fae4c'), g.fillRect(U * 2.4, U * 3.1, U * 0.5, U * 0.3);
  for (let k = 0; k < 420; k++) (g.fillStyle = ['rgba(150,110,80,.5)', 'rgba(185,155,120,.5)', 'rgba(110,85,65,.4)'][k % 3]), g.fillRect(U * (10.8 - 4.4 * Math.sqrt(r()) * r()), 5 * Math.floor((h / 5) * r()), 7, 3);
  (g.fillStyle = '#cfcabd'), g.fillRect(U * 8.9, U * 3.1, U * 0.9, U), g.fillRect(U * 7.6, U * 3.2, U * 0.7, U);
};
const line1 = [[0, 4.7], [6, 6.3], [11.5, 4.6], [16.8, 5.9], [21.8, 4.25], [26.5, 5.3], [32.38, 4.15]];
const sheds = {
  name: 'peiraios-aigiidon sheds', at: AT, seed: 1604, levels: 1, gf: 4.1, fh: 3, back: 0, first: 1, paint: LIME, slab: [0.12, 0xb9ac97],
  ring: [[-44.3, -1.4, 2], [-19.1, -21.8, 1], [-7.8, -7.9, 1], [-33, 12.4, 2]],
  storeys: { 1: [[17.91, 'blind']], 2: [[32.36, 'blind']] },
  frames: { B: { wall: 0 }, E: { wall: 1 }, N: { wall: 2 }, W: { wall: 3 } },
  plain: [['N', 0, null, -0.8, 4.1, 0, LIME], ['E', 0, null, -0.8, 4.1, 0, LIME, 0.6], ['B', 0, null, -0.8, 4.1, 0, 0xcdc3b0, 0.5], ['W', 0, null, -0.8, 4.1, 0, 0xcdc3b0, 0.5]],
  boxes: [
    ...gables('N', line1, 4.1, 17.4),
  ],
  boards: [['N', 0.02, 10.78, 0, 4.06, 0.04, 'long1'], ['N', 10.8, 21.58, 0, 4.06, 0.04, 'long2'], ['N', 21.6, 32.36, 0, 4.06, 0.04, 'long3']],
  pictures: { long1: [538, 203, long1], long2: [538, 203, long2], long3: [538, 203, long3] },
  street: [['clear', 'N', 1.2, 11.7, 1.8, 'tree'], ['clear', 'N', 4.1, 3.2, 1.8, 'tree'], ['clear', 'N', 9.6, 11.6, 1.8, 'tree'], ['clear', 'N', 18.1, 11.4, 1.8, 'tree'], ['clear', 'N', 21.2, 1.7, 1.8, 'tree'],
    ['bush', 'N', 1.6, 0.5, 0.6], ['bush', 'N', 9.3, 0.4, 0.4], ['bush', 'N', 16.6, 0.5, 0.5], ['bush', 'N', 18.6, 0.4, 0.6], ['bush', 'N', 27, 0.4, 0.5], ['bush', 'N', 31.6, 0.5, 0.9], ['pine', 'E', 6, 2.4, 0.7], ['cypress', 'E', 11, 5, 0.9]],
};

const pieces = (g, w, h) => {
  wash(g, w, h, 61); const m = w / 10.56;
  tag(g, m * 3.9, m * 2.05, m * 3.7, m * 1.35, 4, '#dcd9d0', '#2c2a2c', '#c4606c', 7), tag(g, m * 7.9, m * 2.1, m * 3.8, m * 1.35, 5, '#c9c8c4', '#37363a', '#a9a8d0', 12);
  (g.fillStyle = '#e8c832'); for (const x of [2.9, 3.6, 4.9, 6.7, 8.4, 9.9]) g.fillRect(m * x, m * 2.1, m * 0.28, m * 0.12); scrawl(g, m * 2.2, m * 3, m * 1.6, 12, '#55504a', 5), scrawl(g, m * 6, m * 3.15, m, 14, '#6a655e', 2);
};
const yard = {
  name: 'peiraios-aigiidon yard', at: AT, seed: 1603, levels: 1, gf: 3.6, fh: 3, back: 0, first: 1, paint: LIME, slab: [0.1, 0xc9bfab],
  ring: [[-5.9, -20.5, 2], [2.2, -26.8, 0], [7.4, -20.6, 1], [-1, -14.2, 1]],
  storeys: { 2: [[10.56, 'blind']], 3: [[7.98, 'blind']] },
  frames: { B: { wall: 0 }, N: { wall: 2 }, W: { wall: 3 } },
  plain: [['N', 0, null, -0.8, 3.6, 0, LIME], ['W', 0, null, -0.8, 3.6, 0, LIME, 0.6], ['B', 0, null, -0.8, 3.6, 0, 0xcdc3b0, 0.5]],
  // the container stands in the yard behind the wall, the gate closes the gap to the sheds
  boxes: [
    ['N', 1.6, 9.6, 3.55, 6.3, -6, -2.6, 0xe9ebe8], ['N', 1.55, 9.65, 6.3, 6.45, -6.05, -2.55, 0x5f9a72], ['N', 0, 5.2, 3.58, 3.85, -0.35, 0, LIME],
    ['N', -0.95, 0, -0.8, 3.1, -0.5, 0.02, LIME], ['N', -8.7, -7.9, -0.8, 3.1, -0.5, 0.02, LIME], ['N', -7.9, -0.95, 0.08, 2, -0.3, -0.2, 0x51453f],
  ],
  panes: [['N', 2.6, 4.2, 4.6, 5.7, -2.56, BIG, OFFICE], ['N', 5.8, 7.6, 4.6, 5.7, -2.56, BIG, OFFICE, 2]],
  rails: [['N', -7.9, -0.95, 2, 0.5, -0.25, 'bars', 0x3a3330]],
  boards: [['N', 0.02, 10.54, 0, 3.56, 0.04, 'pieces']],
  pictures: { pieces: [634, 214, pieces] },
  street: [['clear', 'N', 0.9, 11.6, 1.8, 'tree'], ['clear', 'N', 11.5, 2.5, 1.8, 'tree'], ['clear', 'N', 11.9, 11, 1.8, 'tree'], ['bush', 'N', 1.3, 0.5, 1], ['mulberry', 'N', 0.6, 0.7, 0.75]],
};

const works1 = (g, w, h) => {
  wash(g, w, h, 71); const m = w / 10.55;
  tag(g, m * 2.2, m * 2.1, m * 4, m * 1.3, 5, '#cfcdc6', '#3c3b40', '#b3bfdc', 31), tag(g, m * 6.3, m * 2.35, m * 2.4, m, 4, '#cfd3d6', '#8b8ea8', '#e4cfd6', 13), scrawl(g, m * 5, m * 3, m * 2, 16, '#5a554e', 6);
  (g.fillStyle = '#e8c832'); for (let k = 0; k < 6; k++) g.fillRect(m * (1.2 + 1.5 * k), m * 1.9, m * 0.3, m * 0.12);
};
const works2 = (g, w, h) => {
  wash(g, w, h, 83); const m = w / 10.55, r = dice(5);
  for (let k = 0; k < 190; k++) (g.fillStyle = ['#c9a57c', '#b98f66', '#dcc6a2', '#a98360'][k % 4]), g.fillRect(w * r(), h * (0.7 + 0.28 * r()), 8 + 12 * r(), 5 + 4 * r());
  (g.fillStyle = '#e8c832'); for (let k = 0; k < 8; k++) g.fillRect(m * (0.6 + 1.25 * k), m * (2.2 + 0.2 * r()), m * 0.32, m * 0.13);
  scrawl(g, m * 3.9, m * 1.6, m * 1.6, 14, '#7a6048', 8), tag(g, m * 9.3, m * 2.2, m * 1.7, m * 0.6, 3, '#4d9a6b', '#2c5a3e', 0, 2);
};
const grille = (g, w, h) => { ground(g, w, h, '#4d5250'); const r = dice(9), b = w / 8, c = h / 4; for (let k = 0; k < 32; k++) (g.fillStyle = ['#8d9693', '#6d7674', '#2a2e2e', '#a9b0aa'][Math.floor(4 * r())]), g.fillRect((k % 8) * b + 2, Math.floor(k / 8) * c + 2, b - 3, c - 3); (g.strokeStyle = '#7b4a4c'), (g.lineWidth = 6), g.strokeRect(0, 0, w, h); };
const works = {
  name: 'peiraios-aigiidon works', at: AT, seed: 1602, levels: 1, gf: 3.65, fh: 3, back: 0, first: 1, paint: LIME, slab: [0.12, 0xb9ac97],
  ring: [[-4, -34.2, 2], [12.2, -47.7, 0], [23.7, -34.1, 1], [7.4, -20.6, 2]],
  storeys: { 2: [[21.16, 'blind']] },
  frames: { B: { wall: 0 }, N: { wall: 2 }, W: { wall: 3 } },
  plain: [['N', 0, null, -0.8, 3.65, 0, LIME], ['B', 0, null, -0.8, 3.65, 0, 0xcdc3b0, 0.5], ['W', 0, null, -0.8, 3.65, 0, 0xcdc3b0, 0.5]],
  boxes: gables('N', [[0, 4.1], [5.8, 5.4], [9.6, 3.75], [15.4, 5.1], [18, 4.2], [21.1, 3.95]], 3.65, 17.4),
  boards: [['N', 0.02, 10.54, 0, 3.61, 0.04, 'works1'], ['N', 10.56, 21.08, 0, 3.61, 0.04, 'works2'], ['N', 2.5, 4.85, 2.8, 3.95, 0.07, 'grille'], ['N', 5.2, 7.5, 2.8, 3.95, 0.07, 'grille']],
  pictures: { works1: [580, 198, works1], works2: [580, 198, works2], grille: [200, 98, grille] },
  street: [['clear', 'N', 0.9, 2.5, 1.8, 'tree'], ['clear', 'N', 0.9, 11.1, 1.8, 'tree'], ['clear', 'N', 9.4, 2.5, 1.8, 'tree'], ['clear', 'N', 12.1, 11, 1.8, 'tree'], ['clear', 'N', 20.6, 10.9, 1.8, 'tree'],
    ['thicket', 'N', 9.6, 0.6, 0.55], ['bush', 'N', 10.8, 0.5, 0.7], ['bush', 'N', 20, 0.4, 0.5]],
};

const panels = (g, w, h) => {
  ground(g, w, h, '#23282a'); const r = dice(19), n = 12, b = w / n, c = h / 3;
  for (let k = 0; k < n * 3; k++) { const v = 176 + Math.floor(30 * r()); (g.fillStyle = `rgb(${v},${v + 4},${v + 3})`), g.fillRect((k % n) * b + 2, Math.floor(k / n) * c + 2, b - 4, c - 5), (g.fillStyle = 'rgba(90,95,92,.25)'), g.fillRect((k % n) * b + 2 + (b - 14) * r(), Math.floor(k / n) * c + 2, 8, c - 5); }
};
const crown = (g, w, h) => {
  ground(g, w, h, '#a9afb2'), (g.fillStyle = '#25405f'), g.fillRect(0, 0, w * 0.62, h), (g.fillStyle = '#c9a545'), g.fillRect(w * 0.1, h * 0.42, w * 0.07, h * 0.18), g.fillRect(w * 0.12, h * 0.32, w * 0.03, h * 0.38);
  says(g, 'CHEVROLET', w * 0.38, h * 0.52, w * 0.36, 'plain', h * 0.44, '#e9edef', 800); for (let k = 0; k < 7; k++) (g.fillStyle = '#e8eaea'), g.fillRect(w * (0.68 + 0.036 * k), h * (0.34 + 0.06 * (k % 2)), w * 0.024, h * 0.3);
};
const stone = (g, w, h) => {
  ground(g, w, h, '#6f594a'); const r = dice(29), m = w / 3.1;
  for (let k = 0; k < 330; k++) (g.fillStyle = ['#85705f', '#5d483b', '#968474', '#77604f', '#a89c8c'][k % 5]), g.beginPath(), g.ellipse(w * r(), h * r(), 5 + 9 * r(), 3 + 4 * r(), 0.5 * r(), 0, 7), g.fill();
  (g.fillStyle = '#9b8c7d'), g.beginPath(), g.moveTo(w, h * 0.45), g.lineTo(w * 0.72, h * 0.55), g.lineTo(w * 0.5, h), g.lineTo(w, h), g.fill(), scrawl(g, w * 0.64, h * 0.68, w * 0.3, 26, '#26211e', 3), scrawl(g, w * 0.62, h * 0.78, w * 0.32, 24, '#26211e', 7);
  (g.fillStyle = '#e8ecee'), g.fillRect(m * 2, m * 1.02, m * 0.86, m * 0.5), (g.fillStyle = '#1f5fa6'), g.fillRect(m * 2.03, m * 1.05, m * 0.8, m * 0.44);
  says(g, 'ΟΔΟΣ', m * 2.43, m * 1.13, m * 0.7, 'plain', m * 0.12, '#fff'), says(g, 'ΠΕΙΡΑΙΩΣ', m * 2.43, m * 1.27, m * 0.72, 'plain', m * 0.14, '#fff'), says(g, 'PEIRAIOS', m * 2.43, m * 1.41, m * 0.7, 'plain', m * 0.12, '#fff');
};
const torn = (g, w, h) => { ground(g, w, h, '#2f3130'); const r = dice(41); for (let k = 0; k < 160; k++) (g.fillStyle = ['#4a4c4a', '#1f2121', '#8f918c', '#5c5e5b'][k % 4]), g.fillRect(w * r(), h * r(), 4 + 22 * r(), 1 + 4 * r()); (g.strokeStyle = '#6e4434'), (g.lineWidth = 10), g.strokeRect(0, 0, w, h); };
const showroom = {
  name: 'peiraios-aigiidon showroom', at: AT, seed: 822, levels: 2, gf: 3.6, fh: 4.8, back: 0, first: 1, paint: 0xa9aca9, slab: [0.15, 0x8c9092],
  // the wall on Αιγηίδων is cut in two where the glass ends
  ring: [[25.4, 2.3, 2], [86.5, 29.4, 1], [52.6, 55.9, 1], [30.75, 28.15, 1], [15.9, 9.3, 1]],
  storeys: { 1: [[43.03, 'blind']], 2: [[35.32, 'blind']], 3: [[24, 'blind']], 4: [[11.8, 'blind']] },
  frames: { O: { wall: 0 }, S: { wall: 1 }, D: { wall: 2 }, A: { wall: 3 }, N: { wall: 4 }, L: { wall: 4, from: [5.75, 6.5], to: [1.6, 0] } },
  plain: [['N', 0, null, -0.8, 3.6, 0, 0x5d6361], ['A', 0, null, -0.8, 3.6, 0, 0x5d6361], ['D', 0, null, -0.8, 3.6, 0, 0xa9a69c, 0.4], ['O', 0, null, -0.8, 3.6, 0, 0xa9a69c, 0.4], ['S', 0, null, -0.8, 3.6, 0, 0xa9a69c, 0.4]],
  panes: [['N', 1.7, 11.7, 0.15, 3.3, 0.05, BIG, OFFICE, 5], ['A', 0.2, 11.8, 0.15, 3.3, 0.05, BIG, OFFICE, 5], ['A', 12.2, 23.8, 0.15, 3.3, 0.05, BIG, OFFICE, 5]],
  // the stone wall is what is left of the next house: it comes forward to Πειραιώς and hides half of the cars that are for sale
  boxes: [
    ['N', 0, 11.9, 7.3, 8.75, 0, 0.18, 0xa9afb2], ['A', 0, 24, 7.3, 8.75, 0, 0.18, 0xa9afb2],
    ['N', 2.65, 5.75, -0.8, 4, 6.4, 6.8, 0x6f594a], ['N', -1, 2.6, 0.9, 4.6, 6.5, 6.7, 0x5c4338], ['N', -1, 2.65, -0.8, 0.9, 6.4, 6.72, 0x6b5648],
    ['L', 0.3, 7.6, -0.8, 1.6, -0.3, 0, 0x7e2f30], ['L', 0.3, 7.6, 1.6, 4, -0.3, 0, 0xdad9d4],
  ],
  boards: [['N', 0.02, 11.84, 3.65, 7.28, 0.05, 'panels'], ['A', 0.02, 11.9, 3.65, 7.28, 0.05, 'panels'], ['A', 12, 23.9, 3.65, 7.28, 0.05, 'panels'], ['N', 0.1, 11.8, 7.45, 8.6, 0.23, 'crown', 0.15], ['N', 8.6, 11.4, 2.5, 3.1, 0.1, 'dealer', 0.15],
    ['N', 2.66, 5.74, 0, 3.98, 6.84, 'stone'], ['N', -0.95, 2.55, 1, 4.5, 6.74, 'torn']],
  pictures: { panels: [600, 184, panels], crown: [620, 61, crown], stone: [280, 362, stone], torn: [180, 180, torn], dealer: plate(230, 50, '#2b3a4c', [['CHEVROLET', 0.54, 'plain', 30, '#e6eaec']]) },
  street: [['clear', 'N', 9.8, 8.9, 1.8, 'tree']],
};

const cement = (g, w, h) => {
  const m = w / 16; wash(g, w, h, 91, '#a59c93', ['#b3a99f', '#958c84', '#aea398', '#8f8780']); (g.fillStyle = 'rgba(60,55,52,.3)'); const r = dice(3); for (let k = 0; k < 40; k++) g.fillRect(w * r(), 0, 3 + 5 * r(), h * (0.1 + 0.2 * r()));
  tag(g, m * 2.3, m * 1.6, m * 2.6, m * 1.1, 3, '#a59c93', '#7a736d', 0, 6), tag(g, m * 6.6, m * 1.9, m * 2.2, m * 0.9, 4, '#aaa39b', '#3a3636', 0, 9), (g.fillStyle = '#c98fa5'), g.fillRect(m * 7.9, m * 1.7, m * 0.6, m * 0.3), scrawl(g, m * 4.2, m * 1.7, m, 12, '#2c2929', 4);
  (g.fillStyle = '#4b4643'), g.fillRect(m * 9, m * 0.5, 5, h), tag(g, m * 10.4, m * 1.75, m * 2, m * 1.35, 2, '#e3c92f', '#b8322c', '#b8322c', 17), (g.fillStyle = '#e3c92f'), g.beginPath(), g.arc(m * 12, m * 1.9, m * 0.28, 0, 7), g.fill(), tag(g, m * 14, m * 1.8, m * 2.8, m * 1.1, 5, '#aaa39b', '#4a4648', 0, 27);
};
const shutter = (g, w, h) => { ground(g, w, h, '#5d626a'); for (let y = 0; y < h; y += 6) (g.fillStyle = '#40454c'), g.fillRect(0, y, w, 2); (g.fillStyle = '#343a4c'), g.fillRect(0, 0, 6, h), g.fillRect(w - 6, 0, 6, h), g.fillRect(0, h - 5, w, 5); };
const vlachos = (g, w, h) => { ground(g, w, h, '#e6e7e6'); (g.fillStyle = '#2b2f36'); for (let y = 0.12; y < 0.6; y += 0.09) g.fillRect(w * 0.12, h * y, w * 0.76, h * 0.045); (g.fillStyle = '#4a93b5'), g.beginPath(), g.moveTo(w * 0.25, h * 0.15), g.lineTo(w * 0.5, h * 0.66), g.lineTo(w * 0.78, h * 0.1), g.lineTo(w * 0.6, h * 0.15), g.lineTo(w * 0.5, h * 0.4), g.lineTo(w * 0.42, h * 0.15), g.fill(); says(g, 'VLACHOS', w / 2, h * 0.84, w * 0.9, 'slab', h * 0.17, '#2b2f36'); };
const keep = (g, w, h) => { ground(g, w, h, '#eceae5'), says(g, 'ΜΗΝ ΠΑΡΚΑΡΕΤΕ', w / 2, h * 0.09, w * 0.94, 'plain', h * 0.11, '#26282a'), says(g, 'P', w / 2, h * 0.5, w, 'plain', h * 0.42, '#26282a'), (g.strokeStyle = '#c22b2b'), (g.lineWidth = w * 0.09), g.beginPath(), g.arc(w / 2, h * 0.49, w * 0.36, 0, 7), g.moveTo(w * 0.25, h * 0.31), g.lineTo(w * 0.75, h * 0.67), g.stroke(), says(g, 'ΟΛΟ ΤΟ 24ΩΡΟ', w / 2, h * 0.91, w * 0.94, 'plain', h * 0.1, '#26282a'); };
const PALE = 0xb9b8b4;
const garage = {
  name: 'peiraios-aigiidon garage', at: AT, seed: 824, levels: 1, gf: 3.6, fh: 3, back: 0, first: 1, paint: PALE, slab: [0.12, 0x7d7b78],
  ring: [[7.1, 18.5, 1], [18.1, 31.9, 2], [6.9, 41, 2], [-4.1, 27.6, 1]],
  storeys: { 0: [[17.34, 'blind']], 3: [[14.43, 'blind']] },
  frames: { S: { wall: 0 }, B: { wall: 1 }, C: { wall: 2 }, N: { wall: 3 } },
  plain: [['S', 0, null, -0.8, 3.6, 0, 0xa59c93], ['N', 0, null, -0.8, 3.6, 0, PALE, 0.15], ['B', 0, null, -0.8, 3.6, 0, 0xa59c93, 0.4], ['C', 0, null, -0.8, 3.6, 0, 0xa59c93, 0.4]],
  boxes: [
    ['N', 4.8, 10.8, 2.85, 3.5, 0, 0.1, 0x3d4358], ['N', 0, 14.4, 3.55, 3.68, -0.4, 0.18, 0x6d6a66],
    ['S', 17.33, 22, -0.8, 0.95, -0.25, 0, 0xd9d7d0], ['S', 0, 1, 2, 4, 0, 0.12, 0xc9c3ab],
  ],
  boards: [['S', 1.05, 17.05, 0, 3.55, 0.04, 'cement'], ['N', 5.05, 10.65, 0, 2.85, 0.05, 'shutter'], ['N', 11.1, 11.8, 1.3, 2.15, 0.05, 'vlachos'], ['N', 13.6, 14.3, 1.4, 2.2, 0.05, 'keep'], ['N', 0.95, 1.4, 2.6, 2.85, 0.05, 'street']],
  pictures: { cement: [660, 146, cement], shutter: [280, 142, shutter], vlachos: [90, 109, vlachos], keep: [90, 103, keep], street: [56, 31, (g, w, h) => { ground(g, w, h, '#2c6d8f'), (g.fillStyle = '#dfe8ec'), g.fillRect(8, 9, w - 16, 4), g.fillRect(12, 18, w - 24, 4); }] },
  street: [['clear', 'S', 7.3, 3, 1.8, 'tree'], ['clear', 'S', 7.4, 11.2, 1.8, 'tree'], ['clear', 'S', 16.9, 11.1, 1.8, 'tree'], ['clear', 'N', 17.6, 9.9, 1.8, 'tree'], ['bush', 'S', 5.2, 0.5, 0.5], ['bush', 'S', 8, 0.5, 0.6], ['bush', 'S', 12.6, 0.4, 0.4]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '7_28': { 1604: sheds, 1603: yard, 1602: works, 822: showroom, 824: garage } };
