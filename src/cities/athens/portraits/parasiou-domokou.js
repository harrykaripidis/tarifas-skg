// Παρασίου with Δομοκού and Λιοσίων, measured on panoramas of 2022 (Mapillary 139335382153027, 649915296549208, 1124074088224772, 1163234857596184, 771158263962479, 995983794612993, 420690862940231, 163891452775079,
// 380200710724175, 3139095409670085, 517374393327198, 606210087079675). The map gives the low shop on the corner and its neighbour seven and six storeys. See src/world/portrait.js for what the numbers are.
import { BAKERY, BIG, CAFE, DOOR, OFFICE, film, ground, plate, says } from './draw.js';

const AT = [-1097, -2233];
const box = (g, col, x, y, w, h) => ((g.fillStyle = col), g.fillRect(x, y, w, h));
const oval = (g, col, x, y, a, b = a, turn = 0) => ((g.fillStyle = col), g.beginPath(), g.ellipse(x, y, a, b, turn, 0, 7), g.fill());
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const range = (n) => Array.from({ length: n }, (_, k) => k);
/** What is sprayed on a wall, never a word. */
function scrawl(g, x, y, w, h, col, seed, thick = 4) {
  const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = thick), (g.lineCap = g.lineJoin = 'round'), g.beginPath(), g.moveTo(x, y + h * r());
  for (let k = 1; k < 9; k++) g.quadraticCurveTo(x + (w * (k - r())) / 8, y + h * r(), x + (w * k) / 8, y + h * r());
  g.stroke();
}
const roller = (col, dark, ...tags) => (g, w, h) => { ground(g, w, h, col); for (let y = 0; y < h; y += 7) box(g, dark, 0, y, w, 2); for (const [x, y, a, b, ink, seed] of tags) scrawl(g, x * w, y * h, a * w, b * h, ink, seed); };
/** Something behind a grating, as most shops here are seen. */
const grating = (back, bar, step = 9) => (g, w, h) => { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, back), f.addColorStop(1, '#17181a'), (g.fillStyle = f), g.fillRect(0, 0, w, h); for (let x = 2; x < w; x += step) box(g, bar, x, 0, 2.5, h); for (const y of [0.02, 0.35, 0.68, 0.97]) box(g, bar, 0, h * y, w, 3); };

// ---- the offices on the wedge between the two streets
const K1 = 5.8, KF = 2.95, CONCRETE = 0xab9b80, PIER = 0x857b6d, SMOKE = 0x4a4a4e, Y = (k) => K1 + k * KF;
const glazed = (a, b) => (g, w, h) => { ground(g, w, h, '#dcdcd8'); [a, b].forEach((col, k) => { const x = (w * k) / 2 + 4, f = g.createLinearGradient(x, 0, x + w / 2, h); f.addColorStop(0, col), f.addColorStop(1, '#39415a'), (g.fillStyle = f), g.fillRect(x, 5, w / 2 - 7, h - 10); }); };
const W = [0.9, 5.55, 10.2, 14.85, 19.5, 24.1, 28.7], E = [1.9, 7.1, 12.3, 17.4, 22.6];
/** Letters that stand on the bare concrete of a band. */
const euclid = (full) => (g, w, h) => {
  ground(g, w, h, '#ab9b80'); const x = full ? w * 0.36 : h * 0.62, r = h * 0.44, put = (t, u, wide) => (says(g, t, u + 2, h * 0.54 + 2, wide, 'plain', h * 0.7, '#5c5030'), says(g, t, u, h * 0.54, wide, 'plain', h * 0.7, '#e6d62c'));
  if (full) put('Κ. Ε. Κ.', w * 0.14, w * 0.24); put('ΕΥΚΛΕΙΔΗΣ', full ? w * 0.72 : w * 0.61, full ? w * 0.5 : w * 0.72);
  oval(g, '#2a3a8c', x, h / 2, r); for (let k = 0; k < 12; k++) oval(g, '#e6d62c', x + r * 0.78 * Math.cos((k * Math.PI) / 6), h / 2 + r * 0.78 * Math.sin((k * Math.PI) / 6), r * 0.08); says(g, 'Κ.Ε.Κ.', x, h * 0.52, r * 1.1, 'plain', r * 0.5, '#f0efe8');
};
const wedge = {
  name: 'parasiou-domokou wedge', at: AT, seed: 29683, levels: 5, gf: K1, fh: KF, back: 0, first: 1, paint: PIER, slab: [0.25, 0xcfc9bd], worn: 0.35,
  flats: { rail: 'glass', iron: 0x8fa3a0, cloth: false },
  ring: [[-37.6, 39.8, 1], [-17.6, 7, 1], [-15.6, 5.4, 1], [-10.4, 5.1, 1], [-9.9, 9, 1], [-5.1, 8.9, 1], [0.4, 37.1, 2], [-7.6, 38.6, 0], [-15.2, 39.7, 2], [-18.5, 30.6, 2], [-29.4, 46.4, 0]],
  frames: { W: { wall: 0 }, C: { wall: 1 }, F: { wall: 2 }, T: { wall: 3 }, M: { wall: 4 }, E: { wall: 5 }, A: { wall: 5, from: [1.4, -5], to: [28.7, -5] }, L: { wall: 5, from: [1.4, 0], to: [1.4, -5] } },
  storeys: { 0: [[33.6, 'blind'], [38.42, 'flats', { tint: 0xe2ded4 }]], 1: [[2.56, 'blind']], 2: [[5.21, 'blind']], 3: [[3.93, 'blind']], 4: [[4.8, 'blind']], 5: [[28.73, 'blind']] },
  plain: [['W', 0, 7.9, -0.8, K1, 0, 0x7d766a], ['W', 7.9, 18.6, -0.8, K1, 0, 0x2d2b30], ['W', 18.6, 33.6, -0.8, K1, 0, 0x8d8576], ['W', 33.6, null, -0.8, K1, 0, 0xd2cec4], ...['C', 'F', 'T'].map((f) => [f, 0, null, -0.8, K1, 0, 0x7d766a]), ['E', 0, 1.4, -0.8, K1, 0, 0x8fa0b3], ['L', 0, null, -0.8, K1, 0, 0x9aa9ba], ['A', 0, null, -0.8, K1, 0, 0x5d5751], ['M', 0, null, 5.3, K1, 0, CONCRETE], ['E', 1.4, null, 5.3, K1, 0, CONCRETE]],
  panes: [['W', 1, 4.1, 0.3, 2.9, 0.05, BIG, OFFICE], ['W', 4.5, 7.5, 0.3, 2.9, 0.05, BIG, OFFICE], ['W', 14, 18.3, 0, 2.9, 0.05, BIG, CAFE, 2], ['A', 9.9, 12.9, 0.1, 2.7, 0.05, BIG, OFFICE], ['A', 15.4, 18.6, 0.1, 2.7, 0.05, BIG, OFFICE], ['A', 19.4, 23, 0.1, 2.7, 0.05, BIG, OFFICE], ['A', 13.3, 14.9, 0, 2.6, 0.05, DOOR], ...[1, 6, 11, 16, 21].map((u) => ['A', u, u + 4.4, 3.5, 5.2, 0.05, BIG, OFFICE]), ['F', 0.4, 4.8, 3.95, 5.4, 0.05, BIG, OFFICE], ['T', 0.3, 3.6, 3.95, 5.4, 0.05, BIG, OFFICE], ['T', 0.3, 3.6, 0.3, 2.9, 0.05, BIG, OFFICE], ['C', 0.3, 2.2, 3.95, 5.4, 0.05, BIG, OFFICE], ['W', 1, 7.5, 3.95, 5.4, 0.05, BIG, OFFICE, 2]],
  boxes: [
    ['F', -0.1, 5.3, 2.95, 3.85, 0, 0.25, SMOKE], ['C', 0, 2.56, 2.95, 3.85, 0, 0.25, SMOKE], ['W', 0, 7.7, 2.95, 3.85, 0, 0.25, SMOKE], ['T', 0, 3.93, 2.95, 3.85, 0, 0.25, SMOKE],
    ...[[6, 0xb9732f], [10.8, 0xb9732f], [16.4, 0xc9ccd0], [21.7, 0xc9ccd0], [28, 0xaab4c0]].map(([u, col]) => ['E', u, u + 0.7, -0.8, 5.4, -0.75, -0.05, col]), ['E', 6, 11.5, 5.05, 5.35, -0.7, -0.02, 0xb9732f],
    ['A', 4, 9.5, 2.8, 3.3, 0, 0.3, 0x8a4a35], ['A', 9.7, 15, 2.8, 3.35, 0, 0.3, 0xcfcabd],
    // machines of the air conditioning on the bands
    ...[[0.6, 1], [8.7, 0], [12.9, 1], [23.6, 0], [26.7, 0], [28.6, 0], [11.4, 2]].map(([u, k]) => ['W', u, u + 0.95, Y(k) + 1.05, Y(k) + 1.75, 0.1, 0.75, 0xdcdad3]), ...[[20, 1], [20.4, 2], [15.6, 0]].map(([u, k]) => ['E', u, u + 0.9, Y(k) + 1.05, Y(k) + 1.7, 0.1, 0.7, 0xdcdad3]), ['F', 0.1, 1, Y(3) + 1.1, Y(3) + 1.8, 0.1, 0.7, 0xdcdad3],
    ['W', 8, 13.5, 3.1, 5.4, 0, 0.12, 0x2f2936], ['W', 13.6, 18.6, 3.1, 4.7, 0, 0.35, 0x3b3a3c], ['W', 24.4, 33.5, 3, 3.6, 0, 0.3, 0xb9b5aa], ['W', 33.45, 33.65, -0.6, Y(4), 0, 0.3, CONCRETE],
  ],
  floors: [['E', [[1.4, 0], [28.73, 0], [28.73, -5], [1.4, -5]], 5.32, false, 0x6f675c]],
  sweeps: range(5).map((k) => ({ path: [['E', 0], ['E'], ['M'], ['T'], ['F'], ['C'], ['W', 33.6]], col: CONCRETE, profile: k < 4 ? [[0, Y(k) - 0.3], [0.38, Y(k) - 0.28], [0.38, Y(k) + 0.34], [0.33, Y(k) + 0.36], [0.33, Y(k) + 0.42], [0.38, Y(k) + 0.44], [0.38, Y(k) + 1.02], [0, Y(k) + 1.08]] : [[0, Y(4) - 0.3], [0.38, Y(4) - 0.28], [0.38, Y(4) + 0.55], [0, Y(4) + 0.6]] })),
  cloths: [['W', 13.7, 24.2, 3.05, 2.4, 0.6, 0x2b2c30]],
  hedges: [['F', 0, 4.8, 2.6, 0.8], ['E', 22.5, 27.5, 2.2, 1.2]],
  // the photographs were taken from a car where the map has trees and bushes on an island
  street: [['clear', 'C', 2, 10.8, 4, 'tree'], ['clear', 'C', 6.3, 12.4, 2.5, 'tree'], ['clear', 'C', 2.3, 2.3, 2, 'tree'], ['clear', 'E', 13.7, 9, 2, 'tree'], ['mulberry', 'E', 5.3, 2, 1], ['mulberry', 'E', 17.1, 2.2, 0.9], ['thicket', 'E', 21.8, 1.2, 0.7], ['bush', 'M', 1.2, 3.5, 1], ['bush', 'C', 1, 2.2, 1.1]],
  boards: [
    ...range(4).flatMap((k) => [...W.map((u, n) => ['W', u, u + 4.05, Y(k) + 1.1, Y(k) + 2.62, 0.05, (n * 2 + k) % 3 ? 'blue' : 'pale', (n * 3 + k) % 7 ? 0 : 0.2]), ...E.map((u, n) => ['E', u, u + 4.55, Y(k) + 1.1, Y(k) + 2.62, 0.05, n < 2 && k ? 'pale' : 'blue', (n * 3 + k) % 6 ? 0 : 0.2]), ['F', 0.5, 4.75, Y(k) + 1.1, Y(k) + 2.62, 0.05, k % 2 ? 'blue' : 'pale'], ['T', 0.4, 3.5, Y(k) + 1.1, Y(k) + 2.62, 0.05, 'blue'], ['M', 0.4, 4.4, Y(k) + 1.1, Y(k) + 2.62, 0.05, 'blue'], ['C', 0.25, 2.3, Y(k) + 1.1, Y(k) + 2.62, 0.05, 'blue']]),
    ['F', 0.05, 5.15, Y(4) - 0.35, Y(4) + 0.75, 0.42, 'forum', 0.3], ['F', 0.05, 5.15, Y(2) - 0.25, Y(2) + 1, 0.41, 'euclid'], ['F', 0.4, 4.9, Y(3) - 0.25, Y(3) + 0.8, 0.41, 'physio', 0.3], ['W', 9, 25, Y(2) - 0.2, Y(2) + 0.95, 0.41, 'long'], ['M', 1.3, 3.9, Y(2) - 0.2, Y(2) + 0.95, 0.41, 'kek'], ['E', 23.4, 26.9, Y(1) - 0.25, Y(1) + 0.6, 0.41, 'small', 0.3],
    ['W', 8.2, 13.3, 0, 3, 0.05, 'blueroller'], ['W', 9.8, 12, 3.4, 5.2, 0.14, 'violet'], ['W', 13.8, 18.4, 3.3, 4.6, 0.37, 'paul', 0.3], ['W', 18.7, 24.2, 3.1, 5.5, 0.14, 'tyres', 0.3], ['W', 18.9, 24, 0, 2.95, 0.05, 'green'], ['W', 24.5, 33.4, 3.02, 3.58, 0.32, 'michelin', 0.4], ['W', 24.5, 28.7, 3.65, 5.4, 0.14, 'rubber', 0.3], ['W', 29, 33.2, 3.75, 5.3, 0.05, 'blue'], ['W', 24.6, 28.8, 0, 2.9, 0.05, 'green'], ['W', 29.2, 33.2, 0, 2.9, 0.05, 'navy'],
    ['F', 0.3, 4.9, 0.1, 2.9, 0.05, 'closed'], ['L', 1.4, 3.6, 2.6, 3.8, 0.05, 'redsign'], ['A', 0.6, 3.6, 0, 2.8, 0.05, 'grid'], ['A', 4.4, 9, 0, 2.75, 0.05, 'grid'], ['A', 5.6, 8, 2.9, 4.3, 0.33, 'floors', 0.3], ['A', 9.8, 14.9, 2.85, 3.3, 0.32, 'orange', 0.3],
  ],
  pictures: {
    blue: [140, 54, glazed('#6f7fae', '#4d5a86')], pale: [140, 54, glazed('#a9cfd6', '#8fb7c4')], forum: [330, 72, (g, w, h) => { ground(g, w, h, '#dad9d2'), says(g, 'F', w * 0.08, h * 0.52, 40, 'plain', 42, '#27336e'), says(g, 'FORUM TRAINING', w * 0.58, h * 0.56, w * 0.78, 'plain', 38, '#27336e'); }],
    euclid: [330, 81, euclid(false)], long: [700, 50, euclid(true)], physio: [290, 68, (g, w, h) => { ground(g, w, h, '#e9ecea'), box(g, '#2f9fb8', 0, h * 0.62, w, h * 0.38), says(g, 'ΦΥΣΙΚΟΘΕΡΑΠΕΙΑ', w * 0.52, h * 0.33, w * 0.9, 'plain', 31, '#274a86'); }],
    kek: [190, 84, (g, w, h) => { ground(g, w, h, '#ab9b80'), says(g, 'Κ. Ε. Κ.', w / 2 + 2, h * 0.54 + 2, w * 0.92, 'plain', h * 0.7, '#5c5030'), says(g, 'Κ. Ε. Κ.', w / 2, h * 0.54, w * 0.92, 'plain', h * 0.7, '#e6d62c'); }],
    small: [190, 46, (g, w, h) => { ground(g, w, h, '#d9e4d4'), oval(g, '#2a3a8c', 24, h / 2, 17), says(g, 'ΕΥΚΛΕΙΔΗΣ', w * 0.52, h * 0.38, w * 0.55, 'plain', 21, '#2a8a94'), box(g, '#2a8a94', w * 0.28, h * 0.7, w * 0.45, 4), box(g, '#e2cf3a', w * 0.83, 0, w * 0.17, h); }],
    blueroller: [220, 130, roller('#4a7fae', '#365f86', [0.06, 0.4, 0.86, 0.24, '#8a5a5e', 8])], violet: [90, 74, plate(90, 74, '#6d5f80', [])[2]], paul: [230, 65, (g, w, h) => { ground(g, w, h, '#3b3a3c'), box(g, '#d2b56a', w / 2 - 9, 5, 18, 13), box(g, '#d2b56a', w / 2 - 15, 17, 30, 3), oval(g, '#d2b56a', w / 2, 27, 7, 8), says(g, 'Sir Paul', w / 2, h * 0.76, w * 0.6, 'lady', 23, '#d2b56a'); }],
    tyres: [290, 126, (g, w, h) => { ground(g, w, h, '#e6e7e6'), (g.strokeStyle = '#8fa8bf'), (g.lineWidth = 9), g.beginPath(), g.arc(w * 0.2, h * 0.42, 34, 0, 7), g.stroke(), (g.lineWidth = 3); for (let k = 0; k < 8; k++) g.beginPath(), g.moveTo(w * 0.2, h * 0.42), g.lineTo(w * 0.2 + 32 * Math.cos(k * 0.785), h * 0.42 + 32 * Math.sin(k * 0.785)), g.stroke(); (g.fillStyle = '#c8452f'), g.beginPath(), g.moveTo(w * 0.52, 20), g.lineTo(w * 0.62, 8), g.lineTo(w * 0.72, 20), g.lineTo(w * 0.62, 31), g.fill(), g.beginPath(), g.moveTo(w * 0.73, 20), g.lineTo(w * 0.83, 8), g.lineTo(w * 0.93, 20), g.lineTo(w * 0.83, 31), g.fill(); says(g, 'Kleber', w * 0.66, h * 0.45, w * 0.55, 'fat', 44, '#25508f'), says(g, 'ΕΛΑΣΤΙΚΑ', w * 0.6, h * 0.76, w * 0.6, 'plain', 27, '#2f7fb5'), box(g, '#25508f', w * 0.1, h * 0.92, w * 0.8, 5); }],
    michelin: [440, 28, (g, w, h) => { ground(g, w, h, '#dcdcd6'), box(g, '#2b4f8f', w * 0.1, 0, w * 0.34, h), says(g, 'MICHELIN', w * 0.27, h * 0.54, w * 0.3, 'fat', 24, '#f2f1ea'), box(g, '#8d8d88', w * 0.5, h * 0.4, w * 0.42, 6); }], rubber: [180, 75, (g, w, h) => { ground(g, w, h, '#a89ca2'), says(g, 'ΕΛΑΣΤΙΚΑ', w * 0.4, h * 0.26, w * 0.66, 'plain', 25, '#efeee9'), box(g, '#e9e8e3', w * 0.25, h * 0.52, w * 0.5, h * 0.3), oval(g, '#efeee9', w * 0.86, h * 0.35, 14, 10); }],
    green: [170, 110, grating('#5d8a72', '#7fae95')], navy: [150, 110, grating('#2f4f86', '#4a6ea8')], grid: [140, 110, grating('#4a453f', '#7d7a74', 7)], closed: [200, 120, (g, w, h) => { ground(g, w, h, '#77736a'); for (let k = 1; k < 4; k++) box(g, '#5c584f', (w * k) / 4, 0, 3, h); box(g, '#2f2d2a', w * 0.45, h * 0.72, w * 0.3, h * 0.28); }],
    redsign: [100, 56, (g, w, h) => { ground(g, w, h, '#d9d4cc'), oval(g, '#c8322c', w / 2, h * 0.36, w * 0.36, h * 0.2), box(g, '#c8322c', w * 0.1, h * 0.68, w * 0.8, 6); }], floors: [170, 100, (g, w, h) => { ground(g, w, h, '#5d5751'), (g.fillStyle = '#c8322c'), g.beginPath(), g.moveTo(6, h * 0.46), g.lineTo(w / 2, 4), g.lineTo(w - 6, h * 0.46), g.lineTo(w - 6, h - 4), g.lineTo(6, h - 4), g.fill(), says(g, 'ΠΑΡΚΕΤΑ', w / 2, h * 0.68, w * 0.84, 'plain', 27, '#f4efe9'); }], orange: [280, 26, (g, w, h) => { ground(g, w, h, '#cfcabd'), scrawl(g, 14, 5, 90, 15, '#d2602c', 5, 6), oval(g, '#d2602c', w * 0.6, h / 2, 28, 10); }],
  },
  glows: [['W', 16, 1.8, 3.6, 2.4, 1.9, 1.3], ['E', 14, -2, 4, 1.6, 1.6, 1.4]],
};

// ---- the flats with the arcade
const F1 = 4.8, FF = 3.05, SLATE = 0x8b8a88, SKY = 0x8a99ae, SOOT = 0x6d655f, STRIPE = 0xc9c5bb;
const bakery = (g, w, h) => { ground(g, w, h, '#8a99ae'), says(g, 'ΨΩΜΙ - ΓΛΥΚΑ - ΣΦΟΛΙΑΤΑ - ΚΑΦΕ', w * 0.5, h * 0.8, w * 0.92, 'didot', h * 0.26, '#eef0f2'), (g.strokeStyle = '#5b4a4a'), (g.lineWidth = 3), g.beginPath(), g.moveTo(w / 2 - 30, h * 0.36), g.lineTo(w / 2, h * 0.08), g.lineTo(w / 2 + 30, h * 0.36), g.lineTo(w / 2, h * 0.64), g.closePath(), g.stroke(), box(g, '#5b4a4a', w / 2 - 17, h * 0.32, 34, 4); };
const menu = (g, w, h) => { ground(g, w, h, '#1d1a1c'), says(g, 'ΑΝΟΙΧΤΟ', w / 2, h * 0.09, w * 0.9, 'plain', 16, '#d2433c'), says(g, 'OPEN', w / 2, h * 0.21, w * 0.8, 'plain', 18, '#f0eee9'), says(g, '24 HOURS', w / 2, h * 0.33, w * 0.9, 'plain', 16, '#f0eee9'); const r = dice(3); for (let y = 0.45; y < 0.95; y += 0.09) box(g, '#c9b9a4', w * (0.2 + 0.1 * r()), h * y, w * (0.4 + 0.15 * r()), 4); };
const arcade = {
  name: 'parasiou-domokou arcade', at: AT, seed: 28056, levels: 6, gf: F1, fh: FF, back: 0, first: 1, paint: 0xa9a196, slab: [0.35, 0xcfcac0], worn: 0.35,
  flats: { rail: 'bars', iron: 0xe0ddd4, cloth: 0xc08f4e, stripes: false },
  ring: [[41.6, 39.9, 2], [37.9, 39.5, 2], [37.5, 33.5, 2], [32.6, 34.3, 0], [32.2, 32, 0], [20.3, 34, 1], [16.1, 12.1, 1], [22.3, 11.8, 1], [22.6, 8.1, 1], [42.6, 10, 0]],
  frames: { W: { wall: 5 }, N: { wall: 6 }, J: { wall: 7 }, P: { wall: 8 }, A: { wall: 5, from: [0, -4.5], to: [22.3, -4.5] }, end: { wall: 5, from: [22.2, -4.5], to: [22.2, 0] } },
  storeys: { 5: [[11, 'flats', { deep: 1.6 }], [22.3, 'flats', { deep: 1.6 }]], 6: [[6.21, 'blind', { tint: SLATE }]], 7: [[3.71, 'blind', { tint: SLATE }]], 8: [[0.4, 'blind'], [15.6, 'flats', { deep: 1.4, cloth: 0xa88c68 }], [16.8, 'blind'], [19.9, 'flats', { deep: 1.2, cloth: false }], [20.09, 'blind']] },
  plain: [['A', 0, null, -0.8, F1, 0, 0x6b635b], ['end', 0, null, -0.8, F1, 0, 0x6b635b], ['W', 0, null, 4.3, F1, 0, SOOT], ['N', 0, 1.75, -0.8, F1, 0, 0x7d6253], ['N', 1.75, null, 4.3, F1, 0, SOOT], ['J', 0, null, -0.8, F1, 0, 0x7d6253], ['P', 0, 15.2, -0.8, F1, 0, 0x5f5953], ['P', 15.2, null, -0.8, F1, 0, 0x7d6253]],
  panes: [['A', 0.4, 3.2, 0.05, 2.7, 0.05, BIG, BAKERY], ['A', 3.6, 6.3, 0.05, 2.7, 0.05, BIG, CAFE], ['J', 0.4, 3.4, 0.2, 2.8, 0.05, BIG, BAKERY], ['P', 16.3, 19.5, 0.4, 2.8, 0.05, BIG, BAKERY], ['A', 18.6, 21.6, 0.1, 2.8, 0.05, BIG, OFFICE], ['P', 0.6, 2.2, 0, 2.7, 0.05, DOOR]],
  boxes: [
    ['A', 0, 6.6, 2.75, 4, 0, 0.25, SKY], ['J', 0, 3.71, 2.9, 4.2, 0, 0.2, SKY], ['P', 15.3, 20.2, 2.9, 4.2, 0, 0.22, SKY], ['N', 0, 1.75, 2.9, 4.2, 0, 0.2, SKY],
    // the pillars, painted to the height of a man's reach
    ...[[0, 0.7], [4, 4.75], [8.7, 9.7], [14.3, 15.4], [18.4, 19.5]].flatMap(([a, z]) => [['W', a, z, -0.8, 2.95, -0.95, -0.05, 0xa9b5c4], ['W', a + 0.02, z - 0.02, 2.95, 4.4, -0.93, -0.07, SOOT]]),
    ...range(6).flatMap((k) => [['N', 0, 6.21, F1 + k * FF - 0.1, F1 + k * FF + 0.16, 0, 0.05, STRIPE], ['J', 0, 3.71, F1 + k * FF - 0.1, F1 + k * FF + 0.16, 0, 0.05, STRIPE]]),
    ['A', 14.6, 15.4, 2, 2.6, 0, 0.35, 0xd6d4cd], ['A', 14.6, 15.4, 2.75, 3.4, 0, 0.35, 0xd6d4cd], ['P', 14.4, 15.2, 2.1, 2.75, 0, 0.35, 0xd6d4cd], ['P', 7.3, 11, 3, 4.1, 0, 0.2, 0xd9d7d0],
  ],
  floors: [['W', [[0, 0], [22.3, 0], [22.3, -4.5], [0, -4.5]], 4.32, false, 0x57504a]],
  boards: [
    ['A', 0.1, 6.5, 2.78, 3.97, 0.27, 'bakery', 0.4], ['J', 0.05, 3.66, 3, 4, 0.22, 'corner', 0.4], ['P', 15.4, 20, 2.95, 4.15, 0.24, 'corner', 0.4], ['A', 6.8, 11, 0.05, 4, 0.05, 'corfu', 0.2], ['A', 11.4, 14.4, 0, 4, 0.05, 'gate'], ['A', 15.5, 18.2, 0, 2.7, 0.05, 'white'], ['A', 15.7, 18, 2.2, 2.6, 0.12, 'diodes', 0.9], ['A', 15.5, 18.2, 2.85, 3.5, 0.08, 'faint'],
    ['W', 0.03, 0.67, 1, 2.8, -0.02, 'menu', 0.2], ['W', 4.05, 4.7, 0.9, 2.7, -0.02, 'menu', 0.2], ['W', 14.5, 15.2, 1.1, 1.6, -0.03, 'tag'], ['P', 7.35, 10.95, 3.03, 4.07, 0.22, 'back', 0.3], ['P', 7.4, 8.4, 0, 2.8, 0.05, 'white'], ['P', 8.5, 10.9, 0, 2.6, 0.05, 'roller'], ['P', 11.2, 13.9, 0, 2.9, 0.05, 'dark'], ['P', 2.7, 6.9, 0, 2.9, 0.05, 'rust'],
  ],
  pictures: {
    bakery: [520, 97, bakery], corner: [330, 90, bakery], menu: [70, 194, menu], corfu: [300, 280, (g, w, h) => { film(3, '#2c2c2e')(g, w, h), box(g, '#1b1a1c', 0, 0, w, h * 0.42), says(g, 'CORFU', w * 0.5, h * 0.2, w * 0.66, 'didot', 46, '#d9d4c6'), says(g, 'απο το 1970', w * 0.66, h * 0.34, w * 0.4, 'didot', 19, '#d9d4c6'); }],
    gate: [150, 200, (g, w, h) => { ground(g, w, h, '#3b4148'), (g.strokeStyle = '#3f63a0'), (g.lineWidth = 4), g.strokeRect(2, 2, w - 4, h - 4); for (let x = 0; x < w; x += w / 6) box(g, '#46618e', x, h * 0.4, 3, h * 0.6); for (const y of [0.4, 0.7]) box(g, '#46618e', 0, h * y, w, 4); }], white: [130, 130, grating('#4c5450', '#d9d8d2', 8)], diodes: [140, 24, (g, w, h) => { ground(g, w, h, '#101010'); for (let x = 5; x < w - 6; x += 7) box(g, '#e8352c', x, 4, 4, 6), box(g, x > 18 && x < w - 24 ? '#3ad95f' : '#101010', x, 14, 4, 6); }], faint: [150, 36, (g, w, h) => { ground(g, w, h, '#cfccc4'), box(g, '#a8443c', w * 0.1, h * 0.25, w * 0.8, 6), box(g, '#6d6a66', w * 0.16, h * 0.62, w * 0.68, 4); }],
    tag: [50, 36, (g, w, h) => { ground(g, w, h, '#a9b5c4'), scrawl(g, 5, 6, w - 12, h - 12, '#26262a', 9, 3); }], back: [330, 95, (g, w, h) => { ground(g, w, h, '#dcdad3'), says(g, 'ΕΠΙΣΤΡΟΦΗ', w / 2, h * 0.36, w * 0.9, 'fat', 50, '#1f1f22'), says(g, 'internet cafe - video games', w / 2, h * 0.78, w * 0.88, 'soft', 22, '#3a3a3e'); }], roller: [160, 170, roller('#a9a69e', '#84817a', [0.1, 0.3, 0.75, 0.3, '#2a2a2e', 13])], dark: [150, 160, film(2, '#3a3a3e')], rust: [170, 118, roller('#6d5a50', '#4f4038')],
  },
  cloths: range(5).flatMap((k) => { const y = F1 + FF * (k + 1) - 0.36, c = [0x7a6656, 0x8a7560, 0xb58a45, 0x8d6f55, 0xc79a45][k]; return [['W', 0.6, 10.4, y, 2.3, 1.35 - 0.15 * (k % 3), c], ['W', 11.4, k % 2 ? 21.6 : 17.5, y, 2.3, 1.05 + 0.15 * (k % 3), c], ['P', k % 2 ? 1 : 6, 15, y, 1.7, 0.9, [0xb07a4a, 0xa8835c][k % 2]]]; }),
  // the white umbrella of the bakery
  rounds: [['N', 2.8, 1.2, 1.3, 2.25, 2.4, 0xe6e4dc], ['N', 2.8, 1.2, 0.7, 2.4, 2.6, 0xdedcd4], ['N', 2.8, 1.2, 0.04, 0, 2.3, 0xcfccc4]],
  street: [['clear', 'W', 7.8, 1.5, 1.5, 'tree'], ['clear', 'W', 7.8, 11.2, 2, 'tree'], ['clear', 'N', 1.3, 6.6, 1.5, 'tree'], ['clear', 'N', 8.9, 6.4, 1.5, 'tree'], ['clear', 'P', 7.5, 10.3, 1.5, 'tree'], ['clear', 'P', 15, 10, 1.5, 'tree'], ['clear', 'P', 22.2, 2.6, 1.5, 'tree'], ['planter', 'N', 0.9, 0.9], ['mulberry', 'P', 0.8, 1.8, 1.1], ['mulberry', 'P', 7.5, 1.8, 1.2], ['mulberry', 'P', 11.3, 1.8, 1.1]],
  glows: [['W', 2, -2, 3.6, 2.6, 2.2, 1.6], ['P', 18, 1.3, 3, 2.6, 2.2, 1.6]],
};

// ---- the low shop under tiles, with the man of the tyres at its side
const L1 = 4.7, SANDY = 0xcdbf9f, LEMON = 0xd8cf1c;
/** Its boards: the middle word is always set aslant over the other two. */
const ideas = (back, ink, tall) => (g, w, h) => {
  ground(g, w, h, back);
  if (tall) says(g, 'ΝΕΕΣ', w * 0.45, h * 0.18, w * 0.7, 'didot', w * 0.27, ink), says(g, 'ΛΥΣΕΙΣ', w * 0.52, h * 0.66, w * 0.84, 'didot', w * 0.25, ink), box(g, ink, w * 0.2, h * 0.84, w * 0.6, 4);
  else says(g, 'ΝΕΕΣ', w * 0.17, h * 0.52, w * 0.26, 'didot', h * 0.66, ink), says(g, 'ΛΥΣΕΙΣ', w * 0.79, h * 0.52, w * 0.36, 'didot', h * 0.66, ink);
  g.save(), g.translate(w * 0.5, h * (tall ? 0.42 : 0.5)), g.rotate(tall ? -0.25 : -0.12), says(g, 'έπιπλο', 0, 0, w * (tall ? 0.8 : 0.26), 'brush', tall ? w * 0.3 : h * 0.6, tall ? '#d98a2c' : '#f0e2b8'), g.restore();
};
const winged = (g, w, h) => {
  ground(g, w, h, '#245a86'), says(g, 'GOOD', w * 0.33, h * 0.52, w * 0.5, 'fat', h * 0.62, '#e8e6dc'), says(g, 'YEAR', w * 0.83, h * 0.52, w * 0.3, 'fat', h * 0.62, '#e8e6dc');
  // the winged foot between the two words
  (g.fillStyle = '#e8e6dc'), g.beginPath(), g.moveTo(w * 0.6, h * 0.12), g.lineTo(w * 0.67, h * 0.1), g.lineTo(w * 0.645, h * 0.55), g.lineTo(w * 0.69, h * 0.8), g.lineTo(w * 0.61, h * 0.74), g.closePath(), g.fill(); for (let k = 0; k < 3; k++) g.beginPath(), g.moveTo(w * 0.61, h * (0.3 + 0.1 * k)), g.lineTo(w * 0.545, h * (0.2 + 0.13 * k)), g.lineTo(w * 0.61, h * (0.42 + 0.1 * k)), g.fill();
};
const corner = {
  name: 'parasiou-domokou low', at: AT, seed: 2249, style: 1, levels: 1, gf: L1, fh: 3, back: 0, first: 9, paint: SANDY, worn: 0.35,
  ring: [[24.1, -15, 0], [23.5, -3.2, 1], [14.9, -3.7, 1], [13.3, -5.4, 1], [13.9, -15.5, 0]],
  frames: { S: { wall: 1 }, C: { wall: 2 }, W: { wall: 3 } }, storeys: { 1: [[8.61, 'blind']], 2: [[2.33, 'blind']], 3: [[10.12, 'blind']] },
  plain: [['S', 0, null, -0.8, L1, 0, SANDY], ['C', 0, null, -0.8, L1, 0, SANDY], ['W', 0, null, -0.8, L1, 0, SANDY]],
  panes: [],
  boxes: [
    ['W', 0, 0.95, -0.8, 4.6, 0, 0.2, LEMON], ['W', 3.1, 4.15, -0.8, 3, 0, 0.2, LEMON], ['W', 0.95, 3.1, 2.4, 2.75, 0, 0.2, LEMON], ['W', 0, 4.15, 4.45, 4.65, 0, 0.75, LEMON], ['W', 0.05, 4.15, 3.3, 4.4, 0.05, 0.28, 0x245a86], ['W', 0.05, 5.6, 2.72, 3.28, 0.05, 0.28, 0x5b3a2c], ['W', 1.2, 3, 4.7, 5.35, 0.2, 0.5, 0xdcdbd4], ['W', 4.25, 5.9, -0.8, 0.95, 0, 0.12, 0x2c4d72],
    ['W', 5.7, 9.4, 2.75, 3.3, 0, 0.12, 0xc0793c], ['S', 0.6, 3.6, 3.3, 4.1, 0.1, 0.25, 0x2b3f96], ['C', 0.3, 2, -0.8, 0.6, 0, 0.08, 0xbfb294],
  ],
  sweeps: [{ path: [['W', 0], ['W'], ['C'], ['S', null]], col: 0xd9c98f, profile: [[0, 4.15], [0.12, 4.2], [0.12, 4.36], [0.28, 4.44], [0.28, 4.6], [0, 4.62]] }, { path: [['W', 0], ['W'], ['C'], ['S', null]], col: 0x6d4336, profile: [[0, 4.63], [0.5, 4.66], [0.5, 4.8], [0, 4.98]] }],
  cloths: [['W', 4.2, 10, 4.1, 1.7, 0.75, 0xd6bf9c], ['C', 0.1, 2.2, 4.1, 1.2, 0.3, 0xd6bf9c], ['S', 1.7, 4.1, 3.2, 0.7, 0.18, 0x8a3b33]],
  rounds: [...[4.7, 5.25, 5.8].map((u) => ['W', u, 0.42, 0.29, 0, 0.21, 0x1f1f20]), ['C', 2.15, 1, 0.05, 0, 2.6, 0x8f918e], ['S', 0.05, 1, 0.05, 0, 2, 0x8f918e]],
  boards: [
    ['W', 0.1, 4.12, 3.32, 4.38, 0.3, 'goodyear', 0.4], ['W', 0.1, 5.55, 2.75, 3.26, 0.3, 'vulcan', 0.3], ['W', 1.22, 2.98, 4.73, 5.33, 0.52, 'rims', 0.2], ['W', 1, 3.05, 0, 2.4, 0.05, 'garage', 0.1], ['W', 4.25, 5.6, 0.95, 2.7, 0.05, 'curtain'], ['W', 6.7, 8.5, 0.25, 2.75, 0.05, 'glass', 0.1], ['W', 5.72, 9.38, 2.78, 3.28, 0.14, 'ideas', 0.3],
    ['C', 0.35, 1.95, 0.65, 3.2, 0.05, 'glass', 0.1], ['S', 0.65, 3.55, 3.33, 4.07, 0.27, 'blue', 0.3], ['S', 1.95, 3.8, 0, 3.05, 0.05, 'open'], ['S', 5.6, 7.3, 0.1, 3, 0.05, 'orange'], ['C', 1.7, 2.6, 1.9, 3.4, 1.07, 'tall', 0.2],
  ],
  pictures: {
    goodyear: [420, 111, winged], vulcan: [440, 42, (g, w, h) => { ground(g, w, h, '#5b3a2c'), says(g, 'ΒΟΥΛΚΑΝΙΖΑΤΕΡ', w * 0.27, h * 0.54, w * 0.46, 'plain', 33, '#eceae0'), scrawl(g, w * 0.56, 11, w * 0.38, 20, '#eceae0', 41, 4); }], rims: plate(170, 58, '#dcdbd4', [['ΕΛΑΣΤΙΚΑ', 0.28, 'plain', 25, '#2c3037'], ['ΖΑΝΤΕΣ', 0.74, 'plain', 25, '#2c3037']]),
    garage: [160, 188, (g, w, h) => { ground(g, w, h, '#161412'), box(g, '#7a2f26', 0, 0, w, 7); for (let k = 0; k < 4; k++) (g.strokeStyle = '#37342f'), (g.lineWidth = 9), g.beginPath(), g.ellipse(w * (0.2 + 0.2 * k), h * 0.78, 14, 20, 0, 0, 7), g.stroke(); box(g, '#4b4a48', w * 0.62, h * 0.3, w * 0.25, h * 0.2); }], curtain: [110, 142, (g, w, h) => { ground(g, w, h, '#d6d8d6'), box(g, '#efefec', w / 2 - 3, 0, 6, h); for (let x = 8; x < w; x += 15) box(g, 'rgba(120,130,135,.25)', x, 0, 5, h); box(g, '#6b6f72', 0, h * 0.86, w, h * 0.14); }],
    glass: [130, 190, (g, w, h) => { film(1, '#5a6b6e')(g, w, h), box(g, '#d9d6cb', 0, h * 0.27, w, 6), box(g, '#d9d6cb', w / 2 - 3, 0, 6, h * 0.27), box(g, 'rgba(80,190,200,.55)', w * 0.12, h * 0.42, w * 0.76, h * 0.12), box(g, '#cdd0cb', 0, h * 0.8, w, h * 0.05); }], ideas: [360, 49, ideas('#b86f35', '#8a2f24', false)], blue: [300, 77, ideas('#2b3f96', '#dcd3bd', false)], tall: [96, 160, ideas('#d8c59d', '#7a3a2c', true)],
    open: [150, 247, (g, w, h) => { ground(g, w, h, '#121110'), box(g, '#b9b6aa', 0, 0, w, h * 0.3), box(g, '#b9b6aa', 0, 0, 7, h), box(g, '#b9b6aa', w - 7, 0, 7, h), box(g, '#2e2f30', 6, 6, w / 2 - 9, h * 0.26), box(g, '#2e2f30', w / 2 + 3, 6, w / 2 - 9, h * 0.26), box(g, '#6b4a30', w * 0.1, h * 0.62, w * 0.3, h * 0.36), box(g, '#a8824f', w * 0.55, h * 0.55, w * 0.32, h * 0.1), box(g, '#ffe7b8', w * 0.3, h * 0.36, w * 0.4, 4); }], orange: [130, 222, (g, w, h) => { ground(g, w, h, '#131416'), box(g, '#b9b6aa', 0, 0, 6, h), box(g, '#b9b6aa', w - 6, 0, 6, h), box(g, '#b9b6aa', 0, 0, w, 6), box(g, '#8d8b82', 0, h * 0.3, w, 7), box(g, '#2f6f9a', w * 0.08, h * 0.36, w * 0.84, h * 0.1), box(g, '#d9743a', w * 0.1, h * 0.38, w * 0.8, 3), box(g, '#c9662c', w * 0.56, h * 0.62, w * 0.38, h * 0.36), box(g, '#3f3024', w * 0.06, h * 0.68, w * 0.44, h * 0.3); }],
  },
  street: [['clear', 'S', -1.1, 1.4, 1.5, 'tree'], ['clear', 'S', -1.2, 9.6, 1.5, 'tree'], ['clear', 'S', 6.3, 8.6, 1.5, 'tree'], ['clear', 'W', 6.3, 17.5, 5, 'tree'], ['clear', 'W', -3.8, 4.2, 1.5, 'tree'], ['clear', 'W', -0.4, 9.6, 1.5, 'tree'], ['clear', 'W', 5.7, 4.3, 1.5, 'tree'], ['clear', 'W', 7.5, 6.6, 1.5, 'tree'], ['mulberry', 'S', 4.1, 1.8, 1.1], ['mulberry', 'S', 7.7, 1.6, 1.1]],
  glows: [['S', 2.9, 1.2, 2.4, 1.6, 1.4, 1], ['W', 2, 1.4, 2.4, 1.3, 1.2, 1]],
};
const low = {
  name: 'parasiou-domokou beside', at: AT, seed: 2247, levels: 1, gf: 3.7, fh: 3, back: 0, first: 9, paint: 0xc4b595, worn: 0.6,
  ring: [[24.1, -15, 0], [35.9, -14.3, 0], [35.3, -2.6, 1], [23.5, -3.2, 0]], frames: { S: { wall: 2 } }, storeys: { 2: [[11.81, 'blind']] },
  plain: [['S', 0, 7.2, -0.8, 3.7, 0, 0xcbbd9c], ['S', 7.2, null, -0.8, 3.7, 0, 0xb8ab94]], panes: [['S', 4.6, 6.2, 0, 2.3, 0.05, DOOR]],
  boxes: [['S', 7.4, 11.6, 2.6, 3.5, 0, 0.5, 0xb9b1a2], ['S', 7.3, 11.75, 3.5, 3.75, 0, 0.7, 0x7a4336], ['S', 7.2, 7.6, -0.6, 2.6, 0, 0.12, 0xe0dcd2]], cloths: [['S', 0, 7, 2.95, 0.8, 0.35, 0x9c4038]],
  boards: [['S', 0.8, 2.6, 0.9, 2.3, 0.05, 'window'], ['S', 2.8, 4.3, 1, 2, 0.03, 'tag'], ['S', 7.8, 11.4, 0, 2.55, 0.05, 'mesh', 0.1], ['S', 7.5, 11.5, 2.7, 3.4, 0.52, 'ideas', 0.2]],
  pictures: { window: [120, 94, film(2, '#8a9090')], tag: [90, 60, (g, w, h) => { ground(g, w, h, '#a89c82'), scrawl(g, 8, 8, w - 18, h - 18, '#33302e', 20, 3); }], mesh: [170, 120, (g, w, h) => { ground(g, w, h, '#2c2a2a'), (g.strokeStyle = '#8f8c86'), (g.lineWidth = 1.5), g.beginPath(); for (let x = -h; x < w; x += 10) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h); g.stroke(); }], ideas: [260, 46, ideas('#c4bcae', '#a03a32', false)] },
};

// ---- the old house with the glazier and the man of the motorcycles
const H1 = 4.7, HF = 4.1, ROSY = 0xbfa78e, CREAM = 0xcdbfa4, PALEBLUE = 0xa3b3b0;
const old = {
  name: 'parasiou-domokou old', at: AT, seed: 2251, levels: 3, gf: H1, fh: HF, back: 0, first: 9, paint: ROSY, worn: 0.85,
  ring: [[28.2, -31.4, 2], [27.2, -17.6, 2], [20.7, -18, 2], [20.5, -15.1, 0], [13.9, -15.5, 1], [15, -32.3, 0]],
  frames: { W: { wall: 4 }, S: { wall: 3 } }, storeys: { 4: [[3.2, 'blind'], [12.9, 'blind', { tint: CREAM }], [16.84, 'blind']], 3: [[6.61, 'blind', { tint: 0xa3845f }]] },
  plain: [['W', 0, 4.4, -0.8, H1, 0, 0x8d8a82, 0.9], ['W', 4.4, 12.4, -0.8, H1, 0, PALEBLUE, 0.9], ['W', 12.4, null, -0.8, H1, 0, 0xa9a08e, 0.9], ['S', 0, null, -0.8, H1, 0, 0xa3845f]], panes: [],
  boxes: [
    ['W', 0, 16.84, H1 - 0.15, H1 + 0.1, 0, 0.2, 0xb0a48f], ['W', 0, 16.95, 12.7, 13.05, 0, 0.25, 0xa3978a], ['W', 3.2, 12.9, 12, 12.2, 0, 0.35, 0xb5a78f],
    ['W', 2.8, 12.9, H1 + HF - 0.2, H1 + HF, 0, 1.1, 0xb3a58e], ...[[0.6, 3], [6.8, 9.6], [13.7, 16.1]].flatMap(([a, z]) => [['W', a, z, H1 + 0.1, H1 + 0.3, 0, 0.85, 0xb3a58e], ['W', a + 0.3, a + 0.5, H1 - 0.3, H1 + 0.1, 0, 0.6, 0x9d907b], ['W', z - 0.5, z - 0.3, H1 - 0.3, H1 + 0.1, 0, 0.6, 0x9d907b]]),
    ['W', 4.4, 11.8, 2.9, 3.75, 0.05, 0.3, 0xd3d6d3], ['W', 7, 7.5, -0.6, 2.9, 0, 0.12, PALEBLUE], ['W', 4.3, 4.75, -0.6, 4.4, 0, 0.12, PALEBLUE], ['W', 11.8, 12.4, -0.6, 4.4, 0, 0.14, PALEBLUE], ['W', 3.95, 4.7, 2.9, 3.75, 0.2, 0.5, 0xeceae6],
    ['W', 16.2, 16.35, 4, 12.8, 0, 0.15, 0x857a6c],
  ],
  rails: [['W', 2.85, 12.85, H1 + HF, 0.95, 1.05, 'bars', 0xb5afa3], ...[[0.6, 3], [6.8, 9.6], [13.7, 16.1]].map(([a, z]) => ['W', a + 0.05, z - 0.05, H1 + 0.3, 0.9, 0.8, 'ornate', 0x8d8a84])],
  cloths: [['W', 0.6, 4.2, 4, 0.9, 0.3, 0x5b5148]],
  street: [['clear', 'W', 8.5, 12.7, 1.5, 'tree'], ['clear', 'W', 9.8, 4.3, 1.5, 'tree'], ['clear', 'W', 13.1, 4.3, 1.5, 'tree'], ['clear', 'W', 16.4, 9.6, 1.5, 'tree'], ['mulberry', 'W', -1.2, 3.6, 0.9]],
  // tyres in piles before the last doors
  rounds: [[12.7, 1.2, 1.5], [13.4, 1.3, 1.1], [12.9, 2, 0.8], [14, 1.9, 0.65]].flatMap(([u, o, high]) => range(Math.round(high / 0.24)).map((k) => ['W', u + 0.04 * (k % 2), o, 0.36, k * 0.24, k * 0.24 + 0.21, k % 2 ? 0x242425 : 0x2f2f31])),
  boards: [
    ...[[1.3, 2.3], [7.7, 8.8], [14.4, 15.5]].map(([a, z]) => ['W', a, z, H1 + 0.3, H1 + 2.9, 0.05, 'french']), ['W', 5, 6.1, H1 + 0.9, H1 + 2.9, 0.05, 'window'], ['W', 10.6, 11.7, H1 + 0.9, H1 + 2.9, 0.05, 'window'],
    ...[[4.9, 6], [7.2, 8.2], [10.4, 11.5]].map(([a, z]) => ['W', a, z, H1 + HF, H1 + HF + 2.5, 0.05, 'french']), ['W', 1.2, 2.3, H1 + HF + 0.8, H1 + HF + 2.5, 0.05, 'window'], ['W', 13.8, 14.9, H1 + HF + 0.8, H1 + HF + 2.5, 0.05, 'window'],
    ['W', 4.45, 11.75, 2.93, 3.72, 0.32, 'glazier', 0.2], ['W', 4.8, 7, 0.1, 2.85, 0.05, 'planks'], ['W', 7.6, 9.4, 0, 2.85, 0.05, 'panes', 0.1], ['W', 9.6, 11.7, 0, 2.85, 0.05, 'gloom'], ['W', 1, 3.6, 0, 3, 0.05, 'moto', 0.1], ['W', 0.9, 3.7, 3, 3.65, 0.05, 'japan', 0.1], ['W', 3.65, 4.2, 0.4, 3.9, 0.14, 'honda', 0.1], ['W', 3.97, 4.68, 2.93, 3.72, 0.52, 'wing', 0.2], ['W', 13, 15.9, 0, 4.2, 0.05, 'boarded'], ['S', 0.2, 6.5, H1, 12.6, 0.05, 'bricks'],
  ],
  pictures: {
    french: [84, 200, (g, w, h) => { ground(g, w, h, '#2a2826'), (g.strokeStyle = '#a59c8d'), (g.lineWidth = 7), g.strokeRect(3, 3, w - 6, h - 6), box(g, '#a59c8d', w / 2 - 3, h * 0.2, 6, h * 0.8), box(g, '#a59c8d', 0, h * 0.2, w, 5), box(g, '#7d776c', w * 0.62, h * 0.22, w * 0.28, h * 0.76); for (let y = h * 0.25; y < h * 0.95; y += 6) box(g, '#5a554c', w * 0.65, y, w * 0.22, 2); }],
    window: [84, 140, (g, w, h) => { ground(g, w, h, '#34383c'), (g.strokeStyle = '#a59c8d'), (g.lineWidth = 7), g.strokeRect(3, 3, w - 6, h - 6), box(g, '#a59c8d', w / 2 - 3, 0, 6, h), box(g, '#a59c8d', 0, h * 0.3, w, 5), box(g, '#5d6f86', 8, h * 0.36, w * 0.36, h * 0.5); }],
    glazier: [560, 60, (g, w, h) => { ground(g, w, h, '#d3d6d3'), says(g, 'ΤΖΑΜΙΑ-ΚΡΥΣΤΑΛΛΑ-ΚΑΘΡΕΠΤΕΣ', w / 2, h * 0.3, w * 0.95, 'plain', 33, '#b5362c'), says(g, 'ΕΓΧΩΡΙΑ - ΕΥΡΩΠΑΪΚΑ', w * 0.46, h * 0.7, w * 0.6, 'plain', 18, '#3f6fa3'), box(g, '#4a4a4c', w * 0.12, h * 0.9, w * 0.5, 3); }],
    planks: [140, 175, (g, w, h) => { ground(g, w, h, '#2a2421'); const r = dice(7); for (let y = 6; y < h * 0.85; y += 23) box(g, ['#6d4632', '#8a5c40', '#5a4034'][Math.floor(3 * r())], 0, y, w, 13 + 6 * r()); box(g, '#cfcbc0', w * 0.15, h * 0.88, w * 0.7, h * 0.08); }], panes: [120, 190, (g, w, h) => { film(2, '#6d7672')(g, w, h), box(g, '#c9a84a', w * 0.08, h * 0.72, w * 0.3, h * 0.2); }], gloom: [120, 163, (g, w, h) => { ground(g, w, h, '#262322'), scrawl(g, 12, h * 0.4, w - 30, h * 0.3, '#a8a49a', 28, 4); }],
    moto: [150, 173, (g, w, h) => { grating('#4a5a78', '#d6d5ce', 11)(g, w, h); const r = dice(18); for (let k = 0; k < 22; k++) oval(g, ['#e3c43a', '#c23a33', '#e8e6df', '#3f6fa3'][k % 4], w * r(), h * r(), 8, 5); }], japan: [190, 44, (g, w, h) => { ground(g, w, h, '#a89b8c'), says(g, 'JAPAN CENTER', w / 2, h * 0.32, w * 0.86, 'slab', 21, '#a8342c'), box(g, '#a8342c', w * 0.12, h * 0.72, w * 0.76, 5); }],
    honda: [46, 292, (g, w, h) => { ground(g, w, h, '#d9d6cd'); [...'HONDA'].forEach((c, k) => says(g, c, w / 2, h * (0.07 + k * 0.105), w * 0.8, 'plain', 28, '#a8342c')); says(g, 'ΜΟΤΟ', w / 2, h * 0.7, w * 0.9, 'plain', 15, '#2f5f9a'), box(g, '#2f5f9a', w * 0.2, h * 0.8, w * 0.6, 4); }], wing: [70, 78, (g, w, h) => { ground(g, w, h, '#efeeea'); for (let k = 0; k < 4; k++) (g.fillStyle = '#c4303a'), g.beginPath(), g.moveTo(w * 0.8, h * (0.2 + 0.13 * k)), g.lineTo(w * (0.15 + 0.09 * k), h * (0.16 + 0.14 * k)), g.lineTo(w * 0.72, h * (0.31 + 0.13 * k)), g.fill(); }],
    boarded: [150, 217, (g, w, h) => { ground(g, w, h, '#857d70'), (g.strokeStyle = '#6d655a'), (g.lineWidth = 3); for (let y = 0; y < 4; y++) for (let x = 0; x < 3; x++) g.strokeRect(5 + (x * w) / 3, 5 + (y * h) / 4, w / 3 - 9, h / 4 - 9); box(g, '#2f2a27', w * 0.35, h * 0.5, w * 0.3, h * 0.24), box(g, '#7d3f34', 0, h * 0.86, w, h * 0.14); }],
    bricks: [220, 275, (g, w, h) => { ground(g, w, h, '#8d7455'); const r = dice(5); for (let y = 0, k = 0; y < h; y += 7, k++) for (let x = -(k % 2) * 8; x < w; x += 16) box(g, ['#b08a63', '#a57c58', '#94755a', '#b99a72'][Math.floor(4 * r())], x, y, 15, 6); for (let k = 0; k < 5; k++) oval(g, 'rgba(200,185,160,.7)', w * r(), h * r(), 25 * r() + 8, 12 * r() + 6); }],
  },
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '13_18': { 29683: wedge, 28056: arcade, 2249: corner, 2247: low }, '13_17': { 2251: old } };
