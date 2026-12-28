// Papagou, the beige flats across the side street from the café Amazon. Mapillary 1329493081177436, 208187381597898, 1018828332844680 (all December 2022).
// The notes for this number speak of the low white house of Amazon; in all three photographs that house stands on the other side of the side street, and here stand these flats.
// The corner lies 3.9 m further in than on the map: from 208187381597898 one looks past it up the side street, where the map's ring would stand in the way.
import { BIG, CAFE, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground } from './draw.js';

const AT = [3673, -87];
const BEIGE = 0xc8ad86, SLAB = 0xb8ab96, IRON = 0xb3a58f, ORANGE = 0xc9743f, RED = 0xcf4a2a, BLACK = 0x1b1b1d;
const GF = 4, FH = 3.05, SIDE = 25.97;
const up = [1, 2, 3, 4, 5], foot = (k) => GF + FH * (k - 1);

const stripes = (g, w, h) => { ground(g, w, h, '#c4c1bc'); (g.fillStyle = '#584c53'); for (let x = 0; x < w; x += 42) g.fillRect(x, 0, 21, h); };
const terrace = (bays) => (g, w, h) => {
  ground(g, w, h, '#19191b'); const b = w / bays;
  for (let k = 0; k < bays; k++) {
    (g.fillStyle = '#b98a55'), g.fillRect(k * b + 8, h * 0.13, b - 16, h * 0.3);
    (g.fillStyle = 'rgba(90,55,25,.35)'); for (let y = h * 0.15; y < h * 0.42; y += 5) g.fillRect(k * b + 8, y, b - 16, 1.5);
    const f = g.createLinearGradient(0, h * 0.45, 0, h * 0.8); f.addColorStop(0, '#30322f'), f.addColorStop(1, '#202120'), (g.fillStyle = f), g.fillRect(k * b + 8, h * 0.45, b - 16, h * 0.33);
  }
};

const flats = {
  name: 'papagou-h5 flats', at: AT, seed: 15494, levels: 6, gf: GF, fh: FH, back: 0, first: 1, sun: true, paint: BEIGE, slab: [0.22, SLAB], worn: 0.25,
  flats: { rail: 'bars', iron: IRON, cloth: false },
  ring: [[27.1, -10, 2], [19.8, -5.5, 2], [21.1, -3.8, 2], [19.7, -2.8, 2], [23.9, -0.8, 2], [29.1, -3.8, 2], [27.6, -6, 2], [33.6, -9.6, 2], [38.9, 0.5, 1], [25.5, 9.6, 1], [4.4, 3.1, 1], [23.5, -14.5, 0]],
  frames: { E: { wall: 8 }, N: { wall: 9 }, W: { wall: 10 }, F: { wall: 9, from: [-1.5, 3.2], to: [2, 3.2] }, G: { wall: 9, from: [-1.5, 0], to: [-1.5, 3.2] }, P: { wall: 9, from: [-1.5, 0.2], to: [-0.95, 1.2] } },
  storeys: { 8: [[0.8, 'blind'], [7.8, 'flats', { cloth: 0xc79a4a }], [15.4, 'flats', { cloth: ORANGE }], [16.2, 'blind']], 9: [[5.1, 'flats'], [7.1, 'blind'], [13.3, 'flats'], [20.5, 'flats'], [22.08, 'blind']], 10: [[6, 'blind'], [13, 'flats'], [15.5, 'blind'], [SIDE, 'flats']] },
  plain: [['N', 0, 2, -0.8, GF, 0, 0x4a4540], ['N', 2, 12.5, -0.8, GF, 0, 0x37322e], ['N', 12.5, null, -0.8, GF, 0, 0xa8977b], ['W', 0, null, -0.8, GF, 0, 0xc4b08e], ['E', 0, null, -0.8, GF, 0, 0xb7a383]],
  panes: [
    ['N', 2.4, 8.2, 0, 2.9, 0.05, BIG, CAFE, 3], ['N', 8.6, 12.2, 0, 2.9, 0.05, BIG, CAFE, 2], ['N', 12.9, 15, 0, 2.7, 0.05, DOOR], ['N', 16.6, 21.6, 0.2, 3, 0.05, SHOP, SMALL, 2],
    ['E', 1, 6.6, 0.2, 3, 0.05, SHOP, OFFICE, 2], ['E', 7.4, 9.2, 0, 2.6, 0.05, DOOR], ['E', 10, 15.2, 0.2, 3, 0.05, SHOP, SMALL, 2], ['W', 17, 18.4, 1, 2.5, 0.04, WINDOW, 0, 1, 0], ['W', 21, 22.4, 1, 2.5, 0.04, WINDOW, 0, 1, 0],
    ...up.flatMap((k) => [['N', 5.45, 6.3, foot(k) + 1.05, foot(k) + 2.3, 0.04, WINDOW, 0, 1, k], ['N', 20.75, 21.85, foot(k) + 0.95, foot(k) + 2.4, 0.04, WINDOW, 0, 1, k]]),
  ],
  boxes: [
    ['N', -1.46, 1.96, -0.8, 3, 0.02, 3.14, BLACK], ['N', -1.6, 2.1, 3, 3.25, 0.02, 3.4, BLACK],
    ['N', 15.1, 16.3, -0.8, GF, 0, 0.15, 0xcfc8ba], ['N', 12.4, 12.8, -0.8, GF, 0, 0.12, 0x8d7a60],
    ...[1.95, 8.3, 12.2].map((u) => ['N', u, u + 0.12, -0.8, 2.75, 3, 3.12, BLACK]),
    // the balconies go round the corner in a blunt prow, which the game's own do not
    ...up.flatMap((k) => { const y = foot(k); return [['N', -0.95, 0.1, y - 0.21, y + 0.01, 1.08, 1.2, SLAB], ['P', 0, 1.14, y - 0.21, y + 0.01, -0.12, 0, SLAB], ['W', SIDE - 0.1, SIDE + 0.93, y - 0.21, y + 0.01, 1.08, 1.2, SLAB]]; }),
    ['N', -0.3, 22.2, 19.25, 19.45, 0, 0.9, SLAB], ['W', 0, SIDE + 0.3, 19.26, 19.44, 0, 0.9, SLAB], ['E', 0, 16.2, 19.26, 19.44, 0, 0.9, SLAB],
  ],
  floors: up.flatMap((k) => [true, false].map((top) => ['N', [[0, 0], [0, 1.2], [-0.95, 1.2], [-1.5, 0.2], [-1.04, -0.61]], foot(k) - (top ? 0 : 0.2), top, SLAB])),
  rails: up.flatMap((k) => [['N', -0.95, 0.05, foot(k), 1, 1.16, 'bars', IRON], ['P', 0, 1.14, foot(k), 1, -0.04, 'bars', IRON], ['W', SIDE - 0.05, SIDE + 0.93, foot(k), 1, 1.16, 'bars', IRON]]),
  cloths: [
    ['N', 0.1, 4.9, 6.85, 1.6, 1.1, ORANGE], ['N', 7.2, 13.1, 6.85, 1.6, 1, ORANGE], ['N', 13.4, 22, 6.85, 1.7, 1.3, 0xc98550],
    ['N', 0.1, 4.9, 9.9, 1.6, 1.1, ORANGE], ['N', 7.2, 13.1, 9.9, 1.6, 1, ORANGE], ['N', 13.4, 20.4, 9.9, 1.4, 0.4, RED],
    ['N', 0.1, 4.9, 12.95, 1.6, 0.6, 0xd08038], ['N', 7.2, 13.1, 12.95, 1.4, 0.4, ORANGE], ['N', 13.4, 20.4, 12.95, 1.5, 0.6, RED],
    ['N', 0.1, 4.9, 16, 1.6, 0.9, 0xd9694a], ['N', 7.2, 13.1, 16, 1.6, 0.9, ORANGE], ['N', 13.4, 20.4, 16, 1.6, 0.9, ORANGE],
    ...[6.85, 9.9, 12.95, 16].map((y) => ['W', 16, SIDE - 0.1, y, 1.6, 1.1, ORANGE]),
    ['N', 2.1, 8.3, 3.65, 3.2, 0.9, 0xb5b0ac], ['N', 8.5, 12.3, 3.65, 3.2, 0.9, 0xb5b0ac],
  ],
  boards: [['F', 0, 3.5, 0, 3, 0.02, 'papagou-h5 front'], ['G', 0, 3.2, 0, 3, 0.02, 'papagou-h5 end'], ['N', 2.1, 8.3, 2.77, 3.63, 0, 'papagou-h5 stripes', 0, 'cloth'], ['N', 8.5, 12.3, 2.77, 3.63, 0, 'papagou-h5 stripes', 0, 'cloth']],
  pictures: { 'papagou-h5 front': [380, 326, terrace(2)], 'papagou-h5 end': [340, 319, terrace(2)], 'papagou-h5 stripes': [520, 60, stripes] },
  glows: [['N', 5.2, 1.4, 3.2, 3, 2.2, 1.2], ['N', 10.4, 1.4, 2.8, 2.6, 2.2, 1.2]],
  street: [['clear', 'N', -1.1, 9, 2, 'tree'], ['clear', 'N', 15.9, 9.5, 2, 'tree'], ['orange', 'N', 2.1, 9.8, 0.9], ['orange', 'N', 5.5, 9.8, 0.8], ['lamp', 'N', 3.2, 9.9]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '32_26': { 15494: flats } };
