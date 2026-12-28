// Λακωνίας near Αλεξάνδρου Παυλή: the white house on pillars. Mapillary 917420348936817 and 328466992661762 (January 2022).
// The ground floor is open, so its back wall and its ends stand on frames of their own; the bay on the left is one frame round two storeys.
import { WINDOW, ground } from './draw.js';

const AT = [2533, -1761];
const WHITE = 0xf3f6f8, CREAM = 0xefeee6, RAIL = 0x252b3d, AWNING = 0xd9c9a4;
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

/** What one sees between the pillars, 9.1 m by 3 m: garage, vent, entrance, and the bright yard at the end of the ramp. */
function under(g, w, h) {
  const m = w / 9.1, Y = (y) => h - y * m, box = (a, z, lo, hi, col) => ((g.fillStyle = col), g.fillRect(a * m, Y(hi), (z - a) * m, (hi - lo) * m));
  ground(g, w, h, '#8f8a80');
  box(0.9, 3.1, 0, 2.4, '#cfc9bb'); for (let y = 0.08; y < 2.4; y += 0.11) box(0.9, 3.1, y, y + 0.03, '#a59f92');
  box(3.6, 6.4, 0, 3, '#57534d'), box(3.8, 4.2, 0, 2.4, '#b9a27c'), box(4.35, 5.5, 0, 2.4, '#8b8e8d'), box(4.42, 5.43, 0.05, 2.33, '#4b5254'), box(4.9, 4.95, 0, 2.4, '#8b8e8d');
  box(6.4, 9.1, 0, 3, '#2d2b29'), box(6.8, 8.9, 0.7, 2.3, '#d9d5c6'), box(6.95, 7.3, 1, 2, '#6d6a62');
  const r = dice(7); for (let k = 0; k < 150; k++) (g.fillStyle = ['#3f6a35', '#6d8f4a', '#2c4a2a'][k % 3]), g.fillRect((7.5 + 1.3 * r()) * m, Y(1 + 1 * r()), 3 + 5 * r(), 3 + 8 * r());
  box(6.8, 8.9, 0.7, 0.95, '#2b3226');
}
/** Pillar faced with pierced blocks. */
const pierced = (g, w, h) => { ground(g, w, h, '#77736c'); (g.fillStyle = '#23221f'); for (let y = 4; y < h - 4; y += 11) for (let x = 5; x < w - 4; x += 11) g.fillRect(x, y, 5, 5); };
/** The parapet of the upper storeys with what hangs and stands over it, 7.4 m by 1.7 m. */
const plants = (seed) => (g, w, h) => {
  ground(g, w, h, '#4a4a42'), (g.fillStyle = '#e4e2d9'), g.fillRect(0, h * 0.47, w, h * 0.53); const r = dice(seed);
  for (let k = 0; k < 900; k++) {
    const x = w * r(), top = 0.12 + 0.1 * Math.sin(x / 31 + seed), low = 0.62 + 0.2 * Math.sin(x / 47 + seed * 2);
    (g.fillStyle = ['#2f4a2a', '#48663a', '#22351f', '#5f7a45'][k % 4]), g.fillRect(x, h * (top + (low - top) * r()), 4 + 7 * r(), 3 + 6 * r());
  }
};

const floor = (k) => 3 + 3 * k;
/** Solid parapet with the slab behind it and a dark tube on top. */
const parapet = (a, z, y) => [
  ['N', a, z, y - 0.2, y + 0.02, 0, 1.3, WHITE], ['N', a, z, y - 0.25, y + 0.8, 1.3, 1.42, WHITE],
  ['N', a, a + 0.1, y + 0.02, y + 0.8, 0, 1.3, WHITE], ['N', z - 0.1, z, y + 0.02, y + 0.8, 0, 1.3, WHITE], ['N', a, z, y + 0.93, y + 0.99, 1.33, 1.39, RAIL],
];
const house = {
  name: 'lakonias-h2 white', at: AT, seed: 27751, levels: 6, gf: 3, fh: 3, back: 0, first: 1, paint: CREAM, slab: [0.2, WHITE],
  ring: [[-5.2, -2, 1], [-4.1, -3.4, 1], [3, 2.3, 0], [-3.7, 10.3, 2], [-6.3, 13.8, 2], [-9.7, 11.5, 2], [-7, 8.6, 2], [-10.5, 5.6, 0]],
  frames: { C: { wall: 0 }, N: { wall: 1 }, A: { wall: 1, from: [0, -4], to: [9.1, -4] }, L: { wall: 1, from: [0, 0], to: [0, -4] }, R: { wall: 1, from: [9.1, -4], to: [9.1, 0] } },
  storeys: { 0: [[1.78, 'blind']], 1: [[9.1, 'blind']] },
  plain: [['C', 0, null, -0.8, 3, 0, CREAM], ['A', 0, null, -0.8, 3, 0, 0x8f8a80], ['L', 0, null, -0.8, 3, 0, WHITE], ['R', 0, null, -0.8, 3, 0, 0xb8b2a4]],
  panes: [0, 1, 2, 3, 4].flatMap((k) => [['N', 1.4, 3.3, floor(k) + 0.05, floor(k) + 2.3, 0.04, WINDOW, 0, 1, k + 1], ['N', 4.6, 6.6, floor(k) + 0.05, floor(k) + 2.3, 0.04, WINDOW, 0, 1, k + 1], ['N', 7, 8.1, floor(k) + 0.05, floor(k) + 2.3, 0.04, WINDOW, 0, 1, k + 1]]),
  boxes: [
    ['N', 0, 0.75, -0.8, 3, -0.6, 0, CREAM], ['N', 3.3, 3.65, -0.8, 3, -3, 0, WHITE], ['N', 6.35, 6.75, -0.8, 3, -0.4, 0, 0x77736c], ['N', 8.75, 9.08, -0.8, 3, -0.4, 0, 0x77736c],
    ['N', 0, 9.1, 2.72, 3, -0.3, 0, WHITE], ['N', 6.8, 8.7, -0.8, 0.85, -0.9, -0.5, 0x4b4038],
    ...[0, 1].flatMap((k) => parapet(0.95, 3.7, floor(k))), ['N', 0.8, 0.98, 2.7, 9.9, 1.2, 1.5, WHITE], ['N', 3.68, 3.92, 2.7, 9.9, 1.2, 1.5, WHITE], ['N', 0.98, 3.68, 8.8, 9.8, 1.3, 1.42, WHITE], ['N', 0.8, 3.92, 8.8, 9, 0, 1.3, WHITE],
    ['N', 3.92, 7.4, 2.8, 3.02, 0, 1.3, WHITE], ['N', 3.92, 7.4, 2.75, 3.8, 1.3, 1.42, WHITE], ['N', 3.92, 7.4, 3.93, 3.99, 1.33, 1.39, RAIL],
    ...[1, 2].flatMap((k) => parapet(3.94, 8.4, floor(k))), ...[3, 4].flatMap((k) => parapet(0.8, 8.4, floor(k))),
    ['N', 0.8, 7.4, 17.9, 18.9, 0, 1.42, WHITE], ['N', 0.3, 0.42, 3, 18, 0, 0.12, 0xd8cfba],
  ],
  rounds: [['N', 7.4, 0, 1.42, 2.75, 3.8, WHITE, 0, 90, null, 12], ['N', 7.4, 0, 1.39, 3.95, 3.98, RAIL, 0, 90, null, 12], ['N', 7.4, 0, 1.42, 17.9, 18.9, WHITE, 0, 90, null, 12]],
  floors: [['N', [[0, 0], [9.1, 0], [9.1, -4], [0, -4]], 2.98, false, 0xb9b5aa], ['N', [[0, 0], [9.1, 0], [9.1, -4], [0, -4]], 0.04, true, 0x8d877c]],
  cloths: [['N', 1.1, 3.6, 5.75, 1.45, 0.5, AWNING], ['N', 4.1, 8.2, 5.75, 1.6, 0.5, AWNING], ['N', 4.1, 8.5, 8.75, 2.1, 1.1, 0xc4b3a2], ['N', 4.1, 8.3, 11.75, 1.7, 0.7, AWNING], ['N', 1, 8.2, 14.75, 1.5, 0.4, AWNING]],
  boards: [['A', 0, 9.1, 0.05, 2.98, 0.05, 'under'], ['N', 6.36, 6.74, 0, 2.7, 0.03, 'pierced'], ['N', 8.76, 9.07, 0, 2.7, 0.03, 'pierced'], ['N', 0.85, 8.35, 11.8, 13.5, 1.45, 'plants a'], ['N', 0.85, 8.35, 14.8, 16.5, 1.45, 'plants b']],
  pictures: { under: [690, 222, under], pierced: [44, 300, pierced], 'plants a': [600, 136, plants(5)], 'plants b': [600, 136, plants(11)] },
};

export const PORTRAITS = { '28_19': { 27751: house } };
