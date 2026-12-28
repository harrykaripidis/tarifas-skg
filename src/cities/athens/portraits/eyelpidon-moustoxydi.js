// Ευελπίδων with Ανδρέα Μουστοξύδη and Παξών. Measured on Mapillary 105219262252621, 628977368465695 and 207618791587931 (July 2022), 434420831970425 (April 2022),
// and on 1515675108903079 and 158149983519454 (August 2022) for the whole shape and the trees. See src/world/portrait.js for what the numbers are.
// The map takes 27930 for a low old house; the photographs have a block of six storeys there. They also show both fronts about five metres
// behind the map's line, so lengths here are the photographs' stretched to the map's walls, and the trees are counted from the kerb.
import { BIG, CAFE, DOOR, OFFICE, SHOP, SMALL, ground, says } from './draw.js';

const AT = [519, -2269];
const GF = 5.2, FH = 3.05, FLOORS = [0, 1, 2, 3, 4].map((k) => GF + FH * k);
const WHEEL = ['#d8412f', '#e98a2c', '#e8c53a', '#5fa64a', '#2f8f86', '#2f62a8', '#6a4a9a', '#b23a6a'];
const wheel = (g, x, y, r) => WHEEL.forEach((col, k) => { const a = (k * Math.PI) / 4, at = (q, turn) => [x + Math.cos(a + turn) * r * q, y + Math.sin(a + turn) * r * q]; (g.fillStyle = col), g.beginPath(), g.moveTo(...at(0.22, 0)), g.quadraticCurveTo(...at(0.75, 0.1), ...at(1, 0.95)), g.quadraticCurveTo(...at(0.6, 0.75), ...at(0.22, 0.5)), g.fill(); });
/** Small print nobody can read from the street or in the photographs. */
const strokes = (g, x, y, w, h, col) => { g.fillStyle = col; for (let k = 0; k < 9; k++) g.fillRect(x + (w * k) / 9, y + (k % 3 === 1 ? h * 0.2 : 0), w / 14, k % 3 === 1 ? h * 0.8 : h); };

const sign = (g, w, h) => { ground(g, w, h, '#eef0ee'), says(g, 'play', w * 0.46, h * 0.5, w * 0.3, 'plain', h * 0.6, '#3b3a78', 800), wheel(g, w * 0.66, h * 0.4, h * 0.32), strokes(g, w * 0.48, h * 0.86, w * 0.08, h * 0.07, '#7a7a9a'); };
const disc = (g, w, h) => { ground(g, w, h, '#e4e7e6'), wheel(g, w * 0.55, h * 0.52, h * 0.38); };
function betting(g, w, h) {
  const m = w / 9.9; ground(g, w, h, '#e9e6df');
  const poster = (x, y, a, b) => { (g.fillStyle = '#4b2a86'), g.fillRect(x, y, a, b), (g.fillStyle = '#c9b6ee'), g.fillRect(x + a * 0.12, y + b * 0.12, a * 0.7, b * 0.12), g.fillRect(x + a * 0.12, y + b * 0.32, a * 0.5, b * 0.1), (g.fillStyle = '#d8579a'), g.fillRect(x + a * 0.15, y + b * 0.6, a * 0.65, b * 0.22); };
  const glass = (u, wide) => { (g.fillStyle = '#23262c'), g.fillRect(u * m, h * 0.05, wide * m, h * 0.9), (g.fillStyle = 'rgba(190,205,215,.14)'), g.fillRect((u + wide * 0.6) * m, h * 0.05, wide * m * 0.2, h * 0.9), (g.strokeStyle = '#b9bbbd'), (g.lineWidth = 4), g.strokeRect(u * m, h * 0.05, wide * m, h * 0.9); };
  glass(0.05, 2.15), wheel(g, 1.1 * m, h * 0.25, h * 0.14), poster(0.55 * m, h * 0.45, 1.15 * m, h * 0.42);
  glass(3, 2.15), poster(4.05 * m, h * 0.2, 0.9 * m, h * 0.28), poster(4.05 * m, h * 0.54, 0.9 * m, h * 0.26), (g.fillStyle = '#4b2a86'), g.fillRect(3.05 * m, h * 0.85, 2.05 * m, h * 0.09);
  glass(5.4, 0.9), glass(6.3, 0.9), poster(5.6 * m, h * 0.3, 0.5 * m, h * 0.3), poster(6.5 * m, h * 0.3, 0.5 * m, h * 0.3);
  (g.fillStyle = '#f3f4f2'), g.fillRect(7.5 * m, h * 0.03, 2.35 * m, h * 0.94), wheel(g, 8.7 * m, h * 0.5, h * 0.36);
}
function mobili(g, w, h) { ground(g, w, h, '#b3b0a9'), says(g, 'GK MOBILI', w * 0.3, h * 0.5, w * 0.42, 'plain', h * 0.5, '#8a5416', 700), says(g, 'BY', w * 0.56, h * 0.58, w * 0.05, 'plain', h * 0.24, '#a8742c'), strokes(g, w * 0.61, h * 0.46, w * 0.29, h * 0.22, '#a8742c'); }
/** The furniture shop has whole sheets of dark glass, which the panes of the game would cut up small. */
const sheets = (n) => (g, w, h) => {
  const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#5d6d78'), f.addColorStop(0.5, '#2c3338'), f.addColorStop(1, '#3f4a4e'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = 'rgba(225,225,215,.3)'), g.fillRect(w * 0.08, h * 0.72, w * 0.26, h * 0.16), g.fillRect(w * 0.6, h * 0.68, w * 0.3, h * 0.2);
  (g.fillStyle = '#a9aaa6'); for (let k = 0; k <= n; k++) g.fillRect((w * k) / n - 2, 0, 4, h); g.fillRect(0, 0, w, 4), g.fillRect(0, h - 4, w, 4);
};
const shutter = (g, w, h) => { ground(g, w, h, '#7a4a42'); (g.fillStyle = '#5d3630'); for (let y = 4; y < h; y += 6) g.fillRect(0, y, w, 2); (g.strokeStyle = '#d9d4ca'), (g.lineWidth = 6), g.strokeRect(0, 0, w, h); };

function salon(g, w, h) {
  ground(g, w, h, '#2b2c2e'), (g.fillStyle = '#5b6a70'), g.fillRect(w * 0.03, h * 0.12, w * 0.94, h * 0.24), (g.fillStyle = '#111214'), g.fillRect(w * 0.03, h * 0.36, w * 0.94, h * 0.1);
  says(g, 'alter', w * 0.32, h * 0.405, w * 0.34, 'plain', h * 0.07, '#3fd04a', 800), strokes(g, w * 0.54, h * 0.385, w * 0.2, h * 0.045, '#e8ebe8');
  (g.fillStyle = '#75878a'), g.fillRect(w * 0.03, h * 0.47, w * 0.94, h * 0.12), (g.fillStyle = '#3a4245'), g.fillRect(w * 0.03, h * 0.6, w * 0.94, h * 0.38);
  (g.fillStyle = '#a9adad'); for (let y = h * 0.62; y < h * 0.97; y += 11) g.fillRect(w * 0.03, y, w * 0.94, 2); for (const x of [0.03, 0.34, 0.66, 0.95]) g.fillRect(w * x, h * 0.59, 5, h * 0.4);
  (g.fillStyle = '#eceae4'), g.fillRect(w * 0.7, h * 0.66, w * 0.18, h * 0.09), g.fillRect(w * 0.12, h * 0.85, w * 0.08, h * 0.1);
}
function yachts(g, w, h) {
  ground(g, w, h, '#7f9098'), (g.fillStyle = '#a9bdc6'), g.fillRect(0, 0, w, h * 0.12), (g.fillStyle = '#59666c'), g.fillRect(w * 0.26, h * 0.14, w * 0.48, h * 0.25), (g.fillStyle = '#d9d6cd');
  for (const x of [0.26, 0.42, 0.58, 0.73]) g.fillRect(w * x, h * 0.14, 6, h * 0.25); g.fillRect(w * 0.26, h * 0.13, w * 0.48, 5);
  (g.fillStyle = '#b5b3ab'), g.fillRect(0, h * 0.4, w, h * 0.19); strokes(g, w * 0.06, h * 0.425, w * 0.25, h * 0.055, '#5a5a57'), says(g, '& YACHTS', w * 0.64, h * 0.455, w * 0.56, 'plain', h * 0.075, '#5a5a57', 800), strokes(g, w * 0.1, h * 0.52, w * 0.24, h * 0.045, '#5a5a57'), says(g, 'THEATRES', w * 0.66, h * 0.545, w * 0.52, 'plain', h * 0.065, '#5a5a57', 800);
  (g.fillStyle = '#2d3336'), g.fillRect(0, h * 0.6, w, h * 0.4), (g.strokeStyle = '#8b9092'), (g.lineWidth = 1.5), g.beginPath(); const s = h * 0.4; for (let x = -s; x < w; x += 15) g.moveTo(x, h * 0.6), g.lineTo(x + s, h), g.moveTo(x + s, h * 0.6), g.lineTo(x, h); g.stroke();
  (g.fillStyle = '#dcdad2'), g.fillRect(w * 0.28, h * 0.61, w * 0.42, h * 0.035); (g.strokeStyle = '#c9c4b8'), (g.lineWidth = 8), g.strokeRect(0, 0, w, h);
}

const WHITE = 0xe4dfd5, MARBLE = 0xddd6c9, GREY = 0x85807a, RAIL = 0xc9c1b4;
const mobiliHouse = {
  name: 'eyelpidon-moustoxydi mobili', at: AT, seed: 27930, levels: 6, gf: GF, fh: FH, back: 0, first: 1, sun: true, paint: WHITE, slab: [0.4, 0xe2dccf],
  flats: { rail: 'bars', iron: RAIL, cloth: false },
  ring: [[-24.8, -36.9, 0], [-2.1, -42.9, 1], [2.5, -26.9, 1], [-20.3, -20.5, 0]],
  frames: { S: { wall: 1 }, N: { wall: 2 } },
  storeys: { 1: [[3.5, 'blind'], [16.67, 'flats']], 2: [[2.7, 'blind'], [19.3, 'flats'], [23.66, 'blind']] },
  plain: [['N', 0, null, -0.8, GF, 0, MARBLE], ['S', 0, 3.2, -0.8, GF, 0, GREY], ['S', 3.2, null, -0.8, GF, 0, 0x6b6560]],
  panes: [
    ['N', 12, 14.8, 3.7, 5, 0.04, BIG, OFFICE, 2], ['N', 11.9, 13.5, 0.4, 2.7, 0.04, SHOP, SMALL],
    ['S', 3.3, 6, 0.1, 2.6, 0.04, BIG, SMALL], ['S', 6.6, 10, 0.1, 4.6, 0.04, BIG, SMALL, 2], ['S', 10.7, 13.2, 0.1, 3, 0.04, BIG, SMALL], ['S', 13.8, 16, 0, 2.7, 0.04, DOOR],
  ],
  boxes: [
    ['N', 0, 15, 2.95, 3.55, 0, 1, WHITE], ['N', 15.5, 22.4, 2.33, 3.27, 0, 0.1, 0xb3b0a9], ['S', 0.6, 2.5, 2.33, 3.27, 0, 0.1, 0xb3b0a9], ['N', 13.6, 14.7, -0.2, 2.8, 0, 0.06, 0x7a3024],
    ...[0.1, 0.35, 0.6, 0.85].map((u) => ['N', u, u + 0.1, -0.8, 2.95, 0, 0.9, WHITE]), ['N', 15, 15.45, -0.8, GF, 0, 0.12, MARBLE], ['N', 22.45, 23.66, -0.8, GF, 0, 0.08, GREY], ['S', 2.6, 3.2, -0.8, GF, 0, 0.12, GREY], ['S', 6.05, 6.55, -0.8, GF, 0, 0.12, GREY],
    ['S', 3.3, 6, 3.1, 4.7, 0, 0.05, 0xb9a583], ['N', 4, 11, -0.3, 0.05, 0.06, 0.8, 0xcfc8ba],
    ['N', 2.5, 19.4, 20.45, 20.8, 0, 1.5, 0xe2dccf], ['S', 3.5, 16.67, 20.45, 20.8, 0, 1.3, 0xe2dccf],
  ],
  rails: [['N', 2.55, 19.35, 20.8, 1, 1.45, 'bars', RAIL], ['S', 3.55, 16.6, 20.8, 1, 1.25, 'bars', RAIL], ['N', 19.5, 23.6, 20.5, 0.9, -0.1, 'bars', RAIL], ['N', 0, 2.4, 20.5, 0.9, -0.1, 'bars', RAIL]],
  boards: [
    ['N', 15.5, 22.4, 3.28, 5, 0.05, 'eyelpidon-glass', 0.1], ['N', 15.5, 22.4, 0.05, 2.32, 0.05, 'eyelpidon-glass', 0.15], ['S', 0.6, 2.5, 3.28, 5, 0.05, 'eyelpidon-pane', 0.1], ['S', 0.6, 2.5, 0.05, 2.32, 0.05, 'eyelpidon-pane', 0.15],
    ['N', 4.1, 11.1, 3.7, 5.05, 0.05, 'eyelpidon-play', 0.15], ['N', 1.1, 3.4, 3.7, 5.05, 0.05, 'eyelpidon-disc', 0.1], ['N', 7, 10, 2.98, 3.52, 1.03, 'eyelpidon-play', 0.3], ['N', 1.1, 11, 0.06, 2.93, 0.05, 'eyelpidon-betting', 0.2], ['N', 15.5, 22.4, 2.35, 3.25, 0.12, 'eyelpidon-mobili', 0.1],
    ...FLOORS.flatMap((y) => [['N', 1.05, 2.35, y + 0.95, y + 2.25, 0.05, 'eyelpidon-shutter'], ['N', 20.5, 21.9, y + 0.95, y + 2.25, 0.05, 'eyelpidon-shutter']]),
  ],
  pictures: { 'eyelpidon-play': [540, 104, sign], 'eyelpidon-disc': [200, 118, disc], 'eyelpidon-betting': [700, 203, betting], 'eyelpidon-mobili': [690, 90, mobili], 'eyelpidon-glass': [480, 140, sheets(4)], 'eyelpidon-pane': [140, 140, sheets(1)], 'eyelpidon-shutter': [80, 80, shutter] },
  glows: [['N', 7, 1.3, 3.4, 2.8, 2, 1.3], ['N', 19, 1.3, 3.2, 2.4, 1.8, 1]],
  street: [
    ['clear', 'N', 1.6, 10.1, 3, 'tree'], ['mulberry', 'N', 10.8, 8.9, 0.8], ['mulberry', 'N', 3, 9.2, 0.9], ['planter', 'N', 9.3, 4.4], ['planter', 'N', 15.2, 2],
  ],
};

const SAND = 0xe3cfa6, EDGE = 0xe6decf, ORANGE = 0xd98f2e;
const terraces = {
  name: 'eyelpidon-moustoxydi terraces', at: AT, seed: 27932, levels: 6, gf: GF, fh: FH, back: 0, first: 1, sun: true, paint: SAND, slab: [0.45, EDGE],
  flats: { rail: 'wall', iron: 0x4b4a4e, cloth: false },
  ring: [[-33.7, -37.3, 2], [-33, -34.9, 2], [-24.8, -36.9, 0], [-20.3, -20.5, 1], [-43.9, -14.3, 1], [-49, -33.2, 0]],
  frames: { E: { wall: 3 }, P: { wall: 4 } },
  storeys: { 3: [[8.7, 'flats'], [9.2, 'blind'], [15.6, 'flats'], [17, 'blind'], [23, 'flats'], [24.45, 'blind']] },
  plain: [['E', 0, null, -0.8, GF, 0, 0xd8cbb0], ['P', 0, null, -0.8, GF, 0, 0xd8cbb0]],
  panes: [['E', 0.8, 5.2, 0.1, 3, 0.04, BIG, CAFE, 2], ['E', 5.9, 10.6, 0.1, 3, 0.04, BIG, CAFE, 2], ['E', 16.6, 17.5, 0, 4.6, 0.04, DOOR], ['P', 1, 6, 0.1, 3, 0.04, BIG, SMALL, 2], ['P', 7, 12, 0.1, 3, 0.04, BIG, SMALL, 2], ['P', 14, 18.6, 0.1, 3, 0.04, BIG, SMALL, 2]],
  boxes: [
    ...[0.1, 5.3, 10.9, 15.7, 22.7].map((u) => ['E', u, u + 0.55, -0.8, GF, 0, 0.25, EDGE]), ['E', 23.8, 24.4, -0.8, GF, 0, 0.25, EDGE],
    ['E', 0, 23.3, 20.45, 21.15, 0, 1.5, EDGE], ['P', 0, 19.55, 20.46, 21.14, 0, 1.2, EDGE],
  ],
  rails: [['E', 0.05, 23.2, 21.15, 0.5, 1.45, 'bars', 0xb9bcbc]],
  cloths: [['E', 0.3, 8.5, 8.08, 1.9, 1.3, ORANGE], ['E', 9.4, 15.4, 8.08, 1.9, 1.2, ORANGE], ['E', 17.2, 22.9, 8.08, 1.6, 0.6, ORANGE], ['E', 0.3, 3.8, 11.13, 1.5, 0.5, ORANGE], ['E', 4.2, 8.4, 11.13, 1.6, 0.7, ORANGE], ['E', 9.4, 15.4, 11.13, 1.6, 0.6, ORANGE]],
  boards: [['E', 11.7, 15.5, 0.03, 5, 0.05, 'eyelpidon-salon', 0.12], ['E', 17.9, 22.5, 0.03, 5, 0.05, 'eyelpidon-yachts']],
  pictures: { 'eyelpidon-salon': [380, 497, salon], 'eyelpidon-yachts': [430, 465, yachts] },
  glows: [['E', 5.5, 1.3, 3, 3.4, 2, 1.1], ['E', 13.6, 1.3, 3, 2, 1.8, 0.9]],
  street: [['clear', 'E', 12, 9, 13, 'tree'], ...[3, 8, 12.8, 17].map((u) => ['mulberry', 'E', u, 9, 0.9]), ['mulberry', 'E', 21.5, 9, 0.7], ...[4.4, 6.2, 8, 9.8].map((u) => ['planter', 'E', u, 4.6]), ['bush', 'E', 7.1, 4.4, 0.6], ['bush', 'E', 9, 4.4, 0.6]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '20_17': { 27930: mobiliHouse }, '19_17': { 27932: terraces } };
