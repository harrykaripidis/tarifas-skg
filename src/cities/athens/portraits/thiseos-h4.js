// Λεωφόρος Θησέως, the office block with the white slatted balconies next to the bicycle shop. Measured on Mapillary 813758137419053, 1299521530738795, 838668744398514 and 339596235108071 (September 2023).
// The maroon glass tower belongs to the next plot on the left: the map's ring for this number lies under the slatted block.
import { BIG, DOOR, OFFICE, SMALL, ground } from './draw.js';

const AT = [-3755, 2861];
const PINK = 0xc4a49b, FRAME = 0x9d8681, BROWN = 0x4b3533, WHITE = 0xe9e8ea, GREY = 0x9c9297;
const FLOORS = [0, 1, 2, 3, 4].map((k) => 4.6 + 3.5 * k), ROOF = 22.1;

const slats = (n, light, dark, posts, gap = 0.3) => (g, w, h) => {
  ground(g, w, h, dark); const p = h / n;
  for (let k = 0; k < n; k++) (g.fillStyle = light), g.fillRect(0, k * p, w, p * (1 - gap));
  for (let k = 0; k <= posts; k++) (g.fillStyle = light), g.fillRect((k * (w - 7)) / Math.max(posts, 1), 0, 7, h);
};
const shutter = (g, w, h) => { ground(g, w, h, '#75666a'); (g.fillStyle = '#51464a'); for (let y = 3; y < h; y += 8) g.fillRect(0, y, w, 3); };
const scrawl = (back, ink) => (g, w, h) => { ground(g, w, h, back); (g.fillStyle = ink); for (let k = 0; k < 3; k++) g.fillRect(w * (0.14 + 0.05 * k), h * (0.24 + 0.22 * k), w * (0.7 - 0.12 * k), h * 0.1); };
function plaque(g, w, h) {
  ground(g, w, h, '#e8edf0'); (g.fillStyle = '#4c7f9c'), g.beginPath(), g.arc(w / 2, h * 0.36, h * 0.2, 0, 7), g.fill();
  g.fillRect(w * 0.2, h * 0.7, w * 0.6, h * 0.1);
}
const flag = (g, w, h) => { ground(g, w, h, '#e6ebf2'); (g.fillStyle = '#3d6fae'); for (let k = 0; k < 4; k++) g.fillRect((k * w) / 4, 0, w / 8 + 2, h); };

const block = {
  name: 'thiseos-h4 slats', at: AT, seed: 27080, levels: 6, gf: 4.6, fh: 3.5, back: 0, first: 9, paint: PINK, slab: [0.2, 0xb9a7a2],
  ring: [[-7.3, 6.8, 1], [3.5, -2.9, 0], [18.1, 13.2, 2], [7.2, 22.9, 2]],
  frames: { N: { wall: 0 }, R: { wall: 3 } },
  storeys: { 0: [[14.54, 'blind', { tint: FRAME }]], 3: [[21.71, 'blind']] },
  plain: [['N', 0, null, -0.8, 4.6, 0, FRAME], ['R', 0, null, -0.8, 4.6, 0, PINK]],
  panes: [
    ...FLOORS.flatMap((y, k) => [['N', 0.6, 9.2, y + 0.1, y + 3.2, 0.04, BIG, OFFICE, 7, k + 1], ['N', 9.8, 13.9, y + 0.1, y + 3.2, 0.04, BIG, OFFICE, 3, k + 1]]),
    ['N', 1.4, 3.1, 2.5, 3.9, 0.04, BIG, OFFICE], ['N', 5, 7.4, 0.9, 3.6, 0.04, BIG, SMALL, 2], ['N', 8.3, 9.8, 0, 3.2, 0.04, DOOR],
  ],
  boxes: [
    ...[0.6, 1.8, 3.05, 4.3, 5.5, 6.75, 8, 9.2, 9.8, 11.15, 12.5, 13.9].map((u) => ['N', u - 0.04, u + 0.04, 4.6, ROOF - 0.2, 0, 0.09, BROWN]),
    ...[...FLOORS, ROOF].flatMap((y) => [
      ['N', 0.35, 14.3, y - 0.22, y, 0, 1.1, 0xb3a19d], ['N', 0.35, 14.3, y - 0.25, y + 1.2, 1.1, 1.15, WHITE],
      ['N', 0.35, 0.4, y, y + 1.2, 0, 1.1, WHITE], ['N', 14.25, 14.3, y, y + 1.2, 0, 1.1, WHITE]]),
    ['N', 0.2, 0.9, -0.8, 4.38, 0, 0.9, FRAME], ['N', 0.2, 14.4, 4.05, 4.37, 0, 0.95, FRAME], ['N', 4.3, 4.7, -0.8, 4.05, 0, 0.5, FRAME],
    ['N', 0, 2.4, -0.4, 2.65, 2.15, 2.21, GREY], ['N', 2.8, 6.9, 0.9, 2.35, 2.15, 2.21, GREY], ['N', 2.6, 6.9, -0.4, 0.9, 2.05, 2.25, PINK],
    ['N', 6.9, 8.1, -0.4, 2.35, 2.05, 2.3, PINK], ['N', 8.15, 11.2, -0.4, 2.4, 2.15, 2.21, GREY], ['N', 11.5, 12.7, -0.4, 2.15, 2.05, 2.3, PINK],
    ['N', 12.7, 14.54, 0.5, 1.95, 2.15, 2.21, GREY], ['N', 12.7, 14.54, -0.4, 0.5, 2.05, 2.25, PINK],
    ['N', 2.42, 2.62, -0.4, 4.3, 2.05, 2.25, GREY], ['N', 11.22, 11.42, -0.4, 4, 2.05, 2.25, GREY], ['N', 2.4, 11.45, 4, 4.12, 2.08, 2.2, GREY],
  ],
  cloths: [['N', 3, 8.2, 4.02, 1.9, 0.3, 0xcbbab0]],
  hedges: [['N', 2.9, 6.7, 1.4, 3.3], ['N', 6.7, 7.9, 1.6, 4], ['N', 12.3, 14.3, 1.4, 3.3]],
  boards: [
    ...[...FLOORS, ROOF].flatMap((y) => [['N', 0.35, 7.32, y - 0.25, y + 1.2, 1.17, 'slats'], ['N', 7.32, 14.3, y - 0.25, y + 1.2, 1.17, 'slats']]),
    ['N', 0, 2.4, 0.05, 2.65, 2.23, 'gate'], ['N', 8.15, 11.2, 0.05, 2.4, 2.23, 'gate'], ['N', 2.8, 6.9, 0.9, 2.35, 2.23, 'fence'], ['N', 12.7, 14.54, 0.5, 1.95, 2.23, 'fence'],
    ['N', 10, 12.1, 0, 3.3, 0.06, 'shutter'], ['N', 7.2, 7.8, 1.65, 2.05, 2.32, 'plaque'], ['N', 11.85, 12.4, 1.4, 1.8, 2.32, 'notice'], ['N', 2.62, 2.95, 3.7, 5.4, 2.3, 'flag'],
  ],
  pictures: {
    slats: [500, 145, slats(9, '#ecebee', '#7b757f', 2, 0.3)], gate: [240, 236, slats(13, '#9f959a', '#4b4448', 2)], fence: [320, 130, slats(8, '#9f959a', '#3f4238', 2)],
    shutter: [150, 220, shutter], plaque: [80, 54, plaque], notice: [70, 52, scrawl('#4fae2c', '#d9e04a')], flag: [40, 160, flag],
  },
  street: [['clear', 'N', 6.9, 9.8, 1.5, 'tree'], ['mulberry', 'N', 14.4, 5.5, 1]],
};

export const PORTRAITS = { '3_38': { 27080: block } };
