// Ανδρέα Συγγρού with Πετμεζά, measured on panoramas of July 2022 and November 2025 (Mapillary 5514105005301262, 741738640217688, 1021206778564349, 1434123053737234, 389363339987342, 787705242665308, 543793250493741,
// 1105614888314586, 1156681686018804, 1195919402458311, 710374904903819, 1555076725839081, 393354672635041, 465268192058839, 1466391703825024, 8185397268152113, 905700480386512). The glass offices end eight metres before the corner that the map gives them: two photographs from different sides agree on that.
import { BIG, CAFE, CLOTHES, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [-540, 1050], range = (n) => Array.from({ length: n }, (_, k) => k);
/** More layers of the wall shader: a strip of office windows, a front of glass. */
const STRIP = 6, CURTAIN = 12;
const long = (ring, i) => { const a = ring[i], b = ring[(i + 1) % ring.length]; return Math.hypot(a[0] - b[0], a[1] - b[1]); };
/** Fronts without the game's balconies, by name and number of the wall. */
const blind = (ring, names, more = {}) => ({ ring, frames: { ...Object.fromEntries(Object.entries(names).map(([f, wall]) => [f, { wall }])), ...more }, storeys: Object.fromEntries(Object.values(names).map((i) => [i, [[long(ring, i), 'blind']]])) });
const cooler = (f, u, y, o = 0.02) => [f, u, u + 0.8, y, y + 0.55, o, o + 0.34, 0xdcdad3];
/** All pictures of a corner share 1.2 million pixels: a picture that can do with fewer is drawn as before, only smaller. */
const less = (k, [w, h, draw]) => [Math.round(w * k), Math.round(h * k), (g) => (g.scale(k, k), draw(g, w, h))];
const slats = (col, dark) => (g, w, h) => { ground(g, w, h, col); for (let y = 0; y < h; y += 7) (g.fillStyle = dark), g.fillRect(0, y, w, 3); };

// ---- south: offices behind deep ledges, two blank walls at the corner, a bakery of bricks and dark wood under them
const CONC = 0xcfc8bd, WORN = 0xb9b0a4, KG = 5, KF = 2.95, BRICK = '#8d6a5b';
const kRing = [[-4.7, 21.1, 1], [2.1, 14.5, 1], [6.4, 18.7, 1], [9.2, 16, 1], [16.2, 24, 0], [11.3, 28.9, 2], [9.7, 27.4, 2], [5.8, 31.3, 0]];
function baker(g, w, h) {
  ground(g, w, h, '#231a18'); const x = w / 2, y = h * 0.6, r = h * 0.3;
  (g.fillStyle = '#c99a3e'), g.beginPath(); for (const [dx, q] of [[-0.95, 0.62], [0.95, 0.62], [0, 0.98], [-0.5, 0.82], [0.5, 0.82]]) g.moveTo(x + dx * r + q * r, y), g.arc(x + dx * r, y, q * r, 0, 7); g.fill();
  g.beginPath(), g.arc(x, h * 0.25, h * 0.1, 0, 7), g.ellipse(x, h * 0.13, h * 0.13, h * 0.08, 0, 0, 7), g.fill();
  (g.fillStyle = '#3a2415'), g.fillRect(x - r * 1.35, y + r * 0.34, r * 2.7, 2), says(g, 'ΚΟΥΛΟΥΡΑΔΕΣ', x, y + 1, r * 2.95, 'comic', h * 0.15, '#2a1a10');
}
function bricks(g, w, h) {
  ground(g, w, h, '#54423b'); let s = 9; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let y = 0, k = 0; y < h; y += 9, k++) for (let x = -(k % 2) * 13; x < w; x += 26) (g.fillStyle = [BRICK, '#a5897a', '#7b5548', '#b9a598'][Math.floor(4 * r())]), g.fillRect(x + 1, y + 1, 24, 7);
}
/** A window of the bakery over its dark counter, with a row of small rings along the edge. */
function counter(g, w, h) {
  ground(g, w, h, '#2a1b18'); const f = g.createLinearGradient(0, 0, 0, h * 0.56); f.addColorStop(0, '#4a3524'), f.addColorStop(1, '#1b1411'), (g.fillStyle = f), g.fillRect(6, 4, w - 12, h * 0.54);
  let s = 5; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (const y of [0.36, 0.5]) for (let x = 14; x < w - 24; x += 15) (g.strokeStyle = ['#c98d3f', '#a8692a', '#ddb36c'][Math.floor(3 * r())]), (g.lineWidth = 4), g.beginPath(), g.arc(x + 7, h * y, 4.5, 0, 7), g.stroke();
  (g.fillStyle = '#1a100e'), g.fillRect(w / 2 - 2, 0, 4, h * 0.58), (g.fillStyle = '#c9bfae'); for (let x = 5; x < w; x += 11) g.beginPath(), g.arc(x, h * 0.61, 2.6, 0, 7), g.fill();
  g.strokeStyle = '#6d4028', g.lineWidth = 4, g.strokeRect(w * 0.14, h * 0.69, w * 0.72, h * 0.23), g.beginPath(), g.moveTo(w * 0.14, h * 0.69), g.lineTo(w * 0.86, h * 0.92), g.moveTo(w * 0.86, h * 0.69), g.lineTo(w * 0.14, h * 0.92), g.stroke();
}
const ledges = (f, a, z, l) => range(7).flatMap((k) => [[f, 0, l, KG + KF * k - 0.25, KG + KF * k + 0.2, 0, 0.75, k === 0 ? WORN : CONC], [f, a, z, KG + KF * k + 0.78, KG + KF * k + 0.86, 0.5, 0.56, 0x4b4744]]);
const koul = {
  name: 'syggrou-petmeza bakery', at: AT, seed: 156, levels: 8, gf: KG, fh: KF, back: 0, first: 9, style: 5, paint: CONC, worn: { A: 0.5, B: 0.5 },
  ...blind(kRing, { S: 0, A: 1, B: 2, P: 3 }, { hall: { wall: 0, from: [0, -4], to: [9.48, -4] }, wing: { wall: 0, from: [9.1, -4], to: [9.1, 0] } }),
  plain: [['S', 0, null, 4.5, KG, 0, WORN], ['hall', 0, null, -0.8, KG, 0, 0x8d8680], ['wing', 0, null, -0.8, KG, 0, 0x5f4a4b], ['A', 0, null, -0.8, KG, 0, 0x6b5d57], ['B', 0, null, -0.8, KG, 0, 0x2a1f1c], ['P', 0, null, -0.8, KG, 0, 0x2a1f1c],
    ['A', 0.4, 5.6, KG + 0.1, KG + 3.6, 0.03, 0xa38f84], ['A', 1, 3.4, KG + 6, KG + 18, 0.03, 0xaba094], ['B', 0.3, 3.7, KG + 0.1, KG + 4.4, 0.03, 0xa08b80], ['B', 1.6, 3.2, KG + 7.4, KG + 18.5, 0.03, 0xa99d92]],
  panes: [...range(7).flatMap((k) => [['S', 0.55, 8.95, KG + 0.95 + KF * k, KG + 2.5 + KF * k, 0.04, STRIP, 0, 3, k + 1], ['P', 0.5, 10.2, KG + 0.95 + KF * k, KG + 2.5 + KF * k, 0.04, STRIP, 0, 3, k + 1]]), ...range(5).map((k) => ['A', 5.45, 5.95, KG + 1.6 + KF * (k + 1), KG + 2.4 + KF * (k + 1), 0.06, WINDOW, 0, 1, k + 2])],
  boxes: [
    ...ledges('S', 0.45, 9.05, 9.48), ...ledges('P', 0.4, 10.3, 10.63), ...[['S', 0, 0.42], ['S', 9.06, 9.48], ['P', 0, 0.42], ['P', 10.2, 10.63]].map(([f, a, z]) => [f, a, z, KG, KG + KF * 7, 0, 0.8, CONC]),
    ...[['S', 9.48], ['P', 10.63]].map(([f, l]) => [f, 0, l, KG + KF * 7 - 0.3, KG + KF * 7 + 0.1, -0.2, 0.85, CONC]),
    ['S', 0, 0.55, -0.8, 4.5, -0.6, 0, 0xb5aba1], ['S', 8.85, 9.48, -0.8, 4.5, -0.6, 0, 0x9c948c], ['hall', 4.6, 7.6, -0.6, 4.4, 0, 1.6, 0xc2bcb3],
    ['P', 0, 0.75, -0.8, KG - 0.25, 0, 0.1, 0x57504b], ...[[3, 1], [6.4, 1], [1.4, 2], [5.6, 2], [7, 3], [2.2, 4], [4.8, 5], [1.2, 3]].map(([u, k]) => cooler('S', u, KG + 0.2 + KF * k, 0.2)), ...[[7.2, 0], [8.8, 1], [2, 1], [6.4, 2], [3.4, 3], [8.4, 4]].map(([u, k]) => cooler('P', u, KG + 0.2 + KF * k, 0.2)),
  ],
  floors: [['S', [[0, 0], [9.48, 0], [9.48, -4], [0, -4]], 4.55, false, 0xa09a92]],
  boards: [
    ...[4.75, 7.95, 9.95].map((u) => ['P', u, u + 0.65, -0.4, 4.6, 0.12, 'bricks']), ['P', 5.45, 7.9, 0, 3.05, 0.06, 'counter', 0.15], ['P', 8.65, 9.9, 0, 3.05, 0.06, 'counter', 0.15], ['P', 5.9, 9.4, 3.05, 4.7, 0.16, 'baker', 0.25], ['P', 1, 4.6, -0.3, 3.4, 0.06, 'down'],
    ['B', 0.1, 0.75, -0.4, 4.6, 0.12, 'bricks'], ['B', 0.8, 3.7, 0, 3.05, 0.06, 'counter', 0.15], ['B', 0.5, 3.8, 3.05, 4.7, 0.1, 'baker', 0.25],
    ['A', 0.6, 5.6, 0, 3.4, 0.06, 'scrawl'], ['hall', 0.3, 4.55, 2.45, 4.4, 0.06, 'escape', 0.3], ['hall', 0.4, 4.4, 0, 2.4, 0.05, 'office', 0.2],
    ['S', 6.1, 8.9, KG + 1, KG + 2.65, 0.3, 'rent', 0.1], ['S', 0.6, 2.9, KG + 1, KG + 2.5, 0.08, 'poster', 0.05],
  ],
  pictures: {
    baker: [340, 160, baker], bricks: [52, 400, bricks], counter: [240, 290, counter], down: [180, 185, slats('#2f2625', '#1d1716')],
    escape: [430, 195, (g, w, h) => { ground(g, w, h, '#d99a1c'), (g.fillStyle = '#8c6a24'), g.fillRect(w * 0.04, h * 0.06, w * 0.92, h * 0.42), (g.fillStyle = '#b98a2c'), g.fillRect(w * 0.27, h * 0.06, 8, h * 0.42); says(g, 'escape', w * 0.5, h * 0.7, w * 0.8, 'plain', h * 0.36, '#4a2413', 800); }],
    rent: [300, 176, (g, w, h) => { ground(g, w, h, '#e3d58a'), says(g, 'escape', w / 2, h * 0.26, w * 0.75, 'plain', 54, '#8a8f86', 800), says(g, 'RENT A CAR', w / 2, h * 0.7, w * 0.86, 'plain', 46, '#2b3550', 800); }],
    poster: [120, 78, (g, w, h) => { ground(g, w, h, '#c9d6e2'), (g.fillStyle = '#8fa9c4'), g.fillRect(8, h * 0.55, w - 16, h * 0.3), (g.fillStyle = '#eef2f4'), g.fillRect(w * 0.56, 0, 4, h); }],
    office: [240, 144, (g, w, h) => { ground(g, w, h, '#3a2f22'), (g.fillStyle = '#c9a45a'), g.fillRect(6, 6, w * 0.3, h - 12), (g.fillStyle = '#6f5a3a'), g.fillRect(w * 0.36, 6, w * 0.6, h - 12), (g.fillStyle = '#5c2d5e'), g.fillRect(w * 0.46, h * 0.2, w * 0.2, h * 0.2), (g.fillStyle = '#1f1b18'); for (const x of [0, 0.33, 0.66, 0.985]) g.fillRect(w * x, 0, 5, h); }],
    scrawl: less(0.72, [330, 224, (g, w, h) => { ground(g, w, h, '#332a28'); let s = 23; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; for (let k = 0; k < 16; k++) { (g.strokeStyle = ['#b9b2a8', '#7c3a3a', '#6b7f8c', '#cfc7bb'][k % 4]), (g.lineWidth = 3), g.beginPath(); let x = w * r() * 0.9, y = h * (0.25 + 0.6 * r()); g.moveTo(x, y); for (let j = 0; j < 4; j++) g.quadraticCurveTo(x + 6, y - 34 * r(), (x += 13), y + 14 * r()); g.stroke(); } }]),
  },
  glows: [['P', 7.6, 1.3, 3, 2.6, 1.9, 1], ['B', 2, 1.3, 2.8, 2.6, 1.9, 1]],
};

// ---- east: steel and blue glass over an open gallery, a hall of glass on the ground floor, and the white hotel behind
const STEEL = 0xd3d7dc, GG = 7.4, GF = 3.9, W0 = 9.34, HOTEL = 27, SMOKE = 0x2c3136;
const gRing = [[20.3, 4, 1], [26.7, -2.8, 0], [40.3, 1.1, 2], [50.3, 15.8, 2], [59.7, 25.9, 0], [52.5, 33.8, 1]], P0 = long(gRing, 5);
const glass = {
  name: 'syggrou-petmeza glass', at: AT, seed: 31145, levels: 5, gf: GG, fh: GF, back: 0, first: 9, style: 5, paint: STEEL,
  ...blind(gRing, { S: 0, P: 5 }, { sIn: { wall: 0, from: [0, -2.6], to: [W0 - 2.6, -2.6] }, pIn: { wall: 5, from: [2.6, -2.6], to: [HOTEL, -2.6] } }),
  plain: [['S', 0, null, -0.8, 5.2, 0, 0x8b8f92], ['P', 0, null, -0.8, 5.2, 0, 0x8b8f92], ['sIn', 0, null, 5, GG, 0, SMOKE], ['pIn', 0, null, 5, GG, 0, SMOKE], ['P', HOTEL, null, -0.8, 23, 0.03, 0xeeede9]],
  panes: [
    ['S', 0.6, 1.85, 0, 2.6, 0.04, DOOR], 
    ...range(5).map((k) => ['P', HOTEL + 1.2, P0 - 1, 5.9 + 3.35 * k, 8 + 3.35 * k, 0.06, WINDOW, 0, 5, k + 1]),
    ['P', HOTEL + 0.8, P0 - 0.8, 0, 3.4, 0.06, BIG, CAFE, 5],
  ],
  boxes: [
    ['S', -0.02, W0, 4.1, 5.15, -2.6, 0.55, 0xeeefef], ['P', -0.55, HOTEL - 5, 4.1, 5.15, -2.6, 0.55, 0xeeefef], ['S', 0, 0.55, -0.8, 4.1, 0, 0.3, 0xe6e7e7], ['P', 0, 21.6, -0.8, 0.68, 0, 0.22, 0xdcdcd8],
    ...[2.9, 5.1, 7.3].map((u) => ['S', u, u + 0.07, 0, 4.1, 0.04, 0.12, 0xa3a8ac]), ...range(10).map((k) => ['P', 2.1 * (k + 1), 2.1 * (k + 1) + 0.07, 0.7, 4.1, 0.04, 0.12, 0xa3a8ac]), ['S', 0.6, W0, 2.65, 2.72, 0.04, 0.12, 0xa3a8ac], ['P', 0, 21.6, 2.65, 2.72, 0.04, 0.12, 0xa3a8ac], ['P', 11.6, 12.4, -0.8, 4.1, 0, 0.16, 0x35393d],
    // steel sheets between the bands of glass, and the seams in them
    ...range(4).flatMap((k) => [['S', 0, W0, GG + GF * k + 0.62, GG + GF * k + 0.65, 0, 0.03, 0xb0b5ba], ['P', 0, HOTEL, GG + GF * k + 0.62, GG + GF * k + 0.65, 0, 0.03, 0xb0b5ba]]),
    ...range(7).map((k) => ['S', 1.33 * (k + 1), 1.33 * (k + 1) + 0.04, GG, 23, 0, 0.07, 0xaab0b6]), ...range(19).map((k) => ['P', 1.35 * (k + 1), 1.35 * (k + 1) + 0.04, GG, 23, 0, 0.07, 0xaab0b6]),
    ['S', 0, 0.9, 5.15, GG, -2.6, 0, 0xe6e8ea], ['S', W0 - 0.03, W0, GG, 23, 0, 0.09, 0x9aa0a6],
    // the wall in grey stone by the steps, and the hotel
    ['P', 21.9, HOTEL - 0.3, -0.8, 6.6, 0, 1.4, 0xc4c5c3], ...range(5).flatMap((k) => [['P', HOTEL + 0.3, P0, 4.7 + 3.35 * k, 5.7 + 3.35 * k, 0, 1.1, 0xf4f3ef]]), ...range(6).map((k) => ['P', HOTEL + 0.4 + k * 3.2, HOTEL + 0.75 + k * 3.2, 4.7, 23, 0, 0.5, 0xf4f3ef]), ['P', HOTEL - 0.3, HOTEL + 0.35, -0.8, 23.6, -0.4, 1.3, 0xf4f3ef],
  ],
  floors: [['S', [[0, 0], [W0, 0], [W0 - 2.6, -2.6], [0, -2.6]], GG, false, 0x3b3f43], ['P', [[0, 0], [HOTEL, 0], [HOTEL, -2.6], [2.6, -2.6]], GG, false, 0x3b3f43]],
  rails: [['S', 0.9, W0, 5.15, 0.9, 0.35, 'bars', 0x55595d], ['P', -0.3, 21.6, 5.15, 0.9, 0.35, 'bars', 0x55595d]],
  // painted, because the shader's office glass is as pale as the steel by day, and it is the blue bands one knows the house by
  boards: [['S', 1.9, W0 - 0.1, 0.05, 4.05, 0.05, 'hall', 0.12], ...range(3).map((j) => ['P', 0.1 + 7.16 * j, 7.26 + 7.16 * j, 0.68, 4.05, 0.05, 'hall', 0.12]), ...range(4).flatMap((k) => [['S', 0.9, W0 - 0.06, GG + 1.05 + GF * k, GG + 3.35 + GF * k, 0.05, 'sky'], ...range(3).map((j) => ['P', 0.06 + 8.75 * j, 8.81 + 8.75 * j, GG + 1.05 + GF * k, GG + 3.35 + GF * k, 0.05, 'sky'])]),
    ['P', HOTEL - 0.28, HOTEL + 0.33, 8, 21, 1.33, 'hotel', 0.5]],
  pictures: {
    hall: less(0.6, [420, 230, (g, w, h) => { const f = g.createLinearGradient(0, 0, w * 0.3, h); f.addColorStop(0, '#2c3a40'), f.addColorStop(1, '#171c1f'), (g.fillStyle = f), g.fillRect(0, 0, w, h); [[0.12, '#33607a'], [0.3, '#6a5a44'], [0.55, '#5d6a62'], [0.78, '#7a6b52']].forEach(([x, c]) => { (g.fillStyle = c), g.fillRect(w * x, h * 0.42, w * 0.05, h * 0.5); }); (g.fillStyle = 'rgba(190,210,220,.12)'), g.fillRect(w * 0.4, 0, w * 0.1, h), (g.fillStyle = '#d9d2ba'); for (const x of [0.2, 0.48, 0.86]) g.fillRect(w * x, h * 0.12, 26, 4); }]),
    sky: [420, 112, (g, w, h) => { const f = g.createLinearGradient(0, 0, w * 0.3, h); f.addColorStop(0, '#5b80a6'), f.addColorStop(0.5, '#34557a'), f.addColorStop(1, '#223a55'), (g.fillStyle = f), g.fillRect(0, 0, w, h); for (let k = 0; k < 7; k++) (g.fillStyle = `rgba(${k % 3 ? '20,34,52' : '170,200,225'},.08)`), g.fillRect((w * k) / 7, 0, w / 7, h); (g.fillStyle = '#26323f'); for (let k = 0; k <= 7; k++) g.fillRect((w * k) / 7 - 1.5, 0, 3, h); }],
    hotel: [40, 700, (g, w, h) => { ground(g, w, h, '#f4f3ef'); [...'HOTEL'].forEach((c, k) => says(g, c, w / 2, h * (0.12 + k * 0.19), w, 'plain', 42, '#2a4f9c')); }] },
  glows: [['S', 5, 1.4, 3.4, 1.8, 1.9, 1.9], ['P', 6, 1.4, 3.4, 1.8, 1.9, 1.9], ['P', 16, 1.4, 3.4, 1.8, 1.9, 1.9]],
};

// ---- north-east along Συγγρού: long white ledges over a green gate, Tourism Services
const GREEN = 0x3fa088, TG = 6, TF = 3.2, TL = 17.97, tRing = [[51.9, 4.1, 0], [26.7, -2.8, 1], [23.3, -5.4, 1], [36.3, -17.8, 0], [46.1, -10.2, 2], [43.9, -8.1, 2], [47.5, -5.3, 2], [50.1, -7.4, 0], [58.5, -1.6, 2]];
const tourism = {
  name: 'syggrou-petmeza tourism', at: AT, seed: 31148, levels: 6, gf: TG, fh: TF, back: 0, first: 9, style: 5, paint: 0xeceae4,
  ...blind(tRing, { A: 1, S: 2 }, { hall: { wall: 2, from: [3.6, -5], to: [14, -5] }, le: { wall: 2, from: [3.6, 0], to: [3.6, -5] }, ri: { wall: 2, from: [14, -5], to: [14, 0] } }),
  plain: [['A', 0, null, -0.8, TG, 0, 0xe3e2dd], ['S', 0, 3.6, -0.8, TG, 0, GREEN], ['S', 14, null, -0.8, TG, 0, GREEN], ['S', 3.6, 14, 4.2, TG, 0, GREEN], ['hall', 0, null, -0.8, 4.2, 0, 0x77736d], ['le', 0, null, -0.8, 4.2, 0, 0x8d8983], ['ri', 0, null, -0.8, 4.2, 0, 0x3a8c78], ['S', 1.1, 15.4, TG + 4 * TF + 0.5, TG + 5 * TF - 0.55, 0.03, 0xb4b0a8]],
  panes: [...range(4).map((k) => ['S', 1.2, 15.3, TG + 0.85 + TF * k, TG + 2.25 + TF * k, 0.04, STRIP, 0, 5, k + 1]), ['S', 2, 14.6, TG + 4 * TF + 0.7, TG + 4 * TF + 2.4, 0.06, CURTAIN, OFFICE, 4, 5], ['hall', 1, 7, 0, 2.7, 0.04, BIG, OFFICE, 2]],
  boxes: [
    ...range(4).flatMap((k) => [['S', 0.9, 15.6, TG + TF * k + 0.2, TG + TF * k + 0.62, 0, 0.6, 0xf3f2ee], ['S', 0.9, 15.6, TG + TF * k + 2.5, TG + TF * k + 2.72, 0, 0.45, 0xf3f2ee], ['S', 1.2, 15.3, TG + TF * k + 2.75, TG + TF * k + 3.18, 0, 0.1, 0x7d958d]]),
    ['S', 0.9, 15.8, TG + 4 * TF - 0.1, TG + 4 * TF + 0.3, 0, 1.6, 0xf3f2ee], ['S', 0.5, 16, TG + 5 * TF - 0.5, TG + 5 * TF + 0.1, 0, 1.8, 0xf6f5f1], ['S', 15.6, TL, TG, TG + 5 * TF + 0.8, 0, 0.7, 0xf3f2ef], ['S', 0, 0.9, TG, TG + 5 * TF, 0, 0.4, 0xeae8e2],
    ['S', 0, TL, TG - 0.2, TG + 0.1, 0, 0.2, 0x57a895], ...[[1.6, 1], [3.4, 2], [2.4, 3], [8, 2], [11, 3]].map(([u, k]) => cooler('S', u, TG + 0.62 + TF * k, 0.1)),
  ],
  floors: [['S', [[3.6, 0], [14, 0], [14, -5], [3.6, -5]], 4.2, false, 0x5f5c58]],
  rails: [['S', 0.9, 15.8, TG + 4 * TF + 0.3, 0.95, 1.5, 'bars', 0x8d9296], ['S', 0.5, TL, TG + 5 * TF + 0.1, 1, 0.3, 'bars', 0xa0a4a6]],
  boards: [['S', 5.2, 12.6, 4.65, 5.45, 0.05, 'tourism', 0.12], ['S', 15, 16.9, 2.9, 3.9, 0.05, 'plate', 0.1]],
  pictures: { tourism: [560, 60, (g, w, h) => { ground(g, w, h, '#3fa088'); says(g, 'TOURISM SERVICES', w / 2, h * 0.55, w * 0.96, 'plain', 52, '#8fc9b9'); }], plate: [150, 80, (g, w, h) => { ground(g, w, h, '#2f7f6d'); g.strokeStyle = '#a99a6a', g.lineWidth = 4, g.beginPath(); for (let x = 24; x < w - 26; x += 24) g.moveTo(x, h * 0.35), g.lineTo(x + 8, h * 0.62), g.lineTo(x + 16, h * 0.38); g.stroke(); }] },
  street: [['pine', 'S', 17.2, 2.4, 1.6]],
  glows: [['hall', 5, 1.5, 3.6, 1.9, 1.9, 1.7]],
};

// ---- north: ochre concrete, a bay cut out of the corner; the bank below and an arcade on Συγγρού
const OCHRE = 0xc29a6a, SHADE = 0xa37e52, OG = 5.4, OF = 3.12, GREY = 0x73767c;
const oRing = [[-8, -37.1, 2], [-3.3, -31.4, 2], [3.3, -38, 0], [8.4, -33.6, 1], [-1.67, -23.97, 1], [-5.06, -27.23, 1], [-8.39, -24.06, 1], [-15, -30.4, 0]], SL = long(oRing, 3), PL = long(oRing, 6);
const bay = (f, a, z, k) => [[f, a, z, OG + 1 + OF * k, OG + 2.62 + OF * k, 0.04, STRIP, 0, 1, k + 1]];
const frame = (f, a, z, k) => [[f, a, z, OG + OF * k, OG + 0.88 + OF * k, 0, 0.5, OCHRE], [f, a, z, OG + 2.7 + OF * k, OG + OF * (k + 1), 0, 0.5, OCHRE]];
const SB = range(3).map((k) => [0.25 + (k * (SL - 0.25)) / 3, (SL - 0.25) * ((k + 1) / 3)]), PB = range(3).map((k) => [0.2 + (k * (PL - 0.2)) / 3, (PL - 0.2) * ((k + 1) / 3)]);
const all = (f) => [...SB.flatMap(([a, z]) => range(5).flatMap((k) => f('S', a, z, k))), ...PB.flatMap(([a, z]) => range(5).flatMap((k) => f('P', a, z, k)))];
const bank = {
  name: 'syggrou-petmeza bank', at: AT, seed: 31934, levels: 6, gf: OG, fh: OF, back: 0, first: 9, style: 5, paint: OCHRE, worn: { S: 0.3 },
  ...blind(oRing, { S: 3, A: 4, B: 5, P: 6 }, { in: { wall: 3, from: [0, -4.67], to: [SL, -4.67] } }),
  plain: [['P', 0, null, -0.8, OG, 0, GREY], ['B', 0, null, -0.8, OG, 0, GREY], ['A', 0, null, 4.7, OG, 0, OCHRE], ['S', 0, null, 4.7, OG, 0, OCHRE], ['in', 0, null, -0.8, 4.7, 0, 0x7d7a76]],
  panes: [...all(bay), ...range(5).map((k) => ['B', 3.4, 4.3, OG + 0.7 + OF * k, OG + 2.6 + OF * k, 0.04, WINDOW, 0, 1, k + 1]), ...PB.map(([a, z]) => ['P', a + 0.3, z - 0.3, 3.95, 5, 0.04, STRIP, 0, 1, 0]), ['in', 6.2, 7.3, 0, 2.3, 0.04, DOOR], ['in', 9.4, 13, 0.2, 3, 0.04, BIG, OFFICE, 1]],
  boxes: [
    ...all(frame), ...[0, 1, 2, 3].flatMap((k) => { const s = Math.min((k * (SL - 0.25)) / 3, SL - 0.3), p = Math.min((k * (PL - 0.2)) / 3, PL - 0.24); return [['S', s, s + 0.3, OG, OG + 5 * OF, 0, 0.62, SHADE], ['P', p, p + 0.24, OG, OG + 5 * OF, 0, 0.62, SHADE], ['S', s, s + 0.38, -0.8, OG, -0.7, 0.3, 0xc9b284]]; }),
    ...PB.map(([a]) => ['P', a - 0.2, a + 0.25, -0.8, OG - 0.1, 0, 0.12, 0x868a90]), ['P', PL - 0.5, PL, -0.8, OG - 0.1, 0, 0.12, 0x868a90], ['P', 0, PL, OG - 0.12, OG + 0.02, 0, 0.55, 0x868a90],
    ['S', 0, SL, OG + 5 * OF - 0.05, OG + 5 * OF + 0.2, -0.3, 0.55, OCHRE], ['P', 0, PL, OG + 5 * OF - 0.05, OG + 5 * OF + 0.2, -0.3, 0.55, OCHRE],
    ['P', 0, PL, 2.85, 3.7, 0, 0.55, 0x4c4f54], ['B', 0, 3.3, 2.85, 3.7, 0, 0.45, 0x4c4f54],
  ],
  floors: [['S', [[0, 0], [SL, 0], [SL, -4.67], [0, -4.67]], 4.7, false, 0xbfa878]],
  rails: [['S', 0, SL, OG + 5 * OF + 0.2, 0.9, 0.2, 'bars', 0xb9bcbe], ['P', 0, PL, OG + 5 * OF + 0.2, 0.9, 0.2, 'bars', 0xb9bcbe]],
  boards: [
    ['P', 1.9, 5, 2.9, 3.65, 0.58, 'piraeus', 0.5], ['P', PL - 1.35, PL - 0.45, 2.9, 3.65, 0.58, 'mark', 0.5], ['B', 0.8, 1.9, 2.9, 3.65, 0.48, 'mark', 0.5],
    ...PB.map(([a, z]) => ['P', a + 0.27, z - 0.05, -0.3, 2.85, 0.06, 'down']), ['B', 0.2, 2.3, -0.3, 2.85, 0.06, 'down'], ['B', 2.5, 3.3, 0, 2.4, 0.08, 'cash', 0.5], ['in', 1, 5.4, -0.3, 2.9, 0.05, 'down'], ['in', 9.4, 13, 3.05, 4, 0.05, 'teal', 0.15],
  ],
  pictures: {
    piraeus: [330, 80, (g, w, h) => { ground(g, w, h, '#f3d21c'); (g.fillStyle = '#17181a'); for (const k of [0, 1, 2]) g.beginPath(), g.moveTo(30 + k * 17, h * 0.78), g.lineTo(42 + k * 17, h * 0.22), g.lineTo(52 + k * 17, h * 0.22), g.lineTo(40 + k * 17, h * 0.78), g.fill(); says(g, 'Piraeus', w * 0.63, h * 0.52, w * 0.6, 'plain', 56, '#17181a'); }],
    mark: [100, 80, (g, w, h) => { ground(g, w, h, '#f3d21c'); (g.fillStyle = '#17181a'); for (const k of [0, 1, 2]) g.beginPath(), g.moveTo(20 + k * 19, h * 0.78), g.lineTo(32 + k * 19, h * 0.22), g.lineTo(43 + k * 19, h * 0.22), g.lineTo(31 + k * 19, h * 0.78), g.fill(); }],
    down: [200, 220, slats('#7a7c80', '#5b5d61')], cash: [80, 220, (g, w, h) => { ground(g, w, h, '#e6bd22'); (g.fillStyle = '#26343f'), g.fillRect(14, 62, 52, 40), (g.fillStyle = '#8a8d90'), g.fillRect(14, 114, 52, 26), (g.fillStyle = '#17181a'), g.fillRect(14, 20, 52, 20); }],
    teal: [250, 66, (g, w, h) => { ground(g, w, h, '#2f7378'); g.strokeStyle = '#dfe9e6', g.lineWidth = 4, g.beginPath(); for (let x = 24; x < w - 24; x += 20) g.moveTo(x, h * 0.36), g.quadraticCurveTo(x + 3, h * 0.8, x + 12, h * 0.42); g.stroke(); }],
  },
  street: [['orange', 'S', -2.6, 2.6, 1.4]],
  glows: [['P', 4, 1.3, 3, 2.6, 2.3, 1], ['in', 11, 1.4, 3, 1.8, 2, 1.9]],
};

// ---- west: the old hotel, two storeys of pilasters under a heavy cornice
const CREAM = 0xdcc9a4, PLASTER = 0xdedad0, LINE = 0xb9a47f, NG = 5.4, NF = 5.4, NP = 9.33, NS = 14.15;
const nRing = [[-32.3, -4.2, 2], [-23.7, -14.9, 1], [-17, -8.4, 1], [-25.9, 2.6, 0]];
const PIL = { P: [1.2, 3.55, 5.95, 8.35], S: [0.9, 3.5, 5.3, 8.1, 9.9, 12.4] }, WIN = { P: [2.25, 7.05], S: [2.05, 11.05] };
const both = (f) => [['P', NP], ['S', NS]].flatMap(([s, l]) => f(s, l));
const old = {
  name: 'syggrou-petmeza old', at: AT, seed: 8387, levels: 2, gf: NG, fh: NF, back: 0, first: 9, style: 5, paint: CREAM,
  ...blind(nRing, { P: 1, S: 2 }),
  plain: [['P', 0, null, -0.8, NG, 0, CREAM], ['S', 0, null, -0.8, NG, 0, CREAM]],
  panes: [...both((s) => WIN[s].flatMap((u) => [[s, u, u + 1.05, 1.5, 3.9, 0.05, WINDOW, 0, 1, 0], [s, u, u + 1.05, 5.65, 7.9, 0.05, WINDOW, 0, 1, 1]])), ['S', 6.4, 7.75, 0.35, 3.6, 0.05, DOOR], ['S', 6.4, 7.75, 5.45, 7.9, 0.05, WINDOW, 0, 1, 1]],
  boxes: [
    ...both((s, l) => [[s, -0.08, l, -0.8, 0.95, 0, 0.12, 0xc9c2b2], [s, -0.06, l, 0.95, 1.08, 0, 0.18, PLASTER], [s, -0.1, l, 8.55, 8.75, 0, 0.32, PLASTER], [s, -0.1, l, 9.2, 9.4, 0, 0.4, PLASTER], [s, -0.7, l, 9.4, 9.85, -0.1, 0.8, PLASTER], [s, -0.1, l, 9.85, 10.8, -0.3, 0.1, 0xd8d3c8]]),
    ...both((s) => PIL[s].flatMap((u) => [[s, u, u + 0.85, 0.95, 7.95, 0, 0.2, PLASTER], [s, u - 0.06, u + 0.91, 7.95, 8.55, 0, 0.3, 0xcfc8b8], [s, u + 0.1, u + 0.28, 8.75, 9.4, 0.2, 0.62, LINE], [s, u + 0.55, u + 0.73, 8.75, 9.4, 0.2, 0.62, LINE], [s, u - 0.05, u + 0.9, 10.8, 11.05, -0.3, 0.14, 0xd8d3c8]])),
    ...both((s) => WIN[s].flatMap((u) => [[s, u - 0.1, u + 1.15, 4, 4.2, 0, 0.26, LINE], [s, u - 0.1, u + 1.15, 5.35, 5.6, 0, 0.26, LINE], [s, u - 0.1, u + 1.15, 1.3, 1.48, 0, 0.2, LINE]])),
    // where a window is only meant
    ...[1.4, 5.55].map((y) => ['P', 4.62, 5.72, y, y + 2.4, 0, 0.05, 0xd3bb93]), ['P', 4.5, 5.85, 4, 4.2, 0, 0.26, LINE], ['P', 4.5, 5.85, 5.3, 5.5, 0, 0.26, LINE],
    // seams of the plaster on both sides of the corner
    ...range(12).flatMap((k) => [['P', 0, 1.15, 1.5 + k * 0.56, 1.53 + k * 0.56, 0, 0.02, LINE], ['S', 13.3, NS, 1.5 + k * 0.56, 1.53 + k * 0.56, 0, 0.02, LINE], ['S', 0, 0.85, 1.5 + k * 0.56, 1.53 + k * 0.56, 0, 0.02, LINE]]),
    // the door with its steps, and the balcony on two pillars
    ['S', 5.9, 6.3, 0, 4.3, 0.1, 0.45, PLASTER], ['S', 7.85, 8.25, 0, 4.3, 0.1, 0.45, PLASTER], ['S', 5.8, 8.35, 3.75, 4.3, 0, 0.5, PLASTER], ['S', 5.5, 8.65, 4.95, 5.25, 0, 1.15, PLASTER], ['S', 5.75, 6.1, 4.3, 4.95, 0, 0.85, PLASTER], ['S', 8.05, 8.4, 4.3, 4.95, 0, 0.85, PLASTER], ['S', 5.7, 8.45, -0.8, 0.18, 0, 0.9, 0xd9d6cd], ['S', 6, 8.15, 0.18, 0.34, 0, 0.55, 0xd9d6cd],
  ],
  // clay pots with clipped trees all along both fronts
  rounds: [...[1.6, 4, 6.4, 8.8].map((u) => ['P', u, 0.85, 0.36, -0.4, 0.75, 0xb98a5c, 0, 360]), ...[1.3, 3.2, 5, 9.2, 11.2, 13.2].map((u) => ['S', u, 0.85, 0.36, -0.4, 0.75, 0xb98a5c, 0, 360])],
  rails: [['S', 5.5, 8.65, 5.25, 0.85, 1.1, 'ornate', 0x2f2d2b]],
  hedges: [...[1.6, 4, 6.4, 8.8].map((u) => ['P', u, u + 0.1, 0.85, 2.5]), ...[1.3, 3.2, 5, 9.2, 11.2, 13.2].map((u) => ['S', u, u + 0.1, 0.85, 2.4])],
  street: [['pine', 'S', 5.2, 2.4, 1.9]],
  boards: [], pictures: {}, glows: [['S', 7, 1.2, 2.6, 2.6, 2, 1.2]],
};

const night = (g, w, h, a, b) => { const f = g.createLinearGradient(0, 0, w * 0.3, h); f.addColorStop(0, a), f.addColorStop(1, b), (g.fillStyle = f), g.fillRect(0, 0, w, h); };

// ---- Συγγρού south of the bakery: OURS and the shop of old things, orange awnings between white fins
const OW = 12.5, WHITE = 0xd9d6cd;
const ours = {
  name: 'syggrou-petmeza ours', at: AT, seed: 155, levels: 6, gf: 4.7, fh: 3.12, back: 0, first: 1, paint: 0xb4b5ae, slab: [0.22, WHITE], worn: 0.3,
  ring: [[-4.7, 21.1, 0], [10.4, 35.8, 2], [2, 44.5, 0], [-13.5, 30, 1]], frames: { S: { wall: 3 } },
  flats: { rail: 'wall', iron: 0xa9b3ac, cloth: false }, storeys: { 3: [[0.35, 'blind'], [6.2, 'flats'], [12.1, 'flats'], [OW, 'blind']] },
  plain: [['S', 0, null, -0.8, 4.7, 0, 0x2a2523]],
  panes: [['S', 4.75, 6.6, 0, 2.3, 0.05, DOOR]],
  boxes: [
    ['S', 0, 0.35, 4.7, 20.6, 0, 1.45, WHITE], ['S', 12.15, OW, -0.8, 20.6, 0, 1.45, WHITE], ['S', 0, OW, 20.3, 20.55, 0, 1.5, WHITE], ['S', 0, OW, 4.2, 4.75, 0, 1.5, WHITE],
    ['S', 0.4, 1.2, -0.8, 2.4, 0, 0.14, WHITE], ['S', 4.1, 4.65, -0.8, 2.4, 0, 0.14, WHITE], ['S', 6.65, 7, -0.8, 4.2, 0, 0.14, WHITE], ['S', 0.4, 6.7, 2.36, 2.5, 0, 0.45, WHITE],
  ],
  cloths: [['S', 0.5, 6.1, 10.65, 1.3, 0.7, 0xc98a35], ['S', 0.5, 6.1, 13.75, 1.4, 1, 0xd0913a], ['S', 6.3, 12, 13.75, 1.3, 0.8, 0xcdb08a], ['S', 0.5, 6.1, 16.9, 1.3, 0.5, 0xcf8f38], ['S', 6.3, 12, 16.9, 1.3, 0.3, 0xd6cdbb]],
  boards: [['S', 0.4, 4.7, 2.52, 4.15, 0.16, 'ours', 0.35], ['S', 1.22, 4.08, 0.1, 2.34, 0.06, 'world', 0.4], ['S', 7.05, 12.1, 0, 4.15, 0.06, 'old', 0.2]],
  pictures: {
    ours: less(0.85, [470, 178, (g, w, h) => { ground(g, w, h, '#e08a24'), (g.strokeStyle = '#f5e6cf'), (g.lineWidth = 4), g.beginPath(), g.moveTo(w * 0.3, h * 0.42), g.quadraticCurveTo(w * 0.36, h * 0.16, w * 0.48, h * 0.16), g.quadraticCurveTo(w * 0.62, h * 0.16, w * 0.68, h * 0.38), g.stroke(); says(g, 'OURS', w * 0.5, h * 0.6, w * 0.4, 'plain', h * 0.42, '#f7efe2', 800); }]),
    world: [280, 220, (g, w, h) => { night(g, w, h, '#7a2412', '#3a120c'); ['WORLD', 'IS', 'NOW', 'OURS'].forEach((s, k) => { says(g, s, w * [0.46, 0.27, 0.36, 0.42][k], h * (0.2 + 0.21 * k), w * 0.7, 'plain', h * 0.2, '#f07a28', 800); }); }],
    old: less(0.72, [500, 410, (g, w, h) => {
      night(g, w, h, '#2b2a27', '#141312'); let s = 31; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
      for (let k = 0; k < 46; k++) (g.fillStyle = ['#6f4a34', '#8f8a78', '#3f5a4a', '#8a3a30', '#5a6a78'][k % 5]), g.fillRect(w * (0.05 + 0.85 * r()), h * (0.58 + 0.3 * r()), 12 + 26 * r(), h * 0.09);
      (g.fillStyle = '#7c1f20'); for (const x of [0, 0.36, 0.67, 0.965]) g.fillRect(w * x, 0, w * 0.035, h); g.fillRect(0, 0, w, 12), g.fillRect(0, h * 0.42, w, 10), (g.fillStyle = '#8d877b'), g.fillRect(0, h * 0.93, w, h * 0.07);
      (g.fillStyle = '#d8cfae'), g.fillRect(w * 0.26, h * 0.21, w * 0.72, h * 0.16), g.fillRect(w * 0.12, h * 0.38, w * 0.15, h * 0.12); says(g, 'VINTAGE', w * 0.63, h * 0.295, w * 0.6, 'slab', h * 0.14, '#5a2a20'), says(g, '45', w * 0.195, h * 0.445, w * 0.12, 'slab', h * 0.11, '#7a2a20');
    }]),
  },
  street: [['clear', 'S', 8.1, 0.9, 1.5, 'tree'], ['pine', 'S', 0.7, 1.9, 1.1], ['pine', 'S', 8, 2, 1.2], ['scooter', 'S', 3, 2.4], ['scooter', 'S', 5.4, 2.4], ['scooter', 'S', 9.9, 2.4]],
  glows: [['S', 2.6, 1.3, 3, 2.4, 1.6, 0.8]],
};

// ---- Συγγρού north of the old hotel: white flats over the black awning, the hotel's picture and the café
const EW = 10.87;
const ever = {
  name: 'syggrou-petmeza ever', at: AT, seed: 8386, levels: 6, gf: 4.4, fh: 3.05, back: 1, first: 1, paint: 0xd8d5cc, slab: [0.2, 0xdedbd2], worn: 0.3,
  ring: [[-32.3, -4.2, 0], [-25.9, 2.6, 1], [-32.9, 10.9, 0], [-39.8, 3.5, 2]], frames: { S: { wall: 1 } },
  flats: { rail: 'bars', iron: 0x5a5a56, cloth: false }, storeys: { 1: [[6.8, 'flats'], [EW, 'blind']] },
  plain: [['S', 0, null, -0.8, 4.4, 0, 0xb9a48e], ['S', 0, 3.5, -0.8, 4.4, 0.03, 0x1d1a1b]],
  panes: [['S', 0.6, 3.1, 0.3, 2.3, 0.06, BIG, CLOTHES], ['S', 7, 10.6, 0.05, 2.7, 0.06, BIG, CAFE, 2], ...range(4).map((k) => ['S', 8, 9.4, 5.3 + 3.05 * k, 7.1 + 3.05 * k, 0.04, WINDOW, 0, 1, k + 1])],
  boxes: [['S', 6.4, 6.85, -0.8, 4.2, 0, 0.12, 0xcfc4b2], ['S', 0, EW, 4.2, 4.42, 0, 0.5, 0xcac4b8], ...range(4).map((k) => ['S', 7.8, 9.6, 5.1 + 3.05 * k, 5.28 + 3.05 * k, 0, 0.3, 0xdedbd2])],
  cloths: [['S', 0.1, 3.45, 2.95, 0.9, 0.6, 0x1b1a1c], ['S', 6.9, 10.7, 3.6, 0.9, 0.6, 0x7a3a2c]],
  boards: [['S', 0.7, 2.9, 3.1, 3.75, 0.06, 'ever', 0.3], ['S', 3.55, 6.35, 0.15, 3.95, 0.06, 'museum', 0.1]],
  pictures: {
    ever: [270, 80, (g, w, h) => { ground(g, w, h, '#1a1819'), says(g, 'Ever ♥ Evar', w / 2, h * 0.54, w * 0.92, 'brush', h * 0.62, '#e4e0dc'); }],
    museum: less(0.75, [280, 380, (g, w, h) => {
      night(g, w, h, '#6d5a47', '#4a4038'), (g.fillStyle = '#d8d3ca'), g.beginPath(), g.moveTo(w * 0.1, h * 0.86), g.quadraticCurveTo(w * 0.34, h * 0.5, w * 0.52, h * 0.62), g.quadraticCurveTo(w * 0.7, h * 0.4, w, h * 0.66), g.lineTo(w, h * 0.92), g.lineTo(w * 0.1, h * 0.92), g.fill();
      ['ACROPOLIS', 'MUSEUM', 'BOUTIQUE HOTEL'].forEach((s, k) => says(g, s, w * 0.5, h * (0.25 + 0.075 * k), w * 0.74, 'slab', k > 1 ? 18 : 32, '#c98a5c'));
    }]),
  },
  street: [['clear', 'S', 5.4, 2.6, 6, 'tree'], ['pine', 'S', 6.75, 2.6, 1.9], ['pine', 'S', -0.4, 2.6, 1.7]],
  glows: [['S', 8.8, 1.2, 2.8, 1.8, 1.8, 1.2]],
};

// ---- Πετμεζά behind the old hotel: an empty shop front under flats with blue awnings
const LW = 12.76, BLIND = 0xc9b3a0;
const blue = {
  name: 'syggrou-petmeza blue', at: AT, seed: 16086, levels: 6, gf: 5, fh: 3.2, back: 1, first: 1, paint: 0xcdbba6, slab: [0.24, 0xd6cfc2], worn: { H: 0.7, P: 0.3 },
  ring: [[-36.5, -3.3, 2], [-40.7, -8, 2], [-42.4, -6.5, 2], [-44.4, -8.6, 1], [-37.5, -14.9, 2], [-39.8, -17.5, 1], [-32.3, -24.3, 1], [-23.7, -14.9, 2]], frames: { X: { wall: 3 }, Y: { wall: 5 }, P: { wall: 6 }, H: { wall: 7 } },
  flats: { rail: 'bars', iron: 0x4a4540, cloth: false }, storeys: { 6: [[0.5, 'blind'], [6.4, 'flats'], [12.3, 'flats'], [LW, 'blind']], 7: [[17.25, 'blind', { tint: BLIND }]] },
  plain: [['P', 0, null, -0.8, 5, 0, 0xc4ae95], ['X', 0, null, -0.8, 5, 0, 0xbdb1a0], ['Y', 0, null, -0.8, 5, 0, 0xbdb1a0], ['H', 0, null, -0.8, 5, 0, BLIND]],
  panes: [['P', 10, 11.75, 0, 3.2, 0.05, DOOR]],
  boxes: [['P', 6.65, 7.35, -0.8, 4.5, 0, 0.16, 0x231f20], ['P', 4.4, 4.6, -0.8, 3.8, 0, 0.1, 0x2a2829], ['P', 0, 0.85, -0.8, 5, 0, 0.12, 0xcdc2b0], ['P', 9.25, 9.85, -0.8, 5, 0, 0.12, 0xd2c8b8], ['P', 11.9, LW, -0.8, 5, 0, 0.12, 0xcdc2b0]],
  cloths: range(4).flatMap((k) => [['P', 0.7, 6.2, 7.95 + 3.2 * k, 1.4, 1.1, 0x2b4a86], ['P', 6.6, 12.1, 7.95 + 3.2 * k, 1.3, k % 2 ? 0.5 : 1, 0x2f4470]]),
  // painted, because every room that the shader has is let, and this shop stands empty
  boards: [['P', 0.95, 4.4, 0.05, 3.75, 0.05, 'bare'], ['P', 4.6, 6.65, 0.05, 3.75, 0.05, 'bare'], ['P', 7.35, 9.2, 0.05, 3.75, 0.05, 'bare'], ['P', 5.2, 6.1, 1.5, 2.4, 0.08, 'violet', 0.05], ['P', 7.5, 8.9, 1, 2, 0.08, 'papers']],
  pictures: {
    bare: less(0.55, [300, 320, (g, w, h) => { night(g, w, h, '#4c5354', '#23282a'), (g.fillStyle = '#69655b'), g.fillRect(0, h * 0.2, w, h * 0.05), (g.fillStyle = 'rgba(200,212,214,.13)'), g.fillRect(w * 0.18, 0, w * 0.2, h), (g.fillStyle = 'rgba(205,212,210,.5)'); for (const x of [0.28, 0.66]) g.fillRect(w * x, h * 0.27, 2, h * 0.73); g.fillRect(w * 0.28, h * 0.27, w * 0.38, 2), (g.fillStyle = '#1f2122'), g.fillRect(0, 0, w, 6), g.fillRect(0, h - 7, w, 7), g.fillRect(0, 0, 5, h), g.fillRect(w - 5, 0, 5, h); }]),
    violet: [100, 100, (g, w, h) => { ground(g, w, h, '#4d2a7a'), (g.fillStyle = '#d85a6a'), g.fillRect(10, 30, 76, 10), (g.fillStyle = '#d9d2e6'), g.fillRect(10, 52, 44, 7), g.fillRect(10, 68, 52, 7); }],
    papers: [150, 106, (g, w, h) => { ground(g, w, h, '#33383a'); [[0, 0.5, '#d8d6d0'], [0.34, 0.5, '#e2dfd6'], [0.3, 0.02, '#a8485a'], [0.62, 0, '#9db46a'], [0.7, 0.45, '#5f8fb4']].forEach(([x, y, c]) => { (g.fillStyle = c), g.fillRect(w * x, h * y, w * 0.29, h * 0.42), (g.fillStyle = 'rgba(30,30,30,.45)'), g.fillRect(w * (x + 0.04), h * (y + 0.1), w * 0.2, 4), g.fillRect(w * (x + 0.04), h * (y + 0.22), w * 0.16, 4); }); }],
  },
  street: [['clear', 'P', 4.3, 1.4, 1.5, 'tree'], ['clear', 'P', 12.7, 1.1, 1.5, 'tree'], ['plane', 'P', 8.4, 2.6, 1]],
};

// ---- Πετμεζά behind the bakery: the red café sign and the motorbike workshop
const CW = 12.26, SLAB = 0xa9a59c;
const cafe = {
  name: 'syggrou-petmeza cafe', at: AT, seed: 161, levels: 4, gf: 5, fh: 3.2, back: 0, first: 9, style: 5, paint: SLAB, worn: 0.4,
  ring: [[24.9, 32.7, 0], [17.2, 40.4, 2], [8.6, 31.6, 0], [16.2, 24, 1]], frames: { P: { wall: 3 } }, storeys: { 3: [[CW, 'blind']] },
  plain: [['P', 0, null, -0.8, 5, 0, 0x8f8b84]],
  panes: [...range(3).map((k) => ['P', 0.6, 11.7, 6 + 3.2 * k, 7.7 + 3.2 * k, 0.05, STRIP, 0, 3, k + 1]), ['P', 5.1, 8.3, 0.05, 2.6, 0.05, BIG, CAFE, 2], ['P', 9.1, 11.9, 0, 2, 0.05, BIG, SMALL], ['P', 3, 4.6, 0.1, 2.3, 0.05, SHOP, CAFE], ['P', 9.4, 11.8, 3.5, 4.1, 0.05, WINDOW, 0, 1, 0]],
  boxes: [
    ...range(4).map((k) => ['P', 0, CW, 4.8 + 3.2 * k, 5.2 + 3.2 * k, 0, 0.35, 0xb9b5ab]), ['P', 0, 1.8, -0.8, 4.8, 0, 0.12, 0x9b978f], ['P', 4.68, 5.05, -0.8, 2.9, 0, 0.12, 0x1c1719], ['P', 8.35, 8.75, -0.8, 2.9, 0, 0.12, 0x1c1719], ['P', 11.95, CW, -0.8, 4.8, 0, 0.12, 0x9b978f],
    ['P', 5.2, 6.1, 4.12, 4.75, 0, 0.4, 0xd8d2c0],
  ],
  cloths: [['P', 4.5, 8.7, 3.05, 1.1, 0.4, 0x5a3038]],
  boards: [['P', 4.7, 8.7, 3.08, 4.1, 0.14, 'sign', 0.35], ['P', 8.8, 12.2, 2.4, 3.45, 0.2, 'moto', 0.1], ['P', 9.05, 11.95, 2, 2.4, 0.1, 'grille'], ['P', 2, 4.6, 2.45, 4.1, 0.06, 'panels'], ['P', 5.15, 7, 0.05, 0.85, 0.09, 'cakes', 0.2]],
  pictures: {
    sign: [440, 112, (g, w, h) => { ground(g, w, h, '#b01a24'), (g.strokeStyle = '#e6cfc8'), (g.lineWidth = 4), g.strokeRect(4, 4, w - 8, h - 8), g.beginPath(), g.moveTo(w * 0.22, 6), g.lineTo(w * 0.22, h - 6), g.moveTo(34, h * 0.45), g.quadraticCurveTo(38, h * 0.8, 56, h * 0.8), g.quadraticCurveTo(74, h * 0.8, 78, h * 0.45), g.closePath(), g.moveTo(52, h * 0.36), g.quadraticCurveTo(46, h * 0.26, 56, h * 0.14), g.stroke(); says(g, 'Cafe Polis', w * 0.6, h * 0.54, w * 0.7, 'plain', h * 0.6, '#f1e8e2', 800); }],
    moto: [390, 120, (g, w, h) => { ground(g, w, h, '#cfccc6'), says(g, 'N.M.R.', w * 0.42, h * 0.34, w * 0.42, 'slab', h * 0.44, '#a3202a', 800), says(g, 'SERVICE MOTO', w * 0.42, h * 0.7, w * 0.44, 'plain', h * 0.17, '#a3403f'); (g.strokeStyle = '#3a3a3c'), (g.lineWidth = 7); for (const [x, y, q] of [[0.09, 0.64, 0.2], [0.76, 0.66, 0.18], [0.92, 0.66, 0.18]]) g.beginPath(), g.arc(w * x, h * y, h * q, 0, 7), g.stroke(); (g.lineWidth = 11), g.beginPath(), g.moveTo(w * 0.76, h * 0.6), g.lineTo(w * 0.81, h * 0.32), g.lineTo(w * 0.88, h * 0.34), g.lineTo(w * 0.92, h * 0.6), g.stroke(); }],
    grille: [290, 40, (g, w, h) => { ground(g, w, h, '#2a2a2a'), (g.fillStyle = '#d0cdc6'), g.fillRect(0, 0, w, 4), g.fillRect(0, h - 4, w, 4); for (let x = 2; x < w; x += 10) g.fillRect(x, 0, 3, h); }],
    panels: [200, 127, (g, w, h) => { ground(g, w, h, '#77777a'), (g.fillStyle = '#c4c2bc'); for (const x of [0, 0.49, 0.975]) g.fillRect(w * x, 0, 5, h); g.fillRect(0, 0, w, 5), g.fillRect(0, h - 5, w, 5); }],
    cakes: [190, 82, (g, w, h) => { ground(g, w, h, '#c99a35'), (g.fillStyle = '#a8522a'); for (let k = 0; k < 4; k++) g.beginPath(), g.ellipse(24 + k * 20, h * (0.4 + 0.12 * (k % 3)), 20, 10, 0.5, 0, 7), g.fill(); says(g, 'coffee', w * 0.72, h * 0.5, w * 0.46, 'brush', h * 0.4, '#3a2415'); }],
  },
  hedges: [['P', 3.2, 6.2, 2.4, 0.6]],
  street: [['plane', 'P', 6.4, 2.7, 1.1], ['scooter', 'P', 11, 1.8]],
  glows: [['P', 6.7, 1.3, 2.8, 2, 1.9, 1.2]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '15_31': { 156: koul, 31934: bank, 8387: old, 155: ours, 8386: ever, 16086: blue, 161: cafe }, '16_31': { 31145: glass, 31148: tourism } };
