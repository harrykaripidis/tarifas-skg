// Ηλία Ηλιού with Ιωάννου Ζυγούρη in Νέος Κόσμος. Measured on Mapillary 848869440186988, 1513346219417468 and 344622947929253 (June 2023), and on 116589930999303, 759792205002097, 740637806929578, 1880318032179303, 381504693844959,
// 5172128932870672, 1618802651822031, 384764053521236, 1668077106861727 and 311225411132649 (February 2022) for the shops, which are shut on the newer ones. See src/world/portrait.js for what the numbers are.
import { BIG, CAFE, CLOTHES, DOOR, OFFICE, PHARMACY, SHOP, SMALL, ground, plate, says } from './draw.js';

const AT = [-521, 1981];
const slats = (col, dark) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2); };
const shutter = (g, w, h) => { slats('#e9e8e2', '#cfcdc6')(g, w, h); (g.strokeStyle = '#f3efe2'), (g.lineWidth = 12), g.strokeRect(0, 0, w, h); };
const french = (g, w, h) => { ground(g, w, h, '#f3efe2'); for (const x of [0.12, 0.53]) (g.fillStyle = '#2b3034'), g.fillRect(w * x, h * 0.07, w * 0.35, h * 0.9), (g.fillStyle = '#cfd0ca'), g.fillRect(w * (x + 0.04), h * 0.09, w * 0.13, h * 0.86), (g.fillStyle = '#f7f5ee'), g.fillRect(w * x, h * 0.66, w * 0.35, 5); };
const disc = (g, x, y, r, col) => { (g.fillStyle = col), g.beginPath(), g.arc(x, y, r, 0, 7), g.fill(); };
/** The little man of coloured balls. */
const man = (g, x, y, s) => {
  for (const [dx, dy, r, col] of [[0, -1, 0.24, '#2f6fc0'], [0, -0.45, 0.3, '#2b50a0'], [0, 0.02, 0.22, '#2b50a0'], [-0.42, -0.62, 0.17, '#4d9a55'], [0.42, -0.62, 0.17, '#4d9a55'], [-0.75, -0.75, 0.13, '#8fae3c'], [0.75, -0.75, 0.13, '#8fae3c'], [-0.3, 0.34, 0.22, '#cf3b2c'], [0.3, 0.34, 0.22, '#cf3b2c'], [-0.52, 0.72, 0.18, '#dd7a2b'], [0.52, 0.72, 0.18, '#dd7a2b'], [-0.68, 1.04, 0.13, '#e2c23a'], [0.68, 1.04, 0.13, '#e2c23a']]) disc(g, x + dx * s, y + dy * s, r * s, col);
};
const scrawl = (g, x, y, w, h, col, n, wide) => { (g.strokeStyle = col), (g.lineWidth = wide), (g.lineCap = 'round'), g.beginPath(), g.moveTo(x, y + h / 2); for (let k = 1; k <= n; k++) g.quadraticCurveTo(x + (w * (k - 0.7)) / n, y + (k % 2 ? -0.2 : 1.2) * h, x + (w * k) / n, y + h * (0.3 + 0.4 * ((k * 7) % 3) / 2)); g.stroke(); };

const BLACK = 0x26272a, CREAM = 0xf0e0bf, SLAB = 0xf0e9da, GREY = 0x4a4b4e;
function poster(g, w, h) { // there is a face on it in the street: here only the hair and the green
  const f = g.createLinearGradient(0, 0, w, 0); f.addColorStop(0, '#1c1512'), f.addColorStop(0.5, '#5f8f22'), f.addColorStop(1, '#8cc63a'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  for (let k = 0; k < 9; k++) (g.strokeStyle = ['#7a2f1c', '#a24a2a', '#4e1c12'][k % 3]), (g.lineWidth = 11), g.beginPath(), g.moveTo(w * (0.1 + 0.035 * k), 0), g.bezierCurveTo(w * (0.02 + 0.05 * k), h * 0.3, w * (0.3 + 0.03 * k), h * 0.45, w * (0.05 + 0.04 * k), h * 0.8), g.stroke();
  (g.fillStyle = '#e9ece6'), g.fillRect(w * 0.56, h * 0.46, w * 0.38, h * 0.26), (g.fillStyle = '#9aa09a'); for (let k = 0; k < 4; k++) g.fillRect(w * 0.6, h * (0.5 + 0.05 * k), w * 0.28, 2);
  (g.fillStyle = '#15120f'), g.fillRect(0, h * 0.78, w, h * 0.22), says(g, "L'ORÉAL", w * 0.7, h * 0.88, w * 0.5, 'plain', h * 0.1, '#f2f0ea');
}
const nova = (g, w, h) => { ground(g, w, h, '#111113'), says(g, 'NOVA', w * 0.42, h * 0.52, w * 0.4, 'plain', h * 0.62, '#f2f2f0', 800); };
const violet = (g, w, h) => { ground(g, w, h, '#5b3aa0'), disc(g, w * 0.5, h * 0.3, w * 0.3, '#d06ab8'), (g.fillStyle = '#e8e2f2'), g.fillRect(w * 0.15, h * 0.6, w * 0.7, h * 0.06), g.fillRect(w * 0.15, h * 0.72, w * 0.5, h * 0.05); };
const doctors = (g, w, h) => { ground(g, w, h, '#f1f0ec'), says(g, 'ΜΑΙΕΥΤΗΡΑΣ - ΧΕΙΡΟΥΡΓΟΣ', w * 0.56, h * 0.25, w * 0.78, 'plain', h * 0.17, '#39393b'), says(g, 'ΓΥΝΑΙΚΟΛΟΓΟΣ', w * 0.56, h * 0.5, w * 0.7, 'plain', h * 0.17, '#39393b'), (g.fillStyle = '#8b8b8b'), g.fillRect(w * 0.25, h * 0.7, w * 0.6, 3), scrawl(g, w * 0.04, h * 0.3, w * 0.09, h * 0.4, '#555', 3, 2); };
const UP = [4.1, 7.1, 10.1];
const S_WINDOWS = [[3.5, 4.7, 1], [7.6, 8.9, 1], [10.8, 11.7, 0], [13.4, 14.6, 2], [17.2, 18.5, 2]], E_WINDOWS = [[2.75, 3.75, 2], [8, 8.9, 2]];
/** Doors on to the balcony. They are open on the first floor alone, higher up every shutter is down. */
const doors = (front, list, from) => UP.flatMap((y, k) => list.filter(([u]) => k < 2 || u > from).map(([a, z, kind]) => [front, a, z, y + (kind ? 0.12 : 1), y + 2.4, 0.05, kind, k]));
const all = [...doors('S', S_WINDOWS, 9), ...doors('E', E_WINDOWS, 0)], open = ([, , , , , , kind, k]) => k === 0 && kind !== 1;
const solair = {
  name: 'iliou-zygouri solair', at: AT, seed: 25206, levels: 3, gf: 4.1, fh: 3, back: 0, first: 1, sun: false, paint: CREAM, slab: [0.2, SLAB],
  ring: [[-2.7, -18.1, 1], [-5, -7.8, 1], [-25.3, -11.7, 0], [-23.6, -20.4, 2], [-16, -18.7, 2], [-15.5, -21, 0]],
  frames: { E: { wall: 0 }, S: { wall: 1 } },
  storeys: { 0: [[10.55, 'blind']], 1: [[20.67, 'blind']] },
  plain: [['E', 0, 9.6, -0.8, 4.1, 0, BLACK], ['E', 9.6, null, -0.8, 4.1, 0, CREAM], ['S', 0, 1.9, -0.8, 4.1, 0, CREAM], ['S', 1.9, 9.7, -0.8, 4.1, 0, 0xe6e5e1], ['S', 9.7, 11.4, -0.8, 4.1, 0, 0xcbbd9f], ['S', 11.4, null, -0.8, 4.1, 0, BLACK]],
  panes: [
    ['E', 2.5, 4.6, 0.1, 2.6, 0.05, SHOP, CLOTHES], ['E', 4.9, 6.8, 0.1, 2.6, 0.05, SHOP, CLOTHES], ['S', 12, 15.7, 0.1, 2.8, 0.05, SHOP, CLOTHES, 2], ['S', 16.2, 19.7, 0.1, 2.8, 0.05, SHOP, CLOTHES, 2],
    ['S', 2.2, 4.8, 0.2, 2.5, 0.05, SHOP, OFFICE], ['S', 5.6, 8.5, 0.2, 2.5, 0.05, SHOP, OFFICE, 2], ['S', 10, 11.2, 0, 2.3, 0.05, DOOR],
  ],
  boxes: [
    // the top floor covers only the half by the corner
    ['S', 8.9, 20.67, 10.1, 13.1, -10.3, 0, CREAM], ['S', 9.6, 13, 13.3, 14.7, -8, -4, CREAM],
    ...[4.1, 7.1, 10.1, 13.1].flatMap((y, k) => [['S', k === 3 ? 8.4 : 2.4, 21.77, y - 0.12, y + 0.08, 0, 1.1, SLAB], ['E', 0, 10.5, y - 0.12, y + 0.08, 0, 1.1, SLAB]]),
    ['S', 1.9, 9.6, 3.86, 3.96, 0, 0.7, GREY],
  ],
  rails: [4.1, 7.1, 10.1, 13.1].flatMap((y, k) => [['S', k === 3 ? 8.4 : 2.4, 21.74, y + 0.08, 0.9, 1.05, 'bars', 0xd9d6cd], ['E', -1.07, 10.45, y + 0.08, 0.9, 1.05, 'bars', 0xd9d6cd]]),
  cloths: [['S', 11.6, 16.4, 3.85, 1.5, 1.15, GREY], ['S', 16.5, 21.2, 3.85, 1.5, 1.15, GREY], ['E', 0.9, 6.1, 3.85, 1.5, 1.15, GREY], ['E', 6.2, 10.2, 3.85, 1.2, 0.6, GREY]],
  boards: [
    ['S', 1.95, 9.25, 2.65, 3.8, 0.12, 'nova', 0.5], ['S', 7.3, 8.3, 0.4, 2.2, 0.1, 'violet', 0.1], ['S', 9.3, 9.65, 2.5, 2.8, 0.06, 'blue'], ['S', 5, 7.1, 4.4, 5.15, 1.12, 'doctors'],
    ['S', 12.6, 14.8, 2.85, 3.6, 0, 'name', 0, 'cloth'], ['S', 17.3, 20.6, 2.85, 3.5, 0, 'hair', 0, 'cloth'], ['E', 1.6, 2.35, 2, 2.35, 0.06, 'small', 0.3], ['E', 7.2, 9.1, 0.35, 2.45, 0.08, 'poster', 0.35],
    ...all.map((d) => [...d.slice(0, 6), open(d) ? 'french' : 'shutter', open(d) ? 0.06 : 0]),
  ],
  pictures: {
    nova: [660, 104, nova], violet: [90, 162, violet], blue: plate(40, 34, '#2b4f9a', [['—', 0.4, 'plain', 20, '#e8ecf4']]), doctors: [250, 90, doctors], poster: [200, 220, poster], shutter: [96, 182, shutter], french: [120, 236, french],
    name: plate(220, 75, '#4a4b4e', [['solair', 0.52, 'plain', 62, '#eeeeea']]), hair: plate(330, 65, '#4a4b4e', [['κομμωτήριο', 0.5, 'plain', 50, '#eeeeea']]), small: plate(90, 42, '#26272a', [['solair', 0.5, 'plain', 32, '#eeeeea']]),
  },
  glows: [['E', 4.6, 1.2, 3, 2.8, 1.8, 1.1], ['S', 15.8, 1.2, 3, 3.4, 1.8, 1.1], ['S', 5.4, 1.2, 3, 3, 1.9, 1]],
  street: [
    // the median belongs to this house because it lies in the same piece of the map
    ['clear', 'S', 17.5, 8, 1.5, 'tree'], ['clear', 'S', 32.5, 12.2, 3.4, 'tree'], ['clear', 'S', 35.9, 10.0, 3.4, 'tree'], ['clear', 'S', 29.2, 14.3, 3.4, 'tree'], ['clear', 'S', 25.8, 16.5, 3.4, 'tree'], ['clear', 'S', 22.5, 18.7, 3.4, 'tree'], ['clear', 'S', 19.1, 20.9, 3.4, 'tree'], ['clear', 'S', 15.8, 23.1, 3.4, 'tree'], ['clear', 'S', 12.4, 25.3, 3.4, 'tree'],
    ['mulberry', 'S', 25.1, 14.7, 1.1], ['mulberry', 'S', 28.2, 13.9, 0.8], ['mulberry', 'S', 22.0, 18.8, 1.1], ['mulberry', 'S', 17.3, 20.3, 1], ['mulberry', 'S', 13.9, 23.9, 1],
    ['bush', 'S', 31.3, 15.0, 0.6], ['bush', 'S', 29.3, 16.3, 0.6], ['bush', 'S', 27.4, 17.5, 0.6], ['bush', 'S', 25.5, 18.8, 0.6], ['bush', 'S', 23.6, 20.0, 0.6], ['bush', 'S', 21.7, 21.3, 0.6], ['bush', 'S', 19.7, 22.6, 0.6], ['bush', 'S', 17.8, 23.8, 0.6], ['bush', 'S', 15.9, 25.1, 0.6], ['bush', 'S', 14.0, 26.4, 0.6], ['bush', 'S', 29.3, 12.0, 0.6], ['bush', 'S', 27.4, 13.3, 0.6], ['bush', 'S', 23.5, 15.8, 0.6], ['bush', 'S', 21.6, 17.0, 0.6], ['bush', 'S', 19.7, 18.3, 0.6], ['bush', 'S', 17.8, 19.6, 0.6], ['bush', 'S', 15.8, 20.8, 0.6], ['bush', 'S', 13.9, 22.1, 0.6], ['bush', 'S', 12.0, 23.4, 0.6],
    ['bush', 'S', 33.2, 13.7, 0.6], ['bush', 'S', 31.2, 10.7, 0.6], ['bush', 'S', 35.1, 12.5, 0.6], ['bush', 'S', 33.1, 9.5, 0.6], ['bush', 'S', 37.0, 11.2, 0.6], ['bush', 'S', 35.1, 8.2, 0.6], ['orange', 'S', 2.9, 2, 0.9], ['orange', 'S', 7.6, 2.1, 0.9], ['orange', 'S', 14, 2.2, 1], ['orange', 'S', 17.4, 2.1, 0.9], ['palm', 'S', 2.6, 3.7, 1.6],
  ],
};

const NAVY = 0x2a2f4c, RAW = 0x85807a;
const garage = (g, w, h) => { const f = g.createLinearGradient(0, 0, w, 0); f.addColorStop(0, '#2b2b30'), f.addColorStop(0.35, '#7d2f36'), f.addColorStop(0.7, '#4f5a3a'), f.addColorStop(1, '#2b2b30'), (g.fillStyle = f), g.fillRect(0, 0, w, h), says(g, 'ΓΕΝΙΚΟ ΣΥΝΕΡΓΕΙΟ', w / 2, h * 0.28, w * 0.86, 'plain', h * 0.32, '#e9e6e0'), says(g, 'ΦΑΝΟΠΟΙΙΑ - ΒΑΦΕΣ ΦΟΥΡΝΟΥ', w / 2, h * 0.68, w * 0.86, 'plain', h * 0.2, '#e0c9a0'); };
const hollow = (g, w, h) => { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#1f1d1c'), f.addColorStop(1, '#4a4540'), (g.fillStyle = f), g.fillRect(0, 0, w, h); };
const navy = {
  name: 'iliou-zygouri navy', at: AT, seed: 25207, levels: 5, gf: 2.7, fh: 3, back: 0, first: 1, sun: true, paint: 0xe0cfa2, slab: [0.28, 0xd6d2ca], flats: { rail: 'ornate', iron: NAVY, cloth: 0x77777c, stripes: false },
  ring: [[-0.9, -27.8, 1], [-2.7, -18.1, 0], [-15.5, -21, 2], [-14.2, -24.8, 2], [-16.7, -25.3, 2], [-15.5, -30.8, 0]],
  frames: { E: { wall: 0 } },
  // the bare frame of a house never finished begins before the map says so
  storeys: { 0: [[0.5, 'blind'], [6.9, 'flats'], [9.87, 'blind', { tint: RAW }]] },
  plain: [['E', 0, 7, -0.8, 2.7, 0, 0xcfccc6], ['E', 7, null, -0.8, 2.7, 0, RAW, 0.5]],
  panes: [], glows: [],
  boxes: [['E', 7, 7.45, -0.8, 14.7, 0, 0.2, RAW], ...[2.9, 5.9, 8.9, 11.9].map((y) => ['E', 7.45, 9.86, y, y + 0.3, 0, 0.5, RAW]), ['E', 4, 4.3, -0.8, 2.7, 0, 0.15, 0xd8d5ce]],
  rails: [['E', 0.5, 6.9, 0, 1.5, 0.5, 'ornate', NAVY]],
  boards: [['E', 0.8, 3.9, 0, 2.3, 0.05, 'hollow'], ['E', 4.5, 6.7, 0, 2.3, 0.05, 'hollow'], ['E', 7.5, 9.8, 0, 2.05, 0.05, 'roller'], ['E', 7.48, 9.84, 2.1, 2.85, 0.24, 'garage'], ...[3.2, 6.2, 9.2, 12.2].map((y) => ['E', 7.5, 9.84, y + 0.02, y + 2.6, 0.05, 'hollow'])],
  pictures: { hollow: [32, 64, hollow], roller: [160, 150, slats('#6d7478', '#535a5e')], garage: [330, 105, garage] },
};

const STONE = 0xc3b79f, PLASTER = 0xab9685, RED = 0xd8161c;
const tags = (g, w, h) => {
  ground(g, w, h, '#806f63'); (g.fillStyle = '#75655b'), g.fillRect(0, h * 0.75, w, h * 0.25);
  for (let k = 0; k < 4; k++) { const x = w * (0.1 + 0.17 * k); (g.fillStyle = '#e6e0da'), g.fillRect(x - 5, h * (0.16 + 0.03 * k) - 5, w * 0.13 + 10, h * 0.24 + 10), (g.fillStyle = '#4a2f33'), g.fillRect(x, h * (0.16 + 0.03 * k), w * 0.13, h * 0.24), scrawl(g, x + 8, h * (0.2 + 0.03 * k), w * 0.09, h * 0.14, '#ab9685', 2, 6); }
  for (const [col, wide] of [['#3b3a3d', 34], ['#9c9b9c', 22]]) scrawl(g, w * 0.3, h * 0.56, w * 0.56, h * 0.26, col, 8, wide);
  scrawl(g, w * 0.04, h * 0.6, w * 0.2, h * 0.16, '#77706c', 5, 4), scrawl(g, w * 0.8, h * 0.42, w * 0.14, h * 0.07, '#5b7d6d', 5, 3);
};
const arch = (g, w, h) => {
  ground(g, w, h, '#c9bfa6'); (g.fillStyle = 'rgba(120,108,88,.35)'); for (let y = 0; y < h; y += 11) g.fillRect(0, y, w, 1.5);
  const hole = () => { g.beginPath(), g.moveTo(w * 0.16, h), g.lineTo(w * 0.16, h * 0.4), g.quadraticCurveTo(w * 0.5, h * 0.08, w * 0.86, h * 0.4), g.lineTo(w * 0.86, h), g.closePath(); };
  hole(), (g.fillStyle = '#2b2d2c'), g.fill(), g.save(), hole(), g.clip(), (g.fillStyle = '#6f807c'), g.fillRect(w * 0.2, h * 0.52, w * 0.28, h * 0.44), g.fillRect(w * 0.52, h * 0.52, w * 0.3, h * 0.44), (g.fillStyle = '#72c22e'), g.fillRect(w * 0.16, h * 0.34, w * 0.7, h * 0.13), scrawl(g, w * 0.24, h * 0.37, w * 0.5, h * 0.06, '#e6f3d6', 9, 4), g.restore();
};
const voda = (text) => (g, w, h) => {
  ground(g, w, h, '#d8161c'), disc(g, h * 0.7, h * 0.5, h * 0.3, '#f6f2f0'), disc(g, h * 0.73, h * 0.56, h * 0.15, '#d8161c');
  if (text) says(g, 'vodafone', w * 0.36, h * 0.5, w * 0.36, 'plain', h * 0.44, '#f6f2f0'), (g.fillStyle = '#f0b0b0'), g.fillRect(w * 0.6, h * 0.25, 2, h * 0.5), says(g, 'Ηλία Ηλιού 67', w * 0.8, h * 0.5, w * 0.32, 'plain', h * 0.3, '#f6f2f0', 500);
};
const cross = (g, w, h) => { ground(g, w, h, '#10201a'), (g.fillStyle = '#39e06a'), g.fillRect(w * 0.36, h * 0.08, w * 0.28, h * 0.84), g.fillRect(w * 0.08, h * 0.36, w * 0.84, h * 0.28); };
const vodafone = {
  name: 'iliou-zygouri vodafone', at: AT, seed: 28169, levels: 6, gf: 4.9, fh: 2.65, back: 0, first: 1, sun: true, paint: STONE, slab: [0.24, 0xb8ad97], worn: 0.3, flats: { rail: 'wall', iron: 0xb8ad97, cloth: 0x8d897f, stripes: false },
  ring: [[2.6, 17.9, 1], [6.8, 28.4, 1], [9.7, 27.1, 1], [9.1, 36.8, 2], [0.3, 35.8, 2], [0.6, 36.5, 0], [-5.4, 41.3, 1], [-14.9, 30, 1], [-10.1, 27.9, 1], [-11.7, 23.8, 1]],
  frames: { E: { wall: 0 }, F: { wall: 1 }, G: { wall: 2 }, W: { wall: 6 }, V: { wall: 7 }, X: { wall: 8 }, N: { wall: 9 }, A: { wall: 9, from: [0, -4.4], to: [15.47, -4.4] }, end: { wall: 9, from: [0, 0], to: [0, -4.4] } },
  storeys: { 0: [[11.31, 'blind', { tint: PLASTER }]], 1: [[3.18, 'blind', { tint: PLASTER }]], 2: [[9.72, 'blind', { tint: PLASTER }]], 7: [[0.4, 'blind'], [5.24, 'flats']], 8: [[4.4, 'blind']], 9: [[5.1, 'flats'], [10.2, 'flats'], [15.47, 'flats']] },
  plain: [['E', 0, 6.4, -0.8, 4.9, 0, PLASTER, 0.5], ['E', 6.4, null, -0.8, 4.9, 0, STONE], ['F', 0, null, -0.8, 4.9, 0, PLASTER, 0.5], ['G', 0, null, -0.8, 4.9, 0, PLASTER, 0.5], ['W', 0, null, -0.8, 4.9, 0, STONE], ['V', 0, null, -0.8, 4.9, 0, 0x8f8a82], ['A', 0, null, -0.8, 4.9, 0, 0x8f8a82], ['end', 0, null, -0.8, 4.9, 0, STONE]],
  panes: [
    ['V', 0.3, 4.9, 0.15, 2.7, 0.05, BIG, OFFICE, 2], ['V', 0.6, 4.8, 3.85, 4.7, 0.05, BIG, OFFICE, 3, 0], ['A', 11.3, 15.2, 0.1, 2.7, 0.05, BIG, OFFICE, 2], ['A', 5.8, 10.4, 0.1, 2.8, 0.05, SHOP, PHARMACY, 2], ['A', 0.6, 5, 0.1, 2.8, 0.05, SHOP, SMALL, 2],
    ['W', 1.5, 5, 0.1, 3, 0.05, SHOP, SMALL, 2], ['W', 8, 11.5, 0.1, 3, 0.05, SHOP, SMALL, 2],
  ],
  boxes: [['N', 0, 15.47, 4.3, 4.9, -0.4, 0, STONE], ['X', 0, 4.4, 4.3, 4.9, -0.3, 0, STONE], ['V', 4.9, 5.2, -0.8, 2.7, 0, 0.1, 0xd0cdc6]],
  rounds: [...[0.6, 5.3, 10, 14.9].map((u) => ['N', u, -0.45, 0.36, -0.6, 4.35, 0xb9ae99]), ['N', 14.9, -0.45, 0.38, -0.6, 2.7, RED]],
  floors: [['N', [[0, 0], [15.47, 0], [15.47, -4.42], [0, -4.42]], 4.88, false, 0x9f9582]],
  boards: [
    ['E', 0.3, 6.3, 0.1, 3.7, 0.05, 'tags'], ['E', 6.6, 10.6, 0, 4.6, 0.06, 'arch', 0.12],
    ['V', 0.02, 5.2, 2.75, 3.75, 0.2, 'voda', 0.6], ['A', 11.2, 15.4, 2.75, 3.75, 0.2, 'red', 0.6], ['A', 5.7, 10.5, 2.9, 3.6, 0.12, 'chemist', 0.6], ['A', 0.5, 5.1, 2.9, 3.6, 0.12, 'lime', 0.4], ['N', 7.2, 8.1, 3.1, 4, 0.1, 'cross', 0.9],
  ],
  pictures: {
    tags: [600, 360, tags], arch: [300, 345, arch], voda: [520, 100, voda(true)], red: [420, 100, voda(false)], cross: [80, 80, cross], chemist: plate(400, 58, '#d9d7cf', [['ΦΑΡΜΑΚΕΙΟ', 0.54, 'plain', 42, '#2c8a48']]), lime: [200, 30, (g, w, h) => { ground(g, w, h, '#72c22e'), scrawl(g, w * 0.2, h * 0.25, w * 0.6, h * 0.5, '#e6f3d6', 11, 3); }],
  },
  glows: [['V', 2.6, 1.3, 3.2, 3, 2.2, 1.2], ['A', 8, 1.3, 3, 3, 2, 1.2]],
};

const CONCRETE = 0xb5ab9b, TAUPE = 0x9c9284, AWNING = 0x46474b;
const opap = (g, w, h) => { ground(g, w, h, '#46474b'), man(g, w * 0.5, h * 0.5, h * 0.33), (g.fillStyle = '#e9e8e4'), g.fillRect(w * 0.06, h * 0.84, w * 0.32, 4), g.fillRect(w * 0.62, h * 0.84, w * 0.32, 4), says(g, 'οπαπ', w * 0.22, h * 0.62, w * 0.24, 'plain', h * 0.27, '#f2f1ec', 800), says(g, 'οπαπ', w * 0.78, h * 0.62, w * 0.24, 'plain', h * 0.27, '#f2f1ec', 800); };
const flag = (g, w, h) => { ground(g, w, h, '#2f62a8'), g.save(), g.translate(w / 2, h * 0.45), g.rotate(-Math.PI / 2), says(g, 'οπαπ', 0, 0, h * 0.6, 'plain', w * 0.6, '#eef2f8', 800), g.restore(); };
const tobacco = (g, w, h) => { ground(g, w, h, '#d9c48e'); (g.strokeStyle = '#6b5630'), (g.lineWidth = 4), g.strokeRect(3, 3, w - 6, h - 6), (g.fillStyle = '#4b3c22'); for (let k = 0; k < 5; k++) g.beginPath(), g.moveTo(w / 2, h * 0.52), g.arc(w / 2, h * 0.52, h * 0.38, Math.PI * (1.02 + 0.2 * k), Math.PI * (1.16 + 0.2 * k)), g.fill(); says(g, 'ΚΑΠΝΟΠΩΛΕΙΟ', w / 2, h * 0.74, w * 0.9, 'plain', h * 0.24, '#33291a'); };
const smear = (g, w, h) => { ground(g, w, h, '#b5ab9b'), scrawl(g, w * 0.1, h * 0.12, w * 0.8, h * 0.1, '#2f2f33', 5, 4), scrawl(g, w * 0.15, h * 0.34, w * 0.7, h * 0.3, '#3a59a8', 6, 4), scrawl(g, w * 0.1, h * 0.78, w * 0.7, h * 0.1, '#2f2f33', 6, 4); };
const opapHouse = {
  name: 'iliou-zygouri opap', at: AT, seed: 28810, levels: 6, gf: 4.7, fh: 2.8, back: 1, first: 1, sun: true, paint: CONCRETE, slab: [0.26, 0xb0a696], worn: 0.3, flats: { rail: 'wall', iron: 0xb0a696, cloth: 0x8b8880, stripes: false },
  ring: [[20, 18.3, 1], [16.7, 17.6, 1], [17, 11, 1], [32.6, 4.1, 2], [32.9, 4.9, 1], [34.6, 4.4, 0], [35.2, 6.5, 0], [34.9, 19.3, 2], [29.7, 19.1, 0]],
  frames: { B: { wall: 0 }, W: { wall: 1 }, N: { wall: 2 }, C: { wall: 4 }, A: { wall: 2, from: [0, -3.5], to: [14.06, -3.5] }, end: { wall: 2, from: [0, 0], to: [0, -3.5] }, D: { wall: 1, from: [3.5, -3], to: [6.6, -3] }, stop: { wall: 1, from: [6.6, -3], to: [6.6, 0] } },
  storeys: { 0: [[3.37, 'blind']], 1: [[3.6, 'flats'], [6.61, 'blind']], 2: [[5.6, 'flats'], [11.3, 'flats'], [17.06, 'flats']], 4: [[1.77, 'blind']] },
  plain: [['B', 0, null, -0.8, 4.7, 0, CONCRETE], ['C', 0, null, -0.8, 4.7, 0, CONCRETE], ['A', 0, null, -0.8, 4.7, 0, TAUPE], ['D', 0, null, -0.8, 4.7, 0, TAUPE], ['end', 0, null, -0.8, 4.7, 0, 0xa8705c], ['stop', 0, null, -0.8, 4.7, 0, CONCRETE]],
  panes: [['A', 0.4, 4.2, 0.1, 2.8, 0.05, SHOP, SMALL, 2], ['A', 5.1, 6.2, 0, 2.3, 0.05, DOOR], ['A', 7.4, 13.4, 0.1, 2.9, 0.05, BIG, CAFE, 3]],
  boxes: [
    ...[0, 2.5, 7, 12.3, 16.46].map((u) => ['N', u, u + 0.55, -0.8, 4.7, -0.6, 0, CONCRETE]), ['N', 0, 17.06, 4.2, 4.7, -0.35, 0, CONCRETE], ['W', 0.6, 6.6, 4.2, 4.7, -0.35, 0, CONCRETE], ['W', 3.3, 4.2, -0.8, 4.2, -0.6, 0, CONCRETE], ['A', 4.6, 6.9, -0.8, 4.2, 0, 0.03, 0xc4ab84],
  ],
  floors: [['N', [[0, 0], [17.06, 0], [17.06, -6.7], [14, -6.7], [14, -3.52], [0, -3.52]], 4.68, false, 0x8c8375]],
  cloths: [['N', 7.4, 12.3, 4.3, 1.4, 2, AWNING], ['W', 0.7, 3.2, 4.3, 1, 1.9, AWNING]],
  boards: [
    ['N', 7.45, 12.25, 2.45, 4.1, 0, 'opap', 0, 'cloth'], ['W', 1, 2.9, 2.5, 4.2, 0, 'man', 0, 'cloth'], ['N', 12.95, 13.55, 0.3, 2.9, 0.25, 'flag'], ['A', 0.3, 4.4, 2.9, 3.5, 0.1, 'books', 0.3],
    ['W', 4.4, 5.9, 2.9, 4.1, -0.2, 'tobacco', 0.1], ['D', 0.1, 3, 0, 2.9, 0.05, 'mesh'], ['W', 3.32, 4.18, 0.1, 2.3, 0.02, 'smear'],
  ],
  pictures: {
    opap: [480, 165, opap], man: [150, 134, (g, w, h) => { ground(g, w, h, '#46474b'), man(g, w / 2, h * 0.5, h * 0.36); }], flag: [66, 286, flag], tobacco: [195, 156, tobacco], mesh: [150, 150, slats('#6b6660', '#4c4843')], smear: [86, 220, smear], books: plate(400, 58, '#c9cfc4', [['ΒΙΒΛΙΟΧΑΡΤΙΚΗ', 0.54, 'plain', 42, '#4a5f50']]),
  },
  glows: [['A', 10.2, 1.3, 3.2, 3.4, 2, 1.2], ['A', 2.3, 1.2, 3, 2.4, 1.9, 1]],
  street: [
    ['clear', 'N', 1, 10, 3.4, 'tree'], ['clear', 'N', 5, 10, 3.4, 'tree'], ['clear', 'N', 9, 10, 3.4, 'tree'], ['clear', 'N', 13, 10, 3.4, 'tree'], ['clear', 'N', 17, 10, 3.4, 'tree'], ['mulberry', 'N', 3.8, 10.4, 1], ['mulberry', 'N', 8, 10, 1.1], ['mulberry', 'N', 13.2, 10.4, 1],
    ['bush', 'N', 0.3, 8.4, 0.6], ['bush', 'N', 2.6, 8.4, 0.6], ['bush', 'N', 4.9, 8.4, 0.6], ['bush', 'N', 7.2, 8.4, 0.6], ['bush', 'N', 9.5, 8.4, 0.6], ['bush', 'N', 11.8, 8.4, 0.6], ['bush', 'N', 14.1, 8.4, 0.6], ['bush', 'N', 16.4, 8.4, 0.6], ['bush', 'N', 0.3, 11.7, 0.6], ['bush', 'N', 2.6, 11.7, 0.6], ['bush', 'N', 4.9, 11.7, 0.6], ['bush', 'N', 7.2, 11.7, 0.6], ['bush', 'N', 9.5, 11.7, 0.6], ['bush', 'N', 11.8, 11.7, 0.6], ['bush', 'N', 14.1, 11.7, 0.6], ['bush', 'N', 16.4, 11.7, 0.6],
  ],
};

const PALE = 0xf6f5f1, MARBLE = 0xcfccc4;
const sky = (g, w, h) => { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#6f9cc6'), f.addColorStop(0.5, '#a4c4de'), f.addColorStop(1, '#5f8fbd'), (g.fillStyle = f), g.fillRect(0, 0, w, h); (g.fillStyle = 'rgba(40,70,105,.55)'); for (let k = 0; k <= 16; k++) g.fillRect((w * k) / 16 - 1, 0, 2, h); g.fillRect(0, h * 0.32, w, 2), g.fillRect(0, h - 3, w, 3); };
const lattice = (g, w, h) => { ground(g, w, h, '#a9b2ac'); (g.fillStyle = 'rgba(70,82,78,.35)'); for (let k = 0; k < 9; k++) g.fillRect(w * ((k * 5) % 12) / 12, h * ((k % 3) / 3), w / 12, h / 3); (g.fillStyle = '#e3e4de'); for (let k = 0; k <= 12; k++) g.fillRect((w * k) / 12 - 2, 0, 4, h); for (let k = 0; k <= 3; k++) g.fillRect(0, (h * k) / 3 - 2, w, 4); };
const parking = (g, w, h) => { ground(g, w, h, '#c98f8a'); [...'PARKING'].forEach((c, k) => says(g, c, w / 2, h * (0.09 + 0.137 * k), w * 0.8, 'plain', h * 0.13, '#1f1a1a', 800)); };
const glass = {
  name: 'iliou-zygouri glass', at: AT, seed: 25197, levels: 6, gf: 4.6, fh: 3.35, back: 0, first: 9, sun: false, paint: PALE, slab: [0.2, PALE],
  ring: [[29, -32.2, 2], [30.5, -36.9, 1], [39.8, -35.6, 1], [44.7, -24.9, 1], [21.1, -15.3, 1], [18.8, -21.2, 1], [21.3, -33.4, 2]],
  // P is the line of the hoarding on posts over the car park, square to the house
  frames: { R: { wall: 1 }, Q: { wall: 2 }, S: { wall: 3 }, C: { wall: 4 }, W: { wall: 5 }, P: { wall: 4, from: [1.21, 13.1], to: [6.08, 0.65] } },
  storeys: { 1: [[9.39, 'blind']], 2: [[11.77, 'blind']], 3: [[25.48, 'blind']], 4: [[6.33, 'blind']], 5: [[12.45, 'blind']] },
  plain: [['R', 0, null, -0.8, 4.6, 0, PALE], ['Q', 0, null, -0.8, 4.6, 0, PALE], ['S', 0, null, -0.8, 4.6, 0, 0x7d8482], ['C', 0, null, -0.8, 4.6, 0, PALE], ['W', 0, null, -0.8, 4.6, 0, PALE, 0.6]],
  panes: [['S', 1.4, 24.4, 0.1, 3.7, 0.05, BIG, OFFICE, 8], ['C', 3.2, 5.2, 0, 3.6, 0.05, BIG, OFFICE], ['C', 3.8, 6.2, 14.9, 17, 0.05, BIG, OFFICE, 3, 4], ...[1, 2, 3, 4].map((k) => ['Q', 1, 10.8, 4.6 + 3.35 * (k - 1) + 0.9, 4.6 + 3.35 * (k - 1) + 2.6, 0.05, BIG, OFFICE, 5, k])],
  boxes: [
    ...[0, 4.9, 9.8, 14.7, 19.6, 24.6].map((u) => ['S', u, u + 0.85, -0.8, 4.1, 0, 0.6, MARBLE]), ['S', 0, 25.48, 4.1, 4.75, 0, 0.7, MARBLE], ['C', 5.3, 6.33, -0.8, 4.1, 0, 0.08, MARBLE], ['S', 0, 25.48, 18, 18.25, 0, 0.3, PALE],
    ...[14.2, 17.6].map((y) => ['W', 3, 8, y, y + 0.35, 0, 0.03, 0x8e9192]),
    ['P', 0, 13.37, 4.8, 7.9, -0.35, 0, 0x4d5f55], ...[0.5, 4.7, 8.6, 12.4].flatMap((u) => [['P', u, u + 0.3, 2.6, 4.8, -0.32, -0.02, 0xb9aaa2], ['P', u - 0.02, u + 0.32, -0.8, 2.6, -0.34, 0, 0xd99a92]]),
  ],
  rails: [['S', 0.1, 25.3, 18.25, 0.9, 0.2, 'bars', 0xb9bcbd]],
  boards: [...[0, 1, 2, 3].map((k) => ['S', 0.5, 25.1, 4.8 + 3.3 * k, 8.08 + 3.3 * k, 0.05, 'sky']), ['S', 0.5, 25.1, 18.3, 21.1, 0.05, 'dusk'], ['C', 4, 6.1, 18, 20.8, 0.05, 'dusk'], ['P', 0.12, 13.25, 4.92, 7.78, 0.03, 'lattice'], ['P', 5.2, 6.1, 1.9, 4.6, 0, 'parking']],
  pictures: { sky: [560, 76, sky], dusk: [32, 32, (g, w, h) => { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#5e666c'), f.addColorStop(1, '#8d989e'), (g.fillStyle = f), g.fillRect(0, 0, w, h); }], lattice: [620, 136, lattice], parking: [90, 270, parking] },
  glows: [],
  street: [['clear', 'C', 8.5, 0.6, 1.5, 'tree']],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '15_34': { 25206: solair, 25207: navy }, '15_35': { 28169: vodafone }, '16_34': { 28810: opapHouse, 25197: glass } };
