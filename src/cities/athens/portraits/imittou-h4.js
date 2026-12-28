// Υμηττού, the narrow white block beside the old rounded house. Mapillary 1702732540095335 and 594103488886401 (July 2022).
// The order for 23576 described the yellow house with the bay windows, but sight lines from both photographs put that one on 24_30/23573: here stands what the photographs show on 23576.
import { BIG, OFFICE, SMALL, ground } from './draw.js';

const AT = [1505, 785];
const WHITE = 0xdedbd0, SLAB = 0xcfccc2, CREAM = 0xe6dfc8, STEEL = 0x3b4144, IRON = 0x747b7b;
const floors = [7.1, 10.2, 13.3, 16.4];

/** What is seen in the shade under the roof: corrugated sheet on the left, the dark room on the right. */
function shade(g, w, h) {
  ground(g, w, h, '#1d1b1a');
  (g.fillStyle = '#4b4d4b'), g.fillRect(0, h * 0.3, w * 0.36, h * 0.7);
  (g.fillStyle = '#2d2f2e'); for (let x = 0; x < w * 0.36; x += 6) g.fillRect(x, h * 0.3, 2.5, h * 0.7);
  (g.fillStyle = '#3a1f1b'), g.fillRect(w * 0.36, h * 0.16, w * 0.64, h * 0.1);
  (g.fillStyle = '#33383a'); for (const x of [0.36, 0.57, 0.78, 0.985]) g.fillRect(w * x, 0, w * 0.014, h);
}

const white = {
  name: 'imittou-h4 white', at: AT, seed: 23576, levels: 5, gf: 7.1, fh: 3.1, back: 0, first: 1, sun: true, paint: WHITE, slab: [0.24, SLAB],
  flats: { rail: 'bars', iron: IRON, cloth: false },
  ring: [[-4.8, 3.2, 1], [0.6, -0.5, 0], [4.5, 3.8, 0], [4.4, 10.1, 2], [0.7, 10.5, 0]],
  frames: { N: { wall: 0 }, B: { wall: 3 } },
  storeys: { 0: [[0.6, 'blind'], [6.54, 'flats']], 3: [[3.72, 'flats']] },
  plain: [['N', 0, null, -0.8, 4.1, 0, 0x2b2927], ['N', 0, null, 4.1, 7.1, 0, WHITE], ['B', 0, null, -0.8, 7.1, 0, 0xc9c5b8]],
  panes: [['N', 0.9, 6.1, 4.6, 6.5, 0.04, BIG, OFFICE, 3], ['B', 0.8, 2.8, 0.1, 2.6, 0.05, BIG, SMALL]],
  boxes: [
    ['N', 0.02, 6.5, 3.72, 4.1, 0.02, 10, STEEL],
    ...[[0.1, 5], [1.25, 9.8], [6.3, 5], [6.3, 9.8]].map(([u, o]) => ['N', u, u + 0.16, -0.3, 3.72, o - 0.16, o, STEEL]),
    ...[2.2, 4.4, 6.6].map((o) => ['N', 0.3, 6.2, 3.55, 3.72, o, o + 0.12, 0x5e4630]),
    ['N', 0, 6.53, 19.3, 19.55, 0, 0.5, SLAB],
  ],
  rails: [['N', 0.1, 6.45, 19.55, 0.95, 0.4, 'bars', 0xb9bdba]],
  cloths: floors.map((y, k) => ['N', 0.75, 6.4, y + 2.84, 1.6, [1.75, 1.8, 1.9, 1.2][k], CREAM]),
  boards: [['N', 0.05, 6.48, 0, 3.7, 0.05, 'imittou-h4 shade']],
  pictures: { 'imittou-h4 shade': [500, 288, shade] },
  street: [['planter', 'N', 3.2, 9.3], ['lamp', 'N', 3.5, 10.6], ['bush', 'N', 3.9, 10.6, 1.3], ['cypress', 'N', 5.6, 11.2, 0.8], ['bush', 'N', 6.6, 10.5, 1.4]],
  glows: [['N', 4.4, 2, 2.6, 3, 2, 0.4]],
};

// The strip before the house lies on 23_30, and its trees come only with a piece that is named here.
export const PORTRAITS = { '24_30': { 23576: white }, '23_30': {} };
