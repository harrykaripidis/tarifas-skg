// Πρόκλου with Πρωταγόρα in Παγκράτι. From Mapillary 732384081197767, 625133675701799, 1114058026126839, 1699421500435321 and 481020696687381 (July 2022), 1145508379534927, 497275778553947 (March 2022), 127999966559113 and 376106007827329 (February 2022).
// The cameras' own places are up to 5 m off: widths and heights are scaled to what two photos of the same wall agree on.
import { BIG, DOOR, OFFICE, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [783, 931];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const scrawl = (g, x, y, w, h, col, seed, thick = 3) => {
  const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = thick), (g.lineCap = 'round'), g.beginPath(), g.moveTo(x, y + h * r());
  for (let k = 1; k <= 9; k++) g.quadraticCurveTo(x + (w * (k - r())) / 9, y + h * r(), x + (w * k) / 9, y + h * r());
  g.stroke();
};
const strokes = (g, x, y, w, h, col, seed) => { const r = dice(seed); (g.fillStyle = col); for (let a = x; a < x + w - h; ) { const b = h * (0.4 + 0.5 * r()); g.fillRect(a, y + h * 0.1 * r(), b, h * 0.8), (a += b + h * 0.25); } };
const glass = (g, x, y, w, h, a, b) => { const f = g.createLinearGradient(x, y, x + w * 0.5, y + h); f.addColorStop(0, a), f.addColorStop(1, b), (g.fillStyle = f), g.fillRect(x, y, w, h); };
const slats = (col, dark) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2.5); };
const lattice = (g, w, h) => { ground(g, w, h, '#4a4038'), (g.strokeStyle = '#a89a8c'), (g.lineWidth = 2), g.beginPath(); for (let x = -h; x < w; x += 13) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h); g.stroke(); };

// The map has a level lane where the east arm climbs in steps between planters: they are built here as far as the house reaches.
const STEP = 0xd8c9a8, WALLS = 0xddd0b4;
const stairs = Array.from({ length: 22 }, (_, k) => ['N', k === 21 ? 0 : 9.1 - 0.42 * k, 9.52 - 0.42 * k, -0.8, 0.15 * (k + 1), 2.7, 5.3, STEP]);
const beds = [[8.2, 10.4, 0.55], [5.8, 8.2, 1.2], [3.2, 5.8, 2], [0, 3.2, 2.9]].flatMap(([a, z, y]) => [['N', a, z, -0.8, y, 1.2, 2.68, WALLS], ['N', a, z, -0.8, y, 5.32, 6.3, WALLS]]);
const globe = (u, o, y) => [['N', u, o, 0.06, -0.4, y, 0x232524], ['N', u, o, 0.15, y, y + 0.08, 0xe0c88c], ['N', u, o, 0.23, y + 0.08, y + 0.3, 0xe8d39c], ['N', u, o, 0.15, y + 0.3, y + 0.38, 0xe0c88c]];

/** A balcony that runs round the corner: on `left` it ends at the corner and covers it, on `right` it begins there. */
const wrap = (left, a, end, right, len, y, d, thick, col) => [[left, a, end + d, y - thick, y + 0.05, 0, d, col], [right, 0, len, y - thick, y + 0.05, 0, d, col]];
const fence = (left, a, end, right, len, y, d, h, col) => [[left, a, end + d - 0.05, y + 0.05, h, d - 0.06, 'bars', col], [right, -d + 0.05, len, y + 0.05, h, d - 0.06, 'bars', col]];

const CREAM = 0xdcc48d, MARBLE = 0x85888a, GREY = 0x77736b, GREEN = 0x1f6e50;
function home(g, w, h) {
  const m = w / 9.3, Y = (y) => h - y * m; ground(g, w, h, '#dcc48d');
  const hole = (u, a, low, top, col) => { (g.fillStyle = '#efe6d2'), g.fillRect(u * m - 5, Y(top) - 5, a * m + 10, (top - low) * m + 10), (g.fillStyle = col), g.fillRect(u * m, Y(top), a * m, (top - low) * m); };
  hole(1.3, 1.7, 0, 2.35, '#5e2f22'), hole(4.8, 0.65, 1.2, 2.2, '#6d5a49'), hole(6.6, 1.3, 1.2, 2.3, '#5a2a20');
  (g.fillStyle = '#6b3b2a'); for (let y = 0.15; y < 2.3; y += 0.14) g.fillRect(1.35 * m, Y(y), 1.6 * m, 3);
  (g.strokeStyle = '#6a4a36'), (g.lineWidth = 3), g.beginPath(); for (let y = 0; y < 2.8; y += 0.32) g.moveTo(3.75 * m, Y(y)), g.lineTo(4.1 * m, Y(y + 0.32)), g.moveTo(4.1 * m, Y(y)), g.lineTo(3.75 * m, Y(y + 0.32)); g.stroke(), g.strokeRect(3.73 * m, 0, 0.4 * m, h);
  for (const [u, y, c] of [[4.45, 1.9, '#a8452e'], [4.45, 1.4, '#39568a'], [5.8, 1.75, '#a86a2e'], [5.85, 1.3, '#8c3b2b'], [7.2, 0.8, '#b0522f'], [6.2, 2.5, '#8c6a3b']]) (g.fillStyle = c), g.beginPath(), g.arc(u * m, Y(y), 8, 0, 7), g.fill();
  (g.fillStyle = '#26406f'), g.fillRect(8.3 * m, Y(1.65), 0.75 * m, 0.5 * m), strokes(g, 8.38 * m, Y(1.55), 0.6 * m, 9, '#dfe6ee', 5), strokes(g, 8.38 * m, Y(1.37), 0.55 * m, 9, '#dfe6ee', 8);
}
function barber(g, w, h) {
  ground(g, w, h, '#25282a'), glass(g, w * 0.06, h * 0.12, w * 0.4, h * 0.8, '#7c8f86', '#2f3a38'), glass(g, w * 0.5, h * 0.12, w * 0.42, h * 0.8, '#59645f', '#1b2022');
  (g.fillStyle = '#cfc7ae'), g.fillRect(w * 0.55, h * 0.18, w * 0.3, h * 0.05), (g.fillStyle = '#8e7657'), g.fillRect(w * 0.55, h * 0.45, w * 0.32, h * 0.2);
  for (const x of [0.6, 0.73]) (g.fillStyle = '#17191b'), g.fillRect(w * x, h * 0.52, w * 0.07, h * 0.24), g.fillRect(w * x - 5, h * 0.7, w * 0.1, h * 0.07);
  strokes(g, w * 0.12, h * 0.36, w * 0.22, h * 0.045, '#6a9a84', 21), (g.strokeStyle = '#b9b6aa'), (g.lineWidth = 5), g.strokeRect(w * 0.5, h * 0.12, w * 0.42, h * 0.8);
}
function salon(g, w, h) {
  ground(g, w, h, '#6f7476'), glass(g, w * 0.05, h * 0.07, w * 0.9, h * 0.86, '#4d5a58', '#15191b');
  (g.fillStyle = '#dfeee6'), g.fillRect(w * 0.72, h * 0.12, w * 0.04, h * 0.32), (g.fillStyle = '#7d8c80'), g.fillRect(w * 0.1, h * 0.5, w * 0.8, h * 0.06);
  for (const x of [0.2, 0.45, 0.68]) (g.fillStyle = '#0d0f10'), g.fillRect(w * x, h * 0.56, w * 0.12, h * 0.26);
  (g.shadowColor = '#ff3fa0'), (g.shadowBlur = 8); for (let k = 0; k < 3; k++) scrawl(g, w * 0.26, h * (0.18 + 0.09 * k), w * 0.3, h * 0.07, '#ff5fb0', 31 + k, 2.5); g.shadowBlur = 0;
}
const pole = (g, w, h) => { ground(g, w, h, '#f0eeea'); (g.lineWidth = w * 0.3); for (let k = -1; k < 6; k++) (g.strokeStyle = k % 2 ? '#b3262c' : '#27488f'), g.beginPath(), g.moveTo(-4, h * (0.12 + k * 0.2)), g.lineTo(w + 4, h * (k * 0.2 - 0.08)), g.stroke(); (g.fillStyle = '#1d1f21'), g.fillRect(0, 0, w, h * 0.1), g.fillRect(0, h * 0.9, w, h * 0.1); };
const plainSign = (g, w, h) => { ground(g, w, h, '#dadcdc'), strokes(g, w * 0.05, h * 0.2, w * 0.6, h * 0.28, '#a63a3a', 3), strokes(g, w * 0.05, h * 0.6, w * 0.85, h * 0.2, '#3a5688', 9); };

const barbers = {
  name: 'proklou-protagora barber', at: AT, seed: 1851, levels: 6, gf: 3.4, fh: 3.2, back: 1, first: 1, sun: true, paint: CREAM, slab: [0.2, 0xd6d0c2],
  ring: [[17.6, 5.3, 0], [17.5, 13.5, 2], [24.3, 13.9, 0], [24.1, 17.6, 2], [17.1, 17.3, 2], [16.8, 20.7, 2], [13.5, 20.4, 2], [13.2, 29.1, 0], [-0.7, 28.2, 1], [2.2, 3.6, 1]],
  frames: { W: { wall: 8 }, N: { wall: 9 } },
  flats: { rail: 'wall', iron: 0xe4dccb, cloth: false },
  storeys: { 8: [[24.77, 'blind']], 9: [[4.4, 'flats'], [15.49, 'blind']] },
  plain: [['N', 0, 9.6, -0.8, 3.4, 0, 0xd3c4a0, 0.4], ['N', 9.6, null, -0.8, 3.4, 0, 0x2a2d2f], ['W', 0, null, -0.8, 3.4, 0, MARBLE]],
  panes: [
    ...[2, 3, 4].map((k) => ['N', 4.9, 15, 3.4 + 3.2 * (k - 1), 6.57 + 3.2 * (k - 1), 0.04, WINDOW, 0, 4, k]),
    ...[1, 2, 3, 4].map((k) => ['W', 0.6, 24.2, 3.4 + 3.2 * (k - 1), 6.57 + 3.2 * (k - 1), 0.04, WINDOW, 0, 9, k]),
    ['W', 8.1, 11, 0.1, 2.75, 0.05, BIG, SMALL], ['W', 15.1, 18, 0.1, 2.75, 0.05, BIG, SMALL], ['W', 18.7, 20.3, 0, 2.6, 0.05, DOOR],
  ],
  rounds: [...globe(11, 1.9, 3.4), ...globe(3.4, 2.4, 5.6)],
  boxes: [
    ...stairs, ...beds, ...wrap('N', 6.2, 15.49, 'W', 24.7, 3.4, 0.9, 0.3, 0xa09a8c), ...[6.6, 9.8, 13, 16.2].flatMap((y) => wrap('N', 4.5, 15.49, 'W', 24.7, y, 1.35, 0.32, 0xd9d2c2)),
    ...[[0, 0.5], [3.3, 3.85], [7.4, 8], [11.1, 11.7], [14.4, 15], [18.1, 18.6], [20.5, 21.1], [24.1, 24.7]].map(([a, z]) => ['W', a, z, -0.8, 3.08, 0, 0.16, 0x9a9d9e]), ['N', 14.75, 15.49, -0.8, 3.08, 0, 0.16, 0x9a9d9e],
    ['N', 14.95, 15.2, 1.9, 2.75, 0.16, 0.4, 0x202224], ['W', 0.12, 0.37, 1.9, 2.75, 0.16, 0.4, 0x202224],
    ...[[15.1, 16.1, 0x34463a], [16.2, 17.2, 0x34607f]].flatMap(([a, z, c]) => [['N', a, z, -0.4, 0.65, 2.1, 2.8, c], ['N', a - 0.04, z + 0.04, 0.65, 0.76, 2.05, 2.85, c]]),
  ],
  rails: [...fence('N', 6.2, 15.49, 'W', 24.7, 3.4, 0.9, 0.9, GREY), ...[[6.6, 0x6f6c67], [9.8, 0x76726c], [13, 0xc9c9c2], [16.2, 0xb4cbd0]].flatMap(([y, c]) => fence('N', 4.5, 15.49, 'W', 24.7, y, 1.35, 0.95, c))],
  cloths: [['N', 5, 15.2, 9.45, 1.9, 1.35, GREEN], ['N', 5, 15.2, 15.85, 1.2, 0.35, 0x2c6a5a], ['W', 0.2, 8, 9.45, 1.8, 1.2, GREEN], ['W', 0.2, 8, 12.65, 1.8, 1.2, 0x23795a], ['W', 8.3, 16, 12.65, 1.7, 0.9, GREEN], ['W', 8.3, 16, 15.85, 1.7, 0.9, 0x23795a]],
  boards: [['N', 6.2, 15.46, 3.46, 6.25, 0.05, 'proklou-protagora home'], ['N', 10, 14.6, 0, 3.05, 0.06, 'proklou-protagora barber', 0.35], ['W', 0.55, 3.25, 0, 3.05, 0.06, 'proklou-protagora salon', 0.35],
    ['N', 14.97, 15.18, 1.92, 2.73, 0.43, 'proklou-protagora pole', 0.5], ['W', 0.14, 0.35, 1.92, 2.73, 0.43, 'proklou-protagora pole', 0.5],
    ['W', 3.9, 7.35, 2.4, 3.05, 0.2, 'proklou-protagora white', 0.1], ['W', 3.9, 7.35, 0, 2.4, 0.06, 'proklou-protagora shut'], ['W', 11.75, 14.35, 0, 2.8, 0.06, 'proklou-protagora shut'], ['W', 21.2, 24, 0, 2.8, 0.06, 'proklou-protagora shut']],
  pictures: { 'proklou-protagora home': [650, 196, home], 'proklou-protagora barber': [460, 305, barber], 'proklou-protagora salon': [270, 305, salon], 'proklou-protagora pole': [30, 116, pole], 'proklou-protagora white': [345, 65, plainSign], 'proklou-protagora shut': [160, 160, slats('#5f5d59', '#403e3b')] },
  glows: [['N', 12.3, 1.2, 3, 2.8, 1.8, 1.1], ['W', 1.9, 1.2, 2.6, 2.4, 1.8, 1.1]],
  street: [['clear', 'N', 12.5, 4, 7, 'tree'], ['bush', 'N', 10.9, 2.5, 1.1], ...[[9.3, 1.1], [7, 1.7], [4.5, 2.5], [1.6, 3.4]].flatMap(([u, k]) => [['bush', 'N', u, 1.95, k], ['bush', 'N', u, 5.8, k * 0.9]]), ['orange', 'W', 5.6, 1.9, 1], ['orange', 'W', 11.5, 1.9, 1], ['orange', 'W', 18, 1.9, 1.1]],
};

const PINK = 0xf2c6c0, BAND = 0xe6b0a8, IRON = 0x2b2b30;
function hair(g, w, h) {
  ground(g, w, h, '#2c2a2b'); const f = g.createLinearGradient(0, 0, w, h * 0.23); f.addColorStop(0, '#7c1c17'), f.addColorStop(0.6, '#b8391f'), f.addColorStop(1, '#8e2a18'), (g.fillStyle = f), g.fillRect(0, 0, w, h * 0.23);
  says(g, 'K&D', w * 0.26, h * 0.12, w * 0.44, 'slab', h * 0.17, '#e9dcc4'), says(g, 'Κομμωτήριο', w * 0.73, h * 0.09, w * 0.46, 'brush', h * 0.075, '#f1d9a8');
  (g.fillStyle = '#4a4c50'), g.fillRect(0, h * 0.25, w, h * 0.12), strokes(g, w * 0.06, h * 0.27, w * 0.88, h * 0.03, '#b9bcc0', 4), strokes(g, w * 0.06, h * 0.32, w * 0.88, h * 0.03, '#b9bcc0', 6);
  for (const x of [0.06, 0.53]) { glass(g, w * x, h * 0.42, w * 0.41, h * 0.55, '#e0912c', '#7a3d12'); for (let k = 0; k < 3; k++) (g.fillStyle = '#3a1d10'), g.fillRect(w * (x + 0.05), h * (0.52 + 0.1 * k), w * 0.12, h * 0.015), g.fillRect(w * (x + 0.07 + 0.03 * k), h * (0.49 + 0.1 * k), w * 0.04, h * 0.03); (g.fillStyle = '#2a1710'), g.fillRect(w * (x + 0.22), h * 0.76, w * 0.14, h * 0.17); }
}
const electric = (g, w, h) => { ground(g, w, h, '#e6e7ec'); [['ΗΛΕΚΤΡΟΛΟΓΙΚΕΣ ΕΓΚΑΤΑΣΤΑΣΕΙΣ', 0.16, '#a8283a'], ['ΜΕΛΕΤΕΣ - ΦΩΤΙΣΜΟΣ', 0.4, '#a8283a'], ['ΗΛΕΚΤΡΙΚΑ ΕΙΔΗ - ΛΑΜΠΤΗΡΕΣ LED', 0.64, '#2b3c78'], ['ΕΠΙΣΚΕΥΕΣ', 0.87, '#2b3c78']].forEach(([t, y, c]) => says(g, t, w / 2, h * y, w * 0.94, 'plain', h * 0.2, c)); };
function lamps(g, w, h) {
  ground(g, w, h, '#8a7e86'), glass(g, w * 0.04, h * 0.03, w * 0.92, h * 0.93, '#3d4347', '#14171a'); const r = dice(12);
  for (let k = 0; k < 40; k++) (g.fillStyle = ['#b9b4a6', '#7e8a92', '#a8803f', '#5d6a66'][k % 4]), g.fillRect(w * (0.08 + 0.8 * r()), h * (0.2 + 0.18 * (k % 4)), 7 + 9 * r(), 13);
  for (let k = 0; k < 5; k++) strokes(g, w * 0.3, h * (0.62 + 0.06 * k), w * 0.26, h * 0.035, '#d8d8d2', 40 + k); (g.fillStyle = '#8f8d90'), g.fillRect(w * 0.5, 0, 6, h);
}
const office = (door) => (g, w, h) => {
  ground(g, w, h, '#aebcc4'), glass(g, w * 0.04, h * 0.04, w * 0.92, h * 0.92, '#c9b48a', '#6f6a60'); (g.fillStyle = '#ffe9a0'), g.fillRect(w * 0.35, h * 0.07, w * 0.35, 5);
  (g.strokeStyle = '#aebcc4'), (g.lineWidth = 8), g.beginPath(); for (const x of door ? [0.26, 0.68] : [0.55]) g.moveTo(w * x, 0), g.lineTo(w * x, h); g.stroke();
  if (door) (g.fillStyle = '#28337a'), g.fillRect(w * 0.7, h * 0.34, w * 0.27, h * 0.09), strokes(g, w * 0.72, h * 0.36, w * 0.24, h * 0.04, '#dfe3f0', 7), (g.fillStyle = '#e8ebee'), g.fillRect(w * 0.08, h * 0.26, w * 0.13, h * 0.14);
  else (g.fillStyle = '#c3ccd0'), g.fillRect(0, h * 0.62, w, 8), g.fillRect(w * 0.04, h * 0.8, w * 0.92, h * 0.17), scrawl(g, w * 0.3, h * 0.84, w * 0.3, h * 0.08, '#33353a', 61, 2);
};
const pinkGlass = (g, w, h) => { ground(g, w, h, '#b3b8b6'), glass(g, w * 0.04, h * 0.03, w * 0.92, h * 0.75, '#7f7f76', '#4a4c48'), (g.fillStyle = 'rgba(178,72,58,.55)'), g.beginPath(), g.arc(w * 0.35, h * 0.78, w * 0.3, Math.PI, 0), g.fill(), (g.fillStyle = '#c9cbc6'), g.fillRect(0, h * 0.78, w, h * 0.22), scrawl(g, w * 0.15, h * 0.83, w * 0.3, h * 0.08, '#3a3a3c', 71, 2), scrawl(g, w * 0.58, h * 0.82, w * 0.32, h * 0.08, '#3a3a3c', 73, 2), (g.fillStyle = '#b3b8b6'), g.fillRect(w * 0.48, 0, 6, h * 0.8), g.fillRect(0, h * 0.2, w, 5); };
const tags = (g, w, h) => { ground(g, w, h, '#cb9b95'); scrawl(g, w * 0.1, h * 0.12, w * 0.8, h * 0.14, '#7d1f45', 81), scrawl(g, w * 0.08, h * 0.36, w * 0.84, h * 0.14, '#7d1f45', 83), scrawl(g, w * 0.12, h * 0.6, w * 0.6, h * 0.3, '#3b2470', 85); };
const black = (g, w, h) => { ground(g, w, h, '#cf9f99'), scrawl(g, w * 0.08, h * 0.08, w * 0.84, h * 0.09, '#2b272d', 91, 3), scrawl(g, w * 0.1, h * 0.55, w * 0.8, h * 0.12, '#2b272d', 95, 3); };
const oldDoor = (g, w, h) => { ground(g, w, h, '#3a2c27'); (g.strokeStyle = '#5d4a40'), (g.lineWidth = 3), g.strokeRect(w * 0.12, h * 0.06, w * 0.76, h * 0.4), g.strokeRect(w * 0.12, h * 0.52, w * 0.76, h * 0.42); (g.fillStyle = '#b08d4a'), g.fillRect(w * 0.47, h * 0.14, w * 0.1, h * 0.12); };
const greyDoor = (g, w, h) => { ground(g, w, h, '#8b8d8c'), (g.fillStyle = '#3c3f40'), g.fillRect(w * 0.18, h * 0.1, w * 0.64, h * 0.42), (g.strokeStyle = '#9b9d9c'), (g.lineWidth = 2), g.beginPath(); for (let k = 1; k < 7; k++) g.moveTo(w * (0.18 + 0.091 * k), h * 0.1), g.lineTo(w * (0.18 + 0.091 * k), h * 0.52), g.moveTo(w * 0.18, h * (0.1 + 0.06 * k)), g.lineTo(w * 0.82, h * (0.1 + 0.06 * k)); g.stroke(); };
const fan = (g, w, h) => { ground(g, w, h, '#dedbd2'), (g.fillStyle = '#85837d'), g.beginPath(), g.arc(w * 0.4, h * 0.5, h * 0.4, 0, 7), g.fill(), (g.fillStyle = '#4b4a47'), g.beginPath(), g.arc(w * 0.4, h * 0.5, h * 0.12, 0, 7), g.fill(), (g.fillStyle = '#25262a'), g.fillRect(w * 0.82, h * 0.1, w * 0.13, h * 0.8); };

const small = [['E', 2.75, 2.1], ['E', 8.8, 2.1], ['N', 1.25, 1.8], ['N', 5.5, 2]];
const F = [4.3, 7.5, 10.7];
const units = [['N', 2.1, 1.75], ['N', 2.1, 2.55], ['N', 4.9, 2.55], ['N', 7.75, 2.95], ['E', 4.35, 9], ['E', 4.35, 12.3], ['N', 2.35, 5.9], ['N', 6.9, 9.2]];
const pink = {
  name: 'proklou-protagora pink', at: AT, seed: 1254, levels: 4, gf: 4.3, fh: 3.2, back: 0, first: 1, sun: false, paint: PINK, slab: [0.16, 0xcfa99c],
  ring: [[-19.7, 14.8, 2], [-20, 13.9, 0], [-18.4, 0.8, 1], [-10.1, 1.6, 1], [-11.1, 15.4, 0]],
  frames: { N: { wall: 2 }, E: { wall: 3 } },
  storeys: { 2: [[8.32, 'blind']], 3: [[13.83, 'blind']] },
  plain: [['N', 0, null, -0.8, 4.3, 0, PINK, 0.25], ['E', 0, null, -0.8, 4.3, 0, 0xecbfba, 0.25]],
  panes: F.flatMap((y, k) => [['E', 2.75], ['E', 5.7], ['E', 8.8], ['E', 11.7], ['N', 1.25], ['N', 3.3], ['N', 5.5]].map(([f, u]) => [f, u - 1.05, u + 1.05, y, y + 3.17, 0.04, WINDOW, 0, 1, k + 1])),
  boxes: [
    ['E', 0, 13.83, 3.5, 3.68, 0, 0.14, BAND], ['N', -0.14, 8.32, 3.5, 3.68, 0, 0.14, BAND], ['E', 0, 13.83, 13.8, 14, 0, 0.3, 0xcf9f90], ['N', -0.3, 8.32, 13.8, 14, 0, 0.3, 0xcf9f90],
    ['E', 0, 1.4, -0.8, 0.45, 0, 0.05, 0xb98f86], ['N', 0, 5.3, -0.8, 0.35, 0, 0.05, 0xc79c8e],
    ...F.flatMap((y) => small.map(([f, u, a]) => [f, u - a / 2, u + a / 2, y - 0.14, y + 0.04, 0, 0.95, 0xc9a69b])),
    ...units.map(([f, u, y]) => [f, u - 0.42, u + 0.42, y, y + 0.62, 0.05, 0.38, 0xdedbd2]), ['E', 4.05, 4.5, 2.6, 3.2, 0, 0.7, 0xe8efe9],
  ],
  rails: [...F.flatMap((y) => small.flatMap(([f, u, a]) => [[f, u - a / 2, u + a / 2, y + 0.04, 0.95, 0.9, 'ornate', IRON]])), ['N', 0.2, 4.6, 0, 0.62, 0.45, 'bars', 0x8d8a88]],
  boards: [
    ['E', 1.55, 3.95, 0, 3.98, 0.17, 'proklou-protagora hair', 0.45], ['E', 4.55, 7.25, 3.05, 4.05, 0.2, 'proklou-protagora electric', 0.15], ['E', 4.7, 7.1, 0.1, 3, 0.06, 'proklou-protagora lamps', 0.12],
    ['E', 7.7, 9.6, 0, 3.45, 0.06, 'proklou-protagora office', 0.4], ['E', 10.6, 12.5, 0.1, 3.45, 0.06, 'proklou-protagora corner', 0.4], ['E', 9.65, 10.55, 0.3, 2.2, 0.03, 'proklou-protagora tags'], ['E', 12.65, 13.6, 1, 3.1, 0.03, 'proklou-protagora black'],
    ...[['E', 7.7, 9.6], ['E', 10.6, 12.5], ['N', 0.3, 1.6], ['N', 2.6, 4.4]].map(([f, a, z]) => [f, a, z, 3.74, 4.2, 0.05, 'proklou-protagora lattice']),
    ['N', 0.3, 1.6, 0.35, 3.4, 0.06, 'proklou-protagora film', 0.12], ['N', 2.6, 4.4, 0.35, 3.4, 0.06, 'proklou-protagora film', 0.12], ['N', 5.4, 6.35, 0, 2.25, 0.06, 'proklou-protagora door'], ['N', 6.65, 7.6, 0, 1.75, 0.06, 'proklou-protagora steel'],
    ['N', 5.4, 6.3, 2.4, 3.95, 0.16, 'proklou-protagora blind'], ['N', 6.5, 7.3, 2.4, 3.95, 0.16, 'proklou-protagora blind'], ...units.map(([f, u, y]) => [f, u - 0.4, u + 0.4, y + 0.02, y + 0.6, 0.41, 'proklou-protagora fan']),
  ],
  pictures: {
    'proklou-protagora hair': [252, 418, hair], 'proklou-protagora electric': [350, 130, electric], 'proklou-protagora lamps': [216, 261, lamps], 'proklou-protagora office': [180, 326, office(true)], 'proklou-protagora corner': [180, 318, office(false)],
    'proklou-protagora tags': [80, 170, tags], 'proklou-protagora black': [100, 236, black], 'proklou-protagora lattice': [150, 40, lattice], 'proklou-protagora film': [160, 270, pinkGlass], 'proklou-protagora door': [85, 200, oldDoor], 'proklou-protagora steel': [80, 150, greyDoor], 'proklou-protagora blind': [70, 120, slats('#d8cbb9', '#b3a695')], 'proklou-protagora fan': [64, 48, fan],
  },
  glows: [['E', 2.75, 1.2, 2.6, 2.4, 1.8, 1.1], ['E', 9.8, 1.2, 3, 2.4, 2, 1.1]],
  street: [['orange', 'E', 1.4, 1.9, 1], ['orange', 'E', 5.3, 1.9, 1], ['orange', 'N', 1.6, 1.4, 1], ['orange', 'N', 5, 1.3, 0.6], ['bush', 'N', 7.9, 1.2, 1], ...[8.6, 10.2, 11.8, 13.4].map((u) => ['bollard', 'E', u, 2.1])],
};

const BROWN = 0x9c7a66, FASCIA = 0xb39a8e, PALE = 0xdccabd;
function posters(g, w, h) {
  ground(g, w, h, '#6b5a4c'); const r = dice(77);
  for (const [x, a] of [[0.02, 0.25], [0.3, 0.36], [0.7, 0.28]]) {
    glass(g, w * x, h * 0.05, w * a, h * 0.88, '#64625b', '#35332f');
    for (let k = 0; k < 11; k++) { const px = w * (x + 0.01 + (a - 0.09) * r()), py = h * (0.2 + 0.45 * r()); (g.fillStyle = ['#e5e0d6', '#b4322f', '#d8d3c8', '#2c2b2d'][k % 4]), g.fillRect(px, py, w * 0.075, h * 0.16), (g.fillStyle = k % 4 === 1 ? '#efe6dc' : '#8b3230'), g.fillRect(px + 5, py + 7, w * 0.05, h * 0.03), g.fillRect(px + 5, py + h * 0.08, w * 0.04, h * 0.02); }
  }
  (g.fillStyle = '#d9cfa8'), g.fillRect(w * 0.03, 0, w * 0.22, h * 0.07), (g.fillStyle = '#4c4038'), g.fillRect(0, h * 0.93, w, h * 0.07), scrawl(g, w * 0.04, h * 0.7, w * 0.2, h * 0.14, '#232327', 99);
}
const frosted = (g, w, h) => { ground(g, w, h, '#7a7f7e'); for (const x of [0.01, 0.345, 0.68]) glass(g, w * x, h * 0.02, w * 0.31, h * 0.93, '#8fa3a5', '#a9b9b8'); (g.fillStyle = 'rgba(80,95,98,.35)'), g.fillRect(0, h * 0.55, w, h * 0.12); };
const milky = (g, w, h) => { ground(g, w, h, '#6b5546'); for (const x of [0.01, 0.345, 0.68]) glass(g, w * x, h * 0.05, w * 0.31, h * 0.9, '#c9c6a6', '#aeb096'); };
const books = (g, w, h) => { ground(g, w, h, '#6a6968'), says(g, 'ΛΟΓΙΣΤΙΚΟ - ΦΟΡΟΤΕΧΝΙΚΟ', w / 2, h * 0.3, w * 0.94, 'plain', h * 0.38, '#3b4f8e'), says(g, 'ΓΡΑΦΕΙΟ', w / 2, h * 0.74, w * 0.5, 'plain', h * 0.34, '#3b4f8e'); };
const B = [5.8, 8.9, 12, 15.1];
const cols = [0, 3.7, 7.4, 11.1, 14.8, 18.25];
const brown = {
  name: 'proklou-protagora brown', at: AT, seed: 16133, levels: 5, gf: 5.8, fh: 3.1, back: 1, first: 1, sun: true, paint: BROWN, slab: [0.2, FASCIA],
  ring: [[-23.4, -16.3, 2], [-18.8, -15.6, 2], [-18.6, -16.9, 2], [-13.4, -16.1, 2], [-13.1, -18, 0], [-4.7, -16.9, 1], [-6.3, -5.3, 1], [-25.1, -7.5, 0]],
  frames: { E: { wall: 5 }, S: { wall: 6 } },
  storeys: { 5: [[11.7, 'blind']], 6: [[18.92, 'blind']] },
  plain: [['E', 0, null, -0.8, 5.8, 0, 0x8d6f5a, 0.4], ['S', 0, null, -0.8, 5.8, 0, 0x8d6f5a, 0.4]],
  panes: [
    ...B.slice(0, 3).flatMap((y, k) => [['E', 5.6, 8.4, y, y + 3.07, 0.04, WINDOW, 0, 1, k + 1], ['S', 0.6, 18.4, y, y + 3.07, 0.04, WINDOW, 0, 6, k + 1]]),
    ['E', 6.1, 10.4, 4.15, 5.35, 0.05, BIG, OFFICE, 3], ...cols.slice(0, 5).flatMap((u, k) => [['S', u + 0.7, cols[k + 1] - 0.1, 0.15, 3.5, 0.05, BIG, k % 2 ? OFFICE : SMALL, 2], ['S', u + 0.7, cols[k + 1] - 0.1, 4.15, 5.35, 0.05, BIG, OFFICE, 3]]),
  ],
  boxes: [
    ...B.flatMap((y) => wrap('S', 0, 18.92, 'E', 11.1, y, 1.3, 0.55, FASCIA)),
    ['E', 0.02, 10.5, 3.6, 4.1, 0, 0.14, 0x6a6968], ['S', 0, 18.9, 3.6, 4.1, 0, 0.14, 0x6a6968],
    ...[[0, 0.32], [5.2, 6], [10.5, 11.3]].map(([a, z]) => ['E', a, z, -0.8, 5.25, 0, 0.22, 0xa38770]), ...cols.map((u) => ['S', u, u + 0.6, -0.8, 5.25, 0, 0.22, 0xa38770]),
    ['E', 1.2, 2.05, 14.1, 14.7, 0.05, 0.4, 0xd8d5cc],
  ],
  rails: B.flatMap((y) => fence('S', 0, 18.92, 'E', 11.1, y, 1.3, 0.95, PALE)),
  cloths: [['E', 0.2, 5.4, 8.8, 1, 0.3, 0xa87f3f], ['E', 5.6, 10.8, 8.8, 1, 0.3, 0xa87f3f], ['S', 9.6, 18.6, 8.8, 1.3, 0.5, 0xa87f3f], ['S', 9.6, 18.6, 11.9, 1.2, 0.4, 0xa07a42], ['E', 6, 10.8, 11.9, 0.8, 0.25, 0x9a7747], ['E', 6, 10.8, 15, 0.8, 0.25, 0x9a7747]],
  boards: [['E', 0.36, 5.16, 0, 3.58, 0.06, 'proklou-protagora posters', 0.03], ['E', 6.05, 10.45, 0, 3.58, 0.06, 'proklou-protagora frosted', 0.1], ['E', 0.36, 5.16, 4.12, 5.22, 0.06, 'proklou-protagora milky', 0.1], ['E', 6.05, 10.4, 3.62, 4.08, 0.17, 'proklou-protagora books']],
  pictures: { 'proklou-protagora posters': [430, 320, posters], 'proklou-protagora frosted': [180, 146, frosted], 'proklou-protagora milky': [200, 46, milky], 'proklou-protagora books': [435, 46, books] },
  street: [['orange', 'E', 4.5, 1.9, 1], ['orange', 'E', 12.6, 1.9, 1], ['orange', 'E', 18.2, 1.9, 1.1], ['orange', 'S', 14.6, 1.3, 0.8], ...[0.6, 2.2, 7, 8.6, 10.2].map((u) => ['bollard', 'E', u, 2.1])],
};

const TAUPE = 0xa8977f, CONCRETE = 0xaaa394, OCHRE = 0xd6a848, IRONS = 0x8b8982;
function garage(g, w, h) {
  ground(g, w, h, '#1f5fa8'); (g.fillStyle = '#e8c31c'), g.fillRect(0, 0, w, h * 0.21), says(g, 'ΗΛΕΚΤΡΟΛΟΓΕΙΟ ΑΥΤΟΚΙΝΗΤΩΝ', w / 2, h * 0.07, w * 0.95, 'plain', h * 0.09, '#b3262a', 800), says(g, 'SERVICE', w * 0.53, h * 0.16, w * 0.3, 'plain', h * 0.08, '#1d3f86', 800), strokes(g, w * 0.05, h * 0.135, w * 0.25, h * 0.045, '#b3262a', 15);
  for (const x of [0.05, 0.29, 0.53, 0.77]) glass(g, w * x, h * 0.25, w * 0.19, h * 0.42, '#46545c', '#20282c'), (g.fillStyle = '#1a4f8e'), g.fillRect(w * x, h * 0.71, w * 0.19, h * 0.26);
  for (const x of [0.42, 0.74]) (g.fillStyle = '#eceae4'), g.fillRect(w * x, h * 0.44, w * 0.07, h * 0.13), (g.strokeStyle = '#b3262a'), (g.lineWidth = 3), g.beginPath(), g.arc(w * (x + 0.035), h * 0.49, w * 0.022, 0, 7), g.stroke();
}
const hall = (g, w, h) => { ground(g, w, h, '#23211f'); for (const [x, a] of [[0.03, 0.2], [0.26, 0.28], [0.57, 0.4]]) glass(g, w * x, h * 0.06, w * a, h * 0.88, '#3b3f3d', '#171817'); (g.fillStyle = '#6f6a60'), g.fillRect(w * 0.55, 0, 5, h), g.fillRect(w * 0.24, 0, 5, h), g.fillRect(0, h * 0.28, w, 4), (g.fillStyle = '#b9b5a8'), g.fillRect(w * 0.06, h * 0.32, w * 0.09, h * 0.1); };
const gate = (g, w, h) => { ground(g, w, h, '#2b2d2d'), (g.fillStyle = '#46525b'); for (let x = 2; x < w; x += 9) g.fillRect(x, 0, 4, h); g.fillRect(0, h * 0.3, w, 5), g.fillRect(0, h * 0.7, w, 5); };
const T = [6.85, 10, 13.15, 16.3];
const taupe = {
  name: 'proklou-protagora taupe', at: AT, seed: 17029, levels: 6, gf: 3.7, fh: 3.15, back: 1, first: 1, sun: true, paint: TAUPE, slab: [0.2, CONCRETE],
  ring: [[16.4, -18.4, 2], [16.1, -15, 2], [19.8, -15, 0], [18.4, -2.4, 1], [3.6, -3.5, 1], [5.6, -17.4, 0]],
  frames: { S: { wall: 3 }, W: { wall: 4 } },
  storeys: { 3: [[14.84, 'blind']], 4: [[14.04, 'blind']] },
  plain: [['W', 0, null, -0.8, 3.7, 0, 0x8d806e, 0.3], ['S', 0, null, -0.8, 3.7, 0, 0xb5a68e, 0.5]],
  panes: [...[3.7, ...T.slice(0, 3)].flatMap((y, k) => [['W', 0.5, 13.5, y, y + 3.12, 0.04, WINDOW, 0, 5, k + 1], ['S', 0.6, 14.4, y, y + 3.12, 0.04, WINDOW, 0, 5, k + 1]])],
  boxes: [
    ...T.flatMap((y) => wrap('W', 0, 14.04, 'S', 14.8, y, 1.4, 0.28, CONCRETE)), ['W', 0.1, 8.6, 3.5, 3.72, 0, 1.1, CONCRETE], ['W', 10.2, 12.6, 3.55, 3.72, 0, 0.5, CONCRETE],
    ['W', 9.3, 9.65, -0.8, 3.5, 0, 0.12, 0xb7aa94], ['W', 13.45, 14.04, -0.8, 3.5, 0, 0.12, 0xb7aa94], ['W', 0, 14.04, 17.75, 17.8, 1.3, 1.38, 0x8c7548], ['W', 0, 15.38, 16.35, 17.75, 1.32, 1.38, 0xb79a67],
    ['S', 0, 4, 16.35, 17.75, 1.32, 1.38, 0xb79a67], ['S', 0, 14.8, 3.35, 3.5, 0, 0.1, 0x9b8f7c],
  ],
  rails: [...T.slice(0, 3).flatMap((y) => fence('W', 0, 14.04, 'S', 14.8, y, 1.4, 0.95, IRONS)), ['S', 4, 14.8, 16.35, 0.95, 1.34, 'bars', IRONS], ['W', 0.1, 8.6, 3.72, 0.95, 1.05, 'bars', IRONS], ['W', 10.2, 12.6, 3.72, 0.95, 0.46, 'bars', 0xb0aca0], ['S', 5.6, 7.6, 3.72, 0.95, 0.4, 'bars', 0xb0aca0]],
  cloths: [['W', 0.4, 6.8, 9.6, 1.9, 0.9, OCHRE], ['W', 7, 13.8, 9.6, 1.9, 0.9, OCHRE], ['W', 0.4, 6.8, 12.75, 1.8, 1.2, 0xdbb052], ['W', 7, 13, 12.75, 1.8, 1.2, 0xdbb052], ['W', 2, 12.5, 15.9, 1.4, 0.4, 0xbf9142], ['S', 0.4, 7, 9.6, 1.9, 0.9, OCHRE], ['S', 0.4, 7, 12.75, 1.8, 1.1, 0xdbb052]],
  boards: [['W', 9.68, 13.42, 0, 3.2, 0.06, 'proklou-protagora garage', 0.12], ['W', 4.7, 9.25, 0, 3.2, 0.06, 'proklou-protagora hall', 0.06], ['W', 0.5, 4.3, 0, 2.9, 0.06, 'proklou-protagora hall', 0.06], ['S', 0.5, 2.6, 2.45, 3.1, 0.12, 'proklou-protagora ochre'], ['S', 0.5, 2.6, 0, 2.4, 0.06, 'proklou-protagora gate'], ['S', 3.2, 5.2, 0, 2.7, 0.06, 'proklou-protagora gate'], ['S', 5.6, 7.4, 0.6, 2.6, 0.03, 'proklou-protagora wall']],
  pictures: { 'proklou-protagora garage': [410, 350, garage], 'proklou-protagora hall': [270, 190, hall], 'proklou-protagora gate': [150, 160, gate], 'proklou-protagora ochre': [200, 62, (g, w, h) => { ground(g, w, h, '#d9a63a'), strokes(g, w * 0.07, h * 0.2, w * 0.8, h * 0.25, '#8a4a22', 51), strokes(g, w * 0.07, h * 0.58, w * 0.6, h * 0.2, '#8a4a22', 53); }], 'proklou-protagora wall': [140, 156, (g, w, h) => { ground(g, w, h, '#c4b69e'), scrawl(g, w * 0.1, h * 0.1, w * 0.8, h * 0.35, '#3a3b44', 55), scrawl(g, w * 0.15, h * 0.5, w * 0.7, h * 0.35, '#3a3b44', 57); }] },
  street: [['bollard', 'W', 9, 2.1], ['bollard', 'W', 13.8, 2.1]],
};

export const PORTRAITS = { '21_30': { 1851: barbers, 1254: pink, 16133: brown, 17029: taupe } };
