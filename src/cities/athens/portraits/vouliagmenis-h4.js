// Λεωφόρος Βουλιαγμένης, the white DHI block beside A+B Commercial. Measured on Mapillary 552734463298377, 644275413545534 and 186927717120177 (July 2022).
// The house in the photographs is about 1.5 m wider than its plot on the map: widths are drawn in by a tenth so that the whole front fits.
import { BIG, DOOR, OFFICE, SMALL, ground, says } from './draw.js';

const AT = [-161, 1157];
const WHITE = 0xe8e4d8, BAND = 0xece9de, INNER = 0xe0d6b8, W = 13.17;

/** A balcony or eave whose ends run round into the wall. */
const band = (a, z, y0, y1, o, left = true) => ({
  box: ['N', left ? a + o : a, z - o, y0, y1, 0, o, BAND],
  ends: [...(left ? [['N', a + o, 0, o, y0, y1, BAND, -90, 0]] : []), ['N', z - o, 0, o, y0, y1, BAND, 0, 90]],
});
const bands = [band(0, 13.1, 6, 7.4, 0.9, false), band(0.7, 6.5, 12.9, 14.1, 0.9), band(6.9, 12.2, 9.3, 10.6, 0.9), band(6.9, 12.2, 15, 16.3, 0.9), band(0.7, 12.2, 17.2, 18.7, 1.3)];

// The windows sit deep in splayed reveals; the wall here is flat, so the depth is painted.
function reveal(g, w, h) {
  ground(g, w, h, '#cfcaba'), (g.fillStyle = '#b3ae9f'), g.fillRect(0, 0, w, h * 0.16), (g.fillStyle = '#c0bbab'), g.beginPath(), g.moveTo(0, 0), g.lineTo(w * 0.16, h * 0.16), g.lineTo(w * 0.16, h), g.lineTo(0, h), g.fill();
}
function slats(g, w, h) {
  ground(g, w, h, '#8b8d88'); (g.fillStyle = '#efede4'); for (let x = 0; x < w; x += 11) g.fillRect(x, 0, 7, h);
}
function sign(g, w, h) {
  ground(g, w, h, '#23786f'), (g.fillStyle = '#e9e8e2'), g.fillRect(0, h * 0.8, w, h * 0.2);
  says(g, 'ΘΕΡΑΠΕΙΕΣ ΤΡΙΧΟΠΤΩΣΗΣ', w / 2, h * 0.905, w * 0.94, 'plain', h * 0.14, '#3d4a49');
  says(g, 'DHI', w * 0.27 + 3, h * 0.4 + 4, w * 0.5, 'plain', h * 0.66, '#5d6a69', 900), says(g, 'DHI', w * 0.27, h * 0.4, w * 0.5, 'plain', h * 0.66, '#eceae4', 900);
  (g.strokeStyle = '#e9e8e2'), (g.lineWidth = 7), g.beginPath(), g.moveTo(w * 0.68, h * 0.12), g.lineTo(w * 0.68, h * 0.5), g.lineTo(w * 0.88, h * 0.5), g.lineTo(w * 0.88, h * 0.8), g.stroke();
  (g.fillStyle = '#f1efe8'), g.fillRect(w * 0.77, h * 0.04, w * 0.2, h * 0.3), says(g, 'από το', w * 0.87, h * 0.13, w * 0.17, 'plain', h * 0.1, '#b0605a'), says(g, '1970', w * 0.87, h * 0.25, w * 0.17, 'plain', h * 0.12, '#b0605a');
}
// In 2022 it announced a meeting of that year: the date and its text are left as lines.
function banner(g, w, h) {
  ground(g, w, h, '#e6e7e8'), (g.fillStyle = '#c9cace'), g.fillRect(0, h * 0.87, w, h * 0.13);
  (g.fillStyle = '#5fa9a3'), g.fillRect(w * 0.5, h * 0.075, w * 0.25, h * 0.035), says(g, 'DHI', w * 0.42, h * 0.08, w * 0.34, 'plain', w * 0.17, '#2c5f6b', 900);
  const blob = (col, x, y, a, b, t) => { (g.fillStyle = col), g.beginPath(), g.ellipse(w * x, h * y, w * a, w * b, t, 0, 7), g.fill(); };
  blob('#4b3f8c', 0.54, 0.28, 0.42, 0.37, -0.6), blob('#2467a0', 0.5, 0.265, 0.39, 0.36, 0.4), blob('#2c9c92', 0.47, 0.275, 0.34, 0.34, 0), blob('#dfe3e4', 0.49, 0.27, 0.27, 0.27, 0);
  (g.strokeStyle = '#a9b3b5'), (g.lineWidth = 2); for (const r of [0.23, 0.13]) g.beginPath(), g.arc(w * 0.49, h * 0.27, w * r, 0, 7), g.stroke();
  says(g, 'DHI ACADEMY', w / 2, h * 0.49, w * 0.8, 'plain', w * 0.13, '#3f4a5c');
  (g.fillStyle = '#7f8794'), g.fillRect(w * 0.1, h * 0.53, w * 0.8, 5), g.fillRect(w * 0.36, h * 0.56, w * 0.28, 5), (g.fillStyle = '#7dbdb3'); for (const [k, a] of [[0, 0.8], [1, 0.6], [2, 0.66]]) g.fillRect(w * (0.5 - a / 2), h * (0.65 + 0.032 * k), w * a, 4);
}
function stand(g, w, h) {
  ground(g, w, h, '#23272c'), (g.fillStyle = '#3f9a93'), g.fillRect(w * 0.25, h * 0.06, w * 0.5, h * 0.07);
  for (let k = 0; k < 6; k++) (g.fillStyle = ['#b86a86', '#c9b8a8', '#8d5d74'][k % 3]), g.fillRect(w * (0.12 + 0.4 * (k % 2)), h * (0.26 + 0.2 * (k >> 1)), w * 0.35, h * 0.16);
}

const low = [2.05, 3.85, 5.5, 8.3, 9.8, 11.6], high = [[1.6, 11.6], [3.6, 11.6], [5.4, 11.6], [7.6, 12.6], [11.5, 12.6]];
const dhi = {
  name: 'vouliagmenis-h4 dhi', at: AT, seed: 1948, levels: 6, gf: 3.7, fh: 3.05, back: 0, first: 1, paint: WHITE, slab: [0.2, BAND],
  ring: [[-8.7, 6.4, 2], [-15.1, 8.6, 2], [-15, -2, 0], [-6.4, -8.6, 1], [1.7, 1.8, 0]],
  frames: { N: { wall: 3 }, A: { wall: 3, from: [0, -3.5], to: [W, -3.5] }, L: { wall: 3, from: [0, 0], to: [0, -3.5] }, R: { wall: 3, from: [W, -3.5], to: [W, 0] } },
  storeys: { 3: [[W, 'blind']] },
  plain: [['A', 0, null, -0.8, 3.7, 0, INNER], ['L', 0, null, -0.8, 3.7, 0, 0x6a655c], ['R', 0, null, -0.8, 3.7, 0, INNER]],
  panes: [
    ...low.map((u) => ['N', u - 0.4, u + 0.4, 4.55, 5.4, 0.08, BIG, OFFICE, 1, 1]), ...high.map(([u, y]) => ['N', u - 0.35, u + 0.35, y, y + 0.7, 0.08, BIG, OFFICE, 1, 3]),
    ['A', 1.6, 2.7, 0, 2.4, 0.05, DOOR], ['A', 5.3, 6.8, 0.9, 2.2, 0.05, BIG, OFFICE], ['A', 7.1, 8.7, 0, 2.4, 0.05, DOOR], ['A', 8.9, 9.9, 0.9, 2.2, 0.05, BIG, OFFICE], ...[10.3, 11, 11.7].map((u) => ['A', u, u + 0.5, 0.95, 1.65, 0.05, BIG, SMALL]),
  ],
  boxes: [
    // the game's bare wall comes out as grey concrete: this skin keeps the front as white as its balconies
    ['N', 0, W, 3.7, 18.95, 0, 0.025, WHITE],
    ['N', 0, 1.1, -0.8, 3.7, -1, 0, WHITE], ['N', 6.4, 7.2, -0.8, 3.7, -1, 0, WHITE], ['N', 12.2, W, -0.8, 3.7, -1, 0, WHITE],
    ...bands.map((b) => b.box), ['N', 0.9, 6.3, 14.1, 17.2, 0, 0.6, BAND],
    ...[1.6, 3.6, 5.4, 7.7, 9.5].map((u) => ['N', u - 0.55, u + 0.55, 9.05, 9.15, 0, 0.05, 0x8d897d]),
    ['A', 9.4, 12.6, -0.5, 0.55, 0.3, 1, 0xa39c90], ['A', 3.5, 3.65, 2.35, 2.65, 0, 0.15, 0x2f2d2b], ['A', 5, 5.15, 2.35, 2.65, 0, 0.15, 0x2f2d2b],
  ],
  rounds: [...bands.flatMap((b) => b.ends),
    ['N', 1.9, 0.45, 0.33, -0.3, 0.65, 0xcfc6b4], ['N', 5.9, 0.5, 0.38, -0.3, 0.9, 0x77797c],
    // the second tree on the pavement is lopped down to its trunk
    ['N', 10.5, 1.3, 0.1, -0.4, 2.2, 0x5d5348]],
  floors: [['N', [[0, 0], [W, 0], [W, -3.5], [0, -3.5]], 3.68, false, 0xc9c5b8], ['N', [[0, 0], [W, 0], [W, -3.5], [0, -3.5]], 0.03, true, 0x3d4147], ['N', [[1.2, -1.1], [12.1, -1.1], [12.1, -1.45], [1.2, -1.45]], 0.05, true, 0xa87a35], ['N', [[1.2, -2.3], [12.1, -2.3], [12.1, -2.65], [1.2, -2.65]], 0.05, true, 0xa87a35]],
  boards: [
    ...low.map((u) => ['N', u - 0.6, u + 0.5, 4.5, 5.65, 0.05, 'h4 reveal']), ...high.map(([u, y]) => ['N', u - 0.55, u + 0.45, y - 0.05, y + 0.95, 0.05, 'h4 reveal']),
    ['N', 0.95, 6.25, 14.1, 17.2, 0.63, 'h4 slats'], ['N', 1.7, 6, 14.5, 16.4, 0.72, 'h4 sign', 0.3], ['N', 8, 10.9, 8.2, 17.1, 1.12, 'h4 banner'], ['A', 11.9, 12.6, 0.55, 2, 0.4, 'h4 stand'],
  ],
  pictures: { 'h4 reveal': [64, 64, reveal], 'h4 slats': [480, 60, slats], 'h4 sign': [430, 190, sign], 'h4 banner': [174, 534, banner], 'h4 stand': [70, 145, stand] },
  street: [['mulberry', 'N', 8.3, 1.4, 0.7], ['bush', 'N', 1.9, 0.45, 0.8], ['bush', 'N', 5.9, 0.5, 0.8], ...[0.6, 3.4, 6.8, 9.4, 12.2].map((u) => ['bollard', 'N', u, 1.7])],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_31': { 1948: dhi } };
