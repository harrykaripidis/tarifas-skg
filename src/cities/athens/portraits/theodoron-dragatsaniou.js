// Πλατεία Αγίων Θεοδώρων with Δραγατσανίου and Παλαιών Πατρών Γερμανού. Measured on Mapillary 1224011699631020, 25239490659026866, 2441589212961659, 852684770890358, 1182297693515103 and 894843883078788 (December 2025),
// and on 948324365856314, 166465552410014, 532487814984642, 679046413378594, 721085772357911 and 2260178500800852 (April 2022) for what trees hid later.
// The corner shop was cleaned and let anew between the two: where they differ, 2025 holds. The Christmas garlands of December are left out.
import { BIG, CAFE, DOOR, OFFICE, PHARMACY, SHOP, SMALL, ground, plate, says } from './draw.js';

const AT = [-390, -428];
const bare = (ring, ...walls) => Object.fromEntries(walls.map((i) => { const a = ring[i], b = ring[(i + 1) % ring.length]; return [i, [[+Math.hypot(a[0] - b[0], a[1] - b[1]).toFixed(2), 'blind']]]; }));
const span = (n, f) => Array.from({ length: n }, (_, k) => f(k));

const grille = (back, col, bars, step) => (g, w, h) => {
  ground(g, w, h, back); (g.strokeStyle = col), (g.lineWidth = 2), g.beginPath();
  for (let x = -h; x < w; x += step) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h);
  g.stroke(), (g.fillStyle = col); for (let k = 0; k <= bars; k++) g.fillRect((w * k) / bars - 6, 0, 12, h); g.fillRect(0, 0, w, 14), g.fillRect(0, h - 26, w, 26);
};
const roller = (col, dark) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += 8) g.fillRect(0, y, w, 2.5); };
const bars = (g, w, h) => { ground(g, w, h, '#17181a'); (g.fillStyle = '#4a4844'); for (let x = 3; x < w; x += 11) g.fillRect(x, 0, 3, h); for (const y of [0, 0.36, 0.7, 0.98]) g.fillRect(0, h * y, w, 6); };
const poster = (pin) => (g, w, h) => {
  ground(g, w, h, '#e9e7e2'); (g.fillStyle = '#23272a'), g.fillRect(w * 0.05, h * 0.42, w * 0.9, h * 0.52), (g.fillStyle = '#b7bcbd'); for (let k = 0; k < 4; k++) g.fillRect(w * 0.1, h * (0.52 + 0.09 * k), w * (0.5 - 0.07 * k), 5);
  if (pin) (g.fillStyle = '#cf2f27'), g.beginPath(), g.arc(w * 0.76, h * 0.5, w * 0.13, Math.PI, 0), g.lineTo(w * 0.76, h * 0.85), g.fill(), (g.fillStyle = '#e9e7e2'), g.beginPath(), g.arc(w * 0.76, h * 0.5, w * 0.05, 0, 7), g.fill();
};

const WHITE = 0xe3ded3, STONE = 0xcfc9bc, REVEAL = 0xd2ccc0, RED = 0x8e1f2b;
// The long front is two walls in one line, because nothing may lie more than 20 m from a corner of its house.
const whiteRing = [[-19.9, -29, 2], [-19, -31.7, 2], [-22.5, -33.1, 2], [-16.9, -39, 2], [-11.6, -36.5, 2], [-8.1, -38.8, 2], [-11.9, -44.4, 2], [-5.8, -49.8, 0], [-4.3, -51.6, 2], [-0.7, -47, 2], [3.8, -50.3, 2], [-0.6, -56, 0], [2.6, -59.9, 2], [7.3, -64, 2], [13, -56.3, 2], [17.2, -59.5, 2], [10.9, -68.2, 0], [15.8, -72.3, 0], [20.4, -65.5, 0], [23.2, -67.4, 0], [28.4, -59.8, 0], [29.7, -60.7, 0], [32.2, -57, 0], [28.4, -54.4, 0],
  [34.5, -45.6, 1], [15.25, -31.07, 1], [-4.71, -16.01, 1], [-6.14, -15.17, 1], [-9.21, -14.64, 1], [-10.84, -14.95, 1], [-23.7, -19, 0]];
const up = (k) => 6.5 + 3.2 * k;
const white = {
  name: 'theodoron-dragatsaniou white', at: AT, seed: 16093, levels: 6, gf: 6.5, fh: 3.2, back: 0, first: 1, paint: WHITE, slab: [0.2, 0xd8d3c8], worn: 0.25,
  ring: whiteRing, frames: { S: { wall: 25, from: [0, 0], to: [49.12, 0] }, C3: { wall: 26 }, C2: { wall: 27 }, C1: { wall: 28 }, G: { wall: 29 } }, storeys: bare(whiteRing, 24, 25, 26, 27, 28, 29),
  plain: ['S', 'C3', 'C2', 'C1', 'G'].map((f) => [f, 0, null, -0.8, 6.5, 0, STONE]),
  panes: [
    ...span(5, (k) => [['S', 1, 16, up(k) + 0.75, up(k) + 2.65, 0.04, BIG, OFFICE, 8, k + 1], ['S', 26.5, 48.4, up(k) + 0.75, up(k) + 2.65, 0.04, BIG, OFFICE, 10, k + 1],
      ...[17.8, 20.5, 23.2].map((u) => ['S', u, u + 1.5, up(k) + 0.6, up(k) + 2.6, 0.04, BIG, OFFICE, 2, k + 1]), ['C2', 0.15, 2.95, up(k) + 0.7, up(k) + 2.6, 0.04, BIG, OFFICE, 3, k + 1],
      ['G', 0.8, 4, up(k) + 0.7, up(k) + 2.6, 0.04, BIG, OFFICE, 2, k + 1], ['G', 5.8, 11.2, up(k) + 0.7, up(k) + 2.6, 0.04, BIG, OFFICE, 3, k + 1]]).flat(),
    ...[[0.8, 5.5, 3], [5.9, 9.3, 2], [9.8, 13, 2], [13.7, 17.4, 3], [22.6, 25.4, 2], [26, 29.4, 2], [30, 33.4, 2], [41.4, 44.8, 2], [45.3, 48.7, 2]].map(([a, z, n]) => ['S', a, z, 4.15, 5.85, 0.04, BIG, OFFICE, n]),
    ['S', 6.3, 8, 0.4, 2.8, 0.05, SHOP, PHARMACY], ['S', 8.8, 10.3, 0.05, 2.8, 0.05, SHOP, PHARMACY], ['S', 12, 14.9, 0.8, 3.1, 0.05, SHOP, CAFE], ['S', 15.7, 17.1, 0.05, 2.9, 0.05, DOOR],
    ['S', 23, 25, 0.05, 3.2, 0.05, DOOR], ['S', 41.8, 44.8, 0.5, 3.2, 0.05, BIG, SMALL, 2], ['S', 45.5, 48.6, 0.5, 3.2, 0.05, BIG, SMALL, 2], ['G', 6.3, 10.3, 1, 3.4, 0.05, SHOP, CAFE, 2],
  ],
  boxes: [
    ['S', 0, 49.1, 6.15, 6.48, 0, 2.2, 0xd9d4ca], ['S', 0, 49.1, 3.85, 4.08, 0, 0.18, WHITE],
    ...span(9, (k) => ['S', 0.88 + 1.875 * k, 1.12 + 1.875 * k, 6.5, 22.2, 0, 0.3, WHITE]), ...span(11, (k) => ['S', 26.38 + 2.19 * k, 26.62 + 2.19 * k, 6.5, 22.2, 0, 0.3, WHITE]),
    ...span(6, (k) => { const y0 = k ? up(k) - 0.5 : 6.5, y1 = k < 5 ? up(k) + 0.72 : 22.5; return [['S', 0.7, 16.3, y0, y1, 0, 0.36, WHITE], ['S', 26.2, 48.7, y0, y1, 0, 0.36, WHITE]]; }).flat(),
    ...span(5, (k) => [['G', 0.6, 4.2, up(k) + 0.5, up(k) + 0.7, 0, 0.3, REVEAL], ['G', 5.6, 11.4, up(k) + 0.5, up(k) + 0.7, 0, 0.3, REVEAL], ['G', 7.5, 7.7, up(k) + 0.7, up(k) + 2.6, 0, 0.25, REVEAL], ['G', 9.3, 9.5, up(k) + 0.7, up(k) + 2.6, 0, 0.25, REVEAL], ['C2', 0.05, 3.05, up(k) + 0.5, up(k) + 0.7, 0, 0.2, REVEAL]]).flat(),
    ['G', 0, 13.4, 6.2, 6.45, 0, 0.3, WHITE], ['C1', 0, 1.66, 6.2, 6.45, 0, 0.28, WHITE], ['C2', 0, 3.1, 6.2, 6.45, 0, 0.29, WHITE], ['C3', 0, 1.66, 6.2, 6.45, 0, 0.28, WHITE],
    ['S', -0.1, 49.1, 22.4, 22.75, 0, 0.6, WHITE], ['G', 0, 13.5, 22.4, 22.75, 0, 0.5, WHITE], ['C1', 0, 1.66, 22.41, 22.74, 0, 0.5, WHITE], ['C2', 0, 3.1, 22.4, 22.75, 0, 0.5, WHITE], ['C3', 0, 1.66, 22.41, 22.74, 0, 0.5, WHITE],
    ['S', 17.6, 18, -0.8, 6.15, 0, 0.3, WHITE], ['S', 21.8, 22.3, -0.8, 6.15, 0, 0.3, WHITE], ['S', 33.8, 34.4, -0.8, 6.15, 0, 0.3, WHITE], ['S', 40.5, 41.1, -0.8, 6.15, 0, 0.3, WHITE],
    ['G', 6.2, 10.4, 3.4, 3.85, 0, 0.5, 0x4c4f52], ['S', 11.9, 15, 0.1, 0.78, 0, 0.08, 0x1f3a30],
    // the market stall that stands on the pavement in front of the corner shop
    ['S', 3, 5.4, -0.2, 2.35, 3.5, 5.5, 0x8b8a86], ['S', 2.6, 5.8, 2.35, 2.75, 3, 6, RED], ['S', 3, 5.4, 2.75, 3.1, 3.5, 5.5, RED],
    ['S', 10.5, 10.6, 4.1, 5.1, 0.9, 1.2, 0x2fae62], ['S', 10.49, 10.61, 4.45, 4.75, 0.55, 1.55, 0x2fae62],
  ],
  cloths: [['C2', -0.7, 3.8, 5.7, 0.95, 1.2, 0x54585e], ['S', 10.5, 17.5, 3.85, 0.7, 1.3, 0xe6e2d8], ['S', 5.8, 9, 2.95, 0.35, 0.8, 0x7fae86]],
  boards: [
    ['C2', 0.25, 2.85, 0.1, 3.7, 0.06, 'dr8 door'], ['C2', 0.3, 2.8, 3.85, 4.65, 0.08, 'dr8', 0.9], ['S', 0.8, 3.1, 0.95, 3.4, 0.06, 'red window', 0.04], ['S', 0.8, 3.1, 0.15, 0.75, 0.06, 'red low'], ['S', 3.5, 5.4, 0.05, 3.4, 0.06, 'red window', 0.04],
    ['S', 5.7, 10.2, 3, 3.75, 0.1, 'chemist', 0.6], ['S', 18.05, 21.75, 0, 5.9, 0.06, 'entrance'], ['S', 34.5, 40.4, 0, 5.6, 0.06, 'gate'], ['G', 1.4, 4.7, 0, 4.4, 0.06, 'gate'],
    ['S', 26, 29.3, 0.6, 3.3, 0.06, 'poster'], ['S', 30.4, 33, 0.6, 3.3, 0.06, 'poster pin'], ['C3', 0.7, 1.25, 2.6, 3.05, 0.05, 'street'],
    ['S', 3, 5.4, 0, 2.3, 5.52, 'stall'],
  ],
  pictures: {
    'dr8 door': [260, 360, grille('#3a1413', '#c0221c', 2, 17)], 'red window': [230, 250, grille('#2b1210', '#a81f1b', 1, 14)], 'red low': [230, 60, grille('#4a1613', '#a81f1b', 1, 12)],
    dr8: plate(300, 96, '#cfc9bc', [['DR.8', 0.54, 'comic', 84, '#ff2f2a']]),
    chemist: [450, 75, (g, w, h) => { ground(g, w, h, '#23484a'), says(g, 'ΦΑΡΜΑΚΕΙΟ', w * 0.34, h * 0.54, w * 0.6, 'plain', 44, '#eef2ee'); (g.fillStyle = '#a9c4bd'), g.fillRect(w * 0.72, h * 0.3, w * 0.22, 4), g.fillRect(w * 0.76, h * 0.55, w * 0.15, 4); }],
    entrance: [220, 340, grille('#121314', '#33332f', 3, 13)], gate: [300, 280, bars], poster: [240, 200, poster(false)], 'poster pin': [200, 200, poster(true)],
    street: plate(110, 90, '#1f4f94', [['ΟΔΟΣ', 0.28, 'plain', 18, '#e9eef5'], ['ΔΡΑΓΑΤΣΑΝΙΟΥ', 0.6, 'plain', 16, '#e9eef5']]), stall: [180, 170, roller('#9b9a96', '#66645f')],
  },
  glows: [['C2', 1.5, 1.2, 3, 2.4, 2, 1.1], ['S', 8, 1.2, 3, 3.4, 2, 1.2], ['S', 13.6, 1.2, 3, 2.8, 2, 1.2]],
  street: [
    ['clear', 'S', 1.8, 7.5, 2, 'tree'], ['clear', 'S', 30.7, 7.5, 2, 'tree'], ['mulberry', 'S', 0.6, 4.4, 0.8], ['orange', 'S', 9.8, 6.2, 0.7], ['mulberry', 'S', 12.9, 6.4, 0.55], ['orange', 'S', 20, 5.6, 1.3], ['mulberry', 'S', 24.8, 5.6, 0.7], ['mulberry', 'S', 30, 5.6, 0.7], ['mulberry', 'S', 37, 5.6, 0.9], ['mulberry', 'G', 7.8, 4.2, 0.9],
  ],
};

const BRICK = 0xcdb192, PALE = 0xcfc8ba, FILL = 0x94604c, WINE = 0x74202b, BLACK = 0x1c1b1b;
const brickRing = [[-21.2, 20.3, 2], [-19, 21.2, 1], [-1.6, 8.9, 1], [6.6, 21.5, 0], [-19, 39.3, 2], [-29, 25.3, 0]];
const lift = (k) => 4.9 + 3 * k;
/** The windows of this house lie three by three in a frame of concrete, with red brick between them. */
const framed = (f, a, z) => {
  const w = (z - a) / 3;
  return {
    boxes: span(5, (i) => { const y = lift(i + 2); return [[f, a, z, y + 0.6, y + 2.3, 0, 0.03, FILL], [f, a - 0.15, z + 0.15, y + 0.42, y + 0.6, 0, 0.4, PALE], [f, a - 0.15, z + 0.15, y + 2.3, y + 2.46, 0, 0.4, PALE], [f, a - 0.15, a, y + 0.6, y + 2.3, 0, 0.4, PALE], [f, z, z + 0.15, y + 0.6, y + 2.3, 0, 0.4, PALE]]; }).flat(),
    panes: span(5, (i) => span(3, (j) => [f, a + w * j + 0.45, a + w * (j + 1) - 0.45, lift(i + 2) + 0.65, lift(i + 2) + 2.25, 0.07, BIG, OFFICE, 2, i + 3])).flat(),
  };
};
const fw = framed('W', 5.2, 15.4), fd = framed('D', 1, 10);
const brick = {
  name: 'theodoron-dragatsaniou brick', at: AT, seed: 28122, levels: 8, gf: 4.9, fh: 3, back: 0, first: 2, paint: BRICK, slab: [0.2, PALE],
  ring: brickRing, frames: { W: { wall: 1 }, D: { wall: 2 } }, storeys: bare(brickRing, 0, 1, 2, 4),
  plain: [['W', 0, 15.4, -0.8, 4.9, 0, BLACK], ['W', 15.4, null, -0.8, 4.9, 0, 0xd5d0c5], ['D', 0, null, -0.8, 4.9, 0, BLACK]],
  panes: [
    ...fw.panes, ...fd.panes, ['W', 5.2, 15.4, 5.6, 7.3, 0.04, BIG, OFFICE, 6, 1], ['D', 1, 13.6, 5.6, 7.3, 0.04, BIG, OFFICE, 7, 1], ['W', 17, 20.6, 5.6, 7.3, 0.04, BIG, OFFICE, 2, 1],
    ...[6, 9.4, 12.8].map((u) => ['W', u, u + 1.8, 8.1, 10.2, 0.04, BIG, OFFICE, 2, 2]), ...[1.6, 4.8, 8].map((u) => ['D', u, u + 1.6, 8.1, 10.2, 0.04, BIG, OFFICE, 2, 2]),
    ...span(6, (k) => [['W', 2.4, 3.7, lift(k + 1) + 0.75, lift(k + 1) + 2.2, 0.04, BIG, OFFICE, 1, k + 2], ['D', 12, 13.3, lift(k + 1) + 0.75, lift(k + 1) + 2.2, 0.04, BIG, OFFICE, 1, k + 2], ['W', 17.2, 20.4, lift(k + 1) + 0.1, lift(k + 1) + 2.4, 0.04, BIG, OFFICE, 2, k + 2]]).flat(),
    ['W', 0.6, 4.6, 0.7, 3.4, 0.05, SHOP, CAFE, 2], ['W', 5.4, 9.6, 0.7, 3.4, 0.05, SHOP, CAFE, 2], ['W', 10.4, 14.8, 0.7, 3.4, 0.05, SHOP, CAFE, 2], ['W', 16.2, 19.8, 0.05, 3, 0.05, SHOP, CAFE, 2],
    ['D', 0.9, 3.1, 0.05, 2.7, 0.05, DOOR], ['D', 4.4, 7.6, 0.7, 3.4, 0.05, SHOP, CAFE, 2], ['D', 8.3, 11.3, 0.7, 3.4, 0.05, SHOP, CAFE, 2], ['D', 12, 14.5, 0.7, 3.4, 0.05, SHOP, CAFE],
  ],
  boxes: [
    ...fw.boxes, ...fd.boxes, ['W', -1.4, 20.6, 4.55, 4.88, 0, 1.4, PALE], ['D', 0, 15.02, 4.55, 4.88, 0, 1.4, PALE],
    ['W', 4.6, 15.8, 7.72, 7.95, 0, 1, PALE], ['W', 4.6, 15.8, 8.05, 8.7, 0.92, 1, FILL], ['D', 0.6, 10.4, 7.72, 7.95, 0, 1, PALE], ['D', 0.6, 10.4, 8.05, 8.7, 0.92, 1, FILL],
    ...span(6, (k) => ['W', 16.9, 20.7, lift(k + 1) - 0.12, lift(k + 1) + 0.08, 0, 0.8, PALE]),
    ['W', 0, 21.3, 25.7, 25.95, 0, 0.4, PALE], ['D', 0, 15, 25.7, 25.95, 0, 0.4, PALE], ['D', 0.8, 3.2, 2.75, 3.7, 0, 0.1, 0x9b7431],
  ],
  rails: span(6, (k) => ['W', 16.95, 20.65, lift(k + 1) + 0.08, 0.9, 0.75, 'bars', 0xcfc8ba]),
  cloths: [['W', 0.1, 15, 4.5, 1.9, 2.6, WINE], ['D', 3.6, 14.9, 4.5, 1.9, 2.4, WINE], ['W', 15.8, 19.7, 3.5, 0.75, 1.5, 0x8fa0b4]],
  hedges: [['W', 1, 14, 2.4, 1.5], ['D', 4.6, 14, 2.1, 1.5]],
  boards: [['W', 18.6, 20.2, 3.8, 4.25, 0.08, 'tokyo', 0.3]],
  pictures: { tokyo: plate(180, 52, '#eeeeea', [['TOKYO JOE', 0.5, 'plain', 27, '#35556b']]) },
  // red posts of plastic: the bollards of the game are grey
  rounds: span(7, (k) => ['D', 0.6 + 2 * k, 2.95, 0.05, -0.2, 1.3, 0xc4432b]),
  glows: [['W', 5, 1.4, 3, 4, 2, 1.2], ['W', 11, 1.4, 3, 4, 2, 1.2], ['D', 9, 1.4, 3, 4, 2, 1.2]],
  street: [['orange', 'W', 3.4, 5.6, 1.2], ['mulberry', 'W', 4.6, 8, 0.9], ['mulberry', 'W', 8.2, 5.9, 0.9], ['orange', 'W', 9.1, 9.3, 1.1], ['mulberry', 'D', 5.6, 2.7, 0.8], ['mulberry', 'D', 11.6, 2.7, 0.8]],
};

const GREY = 0xa3a29d, DEEP = 0x858580;
// The court is cut into the ring; what bridges it above is a box. The first 3.3 m of the map's front are the passage beside the old house.
const officeRing = [[6.6, 21.5, 1], [10.13, 26.94, 1], [3.42, 31.3, 1], [11.34, 43.5, 1], [18.05, 39.14, 1], [19.6, 41.5, 2], [-7.3, 58.4, 2], [-19, 39.3, 0]];
const small = [3.3, 6.3, 9.3, 12.2, 15.2, 18.2];
const office = {
  name: 'theodoron-dragatsaniou office', at: AT, seed: 6935, levels: 7, gf: 4.9, fh: 3.1, back: 0, first: 1, paint: GREY, slab: [0.2, GREY],
  ring: officeRing, frames: { F: { wall: 4, from: [-3.3, 0], to: [23.93, 0] }, K: { wall: 0 }, I: { wall: 1 }, B: { wall: 2 }, L: { wall: 3 }, P: { wall: 4 } }, storeys: bare(officeRing, 0, 1, 2, 3, 4, 5, 6),
  plain: [['K', 0, null, -0.8, 4.9, 0, GREY], ['P', 0, null, -0.8, 4.9, 0, GREY], ['I', 0, null, -0.8, 4.9, 0, GREY], ['B', 0, null, -0.8, 4.9, 0, DEEP], ['L', 0, null, -0.8, 4.9, 0, DEEP]],
  panes: [
    ...small.map((y, k) => ['K', 1.5, 2.7, y, y + 1.3, 0.04, BIG, OFFICE, 1, k]), ['K', 1.2, 5.4, 20.4, 22.1, 0.04, BIG, OFFICE, 3, 6], ['F', 3.9, 6.1, 20.4, 22.1, 0.04, BIG, OFFICE, 2, 6], ['F', 11.6, 20.4, 20.4, 22.1, 0.06, BIG, OFFICE, 6, 6], ['F', 6.6, 10.1, 20.4, 22.1, 0.06, BIG, OFFICE, 3, 6],
    ...span(6, (k) => ['B', k ? 0.4 : 5, 14.2, 0.2 + 3.1 * k, 2.9 + 3.1 * k, 0.05, BIG, OFFICE, k ? 9 : 6, k]), ...span(5, (k) => ['I', 0.8, 6.4, 4.6 + 2.8 * k, 6 + 2.8 * k, 0.05, BIG, OFFICE, 4, k + 1]),
  ],
  boxes: [
    ['F', 6.15, 20.7, 18.9, 23.5, -8, 0.02, GREY], ['F', 7.4, 11.3, 9.5, 16.2, -6, -1.2, 0xd9dcdc], ['F', 7.38, 7.42, 9.5, 16.2, -5.9, -1.3, 0x5b6066],
    ['F', 3.3, 27.2, 23.45, 23.7, -0.5, 0.06, 0xb3b2ad], ['F', 0.1, 3.2, -0.5, 2.5, -1.2, -1.1, 0xb7c0c6],
    ...[[5, 8.6, 9.2], [8.6, 12.4, 8.2], [12.4, 15.6, 9.4], [15.6, 19.6, 7.8]].map(([a, z, y]) => ['F', a, z, y - 0.06, y, 1.1, 1.18, 0xc9ccca]),
  ],
  rails: [['F', 5, 8.6, 7.6, 1.6, 1.1, 'net', 0xb9bcba], ['F', 8.6, 12.4, 6.8, 1.4, 1.1, 'net', 0xb9bcba], ['F', 12.4, 15.6, 7.8, 1.6, 1.1, 'net', 0xb9bcba], ['F', 15.6, 19.6, 6.2, 1.6, 1.1, 'net', 0xb9bcba], ['F', 11.5, 20.6, 0, 1.05, -0.4, 'bars', 0xc3c5c3]],
  boards: [['I', 3.6, 7.2, 2.9, 3.8, 0.06, 'tmede', 0.25], ['B', 2, 4.2, 2.6, 3.2, 0.06, 'tmede', 0.25]],
  pictures: { tmede: [360, 90, (g, w, h) => { ground(g, w, h, '#a3a29d'), says(g, 'ΤΜΕ', w * 0.33, h * 0.54, w * 0.52, 'plain', 78, '#33383d', 800), says(g, 'Δ', w * 0.7, h * 0.54, w * 0.18, 'plain', 78, '#2f74a8', 800), says(g, 'Ε', w * 0.88, h * 0.54, w * 0.16, 'plain', 78, '#33383d', 800); }] },
  street: [['clear', 'F', 12.4, 1.1, 2, 'tree']],
};

const CREAM = 0xd9d1bf, RUST = 0xb5543a;
const tatRing = [[-29, 25.3, 2], [-42.7, 34.9, 0], [-47.3, 27.8, 1], [-34.7, 15.3, 1], [-21.2, 20.3, 0]];
const floor = (k) => 5 + 3.05 * k;
const tat = {
  name: 'theodoron-dragatsaniou cream', at: AT, seed: 28123, levels: 7, gf: 5, fh: 3.05, back: 0, first: 1, paint: CREAM, slab: [0.2, CREAM],
  ring: tatRing, frames: { R: { wall: 3 }, Y: { wall: 2 } }, storeys: bare(tatRing, 3),
  plain: [['R', 0, null, -0.8, 5, 0, 0xe0d9c6], ['Y', 0, null, -0.8, 5, 0, 0xe0d9c6]],
  panes: [
    ...span(6, (k) => ['R', 0.5, 4, floor(k) + 0.8, floor(k) + 2.4, 0.04, BIG, OFFICE, 3, k + 1]), ...[0, 1].flatMap((k) => [['R', 6.8, 9.2, floor(k) + 0.8, floor(k) + 2.3, 0.04, BIG, OFFICE, 2, k + 1], ['R', 12.4, 14.2, floor(k) + 0.8, floor(k) + 2.3, 0.04, BIG, OFFICE, 2, k + 1]]),
    ...[2, 3, 4, 5].map((k) => ['R', 7, 14.2, floor(k) + 0.8, floor(k) + 2.4, 0.04, BIG, OFFICE, 4, k + 1]), ['R', 0.8, 2.9, 0.05, 2.7, 0.05, SHOP, SMALL], ['Y', 2, 6, 0.4, 3.2, 0.05, BIG, CAFE, 2], ['Y', 8, 12, 0.4, 3.2, 0.05, BIG, SMALL, 2],
  ],
  boxes: [
    ...span(6, (k) => ['R', 0.05, 4.4, floor(k) - 0.2, floor(k) + 0.6, 0, 0.9, RUST]), ['R', 9.4, 12.2, 5.5, 11, 0, 0.06, 0xa34a48], ['R', 6.5, 14.3, 4.95, 5.4, 0, 0.12, 0x5c6f8c],
    ['R', 5, 14.3, 4.35, 4.7, 0, 4.4, 0x6b4c34], ['R', 5, 5.15, -0.3, 4.35, 4.2, 4.35, 0x3a3f36], ['R', 14.1, 14.25, -0.3, 4.35, 4.2, 4.35, 0x3a3f36], ['R', 3.1, 3.9, -0.8, 5, 0, 0.35, 0x6f8078], ['R', 4.4, 4.8, 1, 1.7, 0.02, 0.4, 0xe0a21e],
  ],
  boards: [['R', 0.3, 3.05, 3.6, 4.5, 0.12, 'eternal', 0.2], ['R', 1.2, 2.5, 2.85, 3.3, 0.1, 'led', 1], ['R', 5.4, 9, 0, 4.1, 0.06, 'doors', 0.12], ['R', 9.9, 13.5, 0, 4.1, 0.06, 'doors', 0.12]],
  pictures: {
    eternal: plate(330, 108, '#17181a', [['ETERNAL MARK', 0.36, 'slab', 38, '#eceae6'], ['TATTOO STUDIO', 0.74, 'plain', 27, '#eceae6']]), led: plate(140, 48, '#1a0a0b', [['TATTOO', 0.54, 'plain', 30, '#ff3a34']]),
    doors: [300, 340, (g, w, h) => { ground(g, w, h, '#25241f'); (g.fillStyle = 'rgba(255,196,110,.75)'); for (let k = 0; k < 16; k++) g.fillRect(w * ((k * 0.37 + 0.05) % 1), h * (0.05 + ((k * 0.23) % 0.5)), 5, 5); (g.fillStyle = '#7f8b68'); for (let k = 0; k <= 6; k++) g.fillRect((w * k) / 6 - 4, h * 0.3, 8, h * 0.7); for (const x of [0, 0.5, 1]) g.fillRect(w * x - 5, 0, 10, h); g.fillRect(0, h * 0.27, w, 10), g.fillRect(0, h * 0.82, w, h * 0.18), g.fillRect(0, 0, w, 7); }],
  },
  glows: [['R', 7.2, 1.6, 3, 4, 2.2, 1.6], ['R', 11.6, 1.6, 3, 4, 2.2, 1.6]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '16_25': { 16093: white, 28122: brick, 6935: office, 28123: tat } };
