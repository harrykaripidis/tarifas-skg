// Πειραιώς with Αγίου Γεωργίου. Mapillary 254438797117746, 771512624369834, 1260182904925138, 262829606164211 and 217761177656646 (all January 2023).
// Measured from the places recorded with the photos: the cameras in the views and captions of this corner lie 7 to 13 m away from them.
// Cafe and grill stand some 7 m behind the wall of the map, which has seven storeys there: hence the ring drawn back and the terrace of its own.
import { BIG, CAFE, DOOR, PHARMACY, SHOP, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [-3391, 931];
const strokes = (g, x, y, w, h, col) => { (g.strokeStyle = col), (g.lineWidth = h * 0.22), g.beginPath(); for (let k = 0; k < 7; k++) g.moveTo(x + (w * k) / 7, y + h * (k % 2)), g.lineTo(x + (w * (k + 0.7)) / 7, y + h * ((k + 1) % 2)); g.stroke(); };
const scribble = (g, x, y, s, col) => { (g.strokeStyle = col), (g.lineWidth = s * 0.09), g.beginPath(), g.moveTo(x, y); for (let k = 1; k < 7; k++) g.quadraticCurveTo(x + s * (k - 0.8) * 0.4, y - s * (k % 2 ? 0.9 : -0.3), x + s * k * 0.4, y + s * 0.15 * (k % 3)); g.stroke(); };

function banner(g, w, h) {
  ground(g, w, h, '#1b1a1b'), (g.fillStyle = '#8d2a26'), g.fillRect(w * 0.5, h * 0.12, w * 0.5, h * 0.3), (g.fillStyle = '#c9a58c'), g.fillRect(w * 0.6, h * 0.2, w * 0.28, h * 0.18);
  g.save(), g.translate(w * 0.27, h * 0.45), g.rotate(-Math.PI / 2), says(g, 'MEPHISTO', 0, 0, h * 0.8, 'plain', w * 0.36, '#f1efe9'), g.restore(), strokes(g, w * 0.45, h * 0.7, w * 0.45, h * 0.05, '#e8e4da');
}
function dishes(g, w, h) {
  ground(g, w, h, '#c8475a');
  for (let k = 0; k < 7; k++) { const x = w * (0.07 + 0.143 * k); (g.fillStyle = '#f3ede2'), g.beginPath(), g.ellipse(x, h / 2, h * 0.52, h * 0.38, 0, 0, 7), g.fill(), (g.fillStyle = ['#b5713a', '#7d9a45', '#c2552f'][k % 3]), g.beginPath(), g.ellipse(x, h / 2, h * 0.32, h * 0.2, 0, 0, 7), g.fill(); }
}
function glazed(g, w, h) {
  ground(g, w, h, '#2b2c2b');
  for (let k = 0; k < 9; k++) (g.fillStyle = k % 2 ? '#4d5552' : '#3a3f3d'), g.fillRect((w * k) / 9, h * 0.08, w / 9, h * 0.62), (g.fillStyle = '#8b5a34'), g.fillRect(w * (k + 0.3) / 9, h * 0.62, w / 22, h * 0.2);
  (g.fillStyle = '#efeeea'); for (let k = 0; k <= 9; k++) g.fillRect((w * k) / 9 - 3, 0, 6, h); g.fillRect(0, 0, w, h * 0.05);
}
function taverna(g, w, h) {
  ground(g, w, h, '#2a221c'); for (let k = 0; k < 5; k++) (g.fillStyle = '#4d4a42'), g.fillRect(w * (0.03 + 0.2 * k), h * 0.12, w * 0.13, h * 0.45), (g.fillStyle = '#7a4a34'), g.fillRect(w * (0.17 + 0.2 * k), 0, w * 0.025, h);
  for (let k = 0; k < 12; k++) (g.fillStyle = '#c4622c'), g.fillRect(w * (0.03 + 0.08 * k), h * 0.7, w * 0.035, h * 0.2);
}
const lattice = (g, w, h) => { ground(g, w, h, '#575a58'), (g.strokeStyle = '#a9aca8'), (g.lineWidth = 1.5), g.beginPath(); for (let x = -h; x < w; x += 11) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h); g.stroke(), (g.strokeStyle = '#d9d8d2'), (g.lineWidth = 8), g.strokeRect(0, 0, w, h); };
const yoko = (g, w, h) => { ground(g, w, h, '#26211f'), says(g, 'YOKOHAMA', w / 2, h * 0.42, w * 0.9, 'plain', h * 0.44, '#efece6', 800), says(g, 'ΕΜΠΟΡΙΑ - SERVICE ΕΛΑΣΤΙΚΩΝ', w / 2, h * 0.8, w * 0.86, 'plain', h * 0.15, '#e4dfd6'); };
const bluedoor = (g, w, h) => { ground(g, w, h, '#2a5f9c'), (g.fillStyle = '#26303a'), g.fillRect(w * 0.12, h * 0.08, w * 0.76, h * 0.62), (g.strokeStyle = '#a8c0d6'), (g.lineWidth = 2), g.beginPath(); for (let k = 1; k < 7; k++) g.moveTo(w * (0.12 + 0.109 * k), h * 0.08), g.lineTo(w * (0.12 + 0.109 * k), h * 0.7), g.moveTo(w * 0.12, h * (0.08 + 0.089 * k)), g.lineTo(w * 0.88, h * (0.08 + 0.089 * k)); g.stroke(); };
function tyreshop(g, w, h) {
  ground(g, w, h, '#d9d6cc'), (g.fillStyle = '#7f9aa4'), g.fillRect(w * 0.04, h * 0.2, w * 0.92, h * 0.75), (g.fillStyle = '#2f86b5'), g.fillRect(w * 0.04, h * 0.2, w * 0.92, h * 0.09);
  for (const x of [0.14, 0.58]) (g.fillStyle = '#2f3c42'), g.fillRect(w * x, h * 0.33, w * 0.3, h * 0.56), (g.fillStyle = '#3f9fce'), g.fillRect(w * (x + 0.08), h * 0.42, w * 0.13, h * 0.1);
  scribble(g, w * 0.3, h * 0.13, w * 0.12, '#4a4a4c');
}
const tags = (g, w, h) => { ground(g, w, h, '#dedbd2'), scribble(g, w * 0.1, h * 0.25, w * 0.35, '#55555a'), scribble(g, w * 0.15, h * 0.5, w * 0.3, '#6b4a4a'), scribble(g, w * 0.1, h * 0.72, w * 0.34, '#4a4a55'); };
const flag = (g, w, h) => { ground(g, w, h, '#b5d334'), (g.fillStyle = '#e3efb0'), g.fillRect(0, 0, w * 0.08, h), g.save(), g.translate(w * 0.55, h * 0.6), g.rotate(-Math.PI / 2), strokes(g, -h * 0.28, -w * 0.2, h * 0.56, w * 0.4, '#f7f9ec'), g.restore(); };
const stone = (g, w, h) => { ground(g, w, h, '#bfa66f'); for (let y = 0, r = 0; y < h; y += 17, r++) for (let x = -(r % 2) * 14; x < w; x += 29) (g.fillStyle = ['#d3bd86', '#c9ae74', '#dbc994'][(r * 3 + (x >> 3)) % 3 | 0] || '#d3bd86'), g.fillRect(x + 1, y + 1, 27, 15); };
const pinktag = (g, w, h) => { ground(g, w, h, '#d9c6c4'), scribble(g, w * 0.08, h * 0.6, w * 0.32, '#c2568e'); };

const WHITE = 0xe4e1d8, YELLOW = 0xd9cb8c, STEEL = 0x33403c;
const cafe = {
  name: 'peiraios-georgiou cafe', at: AT, seed: 10135, levels: 1, gf: 5.2, fh: 3, back: 0, first: 9, paint: 0xcfc6b4, slab: [0.15, 0xb8b0a0],
  ring: [[7.2, -43.8, 2], [12.8, -47, 1], [20.6, -34.5, 1], [-5.6, -15.7, 1], [-15, -29.7, 0]],
  frames: { E: { wall: 1 }, N: { wall: 2 }, W: { wall: 3 } },
  storeys: { 1: [[14.73, 'blind']], 2: [[32.24, 'blind']], 3: [[16.86, 'blind']] },
  plain: [['N', 0, 14.2, -0.8, 5.2, 0, 0x8a5a45], ['N', 14.2, 15.4, -0.8, 5.2, 0, 0xa7947c], ['N', 15.4, null, -0.8, 5.2, 0, WHITE], ['W', 0, null, -0.8, 3.3, 0, 0xb3694c], ['W', 0, null, 3.3, 5.2, 0, 0x45444a], ['E', 0, null, -0.8, 5.2, 0, YELLOW]],
  panes: [['N', 29.9, 31.9, 3.2, 8.6, 1.56, BIG, CAFE]],
  boxes: [
    ['N', 13.6, 14.1, -0.8, 3, 2.6, 3.1, 0x9a5f48], ['N', 0.1, 0.5, -0.8, 3, 2.6, 3, 0x7d4c3a], ['N', 5, 5.3, -0.8, 3, 2.6, 2.9, 0x6b4537], ['N', 9.3, 9.6, -0.8, 3, 2.6, 2.9, 0x6b4537],
    ['N', 14.35, 15.3, 0, 2.6, 0, 0.06, 0x2f6a45], ['N', 15.4, 28.3, 3.5, 5.1, -0.3, 0.12, WHITE],
    ...[15.5, 19.7, 21.9, 25, 28.1].map((u) => ['N', u, u + 0.15, -0.8, 3, 3, 3.15, 0xf0efec]), ['N', 15.5, 28.25, 2.85, 3.02, 2.98, 3.17, 0xf0efec],
    ['N', 20.9, 21.5, 0, 1.5, 3.6, 4.1, 0xb8303a], ['N', 28.5, 32.2, -0.8, 9.7, -8, 1.5, YELLOW], ['N', 28.4, 32.3, 9.7, 9.95, -8, 2.4, 0xc9bd86],
    ...[28.6, 29.55, 31.75].map((u) => ['N', u, u + 0.32, -0.8, 9.2, 1.5, 1.95, 0xe0d28f]),
  ],
  floors: [['N', [[0, 0], [15.3, 0], [15.3, 8.6], [0, 8.6]], 0.06, false, 0x9b5a4a]],
  cloths: [['N', 0, 14.1, 5.15, 3.2, 2.05, 0x3b3b3e], ['N', 0.1, 5, 3.15, 4.7, 0.75, 0xd8cdb4], ['N', 5.2, 13.6, 3.12, 5, 0.8, 0xdccfb3], ['N', 15.4, 28.3, 3.9, 3.3, 0.8, 0xe6e2d8]],
  rails: [['N', 0.3, 13, 0, 1, 6.2, 'bars', STEEL]],
  hedges: [['N', 15.6, 20.6, 3.8, 1], ['N', 23.2, 27, 3.8, 0.9], ['N', 28.7, 32, 4.2, 1.1]],
  boards: [['N', 0.6, 13.5, 0, 2.9, 0.06, 'taverna', 0.12], ['N', 15.7, 28, 0, 2.8, 2.9, 'glazed', 0.12], ['N', 16, 27.7, 4.3, 5, 0.18, 'dishes', 0.15], ['N', 30, 31.6, 3.4, 8, 1.62, 'banner', 0.1], ['N', 27.4, 28.3, 3.3, 4, 3.25, 'redsign', 0.2]],
  pictures: { taverna: [640, 150, taverna], glazed: [640, 150, glazed], dishes: [640, 40, dishes], banner: [130, 370, banner], redsign: [100, 78, (g, w, h) => { ground(g, w, h, '#b3242c'), strokes(g, w * 0.15, h * 0.35, w * 0.7, h * 0.3, '#f0d9a0'); }] },
  street: [...[9, 9.2, 17.7, 26.2, 34.7].map((u, k) => ['clear', 'N', u, k ? 11.5 : 20, 2, 'tree']), ['bush', 'N', 5.1, 5.6, 1.2], ['scooter', 'N', 26.6, 5.2], ['scooter', 'N', 27.6, 5.2]],
  glows: [['N', 7, 3, 5, 2.4, 2, 1.1], ['N', 22, 3.2, 5, 2.4, 2, 1.1]],
};

const LIME = 0x4b9a3a;
const tyres = {
  name: 'peiraios-georgiou tyres', at: AT, seed: 26271, levels: 1, gf: 4.7, fh: 3, back: 0, first: 9, paint: 0xdad6cb, slab: [0.2, 0xcfcabd], worn: { T: 0.5 },
  ring: [[-104.3, -35.8, 1], [-47.2, -59.3, 1], [-41.2, -50.8, 2], [-47.3, -47.3, 1], [-44, -43.3, 2], [-38.5, -46.3, 1], [-31.2, -36.5, 2], [-29.6, -37.5, 1], [-17.5, -4.7, 1], [-35.2, 7.8, 2], [-40.9, 0.4, 2], [-34.5, -5.1, 2], [-38.8, -10.7, 2], [-35.3, -13.6, 2], [-42.8, -22.4, 2], [-51.7, -15.8, 2], [-57.4, -22.7, 2], [-81.9, -4.8, 1], [-90.1, -16.7, 2], [-86.4, -19.1, 1], [-92.8, -29.9, 2], [-99.2, -27.1, 1]],
  frames: { T: { wall: 8 }, G: { wall: 7 } },
  storeys: { 0: [[61.74, 'blind']], 1: [[10.4, 'blind']], 3: [[5.18, 'blind']], 5: [[12.22, 'blind']], 7: [[34.96, 'blind']], 8: [[21.66, 'blind']], 17: [[14.45, 'blind']], 19: [[12.55, 'blind']], 21: [[10.08, 'blind']] },
  plain: [['T', 0, 3.2, -0.8, 0.5, 0.01, 0x2f619b], ['T', 0, 3.2, 0.5, 4.7, 0, WHITE], ['T', 3.2, null, -0.8, 4.7, 0, WHITE, 0.5], ['G', 0, null, -0.8, 4.7, 0, 0xe6e4dc]],
  panes: [['T', 3.9, 9.6, 3.2, 4.1, 0.05, SHOP, SMALL, 3], ['T', 12.2, 17.3, 3.2, 4.1, 0.05, SHOP, SMALL, 2], ['T', 18.6, 20.2, 0, 2.7, 0.05, DOOR, PHARMACY], ['T', 4.6, 6.1, 5.9, 8.2, 0.05, WINDOW], ['T', 9.4, 11, 5.5, 8.1, 0.05, WINDOW], ['G', 3.4, 9, 0.9, 3, 0.05, SHOP, PHARMACY, 3]],
  boxes: [
    ['T', 0, 11.9, 4.7, 9.1, -9, 0, 0xe2ddcf], ['T', 0, 11.9, 9.1, 9.35, -9, 0.15, 0xcdc6b6], ['T', 2.4, 21.66, 4.4, 4.68, 0, 1.3, 0xd6d1c4], ['T', 0, 2.3, 4.75, 5.7, 0, 1.1, 0xd2c9b4], ['T', 8.1, 11.8, 4.75, 5.7, 0, 1.1, 0xe0dbce],
    ['T', 0.7, 2.2, 5.75, 8, 0, 0.05, 0xc9a871], ...[12.1, 15, 18.2, 20.7].map((u) => ['T', u, u + 0.3, 4, 4.4, 0, 1.1, LIME]), ['T', 18.4, 20.4, 3, 4.3, 0, 0.09, 0x7a4326], ['T', 18.4, 18.6, 0, 3, 0, 0.12, LIME], ['T', 20.2, 20.4, 0, 3, 0, 0.12, LIME],
    ['G', 0, 12, 4.4, 4.68, 0, 0.9, 0xd6d1c4], ['G', 1.5, 2.9, 0, 3.3, 0, 0.1, LIME], ['G', 0.55, 0.95, 4.9, 6.3, 0.3, 0.5, LIME], ['G', 0.1, 1.4, 5.4, 5.8, 0.29, 0.51, LIME],
  ],
  rounds: [['T', 2.7, 0.8, 0.36, 0, 1.2, 0x242526], ['T', 5, 0.9, 0.38, 0, 1.4, 0x242526], ['T', 6.1, 0.9, 0.38, 0, 1.5, 0x2a2b2c]],
  boards: [['T', 0.05, 2.7, 3.2, 4.3, 0.12, 'yoko', 0.15], ['T', 0.1, 1.3, 0, 2.9, 0.07, 'bluedoor'], ['T', 1.7, 3, 0, 2.6, 0.07, 'bluedoor'], ['T', 3.9, 8.5, 0, 3.05, 0.07, 'tyreshop', 0.05], ['T', 8.8, 10.5, 0, 2.9, 0.09, 'sheet'], ['T', 10.7, 12, 0, 3, 0.06, 'tags'], ['T', 12.2, 14.6, 0, 3, 0.07, 'lattice'], ['T', 15, 17.4, 0, 3, 0.07, 'lattice'], ['T', 17.5, 18.4, -0.1, 4.3, 0.08, 'stone'], ['T', 20.45, 21.6, -0.1, 4.3, 0.08, 'stone'], ['G', 0.05, 1.45, -0.1, 4.3, 0.08, 'stone'],
    ['T', 15.3, 16, 0.3, 4.1, 6.4, 'flag'], ['T', 21, 21.7, 0.3, 4.1, 6.8, 'flag']],
  pictures: { yoko: [320, 133, yoko], bluedoor: [120, 270, bluedoor], tyreshop: [460, 305, tyreshop], sheet: [60, 100, (g, w, h) => { ground(g, w, h, '#33493f'), (g.fillStyle = '#3f594d'); for (let k = 0; k < 4; k++) g.fillRect(w * (0.08 + 0.25 * k), 0, w * 0.1, h); }], tags: [140, 320, tags], lattice: [220, 275, lattice], stone: [100, 440, stone], flag: [70, 380, flag] },
  street: [...[[-0.6, 10.1], [7.9, 9.8], [16.4, 9.6], [24.9, 9.3]].map(([u, o]) => ['clear', 'T', u, o, 2, 'tree']), ['mulberry', 'T', 14, 5.9, 0.6], ['mulberry', 'T', 20.5, 6.3, 0.6]],
  hedges: [['T', 16.6, 20, 6.4, 0.8]],
  glows: [['T', 19.4, 1.2, 2.4, 2, 2, 1.1]],
};

const ROSE = 0xe4d3cf, GRID = 0xece7e2;
// A window of the wall shader fills about half its pane: the panes are as high as the storey for that reason.
const cols = [3.9, 6.6, 10.35, 15.2, 18.15, 20.65, 24.15, 28.1, 33.7];
const rows = [1.52, 4.62, 7.72, 10.82];
const pink = {
  name: 'peiraios-georgiou pink', at: AT, seed: 10439, levels: 4, gf: 4.6, fh: 3.1, back: 0, first: 9, paint: ROSE, slab: [0.2, GRID],
  ring: [[26.6, 11.8, 1], [32, 19.6, 2], [2.1, 39.9, 2], [-3.3, 32.1, 1]],
  frames: { E: { wall: 0 }, P: { wall: 3 } },
  storeys: { 0: [[9.48, 'blind']], 3: [[36.14, 'blind']] },
  plain: [['P', 0, null, -0.8, 4.6, 0, ROSE], ['E', 0, null, -0.8, 4.6, 0, ROSE]],
  panes: [...cols.flatMap((u) => rows.map((y, k) => ['P', u - 1.22, u + 1.22, y, y + 3.04, 0.04, WINDOW, 0, 1, k])), ...[4.2, 7.3, 10.4].flatMap((y, k) => [['P', 11.6, 13.4, y, y + 0.8, 0.05, WINDOW, 0, 1, k], ['P', 29.8, 32, y, y + 0.8, 0.05, WINDOW, 0, 1, k]]), ['P', 11.6, 12.9, 0, 2.5, 0.05, DOOR], ['P', 29.6, 32.2, 0, 2.5, 0.05, DOOR]],
  boxes: [...[1.3, 4.6, 7.7, 10.8].map((y) => ['P', 0, 36.1, y - 0.15, y + 0.15, 0, 0.06, GRID]), ...[0, 5.3, 11.2, 13.6, 22.3, 29.2, 32.4, 35.85].map((u) => ['P', u, u + 0.25, 2.5, 13.9, 0, 0.09, GRID]), ['P', 29.3, 32.5, 2.6, 2.8, 0, 1, GRID], ['P', 11.3, 13.2, 2.6, 2.75, 0, 0.8, GRID], ...[[4.9, 10.9], [9.1, 10.7], [18.9, 7.7], [22, 7.6], [24.9, 9]].map(([u, y]) => ['P', u, u + 0.8, y - 0.3, y + 0.3, 0.05, 0.4, 0xd5d5d0])],
  cloths: [['P', 2.9, 4.9, 13.4, 0.9, 0.6, 0x8d8a86], ['P', 5.8, 7.5, 13.4, 0.9, 0.6, 0x8d8a86], ['P', 9.5, 11.1, 13.4, 0.9, 0.6, 0x8d8a86]],
  boards: [['P', 25.2, 27.2, 0.3, 1.1, 0.07, 'pinktag'], ['P', 34.4, 35.8, 0.3, 1.1, 0.07, 'pinktag']],
  pictures: { pinktag: [160, 64, pinktag] },
  street: [['clear', 'P', 1.7, 12.5, 2, 'tree'], ['clear', 'P', 20, 11, 2, 'tree'], ['fan', 'P', 26, 7, 0.72], ['mulberry', 'P', 22.2, 8, 0.6], ['pine', 'P', 17.7, 8.6, 0.5], ['bush', 'P', 20, 8.6, 2.2], ['bush', 'P', 28.5, 6.4, 2.4], ['bush', 'P', 34.5, 3, 2.4]],
  hedges: [['P', 20.3, 30, 8.8, 1.1]],
  // in two, since the test lets nothing stand more than 20 m from a corner of its house
  rails: [['P', 1, 15.7, 0, 1, 12, 'bars', 0x33363a], ['P', 20.5, 35, 0, 1, 12, 'bars', 0x33363a]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '4_30': { 10135: cafe, 26271: tyres, 10439: pink } };
