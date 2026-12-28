// Αιόλου with Κολοκοτρώνη. Measured on Mapillary 1365719975350751, 630352406835359, 1171745081835493, 1191343879120651, 1192070929052701, 1246849573923817, 1260531062585206, 1365501778926719 and 1545745246692419 (December 2025).
// The restaurant's house and the long office block stand on pillars, so their shops hang on frames of their own behind them.
import { BIG, CAFE, CLOTHES, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [-601, -260];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const span = (ring, i) => { const a = ring[i], b = ring[(i + 1) % ring.length]; return Math.hypot(a[0] - b[0], a[1] - b[1]); };
const blind = (ring, ...walls) => Object.fromEntries(walls.map((i) => [i, [[span(ring, i), 'blind']]]));
const up = (n) => Array.from({ length: n }, (_, k) => k);
const scribble = (g, x, y, w, h, col, seed, wide = 5) => {
  const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = wide), (g.lineJoin = 'round'), g.beginPath(), g.moveTo(x, y + h / 2);
  for (let k = 1; k < 15; k++) g.quadraticCurveTo(x + (w * (k - r())) / 14, y + h * r(), x + (w * k) / 14, y + h * r()); g.stroke();
};
const cooler = (f, u, y, o = 0) => ['' + f, u, u + 0.85, y, y + 0.6, o, o + 0.36, 0xd3d1ca];

// ---- the restaurant on pillars
const CREAM = 0xd8cfb8, PIER = 0xe4e0d6;
const wagaRing = [[11.7, -21.3, 0], [15.8, -23.3, 2], [18.2, -15.7, 2], [20.5, -16.2, 0], [22.8, -13.4, 0], [21.8, -11.1, 0], [20.8, -2, 1], [1.8, -4.2, 1], [2.5, -8, 1], [-0.5, -8.5, 1], [1.3, -17.7, 2], [1.5, -18.1, 0], [13.1, -16.6, 2]];
function wagamama(g, w, h) {
  ground(g, w, h, '#15171a'); (g.fillStyle = '#e9e6df'), g.fillRect(w * 0.77, h * 0.2, w * 0.2, h * 0.8), (g.fillStyle = '#15171a'), g.fillRect(w * 0.86, h * 0.62, w * 0.03, h * 0.16);
  (g.fillStyle = '#2a2521'), g.fillRect(w * 0.04, h * 0.24, w * 0.68, h * 0.3), g.fillRect(w * 0.04, h * 0.62, w * 0.68, h * 0.38);
  const r = dice(9); (g.fillStyle = '#ffb45c'); for (let k = 0; k < 16; k++) g.fillRect(w * (0.08 + 0.58 * r()), h * (0.28 + 0.16 * r()), 16, 3);
  for (let k = 0; k < 9; k++) g.fillRect(w * (0.08 + 0.58 * r()), h * (0.68 + 0.1 * r()), 5, 5);
  (g.fillStyle = '#0c0d0f'); for (const x of [0.02, 0.36, 0.71]) g.fillRect(w * x, h * 0.2, 7, h * 0.8); g.fillRect(0, h * 0.54, w * 0.77, h * 0.08);
  says(g, 'wagamama', w * 0.4, h * 0.582, w * 0.3, 'plain', h * 0.05, '#e9e6df');
  (g.fillStyle = '#1d1f22'), g.fillRect(0, 0, w, h * 0.2), says(g, 'wagamama', w * 0.46, h * 0.115, w * 0.72, 'plain', h * 0.13, '#f4f2ee');
  (g.fillStyle = '#d0282e'), g.beginPath(); for (let k = 0; k < 10; k++) { const a = (k * Math.PI) / 5 - Math.PI / 2, q = k % 2 ? 3 : 8; g.lineTo(w * 0.5 + q * Math.cos(a), h * 0.028 + 3 + q * Math.sin(a)); } g.fill();
}
function falafel(g, w, h) {
  ground(g, w, h, '#cfc8b4'); (g.strokeStyle = '#b5ad98'), (g.lineWidth = 2), g.strokeRect(4, 4, w - 8, h - 8);
  says(g, 'Luxury', w * 0.5, h * 0.2, w * 0.5, 'brush', h * 0.24, '#3c8a3a'), says(g, 'FALAFEL', w * 0.5, h * 0.48, w * 0.6, 'plain', h * 0.22, '#3c8a3a', 800), says(g, 'LAHMAJOUN', w * 0.5, h * 0.76, w * 0.7, 'plain', h * 0.22, '#3c8a3a', 800);
}
const roller = (col, dark, tag) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2); if (tag) scribble(g, w * 0.1, h * 0.35, w * 0.8, h * 0.4, tag, 31, 6); };
function painted(g, w, h) {
  ground(g, w, h, '#c9c3b4'), scribble(g, w * 0.08, h * 0.5, w * 0.8, h * 0.28, '#c8551f', 5, 16), scribble(g, w * 0.08, h * 0.5, w * 0.8, h * 0.28, '#2b2624', 5, 4), scribble(g, w * 0.1, h * 0.38, w * 0.7, h * 0.08, '#2a2d38', 12, 3);
}
const Wy = up(6).map((k) => 4.9 + 2.95 * k);
const waga = {
  name: 'aiolou-kolokotroni restaurant', at: AT, seed: 21761, levels: 7, gf: 4.9, fh: 2.95, back: 0, first: 1, paint: CREAM, slab: [0.2, 0xd2c9b4], worn: 0.3,
  ring: wagaRing,
  frames: { S: { wall: 6 }, C: { wall: 7 }, R: { wall: 8 }, W: { wall: 9 }, A: { wall: 6, from: [0, -3.8], to: [19.11, -3.8] }, end: { wall: 6, from: [19.11, -3.8], to: [19.11, 0] } },
  storeys: blind(wagaRing, 6, 7, 8, 9),
  plain: [['W', 0, 4.4, -0.8, 4.9, 0, 0xb9b2a0], ['W', 4.4, null, -0.8, 4.9, 0, 0x1c1e21], ['R', 0, null, -0.8, 4.9, 0, 0x26282a], ['A', 0, null, -0.8, 4.9, 0, 0xc6bfae], ['end', 0, null, -0.8, 4.9, 0, 0xcfc8b7]],
  panes: [
    ...Wy.flatMap((y, k) => [['W', 0.5, 8.9, y + 0.95, y + 2.6, 0.04, BIG, OFFICE, 6, k + 1], ['C', 0.3, 3.6, y + 0.95, y + 2.6, 0.04, BIG, OFFICE, 2, k + 1], ['S', 0.4, 9.2, y + 0.95, y + 2.6, 0.04, BIG, OFFICE, 6, k + 1], ['S', 9.7, 18.6, y + 0.95, y + 2.6, 0.04, BIG, OFFICE, 6, k + 1]]),
    ['R', 0.4, 2.7, 0.1, 4.2, 0.05, BIG, CAFE], ['A', 0.4, 8.4, 0.1, 3.6, 0.05, BIG, CAFE, 3], ['A', 9, 14.6, 0.5, 3.4, 0.05, BIG, SMALL, 2],
  ],
  boxes: [
    ['W', 8.5, 9.34, -0.8, 4.9, 0, 0.16, PIER], ['C', 3.35, 3.88, -0.8, 4.9, -0.55, 0, PIER],
    ...[4.6, 9.2, 13.8, 18.4].map((u) => ['S', u, u + 0.7, -0.8, 4.9, -0.7, 0, 0xdccda6]),
    ['S', 0, 19.11, 4.55, 4.9, -0.3, 0, 0xdcd6c6], ['C', 0, 3.88, 4.55, 4.9, -0.3, 0, 0xdcd6c6],
    ...Wy.flatMap((y) => [['W', 0, 9.36, y - 0.1, y + 0.5, 0, 0.35, CREAM], ['C', 0, 3.88, y - 0.09, y + 0.49, 0, 0.34, CREAM], ['S', 0, 19.11, y - 0.08, y + 0.48, 0, 0.3, 0xe0dacb]]),
    ...[[0, 1.2], [1, 6.2], [2, 3], [3, 7.1], [4, 2.1]].map(([k, u]) => cooler('W', u, Wy[k] + 0.52, 0.02)), ...[[0, 14.2], [1, 5], [2, 11.4], [3, 16], [4, 7]].map(([k, u]) => cooler('S', u, Wy[k] + 0.5, 0.02)),
  ],
  floors: [['S', [[0, 0], [19.11, 0], [19.11, -3.85], [0, -3.85]], 4.88, false, 0xc9c4b8]],
  cloths: [['W', 0.2, 4.3, 2.65, 0.8, 0.45, 0xe0682a]],
  boards: [['W', 0.1, 4.35, 2.7, 4.75, 0.05, 'aiolou-kolokotroni falafel', 0.05], ['W', 0.2, 1.5, 0, 2.6, 0.05, 'aiolou-kolokotroni green'], ['W', 1.6, 4.3, 0, 2.6, 0.05, 'aiolou-kolokotroni pale roller'], ['W', 4.5, 8.5, 0, 4.7, 0.06, 'aiolou-kolokotroni wagamama', 0.4], ['A', 15.2, 18.6, 0, 3.6, 0.05, 'aiolou-kolokotroni painted']],
  pictures: {
    'aiolou-kolokotroni wagamama': [440, 517, wagamama], 'aiolou-kolokotroni falafel': [430, 207, falafel], 'aiolou-kolokotroni pale roller': [150, 146, roller('#cfc8b8', '#a59e8e')],
    'aiolou-kolokotroni green': [90, 180, (g, w, h) => { ground(g, w, h, '#79b678'); (g.fillStyle = '#23302a'), g.fillRect(w * 0.45, h * 0.12, w * 0.45, h * 0.4), (g.fillStyle = '#a8aaa4'), g.fillRect(4, h * 0.15, w * 0.36, h * 0.3); }],
    'aiolou-kolokotroni painted': [280, 296, painted],
  },
  street: [['clear', 'S', -1.9, 11.7, 1.8, 'tree'], ['orange', 'S', 14.4, 1.5, 1.1], ['orange', 'S', 8.3, 1.5, 1], ['orange', 'W', 3.6, 2.3, 0.8], ['planter', 'W', 5, 1.2], ['planter', 'W', 8.9, 1.2], ['planter', 'S', 2.6, 0.7], ['bollard', 'S', 1.4, 2.2], ['bollard', 'S', 11.4, 1.6]],
  glows: [['W', 6.5, 1.2, 3.4, 2.8, 2.2, 1.4], ['A', 4.4, 1.4, 3.2, 3.6, 2, 1.1]],
};

// ---- the tie shop on the corner of the side street
const OCHRE = 0xd3bc92, WINE = 0x3c1719;
const tieRing = [[17.8, 18.9, 1], [9.1, 6.7, 1], [10.9, 4.5, 1], [22.6, 5.8, 0], [25.1, 16.7, 2]];
const wine = (wide, a, z, text, under) => (g, w, h) => { // a, z: metres of the show window
  const m = w / wide; ground(g, w, h, '#3c1719'); (g.fillStyle = '#481c1f'), g.fillRect(0, 0, w, h * 0.27), (g.fillStyle = '#331114'), g.fillRect(0, h * 0.27, w, 5);
  says(g, text, w / 2, h * 0.1, w * 0.8, 'slab', h * 0.085, '#d9bd84'); if (under) says(g, under, w / 2, h * 0.195, w * 0.5, 'slab', h * 0.05, '#c9a76c');
  const x = a * m, b = (z - a) * m, y = h * 0.29, t = h * 0.63; const f = g.createLinearGradient(0, y, 0, y + t); f.addColorStop(0, '#a87c36'), f.addColorStop(0.35, '#4d3a22'), f.addColorStop(1, '#2a1f17'), (g.fillStyle = f), g.fillRect(x, y, b, t);
  const r = dice(23); for (let k = 0; k < b / 9; k++) (g.fillStyle = ['#7b1f2c', '#23365f', '#2f5b46', '#c9b277', '#51306b', '#e4ded0'][k % 6]), g.fillRect(x + 4 + k * 9, y + t * (0.66 + 0.1 * r()), 6, t * 0.2);
  (g.fillStyle = '#efe9db'); for (let c = 0; c < 5; c++) for (let k = 0; k < 14 - 2 * (c % 3); k++) g.beginPath(), g.ellipse(x + b * (0.38 + c * 0.055), y + t * (0.05 + 0.036 * k), b * 0.02, t * 0.011, 0, 0, 7), g.fill();
  (g.strokeStyle = '#2c1012'), (g.lineWidth = 6), g.strokeRect(x, y, b, t);
};
function opap(g, w, h) {
  ground(g, w, h, '#1587c9'); says(g, 'ΟΠΑΠ', w * 0.2, h * 0.45, w * 0.3, 'plain', h * 0.5, '#f4f8fa', 800), (g.fillStyle = '#cfe6f2'), g.fillRect(w * 0.03, h * 0.8, w * 0.66, 4), (g.fillStyle = '#0f6fae'), g.fillRect(w * 0.73, 0, w * 0.27, h);
  const x = w * 0.865, y = h * 0.52; (g.strokeStyle = '#1b3f86'), (g.lineWidth = 8), g.beginPath(), g.moveTo(x - 30, y - 24), g.lineTo(x + 26, y + 28), g.moveTo(x + 30, y - 24), g.lineTo(x - 26, y + 28), g.stroke();
  [['#e23b30', -32, -26], ['#f2c230', 32, -26], ['#e23b30', -28, 30], ['#f08a24', 28, 30], ['#3fa04a', 0, -30]].forEach(([c, a, b]) => ((g.fillStyle = c), g.beginPath(), g.arc(x + a, y + b, 8, 0, 7), g.fill()));
}
function betting(g, w, h) {
  ground(g, w, h, '#8f9294'); (g.fillStyle = '#12161c'), g.fillRect(w * 0.1, h * 0.04, w * 0.86, h * 0.96), (g.fillStyle = '#8f9294'), g.fillRect(0, h * 0.82, w * 0.66, h * 0.18);
  const r = dice(41); for (let k = 0; k < 14; k++) (g.fillStyle = ['#d8332c', '#e9b52c', '#2d7fc4', '#3f9c4a'][k % 4]), g.beginPath(), g.arc(w * (0.16 + 0.44 * r()), h * (0.2 + 0.55 * r()), 7, 0, 7), g.fill();
  (g.fillStyle = '#2a4fae'), g.fillRect(w * 0.74, h * 0.2, w * 0.16, h * 0.24), (g.fillStyle = '#6f7376'), g.fillRect(w * 0.66, h * 0.04, 6, h * 0.96);
}
const Ty = up(3).map((k) => 4.6 + 3.05 * k);
const ties = {
  name: 'aiolou-kolokotroni ties', at: AT, seed: 27053, levels: 5, gf: 4.6, fh: 3.05, back: 1, first: 1, paint: OCHRE, slab: [0.2, 0xc9b186], worn: 0.25,
  ring: tieRing,
  frames: { W: { wall: 0 }, F: { wall: 1 }, N: { wall: 2 } },
  storeys: blind(tieRing, 0, 1, 2),
  plain: [['W', 0, 5.6, -0.8, 4.6, 0, WINE], ['W', 5.6, null, -0.8, 4.6, 0, 0x857a68], ['F', 0, null, -0.8, 4.6, 0, WINE], ['N', 0, 7.6, -0.8, 4.6, 0, 0xc2a97c], ['N', 7.6, null, -0.8, 4.6, 0, WINE]],
  panes: [
    ...Ty.flatMap((y, k) => [...[2.4, 5.2, 7.8, 10.2].map((u) => ['N', u, u + 1.15, y + 0.15, y + 2.4, 0.04, WINDOW, 0, 1, k + 1]), ['F', 0.85, 2, y + 0.15, y + 2.4, 0.04, WINDOW, 0, 1, k + 1], ...[1, 4, 7.4, 10.4, 13].map((u) => ['W', u, u + 1.2, y + 0.15, y + 2.4, 0.04, WINDOW, 0, 1, k + 1])]),
    ['N', 2.1, 3.4, 0, 2.7, 0.05, DOOR], ['W', 6.4, 9.6, 0.4, 3.2, 0.05, BIG, SMALL, 2],
  ],
  boxes: [
    ...Ty.flatMap((y) => [['N', 1.9, 11.83, y - 0.12, y + 0.4, 0, 0.95, 0xcdb487], ['F', -0.3, 3.12, y - 0.11, y + 0.39, 0, 0.93, 0xcdb487], ['W', 0, 5.6, y - 0.12, y + 0.4, 0, 0.95, 0xcdb487]]),
    ['N', 1.85, 2.08, -0.8, 2.95, 0, 0.1, 0xd9ccb0], ['N', 3.42, 3.65, -0.8, 2.95, 0, 0.1, 0xd9ccb0], ['N', 1.85, 3.65, 2.95, 3.2, 0, 0.14, 0xd9ccb0], ['N', 3.75, 7.6, 3.95, 4.45, 0, 0.12, 0x9a9c9b],
    cooler('N', 4.1, 9.7), ['N', 0.95, 1.07, -0.6, 13.7, 0.02, 0.14, 0xd9cba9],
  ],
  rails: Ty.flatMap((y) => [['N', 1.95, 11.83, y + 0.4, 0.5, 0.9, 'bars', 0x34302c], ['F', -0.3, 3.12, y + 0.4, 0.5, 0.88, 'bars', 0x34302c], ['W', 0, 5.55, y + 0.4, 0.5, 0.9, 'bars', 0x34302c]]),
  boards: [
    ['N', 3.75, 7.6, 3.05, 3.92, 0.3, 'aiolou-kolokotroni opap', 0.7], ['N', 3.75, 7.6, 0, 3.02, 0.06, 'aiolou-kolokotroni betting', 0.3],
    ['N', 7.65, 11.8, 0, 4.4, 0.06, 'aiolou-kolokotroni ties north', 0.3], ['F', 0.03, 2.79, 0, 4.4, 0.06, 'aiolou-kolokotroni ties corner', 0.3], ['W', 0.03, 5.55, 0, 4.4, 0.06, 'aiolou-kolokotroni ties side', 0.25], ['W', 10.2, 14.4, 0, 3.4, 0.06, 'aiolou-kolokotroni brown roller'],
  ],
  pictures: {
    'aiolou-kolokotroni opap': [420, 95, opap], 'aiolou-kolokotroni betting': [308, 242, betting], 'aiolou-kolokotroni ties north': [436, 462, wine(4.15, 0.2, 3.3, 'ΓΡΑΒΑΤΕΣ', 'Cravates')], 'aiolou-kolokotroni ties corner': [260, 414, wine(2.76, 0.2, 2.56, 'Cravates')],
    'aiolou-kolokotroni ties side': [440, 350, wine(5.52, 2, 5, 'ΓΡΑΒΑΤΕΣ')], 'aiolou-kolokotroni brown roller': [180, 146, roller('#6b6257', '#4b443c', '#a9a59b')],
  },
  street: [...[0.6, 3.9, 7.2, 11].map((u) => ['bollard', 'N', u, 1.7])],
  glows: [['N', 9.4, 1.2, 3.2, 2.6, 2, 1.4], ['N', 5.6, 1.2, 3, 2.4, 1.6, 1.8], ['F', 1.4, 1.1, 3, 2.2, 1.9, 1.3]],
};

// ---- the office block with ribbon windows and marble under them
const WHITE = 0xcfc9bc, MARBLE = 0x7d858a, STONE = 0x4a4844;
const officeRing = [[9.1, 28.7, 2], [5.4, 29.8, 2], [5.2, 30.9, 2], [4.4, 30.8, 2], [4, 34.1, 2], [-7.9, 32.5, 1], [-4.6, 14.9, 1], [-1.6, 15.2, 1], [-0.8, 11.3, 1], [8.4, 12.4, 1], [17.7, 25.3, 0], [10.6, 30.6, 2]];
const Oy = up(6).map((k) => 5 + 2.95 * k);
const sides = [['W', 17.97, 12], ['R', 2.98, 2], ['Q', 4.02, 3], ['N', 9.26, 7], ['E', 15.97, 11]];
const office = {
  name: 'aiolou-kolokotroni offices', at: AT, seed: 11209, levels: 7, gf: 5, fh: 2.95, back: 0, first: 1, paint: WHITE, slab: [0.2, WHITE], worn: 0.35,
  ring: officeRing,
  frames: { W: { wall: 5 }, R: { wall: 6 }, Q: { wall: 7 }, N: { wall: 8 }, E: { wall: 9 } },
  storeys: blind(officeRing, 5, 6, 7, 8, 9),
  plain: sides.flatMap(([f]) => [[f, 0, null, -0.8, 5, 0, 0x2a2927], ...Oy.map((y) => [f, 0.35, sides.find((s) => s[0] === f)[1] - 0.35, y + 0.55, y + 1.25, 0.03, MARBLE])]),
  panes: [
    ...sides.flatMap(([f, long, n]) => Oy.map((y, k) => [f, 0.35, long - 0.35, y + 1.25, y + 2.9, 0.04, BIG, OFFICE, n, k + 1])),
    ['W', 1.2, 5.2, 0.1, 3.8, 0.05, BIG, SMALL, 2], ['W', 6, 10.4, 0.1, 3.8, 0.05, BIG, CAFE, 2], ['W', 11.2, 16.8, 0.1, 3.8, 0.05, BIG, CAFE, 3], ['Q', 0.6, 3.4, 0.1, 3.6, 0.05, BIG, OFFICE], ['N', 0.7, 2.6, 0, 2.7, 0.05, DOOR], ['E', 9, 14.6, 0.3, 3.6, 0.05, BIG, SMALL, 3],
  ],
  boxes: [
    ...sides.flatMap(([f, long], j) => [...Oy.map((y, k) => [f, 0, long, y - 0.05 * !k, y + 0.55 - 0.004 * j, 0, 0.14 - 0.004 * j, WHITE]), [f, 0, 0.35, 5, 22.7, 0, 0.12 - 0.004 * j, WHITE], [f, long - 0.35, long, 5, 22.7, 0, 0.12 - 0.004 * j, WHITE]]),
    ...[0, 5.4, 10.6, 17.4].map((u) => ['W', u, u + 0.57, -0.8, 4.95, 0, 0.3, STONE]), ...[0, 2.9, 8.7].map((u) => ['N', u, u + 0.56, -0.8, 4.95, 0, 0.3, STONE]), ['Q', 3.46, 4.02, -0.8, 4.95, 0, 0.28, STONE], ...[0, 7.8, 15.4].map((u) => ['E', u, u + 0.57, -0.8, 4.95, 0, 0.2, STONE]),
    ...Oy.slice(1).flatMap((y, k) => [...[1.2, 4.6, 7.7, 11.6].map((u) => cooler('W', u + 0.4 * (k % 3), y + 0.35, 0.13)), ...[1.6, 6.2].map((u) => cooler('N', u + 0.5 * (k % 2), y + 0.35, 0.13))]),
  ],
  rails: [['N', 3.6, 8.6, 0, 2.6, 0.12, 'bars', 0x5c5a55]],
  cloths: [['W', 5.8, 16.9, 3.95, 2.6, 0.5, 0x35332f]],
  boards: [], pictures: {},
  street: [['orange', 'N', 5.9, 2, 1.3], ['orange', 'W', 8, 3.2, 1.2], ['bush', 'W', 3.4, 1.4, 0.7], ['planter', 'W', 13, 3]],
  glows: [['W', 11, 1.6, 3.4, 5, 2, 1]],
};

// ---- the optician and the restaurant with the big awning
const PLASTER = 0xd9d0bf, BLACK = 0x1f1f20, AWNING = 0xcfc4b0;
const eyeRing = [[-11, -1.7, 1], [-12.8, 8.1, 0], [-18.1, 6.4, 2], [-17.7, 5.2, 2], [-26.2, 2.5, 2], [-26.6, 3.7, 0], [-31.8, 2, 2], [-28, -6.4, 0]];
function eye(g, w, h) {
  ground(g, w, h, '#17181a'); says(g, 'ματάκιας', w * 0.72, h * 0.72, w * 0.4, 'plain', h * 0.3, '#f1f0ec', 800);
  const x = w * 0.7, y = h * 0.34; (g.fillStyle = '#f0c22d'); for (let k = -2; k <= 2; k++) g.fillRect(x + k * 9 - 3, y - 24 + Math.abs(k) * 4, 6, 20); g.beginPath(), g.arc(x, y, 18, 0, 7), g.fill(), (g.fillStyle = '#2b7fc2'), g.beginPath(), g.arc(x, y, 10, 0, 7), g.fill(), (g.fillStyle = '#10151c'), g.beginPath(), g.arc(x, y, 5, 0, 7), g.fill();
}
const beams = (g, w, h) => { ground(g, w, h, '#cfc4b0'); (g.fillStyle = '#26231f'); for (let k = 0; k <= 6; k++) g.fillRect((k * (w - 9)) / 6, 0, 9, h); };
const cabinet = (g, w, h) => { ground(g, w, h, '#26302f'), (g.strokeStyle = '#151b1a'), (g.lineWidth = 4), g.strokeRect(3, 3, w - 6, h - 6), g.strokeRect(w / 2, 3, 1, h - 6); for (let k = 0; k < 4; k++) scribble(g, w * 0.1, h * (0.15 + 0.18 * k), w * 0.75, h * 0.13, '#b9c0bb', 50 + k, 2.5); };
const Ey = up(5).map((k) => 4.2 + 2.75 * k);
const eyes = {
  name: 'aiolou-kolokotroni optician', at: AT, seed: 21925, levels: 6, gf: 4.2, fh: 2.75, back: 0, first: 1, paint: PLASTER, slab: [0.2, 0xd2c8b6],
  ring: eyeRing, frames: { E: { wall: 0 } }, storeys: blind(eyeRing, 0),
  plain: [['E', 0, null, -0.8, 4.2, 0, 0xd6d0c4]],
  panes: [...Ey.flatMap((y, k) => [['E', 0.4, 2, y + 0.1, y + 2.3, 0.04, WINDOW, 0, 1, k + 1], ['E', 2.7, 3.8, y + 0.7, y + 2.3, 0.04, WINDOW, 0, 1, k + 1], ['E', 4.1, 5.2, y + 0.7, y + 2.3, 0.04, WINDOW, 0, 1, k + 1], ['E', 5.9, 7.6, y + 0.1, y + 2.3, 0.04, WINDOW, 0, 1, k + 1]]), ['E', 0.25, 2.7, 0.1, 2.9, 0.05, SHOP, SMALL], ['E', 2.9, 4, 0, 2.7, 0.05, DOOR], ['E', 4.7, 7.7, 0, 3.1, 0.05, BIG, CAFE, 2]],
  boxes: [
    ...Ey.flatMap((y) => [['E', 0, 2.3, y - 0.1, y + 0.1, 0, 1, 0xd2c8b6], ['E', 5.6, 7.9, y - 0.1, y + 0.1, 0, 1, 0xd2c8b6], ['E', 5.6, 5.72, y + 0.1, y + 2.65, 0, 0.96, 0xaaa496], ['E', 7.78, 7.9, y + 0.1, y + 2.65, 0, 0.96, 0xaaa496], ['E', 2.18, 2.3, y + 0.1, y + 2.65, 0, 0.96, 0xaaa496]]),
    cooler('E', 0.9, 4.32, 1.02), cooler('E', 2.6, 4.3), ['E', 4.15, 4.6, -0.8, 4.1, 0, 0.15, 0xe2ded4], ['E', 7.8, 8.4, -0.8, 4.1, 0, 0.15, 0xe2ded4], ['E', 0, 4.45, 3, 4.02, 0, 0.42, BLACK],
    ['E', 4.7, 9.95, 3.02, 3.16, 3.94, 4.06, BLACK], ['E', 4.7, 4.84, -0.1, 3.02, 3.92, 4.06, BLACK], ['E', 9.8, 9.94, -0.1, 3.02, 3.92, 4.06, BLACK],
  ],
  rails: [...Ey.flatMap((y) => [['E', 0, 2.18, y + 0.1, 0.9, 0.95, 'glass', 0xc4cdc6], ['E', 5.72, 7.78, y + 0.1, 0.9, 0.95, 'glass', 0xc4cdc6]]), ['E', 4.9, 9.8, 0, 1.1, 4, 'glass', 0x2a2826]],
  cloths: [['E', 4.7, 9.95, 3.75, 4, 0.55, AWNING]],
  boards: [['E', 0.02, 4.43, 3.02, 4, 0.44, 'aiolou-kolokotroni eye', 0.5], ['E', 4.7, 9.95, 3.22, 3.74, 0, 'aiolou-kolokotroni beams', 0, 'cloth'], ['E', 8.5, 9.7, 0, 2, 0.17, 'aiolou-kolokotroni cabinet']],
  pictures: { 'aiolou-kolokotroni eye': [440, 98, eye], 'aiolou-kolokotroni beams': [320, 200, beams], 'aiolou-kolokotroni cabinet': [120, 200, cabinet] },
  street: [['clear', 'E', 4.6, 4.1, 1.8, 'tree'], ['clear', 'E', 2.9, 11.1, 1.8, 'tree'], ['mulberry', 'E', 3.6, 5.4, 1.25], ['planter', 'E', 5.2, 4.6], ['planter', 'E', 7.4, 4.6]],
  glows: [['E', 7.2, 2, 2.9, 4, 2, 1.3], ['E', 1.6, 1.1, 2.8, 2, 1.8, 1.1]],
};

// ---- the long glass front over the arcade
const GREY = 0xbcb8ad, STEEL = 0x8c9290;
const longRing = [[-11, -1.7, 0], [-28, -6.4, 2], [-24.4, -14.8, 1], [-17.8, -26.9, 1], [-8.5, -33.4, 2], [-5, -31.9, 1]];
const shopfront = (seed, col) => (g, w, h) => {
  ground(g, w, h, '#1b1d1e'); (g.fillStyle = '#2b2925'), g.fillRect(5, h * 0.24, w - 10, h * 0.73); const r = dice(seed);
  for (let k = 0; k < 40; k++) (g.fillStyle = ['#8a5a3a', '#b9a988', '#5a6a72', '#7a2e2a'][k % 4]), g.fillRect(w * (0.05 + 0.85 * r()), h * (0.45 + 0.13 * (k % 4)), 12, 14);
  (g.fillStyle = '#ffce7a'); for (let k = 0; k < 24; k++) g.fillRect(w * (0.04 + 0.92 * r()), h * (0.26 + 0.08 * r()), 3, 3);
  (g.fillStyle = col), g.fillRect(0, h * 0.04, w, h * 0.16), scribble(g, w * 0.25, h * 0.08, w * 0.5, h * 0.08, '#3a3a38', seed, 3); (g.fillStyle = '#0f1011'), g.fillRect(w * 0.33, h * 0.2, 6, h), g.fillRect(w * 0.66, h * 0.2, 6, h);
};
function semiology(g, w, h) {
  ground(g, w, h, '#17191c'); (g.fillStyle = '#d2b68a'), g.fillRect(w * 0.03, h * 0.24, w * 0.3, h * 0.7), (g.fillStyle = '#c3a67c'), g.fillRect(w * 0.6, h * 0.24, w * 0.37, h * 0.7);
  for (const [x, c] of [[0.1, '#d9a92f'], [0.17, '#2c2c30'], [0.68, '#2c2c30'], [0.75, '#8f2430'], [0.86, '#3a3d42']]) (g.fillStyle = c), g.fillRect(w * x, h * 0.42, w * 0.05, h * 0.36);
  (g.fillStyle = '#39607c'), g.fillRect(w * 0.36, h * 0.24, w * 0.21, h * 0.7), says(g, 'semiology', w * 0.465, h * 0.34, w * 0.17, 'plain', h * 0.07, '#eef2f4'), (g.fillStyle = '#6c2b8c'), g.beginPath(), g.moveTo(w * 0.45, h * 0.45), g.lineTo(w * 0.48, h * 0.45), g.lineTo(w * 0.51, h * 0.86), g.lineTo(w * 0.42, h * 0.86), g.fill();
}
function yellow(g, w, h) {
  ground(g, w, h, '#d9c27a'); (g.fillStyle = '#b79f5a'); for (let x = 3; x < w; x += 9) g.fillRect(x, 0, 2, h);
  scribble(g, w * 0.05, h * 0.3, w * 0.5, h * 0.5, '#8d2b22', 77, 20), scribble(g, w * 0.05, h * 0.3, w * 0.5, h * 0.5, '#b9bab8', 77, 13), scribble(g, w * 0.05, h * 0.3, w * 0.5, h * 0.5, '#29282a', 78, 3), scribble(g, w * 0.6, h * 0.35, w * 0.35, h * 0.4, '#a93226', 79, 10), scribble(g, w * 0.6, h * 0.35, w * 0.35, h * 0.4, '#e2e0da', 80, 6);
}
const Ly = up(5).map((k) => 4.4 + 3.05 * k), Lpier = [0.1, 5.5, 9.5, 13.5, 17.6, 21.7, 25.8, 30];
const long = {
  name: 'aiolou-kolokotroni glass', at: AT, seed: 21924, levels: 6, gf: 4.4, fh: 3.05, back: 0, first: 1, paint: GREY, slab: [0.2, 0xc7c3b8], worn: { B: 0.6, D: 0.6 },
  ring: longRing,
  frames: { E: { wall: 5 }, B: { wall: 2 }, D: { wall: 3 }, A: { wall: 5, from: [0, -3], to: [30.8, -3] }, south: { wall: 5, from: [0, 0], to: [0, -3] }, north: { wall: 5, from: [30.8, -3], to: [30.8, 0] } },
  storeys: blind(longRing, 2, 3, 5),
  plain: [['A', 0, null, -0.8, 4.4, 0, 0x6d6a63], ['south', 0, null, -0.8, 4.4, 0, 0xd0cabd], ['north', 0, null, -0.8, 4.4, 0, 0xd0cabd], ['B', 0, null, -0.8, 4.4, 0, 0xb5a583], ['D', 0, null, -0.8, 4.4, 0, 0xc2b78f]],
  panes: [
    ...Ly.flatMap((y, k) => [['E', 0.3, 9.4, y + (k ? 0.9 : 0.5), y + 2.8, 0.04, BIG, OFFICE, 6, k + 1], ['E', 9.9, 17.7, y + 0.5, y + 2.8, k ? 0.04 : 0.94, BIG, OFFICE, 6, k + 1], ['E', 18.2, 30.4, y + (k ? 0.9 : 0.5), y + 2.8, 0.04, BIG, OFFICE, 8, k + 1], ['B', 1, 12.8, y + 0.9, y + 2.5, 0.04, BIG, OFFICE, 7, k + 1], ['D', 1, 10.3, y + 0.9, y + 2.5, 0.04, BIG, OFFICE, 5, k + 1]]),
    ['A', 14, 17.4, 0, 3.4, 0.05, BIG, SMALL, 2], ['A', 18.2, 21.5, 0.1, 3.4, 0.05, BIG, CLOTHES, 2], ['A', 26.2, 30, 0.1, 3.4, 0.05, BIG, CLOTHES, 2],
  ],
  boxes: [
    ...Lpier.map((u) => ['E', u, u + 0.7, -0.8, 4.4, -0.7, 0, 0xd9d4c8]), ['E', 0, 30.8, 4.05, 4.4, -0.3, 0, 0xc7c3b8],
    ['E', 9.8, 17.8, 4.4, 7.4, 0, 0.9, 0xc9c6bd], ...Ly.slice(1).map((y) => ['E', 0, 30.8, y - 0.1, y + 0.35, 0, 0.25, 0xc7c3b8]), ...[9.5, 17.8].map((u) => ['E', u, u + 0.32, 7.42, 19.6, 0, 0.4, 0xdcd8ce]),
  ],
  rails: Ly.slice(1).flatMap((y) => [['E', 0.3, 9.4, y + 0.35, 0.6, 0.22, 'bars', STEEL], ['E', 18.2, 30.4, y + 0.35, 0.6, 0.22, 'bars', STEEL]]),
  floors: [['E', [[0, 0], [30.8, 0], [30.8, -3.05], [0, -3.05]], 4.38, false, 0xb9b4a8]],
  boards: [['A', 0.8, 5.2, 0, 3.8, 0.05, 'aiolou-kolokotroni shop one', 0.35], ['A', 5.7, 9.4, 0, 3.8, 0.05, 'aiolou-kolokotroni shop two', 0.3], ['A', 9.9, 13.5, 0, 3.8, 0.05, 'aiolou-kolokotroni shop two', 0.3], ['A', 22, 25.8, 0, 3.8, 0.05, 'aiolou-kolokotroni shop one', 0.3], ['B', 3.8, 12, 0.3, 4, 0.06, 'aiolou-kolokotroni semiology', 0.3], ['D', 3, 11, 0, 3.4, 0.06, 'aiolou-kolokotroni yellow']],
  pictures: { 'aiolou-kolokotroni shop one': [320, 276, shopfront(7, '#d8d2c2')], 'aiolou-kolokotroni shop two': [260, 268, shopfront(19, '#33363a')], 'aiolou-kolokotroni semiology': [480, 217, semiology], 'aiolou-kolokotroni yellow': [420, 178, yellow] },
  street: [['palm', 'E', 4.3, 7.3, 0.75], ...[3.1, 5.4, 6.6, 7.8].map((u) => ['bush', 'E', u, 7.3, 0.6]), ['orange', 'E', 21, 7.6, 1.1]],
  glows: [['A', 4, 1.4, 3.4, 3.4, 2, 1.1], ['A', 15.7, 1.4, 3.4, 3, 2, 1.1], ['A', 24, 1.4, 3.4, 3, 2, 1]],
};
long.rails.push(['E', 2.4, 9, 0, 0.6, 6.5, 'bars', 0x222222], ['E', 2.4, 9, 0, 0.6, 8.1, 'bars', 0x222222]);

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '15_25': { 21761: waga, 21924: long, 21925: eyes }, '15_26': { 27053: ties, 11209: office } };
