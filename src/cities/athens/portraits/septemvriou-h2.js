// 3ης Σεπτεμβρίου with Σατωβριάνδου, just before Ομόνοια. Measured on Mapillary 1207897431299854, 3501045496832465, 244001491758817, 1788313225179374, 741837398963538, 928816956141847, 25469843429301746 and 1309385474324219
// (2025 where there was a choice), and on 595203389345561 and 209609912054278 (2023) for what cars hid later.
import { BAKERY, PHARMACY, SHOP, ground, says } from './draw.js';

const AT = [-573, -1060];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
/** Graffiti that spells nothing. */
const scrawl = (g, r, x, y, w, h, col, thick) => {
  (g.strokeStyle = col), (g.lineWidth = thick), (g.lineCap = 'round'), (g.lineJoin = 'round'), g.beginPath(), g.moveTo(x, y + h * r());
  for (let k = 1; k <= 7; k++) g.quadraticCurveTo(x + (w * (k - r())) / 7, y + h * r(), x + (w * k) / 7, y + h * r()); g.stroke();
};
const slats = (g, x, y, w, h, col, dark, step = 6) => { (g.fillStyle = col), g.fillRect(x, y, w, h), (g.fillStyle = dark); for (let k = y + 3; k < y + h; k += step) g.fillRect(x, k, w, 1.6); };

const CREAM = 0xf4e8c6, PINK = 0xcfae93, BLACK = 0x24211f, EAVES = 0xe2d3ae;
const sign = (text) => (g, w, h) => { ground(g, w, h, '#1d1a18'); (g.fillStyle = '#3a2d22'); for (let y = 8; y < h - 6; y += 7) g.fillRect(6, y, w - 12, 2.5); says(g, text, w / 2, h * 0.52, w * 0.8, 'plain', h * 0.36, '#ece4d6'); };
function flame(g, w, h) {
  ground(g, w, h, '#1d1a18'); (g.fillStyle = '#5a3d25'); for (let y = 8; y < h - 6; y += 7) g.fillRect(10, y, w - 20, 3);
  (g.fillStyle = '#c98b50'), g.beginPath(), g.moveTo(w * 0.5, h * 0.18), g.quadraticCurveTo(w * 0.68, h * 0.5, w * 0.52, h * 0.82), g.quadraticCurveTo(w * 0.34, h * 0.6, w * 0.5, h * 0.18), g.fill();
}
/** A french window deep in its reveal, which is pink against the cream wall. */
function french(g, w, h) {
  ground(g, w, h, '#c7a894'), (g.fillStyle = '#8f7768'), g.fillRect(0, 0, w, h * 0.05), g.fillRect(0, 0, w * 0.08, h);
  (g.fillStyle = '#a9b0b1'), g.fillRect(w * 0.12, h * 0.06, w * 0.76, h * 0.94), (g.fillStyle = '#2b3036'), g.fillRect(w * 0.18, h * 0.08, w * 0.64, h * 0.13);
  for (const x of [0.18, 0.53]) for (const [y, d] of [[0.25, 0.2], [0.47, 0.22]]) g.fillRect(w * x, h * y, w * 0.29, h * d);
  (g.fillStyle = '#8d9596'); for (const x of [0.2, 0.55]) g.fillRect(w * x, h * 0.74, w * 0.25, h * 0.2);
}
function mobile(g, w, h) {
  ground(g, w, h, '#1c7fb8'), says(g, 'LUCKY MOBILE', w / 2, h * 0.13, w * 0.8, 'plain', h * 0.1, '#e9f4fa');
  slats(g, w * 0.09, h * 0.29, w * 0.82, h * 0.71, '#8e9698', '#62696b'); const r = dice(9); scrawl(g, r, w * 0.14, h * 0.45, w * 0.7, h * 0.4, '#23282c', 7), scrawl(g, r, w * 0.16, h * 0.45, w * 0.66, h * 0.4, '#c9d3d6', 3);
}
function chemist(g, w, h) { ground(g, w, h, '#1c6b35'), says(g, 'ΦΑΡΜΑΚΕΙΟ', w * 0.58, h * 0.54, w * 0.72, 'plain', h * 0.56, '#eef6ee'), (g.fillStyle = '#7fd64a'), g.fillRect(w * 0.06, h * 0.4, h * 0.6, h * 0.2), g.fillRect(w * 0.06 + h * 0.2, h * 0.2, h * 0.2, h * 0.6); }
function tagged(g, w, h) { slats(g, 0, 0, w, h, '#7c6a58', '#54473b'); const r = dice(23); scrawl(g, r, w * 0.08, h * 0.35, w * 0.8, h * 0.5, '#4f9a3c', 8), scrawl(g, r, w * 0.1, h * 0.3, w * 0.8, h * 0.5, '#d9d2c6', 3); }
const hotelV = (g, w, h) => { ground(g, w, h, '#e6e3da'); const n = 5, b = h / n; [...'HOTEL'].forEach((c, k) => { (g.fillStyle = '#23262b'), g.fillRect(4, k * b + 3, w - 8, b - 6), says(g, c, w / 2, (k + 0.53) * b, w * 0.8, 'plain', b * 0.7, '#f1efe8', 800); }); };

const WIN = [3.2, 5.9, 8.7, 12.1, 15, 17.8], SIDE = [0.9, 3.4, 7.2, 10.4];
const banded = (f, a, z) => [0, 1, 2, 3, 4, 5, 6, 7].map((k) => [f, a, z, 0.1 + 0.57 * k, 0.57 * k + 0.6, 0, 0.09, k % 2 ? 0xdcc7a6 : PINK]);
const cream = {
  name: 'septemvriou-h2 cream', at: AT, seed: 8483, levels: 3, gf: 5.6, fh: 4.1, back: 0, first: 9, sun: true, paint: CREAM, slab: [0.2, EAVES], worn: 0.05,
  ring: [[17.6, 10.7, 0], [13.5, 31.9, 2], [5.8, 30.4, 0], [6.1, 28.9, 0], [0.5, 27.8, 1], [4.3, 8.1, 2]],
  frames: { A: { wall: 4 }, B: { wall: 5 }, H1: { wall: 5, from: [1.2, 1], to: [1.2, 0.15] } },
  storeys: { 4: [[20.06, 'blind']], 5: [[13.55, 'blind']] },
  plain: [['A', 0, null, -0.8, 5.6, 0, 0xd9c8a4], ['B', 0, null, -0.8, 5.6, 0, 0xcdbd9c, 0.4]],
  panes: [['A', 1.9, 4.4, 0.1, 3, 0.05, SHOP, BAKERY], ['A', 5.1, 6.9, 0.1, 3, 0.05, SHOP, BAKERY], ['A', 7.4, 10.3, 0.1, 3, 0.05, SHOP, BAKERY], ['A', 17, 19.4, 0.1, 2.9, 0.05, SHOP, PHARMACY], ['B', 9.8, 12, 0.1, 3, 0.05, SHOP, BAKERY]],
  boxes: [
    ...banded('A', 0, 1.6), ...banded('B', 12.25, 13.55),
    // the roof of the pavement runs round the corner: the long side takes the corner, 0.01 higher so that the two do not flicker
    ['A', -2.25, 19.9, 4.86, 5.1, 0, 2.3, BLACK], ['B', 5, 13.5, 4.85, 5.09, 0, 2.25, BLACK],
    ...[1.7, 4.75, 7.15, 10.6, 14, 19.6].flatMap((u) => [['A', u - 0.05, u + 0.05, 4.1, 4.86, 0, 0.12, BLACK], ['A', u - 0.05, u + 0.05, 4.66, 4.86, 0.12, 1.5, BLACK]]),
    ['A', 2.2, 4.2, 5.45, 5.65, 0, 0.9, 0xc9a98c], ['A', 4.6, 19.6, 5.45, 5.65, 0, 0.9, 0xc9a98c],
    ...WIN.map((u) => ['A', u - 0.95, u + 0.95, 9.52, 9.7, 0, 0.8, EAVES]),
    ['A', -0.4, 20.1, 13.45, 13.8, 0, 0.4, EAVES], ['B', 0, 13.55, 13.46, 13.79, 0, 0.4, EAVES], ['A', -0.65, 20.1, 13.8, 13.98, -0.6, 0.65, 0x70483c], ['B', 0, 13.55, 13.8, 13.97, -0.6, 0.65, 0x70483c],
    ['A', 10.45, 10.85, -0.8, 4.8, 0, 0.12, 0xd2c19e], ['A', 13.75, 14.15, -0.8, 4.8, 0, 0.12, 0xd2c19e], ['B', 3.6, 4.9, 0, 2.7, 0, 0.05, 0x3a3632],
    ['B', 1.21, 1.29, 6.4, 11.6, 0.15, 1, 0xd8d5cc],
  ],
  rails: [['A', 2.2, 4.2, 5.65, 0.95, 0.86, 'ornate', 0x6f7f82], ['A', 4.6, 19.6, 5.65, 0.95, 0.86, 'ornate', 0x6f7f82], ...WIN.map((u) => ['A', u - 0.93, u + 0.93, 9.7, 0.95, 0.76, 'ornate', 0x6f7f82])],
  boards: [
    ...WIN.flatMap((u) => [['A', u - 0.55, u + 0.55, 5.66, 8.4, 0.04, 'septemvriou-h2 french'], ['A', u - 0.55, u + 0.55, 9.71, 12.45, 0.04, 'septemvriou-h2 french']]),
    ...SIDE.flatMap((u) => [['B', u - 0.5, u + 0.5, 6.4, 8.4, 0.04, 'septemvriou-h2 french'], ['B', u - 0.5, u + 0.5, 10.4, 12.4, 0.04, 'septemvriou-h2 french']]),
    ['A', 1.9, 4.4, 3.25, 4.5, 0.08, 'septemvriou-h2 bakery', 0.3], ['A', 5.1, 6.9, 3.25, 4.5, 0.08, 'septemvriou-h2 flame', 0.3], ['A', 7.4, 10.3, 3.25, 4.5, 0.08, 'septemvriou-h2 coffee', 0.3],
    ['A', 10.9, 13.7, 0, 4.3, 0.06, 'septemvriou-h2 mobile'], ['A', 14.2, 19.7, 3.05, 4.2, 0.1, 'septemvriou-h2 chemist', 0.4], ['A', 14.4, 16.7, 0, 2.95, 0.06, 'septemvriou-h2 tagged'],
    ['B', 6.8, 9.2, 3.25, 4.5, 0.08, 'septemvriou-h2 cookies', 0.3], ['B', 9.7, 12.1, 3.25, 4.5, 0.08, 'septemvriou-h2 pastry', 0.3], ['H1', 0, 0.85, 6.45, 11.55, 0.02, 'septemvriou-h2 hotel'],
  ],
  pictures: {
    'septemvriou-h2 french': [90, 224, french], 'septemvriou-h2 bakery': [240, 120, sign('BAKERY')], 'septemvriou-h2 flame': [150, 104, flame], 'septemvriou-h2 coffee': [260, 112, sign('COFFEE')], 'septemvriou-h2 cookies': [230, 120, sign('COOKIES')], 'septemvriou-h2 pastry': [230, 120, sign('PASTRY')],
    'septemvriou-h2 mobile': [240, 368, mobile], 'septemvriou-h2 chemist': [460, 96, chemist], 'septemvriou-h2 tagged': [180, 230, tagged], 'septemvriou-h2 hotel': [54, 324, hotelV],
  },
  glows: [['A', 6, 1.4, 3.4, 3, 2.3, 1.3], ['A', 17.5, 1.4, 2.8, 2.2, 2.3, 1.2], ['B', 10.9, 1.3, 2.6, 2.2, 2.3, 1.1]],
  street: [['clear', 'A', 4, 3.3, 1.5, 'tree'], ['orange', 'A', 4, 3.3, 1.25], ['orange', 'A', 17, 3.3, 1.1]],
};

const GREY = 0xb9bbbd, TRIM = 0xc6c8c9, SOOT = 0x85868a, OCHRE = 0xb39a68, RUST = 0x5a4a40, TIN = 0x8b9092;
/** Corrugated sheets with paint on them: every stretch of the fence has its own. */
const tin = (seed, paints) => (g, w, h) => {
  const r = dice(seed); ground(g, w, h, '#7f878d');
  for (let x = 0; x < w; x += 7) (g.fillStyle = 'rgba(40,44,48,.38)'), g.fillRect(x, 0, 3, h), (g.fillStyle = 'rgba(225,230,232,.3)'), g.fillRect(x + 4, 0, 1.5, h);
  for (let k = 1; k < 5; k++) (g.fillStyle = 'rgba(30,32,34,.55)'), g.fillRect((w * k) / 5, 0, 2, h);
  for (let k = 0; k < 9; k++) (g.fillStyle = 'rgba(110,84,60,.16)'), g.fillRect(w * r(), h * 0.8 * r(), 20 + 30 * r(), h * 0.4);
  paints.forEach(([x, wide, col, thick, y = 0.2, high = 0.65]) => (scrawl(g, r, w * x, h * y, w * wide, h * high, col, thick), scrawl(g, r, w * x, h * y, w * wide, h * high, col, thick * 0.7)));
};
/** Old shutters gone pale, one leaf ajar where the window behind is dark. */
const shutters = (ajar) => (g, w, h) => {
  ground(g, w, h, '#191817'); const leaf = (x, b) => { (g.fillStyle = '#a5a79f'), g.fillRect(x, h * 0.1, b, h * 0.9), (g.fillStyle = '#33322f'); for (let k = 0; k < 2; k++) for (const [y, d] of [[0.14, 0.24], [0.42, 0.26], [0.72, 0.22]]) g.fillRect(x + b * (0.16 + 0.42 * k), h * y, b * 0.26, h * d); };
  leaf(w * 0.05, w * 0.43), ajar ? leaf(w * 0.82, w * 0.15) : leaf(w * 0.52, w * 0.43);
};
function bay(g, w, h) { // only what shows above the fence is worth painting
  ground(g, w, h, '#3c3b38'); for (let k = 0; k < 3; k++) {
    const x = (w * k) / 3 + 10, b = w / 3 - 20; (g.fillStyle = '#1b1b1b'), g.fillRect(x, h * 0.05, b, h * 0.3), (g.fillStyle = '#6a6c69'), g.fillRect(x + b * 0.48, h * 0.05, 4, h * 0.3), g.fillRect(x, h * 0.35, b, h * 0.07);
    k === 2 ? ((g.fillStyle = '#232221'), g.fillRect(x, h * 0.44, b, h * 0.56)) : slats(g, x, h * 0.44, b, h * 0.56, '#85847e', '#575650', 5);
  }
  (g.fillStyle = '#7a7d7b'); for (let k = 0; k <= 3; k++) g.fillRect((w * k) / 3 - 8, 0, 16, h);
}
function gap(g, w, h) { ground(g, w, h, '#1d1b19'), (g.fillStyle = '#8b9390'), g.fillRect(w * 0.06, h * 0.04, w * 0.88, h * 0.3), (g.fillStyle = '#5a4131'), g.fillRect(w * 0.04, h * 0.36, w * 0.92, h * 0.12), slats(g, w * 0.06, h * 0.52, w * 0.88, h * 0.48, '#7c7a72', '#4f4d47', 5); }
function panel(g, w, h) { ground(g, w, h, '#a5a096'); const r = dice(31); scrawl(g, r, w * 0.1, h * 0.2, w * 0.8, h * 0.6, '#262422', 6); }
function sale(g, w, h) { ground(g, w, h, '#e4e6ea'), says(g, 'BUILDING', w / 2, h * 0.3, w * 0.9, 'plain', h * 0.24, '#39415c'), says(g, 'FOR SALE', w / 2, h * 0.62, w * 0.9, 'plain', h * 0.24, '#39415c'); }

const LEFT = [1.3, 4, 6.7], MID = [10.3, 13.1, 16], RIGHT = [19.8, 22.3, 24.8, 27.8], SOUTH = [2.2, 5.4, 8.6, 11.6];
const E1 = [...LEFT, ...MID, ...RIGHT];
const frame = (f, u, y0, y1) => [[f, u - 0.82, u - 0.58, y0, y1, 0, 0.12, TRIM], [f, u + 0.58, u + 0.82, y0, y1, 0, 0.12, TRIM], [f, u - 0.82, u + 0.82, y1, y1 + 0.24, 0, 0.13, TRIM], [f, u - 0.92, u + 0.92, y0 - 0.2, y0, 0, 0.24, SOOT]];
const lid = (f, u) => [[f, u - 1, u + 1, 10.72, 10.92, 0, 0.42, SOOT], [f, u - 0.85, u + 0.85, 10.54, 10.72, 0, 0.22, TRIM]];
const leaves = (f, us, y0, y1) => us.map((u, k) => [f, u - 0.58, u + 0.58, y0, y1, 0.04, k % 3 === 1 ? 'septemvriou-h2 ajar' : 'septemvriou-h2 shut']);
const courses = (f, a, z) => [0, 1, 2, 3, 4, 5, 6].map((k) => [f, a, z, 2.2 + 0.58 * k, 2.68 + 0.58 * k, 0, 0.1, k % 2 ? GREY : SOOT]);
const grey = {
  name: 'septemvriou-h2 grey', at: AT, seed: 8977, levels: 3, gf: 6.5, fh: 4.7, back: 0, first: 9, sun: true, paint: GREY, slab: [0.2, SOOT], worn: 0.8,
  ring: [[-25.6, -13.2, 2], [-23.4, -12.8, 2], [-20.6, -27.9, 2], [-22.8, -28.3, 0], [-21.5, -35, 2], [-19.3, -34.6, 2], [-18.7, -37.6, 0], [-6.4, -35.3, 1], [-12.09, -6.07, 1], [-13.97, -4.79, 1], [-26.8, -7.2, 0]],
  frames: { E: { wall: 7 }, C: { wall: 8 }, S: { wall: 9 }, K: { wall: 7, from: [-4.2, 0], to: [-1.6, 2.6] }, T1: { wall: 7, from: [18.9, 0.15], to: [18.9, 1.05] }, T2: { wall: 7, from: [18.8, 1.05], to: [18.8, 0.15] } },
  storeys: { 7: [[29.78, 'blind']], 8: [[2.27, 'blind']], 9: [[13.05, 'blind', { worn: 0.95 }]] },
  plain: [['E', 0, null, -0.8, 6.5, 0, 0x96989a, 0.8], ['C', 0, null, -0.8, 6.5, 0, GREY, 0.8], ['S', 0, null, -0.8, 6.5, 0, 0x2e2a27, 0.9]],
  // the corner of the house is round
  rounds: [['E', 0, -1.6, 1.6, -0.8, 15.9, GREY, -90, 0], ['E', 0, -1.6, 1.78, 6.2, 6.6, SOOT, -90, 0], ['E', 0, -1.6, 1.72, 11.1, 11.3, SOOT, -90, 0], ['E', 0, -1.6, 2.4, 15.9, 16.6, SOOT, -90, 0], ['E', 0, -1.6, 1.62, 16.6, 17.6, TRIM, -90, 0],
    ...[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((k) => ['E', 0, -1.6, 1.64, 7.3 + 0.78 * k, 7.34 + 0.78 * k, 0x74767a, -90, 0])],
  boxes: [
    ...E1.flatMap((u) => [...frame('E', u, 7.6, 10.3), ...frame('E', u, 12.3, 14.9), ...lid('E', u)]), ...SOUTH.flatMap((u) => [...frame('S', u, 7.6, 10.3), ...frame('S', u, 12.3, 14.9), ...lid('S', u)]),
    ...[8.5, 11.7, 14.55, 17.9].map((u) => ['E', u - 0.4, u + 0.4, 6.6, 15.9, 0, 0.2, GREY]), ...[8.5, 11.7, 14.55, 17.9].map((u) => ['E', u - 0.5, u + 0.5, 15.1, 15.5, 0, 0.32, TRIM]),
    ['E', 0, 29.78, 6.2, 6.6, 0, 0.18, SOOT], ['S', 0, 13.05, 6.21, 6.59, 0, 0.18, 0x66666a], ['E', 0, 29.78, 15.9, 16.6, 0, 0.8, SOOT], ['S', 0, 13.05, 15.9, 16.6, 0, 0.8, 0x6f6f70], ['E', 7.9, 18.5, 15.95, 16.75, 0.8, 1.15, SOOT],
    ['E', 0, 29.78, 16.6, 17.4, -0.3, 0, TRIM], ['S', 0, 13.05, 16.6, 17.4, -0.3, 0, TRIM], ...[8.5, 17.9].map((u) => ['E', u - 0.4, u + 0.4, 16.6, 18, -0.35, 0.1, TRIM]), ['S', 0, 0.8, 16.6, 18, -0.35, 0.05, TRIM],
    ['E', 18.8, 21.8, 16.6, 19.4, -3, -0.35, 0xd2d4d5], ['E', 26.6, 29.5, 16.6, 19.4, -3, -0.35, 0xd2d4d5],
    // balconies: the long one over the middle of the avenue side, the blue one over Σατωβριάνδου
    ['E', 8.6, 18, 6.6, 6.85, 0, 1.1, SOOT], ['S', 3.9, 10.3, 6.6, 6.85, 0, 1.1, 0x6f6f70], ...[4.1, 7, 10.1].map((u) => ['S', u - 0.15, u + 0.15, 6.05, 6.6, 0, 0.7, 0x6f6f70]),
    ...courses('E', 0, 0.35), ...courses('E', 25.4, 26.4),
    ...[[7.9, 9.1], [11.4, 12.1], [14.3, 15], [17.3, 18.5]].map(([a, z]) => ['E', a, z, -0.8, 6.2, 0, 0.22, OCHRE]), ...[[0, 1], [3.5, 4.2], [6.7, 7.4], [9.8, 10.5]].map(([a, z]) => ['S', a, z, -0.8, 6.2, 0, 0.25, 0x5c5a56]), ['S', 12, 13.05, -0.8, 6.2, 0, 0.05, GREY], ...courses('S', 12, 13.05),
    // what is left of the canopy: iron arms and an edge, the glass long gone
    ...[1, 4.2, 7.4, 10.6, 13.8, 17, 20.2, 23.4, 26.6, 29.4].flatMap((u) => [['E', u, u + 0.07, 5.75, 5.82, 0.1, 2.6, RUST], ['E', u, u + 0.07, 5.45, 5.52, 0.1, 2.2, RUST], ...[0.7, 1.4, 2.1].map((o) => ['E', u, u + 0.06, 5.52, 5.75, o, o + 0.06, RUST])]),
    ...[0.6, 3.8, 7, 10.2, 12.9].flatMap((u) => [['S', u, u + 0.07, 5.75, 5.82, 0.1, 2.6, RUST], ['S', u, u + 0.07, 5.45, 5.52, 0.1, 2.2, RUST]]),
    ...[[2.55, 5.72, 5.86], [1.5, 5.82, 5.87]].flatMap(([o, a, z]) => [['E', -1.6, 29.7, a, z, o, o + 0.07, RUST], ['S', 0, 14.65, a, z, o, o + 0.07, RUST]]), ['K', 0, 3.68, 5.73, 5.85, -0.07, 0, RUST],
    ['E', -2.6, 29.7, -0.3, 2.5, 1.22, 1.28, TIN], ['S', 0, 15.9, -0.3, 2.5, 0.92, 0.98, TIN], ['E', 18.81, 18.89, 8.5, 14.1, 0.15, 1.05, 0xd8d5cc],
  ],
  rails: [['E', 8.6, 18, 6.85, 0.95, 1.05, 'ornate', 0x6d6a62], ['S', 3.9, 10.3, 6.85, 1, 1.05, 'ornate', 0x86a5ab]],
  boards: [
    ...leaves('E', E1, 7.6, 10.3), ...leaves('E', [...E1].reverse(), 12.3, 14.9), ...leaves('S', SOUTH, 7.6, 10.3), ...leaves('S', [...SOUTH].reverse(), 12.3, 14.9),
    ['E', 19.7, 20.9, 17.2, 19, -0.33, 'septemvriou-h2 shut'], ['E', 27.5, 28.7, 17.2, 19, -0.33, 'septemvriou-h2 shut'],
    ['E', 0.4, 7.8, 2.2, 6.15, 0.05, 'septemvriou-h2 bay'], ['E', 18.6, 25.3, 2.2, 6.15, 0.05, 'septemvriou-h2 bay'], ...[[9.1, 11.4], [12.1, 14.3], [15, 17.3]].map(([a, z]) => ['E', a, z, 2.2, 6.15, 0.05, 'septemvriou-h2 gap']),
    ['S', 7.5, 9.7, 2.3, 4.3, 0.05, 'septemvriou-h2 panel'], ['S', 10.6, 11.9, 2.3, 4.3, 0.05, 'septemvriou-h2 panel'],
    ['E', -2.6, 5.5, -0.1, 2.5, 1.3, 'septemvriou-h2 tin1'], ['E', 5.5, 13.6, -0.1, 2.5, 1.3, 'septemvriou-h2 tin2'], ['E', 13.6, 21.7, -0.1, 2.5, 1.3, 'septemvriou-h2 tin3'], ['E', 21.7, 29.7, -0.1, 2.5, 1.3, 'septemvriou-h2 tin1'],
    ['S', 0, 7.9, -0.1, 2.5, 1, 'septemvriou-h2 tin4'], ['S', 7.9, 15.9, -0.1, 2.5, 1, 'septemvriou-h2 tin5'],
    ['C', 0.15, 2.1, 10.3, 11.7, 0.62, 'septemvriou-h2 sale'], ['T1', 0, 0.9, 8.55, 14.05, 0.02, 'septemvriou-h2 hotel2'], ['T2', 0, 0.9, 8.55, 14.05, 0.02, 'septemvriou-h2 hotel2'],
  ],
  pictures: {
    'septemvriou-h2 shut': [80, 180, shutters(false)], 'septemvriou-h2 ajar': [80, 180, shutters(true)], 'septemvriou-h2 bay': [400, 212, bay], 'septemvriou-h2 gap': [130, 212, gap], 'septemvriou-h2 panel': [120, 110, panel], 'septemvriou-h2 sale': [180, 120, sale], 'septemvriou-h2 hotel2': [54, 324, hotelV],
    'septemvriou-h2 tin1': [480, 154, tin(5, [[0.03, 0.3, '#24272a', 4], [0.4, 0.25, '#5d4a74', 3], [0.68, 0.28, '#24272a', 4]])], 'septemvriou-h2 tin2': [480, 154, tin(8, [[0.02, 0.4, '#3a3f42', 3], [0.5, 0.45, '#b3282b', 3]])],
    'septemvriou-h2 tin3': [480, 154, tin(12, [[0.03, 0.42, '#1f2224', 3], [0.55, 0.17, '#9fae3a', 9], [0.78, 0.18, '#c2ab35', 8]])], 'septemvriou-h2 tin4': [480, 154, tin(15, [[0.02, 0.4, '#1c1e20', 7], [0.5, 0.2, '#b3282b', 4, 0.05, 0.4], [0.6, 0.38, '#1c1e20', 9]])], 'septemvriou-h2 tin5': [480, 154, tin(19, [[0.02, 0.5, '#17191b', 10], [0.55, 0.42, '#17191b', 9]])],
  },
  // evergreens in the photographs, green in December too: the mulberries of the game stand bare then
  street: [['clear', 'E', 3.9, 3.7, 1.8, 'tree'], ['orange', 'E', 9.5, 3.5, 1.7], ['orange', 'E', 16.3, 3.5, 1.3], ['orange', 'E', 21.7, 3.5, 1.4], ['orange', 'E', 26.9, 3.5, 1.7], ...[-0.5, 2, 4.5, 7].map((u) => ['bollard', 'E', u, 3.9])],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '15_22': { 8483: cream, 8977: grey } };
