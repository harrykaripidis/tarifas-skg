// The podium round the foot of the tower on Πανόρμου. Measured on Mapillary 3158405571037552, 236324725293007 and 305236124933248 (January 2022).
// The map cuts this house in two: 31842 is only the low base, the 25 storeys over it are 31839. Hence one tall storey here and nothing above.
// The lobby really lies some 6 m back, but the wall of 31839 stands 2.3 m behind the edge, so the recess ends just before it.
import { BIG, DOOR, MARKET, OFFICE, SHOP, ground, says } from './draw.js';

const AT = [2570, -1921];
const PALE = 0xd3d0c9, GREY = 0x8d8b85, DARK = 0x55544f, SOFFIT = 0x6b6963;

const market = (g, w, h) => { ground(g, w, h, '#2c2a31'); says(g, 'ΣΚΛΑΒΕΝΙΤΗΣ', w * 0.5, h * 0.52, w * 0.67, 'plain', h * 0.62, '#dcdcda'); };
const clinic = (g, w, h) => { ground(g, w, h, '#dad8d2'); says(g, 'ΔΙΑΓΝΩΣΗ', w / 2, h * 0.54, w * 0.97, 'slab', h * 0.95, '#b8202c', 800); };
const mark = (g, w, h) => { ground(g, w, h, '#3f8d78'); (g.strokeStyle = '#e8ebe6'), (g.lineWidth = w * 0.15), g.beginPath(), g.moveTo(w * 0.8, h * 0.22), g.lineTo(w * 0.25, h * 0.3), g.lineTo(w * 0.75, h * 0.68), g.lineTo(w * 0.2, h * 0.8), g.stroke(); };
// Only the first word can be read behind the pine; the rest stays strokes.
const lobby = (g, w, h) => { ground(g, w, h, '#a9aaa6'); says(g, 'ΠΥΡΓΟΣ', w * 0.24, h * 0.54, w * 0.4, 'plain', h * 0.72, '#ecece8'); (g.fillStyle = '#c9cac6'); for (let k = 0; k < 6; k++) g.fillRect(w * (0.52 + 0.07 * k), h * 0.3, w * 0.045, h * 0.45); };
const notice = (g, w, h) => { ground(g, w, h, '#c9c8c1'); (g.fillStyle = '#6d6c69'); for (let k = 0; k < 4; k++) g.fillRect(w * 0.08, h * (0.14 + 0.21 * k), w * (0.8 - 0.13 * (k % 2)), h * 0.09); };
const roller = (g, w, h) => { ground(g, w, h, '#6a6862'); (g.fillStyle = '#4a4844'); for (let y = 3; y < h; y += 6) g.fillRect(0, y, w, 2); };
const slats = (g, w, h) => { ground(g, w, h, '#4a4543'); (g.fillStyle = '#2b2827'); for (let y = 4; y < h; y += 9) g.fillRect(0, y, w, 3); };

const podium = {
  name: 'panormou-h1 podium', at: AT, seed: 31842, levels: 1, gf: 8.5, fh: 3, back: 0, first: 9, paint: PALE, slab: [0.2, PALE],
  // The points in the middle of the long walls are there because nothing may stand more than 20 m from a point of the ring.
  ring: [[11.4, -8, 0], [-23.7, 27, 0], [-9.4, 41.2, 0], [-0.8, 32.7, 2], [14.1, 48.1, 1], [5.6, 56.7, 1], [-14.25, 44.75, 1], [-34.1, 32.8, 1], [-19.14, 18.34, 1], [-4.26, 3.96, 1], [10.7, -10.5, 2], [26.8, 5.1, 2], [25.7, 6.3, 0]],
  frames: {
    R: { wall: 3 }, S: { wall: 4 }, W: { wall: 6, from: [0, 0], to: [46.3, 0] }, F: { wall: 9, from: [0, 0], to: [62.3, 0] }, N: { wall: 10 }, O: { wall: 11 },
    A: { wall: 9, from: [0, -2.1], to: [40, -2.1] }, side: { wall: 9, from: [40, -2.1], to: [40, -0.9] }, B: { wall: 9, from: [40, -0.9], to: [62.06, -0.9] },
  },
  storeys: { 3: [[21.41, 'blind']], 4: [[12.09, 'blind']], 5: [[23.17, 'blind']], 6: [[23.17, 'blind']], 7: [[20.81, 'blind']], 8: [[20.69, 'blind']], 9: [[20.81, 'blind']], 10: [[22.42, 'blind']], 11: [[1.63, 'blind']] },
  plain: [
    ['A', 0, null, -0.8, 8.5, 0, DARK], ['side', 0, null, -0.8, 8.5, 0, GREY], ['B', 0, null, -0.8, 8.5, 0, GREY], ['W', 0.93, null, -0.8, 8.5, 0, GREY],
    ['S', 0, null, -0.8, 8.5, 0, PALE], ['R', 0, null, -0.8, 8.5, 0, PALE], ['O', 0, null, -0.8, 8.5, 0, PALE], ['N', 0, 20.37, -0.8, 8.5, 0, GREY],
  ],
  panes: [
    ['A', 19, 23.2, 0.1, 5, 0.04, BIG, OFFICE, 3], ['A', 19, 23.2, 5.6, 7.2, 0.04, BIG, OFFICE, 3],
    ['A', 24.1, 25.3, 0.1, 5, 0.04, BIG, OFFICE], ['A', 25.4, 27.2, 0, 4.2, 0.04, DOOR], ['A', 27.3, 28.2, 0.1, 5, 0.04, BIG, OFFICE], ['A', 24.1, 28.2, 5.65, 7.2, 0.04, BIG, OFFICE, 3],
    ['A', 29, 33.3, 0.1, 5, 0.04, BIG, OFFICE, 3], ['A', 29, 33.3, 5.6, 7.2, 0.04, BIG, OFFICE, 3],
    ['B', 0.3, 21.4, 6.65, 7.55, 0.04, BIG, OFFICE, 14, 1], ['B', 5.6, 18.9, 0.1, 3.55, 0.04, SHOP, MARKET, 4],
    ['W', 1.6, 45.6, 6.65, 7.55, 0.04, BIG, OFFICE, 28, 1],
  ],
  boxes: [
    ['F', -0.3, 62.3, 8.5, 9.9, -0.3, 0.05, PALE], ['N', 0, 22.42, 8.5, 9.88, -0.3, 0.05, PALE], ['W', 0, 46.27, 8.5, 9.88, -0.3, 0.05, PALE], ['S', 0, 12.13, 8.5, 9.87, -0.3, 0.05, PALE],
    ['B', 0, 21.9, 7.6, 8.44, 0, 0.45, PALE], ['B', 0, 21.7, 5.7, 6.6, 0, 0.25, PALE], ['B', 5.4, 20, 3.62, 3.98, 0, 0.15, 0xa8a59d], ['B', 19.1, 20.3, -0.8, 5.7, 0, 0.2, 0xa8a59d],
    ['side', 0, 1.2, 7.6, 8.44, 0, 0.3, PALE], ['side', 0, 1.2, 5.7, 6.6, 0, 0.2, PALE],
    ['W', 1, 46.2, 7.6, 8.44, 0, 0.3, PALE], ['W', 1, 46.2, 5.7, 6.6, 0, 0.2, PALE],
    ...[4, 8.8, 13.4, 18.2, 23.3, 28.3, 33.6].map((u) => ['A', u, u + 0.7, -0.8, 8.46, 0, 0.6, 0x7b7a74]),
    ['F', 44.7, 58.5, -0.4, 0.95, 2.6, 3.1, 0xe2e0da],
  ],
  floors: [['F', [[0, 0], [62.2, 0], [62, -2.1], [0, -2.1]], 8.47, false, SOFFIT]],
  hedges: [['F', 4, 8, 4.6, 1.1]],
  boards: [
    ['B', 5.6, 18.9, 4, 5.68, 0.08, 'market', 0.35], ['B', 4.1, 9.9, 7.66, 8.38, 0.48, 'clinic', 0.25], ['B', 0.8, 1.5, 7.68, 8.36, 0.48, 'mark', 0.1], ['B', 16.8, 17.5, 7.68, 8.36, 0.48, 'mark', 0.1],
    ['A', 24.1, 28.2, 5.05, 5.6, 0.08, 'lobby'], ['A', 10.3, 12.7, 5, 6.1, 0.05, 'notice'], ['A', 14.4, 16.6, 0, 7.1, 0.05, 'roller'],
    ['F', 46, 55.5, 0.95, 2.2, 2.7, 'slats'],
  ],
  pictures: { market: [690, 88, market], clinic: [520, 66, clinic], mark: [64, 64, mark], lobby: [360, 48, lobby], notice: [160, 74, notice], roller: [90, 290, roller], slats: [400, 54, slats] },
  street: [
    ['clear', 'F', 32.6, 9.9, 1.5, 'tree'],
    ['pine', 'F', 24.3, 2.2, 0.9], ['bush', 'F', 35.4, 8.8, 2.3], ['bush', 'F', 33.9, 6.4, 2], ['bush', 'F', 15.5, 3.4, 2.2],
    // The real hedge stands some 2 m farther out, where the game has asphalt.
    ...[20.6, 22.3, 24, 25.7, 27.4, 29.9, 31.6].map((u) => ['thicket', 'F', u, 3.6, 1]), ['mulberry', 'F', 3.5, 9, 0.9], ['orange', 'F', 2.9, 5, 1.2],
    ['planter', 'F', 43, 5], ['bush', 'F', 48, 3.9, 0.8],
  ],
  glows: [['B', 12, 1.4, 3.2, 5, 2.3, 1.1], ['A', 26.2, 1.4, 3.2, 4, 2.3, 1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '28_19': { 31842: podium } };
