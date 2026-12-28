// Ποσειδώνος by Αλίμου: the furniture shop and the mattress shop. Mapillary 782536096968660, 294790676887429, 1425930598302764, 342456531841820 and 198948399958135 (December 2023).
// Both houses have five storeys in the photographs, not the six of the map, and the white one ends some 17 m along the avenue, where the map goes on for 25.
import { BIG, DOOR, OFFICE, ground, says } from './draw.js';

const AT = [-1452, 7733];
const WHITE = 0xe9e8e4, DARK = 0x474745, RAIL = 0xb4b8b8;
const span = (ring) => ring.map((p, k) => { const q = ring[(k + 1) % ring.length]; return Math.hypot(q[0] - p[0], q[1] - p[1]); });
const box = (g, x, y, w, h, col) => ((g.fillStyle = col), g.fillRect(x, y, w, h));

const limitless = (g, x, y, wide, size, col = '#f2e9ee') => says(g, 'Limitless', x, y, wide, 'plain', size, col);
/** Behind these panes it is dark by day, so the furniture is painted: the rooms of the game would be too light. */
function showroom(g, w, h) {
  const f = g.createLinearGradient(0, 0, w * 0.3, h); f.addColorStop(0, '#5b7080'), f.addColorStop(0.45, '#27323a'), f.addColorStop(1, '#17191b'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  box(g, 0, 0, w, h * 0.05, '#aeb6b4'), box(g, 0, h * 0.95, w, h * 0.05, '#6a5a48');
  const seat = (x, y, s, col) => { box(g, x, y - s, s * 0.9, s * 0.7, col), box(g, x - s * 0.15, y - s * 0.5, s * 1.2, s * 0.3, col), box(g, x, y - s * 0.2, 4, s * 0.2, '#111'), box(g, x + s * 0.8, y - s * 0.2, 4, s * 0.2, '#111'); };
  seat(w * 0.1, h * 0.95, h * 0.2, '#8a5a34'), seat(w * 0.33, h * 0.95, h * 0.17, '#a3302f'), seat(w * 0.47, h * 0.95, h * 0.17, '#2f8f4c'), seat(w * 0.8, h * 0.95, h * 0.24, '#2c5f3c'), seat(w * 0.14, h * 0.32, h * 0.14, '#9a9484'), box(g, w * 0.55, h * 0.3, w * 0.12, 4, '#b9b3a4'), box(g, w * 0.6, h * 0.17, 5, h * 0.13, '#8fb4c4');
  (g.fillStyle = 'rgba(205,220,228,.12)'), g.beginPath(), g.moveTo(w * 0.52, h), g.lineTo(w * 0.72, 0), g.lineTo(w * 0.9, 0), g.lineTo(w * 0.7, h), g.fill();
  for (const x of [0, 0.5, 0.75, 1]) box(g, w * x - 5, 0, 10, h, '#1d1f21');
}
function beds(g, w, h) {
  const f = g.createLinearGradient(0, 0, w * 0.2, h); f.addColorStop(0, '#46565c'), f.addColorStop(1, '#171b1d'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  for (const [x, col] of [[0.06, '#8d9a9c'], [0.39, '#6f8a86'], [0.72, '#a09a8e']]) box(g, w * x, h * 0.5, w * 0.03, h * 0.36, '#4d443a'), box(g, w * x, h * 0.66, w * 0.22, h * 0.14, col), box(g, w * (x + 0.035), h * 0.6, w * 0.05, h * 0.07, '#d6d8d6'), box(g, w * x, h * 0.8, w * 0.22, h * 0.07, '#3a3530');
  for (let k = 0; k <= 3; k++) box(g, (w * k) / 3 - 3, 0, 6, h, '#9da2a2');
}
/** The film across the panes; the sign is on the first of them, as on the glass. */
const strip = (g, w, h) => { ground(g, w, h, '#c9309a'); limitless(g, w * 0.24, h * 0.4, w * 0.42, h * 0.5, '#3a1030'), says(g, 'FURNITURE · ΕΠΙΠΛΑ', w * 0.24, h * 0.78, w * 0.32, 'plain', h * 0.18, '#f6dcee'); for (const x of [0.5, 0.75]) box(g, w * x - 3, 0, 6, h, '#2a2c2f'); };
const chair = (g, x, y, s) => { (g.fillStyle = '#5d1024'), (g.strokeStyle = '#e6b9c2'), (g.lineWidth = 2.5), g.beginPath(), g.moveTo(x - s, y - s * 0.5), g.quadraticCurveTo(x - s * 0.2, y - s * 0.1, x, y - s * 0.9), g.quadraticCurveTo(x + s, y - s * 1.1, x + s, y), g.quadraticCurveTo(x + s, y + s, x, y + s * 0.9), g.quadraticCurveTo(x - s * 1.1, y + s, x - s, y - s * 0.5), g.fill(), g.stroke(); };
function banner(g, w, h) {
  ground(g, w, h, '#b3143f'), says(g, 'ΕΠΙΠΛΑ', w * 0.13, h * 0.36, w * 0.2, 'plain', h * 0.46, '#f5eef0');
  for (const y of [0.66, 0.77, 0.88]) box(g, w * 0.05, h * y, w * 0.14, 2.5, '#dc93a6');
  chair(g, w * 0.4, h * 0.52, h * 0.24), chair(g, w * 0.54, h * 0.52, h * 0.33), limitless(g, w * 0.82, h * 0.44, w * 0.28, h * 0.46), box(g, w * 0.71, h * 0.74, w * 0.22, 2.5, '#dc93a6');
}
/** N and V of the sign are two little figures with their heads above them. */
function nvbay(g, x, y, s) {
  g.lineCap = g.lineJoin = 'round', (g.lineWidth = s * 0.17);
  const line = (col, ...p) => { (g.strokeStyle = col), g.beginPath(), p.forEach(([a, b], k) => (k ? g.lineTo(x + a * s, y + b * s) : g.moveTo(x + a * s, y + b * s))), g.stroke(); };
  const head = (a, col) => { (g.fillStyle = col), g.beginPath(), g.arc(x + a * s, y - s * 0.62, s * 0.13, 0, 7), g.fill(); };
  line('#23306e', [-1.5, 0.5], [-1.4, -0.25], [-0.9, 0.45], [-0.75, -0.3]), head(-1.15, '#23306e'), line('#e8663a', [-0.5, -0.25], [-0.2, 0.45], [0.15, -0.3]), head(-0.15, '#e8663a');
  says(g, 'bay', x + s * 1, y + s * 0.08, s * 1.4, 'plain', s * 0.85, '#23306e');
}
const slogan = (g, x, h, wide) => (says(g, 'Πουλάς, Αγοράζεις…', x, h * 0.36, wide, 'plain', h * 0.2, '#343c70'), says(g, 'Ξενοιάζεις!', x, h * 0.66, wide, 'plain', h * 0.2, '#343c70'));
const bayNorth = (g, w, h) => { ground(g, w, h, '#e6e9ee'), slogan(g, w * 0.16, h, w * 0.28), nvbay(g, w * 0.52, h * 0.52, h * 0.52), says(g, 'nvbay.com', w * 0.85, h * 0.45, w * 0.25, 'plain', h * 0.24, '#23306e', 400); };
const bayWest = (g, w, h) => { ground(g, w, h, '#eceef1'), box(g, w * 0.03, h * 0.12, w * 0.05, h * 0.8, '#cfd3da'), says(g, 'Download', w * 0.2, h * 0.36, w * 0.2, 'plain', h * 0.24, '#d8543a', 400), says(g, 'the app', w * 0.2, h * 0.66, w * 0.2, 'plain', h * 0.24, '#d8543a', 400), nvbay(g, w * 0.5, h * 0.52, h * 0.5), slogan(g, w * 0.83, h, w * 0.3); };
const yachts = (g, w, h) => { ground(g, w, h, '#e3e8ec'), (g.strokeStyle = '#2f86c4'), (g.lineWidth = h * 0.12), g.strokeRect(h * 0.06, h * 0.06, w * 0.42, h * 0.88), box(g, w * 0.14, h * 0.2, w * 0.8, h * 0.62, '#e3e8ec'), says(g, 'PARSIFAL', w * 0.54, h * 0.36, w * 0.76, 'plain', h * 0.3, '#3d4a57'), says(g, 'YACHTING', w * 0.56, h * 0.67, w * 0.7, 'plain', h * 0.27, '#3d4a57'); };
const lintel = (g, w, h) => { ground(g, w, h, '#2c2e30'), limitless(g, w * 0.62, h * 0.52, w * 0.4, h * 0.6, '#9da1a3'); };
const post = (g, w, h) => { ground(g, w, h, '#a8163a'), (g.strokeStyle = '#2b2d30'), (g.lineWidth = 12), g.strokeRect(0, 0, w, h), limitless(g, w / 2, h * 0.25, w * 0.8, h * 0.2), says(g, 'FURNITURE', w / 2, h * 0.45, w * 0.6, 'slab', h * 0.1, '#f2e9ee'); for (const y of [0.6, 0.69, 0.78]) box(g, w * 0.22, h * y, w * 0.56, 3, '#dc93a6'); };

const ring = [[3, 7.3, 1], [6.5, 9.1, 1], [9.3, 9.5, 1], [13, 8.3, 1], [17.3, 5.7, 2], [18.9, 3.3, 2], [28.5, 9.4, 2], [26.9, 11.9, 1], [2.4, 26.1, 1], [-6.1, 11.6, 1], [-1.8, 4.3, 1]];
const L = span(ring), GF = 4.8, FH = 3, TOP = GF + 4 * FH, floor = (k) => GF + FH * (k - 1);
// Tangent of half the turn at the left and the right end: the parapets meet there in a mitre, out at a corner and in where the front swings back.
const sweep = [['W', 8, 0.584, 1], ['P', 9, 1, 0.584], ['N1', 10, -0.04, 1], ['N2', 0, -0.17, -0.04], ['N3', 1, -0.24, -0.17], ['N4', 2, -0.114, -0.24], ['N5', 3, 0, -0.114], ['S', 7, 1, 0]];
const decks = sweep.flatMap(([f, k, a, b]) => {
  const out = (y0, y1, o) => [f, -Math.max(a, 0) * o, L[k] + Math.max(b, 0) * o, y0, y1, 0, o, WHITE];
  return [out(TOP - 0.25, TOP + 0.2, 1.5), ...[1, 2, 3, 4].flatMap((s) => [out(floor(s) - 0.25, floor(s) - 0.01, 1.3), [f, -a * 1.5, L[k] + b * 1.5, floor(s) - 0.28, floor(s) + 0.7, 1.38, 1.5, WHITE]])];
});
const white = {
  name: 'posidonos-h4 white', at: AT, seed: 22031, levels: 5, gf: GF, fh: FH, back: 0, first: 1, sun: false, paint: 0xe2e1dc, slab: [0.24, WHITE], ring,
  frames: { ...Object.fromEntries(sweep.map(([f, k]) => [f, { wall: k }])), A: { wall: 9, from: [0, -L[10]], to: [3.6, -L[10]] }, end: { wall: 9, from: [3.6, -L[10]], to: [3.6, 0] } },
  storeys: Object.fromEntries(sweep.map(([, k]) => [k, [[L[k], 'blind']]])),
  plain: [['W', 0, null, -0.8, GF, 0, 0x55585a], ['P', 3.6, null, -0.8, GF, 0, DARK], ['S', 0, null, -0.8, GF, 0, 0x55585a], ...['N2', 'N3', 'N4', 'N5'].map((f) => [f, 0, null, -0.8, GF, 0, 0xd2d1cc]), ['A', 0, null, -0.8, GF, 0, 0xcfcec9], ['end', 0, null, -0.8, GF, 0, 0x8d8f8e]],
  panes: [
    ...[1, 2, 3, 4].flatMap((s) => [['W', 1.2, 15.6, 5], ['P', 1, 7.6, 3], ['N1', 1, 4.8, 2], ['N2', 1, 3, 1], ['N4', 1, 3, 1], ['N5', 1, 4, 1], ['S', 1.2, 19, 6]].map(([f, a, b, n]) => [f, a, b, floor(s), floor(s) + 2.35, 0.04, BIG, OFFICE, n, s])),
  ],
  boxes: [
    ...decks, ...[[0, 0.9], [5.2, 6.2], [10.5, 11.5], [15.7, L[8]]].map(([a, b]) => ['W', a, b, -0.8, 4.55, 0, 0.3, DARK]), ['P', 3.6, 4.8, -0.8, 4.55, 0, 0.3, DARK], ['P', 7.5, L[9], -0.8, 4.55, 0, 0.3, DARK], ['S', 0, 1.2, -0.8, 4.55, 0, 0.3, DARK],
    ['W', -0.6, L[8] + 0.4, -0.8, 0.08, 0, 1.3, 0xd9d6cf], ['P', 3.6, L[9] + 0.6, -0.8, 0.07, 0, 1.3, 0xd9d6cf],
    ['W', 4.7, 10.2, 3.25, 3.75, 0, 0.8, 0x2c2e30], ['P', -1.45, 9.32, 3.7, 4.72, 1.42, 1.5, 0x9c1238], ['P', 7.02, 7.18, -0.8, 3.2, 7.9, 8.06, 0x8b8f92], ['P', 6.1, 8.1, 3.1, 4.9, 7.86, 8.1, 0x2b2d30],
  ],
  floors: [['P', [[0, 0], [3.6, 0], [3.6, -L[10]], [0, -L[10]]], GF - 0.02, false, 0xc9c8c3]],
  rails: sweep.flatMap(([f, k, a, b]) => [1, 2, 3, 4].map((s) => [f, -a * 1.44, L[k] + b * 1.44, floor(s) + 0.7, 0.3, 1.44, 'bars', RAIL])),
  cloths: [['W', 3, 15.4, floor(4) - 0.3, 1.35, 0.35, 0xd8cdb8]],
  boards: [
    ...[['W', 0.9, 5.2], ['W', 6.2, 10.5], ['W', 11.5, 15.7], ['P', 4.8, 7.5], ['S', 1.2, 5.4], ['S', 5.4, 9.6]].map(([f, a, b]) => [f, a, b, 0.16, 4.55, 0.05, 'showroom', 0.12]),
    ...[[0.9, 5.2], [6.2, 10.5], [11.5, 15.7]].map(([a, b]) => ['W', a, b, 2.35, 3.1, 0.09, 'strip', 0.3]), ['P', 4.8, 7.5, 2.35, 3.1, 0.09, 'strip', 0.3], ['S', 1.2, 5.4, 2.35, 3.1, 0.09, 'strip', 0.3], ['S', 5.4, 9.6, 2.35, 3.1, 0.09, 'strip', 0.3],
    ['W', 4.75, 10.15, 3.27, 3.73, 0.82, 'lintel', 0.1], ['P', -1.45, 9.32, 3.7, 4.72, 1.53, 'banner', 0.25],
    ['P', -1.45, 9.32, floor(2) - 0.28, floor(2) + 1, 1.54, 'bayNorth', 0.1], ['W', -0.8, 8.6, floor(2) - 0.28, floor(2) + 1, 1.54, 'bayWest', 0.1], ['P', -1.45, 2.1, floor(4) - 0.3, floor(4) + 1.1, 1.54, 'yachts', 0.1], ['P', 6.18, 8.02, 3.18, 4.82, 8.13, 'post', 0.25],
  ],
  pictures: { showroom: [430, 439, showroom], strip: [430, 76, strip], banner: [700, 68, banner], bayNorth: [700, 84, bayNorth], bayWest: [640, 88, bayWest], yachts: [260, 104, yachts], lintel: [400, 36, lintel], post: [200, 180, post] },
  glows: [['W', 3, 1.4, 3.4, 3, 2.3, 1.3], ['W', 13.5, 1.4, 3.4, 3, 2.3, 1.3]],
  street: [['clear', 'P', 4, 10, 8, 'tree'], ['planter', 'W', 0.4, 1.9], ['planter', 'W', 10.9, 1.9]],
};

const PLASTER = 0xd6d6d4, BEIGE = 0xb9ac92, PALE = 0xd8d5cb;
const elite = (g, w, h) => { ground(g, w, h, '#17181a'), box(g, 0, h * 0.12, w * 0.11, h * 0.76, '#dfe1e2'), says(g, 'elite strom', w * 0.56, h * 0.48, w * 0.8, 'plain', h * 0.82, '#e9eaea', 800); };
const tempur = (g, w, h) => { ground(g, w, h, '#17181a'), box(g, w * 0.08, h * 0.08, w * 0.88, h * 0.84, '#d4d7d8'), says(g, 'TEMPUR + SEALY', w * 0.38, h * 0.52, w * 0.46, 'plain', h * 0.42, '#33383c'); (g.strokeStyle = '#8f9698'), (g.lineWidth = 2), g.strokeRect(w * 0.76, h * 0.22, w * 0.1, h * 0.4), box(g, w * 0.74, h * 0.74, w * 0.14, 3, '#8f9698'); };
const small = (g, w, h) => { ground(g, w, h, '#1b1c1e'), says(g, 'elite strom', w / 2, h * 0.5, w * 0.84, 'plain', h * 0.62, '#dcdedf', 800); };

const G2 = 4.4, F2 = 3.05, TOP2 = G2 + 4 * F2, at = (k) => G2 + F2 * (k - 1);
/** One balcony: a deep band, a slot and a beam on short posts, which is what these fronts are known by. */
const balcony = (f, a, b, s, o, col) => {
  const y = at(s), n = Math.max(2, Math.round((b - a) / 2.4));
  return [[f, a, b, y - 0.2, y + 0.55, o - 0.14, o, col], [f, a, b, y + 0.72, y + 0.86, o - 0.16, o + 0.02, col], ...Array.from({ length: n + 1 }, (_, k) => { const u = a + ((b - a - 0.16) * k) / n; return [f, u, u + 0.16, y + 0.55, y + 0.72, o - 0.13, o - 0.01, col]; })];
};
const tone = (s) => (s < 3 ? BEIGE : PALE);
const old = [[13.4, -21.5, 1], [15.3, -24.7, 1], [23.4, -20, 2], [12.1, -1, 2], [9, 0.4, 2], [7.2, 0.2, 1], [0.7, -3.6, 1], [11.8, -22.4, 2]];
const M = span(old), A = M[6], S = M[5];
const strom = {
  name: 'posidonos-h4 strom', at: AT, seed: 22029, levels: 5, gf: G2, fh: F2, back: 0, first: 1, sun: true, paint: PLASTER, slab: [0.24, PALE], ring: old, worn: 0.3,
  frames: { A: { wall: 6 }, S: { wall: 5 }, N: { wall: 0 }, E: { wall: 1 } },
  storeys: { 0: [[M[0], 'blind']], 1: [[M[1], 'flats']], 5: [[S, 'blind']], 6: [[A, 'blind']] },
  plain: [['A', 0, null, -0.8, G2, 0, 0x8f8f8c], ['S', 0, null, -0.8, G2, 0, 0x8f8f8c], ['N', 0, null, -0.8, G2, 0, PLASTER], ['E', 0, null, -0.8, G2, 0, PLASTER]],
  panes: [
    ['S', 3.6, 7.2, 3.35, 4.1, 0.05, BIG, OFFICE, 3], ['E', 3.6, 5.2, 0, 2.4, 0.05, DOOR],
    ...[1, 2, 3, 4].flatMap((s) => [['A', 2.2, 10.8, 4], ['A', 14.6, 16.4, 1], ['A', 19.6, 21.2, 1], ['S', 1.2, 3, 1], ['S', 4.6, 6.4, 1]].map(([f, a, b, n]) => [f, a, b, at(s), at(s) + 2.3, 0.04, BIG, OFFICE, n, s])),
  ],
  boxes: [
    ...[1, 2, 3, 4].flatMap((s) => [
      ['A', 1.4, 11.5, at(s) - 0.2, at(s) - 0.01, 0, 1.4, tone(s)], ...balcony('A', 1.6, 11.3, s, 1.5, tone(s + 1)),
      // the underside rises to the edge, which makes the stack look pointed: a second, shorter slab stands for the slope
      ['A', 13.8, A + 1.4, at(s) - 0.2, at(s) - 0.01, 0, 1.4, tone(s)], ['A', 14.2, A + 0.8, at(s) - 0.42, at(s) - 0.2, 0, 0.85, 0x7d7363], ['S', -1.35, S, at(s) - 0.2, at(s) - 0.02, 0, 1.4, tone(s)], ['S', 0, S - 0.4, at(s) - 0.41, at(s) - 0.2, 0, 0.85, 0x7d7363],
      ...balcony('A', 13.8, A + 1.5, s, 1.5, tone(s)), ...balcony('S', -1.5, S, s, 1.5, tone(s)),
      ['A', 13.8, 13.94, at(s) - 0.2, at(s) + 0.55, 0, 1.36, tone(s)], ['S', S - 0.14, S, at(s) - 0.2, at(s) + 0.55, 0, 1.36, tone(s)],
    ]),
    ['A', 1.4, 1.65, G2 - 0.2, TOP2, 0, 1.52, PALE], ['A', 11.25, 11.5, G2 - 0.2, TOP2, 0, 1.52, PALE], ['A', 13.75, 13.95, at(4), TOP2, 0, 1.52, PALE],
    ['A', 0, A + 1.6, TOP2 - 0.3, TOP2 + 0.25, 0, 1.6, PALE], ['S', -1.55, S, TOP2 - 0.29, TOP2 + 0.24, 0, 1.6, PALE],
    ['A', 2, A + 1.3, 3, 3.22, 0, 1.6, 0xe6e6e3], ['A', 2.2, A + 0.9, 3.22, 4.12, 0, 1.3, 0x17181a], ['S', -1.55, S, 3.01, 3.21, 0, 1.3, 0xe6e6e3], ['S', -0.9, 3.4, 3.21, 4.1, 0, 0.7, 0x1b1c1e],
    ['A', 1.9, 2.4, -0.8, 3, 0, 0.2, 0xd2d2ce], ['A', 8.4, 9, -0.8, 3, 0, 0.2, 0xd2d2ce], ['A', 14.6, 15.2, -0.8, 3, 0, 0.2, 0xd2d2ce], ['A', 21.4, A, -0.8, 3, 0, 0.2, 0xd2d2ce],
  ],
  cloths: [
    ['A', 1.8, 6.2, at(2) - 0.25, 1.45, 1.9, 0xc4c1ba], ['A', 6.5, 11.1, at(2) - 0.25, 1.45, 1, 0xc9c6c0], ['A', 1.8, 11.1, at(3) - 0.25, 1.45, 0.9, 0xc6c4be], ['A', 1.8, 6.2, at(4) - 0.25, 1.45, 0.5, 0xb9b4a8], ['A', 1.8, 6.6, TOP2 - 0.32, 1.45, 1, 0xd0cec8], ['A', 6.8, 11.1, TOP2 - 0.32, 1.45, 0.9, 0xd0cec8], ['A', 14.2, 22, TOP2 - 0.32, 1.4, 0.35, 0xcfccc4],
  ],
  hedges: [['A', 2.2, 3.8, at(2) + 0.6, 1.4], ['A', 3, 4.6, at(4) + 0.6, 1.4]],
  boards: [...[['A', 2.4, 8.4], ['A', 9, 14.6], ['A', 15.2, 21.4], ['S', 0.5, 5.6]].map(([f, a, b]) => [f, a, b, 0, 3, 0.05, 'beds', 0.15]), ['A', 2.25, 14, 3.24, 4.1, 1.33, 'tempur', 0.25], ['A', 14, 22.75, 3.24, 4.1, 1.33, 'elite', 0.6], ['S', -0.6, 3.2, 3.32, 4.02, 0.73, 'small', 0.3]],
  pictures: { beds: [480, 240, beds], elite: [700, 69, elite], tempur: [700, 51, tempur], small: [300, 55, small] },
  glows: [['A', 11.5, 1.6, 4, 3, 2.2, 1.2], ['A', 18.3, 1.6, 4, 3, 2.2, 1.2]],
  // the tree between the houses is an araucaria, for which the cypress is the nearest shape
  street: [['clear', 'A', 5, 12, 8, 'tree'], ['clear', 'A', 16, 12, 8, 'tree'], ['clear', 'A', 14.5, 22, 3, 'tree'], ['clear', 'A', 9, 10, 9, 'stuff'], ['cypress', 'S', 6.3, 4, 1.6], ['thicket', 'A', 4, 8], ['thicket', 'A', 7, 8], ['bush', 'A', 10, 8.2], ['bush', 'A', 12.5, 8.4]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '12_57': { 22031: white, 22029: strom } };
