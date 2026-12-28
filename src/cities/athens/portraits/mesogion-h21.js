// Μεσογείων, the derelict two-storey shop at u 0 to 8.3 of house 21801. Measured on Mapillary 422649502951040, 378479504115897 and 1073000663545145 (January 2022).
// The map gives it four levels and the whole width: the photographs show two, and a stepped passage to the right that belongs to the white house next door.
import { ground, says } from './draw.js';

const AT = [3404, -1862];
const YELLOW = 0xdcc592, PINK = 0xd3a68e, GREY = 0x8d939a, RUST = 0x87453a, WHITE = 0xdcd8cd, BRICK = 0xa58a72;
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

/** Spray strokes that are no letters. */
const scrawl = (g, x, y, a, b, col, seed, thick = 3) => {
  const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = thick), (g.lineJoin = 'round'), g.beginPath(), g.moveTo(x, y + b * r());
  for (let k = 1; k < 9; k++) g.quadraticCurveTo(x + a * r(), y + b * r(), x + (a * k) / 8, y + b * r());
  g.stroke();
};
const stains = (g, w, h, n, col, seed) => { const r = dice(seed); g.fillStyle = col; for (let k = 0; k < n; k++) g.beginPath(), g.ellipse(w * r(), h * r(), 4 + 16 * r(), 3 + 9 * r(), 3 * r(), 0, 7), g.fill(); };

const SHOPW = 5.65, SHOPH = 2.64;
function shop(g, w, h) {
  const m = w / SHOPW, Y = (y) => h - y * m, box = (a, z, lo, hi, col) => ((g.fillStyle = col), g.fillRect(a * m, Y(hi), (z - a) * m, (hi - lo) * m));
  ground(g, w, h, '#d3a68e'), stains(g, w, h, 40, 'rgba(120,80,62,.13)', 5), stains(g, w, h, 16, 'rgba(238,222,200,.35)', 9), box(0, SHOPW, 0, 0.14, 'rgba(70,58,50,.35)');
  box(0.14, 1.62, 0.84, 2.52, '#b9aa98'), box(0.24, 0.86, 0.95, 2.42, '#1b1d1f'), box(0.94, 1.54, 0.95, 2.42, '#15171a'), box(0.24, 1.54, 2.02, 2.08, '#a39685'), box(0.26, 0.84, 2.08, 2.42, '#59605f'), box(0.96, 1.52, 2.08, 2.42, '#4d5453');
  box(0.35, 1.5, 0.05, 0.6, '#26231f'), box(0.9, 0.96, 0.05, 0.6, '#8e7a69');
  box(2.12, 4.95, 0, 2.54, '#d9d5ca'), box(2.2, 4.84, 0, 2.46, '#77797a');
  const bays = [[2.24, 3.08], [3.16, 3.98], [4.08, 4.78]];
  bays.forEach(([a, z], k) => {
    box(a, z, 1.02, 2.4, ['#4b5557', '#3a4346', '#56615f'][k]), box(a, z, 2.08, 2.13, '#8f9190'), box(a, z, 0.04, 0.98, '#69798c');
    (g.fillStyle = 'rgba(215,225,222,.13)'), g.beginPath(), g.moveTo(a * m, Y(1.1)), g.lineTo((a + 0.45) * m, Y(2.05)), g.lineTo((a + 0.7) * m, Y(2.05)), g.lineTo((a + 0.25) * m, Y(1.1)), g.fill();
  });
  box(2.32, 2.98, 1.36, 1.82, '#dcdad4'), box(2.42, 2.88, 1.66, 1.7, '#b0453e'), box(2.42, 2.8, 1.52, 1.55, '#8b8b88'), box(2.42, 2.86, 1.44, 1.46, '#8b8b88');
  box(2.42, 3.34, 2.12, 2.36, '#cbb08c'), scrawl(g, 2.5 * m, Y(2.31), 0.75 * m, 0.12 * m, '#7b5b42', 21, 2);
  scrawl(g, 3.2 * m, Y(0.85), 0.72 * m, 0.7 * m, '#1c1c20', 31, 4), scrawl(g, 4.1 * m, Y(0.9), 0.62 * m, 0.7 * m, '#a02c35', 47, 4), scrawl(g, 2.28 * m, Y(0.8), 0.75 * m, 0.45 * m, '#a9b2bb', 53, 5), scrawl(g, 4.5 * m, Y(1.7), 0.22 * m, 0.45 * m, '#3a9a8d', 61, 3);
  scrawl(g, 1.68 * m, Y(1.75), 0.42 * m, 0.9 * m, '#2b2626', 71, 4), scrawl(g, 5.05 * m, Y(0.95), 0.55 * m, 0.4 * m, '#27242b', 83, 4), scrawl(g, 5.08 * m, Y(1.45), 0.35 * m, 0.35 * m, '#6f9db5', 89, 2);
  box(5.1, 5.4, 1.56, 1.74, '#e6e4dc'), says(g, '137', 5.25 * m, Y(1.645), 0.28 * m, 'plain', 0.14 * m, '#25282c');
}

function porch(g, w, h) {
  ground(g, w, h, '#cfae78'); const m = w / 1.55; (g.fillStyle = '#5d4d46'), g.fillRect(0, h * 0.04, m * 0.82, h); (g.fillStyle = '#463a36'), g.fillRect(m * 0.08, h * 0.12, m * 0.66, h * 0.88);
  (g.fillStyle = '#6f625b'), g.beginPath(), g.moveTo(m * 0.41, h * 0.24), g.lineTo(m * 0.58, h * 0.34), g.lineTo(m * 0.41, h * 0.44), g.lineTo(m * 0.24, h * 0.34), g.fill();
  scrawl(g, m * 0.1, h * 0.13, m * 0.62, h * 0.12, '#17161a', 11, 3), scrawl(g, m * 0.1, h * 0.5, m * 0.6, h * 0.3, '#1a181b', 13, 3), scrawl(g, m * 0.3, h * 0.42, m * 0.4, h * 0.12, '#b3a8a0', 17, 2);
  (g.fillStyle = 'rgba(60,45,38,.25)'), g.fillRect(0, 0, w, h * 0.08);
}

/** The old sign, half under torn yellow foil. What stood on it beside these letters is lost, and its numbers are strokes on purpose. */
function sign(g, w, h) {
  const m = w / 5.45; ground(g, w, h, '#ddd6c8');
  const foil = (a, z, seed) => { const r = dice(seed); (g.fillStyle = '#d29a1f'), g.beginPath(), g.moveTo(a * m, 0), g.lineTo(z * m, 0); for (let k = 1; k <= 7; k++) g.lineTo((z - 0.35 * r()) * m, (h * k) / 7); g.lineTo((a + 0.15) * m, h * 0.96), g.lineTo(a * m, h * 0.6), g.fill(); for (let k = 0; k < 5; k++) scrawl(g, (a + 0.1) * m, h * (0.05 + 0.16 * k), (z - a - 0.4) * m, h * 0.22, k % 2 ? '#7a5312' : '#e8b944', seed + k, 2.5); };
  foil(0, 1.2, 7), (g.fillStyle = '#b35a68'), g.fillRect(0.62 * m, h * 0.1, 0.36 * m, h * 0.1), (g.fillStyle = '#5a78a8'), g.fillRect(0.75 * m, h * 0.44, 0.3 * m, h * 0.16);
  says(g, 'ΤΙΦΙΕ', 2.22 * m, h * 0.27, 1.75 * m, 'slab', h * 0.4, '#23294f'), says(g, 'ΤΕΧΝ', 1.72 * m, h * 0.56, 0.95 * m, 'plain', h * 0.2, '#b8636c', 500);
  g.fillStyle = '#3a3b40'; for (const [a, n] of [[0.1, 9], [2.02, 11]]) for (let k = 0; k < n; k++) g.fillRect((a + 0.115 * k) * m, h * 0.77, 0.07 * m, h * (k % 3 ? 0.15 : 0.11));
  (g.fillStyle = '#263a6e'), g.fillRect(3.4 * m, 0, 2.05 * m, h); g.fillStyle = '#c9cfdb'; for (let k = 0; k < 5; k++) for (let i = 0; i < 5; i++) g.fillRect((3.52 + 0.12 * i) * m, h * (0.09 + 0.18 * k), (i % 2 ? 0.03 : 0.06) * m, h * 0.075);
  (g.fillStyle = '#e1e1dd'), g.fillRect(3.55 * m, h * 0.44, 0.52 * m, h * 0.2), g.fillRect(4.1 * m, h * 0.88, 1 * m, h * 0.07), foil(4.1, 5.45, 19);
}

const UPW = 6.7, UPH = 3.75;
function silver(g, w, h) {
  const m = w / UPW, X = (u) => (u - 0.4) * m, Y = (y) => h - (y - 4.4) * m;
  ground(g, w, h, '#dcc592'), stains(g, w, h, 60, 'rgba(150,120,75,.12)', 23), stains(g, w, h * 0.3, 22, 'rgba(240,228,200,.4)', 29), (g.fillStyle = 'rgba(110,85,60,.22)'), g.fillRect(0, 0, w, h * 0.04);
  (g.fillStyle = '#4c4a42'), g.fillRect(X(0.8), Y(6.32), 1.12 * m, 1.92 * m); for (const a of [0.88, 1.4]) (g.fillStyle = '#6fa09a'), g.fillRect(X(a), Y(6.2), 0.44 * m, 1.8 * m), (g.fillStyle = '#2b302f'), g.fillRect(X(a + 0.08), Y(6.08), 0.28 * m, 0.7 * m), (g.fillStyle = '#c5d2c9'), g.fillRect(X(a + 0.1), Y(5.95), 0.13 * m, 0.24 * m);
  (g.fillStyle = '#8f79b8'), g.beginPath(); for (const [u, y, r] of [[2.35, 5.9, 0.55], [2.6, 5, 0.5], [3.5, 6.2, 0.55], [4.4, 6.25, 0.55], [4.6, 5, 0.6], [5.5, 6.15, 0.55], [6.2, 5.8, 0.6], [6.3, 5, 0.5], [3.6, 5, 0.6]]) g.moveTo(X(u) + r * m, Y(y)), g.arc(X(u), Y(y), r * m, 0, 7); g.fill();
  // The outlines keep the weight and the lean of the painted shapes, and spell nothing.
  const forms = [[[1.8, 6.62], [3.05, 6.6], [3.15, 4.6], [2.05, 4.6], [2.3, 5.6]], [[3.12, 6.62], [4.02, 6.6], [4.1, 5.4], [3.72, 5.3], [3.76, 4.5], [3.2, 4.5]], [[4.1, 6.62], [4.86, 6.6], [4.8, 5.9], [5, 5.2], [4.86, 4.45], [4.02, 4.5], [4.2, 5.4]], [[4.95, 6.6], [5.5, 6.62], [5.72, 5.6], [5.95, 6.6], [6.75, 6.55], [6.3, 5.7], [6.62, 4.45], [5.2, 4.45], [5.08, 5.4]]];
  for (const f of forms) { g.beginPath(), f.forEach(([u, y], k) => g[k ? 'lineTo' : 'moveTo'](X(u), Y(y))), g.closePath(), (g.fillStyle = '#a3a5aa'), g.fill(), (g.lineJoin = 'round'), (g.strokeStyle = '#1e1c26'), (g.lineWidth = 0.11 * m), g.stroke(), (g.strokeStyle = '#d6d7da'), (g.lineWidth = 0.025 * m), g.stroke(); }
  g.fillStyle = '#1e1c26'; for (const [u, y, a, b] of [[2.55, 6.15, 0.2, 1], [3.5, 6.2, 0.18, 0.5], [4.42, 6.2, 0.4, 0.13], [4.45, 5.3, 0.36, 0.13], [5.68, 5.1, 0.16, 0.6]]) g.fillRect(X(u), Y(y), a * m, b * m);
  g.fillStyle = '#efeef2'; for (const [u, y] of [[2.95, 6], [5.1, 5.5], [6.45, 6.3]]) g.beginPath(), g.moveTo(X(u), Y(y)), g.lineTo(X(u + 0.16), Y(y - 0.3)), g.lineTo(X(u + 0.08), Y(y - 0.28)), g.lineTo(X(u + 0.26), Y(y - 0.62)), g.lineTo(X(u - 0.04), Y(y - 0.24)), g.lineTo(X(u + 0.05), Y(y - 0.26)), g.fill();
}

// The sheet on the balcony is cut in a falling curve: steps this narrow read as one from the road.
const sheet = Array.from({ length: 30 }, (_, k) => ['N', 0.45 + 0.12 * k, 0.57 + 0.12 * k, 4.05, 4.3 + 1.18 * Math.cos((Math.PI / 2) * (k / 30)) ** 1.6, 1.2, 1.23, 0x9aa1a8]);

const derelict = {
  name: 'mesogion-h21 derelict', at: AT, seed: 21801, levels: 2, gf: 4, fh: 4.4, back: 0, first: 1, sun: false, paint: YELLOW, slab: [0.2, WHITE], worn: 0.6,
  ring: [[-6.2, 2.1, 2], [-4.3, 0.9, 1], [-6.2, -2, 2], [-4.9, -2.9, 2], [-6.1, -4.7, 2], [-1.2, -8, 2], [3.1, -1.7, 2], [0.3, 0.2, 2], [1.2, 1.4, 2], [4, -0.4, 2], [8.1, 5.58, 1], [6.67, 6.55, 2], [7.57, 7.87, 1], [0.7, 12.5, 0]],
  frames: { K: { wall: 1 }, B: { wall: 10 }, R: { wall: 11 }, N: { wall: 12 } },
  storeys: { 1: [[3.42, 'blind']], 10: [[1.73, 'blind']], 11: [[1.6, 'blind']], 12: [[8.28, 'blind']] },
  plain: [['K', 0, null, -0.8, 4, 0, YELLOW], ['R', 0, null, -0.8, 4, 0, YELLOW], ['B', 0, null, -0.8, 8.4, 0.02, WHITE], ['N', 0, null, -0.8, 4, 0, PINK, 0.6]],
  boxes: [
    ['B', 0.02, 0.85, 0.6, 2.8, 0.02, 0.08, 0x9ba7a8], ['B', 0, 1.7, -0.6, 0.3, 0.02, 1.5, 0xb5aea2], ['B', 0, 1.7, 0.3, 0.6, 0.02, 0.9, 0xb5aea2],
    ['N', 0, 1.9, 0.68, 0.84, 0, 0.3, 0xc7b39f], ['N', 0.05, 1.9, 0.5, 0.57, 0.85, 0.92, RUST], ['N', 0.3, 0.37, -0.3, 0.5, 0.85, 0.92, RUST], ['N', 1.6, 1.67, -0.3, 0.5, 0.85, 0.92, RUST],
    ['N', 5.65, 8.35, 2.6, 2.78, 0, 0.95, 0xb9b3a8], ['N', 5.67, 6, -0.6, 2.6, 0, 0.4, BRICK], ['N', 7.55, 7.97, -0.6, 2.6, 0, 0.4, BRICK],
    ['N', 0.45, 7.9, 4.08, 4.28, 0, 1.2, 0xc4a475],
    ['N', 0.45, 7.9, 5.45, 5.52, 1.14, 1.2, GREY], ['N', 4, 7.9, 5.08, 5.12, 1.15, 1.19, GREY], ['N', 4, 7.9, 4.7, 4.74, 1.15, 1.19, GREY], ...[0.45, 4.1, 7.84].map((u) => ['N', u, u + 0.06, 4.28, 5.45, 1.14, 1.2, GREY]),
    ['N', 0.45, 0.5, 5.45, 5.51, 0, 1.14, GREY], ['N', 7.85, 7.9, 5.45, 5.51, 0, 1.14, GREY], ['N', 7.85, 7.9, 4.85, 4.9, 0, 1.14, GREY], ...sheet,
    ['N', 0.3, 7.2, 8.08, 8.2, 0, 0.16, RUST], ['N', 0.3, 0.42, 5.4, 8.08, 0, 0.16, RUST], ['N', 7.08, 7.2, 5.4, 8.08, 0, 0.16, RUST],
    ['N', -0.02, 8.3, 8.28, 8.5, 0, 0.18, 0xcfc3ae], ['N', 0, 0.16, 4.3, 8.28, 0, 0.14, 0xd9b39c], ['N', 0.02, 0.12, -0.4, 4.3, 0.06, 0.15, 0x8f8a84], ['N', 7.62, 7.74, 4.3, 7.6, 0, 0.1, 0xc9b58a],
    ['N', 3.65, 4.8, -0.3, 0.32, 0.7, 1.1, WHITE], ['N', 6.45, 7.6, -0.3, 0.34, 0.75, 1.2, WHITE],
  ],
  boards: [['N', 0, 5.65, 0, 2.64, 0.04, 'mesogion-h21 shop'], ['N', 6, 7.55, 0, 2.6, 0.04, 'mesogion-h21 porch'], ['N', 0.02, 5.47, 2.66, 3.88, 0.09, 'mesogion-h21 sign'], ['N', 0.4, 7.1, 4.4, 8.12, 0.04, 'mesogion-h21 silver']],
  pictures: { 'mesogion-h21 shop': [678, 317, shop], 'mesogion-h21 porch': [155, 260, porch], 'mesogion-h21 sign': [654, 146, sign], 'mesogion-h21 silver': [670, 375, silver] },
  street: [['mulberry', 'N', 8.9, 2.6, 0.6], ['bush', 'N', 7.05, 1, 0.8], ['bush', 'N', 4.2, 0.9, 0.5], ...[0.5, 2.5, 4.5, 6.5, 8.5].map((u) => ['bollard', 'N', u, 5.2])],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '31_19': { 21801: derelict } };
