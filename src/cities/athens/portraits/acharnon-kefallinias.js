// Αχαρνών with Κεφαλληνίας and Σωζοπόλεως. Measured on Mapillary 4981232851971983, 565305958172410, 1241175296688260, 3376462302585395 (sports shop), 1061903544399663, 510948077243780 (grill, office house),
// 1055622835045404, 730028025098151, 550805986662437 (pharmacy) and 602429921291847, all of April 2022.
// The map draws the two side streets several metres too narrow: the walls towards them stand 1.3 to 2 m further back here. Two shops bear the names of persons; their signs show the trade alone.
import { BIG, CLOTHES, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [-640, -2718];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const roller = (col, dark) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2.5); };
// All pictures of the corner together stay under 1.2 million pixels: what is no big sign is drawn smaller.
const less = (pictures) => Object.fromEntries(Object.entries(pictures).map(([k, [w, h, draw]]) => [k, [Math.round(w * 0.76), Math.round(h * 0.76), (g) => { g.save(), g.scale(0.76, 0.76), draw(g, w, h), g.restore(); }]]));
const dim = (g, w, h, a) => { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, `rgba(14,13,14,${a + 0.2})`), f.addColorStop(1, `rgba(14,13,14,${a})`), (g.fillStyle = f), g.fillRect(0, 0, w, h); };
const strokes = (g, x, y, w, rows, step, col, r) => { (g.fillStyle = col); for (let k = 0; k < rows; k++) for (let a = x; a < x + w - 4;) { const b = 4 + 12 * r(); g.fillRect(a, y + k * step, Math.min(b, x + w - a), step * 0.45), (a += b + 4); } };
const lattice = (g, w, h, y = 0) => { (g.strokeStyle = 'rgba(175,175,168,.55)'), (g.lineWidth = 1.3), g.beginPath(); for (let x = -h; x < w; x += 11) g.moveTo(x, y), g.lineTo(x + h, y + h), g.moveTo(x + h, y), g.lineTo(x, y + h); g.stroke(); };
const barred = (col, seed) => (g, w, h) => { ground(g, w, h, col); const r = dice(seed); for (let k = 0; k < 14; k++) (g.fillStyle = ['#4c4a45', '#6d675c', '#33393b'][k % 3]), g.fillRect(w * r(), h * (0.3 + 0.6 * r()), 16, 12); lattice(g, w, h); };
/** Crates and bags piled up before the mini market. */
function goods(g, w, h) {
  ground(g, w, h, '#17171a'); const r = dice(23), c = ['#a83a32', '#b8963a', '#3f6288', '#bdb6a6', '#a8683a', '#4f7a4c'];
  (g.fillStyle = '#e9efe9'), g.fillRect(w * 0.42, h * 0.07, w * 0.4, 5);
  for (let y = h * 0.16; y < h * 0.76; y += 15) for (let x = 0; x < w * 0.36; x += 12) (g.fillStyle = c[(r() * 6) | 0]), g.fillRect(x, y, 10, 12);
  for (let k = 0; k < 70; k++) (g.fillStyle = c[(r() * 6) | 0]), g.fillRect(w * (0.4 + 0.58 * r()), h * (0.2 + 0.5 * r()), 7, 9);
  for (let x = 0; x < w; x += 9) for (let y = h * 0.74; y < h * 0.92; y += 8) (g.fillStyle = c[((x / 40) | 0) % 6]), g.beginPath(), g.arc(x + 4, y + 4, 4.5, 0, 7), g.fill();
  (g.fillStyle = '#2b4f8c'), g.fillRect(0, h * 0.92, w, h * 0.08), dim(g, w, h, 0.32);
}
/** Shelves of shoes behind clear glass. */
function shoes(g, w, h) {
  ground(g, w, h, '#23262a'); const r = dice(5); (g.fillStyle = '#dfe6e6'), g.fillRect(w * 0.2, h * 0.05, w * 0.5, 4);
  for (let y = h * 0.2; y < h * 0.95; y += 19) { (g.fillStyle = '#74777a'), g.fillRect(4, y + 11, w - 8, 2); for (let x = 8; x < w - 16; x += 17) if (Math.abs(x / w - 0.52) > 0.1) (g.fillStyle = ['#d9dad8', '#15171a', '#a03a35', '#8a8f94', '#3c5a80'][(r() * 5) | 0]), g.beginPath(), g.ellipse(x + 7, y + 7, 7, 3.6, 0, 0, 7), g.fill(); }
  (g.fillStyle = '#d6d3c8'), g.fillRect(0, 0, w, 5), g.fillRect(0, 0, 6, h), g.fillRect(w - 6, 0, 6, h), g.fillRect(w * 0.49, 0, 4, h);
}
const sport = (wall) => (g, w, h) => {
  ground(g, w, h, wall); for (const [d, c] of [[3, '#6d1518'], [0, '#c3262b']]) says(g, 'Sport', w * 0.29 + d, h * 0.5 + d, w * 0.55, 'slab', h * 1.2, c, 800), says(g, 'mania', w * 0.79 + d, h * 0.62 + d, w * 0.4, 'brush', h * 0.95, c, 700);
};
const small = (back, col, seed) => (g, w, h) => { ground(g, w, h, back), strokes(g, w * 0.06, h * 0.2, w * 0.88, 2, h * 0.34, col, dice(seed)); };
const yellow = (g, w, h) => { ground(g, w, h, '#e3c51f'), strokes(g, 4, 6, w - 8, 14, h / 15, '#2c2a1c', dice(8)); };
const louvre = (g, w, h) => { ground(g, w, h, '#4a433b'); (g.fillStyle = '#8b8072'); for (let y = 4; y < h; y += 8) g.fillRect(4, y, w / 2 - 6, 4), g.fillRect(w / 2 + 2, y, w / 2 - 6, 4); };

const SPORT = 0xcfc9b8, UP = 0xc9b9a4, BROWN = 0x7a6857, WHITE = 0xe9e8e3;
const one = (f, u0, u1, floors, gf, fh) => floors.map((k) => [f, u0, u1, gf + fh * k, gf + fh * (k + 1) - 0.02, 0.04, WINDOW, 0, 1, k + 1]);
const mania = {
  name: 'acharnon-kefallinias sport', at: AT, seed: 23987, levels: 7, gf: 5.4, fh: 3.05, back: 1, first: 2, sun: true, paint: UP, slab: [0.22, 0xb5aa99], worn: 0.3,
  flats: { rail: 'bars', iron: 0x8c8982, cloth: 0x2d6a58, stripes: false },
  ring: [[-34.6, -0.1, 1], [-10.1, 2.2, 1], [-9.4, 18.3, 0], [-23.8, 17, 2], [-23.2, 10.6, 2], [-28.5, 10.1, 2], [-28.7, 12.1, 2], [-35.9, 11.4, 0]],
  frames: { N: { wall: 0 }, E: { wall: 1 } },
  storeys: { 0: [[5, 'flats'], [8, 'blind'], [16.6, 'flats'], [19.8, 'blind'], [24.61, 'flats']], 1: [[3.2, 'flats'], [6, 'blind'], [9.6, 'flats'], [12.4, 'blind'], [16.12, 'flats']] },
  plain: [['E', 0, 6.5, -0.8, 5.4, 0, 0x8f8470, 0.5], ['E', 6.5, null, -0.8, 5.4, 0, SPORT], ['N', 0, 7.6, -0.8, 5.4, 0, SPORT], ['N', 7.6, null, -0.8, 5.4, 0, BROWN, 0.6]],
  panes: [
    ['E', 6.7, 9.4, 4.2, 5.1, 0.05, BIG, OFFICE, 3], ['E', 9.9, 12.8, 4.2, 5.1, 0.05, BIG, OFFICE, 3], ['N', 14.7, 16.3, 0, 2.6, 0.05, DOOR],
    ...[8.9, 11.7, 14.8, 18, 21.2].map((u) => ['N', u, u + 1.1, 3.75, 5, 0.05, SHOP, 0]),
    ...one('E', 4.4, 5.7, [0, 1, 2, 3, 4], 5.4, 3.05), ...one('E', 10.4, 11.8, [0, 1, 2, 3, 4], 5.4, 3.05), ...one('N', 5.8, 7.2, [0, 1, 2, 3, 4], 5.4, 3.05), ...one('N', 17.5, 18.9, [0, 1, 2, 3, 4], 5.4, 3.05),
  ],
  boxes: [
    ['E', 0, 17.35, 5.13, 5.38, 0, 1.3, 0xb5aa99], ['N', -1.25, 24.6, 5.14, 5.37, 0, 1.9, 0xb5aa99],
    ['E', 0, 0.5, -0.8, 5.13, 0, 0.12, 0x9d927d], ['E', 1, 2.9, 3.35, 4.2, 0, 0.2, 0xa79b80], ['E', 3.3, 4.1, 3.65, 4.3, 0, 0.35, 0xc9c8c0], ['E', 6.4, 6.62, -0.8, 5.13, 0, 0.1, SPORT],
    ['N', 7, 7.7, 3.3, 4, 0, 0.4, 0xbab7ae], ['N', 7, 7.7, 4.15, 4.85, 0, 0.4, 0xbab7ae], ['N', 14.1, 14.6, -0.8, 3.3, 0, 0.2, 0xb3aa9b], ['N', 16.4, 17.2, -0.8, 3.3, 0, 0.2, 0xb3aa9b], ['N', 14.1, 17.2, 3.05, 3.4, 0, 0.6, 0x9a9082],
    ['N', 17, 17.7, 4.2, 4.75, 0, 0.35, 0xc4c1b7],
  ],
  rails: [['E', 0.05, 17.3, 5.38, 0.95, 1.26, 'bars', 0x9b978d], ['N', -1.2, 24.5, 5.37, 0.95, 1.86, 'bars', 0x9b978d]],
  cloths: [['E', 3.2, 6.3, 3.6, 1.1, 0.55, 0xd8dbe0], ['E', 6.1, 9.5, 11.25, 1.8, 1.4, 0x2b6656], ['E', 6.1, 9.5, 17.35, 1.4, 0.6, 0x3a705f], ['E', 10.2, 12.1, 11.1, 0.9, 0.6, 0x25614f], ['E', 12.6, 16, 17.35, 1.2, 0.3, 0x1f5648]],
  boards: [
    ['E', 9.8, 15.3, 3.12, 4.1, 0.09, 'sportE'], ['N', 0.7, 5.9, 3.12, 4.05, 0.09, 'sportE'],
    ['E', 6.75, 9.4, 0.15, 3, 0.05, 'shoes', 0.35], ['E', 9.8, 12.6, 0.15, 3, 0.05, 'shoes', 0.35], ['E', 13.1, 15.4, 0.15, 3, 0.05, 'shoes', 0.35], ['N', 1.3, 4.3, 0.15, 3, 0.05, 'shoes', 0.35], ['N', 5, 6.9, 0.15, 3, 0.05, 'shoes', 0.35],
    ['E', 0.8, 2.1, 0, 3.1, 0.05, 'net'], ['E', 2.1, 6.2, 0, 3.05, 0.06, 'goods', 0.4], ['E', 4.2, 6.3, 3.65, 4.25, 0.12, 'market', 0.2], ['E', 3.2, 6.3, 3.06, 3.59, 0, 'blue', 0, 'cloth'],
    ['E', 1.2, 2.7, 4.35, 5.05, 0.05, 'panels'], ['E', 4.4, 6.2, 4.35, 5.05, 0.05, 'panels'],
    ['N', 8.6, 11.2, 0, 2.7, 0.05, 'net'], ['N', 11.4, 13.9, 0, 2.7, 0.05, 'net'], ['N', 17.4, 19.7, 0, 2.7, 0.05, 'net'], ['N', 20.9, 23.5, 0, 2.7, 0.05, 'grey'],
    ['N', 8.6, 11.2, 2.8, 3.3, 0.15, 'pale'], ['N', 11.4, 13.9, 2.85, 3.35, 0.15, 'pink'], ['N', 17.4, 19.7, 2.8, 3.3, 0.15, 'pale'], ['N', 20.3, 20.8, 0.2, 2.9, 0.08, 'yellow'], ['N', 23.6, 24.1, 0.2, 2.9, 0.08, 'yellow'], ['N', 20.8, 22, 2.8, 3.55, 0.16, 'tag'],
  ],
  pictures: { sportE: [560, 100, sport('#cfc9b8')], ...less({
    shoes: [280, 285, shoes], goods: [410, 305, goods], net: [150, 200, barred('#25262a', 3)], grey: [150, 150, roller('#8c8b88', '#5d5c5a')],
    market: [210, 60, (g, w, h) => { ground(g, w, h, '#45407c'), says(g, 'MINI MARKET', w / 2, h * 0.35, w * 0.9, 'plain', 24, '#f0d9e6'), strokes(g, 14, h * 0.68, w - 28, 1, 18, '#d98c3a', dice(4)); }],
    blue: [186, 40, (g, w, h) => { ground(g, w, h, '#e3e6ea'); (g.fillStyle = '#27457c'); for (let x = 0; x < w; x += 12) g.fillRect(x, 0, 6, h); }],
    panels: [120, 56, (g, w, h) => ['#8b8266', '#56706c', '#a1977b', '#26272a'].forEach((c, k) => ((g.fillStyle = c), g.fillRect((k * w) / 4, 0, w / 4 - 3, h)))],
    pale: [180, 35, small('#d3cfc4', '#4a4a4c', 6)], pink: [180, 36, small('#c98f8c', '#efe4e0', 9)], yellow: [40, 200, yellow], tag: [100, 62, small('#a92b30', '#f1ece6', 12)],
  }) },
  glows: [['E', 4.4, 1.2, 3, 2, 2.2, 1.2], ['E', 11, 1.3, 2.8, 3.5, 1.8, 1.1], ['N', 3, 1.3, 2.8, 2.5, 1.8, 1]],
  street: [
    ['clear', 'E', 2.2, 5.3, 1.5, 'tree'], ['clear', 'E', -7.1, 5.4, 1.5, 'tree'], ['mulberry', 'E', 0.7, 4.4, 0.8], ['mulberry', 'E', 5.4, 4.4, 0.8], ['mulberry', 'E', -6.2, 4.4, 0.8],
    ['bollard', 'E', 2.7, 4.6], ['bollard', 'E', 4.2, 4.6],
  ],
};

const RED = 0xb3202a, LIGHT = 0xc6bba9;
function snack(g, w, h) {
  ground(g, w, h, '#1d1715'); (g.fillStyle = '#5a4030'), g.fillRect(0, h * 0.1, w, h * 0.35); (g.fillStyle = '#f3dba4'); for (let x = 20; x < w; x += 34) g.beginPath(), g.arc(x, h * 0.2, 5, 0, 7), g.fill();
  (g.fillStyle = '#b9c4c4'), g.fillRect(w * 0.2, h * 0.46, w * 0.8, h * 0.16); const r = dice(31); for (let k = 0; k < 26; k++) (g.fillStyle = ['#b9803c', '#d8b26a', '#8f4b2a'][k % 3]), g.fillRect(w * (0.22 + 0.74 * r()), h * (0.52 + 0.06 * r()), 13, 7);
  (g.fillStyle = '#bd2a2e'), g.fillRect(w * 0.2, h * 0.62, w * 0.8, h * 0.38), (g.fillStyle = '#8b1c20'), g.fillRect(w * 0.2, h * 0.92, w * 0.8, h * 0.08);
}
function phones(g, w, h) {
  ground(g, w, h, '#23282d'); const r = dice(14); for (let y = h * 0.14; y < h * 0.8; y += 17) for (let x = 6; x < w * 0.7; x += 13) (g.fillStyle = ['#d5dbe0', '#c23b53', '#39424b', '#5f8fae', '#1a1d20'][(r() * 5) | 0]), g.fillRect(x, y, 10, 13);
  (g.fillStyle = '#e8efef'), g.fillRect(0, h * 0.04, w, 5), (g.fillStyle = '#bfe05a'), g.beginPath(), g.arc(w * 0.62, h * 0.78, 12, 0, 7), g.fill(), (g.fillStyle = '#7e8a8d'), g.fillRect(w * 0.71, 0, 5, h), g.fillRect(0, h * 0.95, w, h * 0.05), dim(g, w, h, 0.35);
}
function travel(g, w, h) {
  ground(g, w, h, '#7fa6ad'), says(g, 'TRAVEL', w / 2, h * 0.09, w * 0.8, 'plain', h * 0.1, '#b3262c'); (g.fillStyle = '#9fc3c6'), g.fillRect(6, h * 0.18, w - 12, h * 0.79), (g.fillStyle = '#e9eeee');
  g.fillRect(w * 0.1, h * 0.62, w * 0.32, h * 0.3), g.fillRect(w * 0.55, h * 0.62, w * 0.36, h * 0.3), strokes(g, w * 0.13, h * 0.66, w * 0.26, 4, 13, '#b3363b', dice(2)), strokes(g, w * 0.58, h * 0.66, w * 0.3, 4, 13, '#3d6f94', dice(7)), (g.fillStyle = '#4c5a5e'), g.fillRect(w * 0.48, h * 0.18, 5, h * 0.8);
}
const dish = (g, x, y, a, r) => { (g.fillStyle = '#f2efe6'), g.beginPath(), g.ellipse(x, y, a, a * 0.62, 0, 0, 7), g.fill(); for (let k = 0; k < 9; k++) (g.fillStyle = ['#a8481f', '#d98a2b', '#5f8a35', '#7d2d17'][k % 4]), g.beginPath(), g.arc(x + a * (r() - 0.5), y + a * 0.6 * (r() - 0.5), a * 0.2, 0, 7), g.fill(); };
function grillSign(g, w, h) {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#ecc422'), f.addColorStop(1, '#f3dd55'), (g.fillStyle = f), g.fillRect(0, 0, w, h); const r = dice(19);
  says(g, 'ΨΗΤΟΠΩΛΕΙΟ', w * 0.57, h * 0.16, w * 0.8, 'slab', h * 0.22, '#a5261c', 800), says(g, 'Haleem', w * 0.85, h * 0.4, w * 0.22, 'plain', h * 0.1, '#7a2a18');
  (g.strokeStyle = '#4b2c12'), (g.lineWidth = 3), g.beginPath(); for (let k = 0; k < 7; k++) g.moveTo(w * (0.34 + 0.055 * k), h * 0.36), g.quadraticCurveTo(w * (0.36 + 0.055 * k), h * 0.5, w * (0.39 + 0.055 * k), h * 0.38); g.stroke();
  dish(g, w * 0.16, h * 0.5, w * 0.1, r); for (let k = 0; k < 5; k++) dish(g, w * (0.12 + 0.19 * k), h * 0.83, w * 0.085, r);
}
function grill(g, w, h) {
  ground(g, w, h, '#e5bf26'); const r = dice(41); for (const x of [0.07, 0.93]) for (let k = 0; k < 7; k++) dish(g, w * x, h * (0.12 + 0.13 * k), w * 0.055, r);
  (g.fillStyle = '#231d18'), g.fillRect(w * 0.16, h * 0.04, w * 0.68, h * 0.96), (g.fillStyle = '#e8e6de'), g.fillRect(w * 0.16, h * 0.2, w * 0.42, h * 0.5), (g.fillStyle = '#39413f'), g.fillRect(w * 0.19, h * 0.25, w * 0.16, h * 0.38), g.fillRect(w * 0.39, h * 0.25, w * 0.16, h * 0.38);
  (g.fillStyle = '#7da04a'), g.fillRect(w * 0.16, h * 0.7, w * 0.42, h * 0.3); for (let k = 0; k < 3; k++) dish(g, w * (0.24 + 0.13 * k), h * 0.84, w * 0.055, r); (g.fillStyle = '#e0a23a'), g.fillRect(w * 0.64, h * 0.4, w * 0.18, h * 0.12);
}
const grillHouse = {
  name: 'acharnon-kefallinias grill', at: AT, seed: 13370, levels: 7, gf: 5.4, fh: 3.1, back: 1, first: 1, sun: true, paint: LIGHT, slab: [0.22, 0xb9b2a5], worn: 0.3,
  flats: { rail: 'bars', iron: 0x9a968d, cloth: 0x2b6b50, stripes: false },
  ring: [[-9.8, -23.6, 1], [-9.6, -7.5, 1], [-29.5, -9.5, 0], [-27.9, -20.8, 2], [-19.4, -20.1, 2], [-19.4, -24.1, 0]],
  frames: { G: { wall: 0 }, K: { wall: 1 } },
  storeys: { 0: [[4.9, 'blind'], [10.4, 'flats'], [15.9, 'flats'], [16.1, 'blind']], 1: [[1.4, 'blind'], [4.6, 'flats'], [7.4, 'blind'], [13, 'flats'], [17.4, 'blind'], [20, 'flats']] },
  plain: [['G', 0, 4.6, -0.8, 5.4, 0, RED], ['G', 4.6, null, -0.8, 5.4, 0, 0x9d9484, 0.4], ['K', 0, 16.4, -0.8, 5.4, 0, 0x9c9282, 0.5], ['K', 16.4, null, -0.8, 5.4, 0, RED]],
  panes: [
    ...one('G', 1.6, 3.3, [0, 1, 2, 3, 4], 5.4, 3.1), ...one('K', 5.2, 6.7, [0, 1, 2, 3, 4], 5.4, 3.1), ...one('K', 14.5, 16, [0, 1, 2, 3, 4], 5.4, 3.1),
    ['K', 8.9, 10.8, 0, 2.7, 0.05, DOOR], ['K', 14.5, 16.2, 0.4, 2.9, 0.05, SHOP, SMALL], ['K', 1.9, 2.9, 3.6, 4.9, 0.05, SHOP, 0], ['K', 4.6, 5.6, 3.6, 4.9, 0.05, SHOP, 0], ['K', 9, 11.4, 3.7, 4.9, 0.05, BIG, 0, 2],
  ],
  boxes: [
    ['G', 0, 4.9, 5.13, 5.38, 0, 0.9, 0xb9b2a5], ['G', 0, 0.62, -0.8, 5.13, 0, 0.12, RED], ['G', 4.05, 4.6, -0.8, 5.13, 0, 0.12, RED], ['G', 0.62, 4.05, 4.95, 5.13, 0, 0.12, RED],
    ['G', 0.7, 8, 3.62, 3.72, 0, 1.3, 0x77756f], ['G', 4.9, 5.9, 3.75, 5, 0, 0.45, 0xcfccc2], ['G', 7, 7.9, 4.45, 5, 0, 0.35, 0xc2bfb4], ['G', 15.55, 16.1, -0.8, 5.13, 0, 0.1, 0xa8a090],
    ['K', 16.4, 17, -0.8, 5.4, 0, 0.12, RED], ['K', 19.35, 19.98, -0.8, 5.4, 0, 0.12, RED], ['K', 1.4, 7.4, 3.15, 3.35, 0, 0.8, 0x9a9184], ['K', 7.2, 7.9, 3.7, 4.3, 0, 0.35, 0xc2bfb4],
  ],
  rails: [['G', 0.05, 4.85, 5.38, 0.95, 0.86, 'bars', 0x9a968d], ['K', 1.45, 7.35, 3.35, 0.9, 0.76, 'bars', 0x6d6a63]],
  cloths: [
    ['G', 0.7, 4, 3.6, 1.3, 0.8, 0x4a4845], ['G', 8.3, 12.6, 5.05, 2, 1.45, 0x2b2f6e], ['G', 11.9, 15.6, 3.35, 1, 0.55, 0xd9ae22],
    ['G', 5.2, 9.6, 8.3, 1.8, 1.5, 0x26664a], ['G', 5.2, 9.6, 11.4, 1.7, 1.4, 0x2b6b50], ['G', 9, 15.6, 14.5, 1.9, 1.3, 0x2a7050], ['G', 9.8, 15.6, 17.6, 1.3, 0.35, 0x2a6b52], ['G', 5.2, 9.6, 20.7, 1, 0.3, 0x2a6b52], ['K', 1.6, 4.5, 8.3, 1.5, 1.2, 0x3b8463],
  ],
  boards: [
    ['G', 0.75, 3.95, 3.85, 4.9, 0.06, 'louvre'], ['G', 0.65, 4, 0, 3, 0.05, 'snack', 0.5], ['G', 0.1, 0.52, 1.3, 3.9, 0.15, 'oscar'], ['G', 4.7, 7.8, 0.05, 3.1, 0.05, 'phones', 0.45], ['G', 4.65, 7.85, 3.1, 3.6, 0.1, 'steel'], ['G', 6, 7.9, 3.75, 4.4, 0.05, 'louvre'],
    ['G', 7.9, 8.35, 0.05, 3.4, 0.08, 'strip'], ['G', 8.45, 11.3, 0.05, 3.6, 0.05, 'travel', 0.35], ['G', 11.9, 15.5, 3.4, 5.05, 0.12, 'grillSign', 0.4], ['G', 11.9, 15.5, 0, 2.8, 0.06, 'grill', 0.4],
    ['K', 1.7, 3.8, 0, 3, 0.06, 'gift', 0.12], ['K', 6, 8.6, 0, 2.6, 0.05, 'shut'], ['K', 5.9, 8.7, 2.65, 3.1, 0.12, 'studio'], ['K', 12, 14.2, 0.3, 2.4, 0.05, 'paper'], ['K', 17.05, 19.3, 0, 3, 0.05, 'snack', 0.5], ['K', 17.05, 19.3, 3.85, 4.9, 0.06, 'louvre'],
  ],
  pictures: { grillSign: [430, 200, grillSign], ...less({
    louvre: [200, 80, louvre], snack: [330, 290, snack], phones: [290, 285, phones], travel: [260, 320, travel],  grill: [340, 265, grill], shut: [150, 150, roller('#77746f', '#4c4a46')], studio: plate(250, 42, '#dcdad2', [['Art Studio', 0.54, 'slab', 32, '#33373b']]),
    oscar: [44, 270, (g, w, h) => { ground(g, w, h, '#b3202a'); [...'OSCAR'].forEach((c, k) => says(g, c, w / 2, h * (0.1 + 0.2 * k), w, 'plain', 46, '#2a1012')); }],
    steel: [60, 20, (g, w, h) => ground(g, w, h, '#5b7683')], strip: [44, 300, (g, w, h) => { ground(g, w, h, '#d9c98f'), strokes(g, 5, 12, w - 10, 17, 17, '#8b4a30', dice(77)); }],
    gift: [190, 270, (g, w, h) => { ground(g, w, h, '#2b2726'); const r = dice(9); for (let k = 0; k < 90; k++) (g.fillStyle = ['#c9c2b4', '#a33b3a', '#4f7f8d', '#d2a43c', '#6d9350'][k % 5]), g.fillRect(w * r(), h * (0.05 + 0.85 * r()), 14, 14); }],
    paper: [150, 140, (g, w, h) => { ground(g, w, h, '#aaa598'); const r = dice(15); for (let k = 0; k < 16; k++) (g.fillStyle = ['#e4e1d8', '#cfd6d8', '#d9cfae'][k % 3]), g.fillRect(w * 0.85 * r(), h * 0.8 * r(), 24, 32); }],
  }) },
  glows: [['G', 2.4, 1.2, 2.8, 2.4, 2, 1.2], ['G', 6.3, 1.2, 2.8, 2.2, 1.8, 1], ['G', 13.7, 1.2, 2.8, 2.4, 2, 1.1]],
  street: [
    ['orange', 'G', 12.6, 3.4, 0.6], ['planter', 'G', 14.2, 1.2], ['bollard', 'G', 1.6, 4.4], ['bollard', 'G', 10.6, 4.4], ['bollard', 'G', 13.4, 4.4], ['bollard', 'G', 15, 4.4],
  ],
};

const DARK = 0x4a4b50, STONE = 0xa59d8e, LEAF = 0x35b83c;
function rx(g, w, h) { ground(g, w, h, '#a9bdb4'); (g.fillStyle = '#2f8a63'), g.fillRect(w * 0.28, h * 0.3, w * 0.2, h * 0.07), g.fillRect(w * 0.345, h * 0.23, w * 0.07, h * 0.21); (g.fillStyle = '#d8dcd2'), g.fillRect(w * 0.06, h * 0.6, w * 0.24, h * 0.3), (g.fillStyle = '#c98f42'), g.fillRect(w * 0.66, h * 0.55, w * 0.26, h * 0.35), (g.fillStyle = '#33383a'), g.fillRect(w * 0.55, 0, 6, h), lattice(g, w, h); }
function vichy(g, w, h) {
  ground(g, w, h, '#3b3d40'); (g.fillStyle = '#a81f2c'), g.fillRect(w * 0.03, h * 0.18, w * 0.66, h * 0.78), (g.fillStyle = '#d9a08c'), g.fillRect(w * 0.07, h * 0.23, w * 0.27, h * 0.68), (g.fillStyle = '#e6e8e8'), g.fillRect(w * 0.34, h * 0.23, w * 0.31, h * 0.68), g.fillRect(w * 0.74, h * 0.3, w * 0.22, h * 0.6);
  says(g, 'VICHY', w * 0.495, h * 0.33, w * 0.26, 'plain', h * 0.08, '#2b2d31'), (g.fillStyle = '#b3202f'), g.fillRect(w * 0.4, h * 0.55, w * 0.19, h * 0.12), lattice(g, w, h);
}
function counter(g, w, h) { ground(g, w, h, '#20242c'); const r = dice(12); for (let k = 0; k < 7; k++) { const x = w * (0.02 + 0.14 * k); (g.fillStyle = ['#2f6d62', '#2a4f8f', '#e2e5e6', '#23407a', '#c9d6dd', '#3f7f57', '#e5e1da'][k]), g.fillRect(x, h * 0.2, w * 0.12, h * 0.72), strokes(g, x + 4, h * 0.3, w * 0.1, 3, 16, k % 3 === 2 ? '#a33' : '#dfe8ee', r); } lattice(g, w, h); }
function sky(g, w, h) {
  ground(g, w, h, '#c5cac9'); (g.fillStyle = '#7fa6bf'), g.fillRect(w * 0.45, h * 0.06, w * 0.5, h * 0.56), (g.fillStyle = '#b08d5c'); for (let k = 0; k < 8; k++) g.fillRect(w * (0.5 + 0.05 * k), h * (0.2 + 0.08 * (k % 3)), w * 0.035, h * 0.4);
  says(g, 'Sky Router', w * 0.24, h * 0.42, w * 0.38, 'brush', h * 0.24, '#2f5d86'), (g.fillStyle = '#c5402f'), g.beginPath(), g.moveTo(w * 0.1, h * 0.28), g.lineTo(w * 0.3, h * 0.12), g.lineTo(w * 0.17, h * 0.3), g.fill(), (g.fillStyle = '#e9ebea'), g.fillRect(w * 0.02, h * 0.7, w * 0.96, h * 0.25), strokes(g, w * 0.06, h * 0.76, w * 0.88, 1, 26, '#4c6a86', dice(6));
}
function skyline(g, w, h) {
  ground(g, w, h, '#2b3236'); (g.fillStyle = '#b8342d'), g.beginPath(), g.moveTo(w * 0.15, h * 0.3), g.lineTo(w * 0.62, h * 0.14), g.lineTo(w * 0.42, h * 0.3), g.fill(), (g.fillStyle = '#5f9cc4'), g.fillRect(0, h * 0.6, w, h * 0.36), (g.fillStyle = '#1f3a58');
  const r = dice(33); for (let x = w * 0.45; x < w; x += 12) { const a = h * (0.08 + 0.2 * r()); g.fillRect(x, h * 0.96 - a, 9, a); } says(g, 'Sky Router', w * 0.23, h * 0.75, w * 0.38, 'brush', h * 0.13, '#f0f4f6'), (g.fillStyle = '#d9d9d4'), g.fillRect(0, 0, w, 5), g.fillRect(0, h * 0.58, w, 4), g.fillRect(0, h * 0.96, w, h * 0.04);
}
function fuji(g, w, h) {
  ground(g, w, h, '#1f5a3d'); (g.fillStyle = '#e6e8e3'), g.fillRect(0, 0, w * 0.28, h), (g.fillStyle = '#c6262e'), g.beginPath(), g.moveTo(w * 0.04, h * 0.3), g.lineTo(w * 0.14, h * 0.1), g.lineTo(w * 0.25, h * 0.32), g.lineTo(w * 0.25, h * 0.7), g.lineTo(w * 0.14, h * 0.9), g.lineTo(w * 0.04, h * 0.7), g.fill(), says(g, 'FUJI', w * 0.145, h * 0.5, w * 0.16, 'plain', h * 0.24, '#fff', 800);
  says(g, 'FUJIFILM', w * 0.63, h * 0.25, w * 0.64, 'plain', h * 0.32, '#e9ece6', 800), says(g, 'Image Service', w * 0.68, h * 0.53, w * 0.5, 'plain', h * 0.2, '#e9ece6'), (g.fillStyle = '#17231d'), g.fillRect(w * 0.28, h * 0.68, w * 0.72, h * 0.32), says(g, 'Photo Artistic', w * 0.64, h * 0.84, w * 0.6, 'brush', h * 0.24, '#e9ece6');
}
const cross = (f, u, o, y) => [[f, u, u + 0.16, y, y + 1.35, o - 0.22, o + 0.22, LEAF], [f, u + 0.01, u + 0.15, y + 0.45, y + 0.9, o - 0.68, o + 0.68, LEAF], [f, u - 0.02, u + 0.18, y + 0.14, y + 1.21, o - 0.1, o + 0.1, 0x1d2a28], [f, u - 0.03, u + 0.19, y + 0.57, y + 0.78, o - 0.54, o + 0.54, 0x1d2a28]];
const pharmacy = {
  name: 'acharnon-kefallinias pharmacy', at: AT, seed: 22519, levels: 7, gf: 5.3, fh: 3, back: 1, first: 1, sun: true, paint: 0xb7ad9d, slab: [0.24, 0xaaa294], worn: 0.35,
  flats: { rail: 'bars', iron: 0xa5a298, cloth: 0x2c6e62, stripes: false },
  ring: [[35.2, 12, 0], [33.2, 20.1, 2], [25.9, 18.9, 2], [25.1, 21, 2], [19.9, 19.8, 2], [19.9, 17.1, 2], [17.9, 16.9, 2], [18.2, 21.4, 0], [9.8, 21.5, 1], [9.4, 7, 1]],
  frames: { W: { wall: 8 }, Z: { wall: 9 } },
  storeys: { 8: [[4.4, 'flats'], [7.8, 'blind'], [14.3, 'flats'], [14.5, 'blind']], 9: [[6.8, 'flats'], [13.6, 'flats'], [18, 'blind'], [26.28, 'flats']] },
  plain: [['W', 0, 7.7, -0.8, 5.3, 0, DARK], ['W', 7.7, null, -0.8, 5.3, 0, STONE, 0.3], ['Z', 0, 15.7, -0.8, 5.3, 0, 0x8b8579, 0.6], ['Z', 15.7, null, -0.8, 5.3, 0, DARK]],
  panes: [...one('W', 5.3, 6.8, [0, 1, 2, 3, 4], 5.3, 3), ...one('Z', 15.2, 16.8, [0, 1, 2, 3, 4], 5.3, 3), ['Z', 3.4, 5.6, 0, 2.7, 0.05, DOOR], ['Z', 0.5, 2.8, 0.3, 2.9, 0.05, SHOP, SMALL]],
  boxes: [
    ['W', 4.4, 7.8, 5.07, 5.29, 0, 1, 0xaaa294], ['Z', 13.6, 18, 5.07, 5.29, 0, 1, 0xaaa294],
    ['W', 0.85, 4.25, 3.1, 3.42, 0, 0.3, LEAF], ['W', 3.75, 4.25, -0.8, 3.1, 0, 0.3, LEAF], ['Z', 19.7, 26, 3.1, 3.42, 0, 0.3, LEAF], ['Z', 19.7, 20.35, -0.8, 3.1, 0, 0.3, LEAF],
    ['W', 7.65, 7.95, -0.8, 3.4, 0, 0.1, 0xd4d3cb], ['W', 11.05, 11.55, -0.8, 5.07, 0, 0.1, 0xc9c5b9], ['W', 11.6, 14, 3.35, 3.65, 0, 0.3, 0x2c6b45], ['W', 14.05, 14.45, -0.8, 1.3, 0, 0.08, 0x2f8f45],
    ['Z', 18.1, 19.2, 3.45, 4.15, 0.13, 0.5, 0xd0cec5], ['Z', 11.6, 12.5, -0.8, 5.07, 0, 0.15, 0x9b9486], ['Z', 6.2, 6.9, -0.8, 5.07, 0, 0.15, 0x9b9486],
    ...cross('W', 7.9, 1.75, 3.6), ...cross('Z', 17.4, 1.75, 3.6),
  ],
  rails: [['W', 4.45, 7.75, 5.29, 0.95, 0.96, 'bars', 0xa5a298], ['Z', 13.65, 17.95, 5.29, 0.95, 0.96, 'bars', 0xa5a298]],
  cloths: [
    ['W', 7.8, 11.2, 3.5, 0.9, 0.35, 0x23594f], ['W', 0.2, 4.3, 11.1, 1.7, 1.9, 0x24545c], ['W', 8, 14.2, 11.1, 1.8, 1.6, 0x27505a], ['W', 8, 14.2, 17.1, 1.4, 0.3, 0x2f7d68], ['W', 0.2, 4.3, 20.1, 1.4, 0.35, 0x37957c], ['W', 8, 14.2, 20.1, 1.5, 0.35, 0x37957c],
    ['Z', 5, 9, 11.1, 1.9, 1.3, 0x2f7f69], ['Z', 9.2, 13.4, 8.1, 1.9, 1.3, 0x2f7f69], ['Z', 18.3, 20.4, 8.1, 1.2, 1.9, 0x24705c], ['Z', 23.4, 26, 8.1, 1.2, 1.9, 0x24705c], ['Z', 15, 17, 10.9, 0.9, 0.6, 0x3c8f74],
  ],
  boards: [
    ['W', 0.05, 7.6, 3.45, 4.65, 0.12, 'signW', 0.3], ['Z', 15.8, 26.2, 3.45, 4.65, 0.12, 'signZ', 0.3], ['W', 0.95, 3.7, 0.1, 3.1, 0.05, 'rx', 0.15], ['W', 4.4, 7.25, 0.1, 3.3, 0.05, 'vichy', 0.12], ['Z', 16.2, 19.5, 0.1, 3.3, 0.05, 'vichy', 0.12], ['Z', 20.45, 25, 0.1, 3.05, 0.05, 'counter', 0.15],
    ['W', 7.85, 11, 3.6, 4.95, 0.12, 'sky', 0.15], ['W', 8.25, 11, 0.1, 3.15, 0.05, 'skyline', 0.3], ['W', 11.6, 14.1, 3.7, 4.7, 0.12, 'fuji', 0.15], ['W', 11.6, 14, 0, 3.35, 0.05, 'green'], ['W', 14.08, 14.42, 1.35, 3.4, 0.09, 'strip'],
    ['Z', 7.2, 10.3, 0.2, 2.8, 0.05, 'post'], ['Z', 12.8, 15.4, 0, 3.1, 0.05, 'steel'], ['Z', 12.6, 15.5, 3.3, 3.95, 0.1, 'blue'], ['Z', 7.3, 9.4, 3.2, 3.8, 0.1, 'pale'],
  ],
  pictures: { signW: [600, 95, (g, w, h) => { ground(g, w, h, '#d3682a'), says(g, 'φαρμακείο', w * 0.3, h * 0.48, w * 0.5, 'plain', h * 0.6, '#f3ede4'); }], signZ: [700, 81, (g, w, h) => { ground(g, w, h, '#d3682a'), says(g, 'φαρμακείο', w * 0.75, h * 0.48, w * 0.38, 'plain', h * 0.62, '#f3ede4'); }], ...less({
     
    rx: [240, 260, rx], vichy: [290, 300, vichy], counter: [390, 250, counter], sky: [310, 133, sky], skyline: [260, 288, skyline], fuji: [280, 112, fuji], green: [130, 180, roller('#24513c', '#15352a')], steel: [140, 160, roller('#7f7e7b', '#555452')],
    strip: [34, 200, (g, w, h) => { ground(g, w, h, '#d5d8d6'), strokes(g, 4, 6, w - 8, 14, 14, '#3f6f9a', dice(21)); }], post: [200, 170, (g, w, h) => { ground(g, w, h, '#77736b'); const r = dice(18); for (let k = 0; k < 18; k++) (g.fillStyle = ['#d8d6ce', '#c2c0b8', '#9c5450'][k % 3]), g.fillRect(w * 0.88 * r(), h * 0.8 * r(), 24, 32); }],
    blue: [180, 40, small('#2b3350', '#8b93ad', 3)], pale: [150, 42, small('#b9b8b0', '#5d5f6c', 5)],
  }) },
  glows: [['W', 3.5, 1.3, 3, 3, 1.8, 1], ['Z', 22, 1.3, 3, 3, 1.8, 1], ['W', 9.6, 1.2, 2.8, 1.8, 1.7, 0.9]],
  street: [['bench', 'Z', 21.5, 2.6, 0], ['bollard', 'W', 1.2, 4.2]],
};

const PILLAR = 0x8f8373, RIBBON = [0, 1, 2];
const stripes = (g, w, h) => { ground(g, w, h, '#ece4dc'); (g.fillStyle = '#b52f3a'); for (let x = 0; x < w; x += 14) g.fillRect(x, 0, 7, h); };
function cakes(g, w, h) {
  ground(g, w, h, '#3a261a'); const r = dice(27); (g.fillStyle = '#4d3222'), g.fillRect(0, h * 0.08, w, h * 0.35); for (let k = 0; k < 14; k++) (g.fillStyle = ['#e5c07a', '#d9d3c5', '#a5412c'][k % 3]), g.fillRect(w * r(), h * (0.14 + 0.2 * r()), 20, 16);
  for (const y of [0.46, 0.58]) { (g.fillStyle = '#dfe6e2'), g.fillRect(0, h * y, w, 4); for (let x = 6; x < w; x += 19) (g.fillStyle = ['#b9743a', '#e6d2a8', '#7b3b22', '#d8a14a'][(r() * 4) | 0]), g.fillRect(x, h * y + 11, 15, 10); }
  (g.fillStyle = '#6f4c33'), g.fillRect(0, h * 0.7, w, h * 0.26), (g.fillStyle = '#a2272c'), g.fillRect(w * 0.42, h * 0.7, w * 0.16, h * 0.26), (g.fillStyle = '#4c4038'); dim(g, w, h, 0.3), (g.fillStyle = '#4c4038'); for (const x of [0, 0.33, 0.66, 0.985]) g.fillRect(w * x, 0, 6, h);
}
const office = {
  name: 'acharnon-kefallinias office', at: AT, seed: 14904, levels: 6, gf: 5.6, fh: 3.2, back: 0, first: 9, sun: false, paint: WHITE, slab: [0.2, WHITE],
  ring: [[25, -26.1, 2], [24.8, -20.5, 2], [30.7, -20.1, 0], [28.8, -4, 1], [14.5, -6.9, 1], [14.1, -26.8, 0]],
  // the house of the map is the narrower fifth storey; the lower ones reach up to 4.9 m further to the corner
  frames: { S: { wall: 3, from: [0.97, 4.8], to: [15.56, 4.8] }, A: { wall: 4, from: [0, 0], to: [24.8, 0] } },
  storeys: { 3: [[14.59, 'blind']], 4: [[19.9, 'blind']] },
  plain: [['A', 0, null, -0.8, 5.6, 0, 0x4c4640], ['S', 0, 4.4, -0.8, 5.6, 0, PILLAR], ['S', 4.4, 9.2, -0.8, 5.6, 0, WHITE], ['S', 9.2, null, -0.8, 5.6, 0, 0x2f3f52]],
  panes: [
    ...RIBBON.flatMap((k) => [['A', 3.4, 12.3, 6.9 + 3.2 * k, 8 + 3.2 * k, 0.05, BIG, OFFICE, 8, k + 1], ['A', 13.6, 23.4, 6.9 + 3.2 * k, 8 + 3.2 * k, 0.05, BIG, OFFICE, 7, k + 1], ['S', 5.4, 7.2, 6.9 + 3.2 * k, 8 + 3.2 * k, 0.05, BIG, OFFICE, 2, k + 1]]),
    ...[21.3, 19, 16.6].flatMap((u, k) => [['A', 3.4, 12.3, 16.5 + 3.2 * k, 17.6 + 3.2 * k, 0.05, BIG, OFFICE, 8, k + 4], ['A', 13.6, u, 16.5 + 3.2 * k, 17.6 + 3.2 * k, 0.05, BIG, OFFICE, 5 - k, k + 4]]),
    ['S', 3, 4.6, 6.2, 15, 0.05, BIG, OFFICE, 2, 1], ['A', 4.5, 7.2, 0.1, 4, 0.05, BIG, CLOTHES], ['A', 8.1, 11, 0.1, 4, 0.05, BIG, CLOTHES], ['S', 5.3, 6.9, 0, 2.9, 0.05, DOOR],
  ],
  boxes: [
    // each of the three upper storeys ends a window sooner than the one below
    ['A', 19.8, 24.8, 5.6, 15.2, -5.5, 0, WHITE], ['S', 0.02, 9, 5.6, 15.22, -5, 0, WHITE], ['S', 9, 14.6, 5.32, 5.62, -5, 0, 0xb9b7b0], ['A', 19.8, 22.2, 15.2, 18.4, -9, 0, WHITE], ['A', 0, 17.6, 21.6, 24.9, -9, 0, WHITE],
    ['A', 0, 19.3, 5.3, 6.35, 0, 3, 0xe2e0d9], ['A', 19.3, 26.2, 5.3, 5.65, 0, 1.6, 0xe2e0d9], ['S', 0, 4.9, 5.31, 5.64, 0, 1.4, 0xe2e0d9], ['S', 4.9, 7.4, 4, 4.3, 0, 1, 0xe2e0d9],
    ...[[0, 0.4], [3.8, 4.5], [7.2, 8.1], [11, 11.5], [14.1, 15.2], [23.2, 24.8]].map(([a, z]) => ['A', a, z, -0.8, 5.3, 0, 0.3, PILLAR]), ['A', 11, 15.2, 3.75, 4.05, 0.3, 0.6, 0x8f2a2e], ['S', 0, 0.6, -0.8, 5.3, 0, 0.2, PILLAR], ['S', 2.6, 3.2, -0.8, 5.3, 0, 0.2, PILLAR],
    ['A', 10.2, 11, 4.5, 5.2, 0.3, 0.75, 0xc5c2b8], ['A', 14.6, 19.2, 6.6, 7.4, 2.6, 2.7, 0xdad9d4],
  ],
  cloths: [['A', 11.4, 19.4, 5.25, 2.6, 1.5, 0xb8605f], ['A', 19.5, 24.8, 5.2, 2.4, 1.5, 0xb8605f], ['S', 0.1, 4.4, 5.2, 1.7, 0.9, 0xb8605f]],
  boards: [
    ['A', 11.4, 19.4, 3.8, 5.2, 0, 'stripes', 0, 'cloth'], ['A', 19.5, 24.8, 3.75, 5.15, 0, 'stripes', 0, 'cloth'], ['S', 0.1, 4.4, 4.35, 5.15, 0, 'stripes', 0, 'cloth'],
    ['A', 11.4, 19.4, 3.45, 3.76, 2.62, 'stripes'], ['A', 19.5, 24.8, 3.4, 3.71, 2.42, 'stripes'], ['S', 0.1, 4.4, 3.98, 4.3, 1.72, 'stripes'],
    ['A', 0.4, 3.8, 0, 4.3, 0.05, 'garage'], ['A', 11.5, 14.1, 0.2, 3.7, 0.05, 'cakes', 0.5], ['A', 15.2, 19.2, 0.2, 3.7, 0.05, 'cakes', 0.5], ['A', 19.2, 23.2, 0.2, 3.7, 0.05, 'cakes', 0.5], ['A', 12.2, 15.1, 4.1, 4.8, 0.35, 'bread', 0.2],
    ['S', 0.6, 2.6, 0.4, 3.2, 0.05, 'cakes', 0.5], ['S', 0.6, 2.6, 3.3, 4.2, 0.1, 'oval', 0.25], ['S', 3.2, 4.4, 0.2, 3.2, 0.05, 'cakes', 0.3], ['S', 5, 7, 3.3, 3.95, 0.4, 'clinic', 0.2], ['S', 9.3, 12.3, 3.3, 5, 0.3, 'fuel', 0.3], ['S', 9.6, 14.2, 0, 3.2, 0.05, 'garage'], ['A', 14.7, 19.1, 6.65, 7.35, 2.75, 'society'],
  ],
  pictures: {  ...less({
    stripes: [560, 60, stripes], cakes: [320, 290, cakes], garage: [120, 150, (g, w, h) => { ground(g, w, h, '#1d1c1b'); (g.fillStyle = '#2a2927'); for (let x = 0; x < w; x += 15) g.fillRect(x, 0, 2, h); }], society: [300, 48, small('#e4e3de', '#54575c', 13)],
    bread: plate(300, 72, '#3f6468', [['Αρτοποιία', 0.5, 'slab', 50, '#d98a5a']]),
    oval: [220, 100, (g, w, h) => { ground(g, w, h, '#8f8373'); (g.fillStyle = '#7d1c22'), g.beginPath(), g.ellipse(w / 2, h / 2, w * 0.49, h * 0.46, 0, 0, 7), g.fill(), says(g, 'Αρτοποιία', w / 2, h * 0.52, w * 0.8, 'slab', 40, '#efe2cf'); }],
    clinic: plate(200, 65, '#e9ebea', [['ΕΟΠΥΥ', 0.62, 'plain', 36, '#2f6f86']]), fuel: [300, 170, (g, w, h) => { ground(g, w, h, '#1f7f9c'); (g.fillStyle = '#e6eeee'), g.fillRect(0, 0, w, h * 0.36), says(g, 'revoil', w * 0.58, h * 0.19, w * 0.6, 'plain', 50, '#1d6d88', 800), (g.fillStyle = '#69b83a'), g.beginPath(), g.arc(w * 0.17, h * 0.19, 18, 0, 7), g.fill(), g.fillRect(0, h * 0.42, w, h * 0.18), says(g, 'parking', w * 0.5, h * 0.77, w * 0.7, 'plain', 44, '#eef4f4'); }],
  }) },
  glows: [['A', 17.5, 1.4, 3, 4, 2.3, 1.3], ['S', 1.6, 1.2, 2.8, 1.8, 2, 1], ['A', 7.6, 1.2, 3.2, 3, 1.6, 0.9]],
  street: [
    ['clear', 'A', 8.5, 9.7, 1.5, 'tree'], ['mulberry', 'A', 7.6, 9, 0.7], ['plane', 'A', 11.2, 9.6, 0.8],
    ...[11.2, 14.6, 23.8].map((u) => ['planter', 'A', u, 1.1]), ['planter', 'S', 0.4, 1], ['planter', 'S', 2.9, 1], ['bollard', 'S', -0.6, 2.4],
  ],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '15_16': { 23987: mania, 13370: grillHouse, 22519: pharmacy, 14904: office } };
