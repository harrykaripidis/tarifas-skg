// Βασιλίσσης Σοφίας with Δημητρίου Σούτσου and Κερασούντος, measured on panoramas of 2021 and 2022 (Mapillary 1139381286664956, 1726783617529523, 272934071718528, 350171446943035, 1091195314775901, 3184228698504723,
// 657945058686793, 2012895185553661). The awnings and the plants are as they were in the spring of 2022.
import { DOOR, WINDOW, ground, says } from './draw.js';

const AT = [1874, -725];
/** More layers of the wall shader: doors to a balcony, a band of office windows. */
const FRENCH = 3, BAND = 6;
const range = (n) => Array.from({ length: n }, (_, k) => k);

const CREAM = 0xd8ccb0, MOULD = 0xe6decb, IRON = 0x56585a, SHUTTER = '#8d8672';
/** Dark glass that mirrors the street: the shader would fit such a front out like a shop. */
const lobby = (bars, blind) => (g, w, h) => {
  const f = g.createLinearGradient(0, 0, w * 0.3, h); f.addColorStop(0, '#4d5a62'), f.addColorStop(0.45, '#2b3338'), f.addColorStop(1, '#171b1e'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = 'rgba(190,205,210,.16)'); for (const [x, y, a, b] of [[0.08, 0.3, 0.13, 0.45], [0.36, 0.42, 0.2, 0.34], [0.7, 0.24, 0.1, 0.5]]) g.fillRect(w * x, h * y, w * a, h * b);
  if (blind) (g.fillStyle = blind), g.fillRect(0, 0, w / bars, h);
  (g.fillStyle = '#6d7478'); for (let k = 0; k <= bars; k++) g.fillRect((w * k) / bars - 2.5, 0, 5, h); g.fillRect(0, 0, w, 4), g.fillRect(0, h - 5, w, 5);
};
/** The bow in eight lengths of a circle: the four or five that the map has look like a house with corners. */
const bowAt = (k) => { const a = ((20.2 + k * 20.1) * Math.PI) / 180, r = 6.07 - k * 0.02; return [-11.1 + r * Math.cos(a), -36.5 + r * Math.sin(a)]; };
const roundRing = [[-14.3, -47.9, 2], [-8.8, -48.3, 0], [-2.4, -46.5, 1], ...range(9).map((k) => [...bowAt(k), 1]), [-22.8, -42.7, 0]];
const far = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]), BOW = range(8).map((k) => [`b${8 - k}`, far(bowAt(7 - k), bowAt(8 - k))]), WINDOWS = BOW.filter((_, k) => k % 2 === 0);
const E_LONG = far(roundRing[2], roundRing[3]), SIDE = far(roundRing[11], roundRing[12]);
/** A railing round the bow. Its lengths overlap the turns of the wall, or there would be gaps between them. */
const roundRail = (y, high, o, layer, col) => BOW.map(([f, l], k) => [f, k ? -0.18 * o : 0, l + 0.18 * o, y, high, o, layer, col]);
const bowPath = [['b8', 0], ...BOW.map(([f]) => [f]), ['E', 2.6]], allPath = [...bowPath.slice(0, -1), ['E']];
const slabOf = (y, o) => [[0, y - 0.42], [o * 0.55, y - 0.38], [o * 0.8, y - 0.2], [o, y - 0.16], [o, y + 0.04], [0, y + 0.05]];
const balusters = [240, 48, (g, w, h) => {
  ground(g, w, h, '#8d8064'); (g.fillStyle = '#ebe4d0'), g.fillRect(0, 0, w, 9), g.fillRect(0, h - 7, w, 7);
  for (let x = 5; x < w; x += 12) g.beginPath(), g.moveTo(x + 1, 8), g.quadraticCurveTo(x - 3, 28, x + 1, h - 6), g.lineTo(x + 7, h - 6), g.quadraticCurveTo(x + 11, 28, x + 7, 8), g.fill();
}];
const round = {
  name: 'sofias-soutsou round', at: AT, seed: 5248, levels: 7, gf: 3.9, fh: 3.35, back: 2, first: 9, sun: true, paint: CREAM,
  ring: roundRing,
  frames: { E: { wall: 2 }, ...Object.fromEntries(range(8).map((k) => [`b${k + 1}`, { wall: k + 3 }])), side: { wall: 11 } },
  storeys: { 2: [[E_LONG, 'blind']], ...Object.fromEntries(range(8).map((k) => [k + 3, [[far(bowAt(k), bowAt(k + 1)), 'blind']]])), 11: [[SIDE, 'blind']] },
  plain: ['E', ...BOW.map(([f]) => f), 'side'].map((f) => [f, 0, null, -0.8, 3.9, 0, CREAM]),
  panes: [
    ...range(4).flatMap((k) => WINDOWS.map(([f, l]) => [f, 0.02, l - 0.02, 3.95 + k * 3.35, 7.1 + k * 3.35, 0.03, k ? FRENCH : WINDOW, 0, 1, k + 1])),
    ...range(4).flatMap((k) => [4.2, 6.9].map((u) => ['E', u - 1.45, u + 1.35, 3.95 + k * 3.35, 7.2 + k * 3.35, 0.03, WINDOW, 0, 1, k + 1])), ...range(4).map((k) => ['E', 9.3, 12.2, 3.95 + k * 3.35, 7.1 + k * 3.35, 0.03, FRENCH, 0, 1, k + 1]),
    ['E', 5.75, 7.4, 0.25, 2.65, 0.04, DOOR],
  ],
  boxes: [
    // the plinth, the marble round the entrance, and the machines beside it
    ['E', 0, 5.3, -0.8, 0.75, 0, 0.06, 0xcbc4b4], ['E', 8.2, E_LONG, -0.8, 0.75, 0, 0.06, 0xcbc4b4], ...BOW.map(([f, l]) => [f, 0, l, -0.8, 0.75, 0, 0.06, 0xcbc4b4]),
    ['E', 5.3, 5.55, 0, 3, 0, 0.14, MOULD], ['E', 7.95, 8.2, 0, 3, 0, 0.14, MOULD], ['E', 5.3, 8.2, 2.85, 3.05, 0, 0.16, MOULD], ['E', 5.3, 8.2, -0.5, 0.22, 0, 0.45, 0xe9e6de],
    ['E', 1.1, 2, 2.35, 2.95, 0.05, 0.4, 0xe4e2dc], ['E', 2.3, 3.2, 2.35, 2.95, 0.05, 0.4, 0xe4e2dc], ['E', 8.35, 9.25, 2.55, 3.15, 0.05, 0.4, 0xe4e2dc],
    ...range(3).map((k) => ['E', 9.1, E_LONG, 7.05 + k * 3.35, 7.35 + k * 3.35, 0, 0.95, MOULD]),
  ],
  cloths: [['b1', 0.1, 2, 6.6, 1.25, 1, 0x5d6f62]],
  rails: [
    ...range(3).flatMap((k) => roundRail(7.35 + k * 3.35, 0.95, 1.08, 'bars', IRON)), ...range(3).map((k) => ['E', -0.31, 2.6, 7.35 + k * 3.35, 0.95, 1.08, 'bars', IRON]), ...range(3).map((k) => ['E', 9.1, E_LONG, 7.35 + k * 3.35, 0.95, 0.92, 'bars', IRON]),
    ...roundRail(17.4, 0.95, 1.28, 'bars', IRON), ['E', -0.4, E_LONG, 17.4, 0.95, 1.28, 'bars', IRON], ...roundRail(17.5, 1.5, 0.9, 'plant', 0x7d936c), ['E', 0, 5, 17.5, 1.7, 0.9, 'plant', 0x8fa57c],
  ],
  sweeps: [
    { path: allPath, col: MOULD, profile: slabOf(4, 1.2) }, ...range(3).map((k) => ({ path: bowPath, col: MOULD, profile: slabOf(7.35 + k * 3.35, 1.12) })), { path: allPath, col: MOULD, profile: slabOf(17.4, 1.35) },
  ],
  boards: [
    ...BOW.map(([f, l]) => [f, -0.21, l + 0.21, 4.04, 5, 1.17, 'balusters']), ['E', -0.21, 6, 4.04, 5, 1.17, 'balusters'], ['E', 6, E_LONG, 4.04, 5, 1.17, 'balusters'],
    ...[...WINDOWS.map(([f, l]) => [f, l / 2 - 0.8, l / 2 + 0.8]), ['E', 3.6, 5]].map(([f, a, z]) => [f, a, z, 1.25, 3, 0.05, 'blind']), ['E', 9.6, 11.2, 1.1, 2.9, 0.05, 'office', 0.15], ['E', 8.5, 9.25, 1.05, 2.3, 0.05, 'blue', 0.1], ['E', 7.45, 7.95, 1.1, 2, 0.05, 'plates'],
    ...[...WINDOWS.map(([f, l]) => [f, l / 2 - 0.8, l / 2 + 0.8]), ['E', 3.9, 4.6]].map(([f, a, z]) => [f, a, z, 0.1, 0.55, 0.08, 'grate']),
    ['b1', 0.6, 1.4, 3, 3.35, 0.05, 'street'],
  ],
  pictures: {
    balusters,
    blind: [128, 132, (g, w, h) => { ground(g, w, h, '#efe9da'); (g.fillStyle = '#4b463c'), g.fillRect(9, 8, w - 18, h - 18); for (let y = 12; y < h - 12; y += 5) (g.fillStyle = SHUTTER), g.fillRect(12, y, w - 24, 3.6); }],
    office: [128, 144, (g, w, h) => { ground(g, w, h, '#efe9da'); (g.fillStyle = '#2f3b3a'), g.fillRect(8, 8, w - 16, h - 16), (g.fillStyle = '#8d8672'), g.fillRect(8, 8, w - 16, 30), (g.fillStyle = '#e8ebe8'), g.fillRect(w / 2 - 3, 8, 6, h - 16), g.fillRect(16, 60, 26, 40), g.fillRect(78, 70, 30, 30); }],
    // the sign of an office, which cannot be read from the street
    blue: [80, 132, (g, w, h) => { ground(g, w, h, '#1f9dc4'); (g.fillStyle = '#e8f4f6'), g.beginPath(), g.moveTo(w * 0.2, h * 0.42), g.lineTo(w / 2, h * 0.12), g.lineTo(w * 0.8, h * 0.42), g.fill(); for (const y of [0.52, 0.62, 0.72, 0.82]) g.fillRect(w * 0.16, h * y, w * 0.68, 4); }],
    plates: [56, 100, (g, w, h) => { ground(g, w, h, '#cfc6b0'); for (const [x, y, c] of [[4, 6, '#e8e8e4'], [30, 6, '#bfc3c4'], [4, 36, '#e8e8e4'], [30, 36, '#2d9ab8'], [30, 66, '#c23a3a']]) (g.fillStyle = c), g.fillRect(x, y, 22, 25); }],
    grate: [96, 28, (g, w, h) => { ground(g, w, h, '#262624'); (g.fillStyle = '#b9b2a2'); for (let x = 0; x < w; x += 9) g.fillRect(x, 0, 4, h); }],
    street: [128, 56, (g, w, h) => { ground(g, w, h, '#1d4a86'); g.strokeStyle = '#fff', g.lineWidth = 2, g.strokeRect(3, 3, w - 6, h - 6); says(g, 'ΒΑΣ. ΣΟΦΙΑΣ', w / 2, h * 0.36, w - 14, 'plain', 17, '#fff'), says(g, 'VAS. SOFIAS', w / 2, h * 0.7, w - 14, 'plain', 14, '#fff'); }],
  },
  // iron posts with a ball on top, to keep cars off the corner
  rounds: [['E', 1, 2.7], ['b2', 1, 2.7], ['b4', 1, 2.7], ['b6', 1, 2.7]].flatMap(([f, u, o]) => [[f, u, o, 0.15, -0.4, 0.92, 0x34403c], [f, u, o, 0.09, 0.92, 1, 0x34403c], [f, u, o, 0.17, 1, 1.24, 0x34403c]]),
  street: [['plane', 'b7', 0.6, 6, 0.9], ['cypress', 'side', 5, 7, 1.1]],
  glows: [['E', 6.6, 1, 2.6, 2.2, 1.9, 1.3]],
};

const FASCIA = 0xd2cfc7, SOFFIT = 0xbab6ad, YELLOW = 0xf0b01e, STEEL = 0x3b4148;
/** The wall of mirrors: what it shows is the pale house over the way. */
function curtain(g, w, h) {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#2f5688'), f.addColorStop(0.4, '#4c79ad'), f.addColorStop(0.58, '#7fa4c4'), f.addColorStop(1, '#33424e'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = '#c9c4b2'), g.fillRect(w * 0.12, h * 0.56, w * 0.68, h * 0.36), (g.fillStyle = '#b4ae9c'), g.fillRect(w * 0.24, h * 0.5, w * 0.4, h * 0.07);
  for (let y = 0.6; y < 0.9; y += 0.075) { (g.fillStyle = '#ddd9ca'), g.fillRect(w * 0.12, h * y + 13, w * 0.68, 4); for (let x = 0.17; x < 0.76; x += 0.11) (g.fillStyle = '#4d565a'), g.fillRect(w * x, h * y, w * 0.05, 11); }
  (g.fillStyle = '#2c3b2c'), g.beginPath(), g.arc(w * 0.86, h * 0.9, 30, 0, 7), g.fill(), g.beginPath(), g.arc(w * 0.1, h * 0.92, 26, 0, 7), g.fill();
  (g.fillStyle = '#1c2936'); for (let k = 0; k <= 6; k++) g.fillRect((w * k) / 6 - 1.5, 0, 3, h); for (let k = 0; k <= 13; k++) g.fillRect(0, (h * k) / 13 - 1.5, w, 3);
}
const bankMark = (g, x, y, s) => { (g.fillStyle = '#28356f'), g.fillRect(x, y, s * 1.45, s); g.strokeStyle = '#f0b01e', g.lineWidth = s * 0.09; for (const [a, t] of [[0.22, 0.34], [0.38, 0.52], [0.56, 0.7]]) g.beginPath(), g.moveTo(x + s * (a - 0.05), y + s * t), g.lineTo(x + s * (a + 0.2), y + s * (t - 0.08)), g.lineTo(x + s * (a + 0.4), y + s * (t + 0.12)), g.lineTo(x + s * (a + 0.66), y + s * t), g.stroke(); };
// the mirrors, and after them the floors that come forward in turn and go on round the corner
const G_LONG = 29.94, K_LONG = 38.98, OFFICES = 25.5, turnAt = (g0, k1) => [['G', g0], ['G'], ['K', k1]], band = (y0, y1, o, back = 0) => [[back, y0], [o - 0.35, y0], [o, y0 + 0.25], [o, y1], [back, y1]];
const FLAGS = [12.4, 16.6, 22.6];
const green = (f, a, z, y, o, h = 1.5) => [[f, a, z, y, h, o, 'plant', 0x55704c], [f, a + 0.7, z - 0.4, y, h * 0.8, o - 0.3, 'plant', 0x6d8560]];
const glass = {
  name: 'sofias-soutsou glass', at: AT, seed: 15402, levels: 6, gf: 4, fh: 2.93, back: 0, first: 9, style: 5, paint: 0x596068,
  ring: [[47.1, -5, 2], [42.1, 1.2, 2], [44.8, 3.3, 2], [46.4, 1.4, 2], [49.3, 3.7, 2], [50.6, 2.2, 2], [63.9, 12.9, 2], [47.2, 33.5, 1], [16.8, 9.1, 1], [35.6, -14.2, 0]],
  frames: { G: { wall: 8 }, K: { wall: 7 } },
  storeys: { 8: [[3.5, 'blind', { tint: 0xd8d2c4 }], [G_LONG, 'blind']], 7: [[OFFICES, 'blind'], [K_LONG, 'blind', { tint: 0xd3c4b0 }]] },
  plain: [['G', 0, 3.5, -0.8, 4, 0, 0xd8d2c4], ['G', 3.5, 10.3, -0.8, 4, 0, 0xc9c6bf], ['G', 10.3, null, -0.8, 4, 0, STEEL], ['K', 0, 13, -0.8, 4, 0, STEEL], ['K', 13, OFFICES, -0.8, 4, 0, 0x8d8b86], ['K', OFFICES, null, -0.8, 4, 0, 0xc9bca9]],
  panes: [
    ...[[4.2, 6.9], [7.3, 10.2], [10.4, 13.3], [13.5, 16.6], [16.7, 19.2]].flatMap(([y, t], k) => [['K', 12.8, OFFICES - 0.2, y, t, 0.03, BAND, 0, 4, k + 1]]),
    ['G', 17.4, 19.6, 0.1, 2.7, 0.04, DOOR], ['K', 16.5, 19, 0.1, 2.8, 0.04, DOOR],
  ],
  boxes: [
    ['G', 3.5, 3.95, -0.8, 18.9, 0, 0.8, 0xdedad0], ['G', 3.5, 10.6, 18.1, 19.4, 0, 0.9, FASCIA],
    // the old marble door that was kept under the mirrors
    ['G', 4.7, 5.15, -0.5, 2.7, 0, 0.3, 0xdad3c4], ['G', 6.45, 6.9, -0.5, 2.7, 0, 0.3, 0xdad3c4], ['G', 4.5, 7.1, 2.65, 3.05, 0, 0.4, 0xe2dccf], ['G', 5.15, 6.45, 0, 2.65, 0, 0.08, 0x3b3d42],
    // the machine for money, and the yellow of the bank
    ['G', 20, 21.3, 0, 2.6, 0, 0.7, YELLOW], ['G', 20.25, 21.05, 0.9, 2, 0.7, 0.74, 0x474b55],
    ...[13.3, 16.4, 19.5, 22.6, 25.6].map((u) => ['G', u, u + 0.12, 4.2, 18, 0.9, 1.3, 0x8d8a83]), ...range(8).map((k) => ['K', 2.9 + k * 3, 3.02 + k * 3, 4.2, 12.6, 0.9, 1.3, 0x8d8a83]),
    // three flagpoles
    ...FLAGS.map((u) => ['G', u - 0.04, u + 0.04, -0.6, 5.4, 4.3, 4.38, 0xc9cccd]),
    // the low walls round its garden
    ['G', 11, 16.6, -0.5, 0.45, 3.4, 3.9, 0xdfdbd1], ['G', 20.2, 29, -0.5, 0.5, 3.2, 3.8, 0xdfdbd1],
    ['K', 13, 13.7, -0.8, 3.7, 0, 0.6, 0x9b9993], ['K', 24.7, OFFICES, -0.8, 19.5, 0, 0.7, 0xa9a6a0], ['K', OFFICES + 0.5, 37.8, 3, 3.6, 0, 0.12, 0xb8ab98],
  ],
  sweeps: [
    { path: turnAt(10.3, 24.7), col: FASCIA, profile: band(3.45, 4.35, 1.25) }, { path: turnAt(10.3, 24.7), col: FASCIA, profile: band(6.2, 7.85, 1.6) }, { path: turnAt(10.3, 24.7), col: FASCIA, profile: band(9.35, 10.55, 1.45) },
    { path: turnAt(10.3, 24.7), col: FASCIA, profile: band(12.85, 13.75, 1.2) }, { path: [['G', 13], ['G', 25]], col: SOFFIT, profile: band(15.5, 17.2, 1.3) }, { path: turnAt(10.3, 24.7), col: FASCIA, profile: band(18.6, 19.65, 1.3) },
    { path: turnAt(10.4, 12), col: 0xe9e6dd, profile: [[0, 2.95], [0.9, 2.95], [0.9, 3.5], [0, 3.5]] }, { path: turnAt(10.4, 12), col: YELLOW, profile: [[0.9, 3.13], [0.93, 3.13], [0.93, 3.32], [0.9, 3.32]] },
  ],
  rails: [
    ...[[10.55, 1.05, 1.6], [13.75, 0.8, 1.7], [4.35, 0.85, 1.1]].flatMap(([y, o, h]) => [...green('G', 10.6, 16.5, y, o, h), ...green('G', 17.6, 23.4, y, o, h), ...green('G', 24.2, 30.4, y, o, h), ...green('K', 0.4, 8, y, o, h), ...green('K', 9.5, 17, y, o, h)]),
    ...green('G', 4, 13.5, 19.5, 0.6, 1.8), ...green('G', 13, 24, 19.6, 0.7, 2.3), ...green('G', 25, 30, 19.6, 0.8, 1.9), ...green('K', 0.5, 11, 19.6, 0.8, 2.1),
  ],
  hedges: [['G', 7.6, 10, 2.6, 1.7], ['G', 11.4, 16.4, 2.6, 0.7]],
  street: [['clear', 'G', 14.1, 3.4, 1, 'stuff'], ['plane', 'G', 26.2, 5, 1], ['thicket', 'G', 9.2, 4.2, 0.5]],
  boards: [...FLAGS.map((u) => ['G', u + 0.04, u + 0.6, 3.1, 5.3, 4.34, 'flag']), ['G', 10.6, 14, 0.4, 2.9, 0.04, 'lobby', 0.12], ['G', 14, 17.3, 0.4, 2.9, 0.04, 'lobby', 0.12], ['G', 21.6, 25.6, 0.4, 2.9, 0.04, 'lobby', 0.12], ['G', 25.6, 29.7, 0.4, 2.9, 0.04, 'lobby', 0.12], ...range(3).map((k) => ['K', 0.2 + k * 4.2, 4.4 + k * 4.2, 0.4, 2.9, 0.04, 'lobby', 0.12]),
    ['G', 3.95, 10.4, 3.4, 18.1, 0.06, 'curtain'], ...[[4.3, 6.3], [7.8, 9.4], [10.5, 12.9], [13.7, 15.6], [17.15, 18.7]].flatMap(([y, t]) => [['G', 10.4, 16.9, y, t, 0.05, 'strip'], ['G', 16.9, 23.4, y, t, 0.05, 'strip'], ['G', 23.4, 29.9, y, t, 0.05, 'strip'], ['K', 0.05, 6.4, y, t, 0.05, 'strip'], ['K', 6.4, 12.75, y, t, 0.05, 'strip']]), ['G', 18.2, 20.6, 2.55, 3.7, 0.98, 'greek', 0.35], ['K', 3.6, 6.6, 2.55, 3.7, 0.98, 'latin', 0.35], ['G', 1.1, 2.4, 1, 2.5, 0.05, 'window'], ...range(5).map((k) => ['G', 1, 2.5, 5 + k * 2.93, 6.4 + k * 2.93, 0.05, 'window']), ['K', 28, 34, 4.9, 6, 0.05, 'vents'], ['K', 27.5, 31.5, 0.2, 2.7, 0.05, 'gate'], ['K', 27.6, 31.4, 3.08, 3.55, 0.14, 'parking', 0.2]],
  pictures: {
    curtain: [300, 684, curtain], lobby: [300, 180, lobby(4, '#3f4a5c')],
    // hanging in folds, with no wind
    flag: [56, 220, (g, w, h) => { ground(g, w, h, '#2a5da8'); (g.fillStyle = '#e9edf2'); for (let k = 0; k < 5; k++) g.beginPath(), g.moveTo(w * (0.1 + k * 0.2), h * 0.3), g.lineTo(w * (0.2 + k * 0.2), h * 0.24), g.lineTo(w * (0.26 + k * 0.17), h), g.lineTo(w * (0.16 + k * 0.17), h), g.fill(); g.fillRect(w * 0.42, 0, 9, h * 0.27), g.fillRect(0, h * 0.11, w, 9); }],
    strip: [360, 100, (g, w, h) => { const f = g.createLinearGradient(0, 0, w * 0.4, h); f.addColorStop(0, '#5e88b4'), f.addColorStop(0.5, '#3f6590'), f.addColorStop(1, '#273c55'), (g.fillStyle = f), g.fillRect(0, 0, w, h), (g.fillStyle = 'rgba(200,220,235,.3)'), g.fillRect(w * 0.55, h * 0.3, w * 0.2, h), g.fillRect(w * 0.12, h * 0.45, w * 0.16, h); (g.fillStyle = '#1c2632'); for (let k = 0; k <= 6; k++) g.fillRect((w * k) / 6 - 2, 0, 4, h); }],
    greek: [264, 126, (g, w, h) => { ground(g, w, h, '#f0b01e'); says(g, 'ΤΡΑΠΕΖΑ ΠΕΙΡΑΙΩΣ', w / 2, h * 0.24, w * 0.9, 'plain', 27, '#28356f'), bankMark(g, w / 2 - 36, h * 0.45, 50); }],
    latin: [330, 126, (g, w, h) => { ground(g, w, h, '#f0b01e'); says(g, 'PIRAEUS BANK', w / 2, h * 0.24, w * 0.86, 'plain', 34, '#28356f'), bankMark(g, w / 2 - 36, h * 0.45, 50); }],
    window: [96, 100, (g, w, h) => { ground(g, w, h, '#eceae3'); (g.fillStyle = '#5c7488'), g.fillRect(7, 7, w - 14, h - 14), (g.fillStyle = '#b9b6ab'), g.fillRect(7, 7, w - 14, 28), (g.fillStyle = '#eceae3'), g.fillRect(w / 2 - 3, 7, 6, h - 14); }],
    vents: [240, 44, (g, w, h) => { ground(g, w, h, '#d3c4b0'); for (let k = 0; k < 6; k++) (g.fillStyle = '#4c4842'), g.fillRect(k * 40 + 3, 5, 33, h - 10); }],
    gate: [160, 100, (g, w, h) => { ground(g, w, h, '#26272a'); (g.fillStyle = '#4c4e52'), g.beginPath(), g.moveTo(0, h), g.lineTo(w * 0.25, h * 0.4), g.lineTo(w * 0.75, h * 0.4), g.lineTo(w, h), g.fill(); (g.fillStyle = '#fff1cf'), g.fillRect(w * 0.35, h * 0.16, w * 0.3, 4); }],
    parking: [240, 32, (g, w, h) => { ground(g, w, h, '#e8e4dc'); says(g, 'PARKING', w / 2, h * 0.55, w * 0.8, 'plain', 27, '#b3262c'); }],
  },
  glows: [['G', 14, 1.6, 3.4, 2, 2, 1.8], ['G', 20.6, 1.8, 3, 2.8, 2.2, 0.9], ['G', 26, 1.6, 3.2, 1.8, 1.9, 1.9], ['K', 6, 1.6, 3.4, 2.4, 2, 1.4]],
};

const PLASTER = 0xdcd6c8, EDGE = 0xe8e4da, PANES = 0x74808c, FLOORS = range(5).map((k) => 4.1 + k * 3), A_LONG = 20.34, AK_LONG = 24.95;
/** White stone in courses, as the ground floor has it. */
const stone = [360, 130, (g, w, h) => {
  ground(g, w, h, '#c4c1ba'); let s = 3; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let y = 0; y < h; y += 13) for (let x = -20 * r(); x < w; ) { const l = 22 + 26 * r(); (g.fillStyle = ['#e9e6df', '#dedbd3', '#e3dfd6', '#d5d2ca'][Math.floor(4 * r())]), g.fillRect(x, y, l - 1.5, 11.5), (x += l); }
}];
const blue = (f, a, z, o = 1.25) => FLOORS.flatMap((y) => [[f, a, z, y + 0.1, 0.62, o, 'canvas', PANES]]);
const slabs = (f, a, z, o = 1.35) => FLOORS.flatMap((y) => [[f, a, z, y - 0.26, y + 0.1, 0, o, EDGE], [f, a, z, y + 0.95, y + 1, o - 0.12, o - 0.06, 0x9fa5a8], ...[0, 0.25, 0.5, 0.75, 1].map((t) => { const u = a + 0.05 + (z - a - 0.15) * t; return [f, u, u + 0.05, y + 0.1, y + 1, o - 0.12, o - 0.06, 0x9fa5a8]; })]);
const flats = {
  name: 'sofias-soutsou flats', at: AT, seed: 15404, levels: 7, gf: 4.1, fh: 3, back: 1, first: 9, sun: true, paint: PLASTER,
  ring: [[24.8, 40, 2], [20.3, 36.7, 2], [14.7, 44.2, 0], [-0.7, 33, 1], [11.2, 16.5, 1], [31.3, 31.3, 0]],
  frames: { A: { wall: 3 }, K: { wall: 4 } },
  storeys: { 3: [[A_LONG, 'blind']], 4: [[AK_LONG, 'blind']] },
  plain: [['A', 0, null, -0.8, 4.1, 0, 0xd9d6ce], ['K', 0, null, -0.8, 4.1, 0, 0x9d9a94]],
  panes: [
    ...FLOORS.flatMap((y, k) => [['A', 0.1, 3.1, y, y + 3, 0.03, WINDOW, 0, 1, k + 1], ['A', 17.7, 20.3, y, y + 3, 0.03, WINDOW, 0, 1, k + 1], ['A', 3.5, 17.6, y + 0.05, y + 2.85, 0.03, FRENCH, 0, 4, k + 1],
      ['K', 0.4, 5.6, y + 0.05, y + 2.85, 0.03, FRENCH, 0, 2, k + 1], ['K', 7, 10.1, y, y + 3, 0.03, WINDOW, 0, 1, k + 1], ['K', 11.4, 14.5, y, y + 3, 0.03, WINDOW, 0, 1, k + 1], ['K', 16.2, 24.4, y + 0.05, y + 2.85, 0.03, FRENCH, 0, 3, k + 1]]),
    ['K', 12.6, 14.2, 0, 2.2, 0.05, DOOR],
  ],
  boxes: [
    ...slabs('A', 3.3, 17.7), ...slabs('K', 0.2, 5.8), ...slabs('K', 16, 24.6),
    ['A', 0, A_LONG, 18.85, 19.25, 0, 0.75, EDGE], ['K', 0, AK_LONG, 18.85, 19.25, 0, 0.75, EDGE], ...FLOORS.map((y) => ['K', 6.2, 15.6, y - 0.1, y + 0.08, 0, 0.1, EDGE]),
    // the steps to its hall
    ['A', 7.1, 14.3, -0.6, 0.9, 0, 1.4, 0xe4e1d9], ['A', 7.1, 14.3, -0.6, 0.6, 1.4, 1.8, 0xdcd9d1], ['A', 7.1, 14.3, -0.6, 0.3, 1.8, 2.2, 0xe4e1d9], ['A', 7.3, 7.5, 0.9, 3.6, 0, 0.12, 0xc9c5bc], ['A', 13.9, 14.1, 0.9, 3.6, 0, 0.12, 0xc9c5bc],
    ...[8.2, 9.3, 12.1, 13.2].map((u) => ['A', u, u + 0.4, 0.9, 1.35, 0.4, 0.8, 0xeceae4]),
    ['A', 0.2, 6.4, -0.5, 0.2, 2.2, 5.2, 0x5d7f3c], ['A', 14.6, 20, -0.5, 0.2, 2.2, 5.2, 0x5d7f3c],
    ['A', 0.2, 6.4, -0.5, 0.45, 5.2, 5.5, 0xdfdbd2], ['A', 14.6, 20, -0.5, 0.45, 5.2, 5.5, 0xdfdbd2],
    ['K', 7.2, 8.1, 3.4, 3.9, 0.05, 0.4, 0xe4e2dc],
    // the pergola on its roof
    ...range(12).map((k) => ['A', 4 + k * 1.15, 4.08 + k * 1.15, 21.9, 22.02, -3.4, 0.5, 0x6e4a3a]), ...[0.4, -3.2].map((o) => ['A', 3.9, 17, 21.75, 21.9, o, o + 0.1, 0x6e4a3a]), ...[3.95, 10.4, 16.8].map((u) => ['A', u, u + 0.1, 19.2, 21.8, 0.35, 0.45, 0x6e4a3a]),
  ],
  cloths: [['A', 7.4, 10.5, 6.75, 1.5, 0.75, 0x8d8b84], ['A', 10.6, 13.9, 6.75, 1.5, 0.75, 0x8d8b84], ['A', 3.7, 7, 6.85, 0.6, 0.45, 0x8d8b84], ['A', 3.6, 17.4, 18.75, 1.5, 0.5, 0xc9c4b8]],
  rails: [...blue('A', 3.35, 17.65), ...blue('K', 0.25, 5.75), ...blue('K', 16.05, 24.55), ['A', 4, 17, 16.3, 1.2, 1.1, 'plant', 0x5f7a55], ['K', 0.6, 5.4, 7.2, 1.2, 1.1, 'plant', 0x5f7a55], ['A', 0.2, A_LONG, 19.25, 0.9, 0.6, 'bars', 0x9fa5a8], ['K', 0, AK_LONG, 19.25, 0.9, 0.6, 'bars', 0x9fa5a8]],
  hedges: [['A', 0.6, 6.6, 2.6, 0.75], ['A', 14.8, 20, 2.6, 0.75]],
  street: [['clear', 'A', 0.7, 1.4, 1.5, 'tree'], ['cypress', 'A', 2, 3.9, 1], ['cypress', 'A', 3.5, 3.9, 0.9]],
  boards: [
    ['A', 7.5, 13.9, 0.95, 3.5, 0.05, 'lobby', 0.12], ...[[0, 3.6], [3.6, 7.3], [14.1, 17.4], [17.4, A_LONG]].map(([a, z]) => ['A', a, z, 0, 3.75, 0.03, 'stone']), ['K', 23.2, AK_LONG, 0, 3.75, 0.03, 'stone'],
    ...[[1.3, 2.8], [4.7, 6.2], [15.3, 17], [18.4, 20]].flatMap(([a, z]) => [['A', a, z, 1.7, 3.55, 0.06, 'blind'], ['A', a, z, 0.95, 1.6, 0.06, 'lattice']]),
    ...[[2, 4], [4.8, 6.6], [9, 11.4], [12.5, 14.9], [16.3, 18.8], [20.2, 22.6]].map(([a, z]) => ['K', a, z, 2.6, 3.8, 0.05, 'office', 0.12]), ...[[1.6, 3.4], [4.4, 7], [8.2, 11.4], [16.4, 18], [20.4, 22.4]].map(([a, z]) => ['K', a, z, 0.2, 1.7, 0.05, 'blind']),
  ],
  pictures: {
    stone, lobby: [330, 132, lobby(5)], blind: [120, 110, (g, w, h) => { ground(g, w, h, '#77736b'); for (let y = 2; y < h; y += 6) (g.fillStyle = '#a19c91'), g.fillRect(3, y, w - 6, 4); }],
    lattice: [120, 52, (g, w, h) => { ground(g, w, h, '#edeae2'); (g.fillStyle = '#4a4b49'); for (let y = 4; y < h - 8; y += 12) for (let x = 4; x < w - 8; x += 12) g.fillRect(x, y, 8, 8); }],
    office: [180, 90, (g, w, h) => { ground(g, w, h, '#6f6c66'); (g.fillStyle = '#2b3438'), g.fillRect(5, 5, w - 10, h - 10), (g.fillStyle = '#8b877e'), g.fillRect(5, 5, w - 10, 22), (g.fillStyle = '#d7d9d6'), g.fillRect(w / 2 - 3, 27, 6, h - 32), g.fillRect(5, h - 9, w - 10, 4); }],
  },
  glows: [['A', 10.7, 2, 3.4, 2.2, 1.9, 1.4]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '25_23': { 5248: round }, '25_24': { 15402: glass, 15404: flats } };
