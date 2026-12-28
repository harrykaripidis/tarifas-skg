// Βασιλέως Γεωργίου Β΄ with Στησιχόρου and Μελεάγρου. Measured on Mapillary 474576257841600, 134552979037306, 761183195089109, 166304275918785, 568189141723218, 1106829426878730, 175187248349525 (July 2022)
// and 1292328407966288, 172846461905903, 400221488727138, 799518467726574, 3288020118083565 (May 2022).
// The cameras stand up to three metres off their true place: widths come from two photos each, not from one straightened sheet.
import { ground, plate } from './draw.js';

const AT = [588, 265];
const slats = (col, dark, step = 7) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += step) g.fillRect(0, y, w, 1.6); };
const leaves = (col, dark) => (g, w, h) => { slats(col, dark, 6)(g, w, h); (g.fillStyle = dark), g.fillRect(w / 2 - 2, 0, 4, h), g.fillRect(0, h * 0.5, w, 3); };
const grille = (g, w, h) => {
  ground(g, w, h, '#1d1c1c'), (g.strokeStyle = '#4b4845'), (g.lineWidth = 1.5), g.beginPath();
  for (let x = -h; x < w; x += 13) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h);
  g.stroke(), (g.fillStyle = '#0f0f0f'), g.fillRect(w / 2 - 3, 0, 6, h), g.strokeRect(2, 2, w - 4, h - 4);
};
const cave = (g, w, h) => { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#17181a'), f.addColorStop(1, '#4a4843'), (g.fillStyle = f), g.fillRect(0, 0, w, h); };
const sign = (text) => plate(110, 60, '#1f3f7c', [[text, 0.52, 'plain', 17, '#e9eef5']]);
const sash = (leaves, shut) => (g, w, h) => {
  const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#46525a'), f.addColorStop(1, '#22282d'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = 'rgba(222,220,210,.35)'); for (let k = 0; k < leaves; k++) g.fillRect((w * (k + (k % 2 ? 0.55 : 0.1))) / leaves, 0, (w * 0.35) / leaves, h);
  (g.fillStyle = '#eceae4'); for (let k = 0; k <= leaves; k++) g.fillRect((w * k) / leaves - 4, 0, 8, h);
  g.fillRect(0, 0, w, 6), g.fillRect(0, h - 7, w, 7);
  if (shut) { (g.fillStyle = '#c6c2b8'), g.fillRect(0, 0, w, h * shut), (g.fillStyle = '#97938a'); for (let y = 4; y < h * shut; y += 7) g.fillRect(0, y, w, 1.6); }
};
/** The game's own window keeps a wide margin of wall round it and comes out half as large as these: so they are pictures, a few of them lit. */
const hang = (house) => {
  const boards = house.panes.map(([f, a, b, y0, y1, , , , n], k) => [f, a, b, y0, y1, 0.05, n > 1 ? 'sash4' : ['sash2', 'half', 'sash2', 'low'][(k * 5 + (k >> 2)) % 4], k % 6 === 4 ? 0.2 : 0]);
  const all = { sash2: [110, 140, sash(2, 0)], half: [110, 140, sash(2, 0.4)], low: [110, 140, sash(2, 0.7)], sash4: [240, 170, sash(4, 0.12)] };
  const used = Object.entries(all).filter(([name]) => boards.some((b) => b[6] === name));
  return { ...house, panes: [], boards: [...house.boards, ...boards], pictures: { ...house.pictures, ...Object.fromEntries(used) } };
};
/** Frame of a window: two sides, a lintel and a sill. */
const trim = (f, a, b, y0, y1, col, o = 0.1, t = 0.18) => [[f, a - t, a, y0, y1, 0, o, col], [f, b, b + t, y0, y1, 0, o, col], [f, a - t, b + t, y1, y1 + t, 0, o + 0.02, col], [f, a - t - 0.08, b + t + 0.08, y0 - 0.14, y0, 0, o + 0.1, col]];
/** Balcony slab with a balustrade: the slab, its foot and its hand rail are solid, the rest bars. */
const terrace = (f, a, b, y, out, col, foot = 0.14) => [[f, a, b, y - 0.25, y, 0, out, col], [f, a, b, y, y + foot, out - 0.16, out, col], [f, a, b, y + 0.86, y + 0.98, out - 0.2, out + 0.02, col]];
const quoins = (f, a, b, y0, y1, col, o = 0.08) => Array.from({ length: Math.floor((y1 - y0) / 0.9) }, (_, k) => [f, k % 2 && a > 1 ? a + 0.25 : a, k % 2 && a <= 1 ? b - 0.25 : b, y0 + 0.9 * k, y0 + 0.9 * k + 0.76, 0, o, col]);

const WHITE = 0xecebe6, SILL = 0xd3d0c8, IRON = 0x2b2a2a;
const up = (k) => 4 + 3.2 * (k - 1);
const flats = {
  name: 'georgiou-stisichorou white', at: AT, seed: 502, levels: 6, gf: 4, fh: 3.2, back: 0, first: 1, sun: true, paint: WHITE, slab: [0.22, 0xdad6cc],
  ring: [[29.4, 28.1, 2], [21.1, 26.9, 2], [22.4, 34.3, 0], [7.3, 36.2, 1], [3.5, 7.7, 1], [31.8, 11.7, 0]],
  frames: { W: { wall: 3 }, N: { wall: 4 } },
  flats: { rail: 'bars', iron: IRON, cloth: 0x4d7d70, stripes: false },
  storeys: { 3: [[8.8, 'blind'], [25.6, 'flats'], [28.75, 'blind']], 4: [[12, 'flats'], [28.58, 'blind']] },
  plain: [['W', 0, null, -0.8, 4, 0, 0xd6cfc4], ['N', 0, null, -0.8, 4, 0, 0xdad6ce]],
  panes: [
    ...[1, 2, 3, 4, 5].flatMap((k) => [['W', 5.9, 8, up(k) + 0.9, up(k) + 2.5, 0.04, 0, 0, 1, k], ['N', 25.1, 26.6, up(k) + 0.9, up(k) + 2.5, 0.04, 0, 0, 1, k], ...[18.4, 20, 21.6].map((u) => ['N', u, u + 1.2, up(k) + 0.9, up(k) + 2.5, 0.04, 0, 0, 1, k]), ['N', 14.7, 16, up(k) + 1.1, up(k) + 2.5, 0.04, 0, 0, 1, k]]),
    ...[1, 2, 3, 4].map((k) => ['W', 26.3, 27.9, up(k) + 0.9, up(k) + 2.5, 0.04, 0, 0, 1, k]),
  ],
  boxes: [
    ['W', 0, 28.75, 19.9, 20.2, -0.3, 0.12, SILL], ['N', 0, 28.58, 19.91, 20.19, -0.3, 0.14, SILL], ['N', 12, 28.5, 16.62, 16.82, 0, 0.14, SILL],
    ['W', 0, 28.75, 3.72, 3.9, 0, 0.1, SILL], ['N', 0, 28.58, 3.72, 3.9, 0, 0.1, SILL], ['N', 0, 28.58, -0.8, 0.5, 0, 0.06, 0xc6bfb3],
    ...[1, 2, 3, 4, 5].flatMap((k) => [['W', 5.8, 8.1, up(k) + 0.76, up(k) + 0.9, 0, 0.16, SILL], ['N', 25, 26.7, up(k) + 0.76, up(k) + 0.9, 0, 0.16, SILL], ['N', 18.3, 22.9, up(k) + 0.76, up(k) + 0.9, 0, 0.16, SILL]]),
    ...[10.1, 15.1, 20.6, 25.4].map((u) => ['W', u, u + 0.4, -0.8, 3.72, 0, 0.16, 0xd9d3c8]), ['W', 10.5, 22.3, -0.8, 1.1, 0, 0.1, 0xcfc4b8],
    ...[22.8, 23.7, 24.6, 27, 27.8].map((u) => ['W', u, u + 0.24, 3.2, 3.44, 0, 0.03, 0x2e2c2a]), ['N', 14.1, 14.4, 0, 2.9, 0, 0.12, 0xa9a39a], ['N', 16.3, 16.6, 0, 2.9, 0, 0.12, 0xa9a39a],
    ...[11, 12.1, 23.2, 24.3].map((u) => ['W', u, u + 0.8, 4.2, 4.8, 1.2, 1.5, 0xd4d4ce]),
  ],
  boards: [
    ['W', 5.9, 8, 0.7, 3, 0.05, 'blind'], ['W', 10.5, 15.1, 1.1, 3.6, 0.05, 'panels'], ['W', 15.5, 20.6, 1.1, 3.6, 0.05, 'panels'], ['W', 22.5, 25.4, -0.1, 2.6, 0.18, 'garage'], ['W', 26.7, 28.5, -0.1, 2.6, 0.05, 'garage'],
    ['N', 14.4, 16.3, 0, 2.9, 0.06, 'grille'], ['N', 18.4, 19.5, 0.9, 2.5, 0.05, 'blind'], ['N', 21.8, 22.9, 0.9, 2.5, 0.05, 'blind'], ['N', 25.1, 26.6, 0.9, 2.5, 0.05, 'blind'], ['N', 4, 5.4, 0.9, 2.5, 0.05, 'blind'], ['N', 9, 10.4, 0.9, 2.5, 0.05, 'blind'],
    ['W', 1.6, 2.3, 2.9, 3.3, 0.05, 'meleagrou'], ['N', 27.3, 28, 2.9, 3.3, 0.05, 'georgiou'],
  ],
  pictures: {
    blind: [110, 130, slats('#d9d6cf', '#aaa69d')], garage: [180, 160, slats('#d8cfc0', '#bfb5a5', 20)], grille: [150, 220, grille], meleagrou: sign('ΜΕΛΕΑΓΡΟΥ'), georgiou: sign('ΒΑΣ. ΓΕΩΡΓΙΟΥ Β΄'),
    panels: [300, 150, (g, w, h) => { ground(g, w, h, '#c9c0b3'), (g.fillStyle = '#9d9488'); for (let k = 0; k <= 4; k++) g.fillRect((w * k) / 4 - 1, 0, 3, h); (g.fillStyle = '#7b6a55'), g.fillRect(w * 0.42, h * 0.1, 12, 12); }],
  },
  street: [
    ['clear', 'N', 5.1, 2.8, 2, 'tree'], ['clear', 'N', 14.6, 2.7, 2, 'tree'], ['clear', 'N', 6, 1.2, 6, 'fence'], ['clear', 'N', 18, 1.2, 7, 'fence'], ['clear', 'W', 7, 1.2, 7, 'fence'], ['clear', 'W', 21, 1.2, 7, 'fence'],
    ['mulberry', 'N', 6.6, 2.9, 1.25], ['mulberry', 'N', 11.9, 2.9, 1.35], ['mulberry', 'N', 17.9, 2.9, 0.75], ['mulberry', 'N', 22.5, 2.9, 0.6],
    ['mulberry', 'W', 5.7, 2.3, 1.05], ['mulberry', 'W', 9.3, 2.3, 0.95], ['mulberry', 'W', 14.8, 2.3, 0.8], ['mulberry', 'W', 19.7, 2.3, 0.8],
  ],
};

const GREY = 0xdcdcd8, LIME = 0xe8e6df, ASH = 0xb3b5b8;
const lv = (k) => 3.7 + 3.6 * (k - 1);
const villa = {
  name: 'georgiou-stisichorou grey', at: AT, seed: 8774, levels: 4, gf: 3.7, fh: 3.6, back: 0, first: 9, sun: true, paint: GREY, slab: [0.2, LIME],
  ring: [[-17.4, -33.3, 0], [-0.8, -31.1, 1], [-3.8, -9.2, 1], [-20.3, -11.4, 0]],
  frames: { E: { wall: 1 }, S: { wall: 2 } },
  storeys: { 1: [[22.1, 'blind']], 2: [[16.65, 'blind']] },
  plain: [['S', 0, null, -0.8, 3.7, 0, ASH], ['E', 0, 18.6, -0.8, 3.7, 0, 0xc4c3bd], ['E', 18.6, null, -0.8, 14.5, 0.03, 0xd9cbb4]],
  panes: [
    ...[1, 2, 3].map((k) => ['S', 1.8, 3.8, lv(k) + 0.8, lv(k) + 2.6, 0.04, 0, 0, 1, k]),
    ...[1, 3].flatMap((k) => [['S', 6, 9.3, lv(k), lv(k) + 2.5, 0.04, 0, 0, 2, k], ['S', 11.9, 15.2, lv(k), lv(k) + 2.5, 0.04, 0, 0, 2, k]]), ['S', 6.3, 9, 8.1, 9.8, 0.04, 0, 0, 2, 2], ['S', 12.4, 15, 8.1, 9.8, 0.04, 0, 0, 2, 2],
    ...[3.1, 9.5, 14.7].flatMap((u) => [1, 2, 3].map((k) => ['E', u, u + 2, lv(k) + 0.8, lv(k) + 2.5, 0.04, 0, 0, 1, k])), ...[1, 2, 3].map((k) => ['E', 19.6, 21.2, lv(k) + 1, lv(k) + 2.3, 0.07, 0, 0, 1, k]), ['E', 2.6, 4.6, 15.6, 17.2, 0.04, 0, 0, 1, 3],
  ],
  boxes: [
    ['E', 0.8, 6.6, 14.5, 18.3, -6, 0, GREY], ['E', 0.6, 6.8, 18.3, 18.5, -6.2, 0.2, LIME], ...terrace('E', 1.8, 5.4, 15.2, 0.7, LIME),
    ['S', 0, 16.65, 3.42, 3.62, 0, 0.14, LIME], ['E', 0, 18.6, 3.3, 3.5, 0, 0.16, LIME], ['S', 0, 16.65, -0.8, 0.6, 0, 0.08, 0xcfcdc7],
    ['S', 0.8, 1.5, -0.8, 4.1, 0, 0.3, LIME], ['S', 3.2, 4, -0.8, 4.1, 0, 0.3, LIME], ['S', 1.5, 3.2, 2.8, 4.1, 0, 0.3, LIME], ['S', 1.2, 3.6, 3.4, 3.55, 0.3, 0.36, 0xd2d0c8],
    ...[-0.02, 4.55].map((u) => ['S', u + 0.1, u + 0.36, 2.25, 2.8, 0.12, 0.36, 0x232323]),
    ...terrace('S', 5.2, 16.4, lv(1), 1.2, LIME), ...terrace('S', 5.2, 16.4, lv(3), 1.2, LIME), ...terrace('E', 0.4, 7.7, lv(2), 1, LIME), ['S', 0, 16.65, 14.4, 14.65, -0.3, 0.2, LIME], ['S', 0, 16.65, 15.4, 15.55, -0.2, 0.05, LIME], ['E', 0, 22, 14.41, 14.64, -0.3, 0.2, LIME], ['E', 6.6, 22, 15.4, 15.55, -0.2, 0.05, LIME],
    ...[7.1, 12.5].flatMap((u) => trim('S', u, u + 1.8, 1, 2.6, LIME, 0.08, 0.1)), ...[3.1, 9.5, 14.7].flatMap((u) => [1, 2, 3].flatMap((k) => trim('E', u, u + 2, lv(k) + 0.8, lv(k) + 2.5, LIME))), ...[1, 2, 3].flatMap((k) => trim('S', 1.8, 3.8, lv(k) + 0.8, lv(k) + 2.6, LIME)),
    ['E', 18.5, 18.66, -0.8, 14.4, 0, 0.12, 0xb9b3a6], ['S', 4.95, 5.07, 0, 14.4, 0, 0.12, 0xc3c2bc],
  ],
  rails: [['S', 5.2, 16.4, lv(1) + 0.14, 0.72, 1.12, 'bars', LIME], ['S', 5.2, 16.4, lv(3) + 0.14, 0.72, 1.12, 'bars', LIME], ['E', 0.4, 7.7, lv(2) + 0.14, 0.72, 0.92, 'bars', LIME], ['S', 0, 16.65, 14.65, 0.75, -0.08, 'bars', LIME], ['E', 6.6, 22, 14.65, 0.75, -0.08, 'bars', LIME], ['E', 1.8, 5.4, 15.34, 0.7, 0.62, 'bars', LIME]],
  cloths: [['S', 5.4, 15.8, 14.1, 0.9, 0.4, 0xe0d8c4], ['E', 19.4, 21.4, 6.4, 1.2, 0.8, 0xcbc6ba]],
  boards: [
    ['S', 1.5, 3.2, 0, 2.8, 0.08, 'grille'], ['S', 7.1, 8.9, 1, 2.6, 0.05, 'shut'], ['S', 12.5, 14.3, 1, 2.6, 0.05, 'shut'], ['S', 15.6, 16.3, 2.6, 3, 0.05, 'georgiou'],
    ['E', 1.1, 2.1, 0, 2.3, 0.05, 'grille'], ['E', 4.2, 6.9, -0.1, 2.7, 0.05, 'cave'], ['E', 7.7, 10, -0.1, 2.5, 0.05, 'cave'], ['E', 12.4, 13.3, 0, 2.4, 0.05, 'wood'], ['E', 14.4, 15.8, 0.8, 2.2, 0.05, 'white'], ['E', 19.2, 21.6, -0.1, 2.4, 0.08, 'shut'],
  ],
  pictures: { grille: [150, 220, grille], shut: [160, 140, slats('#e3dfd6', '#bdb8ad')], cave: [60, 60, cave], wood: [60, 140, leaves('#5b2d22', '#3a1a13')], white: [120, 120, leaves('#dedbd3', '#b3afa6')], georgiou: sign('ΒΑΣ. ΓΕΩΡΓΙΟΥ Β΄') },
  street: [
    ['clear', 'S', 4, 1.2, 5, 'fence'], ['clear', 'S', 13, 1.2, 5, 'fence'], ['clear', 'E', 6, 1.2, 7, 'fence'], ['clear', 'E', 17, 1.2, 6, 'fence'],
    ['mulberry', 'S', 0.2, 2.8, 1.1], ['mulberry', 'S', 5.3, 2.8, 0.65], ['mulberry', 'S', 10.6, 2.8, 1], ['mulberry', 'S', 15.4, 2.8, 0.8], ['cypress', 'E', 0.5, 0.7, 0.9], ['thicket', 'E', 0.7, 0.6, 0.4],
  ],
};

const CREAM = 0xe9cda9, MARBLE = 0xe6ddcc, STONE = 0xcdb8a4;
const bays = [1.9, 7.25, 11.85, 16.3, 21.9], side = [5.8, 9.1, 10.9, 14.6];
/** Two stone slopes over a window, in three steps: from the road they read as a pediment. */
const gable = (f, u, y) => [[f, u - 1.05, u + 1.05, y, y + 0.16, 0, 0.35, MARBLE], [f, u - 0.75, u + 0.75, y + 0.16, y + 0.34, 0, 0.28, MARBLE], [f, u - 0.38, u + 0.38, y + 0.34, y + 0.52, 0, 0.28, MARBLE]];
const palace = {
  name: 'georgiou-stisichorou embassy', at: AT, seed: 9066, levels: 4, gf: 4.2, fh: 4.7, back: 0, first: 9, sun: true, paint: CREAM, slab: [0.2, MARBLE],
  // Its west wall stands back behind a garden that the map gives to the house.
  ring: [[11.99, -23.65, 0], [37, -20.6, 2], [34.9, -3.9, 1], [9.89, -7.05, 1]],
  frames: { S: { wall: 2 }, W: { wall: 3 } },
  storeys: { 2: [[25.21, 'blind']], 3: [[16.73, 'blind']] },
  plain: [['S', 0, null, -0.8, 4.2, 0, 0xb39f8c], ['W', 0, null, -0.8, 4.2, 0, CREAM]],
  panes: [
    ...bays.flatMap((u) => [['S', u - 0.6, u + 0.6, 5.1, 7.7, 0.04, 0, 0, 1, 1], ['S', u - 0.6, u + 0.6, 10.7, 13.2, 0.04, 0, 0, 1, 2], ['S', u - 0.55, u + 0.55, 15.6, 17.2, 0.04, 0, 0, 1, 3]]),
    ...side.flatMap((u) => [['W', u - 0.6, u + 0.6, 10.5, 13.2, 0.04, 0, 0, 1, 2], ['W', u - 0.55, u + 0.55, 15.6, 17.2, 0.04, 0, 0, 1, 3]]), ['W', 14, 15.2, 4.4, 7, 0.04, 0, 0, 1, 1],
  ],
  boxes: [
    ['S', 0, 25.21, -0.8, 1.5, 0, 0.16, 0xd8c3b0], ['S', 0, 25.21, 3.85, 4.2, 0, 0.26, 0xdcccb9],
    ...[[0, 1.35], [2.45, 6.7], [7.8, 11.3], [12.4, 15.75], [16.85, 21.35], [22.45, 25.21]].flatMap(([a, b]) => [0, 1, 2, 3].map((k) => ['S', a, b, 1.54 + 0.58 * k, 2.05 + 0.58 * k, 0, 0.12, STONE])),
    ['W', 0, 16.73, -0.8, 1.6, 0, 0.14, 0xc3b5a4], ['S', 0, 25.21, 14.4, 14.75, 0, 0.18, MARBLE], ['W', 0, 16.73, 14.4, 14.75, 0, 0.18, MARBLE], ['S', 0, 25.21, 9.3, 9.5, 0, 0.12, MARBLE], ['W', 0, 16.73, 9.3, 9.5, 0, 0.12, MARBLE],
    ['S', -0.9, 25.21, 18.0, 18.35, -0.4, 0.9, 0xa9bdb0], ['W', 0, 17.6, 18.01, 18.34, -0.4, 0.88, 0xa9bdb0], ['S', -1, 25.21, 18.35, 18.62, -0.4, 1.05, 0x9c5a44], ['W', 0, 17.7, 18.36, 18.61, -0.4, 1.02, 0x9c5a44],
    ...quoins('S', 0, 1, 4.3, 17.9, MARBLE), ...quoins('W', 15.75, 16.73, 1.6, 17.9, MARBLE), ...quoins('W', 0, 1, 1.6, 17.9, MARBLE),
    ...bays.flatMap((u) => [...trim('S', u - 0.6, u + 0.6, 5.1, 7.7, MARBLE), ['S', u - 0.95, u + 0.95, 7.95, 8.15, 0, 0.3, MARBLE], ...trim('S', u - 0.6, u + 0.6, 10.7, 13.2, MARBLE), ...gable('S', u, 13.4)]), ...side.flatMap((u) => [...trim('W', u - 0.6, u + 0.6, 10.5, 13.2, MARBLE), ...gable('W', u, 13.4)]),
    ...trim('W', 5.2, 6.4, 4.4, 7, MARBLE, 0.12, 0.28), ...trim('W', 14, 15.2, 4.4, 7, MARBLE, 0.12, 0.28),
    ['S', 4.9, 18.9, 10.15, 10.4, 0, 1.3, MARBLE], ...[5.6, 9.5, 14, 17.9].map((u) => ['S', u, u + 0.45, 9.5, 10.15, 0, 1, MARBLE]), ['S', 0.8, 3, 10.15, 10.4, 0, 0.9, MARBLE], ['S', 20.8, 23, 10.15, 10.4, 0, 0.9, MARBLE],
    ['W', 9.3, 9.7, 0.6, 4.4, 0, 0.3, MARBLE], ['W', 12.5, 12.9, 0.6, 4.4, 0, 0.3, MARBLE], ...[0, 1, 2].map((k) => ['W', 9.3, 12.9, -0.8, 0.6 - 0.2 * k, 0.3 * k, 0.8 + 0.3 * k, 0xd3cab8]),
    ['W', 8.6, 13.6, 4.62, 4.7, 0, 2.5, 0xdfe5dc], ['W', 8.5, 13.7, 4.45, 4.75, 2.5, 2.58, IRON], ['W', 8.5, 8.6, 4.45, 4.75, 0, 2.5, IRON], ['W', 13.6, 13.7, 4.45, 4.75, 0, 2.5, IRON], ['W', 8.75, 8.85, 0, 4.5, 2.35, 2.45, IRON], ['W', 13.35, 13.45, 0, 4.5, 2.35, 2.45, IRON],
    ['W', 0, 9.6, -0.8, 0.3, 2.55, 2.75, 0xb9ae9e], ['W', 12.6, 16.7, -0.8, 0.3, 2.55, 2.75, 0xb9ae9e],
    ['W', -1.9, -0.4, -0.3, 2.2, 2.9, 4.1, 0xe4e5e1], ['W', -2.1, -0.2, 2.2, 2.4, 2.7, 4.3, 0x5fa3c4], ['W', -1.5, -0.8, 1.1, 1.9, 4.1, 4.13, 0x24282b],
  ],
  rails: [['S', 4.9, 18.9, 10.4, 1.05, 1.25, 'ornate', IRON], ['S', 0.8, 3, 10.4, 1, 0.85, 'ornate', IRON], ['S', 20.8, 23, 10.4, 1, 0.85, 'ornate', IRON], ['W', 0, 9.6, 0.3, 1.8, 2.65, 'bars', IRON], ['W', 12.6, 16.7, 0.3, 1.8, 2.65, 'bars', IRON]],
  hedges: [['W', 0.3, 8.6, 1.9, 1.2]],
  boards: [
    ...bays.map((u) => ['S', u - 0.55, u + 0.55, 1.55, 3.8, 0.05, 'cage']), ['W', 9.7, 12.5, 0.6, 4.3, 0.06, 'doors'], ['W', 5.2, 6.4, 4.4, 7, 0.05, 'brown'],
    ['S', 6.6, 9.4, 12.2, 14.2, 1.6, 'europe'], ['S', 11.6, 14.4, 12.2, 14.2, 1.6, 'greek'],
  ],
  pictures: {
    cage: [80, 150, (g, w, h) => { ground(g, w, h, '#2a2827'), (g.fillStyle = '#5b5550'), g.fillRect(w / 2 - 3, 0, 6, h), (g.fillStyle = '#0e0e0e'); for (let x = 4; x < w; x += 11) g.fillRect(x, 0, 3, h); for (const y of [0.1, 0.5, 0.9]) g.fillRect(0, h * y, w, 4); }],
    doors: [300, 380, (g, w, h) => { ground(g, w, h, '#6b2a1c'); for (let k = 0; k < 4; k++) { const x = w * (0.03 + 0.245 * k); (g.fillStyle = '#4a1a11'), g.fillRect(x, 8, w * 0.205, h - 16), (g.fillStyle = '#59686a'), g.fillRect(x + 16, h * 0.08, w * 0.205 - 32, h * 0.5), (g.fillStyle = '#7d3524'), g.fillRect(x + 10, h * 0.68, w * 0.205 - 20, h * 0.24); } }],
    brown: [110, 220, leaves('#5a342b', '#351c17')],
    europe: [140, 100, (g, w, h) => { ground(g, w, h, '#26388c'), (g.fillStyle = '#f0cf3a'); for (let k = 0; k < 12; k++) g.beginPath(), g.arc(w / 2 + 30 * Math.sin((k * Math.PI) / 6), h / 2 + 30 * Math.cos((k * Math.PI) / 6), 4, 0, 7), g.fill(); }],
    greek: [150, 100, (g, w, h) => { ground(g, w, h, '#eef1f4'), (g.fillStyle = '#1d56a5'); for (let k = 0; k < 9; k += 2) g.fillRect(0, (h * k) / 9, w, h / 9 + 0.5); g.fillRect(0, 0, (h * 5) / 9, (h * 5) / 9), (g.fillStyle = '#eef1f4'), g.fillRect((h * 2) / 9, 0, h / 9, (h * 5) / 9), g.fillRect(0, (h * 2) / 9, (h * 5) / 9, h / 9); }],
  },
  street: [
    ['clear', 'S', 9.6, 3.5, 2, 'tree'], ['clear', 'S', 6, 1.2, 6, 'fence'], ['clear', 'S', 18, 1.2, 7, 'fence'], ['clear', 'W', 4, 1.8, 5, 'fence'], ['clear', 'W', 13, 1.8, 5, 'fence'],
    ['mulberry', 'S', 2.1, 3, 1.2], ['mulberry', 'S', 11, 3, 0.8], ['mulberry', 'S', 20.6, 3, 1.25], ['cypress', 'W', 7.9, 1.3, 0.5], ['cypress', 'W', 14.6, 1.5, 0.6], ['bush', 'W', 2, 1.2, 1.3], ['bush', 'W', 16, 1.6, 1.1],
  ],
  glows: [['W', 11.1, 1.3, 2.6, 2.4, 3.6, 1]],
};

const SAND = 0xe0cfae, BASE = 0xb7a58d;
const wins = [2.1, 6.4, 10.7, 15, 19.3, 23.6];
const mansion = {
  name: 'georgiou-stisichorou mansion', at: AT, seed: 15664, levels: 3, gf: 4.2, fh: 3.9, back: 0, first: 9, sun: true, paint: SAND, slab: [0.2, MARBLE],
  ring: [[-12.9, 17.8, 0], [-33.5, 15.2, 2], [-33.2, 13.5, 1], [-7.3, 16.8, 1], [-4.6, 33.8, 0], [-12.3, 34.6, 2], [-11.7, 25.3, 2], [-13.9, 25.3, 0]],
  // The two streets do not meet at a right angle, so H runs askew to the avenue.
  // The garden reaches to the pavement of the avenue: G is its railing there, H the one that runs back to the house.
  frames: { N: { wall: 2 }, E: { wall: 3 }, G: { wall: 2, from: [2.9, 10.4], to: [26.1, 10.4] }, H: { wall: 2, from: [0, 0.1], to: [2.9, 10.4] } },
  storeys: { 2: [[26.1, 'blind']], 3: [[17.21, 'blind']] },
  plain: [['N', 0, null, -0.8, 4.2, 0, 0xcfc0a4], ['E', 0, 4.4, -0.8, 4.2, 0, 0xdccdaf, 0.8], ['E', 4.4, null, -0.8, 4.2, 0, BASE, 0.2]],
  boxes: [
    ...wins.flatMap((u) => [...trim('N', u - 0.85, u + 0.85, 4.9, 8, MARBLE, 0.12, 0.25), ['N', u - 1.25, u + 1.25, 8.35, 8.55, 0, 0.35, MARBLE], ['N', u - 1.1, u + 1.1, 4.2, 4.3, 0, 0.3, MARBLE], ['N', u - 1.1, u + 1.1, 4.68, 4.8, 0, 0.32, MARBLE]]),
    ['N', 0, 26.1, 3.7, 3.95, 0, 0.16, MARBLE], ['N', 0, 26.1, 9.6, 9.85, 0, 0.2, MARBLE], ['N', -0.7, 26.1, 11.4, 11.8, -0.3, 0.7, MARBLE], ['E', 0, 17.9, 11.41, 11.79, -0.3, 0.68, MARBLE], ['E', 0, 17.21, 10.9, 11.15, 0, 0.2, 0xcdbb98], ['N', 0, 26.1, 12.7, 12.86, -0.25, 0.05, MARBLE], ['E', 0, 17.21, 12.7, 12.86, -0.25, 0.05, MARBLE], ...[0.1, 5.6, 11.2, 16.4].map((u) => ['E', u, u + 0.7, 11.8, 12.9, -0.3, 0.08, MARBLE]),
    ['E', 4.4, 17.3, 3.95, 4.2, 0, 0.26, 0xcfc8bb], ...quoins('E', 4.4, 5.4, 4.3, 10.9, 0xd9c498, 0.12), ...quoins('E', 16.2, 17.21, 4.3, 10.9, 0xd9c498, 0.12), ...quoins('N', 0, 1, 4.3, 9.6, 0xd9c498, 0.12),
    ['E', 3.2, 3.8, 2.7, 3.4, 0, 0.03, 0x3a332c], ['E', 0, 4.4, 4.05, 4.2, 0, 0.12, 0xd3c6ab],
    ['G', -0.1, 23.2, -0.8, 0.5, -0.35, 0, 0xcfc6b8], ['H', 0, 10.7, -0.8, 0.5, -0.35, 0, 0xcfc6b8], ['G', 0, 23.2, 2.3, 2.42, -0.2, -0.14, 0x1f2022], ['H', 0, 10.7, 2.3, 2.42, -0.2, -0.14, 0x1f2022],
  ],
  rails: [['G', 0, 23.2, 0.5, 2.1, -0.17, 'bars', 0x1f2022], ['H', 0, 10.7, 0.5, 2.1, -0.17, 'bars', 0x1f2022], ['N', 0, 26.1, 11.8, 0.9, -0.1, 'bars', MARBLE], ['E', 0, 17.21, 11.8, 0.9, -0.1, 'bars', MARBLE], ...wins.map((u) => ['N', u - 1.1, u + 1.1, 4.3, 0.4, 0.28, 'bars', MARBLE])],
  hedges: [['N', 4, 25.8, 9.3, 1.3]],
  boards: [...wins.map((u) => ['N', u - 0.85, u + 0.85, 4.9, 8, 0.05, 'red']), ...wins.map((u) => ['N', u - 0.6, u + 0.6, 1, 2.6, 0.05, 'cave']), ['E', 4.45, 17.2, 2.5, 3.95, 0.05, 'courses']],
  pictures: {
    red: [110, 200, slats('#8f584d', '#6d3f37', 6)], cave: [60, 60, cave],
    courses: [640, 74, (g, w, h) => { ground(g, w, h, '#ab9a83'), (g.fillStyle = '#7d6e5c'); for (let r = 0; r < 3; r++) { g.fillRect(0, (h * r) / 3, w, 3); for (let x = r % 2 ? 26 : 0; x < w; x += 52) g.fillRect(x, (h * r) / 3, 3, h / 3); } }],
  },
  street: [
    ...[3, 9, 15, 21].flatMap((u) => [['clear', 'N', u, 3, 4.2, 'fence'], ['clear', 'N', u, 9, 4.2, 'fence'], ['clear', 'N', u, 5, 5, 'stuff']]), ['clear', 'N', 9.3, 12.8, 2, 'tree'], ['clear', 'E', 5, 1.2, 5, 'fence'], ['clear', 'E', 13, 1.2, 5, 'fence'],
    ['mulberry', 'N', 6, 12.8, 0.65], ['mulberry', 'N', 11, 12.8, 1.1], ['mulberry', 'N', 16.2, 12.8, 0.8], ...[4.4, 8.4, 14, 20, 24.6].map((u) => ['orange', 'N', u, 7.4, 1.1]),
  ],
};
/** The larger half of the same mansion: only its cornice and its last windows show past the other. */
const rear = {
  name: 'georgiou-stisichorou mansion rear', at: AT, seed: 8773, levels: 3, gf: 4.2, fh: 3.9, back: 0, first: 9, sun: true, paint: SAND, slab: [0.2, MARBLE],
  ring: [[-42.8, 14, 1], [-12.9, 17.8, 2], [-15.2, 35, 2], [-45, 31.2, 0]],
  frames: { N: { wall: 0 } }, storeys: { 0: [[30.14, 'blind']] }, plain: [['N', 0, null, -0.8, 4.2, 0, 0xcfc0a4]],
  boxes: [['N', 20.8, 30.14, 11.4, 11.8, -0.3, 0.6, MARBLE], ...[23.4, 27.6].flatMap((u) => trim('N', u - 0.85, u + 0.85, 4.9, 8, MARBLE, 0.12, 0.25))],
  boards: [23.4, 27.6].map((u) => ['N', u - 0.85, u + 0.85, 4.9, 8, 0.05, 'red']), pictures: { red: [110, 200, slats('#8f584d', '#6d3f37', 6)] },
};

const PINK = 0xdcc6be, PALE = 0xe9e2d6, at = (k) => 4.5 + 3.7 * (k - 1);
const pink = {
  name: 'georgiou-stisichorou pink', at: AT, seed: 8780, levels: 5, gf: 4.5, fh: 3.7, back: 1, first: 9, sun: true, paint: PINK, slab: [0.2, PALE],
  ring: [[-34.8, -35.6, 2], [-29.5, -34.9, 2], [-29.9, -32.1, 2], [-23.3, -31.2, 2], [-22.9, -34.1, 0], [-17.4, -33.3, 0], [-20.3, -11.4, 1], [-37.8, -13.8, 0]],
  frames: { S: { wall: 6 } }, storeys: { 6: [[17.67, 'blind']] },
  plain: [['S', 0, null, -0.8, 4.5, 0, 0xd9beb4]],
  panes: [...[1, 2, 3].flatMap((k) => [['S', 0.6, 3, at(k), at(k) + 2.4, 0.04, 0, 0, 1, k], ['S', 5.4, 9, at(k), at(k) + 2.4, 0.04, 0, 0, 2, k]]), ...[1, 2, 3].map((k) => ['S', 13, 15.8, at(k) + 0.9, at(k) + 2.5, 0.04, 0, 0, 2, k])],
  boxes: [
    ['S', 0, 17.67, -0.8, 1.1, 0, 0.07, PALE], ...[1, 2, 3].flatMap((k) => [['S', 0, 11.6, at(k) - 0.25, at(k) + 0.6, 1.18, 1.32, PINK], ['S', 0, 11.6, at(k) - 0.25, at(k), 0, 1.18, PALE], ['S', 0, 11.6, at(k) + 0.94, at(k) + 1.02, 1.15, 1.35, PALE]]), ['S', 0, 11.6, 15.35, 16.2, 0, 1.3, PINK],
    ['S', 4.7, 5.3, 0, 3.7, 0, 0.3, PALE], ['S', 6.8, 7.4, 0, 3.7, 0, 0.3, PALE], ['S', 4.6, 7.5, 3.5, 3.75, 0, 0.4, PALE],
    ...[[1.7, 3.3], [8.4, 10.5], [13, 15]].flatMap(([a, b]) => trim('S', a, b, 2, 3.7, PALE)), ['S', 8.4, 10.5, 2, 2.3, 0.1, 0.3, 0x3f6b35], ['S', 13, 15, 2, 2.3, 0.1, 0.3, 0x3f6b35],
  ],
  rounds: [['S', 14.6, -1.6, 3, 15.3, 18.2, PINK, -90, 90]],
  rails: [1, 2, 3].map((k) => ['S', 0, 11.6, at(k) + 0.6, 0.36, 1.25, 'bars', PALE]),
  cloths: [['S', 3.4, 9.6, at(1) + 2.9, 1.1, 0.35, 0xd9d4c8]],
  boards: [['S', 5.3, 6.8, 0, 3.5, 0.06, 'grille'], ['S', 1.7, 3.3, 2, 3.7, 0.05, 'wooden'], ['S', 8.4, 10.5, 2, 3.7, 0.05, 'wooden'], ['S', 13, 15, 2, 3.7, 0.05, 'wooden'], ...[1.8, 8.7, 11, 14].map((u) => ['S', u, u + 1.2, 0.1, 0.6, 0.09, 'wooden'])],
  pictures: { grille: [150, 220, grille], wooden: [150, 130, slats('#4a322d', '#2c1c19')] },
  street: [['clear', 'S', 5.9, 3.6, 2, 'tree'], ['clear', 'S', 4.5, 1.2, 5, 'fence'], ['clear', 'S', 13, 1.2, 5, 'fence'], ['orange', 'S', 3.2, 2.8, 1.1], ['orange', 'S', 8.1, 2.8, 0.45], ['fan', 'S', 12, 2.6, 0.9], ['mulberry', 'S', 13.6, 2.9, 1.25]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '20_28': { 502: hang(flats), 9066: hang(palace), 15664: mansion, 8773: rear }, '20_27': { 8774: hang(villa), 8780: hang(pink) } };
