// Ιερά Οδός, the tiled hut at the edge of the grove, across from the ΒΟΤΑΝΙΚΟΣ hall. Measured on Mapillary 1751430581726616 and 1112383019586074 (February 2022), and on 1674070432938175 and 1667821490218959.
// The map has five storeys of flats here; the photographs show one low room, 14.5 m long and 0.6 m further back than the map's wall.
import { ground } from './draw.js';

const AT = [-2326, -723];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
// Every house gets a parapet of nearly a metre above its last storey: LOW leaves room for it under the eaves, or it would hide the roof.
const LONG = 14.5, HIGH = 3.4, LOW = 2.4, HALF = LONG / 2;

/** Strokes that look like tags and say nothing. */
const scrawl = (g, r, x, y, w, h, col, thick) => {
  (g.strokeStyle = col), (g.lineWidth = thick), g.beginPath(), g.moveTo(x, y);
  for (let k = 1; k <= 7; k++) g.quadraticCurveTo(x + (w * (k - r())) / 7, y + h * (r() - 0.5) * 2, x + (w * k) / 7, y + h * (r() - 0.5));
  g.stroke();
};
/** Half of the painted wall: in two pictures, since one would be too coarse for its length. */
const mural = (from) => (g, w, h) => {
  const m = w / HALF, r = dice(23), Y = (y) => (HIGH - y) * m;
  ground(g, w, h, '#c9bd9f'), g.save(), g.translate(-from * m, 0), (g.lineJoin = g.lineCap = 'round');
  for (let k = 0; k < 40; k++) (g.fillStyle = k % 2 ? 'rgba(110,98,76,.07)' : 'rgba(235,226,200,.09)'), g.fillRect(LONG * m * r(), h * r() * 0.6, m * (0.2 + r()), m * (0.4 + 1.4 * r()));
  (g.fillStyle = 'rgba(78,84,52,.5)'); for (let k = 0; k < 70; k++) g.fillRect(LONG * m * r(), Y(0.05 + 0.2 * r()), m * 0.3, m * 0.4);
  const shape = (pts, grow, col) => { g.beginPath(); pts.forEach(([u, y], k) => { const [p, q] = pts[(k + 1) % pts.length]; const x = ((u + p) / 2) * m, z = (Y(y) + Y(q)) / 2; k ? g.quadraticCurveTo(u * m, Y(y), x, z) : g.moveTo(x, z); }); g.closePath(), (g.fillStyle = g.strokeStyle = col), (g.lineWidth = grow * m), g.fill(), grow && g.stroke(); };
  shape([[2.3, 1.5], [3, 2.3], [5, 2.5], [6.6, 2.7], [8, 2.5], [10, 2.7], [11.7, 2.3], [11.6, 1.2], [9.6, 0.8], [7, 0.8], [5, 0.7], [3, 0.8]], 0.12, '#4f3d8f');
  const silver = [
    [[2.2, 1.2], [2.6, 2], [4, 2.3], [5.6, 2.2], [5.3, 1.7], [4.2, 1.7], [4.3, 0.7], [3.6, 0.4], [3.4, 1.3], [2.7, 0.9]],
    [[4.9, 0.7], [4.8, 1.6], [5.6, 2.4], [6.8, 2.3], [6.2, 1.8], [6.7, 1.5], [6, 1.2], [7.2, 0.9], [6.9, 0.4], [5.6, 0.4]],
    [[7, 2], [7.6, 2.7], [8.7, 2.5], [8.2, 2], [9, 1.4], [8.7, 0.5], [7.5, 0.4], [7.3, 0.9], [8, 1.1], [7.2, 1.5]],
    [[9.1, 2.1], [10, 2.7], [10.5, 2.4], [10.4, 1.5], [11.9, 1], [11.5, 0.4], [9.7, 0.5], [9.5, 1.6]],
  ];
  for (const s of silver) shape(s, 0.4, '#1d4a48'), shape(s, 0.24, '#a9abb3');
  for (const [u, y] of [[3.6, 2.4], [5.4, 2.6], [7, 2.6], [9.2, 2.5], [10.9, 2.5], [8.6, 1.2], [10.7, 1.9]]) (g.fillStyle = '#4f3d8f'), g.fillRect(u * m, Y(y), m * 0.05, m * (0.3 + 0.4 * r()));
  const INK = '#24232b', tags = [[0.5, 2.2, 1.2, 0.2], [1.6, 2.6, 1.3, 0.12], [1, 1.85, 1.3, 0.22, 4], [0.1, 1.3, 1.4, 0.18, 5], [1.6, 1.1, 0.9, 0.3, 4], [0.1, 0.3, 0.9, 0.12], [4.2, 2.75, 1.6, 0.1], [8.6, 2.85, 1.7, 0.1], [12.1, 2.7, 0.7, 0.1], [12.5, 2.4, 1.1, 0.16], [12.7, 2, 1.3, 0.24, 4], [12.3, 1.2, 0.9, 0.2, 5], [13.6, 2.5, 0.8, 0.12], [14, 1.9, 0.4, 0.4, 4], [8.5, 1, 1.2, 0.1], [8.6, 0.8, 1.3, 0.08]];
  for (const [u, y, a, b, t] of tags) scrawl(g, r, u * m, Y(y), a * m, b * m, INK, (t || 2.5) * 1.4);
  scrawl(g, r, 0.4 * m, Y(0.85), 1.2 * m, 0.2 * m, '#2f7fa8', 5), scrawl(g, r, 1.9 * m, Y(0.3), 1 * m, 0.15 * m, '#2f7fa8', 6), scrawl(g, r, 13.2 * m, Y(1.3), 0.9 * m, 0.22 * m, '#a3202c', 5), scrawl(g, r, 14 * m, Y(2.3), 0.3 * m, 0.2 * m, '#b3222c', 6), scrawl(g, r, 13.3 * m, Y(0.8), 0.7 * m, 0.14 * m, '#a35a66', 2);
  (g.fillStyle = '#a58a63'), g.beginPath(), g.moveTo(11.75 * m, Y(1.8)), g.lineTo(11.75 * m, Y(2.3)), g.arc(11.95 * m, Y(2.3), 0.2 * m, Math.PI, 0), g.lineTo(12.15 * m, Y(1.8)), g.fill(), (g.fillStyle = 'rgba(50,36,24,.45)'), g.fillRect(11.75 * m, Y(2.35), 0.1 * m, 0.55 * m);
  g.restore();
};
function patches(g, w, h) {
  ground(g, w, h, '#b9568c'); const r = dice(9);
  for (let k = 0; k < 16; k++) (g.fillStyle = ['#3fae8c', '#d9a3c4', '#6d3a78', '#c9c6bd'][k % 4]), g.fillRect(w * r(), h * r() * 0.8, w * (0.05 + 0.13 * r()), h * (0.2 + 0.4 * r()));
  for (let k = 0; k < 5; k++) scrawl(g, r, w * (0.03 + 0.19 * k), h * 0.5, w * 0.17, h * 0.3, '#2b2433', 4);
}

const TILES = [0x9c4438, 0x8d3b31, 0xa54b3d], STEPS = 12;
const hut = {
  name: 'iera-odos-h7 hut', at: AT, seed: 1287, levels: 1, gf: LOW, fh: 3, back: 0, first: 9, paint: 0xc9bd9f, slab: [0.1, 0x8d3b31],
  ring: [[-3.03, -1.18, 1], [10.05, 5.1, 1], [6.8, 11.87, 2], [-6.28, 5.59, 1]],
  frames: { N: { wall: 0 }, E: { wall: 1 }, B: { wall: 2 }, W: { wall: 3 } },
  storeys: {},
  plain: ['N', 'E', 'B', 'W'].map((f) => [f, 0, null, -0.8, LOW, 0, 0xc9bd9f, 0.4]),
  boxes: [
    // The roof is hipped: courses that draw in on all four sides close its ends too, which leaning boards would not.
    ...Array.from({ length: STEPS }, (_, k) => ['N', -0.4 + 0.33 * k, LONG + 0.4 - 0.33 * k, HIGH + 0.13 * k, HIGH + 0.13 * (k + 1), -7.9 + 0.33 * k, 0.4 - 0.33 * k, TILES[k % 3]]),
    ['N', 6.4, 6.6, 2.85, 3.1, 0.07, 0.25, 0x8b8a84],
    ['N', -6.9, -1.4, -0.6, 1.5, -1.2, -1, 0xa79f90],
  ],
  boards: [['N', 0, HALF, 0, HIGH, 0.05, 'left', 0], ['N', HALF, LONG, 0, HIGH, 0.05, 'right', 0], ['N', -6.9, -1.4, 0, 1.5, -0.97, 'patches', 0]],
  pictures: { left: [700, 328, mural(0)], right: [700, 328, mural(HALF)], patches: [440, 120, patches] },
  rails: [['N', -7, 21, -0.1, 0.95, 5.9, 'bars', 0x2b2c2b]],
  street: [
    ['clear', 'N', 5, 5.8, 1.5, 'tree'], ['clear', 'N', 13.3, 1.3, 1.5, 'tree'], ['clear', 'N', 13.5, 5.7, 1.5, 'tree'],
    ['clear', 'N', 6.5, 5.5, 2, 'stuff'], ['clear', 'N', 11, 5.5, 3, 'stuff'],
    // The grove behind the hut is counted from its back wall, where u runs the other way.
    ['cypress', 'B', 11.7, 8, 2.2], ['plane', 'B', 4.3, 3, 1], ['pine', 'N', -5, -11, 1.4], ['cypress', 'N', -1.5, -16, 1],
    ['thicket', 'N', 16.6, -2, 1], ['thicket', 'N', 19, -2, 1.1], ['thicket', 'N', 21.6, -2, 1.1], ['mulberry', 'N', 18, -5, 1.3], ['mulberry', 'N', 22.5, -5, 1.4], ['bush', 'N', -2.6, -2.2, 1.2],
  ],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '8_24': { 1287: hut } };
