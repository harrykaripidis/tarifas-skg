// The InterContinental hotel on Λεωφ. Συγγρού. Measured on Mapillary 595840208859648, 133218042799105, 214563344241910, 1454607015005023, 824833042027686 and 635898561235573 (all August 2022).
// The map gives one height to the whole plot, but sky is seen beside the tower towards the centre: there the ring is cut and only a low wing stands on the rest.
import { OFFICE, BIG, ground } from './draw.js';

const AT = [-1217, 1764];
const CREAM = 0xcfc5b5, PALE = 0xdad3c7, IRON = 0x5c605e, DECK = 0x54403a, LOW = 0xcdc6b9;
const GF = 5.3, FH = 2.85, TOP = GF + 9 * FH, FLOOR = 0.75;
const rows = [0, 1, 2, 3, 4, 5, 6, 7, 8];

/** Windows of the grid: one pane for a whole row, since the pillars cover the joints. */
const grid = (f, a, z, bays) => rows.map((k) => [f, a, z, GF + FH * k + 0.95, GF + FH * k + 2.55, 0.04, BIG, OFFICE, bays * 2, k + 1]);
const pillars = (f, a, z, bays, foot) => Array.from({ length: bays + 1 }, (_, k) => { const u = a + ((z - a) * k) / bays; return [f, Math.max(a, u - 0.4), Math.min(z, u + 0.4), foot, TOP + 0.3, 0, 0.4, PALE]; });
/** Railing with lying bars, which the kind 'bars' does not have. */
const railing = (f, a, z, o) => [
  ...[0.35, 0.68, 1.02].map((y) => [f, a, z, FLOOR + 0.12 + y, FLOOR + 0.17 + y, o, o + 0.05, IRON]),
  ...Array.from({ length: Math.round((z - a) / 2.6) + 1 }, (_, k, n = Math.round((z - a) / 2.6)) => { const u = a + 0.04 + ((z - a - 0.08) * k) / n; return [f, u - 0.04, u + 0.04, FLOOR + 0.1, FLOOR + 1.2, o - 0.02, o + 0.07, IRON]; }),
];

/** Long walls in parts of less than 20 m: whatever is on a wall has to be near a point of the ring. */
const parts = (n) => { const k = Math.ceil(n / 19); return Array.from({ length: k }, (_, i) => [i === k - 1 ? n : (n * (i + 1)) / k, 'blind']); };

function emblem(g, w, h) {
  ground(g, w, h, '#c7bead');
  const lens = (s, col) => { const x = w / 2, y = h / 2, a = w * 0.5 * s, b = h * 0.49 * s; g.beginPath(), g.moveTo(x, y - b), g.quadraticCurveTo(x + a * 1.75, y - b * 0.05, x, y + b), g.quadraticCurveTo(x - a * 1.75, y - b * 0.05, x, y - b), (g.fillStyle = col), g.fill(); };
  lens(1, '#8f897e'), lens(0.94, '#ddd7cb'), lens(0.8, '#a39d92');
  (g.fillStyle = '#e6e1d7'), g.fillRect(w * 0.44, h * 0.33, w * 0.12, h * 0.34), g.fillRect(w * 0.35, h * 0.33, w * 0.3, h * 0.045), g.fillRect(w * 0.35, h * 0.625, w * 0.3, h * 0.045);
}
/** The hotel stood empty: dark panes with yellowed blinds let down a little. */
function glass(g, w, h) {
  const f = g.createLinearGradient(0, 0, w * 0.3, h); f.addColorStop(0, '#5d6a68'), f.addColorStop(0.45, '#2c3632'), f.addColorStop(1, '#1b1f1e'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = '#7d7350'), g.fillRect(0, h * 0.03, w, h * 0.2), (g.fillStyle = 'rgba(70,58,30,.35)'); for (let x = 0; x < w; x += 14) g.fillRect(x, h * 0.03, 4, h * 0.2);
  (g.fillStyle = 'rgba(190,205,205,.13)'), g.beginPath(), g.moveTo(w * 0.1, h), g.lineTo(w * 0.4, h * 0.23), g.lineTo(w * 0.6, h * 0.23), g.lineTo(w * 0.3, h), g.fill();
  (g.fillStyle = '#3a3c39'), g.fillRect(0, 0, w, h * 0.03), g.fillRect(w / 2 - 3, 0, 6, h), g.fillRect(0, h * 0.97, w, h * 0.03), g.fillRect(0, 0, 5, h), g.fillRect(w - 5, 0, 5, h);
}
function doors(g, w, h) { ground(g, w, h, '#d8cf9c'); (g.fillStyle = '#a79f78'); g.fillRect(w / 2 - 2, 0, 4, h), g.fillRect(0, 0, w, 3), g.fillRect(0, 0, 3, h), g.fillRect(w - 3, 0, 3, h); (g.fillStyle = '#c2b98c'); g.fillRect(w * 0.16, h * 0.25, w * 0.18, h * 0.12), g.fillRect(w * 0.66, h * 0.25, w * 0.18, h * 0.12); }

const LS = 59.4, LW = 50.25, BLANK = 13;
const hotel = {
  name: 'syngrou-h7 hotel', at: AT, seed: 28596, levels: 10, gf: GF, fh: FH, back: 0, first: 99, paint: CREAM, slab: [0.2, PALE],
  ring: [[-14.9, 15.3, 1], [27, -26.9, 1], [44.8, -9.3, 1], [53.1, -16.4, 1], [87.6, 19.5, 1], [100.6, 19.5, 1], [104.6, 22.9, 1], [119.2, 23.2, 1], [95.4, 49, 1], [20.8, 50.6, 1]],
  frames: { S: { wall: 0 }, E: { wall: 1 }, F: { wall: 2 }, G: { wall: 3 }, H: { wall: 4 }, I: { wall: 5 }, J: { wall: 6 }, K: { wall: 7 }, R: { wall: 8 }, W: { wall: 9 } },
  storeys: Object.fromEntries([59.47, 25.03, 10.92, 49.79, 13, 5.25, 14.6, 35.1, 74.62, 50.21].map((n, k) => [k, parts(n)])),
  plain: ['S', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'R', 'W'].map((f) => [f, 0, null, -0.8, GF, 0, CREAM]),
  panes: [
    ...grid('S', 0.2, LS, 14), ...grid('W', BLANK, LW - 0.2, 10), ...grid('R', 0.2, 74.4, 18), ...grid('G', 0.2, 49.6, 12),
    ['W', BLANK, LW - 0.2, 4.35, 4.95, 0.04, BIG, OFFICE, 20, 1],
  ],
  boxes: [
    ['S', -26, -0.02, -0.8, GF, -25, 0, CREAM], ['S', -19.5, -0.02, GF, GF + 0.5, -0.3, 0.12, PALE],
    ...pillars('S', 0, LS, 14, FLOOR), ...pillars('W', BLANK, LW, 10, 0), ...pillars('R', 0, 74.6, 18, -0.8), ...pillars('G', 0, 49.7, 12, -0.8),
    ...[0, 3.1, 6.3, 9.5].map((u) => ['W', u, u + 0.7, FLOOR, GF, 0, 0.12, PALE]), ['W', 0, BLANK - 0.4, 4.9, GF, 0, 0.12, CREAM],
    ['S', 0, LS + 4.5, -0.8, FLOOR, 0, 7, DECK], ['S', 0, LS + 4.5, -0.8, FLOOR + 0.12, 7, 7.2, LOW], ['S', -0.2, 0, -0.8, FLOOR + 0.12, 0, 7.2, LOW],
    ['W', 0, LW, -0.8, FLOOR, 0, 4.3, DECK], ['W', 0, LW, -0.8, FLOOR + 0.12, 4.3, 4.5, LOW], ['W', -7.2, 0, -0.8, FLOOR + 0.12, 4.5, 4.7, LOW],
    ...railing('S', 0, LS + 4.5, 7.08), ...railing('W', 0, LW, 4.38),
  ],
  boards: [
    ...Array.from({ length: 14 }, (_, k) => ['S', (LS * k) / 14 + 0.38, (LS * (k + 1)) / 14 - 0.38, FLOOR, 4.95, 0.05, 'glass']), ...[-19.4, -15.6, -11.8, -8, -4.2].map((u) => ['S', u, u + 3.4, FLOOR, 4.6, 0.05, 'glass']),
    ...[0.7, 3.8, 7, 10.2].map((u) => ['W', u, u + 2.4, FLOOR, 4.9, 0.05, 'glass']),
   ['W', 2.1, 4.7, 24.7, 28.5, 0.06, 'emblem'], ['W', BLANK + 0.5, BLANK + 3.1, FLOOR, 3.5, 0.06, 'doors']],
  pictures: { glass: [350, 400, glass], emblem: [182, 266, emblem], doors: [182, 154, doors] },
  street: [ // carobs in the photographs, green all year: the game's mulberry stands bare in winter, so the orange tree, larger, takes their place
    ...[8.6, 16.1, 46.1, 53.6].map((u) => ['clear', 'S', u, 10.1, 1.5, 'tree']), ['clear', 'S', 59.8, 5.2, 2, 'tree'],
    ...[[8.8, 3.4], [18.3, 3.5], [27.8, 3.6], [37.3, 3.8]].map(([u, o]) => ['clear', 'W', u, o, 1.5, 'tree']),
    ...[1.8, 5.8, 10.2, 17, 21.5, 26.2, 31, 36, 41, 46, 51, 56].map((u) => ['orange', 'S', u, 9.6, 1.5]),
    ['orange', 'W', 2.5, 3, 1.5], ['orange', 'W', 6, 3, 1.5],
    ...[[-0.6, 11], [4, 9], [12.4, 11], [24.6, 11], [31, 11]].map(([u, o]) => ['palm', 'W', u, o, 0.6]), ['bush', 'W', 14.5, 9, 0.8], ['bush', 'W', 28, 9, 0.8],
  ],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '13_34': { 28596: hotel } };
