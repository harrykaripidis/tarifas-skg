// Πατησίων with Λέσβου, the office block over the café. Measured on Mapillary 1349421428837127, 647066706404763, 336900295043268, 336591398417150 (February 2022), 1099833347615286 and 855187692130048 (July 2022).
// The tower on Πατησίων stands on pillars: the café's glass runs on under it in the line of the notch wall K, hence the frames A and end.
import { BIG, CAFE, DOOR, OFFICE, ground, plate, says } from './draw.js';

// The origin of the map's rings in facts.txt.
const AT = [24, -3390];
const CONCRETE = 0xb3b6ae, PALE = 0xc6c8c0, BLUE = 0x686d82, STEEL = 0x4b4e55, WHITE = 0xd6d6d0, NAVY = 0x20222f, OAK = 0xc09a58;
const GF = 5.6, FH = 3.3, floor = (k) => GF + FH * k;

const logo = (g, x, y, size, col) => { g.save(), g.translate(x, y), g.scale(-1, 1), says(g, 'ε', 0, 0, size, 'plain', size, col, 800), g.restore(); };
function red(g, w, h) {
  ground(g, w, h, '#9c1630');
  for (const x of [0, 0.5]) (g.fillStyle = '#2b2440'), g.fillRect(w * x, 0, w * 0.09, h), logo(g, w * (x + 0.045), h * 0.46, h * 0.85, '#e0405a'), says(g, 'νέο φροντιστήριο', w * (x + 0.29), h * 0.46, w * 0.36, 'plain', h * 0.5, '#22101f');
}
function school(g, w, h) {
  ground(g, w, h, '#241f33'), (g.fillStyle = '#c22844'), g.fillRect(0, 0, w * 0.05, h), logo(g, w * 0.17, h * 0.48, h * 0.85, '#e8b9bd');
  says(g, 'νέο φροντιστήριο', w * 0.63, h * 0.3, w * 0.66, 'plain', h * 0.3, '#d8405c'), says(g, 'ΓΥΜΝΑΣΙΟ | ΛΥΚΕΙΟ | ΚΑΤΕΥΘΥΝΣΕΙΣ', w * 0.63, h * 0.64, w * 0.68, 'plain', h * 0.15, '#dcdce2');
}
function carrozza(g, w, h) {
  ground(g, w, h, '#20222f'), says(g, 'LA CARROZZA', w * 0.63, h * 0.4, w * 0.6, 'slab', h * 0.5, '#e9e9ec', 800), says(g, 'CAFFE FOOD', w * 0.76, h * 0.8, w * 0.32, 'plain', h * 0.22, '#d5d5da');
  (g.strokeStyle = '#e4e4e8'), (g.lineWidth = 2.5), g.beginPath(), g.arc(w * 0.18, h * 0.38, h * 0.22, 0, Math.PI), g.closePath(), g.moveTo(w * 0.225, h * 0.45), g.arc(w * 0.225, h * 0.45, h * 0.08, -1.5, 1.5);
  for (const y of [0.68, 0.78, 0.88]) g.moveTo(w * 0.09, h * y), g.quadraticCurveTo(w * 0.18, h * (y - 0.1), w * 0.28, h * y); g.stroke();
}
/** The big poster was changed or bleached in every photograph: only its colours are certain. */
function poster(g, w, h) {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#e9e8e6'), f.addColorStop(0.6, '#dcd8e2'), f.addColorStop(0.7, '#5a50a0'), f.addColorStop(1, '#3c3a86'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = '#e6e4f0'); for (const [x, y, a] of [[0.12, 0.76, 0.76], [0.2, 0.83, 0.6], [0.12, 0.9, 0.72]]) for (const [from, part] of [[0, 0.34], [0.38, 0.2], [0.62, 0.38]]) g.fillRect(w * (x + a * from), h * y, w * a * part, h * 0.028);
  (g.strokeStyle = '#2c4f63'), (g.lineWidth = 4), g.strokeRect(2, 2, w - 4, h - 4);
}
function notice(g, w, h) { ground(g, w, h, '#b3223c'); (g.fillStyle = '#eccfd2'); for (let y = 0; y < 5; y++) g.fillRect(w * 0.14, h * (0.12 + 0.17 * y), w * (0.7 - 0.12 * (y % 3)), h * 0.07); }
function sticker(g, w, h) { ground(g, w, h, '#a3343a'), (g.fillStyle = '#efdfb4'), g.beginPath(), g.ellipse(w / 2, h * 0.6, w * 0.46, h * 0.34, 0, 0, 7), g.fill(), (g.fillStyle = '#c23a35'), g.fillRect(w * 0.25, h * 0.48, w * 0.5, h * 0.06), (g.fillStyle = '#3b3a78'), g.fillRect(w * 0.3, h * 0.62, w * 0.4, h * 0.12); }

const bays = { D: [0.85, 3.05, 4], W: [0.7, 3.27, 3] };
const each = (f) => Object.entries(bays).flatMap(([wall, [from, step, n]]) => Array.from({ length: n }, (_, i) => f(wall, from + step * i, step)).flat());
const four = [0, 1, 2, 3], five = [0, 1, 2, 3, 4];

const office = {
  name: 'patision-h15 office', at: AT, seed: 23518, levels: 5, gf: GF, fh: FH, back: 0, first: 9, paint: CONCRETE, slab: [0.2, CONCRETE],
  ring: [[6, -4.7, 2], [16.3, -3.3, 2], [15.4, 3.1, 2], [17.1, 3.7, 2], [16.2, 11.1, 1], [2.5, 8.9, 1], [2.9, 6.3, 1], [-1.5, 5.4, 1], [0.4, -5.7, 0]],
  frames: { D: { wall: 4 }, K: { wall: 5 }, S: { wall: 6 }, W: { wall: 7 }, A: { wall: 7, from: [0, -4.42], to: [11.25, -4.42] }, end: { wall: 7, from: [0, 0], to: [0, -4.42] } },
  storeys: { 4: [[13.88, 'blind']], 5: [[2.63, 'blind']], 6: [[4.49, 'blind']], 7: [[11.26, 'blind']] },
  plain: [['D', 0, 4.6, -0.8, GF, 0, STEEL], ['D', 4.6, null, -0.8, GF, 0, WHITE], ['K', 0, null, -0.8, GF, 0, STEEL], ['A', 0, null, -0.8, GF, 0, 0x5d5f66], ['end', 0, null, -0.8, GF, 0, 0x8d8f90]],
  panes: [
    ['D', 0.95, 4.45, 0.1, 2.7, 0.04, BIG, CAFE, 2], ['D', 0.95, 4.45, 3.3, 5.4, 0.04, BIG, OFFICE, 2], ['D', 4.7, 8.9, 0.1, 2.55, 0.04, BIG, CAFE, 3], ['D', 4.9, 12.9, 3.95, 5.35, 0.04, BIG, OFFICE, 6], ['D', 11.3, 12.2, 0, 2.3, 0.04, DOOR],
    ['K', 0.15, 1.8, 0.1, 3.1, 0.04, BIG, CAFE], ['A', 0.6, 11, 0.1, 3.1, 0.04, BIG, CAFE, 5],
    ...four.flatMap((k) => [
      ...each((wall, u, step) => [[wall, u + 0.1, u + step - 0.1, floor(k) + 0.85, floor(k) + 2.9, 0.04, BIG, OFFICE, 2, k + 1]]),
      ['K', 0.12, 1.95, floor(k) + 0.95, floor(k) + 2.75, 0.04, BIG, OFFICE, 2, k + 1],
    ]),
    ['S', 0.9, 4.4, floor(0) + 0.95, floor(0) + 2.75, 0.04, BIG, OFFICE, 3, 1], ['S', 2.3, 4.4, floor(3) + 1.2, floor(3) + 2.75, 0.04, BIG, OFFICE, 2, 4],
  ],
  boxes: [
    ['D', 0, 0.85, -0.8, GF, 0, 0.14, BLUE], ['K', 1.95, 2.62, -0.8, GF, 0, 0.14, BLUE], ['W', 10.5, 11.25, -0.8, GF, -0.75, 0, BLUE], ['W', 0, 0.65, -0.8, GF, -0.65, 0, BLUE],
    ['W', 0, 11.25, 5, GF - 0.02, -0.4, 0, CONCRETE], ['S', 0, 4.46, 5, GF - 0.02, -0.4, 0, CONCRETE], ['W', 0.7, 10.45, 2.95, 5, -0.2, -0.15, 0x85888d],
    ['D', 0.85, 4.6, 2.75, 3.25, 0, 0.09, STEEL], ['D', 4.6, 13.85, 2.62, 3.85, 0, 0.1, WHITE], ['D', 4.6, 13.85, 3.2, 3.23, 0.1, 0.11, 0x8e908c], ['D', 9.1, 10.3, 0, 2.5, 0, 0.05, 0x8a8d90],
    ...[[2.4, 6.9], [7.8, 10]].map(([a, z]) => ['W', a, z, 0, 0.45, -0.05, 0.35, 0x65676b]),
    // A parapet box and a thinner one under it: together they give the slanting underside.
    ...five.flatMap((k) => each((wall, u, step) => [[wall, u + 0.12, u + step - 0.12, floor(k) - 0.1, floor(k) + 0.8, 0, 1, PALE], [wall, u + 0.16, u + step - 0.16, floor(k) - 0.42, floor(k) - 0.1, 0, 0.55, 0x8f938b]])),
    ...four.flatMap((k) => each((wall, u) => [[wall, u - 0.07, u + 0.07, floor(k) + 0.8, floor(k) + 2.95, 0, 0.09, OAK]])),
    ...four.flatMap((k) => [['K', 0, 2.63, floor(k) + 0.45, floor(k) + 0.48, 0, 0.02, 0x858981], ['S', 0, 4.49, floor(k) + 0.45, floor(k) + 0.48, 0, 0.02, 0x858981], ['K', 0.98, 1.08, floor(k) + 0.95, floor(k) + 2.75, 0, 0.08, OAK]]),
    ['S', 0, 4.49, floor(4), floor(4) + 0.7, -0.2, 0, CONCRETE], ['K', 0, 2.63, floor(4), floor(4) + 0.7, -0.2, 0, CONCRETE],
    ...[7, 8.2, 9.4].map((y) => ['W', 11, 11.2, y, y + 0.95, 0.1, 1.15, 0xe4e4e2]),
    ['S', 3.45, 4.25, 5.85, 6.45, 0.08, 0.45, 0xd4d3cc], ['K', 0.7, 1.5, 5.85, 6.45, 0.08, 0.45, 0xd4d3cc], ['D', 4.6, 5.4, 6.45, 7.1, 0.6, 0.95, 0xd4d3cc], ['D', 8, 8.8, 6.45, 7.1, 0.6, 0.95, 0xd4d3cc],
    ['S', 0.45, 4.35, 3.2, 3.95, 1.98, 2.02, NAVY],
  ],
  floors: [['W', [[0, 0], [11.25, 0], [11.25, -4.45], [0, -4.45]], GF - 0.03, false, 0x9b9d98]],
  cloths: [['S', 0.45, 4.35, 5, 2, 1.05, NAVY]],
  hedges: [['W', 2.5, 6.8, 0.15, 0.85], ['W', 7.9, 9.9, 0.15, 0.85]],
  boards: [
    ['S', 0.47, 4.33, 3.22, 3.93, 2.05, 'carrozza', 0.15], ['S', 0.05, 3.35, 5.5, 6.4, 0.12, 'school', 0.15], ['S', 0.45, 4.1, 9.3, 14.9, 0.14, 'poster'], ['S', 3.35, 4.35, 6.6, 8.3, 0.07, 'notice'], ['K', 1.1, 1.9, 9.9, 11.6, 0.1, 'sticker'],
    ['D', 0.95, 9.9, 5.5, 6.35, 1.04, 'red'], ['W', 0.8, 10.4, 5.5, 6.35, 1.04, 'red'], ['W', 0.9, 2.5, 11.9, 14.3, 1.05, 'notice'],
    ['D', 0.15, 0.75, 3, 3.4, 0.17, 'lesvou'], ['K', 2, 2.55, 3, 3.4, 0.17, 'patision'],
  ],
  pictures: {
    red: [700, 66, red], school: [380, 104, school], carrozza: [480, 88, carrozza], poster: [260, 400, poster], notice: [110, 180, notice], sticker: [90, 190, sticker],
    lesvou: plate(90, 60, '#1f3f94', [['ΟΔΟΣ', 0.3, 'plain', 15, '#eef0f5'], ['ΛΕΣΒΟΥ', 0.68, 'plain', 19, '#eef0f5']]), patision: plate(90, 60, '#1f3f94', [['ΟΔΟΣ', 0.3, 'plain', 15, '#eef0f5'], ['ΠΑΤΗΣΙΩΝ', 0.68, 'plain', 19, '#eef0f5']]),
  },
  street: [['mulberry', 'W', 2.1, 3, 0.9], ['mulberry', 'W', 6.75, 2.8, 1], ['bollard', 'W', 4.4, 3.2], ['bollard', 'W', 8.8, 3.2], ['bollard', 'W', 10.6, 3.2]],
  glows: [['A', 5.6, 1.6, 4, 3, 2.3, 1.2], ['K', 1, 1.2, 2.6, 2.4, 2, 1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '18_13': { 23518: office } };
