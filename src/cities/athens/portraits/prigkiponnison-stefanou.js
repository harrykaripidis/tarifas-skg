// Πριγκηποννήσων with Αγίου Στεφάνου. Measured on Mapillary 458503862917477, 1133005430917401, 128065739997262, 114156904779923, 5876020819109021, 140248508728109 and 627006315472003 (August 2022).
// The fronts stand about a metre nearer to the street than on the map; the widths here are corrected for that.
import { BIG, DOOR, OFFICE, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [1090, -2316];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const slats = (g, w, h, col, dark, step) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += step) g.fillRect(0, y, w, 2); };
const scribble = (g, x, y, w, h, col, seed, thick = 3) => {
  const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = thick), (g.lineCap = 'round'), g.beginPath();
  for (let k = 0; k < 6; k++) { const a = x + (w * k) / 6; g.moveTo(a, y + h * r()), g.quadraticCurveTo(a + (w / 6) * r(), y + h * r(), a + w / 7, y + h * r()), g.lineTo(a + w * 0.04, y + h * r()); }
  g.stroke();
};

const GREY = 0x626771, DARK = 0x565b65;
const WORD = 'ΣΚΛΑΒΕΝΙΤΗΣ';
// The word runs over 14 m: two pictures keep it sharp, and the middle letter is painted in both.
const half = (from) => (g, w, h) => { ground(g, w, h, '#565b65'); [...WORD].forEach((c, k) => { const x = ((k + 0.5) * 14.3) / 11 - from; says(g, c, (x * w) / 7.15 + 3, h * 0.56 + 3, 99, 'plain', h * 0.86, '#3a3e46', 800), says(g, c, (x * w) / 7.15, h * 0.56, 99, 'plain', h * 0.86, '#f1f2f0', 800); }); };
const flower = (g, x, y, r, col, eye) => { (g.fillStyle = col); for (let k = 0; k < 6; k++) g.beginPath(), g.ellipse(x + r * 0.55 * Math.cos(k * 1.047), y + r * 0.55 * Math.sin(k * 1.047), r * 0.5, r * 0.26, k * 1.047 + 0.6, 0, 7), g.fill(); (g.fillStyle = eye), g.beginPath(), g.arc(x, y, r * 0.24, 0, 7), g.fill(); };
/** Film on the panes: orange at the foot, a red line, white or a picture above. */
const pane = (g, x, w, h, top) => {
  (g.fillStyle = '#2c2f33'), g.fillRect(x, 0, w, h); const a = x + 4, b = w - 8;
  (g.fillStyle = top), g.fillRect(a, 5, b, h * 0.54), (g.fillStyle = '#b3202a'), g.fillRect(a, h * 0.54, b, h * 0.035), (g.fillStyle = '#e4611f'), g.fillRect(a, h * 0.575, b, h * 0.41);
};
function films(g, w, h) {
  const m = w / 6.4; const sky = g.createLinearGradient(0, 0, 0, h * 0.5); sky.addColorStop(0, '#5f8fb8'), sky.addColorStop(1, '#a9c4d3');
  pane(g, 0, 1.7 * m, h, sky), pane(g, 1.7 * m, 1.45 * m, h, '#c9ccca'), pane(g, 3.15 * m, 1.6 * m, h, '#c9ccca'), pane(g, 4.75 * m, 1.65 * m, h, '#7d9a55');
  (g.strokeStyle = '#4d4a48'), (g.lineWidth = 5), g.beginPath(), g.moveTo(0.4 * m, h * 0.2), g.quadraticCurveTo(0.75 * m, h * 0.2, 0.85 * m, h * 0.32), g.quadraticCurveTo(1.05 * m, h * 0.3, 1.3 * m, h * 0.4), g.stroke();
  says(g, 'supermarket', 3.95 * m, h * 0.3, 1.3 * m, 'plain', h * 0.075, '#8c8f90', 400);
  for (const [x, c] of [[5.25, '#e9e4dc'], [5.95, '#e08a2a']]) (g.fillStyle = c), g.fillRect(x * m, h * 0.3, 0.27 * m, h * 0.2), g.fillRect((x + 0.12) * m, h * 0.17, 0.04 * m, h * 0.14);
}
function melon(g, w, h) { pane(g, 0, w, h, '#5d8a45'); (g.fillStyle = '#e7efe0'), g.beginPath(), g.arc(w * 0.5, h * 0.28, w * 0.35, 0, Math.PI), g.fill(), (g.fillStyle = '#cf3038'), g.beginPath(), g.arc(w * 0.5, h * 0.28, w * 0.3, 0, Math.PI), g.fill(); }
function mark(g, w, h) { pane(g, 0, w * 0.54, h, '#c9ccca'), pane(g, w * 0.54, w * 0.46, h, '#b9b3a5'), flower(g, w * 0.27, h * 0.27, w * 0.09, '#d9541f', '#b3202a'); }
function logo(g, w, h) { slats(g, w, h, '#a81f2c', '#7c1520', 9); (g.fillStyle = '#e8641c'), g.fillRect(w * 0.12, h * 0.3, w * 0.8, h * 0.56), flower(g, w * 0.52, h * 0.58, w * 0.3, '#a81f2c', '#e8641c'); }

const hoop = (F, a, z, o) => [[F, a, z, 0.5, 0.57, o, o + 0.07, 0xd6a11c], [F, a, a + 0.07, -0.2, 0.5, o, o + 0.07, 0xd6a11c], [F, z - 0.07, z, -0.2, 0.5, o, o + 0.07, 0xd6a11c]];
const IRON = { rail: 'wall', iron: 0x4d525c, cloth: false };
const market = {
  name: 'prigkiponnison-stefanou market', at: AT, seed: 21151, levels: 6, gf: 4.4, fh: 3.1, back: 0, first: 1, paint: 0x6c7078, slab: [0.3, 0x4a4f59], flats: IRON,
  ring: [[34.5, -18, 0], [28.5, -5.8, 1], [15, -12.2, 1], [21, -24.5, 0]],
  frames: { M: { wall: 1 }, S: { wall: 2 } },
  storeys: { 1: [[7.4, 'flats'], [14.94, 'flats']], 2: [[6.8, 'flats'], [13.68, 'flats']] },
  plain: [['M', 0, null, -0.8, 4.4, 0, GREY], ['S', 0, null, -0.8, 4.4, 0, GREY]],
  panes: [['M', 8.8, 10.4, 0, 2.8, 0.05, DOOR], ['S', 1, 3, 0, 2.6, 0.05, DOOR]],
  boxes: [
    ['M', 0, 14.94, 3, 4.38, 0, 0.3, DARK], ['S', 0, 11.6, 3, 4.38, 0, 0.3, DARK], ['S', 11.62, 13.66, 2.95, 4.9, 0, 1.15, 0xa81f2c],
    ['M', -0.02, 14.94, 19.9, 20.7, 0.9, 1, GREY], ['S', 0, 13.7, 19.9, 20.7, 0.9, 1, GREY],
    ...hoop('M', -0.4, 0.7, 6), ...hoop('M', 5, 6, 6), ...hoop('M', 6.4, 7.5, 6), ...hoop('M', 9, 10.2, 6),
  ],
  cloths: [['M', 8, 13.8, 13.3, 1.6, 0.7, 0x2c7a63]],
  boards: [['M', 0.3, 7.45, 3.1, 4.3, 0.33, 'one', 0.3], ['M', 7.45, 14.6, 3.1, 4.3, 0.33, 'two', 0.3], ['M', 0.6, 7, 0, 2.8, 0.06, 'films', 0.08], ['M', 7.2, 8.5, 0, 2.8, 0.06, 'melon', 0.08], ['M', 10.6, 13.2, 0, 2.8, 0.06, 'mark', 0.08],
    ['M', -1.13, -0.02, 2.97, 4.88, 0.05, 'logo', 0.4], ['S', 11.64, 13.64, 2.97, 4.88, 1.19, 'logo', 0.4], ['S', 6.6, 13, 0, 2.8, 0.06, 'films', 0.08]],
  pictures: { one: [660, 111, half(0)], two: [660, 111, half(7.15)], films: [640, 280, films], melon: [130, 280, melon], mark: [260, 280, mark], logo: [120, 206, logo] },
  street: [['clear', 'M', 3, 8.2, 4, 'tree'], ['clear', 'M', 11, 8.2, 4, 'tree'], ['mulberry', 'M', 0.9, 8.1, 0.85], ['mulberry', 'M', 5.9, 8, 0.95], ['mulberry', 'M', 10.9, 8.1, 1], ['cabinet', 'M', 7.9, 7.9],
    ['mulberry', 'S', 10.6, 2.9, 0.9], ['mulberry', 'S', 5, 2.9, 0.85], ['bollard', 'M', -0.9, 8.6], ['bollard', 'M', 3.2, 8.6]],
  glows: [['M', 7, 1.5, 3.4, 5, 2.2, 1]],
};

const CREAM = 0xd6d0c4, SAND = 0xcdbda2;
function cars(g, w, h) {
  const m = w / 6.1; ground(g, w, h, '#35549b'); (g.fillStyle = '#2b4583'), g.fillRect(w * 0.49, 0, 3, h), g.fillRect(m * 0.95, 0, 2, h);
  says(g, 'PEUGEOT', w * 0.57, h * 0.52, w * 0.78, 'plain', h * 0.82, '#e9edf2', 800); (g.fillStyle = '#dfe5ec');
  g.beginPath(), g.moveTo(m * 0.35, h * 0.62), g.lineTo(m * 0.42, h * 0.2), g.lineTo(m * 0.66, h * 0.14), g.lineTo(m * 0.6, h * 0.36), g.lineTo(m * 0.8, h * 0.3), g.lineTo(m * 0.62, h * 0.5), g.lineTo(m * 0.74, h * 0.66), g.fill(), says(g, 'PEUGEOT', m * 0.55, h * 0.83, m * 0.6, 'plain', h * 0.13, '#dfe5ec');
}
const red = (g, w, h) => { ground(g, w, h, '#b3272f'); (g.fillStyle = '#8f1d25'), g.fillRect(w * 0.49, 0, 3, h), says(g, 'CITROËN', w * 0.27, h * 0.54, w * 0.4, 'plain', h * 0.62, '#efe9e6'), says(g, 'SERVICE', w * 0.7, h * 0.54, w * 0.36, 'plain', h * 0.62, '#efe9e6'); };
const trade = (g, w, h) => { ground(g, w, h, '#cfcdc7'), says(g, 'ΑΝΤΑΛΛΑΚΤΙΚΑ · SERVICE · ΦΑΝΟΠΟΙΪΑ', w * 0.5, h * 0.68, w * 0.9, 'plain', h * 0.4, '#35353a'); };
function shut(g, w, h) {
  slats(g, w, h, '#7f7f7e', '#5f5f60', 7); scribble(g, w * 0.32, h * 0.2, w * 0.4, h * 0.26, '#26262a', 5, 6), scribble(g, w * 0.04, h * 0.2, w * 0.22, h * 0.18, '#5b4a9c', 9), scribble(g, w * 0.76, h * 0.2, w * 0.2, h * 0.16, '#5b4a9c', 13), scribble(g, w * 0.05, h * 0.6, w * 0.2, h * 0.18, '#26262a', 21), scribble(g, w * 0.72, h * 0.52, w * 0.2, h * 0.14, '#26262a', 31);
}
// The pavement falls away from the wall: what stands by the kerb begins below the door sill.
const bin = (u) => [['P', u, u + 1.4, -1, 0.42, 7.8, 8.6, 0x2159a8], ['P', u - 0.05, u + 1.45, 0.42, 0.53, 7.75, 8.65, 0x2f6cc0]];
const peugeot = {
  name: 'prigkiponnison-stefanou garage', at: AT, seed: 20341, levels: 6, gf: 5.9, fh: 2.95, back: 1, first: 1, sun: true, paint: SAND, slab: [0.42, CREAM], flats: { rail: 'bars', iron: 0x3a3735, cloth: 0xc58a45, stripes: false },
  ring: [[-5.8, -41.4, 2], [-2.2, -40, 2], [-0.3, -43.7, 2], [9.45, -39, 1], [-0.15, -20, 1], [-13.1, -26, 0]],
  frames: { R: { wall: 3 }, P: { wall: 4 } },
  storeys: { 3: [[7, 'flats'], [14, 'flats'], [21.29, 'flats']], 4: [[7, 'flats'], [14.27, 'flats']] },
  plain: [['P', 0, null, -0.8, 5.9, 0, 0xc4beb2, 0.4], ['R', 0, null, -0.8, 5.9, 0, 0xc4beb2, 0.3]],
  panes: [['P', 0.1, 2.3, 0.1, 3.1, 0.05, BIG, SMALL], ['P', 8.8, 13.7, 0.1, 3.4, 0.05, BIG, OFFICE, 2], ['R', 0.5, 4.2, 0.1, 3.4, 0.05, BIG, OFFICE], ['R', 9, 10.6, 0, 2.6, 0.05, DOOR]],
  boxes: [
    ['P', 0, 14.27, 3.75, 5.3, 0, 0.3, 0xb9b6ae], ['R', 0, 5, 3.75, 5.3, 0, 0.3, 0xb9b6ae],
    ['P', 2.35, 3, -0.8, 3.75, 0, 0.12, 0xd2cdc2], ['P', 8.15, 8.75, -0.8, 3.75, 0, 0.12, 0xd2cdc2],
    ['P', 1.3, 3.2, 4.72, 5.24, 0.3, 0.33, 0x3d4a66],
    ...bin(10), ...bin(11.9),
  ],
  cloths: [['P', 0, 2.6, 3.72, 1, 0.6, 0xbdb6a6], ['P', 2.7, 8.3, 3.72, 1, 0.6, 0xbdb6a6], ['P', 8.4, 14.1, 3.72, 1, 0.6, 0xbdb6a6],
    ['P', 0.4, 5.6, 11.5, 1.5, 1.2, 0xc9a03c], ['P', 0.6, 6, 14.45, 1.5, 1, 0xc98a4c], ['P', 6.4, 14, 14.45, 1.5, 0.8, 0xc98a4c], ['P', 6.4, 14, 17.4, 1.5, 1, 0xd5d2ca]],
  boards: [['P', 8.12, 14.25, 3.78, 4.65, 0.33, 'cars', 0.2], ['P', 0.6, 8.1, 3.78, 4.65, 0.33, 'red', 0.2], ['P', 4.4, 14.25, 4.67, 5.28, 0.33, 'trade', 0.1], ['P', 3.05, 8.1, 0, 3.4, 0.06, 'shut']],
  pictures: { cars: [670, 95, cars], red: [690, 80, red], trade: [690, 43, trade], shut: [500, 336, shut] },
  street: [['clear', 'P', 5.4, 8.8, 2, 'tree'], ['clear', 'P', 14, 8.8, 2.5, 'tree'], ['mulberry', 'P', 2, 8.1, 0.9], ['bollard', 'P', 3.6, 8.7], ['bollard', 'P', 9.6, 8.7], ['orange', 'R', 5, 3.7, 1.2], ['orange', 'R', 9, 3.7, 1.2], ['orange', 'R', 13, 3.7, 1.1]],
};

const BEIGE = 0xcdbfa3, PALE = 0x8d8d8e, RED = 0xa3202a;
function stegno(g, w, h) {
  ground(g, w, h, '#45a83a'), says(g, 'καθαριστήρια', w * 0.5, h * 0.2, w * 0.8, 'plain', h * 0.15, '#eaf5e2');
  (g.fillStyle = '#2a6fb0'), g.beginPath(), g.ellipse(w * 0.5, h * 0.54, w * 0.44, h * 0.22, 0, 0, 7), g.fill(), says(g, 'stegno', w * 0.5, h * 0.53, w * 0.76, 'plain', h * 0.32, '#ffffff', 800);
  (g.fillStyle = '#cfe8c4'), g.fillRect(w * 0.2, h * 0.86, w * 0.6, 3);
}
const tags = (seed, col) => (g, w, h) => { ground(g, w, h, '#b5b3ad'), scribble(g, w * 0.1, h * 0.2, w * 0.8, h * 0.2, col, seed, 4), scribble(g, w * 0.12, h * 0.44, w * 0.76, h * 0.17, col, seed + 8, 4), (g.fillStyle = '#c3ab7e'), g.fillRect(0, h * 0.86, w * 0.7, h * 0.14); };
const poster = (g, w, h) => { ground(g, w, h, '#4fb29a'); (g.fillStyle = '#e3ead9'), g.fillRect(w * 0.12, h * 0.08, w * 0.76, h * 0.8), (g.fillStyle = '#3c7a5c'), g.fillRect(w * 0.2, h * 0.16, w * 0.6, h * 0.3), (g.fillStyle = '#d6a23c'), g.fillRect(w * 0.26, h * 0.52, w * 0.48, h * 0.2); };
const cleaner = {
  name: 'prigkiponnison-stefanou cleaner', at: AT, seed: 21150, levels: 4, gf: 4.4, fh: 2.95, back: 0, first: 1, paint: BEIGE, slab: [0.2, 0xd8cfba],
  ring: [[33.1, -15.4, 2], [37.1, -13.6, 2], [38.3, -16.2, 0], [47.4, -12, 1], [41.7, 0.1, 1], [28.5, -5.8, 0]],
  frames: { E: { wall: 3 }, C: { wall: 4 } },
  storeys: { 3: [[13.38, 'blind']], 4: [[14.46, 'blind']] },
  plain: [['C', 0, 5.6, -0.8, 4.4, 0, 0xb8b0a0, 0.5], ['C', 5.6, null, -0.8, 4.4, 0, PALE], ['E', 0, null, -0.8, 4.4, 0, PALE]],
  panes: [['C', 3.1, 4.2, 0.1, 2.7, 0.05, DOOR], ['C', 6.8, 8.3, 0.4, 2.8, 0.05, BIG, SMALL], ['C', 10.3, 11.6, 0.1, 2.8, 0.05, BIG, SMALL],
    ...[0, 1, 2].flatMap((k) => [...[1, 4.6, 8.2, 11.4].map((u) => ['C', u, u + 2.6, 4.42 + 2.95 * k, 7.32 + 2.95 * k, 0.04, WINDOW, 0, 1, k + 1]), ...[1.4, 5.4, 9.4].map((u) => ['E', u, u + 2.6, 4.42 + 2.95 * k, 7.32 + 2.95 * k, 0.04, WINDOW, 0, 1, k + 1])])],
  boxes: [
    ['C', 5.6, 14.46, 3.05, 4.4, 0, 0.35, PALE], ['C', 0, 5.58, 2.95, 3.25, 0, 0.3, RED], ['C', 2.5, 3.05, -0.8, 2.95, 0, 0.2, RED], ['C', 4.25, 4.65, -0.8, 2.95, 0, 0.2, RED],
    ['C', 0, 14.46, 13.2, 13.42, 0, 0.7, 0xd8cfba], ['E', 0, 13.38, 13.21, 13.41, 0, 0.5, 0xd8cfba], ['C', 0, 2.2, -0.8, 0.8, 3.4, 3.6, 0xb7a583],
  ],
  boards: [['C', 0.7, 2.45, 0, 2.9, 0.05, 'black'], ['C', 4.68, 5.56, 0, 2.9, 0.05, 'green'], ['C', 8.2, 10, 3.15, 4.6, 0.4, 'stegno', 0.6], ['C', 9.75, 10.3, 0.2, 1.7, 0.08, 'poster', 0.05]],
  pictures: { black: [175, 290, tags(5, '#2c2d33')], green: [90, 290, tags(12, '#1f6b58')], stegno: [234, 188, stegno], poster: [66, 180, poster] },
  street: [['clear', 'C', 12.9, 8.9, 2.5, 'tree'], ['mulberry', 'C', 0.6, 8.1, 1], ['mulberry', 'C', 6.3, 8.1, 1.05], ['bollard', 'C', 10, 8.6], ['bollard', 'C', 11.8, 8.6], ['bollard', 'C', 13.2, 8.6]],
  glows: [['C', 9.2, 1.3, 3, 2.4, 1.9, 1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '22_17': { 21151: market, 20341: peugeot, 21150: cleaner } };
