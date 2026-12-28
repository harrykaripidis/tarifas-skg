// Μενάνδρου with Σατωβριάνδου. Measured on Mapillary 1155269948348609, 164230979336298, 676917030252234, 127074993263399, 104299432226739, 522191389536203 (April 2022), 624592899196763, 405691958384900 and 164959489511149 (August 2022).
// The map has a block of flats on the south-west corner; the photographs show the walled yard behind the National Theatre there, so that house is only the red back of the theatre, on the far line of the plot, with the wall of the yard before it.
import { BIG, CAFE, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [-792, -1099];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
/** Tags as they are on every shutter here, not to be read. */
const tags = (g, x, y, w, h, n, cols, seed, thick = 4) => {
  const r = dice(seed); g.lineCap = 'round';
  for (let k = 0; k < n; k++) {
    let a = x + w * r() * 0.85, b = y + h * (0.15 + 0.7 * r()); const s = h * (0.1 + 0.16 * r());
    (g.strokeStyle = cols[k % cols.length]), (g.lineWidth = thick * (0.6 + 0.8 * r())), g.beginPath(), g.moveTo(a, b);
    for (let i = 0; i < 6; i++) g.quadraticCurveTo(a + s * (r() - 0.2), b + s * 2 * (r() - 0.5), (a += s * 0.55 * r() + s * 0.1), b + s * 2 * (r() - 0.5));
    g.stroke();
  }
};
const shutter = (col, dark, seed, cols, edge) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += 6) g.fillRect(0, y, w, 2); tags(g, 0, h * 0.25, w, h * 0.7, 9, cols, seed, 5); if (edge) (g.strokeStyle = edge), (g.lineWidth = 11), g.strokeRect(0, 0, w, h); };
const lattice = (g, w, h) => { ground(g, w, h, '#1c0f0d'); (g.strokeStyle = '#4a221d'), (g.lineWidth = 3), g.beginPath(); for (let x = -h; x < w; x += 11) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h); g.stroke(), (g.lineWidth = 9), g.strokeRect(0, 0, w, h); };

const BROWN = 0xa8927a, POST = 0xc4b49a;
const six = [0, 1, 2, 3, 4, 5];
const up = (k) => 4.8 + 2.95 * k;
const prova = {
  name: 'menandrou-satovriandou prova', at: AT, seed: 7150, levels: 8, gf: 4.8, fh: 2.95, back: 1, first: 1, paint: BROWN, slab: [0.18, 0xb8a892], worn: 0.4, flats: { rail: 'bars', iron: 0x8d867a, cloth: 0x8fa3a0 },
  ring: [[-2.9, -13.7, 1], [-4.72, -5.13, 1], [-5.89, -5.38, 1], [-6.35, -3.33, 1], [-8.32, -3.68, 1], [-8.54, -2.5, 1], [-22.1, -5.1, 0], [-19.5, -18.3, 2], [-17.3, -17.6, 0]],
  frames: { E: { wall: 0 }, F: { wall: 1 }, G: { wall: 2 }, H: { wall: 3 }, I: { wall: 4 }, S: { wall: 5 } },
  storeys: { 0: [[3.5, 'blind'], [6.4, 'flats'], [8.76, 'blind']], 1: [[1.2, 'blind']], 2: [[2.1, 'blind']], 3: [[2, 'blind']], 4: [[1.2, 'blind']], 5: [[0.5, 'blind'], [7, 'flats'], [13.3, 'flats'], [13.8, 'blind']] },
  plain: [['E', 0, null, -0.8, 4.8, 0, 0x8d7d69], ['F', 0, null, -0.8, 4.8, 0, 0x8d7d69], ['G', 0, null, -0.8, 4.8, 0, 0x5e5147], ['H', 0, null, -0.8, 4.8, 0, 0x5e5147], ['I', 0, null, -0.8, 4.8, 0, 0x8d7d69], ['S', 0, null, -0.8, 4.8, 0, 0x8d7d69]],
  panes: [
    ...six.flatMap((k) => [['E', 0.9, 3.4, up(k) + 0.02, up(k) + 2.93, 0.04, WINDOW, 0, 1, k + 1], ['G', 0.05, 2.05, up(k) + 0.02, up(k) + 2.93, 0.04, WINDOW, 0, 1, k + 1], ['H', 0.05, 1.95, up(k) + 0.02, up(k) + 2.93, 0.04, WINDOW, 0, 1, k + 1]]),
    ['E', 1.8, 3.7, 1, 2.7, 0.04, BIG, CAFE], ['E', 4.3, 6, 1, 2.7, 0.04, BIG, CAFE], ['E', 1.8, 3.7, 3.1, 4.4, 0.04, BIG, CAFE], ['E', 4.3, 6, 3.1, 4.4, 0.04, BIG, CAFE], ['E', 6.75, 8.5, 0.1, 2.7, 0.04, BIG, OFFICE], ['E', 6.75, 8.5, 3.2, 4.4, 0.04, BIG, OFFICE],
    ['G', 0.2, 1.9, 0, 2.8, 0.04, SHOP, CAFE], ['H', 0.2, 1.8, 0, 2.8, 0.04, SHOP, CAFE], ['S', 0.8, 2, 0, 2.6, 0.04, DOOR],
    ...[[5.6, 7.8], [8.5, 10.6], [11.3, 13.4]].flatMap(([a, z]) => [['S', a, z, 1, 2.7, 0.04, BIG, CAFE], ['S', a, z, 3.1, 4.4, 0.04, BIG, CAFE]]), ['S', 3, 4.9, 1, 2.7, 0.04, BIG, CAFE],
  ],
  boxes: [
    ...[[1.25, 1.7], [3.8, 4.2], [6.15, 6.6]].map(([a, z]) => ['E', a, z, -0.8, 4.78, 0, 0.3, POST]), ...[[2.5, 2.9], [5, 5.45], [7.9, 8.35], [10.7, 11.15], [13.4, 13.8]].map(([a, z]) => ['S', a, z, -0.8, 4.78, 0, 0.3, POST]),
    ['S', 13.8 + 2.75, 13.8 + 3.2, -0.8, 4.6, -0.45, 0, POST],
    ['S', 2.9, 13.4, 2.78, 2.95, 0, 0.9, 0xcfc8ba], ['E', 1.7, 6.15, 2.8, 2.95, 0, 0.35, 0xcfc8ba],
    ['S', 13.8, 17, 3.5, 4.05, -0.12, 0.02, 0xb9b3a8], ['E', -3.2, 0, 3.5, 4.05, -0.12, 0.02, 0xb9b3a8],
    ...six.filter((k) => k).map((k) => ['E', 4.9, 5.7, up(k) + 1.9, up(k) + 2.4, 0, 0.3, 0xd6d3cb]),
    ['E', 0, 8.76, 22.3, 22.52, 0, 0.7, 0xb8a892], ['S', 0, 13.8, 22.31, 22.51, 0, 0.7, 0xb8a892],
  ],
  floors: [['S', [[13.8, 0.02], [17, 0.02], [17, -1.25], [13.8, -1.25]], 4.7, false, 0x9b8b76]],
  cloths: [['S', 13.9, 16.9, 3.45, 1.4, 0.8, 0x4a4b4d]],
  boards: [['S', 13.85, 16.95, 3.52, 4.03, 0.05, 'prova', 0.15], ['E', -3.15, -0.05, 3.52, 4.03, 0.05, 'prova', 0.15], ['E', 3.8, 4.2, 0.9, 2.7, 0.33, 'tall'], ['S', 13.42, 13.78, 0.9, 2.7, 0.33, 'tall'],
    ['E', 1.7, 3.8, 0, 1, 0.2, 'lattice'], ['E', 4.2, 6.15, 0, 1, 0.2, 'lattice'], ['S', 2.9, 5, 0, 1, 0.2, 'lattice'], ['S', 5.45, 7.9, 0, 1, 0.2, 'lattice'], ['S', 8.35, 10.7, 0, 1, 0.2, 'lattice'], ['S', 11.15, 13.4, 0, 1, 0.2, 'lattice']],
  pictures: {
    prova: [330, 54, (g, w, h) => { ground(g, w, h, '#b9b3a8'), says(g, 'P R O V A', w * 0.4, h * 0.54, w * 0.6, 'slab', h * 0.62, '#4a4038'), says(g, 'café', w * 0.85, h * 0.56, w * 0.2, 'brush', h * 0.56, '#4a4038'); }],
    tall: [48, 210, (g, w, h) => { ground(g, w, h, '#c4b49a'); [...'PROVA'].forEach((c, k) => says(g, c, w / 2, h * (0.12 + 0.19 * k), w, 'slab', 34, '#3b322b')); }], lattice: [220, 100, lattice],
  },
  street: [['mulberry', 'E', 0.6, 1.9, 0.6], ['mulberry', 'E', 6.9, 2.1, 0.55], ['mulberry', 'S', 6.8, 2.2, 0.75], ['mulberry', 'S', 9.8, 2.2, 0.75], ['mulberry', 'S', 13.2, 2.2, 0.8], ['bollard', 'E', 5.8, 2.5], ['bollard', 'E', 7.6, 2.5]],
  glows: [['S', 9.5, 1.2, 3, 2.8, 1.8, 1], ['E', 3.8, 1.2, 3, 2.4, 1.8, 1]],
};

const CREAM = 0xd3ccba, CONC = 0xa9a294, PINK = 0xc4287c;
const five = [0, 1, 2, 3, 4];
const top = (k) => 5.4 + 3.3 * k;
function euro(g, w, h) {
  ground(g, w, h, PINK_); says(g, 'EURO MOBILE', w * 0.25, h * 0.25, w * 0.46, 'plain', h * 0.32, '#fff', 800), says(g, '& MULTI SERVICES', w * 0.25, h * 0.56, w * 0.46, 'plain', h * 0.26, '#fff', 800);
  says(g, 'يورو موبائل', w * 0.76, h * 0.25, w * 0.3, 'plain', h * 0.3, '#fff'), says(g, 'ملٹی سروسز', w * 0.76, h * 0.56, w * 0.3, 'plain', h * 0.26, '#fff');
  (g.fillStyle = '#e9e6e6'), g.fillRect(w * 0.53, h * 0.12, w * 0.06, h * 0.5), (g.fillStyle = '#444a66'), g.fillRect(w * 0.54, h * 0.17, w * 0.04, h * 0.4);
  (g.fillStyle = '#f3eef0'), g.fillRect(0, h * 0.75, w, h * 0.25), says(g, 'ΚΙΝΗΤΑ - LAPTOP - TABLET - ΠΩΛΗΣΕΙΣ & SERVICE', w / 2, h * 0.88, w * 0.94, 'plain', h * 0.15, '#7d1f52');
}
const PINK_ = '#c4287c';
function wares(g, w, h) {
  ground(g, w, h, '#d9d6d2'); const r = dice(9), b = w / 6;
  for (let k = 0; k < 6; k++) {
    (g.fillStyle = k === 0 ? '#dfb23a' : k === 1 ? PINK_ : '#23262b'), g.fillRect(k * b + 5, 8, b - 10, h - 24);
    if (k > 1) for (let i = 0; i < 24; i++) (g.fillStyle = ['#e8e8ea', '#4d7fae', '#c9364c', '#d9c25a'][(i + k) % 4]), g.fillRect(k * b + 10 + (i % 4) * (b - 22) / 4, 20 + ((i / 4) | 0) * h * 0.13, 9 + 6 * r(), 13);
    else for (let i = 0; i < 9; i++) (g.fillStyle = k ? '#efe3ea' : '#f6f0df'), g.fillRect(k * b + 12 + (i % 3) * (b - 24) / 3, h * 0.3 + ((i / 3) | 0) * h * 0.2, b * 0.2, h * 0.14);
  }
}
function mural(g, w, h) {
  ground(g, w, h, '#742420'); const r = dice(5);
  for (let k = 0; k < 26; k++) (g.fillStyle = ['#b9735a', '#8e9a99', '#3d4448', '#c9b8a8'][k % 4]), g.beginPath(), g.ellipse(w * r(), h * (0.3 + 0.45 * r()), 20 + 34 * r(), 10 + 20 * r(), 3 * r(), 0, 7), g.fill();
  tags(g, 0, h * 0.25, w, h * 0.5, 22, ['#d8cdc4', '#2a2a2e', '#547a7c', '#c06a55'], 21, 6), (g.fillStyle = '#6a2a2c'), g.fillRect(0, h * 0.74, w, h * 0.26), tags(g, 0, h * 0.72, w, h * 0.28, 22, ['#e6e2de', '#d8d4d0'], 33, 6);
}
const mobile = {
  name: 'menandrou-satovriandou mobile', at: AT, seed: 9010, levels: 6, gf: 5.4, fh: 3.3, back: 0, first: 1, paint: CREAM, slab: [0.2, CREAM], worn: 0.4,
  // The arcade of the photographs reaches the line of Σατωβριάνδου: the notch the map has at the corner is filled.
  ring: [[5.6, -4, 1], [9.9, -25.9, 1], [24.8, -23.4, 0], [24, -19.2, 2], [18.8, -20.2, 2], [17.9, -15.4, 2], [16.7, -15.6, 2], [15.2, -8.2, 2], [19.2, -7.4, 0], [18, -1.6, 1]],
  frames: { W: { wall: 0 }, N: { wall: 1 }, S: { wall: 9 }, A: { wall: 0, from: [0, -2.3], to: [22.3, -2.3] }, end: { wall: 0, from: [0, 0], to: [0, -2.3] } },
  storeys: { 0: [[22.32, 'blind']], 1: [[15.11, 'blind']], 9: [[12.63, 'blind']] },
  plain: [['A', 0, null, -0.8, 5.4, 0, 0x77746f], ['end', 0, null, -0.8, 5.4, 0, 0x77746f], ['N', 0, null, -0.8, 5.4, 0, 0x742420], ['S', 2.3, null, -0.8, 5.4, 0, 0xb4ac9c]],
  panes: [
    ...five.flatMap((k) => [['W', 0.3, 22, top(k) + 0.95, top(k) + 2.8, 0.04, BIG, OFFICE, 14, k + 1], ['S', 0.3, 12.3, top(k) + 0.95, top(k) + 2.8, 0.04, BIG, OFFICE, 8, k + 1], ['N', 8.7, 10.1, top(k) + 1, top(k) + 2.4, 0.04, BIG, OFFICE, 2, k + 1], ['N', 10.5, 11.9, top(k) + 1, top(k) + 2.4, 0.04, BIG, OFFICE, 2, k + 1]]),
    ['A', 1, 6.2, 0, 3.3, 0.04, BIG, SMALL, 3], ['A', 7.4, 10, 0, 2.7, 0.04, BIG, CAFE, 2], ['A', 7.4, 12.6, 3.6, 4.9, 0.04, BIG, OFFICE, 5], ['A', 11.9, 12.9, 0, 2.5, 0.04, DOOR],
    ['S', 7.1, 10.9, 3.4, 4.9, 0.04, BIG, OFFICE, 4],
  ],
  boxes: [
    ...[[0.1, 0.8, 0xd3cec6], [8.75, 9.45, 0xd3cec6], [14.95, 15.65, PINK], [21.6, 22.3, PINK]].flatMap(([a, z, low]) => [['W', a, z, 3, 5.4, -0.7, 0, CONC], ['W', a - 0.03, z + 0.03, 2.2, 3, -0.73, 0.03, 0xe6e1de], ['W', a - 0.03, z + 0.03, -0.8, 2.2, -0.73, 0.03, low]]),
    ['S', 2.3, 2.7, -0.8, 5.4, 0, 0.12, 0xd6d1c8], ['S', 6.75, 7.05, -0.8, 5.4, 0, 0.12, CONC], ['S', 11.95, 12.6, -0.8, 5.4, 0, 0.12, 0xd6d1c8],
    ['W', 0, 22.3, 5.05, 5.4, -0.4, 0, CONC], ['W', 15.7, 22.3, 4.6, 5.05, 0, 0.1, 0xd9772b], ['S', 0, 2.3, 4.6, 5.05, 0, 0.1, 0xd9772b],
    ...five.flatMap((k) => [['W', 0, 22.3, top(k) - 0.05, top(k) + 0.25, 0, 0.2, 0xe0dac9], ['S', 0, 12.6, top(k) - 0.04, top(k) + 0.24, 0, 0.2, 0xe0dac9], ...[7.4, 14.9].map((u) => ['W', u, u + 0.35, top(k) + 0.25, top(k) + 3.2, 0, 0.14, 0xe0dac9]),
      ...[2.2, 5.4, 10.6, 13.2, 18.4].filter((u, i) => (i + k) % 3).map((u) => ['W', u, u + 0.8, top(k) + 0.35, top(k) + 0.9, 0.2, 0.55, 0xdedbd2]), ['S', 3.1 + 1.7 * k, 3.9 + 1.7 * k, top(k) + 0.35, top(k) + 0.9, 0.2, 0.55, 0xdedbd2], ['N', 10.6, 11.4, top(k) + 0.4, top(k) + 0.95, 0, 0.35, 0xdedbd2]]),
    ['W', 0, 22.3, 21.75, 22, 0, 0.25, 0xe0dac9], ['S', 0, 12.6, 21.76, 21.99, 0, 0.25, 0xe0dac9],
  ],
  floors: [['W', [[0, 0], [22.3, 0], [22.3, -2.35], [0, -2.35]], 5.38, false, 0x8b857a]],
  rails: [['A', 7.2, 10.9, 3.2, 0.95, 0.5, 'bars', 0xb9b5ad], ['S', 7.1, 10.9, 3.35, 1.55, 0.12, 'bars', 0x3a322c]],
  boards: [['A', 13.3, 21.7, 3, 4.55, 0.1, 'euro', 0.5], ['W', 0.1, 0.8, 0.1, 3, 0.05, 'post'], ['W', 8.75, 9.45, 0.1, 3, 0.05, 'post'], ['A', 13.3, 21.7, 0, 2.9, 0.06, 'wares', 0.35], ['A', 0.9, 6.4, 3.7, 4.9, 0.1, 'fotos', 0.35], ['A', 10.1, 11.8, 0.6, 2, 0.05, 'tag'],
    ['N', 5, 12.8, 0, 5.3, 0.05, 'mural'], ['N', 0, 5, 0, 5.3, 0.05, 'dull'], ['N', 12.9, 14.8, 1.7, 5.3, 0.07, 'poster'], ['S', 2.72, 6.73, 0.05, 2.2, 0.06, 'cases', 0.35], ['S', 2.72, 6.73, 2.3, 2.7, 0.14, 'taza', 0.4], ['S', 2.72, 6.73, 2.75, 3.75, 0.14, 'pinkTop', 0.3], ['S', 7.07, 11.93, 0, 2.62, 0.06, 'letters'], ['S', 7.07, 11.93, 2.64, 3.32, 0.08, 'white']],
  pictures: {
    euro: [700, 130, euro], wares: [420, 145, wares], mural: [440, 299, mural],
    fotos: [440, 96, (g, w, h) => { ground(g, w, h, '#b3202a'), (g.fillStyle = '#eee9e4'), g.beginPath(), g.ellipse(w * 0.17, h * 0.5, w * 0.11, h * 0.36, 0, 0, 7), g.fill(), says(g, '1€', w * 0.17, h * 0.52, w * 0.2, 'plain', h * 0.5, '#b3202a', 800), says(g, 'Euro Fotos', w * 0.63, h * 0.52, w * 0.6, 'plain', h * 0.5, '#fff', 800); }],
    tag: [150, 120, (g, w, h) => { ground(g, w, h, '#77746f'), tags(g, 0, 0, w, h, 6, ['#25241f'], 8, 5); }],
    dull: [180, 191, (g, w, h) => { ground(g, w, h, '#77736c'), (g.fillStyle = '#4a4a49'), g.fillRect(w * 0.08, h * 0.35, w * 0.84, h * 0.16), g.fillRect(w * 0.08, h * 0.58, w * 0.84, h * 0.42), tags(g, 0, h * 0.5, w, h * 0.5, 9, ['#a7a29b', '#2b2b2c'], 12, 5); }],
    poster: [110, 208, (g, w, h) => { ground(g, w, h, '#d9d8d4'), (g.fillStyle = PINK_), g.fillRect(w * 0.35, h * 0.06, w * 0.3, h * 0.1), (g.fillStyle = '#a9b0ae'), g.fillRect(w * 0.2, h * 0.38, w * 0.6, h * 0.12), (g.fillStyle = '#b7cf38'), g.beginPath(), g.moveTo(w, h * 0.6), g.lineTo(w, h), g.lineTo(w * 0.3, h), g.fill(); }],
    cases: [320, 172, (g, w, h) => { ground(g, w, h, '#aaa6a1'); const q = dice(31), b = w / 3; for (let k = 0; k < 3; k++) { (g.fillStyle = '#343d41'), g.fillRect(k * b + 6, h * 0.14, b - 12, h * 0.8); for (let i = 0; i < 20; i++) (g.fillStyle = ['#eceae6', '#dfe4e6', '#c9d2d6', '#e4dccb'][(q() * 4) | 0]), g.fillRect(k * b + 14 + (i % 4) * (b - 26) / 4, h * (0.2 + 0.145 * ((i / 4) | 0)), (b - 60) / 4 + 6 * q(), h * 0.1); } (g.fillStyle = '#c9702f'), g.fillRect(0, h * 0.1, w, 4), (g.fillStyle = '#c62a34'), g.beginPath(), g.arc(w * 0.27, h * 0.32, 15, 0, 7), g.fill(); }],
    post: [70, 290, (g, w, h) => { ground(g, w, h, '#d3cec6'), (g.fillStyle = '#d8792e'), g.fillRect(0, 0, w, h * 0.05), (g.fillStyle = '#c98a4e'), g.beginPath(), g.ellipse(w * 0.5, h * 0.13, w * 0.34, h * 0.04, 0, 0, 7), g.fill(), (g.fillStyle = PINK_), g.fillRect(0, h * 0.22, w, h * 0.03), tags(g, 0, h * 0.35, w, h * 0.6, 8, ['#26262a', '#3f8f63'], 61, 4); }],
    taza: [401, 40, (g, w, h) => { ground(g, w, h, '#eee8ea'), (g.fillStyle = PINK_), g.fillRect(0, 0, w, 4), says(g, 'tazamobile', w * 0.76, h * 0.56, w * 0.4, 'plain', h * 0.6, '#a82468'), g.fillRect(w * 0.5, h * 0.3, h * 0.5, h * 0.5); }],
    pinkTop: [320, 80, (g, w, h) => { ground(g, w, h, PINK_); (g.fillStyle = '#efe6ea'), g.fillRect(0, h * 0.42, w, h * 0.28), tags(g, w * 0.04, h * 0.05, w * 0.9, h * 0.34, 7, ['#f3dfe9'], 41, 3), tags(g, w * 0.04, h * 0.44, w * 0.9, h * 0.24, 9, ['#4a2c3c'], 43, 2), tags(g, w * 0.04, h * 0.7, w * 0.9, h * 0.28, 9, ['#f3dfe9'], 47, 2); }],
    letters: [350, 189, (g, w, h) => { ground(g, w, h, '#66533d'), (g.fillStyle = '#4f402f'); for (let y = 4; y < h; y += 9) g.fillRect(0, y, w, 3); for (let k = 0; k < 5; k++) { const x = w * (0.08 + 0.165 * k), a = w * 0.16; (g.fillStyle = '#77716e'), (g.strokeStyle = '#1d1a19'), (g.lineWidth = 7), g.beginPath(), g.moveTo(x, h * 0.13), g.lineTo(x + a, h * (0.1 + 0.04 * (k % 2))), g.lineTo(x + a * 0.92, h * 0.93), g.lineTo(x + a * 0.05, h * (0.96 - 0.05 * (k % 2))), g.closePath(), g.fill(), g.stroke(), (g.fillStyle = '#1d1a19'), g.fillRect(x + a * 0.4, h * (0.28 + 0.12 * (k % 3)), a * 0.24, h * 0.24); } tags(g, 0, h * 0.6, w * 0.98, h * 0.38, 3, ['#d6d2cc', '#1d1a19'], 51, 3); }],
    white: [437, 61, (g, w, h) => { ground(g, w, h, '#cfc9bf'), tags(g, 0, 0, w, h, 9, ['#4c8d79', '#a03b38'], 15, 5); }],
  },
  // White sunshades of the café under the arcade.
  rounds: [['W', 10.4, 0.3, 0.04, 0, 2.2, 0x8d8d8a], ['W', 10.4, 0.3, 1, 2.2, 2.27, 0xf4f2ec]],
  street: [['orange', 'W', 3.6, 1.7, 1.2], ['orange', 'W', 11.3, 1.8, 1], ['mulberry', 'S', 4.9, 1.9, 0.7], ['mulberry', 'S', 10.6, 1.9, 0.9], ['planter', 'W', 12.2, 0.9], ['scooter', 'W', 13.6, 1.4]],
  glows: [['A', 17.5, 1.2, 3.4, 4, 2.2, 1], ['A', 8.7, 1.2, 2.8, 2, 1.8, 1.2]],
};

const UMBER = 0x877567, LOW = 0xc9c2b4;
const fuji = {
  name: 'menandrou-satovriandou fuji', at: AT, seed: 9913, levels: 7, gf: 5.2, fh: 3, back: 0, first: 1, paint: UMBER, slab: [0.18, 0x9b8b7c], worn: 0.55, flats: { rail: 'bars', iron: 0xa39d92, cloth: 0x3f7a5e },
  ring: [[6, 5.7, 1], [35.3, 11.4, 0], [32.3, 26.4, 0], [0, 20.1, 1], [2.3, 8, 1], [5.4, 8.6, 1]],
  frames: { N: { wall: 0 }, W: { wall: 3 }, J: { wall: 4 }, K: { wall: 5 }, B: { wall: 0, from: [0, -3], to: [29.84, -3] }, A: { wall: 3, from: [0, -3], to: [12.32, -3] }, P: { wall: 3, from: [10.4, 1.45], to: [10.4, 0.45] }, Q: { wall: 3, from: [10.28, 0.45], to: [10.28, 1.45] }, endN: { wall: 0, from: [0, 0], to: [0, -3] }, endW: { wall: 3, from: [12.32, -3], to: [12.32, 0] } },
  storeys: { 0: [[2, 'blind'], [8, 'flats'], [11, 'blind'], [17, 'flats'], [20, 'blind'], [26, 'flats'], [29.85, 'blind']], 3: [[2.6, 'blind'], [8.8, 'flats'], [12.32, 'blind']], 4: [[3.16, 'blind']], 5: [[2.96, 'blind']] },
  plain: [['A', 0, null, -0.8, 5.2, 0, 0x5c534c], ['B', 0, null, -0.8, 5.2, 0, 0x5c534c], ['endN', 0, null, -0.8, 5.2, 0, 0x5c534c], ['endW', 0, null, -0.8, 5.2, 0, 0x5c534c]],
  panes: [...six.flatMap((k) => { const y = 5.2 + 3 * k; return [['W', 9, 11.8, y + 0.02, y + 2.98, 0.04, WINDOW, 0, 1, k + 1], ...[8.1, 17.1, 26.6].map((u) => ['N', u, u + 2.8, y + 0.02, y + 2.98, 0.04, WINDOW, 0, 1, k + 1]), ['K', 0.2, 2.7, y + 0.02, y + 2.98, 0.04, WINDOW, 0, 1, k + 1]]; }),
    ['A', 8.1, 10.2, 0, 2.9, 0.04, SHOP, SMALL, 2], ['B', 12, 14, 0, 2.7, 0.04, DOOR], ['B', 20, 23, 0.2, 3, 0.04, BIG, SMALL, 2]],
  boxes: [
    ...[[0, 0.6], [2.55, 3.15], [6.45, 7.05], [10, 10.6]].flatMap(([a, z]) => [['W', a, z, 3, 5.2, -0.6, 0, 0x4f463f], ['W', a - 0.02, z + 0.02, -0.8, 3, -0.62, 0.02, LOW]]),
    ...[0.1, 5, 9.9, 14.8, 19.7, 24.6, 29.2].flatMap((a) => [['N', a, a + 0.6, 3, 5.2, -0.6, 0, 0x4f463f], ['N', a - 0.02, a + 0.62, -0.8, 3, -0.62, 0.02, LOW]]),
    ['W', 0, 12.3, 4.85, 5.2, -0.4, 0, 0x4f463f], ['N', 0, 29.8, 4.85, 5.2, -0.4, 0, 0x4f463f], ['W', 3.15, 10, 3.9, 4.85, -0.35, -0.3, 0x1f4a3c],
    ['W', 10.28, 10.4, 3, 4.3, 0.45, 1.45, 0xe4e2dc], ['W', 10.28, 10.4, 4.05, 4.15, 0, 0.45, 0x55524e], ['W', 12.7, 13.45, 2.4, 4.7, 0, 0.4, 0x8a3350], ['N', 33.46, 33.54, -0.4, 3.4, -2.98, -2.9, 0x85888a], ['N', 32.9, 34.1, 2.4, 3.3, -2.9, -2.86, 0x9a9da0],
    ['A', 3.3, 7.7, 0, 3.1, 0, 0.05, 0x2f5f86], ['A', 7.95, 12.3, 2.95, 3.1, 0, 0.12, 0x2f5f86],
    ['W', 0, 12.3, 23, 23.25, 0, 0.5, 0x9b8b7c], ['N', 0, 29.8, 23.01, 23.24, 0, 0.5, 0x9b8b7c],
  ],
  floors: [['W', [[0, 0], [12.3, 0], [12.3, -3.05], [0, -3.05]], 5.18, false, 0x6b6058], ['N', [[0, 0], [29.84, 0], [29.84, -3.05], [0, -3.05]], 5.17, false, 0x6b6058]],
  boards: [['A', 3.6, 7.4, 0, 2.95, 0.08, 'roller'], ['A', 3.4, 7.6, 3.15, 4.1, 0.1, 'kamal', 0.12], ['A', 7.8, 10.4, 3.15, 4, 0.1, 'orange', 0.12], ['A', 10.6, 12.25, 3.75, 4.25, 0.12, 'film', 0.4], ['A', 10.6, 12.25, 3.15, 3.7, 0.12, 'fdi', 0.4], ['A', 10.6, 12.2, 0.1, 2.9, 0.06, 'papers', 0.2],
    ['P', 0, 1, 3, 4.3, 0.03, 'totem', 0.3], ['Q', 0, 1, 3, 4.3, 0.03, 'totem', 0.3], ['W', 12.7, 13.45, 2.4, 4.7, 0.42, 'parking', 0.3], ['N', 32.9, 34.1, 2.4, 3.3, -2.84, 'ways'], ...[[1, 4.6], [5.8, 9.6], [15.6, 19.4], [24.6, 28.8]].map(([a, z], k) => ['B', a, z, 0, 3.1, 0.06, k % 2 ? 'blue' : 'roller']),
    ...[2.55, 6.45, 10].map((a) => ['W', a, a + 0.6, 0.3, 2.8, 0.04, 'scrawl']), ...[14.8, 19.7, 24.6, 29.2].map((a) => ['N', a, a + 0.6, 0.3, 2.8, 0.04, 'scrawl'])],
  pictures: {
    roller: [260, 202, shutter('#8b8781', '#66625d', 7, ['#1d1c1c', '#d9d5cf', '#1d1c1c'], '#7c2229')], blue: [260, 212, shutter('#46687f', '#385468', 11, ['#d5d8d8', '#1f2a33', '#b9c4c9'])],
    kamal: [420, 95, (g, w, h) => { ground(g, w, h, '#c9822e'), says(g, 'كمال', w * 0.72, h * 0.52, w * 0.4, 'plain', h * 0.66, '#4a1d12', 800), (g.fillStyle = '#ecd08a'), g.beginPath(), g.ellipse(w * 0.3, h * 0.5, w * 0.1, h * 0.26, 0, 0, 7), g.fill(); }],
    orange: [234, 77, (g, w, h) => { ground(g, w, h, '#c8743a'), (g.fillStyle = '#8f1f26'), g.fillRect(0, 0, w * 0.34, h), (g.fillStyle = '#ead9c4'), g.fillRect(w * 0.42, h * 0.3, w * 0.4, 7), g.fillRect(w * 0.42, h * 0.55, w * 0.5, 7); }],
    film: plate(182, 55, '#e8e6df', [['FUJIFILM', 0.54, 'plain', 36, '#1c1c1c']]), fdi: plate(182, 60, '#2f6f5c', [['FDi', 0.36, 'plain', 32, '#f0ece4'], ['DIGITAL PRINT SHOP', 0.78, 'plain', 14, '#f0ece4']]),
    papers: [160, 280, (g, w, h) => { ground(g, w, h, '#24282c'); const r = dice(3); for (let k = 0; k < 34; k++) (g.fillStyle = ['#e6e4de', '#b9c6cf', '#d8b45c', '#a9483f'][k % 4]), g.fillRect(w * 0.88 * r(), h * 0.9 * r(), 18, 24); }],
    parking: [80, 245, (g, w, h) => { ground(g, w, h, '#a93a62'), [...'PARKING'].forEach((c, k) => says(g, c, w / 2, h * (0.08 + 0.12 * k), w, 'plain', 32, '#f2e9ec', 800)); (g.fillStyle = '#f2e9ec'), g.beginPath(), g.moveTo(w * 0.2, h * 0.9), g.lineTo(w * 0.8, h * 0.9), g.lineTo(w * 0.5, h * 0.98), g.fill(); }],
    // The third line cannot be read in any of the photographs.
    ways: [156, 117, (g, w, h) => { ground(g, w, h, '#23408f'), (g.fillStyle = '#e9ecf2'), g.fillRect(0, h * 0.32, w, 3), g.fillRect(0, h * 0.65, w, 3), says(g, '↑ Πλ. Ομονοίας', w / 2, h * 0.17, w * 0.9, 'plain', 21, '#f4f6fa'), says(g, '↑ Πειραιώς', w / 2, h * 0.5, w * 0.8, 'plain', 21, '#f4f6fa'), g.fillRect(w * 0.12, h * 0.8, w * 0.74, 5); }],
    totem: [150, 195, (g, w, h) => { ground(g, w, h, '#eeece6'), says(g, 'FUJIFILM', w / 2, h * 0.08, w * 0.6, 'plain', 15, '#333'), says(g, 'FDi', w / 2, h * 0.26, w * 0.8, 'plain', 50, '#d23a2c', 800), (g.fillStyle = '#c23029'), g.fillRect(8, h * 0.4, w - 16, h * 0.17), says(g, 'DIGITAL', w / 2, h * 0.445, w * 0.8, 'plain', 16, '#fff'), says(g, 'PRINT SHOP', w / 2, h * 0.525, w * 0.8, 'plain', 16, '#fff'); (g.fillStyle = '#7b7f7c'); for (let k = 0; k < 5; k++) g.fillRect(w * 0.12, h * (0.63 + 0.055 * k), w * 0.76, 4); (g.fillStyle = '#2f8a5c'), g.fillRect(0, h * 0.93, w, h * 0.07); }],
    scrawl: [60, 250, (g, w, h) => { ground(g, w, h, '#c9c2b4'), tags(g, 0, h * 0.2, w, h * 0.7, 9, ['#2b2b2e', '#3f7f9c', '#a8433f'], 19, 3); }],
  },
  street: [['mulberry', 'W', 9.1, 1.9, 0.65], ['mulberry', 'N', 22.3, 1.9, 0.75], ['mulberry', 'N', 16.5, 1.9, 0.75], ['mulberry', 'N', 27.5, 1.9, 0.65], ['scooter', 'W', 8.2, 0.7]],
  glows: [['A', 10.8, 1.2, 3, 2.4, 1.9, 1.1]],
};

const YELLOW = 0xd9b878, PALE = 0xe6d9bd;
const vima = {
  name: 'menandrou-satovriandou vima', at: AT, seed: 9018, levels: 2, gf: 5.4, fh: 4.6, back: 0, first: 9, paint: YELLOW, slab: [0.2, PALE],
  ring: [[20.5, -13.5, 2], [22.8, -12.8, 0], [33.6, -10.7, 0], [31.2, 0.8, 1], [18, -1.6, 2]],
  frames: { S: { wall: 3 } }, storeys: { 3: [[13.42, 'blind']] },
  plain: [['S', 0, null, -0.8, 5.4, 0, YELLOW]],
  panes: [0, 1, 2, 3].flatMap((k) => [['S', 0.4 + 3.2 * k, 3.2 + 3.2 * k, 5.62, 9.58, 0.04, WINDOW, 0, 1, 1], ...(k === 2 ? [] : [['S', 0.4 + 3.2 * k, 3.2 + 3.2 * k, 0.3, 4.8, 0.04, WINDOW, 0, 1, 1]])]),
  boxes: [['S', 0, 13.4, 5.2, 5.6, 0, 0.3, PALE], ['S', 0, 13.4, 9.6, 10.1, 0, 0.45, PALE], ...[0.9, 1.7, 2.5, 3.3, 4.1, 4.9].map((y) => ['S', 0, 13.4, y, y + 0.05, 0, 0.02, 0xb8965a]), ...[0, 1, 2, 3].map((k) => ['S', 0.95 + 3.2 * k, 2.65 + 3.2 * k, 9, 9.25, 0, 0.2, PALE]), ['S', 0.2, 6.4, -0.3, 2.1, 0.7, 0.78, 0x6f7272]],
  boards: [['S', 7.3, 9.4, 0.4, 4.4, 0.07, 'vima', 0.12]],
  pictures: { vima: [150, 286, (g, w, h) => { ground(g, w, h, '#1b1a24'), says(g, 'ΑΓΓΕΛΩΝ ΒΗΜΑ', w / 2, h * 0.07, w * 0.9, 'plain', 21, '#e8e0d0'), says(g, 'ΘΕΑΤΡΟ', w / 2, h * 0.14, w * 0.5, 'plain', 13, '#c04a3c'); for (let k = 0; k < 4; k++) (g.fillStyle = ['#5b4a44', '#3c4a66', '#6a3038', '#54505e'][k]), g.fillRect(w * 0.08, h * (0.2 + 0.19 * k), w * 0.36, h * 0.16), (g.fillStyle = '#8b8890'), g.fillRect(w * 0.5, h * (0.23 + 0.19 * k), w * 0.4, 4), g.fillRect(w * 0.5, h * (0.27 + 0.19 * k), w * 0.3, 4); }] },
};

const BRICK = 0xa4523f, GREY = 0xa8a196, WALL = 0x8f8b84;
const yard = {
  name: 'menandrou-satovriandou yard', at: AT, seed: 21743, levels: 2, gf: 13, fh: 2.6, back: 0, first: 9, paint: GREY, slab: [0.1, GREY],
  // The corners in the line of the back are there because the test measures from the nearest corner whether a thing floats.
  ring: [[-54.6, 14.8, 1], [-10.7, 23.6, 1], [-10.5, 24.7, 0], [-25.1, 21.77, 0], [-39.8, 18.83, 0], [-54.4, 15.9, 0]],
  frames: { T: { wall: 0 }, M: { wall: 1 }, N: { wall: 0, from: [4.13, 15.49], to: [44.7, 15.58] }, E: { wall: 0, from: [4.16, 0], to: [4.13, 15.49] } },
  storeys: { 0: [[44.77, 'blind']], 1: [[1.12, 'blind']] },
  plain: [['T', 0, null, -0.8, 13, 0, BRICK], ['M', 0, null, -0.8, 13, 0, BRICK]],
  panes: [...[14, 24, 34].flatMap((u) => [['T', u, u + 2.2, 8.2, 9.6, 0.04, BIG, OFFICE, 2], ['T', u, u + 2.2, 4.6, 6, 0.04, BIG, OFFICE, 2]])],
  boxes: [['T', 0, 44.6, 12.9, 13.2, 0, 0.15, GREY], ['N', 0, 40.5, -0.8, 1.15, -0.25, 0, WALL], ['E', 0, 15.48, -0.8, 1.14, -0.25, 0, WALL], ['T', 0, 44.6, 10.6, 10.8, 0, 0.1, 0x8c4334], ['T', 0, 44.6, 3.4, 3.6, 0, 0.1, 0x8c4334], ['T', 14, 34, 15.6, 17.8, -1, -0.5, GREY], ...[1.6, 2.6, 4.6, 5.6, 6.6, 7.6, 9.8, 11.8].map((y) => ['T', 0, 44.6, y, y + 0.06, 0, 0.03, 0x8c4334])],
  rounds: [['T', 16, -0.7, 0.8, 17.8, 18.9, GREY], ['T', 32, -0.7, 0.8, 17.8, 18.9, GREY]],
  rails: [['N', 0, 40.5, 1.15, 1.2, -0.12, 'bars', 0xc9ccc6], ['E', 0, 15.4, 1.15, 1.2, -0.12, 'bars', 0xc9ccc6]],
  boards: [['E', 1, 5.5, 0.1, 1.05, 0.03, 'wallTags'], ['E', 9, 15, 0.1, 1.05, 0.03, 'wallTags']],
  pictures: { wallTags: [300, 60, (g, w, h) => { ground(g, w, h, '#8f8b84'), tags(g, 0, 0, w, h, 11, ['#33312f'], 27, 4); }] },
  street: [['orange', 'E', 1.9, 3, 1.9], ['orange', 'E', 8.1, 2.3, 1.9], ['orange', 'E', 11.9, 4.6, 2], ['orange', 'N', 5, 3, 1.5], ...[12, 18.5, 25, 31.5, 38].map((u) => ['orange', 'N', u, 3.2, 1.6]), ...[6.7, 8.5, 10.2].map((u) => ['bollard', 'E', u, 5]), ['scooter', 'E', 0.4, 3.4], ['scooter', 'E', 3.5, 3.4]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '14_22': { 7150: prova, 9010: mobile, 9913: fuji, 9018: vima, 21743: yard } };
