// Hotel Titania, Πανεπιστημίου. Measured on Mapillary 1130784154385184, 1846627775535891 and 133722872574729 (April 2022); the back on 661259264966738 and 359965312848529.
// The cameras stand some 3.7 m off along the street: the ten bays of the photographs were laid on the 35.8 m of the map, and all else by them.
import { BIG, CAFE, DOOR, OFFICE, SMALL, ground, says } from './draw.js';

const AT = [-320, -831];
const LONG = 35.81, BAY = LONG / 10, GF = 6.9, FH = 2.95, IN = -2.4;
const WHITE = 0xe4e1da, GREY = 0xaaa69e, CREAM = 0xcfc5b0;
const bays = [...Array(10).keys()], rows = [...Array(8).keys()];

/** The underside of the eyebrow is painted, not cut: 80 real arches would cost thousands of triangles. */
function brow(g, w, h) {
  ground(g, w, h, '#e4e1da'); const low = h * 0.31;
  (g.fillStyle = 'rgba(120,112,100,.16)'), g.fillRect(0, 0, w, 3);
  (g.fillStyle = '#3a322d'), g.beginPath(), g.moveTo(w * 0.05, h), g.quadraticCurveTo(w * 0.5, h - low * 2, w * 0.95, h), g.fill();
  (g.fillStyle = '#6b645b'), g.fillRect(0, 0, 3, h), g.fillRect(w - 3, 0, 3, h);
}
const curtains = (cols) => (g, w, h) => {
  ground(g, w, h, '#1d1f20'); const b = w / cols.length;
  cols.forEach((c, k) => {
    if (c) { (g.fillStyle = c), g.fillRect(k * b, h * 0.1, b, h); for (let x = 3; x < b; x += 7) (g.fillStyle = 'rgba(40,36,10,.28)'), g.fillRect(k * b + x, h * 0.1, 2.5, h); }
    (g.fillStyle = '#b5a99b'), g.fillRect(k * b - 4, 0, 8, h);
  });
  (g.fillStyle = '#b5a99b'), g.fillRect(w - 4, 0, 4, h);
};
function titania(g, w, h) {
  ground(g, w, h, '#c3c1c4'); (g.fillStyle = '#d9d7d6'), g.fillRect(0, 0, w, 4), (g.fillStyle = '#918e90'), g.fillRect(0, h - 4, w, 4);
  [...'TITANIA'].forEach((c, k) => { const x = w * (0.13 + 0.123 * k); says(g, c, x + 4, h * 0.54 + 3, w * 0.1, 'slab', h * 0.86, '#77747a'), says(g, c, x, h * 0.54, w * 0.1, 'slab', h * 0.86, '#3f3e42'); });
}
const roller = (g, w, h) => { ground(g, w, h, '#cdc5b2'); (g.fillStyle = '#a49c8a'); for (let y = 4; y < h; y += 7) g.fillRect(0, y, w, 2); };
const stone = (g, w, h) => { ground(g, w, h, '#cfc5b0'); (g.fillStyle = '#a89d87'); for (let k = 1; k < 4; k++) g.fillRect(0, (h * k) / 4, w, 2); };
/** A big photograph hangs behind this glass; what is on it cannot be made out. */
function poster(g, w, h) {
  ground(g, w, h, '#23272a'); const c = ['#6d7478', '#8b8a84', '#4b5458', '#75614f'];
  for (let k = 0; k < 12; k++) (g.fillStyle = c[k % 4]), g.beginPath(), g.moveTo(w * 0.05, h * (0.05 + 0.07 * k)), g.lineTo(w * 0.95, h * (0.02 + 0.055 * k)), g.lineTo(w * 0.95, h * (0.06 + 0.055 * k)), g.lineTo(w * 0.05, h * (0.1 + 0.07 * k)), g.fill();
}
function greek(g, w, h) { ground(g, w, h, '#2456a4'); g.fillStyle = '#eceff2'; for (let y = -w; y < h; y += 26) g.beginPath(), g.moveTo(0, y), g.lineTo(w, y + w * 0.8), g.lineTo(w, y + w * 0.8 + 13), g.lineTo(0, y + 13), g.fill(); }
const blue = (dot) => (g, w, h) => { ground(g, w, h, '#1f4a9a'); (g.fillStyle = 'rgba(10,20,60,.35)'), g.fillRect(w * 0.3, 0, w * 0.12, h), g.fillRect(w * 0.72, 0, w * 0.1, h); g.fillStyle = dot; for (let k = 0; k < 10; k++) g.beginPath(), g.arc(w * (0.5 + 0.28 * Math.cos(k * 0.628)), h * (0.42 + 0.16 * Math.sin(k * 0.628)), 3, 0, 7), g.fill(); };

const FLAGS = [[11.6, 'greek'], [15.6, 'blue'], [19.3, 'europe'], [23.5, 'greek']];
const titaniaHotel = {
  name: 'panepistimiou-h1 titania', at: AT, seed: 17758, levels: 9, gf: GF, fh: FH, back: 0, first: 1, sun: false, paint: WHITE, worn: 0, slab: [0.2, WHITE],
  ring: [[-1, -32.8, 2], [19.1, -3.1, 0], [6.2, 5.5, 2], [1.7, -1.2, 2], [-2.6, 1.7, 2], [1.9, 8.4, 0], [-11.5, 17.4, 1], [-31.6, -12.3, 0]],
  frames: {
    N: { wall: 6 }, B: { wall: 0 }, C: { wall: 2 }, D: { wall: 3 }, E: { wall: 4 },
    A: { wall: 6, from: [0, IN], to: [LONG, IN] }, left: { wall: 6, from: [0, 0], to: [0, IN] }, right: { wall: 6, from: [LONG, IN], to: [LONG, 0] },
  },
  storeys: { 0: [[LONG, 'blind']], 2: [[8.05, 'blind']], 3: [[5.13, 'blind']], 4: [[8.05, 'blind']], 6: [[LONG, 'blind']] },
  plain: [
    ['A', 0, 15, -0.8, 4.5, 0, 0x6f6b66], ['A', 15, 21.7, -0.8, 4.5, 0, 0x3b3734], ['A', 21.7, 24.9, -0.8, 4.5, 0, GREY], ['A', 24.9, null, -0.8, 4.5, 0, CREAM], ['left', 0, null, -0.8, 4.5, 0, GREY], ['right', 0, null, -0.8, 4.5, 0, CREAM],
    ['B', 0, null, -0.8, GF, 0, 0x77736c], ['C', 0, null, -0.8, GF, 0, WHITE], ['D', 0, null, -0.8, GF, 0, WHITE], ['E', 0, null, -0.8, GF, 0, WHITE],
  ],
  panes: [
    ...rows.slice(1).map((k) => ['N', 0.05, LONG - 0.05, GF + FH * k + 0.3, GF + FH * k + 2.1, 0.04, BIG, OFFICE, 30, k + 1]),
    ['A', 2.4, 5.1, 0.3, 4.3, 0.05, BIG, CAFE], ['A', 5.6, 8.1, 0.3, 4.3, 0.05, BIG, CAFE], ['A', 8.6, 11.3, 0.3, 4.3, 0.05, BIG, CAFE],
    ['A', 15.1, 17.1, 0, 3.5, 0.05, BIG, OFFICE], ['A', 17.1, 19.5, 0, 3.5, 0.05, DOOR], ['A', 19.5, 21.5, 0, 3.5, 0.05, BIG, OFFICE], ['A', 21.8, 24, 0.1, 3.9, 0.05, BIG, OFFICE], ['A', 25.8, 30.7, 0.1, 3.7, 0.05, BIG, SMALL, 2],
    ['B', 14, 35, 0.4, 5.2, 0.05, BIG, SMALL, 5],
  ],
  boxes: [
    ['N', 0, LONG, 4.5, GF, 0, 0.95, WHITE],
    ...rows.map((k) => ['N', 0, LONG, GF + FH * k + 2.05, GF + FH * (k + 1), 0, 0.85, WHITE]),
    ...rows.slice(1).map((k) => ['N', 0.02, LONG - 0.02, GF + FH * k, GF + FH * k + 0.3, 0, 0.1, 0x9c8579]),
    ...[...bays, 10].map((k) => ['N', Math.max(0, BAY * k - 0.08), Math.min(LONG, BAY * k + 0.08), GF, GF + FH * 8, 0, 0.7, 0xd8d4cc]),
    ['N', 0, LONG, GF + FH * 8, GF + FH * 8 + 0.35, -0.3, 0.85, WHITE], ['N', -0.05, LONG + 0.05, GF + FH * 8 + 0.35, GF + FH * 8 + 0.55, -0.4, 1.25, 0xc9bfae],
    ['N', 15.2, 21.3, 3.62, 4.36, IN, 2.6, 0xc3c1c4],
    ['A', 2.3, 14.7, -0.6, 0.28, 0, 0.45, 0xdedad0],
    ...FLAGS.flatMap(([u]) => [['N', u - 0.03, u + 0.03, 6.5, 6.56, 0.95, 1.5, 0x8c8a86], ['N', u - 0.03, u + 0.03, 6.5, 9.1, 1.44, 1.5, 0x8c8a86]]),
  ],
  rounds: [5.35, 8.35, 11.55, 14.75, 24.45].map((u) => ['A', u, 0.45, 0.36, -0.5, 4.5, 0xb9b5ad]),
  floors: [['N', [[0, 0], [LONG, 0], [LONG, IN], [0, IN]], 4.48, false, 0xd2cec5]],
  boards: [
    ...rows.flatMap((k) => bays.map((b) => ['N', BAY * b + 0.02, BAY * (b + 1) - 0.02, GF + FH * k + 1.65, GF + FH * (k + 1), 0.87, 'brow'])),
    ...bays.map((b) => ['N', BAY * b + 0.08, BAY * (b + 1) - 0.08, GF, GF + 2.05, 0.06, b % 3 === 1 ? 'olive2' : 'olive', 0.12]),
    // Most guests keep the grey nets drawn; the bays left open let the rooms light up at night.
    ...rows.slice(1).flatMap((k) => bays.filter((b) => (b * 3 + k * 5) % 7 > 1).map((b) => ['N', BAY * b + 0.08, BAY * (b + 1) - 0.08, GF + FH * k + 0.3, GF + FH * k + 2.05, 0.07, 'nets'])),
    ['N', 15.2, 21.3, 3.62, 4.36, 2.63, 'titania', 0.15],
    ['A', 11.95, 14.35, 0.3, 4.3, 0.06, 'poster', 0.06], ['A', 24.95, 25.7, 0, 3.7, 0.06, 'roller'], ['A', 31, 34.2, 0, 3.7, 0.06, 'roller'], ['A', 34.25, 35.75, 0, 4.4, 0.06, 'stone'],
    ...FLAGS.map(([u, name]) => ['N', u + 0.04, u + 0.62, 7.5, 9, 1.47, name]),
  ],
  hedges: [['A', 2.5, 14.4, 0.7, 0.3]],
  pictures: {
    brow: [300, 109, brow], olive: [340, 205, curtains(['#8f8d4a', '#a09c58', 0, '#8f8d4a'])], olive2: [340, 205, curtains([0, '#a09c58', '#b9c0b8', 0])],
    nets: [240, 122, curtains(['#77757a', '#6b6a70', '#7d7b7e'])],
    titania: [700, 85, titania], poster: [168, 280, poster], roller: [160, 185, roller], stone: [80, 220, stone], greek: [58, 150, greek], blue: [58, 150, blue('#dfe6ee')], europe: [58, 150, blue('#e2c23a')],
  },
  glows: [['N', 18.2, 0.6, 3.6, 3, 2.6, 1.2]],
  street: [
    ['clear', 'N', 6.4, 7.2, 1.5, 'tree'], ['clear', 'N', 25.4, 7.3, 1.5, 'tree'], ['clear', 'N', 34.9, 7.3, 1.5, 'tree'],
    ['mulberry', 'N', 4.6, 6.9, 0.8], ['mulberry', 'N', 26.2, 7, 0.9], ['mulberry', 'N', 10.1, 7, 0.4],
    ['kiosk', 'N', 3.2, 4.3, 2.8], ['basket', 'N', 24.3, 6.8], ['lamp', 'N', 13.2, 7.1],
  ],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '16_23': { 17758: titaniaHotel } };
