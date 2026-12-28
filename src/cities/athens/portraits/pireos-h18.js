// Ελληνικός Κόσμος on Πειραιώς. Measured on Mapillary 269934955427481 (January 2023), the only photo.
// Its recorded place is inside a house across the road, so the metres come from the angles in the photo and a height of 10.6 m that is assumed: they are not surveyed.
// The map has a bulge where the photo shows one flat front with a round corner on the left: the ring is cut back to that.
import { BIG, DOOR, OFFICE, ground } from './draw.js';

const AT = [-3866, 1431], CREAM = 0xd9d2bd, BRONZE = 0x3a2f27, PALE = 0xb3a899, TOP = 10.6, LOW = 2.9;
/** The louvres; dark: the band of windows behind them, metres from the left of the bay. */
const louvres = (wide, dark) => (g, w, h) => {
  const m = w / wide, Y = (y) => h - (y - LOW) * m; ground(g, w, h, '#2e251e');
  if (dark) (g.fillStyle = '#11171c'), g.fillRect(dark[0] * m, Y(8.6), (dark[1] - dark[0]) * m, 1.9 * m), (g.fillStyle = '#2e251e'), g.fillRect(w * 0.5 - 9, Y(8.6), 18, 1.9 * m);
  // thinner before the windows, or they would not be seen from the road
  for (let y = LOW; y < TOP; y += 0.24) for (const [x, z, thick] of dark && y > 6.6 && y < 8.5 ? [[0, dark[0], 0.12], [dark[0], dark[1], 0.05], [dark[1], wide, 0.12]] : [[0, wide, 0.12]]) (g.fillStyle = '#4b3e33'), g.fillRect(x * m, Y(y + 0.13), (z - x) * m, thick * m), (g.fillStyle = '#6f6153'), g.fillRect(x * m, Y(y + 0.13), (z - x) * m, 2);
  (g.fillStyle = '#6f6458'), g.fillRect(w / 2 - 2, 0, 3, h);
};
// Pictures cannot be seen through and the sky stands behind these letters: so they are boxes, [column, row, wide, high] on 5 by 7.
const GLYPHS = {
  Ε: [[0, 0, 1, 7], [1, 0, 4, 1], [1, 3, 3, 1], [1, 6, 4, 1]], Λ: [[2, 5, 1, 2], [1, 2, 1, 3], [3, 2, 1, 3], [0, 0, 1, 2], [4, 0, 1, 2]], Η: [[0, 0, 1, 7], [4, 0, 1, 7], [1, 3, 3, 1]],
  Ν: [[0, 0, 1, 7], [4, 0, 1, 7], [1, 4, 1, 2], [2, 3, 1, 2], [3, 1, 1, 2]], Ι: [[2, 0, 1, 7]], Κ: [[0, 0, 1, 7], [1, 3, 1, 1], [2, 4, 1, 1], [3, 5, 1, 2], [2, 2, 1, 1], [3, 0, 1, 2]],
  Ο: [[0, 1, 1, 5], [4, 1, 1, 5], [1, 0, 3, 1], [1, 6, 3, 1]], Σ: [[0, 0, 5, 1], [0, 6, 5, 1], [1, 5, 1, 1], [2, 3, 1, 2], [1, 1, 1, 2]], Μ: [[0, 0, 1, 7], [4, 0, 1, 7], [1, 4, 1, 2], [3, 4, 1, 2], [2, 3, 1, 2]],
};
const roof = [...'ΕΛΛΗΝΙΚΟΣ ΚΟΣΜΟΣ'].flatMap((c, k) => (GLYPHS[c] || []).map(([x, y, a, b]) => ['F', 3.2 + 1.06 * k + 0.16 * x, 3.2 + 1.06 * k + 0.16 * (x + a), TOP + 0.15 + 0.155 * y, TOP + 0.15 + 0.155 * (y + b), 0.1, 0.2, 0xe2ebee]));
const IRON = 0x77736c, hoops = [[0, 1.4], [3.05, 4.5], [4.6, 5.8], [5.9, 7.1], [7.2, 8.45], [8.55, 9.65]];

const LONG = 23.62, BAY = LONG / 5, bays = [0, 1, 2, 3, 4], round = [['K', 3.13], ['L', 3], ['M', 3.5], ['N', 3.71]];
const kosmos = {
  name: 'pireos-h18 kosmos', at: AT, seed: 2078, levels: 3, gf: 3.4, fh: 3.6, back: 0, first: 9, paint: CREAM, slab: [0.2, 0xcfc8b4],
  ring: [[-0.3, 1.5, 1], [-26.6, -9.7, 2], [-14.7, -37.1, 0], [17.3, -23.3, 1], [13.4, 0, 1], [12.2, 2.9, 1], [9.6, 4.4, 1], [6.1, 4.5, 1], [2.8, 2.8, 1], [0.4, 0.1, 2]],
  frames: { S: { wall: 0 }, F: { wall: 3 }, K: { wall: 4 }, L: { wall: 5 }, M: { wall: 6 }, N: { wall: 7 },
    // the low wall and the hoops follow the road, which does not run along the front
    W: { wall: 3, from: [-0.3, 5.7], to: [15.5, 15.3] }, Q: { wall: 3, from: [1.25, 10.3], to: [10.1, 14.2] } },
  storeys: { 0: [[28.6, 'blind']], 3: [[LONG, 'blind']], 4: [[3.14, 'blind']], 5: [[3.01, 'blind']], 6: [[3.51, 'blind']], 7: [[3.72, 'blind']] },
  plain: ['S', 'F', 'K', 'L', 'M', 'N'].map((f) => [f, 0, null, -0.8, 3.4, 0, CREAM]),
  panes: [['F', 1, 2.6, 0, 2.5, 0.05, DOOR], ['F', 3.4, 12.2, 0.1, 2.85, 0.05, BIG, OFFICE, 4], ['F', 13, 21.1, 0.1, 2.85, 0.05, BIG, OFFICE, 4]],
  boxes: [
    ['F', 0, LONG, LOW, TOP, 0, 0.5, BRONZE], ...round.map(([f, l]) => [f, 0, l, LOW, TOP, 0, 0.5, BRONZE]),
    ...[[4.7, 4.95], [9.1, 9.35]].flatMap(([a, z]) => [['F', 0, LONG, a, z, 0.5, 0.72, PALE], ...round.map(([f, l]) => [f, 0, l, a, z, 0.5, 0.6, 0x6d5b4c])]),
    ...[...bays, 5].map((k) => ['F', Math.max(0, k * BAY - 0.06), Math.min(LONG, k * BAY + 0.06), LOW, TOP, 0.5, 0.66, PALE]),
    ['F', 12.2, 13, -0.8, LOW, 0, 0.2, CREAM], ['F', 3.4, 12.2, 0.7, 0.85, 0.06, 0.12, 0xb58a5a], ['F', 13, 21.1, 0.7, 0.85, 0.06, 0.12, 0xb58a5a],
    ['K', 0.1, 3.03, 5.4, 11.9, 0.7, 0.95, 0x46371f],
    ['W', 0, 18.4, -0.8, 0.8, -0.25, 0, 0xd0c9b8], ['W', -2, 0, -0.8, 1.1, -0.45, 0.1, 0xdedbd2],
    ...hoops.flatMap(([a, z]) => [['Q', a, a + 0.05, -0.2, 0.9, 0, 0.05, IRON], ['Q', z - 0.05, z, -0.2, 0.9, 0, 0.05, IRON], ['Q', a + 0.05, z - 0.05, 0.85, 0.9, 0, 0.05, IRON], ['Q', a + 0.05, z - 0.05, 0.45, 0.49, 0, 0.05, IRON]]),
    ...roof,
  ],
  rounds: [['F', 1, -5.2, 4.2, TOP, 14.2, 0xe4e2da]],
  boards: [...bays.map((k) => ['F', k * BAY + 0.06, (k + 1) * BAY - 0.06, LOW, TOP, 0.52, 'bay']), ...round.map(([f, l]) => [f, 0, l, LOW, TOP, 0.52, 'curve'])],
  pictures: { bay: [460, 770, louvres(4.6, [0.4, 4.2])], curve: [330, 770, louvres(3.3)] },
  street: [['clear', 'F', 9, 14.3, 2.5, 'tree'], ['clear', 'F', 19, 18.7, 2.5, 'tree'],
    ['bush', 'F', 3.2, 4.1, 1.9], ['bush', 'F', 5.7, 5.1, 1.4], ['bush', 'F', 7.2, 5.8, 1.1], ['bush', 'F', 9, 6.6, 0.8], ['bush', 'F', 11.3, 7.6, 1.5], ['bush', 'F', 17, 8, 1.2], ['bush', 'F', 18.4, 8.6, 1.9], ['orange', 'F', 23, 4.5, 2]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '2_32': { 2078: kosmos } };
