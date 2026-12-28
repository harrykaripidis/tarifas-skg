// Αλεξάνδρας with Μπουκουβάλα. Measured on Mapillary 1081752535777132, 626520402172061, 5968024139892659 and 539423497936506 (July 2022), 2343238995885838 and 1192140581500624 (January 2023),
// 932679197416119 (April 2022) and 3135976496624267 (February 2022), moved by three to nine metres like those of the crossing with Ασκληπιού. See src/world/portrait.js for what the numbers are.
// Two of the houses stand on a storey of stone above their gardens: what is a ground floor here is as high as the terrace and the flats behind it.
import { BIG, CAFE, DOOR, MARKET, OFFICE, SMALL, WINDOW, ground, plate, says } from './draw.js';
import { forced } from '../../../world/portrait.js';

const AT = [1298, -1465];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const five = [0, 1, 2, 3, 4], six = [...five, 5];
/** Balconies made by hand, where the dice of the game would give them glass or iron of another colour: [front, from, to, how deep] at the heights ys. */
const terraces = (list, ys, slab, iron, long = 0) => ({
  frames: Object.fromEntries(list.flatMap(([f, u, v, d, wall], k) => [[`${f}l${k}`, { wall, from: [u, 0], to: [u, d - 0.05] }], [`${f}r${k}`, { wall, from: [v, d - 0.05], to: [v, 0] }]])),
  boxes: list.flatMap(([f, u, v, d]) => ys.flatMap((y, j) => [[f, u, v, y - 0.2, y + 0.14, 0, d, slab], ...(long ? [[0.05, 0.3], [0.62, 0.85]].flatMap(([a, z]) => [0.3, 0.55, 0.8].map((h) => [f, u + (v - u) * (a + 0.04 * (j % 2)), u + (v - u) * (z + 0.04 * (j % 2)), y + 0.14 + h, y + 0.22 + h, d - 0.03, d + 0.02, long])) : [])])),
  rails: list.flatMap(([f, u, v, d], k) => ys.flatMap((y) => [[f, u, v, y + 0.14, 0.92, d - 0.05, 'bars', iron], [`${f}l${k}`, 0, null, y + 0.14, 0.92, 0, 'bars', iron], [`${f}r${k}`, 0, null, y + 0.14, 0.92, 0, 'bars', iron]])),
});
const OPEN = { door: forced(3) }, SHUT = { door: forced(4) };
/** Shop windows and shutters are seen from further off than they are drawn for: all that is no sign is kept smaller. */
const lean = (all) => Object.fromEntries(Object.entries(all).map(([k, [w, h, draw]]) => { const s = h > 120 ? 0.66 : 1; return [k, [Math.round(w * s), Math.round(h * s), (g) => { g.save(), g.scale(s, s), draw(g, w, h), g.restore(); }]]; }));
const scrawl = (g, x, y, w, col, seed) => { const r = dice(seed); g.strokeStyle = col, g.lineWidth = 2.5; for (let q = x; q < x + w; q += 9) g.beginPath(), g.moveTo(q, y + 3 * r()), g.lineTo(q + 6, y + 2 * r()), g.stroke(); };
/** Letters that are none. */
const tags = (g, w, h, seed, inks, thick = 4) => { const r = dice(seed); g.lineCap = 'round', g.lineJoin = 'round'; for (const ink of inks) { g.strokeStyle = ink, g.lineWidth = thick; let x = w * 0.7 * r(); const y = h * (0.3 + 0.4 * r()), k = h * 0.22; g.beginPath(), g.moveTo(x, y); for (let q = 0; q < 8 && x < w * 0.95; q++) { const n = x + k * (0.5 + 0.5 * r()); g.quadraticCurveTo(x + k * (r() - 0.2), y + 2 * k * (r() - 0.5), n, y + k * (r() - 0.5)), (x = n); } g.stroke(); } };
const shutter = (col, dark, seed = 0, inks = []) => (g, w, h) => { ground(g, w, h, col), (g.fillStyle = dark); for (let y = 4; y < h; y += 8) g.fillRect(0, y, w, 2.5); tags(g, w, h, seed, inks); };
function masonry(g, w, h, seed, base = '#a89d8b', inks = []) {
  ground(g, w, h, '#6f675b'); const r = dice(seed);
  for (let y = 0, k = 0; y < h; y += 15, k++) for (let x = -20 * (k % 2); x < w; ) { const a = 16 + 24 * r(); (g.fillStyle = [base, '#b8ad9a', '#978c7b', '#a39a8c'][Math.floor(4 * r())]), g.fillRect(x + 1, y + 1, a - 2, 13), (x += a); }
  tags(g, w, h, seed + 1, inks, 5);
}
const emblem = (g, x, y, r) => { (g.fillStyle = '#1d2f63'), g.beginPath(), g.arc(x, y, r, 0, 7), g.fill(), (g.strokeStyle = '#e8ebf0'), (g.lineWidth = r * 0.13), g.beginPath(), g.arc(x, y, r * 0.9, 0, 7), g.stroke(), (g.lineWidth = r * 0.15), g.beginPath(), g.moveTo(x - r * 0.4, y - r * 0.75), g.lineTo(x - r * 0.02, y + r * 0.02), g.lineTo(x + r * 0.02, y + r * 0.02), g.lineTo(x + r * 0.4, y - r * 0.75), g.moveTo(x - r * 0.78, y - r * 0.3), g.lineTo(x - r * 0.34, y + r * 0.72), g.lineTo(x, y + r * 0.1), g.lineTo(x + r * 0.34, y + r * 0.72), g.lineTo(x + r * 0.78, y - r * 0.3), g.stroke(); };

const PINK = 0xefcdbd, CHALK = 0xd3d2ce, STEEL = 0xbfc4c8;
const whites = terraces([['S', -0.2, 8.5, 1.35, 7], ['S', 8.7, 17.1, 1.35, 7], ['S', 17.3, 26.1, 1.35, 7], ['E', 1.3, 12.9, 1.2, 6], ['E', 13.1, 23.9, 1.2, 6], ['E', 24.1, 35.2, 1.2, 6]], five.map((k) => 4.3 + 3.2 * k), 0xe2ddd5, 0xcfccc6, 0xf0eeea);
// Not the style of flats, though it is that: the number of this house puts a scaffold before those
const pink = {
  name: 'alexandras-mpoukouvala pink', at: AT, seed: 29942, style: 2, levels: 6, gf: 4.3, fh: 3.2, back: 0, first: 9, sun: true, paint: CHALK, slab: [0.22, 0xe2ddd5],
  ring: [[-26.1, -29.5, 0], [-24.8, -43.5, 2], [-22.5, -43.1, 2], [-18.1, -62.2, 2], [-3.6, -58.6, 2], [-3.3, -59.7, 0], [9.6, -56.7, 1], [0.5, -22.5, 1]],
  frames: { ...whites.frames, E: { wall: 6 }, S: { wall: 7 } },
  storeys: { 6: [[1.2, 'blind'], [13, 'flats', { tint: PINK, ...SHUT }], [24, 'flats', { tint: PINK, ...OPEN }], [35.39, 'flats', { tint: PINK, ...SHUT }]], 7: [[8.6, 'flats', { tint: PINK, ...OPEN }], [17.2, 'flats', { tint: PINK, ...SHUT }], [26.2, 'flats', { tint: PINK, ...OPEN }], [27.5, 'blind']] },
  plain: [['S', 0, 6.7, -0.8, 4.3, 0, 0x3b3835], ['S', 6.7, null, -0.8, 4.3, 0, STEEL], ['E', 0, null, -0.8, 4.3, 0, 0xc6bdb2]],
  panes: [...[2, 7.6, 13.2, 18.8].map((u) => ['S', u, u + 5, 20.35, 22.6, -2.16, WINDOW, 0, 2, 6]), ['S', 0.6, 5.5, 2.5, 3.7, 0.04, BIG, CAFE, 2], ['S', 0.6, 5.5, 0.1, 2.4, 0.04, BIG, CAFE, 2], ['E', 4, 7, 0.4, 3.2, 0.04, BIG, OFFICE], ['E', 8.6, 11.6, 0.4, 3.2, 0.04, BIG, SMALL], ['E', 13.2, 15, 0, 2.9, 0.04, DOOR], ['E', 17, 20, 0.4, 3.2, 0.04, BIG, OFFICE], ['E', 23, 26, 0.4, 3.2, 0.04, BIG, SMALL]],
  boxes: [...whites.boxes,
    ['S', 1, 24.6, 20.3, 22.7, -9, -2.2, 0xd3b1a4], ['S', 0.6, 25, 22.7, 22.85, -9, -1.4, 0xe2ddd5],
    ['S', 13.1, 17.8, -0.6, 3.95, 0, 0.14, 0xe9eaea], ['S', 0, 27.5, 3.98, 4.3, 0, 0.25, 0xdad8d3], ['S', 0, 6, 1.95, 2.2, 0, 0.12, 0xcfc9bd], ['S', 7, 11.4, 3.1, 3.3, 0, 1.4, 0xd9d6cf], ['S', 12.4, 13, 0, 1.2, 0, 0.1, 0xe2e4e4], ['S', 19.75, 20.05, 0, 1.3, 0, 0.1, 0xe2e4e4],
    ['S', 20.1, 23.4, 3.05, 3.75, 0, 0.22, 0xd4d8da], ['S', 0, 27.5, 20.1, 20.3, 0, 0.7, 0xdedad2], ...[2, 7.6, 13.2, 18.8, 24.4].map((u) => ['S', u, u + 0.08, 20.3, 22.7, 0.5, 0.58, 0xe8e6e0]), ['S', 2, 24.5, 22.68, 22.78, 0.1, 0.6, 0xe8e6e0],
    ...[10.4, 11.4].map((u) => ['S', u, u + 0.8, 7.9, 8.5, 1, 1.35, 0xe3e2de]),
  ],
  cloths: [['S', -0.4, 5.9, 2.45, 3.4, 0.7, 0xb59a86], ['S', 14.8, 26.1, 16.9, 1.8, 1.3, 0xe2c9a0], ['S', 14.6, 20.6, 13.7, 1.8, 1.3, 0xe0c8a4], ['S', 0.4, 5.4, 7.3, 1.7, 0.9, 0xe3d2bd], ['S', 5.8, 10.6, 7.3, 1.6, 0.4, 0xdac8b6], ['S', 10.8, 16, 7.3, 1.6, 0.4, 0xdac8b6], ['S', 1, 6.2, 16.9, 1.7, 0.9, 0xdec7a6], ['S', 1.5, 11.4, 22.6, 2, 0.3, 0x46566e], ['E', 3, 9, 13.7, 1.6, 0.8, 0x5b6872]],
  rails: [...whites.rails, ['S', 0, 26.6, 20.3, 1, 0.62, 'bars', 0xe8e6e0]],
  hedges: [['S', -0.6, 5.6, 3.8, 1], ['E', 0.6, 9, 1.3, 1.6]],
  boards: [['S', 5.5, 6.75, -0.6, 3.98, 0.06, 'pier'], ['S', 23.5, 26.1, -0.6, 2.9, 0.06, 'pier2'], ['S', 7.6, 10, 0, 3, 0.05, 'entry', 0.1], ['S', 10.3, 12.4, 0, 2.9, 0.05, 'roll'], ['S', 13.6, 16, 0, 2.7, 0.16, 'roll'], ['S', 17.9, 19.7, 0, 2.7, 0.05, 'roll'], ['S', 20.2, 23.3, 0, 2.9, 0.05, 'roll'],
    ['S', 16, 17.3, 2.55, 3.85, 0.16, 'vw', 0.4], ['S', 20.12, 23.38, 3.07, 3.73, 0.24, 'garage', 0.4], ['S', 7.2, 10.8, 4.45, 5.45, 1.6, 'veins', 0.1], ['S', 8.2, 11, 8.9, 9.9, 0.06, 'eyes', 0.1], ['S', 0.1, 2.6, 2.3, 4.2, 0.12, 'gold', 0.3]],
  pictures: lean({ pier: [125, 458, (g, w, h) => masonry(g, w, h, 5)], pier2: [260, 350, (g, w, h) => masonry(g, w, h, 9)], entry: [220, 280, (g, w, h) => { ground(g, w, h, '#8f887c'), (g.fillStyle = '#6b3a24'), g.fillRect(0, h * 0.2, w * 0.36, h * 0.8), (g.fillStyle = '#7a3420'), g.fillRect(w * 0.42, h * 0.08, w * 0.54, h * 0.92), (g.fillStyle = '#1d1a18'), g.fillRect(w * 0.47, h * 0.13, w * 0.2, h * 0.78), g.fillRect(w * 0.71, h * 0.13, w * 0.2, h * 0.78), (g.strokeStyle = '#a06a45'), (g.lineWidth = 3), g.beginPath(), g.arc(w * 0.57, h * 0.7, w * 0.08, 0, 7), g.arc(w * 0.81, h * 0.7, w * 0.08, 0, 7), g.stroke(); }],
    roll: [240, 260, shutter('#bcc4ca', '#9da6ad')], vw: [130, 130, (g, w, h) => (ground(g, w, h, '#e9eaea'), emblem(g, w / 2, h / 2, w * 0.45))], garage: [330, 67, (g, w, h) => (ground(g, w, h, '#d4d8da'), (g.fillStyle = '#5a5e63'), [0.12, 0.2, 0.27, 0.34, 0.41, 0.48, 0.55, 0.62, 0.72, 0.79].forEach((x, k) => g.fillRect(w * x, h * (k % 3 ? 0.42 : 0.3), 12, h * (k % 3 ? 0.28 : 0.4))))],
    veins: [360, 100, (g, w, h) => (ground(g, w, h, '#1f2326'), says(g, 'ΑΓΓΕΙΟΛΟΓΙΚΟ ΙΑΤΡΕΙΟ', w / 2, h * 0.32, w * 0.92, 'plain', 30, '#f1efea'), scrawl(g, w * 0.2, h * 0.64, w * 0.6, '#c9c8c4', 3))], eyes: [260, 92, (g, w, h) => (ground(g, w, h, '#9b3550'), says(g, 'ΟΦΘΑΛΜΙΑΤΡΕΙΟ', w * 0.56, h * 0.25, w * 0.72, 'plain', 22, '#f7eef0'), (g.fillStyle = '#d9cfd2'), g.beginPath(), g.ellipse(w * 0.3, h * 0.72, 34, 15, 0, 0, 7), g.ellipse(w * 0.68, h * 0.72, 34, 15, 0, 0, 7), g.fill(), (g.fillStyle = '#4a6a8c'), g.beginPath(), g.arc(w * 0.3, h * 0.72, 11, 0, 7), g.fill(), g.beginPath(), g.arc(w * 0.68, h * 0.72, 11, 0, 7), g.fill())],
    gold: [250, 190, (g, w, h) => { ground(g, w, h, '#86ad62'), says(g, 'GOLD TRADE', w * 0.56, h * 0.13, w * 0.8, 'slab', 32, '#e8862a'), scrawl(g, w * 0.3, h * 0.27, w * 0.6, '#365a2c', 5), (g.strokeStyle = '#c22f35'), (g.lineWidth = 9), g.beginPath(), g.moveTo(w * 0.05, h * 0.55), g.lineTo(w * 0.2, h * 0.4), g.lineTo(w * 0.28, h * 0.5), g.lineTo(w * 0.46, h * 0.28), g.stroke(), (g.fillStyle = '#d8b04a'), g.beginPath(), g.ellipse(w * 0.72, h * 0.62, 36, 22, 0, 0, 7), g.fill(), (g.fillStyle = '#7d2a30'), g.fillRect(0, h * 0.78, w, h * 0.22); }] }),
  glows: [['S', 3, 1.6, 3.6, 2.6, 1.9, 1.1], ['E', 5.5, 1.2, 2.4, 1.8, 1.9, 1.8]],
};

const DEEP = 0xcfcac0;
const market = {
  name: 'alexandras-mpoukouvala market', at: AT, seed: 29943, levels: 7, gf: 4.7, fh: 3.25, back: 0, first: 1, sun: true, paint: DEEP, slab: [0.55, 0xd9d2c6],
  ring: [[-26.1, -29.5, 1], [-44, -33.4, 0], [-43.9, -57.2, 2], [-41.5, -57.1, 2], [-41.3, -68.8, 2], [-28.5, -67.6, 2], [-24.8, -43.5, 0]],
  frames: { S: { wall: 0 } },
  storeys: { 0: [[8, 'flats', { tint: 0x8f8a82, deep: 2.2 }], [16.1, 'flats', { tint: 0x8f8a82, deep: 2.2 }], [18.32, 'blind']] },
  plain: [['S', 0, null, -0.8, 4.7, 0, 0x6d6a66]],
  panes: [['S', 4.2, 9.8, 2.35, 3.4, 0.04, BIG, MARKET, 2], ['S', 10.7, 15.6, 2.35, 3.4, 0.04, BIG, MARKET, 2], ['S', 0.4, 3.6, 0.1, 3.2, 0.04, BIG, OFFICE]],
  boxes: [['S', 10.7, 15.7, 3.45, 4.25, 0, 0.3, 0xc03a2c], ['S', 4, 8.7, 3.45, 4.25, 0, 0.3, 0xc03a2c], ['S', 3.8, 15.9, 2.05, 2.35, 0, 0.35, 0xb08a60], ['S', 15.9, 16.6, -0.8, 4.7, 0, 0.2, 0xbdb9b1], ['S', 3.6, 4, -0.8, 4.7, 0, 0.2, 0xbdb9b1], ['S', 8.9, 10.5, 3.05, 4.65, 0.3, 0.6, 0xe2b32c], ['S', 0, 3.4, 3.3, 4.2, 0, 0.3, 0x1c3f9e], ['S', 0, 16.4, 24.2, 24.45, 0, 1.8, 0xb39a88]],
  // the steel of a pergola over the last terrace
  rails: [['S', 0, 16.2, 24.45, 0.9, 1.7, 'bars', 0xb9b5ad]],
  hedges: [['S', 5, 12, 1.7, 0.9]],
  boards: [['S', 10.72, 15.68, 3.47, 4.23, 0.32, 'super', 0.6], ['S', 4.02, 8.68, 3.47, 4.23, 0.32, 'super', 0.6], ['S', 8.92, 10.48, 3.07, 4.63, 0.62, 'square', 0.7], ['S', 0.02, 3.38, 3.32, 4.18, 0.32, 'auto', 0.5], ['S', 4.1, 8.6, 0, 2.05, 0.06, 'paint1'], ['S', 8.7, 10.4, -0.1, 2.05, 0.08, 'greens', 0.2], ['S', 10.5, 15.8, 0, 2.05, 0.06, 'paint2']],
  pictures: lean({ super: plate(480, 74, '#c03a2c', [['SUPER MARKET', 0.54, 'plain', 50, '#f3efe9']]), square: [160, 160, (g, w, h) => { ground(g, w, h, '#e2b32c'), (g.fillStyle = '#c4432b'), g.fillRect(14, 14, w - 28, h - 28), (g.fillStyle = '#1c6b47'), g.fillRect(28, 28, w - 56, h - 56), says(g, 'B', w * 0.5, h * 0.52, w * 0.5, 'plain', 86, '#dfe8d8'); }], auto: plate(330, 86, '#1c3f9e', [['Auto', 0.52, 'plain', 62, '#f2f3f6']]),
    paint1: [440, 200, (g, w, h) => { shutter('#b3afa8', '#8d8a84')(g, w, h), (g.fillStyle = '#e0cf2e'), g.beginPath(), g.ellipse(w * 0.72, h * 0.55, w * 0.1, h * 0.4, 0, 0, 7), g.fill(), tags(g, w, h, 12, ['#c65a7c', '#7a5aa0', '#d8d5cc'], 9); }], paint2: [520, 200, (g, w, h) => { shutter('#aeaaa4', '#8a8680')(g, w, h); const r = dice(44); for (let k = 0; k < 16; k++) (g.fillStyle = ['#6a4f96', '#c9a83c', '#8a6cb0', '#d8d2c0', '#46366e'][k % 5]), g.fillRect(w * 0.05 + w * 0.5 * r(), h * (0.3 + 0.5 * r()), 40, 30); tags(g, w, h, 7, ['#b33a50', '#2c2440', '#8f3f8c', '#b33a50'], 6); }],
    greens: [170, 210, (g, w, h) => { ground(g, w, h, '#1f8f58'), (g.fillStyle = '#e4e6e0'), g.fillRect(0, 0, w, h * 0.27), (g.fillStyle = '#c4432b'), g.fillRect(w * 0.32, h * 0.04, w * 0.36, h * 0.19), (g.fillStyle = '#1c6b47'), g.fillRect(w * 0.38, h * 0.07, w * 0.24, h * 0.13); scrawl(g, w * 0.2, h * 0.36, w * 0.6, '#eef4ee', 2), scrawl(g, w * 0.2, h * 0.75, w * 0.6, '#eef4ee', 6), (g.strokeStyle = '#eef4ee'), (g.lineWidth = 4), g.beginPath(), g.arc(w / 2, h * 0.55, 14, 0, 7), g.stroke(); }] }),
  glows: [['S', 13, 1.3, 2.6, 2, 2, 1.6]],
};

const EARTH = 0xae9a85, GREY = '#6e6d6b';
const paints = {
  name: 'alexandras-mpoukouvala paints', at: AT, seed: 30435, levels: 7, gf: 3.9, fh: 3.08, back: 1, first: 1, sun: true, paint: EARTH, slab: [0.24, 0xcdc2b4],
  ring: [[26.3, -60.5, 0], [22.6, -40, 2], [19.9, -27.5, 2], [22.8, -26.5, 2], [20.8, -15.7, 1], [8.2, -20.1, 1], [18.3, -62.5, 1]],
  frames: { S: { wall: 4 }, W: { wall: 5 } },
  storeys: { 4: [[0.7, 'blind'], [12, 'flats', { tint: 0xb8a48f }], [13.35, 'blind']], 5: [[14, 'flats'], [24, 'flats'], [28, 'blind'], [36, 'flats'], [42.9, 'blind'], [43.59, 'blind']] },
  plain: [['S', 0, null, -0.8, 3.9, 0, 0xa7aaa8], ['W', 0, null, -0.8, 3.9, 0, 0xa79a87]],
  panes: [...five.flatMap((k) => [['W', 24.5, 27.5, 3.9 + 3.08 * k, 6.95 + 3.08 * k, 0.03, WINDOW, 0, 1, k + 1], ['W', 38, 41, 3.9 + 3.08 * k, 6.95 + 3.08 * k, 0.03, WINDOW, 0, 1, k + 1]]), ['W', 22, 24, 0, 2.7, 0.04, DOOR], ['W', 6, 9, 0.4, 2.9, 0.04, BIG, SMALL], ['W', 13, 16, 0.4, 2.9, 0.04, BIG, SMALL]],
  boxes: [
    ['S', -0.8, 13.5, 3.72, 3.95, 0, 0.95, 0xcfc5b9], ['S', -0.7, 13.2, 2.85, 3.72, 0, 0.5, 0x2d2c2b], ['W', 40.4, 43.4, 2.85, 3.72, 0, 0.45, 0x2d2c2b], ...[[0, 0.25], [4.4, 5], [8.5, 8.9], [12.5, 13.35]].map(([a, z]) => ['S', a, z, -0.8, 2.85, 0, 0.14, 0xb9bcba]),
    ['S', 0, 13.35, 19.3, 19.5, 0, 0.8, 0xcdc2b4], ['S', -0.55, 0.3, 4, 4.7, 0.05, 0.4, 0xd9d7d0], ['S', 12.3, 13.1, 4, 4.7, 0.05, 0.4, 0xd9d7d0],
  ],
  cloths: [['S', 0.9, 11.9, 16, 1.7, 1.2, 0x2f8f6e], ['S', 0.9, 11.9, 19.15, 1.7, 0.7, 0x43a07c], ['S', 0.9, 11.9, 9.8, 1.5, 0.3, 0x5d6a5e], ['W', 1, 9, 10, 1.6, 0.8, 0x3b7a68], ['W', 11, 18, 16, 1.6, 0.6, 0x2f8f6e]],
  rails: [['S', 0, 13.35, 19.5, 1, 0.75, 'bars', 0xc9c2b6]],
  boards: [['S', -0.68, 2.55, 2.87, 3.7, 0.52, 'can', 0.5], ['S', 2.6, 8.9, 2.87, 3.7, 0.52, 'paints', 0.6], ['S', 8.95, 13.18, 2.87, 3.7, 0.52, 'varnish', 0.5], ['W', 40.42, 43.38, 2.87, 3.7, 0.47, 'can', 0.4], ['S', 0.25, 4.4, 0, 2.5, 0.05, 'left'], ['S', 5, 8.5, 0, 2.5, 0.05, 'mid'], ['S', 8.9, 12.5, 0, 2.6, 0.05, 'mid'], ['S', 0.3, 4.35, 2.45, 2.82, 0.16, 'strip'], ['S', 5, 8.5, 2.45, 2.82, 0.16, 'strip'], ['W', 29, 37, 0, 2.9, 0.05, 'left'],
    ['S', 7.3, 9.1, 5.45, 6.25, 0.08, 'clinic', 0.1], ['S', 3.9, 4.8, 5.6, 6.4, 0.08, 'moon', 0.1]],
  pictures: lean({ can: [320, 82, (g, w, h) => { ground(g, w, h, '#2b2f6b'), (g.fillStyle = '#6fbf46'), g.beginPath(), g.moveTo(0, h), g.quadraticCurveTo(w * 0.4, h * 0.7, w, h * 0.86), g.lineTo(w, h), g.fill(), says(g, 'NEOVIL', w * 0.35, h * 0.66, w * 0.6, 'plain', 42, '#7fd050', 800), (g.fillStyle = '#e08b2c'), g.beginPath(), g.arc(w * 0.36, h * 0.18, 8, 0, 7), g.arc(w * 0.42, h * 0.18, 8, 0, 7), g.fill(), (g.fillStyle = '#e6e4df'), g.fillRect(w * 0.76, h * 0.18, 52, 54), (g.fillStyle = '#b0382f'), g.fillRect(w * 0.76, h * 0.4, 52, 20); }],
    paints: [620, 82, (g, w, h) => { ground(g, w, h, '#2f2f2d'), says(g, 'ΧΡΩΜΑΤΑ', w / 2, h * 0.54, w * 0.8, 'plain', 62, '#f1efe8', 800); }], varnish: [420, 82, (g, w, h) => { ground(g, w, h, '#2747a5'), (g.fillStyle = '#c62436'), g.beginPath(), g.moveTo(0, h * 0.75), g.quadraticCurveTo(w * 0.5, h * 0.4, w, h * 0.62), g.lineTo(w, h), g.lineTo(0, h), g.fill(), (g.fillStyle = '#f3f1ec'), g.beginPath(), g.ellipse(w * 0.17, h * 0.42, 52, 25, 0, 0, 7), g.fill(), (g.fillStyle = '#c62436'), g.beginPath(), g.ellipse(w * 0.17, h * 0.42, 47, 21, 0, 0, 7), g.fill(), says(g, 'vitex', w * 0.17, h * 0.42, 80, 'brush', 32, '#fff'), says(g, 'ΧΡΩΜΑΤΑ - ΒΕΡΝΙΚΙΑ', w * 0.63, h * 0.28, w * 0.54, 'plain', 23, '#fff'); }],
    left: [330, 200, shutter(GREY, '#555452', 3, ['#a9a8a4', '#a9a8a4'])], mid: [280, 200, shutter('#737270', '#5a5957')], strip: [360, 34, (g, w, h) => { ground(g, w, h, '#1f1e20'), (g.fillStyle = '#d9b92e'), g.fillRect(w * 0.04, 4, w * 0.2, h - 8), says(g, 'FLEX', w * 0.42, h * 0.5, w * 0.2, 'plain', 22, '#eee'), (g.fillStyle = '#c23a4c'), g.fillRect(w * 0.55, 6, w * 0.08, h - 12), (g.fillStyle = '#d98a35'), g.fillRect(w * 0.7, 4, w * 0.24, h - 8); }],
    clinic: [230, 100, (g, w, h) => (ground(g, w, h, '#2c49a4'), (g.fillStyle = '#e8eaf2'), g.beginPath(), g.arc(w * 0.09, h * 0.2, 12, 0, 7), g.fill(), scrawl(g, w * 0.2, h * 0.2, w * 0.7, '#f4f5fa', 3), says(g, 'ΙΑΤΡΟΣ', w * 0.5, h * 0.52, w * 0.7, 'plain', 25, '#f4f5fa'), (g.fillStyle = '#b8323c'), g.fillRect(0, h * 0.8, w, h * 0.2))], moon: [90, 80, (g, w, h) => (ground(g, w, h, '#ecebe6'), (g.fillStyle = '#2a2a2c'), g.beginPath(), g.arc(w / 2, h * 0.3, 14, 0, 7), g.fill(), (g.fillStyle = '#ecebe6'), g.beginPath(), g.arc(w * 0.56, h * 0.28, 11, 0, 7), g.fill(), scrawl(g, 12, h * 0.65, w - 24, '#4d4d50', 3), scrawl(g, 12, h * 0.82, w - 24, '#4d4d50', 5))] }),
};

const BUTTER = 0xe3d6ab, GARDEN = 0xb5ac98;
const butter = {
  name: 'alexandras-mpoukouvala butter', at: AT, seed: 16856, levels: 7, gf: 3.7, fh: 3.1, back: 0, first: 1, paint: BUTTER, slab: [0.2, 0xd0c6a6], flats: { rail: 'bars', iron: 0x8f918a, cloth: false },
  ring: [[-5.9, 36.4, 1], [-2.7, 21.5, 1], [19, 26, 0], [16, 45.4, 2], [10.4, 44.3, 2], [11.3, 40.1, 0]],
  frames: { N: { wall: 1 }, W: { wall: 0 } },
  storeys: { 0: [[0.8, 'blind'], [6.6, 'flats'], [9.6, 'blind'], [14.4, 'flats'], [15.24, 'blind']], 1: [[0.4, 'blind'], [7.1, 'flats'], [11.3, 'blind'], [20.2, 'flats'], [22.16, 'blind']] },
  plain: [['N', 0, null, -0.8, 3.7, 0, 0xd8cba2], ['W', 0, null, -0.8, 3.7, 0, 0xd8cba2]],
  panes: [...six.flatMap((k) => [['N', 7.8, 10.8, 3.7 + 3.1 * k, 6.75 + 3.1 * k, 0.03, WINDOW, 0, 1, k + 1], ['W', 6.7, 9.5, 3.7 + 3.1 * k, 6.75 + 3.1 * k, 0.03, WINDOW, 0, 1, k + 1]]),
    ['N', 0.6, 3.4, 0.6, 3.65, 0.03, WINDOW, 0], ['N', 3.6, 6.4, 0.6, 3.65, 0.03, WINDOW, 0], ['N', 13, 15.8, 0.6, 3.65, 0.03, WINDOW, 0], ['N', 16.6, 19.4, 0.6, 3.65, 0.03, WINDOW, 0], ['N', 8.6, 10.2, 0, 2.9, 0.04, DOOR], ['W', 3, 5.8, 0.6, 3.65, 0.03, WINDOW, 0], ['W', 10, 12.8, 0.6, 3.65, 0.03, WINDOW, 0]],
  boxes: [
    ...five.map((k) => ['N', 0, 22.16, 6.72 + 3.1 * k, 6.78 + 3.1 * k, 0, 0.05, 0xc9bc94]), ['N', -0.3, 22.4, 22.15, 22.4, 0, 0.8, 0xe6dcba], ['W', -0.4, 15.3, 22.16, 22.39, 0, 0.8, 0xe6dcba], ['N', 8.2, 10.6, 3, 3.2, 0, 1.2, 0xd8cba2],
    // the garden before it, with a low wall and a fence
    ['N', -0.4, 8, -0.8, 0.75, 3.4, 3.62, GARDEN], ['N', 10.6, 23.4, -0.8, 0.85, 3.4, 3.62, GARDEN], ['W', -3.4, 14, -0.8, 0.95, 2.6, 2.8, GARDEN], ['N', -0.4, 8, 0.75, 0.83, 3.35, 3.67, 0xcfc6b0], ['N', 10.6, 23.4, 0.85, 0.93, 3.35, 3.67, 0xcfc6b0],
    ['N', 12, 20, 22.4, 24.7, -3, -2.8, 0x6c6f66],
  ],
  rails: [['N', -0.4, 8, 0.83, 0.95, 3.5, 'bars', 0x42463f], ['N', 10.6, 23.4, 0.93, 0.9, 3.5, 'bars', 0x42463f], ['N', 8, 10.6, -0.3, 1.5, 3.5, 'bars', 0x3a3d38], ['N', 0, 22.16, 22.4, 1, 0.7, 'bars', 0xb9b39a], ['W', 0, 15.2, 22.4, 1, 0.7, 'bars', 0xb9b39a]],
  hedges: [['N', 0.4, 7.4, 2, 2], ['N', 11.2, 22.6, 2.4, 2.9], ['N', 11.6, 22, 1.2, 3.4], ['W', -2, 12, 1.4, 2.8]],
  cloths: [['N', 11.6, 20.4, 24.9, 2.6, 0.5, 0x5c6a58], ['N', 4, 7, 9.7, 0.9, 0.8, 0xa9b0a2]],
  boards: [['N', 10.65, 18.4, -0.35, 0.83, 3.65, 'outline'], ['N', -0.3, 7.9, -0.35, 0.73, 3.65, 'black'], ['N', 7, 7.9, 0.95, 1.6, 3.66, 'plates'], ['N', 10.7, 11.7, 1, 1.65, 3.66, 'plates']],
  pictures: lean({ outline: [560, 86, (g, w, h) => { ground(g, w, h, '#a49c89'), tags(g, w, h, 4, ['#4f9a73', '#4f9a73', '#4f9a73', '#4f9a73', '#5fae85'], 7); }], black: [560, 74, (g, w, h) => { ground(g, w, h, '#a79f8c'), tags(g, w, h, 23, ['#2e2c2b', '#56524c', '#2e2c2b'], 5); }], plates: [110, 72, (g, w, h) => (ground(g, w, h, '#dcdad2'), (g.fillStyle = '#4d4f52'), g.fillRect(w * 0.47, 0, 5, h), scrawl(g, 8, h * 0.3, w * 0.36, '#55565a', 4), scrawl(g, w * 0.58, h * 0.3, w * 0.36, '#55565a', 6), scrawl(g, 8, h * 0.65, w * 0.36, '#55565a', 2), scrawl(g, w * 0.58, h * 0.65, w * 0.36, '#55565a', 7))] }),
  glows: [['N', 9.4, 1.4, 2.4, 2, 1.7, 1]],
};

const SOOT = 0xc2b59c, STONE = 0xa89d8b, BASE = 7.1;
const terrace = {
  name: 'alexandras-mpoukouvala terrace', at: AT, seed: 17875, levels: 6, gf: BASE, fh: 3.08, back: 0, first: 1, sun: true, paint: SOOT, slab: [0.24, 0xa99f8c], flats: { rail: 'bars', iron: 0xb7b2a6, cloth: false },
  ring: [[-34.7, 14.2, 1], [-14.2, 19.2, 2], [-12.9, 20.7, 1], [-12.9, 22.9, 1], [-15.9, 41.6, 0], [-29, 39, 2], [-27.1, 27.4, 2], [-29.3, 26.8, 2], [-29.3, 28.4, 2], [-33.5, 27.5, 2], [-33.8, 29.6, 2], [-38.6, 28.6, 0]],
  frames: { N: { wall: 0 }, C: { wall: 1 }, D: { wall: 2 }, E: { wall: 3 } },
  storeys: { 0: [[3.7, 'flats'], [6.8, 'blind'], [13.7, 'flats'], [16.8, 'blind'], [20.4, 'flats'], [21.1, 'blind']], 1: [[1.98, 'blind']], 2: [[2.2, 'blind']], 3: [[7.5, 'flats'], [10.5, 'blind'], [18, 'flats'], [18.94, 'blind']] },
  plain: [['N', 0, null, -0.8, BASE, 0, SOOT], ['C', 0, null, -0.8, BASE, 0, SOOT], ['D', 0, null, -0.8, BASE, 0, SOOT], ['E', 0, null, -0.8, BASE, 0, SOOT]],
  panes: [...five.flatMap((k) => [['N', 3.8, 6.7, BASE + 3.08 * k, BASE + 3.05 + 3.08 * k, 0.03, WINDOW, 0, 1, k + 1], ['N', 13.8, 16.7, BASE + 3.08 * k, BASE + 3.05 + 3.08 * k, 0.03, WINDOW, 0, 1, k + 1], ['E', 7.6, 10.4, BASE + 3.08 * k, BASE + 3.05 + 3.08 * k, 0.03, WINDOW, 0, 1, k + 1]]),
    ...[0.8, 11.2, 14.8, 17.8].map((u) => ['N', u, u + 2.9, 3.95, 7, 0.03, WINDOW, 0]), ...[2, 6, 10, 14].map((u) => ['E', u, u + 2.9, 3.95, 7, 0.03, WINDOW, 0])],
  boxes: [
    // the terrace: a wall of stone at the pavement, a second one behind the garden, and the way up between them
    ['N', -1.6, 7.6, -0.8, 2.1, 0, 2.6, STONE], ['N', 11.3, 21.1, -0.8, 2.2, 0, 2.6, STONE], ['N', -1.2, 7.5, 2.1, 3.7, 0, 1.1, STONE], ['N', 11.4, 21.1, 2.2, 3.7, 0, 1.1, STONE], ['N', -1.6, 7.6, 2.1, 2.22, 2.35, 2.66, 0xc9c0ae], ['N', 11.3, 21.1, 2.2, 2.32, 2.35, 2.66, 0xc9c0ae],
    ...[0, 1, 2, 3, 4].map((k) => ['N', 7.6, 11.3, -0.8, 0.15 + 0.7 * k, 0, 2.6 - 0.5 * k, k % 2 ? 0xb9b1a2 : 0xc4bcad]), ['N', 7.4, 11.4, 3.7, BASE, 0, 0.1, 0x9b7a64],
    ['E', 0, 18.9, -0.8, 3.7, 0, 0.9, STONE], ['D', -0.2, 3.2, -0.8, 3.7, 0, 0.9, STONE], ['C', -0.4, 2.3, -0.8, 3.7, 0, 0.9, STONE], ['N', -0.9, 21.1, 22.3, 22.55, 0, 1.1, 0xcfc5b2], ['E', -0.1, 19.6, 22.31, 22.54, 0, 1, 0xcfc5b2], ['C', -0.5, 2.4, 22.32, 22.53, 0, 0.9, 0xcfc5b2], ['D', -0.3, 2.6, 22.32, 22.53, 0, 0.9, 0xcfc5b2],
    ['N', 7, 13.4, 22.55, 25, -3.2, -0.6, SOOT],
  ],
  rails: [['N', -1.2, 7.5, 3.7, 0.95, 1, 'bars', 0xe2ddd2], ['N', 11.4, 21.1, 3.7, 0.95, 1, 'bars', 0xe2ddd2], ['N', 7.7, 11.2, 0, 1.7, 2.62, 'bars', 0x2b2c2a], ['N', 0, 21.1, 22.55, 0.95, 1, 'bars', 0xb5b0a4], ['E', 0, 18.9, 3.7, 0.95, 0.8, 'bars', 0xe2ddd2]],
  hedges: [['N', -0.6, 7, 1.9, 3.7], ['N', 11.8, 20.6, 1.9, 3.8]],
  cloths: [['N', 9.6, 13.4, 22.2, 1.6, 0.6, 0xd6d1c2]],
  boards: [['N', -1.58, 7.58, -0.5, 2.08, 2.63, 'wall1'], ['N', 11.32, 21.08, -0.5, 2.18, 2.63, 'wall2'], ['N', 7.75, 11, 3.75, 6.9, 0.13, 'glass', 0.25], ['N', 7.8, 8.6, 0.8, 1.6, 2.66, 'notes'], ['N', 9.2, 10, 0.7, 1.5, 2.66, 'notes'], ['E', 0, 9.4, 0, 2.6, 0.93, 'wall1'], ['E', 9.4, 18.8, 0, 2.6, 0.93, 'wall3']],
  pictures: lean({ wall1: [560, 160, (g, w, h) => masonry(g, w, h, 15, '#a89d8b', ['#2b2a2a', '#3a3836'])], wall3: [560, 160, (g, w, h) => masonry(g, w, h, 45, '#a89d8b', [])], wall2: [600, 165, (g, w, h) => { masonry(g, w, h, 27, '#a89d8b', ['#26241f', '#8c2d7c']), (g.strokeStyle = '#1f7f5e'), (g.lineWidth = 22), (g.lineJoin = 'round'); for (const x of [0.5, 0.64, 0.78]) g.beginPath(), g.ellipse(w * x, h * 0.44, 24, 44, 0.1, 0.6, 6.2), g.stroke(); }],
    glass: [280, 270, (g, w, h) => { ground(g, w, h, '#8a6f5c'), (g.fillStyle = '#20201f'), g.fillRect(w * 0.12, h * 0.06, w * 0.76, h * 0.94), (g.fillStyle = 'rgba(165,120,110,.45)'), g.fillRect(w * 0.16, h * 0.12, w * 0.3, h * 0.6), (g.strokeStyle = '#d5d2ca'), (g.lineWidth = 4), g.strokeRect(w * 0.13, h * 0.07, w * 0.74, h * 0.91), g.strokeRect(w * 0.3, h * 0.25, w * 0.4, h * 0.73), g.beginPath(), g.moveTo(w * 0.13, h * 0.25), g.lineTo(w * 0.87, h * 0.25), g.moveTo(w / 2, h * 0.25), g.lineTo(w / 2, h), g.stroke(); }],
    notes: [70, 70, (g, w, h) => (ground(g, w, h, '#d9cf9a'), (g.fillStyle = '#e6e4dd'), g.fillRect(0, h * 0.4, w, h * 0.6), scrawl(g, 8, 14, w - 16, '#5a574c', 3), scrawl(g, 8, h * 0.6, w - 16, '#5a574c', 6))] }),
  glows: [['N', 9.4, 1.6, 2.4, 2, 1.7, 1]],
};

const SLAB = 0x8b8a88, RUST = 0xa24a34, TEAL = '#12706f';
const curtain = (g, w, h) => {
  const f = g.createLinearGradient(0, 0, w * 0.4, h); f.addColorStop(0, '#4d6a68'), f.addColorStop(0.55, '#5f8390'), f.addColorStop(1, '#86a9b8'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.strokeStyle = 'rgba(190,205,195,.4)'), (g.lineWidth = 4), g.beginPath(); for (let k = 0; k < 4; k++) g.moveTo(w * (0.05 + 0.25 * k), 0), g.lineTo(w * (0.28 + 0.25 * k), h * 0.13), g.lineTo(w * (0.28 + 0.25 * k), 0); g.stroke();
  (g.fillStyle = 'rgba(30,45,50,.45)'); for (let y = 1; y < 6; y++) g.fillRect(0, (h * y) / 6 - 4, w, 6);
  (g.fillStyle = 'rgba(215,230,230,.55)'); for (let x = 1; x < 6; x++) g.fillRect((w * x) / 6 - 1, 0, 2, h); for (let y = 1; y < 6; y++) for (let x = 1; x < 6; x++) g.fillRect((w * x) / 6 - 4, (h * y) / 6 - 4, 8, 8);
};
const slats = (g, w, h) => { ground(g, w, h, '#7c3525'), (g.fillStyle = '#b0523a'); for (let y = 0; y < h; y += 10) g.fillRect(0, y, w, 6); };
const FH = 3.3, GF = 5;
const petcity = {
  name: 'alexandras-mpoukouvala glass', at: AT, seed: 22085, levels: 7, gf: GF, fh: FH, back: 0, first: 9, paint: SLAB,
  ring: [[21.8, 29.9, 1], [26.1, 31.5, 2], [26.9, 29.6, 1], [31.6, 31.3, 1], [41, 33.4, 1], [52.9, 35.6, 0], [49.8, 51.2, 2], [43.5, 50.3, 2], [42.9, 57, 0], [36.5, 56.9, 2], [36.2, 50.8, 2], [15.3, 49, 0], [19, 26, 1]],
  frames: { G: { wall: 4 }, B: { wall: 3 }, C: { wall: 2 }, D: { wall: 0 }, F: { wall: 12 }, Q: { wall: 1 } },
  storeys: { 0: [[4.59, 'blind']], 1: [[2.06, 'blind']], 2: [[5, 'blind']], 3: [[9.63, 'blind']], 4: [[12.1, 'blind']], 12: [[4.8, 'blind']] },
  plain: [['G', 0, null, -0.8, GF, 0, 0x77767a], ['B', 0, null, -0.8, 8, 0.02, 0x3d3a3a], ['C', 0, null, -0.8, 8, 0.02, 0x3d3a3a], ['D', 0, null, -0.8, GF, 0, 0x8d938f], ['Q', 0, null, -0.8, GF, 0, 0x6b6a68], ['F', 0, null, -0.8, GF, 0, 0x77767a]],
  panes: [['G', 1.8, 11, 0.7, 3.2, 0.04, BIG, SMALL, 3], ['B', 0.6, 4.4, 0.1, 3.6, 0.05, BIG, OFFICE, 2], ['B', 6.6, 9.3, 0.1, 3.4, 0.05, BIG, MARKET], ['C', 0.4, 4.5, 0.1, 3.4, 0.05, BIG, MARKET, 2]],
  boxes: [
    // the frame of rust round the glass
    ['B', -0.25, 0.25, 7.6, 25.1, 0, 1.1, RUST], ['B', 0.25, 9.7, 7.6, 8.15, 0, 1.1, RUST], ['C', 0, 5.2, 7.61, 8.14, 0, 1.1, RUST], ['C', 4.75, 5.2, 8.14, 25.1, 0, 1.1, 0x4c5052], ['B', 0.25, 9.7, 24.7, 25.05, 0, 1.1, 0x5d6b69], ['C', 0, 5.2, 24.71, 25.04, 0, 1.1, 0x5d6b69],
    ['G', 1.6, 11.4, 3.3, 4.95, 0, 0.25, 0x12706f], ['G', 0, 12.1, -0.8, 0.55, 0, 1.6, 0x6f6e6e], ['G', 8.6, 13.4, -0.8, 0.2, 1.6, 2.6, 0xc9c7c2], ['G', 9, 13, 0.2, 0.42, 1.6, 2.2, 0xd6d4cf], ['B', 4.5, 4.8, 0, 3.2, 0, 0.9, RUST], ['B', 4.5, 6.5, 3, 3.25, 0, 0.9, RUST], ['B', 3.4, 9.63, 5.1, 6.2, 0.3, 0.9, 0x9c9e9c], ['C', 0, 5, 5.11, 6.19, 0.3, 0.9, 0x9c9e9c],
    // slabs of two greys, one strip for each storey
    ...six.map((k) => ['G', 0, 12.1, GF + 1.05 + FH * k, GF + 2.6 + FH * k, 0, 0.03, 0x7a797d]), ...six.map((k) => ['D', 0, 4.59, GF + 1.05 + FH * k, GF + 2.5 + FH * k, 0, 0.04, 0x33383c]), ...six.map((k) => ['F', 0, 4.8, GF + 1.05 + FH * k, GF + 2.5 + FH * k, 0, 0.04, 0x33383c]),
    ['G', -0.1, 12.1, 24.7, 25.4, -0.3, 0.1, 0x96958f], ['F', 4.5, 4.8, 21, 26.5, 0, 0.35, 0x8b8a88],
  ],
  boards: [['B', 0.25, 9.65, 8.15, 24.7, 0.95, 'curtain', 0.1], ['C', 0.02, 4.75, 8.15, 24.7, 0.95, 'curtain2', 0.1], ...six.flatMap((k) => [1.7, 5.4, 9.1].map((u) => ['G', u, u + 1.55, GF + 1.1 + FH * k, GF + 2.55 + FH * k, 0.05, 'hole', 0.1])),
    ['G', 1.62, 11.38, 3.32, 4.93, 0.27, 'pets', 0.6], ['G', 1.8, 11, 0.7, 3.2, 0.06, 'shelves', 0.4], ['B', 0.3, 9.6, 3.9, 5.1, 0.06, 'slats'], ['C', 0, 5, 3.9, 5.1, 0.06, 'slats'], ['B', 5.4, 9.6, 3.55, 4.9, 0.12, 'organic', 0.6]],
  pictures: lean({ curtain: [330, 500, curtain], curtain2: [165, 500, curtain], hole: [150, 140, (g, w, h) => { ground(g, w, h, '#3b3d42'), (g.fillStyle = '#6f8da6'), g.fillRect(w * 0.2, h * 0.14, w * 0.76, h * 0.8), (g.fillStyle = '#9ab4c6'), g.beginPath(), g.moveTo(w * 0.2, h * 0.94), g.lineTo(w * 0.7, h * 0.14), g.lineTo(w * 0.96, h * 0.14), g.lineTo(w * 0.5, h * 0.94), g.fill(); }],
    pets: [700, 116, (g, w, h) => { ground(g, w, h, TEAL), says(g, 'Pet City', w * 0.52, h * 0.38, w * 0.62, 'didot', 86, '#e9a52c'), (g.fillStyle = '#e8e6de'), g.fillRect(w * 0.1, h * 0.12, 60, 52), (g.fillStyle = '#55595c'), g.beginPath(), g.ellipse(w * 0.143, h * 0.36, 16, 18, 0, 0, 7), g.fill(), says(g, 'Τα πάντα για τους πιστούς μας φίλους!', w * 0.52, h * 0.82, w * 0.72, 'brush', 25, '#e9a52c'); }],
    shelves: [560, 160, (g, w, h) => { ground(g, w, h, '#1b2a2b'); const r = dice(61); for (let k = 0; k < 30; k++) (g.fillStyle = ['#2f8f86', '#c9b27a', '#4d6e8c', '#d8d5cc', '#8a4a3a'][k % 5]), g.fillRect(w * r(), h * (0.15 + 0.3 * r()), 22, 20); (g.fillStyle = '#2c8d6c'), g.beginPath(), g.arc(w * 0.08, h * 0.35, 30, 0, 7), g.fill(), (g.fillStyle = '#ece9e2'), g.beginPath(), g.ellipse(w * 0.17, h * 0.62, 34, 44, 0, 0, 7), g.fill(), (g.fillStyle = '#26282a'), g.beginPath(), g.arc(w * 0.15, h * 0.42, 9, 0, 7), g.arc(w * 0.19, h * 0.42, 9, 0, 7), g.fill(); for (const [x, c] of [[0.38, '#e6ddc2'], [0.55, '#3b2a26'], [0.55, '#2467b0'], [0.72, '#22406e'], [0.86, '#e8e8e4']]) (g.fillStyle = c), g.fillRect(w * x, h * (c === '#2467b0' ? 0.78 : 0.56), w * 0.13, h * (c === '#3b2a26' ? 0.2 : 0.4)); (g.fillStyle = '#14605e'); for (const x of [0, 0.33, 0.66, 0.99]) g.fillRect(w * x, 0, 8, h); }],
    slats: [420, 100, slats], organic: [420, 130, (g, w, h) => { slats(g, w, h), says(g, 'ΒΙΟΛΟΓΙΚΟ', w * 0.42, h * 0.2, w * 0.7, 'plain', 34, '#2fae5c'), says(g, 'Χωριό', w * 0.55, h * 0.64, w * 0.7, 'comic', 70, '#2fc060'); }] }),
  glows: [['G', 6, 1.8, 4, 1.8, 2.3, 2.2], ['B', 7.6, 1.3, 3, 2.4, 2.1, 1.4]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '23_20': { 29942: pink, 29943: market, 30435: paints }, '23_21': { 16856: butter, 17875: terrace, 22085: petcity } };
