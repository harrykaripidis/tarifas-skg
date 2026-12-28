// Λεωφόρος Αλεξάνδρας, the yellow block behind its garden on the corner of the uphill side street (alexandras-h13). Measured on Mapillary 2034386150225814 and 552269083725407 (January 2023), 1157381968449087, 755831365413997 and 489141369386651 (February 2022).
// It has no shops: the notes said so, the photographs show a fenced garden. The names on the plates of the doctors are left out.
import { BIG, OFFICE, WINDOW, ground, says } from './draw.js';

const AT = [923, -1589];
const GF = 3.8, FH = 3.1, Y = (k) => GF + FH * (k - 1);
const YELLOW = 0xecd79c, WHITE = 0xf1ede2, SIDE = 0xcdb48f, SLAB = 0xe0d7bf, BAR = 0xe4dfcf, BLUE = 0x3f6684, NAVY = 0x2b3440;
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

const shutter = (g, w, h) => { ground(g, w, h, '#ddd5c0'); (g.fillStyle = '#5f4638'), g.fillRect(w * 0.07, h * 0.04, w * 0.86, h * 0.96); (g.fillStyle = '#46332a'); for (let y = h * 0.07; y < h; y += 6) g.fillRect(w * 0.07, y, w * 0.86, 2); g.fillRect(w * 0.49, h * 0.04, w * 0.02, h); };
const glass = (curtain) => (g, w, h) => {
  ground(g, w, h, '#eeebe2');
  for (const x of [0.09, 0.53]) { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, curtain ? '#7b8688' : '#4c565b'), f.addColorStop(1, curtain ? '#3d474b' : '#20272b'), (g.fillStyle = f), g.fillRect(w * x, h * 0.06, w * 0.38, h * 0.88); }
  if (curtain) (g.fillStyle = 'rgba(245,243,235,.55)'), g.fillRect(w * 0.12, h * 0.06, w * 0.12, h * 0.88), g.fillRect(w * 0.76, h * 0.06, w * 0.12, h * 0.88);
};
const tag = (g, r, x, y, s, col) => { (g.strokeStyle = col), (g.lineWidth = Math.max(2, s * 0.14)), (g.lineJoin = g.lineCap = 'round'); for (let k = 0; k < 4; k++) { const a = x + s * 0.62 * k, t = r(); g.beginPath(), g.ellipse(a + s * 0.25, y, s * (0.2 + 0.12 * t), s * (0.35 + 0.2 * r()), t - 0.5, t * 5, t * 5 + 3.4 + 2 * r()), g.lineTo(a + s * 0.6 * r(), y + s * (0.6 - r())), g.stroke(); } };
/** The wall along the side street: scribbles in a band as high as an arm reaches from the slope, and the iron door of the cellar. */
function scrawl(g, w, h) {
  ground(g, w, h, '#cdb48f'); const m = w / 8.4, r = dice(11), y = (v) => h - v * m;
  for (let k = 0; k < 7; k++) tag(g, r, m * (0.2 + 0.75 * k), y(2.5 - 0.06 * k), m * 0.8, ['#a84b45', '#b8615a', '#7f8790', '#6c7681'][k < 3 ? k % 2 : 2 + (k % 2)]);
  for (let k = 0; k < 9; k++) tag(g, r, m * (3 + 0.58 * k), y(1.3 + 1.2 * r()), m * 0.32, ['#2e2c30', '#5b4a6a', '#43505c'][k % 3]);
  (g.fillStyle = '#b9a88a'), g.fillRect(m * 5.6, y(2.1), m * 1.3, m * 2.1), (g.fillStyle = '#33353a'), g.fillRect(m * 5.7, y(2), m * 1.1, m * 2);
  (g.strokeStyle = '#7d8084'), (g.lineWidth = 2), g.beginPath(); for (let k = 1; k < 7; k++) g.moveTo(m * (5.7 + 0.157 * k), y(2)), g.lineTo(m * (5.7 + 0.157 * k), h); g.moveTo(m * 5.7, y(1)), g.lineTo(m * 6.8, y(1)); g.stroke();
}
const corner = (g, w, h) => { ground(g, w, h, '#ecd79c'); const r = dice(5); tag(g, r, w * 0.1, h * 0.25, w * 0.35, '#b5483f'), tag(g, r, w * 0.1, h * 0.48, w * 0.32, '#26262a'), tag(g, r, w * 0.12, h * 0.7, w * 0.3, '#26262a'); };
const strokes = (g, x, y, w, col, h) => { (g.fillStyle = col); for (let k = 0; k < 9; k++) g.fillRect(x + (w * k) / 9, y, (w / 9) * (k % 3 ? 0.8 : 0.55), h); };
const dental = (g, w, h) => { ground(g, w, h, '#dedfd8'); (g.fillStyle = '#3d8a62'), g.beginPath(), g.arc(w * 0.09, h * 0.42, h * 0.17, 0, 7), g.fill(); says(g, 'ΕΠΑΝΟΡΘΩΤΙΚΗ', w * 0.56, h * 0.34, w * 0.72, 'plain', h * 0.26, '#2f4a44'), says(g, 'ΟΔΟΝΤΙΑΤΡΙΚΗ', w * 0.56, h * 0.62, w * 0.72, 'plain', h * 0.26, '#2f4a44'), strokes(g, w * 0.12, h * 0.83, w * 0.76, '#6d7a76', h * 0.07); };
const cross = (g, w, h) => { ground(g, w, h, '#f1f0ec'); strokes(g, w * 0.08, h * 0.1, w * 0.84, '#33363a', h * 0.1); (g.fillStyle = '#c8262c'), g.fillRect(w * 0.15, h * 0.36, w * 0.09, h * 0.34), g.fillRect(w * 0.07, h * 0.47, w * 0.25, h * 0.12); strokes(g, w * 0.42, h * 0.4, w * 0.48, '#4c5054', h * 0.08), strokes(g, w * 0.42, h * 0.57, w * 0.48, '#4c5054', h * 0.08), strokes(g, w * 0.08, h * 0.82, w * 0.84, '#8a4a4a', h * 0.06); };
const plates = (g, w, h) => { ground(g, w, h, '#cdb48f'); for (const x of [0, 0.52]) (g.fillStyle = '#2d5a9c'), g.fillRect(w * x, h * (x ? 0.2 : 0), w * 0.46, h * 0.75), strokes(g, w * (x + 0.05), h * (x ? 0.35 : 0.16), w * 0.36, '#dfe6ee', h * 0.13), strokes(g, w * (x + 0.05), h * (x ? 0.6 : 0.42), w * 0.36, '#dfe6ee', h * 0.13); };
const fan = (g, w, h) => { ground(g, w, h, '#dcdad2'); (g.fillStyle = '#8b8d8b'), g.beginPath(), g.arc(w * 0.37, h * 0.5, h * 0.4, 0, 7), g.fill(), (g.strokeStyle = '#c9c9c3'), (g.lineWidth = 2); for (const r of [0.12, 0.22, 0.32]) g.beginPath(), g.arc(w * 0.37, h * 0.5, h * r, 0, 7), g.stroke(); };

const COLS = [2.65, 6.4, 10, 13.6, 17.2, 20.8];
// s shutter down, g glass, c glass with curtains, w a window that is lit at night
const FRONT = ['ssssss', 'swgcwc', 'cwccwc', 'gwssws', 'sswsgs', 'wsgsws'], END = 'sgsssg', FLANK = ['sgs', 'wsg', 'sws', 'gsw', 'ssg'];
const NAME = { s: 'shutter', g: 'glass', c: 'curtain' };
const boards = [], panes = [];
const hole = (f, u, y, wide, high, kind) => (kind === 'w' ? panes.push([f, u - wide / 2, u + wide / 2, y, y + high, 0.04, WINDOW, 0, 1, 1]) : boards.push([f, u - wide / 2, u + wide / 2, y, y + high, 0.04, NAME[kind]]));
FRONT.forEach((row, k) => [...row].forEach((c, i) => hole('N', COLS[i], Y(k + 1) + 0.02, 1.4, 2.3, c)));
[...END].forEach((c, k) => hole('N', 25, Y(k + 1) + 0.95, 1.5, 1.35, c));
FLANK.forEach((row, k) => [...row].forEach((c, i) => hole('W', [9.6, 12.2, 15][i], Y(k + 2) + 0.02, 1.3, 2.25, c)));
[[9.2, 's'], [11.8, 'g'], [15, 'g']].forEach(([u, c]) => hole('W', u, Y(1) + 0.75, 1.15, 1.6, c));

const units = [['W', 10.3, 4.15], ['W', 12.9, 4.1], ['W', 14, 4.05], ['N', 4.6, Y(1) + 0.05], ['N', 8.1, 2.5], ['N', 18.9, 2.6], ['N', 11.9, Y(2) + 2], ['N', 19.2, Y(4) + 2], ['N', 8.6, Y(3) + 2]];
const balconies = [1, 2, 3, 4, 5, 6, 7].flatMap((k) => [
  ['N', k === 1 ? 0 : -1.2, k === 7 ? 27.5 : 22.7, Y(k) - 0.18, Y(k), 0, 1.2, SLAB],
  ...(k > 1 ? [['W', 8.2, 16.7, Y(k) - 0.18, Y(k), 0, 1.2, SLAB]] : []),
]);
const rails = [1, 2, 3, 4, 5, 6, 7].flatMap((k) => [
  ['N', k === 1 ? 0.03 : -1.17, k === 7 ? 27.45 : 22.65, Y(k), 0.95, 1.16, 'bars', BAR],
  ...(k > 1 ? [['W', 8.25, 17.85, Y(k), 0.95, 1.16, 'bars', BAR]] : [['R', 0, 1.16, Y(k), 0.95, 0, 'bars', BAR]]),
  ...(k < 7 ? [['E', 0, 1.16, Y(k), 0.95, 0, 'bars', BAR]] : []),
]);

const yellow = {
  name: 'alexandras-h13 yellow', at: AT, seed: 18028, levels: 8, gf: GF, fh: FH, back: 1, first: 1, sun: true, paint: YELLOW, slab: [0.18, SLAB],
  ring: [[-15.9, 11, 1], [-11.9, -5.2, 0], [-0.4, -2.1, 2], [-1.1, -0.7, 2], [14.8, 3.1, 0], [10.8, 17.8, 1]],
  frames: {
    W: { wall: 0 }, N: { wall: 5 }, R: { wall: 5, from: [0.03, 0], to: [0.03, 1.16] }, E: { wall: 5, from: [22.65, 1.16], to: [22.65, 0] },
    L: { wall: 5, from: [0, 0], to: [0, 3.4] }, Q: { wall: 5, from: [27.4, 3.4], to: [27.4, 0] },
  },
  storeys: { 0: [[16.72, 'blind', { tint: SIDE }]], 5: [[22.9, 'blind'], [27.5, 'blind', { tint: WHITE }]] },
  worn: { W: 0.3 },
  plain: [['W', 0, null, -0.8, GF, 0, SIDE], ['N', 0, null, -0.8, GF, 0, YELLOW]],
  panes: [...panes, ['N', 11.3, 13.1, 0.27, 3, 0.05, BIG, OFFICE]],
  boxes: [
    ...balconies,
    // the first floor of the white end is still yellow
    ['N', 22.9, 27.48, Y(1), Y(2), 0, 0.02, YELLOW],
    ...[1, 2, 3, 4, 5, 6].flatMap((k) => [8.2, 15.4].map((u) => ['N', u, u + 0.06, Y(k), Y(k) + 1.9, 0, 1.1, 0xd9cba6])),
    ...units.map(([f, u, y]) => [f, u, u + 0.8, y, y + 0.55, 0, 0.32, 0xd9d7cf]),
    ['N', 11.1, 13.3, 3, 3.2, 0, 0.7, SLAB],
    ['N', 0, 3.2, -0.8, 0.4, 3.2, 3.4, 0xcfc6b2], ['N', 4.5, 27.4, -0.8, 0.4, 3.2, 3.4, 0xcfc6b2], ['L', 0, 3.2, -0.8, 0.4, -0.2, 0, 0xcfc6b2], ['Q', 0.2, 3.4, -0.8, 0.4, -0.2, 0, 0xcfc6b2],
  ],
  floors: [['N', [[0.1, 0], [27.3, 0], [27.3, 3.3], [0.1, 3.3]], 0.25, true, 0x6f6a48]],
  rails: [
    ...rails, ['N', 0.05, 3.2, 0.4, 1.25, 3.3, 'bars', BAR], ['N', 3.2, 4.5, 0.05, 1.6, 3.3, 'bars', 0xf0eee6], ['N', 4.5, 27.35, 0.4, 1.25, 3.3, 'bars', BAR],
    ['L', 0.05, 3.3, 0.4, 1.25, -0.1, 'bars', BAR], ['Q', 0.1, 3.35, 0.4, 1.25, -0.1, 'bars', BAR],
    ...[[1.5, 9], [17, 19.2], [22.7, 24.4]].map(([a, z]) => ['N', a, z, -0.1, 1, 10.5, 'ornate', 0x2c4a3e]),
  ],
  cloths: [
    ['N', 11.8, 18.6, Y(3) - 0.25, 1.5, 0.6, 0x5f8ba3], ['N', 19.4, 22.6, Y(2) - 0.25, 1.2, 0.3, BLUE], ['N', 12, 18.4, Y(5) - 0.25, 1.4, 0.6, BLUE], ['N', 0.2, 10.5, Y(6) - 0.25, 1.4, 0.6, BLUE],
    ['N', 11.6, 16.4, Y(6) - 0.25, 1.3, 0.5, 0xcfc6b0], ['N', 0.6, 6, Y(7) - 0.25, 1.4, 0.6, 0x5c7484], ['N', 7, 14.5, Y(7) - 0.25, 1.4, 0.4, 0xddd6c2], ['N', 0.2, 9, Y(3) - 0.22, 1.1, 0.2, NAVY], ['N', 0.2, 9, Y(4) - 0.22, 1.1, 0.2, NAVY],
    ['W', 9, 16.4, Y(3) - 0.22, 1.1, 0.25, NAVY], ['W', 9, 16.4, Y(4) - 0.22, 1.1, 0.25, NAVY], ['W', 9, 16.4, Y(6) - 0.22, 1.2, 0.4, BLUE],
  ],
  boards: [
    ...boards, ...units.map(([f, u, y]) => [f, u, u + 0.8, y, y + 0.55, 0.34, 'fan']),
    ['N', 1.9, 3.4, 1.2, 2.9, 0.04, 'glass'], ['N', 6, 7, 1.1, 2.9, 0.04, 'glass'], ['N', 9.2, 10.7, 1.2, 2.8, 0.04, 'shutter'], ['N', 16.4, 18, 1.2, 2.8, 0.04, 'shutter'], ['N', 24.5, 26.1, 0.27, 2.8, 0.04, 'shutter'],
    ['W', 8.3, 16.7, -0.1, 3.7, 0.03, 'scrawl'], ['N', 0.02, 1.2, 0.27, 3.6, 0.03, 'corner'], ['W', 15.8, 16.65, 6, 6.5, 0.05, 'plates'],
    ['N', 0.3, 1.7, 5.9, 6.6, 0.05, 'grey'], ['N', 14.5, 15.8, Y(1) + 1.75, Y(1) + 2.75, 0.06, 'cross', 0.05], ['N', 19.7, 22, Y(2) + 2.35, Y(2) + 2.88, 0.08, 'dental', 0.05],
  ],
  pictures: {
    shutter: [110, 180, shutter], glass: [110, 180, glass(false)], curtain: [110, 180, glass(true)], scrawl: [672, 304, scrawl], corner: [120, 320, corner], plates: [110, 64, plates], fan: [80, 55, fan],
    grey: [140, 70, (g, w, h) => { ground(g, w, h, '#a9aaa2'), strokes(g, w * 0.3, h * 0.3, w * 0.6, '#7d837f', h * 0.12), strokes(g, w * 0.3, h * 0.58, w * 0.6, '#7d837f', h * 0.1); }], cross: [130, 100, cross], dental: [260, 60, dental],
  },
  glows: [['N', 12.2, 1, 2.4, 1.8, 2, 0.8]],
  street: [
    ['clear', 'N', 10.8, 10.3, 2, 'tree'], ...[2, 7, 12, 17, 22, 26].map((u) => ['clear', 'N', u, 2, 3.2, 'stuff']),
    ['orange', 'N', 2.9, 1.8, 1], ['bush', 'N', 5.8, 1.9, 0.9], ['palm', 'N', 14.3, 1.9, 0.55], ['palm', 'N', 15.6, 1.7, 0.42], ['cypress', 'N', 19.9, 1.9, 0.6], ['cypress', 'N', 20.6, 1.6, 0.7], ['cypress', 'N', 21.3, 2, 0.58], ['bush', 'N', 22.6, 1.9, 1], ['bush', 'N', 18.6, 2, 0.7],
    ['mulberry', 'N', 5.6, 4.9, 0.55], ['mulberry', 'N', 9, 5, 0.5], ['mulberry', 'N', 17.2, 5, 0.45], ['mulberry', 'N', 25, 4.9, 0.45], ['mulberry', 'N', 13, 9.6, 0.4],
    ['cabinet', 'N', 18.5, 4.1], ['scooter', 'N', 11.2, 6, 80], ['scooter', 'N', 15.4, 6, 95],
  ],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '21_20': { 18028: yellow } };
