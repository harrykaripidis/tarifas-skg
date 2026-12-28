// Π. Κυριάκου with Αναστάσιου Τσόχα in Αμπελόκηποι, beside the stadium. Measured on Mapillary 745370270013156, 149471531029346, 4641646095938650, 464023385307087, 761588648224238 (July 2022), 362642372604834 and 793773835095031 (May 2022),
// and on 443390190821273, 2244617582343710, 1126541711514505, 3092157924374152, 998092344396310 and 627249085043627 (November 2021) for what trees and cars hid later.
// The map has a tower on the low café house and a low house where the tower is: here they are as the photos show them.
import { BIG, CAFE, DOOR, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [1776, -1220];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const slats = (col, dark) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2); };
/** Letters that nobody can read, since what stands on these walls is not to be repeated. */
const scrawl = (g, r, x, y, wide, high, col, thick) => {
  (g.strokeStyle = col), (g.lineWidth = thick), (g.lineJoin = 'round'), g.beginPath();
  for (let a = x; a < x + wide; a += high * 0.62) { g.moveTo(a, y + high * r() * 0.3); for (let k = 0; k < 4; k++) g.lineTo(a + high * 0.5 * r(), y + high * r()); }
  g.stroke();
};

const YELLOW = 0xe6d3a0, GREY = 0x76787c, WINE = '#2c1719';
/** Wine-red frames with a boarded foot. */
const front = (bars) => (g, w, h) => {
  ground(g, w, h, WINE); const b = w / bars;
  for (let k = 0; k < bars; k++) {
    const f = g.createLinearGradient(k * b, 0, (k + 1) * b, h); f.addColorStop(0, '#56605f'), f.addColorStop(0.5, '#1c1f20'), f.addColorStop(1, '#33302c');
    (g.fillStyle = f), g.fillRect(k * b + 7, h * 0.05, b - 14, h * 0.17), g.fillRect(k * b + 7, h * 0.26, b - 14, h * 0.4);
    (g.strokeStyle = '#160b0c'), (g.lineWidth = 3), g.strokeRect(k * b + 12, h * 0.72, b - 24, h * 0.2);
  }
};
function lattice(g, w, h) {
  ground(g, w, h, '#4d3820'); (g.strokeStyle = '#b99a66'), (g.lineWidth = 3);
  for (let x = 0; x < w; x += 17) for (let y = 0; y < h; y += 17) g.strokeRect(x, y, 17, 17), g.beginPath(), g.arc(x + 8.5, y + 8.5, 5, 0, 7), g.stroke();
}
function grille(g, w, h) {
  ground(g, w, h, '#d9d2bd'); (g.fillStyle = '#5c6664'), g.fillRect(w * 0.08, h * 0.2, w * 0.4, h * 0.42), g.fillRect(w * 0.52, h * 0.2, w * 0.4, h * 0.42);
  (g.strokeStyle = 'rgba(240,238,228,.8)'), (g.lineWidth = 1.5), g.beginPath(); for (let x = -h; x < w; x += 12) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h); g.stroke();
}
function cooler(g, w, h) {
  ground(g, w, h, '#dcdad2'); (g.fillStyle = '#3b3e40'), g.beginPath(), g.arc(w * 0.42, h * 0.5, h * 0.38, 0, 7), g.fill();
  (g.strokeStyle = '#a9aaa6'), (g.lineWidth = 2); for (const k of [0.12, 0.22, 0.32]) g.beginPath(), g.arc(w * 0.42, h * 0.5, h * k, 0, 7), g.stroke();
}
const stockholm = {
  name: 'kyriakou-tsocha stockholm', at: AT, seed: 32193, levels: 4, gf: 5, fh: 3.1, back: 0, first: 1, sun: true, paint: YELLOW, slab: [0.24, 0xdccfae],
  ring: [[1.7, 5, 1], [12.76, 6.96, 2], [8.8, 22.6, 2], [21.7, 25.9, 2], [18.8, 36, 2], [13.5, 34.3, 0], [-4.4, 30, 1]],
  frames: { N: { wall: 0 }, W: { wall: 6 } },
  flats: { rail: 'bars', iron: 0xb9b8b0, cloth: 0xd2bb98, stripes: false },
  storeys: { 0: [[0.8, 'blind'], [8.4, 'flats'], [11.23, 'blind']], 6: [[0.5, 'blind'], [5.3, 'flats'], [9.3, 'blind'], [17.6, 'flats'], [19.7, 'blind'], [25.68, 'flats']] },
  plain: [['N', 0, null, -0.8, 5, 0, GREY], ['W', 0, 12.4, -0.8, 5, 0, GREY], ['W', 12.4, null, -0.8, 5, 0, YELLOW]],
  panes: [
    ['N', 3.4, 5.6, 0, 2.7, 0.05, DOOR, CAFE], ['N', 5.9, 8.3, 0.1, 2.7, 0.05, BIG, CAFE], ['N', 8.6, 10.7, 0.1, 2.7, 0.05, BIG, CAFE],
    ...[0, 1, 2].flatMap((k) => [['N', 9.1, 10.3, 6 + 3.1 * k, 7.5 + 3.1 * k, 0.04, WINDOW, 0, 1, k + 1], ['W', 6.6, 7.9, 6 + 3.1 * k, 7.5 + 3.1 * k, 0.04, WINDOW, 0, 1, k + 1]]),
    ['W', 4.95, 8.4, 0, 2.9, 0.05, BIG, CAFE, 2], ['W', 12.8, 15.5, 3.7, 4.5, 0.05, SHOP, 0, 2], ['W', 16.2, 18.3, 0, 2.6, 0.05, DOOR],
    ['W', 20.6, 21.8, 2.9, 4.8, 0.04, WINDOW, 0, 1, 1], ['W', 23.7, 24.9, 2.9, 4.8, 0.04, WINDOW, 0, 1, 1],
  ],
  boxes: [
    ['N', 3, 3.35, -0.8, 3.2, 0, 0.14, 0x77797c], ['N', 5.62, 5.88, -0.8, 2.9, 0, 0.12, 0xb3a687], ['N', 8.32, 8.58, -0.8, 2.9, 0, 0.12, 0xb3a687], ['N', 10.75, 11.2, -0.8, 5, 0, 0.12, 0x77797c],
    ['N', 1.3, 2.2, 3.75, 4.45, 0, 0.4, 0xd5d3cb], ['N', 2.5, 3.3, 3.75, 4.45, 0, 0.4, 0xd5d3cb],
    ...[4.72, 8.72, 12.35, 15.85].map((u) => ['W', u, u + 0.12, -0.8, 4.9, 0, 0.12, 0x6c6f72]), ['W', 19.45, 19.57, -0.8, 5, 0, 0.12, 0x8f8b7c],
    ['W', 15, 15.8, 3.2, 3.8, 0, 0.4, 0xd5d3cb], ['W', 18.5, 19.4, 0, 1.6, 0, 0.35, 0xc3c1b8], ['W', 15.98, 19.44, 2.7, 2.95, 0, 0.3, 0xd6c79c], ['W', 22.4, 23.1, -0.8, 3, 0, 0.12, 0xd9b45f],
    ['N', 0, 11.23, 14.3, 14.6, 0, 0.5, 0xdccfae], ['W', 0, 25.68, 14.31, 14.59, 0, 0.5, 0xdccfae],
    // the yard of the little church next door, where the map has this house going on
    ['N', -3.7, -0.05, -0.6, 0.9, -0.5, -0.15, 0xa3967e],
  ],
  rails: [['N', -3.7, -0.1, 0.9, 1.1, -0.3, 'bars', 0x26272a], ['W', 20.4, 22, 2.85, 0.95, 0.4, 'bars', 0xa5aaa8], ['W', 23.5, 25.1, 2.85, 0.95, 0.4, 'bars', 0xa5aaa8]],
  cloths: [['N', 3.1, 7.2, 3.25, 0.95, 0.6, 0x6d6c6b], ['N', 7.3, 11.2, 3.25, 0.95, 0.6, 0x747371], ['W', 1, 8.5, 3.2, 1.5, 0.45, 0x5d5c5d], ['W', 0.7, 5.1, 7.95, 1.5, 1.2, 0xe3d6bd], ['W', 0.7, 5.1, 11.05, 1.5, 1.2, 0xe0cfb0], ['W', 9.6, 17.3, 11.05, 1.5, 0.9, 0xd6c3a2], ['N', 1, 8.2, 11.05, 1.5, 0.8, 0xdcb99a]],
  boards: [
    ['N', 0.3, 2.85, 0, 3.05, 0.06, 'kyriakou-tsocha garage'], ['N', 3.5, 4.7, 3.55, 4.75, 0.05, 'kyriakou-tsocha cooler'], ['N', 4.95, 6.1, 3.55, 4.75, 0.05, 'kyriakou-tsocha cooler'],
    ['N', 9.7, 10.7, 3.45, 3.8, 0.18, 'kyriakou-tsocha stockholm', 0.35], ['W', 0.15, 1.05, 3.45, 3.8, 0.1, 'kyriakou-tsocha stockholm', 0.35], ['W', 11.2, 12.1, 3.4, 3.72, 0.1, 'kyriakou-tsocha stockholm', 0.35],
    ['W', 1.15, 4.65, 0, 2.9, 0.06, 'kyriakou-tsocha front3', 0.12], ['W', 8.95, 12.25, 0, 3.2, 0.06, 'kyriakou-tsocha front3', 0.12],
    ['W', 12.7, 15.7, 0, 3.1, 0.06, 'kyriakou-tsocha grille'], ['W', 16, 19.4, 3, 4.95, 0.06, 'kyriakou-tsocha lattice'],
    ['W', 19.8, 22.3, 0, 2.7, 0.06, 'kyriakou-tsocha garage'], ['W', 23.2, 25.5, 0, 2.7, 0.06, 'kyriakou-tsocha garage'],
  ],
  pictures: {
    'kyriakou-tsocha garage': [180, 200, slats('#dedcd4', '#bdbbb3')], 'kyriakou-tsocha cooler': [110, 110, cooler], 'kyriakou-tsocha front3': [330, 290, front(3)],
    'kyriakou-tsocha stockholm': plate(200, 70, '#17181a', [['STockHoLM', 0.54, 'plain', 34, '#f1f0ea']]), 'kyriakou-tsocha grille': [240, 240, grille], 'kyriakou-tsocha lattice': [272, 156, lattice],
  },
  street: [['clear', 'N', 7, 3, 5, 'tree'], ['mulberry', 'N', 7.35, 1.25, 1], ['mulberry', 'N', -0.9, 1.2, 0.9]],
  glows: [['N', 7, 1.4, 3, 3, 2, 1.2], ['W', 6.6, 1.2, 3, 2.6, 2, 1]],
};

const CREAM = 0xf1ebe0, PLASTER = 0xb5aea3;
function greenShut(g, w, h) {
  ground(g, w, h, '#8f8a80'); const r = dice(9); (g.fillStyle = '#d9d7ce'), g.fillRect(w * 0.04, h * 0.05, w * 0.42, h * 0.34), g.fillRect(w * 0.72, h * 0.05, w * 0.22, h * 0.34);
  scrawl(g, r, w * 0.08, h * 0.12, w * 0.32, h * 0.12, '#4a4c4c', 3), scrawl(g, r, w * 0.75, h * 0.18, w * 0.14, h * 0.14, '#222', 4);
  (g.fillStyle = '#17332a'), g.fillRect(0, h * 0.44, w, h * 0.56), scrawl(g, r, w * 0.05, h * 0.5, w * 0.88, h * 0.22, '#b7cdbf', 5);
}
const dark = (g, w, h) => { ground(g, w, h, '#55514a'); (g.fillStyle = '#1d1e1e'); for (const x of [0.05, 0.54]) g.fillRect(w * x, h * 0.08, w * 0.41, h * 0.9); (g.fillStyle = '#2f302e'); for (const x of [0.24, 0.73]) g.fillRect(w * x, h * 0.08, 5, h * 0.9); };
function daily(g, w, h) {
  (g.fillStyle = '#e6dfd2'), g.fillRect(0, 0, w, h), (g.fillStyle = '#1b1819'), g.beginPath(), g.arc(w / 2, h / 2, w * 0.49, 0, 7), g.fill();
  (g.strokeStyle = '#d8c3bb'), (g.lineWidth = 3), g.beginPath(), g.arc(w / 2, h / 2, w * 0.4, 0, 7), g.stroke(), g.beginPath(), g.arc(w / 2, h * 0.42, w * 0.24, 3.3, 6.1), g.stroke();
  (g.fillStyle = '#1b1819'), g.fillRect(w * 0.05, h * 0.42, w * 0.9, h * 0.22), says(g, 'Daily Dose', w / 2, h * 0.53, w * 0.86, 'brush', h * 0.21, '#f3ece6'), says(g, 'coffee', w / 2, h * 0.77, w * 0.3, 'plain', h * 0.06, '#d8c3bb');
}
const motto = plate(190, 170, '#17181a', [['All you need is', 0.2, 'brush', 25, '#eceae4'], ['love and your', 0.4, 'brush', 25, '#eceae4'], ['daily dose', 0.6, 'brush', 25, '#eceae4'], ['of caffeine', 0.8, 'brush', 25, '#eceae4']]);
const dose = {
  name: 'kyriakou-tsocha dose', at: AT, seed: 185, levels: 2, gf: 4.7, fh: 3.9, back: 0, first: 9, paint: CREAM, slab: [0.24, 0xf1ece2], worn: 0.12,
  ring: [[9.2, -21.2, 2], [16.3, -19.1, 2], [15.6, -17.6, 0], [12.2, -2.1, 1], [5.47, -3.65, 1], [4.67, -4.86, 1]],
  frames: { K: { wall: 3 }, C: { wall: 4 }, W: { wall: 5 } },
  storeys: { 3: [[6.9, 'blind']], 4: [[1.45, 'blind']], 5: [[16.96, 'blind']] },
  plain: [['W', 0, 10.6, -0.8, 4.7, 0, PLASTER, 0.7], ['W', 10.6, null, -0.8, 4.7, 0, CREAM], ['C', 0, null, -0.8, 4.7, 0, CREAM], ['K', 0, null, -0.8, 4.7, 0, 0xd8d1c5, 0.5]],
  panes: [
    ['W', 11.4, 12.7, 0.1, 4, 0.05, SHOP, CAFE], ['W', 12.8, 15.1, 0.1, 4, 0.05, BIG, CAFE], ['K', 0.5, 1.8, 1.4, 3.5, 0.05, SHOP, CAFE], ['K', 3.9, 5, 0, 2.6, 0.05, DOOR],
    ['W', 2.6, 4.6, 5.6, 7.3, 0.04, WINDOW, 0, 1, 1], ['W', 6.4, 8.4, 5.6, 7.3, 0.04, WINDOW, 0, 1, 1], ['W', 14.2, 16.2, 4.95, 7.4, 0.04, WINDOW, 0, 1, 1], ['K', 1, 2.8, 4.95, 7.4, 0.04, WINDOW, 0, 1, 1], ['K', 4.2, 5.6, 5.6, 7.3, 0.04, WINDOW, 0, 1, 1],
  ],
  boxes: [
    ['W', 10.6, 11.3, -0.8, 4.65, 0, 0.14, 0xeee9df], ['W', 15.2, 16.9, -0.8, 1.35, 0, 0.08, 0xeee9df], ['K', 1.95, 6.9, -0.8, 1.1, 0, 0.06, 0xb9b2a6],
    ['W', 13.6, 16.96, 4.5, 5.35, 0, 1.1, 0xf1ece2], ['K', 0, 3, 4.5, 5.35, 0, 1.1, 0xf1ece2],
    ['W', 0, 16.96, 8.5, 8.85, 0, 0.3, 0xf1ece2], ['K', 0, 6.9, 8.51, 8.84, 0, 0.3, 0xf1ece2], ['W', 13.6, 16.96, 7.9, 8.1, 0, 1.2, 0x8c8478],
  ],
  // the balcony goes round the corner in one bend
  rounds: [['W', 16.96, -0.6, 1.7, 4.51, 5.34, 0xf1ece2, -10, 110], ['W', 12.3, -0.1, 0.45, 6.6, 6.62, 0x5f6b6b, -90, 90]],
  rails: [['W', 13.6, 16.96, 5.35, 0.4, 1.05, 'bars', 0x9a9a96], ['K', 0, 3, 5.35, 0.4, 1.05, 'bars', 0x9a9a96]],
  cloths: [['W', 2.2, 8.8, 7.5, 1.3, 0.8, 0x6b6e71], ['K', 3.8, 6.6, 7.5, 1.3, 0.8, 0x85868a]],
  boards: [
    ['W', 5.4, 10.5, 0, 3.6, 0.06, 'kyriakou-tsocha shut'], ['W', 0.5, 5, 0, 3.5, 0.06, 'kyriakou-tsocha dark'], ['W', 15.3, 16.75, 3, 4.45, 0.16, 'kyriakou-tsocha daily', 0.25],
    ['W', 13.2, 14.8, 0.15, 1.5, 0.1, 'kyriakou-tsocha motto', 0.1], ['W', 15.45, 15.85, 1.95, 2.35, 0.1, 'kyriakou-tsocha taf', 0.1],
  ],
  pictures: { 'kyriakou-tsocha shut': [408, 288, greenShut], 'kyriakou-tsocha dark': [270, 210, dark], 'kyriakou-tsocha daily': [190, 190, daily], 'kyriakou-tsocha motto': motto, 'kyriakou-tsocha taf': plate(50, 50, '#b98a4e', [['taf', 0.5, 'plain', 24, '#3a2716']]) },
  street: [
    ['clear', 'W', 9, 2, 9, 'tree'], ['mulberry', 'W', 13.6, 1.1, 0.85], ['mulberry', 'W', 10.6, 1.1, 1], ['mulberry', 'W', 6.6, 1.1, 1.05], ['mulberry', 'W', 2.4, 1.1, 1.05],
    ['mulberry', 'K', 0.6, 1, 0.7], ['orange', 'K', 3, 1, 1.1], ['orange', 'K', 5.8, 1, 1.1],
  ],
  glows: [['W', 13.4, 1.3, 3, 2.6, 2, 1.2]],
};

const tower = {
  name: 'kyriakou-tsocha tower', at: AT, seed: 184, levels: 6, gf: 3.8, fh: 3, back: 0, first: 1, sun: true, paint: 0xeae0c4, slab: [0.24, 0xefe8d6],
  ring: [[25, 0.7, 1], [12.2, -2.1, 0], [15.6, -17.6, 2], [28.4, -14.9, 0]], frames: { K: { wall: 0 } },
  flats: { rail: 'ornate', iron: 0xd9d6cc, cloth: false }, storeys: { 0: [[0.3, 'blind'], [6.6, 'flats'], [12.8, 'flats'], [13.1, 'blind']] },
  plain: [['K', 0, null, -0.8, 3.8, 0, 0xe2d6b2]],
  panes: [['K', 1, 2.6, 0.3, 2.6, 0.05, SHOP, SMALL], ['K', 3.5, 5.4, 0.3, 2.6, 0.05, BIG, SMALL], ['K', 6.4, 8, 0, 2.6, 0.05, DOOR], ['K', 9, 12, 0.3, 2.6, 0.05, BIG, SMALL, 2]],
  boards: [], pictures: {},
  boxes: [...[0.9, 1.5, 2.1, 2.75, 3.3].map((y) => ['K', 0, 0.9, y, y + 0.04, 0, 0.03, 0xb7ab8a]), ['K', 0.2, 5.8, -0.6, 0.6, 0.1, 0.6, 0x8a4a38]],
};

const SCHOOL = 0xe8e8e4, BLUE = 0x34508f, FIELD = '#1c5a37';
/** The painted wall of the supporters: shields, wreaths and caps in white on green, its words left as strokes. */
const mural = (seed, n) => (g, w, h) => {
  ground(g, w, h, FIELD); const r = dice(seed), b = w / n;
  for (let k = 0; k < n; k++) {
    const x = b * (k + 0.5), y = h * 0.46, a = Math.min(b * 0.36, h * 0.3), kind = (k + seed) % 4; (g.lineWidth = 4), (g.strokeStyle = '#e9efe9'), (g.fillStyle = '#e9efe9');
    if (kind === 0) scrawl(g, r, x - b * 0.42, h * 0.12, b * 0.8, h * 0.28, '#e9efe9', 7), [0, 1, 2, 3].forEach((j) => { (g.fillStyle = j % 2 ? '#131715' : '#dfe6df'), g.beginPath(), g.arc(x + b * (j - 1.5) * 0.22, h * 0.66, h * 0.12, 0, 7), g.fill(), g.stroke(); });
    else {
      g.beginPath();
      if (kind === 1) g.moveTo(x - a, y - a), g.lineTo(x + a, y - a), g.quadraticCurveTo(x + a, y + a * 0.7, x, y + a * 1.3), g.quadraticCurveTo(x - a, y + a * 0.7, x - a, y - a); else g.arc(x, y, a * 1.1, 0, 7);
      (g.fillStyle = kind === 3 ? '#dfe6df' : '#143d27'), g.fill(), g.stroke();
      if (kind === 2) for (let j = 0; j < 22; j++) (g.fillStyle = '#e9efe9'), g.beginPath(), g.ellipse(x + a * 1.25 * Math.cos(j * 0.285), y + a * 1.25 * Math.sin(j * 0.285), 7, 3, j * 0.285, 0, 7), g.fill();
      if (kind === 3) (g.fillStyle = '#14201a'), g.beginPath(), g.arc(x, y, a, 0, 7), g.fill();
      (g.fillStyle = '#e9efe9'), g.beginPath(), g.ellipse(x, y - a * 0.08, a * 0.6, a * 0.55, 0, 0, 7), g.fill(), g.fillRect(x - a * 0.3, y + a * 0.3, a * 0.6, a * 0.42);
      (g.fillStyle = '#14201a'); for (const s of [-1, 1]) g.beginPath(), g.ellipse(x + s * a * 0.25, y, a * 0.17, a * 0.14, s * 0.4, 0, 7), g.fill();
      g.beginPath(), g.moveTo(x, y + a * 0.14), g.lineTo(x - a * 0.08, y + a * 0.32), g.lineTo(x + a * 0.08, y + a * 0.32), g.fill(); for (const s of [-0.18, -0.06, 0.06, 0.18]) g.fillRect(x + s * a - 1, y + a * 0.44, 3, a * 0.28);
      if (kind === 3) g.beginPath(), g.ellipse(x + a * 0.1, y - a * 0.52, a * 0.8, a * 0.26, -0.15, 0, 7), g.fill(), g.stroke();
      scrawl(g, r, x - b * 0.4, h * 0.82, b * 0.72, h * 0.12, '#dfe8df', 5);
    }
  }
};
/** The end wall: a pale painting of a grey trunk with a yellow fruit and a small bird, and scribbles as high as a hand reaches. */
function trunk(g, w, h) {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#dfe0d8'), f.addColorStop(0.45, '#dccfc6'), f.addColorStop(0.62, '#a9cdbd'), f.addColorStop(1, '#d9d2c6'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = '#8fc4b2'), g.beginPath(), g.moveTo(w * 0.5, h * 0.66), g.lineTo(w, h * 0.55), g.lineTo(w, h * 0.68), g.lineTo(0, h * 0.77), g.lineTo(0, h * 0.7), g.fill();
  const t = g.createLinearGradient(w * 0.2, 0, w * 0.55, 0); t.addColorStop(0, '#8f9087'), t.addColorStop(0.5, '#5f635c'), t.addColorStop(1, '#a3a297'), (g.fillStyle = t), g.fillRect(w * 0.22, 0, w * 0.3, h * 0.78);
  (g.fillStyle = '#c9a34a'), g.beginPath(), g.ellipse(w * 0.4, h * 0.55, w * 0.15, h * 0.07, -0.5, 0, 7), g.fill(), (g.fillStyle = '#e6dcb6'), g.beginPath(), g.ellipse(w * 0.43, h * 0.58, w * 0.12, h * 0.045, -0.5, 0, 7), g.fill();
  (g.fillStyle = '#3f6a86'), g.beginPath(), g.ellipse(w * 0.49, h * 0.62, w * 0.035, h * 0.03, 0.3, 0, 7), g.fill(), g.fillRect(w * 0.5, h * 0.605, w * 0.06, 3);
  const r = dice(23); for (let k = 0; k < 15; k++) scrawl(g, r, w * 0.02 + w * 0.7 * r(), h * (0.79 + 0.16 * r()), w * 0.22, h * 0.035, ['#2f6b4a', '#26302c', '#4b8a6a', '#5a3f7a'][k % 4], 2);
}
const rows = (f, L, from = 1) => [1, 2, 3].filter((k) => k >= from).map((k) => [f, 0.6, L - 0.6, 5.4 + 3.4 * (k - 1), 7.4 + 3.4 * (k - 1), 0.04, WINDOW, 0, Math.max(2, Math.round(L / 1.9)), k]);
const school = {
  name: 'kyriakou-tsocha school', at: AT, seed: 32174, levels: 4, gf: 4.4, fh: 3.4, back: 0, first: 9, paint: SCHOOL, slab: [0.24, 0xdededa],
  // the storeys stand back behind a terrace: the ring is theirs, and the ground floor before them is a box
  ring: [[-64.5, -7.9, 1], [-43.3, -2.8, 2], [-42.7, -5.2, 1], [-24.1, -0.6, 2], [-25.4, 4.7, 1], [-11.1, 8.1, 1], [-13.6, 20.3, 1], [-18.8, 41.1, 2], [-28.4, 38.8, 2], [-22.9, 16.2, 2], [-58, 7.6, 2], [-68.4, 50, 2], [-80, 47.2, 2], [-69.4, 4, 2], [-67.5, 4.4, 1]],
  frames: { A: { wall: 0 }, P: { wall: 2 }, N: { wall: 4 }, E: { wall: 5 }, B: { wall: 6 }, Z: { wall: 14 } },
  storeys: { 0: [[21.8, 'blind']], 2: [[19.15, 'blind']], 4: [[14.7, 'blind']], 5: [[12.45, 'blind']], 6: [[21.44, 'blind']], 14: [[12.66, 'blind']] },
  plain: ['A', 'P', 'N', 'E', 'B', 'Z'].map((f) => [f, 0, null, -0.8, 4.4, 0, f === 'E' ? 0xd9d2c6 : f === 'P' ? 0x1c5a37 : SCHOOL]),
  panes: [
    ...rows('N', 14.7), ...rows('A', 21.8), ...rows('B', 21.44), ...rows('Z', 12.66), ['A', 1, 20.8, 1.2, 3.2, 0.05, BIG, 0, 8], ['B', 1, 20.4, 1.2, 3.2, 0.05, BIG, 0, 8],
    ...[1, 2, 3].map((k) => ['P', 0.4, 4.8, 5.4 + 3.4 * (k - 1), 7.4 + 3.4 * (k - 1), 0.04, WINDOW, 0, 3, k]), ...[1, 2, 3].map((k) => ['P', 15.4, 18.8, 5.4 + 3.4 * (k - 1), 7.4 + 3.4 * (k - 1), 0.04, WINDOW, 0, 2, k]), ['P', 15.6, 18.8, 0, 3.4, 0.05, BIG, 0, 3],
  ],
  boxes: [
    ['N', -2.9, 14.7, -0.8, 4.4, 0, 2.95, 0x1c5a37], ['N', -2.92, 14.72, 4.4, 5.3, 0, 3.1, SCHOOL],
    ...[0, 1, 2, 3, 4, 5, 6, 7].map((k) => ['N', 0.1 + 2.03 * k, 0.4 + 2.03 * k, 4.4, 14.6, 0, 0.35, SCHOOL]), ['N', 0, 14.7, 14.4, 14.9, 0, 0.6, SCHOOL], ['N', 0, 14.7, 7.7, 8.4, 0, 0.3, SCHOOL], ['N', 0, 14.7, 11.1, 11.8, 0, 0.3, SCHOOL],
    ['P', 5.6, 9.4, 4.4, 15.8, 0, 0.9, 0xdfdfdb], ['P', 5.6, 9.4, 12.4, 14, 0.9, 0.95, 0x9da0a6], ['P', 14.6, 19.1, 3.7, 5.2, 0, 2.6, 0x9da0a6], ['P', 14.8, 15.1, -0.8, 3.7, 2.2, 2.5, SCHOOL], ['P', 18.7, 19, -0.8, 3.7, 2.2, 2.5, SCHOOL],
    ['P', 0, 19.15, 14.6, 14.9, 0, 0.3, SCHOOL], ['E', 0, 12.45, 14.6, 14.85, 0, 0.15, SCHOOL],
  ],
  rails: [['N', -2.8, 14.6, 5.3, 0.8, 2.95, 'bars', BLUE], ['P', 14.2, 19, 0, 1.8, 2.7, 'bars', BLUE]],
  boards: [
    ['N', -2.85, 5.9, 0, 4.1, 3, 'kyriakou-tsocha mural1'], ['N', 5.9, 14.65, 0, 4.1, 3, 'kyriakou-tsocha mural2'], ['P', 0.1, 7.2, 0, 4.1, 0.06, 'kyriakou-tsocha mural2'], ['P', 7.2, 14.1, 0, 4.1, 0.06, 'kyriakou-tsocha mural3'],
    ['E', 0.1, 12.35, 0, 11.6, 0.06, 'kyriakou-tsocha trunk'], ['P', 10.4, 11.9, 4.6, 14, 0.06, 'kyriakou-tsocha glass'], ['P', 12.2, 13.7, 4.6, 14, 0.06, 'kyriakou-tsocha glass'],
  ],
  pictures: {
    'kyriakou-tsocha mural1': [600, 280, mural(4, 3)], 'kyriakou-tsocha mural2': [600, 280, mural(5, 4)], 'kyriakou-tsocha mural3': [480, 280, mural(6, 3)], 'kyriakou-tsocha trunk': [420, 398, trunk],
    'kyriakou-tsocha glass': [60, 376, (g, w, h) => { ground(g, w, h, '#2c4a8c'); (g.fillStyle = '#5f7dba'); for (let y = 2; y < h; y += 14) for (let x = 2; x < w; x += 14) g.fillRect(x, y, 10, 10); }],
  },
  street: [
    ['clear', 'N', 4.3, 6.8, 1.5, 'tree'], ['mulberry', 'N', -0.5, 4.2, 0.8], ['mulberry', 'P', 1.7, 1.2, 0.9], ['mulberry', 'P', 6.4, 1.2, 1], ['mulberry', 'P', 13, 1.2, 0.9], ['mulberry', 'E', -1.6, 1.8, 0.8],
  ],
};

const RAW = 0x9c958a;
const green = (w, h, lines) => plate(w, h, '#e9efe8', lines);
function betting(g, w, h) { ground(g, w, h, '#77806f'), says(g, 'Πάμε', w * 0.2, h * 0.2, w * 0.25, 'brush', h * 0.2, '#e6e8de'), says(g, 'ΣΤΟΙΧΗΜΑ', w * 0.54, h * 0.46, w * 0.78, 'plain', h * 0.27, '#e6e8de', 800), (g.fillStyle = '#4c6a63'), g.fillRect(0, h * 0.7, w, h * 0.3), says(g, 'ΘΥΡΑ 7', w * 0.55, h * 0.86, w * 0.4, 'plain', h * 0.17, '#dfe6de'); }
function gates(g, w, h) {
  ground(g, w, h, '#6d6a62'); const r = dice(31);
  for (let k = 0; k < 5; k++) (g.fillStyle = ['#7d7d74', '#75503b', '#83867b', '#6b5a4b', '#7a8078'][k]), g.fillRect((w * k) / 5 + 3, h * 0.1, w / 5 - 6, h * 0.9), scrawl(g, r, (w * k) / 5 + 10, h * 0.25, w / 5 - 34, h * 0.14, '#23312b', 4), scrawl(g, r, (w * k) / 5 + 10, h * 0.5, w / 5 - 38, h * 0.22, ['#1c1e1d', '#b9c4ba'][k % 2], 6);
  (g.fillStyle = '#6b3a28'), g.fillRect(0, 0, w, h * 0.09);
}
const turnstile = (g, w, h) => { ground(g, w, h, '#26282a'); (g.fillStyle = '#a3a6a4'); for (let y = 8; y < h; y += 14) g.fillRect(w * 0.12, y, w * 0.76, 4); (g.fillStyle = '#6e716e'), g.fillRect(0, 0, w * 0.1, h), g.fillRect(w * 0.9, 0, w * 0.1, h); };
const stars = (g, w, h) => { ground(g, w, h, '#16241f'); const r = dice(12); for (let k = 0; k < 50; k++) (g.fillStyle = '#cfd8d2'), g.fillRect(w * r(), h * 0.7 * r(), 2, 2); (g.fillStyle = '#5f6f66'), g.beginPath(), g.ellipse(w * 0.6, h, w * 0.5, h * 0.25, 0, 0, 7), g.fill(); };
// the long side bends a little, as the stand does
const RING = [[-11.1, -117.1, 1], [4.6, -112.2, 1], [8.9, -105.5, 1], [12.5, -95.8, 1], [13.7, -85.3, 1], [9.6, -67.15, 1], [5, -49.1, 1], [-0.1, -31.2, 1], [-6.8, -22.2, 1], [-11.3, -17, 1], [-20.3, -11.4, 1], [-37.9, -13.8, 1], [-34.4, -28.5, 2], [-26.4, -29, 2], [-20.1, -31.6, 2], [-17.7, -36.4, 2], [-4.9, -86.7, 2], [-6.3, -95.2, 2], [-9.3, -100.5, 2], [-14.1, -104.5, 1]];
const long = RING.slice(0, 12).map(([x, z], k) => Math.hypot(RING[k + 1][0] - x, RING[k + 1][1] - z));
const stand = {
  name: 'kyriakou-tsocha stand', at: AT, seed: 13622, levels: 4, gf: 4, fh: 3.2, back: 0, first: 9, paint: RAW, slab: [0.24, 0x8d877d], worn: 0.6,
  ring: RING, panes: [],
  frames: { ...Object.fromEntries(long.map((_, k) => ['F' + k, { wall: k }])), F19: { wall: 19 } },
  storeys: { ...Object.fromEntries(long.map((L, k) => [k, [[L, 'blind']]])), 19: [[12.95, 'blind']] },
  plain: [...long.map((_, k) => ['F' + k, 0, null, -0.8, 4, 0, 0x8f897f, 0.7]), ['F19', 0, null, -0.8, 4, 0, 0x8f897f, 0.7]],
  // the rim of the stand leans out over the street, with a green rail on it
  boxes: [
    ...long.flatMap((L, k) => [['F' + k, 0, L, 11.6, 13.5 + 0.01 * (k % 2), 0, 1.1, 0xaaa398], ['F' + k, 0, L, 13.5, 14.3 + 0.01 * (k % 2), 0.9, 1, 0x3f8a68], ['F' + k, 0, L, 9.4, 10.9, 0, 0.03, 0x3a3a37]]),
    ...long.flatMap((L, k) => Array.from({ length: Math.max(1, Math.round(L / 5)) }, (_, j) => ['F' + k, 0.3 + (j * L) / Math.max(1, Math.round(L / 5)), 0.85 + (j * L) / Math.max(1, Math.round(L / 5)), 4, 11.6, 0, 0.5, 0xa39c91])),
    ['F7', 5.9, 11.2, -0.6, 3.6, 0, 1.4, 0x6b5143], ['F7', 0, 11.27, 3.75, 3.95, 0, 0.3, 0x6b3a30],
  ],
  boards: [
    ['F8', 0.2, 6.7, 5.5, 9, 0.62, 'kyriakou-tsocha prasini', 0.05], ['F8', 0.3, 6.2, 4.1, 5.1, 0.6, 'kyriakou-tsocha pao', 0.05], ['F8', 1.6, 5.6, 0, 3.8, 0.06, 'kyriakou-tsocha roller'], ['F7', 3, 9.2, 5.4, 8.2, 0.62, 'kyriakou-tsocha betting', 0.05],
    ['F7', 0.3, 3, 0.5, 3.2, 0.06, 'kyriakou-tsocha stars'], ['F7', 4, 5.7, 0, 3.4, 0.06, 'kyriakou-tsocha turnstile'], ['F7', 5.95, 11.15, 0, 3.55, 1.46, 'kyriakou-tsocha gates'],
  ],
  pictures: {
    'kyriakou-tsocha prasini': green(520, 280, [['η ΠΡΑΣΙΝΗ', 0.42, 'plain', 110, '#2c8a57'], ['ΕΦΗΜΕΡΙΔΑ ΟΛΩΝ ΤΩΝ ΠΑΝΑΘΗΝΑΪΚΩΝ', 0.76, 'plain', 22, '#2c8a57'], ['www.prasini.gr', 0.9, 'plain', 28, '#2c8a57']]),
    'kyriakou-tsocha pao': green(470, 80, [['ΠΑΝΑΘΗΝΑΪΚΟΣ Α.Ο.', 0.36, 'plain', 32, '#1f6b42'], ['ΤΜΗΜΑ ΜΕΛΩΝ & ΥΠΟΔΟΜΩΝ', 0.76, 'plain', 18, '#1f6b42']]),
    'kyriakou-tsocha roller': [200, 190, slats('#26352f', '#18221e')], 'kyriakou-tsocha betting': [500, 226, betting], 'kyriakou-tsocha stars': [240, 240, stars], 'kyriakou-tsocha turnstile': [140, 280, turnstile], 'kyriakou-tsocha gates': [520, 355, gates],
  },
  street: [['mulberry', 'F7', 1.3, 3.5, 1.1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '25_22': { 32193: stockholm, 185: dose, 184: tower }, '24_22': { 32174: school }, '25_21': { 13622: stand } };
