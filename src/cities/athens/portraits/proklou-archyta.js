// Πρόκλου with Αρχύτα in Παγκράτι. Measured on Mapillary 313910210942726, 1063806334490460, 1040735216545854, 1187309868476029, 733496131016665, 773836833597882, 411826787463429, 5526418797418069 and 517630830088922 (all February 2022).
// Their cameras stand some metres off, so widths were fitted to the walls of the map by what two photos show of the same door or pillar.
import { BIG, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, plate } from './draw.js';

const AT = [772, 1008];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
/** Handwriting nobody can read, for graffiti and for signs the photos do not give up. */
const scrawl = (g, x, y, w, h, col, seed, thick = 3) => {
  const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = thick), g.beginPath(), g.moveTo(x, y + h * r());
  for (let k = 1; k <= 9; k++) g.quadraticCurveTo(x + (w * (k - r())) / 9, y + h * r() * 1.2, x + (w * k) / 9, y + h * r());
  g.stroke();
};
const roller = (col, dark) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2.5); };
/** Concrete blocks with square holes. */
const holes = (n, m) => (g, w, h) => {
  ground(g, w, h, '#d9d6cb'); const a = w / (n + 1), b = (h * 0.84) / m;
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) (g.fillStyle = '#55544f'), g.fillRect(a * (i + 0.62), h * 0.08 + b * (j + 0.16), a * 0.76, b * 0.68);
};

const BLUE = 0x27409a;
const ups = (gf, fh, n) => Array.from({ length: n }, (_, k) => [gf + fh * k, k + 1]);

function band(g, w, h) {
  ground(g, w, h, '#cfccc2');
  scrawl(g, w * 0.03, 6, w * 0.12, h * 0.6, '#8d2f3c', 5), scrawl(g, w * 0.17, 5, w * 0.09, h * 0.6, '#a03348', 9, 4), scrawl(g, w * 0.31, 9, w * 0.05, h * 0.4, '#3a3a3a', 3, 2), scrawl(g, w * 0.4, 9, w * 0.05, h * 0.4, '#3a3a3a', 8, 2);
  scrawl(g, w * 0.5, 4, w * 0.08, h * 0.7, '#4b3c9a', 12, 4), scrawl(g, w * 0.62, 4, w * 0.11, h * 0.7, '#a62c40', 21, 5), scrawl(g, w * 0.74, 5, w * 0.1, h * 0.7, '#2f7fa6', 31, 4), scrawl(g, w * 0.91, 5, w * 0.06, h * 0.7, '#2b2b2b', 14, 3);
}
const tag = (g, w, h) => { ground(g, w, h, '#8b7f6f'), scrawl(g, w * 0.06, h * 0.2, w * 0.86, h * 0.55, '#23211f', 40, 5); };

const SAND = 0xb3a798, RAW = 0x8b7f6f;
const host = {
  name: 'proklou-archyta host', at: AT, seed: 1260, levels: 5, gf: 5.1, fh: 3.05, back: 1, first: 1, sun: true, paint: SAND, slab: [0.24, 0xcfcac0],
  ring: [[-22.9, -12.7, 2], [-21.1, -12.5, 2], [-20.9, -15.5, 2], [-16.2, -15.1, 2], [-16, -17.4, 0], [-4.2, -16.4, 1], [-5.1, -3.6, 1], [-23.5, -5, 0]],
  frames: { P: { wall: 5 }, A: { wall: 6 } },
  flats: { rail: 'bars', iron: 0xb9b7b0, cloth: false },
  storeys: { 5: [[3.4, 'blind'], [12.83, 'flats']], 6: [[13.2, 'flats'], [18.45, 'blind']] },
  plain: [['P', 0, null, -0.8, 5.1, 0, RAW, 0.4], ['A', 0, 9.6, -0.8, 5.1, 0, 0xa58c74, 0.2], ['A', 9.6, null, -0.8, 5.1, 0, 0xa79a86, 0.3]],
  panes: [
    ['P', 1.6, 3.1, 2.85, 4.9, 0.04, BIG, OFFICE], ['P', 5, 6.2, 3.7, 4.9, 0.04, BIG, OFFICE, 2], ['P', 7.6, 9.3, 2.85, 4.9, 0.04, BIG, OFFICE, 2], ['P', 10.6, 12.4, 2.85, 4.9, 0.04, BIG, OFFICE, 2],
    ['P', 4.5, 6.6, 0, 2.1, 0.04, DOOR], ['A', 6.6, 8.9, 0, 2.6, 0.04, DOOR], ['A', 9.9, 13, 0.3, 2.5, 0.05, BIG, SMALL, 2], ['A', 1, 5.4, 0.5, 2.5, 0.05, BIG, OFFICE, 2], ['A', 14.4, 15.6, 3.5, 4.8, 0.04, BIG, OFFICE, 2],
    ...ups(5.1, 3.05, 3).flatMap(([y, k]) => [['P', 0.5, 3.1, y + 0.02, y + 3, 0.34, WINDOW, 0, 1, k], ['A', 13.6, 16.2, y + 0.02, y + 3, 0.34, WINDOW, 0, 1, k]]),
  ],
  boxes: [
    // the upper floors of the corner stand out over the raised ground floor
    ['P', 0, 3.4, 5.06, 14.2, 0, 0.3, SAND], ['A', 13.2, 18.75, 5.06, 14.2, 0, 0.3, SAND],
    ['P', -0.3, 12.85, 2.12, 2.62, 0, 0.3, 0xcfccc2], ['A', 9.6, 18.46, 2.62, 2.9, 0, 0.3, 0xcfccc2], ['A', 0, 9.6, 2.9, 3.15, 0, 0.8, 0xc3b8a4],
    ['P', 0.7, 3.4, 2.62, 2.78, 0, 0.75, 0x8d93a3], ['P', 6.9, 9.7, 2.62, 2.78, 0, 0.75, 0x8d93a3], ['P', 10.1, 12.7, 2.62, 2.78, 0, 0.75, 0x8d93a3], ['P', 10.1, 12.7, 2.95, 3.4, 0.7, 0.74, 0xa8895a],
    ['P', 5, 6.2, 2.95, 3.68, 0, 0.04, 0xb8a888], ['P', -0.05, 0.62, 4.1, 4.75, 0.05, 0.4, 0xd5d5cf], ['A', 16.3, 17.1, 9.1, 9.65, 0.32, 0.65, 0xd5d5cf],
    ['P', 0.25, 4.2, -0.1, 2.1, 0, 0.03, 0x3a3834], ['P', 7.2, 9.2, 0.3, 2.05, 0, 0.03, 0x2b2a28], ['P', 10.7, 12.5, 0.3, 2.05, 0, 0.03, 0x2b2a28], ['A', 13.3, 18.2, -0.1, 2.6, 0, 0.03, 0x3a3834],
  ],
  rails: [
    ['P', 0.25, 4.2, -0.05, 2.1, 0.12, 'bars', 0xe2e0d8], ['A', 13.3, 18.2, -0.05, 2.6, 0.12, 'bars', 0xe2e0d8], ['P', 7.2, 9.2, 0.3, 1.7, 0.1, 'ornate', 0x9a978f], ['P', 10.7, 12.5, 0.3, 1.7, 0.1, 'ornate', 0x9a978f],
    ['P', 0.7, 3.4, 2.78, 0.85, 0.72, 'bars', 0xc9c8c2], ['P', 6.9, 9.7, 2.78, 0.85, 0.72, 'bars', 0xc9c8c2], ['P', 10.1, 12.7, 2.78, 0.85, 0.77, 'bars', 0xc9c8c2], ['A', 0.4, 9.4, 3.15, 0.9, 0.76, 'bars', 0x5b5a55],
  ],
  hedges: [['A', 1, 8.6, 3.2, 0.5]],
  cloths: [['A', 6.8, 12.8, 7.9, 1.7, 1.3, 0xc9c8c2], ['A', 6.8, 12.8, 10.95, 1.5, 0.6, 0xc4c2ba], ['A', 6.8, 12.8, 14, 1.7, 0.9, 0x2494ab], ['P', 3.8, 12.4, 14, 1.6, 0.5, 0x2a8a98], ['P', 3.8, 12.4, 7.9, 1.3, 0.4, 0xb9b4a6]],
  boards: [['P', -0.28, 12.83, 2.13, 2.61, 0.32, 'band'], ['P', 3.6, 4.95, 2.95, 3.65, 0.03, 'tag']],
  pictures: { band: [700, 30, band], tag: [130, 68, tag] },
  street: [
    ['orange', 'P', 3.6, 1.6, 0.8], ['orange', 'P', 12.3, 1.6, 0.8], ['orange', 'A', 12.6, 1.4, 0.8],
    ['bollard', 'P', 0.4, 2], ['bollard', 'P', 1.9, 2], ['bollard', 'P', 5.4, 2],
  ],
};

function books(g, w, h) {
  ground(g, w, h, '#17181b'); const r = dice(23);
  (g.fillStyle = '#eef2ee'); for (let k = 0; k < 5; k++) g.fillRect(w * (0.08 + 0.18 * k), h * (0.09 + 0.02 * (k % 2)), w * 0.11, 4);
  for (let j = 0; j < 5; j++) {
    (g.fillStyle = '#5d4630'), g.fillRect(w * 0.03, h * (0.35 + 0.13 * j), w * 0.94, 3);
    for (let x = w * 0.04; x < w * 0.94; ) { const a = 8 + 15 * r(), b = h * (0.06 + 0.05 * r()); (g.fillStyle = ['#7d3328', '#a08f68', '#2c5a68', '#96968f', '#8f6120', '#34492f', '#5e3d5c'][Math.floor(r() * 7)]), r() > 0.18 && g.fillRect(x, h * (0.35 + 0.13 * j) - b, a, b); x += a + 3; }
  }
  (g.fillStyle = '#27409a'), g.fillRect(0, 0, 9, h), g.fillRect(w - 9, 0, 9, h), g.fillRect(w * 0.44, 0, 9, h), g.fillRect(0, h - 16, w, 16);
}
/** The dark panes over the shop, with sheets of paper stuck to them. */
const sheets = (g, w, h) => { ground(g, w, h, '#343a3c'); (g.fillStyle = '#565f60'), g.fillRect(w * 0.55, 0, w * 0.2, h); for (const [x, y] of [[0.08, 0.3], [0.3, 0.2], [0.62, 0.35], [0.84, 0.22]]) (g.fillStyle = '#aebdbd'), g.fillRect(w * x, h * y, w * 0.08, h * 0.42); (g.fillStyle = '#27409a'), g.fillRect(0, 0, w, 6), g.fillRect(w * 0.49, 0, 7, h); };
const oval = (g, w, h) => { ground(g, w, h, '#d9d6c4'), (g.fillStyle = '#e0cc3c'), g.beginPath(), g.ellipse(w / 2, h / 2, w * 0.47, h * 0.45, 0, 0, 7), g.fill(), scrawl(g, w * 0.25, h * 0.34, w * 0.5, h * 0.12, '#3b3a2a', 4, 3), scrawl(g, w * 0.22, h * 0.54, w * 0.56, h * 0.12, '#3b3a2a', 7, 3); };

const PINK = 0xc4a48e, DUN = 0xbfae98;
const shop = {
  name: 'proklou-archyta books', at: AT, seed: 1063, levels: 5, gf: 4.7, fh: 3, back: 0, first: 1, sun: true, paint: DUN, slab: [0.28, 0xb9b7b6],
  ring: [[-29.4, 2.3, 1], [-7.1, 3.9, 1], [-8.1, 15.2, 0], [-27.2, 13.5, 2], [-26.9, 10.5, 2], [-30.4, 10.2, 0]],
  frames: { B: { wall: 0 }, K: { wall: 1 }, S1: { wall: 0, from: [6.3, 0.15], to: [6.3, 1.35] }, S2: { wall: 0, from: [6.36, 1.35], to: [6.36, 0.15] } },
  flats: { rail: 'wall', iron: 0x7c7f8c, cloth: false },
  storeys: { 0: [[5.6, 'flats'], [8.4, 'blind', { tint: PINK }], [18.8, 'flats', { tint: PINK }], [22.35, 'blind', { tint: PINK }]], 1: [[11.34, 'flats']] },
  plain: [['K', 0, null, -0.8, 4.7, 0, 0x4a4744], ['B', 0, 5.6, -0.8, 4.7, 0, 0xaaa295, 0.4], ['B', 5.6, null, -0.8, 4.7, 0, PINK, 0.2]],
  panes: [
    ['B', 0.5, 4.2, 3.35, 4.55, 0.04, BIG, OFFICE, 2], ['B', 9.4, 11.3, 0, 2.6, 0.04, DOOR], ['B', 12.9, 14.1, 1.7, 3, 0.04, BIG, OFFICE, 2], ['B', 16.4, 17.6, 1.7, 3.1, 0.04, BIG, OFFICE, 2], ['B', 19.6, 20.8, 1.7, 3.1, 0.04, BIG, OFFICE, 2],
    ['B', 16.2, 18.6, 0.15, 0.8, 0.06, BIG, OFFICE, 2], ['B', 19.2, 21.8, 0.15, 0.8, 0.06, BIG, OFFICE, 2],
    ...ups(4.7, 3, 4).map(([y, k]) => ['B', 19.1, 21.7, y + 0.02, y + 2.98, 0.04, WINDOW, 0, 1, k]), ['B', 5.75, 8.3, 4.72, 7.68, 0.04, WINDOW, 0, 1, 1],
  ],
  boxes: [
    ['K', 0, 0.35, -0.8, 4.7, 0, 0.18, 0xcfc3a8], ['K', 0.4, 0.95, 0.2, 2.2, 0, 0.25, 0xc6c5bf], ['K', 1, 1.25, -0.8, 4.65, 0, 0.16, BLUE], ['K', 5.95, 6.25, -0.8, 4.65, 0, 0.16, BLUE], ['K', 10.85, 11.1, -0.8, 4.65, 0, 0.16, BLUE],
    ['K', 1.25, 5.95, 2.75, 3.05, 0, 0.14, 0xa9743c], ['K', 6.25, 10.85, 2.75, 3.05, 0, 0.14, 0xa9743c], ['K', 11.1, 11.35, -0.8, 4.7, 0, 0.1, 0x8d8a83],
    ['B', 0, 5.4, 2.8, 3.15, 0, 0.8, 0xcac3b4], ['B', 0, 4.1, -0.8, 0.75, 0, 0.06, 0xd0ccc2], ['B', 0.45, 2, 0.8, 2.75, 0, 0.05, 0x7d5745], ['B', 2.35, 4, 0.8, 2.75, 0, 0.05, 0x7d5745], ['B', 4.25, 5.3, 0, 2.3, 0, 0.05, 0xc2a883],
    ['B', 5.5, 5.68, -0.8, 16.6, 0, 0.12, 0x8f8a82], ['B', 6.1, 8.7, -0.1, 2.6, 0, 0.03, 0x22252b], ['B', 8.9, 11.7, 2.65, 3, 0, 0.1, 0x8a6e5a], ['B', 15.6, 22.35, -0.8, 1, 0, 0.05, 0xd9d3c8], ['B', 18.85, 19, 0, 16.6, 0, 0.1, 0xc4b3a2],
    ['B', 7.6, 8.5, 2.95, 3.5, 0, 0.35, 0xd5d5cf], ['B', 12.4, 13.3, 3.4, 3.95, 0, 0.35, 0xd5d5cf],
  ],
  rails: [['B', 0.05, 5.35, 3.15, 0.85, 0.76, 'bars', 0xd6cdb8], ['B', 4.25, 5.3, 0.05, 2.2, 0.1, 'bars', 0xd8c4a0], ['B', 6.1, 8.7, -0.05, 2.6, 0.1, 'bars', 0x5f6c7f]],
  cloths: [['K', 6.4, 11.3, 3.5, 1.6, 0.8, 0xd3cfc4], ['K', 0.8, 10.6, 16.5, 1.4, 0.4, 0x8b9098], ['B', 8.8, 13.6, 7.6, 1.7, 1, 0xd8c9b2], ['B', 9, 14, 13.6, 1.5, 0.8, 0xa9a7a4], ['B', 14.2, 18.6, 10.6, 1.4, 0.5, 0xd3cdbf]],
  boards: [['K', 1.27, 5.93, 0, 2.74, 0.08, 'books', 0.2], ['K', 6.27, 10.83, 0, 2.74, 0.08, 'books', 0.2], ['K', 1.27, 5.93, 3.06, 4.62, 0.08, 'sheets'], ['K', 6.27, 10.83, 3.06, 4.62, 0.08, 'sheets'], ['S1', 0, 1.2, 2.85, 3.55, 0, 'oval', 0.05], ['S2', 0, 1.2, 2.85, 3.55, 0, 'oval', 0.05]],
  pictures: { books: [466, 274, books], sheets: [280, 94, sheets], oval: [120, 70, oval] },
  glows: [['K', 3.6, 1.2, 3, 2.4, 1.8, 1], ['K', 8.5, 1.2, 2.6, 2.4, 1.8, 1]],
  street: [
    ['orange', 'K', 2.2, 1.7, 0.95], ['orange', 'K', 8.2, 1.7, 0.7], ['orange', 'K', 11.6, 2, 0.75],
    ['bollard', 'K', 9.6, 2.1], ['bollard', 'K', 10.6, 2.1], ['bollard', 'K', 12.5, 2.1], ['bush', 'B', 12.4, 0.6, 0.8], ['palm', 'B', 15.1, 0.6, 0.3],
  ],
};

const LILAC = 0xa7a8b6, CHALK = 0xd6d6d2;
const van = {
  name: 'proklou-archyta lilac', at: AT, seed: 1844, levels: 5, gf: 4.1, fh: 3, back: 1, first: 1, sun: true, paint: CHALK, slab: [0.24, 0xdededa],
  ring: [[20.2, -12.6, 2], [19.3, -2.7, 0], [5.6, -3.6, 1], [6.6, -13.8, 0]],
  frames: { M: { wall: 2 } },
  flats: { rail: 'bars', iron: 0x70747f, cloth: false },
  storeys: { 2: [[8.9, 'flats'], [10.24, 'blind']] },
  plain: [['M', 0, null, -0.8, 4.1, 0, 0xc9c9c9, 0.2]],
  panes: [['M', 4.2, 6.1, 0, 2.6, 0.05, DOOR], ['M', 1.2, 3.4, 2, 3.6, 0.05, BIG, OFFICE, 2], ['M', 7, 9.3, 2.1, 3.7, 0.05, BIG, OFFICE, 2]],
  boxes: [
    ['M', 0.1, 0.55, -0.8, 4.1, 0, 0.25, LILAC], ['M', 3.6, 4.05, -0.8, 4.1, 0, 0.25, LILAC], ['M', 6.25, 6.7, -0.8, 4.1, 0, 0.25, LILAC], ['M', 9.6, 10.05, -0.8, 16.1, 0, 0.12, LILAC],
    ['M', 0.55, 3.6, 1.35, 1.95, 0, 0.3, CHALK], ['M', 6.7, 9.6, 1.5, 2.05, 0, 0.3, CHALK], ['M', 6.8, 9.5, -0.1, 1.5, 0, 0.05, 0x8f939c], ['M', 0.6, 3.5, -0.1, 1.35, 0, 0.05, 0xb3b4ba], ['M', 9.05, 9.55, 6.1, 6.65, 0, 0.35, 0xd8d8d3],
  ],
  cloths: [['M', 7.2, 9.4, 3.8, 0.9, 1.3, 0x2f5a9c], ['M', 0.4, 2.7, 6.9, 1.8, 1.3, 0xd2cec2], ['M', 2.9, 8.6, 6.95, 1.8, 0.9, 0x1f9d7c], ['M', 0.4, 4.2, 9.9, 1.7, 1.2, 0xdcd9cf], ['M', 4.6, 8.6, 9.9, 1.6, 0.9, 0xd9d5ca], ['M', 0.4, 8.6, 12.9, 1.6, 1, 0xdedbd2]],
  boards: [['M', 0.6, 3.55, 1.4, 1.9, 0.32, 'holes'], ['M', 6.75, 9.55, 1.55, 2, 0.32, 'holes']],
  pictures: { holes: [210, 38, holes(16, 2)] },
  street: [['orange', 'M', 5.8, 1.6, 1.05], ['orange', 'M', 1, 1.6, 0.9], ['bollard', 'M', 8, 2]],
};

const PALE = 0xcbccc8, CONCRETE = 0xb0b1ae, DEEP = -2;
const lattice = {
  name: 'proklou-archyta lattice', at: AT, seed: 1842, levels: 5, gf: 4.4, fh: 3, back: 1, first: 1, sun: true, paint: PALE, slab: [0.26, 0xd6d6d1],
  ring: [[19.3, -2.7, 2], [17, 14.3, 0], [3.4, 12.8, 1], [5.6, -3.6, 0]],
  storeys: { 2: [[16.53, 'blind']] },
  frames: { Y: { wall: 2 }, I: { wall: 2, from: [0, DEEP], to: [16.54, DEEP] }, L: { wall: 2, from: [0, 0], to: [0, DEEP] }, R: { wall: 2, from: [16.54, DEEP], to: [16.54, 0] } },
  flats: { rail: 'bars', iron: 0xb4b2aa, cloth: false },
  plain: [['I', 0, null, -0.8, 4.4, 0, 0xa8a499, 0.3], ['L', 0, null, -0.8, 4.4, 0, CONCRETE], ['R', 0, null, -0.8, 4.4, 0, CONCRETE]],
  panes: [['I', 6.4, 9.8, 0, 4, 0.05, BIG, OFFICE, 3], ['I', 1, 2.6, 2.7, 3.9, 0.05, BIG, OFFICE, 2], ['I', 4.3, 5.9, 2.7, 3.9, 0.05, BIG, OFFICE, 2], ['I', 12.4, 14, 2.7, 3.9, 0.05, BIG, OFFICE, 2]],
  boxes: [
    ...[[0, 0.3], [3.8, 4.1], [6, 6.3], [10, 10.9], [12, 12.3], [16.2, 16.5]].map(([a, z]) => ['Y', a, z, -0.8, 4.4, -0.45, 0, CONCRETE]),
    ['Y', 0.3, 3.8, 1.85, 2.6, -0.3, -0.05, PALE], ['Y', 4.1, 6, 1.85, 2.6, -0.3, -0.05, PALE], ['Y', 10.9, 12, 1.85, 2.6, -0.3, -0.05, PALE], ['Y', 12.3, 16.2, 1.85, 2.6, -0.3, -0.05, PALE],
    ['Y', 0.3, 3.8, -0.8, 1.8, -0.9, -0.8, 0xd2d0c8], ['Y', 4.1, 6, -0.8, 1.8, -0.9, -0.8, 0xd2d0c8],
    ['I', 7.7, 8.7, 0, 2.15, 0, 0.12, 0xa85a2c], ['I', 6.4, 9.8, 2.15, 2.3, 0, 0.12, 0xe0ded6],
  ],
  floors: [['Y', [[0, 0], [16.54, 0], [16.54, -2.05], [0, -2.05]], 4.38, false, 0x9d998f]],
  rails: [['Y', 12.3, 16.2, 0, 1, -0.3, 'bars', 0xd0cfc9]],
  cloths: [['Y', 0.4, 5.2, 10.2, 1.5, 0.6, 0xd9d6cc], ['Y', 5.6, 10.8, 13.2, 1.5, 0.8, 0xdcd9cf], ['Y', 11.2, 16, 13.2, 1.5, 0.7, 0xd6d2c6]],
  boards: [],
  pictures: { lattice: [270, 66, holes(20, 4)] },
  street: [['orange', 'Y', 11.3, 1.6, 0.7], ['orange', 'Y', 14.6, 1.6, 1.1], ['bollard', 'Y', 6.6, 2], ['bollard', 'Y', 9.8, 2]],
};
// The balcony of blocks is built by hand, since the game has no railing like it.
lattice.panes.push(...[0.6, 4.7, 8.8, 12.9].flatMap((u) => ups(4.4, 3, 3).map(([y, k]) => ['Y', u - 0.3, u + 3.2, y + 0.05, y + 2.98, 0.04, WINDOW, 0, 2, k])));
for (const [y, k] of ups(4.4, 3, 3)) {
  lattice.boxes.push(['Y', 0.05, 16.45, y - 0.2, y + 0.02, 0, 1.3, 0xd6d6d1]);
  if (k === 1) lattice.boxes.push(['Y', 0.05, 16.45, y + 0.02, y + 1, 1.18, 1.3, 0xd6d6d1], ['Y', 4.2, 4.9, y + 1.8, y + 2.35, 0.05, 0.4, 0xd8d8d3], ['Y', 8, 8.7, y + 1.8, y + 2.35, 0.05, 0.4, 0xd8d8d3]), lattice.boards.push(...[0, 1, 2, 3].map((n) => ['Y', 0.07 + 4.09 * n, 4.14 + 4.09 * n, y + 0.03, y + 0.99, 1.32, 'lattice']));
  else lattice.rails.push(['Y', 0.05, 16.45, y + 0.02, 1, 1.26, 'bars', 0xa9a8a2]), lattice.boxes.push(...[0.05, 4.1, 8.2, 12.3, 16.25].map((u) => ['Y', u, u + 0.2, y + 0.02, y + 2.8, 1.05, 1.25, 0xd6d6d1]));
}

const cleaner = plate(330, 90, '#2f9a55', [['ΣΤΕΓΝΟΚΑΘΑΡΙΣΤΗΡΙΟ', 0.33, 'plain', 28, '#eef6ee']]);
const cream = (g, w, h) => { ground(g, w, h, '#ded5b8'), (g.strokeStyle = '#8f8258'), (g.lineWidth = 3), g.strokeRect(7, 7, w - 14, h - 14), scrawl(g, w * 0.2, h * 0.32, w * 0.6, h * 0.32, '#4a3f2c', 17, 4); };
const slats = (g, w, h) => { ground(g, w, h, '#5e3a2c'); (g.fillStyle = '#432619'); for (let y = 2; y < h; y += 6) g.fillRect(0, y, w, 2); (g.fillStyle = '#8b8377'); for (let k = 0; k <= 3; k++) g.fillRect((w * k) / 3 - 3, 0, 6, h); };
const dry = {
  name: 'proklou-archyta cleaner', at: AT, seed: 1841, levels: 6, gf: 5, fh: 3, back: 0, first: 1, sun: true, paint: 0xc9c4b8, slab: [0.26, 0xd5d0c4],
  ring: [[14.7, 14.1, 2], [14.2, 21.1, 2], [11.5, 20.7, 2], [10.7, 27.8, 0], [1.3, 26.6, 1], [3.4, 12.8, 0]],
  frames: { C: { wall: 4 } },
  flats: { rail: 'bars', iron: 0x8c8a84, cloth: 0xb9a78c },
  storeys: { 4: [[0.4, 'blind'], [13.5, 'flats'], [13.95, 'blind']] },
  plain: [['C', 0, null, -0.8, 5, 0, 0x9b9184, 0.3]],
  panes: [['C', 1.2, 4, 0.2, 2.7, 0.05, SHOP, SMALL], ['C', 4.3, 8.2, 0.2, 2.7, 0.05, BIG, SMALL, 2], ['C', 8.9, 10.5, 0, 2.7, 0.05, DOOR]],
  boxes: [['C', 1, 8.4, 2.75, 3, 0, 0.5, 0xcfc8b6], ['C', 8.45, 8.8, -0.8, 5, 0, 0.12, 0xb3aa9b], ['C', 10.6, 10.9, -0.8, 5, 0, 0.12, 0xb3aa9b], ['C', 0, 0.9, -0.8, 5, 0, 0.1, 0xc4beb1]],
  boards: [['C', 1, 8.4, 3.1, 4.7, 0.05, 'slats'], ['C', 4.3, 7, 3.25, 4.25, 0.12, 'cream'], ['C', 8.85, 10.55, 2.95, 4.75, 0.05, 'block'], ['C', 10.95, 13.8, 0, 3.2, 0.06, 'roller'], ['C', 10.75, 13.9, 3.4, 4.26, 0.2, 'cleaner', 0.15]],
  pictures: { slats: [300, 66, slats], cream: [240, 89, cream], block: [120, 127, holes(8, 8)], roller: [160, 180, roller('#8b8d8c', '#5e605f')], cleaner },
  glows: [['C', 5.4, 1.2, 2.8, 2.4, 1.8, 1]],
  street: [['orange', 'C', 3.2, 1.6, 1], ['orange', 'C', 11.4, 1.6, 0.7], ['bollard', 'C', 5.6, 2], ['bollard', 'C', 8, 2]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '21_30': { 1260: host, 1844: van }, '21_31': { 1063: shop, 1842: lattice, 1841: dry } };
