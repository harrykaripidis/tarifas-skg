// Ακαδημίας with Χαριλάου Τρικούπη. Measured on Mapillary 511125287309729, 1016144012638274, 385961576552918, 156492116833349, 661745548262780, 546851526968397, 524417262685600, 770827890471217 and 681114859806170 (April 2022),
// 1659557084392003 (March 2022), and on 149480154153998, 227858819481295, 124366396775823 and 1119234818839319 (November 2021) for what cars hid later.
// The camera positions of these photos are off by about two metres along Ακαδημίας: lengths follow the map, and only the order and the widths of things follow the photos.
import { BIG, CLOTHES, DOOR, OFFICE, PHARMACY, SHOP, SMALL, ground, plate, says } from './draw.js';

const AT = [-138, -822];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const upTo = (n) => Array.from({ length: n }, (_, k) => k);
const slats = (g, x, y, w, h, col, dark, step = 7) => { (g.fillStyle = col), g.fillRect(x, y, w, h), (g.fillStyle = dark); for (let q = y + 3; q < y + h; q += step) g.fillRect(x, q, w, 2); };
/** Paint from a can, that says nothing. */
const scrawl = (g, x, y, w, h, col, seed, thick = 4) => { const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = thick), (g.lineJoin = 'round'), g.beginPath(), g.moveTo(x, y + h * r()); for (let k = 1; k < 13; k++) g.quadraticCurveTo(x + (w * (k - r())) / 12, y + h * r(), x + (w * k) / 12, y + h * r()); g.stroke(); };
const shutter = (col, dark, marks = []) => (g, w, h) => { slats(g, 0, 0, w, h, col, dark); for (const [x, y, a, b, c, s] of marks) scrawl(g, w * x, h * y, w * a, h * b, c, s); };
const cross = (g, w, h) => { ground(g, w, h, '#10201a'), (g.fillStyle = '#35d07f'), g.fillRect(w * 0.36, h * 0.08, w * 0.28, h * 0.84), g.fillRect(w * 0.08, h * 0.36, w * 0.84, h * 0.28), (g.fillStyle = '#10201a'), g.fillRect(w * 0.44, h * 0.17, w * 0.12, h * 0.66), g.fillRect(w * 0.17, h * 0.44, w * 0.66, h * 0.12); };

const PALE = 0xacafaa, SLATE = 0x3e3f45, INK = 0x303136;
const F = 2.92, up = (k) => 5.4 + F * (k - 1);
const curve = (r, y0, y1, col, layer = null, n, room, k) => ['N', 0, -2.8, 2.8 + r, y0, y1, col, -90, 0, layer, n, room, k];
const gate = (g, w, h) => {
  ground(g, w, h, '#a9a69e'), (g.fillStyle = '#141416'), g.fillRect(w * 0.1, h * 0.06, w * 0.8, h * 0.94), (g.fillStyle = '#8b8c8a');
  for (let k = 0; k <= 16; k++) g.fillRect(w * (0.12 + 0.0465 * k), h * 0.08, 3, h * 0.92);
  g.fillRect(w * 0.1, h * 0.5, w * 0.8, 7), g.fillRect(w * 0.1, h * 0.74, w * 0.8, 5), g.fillRect(w * 0.485, h * 0.5, 9, h * 0.5);
};
const round = {
  name: 'akadimias-trikoupi round', at: AT, seed: 29918, levels: 8, gf: 5.4, fh: F, back: 0, first: 1, paint: PALE, slab: [0.2, 0xb0afa8],
  ring: [[-21.8, -15.7, 1], [-12.46, -1.73, 1], [-13.24, 2.14, 1], [-28.9, 12.5, 0], [-37.8, -0.7, 2], [-31.4, -5, 2], [-33.4, -8, 0]],
  frames: { N: { wall: 0 }, S: { wall: 2 } },
  storeys: { 0: [[16.8, 'blind']], 1: [[4, 'blind']], 2: [[18.78, 'blind']] },
  plain: [['N', 0, null, -0.8, 5.4, 0, SLATE], ['S', 0, null, -0.8, 5.4, 0, SLATE]],
  rounds: [
    curve(0, -0.8, 5.4, SLATE), curve(0, 5.4, 25.84, PALE), curve(0.04, 0.35, 2.5, 0, BIG, 3, CLOTHES, 0), curve(0.05, 2.7, 3.25, 0x4b4b50), curve(0.04, 3.35, 5, 0, BIG, 3, OFFICE, 0),
    curve(0.3, 5.12, 5.5, INK), curve(0.05, 5.6, 7.95, 0, BIG, 4, OFFICE, 1), curve(0.3, 8, 8.32, INK), curve(0.9, 2.35, 2.5, 0x26272c), curve(0.6, 25.6, 25.9, 0xc9c8c0),
    ...upTo(6).map((k) => curve(0.04, up(k + 2) + 0.95, up(k + 2) + 2.35, 0, BIG, 5, OFFICE, k + 2)), ...upTo(6).map((k) => curve(0.1, up(k + 2) + 0.82, up(k + 2) + 0.94, 0xcfcec6)),
  ],
  panes: [
    ['N', 0.1, 4.3, 0.35, 2.5, 0.04, BIG, CLOTHES, 2, 0], ['N', 0.1, 2, 3.35, 5, 0.04, BIG, OFFICE, 1, 0], ['N', 2.5, 5.2, 3.35, 5, 0.04, BIG, OFFICE, 1, 0], ['N', 5.95, 8.4, 0.1, 2.2, 0.04, SHOP, SMALL, 1, 0], ['N', 6.2, 8.3, 4.1, 5.05, 0.04, BIG, OFFICE, 1, 0],
    ['N', 0, 16, 5.6, 7.95, 0.05, BIG, OFFICE, 11, 1], ['S', 0, 18.78, 5.6, 7.95, 0.05, BIG, OFFICE, 13, 1],
    ['S', 0.4, 4.2, 0.2, 2.5, 0.04, SHOP, CLOTHES, 2, 0], ['S', 4.9, 8.3, 0.2, 2.5, 0.04, SHOP, SMALL, 1, 0], ['S', 8.8, 11, 0.2, 2.5, 0.04, SHOP, SMALL, 1, 0], ['S', 11.9, 14.6, 0.2, 2.5, 0.04, SHOP, CLOTHES, 2, 0], ['S', 15.3, 18.7, 0.35, 2.5, 0.04, BIG, CLOTHES, 2, 0],
    ['S', 0.4, 4.4, 3.4, 5, 0.04, BIG, OFFICE, 2, 0], ['S', 5, 10.8, 3.4, 5, 0.04, BIG, OFFICE, 3, 0], ['S', 11.6, 14.8, 3.9, 5, 0.04, BIG, OFFICE, 2, 0], ['S', 15.6, 18.7, 3.35, 5, 0.04, BIG, OFFICE, 2, 0],
    ...upTo(6).flatMap((k) => { const y = up(k + 2); return [['N', 0.35, 2.3, y + 0.95, y + 2.35, 0.04, BIG, OFFICE, 2, k + 2], ['N', 3.2, 10.9, y + 0.75, y + 2.5, 0.04, BIG, OFFICE, 7, k + 2], ['N', 11.8, 14.2, y + 0.95, y + 2.35, 0.04, BIG, OFFICE, 2, k + 2], ['S', 0.3, 14.4, y + 0.75, y + 2.5, 0.04, BIG, OFFICE, 11, k + 2], ['S', 15.3, 16.5, y + 0.95, y + 2.35, 0.04, BIG, OFFICE, 1, k + 2]]; }),
  ],
  boxes: [
    ['N', 0, 16.8, 5.12, 5.5, 0, 0.3, INK], ['S', 0, 18.78, 5.12, 5.5, 0, 0.3, INK], ['N', 0, 16.1, 8, 8.32, 0, 0.3, INK], ['S', 0, 18.78, 8, 8.32, 0, 0.3, INK], ['N', 0, 16.8, 25.6, 25.9, 0, 0.6, 0xc9c8c0], ['S', 0, 18.78, 25.6, 25.9, 0, 0.6, 0xc9c8c0],
    ['N', 0, 5.7, 2.7, 3.25, 0, 0.06, 0x4b4b50], ['S', 15, 18.78, 2.7, 3.25, 0, 0.06, 0x4b4b50], ['S', 11.2, 14.9, 2.75, 3.5, 0, 0.3, 0x8a7f73],
    ...upTo(8).map((k) => ['N', 3.1 + 1.1 * k, 3.2 + 1.1 * k, 8.4, 25.6, 0, 0.38, 0xcccbc4]), ...upTo(7).map((k) => ['N', 3.1, 10.9, up(k + 2) + 0.05, up(k + 2) + 0.22, 0, 0.4, 0xcccbc4]),
    ...upTo(12).map((k) => ['S', 0.2 + 1.29 * k, 0.3 + 1.29 * k, 8.4, 25.6, 0, 0.38, 0xcccbc4]), ...upTo(7).map((k) => ['S', 0.2, 14.5, up(k + 2) + 0.05, up(k + 2) + 0.22, 0, 0.4, 0xcccbc4]),
    ...[[6.1, 3.35], [7.1, 3.35], [0.5, 11.9], [1.3, 14.8], [12.1, 14.8], [13.2, 11.9], [12, 17.7], [13.3, 20.6], [5.6, 17.3], [8.9, 11.5]].map(([u, y]) => ['N', u, u + 0.75, y, y + 0.6, 0.02, 0.36, 0xd3d2cb]), ...[[1.6, 3.5], [6.2, 3.7], [7.4, 3.6], [11.8, 3.6], [13.2, 3.6]].map(([u, y]) => ['S', u, u + 0.8, y, y + 0.65, 0.06, 0.4, 0xc4c3bc]),
  ],
  cloths: [['N', 0, 4.6, 2.62, 1.3, 1, 0x26272c], ['N', 5.8, 8.6, 3.2, 0.5, 0.8, 0x9d978b], ['S', 0.2, 4.6, 3.3, 1.7, 1, 0x625d56], ['S', 4.9, 10.9, 2.75, 1.2, 0.6, 0x57524c], ['S', 14.9, 18.7, 2.7, 1.3, 1, 0x303036]],
  boards: [['N', 5.85, 8.55, 2.22, 2.88, 0.12, 'optician', 0.5], ['N', 8.9, 11.8, 0, 4.7, 0.05, 'gate'], ['N', 12.3, 15.8, 0, 2.6, 0.05, 'closed'], ['N', 12.2, 15.9, 2.75, 3.35, 0.2, 'mobiles', 0.5], ['N', 12.4, 15.7, 3.5, 4.95, 0.05, 'phones', 0.12]],
  pictures: {
    optician: plate(310, 76, '#2f9a3a', [['TSIOUNIS', 0.36, 'plain', 38, '#c0392b'], ['γυαλιά ηλίου · φακοί επαφής · ακουστικά βαρηκοΐας', 0.8, 'plain', 13, '#f0f4ea']]), gate: [232, 376, gate],
    closed: [315, 234, shutter('#6a6a6b', '#4e4e50', [[0.15, 0.4, 0.55, 0.35, '#5a4f9a', 5], [0.45, 0.2, 0.4, 0.3, '#a59a55', 9]])],
    mobiles: [400, 65, (g, w, h) => { ground(g, w, h, '#4b4c50'), says(g, 'Smart', w * 0.27, h * 0.52, w * 0.36, 'plain', 42, '#d8322c'), says(g, 'Mobiles.gr', w * 0.68, h * 0.52, w * 0.46, 'plain', 42, '#2f7fd0'); }],
    phones: [264, 116, (g, w, h) => { ground(g, w, h, '#b9c4c4'); for (const [x, c] of [[0.6, '#2f6fae'], [0.72, '#4d8fc4']]) g.save(), g.translate(w * x, h * 0.5), g.rotate(0.35), (g.fillStyle = c), g.fillRect(-13, -42, 26, 84), g.restore(); (g.fillStyle = '#b5322c'), g.fillRect(0, 0, w, 6); }],
  },
  street: [['clear', 'N', 12, 4.4, 2, 'tree'], ['plane', 'N', 12, 4.4, 0.9]],
  glows: [['N', 1.6, 1.2, 3, 2.6, 1.6, 1.1], ['S', 16.8, 1.2, 3, 2.6, 1.6, 1.1]],
};

const CEMENT = 0xa09b90, POST = 0x85827a, SOOT = 0x141312;
const H = 2.95, lift = (k) => 5.3 + H * (k - 1);
const bays = (f, from, to, n) => upTo(8).map((k) => [f, from, to, k ? lift(k) + 1 : 3.95, k ? lift(k) + 2.45 : 5, 0.04, BIG, OFFICE, n * 2, k]);
const posts = (f, from, to, n) => upTo(n + 1).map((k) => { const u = from + ((to - from - 0.5) * k) / n; return [f, u, u + 0.5, -0.8, 3.4, -0.5, 0, POST]; });
const arcade = {
  name: 'akadimias-trikoupi arcade', at: AT, seed: 6573, levels: 8, gf: 5.3, fh: H, back: 0, first: 1, paint: CEMENT, slab: [0.2, 0x8d897f], worn: 0.45,
  ring: [[13.7, -4.3, 1], [35.1, -18, 2], [42.7, -6.3, 2], [30.5, 1.5, 2], [31.9, 3.8, 0], [18.6, 12.3, 1], [11.1, 0.7, 1], [15.2, -1.9, 1]],
  frames: { T: { wall: 0 }, C: { wall: 5 }, E: { wall: 6 }, R: { wall: 7 }, A: { wall: 0, from: [0, -3.4], to: [23, -3.4] }, B: { wall: 0, from: [23, -3.4], to: [23, -6.2] }, D: { wall: 0, from: [23, -6.2], to: [26.9, -6.2] }, G: { wall: 0, from: [26.9, -6.2], to: [26.9, -16.6] }, far: { wall: 0, from: [26.9, -16.6], to: [30.27, -16.6] }, end: { wall: 0, from: [0, 0], to: [0, -3.4] } },
  storeys: { 0: [[25.4, 'blind']], 5: [[13.8, 'blind']], 6: [[4.85, 'blind']], 7: [[2.8, 'blind']] },
  plain: [['T', 0, null, 3.4, 5.3, 0, 0x8d897f], ['C', 0, null, 3.4, 5.3, 0, 0xa8a296], ['E', 0, null, 3.4, 5.3, 0, 0x9a968b], ['R', 0, null, 3.4, 5.3, 0, 0x8d897f], ...['A', 'B', 'D', 'G', 'far', 'end'].map((f) => [f, 0, null, -0.8, 3.5, 0, SOOT])],
  panes: [
    ...bays('T', 0.6, 5.2, 2), ...bays('T', 5.9, 15.6, 4), ...bays('T', 16.3, 20.6, 2), ...bays('T', 21.5, 24.8, 1), ...bays('C', 0.5, 13.4, 5), ...bays('E', 1.4, 3.6, 1),
    ['A', 3.6, 5.8, 0.1, 2.6, 0.05, SHOP, SMALL], ['A', 9.6, 11.6, 0, 2.6, 0.05, DOOR], ['A', 12.4, 14.8, 0.1, 2.6, 0.05, SHOP, SMALL], ['A', 18.4, 22.4, 0.1, 2.7, 0.05, BIG, PHARMACY, 2], ['G', 6.4, 9.4, 0.1, 2.6, 0.05, SHOP, SMALL],
  ],
  boxes: [
    ...posts('T', 0, 25.4, 8), ...posts('C', 0, 13.8, 5), ['E', 0.1, 0.5, -0.8, 3.4, -0.5, 0, POST],
    ...upTo(8).flatMap((k) => { const y = lift(k + 1); return [['T', 0, 25.4, y - 0.12, y + 0.08, 0, 0.12, 0xb3aea2], ['C', 0, 13.8, y - 0.12, y + 0.08, 0, 0.12, 0xc2bbad]]; }),
    ...upTo(5).flatMap((k) => upTo(7).map((s) => ['C', 1.75 + 2.58 * k, 2.55 + 2.58 * k, lift(s + 1) + 1, lift(s + 1) + 2.45, 0, 0.08, 0xd8d5ca])), ...upTo(4).flatMap((k) => upTo(7).map((s) => ['T', 7 + 2.42 * k, 7.75 + 2.42 * k, lift(s + 1) + 1, lift(s + 1) + 2.45, 0, 0.08, 0xc9c6bb])),
    ['T', -0.2, 25.6, 25.9, 26.2, 0, 1.1, 0x8a867c], ['C', 0, 13.8, 25.91, 26.19, 0, 1.1, 0x9b968a], ['E', 0, 4.85, 25.92, 26.18, 0, 0.7, 0x8a867c],
    ...[[6, 8.9], [11, 11.9], [13.4, 17.8], [17, 8.9], [18.6, 14.8], [22, 6], [8.6, 20.7], [3, 11.9], [19.5, 3.5], [14.6, 3.5]].map(([u, y]) => ['T', u, u + 0.75, y + 0.1, y + 0.65, 0.05, 0.42, 0xcfcdc5]), ...[[0.8, 6], [3.4, 9], [6, 6], [8.6, 12], [6, 15], [11, 9], [3.4, 17.9], [11, 6]].map(([u, y]) => ['C', u, u + 0.75, y + 0.1, y + 0.65, 0.05, 0.42, 0xd6d4cb]), ['E', 0.5, 1.2, 3.5, 4.05, 0.05, 0.4, 0xcfcdc5],
    // Between this house and the next one in Χαριλάου Τρικούπη there is only a low wall with a garage door.
    ['T', -4.5, 0, -0.8, 4, -6, 0, 0xa3947f],
  ],
  floors: [[[0, 0], [25.4, 0], [25.4, -3.5], [0, -3.5]], [[22.9, -3.5], [25.4, -3.5], [25.4, -6.3], [22.9, -6.3]], [[25.4, -2.8], [30.27, -2.8], [30.27, -16.6], [25.4, -16.6]]].map((ring) => ['T', ring, 3.42, false, 0x7d786e]),
  cloths: [['T', 0.6, 2.9, 3.2, 0.9, 0.6, 0xa8453c], ['T', 3.3, 5.8, 3.2, 0.9, 0.6, 0xa8453c]],
  boards: [
    ['T', 6.6, 9, 3.45, 4.35, 0.12, 'copies', 0.25], ['T', 20.6, 23.6, 5.45, 6.1, 0.16, 'eaas'], ['T', 24.45, 25.35, 3.35, 4.25, 0.2, 'cross', 0.9], ['C', 0.05, 0.75, 3.3, 4, 0.2, 'cross', 0.9], ['E', 2, 4.8, 3.42, 3.92, 0.14, 'estate', 0.1],
    ['T', -4, -1.2, 0, 2.9, 0.05, 'garage'], ['A', 0.6, 3.2, 0, 2.7, 0.05, 'tagged'], ['A', 6.4, 9, 0, 2.7, 0.05, 'tagged'], ['A', 15.4, 18, 0, 2.7, 0.05, 'tagged'], ['D', 0.5, 3.4, 0, 2.7, 0.05, 'tagged'], ['G', 1, 5.6, 0, 2.7, 0.05, 'tagged'],
  ],
  pictures: {
    copies: plate(264, 99, '#17181a', [['ΦΩΤΟΤΥΠΙΚΟ', 0.32, 'plain', 36, '#e9e9e4'], ['ΚΕΝΤΡΟ', 0.72, 'plain', 36, '#e9e9e4']]), eaas: plate(240, 52, '#5b5953', [['ΕΑΑΣ', 0.54, 'plain', 50, '#e8e6de']]), cross: [90, 90, cross], estate: plate(330, 59, '#dcd9d0', [['ΚΤΗΜΑΤΟΜΕΣΙΤΙΚΟ', 0.54, 'plain', 34, '#b0302a']]),
    garage: [200, 200, shutter('#4a4844', '#37352f')], tagged: [270, 210, shutter('#2f2d2b', '#1f1e1c', [[0.08, 0.3, 0.8, 0.4, '#77746d', 21], [0.2, 0.5, 0.6, 0.35, '#2b2a2c', 8]])],
  },
  street: [['clear', 'C', 1.4, 12.9, 1.5, 'tree'], ['clear', 'C', 10.9, 12.9, 1.5, 'tree']],
  glows: [['A', 20.4, 1.2, 3.4, 2.4, 1.9, 1.4]],
};

const STONE = 0xb9b5ab, NAVY = 0x161d3c, PIER = 0x9c968b;
const posters = (g, w, h) => {
  ground(g, w, h, '#1a2138'); for (let k = 0; k < 13; k++) { const x = w * (0.005 + 0.0765 * k); (g.fillStyle = k === 1 || k === 2 ? '#a02a2a' : '#a8a299'), g.fillRect(x, 3, w * 0.073, h - 6), (g.fillStyle = 'rgba(40,36,40,.55)'); for (let q = 0; q < 4; q++) g.fillRect(x + 5, h * (0.16 + 0.2 * q), w * 0.073 - 10, 4); }
};
const steps = [7, 6, 6, 5, 4];
const glass = {
  name: 'akadimias-trikoupi glass', at: AT, seed: 27894, levels: 7, gf: 4.4, fh: 3.3, back: 0, first: 1, paint: STONE, slab: [0.2, 0xb0aca2],
  ring: [[29.7, -45.3, 2], [31.4, -42.5, 2], [33.2, -43.6, 2], [34.6, -41.2, 2], [40.1, -44.4, 0], [45.9, -34.7, 1], [22.5, -20.1, 1], [20.5, -23.3, 1], [3.6, -13, 1], [-3.7, -24.9, 0]],
  frames: { Q: { wall: 5 }, V: { wall: 6 }, G: { wall: 7 }, W: { wall: 8 }, A: { wall: 8, from: [0, -4.4], to: [13.95, -4.4] } },
  storeys: { 5: [[27.59, 'blind']], 6: [[3.76, 'blind']], 7: [[19.8, 'blind']], 8: [[13.95, 'blind']] },
  plain: [['G', 4.4, null, -0.8, 4.4, 0, 0x8f8c86], ['A', 0, null, -0.8, 4.4, 0, 0x77726a], ['V', 0, null, -0.8, 4.4, 0, 0xc6c3ba], ['Q', 0, null, -0.8, 4.4, 0, 0xc6c3ba]],
  panes: [
    ['A', 1.6, 4, 0, 2.9, 0.05, DOOR], ['A', 9.8, 12.4, 0, 2.9, 0.05, BIG, OFFICE], ['G', 15.4, 17.6, 0.3, 3.8, 0.05, BIG, OFFICE], ['G', 4.45, 6.72, 0.3, 3.9, 0.05, BIG, OFFICE, 1], ['G', 7.78, 14.15, 0.3, 3.9, 0.05, BIG, OFFICE, 4],
    ...upTo(11).map((q) => ['G', 0, 19.8, 4.42 + 1.8 * q, 6.18 + 1.8 * q, 0.04, BIG, OFFICE, 11, 1 + Math.floor((1.8 * q) / 3.3)]),
    ...[5.9, 7.7, 12.5, 14.3, 19.1, 20.9].map((y, k) => ['W', 1.2, 12.8, y, y + 1.15, 0.05, BIG, OFFICE, 7, 1 + (k >> 1) * 2]), ...upTo(6).flatMap((k) => [['V', 0.3, 3.5, 5.2 + 3.3 * k, 7.2 + 3.3 * k, 0.04, BIG, OFFICE, 3, k + 1], ['Q', 0.6, 27, 5.2 + 3.3 * k, 7.3 + 3.3 * k, 0.04, BIG, OFFICE, 14, k + 1]]),
    ['Q', 1, 26.6, 0.3, 3.6, 0.04, BIG, OFFICE, 8],
  ],
  boxes: [
    ...[0, 4.15, 8.35, 12.55].map((u) => ['W', u, u + 1.4, -0.8, 4.4, -1.4, 0, PIER]), ['W', 0, 13.95, 4.1, 4.45, -0.3, 0.03, 0xa9a59b], ['G', 1.4, 19.8, 4.1, 4.4, -0.2, 0.15, NAVY],
    ['G', 6.75, 7.75, -0.8, 4.1, 0, 0.1, 0x8a8c90], ['G', 14.2, 15.3, -0.8, 4.1, 0, 0.1, 0xb9bbbd], ['G', 15.95, 16.15, 4.4, 24.2, 0, 0.3, 0x222d55],
    ...upTo(6).map((k) => ['G', 1.8 * k, 1.8 * k + 0.16, 4.4, 4.4 + 1.8 * steps[Math.max(0, k - 1)], 0, 0.28, NAVY]), ...upTo(8).map((r) => ['G', 0, 1.8 * steps.filter((s) => s >= r).length + 0.16, 4.4 + 1.8 * r - 0.08, 4.4 + 1.8 * r + 0.08, 0, 0.27, NAVY]),
    ...upTo(5).map((k) => ['W', 0, 13.95, 7.65 + 3.3 * k, 7.69 + 3.3 * k, 0, 0.02, 0x8f8b82]),
  ],
  floors: [['W', [[0, 0], [13.95, 0], [13.95, -4.45], [0, -4.45]], 4.12, false, 0x99958b]],
  rails: [['G', -1.6, 0.6, 0, 0.8, 3.6, 'bars', 0x2c2d2f]],
  boards: [['G', 7.85, 14.1, 1.25, 2.05, 0.09, 'posters'], ['G', 4.6, 6.6, 1.25, 1.7, 0.09, 'posters']],
  pictures: { posters: [620, 80, posters] },
  street: [['plane', 'W', 8.8, 5.2, 0.9], ['orange', 'G', 17, 1.9, 1.3]],
};

const CREAM = 0xcdbf9f, MARBLE = 0xbdb39c, WINE = 0x7c2230;
const V = 3.3, row = (k) => 4.6 + V * (k - 1);
const bend = (r, y0, y1, col, layer = null, n, room, k) => ['L', 0, -3, 3 + r, y0, y1, col, -90, 0, layer, n, room, k];
const cream = {
  name: 'akadimias-trikoupi cream', at: AT, seed: 18035, levels: 6, gf: 4.6, fh: V, back: 0, first: 1, paint: CREAM, slab: [0.2, 0xc2b594], worn: 0.3,
  ring: [[-6, 14.24, 1], [6.6, 34.3, 2], [-3.24, 40.45, 2], [-17.44, 17.84, 1], [-10.14, 13.29, 1]],
  frames: { K: { wall: 0 }, L: { wall: 3 } },
  storeys: { 0: [[23.7, 'blind']], 3: [[8.6, 'blind']], 4: [[4.25, 'blind']] },
  plain: [['K', 0, null, -0.8, 4.6, 0, MARBLE], ['L', 0, null, -0.8, 4.6, 0, MARBLE]],
  rounds: [bend(0, 3.4, 21.1, CREAM), bend(-0.7, -0.8, 3.5, 0x4a4742), bend(0.1, -0.8, 0.2, 0xa79d88), ...[-75, -50, -25].map((a) => { const t = (a * Math.PI) / 180; return ['L', 2.8 * Math.sin(t), -3 + 2.8 * Math.cos(t), 0.17, 0.2, 3.4, 0xd6cbb0]; }), ...upTo(5).map((k) => bend(0.04, row(k + 1) + 0.95, row(k + 1) + 2.65, 0, BIG, 4, OFFICE, k + 1)), bend(0.35, 20.9, 21.15, 0xc2b594), bend(1, 3.35, 3.5, WINE)],
  panes: [
    ...upTo(4).flatMap((k) => { const y = row(k + 1); return [[1.6, 6.5], [7.2, 12.2], [12.9, 17.9], [18.6, 23.4]].map(([a, z]) => ['K', a, z, y + 0.95, y + 2.6, 0.04, BIG, OFFICE, 4, k + 1]); }),
    ...[[1.6, 6.5], [7.2, 12.2], [12.9, 17.9], [18.6, 23.4]].map(([a, z]) => ['K', a, z, row(5) + 0.9, row(5) + 3, 0.04, BIG, OFFICE, 3, 5]),
    ...upTo(5).map((k) => ['L', 0.2, 8.3, row(k + 1) + 0.95, row(k + 1) + 2.6, 0.04, BIG, OFFICE, 5, k + 1]), ...upTo(3).map((k) => ['L', 8.9, 15.1, row(k + 1) + 0.95, row(k + 1) + 2.6, 0.04, BIG, OFFICE, 4, k + 1]),
    ['K', 14, 17.6, 0, 3.4, 0.05, DOOR], ['K', 19.4, 23, 0.1, 2.7, 0.05, SHOP, SMALL], ['K', 1.2, 23.2, 21.6, 23.2, -1.46, BIG, OFFICE, 16, 6],
  ],
  boxes: [
    // The upper two storeys end here in Χαριλάου Τρικούπη: the wing beside them is lower.
    ['L', 8.6, 15.5, -0.8, 14.9, -23, 0, CREAM], ['L', 8.6, 15.5, -0.8, 4.6, 0, 0.02, MARBLE], ['L', 8.6, 15.5, 14.7, 15, 0, 0.12, 0xc2b594],
    // On top a storey that stands back, under a roof that comes forward again.
    ['K', 0, 23.4, 21.1, 23.7, -9, -1.5, 0xc4b797], ['K', -0.1, 24, 23.7, 24, -9.5, 0.5, 0xd2c6a8],
    ...[1, 6.7, 12.4, 18.1, 23.45].map((u) => ['K', u, u + 0.3, 4.9, 21.1, 0, 0.14, 0xd6caab]), ...upTo(5).map((k) => ['K', 0, 23.7, row(k + 1) + 0.75, row(k + 1) + 0.92, 0, 0.18, 0xc2b594]), ...upTo(5).map((k) => ['L', 0, k < 3 ? 15.5 : 8.6, row(k + 1) + 0.75, row(k + 1) + 0.92, 0, 0.18, 0xc2b594]), ['K', 0, 23.7, 20.9, 21.15, 0, 0.35, 0xc2b594], ['L', 0, 8.6, 20.9, 21.15, 0, 0.35, 0xc2b594],
    // The kiosk under its blue canopy: those of the game are all white.
    ['K', 18.4, 20.6, -0.3, 2.3, 3.1, 4.7, 0x4f4337], ['K', 17.8, 21.2, 2.3, 2.6, 2.3, 5.5, 0x26459f], ['K', 18.2, 20.8, 2.6, 2.9, 2.7, 5.1, 0x26459f], ['K', 18.7, 20.3, 2.9, 3.2, 3.1, 4.7, 0x26459f], ['K', 17.79, 21.21, 2.2, 2.32, 2.29, 5.51, 0xd9dad8],
    ['K', 0, 23.7, 4.35, 4.6, 0, 0.45, 0xa79d88], ['L', 1.6, 12.4, 4, 4.12, 0, 1, 0x5a534b], ['K', 13, 13.6, -0.8, 4.35, 0, 0.25, 0xcabfa8], ['K', 18, 18.6, -0.8, 4.35, 0, 0.25, 0xcabfa8], ['K', 13.6, 18, 3.6, 4.35, 0, 0.2, 0xb9a988],
    ['K', 18.9, 19.7, 3.7, 4.3, 0, 0.35, 0xcfcdc5], ['K', 21.3, 22.1, 3.7, 4.3, 0, 0.35, 0xcfcdc5], ['K', 22.2, 23, 3.7, 4.3, 0, 0.35, 0xcfcdc5],
  ],
  cloths: [['K', 20.4, 23.7, 3.5, 1.3, 0.5, WINE], ['L', 0, 3, 3.5, 1.2, 0.5, WINE], ['K', 18.9, 20.3, 3.3, 0.7, 0.6, WINE]],
  boards: [
    ['K', 1.7, 6.3, 0, 2.8, 0.05, 'painted'], ['K', 2.8, 5.4, 2.95, 4.1, 0.3, 'bakery', 0.15], ['K', 7.1, 8.2, 0, 3.2, 0.05, 'yellow'], ['K', 8.8, 12.4, 0, 2.8, 0.05, 'mesh'], ['K', 8.7, 12.6, 3, 4.1, 0.25, 'parex', 0.3],
    ['K', 18.5, 20.5, 0.1, 2.1, 4.73, 'stall', 0.15],
    ['L', 0.3, 2.8, 0, 2.5, 0.05, 'green'], ['L', 3.9, 7.8, 0.2, 3.4, 0.05, 'moved'], ['L', 8.9, 11.6, 0.2, 3.4, 0.05, 'moved'], ['L', 12.4, 14.3, 0, 2.6, 0.05, 'mesh'], ['L', 12.4, 15, 2.8, 3.8, 0.05, 'dark'],
  ],
  pictures: {
    painted: [414, 252, shutter('#7c7a70', '#57554e', [[0.03, 0.1, 0.45, 0.6, '#22242a', 3], [0.4, 0.3, 0.55, 0.6, '#1f2126', 11], [0.2, 0.55, 0.6, 0.35, '#8a2f33', 19]])],
    bakery: [260, 115, (g, w, h) => { ground(g, w, h, '#7f94a6'), (g.fillStyle = '#c4622b'), g.beginPath(), g.ellipse(w / 2, h * 0.5, w * 0.4, h * 0.4, 0, 0, 7), g.fill(), says(g, 'ΑΚΑΔΗΜΙΑΣ', w / 2, h * 0.42, w * 0.66, 'plain', 30, '#f6e7c4'), scrawl(g, w * 0.3, h * 0.56, w * 0.4, h * 0.16, '#f6e7c4', 6, 3); }],
    stall: [200, 200, (g, w, h) => { ground(g, w, h, '#2a2420'); const q = dice(41); for (let a = 0; a < 6; a++) for (let b = 0; b < 5; b++) (g.fillStyle = ['#b8322e', '#d9b13a', '#e4e0d6', '#2d57a8', '#4b8a55'][Math.floor(q() * 5)]), g.fillRect(6 + a * 32, 8 + b * 26, 27, 21); (g.fillStyle = '#1f55b5'), g.fillRect(6, 142, 70, 54), (g.fillStyle = '#b8283a'), g.fillRect(126, 142, 68, 54); }],
    yellow: [110, 200, shutter('#c2ab6c', '#94804c', [[0.1, 0.55, 0.8, 0.3, '#a5303a', 14]])], mesh: [240, 187, shutter('#55565a', '#3a3b3f')], dark: plate(120, 46, '#2e2d2c', []),
    parex: [430, 121, (g, w, h) => { ground(g, w, h, '#a4a8ab'), (g.fillStyle = '#c9ccce'), g.fillRect(0, h * 0.35, w, h * 0.3), (g.fillStyle = '#1d3f94'), g.beginPath(), g.ellipse(w / 2, h / 2, w * 0.3, h * 0.46, 0, 0, 7), g.fill(), says(g, 'PAREX', w / 2, h * 0.53, w * 0.42, 'slab', 58, '#f2f4f8'); }],
    green: [250, 250, shutter('#6a6764', '#4a4846', [[0.1, 0.3, 0.8, 0.5, '#3fa882', 17], [0.15, 0.35, 0.7, 0.5, '#3fa882', 23]])],
    moved: [330, 270, (g, w, h) => { shutter('#6d6a66', '#4b4946', [[0.5, 0.4, 0.45, 0.3, '#3a5068', 27]])(g, w, h), (g.fillStyle = '#e6e2da'), g.fillRect(w * 0.18, h * 0.52, w * 0.32, h * 0.26), (g.fillStyle = '#cc5a2c'), g.fillRect(w * 0.18, h * 0.55, w * 0.32, h * 0.08), says(g, 'ΜΕΤΑΦΕΡΘΗΚΑΜΕ', w * 0.34, h * 0.592, w * 0.3, 'plain', 14, '#f6efe6'); }],
  },
  street: [...[5.5, 15, 24.5].map((u) => ['clear', 'K', u, 9, 1.8, 'tree']), ...[5.7, 10.6, 16.2, 22.6].map((u) => ['plane', 'K', u, 5.8, 0.9])],
  glows: [['K', 21.2, 1.2, 2.8, 2.6, 1.9, 1.3]],
};

const unit = (col) => [318, 96, (g, w, h) => { ground(g, w, h, '#35363a'), says(g, 'ελλη', w / 2, h * 0.5, w * 0.94, 'slab', 92, col, 900); }];
const cinema = {
  name: 'akadimias-trikoupi cinema', at: AT, seed: 6555, levels: 7, gf: 5.3, fh: 2.95, back: 0, first: 1, paint: 0xc9bca2, slab: [0.24, 0xd2c8b2], flats: { rail: 'wall', iron: 0xc4b797, cloth: false },
  ring: [[31.9, 3.8, 0], [40.1, 16.4, 0], [26.7, 24.9, 1], [18.6, 12.3, 0]],
  frames: { Y: { wall: 2 } },
  storeys: { 2: [[0.4, 'blind'], [11.4, 'flats'], [14.98, 'blind']] },
  plain: [['Y', 0, null, -0.8, 5.3, 0, 0x2c2a2a]],
  panes: [['Y', 2, 4.8, 0, 2.9, 0.05, BIG, SMALL, 2], ['Y', 5.2, 8.8, 0, 2.9, 0.05, DOOR, 0, 2], ['Y', 9.8, 12, 0.2, 2.9, 0.05, SHOP, SMALL], ['Y', 13, 14.7, 0.2, 2.9, 0.05, SHOP, SMALL], ...upTo(6).map((k) => ['Y', 12, 14.4, 6.2 + 2.95 * k, 7.7 + 2.95 * k, 0.04, BIG, OFFICE, 2, k + 1])],
  boxes: [['Y', 0, 14.95, 4.15, 5.25, 0, 2.2, 0x35363a], ['Y', 0, 14.95, 5.25, 5.4, 0, 2.3, 0xaaa496], ['Y', 9, 9.6, -0.8, 4.15, 0, 0.3, 0x8d8a84], ['Y', 12.2, 12.8, -0.8, 4.15, 0, 0.3, 0x8d8a84]],
  boards: [...upTo(5).map((k) => ['Y', 0.35 + 2.9 * k, 3 + 2.9 * k, 4.3, 5.1, 2.24, k === 1 ? 'red' : 'white', k === 1 ? 0.6 : 0.15]), ...[5.3, 6.5, 7.7].map((u) => ['Y', u, u + 0.9, 0.5, 1.9, 0.5, 'show', 0, 0.3])],
  pictures: { white: unit('#c9c9c6'), red: unit('#d5392e'), show: [90, 140, (g, w, h) => { ground(g, w, h, '#cfc8bb'), (g.fillStyle = '#6e6a66'), g.fillRect(12, 14, w - 24, h * 0.55), (g.fillStyle = '#a8503c'), g.fillRect(12, h * 0.74, w - 24, 8); }] },
  rails: [['Y', 5, 9, 0, 0.8, 4.9, 'bars', 0x232427], ['Y', 10.4, 14.4, 0, 0.8, 4.9, 'bars', 0x232427]],
  street: [['clear', 'Y', 6.6, 4.3, 1.8, 'tree'], ['clear', 'Y', 6.6, 12.9, 1.8, 'tree'], ['clear', 'Y', -2.9, 12.9, 1.8, 'tree'], ['plane', 'Y', 4, 4.2, 0.9], ['plane', 'Y', 12.3, 4.2, 0.9], ['kiosk', 'Y', 0.4, 3.2, 2.6]],
  glows: [['Y', 7, 1.4, 3.6, 2.6, 2, 1.3]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_23': { 29918: round, 6573: arcade, 27894: glass, 18035: cream, 6555: cinema } };
