// The empty Interset building on Ιερά Οδός. Measured on Mapillary 1026120041347955, 339132494684052, 3159510081043545, 130507526211021, 228491086131853 and 361618172520725 (February 2022).
// Its glass is painted, not made of panes: the house is derelict, and panes would show rooms and light up at night.
import { ground, says } from './draw.js';

const AT = [-2157, -684];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const STEEL = 0x7c847e, WHITE = 0xcbccc8, RUST = 0x75655a;

/** Glass that mirrors a pale sky, with roofs of the other side at its foot if roofs is above 0. */
const mirror = (g, x, y, w, h, cols, rows, roofs = 0, seed = 5) => {
  const r = dice(seed), f = g.createLinearGradient(0, y, 0, y + h);
  f.addColorStop(0, '#7f95a6'), f.addColorStop(1, '#b3bfc6'), (g.fillStyle = f), g.fillRect(x, y, w, h);
  for (let k = 0; k < 9; k++) (g.fillStyle = 'rgba(225,232,236,.13)'), g.beginPath(), g.ellipse(x + w * r(), y + h * r(), w * 0.22, h * 0.07, -0.15, 0, 7), g.fill();
  if (roofs) for (let k = 0; k < 7; k++) { const t = h * roofs * (0.6 + 0.4 * r()); (g.fillStyle = ['#59636a', '#6b7275', '#4c565c'][k % 3]), g.fillRect(x + (w * k) / 7, y + h - t, w / 7 + 1, t); }
  for (let c = 0; c < cols; c++) for (let q = 0; q < rows; q++) (g.fillStyle = r() > 0.5 ? 'rgba(20,35,50,.09)' : 'rgba(255,255,255,.05)'), g.fillRect(x + (w * c) / cols, y + (h * q) / rows, w / cols, h / rows);
  g.fillStyle = '#28343c'; for (let c = 0; c <= cols; c++) g.fillRect(x + (w * c) / cols - 1.5, y, 3, h); for (let q = 0; q <= rows; q++) g.fillRect(x, y + (h * q) / rows - 1.5, w, 3);
};
const courses = (g, w, h, rows, seed) => {
  ground(g, w, h, '#c6cacb'); const r = dice(seed);
  for (let q = 0; q < rows; q++) { const y = (h * q) / rows; for (let k = 0; k < 4; k++) (g.fillStyle = r() > 0.5 ? 'rgba(120,122,118,.12)' : 'rgba(255,255,255,.12)'), g.fillRect((w * k) / 4, y, w / 4, h / rows); (g.fillStyle = 'rgba(95,97,94,.45)'), g.fillRect(0, y, w, 1.5); }
  for (let k = 0; k < 7; k++) (g.fillStyle = 'rgba(90,88,80,.05)'), g.fillRect(w * r(), h * r() * 0.5, 3 + 5 * r(), h * 0.5);
};
const brace = (g, w, h) => {
  for (const [wide, col, off] of [[17, 'rgba(25,30,32,.4)', 6], [15, '#8b938d', 0], [4, '#a9b0aa', -4]]) { (g.strokeStyle = col), (g.lineWidth = wide), g.beginPath(), g.moveTo(0, 6 + off), g.lineTo(w, h - 6 + off), g.moveTo(w, 6 + off), g.lineTo(0, h - 6 + off), g.stroke(); }
  (g.fillStyle = '#8b938d'), g.beginPath(), g.arc(w / 2, h / 2, 17, 0, 7), g.fill();
};
const glass = (cols, rows, roofs, crossed) => (g, w, h) => { mirror(g, 0, 0, w, h, cols, rows, roofs, cols * 7 + rows); if (crossed) brace(g, w, h); };
const stone = (crossed) => (g, w, h) => { courses(g, w, h, 8, 11); if (crossed) brace(g, w, h); };
/** Shop glass of the lane: dark, over a white plinth. */
const low = (crossed, door) => (g, w, h) => {
  mirror(g, 0, 0, w, h, 4, 3, 0.75, 23), (g.fillStyle = 'rgba(14,19,23,.76)'), g.fillRect(0, 0, w, h), (g.fillStyle = '#c4c5c1'), g.fillRect(0, h * 0.86, w, h * 0.14);
  if (door) { const x = w * 0.07, b = w * 0.27; (g.fillStyle = '#4b514e'), g.fillRect(x, h * 0.3, b, h * 0.7), (g.fillStyle = '#a6a7ad'), g.fillRect(x + 9, h * 0.34, b - 18, h * 0.64), (g.fillStyle = '#5d6066'), g.fillRect(x + b * 0.7, h * 0.62, 6, 18), g.fillRect(x + b * 0.4, h * 0.42, 10, 10); }
  if (crossed) brace(g, w, h);
};
/** Fat outlined shapes such as sprayers make: none of them is a letter. */
const SHAPES = [
  [[0, 0.05], [0.9, 0], [1, 0.3], [0.45, 0.34], [0.5, 0.5], [0.95, 0.56], [0.9, 0.8], [0.4, 0.78], [0.3, 1], [0, 0.94]],
  [[0.1, 0], [1, 0.08], [0.92, 0.36], [0.68, 0.36], [0.6, 1], [0.22, 0.96], [0.34, 0.34], [0, 0.3]],
  [[0.3, 0.02], [1, 0.1], [0.9, 0.32], [0.5, 0.34], [1, 0.62], [0.8, 0.98], [0, 0.92], [0.06, 0.7], [0.5, 0.7], [0.02, 0.4]],
  [[0, 0.1], [0.36, 0], [0.5, 0.4], [0.7, 0.04], [1, 0.12], [0.96, 0.95], [0.66, 1], [0.6, 0.66], [0.34, 0.7], [0.3, 1], [0.02, 0.9]],
  [[0.2, 0.2], [0.8, 0], [1, 0.4], [0.86, 0.9], [0.3, 1], [0, 0.7]],
];
const spray = (g, x, y, w, h, n, fill, line, seed) => {
  const r = dice(seed), b = w / n, first = seed % 5; g.lineJoin = 'round';
  for (let k = 0; k < n; k++) {
    const l = x + k * b, up = (r() - 0.5) * h * 0.14, wide = b * (0.95 + 0.2 * r()); g.beginPath();
    for (const [a, c] of SHAPES[(first + k * 2) % 5]) g.lineTo(l + a * wide, y + up + c * h); g.closePath();
    (g.strokeStyle = line), (g.lineWidth = h * 0.13), g.stroke(), (g.fillStyle = fill), g.fill();
    (g.lineWidth = h * 0.04), g.beginPath(), g.moveTo(l + wide * 0.3, y + up + h * 0.2), g.lineTo(l + wide * 0.55, y + up + h * 0.24), g.stroke();
  }
};
const tag = (g, x, y, w, h, col, seed) => { const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = 3), g.beginPath(), g.moveTo(x, y); for (let k = 1; k < 9; k++) g.quadraticCurveTo(x + (w * (k - r())) / 8, y + h * (r() - 0.5) * 2, x + (w * k) / 8, y + h * (r() - 0.5)); g.stroke(); };
function left(g, w, h) { // 6.5 m by 3.4
  courses(g, w, h, 7, 3), mirror(g, w * 0.36, 0, w * 0.64, h * 0.34, 4, 1, 0.6, 9);
  (g.fillStyle = 'rgba(95,170,200,.55)'); for (const [x, y, a] of [[0.1, 0.62, 0.07], [0.3, 0.42, 0.13], [0.62, 0.4, 0.16], [0.9, 0.5, 0.08]]) g.beginPath(), g.ellipse(w * x, h * y, w * a, h * 0.07, 0, 0, 7), g.fill();
  spray(g, w * 0.1, h * 0.42, w * 0.83, h * 0.46, 6, '#c9cdce', '#1d2022', 31);
  (g.fillStyle = '#4f8fb0'), g.fillRect(w * 0.86, h * 0.6, w * 0.035, h * 0.1), tag(g, w * 0.02, h * 0.8, w * 0.08, h * 0.1, '#3a3d40', 6), (g.fillStyle = '#4a6a86'), g.fillRect(w * 0.05, h * 0.12, w * 0.05, h * 0.07);
}
function right(g, w, h) { // 5.2 m by 3.3
  courses(g, w, h, 7, 8), mirror(g, w * 0.02, h * 0.04, w * 0.85, h * 0.8, 4, 3, 0.7, 13), (g.fillStyle = 'rgba(25,32,36,.35)'), g.fillRect(w * 0.02, h * 0.04, w * 0.85, h * 0.8);
  spray(g, w * 0.07, h * 0.3, w * 0.76, h * 0.56, 4, '#c5c8c8', '#141516', 77);
  (g.fillStyle = '#a8323f'), g.beginPath(), g.arc(w * 0.4, h * 0.66, 8, 0, 7), g.fill(), (g.fillStyle = '#3e6ea8'), g.beginPath(), g.arc(w * 0.14, h * 0.5, 7, 0, 7), g.fill(), tag(g, w * 0.84, h * 0.34, w * 0.13, h * 0.09, '#26282a', 15);
}
function entry(g, w, h) { // 2.4 m by 3.3: a white gable round the door
  ground(g, w, h, '#2c3335'), (g.fillStyle = '#c6c7c3'), g.beginPath(), g.moveTo(0, h * 0.26), g.lineTo(w * 0.42, h * 0.03), g.lineTo(w * 0.84, h * 0.26), g.lineTo(w * 0.84, h), g.lineTo(0, h), g.fill();
  (g.fillStyle = '#4a504e'), g.fillRect(w * 0.08, h * 0.31, w * 0.6, h * 0.69), (g.fillStyle = '#92969a'), g.fillRect(w * 0.11, h * 0.34, w * 0.42, h * 0.64), (g.fillStyle = '#3b4042'), g.fillRect(w * 0.44, h * 0.62, 6, 24);
  tag(g, w * 0.12, h * 0.22, w * 0.6, h * 0.05, '#45406f', 21), tag(g, w * 0.16, h * 0.55, w * 0.3, h * 0.08, '#5078a8', 22), tag(g, w * 0.18, h * 0.72, w * 0.3, h * 0.05, '#a04a52', 24);
}
function sign(g, w, h) { // 9.2 m by 1.8, seven panes wide
  mirror(g, 0, 0, w, h, 7, 1, 0, 40); const B = '#2530a0';
  (g.fillStyle = B), g.beginPath(), g.moveTo(w * 0.075, h * 0.1), g.lineTo(w * 0.118, h * 0.36), g.lineTo(w * 0.1, h * 0.72), g.lineTo(w * 0.075, h * 0.98), g.lineTo(w * 0.05, h * 0.78), g.lineTo(w * 0.022, h * 0.56), g.lineTo(w * 0.04, h * 0.3), g.fill();
  (g.strokeStyle = '#b9c6d2'), (g.lineWidth = 5), g.beginPath(), g.arc(w * 0.078, h * 0.55, h * 0.2, 1.9, 4.6), g.stroke(), (g.fillStyle = '#b8443c'), g.fillRect(w * 0.073, h * 0.42, 9, h * 0.34);
  [...'nterset'].forEach((c, k) => says(g, c, w * [0.17, 0.262, 0.345, 0.427, 0.512, 0.605, 0.69][k], h * 0.56, w * 0.1, 'plain', h * 0.86, B, 800)), says(g, 's.a.', w * 0.83, h * 0.72, w * 0.16, 'plain', h * 0.5, B, 800);
}
function scrawl(g, w, h) { ground(g, w, h, '#bdbcb4'), (g.fillStyle = 'rgba(120,170,90,.6)'), g.fillRect(0, h * 0.6, w * 0.4, h * 0.2), spray(g, w * 0.08, h * 0.12, w * 0.8, h * 0.36, 2, '#8f9393', '#17191a', 51), spray(g, w * 0.08, h * 0.54, w * 0.8, h * 0.34, 2, '#8f9393', '#17191a', 58); }

const pillars = [[5.4, 5.95], [11.3, 11.9], [17.5, 18.2], [22.9, 23.6], [28.1, 28.87]];
const interset = {
  name: 'iera-odos-h5 interset', at: AT, seed: 10576, levels: 2, gf: 3.5, fh: 5.5, back: 0, first: 9, paint: WHITE, slab: [0.2, STEEL],
  // the map draws the front 1.6 m too long: a low wall stands in that gap
  ring: [[2.3, -31.7, 0], [19.3, -24.4, 2], [5.98, 2.66, 1], [-8.6, -4.9, 1]],
  frames: { E: { wall: 1 }, N: { wall: 2 }, W: { wall: 3 }, B: { wall: 2, from: [7.6, 0.9], to: [11.9, 2.2] }, C: { wall: 2, from: [11.9, 2.2], to: [16.2, 0.9] } },
  storeys: { 0: [[18.5, 'blind']], 1: [[30.16, 'blind']], 2: [[16.42, 'blind']], 3: [[28.87, 'blind']] },
  worn: { E: 0.5, N: 0.3, W: 0.3 },
  plain: [['N', 0, null, -0.8, 3.5, 0, WHITE, 0.3], ['W', 0, null, -0.8, 3.5, 0, WHITE, 0.3], ['E', 0, null, -0.8, 3.5, 0, 0xc6c0b0, 0.6]],
  boxes: [
    ['N', -0.3, 16.42, 7.1, 9.05, 0, 0.3, WHITE], ['W', 0, 28.87, 7.1, 9.05, 0, 0.3, WHITE],
    ...[[-0.35, 0.4], [7.05, 7.6], [10.05, 10.65], [15.9, 16.42]].map(([a, z]) => ['N', a, z, -0.8, 7.08, 0, 0.35, STEEL]), ...pillars.map(([a, z]) => ['W', a, z, -0.8, 7.08, 0, 0.35, STEEL]),
    ['N', 0.4, 15.9, 6.85, 7.08, 0, 0.28, 0x59615d], ['N', 0.4, 15.9, 3.4, 3.62, 0, 0.25, STEEL], ['W', 0, 28.1, 6.85, 7.08, 0, 0.28, 0x59615d], ['W', 0, 28.1, 3.42, 3.62, 0, 0.25, STEEL],
    ['W', 16.65, 17.5, -0.1, 6.85, 0, 0.05, 0x23292c],
    ['W', 0, 5.35, 3.3, 3.41, 0.05, 1.5, RUST], ['W', 11.95, 19.6, 3.3, 3.41, 0.36, 1.5, RUST], ['W', 0, 5.35, 3.24, 3.48, 1.5, 1.58, 0x8a8f8a], ['W', 11.95, 19.6, 3.24, 3.48, 1.5, 1.58, 0x8a8f8a],
    ['B', 0, 4.49, 3.4, 3.62, -0.08, 0, STEEL], ['C', 0, 4.49, 3.4, 3.62, -0.08, 0, STEEL],
    ['N', 16.44, 18, -0.8, 2.7, -0.35, -0.05, 0xbdbcb4],
  ],
  floors: [['N', [[7.6, 0], [16.2, 0], [16.2, 0.9], [11.9, 2.2], [7.6, 0.9]], 3.6, true, 0x8b8f8b], ['N', [[7.6, 0], [16.2, 0], [16.2, 0.9], [11.9, 2.2], [7.6, 0.9]], 3.42, false, 0x6f7572]],
  rails: [['B', 0, 4.49, 3.62, 1, -0.04, 'bars', 0x8f9691], ['C', 0, 4.49, 3.62, 1, -0.04, 'bars', 0x8f9691]],
  boards: [
    ['N', 0.45, 7.0, 0, 3.4, 0.05, 'left'], ['N', 7.62, 10.03, 0, 3.4, 0.05, 'entry'], ['N', 10.68, 15.88, 0, 3.4, 0.05, 'right'],
    ['N', 1.8, 2.95, 4.2, 6.85, 0.05, 'strip'], ['N', 2.95, 7.03, 3.62, 6.85, 0.05, 'glass'], ['N', 7.62, 10.03, 3.62, 6.85, 0.05, 'pair'], ['N', 10.67, 15.3, 3.62, 6.85, 0.05, 'glass'],
    ['N', 1.8, 4.4, 7.25, 9, 0.33, 'band'], ['N', 4.4, 13.6, 7.25, 9, 0.33, 'sign'], ['N', 13.6, 15.8, 7.25, 9, 0.33, 'band'],
    ['W', 0.05, 5.38, 0, 3.3, 0.05, 'lowdoor'], ['W', 5.97, 11.28, 0, 3.42, 0.05, 'lowcross'], ['W', 11.92, 16.65, 0, 3.3, 0.05, 'lowdoor'],
    ['W', 0.05, 5.38, 3.62, 6.85, 0.05, 'glass'], ['W', 5.97, 11.28, 3.62, 6.85, 0.05, 'cross'], ['W', 11.92, 16.65, 3.62, 6.85, 0.05, 'glass'],
    ['W', 18.22, 22.88, 0, 3.42, 0.05, 'stone'], ['W', 18.22, 22.88, 3.62, 6.85, 0.05, 'stone'], ['W', 23.62, 28.08, 0, 3.42, 0.05, 'stonecross'], ['W', 23.62, 28.08, 3.62, 6.85, 0.05, 'stonecross'],
    ['W', 19.5, 20.4, 5.1, 6.3, 0.08, 'strip'], ...[0, 1, 2, 3, 4, 5].map((k) => ['W', 0.05 + 2.8 * k, 2.85 + 2.8 * k, 7.25, 9, 0.33, 'band']),
    ['N', 16.46, 17.98, 0, 2.68, -0.02, 'scrawl'],
  ],
  pictures: {
    left: [620, 322, left], right: [510, 333, right], entry: [220, 310, entry], scrawl: [140, 246, scrawl], sign: [700, 134, sign], band: [150, 94, glass(2, 1, 0)], strip: [60, 130, glass(1, 2, 0)], pair: [130, 176, glass(2, 3, 0.25)],
    glass: [300, 220, glass(4, 3, 0.22)], cross: [340, 206, glass(4, 3, 0.22, true)], lowdoor: [340, 210, low(false, true)], lowcross: [340, 219, low(true, false)], stone: [280, 200, stone(false)], stonecross: [280, 204, stone(true)],
  },
  hedges: [['N', 1, 13, 7.6, 0.4]],
  street: [['mulberry', 'N', 2.7, 7, 1.3], ['orange', 'N', 8.4, 8.3, 1], ['mulberry', 'N', 14.6, 6.8, 1.3], ['cabinet', 'N', -0.6, 7.5]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '9_24': { 10576: interset } };
