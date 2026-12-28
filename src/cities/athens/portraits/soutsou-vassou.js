// Δημητρίου Σούτσου with Τιμολέοντος Βάσσου, measured on panoramas of April 2022 (Mapillary 526195609216668, 668468484380338, 3222891981365899, 728951464964419, 1071321906786788, 333341005447901, 291434773026393,
// 1134104057426319, 279968327542911, 383243073655989).
import { BIG, DOOR, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [1910, -893];
/** One more layer of the wall shader: doors to a balcony. */
const FRENCH = 3;
const range = (n) => Array.from({ length: n }, (_, k) => k);
const slats = (pale, dark, frame) => (g, w, h) => { ground(g, w, h, frame); for (let y = 7; y < h - 7; y += 5) (g.fillStyle = dark), g.fillRect(7, y, w - 14, 5), (g.fillStyle = pale), g.fillRect(7, y, w - 14, 3.2); };
const strokes = (g, w, h, col, wide, lines) => { g.strokeStyle = col, g.lineWidth = wide, g.lineCap = 'round', g.lineJoin = 'round'; for (const l of lines) { g.beginPath(); l.forEach(([x, y], k) => (k ? g.quadraticCurveTo((l[k - 1][0] + x) * 0.5 * w + 6, (y - 0.08) * h, x * w, y * h) : g.moveTo(x * w, y * h))); g.stroke(); } };

const CONCRETE = 0x99958c, GREY = 0x8e9193, POST = 0x7f7b73, RUST = 0xb4502f, GLASS = 0x7394b5, S_LONG = 16.02, V_LONG = 14.82, FLOORS = [4.2, 7.15, 10.1];
const terrace = (f, a, z, y, o) => [[f, a, z, y - 0.3, y, 0, o, CONCRETE], [f, a, z, y + 0.9, y + 0.95, o - 0.1, o - 0.04, 0xc4cacc]];
/** Rain and soot on bare concrete. */
const stained = (seed) => (g, w, h) => {
  ground(g, w, h, '#96928a'); let s = seed; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let k = 0; k < 46; k++) { const x = w * r(), l = h * (0.15 + 0.6 * r()), f = g.createLinearGradient(0, 0, 0, l), y = h * 0.31 * Math.floor(3 * r()); f.addColorStop(0, `rgba(48,42,36,${0.1 + 0.16 * r()})`), f.addColorStop(1, 'rgba(48,42,36,0)'), (g.fillStyle = f), g.save(), g.translate(0, y), g.fillRect(x, 0, 4 + 13 * r(), l), g.restore(); }
  (g.fillStyle = 'rgba(40,36,32,.55)'); for (const y of [0.31, 0.62]) g.fillRect(0, h * y, w, 2); g.fillRect(w * 0.5, 0, 1.5, h);
};
const photo = {
  name: 'soutsou-vassou photo', at: AT, seed: 26339, levels: 4, gf: 4.2, fh: 2.95, back: 0, first: 9, sun: true, paint: CONCRETE,
  ring: [[15.9, 7.4, 1], [3.9, -1.3, 1], [8.3, -16.7, 0], [20.5, -14.5, 2], [18.6, -7.6, 2], [20.9, -6.6, 0]],
  frames: { V: { wall: 0 }, S: { wall: 1 }, hall: { wall: 1, from: [1.4, -2.2], to: [12.1, -2.2] }, left: { wall: 1, from: [1.4, 0], to: [1.4, -2.2] }, right: { wall: 1, from: [12.1, -2.2], to: [12.1, 0] } },
  storeys: { 0: [[V_LONG, 'blind']], 1: [[S_LONG, 'blind']] },
  plain: [['V', 0, null, -0.8, 4.2, 0, GREY], ['S', 0, 1.4, -0.8, 4.2, 0, GREY], ['S', 12.1, null, -0.8, 4.2, 0, 0xa0a4a7], ['hall', 0, 3, -0.8, 4.2, 0, 0xc08a3c], ['hall', 3, null, -0.8, 4.2, 0, 0x6f6c67], ['left', 0, null, -0.8, 4.2, 0, 0xc08a3c], ['right', 0, null, -0.8, 4.2, 0, GREY]],
  panes: [
    ...FLOORS.flatMap((y, k) => [['S', 1, 12, y + 0.05, y + 2.7, 0.03, FRENCH, 0, 3, k + 1], ['V', 4.9, 14.6, y + 0.05, y + 2.7, 0.03, FRENCH, 0, 3, k + 1]]),
    ['V', 1.5, 3.6, 0.6, 2, 0.05, SHOP, SMALL], ['V', 4.3, 5.7, 0.05, 2.3, 0.05, SHOP, SMALL], ['V', 7.5, 10.3, 0.55, 2.05, 0.05, BIG, SMALL], ['V', 11, 13.4, 0.55, 2.05, 0.05, BIG, SMALL],
    ['hall', 7.4, 10.3, 0, 2.9, 0.05, BIG, 0], ['hall', 3.2, 5.4, 0.9, 2.9, 0.05, BIG, 0],
  ],
  boxes: [
    // the first terrace, a trough of concrete
    ['S', 0.7, 12.5, 4.1, 5.25, 1.2, 1.5, 0x8b8880], ['S', 0.8, 12.4, 3.85, 4.2, 0, 1.4, 0x8b8880], ...[0.8, 4.5, 8.4].map((u) => ['S', u + 0.4, u + 3.2, 4.45, 4.55, 1.48, 1.52, 0x2f2d2a]), ...[0.7, 4.6, 8.5, 12.4].map((u) => ['S', u, u + 0.12, 4.1, 5.27, 1.2, 1.55, 0x77746d]),
    ...FLOORS.slice(1).flatMap((y) => terrace('S', 0.6, 12.2, y, 1.45)), ...FLOORS.flatMap((y) => terrace('V', 4.8, 14.6, y, 1.35)), ['V', 4.7, 14.7, 13, 13.6, 0, 1.3, CONCRETE], ['S', 0.6, 12.3, 13, 13.4, 0, 0.7, CONCRETE],
    
    // the blind block at the corner and the lattice of concrete round it, both further out than the ground floor
    ['S', 12.2, S_LONG, 4.1, 13.95, 0, 0.35, CONCRETE], ...[0, 2.2, 4.5].map((u) => ['V', u, u + 0.28, 4, 13.95, 0, 1.15, POST]), ...range(6).map((k) => ['V', 0.2, 4.6, 4 + k * 1.93, 4.2 + k * 1.93, 0, 1.05, POST]), ...range(5).map((k) => ['V', 0.28, 2.2, 4.9 + k * 1.93, 5.75 + k * 1.93, 0.02, 0.2, k % 2 ? 0xc9a254 : 0x8a8478]),
    // the ledge over the shop, and what is between the windows above it
    ['V', 1.2, 14.2, 2.12, 3, 0, 0.18, GREY], ['V', 6.3, 8.4, 3, 4.12, 0.02, 0.07, RUST], ['V', 9.7, 11.9, 3, 4.12, 0.02, 0.07, RUST], ['V', 13.1, 13.5, 3, 4.12, 0.02, 0.07, RUST], ['V', 4.4, 6.2, 3, 4.12, 0.01, 0.05, 0x2a2725],
    ['V', 5.8, 6.3, 0, 2.2, 0.03, 0.12, 0xe0a326], ['V', 3.3, 6.8, 2.35, 3.02, 0.15, 1, 0xe9e4da], ['V', 14, 14.8, 1.7, 3.1, 0.1, 0.5, 0xdfddd6], ...[9.6, 12.2, 13.1].map((u) => ['V', u, u + 0.8, 6.35, 6.9, 0.05, 0.4, 0xdfddd6]), ...[4, 5.4, 8.8].map((u) => ['S', u, u + 0.8, 9.2, 9.75, 0.05, 0.4, 0xdfddd6]),
    ['S', 1.4, 5.4, -0.6, 0.95, -1.9, -0.1, 0x74827c], ['S', 15.2, 15.3, 3.3, 4, 0.05, 0.9, 0x1d1e20],
  ],
  // pillars, and before the shop posts with red heads
  rounds: [...[5.1, 9.1].map((u) => ['S', u, -0.5, 0.3, -0.8, 3.9, 0x86837b]), ...[1, 4.6, 7.8, 11, 13.8].flatMap((u) => [['V', u, 1.9, 0.12, -0.4, 0.72, 0xaeb0ae], ['V', u, 1.9, 0.13, 0.72, 0.92, 0xa8283a]])],
  floors: [['S', [[1.4, 0], [12.1, 0], [12.1, -2.2], [1.4, -2.2]], 4.15, false, 0x77746d]],
  cloths: [['S', 0.9, 7, 9.9, 1.7, 0.6, 0xcdc6b8], ['S', 7.1, 12, 9.9, 1.7, 0.7, 0xcdc6b8], ['S', 0.9, 12, 12.95, 1.1, 0.4, 0xbdb8ac]],
  rails: [...FLOORS.slice(1).flatMap((y) => [['S', 0.6, 12.2, y, 0.9, 1.42, 'canvas', GLASS]]), ...FLOORS.map((y) => ['V', 4.8, 14.6, y, 0.9, 1.32, 'canvas', GLASS]), ['V', 4, 6.2, 2.9, 1.1, 0.5, 'plant', 0x5f7a55]],
  boards: [
    ['S', 12.22, S_LONG, 4.12, 13.9, 0.37, 'stains'], ['V', 3.32, 6.78, 2.37, 3, 1.02, 'kodak', 0.25], ['V', 1.6, 3.5, 1.45, 1.8, 0.08, 'lamps', 1], ['V', 7.9, 9.9, 1.72, 2, 0.08, 'passport', 0.2], ['V', 7.6, 8.1, 1.4, 1.95, 0.1, 'round', 0.2], ['V', 8.4, 9.5, 1.5, 1.7, 0.08, 'copies', 0.2],
    ['V', 1.5, 3.7, 3.02, 4.1, 0.05, 'window'], ['V', 8.42, 9.68, 3.02, 4.1, 0.05, 'window'], ['V', 11.92, 13.08, 3.02, 4.1, 0.05, 'window'], ...FLOORS.slice(0, 1).flatMap((y) => [[1.5, 3.8], [5, 6.4], [8.5, 11.4]].map(([a, z]) => ['S', a, z, y + 0.9, y + 2.4, 0.05, 'brown'])),
    ['S', 13.1, 15, 1.3, 1.95, 0.03, 'tag'], ['S', 12.3, 12.6, 2.5, 2.75, 0.04, 'number'], ['S', 13.1, 15.7, 0.05, 1.1, 0.05, 'low', 0.12], ['S', 2, 3.6, 0.25, 0.8, -0.08, 'scrawl'],
  ],
  pictures: {
    stains: [260, 660, stained(13)],
    kodak: [410, 76, (g, w, h) => { ground(g, w, h, '#efece4'); const f = g.createLinearGradient(0, 0, w * 0.5, 0); f.addColorStop(0, '#d8301f'), f.addColorStop(1, '#ee9a1c'), (g.fillStyle = f), g.beginPath(), g.moveTo(0, 0), g.lineTo(w * 0.52, 0), g.lineTo(w * 0.44, h), g.lineTo(0, h), g.fill(); says(g, 'Kodak', w * 0.24, h * 0.29, 130, 'plain', 30, '#fff6e6'), says(g, 'EXPRESS', w * 0.23, h * 0.71, 160, 'fat', 32, '#ffd21f'), says(g, 'Fototecnica', w * 0.74, h * 0.62, 170, 'slab', 29, '#26262a'), (g.fillStyle = '#26262a'), g.beginPath(), g.arc(w * 0.57, h * 0.28, 8, 0, 7), g.fill(), g.fillRect(w * 0.6, h * 0.2, 60, 5); }],
    // running letters, which the photographs caught halfway
    lamps: [190, 36, (g, w, h) => { ground(g, w, h, '#160b0b'); (g.fillStyle = '#ff3524'); for (let x = 12; x < w - 14; x += 14) for (let y = 9; y < h - 8; y += 5) if ((x * 7 + y * 13) % 5 < 3) g.fillRect(x + ((y * 3) % 7), y, 4, 3.4); }],
    passport: plate(260, 36, '#17896b', [['PHOTOS FOR AMERICAN PASSPORT', 0.54, 'plain', 17, '#eef7f1']]), copies: plate(140, 26, '#f2efe8', [['ΦΩΤΟΤΥΠΙΕΣ', 0.56, 'plain', 19, '#c42a22']]),
    round: [56, 60, (g, w, h) => { ground(g, w, h, '#2b2a2a'); (g.fillStyle = '#f0b32a'), g.beginPath(), g.arc(w / 2, h / 2, 25, 0, 7), g.fill(), (g.fillStyle = '#c8321f'), g.fillRect(13, 22, 30, 6), g.fillRect(16, 33, 24, 5); }],
    window: [130, 80, (g, w, h) => { ground(g, w, h, '#e8e8e4'); (g.fillStyle = '#46525a'), g.fillRect(6, 6, w - 12, h - 12), (g.fillStyle = '#cdd2d0'), g.fillRect(6, 6, 30, h - 12), g.fillRect(w * 0.62, 6, 22, h - 12), (g.fillStyle = '#e8e8e4'), g.fillRect(w / 2 - 3, 6, 6, h - 12); }],
    low: [230, 94, (g, w, h) => { ground(g, w, h, '#ecebe5'); const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#5b6a70'), f.addColorStop(1, '#22282a'), (g.fillStyle = f), g.fillRect(6, 6, w - 12, h - 12); for (const [x, y, a, c] of [[20, 58, 34, '#8a7a62'], [70, 50, 26, '#c9c4b6'], [160, 56, 40, '#7d5a44']]) (g.fillStyle = c), g.fillRect(x, y, a, h - 6 - y); (g.fillStyle = '#f4f3ee'), g.fillRect(58, 8, 120, 25), says(g, 'ΦΩΤΟΤΥΠΙΕΣ', 118, 21, 110, 'plain', 18, '#2a5a94'); }],
    number: plate(40, 32, '#1f55a0', [['10', 0.56, 'plain', 22, '#fff']]), brown: [140, 90, slats('#7a5247', '#4f332c', '#d9d6cd')],
    tag: [170, 58, (g, w, h) => { ground(g, w, h, '#95989a'); strokes(g, w, h, '#a02a78', 4, [[[0.06, 0.8], [0.14, 0.25], [0.24, 0.75], [0.1, 0.7]], [[0.3, 0.75], [0.36, 0.3], [0.44, 0.75], [0.52, 0.3], [0.54, 0.8]], [[0.62, 0.35], [0.7, 0.65], [0.6, 0.8], [0.92, 0.7]]]); }],
    scrawl: [150, 52, (g, w, h) => { ground(g, w, h, '#74827c'); strokes(g, w, h, '#e3d92e', 5, [[[0.08, 0.3], [0.2, 0.75], [0.3, 0.3], [0.1, 0.4]], [[0.42, 0.3], [0.5, 0.7], [0.62, 0.3], [0.66, 0.8]], [[0.76, 0.35], [0.9, 0.4], [0.78, 0.8], [0.94, 0.75]]]); }],
  },
  glows: [['V', 5.6, 1.3, 2.8, 2.4, 2, 1.3], ['V', 9, 1.2, 2.6, 2, 1.9, 1.6], ['S', 9, 0.4, 2.8, 1.6, 1.5, 1.1]],
};

const MAUVE = 0x90796a, BRICK = 0x8f4533, YOLK = 0xe6cf8c, BRONZE = 0x3b3540, M_LONG = 10.16, N_LONG = 9.13;
/** What is sprayed on the shutter: fat silver letters that nobody can read. */
function sprayed(g, w, h) {
  slats('#7d7b77', '#55534f', '#4a4845')(g, w, h);
  (g.fillStyle = 'rgba(143,39,52,.8)'); for (const [x, y, a, b] of [[0.04, 0.36, 0.14, 0.5], [0.24, 0.3, 0.2, 0.56], [0.5, 0.36, 0.16, 0.5], [0.72, 0.28, 0.24, 0.6]]) g.fillRect(w * x, h * y, w * a, h * b);
  const n = Math.round(w / 62);
  for (const [d, col, wide] of [[0, '#8f2734', 34], [0, '#d9b73a', 26], [0, '#1f1d1f', 21], [0, '#b9babb', 15]]) for (let k = 0; k < n; k++) { const x = w * 0.05 + (k * w * 0.92) / n, q = (k * 37) % 3; strokes(g, 1, 1, col, wide, [[[x + d, h * 0.82], [x + 12, h * (0.32 + 0.05 * q)], [x + 34, h * (0.6 - 0.06 * q)], [x + 22 + 6 * q, h * 0.85]], [[x + 30, h * 0.36], [x + 44, h * (0.7 + 0.04 * q)]]]); }
}
function marmita(g, w, h) {
  ground(g, w, h, '#1b1a18'); (g.fillStyle = '#4a4744'), g.beginPath(), g.ellipse(w * 0.14, h * 0.66, w * 0.085, h * 0.17, -0.15, 0, 7), g.fill(), g.fillRect(w * 0.03, h * 0.5, w * 0.2, h * 0.08);
  says(g, 'Ἡ ΜΑΡΜΙΤΑ', w * 0.58, h * 0.3, w * 0.78, 'comic', h * 0.36, '#ecc02e'), says(g, 'στὴ χόβολη...', w * 0.64, h * 0.62, w * 0.5, 'brush', h * 0.23, '#e9a43c'), says(g, 'οἰνομαγειρεῖον - ψητοπωλεῖον', w * 0.55, h * 0.86, w * 0.8, 'brush', h * 0.16, '#efe9dc');
}
const tavern = {
  name: 'soutsou-vassou tavern', at: AT, seed: 26962, levels: 4, gf: 3.95, fh: 2.8, back: 0, first: 9, sun: true, paint: MAUVE,
  ring: [[0.4, 19.1, 1], [2.7, 9.2, 1], [5.7, 8.2, 1], [13.4, 13.1, 2], [10.2, 21.9, 0]],
  frames: { M: { wall: 0 }, C: { wall: 1 }, N: { wall: 2 }, near: { wall: 0, from: [7.6, 0.35], to: [7.6, 1.75] }, far: { wall: 0, from: [7.6, 1.75], to: [7.6, 0.35] } },
  storeys: { 0: [[M_LONG, 'blind']], 1: [[3.16, 'blind', { tint: BRONZE }]], 2: [[N_LONG, 'blind']] },
  plain: [['M', 0, null, -0.8, 3.95, 0, BRICK], ['C', 0, null, -0.8, 3.95, 0, BRICK], ['N', 0, null, -0.8, 3.95, 0, BRICK]],
  panes: [],
  boxes: [
    ...['M', 'N'].flatMap((f) => { const l = f === 'M' ? M_LONG : N_LONG; return [6.4, 9.2].map((y) => [f, 0.4, l - 0.2, y, y + 0.75, 0, 0.7, MAUVE]); }), ...range(10).map((k) => ['C', 0.05 + k * 0.33, 0.13 + k * 0.33, 4, 13.2, 0.05, 0.25, 0x241f28]), ...range(7).map((k) => ['C', 0, 3.16, 4.9 + k * 1.3, 4.98 + k * 1.3, 0.03, 0.12, 0x5a5168]),
    ['near', 0, 1.4, 2.95, 4.5, -0.1, 0.1, 0xe9e8e2], ['near', 0, 1.4, 4.8, 5.8, -0.05, 0.05, 0xe9e8e2], ...[0.5, 1.7, 2.9].map((u) => ['N', u, u + 0.9, 4.3, 5.1, 0.05, 0.4, 0xdfddd6]), ['N', 5, 5.8, 9.9, 10.5, 0.7, 1.05, 0xdfddd6],
  ],
  sweeps: [{ path: [['N', 0], ['N'], ['C'], ['M']], col: YOLK, profile: [[0, 2.55], [0.9, 2.6], [0.9, 3.85], [0, 3.95]] }],
  rails: [['M', 0, M_LONG, 12.4, 1.5, 0.12, 'bars', 0x3f4c63], ['C', 0, 3.16, 12.4, 1.5, 0.14, 'bars', 0x3f4c63], ['N', 0, N_LONG, 12.4, 1.5, 0.12, 'bars', 0x3f4c63]],
  boards: [
    ['M', 7.9, 9.95, 0, 2.5, 0.05, 'door', 0.06], ['M', 0.9, 7, 0, 2.35, 0.05, 'sprayed'], ['C', 0.4, 2.8, 0, 2.35, 0.05, 'dull'], ['M', 2.3, 5.1, 2.7, 3.75, 0.92, 'marmita', 0.15], ['C', 0.6, 2.6, 2.75, 3.7, 0.92, 'marmita', 0.15], ['C', 0.03, 3.13, 4, 12.35, 0.025, 'mirrors'],
    ['near', 0.03, 1.37, 2.98, 4.47, 0.12, 'menu', 0.15], ['far', 0.03, 1.37, 2.98, 4.47, 0.12, 'menu', 0.15], ['near', 0.03, 1.37, 4.83, 5.77, 0.07, 'grill', 0.15], ['far', 0.03, 1.37, 4.83, 5.77, 0.07, 'grill', 0.15],
    ['M', 0.8, 6.7, 4.25, 5.9, 0.04, 'pane'], ['M', 7.8, 9.9, 4.25, 5.9, 0.04, 'three'], ...[7.2, 10].flatMap((y) => [['M', 0.8, 3.75, y, y + 1.45, 0.04, 'four'], ['M', 3.75, 6.7, y, y + 1.45, 0.04, 'four'], ['M', 7.8, 9.9, y, y + 1.45, 0.04, 'three'], ['N', 0.6, 3.9, y, y + 1.45, 0.04, 'four'], ['N', 5.2, 8.6, y, y + 1.45, 0.04, 'four']]), ['N', 5.2, 8.4, 4.25, 5.6, 0.04, 'pane'],
    ['N', 0.8, 4.2, 0.1, 2.3, 0.04, 'red'], ['N', 4.8, 8.6, 0.1, 2.3, 0.04, 'red'],
  ],
  pictures: {
    door: [160, 194, (g, w, h) => { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#4a5154'), f.addColorStop(0.5, '#23272a'), f.addColorStop(1, '#121416'), (g.fillStyle = f), g.fillRect(0, 0, w, h), (g.fillStyle = '#4b4038'); for (const x of [0, 0.32, 0.68, 0.97]) g.fillRect(w * x, 0, 5, h); g.fillRect(0, 0, w, 5), g.fillRect(0, h * 0.24, w, 4), (g.fillStyle = '#9b9a94'), g.fillRect(w * 0.63, h * 0.5, 4, 40); }],
    sprayed: [560, 210, sprayed], dull: [180, 170, (g, w, h) => { slats('#6f7072', '#4a4b4e', '#44464a')(g, w, h); strokes(g, w, h, '#b0607e', 7, [[[0.12, 0.7], [0.3, 0.35], [0.42, 0.75], [0.6, 0.4]]]), strokes(g, w, h, '#5fb09c', 5, [[[0.4, 0.8], [0.62, 0.5], [0.86, 0.75]], [[0.2, 0.45], [0.5, 0.25], [0.85, 0.42]]]); }],
    marmita: [330, 124, marmita],
    menu: [140, 156, (g, w, h) => { ground(g, w, h, '#ecebe5'); says(g, 'ΜΑΓΕΙΡΕΙΟΝ', w / 2, 20, w - 14, 'slab', 19, '#33302c'); g.strokeStyle = '#6b6861', g.lineWidth = 1.5, g.strokeRect(12, 34, w - 24, 22), says(g, 'στὴ χόβολη', w / 2, 46, w - 34, 'brush', 16, '#33302c'); ['ΣΟΥΠΕΣ', 'ΣΑΛΑΤΕΣ', 'ΟΣΠΡΙΑ', 'ΣΤΑ ΚΑΡΒΟΥΝΑ', 'ΦΑΓΗΤΑ ΣΕ ΠΑΚΕΤΟ'].forEach((t, k) => says(g, t, w / 2, 72 + k * 17, w - 20, 'plain', 12, '#33302c')); }],
    grill: plate(150, 104, '#efeee9', [['σουβλάκι', 0.2, 'slab', 24, '#33302c'], ['χειροποίητο', 0.42, 'slab', 24, '#33302c'], ['ΚΕΜΠΑΠ - ΓΥΡΟΣ', 0.65, 'slab', 17, '#33302c'], ['ΚΑΛΑΜΑΚΙ', 0.85, 'slab', 17, '#33302c']]),
    // the pale houses over the way and the sky, as the glass of the corner shows them
    mirrors: [150, 404, (g, w, h) => { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#a9c6de'), f.addColorStop(0.45, '#c9d3d6'), f.addColorStop(1, '#8d8a82'), (g.fillStyle = f), g.fillRect(0, 0, w, h); (g.fillStyle = '#d8cfbd'), g.fillRect(w * 0.3, h * 0.34, w * 0.7, h * 0.66); for (let y = 0.4; y < 0.97; y += 0.12) { (g.fillStyle = '#6a6660'); for (const x of [0.38, 0.6, 0.82]) g.fillRect(w * x, h * y, w * 0.13, h * 0.055); (g.fillStyle = '#b3a994'), g.fillRect(w * 0.3, h * (y + 0.07), w * 0.7, 4); } (g.fillStyle = 'rgba(52,44,56,.4)'), g.fillRect(0, 0, w * 0.12, h), g.fillRect(0, h * 0.72, w, h * 0.28); }],
    pane: [260, 74, (g, w, h) => { ground(g, w, h, '#43382f'); (g.fillStyle = '#b0a08b'), g.fillRect(5, 5, w - 10, h - 24), (g.fillStyle = '#5b6466'), g.fillRect(5, h - 19, w - 10, 14), (g.fillStyle = '#43382f'), g.fillRect(w / 2 - 2, 5, 4, h - 10); }],
    four: [240, 118, (g, w, h) => { ground(g, w, h, '#3b322c'); for (let k = 0; k < 4; k++) { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#9fbfda'), f.addColorStop(1, k % 2 ? '#5d7688' : '#8aa3b2'), (g.fillStyle = f), g.fillRect((w * k) / 4 + 5, 7, w / 4 - 9, h - 14); } }],
    three: [170, 118, (g, w, h) => { ground(g, w, h, '#3b322c'); for (let k = 0; k < 3; k++) (g.fillStyle = ['#a9c3d2', '#6f8794', '#93aebd'][k]), g.fillRect((w * k) / 3 + 5, 7, w / 3 - 9, h - 14); }],
    red: [170, 100, slats('#74291c', '#5d2016', '#7d2f20')],
  },
};

const BEIGE = 0xdbc9af, TRIM = 0xc4b79f, B_LONG = 17.4, K_LONG = 13.85, STEPS = range(4).map((k) => 3.3 + k * 3.1);
const parapet = (f, a, z) => STEPS.flatMap((y) => [[f, a - 0.1, z + 0.1, y - 0.35, y + 0.05, 0, 1.4, TRIM], [f, a, z, y + 0.05, y + 0.95, 1.15, 1.32, TRIM], [f, a - 0.08, z + 0.08, y + 0.92, y + 1.05, 1.1, 1.42, 0xd0c4ad]]);
const garden = {
  name: 'soutsou-vassou garden', at: AT, seed: 5652, levels: 5, gf: 3.3, fh: 3.1, back: 1, first: 9, sun: true, paint: BEIGE,
  ring: [[-25.9, 10, 2], [-24.5, 5.4, 2], [-26, 5, 0], [-23.2, -3.6, 1], [-6.6, 1.6, 1], [-10.8, 14.8, 0]],
  frames: { B: { wall: 3 }, K: { wall: 4 } },
  storeys: { 3: [[B_LONG, 'blind']], 4: [[K_LONG, 'blind']] },
  plain: [['B', 0, null, -0.8, 3.3, 0, BEIGE], ['K', 0, null, -0.8, 3.3, 0, 0xdcc6a4]],
  panes: [
    ...STEPS.slice(0, 3).flatMap((y, k) => [['B', 0.6, 3.6, y, y + 3, 0.03, WINDOW, 0, 1, k + 1], ['B', 4.1, 11.5, y + 0.05, y + 2.9, 0.03, FRENCH, 0, 2, k + 1], ['B', 12, 15, y, y + 3, 0.03, WINDOW, 0, 1, k + 1], ['K', 0.2, 8, y + 0.05, y + 2.9, 0.03, FRENCH, 0, 2, k + 1], ['K', 8.6, 11.6, y, y + 3, 0.03, WINDOW, 0, 1, k + 1]]),
  ],
  boxes: [...parapet('B', 4, 11.6), ...parapet('K', 0.05, 8.1), ['K', 4.1, 4.3, -0.2, 2.75, 0, 0.1, 0xe3e0d8], ['K', 6.95, 7.15, -0.2, 2.75, 0, 0.1, 0xe3e0d8], ['K', 4.1, 7.15, 2.6, 2.8, 0, 0.12, 0xe3e0d8], ['K', 0, K_LONG, 3.05, 3.2, 0, 0.14, TRIM], ['B', 0, B_LONG, 12.45, 12.75, 0, 0.35, 0xb39d84], ['K', 0, K_LONG, 12.45, 12.75, 0, 0.35, 0xb39d84], ['B', 17.05, B_LONG, -0.8, 12.6, 0, 0.12, 0xb3907a],
    ['B', 14.1, 14.9, 10.1, 10.7, 0.05, 0.4, 0xdfddd6], ['K', 8, 8.7, 7.2, 7.8, 0.05, 0.4, 0xdfddd6], ['B', 0.3, 16.6, -0.6, 0.55, 2.4, 2.65, 0xa89d88]],
  cloths: [['B', 5.8, 9.8, 9.2, 1.5, 0.9, 0x3a5648], ['B', 5, 11, 12.3, 1.5, 0.7, 0xa8a59a], ['K', 0.6, 5, 15.5, 1.6, 0.4, 0xa4552f, -1.6]],
  rails: [['B', 0.3, 16.6, 0.55, 0.85, 2.52, 'bars', 0x54584f], ['B', 0.5, 12, 12.7, 1.4, 0.1, 'plant', 0x5f7a55]],
  hedges: [['B', 0.8, 11, 1.5, 1.9], ['B', 1.2, 10, 1.9, 1.5], ['B', 12.5, 15.8, 1.4, 1.1]],
  boards: [...STEPS.flatMap((y) => [['B', 4, 7.8, y + 0.1, y + 0.9, 1.34, 'holes'], ['B', 7.8, 11.6, y + 0.1, y + 0.9, 1.34, 'holes'], ['K', 0.05, 4.1, y + 0.1, y + 0.9, 1.34, 'holes'], ['K', 4.1, 8.1, y + 0.1, y + 0.9, 1.34, 'holes']]), ['K', 4.3, 6.95, 0, 2.6, 0.04, 'lattice'], ['K', 1.2, 3, 0.9, 2.3, 0.04, 'brown'], ['K', 9.2, 10.8, 0.9, 2.3, 0.04, 'brown'], ['B', 5, 6.4, 0.9, 2.5, 0.04, 'brown'], ['B', 8.6, 10, 0.9, 2.5, 0.04, 'brown'], ['B', 12.8, 14.3, 0.9, 2.3, 0.04, 'brown'], ['K', 7.3, 7.7, 1.9, 2.2, 0.04, 'number']],
  pictures: {
    // doors of wrought iron, and marble between them and the pane beside
    lattice: [280, 275, (g, w, h) => {
      ground(g, w, h, '#121111'); g.strokeStyle = '#231f1d', g.lineWidth = 2.5; for (let x = -h; x < w; x += 24) g.beginPath(), g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h), g.stroke();
      (g.fillStyle = '#2a2523'); for (const x of [0, 0.31, 0.6, 0.98]) g.fillRect(w * x, 0, 6, h); g.fillRect(0, h * 0.3, w, 6), g.fillRect(0, h - 8, w, 8);
      (g.fillStyle = '#8f8d8a'), g.fillRect(w * 0.63, 0, 32, h), g.fillRect(w * 0.63, h * 0.32, w * 0.37, 26), (g.strokeStyle = '#74726f'), (g.lineWidth = 2); for (let y = -20; y < h; y += 34) g.beginPath(), g.moveTo(w * 0.63, y + 26), g.quadraticCurveTo(w * 0.68, y + 4, w * 0.63 + 32, y + 12), g.stroke();
    }],
    // the openings in the parapets, with a trellis of tiles in every other one
    holes: [320, 66, (g, w, h) => { ground(g, w, h, '#c4b79f'); for (let k = 0; k < 7; k++) { const x = 12 + k * 44; (g.fillStyle = '#5a5046'), g.fillRect(x, 14, 34, 36), (g.strokeStyle = '#c4b79f'), (g.lineWidth = 3); if (k % 2) for (const [a, c] of [[0, 34], [34, 0]]) g.beginPath(), g.moveTo(x + a, 14), g.lineTo(x + c, 50), g.stroke(); } }],
    brown: [100, 96, slats('#6d5146', '#4a372f', '#cfc3ac')], number: plate(40, 30, '#1f55a0', [['15', 0.56, 'plain', 21, '#fff']]),
  },
  glows: [['K', 6, 1, 2.4, 1.8, 1.6, 1.1]],
};

const PEACH = 0xe0cdb4, ROSE = 0xc29d90, L_LONG = 16.59, Q_LONG = 10.25, C_LONG = 4.81, DECKS = range(3).map((k) => 3.8 + k * 3.3);
const decks = (f, a, z) => DECKS.map((y) => [f, a, z, y - 0.3, y + 0.05, 0, 1.45, ROSE]);
const peach = {
  name: 'soutsou-vassou peach', at: AT, seed: 7094, levels: 5, gf: 3.8, fh: 3.3, back: 1, first: 9, sun: true, paint: PEACH,
  ring: [[-10.8, -32.3, 0], [0.1, -29.2, 1], [-4.3, -13.2, 1], [-8.8, -11.5, 1], [-18.4, -15.1, 0]],
  frames: { L: { wall: 1 }, C: { wall: 2 }, Q: { wall: 3 } },
  storeys: { 1: [[L_LONG, 'blind']], 2: [[C_LONG, 'blind']], 3: [[Q_LONG, 'blind']] },
  plain: [['L', 0, 3.4, -0.8, 3.8, 0, 0xcdb698], ['L', 3.4, null, -0.8, 3.8, 0, 0xcfae80], ['C', 0, null, -0.8, 3.8, 0, PEACH], ['Q', 0, null, -0.8, 3.8, 0, PEACH]],
  panes: [
    ...DECKS.flatMap((y, k) => [['L', 1.7, 4.8, y, y + 3.1, 0.03, WINDOW, 0, 1, k + 1], ['L', 5.2, 12, y + 0.05, y + 2.9, 0.03, FRENCH, 0, 2, k + 1], ['L', 12.4, 15.5, y, y + 3.1, 0.03, WINDOW, 0, 1, k + 1], ['C', 0.9, 4, y, y + 3.1, 0.03, WINDOW, 0, 1, k + 1], ['Q', 0.2, 7.2, y + 0.05, y + 2.9, 0.03, FRENCH, 0, 2, k + 1]]),
    ['L', 6.1, 7.9, 0.1, 2.6, 0.05, DOOR],
  ],
  boxes: [
    ...decks('L', 5, 12.1), ...decks('Q', 0, 7.4), ['L', 0, L_LONG, 13.55, 13.85, 0, 0.3, 0xe6d6bd], ['C', 0, C_LONG, 13.55, 13.85, 0, 0.3, 0xe6d6bd], ['Q', 0, Q_LONG, 13.55, 13.85, 0, 0.3, 0xe6d6bd],
    ['L', 5.6, 6, -0.3, 3, 0, 0.14, 0xdedbd4], ['L', 8, 8.4, -0.3, 3, 0, 0.14, 0xdedbd4], ['L', 5.6, 8.4, 2.68, 3.05, 0, 0.16, 0xdedbd4],
    ...[[5.1, 6.1], [9.7, 6.1], [9.3, 9.4], [9, 2.9]].map(([u, y]) => ['L', u, u + 0.8, y, y + 0.6, 0.05, 0.42, 0xdfddd6]), ['L', 1.8, 2.5, 3.9, 4.5, 0.05, 0.4, 0xdfddd6], ['C', 1, 1.8, 7.2, 7.8, 0.05, 0.4, 0xdfddd6], ['C', 2.9, 3.7, 3.7, 4.3, 0.05, 0.4, 0xdfddd6], ['Q', 1.2, 2, 6.2, 6.8, 0.05, 0.4, 0xdfddd6], ['Q', 4.6, 5.4, 6.2, 6.8, 0.05, 0.4, 0xdfddd6],
    ['L', 8.4, 8.46, 3.85, 5.4, 0, 1.3, 0xc9b594], ['Q', 0, 9.6, -0.6, 0.5, 2.2, 2.4, 0xb9a88c], ['C', 0.2, C_LONG, -0.6, 0.5, 1.8, 2, 0xb9a88c],
  ],
  cloths: [['L', 5, 12, 13.4, 1.9, 0.6, 0x8b8f85], ['Q', 0.3, 7.1, 9.9, 1.5, 0.5, 0x2f6b55]],
  rails: [...DECKS.flatMap((y) => [['L', 5, 12.1, y, 0.95, 1.4, 'bars', 0x5c5a56], ['Q', 0, 7.4, y, 0.95, 1.4, 'bars', 0x5c5a56]]), ['Q', 0, 9.6, 0.5, 0.8, 2.3, 'bars', 0x55585a], ['L', 0, L_LONG, 13.85, 0.7, 0.12, 'bars', 0xd8c8ae], ['Q', 0, Q_LONG, 13.85, 0.7, 0.12, 'bars', 0xd8c8ae]],
  hedges: [['C', 0.6, 4.4, 1, 1.5]],
  boards: [['L', 2.6, 4, 1.3, 2.8, 0.04, 'pale'], ['L', 9.7, 11.2, 1, 2.6, 0.04, 'barred'], ['L', 13, 14.4, 1, 2.5, 0.04, 'pale'], ['L', 0.3, 2.5, 0.6, 2, 0.03, 'tags'], ['L', 11.6, 12.8, 1.1, 2.4, 0.03, 'more'], ['C', 1.6, 3.2, 1.2, 2.8, 0.04, 'pale'], ['Q', 1.2, 2.6, 0.4, 2.8, 0.04, 'pale'], ['Q', 4.6, 6, 0.4, 2.8, 0.04, 'pale'], ...DECKS.map((y) => ['Q', 8.4, 9.3, y + 1.2, y + 1.9, 0.04, 'slit']), ['Q', 8.4, 9.3, 1.6, 2.2, 0.04, 'slit']],
  pictures: {
    pale: [100, 104, slats('#dcd6c9', '#b9b2a3', '#e9e4d8')], slit: [70, 50, (g, w, h) => { ground(g, w, h, '#e9e4d8'); (g.fillStyle = '#5c6a72'), g.fillRect(6, 6, w - 12, h - 12), (g.fillStyle = '#e9e4d8'), g.fillRect(w / 2 - 2, 6, 4, h - 12); }],
    barred: [120, 126, (g, w, h) => { ground(g, w, h, '#e9e4d8'); (g.fillStyle = '#3b3a38'), g.fillRect(6, 6, w - 12, h - 12), (g.fillStyle = '#d6d2c6'); for (let x = 12; x < w - 8; x += 13) g.fillRect(x, 8, 3, h - 16); for (const y of [0.33, 0.66]) g.fillRect(8, h * y, w - 16, 3); (g.fillStyle = '#7a3038'); for (let x = 14; x < w - 14; x += 16) g.beginPath(), g.arc(x, h * 0.86, 7, 0, 7), g.fill(); }],
    tags: [240, 150, (g, w, h) => { ground(g, w, h, '#8f7d67'); strokes(g, w, h, '#4a4740', 5, [[[0.05, 0.42], [0.12, 0.12], [0.2, 0.42], [0.3, 0.14]], [[0.36, 0.4], [0.4, 0.14], [0.5, 0.36], [0.62, 0.16]]]), strokes(g, w, h, '#8b8a84', 4, [[[0.52, 0.55], [0.66, 0.3], [0.74, 0.6], [0.94, 0.4]]]), strokes(g, w, h, '#c9c04a', 5, [[[0.05, 0.86], [0.16, 0.66], [0.28, 0.9], [0.42, 0.68], [0.6, 0.86]]]); }],
    more: [130, 140, (g, w, h) => { ground(g, w, h, '#8f7757'); strokes(g, w, h, '#5d6f86', 4, [[[0.1, 0.4], [0.3, 0.12], [0.46, 0.42], [0.8, 0.18]], [[0.16, 0.78], [0.36, 0.54], [0.5, 0.82], [0.84, 0.62]]]); }],
  },
  glows: [['L', 7, 1, 2.4, 1.8, 1.6, 1.1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '25_23': { 26339: photo, 26962: tavern, 5652: garden, 7094: peach } };
