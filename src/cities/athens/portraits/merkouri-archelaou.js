// Σπύρου Μερκούρη with Αρχελάου, Εριφύλης, Ερμιόνης and Ξενοκλέους in Παγκράτι. Measured on Mapillary 341171858094978, 3239990596319868, 712697336484537 and 144234791299581 (May 2022), 321325843351570 (February 2022),
// and on 554188988879120, 476387460642501, 150642790662501, 418399606712870, 465458678609650 and 149326860814665 (November 2021) for what trees and cars hid later.
// Awnings and trees hide most of the ground floors south of Ερμιόνης: there only colours are certain, so they carry no names.
import { BIG, CAFE, DOOR, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [1111, 574];
// The olives of the pavement are 'orange' here: a mulberry of the game is bare, and these are green all year.
const RED = '#b3122f';
/** Marks that stand for lettering nobody can read in the photographs. */
const strokes = (g, x, y, w, h, col, n) => { g.fillStyle = col; for (let k = 0; k < n; k++) g.fillRect(x + (w * k) / n, y + (k % 3) * h * 0.12, (w / n) * 0.62, h * (0.7 + 0.1 * (k % 2))); };
const roller = (col, dark) => (g, w, h) => { ground(g, w, h, col); g.fillStyle = dark; for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2.5); };
const lattice = (g, x, y, w, h, col, step) => { g.save(), g.beginPath(), g.rect(x, y, w, h), g.clip(), (g.strokeStyle = col), (g.lineWidth = 1.5), g.beginPath(); for (let k = -h; k < w + h; k += step) g.moveTo(x + k, y), g.lineTo(x + k + h, y + h), g.moveTo(x + k, y), g.lineTo(x + k - h, y + h); g.stroke(), g.restore(); };

/** The hand with its thumb up, and the name. */
const like = (g, x, y, s) => {
  g.fillStyle = '#f4eeee'; g.fillRect(x - s * 1.5, y - s * 0.12, s * 0.28, s * 0.62);
  g.beginPath(), g.moveTo(x - s * 1.15, y - s * 0.1), g.lineTo(x - s * 0.85, y - s * 0.62), g.lineTo(x - s * 0.66, y - s * 0.58), g.lineTo(x - s * 0.72, y - s * 0.14), g.lineTo(x - s * 0.25, y - s * 0.12), g.lineTo(x - s * 0.34, y + s * 0.5), g.lineTo(x - s * 1.15, y + s * 0.5), g.fill();
  says(g, 'Like', x + s * 0.75, y, s * 1.7, 'plain', s * 1.05, '#f4eeee', 800); g.fillStyle = 'rgba(244,238,238,.75)'; g.fillRect(x + s * 0.1, y + s * 0.62, s * 1.3, s * 0.09);
};
const awning = (at, foot) => (g, w, h) => { ground(g, w, h, RED); g.fillStyle = 'rgba(70,0,15,.18)'; for (let k = 1; k < 5; k++) g.fillRect((w * k) / 5, 0, 2, h); like(g, w * at, h * 0.46, h * 0.36); if (foot) says(g, 'ΔΙΑΝΟΜΗ', w * 0.2, h * 0.91, w * 0.3, 'plain', h * 0.12, '#f4eeee'); };
function tyres(g, w, h) {
  ground(g, w, h, '#1d1c1e'); g.fillStyle = '#a81d2b'; g.fillRect(0, 0, w * 0.13, h), g.fillRect(w * 0.88, 0, w * 0.12, h);
  for (let k = 0; k < 5; k++) (g.fillStyle = k % 2 ? '#e8e4dd' : '#d8b23a'), g.fillRect(w * 0.02, h * (0.1 + 0.17 * k), w * 0.09, h * 0.045);
  for (let k = 0; k < 7; k++) (g.strokeStyle = '#d9d6d2'), (g.lineWidth = 5), g.beginPath(), g.arc(w * 0.94, h * (0.09 + 0.135 * k), w * 0.027, 0, 7), g.stroke();
  says(g, 'SVC', w * 0.42, h * 0.12, w * 0.4, 'plain', h * 0.17, '#8d8c8e', 800), says(g, 'ΕΛΑΣΤΙΚΑ', w * 0.45, h * 0.26, w * 0.45, 'plain', h * 0.08, '#b22431');
  g.fillStyle = '#0c0c0e'; g.fillRect(w * 0.15, h * 0.42, w * 0.71, h * 0.58);
  for (const [x, r] of [[0.24, 0.17], [0.73, 0.14]]) (g.strokeStyle = '#3f4144'), (g.lineWidth = h * 0.06), g.beginPath(), g.arc(w * x, h * 0.72, h * r, 0, 7), g.stroke(), (g.strokeStyle = '#a9adb0'), (g.lineWidth = 4), g.beginPath(), g.arc(w * x, h * 0.72, h * r * 0.7, 0, 7), g.stroke();
  for (let k = 0; k < 6; k++) (g.fillStyle = ['#d8b23a', '#e4e2de', '#b3202e'][k % 3]), g.fillRect(w * (0.42 + 0.1 * (k % 2)), h * (0.5 + 0.14 * (k >> 1)), w * 0.08, h * 0.06);
}
const gate = (g, w, h) => { ground(g, w, h, '#77716a'); g.fillStyle = '#1b1c1e'; g.fillRect(w * 0.1, h * 0.24, w * 0.8, h * 0.76); g.fillStyle = '#a32431'; g.fillRect(w * 0.12, h * 0.05, w * 0.76, h * 0.14); strokes(g, w * 0.18, h * 0.08, w * 0.64, h * 0.08, '#efe6e2', 9); g.fillStyle = '#cfcdc6'; for (let k = 0; k <= 9; k++) g.fillRect(w * (0.1 + 0.088 * k), h * 0.26, 3, h * 0.74); for (const y of [0.26, 0.5, 0.74, 0.97]) g.fillRect(w * 0.1, h * y, w * 0.8, 4); };
const passage = (g, w, h) => { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#33302c'), f.addColorStop(0.3, '#121213'), f.addColorStop(1, '#242321'), (g.fillStyle = f), g.fillRect(0, 0, w, h); };

const CREAM = 0xe6d9c0, SALMON = 0xc99580, BROWN = 0x3b2c29;
const cafe = {
  name: 'merkouri-archelaou like', at: AT, seed: 10168, levels: 5, gf: 4.9, fh: 3.2, back: 0, first: 1, paint: CREAM, slab: [0.3, 0xe9e5dc],
  flats: { rail: 'bars', iron: BROWN, cloth: SALMON, stripes: false },
  ring: [[20.9, -25.3, 2], [18.9, -17.1, 0], [10.9, -7.9, 1], [6.4, -10.9, 1], [8.3, -26.7, 0]],
  frames: { S: { wall: 2 }, M: { wall: 3 } },
  storeys: { 2: [[5.4, 'flats']], 3: [[2.2, 'blind'], [9.2, 'flats'], [15.96, 'flats']] },
  plain: [['S', 0, null, -0.8, 4.9, 0, 0x1c1a1b], ['M', 0, 13.5, -0.8, 4.9, 0, 0xa39b8d], ['M', 13.5, null, -0.8, 4.9, 0, 0x1c1a1b]],
  panes: [['S', 0.3, 5.1, 0.1, 3.3, 0.05, BIG, CAFE, 2], ['M', 13.8, 15.7, 0.1, 3.3, 0.05, BIG, CAFE]],
  boxes: [
    ['S', 0, 5.4, 17.45, 17.75, 0, 1.2, 0xe9e5dc], ['M', 2.2, 15.96, 17.46, 17.74, 0, 1.2, 0xe9e5dc],
    ['M', 2.2, 7.1, 4.05, 4.55, 0, 0.5, 0xb01c30],
    ...[[0.3, 1.9], [2.7, 4.6]].flatMap(([a, z]) => [['S', a, z, 1.02, 1.1, 1.6, 2.05, 0xd9a83a], ['S', a + 0.1, a + 0.18, -0.2, 1.02, 1.78, 1.86, 0x222222], ['S', z - 0.18, z - 0.1, -0.2, 1.02, 1.78, 1.86, 0x222222]]),
    ['M', 13.7, 15.4, 1.02, 1.1, 1.5, 1.95, 0xd9a83a], ['M', 13.8, 13.88, -0.2, 1.02, 1.68, 1.76, 0x222222], ['M', 15.2, 15.28, -0.2, 1.02, 1.68, 1.76, 0x222222],
  ],
  rails: [['S', 0, 5.4, 17.75, 0.9, 1.12, 'bars', BROWN], ['M', 2.2, 15.96, 17.75, 0.9, 1.12, 'bars', BROWN]],
  cloths: [['S', 0, 5.4, 4.6, 2.3, 1.7, 0xb3122f], ['M', 12.6, 15.96, 4.6, 2.3, 1.7, 0xb3122f], ['M', 9.4, 15.6, 11.1, 1.6, 0.6, SALMON], ['M', 3, 9, 14.3, 1.6, 0.6, SALMON], ['S', 0.4, 5, 11.1, 1.5, 0.35, SALMON]],
  boards: [
    ['S', 0.03, 5.37, 2.95, 4.55, 0, 'awnS', 0.12, 'cloth'], ['M', 12.63, 15.93, 2.95, 4.55, 0, 'awnM', 0.12, 'cloth'],
    ['M', 2.2, 7.1, 4.06, 4.54, 0.52, 'tyreSign', 0.1], ['M', 2.2, 7.1, 0, 4.05, 0.06, 'tyres', 0.04], ['M', 7.3, 10.7, 0, 3.7, 0.06, 'passage'], ['M', 10.9, 13.3, 0, 3.8, 0.06, 'gate'],
    ['S', 0.05, 2.1, 5.15, 5.85, 1.5, 'dentist'], ['M', 13.8, 15.9, 5.15, 5.85, 1.5, 'dentist'],
  ],
  pictures: {
    awnS: [600, 200, awning(0.68, true)], awnM: [380, 200, awning(0.5, false)], tyres: [480, 400, tyres], passage: [40, 60, passage], gate: [240, 380, gate],
    tyreSign: plate(560, 56, RED, [['ΕΜΠΟΡΙΑ & SERVICE ΕΛΑΣΤΙΚΩΝ', 0.54, 'plain', 34, '#f3ecea']]), dentist: plate(230, 78, '#e4e6e6', [['ΟΔΟΝΤΙΑΤΡΕΙΟ', 0.55, 'plain', 27, '#6d7780']]),
  },
  glows: [['S', 2.7, 1.2, 3.4, 2.8, 2, 1.3], ['M', 14.7, 1.2, 3, 2, 2, 1]],
  street: [
    ['clear', 'S', 4.1, 11.6, 1.5, 'tree'], ['clear', 'M', 2, 5.1, 1.5, 'tree'], ['mulberry', 'M', 2.4, 2.2, 0.9], ['mulberry', 'M', 10.7, 2.2, 1],
    ...[3.6, 5.6, 8.6, 9.7].map((u) => ['bollard', 'M', u, 2.8]), ['scooter', 'M', 12, 2.7, 90], ['scooter', 'M', 13, 2.7, 90],
  ],
};

const GREEN = 0x0d9a68, YELLOW = 0xeadfb6;
const grille = (g, w, h) => { ground(g, w, h, '#143a2c'); lattice(g, 0, 0, w, h, '#a9c4b6', 11); };
const entrance = (g, w, h) => { ground(g, w, h, '#a39a8c'); g.fillStyle = '#20262b'; g.fillRect(w * 0.16, h * 0.14, w * 0.68, h * 0.86); g.fillStyle = '#b9bdbd'; for (const x of [0.16, 0.36, 0.6, 0.81]) g.fillRect(w * x, h * 0.14, 5, h * 0.86); g.fillRect(w * 0.16, h * 0.33, w * 0.68, 5); g.fillStyle = '#2d4f7c'; g.fillRect(w * 0.16, h * 0.94, w * 0.68, h * 0.06); };
const green = {
  name: 'merkouri-archelaou green', at: AT, seed: 10172, levels: 6, gf: 4.9, fh: 3.2, back: 1, first: 1, paint: YELLOW, slab: [0.24, 0xe8dfc4],
  flats: { rail: 'ornate', iron: 0xc9c6bc, cloth: 0x41618a, stripes: false },
  // The map lets it run 4 m on to the empty plot in Αρχελάου.
  ring: [[18.9, -17.1, 2], [29.5, -24.3, 2], [35.8, -14.8, 1], [18.9, -4, 1], [10.9, -7.9, 0]],
  frames: { A: { wall: 2 }, S: { wall: 3 } },
  storeys: { 2: [[1.8, 'flats'], [3.2, 'blind'], [12, 'flats'], [15.8, 'blind'], [19, 'flats'], [20.06, 'blind']], 3: [[1.4, 'blind'], [8.9, 'flats']] },
  plain: [['S', 0, null, -0.8, 4.9, 0, GREEN], ['A', 0, 2.3, -0.8, 4.9, 0, GREEN], ['A', 2.3, null, -0.8, 4.9, 0, YELLOW]],
  panes: [
    ...[[2.5, 4.9], [5.6, 8], [12.1, 14.5], [15.1, 17.5]].map(([a, z]) => ['A', a, z, 1.2, 4.3, 0.04, WINDOW, 0, 1, 1]),
    ...[0, 1, 2, 3].map((k) => ['A', 12.6, 15.2, 4.9 + 3.2 * k, 8.08 + 3.2 * k, 0.04, WINDOW, 0, 1, k + 1]),
  ],
  boxes: [
    ['A', 8.5, 8.9, -0.8, 4.2, 0, 0.35, 0xb3a996], ['A', 11.3, 11.7, -0.8, 4.2, 0, 0.35, 0xb3a996], ['A', 8.3, 11.9, 4, 4.3, 0, 0.5, 0xc6bdab],
    ['S', 6.96, 7.04, -0.2, 2.75, 3.36, 3.44, 0x4a4a48], ['S', 5.5, 8.5, 2.45, 2.72, 1.9, 4.9, 0xe9e4da], ['S', 6.3, 7.7, 2.72, 2.95, 2.7, 4.1, 0xe9e4da],
  ],
  cloths: [['S', 1.2, 5.3, 4.85, 1.7, 1.2, 0xc8604a], ['S', 5.6, 8.9, 4.85, 1.7, 1.2, 0xe2d3b4], ['S', 1.8, 8.5, 14.3, 1.6, 1.2, 0x3f5f8a], ['S', 1.8, 8.5, 17.5, 1.5, 0.5, 0x3f5f8a], ['A', 3.4, 11.6, 8, 1.7, 1.2, 0x5d8078], ['A', 3.4, 11.6, 11.2, 1.6, 0.6, 0x33557f], ['A', 16, 18.8, 11.2, 1.4, 0.7, 0xd9962f], ['A', 16, 18.8, 14.4, 1.4, 0.7, 0xc7a184]],
  boards: [['S', 1.4, 5, 0, 3.4, 0.05, 'shutter'], ['S', 5.5, 8.2, 0, 3.3, 0.05, 'grille'], ['A', 0.4, 1.8, 0, 2.9, 0.05, 'grille'], ['A', 8.9, 11.3, 0, 4, 0.05, 'entrance', 0.06]],
  pictures: { shutter: [200, 190, roller('#0f8a5e', '#0a6545')], grille: [200, 240, grille], entrance: [260, 420, entrance] },
  street: [
    ['clear', 'A', 13, 1.6, 1.5, 'tree'], ['mulberry', 'A', 3.9, 2.3, 0.6], ['mulberry', 'A', 19.4, 2.3, 0.6],
    ['kiosk', 'S', 0.7, 3, 2.4], ['planter', 'S', 8.4, 1.4], ['bush', 'S', 7.4, 1.5, 0.6],
  ],
};

const OCHRE = 0xd8b27c, PALE = 0xe9d5ab;
function school(g, w, h) {
  ground(g, w, h, '#c22a26'); g.fillStyle = '#5a2742'; g.fillRect(0, 0, w * 0.25, h);
  g.lineWidth = h * 0.13; for (const [x, y, r, c] of [[0.09, 0.36, 0.17, '#e9a52c'], [0.09, 0.66, 0.19, '#e9a52c'], [0.17, 0.5, 0.29, '#d8542c']]) (g.strokeStyle = c), g.beginPath(), g.arc(w * x, h * y, h * r, 0, 7), g.stroke();
  says(g, 'νέο φροντιστήριο', w * 0.62, h * 0.52, w * 0.68, 'plain', h * 0.38, '#f6ebe6');
}
const flag = (g, w, h) => { ground(g, w, h, '#c22a26'); g.lineWidth = w * 0.1; for (const [y, r, c] of [[0.35, 0.17, '#e9a52c'], [0.62, 0.21, '#e9a52c']]) (g.strokeStyle = c), g.beginPath(), g.arc(w * 0.5, h * y, w * r, 0, 7), g.stroke(); };
/** Graffiti that means nothing, on the colour of the wall it is on. */
const spray = (seed, blocks) => (g, w, h) => {
  ground(g, w, h, '#cf9f62'); let s = seed; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  if (blocks) for (let k = 0; k < 7; k++) (g.fillStyle = k % 2 ? '#e4ddd0' : '#2c7f80'), g.fillRect(w * (0.14 + 0.09 * k), h * (0.4 + 0.08 * r()), w * 0.075, h * 0.46), (g.strokeStyle = '#20302f'), (g.lineWidth = 3), g.strokeRect(w * (0.14 + 0.09 * k), h * 0.42, w * 0.075, h * 0.44);
  for (let k = 0; k < 11; k++) { (g.strokeStyle = ['#3a2f33', '#9c3a3c', '#4a3557'][k % 3]), (g.lineWidth = 2.5); let x = w * (0.03 + 0.85 * r()), y = h * (0.2 + 0.6 * r()); g.beginPath(), g.moveTo(x, y); for (let j = 0; j < 6; j++) g.quadraticCurveTo(x + 8, y - 26 * r(), (x += 11), y + 16 * (r() - 0.4)); g.stroke(); }
};
const face = (g, w, h) => { spray(77, false)(g, w, h); g.fillStyle = '#4fb0a8'; g.beginPath(), g.ellipse(w * 0.45, h * 0.35, w * 0.2, h * 0.17, -0.3, 0, 7), g.fill(); g.fillStyle = '#e9e6dc'; g.beginPath(), g.ellipse(w * 0.4, h * 0.6, w * 0.13, h * 0.2, 0.3, 0, 7), g.fill(); g.strokeStyle = '#22282a'; g.lineWidth = 4; g.stroke(); };
const four = [0, 1, 2, 3].map((k) => 4.3 + 3.1 * k);
const ochre = {
  name: 'merkouri-archelaou ochre', at: AT, seed: 13723, levels: 5, gf: 4.3, fh: 3.1, back: 0, first: 1, paint: OCHRE, slab: [0.24, 0xe6d6b6],
  flats: { rail: 'ornate', iron: 0x8f8a80, cloth: 0xd8c2b4, stripes: false },
  ring: [[-23.4, -25.3, 0], [-11.3, -25.5, 1], [-12.9, -10, 1], [-25.5, -7.3, 1], [-34.4, -17.7, 0]],
  frames: { M: { wall: 1 }, S: { wall: 2 }, X: { wall: 3 } },
  storeys: {
    1: [[4.9, 'flats', { tint: PALE }], [8, 'blind'], [11.6, 'flats', { tint: PALE }], [13.4, 'blind'], [15.58, 'blind', { tint: 0xd8d2c4 }]],
    2: [[5.2, 'flats', { tint: PALE }], [9.9, 'blind'], [12.9, 'flats', { tint: PALE }]], 3: [[5.4, 'blind'], [13.68, 'flats', { tint: PALE }]],
  },
  plain: [['M', 0, 13.4, -0.8, 4.3, 0, OCHRE], ['M', 13.4, null, -0.8, 4.3, 0, 0xb9b6ab], ['S', 0, null, -0.8, 4.3, 0, OCHRE], ['X', 0, null, -0.8, 4.3, 0, OCHRE]],
  panes: [
    ...[[1.4, 3.9], [5.1, 7.6], [8.4, 10.9]].map(([a, z]) => ['M', a, z, 0.9, 3.95, 0.04, WINDOW, 0, 1, 1]), ...[[1.6, 4.1], [5.8, 8.2], [9.9, 12.4]].map(([a, z]) => ['S', a, z, 0.9, 3.95, 0.04, WINDOW, 0, 1, 1]), ['X', 10.4, 12.8, 0.9, 3.95, 0.04, WINDOW, 0, 1, 1],
    ...four.flatMap((y, k) => [['M', 5.2, 7.7, y, y + 3.08, 0.04, WINDOW, 0, 1, k + 1], ['S', 5.25, 7.5, y, y + 3.08, 0.04, WINDOW, 0, 1, k + 1], ['S', 7.6, 9.85, y, y + 3.08, 0.04, WINDOW, 0, 1, k + 1]]),
    ['M', 13.8, 15.3, 0.1, 3.3, 0.05, SHOP, SMALL],
  ],
  boxes: [
    ['M', 0, 13.4, 16.5, 16.75, 0, 1, 0xe6d6b6], ['S', 0, 12.9, 16.51, 16.74, 0, 1, 0xe6d6b6], ['X', 0, 13.68, 16.5, 16.75, 0, 0.9, 0xe6d6b6],
    // The bus shelter of Σπύρου Μερκούρη.
    ['S', 9.7, 12.4, 2.4, 2.55, 3, 4.3, 0x4c5054], ['S', 9.75, 9.85, -0.2, 2.4, 3.05, 4.2, 0x9fb5ac], ['S', 9.9, 12.35, 0.4, 2.1, 3.03, 3.08, 0x8d9c98], ['S', 12.27, 12.35, -0.2, 2.4, 4.12, 4.2, 0x4c5054], ['S', 10.2, 12, 0.35, 0.45, 3.1, 3.5, 0x55585a],
    ['X', 13, 13.1, 2.9, 3.8, 0.1, 0.8, 0xc22a26], ['S', 0.35, 0.45, 2.9, 3.8, 0.1, 0.8, 0xc22a26],
  ],
  rails: [['M', 0, 13.4, 16.75, 0.95, 0.92, 'ornate', 0x9a948a], ['S', 0, 12.9, 16.75, 0.95, 0.92, 'ornate', 0x9a948a], ['X', 0, 13.68, 16.75, 0.95, 0.82, 'ornate', 0x9a948a]],
  cloths: [['S', 0.3, 5, 10.3, 1.6, 1.4, 0xdcc0b0], ['S', 0.3, 5, 7.2, 1.6, 1.4, 0xdcc0b0], ['M', 8.2, 11.4, 13.4, 1.4, 0.8, 0x3d7a68], ['S', 10.1, 12.7, 10.3, 1.4, 0.4, 0xd6d0c4], ['S', 0.3, 5, 16.45, 1.5, 0.4, 0xd6d0c4]],
  boards: [['S', 1.5, 5, 3.3, 4.02, 0.08, 'school', 0.25], ['S', 4.1, 6, 0.1, 2, 0.07, 'face'], ['M', 3.4, 9, 0.1, 1.8, 0.07, 'spray'], ['X', 9, 11, 0.3, 1.7, 0.07, 'scrawl'], ['X', 12.7, 13.6, 3.1, 4, 0.08, 'flag', 0.2]],
  pictures: { school: [420, 86, school], face: [200, 200, face], spray: [560, 170, spray(9, true)], scrawl: [200, 140, spray(41, false)], flag: [90, 90, flag] },
  street: [
    ['mulberry', 'M', 3.4, 2, 0.7], ['mulberry', 'M', 8.7, 2, 0.9], ['mulberry', 'M', 13.9, 2, 0.9],
    ['orange', 'S', 7, 2, 1.4], ['orange', 'S', 11.2, 1.7, 1.3], ['orange', 'X', 3, 2, 1.4], ['orange', 'X', 7, 2, 1.4],
    ['scooter', 'S', 4.4, 3, 90], ['scooter', 'S', 5.6, 3, 90],
  ],
};

const blue = {
  name: 'merkouri-archelaou blue', at: AT, seed: 5631, levels: 6, gf: 4.5, fh: 3.1, back: 1, first: 1, paint: 0xd9d8d2, slab: [0.24, 0xe4e2db],
  flats: { rail: 'bars', iron: 0xc3c4c2, cloth: 0x35598c, stripes: false },
  ring: [[23.7, 12.3, 1], [24.6, 5.1, 1], [35.5, -1.2, 0], [41.3, 7.1, 2], [38.9, 9.3, 2], [38.8, 13.5, 0]],
  frames: { W: { wall: 0 }, E: { wall: 1 } },
  storeys: { 0: [[6.1, 'flats'], [7.25, 'blind', { tint: 0xa9acad }]], 1: [[6.2, 'flats'], [12.59, 'flats']] },
  plain: [['W', 0, null, -0.8, 4.5, 0, 0x8c867c], ['E', 0, null, -0.8, 4.5, 0, 0x8c867c]],
  panes: [['W', 0.5, 5.8, 0.1, 3, 0.05, BIG, SMALL, 2], ['E', 6.6, 12, 0.1, 3, 0.05, BIG, SMALL, 2], ['E', 3.6, 5.4, 0, 2.8, 0.05, DOOR]],
  boxes: [['W', 0, 6.2, 3.3, 4.2, 0, 0.12, 0x6e2f2b], ['E', 6.3, 12.5, 3.3, 4.2, 0, 0.12, 0x5a4038]],
  cloths: [['W', 0.3, 5.8, 3.25, 1.5, 0.5, 0xe5e0d4], ['W', 0.2, 5.9, 16.7, 1.6, 1.3, 0x35598c], ['E', 6.6, 12.3, 16.7, 1.6, 1.3, 0x35598c], ['E', 6.6, 12.3, 10.5, 1.6, 1.3, 0x35598c], ['E', 6.6, 12.3, 7.4, 1.6, 1.3, 0x3a5e90], ['E', 0.4, 6, 13.6, 1.6, 1.3, 0x35598c]],
  boards: [], pictures: {},
  street: [['orange', 'W', 3.4, 2.3, 1.1], ['orange', 'W', 6.6, 2.3, 1.2]],
};
const grey = {
  name: 'merkouri-archelaou grey', at: AT, seed: 5630, levels: 6, gf: 4.5, fh: 3.1, back: 1, first: 1, paint: 0xa3a29c, slab: [0.24, 0xb9b8b2],
  flats: { rail: 'bars', iron: 0x8c9092, cloth: 0xcf9358, stripes: false },
  ring: [[41.6, 13.7, 2], [41.3, 18.4, 2], [39.3, 18.3, 2], [38.6, 24.9, 0], [22.7, 23.6, 1], [23.7, 12.3, 0]],
  frames: { W: { wall: 4 } },
  storeys: { 4: [[1.3, 'blind'], [5.3, 'flats'], [6.5, 'blind'], [10.4, 'flats'], [11.34, 'blind']] },
  plain: [['W', 0, null, -0.8, 4.5, 0, 0x77736b]],
  panes: [['W', 0.8, 4.8, 0.1, 3.1, 0.05, BIG, CAFE, 2], ['W', 6, 10.6, 0.1, 3.1, 0.05, BIG, SMALL, 2]],
  cloths: [['W', 6.6, 10.3, 16.7, 1.6, 0.9, 0xd9a45f], ['W', 1.4, 5.2, 10.5, 1.5, 0.4, 0xcfa070], ['W', 0.6, 10.8, 3.6, 1.6, 0.5, 0xddd6c6]],
  boards: [], pictures: {},
  street: [['mulberry', 'W', 2, 2.3, 0.85], ['mulberry', 'W', 5.5, 2.3, 0.85], ['mulberry', 'W', 9, 2.3, 0.85]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '22_29': { 10168: cafe, 10172: green, 13723: ochre, 5631: blue, 5630: grey } };
