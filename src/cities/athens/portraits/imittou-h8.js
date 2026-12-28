// Υμηττού, the glass front of the ΓΡΑΨΑ language school. Measured on Mapillary 137001859027738, 166431272573847 and 471966651601083 (July 2022).
// The house is 1.7 m narrower than on the map: the brick of its neighbour begins on this wall, and is painted here so that the glass keeps its true proportions.
import { BIG, CLOTHES, DOOR, ground, plate, says } from './draw.js';

const AT = [1273, 917];
const WHITE = 0xc9c8c4, BRICK = 0x74362f, GREY = 0xb3b5b5;

const vertical = (g, text, x, y, step, size, col) => [...text].forEach((c, k) => says(g, c, x, y - k * step, 1.2, 'plain', size, col, 800));

/** The whole glass wall in metres of the front, so that the sharper picture of the oval falls on the same bars. Canvas y is turned: Y(y). */
function wall(g) {
  const top = 19.4, Y = (y) => top - y, L = 2.6, R = 12.95;
  const box = (a, z, lo, hi, c) => { g.fillStyle = c; g.fillRect(a, Y(hi), z - a, hi - lo); };
  box(1.75, 13.65, 7.2, top, '#c4c5c4');
  const sky = g.createLinearGradient(0, Y(19), 0, Y(7.6)); sky.addColorStop(0, '#2c4788'), sky.addColorStop(0.5, '#23408a'), sky.addColorStop(1, '#3559a0');
  g.fillStyle = sky, g.fillRect(L, Y(19.05), R - L, 11.65);
  for (const [x, y, r] of [[7.6, 16.7, 1.1], [6.3, 17.6, 0.9], [8.6, 18, 0.7], [10.6, 9.2, 0.9], [9.7, 9, 0.6], [5.4, 16.3, 0.6]]) {
    const f = g.createRadialGradient(x, Y(y), 0, x, Y(y), r); f.addColorStop(0, 'rgba(165,185,220,.6)'), f.addColorStop(1, 'rgba(165,185,220,0)'), (g.fillStyle = f), g.fillRect(x - r, Y(y) - r, 2 * r, 2 * r);
  }
  for (let i = 0; i < 11; i++) for (let j = 0; j < 12; j++) if ((i * 7 + j * 5) % 4 === 0) box(L + i, Math.min(R, L + i + 1), 7.5 + j, 8.5 + j, 'rgba(10,20,60,.16)');
  for (let x = L; x < R + 0.1; x += 1.035) box(x - 0.03, x + 0.03, 7.4, 19.05, '#1b2238');
  for (let y = 7.5; y < 19.1; y += 0.96) box(L, R, y - 0.03, y + 0.03, '#1b2238');
  const banner = (a, z, lo, hi, c) => { (g.fillStyle = c), g.beginPath(), g.moveTo(a, Y(hi)), g.lineTo(z, Y(hi)), g.lineTo(z, Y(lo + 0.75)), g.lineTo((a + z) / 2, Y(lo)), g.lineTo(a, Y(lo + 0.75)), g.fill(); };
  banner(2.25, 4.1, 9.75, 19.4, '#b5443f'), banner(12.05, 13.6, 9.2, 18.8, '#2a4675');
  vertical(g, 'ΑΓΓΛΙΚΑ', 3.2, Y(18.85), -0.76, 0.72, '#dccfcb'), vertical(g, 'ΤΑΧΥΡΥΘΜΑ', 12.85, Y(18.15), -0.69, 0.68, '#c3ccd6');
  ['ΓΑΛΛΙΚΑ', 'ΓΕΡΜΑΝΙΚΑ', 'ΙΤΑΛΙΚΑ', 'ΙΣΠΑΝΙΚΑ'].forEach((t, k) => says(g, t, 3.15, Y(13.35 - 0.62 * k), 1.6, 'plain', 0.3, '#dccfcb'));
  ['ΤΜΗΜΑΤΑ', 'ΕΝΗΛΙΚΩΝ'].forEach((t, k) => says(g, t, 12.85, Y(11.9 - 0.6 * k), 1.4, 'plain', 0.3, '#c3ccd6'));
  oval(g, 8, Y(12.85));
}
function oval(g, x, y) {
  const disc = (dx, dy, a, b, c) => { (g.fillStyle = c), g.beginPath(), g.ellipse(x + dx, y + dy, a, b, 0, 0, 7), g.fill(); };
  disc(0.1, 0.36, 2.85, 1.52, 'rgba(12,18,45,.6)'), disc(0, 0.16, 2.86, 1.52, '#7d1730'), disc(0, 0, 2.86, 1.52, '#b3203f'), disc(0, -0.02, 2.53, 1.29, '#dfe2e6');
  const sweep = (cx, cy, a, b, turn, from, to, col, thick) => { for (let k = 0; k < 40; k++) { const t = from + ((to - from) * k) / 40; (g.strokeStyle = col), (g.lineWidth = 0.02 + thick * Math.sin((Math.PI * (k + 1)) / 41)), g.beginPath(), g.ellipse(cx, cy, a, b, turn, t, t + (to - from) / 34), g.stroke(); } };
  sweep(x - 0.35, y + 0.13, 0.92, 0.78, 0, 1.75, 5.5, '#3b4596', 0.17);
  says(g, 'ΓΡΑΨΑ', x + 0.33, y + 0.13, 2.75, 'plain', 0.76, '#2f2f7c', 800);
  sweep(x - 0.1, y + 0.1, 1.95, 0.3, 0.33, 0.05, 0.95, '#c02a45', 0.13), sweep(x - 0.1, y + 0.1, 1.95, 0.3, 0.33, 1.75, 4.3, '#c02a45', 0.15);
  says(g, 'ΕΚΠΑΙΔΕΥΤΙΚΟΣ', x + 0.88, y - 0.73, 1.55, 'plain', 0.19, '#b52a48'), says(g, 'ΟΜΙΛΟΣ', x + 1.03, y - 0.5, 1.25, 'plain', 0.28, '#b52a48');
  says(g, 'ΚΕΝΤΡΑ ΕΥΡΩΠΑΪΚΩΝ ΓΛΩΣΣΩΝ', x + 0.36, y + 0.6, 2.5, 'plain', 0.16, '#3b3b78');
}
/** The part of the wall from u0 and down from y1, in pixels per metre. */
const part = (u0, u1, y0, y1, ppm) => [Math.round((u1 - u0) * ppm), Math.round((y1 - y0) * ppm), (g) => { g.save(), g.scale(ppm, ppm), g.translate(-u0, -(19.4 - y1)), wall(g), g.restore(); }];

function sign(g, w, h) {
  ground(g, w, h, '#931c30'); const m = w / 8.25;
  (g.fillStyle = '#5c1524'); for (const x of [1.05, 2.1, 6.2, 7.2]) g.fillRect(x * m - 2, 0, 4, h);
  (g.fillStyle = '#9c1e34'), g.fillRect(2.12 * m, 0, 4.06 * m, h);
  (g.fillStyle = '#3a3038'), (g.strokeStyle = '#d5d0d0'), (g.lineWidth = 3), g.beginPath(), g.roundRect(2.45 * m, h * 0.16, 3.4 * m, h * 0.5, 9), g.fill(), g.stroke();
  (g.fillStyle = '#9c1e34'), g.beginPath(), g.arc(2.92 * m, h * 0.42, h * 0.33, 0, 7), g.fill(), g.stroke();
  says(g, 'Δ', 2.92 * m, h * 0.4, m, 'plain', h * 0.36, '#e6e1e1', 800), says(g, 'ΔΙΑΚΡΟΤΗΜΑ', 4.52 * m, h * 0.43, 2.45 * m, 'plain', h * 0.36, '#e6e1e1', 800);
  says(g, 'φροντιστήρια της πόλης', 4.75 * m, h * 0.82, 2.2 * m, 'plain', h * 0.19, '#e3c4c8');
}
function bricks(g, w, h) {
  ground(g, w, h, '#74362f'); for (let y = 0, k = 0; y < h; y += 6, k++) { (g.fillStyle = 'rgba(60,24,22,.35)'), g.fillRect(0, y, w, 1); for (let x = (k % 2) * 8; x < w; x += 16) g.fillRect(x, y, 1, 6); }
}

const frame = (a, z) => [['N', a, a + 0.05, 0.85, 2.6, 0.06, 0.1, 0xf2ead8], ['N', z - 0.05, z, 0.85, 2.6, 0.06, 0.1, 0xf2ead8], ['N', a, z, 2.6, 2.65, 0.06, 0.1, 0xf2ead8], ['N', a, z, 0.8, 0.85, 0.06, 0.1, 0xf2ead8]];
// The tall planting on the roof is left out: the only shapes there are for a roof are drums, and they read as tanks.

const glass = {
  name: 'imittou-h8 grapsa', at: AT, seed: 14201, levels: 5, gf: 7.4, fh: 3, back: 0, first: 9, sun: true, paint: WHITE, slab: [0.2, 0xb9b8b4],
  ring: [[-14.3, -2.8, 2], [-5.8, -4, 2], [-6.4, -10.5, 2], [0.4, -10.6, 0], [3.3, -2.1, 1], [-8.3, 5.9, 0]],
  frames: { N: { wall: 4 } },
  storeys: { 4: [[14.13, 'blind']] },
  plain: [['N', 0, 1.4, -0.8, 7.4, 0, BRICK], ['N', 1.4, null, -0.8, 7.4, 0, GREY]],
  panes: [['N', 2.4, 7.9, 0.7, 3.4, 0.04, BIG, CLOTHES, 3], ['N', 8, 8.9, 0, 3.4, 0.04, DOOR], ['N', 9, 12.8, 0.7, 3.4, 0.04, BIG, CLOTHES, 2], ['N', 0.05, 1.35, 0.5, 3.2, 0.04, BIG, CLOTHES],
    ['N', 2.6, 12.95, 6.75, 7.2, 0.04, BIG, 0, 6]],
  boxes: [
    ['N', 1.6, 2.35, -0.8, 7.2, 0, 0.14, WHITE], ['N', 12.85, 13.65, -0.8, 7.2, 0, 0.14, WHITE],
    ['N', 2.35, 12.85, 5.85, 6.72, 0, 0.3, 0xbdbcb8], ['N', 2.35, 12.85, 7.2, 7.4, 0, 0.2, 0xbdbcb8], ...[4.6, 6.8, 9.5, 11.4].map((u) => ['N', u, u + 0.16, 6.72, 7.2, 0, 0.2, 0xbdbcb8]),
    ['N', 1.75, 13.65, 19.25, 19.45, 0, 0.16, 0xc9c8c4], ['N', 1.42, 1.6, -0.8, 19.3, 0, 0.1, 0x6b6663],
    ...frame(3.2, 3.6), ...frame(6.05, 6.4), ...frame(9.0, 9.4), ...frame(10.9, 11.25),
  ],
  rails: [['N', 0.3, 13.8, -0.1, 0.9, 5.6, 'bars', 0x3a3532]],
  boards: [['N', 1.75, 13.65, 7.4, 19.25, 0.05, 'wall'], ['N', 4.95, 11.05, 10.9, 14.6, 0.08, 'oval', 0.12], ['N', 3.65, 11.9, 7.5, 8.6, 0.12, 'sign', 0.15], ['N', 0, 1.4, 7.4, 13.6, 0.04, 'bricks'], ['N', 8.55, 9.45, 5.95, 6.6, 0.32, 'of']],
  pictures: { wall: part(1.75, 13.65, 7.4, 19.25, 56), oval: part(4.95, 11.05, 10.9, 14.6, 105), sign: [660, 88, sign], bricks: [84, 372, bricks], of: plate(90, 65, '#bdbcb8', [['OF', 0.54, 'plain', 56, '#dddcd8']]) },
  glows: [['N', 5.2, 1.2, 3, 2.4, 1.8, 1.2], ['N', 10.9, 1.2, 3, 2.4, 1.8, 1.2]],
  street: [['clear', 'N', 0.1, 5.5, 1.5, 'tree'], ['clear', 'N', 9.6, 5.3, 1.5, 'tree'], ['mulberry', 'N', 1, 4.7, 0.9], ['mulberry', 'N', 5.8, 4.7, 0.9], ['mulberry', 'N', 10.65, 4.7, 0.9]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '23_30': { 14201: glass } };
