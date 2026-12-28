// Αλεξάνδρας with Πατριάρχου Ιερεμίου, across from the stadium. Measured on Mapillary 1016933202321341, 400714628796773, 620395709674835 and 1179431609302320 (July 2022), 782143643320930, 762078142217597, 769032801564851 and
// 1307570169794237 (January 2023), 158023126636629 and 973566123529336 (April 2022), moved by three to nine metres like those of the crossing with Ασκληπιού. See src/world/portrait.js for what the numbers are.
import { BIG, CAFE, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [1383, -1445];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const five = [0, 1, 2, 3, 4];
/** Shop windows and shutters are seen from further off than they are drawn for: all that is no sign is kept smaller. */
const lean = (all) => Object.fromEntries(Object.entries(all).map(([k, [w, h, draw]]) => { const s = h > 120 ? 0.75 : 1; return [k, [Math.round(w * s), Math.round(h * s), (g) => { g.save(), g.scale(s, s), draw(g, w, h), g.restore(); }]]; }));
const scrawl = (g, x, y, w, col, seed) => { const r = dice(seed); g.strokeStyle = col, g.lineWidth = 2.5; for (let q = x; q < x + w; q += 9) g.beginPath(), g.moveTo(q, y + 3 * r()), g.lineTo(q + 6, y + 2 * r()), g.stroke(); };
/** Letters that are none. */
const tags = (g, w, h, seed, inks, thick = 4) => { const r = dice(seed); g.lineCap = 'round', g.lineJoin = 'round'; for (const ink of inks) { g.strokeStyle = ink, g.lineWidth = thick; let x = w * 0.7 * r(); const y = h * (0.3 + 0.4 * r()), k = h * 0.22; g.beginPath(), g.moveTo(x, y); for (let q = 0; q < 8 && x < w * 0.95; q++) { const n = x + k * (0.5 + 0.5 * r()); g.quadraticCurveTo(x + k * (r() - 0.2), y + 2 * k * (r() - 0.5), n, y + k * (r() - 0.5)), (x = n); } g.stroke(); } };
const net = (g, x, y, w, h, col, step) => { g.save(), g.beginPath(), g.rect(x, y, w, h), g.clip(), (g.strokeStyle = col), (g.lineWidth = 1.6), g.beginPath(); for (let q = -h; q < w; q += step) g.moveTo(x + q, y), g.lineTo(x + q + h, y + h), g.moveTo(x + q + h, y), g.lineTo(x + q, y + h); g.stroke(), g.restore(); };

// The house of the club: green from the pavement to the roof, with white ledges that go round its corner
const LEAF = 0x23935a, DARK = 0x146b40, CREAM = 0xdfe3dc, L1 = 3.75, L2 = 7.25, L3 = 10.75;
const clover = (g, x, y, r, col) => { (g.fillStyle = col); for (const [a, b] of [[0, -0.5], [-0.5, 0.15], [0.5, 0.15]]) g.beginPath(), g.arc(x + a * r, y + b * r, r * 0.5, 0, 7), g.fill(); g.beginPath(), g.moveTo(x - r * 0.08, y), g.lineTo(x + r * 0.12, y), g.lineTo(x + r * 0.3, y + r), g.lineTo(x + r * 0.08, y + r), g.fill(); };
const round = ['K3', 'K2', 'K1'], reach = [0.17, 0.2, 0.2];
const club = {
  name: 'alexandras-ieremiou club', at: AT, seed: 30430, levels: 3, gf: 3.75, fh: 3.5, back: 0, first: 9, paint: LEAF,
  ring: [[-46.4, -45.5, 2], [-32, -44.5, 1], [-32.85, -32, 1], [-33.6, -30.1, 1], [-35, -28.75, 1], [-37, -28.27, 1], [-47.5, -29, 2]],
  frames: { E: { wall: 1 }, K1: { wall: 2 }, K2: { wall: 3 }, K3: { wall: 4 }, S: { wall: 5 }, W: { wall: 6 } },
  storeys: { 0: [[14.43, 'blind']], 6: [[16.54, 'blind']], 1: [[12.53, 'blind']], 2: [[2.04, 'blind']], 3: [[1.94, 'blind']], 4: [[2.06, 'blind']], 5: [[10.53, 'blind']] },
  plain: ['S', 'K3', 'K2', 'K1', 'E', 'W'].map((f) => [f, 0, null, -0.8, 3.75, 0, LEAF]),
  panes: [],
  boxes: [
    // on each storey panels of white between shutters of dark green
    ...[[0.3, 2.9], [L1 + 0.75, L2 - 0.5], [L2 + 0.75, L3 - 0.5]].flatMap(([a, z], k) => [...[[0.1, 1.5], [3, 4.4], [5.9, 7.3], [8.8, 9.8]].map(([u, v]) => ['S', u, v, a, z, 0, 0.09, CREAM]), ...(k ? [[1.6, 2.9], [4.5, 5.8], [7.4, 8.7]] : [[1.6, 2.9], [7.4, 8.7]]).map(([u, v]) => ['S', u, v, a + 0.15, z - 0.1, 0, 0.05, DARK]), ...round.map((f) => [f, 0.15, 1.8, a - 0.3, z, 0, 0.05, k ? DARK : 0x25382e]), ...[2, 6, 10, 13.6].map((u) => ['W', u, u + 1.1, a + 0.15, z - 0.2, 0, 0.05, k ? DARK : 0x1c5638]), ...[1.2, 4.6, 8, 10.6].map((u) => ['E', u, u + 1.2, a + 0.15, z - 0.2, 0, 0.05, k ? DARK : 0x1c5638])]),
    ['S', -0.2, 7.8, L3, 14.3, -9, 0, 0x4fae74], ['S', -0.35, 7.95, 14.3, 14.45, -9.2, 0.15, 0x5fb982], ...[1.8, 5].map((u) => ['S', u, u + 1.2, L3 + 0.9, L3 + 2.7, 0, 0.05, 0x1b5a3a]), ['S', 7.85, 10.4, L3, 13.2, -8, -5, 0xb9beb6],
    ...[['K3', 0.8], ['K1', 0.9], ['E', 1.6], ['E', 4]].map(([f, u]) => [f, u, u + 0.32, L3, L3 + 1.9, -0.6, -0.28, 0x1f8a63]),
    // the door
    ['S', 4.35, 5.95, 0, 2.95, 0, 0.12, CREAM], ['S', -0.3, 7.6, L1 + 0.35, L1 + 1.45, 0.98, 1.0, 0x1d8a5a],
  ],
  sweeps: [L1, L2, L3].map((y) => ({ path: [['S', -0.5], ['S'], ['K3'], ['K2'], ['K1'], ['E', 5.5]], col: CREAM, profile: [[0, y - 0.32], [0.9, y - 0.3], [0.95, y + 0.25], [0.7, y + 0.28], [0, y + 0.3]] })),
  rails: [L1, L2, L3].flatMap((y) => [['S', 6.6, 10.6, y + 0.25, 0.55, 0.86, 'bars', 0x222a26], ...round.map((f, k) => [f, -reach[k], [2.06, 1.94, 2.04][k] + reach[k], y + 0.25, 0.55, 0.84, 'bars', 0x222a26]), ['E', -0.1, 5.5, y + 0.25, 0.55, 0.86, 'bars', 0x222a26]]).concat([['S', -3, 13, -0.4, 2.3, 4.2, 'bars', 0x2b302d]]),
  hedges: [['S', -1.4, 3, 2.6, 2.6], ['S', 7.4, 12, 2.4, 1.1]],
  boards: [['S', -0.3, 7.6, L2 + 0.3, L2 + 1.5, 1.02, 'name', 0.35], ['S', -0.3, 7.6, L1 + 0.35, L1 + 1.45, 1.02, 'gate', 0.35], ['S', 4.5, 5.8, 0.05, 2.8, 0.15, 'door'], ['S', 3.2, 4.25, 0.9, 2.5, 0.12, 'case'], ['S', 6.05, 7.1, 0.9, 2.5, 0.12, 'case'], ['K2', 0.2, 1.75, 0.6, 2.6, 0.08, 'poster']],
  pictures: lean({ name: [690, 105, (g, w, h) => { ground(g, w, h, '#1c8553'); g.save(), g.translate(w * 0.5, h * 0.55), g.transform(1, -0.02, -0.12, 1, 0, 0), (g.lineJoin = 'round'); for (const [d, col] of [[7, '#101512'], [4, '#101512'], [0, '#f4f5f0']]) says(g, 'ΠΑΝΑΘΗΝΑΪΚΟΣ', d, d * 0.7, w * 0.93, 'plain', 92, col, 900); g.restore(); }],
    gate: [640, 90, (g, w, h) => { ground(g, w, h, '#1c8553'), says(g, 'ΘΥΡΑ 13', w * 0.27, h * 0.55, w * 0.46, 'plain', 76, '#f4f5f0', 900), clover(g, w * 0.57, h * 0.5, 34, '#f4f5f0'), says(g, '1966', w * 0.8, h * 0.55, w * 0.3, 'plain', 76, '#f4f5f0', 900); }],
    door: [130, 270, (g, w, h) => { ground(g, w, h, '#176f45'), (g.strokeStyle = '#0f5233'), (g.lineWidth = 5), g.strokeRect(12, h * 0.1, w - 24, h * 0.36), g.strokeRect(12, h * 0.52, w - 24, h * 0.4), clover(g, w / 2, h * 0.28, 26, '#e9eee6'); }],
    case: [90, 130, (g, w, h) => { ground(g, w, h, '#2b332e'), (g.fillStyle = '#d9dcd2'), g.fillRect(8, 8, w - 16, h - 16); for (let k = 0; k < 6; k++) scrawl(g, 16, 22 + 18 * k, w - 36, '#4f5a52', 3 + k); }], poster: [140, 180, (g, w, h) => { ground(g, w, h, '#cfd8cd'), clover(g, w / 2, h * 0.45, 42, '#1d8a5a'), scrawl(g, w * 0.15, h * 0.85, w * 0.7, '#3d5045', 4); }] }),
  street: [['palm', 'S', 2.6, 2.6, 0.8]],
  glows: [['S', 5.2, 1.6, 2.4, 1.3, 2, 1.4]],
};

const CLAY = 0xbfa38e, FAWN = 0xc6b6a2;
const awning = {
  name: 'alexandras-ieremiou awning', at: AT, seed: 30431, levels: 7, gf: 4, fh: 3.12, back: 1, first: 1, sun: true, paint: CLAY, slab: [0.24, 0xb5a999], flats: { rail: 'bars', iron: 0xb9b2a6, cloth: false },
  ring: [[-14.4, -52.3, 0], [-14.4, -28.5, 1], [-25.1, -29.5, 1], [-25.1, -52.3, 0]],
  frames: { S: { wall: 1 } },
  storeys: { 1: [[0.3, 'blind', { tint: FAWN }], [7, 'flats', { tint: FAWN }], [10.75, 'blind']] },
  plain: [['S', 0, 7.1, -0.8, 4, 0, 0x2c2b2c], ['S', 7.1, null, -0.8, 4, 0, 0xa8957f]],
  panes: [['S', 0.4, 3.4, 0, 2.7, 0.04, BIG, CAFE], ['S', 3.7, 6.8, 0, 2.7, 0.04, BIG, CAFE], ...five.map((k) => ['S', 7.3, 10.3, 4 + 3.12 * k, 7.08 + 3.12 * k, 0.03, WINDOW, 0, 1, k + 1])],
  boxes: [['S', -0.2, 10.75, 3.75, 4.02, 0, 0.9, 0xc4b9a8], ['S', -0.1, 10.85, 19.5, 19.72, 0, 0.9, 0xb5a999], ['S', 7.05, 7.35, -0.8, 3.75, 0, 0.12, 0x8d8a86], ['S', 5.3, 6.2, 11.8, 12.4, 1, 1.35, 0xdad8d1],
    // poles of the parasols
    ...[1, 5.2].map((u) => ['S', u, u + 0.07, -0.4, 2.6, 3.6, 3.67, 0x55565a]), ...[[1.04, 1.4], [5.24, 1.5]].map(([u]) => ['S', u - 0.25, u + 0.25, 2.62, 2.75, 3.4, 3.9, 0x77777c])],
  cloths: [['S', -0.3, 7.2, 3.7, 2.9, 1.35, 0x5d5c60], ['S', -0.9, 2.9, 2.62, 1.5, 0.35, 0x838389, 3.6], ['S', 3.3, 7.1, 2.62, 1.5, 0.35, 0x7d7d83, 3.6], ['S', 0.6, 6.8, 16.2, 1.7, 1.2, 0x3f7f79], ['S', 0.6, 4.4, 13.1, 1.7, 1.2, 0x31549a]],
  rails: [['S', 0, 10.75, 19.72, 0.9, 0.8, 'bars', 0xb7afa2]],
  hedges: [['S', 7.6, 8.6, 1.8, 0.9]],
  boards: [['S', 2.1, 5.1, 2.38, 2.8, 2.94, 'small'], ['S', 7.5, 10.4, 0, 2.95, 0.05, 'hall', 0.15]],
  pictures: lean({ small: [300, 44, (g, w, h) => { ground(g, w, h, '#5d5c60'), (g.strokeStyle = '#e6e5e0'), (g.lineWidth = 3), g.beginPath(), g.ellipse(w / 2, h / 2, 62, 20, 0, 0, 7), g.stroke(), says(g, "L'A", w / 2, h * 0.54, 90, 'plain', 32, '#eceae4'); }], hall: [280, 280, (g, w, h) => { ground(g, w, h, '#5b5650'), (g.fillStyle = '#23262a'); for (let k = 0; k < 4; k++) g.fillRect(w * (0.05 + 0.235 * k), h * 0.05, w * 0.2, h * 0.17), g.fillRect(w * (0.05 + 0.235 * k), h * 0.26, w * 0.2, h * 0.7); (g.fillStyle = 'rgba(190,200,200,.25)'), g.fillRect(w * 0.29, h * 0.3, w * 0.42, h * 0.4); }] }),
  glows: [['S', 3.4, 1.6, 3.6, 2.4, 1.8, 1.1]],
};

const SOOT = 0xa08c77, FRAME = 0xd9d3c6;
const corner = {
  name: 'alexandras-ieremiou soot', at: AT, seed: 30429, levels: 6, gf: 4.4, fh: 3.12, back: 0, first: 1, sun: true, paint: SOOT, slab: [0.22, 0xb0a392], flats: { rail: 'bars', iron: 0xc6c0b4, cloth: false },
  ring: [[-14.4, -48, 2], [-13, -48.3, 2], [-12.9, -53.4, 0], [0.1, -50.5, 1], [-1.7, -44.4, 2], [4.7, -43.2, 1], [0.4, -24.6, 1], [-14.4, -28.5, 0]],
  frames: { E: { wall: 5 }, S: { wall: 6 } },
  storeys: { 5: [[1.4, 'blind'], [9, 'flats', { tint: 0x94836f }], [11.6, 'blind'], [18, 'flats', { tint: 0x94836f }], [19.09, 'blind']], 6: [[0.5, 'blind'], [4.6, 'flats', { tint: 0xb3a08a }], [7.7, 'blind'], [13.6, 'flats', { tint: 0x8f7e6b }], [15.31, 'blind']] },
  plain: [['S', 0, null, -0.8, 4.4, 0, 0xb3a892], ['E', 0, null, -0.8, 4.4, 0, 0xa3947f]],
  panes: [...five.map((k) => ['S', 4.7, 7.6, 4.4 + 3.12 * k, 7.48 + 3.12 * k, 0.03, WINDOW, 0, 1, k + 1]), ...five.map((k) => ['E', 9.1, 11.5, 4.4 + 3.12 * k, 7.48 + 3.12 * k, 0.03, WINDOW, 0, 1, k + 1]), ['S', 3.3, 6.2, 0.4, 3, 0.05, BIG, OFFICE], ['S', 6.9, 9.8, 0.4, 3, 0.05, BIG, OFFICE], ['E', 1.4, 4.4, 0.3, 2.9, 0.05, BIG, SMALL], ['E', 6, 9, 0.3, 2.9, 0.05, BIG, OFFICE], ['E', 12, 13.6, 0, 2.6, 0.05, DOOR]],
  boxes: [
    ['S', 0, 15.4, 4.12, 4.4, 0, 0.35, 0xbdb09c], ['S', 3.1, 3.3, 0.25, 3.15, 0, 0.12, FRAME], ['S', 9.8, 10, 0.25, 3.15, 0, 0.12, FRAME], ['S', 3.1, 10, 3, 3.18, 0, 0.13, FRAME], ['S', 3.1, 10, 0.2, 0.4, 0, 0.16, FRAME], ['S', 6.2, 6.9, 0.4, 3, 0, 0.1, FRAME],
    ['S', -0.1, 15.6, 19.95, 20.15, 0, 0.9, 0xb0a392], ['E', -0.2, 19, 19.96, 20.14, 0, 0.9, 0xb0a392],
    // the pergola on the roof
    ...[0.5, 4, 7.5, 11, 14.6].map((u) => ['S', u, u + 0.1, 20.15, 22.5, 0.4, 0.5, 0xd4d0c6]), ['S', 0.3, 14.9, 22.45, 22.6, -3.4, 0.7, 0x6d3034], ...[2, 5, 8, 11].map((u) => ['S', u, u + 0.12, 22.6, 22.7, -3.4, 0.9, 0xc9c4ba]),
    ['S', 0.1, 0.6, 1.9, 18, 0, 0.22, 0x5d5644],
  ],
  cloths: [['S', 7.8, 13.4, 19.8, 1.7, 1, 0x3b8468], ['E', 2, 8.6, 13.6, 1.6, 0.9, 0x4e6a62]],
  rails: [['S', 0, 15.5, 20.15, 0.95, 0.75, 'bars', 0xdedad0], ['E', 0, 18.9, 20.15, 0.95, 0.75, 'bars', 0xdedad0]],
  hedges: [['S', 1.8, 6.4, 2.2, 1.3], ['S', 9.8, 14.6, 1.8, 2.4]],
  boards: [['S', 0.75, 3, 0, 3.3, 0.06, 'iron', 0.2], ['S', 10.6, 13, 0, 3, 0.06, 'brown']],
  pictures: lean({ iron: [190, 280, (g, w, h) => { ground(g, w, h, '#c9c3b6'), (g.fillStyle = '#2a2d2e'), g.fillRect(w * 0.08, h * 0.04, w * 0.84, h * 0.96), (g.strokeStyle = '#dcd8cc'), (g.lineWidth = 6), g.strokeRect(w * 0.08, h * 0.2, w * 0.42, h * 0.78), g.strokeRect(w * 0.5, h * 0.2, w * 0.42, h * 0.78), (g.lineWidth = 3); for (const x of [0.29, 0.71]) for (const y of [0.35, 0.6, 0.85]) g.beginPath(), g.arc(w * x, h * y, 14, 0, 7), g.stroke(); }],
    brown: [240, 300, (g, w, h) => { ground(g, w, h, '#8a4426'), (g.fillStyle = '#6d331b'); for (let y = 0; y < 6; y++) for (let x = 0; x < 3; x++) g.fillRect(w * (0.04 + 0.33 * x), h * (0.03 + 0.165 * y), w * 0.27, h * 0.11); (g.fillStyle = '#a65a37'); for (let y = 0; y < 6; y++) for (let x = 0; x < 3; x++) g.fillRect(w * (0.04 + 0.33 * x), h * (0.03 + 0.165 * y), w * 0.27, 4); }] }),
  street: [['palm', 'S', 12.6, 2.4, 0.9]],
  glows: [['S', 6.5, 1.4, 3, 1.7, 1.9, 1.7]],
};

const BARK = 0xad9a80, GF = 5.4;
const steps = {
  name: 'alexandras-ieremiou steps', at: AT, seed: 16598, levels: 6, gf: GF, fh: 3.1, back: 0, first: 1, sun: true, paint: BARK, slab: [0.24, 0xb7a992],
  ring: [[-32.1, 15.6, 1], [-10.1, 20, 1], [-15.1, 41.9, 0], [-21.2, 40.5, 2], [-20.6, 37.6, 2], [-30.2, 35.7, 2], [-30, 34.2, 2], [-33.4, 33.5, 2], [-33, 31.7, 2], [-35.2, 31.2, 0]],
  frames: { N: { wall: 0 }, E: { wall: 1 } },
  storeys: { 0: [[0.3, 'blind'], [5.9, 'flats', { tint: 0x9a876f }], [9.4, 'blind'], [12.7, 'flats', { tint: 0x9a876f }], [16.4, 'blind'], [22, 'flats', { tint: 0x9a876f }], [22.43, 'blind']], 1: [[6, 'flats', { tint: 0x9a876f }], [9, 'blind'], [15, 'flats', { tint: 0x9a876f }], [18, 'blind'], [22.46, 'flats', { tint: 0x9a876f }]] },
  plain: [['N', 0, null, -0.8, GF, 0, 0x8b7a66], ['E', 0, null, -0.8, GF, 0, 0x8b7a66]],
  panes: [...five.flatMap((k) => [['N', 6.2, 9.2, GF + 3.1 * k, GF + 3.06 + 3.1 * k, 0.03, WINDOW, 0, 1, k + 1], ['N', 13, 16, GF + 3.1 * k, GF + 3.06 + 3.1 * k, 0.03, WINDOW, 0, 1, k + 1], ['E', 6.1, 8.9, GF + 3.1 * k, GF + 3.06 + 3.1 * k, 0.03, WINDOW, 0, 1, k + 1], ['E', 15.1, 17.9, GF + 3.1 * k, GF + 3.06 + 3.1 * k, 0.03, WINDOW, 0, 1, k + 1]])],
  boxes: [
    // white frames round the windows of the raised ground floor, and the marble one of the door with its flight of steps
    ...[1.2, 6.9, 14, 16.6, 19.6].flatMap((u) => [['N', u, u + 1.75, 2.75, 4.85, 0, 0.08, FRAME], ['N', u + 0.17, u + 1.58, 2.92, 4.7, 0.08, 0.11, u === 6.9 ? 0x7c4a36 : 0x3d4346]]),
    ...[1.6, 5.2, 9.6, 13.2, 17.6].flatMap((u) => [['E', u, u + 1.5, 2.55, 4.75, 0, 0.08, FRAME], ['E', u + 0.16, u + 1.34, 2.7, 4.6, 0.08, 0.11, 0x54382d]]),
    ['N', 9, 9.45, -0.4, 4.95, 0, 0.35, 0xdcd8ce], ['N', 12.2, 12.65, -0.4, 4.95, 0, 0.35, 0xdcd8ce], ['N', 8.9, 12.75, 4.72, 4.98, 0, 0.4, 0xe3dfd5], ...[0, 1, 2, 3, 4, 5, 6].map((k) => ['N', 9.3, 12.35, -1.3, 0.1 + 0.27 * k, 0, 2.4 - 0.3 * k, k % 2 ? 0xcbc7bd : 0xd9d5cb]),
    ...[8.95, 12.35].map((u) => ['N', u, u + 0.35, -0.6, 0.95, 0.3, 2.5, 0xcfcbc1]), ...[2, 14.6, 18.6].map((u) => ['N', u, u + 1.5, -0.1, 1.5, 0, 0.05, 0x2f3434]),
    // the garden's wall
    ['N', -0.6, 8.7, -1.3, 0.55, 3.3, 3.5, 0x8d8b88], ['N', 12.9, 23, -1.3, 0.6, 3.3, 3.5, 0x8d8b88], ['E', 0, 22.4, -0.8, 0.6, 1.8, 2, 0x8d8b88],
    ['N', -0.9, 22.43, GF - 0.25, GF + 0.02, 0, 0.12, 0xb9ab95], ['N', -0.9, 22.43, 20.9, 21.1, 0, 1, 0xc2b59f], ['E', 0, 23.3, 20.91, 21.09, 0, 1, 0xc2b59f], ['N', 7, 7.12, 0.55, 1, 3.35, 3.45, 0x55534f],
    // the flat on the roof, behind its plants
    ['N', 3, 22, 21.1, 23.5, -8, -1.7, 0xb3a189],
  ],
  rails: [['N', -0.6, 8.7, 0.55, 0.9, 3.4, 'bars', 0x3e403d], ['N', 12.9, 23, 0.6, 0.9, 3.4, 'bars', 0x3e403d], ['N', 9.3, 12.35, 0, 1.2, 3.4, 'bars', 0x3e403d], ['N', 0, 22.4, 21.1, 0.95, 0.9, 'bars', 0xc7c0b2], ['E', 0, 22.4, 21.1, 0.95, 0.9, 'bars', 0xc7c0b2]],
  hedges: [['N', 0, 6, 2.2, 1.9], ['N', 13.6, 22.4, 2.2, 2.5], ['N', 17, 20, 1.2, 3.2], ['E', 1, 20, 0.9, 1.4]],
  cloths: [['N', 5, 21.4, 23.35, 1.9, 0.4, 0x4d7a60, -1.7]],
  boards: [['N', 9.45, 12.2, 2, 4.72, 0.08, 'door', 0.3], ['N', 6.3, 8.4, 0.75, 1.95, 3.54, 'plates'], ['N', 13.2, 21.5, -0.4, 0.58, 3.53, 'wall'], ['E', 6, 14.3, 0.85, 1.83, 0.04, 'base'], ['N', 9.8, 11.9, 4.98, 5.15, 0.14, 'grid']],
  pictures: lean({ door: [270, 270, (g, w, h) => { ground(g, w, h, '#8d918d'), (g.fillStyle = '#2b2c2a'), g.fillRect(w * 0.14, h * 0.1, w * 0.72, h * 0.88), (g.fillStyle = 'rgba(205,185,140,.55)'), g.fillRect(w * 0.18, h * 0.3, w * 0.26, h * 0.5), g.fillRect(w * 0.56, h * 0.3, w * 0.24, h * 0.5), (g.strokeStyle = '#b9beb8'), (g.lineWidth = 6); for (const x of [0.14, 0.32, 0.5, 0.68]) g.strokeRect(w * x, h * 0.24, w * 0.18, h * 0.74); g.strokeRect(w * 0.14, h * 0.1, w * 0.72, h * 0.14), says(g, '192', w * 0.5, h * 0.05, w * 0.3, 'plain', 16, '#2b2c2a'); }],
    plates: [210, 125, (g, w, h) => { ground(g, w, h, '#8b7a66'), (g.fillStyle = '#e2e3e0'), g.beginPath(), g.ellipse(w / 2, h * 0.32, w * 0.49, h * 0.31, 0, Math.PI, 0), g.fill(), g.fillRect(2, h * 0.3, w - 4, h * 0.7), says(g, 'ΑΛΕΞΑΝΔΡΑΣ 192', w / 2, h * 0.17, w * 0.7, 'plain', 14, '#39424a'), (g.strokeStyle = '#8d959b'), (g.lineWidth = 2); for (let y = 0; y < 4; y++) for (let x = 0; x < 3; x++) g.strokeRect(8 + x * 65, h * (0.32 + 0.165 * y), 62, 18), scrawl(g, 14 + x * 65, h * (0.38 + 0.165 * y), 46, '#5a6670', 2 + x + 3 * y); }],
    base: [560, 66, (g, w, h) => { ground(g, w, h, '#8b7a66'), tags(g, w, h, 19, ['#4f8a5c', '#dedbd2', '#35332f'], 5); }], wall: [560, 66, (g, w, h) => { ground(g, w, h, '#86847f'), tags(g, w, h, 8, ['#35332f', '#4f8a5c', '#35332f'], 4); }], grid: [200, 18, (g, w, h) => { ground(g, w, h, '#4a4036'), (g.fillStyle = '#8b7a66'); for (let x = 0; x < w; x += 22) g.fillRect(x, 0, 7, h); }] }),
  glows: [['N', 10.8, 1.4, 2.8, 2.2, 1.8, 1]],
};

const SMOKE = 0xc9bca8, GREY = 0xaeb4b4, PEACH = '#e88e42';
const xtreme = (wide, at) => (g, w, h) => {
  ground(g, w, h, PEACH), (g.strokeStyle = '#f0b428'), (g.lineWidth = 5), g.strokeRect(2, 2, w - 4, h - 4); const x = w * at, a = (w / wide) * 1.45;
  (g.fillStyle = '#c4243a'), g.beginPath(), g.ellipse(x, h * 0.5, a, h * 0.46, 0, 0, 7), g.fill(), says(g, 'X-TREME', x + 3, h * 0.4 + 3, a * 1.6, 'plain', h * 0.36, '#5b0f1c', 900), says(g, 'X-TREME', x, h * 0.4, a * 1.6, 'plain', h * 0.36, '#2b2f3a', 900), says(g, 'STORES', x, h * 0.71, a * 1.2, 'plain', h * 0.23, '#efe9ea', 800);
};
const goods = (seed, door) => (g, w, h) => {
  ground(g, w, h, '#22252a'); const r = dice(seed); for (let y = 0; y < 5; y++) { (g.fillStyle = '#4a4e52'), g.fillRect(0, h * (0.26 + 0.16 * y), w, 3); for (let x = 4; x < w - 16; x += 17) (g.fillStyle = ['#2f6fae', '#c9452e', '#3f8f63', '#d2b23a', '#8b8f94', '#1f2f55'][Math.floor(6 * r())]), g.fillRect(x, h * (0.26 + 0.16 * y) - 18 * r() - 8, 13, 18 * r() + 8); }
  (g.fillStyle = 'rgba(235,150,60,.65)'), g.fillRect(w * 0.72, h * 0.03, w * 0.22, h * 0.16); net(g, 0, 0, w, h, 'rgba(170,175,175,.45)', 11);
  if (door) (g.strokeStyle = '#d9a06a'), (g.lineWidth = 7), g.strokeRect(w * 0.18, h * 0.2, w * 0.5, h * 0.79), (g.fillStyle = '#e3df4a'), g.fillRect(w * 0.73, h * 0.28, w * 0.13, h * 0.08), (g.fillStyle = '#c4243a'), g.fillRect(w * 0.73, h * 0.42, w * 0.14, h * 0.2);
};
const outdoor = {
  name: 'alexandras-ieremiou outdoor', at: AT, seed: 16437, levels: 6, gf: 4.4, fh: 3.15, back: 0, first: 1, sun: true, paint: SMOKE, slab: [0.3, 0xb3aa9b], flats: { rail: 'bars', iron: 0xb9b3a8, cloth: false },
  ring: [[-10, 54.6, 1], [-2.1, 22.1, 1], [17.6, 26.9, 0], [14.4, 40, 2], [7.5, 38.3, 2], [2.7, 57.7, 0]],
  frames: { W: { wall: 0 }, N: { wall: 1 } },
  storeys: { 0: [[9.5, 'flats', { tint: 0xbdb3a4 }], [23, 'flats', { tint: 0xa9998a }], [27.4, 'blind', { tint: 0xa38b78 }], [33.45, 'flats', { tint: 0xb09c88 }]], 1: [[3.6, 'blind'], [12, 'flats', { tint: 0xbab7ae }], [20.28, 'flats', { tint: 0xbab7ae }]] },
  plain: [['N', 0, null, -0.8, 4.4, 0, GREY], ['W', 0, 13.8, -0.8, 4.4, 0, 0xa4aaac], ['W', 13.8, null, -0.8, 4.4, 0, 0x5b4a43]],
  panes: [['N', 0.4, 2.2, 0.2, 3, 0.04, SHOP, OFFICE], ['N', 3.4, 7, 0.2, 3, 0.04, BIG, OFFICE], ...five.map((k) => ['N', 0.4, 3.3, 4.4 + 3.15 * k, 7.5 + 3.15 * k, 0.03, WINDOW, 0, 1, k + 1]), ...[15.4, 20.6].map((u) => ['W', u, u + 2.8, 0.5, 3.6, 0.03, WINDOW, 0])],
  boxes: [
    ['N', 12.8, 20.4, 3.15, 4.12, 0, 0.35, 0xe88e42], ['W', -0.35, 6.7, 3.15, 4.12, 0, 0.35, 0xe88e42], ['N', 0, 4.2, 3.1, 4.2, 0, 0.2, 0xe5e6e4], ...[[2.4, 3.2], [7.3, 8], [12.3, 12.95], [15.2, 15.8], [19.4, 20.28]].map(([a, z]) => ['N', a, z, -0.8, 3.15, 0, 0.12, a > 12 ? 0x9da9ab : 0xc9c8c3]), ['W', 0, 1.7, -0.8, 3.15, 0, 0.12, 0x9da9ab], ['W', 6.1, 6.6, -0.8, 3.15, 0, 0.1, 0x9da9ab],
    ['N', 8, 12.3, -1, 0.18, 0, 0.9, 0xc2beb4], ['N', 7.95, 8.15, 0.18, 3.5, 0, 0.14, 0xd6d2c7], ['N', 12.1, 12.3, 0.18, 3.5, 0, 0.14, 0xd6d2c7],
    ...[[9, 2.5], [15.2, 2.7], [20.4, 2.9]].map(([u, y]) => ['W', u, u + 1.1, y, y + 0.65, 0.02, 0.4, 0xd7d5cd]), ...[14, 19.4].map((u) => ['W', u, u + 0.3, -0.8, 4.4, 0, 0.12, 0x7a655a]), ['W', 23.4, 26.8, -0.5, 1.9, 0, 0.04, 0xb9b7b0],
    ['N', -0.2, 20.9, 20.15, 20.35, 0, 1.1, 0xb9ae9d], ['W', -0.8, 33.45, 20.16, 20.34, 0, 1.1, 0xb9ae9d],
  ],
  rails: [['N', 0, 21.2, 20.35, 0.95, 1, 'bars', 0xb6b2a8], ['W', -0.8, 33.4, 20.35, 0.95, 1, 'bars', 0xb6b2a8]],
  cloths: [['W', 0.5, 9, 13.7, 1.7, 0.9, 0xb7b1a5], ['N', 13, 17, 7.3, 1.6, 0.2, 0xa9b6bd]],
  hedges: [['N', 0.2, 2.4, 2, 1.2]],
  boards: [['N', 12.82, 20.38, 3.17, 4.1, 0.37, 'long', 0.7], ['W', -0.33, 6.68, 3.17, 4.1, 0.37, 'side', 0.7], ['N', 0.02, 4.18, 3.12, 4.18, 0.22, 'drive', 0.4], ['N', 8.15, 12.1, 0.18, 3.5, 0.06, 'gate', 0.12], ['N', 13, 15.15, 0.1, 3.1, 0.06, 'goods', 0.45], ['N', 15.85, 19.35, 0.05, 3.1, 0.06, 'entry', 0.45], ['W', 1.75, 6.05, 0.3, 3.1, 0.06, 'goods', 0.45], ['W', 10.6, 13.7, 0, 3.3, 0.06, 'mesh'], ['W', 23.42, 26.78, -0.45, 1.88, 0.06, 'sheet'], ['W', 14.6, 20, -0.3, 1.2, 0.05, 'flames']],
  pictures: lean({ long: [700, 86, xtreme(7.56, 0.54)], side: [650, 86, xtreme(7, 0.56)], drive: [420, 106, (g, w, h) => { ground(g, w, h, '#ecedeb'); [['#e6e8f0', '#2846a0'], ['#f0b52c', '#2846a0'], ['#c8343c', '#fff'], ['#2f68b8', '#fff'], ['#e6e8f0', '#c8343c'], ['#dd7a2c', '#fff'], ['#2f68b8', '#fff']].forEach(([a, b], k) => { (g.fillStyle = a), k % 2 ? (g.beginPath(), g.arc(w * (0.1 + 0.132 * k), h * 0.27, 20, 0, 7), g.fill()) : g.fillRect(w * (0.1 + 0.132 * k) - 20, h * 0.08, 40, 40), says(g, 'ΟΔΗΓΩΝ'[k] ?? '', w * (0.1 + 0.132 * k), h * 0.28, 34, 'plain', 28, b); }), says(g, 'ΣΧΟΛΗ', w / 2, h * 0.73, w * 0.8, 'plain', 46, '#2846a0', 800); }],
    gate: [380, 320, (g, w, h) => { ground(g, w, h, '#2b2a27'), (g.fillStyle = '#6f5b3d'), g.fillRect(w * 0.3, h * 0.35, w * 0.4, h * 0.4), (g.strokeStyle = '#e4dfcf'), (g.lineWidth = 5), g.beginPath(); for (let k = 0; k <= 12; k++) g.moveTo((w * k) / 12, 0), g.lineTo((w * k) / 12, h * 0.84); for (let k = 0; k <= 9; k++) g.moveTo(0, (h * 0.84 * k) / 9), g.lineTo(w, (h * 0.84 * k) / 9); g.stroke(), (g.fillStyle = '#e4dfcf'), g.fillRect(0, h * 0.84, w, h * 0.16), g.fillRect(w * 0.49, 0, 9, h); }],
    goods: [280, 210, goods(12)], entry: [340, 300, goods(31, true)], mesh: [230, 240, (g, w, h) => { ground(g, w, h, '#4d5254'), net(g, 0, 0, w, h, 'rgba(160,165,162,.6)', 12), (g.fillStyle = '#8c9294'); for (const x of [0, 0.48, 0.96]) g.fillRect(w * x, 0, 9, h); g.fillRect(0, h * 0.22, w, 8); }], sheet: [280, 190, (g, w, h) => { ground(g, w, h, '#b9b7b0'), tags(g, w, h, 14, ['#2d2c2c', '#a7ad52'], 6); }], flames: [360, 100, (g, w, h) => { ground(g, w, h, '#5b4a43'), (g.fillStyle = '#4f9a4a'); for (let k = 0; k < 4; k++) g.beginPath(), g.moveTo(w * (0.08 + 0.1 * k), h), g.lineTo(w * (0.14 + 0.1 * k), h * (0.25 + 0.12 * (k % 2))), g.lineTo(w * (0.17 + 0.1 * k), h), g.fill(); tags(g, w, h, 41, ['#8a7a72'], 5); }] }),
  glows: [['N', 16.5, 1.4, 3.6, 2.6, 2, 1.4], ['W', 3.8, 1.3, 3, 2.6, 2, 1.4]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '23_21': { 30430: club, 30431: awning, 30429: corner, 16598: steps, 16437: outdoor } };
