// Ερμού with Λεωκορίου, Ψυρρή. Mapillary 2825776771061156 (April 2022), 999617790741379 (June 2022), 1720756721701143 and 1289928468567148 (June 2023), 835942145993463, 674960772237047, 1272290201326069 and 2080802482763150 (December 2025).
// The map gives the row of low shops on the south side four to six storeys: they have one, and the ruin behind them is what one sees above.
import { BIG, CAFE, CLOTHES, DOOR, OFFICE, SHOP, SMALL, ground, says } from './draw.js';

const AT = [-1109, -192];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
/** Tags of the sprayers: strokes only, nothing to be read. */
const tags = (g, x, y, w, h, n, col, seed, thick) => {
  const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = thick), (g.lineCap = 'round'), (g.lineJoin = 'round');
  for (let k = 0; k < n; k++) { const a = x + (w * k) / n, b = w / n; g.beginPath(), g.moveTo(a + b * 0.1, y + h * r()); for (let i = 0; i < 4; i++) g.quadraticCurveTo(a + b * r(), y + h * r(), a + b * (0.15 + 0.8 * r()), y + h * r()); g.stroke(); }
};
const blobs = (g, x, y, w, h, n, cols, seed) => { const r = dice(seed); for (let k = 0; k < n; k++) (g.fillStyle = cols[k % cols.length]), (g.strokeStyle = '#23242a'), (g.lineWidth = 2.5), g.beginPath(), g.ellipse(x + (w * (k + 0.5)) / n, y + h * (0.35 + 0.3 * r()), (w / n) * 0.62, h * (0.28 + 0.18 * r()), r() - 0.5, 0, 7), g.fill(), g.stroke(); };
const sash = (g, w, h) => { ground(g, w, h, '#ece9e3'); const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#7d8c96'), f.addColorStop(1, '#2c343b'), (g.fillStyle = f); for (const [y, a] of [[0.05, 0.24], [0.33, 0.62]]) g.fillRect(w * 0.09, h * y, w * 0.38, h * a), g.fillRect(w * 0.53, h * y, w * 0.38, h * a); };
/** An upper window with its raised frame and the little cornice on top. */
const win = (f, u0, u1, y0, y1, col) => [[f, u0 - 0.2, u1 + 0.2, y0 - 0.12, y1 + 0.2, 0, 0.05, col], [f, u0 - 0.32, u1 + 0.32, y1 + 0.2, y1 + 0.38, 0, 0.2, col]];

const RED = 0x9c3b33, UPPER = 0xf7f4ee, GREY = 0xa19ea6, IRON = 0x2b2b2d;
const RW = [[6.8, 8], [8.65, 9.9], [11.2, 12.55], [13.2, 14.5]], UW = [[4.7, 5.5], [7.1, 8], [8.9, 9.7], [11.5, 12.3], [13.5, 14.3]];
const placard = (g, w, h) => { ground(g, w, h, '#e4ded4'); (g.strokeStyle = '#8d3a33'), (g.lineWidth = 2), g.beginPath(), g.arc(w / 2, h * 0.17, w * 0.2, 0, 7), g.stroke(); says(g, 'Concept', w / 2, h * 0.38, w * 0.86, 'slab', w * 0.24, '#9a4038'), says(g, 'Store', w / 2, h * 0.5, w * 0.8, 'slab', w * 0.27, '#9a4038'), tags(g, w * 0.12, h * 0.66, w * 0.76, h * 0.22, 3, '#2a2a2e', 7, 3); };
const tagged = (g, w, h) => { ground(g, w, h, '#9c3b33'); tags(g, w * 0.08, h * 0.05, w * 0.84, h * 0.22, 4, '#25211f', 11, 2.5), tags(g, w * 0.08, h * 0.36, w * 0.84, h * 0.24, 3, '#e6ddd8', 5, 3.5), tags(g, w * 0.08, h * 0.72, w * 0.84, h * 0.2, 4, '#25211f', 23, 2.5); };
const red = {
  name: 'ermou-leokoriou red', at: AT, seed: 6613, levels: 2, gf: 4.3, fh: 4.3, back: 0, first: 1, paint: UPPER, slab: [0.2, UPPER], worn: 0.1,
  ring: [[-19.1, -18.3, 0], [-6.3, -16.4, 1], [-3.3, -11.6, 1], [-5.3, -8.9, 1], [-20.2, -11.7, 0]],
  frames: { L: { wall: 1 }, K: { wall: 2 }, C: { wall: 3 } },
  storeys: { 1: [[5.65, 'blind']], 2: [[3.36, 'blind']], 3: [[15.24, 'blind']] },
  plain: [['L', 0, null, -0.8, 4.3, 0, RED], ['K', 0, null, -0.8, 4.3, 0, RED], ['C', 0, 3.85, -0.8, 8.6, 0.02, GREY], ['C', 3.85, null, -0.8, 4.3, 0, RED]],
  panes: [
    ...RW.map(([a, z], k) => ['C', a, z, 0.45, 3.75, 0.07, SHOP, CLOTHES]), 
    ['C', 0.3, 2.2, 0.4, 3.4, 0.07, BIG, OFFICE], ['C', 2.65, 3.55, 0, 2.7, 0.07, DOOR],  
    ['K', 1, 2.35, 0, 3.75, 0.07, DOOR],  ['L', 1, 2.3, 0.45, 3.75, 0.07, SHOP, CLOTHES], ['L', 3.4, 4.7, 0.45, 3.75, 0.07, SHOP, CLOTHES],  
  ],
  boxes: [
    ...UW.flatMap(([a, z]) => win('C', a, z, 5, 7.3, UPPER)), ...win('K', 1.15, 2.2, 4.6, 7.2, UPPER), ...win('L', 1.2, 2.1, 5, 7.3, UPPER), ...win('L', 3.6, 4.5, 5, 7.3, UPPER),
    ...[...RW.map((x) => ['C', ...x]), ['L', 1, 2.3], ['L', 3.4, 4.7], ['K', 1, 2.35]].flatMap(([f, a, z]) => [[f, a - 0.12, z + 0.12, 0.1, 3.88, 0, 0.05, 0x3b4043], [f, a, z, 2.75, 2.9, 0.05, 0.13, 0x3b4043]]),
    ...[1.1, 1.65, 2.2, 2.75, 3.3].flatMap((y) => [['C', 3.9, 15.24, y, y + 0.035, 0, 0.025, 0x6d2823], ['K', 0, 3.36, y, y + 0.035, 0, 0.025, 0x6d2823], ['L', 0, 5.65, y, y + 0.035, 0, 0.025, 0x6d2823]]),
    ['C', 3.85, 15.24, -0.6, 0.42, 0, 0.1, 0xb9b1a4], ['K', 0, 0.85, -0.6, 0.42, 0, 0.1, 0xb9b1a4], ['K', 2.5, 3.36, -0.6, 0.42, 0, 0.1, 0xb9b1a4], ['L', 0, 5.65, -0.6, 0.42, 0, 0.1, 0xb9b1a4],
    ['C', 3.85, 15.24, 4.15, 4.35, 0, 0.16, UPPER], ['L', 0, 5.65, 4.15, 4.35, 0, 0.16, UPPER], ['C', 3.85, 15.35, 8.3, 8.65, 0, 0.45, UPPER], ['K', -0.1, 3.46, 8.31, 8.64, 0, 0.45, UPPER], ['L', 0, 5.7, 8.3, 8.65, 0, 0.45, UPPER],
    ['C', 5.7, 9.9, 4.36, 4.52, 0, 1.05, 0xcfc8ba], ...[6, 7.2, 8.3, 9.4].map((u) => ['C', u, u + 0.2, 3.98, 4.36, 0, 0.8, 0xcfc8ba]), ['K', 0.4, 2.96, 4.3, 4.46, 0, 1, 0xcfc8ba], ['K', 0.7, 0.9, 3.92, 4.3, 0, 0.8, 0xcfc8ba], ['K', 2.45, 2.65, 3.92, 4.3, 0, 0.8, 0xcfc8ba],
    ['C', 4.6, 5.7, 0, 2.8, 0, 0.06, 0x4a4a4c], ['C', 2.5, 6.1, 3.15, 3.27, 0, 1, 0x9a948a],
    ['C', 0, 3.85, 8.6, 11.8, -5, 0.02, GREY], ['C', 0, 3.2, 4.3, 4.5, 0.02, 0.9, 0x5a585c], ['C', 0, 3.85, 11.8, 12, -5, 0.4, 0x6c696e],
  ],
  rails: [['C', 5.72, 9.88, 4.52, 1, 1.02, 'ornate', IRON], ['K', 0.42, 2.94, 4.46, 1, 0.97, 'ornate', IRON], ['C', 0, 3.2, 4.5, 0.95, 0.87, 'bars', IRON]],
  boards: [
    ...UW.map(([a, z]) => ['C', a, z, 5, 7.3, 0.07, 'sash']), ['C', 0.5, 1.4, 5.1, 7.3, 0.07, 'sash'], ['C', 2.4, 3.3, 5.1, 7.3, 0.07, 'sash'], ['K', 1.15, 2.2, 4.6, 7.2, 0.07, 'sash'], ['L', 1.2, 2.1, 5, 7.3, 0.07, 'sash'], ['L', 3.6, 4.5, 5, 7.3, 0.07, 'sash'],
    ['K', 0.12, 0.8, 1.15, 3.05, 0.06, 'placard'], ['K', 2.6, 3.28, 1.15, 3.05, 0.06, 'placard'], ['C', 14.62, 15.2, 0.5, 2.6, 0.05, 'tagged'], ['C', 10.05, 11, 0.5, 1.7, 0.05, 'tagged']],
  pictures: { sash: [90, 190, sash], placard: [82, 228, placard], tagged: [100, 240, tagged] },
  rounds: [['C', 16.3, 1.8, 0.85, -0.4, 0.55, 0xc9bfa8], ['K', 3.1, 0.8, 0.13, -0.2, 0.65, 0xb3231d]],
  street: [['clear', 'C', -2.5, 2.8, 1.5, 'tree'], ['bush', 'C', 16.3, 1.8, 1], ['bollard', 'C', 10.1, 1.9]],
  glows: [['C', 12.8, 1.2, 2.6, 2.4, 1.6, 1.2]],
};

const PEARL = 0xf3efee, TRIM = 0xfdfbf8, GOLD = '#c79a52';
const ey = (g, w, h) => { ground(g, w, h, '#f3efee'); says(g, 'ευ', w / 2 + 3, h * 0.5 + 3, w, 'plain', h * 1.05, '#8d7a5e', 800), says(g, 'ευ', w / 2, h * 0.5, w, 'plain', h * 1.05, GOLD, 800); };
const italian = (g, w, h) => { ground(g, w, h, '#17171a'); tags(g, w * 0.03, h * 0.2, w * 0.2, h * 0.6, 5, '#c8372c', 9, 4), says(g, 'THE ITALIAN COFFEE WAY', w * 0.63, h * 0.54, w * 0.68, 'plain', h * 0.5, '#e9e7e2'); };
const roast = (g, w, h) => { ground(g, w, h, '#1b1512'); says(g, 'ITALIAN', w / 2, h * 0.2, w, 'plain', h * 0.22, '#ece6dc'), says(g, 'COFFEE ROASTERS', w / 2, h * 0.48, w * 0.9, 'plain', h * 0.24, '#ece6dc'), says(g, 'since 1870', w / 2, h * 0.8, w * 0.7, 'slab', h * 0.24, '#c8452f'); };
const EU = [1.3, 4.2, 7.1, 10, 12.9, 15.8, 18.7, 21.6];
const pearl = {
  name: 'ermou-leokoriou pearl', at: AT, seed: 9855, levels: 2, gf: 4.6, fh: 4.1, back: 0, first: 1, paint: PEARL, slab: [0.2, TRIM],
  ring: [[10, -8, 1], [11.4, -17.2, 1], [13.8, -19.2, 0], [35.7, -15.5, 0], [33.8, -4.2, 1]],
  frames: { W: { wall: 0 }, X: { wall: 1 }, E: { wall: 4 } },
  storeys: { 0: [[9.31, 'blind']], 1: [[3.13, 'blind']], 4: [[24.1, 'blind']] },
  plain: [['W', 0, null, -0.8, 4.6, 0, PEARL], ['X', 0, null, -0.8, 4.6, 0, PEARL], ['E', 0, null, -0.8, 4.6, 0, 0xf0ebe6]],
  panes: [
    ['W', 2, 3.5, 0.3, 3.55, 0.07, SHOP, OFFICE], ['W', 5.5, 6.9, 0.3, 3.55, 0.07, SHOP, OFFICE],  
    ['E', 1.2, 2.6, 0.3, 3.5, 0.07, SHOP, OFFICE], ['E', 4.1, 5.5, 0.3, 3.5, 0.07, SHOP, OFFICE], ['E', 9.7, 12.4, 0.3, 2.65, 0.07, BIG, CAFE], ['E', 12.8, 13.9, 0, 3.4, 0.07, DOOR], ['E', 15.7, 18, 0.3, 3.3, 0.07, BIG, SMALL], ['E', 19.6, 22.4, 0.3, 3.3, 0.07, BIG, CLOTHES],
  ],
  boxes: [
    ...win('W', 2.25, 3.3, 5.6, 7.8, TRIM), ...win('W', 5.7, 6.75, 5.6, 7.8, TRIM), ...win('X', 1.05, 2.05, 5.6, 7.8, TRIM), ...EU.flatMap((u) => win('E', u, u + 1.05, 5.6, 7.8, TRIM)),
    ...[['W', 2, 3.5], ['W', 5.5, 6.9], ['E', 1.2, 2.6], ['E', 4.1, 5.5]].flatMap(([f, a, z]) => [[f, a - 0.45, a - 0.05, -0.5, 3.6, 0, 0.12, TRIM], [f, z + 0.05, z + 0.45, -0.5, 3.6, 0, 0.12, TRIM], [f, a - 0.52, z + 0.52, 3.6, 3.78, 0, 0.18, TRIM], [f, a, z, 2.35, 2.45, 0.07, 0.12, TRIM]]),
    ...[['W', 9.31], ['X', 3.13], ['E', 24.1]].flatMap(([f, l], k) => { const e = 0.002 * k; return [[f, 0, l, 3.9 + e, 4.08 - e, 0, 0.14, TRIM], [f, 0, l, 4.6 + e, 4.85 - e, 0, 0.24, TRIM], [f, -0.05, l + 0.05, 8.3 + e, 8.62 - e, 0, 0.45, TRIM], [f, -0.05, l + 0.05, 8.7 + e, 8.86 - e, -0.6, 0.55, 0xa2513f]]; }),
    ['W', 0, 9.31, -0.6, 0.28, 0, 0.06, 0xc4beb6], ['X', 0, 0.8, 0, 2.6, 0, 0.06, 0xa9a39a], ['X', 0.1, 0.7, 0.1, 2.5, 0.06, 0.09, 0x8f8a82],
    ['E', 7.3, 8.3, 0, 2.8, 0, 0.05, 0xf0ede8],
    // The bins of the town stand in a row in Λεωκορίου, against the kerb.
    ...[[2.6, 0x2d5f9e], [4.3, 0x2d5f9e], [6, 0x2f5a40], [7.7, 0x2f5a40]].flatMap(([u, c]) => [['W', u, u + 1.45, 0.1, 1.15, 1.7, 2.6, c], ['W', u - 0.03, u + 1.48, 1.15, 1.27, 1.66, 2.64, 0x26292c]]),
  ],
  cloths: [['E', 9.3, 14.3, 3.75, 1.5, 0.7, 0x17171a], ['E', 15.4, 18.4, 3.75, 1.5, 0.8, 0x6d7fae]],
  boards: [
    ['W', 2.25, 3.3, 5.6, 7.8, 0.07, 'sash'], ['W', 5.7, 6.75, 5.6, 7.8, 0.07, 'sash'], ['X', 1.05, 2.05, 5.6, 7.8, 0.07, 'sash'], ...EU.map((u) => ['E', u, u + 1.05, 5.6, 7.8, 0.07, 'sash']),
    ['W', 7.7, 9, 2.3, 3.2, 0.05, 'ey', 0.12], ['X', 1.3, 2.6, 2.3, 3.2, 0.05, 'ey', 0.12], ['E', 9.35, 14.25, 3.1, 3.7, 0, 'italian', 0.1, 'cloth'], ['E', 9.7, 12.4, 2.68, 3.4, 0.07, 'roast', 0.3]],
  pictures: { sash: [90, 190, sash], ey: [110, 77, ey], italian: [588, 86, italian], roast: [297, 80, roast] },
  street: [['mulberry', 'W', 10.8, 1.9, 0.6]],
  glows: [['E', 11.6, 1.2, 2.8, 2.8, 1.9, 1.3]],
};

const CREAM = 0xd6c69b, AWN = 0xcfc6b2, TROUGH = 0xb8ab94;
/** The long trough with its grasses, which stand all along the kerb. */
const troughs = (f, us, o) => ({ boxes: us.map((u) => [f, u, u + 1.6, -0.2, 0.5, o - 0.3, o + 0.3, TROUGH]), street: us.flatMap((u) => [['bush', f, u + 0.45, o, 0.42], ['bush', f, u + 1.15, o, 0.42]]) });
const books = (g, w, h) => { ground(g, w, h, '#1a1512'); const r = dice(31); for (let y = h * 0.1; y < h * 0.94; y += h * 0.105) { let x = 4; while (x < w - 8) { const b = 3 + 8 * r(), a = h * (0.055 + 0.035 * r()); (g.fillStyle = ['#8c6a44', '#b9a27a', '#6d3a30', '#3f5560', '#d2c6a8', '#59614a', '#2e2a28'][Math.floor(7 * r())]), g.fillRect(x, y + h * 0.09 - a, b, a), (x += b + 1); } (g.fillStyle = '#3f3022'), g.fillRect(0, y + h * 0.09, w, 3); } };
const parking = (g, w, h) => {
  ground(g, w, h, '#b23a52'); says(g, 'PARKING', w * 0.5, h * 0.52, w * 0.76, 'slab', h * 0.72, '#e9d9a4', 800);
  (g.fillStyle = '#e3c04f'); for (const [x, s] of [[w * 0.015, 1], [w * 0.985, -1]]) for (let k = 0; k < 5; k++) g.beginPath(), g.moveTo(x, h * (0.05 + 0.18 * k)), g.quadraticCurveTo(x + s * w * 0.045, h * (0.06 + 0.18 * k), x + s * w * 0.07, h * (0.19 + 0.18 * k)), g.lineTo(x, h * (0.17 + 0.18 * k)), g.fill();
};
const cave = (g, w, h) => { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#15110f'), f.addColorStop(1, '#3a332d'), (g.fillStyle = f), g.fillRect(0, 0, w, h); (g.fillStyle = '#4a1a17'), g.fillRect(w * 0.8, h * 0.25, w * 0.2, h * 0.6); (g.fillStyle = '#b9bcbd'), g.beginPath(), g.ellipse(w * 0.3, h * 0.74, w * 0.17, h * 0.15, 0, 0, 7), g.fill(), (g.fillStyle = '#2b3136'), g.beginPath(), g.ellipse(w * 0.3, h * 0.67, w * 0.12, h * 0.07, 0, 0, 7), g.fill(); };
const pt = troughs('P', [0.2, 2.2, 4.2, 6.2], 3);
const park = {
  name: 'ermou-leokoriou parking', at: AT, seed: 14530, levels: 1, gf: 4.6, fh: 3, back: 0, first: 1, storeys: {}, panes: [], paint: CREAM, slab: [0.16, 0x8a7f72], worn: 0.4,
  ring: [[-18.2, 4.7, 1], [-3.4, 7.6, 0], [-11.9, 16.5, 2], [-19.5, 12.9, 0]],
  frames: { P: { wall: 0 } },
  plain: [['P', 0, 6, -0.8, 4.6, 0, 0x857d74, 0.6], ['P', 6, null, -0.8, 4.6, 0, CREAM, 0.4]],
  boxes: [['P', 5.9, 15.08, 4.5, 4.66, -0.4, 0.4, 0x7d6a5a], ['P', 0, 5.8, 3.62, 3.76, 0, 1.2, 0x4b4038], ['P', 13.3, 14.1, 3, 3.6, 0, 0.35, 0xd3d1ca], ['P', 6.1, 6.5, 0, 3, 0, 0.06, 0x3c4350], ['P', 0.3, 5, -0.1, 0.75, 0.7, 1.6, 0x6b5138], ['P', 0.4, 4.9, 0.75, 0.95, 0.75, 1.55, 0xb49c72], ...pt.boxes],
  cloths: [['P', 0, 5.7, 3.55, 2.3, 0.9, AWN]],
  boards: [['P', 6.65, 12.75, 2.95, 4.25, 0.09, 'sign', 0.12], ['P', 6.8, 12.6, 0, 2.95, 0.05, 'cave'], ['P', 0.1, 5.3, 0, 2.9, 0.05, 'books', 0.12]],
  pictures: { sign: [610, 130, parking], cave: [290, 148, cave], books: [416, 232, books] },
  street: [['clear', 'P', 14.1, 2.9, 1.5, 'tree'], ...pt.street],
  glows: [['P', 2.7, 1.3, 3, 2.6, 1.8, 1]],
};
const bt = troughs('B', [0.4, 2.3], 3);
const stall = {
  name: 'ermou-leokoriou books', at: AT, seed: 14487, levels: 1, gf: 3.8, fh: 3, back: 0, first: 1, storeys: {}, panes: [], paint: 0x8d857b, slab: [0.14, 0x5c5048], worn: 0.6,
  ring: [[-3.4, 7.6, 1], [0.5, 8.3, 0], [-6.5, 15.9, 2], [-9.3, 13.8, 0]],
  frames: { B: { wall: 0 } },
  plain: [['B', 0, null, -0.8, 3.8, 0, 0x857d74, 0.6]],
  boxes: [['B', 0.3, 3.6, -0.1, 0.75, 0.7, 1.6, 0x6b5138], ['B', 0.4, 3.5, 0.75, 0.95, 0.75, 1.55, 0xa58d69], ...bt.boxes],
  cloths: [['B', 0, 3.95, 3.5, 2.3, 0.85, 0xd8d0bd]],
  boards: [['B', 0.1, 3.85, 0, 2.9, 0.05, 'ermou books', 0.12]],
  pictures: { 'ermou books': [300, 232, books] }, street: bt.street,
};

const old = (g, w, h) => { ground(g, w, h, '#b9b4ab'); (g.fillStyle = '#cfcbc3'), g.fillRect(w * 0.12, h * 0.02, w * 0.84, h * 0.36), tags(g, w * 0.34, h * 0.12, w * 0.42, h * 0.16, 5, '#4a2320', 3, 4); (g.fillStyle = '#1e2422'), g.fillRect(w * 0.14, h * 0.38, w * 0.78, h * 0.6); (g.fillStyle = '#5f7466'); for (let k = 0; k <= 4; k++) g.fillRect(w * (0.13 + 0.195 * k), h * 0.38, 7, h * 0.6); for (const y of [0.38, 0.58, 0.78]) g.fillRect(w * 0.13, h * y, w * 0.8, 6); };
const yellow = (g, w, h) => { ground(g, w, h, '#c8b283'); (g.fillStyle = '#1d1b1a'), g.fillRect(w * 0.12, h * 0.16, w * 0.72, h * 0.3); (g.fillStyle = '#8b8c88'), g.fillRect(w * 0.2, h * 0.17, w * 0.64, h * 0.27), (g.fillStyle = '#5d5e5b'); for (let y = h * 0.18; y < h * 0.43; y += 6) g.fillRect(w * 0.2, y, w * 0.64, 2); tags(g, w * 0.2, h * 0.37, w * 0.64, h * 0.09, 7, '#8c2f2a', 13, 2.5); blobs(g, w * 0.03, h * 0.5, w * 0.94, h * 0.44, 5, ['#5c4a7a', '#8f8b86', '#4d7f8d', '#6a3f5e'], 8), tags(g, w * 0.05, h * 0.55, w * 0.9, h * 0.35, 5, '#221f2a', 15, 4); };
const ruin = (g, w, h) => { ground(g, w, h, '#a99b89'); const r = dice(77); for (let k = 0; k < 60; k++) (g.fillStyle = ['rgba(90,78,66,.16)', 'rgba(205,195,178,.2)'][k % 2]), g.fillRect(w * r(), h * r(), 20 + 60 * r(), 6 + 40 * r()); blobs(g, w * 0.05, h * 0.3, w * 0.42, h * 0.6, 5, ['#a9aaac', '#8a8d93'], 21), tags(g, w * 0.06, h * 0.32, w * 0.4, h * 0.52, 5, '#1f2024', 19, 6), blobs(g, w * 0.46, h * 0.22, w * 0.5, h * 0.68, 5, ['#5e6fa0', '#a9a67a', '#8d8f94'], 33), tags(g, w * 0.47, h * 0.28, w * 0.48, h * 0.55, 5, '#1f2024', 41, 6); };
const tall = (g, w, h) => { ground(g, w, h, '#a99b89'); (g.strokeStyle = '#3e3631'), (g.lineWidth = 12); g.beginPath(), g.moveTo(w * 0.06, h * 0.08), g.lineTo(w * 0.09, h * 0.8), g.lineTo(w * 0.17, h * 0.92), g.lineTo(w * 0.33, h * 0.88), g.lineTo(w * 0.36, h * 0.06), g.moveTo(w * 0.52, h * 0.94), g.lineTo(w * 0.51, h * 0.07), g.lineTo(w * 0.76, h * 0.1), g.lineTo(w * 0.77, h * 0.48), g.lineTo(w * 0.52, h * 0.52), g.moveTo(w * 0.92, h * 0.05), g.lineTo(w * 0.91, h * 0.66), g.moveTo(w * 0.91, h * 0.8), g.lineTo(w * 0.91, h * 0.9), g.stroke(); };
const PLASTER = 0xa99b89, STONE = 0x8b7a66;
const tt = troughs('T', [0.6, 2.6, 4.6, 6.4], 3);
// The house of the map is as high as its ruin, which stands 10 m behind the street, as three photos from different places give it: the low shops before it are a box.
const ruined = {
  name: 'ermou-leokoriou ruin', at: AT, seed: 14529, levels: 3, gf: 4.1, fh: 2.8, back: 0, first: 1, storeys: { 0: [[4.51, 'blind']] }, panes: [], paint: PLASTER, slab: [0.1, PLASTER], worn: 0.7,
  ring: [[-0.41, 18.22, 1], [4, 19.16, 0], [3.56, 21.2, 2], [-0.85, 20.28, 0]],
  frames: { T: { wall: 0, from: [-2.5, 9.9], to: [5.64, 9.9] }, G: { wall: 0, from: [-8.1, -0.4], to: [4.9, 0.7] } },
  plain: [['T', 0, 4.4, -0.8, 4.1, 0, 0xb9b4ab, 0.7], ['T', 4.4, null, -0.8, 4.1, 0, 0xc8b283, 0.7]],
  // The gable goes up towards the west in steps, for a sloping top cannot be had; its west side is bare stone.
  boxes: [['T', 0, 8.14, -0.8, 4.08, -9.4, -0.03, 0xa39a8c], ['T', 8.14, 11, -0.8, 3.7, -5.9, -3, 0xa39a8c],
    ['G', 0, 13.05, 3, 9.4, -3, 0, PLASTER], ...Array.from({ length: 16 }, (_, k) => ['G', 0.4 * k + 0.2, 13.05, 9.4 + 0.26 * k, 9.66 + 0.26 * k, -2, 0, PLASTER]), ['G', 13.05, 13.3, 3, 13.2, -2, -0.05, STONE], ...tt.boxes],
  cloths: [['T', 6, 8.1, 3.5, 1.7, 0.7, 0x8c9a86]],
  boards: [['T', 0.05, 4.38, 0, 4, 0.05, 'old'], ['T', 4.6, 7.9, 0, 3.7, 0.05, 'yellow'], ['G', 0.3, 12.9, 5, 8.6, 0.05, 'gable'], ['G', 6.3, 9.9, 8.65, 12, 0.05, 'strokes'], ['G', 5.3, 6.8, 12.1, 13, 0.05, 'sky']],
  pictures: { old: [390, 360, old], yellow: [300, 336, yellow], gable: [660, 188, ruin], sky: [48, 30, (g, w, h) => ground(g, w, h, '#b9d0e4')], strokes: [170, 160, tall] },
  street: tt.street,
};

const etos = (g, w, h) => { ground(g, w, h, '#3b3a3b'); ['#d2402f', '#e08a2c', '#e3c23a', '#3c78b8'].forEach((c, k) => says(g, 'ETOS'[k], w * (0.55 + 0.075 * k), h * 0.5, w * 0.09, 'plain', h * 0.8, c, 800)); (g.fillStyle = '#d9d9d6'), g.fillRect(0, h * 0.93, w, h * 0.07); };
const kiosk = (g, w, h) => {
  ground(g, w, h, '#c9a46a'); (g.fillStyle = '#b5583a'), g.fillRect(0, h * 0.13, w, h * 0.16);
  blobs(g, 0, h * 0.42, w * 0.5, h * 0.52, 4, ['#a9b06a', '#7f9a72', '#c9c48a'], 6), tags(g, w * 0.03, h * 0.45, w * 0.42, h * 0.45, 3, '#22242a', 27, 5), (g.fillStyle = '#1e1c1c'), g.fillRect(w * 0.55, h * 0.34, w * 0.34, h * 0.64), blobs(g, w * 0.9, h * 0.35, w * 0.1, h * 0.6, 1, ['#b9a07a'], 9);
  (g.fillStyle = '#d9ad4c'), g.fillRect(w * 0.12, h * 0.17, w * 0.76, h * 0.16); says(g, 'Αγορές Πωλήσεις', w * 0.5, h * 0.215, w * 0.7, 'slab', h * 0.05, '#5a2a1c'), says(g, 'Παλαιών Βιβλίων & Περιοδικών', w * 0.5, h * 0.285, w * 0.72, 'slab', h * 0.05, '#5a2a1c');
};
const shop = {
  name: 'ermou-leokoriou etos', at: AT, seed: 14527, levels: 1, gf: 4.2, fh: 3, back: 0, first: 1, storeys: {}, paint: 0xc9b98f, slab: [0.14, 0x4a4848], worn: 0.3,
  ring: [[8.5, 10, 1], [14.6, 18.1, 2], [7.2, 27.4, 0], [-0.6, 20.8, 0]],
  frames: { R: { wall: 0 }, Y: { wall: 1 } },
  plain: [['R', 0, 3.4, -0.8, 4.2, 0, 0xd8c79a, 0.5], ['R', 3.4, null, -0.8, 4.2, 0, 0x4a4848], ['Y', 0, null, -0.8, 4.2, 0, 0xd2b15f, 0.3]],
  panes: [['R', 3.7, 9.9, 0.05, 3.15, 0.05, BIG, CLOTHES, 4]],
  boxes: [['R', -0.05, 3.45, 3.62, 3.76, 0, 0.35, 0xa9583f], ['R', 3.45, 3.68, -0.6, 3.2, 0, 0.12, 0xc9c9c6], ['R', 9.92, 10.12, -0.6, 3.2, 0, 0.12, 0xc9c9c6], ['R', 3.4, 10.12, 3.2, 4.2, 0, 0.18, 0x3b3a3b]],
  boards: [['R', 0.05, 3.38, 0, 3.6, 0.05, 'kiosk'], ['R', 3.45, 10.08, 3.25, 4.1, 0.22, 'etos', 0.35]],
  pictures: { kiosk: [340, 367, kiosk], etos: [663, 85, etos] },
  glows: [['R', 6.8, 1.4, 3.4, 3.2, 2.1, 1.6]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '13_26': { 6613: red, 9855: pearl, 14530: park, 14487: stall, 14529: ruined, 14527: shop } };
