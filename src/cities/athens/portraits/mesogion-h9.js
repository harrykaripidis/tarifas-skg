// Goody's corner on Μεσογείων. Measured on Mapillary 921748048648730, 1196409424163418 and 2623467567957722 (September 2020), and 778661856128373 (August 2020) for the side street.
// The map draws the edge of the balconies: the walls stand 1.35 m behind it, so the slabs are boxes of their own that end on the map's line.
import { BIG, CAFE, OFFICE, SHOP, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [4979, -2963];
const WALL = 0xb3aa9e, SLAB = 0xddd8ce, GLASS = 0xa9b3b8, BLACK = 0x25231f, BRICK = 0x5e3a2d;
const GREY = '#b3aa9e', YELLOW = '#e3dc1e', INK = '#3a3440';

const star = (g, x, y, r, col) => { (g.fillStyle = col), g.beginPath(); for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + (k * Math.PI) / 5, q = k % 2 ? r * 0.42 : r; g.lineTo(x + q * Math.cos(a), y + q * Math.sin(a)); } g.fill(); };
function goodys(g, w, h) { ground(g, w, h, GREY), says(g, "GOODY'S", w / 2 + 3, h * 0.57, w * 0.94, 'slab', h * 0.95, '#6d1a20', 900), says(g, "GOODY'S", w / 2, h * 0.54, w * 0.94, 'slab', h * 0.95, '#dc2436', 900); }
function burger(g, w, h) { ground(g, w, h, GREY), says(g, 'BURGER HOUSE', w / 2, h * 0.55, w * 0.78, 'plain', h * 0.62, '#4d4843'), star(g, w * 0.05, h / 2, h * 0.24, '#b8323a'), star(g, w * 0.95, h / 2, h * 0.24, '#b8323a'); }
function high(g, w, h) { ground(g, w, h, '#a9a59d'), says(g, "GOODY'S", w / 2, h * 0.54, w * 0.94, 'slab', h * 0.9, '#c42a3b', 900); }

function travel(g, w, h) {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#e9dcc8'), f.addColorStop(0.6, '#e2c3a6'), f.addColorStop(1, '#a98f8c'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.fillStyle = '#a9a3bd'), g.beginPath(), g.moveTo(w * 0.3, h); for (const [x, y] of [[0.38, 0.62], [0.46, 0.74], [0.54, 0.45], [0.62, 0.66], [0.72, 0.52], [0.85, 0.75], [1, 0.6], [1, 1]]) g.lineTo(w * x, h * y); g.fill();
  (g.fillStyle = '#7b6a70'); for (let k = 0; k < 16; k++) g.fillRect(w * (0.66 + 0.02 * k), h * (0.62 + 0.09 * ((k * 5) % 4)), w * 0.016, h);
  g.fillRect(w * 0.31, h * 0.4, w * 0.018, h), g.beginPath(), g.moveTo(w * 0.308, h * 0.4), g.lineTo(w * 0.319, h * 0.2), g.lineTo(w * 0.33, h * 0.4), g.fill();
  (g.fillStyle = '#57505c'), g.beginPath(), g.moveTo(w * 0.535, h * 0.06), g.quadraticCurveTo(w * 0.538, h * 0.65, w * 0.572, h), g.lineTo(w * 0.553, h), g.lineTo(w * 0.535, h * 0.78), g.lineTo(w * 0.517, h), g.lineTo(w * 0.498, h), g.quadraticCurveTo(w * 0.532, h * 0.65, w * 0.535, h * 0.06), g.fill();
  (g.fillStyle = '#f1eee8'), g.beginPath(), g.moveTo(0, 0), g.lineTo(w * 0.17, 0), g.lineTo(w * 0.12, h * 0.5), g.lineTo(w * 0.2, h), g.lineTo(0, h), g.fill();
  (g.strokeStyle = '#c4574a'), (g.lineWidth = 5), g.beginPath(), g.moveTo(0, h * 0.9), g.lineTo(w * 0.12, h * 0.55), g.lineTo(w * 0.2, h), g.stroke(), says(g, 'so easy', w * 0.065, h * 0.38, w * 0.1, 'brush', h * 0.26, INK);
}
function soeasy(g, w, h) { ground(g, w, h, YELLOW), says(g, 'so easy', w * 0.52, h * 0.5, w * 0.7, 'brush', h * 0.85, INK, 800); }
function bike(g, w, h) {
  ground(g, w, h, '#eceae4'), (g.fillStyle = '#e8b93a'), g.fillRect(w * 0.34, h * 0.55, w * 0.32, h * 0.33), (g.strokeStyle = '#2b2a2c'), (g.lineWidth = h * 0.06);
  for (const x of [0.28, 0.72]) g.beginPath(), g.arc(w * x, h * 0.55, h * 0.2, 0, 7), g.stroke(), (g.fillStyle = '#2b2a2c'), g.beginPath(), g.arc(w * x, h * 0.55, h * 0.08, 0, 7), g.fill();
  g.beginPath(), g.moveTo(w * 0.28, h * 0.55), g.lineTo(w * 0.4, h * 0.3), g.lineTo(w * 0.62, h * 0.3), g.lineTo(w * 0.72, h * 0.55), g.moveTo(w * 0.62, h * 0.3), g.lineTo(w * 0.6, h * 0.16), g.lineTo(w * 0.7, h * 0.14), g.stroke();
}
function nine(g, w, h) {
  ground(g, w, h, '#e9e8e5'), (g.strokeStyle = '#33323a'), (g.lineWidth = 5), g.beginPath(); for (let k = 0; k < 9; k++) g.moveTo(w * (0.07 + 0.017 * k), h * (0.7 - 0.05 * (k % 3))), g.lineTo(w * (0.12 + 0.017 * k), h * (0.1 + 0.08 * (k % 4))); g.stroke();
  (g.fillStyle = '#33323a'), g.beginPath(), g.ellipse(w * 0.13, h * 0.55, w * 0.075, h * 0.34, 0, 0, 7), g.fill(), (g.fillStyle = '#d9b93a'), g.fillRect(w * 0.09, h * 0.42, w * 0.08, h * 0.07), (g.fillStyle = '#c9c8c8'), g.fillRect(w * 0.08, h * 0.56, w * 0.1, h * 0.06);
  says(g, '9', w * 0.36, h * 0.52, w * 0.1, 'plain', h * 0.8, '#e0b52c'), (g.fillStyle = '#8f8d90'); for (let k = 0; k < 4; k++) g.fillRect(w * (0.42 + 0.055 * k), h * 0.6, w * 0.045, h * 0.07);
  says(g, 'so easy', w * 0.8, h * 0.52, w * 0.3, 'brush', h * 0.55, INK, 800);
}
function win(g, w, h) {
  ground(g, w, h, '#c9cacb'), (g.fillStyle = '#7d8590'); for (let k = 0; k < 12; k++) g.fillRect(w * (0.14 + 0.06 * k), h * 0.09, w * 0.045, h * 0.06);
  (g.strokeStyle = '#c0504a'), (g.lineWidth = 5), g.beginPath(), g.ellipse(w * 0.17, h * 0.62, w * 0.075, h * 0.18, -0.15, 0, 7), g.moveTo(w * 0.24, h * 0.5), g.quadraticCurveTo(w * 0.3, h * 0.2, w * 0.36, h * 0.45), g.stroke();
  says(g, 'win', w * 0.44, h * 0.55, w * 0.32, 'plain', h * 0.78, '#26407e', 900), says(g, '.net', w * 0.73, h * 0.6, w * 0.24, 'plain', h * 0.58, '#5b6f9c');
}
function easynet(g, w, h) { ground(g, w, h, '#eceae2'), (g.fillStyle = YELLOW), g.fillRect(0, h * 0.14, w * 0.93, h * 0.75), says(g, 'easy net', w * 0.46, h * 0.52, w * 0.78, 'plain', h * 0.66, '#7d3a6d'); }
function medal(g, w, h) { // the disc hangs over railing and slab: both are painted behind it
  ground(g, w, h, '#a9b3b8'), (g.fillStyle = '#ddd8ce'), g.fillRect(0, h * 0.76, w, h * 0.24);
  const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#e9a24a'), f.addColorStop(1, '#d9713a'), (g.fillStyle = f), g.beginPath(), g.arc(w / 2, h / 2, w * 0.48, 0, 7), g.fill(), (g.fillStyle = '#efe7da'), g.beginPath(), g.arc(w / 2, h / 2, w * 0.36, 0, 7), g.fill(), says(g, 'N', w / 2, h * 0.53, w * 0.5, 'plain', h * 0.52, '#dd7f3a', 900);
}
function slats(g, w, h) { ground(g, w, h, '#241f1b'); for (let y = 8; y < h - 6; y += 13) (g.fillStyle = (y / 13) % 3 < 1 ? '#96765a' : '#83654b'), g.fillRect(6, y, w - 12, 8); }
function shop(g, w, h) { ground(g, w, h, '#c79a35'), (g.fillStyle = '#2c2a2b'), g.beginPath(), g.ellipse(w * 0.16, h * 0.45, w * 0.12, h * 0.28, 0, 0, 7), g.fill(), says(g, 'so easy', w * 0.62, h * 0.42, w * 0.6, 'brush', h * 0.55, INK), (g.fillStyle = '#a5562c'), g.fillRect(w * 0.32, h * 0.78, w * 0.58, h * 0.07); }

const floor = (k) => 5.3 + 2.8 * (k - 1);
const house = {
  name: 'mesogion-h9 goodys', at: AT, seed: 16727, levels: 5, gf: 5.3, fh: 2.8, back: 0, first: 1, sun: false, paint: WALL, slab: [0.24, SLAB],
  flats: { rail: 'bars', iron: 0x8d9298, cloth: false },
  ring: [[-1.8, 15.5, 2], [-3.3, 12.9, 2], [-10, 16.1, 0], [-15.17, 7.39, 1], [-1.18, -0.02, 1], [6.31, 8.02, 0]],
  frames: { N: { wall: 3 }, E: { wall: 4 } },
  storeys: { 3: [[13, 'blind'], [15.83, 'flats']], 4: [[10.99, 'blind']] },
  plain: [['N', 0, null, -0.8, 5.3, 0, WALL], ['E', 0, null, -0.8, 5.3, 0, WALL]],
  panes: [
    ['N', 0.7, 3.8, 1.1, 4.05, 0.04, BIG, CAFE, 2], ['N', 4.3, 8.1, 3.25, 4.1, 0.04, BIG, CAFE, 3], ['N', 8.9, 11.2, 0.4, 4.05, 0.04, BIG, CAFE, 2], ['N', 11.5, 12.4, 0.4, 4.05, 0.04, BIG, CAFE], ['N', 13, 15.4, 0.1, 2.9, 0.04, BIG, CAFE, 2],
    ['N', 5.3, 7.1, 0, 2.9, 1.3, BIG, CAFE, 2],
    ['E', 0.15, 1.5, 3.3, 4.9, 0.04, WINDOW, 0, 1, 1], ['E', 0.15, 1.5, 0, 2.25, 0.04, SHOP, SMALL], ['E', 3, 8.5, 0.1, 3.1, 0.04, BIG, CAFE, 4], ['E', 9, 10.7, 0.9, 4.05, 0.04, BIG, CAFE],
    ...[1, 2, 3, 4].flatMap((k) => [['N', 0.7, 6.3, floor(k) + 0.3, floor(k) + 2.3, 0.04, BIG, OFFICE, 4, k], ['N', 6.9, 12.5, floor(k) + 0.3, floor(k) + 2.3, 0.04, BIG, OFFICE, 4, k], ['E', 0.6, 5, floor(k) + 0.3, floor(k) + 2.3, 0.04, BIG, OFFICE, 3, k], ['E', 5.7, 10.4, floor(k) + 0.3, floor(k) + 2.3, 0.04, BIG, OFFICE, 3, k]]),
  ],
  boxes: [
    // the side street's slabs are a hair thinner, or the two tops would flicker where they overlap at the corner
    ...[1, 2, 3, 4, 5].flatMap((k) => [['N', -1.03, 13, floor(k) - 0.12, floor(k) + 0.24, 0, 1.35, SLAB], ['E', 0, 12.03, floor(k) - 0.1, floor(k) + 0.22, 0, 1.35, SLAB]]),
    ['N', 13, 15.83, 16.38, 16.74, 0, 1.1, SLAB],
    ['N', 4, 8.8, 2.95, 3.2, 0, 1.6, BLACK], ['N', 4.1, 5.3, -0.4, 2.95, 0, 1.35, BLACK], ['N', 7.1, 8.5, -0.4, 2.95, 0, 1.35, BLACK],
    ['N', 15.55, 15.8, -0.4, 2.9, 0, 3, BRICK], ['E', 2.5, 2.8, -0.4, 3.2, 0, 1.6, BRICK], ['E', 1.65, 2.4, -0.4, 2.5, 0, 0.05, 0x2b2a29], ['E', 1.75, 2.4, 3.35, 4.3, 0, 0.05, 0x2b2a29], ['E', 0, 1.65, 3, 3.2, 0, 0.3, SLAB],
  ],
  rails: [
    ...[2, 3, 4, 5].flatMap((k) => [['N', -1, 13, floor(k) + 0.24, 0.85, 1.28, 'glass', k === 5 ? 0xd3d9da : GLASS], ['E', 0, 12, floor(k) + 0.24, 0.85, 1.28, 'glass', k === 5 ? 0xd3d9da : GLASS]]),
    ['N', 5.6, 7.2, 5.54, 0.85, 1.28, 'glass', GLASS], ['E', 0, 12, 5.54, 0.85, 1.28, 'glass', GLASS],
  ],
  cloths: [['N', 12.95, 15.5, 3.8, 2.9, 0.8, BLACK], ['E', 2.6, 9.2, 4.9, 2.5, 1.5, BLACK]],
  hedges: [['N', -3, 5.2, 4.6, 1.1], ['N', 9.4, 15.4, 4.6, 1.1], ['E', 0.3, 1.5, 3, 1.1], ['E', 2.6, 13.5, 3, 1.2]],
  // clipped balls on a stem: the game's own trees do not come in this shape
  rounds: [...[6, 8.7].flatMap((u) => [['N', u, 4.7, 0.05, 0.2, 1.4, 0x4a3b2c], ['N', u, 4.7, 0.36, 1.3, 1.5, 0x2f4a26], ['N', u, 4.7, 0.52, 1.5, 2, 0x38562c], ['N', u, 4.7, 0.36, 2, 2.2, 0x416232]]),
    ['N', 1.3, 2.2, 0.15, 1.3, 3.7, 0x3b3a3c], ['N', 1.3, 2.2, 0.04, -0.2, 1.3, 0x2a2a2a], ['N', -2.4, 2.4, 0.15, 1.3, 3.7, 0x3b3a3c], ['N', -2.4, 2.4, 0.04, -0.2, 1.3, 0x2a2a2a]],
  boards: [
    ['N', 4.9, 7.5, 4.25, 4.95, 0.06, 'goodys', 0.35], ['N', 1.9, 4.4, 4.33, 4.83, 0.05, 'burger', 0.1], ['N', 8, 10.5, 4.33, 4.83, 0.05, 'burger', 0.1], ['E', 6.6, 9.1, 4.98, 5.17, 0.05, 'burger', 0.1],
    ['N', -1, 5.7, 6.55, 7.95, 1.38, 'travel'], ['N', -1, 0.7, 5.36, 6.53, 1.42, 'bike'], ['N', 0.7, 5.6, 5.36, 6.53, 1.42, 'soeasy'], ['N', 5.8, 12.9, 6.55, 7.95, 1.38, 'nine'], ['N', 7.2, 12.9, 5.36, 6.53, 1.42, 'win'],
    ['E', 6.4, 12, 6.5, 7.9, 1.38, 'easynet'], ['N', 4.8, 6.2, 10.75, 12.15, 1.42, 'medal'], ['E', 6.4, 7.8, 10.75, 12.15, 1.42, 'medal'], ['N', 10.3, 12.9, 12.95, 13.6, 1.4, 'high', 0.2],
    ['N', 4.1, 5.3, 0, 2.93, 1.38, 'slats'], ['N', 7.1, 8.5, 0, 2.93, 1.38, 'slats'], ['E', 0.1, 1.6, 2.3, 2.98, 0.07, 'shop', 0.1],
  ],
  pictures: { goodys: [320, 86, goodys], burger: [260, 52, burger], high: [220, 56, high], travel: [670, 140, travel], bike: [170, 117, bike], soeasy: [490, 117, soeasy], nine: [690, 136, nine], win: [570, 117, win], easynet: [560, 140, easynet], medal: [140, 140, medal], slats: [120, 290, slats], shop: [165, 75, shop] },
  glows: [['N', 6.2, 2.2, 3.4, 2.8, 2.2, 1.2], ['E', 6, 1.4, 3.2, 3, 2.2, 1]],
  street: [
    ['plane', 'N', 12.1, 7.4, 1.2], ['orange', 'E', 4.8, 4.9, 1.8],
    ['planter', 'N', 6, 4.7], ['planter', 'N', 8.7, 4.7],
    ...[0.5, 3, 5.5, 8].map((u) => ['bollard', 'N', u, 7.4]), ...[3.7, 6.3, 8.5, 10.7].map((u) => ['bollard', 'E', u, 5]),
  ],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '37_15': { 16727: house } };
