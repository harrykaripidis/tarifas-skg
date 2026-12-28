// The Hellenic Research Foundation on Βασιλέως Κωνσταντίνου. Measured on Mapillary 574173564180817 (July 2022), 1186383802147318 (May 2022), 379704784066660 and 4838304046286688 (March 2022).
// The building is a landmark of the game (Εθνικό Ίδρυμα Ερευνών in landmarks.json), slab and all, but its low block by the avenue is a bare white wall there. This is only a skin about 0.3 m before that block, a little higher than it, and what stands on the lawn and the pavement.
import { BIG, OFFICE, ground, says } from './draw.js';

const AT = [940, 239];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const MARBLE = 0xd3cfc4, WHITE = 0xe4e3dc, IRON = 0x2b2d2b;

/** Two bays of the marble front, each with its slit and two air bricks. */
const marble = (seed) => (g, w, h) => {
  const r = dice(seed), m = h / 8, Y = (y) => h - y * m; ground(g, w, h, '#d3cfc4');
  for (let c = 0; c < 4; c++) for (let y = 0; y < 8; y += 1.05) (g.fillStyle = `rgba(${r() < 0.5 ? '120,118,112' : '240,236,224'},${0.04 + 0.13 * r()})`), g.fillRect((c * w) / 4, Y(y + 1.05), w / 4, 1.05 * m);
  (g.fillStyle = 'rgba(95,92,85,.35)'); for (let c = 0; c < 4; c++) g.fillRect((c * w) / 4, 0, 1, h); for (let y = 1.05; y < 8; y += 1.05) g.fillRect(0, Y(y), w, 1);
  for (const x of [0.25, 0.75]) {
    (g.fillStyle = '#8f8c84'), g.fillRect(w * x - 0.2 * m, Y(4.3), 0.4 * m, 2.3 * m), (g.fillStyle = '#1d2022'), g.fillRect(w * x - 0.07 * m, Y(4.3), 0.27 * m, 2.3 * m);
    for (const d of [-0.125, 0.125]) { (g.fillStyle = '#55534d'); for (let k = 0; k < 3; k++) g.fillRect(w * (x + d) - 0.2 * m, Y(1.28 - 0.1 * k), 0.4 * m, 0.06 * m); }
  }
  (g.fillStyle = 'rgba(120,85,60,.2)'), g.fillRect(0, Y(0.35), w, 0.35 * m);
};
function letters(g, w, h) {
  ground(g, w, h, '#d1cdc2'); const text = 'ΕΘΝΙΚΟΝ ΙΔΡΥΜΑ ΕΡΕΥΝΩΝ', step = w / text.length;
  [...text].forEach((c, k) => { says(g, c, step * (k + 0.5) + 1.5, h * 0.56, step, 'slab', h * 0.8, '#77705c'), says(g, c, step * (k + 0.5), h * 0.52, step, 'slab', h * 0.8, '#b08d3c'); });
}

const FRONT = 39.7, SIDE = 21.1, BACK = 19, order = [0, 1, 1, 0, 1, 0, 0, 1, 0, 1, 1, 0, 1];
const tiles = (f, from, long, n) => Array.from({ length: n }, (_, k) => [f, from + (long * k) / n, from + (long * (k + 1)) / n, 0, 8, 0.03, order[k] ? 'h4 marble a' : 'h4 marble b']);
const gap = (f, from, long, n) => Array.from({ length: n }, (_, k) => [f, from + (long * k) / n + 0.15, from + (long * (k + 1)) / n - 0.15, 8, 8.4, 0.03, 'h4 gap']);
/** From metres along the slab and out of it to the map. */
const at = (u, o, sort) => [55.3 - 0.7644 * u - 0.6447 * o, 6.6 + 0.6447 * u - 0.7644 * o, sort];
const blind = (long, n) => Array.from({ length: n }, (_, k) => [(long * (k + 1)) / n, 'blind']);

const eie = {
  name: 'vas-konstantinou-h4 eie', at: AT, seed: 5806, levels: 2, gf: 4.6, fh: 5.9, back: 0, first: 9, paint: MARBLE, slab: [0.2, MARBLE],
  ring: [at(76.1, 40.4, 1), at(36.4, 40.4, 2), at(36.4, 0.3, 2), at(76.1, 0.3, 2)],
  frames: { N: { wall: 0 }, E: { wall: 1 }, B: { wall: 2 }, W: { wall: 3 }, H: { wall: 0, from: [-18.8, -21.1], to: [0, -21.1] } },
  // the many parts of N keep the ground level, a mean over all points of the ring, at that of the avenue
  storeys: { 0: blind(39.7, 40), 1: blind(40.1, 2), 2: blind(39.7, 1), 3: blind(40.1, 2) },
  plain: [...['N', 'E', 'B', 'W'].map((f) => [f, 0, null, -0.8, 4.6, 0, MARBLE]), ['H', 0, null, -1.6, 4.8, 0, WHITE]],
  panes: [['H', 0.4, 18.4, 0, 4.2, 0.04, BIG, OFFICE, 8]],
  boxes: [
    ['N', -0.12, FRONT + 0.12, 8.4, 10.65, 0, 0.12, MARBLE], ['E', BACK, 40.1, 8.4, 10.64, 0, 0.12, MARBLE],
    ['H', -0.1, 18.8, 4.4, 4.9, -0.35, 0.5, WHITE], ['H', -0.1, 0.1, -1.2, 4.4, -0.35, 0.1, WHITE],
    ['N', 8.1, 8.9, -0.9, 0.1, 4.1, 4.9, 0xb9b4a8], ['N', 7.95, 8.05, 1.2, 1.85, 4.45, 4.55, IRON], ['N', 8.95, 9.05, 1.2, 1.85, 4.45, 4.55, IRON], ['N', 7.95, 9.05, 1.1, 1.2, 4.45, 4.55, IRON],
  ],
  rounds: [['N', 8.5, 4.5, 0.2, 0.1, 1.1, 0xb9b4a8], ['N', 8.5, 4.5, 0.3, 1.3, 1.85, 0xcac5b8]],
  rails: [['N', 0, 39.6, -0.45, 1.05, 6.2, 'bars', IRON], ['N', 1, 29, -0.45, 1, 9.5, 'bars', 0x3d3a36]],
  boards: [...tiles('N', 0, FRONT, 13), ...tiles('E', BACK, SIDE, 7), ...gap('N', 0, FRONT, 7), ...gap('E', BACK, SIDE, 4), ['N', 13.5, 28.4, 6.6, 7.15, 0.06, 'h4 letters']],
  pictures: { 'h4 marble a': [244, 592, marble(7)], 'h4 marble b': [244, 592, marble(31)], 'h4 gap': [32, 8, (g, w, h) => ground(g, w, h, '#25272a')], 'h4 letters': [700, 26, letters] },
  street: [
    ['clear', 'N', 1.8, 9.3, 2, 'tree'], ['clear', 'N', 20.8, 9.1, 2, 'tree'], ['clear', 'N', 30.3, 9, 2, 'tree'], ['clear', 'N', 32.7, 2.8, 2, 'tree'],
    ['mulberry', 'N', -6, 8.6, 0.6], ...[1.7, 7, 12.5, 20, 27.2].map((u) => ['mulberry', 'N', u, 8.6, 0.85]),
    ['bush', 'N', 1.2, 5.3, 1], ['bush', 'N', 3, 5.3, 0.8], ['bush', 'N', 14.8, 4.4, 1.2], ['bush', 'N', 16.6, 4.4, 1.2], ['lamp', 'N', 5.2, 9],
  ],
  glows: [['H', 9, 1.5, 3, 6, 2.4, 1]],
};

/** By piece of the map, and there by the number the map has for the house. The pavement before the house lies on 21_27, which has to be named for its trees to change. */
export const PORTRAITS = { '21_27': {}, '21_28': { 5806: eie } };
