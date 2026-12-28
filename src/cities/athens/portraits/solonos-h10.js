// Σόλωνος, the eye clinic ΥΠΑΠΑΝΤΗ. Measured on Mapillary 5043682588986213 and 159402263186352 (November 2021), 2200861336727535 and 378734467490909 (April 2022).
// Both straightened photographs show the front 12 m wide where the map has 9.8: everything is scaled by 0.815 to fit, which also gives four storeys and not the six of the map.
import { BIG, OFFICE, ground, says } from './draw.js';

const AT = [-192, -1103];
const W = 9.77, DEEP = -1.8, GF = 4.8;
const GREY = 0x565b66, UNDER = 0x3c404a, SALMON = 0xcf9f78, STONE = 0xcfc8ba, OCHRE = 0xb98a48;

const joints = (back, line, cols, rows, thick = 2) => (g, w, h) => {
  ground(g, w, h, back), (g.fillStyle = line);
  for (const c of cols) g.fillRect(w * c - thick / 2, 0, thick, h);
  for (let k = 1; k < rows; k++) g.fillRect(0, (h * k) / rows - thick / 2, w, thick);
};
/** The flank that is seen from down the street: orange strips by the wall, the name on the dark cladding outside. */
function flank(g, w, h) {
  joints('#4c505b', '#343841', [], 30)(g, w, h);
  for (let k = 5; k < 30; k++) (g.fillStyle = '#c98a4e'), g.fillRect(0, (h * k) / 30 + 4, w * 0.45, h / 30 - 8);
  const r = w * 0.4, y = h * 0.075;
  (g.fillStyle = '#f1eeea'), g.beginPath(), g.arc(w / 2, y, r, 0, 7), g.fill(), (g.fillStyle = '#c3283a'), g.beginPath(), g.arc(w / 2, y, r * 0.9, 0, 7), g.fill();
  (g.fillStyle = '#f1eeea');
  for (let k = 0; k < 4; k++) g.save(), g.translate(w / 2, y), g.rotate((k * Math.PI) / 2), g.beginPath(), g.moveTo(0, 0), g.lineTo(-r * 0.36, -r * 0.78), g.lineTo(r * 0.36, -r * 0.78), g.fill(), g.restore();
  [...'ΚΛΙΝΙΚΗ ΥΠΑΠΑΝΤΗ'].forEach((c, k) => says(g, c, w * 0.72, h * (0.185 + 0.0515 * k), w * 0.5, 'plain', w * 0.33, '#eceae6'));
}
function sign(g, w, h) {
  ground(g, w, h, '#e6e4dc'), (g.fillStyle = '#2f9aa3'), g.fillRect(w * 0.34, h * 0.14, w * 0.34, h * 0.26);
  (g.strokeStyle = '#bfe0df'), (g.lineWidth = 2), g.beginPath(), g.ellipse(w * 0.51, h * 0.29, w * 0.12, h * 0.06, -0.3, 0, 7), g.stroke();
  says(g, 'ΟΦΘΑΛΜΟΛΟΓΙΚΗ', w / 2, h * 0.52, w * 0.9, 'slab', h * 0.1, '#4a5560'), says(g, 'ΚΛΙΝΙΚΗ', w / 2, h * 0.67, w * 0.6, 'slab', h * 0.1, '#4a5560'), says(g, 'ΥΠΑΠΑΝΤΗ', w / 2, h * 0.84, w * 0.84, 'slab', h * 0.14, '#4a5560');
}
function shutter(g, w, h) { ground(g, w, h, '#77756f'); (g.fillStyle = '#55534e'); for (let y = 3; y < h; y += 8) g.fillRect(0, y, w, 2.5); }
function cooler(g, w, h) {
  ground(g, w, h, '#cfccc2'), (g.fillStyle = '#35383a'), g.beginPath(), g.arc(w * 0.4, h / 2, h * 0.4, 0, 7), g.fill();
  (g.strokeStyle = '#a9a9a2'), (g.lineWidth = 1.5); for (const k of [0.1, 0.2, 0.3]) g.beginPath(), g.arc(w * 0.4, h / 2, h * k, 0, 7), g.stroke();
}

/** The canopies are wedges in plan, deep at the left and shallow at the right: a fascia on a slanting frame, closed above and below. */
const wedge = (y0, y1, end = 8.9) => [
  ['N', [[0.7, 1.3], [end, 0.3], [end, 0], [0.7, 0]], y0, false, UNDER],
  ['N', [[0.7, 1.3], [end, 0.3], [end, 0], [0.7, 0]], y1, true, GREY],
];
const LEDGES = [[4.8, 5.1], [7.95, 8.35], [10.95, 11.3]];
const stumps = [1.3, 1.85, 2.4, 4, 4.4, 4.8, 5.2, 5.6, 7.1, 7.6, 8.1];

const clinic = {
  name: 'solonos-h10 clinic', at: AT, seed: 13160, levels: 4, gf: GF, fh: 3, back: 0, first: 9, paint: SALMON, slab: [0.2, GREY],
  ring: [[-9, 12, 2], [-14.5, 4, 0], [-2.4, -4.3, 1], [3.1, 3.8, 0]],
  frames: {
    N: { wall: 2 }, A: { wall: 2, from: [0, DEEP], to: [W, DEEP] }, left: { wall: 2, from: [0, 0], to: [0, DEEP] }, right: { wall: 2, from: [W, DEEP], to: [W, 0] },
    F: { wall: 2, from: [0.7, 1.3], to: [8.9, 0.3] }, T: { wall: 2, from: [0.7, 1.3], to: [W, 0.3] },
    out: { wall: 2, from: [0, 0], to: [0, 1.4] }, inn: { wall: 2, from: [0.7, 1.4], to: [0.7, 0] },
    signL: { wall: 2, from: [5.95, 0.1], to: [5.95, 1.05] }, signR: { wall: 2, from: [6.13, 1.05], to: [6.13, 0.1] },
  },
  storeys: { 2: [[W, 'blind']] },
  plain: [['A', 0, null, -0.8, GF, 0, OCHRE], ['left', 0, null, -0.8, GF, 0, OCHRE], ['right', 0, null, -0.8, GF, 0, OCHRE],
    ...LEDGES.map(([a, b]) => ['F', 0, null, a, b, 0, GREY]), ['T', 0, null, 13.7, 14.85, 0, GREY]],
  panes: [
    ['N', 1.85, 8.2, 5.35, 7.6, 0.05, BIG, OFFICE, 5, 1],
    ['N', 2.2, 3.7, 11.35, 13.2, 0.05, BIG, OFFICE, 2, 3], ['N', 4.4, 6.3, 11.35, 13.2, 0.05, BIG, OFFICE, 2, 3], ['N', 6.9, 8.2, 11.35, 13.2, 0.05, BIG, OFFICE, 2, 3],
  ],
  boxes: [
    ...[[0, 0.85], [3.1, 3.7], [6, 6.65], [8.75, W]].map(([a, b]) => ['N', a, b, -0.8, 4.3, -0.6, 0, STONE]), ['N', 0, W, 4.3, GF, -0.6, 0, STONE],
    ['N', 0, 0.7, GF, 14.85, 0, 1.4, GREY],
    ...LEDGES.map(([a, b]) => ['N', 0.7, 8.9, a + 0.01, b - 0.01, 0, 0.29, GREY]), ['N', 0.7, W, 13.71, 14.84, -0.3, 0.29, GREY],
    ['N', 1.55, 8.5, 5.12, 5.35, 0, 0.2, SALMON], ['N', 1.55, 8.5, 7.6, 7.9, 0, 0.2, SALMON], ['N', 1.55, 1.85, 5.35, 7.6, 0, 0.2, SALMON], ['N', 8.2, 8.5, 5.35, 7.6, 0, 0.2, SALMON], ['N', 8.5, 8.9, 5.12, 7.94, 0, 0.1, STONE],
    ...[5.8, 6.25, 6.7, 7.15].map((y) => ['N', 1.85, 8.2, y, y + 0.05, 0.05, 0.1, 0x6f7780]),
    ['N', 0.7, 8.6, 13.2, 13.69, 0, 0.2, STONE], ['N', 3.7, 4.4, 11.31, 13.2, 0, 0.2, STONE], ['N', 6.3, 6.9, 11.31, 13.2, 0, 0.2, STONE], ['N', 8.2, 8.6, 11.31, 13.2, 0, 0.2, SALMON], ['N', 8.6, 8.9, 11.31, 13.69, 0, 0.2, STONE],
    ['A', 0.02, 1.5, -0.8, 0.7, 0, 1.1, 0xc79f66], ['A', 1.5, 7.8, -0.8, 0.45, 0, 0.35, 0xc79f66], ['A', 2, 2.95, 0.46, 1.1, 0.02, 0.36, 0xcfccc2],
    ['A', 8.45, 8.6, -0.8, 3.65, 0, 0.1, STONE], ['A', 8.6, 9.6, 3.5, 3.65, 0, 0.1, STONE], ['A', 9.6, 9.75, -0.8, 3.65, 0, 0.1, STONE],
    ...stumps.map((u) => ['N', u, u + 0.2, -0.4, 0.5, -0.4, -0.2, 0xdcd8cd]),
    ['N', 5.96, 6.12, 3.35, 4.15, 0, 1.05, 0xe6e4dc],
  ],
  floors: [['N', [[0, 0], [W, 0], [W, DEEP], [0, DEEP]], 4.29, false, 0x4a3a30], ...LEDGES.flatMap(([a, b]) => wedge(a, b)), ...wedge(13.7, 14.85, W)],
  rails: [['N', 4.4, 6.3, 11.35, 0.5, 0.25, 'bars', 0x33363c], ['N', 6.9, 8.2, 11.35, 0.5, 0.25, 'bars', 0x33363c]],
  boards: [
    ['out', 0, 1.4, 4.85, 14.8, 0.03, 'flank', 0.25], ['signL', 0, 0.95, 3.35, 4.15, 0.03, 'sign', 0.4], ['signR', 0, 0.95, 3.35, 4.15, 0.03, 'sign', 0.4],
    ['N', 0.71, 8.88, 8.36, 10.94, 0.04, 'panels'], ['N', 8.92, 9.75, 4.82, 11.2, 0.04, 'strip'], ['N', 8.92, 9.75, 11.2, 13.69, 0.04, 'slate'],
    ['T', 0.02, 9.1, 13.72, 14.83, 0.03, 'crown'], ['N', 0.02, 0.68, 4.85, 14.8, 1.43, 'edge'],
    ...[2.2, 3.4, 4.7, 5.85].map((u) => ['A', u, u + 0.8, 2.5, 3.9, 0.04, 'dark']),
    ['A', 8.6, 9.6, 0, 3.5, 0.05, 'shutter'], ['A', 2.02, 2.93, 0.48, 1.08, 0.39, 'cooler'], ['N', 6.2, 6.42, 2.3, 2.45, 0.03, 'number'],
  ],
  pictures: {
    flank: [140, 1000, flank], sign: [190, 160, sign], panels: [490, 155, joints('#cf9f78', '#7d6552', [0.16, 0.36, 0.56, 0.74, 0.88], 4)], strip: [60, 400, joints('#cf935c', '#6d5540', [], 9)],
    slate: [60, 170, joints('#565b66', '#3a3e48', [], 5)], crown: [540, 66, joints('#565b66', '#3f434d', [0.2, 0.4, 0.6, 0.8], 4)], edge: [50, 600, joints('#565b66', '#3a3e48', [], 26)],
    dark: [60, 100, (g, w, h) => (ground(g, w, h, '#8d7a62'), (g.fillStyle = '#23272b'), g.fillRect(w * 0.12, h * 0.06, w * 0.76, h * 0.88), (g.fillStyle = '#3b444a'), g.fillRect(w * 0.2, h * 0.1, w * 0.25, h * 0.8))],
    shutter: [100, 300, shutter], cooler: [100, 66, cooler], number: [30, 20, (g, w, h) => (ground(g, w, h, '#2b5f9e'), (g.fillStyle = '#dfe6ee'), g.fillRect(w * 0.25, h * 0.35, w * 0.5, h * 0.3))],
  },
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_22': { 13160: clinic } };
