// Αγίου Κωνσταντίνου, north side by the bus stop: the flats over the souvenir shop and the Municipal Police. Measured on Mapillary 5402182056460000, 698444621373608, 316837180581849, 700192841034202 and 298983819082849 (April 2022).
// The map draws the flats out to the edge of their canopy; seen from two places the wall stands 2.1 m behind it, in one line with the police, and the ring follows the photographs.
// The police has its ring 2 m behind the map's too, so that the white grid of boxes before it can leave a real porch and real depth round the curved glass.
import { BIG, OFFICE, ground, says } from './draw.js';

const AT = [-766, -1005];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const GOODS = ['#a3262c', '#2b3442', '#c9a02c', '#2f7f86', '#d8d2c6', '#7a2f5a', '#46603a', '#1c1c20', '#c4562c'];

const awning = (back, ink, lines) => (g, w, h) => {
  ground(g, w, h, back), lines.forEach((t, k) => says(g, t, w / 2, h * (0.17 + (0.7 * k) / (lines.length - 1)), w * 0.88, 'slab', h * 0.17, ink, 800));
  (g.fillStyle = 'rgba(0,0,0,.18)'), g.fillRect(0, 0, 2, h), g.fillRect(w - 2, 0, 2, h);
};
function bag(g, x, y, a, col) {
  (g.strokeStyle = '#15151a'), (g.lineWidth = 2), g.beginPath(), g.arc(x + a / 2, y, a * 0.25, Math.PI, 0), g.stroke();
  (g.fillStyle = col), g.beginPath(), g.roundRect(x, y, a, a * 1.15, a * 0.25), g.fill(), (g.fillStyle = 'rgba(0,0,0,.3)'), g.fillRect(x + a * 0.15, y + a * 0.55, a * 0.7, a * 0.4);
}
function souvenirs(g, w, h) {
  ground(g, w, h, '#17130f'); const r = dice(11), m = w / 8.1;
  for (let row = 0; row < 3; row++) for (let x = 6; x < w - 30; x += 28 + 12 * r()) bag(g, x, h * (0.36 + 0.13 * row) + 8 * r(), 24 + 10 * r(), GOODS[(r() * 9) | 0]);
  for (let x = 4; x < w - 40; x += m * 0.62) { const t = m * (0.6 + 0.4 * r()), col = ['#d8b420', '#a3262c', '#2f8f98', '#25304a', '#1b1b1e'][(r() * 5) | 0]; (g.fillStyle = col), g.fillRect(x, h - t - 4, m * 0.5, t), (g.fillStyle = 'rgba(0,0,0,.28)'); for (let k = 1; k < 5; k++) g.fillRect(x + (m * 0.5 * k) / 5, h - t, 2, t - 6); }
  (g.fillStyle = '#f3e3b0'); for (let k = 0; k < 6; k++) g.fillRect(w * (0.08 + 0.16 * k), h * 0.31, w * 0.07, 4);
}
function stall(g, w, h) {
  ground(g, w, h, '#141416'), (g.strokeStyle = '#34363a'), (g.lineWidth = 1.5), g.beginPath(); for (let x = 4; x < w; x += 8) g.moveTo(x, 0), g.lineTo(x, h * 0.32); g.stroke();
  (g.fillStyle = '#3b3937'), g.fillRect(0, h * 0.32, w, 6); const r = dice(5);
  for (const [a, b] of [[0.04, 0.24], [0.3, 0.56]]) for (let y = 0.52; y < 0.93; y += 0.075) for (let x = a; x < b; x += 0.022) (g.fillStyle = GOODS[(r() * 9) | 0]), g.fillRect(w * x, h * y, w * 0.016, h * 0.055);
  for (let k = 0; k < 5; k++) bag(g, w * (0.03 + 0.07 * k), h * 0.38, 20, GOODS[(r() * 9) | 0]);
  (g.strokeStyle = '#8f8f8c'), (g.lineWidth = 2), g.beginPath(); for (let k = 0; k < 4; k++) g.moveTo(w * 0.66, h * (0.35 + 0.14 * k)), g.lineTo(w * 0.95, h * (0.35 + 0.14 * k)); g.stroke();
}
function stand(g, w, h) {
  ground(g, w, h, '#26262a'); const r = dice(23);
  for (let y = 0; y < 7; y++) for (let x = 0; x < 9; x++) (g.fillStyle = GOODS[(r() * 9) | 0]), g.fillRect(4 + (x * (w - 6)) / 9, 5 + (y * (h - 8)) / 7, (w - 6) / 9 - 3, (h - 8) / 7 - 5);
}
const stripes = (g, w, h) => ['#8f1f1c', '#c8541f', '#d9a01f', '#5d1a18', '#c9402a', '#d0a32c', '#2a211c'].forEach((c, k) => ((g.fillStyle = c), g.fillRect(0, (h * k) / 7, w, h / 7 + 1)));
function office(g, w, h) { // the fascia between the panes has lost its sign: bare brick
  ground(g, w, h, '#b9ab98'); const Y = (y) => h - (y / 5.1) * h;
  (g.fillStyle = '#5d5148'), g.fillRect(0, Y(3.5), w, h * 0.03), (g.fillStyle = '#74503f'), g.fillRect(w * 0.03, Y(3.2), w * 0.94, h * 0.12);
  (g.strokeStyle = '#4f372d'), (g.lineWidth = 1), g.beginPath(); for (let y = Y(3.2); y < Y(2.6); y += 6) g.moveTo(w * 0.03, y), g.lineTo(w * 0.97, y); g.stroke();
  for (let k = 0; k < 3; k++) (g.fillStyle = '#7d827c'), g.fillRect(w * (0.05 + 0.31 * k), Y(4.95), w * 0.28, h * 0.27);
  for (let k = 0; k < 4; k++) { const x = w * (0.05 + 0.23 * k); (g.fillStyle = k ? '#3a403f' : '#1c1e20'), g.fillRect(x, Y(2.45), w * 0.2, h * (k ? 0.29 : 0.47)); if (k) (g.fillStyle = '#dcdad2'), g.fillRect(x + w * 0.03, Y(2.2), w * 0.08, h * 0.08), g.fillRect(x + w * 0.1, Y(1.7), w * 0.07, h * 0.07); }
}
function portal(g, w, h) {
  ground(g, w, h, '#c3ad98'), (g.strokeStyle = '#8f7a68'), (g.lineWidth = 3), g.strokeRect(w * 0.06, h * 0.05, w * 0.88, h), g.strokeRect(w * 0.13, h * 0.1, w * 0.74, h);
  (g.fillStyle = '#17191a'), g.fillRect(w * 0.18, h * 0.15, w * 0.64, h * 0.81), (g.strokeStyle = '#4d5250'), (g.lineWidth = 3), g.strokeRect(w * 0.2, h * 0.17, w * 0.3, h * 0.78), g.strokeRect(w * 0.5, h * 0.17, w * 0.3, h * 0.78);
  g.beginPath(), (g.lineWidth = 1.5); for (let y = 0.2; y < 0.9; y += 0.08) for (const x of [0.2, 0.5]) g.moveTo(w * x, h * y), g.lineTo(w * (x + 0.3), h * (y + 0.08)), g.moveTo(w * (x + 0.3), h * y), g.lineTo(w * x, h * (y + 0.08)); g.stroke();
  (g.fillStyle = '#e4e2da'), g.fillRect(w * 0.26, h * 0.5, w * 0.09, h * 0.06), g.fillRect(w * 0.27, h * 0.6, w * 0.1, h * 0.05), (g.fillStyle = '#d8cbbb'), g.fillRect(0, h * 0.96, w, h * 0.04);
}
function efka(g, w, h) { ground(g, w, h, '#eceae4'), ['#d8412f', '#2d6db3', '#e0a02a'].forEach((c, k) => ((g.fillStyle = c), g.beginPath(), g.arc(h * (0.42 + 0.18 * (k % 2)), h * (0.36 + 0.15 * k), h * 0.17, 0, 7), g.fill())), says(g, 'ΕΦΚΑ', w * 0.63, h * 0.54, w * 0.6, 'plain', h * 0.55, '#2c4a78', 800); }
const lattice = (n) => (g, w, h) => {
  ground(g, w, h, '#e6e2d6'), (g.fillStyle = '#8b857a'), g.fillRect(0, h * 0.14, w, h * 0.58), (g.strokeStyle = '#ece8dc'), (g.lineWidth = h * 0.1), g.beginPath();
  for (let k = 0; k < n; k++) { const a = (w * k) / n, b = (w * (k + 1)) / n; g.moveTo(a, h * 0.12), g.lineTo(b, h * 0.74), g.moveTo(b, h * 0.12), g.lineTo(a, h * 0.74); } g.stroke();
};
const louvres = (g, w, h) => { ground(g, w, h, '#35322f'); (g.fillStyle = '#7d756c'); for (let y = 0; y < h; y += 5) g.fillRect(0, y, w, 2); };

/** Teal wooden windows, the roller blind down as far as `shut`. */
const pane = (n, shut) => (g, w, h) => {
  ground(g, w, h, '#4d6a66'); const b = (w - 6) / n;
  for (let k = 0; k < n; k++) { const f = g.createLinearGradient(0, 0, b, h); f.addColorStop(0, '#5b6b74'), f.addColorStop(1, '#1d2529'), (g.fillStyle = f), g.fillRect(6 + k * b, 7, b - 6, h - 14); }
  (g.fillStyle = '#b9b09c'), g.fillRect(5, 5, w - 10, (h - 10) * shut), (g.fillStyle = '#8d8676'); for (let y = 9; y < h * shut; y += 6) g.fillRect(5, y, w - 10, 1.5);
};
const PALE = 0xe6e1d3, BROWN = 0x74463a;
const left = [0.6, 7.4], right = [15.7, 22];
const upper = [1, 2, 3, 4].map((k) => 6.2 + 3.4 * k);
const flats = {
  name: 'ag-konstantinou-h2 flats', at: AT, seed: 21959, levels: 7, gf: 6.2, fh: 3.4, back: 1, first: 2, sun: false, paint: PALE, slab: [0.25, 0xe2ddd0],
  ring: [[7.4, -21.5, 2], [4.3, -22.1, 2], [3.8, -19.4, 2], [6.8, -18.8, 0], [5.6, -12.4, 2], [2.5, -13, 2], [1.9, -9.7, 2], [4.9, -9.1, 0], [3.3, -0.7, 1], [-19.47, -5.3, 0], [-17.6, -15, 2], [-14.3, -14.4, 2], [-12.5, -23.9, 2], [-15.8, -24.5, 0], [-13.8, -34.7, 1], [9.1, -30.3, 0]],
  frames: { S: { wall: 8 }, a: { wall: 8, from: [left[0], 0], to: [left[0], 1.2] }, b: { wall: 8, from: [left[1], 1.2], to: [left[1], 0] }, c: { wall: 8, from: [right[0], 0], to: [right[0], 1.2] }, d: { wall: 8, from: [right[1], 1.2], to: [right[1], 0] } },
  storeys: { 8: [[23.23, 'blind']] },
  // the wall of the map's style is grey concrete, the house smooth and white: hence a second skin
  plain: [['S', 0, null, -0.8, 6.2, 0, 0xcbb9a4], ['S', 0, null, 6.2, 23.2, 0.02, 0xf0ebdd]],
  boxes: [
    ['S', 0, 23.2, 5.2, 5.7, 0, 2.3, 0xd9d2c3], ['S', 0, 23.2, 9.3, 9.5, 0, 0.08, 0xd9d4c6],
    ['S', 2.6, 21.3, 26.2, 26.65, -2.2, -0.1, 0xd5d0c4],
    ...upper.flatMap((y) => [left, right].flatMap(([a, z]) => [['S', a, z, y - 0.25, y, 0, 1.2, PALE], ['S', a, z, y, y + 1, 1.08, 1.2, PALE], ['S', a, a + 0.12, y, y + 1, 0, 1.08, PALE], ['S', z - 0.12, z, y, y + 1, 0, 1.08, PALE]])),
    ['S', 8.1, 8.6, -0.8, 5.2, 0, 0.2, 0xd6cdbd], ['S', 14.4, 14.8, -0.8, 5.2, 0, 0.15, BROWN], ['S', 18.25, 18.75, -0.8, 5.2, 0, 0.15, BROWN], ['S', 22.35, 22.8, -0.8, 5.2, 0, 0.15, BROWN],
    ['S', 0.2, 8.05, 3.2, 3.9, 0.7, 0.95, 0x5d1a18],
    ['S', 1.2, 2.3, -0.3, 1.6, 0.9, 1.4, 0x26262a], ['S', 5.6, 6.8, -0.3, 1.8, 0.9, 1.4, 0x26262a], ['S', 9.4, 10.6, -0.3, 1.9, 0.6, 1.1, 0x26262a],
    ['S', 3, 3.45, -0.3, 0.75, 1.2, 1.5, 0xd8b420], ['S', 3.55, 4, -0.3, 0.65, 1.2, 1.5, 0xc9a51e], ['S', 4.2, 4.65, -0.3, 0.85, 1.1, 1.4, 0x2f8f98], ['S', 7.1, 7.6, -0.3, 0.8, 1.1, 1.4, 0xa3262c],
    ['S', 19.1, 21.9, -0.8, 0.12, 0.05, 0.5, 0xcfc4b4],
  ],
  cloths: [[0.05, 0xc9502c], [2.15, 0xc9502c], [4.25, 0xe0b12c], [6.35, 0xe0b12c]].map(([u, c]) => ['S', u, u + 2.05, 5.4, 0.75, 1.5, c, 2.31]),
  boards: [
    ...[['travel', 0.05], ['travel', 2.15], ['gifts', 4.25], ['gifts', 6.35]].map(([n, u]) => ['S', u + 0.02, u + 2.03, 4, 5.3, 0, n, 0, 'cloth']),
    ['S', 0, 8.1, 0, 5.1, 0.06, 'souvenirs', 0.15], ['S', 0.2, 8.05, 3.2, 3.9, 0.98, 'stripes', 0.05], ['S', 8.6, 14.4, 0, 5.1, 0.06, 'stall', 0.05], ['S', 14.8, 18.25, 0, 5.1, 0.06, 'office'], ['S', 19.15, 21.85, 0.1, 4.3, 0.06, 'portal'], ['S', 20, 21.05, 4.32, 4.72, 0.1, 'efka', 0.05],
    ['S', 1.2, 2.3, 0, 1.6, 1.43, 'stand'], ['S', 5.6, 6.8, 0, 1.8, 1.43, 'stand'], ['S', 9.4, 10.6, 0, 1.9, 1.13, 'stand'],
    ...upper.flatMap((y) => [['S', ...left, y, y + 1, 1.23, 'lattice'], ['S', ...right, y, y + 1, 1.23, 'lattice'], ...['a', 'b', 'c', 'd'].map((f) => [f, 0, 1.2, y, y + 1, 0.03, 'end'])]),
    ['S', 22.7, 23.2, 6.3, 23, 0.05, 'louvres'],
    ...[0.5, 4.2, 8, 11.9, 15.8, 19.9].map((u, k) => ['S', u, u + 2, 7.1, 9, 0.06, ['wide', 'half', 'half', 'wide', 'wide', 'half'][k]]),
    ...upper.flatMap((y, k) => [...[9.2, 13].map((u, j) => ['S', u, u + 1.35, y + 1.05, y + 2.9, 0.06, (k + j) % 2 ? 'single' : 'blind']), ...[1.6, 16.6].map((u) => ['S', u, u + 1.3, y, y + 2.6, 0.06, 'single']), ...[4.8, 19.6].map((u, j) => ['S', u, u + 1.6, y + 0.9, y + 2.6, 0.06, (k + j) % 3 ? 'blind' : 'single'])]),
  ],
  pictures: {
    travel: [246, 180, awning('#c9502c', '#5a1a12', ['ΔΩΡΑ', 'ΕΙΔΗ', 'ΤΑΞΙΔΙΟΥ'])], gifts: [246, 180, awning('#e0b12c', '#2b2413', ['ΔΩΡΑ', 'ΤΟΥΡΙΣΤΙΚΑ', 'ΕΙΔΗ', 'ΣΟΥΒΕΝΙΡ'])],
    souvenirs: [648, 408, souvenirs], stripes: [64, 56, stripes], stall: [420, 368, stall], stand: [110, 170, stand], office: [276, 408, office], portal: [216, 336, portal], efka: [126, 48, efka],
    wide: [150, 142, pane(4, 0)], half: [150, 142, pane(4, 0.55)], single: [96, 130, pane(2, 0.2)], blind: [96, 130, pane(2, 0.8)],
    lattice: [408, 60, lattice(18)], end: [72, 60, lattice(3)], louvres: [16, 500, louvres],
  },
  rails: [['S', 6.4, 15.7, -0.1, 0.95, 7.2, 'bars', 0x24262a]],
  street: [['clear', 'S', 14, 3.6, 2.5, 'tree'], ['mulberry', 'S', 14.05, 3.6, 0.65]],
  glows: [['S', 4, 1.4, 3.4, 3, 2.3, 1.3]],
};

const WHITE = 0xeceae4, CSS = '#eceae4', GLASS = '#3f5568';
/** The two halves of the arch and the round window, on the one flat piece of the front. */
function crown(g, w, h) {
  ground(g, w, h, CSS); const X = (u) => ((u - 0.6) / 10.4) * w, Y = (y) => h - ((y - 24.75) / 4.95) * h;
  for (const [a, z] of [[1.2, 3.85], [4.95, 10.2]]) {
    g.save(), g.beginPath(), g.rect(X(a), 0, X(z) - X(a), h), g.clip(), g.beginPath(), g.ellipse(X(5.7), h, X(10.2) - X(5.7), h - Y(27), 0, Math.PI, 0), g.closePath(), (g.fillStyle = GLASS), g.fill(), g.clip();
    (g.fillStyle = '#b9ad9c'), g.fillRect(0, Y(27), w, 5), (g.fillStyle = '#c9ccca'); for (let u = a; u < z; u += 0.9) g.fillRect(X(u), 0, 2.5, h); g.fillRect(0, Y(25.5), w, 2.5), g.restore();
  }
  g.beginPath(), g.arc(X(2.8), Y(28.6), X(1.15), 0, 7), (g.fillStyle = GLASS), g.fill(), (g.strokeStyle = '#a9a69e'), (g.lineWidth = 3), g.stroke(), g.beginPath(), g.moveTo(X(2.8), Y(29.1)), g.lineTo(X(2.8), Y(28.1)), g.stroke();
}
const letters = (g, w, h) => { ground(g, w, h, CSS); for (const [d, c] of [[2, '#8d8a84'], [0, '#5c5a57']]) says(g, 'ΔΗΜΟΣ ΑΘΗΝΑΙΩΝ - ΔΗΜΟΤΙΚΗ ΑΣΤΥΝΟΜΙΑ', w / 2 + d, h / 2 + d, w * 0.98, 'slab', h * 0.8, c, 800); };
const joints = (g, w, h) => { ground(g, w, h, CSS); (g.fillStyle = '#a5a097'); for (let y = 0; y < h; y += h / 13) g.fillRect(0, y, w, 1.5); };
const seal = (g, x, y, r) => { for (const [k, c] of [[1, '#2f6f9c'], [0.72, '#e8eef0'], [0.45, '#2f4f80']]) (g.fillStyle = c), g.beginPath(), g.arc(x, y, r * k, 0, 7), g.fill(); };
function sign(g, w, h) { ground(g, w, h, '#a9c6d2'), seal(g, w * 0.17, h * 0.5, h * 0.3), ['ΔΗΜΟΤΙΚΗ', 'ΑΣΤΥΝΟΜΙΑ', 'ΑΘΗΝΩΝ'].forEach((t, k) => says(g, t, w * 0.65, h * (0.22 + 0.29 * k), w * 0.6, 'plain', h * 0.24, '#26384c', 800)); }
function band(g, w, h) { ground(g, w, h, '#6f97a8'), seal(g, w * 0.1, h * 0.5, h * 0.36), (g.fillStyle = '#d5e0e4'); for (let k = 0; k < 2; k++) g.fillRect(w * 0.17, h * (0.3 + 0.25 * k), w * (0.2 - 0.05 * k), h * 0.1); (g.fillStyle = '#e4e6e2'), g.fillRect(w * 0.62, 0, w * 0.38, h), (g.fillStyle = '#2c4a9c'), g.fillRect(w * 0.65, h * 0.25, w * 0.07, h * 0.45); }
const shutter = (g, w, h) => { ground(g, w, h, '#2f2d2c'); (g.fillStyle = '#403d3b'); for (let y = 0; y < h; y += 6) g.fillRect(0, y, w, 2); };
function gate(g, w, h) { ground(g, w, h, '#1b1d1f'), (g.fillStyle = '#5d6163'), g.fillRect(0, 0, w, h * 0.06), (g.strokeStyle = '#d2d2cd'), (g.lineWidth = 3), g.beginPath(); for (let x = 0.5; x <= 0.97; x += 0.07) g.moveTo(w * x, h * 0.08), g.lineTo(w * x, h * 0.97); for (const y of [0.09, 0.5, 0.96]) g.moveTo(w * 0.5, h * y), g.lineTo(w * 0.97, h * y); g.stroke(); }
function greek(g, w, h) { ground(g, w, h, '#e9ecef'), (g.fillStyle = '#2b62ab'); for (let k = 0; k < 5; k++) g.fillRect((w * 2 * k) / 9, 0, w / 9, h); g.fillRect(0, 0, w * 0.55, h * 0.36), (g.fillStyle = '#e9ecef'), g.fillRect(w * 0.22, 0, w * 0.11, h * 0.36), g.fillRect(0, h * 0.15, w * 0.55, h * 0.06); }
const city = (g, w, h) => { ground(g, w, h, '#20273f'), (g.fillStyle = '#8c2434'), g.fillRect(w * 0.38, 0, w * 0.24, h), g.fillRect(0, h * 0.42, w, h * 0.14), (g.fillStyle = '#c9a545'), g.beginPath(), g.arc(w / 2, h * 0.49, w * 0.17, 0, 7), g.fill(); };

const rows = [0, 1, 2, 3, 4, 5].map((k) => 6.5 + 3.05 * k), OPEN = 2.25;
const piers = [[0, 1], [3.85, 4.95], [10.3, 11.3]];
const police = {
  name: 'ag-konstantinou-h2 police', at: AT, seed: 21615, levels: 9, gf: 6.1, fh: 2.95, back: 0, first: 9, sun: false, paint: WHITE, slab: [0.2, WHITE],
  ring: [[15.8, -0.26, 1], [3.7, -2.66, 0], [10.2, -36, 2], [22.3, -33.6, 2]],
  frames: { P: { wall: 0 } },
  storeys: { 0: [[12.34, 'blind']] },
  plain: [['P', 0, null, -0.8, 6.1, 0, 0xcfc3ac]],
  panes: rows.flatMap((y, k) => [['P', 1, 3.85, y, y + OPEN, 1.5, BIG, OFFICE, 3, k + 1], ['P', 8.2, 10.3, y, y + OPEN, 0.05, BIG, OFFICE, 2, k + 1]]),
  rounds: rows.map((y, k) => ['P', 6.4, -0.2, 2, y, y + OPEN, 0, -90, 90, BIG, 4, OFFICE, k + 1]),
  boxes: [
    ...piers.map(([a, z]) => ['P', a, z, -0.8, 24.75, 0, 2, WHITE]),
    ...[[1, 3.85], [4.95, 10.3]].flatMap(([a, z]) => [['P', a, z, 5.1, 6.5, 0, 2, WHITE], ...rows.map((y) => ['P', a, z, y + OPEN, y + 3.05, 0, 2, WHITE])]),
    ['P', 0, 11.3, 24.75, 29.9, 0, 2, WHITE], ['P', 0, 5, 29.9, 30.5, 0, 2, WHITE], ['P', 11.3, 12.3, -0.8, 29.7, 0, 1.1, 0xd9d6cf],
    ['P', 8.2, 8.5, -0.8, 5.1, 0, 0.3, 0xcfc3ac], ['P', 1.1, 3.7, -0.3, 0.5, 1.2, 2.15, 0xa58d6c], ['P', 5, 7.4, -0.3, 0.5, 1.2, 2.15, 0x4a4038],
    ['P', 0.25, 0.7, 3.9, 5.6, 2.3, 2.33, 0x20273f], ['P', 10.6, 11.05, 3.7, 5.6, 2.3, 2.33, 0xe9ecef], ['P', 0.45, 0.5, 5.6, 5.65, 2, 2.5, 0x8d8a84], ['P', 10.8, 10.85, 5.6, 5.65, 2, 2.5, 0x8d8a84],
  ],
  hedges: [['P', 1.2, 3.6, 1.6, 1.1], ['P', 5.1, 7.3, 1.6, 1.1]],
  boards: [
    ['P', 0.6, 11, 24.75, 29.7, 2.03, 'crown'], ['P', 1, 10.6, 5.45, 5.95, 2.03, 'letters'], ...piers.map(([a, z]) => ['P', a, z, 0, 5.1, 2.03, 'joints']),
    ['P', 11.35, 12.25, 6.2, 29.4, 1.13, 'louvres'],
    ['P', 1.4, 3.4, 0.3, 4.3, 0.05, 'shutter'], ['P', 5.6, 8.1, 0.3, 4.3, 0.05, 'shutter'], ['P', 1.3, 8.15, 2.85, 3.35, 0.1, 'band'], ['P', 8.6, 10.25, 0.1, 2.6, 0.05, 'gate'], ['P', 8.55, 10.28, 2.7, 3.5, 0.1, 'sign'],
    ['P', 0.25, 0.7, 3.9, 5.6, 2.36, 'city'], ['P', 10.6, 11.05, 3.7, 5.6, 2.36, 'greek'],
  ],
  pictures: { crown: [520, 248, crown], letters: [690, 40, letters], joints: [60, 330, joints], louvres: [16, 600, louvres], shutter: [60, 160, shutter], band: [480, 36, band], sign: [208, 96, sign], gate: [150, 220, gate], city: [44, 150, city], greek: [44, 160, greek] },
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '14_22': { 21959: flats, 21615: police } };
