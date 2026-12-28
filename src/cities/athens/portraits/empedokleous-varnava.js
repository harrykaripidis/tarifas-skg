// Εμπεδοκλέους and Πλατεία Βαρνάβα in Παγκράτι. Measured on Mapillary 1103559386924220, 1425779374509808, 325001516447739, 171141441977334, 420172566368362, 762844474720067, 173820228376602 and 324460856355325 (February 2022), 1087225471871347 and 797400441250028 (May 2022).
// The cameras of these photos stand up to 4 m off their true place, seen from two photos of the same shop: the metres here are corrected for it.
import { BAKERY, BIG, CAFE, DOOR, MARKET, OFFICE, PHARMACY, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [747, 1088];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const roller = (col, dark) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2.5); };
const scrawl = (g, x, y, s, col, seed) => { const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = Math.max(2, s * 0.09)), g.beginPath(), g.moveTo(x, y); for (let k = 0; k < 9; k++) g.quadraticCurveTo(x + s * (k * 0.3 + r() * 0.5), y - s * r(), x + s * (k * 0.3 + 0.3), y + s * (r() - 0.5) * 0.6); g.stroke(); };
/** A place in the square, metres from AT, as u and o of the long front of the house across the road: the square has no front of its own. */
const sq = (x, z) => [-0.8196 * (x - 48.5) + 0.571 * (z + 10.2), -0.571 * (x - 48.5) - 0.8196 * (z + 10.2)];

/** A railing of the square: one bent tube with a bar across. Its feet reach deep, since the kerb there lies lower than the house. */
const hoop = (f, u, wide, o, top, col) => [[u, u + 0.05, -1, top], [u + wide - 0.05, u + wide, -1, top], [u + 0.05, u + wide - 0.05, top - 0.05, top], [u + 0.05, u + wide - 0.05, top - 0.42, top - 0.38]].map(([a, z, y, t]) => [f, a, z, y, t, o, o + 0.05, col]);
/** Lettering that cannot be read in the photos. */
const blur = (g, x, y, wide, size, col, seed) => { const r = dice(seed); (g.fillStyle = col); for (let X = x; X < x + wide - size; ) { const a = size * (0.3 + 0.35 * r()); g.fillRect(X, y - size * (r() > 0.7 ? 1.25 : 1), a, size), (X += a + size * (r() > 0.8 ? 0.6 : 0.16)); } };

function eatery(g, w, h) {
  ground(g, w, h, '#4a2622'); const m = w / 9.6, Y = (y) => h - y * m;
  for (const [u, a] of [[0.3, 1.5], [1.95, 1.4], [5, 1.5], [6.7, 1.4], [8.2, 1.2]]) (g.fillStyle = '#c9c3b4'), g.fillRect(u * m, Y(2.5), a * m, 1.7 * m), (g.fillStyle = '#1c1f21'), g.fillRect(u * m + 4, Y(2.42), a * m - 8, 1.54 * m), (g.fillStyle = 'rgba(200,215,215,.2)'), g.fillRect(u * m + 8, Y(2.3), a * m * 0.3, 1.3 * m);
  (g.fillStyle = '#17120f'), g.fillRect(3.6 * m, Y(2.7), 1.1 * m, 2.7 * m), (g.strokeStyle = '#8a6a48'), (g.lineWidth = 5), g.strokeRect(3.6 * m, Y(2.7), 1.1 * m, 2.7 * m);
  (g.fillStyle = '#d8d2c0'), g.fillRect(1.5 * m, Y(4.1), 1.9 * m, 1.2 * m), (g.fillStyle = '#e2d6b4'), g.fillRect(4.9 * m, Y(4.4), 3.1 * m, 1.6 * m);
  blur(g, 5.3 * m, Y(3.75), 2.4 * m, m * 0.2, '#8c2f28', 5); (g.strokeStyle = '#9a8f78'), (g.lineWidth = 2); for (let k = 0; k < 4; k++) g.strokeRect(1.65 * m + k * m * 0.42, Y(3.85), m * 0.32, m * 0.7);
}
function greenCafe(g, w, h) {
  ground(g, w, h, '#26302c'); const n = 5, b = w / n;
  for (let k = 0; k < n; k++) { const f = g.createLinearGradient(0, h * 0.15, 0, h); f.addColorStop(0, '#6a5230'), f.addColorStop(0.5, '#2b241a'), f.addColorStop(1, '#141513'), (g.fillStyle = f), g.fillRect(k * b + 6, h * 0.12, b - 12, h * 0.8), (g.fillStyle = '#e7b04c'), g.beginPath(), g.arc((k + 0.5) * b, h * 0.3, 5, 0, 7), g.fill(); }
}
const CREAM = 0xd6cdbd, NAVY = 0x4d4f58, TEAL = 0x1c9274;
const up = (f, n, gf, fh) => Array.from({ length: n }, (_, k) => f(gf + fh * k, k + 1));
const long = {
  name: 'empedokleous-varnava long', at: AT, seed: 5162, levels: 6, gf: 4.8, fh: 2.95, back: 1, first: 1, sun: true, paint: CREAM, slab: [0.25, 0xddd8cc],
  ring: [[47.9, 1, 2], [31.7, 12.9, 2], [40.5, 24.5, 0], [27.3, 30.7, 1], [15.2, 13, 1], [48.5, -10.2, 0]],
  frames: { V: { wall: 4 }, S: { wall: 3 } },
  flats: { rail: 'wall', iron: NAVY, cloth: TEAL, stripes: false },
  storeys: { 4: [[1.6, 'blind'], [20.5, 'flats'], [23.5, 'blind'], [33.4, 'flats'], [40.63, 'blind']], 3: [[1, 'blind'], [11, 'flats'], [20.4, 'flats'], [21.4, 'blind']] },
  plain: [['V', 0, null, -0.8, 4.8, 0, 0xb5aa98], ['S', 0, null, -0.8, 4.8, 0, 0xa79d8c]],
  panes: [
    ...up((y, k) => ['V', 21.2, 22.8, y, y + 2.9, 0.04, WINDOW, 0, 1, k], 4, 4.8, 2.95), ...up((y, k) => ['V', 35.2, 37.7, y, y + 2.9, 0.04, WINDOW, 0, 1, k], 4, 4.8, 2.95), ...up((y, k) => ['V', 0.3, 1.4, y, y + 2.9, 0.04, WINDOW, 0, 1, k], 4, 4.8, 2.95),
    ['V', 0.5, 3.2, 0, 2.9, 0.05, BIG, SMALL], ['V', 14.1, 16.4, 0.3, 3.7, 0.05, SHOP, PHARMACY], ['V', 16.8, 19.6, 0.1, 3.7, 0.05, BIG, PHARMACY, 2], ['V', 20.4, 22.4, 0.1, 2.8, 0.05, SHOP, SMALL], ['V', 23.8, 30.8, 0.1, 3.1, 0.05, BIG, CAFE, 4], ['V', 31.4, 32.8, 0, 2.7, 0.05, DOOR],
    ['S', 6.2, 9.6, 0.1, 3, 0.05, BIG, SMALL, 2], ['S', 10.4, 12, 0, 2.7, 0.05, DOOR],
  ],
  boxes: [
    ...[13.3, 19.8, 22.7, 31, 33, 40.1].map((u) => ['V', u, u + 0.5, -0.8, 4.8, 0, 0.14, 0xa3988a]), ['V', 20.3, 22.7, 2.9, 4.6, 0, 0.1, 0xe0ddd4],
    ...[[33.4, 0x454a48], [35.6, 0x454a48], [41.4, 0x2f7a4c], [43.6, 0x2f7a4c], [47.2, 0x2f7a4c]].flatMap(([u, c]) => hoop('V', u, 1.8, 11.7, 0.35, c)),
    // the red pergola of the cafés, in the square: this side of it, the other hangs on the yellow house, since a thing may not stand far from its own
    ...[30, 33.3, 36.6, 39.9].map((u) => ['V', u, u + 0.24, -1.6, 2, 16.6, 16.84, 0xc2441f]), ['V', 29.7, 40.7, 2, 2.3, 16.6, 16.84, 0xc24220],
    // the cross beams meet only where both houses are near enough
    ...[[30, 16.86], [33.3, 18.4], [34.95, 19], [36.6, 19.5], [38.25, 19.65], [39.9, 19.65]].map(([u, o]) => ['V', u + 0.05, u + 0.17, 2.06, 2.24, 16.2, o, 0xc24220]),
  ],
  cloths: [['V', 4.4, 12.9, 4.65, 1.6, 0.5, 0xc9c5ba], ['V', 23.6, 31, 3.9, 2.8, 0.9, 0xc4c2ba], ['V', 33.5, 40.4, 4.2, 2, 1.1, 0x6c7178],
    ['V', 2, 13.6, 16.5, 1.6, 0.7, TEAL], ['V', 14, 20.2, 16.5, 1.6, 0.7, 0x229a7a], ['V', 23.8, 33.2, 16.5, 1.7, 1, TEAL], ['V', 23.8, 33.2, 13.55, 1.5, 1.9, 0x1a9a76], ['V', 14, 20.2, 13.55, 1.6, 0.8, 0xc9c8c0], ['V', 14, 20.2, 10.6, 1.6, 1.3, 0x2a8a80], ['V', 2, 13.6, 10.6, 1.5, 0.5, 0x2b7f6e], ['V', 23.8, 33.2, 10.6, 1.5, 0.6, 0x2a8d76], ['V', 2, 10, 7.65, 1.6, 0.8, TEAL], ['S', 11.4, 20, 13.55, 1.6, 0.9, TEAL], ['S', 1.4, 10.6, 16.5, 1.6, 0.8, TEAL]],
  boards: [['V', 3.6, 13.2, 0, 4.6, 0.06, 'empedokleous-varnava eatery', 0.05], ['V', 0.3, 3.5, 3.1, 4, 0.1, 'empedokleous-varnava white', 0.1], ['V', 13.9, 19.7, 3.8, 4.6, 0.16, 'empedokleous-varnava chemist', 0.6], ['V', 33.55, 40.05, 0, 3.4, 0.06, 'empedokleous-varnava green', 0.35], ['S', 1, 5.4, 0, 3.2, 0.06, 'empedokleous-varnava shutter'], ['S', 13, 17.4, 0, 3.2, 0.06, 'empedokleous-varnava shutter']],
  pictures: {
    'empedokleous-varnava eatery': [690, 330, eatery], 'empedokleous-varnava green': [420, 220, greenCafe], 'empedokleous-varnava shutter': [160, 120, roller('#7c776d', '#57534b')],
    'empedokleous-varnava white': [300, 84, (g, w, h) => { ground(g, w, h, '#e6e3da'), (g.fillStyle = '#2b9a94'), g.fillRect(w * 0.82, 0, w * 0.18, h), blur(g, w * 0.08, h * 0.64, w * 0.66, h * 0.3, '#55606a', 9); }],
    'empedokleous-varnava chemist': [580, 80, (g, w, h) => { ground(g, w, h, '#cfd4cc'), says(g, 'ΦΑΡΜΑΚΕΙΟ', w * 0.46, h * 0.54, w * 0.7, 'plain', h * 0.72, '#17774f', 800), (g.fillStyle = '#1b9a5e'), g.fillRect(w * 0.905, h * 0.15, h * 0.24, h * 0.7), g.fillRect(w * 0.905 - h * 0.23, h * 0.38, h * 0.7, h * 0.24); }],
  },
  glows: [['V', 17, 1.4, 3.4, 2.4, 2.6, 1.2], ['V', 37, 1.6, 3, 3, 2.2, 1.2]],
  street: [
    ['clear', 'V', 11.8, 5.4, 2, 'tree'], ['clear', 'V', 15.2, 11.7, 2, 'tree'], ['clear', 'V', 38.6, 9.9, 2, 'tree'],
    ['orange', 'V', 2.4, 4, 1.1], ['orange', 'V', 13.2, 4, 1.1],
    ['clear', 'V', ...sq(1.8, -0.4), 2, 'tree'],
    ['mulberry', 'V', ...sq(14, -4), 0.8], ['mulberry', 'V', ...sq(3.5, -11), 0.8], ['pine', 'V', ...sq(6, -14), 1.3],
  ],
};

const brazil = (g, w, h) => {
  ground(g, w, h, '#1f6a3c'); const r = dice(7);
  for (let k = 0; k < 46; k++) { const x = w * r(), y = h * r(); (g.fillStyle = ['#2f8f45', '#17522f', '#58a63c', '#0f3d28'][k % 4]), g.beginPath(), g.ellipse(x, y, 34, 7, 3 * r(), 0, 7), g.fill(); }
  for (const [x, y] of [[0.2, 0.3], [0.44, 0.2], [0.84, 0.35], [0.12, 0.75]]) (g.fillStyle = '#d23a6c'), g.beginPath(), g.arc(w * x, h * y, 15, 0, 7), g.fill(), (g.fillStyle = '#f0a23c'), g.beginPath(), g.arc(w * x, h * y, 5, 0, 7), g.fill();
  says(g, 'Brazilian Beauty', w * 0.52, h * 0.5, w * 0.8, 'slab', h * 0.36, '#f4f1ea');
};
const market = (n) => (g, w, h) => { ground(g, w, h, '#d5472b'); for (let k = 0; k < n; k++) says(g, 'any time...markets', (w * (k + 0.5)) / n, h * 0.52, (w / n) * 0.84, 'plain', h * 0.42, '#f6e9dc'); (g.fillStyle = '#1d9450'), g.fillRect(0, h * 0.9, w, h * 0.1); };
const food = (g, w, h) => {
  ground(g, w, h, '#e4e8e4'); const dot = (x, y, r, c) => { (g.fillStyle = c), g.beginPath(), g.arc(w * x, h * y, r, 0, 7), g.fill(); };
  (g.fillStyle = '#e9c948'), g.beginPath(), g.moveTo(w * 0.17, h * 0.55), g.lineTo(w * 0.23, h * 0.1), g.lineTo(w * 0.33, h * 0.16), g.lineTo(w * 0.35, h * 0.55), g.fill(), dot(0.26, 0.3, 7, '#c9a42e'), dot(0.29, 0.44, 9, '#c9a42e');
  for (let k = 0; k < 7; k++) dot(0.07 + 0.045 * k, 0.62 + 0.04 * (k % 2), 19, k % 2 ? '#5f9a45' : '#d98a86');
  dot(0.87, 0.5, h * 0.3, '#3b2f2a'); for (let k = 0; k < 8; k++) dot(0.8 + 0.045 * (k % 4), 0.4 + 0.18 * (k >> 2), 17, '#c5352b');
  scrawl(g, w * 0.3, h * 0.88, 34, '#33363a', 13);
};
const strip = (g, w, h) => { ground(g, w, h, '#1b9450'); (g.fillStyle = '#e8f2e8'); for (let y = 12; y < h - 10; y += 26) g.fillRect(w * 0.32, y, w * 0.36, 11); };
/** The same place seen from the front of the yellow house on the square. */
const fromQ = (u, o) => { const x = 48.5 - 0.8196 * u - 0.571 * o + 7.5, z = -10.2 + 0.571 * u - 0.8196 * o + 19; return [0.795 * x - 0.606 * z, 0.606 * x + 0.795 * z]; };
// the yellow house stands lower on the slope: this is the height at which both halves of the pergola meet
const PERGOLA = 3.95, GREY = 0xbbb6a9, GF = 5.1, FH = 3.05;
const yellow = {
  name: 'empedokleous-varnava yellow', at: AT, seed: 1074, levels: 5, gf: GF, fh: FH, back: 0, first: 1, sun: true, paint: GREY, slab: [0.28, 0xc9c5ba],
  ring: [[-6.9, -41.5, 2], [-3.7, -37.3, 2], [-1.1, -39.4, 0], [6.4, -29.6, 1], [-7.5, -19, 1], [-18.1, -33, 0]],
  frames: { P: { wall: 4 }, Q: { wall: 3 }, W: { wall: 3, from: [-1.5, 11.2], to: [-13.5, 11.2] }, R: { wall: 3, from: fromQ(29, 16.6), to: fromQ(41, 16.6) } },
  flats: { rail: 'wall', iron: 0x77777c, cloth: 0xe0a02e, stripes: false },
  storeys: { 4: [[1.4, 'blind'], [9.4, 'flats'], [17.52, 'flats']], 3: [[9, 'flats', { rail: 'wall', iron: 0xb4b1a8, cloth: 0xdf9f34 }], [17.43, 'flats', { rail: 'wall', iron: 0x4d4e55, cloth: 0xe2a636 }]] },
  plain: [['P', 0, null, -0.8, GF, 0, 0xaca798, 0.4], ['Q', 0, null, -0.8, GF, 0, 0xaca798, 0.3]],
  panes: [
    ['P', 1.6, 3.5, 0.3, 2.8, 0.05, SHOP, CAFE], ['P', 3.8, 6.4, 0.05, 2.8, 0.05, BIG, CAFE, 2], ['P', 7.5, 9.4, 0, 2.7, 0.05, DOOR], ['P', 7.4, 9.6, 3.4, 4.6, 0.05, SHOP, OFFICE, 2], ['P', 9.9, 11.8, 3.4, 4.6, 0.05, SHOP, OFFICE, 2],
    ['Q', 1.6, 3, 0.2, 3, 0.05, SHOP, MARKET], ['Q', 3.1, 4.9, 0, 3, 0.05, BIG, MARKET], ['Q', 7, 9.6, 0.4, 3, 0.05, SHOP, MARKET, 2], ['Q', 14, 17.1, 0.1, 3.2, 0.05, BIG, CAFE, 2],
  ],
  boxes: [
    ['P', 9.8, 11.9, -0.6, 2.9, 0, 0.05, 0xd2d0c8], ['Q', 5, 5.35, -0.6, 3.05, 0, 0.12, 0x1b9450], ['Q', 1.2, 5.35, 3.05, 3.3, 0, 0.12, 0x1b9450],
    ...hoop('Q', -0.6, 1.8, 3.6, 0.8, 0xb9bdb8),
    // the wall of the flower bed with the writing on it, at the edge of the square
    ['W', 0, 12, -1.2, 1.4, -0.3, 0, 0xaaa69c],
    ...[1, 4.3, 7.6, 10.9].map((u) => ['R', u, u + 0.24, -0.6, PERGOLA, 7.8, 8.04, 0xc2441f]), ['R', 0.4, 11.7, PERGOLA, PERGOLA + 0.3, 7.8, 8.04, 0xc24220],
    ...[[1, 5], [4.3, 4.5], [5.95, 3.8], [7.6, 3.35], [9.25, 3.05], [10.9, 3.05]].map(([u, o]) => ['R', u + 0.05, u + 0.17, PERGOLA + 0.06, PERGOLA + 0.24, o, 8.6, 0xc24220]),
    ['P', 1.2, 17.52, 17.3, 17.55, 0, 1.2, 0xc9c5ba], ['Q', 0, 17.43, 17.31, 17.54, 0, 1.2, 0xc9c5ba],
  ],
  rails: [['P', 1.4, 17.4, 17.55, 0.8, 1, 'bars', 0xd8d6cf], ['Q', 0.1, 17.3, 17.55, 0.8, 1, 'bars', 0xd8d6cf]],
  hedges: [['P', 1.5, 6.5, 6.6, 0.7], ['P', 10, 15.5, 6.6, 0.7]],
  cloths: [['Q', 13.7, 17.3, 4.4, 2, 0.8, 0x9c9d98], ['Q', 9.3, 17.2, 7.95, 1.5, 0.7, 0xdf9f34], ['Q', 9.3, 17.2, 11, 1.5, 0.5, 0xd8a550], ['Q', 0.3, 8.8, 14.05, 1.5, 0.7, 0xe0a02e], ['Q', 9.3, 17.2, 17.1, 1.5, 0.8, 0xe8ac2c], ['Q', 0.3, 8.8, 17.1, 1.5, 0.6, 0xc08a3c], ['P', 9.8, 17.2, 14.05, 1.5, 0.8, 0xe8ac2c], ['P', 1.6, 17.2, 17.1, 1.5, 0.8, 0xe8ac2c]],
  boards: [
    ['P', 1.4, 6.8, 2.9, 4.55, 0.16, 'empedokleous-varnava brazil', 0.3], ['P', 12, 17.5, 3.2, 3.85, 0.16, 'empedokleous-varnava market', 0.35], ['P', 12.45, 17.05, 0.35, 3.2, 0.07, 'empedokleous-varnava food', 0.05], ['P', 12, 12.42, 0, 3.2, 0.1, 'empedokleous-varnava strip', 0.05], ['P', 17.08, 17.5, 0, 3.2, 0.1, 'empedokleous-varnava strip', 0.05],
    ['P', 16, 17, 3.3, 3.8, 0.2, 'empedokleous-varnava ok', 0.4], ['Q', 0.04, 13, 3.32, 3.95, 0.16, 'empedokleous-varnava market', 0.35], ['Q', 1.1, 1.52, 0, 3.05, 0.1, 'empedokleous-varnava strip', 0.05], ['Q', 10, 10.42, 0, 3.05, 0.1, 'empedokleous-varnava strip', 0.05], ['Q', 11, 13, 0.6, 2.8, 0.07, 'empedokleous-varnava posters'],
    ['P', 9.9, 11.8, 0.1, 1.6, 0.08, 'empedokleous-varnava tag'], ['W', 1, 11.6, 0.68, 1.34, 0.03, 'empedokleous-varnava scrawl'],
  ],
  pictures: {
    'empedokleous-varnava brazil': [560, 170, brazil], 'empedokleous-varnava market': [620, 70, market(3)], 'empedokleous-varnava food': [460, 285, food], 'empedokleous-varnava strip': [42, 300, strip], 'empedokleous-varnava ok': plate(100, 50, '#f0cf3a', [['OK', 0.55, 'plain', 38, '#c8371f']]),
    'empedokleous-varnava scrawl': [680, 47, (g, w, h) => { ground(g, w, h, '#aaa69c'), scrawl(g, 12, h * 0.6, h * 0.5, '#d9d6cd', 3), scrawl(g, 130, h * 0.6, h * 0.5, '#d9d6cd', 11), scrawl(g, 330, h * 0.65, h * 0.9, '#2e2a2b', 21), scrawl(g, 520, h * 0.6, h * 0.8, '#5a5652', 31); }],
    'empedokleous-varnava posters': [160, 176, (g, w, h) => { ground(g, w, h, '#b5b2a8'); const r = dice(23); for (let k = 0; k < 12; k++) (g.fillStyle = ['#e8e6df', '#2c3038', '#a43a33', '#cfcabb', '#58738c'][k % 5]), g.fillRect((k % 4) * w * 0.25 + 3, (k >> 2) * h * 0.33 + 4 * r(), w * 0.22, h * 0.3); }],
    'empedokleous-varnava tag': [160, 126, (g, w, h) => { ground(g, w, h, '#d2d0c8'), scrawl(g, 16, h * 0.4, 34, '#6a6a70', 17), scrawl(g, 30, h * 0.8, 44, '#2b2b2e', 19); }],
  },
  glows: [['P', 5, 1.3, 3, 2.4, 2, 1.2], ['Q', 4, 1.3, 3, 2.4, 2.2, 1.4]],
  street: [
    ['mulberry', 'P', 1.6, 4.1, 0.8], ['mulberry', 'P', 6.2, 5, 0.8], ['mulberry', 'P', 11.7, 5.2, 0.8], ['mulberry', 'P', 16, 4.5, 0.7], ['palm', 'P', 8.5, 7.4, 1.5],
    ['mulberry', 'Q', 5.6, 2.8, 0.6], ['plane', 'Q', -7.1, 16.5, 1.1], ['cypress', 'Q', -12, 13.6, 0.55], ['bush', 'Q', -12, 13.6, 1], ['lamp', 'P', 13.4, 7.6], ['mulberry', 'Q', -1.6, 16, 0.8], ['thicket', 'Q', -2.5, 12.6, 0.25], ['thicket', 'Q', -5, 12.6, 0.25], ['bench', 'Q', -4.5, 13.6, 180], ['bench', 'Q', -8.5, 13.6, 180],
  ],
};

const bread = (seed) => (g, w, h) => {
  ground(g, w, h, '#c9cdb8'); const r = dice(seed);
  for (const [x, y, a, b] of [[0.03, 0.03, 0.46, 0.55], [0.52, 0.03, 0.45, 0.33], [0.03, 0.62, 0.46, 0.35], [0.52, 0.4, 0.45, 0.57]]) {
    g.save(), g.beginPath(), g.rect(w * x, h * y, w * a, h * b), g.clip(), ground(g, w, h, '#4a4a48');
    for (let k = 0; k < 7; k++) { const X = w * (x + a * r()), Y = h * (y + b * r()), s = w * (0.05 + 0.06 * r()); (g.fillStyle = ['#a9a8a3', '#d4d3cd', '#7c7b77'][k % 3]), g.beginPath(), g.ellipse(X, Y, s * 1.5, s, r(), 0, 7), g.fill(), (g.fillStyle = 'rgba(30,30,30,.45)'), g.beginPath(), g.ellipse(X, Y + s * 0.3, s, s * 0.5, r(), 0, 7), g.fill(); }
    g.restore();
  }
};
const kalli = (g, w, h) => {
  ground(g, w, h, '#c9b7a4'); (g.strokeStyle = '#8f9a80'), (g.lineWidth = 5), g.strokeRect(5, 5, w - 10, h - 10);
  (g.strokeStyle = '#2d6b50'), (g.lineWidth = 3); for (let k = 0; k < 4; k++) g.beginPath(), g.arc(w * 0.22, h * 0.46, h * (0.2 + 0.055 * k), Math.PI * 0.5, Math.PI * 1.5), g.stroke(), g.beginPath(), g.moveTo(w * 0.22, h * (0.66 + 0.055 * k)), g.lineTo(w * (0.82 - 0.03 * k), h * (0.66 + 0.055 * k)), g.stroke();
  says(g, 'ΚΑΛΛΙΜΑΡΜΑΡΟ', w * 0.54, h * 0.34, w * 0.62, 'slab', h * 0.2, '#234f3d'), says(g, 'ΑΡΤΟΠΟΙΙΑ - ΖΑΧΑΡΟΠΛΑΣΤΕΙΟ', w * 0.54, h * 0.54, w * 0.6, 'plain', h * 0.095, '#3a3a34');
};
const SAGE = 0xaeb79b, PINK = 0xc3a08a;
const bakery = {
  name: 'empedokleous-varnava bakery', at: AT, seed: 20279, levels: 5, gf: 4.8, fh: 3.1, back: 0, first: 1, sun: true, paint: 0xcdbfae, slab: [0.28, 0xd3cfc6],
  ring: [[-28.1, -21.7, 1], [-18.9, -8.7, 1], [-32.9, 1.1, 0], [-41.1, -10.4, 2], [-32.1, -16.7, 2], [-33.1, -18.2, 0]],
  frames: { G: { wall: 0 }, L: { wall: 1 } },
  flats: { rail: 'bars', iron: 0x343c66, cloth: 0x2c8f6b, stripes: false },
  storeys: { 0: [[8, 'flats'], [15.83, 'flats']], 1: [[0.8, 'blind', { tint: PINK }], [7.2, 'flats', { rail: 'bars', iron: 0xc9c9c4, cloth: 0xd2cec2 }], [8.2, 'blind', { tint: PINK }], [17.1, 'flats']] },
  plain: [['G', 0, 10.8, -0.8, 4.8, 0, SAGE, 0.15], ['G', 10.8, null, -0.8, 4.8, 0, 0xa88f7d, 0.3], ['L', 0, 7.6, -0.8, 4.8, 0, 0xa38673, 0.3], ['L', 7.6, null, -0.8, 4.8, 0, SAGE, 0.15]],
  panes: [['G', 4.9, 7.5, 3.55, 4.6, 0.05, SHOP, SMALL, 3], ['G', 7.9, 9, 2.75, 4.6, 0.05, SHOP, SMALL], ['G', 12, 13.6, 0, 2.7, 0.05, DOOR], ['L', 1, 2.3, 0, 2.3, 0.05, DOOR], ['L', 5.6, 7, 0, 2.4, 0.05, DOOR], ['L', 8, 9.9, 0.1, 4.5, 0.05, SHOP, BAKERY], ['L', 10.2, 16.6, 0.1, 2.9, 0.05, BIG, BAKERY, 4]],
  boxes: [
    ['G', 7.9, 10.2, -0.1, 2.7, 0, 0.05, 0x23292b], ...[[0, 0.4], [4, 4.5], [7.5, 7.85], [10.4, 10.8]].map(([a, z]) => ['G', a, z, -0.8, 4.75, 0, 0.08, 0xb8c0a6]), ['G', 14.15, 15.83, -0.8, 4.6, 0, 0.07, 0x7a4a2c], ['G', 11.6, 12, -0.6, 3.1, 0, 0.1, 0xc6baa6], ['G', 13.6, 14, -0.6, 3.1, 0, 0.1, 0xc6baa6], ['G', 12, 13.6, 2.7, 3.1, 0, 0.1, 0xc6baa6],
    ['L', 1, 2.3, 2.9, 4.4, 0, 0.1, 0xd6d3ca], ['L', 5.5, 7, 2.9, 4.4, 0, 0.1, 0xd6d3ca], ['L', 3, 4.6, 2.3, 3.9, 0, 0.06, 0x7d5f4c], ['L', 2.7, 4.8, 0, 1.2, 0, 0.06, 0xcfcfca],
    ['G', 0, 15.83, 17.2, 17.45, 0, 1.1, 0xd3cfc6], ['L', 0, 17.1, 17.21, 17.44, 0, 1.1, 0xd3cfc6],
  ],
  rounds: [['L', 7.7, 0.3, 0.17, 0, 19, 0xb4b9bd]],
  cloths: [['L', 8.1, 17.3, 3.2, 2.7, 0.8, 0x12825a]],
  boards: [['G', 1.2, 3.6, 1.35, 3.35, 0.06, 'empedokleous-varnava bread'], ['G', 5, 7.2, 1.35, 3.35, 0.06, 'empedokleous-varnava bread'], ['G', 0.6, 3.9, 3.65, 4.6, 0.06, 'empedokleous-varnava kalli', 0.1], ['L', 10.6, 15.8, 3.4, 4.6, 0.06, 'empedokleous-varnava kalli', 0.1], ['L', 0.8, 3.4, 2.4, 2.75, 0.12, 'empedokleous-varnava zips'], ['L', 3.1, 5.3, 1.35, 1.75, 0.12, 'empedokleous-varnava zips']],
  pictures: { 'empedokleous-varnava bread': [260, 216, bread(41)], 'empedokleous-varnava kalli': [420, 116, kalli], 'empedokleous-varnava zips': plate(260, 38, '#d9d9d4', [['ΦΕΡΜΟΥΑΡ', 0.54, 'plain', 24, '#474f5c']]) },
  glows: [['L', 13, 1.6, 3.2, 3, 2.2, 1.4], ['G', 3, 1, 2.6, 2, 3, 0.7]],
  street: [...[2, 8, 14].flatMap((u) => ['G', 'L'].flatMap((f) => [['clear', f, u, 1, 5], ['clear', f, u, 1, 5, 'pole']])), ['kiosk', 'L', 14, 13, 3], ['mulberry', 'L', 19.4, 12.6, 0.8], ['mulberry', 'G', 5.6, 3, 1.1], ['scooter', 'G', 3.6, 1.1], ['orange', 'L', 8.6, 3.4, 0.8], ['orange', 'L', 13.6, 3.4, 0.8], ['planter', 'L', 3.4, 2.2]],
};

const stripes = (g, w, h) => { ground(g, w, h, '#33363a'); for (let k = 0; k < 4; k++) { const x = w * (0.03 + 0.245 * k), b = w * 0.21; (g.fillStyle = k === 1 ? '#17191b' : '#8d9296'), g.fillRect(x, h * 0.12, b, h * 0.88); if (k !== 1) for (let j = 0; j < 5; j++) (g.fillStyle = j % 2 ? '#d9dad6' : '#5f666b'), g.fillRect(x + (b * j) / 5, h * 0.14, b / 7, h * 0.86); } };
const teal = (text) => (g, w, h) => { ground(g, w, h, '#6fa9a3'); (g.fillStyle = '#4f8f3f'), g.beginPath(), g.moveTo(w * 0.08, h * 0.36), g.lineTo(w * 0.17, h * 0.2), g.lineTo(w * 0.26, h * 0.36), g.fill(); says(g, 'SYGRISIS', w * 0.6, h * 0.3, w * 0.55, 'plain', h * 0.13, '#eef4f1'); (g.fillStyle = 'rgba(238,244,241,.8)'); for (let k = 0; k < text; k++) g.fillRect(w * 0.12, h * (0.5 + 0.1 * k), w * (0.6 - 0.12 * (k % 2)), h * 0.035); (g.strokeStyle = '#dcdcd6'), (g.lineWidth = 6), g.strokeRect(3, 3, w - 6, h - 6); };
const MUD = 0xa39888, BAND = 0xd9d4c6;
const brown = {
  name: 'empedokleous-varnava brown', at: AT, seed: 3009, levels: 5, gf: 2.95, fh: 3.3, back: 0, first: 2, sun: true, paint: MUD, slab: [0.25, 0xb9b1a4],
  ring: [[7.2, 24.3, 1], [0.5, 54.1, 0], [-21.6, 50.2, 1], [-19.6, 38.4, 1], [4.2, 21, 1]],
  frames: { E: { wall: 0 }, B: { wall: 2 }, F: { wall: 3 }, C: { wall: 4 } },
  flats: { rail: 'bars', iron: 0xc2c0b8, cloth: 0x1f9474, stripes: false },
  storeys: { 3: [[2.8, 'blind'], [13.4, 'flats'], [24, 'flats'], [29.47, 'blind']], 4: [[4.5, 'blind']], 0: [[12, 'flats'], [24, 'flats'], [30.55, 'blind']] },
  plain: [['F', 0, 6.3, -0.8, 2.95, 0, 0x3a3c3e], ['F', 6.3, null, -0.8, 2.95, 0, 0xcfcabd, 0.2], ['C', 0, null, -0.8, 2.95, 0, 0x33343a], ['E', 0, 22, -0.8, 2.95, 0, 0xb3a998, 0.3], ['E', 22, null, -0.8, 2.95, 0, 0x33343a], ['B', 0, null, -0.8, 2.95, 0, 0xb3a998, 0.3],
    // the first floor has a few single windows, where the game makes panes from wall to wall
    ['F', 2.8, 24, 2.95, 5.98, 0.05, MUD]],
  panes: [
    ...up((y, k) => ['F', 0.5, 1.9, y, y + 3.2, 0.04, WINDOW, 0, 1, k], 4, 2.95, 3.3), ...up((y, k) => ['F', 24.8, 26.4, y, y + 3.2, 0.04, WINDOW, 0, 1, k], 4, 2.95, 3.3), ...up((y, k) => ['F', 27.3, 28.9, y, y + 3.2, 0.04, WINDOW, 0, 1, k], 4, 2.95, 3.3), ...up((y, k) => ['E', 26, 27.6, y, y + 3.2, 0.04, WINDOW, 0, 1, k], 4, 2.95, 3.3),
    ...[[4.6, 6], [6.6, 8.2], [14.5, 16], [18, 19.3], [19.7, 21]].map(([a, z]) => ['F', a, z, 2.95, 5.98, 0.09, WINDOW, 0, 1, 1]),
    ['F', 7.3, 9.4, 0, 2.2, 0.05, DOOR], ['F', 10.3, 12.6, 0, 2.6, 0.05, DOOR], ['F', 13.4, 16, 0.4, 2.2, 0.05, BIG, SMALL], ['F', 17, 18.2, 0, 2.4, 0.05, DOOR], ['F', 19.7, 20.5, 0.6, 2.3, 0.05, SHOP, SMALL], ['F', 26.4, 27.2, 0.8, 2.3, 0.05, SHOP, OFFICE],
  ],
  boxes: [
    ['F', 0, 29.47, 2.66, 2.93, 0, 0.1, BAND], ['C', 0, 4.5, 2.65, 2.92, 0, 0.1, BAND], ['E', 0, 30.55, 2.66, 2.93, 0, 0.1, BAND], ...hoop('C', 4.5, 1.1, 3.2, 0.85, 0x2f7a4c), ...hoop('F', 27.3, 1.8, 3.4, 0.85, 0x2f7a4c), ['C', 0.5, 4, 0.7, 2, 0, 0.05, 0xb9ad9b], ['E', 27, 30, 0.7, 2, 0, 0.05, 0xb9ad9b], ['E', 23, 26.4, 0.7, 2, 0, 0.05, 0xb9ad9b], ['C', 0, 4.5, -0.6, 0.3, 0, 0.07, 0xd0bfa0],
    ['F', 8.6, 14.1, 3.9, 4.1, 0, 1, 0xb9b1a4], ['F', 18.45, 19.45, 0, 2.5, 0, 0.12, 0xb5282a], ['F', 18.7, 19.2, 1, 1.7, 0.12, 0.16, 0x2a2d31],
    ['F', -0.2, 29.5, 16.15, 16.35, 0, 1.5, 0xc4bbab], ['C', 0, 4.5, 16.16, 16.34, 0, 1.4, 0xc4bbab], ['E', 0, 30.6, 16.15, 16.35, 0, 1.4, 0xc4bbab],
  ],
  rails: [['F', 0.2, 2.2, 2.98, 0.9, 0.35, 'bars', 0x4a4a48], ['F', 14.6, 17, 2.98, 0.9, 0.35, 'bars', 0x4a4a48], ['F', 19, 22.6, 2.98, 0.9, 0.35, 'bars', 0x4a4a48]],
  boards: [
    ['F', 0.1, 6.2, 0, 2.6, 0.06, 'empedokleous-varnava stripes'], ['F', 7.1, 9.8, 2.2, 2.62, 0.12, 'empedokleous-varnava barber', 0.15], ['F', 13.2, 16.3, 2.24, 2.62, 0.12, 'empedokleous-varnava keys', 0.15], ['F', 20.8, 23.2, 0.3, 2.5, 0.07, 'empedokleous-varnava teal'], ['F', 23.4, 26, 0.3, 2.5, 0.07, 'empedokleous-varnava teal'], ['F', 27.5, 29.2, 0, 2.5, 0.06, 'empedokleous-varnava gate'],
    ['F', 8.6, 14.1, 4.1, 5.1, 1.02, 'empedokleous-varnava leaves'],
  ],
  pictures: {
    'empedokleous-varnava stripes': [430, 184, stripes], 'empedokleous-varnava barber': plate(300, 46, '#e4e0d6', [['ΚΟΥΡΕΙΟ', 0.55, 'plain', 34, '#a8322e']]), 'empedokleous-varnava keys': [310, 38, (g, w, h) => { ground(g, w, h, '#e4e0d6'), scrawl(g, 14, h * 0.6, h * 0.55, '#a8322e', 27), scrawl(g, 150, h * 0.6, h * 0.55, '#a8322e', 29); }],
    'empedokleous-varnava teal': [240, 220, teal(4)], 'empedokleous-varnava gate': [120, 170, roller('#8b8378', '#645d54')],
    'empedokleous-varnava leaves': [440, 80, (g, w, h) => { ground(g, w, h, '#8e8e8b'); const r = dice(37); for (let k = 0; k < 110; k++) (g.fillStyle = k % 2 ? '#3b3c3e' : '#c3c3bf'), g.beginPath(), g.ellipse(w * r(), h * r(), 16, 4, 3 * r(), 0, 7), g.fill(); (g.fillStyle = '#6d6d6a'); for (let k = 0; k < 5; k++) g.fillRect((w * k) / 4 - 2, 0, 4, h); }],
  },
  glows: [['F', 14.7, 1.2, 2.4, 2, 1.6, 1]],
  street: [['clear', 'F', 7.5, 2.9, 1.5, 'tree'], ['clear', 'F', -2.5, 15.1, 2.5, 'tree'], ['pine', 'F', 4.6, 18.6, 1.3], ['pine', 'F', 10.3, 19.9, 1.3], ['pine', 'F', 7.6, 24, 1.1], ['mulberry', 'F', 20.3, 3.2, 1.1], ['mulberry', 'F', 12.1, 3.2, 0.6], ['mulberry', 'F', 4, 3.2, 0.7]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '21_31': { 5162: long }, '20_31': { 1074: yellow, 20279: bakery, 3009: brown } };
