// The ΑΒ Βασιλόπουλος supermarket on Πατησίων. Measured on Mapillary 493255969077399, 664748528069801, 1145557252684767, 372963058168111, 839151177061514 and 809584710433827 (February 2022).
// The real front is some metres longer than the map's: the pillars keep their true spacing from the pharmacy's side, and the bay at the side street is the short one.
import { BIG, DOOR, MARKET, OFFICE, ground, plate, says } from './draw.js';

const GREY = 0x858687, DEEP = 0x58595b, SLATE = 0x43444f, PIPE = 0x8b9994, CYAN = '#1688b4', RED = '#cf2840', BLUE = '#1f74ad';
const round = (g, x, y, w, h, r) => (g.beginPath(), g.roundRect(x, y, w, h, r));

function logo(g, w, h) {
  (g.fillStyle = '#dfe8ee'), round(g, 0, 0, w, h, w * 0.12), g.fill(), (g.fillStyle = BLUE), round(g, w * 0.03, h * 0.03, w * 0.94, h * 0.94, w * 0.1), g.fill();
  (g.strokeStyle = '#eef4f7'), (g.lineJoin = 'round'), (g.lineWidth = w * 0.07);
  g.beginPath(), g.moveTo(w * 0.1, h * 0.86), g.lineTo(w * 0.1, h * 0.62), g.lineTo(w * 0.42, h * 0.12), g.lineTo(w * 0.58, h * 0.12), g.lineTo(w * 0.9, h * 0.62), g.lineTo(w * 0.9, h * 0.86), g.stroke();
  g.beginPath(), g.moveTo(w * 0.1, h * 0.6), g.lineTo(w * 0.4, h * 0.6), g.stroke();
  says(g, 'B', w * 0.6, h * 0.65, w * 0.5, 'plain', h * 0.58, '#eef4f7', 800);
}
// The real letters stand free against the sky; a picture cannot be seen through, so its ground has the pale tone of the sky behind them in the photographs.
function name(g, w, h) {
  ground(g, w, h, '#dfe5e8');
  for (const [text, y, size, col, edge] of [['Βασιλόπουλος', 0.36, 0.62, RED, '#8d1a2c'], ['...και του πουλιού το γάλα!', 0.83, 0.3, BLUE, '#174f78']]) says(g, text, w / 2 + 2, h * y + 2, w * 0.98, 'slab', h * size, edge, 800), says(g, text, w / 2, h * y, w * 0.98, 'slab', h * size, col, 800);
}
function poster(g, w, h) {
  ground(g, w, h, '#c9ccce'), (g.fillStyle = '#e9ebea'), g.fillRect(4, 4, w - 8, h - 8), (g.fillStyle = '#3f97cc'), g.fillRect(4, 4, w - 8, h * 0.16);
  (g.fillStyle = '#cf2c35'), g.fillRect(w * 0.12, h * 0.36, w * 0.5, h * 0.2);
  for (let k = 0; k < 6; k++) (g.fillStyle = ['#b5653a', '#4a6f9c', '#7d8d4c'][k % 3]), g.fillRect(w * (0.12 + 0.27 * (k % 3)), h * (0.62 + 0.16 * (k >> 2)), w * 0.2, h * 0.11);
}
function deal(g, w, h) {
  ground(g, w, h, '#d9d4cb'), (g.fillStyle = '#8d5a3c'), g.beginPath(), g.ellipse(w / 2, h * 0.32, w * 0.34, h * 0.17, 0.2, 0, 7), g.fill(), (g.fillStyle = '#c92c35'), g.fillRect(0, h * 0.58, w, h * 0.42), says(g, '2,35€', w / 2, h * 0.78, w * 0.86, 'plain', h * 0.25, '#f6efec', 800);
}
function tall(g, w, h) {
  ground(g, w, h, '#b9bcbc'), (g.fillStyle = '#2c2422'), g.fillRect(5, 5, w - 10, h - 10), (g.fillStyle = '#7e4a2e'), g.beginPath(), g.ellipse(w * 0.5, h * 0.48, w * 0.34, h * 0.12, 0, 0, 7), g.fill();
  (g.fillStyle = '#d8d2c8'), g.fillRect(w * 0.14, h * 0.1, w * 0.6, h * 0.03), g.fillRect(w * 0.14, h * 0.16, w * 0.45, h * 0.03), (g.fillStyle = '#c8242f'), g.fillRect(5, h * 0.72, w - 10, h * 0.26);
}
function recycle(g, w, h) {
  ground(g, w, h, '#d9dad3'), (g.fillStyle = '#4b8a3a'), g.fillRect(0, h * 0.12, w * 0.4, h * 0.42), g.fillRect(w * 0.74, h * 0.12, w * 0.26, h * 0.42), (g.fillStyle = '#e6ece4'), g.beginPath(), g.arc(w * 0.19, h * 0.3, h * 0.08, 0, 7), g.fill();
  (g.fillStyle = '#20242a'), g.fillRect(w * 0.46, h * 0.2, w * 0.1, h * 0.09), g.beginPath(), g.arc(w * 0.64, h * 0.34, h * 0.045, 0, 7), g.fill(), (g.fillStyle = '#8b8f8e'), g.fillRect(0, h * 0.55, w, 3);
  (g.strokeStyle = '#c23a4c'), (g.lineWidth = 4), g.beginPath(), g.arc(w * 0.4, h * 0.75, h * 0.12, 0, 7), g.stroke(), (g.strokeStyle = '#6d9c34'), g.beginPath(), g.arc(w * 0.84, h * 0.75, h * 0.12, 0, 7), g.stroke();
}
const roller = (g, w, h) => { ground(g, w, h, '#3b3b3d'); (g.fillStyle = '#29292b'); for (let y = 4; y < h; y += 9) g.fillRect(0, y, w, 3); };
const louvre = (g, w, h) => { ground(g, w, h, '#3a3b42'); (g.fillStyle = '#6d6f73'); for (let y = 5; y < h; y += 10) g.fillRect(3, y, w - 6, 4); };
const parking = (g, w, h) => { ground(g, w, h, '#1b5fa6'), says(g, 'P', w / 2, h * 0.17, w, 'plain', h * 0.22, '#eef3f6', 800), (g.fillStyle = '#e4e8ea'), g.fillRect(w * 0.1, h * 0.36, w * 0.8, h * 0.18), (g.fillStyle = CYAN), g.fillRect(0, h * 0.62, w, h * 0.38), (g.fillStyle = '#d8ecf3'); for (const y of [0.7, 0.79, 0.88]) g.fillRect(w * 0.15, h * y, w * 0.7, h * 0.03); };
const hours = (g, w, h) => { ground(g, w, h, CYAN); (g.fillStyle = '#d8ecf3'); for (const y of [0.2, 0.45, 0.7]) g.fillRect(w * 0.12, h * y, w * 0.76, h * 0.1); };

const pillars = [0.02, 3.15, 7.95, 12.35, 16.75, 21.35, 25.55, 30.05];
const uppers = [0, 1, 2, 3].map((k) => 5.1 + 2.5 * k), sides = [0, 1, 2].map((k) => 15.1 + 2.45 * k);
/** Upstairs windows hang in one slate frame whose posts reach below the glass. */
const framed = (f, at, step) => [
  [f, at[0], at.at(-1) + step + 0.35, 6.65, 7, 0, 0.16, SLATE], ...[...at, at.at(-1) + step].map((u) => [f, u, u + 0.35, 5.08, 6.65, 0, 0.16, SLATE]), ...at.map((u) => [f, u + 0.35, u + step, 5.2, 5.32, 0, 0.1, SLATE]),
];
const ring = (f, a, z, y0, y1, t) => [[f, a, z, y1 - t, y1, 0, 0.14, SLATE], [f, a, a + t, y0, y1 - t, 0, 0.14, SLATE], [f, z - t, z, y0, y1 - t, 0, 0.14, SLATE]];

const ab = {
  name: 'patision-h7 ab', at: [73, -4782], seed: 16429, levels: 2, gf: 4.3, fh: 4.4, back: 0, first: 1, paint: GREY, slab: [0.2, GREY],
  ring: [[25.3, -25.2, 1], [22.2, 3.6, 2], [17, 3.3, 0], [0, 2.7, 1], [1.8, -27.9, 1]],
  frames: { B: { wall: 0 }, C: { wall: 1 }, N: { wall: 3 }, L: { wall: 4 }, A: { wall: 3, from: [0.22, -4], to: [30.35, -4] }, end: { wall: 3, from: [30.35, -4], to: [30.35, 0] } },
  storeys: { 0: [[28.97, 'blind']], 1: [[5.17, 'blind']], 3: [[30.65, 'blind']], 4: [[23.65, 'blind']] },
  plain: [['B', 0, null, -0.8, 4.3, 0, GREY], ['C', 0, null, -0.8, 4.3, 0, GREY], ['L', 0, 19.68, -0.8, 4.3, 0, GREY], ['A', 0, null, -0.8, 4.3, 0, DEEP], ['end', 0, null, -0.8, 4.3, 0, DEEP]],
  panes: [
    ...uppers.map((u) => ['N', u + 0.35, u + 2.5, 5.32, 6.65, 0.04, BIG, OFFICE, 1, 1]), ...sides.map((u) => ['L', u + 0.35, u + 2.45, 5.32, 6.65, 0.04, BIG, OFFICE, 1, 1]),
    ['L', 5.95, 8.55, 1.15, 3.75, 0.04, BIG, MARKET],
    ['A', 0.75, 2.45, 0.8, 2.6, 0.05, BIG, MARKET], ['A', 13.6, 14.3, 0.1, 2.6, 0.05, DOOR], ['A', 15.2, 16.9, 0.8, 2.6, 0.05, BIG, MARKET], ['A', 18, 19.4, 0.8, 2.6, 0.05, BIG, MARKET],
    ['A', 21.7, 23.6, 0.05, 2.75, 0.05, BIG, MARKET, 2], ['A', 23.9, 27, 0.05, 2.75, 0.05, BIG, MARKET, 2], ['A', 27.6, 29.8, 0.05, 2.75, 0.05, BIG, MARKET],
  ],
  boxes: [
    ...pillars.flatMap((u) => [['N', u, u + 0.52, 1.15, 3.7, -0.95, 0, GREY], ['N', u - 0.02, u + 0.54, -0.8, 1.15, -0.97, 0.02, SLATE]]),
    ['N', 0, 30.65, 3.65, 4.3, -0.4, 0, GREY], ['L', 19.68, 23.6, 3.65, 4.3, -0.4, 0, GREY],
    ['N', 0, 30.65, 8.7, 8.82, -0.3, 0.05, 0x5f6062], ['L', 0, 23.68, 8.71, 8.81, -0.3, 0.05, 0x5f6062],
    ['N', 0, 30.65, 4.52, 4.57, 0, 0.03, DEEP], ['L', 0, 23.68, 4.22, 4.3, 0, 0.05, DEEP], ['L', 0, 23.68, 5, 5.04, 0, 0.03, DEEP],
    ...framed('N', uppers, 2.5), ...framed('L', sides, 2.45), ...framed('N', [24, 25.75], 1.75),
    ...ring('L', 5.6, 8.9, 0.8, 4.1, 0.35), ['L', 5.6, 8.9, 0.8, 1.15, 0, 0.135, SLATE], ...ring('L', 0.3, 3.4, -0.8, 4.05, 0.38),
    ['L', 0.2, 3.5, 4.5, 4.56, 0, 1, 0x4d4c4b],
    ['L', 4, 4.65, 3.1, 8.95, 0, 0.6, 0xb5b4ab], ['L', 4.65, 5.3, 2.95, 3.3, 0.05, 0.55, 0x55585b],
    ['N', 3.3, 3.42, 0, 8.7, 0.03, 0.15, PIPE], ['N', 17, 17.12, 0, 8.7, 0.03, 0.15, PIPE],
    ['A', 23.8, 27.2, 2.75, 2.95, 0, 0.12, 0x1688b4], ['N', 5.6, 8.2, -0.3, 2.5, -2.9, -1.9, 0xd9dad3], ['N', 5.5, 8.3, 2.5, 2.62, -3, -1.75, 0xc6c9c0],
    ...[0.5, 2.7, 15, 17.1, 17.85, 19.4].map((u) => ['A', u, u + 0.2, 0.6, 2.8, 0, 0.1, SLATE]),
    // what holds the sign on the roof, and the bare masts beside it
    ...[8.9, 12, 15.5, 19, 22.5, 25.8].map((u) => ['N', u, u + 0.09, 8.7, 11.9, -1.75, -1.65, 0x77797a]), ['N', 8.9, 25.9, 9.6, 9.68, -1.7, -1.62, 0x77797a], ['N', 8.9, 25.9, 11.2, 11.28, -1.7, -1.62, 0x77797a],
    ...[4.7, 5.8, 6.9, 8.1].map((u) => ['N', u, u + 0.07, 8.7, 14.2, -1.8, -1.73, 0x9a9c9c]),
    ['L', 19.9, 23.2, 8.95, 12.25, -0.35, -0.12, 0xdfe8ee], ['N', 8.7, 12.3, 9.15, 12.75, -1.72, -1.52, 0xdfe8ee],
  ],
  floors: [['N', [[0, 0], [30.6, 0], [30.6, -4.05], [0.22, -4.05]], 4.28, false, 0x5d5c5b]],
  boards: [
    ['N', 8.7, 12.3, 9.15, 12.75, -1.5, 'logo', 0.6], ['N', 13.2, 26.2, 9.2, 12.3, -1.5, 'name', 0.6], ['L', 19.9, 23.2, 8.95, 12.25, -0.1, 'logo', 0.6],
    ['N', 24.37, 25.73, 5.32, 6.63, 0.05, 'louvre'], ['N', 26.12, 27.48, 5.32, 6.63, 0.05, 'louvre'],
    ['L', 0.69, 3.01, -0.2, 3.66, 0.05, 'roller'], ['L', 1.05, 2.65, 3.1, 3.42, 0.1, 'goods', 0.05], ['L', 4.45, 5.3, 2.4, 2.8, 0.06, 'hours'],
    ['L', 6.05, 6.95, 1.6, 3.05, 0.09, 'poster'], ['L', 7.4, 8.35, 1.6, 3.05, 0.09, 'poster'],
    ['A', 24.3, 27, 3.05, 3.6, 0.1, 'small', 0.5], ['A', 0.95, 1.7, 1, 2.3, 0.09, 'deal', 0.1], ['A', 15.7, 16.4, 1, 2.3, 0.09, 'deal', 0.1], ['A', 18.4, 19.1, 1, 2.3, 0.09, 'deal', 0.1],
    ['A', 19.75, 21, 0.4, 2.75, 0.09, 'tall', 0.1], ['A', 3, 3.45, 1.2, 2.6, 0.06, 'parking'], ['A', 17.32, 17.8, 1.2, 2.6, 0.06, 'parking'], ['A', 12.75, 13.4, 1.7, 2.2, 0.06, 'hours'],
    ['N', 5.62, 8.18, 0, 2.48, -1.87, 'recycle', 0.1],
  ],
  pictures: {
    logo: [300, 300, logo], name: [700, 167, name], poster: [120, 190, poster], deal: [84, 156, deal], tall: [140, 262, tall], recycle: [280, 272, recycle], roller: [140, 230, roller], louvre: [130, 126, louvre], parking: [54, 168, parking], hours: [90, 50, hours],
    goods: plate(192, 40, CYAN, [['ΠΑΡΑΛΑΒΗ', 0.3, 'plain', 18, '#eef6f9'], ['εμπορευμάτων', 0.74, 'plain', 16, '#eef6f9']]),
    small: [320, 66, (g, w, h) => { ground(g, w, h, '#4a4d57'), g.save(), g.translate(6, 5), logo(g, 56, 56), g.restore(), says(g, 'Βασιλόπουλος', w * 0.6, h * 0.4, w * 0.7, 'slab', 34, '#d8344a', 800), (g.fillStyle = '#4a9ac8'), g.fillRect(w * 0.3, h * 0.76, w * 0.58, 5); }],
  },
  glows: [['A', 25.5, 1.4, 3.4, 2.6, 2, 1.2], ['A', 17, 1.4, 3, 2.4, 2, 1]],
  street: [['clear', 'N', -1.5, 2.2, 1.5, 'tree'], ['mulberry', 'N', 7.4, 2.4, 1.5], ['mulberry', 'N', 13.1, 2.4, 1.5]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '18_7': { 16429: ab } };
