// Ιωάννου Δροσοπούλου with Ιθάκης. Mapillary 392238649716658, 698056884852664, 385428543296420, 496699865491726, 673185080435593, 714329623047267 (April 2022) and 527687625511430, 5274807005919612, 475625577721040, 761323268522706, 517933023432065 (July 2022).
// The places the photographs give for themselves are up to ten metres out: which house is which was settled by the order of the houses along the street, and widths are fitted to the walls of the map.
import { BIG, OFFICE, SMALL, ground, plate, says } from './draw.js';

const AT = [-61, -2479];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const scrawl = (g, x, y, w, h, col, seed, n = 6, thick = 4) => {
  const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = thick), (g.lineCap = 'round');
  for (let k = 0; k < n; k++) { const a = x + (w * k) / n, b = w / n; g.beginPath(), g.moveTo(a + b * r(), y + h * r()), g.bezierCurveTo(a + b * 1.4 * r(), y + h * r(), a + b * 1.4 * r(), y + h * r(), a + b * r(), y + h * r()), g.lineTo(a + b * r(), y + h * r()), g.stroke(); }
};
const smudge = (g, w, h, seed, n = 14) => { const r = dice(seed); for (let k = 0; k < n; k++) (g.fillStyle = `rgba(60,45,35,${0.03 + 0.05 * r()})`), g.fillRect(w * r(), h * r(), w * 0.3 * r(), h * 0.5 * r()); };
/** Fat letters of a wall painter, unreadable on purpose. */
const blobs = (g, x, y, w, h, n, fill, edge, seed) => {
  const r = dice(seed), b = w / n; (g.lineJoin = 'round');
  for (let k = 0; k < n; k++) {
    const X = (t) => x + b * (k + t), Y = (t) => y + h * t, lean = 0.55 * (r() - 0.5);
    g.beginPath(), g.moveTo(X(-0.04), Y(0.1 + 0.12 * r())), g.lineTo(X(0.55 + lean), Y(0.02 + 0.1 * r())), g.lineTo(X(1.02), Y(0.2 + 0.1 * r())), g.lineTo(X(0.8 + lean), Y(0.5)), g.lineTo(X(1.08), Y(0.85 + 0.1 * r())), g.lineTo(X(0.5), Y(0.9)), g.lineTo(X(0.05 + lean), Y(0.98)), g.lineTo(X(0.16), Y(0.55)), g.closePath();
    (g.fillStyle = fill[k % fill.length]), g.fill(), (g.strokeStyle = edge), (g.lineWidth = 6), g.stroke();
    (g.lineWidth = 4), g.beginPath(), g.moveTo(X(0.42), Y(0.28)), g.lineTo(X(0.62 + lean), Y(0.36)), g.moveTo(X(0.4 - lean), Y(0.62)), g.lineTo(X(0.66), Y(0.7)), g.stroke();
  }
};
const slats = (g, x, y, w, h, col, dark, step = 7) => { (g.fillStyle = col), g.fillRect(x, y, w, h), (g.fillStyle = dark); for (let k = y + 3; k < y + h; k += step) g.fillRect(x, k, w, 2); };

const stones = (rows, base, extra) => (g, w, h) => {
  ground(g, w, h, base); smudge(g, w, h, 5); const a = h / rows; (g.fillStyle = '#8d6248');
  for (let k = 0; k < rows; k++) { g.fillRect(0, k * a, w, 2.5); for (const x of k % 2 ? [0.02, 0.52] : [0.27, 0.77]) g.fillRect(w * x, k * a, 2.5, a); }
  if (extra) extra(g, w, h);
};
const ring = (g, w, h) => { (g.strokeStyle = '#6a45a0'), (g.lineWidth = 12), g.beginPath(), g.ellipse(w * 0.5, h * 0.5, w * 0.36, h * 0.42, 0, 0, 7), g.stroke(), g.beginPath(), g.moveTo(w * 0.42, h * 0.12), g.lineTo(w * 0.44, h * 0.5), g.quadraticCurveTo(w * 0.6, h * 0.7, w * 0.66, h * 0.3), g.stroke(); };
const louvre = (frame) => (g, w, h) => { ground(g, w, h, frame); slats(g, w * 0.13, h * 0.07, w * 0.74, h * 0.93, '#6d3f2c', '#4a281c', 6), (g.fillStyle = '#54301f'), g.fillRect(w * 0.48, h * 0.07, 4, h); };
const cellar = (g, w, h) => { ground(g, w, h, '#c9c0b2'), (g.fillStyle = '#1b1a1a'), g.fillRect(w * 0.14, h * 0.12, w * 0.72, h * 0.8), (g.fillStyle = '#4b443e'); for (let k = 0; k < 8; k++) g.fillRect(w * (0.16 + 0.095 * k), h * 0.08, 4, h * 0.86); for (const y of [0.2, 0.5, 0.8]) g.fillRect(w * 0.1, h * y, w * 0.8, 4); };

const SALMON = 0xd9b08c, PLASTER = 0xd6b092, IRON = 0x2c2a29;
const balcony = (f, u0, u1, y, o, slab) => ({ box: [[f, u0, u1, y - 0.2, y, 0, o, slab], [f, u0 + 0.3, u1 - 0.3, y - 0.5, y - 0.2, 0, o * 0.6, slab]], rail: [f, u0 + 0.05, u1 - 0.05, y, 0.95, o - 0.05, 'bars', IRON] });
const eastAxes = [1.4, 3.5, 5.6, 7.7, 9.9];
const southBalconies = [balcony('S', 1.7, 7.3, 2.0, 0.9, PLASTER), balcony('S', 10, 12.2, 5.25, 1, PLASTER), balcony('S', 10, 12.2, 9.25, 1, PLASTER)];
const eastBalconies = [1.4, 5.6, 9.9].flatMap((u) => [balcony('E', u - 0.95, u + 0.95, 2.0, 0.55, PLASTER), balcony('E', u - 0.95, u + 0.95, 5.25, 0.95, PLASTER), balcony('E', u - 0.95, u + 0.95, 9.25, 0.95, PLASTER)]);
const salmon = {
  name: 'drosopoulou-ithakis salmon', at: AT, seed: 21234, levels: 3, gf: 5, fh: 4, back: 0, first: 9, paint: SALMON, slab: [0.2, PLASTER], worn: 0.3,
  ring: [[-17.2, -19.2, 2], [-16.4, -24, 0], [-0.8, -21.3, 1], [-3.6, -5.6, 1], [-19.1, -8.3, 0]],
  frames: { E: { wall: 2 }, S: { wall: 3 }, bl: { wall: 3, from: [1.7, 0], to: [2.6, 1.1] }, bm: { wall: 3, from: [2.6, 1.1], to: [5.8, 1.1] }, br: { wall: 3, from: [5.8, 1.1], to: [6.7, 0] } },
  storeys: { 2: [[15.95, 'blind']], 3: [[15.74, 'blind']] },
  plain: [['E', 0, 12, -0.8, 5, 0, SALMON], ['E', 12, null, -0.8, 13, 0.02, 0xc9c9c2], ['S', 0, null, -0.8, 5, 0, SALMON], ...['bl', 'bm', 'br'].map((f) => [f, 0, null, 5.7, 13, 0, 0xdfb795])],
  boxes: [
    ['S', 0, 15.8, 1.68, 1.86, 0, 0.12, PLASTER], ['E', 0, 12, 1.68, 1.86, 0, 0.12, PLASTER], ['S', 0, 15.8, 4.98, 5.2, 0, 0.16, PLASTER], ['E', 0, 12, 4.98, 5.2, 0, 0.16, PLASTER],
    ['S', 0, 17.2, 12.95, 13.2, 0, 1.45, 0xc79a80], ['E', 0, 12, 12.96, 13.19, 0, 1.45, 0xc79a80], ['S', 0.9, 7.5, 12.94, 13.21, 1.45, 2.4, 0xc79a80],
    ['S', 2.4, 6, 5.4, 5.7, 0, 0.75, PLASTER], ['S', 2.9, 5.5, 5.2, 5.4, 0, 0.45, PLASTER],
    ['E', 11.9, 12.1, -0.8, 12.95, 0, 0.14, 0xb9b8b0], ['E', 12.1, 15.9, 8.6, 8.9, 0.02, 0.4, 0xd6d6d0], ['E', 12.2, 14.2, -0.8, 0.2, 0.02, 0.7, 0xb5b4ae],
    ...[...southBalconies, ...eastBalconies].flatMap((b) => b.box),
  ],
  floors: [['S', [[2.6, 1.1], [5.8, 1.1], [6.7, 0], [1.7, 0]], 5.7, false, 0xc79a80]],
  rails: [...southBalconies, ...eastBalconies].map((b) => b.rail),
  boards: [
    ...[0, 1, 2, 3, 4, 5].map((k) => ['S', 2.62 * k + 0.02, 2.62 * k + 2.62, 0, 1.68, 0.03, k === 4 ? 'ds-low-ring' : 'ds-low']), ...[0, 1, 2, 3, 4, 5].map((k) => ['S', 2.62 * k + 0.02, 2.62 * k + 2.62, 1.86, 4.98, 0.03, k > 2 ? 'ds-high-tag' : 'ds-high']),
    ...[0, 1, 2, 3, 4].map((k) => ['E', 2.38 * k + 0.02, 2.38 * k + 2.38, 0, 1.68, 0.03, 'ds-low']), ...[0, 1, 2, 3, 4].map((k) => ['E', 2.38 * k + 0.02, 2.38 * k + 2.38, 1.86, 4.98, 0.03, k % 2 ? 'ds-high-tag' : 'ds-high']),
    ...[2.2, 3.9, 5.6, 10.2].map((u) => ['S', u, u + 1.5, 0.12, 1.6, 0.07, 'ds-cellar']), ...eastAxes.map((u) => ['E', u - 0.65, u + 0.65, 0.12, 1.45, 0.07, 'ds-cellar']),
    ...[2.4, 4, 5.6, 10.45].map((u) => ['S', u, u + 1.25, 2.05, 4.6, 0.07, 'ds-louvre']), ...eastAxes.map((u) => ['E', u - 0.55, u + 0.55, 2.05, 4.55, 0.07, 'ds-louvre']),
    ...[5.3, 9.3].flatMap((y) => [['S', 10.45, 11.75, y, y + 2.6, 0.05, 'ds-louvre-pale'], ['bm', 1, 2.2, y + 1, y + 2.9, 0.04, 'ds-louvre-pale'], ['br', 0.25, 1.2, y + 1, y + 2.9, 0.04, 'ds-louvre-pale'], ['bl', 0.25, 1.2, y + 1, y + 2.9, 0.04, 'ds-louvre-pale'], ...eastAxes.map((u) => ['E', u - 0.55, u + 0.55, y, y + 2.5, 0.05, 'ds-louvre-pale'])]),
    ['bm', 1.05, 2.15, 8.3, 9.9, 0.04, 'ds-relief'], ['E', 12.5, 13.7, 0.2, 2.8, 0.06, 'ds-white-door'], ['E', 14.5, 15.5, 1.4, 3.6, 0.06, 'ds-grid'], ['E', 12.6, 13.6, 5.2, 7.4, 0.06, 'ds-grid'], ['E', 14.5, 15.5, 5.2, 7.4, 0.06, 'ds-grid'],
  ],
  pictures: {
    'ds-low': [200, 130, stones(3, '#cfa583')], 'ds-low-ring': [240, 154, stones(3, '#d6ae8a', ring)],
    'ds-high': [200, 240, stones(6, '#dab48f')], 'ds-high-tag': [200, 240, stones(6, '#dab48f', (g, w, h) => scrawl(g, 8, h * 0.78, w - 16, h * 0.16, '#6b4660', 91, 6, 3))],
    'ds-louvre': [90, 180, louvre('#c98f70')], 'ds-louvre-pale': [90, 180, louvre('#ece6d8')], 'ds-cellar': [120, 118, cellar],
    'ds-relief': [80, 116, (g, w, h) => { ground(g, w, h, '#c99677'), (g.strokeStyle = '#8f654e'), (g.lineWidth = 3); for (let k = 1; k < 5; k++) g.strokeRect(k * 8, k * 11, w - k * 16, h - k * 22); g.beginPath(), g.moveTo(w / 2, 0), g.lineTo(w / 2, h), g.moveTo(0, h / 2), g.lineTo(w, h / 2), g.stroke(); }],
    'ds-white-door': [100, 210, (g, w, h) => { ground(g, w, h, '#aeb0ae'), (g.fillStyle = '#17181a'), g.fillRect(w * 0.12, h * 0.06, w * 0.76, h * 0.94), (g.fillStyle = '#33363a'), g.fillRect(w * 0.48, h * 0.06, 4, h); }],
    'ds-grid': [90, 190, (g, w, h) => { ground(g, w, h, '#17191b'), (g.strokeStyle = '#4a4d50'), (g.lineWidth = 2), g.beginPath(); for (let k = -h; k < w; k += 16) g.moveTo(k, 0), g.lineTo(k + h, h), g.moveTo(k + h, 0), g.lineTo(k, h); g.stroke(); }],
  },
  // Evergreen privets in the photographs; a mulberry would stand bare here in winter.
  street: [['orange', 'S', 2.6, 1.4, 1.3], ['orange', 'E', 2.4, 1.4, 1.16], ['orange', 'E', 6.3, 1.4, 0.8], ['orange', 'E', 11.4, 1.4, 1.1], ['orange', 'E', 15.6, 1.4, 1.3], ['bollard', 'E', 0.9, 1.6], ['bollard', 'E', 4, 1.6], ['bollard', 'S', 13.6, 1.6], ['bollard', 'S', 15.2, 1.6]],
};

const roller = (col, dark, extra) => (g, w, h) => { slats(g, 0, 0, w, h, col, dark, 8); if (extra) extra(g, w, h); };
const lattice = (g, w, h, step, col) => { (g.strokeStyle = col), (g.lineWidth = 1.6), g.beginPath(); for (let k = -h; k < w; k += step) g.moveTo(k, 0), g.lineTo(k + h, h), g.moveTo(k + h, 0), g.lineTo(k, h); g.stroke(); };
const caged = (g, w, h) => { ground(g, w, h, '#3c332e'); for (const [x, a] of [[0.03, 0.29], [0.35, 0.3], [0.68, 0.29]]) (g.fillStyle = '#5b3f36'), g.fillRect(w * x, h * 0.05, w * a, h * 0.9), (g.fillStyle = '#2f5a4a'), g.fillRect(w * x + 4, h * 0.08, w * a - 8, h * 0.22); scrawl(g, w * 0.36, h * 0.12, w * 0.58, h * 0.2, '#d8d6cf', 23, 6, 3), lattice(g, w, h, 15, '#a9a49b'), (g.strokeStyle = '#d8d4ca'), (g.lineWidth = 7), g.strokeRect(3, 3, w - 6, h - 6); };
const BROWN = 0xa8998a, NAVY = '#262a5c';
const thread = {
  name: 'drosopoulou-ithakis haberdasher', at: AT, seed: 26769, levels: 5, gf: 4.4, fh: 3.1, back: 1, first: 1, paint: BROWN, slab: [0.22, 0xb59d8a], worn: 0.45,
  ring: [[13.5, 7, 2], [10.2, 25.2, 0], [-0.5, 23.4, 1], [3, 5.1, 1]],
  frames: { W: { wall: 2 }, N: { wall: 3 } }, flats: { rail: 'bars', iron: 0x8d9a90, cloth: false },
  storeys: { 2: [[1, 'blind'], [4.6, 'flats'], [8.2, 'blind'], [12, 'flats'], [14.4, 'blind'], [18.3, 'flats'], [18.63, 'blind']], 3: [[3.4, 'blind'], [10.1, 'flats'], [10.67, 'blind']] },
  plain: [['W', 0, null, -0.8, 4.4, 0, 0xa39080, 0.6], ['N', 0, null, -0.8, 4.4, 0, 0xac9279, 0.5]],
  panes: [['W', 12.4, 14.8, 0.1, 2.8, 0.05, BIG, SMALL], ['W', 15.4, 18, 0.1, 2.8, 0.05, BIG, SMALL]],
  boxes: [['W', 5.1, 6.6, 2.05, 2.15, 0, 0.12, 0xc8bcae], ['W', 4.6, 5.3, 3.1, 3.65, 0, 0.35, 0xd6d6d0], ['W', 6.8, 7.6, 2, 2.6, 0, 0.35, 0xd6d6d0], ['W', 7.75, 8.1, -0.8, 4.1, 0, 0.12, 0x7d7a74], ['W', 10.1, 10.45, -0.8, 4.1, 0, 0.12, 0x7d7a74], ['W', 7.7, 10.5, 3.75, 4.1, 0, 0.18, 0x7d7a74]],
  cloths: [['W', 0.5, 4.5, 3.95, 1.1, 0.35, 0x2b3f8a], ['N', 7.8, 10.5, 3.95, 0.9, 0.3, 0x27305f]],
  boards: [
    ['W', 0.6, 4, 0, 2.7, 0.06, 'dt-colour'], ['W', 0.5, 4.4, 2.75, 3.45, 0.1, 'dt-psilika', 0.06], ['W', 4.1, 7.6, 0.2, 1.8, 0.05, 'dt-tags'], ['W', 5.2, 6.5, 2.15, 3.8, 0.05, 'dt-blind'], ['W', 8.1, 10.1, 0, 3.75, 0.05, 'dt-door'], ['W', 12.3, 18.1, 2.85, 3.5, 0.08, 'dt-red', 0.1],
    ['N', 0.15, 1.75, 0.3, 3.5, 0.05, 'dt-wall'], ['N', 1.9, 5, 0.1, 2.9, 0.06, 'dt-caged'], ['N', 5.35, 7.2, 0.1, 2.7, 0.06, 'dt-caged'], ['N', 5.4, 7.1, 2.75, 3.5, 0.08, 'dt-paper'], ['N', 7.7, 10.2, 0, 2.7, 0.06, 'dt-white'], ['N', 7.7, 10.3, 2.75, 3.4, 0.1, 'dt-psilika-n', 0.06],
  ],
  pictures: {
    'dt-colour': [380, 300, roller('#2a6f86', '#1e5266', (g, w, h) => blobs(g, 8, h * 0.14, w - 16, h * 0.78, 4, ['#3fae8c', '#d9b62f', '#45b59a', '#2e93a0'], '#16222b', 7))],
    'dt-white': [240, 260, roller('#8b8078', '#6b615a', (g, w, h) => blobs(g, 8, h * 0.25, w - 16, h * 0.6, 4, ['#e4e2dc'], '#24211f', 12))],
    'dt-psilika': plate(400, 72, NAVY, [['ΨΙΛΙΚΑ', 0.54, 'plain', 40, '#e9e8f2']]),
    'dt-psilika-n': [270, 68, (g, w, h) => { ground(g, w, h, NAVY), (g.fillStyle = '#b9bd62'), g.fillRect(4, 4, w * 0.6, h - 8), says(g, 'ΨΙΛΙΚΑ', w * 0.31, h * 0.54, w * 0.54, 'plain', 32, '#2b2f5e'); for (const y of [0.3, 0.6]) scrawl(g, w * 0.68, h * y, w * 0.26, 8, '#d7d8ea', 40, 6, 2); }],
    'dt-tags': [280, 128, (g, w, h) => { ground(g, w, h, '#a38773'), smudge(g, w, h, 3), blobs(g, 6, h * 0.1, w * 0.5, h * 0.75, 3, ['#4fae9c', '#5fb58c'], '#2b4a50', 31), scrawl(g, w * 0.55, h * 0.2, w * 0.42, h * 0.5, '#a33c33', 8, 6, 4); }],
    'dt-blind': [104, 132, (g, w, h) => slats(g, 0, 0, w, h, '#877567', '#6b5a4d', 7)],
    'dt-door': [180, 330, (g, w, h) => { ground(g, w, h, '#6e6b66'), (g.fillStyle = '#1c1b1b'), g.fillRect(w * 0.14, h * 0.2, w * 0.72, h * 0.8), (g.fillStyle = '#34302d'), g.fillRect(w * 0.18, h * 0.06, w * 0.64, h * 0.11), (g.fillStyle = '#4d4842'); for (const x of [0.2, 0.32, 0.44, 0.56, 0.68, 0.78]) g.fillRect(w * x, h * 0.24, 3, h * 0.6); g.fillRect(w * 0.49, h * 0.2, 5, h * 0.8); }],
    'dt-red': [420, 48, (g, w, h) => { ground(g, w, h, '#c9c4ba'), (g.fillStyle = '#a5302b'), g.fillRect(6, 6, w * 0.44, h - 12), scrawl(g, 16, 14, w * 0.38, 20, '#eee6de', 71, 12, 3), scrawl(g, w * 0.52, 14, w * 0.42, 20, '#8a3a34', 72, 12, 3); }],
    'dt-wall': [130, 260, (g, w, h) => { ground(g, w, h, '#9b836d'), smudge(g, w, h, 9), scrawl(g, 8, h * 0.06, w - 16, h * 0.3, '#b32c35', 15, 6, 5), scrawl(g, 14, h * 0.5, w * 0.5, h * 0.4, '#6b5246', 16, 3, 3); }],
    'dt-caged': [300, 270, caged],
    'dt-paper': [170, 75, (g, w, h) => { ground(g, w, h, '#ded9cf'); for (const y of [0.15, 0.4, 0.65]) scrawl(g, 10, h * y, w - 20, 10, '#a83a3a', 50 + y * 20, 12, 2.5); }],
  },
  street: [['orange', 'N', 3.4, 1.4, 1.15], ['orange', 'N', 8.2, 1.4, 0.85], ['cabinet', 'N', 7, 1.5], ['bollard', 'N', 10, 1.6], ['bollard', 'W', 0.8, 1.6], ['bollard', 'W', 2.4, 1.6]],
};

const OCHRE = 0xb3946f, PEACH = 0xd9b9a6;
const sill = (g, w, h) => { ground(g, w, h, '#c9b49c'), slats(g, w * 0.1, h * 0.05, w * 0.8, h * 0.68, '#7b4a33', '#59331f', 7), (g.fillStyle = '#74513c'), g.fillRect(w * 0.06, h * 0.76, w * 0.88, h * 0.22); g.save(), g.beginPath(), g.rect(w * 0.06, h * 0.76, w * 0.88, h * 0.22), g.clip(), lattice(g, w, h, 12, '#dfd3c2'), g.restore(); };
const plaster = (g, w, h, seed) => { ground(g, w, h, '#a08463'), smudge(g, w, h, seed, 20); };
const peach = {
  name: 'drosopoulou-ithakis peach', at: AT, seed: 23249, levels: 5, gf: 4.6, fh: 3.1, back: 0, first: 1, paint: PEACH, slab: [0.22, 0xcbb09c], worn: 0.3,
  ring: [[-22.1, 21.2, 2], [-21.5, 17.9, 2], [-23.7, 17.5, 2], [-22.8, 12.6, 2], [-21.9, 12.8, 2], [-21.4, 10.2, 2], [-23.6, 9.7, 0], [-21.7, -0.1, 1], [-5.6, 2.9, 1], [-9.6, 23.6, 0]],
  frames: { N: { wall: 7 }, E: { wall: 8 } }, flats: { rail: 'bars', iron: 0x6c6a66, cloth: 0xc9bfa9 },
  storeys: { 7: [[0.8, 'blind'], [8, 'flats'], [15.6, 'flats'], [16.38, 'blind']], 8: [[0.5, 'blind'], [7.5, 'flats'], [14.8, 'flats'], [21.08, 'blind']] },
  plain: [['N', 0, null, -0.8, 4.6, 0, OCHRE, 0.5], ['E', 0, null, -0.8, 4.6, 0, OCHRE, 0.5]],
  panes: [0, 1, 2, 3].map((k) => ['E', 16.4, 17.7, 5.4 + 3.1 * k, 7.1 + 3.1 * k, 0.04, BIG, OFFICE]),
  boxes: [['E', 20.75, 20.87, 0, 17, 0, 0.12, 0xb9a292], ['N', 0, 16.38, 1.3, 1.36, 0, 0.05, 0x9a785b]],
  boards: [
    ...[1.3, 7, 12.2].map((u) => ['N', u, u + 1.5, 1.75, 4.1, 0.06, 'dp-sill']), ...[3, 9, 14.6, 18.6].map((u) => ['E', u, u + 1.5, 1.75, 4.1, 0.06, 'dp-sill']),
    ['N', 2.95, 6.85, 1, 2.6, 0.05, 'dp-purple'], ['N', 8.65, 12.1, 1, 2.1, 0.05, 'dp-scarlet'], ['N', 0.1, 1.25, 0.9, 2.9, 0.05, 'dp-tags'], ['N', 1.6, 2.8, 0.1, 1.15, 0.06, 'dp-green'], ['N', 4.6, 6, 0.1, 0.95, 0.06, 'dp-brown'], ['N', 9.3, 10.6, 0.1, 0.95, 0.06, 'dp-brown'], ['E', 19.6, 20.7, 0.4, 1.7, 0.05, 'dp-tags'],
  ],
  pictures: {
    'dp-sill': [130, 204, sill],
    'dp-purple': [410, 168, (g, w, h) => { plaster(g, w, h, 6), blobs(g, 10, h * 0.08, w - 20, h * 0.84, 4, ['#5a3f8f', '#7a4a9a', '#4b4797'], '#e3dbe6', 44), scrawl(g, 20, h * 0.3, w - 40, h * 0.4, '#b0343c', 45, 4, 6); }],
    'dp-scarlet': [310, 100, (g, w, h) => { plaster(g, w, h, 8), scrawl(g, 8, h * 0.12, w - 16, h * 0.74, '#b92a2c', 61, 7, 7); }],
    'dp-tags': [110, 180, (g, w, h) => { plaster(g, w, h, 11), scrawl(g, 6, h * 0.1, w - 12, h * 0.3, '#3a2f38', 81, 5, 3), scrawl(g, 6, h * 0.55, w - 12, h * 0.3, '#7a2f38', 83, 5, 3); }],
    'dp-green': [110, 98, (g, w, h) => { slats(g, 0, 0, w, h, '#23493c', '#17332a', 8), scrawl(g, 8, 12, w - 16, h - 26, '#8fd6b4', 21, 6, 4); }],
    'dp-brown': [110, 70, (g, w, h) => { slats(g, 0, 0, w, h, '#4c2e27', '#341d18', 8), scrawl(g, 8, 10, w - 16, h - 20, '#b59a4a', 22, 5, 3); }],
  },
  street: [['orange', 'N', 9.4, 1.4, 1.45], ...[1, 3, 5, 7].map((u) => ['bollard', 'N', u, 1.6]), ['bollard', 'E', 20, 1.6]],
};

const bars = (back, col, blinds) => (g, w, h) => {
  ground(g, w, h, back); if (blinds) for (let k = 0; k < 9; k++) (g.fillStyle = blinds), g.fillRect((w * k) / 9 + 2, h * 0.04, w / 9 - 5, h * 0.92);
  (g.fillStyle = col), g.fillRect(0, h * 0.2, w, 6), g.fillRect(0, h * 0.94, w, 6); for (let k = 0; k <= 18; k++) g.fillRect((w * k) / 18 - 3, h * 0.2, blinds ? 4 : 9, h * 0.8);
};
/** The telephone number under the name is only strokes here. */
const agency = (name) => (g, w, h) => { ground(g, w, h, '#a81f2d'), says(g, name, w / 2, h * 0.33, w * 0.92, 'plain', h * 0.42, '#f3ece8', 800), scrawl(g, w * 0.08, h * 0.65, w * 0.84, h * 0.18, '#ecdcd8', 33, 12, 4); };
const yellow = (word) => (g, w, h) => { ground(g, w, h, '#e6c51d'), (g.fillStyle = '#b6301f'), [...word].forEach((c, k) => says(g, c, w * 0.24, h * (0.06 + 0.098 * k), w * 0.3, 'plain', h * 0.075, '#b6301f')); scrawl(g, w * 0.45, h * 0.1, w * 0.48, h * 0.7, '#8f5a22', 27, 5, 2.5); };
const CREAM = 0xd8c9b4;
const agent = {
  name: 'drosopoulou-ithakis agent', at: AT, seed: 24831, levels: 6, gf: 4.4, fh: 3.05, back: 1, first: 1, paint: 0xd9cbb6, slab: [0.28, 0xe2ddd2], worn: 0.2,
  ring: [[22.9, -24.1, 2], [22.1, -19, 2], [18.3, -18.6, 2], [18.3, -16.1, 2], [23, -15.6, 0], [20.5, -1.6, 1], [7.6, -4.3, 1], [8.4, -7.3, 1], [5.8, -7.8, 1], [9.2, -26.7, 0]],
  frames: { S: { wall: 5 }, C: { wall: 6 }, K: { wall: 7 }, W: { wall: 8 } }, flats: { rail: 'glass', iron: 0xb4bcc4, cloth: false },
  storeys: { 5: [[1.8, 'blind'], [7.4, 'flats'], [13.18, 'flats']], 6: [[3.1, 'blind']], 7: [[2.65, 'blind']], 8: [[0.4, 'blind'], [6.6, 'flats', { rail: 'bars', iron: 0x6e6862 }], [12.8, 'flats', { rail: 'bars', iron: 0x6e6862 }], [18.8, 'flats', { rail: 'bars', iron: 0x6e6862 }], [19.2, 'blind']] },
  plain: [['S', 0, null, -0.8, 4.4, 0, 0x4d463f], ['C', 0, null, -0.8, 4.4, 0, CREAM], ['K', 0, null, -0.8, 4.4, 0, 0x5a524a], ['W', 0, 2.6, -0.8, 4.4, 0, 0xb9b5ab, 0.5], ['W', 2.6, null, -0.8, 4.4, 0, 0x37322e]],
  panes: [['W', 3.4, 6.4, 0.1, 2.9, 0.05, BIG, SMALL], ['W', 7.3, 10.2, 0.1, 2.9, 0.05, BIG, OFFICE], ['W', 11.1, 14, 0.1, 2.9, 0.05, BIG, SMALL], ['K', 0.8, 2.4, 0, 2.9, 0.05, BIG, OFFICE]],
  boxes: [
    ...[2.6, 6.6, 10.4, 14.2, 18.5].map((u) => ['W', u, u + 0.68, -0.8, 4.1, 0, 0.3, 0xc9b9a3]), ['W', 2.6, 19.2, 4.05, 4.4, 0, 0.4, 0xcfc1ac],
    ...[0, 4.1, 8.3, 12.55].map((u) => ['S', u, u + 0.6, -0.8, 4.1, 0, 0.2, CREAM]), ['S', 0, 13.18, 4.05, 4.4, 0, 0.3, CREAM],
  ],
  cloths: [['S', 0.7, 4, 4, 1.1, 0.5, 0xc9bda6], ['S', 4.8, 8.2, 4, 1.3, 0.7, 0x2f7f86]],
  boards: [
    ['C', 0.75, 3.05, 2.55, 3.5, 0.1, 'da-mesitiko', 0.12], ['C', 0.75, 3.05, 0, 2.5, 0.05, 'da-blinds'], ['C', 0.1, 0.65, 0, 2.6, 0.06, 'da-yellow'],
    ['S', 0.04, 0.58, 0, 2.6, 0.23, 'da-yellow'], ['S', 0.65, 4.05, 2.55, 3.4, 0.1, 'da-real', 0.12], ['S', 0.65, 4.05, 0, 2.5, 0.05, 'da-fence'], ['S', 4.75, 8.25, 0, 2.5, 0.05, 'da-fence'], ['S', 5.2, 7.6, 2.3, 3.5, 0.5, 'da-shoes', 0.12], ['S', 8.34, 8.86, 0.5, 1.5, 0.23, 'da-yellow'], ['S', 8.95, 12.5, 0, 2.5, 0.05, 'da-wood'], ['S', 9.2, 12.3, 2.6, 3.4, 0.08, 'da-strokes', 0.08],
    ['W', 15, 18.4, 0, 2.6, 0.05, 'da-blinds'], ['W', 15.3, 17.9, 2.7, 3.6, 0.1, 'da-office', 0.06], ['W', 0.2, 2.4, 0.4, 2.2, 0.04, 'da-tags'], ['W', 7.5, 9.8, 3, 3.6, 0.08, 'da-strokes', 0.08],
  ],
  pictures: {
    'da-mesitiko': [250, 104, agency('ΜΕΣΙΤΙΚΟ')], 'da-real': [340, 85, agency('REAL ESTATE')], 'da-blinds': [240, 230, bars('#4a4339', '#28352f', '#cdbf9f')], 'da-fence': [270, 200, bars('#1c211f', '#3f6457')],
    'da-yellow': [60, 260, yellow('ΣΤΕΓΑΣΤΙΚΑ')], 'da-wood': [250, 180, bars('#2c241f', '#c3a679')],
    'da-shoes': [260, 130, (g, w, h) => {
      ground(g, w, h, '#ece3cf'), g.save(), g.translate(w / 2, h * 0.5), g.rotate(-0.24), (g.fillStyle = '#e8a91f'), g.fillRect(-w, -h * 0.17, 2 * w, h * 0.34), says(g, 'το Τσαγγαράδικο', 0, 0, w * 0.9, 'plain', 27, '#a3271f'), g.restore();
      says(g, 'Παπούτσια -', w * 0.24, h * 0.13, w * 0.42, 'plain', 17, '#b0402f'), says(g, 'Σόλες', w * 0.16, h * 0.29, w * 0.3, 'plain', 17, '#b0402f'), says(g, 'αλλαγή', w * 0.8, h * 0.74, w * 0.34, 'plain', 17, '#5c5148'), says(g, 'χρώματος', w * 0.77, h * 0.89, w * 0.4, 'plain', 17, '#5c5148');
    }],
    'da-office': plate(260, 90, '#e3ddcf', [['ΤΕΧΝΙΚΟ ΓΡΑΦΕΙΟ', 0.32, 'plain', 27, '#2b2926'], ['ΠΟΛΙΤΙΚΟΣ ΜΗΧΑΝΙΚΟΣ', 0.72, 'plain', 18, '#4a443e']]),
    'da-strokes': [240, 62, (g, w, h) => { ground(g, w, h, '#ddd6ca'), scrawl(g, 12, 10, w - 24, 16, '#a92d30', 65, 12, 4), scrawl(g, 12, 36, w - 24, 14, '#3a3a3f', 66, 14, 3); }],
    'da-tags': [180, 148, (g, w, h) => { ground(g, w, h, '#b5b1a7'), smudge(g, w, h, 13), scrawl(g, 8, 10, w - 16, h * 0.35, '#3c3a3a', 67, 7, 3), scrawl(g, 8, h * 0.5, w * 0.7, h * 0.4, '#2d2b2b', 68, 5, 4); }],
  },
  glows: [['C', 1.9, 1, 2.4, 1.8, 2, 0.8]],
  street: [['orange', 'S', 1.8, 1.4, 1], ['orange', 'S', 10.6, 1.4, 1.15], ['orange', 'W', 17.2, 1.4, 1.59], ['orange', 'W', 11.4, 1.4, 1.45], ['orange', 'W', 6.4, 1.4, 1.59], ['orange', 'W', 1.6, 1.4, 1.45]],
};

const GREY = 0xc6c8c8, TRIM = 0xdadbd8;
const neoAxes = [1.35, 3.4, 5.5, 7.6, 9.75];
const neoBalconies = [balcony('N', 4.2, 6.8, 4.55, 0.95, GREY), balcony('N', 0.6, 4.1, 8.5, 0.95, GREY), balcony('N', 7, 10.5, 8.5, 0.95, GREY)];
const neo = {
  name: 'drosopoulou-ithakis neoclassical', at: AT, seed: 26768, levels: 3, gf: 4.5, fh: 3.95, back: 0, first: 9, paint: GREY, slab: [0.2, TRIM],
  ring: [[13.5, 7, 1], [24.4, 8.9, 0], [22.8, 16.6, 2], [17.8, 15.6, 2], [17.1, 18.9, 2], [13.9, 18.3, 2], [14.8, 13.7, 2], [12.3, 13.2, 0]],
  frames: { N: { wall: 0 } }, storeys: { 0: [[11.06, 'blind']] },
  plain: [['N', 0, null, -0.8, 4.5, 0, 0xbfc2c2]],
  boxes: [
    ['N', 0, 11.06, 4.25, 4.5, 0, 0.2, TRIM], ['N', 0, 11.06, 8.3, 8.45, 0, 0.12, TRIM], ['N', -0.05, 11.1, 12, 12.4, 0, 0.5, TRIM], ['N', 0, 0.35, 4.5, 12, 0, 0.08, TRIM], ['N', 10.7, 11.05, 4.5, 12, 0, 0.08, TRIM],
    ['N', 8.55, 8.9, -0.8, 3.6, 0, 0.18, TRIM], ['N', 10.55, 10.9, -0.8, 3.6, 0, 0.18, TRIM], ['N', 8.45, 11, 3.6, 3.85, 0, 0.28, TRIM], ...[0.9, 1.6, 2.3, 3, 3.7].map((y) => ['N', 0, 8.5, y, y + 0.04, 0, 0.02, 0x9fa3a4]),
    ...neoBalconies.flatMap((b) => b.box),
  ],
  rails: neoBalconies.map((b) => b.rail),
  boards: [['N', 8.92, 10.53, 0, 3.55, 0.06, 'dn-door'], ...[0.6, 3.3, 6].map((u) => ['N', u, u + 1.9, 0.6, 3.5, 0.06, 'dn-shop']), ...neoAxes.flatMap((u) => [['N', u - 0.65, u + 0.65, 4.7, 7.6, 0.05, 'dn-red'], ['N', u - 0.6, u + 0.6, 8.6, 11.2, 0.05, 'dn-tall']])],
  pictures: {
    'dn-door': [160, 340, (g, w, h) => { ground(g, w, h, '#8b9294'); for (const x of [0.08, 0.54]) { (g.fillStyle = '#767d80'), g.fillRect(w * x, h * 0.05, w * 0.38, h * 0.92), (g.fillStyle = '#26302e'), g.fillRect(w * x + 8, h * 0.08, w * 0.38 - 16, h * 0.6), (g.fillStyle = '#4f9a84'), g.fillRect(w * x + 8, h * 0.46, w * 0.38 - 16, h * 0.22), (g.fillStyle = '#9aa1a3'); for (let k = 1; k < 5; k++) g.fillRect(w * (x + 0.075 * k), h * 0.08, 2, h * 0.6); } }],
    'dn-shop': [150, 230, (g, w, h) => { ground(g, w, h, '#878d8f'), (g.fillStyle = '#7d8a80'), g.fillRect(9, 9, w - 18, h * 0.3), (g.fillStyle = '#c4c6ae'), g.fillRect(9, h * 0.38, w - 18, h * 0.58); }],
    'dn-red': [100, 220, (g, w, h) => { ground(g, w, h, '#e4e4e0'), (g.fillStyle = '#24272b'), g.fillRect(12, 14, w - 24, h - 20), (g.fillStyle = '#8f1f35'), g.fillRect(w * 0.5, 62, w * 0.34, h - 72), (g.fillStyle = '#c9c9c4'), g.fillRect(w * 0.47, 14, 6, h - 20), g.fillRect(12, 54, w - 24, 6); }],
    'dn-tall': [90, 200, (g, w, h) => { ground(g, w, h, '#e4e4e0'), slats(g, 10, 12, w - 20, h - 14, '#9da3a3', '#7b8182', 7), (g.fillStyle = '#d5d6d2'), g.fillRect(w * 0.47, 12, 5, h); }],
  },
  street: [['orange', 'N', 8, 1.4, 1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_17': { 21234: salmon, 26769: thread, 23249: peach, 24831: agent, 26768: neo } };
