// Γεωργίου Ζωγράφου, from the crossing of Παπάγου down to Δάφνης. Measured on Mapillary's photographs of October 2018, the only ones by day: 2983485268562442, 2993865840826861, 3585082174929358, 3890724927659201,
// 283178350108327, 159097776077629, 4009767075751080, 1797373563757411, 307221337477282, 166031915435872, 1180207522407371, 249470773533188, 277910897322263, 1687827944752502, 457734578667072, 219556512947624,
// 312284310284896, 4162285697125141, 152319756857324, 304458237918448, 227997109086197, 162744432447401, 803223290623285. The panoramas of July 2024 are by night: 469318232394494 shows that the perfumery was still there.
// The map has no house for the municipal garage, only open ground: it stands on frames of the three houses opposite, 13 m before their walls, and nothing of it stops a car.
import { BAKERY, BIG, CAFE, DOOR, MARKET, OFFICE, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const each = (n, f) => Array.from({ length: n }, (_, k) => f(k)).flat();
/** The same picture on a smaller canvas: for what is no lettering. */
const less = (k, [w, h, draw]) => [Math.round(w * k), Math.round(h * k), (g) => (g.scale(k, k), draw(g, w, h))];
const roller = (col, dark) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2.5); };
const bricks = (col, line) => (g, w, h) => { ground(g, w, h, line); const r = dice(9); for (let y = 0, k = 0; y < h; y += 7, k++) for (let x = k % 2 ? -8 : 0; x < w; x += 16) (g.globalAlpha = 0.75 + 0.25 * r()), (g.fillStyle = col), g.fillRect(x, y, 14.5, 5.6); g.globalAlpha = 1; };
/** Lines that stand for small print nobody can read. */
const strokes = (g, x, y, wide, rows, step, col, r = dice(5)) => { (g.fillStyle = col); for (let k = 0; k < rows; k++) for (let u = 0; u < wide * (0.6 + 0.4 * r()); ) { const a = step * (0.8 + 2 * r()); g.fillRect(x + u, y + k * step, Math.min(a, wide - u), step * 0.42), (u += a + step * 0.5); } };
const scribble = (g, x, y, size, col, seed) => { const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = Math.max(1.5, size * 0.07)), g.beginPath(), g.moveTo(x, y); for (let k = 1; k < 7; k++) g.quadraticCurveTo(x + size * (k * 0.32 - 0.3 * r()), y + size * (r() - 0.7), x + size * k * 0.3, y + size * (r() - 0.5) * 0.7); g.stroke(); };
const brown = 0x5a4030, STONE = 0xb9b2a4;
/** A window with its brown roller blind down, or down to a gap. */
const blind = (f, u, wide, y0, y1, col = brown) => [[f, u - 0.08, u + wide + 0.08, y0 - 0.1, y0, 0, 0.14, 0xd8d2c5], [f, u, u + wide, y0 + 0.02, y1, 0, 0.05, col]];

const RED = '#b01722';
const beauty = {
  name: 'odos-zografou beauty', at: [3127, -211], seed: 5659, levels: 4, gf: 4.5, fh: 3.05, back: 0, first: 1, sun: true, paint: 0xcfc6b2, slab: [0.24, 0xc3baa8], worn: 0.3, flats: { rail: 'wall', iron: 0xc7bda9 },
  ring: [[-4.5, -5.1, 1], [3.8, 4.5, 0], [-3.7, 10.8, 2], [-12.2, 1, 0]],
  frames: { S: { wall: 0 } },
  street: [['orange', 'S', 4.7, 1.5, 0.75], ['orange', 'S', 11.6, 1.5, 0.75]],
  storeys: { 0: [[0.4, 'blind'], [5.2, 'flats'], [12.69, 'blind']] },
  plain: [['S', 0, null, -0.8, 4.5, 0, 0xc4bfb2]],
  panes: [['S', 0.15, 1.5, 0.25, 2.7, 0.05, SHOP, SMALL], ['S', 5, 7.4, 0.05, 2.7, 0.05, BIG, SMALL], ['S', 10.75, 12.05, 0.1, 2.4, 0.05, DOOR], ...each(3, (k) => [['S', 6.4, 7.9, 5.5 + 3.05 * k, 6.9 + 3.05 * k, 0.04, WINDOW, 0, 1, k + 1], ['S', 9.9, 11.4, 5.5 + 3.05 * k, 6.9 + 3.05 * k, 0.04, WINDOW, 0, 1, k + 1]])],
  boxes: [['S', 0, 10.1, 2.95, 4.35, 0, 0.32, 0xa8161f], ['S', 0, 10.1, 2.72, 2.92, 0, 0.55, 0xd9d5ca], ['S', 10.15, 12.69, 2.9, 3.5, 0, 0.7, 0xa9a08c], ['S', 10.15, 10.55, -0.8, 2.9, 0, 0.3, 0x8d8778], ['S', 12.3, 12.69, -0.8, 2.9, 0, 0.3, 0x8d8778], ['S', 10.28, 10.42, 3.5, 13.6, 0, 0.14, 0x8f8b80], ['S', 0, 12.69, 13.4, 13.65, 0, 0.35, 0xc3baa8]],
  boards: [['S', 0.1, 10, 3.02, 4.28, 0.35, 'name', 0.5], ['S', 1.9, 4.35, 0.2, 2.68, 0.06, 'blue', 0.35], ['S', 8.15, 9.95, 0.2, 2.68, 0.06, 'pale', 0.35], ['S', 7.5, 8.05, 0.9, 2.4, 0.05, 'small', 0.1]],
  pictures: {
    name: less(0.85, [690, 88, (g, w, h) => { ground(g, w, h, RED); for (const x of [0.2, 0.74]) says(g, 'BEAUTY.COM', w * x, h * 0.4, w * 0.36, 'plain', h * 0.5, '#f4efec', 800), (g.fillStyle = '#23262c'), g.fillRect(w * (x - 0.11), h * 0.68, w * 0.24, h * 0.22), says(g, 'excellence in cosmetics', w * (x + 0.01), h * 0.79, w * 0.22, 'plain', h * 0.18, '#e6e6e6', 500); }]),
    // on the real ones there are faces: here only what they sell
    blue: less(0.75, [210, 212, (g, w, h) => { ground(g, w, h, '#121417'); const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#16305c'), f.addColorStop(1, '#2f6fb4'), (g.fillStyle = f), g.fillRect(12, 14, w - 24, h - 28), says(g, 'METALLIC', w * 0.66, h * 0.16, w * 0.4, 'plain', 16, '#e8edf4', 500); for (let k = 0; k < 5; k++) (g.fillStyle = ['#7a2f6b', '#37407f', '#a03a4c', '#2f6f77', '#8a7a3c'][k]), g.fillRect(48 + k * 26, h * 0.42, 11, h * 0.26), (g.fillStyle = '#cfd6de'), g.fillRect(49 + k * 26, h * 0.68, 9, h * 0.13); }]),
    pale: less(0.7, [150, 206, (g, w, h) => { ground(g, w, h, '#17181a'), (g.fillStyle = '#e9e5e0'), g.fillRect(9, 14, w - 18, h - 26), (g.fillStyle = '#b3202c'), g.beginPath(), g.ellipse(w * 0.55, h * 0.4, w * 0.2, h * 0.17, 0.5, 0, 7), g.fill(); for (let k = 0; k < 3; k++) g.fillRect(w * (0.3 + 0.13 * k), h * 0.7, 12, h * 0.17); }]),
    small: [48, 128, (g, w, h) => { ground(g, w, h, '#dfe5e8'), (g.fillStyle = '#5b8fae'), g.fillRect(8, 60, w - 16, 40), strokes(g, 8, 14, w - 16, 4, 8, '#4c545c'); }],
  },
  glows: [['S', 6, 1.2, 3.4, 2.6, 2.4, 2.1]],
};

const CLAY = 0xb48b78, wins = [0.7, 7.3, 11, 14.7, 18.6];
const clay = {
  name: 'odos-zografou clay', at: [3224, -112], seed: 22854, levels: 5, gf: 4.4, fh: 3.05, back: 0, first: 1, sun: true, paint: CLAY, slab: [0.3, 0xd2c8b4], worn: 0.35, flats: { rail: 'wall', iron: 0xcdc3b0, cloth: 0xcfcbbf, stripes: false },
  ring: [[7.3, 8.6, 1], [-7.2, -8.4, 0], [2.8, -16.8, 2], [4.3, -15.1, 2], [6.2, -16.7, 2], [19.2, -1.5, 0]],
  frames: { N: { wall: 0 } },
  street: [['orange', 'N', 3, 1.5, 0.75], ['orange', 'N', 7.2, 1.5, 0.75], ['orange', 'N', 11.4, 1.5, 0.75], ['orange', 'N', 15.8, 1.5, 0.75], ['orange', 'N', 20.4, 1.5, 0.75]],
  storeys: { 0: [[0.7, 'blind'], [10.4, 'flats'], [12, 'blind'], [21.7, 'flats'], [22.34, 'blind']] },
  plain: [['N', 0, null, -0.8, 4.4, 0, CLAY]],
  panes: [['N', 4.05, 5.75, 0.45, 2.75, 0.06, DOOR]],
  boxes: [
    ['N', 3.6, 4, -0.6, 3, 0, 0.16, 0xcfc8ba], ['N', 5.8, 6.2, -0.6, 3, 0, 0.16, 0xcfc8ba], ['N', 3.4, 6.5, 3, 3.22, 0, 0.9, 0xd2c8b4], ['N', 3.7, 6.1, -0.6, 0.42, 0, 0.35, 0xc9c5bb], ['N', 3.7, 6.1, -0.6, 0.2, 0.35, 0.7, 0xc9c5bb],
    ...wins.flatMap((u) => [...blind('N', u, 1.7, 2.35, 3.75), ['N', u + 0.2, u + 1.4, 0.55, 1.35, 0, 0.06, 0x4a3a30]]), ['N', 2.9, 3.4, 3.2, 3.7, 0, 0.35, 0xd8d8d2],
  ],
  boards: [['N', 6.4, 21.9, 0.02, 2.24, 0.03, 'sky'], ['N', 0.1, 3.5, 0.02, 2.2, 0.03, 'tags']],
  pictures: {
    sky: less(0.8, [680, 98, (g, w, h) => { ground(g, w, h, '#7f9cab'); const r = dice(31); for (let k = 0; k < 60; k++) (g.fillStyle = ['#a36f5a', '#95604c', '#8aa8b6', '#74909f'][k % 4]), (g.globalAlpha = 0.7), g.beginPath(), g.ellipse(w * r(), h * (k % 4 < 2 ? 0.8 + 0.25 * r() : r()), 8 + 26 * r(), 3 + 7 * r(), 0, 0, 7), g.fill(); (g.globalAlpha = 1), (g.fillStyle = '#a36f5a'); for (let x = 0; x < w; x += 9) g.fillRect(x, h * (0.8 + 0.09 * r()), 10, h); for (const [x, s] of [[60, 3], [260, 8], [470, 12]]) scribble(g, x, h * 0.6, 34, '#4a5a74', s); for (const u of [7.5, 11.2, 14.9, 18.8]) (g.fillStyle = '#4a3a30'), g.fillRect(((u - 6.4) / 15.5) * w, h * 0.4, (1.2 / 15.5) * w, h * 0.36); }]),
    tags: [170, 110, (g, w, h) => { ground(g, w, h, '#a36f5a'), (g.fillStyle = 'rgba(70,45,38,.25)'), g.fillRect(0, h * 0.82, w, h), (g.fillStyle = '#4a3a30'), g.fillRect(w * 0.24, h * 0.4, w * 0.35, h * 0.36), scribble(g, 6, h * 0.3, 44, '#33363c', 21), scribble(g, 104, h * 0.62, 40, '#7c2f33', 45); }],
  },
};

// what the garage is made of
const CREAM = 0xd8ccae, OXBLOOD = 0x6e2c2c, NAVY = '#26365f';
const letters = (text, face = 'plain') => (g, w, h) => { ground(g, w, h, '#d8ccae'), says(g, text, w / 2, h * 0.54, w * 0.97, face, h * 0.92, NAVY, 900); };
/** The shrubs on its roof: trees that stand behind it, where no trunk is seen. */
const crowns = (us) => us.map((u, k) => [k % 3 === 1 ? 'mulberry' : 'orange', 'S', u, 17.6 + 1.1 * (k % 2), 1.35 + 0.15 * (k % 3)]);

const kafeneio = {
  name: 'odos-zografou kafeneio', at: [3400, 110], seed: 1379, levels: 6, gf: 4.4, fh: 3.05, back: 0, first: 1, sun: true, paint: 0xcac2b0, slab: [0.24, 0xbfb7a6], worn: 0.35,
  ring: [[-22.1, -20, 1], [-8.9, -3.6, 0], [-21, 6, 2], [-23.7, 2.5, 2], [-26.4, 4.3, 2], [-30.9, -1.2, 0], [-20.9, -8.7, 0], [-27, -16.6, 1]],
  frames: { S: { wall: 0 }, C: { wall: 7 }, G: { wall: 0, from: [12, 13.1], to: [-1, 13.1] } },
  street: [['orange', 'S', 8, 1.5, 0.75], ['orange', 'S', 16.8, 1.5, 0.75], ...crowns([1.5, 4.6])],
  storeys: { 0: [[0.4, 'blind'], [10.4, 'flats'], [20.6, 'flats'], [21.05, 'blind']], 7: [[5.96, 'blind']] },
  plain: [['S', 0, null, -0.8, 4.4, 0, STONE], ['C', 0, null, -0.8, 4.4, 0, 0xbab2a0], ['G', 0, 6, -0.8, 3.6, 0, CREAM], ['G', 6, 13, -0.8, 3.1, -1.1, OXBLOOD]],
  panes: [['S', 6.25, 7.45, 0.1, 2.35, 0.05, DOOR]],
  boxes: [
    ['S', 0.95, 14.6, 3, 4.3, 0, 0.26, 0xdfe0da], ['S', 0.1, 0.85, -0.8, 4.4, 0, 0.12, 0x9b9484], ['S', 1, 6.05, -0.6, 0.62, 0, 0.1, 0xcfcfc8], ['S', 7.65, 14.5, -0.6, 0.62, 0, 0.1, 0xcfcfc8], ['S', 6, 6.2, -0.6, 3, 0, 0.12, 0xe3e3de], ['S', 7.5, 8.2, -0.6, 3, 0, 0.12, 0xd9d6cc],
    ['S', 1.2, 5.8, -0.5, 0.32, 0.25, 0.62, 0xa0533a], ['S', 8.3, 14.3, -0.5, 0.32, 0.25, 0.62, 0xa0533a], ...blind('S', 15.6, 1.5, 1.6, 3.1), ...blind('S', 18.4, 1.5, 1.6, 3.1),
    ['G', 0, 6, 3.4, 3.7, -3, 0.06, 0xcfc6b0], ['G', 5.9, 6, -0.8, 3.4, -1.3, 0, 0x2f6aa8], ['G', 6, 13, 3, 4.1, -3, -0.6, CREAM], ['G', 6, 13, 3.3, 3.4, -0.6, -0.56, 0x3b3a3a], ...[7.7, 10.2].map((u) => ['G', u, u + 0.4, -0.8, 3, -1.1, -0.7, CREAM]), ['G', 8.4, 9.6, -0.5, 2.3, -1.1, -1.03, 0x5a5450],
  ],
  hedges: [['S', 1.4, 5.8, 0.55, 1.15], ['S', 8.4, 14.2, 0.55, 1.15]],
  boards: [['S', 1, 14.55, 3.05, 4.25, 0.29, 'name', 0.15], ['S', 1.05, 5.95, 0.65, 2.92, 0.06, 'left', 0.05], ['S', 8.25, 14.5, 0.65, 2.92, 0.06, 'right', 0.05], ['S', 0.25, 0.75, 2.4, 2.9, 0.16, 'clock'], ['G', 3.2, 5.85, -0.1, 3, 0.03, 'bus']],
  pictures: {
    name: [690, 62, (g, w, h) => { ground(g, w, h, '#e6e8e2'), (g.fillStyle = '#b9bab8'), g.fillRect(0, 0, w * 0.2, h), says(g, 'Το Καφενείο', w * 0.56, h * 0.36, w * 0.4, 'plain', h * 0.55, '#3aa7a0', 800), says(g, 'των φιλάθλων', w * 0.6, h * 0.78, w * 0.3, 'plain', h * 0.34, '#6fb23c', 700); }],
    left: less(0.72, [400, 185, (g, w, h) => { ground(g, w, h, '#15181b'), (g.fillStyle = '#dcddd9'), g.fillRect(w * 0.37, 0, 7, h), g.fillRect(0, 0, w, 5); says(g, 'ΚΑΦΕΝΕΙΟ', w * 0.68, h * 0.24, w * 0.42, 'plain', 27, '#f1f1ee', 800), says(g, 'ΤΩΝ ΦΙΛΑΘΛΩΝ', w * 0.68, h * 0.58, w * 0.4, 'plain', 17, '#f1f1ee'); g.beginPath(), g.arc(w * 0.68, h * 0.41, 12, 0, 7), (g.fillStyle = '#eeeeea'), g.fill(), g.beginPath(), g.arc(w * 0.68, h * 0.41, 4.5, 0, 7), (g.fillStyle = '#15181b'), g.fill(); (g.fillStyle = 'rgba(200,205,205,.35)'), g.fillRect(0, h * 0.68, w, 24), says(g, 'ΚΑΦΕΔΕΣ - ΠΟΤΑ', w * 0.19, h * 0.75, w * 0.3, 'plain', 14, '#e8e8e4'), says(g, 'ΑΝΑΨΥΚΤΙΚΑ', w * 0.7, h * 0.75, w * 0.4, 'plain', 15, '#e8e8e4'); }]),
    right: less(0.65, [500, 182, (g, w, h) => { ground(g, w, h, '#15181b'), (g.fillStyle = '#dcddd9'); for (const x of [0.32, 0.64, 0.86]) g.fillRect(w * x, 0, 7, h); g.fillRect(0, 0, w, 5), (g.fillStyle = 'rgba(200,205,205,.35)'), g.fillRect(0, h * 0.68, w, 24), says(g, 'ΨΑΡΙΑ - ΓΑΡΙΔΕΣ', w * 0.16, h * 0.75, w * 0.28, 'plain', 15, '#e8e8e4'), says(g, 'ΚΑΦΕΔΕΣ', w * 0.48, h * 0.75, w * 0.28, 'plain', 15, '#e8e8e4'); }]),
    clock: [50, 50, (g, w, h) => { ground(g, w, h, '#9b9484'), (g.fillStyle = '#17191b'), g.beginPath(), g.arc(25, 25, 23, 0, 7), g.fill(), (g.strokeStyle = '#eceae4'), (g.lineWidth = 3), g.beginPath(), g.arc(25, 25, 19, 0, 7), g.moveTo(25, 25), g.lineTo(25, 11), g.moveTo(25, 25), g.lineTo(34, 30), g.stroke(); }],
    bus: less(0.65, [160, 186, (g, w, h) => { ground(g, w, h, '#2f6aa8'), (g.fillStyle = '#e2bf3a'), g.beginPath(), g.roundRect(-20, h * 0.42, w * 0.95, h * 0.4, 14), g.fill(), (g.fillStyle = '#2b4e86'); for (let k = 0; k < 4; k++) g.fillRect(4 + 34 * k, h * 0.48, 27, 26); for (const [x, c] of [[20, '#c8453b'], [60, '#4f8f4a'], [100, '#c8453b']]) (g.fillStyle = c), g.beginPath(), g.arc(x, h * 0.71, 6, 0, 7), g.fill(); (g.fillStyle = '#20242c'); for (const x of [30, 108]) g.beginPath(), g.arc(x, h * 0.83, 12, 0, 7), g.fill(); }]),
  },
  glows: [['S', 6.8, 1.2, 2.6, 2, 1.8, 1.4]],
};

const butcher = (name) => (g, w, h) => {
  ground(g, w, h, '#1a1a1b'); const f = g.createLinearGradient(0, h * 0.3, w, h); f.addColorStop(0, '#5a6264'), f.addColorStop(1, '#2a2d2e'), (g.fillStyle = f), g.fillRect(w * 0.05, h * 0.3, w * 0.9, h * 0.62);
  (g.fillStyle = '#d8d4cc'), g.fillRect(w * 0.08, h * 0.66, w * 0.84, h * 0.04), (g.fillStyle = '#8f3a34'); for (let k = 0; k < 6; k++) g.fillRect(w * (0.1 + 0.14 * k), h * 0.7, w * 0.1, h * 0.07);
  if (name) says(g, 'ΚΡΕΟΠΩΛΕΙΟ', w / 2, h * 0.16, w * 0.7, 'plain', h * 0.09, '#f0eee8', 800);
  (g.fillStyle = '#ecebe6'); for (const x of name ? [0.07, 0.93] : [0.14]) for (let k = 0; k < 4; k++) g.beginPath(), g.ellipse(w * x, h * (0.1 + 0.2 * k), 9, 5.5, 0, 0, 7), g.arc(w * x + 9, h * (0.1 + 0.2 * k) - 4, 3.5, 0, 7), g.fill(), g.fillRect(w * x - 7, h * (0.1 + 0.2 * k), 2.5, 10), g.fillRect(w * x + 4, h * (0.1 + 0.2 * k), 2.5, 10);
};
const pharmacy = {
  name: 'odos-zografou pharmacy', at: [3400, 110], seed: 1378, levels: 6, gf: 4.4, fh: 3.05, back: 0, first: 1, sun: true, paint: 0xb5ad9d, slab: [0.24, 0xaaa292], worn: 0.5, flats: { rail: 'wall', iron: 0xb8b09f },
  ring: [[-8.9, -3.6, 1], [-0.6, 7.3, 0], [-8.1, 14.5, 2], [-9.8, 12.2, 2], [-17.2, 17.4, 2], [-21, 11.5, 1], [-15, 6.8, 2], [-17.6, 3.3, 0]],
  frames: { S: { wall: 0 }, G: { wall: 0, from: [13, 13.5], to: [-11, 13.5] } },
  street: [['orange', 'S', 7.1, 1.5, 0.75], ...crowns([12, 9, 6, 3.2])],
  storeys: { 0: [[0.4, 'blind'], [6.8, 'flats'], [13.3, 'flats'], [13.7, 'blind']] },
  plain: [['S', 0, null, -0.8, 4.4, 0, 0xa8a090], ['G', 0, 15.3, -0.8, 2.9, -1.3, OXBLOOD], ['G', 15.3, 23.4, -0.8, 2.9, -2.95, 0x1c1c1e], ['G', 23.4, 24, -0.8, 2.9, -1.3, CREAM]],
  panes: [['S', 0.35, 1.95, 0.05, 2.5, 0.05, DOOR], ['S', 11.45, 13.35, 0.1, 2.6, 0.05, DOOR], ['G', 10.4, 14.6, 0.95, 2.4, -1.24, BIG, OFFICE, 2], ['G', 6.3, 9.2, 0.95, 2.4, -1.24, SHOP, OFFICE]],
  boxes: [
    ['S', 7.15, 10.95, 3, 4, 0, 0.3, 0xe6e8e4], ['S', 7, 7.25, -0.8, 3, 0, 0.12, 0xd4d2ca], ['S', 10.8, 11.35, -0.8, 4.1, 0, 0.18, 0x9c9484], ['S', 11.2, 13.6, 2.75, 3.2, 0, 0.75, 0xaaa292], ['S', 11.5, 12.5, 3.35, 4.05, 0, 0.35, 0xdcdcd6], ['S', 12.65, 13.5, 3.35, 4, 0, 0.35, 0xd2d2cc], ['S', 0.1, 1.9, 3.05, 3.8, 0, 0.35, 0xdadad4],
    // the two bands of the garage, the upper one before the lower
    ['G', 0, 24, 2.75, 3.45, -3, -0.55, CREAM], ['G', 0, 24, 3.45, 4.35, -3, 0, CREAM], ['G', 0, 24, 4.35, 4.42, -3, 0.04, 0xa9a294],
    ...[0, 3.7, 7.1, 9.6, 14.8, 23.4].map((u) => ['G', u, u + 0.5, -0.8, 2.75, -1.25, -0.6, CREAM]), ['G', 5.6, 15.2, -0.7, 0.12, -1.3, 0.1, 0x9b9789], ['G', 5.6, 15.2, 0.12, 0.17, -0.1, 0.12, 0xd0ae2c],
    ['G', 6.6, 7.6, -0.4, 0.55, -0.3, 0.02, 0x2f4f8a], ['G', 11.6, 12.8, -0.4, 0.55, -0.3, 0.02, 0x2f4f8a], ['G', 15.3, 23.4, 2.55, 2.75, -2.95, -0.6, 0x8d8778], ...[17, 19.5, 22].map((u) => ['G', u, u + 1.2, 2.44, 2.5, -2.6, -2.45, 0xf1f1ec]),
  ],
  hedges: [['G', 6.8, 7.5, -0.1, 0.9], ['G', 11.8, 12.7, -0.1, 0.9]],
  boards: [
    ['S', 7.2, 10.9, 3.05, 3.95, 0.33, 'chemist', 0.3], ['S', 7.3, 10.75, 0.05, 2.95, 0.06, 'grille'], ['S', 2.2, 5, 0.05, 4.1, 0.06, 'meat', 0.12], ['S', 5.2, 6.9, 0.05, 4.1, 0.06, 'meat2', 0.12],
    ['G', 1.1, 7.1, 3.6, 4.2, 0.03, 'municipal'], ['G', 7.6, 12, 3.6, 4.2, 0.03, 'station'], ['G', 12.6, 20.4, 3.55, 4.25, 0.03, 'cars'], ['G', 0.9, 6.2, 2.85, 3.35, -0.52, 'parked'], ['G', 7, 12.6, 2.85, 3.35, -0.52, 'washed'], ['G', 14.2, 20, 2.85, 3.35, -0.52, 'oiled'],
    ['G', 0.55, 3.65, -0.1, 2.7, -1.25, 'roller'], ['G', 4.25, 7, -0.1, 0.94, -1.25, 'brick'], ['G', 10.2, 14.75, 0.1, 0.94, -1.25, 'brick'], ['G', 4.25, 6.2, 0.94, 2.7, -1.25, 'roller'],
  ],
  pictures: {
    chemist: plate(300, 72, '#f1f4f0', [['φαρμακείο', 0.5, 'round', 52, '#1f8a55']]),
    grille: less(0.75, [260, 218, (g, w, h) => { ground(g, w, h, '#a9c4c4'), (g.fillStyle = '#5f7d80'), g.fillRect(0, 0, w, h * 0.3), (g.fillStyle = '#e4ecea'), g.fillRect(w * 0.12, h * 0.42, w * 0.3, h * 0.4), g.fillRect(w * 0.72, h * 0.35, 24, 32), g.fillRect(w * 0.74, h * 0.6, 22, 30); (g.strokeStyle = 'rgba(238,238,232,.85)'), (g.lineWidth = 1.3), g.beginPath(); for (let x = -h; x < w; x += 12) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h); g.stroke(), (g.fillStyle = '#d7d8d3'), g.fillRect(0, 0, 5, h), g.fillRect(w - 5, 0, 5, h), g.fillRect(w * 0.6, 0, 3, h); }]),
    meat: less(0.7, [220, 318, butcher(true)]), meat2: less(0.65, [134, 318, butcher(false)]),
    municipal: [330, 33, letters('ΔΗΜΟΤΙΚΟΣ')], station: [242, 33, letters('·ΣΤΑΘΜΟΣ·')], cars: [430, 38, letters('ΑΥΤΟΚΙΝΗΤΩΝ')], parked: [290, 28, letters('ΣΤΑΘΜΕΥΣΗ -')], washed: [300, 28, letters('ΠΛΥΝΤΗΡΙΑ -')], oiled: [300, 28, letters('ΛΙΠΑΝΤΙΚΑ')],
    roller: [120, 110, roller('#8a8175', '#5e574e')], brick: [180, 44, bricks('#7d3030', '#4d2a28')],
  },
  glows: [['G', 19.3, -0.5, 3.5, 1.8, 1.8, 1.6], ['S', 3.8, 1.2, 2.6, 2.2, 1.9, 1.6]],
};

function flowers(g, w, h) {
  ground(g, w, h, '#d9d9d3'), (g.fillStyle = '#2e3a34'), g.fillRect(7, h * 0.04, w - 14, h * 0.86); const r = dice(13);
  for (let k = 0; k < 70; k++) (g.fillStyle = ['#3d5b37', '#577a45', '#e8e3e6', '#c26a90', '#b9486a', '#4b6e3f'][k % 6]), g.beginPath(), g.arc(12 + (w - 24) * r(), h * (0.52 + 0.33 * r()), 3 + 5 * r(), 0, 7), g.fill();
  (g.fillStyle = '#c3c52f'), g.fillRect(7, h * 0.88, w - 14, h * 0.05);
}
const curtains = {
  name: 'odos-zografou curtains', at: [3400, 110], seed: 1377, levels: 6, gf: 4.3, fh: 3.05, back: 0, first: 1, sun: true, paint: 0xd3c69f, slab: [0.24, 0xcfc8b8], worn: 0.3, flats: { rail: 'bars', iron: 0x8f8a7c },
  ring: [[-0.6, 7.3, 1], [9.7, 18.7, 1], [-3.7, 31.3, 0], [-10.8, 25.3, 2], [-3.6, 18.5, 2], [-8.1, 14.5, 0]],
  frames: { S: { wall: 0 }, C: { wall: 1 }, G: { wall: 0, from: [4, 13.4], to: [-2.6, 13.2] } },
  street: [['orange', 'S', 5.4, 1.5, 0.75], ['orange', 'S', 15, 1.5, 0.75], ...crowns([2.4, -0.4])],
  storeys: { 0: [[0.3, 'blind'], [7.7, 'flats'], [15.1, 'flats'], [15.36, 'blind']], 1: [[0.4, 'blind'], [9.2, 'flats'], [18, 'flats'], [18.39, 'blind']] },
  plain: [['S', 0, null, -0.8, 4.3, 0, 0xc6bfae], ['C', 0, null, -0.8, 4.3, 0, 0xbfb7a4], ['G', 0, null, -0.8, 3.9, 0, 0xd8ccae]],
  panes: [['S', 0.55, 2.1, 0.3, 2.9, 0.05, SHOP, SMALL], ['S', 5.75, 8.1, 0.35, 2.7, 0.05, BIG, SMALL], ['S', 8.75, 12.35, 0.1, 2.75, 0.05, BIG, SMALL, 2], ['C', 14.6, 17.4, 0.3, 2.9, 0.05, BIG, SMALL], ['C', 9.4, 10.9, 0, 2.5, 0.05, DOOR]],
  boxes: [
    ['S', 5.5, 5.75, -0.8, 4.2, 0, 0.15, 0xb8b2a4], ['S', 8.2, 8.6, -0.8, 4.2, 0, 0.2, 0xb8b2a4], ['S', 12.45, 12.85, -0.8, 4.2, 0, 0.2, 0xd6d3c8], ['S', 8.5, 12.7, 2.85, 3.3, 0, 0.28, 0xd1a42a], ['S', 8.6, 12.5, 3.35, 3.5, 0, 0.9, 0xcfc8b8], ['S', 12.85, 15.3, 2.95, 4.25, 0, 0.2, 0xdfe3dc],
    ['G', 0, 6.6, 3.9, 4, -3, 0.05, 0xa9a294], ['G', 0, 6.6, 3.88, 3.9, -3, 0, CREAM], ['G', 6.5, 6.6, -0.8, 3.88, -3, 0, CREAM], ['G', 0.5, 1.8, -0.4, 2.2, 0, 0.04, 0x54504c],
  ],
  cloths: [['S', 5.6, 8.25, 3.6, 0.7, 1.1, 0x5e6a78]],
  boards: [['S', 8.52, 12.68, 2.87, 3.28, 0.31, 'yellow', 0.1], ['S', 12.9, 15.25, 3, 4.2, 0.23, 'florist', 0.2], ['S', 12.9, 15.1, 0.05, 2.9, 0.06, 'flowers', 0.15], ['S', 0.05, 0.5, 0.02, 3, 0.05, 'brick'], ['S', 2.15, 2.75, 0.02, 3, 0.05, 'brick'], ['S', 2.85, 5.45, 0.02, 3, 0.06, 'rent'], ['G', 0.2, 6.4, 2.95, 3.8, 0.03, 'parking', 0.15], ['G', 0.6, 6.2, 2.35, 2.75, 0.03, 'hours'], ['G', 2, 6.45, -0.2, 2.2, 0.03, 'wall']],
  pictures: {
    yellow: [460, 46, (g, w, h) => { ground(g, w, h, '#d6a92c'), says(g, 'ΕΠΙΠΛΩΣΕΙΣ ΚΑΤΑΣΚΕΥΕΣ', w * 0.5, h * 0.29, w * 0.9, 'plain', 17, '#2b2622'), says(g, 'ΥΦΑΣΜΑΤΑ ΚΟΥΡΤΙΝΕΣ', w * 0.5, h * 0.73, w * 0.8, 'plain', 19, '#2b2622'); }],
    florist: plate(250, 128, '#e7ebe4', [['ΑΝΘΟΠΩΛΕΙΟ', 0.72, 'round', 32, '#6f9f6c'], ['~', 0.32, 'brush', 60, '#8fb08a']]),
    flowers: less(0.6, [220, 285, flowers]), brick: [50, 250, bricks('#a5593a', '#7d6a58')],
    rent: less(0.7, [240, 275, (g, w, h) => { ground(g, w, h, '#b8b5aa'), (g.fillStyle = '#4c5554'), g.fillRect(10, h * 0.08, w - 20, h * 0.46), (g.fillStyle = '#6fa7a5'), g.fillRect(10, h * 0.56, w - 20, h * 0.4), (g.fillStyle = '#ecebe4'), g.fillRect(28, h * 0.18, w - 60, h * 0.2), says(g, 'ΕΝΟΙΚΙΑΖΕΤΑΙ', w * 0.49, h * 0.245, w * 0.68, 'plain', 22, '#b52f35', 800), strokes(g, 50, h * 0.31, w - 110, 1, 16, '#a5383c'); }]),
    parking: plate(420, 58, '#d8ccae', [['PARKING', 0.54, 'plain', 58, '#7c2430']]), hours: plate(380, 28, '#d8ccae', [['ΩΡΑ-ΗΜΕΡΑ-ΜΗΝΑ', 0.54, 'plain', 25, NAVY]]), wall: [180, 97, bricks('#7d3030', '#4d2a28')],
  },
  glows: [['S', 10.5, 1.2, 3, 2.6, 2.1, 1.5]],
};

const parkhouse = {
  name: 'odos-zografou parkhouse', at: [3460, 175], seed: 10980, levels: 6, gf: 4.9, fh: 3, back: 0, first: 1, sun: true, paint: 0xd8cfba, slab: [0.34, 0xdcd7ca], worn: 0.2, flats: { rail: 'glass', iron: 0xb9c4c0, cloth: 0xdedacf, stripes: false },
  ring: [[-20.3, -25.3, 0], [-5.5, -38.3, 2], [10.4, -19.1, 0], [-4.3, -6.1, 1]],
  frames: { N: { wall: 3 } },
  street: [['orange', 'N', 18.1, 1.5, 0.75]],
  storeys: { 3: [[0.4, 'blind'], [8.4, 'flats'], [16.4, 'flats'], [24.6, 'flats', { cloth: 0xc9714c }], [24.99, 'blind']] },
  plain: [['N', 0, null, -0.8, 4.9, 0, 0xd9d4c6]],
  panes: [['N', 1.6, 3.4, 3.35, 4.5, 0.04, WINDOW, 0, 1, 1], ['N', 4.2, 6, 3.35, 4.5, 0.04, WINDOW, 0, 1, 1], ['N', 8.3, 10.9, 0.05, 2.5, 0.05, BIG, SMALL], ['N', 11.9, 14.4, 0.05, 2.9, 0.05, DOOR], ['N', 15.35, 17.8, 0.1, 2.9, 0.05, BIG, OFFICE], ['N', 18.6, 24.3, 0.1, 2.9, 0.05, BIG, MARKET, 3]],
  boxes: [
    ['N', 7.75, 8.15, -0.8, 4.85, 0, 0.12, 0x6f675c], ['N', 11, 11.4, -0.8, 4.85, 0, 0.12, 0x6f675c], ['N', 11.4, 15, 3, 4.85, 0, 0.1, 0xc9a13c], ['N', 11.4, 11.8, -0.8, 3, 0, 0.1, 0xc9a13c], ['N', 14.5, 15, -0.8, 3, 0, 0.1, 0xc9a13c], ['N', 9.6, 10.5, 3.9, 4.6, 0, 0.35, 0xdadad4], ['N', 17.95, 18.4, -0.8, 4.85, 0, 0.14, 0xd8d4c8], ['N', 17.95, 18.4, 3.7, 4.4, 0.14, 0.5, 0xdadad4],
    ['N', 0.02, 0.5, -0.8, 6.2, 0.45, 0.75, 0x1f86b5], ['N', 15.2, 24.6, -0.6, 0.22, 0.6, 0.95, 0xd9d6cc],
  ],
  hedges: [['N', 15.6, 24.2, 0.75, 0.55]],
  cloths: [['N', 7.95, 11.15, 3.6, 1.1, 0.85, 0x6d1a2b]],
  boards: [
    ['N', 0.55, 7.7, 0.02, 2.55, 0.05, 'hole'], ['N', 0.55, 7.7, 2.6, 3.15, 0.07, 'band', 0.3], ['N', 0.04, 0.48, 1, 6.1, 0.78, 'pole', 0.3], ['N', 8.7, 10.4, 2.85, 3.2, 0, 'barber', 0.1, 'cloth'],
    ['N', 15.2, 17.9, 3, 4.6, 0.06, 'teal', 0.15], ['N', 18.5, 24.5, 3, 4.6, 0.06, 'meat', 0.2],
  ],
  pictures: {
    hole: less(0.55, [420, 150, (g, w, h) => { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#2b2c2c'), f.addColorStop(1, '#4b4a46'), (g.fillStyle = f), g.fillRect(0, 0, w, h), (g.fillStyle = '#17181a'), g.fillRect(w * 0.08, h * 0.16, w * 0.84, h * 0.5); (g.fillStyle = '#d9dcd2'); for (const x of [0.25, 0.5, 0.72]) g.fillRect(w * x, h * 0.22, 26, 3); for (const [x, c] of [[0.16, '#3a3f45'], [0.62, '#5a5d60']]) (g.fillStyle = c), g.beginPath(), g.roundRect(w * x, h * 0.55, 74, 30, 8), g.fill(), g.beginPath(), g.roundRect(w * x + 12, h * 0.42, 50, 24, 8), g.fill(); }]),
    band: [560, 44, (g, w, h) => { ground(g, w, h, '#1c7fb4'), (g.fillStyle = '#8fc63f'), g.beginPath(), g.moveTo(w * 0.33, h), g.lineTo(w * 0.39, 0), g.lineTo(w * 0.42, 0), g.lineTo(w * 0.36, h), g.fill(), says(g, 'parking', w * 0.17, h * 0.54, w * 0.26, 'plain', 32, '#f3f7f9'), (g.fillStyle = '#f3f7f9'), g.fillRect(w * 0.47, 5, 34, 34), says(g, 'P', w * 0.47 + 17, h * 0.55, 30, 'plain', 32, '#1c7fb4', 800), says(g, 'πλυντήριο', w * 0.68, h * 0.3, w * 0.24, 'plain', 18, '#f3f7f9'), says(g, 'λιπαντήριο', w * 0.68, h * 0.73, w * 0.24, 'plain', 18, '#f3f7f9'); }],
    pole: [44, 460, (g, w, h) => { ground(g, w, h, '#1f86b5'), says(g, 'P', w / 2, h * 0.12, w, 'plain', 38, '#f3f7f9', 800), (g.fillStyle = '#8fc63f'), g.fillRect(0, h * 0.2, w, 12); for (const y of [0.3, 0.52, 0.74]) (g.fillStyle = '#dcebf2'), g.fillRect(5, h * y, w - 10, 62), strokes(g, 9, h * y + 10, w - 18, 4, 12, '#1f86b5'); }],
    barber: plate(190, 40, '#6d1a2b', [['Barbershop', 0.52, 'brush', 34, '#efe6df']]),
    teal: less(0.75, [260, 154, (g, w, h) => { ground(g, w, h, '#2f8f8c'); for (let k = 0; k < 4; k++) (g.fillStyle = '#dff0ee'), g.beginPath(), g.arc(w * (0.17 + 0.22 * k), h * 0.28, 17, 0, 7), g.fill(), (g.fillStyle = '#2f8f8c'), g.fillRect(w * (0.17 + 0.22 * k) - 7, h * 0.28 - 5, 14, 10); strokes(g, w * 0.1, h * 0.55, w * 0.8, 1, 34, '#e8f5f3'), strokes(g, w * 0.1, h * 0.82, w * 0.8, 1, 14, '#bfe0dd'); }]),
    meat: less(0.8, [560, 150, (g, w, h) => { ground(g, w, h, '#cfe0d6'), says(g, 'ΚΡΕΟΠΩΛΕΙΟ', w * 0.63, h * 0.36, w * 0.66, 'plain', 66, '#c3303a', 800); for (const [t, y] of [['ΤΥΡΙΑ', 0.3], ['ΑΛΛΑΝΤΙΚΑ', 0.52], ['ΓΑΛΑΚΤΟΚΟΜΙΚΑ', 0.74]]) says(g, t, w * 0.14, h * y, w * 0.22, 'plain', 17, '#3a5a50'); strokes(g, w * 0.5, h * 0.7, w * 0.36, 1, 26, '#4b8f79'); }]),
  },
  glows: [['N', 21.5, 1.3, 3.4, 2.5, 2.4, 2], ['N', 16.6, 1.2, 2.4, 1.8, 2.3, 2.2]],
};

const sugar = {
  name: 'odos-zografou sugar', at: [3460, 175], seed: 10975, levels: 5, gf: 4.4, fh: 3.05, back: 0, first: 1, sun: true, paint: 0xcfc0a0, slab: [0.28, 0xd9d2c2], worn: 0.25, flats: { rail: 'wall', iron: 0xd2c8b2, cloth: 0xdad4c4, stripes: false },
  ring: [[-4.3, -6.1, 0], [10.4, -19.1, 2], [21.7, -5.6, 1], [6.9, 7.4, 1]],
  frames: { N: { wall: 3 }, E: { wall: 2 } },
  street: [['orange', 'N', 6.6, 1.5, 0.75], ['orange', 'N', 16.8, 1.5, 0.75]],
  storeys: { 3: [[0.3, 'blind'], [7.4, 'flats'], [12.6, 'blind'], [17.54, 'flats']], 2: [[0.2, 'blind'], [6.6, 'flats'], [13, 'flats'], [19.4, 'flats'], [19.7, 'blind']] },
  plain: [['N', 0, null, -0.8, 4.4, 0, 0xbdb29a], ['E', 0, null, -0.8, 4.4, 0, 0xbdb29a]],
  panes: [['N', 0.6, 3.4, 0.3, 2.9, 0.05, BIG, SMALL], ['N', 4, 7.4, 0.3, 2.9, 0.05, BIG, SMALL], ['N', 8, 10, 0.3, 2.8, 0.05, SHOP, SMALL], ['N', 10.8, 14.8, 0.3, 2.75, 0.05, BIG, CAFE, 2], ...each(4, (k) => [['N', 9.2, 10.9, 5.4 + 3.05 * k, 6.9 + 3.05 * k, 0.04, WINDOW, 0, 1, k + 1]]), ['E', 4.5, 8.5, 0.3, 2.9, 0.05, BIG, SMALL], ['E', 12, 13.6, 0.1, 2.6, 0.05, DOOR]],
  boxes: [['N', 3, 17.5, -0.7, 0.14, 0, 1, 0xc9c5ba], ['N', 3, 17.5, 0.14, 0.27, 0, 0.6, 0xd2cec3], ['N', 10.5, 15.1, 3.2, 4.25, 0, 0.22, 0xe9e4da], ['N', 10.45, 10.75, -0.6, 3.2, 0, 0.14, 0x8d2f36], ['N', 14.85, 15.15, -0.6, 3.2, 0, 0.14, 0x8d2f36], ['N', 15.2, 17.54, 3, 3.75, 0, 0.16, 0x232427], ['N', 7.5, 7.9, -0.8, 4.3, 0, 0.16, 0xa99e86], ['N', 14.2, 15.1, 4.75, 5.4, 0, 0.35, 0xdadad4]],
  cloths: [['N', 10.6, 15, 3.18, 0.9, 0.45, 0x8f2c36], ['N', 0.5, 3.6, 3.4, 1, 0.5, 0xd8d2c0]],
  boards: [['N', 10.55, 15.05, 3.25, 4.2, 0.25, 'name', 0.35], ['N', 15.25, 17.5, 0.28, 2.98, 0.06, 'dark', 0.08], ['N', 8, 10, 2.95, 3.6, 0.05, 'shade']],
  pictures: {
    name: plate(420, 88, '#ece6dc', [['Sugar Mama', 0.52, 'brush', 66, '#c2384c']]),
    dark: less(0.55, [200, 236, (g, w, h) => { ground(g, w, h, '#1b1c1f'); for (const x of [0.05, 0.53]) (g.fillStyle = '#3b4043'), g.fillRect(w * x, h * 0.06, w * 0.42, h * 0.86), (g.fillStyle = 'rgba(210,220,220,.14)'), g.fillRect(w * (x + 0.08), h * 0.06, w * 0.12, h * 0.86); strokes(g, w * 0.1, h * 0.4, w * 0.32, 2, 14, '#c8d63a'); }]),
    shade: [120, 40, roller('#8f8a7c', '#6d695e')],
  },
  glows: [['N', 12.8, 1.3, 3.2, 2.9, 2, 1.5]],
};

const GREY = 0x56585c;
const market = {
  name: 'odos-zografou market', at: [3480, 200], seed: 16255, levels: 6, gf: 6, fh: 3, back: 0, first: 1, sun: true, paint: 0xcbc3b0, slab: [0.3, 0xd6d1c5], worn: 0.25, flats: { rail: 'bars', iron: 0x8c8a84, cloth: 0x8d949b, stripes: false },
  ring: [[10.9, -26.3, 0], [17.8, -18.1, 2], [10.8, -11.9, 2], [19.4, -1.6, 0], [8.4, 8.2, 1], [-7.1, -10.4, 1]],
  frames: { N: { wall: 4 }, W: { wall: 5 } },
  street: [['orange', 'N', 13.6, 1.5, 0.75], ['orange', 'N', 20.2, 1.5, 0.75]],
  storeys: { 4: [[0.3, 'blind'], [8.2, 'flats'], [16, 'flats'], [23.9, 'flats', { cloth: 0xd8d3c6 }], [24.21, 'blind']], 5: [[0.3, 'blind'], [8, 'flats'], [15.9, 'flats'], [23.7, 'flats'], [24.02, 'blind']] },
  plain: [['N', 0, 14.6, -0.8, 6, 0, 0x4b4d50], ['N', 14.6, null, -0.8, 6, 0, 0xc4bba6], ['W', 0, 15, -0.8, 6, 0, 0xc4bba6], ['W', 15, null, -0.8, 6, 0, GREY]],
  panes: [['N', 6.2, 13.8, 0.05, 2.25, 0.05, BIG, MARKET, 3], ['N', 15.4, 19.6, 0.4, 2.7, 0.05, BIG, CAFE, 2], ['N', 20.2, 23.8, 0.4, 2.7, 0.05, BIG, CAFE, 2], ['N', 15.6, 17.4, 3.9, 5.3, 0.04, WINDOW, 0, 1, 1], ['N', 20.8, 22.6, 3.9, 5.3, 0.04, WINDOW, 0, 1, 1]],
  boxes: [
    ['N', 0, 14.5, 3.3, 5.85, 0, 0.75, GREY], ['W', 17, 24.02, 3.3, 5.84, 0, 0.6, GREY], ...each(22, (k) => [['N', 0.35 + 0.65 * k, 0.4 + 0.65 * k, 3.34, 5.8, 0.75, 0.78, 0x494b4f]]), ['N', 3.4, 10.6, 3.78, 3.9, 0.78, 0.84, 0xb3262f],
    ['N', 14.45, 14.85, -0.8, 5.95, 0, 0.14, 0xb5ac97], ['N', 15.1, 24, -0.6, 0.5, 0.75, 1.1, 0xb9a77c], ['N', 0.5, 5.8, 2.35, 2.75, 0, 0.05, 0x7b766c],
  ],
  hedges: [['N', 15.3, 23.8, 0.95, 1.15]],
  cloths: [['N', 15.1, 24, 3.75, 1.4, 0.9, 0xe2ded4]],
  boards: [['N', 0.05, 14.45, 5.2, 5.85, 0.8, 'vines'], ['N', 2.4, 11.4, 3.95, 5.4, 0.83, 'name', 0.6], ['N', 7.4, 11.2, 3.4, 3.75, 0.8, 'cheap', 0.3], ['N', 6.6, 9.6, 2.35, 3.1, 0.06, 'greek', 0.15], ['N', 0.5, 5.9, 0.05, 2.25, 0.05, 'shut'], ['W', 18.4, 23.4, 4.1, 5.1, 0.65, 'side', 0.4]],
  pictures: {
    name: [690, 122, (g, w, h) => { ground(g, w, h, '#56585c'), (g.fillStyle = '#dcdcd8'), g.beginPath(), g.arc(66, 61, 58, 0, 7), g.fill(), (g.fillStyle = '#8b8d90'), g.beginPath(), g.arc(66, 61, 49, 0, 7), g.fill(), (g.fillStyle = '#eeeeea'), g.beginPath(), g.arc(66, 61, 44, 0, 7), g.fill(), says(g, 'I', 44, 63, 20, 'plain', 60, '#c62a33', 900), says(g, 'M', 74, 63, 52, 'plain', 56, '#2b4a94', 900), says(g, 'MARKET IN', 420, 66, 520, 'plain', 98, '#cf2832', 900); }],
    // they hang from the first balcony over the sign
    vines: [560, 26, (g, w, h) => { ground(g, w, h, '#56585c'); const r = dice(77); for (let k = 0; k < 420; k++) { const x = w * r(), low = h * (0.35 + 0.6 * Math.abs(Math.sin(x / 31) * Math.cos(x / 13))); (g.fillStyle = ['#41572f', '#587540', '#6d8a4c', '#36492a'][k % 4]), g.beginPath(), g.ellipse(x, low * r(), 4.5, 3, 3 * r(), 0, 7), g.fill(); } }],
    cheap: plate(300, 28, '#2b4a94', [['...για φθηνά ψώνια', 0.52, 'plain', 21, '#f2f2f0']]),
    greek: [250, 62, (g, w, h) => { ground(g, w, h, '#2272b4'), (g.fillStyle = '#eef2f5'); for (let k = 0; k < 4; k++) g.fillRect(8, 10 + k * 12, 62, 6); (g.fillStyle = '#2272b4'), g.fillRect(8, 8, 26, 24), (g.fillStyle = '#eef2f5'), g.fillRect(18, 8, 6, 24), g.fillRect(8, 17, 26, 6), strokes(g, 86, 14, 150, 2, 22, '#eef2f5'); }],
    shut: less(0.5, [300, 122, roller('#55565a', '#46474b')]), side: plate(400, 80, '#ecebe6', [['MARKET IN', 0.53, 'plain', 66, '#cf2832']]),
  },
  glows: [['N', 10, 1.4, 3.6, 2.5, 2.4, 2.1], ['N', 19.5, 1.6, 3, 2.7, 2, 1.2]],
};

const ICE = 0x9db7c6;
const service = {
  name: 'odos-zografou service', at: [3460, 200], seed: 20357, levels: 5, gf: 5.4, fh: 3.05, back: 0, first: 1, sun: true, paint: 0xd8cfb6, slab: [0.4, ICE], worn: 0.2, flats: { rail: 'bars', iron: 0xe4e2da, cloth: 0xd3a63c, stripes: false },
  ring: [[-12.6, 3.7, 2], [-11.6, 1.9, 2], [-14.6, 0.1, 0], [-11.2, -8.6, 1], [0.2, -6.3, 1], [4.8, -1.3, 1], [-2.7, 10.7, 0]],
  frames: { P: { wall: 3 }, V: { wall: 4 }, Q: { wall: 5 } },
  storeys: { 3: [[0.3, 'blind'], [5.8, 'flats'], [11.3, 'flats'], [11.63, 'blind']], 4: [[0.2, 'blind'], [6.6, 'flats'], [6.79, 'blind']], 5: [[0.3, 'blind'], [7, 'flats'], [13.8, 'flats'], [14.15, 'blind']] },
  plain: [['P', 0, null, -0.8, 5.4, 0, 0xd6cfbd], ['V', 0, null, -0.8, 5.4, 0, 0xd9d3c2], ['Q', 0, null, -0.8, 5.4, 0, 0xd6cfbd]],
  panes: [
    ['V', 0.1, 1.35, 0.5, 2.8, 0.05, SHOP, OFFICE], ['V', 0.1, 1.35, 3, 4.8, 0.05, SHOP, OFFICE], ['V', 5.65, 6.7, 3, 4.8, 0.05, SHOP, OFFICE], ['V', 5.65, 6.7, 0.6, 2.5, 0.05, SHOP, SMALL],
    ['P', 0.5, 2.6, 3.2, 4.8, 0.04, WINDOW, 0, 1, 1], ['P', 3.2, 5.2, 3.2, 4.8, 0.04, WINDOW, 0, 1, 1], ['P', 5.8, 7.8, 0.9, 2.4, 0.05, SHOP, OFFICE], ['P', 2.8, 4.8, 0.9, 2.4, 0.05, SHOP, OFFICE], ['P', 8.8, 11, 3, 4.8, 0.05, BIG, OFFICE], ['P', 8.8, 11, 0.6, 2.5, 0.05, BIG, OFFICE],
    ['Q', 0.6, 4, 0.3, 4.6, 0.05, BIG, OFFICE, 1], ['Q', 4.6, 8, 0.3, 4.6, 0.05, BIG, OFFICE, 1], ['Q', 9.4, 10.8, 0, 2.5, 0.05, DOOR],
  ],
  boxes: [
    ['V', 1.45, 1.95, -0.8, 2.75, 0, 0.12, 0xecebe4], ['V', 5.05, 5.55, -0.8, 2.75, 0, 0.12, 0xecebe4], ...[['V', 5.6, 6.75, 2.5], ['V', 5.6, 6.75, 0.52]].map(([f, a, z, y]) => [f, a, z, y, y + 0.08, 0.05, 0.1, 0xd8c52f]), ['V', 5.6, 5.68, 0.52, 2.55, 0.05, 0.1, 0xd8c52f], ['V', 6.67, 6.75, 0.52, 2.55, 0.05, 0.1, 0xd8c52f],
    ['P', 0.2, 8.2, 2.6, 2.9, 0, 0.9, ICE], ['Q', 4.1, 4.5, -0.8, 5.35, 0, 0.12, 0xa89f8c],
  ],
  rails: [['P', 0.25, 8.15, 2.9, 0.9, 0.86, 'bars', 0xe4e2da]],
  boards: [['V', 1.75, 5.3, 3.45, 4.95, 0.09, 'name', 0.15], ['V', 1.35, 5.75, 2.72, 3.42, 0.15, 'cars', 0.15], ['V', 1.98, 5.02, 0.02, 2.7, 0.06, 'shop', 0.06]],
  pictures: {
    name: less(0.8, plate(390, 165, '#17191b', [['SERVICE', 0.32, 'plain', 88, '#eceae4'], ['AIR CONDITION', 0.76, 'plain', 56, '#eceae4']])),
    cars: [440, 70, (g, w, h) => { ground(g, w, h, '#e9e8e4'), says(g, 'SERVICE ΑΥΤΟΚΙΝΗΤΩΝ', w / 2, h * 0.22, w * 0.92, 'plain', 25, '#c23a33', 800), (g.fillStyle = '#c23a33'), g.fillRect(w * 0.49, h * 0.42, 5, h * 0.5), strokes(g, 24, h * 0.46, w * 0.42, 3, 13, '#5a6f9a'), strokes(g, w * 0.53, h * 0.46, w * 0.42, 3, 13, '#5a6f9a', dice(8)); }],
    shop: less(0.6, [260, 230, (g, w, h) => { ground(g, w, h, '#1f2021'), (g.fillStyle = '#7d2b2a'), g.fillRect(0, 0, w, h * 0.12), (g.fillStyle = '#36383a'), g.fillRect(w * 0.1, h * 0.2, w * 0.8, h * 0.55), (g.fillStyle = '#c9cfc8'), g.fillRect(w * 0.3, h * 0.24, 40, 4), g.fillRect(w * 0.6, h * 0.24, 40, 4), (g.fillStyle = '#585c60'), g.beginPath(), g.roundRect(w * 0.26, h * 0.56, 126, 44, 12), g.fill(), g.beginPath(), g.roundRect(w * 0.34, h * 0.42, 86, 40, 12), g.fill(), (g.fillStyle = '#141516'), g.fillRect(w * 0.38, h * 0.46, 66, 22); }]),
  },
  glows: [['V', 3.5, 1.2, 3, 1.8, 1.8, 1.6]],
};

const xergia = {
  name: 'odos-zografou xergia', at: [3624, 369], seed: 6342, levels: 3, gf: 4.6, fh: 3.05, back: 0, first: 1, sun: true, paint: 0xced09f, slab: [0.36, 0xe4e2da], worn: 0.1, flats: { rail: 'bars', iron: 0xb9bcb8, cloth: false },
  ring: [[-5.2, -5.8, 0], [14.5, -22.7, 1], [24.3, -10.9, 1], [4.6, 6, 1]],
  frames: { N: { wall: 3 }, E: { wall: 2 } },
  storeys: { 3: [[0.2, 'blind'], [5, 'flats'], [9.4, 'flats', { tint: 0x9d978d }], [15.1, 'flats'], [15.34, 'blind']], 2: [[0.3, 'blind'], [8.6, 'flats'], [17.2, 'flats'], [25.7, 'flats'], [25.96, 'blind']] },
  plain: [['N', 0, null, -0.8, 4.6, 0, 0xd9d5c8], ['E', 0, null, -0.8, 4.6, 0, 0xc3c795]],
  panes: [['N', 0.5, 4.2, 0.55, 2.7, 0.55, BIG, BAKERY, 2], ['N', 4.6, 6.2, 0.3, 2.7, 0.55, SHOP, BAKERY], ['N', 6.7, 8.6, 0.05, 2.7, 0.05, BIG, BAKERY], ['N', 9.6, 14.2, 0.1, 2.75, 0.05, BIG, OFFICE, 3]],
  boxes: [
    // the white glass room of the bakery stands before its wall
    ['N', 0.1, 6.5, -0.7, 0.5, 0, 0.5, 0xdedbd2], ['N', 0.1, 6.5, 2.7, 2.95, 0, 0.62, 0xecebe6], ...[0.1, 4.2, 6.2].map((u) => ['N', u, u + 0.36, 0.5, 2.7, 0, 0.62, 0xecebe6]), ['N', 0.1, 6.5, -0.7, 0.14, 0.5, 0.9, 0xd2cfc6],
    ['N', 0.1, 8.95, 3.2, 4.45, 0, 0.25, 0xc9782f], ['N', 9.1, 15.1, 3.2, 4.5, 0, 0.25, 0xe8e8e6], ['N', 14.4, 15.3, -0.8, 3.2, 0, 0.12, 0xd9c24a], ['N', 9, 9.4, -0.8, 3.2, 0, 0.12, 0xd9d5c8],
  ],
  cloths: [['N', 0.1, 9, 3.2, 1.5, 0.4, 0xd9d3c4, 0.28], ['N', 9.2, 14.4, 3.18, 0.7, 0.35, 0xe4e2da]],
  boards: [['N', 0.15, 8.9, 3.25, 4.4, 0.28, 'bread', 0.4], ['N', 9.15, 15.05, 3.25, 4.45, 0.28, 'school', 0.3], ['N', 9.7, 14.2, 2.1, 2.7, 0.08, 'red', 0.2]],
  pictures: {
    bread: less(0.85, [660, 87, (g, w, h) => { const f = g.createLinearGradient(0, 0, w, 0); f.addColorStop(0, '#c26f2a'), f.addColorStop(1, '#dd9445'), (g.fillStyle = f), g.fillRect(0, 0, w, h), says(g, 'ΧΩΡΙΑΤΙΚΟ', w * 0.12, h * 0.34, w * 0.18, 'plain', 20, '#5a2d12'), says(g, 'ΨΩΜΙ', w * 0.12, h * 0.64, w * 0.12, 'plain', 20, '#5a2d12'), says(g, 'ΞΕΡΓΙΑ', w * 0.48, h * 0.42, w * 0.3, 'plain', 42, '#4c2510', 800), strokes(g, w * 0.36, h * 0.76, w * 0.26, 1, 11, '#7a4018'); for (const [x, y, a] of [[0.84, 0.5, -0.4], [0.9, 0.62, -0.3], [0.95, 0.45, -0.5]]) (g.fillStyle = '#e9c48a'), g.beginPath(), g.ellipse(w * x, h * y, 30, 13, a, 0, 7), g.fill(), (g.strokeStyle = '#b87d3c'), (g.lineWidth = 2), g.stroke(); }]),
    // the name of the teacher that stands under it is left out
    school: less(0.85, [560, 114, (g, w, h) => { ground(g, w, h, '#eeeeec'), says(g, 'ΣΧΟΛΗ ΟΔΗΓΩΝ', w * 0.52, h * 0.25, w * 0.62, 'plain', 44, '#2a4c9a', 800), (g.fillStyle = '#c4333a'), g.fillRect(14, 12, 40, 34), says(g, 'L', 34, 30, 30, 'plain', 32, '#ffffff', 800), strokes(g, w * 0.12, h * 0.5, w * 0.76, 1, 34, '#c4333a'), strokes(g, w * 0.08, h * 0.72, w * 0.84, 1, 16, '#2a4c9a'), strokes(g, w * 0.1, h * 0.86, w * 0.8, 1, 18, '#c4333a', dice(11)); }]),
    red: [300, 40, (g, w, h) => { ground(g, w, h, '#2a2224'), strokes(g, 12, 12, w - 24, 1, 34, '#d3383c'); }],
  },
  glows: [['N', 4, 1.8, 3.6, 3, 2.2, 1.4], ['N', 12, 1.2, 2.6, 2.2, 2, 1.8]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '30_26': { 5659: beauty, 22854: clay }, '31_27': { 1379: kafeneio, 1378: pharmacy, 1377: curtains, 10980: parkhouse, 10975: sugar, 16255: market, 20357: service }, '32_28': { 6342: xergia } };
