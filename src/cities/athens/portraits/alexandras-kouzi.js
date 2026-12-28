// Λεωφόρος Αλεξάνδρας with Αριστοτέλους Κούζη, between the houses of the refugees and the stadium, which are the game's own: the hospital Άγιος Σάββας and the canteen on the square before it.
// Measured on panoramas of 2022 (Mapillary 376211064663883, 1830027204043188, 643187790289998, 596814588781269, 1074652623085740, 120029340724821, 630060558450268, 2106644369503643).
import { DOOR, WINDOW, ground, plate, says } from './draw.js';

const AT = [1745, -1367], BAND = 6; // one more layer of the wall shader: a band of office windows
const range = (n) => Array.from({ length: n }, (_, k) => k);
const ROSY = 0xe0b49c, CREAM = 0xd8ba90, DUSTY = 0xd2b79d, LEDGE = 0xb99686, LOW = 4.8, HIGH = 4.1, ROWS = [0.9, LOW + 0.2, LOW + HIGH + 0.2], TALL = 18.7;
// the map has one house of one height: the kitchens and the gas tank stand in a yard cut out of it, and the tall wing gets its last storeys as a box
const hospital = {
  name: 'alexandras-kouzi hospital', at: AT, seed: 13673, levels: 3, gf: LOW, fh: HIGH, back: 0, first: 9, style: 5, paint: ROSY,
  ring: [[32.2, -98.6, 1], [99.3, -82.1, 1], [95, -64.7, 2], [64, -72.3, 2], [52.2, -24.7, 2], [68.2, -20.7, 2], [73.4, -41.5, 2], [77.6, -40.4, 2], [78.9, -45.5, 2], [89.8, -42.8, 1], [78.9, 1, 1], [11.6, -15.5, 1], [16.13, -33.76, 1], [27.78, -30.87, 1], [33.74, -54.95, 1], [22.1, -57.83, 1]],
  frames: { S: { wall: 10 }, W: { wall: 11 }, gap: { wall: 12 }, yard: { wall: 13 }, side: { wall: 14 }, wing: { wall: 15 }, back: { wall: 0 }, east: { wall: 9 } },
  storeys: { 10: [[17.32, 'blind'], [34.65, 'blind'], [51.97, 'blind'], [69.29, 'blind']], 11: [[18.81, 'blind', { tint: CREAM }]], 12: [[12, 'blind', { tint: CREAM }]], 13: [[24.81, 'blind', { tint: DUSTY }]], 14: [[11.99, 'blind']], 15: [[14.0, 'blind', { tint: DUSTY }], [28.0, 'blind', { tint: DUSTY }], [42, 'blind', { tint: DUSTY }]], 0: [[34.55, 'blind', { tint: DUSTY }], [69.1, 'blind', { tint: DUSTY }]], 9: [[15.04, 'blind'], [30.09, 'blind'], [45.13, 'blind']] },
  plain: [['S', 0, null, -0.8, LOW, 0, ROSY], ['W', 0, null, -0.8, LOW, 0, CREAM], ['gap', 0, null, -0.8, LOW, 0, CREAM], ['yard', 0, null, -0.8, LOW, 0, DUSTY], ['side', 0, null, -0.8, LOW, 0, ROSY], ['wing', 0, null, -0.8, LOW, 0, DUSTY], ['back', 0, null, -0.8, LOW, 0, DUSTY], ['east', 0, null, -0.8, LOW, 0, ROSY]],
  panes: [
    ...ROWS.flatMap((y, k) => [['S', 2, 28.4, y, y + 3.1, 0.04, WINDOW, 0, 7, k], ['S', 35, 51.2, y, y + 3.1, 0.04, WINDOW, 0, 4, k], ['S', 52.4, 56.2, y, y + 3.3, 0.54, WINDOW, 0, 1, k], ['S', 61.6, 65.4, y, y + 3.3, 0.54, WINDOW, 0, 1, k], ['W', 5.6, 12.4, y, y + 3.1, 0.04, WINDOW, 0, 2, k], ['gap', 2, 10, y, y + 3.1, 0.04, WINDOW, 0, 3, k], ['east', 2, 42, y, y + 3.1, 0.04, WINDOW, 0, 11, k]]),
    ['S', 56.6, 61.2, ROWS[2], ROWS[2] + 3.1, 0.54, WINDOW, 0, 2, 2], ['S', 30, 32.8, 0, 3, 0.64, DOOR, 0, 2],
    ...range(5).map((k) => ['wing', 0.8, 41.4, 2.6 + 3.2 * k, 4.4 + 3.2 * k, k > 2 ? 0.05 : 0.04, BAND, 0, 13, 1 + (k % 2)]),
    // the kitchens in the yard: windows above
    ['yard', 4, 20, 4, 6.8, 4.55, WINDOW, 0, 5, 1],
  ],
  boxes: [
    ['wing', 0, 42, 12.9, TALL, -14, 0, DUSTY], ['side', 0.02, 11.9, 12.9, TALL, -0.4, 0.02, ROSY], ['side', 4.2, 4.6, 0, 17.6, 0.02, 0.45, 0xb9b2ac],
    // the tower over the entrance, and the block at the right end that comes out a little
    ['S', 29.4, 33.5, -0.8, 15.6, -4, 0.6, ROSY], ['S', 52, 65.8, -0.8, 13.9, -9, 0.5, ROSY], ['S', 29, 33.9, 3.1, 3.5, 0.6, 2.4, LEDGE],
    ...[[57, 57.9], [58.8, 60.3], [61, 61.7]].map(([a, z]) => ['S', a, z, 1, 8.6, 0.5, 0.54, 0x6d5246]), ...[[56.7, 57], [58.5, 58.8], [60.3, 60.6]].map(([a, z]) => ['S', a, z, 1, 8.6, 0.5, 0.85, ROSY]),
    ...[[1.4, 29.4], [33.5, 52]].flatMap(([a, z]) => [4.45, 8.55].map((y) => ['S', a, z, y - 0.25, y + 0.35, 0, 0.3, LEDGE])), ['S', 0, 69.2, 12.9, 13.1, 0, 0.15, 0xa8897b],
    // the garden wall
    ['S', 0.5, 27.8, -0.8, 1.05, 4.2, 4.45, 0xb7b5ae], ['S', 35.2, 68.5, -0.8, 1.05, 4.2, 4.45, 0xb7b5ae],
    // low houses in the yard, their shed with a red roof, the tank of oxygen, and a steel fence
    ['yard', 0.3, 21, -0.8, 7.2, 0, 4.5, 0xd9b795], ['yard', 0.3, 12.5, 7.2, 7.7, 1.2, 1.8, 0x8f8b86], ['yard', 13.2, 20.6, -0.6, 2.9, 4.5, 7.4, 0xa39a8c], ['yard', 13, 20.8, 2.9, 3.1, 4.4, 7.8, 0x8f3b30],
    ...[13.2, 15.6, 18, 20.4].map((u) => ['yard', u, u + 0.14, -0.6, 2.9, 7.4, 7.5, 0x6b655c]), ['yard', 22, 23.8, -0.6, 0.5, 4.2, 5.8, 0x9a968f],
    ['yard', 21.2, 24.7, -0.8, 2.3, 9.6, 9.75, 0xa9adaf], ['W', 2.4, 4, -0.7, 2.5, 0.4, 1.9, 0xe4e3de], ['W', 0.2, 0.35, 0, 12, 0, 0.12, 0x6d6158],
    ['W', 5, 18.8, -0.8, 0.45, 1.5, 1.75, 0xa7a097],
  ],
  rounds: [['yard', 22.9, 5, 1.12, 0.5, 6.4, 0xe6e8ea]],
  // the cypresses hide most of the front
  street: [
    ...[[12.4, 0.95], [14.6, 1.12], [16.6, 1], [18.5, 1.28], [20.4, 1.2], [22.3, 1.36], [24.3, 1.24], [26.3, 1.3], [28.2, 1.02], [34.8, 1.2], [36.8, 1.32], [38.8, 1.18], [40.8, 1.3], [42.8, 1.06], [44.8, 0.9]].map(([u, h], k) => ['cypress', 'S', u, 2.5 + 0.6 * (k % 2), h]),
    ...[[13.5, 1], [15.6, 1.15], [17.5, 1.2], [19.5, 1.3], [21.4, 1.24], [23.3, 1.32], [25.3, 1.28], [27.2, 1.14], [35.8, 1.26], [37.8, 1.3], [39.8, 1.24], [41.8, 1.16], [43.8, 0.98]].map(([u, h]) => ['cypress', 'S', u, 1.5, h]),
    ['orange', 'S', 9, 6.2, 1.1], ['orange', 'S', 21, 6.2, 1.1], ['orange', 'S', 33, 6.2, 1.1], ['mulberry', 'W', 8.5, 3.6, 1.35], ['mulberry', 'W', 15.5, 3.4, 1.1],
  ],
  hedges: [
    ['S', 46, 68, 3.4, 1.7], ['S', 1, 12, 3.4, 1.5], ['W', 6, 18.4, 0.8, 1.2],
  ],
  boards: [
    ['S', 12, 28.3, 11.35, 12.85, 0.06, 'name'], ['S', 52.4, 65.6, 13.92, 14.6, 0.42, 'institute'], ['S', 30.4, 32.5, 13.2, 15.1, 0.63, 'cross'], ['yard', 22.35, 23.45, 3.9, 4.85, 6.17, 'gas'], ['yard', 21.25, 24.65, -0.4, 2.25, 9.78, 'fence'],
  ],
  pictures: {
    name: [660, 60, (g, w, h) => { ground(g, w, h, '#e0b49c'); for (const [t, y] of [['ΕΘΝΙΚΟ ΣΥΣΤΗΜΑ ΥΓΕΙΑΣ', 0.27], ['ΝΟΣΟΚΟΜΕΙΟ «Ο ΑΓΙΟΣ ΣΑΒΒΑΣ»', 0.76]]) says(g, t, w / 2 + 1.5, h * y + 1.5, w * 0.94, 'plain', 27, '#c08f7a'), says(g, t, w / 2, h * y, w * 0.94, 'plain', 28, '#59695f'); }],
    institute: plate(560, 29, '#7c8a80', [['ΕΛΛΗΝΙΚΟΝ  ΑΝΤΙΚΑΡΚΙΝΙΚΟΝ  ΙΝΣΤΙΤΟΥΤΟΝ', 0.56, 'plain', 23, '#d3dccf']]),
    cross: [80, 72, (g, w, h) => { ground(g, w, h, '#e0b49c'); (g.fillStyle = '#2f8f6a'), g.fillRect(w * 0.4, h * 0.12, w * 0.2, h * 0.76), g.fillRect(w * 0.14, h * 0.4, w * 0.72, h * 0.21); }],
    gas: [80, 66, (g, w, h) => { ground(g, w, h, '#e6e8ea'); (g.fillStyle = '#1f6fb8'), g.fillRect(0, 12, w, 40), (g.strokeStyle = '#eef3f7'), (g.lineWidth = 4), g.beginPath(), g.moveTo(8, 42), g.quadraticCurveTo(34, 34, 40, 20), g.quadraticCurveTo(48, 46, 72, 32), g.stroke(), says(g, 'Linde', 44, 40, 56, 'brush', 25, '#eef3f7'); }],
    fence: [150, 116, (g, w, h) => { ground(g, w, h, '#a9adaf'); g.strokeStyle = '#7c8183', g.lineWidth = 3; for (const x of [0.02, 0.5, 0.98]) g.beginPath(), g.moveTo(w * x, 0), g.lineTo(w * x, h), g.stroke(); (g.fillStyle = '#44484a'), g.fillRect(w * 0.36, h * 0.26, w * 0.28, h * 0.2); }],
  },
  glows: [['S', 31.4, 2, 4, 2.2, 2.1, 1.9]],
};

const GREEN = 0x76a886, TILE = 0x964a38;
/** The front of the canteen: a hatch over painted boards, green and red. */
const hatch = (open) => (g, w, h) => {
  ground(g, w, h, '#d8c98f'), (g.fillStyle = '#76a886'), g.fillRect(0, 0, w, h * 0.1), g.fillRect(0, h * 0.58, w * 0.5, h * 0.42), (g.fillStyle = '#b8472f'), g.fillRect(w * 0.5, h * 0.58, w * 0.5, h * 0.42);
  for (let k = 0; k < 5; k++) {
    const x = w * (0.03 + k * 0.194), W = w * 0.166; (g.fillStyle = open ? '#231d18' : '#7f8a48'), g.fillRect(x, h * 0.15, W, h * 0.38);
    if (open) (g.fillStyle = ['#d9a24e', '#b8412e', '#e9e3d0', '#3f7fae', '#e0c62e'][k]), g.fillRect(x + 5, h * 0.4, W - 10, h * 0.1), (g.fillStyle = '#cfc7b4'), g.fillRect(x + 5, h * 0.26, W - 10, 3);
    else (g.fillStyle = '#cbb86a'), g.fillRect(x + 4, h * 0.19, W - 8, h * 0.12), g.fillRect(x + 4, h * 0.35, W - 8, h * 0.14);
  }
  (g.fillStyle = '#efe6cf'), g.fillRect(0, h * 0.545, w, h * 0.035); (g.strokeStyle = 'rgba(40,30,24,.4)'), (g.lineWidth = 1.5); for (let x = 12; x < w; x += 18) g.beginPath(), g.moveTo(x, h * 0.6), g.lineTo(x, h), g.stroke();
};
const canteen = {
  name: 'alexandras-kouzi canteen', at: AT, seed: 29262, levels: 1, gf: 2.7, fh: 2.7, back: 0, first: 9, paint: 0xcbb27a,
  ring: [[-11, -24.7, 1], [-6, -23.5, 1], [-7.6, -17.3, 1], [-12.4, -18.7, 1]],
  frames: { N: { wall: 0 }, E: { wall: 1 }, S: { wall: 2 }, W: { wall: 3 } },
  storeys: { 0: [[5.14, 'blind']], 1: [[6.4, 'blind']], 2: [[5, 'blind']], 3: [[6.16, 'blind']] },
  plain: ['N', 'E', 'S', 'W'].map((f) => [f, 0, null, -0.8, 2.72, 0, GREEN]),
  panes: [['W', 2.4, 3.5, 0, 2.2, 0.04, DOOR]],
  boxes: [['S', -4.5, 9, -0.8, 0.45, 6, 6.35, 0x74787a], ['E', -2.6, 9, 2.42, 2.5, 3.1, 3.18, 0xd8d5cc], ...[-2.6, 0.4, 3.2, 6, 8.9].map((u) => ['E', u, u + 0.08, -0.7, 2.45, 3.1, 3.18, 0xd8d5cc]), ['E', 0.8, 1.9, -0.7, 1.8, 0.1, 0.8, 0xdedede], ['S', 0.4, 1.3, -0.7, 1.9, 0.1, 0.8, 0xb8312c]],
  cloths: [['E', -2.6, 9, 2.95, 3.1, 0.5, 0xe2d5b0, 0.05], ['N', -0.2, 5.2, 2.95, 2, 0.4, 0xe2d5b0, 0.05]],
  sweeps: [{ path: [['N', 0], ['N'], ['W', null], ['S', null], ['E', null]], col: TILE, profile: [[0.6, 2.72], [0.6, 2.84], [-2.3, 4.15]] }],
  hedges: [['S', 0.2, 4.6, 2.6, 0.9], ['W', 0, 6, 2.4, 1]],
  rails: [['S', -4.5, -1.5, 0.45, 0.75, 6.2, 'bars', 0x2f5fa6], ['S', 6.5, 9, 0.45, 0.75, 6.2, 'bars', 0x2f5fa6]],
  street: [['mulberry', 'S', -2.5, 4.4, 1.2], ['thicket', 'S', 9.4, 4.4, 0.55], ['thicket', 'W', 3, 3.6, 0.55], ['bush', 'S', 0.8, 4.4, 1.1], ['bush', 'S', 3.4, 4.8, 1.2], ['bush', 'S', 5.4, 4.2, 1]],
  boards: [['E', 0.1, 6.3, 0, 2.65, 0.05, 'open', 0.35], ['S', 0.1, 4.9, 0, 2.65, 0.05, 'closed'], ['N', 0.1, 5, 0, 2.65, 0.05, 'closed']],
  pictures: { open: [420, 180, hatch(true)], closed: [330, 180, hatch(false)] },
  glows: [['E', 3.2, 1.5, 3.4, 2.4, 1.9, 1.2]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '25_21': { 13673: hospital }, '24_21': { 29262: canteen } };
