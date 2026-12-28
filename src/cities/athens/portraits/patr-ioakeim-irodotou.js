// Πατριάρχου Ιωακείμ with Ηροδότου, measured on panoramas of November 2021 to May 2022 (Mapillary 145786384632297, 682290312909865, 454585629708763, 2059672504213481, 757141899042721, 1086898018544932, 614336646768609).
import { BIG, CAFE, CLOTHES, DOOR, OFFICE, SHOP, SMALL, ground, plate, says } from './draw.js';

const AT = [655, -234];
/** More layers of the wall shader: doors to a balcony, a shutter that is down. */
const FRENCH = 3, SHUTTER = 14;
const range = (n) => Array.from({ length: n }, (_, k) => k);
/** Three of these four houses go round the corner in a curve: four points of the outline in place of one, r metres to each side of it. */
const bend = ([ax, az], [x, z], [bx, bz], r) => {
  const a = r / Math.hypot(ax - x, az - z), b = r / Math.hypot(bx - x, bz - z), P = [x + (ax - x) * a, z + (az - z) * a], Q = [x + (bx - x) * b, z + (bz - z) * b];
  return range(4).map((k) => { const t = k / 3, s = 1 - t; return [s * s * P[0] + 2 * s * t * x + t * t * Q[0], s * s * P[1] + 2 * s * t * z + t * t * Q[1], 1]; });
};
const long = (ring, i) => Math.hypot(ring[i][0] - ring[(i + 1) % ring.length][0], ring[i][1] - ring[(i + 1) % ring.length][1]);
const blind = (ring, walls) => Object.fromEntries(walls.map((i) => [i, [[long(ring, i), 'blind']]]));
/** The parapet of a balcony that follows the curve, with the floor under it, and the tube above it. */
const band = (path, y, out, col, high = 0.8) => ({ path, col, profile: [[0, y - 0.32], [out, y - 0.32], [out, y + high], [out - 0.14, y + high], [out - 0.14, y], [0, y]] });
const tube = (path, y, out, col) => ({ path, col, profile: [[out - 0.1, y], [out - 0.05, y], [out - 0.05, y + 0.06], [out - 0.1, y + 0.06], [out - 0.1, y]] });

const SAND = 0xead9b6, PLUM = 0x3b1a2b, WOOD = 0x4c2e28, o1 = (k) => 3.7 + k * 2.85;
const oRing = [[19.6, -10.8, 1], ...bend([19.6, -10.8], [3.4, -5.1], [-3.8, -28.7], 2.4), [-3.8, -28.7, 0], [5.6, -31.6, 2], [8.4, -21.2, 2], [16, -23.5, 0]];
const ROUND = [['c'], ['b'], ['a']];
const optima = {
  name: 'patr-ioakeim-irodotou optima', at: AT, seed: 13916, levels: 5, gf: 3.7, fh: 2.85, back: 1, first: 9, style: 5, paint: SAND, slab: [0.3, SAND],
  ring: oRing, frames: { S: { wall: 0 }, a: { wall: 1 }, b: { wall: 2 }, c: { wall: 3 }, W: { wall: 4 } }, storeys: blind(oRing, [0, 1, 2, 3, 4]),
  plain: ['S', 'a', 'b', 'c', 'W'].map((f) => [f, 0, null, -0.8, 3.7, 0, SAND]),
  panes: [
    ...range(3).flatMap((k) => { const y = o1(k); return [
      ['S', 4.7, 8.1, y + 0.85, y + 2.3, 0.5, BIG, OFFICE, 1, k + 1], ['S', 11, 12.7, y + 0.05, y + 2.4, 0.03, FRENCH, 0, 1, k + 1], ['S', 12.9, 14.6, y + 0.05, y + 2.4, 0.03, FRENCH, 0, 1, k + 1],
      ...[1.6, 5, 8.6, 12, 15.2].map((u) => ['W', u, u + 1.9, y + 0.8, y + 2.3, 0.04, SHOP, OFFICE, 1, k + 1]), ['W', 18.6, 21.6, y + 0.05, y + 2.4, 0.03, FRENCH, 0, 2, k + 1],
    ]; }),
    ['S', 0, 3.2, 0.55, 2.5, 0.04, BIG, OFFICE, 2], ...['a', 'b', 'c'].map((f) => [f, 0.02, 1.02, 0.55, 2.5, 0.04, SHOP, OFFICE]), ['W', 17.6, 22.1, 0.55, 2.5, 0.04, BIG, OFFICE, 2], ['W', 11.6, 16.6, 0.5, 2.5, 0.04, BIG, OFFICE, 2],
    ['S', 7.7, 9.4, 0.3, 2.6, 0.04, BIG, SMALL], ['S', 10.3, 12.1, 0.3, 2.6, 0.04, BIG, SMALL], ['S', 12.9, 14.5, 0.3, 2.6, 0.04, BIG, SMALL], ['W', 3, 4.4, 0, 2.5, 0.04, DOOR], ['W', 6.4, 9.4, 0.8, 2.5, 0.04, BIG, OFFICE],
  ],
  boxes: [
    // rolling shutters of brown wood behind the balconies, and the bay window next to them, on every floor
    ...range(3).flatMap((k) => { const y = o1(k); return [['S', 0, 1.3, y + 0.05, y + 2.25, 0, 0.05, WOOD], ['a', 0, 1.02, y + 0.05, y + 2.25, 0, 0.05, WOOD], ['b', 0, 1.02, y + 0.05, y + 2.25, 0, 0.05, k === 1 ? 0xd9cfbb : WOOD], ['c', 0, 1.02, y + 0.05, y + 2.25, 0, 0.05, 0x3d2a26], ['S', 4.5, 8.3, y - 0.32, y + 0.85, 0, 0.7, SAND], ['S', 4.5, 8.3, y + 2.3, y + 2.53, 0, 0.7, SAND], ['S', 4.5, 4.72, y + 0.85, y + 2.3, 0, 0.55, WOOD], ['S', 8.08, 8.3, y + 0.85, y + 2.3, 0, 0.55, WOOD], ...(k ? [] : [['S', 6.35, 6.45, y + 0.85, y + 2.3, 0.45, 0.55, WOOD]])]; }),
    ['S', 4.7, 8.1, o1(2) + 0.9, o1(2) + 2.28, 0.5, 0.56, WOOD], ['S', 2.2, 4.4, o1(1) + 0.85, o1(1) + 2.2, 0.6, 0.66, 0xefe8d8],
    ['S', 0, 3.6, 2.5, 3.32, 0, 0.12, PLUM], ...['a', 'b', 'c'].map((f) => [f, -0.02, 1.06, 2.5, 3.32, 0, 0.12, PLUM]), ['W', 11.4, 22.3, 2.5, 3.32, 0, 0.12, PLUM],
    ['S', 3.2, 3.6, -0.6, 2.5, 0, 0.1, 0xf1efe9], ['S', 3.6, 4.6, -0.6, 3.3, 0, 0.06, 0xe9e4d6], ['S', 4.7, 6.7, -0.3, 2.75, 0, 0.05, 0x3a221d], ['S', 5.67, 5.73, 0, 2.7, 0.05, 0.08, 0x23140f], ['W', 10.9, 11.4, -0.6, 3.3, 0, 0.1, 0x24242a],
    ...[7.7, 10.3, 12.9].flatMap((u) => [['S', u - 0.1, u + 1.8, 2.6, 2.72, 0, 0.08, 0xcfd4d2]]), ['S', 0, 14.77, 12.1, 12.3, 0, 0.1, SAND],
    ['S', 4.6, 8.2, 12.6, 14.6, -0.6, -0.4, 0x5b4138],
  ],
  sweeps: [...range(4).flatMap((k) => [band([['W', 16.8], ['W'], ...ROUND, ['S', k === 3 ? 10.6 : 4.5]], o1(k), 0.75, SAND, k === 3 ? 0.55 : 0.8), tube([['W', 16.8], ['W'], ...ROUND, ['S', k === 3 ? 10.6 : 4.5]], o1(k) + (k === 3 ? 0.66 : 0.92), 0.7, 0x4b4742)]), ...range(4).map((k) => band([['S', 10.6], ['S']], o1(k), 0.75, SAND, k === 3 ? 0.55 : 0.8))],
  cloths: [['S', 5, 8, 14.9, 1.2, 0.7, 0x6d5f57]],
  rails: [['S', 0.2, 14.5, 15.1, 0.9, -1, 'bars', 0x7a8a94]],
  boards: [['S', 0.05, 3.4, 2.52, 3.3, 0.14, 'optima', 0.3], ['W', 17.7, 21.2, 2.52, 3.3, 0.14, 'optima', 0.3], ...[7.8, 10.4, 12.9].map((u) => ['S', u, u + 1.5, 2.74, 3.2, 0.06, 'fibre', 0.5]), ['S', 0.1, 3.1, 0.58, 2.2, 0.06, 'glass', 0.15], ['W', 17.7, 22, 0.58, 2.2, 0.06, 'glass', 0.15]],
  pictures: {
    optima: [360, 84, (g, w, h) => { ground(g, w, h, '#3b1a2b'), says(g, 'Optima', w * 0.42, h * 0.42, w * 0.6, 'plain', 52, '#f0672a'), says(g, 'bank', w * 0.63, h * 0.82, 70, 'plain', 22, '#e9e2e4', 500); }],
    fibre: [150, 46, (g, w, h) => { ground(g, w, h, '#ead9b6'), says(g, 'ΔΕΗ', w * 0.62, h * 0.55, 70, 'plain', 30, '#1f78b8'), (g.fillStyle = '#d8402e'), g.beginPath(), g.moveTo(24, 34), g.quadraticCurveTo(40, 4, 58, 12), g.quadraticCurveTo(44, 18, 44, 36), g.fill(); }],
    // slanting strips of frosted film, and what one sees between them
    glass: [330, 178, (g, w, h) => { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#59706c'), f.addColorStop(1, '#2d3b3a'), (g.fillStyle = f), g.fillRect(0, 0, w, h); for (let k = 0; k < 8; k++) (g.fillStyle = `rgba(214,232,226,${0.35 + 0.12 * (k % 3)})`), g.beginPath(), g.moveTo(k * 46, h), g.lineTo(k * 46 + 24, h * (0.45 + 0.12 * (k % 3))), g.lineTo(k * 46 + 44, h * (0.42 + 0.12 * (k % 3))), g.lineTo(k * 46 + 26, h), g.fill(); (g.fillStyle = '#1b2024'), g.fillRect(w * 0.48, 0, 5, h); }],
  },
  glows: [['S', 1.6, 1.3, 3.2, 1.9, 1.9, 2], ['W', 20, 1.3, 3, 1.9, 1.9, 2], ['S', 11, 1.3, 2.8, 1.8, 2, 2.1]],
};

const PEACH = 0xe0cfb0, x1 = (k) => 3.7 + k * 3;
const xRing = [[-16.1, 10.7, 1], ...bend([-16.1, 10.7], [-2, 6.4], [2.3, 21], 1.8), [2.3, 21, 0], [-11.9, 25.1, 0]];
const oxford = {
  name: 'patr-ioakeim-irodotou oxford', at: AT, seed: 18260, levels: 5, gf: 3.7, fh: 3, back: 0, first: 9, style: 5, paint: PEACH,
  ring: xRing, frames: { N: { wall: 0 }, a: { wall: 1 }, b: { wall: 2 }, c: { wall: 3 }, E: { wall: 4 } }, storeys: blind(xRing, [0, 1, 2, 3, 4]),
  plain: ['N', 'a', 'b', 'c', 'E'].map((f) => [f, 0, null, -0.8, 3.7, 0, PEACH]),
  panes: [
    ...range(4).flatMap((k) => { const y = x1(k); return [
      ['N', 0.1, 2.2, y + 0.05, y + 2.5, 0.03, FRENCH, 0, 1, k + 1], ['N', 4, 7.9, y + 0.95, y + 2.35, 0.75, BIG, OFFICE, 2, k + 1], ['N', 8.8, 12.6, y + 0.05, y + 2.5, 0.03, FRENCH, 0, 2, k + 1],
      ['E', 3.7, 5.3, y + 0.85, y + 2.4, 0.04, SHOP, OFFICE, 1, k + 1], ['E', 0.2, 1.9, y + 0.05, y + 2.5, 0.03, FRENCH, 0, 1, k + 1], ['E', 8, 12.6, y + 0.05, y + 2.5, 0.03, FRENCH, 0, 2, k + 1],
    ]; }),
    ['N', 0.1, 2.2, 0.15, 2.5, 0.05, BIG, CLOTHES], ['N', 2.9, 5, 0.15, 2.5, 0.05, BIG, CLOTHES], ['N', 8.6, 12.7, 0, 2.7, 0.04, BIG, CAFE, 2], ['E', 9.5, 11.9, 0.2, 2.4, 0.05, BIG, CLOTHES], ['E', 4, 5.3, 0, 2.5, 0.05, DOOR], ['E', 0.8, 2.3, 1.4, 2.7, 0.05, SHOP, OFFICE], ['E', 0.4, 2.6, -0.1, 0.9, 0.06, SHOP, SMALL],
  ],
  boxes: [
    ...range(4).flatMap((k) => { const y = x1(k); return [['N', 3.8, 8.1, y - 0.32, y + 0.95, 0, 0.8, PEACH], ['N', 3.8, 8.1, y + 2.35, y + 2.68, 0, 0.8, PEACH], ['N', 3.8, 4, y + 0.95, y + 2.35, 0, 0.8, PEACH], ['N', 7.9, 8.1, y + 0.95, y + 2.35, 0, 0.8, PEACH], ['N', 5.9, 6.05, y + 0.95, y + 2.35, 0.7, 0.82, 0xefe6d3], ['E', 3.4, 5.6, y + 0.7, y + 0.84, 0, 0.12, 0xeee3cc], ['E', 2.6, 7, y - 0.05, y + 0.02, 0, 0.05, 0xcdbb99]]; }),
    ['N', 0, 5.2, -0.6, 0.15, 0, 0.08, 0xc7b391], ['N', 0, 2.3, 2.5, 3.05, 0, 0.16, 0x23271f], ['N', 2.8, 5.1, 2.5, 3.05, 0, 0.16, 0x23271f], ['E', 9.3, 12.1, 2.4, 2.9, 0, 0.16, 0x4a4f45], ['E', 3.4, 4, -0.6, 3.1, 0, 0.14, 0xefe5cf], ['E', 5.3, 5.9, -0.6, 3.1, 0, 0.14, 0xefe5cf], ['E', 3.4, 5.9, 2.5, 3.1, 0, 0.15, 0xefe5cf], ['E', 6.6, 7.6, 2.6, 3.25, 0.05, 0.4, 0xe4e2dc], ['E', 0, 3, 0.9, 1.3, 0, 0.1, 0xf0ead9],
    ['N', 8.2, 13, 2.7, 3.4, 0, 0.2, 0x25211f], ['N', 0, 13, 15.6, 15.8, -0.3, 0.85, PEACH],
    // the banner of 2022, over the balconies of the second floor
    ['N', -0.1, 3.7, x1(1) + 0.1, x1(1) + 2.55, 0.86, 0.9, 0xf2f1ee],
  ],
  sweeps: [...range(4).map((k) => band([['E', 7], ['E'], ...ROUND, ['N', 3.8]], x1(k), 0.8, PEACH)), ...range(4).map((k) => tube([['E', 7], ['E'], ...ROUND, ['N', 3.8]], x1(k) + 0.92, 0.75, 0x3b3835)), ...range(4).flatMap((k) => [band([['N', 8.1], ['N', 12.94]], x1(k), 0.8, PEACH), band([['E', 0.02], ['E', 2.4]], x1(k), 0.8, PEACH)]), band([['E', 0.02], ['E'], ...ROUND, ['N', 12.94]], 15.65, 0.85, PEACH, 0.35)],
  cloths: [['E', 7.3, 13.2, x1(0) + 2.65, 0.85, 0.6, 0xcdbb9f], ['E', 0.1, 2.3, x1(0) + 2.65, 0.85, 0.6, 0xb9a98f], ['N', 8.4, 12.8, 3.5, 1.7, 0.6, 0x4a3632]],
  boards: [['N', -0.1, 3.7, x1(1) + 0.12, x1(1) + 2.53, 0.92, 'solarium'], ['N', 4, 7.9, x1(0) + 0.98, x1(0) + 2.3, 0.84, 'realty', 0.05], ['N', 0.05, 2.25, 2.53, 3.03, 0.18, 'oxford', 0.4], ['N', 2.85, 5.05, 2.53, 3.03, 0.18, 'oxford', 0.4], ['E', 9.35, 12.05, 2.43, 2.88, 0.18, 'oxford', 0.4], ['N', 5.4, 8, -0.1, 3.3, 0.05, 'zigzag', 0.1], ['E', 0.5, 2.5, 0.92, 1.28, 0.12, 'lito']],
  pictures: {
    solarium: [420, 266, (g, w, h) => {
      ground(g, w, h, '#f2f1ee'); g.save(), g.translate(w / 2, h * 0.36), (g.fillStyle = '#d9a83c'); for (let k = 0; k < 12; k++) g.rotate(Math.PI / 6), g.beginPath(), g.moveTo(-7, -30), g.lineTo(0, -62 - 12 * (k % 2)), g.lineTo(7, -30), g.fill(); g.restore();
      says(g, 'SOLARIUM', w / 2, h * 0.56, w * 0.86, 'plain', 66, '#a87c33'), says(g, 'SOLARIUM', w / 2 - 2, h * 0.55, w * 0.86, 'plain', 66, '#dcb258'), says(g, 'O P E N I N G   S O O N', w / 2, h * 0.84, w * 0.86, 'plain', 32, '#4c4a47');
    }],
    realty: [330, 112, (g, w, h) => { ground(g, w, h, '#4b4a4d'), says(g, 'Cityrealty', w * 0.44, h * 0.42, w * 0.76, 'plain', 56, '#f0f0f0'), says(g, 'Athens, Moscow, Belgrade', w * 0.44, h * 0.8, w * 0.7, 'plain', 20, '#d9d9d9', 500); }],
    oxford: plate(300, 62, '#2c3028', [['OXFORD COMPANY', 0.52, 'didot', 30, '#d9d2ba']]), lito: plate(150, 28, '#f0ead9', [['LITO', 0.54, 'thin', 24, '#4a453c']]),
    zigzag: [180, 235, (g, w, h) => { ground(g, w, h, '#6a4aa0'); ['#e27a3c', '#3fa7b8', '#d94f7c', '#7a5cc0', '#f0b848', '#2f6fa8'].forEach((c, k) => { const y = h * (k * 0.2 - 0.12); (g.fillStyle = c), g.beginPath(), g.moveTo(0, y), g.lineTo(w * 0.33, y + 34), g.lineTo(w * 0.66, y), g.lineTo(w, y + 34), g.lineTo(w, y + 62), g.lineTo(w * 0.66, y + 28), g.lineTo(w * 0.33, y + 62), g.lineTo(0, y + 28), g.fill(); }); (g.fillStyle = '#2a2b30'), g.fillRect(w * 0.24, h * 0.24, w * 0.52, h * 0.74), (g.fillStyle = '#d8c79a'), g.fillRect(w * 0.3, h * 0.3, w * 0.4, h * 0.34); }],
  },
  glows: [['N', 2.6, 1.3, 3, 2.3, 1.9, 1.4], ['E', 10.7, 1.3, 2.8, 2.3, 1.9, 1.4], ['N', 10.6, 1.4, 3, 2.8, 1.8, 0.9]],
};

const CREAM = 0xeadabb, c1 = (k) => 4.1 + k * 2.95;
const cRing = [[27.4, -3.5, 0], [31, 8.9, 2], [28.4, 9.6, 2], [28.8, 10.8, 2], [31.9, 9.9, 2], [32.7, 12.5, 2], [40.8, 12.7, 2], [41.7, 15.8, 2], [26.9, 20, 2], [26.1, 17.2, 2], [24.5, 17.7, 2], [23.2, 13.2, 2], [20.6, 13.9, 2], [21.5, 17, 2], [22.4, 16.8, 2], [24.5, 24, 0], [14.4, 26.9, 1], ...bend([14.4, 26.9], [7.2, 2.3], [27.4, -3.5], 3)];
const cW = 16, WEND = 22.63;
const collective = {
  name: 'patr-ioakeim-irodotou collective', at: AT, seed: 14360, levels: 5, gf: 4.1, fh: 2.95, back: 0, first: 9, style: 5, paint: CREAM,
  ring: cRing, frames: { W: { wall: cW }, a: { wall: cW + 1 }, b: { wall: cW + 2 }, c: { wall: cW + 3 }, N: { wall: cW + 4 } }, storeys: blind(cRing, [16, 17, 18, 19, 20]),
  plain: ['N', 'a', 'b', 'c', 'W'].map((f) => [f, 0, null, -0.9, 4.1, 0, CREAM]),
  panes: [
    ...range(4).flatMap((k) => { const y = c1(k); return [
      ['W', 6.4, 8.7, y + 0.8, y + 2.2, 0.04, BIG, OFFICE, 1, k + 1], ['W', 9.2, 21.8, y + 0.05, y + 2.4, 0.03, FRENCH, 0, 5, k + 1], ['W', 1.2, 3, y + 0.05, y + 2.3, 0.03, FRENCH, 0, 1, k + 1],
      ['N', 13.4, 15, y + 0.8, y + 2.2, 0.04, BIG, OFFICE, 1, k + 1], ['N', 5.8, 12, y + 0.05, y + 2.4, 0.03, FRENCH, 0, 3, k + 1], ['N', 0.4, 4.6, y + 0.05, y + 2.4, 0.03, FRENCH, 0, 2, k + 1], ...['a', 'b', 'c'].map((f) => [f, 0.05, 1.3, y + 0.05, y + 2.2, 0.04, k ? SHUTTER : SHOP, OFFICE, 1, k + 1]),
    ]; }),
    ['W', 0.2, 3, 0.75, 3.25, 0.05, BIG, CLOTHES, 1], ['W', 3.7, 7.5, 0.75, 3.25, 0.05, BIG, CLOTHES, 1], ['a', 0.05, 1.3, 0.75, 3.25, 0.05, SHOP, CLOTHES], ['b', 0.05, 1.3, 0.75, 3.25, 0.05, SHOP, CLOTHES], ['c', 0.05, 1.3, 0.75, 3.25, 0.05, SHOP, CLOTHES],
    ['N', 13.6, 16.4, 0, 3.05, 0.05, BIG, CLOTHES, 2], ['N', 10.9, 12.5, 0, 2.8, 0.05, DOOR], ['N', 7.8, 10, 0.2, 2.8, 0.05, BIG, CLOTHES], ['N', 5, 7.2, 0.2, 2.8, 0.05, BIG, SMALL], ['N', 0.6, 4.4, 0.1, 2.8, 0.05, BIG, SMALL, 2],
    ['W', 12.4, 14.4, -0.4, 1.3, 0.05, BIG, CLOTHES], ['W', 15, 16.6, -0.8, 1.3, 0.05, DOOR], ['W', 17.6, 21, -0.5, 1.3, 0.05, BIG, SMALL],
  ],
  boxes: [
    ...range(4).flatMap((k) => { const y = c1(k); return [['W', 6.2, 8.9, y - 0.3, y + 0.78, 0, 0.12, CREAM], ['W', 6.2, 8.9, y + 2.2, y + 2.3, 0, 0.14, CREAM], ['W', 8.7, 9, y - 0.3, y + 2.65, 0, 0.7, CREAM], ['N', 5.2, 5.6, y - 0.3, y + 2.65, 0, 0.7, CREAM]]; }),
    ['W', 0, 7.7, 3.25, 3.4, 0, 0.1, 0x2a2a2b], ['W', 3.05, 3.65, 0.6, 3.3, 0, 0.1, CREAM], ...[0.6, 4.4, 6.2].map((u) => ['W', u, u + 0.85, -0.35, 0.3, 0, 0.04, 0xb58f6c]), ['N', 13.3, 16.6, 3.05, 3.7, 0, 0.12, 0x1d1c1b], ['N', 7.6, 10.2, 2.8, 3.4, 0, 0.12, 0x26221f],
    // pipes and boxes for cold air on the first balcony, a whole row of them
    ...range(6).map((k) => ['W', 9.6 + k * 1.9, 10.5 + k * 1.9, c1(0) + 0.3, c1(0) + 1.05, 0.72, 0.8, 0xdcdad3]),
  ],
  sweeps: [
    ...range(4).flatMap((k) => { const path = [['N', 15.2], ['N'], ['c'], ['b'], ['a'], ['W', 5]]; return [band(path, c1(k), 0.75, CREAM, 0.72), tube(path, c1(k) + 0.84, 0.72, 0xf3ead6), tube(path, c1(k) + 0.98, 0.72, 0xf3ead6)]; }), ...range(4).flatMap((k) => [band([['W', 9], ['W', WEND]], c1(k), 0.8, CREAM, k ? 0.75 : 0.35), band([['N', 5.6], ['N', 12.4]], c1(k), 0.8, CREAM, 0.75)]), ...range(4).map((k) => band([['N', 0.05], ['N', 5.2]], c1(k), 0.9, 0xf0ece2, 0.6)),
    band([['N', 0.05], ['N'], ['c'], ['b'], ['a'], ['W', WEND]], 15.9, 0.8, CREAM, 0.7), tube([['N', 0.05], ['N'], ['c'], ['b'], ['a'], ['W', WEND]], 16.85, 0.7, 0x5e5a55),
  ],
  cloths: [['W', 9.2, 13, c1(2) + 2.6, 1.1, 0.8, 0x7f978a], ['W', 15.6, 21.5, c1(2) + 2.6, 0.9, 0.35, 0x3d5c54], ['W', 9.2, 12, c1(1) + 2.6, 0.9, 0.5, 0x8d2f36], ['W', 13.4, 16.5, c1(1) + 2.6, 0.9, 0.5, 0x8d2f36], ['W', 17.6, 21.5, c1(1) + 2.6, 0.9, 0.5, 0x8d2f36], ['W', 14.9, 21.4, 1.95, 1.4, 0.6, 0xc9b9a0]],
  rails: [['W', 9, WEND, c1(0) + 0.35, 0.5, 0.74, 'bars', 0xf3ead6]],
  boards: [['W', 0.2, 3, 2.75, 3.2, 0.08, 'name', 0.25], ['W', 3.7, 7.5, 0.77, 1.15, 0.08, 'brands', 0.1], ['W', 0.2, 3, 0.77, 1.15, 0.08, 'brands', 0.1], ['N', 13.4, 16.5, 3.1, 3.66, 0.14, 'name', 0.3], ['a', 0.1, 1.26, c1(0) + 1.7, c1(0) + 2.15, 0.07, 'name', 0.1], ...[9, 12, 15.2, 18.4].map((u) => ['W', u, u + 1.3, 1.9, 3.1, 0.04, 'grille'])],
  pictures: {
    name: plate(260, 46, '#23262a', [['collective', 0.46, 'tech', 40, '#d6d8d8']]), brands: plate(360, 36, '#1c1d1f', [['TOMMY HILFIGER   GUESS   G-STAR RAW   Calvin Klein', 0.54, 'plain', 14, '#e6e6e4']]),
    grille: [104, 96, (g, w, h) => { ground(g, w, h, '#cdbd9f'), (g.fillStyle = '#6f6552'); for (let x = 4; x < w; x += 12) g.fillRect(x, 0, 4, h); g.strokeStyle = '#6f6552', g.lineWidth = 6, g.beginPath(), g.arc(w / 2, h / 2, 21, 0, 7), g.stroke(), (g.fillStyle = '#cdbd9f'), g.beginPath(), g.arc(w / 2, h / 2, 17, 0, 7), g.fill(), (g.fillStyle = '#6f6552'), g.beginPath(), g.arc(w / 2, h / 2, 8, 0, 7), g.fill(); }],
  },
  glows: [['W', 3.5, 1.3, 3.4, 2.1, 2, 1.8], ['b', 0.6, 1.3, 3, 2.1, 2, 1.8], ['N', 14.5, 1.3, 3, 2.3, 2, 1.6]],
};

const PEARL = 0xe9e8e4, MIST = 0xc9d3d3, SKY = 0x626a8c, TAUPE = 0x68625f, e1 = (k) => 5.3 + k * 3.1;
const swirl = (g, x, y, r) => { for (const [a, c] of [[0, '#7fbf3a'], [Math.PI / 2, '#2f9a55'], [Math.PI, '#1f4f9a'], [Math.PI * 1.5, '#2f8fd0']]) (g.fillStyle = c), g.beginPath(), g.arc(x, y, r, a, a + Math.PI * 0.62), g.arc(x + Math.cos(a + 0.4) * r * 0.2, y + Math.sin(a + 0.4) * r * 0.2, r * 0.52, a + Math.PI * 0.62, a, true), g.fill(); (g.fillStyle = '#f1f1ee'), g.save(), g.translate(x, y), g.rotate(Math.PI / 4), g.fillRect(-r * 0.34, -r * 0.34, r * 0.68, r * 0.68), g.restore(); };
const glazed = (f, a, z, y, out) => [[f, a, z, y - 0.3, y + 0.04, 0, out, PEARL], [f, a, z, y + 0.18, y + 0.8, out - 0.08, out - 0.04, SKY], [f, a, z, y + 0.92, y + 1, out - 0.1, out, PEARL], ...[a, z - 0.08].map((u) => [f, u, u + 0.08, y + 0.04, y + 0.95, 0.05, out, PEARL])];
const embassy = {
  // not an office for the wall shader (style 5): with this number it would face the walls round the windows with bricks
  name: 'patr-ioakeim-irodotou embassy', at: AT, seed: 20115, levels: 6, gf: 5.3, fh: 3.1, back: 0, first: 9, style: 0, paint: PEARL,
  ring: [[-35.8, -9.1, 2], [-26.4, -12.4, 2], [-28, -18.9, 2], [-21.5, -20.4, 0], [-20.4, -16.2, 0], [-9.2, -19.4, 1], [-5.4, -6.1, 1], [-33.5, 1.7, 0]],
  frames: { S: { wall: 6 }, E: { wall: 5 }, hall: { wall: 5, from: [8.4, -1.6], to: [13.8, -1.6] } },
  storeys: { 6: [[9.4, 'blind'], [12.2, 'blind'], [16.4, 'blind', { tint: MIST }], [18.8, 'blind'], [29.16, 'blind']], 5: [[13.83, 'blind']] },
  plain: [['S', 0, 6.4, -0.8, 5.3, 0, 0x6a5f57], ['S', 6.4, 10.3, -0.8, 5.3, 0, 0x57504b], ['S', 10.3, 16.9, -0.8, 5.3, 0, 0xc9cbb9], ['S', 16.9, 22.6, -0.8, 5.3, 0, TAUPE], ['S', 22.6, null, -0.8, 5.3, 0, 0xf1f0ee], ['E', 0, 4, -0.8, 5.3, 0, 0xf1f0ee], ['E', 4, null, -0.8, 5.3, 0, 0xc9c4ba]],
  panes: [
    ...range(5).flatMap((k) => { const y = e1(k); return [['S', 0.5, 8.6, y + 0.05, y + 2.5, 0.03, FRENCH, 0, 4, k + 1], ['S', 19, 27, y + 0.05, y + 2.5, 0.03, FRENCH, 0, 4, k + 1], ['S', 10.1, 11.9, y + 0.9, y + 2.4, 0.04, k % 2 ? SHUTTER : SHOP, 0, 1, k + 1], ['S', 16.7, 18.5, y + 0.9, y + 2.4, 0.04, k % 3 ? SHOP : SHUTTER, 0, 1, k + 1], ['E', 4.8, 12.6, y + 0.05, y + 2.5, 0.03, FRENCH, 0, 3, k + 1]]; }),
    ['S', 0.4, 2.4, 0, 2.5, 0.05, BIG, CLOTHES], ['S', 2.9, 6, 0, 2.6, 0.05, BIG, SMALL], ['S', 6.8, 9.9, 0.1, 2.6, 0.05, BIG, SMALL, 2], ['S', 10.8, 16.4, 0.1, 2.4, 0.05, BIG, SMALL, 3], ['S', 17.9, 21.9, 0, 3.2, 0.05, SHUTTER], ['S', 23.2, 28.3, 0.1, 2.9, 0.05, BIG, CLOTHES, 2], ['S', 23.2, 28.3, 3.4, 4.8, 0.05, BIG, CLOTHES, 2], ['E', 1.1, 3.5, 0.4, 2.5, 0.05, BIG, CLOTHES], ['S', 10.7, 13.9, 3.5, 4.5, 0.05, BIG, OFFICE],
    ['E', 9.4, 11, 0, 2.6, 0.05, DOOR],
  ],
  boxes: [
    ['S', 0, 29.2, 5, 5.3, 0, 0.9, PEARL], ...range(5).flatMap((k) => [...glazed('S', 0.1, 9, e1(k), 1.6), ...glazed('S', 18.9, 27.3, e1(k), 1.6), ...glazed('E', 4.4, 13.2, e1(k), 1.5)]), ...range(5).flatMap((k) => [['S', 9.7, 18.9, e1(k) + 2.72, e1(k) + 3, 0, 0.12, PEARL], ['S', 10.1, 11.9, e1(k) + 0.5, e1(k) + 0.72, 0, 0.03, 0x8f8f8d], ['S', 16.7, 18.5, e1(k) + 0.5, e1(k) + 0.72, 0, 0.03, 0x8f8f8d]]),
    ['S', 9.05, 9.7, 5.3, 21.3, 0, 0.3, PEARL], ['S', 27.4, 29.16, 5.3, 21.6, 0, 0.12, 0xf4f3ef], ['E', 0, 4.4, 5.05, 21.6, 0, 0.12, 0xf4f3ef], ['E', 0.95, 1.03, 5.1, 21.6, 0.12, 0.15, 0x54565a], ...[8.4, 11.5, 14.6, 17.7].map((y) => ['E', 0, 4.4, y, y + 0.03, 0.12, 0.145, 0xc9c7c0]),
    // slats over the last balconies
    ['S', 18.9, 29.2, 20.9, 21.2, 1.5, 1.7, PEARL], ['E', 4.4, 13.6, 20.9, 21.2, 1.4, 1.6, PEARL], ...range(14).map((k) => ['S', 19 + k * 0.62, 19.12 + k * 0.62, 21, 21.2, 0, 1.6, PEARL]), ...range(14).map((k) => ['E', 4.5 + k * 0.66, 4.62 + k * 0.66, 21, 21.2, 0, 1.5, PEARL]),
    ['S', 10.4, 16.8, 2.5, 3.4, 0, 0.3, 0xf1f1ee], ['S', 10.4, 10.75, -0.6, 2.5, 0, 0.16, 0xe4e4e1], ['S', 16.45, 16.8, -0.6, 2.5, 0, 0.16, 0xe4e4e1], ...range(5).map((k) => ['S', 14.2, 16.5, 3.55 + k * 0.19, 3.65 + k * 0.19, 0, 0.05, 0x77786f]),
    ['S', 16.95, 22.5, 3.25, 4.95, 0, 0.5, TAUPE], ['S', 16.95, 17.85, -0.6, 3.25, 0, 0.12, TAUPE], ['S', 21.95, 22.5, -0.6, 3.25, 0, 0.35, 0x78716d], ['S', 17.05, 17.75, 1.1, 1.9, 0.12, 0.16, 0xc9b48c], ['S', 17.05, 17.75, 2, 2.3, 0.12, 0.16, 0x232c60],
    ['S', 6.45, 10.2, 2.6, 3.5, 0, 0.2, 0xa99a8c], ['S', 6.4, 6.75, -0.6, 3.6, 0, 0.16, 0x7d6c62], ['S', 9.95, 10.3, -0.6, 3.6, 0, 0.16, 0x7d6c62], ['S', 2.5, 2.8, -0.6, 2.7, 0, 0.12, 0x7d6c62], ['S', 1.95, 6.35, 2.45, 4.7, 1.55, 1.6, 0x1f5a42], ['S', 1.95, 2, 3.6, 4.7, 0, 1.55, 0x1f5a42], ['S', 6.3, 6.35, 3.6, 4.7, 0, 1.55, 0x1f5a42],
    ['E', 1.1, 3.5, 3.3, 4.8, 0, 0.03, 0x8a8b88], ...range(10).map((k) => ['E', 1.1, 3.5, 3.34 + k * 0.145, 3.42 + k * 0.145, 0.03, 0.08, 0xe9e8e4]), ...range(5).map((k) => ['E', 4, 8.4, 0.4 + k * 0.95, 0.43 + k * 0.95, 0, 0.025, 0x99958c]), ['E', 9.2, 11.2, 2.6, 2.75, 0, 0.5, 0xe4e1da],
  ],
  cloths: [['S', 0.1, 1.9, 4.6, 1.5, 1.9, 0x8f8580], ['S', 19.2, 27.2, e1(4) + 2.7, 1.5, 0.5, 0xd9b9a0], ['S', 0.4, 8.8, e1(1) + 2.7, 1.5, 0.6, 0xe0d5c6]],
  boards: [['S', 10.45, 16.75, 2.53, 3.37, 0.32, 'cosmote', 0.55], ['S', 17, 22.45, 3.28, 4.92, 0.52, 'embassy', 0.15], ['S', 24, 26.4, 2.92, 3.38, 0.03, 'badoo'], ['E', 1.3, 3.3, 2.58, 3.22, 0.03, 'badoo'], ['S', 2, 6.3, 2.5, 4.68, 1.62, 'body', 0.05], ['S', 6.75, 9.95, 2.63, 3.47, 0.22, 'jewels', 0.25], ['S', 10.85, 14.3, 0.2, 2.3, 0.07, 'strips', 0.25]],
  pictures: {
    cosmote: [640, 86, (g, w, h) => { ground(g, w, h, '#f1f1ee'), swirl(g, 46, h / 2, 34), swirl(g, w - 48, h / 2, 36); const f = g.createLinearGradient(110, 0, 470, 0); f.addColorStop(0, '#2f9a55'), f.addColorStop(0.6, '#3f9f4a'), f.addColorStop(1, '#1f5fae'); says(g, 'COSMOTE', 290, h * 0.52, 350, 'plain', 64, f); (g.fillStyle = '#5fae3c'), g.beginPath(), g.moveTo(w - 160, h), g.quadraticCurveTo(w - 105, h * 0.7, w - 96, 0), g.lineTo(w - 90, 0), g.lineTo(w - 90, h), g.fill(); }],
    embassy: [540, 162, (g, w, h) => {
      ground(g, w, h, '#68625f'), says(g, 'EMBASSY', w * 0.5, h * 0.3, w * 0.56, 'plain', 58, '#c9c5c2'), says(g, 'EMBASSY', w * 0.5 + 2, h * 0.3 + 2, w * 0.56, 'plain', 57, '#2a2830');
      says(g, 'nova', w * 0.11, h * 0.74, 90, 'plain', 32, '#2c2f6b'), says(g, 'cinema', w * 0.28, h * 0.74, 110, 'plain', 32, '#f0b01e'), says(g, 'ODEON', w * 0.8, h * 0.68, 150, 'plain', 44, '#2f357f');
      const x = w * 0.55, y = h * 0.68; g.strokeStyle = '#d9c23a', g.lineWidth = 4; for (const d of [-6, 2, 10]) g.beginPath(), g.ellipse(x, y + d, 34, 10, 0, 0.2, 3.3), g.stroke(); (g.fillStyle = '#e6e4e8'), g.beginPath(); for (let k = 0; k < 10; k++) { const a = (k * Math.PI) / 5 - Math.PI / 2, r = k % 2 ? 11 : 28; g.lineTo(x + Math.cos(a) * r, y - 5 + Math.sin(a) * r); } g.fill(), (g.fillStyle = '#4a4f86'), g.beginPath(); for (let k = 0; k < 10; k++) { const a = (k * Math.PI) / 5 - Math.PI / 2, r = k % 2 ? 7 : 18; g.lineTo(x + Math.cos(a) * r, y - 5 + Math.sin(a) * r); } g.fill();
    }],
    badoo: plate(250, 66, '#f1f0ee', [['Badoo', 0.5, 'brush', 56, '#1d1d1f']]),
    body: [430, 218, (g, w, h) => { ground(g, w, h, '#1f5a42'); for (let x = 0; x < w; x += 54) (g.fillStyle = 'rgba(0,0,0,.07)'), g.fillRect(x, 0, 22, h); says(g, 'THE BODY SHOP', w / 2, h * 0.66, w * 0.72, 'soft', 40, '#eef1ea'), (g.fillStyle = '#17452f'), g.fillRect(0, h * 0.88, w, 3); }],
    jewels: plate(320, 84, '#a99a8c', [['Li - LA - LO', 0.5, 'tech', 38, '#3a3431'], ['JEWELS', 0.84, 'plain', 13, '#3a3431']]),
    strips: [300, 182, (g, w, h) => { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#59686c'), f.addColorStop(1, '#2b3438'), (g.fillStyle = f), g.fillRect(0, 0, w, h); for (const y of [0.25, 0.5, 0.75]) for (let x = 6; x < w; x += 25) (g.fillStyle = '#2f62c0'), g.fillRect(x, h * y, 20, 13), (g.fillStyle = '#c9d8f0'), g.fillRect(x + 3, h * y + 4, 11, 3); (g.fillStyle = '#e4e4e1'), g.fillRect(w * 0.49, 0, 7, h); }],
  },
  glows: [['S', 13.6, 1.4, 3.2, 1.9, 2.1, 2.1], ['S', 25.8, 1.3, 3.2, 2.3, 2.1, 1.7], ['E', 2.3, 1.3, 2.6, 2.3, 2.1, 1.7], ['S', 4.5, 1.7, 3, 2.1, 2, 1.6]],
};

const CHALK = 0xe2dfd6, BURGUNDY = 0x2f1820, f1 = (k) => 3.7 + k * 3;
const lace = (f, a, z, y) => [[f, a, z, y - 0.28, y + 0.05, 0, 1.1, CHALK], [f, a, z, y + 0.82, y + 0.95, 0.96, 1.1, CHALK], [f, a, a + 0.12, y + 0.05, y + 0.82, 0.05, 1.08, CHALK], [f, z - 0.12, z, y + 0.05, y + 0.82, 0.05, 1.08, CHALK]];
const fixers = {
  name: 'patr-ioakeim-irodotou fixers', at: AT, seed: 18256, levels: 5, gf: 3.7, fh: 3, back: 0, first: 9, style: 5, paint: CHALK,
  ring: [[-16.1, 10.7, 0], [-13.3, 20.1, 2], [-14.6, 20.4, 2], [-13.1, 25.5, 2], [-17.2, 26.7, 2], [-16.5, 28.9, 2], [-18.4, 29.5, 2], [-17.5, 32.5, 0], [-19.1, 39.1, 2], [-23.8, 38.1, 2], [-30.5, 15.1, 1]],
  frames: { N: { wall: 10 } },
  storeys: { 10: [[10.4, 'blind'], [15.06, 'blind', { tint: 0xd8ccb4 }]] },
  plain: [['N', 0, 3.4, -0.8, 3.7, 0, BURGUNDY], ['N', 3.4, 6.6, -0.8, 3.7, 0, 0x1b1c1f], ['N', 6.6, null, -0.8, 3.7, 0, 0x5b5049]],
  panes: [...range(4).flatMap((k) => { const y = f1(k); return [['N', 0.7, 2.8, y + 0.05, y + 2.5, 0.03, FRENCH, 0, 1, k + 1], ['N', 3.9, 5.2, y + 0.9, y + 2.3, 0.04, k === 2 ? SHUTTER : SHOP, 0, 1, k + 1], ['N', 6.2, 8.2, y + 0.05, y + 2.5, 0.03, FRENCH, 0, 1, k + 1], ['N', 8.9, 10, y + 0.9, y + 2.3, 0.04, SHOP, 0, 1, k + 1], ['N', 11, 14.7, y + 0.9, y + 2.3, 0.04, BIG, OFFICE, 2, k + 1]]; }), ['N', 0.4, 3, 0, 2.6, 0.05, BIG, CLOTHES], ['N', 7, 10.6, 0.1, 2.7, 0.05, BIG, SMALL], ['N', 11, 14.7, 0.1, 2.7, 0.05, BIG, CAFE]],
  boxes: [...range(3).flatMap((k) => [...lace('N', 0.5, 3, f1(k)), ...lace('N', 5.9, 8.6, f1(k))]), ...lace('N', 0.3, 8.7, f1(3)), ...lace('N', 0.1, 10.3, 15.7), ['N', 10.3, 10.6, 3.7, 16, 0, 0.2, 0xcfc6b2]],
  cloths: [['N', 6.8, 11.2, 3.5, 1.5, 0.7, 0x5e2b28]],
  rails: [...range(3).flatMap((k) => [['N', 0.55, 2.95, f1(k) + 0.05, 0.8, 1.03, 'ornate', 0xf4f2eb], ['N', 5.95, 8.55, f1(k) + 0.05, 0.8, 1.03, 'ornate', 0xf4f2eb]]), ['N', 0.35, 8.65, f1(3) + 0.05, 0.8, 1.03, 'ornate', 0xf4f2eb], ['N', 0.15, 10.25, 15.75, 0.8, 1.03, 'ornate', 0xf4f2eb]],
  boards: [['N', 0.3, 3.1, 2.7, 3.35, 0.05, 'lianos', 0.4], ['N', 3.5, 6.5, 2.7, 3.45, 0.05, 'fixers', 0.4], ['N', 3.6, 6.4, 0.15, 2.65, 0.05, 'glass', 0.25]],
  pictures: {
    lianos: plate(260, 62, '#2f1820', [['S. LIANOS', 0.52, 'didot', 30, '#d9cfc4']]), fixers: [330, 82, (g, w, h) => { ground(g, w, h, '#1b1c1f'), says(g, 'THE', w * 0.2, h * 0.52, 80, 'tech', 50, '#f0f0ee'), says(g, 'FIXERS', w * 0.64, h * 0.52, 200, 'tech', 50, '#2f8fd0'); }],
    glass: [220, 196, (g, w, h) => { ground(g, w, h, '#26313a'); says(g, 'SERVICE', w * 0.26, h * 0.14, 90, 'tech', 20, '#e6eef2'); for (const [x, y] of [[0.3, 0.38], [0.72, 0.38], [0.3, 0.74], [0.72, 0.74]]) (g.fillStyle = '#4fa3d0'), g.beginPath(), g.arc(w * x, h * y, 24, 0, 7), g.fill(), (g.fillStyle = '#e6eef2'), g.fillRect(w * x - 7, h * y - 12, 14, 24); (g.fillStyle = '#0f1214'), g.fillRect(w * 0.5, 0, 4, h); }],
  },
  glows: [['N', 1.8, 1.3, 2.4, 2.3, 1.7, 1.6], ['N', 5, 1.3, 2.6, 1.7, 2, 2.2], ['N', 12.8, 1.4, 2.8, 2.6, 1.9, 1.1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '20_25': { 13916: optima }, '20_26': { 20115: embassy, 18260: oxford, 14360: collective, 18256: fixers } };
