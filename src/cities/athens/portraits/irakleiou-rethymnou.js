// Βασιλέως Ηρακλείου with Ρεθύμνου, behind the Archaeological Museum, measured on panoramas of 2021 and 2022 (Mapillary 248245334140538, 245002261143456, 701450401236045, 680678669808919, 1438597409890646, 295409729417367, 657460615379073,
// 120181353913265, 1721182304889875, 515111900031799, 434752601644095, 3177399779202373, 1664740437212130) that tools/fronts-flat.py straightened. See src/world/portrait.js for what the numbers are. The tags on the walls are made up and say nothing.
import { BIG, DOOR, OFFICE, ground, says } from './draw.js';

const AT = [-193, -1574];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const each = (n, f) => Array.from({ length: n }, (_, k) => f(k)).flat();
function scrawl(g, w, h, seed, inks, n, big = 1) {
  const r = dice(seed); (g.lineJoin = g.lineCap = 'round');
  for (let k = 0; k < n; k++) { let x = w * ((k + 0.2 + 0.5 * r()) / n), m = h * (0.3 + 0.4 * r()), y = m; (g.strokeStyle = inks[k % inks.length]), (g.lineWidth = (1.6 + 2 * r()) * big), g.beginPath(), g.moveTo(x, y); for (let q = 0; q < 7; q++) { const X = x + (3 + 8 * r()) * big, Y = m + 30 * (r() - 0.5) * big; g.quadraticCurveTo(x + 9 * r() * big, y + 26 * (r() - 0.5) * big, X, Y), (x = X), (y = Y); } g.stroke(); }
}
const slats = (g, w, h, step = 6) => { (g.fillStyle = 'rgba(0,0,0,.2)'); for (let y = 0; y < h; y += step) g.fillRect(0, y, w, 1.6); };

/* The white office block */
const WHITE = 0xe2dfd8, SEAM = 0xbdb9b0;
/** The piece that covers the shutters on the avenue: silver shapes with black edges on red, yellow and black. */
const silver = (g, w, h) => {
  ground(g, w, h, '#1d1c1e'); const r = dice(9), f = g.createLinearGradient(w * 0.3, 0, w, 0); f.addColorStop(0, '#b3201f'), f.addColorStop(0.35, '#d9b62a'), f.addColorStop(0.55, '#c4281f'), f.addColorStop(0.8, '#d8c13a'), f.addColorStop(1, '#a9211f');
  (g.fillStyle = f), g.beginPath(), g.moveTo(w * 0.3, h), g.lineTo(w * 0.34, h * 0.2); for (let k = 0; k <= 12; k++) g.lineTo(w * (0.36 + k * 0.053), h * (0.03 + 0.14 * r())); g.lineTo(w, h), g.fill();
  (g.lineJoin = 'round');
  // angular strokes to the left, fat round ones to the right
  for (let k = 0; k < 7; k++) { const x = w * (0.01 + k * 0.042); g.beginPath(), g.moveTo(x, h * (0.25 + 0.2 * r())), g.lineTo(x + w * 0.05, h * (0.15 + 0.2 * r())), g.lineTo(x + w * 0.03, h * 0.55), g.lineTo(x + w * 0.065, h * (0.75 + 0.15 * r())), g.lineTo(x + w * 0.01, h * 0.9), g.lineTo(x + w * 0.02, h * 0.5), g.closePath(), (g.fillStyle = '#c3c5c8'), g.fill(), (g.strokeStyle = '#0e0e10'), (g.lineWidth = 4), g.stroke(); }
  const fat = (x, pts) => { g.beginPath(), pts.forEach(([a, b], q) => g[q ? 'lineTo' : 'moveTo'](w * x + a * h, b * h)), g.closePath(), (g.fillStyle = '#b9bbbf'), g.fill(), (g.strokeStyle = '#111'), (g.lineWidth = 7), g.stroke(); };
  fat(0.33, [[0, 0.95], [0.12, 0.6], [0.4, 0.3], [0.75, 0.22], [0.62, 0.95], [0.4, 0.95], [0.4, 0.62], [0.24, 0.95]]), fat(0.46, [[0, 0.25], [0.3, 0.2], [0.33, 0.95], [0.04, 0.95]]), fat(0.545, [[0, 0.5], [0.3, 0.25], [0.7, 0.35], [0.55, 0.55], [0.75, 0.75], [0.35, 0.95], [0.02, 0.85]]), fat(0.68, [[0, 0.2], [0.75, 0.22], [0.95, 0.5], [0.72, 0.6], [1.25, 0.85], [0.7, 0.88], [0.35, 0.7], [0.3, 0.95], [0, 0.95]]);
  for (const [x, y] of [[0.575, 0.4], [0.6, 0.36]]) (g.fillStyle = '#f0b51f'), g.beginPath(), g.arc(w * x, h * y, h * 0.075, 0, 7), g.fill(), (g.strokeStyle = '#111'), (g.lineWidth = 3), g.stroke();
  g.lineWidth = 2; for (let k = 0; k < 16; k++) { const x = w * (0.34 + 0.45 * r()); g.beginPath(), g.moveTo(x, h * 0.92), g.quadraticCurveTo(x + 8, h * 0.7, x + 18 * (r() - 0.3), h * 0.55), g.stroke(); }
  scrawl(g, w * 0.2, h, 3, ['#e8e2c6'], 1); (g.fillStyle = 'rgba(236,236,236,.8)'); for (let k = 0; k < 12; k++) g.beginPath(), g.ellipse(w * (0.9 + 0.08 * r()), h * (0.3 + 0.6 * r()), 9, 13, 0, 0, 7), g.fill();
  slats(g, w, h);
};
/** The other piece, round the corner: yellow and red letters without a word, on blue and violet. */
const candy = (g, w, h) => {
  const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#2c2540'), f.addColorStop(0.5, '#3c3f7c'), f.addColorStop(1, '#2a2338'), (g.fillStyle = f), g.fillRect(0, 0, w, h); const r = dice(31); (g.lineJoin = 'round');
  for (let k = 0; k < 9; k++) { const x = w * (0.05 + k * 0.1), t = k > 4; (g.beginPath)(), g.moveTo(x, h * (0.2 + 0.1 * r())), g.bezierCurveTo(x + w * 0.13, h * 0.1, x + w * 0.1, h * 0.5, x + w * 0.05, h * 0.5), g.bezierCurveTo(x + w * 0.14, h * 0.55, x + w * 0.1, h * 0.95, x + w * 0.01, h * (0.85 + 0.1 * r())), g.closePath(); (g.strokeStyle = '#8fd0e6'), (g.lineWidth = 13), g.stroke(), (g.strokeStyle = '#c3281f'), (g.lineWidth = 7), g.stroke(), (g.fillStyle = t ? '#7fc4e2' : '#e9c02c'), g.fill(), (g.fillStyle = t ? '#d23a30' : '#f4e06a'), g.beginPath(), g.ellipse(x + w * 0.05, h * 0.35, 5, 9, 0, 0, 7), g.fill(); }
  scrawl(g, w, h * 0.4, 8, ['#d8d6dc'], 5), slats(g, w, h);
};
const yellowish = (g, w, h) => { ground(g, w, h, '#5c5d60'), (g.lineCap = 'round'), (g.lineJoin = 'round'); for (const [wd, c] of [[26, '#3a3a30'], [17, '#cdb52c']]) { (g.strokeStyle = c), (g.lineWidth = wd), g.beginPath(), g.moveTo(w * 0.14, h * 0.3), g.lineTo(w * 0.32, h * 0.62), g.lineTo(w * 0.22, h * 0.85), g.moveTo(w * 0.42, h * 0.28), g.quadraticCurveTo(w * 0.75, h * 0.3, w * 0.5, h * 0.8), g.moveTo(w * 0.85, h * 0.3), g.quadraticCurveTo(w * 0.6, h * 0.55, w * 0.85, h * 0.8), g.stroke(); } scrawl(g, w, h, 17, ['#cfcfcf', '#2e2e30'], 4), slats(g, w, h); };
/** The white band over the shutters with thin blue and black tags. */
const band = (seed, blue) => (g, w, h) => { ground(g, w, h, '#e2dfd8'), (g.fillStyle = '#bdb9b0'); for (let x = 0; x < w; x += h * 2.6) g.fillRect(x, 0, 2, h); (g.fillStyle = 'rgba(110,104,92,.16)'); const r = dice(seed); for (let k = 0; k < 9; k++) g.fillRect(w * r(), 0, 4 + 14 * r(), h * r()); scrawl(g, w, h, seed, blue ? ['#7da3bd'] : ['#2b2b2e', '#55606a'], blue ? 9 : 8, blue ? 1.25 : 1); };
const GF = 5.1, FH = 2.95, ROOF = GF + 6 * FH, SW = [14.1, 18.2], EW = [0.4, 4.3];
const office = {
  name: 'irakleiou-rethymnou office', at: AT, seed: 22584, levels: 7, gf: GF, fh: FH, back: 0, first: 1, paint: WHITE, slab: [0.3, WHITE], flats: { rail: 'wall', iron: WHITE, cloth: false }, worn: 0.2,
  ring: [[0.6, -30.1, 1], [-3.1, -11.2, 1], [-21.5, -14.3, 0], [-19, -27.3, 2], [-12.1, -25.9, 2], [-10.9, -32.3, 0]],
  frames: { E: { wall: 0 }, S: { wall: 1 }, hall: { wall: 0, from: [10, -1], to: [13.4, -1] }, hl: { wall: 0, from: [10, 0], to: [10, -1] }, hr: { wall: 0, from: [13.4, -1], to: [13.4, 0] } },
  storeys: { 1: [[6, 'flats', { deep: 1.5 }], [6.4, 'blind'], [13.7, 'flats', { deep: 1.5 }], [18.66, 'blind']], 0: [[4.7, 'blind'], [11, 'flats', { deep: 1.4 }], [11.4, 'blind'], [18.9, 'flats', { deep: 1.7 }], [19.26, 'blind']] },
  plain: [['S', 0, null, -0.8, GF, 0, WHITE], ['E', 0, 10, -0.8, GF, 0, WHITE], ['E', 13.4, null, -0.8, GF, 0, WHITE], ['E', 10, 13.4, 4.6, GF, 0, WHITE], ...['hall', 'hl', 'hr'].map((f) => [f, 0, null, -0.8, 4.6, 0, 0xc9c5bc])],
  panes: [
    // the tower of glass at the corner
    ...each(6, (k) => [['S', ...SW, GF + 0.15 + k * FH, GF + 0.15 + (k + 1) * FH, 0.05, BIG, OFFICE, 2, k + 1], ['E', ...EW, GF + 0.15 + k * FH, GF + 0.15 + (k + 1) * FH, 0.05, BIG, OFFICE, 2, k + 1]]),
    ['E', 5.1, 9.6, 3.6, 4.95, 0.04, BIG, OFFICE, 2], ['E', 14, 18, 3.6, 4.95, 0.04, BIG, OFFICE, 2], ['hall', 0.5, 1.9, 0, 2.6, 0.05, DOOR],
  ],
  boxes: [
    ...[['S', SW], ['E', EW]].flatMap(([f, [a, z]]) => [...each(5, (k) => { const u = a + ((z - a) * k) / 4; return [[f, u - 0.035, u + 0.035, GF + 0.1, ROOF + 0.1, 0.05, 0.13, 0xecebe6]]; }), ...each(13, (k) => { const y = GF + 0.12 + (k * FH) / 2; return [[f, a, z, y, y + 0.06, 0.05, 0.11, 0xecebe6]]; })]),
    ['S', 18.2, 18.7, -0.6, ROOF + 0.9, 0, 0.14, 0xdedbd3], ['S', 13.7, 14.1, GF, ROOF + 0.9, 0, 0.16, WHITE], ['E', 4.3, 4.7, GF, ROOF + 0.9, 0, 0.16, WHITE], ['S', 13.7, 18.66, ROOF + 0.1, ROOF + 0.9, -0.3, 0.14, WHITE], ['E', 0, 4.7, ROOF + 0.1, ROOF + 0.9, -0.3, 0.14, WHITE],
    // the parapets of the top balconies, as deep as the ones below
    ['S', 0.1, 5.9, ROOF - 0.2, ROOF + 0.85, 0, 1.5, WHITE], ['S', 6.5, 13.6, ROOF - 0.2, ROOF + 0.85, 0, 1.5, WHITE], ['E', 4.8, 10.9, ROOF - 0.2, ROOF + 0.85, 0, 1.4, WHITE], ['E', 11.5, 18.8, ROOF - 0.2, ROOF + 0.85, 0, 1.7, WHITE],
    ...[0, 4.4, 8.8, 13.6].map((u) => ['S', u, u + 0.12, 2.75, GF, 0, 0.05, SEAM]), ['S', 0, 18.2, 2.72, 2.8, 0, 0.08, SEAM], ['E', 0, 10, 2.72, 2.8, 0, 0.08, SEAM],
    // the entrance with its triangle
    ['E', 9.75, 10.05, -0.6, GF, 0, 0.3, WHITE], ['E', 13.35, 13.65, -0.6, GF, 0, 0.3, WHITE], ['E', 10.05, 13.35, 3, 3.15, -0.1, 0.12, 0xefede8], ['E', 11.3, 11.42, 0, 3, -0.3, -0.1, 0xefede8], ['E', 10.05, 13.35, -0.6, 0.12, -1, 0.2, 0xb9b5ab],
  ],
  street: [['mulberry', 'S', 7.1, 4.1, 0.9], ['mulberry', 'S', 12.1, 4.1, 1.15]],
  floors: [['E', [[10, 0], [13.4, 0], [13.4, -1], [10, -1]], 4.6, false, 0xb5b1a8]],
  boards: [
    ['S', 0.05, 18.15, 0, 2.7, 0.04, 'silver'], ['S', 5.6, 18.15, 2.85, 4.1, 0.04, 'blue'], ['S', 2.35, 5.35, 2.95, 4.15, 0.06, 'noventa', 0.05], ['S', 0.1, 2.2, 2.95, 4.15, 0.06, 'noventa2', 0.05],
    ['E', 0.05, 9.7, 0, 2.7, 0.04, 'candy'], ['E', 0.05, 9.7, 2.82, 3.55, 0.04, 'tags'], ['E', 14.1, 17.9, 0, 2.7, 0.04, 'yellowish'], ['E', 13.7, 18.9, 2.82, 3.55, 0.04, 'tags'], ['E', 10.4, 13, 3.15, 4.5, -0.02, 'gable'], ['E', 0.06, 0.95, 3.72, 4.25, 0.05, 'street'],
  ],
  pictures: {
    silver: [700, 150, silver], blue: [560, 56, band(5, true)], candy: [560, 156, candy], yellowish: [220, 156, yellowish], tags: [440, 34, band(12)],
    noventa: [240, 96, (g, w, h) => { ground(g, w, h, '#d5cfc3'), says(g, 'NOVENTA A.E.', w / 2, h * 0.27, w * 0.9, 'plain', 29, '#34343a'), says(g, 'ΡΕΘΥΜΝΟΥ 1 & ΒΑΣ. ΗΡΑΚΛΕΙΟΥ 14', w / 2, h * 0.58, w * 0.88, 'plain', 12, '#4c4c52'), (g.fillStyle = '#85827c'); for (let x = 0; x < 9; x++) g.fillRect(w * (0.12 + x * 0.085), h * 0.78, 13, 3); }],
    noventa2: [168, 96, (g, w, h) => { ground(g, w, h, '#d5cfc3'), says(g, 'NOVENTA', w / 2, h * 0.52, w * 0.86, 'slab', 33, '#34343a'); }],
    gable: [130, 68, (g, w, h) => { ground(g, w, h, '#4a5158'), (g.strokeStyle = '#efede8'), (g.lineWidth = 10), g.beginPath(), g.moveTo(6, h - 5), g.lineTo(w / 2, 9), g.lineTo(w - 6, h - 5), g.closePath(), g.stroke(); }],
    street: [88, 52, (g, w, h) => { ground(g, w, h, '#1f55a5'), says(g, 'ΡΕΘΥΜΝΟΥ', w / 2, h * 0.4, w * 0.9, 'plain', 16, '#fff'), says(g, 'RETHYMNOU', w / 2, h * 0.74, w * 0.8, 'plain', 11, '#dfe6f4'); }],
  },
};

/* The cream house of the thirties, with light blue fields */
const CREAM = 0xefe1c3, BLUE = 0x8fb9bd, PLINTH = 0x8e8d8b, SILL = 0xe9e5da, INK = 0x24262a;
const B0 = 5.9, UP = 3.4, TOP = B0 + 4 * UP;
/** Two, three or more wings of grey louvred shutters in a white frame, with a rail below when they reach the floor. */
const louvre = (wings, rail) => (g, w, h) => {
  ground(g, w, h, '#ebe7dd'), (g.fillStyle = '#33353a'), g.fillRect(w * 0.08, h * 0.03, w * 0.84, h * 0.97);
  for (let k = 0; k < wings; k++) { const b = (w * 0.82) / wings, x = w * 0.09 + k * b; (g.fillStyle = '#6a6c70'), g.fillRect(x + 1, h * 0.04, b - 2, h * 0.94), (g.fillStyle = '#3f4146'); for (let y = h * 0.08; y < h * 0.94; y += 4) if (Math.abs(y - h * 0.5) > 4) g.fillRect(x + 4, y, b - 8, 2); }
  if (rail) { (g.strokeStyle = '#1d1f22'), (g.lineWidth = 2); for (let x = 2; x < w; x += 6) g.beginPath(), g.moveTo(x, h * 0.7), g.lineTo(x, h), g.stroke(); g.fillStyle = '#1d1f22', g.fillRect(0, h * 0.69, w, 3), g.fillRect(0, h * 0.76, w, 2); for (let x = 12; x < w; x += 24) g.beginPath(), g.arc(x, h * 0.87, 7, 0, 7), g.stroke(); }
};
const upper = (g, w, h) => { ground(g, w, h, '#ebe7dd'), (g.fillStyle = '#3a4a52'), g.fillRect(w * 0.06, h * 0.05, w * 0.88, h * 0.9), (g.fillStyle = '#27323a'), g.fillRect(w * 0.06, h * 0.05, w * 0.88, h * 0.35), (g.fillStyle = '#7d8a90'), g.fillRect(w * 0.12, h * 0.45, w * 0.3, h * 0.45), (g.fillStyle = '#d9d7cf'); for (const x of [0.06, 0.34, 0.64, 0.91]) g.fillRect(w * x, h * 0.05, w * 0.03, h * 0.9); };
const cellar = (g, w, h) => { ground(g, w, h, '#8e8d8b'), (g.fillStyle = '#3e4042'), g.fillRect(w * 0.08, h * 0.12, w * 0.84, h * 0.76), (g.fillStyle = '#9a9b9a'); for (let x = 0.14; x < 0.9; x += 0.19) g.fillRect(w * x, h * 0.16, w * 0.12, h * 0.68); (g.fillStyle = '#26272a'); for (let x = 2; x < w; x += 9) g.fillRect(x, 0, 2, h); for (const y of [0, 0.14, 0.82, 0.96]) g.fillRect(0, h * y, w, 2.5); };
/** The iron door with its stars, under a grey arch cut at the corners. */
const irondoor = (g, w, h) => {
  ground(g, w, h, '#efe1c3'), (g.fillStyle = '#7f7f80'), g.beginPath(), g.moveTo(0, h), g.lineTo(0, h * 0.14), g.lineTo(w * 0.25, 0), g.lineTo(w * 0.75, 0), g.lineTo(w, h * 0.14), g.lineTo(w, h), g.fill();
  (g.fillStyle = '#6c6c6e'), g.fillRect(w * 0.14, h * 0.17, w * 0.72, h), (g.fillStyle = '#1f2123'), g.beginPath(), g.moveTo(w * 0.2, h), g.lineTo(w * 0.2, h * 0.26), g.lineTo(w * 0.34, h * 0.19), g.lineTo(w * 0.66, h * 0.19), g.lineTo(w * 0.8, h * 0.26), g.lineTo(w * 0.8, h), g.fill();
  (g.strokeStyle = '#7c7b78'), (g.lineWidth = 2); for (const x of [0.22, 0.51]) for (let k = 0; k < 4; k++) { const a = w * x, y = h * (0.36 + k * 0.155), b = w * 0.27, c = h * 0.15; g.strokeRect(a, y, b, c), g.beginPath(), g.moveTo(a, y + c / 2), g.lineTo(a + b / 2, y), g.lineTo(a + b, y + c / 2), g.lineTo(a + b / 2, y + c), g.closePath(), g.stroke(), g.strokeRect(a + b * 0.3, y + c * 0.3, b * 0.4, c * 0.4); }
  (g.fillStyle = '#7c7b78'), g.fillRect(w * 0.2, h * 0.34, w * 0.6, 3), g.fillRect(w * 0.49, h * 0.34, 3, h);
};
const tagged = (seed, back, n) => (g, w, h) => { ground(g, w, h, back), scrawl(g, w, h, seed, ['#2a2a2d', '#b3354f', '#8a7a70', '#4a8f8a', '#2a2a2d', '#c2a53a'], n, 1.9); };
const LEFT = [0.75, 2.15], BOW = [3.7, 9.1], RIGHT = [11.3, 12.7], WBOW = [7.9, 14.2];
const cream = {
  name: 'irakleiou-rethymnou cream', at: AT, seed: 3220, levels: 5, gf: B0, fh: UP, back: 0, first: 9, paint: CREAM, worn: 0.35,
  ring: [[7.8, -24.3, 0], [21.5, -22, 0], [18.7, -6.1, 1], [4.7, -9, 1]],
  frames: { S: { wall: 2 }, W: { wall: 3 }, SB: { wall: 2, from: [BOW[0], 0.8], to: [BOW[1], 0.8] }, SBl: { wall: 2, from: [BOW[0], 0], to: [BOW[0], 0.8] }, SBr: { wall: 2, from: [BOW[1], 0.8], to: [BOW[1], 0] }, WB: { wall: 3, from: [WBOW[0], 0.9], to: [WBOW[1], 0.9] }, WBl: { wall: 3, from: [WBOW[0], 0], to: [WBOW[0], 0.9] }, WBr: { wall: 3, from: [WBOW[1], 0.9], to: [WBOW[1], 0] } },
  storeys: { 2: [[14.3, 'blind']], 3: [[15.61, 'blind']] },
  plain: [['S', 0, null, 1.75, B0, 0, CREAM], ['W', 0, null, 1.6, B0, 0, CREAM], ['S', 0, null, -0.8, 1.75, 0.03, PLINTH, 0.6], ['W', 0, null, -0.8, 1.6, 0.03, PLINTH, 0.6], ...['SB', 'SBl', 'SBr', 'WB', 'WBl', 'WBr'].map((f) => [f, 0, null, 6.5, TOP, 0, CREAM])],
  panes: [],
  boxes: [
    // the pier at the corner, roughcast below
    ['S', -0.08, 0.6, 1.9, TOP, 0, 0.1, CREAM], ['W', 14.9, 15.69, 1.9, TOP, 0, 0.1, CREAM], ['S', -0.12, 0.62, -0.6, 1.9, 0, 0.14, 0x9b9a98], ['W', 14.86, 15.75, -0.6, 1.9, 0, 0.14, 0x9b9a98], ['S', 2.75, 3.1, 1.75, TOP, 0, 0.12, CREAM], ['S', 9.8, 10.2, 1.75, TOP, 0, 0.12, CREAM], ['S', 13.6, 14, 1.75, TOP, 0, 0.12, CREAM],
    ['W', 0, 0.35, 1.6, TOP, 0, 0.12, CREAM], ['W', 2.8, 3.3, 1.6, TOP, 0, 0.12, CREAM], ['W', 7.4, 7.8, 1.6, TOP, 0, 0.12, CREAM],
    // light blue over the windows and in the blind fields
    ['S', 0.7, 2.2, 5.1, 5.65, 0, 0.04, BLUE], ['S', 3.7, 9, 5.1, 5.65, 0, 0.04, BLUE], ['S', 11.2, 12.8, 5.1, 5.65, 0, 0.04, BLUE], ['W', 0.4, 2.75, 4.85, 5.6, 0, 0.04, BLUE], ['W', 3.7, 7.35, 5, 5.55, 0, 0.04, BLUE], ['W', 8.2, 9.6, 2.7, 5.1, 0, 0.03, BLUE], ['W', 10.05, 12.8, 4.25, 5.35, 0, 0.03, BLUE], ['W', 13.25, 14.65, 2.4, 5.35, 0, 0.03, BLUE],
    ['S', 3.8, 9, 3.2, 3.42, 0, 0.22, SILL], ['W', 3.65, 7.35, 3.1, 3.3, 0, 0.2, SILL], ['S', 0.65, 2.25, 2.55, 2.72, 0, 0.16, SILL], ['S', 11.2, 12.8, 2.55, 2.72, 0, 0.16, SILL],
    // the bows and the brackets that carry them
    ['S', BOW[0] - 0.12, BOW[1] + 0.12, 6.2, 6.5, 0, 0.95, SILL], ['W', WBOW[0] - 0.12, WBOW[1] + 0.12, 6.2, 6.5, 0, 1.05, SILL], ...[4, 6.3, 8.6].map((u) => ['S', u, u + 0.22, 5.85, 6.2, 0, 0.7, SILL]), ...[8.4, 10.9, 13.4].map((u) => ['W', u, u + 0.22, 5.85, 6.2, 0, 0.7, SILL]),
    ['S', BOW[0], BOW[1], TOP - 0.02, TOP + 0.5, 0, 0.92, SILL], ['W', WBOW[0], WBOW[1], TOP - 0.02, TOP + 0.5, 0, 1.02, SILL], ...each(2, (k) => [['SB', 0, 5.4, 12.55 + k * UP, 12.75 + k * UP, 0, 0.1, SILL]]),
    // the small balconies
    ...each(4, (k) => { const y = B0 + 0.25 + k * UP; return [['S', 0.5, 2.4, y - 0.4, y, 0, 0.85, SILL], ['S', 11.05, 12.95, y - 0.4, y, 0, 0.85, SILL], ['W', 4.3, 6.6, y - 0.4, y, 0, 0.85, SILL], ['W', 0.7, 2.5, y + 0.55, y + 0.68, 0, 0.2, SILL]]; }),
    // the porch: a canopy of concrete with three holes
    ['W', 0.35, 2.85, 4.55, 4.7, 0, 0.12, PLINTH], ['W', 0.3, 2.95, 4.6, 4.75, 1, 1.15, 0x7c7b7a], ...[0.35, 1.13, 1.91, 2.7].map((u) => ['W', u, u + 0.2, 4.45, 4.72, 0, 1.05, 0x7c7b7a]), ['W', 0.45, 2.8, -0.5, 0.18, 0, 0.35, 0xb5b0a4],
    ['S', 9.25, 9.95, 3.5, 4, 0, 0.4, 0xd9d8d2], ['W', 12.75, 13.25, 5.25, 5.35, 0.1, 0.75, INK],
  ],
  street: [['mulberry', 'S', 10.9, 4.2, 1.2]],
  rails: each(4, (k) => { const y = B0 + 0.25 + k * UP; return [['S', 0.55, 2.35, y, 0.85, 0.82, 'ornate', INK], ['S', 11.1, 12.9, y, 0.85, 0.82, 'ornate', INK], ['W', 4.35, 6.55, y, 0.85, 0.82, 'ornate', INK]]; }),
  sweeps: [{ path: [['W', 0], ['W'], ['S', null]], col: SILL, profile: [[0, 5.65], [0.2, 5.75], [0.26, 6.05], [0, 6.1]] }, { path: [['W', 0], ['W'], ['S', null]], col: SILL, profile: [[0, TOP - 0.15], [0.45, TOP], [0.5, TOP + 0.3], [0, TOP + 0.34]] }, { path: [['W', 0], ['W'], ['S', null]], col: SILL, profile: [[0, 15.75], [0.22, 15.85], [0.26, 16.1], [0, 16.14]] }],
  boards: [
    ['S', LEFT[0], LEFT[1], 2.72, 5.1, 0.05, 'door2'], ['S', RIGHT[0], RIGHT[1], 2.72, 5.1, 0.05, 'door2'], ['S', 3.95, 6.2, 3.42, 5.1, 0.05, 'pair'], ['S', 6.65, 8.9, 3.42, 5.1, 0.05, 'pair'], ['W', 3.8, 5.45, 3.3, 5, 0.05, 'pair'], ['W', 5.6, 7.25, 3.3, 5, 0.05, 'pair'],
    ...[[0.55 + 0.15, 1.9], [3.5, 5.2], [7.1, 8.8], [10.9, 12.7]].map(([a, z]) => ['S', a, z, 0.35, 1.85, 0.16, 'cellar']), ...[[4.5, 5.5], [6.2, 7.2], [8.3, 9.9], [12.75, 14.7]].map(([a, z]) => ['W', a, z, 0.3, 1.7, 0.16, 'cellar']),
    ['W', 0.5, 2.75, 0.18, 4.4, 0.07, 'irondoor'], ['W', 10.3, 12.2, 0, 2.9, 0.07, 'irondoor'],
    ['S', 2.3, 11, 1.95, 3.15, 0.035, 'tagsA'], ['S', 5.25, 7.05, 0.05, 1.7, 0.05, 'tagsB'], ['S', 2, 3.4, 0.05, 1.7, 0.05, 'tagsB'], ['W', 14.9, 15.7, 0.1, 1.85, 0.16, 'pier'], ['S', -0.1, 0.6, 0.1, 1.85, 0.16, 'pier2'], ['W', 14.95, 15.55, 3.95, 4.4, 0.12, 'street'],
    ...each(4, (k) => { const y = B0 + 0.27 + k * UP; return [['S', LEFT[0], LEFT[1], y, y + 2.4, 0.05, 'door3'], ['S', RIGHT[0], RIGHT[1], y, y + 2.4, 0.05, 'door3'], ['W', 4.7, 6.2, y, y + 2.4, 0.05, 'door3'], ['W', 0.85, 2.35, y + 0.68, y + 2.4, 0.05, 'upper'], ['SB', 0.4, 2.55, y + 0.85, y + 2.4, 0.04, 'upper'], ['SB', 2.85, 5, y + 0.85, y + 2.4, 0.04, 'upper'], ['WB', 0.9, 2.3, y + 0.85, y + 2.4, 0.04, 'upper'], ['WB', 3.6, 5, y + 0.85, y + 2.4, 0.04, 'upper']]; }),
  ],
  pictures: {
    door2: [110, 186, louvre(3, true)], pair: [150, 112, louvre(4)], door3: [84, 144, (g, w, h) => { upper(g, w, h), (g.fillStyle = '#8fb9bd'), g.fillRect(0, 0, w, h * 0.1); }], upper: [120, 90, upper], cellar: [130, 110, cellar], irondoor: [170, 300, irondoor], tagsA: [610, 84, tagged(77, '#ecdcbc', 17)], tagsB: [130, 120, tagged(41, '#7f7d7a', 6)], pier: [64, 140, tagged(19, '#9b9a98', 1)], pier2: [56, 140, tagged(63, '#9b9a98', 1)],
    street: [60, 45, (g, w, h) => { ground(g, w, h, '#e9e7df'), says(g, 'ΡΕΘΥΜΝΟΥ', w / 2, h * 0.5, w * 0.9, 'plain', 11, '#33343a'); }],
  },
};

/* The back of the Archaeological Museum: the whole other side of the avenue */
const LIME = 0xf4e0c6, PALE = 0xdcd8cd, BASE = 0xd6d1c8, IRON = 0x4a3532;
const EAVE = 9.2;
const OUTLINE = [[-37.1, 9, 2], [-37.4, 10.4, 1], [-10.7, 15.5, 2], [-10.5, 14.3, 1], [0.6, 16.4, 2], [0.3, 17.7, 1], [28.5, 23, 2], [28.2, 24.7, 1], [37.3, 26.4, 1], [38, 22.7, 1], [76.1, 29.9, 1], [71.3, 54.1, 2], [68.9, 53.5, 1], [56.3, 121.5, 2], [57.9, 121.8, 1], [53.7, 143.8, 2], [15.3, 136.5, 2], [18.3, 120.9, 2], [9.7, 119.3, 2], [9.4, 120.8, 2], [-19.2, 115.4, 2], [-19.3, 116.1, 2], [-30.1, 114.1, 2], [-29.9, 113.2, 2], [-56.1, 108.2, 2], [-56.4, 109.4, 2], [-67.7, 107.3, 2], [-65.3, 94.9, 2], [-64.6, 95, 2], [-58, 58.8, 2], [-50.2, 19.4, 2], [-50.7, 19.3, 2], [-48.3, 6.8, 1]];
// nothing may be further than 20 m from a corner of the ring, or the tests take it for adrift: the longest walls are cut in two or more
const RING = OUTLINE.flatMap(([x, z, sort], k) => { const [a, b] = OUTLINE[(k + 1) % OUTLINE.length], n = Math.ceil(Math.hypot(a - x, b - z) / 30); return Array.from({ length: n }, (_, q) => [x + ((a - x) * q) / n, z + ((b - z) * q) / n, sort]); });
const long = RING.map(([x, z], k) => { const [a, b] = RING[(k + 1) % RING.length]; return Math.hypot(a - x, b - z); });
const side = (k) => ({ 1: 'W', 3: 'P', 5: 'E' })[k] ?? `w${k}`;
/** Dark windows with a fine grille, pale posts between them. */
const grilles = (n) => (g, w, h) => { ground(g, w, h, '#dcd8cd'); const b = w / n; for (let k = 0; k < n; k++) { const x = b * (k + 0.13), a = b * 0.74; (g.fillStyle = '#34363a'), g.fillRect(x, h * 0.03, a, h * 0.91), (g.fillStyle = '#5a5c5e'); for (let q = 1; q < 6; q++) g.fillRect(x + (a * q) / 6, h * 0.03, 1, h * 0.91); for (let y = h * 0.1; y < h * 0.92; y += 9) g.fillRect(x, y, a, 1); (g.fillStyle = '#25272a'), g.fillRect(x + a / 2 - 1.5, h * 0.03, 3, h * 0.91); } (g.fillStyle = '#f0ece2'), g.fillRect(0, h * 0.95, w, h * 0.05); };
const vents = (g, w, h) => { ground(g, w, h, '#cdc8bf'); for (let k = 0; k < 5; k++) (g.fillStyle = '#3a3c3e'), g.fillRect(w * (0.02 + k * 0.2), 2, w * 0.155, h - 4), (g.fillStyle = '#75767a'), g.fillRect(w * (0.095 + k * 0.2), 2, 2, h - 4); };
const rows = long.flatMap((l, k) => (k === 1 || k === 3 || k === 5 || l < 10 ? [] : each(Math.floor(l / 12), (q) => { const c = (l * (q + 0.5)) / Math.floor(l / 12); return [[side(k), c - 4.5, c + 4.5, 4.7, 7.5, 0.05, 'five']]; })));
const STEPS = 14;
const museum = {
  name: 'irakleiou-rethymnou museum', at: AT, seed: 2828, levels: 2, gf: 4.3, fh: EAVE - 4.3, back: 0, first: 9, paint: LIME, worn: 0.1,
  ring: RING,
  frames: Object.fromEntries(RING.map((_, k) => [side(k), { wall: k }])),
  storeys: Object.fromEntries(long.map((l, k) => [k, [[l, 'blind']]])),
  plain: RING.flatMap((_, k) => [[side(k), 0, null, 2, 4.3, 0, LIME], [side(k), 0, null, -0.8, 2, 0.03, BASE]]),
  boxes: [
    ...['E', 'W', 'P'].map((f) => [f, 0, { E: long[5], W: long[1], P: long[3] }[f], 1.95, 2.12, 0, 0.12, PALE]),
    ...[['E', 0.3], ['E', 12.6], ['E', 27.2], ['W', 0.2], ['W', 11.2], ['W', 23.2], ['P', 0], ['P', 2], ['P', 8.5], ['P', 10.5]].map(([f, u]) => [f, u, u + 0.8, 2.1, EAVE + 0.4, 0, 0.14, PALE]),
    ['P', 0, 11.3, EAVE + 0.4, EAVE + 1, 0, 0.3, PALE], ['E', 0, long[5], EAVE + 0.5, EAVE + 0.95, 0, 0.3, PALE], ['W', 0, long[1], EAVE + 0.5, EAVE + 0.95, 0, 0.3, PALE],
    // it starts above the parapet that the game gives every roof; no slanting box exists, so the gable is a stair too fine to be seen from the road
    ...each(STEPS, (k) => { const a = (5.6 * k) / STEPS, y = EAVE + 1 + k * 0.15; return [['P', a, 11.3 - a, y, y + 0.15, -0.6, 0.08, LIME], ['P', a - 0.1, a + 0.75, y, y + 0.15, 0.08, 0.32, PALE], ['P', 10.55 - a, 11.4 - a, y, y + 0.15, 0.08, 0.32, PALE]]; }),
    // the public toilet, the cabinet and the red clothes bin at the kerb
    ['P', 0.9, 2.9, -0.5, 3.15, 8.1, 10.2, 0x6c7071], ['P', 0.9, 2.9, 3.15, 3.35, 8.05, 10.25, 0x55585a], ['P', -4.6, -3.6, -0.5, 3, 9.3, 10, 0x8d918c], ['P', 8, 8.9, -0.5, 2.3, 9.2, 10, 0xc22a2e],
  ],
  panes: [],
  rounds: [0.9, 2.9].flatMap((u) => [['P', u, 9.15, 1.05, -0.5, 3.15, 0x6c7071], ['P', u, 9.15, 1.1, 3.15, 3.35, 0x55585a]]),
  rails: [['P', 0, 11.3, -0.1, 0.95, 5.5, 'bars', IRON], ['E', 0, 28.7, -0.1, 0.95, 6.8, 'bars', IRON], ['W', 0, 27.1, -0.1, 0.95, 6.7, 'bars', IRON]],
  boards: [
    ['E', 13.9, 26.5, 4.7, 7.5, 0.05, 'seven'], ['E', 2, 11, 4.7, 7.5, 0.05, 'five'], ['W', 1.4, 10.4, 4.7, 7.5, 0.05, 'five'], ['W', 13, 22, 4.7, 7.5, 0.05, 'five'], ['P', 3.6, 7.7, 3.8, 8, 0.05, 'three'],
    ['E', 16, 24, 0.9, 1.6, 0.06, 'vents'], ['E', 2.5, 10.5, 0.9, 1.6, 0.06, 'vents'], ['W', 2, 10, 0.9, 1.6, 0.06, 'vents'], ['W', 13.5, 21.5, 0.9, 1.6, 0.06, 'vents'], ...rows,
    ['P', 0.9, 2.9, 0.3, 3.14, 10.23, 'toilet'], ['P', 8.03, 8.87, 0.45, 2.25, 10.03, 'bin'], ['P', -4.55, -3.65, 0.5, 2.9, 10.03, 'box'],
  ],
  pictures: {
    seven: [630, 140, grilles(7)], five: [450, 140, grilles(5)], three: [205, 210, grilles(3)], vents: [320, 28, vents],
    toilet: [220, 300, (g, w, h) => { ground(g, w, h, '#6c7071'), (g.fillStyle = '#dfe0cf'), g.fillRect(w * 0.18, h * 0.03, w * 0.64, h * 0.08), says(g, 'TOILETS', w / 2, h * 0.073, w * 0.5, 'plain', 18, '#2b2d2f'); g.save(), g.translate(0, h * 0.13), scrawl(g, w, h * 0.35, 23, ['#e9ebea'], 5, 2.2), g.translate(0, h * 0.33), scrawl(g, w, h * 0.22, 5, ['#6f2b78'], 6, 1.3), g.restore(); }],
    bin: [84, 170, (g, w, h) => { ground(g, w, h, '#c22a2e'), (g.fillStyle = '#7e1a1d'), g.fillRect(w * 0.12, h * 0.1, w * 0.76, h * 0.13); (g.strokeStyle = '#f0e6e2'), (g.lineWidth = 5); for (const [x, y] of [[0.3, 0.4], [0.7, 0.4], [0.3, 0.63], [0.7, 0.63], [0.5, 0.86]]) g.beginPath(), g.arc(w * x, h * y, 10, 0.4, 5.4), g.stroke(); }],
    box: [80, 186, (g, w, h) => { ground(g, w, h, '#8d918c'), (g.fillStyle = '#6c706c'), g.fillRect(w / 2 - 1, 0, 2, h), scrawl(g, w, h, 29, ['#3f9d7d', '#2c2e30'], 2, 1.8); }],
  },
  street: [
    ['clear', 'E', 2.6, 12.2, 2, 'tree'], ['clear', 'E', 11.1, 11.2, 2, 'tree'], ['clear', 'E', 24.1, 12.4, 2, 'tree'], ['clear', 'W', 11.1, 12.4, 2, 'tree'], 
    ...[[4.2, 1], [12.9, 1.05], [24.1, 0.9], [27.8, 1.15]].map(([u, s]) => ['mulberry', 'E', u, 11.2, s]), ['mulberry', 'P', 4.9, 10, 1.05], ['mulberry', 'P', 10.4, 10, 0.95], ...[[4.7, 1], [11, 1.05], [16.8, 1.1]].map(([u, s]) => ['mulberry', 'W', u, 11.2, s]),
    ['bush', 'E', 24.9, 11, 0.8], ['bush', 'E', 27, 11, 0.6], ['bush', 'P', 5.6, 10, 0.5],
  ],
};

/* The pale block of flats beside the cream house */
const BUFF = 0xe3d3bd, FLOOR = 5.6, FH2 = 3.35;
const blind = (g, w, h) => { ground(g, w, h, '#e6e1d6'), (g.fillStyle = '#54332b'), g.fillRect(w * 0.05, h * 0.05, w * 0.9, h * 0.88), (g.fillStyle = '#3a221d'); for (let y = h * 0.08; y < h * 0.92; y += 5) g.fillRect(w * 0.05, y, w * 0.9, 1.6); };
const gate = (g, w, h) => {
  ground(g, w, h, '#e4dfd2'), (g.fillStyle = '#4d4a42'), g.fillRect(w * 0.13, h * 0.08, w * 0.74, h * 0.92), (g.fillStyle = '#e9e2cb');
  for (let k = 0; k <= 10; k++) g.fillRect(w * (0.13 + 0.072 * k), h * 0.08, k % 5 ? 3 : 7, h * 0.92);
  for (const y of [0.08, 0.6, 0.97]) g.fillRect(w * 0.13, h * y, w * 0.74, 6);
  for (let k = 0; k < 10; k++) for (let q = 0; q < 6; q++) g.beginPath(), g.arc(w * (0.166 + 0.072 * k), h * (0.14 + 0.15 * q + 0.05 * (k % 2)), 4, 0, 7), g.fill();
};
const pale = {
  name: 'irakleiou-rethymnou pale', at: AT, seed: 3230, levels: 6, gf: FLOOR, fh: FH2, back: 0, first: 1, paint: BUFF, slab: [0.2, 0xe6dccb], flats: { rail: 'bars', iron: 0x33302e, cloth: false }, worn: 0.25,
  ring: [[21.5, -22, 2], [27.3, -20.9, 2], [27, -19.4, 0], [33.2, -18.2, 0], [30.5, -3.5, 1], [18.7, -6.1, 0]],
  frames: { N: { wall: 4 } },
  storeys: { 4: [[12.12, 'blind']] },
  plain: [['N', 0, null, 1.75, FLOOR, 0, BUFF], ['N', 0, null, -0.8, 1.75, 0.03, 0xd6d3cc, 0.5]],
  boxes: [
    ['N', 8.6, 8.85, -0.6, 3.75, 0, 0.16, 0xe4dfd2], ['N', 10.95, 11.2, -0.6, 3.75, 0, 0.16, 0xe4dfd2], ['N', 8.6, 11.2, 3.6, 3.8, 0, 0.3, 0xe4dfd2], ['N', 8.6, 11.2, -0.6, 0.22, 0, 0.7, 0xd9d7d0], ['N', 8.85, 10.95, 0.22, 0.42, 0, 0.4, 0xd9d7d0],
    ...each(5, (k) => [['N', 4.6, 7.4, FLOOR + k * FH2 - 0.05, FLOOR + k * FH2 + 0.15, 0, 1, 0xe6dccb]]), ['N', 0, 12.12, FLOOR + 5 * FH2 - 0.1, FLOOR + 5 * FH2 + 0.15, 0, 0.4, 0xe6dccb],
  ],
  panes: [],
  rails: each(5, (k) => [['N', 4.65, 7.35, FLOOR + 0.15 + k * FH2, 0.9, 0.96, 'bars', 0x33302e]]),
  boards: [
    ['N', 1.5, 3.7, 3, 4.9, 0.05, 'blind'], ['N', 4.9, 7.1, 3, 4.9, 0.05, 'blind'], ['N', 8.87, 10.93, 0.42, 3.58, 0.06, 'gate'],
    ...each(5, (k) => { const y = FLOOR + k * FH2; return [['N', 1.6, 3.5, y + 1, y + 2.6, 0.05, 'blind'], ['N', 5, 7, y + 0.16, y + 2.6, 0.05, 'blind'], ['N', 9.1, 10.8, y + 1, y + 2.6, 0.05, 'blind']]; }),
    ...[0.5, 2.1, 4.1, 5.7].map((u) => ['N', u, u + 1.1, 0.05, 1.65, 0.05, 'shutter']), ['N', 0.1, 8.3, 1.8, 2.75, 0.035, 'tags'],
  ],
  pictures: { blind: [120, 100, blind], gate: [220, 330, gate], shutter: [80, 116, (g, w, h) => { ground(g, w, h, '#d5cfbc'), (g.fillStyle = '#a9a28e'); for (const x of [0.08, 0.54]) for (let y = 8; y < h - 6; y += 6) g.fillRect(w * x, y, w * 0.38, 2); }], tags: [560, 65, (g, w, h) => { ground(g, w, h, '#e3d3bd'), scrawl(g, w, h, 53, ['#26262a', '#4a9a5c', '#b5344c', '#26262a'], 9, 1.4); }] },
  street: [['mulberry', 'N', 7.6, 4.2, 1.15], ['bollard', 'N', 9.8, 4.5]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_20': { 22584: office, 3220: cream, 2828: museum, 3230: pale } };
