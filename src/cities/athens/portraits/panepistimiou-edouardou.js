// Πανεπιστημίου with Εδουάρδου Λω and Σίνα, measured on panoramas of 2022 (Mapillary 351031130420598, 575836870210840, 975708993313605, 496818405827305, 631116701732677, 786304232694370,
// 790188645533564); trees and bollards on 134167366027728, 849602296447819, 777301906692622 and 121923766934775 too. The third corner, the old bank with the tiled roof, and the Bank of Greece are models of their own.
import { BIG, CLOTHES, DOOR, PHARMACY, SMALL, ground, plate, says } from './draw.js';

const AT = [-86, -426], BAND = 6;
const row = (n, f) => Array.from({ length: n }, (_, k) => f(k));
const long = (ring, i) => { const a = ring[i], b = ring[(i + 1) % ring.length]; return Math.hypot(a[0] - b[0], a[1] - b[1]); };
const blind = (ring, ...walls) => Object.fromEntries(walls.map((i) => [i, [[long(ring, i), 'blind']]]));

// --- the eye hospital: grey stone with lines of brick, Byzantine windows in pairs, a tiled roof with its gable to Σίνα
const STONE = 0xcfc8bc, BRICK = 0x9c4a38, OCHRE = 0xc09a5e, TILE = 0x8a4636, TRIM = 0xb9b2a6;
const courses = (g, w, h, step, seed) => {
  let s = seed; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  ground(g, w, h, '#cfc8bc');
  for (let y = h, k = 0; y > 0; y -= step, k++) {
    for (let x = -10 * r(); x < w; ) { const l = step * (1.2 + 1.8 * r()); (g.fillStyle = ['rgba(255,250,238,.22)', 'rgba(120,108,92,.16)', 'rgba(170,140,105,.16)', 'rgba(255,255,255,.05)'][Math.floor(4 * r())]), g.fillRect(x, y - step, l - 1, step), (x += l); }
    (g.fillStyle = 'rgba(150,84,66,.75)'), g.fillRect(0, y - 1.5, w, 1.8);
  }
};
const arch = (g, x, w, top, bot) => { g.beginPath(), g.moveTo(x - w / 2, bot), g.lineTo(x - w / 2, top + w / 2), g.arc(x, top + w / 2, w / 2, Math.PI, 0), g.lineTo(x + w / 2, bot), g.closePath(); };
const bricks = (g, x, y, r0, r1) => { (g.fillStyle = '#a3523e'), g.beginPath(), g.arc(x, y, r1, Math.PI, 0), g.arc(x, y, r0, 0, Math.PI, true), g.fill(); g.strokeStyle = 'rgba(232,200,176,.6)', g.lineWidth = 1.3; for (let a = Math.PI; a < 2 * Math.PI; a += 0.17) g.beginPath(), g.moveTo(x + r0 * Math.cos(a), y + r0 * Math.sin(a)), g.lineTo(x + r1 * Math.cos(a), y + r1 * Math.sin(a)), g.stroke(); };
const light = (g, x, w, top, bot) => {
  arch(g, x, w, top, bot), (g.fillStyle = '#39443f'), g.fill();
  g.strokeStyle = '#9fae9f', g.lineWidth = 2, g.stroke(), g.beginPath(), g.moveTo(x, top), g.lineTo(x, bot); for (let y = bot - 26; y > top + w / 2; y -= 26) g.moveTo(x - w / 2, y), g.lineTo(x + w / 2, y); g.stroke();
};
const pairOf = (n) => [n === 2 ? 160 : 92, 190, (g, w, h) => {
  courses(g, w, h, 34, 5 + n);
  for (const x of n === 2 ? [50, 110] : [46]) bricks(g, x, 74, 25, 46);
  (g.fillStyle = '#a3523e'), g.fillRect(4, 74, 20, 16), g.fillRect(w - 24, 74, 20, 16);
  for (const x of n === 2 ? [50, 110] : [46]) light(g, x, 42, 48, h - 4);
  if (n === 2) (g.fillStyle = '#e4e0d6'), g.fillRect(74, 88, 12, h - 92), g.fillRect(68, 74, 24, 15);
}];
const LEFT = [1.5, 4.5, 7.65], RIGHT = [17.9, 20.75], ring1 = [[36.4, -12.9, 2], [48.8, 5.4, 2], [32, 16.8, 1], [19.2, -2.2, 1], [28.8, -8.5, 1], [29.07, -8.08, 1]];
const GABLE = 11.48, RIDGE = 14.85, SLOPE = 0.42;
/** A strip along both slopes of the gable, from `lo` to `hi` below the tiles. */
const chevron = (lo, hi, col, out, over = 0.1) => [['ridge', 1], ['egdir', 1]].map(([f]) => { const e = GABLE / 2 + over, y = (o, d) => RIDGE - SLOPE * o - d; return { path: [[f, -out], [f, 22.91 + out]], col, profile: [[0, y(0, lo)], [e, y(e, lo)], [e, y(e, hi)], [0, y(0, hi)]] }; });
const clinic = {
  name: 'panepistimiou-edouardou clinic', at: AT, seed: 13807, levels: 3, gf: 4.6, fh: 3.92, back: 0, first: 9, style: 5, paint: STONE, ring: ring1,
  frames: { P: { wall: 2 }, G: { wall: 3 }, J: { wall: 4 }, N: { wall: 5 }, ridge: { wall: 2, from: [0, -GABLE / 2], to: [22.91, -GABLE / 2] }, egdir: { wall: 2, from: [22.91, -GABLE / 2], to: [0, -GABLE / 2] }, D: { wall: 2, from: [9.7, 2.5], to: [13.9, 2.5] }, d: { wall: 2, from: [9.7, 0], to: [9.7, 2.5] },
    fP: { wall: 2, from: [-1.7, 3.2], to: [22.9, 3.2] }, fS: { wall: 3, from: [-8.6, 1.7], to: [14.68, 1.7] } },
  storeys: blind(ring1, 2, 3, 4, 5),
  plain: ['P', 'G', 'J', 'N'].map((f) => [f, 0, null, -0.8, 4.6, 0, STONE]),
  panes: [],
  boxes: [
    ['P', 9.7, 13.9, -0.7, 9.95, 0, 2.47, STONE], ['P', 9.55, 14.05, 9.95, 10.2, 0, 2.65, TRIM], ['P', 9.65, 13.95, 9.6, 9.95, 0, 2.56, BRICK], ['P', 9.65, 13.95, 4.45, 4.62, 0, 2.56, TRIM],
    ...[['P', 22.91], ['G', GABLE], ['N', 8.77]].flatMap(([f, l]) => [4.5, 8.72].map((y) => [f, 0, l, y, y + 0.14, 0, 0.12, TRIM])),
    ['P', 0, 22.91, 11.95, 12.38, 0, 0.32, BRICK], ['N', 0, 8.77, 11.7, 11.95, 0, 0.12, OCHRE], ['N', 0, 8.77, 11.95, 12.38, 0, 0.32, BRICK],
    // the chimneys, and the higher roof behind
    ...[3, 16.6, 19.6].map((u) => ['P', u, u + 0.8, 13, 14.9, -3.2, -2.5, 0xd9d3c8]), ['P', 5, 14, 13, 15.3, -10, -5, STONE], ['P', 4.7, 14.3, 15.3, 15.6, -10.3, -4.7, TILE],
    // the wall of the garden
    ...[['fP', 24.6, [0, 4.4, 8.4, 12.4, 16.4, 20.4, 24.6]], ['fS', 23.28, [0, 4, 8, 12, 16, 19.8]]].flatMap(([f, l, at]) => [[f, 0, l, -0.6, 0.55, -0.35, 0, 0xc0b8aa], ...at.map((u) => [f, Math.max(0, u - 0.4), Math.min(l, u + 0.4), -0.6, 2.35, -0.6, 0.06, 0xc6beb0]), ...at.map((u) => [f, Math.max(0, u - 0.46), Math.min(l, u + 0.46), 2.35, 2.52, -0.66, 0.12, 0xb0a99d]), ...at.flatMap((u) => [0.95, 1.5, 2.05].map((y) => [f, Math.max(0, u - 0.41), Math.min(l, u + 0.41), y, y + 0.06, -0.61, 0.07, 0xa06a58]))]),
  ],
  street: [['clear', 'P', 18.9, 10, 1.5, 'tree'], ['mulberry', 'P', 21.2, 6.5, 0.9]],
  rails: [['fP', 0.4, 24.2, 0.55, 1.6, -0.18, 'bars', 0x1f2a26], ['fS', 0.4, 22.9, 0.55, 1.6, -0.18, 'bars', 0x1f2a26]],
  hedges: [['fP', 0.8, 24, -1, 1.6], ['fS', 0.8, 22, -0.8, 1.5], ...[2.4, 6.6, 15, 19].flatMap((u) => [['fP', u, u + 1.4, -1.3, 3], ['fP', u + 0.4, u + 1.1, -1.3, 3.6]]), ...[17, 21].flatMap((u) => [['fS', u, u + 1.3, -0.9, 3], ['fS', u + 0.4, u + 1, -0.9, 3.5]])],
  sweeps: [
    // two thin slopes: one piece over both would close its end with tiles and hide the gable
    ...chevron(0.12, 0, TILE, 0.45, 0.55),
    { path: [['ridge', -0.02], ['ridge', 22.93]], col: STONE, profile: [[GABLE / 2, 12.3], [0, RIDGE - 0.12], [-GABLE / 2, 12.3]] },
    ...chevron(0.42, 0.06, BRICK, 0.32), ...chevron(0.78, 0.4, OCHRE, 0.16),
    { path: [['N', -0.2], ['N', 8.77]], col: TILE, profile: [[0.5, 12.38], [0.5, 12.5], [-7, 14.2]] },
  ],
  boards: [
    ['P', 0, 22.91, 0.0, 11.95, 0.03, 'front'], ['G', 0, GABLE, 0, 12.3, 0.03, 'side'], ['N', 0, 8.77, 0, 11.7, 0.03, 'side'],
    ['P', 0, 22.91, 11.55, 11.95, 0.06, 'teeth'], ['D', 0.02, 4.18, 4.65, 9.55, 0.03, 'porch'], ['d', 0.3, 2.2, 4.68, 6.95, 0.03, 'pair'],
    ...[...LEFT, ...RIGHT].flatMap((u) => [['P', u - 0.97, u + 0.97, 4.68, 6.95, 0.06, 'pair'], ['P', u - 0.97, u + 0.97, 8.9, 11.17, 0.06, 'pair']]), ...[11.75, 15.1].map((u) => ['P', u - 0.97, u + 0.97, 8.9, 11.17, 0.06, 'pair']), ['P', 14.6, 15.72, 4.68, 6.95, 0.06, 'one'],
    ...[3, 8.55].flatMap((u) => [['G', u - 0.97, u + 0.97, 4.68, 6.95, 0.06, 'pair'], ['G', u - 0.97, u + 0.97, 8.9, 11.17, 0.06, 'pair']]), ...[2.4, 6.3].flatMap((u) => [['N', u - 0.97, u + 0.97, 4.68, 6.95, 0.06, 'pair'], ['N', u - 0.97, u + 0.97, 8.9, 11.17, 0.06, 'pair']]),
    // so far out because the wall of the gable shows through it from across the street when they are closer
    ['G', GABLE / 2 - 0.95, GABLE / 2 + 0.95, 11.7, 13.6, 0.28, 'eye'],
  ],
  pictures: {
    front: [640, 334, (g, w, h) => { courses(g, w, h, 12.3, 7); for (const y of [5.75, 10.05]) (g.fillStyle = '#9c4a38'), g.fillRect(0, h * (1 - y / 11.95), w, 4); }],
    side: [330, 354, (g, w, h) => { courses(g, w, h, 12.3, 19); for (const y of [5.75, 10.05]) (g.fillStyle = '#9c4a38'), g.fillRect(0, h * (1 - y / 12.3), w, 4); }],
    pair: pairOf(2), one: pairOf(1),
    teeth: [690, 14, (g, w, h) => { ground(g, w, h, '#c79f62'); (g.fillStyle = '#7f4a34'); for (let x = 0; x < w; x += 9) g.fillRect(x, 3, 3, h); }],
    eye: [150, 150, (g, w, h) => { courses(g, w, h, 34, 3); (g.fillStyle = '#a3523e'), g.beginPath(), g.arc(75, 75, 72, 0, 7), g.fill(); g.strokeStyle = 'rgba(232,200,176,.6)', g.lineWidth = 1.5; for (let a = 0; a < 6.28; a += 0.13) g.beginPath(), g.moveTo(75 + 40 * Math.cos(a), 75 + 40 * Math.sin(a)), g.lineTo(75 + 72 * Math.cos(a), 75 + 72 * Math.sin(a)), g.stroke(); (g.fillStyle = '#cfc8bc'), g.beginPath(), g.arc(75, 75, 40, 0, 7), g.fill(), (g.fillStyle = '#2c3431'), g.fillRect(50, 60, 50, 36); }],
    porch: [330, 390, (g, w, h) => {
      courses(g, w, h, 34, 11); const x = w / 2, y = 220;
      (g.fillStyle = '#c79f62'), g.fillRect(0, 0, w, 62), (g.fillStyle = '#8a4a34'), g.fillRect(0, 60, w, 8), g.fillRect(0, 0, w, 6); g.strokeStyle = '#8a4a34', g.lineWidth = 4; for (let k = 0; k < 11; k++) g.beginPath(), g.arc(15 + 30 * k, 46, 11, Math.PI, 0), g.stroke();
      (g.fillStyle = '#c98a68'), g.beginPath(), g.arc(x, y, 96, Math.PI, 0), g.fill(), bricks(g, x, y, 92, 124), (g.fillStyle = '#a3523e'), g.fillRect(x - 124, y, 32, 14), g.fillRect(x + 92, y, 32, 14);
      light(g, x, 40, 138, 372), light(g, x - 62, 38, 204, 372), light(g, x + 62, 38, 204, 372); (g.fillStyle = '#e4e0d6'), g.fillRect(x - 38, 226, 12, 146), g.fillRect(x + 26, 226, 12, 146);
    }],
  },
};

// --- the office block on pillars next to the old bank: five wide bays full of fins
const PALE = 0xc9bbab, FIN = 0x9a9186, PITCH = 5.05, ring2 = [[-67.3, -31, 2], [-62.8, -24.3, 2], [-58.5, -27.1, 2], [-62.9, -33.7, 0], [-49.1, -43, 1], [-33.4, -19.7, 0], [-44.5, -12.3, 2], [-45.2, -13.4, 2], [-56.7, -5.7, 2], [-62.1, -13.8, 0], [-70.2, -8.4, 2], [-79.8, -22.7, 0]];
const bay = (k) => [0.9 + k * PITCH, 5.2 + k * PITCH], STORIES = [8.55, 11.4, 14.25, 17.1, 19.95];
const cross = (g, x, y, s, col) => { (g.fillStyle = col), g.fillRect(x - s * 0.17, y - s / 2, s * 0.34, s), g.fillRect(x - s / 2, y - s * 0.17, s, s * 0.34); };
const megaron = {
  name: 'panepistimiou-edouardou megaron', at: AT, seed: 3761, levels: 8, gf: 6.3, fh: 2.8, back: 0, first: 9, style: 5, paint: PALE, ring: ring2,
  // E is the front of the old bank, which has no portrait to hold its trees
  frames: { P: { wall: 4 }, E: { wall: 4, from: [-29.84, 0], to: [0, 0] }, in: { wall: 4, from: [0, -3], to: [28.1, -3] }, l: { wall: 4, from: [0.02, 0], to: [0.02, -3] }, r: { wall: 4, from: [28.08, -3], to: [28.08, 0] } },
  storeys: blind(ring2, 4),
  plain: [['P', 0, null, 4.5, 6.3, 0, PALE], ['in', 0, null, -0.7, 4.6, 0, 0x4a4541], ['l', 0, null, -0.7, 4.6, 0, 0xa3988b], ['r', 0, null, -0.7, 4.6, 0, 0xa3988b]],
  panes: [
    ...STORIES.flatMap((y, s) => row(5, (k) => ['P', ...bay(k), y - 0.1, y + 2.7, 0.03, BAND, 0, 2, s + 1])),
    ['in', 1, 5.1, 0, 2.7, 0.04, BIG, PHARMACY, 1], ['in', 7, 9.9, 0.3, 4.1, 0.04, BIG, CLOTHES, 1], ['in', 11, 13, 0.3, 4.1, 0.04, BIG, CLOTHES, 1], ['in', 13.4, 15.4, 0, 4, 0.04, DOOR, 0, 1], ['in', 16.2, 20.2, 0, 4.2, 0.04, BIG, SMALL, 2], ['in', 21.4, 26, 0, 2.6, 0.04, BIG, SMALL, 2],
  ],
  boxes: [
    ...row(5, (k) => [k * PITCH, k * PITCH + 0.9]).concat([[25.25, 28.1]]).map(([a, z]) => ['P', a, z, -0.7, 4.52, -0.9, 0.02, 0xcdc0b2]),
    // the frame of the bays, and the fins in it
    ...row(6, (k) => ['P', k * PITCH, k === 5 ? 28.1 : k * PITCH + 0.9, 6.3, 25.9, 0, 0.42, PALE]), ...[6.3, 8.1, ...STORIES.slice(1).map((y) => y - 0.35), 22.5].map((y, k) => ['P', 0, 26.2, y, y + (k ? 0.5 : 0.35), 0, 0.45, PALE]), ['P', 0, 28.1, 24.9, 25.95, 0, 0.45, PALE], ['P', 26.9, 27.05, 6.3, 25.9, 0.42, 0.46, 0x8d8176],
    ...STORIES.flatMap((y) => row(5, (k) => row(5, (j) => ['P', 1.55 + k * PITCH + j * 0.72, 1.64 + k * PITCH + j * 0.72, y + 0.1, y + 2.3, 0.05, 0.34, FIN])).flat()),
    ...row(5, (k) => ['P', bay(k)[0], bay(k)[1], 23, 24.9, 0, 0.05, 0x5f554c]),
    // boxes of air conditioning
    ...[[2.2, 1], [7.4, 1], [12.6, 0], [22.4, 0], [16.9, 2], [23.5, 2], [6.4, 3], [18.8, 4]].map(([u, k]) => ['P', u, u + 0.8, STORIES[k] + 0.05, STORIES[k] + 0.6, 0.35, 0.72, 0xd9d6ce]),
    ['in', 6.9, 7, 0, 4.2, 0, 0.12, 0xe9e4da], ['in', 9.9, 11, 0, 4.2, 0, 0.1, 0xb8aea2], ['in', 0.9, 5.3, 2.7, 4.55, 0, 0.2, 0xcfc5b6], ['in', 21.3, 26.2, 2.6, 4.55, 0, 0.15, 0x141513],
  ],
  floors: [['P', [[0, 0], [28.1, 0], [28.1, -3], [0, -3]], 4.52, false, 0xa89d90]],
  boards: [
    ...row(5, (k) => ['P', bay(k)[0], bay(k)[1], 6.65, 8.1, 0.05, 'louvres']),
    ['in', 0.95, 5.25, 2.75, 4.5, 0.22, 'pharmacy', 0.45], ['in', 7.05, 9.85, 2.35, 2.85, 0.1, 'shoes', 0.3], ['in', 11, 13, 2.35, 2.85, 0.1, 'shoes', 0.3], ['in', 21.4, 26.1, 2.65, 4.5, 0.17, 'grass', 0.2],
    ['P', 16.1, 19.9, 3.6, 4.4, 0.05, 'megaron'], ['P', 20.6, 22.1, 2.7, 4.1, 0.14, 'inside', 0.2], ['P', 0.15, 0.75, 2.9, 3.6, 0.06, 'cross', 0.8], ['P', 15.3, 16, 3, 3.7, 0.05, 'way'],
  ],
  pictures: {
    louvres: [172, 58, (g, w, h) => { ground(g, w, h, '#4a4540'); for (let y = 0; y < h; y += 5) (g.fillStyle = '#7d766d'), g.fillRect(0, y, w, 2.4); (g.fillStyle = 'rgba(30,20,14,.35)'), g.fillRect(0, 0, w, 8); }],
    pharmacy: [440, 180, (g, w, h) => { ground(g, w, h, '#d6cdbe'); const o = '#6f6a35'; cross(g, 76, 92, 84, o), cross(g, 76, 92, 60, '#d6cdbe'), cross(g, 76, 92, 46, o); says(g, 'φαρμακείο', 280, 92, 300, 'soft', 62, o); }],
    // the first letters are bars, and not to be read for certain
    shoes: [260, 48, (g, w, h) => { ground(g, w, h, '#b7ada0'); (g.fillStyle = '#4b3f38'); for (const x of [34, 48, 62]) g.fillRect(x, 6, 8, 23); says(g, 'PASS', 126, 18, 96, 'plain', 32, '#4b3f38'), says(g, 'anatomic', 190, 37, 100, 'round', 19, '#4b3f38'); }],
    grass: [430, 170, (g, w, h) => {
      ground(g, w, h, '#131412'); const f = '#ecece6'; g.strokeStyle = f, g.lineCap = 'round', g.lineWidth = 3; for (let a = -0.75; a < 0.8; a += 0.14) g.beginPath(), g.moveTo(178, 76), g.quadraticCurveTo(178 + 40 * a, 40, 178 + 66 * a, 14 + 14 * Math.abs(a)), g.stroke();
      (g.fillStyle = f), g.beginPath(), g.ellipse(176, 100, 34, 27, -0.2, 0, 7), g.fill(), g.beginPath(), g.moveTo(148, 108), g.lineTo(112, 140), g.lineTo(134, 152), g.lineTo(172, 124), g.fill(); g.strokeStyle = '#131412', g.lineWidth = 3; for (const y of [88, 100, 112]) g.beginPath(), g.moveTo(180, y), g.lineTo(208, y - 4), g.stroke();
      says(g, 'LOW GRASS', 322, 126, 200, 'tight', 44, '#2fa05a');
    }],
    megaron: plate(400, 84, '#dcd8d0', [['ΜΕΓΑΡΟΝ ΑΘΗΝΑΙ', 0.36, 'plain', 34, '#4c4a48'], ['ΠΑΝΕΠΙΣΤΗΜΙΟΥ 25 - 29', 0.75, 'plain', 22, '#6e6b67']]),
    inside: [160, 150, (g, w, h) => { ground(g, w, h, '#dfe0dc'); says(g, 'ΦΑΡΜΑΚΕΙΟ', 80, 22, 144, 'plain', 24, '#5b5f5c'), cross(g, 80, 72, 54, '#1f9a55'), says(g, 'ΕΝΤΟΣ ΣΤΟΑΣ', 80, 116, 144, 'plain', 19, '#5b5f5c'); (g.fillStyle = '#333'), g.fillRect(50, 134, 60, 4), g.beginPath(), g.moveTo(40, 136), g.lineTo(54, 128), g.lineTo(54, 144), g.fill(); }],
    way: plate(76, 76, '#d9d7d0', [['ΕΞΟΔΟΣ', 0.24, 'plain', 16, '#444'], ['ΠΡΟΣ', 0.5, 'plain', 16, '#444'], ['ΣΤΑΔΙΟΥ', 0.76, 'plain', 16, '#444']]),
    cross: [64, 76, (g, w, h) => { ground(g, w, h, '#a89d90'); cross(g, 32, 38, 58, '#17703c'), cross(g, 32, 38, 44, '#35d07a'); }],
  },
  street: [['clear', 'E', 5.8, 8.8, 1.5, 'tree'], ['mulberry', 'E', 5.4, 5, 1.1], ['bollard', 'E', 1.9, 5.7], ['bollard', 'E', -10.4, 9.9], ['bollard', 'E', -10, 5.6]],
  glows: [['P', 3, 0.4, 3, 1.9, 2.2, 1.9], ['P', 10, 0.4, 3.2, 2.4, 2, 1.5], ['P', 23.5, 0.4, 2.8, 2, 1.9, 1.3]],
};

// --- the narrow mansion on Εδουάρδου Λω, three windows wide
const CREAM = 0xc4b69c, DEEPER = 0xae9f86, ring3 = [[-55.5, 1.2, 0], [-59.6, 3.9, 0], [-61.5, 1.1, 0], [-67.2, 4.9, 2], [-74.3, -5.6, 0], [-65.8, -11.3, 2], [-58.4, -0.5, 2], [-53.6, -3.7, 2], [-54.6, -5.1, 2], [-48.1, -9.5, 2], [-45.7, -6, 2], [-43.2, -7.6, 0], [-32.8, 7.8, 0], [-37.5, 11, 0], [-33.8, 16.5, 1], [-41.7, 21.8, 0]];
const THREE = [2.1, 4.75, 7.4], hood = (u, y, w) => [['L', u - w, u + w, y, y + 0.2, 0, 0.36, 0xcfc2aa], ['L', u - w + 0.12, u + w - 0.12, y - 0.4, y, 0, 0.14, 0xcabda4]];
const mansion = {
  name: 'panepistimiou-edouardou mansion', at: AT, seed: 3762, levels: 6, gf: 4, fh: 3.3, back: 0, first: 9, style: 5, paint: CREAM, ring: ring3,
  frames: { L: { wall: 14 }, K: { wall: 14, from: [9.5, 0], to: [30.1, 0] } }, storeys: blind(ring3, 14),
  plain: [['L', 0, null, -0.8, 4, 0, DEEPER]],
  panes: [['L', 3.95, 5.55, -0.1, 3.2, 0.05, DOOR]],
  boxes: [
    ...[0.25, 0.95, 1.65, 2.35, 3.05].map((y) => ['L', 0, 9.5, y, y + 0.05, 0, 0.03, 0x7d725f]), ['L', 0, 3.7, -0.7, 0.75, 0, 0.12, 0xbab3a4], ['L', 5.8, 9.5, -0.7, 0.75, 0, 0.12, 0xbab3a4], ['L', 3.6, 3.95, -0.2, 3.4, 0, 0.2, 0xc8bca5], ['L', 5.55, 5.9, -0.2, 3.4, 0, 0.2, 0xc8bca5],
    ['L', 0, 9.5, 3.55, 4.05, 0, 0.32, 0xc3b69d], ['L', 0, 9.5, 9, 9.3, 0, 0.3, 0xcfc2aa], ['L', 0, 9.5, 14.6, 14.95, 0, 0.3, 0xcfc2aa], ['L', 0, 9.5, 14.95, 15.4, 0, 0.75, 0xcfc2aa], ['L', 0, 9.5, 17.6, 17.95, 0, 0.45, 0xcfc2aa], ['L', 0, 9.5, 20.1, 20.55, 0, 0.35, 0xb9b3a0],
    ...THREE.flatMap((u) => [...hood(u, 7.75, 0.95), ...hood(u, 13.35, 0.95)]), ...[0.05, 8.95].map((u) => ['L', u, u + 0.5, 9.3, 14.6, 0, 0.12, 0xcbbea5]),
    ['L', 2.7, 6.8, 9.75, 10, 0, 1.15, 0xc3b69d], ...[2.9, 6.3].map((u) => ['L', u, u + 0.3, 9.2, 9.75, 0, 0.8, 0xb8ab92]),
  ],
  street: [[0, 0.8], [2.8, 0.8], [5.5, 0.75], [8, 0.95], [10.6, 1.05], [11.9, 1]].map(([u, size]) => ['orange', 'K', u, 1.5, size]),
  rails: [['L', 2.75, 6.75, 10, 1, 1.1, 'ornate', 0x2b2b2a]],
  boards: [...THREE.flatMap((u) => [['L', u - 0.62, u + 0.62, 4.85, 7.3, 0.05, 'shutters'], ['L', u - 0.6, u + 0.6, 10.15, 12.9, 0.05, 'shutters'], ['L', u - 0.62, u + 0.62, 16.1, 17, 0.05, 'pane'], ['L', u - 0.65, u + 0.65, 18.5, 19.5, 0.05, 'pane']]), ...[THREE[0], THREE[2]].map((u) => ['L', u - 0.68, u + 0.68, 0.95, 3, 0.06, 'barred'])],
  pictures: {
    shutters: [96, 190, (g, w, h) => { ground(g, w, h, '#cdc1ab'); (g.fillStyle = '#4d3d31'), g.fillRect(9, 8, w - 18, h - 8); for (let y = 12; y < h; y += 6) (g.fillStyle = '#6d584a'), g.fillRect(12, y, w - 24, 3); (g.fillStyle = '#33271f'), g.fillRect(w / 2 - 2, 8, 4, h); }],
    pane: [96, 72, (g, w, h) => { ground(g, w, h, '#cdc1ab'); (g.fillStyle = '#3a3835'), g.fillRect(8, 8, w - 16, h - 16), (g.fillStyle = '#75706a'), g.fillRect(w / 2 - 2, 8, 4, h - 16); }],
    barred: [100, 150, (g, w, h) => { ground(g, w, h, '#201c19'); g.strokeStyle = '#54504a', g.lineWidth = 3; for (let x = 6; x < w; x += 11) g.beginPath(), g.moveTo(x, 0), g.lineTo(x, h), g.stroke(); for (const y of [6, 50, 100, 144]) g.beginPath(), g.moveTo(0, y), g.lineTo(w, y), g.stroke(); }],
  },
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_25': { 13807: clinic, 3761: megaron, 3762: mansion } };
