// Βασιλίσσης Αμαλίας with Περιάνδρου. Measured on Mapillary 2851342731831763, 977418883146803, 543542154057123, 362468292569634, 342759807732791 and 1481903062205778 (April 2022),
// 498367195115363, 698461094665143 and 1113264679465679 (March 2022), and 507100587443541 (November 2021) for the heights.
// The black office block is burnt out and empty: its windows are pictures without light, so that they stay dark at night. The map ends it 2.7 m too early towards the ochre house.
import { BIG, DOOR, OFFICE, WINDOW, ground, plate } from './draw.js';

const AT = [-159, 489];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const blind = (n) => [[n, 'blind']];

/** Tags that cannot be read, on purpose. */
const tag = (g, x, y, a, b, col, seed, thick = 3) => {
  const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = thick), (g.lineJoin = 'round'), g.beginPath(), g.moveTo(x, y + b * r());
  for (let k = 1; k <= 7; k++) g.quadraticCurveTo(x + a * ((k - r()) / 7), y + b * (r() * 1.6 - 0.3), x + (a * k) / 7, y + b * r()); g.stroke();
};
/** Fat letters that are none: leaning shapes of different kinds that overlap, with an outline. */
const blobs = (g, x, y, a, b, n, fill, line, seed) => {
  const r = dice(seed), s = a / n; r(), (g.lineJoin = 'round');
  for (let k = 0; k < n; k++) {
    const X = x + s * k, lean = s * (r() - 0.5) * 0.5, top = y + b * 0.18 * r(), foot = y + b * (0.84 + 0.16 * r()), wide = s * (1.05 + 0.25 * r()), bite = 0.3 + 0.4 * r();
    g.beginPath(), g.moveTo(X + lean, top + b * 0.1), g.quadraticCurveTo(X + wide * 0.5, top - b * 0.12, X + wide + lean, top + b * 0.08), g.quadraticCurveTo(X + wide * 0.62, y + b * bite, X + wide - lean, foot - b * 0.1);
    g.quadraticCurveTo(X + wide * 0.7, foot + b * 0.08, X + wide * 0.55, foot - b * 0.16), g.quadraticCurveTo(X + wide * 0.3, foot + b * 0.1, X - lean, foot), g.quadraticCurveTo(X + wide * 0.25 * r(), y + b * (1 - bite), X + lean, top + b * 0.1);
    (g.fillStyle = fill[k % fill.length]), g.fill(), (g.strokeStyle = line), (g.lineWidth = b * 0.05), g.stroke();
    g.beginPath(), g.moveTo(X + wide * (0.3 + 0.2 * r()), y + b * (0.25 + 0.2 * r())), g.quadraticCurveTo(X + wide * 0.6, y + b * 0.5, X + wide * (0.35 + 0.3 * r()), y + b * (0.55 + 0.2 * r())), g.stroke();
  }
};
const stains = (g, w, h, cols, n, seed) => { const r = dice(seed); for (let k = 0; k < n; k++) (g.fillStyle = cols[k % cols.length]), g.fillRect(w * r() - 20, h * r(), 12 + 60 * r(), 4 + 22 * r()); };

function concrete(g, w, h) {
  ground(g, w, h, '#8d8076'), stains(g, w, h * 0.55, ['rgba(60,52,46,.35)', 'rgba(190,178,165,.4)', 'rgba(120,100,88,.4)'], 70, 5);
  (g.fillStyle = '#9a5b45'), g.fillRect(w * 0.14, h * 0.62, w * 0.86, h * 0.34), stains(g, w, h, ['rgba(50,45,90,.35)', 'rgba(210,190,175,.25)'], 26, 9);
  (g.fillStyle = '#d6c6bd'), g.fillRect(0, 0, w * 0.13, h), tag(g, 2, h * 0.5, w * 0.11, h * 0.2, '#34304a', 3);
  tag(g, w * 0.3, h * 0.42, w * 0.22, h * 0.1, '#c23a35', 11, 4), tag(g, w * 0.56, h * 0.46, w * 0.4, h * 0.09, '#3a3535', 21, 4), tag(g, w * 0.24, h * 0.53, w * 0.3, h * 0.06, '#2c2a2c', 8);
  blobs(g, w * 0.2, h * 0.63, w * 0.7, h * 0.28, 4, ['#4fd6ac', '#4fd6ac', '#ee8fb4', '#4fd6ac'], '#171518', 13);
}
function shut(g, w, h) {
  ground(g, w, h, '#3b2220'), (g.fillStyle = '#4f9c86'), g.fillRect(0, h * 0.5, w, h * 0.5), (g.fillStyle = 'rgba(0,0,0,.2)');
  for (let y = 0; y < h; y += 8) g.fillRect(0, y, w, 2); blobs(g, w * 0.05, h * 0.2, w * 0.88, h * 0.62, 5, ['#4b484d', '#5a565b'], '#1b181b', 29), (g.fillStyle = '#b9aba2'), g.fillRect(0, h * 0.95, w, h * 0.05);
}
const TEAL = '#6f9a8b';
const boarding = (g, w, h) => { ground(g, w, h, TEAL), stains(g, w, h, ['rgba(150,185,170,.35)', 'rgba(60,85,78,.25)'], 50, 7), (g.fillStyle = '#3e5a54'), g.fillRect(0, 0, w, h * 0.08), (g.fillStyle = '#3a3b3c'), g.fillRect(0, h * 0.86, w, h * 0.14); };
function gecko(g, w, h) {
  boarding(g, w, h), (g.fillStyle = '#b7b06a'), g.fillRect(w * 0.18, h * 0.66, w * 0.8, h * 0.2);
  const line = (pts, a, col) => { (g.strokeStyle = col), (g.lineWidth = a), (g.lineCap = g.lineJoin = 'round'), g.beginPath(), g.moveTo(w * pts[0], h * pts[1]); for (let k = 2; k < pts.length; k += 4) g.quadraticCurveTo(w * pts[k], h * pts[k + 1], w * pts[k + 2], h * pts[k + 3]); g.stroke(); };
  const body = [0.8, 0.44, 0.68, 0.5, 0.62, 0.62, 0.5, 0.78, 0.34, 0.72, 0.18, 0.62, 0.24, 0.48], legs = [[0.66, 0.5, 0.58, 0.44, 0.56, 0.38], [0.74, 0.56, 0.82, 0.6, 0.88, 0.66], [0.44, 0.72, 0.38, 0.62, 0.4, 0.54], [0.5, 0.74, 0.52, 0.82, 0.46, 0.88]];
  for (const [more, col] of [[12, '#e9ece6'], [0, '#27357c']]) {
    line(body, w * 0.12 + more, col); for (const l of legs) { line(l, w * 0.045 + more, col); for (const t of [-0.05, 0, 0.05]) line([l[4], l[5], l[4] + t / 2, l[5], l[4] + t, l[5] + (l[5] > 0.6 ? 0.04 : -0.04)], w * 0.022 + more * 0.7, col); }
    (g.fillStyle = col), g.beginPath(), g.ellipse(w * 0.84, h * 0.42, w * 0.12 + more / 2, h * 0.085 + more / 2, -0.4, 0, 7), g.fill();
  }
  for (const [x, y] of [[0.8, 0.36], [0.9, 0.42]]) (g.fillStyle = '#f0d63a'), g.beginPath(), g.arc(w * x, h * y, w * 0.04, 0, 7), g.fill(), (g.fillStyle = '#15151c'), g.beginPath(), g.arc(w * x, h * y, w * 0.018, 0, 7), g.fill();
  for (const [x, y] of [[0.7, 0.52], [0.62, 0.62], [0.52, 0.72], [0.4, 0.72], [0.3, 0.68], [0.23, 0.6]]) (g.fillStyle = '#e07aa6'), g.beginPath(), g.arc(w * x, h * y, w * 0.018, 0, 7), g.fill();
  tag(g, w * 0.04, h * 0.3, w * 0.12, h * 0.1, '#d5ddd8', 17), tag(g, w * 0.62, h * 0.8, w * 0.2, h * 0.06, '#26302e', 19);
}
function letters(g, w, h) {
  boarding(g, w, h), tag(g, w * 0.06, h * 0.1, w * 0.86, h * 0.15, '#7b8fa3', 23, 8), (g.fillStyle = '#a86fa8'), g.fillRect(w * 0.02, h * 0.36, w * 0.95, h * 0.44);
  (g.strokeStyle = '#e8d24a'), (g.lineWidth = 5), g.strokeRect(w * 0.02, h * 0.34, w * 0.95, h * 0.45), blobs(g, w * 0.03, h * 0.37, w * 0.4, h * 0.42, 4, ['#c9a9b8', '#d9c2c8'], '#2a2030', 37), blobs(g, w * 0.46, h * 0.35, w * 0.5, h * 0.46, 5, ['#8d8a93', '#a7a2ab'], '#17151b', 41), tag(g, w * 0.5, h * 0.82, w * 0.12, h * 0.05, '#e4e6e2', 43);
}
/** Eight bays of burnt windows behind the steel grid. */
function burnt(g, w, h) {
  ground(g, w, h, '#17161a'); const r = dice(31), b = w / 8;
  for (let k = 0; k < 8; k++) { (g.fillStyle = ['#37373c', '#2b2b30', '#0b0b0d', '#424146'][Math.floor(r() * 4)]), g.fillRect(b * k + b * 0.16, h * 0.2, b * 0.42, h * 0.62), (g.fillStyle = r() < 0.4 ? '#08080a' : '#323237'), g.fillRect(b * k + b * 0.6, h * 0.2, b * 0.24, h * 0.62), (g.fillStyle = '#6b6664'); for (let y = 0; y < 3; y++) g.fillRect(b * k + b * 0.14, h * (0.1 + y * 0.035), b * 0.72, 2); }
  (g.fillStyle = '#33292a'), g.fillRect(0, h * 0.86, w, h * 0.14);
}
const side = (g, w, h) => { ground(g, w, h, '#69736f'), stains(g, w, h, ['rgba(150,160,155,.3)', 'rgba(40,45,44,.3)'], 40, 3), (g.fillStyle = '#4b5350'); for (let x = 0; x < w; x += w / 9) g.fillRect(x, 0, 2, h); tag(g, w * 0.1, h * 0.35, w * 0.3, h * 0.3, '#d9dcda', 47, 5), tag(g, w * 0.55, h * 0.4, w * 0.34, h * 0.3, '#22282a', 53, 5); };
const slabs = (g, w, h) => { ground(g, w, h, '#b9b5ab'), stains(g, w, h, ['rgba(90,80,65,.2)', 'rgba(225,222,214,.3)'], 40, 15), (g.fillStyle = '#8c877c'); for (let y = 0; y < h; y += h / 6) g.fillRect(0, y, w, 1.5); for (let x = 0; x < w; x += w / 5) g.fillRect(x, 0, 2, h); tag(g, w * 0.12, h * 0.5, w * 0.24, h * 0.18, '#1d1c1c', 59, 4), tag(g, w * 0.42, h * 0.48, w * 0.14, h * 0.18, '#b5312f', 61, 3), tag(g, w * 0.36, h * 0.72, w * 0.3, h * 0.16, '#1d1c1c', 67, 4); };

const SOOT = 0x232126, STEEL = 0x2d2a2e, RUST = 0x4b3a37, FH = 3.6, GF = 5.2;
/** The steel grid that hangs before the upper storeys: fins and pairs of thin shelves. */
const grid = (f, long, n) => [
  ...Array.from({ length: n + 1 }, (_, k) => { const u = Math.min(long - 0.1, (long / n) * k); return [f, u, u + 0.1, GF, 16.4, 0, 0.8, STEEL]; }),
  ...[0, 1, 2].flatMap((k) => [[f, 0, long, GF + 0.5 + FH * k, GF + 0.58 + FH * k, 0.05, 0.74, SOOT], [f, 0, long, GF + 3.1 + FH * k, GF + 3.18 + FH * k, 0.05, 0.74, SOOT]]),
  [f, 0, long, 16.02, 16.42, 0, 0.84, STEEL], [f, 0, long, 4.45, GF, 0, 0.78, RUST],
];
const rows = (f, long, n) => [0, 1, 2].flatMap((k) => Array.from({ length: n }, (_, j) => [f, (long / n) * j, (long / n) * (j + 1), GF + FH * k, GF + FH * (k + 1), 0.04, 'burnt']));
const black = {
  name: 'amalias-periandrou black', at: AT, seed: 20531, levels: 4, gf: GF, fh: FH, back: 0, first: 9, paint: SOOT, slab: [0.2, STEEL],
  ring: [[-28.9, 8.1, 2], [-24.3, 1.5, 2], [-38.2, -7.3, 2], [-42.5, -1.2, 0], [-46.9, -4.2, 1], [-41.9, -10.9, 1], [-31.7, -21.3, 1], [-10.4, -7, 1], [-25.1, 14.1, 0]],
  frames: { K: { wall: 7 }, S: { wall: 6 }, T: { wall: 5 }, V: { wall: 4 } },
  storeys: { 4: blind(8.36), 5: blind(14.57), 6: blind(25.66), 7: blind(25.72) },
  plain: [['K', 0, null, -0.8, GF, 0, 0x6b625b], ['S', 0, null, -0.8, GF, 0, 0x5c6461], ['T', 0, null, -0.8, GF, 0, 0xa8a499], ['V', 0, null, -0.8, GF, 0, 0x8d8878]],
  panes: [],
  boxes: [...grid('K', 25.7, 17), ...grid('S', 25.6, 17), ...grid('T', 14.5, 10), ...grid('V', 8.3, 6), ['K', 3.6, 8.9, 3.55, 4.4, 0, 0.75, 0xa59a8e], ['K', 8.9, 9.4, -0.8, 4.45, 0, 0.3, 0xc9bfb4]],
  boards: [...rows('K', 25.7, 2), ...rows('S', 25.6, 2), ...rows('T', 14.5, 1), ...rows('V', 8.3, 1),
    ['K', 0, 4.4, 0, 4.4, 0.05, 'concrete'], ['K', 4.45, 8.85, 0, 3.5, 0.05, 'shut'], ['K', 9.45, 13.85, 0, 4.4, 0.05, 'gecko'], ['K', 13.86, 25.6, 0, 4.4, 0.05, 'letters'],
    ['S', 0.05, 12.8, 0, 4.4, 0.05, 'side'], ['S', 12.82, 25.6, 0, 4.4, 0.05, 'side'], ['T', 0.05, 14.5, 0, 4.4, 0.05, 'slabs']],
  rounds: [['K', 13, 6.4, 0.13, -0.4, 9, 0x4c6b59], ['K', 16.2, 6.4, 0.24, -0.4, 9.5, 0x5d7a62]],
  rails: [['K', 5, 12.4, 0, 0.95, 7, 'bars', 0x2f302e], ['K', 13.6, 24, 0, 0.95, 7, 'bars', 0x2f302e]],
  pictures: { concrete: [380, 380, concrete], shut: [380, 300, shut], gecko: [380, 380, gecko], letters: [640, 240, letters], burnt: [640, 160, burnt], side: [500, 170, side], slabs: [500, 150, slabs] },
};

const YELLOW = 0xead49a, SHADE = 0xb9a888, WHITE = 0xe6e2da, BROWN = 0x5a3029, TILE = 0x8a3b2e;
function grille(g, w, h) {
  ground(g, w, h, '#5a3029'), (g.fillStyle = '#2a2524'), g.fillRect(w * 0.13, h * 0.08, w * 0.74, h * 0.84), (g.fillStyle = '#5a3029'), g.fillRect(w * 0.47, h * 0.08, w * 0.06, h * 0.84), g.fillRect(w * 0.13, h * 0.32, w * 0.74, h * 0.03);
  (g.fillStyle = '#121113'); for (let k = 0; k < 7; k++) g.fillRect(w * (0.16 + 0.11 * k), h * 0.06, 2.5, h * 0.88); for (const y of [0.18, 0.5, 0.82]) g.fillRect(w * 0.1, h * y, w * 0.8, 3);
}
function door(g, w, h) {
  ground(g, w, h, '#e3dfd6'), (g.fillStyle = '#2c1c1a'), g.fillRect(w * 0.2, h * 0.24, w * 0.6, h * 0.76), (g.fillStyle = '#5b2a24'), g.fillRect(w * 0.62, h * 0.24, w * 0.18, h * 0.76), (g.fillStyle = '#f2f1ec'), g.fillRect(0, 0, w, h * 0.2);
  (g.fillStyle = '#26303d'), g.fillRect(w * 0.4, h * 0.02, w * 0.2, h * 0.16), (g.fillStyle = '#7d8590'); for (let k = 0; k < 3; k++) g.fillRect(w * 0.06, h * (0.05 + 0.045 * k), w * 0.27, 3), g.fillRect(w * 0.67, h * (0.05 + 0.045 * k), w * 0.27, 3);
}
const plaques = (g, w, h) => { ground(g, w, h, '#efece5'); ['#7d2a2c', '#31456f', '#8a3431'].forEach((c, k) => ((g.fillStyle = c), g.fillRect(w * 0.12, h * (0.06 + 0.31 * k), w * 0.76, h * 0.24), (g.fillStyle = '#d9c9b8'), g.fillRect(w * 0.25, h * (0.17 + 0.31 * k), w * 0.5, 3))); };
/** The gable of a wing in steps of a hand's breadth, with the white cornice along its slope. */
const gable = (f, long, n = 24) => Array.from({ length: n }, (_, k) => { const a = (long / 2) * (k / n), y = 10.75 + 0.1 * k; return [[f, a + 0.05, long - a - 0.05, y, y + 0.1, -1.2, 0, YELLOW], [f, a - 0.35, a + 0.45, y, y + 0.24, -1.2, 0.32, WHITE], [f, long - a - 0.45, long - a + 0.35, y, y + 0.24, -1.2, 0.32, WHITE]]; }).flat();
const low = (f, us, w = 1.6) => us.map((u) => [f, u, u + w, 1.9, 4.6, 0.07, 'grille']);
const high = (f, us, w = 1.6) => us.map((u) => [f, u, u + w, 6.95, 9.4, 0.09, BIG, OFFICE, 1, 1]);
const round = (f, us, w = 1.6) => us.map((u) => [f, u - 0.14, u + w + 0.14, 6.8, 9.55, 0, 0.06, BROWN]);
const unit = (f, u, y) => [f, u, u + 0.85, y, y + 0.6, 0.05, 0.4, 0xd5d5cf];

const college = {
  name: 'amalias-periandrou college', at: AT, seed: 20524, levels: 2, gf: 6, fh: 4.7, back: 0, first: 9, paint: YELLOW, slab: [0.2, WHITE],
  ring: [[-12.8, -23.7, 0], [-16.5, -26.3, 2], [-9.6, -36.2, 2], [-6, -33.7, 2], [-2.1, -39.4, 1], [7.9, -32.5, 1], [2.68, -24.97, 1], [1.7, -25.66, 1], [-3.43, -18.26, 1], [-2.44, -17.58, 1], [-7, -11, 1], [-16.9, -17.8, 2]],
  frames: { G: { wall: 4 }, R: { wall: 5 }, r: { wall: 6 }, C: { wall: 7 }, l: { wall: 8 }, L: { wall: 9 }, P: { wall: 10 }, Q: { wall: 11 } },
  storeys: { 4: blind(12.15), 5: blind(9.16), 6: blind(1.2), 7: blind(9), 8: blind(1.2), 9: blind(8), 10: blind(12.01), 11: blind(7.2) },
  plain: [...['G', 'R', 'r', 'C', 'l', 'L', 'Q'].map((f) => [f, 0, null, -0.8, 6, 0, YELLOW]), ['P', 0, null, -0.8, 6, 0, SHADE, 0.4]],
  panes: [...high('L', [1.3, 4.7]), ...high('R', [1.9, 5.6]), ...high('P', [2.7, 7.6]), ...high('G', [2, 5.4, 8.8]), ...[1.1, 3.75, 6.4].map((u) => ['C', u, u + 1.5, 6.15, 8.9, 0.09, DOOR])],
  boxes: [
    ...round('L', [1.3, 4.7]), ...round('R', [1.9, 5.6]), ...round('P', [2.7, 7.6]), ...round('G', [2, 5.4, 8.8]), ...[1.1, 3.75, 6.4].map((u) => ['C', u - 0.13, u + 1.63, 6.1, 9.05, 0, 0.06, BROWN]),
    ...[['L', 8], ['R', 9.16], ['P', 12], ['G', 12.15]].flatMap(([f, n]) => [[f, 0, n, 5.9, 6.15, 0, 0.12, WHITE]]),
    ['L', 0, 8, -0.8, 1.35, 0, 0.05, 0xe2c891], ['R', 0, 9.16, -0.8, 1.35, 0, 0.05, 0xe2c891], ['P', 0, 12, -0.8, 1.9, 0, 0.06, 0x9d8f78],
    ...gable('L', 8), ...gable('R', 9.16), ['C', 0, 9, 10.3, 10.7, 0, 0.45, WHITE], ['C', 0, 9, 10.7, 11.15, -1.6, 0.35, TILE], ['P', 0, 12, 10.3, 10.7, 0, 0.45, WHITE], ['P', 0, 12, 10.7, 11.1, -1.6, 0.35, TILE], ['G', 0, 12.1, 10.3, 10.7, 0, 0.45, WHITE],
    ['C', 0.3, 8.7, 5.75, 6, 0, 1.15, WHITE], ...[0.3, 2.95, 5.7, 8.35].map((u) => ['C', u, u + 0.35, 6, 7.05, 0.8, 1.15, WHITE]),
    ['C', 0.3, 8.7, 4.72, 4.86, 0, 1.3, 0x8b9094], ['C', 3.1, 5.9, -0.8, 0.25, 0, 1.5, WHITE], ['C', 3.1, 5.9, 0.25, 0.5, 0, 1.1, WHITE], ['C', 3.1, 5.9, 0.5, 0.75, 0, 0.7, WHITE],
    ['C', 0.35, 1, 1, 2.3, 0.25, 0.8, 0xe8bd1c], ['C', 0.6, 0.75, -0.4, 1, 0.45, 0.6, 0xc9a21a], ['C', 0.44, 0.91, 1.15, 2.05, 0.8, 0.82, 0x2f4a78],
    unit('P', 4.5, 3), unit('P', 6.3, 3), unit('P', 1.5, 6.5),
  ],
  rails: [['C', 0.6, 8.4, 6, 0.95, 1, 'bars', 0x2b2a2c]],
  boards: [...low('L', [1.3, 4.7]), ...low('R', [1.9, 5.6]), ...low('P', [2.7, 7.6]), ...low('G', [2, 5.4, 8.8]), ...low('C', [1.15, 6.35], 1.5),
    ['C', 0.3, 8.7, 4.86, 5.7, 1.28, 'sign', 0.12], ['C', 3.3, 5.7, 0.75, 4.65, 0.08, 'door', 0.1], ['C', 2.72, 3.25, 1.9, 3.6, 0.06, 'plaques'], ['C', 5.75, 6.28, 1.9, 3.6, 0.06, 'plaques'],
    ['P', 10.7, 11.5, 3.3, 3.75, 0.08, 'street'], ['L', 3.55, 4.45, 10.85, 11.75, 0.04, 'disc'], ['R', 4.13, 5.03, 10.85, 11.75, 0.04, 'disc']],
  pictures: { grille: [110, 186, grille], sign: [640, 64, plate(640, 64, '#8b9094', [['NEW YORK COLLEGE', 0.5, 'plain', 42, '#8c2f2c']])[2]], door: [190, 308, door], plaques: [60, 180, plaques], disc: [64, 64, (g, w, h) => { ground(g, w, h, '#ead49a'), (g.fillStyle = '#efece4'), g.beginPath(), g.arc(w / 2, h / 2, w * 0.46, 0, 7), g.fill(); }], street: plate(130, 72, '#234a8c', [['ΟΔΟΣ', 0.28, 'plain', 18, '#e9eef4'], ['ΠΕΡΙΑΝΔΡΟΥ', 0.68, 'plain', 20, '#e9eef4']]) },
  glows: [['C', 4.5, 1.6, 2.6, 1.6, 1.6, 0.9]],
  street: [['mulberry', 'G', 2.2, 2.4, 1], ['bush', 'P', 9.4, 0.6, 0.5]],
};

/** The rear half of the college, along Περιάνδρου to the next street. */
const annex = {
  name: 'amalias-periandrou annex', at: AT, seed: 20530, levels: 2, gf: 6, fh: 4.7, back: 0, first: 9, paint: 0xdcc793, slab: [0.2, WHITE],
  ring: [[-12.2, -38.9, 2], [-17.4, -31.3, 2], [-14.4, -29.2, 0], [-16.5, -26.3, 0], [-14.5, -24.9, 2], [-18.6, -19, 1], [-31.8, -28.1, 2], [-20.4, -44.5, 2]],
  frames: { P: { wall: 5 }, W: { wall: 6 } },
  storeys: { 5: blind(16.03), 6: blind(19.97) },
  plain: [['P', 0, null, -0.8, 6, 0, 0xcdb98a, 0.3], ['W', 0, null, -0.8, 6, 0, 0xdcc793]],
  panes: [...high('P', [1.4, 4.6, 8.4, 12]), ...high('W', [2, 6.6, 11.4, 16])],
  boxes: [...round('P', [1.4, 4.6, 8.4, 12]), ...round('W', [2, 6.6, 11.4, 16]), ...[['P', 16], ['W', 19.9]].flatMap(([f, n]) => [[f, 0, n, 5.9, 6.15, 0, 0.12, WHITE], [f, 0, n, 10.3, 10.7, 0, 0.45, WHITE], [f, 0, n, 10.7, 11.1, -1.6, 0.35, TILE], [f, 0, n, -0.8, 1.6, 0, 0.05, 0xa89a80]]), unit('P', 10.2, 3.2), unit('P', 6.5, 3), unit('P', 6.5, 6.6)],
  boards: [...low('P', [1.4, 4.6, 8.4, 12]), ...low('W', [2, 6.6, 11.4, 16])],
  pictures: { grille: [110, 186, grille] },
};

const HONEY = 0xdcb983, PALE = 0xd9d4ca;
const blinds = (g, w, h) => { ground(g, w, h, '#cfc3ae'), (g.fillStyle = '#5b463e'), g.fillRect(w * 0.06, h * 0.05, w * 0.88, h * 0.88), (g.fillStyle = '#7a6156'); for (let y = h * 0.07; y < h * 0.9; y += 6) g.fillRect(w * 0.06, y, w * 0.88, 3); };
const gate = (g, w, h) => { ground(g, w, h, '#8f8f8d'), (g.fillStyle = '#77787a'); for (let x = 0; x < w; x += 9) g.fillRect(x, 0, 3, h); };
const ochre = {
  name: 'amalias-periandrou ochre', at: AT, seed: 17470, levels: 4, gf: 4.6, fh: 3.45, back: 0, first: 1, paint: HONEY, slab: [0.24, 0xd9bd8c], flats: { rail: 'ornate', iron: 0x3a3a3c, cloth: false },
  ring: [[-46.9, -4.2, 2], [-25.1, 14.1, 1], [-26.4, 16.2, 1], [-41.1, 28.4, 1], [-45.4, 28.9, 1], [-61.5, 18.3, 1]],
  frames: { N: { wall: 1 }, B: { wall: 2 }, E: { wall: 3 }, F: { wall: 4 }, T: { wall: 5 } },
  storeys: { 1: blind(2.47), 2: [[6.5, 'blind'], [18.3, 'flats'], [19.1, 'blind']], 3: blind(4.33), 5: [[0.8, 'blind'], [6.4, 'flats'], [13, 'blind'], [19.5, 'flats'], [26.79, 'blind']] },
  plain: ['N', 'B', 'E', 'F', 'T'].map((f) => [f, 0, null, -0.8, 4.6, 0, HONEY]),
  panes: [...[0, 1, 2].flatMap((k) => [['B', 1.8, 4, 5.2 + 3.45 * k, 7.4 + 3.45 * k, 0.94, WINDOW, 0, 1, k + 1], ['T', 7.6, 8.8, 5.3 + 3.45 * k, 7.3 + 3.45 * k, 0.05, WINDOW, 0, 1, k + 1], ['T', 10.6, 11.8, 5.3 + 3.45 * k, 7.3 + 3.45 * k, 0.05, WINDOW, 0, 1, k + 1], ['T', 21, 22.4, 5.3 + 3.45 * k, 7.3 + 3.45 * k, 0.05, WINDOW, 0, 1, k + 1]]),
    ['T', 2, 3.4, 0, 3.1, 0.06, DOOR]],
  boxes: [['B', 0.2, 6.4, 4.6, 14.7, 0, 0.9, HONEY], ['N', 0, 2.4, 14.95, 15.4, -0.3, 0.12, 0xd9bd8c], ['B', 0, 19.1, 14.95, 15.4, -0.3, 0.12, 0xd9bd8c], ['T', 0, 26.7, 14.95, 15.4, -0.3, 0.12, 0xd9bd8c],
    ['B', 4.9, 19.1, -0.8, 1.2, 0, 0.07, PALE], ['N', 0, 2.4, -0.8, 1.2, 0, 0.07, PALE], ['T', 3.9, 26.7, -0.8, 0.9, 0, 0.07, PALE], ['T', 1.6, 2, -0.8, 3.5, 0, 0.12, PALE], ['T', 3.4, 3.8, -0.8, 3.5, 0, 0.12, PALE], ['T', 2, 3.4, 3.1, 3.5, 0, 0.12, PALE],
    ['T', 1.1, 1.4, 2.5, 3.3, 0.15, 0.45, 0x26262a]],
  boards: [['B', 7.4, 8.6, 1.9, 4.1, 0.05, 'blinds'], ['B', 14.8, 17, 1.9, 4, 0.05, 'blinds'], ['B', 1.6, 4.6, 0, 3.9, 0.05, 'gate'], ['N', 1.2, 2, 3.2, 3.7, 0.05, 'name'], ...[6, 9, 12, 15, 18, 21, 24].map((u) => ['T', u, u + 1, 1.5, 3.4, 0.05, 'blinds'])],
  pictures: { blinds: [110, 130, blinds], gate: [150, 195, gate], name: plate(130, 80, '#234a8c', [['ΛΕΩΦΟΡΟΣ', 0.28, 'plain', 18, '#e9eef4'], ['ΒΑΣ. ΑΜΑΛΙΑΣ', 0.68, 'plain', 18, '#e9eef4']]) },
  street: [['bush', 'B', 0.4, 2, 1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_28': { 20531: black, 20524: college, 20530: annex }, '17_29': { 17470: ochre } };
