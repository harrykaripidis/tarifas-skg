// Λεωφόρος Αλεξάνδρας with Λουκάρεως, measured on panoramas of 2022 and 2023 (Mapillary 5287249034698699, 189862513402758, 773239300461709, 203932248640783, 2884218648537846, 477076567335332, 1422657994916813,
// 496193062239684, 1345293396110201, 202536652637222) that tools/fronts-flat.py straightened. See src/world/portrait.js for what the numbers are. The panoramas make this corner about a sixth smaller than the map does: the houses fill the map's outlines.
import { BAKERY, BIG, CAFE, DOOR, OFFICE, PHARMACY, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [1488, -1421];
/** Layers of the wall shader: a bay with the door to a balcony, and the picture of an air conditioner for the front of a box. */
const BALCONY = 3, COOLER = 6;
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const storeys = (n, y0, fh, f) => Array.from({ length: n }, (_, k) => f(y0 + k * fh, k)).flat();
/** The game's own balconies throw dice for their railings, so these are built here: [front, from, to, how far out]. */
const sides = (wall, list) => Object.fromEntries(list.flatMap(([f, a, z, out]) => [[`${f}${a}l`, { wall, from: [a + 0.02, 0], to: [a + 0.02, out - 0.04] }], [`${f}${a}r`, { wall, from: [z - 0.02, out - 0.04], to: [z - 0.02, 0] }]]));
const slabs = (list, y, col, thick = 0.16) => list.map(([f, a, z, out]) => [f, a, z, y - thick, y + 0.14, 0, out, col]);
const railings = (list, y, col, from = 0.14, high = 0.95) => list.flatMap(([f, a, z, out]) => [[f, a, z, y + from, high, out - 0.04, 'bars', col], [`${f}${a}l`, 0, null, y + from, high, 0, 'bars', col], [`${f}${a}r`, 0, null, y + from, high, 0, 'bars', col]]);
const cooler = (f, u, y) => [f, u, u + 0.85, y, y + 0.6, 0.02, 0.36, 0xdedcd4, COOLER];
/** A window in its frame; how far the roller shutter is down, and how many panes. */
const sash = (frame, blind, shut, n = 2) => (g, w, h) => {
  ground(g, w, h, frame); const a = w * 0.08, b = h * 0.05, W = w - 2 * a, H = h - 2 * b, f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#5d6a74'), f.addColorStop(0.5, '#2b3239'), f.addColorStop(1, '#46525c');
  (g.fillStyle = f), g.fillRect(a, b, W, H), (g.fillStyle = '#e4e2dc'); for (let k = 0; k <= n; k++) g.fillRect(a + (W * k) / n - 2.5, b, 5, H); g.fillRect(a, b + H - 4, W, 4);
  (g.fillStyle = blind), g.fillRect(a, b, W, H * shut), (g.fillStyle = 'rgba(20,14,10,.28)'); for (let y = b + 3; y < b + H * shut; y += 5) g.fillRect(a, y, W, 1.6);
};
const wheat = (g, x, y, r) => {
  (g.fillStyle = '#1d6b45'), g.beginPath(), g.arc(x, y, r, 0, 7), g.fill(), (g.strokeStyle = '#12492f'), (g.lineWidth = r * 0.07), g.beginPath(), g.arc(x, y, r * 0.88, 0, 7), g.stroke(), (g.fillStyle = '#e6b93c');
  for (const [dx, t] of [[-0.42, -0.35], [0, 0], [0.42, 0.35]]) for (let k = 0; k < 5; k++) for (const s of [-1, 1]) g.beginPath(), g.ellipse(x + r * (dx + s * 0.09 + t * (0.5 - k * 0.12)), y + r * (0.35 - k * 0.2 - (dx ? 0 : 0.12)), r * 0.07, r * 0.13, t + s * 0.4, 0, 7), g.fill();
};

/* Number 119: the pharmacy in wood on the corner, the optician beside it, and the taverna with the striped awning up the hill */
const WHITE = 0xefece5, ROSE = 0xd9bfac, WOOD = 0x9c6236, COAL = 0x3b3d41, IRON = 0x2b2d31, GREEN = 0x74dc2c;
const wood = (g, x, w, h) => { (g.fillStyle = '#a4683a'), g.fillRect(x, 0, w, h); for (let k = 0; k < w; k += 22) (g.fillStyle = k % 44 ? '#985d33' : '#ae7344'), g.fillRect(x + k, 0, 20, h), (g.fillStyle = '#6d3a16'), g.fillRect(x + k + 20, 0, 2, h); };
/** The band of wood over the sign, with slits of glass that stand irregularly. */
const slits = (seed) => (g, w, h) => { wood(g, 0, w, h); const r = dice(seed); for (let x = 14; x < w; x += 16 + 22 * r()) (g.fillStyle = ['#8fa9a6', '#4a4e50', '#33373a', '#a9bdb9'][Math.floor(4 * r())]), g.fillRect(x, h * 0.16 * r(), 6 + 5 * r(), h); (g.fillStyle = '#35373a'), g.fillRect(0, 0, w, 5); };
const fascia = (words) => (g, w, h) => { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#4c4e52'), f.addColorStop(1, '#37393d'), (g.fillStyle = f), g.fillRect(0, 0, w, h); for (const [t, x, wide, face, size, col = '#f4f4f1'] of words) says(g, t, w * x + 2, h * 0.52 + 3, w * wide, face, h * size, '#1d1e20'), says(g, t, w * x, h * 0.52, w * wide, face, h * size, col); };
const bottle = (g, x, y, s) => { (g.fillStyle = '#e9e2cf'), g.fillRect(x - s * 0.3, y - s * 0.5, s * 0.6, s), (g.strokeStyle = '#a99f86'), (g.lineWidth = 2), g.strokeRect(x - s * 0.3, y - s * 0.5, s * 0.6, s), (g.fillStyle = '#d6d2c6'), g.fillRect(x - s * 0.08, y - s * 0.85, s * 0.16, s * 0.35), g.beginPath(), g.ellipse(x - s * 0.02, y - s * 0.95, s * 0.16, s * 0.1, 0.4, 0, 7), g.fill(), (g.fillStyle = '#e7d33c'), g.beginPath(), g.arc(x - s * 0.75, y + s * 0.3, s * 0.2, 0, 7), g.fill(), g.beginPath(), g.arc(x - s * 0.62, y - s * 0.05, s * 0.17, 0, 7), g.fill(); };
const cosmetics = (g, w, h) => {
  ground(g, w, h, '#e4e6e4'), (g.strokeStyle = '#2f3234'), (g.lineWidth = 6), g.strokeRect(0, 0, w, h), says(g, 'CAUDALIE', w * 0.36, h * 0.15, w * 0.44, 'thin', h * 0.13, '#44484a');
  (g.fillStyle = '#8d9294'); for (const [y, l] of [[0.27, 0.46], [0.32, 0.42], [0.37, 0.3]]) g.fillRect(w * (0.36 - l / 2), h * y, w * l, 3);
  ['#d9ad92', '#c89474', '#a66a4b', '#5a2e22', '#cf9d80', '#b87a5c', '#8a4c36', '#43211b'].forEach((c, k) => ((g.fillStyle = c), g.fillRect(w * (0.22 + 0.075 * (k % 4)), h * (0.56 + 0.13 * (k >> 2)), w * 0.045, h * 0.075))), bottle(g, w * 0.8, h * 0.58, h * 0.42);
};
const poster = (back, back2, blobs) => (g, w, h) => { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, back), f.addColorStop(1, back2), (g.fillStyle = f), g.fillRect(0, 0, w, h); const r = dice(back.length + blobs.length * 7 + w); for (let k = 0; k < 22; k++) (g.fillStyle = blobs[k % blobs.length]), g.beginPath(), g.arc(w * (0.15 + 0.7 * r()), h * (0.35 + 0.55 * r()), 3 + 8 * r(), 0, 7), g.fill(); (g.fillStyle = 'rgba(255,255,255,.75)'), g.fillRect(w * 0.2, h * 0.12, w * 0.6, 6), g.fillRect(w * 0.28, h * 0.18, w * 0.44, 4), (g.strokeStyle = '#2b2c2e'), (g.lineWidth = 5), g.strokeRect(0, 0, w, h); };
/** The shutters of steel mesh before the window, and what shows through. */
const mesh = (g, w, h) => { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#5b615f'), f.addColorStop(1, '#37393a'), (g.fillStyle = f), g.fillRect(0, 0, w, h), (g.fillStyle = '#cf6a34'), g.fillRect(w * 0.3, h * 0.62, w * 0.42, h * 0.34), (g.fillStyle = '#e9d9c4'), g.fillRect(w * 0.36, h * 0.7, w * 0.16, h * 0.1), (g.fillStyle = '#b9c4bd'), g.fillRect(w * 0.08, h * 0.12, w * 0.8, h * 0.2), (g.strokeStyle = 'rgba(205,205,200,.45)'), (g.lineWidth = 1); for (let x = -h; x < w; x += 9) g.beginPath(), g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h), g.stroke(); };
/** The screen of hollow blocks over the front door. */
const blocks = (g, w, h) => { ground(g, w, h, '#4a4034'); const a = h / 3; for (let j = 0; j < 3; j++) for (let x = j % 2 ? -a * 0.5 : 0; x < w; x += a * 1.12) (g.fillStyle = '#d6c8a8'), g.fillRect(x, j * a + 1, a * 0.9, a - 2), (g.fillStyle = '#2a231b'), g.fillRect(x + a * 0.24, j * a + a * 0.24, a * 0.42, a * 0.5); };
const louvres = (g, w, h) => {
  ground(g, w, h, '#dcdbd4'), (g.fillStyle = '#8f8f88'); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2.4);
  const x = w * 0.5, y = h * 0.5, r = h * 0.46; (g.fillStyle = '#5d625f'), g.beginPath(), g.arc(x, y, r, 0, 7), g.fill(), (g.fillStyle = '#f3f2ec'), g.beginPath(), g.arc(x, y, r * 0.86, 0, 7), g.fill(), (g.fillStyle = '#35523f'), g.beginPath(), g.ellipse(x, y - r * 0.15, r * 0.34, r * 0.42, 0, 0, 7), g.fill(), g.fillRect(x - r * 0.45, y + r * 0.42, r * 0.9, r * 0.12);
};
const mullions = (g, w, h) => { ground(g, w, h, '#ecece8'), (g.fillStyle = '#d6d6d1'); for (let x = w * 0.03; x < w; x += w * 0.16) g.fillRect(x, h * 0.72, w * 0.13, 2), g.fillRect(x, h * 0.95, w * 0.13, 2), g.fillRect(x, h * 0.72, 2, h * 0.23); (g.fillStyle = '#1e2224'), g.fillRect(w * 0.04, h * 0.12, w * 0.55, h * 0.5), g.fillRect(w * 0.7, h * 0.1, w * 0.13, h * 0.86), g.fillRect(w * 0.87, h * 0.14, w * 0.1, h * 0.5), (g.fillStyle = '#efefeb'); for (let k = 1; k < 5; k++) g.fillRect(w * (0.04 + 0.11 * k) - 3, h * 0.12, 6, h * 0.5); g.fillRect(w * 0.04, h * 0.43, w * 0.55, 6), g.fillRect(w * 0.7, h * 0.4, w * 0.13, 6), g.fillRect(w * 0.755, h * 0.1, 5, h * 0.86); };
const cross = (f, u, y, o) => [[f, u, u + 0.95, y + 0.31, y + 0.63, o, o + 0.18, GREEN], [f, u + 0.31, u + 0.63, y, y + 0.94, o, o + 0.18, GREEN]];
const aS = [['S', 0.05, 13.75, 1.5], ['S', 18.8, 23.55, 1.1]], aE = [['E', 8.35, 28.3, 1.6]];
const maragkos = {
  name: 'alexandras-loukareos maragkos', at: AT, seed: 4846, levels: 6, gf: 5.2, fh: 3.1, back: 0, first: 9, paint: ROSE,
  ring: [[-10.4, -49.8, 2], [-9.3, -54.9, 2], [5.8, -51.5, 1], [-1.2, -20.6, 1], [-24.4, -25.8, 0], [-18.6, -51.7, 1]],
  frames: { E: { wall: 2 }, S: { wall: 3 }, ...sides(3, aS), ...sides(2, aE) },
  storeys: { 2: [[8.3, 'blind', { tint: WHITE }], [28.35, 'blind'], [31.68, 'blind', { tint: WHITE }]], 3: [[13.8, 'blind'], [18.75, 'blind', { tint: WHITE }], [23.6, 'blind'], [23.78, 'blind', { tint: WHITE }]] },
  plain: [['S', 0, null, -0.8, 5.2, 0, 0x4a4a4b], ['E', 0, 12.1, -0.8, 5.2, 0, WOOD], ['E', 12.1, 17.1, -0.8, 5.2, 0, 0xd8ceb8], ['E', 17.1, 28.3, -0.8, 5.2, 0, 0xe9e9e5], ['E', 28.3, null, -0.8, 5.2, 0, 0xcfc6b2]],
  panes: [
    ...storeys(5, 5.2, 3.1, (y, k) => [['S', 0.3, 13.6, y, y + 3.1, 0.03, BALCONY + (k % 2), 0, 4, k + 1], ['S', 19.6, 22.9, y, y + 3.1, 0.03, BALCONY, 0, 1, k + 1], ['E', 8.6, 28.1, y, y + 3.1, 0.03, BALCONY + ((k + 1) % 2), 0, 6, k + 1]]),
    ...[[0.35, 2.85], [3.35, 6.3], [6.8, 10], [10.5, 13.6]].map(([a, z]) => ['S', a, z, 0.1, 2.7, 0.05, BIG, OFFICE]), ['S', 0.2, 13.8, 3.6, 4.7, 0.05, BIG, OFFICE, 4], ['S', 15, 17.2, 0, 2.55, 0.06, BIG, PHARMACY],
    ['E', 13.2, 16.2, 0, 2.7, 0.05, DOOR], ['E', 12.4, 17, 4.05, 5, 0.05, BIG, OFFICE], ['E', 28.8, 31.2, 0.1, 2.6, 0.05, SHOP, SMALL],
  ],
  boxes: [
    ...storeys(5, 5.2, 3.1, (y, k) => [...slabs(aS, y, 0xe9e5dc, 0.22), ...slabs(aE, y, 0xe9e5dc, 0.22), ...(k % 2 ? [cooler('S', 1.2, y + 2.25), cooler('E', 17.5, y + 2.2), cooler('E', 19, y + 2.2)] : [cooler('S', 8.7, y + 2.2)])]),
    // the partitions between two flats, and the white edges of the wall
    ...storeys(5, 5.2, 3.1, (y) => [['S', 6.75, 6.8, y + 0.14, y + 1.9, 0, 1.4, 0xaeb0ae], ['E', 17, 17.05, y + 0.14, y + 1.9, 0, 1.5, 0xaeb0ae]]), ['S', 13.7, 13.95, 5.2, 20.7, 0, 0.3, WHITE], ['E', 8.15, 8.4, 5.2, 20.7, 0, 0.3, WHITE],
    // the last storey stands back behind a terrace
    ['S', 0.4, 21.8, 20.7, 23.6, -9, -2, ROSE], ['E', 2, 28, 20.7, 23.6, -9, -2, ROSE], ['S', 0.2, 22, 23.6, 23.8, -9, -1.8, 0xe9e5dc], ['E', 1.8, 28.2, 23.6, 23.8, -9, -1.8, 0xe9e5dc],
    ['S', 0, 14.05, 4.72, 5.05, 0, 0.35, 0x2f3032], ['S', -0.1, 14.05, 2.72, 3.52, 0, 0.75, 0x77787a], ...[[0, 0.35], [2.85, 3.35], [6.3, 6.8], [10, 10.5], [13.6, 14.05]].map(([a, z]) => ['S', a, z, -0.8, 2.72, 0, 0.14, 0xb9b7af]),
    ['S', 14.05, 24.4, 2.6, 3.42, 0, 0.62, COAL], ['E', -0.62, 12.1, 2.6, 3.42, 0, 0.62, COAL], ['S', 14.05, 24, 3.42, 4.6, 0, 0.22, WOOD], ['E', -0.22, 12.1, 3.42, 4.6, 0, 0.22, WOOD], ['S', 14.05, 24.1, 4.6, 4.75, 0, 0.32, COAL], ['E', -0.32, 12.1, 4.6, 4.75, 0, 0.32, COAL],
    ...[[14.05, 14.45], [14.5, 14.95], [17.25, 17.7], [17.75, 18.2], [22.35, 22.8], [22.85, 23.3], [23.35, 23.86]].map(([a, z]) => ['S', a, z, -0.8, 2.6, 0, 0.14, WOOD]), ...[[0, 0.45], [0.5, 0.95], [1, 1.45], [1.5, 2.05], [5.15, 5.65], [7.15, 7.6], [7.65, 8.1], [8.15, 8.8], [10.85, 11.3], [11.35, 12.05]].map(([a, z]) => ['E', a, z, -0.8, 2.6, 0, 0.14, WOOD]),
    ...cross('S', 22.7, 3.6, 0.26), ...cross('E', 0.1, 3.6, 0.26),
    ['E', 12.12, 12.4, -0.8, 4, 0, 0.2, 0xd8ceb8], ['E', 16.95, 17.2, -0.8, 4, 0, 0.2, 0xd8ceb8], ['E', 12.12, 17.2, 3.85, 4.05, 0, 0.9, 0xe2dccd], ['E', 17.3, 28.2, 3.85, 5, 0, 0.35, 0xd4d3cc], ['E', 28.5, 31.5, 2.75, 3.5, 0, 0.15, 0xe9e4d6],
  ],
  // the awning is of black and white stripes
  cloths: [...Array.from({ length: 27 }, (_, k) => ['E', 17.6 + k * 0.38, 17.6 + (k + 1) * 0.38, 3.85, 2.1, 1.25, k % 2 ? 0x34373a : 0xf1f0ea, 0.36]), ['S', 0.4, 7, 14.3, 1.5, 0.6, 0xd9cdb8], ['E', 8.6, 18, 17.2, 1.6, 0.8, 0xc98a4a], ['E', 9, 17, 23.6, 1.9, 0.3, 0xcbbfa8, -2], ['S', 1, 8, 23.6, 1.9, 0.3, 0xd6cdbb, -2], ['S', 14, 21, 23.6, 1.9, 0.3, 0xc9b99c, -2]], sun: true,
  rails: [...storeys(5, 5.2, 3.1, (y) => [...railings(aS, y, IRON), ...railings(aE, y, IRON)]), ['S', 0, 23.7, 20.8, 1, 0.05, 'bars', IRON], ['E', 0.1, 31.5, 20.8, 1, 0.05, 'bars', IRON]],
  hedges: [['S', 0.8, 4, 3.4, 0.7], ['S', 6.4, 9, 3.4, 0.6], ['S', 14.6, 22.6, 3.6, 0.7]],
  boards: [
    ...storeys(5, 5.2, 3.1, (y, k) => [['S', 16.6, 18.1, y + 0.2, y + 2.7, 0.04, k % 3 ? 'tall' : 'tallShut'], ['E', 3.1, 4.75, y + 0.95, y + 2.5, 0.04, k === 2 ? 'glass' : 'brown'], ['E', 5.25, 6.9, y + 0.95, y + 2.5, 0.04, 'brown']]),
    ...[2.5, 6, 11, 16, 20].map((u) => ['S', u - 0.8, u + 0.8, 20.8, 23.2, -1.96, 'tall']), ...[5, 10, 15, 20, 25].map((u) => ['E', u - 0.8, u + 0.8, 20.8, 23.2, -1.96, 'tall']),
    ['S', -0.1, 14.05, 2.72, 3.52, 0.77, 'optician', 0.3], ['S', 14.07, 24.4, 2.61, 3.41, 0.64, 'greek', 0.4], ['E', -0.62, 12.08, 2.61, 3.41, 0.64, 'latin', 0.4], ['S', 14.07, 22.6, 3.43, 4.6, 0.24, 'slitsS'], ['E', 1.2, 12.08, 3.43, 4.6, 0.24, 'slitsE'],
    ['S', 18.2, 22.35, 0.1, 2.55, 0.06, 'mesh', 0.2], ['E', 2.05, 5.15, 0.05, 2.5, 0.06, 'cosmetics', 0.35], ['E', 5.65, 7.15, 0.05, 2.5, 0.06, 'red', 0.35], ['E', 8.8, 10.85, 0.05, 2.5, 0.06, 'pink', 0.35],
    ['E', 12.4, 16.95, 2.85, 3.85, 0.06, 'blocks'], ['E', 17.3, 28.2, 3.86, 4.99, 0.37, 'louvres', 0.1], ['E', 17.6, 28, -0.1, 3.4, 0.05, 'mullions', 0.12], ['E', 28.5, 31.5, 2.76, 3.49, 0.17, 'typing', 0.2]],
  pictures: { tall: [76, 126, sash('#efece5', '#7a4a34', 0.12)], tallShut: [76, 126, sash('#efece5', '#6d4636', 0.9)], brown: [90, 84, sash('#d9d5cc', '#594438', 0.86)], glass: [90, 84, sash('#d9d5cc', '#594438', 0.1)],
    optician: [690, 39, fascia([['Οπτικα', 0.23, 0.12, 'round', 0.78], ['Σισμανης', 0.44, 0.16, 'round', 0.78]])], greek: [600, 48, fascia([['φαρμακειο', 0.21, 0.36, 'round', 0.86], ['ΜΑΡΑΓΚΟΣ', 0.66, 0.2, 'plain', 0.34], ['119', 0.915, 0.08, 'plain', 0.46]])], latin: [700, 44, fascia([['119', 0.045, 0.06, 'plain', 0.46], ['MARAGKOS', 0.29, 0.2, 'plain', 0.34], ['pharmacy', 0.76, 0.42, 'round', 0.86]])],
    slitsS: [420, 58, slits(31)], slitsE: [520, 56, slits(77)], mesh: [240, 142, mesh], cosmetics: [220, 174, cosmetics], red: [90, 150, poster('#c4242c', '#8e1620', ['#f3e3dc', '#e8a03c', '#ffffff'])], pink: [120, 144, poster('#d9b6b8', '#a987a0', ['#f4efe9', '#6fae9b', '#fff6f0'])],
    blocks: [330, 72, blocks], louvres: [600, 62, louvres], mullions: [500, 168, mullions], typing: plate(200, 49, '#efe9d6', [['ΔΑΚΤΥΛΟΓΡΑΦΗΣΕΙΣ', 0.52, 'plain', 21, '#8e2a24']]) },
  glows: [['S', 16, 1.6, 3.2, 1.4, 2.8, 1.8], ['S', 7, 1.6, 3.4, 2.4, 2.4, 2.1], ['E', 5, 1.6, 3.2, 1.8, 2.3, 1.5], ['E', 23, 1.8, 3.6, 2.6, 2, 1.2]],
};

/* Two fronts of one house: Γρηγόρης, and Βενέτης on the corner */
const ASH = 0xcbc2b8, SOOT = 0x2a2728, SLAB = 0xd8d3ca, LIGHT = 0xb9b7b0;
const gregoris = (g, w, h) => {
  ground(g, w, h, '#74776b'), (g.fillStyle = '#e9e9e4'); for (const y of [0.26, 0.68]) g.fillRect(0, h * y, w, 5);
  g.save(), g.translate(w / 2, h * 0.5), g.rotate(-0.05), (g.lineJoin = 'round'); says(g, 'Γρηγόρης', 0, 0, w * 0.6, 'brush', h * 0.8, '#5cb84a'), (g.strokeStyle = '#f4f4ef'), (g.lineWidth = 13), g.strokeText('Γρηγόρης', 0, 0, w * 0.6), says(g, 'Γρηγόρης', 0, 0, w * 0.6, 'brush', h * 0.8, '#4fae3f'), (g.strokeStyle = '#4fae3f'), (g.lineWidth = 2.5), g.strokeText('Γρηγόρης', 0, 0, w * 0.6), g.restore();
};
const flag = (g, w, h) => { ground(g, w, h, '#5aa94a'); g.save(), g.translate(w / 2, h * 0.38), g.rotate(-Math.PI / 2), says(g, 'Γρηγόρης', 0, 0, h * 0.6, 'brush', w * 0.62, '#f4f6ef'), g.restore(); };
const venetis = (small) => (g, w, h) => { ground(g, w, h, '#b57650'), (g.fillStyle = 'rgba(80,40,22,.22)'); for (let y = 0, j = 0; y < h; y += 8, j++) { g.fillRect(0, y, w, 1.5); for (let x = j % 2 ? 0 : 13; x < w; x += 26) g.fillRect(x, y, 1.5, 8); } const r = h * (small ? 0.32 : 0.4), x = small ? w * 0.24 : w * 0.37; wheat(g, x, h * 0.5, r), says(g, 'ΒΕΝΕΤΗ', x + r * 1.25 + w * 0.18, h * 0.42, w * (small ? 0.46 : 0.3), 'slab', h * 0.27, '#1d3a2c'), says(g, 'Food Hall', x + r * 1.25 + w * 0.18, h * 0.7, w * 0.3, 'slab', h * 0.15, '#1d3a2c'); };
const cafe = (g, w, h) => { ground(g, w, h, '#232021'), (g.fillStyle = '#d9d6cf'), g.fillRect(0, 4, w, 3), g.fillRect(0, h - 7, w, 3), (g.fillStyle = '#cf6a3c'), g.beginPath(), g.arc(w * 0.32, h * 0.5, h * 0.19, 0, 7), g.fill(), says(g, 'Café VENETI', w * 0.62, h * 0.52, w * 0.48, 'slab', h * 0.34, '#efece4'); };
const gloom = (g, w, h) => { ground(g, w, h, '#121113'); const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#2b2a2c'), f.addColorStop(1, '#151416'), (g.fillStyle = f), g.fillRect(5, 5, w - 10, h - 10), (g.fillStyle = '#3a2c22'), g.fillRect(5, h * 0.62, w - 10, 4), (g.fillStyle = 'rgba(214,190,150,.35)'); for (const x of [0.25, 0.55, 0.8]) g.beginPath(), g.arc(w * x, h * 0.3, 4, 0, 7), g.fill(); };
const vents = (g, w, h) => { ground(g, w, h, '#e6e6e1'), (g.fillStyle = '#6f716c'); for (let y = 7; y < h - 6; y += 9) g.fillRect(6, y, w - 12, 4); };
const wide = sash('#dedbd4', '#c9c6be', 0.18, 3);
const bN = [['N', 2.9, 8.5, 1.15], ['N', 13.4, 18.6, 1.15]], bW = [['W', 3.5, 9.4, 1.1]];
const veneti = {
  name: 'alexandras-loukareos veneti', at: AT, seed: 9822, levels: 7, gf: 5.4, fh: 3.1, back: 0, first: 9, paint: ASH,
  ring: [[13.5, 37, 2], [9.6, 36.3, 0], [-5.2, 32.9, 1], [-2.3, 21.8, 1], [16, 26.2, 0]],
  frames: { W: { wall: 2 }, N: { wall: 3 }, ...sides(3, bN), ...sides(2, bW) },
  storeys: { 2: [[11.47, 'blind']], 3: [[9.55, 'blind', { tint: 0xd6d1c6 }], [18.82, 'blind']] },
  plain: [['N', 0, 9.55, -0.8, 5.4, 0, 0x74776b], ['N', 9.55, null, -0.8, 5.4, 0, SOOT], ['W', 0, 7.4, -0.8, 5.4, 0, SOOT], ['W', 7.4, null, -0.8, 5.4, 0, 0xcfcac0]],
  panes: [['N', 0.4, 2.6, 0, 2.7, 0.05, DOOR], ['N', 3, 9.3, 0.1, 3.1, 0.05, BIG, BAKERY, 2], ['N', 10.1, 18.4, 0.1, 3.4, 0.05, BIG, BAKERY, 3], ['W', 0.35, 3.1, 0.2, 1.6, 0.05, BIG, CAFE], ['W', 8, 10.4, 0, 2.9, 0.05, DOOR],
    ...storeys(6, 5.4, 3.1, (y, k) => [['N', 3.2, 8.3, y, y + 3.1, 0.03, BALCONY, 0, 2, k + 1], ...(k ? [['N', 14.3, 17.8, y, y + 3.1, 0.03, BALCONY + (k % 2), 0, 1, k + 1], ['W', 4.6, 7.8, y, y + 3.1, 0.03, BALCONY, 0, 1, k + 1]] : [])])],
  boxes: [
    ...storeys(6, 5.4, 3.1, (y, k) => [...slabs(k ? bN : bN.slice(0, 1), y, SLAB), ...(k ? slabs(bW, y, SLAB) : []), cooler('N', k % 2 ? 3 : 4.6, y + 2.25), ['N', 0, 2.8, y - 0.1, y + 0.06, 0, 0.06, 0xe6e2d9], ['N', 8.6, 9.5, y - 0.1, y + 0.06, 0, 0.06, 0xe6e2d9]]),
    cooler('W', 4, 5.35), cooler('W', 5.4, 5.35), cooler('W', 6.9, 5.35), ['N', 9.45, 9.6, 5.4, 24, 0, 0.12, 0xb1a89d],
    // the vents at either side of the name are as large as cupboards
    ['N', 2.9, 4.2, 3.95, 5.1, 0, 0.8, 0xe2e2dd], ['N', 8.1, 9.35, 3.95, 5.1, 0, 0.8, 0xe2e2dd], ['N', 9.6, 10, -0.8, 5, 0, 0.3, SOOT], ['N', 18.4, 18.82, -0.8, 5, 0, 0.3, SOOT],
    // the black canopy goes round the corner
    ['N', 9.6, 19.85, 5, 5.35, 0, 1, SOOT], ['W', -1, 7.5, 5, 5.35, 0, 1, SOOT], ['W', 7.4, 7.95, -0.8, 3.4, 0, 0.06, 0xe0ddd6], ['W', 10.5, 11.4, -0.8, 3.4, 0, 0.06, 0xe0ddd6], ['W', 8.3, 11.4, 5.4, 24, 0, 0.32, ASH],
    // the tables of the bakery stand under a roof of their own
    ...[3, 6.1, 9.2].flatMap((u) => [['N', u, u + 0.09, 0, 2.95, 4.1, 4.19, 0x232425]]), ['N', 2.9, 9.4, 2.9, 3.05, 4.05, 4.25, 0x232425], ['N', 3, 9.3, 0.02, 0.5, 4.1, 4.16, 0x2c2d2e], ['N', 10.6, 13, 0, 0.55, 3.9, 4, 0x4a2c28], ['N', 9.62, 9.68, 0, 3.9, 4.6, 4.66, 0xc9cac6],
  ],
  cloths: [['N', 2.9, 9.4, 3.75, 4.1, 0.75, 0x3a3d3c, 0.05], ['N', 10.2, 18.3, 3.65, 2.6, 0.9, 0x24463c, 0.05]], sun: true,
  rails: [...storeys(6, 5.4, 3.1, (y, k) => [...railings(k ? bN : bN.slice(0, 1), y, LIGHT), ...(k ? railings(bW, y, 0x6d665f) : [])]), ['N', 0, 18.7, 24.1, 0.9, 0.05, 'bars', LIGHT], ['W', 0.1, 11.3, 24.1, 0.9, 0.05, 'bars', LIGHT]],
  hedges: [['N', 14.4, 18, 4.3, 0.75]],
  boards: [
    ...storeys(6, 5.4, 3.1, (y, k) => [['N', 0.8, 2.3, y + 1, y + 2.5, 0.04, k % 2 ? 'half' : 'open'], ...(k ? [['N', 10.9, 12.3, y + 1, y + 2.5, 0.04, k % 3 === 2 ? 'open' : 'shut'], ['W', 1.4, 2.75, y + 1, y + 2.5, 0.04, k % 2 ? 'shut' : 'half']] : [['N', 10.1, 13.7, y + 0.55, y + 2.6, 0.04, 'wide'], ['N', 14.7, 18.5, y + 0.55, y + 2.6, 0.04, 'wide'], ['W', 0.6, 3.4, y + 0.75, y + 2.6, 0.04, 'wide'], ['W', 3.8, 6.6, y + 0.75, y + 2.6, 0.04, 'wide']]), ['W', 9.3, 10.7, y + 1, y + 2.5, 0.36, k % 2 ? 'half' : 'shut']]),
    ['N', 4.2, 8.1, 3.95, 5.1, 0.1, 'gregoris', 0.5], ['N', 2.92, 4.18, 3.97, 5.08, 0.82, 'vents'], ['N', 8.12, 9.33, 3.97, 5.08, 0.82, 'vents'], ['N', 9.7, 10.45, 0.7, 3.8, 4.63, 'flag'], ['N', 10.6, 18, 3.72, 4.95, 0.1, 'venetis', 0.35], ['W', 0.35, 3.1, 2.55, 4.4, 0.1, 'corner', 0.35], ['W', 0.35, 3.1, 1.65, 2.45, 0.12, 'cafe', 0.35], ['W', 4.4, 7.1, 1.3, 4.4, 0.05, 'gloom', 0.15]],
  pictures: { gregoris: [390, 115, gregoris], vents: [90, 80, vents], flag: [56, 230, flag], venetis: [600, 100, venetis(false)], corner: [270, 180, venetis(true)], cafe: [270, 78, cafe], gloom: [140, 160, gloom], open: [84, 90, sash('#dfdbd3', '#6d3f33', 0.12)], half: [84, 90, sash('#dfdbd3', '#7a4738', 0.5)], shut: [84, 90, sash('#dfdbd3', '#7a4738', 0.95)], wide: [200, 112, wide] },
  glows: [['N', 6, 1.6, 3.4, 2.6, 2.1, 1.3], ['N', 14, 1.6, 3.6, 2.6, 1.9, 1.1], ['W', 2, 1.3, 2.4, 2.4, 1.8, 1.1]],
};

/* The pharmacy across Λουκάρεως: concrete, with dark blue behind the balconies */
const BLUE = 0x474c66, CONCRETE = 0xa3a19d, PARAPET = 0xb3aea6, LIME = 0x62b52c, NIGHT = 0x2a2c2e;
const outlined = (g, w, h) => {
  const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#4b5152'), f.addColorStop(1, '#5e6462'), (g.fillStyle = f), g.fillRect(0, 0, w, h), (g.fillStyle = '#2e3132'); for (let k = 0; k <= 4; k++) g.fillRect((w * k) / 4 - 3, 0, 6, h);
  [...'ΦΑΡΜΑΚΕΙΟ'].forEach((c, k) => { says(g, c, w * (0.055 + 0.111 * k) + 3, h * 0.24 + 3, 60, 'plain', h * 0.38, '#16350f', 900), says(g, c, w * (0.055 + 0.111 * k), h * 0.24, 60, 'plain', h * 0.38, '#57bd2c', 900); });
  (g.strokeStyle = '#d9dcd8'), (g.lineWidth = 3); [...'ΣΑΜΑΡΑ'].forEach((c, k) => { says(g, c, w * (0.09 + 0.165 * k), h * 0.72, 90, 'plain', h * 0.5, 'rgba(60,66,66,.4)', 900), g.strokeText(c, w * (0.09 + 0.165 * k), h * 0.72, 90); });
};
const hairdye = (g, w, h) => {
  ground(g, w, h, '#c9c6c0'), (g.fillStyle = '#5d5f60'), g.fillRect(0, 0, w * 0.47, h), (g.fillStyle = '#77797a'); for (const [x, y, a, b, t] of [[0.1, 0.65, 0.09, 0.26, 0.4], [0.25, 0.3, 0.12, 0.2, -0.6], [0.36, 0.72, 0.07, 0.25, 0.9]]) g.beginPath(), g.ellipse(w * x, h * y, w * a, h * b, t, 0, 7), g.fill();
  (g.fillStyle = '#d9d3cb'), g.fillRect(w * 0.47, 0, w * 0.53, h), says(g, 'BE YOU', w * 0.58, h * 0.13, w * 0.16, 'plain', h * 0.11, '#c23b3b');
  [['#d8402f', 0.85, -0.12], ['#e58a2a', 0.89, 0], ['#d23a8c', 0.82, 0.1], ['#3a9bd0', 0.93, 0.14], ['#5fb648', 0.88, 0.22]].forEach(([c, x, t]) => { g.save(), g.translate(w * x, h * 0.36), g.rotate(t), (g.fillStyle = c), g.fillRect(-w * 0.016, -h * 0.3, w * 0.032, h * 0.6), g.restore(); });
  [['#9bc53a', 0.8, 0.72], ['#e0554a', 0.86, 0.88], ['#3f8fcf', 0.93, 0.72], ['#d862a8', 0.95, 0.9]].forEach(([c, x, y]) => ((g.fillStyle = c), g.beginPath(), g.arc(w * x, h * y, h * 0.09, 0, 7), g.fill()));
};
/** Tags that say nothing. */
const tags = (g, w, h) => { ground(g, w, h, '#0e0f10'); const r = dice(43); (g.strokeStyle = '#d6d8d6'), (g.lineCap = g.lineJoin = 'round'); for (let q = 0; q < 4; q++) { let x = w * (0.04 + 0.25 * q), y = h * 0.5; (g.lineWidth = 4 + 2 * r()), g.beginPath(), g.moveTo(x, y); for (let k = 0; k < 9; k++) g.quadraticCurveTo(x + 16 * r(), h * r(), (x += w * 0.02), (y = h * (0.2 + 0.6 * r()))); g.stroke(); } };
const stones = (g, w, h) => { ground(g, w, h, '#b7b1a5'); const r = dice(17); for (let y = 0; y < h; y += 15) for (let x = -10 * r(); x < w; ) { const l = 18 + 30 * r(); (g.fillStyle = ['#e2ddd2', '#d8d2c5', '#ece8de', '#cfc8ba'][Math.floor(4 * r())]), g.fillRect(x, y, l - 2, 13), (x += l); } };
const cN = [['N', 4.5, 11, 1.3]], cE = [['E', 0.15, 7.1, 1.3], ['E', 11.35, 16.3, 1.3]];
/** Low walls of concrete with an iron rail on them. */
const troughs = (list, y) => list.flatMap(([f, a, z, out]) => [[f, a, z, y - 0.14, y + 0.12, 0, out, PARAPET], [f, a, z, y + 0.12, y + 0.42, out - 0.12, out, PARAPET], [f, a, a + 0.12, y + 0.12, y + 0.42, 0, out - 0.12, PARAPET], [f, z - 0.12, z, y + 0.12, y + 0.42, 0, out - 0.12, PARAPET]]);
const samara = {
  name: 'alexandras-loukareos samara', at: AT, seed: 16413, levels: 7, gf: 5.4, fh: 3.1, back: 1, first: 9, paint: BLUE,
  ring: [[-22.8, 16.5, 1], [-11.9, 18.8, 1], [-14.8, 34.9, 0], [-26.1, 32.7, 0]],
  frames: { N: { wall: 0 }, E: { wall: 1 }, ...sides(0, cN), ...sides(1, cE) },
  storeys: { 0: [[4.5, 'blind', { tint: CONCRETE }], [11.14, 'blind']], 1: [[7.2, 'blind'], [11.3, 'blind', { tint: CONCRETE }], [16.36, 'blind']] },
  plain: [['N', 0, null, -0.8, 5.4, 0, 0x4a4c4d], ['E', 0, 7, -0.8, 5.4, 0, 0x8b867e], ['E', 7, null, -0.8, 5.4, 0, NIGHT]],
  panes: [...storeys(5, 5.4, 3.1, (y, k) => [['N', 4.8, 10.9, y, y + 3.1, 0.03, BALCONY + (k % 2), 0, 2, k + 1], ['E', 0.5, 6.9, y, y + 3.1, 0.03, BALCONY, 0, 2, k + 1], ['E', 11.8, 16, y, y + 3.1, 0.03, BALCONY + ((k + 1) % 2), 0, 1, k + 1]]),
    ['N', 0.8, 3.4, 0, 2.7, 0.05, BIG, PHARMACY], ['N', 8.9, 10.8, 0.1, 3, 0.05, DOOR], ['E', 1.3, 3.6, 0, 2.6, 0.05, DOOR], ['E', 4.2, 5.8, 1.1, 2.6, 0.05, WINDOW]],
  boxes: [
    ...storeys(5, 5.4, 3.1, (y, k) => [...troughs(cN, y), ...troughs(cE, y), ...(k % 2 ? [cooler('N', 5, y + 2.2), cooler('E', 12, y + 2.2)] : [cooler('E', 5.6, y + 2.2)]), ['N', 0, 4.45, y - 0.05, y, 0, 0.015, 0x7d7b77]]),
    ['N', -0.12, 0.75, -0.8, 5.3, 0, 0.12, LIME], ['E', 15.45, 16.42, -0.8, 5.3, 0, 0.12, LIME], ['N', 0.75, 3.7, 2.72, 3.35, 0, 0.1, LIME], ['E', 11.95, 15.45, 1.95, 2.85, 0, 0.1, LIME],
    ['N', 0.2, 8.3, 3.42, 3.52, 0, 1.6, 0x55605d], ['N', 3.72, 3.88, 0, 3.42, 1.4, 1.56, 0x3a3c3d], ['N', 8.1, 8.26, 0, 3.42, 1.4, 1.56, 0x3a3c3d], ['N', 3.8, 8.3, 2.35, 3.05, 0, 0.12, 0x2c2523],
    ['N', 2.72, 2.8, 3.52, 5, 1.4, 1.48, 0x3a3c3d], ['N', 2.3, 3.2, 4.15, 4.45, 1.42, 1.6, GREEN], ['N', 2.6, 2.9, 3.85, 4.75, 1.42, 1.6, GREEN], ['N', 8.4, 11.1, 3.25, 3.5, 0, 0.4, 0x56585a], ['N', 8.4, 8.75, -0.8, 3.25, 0, 0.2, 0x77797a],
    // the wall before the entrance
    ['N', 4.1, 10.8, -0.6, 0.6, 4.2, 4.6, 0xd9d3c6], ['E', 6.9, 7.1, -0.8, 5.2, 0, 0.12, 0x6c6862], ['E', 7.1, 11.8, 4.95, 5.05, 0, 0.6, 0x4b4744], cooler('E', 5.7, 3.4),
  ],
  cloths: [['E', 0.4, 7, 7.95, 1.6, 1.05, 0xb5a78f], ['N', 4.7, 10.8, 23.4, 1.6, 0.5, 0x8c8376, -1.6], ['E', 1, 7, 23.4, 1.6, 0.5, 0x8c8376, -1.6]], sun: true,
  rails: [...storeys(5, 5.4, 3.1, (y) => [...railings(cN, y, IRON, 0.42, 0.62), ...railings(cE, y, IRON, 0.42, 0.62)]), ['N', 0.1, 11, 21, 0.9, 0.05, 'bars', IRON], ['E', 0.1, 16.2, 21, 0.9, 0.05, 'bars', IRON], ['N', 4.1, 10.8, 0.6, 0.8, 4.4, 'bars', IRON]],
  hedges: [['N', 5.2, 10, 3.4, 1.2]],
  boards: [
    ...storeys(5, 5.4, 3.1, (y, k) => [['N', 3, 4.4, y + 0.9, y + 2.5, 0.04, k ? 'dark' : 'light'], ['E', 7.35, 8.65, y + 0.9, y + 2.4, 0.04, k % 2 ? 'dark' : 'rust']]),
    ['N', 0.77, 8.3, 3.55, 5.3, 0.07, 'outlined', 0.45], ['N', 3.9, 8.3, 0, 2.33, 0.06, 'stones'], ['E', 7.15, 11.75, 2.95, 4.9, 0.08, 'hairdye', 0.15], ['E', 7.1, 11.85, 1.95, 2.8, 0.06, 'tags'], ['E', 11.95, 15.42, 2.9, 5.1, 0.08, 'cosmetics', 0.2], ['E', 13, 15.4, 0.25, 1.85, 0.08, 'cosmetics', 0.2]],
  pictures: { dark: [80, 92, sash('#8c8a86', '#4d3c38', 0.9)], light: [80, 92, sash('#dcdad5', '#4d3c38', 0.1)], rust: [80, 92, sash('#aaa7a1', '#5a4640', 0.7)], outlined: [580, 135, outlined], stones: [270, 142, stones], hairdye: [440, 186, hairdye], tags: [420, 76, tags], cosmetics: [330, 210, cosmetics] },
  glows: [['N', 2.2, 1.6, 3.4, 1.3, 2.8, 1.5], ['E', 13.5, 1.3, 2.4, 1.6, 2.2, 1.4]],
};

/* Beside Γρηγόρης: balconies from end to end */
const BONE = 0xcfc9be;
const papou = (g, w, h) => { ground(g, w, h, '#3a302b'), (g.fillStyle = '#f1e9dc'), g.beginPath(), g.ellipse(w / 2, h / 2, w * 0.49, h * 0.48, 0, 0, 7), g.fill(), (g.fillStyle = '#b8242b'), g.beginPath(), g.ellipse(w / 2, h / 2, w * 0.46, h * 0.44, 0, 0, 7), g.fill(), says(g, 'Ἡ πίττα', w / 2, h * 0.28, w * 0.6, 'didot', h * 0.23, '#fff'), says(g, 'τοῦ', w / 2, h * 0.48, w * 0.4, 'didot', h * 0.17, '#fff'), says(g, 'παπποῦ', w / 2, h * 0.7, w * 0.7, 'didot', h * 0.25, '#fff'); };
const dN = [['N', 0.7, 12.9, 1.4]];
const pitta = {
  name: 'alexandras-loukareos pitta', at: AT, seed: 9824, levels: 6, gf: 5.4, fh: 3.25, back: 0, first: 9, paint: BONE,
  ring: [[24.5, 48.6, 2], [11.5, 45.6, 0], [16, 26.2, 1], [29, 29.1, 0]],
  frames: { N: { wall: 2 }, ...sides(2, dN) },
  storeys: { 2: [[13.32, 'blind']] },
  plain: [['N', 0, null, -0.8, 5.4, 0, 0x8a857c]],
  panes: [...storeys(5, 5.4, 3.25, (y, k) => [['N', 0.8, 12.8, y, y + 3.25, 0.03, BALCONY + (k % 2), 0, 4, k + 1]]), ['N', 0.4, 5.6, 0.1, 3, 0.05, BIG, CAFE, 2], ['N', 7.1, 9.4, 0, 3, 0.05, SHOP, BAKERY], ['N', 9.6, 12.7, 0.1, 3, 0.05, BIG, BAKERY]],
  boxes: [...storeys(5, 5.4, 3.25, (y, k) => [...slabs(dN, y, 0xdbd6cc, 0.2), ['N', 0.7, 12.9, y + 0.66, y + 0.88, 1.33, 1.39, 0xe9e7e1], cooler('N', 2.6 + ((k * 3.1) % 8), y + 2.3), cooler('N', 9.5 - ((k * 2.3) % 5), y + 2.3)]),
    ['N', 0, 0.35, 5.4, 21.6, 0, 0.2, 0xdbd6cc], ['N', 0.3, 5.7, 3.15, 4.6, 0, 0.2, 0x3a302b], ['N', 6.9, 12.8, 3.15, 3.95, 0, 0.3, 0x3d4247], ['N', 6.9, 12.8, 3.95, 4.8, 0, 0.18, 0xa87a4a], ['N', 5.8, 6.8, -0.8, 5.2, 0, 0.15, 0xa09a90]],
  cloths: [['N', 0.4, 5.7, 3.2, 3, 0.7, 0x4a4440, 0.2], ['N', 1, 7.5, 20.9, 1.3, 1, 0xcfc8ba]], sun: true,
  rails: [...storeys(5, 5.4, 3.25, (y) => railings(dN, y, LIGHT)), ['N', 0.2, 13.1, 21.7, 1, 0.05, 'bars', LIGHT]],
  boards: [['N', 1.9, 3.9, 3.1, 4.7, 0.23, 'papou', 0.35], ['N', 6.92, 12.78, 3.16, 3.94, 0.32, 'bread', 0.35]],
  pictures: { papou: [200, 160, papou], bread: plate(520, 69, '#3d4247', [['ΨΩΜΙ • ΓΛΥΚΟ • ΚΑΦΕΣ', 0.54, 'plain', 38, '#e8e6e0']]) },
  glows: [['N', 3, 1.6, 3.2, 2.6, 2, 1.2], ['N', 10, 1.6, 3.2, 2.6, 2.1, 1.3]],
};

/* Beside the pharmacy: peach, with white frames, and a balustrade along the first floor */
const PEACH = 0xe3cdb6;
const balusters = (g, w, h) => { ground(g, w, h, '#8f7f6e'), (g.fillStyle = '#ece4d8'); for (let x = 3; x < w; x += 9) g.beginPath(), g.ellipse(x + 3, h * 0.58, 3, h * 0.22, 0, 0, 7), g.fill(), g.fillRect(x + 1.5, h * 0.1, 3, h * 0.8); g.fillRect(0, 0, w, h * 0.17), g.fillRect(0, h * 0.85, w, h * 0.15); for (let x = 0; x < w; x += 110) g.fillRect(x, 0, 11, h); };
const artcafe = (g, w, h) => { ground(g, w, h, '#b23a4c'); for (const x of [0.1, 0.9]) (g.fillStyle = '#e9b8c0'), g.beginPath(), g.ellipse(w * x, h * 0.5, h * 0.36, h * 0.36, 0, 0, 7), g.fill(), (g.fillStyle = '#fff'), g.fillRect(w * x - h * 0.16, h * 0.38, h * 0.3, h * 0.24), (g.strokeStyle = '#fff'), (g.lineWidth = 3), g.beginPath(), g.arc(w * x + h * 0.17, h * 0.48, h * 0.08, 0, 7), g.stroke(); says(g, 'Art Cafe', w / 2, h * 0.52, w * 0.6, 'brush', h * 0.62, '#f3d25a'); };
const rose = (g, w, h) => { ground(g, w, h, '#e6e3dc'), (g.fillStyle = '#8b8780'); for (let q = 1; q < 6; q++) for (let k = 0; k < q * 6; k++) { const t = (k / (q * 6)) * 6.283; g.beginPath(), g.arc(w / 2 + Math.cos(t) * q * w * 0.08, h / 2 + Math.sin(t) * q * h * 0.08, w * 0.026, 0, 7), g.fill(); } };
const eAll = [['N', 0.4, 18.4, 1.2]], eN = [['N', 0.7, 4.2, 1.1], ['N', 6.7, 11.9, 1.1], ['N', 14.1, 18.35, 1.1]];
const art = {
  name: 'alexandras-loukareos art', at: AT, seed: 16402, levels: 6, gf: 5.6, fh: 3.2, back: 0, first: 9, paint: PEACH,
  ring: [[-41.2, 12.7, 1], [-22.8, 16.5, 0], [-25.7, 30.3, 2], [-44.1, 26.5, 0]],
  frames: { N: { wall: 0 }, ...sides(0, eAll), ...sides(0, eN) },
  storeys: { 0: [[18.79, 'blind']] },
  plain: [['N', 0, 4.4, -0.8, 5.6, 0, 0x3a3b3d], ['N', 4.4, 10.6, -0.8, 5.6, 0, 0x8c8578], ['N', 10.6, null, -0.8, 5.6, 0, 0xe2dfd7]],
  panes: [['N', 0.6, 3.9, 0, 2.9, 0.05, SHOP, SMALL], ['N', 5.1, 10.1, 0.1, 2.9, 0.05, BIG, CAFE, 2], ['N', 11.2, 17.9, 0.5, 2.8, 0.05, BIG, CAFE, 3], ['N', 6.2, 10.2, 4.1, 5, 0.05, BIG, OFFICE, 2]],
  boxes: [...storeys(5, 5.6, 3.2, (y, k) => [...slabs(k === 0 || k === 4 ? eAll : eN, y, 0xe6ddd0), cooler('N', k % 2 ? 0.8 : 7, y + 2.3), cooler('N', 14.2, y + 2.3), ...(k % 2 ? [cooler('N', 16.9, y + 2.3)] : [])]),
    ['N', 0, 18.79, 21.45, 21.65, 0, 0.5, 0xeae2d6], ['N', 0.2, 4.2, 3.1, 3.9, 0, 0.3, 0x2b2c30], ['N', 4.9, 10.3, 3.1, 4, 0, 0.35, 0xb23a4c], ['N', 4.6, 4.9, -0.8, 5.4, 0, 0.12, 0xb9b2a4], ['N', 10.3, 10.6, -0.8, 5.4, 0, 0.12, 0xb9b2a4], cooler('N', 17.4, 4.6), ['N', 10.8, 18.4, 2.95, 3.15, 0, 0.25, 0x35373a]],
  cloths: [['N', 4.9, 10.3, 3.1, 1.7, 0.45, 0xe9e6dd, 0.35], ['N', 11.2, 17.6, 3.15, 2.8, 0.45, 0x76787a, 0.25]], sun: true,
  rails: storeys(5, 5.6, 3.2, (y, k) => (k === 0 ? [] : railings(k === 4 ? eAll : eN, y, 0x8b8884))),
  boards: [...storeys(5, 5.6, 3.2, (y, k) => [...[2.4, 9, 16].map((u, n) => ['N', u - 0.75, u + 0.75, y + 0.14, y + 2.4, 0.04, (n + k) % 3 ? 'door' : 'closed']), ...[5.3, 12.9].map((u, n) => ['N', u - 0.75, u + 0.75, y + (k ? 0.95 : 0.14), y + 2.45, 0.04, k === 0 ? 'closed' : (n + k) % 2 ? 'win' : 'half'])]),
    ['N', 0.4, 18.4, 5.76, 6.75, 1.22, 'balusters'], ['N', 0.22, 4.18, 3.12, 3.88, 0.32, 'mobile', 0.35], ['N', 4.92, 10.28, 3.12, 3.98, 0.37, 'artcafe', 0.35], ['N', 14.2, 15.5, 3.9, 5.2, 0.04, 'rose']],
  pictures: { door: [80, 122, sash('#efe9df', '#8a5a44', 0.2)], closed: [80, 122, sash('#efe9df', '#5b4038', 0.95)], win: [80, 84, sash('#efe9df', '#e4dfd4', 0.2)], half: [80, 84, sash('#efe9df', '#d9d3c7', 0.55)], balusters: [660, 36, balusters], mobile: plate(300, 58, '#26272b', [['MOBILE', 0.36, 'tech', 32, '#e8e8ea'], ['ΑΞΕΣΟΥΑΡ ΚΙΝΗΤΩΝ', 0.78, 'plain', 14, '#c9cace']]), artcafe: [430, 69, artcafe], rose: [96, 96, rose] },
  glows: [['N', 2.2, 1.5, 2.8, 2, 2.1, 2.2], ['N', 7.6, 1.6, 3.2, 2.7, 2, 1.2], ['N', 14.5, 1.6, 3.2, 2.5, 1.9, 1.2]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '23_21': { 4846: maragkos, 9822: veneti, 16413: samara, 16402: art }, '24_21': { 9824: pitta } };
