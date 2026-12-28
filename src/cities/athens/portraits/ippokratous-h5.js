// Ιπποκράτους with Λάμπρου Κατσώνη, the corner block 22_21/14744. Measured on Mapillary 378896654110487, 1001548490488405 and 685035682834219 (April 2022), and on 340558674663368 (November 2021).
// The notes call it an office block with fins: that one stands across the street. The photographs of this plot show flats with balconies running round the corner, over an arcade.
import { BIG, WINDOW, ground, says } from './draw.js';

const AT = [1090, -1448];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const roller = (g, x, y, w, h, col, dark) => { (g.fillStyle = col), g.fillRect(x, y, w, h), (g.fillStyle = dark); for (let k = y + 3; k < y + h; k += 7) g.fillRect(x, k, w, 2); };
/** Strokes that look like a tag or a name and say nothing. */
const scrawl = (g, x, y, w, h, col, seed, thick = 3) => {
  const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = thick), g.beginPath(), g.moveTo(x, y + h * r());
  for (let k = 1; k <= 11; k++) { const a = x + (w * k) / 11, b = w / 11; g.bezierCurveTo(a + b * r(), y - h * 0.2 * r(), a - b * 2 * r(), y + h * (0.8 + 0.4 * r()), a, y + h * r()); if (r() > 0.6) g.moveTo(a + b * 0.3, y + h * r()); } g.stroke();
};
const PLUM = '#4a2433', FILM = '#a9bcb6', DARK = '#1f2324', FRAME = '#3b4243';
const kuyas = (g, x, y, w, h) => { (g.fillStyle = PLUM), g.fillRect(x, y, w, h), (g.fillStyle = '#d9b98c'), g.beginPath(), g.arc(x + h * 0.7, y + h / 2, h * 0.36, 0, 7), g.fill(), says(g, "Kuya's", x + w * 0.62, y + h * 0.54, w * 0.6, 'plain', h * 0.66, '#f2ece6'); };

function kuya(g, w, h) {
  ground(g, w, h, FRAME); const b = w / 3;
  for (let k = 0; k < 3; k++) (g.fillStyle = DARK), g.fillRect(k * b + 5, 6, b - 10, h * 0.42), (g.fillStyle = k ? '#d5dedb' : FILM), g.fillRect(k * b + 5, h * 0.52, b - 10, h * 0.44);
  (g.fillStyle = 'rgba(150,60,50,.3)'), g.fillRect(b * 2.3, 6, b * 0.6, h * 0.2), (g.fillStyle = 'rgba(200,215,215,.12)'), g.fillRect(b * 0.3, 6, b * 0.25, h * 0.42);
  kuyas(g, b * 1.02, h * 0.425, b * 0.96, h * 0.09);
  scrawl(g, b * 1.1, h * 0.62, b * 0.8, h * 0.09, '#1b1b1d', 5, 4), scrawl(g, b * 2.08, h * 0.61, b * 0.82, h * 0.1, '#1b1b1d', 9, 4), scrawl(g, b * 1.25, h * 0.75, b * 0.45, h * 0.08, '#b8434c', 13), scrawl(g, b * 2.2, h * 0.75, b * 0.6, h * 0.08, '#1b1b1d', 21, 4);
}
function kdoor(g, w, h) {
  ground(g, w, h, FRAME), (g.fillStyle = '#32191d'), g.fillRect(7, 7, w - 14, h * 0.36), (g.fillStyle = '#7f8c8a'), g.fillRect(9, h * 0.48, w - 18, h * 0.49);
  (g.fillStyle = 'rgba(255,255,255,.14)'), g.fillRect(w * 0.25, h * 0.48, w * 0.2, h * 0.49), kuyas(g, 0, h * 0.385, w, h * 0.08), (g.fillStyle = '#c9cdca'), g.fillRect(w * 0.82, h * 0.68, 4, h * 0.12);
}
function side(g, w, h) {
  ground(g, w, h, FRAME), (g.fillStyle = DARK), g.fillRect(6, 6, w - 12, h * 0.42), (g.fillStyle = '#c3a878'), g.beginPath(), g.moveTo(w * 0.25, h * 0.42), g.lineTo(w * 0.25, h * 0.2), g.lineTo(w * 0.6, h * 0.1), g.lineTo(w * 0.94, h * 0.24), g.lineTo(w * 0.94, h * 0.42), g.fill();
  (g.fillStyle = '#4b4336'); for (let y = 0.2; y < 0.4; y += 0.04) for (let x = 0.32; x < 0.9; x += 0.11) g.fillRect(w * x, h * y, 5, 5);
  (g.fillStyle = FILM), g.fillRect(6, h * 0.5, w - 12, h * 0.46);
}
function plumber(g, w, h) { // the third line of the sign is a person's name: strokes only
  ground(g, w, h, '#2c2d2b'), (g.fillStyle = '#4a4b47'), g.fillRect(0, h * 0.36, w, h * 0.17), (g.fillStyle = '#57564f'), g.fillRect(6, h * 0.55, w - 12, h * 0.38);
  (g.fillStyle = '#ece6d6'), g.fillRect(0, h * 0.13, w, h * 0.23), says(g, 'ΥΔΡΑΥΛΙΚΑ', w / 2, h * 0.18, w * 0.8, 'plain', h * 0.07, '#27356b', 800), says(g, 'ΕΓΚΑΤΑΣΤΑΣΕΙΣ ΕΠΙΣΚΕΥΑΙ', w / 2, h * 0.24, w * 0.9, 'plain', h * 0.036, '#a03a35'), scrawl(g, w * 0.12, h * 0.285, w * 0.7, h * 0.045, '#b32d2b', 7, 5);
  (g.fillStyle = '#e4e2da'); for (let x = 5; x < w; x += 13) g.fillRect(x, h * 0.54, 3, h * 0.4); for (const y of [0.54, 0.67, 0.8, 0.93]) g.fillRect(0, h * y, w, 4);
  (g.fillStyle = '#8d8b80'); for (const y of [0.42, 0.48]) g.fillRect(0, h * y, w, 3); g.fillRect(0, h * 0.95, w, h * 0.05);
}
function awning(g, w, h) {
  ground(g, w, h, '#cfc8b6'), says(g, 'ΕΡΓΑΣΤΗΡΙΟ ΚΟΣΜΗΜΑΤΩΝ', w / 2, h * 0.24, w * 0.86, 'plain', h * 0.2, '#4a4944'), says(g, 'ΧΡΥΣΟΣ - ΑΣΗΜΙ', w / 2, h * 0.52, w * 0.6, 'plain', h * 0.21, '#4a4944');
  (g.fillStyle = '#e6e1d3'), g.fillRect(0, h * 0.8, w, h * 0.2), (g.fillStyle = '#8a8374'); for (let x = 0; x < w; x += 24) g.beginPath(), g.moveTo(x, h), g.lineTo(x + 12, h * 0.9), g.lineTo(x + 24, h), g.fill();
}
const wine = (g, w, h) => { ground(g, w, h, '#4d1a22'), (g.fillStyle = '#3a1319'), g.fillRect(0, h * 0.18, w, 4), scrawl(g, w * 0.25, h * 0.08, w * 0.5, h * 0.05, '#a98a80', 3, 2), roller(g, w * 0.09, h * 0.24, w * 0.82, h * 0.76, '#a09c93', '#76726a'); };
const entrance = (g, w, h) => { ground(g, w, h, '#a8602a'); (g.fillStyle = '#23201c'); for (const [x, y, a, b] of [[0.06, 0.04, 0.88, 0.17], [0.07, 0.26, 0.24, 0.66], [0.72, 0.26, 0.21, 0.66]]) g.fillRect(w * x, h * y, w * a, h * b); (g.fillStyle = '#8c4c1f'), g.fillRect(w * 0.36, h * 0.25, 4, h * 0.75), g.fillRect(w * 0.67, h * 0.25, 4, h * 0.75), (g.fillStyle = '#d8c48a'), g.fillRect(w * 0.42, h * 0.55, 5, h * 0.14); };
function poster(g, w, h) { ground(g, w, h, '#d8cdb8'), (g.fillStyle = PLUM), g.fillRect(0, 0, w, h * 0.16), (g.fillStyle = '#6b3a24'), g.fillRect(0, h * 0.2, w, h * 0.36); const r = dice(8); for (let k = 0; k < 14; k++) (g.fillStyle = ['#d79a45', '#e9d3a2', '#a5432c'][k % 3]), g.fillRect(w * 0.8 * r(), h * (0.22 + 0.27 * r()), 14, 7); scrawl(g, 6, h * 0.66, w - 12, h * 0.1, '#222', 4), scrawl(g, 8, h * 0.82, w - 20, h * 0.1, '#222', 6); }
/** Courses of thin stone slabs, as on both ends of each storey. */
function stone(g, w, h) { ground(g, w, h, '#a28f7b'); const r = dice(12), n = 9; for (let y = 0; y < n; y++) for (let x = -1; x < 5; x++) (g.fillStyle = ['#a8957f', '#9c8975', '#b09d87', '#958370'][Math.floor(r() * 4)]), g.fillRect((x + (y % 2) / 2) * (w / 4) + 1, (y * h) / n + 1, w / 4 - 2, h / n - 2); }

const GF = 4.2, FH = 3.05, WHITE = 0xd9d4c8, BEIGE = 0xc6b699, GLASS = 0xb4b3ad, IRON = 0x3c4246, GREEN = 0x4c9a7c, OUT = 1.25, TURN = 0.42;
const up = [0, 1, 2, 3].map((k) => GF + FH * k);
const r = dice(31);
const plants = (f, a, z) => { const out = []; for (let u = a; u < z; u += 0.55) { const t = 0.5 + 1.1 * r(); out.push([f, u, u + 0.6, 16.6, 16.6 + t, 0.1 + 0.3 * r(), 0.8 + 0.3 * r(), [0x4d6334, 0x5d7440, 0x3f552e, 0x6b7c45][Math.floor(r() * 4)]]); } return out; };
const corner = {
  name: 'ippokratous-h5 corner', at: AT, seed: 14744, levels: 5, gf: GF, fh: FH, back: 0, first: 1, paint: 0xa28f7b, slab: [0.24, WHITE], worn: 0.25,
  ring: [[8.2, -3.6, 1], [-2.7, 1.4, 1], [-16.4, -1.7, 0], [-12.9, -19.5, 2], [-5.8, -18.2, 2], [-5.3, -21.1, 2], [-2.2, -21.1, 0]],
  frames: { N: { wall: 0 }, W: { wall: 1 }, A: { wall: 1, from: [9, -0.9], to: [12.43, -0.9] }, B: { wall: 0, from: [-0.745, -1.7], to: [11.1, -1.7] }, left: { wall: 1, from: [9, 0], to: [9, -0.9] }, right: { wall: 0, from: [11.1, -1.7], to: [11.1, 0] } },
  storeys: { 0: [[11.99, 'blind']], 1: [[14.05, 'blind']] },
  plain: [['W', 0, 9, -0.8, GF, 0, BEIGE, 0.4], ['A', 0, null, -0.8, GF, 0, BEIGE], ['B', 0, null, -0.8, GF, 0, BEIGE, 0.3], ['left', 0, null, -0.8, GF, 0, BEIGE], ['right', 0, null, -0.8, GF, 0, WHITE], ['N', 11.1, null, -0.8, GF, 0, WHITE, 0.4]],
  floors: [['W', [[9, 0], [14.06, 0], [12.43, -0.9], [9, -0.9]], GF - 0.02, false, WHITE], ['N', [[0, 0], [11.1, 0], [11.1, -1.7], [-0.745, -1.7]], GF - 0.02, false, WHITE]],
  panes: [
    ['B', 5.9, 7.1, 0, 2.9, 0.05, BIG],
    ...up.flatMap((y, k) => [['W', 2.2, 3.9], ['W', 5.3, 6.9], ['W', 8.4, 9.9], ['W', 11.4, 12.9], ['N', 0.6, 2], ['N', 3.4, 5], ['N', 7.8, 9.6]].map(([f, a, z]) => [f, a, z, y + 0.05, y + 2.35, 0.06, WINDOW, 0, 1, k + 1])),
  ],
  boxes: [
    ['W', 13.46, 14.06, -0.8, GF, -0.6, 0, 0xd9cfba], ['N', 4.7, 5.3, -0.8, GF, -0.6, 0, 0xd9cfba], ['W', 8.4, 9, -0.8, GF, 0, 0.06, 0xd9cfba], ['W', 3.8, 4.1, -0.8, GF, 0, 0.1, 0xd9cfba],
    ['W', 0.7, 2, 0.2, 2.2, 0, 0.04, 0x8d9391], ['W', 0.6, 2.4, 2.45, 4, 0, 0.04, 0x2a2e2f],
    ...up.concat(GF + FH * 4).flatMap((y) => [['W', 1.6, 14.06 + TURN, y - 0.24, y + 0.04, 0, OUT, WHITE], ['N', -TURN, 11, y - 0.23, y + 0.03, 0, OUT - 0.005, WHITE]]),
    ...up.flatMap((y) => [
      ['W', 1.75, 10.2, y, y + FH - 0.24, 0, 0.03, 0x9a8b78], ['N', 3, 10.9, y, y + FH - 0.24, 0, 0.03, 0x6d5d52],
      ['W', 1.62, 14.06 + 0.39, y + 1.02, y + 1.08, OUT - 0.09, OUT - 0.02, IRON], ['N', -0.39, 10.98, y + 1.02, y + 1.08, OUT - 0.09, OUT - 0.02, IRON],
      ['W', 1.62, 1.67, y, y + 1, 0, OUT - 0.08, GLASS], ['N', 10.93, 10.98, y, y + 1, 0, OUT - 0.08, GLASS], ['W', 7.5, 7.58, y, y + 2, 0, OUT - 0.1, WHITE],
      ['W', 4.2, 5, y + 2.1, y + 2.65, 0.03, 0.38, 0xd6d5cf], ['N', 2.1, 2.9, y + 2.1, y + 2.65, 0.03, 0.38, 0xd6d5cf], ['N', 5.7, 6.5, y + 2.1, y + 2.65, 0.03, 0.38, 0xd6d5cf],
    ]),
    // the roof terrace is a garden: its green over the edge is what one sees of the house from afar
    ...plants('W', 4, 13.4), ...plants('N', 0.4, 8.5), ['W', 0.2, 4.2, 18.5, 18.65, -3, 0.7, 0x4a4a48], ['W', 0.3, 0.42, 16.4, 18.5, 0, 0.12, 0x4a4a48], ['W', 3.9, 4.02, 16.4, 18.5, 0, 0.12, 0x4a4a48],
  ],
  rails: up.flatMap((y) => [['W', 1.64, 14.06 + 0.385, y + 0.12, 0.84, OUT - 0.06, 'glass', GLASS], ['N', -0.385, 10.95, y + 0.12, 0.84, OUT - 0.06, 'glass', GLASS]]),
  cloths: [['W', 1.8, 7.5, 10.05, 1.3, 1.35, 0xe79a1c], ['W', 1.8, 7.5, 16.1, 1.3, 0.7, GREEN], ['W', 7.7, 13.6, 16.1, 1.3, 0.35, GREEN], ['N', 0.6, 7.5, 16.1, 1.3, 0.5, GREEN], ['N', 6, 10.6, 7, 1.2, 0.35, 0xd5d0c2]],
  boards: [
    ['W', 4.12, 8.38, 0, 4, 0.05, 'kuya', 0.12], ['W', 2.42, 3.78, 0, 4, 0.05, 'side'], ['W', 8.42, 8.98, 0.5, 2.2, 0.09, 'poster'],
    ['A', 0.02, 1.36, 0, 4, 0.05, 'kdoor', 0.1], ['A', 1.4, 3.35, 0, 4, 0.05, 'plumber'],
    ['B', 3.3, 5, 0, 3.1, 0.05, 'entrance'], ['B', 7.3, 11.8, 0, 3.7, 0.05, 'wine'], ['N', 5.32, 11.08, 2.85, 4.1, 0.3, 'awning', 0, 0.25],
    ...up.flatMap((y) => [['W', 0.02, 1.58, y, y + FH, 0.03, 'stone'], ['W', 10.2, 14.04, y + 0.05, y + FH - 0.25, 0.035, 'stone'], ['N', 0.02, 3, y + 0.05, y + FH - 0.25, 0.035, 'stone'], ['N', 11.02, 11.97, y, y + FH, 0.03, 'stone']]),
  ],
  pictures: { kuya: [470, 430, kuya], kdoor: [160, 440, kdoor], side: [140, 380, side], plumber: [230, 440, plumber], awning: [620, 135, awning], wine: [360, 290, wine], entrance: [170, 300, entrance], poster: [70, 200, poster], stone: [280, 210, stone] },
  glows: [['W', 6.2, 1.2, 3, 2.4, 1.6, 0.8]],
  // the kerb of the map lies nearer to the house than the real one: with the 2 m of the photographs these would stand in the road
  street: [['clear', 'W', 1.7, 11.1, 1.5, 'tree'], ['clear', 'W', 12.8, 10, 2, 'tree'], ['mulberry', 'W', 1.7, 10.6, 1], ['mulberry', 'W', 5.2, 10.6, 1], ['mulberry', 'N', 5, 1.2, 0.6], ['mulberry', 'N', 9.8, 1.2, 0.6], ['lamp', 'N', 7.3, 1.2], ['bollard', 'N', 1.6, 1.2]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '22_21': { 14744: corner } };
