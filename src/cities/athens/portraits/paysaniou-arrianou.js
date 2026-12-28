// Παυσανίου with Αρριανού in Παγκράτι. Measured on Mapillary 558325222636681, 551260363320034, 3991816151042991, 126841469884935, 4982671281842461, 5733714573360172 (May 2022),
// 993602924613343, 717573796072175 (March 2022), 158955136620090 and 1038064180142059 (February 2022, nearly dark: they only served for the south front of the salmon house).
// The photos put the walls up to 3 m behind those of the map: what they show is stretched on to the map's lengths, counted from the corner.
import { BIG, DOOR, OFFICE, PHARMACY, SHOP, SMALL, WINDOW, ground } from './draw.js';

const AT = [817, 510];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const slats = (col, dark, frame) => (g, w, h) => { ground(g, w, h, frame), (g.fillStyle = col), g.fillRect(5, 5, w - 10, h - 7), (g.fillStyle = dark); for (let y = 9; y < h - 3; y += 6) g.fillRect(5, y, w - 10, 2); };
const leaves = (g, w, h) => { ground(g, w, h, '#8d969a'); for (let k = 0; k < 4; k++) { const x = 4 + (k * (w - 6)) / 4, b = (w - 6) / 4 - 3; (g.fillStyle = '#a3acb0'), g.fillRect(x, 4, b, h - 8), (g.fillStyle = '#6a7378'); for (let y = 9; y < h * 0.62; y += 5) g.fillRect(x + 3, y, b - 6, 2); } };
const cooler = (g, w, h) => { ground(g, w, h, '#dcdad2'), (g.fillStyle = '#55585a'), g.beginPath(), g.arc(w * 0.62, h * 0.5, h * 0.38, 0, 7), g.fill(), (g.strokeStyle = '#a9aaa6'), (g.lineWidth = 2); for (let r = 0.1; r < 0.38; r += 0.09) g.beginPath(), g.arc(w * 0.62, h * 0.5, h * r, 0, 7), g.stroke(); };
const pierced = (g, w, h) => { ground(g, w, h, '#d9d6cb'), (g.fillStyle = '#34322f'); const n = 6, m = 4; for (let r = 0; r < n; r++) for (let c = 0; c < m; c++) { const tall = (r + c) % 2; g.fillRect((w * (c + (tall ? 0.32 : 0.12))) / m, (h * (r + (tall ? 0.14 : 0.32))) / n, (w * (tall ? 0.36 : 0.76)) / m, (h * (tall ? 0.72 : 0.36)) / n); } };
/** A wall with tags nobody can read. tags: [metres from the left, metres up, height, colour, letters]; wide, high: the wall in metres */
const tagged = (wall, seed, wide, high, tags) => (g, w, h) => {
  const r = dice(seed), m = w / wide; ground(g, w, h, wall); (g.lineCap = 'round'), (g.lineJoin = 'round');
  for (let k = 0; k < 26; k++) { const x = w * r(), a = m * (0.2 + 0.8 * r()), f = g.createLinearGradient(0, h, 0, h - m * (0.5 + 1.4 * r())); f.addColorStop(0, 'rgba(60,48,40,.2)'), f.addColorStop(1, 'rgba(60,48,40,0)'), (g.fillStyle = f), g.fillRect(x, 0, a, h); }
  for (const [u, y, tall, col, n] of tags) {
    let x = u * m; const b = h - (y / high) * h, t = tall * m; (g.strokeStyle = col), (g.lineWidth = Math.max(1.6, t * 0.1));
    for (let k = 0; k < n; k++) {
      const a = t * (0.35 + 0.4 * r()), up = b - t * (0.75 + 0.35 * r()), kind = Math.floor(r() * 5); g.beginPath();
      if (kind === 0) g.moveTo(x, b), g.lineTo(x + a * 0.5, up), g.lineTo(x + a, b);
      else if (kind === 1) g.ellipse(x + a / 2, (b + up) / 2, a / 2, (b - up) / 2, 0.2, 0.5, 6);
      else if (kind === 2) g.moveTo(x, up), g.lineTo(x + a * 0.1, b), g.moveTo(x, (b + up) / 2), g.lineTo(x + a, up), g.moveTo(x, (b + up) / 2), g.lineTo(x + a, b);
      else if (kind === 3) g.moveTo(x, up), g.lineTo(x + a, up), g.lineTo(x, b), g.lineTo(x + a * 1.2, b - t * 0.1);
      else g.moveTo(x, b), g.lineTo(x + a * 0.2, up), g.lineTo(x + a * 0.5, b - t * 0.3), g.lineTo(x + a * 0.8, up), g.lineTo(x + a, b);
      g.stroke(), (x += a + t * 0.14);
    }
    g.beginPath(), g.moveTo(u * m, b + t * 0.22), g.quadraticCurveTo((u * m + x) / 2, b + t * 0.05, x, b + t * 0.25), g.stroke();
  }
};
const street = (g, w, h) => { ground(g, w, h, '#24489a'), (g.fillStyle = '#e6ebf3'), g.fillRect(w * 0.12, h * 0.25, w * 0.76, h * 0.2), g.fillRect(w * 0.2, h * 0.62, w * 0.6, h * 0.12); };
const cabinet = (seed) => (g, w, h) => { tagged('#a3a49c', seed, 1.4, 1.35, [[0.15, 0.95, 0.24, '#3a3b3d', 5], [0.12, 0.55, 0.26, '#55585a', 4], [0.2, 0.18, 0.2, '#2c2d30', 6]])(g, w, h); (g.fillStyle = '#6f716b'), g.fillRect(w / 2 - 1, 0, 3, h), g.fillRect(0, 0, w, 4), g.fillRect(0, h - 5, w, 5); };
const wash = (g, w, h) => { ground(g, w, h, '#8f7d6c'), (g.fillStyle = '#2b4473'), g.fillRect(0, h * 0.06, w * 0.42, h * 0.75), (g.fillStyle = '#1c1f2b'), g.fillRect(w * 0.48, h * 0.05, w * 0.24, h * 0.9), g.fillRect(w * 0.76, h * 0.06, w * 0.22, h * 0.7); };
/** Glass behind bars, as every shop here has them. */
const barred = (back, bar, goods, from, to) => (g, w, h) => {
  ground(g, w, h, '#4b5355'); const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, back), f.addColorStop(1, '#15181a'), (g.fillStyle = f), g.fillRect(6, 6, w - 12, h - 10); const r = dice(9);
  for (let k = 0; k < 22; k++) (g.fillStyle = goods[k % goods.length]), g.fillRect(w * (0.05 + 0.82 * r()), h * (0.52 + 0.32 * r()), w * 0.045, h * 0.045);
  (g.fillStyle = 'rgba(200,215,220,.12)'), g.fillRect(w * 0.2, 6, w * 0.14, h - 10);
  (g.fillStyle = bar); for (let x = 8; x < w - 6; x += 11) g.fillRect(x, h * from, 3, h * (to - from)); g.fillRect(4, h * from, w - 8, 4), g.fillRect(4, h * to - 4, w - 8, 4), g.fillRect(4, h * (from + to) / 2, w - 8, 3);
};
const SHUT = { brown: [90, 90, slats('#5d3d2c', '#412a1e', '#d8d2c4')], beige: [90, 90, slats('#d0bd8e', '#ad9a6d', '#b89b83')], red: [80, 90, slats('#532525', '#3a1819', '#dccfae')] };
const cool = (f, u, y, o = 0.34) => [[f, u, u + 0.95, y, y + 0.65, 0.05, o, 0xd9d7cf]], coolFace = (f, u, y, o = 0.36) => [f, u + 0.02, u + 0.93, y + 0.02, y + 0.63, o, 'pa-ac'];

const TAUPE_ = '#8f7f70', PALE = 0xd9d3c6;
const taupe = {
  name: 'paysaniou-arrianou taupe', at: AT, seed: 10199, levels: 7, gf: 5.8, fh: 3, back: 2, first: 1, sun: true, paint: 0xb0a192, slab: [0.5, PALE], worn: 0.12,
  flats: { rail: 'bars', iron: 0xc3c6c4, cloth: 0x1f8060, stripes: false },
  ring: [[9.8, -15.5, 1], [-0.2, -9.2, 1], [-12.8, -29, 0], [-1.1, -36.4, 2], [0.3, -34.1, 2], [-1.3, -33.1, 0]],
  frames: { A: { wall: 0 }, B: { wall: 1 } },
  storeys: { 0: [[8, 'flats'], [11.82, 'blind']], 1: [[7.4, 'flats'], [14.8, 'flats'], [23.45, 'flats']] },
  plain: [['A', 0, null, -0.8, 5.8, 0, 0x8f7f70], ['B', 0, null, -0.8, 5.8, 0, 0x8f7f70, 0.1]],
  panes: [...[0, 1, 2, 3].map((k) => ['A', 8.8, 10.8, 5.8 + 3 * k, 8.78 + 3 * k, 0.04, WINDOW, 0, 1, k + 1]), ['B', 10.7, 12.1, 0, 2.9, 0.05, DOOR], ['B', 12.4, 14.4, 0, 2.9, 0.05, BIG, OFFICE]],
  boxes: [
    ['A', 0, 11.82, 1.78, 2.1, 0, 0.05, 0x958575], ['B', 0, 10.1, 1.78, 2.1, 0, 0.05, 0x958575], ['B', 15, 23.45, 1.78, 2.1, 0, 0.05, 0x958575],
    ['A', 3.6, 5.6, 1.8, 2.2, 0, 0.6, PALE], ['B', 16.3, 18.3, 1.8, 2.2, 0, 0.6, PALE], ['B', 21.1, 23.1, 1.8, 2.2, 0, 0.6, PALE],
    ['A', 6.9, 7.03, -0.4, 5.7, 0, 0.12, 0xe2e0d8], ['B', 14.85, 14.98, -0.4, 5.7, 0, 0.12, 0xe2e0d8], ['B', 10.1, 10.3, -0.8, 3.3, 0, 0.2, 0x8c8478], ['B', 10.3, 14.8, 3, 3.3, 0, 0.35, 0x8c8478],
    ...cool('A', 2.4, 3.7), ...cool('A', 5.75, 3.75), ...cool('A', 10.5, 3.1), ...cool('B', 1.2, 4.25), ...cool('B', 8.9, 4.1),
  ],
  rails: [['A', 3.6, 5.6, 2.2, 1, 0.56, 'bars', 0xc3c6c4], ['B', 16.3, 18.3, 2.2, 1, 0.56, 'bars', 0xc3c6c4], ['B', 21.1, 23.1, 2.2, 1, 0.56, 'bars', 0xc3c6c4]],
  boards: [
    ['A', 0.5, 2.1, 3.2, 4.85, 0.06, 'pa-brown'], ['A', 3.8, 5.4, 2.2, 4.85, 0.06, 'pa-brown'], ['A', 8.5, 9.95, 3.2, 4.75, 0.06, 'pa-brown'],
    ['A', 0.55, 2.1, 0.25, 1.6, 0.06, 'pa-leaves'], ['A', 3.75, 5.3, 0.25, 1.6, 0.06, 'pa-leaves'], ['A', 8.2, 9.7, 0.25, 1.6, 0.06, 'pa-leaves'],
    ['A', 0.02, 11.8, 0, 5.28, 0.03, 'pa-wall'], ['B', 15, 23.43, 0, 5.28, 0.03, 'pa-side'],
    ['B', 16.5, 18.1, 2.2, 4.85, 0.06, 'pa-brown'], ['B', 21.4, 22.9, 2.2, 4.85, 0.06, 'pa-brown'], ['B', 16.2, 17.7, 0.3, 1.65, 0.06, 'pa-brown'], ['B', 21.4, 22.9, 0.2, 1.6, 0.06, 'pa-brown'],
    ['B', 0.4, 1.9, 2.6, 4.15, 0.06, 'pa-brown'], ['B', 4.8, 6.3, 2.6, 4.1, 0.06, 'pa-brown'], ['B', 7.7, 9.2, 2.5, 4, 0.06, 'pa-brown'], ['B', 0.1, 1.6, 0.1, 1.5, 0.06, 'pa-leaves'], ['B', 4.6, 6, 0.2, 1.3, 0.06, 'pa-leaves'],
    ['B', 22.95, 23.4, 3.4, 3.72, 0.04, 'pa-street'], coolFace('A', 2.4, 3.7), coolFace('A', 5.75, 3.75), coolFace('A', 10.5, 3.1), coolFace('B', 1.2, 4.25), coolFace('B', 8.9, 4.1),
  ],
  pictures: {
    'pa-brown': SHUT.brown, 'pa-leaves': [90, 80, leaves], 'pa-ac': [90, 62, cooler], 'pa-street': [50, 35, street],
    'pa-wall': [660, 296, tagged(TAUPE_, 5, 11.78, 5.28, [[0.2, 2.4, 0.4, '#26272b', 6], [2.3, 1, 0.55, '#4a3f3c', 3], [5.6, 2.5, 0.35, '#26272b', 5], [5.7, 0.7, 0.3, '#2c2c30', 4], [6.95, 0.6, 0.8, '#b3332f', 2], [7.2, 2.4, 0.5, '#33343a', 5], [9.8, 0.8, 0.55, '#3a4c93', 4], [9.9, 2.35, 0.35, '#7f8fa6', 4]])],
    'pa-side': [470, 294, tagged(TAUPE_, 21, 8.43, 5.28, [[2.8, 1.2, 0.4, '#33343a', 5], [3.1, 0.6, 0.35, '#3f8a56', 4], [4.1, 0.9, 0.7, '#3a4c93', 3], [5.2, 0.5, 0.3, '#b3332f', 3], [5, 2.3, 0.28, '#26272b', 4], [7.95, 0.5, 0.3, '#26272b', 2]])],
  },
  street: [['bush', 'A', -0.2, 1.2, 0.9], ['orange', 'B', 8, 2, 0.6], ['orange', 'B', 15.6, 2, 0.65], ['orange', 'B', 21.1, 2, 0.55]],
};

const SALMON = 0xab998c, SALMON_ = '#a18d80', NEXT = 0xe0cda6;
const salmon = {
  name: 'paysaniou-arrianou salmon', at: AT, seed: 10187, levels: 6, gf: 4.4, fh: 3, back: 2, first: 1, sun: true, paint: SALMON, slab: [0.3, 0xcbb9a6], worn: 0.15,
  flats: { rail: 'bars', iron: 0x6d5a4c, cloth: 0x7d5442, stripes: false },
  ring: [[15.3, -6.3, 0], [26.3, 10.5, 0], [16.1, 17, 1], [5.2, 0.2, 1]],
  frames: { P: { wall: 2 }, R: { wall: 3 } },
  storeys: { 2: [[1.6, 'blind'], [6.6, 'flats'], [10, 'blind'], [20.02, 'flats']], 3: [[3.45, 'blind', { tint: NEXT }], [5.4, 'blind'], [9.8, 'flats'], [12.03, 'blind']] },
  plain: [['R', 0, 3.45, -0.8, 4.4, 0, NEXT], ['R', 3.45, null, -0.8, 4.4, 0, 0xa18d80], ['P', 0, 11.6, -0.8, 4.4, 0, 0x9d8a7d, 0.2], ['P', 11.6, null, -0.8, 4.4, 0, 0x5b5149, 0.4]],
  panes: [...[0, 1, 2].flatMap((k) => [['R', 3.8, 5.2, 4.4 + 3 * k, 7.38 + 3 * k, 0.04, WINDOW, 0, 1, k + 1], ['R', 0.6, 2.8, 4.4 + 3 * k, 7.38 + 3 * k, 0.04, WINDOW, 0, 1, k + 1], ['P', 7.5, 9.3, 4.4 + 3 * k, 7.38 + 3 * k, 0.04, WINDOW, 0, 1, k + 1]]), ['R', 0.3, 1.5, 0, 2.6, 0.05, DOOR], ['P', 12, 13.6, 0, 2.6, 0.05, DOOR]],
  boxes: [
    ['R', 3.42, 3.54, -0.4, 13.4, 0, 0.12, 0xd8d0c2], ['P', 0.1, 0.24, -0.4, 13.4, 0, 0.14, 0xe2dfd6],
    ['R', 4.2, 5.6, 1.86, 2, 0, 0.35, 0xcbb9a6], ['R', 6.6, 7.95, 1.7, 1.86, 0, 0.45, 0xcbb9a6], ['P', 0.3, 11.6, 1.55, 1.75, 0, 0.05, 0x98867a],
    ['R', 1.7, 3.4, 2.1, 2.3, 0, 0.8, 0xd9cdb2], ['R', 8.5, 9.95, -0.4, 1.4, 0.05, 0.5, 0xa3a49c], ['R', 10.9, 11.65, -0.4, 1.35, 0.05, 0.45, 0xa3a49c], ...cool('R', 5.55, 1.2),
    ...[14, 17, 19.6].map((u) => ['P', u, u + 0.4, -0.8, 4.4, 0, 0.15, 0xcfc8ba]),
  ],
  rails: [['R', 4.2, 5.6, 2, 0.55, 0.32, 'bars', 0x6e675f], ['R', 6.6, 7.95, 1.86, 0.95, 0.42, 'bars', 0x6e675f], ['R', 1.7, 3.4, 2.3, 0.85, 0.76, 'bars', 0x7d8286]],
  boards: [
    ['R', 4.4, 5.4, 2.02, 3.45, 0.06, 'pb-beige'], ['R', 6.8, 7.75, 1.88, 3.45, 0.06, 'pb-beige'], ['R', 4.3, 5.3, 0.3, 1.4, 0.06, 'pb-dull'], ['R', 6.75, 7.85, 0.3, 1.4, 0.06, 'pb-dull'], ['R', 6.55, 7.95, 2.05, 2.8, 0.48, 'pb-wash'],
    ['R', 3.56, 12, 0, 4.1, 0.03, 'pb-wall'],
    ['R', 8.52, 9.93, 0, 1.38, 0.52, 'pb-box1'], ['R', 10.92, 11.63, 0, 1.33, 0.47, 'pb-box2'], ['R', 11.3, 11.75, 2.02, 2.32, 0.05, 'pb-street'], coolFace('R', 5.55, 1.2),
    ['P', 1.6, 3.1, 2.1, 3.5, 0.06, 'pb-brown'], ['P', 1.8, 3, 0.2, 1.4, 0.06, 'pb-dull'], ['P', 5.3, 6.4, 2.9, 4.1, 0.06, 'pb-pierced'], ['P', 5.1, 6.2, 0.4, 1.5, 0.06, 'pb-pierced'], ['P', 9, 10.7, 2.2, 3.6, 0.06, 'pb-brown'], ['P', 14.5, 16.9, 0, 2.7, 0.06, 'pb-gate'], ['P', 17.5, 19.5, 0, 2.7, 0.06, 'pb-gate'],
  ],
  pictures: {
    'pb-beige': SHUT.beige, 'pb-brown': SHUT.brown, 'pa-ac': [90, 62, cooler], 'pb-street': [50, 35, street], 'pb-pierced': [110, 120, pierced], 'pb-wash': [120, 65, wash], 'pb-gate': [160, 180, slats('#6b675f', '#4e4b45', '#8c867b')],
    'pb-wall': [600, 292, tagged(SALMON_, 7, 8.44, 4.1, [[2.1, 2.8, 0.6, '#3f7f6a', 2], [5, 2.9, 0.42, '#3b322e', 5], [5.3, 2.35, 0.3, '#5f4f46', 4], [7, 2.9, 0.5, '#2f2a28', 3], [7.5, 2.65, 0.25, '#c0452f', 4], [6.4, 1.75, 0.35, '#2c2826', 7], [4.5, 1.7, 0.25, '#2c2826', 4]])], 'pb-dull': [80, 80, slats('#a58a66', '#89714f', '#a08a7a')],
    'pb-box1': [140, 135, cabinet(3)], 'pb-box2': [70, 130, cabinet(8)],
  },
  street: [['mulberry', 'R', 5.1, 2, 1.1], ['mulberry', 'P', 1.5, 2.2, 0.8], ['mulberry', 'P', 6.5, 2.2, 0.85]],
};

const CREAM = 0xe9dfc8, MARBLE = 0x66696a, WHITE = 0xe4e2dc;
const up = [3.7, 6.8, 9.9], RAIL = [0xe8e6e0, 0x8f867c, 0xe8e6e0];
const cream = {
  name: 'paysaniou-arrianou cream', at: AT, seed: 23350, levels: 5, gf: 3.7, fh: 3.1, back: 1, first: 1, sun: true, paint: CREAM, slab: [0.35, 0xe2dccf],
  flats: { rail: 'bars', iron: 0xe8e6e0, cloth: 0xd9d4c6, stripes: false },
  ring: [[-9.3, 19.1, 0], [-14.6, 9.8, 1], [-5, 3.5, 1], [1.4, 13.4, 0]],
  frames: { N: { wall: 1 }, E: { wall: 2 } },
  storeys: { 1: [[11.53, 'blind']], 2: [[11.74, 'blind']] },
  plain: [['N', 0, 8.9, -0.8, 3.7, 0, MARBLE], ['N', 8.9, null, -0.8, 3.7, 0, CREAM], ['E', 0, null, -0.8, 3.7, 0, MARBLE]],
  panes: [['N', 7, 8.4, 0, 2.6, 0.05, DOOR], ['N', 9.4, 11.1, 0.9, 2.5, 0.05, SHOP, SMALL], ['E', 5.95, 10.75, 0.35, 3.1, 0.05, BIG, PHARMACY, 3]],
  boxes: [
    ...up.flatMap((y) => [['N', 0, 10.6, y - 0.28, y + 0.08, 0, 1.2, 0xe2dccf], ['E', 0.6, 12.94, y - 0.28, y + 0.08, 0, 1.2, 0xe2dccf]]),
    ['N', 0, 0.4, -0.8, 3.68, 0, 0.12, 0x7b7f80], ['E', 10.9, 11.74, -0.8, 3.68, 0, 0.12, 0x7b7f80], ['N', 3.95, 4.45, -0.8, 3.4, 0, 0.12, 0x7b7f80], ['N', 6.45, 6.8, -0.8, 3.4, 0, 0.12, 0x7b7f80], ['E', 5.5, 5.85, -0.8, 3.4, 0, 0.12, 0x7b7f80], ['E', 2.6, 2.85, -0.8, 3.4, 0, 0.12, 0x7b7f80],
    ['E', 2.9, 5.45, 2.75, 3.3, 0, 0.1, 0x5c7538], ['E', 5.62, 5.7, 2.4, 3, 0.12, 0.72, 0x24282b], ['E', 5.61, 5.71, 2.62, 2.78, 0.2, 0.64, 0x1f3a31],
    ['N', 0.05, 0.35, 3, 3.3, 0.12, 0.3, 0xd6d4cc],
  ],
  rails: [...up.flatMap((y, k) => [['N', -1.15, 10.6, y + 0.08, 0.95, 1.14, 'bars', RAIL[k]], ['E', 0.6, 12.89, y + 0.08, 0.95, 1.14, 'bars', RAIL[k]]]), ['E', 5.95, 10.75, 0.05, 1.15, 0.12, 'bars', 0xcfcdc4], ['N', 0.6, 2.4, -0.1, 0.8, 2.3, 'bars', 0x6e7274], ['E', 8.4, 10.6, -0.1, 0.8, 2.3, 'bars', 0x6e7274]],
  cloths: [['E', 4.6, 11.7, 12.7, 1.5, 1.1, 0xd4d3cd], ['N', 0.1, 6, 12.7, 1.5, 1.1, 0xd4d3cd]],
  boards: [...up.flatMap((y) => [...[1, 2.7, 6, 8.6].map((u) => ['N', u, u + 1.05, y + 0.1, y + 2.35, 0.05, 'pc-red']), ...[1.7, 4.3, 7.4, 9.7].map((u) => ['E', u, u + 1.1, y + 0.1, y + 2.35, 0.05, 'pc-red'])]), ['N', 0.42, 3.93, 0.05, 3.2, 0.06, 'pc-shop', 0.06], ['N', 4.47, 6.43, 0.05, 3.2, 0.06, 'pc-side'], ['E', 2.87, 5.48, 0, 2.7, 0.06, 'pc-grille'], ['E', 0.15, 2.58, 0, 3.1, 0.06, 'pc-grille'], ['E', 11, 11.6, 1.2, 1.6, 0.14, 'pc-note']],
  pictures: {
    'pc-red': SHUT.red, 'pc-shop': [350, 315, barred('#39444a', '#a9b0b1', ['#4f322b', '#5f594c', '#48555a', '#5d3a2c'], 0.03, 0.36)], 'pc-side': [196, 300, barred('#4a5355', '#8f9697', ['#59666a', '#73807f'], 0.05, 0.42)], 'pc-grille': [240, 260, barred('#3c3a36', '#aaa290', ['#6d3a30', '#59524a'], 0.04, 0.97)],
    'pc-note': [60, 40, (g, w, h) => { ground(g, w, h, '#e3ddb4'), (g.fillStyle = '#77745f'); for (const y of [0.25, 0.5, 0.72]) g.fillRect(w * 0.15, h * y, w * 0.7, 3); }],
  },
  street: [['orange', 'E', 7.5, 2, 0.8], ['mulberry', 'E', 2, 2.1, 0.85], ['palm', 'N', 8.8, 1.4, 0.45]],
  glows: [['E', 8.3, 1.2, 3, 2.4, 1.8, 1]],
};

const BUFF = 0xe5d8b8, PIER = 0xd8cbad, BROWN = 0x52281f;
const LONG = 26.4, bay = (LONG - 0.45) / 7, piers = Array.from({ length: 8 }, (_, k) => k * bay);
const arcade = {
  name: 'paysaniou-arrianou arcade', at: AT, seed: 27330, levels: 5, gf: 4.7, fh: 3, back: 0, first: 1, sun: true, paint: BUFF, slab: [0.3, 0xddd2b8], worn: 0.2,
  flats: { rail: 'bars', iron: 0xdcdcd6, cloth: 0xb98f6a, stripes: false },
  // the map has notches of less than a metre in both street fronts: the photos show straight walls
  ring: [[-23.4, 7.8, 0], [-27.2, 2, 2], [-25.6, 1, 2], [-28, -2.6, 2], [-23.3, -5.6, 2], [-26, -9.8, 2], [-31.1, -6.5, 0], [-36.6, -15, 2], [-22, -24.4, 1], [-8.2, -1.9, 1]],
  frames: { T: { wall: 7 }, W: { wall: 8 }, S: { wall: 9 }, A: { wall: 8, from: [0, -2.4], to: [LONG, -2.4] }, near: { wall: 8, from: [0, 0], to: [0, -2.4] }, far: { wall: 8, from: [LONG, -2.4], to: [LONG, 0] } },
  storeys: { 7: [[3.8, 'blind'], [10.4, 'flats'], [17.37, 'flats']], 8: [[1.6, 'blind'], [9.8, 'flats'], [18, 'flats'], [26.39, 'flats']], 9: [[6, 'flats'], [12.4, 'flats'], [18.03, 'blind']] },
  plain: [['T', 0, null, -0.8, 4.7, 0, BUFF], ['S', 0, null, -0.8, 4.7, 0, BUFF], ['A', 0, null, -0.8, 4.7, 0, 0xd9c795], ['near', 0, null, -0.8, 4.7, 0, PIER], ['far', 0, null, -0.8, 4.7, 0, PIER]],
  panes: [['T', 4.5, 9.9, 0.7, 3.4, 0.05, SHOP, SMALL, 3], ['T', 10.7, 12.4, 0.7, 3.3, 0.05, SHOP, SMALL], ['T', 14, 15.2, 0, 2.5, 0.05, DOOR], ['S', 8.2, 9.6, 0, 2.6, 0.05, DOOR],
    ['A', 15.6, 18.4, 0, 1.9, 0.05, BIG, SMALL, 2], ['A', 19.2, 22, 0, 1.9, 0.05, BIG, SMALL, 2], ['A', 23, 25.8, 0, 1.9, 0.05, BIG, OFFICE, 2]],
  boxes: [
    ...piers.map((u, k) => ['W', u + (k ? 0 : 0.01), u + (k === 7 ? 0.44 : 0.45), -0.8, 4.69, -2.38, 0, PIER]),
    ['W', 0.46, LONG - 0.46, 1.95, 2.2, -2.39, -0.12, 0xcdbf9e], ['W', 0.46, LONG - 0.46, 2.82, 3, -0.3, -0.18, BROWN], ['W', 0.46, LONG - 0.46, 2.38, 2.54, -0.3, -0.18, BROWN],
    ...piers.slice(0, 7).flatMap((u) => [1.4, 2.6].map((d) => ['W', u + d, u + d + 0.09, 2.2, 3.02, -0.17, -0.11, WHITE])),
    ...[0.9, 8.4, 23.2].flatMap((u) => cool('A', u, 3.6, 0.4)), ['S', 17.4, 17.52, -0.4, 16.6, 0, 0.12, 0xe2dccb],
  ],
  floors: [['W', [[0, 0], [LONG, 0], [LONG, -2.42], [0, -2.42]], 4.67, false, 0xd3c6a6]],
  boards: [
    ...piers.slice(0, 7).map((u) => ['A', u + 2, u + 3.2, 2.2, 4.15, 0.06, 'pd-red']), ...[0.9, 8.4, 23.2].map((u) => coolFace('A', u, 3.6, 0.42)),
    ...piers.slice(0, 3).map((u) => ['A', u + 0.7, u + 3.4, 0, 1.9, 0.06, 'pd-dark']), ['A', piers[3] + 0.6, piers[3] + 3.5, 0, 1.9, 0.06, 'pd-plum'],
    ['S', 2, 3.4, 1.4, 2.9, 0.06, 'pd-white'], ['S', 5.2, 6.6, 1.4, 2.9, 0.06, 'pd-white'], ['S', 11.2, 12.6, 1.4, 2.9, 0.06, 'pd-white'], ['S', 14.2, 16.8, 0.6, 1.9, 0.03, 'pd-tag'], ['S', 17.55, 17.98, 2.9, 3.2, 0.04, 'pd-street'],
  ],
  pictures: {
    'pd-red': SHUT.red, 'pa-ac': [90, 62, cooler], 'pd-street': [50, 35, street], 'pd-white': [90, 90, slats('#dcdad2', '#b7b5ad', '#c9bd9e')],
    'pd-dark': [220, 150, barred('#3a3d3c', '#74746c', ['#4a4943', '#5b5a50'], 0.05, 0.96)], 'pd-plum': [220, 145, slats('#3c1a27', '#29101a', '#7a7568')], 'pd-tag': [220, 110, tagged('#dccfb0', 27, 2.6, 1.3, [[0.2, 0.6, 0.45, '#3b3a3c', 4], [1.4, 0.4, 0.35, '#a8473a', 4]])],
  },
  // the first one stands at the corner opposite: that house belongs to the next piece of the map, the tree to this one
  street: [['mulberry', 'W', 0.14, 10.96, 1.1], ['mulberry', 'W', 4, 1.6, 1], ['mulberry', 'W', 11.4, 2, 0.6], ['pine', 'W', 15.8, 2, 0.8], ['mulberry', 'W', 20.3, 2, 0.6], ['planter', 'T', 7, 0.7], ['planter', 'T', 10.3, 0.7]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '21_28': { 10199: taupe }, '21_29': { 10187: salmon, 23350: cream, 27330: arcade } };
