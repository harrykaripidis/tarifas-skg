// The hotel on Καλλιρρόης. Mapillary 872971327009575 and 615135909971415 (July 2022), 173123641735461 (April 2022), 314411937379954 and 4756014764495470 (November 2021).
// The map draws the house 3 to 5 m too far out: from three places its corner, its east end and its west end are seen that much further back, so the ring follows the photographs.
import { BIG, DOOR, OFFICE, ground, says } from './draw.js';

const AT = [-471, 1105];
const GF = 5.5, FH = 2.72, SOUTH = 16.48, WEST = 20.17, EAST = 16.69;
const WALL = 0xe6e0d1, PANEL = 0xcbccc7, FRAME = 0xbfb8a9, BAND = 0x8d8b8c, PLINTH = 0x77777a, STEEL = 0x8b8a86, BLUE = 0x2b2f9c;
const base = (k) => GF + FH * (k - 1);
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

/** An arched window of the ground floor; what stands under its green band differs. */
const arch = (wide, rise, below, cafe) => (g, w, h) => {
  const m = w / wide, H = h / m, Y = (y) => h - y * m, a = 0.22 * m, b = w - a, top = H - 0.32;
  ground(g, w, h, '#ded7c7');
  (g.strokeStyle = '#a9a294'), (g.lineWidth = 2), g.strokeRect(1, 1, w - 2, h);
  const shape = () => { g.beginPath(), g.moveTo(a, h), g.lineTo(a, Y(top - rise)), g.quadraticCurveTo(w / 2, Y(top + rise), b, Y(top - rise)), g.lineTo(b, h), g.closePath(); };
  g.save(), shape(), g.clip();
  const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#4d6967'), f.addColorStop(0.5, '#2b3a3b'), f.addColorStop(1, '#1b2123'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = 'rgba(205,220,212,.16)'), g.fillRect(w * 0.55, 0, w * 0.16, h);
  (g.fillStyle = '#5d8078'), g.fillRect(0, Y(2.75), w, 0.5 * m);
  if (cafe) for (const [t, y] of [['café', 3.95], ['artisti', 3.35]]) says(g, t, w * 0.27, Y(y), m * 1.3, 'plain', m * 0.5, '#d8c493');
  (g.fillStyle = '#dcdcd4'); for (let y = 0.35; y < top; y += 0.42) if (y < 2.2 || y > 2.8) g.fillRect(a, Y(y), b - a, m * 0.07);
  if (wide > 3 || below === 'door') g.fillRect(w / 2 - m * 0.05, 0, m * 0.1, h);
  if (below === 'shutter') { (g.fillStyle = '#b9b3a5'), g.fillRect(a, Y(2.25), b - a, h); (g.fillStyle = '#9d978a'); for (let y = 0; y < 2.2; y += 0.14) g.fillRect(a, Y(y), b - a, 2); }
  if (below === 'door') (g.strokeStyle = '#e4e4de'), (g.lineWidth = m * 0.12), g.strokeRect(a + m * 0.1, Y(2.2), b - a - m * 0.2, 2.2 * m);
  if (below === 'gate') { ground(g, w, h, '#33464a'); (g.fillStyle = '#e2e0d6'), g.fillRect(0, Y(2.75), w, 0.3 * m); for (const x of [0.15, 0.53]) (g.strokeStyle = '#d9d7cb'), (g.lineWidth = m * 0.1), g.strokeRect(w * x, Y(2.25), w * 0.32, 2.25 * m); }
  g.restore(), shape(), (g.strokeStyle = '#8f8b80'), (g.lineWidth = m * 0.05), g.stroke();
  (g.fillStyle = '#8d8b90'), g.fillRect(w / 2 - m * 0.13, 0, m * 0.26, m * 0.3);
};
const hotel = (g, w, h) => { ground(g, w, h, '#a3a09a'); says(g, 'Hotel', w * 0.72, h * 0.5, w * 0.34, 'brush', h * 0.62, '#3a3fa8'); (g.strokeStyle = '#3a3fa8'), (g.lineWidth = 2), g.beginPath(), g.moveTo(w * 0.1, h * 0.55); for (let k = 1; k < 13; k++) g.lineTo(w * (0.1 + 0.032 * k), h * (k % 2 ? 0.38 : 0.6)); g.stroke(); };
const valance = (g, w, h) => { ground(g, w, h, '#6f6a62'); for (let k = 0; k < 16; k++) (g.fillStyle = k % 2 ? '#d9d4c6' : '#c3bdae'), g.beginPath(), g.arc((w * (k + 0.5)) / 16, h * 0.55, w / 32, 0, Math.PI), g.fill(), g.fillRect((w * k) / 16, 0, w / 16, h * 0.56); };
/** Broad strokes in the colours of the mural: what it shows beyond them the photographs do not tell. */
function mural(g, w, h) {
  ground(g, w, h, '#22434f'); const r = dice(31), cols = ['#1f5a68', '#2f8088', '#c65f56', '#e0a04a', '#7c5a8d', '#17303f', '#d98a9a', '#4c8a5c', '#e6cf6a', '#28446f'];
  g.lineCap = 'round';
  for (let k = 0; k < 430; k++) { const x = w * r(), y = h * 0.86 * r(), l = 10 + 26 * r(); (g.strokeStyle = cols[Math.floor(r() * cols.length)]), (g.lineWidth = 4 + 9 * r()), g.beginPath(), g.moveTo(x, y), g.lineTo(x + l, y - l * (0.3 + 0.5 * r())), g.stroke(); }
  for (const [y, c, t] of [[0.84, '#e3c04f', 9], [0.89, '#c79ad0', 17], [0.96, '#1d3c5c', 20]]) (g.strokeStyle = c), (g.lineWidth = t), g.beginPath(), g.moveTo(-9, h * y), g.bezierCurveTo(w * 0.3, h * (y - 0.07), w * 0.6, h * (y + 0.05), w + 9, h * (y - 0.02)), g.stroke();
}
const fence = (g, w, h) => {
  ground(g, w, h, '#1c3a30'), (g.lineJoin = 'round');
  for (const [c, t] of [['#2f7a55', 0.2], ['#d5dad6', 0.1]]) { const q = dice(23); (g.strokeStyle = c), (g.lineWidth = h * t), g.beginPath(), g.moveTo(w * 0.06, h * 0.7); for (let k = 1; k < 12; k++) g.quadraticCurveTo(w * (0.03 + 0.08 * k + 0.05 * q()), h * (k % 2 ? 0.15 : 0.95), w * (0.06 + 0.075 * k), h * (0.35 + 0.4 * q())); g.stroke(); }
  (g.fillStyle = 'rgba(0,0,0,.28)'); for (let x = 0; x < w; x += 9) g.fillRect(x, 0, 3, h);
};

const BAY = 1.3;
/** A bay of loggias before the wall, from the second storey to above the roof: [front, its ends, the ends of the opening]. */
const bay = (f, a, z, p, q) => [
  [f, a, p, base(2) - 0.42, 23.6, 0, BAY, PANEL], [f, q, z, base(2) - 0.42, 23.6, 0, BAY, PANEL],
  [f, p, q, base(2) - 0.4, base(2) + 0.9, 0, BAY - 0.03, WALL], [f, p, q, 22.7, 23.6, BAY - 0.35, BAY - 0.02, PANEL],
  ...[3, 4, 5, 6].flatMap((k) => [[f, p, q, base(k) - 0.35, base(k) + 0.95, BAY - 0.2, BAY - 0.04, WALL], [f, p, q, base(k) - 0.2, base(k), 0, BAY - 0.2, WALL]]),
  ...[1, 2, 3, 4, 5, 6].map((k) => { const u = p + ((q - p) * k) / 7; return [f, u - 0.06, u + 0.06, 22.4, 22.7, 0, BAY - 0.05, WALL]; }),
];
const loggias = (f, p, q) => [2, 3, 4, 5].map((k) => [f, p + 0.3, q - 0.3, base(k) + 0.05, base(k) + 2.3, 0.04, BIG, OFFICE, 2, k]);

/** Windows in raised frames: [front, middle, width, storeys]. */
const HOLES = [['S', 0.85, 0.5, [1, 2, 3, 4, 5]], ['S', 4.2, 1.3, [1, 2, 3, 4, 5]], ['S', 15, 1.25, [1, 2, 3, 4, 5]], ['S', 7.8, 1.6, [1]], ['S', 10.7, 1.6, [1]],
  ['W', 9.45, 1.3, [1, 2, 3, 4, 5]], ['W', 19.15, 0.5, [1, 2, 3, 4, 5]], ...[2.6, 5.5, 13.3, 15.9].map((u) => ['W', u, 1.5, [1]])];
const holes = HOLES.flatMap(([f, u, a, on]) => on.map((k) => [f, u - a / 2, u + a / 2, base(k) + 0.85, base(k) + 2.05, k]));

// Letters of boxes, since a picture would bring its own ground on to the wall.
const STROKES = {
  H: [[0, 0.16, 0, 0.9], [0.54, 0.7, 0, 0.9], [0.16, 0.54, 0.4, 0.5], [-0.07, 0.23, 0, 0.06], [0.47, 0.77, 0, 0.06], [-0.07, 0.23, 0.84, 0.9], [0.47, 0.77, 0.84, 0.9]],
  O: [[0, 0.15, 0.2, 0.7], [0.55, 0.7, 0.2, 0.7], [0.18, 0.52, 0, 0.09], [0.18, 0.52, 0.81, 0.9], [0.06, 0.22, 0.07, 0.22], [0.48, 0.64, 0.07, 0.22], [0.06, 0.22, 0.68, 0.83], [0.48, 0.64, 0.68, 0.83]],
  T: [[0.27, 0.43, 0, 0.9], [0, 0.7, 0.8, 0.9], [0, 0.06, 0.66, 0.8], [0.64, 0.7, 0.66, 0.8], [0.18, 0.52, 0, 0.06]],
  E: [[0.06, 0.22, 0, 0.9], [0, 0.66, 0, 0.09], [0, 0.64, 0.81, 0.9], [0.22, 0.48, 0.41, 0.5], [0.6, 0.66, 0.09, 0.24], [0.58, 0.64, 0.68, 0.81]],
  L: [[0.06, 0.22, 0, 0.9], [0, 0.66, 0, 0.09], [0.6, 0.66, 0.09, 0.26], [0, 0.3, 0.84, 0.9]],
};
const letters = [['H', 14.65], ['O', 12.55], ['T', 10.5], ['E', 8.65], ['L', 6.85]].flatMap(([c, y]) => STROKES[c].map(([a, b, d, e], i) => ['S', 1.9 + a, 1.9 + b, y + d, y + e, 0, 0.1 + 0.004 * i, BLUE]));

const SMALLS = [['W', 1.15, 3.4, 'shutter'], ['W', 4.8, 7.05, 'small'], ['W', 8.4, 10.6, 'door'], ['S', 3.6, 5.6, 'small'], ['S', 13.6, 15.75, 'gate']];
const LARGE = [['W', 11.9, 16.4, 'large'], ['S', 7.2, 11.9, 'cafe']];
const arches = [...SMALLS, ...LARGE];
/** The dark plinth, only between the windows. */
const plinth = (f, ...gaps) => gaps.map(([a, z]) => [f, a, z, -0.8, 1, 0, 0.05, PLINTH]);

const hotelHouse = {
  name: 'kallirois-h5 hotel', at: AT, seed: 31158, levels: 7, gf: GF, fh: FH, back: 1, first: 9, paint: WALL, slab: [0.2, 0xd8d3c6],
  ring: [[-5.3, -33.6, 2], [-0.1, -28.9, 2], [-0.1, -24, 2], [5.8, -24.2, 1], [9.8, -8, 1], [-5.7, -2.4, 1], [-19.3, -17.3, 0]],
  frames: { E: { wall: 3 }, S: { wall: 4 }, W: { wall: 5 } },
  storeys: { 3: [[EAST, 'blind']], 4: [[SOUTH, 'blind']], 5: [[WEST, 'blind']] },
  plain: [['S', 0, null, -0.8, GF, 0, WALL], ['W', 0, null, -0.8, GF, 0, WALL], ['E', 0, null, -0.8, GF, 0, 0xd9d5ca]],
  panes: [
    ...holes.map(([f, a, z, y, t, k]) => [f, a, z, y, t, 0.09, BIG, OFFICE, 1, k]),
    ...loggias('S', 6.7, 12.8), ...loggias('W', 1.4, 7.1), ...loggias('W', 11.9, 17.1),
    ['S', 1, 3.1, 0, 2.45, 0.05, DOOR], ['S', 1, 3.1, 3.05, 4.9, 0.05, BIG, OFFICE], ['W', 17.4, 19.5, 0, 2.45, 0.05, BIG, OFFICE], ['W', 17.4, 19.5, 3.05, 4.9, 0.05, BIG, OFFICE],
  ],
  boxes: [
    ...bay('S', 5.6, 13.95, 6.7, 12.8), ...bay('W', 0.15, 8.2, 1.4, 7.1), ...bay('W', 10.7, 18.15, 11.9, 17.1),
    ...holes.map(([f, a, z, y, t]) => [f, a - 0.2, z + 0.2, y - 0.2, t + 0.15, 0, 0.06, FRAME]), ...letters,
    ['S', -0.1, SOUTH, 5, 5.42, 0, 0.2, BAND], ['W', 0, WEST + 0.1, 5.01, 5.41, 0, 0.19, BAND],
    ...[['S', 2.9, 5.6], ['S', 13.95, SOUTH], ['W', 8.2, 10.7]].flatMap(([f, a, z]) => [[f, a, z, base(6) - 0.3, base(6) + 1.1, 0.95, 1.1, WALL], [f, a, z, base(6) - 0.28, base(6) - 0.05, 0, 0.95, WALL]]),
    ...plinth('S', [3.1, 3.6], [5.6, 7.2], [11.9, 13.6], [15.75, SOUTH]), ...plinth('W', [0, 1.15], [3.4, 4.8], [7.05, 8.4], [10.6, 11.9], [16.4, 17.5]),
    // Both arms of the canopy run on to the point where their front edges meet.
    ['S', -0.87, 3.5, 2.45, 3.05, 0, BAY, STEEL], ['W', 16.7, WEST + 0.87, 2.47, 3.03, 0, BAY, STEEL],
    ['S', 13.3, 16.2, 2.75, 2.98, 0, 1.2, 0xc9c4b7], ['S', 13.32, 13.6, 0.9, 2.75, 0.1, 0.55, 0xcfcabc], ['S', 15.8, 16.08, 0.9, 2.75, 0.1, 0.55, 0xcfcabc], ['S', 14.6, 15.9, 2.98, 3.3, 1.05, 1.15, 0x1d2321],
    ...[['S', 6.4], ['S', 12.75], ['W', 4.1], ['W', 7.7], ['W', 11.25]].flatMap(([f, u]) => [[f, u - 0.18, u + 0.18, 4.6, 4.98, 0, 0.05, BAND], [f, u - 0.17, u + 0.17, 3.7, 3.88, 0, 0.25, 0xb5b3ad]]),
    // The sheet fence of the plot next door goes on in the line of the front.
    ['S', SOUTH + 0.05, 23, -0.6, 2.6, -0.1, 0, 0x1c3a30],
  ],
  rounds: [['S', 0.4, -0.3, 0.55, -0.4, 5, 0x9a9da0]],
  boards: [
    ...arches.map(([f, a, z, name]) => [f, a - 0.22, z + 0.22, 0, 4.98, 0.06, name, name === 'shutter' ? 0.06 : 0.12]),
    ['S', 0.2, 3.3, 2.5, 3, BAY + 0.02, 'hotel', 0.1], ['W', 16.9, 20, 2.5, 3, BAY + 0.02, 'hotel', 0.1],
    ['S', 13.3, 16.2, 2.42, 2.75, 1.21, 'valance'], ['E', 1.5, 14.5, 10.8, 21.4, 0.05, 'mural'], ['S', SOUTH + 0.1, 22.9, 0, 2.55, 0.03, 'fence'],
  ],
  pictures: {
    small: [230, 470, arch(2.45, 0.35)], shutter: [230, 440, arch(2.6, 0.35, 'shutter')], door: [230, 440, arch(2.6, 0.35, 'door')], gate: [230, 440, arch(2.6, 0.35, 'gate')],
    large: [440, 443, arch(4.94, 0.5)], cafe: [460, 446, arch(5.14, 0.5, '', true)],
    hotel: [310, 50, hotel], valance: [290, 33, valance], mural: [390, 318, mural], fence: [380, 151, fence],
  },
  street: [['mulberry', 'E', 4, 4, 1.4], ['mulberry', 'E', 9, 5.5, 1.5], ['mulberry', 'E', 13, 3.5, 1.3], ['bush', 'E', 2, 1.6, 1]],
  glows: [['S', 2, 1.6, 3.2, 2.6, 2.2, 1.4], ['S', 9.5, 1.2, 3.4, 2.4, 2, 1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '16_31': { 31158: hotelHouse } };
