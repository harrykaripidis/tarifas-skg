// Χαλκοκονδύλη with 3ης Σεπτεμβρίου, measured on panoramas of 2022 to 2025 (Mapillary 859796335012364, 1240911123369468, 1114845922471704, 243895445079136, 969318270959801, 978514459946441, 3436381913345137,
// 1443834414081632, 1548046673064483, 1235483105143126, 685083347871991, 2342423476220521). The hotel at the north-west was a building site until 2023: its front on Χαλκοκονδύλη is that of December 2025, the one on 3ης Σεπτεμβρίου is made to match.
import { BAKERY, BIG, CAFE, DOOR, OFFICE, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [-552, -1183];
/** More layers of the wall shader: doors to a balcony, a band of office windows, louvres. */
const FRENCH = 3, BAND = 6, LOUVRES = 10;
const range = (n) => Array.from({ length: n }, (_, k) => k);
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
/** The sill boxes of air conditioners, as [front, along, up]. */
const coolers = (list) => list.map(([f, u, y]) => [f, u, u + 0.8, y, y + 0.55, 0.12, 0.45, 0xd9d8d2]);
const scribble = (g, x, y, k, ink, seed) => {
  const r = dice(seed); g.strokeStyle = ink, g.lineWidth = 0.09 * k, g.lineCap = g.lineJoin = 'round', g.beginPath(), g.moveTo(x, y);
  for (let i = 0; i < 7; i++) g.quadraticCurveTo(x + k * (0.2 * i + 0.3 * r()), y + k * (0.8 * r() - 0.6), x + k * 0.24 * (i + 1), y + k * (0.5 * r() - 0.25)); g.stroke();
};
const shutter = (col, slat, ink, seed) => (g, w, h) => { ground(g, w, h, col); for (let y = 0; y < h; y += 8) (g.fillStyle = slat), g.fillRect(0, y, w, 3); if (ink) scribble(g, w * 0.14, h * 0.62, w * 0.42, ink, seed); };
/** Goods in small boxes on shelves, close behind the glass. */
const shelves = (back, edge, cols, seed) => (g, w, h) => {
  const r = dice(seed); ground(g, w, h, back);
  for (let y = 0; y < 6; y++) { for (let x = 4; x < w - 12;) { const q = 9 + 13 * r(), t = h * (0.055 + 0.03 * r()) + 4; (g.fillStyle = cols[Math.floor(cols.length * r())]), g.fillRect(x, h * (0.15 + y * 0.135) - t, q, t), (g.fillStyle = 'rgba(20,24,28,.45)'), g.fillRect(x + 2, h * (0.15 + y * 0.135) - t * 0.6, q - 4, 2), (x += q + 2); } (g.fillStyle = '#c9d2d2'), g.fillRect(0, h * (0.15 + y * 0.135), w, 2); }
  (g.fillStyle = edge), g.fillRect(0, h * 0.88, w, h * 0.12), g.fillRect(0, 0, 5, h), g.fillRect(w - 5, 0, 5, h);
};

// The office house with the round corner
const PALE = 0xd3c9b4, STONE = 0xc4b9a3, GRANITE = 0x232224, BRONZE = 0x3b3226, G1 = 7.3, F1 = 2.95, TOP1 = G1 + 7 * F1;
const TIP = [9.8, -5.9], R = 4.2, EAST = [0.982, 0.189], NORTH = [0.191, -0.982];
const bend = range(6).map((k) => { const t = (k * Math.PI) / 10; return [...[0, 1].map((i) => TIP[i] + R * (EAST[i] + NORTH[i] - Math.cos(t) * NORTH[i] - Math.sin(t) * EAST[i])), 1]; });
const ARC = 1.314, arcs = ['c5', 'c4', 'c3', 'c2', 'c1'], round = [['W', 0], ['W'], ...arcs.map((c) => [c])];
const floors1 = range(7).map((k) => G1 + k * F1);
const mitsu = (words, wide = 0.56) => (g, w, h) => {
  ground(g, w, h, '#232224'); const x = w * 0.2, y = h * 0.4, s = h * 0.2; g.fillStyle = '#d3222f';
  for (const a of [0, 1, 2]) { const t = -Math.PI / 2 + (a * 2 * Math.PI) / 3, p = (d, l) => g.lineTo(x + Math.cos(t + d) * l, y + s * 0.3 + Math.sin(t + d) * l); g.beginPath(), p(0, 0), p(-0.52, s), p(0, s * 1.73), p(0.52, s), g.fill(); }
  says(g, 'MITSUBISHI', w * 0.62, h * 0.24, w * wide, 'plain', h * 0.28, '#e9e9e6'), says(g, 'ELECTRIC', w * 0.57, h * 0.51, w * wide * 0.85, 'plain', h * 0.28, '#e9e9e6'), says(g, words, w * 0.5, h * 0.83, w * 0.84, 'plain', h * 0.2, '#b9b9b6', 400);
};
function units(g, w, h) {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#39464a'), f.addColorStop(0.5, '#8ea09f'), f.addColorStop(1, '#6d7674'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = '#eef0ee'), g.fillRect(w * 0.1, h * 0.12, w * 0.34, h * 0.12), g.fillRect(w * 0.56, h * 0.2, w * 0.3, h * 0.11), (g.fillStyle = '#c42a33'), g.fillRect(w * 0.6, h * 0.05, w * 0.2, h * 0.05);
  for (const [x, y, q] of [[0.06, 0.55, 0.4], [0.54, 0.48, 0.38]]) { (g.fillStyle = '#e4e6e3'), g.fillRect(w * x, h * y, w * q, h * (0.95 - y)); for (const d of [0.12, 0.33]) (g.fillStyle = '#4b5356'), g.beginPath(), g.arc(w * (x + q * 0.42), h * (y + d), w * 0.085, 0, 7), g.fill(), (g.strokeStyle = '#aab0b0'), (g.lineWidth = 2), g.beginPath(), g.arc(w * (x + q * 0.42), h * (y + d), w * 0.05, 0, 7), g.stroke(); }
  (g.fillStyle = 'rgba(255,255,255,.14)'), g.beginPath(), g.moveTo(w * 0.2, h), g.lineTo(w * 0.5, 0), g.lineTo(w * 0.62, 0), g.lineTo(w * 0.32, h), g.fill();
}
const electric = {
  name: 'chalkokondyli-septemvriou electric', at: AT, seed: 16848, levels: 8, gf: G1, fh: F1, back: 0, first: 9, style: 5, paint: PALE,
  // a plane, since a mulberry stands bare in the game while this one has its leaves in December; on 2342423476220521 its trunk is on the line past the green car
  street: [['clear', 'S', 3, 3, 4.5, 'tree'], ['clear', 'S', 11, 3, 4.5, 'tree'], ['plane', 'S', 8.9, 2.6, 0.85]],
  ring: [[29, -2.2, 1], ...bend, [13.5, -24.9, 0], [27.2, -22.3, 2], [26.3, -17.6, 2], [31.8, -16.6, 0]],
  frames: { S: { wall: 0 }, ...Object.fromEntries(range(5).map((k) => [`c${k + 1}`, { wall: k + 1 }])), W: { wall: 6 }, chord: { wall: 3, from: [-0.85, 0.12], to: [2.15, 0.12] } },
  storeys: { 0: [[4.4, 'blind'], [15.35, 'blind', { tint: 0xa39c8d }]], ...Object.fromEntries(range(5).map((k) => [k + 1, [[1.314, 'blind']]])), 6: [[15.16, 'blind']] },
  plain: [['S', 0, 4.4, -0.8, G1, 0, GRANITE], ['S', 4.4, null, -0.8, G1, 0, 0x5b6058], ...arcs.map((c) => [c, 0, null, -0.8, G1, 0, GRANITE]), ['W', 0, 3.2, -0.8, 4.6, 0, STONE], ['W', 3.2, null, -0.8, 4.6, 0, GRANITE], ['W', 0, null, 4.6, G1, 0, BRONZE], ...floors1.map((y) => ['S', 4.7, 15.2, y + 0.1, y + 1, 0.02, 0x4f4f4d])],
  panes: [
    ...floors1.flatMap((y) => [...range(4).map((k) => ['W', 0.95 + 3.79 * k, 2.95 + 3.79 * k, y + 1, y + 2.4, 0.04, BAND, 0, 1, 1]), ...arcs.map((c) => [c, 0, ARC, y + 1, y + 2.4, 0.04, BAND, 0, 1, 1]), ['S', 0.65, 2.85, y + 1, y + 2.4, 0.04, BAND, 0, 1, 1], ['S', 4.8, 15.1, y + 1, y + 2.6, 0.03, BAND, 0, 6, 1]]),
    ['W', 0.4, 14.9, 5.05, 7.05, 0.03, BIG, OFFICE, 7], ...arcs.map((c) => [c, 0, ARC, 5.05, 7.05, 0.03, BIG, OFFICE]), ['S', 0, 4.1, 5.05, 7.05, 0.03, BIG, OFFICE, 2], ['S', 4.9, 8.4, 5, 6.9, 0.03, BAND, 0, 2],
    ['W', 1, 2.4, 0, 2.7, 0.04, DOOR], ['W', 3.6, 6.8, 0.3, 3.2, 0.04, BIG, SMALL, 2], ['W', 7.4, 10.6, 0.3, 3.2, 0.04, BIG, SMALL, 2],
  ],
  boxes: [
    ...[0, 3.79, 7.58, 11.37].map((u) => ['W', u, u + 0.42, G1, TOP1, 0, 0.2, PALE]), ['W', 14.74, 15.16, G1, TOP1, 0, 0.2, PALE], ['S', 0, 0.42, G1, TOP1, 0, 0.2, PALE], ['S', 3.1, 4.4, G1, TOP1, 0, 0.16, PALE],
    // the frame of concrete before the right half: its fins, and a slab for each floor
    ...[4.55, 8.05, 11.55, 15.05].map((u) => ['S', u, u + 0.28, G1, TOP1, 0, 0.75, 0xcfc7b6]), ...range(8).map((k) => ['S', 4.4, 15.35, G1 - 0.22 + k * F1, G1 + 0.02 + k * F1, 0, 0.8, 0x6d6b67]),
    ...floors1.flatMap((y) => [['S', 0.5, 3, y + 0.8, y + 0.97, 0, 0.2, STONE], ...range(4).map((k) => ['W', 0.8 + 3.79 * k, 3.1 + 3.79 * k, y + 0.8, y + 0.97, 0, 0.2, STONE])]),
    ...[[0, 0.35], [2.7, 3.2], [6.9, 7.3], [10.8, 11.2], [14.7, 15.16]].map(([a, z]) => ['W', a, z, -0.7, 3.5, 0, 0.14, STONE]), ['W', 0, 3.2, 2.9, 3.5, 0, 0.1, STONE], ['c3', 0.2, 1.1, -0.7, 3.4, 0, 0.1, 0xd6d1c6], ['S', 4.05, 4.6, -0.7, 4.5, 0, 0.2, 0xdedad0],
    ['S', 4.7, 8.8, 3.95, 4.65, 0, 0.5, 0xaeb1b2], ['S', 8.4, 8.9, -0.7, 6.9, 0, 0.18, 0xd0ccc2], ['S', 11.7, 12, -0.7, 4.4, 0, 0.12, 0xb9b3a5], ['S', 14.95, 15.35, -0.7, 6.9, 0, 0.18, 0xd0ccc2], ['S', 8.9, 14.95, 4.4, 6.2, 0, 0.16, 0x1c1c1c],
    ...coolers([['S', 1.7, 5.05], ['S', 2.7, 5.05], ['W', 1.2, 9], ['W', 8.6, 9], ['W', 5.2, 11.9], ['W', 12.6, 14.9], ['W', 8.7, 17.8], ['W', 1.3, 20.8], ['W', 5, 23.7], ['S', 1.9, 17.6], ['S', 1.2, 20.6], ['S', 1.7, 26.4], ['c2', 0.2, 20.6]]),
    ...[[5.2, 0], [9.4, 0], [12.9, 1], [6.4, 2], [10.1, 2], [13.1, 2], [5, 3], [8.6, 4], [12.4, 4], [5.6, 5], [9.6, 5], [13.6, 5], [6.2, 6], [12.2, 6]].map(([u, k]) => ['S', u, u + 0.8, floors1[k] + 0.3, floors1[k] + 0.85, 0.3, 0.7, 0xd5d3cc]),
  ],
  sweeps: [
    { path: [...round, ['S', 4.9]], col: 0xcfcabd, profile: [[0, 4.6], [1.35, 4.68], [1.35, 4.92], [0, 4.98]] }, { path: [...round, ['S', 4.4]], col: PALE, profile: [[0, 7.1], [0.25, 7.12], [0.25, 7.4], [0, 7.45]] },
    ...floors1.flatMap((y) => [[y + 0.78, y + 0.97, 0.22], [y + 2.42, y + 2.55, 0.14]].map(([a, z, o]) => ({ path: arcs.map((c) => [c]).flatMap((q, k) => (k ? [q] : [['c5', 0], q])), col: STONE, profile: [[0, a], [o, a], [o, z], [0, z]] }))),
    { path: [...round, ['S', 15.35]], col: PALE, profile: [[0, TOP1 - 0.1], [1, TOP1 + 0.02], [1, TOP1 + 0.3], [0, TOP1 + 0.34]] },
  ],
  boards: [
    ['chord', 0, 3, 3.45, 4.55, 0.02, 'pumps', 0.35], ['S', 0.4, 3.6, 3.45, 4.55, 0.05, 'cool', 0.35], ['W', 3.6, 6.8, 3.45, 4.55, 0.05, 'cool', 0.35], ['W', 7.6, 10.8, 3.45, 4.55, 0.05, 'pumps', 0.35], ['W', 11.4, 14.6, 3.45, 4.55, 0.05, 'cool', 0.35],
    ['S', 0.2, 1.95, 0.35, 3.3, 0.05, 'units', 0.4], ['S', 2.1, 3.9, 0.35, 3.3, 0.05, 'units', 0.4], ['W', 11.3, 14.6, 0.35, 3.3, 0.05, 'units', 0.4], ...['c5', 'c4', 'c2', 'c1'].map((c) => [c, 0.03, 1.28, 0.35, 3.3, 0.05, 'unit', 0.4]),
    ['S', 6.2, 7.3, 4, 4.6, 0.52, 'power', 0.2], ['S', 4.75, 6.9, 0, 3.9, 0.05, 'shutter'], ['S', 7.1, 8.35, 0, 3.9, 0.05, 'boxes', 0.35], ['S', 9.1, 11.6, 0, 3.7, 0.05, 'boxes', 0.35], ['S', 12.1, 14.8, 0, 3.7, 0.05, 'boxes', 0.35], ['S', 12.2, 14.7, 3.85, 4.3, 0.06, 'led', 0.9], ['S', 9, 14.9, 4.45, 6.15, 0.18, 'mobile', 0.2],
  ],
  pictures: {
    cool: [330, 114, mitsu('ΚΛΙΜΑΤΙΣΜΟΣ')], pumps: [330, 114, mitsu('ΑΝΤΛΙΕΣ ΘΕΡΜΟΤΗΤΑΣ')], units: [140, 184, units], unit: [90, 184, units], shutter: [96, 160, shutter('#5d5c59', '#45444a')], boxes: [190, 240, shelves('#24302f', '#1f8a8c', ['#d8dbd8', '#c23a3a', '#e6e2d2', '#3f8fb5', '#2a2c30', '#efefe9', '#d9b23c'], 91)],
    power: [120, 66, (g, w, h) => { ground(g, w, h, '#aeb1b2'); g.strokeStyle = '#d0622e', g.lineWidth = 3, g.beginPath(), g.arc(w / 2, h / 2, 28, 2.2, 5.6), g.stroke(), (g.strokeStyle = '#3e6aa8'), g.beginPath(), g.arc(w / 2, h / 2, 28, 5.6, 8.5), g.stroke(), says(g, 'ΔΕΗ', w / 2, h / 2, 44, 'plain', 19, '#26282c'); }],
    led: plate(230, 42, '#140b0b', [['Welcome', 0.52, 'tech', 34, '#ff3b30']]),
    mobile: [440, 127, (g, w, h) => { ground(g, w, h, '#1b1b1a'); says(g, 'mobile', w * 0.3, h * 0.4, w * 0.5, 'plain', 64, '#d9cf2e'); (g.fillStyle = '#d9cf2e'), g.fillRect(w * 0.6, h * 0.3, w * 0.3, 8), g.fillRect(w * 0.6, h * 0.42, w * 0.22, 8), (g.fillStyle = '#c9c7bd'), g.fillRect(w * 0.1, h * 0.8, w * 0.7, 6); }],
  },
  glows: [['c3', 0.6, 1.3, 3.6, 2.2, 2.3, 2.5], ['S', 2, 1.3, 3, 2.2, 2.3, 2.5], ['W', 13, 1.3, 3, 2.2, 2.3, 2.5], ['S', 10.5, 1.2, 3, 1.9, 2.2, 2.3], ['S', 13.5, 1.2, 3, 1.9, 2.2, 2.3]],
};

// The hotel
const INK = 0x2f343b, CHALK = 0xdad8d1, G2 = 4.6, F2 = 3.05, up2 = range(6).map((k) => G2 + k * F2), HIGH2 = G2 + 6 * F2;
/** A column of balconies in a dark frame that stops under the fourth floor, whose own has a rail of glass, and goes on above it. */
const stack = (f, a, z) => ({
  boxes: [...up2.filter((_, k) => k !== 3).map((y) => [f, a, z, y - 0.28, y + 0.14, 0, 1.25, INK]), [f, a, z, up2[3] - 0.28, up2[3] + 0.14, 0, 1.35, INK], [f, a, z, HIGH2 - 0.1, HIGH2 + 0.15, 0, 1.25, INK],
    ...[[0, 3], [4, 6]].flatMap(([k, l]) => [a, z - 0.1].map((u) => [f, u, u + 0.1, G2 + k * F2, G2 + l * F2 - 0.2, 1.1, 1.22, INK]))],
  plain: [[f, a, z, G2, HIGH2, 0.03, INK]],
  panes: up2.map((y) => [f, a + 0.7, z - 0.7, y + 0.15, y + 2.45, 0.06, BIG, 0, 1, 1]),
  rails: up2.flatMap((y, k) => (k === 3 ? [] : [[f, a + 0.05, z - 0.05, y + 0.14, 0.95, 1.2, 'ornate', 0x1f2226]])),
});
/** The dark middle: a wide window for each floor between two narrow ones, or two of one size. */
const middle = (f, a, z, holes) => ({ boxes: [[f, a, z, G2, HIGH2 + 0.1, 0, 0.12, 0x39404a]], panes: up2.flatMap((y) => holes.map(([u0, u1, y0]) => [f, u0, u1, y + y0, y + 2.45, 0.14, BIG, 0, 1, 1])) });
const parts2 = [stack('S', 1.2, 5.1), stack('S', 13.9, 17.8), middle('S', 6.4, 12.8, [[8, 11, 0.55], [6.85, 7.25, 1], [11.9, 12.3, 1]]), stack('E', 0.5, 4.3), stack('E', 11.9, 15.4), middle('E', 5.3, 11, [[6.1, 7.2, 0.6], [9, 10.1, 0.6]])], all2 = (k) => parts2.flatMap((p) => p[k] || []);
const hotel = {
  name: 'chalkokondyli-septemvriou hotel', at: AT, seed: 10909, levels: 8, gf: G2, fh: F2, back: 1, first: 9, style: 5, paint: CHALK,
  // where the lines from 1114845922471704 and 2342423476220521 cross, to a metre or two
  street: [['clear', 'E', 4, 3, 4.5, 'tree'], ['clear', 'E', 12, 3, 4.5, 'tree'], ['plane', 'E', 4.8, 2.6, 0.75], ['plane', 'E', 12.5, 2.6, 0.55]],
  ring: [[-5.6, -26, 1], [-9.1, -7.6, 1], [-27.8, -11, 0], [-25.3, -25.2, 2], [-21.5, -24.5, 2], [-20.7, -28.8, 0]],
  frames: { E: { wall: 0 }, S: { wall: 1 } }, storeys: { 0: [[18.73, 'blind']], 1: [[19, 'blind']] },
  plain: [['S', 0, null, -0.8, G2, 0, 0x2a2f36], ['E', 0, null, -0.8, G2, 0, 0x2a2f36], ...all2('plain')],
  panes: [...all2('panes'), ['S', 1.4, 4.4, 0.3, 3.3, 0.04, BIG, CAFE, 2], ['S', 5.2, 7, 0, 3.2, 0.04, DOOR], ['S', 7.6, 8.2, 0.1, 3.1, 0.04, BIG, OFFICE], ['S', 8.7, 10.7, 0, 3.1, 0.04, BIG, CAFE, 2], ['S', 11.2, 11.8, 0.1, 3.1, 0.04, BIG, OFFICE], ['S', 12.6, 14.9, 0.3, 3.3, 0.04, BIG, CAFE, 2], ['S', 15.9, 18.1, 0.3, 3.3, 0.04, BIG, CAFE, 2],
    ...[1, 4.6, 8.2, 11.8, 15.2].map((u) => ['E', u, u + 2.5, 0.3, 3.3, 0.04, BIG, CAFE, 2])],
  boxes: [...all2('boxes'), ...[[0.5, 1.2], [4.6, 5.1], [7.1, 7.5], [10.8, 11.1], [11.9, 12.5], [15.1, 15.8], [18.3, 18.9]].map(([a, z]) => ['S', a, z, -0.6, 4.1, 0, 0.14, INK]), ...[7.9, 11.5].map((u) => ['S', u - 0.22, u + 0.22, 0, 1.1, 0.2, 0.62, 0xe6e5e0])],
  rails: all2('rails'),
  sweeps: [{ path: [['S', 0], ['S'], ['E']], col: 0xaaa9a3, profile: [[0, 4.12], [1.25, 4.16], [1.25, 4.56], [0, 4.6]] }],
  boards: [['S', 8.6, 10.8, 4.2, 5.05, 1.28, 'iason', 0.6], ['S', 8.5, 10.9, 3.2, 4, 0.06, 'benedict', 0.5], ['E', 0.6, 2.4, 4.2, 4.52, 1.28, 'small', 0.4]],
  pictures: {
    iason: plate(210, 80, '#23272d', [['IASON', 0.53, 'tight', 74, '#f2f1ec']]), small: plate(190, 34, '#aaa9a3', [['benedict', 0.52, 'thin', 27, '#f4f3ee']]),
    benedict: [230, 78, (g, w, h) => { ground(g, w, h, '#2a2f36'); says(g, 'BENEDICT', w / 2, h * 0.52, w * 0.86, 'didot', 36, '#cfe3e8'); g.strokeStyle = '#8fc0cc', g.lineWidth = 2.5, g.lineCap = 'round', g.beginPath(), g.moveTo(w * 0.22, h * 0.86), g.quadraticCurveTo(w / 2, h * 0.7, w * 0.78, h * 0.86); for (const d of [-1, 0, 1]) g.moveTo(w / 2, h * 0.28), g.lineTo(w / 2 + d * 16, h * 0.08); g.stroke(); }],
  },
  glows: [['S', 3, 1.4, 3.2, 2.6, 1.9, 1.2], ['S', 9.7, 1.4, 3.2, 2.6, 1.9, 1.2], ['S', 15.5, 1.4, 3.2, 2.6, 1.9, 1.2], ['E', 6, 1.4, 3.2, 2.4, 1.8, 1.1]],
};

// The brown one opposite, on its pillars
const SOOT = 0x86766a, MUD = 0x74675d, FRAME = 0x2d2a29, MARBLE = 0xcac4b8, G3 = 7.6, F3 = 3, C3 = 5.2, up3 = range(8).map((k) => G3 + k * F3), TOP3 = G3 + 8 * F3, SN = 2.9, SE = 20.18 / 6;
const gold = (g, w, h) => { ground(g, w, h, '#e7e2d6'); g.strokeStyle = '#2b3560', g.lineWidth = 4, g.beginPath(), g.arc(h * 0.55, h / 2, h * 0.36, 0, 7), g.stroke(), says(g, 'FG', h * 0.55, h * 0.53, h * 0.5, 'didot', h * 0.42, '#a5322c'), says(g, 'FAROS GOLD', w * 0.57, h * 0.54, w * 0.76, 'slab', h * 0.72, '#2b3560'); };
const jewels = (g, w, h) => { const r = dice(17), f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#8d8264'), f.addColorStop(0.3, '#d8d4bf'), f.addColorStop(1, '#8a8a76'), (g.fillStyle = f), g.fillRect(0, 0, w, h); for (let y = 0; y < 5; y++) { (g.fillStyle = '#6f8f86'), g.fillRect(0, h * (0.32 + y * 0.14), w, 3); for (let x = 6; x < w - 8; x += 11) (g.fillStyle = ['#f3efe2', '#d8b04a', '#e8e6df'][Math.floor(3 * r())]), g.fillRect(x, h * (0.32 + y * 0.14) - 12, 8, 10); } (g.fillStyle = '#4a443a'), g.fillRect(0, 0, 5, h), g.fillRect(w - 5, 0, 5, h), g.fillRect(w / 2 - 3, 0, 6, h); };
const pawn = (g, w, h) => { ground(g, w, h, '#e3b52c'); (g.fillStyle = '#a9391f'), g.fillRect(0, h * 0.86, w, h * 0.14), says(g, 'ΕΝΕΧΥΡΟΔΑΝΕΙΣΤΗΡΙΟ', w / 2, h * 0.16, w * 0.92, 'plain', h * 0.15, '#2b2118'), says(g, 'LOMBARD', w * 0.42, h * 0.37, w * 0.7, 'slab', h * 0.2, '#8e2a1c'); (g.fillStyle = '#3a2c1c'); for (let k = 0; k < 4; k++) g.fillRect(w * 0.08, h * (0.52 + k * 0.08), w * (0.42 - 0.05 * (k % 3)), 4); for (let k = 0; k < 8; k++) (g.fillStyle = ['#5a4a3a', '#8a6a2a', '#3b3b40'][k % 3]), g.beginPath(), g.ellipse(w * (0.62 + 0.1 * (k % 4)), h * (0.58 + 0.15 * Math.floor(k / 4)), w * 0.035, h * 0.045, 0.4, 0, 7), g.fill(); };
const offices = {
  name: 'chalkokondyli-septemvriou pillars', at: AT, seed: 10924, levels: 9, gf: G3, fh: F3, back: 0, first: 9, style: 5, paint: SOOT,
  // 1235483105143126 was taken beside the kiosk; the dark clump behind it is three crowns grown together (969318270959801, 1114845922471704)
  street: [['clear', 'E', 2, 4, 4.5, 'tree'], ['clear', 'E', 10, 4, 4.5, 'tree'], ['clear', 'E', 18, 4, 4.5], ['plane', 'E', 0.6, 4.2, 0.8], ['plane', 'E', 7.7, 4.2, 0.95], ['plane', 'E', 13.4, 4.2, 0.8], ['plane', 'K', -1.3, 4.4, 0.5], ['kiosk', 'E', 18, 3.8, 2.4]],
  ring: [[-44.3, 24.4, 2], [-42.8, 17.4, 2], [-45, 17, 0], [-48, 4.8, 0], [-47.2, -0.4, 1], [-26.5, 3.7, 1], [-26.7, 6.8, 1], [-23.2, 7.8, 1], [-27, 27.6, 0]],
  frames: { N: { wall: 4 }, H: { wall: 5 }, K: { wall: 6 }, E: { wall: 7 }, inN: { wall: 4, from: [-0.75, -3.3], to: [17.4, -3.3] }, endN: { wall: 4, from: [17.4, -3.3], to: [17.4, 0] }, inE: { wall: 7, from: [0, -3.3], to: [20.18, -3.3] }, endE: { wall: 7, from: [0, 0], to: [0, -3.3] }, flag: { wall: 4, from: [3, 0.1], to: [3, 1.1] }, galf: { wall: 4, from: [3.06, 1.1], to: [3.06, 0.1] } },
  storeys: { 4: [[17.4, 'blind'], [21.1, 'blind', { tint: 0xa49c8c }]], 5: [[3.107, 'blind', { tint: 0x9a9179 }]], 6: [[3.64, 'blind', { tint: 0x9d958a }]], 7: [[20.161, 'blind']] },
  plain: [['N', 0, 17.4, C3, G3, 0, FRAME], ['E', 0, null, C3, G3, 0, FRAME], ['H', 0, null, C3, G3, 0, FRAME], ['K', 0, null, C3, G3, 0, FRAME], ['N', 17.4, null, -0.8, G3, 0, 0x8d8677], ['inN', 0, null, -0.4, C3, 0, 0x8a7f6f], ['inE', 0, null, -0.4, C3, 0, 0xa3947f], ['endN', 0, null, -0.4, C3, 0, 0xb3aca0], ['endE', 0, null, -0.4, C3, 0, 0xb3aca0]],
  panes: [
    ...up3.flatMap((y, k) => [['N', 0, 17.4, y, y + F3, 0.03, WINDOW, 0, 6, k + 1], ['E', 0, 20.16, y, y + F3, 0.03, WINDOW, 0, 6, k + 1], ['K', 0.4, 3.2, y, y + F3, 0.03, WINDOW, 0, 1, k + 1], ['H', 0.2, 2.9, y, y + F3, 0.03, WINDOW, 0, 1, k + 1], ['N', 17.7, 20.8, y + 0.9, y + 2.5, 0.03, BAND, 0, 2, k + 1]]),
    ['N', 0.1, 17.3, C3 + 0.25, G3 - 0.3, 0.03, BAND, 0, 12, 1], ['E', 0.1, 20, C3 + 0.25, G3 - 0.3, 0.03, BAND, 0, 14, 1], ['K', 0.1, 3.5, C3 + 0.25, G3 - 0.3, 0.03, BAND, 0, 2, 1], ['N', 17.7, 20.8, 4.9, 6.6, 0.03, BAND, 0, 2, 1],
    ['inN', 4.6, 6.1, 0, 2.7, 0.04, DOOR], ['inE', 9.4, 11.4, 0, 2.9, 0.04, DOOR],
  ],
  boxes: [
    ...range(7).flatMap((k) => { const u = Math.min(16.8, k * SN), v = Math.min(19.56, k * SE); return [['N', u, u + 0.6, -0.7, C3, -0.85, -0.02, MARBLE], ['E', v, v + 0.6, -0.7, C3, -0.85, -0.02, MARBLE], ['N', u, u + 0.42, G3, TOP3, 0, 0.42, MUD], ['E', v, v + 0.42, G3, TOP3, 0, 0.42, MUD]]; }),
    ...up3.flatMap((y) => [['N', 0, 17.4, y - 0.08, y + 0.1, 0, 0.26, MUD], ['E', 0, 20.16, y - 0.08, y + 0.1, 0, 0.26, MUD], ['N', 17.4, 21.1, y + 0.1, y + 0.8, 0, 0.22, 0xb0a897]]),
    ...[['N', 17.4], ['E', 20.16], ['H', 3.1], ['K', 3.6]].flatMap(([f, l]) => [[f, 0, l, C3 - 0.02, C3 + 0.24, 0, 0.12, FRAME], [f, 0, l, G3 - 0.28, G3 - 0.02, 0, 0.14, FRAME]]),
    ...coolers([['N', 1.4, 8], ['N', 4.6, 8.2], ['N', 7.9, 8.1], ['N', 10.2, 11.2], ['N', 1.7, 14.1], ['N', 13.7, 11.1], ['N', 4.3, 17.2], ['N', 7.2, 20.2], ['N', 13.3, 20.1], ['N', 1.2, 23.2], ['N', 10.7, 26.2], ['N', 5, 29.1], ['N', 3.6, C3 + 0.3], ['N', 12.6, C3 + 0.3], ['E', 1.5, 11.1], ['E', 8, 14.1], ['E', 11.2, 20.1], ['E', 4.8, 23.2], ['E', 14.8, 17.2], ['E', 17.9, 26.2], ['E', 1.7, 29.1]]),
    ['N', 17.7, 20.8, 2.9, 4.6, 0, 0.3, 0xb5ab95], ['flag', 0, 1, C3 + 0.5, C3 + 1.6, -0.055, -0.005, 0x191919], ['N', 3.2, 5.7, 3.35, 4.95, -0.28, -0.12, 0x6d3a20], ['N', 3.2, 5.7, 2.85, 3.3, -0.28, -0.12, 0x151212],
  ],
  floors: [['N', [[0, 0], [17.4, 0], [17.4, -3.3], [-0.75, -3.3]], C3, false, 0xc9c4ba], ['E', [[0, 0], [20.16, 0], [20.16, -3.3], [0, -3.3]], C3, false, 0xc9c4ba]],
  // the roof leans out over the street
  sweeps: [{ path: [['E', 0], ['E'], ['K'], ['H'], ['N', 17.4]], col: 0x5f5650, profile: [[0, TOP3 - 0.35], [1.5, TOP3 + 0.1], [1.5, TOP3 + 0.35], [0, TOP3 + 0.4]] }], hedges: [['E', 1, 14, 3.2, 0.9]],
  boards: [
    ['inN', 0.4, 4.2, 3, 3.9, 0.05, 'gold', 0.3], ['inN', 0.5, 4.1, 0.3, 2.9, 0.05, 'jewels', 0.4], ['inN', 4.4, 6.8, 2.9, 4.7, 0.05, 'pawn', 0.25], ['inN', 7.2, 10.6, 2.95, 4.7, 0.05, 'phones', 0.3], ['inN', 7.3, 10.5, 0, 2.85, 0.05, 'cases', 0.4], ['inN', 11, 14, 0, 3, 0.05, 'sprayed'], ['inN', 14.5, 17.6, 0, 3, 0.05, 'shutter'],
    ['N', 3.2, 5.7, 3.36, 4.94, -0.1, 'pawn', 0.3], ['N', 3.2, 5.7, 2.86, 3.29, -0.1, 'led', 0.9], ['H', 0.1, 3, C3 + 0.26, G3 - 0.3, 0.05, 'blue', 0.3], ['flag', 0.02, 0.98, C3 + 0.52, C3 + 1.58, 0.02, 'video', 0.3], ['galf', 0.02, 0.98, C3 + 0.52, C3 + 1.58, 0.02, 'video', 0.3],
    ['inE', 12.6, 18.6, 3, 3.95, 0.05, 'gold', 0.3], ['inE', 12.8, 16, 0.3, 2.9, 0.05, 'jewels', 0.4], ['inE', 16.4, 19.4, 0.3, 2.9, 0.05, 'jewels', 0.4], ['inE', 1.2, 4.4, 0, 3, 0.05, 'shutter'], ['inE', 5, 8.6, 0, 3, 0.05, 'sprayed'], ['N', 17.8, 20.7, 0, 2.8, 0.05, 'tagged'],
  ],
  pictures: {
    gold: [430, 86, gold], jewels: [220, 160, jewels], pawn: [270, 180, pawn], shutter: [128, 110, shutter('#8b8982', '#6c6a65')], sprayed: [190, 164, shutter('#3f4a3e', '#2e372f', '#c98a2e', 23)], tagged: [190, 164, shutter('#7d7b75', '#5f5d59', '#2b2c34', 57)], video: plate(80, 88, '#191919', [['DVD', 0.32, 'plain', 27, '#e7d63a'], ['SHOP', 0.7, 'plain', 25, '#e7d63a']]),
    phones: [330, 170, (g, w, h) => { ground(g, w, h, '#dcb52a'); (g.fillStyle = '#c4302b'), g.fillRect(w * 0.52, 0, w * 0.48, h * 0.22), (g.fillStyle = '#16265e'), g.beginPath(), g.ellipse(w * 0.25, h * 0.3, w * 0.2, h * 0.15, -0.1, 0, 7), g.fill(), says(g, 'SAMSUNG', w * 0.25, h * 0.31, w * 0.34, 'plain', 23, '#fff'), (g.fillStyle = '#1a1a1c'), g.fillRect(w * 0.55, h * 0.3, w * 0.36, h * 0.2), says(g, 'SONY', w * 0.73, h * 0.41, w * 0.3, 'slab', 26, '#e8e8e6'), says(g, 'MOBILE SELL', w * 0.32, h * 0.64, w * 0.54, 'plain', 32, '#c4302b'); (g.fillStyle = '#3a3320'), g.fillRect(w * 0.1, h * 0.82, w * 0.72, 5); }],
    cases: [240, 200, shelves('#17191c', '#26282b', ['#d8dbd8', '#3f8fb5', '#e6e2d2', '#b94c7a', '#2f3136', '#8fb0b8', '#c9a23c'], 41)], led: plate(250, 42, '#150b0b', [['ΑΓΟΡΑ ΧΡΥΣΟΥ', 0.52, 'tech', 30, '#ff3d2e']]),
    // an address that nobody has to read
    blue: [200, 136, (g, w, h) => { ground(g, w, h, '#7f99b8'); for (let k = 0; k < 4; k++) (g.fillStyle = k % 2 ? '#8fa8c4' : '#a7b9cd'), g.fillRect(w * 0.25 * k, 0, w * 0.25 - 3, h); (g.fillStyle = '#eef2f5'); for (let k = 0; k < 9; k++) g.fillRect(w * (0.08 + k * 0.095), h * 0.42, w * 0.06, h * 0.13); g.fillRect(w * 0.08, h * 0.72, w * 0.3, 5), g.fillRect(w * 0.46, h * 0.72, w * 0.4, 5); }],
  },
  glows: [['N', 2, -1.5, 3.4, 2.8, 2.4, 1.5], ['N', 9, -1.5, 3.4, 2.4, 2.3, 1.9], ['N', 5.5, -1.5, 2.6, 2.8, 1.5, 0.7], ['E', 16, -1.5, 3.4, 2.8, 2.4, 1.5]],
};

// Hotel Parnon
const ROSE = 0xaa9b90, STEEL = 0x9a9b9b, COAL = 0x38363a, G4 = 5.8, F4 = 3, up4 = range(8).map((k) => G4 + k * F4);
const letters = (g, w, h) => { ground(g, w, h, '#4b4d50'); [...'HOTEL PARNON'].forEach((c, k) => says(g, c, w / 2, h * (0.05 + k * 0.082), w * 0.8, 'plain', w * 0.62, '#e4e6e6', 500)); };
const parnon = {
  name: 'chalkokondyli-septemvriou parnon', at: AT, seed: 10486, levels: 9, gf: G4, fh: F4, back: 0, first: 9, style: 5, paint: ROSE,
  // the crown at the left edge of 1114845922471704, and the spiky plant in the hedge of the terrace
  street: [['clear', 'W', -9.9, 7.8, 3.5, 'tree'], ['clear', 'W', 0, 3.2, 4.5, 'tree'], ['plane', 'W', -3.7, 3.9, 0.9], ['fan', 'N', 13, 3.4, 0.5]],
  ring: [[21.7, 18.2, 1], [22.5, 13.4, 1], [36.7, 15.9, 0], [35.8, 20.9, 2], [34, 20.5, 2], [32.9, 26.6, 0], [15.6, 23.6, 1], [16.7, 17.3, 1]],
  frames: { N: { wall: 1 }, A: { wall: 0 }, B: { wall: 7 }, W: { wall: 6 }, glassN: { wall: 7, from: [-0.1, 4.3], to: [5, 4.3] }, glassW: { wall: 7, from: [5, 4.3], to: [5, 0] }, east: { wall: 1, from: [14, 1.45], to: [14, 2.4] }, west: { wall: 1, from: [14.22, 2.4], to: [14.22, 1.45] }, south: { wall: 6, from: [0.32, 2.4], to: [0.32, 1.45] }, north: { wall: 6, from: [0.1, 1.45], to: [0.1, 2.4] } },
  storeys: { 0: [[4.866, 'blind']], 1: [[14.418, 'blind']], 6: [[6.395, 'blind']], 7: [[5.08, 'blind']] },
  plain: [['N', 0, null, -0.8, G4, 0, COAL], ['A', 0, null, -0.8, G4, 0, COAL], ['B', 0, null, -0.8, G4, 0, COAL], ['W', 0, null, -0.8, G4, 0, COAL]],
  panes: [
    ...up4.flatMap((y, k) => [['N', 0.6, 14.2, y, y + F4, 0.03, FRENCH, 0, 4, k + 1], ['W', 0.3, 6.2, y, y + F4, 0.03, FRENCH, 0, 2, k + 1], ['B', 2.1, 4.1, y + 0.15, y + 2.7, 0.04, LOUVRES, 0, 2, k + 1]]),
    ...range(4).flatMap((k) => [['N', 0.8 + k * 3.45, 3.6 + k * 3.45, 3.95, 5.4, 0.04, BIG, OFFICE, 2], ['N', 0.8 + k * 3.45, 3.6 + k * 3.45, 0.4, 2.8, 0.04, BIG, CAFE, 2]]), ['A', 0.4, 4.4, 3.95, 5.4, 0.04, BIG, OFFICE, 2], ['B', 0.4, 4.7, 4.3, 5.4, 0.04, BIG, OFFICE, 2], ['W', 0.4, 6, 3.95, 5.4, 0.04, BIG, OFFICE, 3], ['W', 0.4, 6, 0.4, 2.9, 0.04, BIG, CAFE, 3],
    ['glassN', 0.15, 4.95, 0.75, 3.1, 0.02, BIG, CAFE, 3], ['glassW', 0.15, 4.15, 0.75, 3.1, 0.02, BIG, CAFE, 2],
  ],
  boxes: [
    ...range(5).map((k) => ['N', Math.min(13.9, k * 3.45), Math.min(14.4, k * 3.45 + 0.6), -0.7, 5.5, 0, 0.25, COAL]), ['N', 0.6, 12.4, 2.95, 3.75, 0, 1.3, 0x55565a],
    ...up4.map((y) => ['B', 0, 5.08, y - 0.3, y + 0.12, 0, 0.14, STEEL]),
    ['glassN', -0.1, 5.05, -0.7, 0.7, -0.25, 0, 0x6b6660], ['glassW', 0, 4.3, -0.7, 0.7, -0.25, 0, 0x6b6660], ['B', 0, 5.1, 3.15, 4.05, 0, 4.45, 0xa7a59f],
    ['N', 14, 14.22, 8.4, 19.4, 1.46, 2.39, 0x4b4d50], ['W', 0.1, 0.32, 8.4, 19.4, 1.46, 2.39, 0x4b4d50],
  ],
  // two bands before each balcony, all round the corner
  sweeps: [...up4, G4 + 8 * F4].flatMap((y) => [[['N', 0.9], ['N'], ['A', 2.8]], [['W', 0.05], ['W', 6.3]]].flatMap((path) => [{ path, col: STEEL, profile: [[0, y - 0.32], [1.42, y - 0.32], [1.42, y + 0.1], [0, y + 0.12]] }, ...(y > 29 ? [] : [{ path, col: 0xb1b2b3, profile: [[1.28, y + 0.3], [1.4, y + 0.3], [1.4, y + 0.88], [1.28, y + 0.88], [1.28, y + 0.3]] }])])),
  hedges: [['N', 0.4, 13.6, 2.6, 0.9], ['N', 0.4, 13.6, 3.2, 0.95], ['glassW', 0.2, 4.2, 0.7, 0.8], ['glassN', 0.3, 4.8, 0.7, 0.8]],
  boards: [['N', 3.4, 9.2, 2.98, 3.72, 1.32, 'parnon', 0.6], ['east', 0, 0.95, 8.4, 19.4, 0.02, 'letters', 0.5], ['west', 0, 0.95, 8.4, 19.4, 0.02, 'letters', 0.5], ['south', 0, 0.95, 8.4, 19.4, 0.02, 'letters', 0.5], ['north', 0, 0.95, 8.4, 19.4, 0.02, 'letters', 0.5]],
  pictures: { parnon: plate(560, 72, '#55565a', [['HOTEL PARNON', 0.54, 'plain', 62, '#e9ebeb']]), letters: [64, 700, letters] },
  glows: [['N', 3, 1.5, 3, 2.6, 1.7, 1], ['N', 10, 1.5, 3, 2.6, 1.7, 1], ['glassW', 2, 0.8, 3, 2.7, 1.7, 0.9]],
};

// The block with the dots
const OCHRE = 0xb09b7a, LINEN = 0xd8d5cc, G5 = 8, F5 = 2.85, C5 = 5, BAY = 18.46 / 3, up5 = range(7).map((k) => G5 + k * F5), DOTS = '#f3cf15';
const face = (g, x, y, s) => { (g.fillStyle = DOTS), g.beginPath(), g.arc(x, y, s * 0.62, 0, 7), g.fill(), says(g, 'MON', x - s * 0.1, y - s * 0.38, s * 1.3, 'fat', s * 0.42, '#17171a'), says(g, 'KOOL', x + s * 0.04, y - s * 0.04, s * 1.4, 'fat', s * 0.42, '#17171a'); g.strokeStyle = '#17171a', g.lineWidth = s * 0.1; for (const d of [-0.22, 0.12]) g.beginPath(), g.arc(x + s * d, y + s * 0.32, s * 0.13, 0, 7), g.stroke(); says(g, 'R', x + s * 0.42, y + s * 0.32, s, 'fat', s * 0.38, '#17171a'), g.beginPath(), g.arc(x, y + s * 0.5, s * 0.22, 0.4, 2.7), g.stroke(); };
const dots = (list, holes, at) => (g, w, h) => { ground(g, w, h, '#f1f1ee'); for (const [x, y, q] of list) (g.fillStyle = DOTS), g.beginPath(), g.arc(w * x, h * y, h * q, 0, 7), g.fill(); if (holes) for (let x = 9; x < w; x += 17) for (let y = 9; y < h; y += 17) (g.fillStyle = '#4b4d50'), g.fillRect(x, y, 3, 3); if (at) face(g, w * at[0], h * at[1], h * at[2]); };
const spray = dice(5), freckles = range(26).map((k) => [0.03 + (k + 0.5 * spray()) / 27, 0.2 + 0.6 * spray(), 0.13 + 0.07 * spray()]);
const kool = {
  name: 'chalkokondyli-septemvriou kool', at: AT, seed: 10472, levels: 8, gf: G5, fh: F5, back: 0, first: 9, style: 5, paint: OCHRE,
  // the row by the kerb on 969318270959801, seen from one place only
  street: [['clear', 'W', 4, 3, 4.5, 'tree'], ['clear', 'W', 13, 3, 4.5, 'tree'], ['plane', 'W', 4, 2.8, 0.8], ['plane', 'W', 11.5, 2.8, 0.8]],
  ring: [[27.9, 25.8, 2], [27.3, 29.2, 2], [32.3, 30.1, 2], [32.9, 26.6, 2], [35.8, 27.1, 2], [34.2, 36.1, 2], [36.2, 36.5, 2], [34.4, 46, 0], [25.1, 44.3, 2], [25.9, 40, 2], [21.7, 39.3, 2], [21, 43.5, 0], [12.5, 41.8, 1], [15.6, 23.6, 0]],
  frames: { W: { wall: 12 }, back: { wall: 12, from: [0, -4], to: [18.46, -4] }, left: { wall: 12, from: [0.3, 0], to: [0.3, -4] }, right: { wall: 12, from: [18.2, -4], to: [18.2, 0] }, flag: { wall: 12, from: [6.1, 0.35], to: [6.1, 1.75] }, galf: { wall: 12, from: [6.2, 1.75], to: [6.2, 0.35] } },
  storeys: { 12: [[18.462, 'blind']] },
  plain: [['W', 0, null, C5, G5, 0, LINEN], ['back', 0, BAY, -0.4, C5, 0, 0xf0f0ec], ['back', BAY, null, -0.4, C5, 0, 0x8c8478], ['left', 0, null, -0.4, C5, 0, 0x3a3a3a], ['right', 0, null, -0.4, C5, 0, 0x9c9588]],
  panes: [
    // the windows stand in the middle of the bays on one floor and at their ends on the next
    ...up5.flatMap((y, k) => range(3).flatMap((b) => { const a = b * BAY + 0.35, z = (b + 1) * BAY; return k % 2 ? [['W', a, a + 1.6, y, y + F5, 0.03, FRENCH, 0, 1, k + 1], ['W', z - 1.7, z - 0.1, y, y + F5, 0.03, FRENCH, 0, 1, k + 1]] : [['W', (a + z) / 2 - 1.65, (a + z) / 2 + 1.65, y, y + F5, 0.03, FRENCH, 0, 2, k + 1]]; })),
    ['W', BAY + 0.5, 2 * BAY - 0.2, 5.75, 7.6, 0.03, BAND, 0, 4, 1], ['W', 2 * BAY + 0.5, 18.2, 5.75, 7.6, 0.03, BAND, 0, 4, 1], ['back', 4.1, 5.9, 0, 2.9, 0.04, DOOR], ['back', 11, 12.2, 0, 2.6, 0.04, DOOR], ['back', 13.2, 17.6, 0.2, 2.8, 0.04, BIG, BAKERY, 2],
  ],
  boxes: [
    ...range(4).map((k) => { const u = Math.min(18.08, k * BAY); return ['W', u, u + 0.38, 5.6, G5 + 7 * F5 + 0.1, 0, 0.32, LINEN]; }), ...up5.map((y) => ['W', 0.38, 18.1, y - 0.12, y + 0.14, 0, 0.24, 0xa99b84]), ['W', 0, 18.46, C5, 5.6, -0.05, 0.6, 0xb9b4a8],
    ['W', 0, 0.75, -0.7, C5, -0.8, -0.02, 0xf0f0ec], ['W', BAY - 0.2, BAY + 0.6, -0.7, C5, -0.8, -0.02, 0xf0f0ec], ['W', 2 * BAY - 0.2, 2 * BAY + 0.6, -0.7, C5, -0.8, -0.02, 0x4a4b4c], ['W', 17.8, 18.46, -0.7, C5, -0.8, -0.02, 0xc4beb0],
    ['W', 2 * BAY + 1.4, 2 * BAY + 5.4, 3.3, 4.9, -0.3, -0.16, 0xe9e7e0], ['flag', 0.02, 1.38, 6.6, 8.6, -0.08, -0.01, 0xcfc9b6],
    ...coolers([['W', 3.6, 11.2], ['W', 9.7, 8.3], ['W', 12.6, 11.2], ['W', 7, 14], ['W', 16.4, 16.9], ['W', 2, 19.7], ['W', 9.6, 22.5], ['W', 14.2, 14], ['W', 5, 22.5], ['W', 8.6, 6.3]]),
  ],
  rails: up5.flatMap((y, k) => range(3).flatMap((b) => { const a = b * BAY + 0.35, z = (b + 1) * BAY; return k % 2 ? [['W', a + 0.2, a + 1.5, y + 0.14, 0.75, 0.1, 'ornate', 0x9c5a3c], ['W', z - 1.6, z - 0.3, y + 0.14, 0.75, 0.1, 'ornate', 0x9c5a3c]] : [['W', (a + z) / 2 - 1.6, (a + z) / 2 + 1.6, y + 0.14, 0.75, 0.1, 'ornate', 0x9c5a3c]]; })),
  floors: [['W', [[0, 0], [18.46, 0], [18.46, -4], [0, -4]], C5, false, 0xd9d7d0]],
  sweeps: [{ path: [['W', 0], ['W']], col: 0x7a6d5c, profile: [[0, 27.75], [1.1, 28.1], [1.1, 28.4], [0, 28.45]] }],
  boards: [
    ['W', 0.45, BAY - 0.05, 5.65, 7.8, 0.05, 'wall', 0.1], ['W', 0.75, BAY - 0.2, C5 + 0.03, 5.55, 0.63, 'freckles', 0.1], ['W', 0.05, 0.7, 0.4, 4.9, 0, 'post', 0.1], ['back', 0.5, 3.8, 0, 2.9, 0.05, 'teal'], ['back', 0.5, 3.8, 2.95, 4.85, 0.05, 'kool', 0.3], ['back', 3.95, 6.1, 2.95, 4.6, 0.05, 'photo', 0.3], ['W', BAY - 0.15, BAY + 0.55, 0.9, 3.4, 0, 'poster', 0.1],
    ['W', BAY + 0.7, 2 * BAY - 0.3, C5 + 0.03, 5.55, 0.63, 'agency', 0.2], ['back', 7, 10.6, 0, 3, 0.05, 'sprayed'], ['W', 2 * BAY + 1.42, 2 * BAY + 5.38, 3.32, 4.88, -0.13, 'lucky', 0.2], ['flag', 0.05, 1.35, 6.65, 8.55, 0.02, 'tickets', 0.1], ['galf', 0.05, 1.35, 6.65, 8.55, 0.02, 'tickets', 0.1],
  ],
  pictures: {
    wall: [480, 180, dots([[0.08, 0.1, 0.16], [0.36, 0.26, 0.17], [0.16, 0.86, 0.2], [0.58, 0.76, 0.18]], true, [0.86, 0.5, 0.36])], freckles: [500, 48, dots(freckles.map(([x, y, q]) => [x, y, q * 1.4]))], post: [60, 420, dots(range(22).map((k) => [0.25 + 0.5 * ((k * 7) % 5) / 4, 0.03 + k / 23, 0.018]))],
    teal: [200, 176, shutter('#2c5651', '#1c3735', '#3a8a8c', 77)], kool: [330, 190, dots([[0.1, 0.62, 0.2], [0.42, 0.45, 0.2], [0.7, 0.9, 0.17]], false, [0.84, 0.5, 0.3])],
    photo: [220, 165, (g, w, h) => { ground(g, w, h, '#f2f1ee'); (g.fillStyle = '#cfd0d0'), g.fillRect(0, 0, w, h * 0.38), (g.fillStyle = '#c3302b'), g.beginPath(), g.moveTo(w * 0.4, 0), g.lineTo(w * 0.66, 0), g.lineTo(w * 0.53, h * 0.36), g.fill(), g.beginPath(), g.moveTo(w * 0.08, h * 0.62), g.lineTo(w * 0.24, h * 0.44), g.lineTo(w * 0.27, h * 0.6), g.lineTo(w * 0.2, h * 0.72), g.fill(), says(g, 'DAYFOX', w * 0.62, h * 0.57, w * 0.64, 'plain', 34, '#1d1d20'), says(g, 'PHOTO', w * 0.64, h * 0.81, w * 0.5, 'plain', 28, '#c3302b', 400); }],
    poster: [70, 250, (g, w, h) => { ground(g, w, h, '#e0693a'); says(g, 'DAYFOX', w / 2, h * 0.07, w * 0.9, 'plain', 15, '#1d1d20'), says(g, 'PHOTO', w / 2, h * 0.14, w * 0.8, 'plain', 13, '#fff'); for (let k = 0; k < 4; k++) (g.fillStyle = '#f3e9e0'), g.fillRect(w * 0.15, h * (0.26 + k * 0.18), w * 0.7, 4), (g.fillStyle = '#5b4a44'), g.fillRect(w * 0.25, h * (0.3 + k * 0.18), w * 0.2, h * 0.07), g.fillRect(w * 0.55, h * (0.3 + k * 0.18), w * 0.2, h * 0.07); }],
    agency: plate(500, 50, '#d9dbe0', [['ECONOMY TRAVEL AGENCY', 0.52, 'plain', 32, '#2a2f55']]), sprayed: [240, 200, shutter('#b9b6ae', '#98958d', '#c5302f', 131)],
    lucky: [380, 150, (g, w, h) => { ground(g, w, h, '#ece9e2'); says(g, 'L', w * 0.1, h * 0.28, 60, 'slab', 66, '#b72c2c'), says(g, 'UCKY', w * 0.3, h * 0.24, w * 0.34, 'plain', 38, '#b72c2c'), says(g, 'TRAVEL', w * 0.52, h * 0.52, w * 0.5, 'plain', 38, '#b72c2c'); (g.fillStyle = '#3f78b4'), g.beginPath(), g.moveTo(w * 0.04, h * 0.82), g.lineTo(w * 0.14, h * 0.68), g.lineTo(w * 0.94, h * 0.68), g.lineTo(w * 0.94, h * 0.95), g.lineTo(w * 0.14, h * 0.95), g.fill(), says(g, 'ΕΙΣΙΤΗΡΙΑ', w * 0.54, h * 0.82, w * 0.7, 'plain', 32, '#fff'); }],
    tickets: plate(130, 190, '#d3cdb9', [['ΕΚΔΟΣΗ', 0.3, 'plain', 27, '#5b574d'], ['ΕΙΣΙΤΗΡΙΩΝ', 0.52, 'plain', 25, '#5b574d']]),
  },
  glows: [['W', 5, -2, 3, 2.3, 2.3, 2.2], ['W', 15, -2, 3, 2.5, 2.1, 1.6]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '15_22': { 16848: electric, 10909: hotel, 10924: offices, 10486: parnon, 10472: kool } };
