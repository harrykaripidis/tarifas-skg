// Fawn block beside the small green, Νομικού. Measured on Mapillary 483253480208535 and 1030478107852041 (April 2022); 1295647374298533 shows only its neighbours.
// The street front was seen at a slant only: its windows near the corner are measured, what lies further west is assumed to go on the same way.
import { DOOR, WINDOW, ground } from './draw.js';

const AT = [-52, -3609];
const FAWN = 0xb0956f, EDGE = 0xcdbd9f, PALE = 0xd9ceb4;

/** Shutters of the half-sunk windows, slats upright, in their white frame. */
const shutters = (frame, col, slat) => (g, w, h) => {
  ground(g, w, h, frame), (g.fillStyle = col), g.fillRect(w * 0.07, h * 0.07, w * 0.86, h * 0.88);
  g.fillStyle = slat;
  for (let k = 0; k < 8; k++) g.fillRect(w * (0.12 + 0.1 * k), h * 0.13, w * 0.035, h * 0.32), g.fillRect(w * (0.12 + 0.1 * k), h * 0.53, w * 0.035, h * 0.34);
  g.fillRect(w * 0.49, h * 0.07, w * 0.02, h * 0.88);
};
function barred(g, w, h) {
  ground(g, w, h, '#e4dfd3'), (g.fillStyle = '#4a4d4a'), g.fillRect(w * 0.12, h * 0.12, w * 0.33, h * 0.74), g.fillRect(w * 0.55, h * 0.12, w * 0.33, h * 0.74);
  (g.fillStyle = '#d8d4c9'); for (let k = 1; k < 8; k++) g.fillRect((w * k) / 8, h * 0.08, 2, h * 0.84);
  g.fillRect(0, h * 0.35, w, 2), g.fillRect(0, h * 0.65, w, 2);
}
function blind(g, w, h) {
  ground(g, w, h, '#d5c9b2'), (g.fillStyle = '#5b4636'), g.fillRect(w * 0.07, h * 0.07, w * 0.86, h * 0.86);
  (g.fillStyle = '#3b2d23'); for (let y = h * 0.1; y < h * 0.9; y += 6) g.fillRect(w * 0.07, y, w * 0.86, 2);
}

const fawn = {
  name: 'nomikou-h2 fawn', at: AT, seed: 28606, levels: 4, gf: 4.2, fh: 2.9, back: 1, first: 1, sun: true, paint: FAWN, slab: [0.2, EDGE], worn: 0.45,
  ring: [[7.4, -9.3, 2], [6.2, 0.7, 1], [-7.5, -1.5, 0], [-5.8, -11.3, 2], [-3.1, -10.9, 2], [-4.0, -19.7, 0], [6.4, -20.5, 2]],
  frames: { E: { wall: 0 }, T: { wall: 1 }, G: { wall: 6 } },
  flats: { rail: 'bars', iron: 0x3a3632, cloth: false },
  storeys: { 0: [[10.06, 'blind']], 1: [[10.5, 'flats'], [13.85, 'blind']], 6: [[3.1, 'blind'], [6.3, 'flats', { tint: PALE }], [11.24, 'blind']] },
  plain: [['E', 0, null, -0.8, 4.2, 0, FAWN, 0.55], ['T', 0, null, -0.8, 4.2, 0, 0xa8906f, 0.65], ['G', 0, 3.1, -0.8, 4.2, 0, FAWN, 0.5], ['G', 3.1, 6.3, -0.8, 1.6, 0, 0x8f7a5c, 0.6], ['G', 3.1, 6.3, 1.6, 4.2, 0, PALE, 0.3], ['G', 6.3, null, -0.8, 4.2, 0, 0x8d7657, 0.6]],
  panes: [
    ...[0, 1].flatMap((k) => [['E', 2, 2.9, 4.3 + 2.9 * k, 6.5 + 2.9 * k, 0.04, WINDOW, 0, 1, k + 1], ['E', 4.65, 5.55, 4.3 + 2.9 * k, 6.5 + 2.9 * k, 0.04, WINDOW, 0, 1, k + 1], ['E', 8.3, 9.1, 5 + 2.9 * k, 6.2 + 2.9 * k, 0.04, WINDOW, 0, 1, k + 1], ['T', 11.2, 12.4, 5 + 2.9 * k, 6.5 + 2.9 * k, 0.04, WINDOW, 0, 1, k + 1], ['G', 0.7, 1.7, 5 + 2.9 * k, 6.2 + 2.9 * k, 0.04, WINDOW, 0, 1, k + 1]]),
    ['T', 6.2, 7.6, -0.1, 2.3, 0.04, DOOR],
  ],
  boxes: [
    ...[4.1, 7].flatMap((y) => [['E', 1.6, 6.05, y, y + 0.18, 0, 1.1, EDGE]]),
    ['E', 0, 10.06, 9.8, 10, 0, 0.35, EDGE], ['T', 0, 13.85, 9.81, 9.99, 0, 0.35, EDGE], ['G', 0, 11.24, 9.81, 9.99, 0, 0.33, EDGE],
    ['E', 0, 10.06, 1.68, 1.71, 0, 0.025, 0x8d7657], ['E', 0, 10.06, 2.3, 2.33, 0, 0.025, 0x8d7657],
    ['T', 13.4, 13.52, -0.4, 9.8, 0, 0.12, 0xd8d0c0],
    ['E', 7.75, 8.35, 2.45, 3.05, 0, 0.32, 0xd9d7cf],
    ['E', 1.6, 7.4, 12, 12.08, -2.6, -0.1, 0x2c7a52], ['E', 1.6, 7.4, 11.75, 12, -0.14, -0.1, 0x2c7a52],
  ],
  rails: [['E', 1.6, 6.05, 4.28, 0.95, 1.06, 'bars', 0x4a4038], ['E', 1.6, 6.05, 7.18, 0.95, 1.06, 'bars', 0xd8d3c6], ['E', 7.6, 10, 10, 0.95, -0.1, 'bars', 0xc9d4dc]],
  cloths: [['E', 1.2, 6, 6.95, 1.5, 1.1, 0xc9c4b4]],
  boards: [
    ['E', 2, 2.9, 0.4, 1.3, 0.05, 'nomikou-h2 grey'], ['E', 4.7, 5.55, 0.4, 1.3, 0.05, 'nomikou-h2 grey'], ['E', 6.6, 7.5, 0.4, 1.3, 0.05, 'nomikou-h2 teal'], ['E', 8.4, 9.2, 0.4, 1.3, 0.05, 'nomikou-h2 teal'], ['G', 0.6, 1.5, 0.4, 1.2, 0.05, 'nomikou-h2 teal'],
    ['E', 4.7, 5.55, 2.4, 3.3, 0.05, 'nomikou-h2 barred'], ['E', 6.6, 7.55, 2.4, 3.35, 0.05, 'nomikou-h2 blind'], ['G', 0.7, 1.6, 2.4, 3.3, 0.05, 'nomikou-h2 blind'], ['G', 3.4, 4.5, 2, 3.4, 0.05, 'nomikou-h2 grey'],
    ['T', 12.1, 13.1, 0.35, 1.6, 0.05, 'nomikou-h2 grey'], ['T', 9.3, 10.4, 0.35, 1.6, 0.05, 'nomikou-h2 grey'], ['T', 12, 13, 2.35, 3.6, 0.05, 'nomikou-h2 barred'], ['T', 8.8, 9.9, 2.35, 3.6, 0.05, 'nomikou-h2 barred'], ['T', 2, 3.1, 2.35, 3.6, 0.05, 'nomikou-h2 barred'], ['T', 2, 3.1, 0.35, 1.6, 0.05, 'nomikou-h2 grey'],
  ],
  pictures: { 'nomikou-h2 grey': [110, 110, shutters('#d9d4c8', '#85837c', '#4d4c48')], 'nomikou-h2 teal': [110, 110, shutters('#6d6a55', '#2f6764', '#173c3b')], 'nomikou-h2 barred': [110, 110, barred], 'nomikou-h2 blind': [110, 110, blind] },
  street: [['palm', 'E', -0.3, 3.4, 0.35], ['orange', 'E', 0.8, 1.2, 0.8], ['orange', 'E', 3.5, 1.3, 0.65], ['mulberry', 'E', 8, 1.6, 1.4], ['bush', 'E', 9.6, 1.8, 0.8], ['bush', 'E', 4.4, 2.8, 0.5], ['mulberry', 'G', 5, 1.8, 1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_12': { 28606: fawn } };
