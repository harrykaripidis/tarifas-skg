// Σόλωνος with Σίνα. Measured on Mapillary 1533441240420932, 438790434791397, 625128729019601, 1723893977992397, 101415929395831, 123488940484859, 1348532399284881, 426365822741212, 456874949734773,
// 461744339252695 and 605175231144514 (August 2022; the first of all also for the house with the awning), 525959498906046 and 577056936697830 (April 2022), 643707820179166 (November 2021).
// The bakery is shown open, as in April 2022: the August photographs were taken with its shutters down. Its front on Σόλωνος is 1.5 m longer than the map has it, at the cost of the grey house beside it.
import { BIG, CAFE, DOOR, OFFICE, PHARMACY, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [145, -590];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

const PEACH = 0xd8ac86, CREAM = 0xe2d2a6, SALMON = 0xc4917c, PALE = 0xd2c8b4, LEDGE = 0xbdb6aa, TRIM = 0xe0d9ca, PIPE = 0x3b3836, UMBER = 0x97765a;
const rows = [[3.3, 5.8], [7.9, 10.3], [12.4, 14.4]];
const law = (front, us, wide, which) => which.flatMap((k) => us.map((u) => [front, u, u + wide, ...rows[k], 0.1, 'sash']));
const sash = (g, w, h) => { ground(g, w, h, '#23282b'); const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#59656a'), f.addColorStop(1, '#22282b'), (g.fillStyle = f), g.fillRect(5, 5, w - 10, h - 10); (g.fillStyle = '#34302c'); for (const x of [0, 0.31, 0.65, 0.96]) g.fillRect(w * x, 0, w * 0.045, h); for (const y of [0, 0.27, 0.5, 0.74, 0.97]) g.fillRect(0, h * y, w, h * 0.03); };
const round = (panes) => panes.map(([f, a, z, y, t]) => [f, a - 0.22, z + 0.22, y - 0.2, t + 0.18, 0, 0.07, TRIM]);
const lawPanes = [
  ...law('L', [0.9, 3.8, 6.6, 9.5], 1.3, [0, 1, 2]), ...law('L', [13.9, 17.5, 21.2, 24.8, 28.4, 32.1, 35.7], 1.4, [1, 2]), ...law('L', [42.6, 46.9, 51.3], 1.5, [0, 1, 2]),
  ...law('S', [1.2, 5.3, 9.1, 12.6], 1.5, [0, 1, 2]),
];
const quads = law('S', [16.3, 18, 19.7, 21.4], 0.95, [0, 1, 2]);
const bands = [[2.6, 3.1], [6, 7.6], [10.6, 12.1], [14.8, 16.2]];
const posters = (g, w, h) => {
  ground(g, w, h, '#2b2725'); const r = dice(9);
  for (let k = 0; k < 22; k++) { const x = w * 0.9 * r(), y = h * 0.8 * r(), a = 26 + 16 * r(), b = 34 + 16 * r(); (g.fillStyle = ['#d9d3c6', '#b3372e', '#c9b24e', '#4c6a7a', '#efece4'][k % 5]), g.fillRect(x, y, a, b), (g.fillStyle = 'rgba(30,26,24,.6)'); for (let j = 0; j < 4; j++) g.fillRect(x + 4, y + 6 + j * 8, (a - 8) * (0.5 + 0.5 * r()), 3); }
};
const scribble = (col) => (g, w, h) => { const r = dice(23); ground(g, w, h, '#c9b988'), (g.strokeStyle = col), (g.lineWidth = 4), g.beginPath(), g.moveTo(w * 0.05, h * 0.5); for (let k = 1; k < 30; k++) g.lineTo(w * (0.05 + 0.03 * k + 0.03 * r()), h * (k % 2 ? 0.1 + 0.25 * r() : 0.65 + 0.25 * r())); g.stroke(); };

const school = {
  name: 'solonos-sina law', at: AT, seed: 15925, levels: 3, gf: 7.3, fh: 4.5, back: 0, first: 9, sun: true, paint: PEACH, slab: [0.2, TRIM], worn: 0.25,
  ring: [[-62, -28, 2], [-36.2, -45.1, 1], [-26.92, -31.19, 1], [-12.81, -10.05, 1], [-5.7, 0.6, 1], [-31.5, 17.7, 0], [-40.1, 4.8, 2], [-27.5, -3.6, 2], [-30.5, -8.1, 2], [-32.7, -6.6, 2], [-45.8, -26.3, 2], [-56.3, -19.3, 0]],
  frames: { L: { wall: 3, from: [0, 0], to: [54.92, 0] }, S: { wall: 4 }, P: { wall: 3, from: [12.8, -4.5], to: [38.2, -4.5] }, P1: { wall: 3, from: [12.8, 0], to: [12.8, -4.5] }, P2: { wall: 3, from: [38.2, -4.5], to: [38.2, 0] } },
  storeys: { 1: [[16.72, 'blind']], 2: [[25.42, 'blind']], 3: [[12.81, 'blind']], 4: [[30.98, 'blind', { tint: SALMON }]] },
  plain: [
    ['L', 0, 12.8, -0.8, 7.3, 0, PEACH], ['L', 38.2, null, -0.8, 7.3, 0, PEACH], ['S', 0, null, -0.8, 7.3, 0, SALMON],
    ['L', 0, 12.8, -0.8, 2.3, 0.03, 0xd6c490, 0.5], ['L', 38.2, 54.92, -0.8, 2.3, 0.03, 0xd6c490, 0.5], ['S', 0, 30.98, -0.8, 2.3, 0.03, 0xc3b795, 0.5],
    ...bands.flatMap(([a, z]) => [['L', 0, 12.8, a, z, 0.03, CREAM], ['L', 38.2, 54.92, a, z, 0.03, CREAM], ['S', 0, 30.98, a, z, 0.03, PALE]]),
    ['P', 0, null, -0.8, 1.7, 0, UMBER, 0.4], ['P', 0, null, 1.7, 6.2, 0, 0xc79a58], ['P1', 0, null, -0.8, 6.2, 0, 0xa58460], ['P2', 0, null, -0.8, 6.2, 0, 0xa58460],
  ],
  panes: [],
  boxes: [
    ...round(lawPanes), ...rows.map(([y, t]) => ['S', 15.9, 22.8, y - 0.25, y - 0.05, 0, 0.1, TRIM]),
    ['L', 0, 12.6, 2.3, 2.6, 0, 0.14, LEDGE], ['L', 38.5, 54.92, 2.3, 2.6, 0, 0.14, LEDGE], ['S', 0, 30.98, 2.3, 2.6, 0, 0.14, LEDGE],
    ...[1, 2, 3, 4, 5, 6].map((k) => ['L', 12.5 + 3.63 * k, 13.1 + 3.63 * k, -0.8, 6.2, -1, 0, 0xa28870]), ['L', 12.8, 38.2, 6.1, 7.32, -1, 0.02, 0xcdb096], ['L', 12.8, 38.2, 6.85, 7.1, 0, 0.1, TRIM],
    ['L', 12.8, 38.2, -0.8, 0.45, -4.5, -0.05, 0xb9b2a4],
    ['L', 0, 54.92, 16.2, 16.6, 0, 0.75, TRIM], ['S', 0, 30.98, 16.21, 16.59, 0, 0.75, TRIM],
    ['L', 12.65, 12.85, 0, 16.2, 0, 0.18, PIPE], ['L', 38.2, 38.4, 0, 16.2, 0, 0.18, PIPE], ['S', 8, 8.2, 0, 16.2, 0, 0.18, PIPE], ['S', 24.9, 25.1, 0, 16.2, 0, 0.18, PIPE],
    ...[2, 6.6, 10.2].map((u) => ['L', u, u + 1.1, 0.7, 1.6, 0, 0.06, 0x2c2a29]), ...[43, 47.3].map((u) => ['L', u, u + 1.3, 0.5, 1.9, 0, 0.06, 0x2c2a29]),
    ...[13, 15, 16.8, 21.7, 23.2, 25.8, 28.6].map((u) => ['S', u, u + 1, 0.4, 1.6, 0, 0.06, 0x2c2a29]), ['S', 27, 28, 0, 1.9, 0, 0.06, 0x8f9296],
  ],
  floors: [['L', [[12.8, 0], [38.2, 0], [38.2, -4.55], [12.8, -4.55]], 6.15, false, 0xb9a182]],
  rails: [[7.6, 2.75], [10, 2.55], [27.6, 1.25], [29.8, 1.08], [33.8, 0.78], [36.4, 0.58]].map(([u, y]) => ['L', u, u + 2.3, y - 2.3, 0.95, 1.9, 'bars', 0x24211f]),
  boards: [
    ...[1, 8.3, 15.6, 22.8].map((u) => ['P', u, u + 1.4, 0.46, 3.2, 0.05, 'sash']), ...lawPanes, ...quads, ...[4.7, 12, 19.2].map((u) => ['P', u, u + 1.3, 1.5, 3.2, 0.05, 'sash']), ...[1.1, 4.8, 8.4, 12.1, 15.7, 19.3, 22.9].map((u) => ['P', u, u + 1.1, 3.9, 5, 0.05, 'sash']),
    ['S', 18.4, 20.8, 0.15, 1.9, 0.08, 'posters'], ['P1', 1, 2.6, 0.7, 2.6, 0.06, 'posters'], ['L', 7.9, 9.9, 1.3, 2.1, 0.07, 'scribble']],
  pictures: { sash: [130, 240, sash], posters: [240, 175, posters], scribble: [200, 80, scribble('#2a2622')] },
  street: [['clear', 'L', 14.1, 1.5, 1.5, 'tree'], ['clear', 'L', 22.6, 1.7, 1.5, 'tree'], ['clear', 'L', 31.1, 1.9, 1.5, 'tree'], ['clear', 'L', 39.6, 2.1, 1.5, 'tree'], ['orange', 'S', 12, 1.6, 0.8]],
};

const GREY = 0xa49f99, FIN = 0xb9b3a8, DARKER = 0x8f867a, HOOP = 0xe0b41c;
const glazed = (f, a, z, y, t, n, k) => [f, a, z, y, t, 0.08, BIG, OFFICE, n, k];
const phonePanes = [
  ...[2.9, 6.8, 10.7, 14.6, 18.5].flatMap((u) => [glazed('S', u, u + 3, 11.4, 13.5, 2, 2), glazed('S', u, u + 3, 16.9, 19, 2, 4)]), glazed('S', 21.4, 22.4, 7.4, 9, 1, 1),
  ...[0.3, 3.6, 7].flatMap((u) => [glazed('E', u, u + 2.9, 6.4, 9.2, 2, 1), glazed('E', u, u + 2.9, 11.2, 13.6, 2, 2)]), glazed('E', 0.3, 3.2, 16.2, 19.4, 2, 3), glazed('E', 3.6, 6.5, 16.2, 19.4, 2, 3), glazed('E', 7, 9.9, 16.2, 22, 2, 3),
];
const telephone = {
  name: 'solonos-sina phones', at: AT, seed: 12466, levels: 6, gf: 4.6, fh: 3.9, back: 0, first: 9, sun: true, paint: GREY, slab: [0.2, FIN], worn: 0.2,
  ring: [[-13.3, 28.7, 2], [-17.5, 23.3, 2], [-19.4, 24.6, 2], [-21.4, 21.8, 1], [-2.7, 8.5, 1], [-2.3, 9.1, 1], [-0.1, 7.6, 1], [5.7, 16.5, 0]],
  frames: { S: { wall: 3 }, C: { wall: 5 }, E: { wall: 6 }, SI: { wall: 3, from: [2.6, -2.8], to: [22.91, -2.8] }, EI: { wall: 6, from: [0, -3.2], to: [8, -3.2] }, X: { wall: 3, from: [22, -2.8], to: [22, 0] } },
  storeys: { 3: [[22.91, 'blind']], 4: [[0.71, 'blind']], 5: [[2.68, 'blind']], 6: [[10.6, 'blind']] },
  plain: [['SI', 0, null, -0.8, 4.6, 0, DARKER], ['EI', 0, null, -0.8, 4.6, 0, 0xa1978a], ['X', 0, null, -0.8, 4.6, 0, DARKER], ['S', 22, null, -0.8, 4.6, 0, GREY]],
  panes: [...phonePanes, ['EI', 0.6, 2.4, 0.9, 3.7, 0.05, BIG, OFFICE], ['EI', 3.2, 5, 0.9, 3.7, 0.05, BIG, OFFICE], ['EI', 5.6, 7.6, 0.9, 3.7, 0.05, BIG, OFFICE],
    ['S', 0.1, 2.4, 6.6, 22.6, 0.08, BIG, OFFICE, 2, 1], ['C', 0.25, 2.5, 6.6, 22.6, 0.08, BIG, OFFICE, 2, 1]],
  boxes: [
    ...phonePanes.map(([f, a, z, y, t]) => [f, a - 0.12, z + 0.12, y - 0.12, t + 0.12, 0, 0.05, 0xd4d0c8]),
    ...[8.4, 10.2, 12, 13.8, 15.6, 17.4, 19.2, 21].flatMap((y) => [['S', 0.05, 2.45, y, y + 0.12, 0.08, 0.16, 0x77736d], ['C', 0.2, 2.55, y, y + 0.12, 0.08, 0.16, 0x77736d]]),
    ...[0, 1, 2, 3, 4, 5, 6].map((k) => ['S', 0.05 + 3.2 * k, 0.6 + 3.2 * k, -0.8, 5.1, -1, 0.16, FIN]), ...[0, 3.3, 6.6, 9.95].map((u) => ['E', u, u + 0.6, -0.8, 5.1, -1, 0.16, FIN]),
    ...[0.6, 3.6, 6.8, 10, 13.2, 16.2].map((u) => ['SI', u, u + 1.5, 1.6, 2, 0, 0.05, 0x5f574e]),
    ...[0, 1, 2, 3, 4, 5].flatMap((k) => { const u = 1.2 + 3.2 * k, y = 0.29 - 0.078 * u; return [['S', u, u + 0.09, y - 1, y, -0.2, -0.11, HOOP], ['S', u + 1.4, u + 1.49, y - 1, y, -0.2, -0.11, HOOP], ['S', u, u + 1.49, y, y + 0.09, -0.2, -0.11, HOOP]]; }),
    ['S', 0, 22.91, 24, 24.35, -0.2, 0.06, FIN], ['E', 0, 10.6, 24.01, 24.34, -0.2, 0.06, FIN],
  ],
  floors: [['S', [[0, 0], [22.91, 0], [22.91, -2.85], [0, -2.85]], 4.58, false, 0xa39b90], ['E', [[0, 0], [10.6, 0], [10.6, -3.25], [0, -3.25]], 4.56, false, 0xa39b90]],
  boards: [...[0.6, 3.6, 6.8, 10, 13.2, 16.2].map((u) => ['SI', u, u + 1.5, 2.8, 4.2, 0.05, 'sash']), ['E', 0.8, 2.1, 20.8, 21.8, 0.1, 'ote'], ['E', 3.95, 4.9, 1.4, 2, 0.2, 'tag']],
  pictures: {
    sash: [130, 240, sash],
    ote: [130, 100, (g, w, h) => { ground(g, w, h, '#a49f99'), (g.fillStyle = '#5d5a57'), g.beginPath(), g.ellipse(w / 2, h / 2, w * 0.47, h * 0.45, 0, 0, 7), g.fill(), (g.fillStyle = '#cfcac0'), g.beginPath(), g.ellipse(w / 2, h / 2, w * 0.41, h * 0.37, 0, 0, 7), g.fill(), says(g, 'OTE', w / 2, h * 0.53, w * 0.66, 'plain', h * 0.44, '#4d4a47', 800); }],
    tag: [95, 60, (g, w, h) => { const r = dice(5); ground(g, w, h, '#b9b3a8'), (g.strokeStyle = '#2b2927'), (g.lineWidth = 3), g.beginPath(), g.moveTo(5, h / 2); for (let k = 1; k < 9; k++) g.lineTo(5 + k * 10, h * (0.15 + 0.7 * r())); g.stroke(); }],
  },
};

const SAND = 0xe3cbae, MARBLE = 0x77777a, BLACK = 0x1d1c1c;
const cafe = {
  name: 'solonos-sina flats', at: AT, seed: 25308, levels: 7, gf: 4.3, fh: 3.05, back: 1, first: 1, sun: true, paint: SAND, slab: [0.28, 0xe4dccd],
  flats: { rail: 'bars', iron: 0xd9d6cf, cloth: false },
  ring: [[-3.9, -16.1, 0], [5.6, -23.3, 0], [5, -24.3, 2], [10.2, -28.5, 0], [17.1, -17.9, 1], [1.8, -7.2, 1]],
  frames: { S: { wall: 4 }, W: { wall: 5 }, A: { wall: 4, from: [3.9, -3.6], to: [18.67, -3.6] }, B: { wall: 4, from: [0.4, -0.6], to: [3.9, -0.6] }, B1: { wall: 4, from: [3.9, -0.6], to: [3.9, -3.6] }, A2: { wall: 4, from: [18.67, -3.6], to: [18.67, 0] }, D: { wall: 5, from: [0, -0.5], to: [10.2, -0.5] } },
  storeys: { 4: [[2.3, 'blind'], [12.6, 'flats'], [15.4, 'blind'], [18.67, 'flats']], 5: [[0.3, 'blind'], [10.3, 'flats'], [10.62, 'blind']] },
  plain: [['A', 0, null, -0.8, 4.3, 0, 0x8a7f70], ['B', 0, null, -0.8, 4.3, 0, BLACK], ['B1', 0, null, -0.8, 4.3, 0, 0xd8c39c], ['A2', 0, null, -0.8, 4.3, 0, 0x8a7f70], ['D', 0, null, -0.8, 4.3, 0, BLACK]],
  panes: [
    ['D', 0.8, 4.2, 0.1, 3.7, 0.05, BIG, CAFE, 2], ['D', 5, 9.8, 0.1, 3.7, 0.05, BIG, CAFE, 3], ['B', 0.3, 2.9, 0.1, 3.6, 0.05, BIG, CAFE, 2],
    ['A', 0.5, 3.6, 0.1, 3.4, 0.05, BIG, OFFICE, 2], ['A', 4.2, 6, 0.7, 3.5, 0.05, DOOR], ['A', 9.6, 11.8, 0.4, 2.9, 0.1, SHOP, SMALL], ['A', 12.2, 14.4, 0.1, 2.9, 0.1, SHOP, SMALL],
    ...[1, 2, 3, 4, 5].flatMap((k) => [['S', 0.1, 2.2, 1.26 + 3.05 * k, 4.29 + 3.05 * k, 0.04, WINDOW, 0, 1, k], ...(k > 1 ? [['S', 12.75, 15.25, 1.26 + 3.05 * k, 4.29 + 3.05 * k, 0.04, WINDOW, 0, 1, k]] : [])]),
  ],
  boxes: [
    ['W', 0.05, 0.75, -0.8, 4.3, -0.5, 0, MARBLE], ['W', 4.3, 4.95, -0.8, 4.3, -0.5, 0, MARBLE], ['W', 10, 10.62, -0.8, 4.3, -0.6, 0, MARBLE], ['W', 0.75, 10, 1.95, 2.07, -0.1, -0.02, 0x111111], ['W', 0, 10.62, 4.02, 4.3, -0.5, 0, 0x2a2828],
    ['S', 3.9, 4.6, -0.8, 4.3, -0.7, 0, MARBLE], ['S', 7.2, 8.2, -0.8, 4.3, -0.7, 0, MARBLE], ['S', 11.1, 12, -0.8, 4.3, -0.7, 0, MARBLE], ['S', 18, 18.67, -0.8, 4.3, -0.7, 0, MARBLE], ['S', 0, 18.67, 4.03, 4.3, -0.4, 0, SAND],
    ['S', 3.8, 4.7, -0.4, 0.15, 0, 0.12, 0x8e3a30], ['S', 3.85, 4.65, 0.15, 1.5, 0, 0.1, 0x26392f],
    ['A', 9.2, 14.7, -0.8, 3.6, 0, 0.06, 0xa3262b],
    // the balcony of the first floor runs on past the window between the two rows of balconies
    ['S', 12.6, 15.4, 4.05, 4.3, 0, 1.2, 0xe4dccd],
  ],
  rails: [['S', 12.6, 15.4, 4.3, 1, 1.15, 'bars', 0xd9d6cf]],
  floors: [['S', [[0, 0], [18.67, 0], [18.67, -3.65], [0, -3.65]], 4.28, false, 0x9d9484], ['W', [[0, 0], [10.62, 0], [10.62, -0.55], [0, -0.55]], 4.26, false, 0x2a2828]],
  cloths: [['S', 0.2, 3.5, 4, 1.5, 0.9, 0xc78a45]],
  boards: [['S', 1.2, 2.5, 3.2, 3.85, 0, 'cloth', 0, 'cloth'], ['S', 7.35, 8.05, 1.7, 2.3, 0.03, 'notice'], ['S', 11.25, 11.85, 1.3, 2.2, 0.03, 'notice']],
  pictures: {
    cloth: [130, 65, (g, w, h) => { ground(g, w, h, '#c78a45'), (g.strokeStyle = '#efe0c4'), (g.lineWidth = 3), g.beginPath(), g.arc(w / 2, h / 2, h * 0.4, 0, 7), g.stroke(), (g.fillStyle = '#efe0c4'); for (const y of [0.36, 0.5, 0.64]) g.fillRect(w * 0.36, h * y, w * 0.28, 3); }],
    notice: [70, 60, (g, w, h) => { ground(g, w, h, '#d9d5c8'), (g.fillStyle = '#d8b52c'), g.fillRect(0, 0, w, h * 0.3), (g.fillStyle = '#55504a'); for (let y = 0.42; y < 0.95; y += 0.14) g.fillRect(w * 0.12, h * y, w * 0.7, 3); }],
  },
  glows: [['W', 7.4, 0.6, 2.6, 2.6, 1.6, 0.9]],
  street: [['orange', 'S', 6, 2.3, 0.85], ['orange', 'S', 10.5, 2.3, 1.2], ['bush', 'S', 9.6, 1.6, 0.8], ['bollard', 'S', 1.5, 1.9], ['bollard', 'S', 4.3, 1.9]],
};

const FLAME = 0xd9844e, MARBLED = 0xd6d1c7, IVORY = 0xe6ddcc;
const LATTICE = (g, w, h) => {
  ground(g, w, h, '#1c1a19'), (g.strokeStyle = '#a99c88'), (g.lineWidth = 2), g.beginPath(); for (let x = -h; x < w + h; x += 11) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x, 0), g.lineTo(x - h, h); g.stroke();
  (g.fillStyle = '#171514'), g.fillRect(w * 0.2, h * 0.32, w * 0.6, h * 0.5), (g.fillStyle = '#e0662b'), g.beginPath(), g.ellipse(w / 2, h * 0.44, w * 0.09, h * 0.08, 0, 0, 7), g.fill();
  says(g, 'ATHENS', w / 2, h * 0.61, w * 0.5, 'plain', h * 0.12, '#e8e2d6'), says(g, 'BAKERY', w / 2, h * 0.73, w * 0.5, 'plain', h * 0.12, '#e8e2d6');
};
const vitrine = (g, w, h) => {
  ground(g, w, h, '#8d9a55'); (g.fillStyle = '#191615'), g.fillRect(w * 0.12, 0, w * 0.76, h * 0.66); const r = dice(31);
  for (const y of [0.42, 0.52, 0.62]) { (g.fillStyle = '#6b5a48'), g.fillRect(w * 0.14, h * y, w * 0.72, 3); for (let k = 0; k < 7; k++) (g.fillStyle = ['#a8703a', '#c39a5e', '#8a4d2a'][Math.floor(3 * r())]), g.beginPath(), g.ellipse(w * (0.2 + 0.1 * k), h * y - 5, 7, 5, 0, 0, 7), g.fill(); }
  (g.fillStyle = '#efe9dc'), g.fillRect(w * 0.26, h * 0.07, w * 0.48, 4), g.fillRect(w * 0.34, h * 0.12, w * 0.32, 3);
  for (let k = 0; k < 9; k++) (g.fillStyle = k % 2 ? '#d7d2a0' : '#26241f'), g.fillRect(w * (0.12 + 0.0845 * k), h * 0.66, w * 0.0845, h * 0.16);
  (g.strokeStyle = '#6f7b3f'), (g.lineWidth = 3), g.strokeRect(w * 0.12, h * 0.85, w * 0.76, h * 0.11);
};
const entrance = (g, w, h) => {
  ground(g, w, h, '#1a1413'); const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#6b4127'), f.addColorStop(1, '#2a1a14'), (g.fillStyle = f), g.fillRect(w * 0.1, 0, w * 0.8, h); const r = dice(12);
  for (let y = 0.25; y < 0.85; y += 0.12) for (let x = 0.55; x < 0.86; x += 0.06) (g.fillStyle = ['#c43b2c', '#e2b04a', '#d9d2c4', '#5b8a4a'][Math.floor(4 * r())]), g.fillRect(w * x, h * y, w * 0.045, h * 0.08);
  (g.fillStyle = '#8d9a55'), g.fillRect(0, 0, w * 0.07, h), g.fillRect(w * 0.93, 0, w * 0.07, h);
};
const shutter = (g, w, h) => { ground(g, w, h, '#93a35c'); (g.fillStyle = '#76854a'); for (let y = 4; y < h; y += 9) g.fillRect(0, y, w, 3); const r = dice(7); (g.strokeStyle = '#2b2a26'), (g.lineWidth = 5), g.beginPath(), g.moveTo(w * 0.1, h * 0.6); for (let k = 1; k < 9; k++) g.lineTo(w * (0.1 + 0.1 * k), h * (0.35 + 0.45 * r())); g.stroke(); };
const letters = (text, wide, high, face = 'slab') => [wide, high, (g, w, h) => { ground(g, w, h, '#d9844e'), says(g, text, w / 2, h * 0.54, w * 0.96, face, h * 0.78, '#f1ebdf'); }];
const scales = (g, w, h) => {
  ground(g, w, h, '#d9844e'), (g.strokeStyle = '#2d2522'), (g.lineWidth = 6), g.beginPath(), g.moveTo(w / 2, h * 0.1), g.lineTo(w / 2, h * 0.68), g.moveTo(w * 0.14, h * 0.2), g.lineTo(w * 0.86, h * 0.2), g.moveTo(w * 0.34, h * 0.69), g.lineTo(w * 0.66, h * 0.69), g.stroke();
  (g.lineWidth = 2), (g.fillStyle = '#2d2522'); for (const x of [0.18, 0.82]) g.beginPath(), g.moveTo(w * (x - 0.13), h * 0.46), g.lineTo(w * x, h * 0.2), g.lineTo(w * (x + 0.13), h * 0.46), g.stroke(), g.beginPath(), g.arc(w * x, h * 0.46, w * 0.13, 0, Math.PI), g.fill();
  (g.strokeStyle = '#efe6d6'), (g.lineWidth = 6), g.setLineDash([7, 4]), g.beginPath(), g.arc(w / 2, h * 0.62, w * 0.4, 0.3, Math.PI - 0.3), g.stroke(), g.setLineDash([]);
};
const bays = { E: [[0.5, 2], [2.3, 3.8], [6.1, 7.6], [7.9, 9.4]], S: [[4, 7]] };
const tall = [['E', 2.2], ['E', 4.55], ['E', 6.9], ['S', 1.6], ['S', 5.3], ['S', 9.4]];
const bakery = {
  name: 'solonos-sina bakery', at: AT, seed: 28114, levels: 2, gf: 4.6, fh: 5.6, back: 0, first: 9, sun: true, paint: FLAME, slab: [0.2, IVORY],
  ring: [[18.1, -3.6, 0], [23.2, 4.1, 0], [12.5, 12.7, 1], [7, 4.3, 1]],
  frames: { E: { wall: 2 }, S: { wall: 3 } },
  panes: [],
  storeys: { 2: [[10.04, 'blind']], 3: [[13.62, 'blind']] },
  plain: [['E', 0, null, -0.8, 4.6, 0, FLAME], ['S', 0, null, -0.8, 4.6, 0, FLAME]],
  boxes: [
    ...tall.flatMap(([f, u]) => [[f, u - 0.3, u + 1.5, 4.9, 7.95, 0, 0.07, IVORY], [f, u - 0.42, u + 1.62, 7.95, 8.2, 0, 0.28, IVORY]]),
    ...[['E', 10.04], ['S', 13.62]].flatMap(([f, w]) => [[f, 0, w, 4.15, 4.4, 0, 0.2, IVORY], [f, 0, w, 8.55, 8.7, 0, 0.12, IVORY], [f, 0, w, 9.75, 10, 0, 0.35, IVORY], [f, 0, w, 10, 10.22, 0, 0.6, 0xa5583a]]),
    ...[[0, 0.45], [2.04, 2.26], [3.84, 4.16], [5.74, 6.06], [7.64, 7.86], [9.44, 10.04]].map(([a, z]) => ['E', a, z, -0.8, 0.75, 0, 0.1, MARBLED]), ...[[0, 0.6], [3.2, 3.9], [7.1, 8.6], [11.8, 13.62]].map(([a, z]) => ['S', a, z, -0.8, 0.75, 0, 0.1, MARBLED]),
    ...[2.09, 3.92, 5.82, 7.69].map((u) => ['E', u, u + 0.13, 2.3, 3, 0, 0.14, 0xd9d4c9]), ['S', 12.2, 12.35, 2.3, 3, 0, 0.14, 0xd9d4c9],
    ['E', 1.5, 8.6, 4.45, 4.65, 0, 1.15, IVORY], ['S', 3.4, 8.4, 4.45, 4.65, 0, 1.15, IVORY], ...[1.8, 3.9, 6, 8.1].map((u) => ['E', u, u + 0.25, 3.95, 4.45, 0, 0.8, IVORY]), ...[3.7, 5.8, 7.9].map((u) => ['S', u, u + 0.25, 3.95, 4.45, 0, 0.8, IVORY]),
    ['S', 7.7, 7.82, -0.3, 9.75, 0, 0.13, 0xc9692f], ...[0.6, 1.5, 4.6, 5.3, 8.5, 9.2].map((u) => ['E', u, u + 0.35, 9, 9.35, 0, 0.03, 0x3a2620]), ...[1, 2, 8, 9, 12.6].map((u) => ['S', u, u + 0.35, 9, 9.35, 0, 0.03, 0x3a2620]),
  ],
  rails: [['E', 1.55, 8.55, 4.65, 1, 1.08, 'ornate', 0x2a2624], ['S', 3.45, 8.35, 4.65, 1, 1.08, 'ornate', 0x2a2624]],
  cloths: [...bays.E.map(([a, z]) => ['E', a, z, 3.75, 0.45, 1.45, 0x141212]), ['S', 4, 7, 3.75, 0.5, 1.45, 0x141212], ['S', 0.7, 3.1, 3.75, 0.7, 1.2, 0x141212]],
  boards: [
    ...tall.map(([f, u]) => [f, u, u + 1.2, 5, 7.7, 0.1, 'sash']), ...bays.E.map(([a, z]) => ['E', a, z, 0.05, 3.7, 0.05, 'vitrine', 0.25]), ['S', 4, 5.48, 0.05, 3.7, 0.05, 'vitrine', 0.25], ['S', 5.52, 7, 0.05, 3.7, 0.05, 'vitrine', 0.25], ['S', 0.7, 3.1, 0.05, 3.7, 0.05, 'shutter'],
    ['E', 4.2, 5.7, 0.05, 2.4, 0.05, 'entrance', 0.4], ['E', 4.15, 5.75, 2.4, 3.8, 0.12, 'lattice', 0.2], ['S', 8.7, 11.7, 0.05, 2.2, 0.05, 'entrance', 0.4], ['S', 8.65, 11.75, 2.2, 3.85, 0.12, 'lattice', 0.2],
    ['E', 2, 4.3, 8.95, 9.45, 0.05, 'alma'], ['E', 5.9, 8.2, 8.95, 9.45, 0.05, 'mater'], ['S', 2.8, 5.1, 8.95, 9.45, 0.05, 'alma'], ['S', 5.5, 7.6, 8.95, 9.45, 0.05, 'mater'], ['S', 2.4, 8.2, 8.24, 8.52, 0.05, 'study'],
    ['S', 11.7, 13.2, 5.8, 8, 0.05, 'scales'], ['S', 12.65, 13.4, 2.55, 3.05, 0.05, 'sina'], ['S', 0.75, 3.05, 2.25, 2.5, 0.75, 'coffee', 0.2],
  ],
  pictures: {
    sash: [130, 240, sash], vitrine: [170, 390, vitrine], entrance: [230, 340, entrance], lattice: [240, 190, LATTICE], shutter: [200, 290, shutter], alma: letters('ALMA', 200, 44), mater: letters('MATER', 200, 44), study: letters('ΝΟΜΙΚΟ ΣΠΟΥΔΑΣΤΗΡΙΟ', 440, 22, 'plain'), scales: [130, 190, scales],
    sina: plate(98, 65, '#1f4a94', [['ΟΔΟΣ', 0.2, 'plain', 13, '#f2f2f2'], ['ΣΙΝΑ', 0.5, 'plain', 24, '#f2f2f2'], ['SINA', 0.82, 'plain', 14, '#f2f2f2']]), coffee: plate(240, 26, '#1b1919', [['COFFEE', 0.54, 'plain', 20, '#ece6da']]),
  },
  glows: [['E', 5, 1.2, 3.2, 2.4, 1.9, 1], ['S', 10.2, 1.2, 3, 2.4, 1.9, 1]],
  // the tree is dark red and thin in the photograph: a mulberry, bare in winter, comes nearest
  street: [...[3.7, 6, 8.4].map((u) => ['bollard', 'E', u, 1.6]), ['mulberry', 'S', 5, 1.4, 0.4]],
};

const METAL = 0x6f7073, PANEL = 0x8b8c8f;
const grey = {
  name: 'solonos-sina metal', at: AT, seed: 28099, levels: 4, gf: 4.7, fh: 3, back: 0, first: 9, sun: true, paint: METAL, slab: [0.2, PANEL],
  ring: [[12.5, 12.7, 0], [27.9, 1, 2], [34.4, 11.2, 2], [18.5, 21.8, 1]],
  frames: { E: { wall: 3 }, I: { wall: 3, from: [0.5, -4.6], to: [10.9, -4.6] }, I1: { wall: 3, from: [0.5, 0], to: [0.5, -4.6] }, I2: { wall: 3, from: [10.4, -4.6], to: [10.4, 0] } },
  storeys: { 3: [[10.91, 'blind']] },
  plain: [['I', 0, null, -0.8, 4.7, 0, 0x4a484a], ['I1', 0, null, -0.8, 4.7, 0, 0x3b3b3d], ['I2', 0, null, -0.8, 4.7, 0, 0x8a8788]],
  panes: [['I', 0.1, 3.7, 0.1, 3.7, 0.05, BIG, PHARMACY, 3], ['I', 6, 9.4, 0.1, 2.7, 0.05, BIG, SMALL, 2], ...[1, 2, 3].map((k) => ['E', 0.4, 10.5, 2.9 + 3 * k, 4.4 + 3 * k, 0.05, BIG, OFFICE, 7, k])],
  boxes: [
    ['E', 0, 0.5, -0.8, 4.7, -0.6, 0, METAL], ['E', 10.4, 10.91, -0.8, 4.7, -0.6, 0, PANEL],
    ...[0, 1, 2, 3].flatMap((k) => [['E', 0, 10.91, 4.55 + 3 * k, (k < 3 ? 5.85 : 5.2) + 3 * k, 0, 0.3, k % 2 ? PANEL : 0x7f8083], ...(k < 3 ? [0.6, 4.1, 7.6].map((u) => ['E', u + 0.7 * k, u + 1 + 0.7 * k, 4.75 + 3 * k, 5.7 + 3 * k, 0.3, 0.42, 0x4c4d50]) : [])]),
    ...[1.8, 5.6, 8.7].map((u, k) => ['E', u, u + 0.85, 8.95 + 3 * (k % 2), 9.5 + 3 * (k % 2), 0.05, 0.5, 0xd6d6d1]), ['I', 4.2, 5.6, -0.8, 3, 0, 0.05, 0x242324],
  ],
  floors: [['E', [[0, 0], [10.91, 0], [10.91, -4.65], [0, -4.65]], 4.68, false, 0x57575a]],
  boards: [['I', 0.1, 3.7, 3.72, 4.3, 0.08, 'chemist', 0.8], ['I', 5.8, 9.5, 2.95, 3.7, 0.08, 'belle', 0.1], ['E', 0.05, 0.45, 2.7, 4.2, 0.05, 'strip', 0.7], ['I2', 0.8, 1.7, 1.2, 1.8, 0.05, 'paper']],
  pictures: {
    chemist: [360, 58, (g, w, h) => { ground(g, w, h, '#1b2420'), (g.fillStyle = '#3fe08a'); for (let k = 0; k < 4; k++) g.fillRect(w * 0.04 * k, 6 + k * 14, w * 0.3, 3), g.fillRect(w * (0.62 + 0.04 * k), 6 + k * 14, w * 0.24, 3); says(g, 'ΦΑΡΜΑΚΕΙΟ', w / 2, h * 0.54, w * 0.4, 'plain', 22, '#7ff2b4'); }],
    belle: plate(370, 75, '#77736f', [['BELLE EPOQUE', 0.52, 'slab', 38, '#2b2625']]), strip: [40, 150, (g, w, h) => { ground(g, w, h, '#14402c'), (g.fillStyle = '#4fe08a'), g.fillRect(15, 45, 10, 40), g.fillRect(3, 60, 34, 10); }], paper: plate(90, 60, '#e4e1da', [['• • • • •', 0.4, 'plain', 14, '#6b6763'], ['• • •', 0.7, 'plain', 14, '#6b6763']]),
  },
  glows: [['I', 1.9, 1, 3, 2.6, 2.2, 1.1]],
  street: [1.2, 3.7, 6.2, 8.8].map((u) => ['bollard', 'E', u, 1.6]),
};

// Its neighbour on Σόλωνος, with the big awning that hangs into the view of whoever comes down to the crossing.
const awning = {
  name: 'solonos-sina awning', at: AT, seed: 25307, levels: 5, gf: 4.2, fh: 2.95, back: 1, first: 1, sun: true, paint: 0xe6d9bf, slab: [0.26, 0xddd5c6], worn: 0.15,
  flats: { rail: 'bars', iron: 0xd6d4ce, cloth: false },
  ring: [[-10.1, -25.7, 0], [2.1, -33.6, 2], [7, -26, 0], [5, -24.3, 0], [5.6, -23.3, 0], [-3.9, -16.1, 1]],
  frames: { W: { wall: 5 }, I: { wall: 5, from: [0, -2.4], to: [11.4, -2.4] }, I1: { wall: 5, from: [0, 0], to: [0, -2.4] }, I2: { wall: 5, from: [11.4, -2.4], to: [11.4, 0] } },
  storeys: { 5: [[3.4, 'flats'], [7.4, 'blind', { tint: 0xf0ebdf }], [11.43, 'flats']] },
  plain: [['I', 0, null, -0.8, 4.2, 0, 0x4a4440], ['I1', 0, null, -0.8, 4.2, 0, 0x6d665e], ['I2', 0, null, -0.8, 4.2, 0, 0x6d665e]],
  panes: [['I', 3.4, 6, 0.1, 3, 0.05, BIG, SMALL, 2], ['I', 6.7, 11, 0.1, 3.4, 0.05, BIG, CAFE, 3], ...[1, 2, 3].map((k) => ['W', 4, 6.9, 1.27 + 2.95 * k, 4.18 + 2.95 * k, 0.04, WINDOW, 0, 1, k])],
  boxes: [...[0, 3, 6.2, 10.75].map((u) => ['W', u, u + 0.55, -0.8, 4.2, -0.6, 0, MARBLE]), ['W', 0, 11.43, 3.85, 4.2, -0.4, 0, 0xddd5c6]],
  floors: [['W', [[0, 0], [11.4, 0], [11.4, -2.45], [0, -2.45]], 4.17, false, 0x9d9484]],
  cloths: [['W', 6.6, 11, 3.75, 1.9, 1.7, 0xc98a45]],
  boards: [['I', 0.6, 3, 0.05, 3.6, 0.06, 'red', 0.1]],
  pictures: { red: [220, 325, (g, w, h) => { ground(g, w, h, '#a8361f'); (g.fillStyle = '#4a1610'); for (const [y, a] of [[0.1, 0.6], [0.16, 0.5]]) for (let x = 0.12; x < a; x += 0.09) g.fillRect(w * x, h * y, w * 0.06, h * 0.03); for (let k = 0; k < 4; k++) (g.fillStyle = '#e3d5c6'), g.beginPath(), g.arc(w * (0.17 + 0.22 * k), h * 0.62, w * 0.09, Math.PI, 0), g.fill(), g.fillRect(w * (0.08 + 0.22 * k), h * 0.62, w * 0.18, h * 0.3), (g.fillStyle = '#a8361f'), g.fillRect(w * (0.1 + 0.22 * k), h * 0.64, w * 0.14, h * 0.26); }] },
  glows: [['W', 8.8, 0.3, 2.8, 2.6, 1.7, 1]],
};

// Beside the telephone company; the map has seven storeys here, the photograph (577056936697830) a low house with a pergola.
const CONCRETE = 0x9d9b96;
const grid = (dark) => (g, w, h) => { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, dark ? '#59605f' : '#a9b7bf'), f.addColorStop(1, dark ? '#2f3435' : '#5f6d75'), (g.fillStyle = f), g.fillRect(0, 0, w, h), (g.fillStyle = '#c4c3bf'); for (const x of [0, 0.27, 0.69, 0.965]) g.fillRect(w * x, 0, w * 0.035, h); for (const y of [0, 0.38, 0.72, 0.96]) g.fillRect(0, h * y, w, h * 0.04); };
const spaces = {
  name: 'solonos-sina spaces', at: AT, seed: 12451, levels: 3, gf: 4.2, fh: 5.3, back: 0, first: 9, sun: true, paint: CONCRETE, slab: [0.2, 0xb0aea8], worn: 0.2,
  ring: [[7, 43.5, 2], [4.7, 39.9, 2], [-6.2, 46.8, 2], [-7.9, 44.2, 2], [-6.8, 43.5, 2], [-14.1, 32.9, 2], [-3.3, 26.2, 2], [-5.1, 23.4, 0], [5.7, 16.5, 1], [18.4, 36.2, 0]],
  frames: { E: { wall: 8 }, I: { wall: 8, from: [0, -1.6], to: [23.4, -1.6] }, I1: { wall: 8, from: [0, 0], to: [0, -1.6] }, I2: { wall: 8, from: [23.4, -1.6], to: [23.4, 0] } },
  storeys: { 8: [[23.47, 'blind']] },
  plain: [['I', 0, null, -0.8, 4.2, 0, 0x7d7a75], ['I1', 0, null, -0.8, 4.2, 0, CONCRETE], ['I2', 0, null, -0.8, 4.2, 0, CONCRETE]],
  panes: [['I', 20.4, 22.4, 0.2, 2.8, 0.05, DOOR]],
  boxes: [
    ['E', 0, 2.4, -0.8, 4.2, -1.6, 0, CONCRETE], ['E', 6, 19.4, -0.8, 4.2, -1.6, 0, CONCRETE], ['E', 23, 23.45, -0.8, 4.2, -1.6, 0, CONCRETE], ['E', 0, 23.47, 3.7, 4.2, -1.5, 0.02, CONCRETE],
    ['E', 7, 8.8, 0.1, 0.5, 0, 0.04, 0x4c4a47], ['E', 16.6, 18.4, 0.1, 0.5, 0, 0.04, 0x4c4a47], ['E', 6.2, 9.8, 8.1, 8.5, 0, 0.04, 0x77746f], ['E', 14, 17.8, 8.1, 8.5, 0, 0.04, 0x77746f],
    ['E', 0, 23.47, 14.6, 15, -0.3, 0.12, 0xb0aea8], ['E', 1.5, 22, 15.9, 16.1, -0.5, -0.3, 0xb0aea8], ...[1.5, 5.6, 9.7, 13.8, 17.9, 21.8].map((u) => ['E', u, u + 0.2, 14.9, 15.9, -0.5, -0.3, 0xb0aea8]),
  ],
  floors: [['E', [[0, 0], [23.4, 0], [23.4, -1.65], [0, -1.65]], 4.17, false, 0x8a8782]],
  boards: [
    ...[2.9, 6.5, 14.3, 18.3].map((u) => ['E', u, u + 3.2, 5.3, 7.5, 0.06, 'dim']), ['E', 10.4, 13.6, 4.8, 7.6, 0.06, 'dim'], ...[2.2, 5.9, 9.8, 13.8, 18].map((u) => ['E', u, u + 3.4, 9.7, 12.8, 0.06, 'bright']),
    ...[7.2, 11, 14.8].map((u) => ['E', u, u + 3.3, 1.2, 3.4, 0.06, 'dim']), ['E', 10.1, 13.7, 7.95, 8.65, 0.07, 'name'],
  ],
  pictures: { dim: [240, 175, grid(true)], bright: [240, 220, grid(false)], name: plate(360, 70, '#8f8d88', [['SPACES.', 0.54, 'plain', 56, '#e9e8e4']]) },
  street: [1.5, 4, 6.5, 9, 11.5, 14, 16.5, 19].map((u) => ['bollard', 'E', u, 1.6]),
};

/**
 * A house stands on the mean height of the ground at the corners of its ring, and both streets are steep here: what was measured from the pavement before a front has to be moved by the difference.
 * The foot of a wall goes further down instead, or daylight shows under it at the lower end.
 */
const onSlope = (p, d) => {
  const y = (v) => (v === -0.8 ? -1.8 : v + d), two = (q) => q.map((v, k) => (k === 3 || k === 4 ? y(v) : v)), one = (at) => (q) => q.map((v, k) => (k === at ? v + d : v));
  return { ...p, gf: p.gf + d, plain: p.plain.map(two), panes: p.panes.map(two), boxes: p.boxes.map(two), boards: p.boards.map(two), floors: (p.floors || []).map(one(2)), rails: (p.rails || []).map(one(3)), cloths: (p.cloths || []).map(one(3)) };
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '18_24': { 15925: onSlope(school, 2.2), 12466: onSlope(telephone, 0.9), 25308: onSlope(cafe, 0), 28114: onSlope(bakery, -0.6), 28099: onSlope(grey, -0.9), 25307: onSlope(awning, -0.8), 12451: onSlope(spaces, 1) } };
