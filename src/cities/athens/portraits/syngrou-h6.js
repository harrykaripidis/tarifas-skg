// Πάντειον on Λεωφόρος Συγγρού, the end wall with the name and the long side on the underpass. Mapillary 2969741716656421, 1150107149256855 (wall, hedge), 1077817699583351, 2721447674656860 (long side), all August 2022.
// Of the long side only the top storey shows above the parapet of the underpass: the two storeys below repeat it.
import { ground, says } from './draw.js';

const AT = [-1314, 1764];
const MARBLE = 0xcfcec7, WHITE = 0xd6d3c9, MAROON = 0x7c2430;
const LONG = 18.82, HIGH = 13.2, ROW = 0.7, COL = LONG / 16;

/** Slabs are numbered from the top left of the wall, so that the strips with the letters continue the wall behind them. */
const slabs = (g, w, h, col0, cols, row0) => {
  const a = w / cols, b = (a / COL) * ROW;
  for (let r = 0; r * b < h; r++) for (let c = 0; c < cols; c++) {
    const n = Math.abs(Math.sin((r + row0) * 127.1 + (c + col0) * 311.7) * 43758.5) % 1, t = Math.round(n * 14 - 7);
    (g.fillStyle = `rgb(${207 + t},${206 + t},${199 + t - (n > 0.86 ? 10 : 0)})`), g.fillRect(c * a, r * b, a + 1, b + 1);
    (g.fillStyle = 'rgba(120,116,104,.22)'), g.fillRect(c * a, r * b, a, 1), g.fillRect(c * a, r * b, 1, b);
  }
};
function wall(g, w, h) {
  slabs(g, w, h, 0, 16, 0); const m = w / LONG, Y = (y) => h - y * m;
  g.lineCap = 'round';
  const stroke = (col, wide, ...p) => { (g.strokeStyle = col), (g.lineWidth = wide * m), g.beginPath(), p.forEach(([u, y], k) => g[k ? 'lineTo' : 'moveTo'](u * m, Y(y))), g.stroke(); };
  for (const u of [0.6, 1.3, 1.9, 2.6, 3.3]) stroke('#8d7fae', 0.2, [u, 4.6], [u + 0.06, u < 1 ? 7 : 6.1]);
  for (const u of [12.4, 13.3, 14.4, 15.4, 16.3]) stroke('#3b3a3c', 0.2, [u, 4.7], [u + 0.1, 5.4 + (u * 7) % 1], [u + 0.6, 5.9 - (u * 3) % 1], [u + 0.3, 5]);
  for (let k = 0; k < 7; k++) stroke('rgba(120,118,110,.5)', 0.05, [13.7 + k * 0.33, 12.2], [13.8 + k * 0.33, 12.6], [13.95 + k * 0.33, 12.25]);
}
const name = (from, cols, words) => (g, w, h) => {
  slabs(g, w, h, from, cols, 2); const m = w / (cols * COL);
  for (const [text, a, z] of words) [...text].forEach((c, k) => {
    if (c === ' ') return; const x = (a + ((z - a) * (k + 0.5)) / text.length - from * COL) * m;
    says(g, c, x + m * 0.05, h * 0.57, m, 'plain', m * 0.46, 'rgba(90,88,82,.45)', 700), says(g, c, x, h * 0.5, m, 'plain', m * 0.46, '#3a3a38', 700);
  });
};
const glass = (n, rows) => (g, w, h) => {
  ground(g, w, h, '#7c2430'); const a = w / n, b = h / rows;
  for (let r = 0; r < rows; r++) for (let k = 0; k < n; k++) (g.fillStyle = ['#4a659b', '#8b9fb5', '#6480a6', '#a5b2bf', '#526f9f'][(k * 3 + r * 2 + (k >> 2)) % 5]), g.fillRect(k * a + 2, r * b + 2, a - 4, b - 4);
};

const ribbons = [1.5, 5.9, 10.3].flatMap((y) => [['E', 0.6, 11.7], ['E', 11.7, 22.8], ['E', 22.8, 33.9], ['F', 0.5, 12.5], ['F', 12.5, 24.5]].map(([f, a, z]) => [f, a, z, y, y + 1.7, 0.05, 'ribbon']));
const panteion = {
  name: 'syngrou-h6 panteion', at: AT, seed: 26688, levels: 3, gf: 4.4, fh: 4.4, back: 0, first: 9, sun: false, paint: WHITE, slab: [0.2, 0xc4c1b5],
  ring: [[-59.8, -43.1, 2], [-46.4, -56.4, 1], [-28.56, -38.56, 1], [-27.5, -39.62, 1], [-18.67, -30.79, 1], [-19.73, -29.73, 1], [4.6, -5.4, 1], [-8.8, 7.9, 2]],
  frames: { R: { wall: 0 }, F: { wall: 1 }, G: { wall: 2 }, B: { wall: 3 }, H: { wall: 4 }, E: { wall: 5 }, S: { wall: 6 }, W: { wall: 7 } },
  storeys: { 0: [[18.82, 'blind']], 1: [[25.23, 'blind']], 2: [[1.5, 'blind']], 3: [[12.49, 'blind']], 4: [[1.5, 'blind']], 5: [[34.41, 'blind']], 6: [[18.88, 'blind']], 7: [[72.12, 'blind']] },
  plain: [['S', 0, null, -0.8, 4.4, 0, MARBLE], ...['E', 'F', 'G', 'B', 'H'].map((f) => [f, 0, null, -0.8, 4.4, 0, WHITE]), ['W', 0, null, -0.8, 4.4, 0, WHITE], ['R', 0, null, -0.8, 4.4, 0, WHITE]],
  boxes: [
    ['B', 0, 12.49, 13.2, 14.1, -4, 0, WHITE],
    ['W', 71.8, 72.1, 0, 13.1, 0, 0.35, MAROON],
    ['S', 5.1, 6.4, 0.1, 1.5, 8.35, 8.6, 0x4d5b58],
  ],
  boards: [
    ['S', 0, LONG, 0, HIGH, 0.04, 'wall'], ['S', 0, 6 * COL, 11.1, 11.8, 0.07, 'name1'], ['S', 6 * COL, LONG, 11.1, 11.8, 0.07, 'name2'],
    ...ribbons, ['B', 1.9, 10.6, 9.7, 12.9, 0.05, 'big'], ['B', 1.9, 10.6, 5.3, 8.5, 0.05, 'big'],
    ['W', 60, 71.8, 0.8, 12.6, 0.05, 'grid'], ['S', 5.18, 6.32, 0.25, 1.42, 8.63, 'notices'],
  ],
  pictures: {
    wall: [640, 449, wall],
    name1: [494, 49, name(0, 6, [['ΠΑΝΤΕΙΟΝ', 0.8, 2.85], ['ΠΑΝΕΠΙΣΤΗΜΙΟ', 3.4, 6.3]])],
    name2: [694, 41, name(6, 10, [['ΚΟΙΝΩΝΙΚΩΝ', 7.15, 9.95], ['Κ Ι', 10.85, 11.6], ['ΠΟΛΙΤΙΚΩΝ', 12.5, 14.8], ['ΕΠΙΣΤΗΜΩΝ', 15.45, 17.9]])],
    ribbon: [440, 68, glass(11, 1)], big: [260, 102, glass(4, 2)], grid: [300, 300, glass(8, 8)],
    notices: [130, 134, (g, w, h) => { ground(g, w, h, '#5d7370'); (g.fillStyle = '#d8cdb8'), g.fillRect(14, 18, 36, 48), g.fillRect(78, 14, 38, 54), (g.fillStyle = '#b0563c'), g.fillRect(20, 26, 24, 16), (g.fillStyle = '#4d5b58'), g.fillRect(w / 2 - 3, 0, 6, h); }],
  },
  rails: [['S', -5, 18.5, 0, 1.8, 8, 'bars', 0xa9aaa4]],
  street: [
    ...[-4, -1.5, 1, 3.5, 6, 8.5, 11, 13.5, 16, 18].map((u, k) => ['thicket', 'S', u, k % 2 ? 6.6 : 6, 1.6]),
    ...[-3, 2, 7, 12, 17].map((u) => ['thicket', 'S', u, 3.6, 1.9]),
    ['mulberry', 'S', 5.9, 4, 1.1], ['mulberry', 'S', 10.2, 6.6, 0.8], ['mulberry', 'S', 15.5, 6.4, 0.8], ['pine', 'S', -2.5, 5, 1.3], ['palm', 'S', -0.5, 3.2, 0.6],
  ],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '12_33': { 26688: panteion } };
