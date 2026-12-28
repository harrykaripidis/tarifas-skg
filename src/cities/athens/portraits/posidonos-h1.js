// Λεωφόρος Ποσειδώνος in Παλαιό Φάληρο: Σκλαβενίτης and the hotel Poseidon beside it. Mapillary 805369738184508, 1485965215330292, 1002746771190258 and 1195058471662747 (May 2024).
// The photographs stand some 5 m too far north against the map: places along the supermarket are read from them with that added.
import { BIG, DOOR, OFFICE, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [-2954, 6300];
const bricks = (g, w, h) => {
  ground(g, w, h, '#96684d'); let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let y = 0, k = 0; y < h; y += 7, k++) for (let x = -(k % 2) * 9; x < w; x += 18) (g.fillStyle = ['#9c6d51', '#8d6047', '#a27456', '#93664d'][(r() * 4) | 0]), g.fillRect(x, y, 17, 6);
};
/** Frosted lights above, and below them either pictures of fruit or the dark shop. */
const shopfront = (n, fruit) => (g, w, h) => {
  ground(g, w, h, '#d9dad2'); const b = w / n, cut = h * 0.36;
  for (let k = 0; k < n; k++) {
    const x = k * b + 5, f = g.createLinearGradient(0, 0, 0, cut); f.addColorStop(0, '#7d938b'), f.addColorStop(1, '#a3b5aa');
    (g.fillStyle = f), g.fillRect(x, 6, b - 10, cut - 9), (g.fillStyle = fruit ? '#cfc6bd' : '#2a302f'), g.fillRect(x, cut + 3, b - 10, h - cut - 10);
    if (!fruit) { (g.fillStyle = 'rgba(190,205,200,.16)'), g.fillRect(x + b * 0.2, cut + 3, b * 0.2, h - cut - 10), (g.fillStyle = '#75695a'), g.fillRect(x, h * 0.72, b - 10, h * 0.05); continue; }
    g.save(), g.beginPath(), g.rect(x, cut + 3, b - 10, h - cut - 10), g.clip();
    for (let i = 0; i < 13; i++) (g.fillStyle = [['#c98a5a', '#d9b48c', '#a8492e'], ['#ef9a1f', '#f3b53a', '#d5492d'], ['#ef8a1c', '#5f9a3a', '#f4a62c']][k % 3][i % 3]), g.beginPath(), g.arc(x + b * (0.12 + 0.19 * (i % 5)), cut + (h - cut) * (0.32 + 0.24 * ((i / 5) | 0)), b * 0.13, 0, 7), g.fill();
    g.restore();
  }
};
const gable = (g, w, h) => {
  ground(g, w, h, '#96684d'); const top = h * 0.03, eave = h * 0.24;
  g.beginPath(), g.moveTo(0, h), g.lineTo(0, eave), g.lineTo(w / 2, top), g.lineTo(w, eave), g.lineTo(w, h), g.closePath(), (g.fillStyle = '#4c5c5c'), g.fill(), g.save(), g.clip();
  (g.fillStyle = '#23292a'), g.fillRect(0, h * 0.52, w, h), (g.fillStyle = 'rgba(200,220,220,.2)'), g.fillRect(w * 0.56, 0, w * 0.13, h);
  (g.fillStyle = '#e2e4de'); for (const x of [0, 0.25, 0.5, 0.75, 0.975]) g.fillRect(w * x, 0, 8, h); for (const y of [0.24, 0.38, 0.52, 0.76]) g.fillRect(0, h * y, w, 7); g.restore();
  (g.strokeStyle = '#e2e4de'), (g.lineWidth = 12), g.beginPath(), g.moveTo(0, eave), g.lineTo(w / 2, top), g.lineTo(w, eave), g.stroke();
};
const cut = (back, text, face, k, ink, edge) => (g, w, h) => { back(g, w, h); says(g, text, w / 2 + 3, h * 0.54 + 3, w * 0.96, face, h * k, edge, 800), says(g, text, w / 2, h * 0.54, w * 0.96, face, h * k, ink, 800); };
const jgr = (g, w, h) => { ground(g, w, h, '#e2e2dd'); says(g, 'G', w * 0.62, h * 0.32, w * 0.6, 'slab', h * 0.5, '#4a4f58'), says(g, 'J', w * 0.3, h * 0.5, w * 0.4, 'slab', h * 0.55, '#4a4f58'), says(g, 'R', w * 0.62, h * 0.7, w * 0.6, 'slab', h * 0.5, '#b8402f'); };

const greek = [90, 124, (g, w, h) => { ground(g, w, h, '#e9ecef'); (g.fillStyle = '#2c5aa0'); for (let k = 0; k < 5; k++) g.fillRect((w * k * 2) / 9, 0, w / 9, h); g.fillRect(0, 0, w * 0.55, h * 0.4), (g.fillStyle = '#e9ecef'), g.fillRect(w * 0.22, 0, w * 0.11, h * 0.4), g.fillRect(0, h * 0.16, w * 0.55, h * 0.08); }];

const WHITE = 0xe2e2dd, YELLOW = 0xd9bb74, BRICK = 0x96684d, PIPE = 0xdcd9ce;
const GF = 7.2, FH = 2.9, up = (k) => GF + FH * (k - 1);
/** A white grid of open loggias before the wall. posts: where its pillars stand; from, to: storeys; out: how far it comes out. */
const grid = (f, posts, from, to, out, top) => {
  const a = posts[0], z = posts.at(-1) + 0.35, boxes = [], rails = [], panes = [];
  for (const u of posts) boxes.push([f, u, u + 0.35, up(from), top, 0, out, WHITE]);
  for (let k = from; k <= to; k++) {
    boxes.push([f, a, z, up(k) - 0.18, up(k) + 0.16, 0, out - 0.03, WHITE]);
    posts.slice(1).forEach((u, i) => (rails.push([f, posts[i] + 0.35, u, up(k) + 0.16, 0.85, out - 0.12, 'bars', 0xecece6]), panes.push([f, posts[i] + 0.6, u - 0.25, up(k) + 0.17, up(k) + 2.4, 0.04, WINDOW, 0, 1, k])));
  }
  boxes.push([f, a, z, top - 0.35, top, -0.02, out - 0.03, WHITE]);
  return { boxes, rails, panes };
};
const grids = [grid('S', [0.1, 3.9, 7.6], 2, 5, 1.3, up(6) + 0.4), grid('S', [9.6, 12.8, 16, 18.95], 2, 2, 1.5, up(3) + 0.1), grid('S', [10.2, 14, 17.8], 3, 6, 0.9, 26.4), grid('E', [0.2, 3.4], 3, 5, 2, up(6) + 1.2)];
const all = (what) => grids.flatMap((g) => g[what]);
const market = {
  name: 'posidonos-h1 market', at: AT, seed: 32191, levels: 7, gf: GF, fh: FH, back: 0, first: 2, sun: true, paint: 0xd6d1c5, slab: [0.24, WHITE], flats: { rail: 'bars', iron: 0xecece6, cloth: false },
  ring: [[33.2, 7, 0], [12.8, 17.8, 1], [10.8, 14.4, 2], [8.5, 17.1, 1], [0.3, -0.5, 2], [10.4, -5.8, 2], [9.4, -7.8, 0], [13.4, -9.8, 2], [14.3, -8.1, 2], [25.6, -13.9, 2], [27.5, -10.3, 2], [24.8, -8.9, 2]],
  // the canopy over the door has its ridge at right angles to the wall: each half hangs on a line that runs out along the ridge
  frames: { E: { wall: 1 }, R: { wall: 2 }, S: { wall: 3 }, L: { wall: 4 }, left: { wall: 1, from: [1.95, 0], to: [1.95, 4.4] }, right: { wall: 1, from: [1.95, 4.4], to: [1.95, 0] } },
  storeys: { 1: [[3.91, 'blind']], 2: [[3.54, 'blind']], 3: [[19.42, 'blind']], 4: [[11.44, 'blind']] },
  plain: [['S', 0, null, -0.8, GF, 0, BRICK], ['E', 0, null, -0.8, GF, 0, BRICK], ['R', 0, null, -0.8, GF, 0, BRICK], ['L', 0, null, -0.8, GF, 0, BRICK]],
  panes: [...all('panes'), ...[1, 3.9, 10.2, 13.2].map((u) => ['S', u, u + 2.1, 7.9, 9.7, 0.54, WINDOW, 0, 2, 1]), ['E', 0.6, 1.9, 7.9, 9.4, 0.05, WINDOW, 0, 1, 1], ['E', 2.6, 3.2, 10.9, 12.1, 0.05, WINDOW, 0, 1, 2]],
  boxes: [...all('boxes'), ['S', 7.95, 9.6, up(2), 24.5, 0, 0.03, YELLOW], ['S', 18.15, 19.42, up(3), 24.5, 0, 0.03, YELLOW], ['E', 0, 3.91, GF, up(3) - 0.18, 0, 0.03, YELLOW], ['S', 0, 17, GF, up(2) - 0.18, 0, 0.5, WHITE], ['S', 0, 19.42, GF - 0.1, GF + 0.06, 0, 0.56, 0x8a5f47],
    ...[6.6, 7.8, 17.2].flatMap((u) => [['S', u, u + 0.13, 0, 5.7, 0, 0.16, PIPE], ['S', u - 0.12, u + 0.25, 5.7, 6.1, 0, 0.3, PIPE]]),
    ['E', 0, 0.16, 5.95, 6.15, 0, 4.4, WHITE], ['E', 3.74, 3.9, 5.95, 6.15, 0, 4.4, WHITE], ['E', 0, 0.16, 0, 5.95, 4.2, 4.36, WHITE], ['E', 3.74, 3.9, 0, 5.95, 4.2, 4.36, WHITE], ['E', 0, 3.9, 5.95, 6.12, 4.24, 4.38, WHITE],
    ...[10.9, 12.4, 13.9].map((u) => ['S', u, u + 0.06, GF, 11, 0.9, 0.96, 0xcfd2d2])],
  rails: all('rails'),
  cloths: [['left', 0, 4.4, 7.15, 1.95, 1.05, 0xbfcac4], ['right', 0, 4.4, 7.15, 1.95, 1.05, 0xbfcac4]],
  hedges: [['S', 0.2, 16.4, 1.4, 1.3], ['S', 0.2, 17.2, 3.6, 1]],
  boards: [...[0, 1, 2, 3].map((k) => ['S', 4.855 * k, 4.855 * (k + 1), 0, 7.08, 0.02, 'posidonos-h1 brick']), ['R', 0, 3.54, 0, 7.08, 0.02, 'posidonos-h1 brick'],
    ['S', 0.9, 5.7, 1.4, 5.1, 0.06, 'posidonos-h1 fruit', 0.12], ['S', 8.6, 15.9, 1.4, 5.1, 0.06, 'posidonos-h1 window', 0.2], ['E', 0.02, 3.88, 0, 7.1, 0.06, 'posidonos-h1 gable', 0.15],
    ['S', 3.4, 11.9, 6.15, 7.02, 0.1, 'posidonos-h1 name', 0.35], ['S', 12.5, 15.6, 5.4, 5.95, 0.08, 'posidonos-h1 self', 0.3], ['S', 7.7, 8.9, 7.9, 9.4, 0.53, 'posidonos-h1 jgr'], ['S', 12.46, 13.4, 9.3, 10.6, 0.93, 'posidonos-h1 greek']],
  pictures: {
    'posidonos-h1 brick': [290, 424, bricks], 'posidonos-h1 fruit': [430, 330, shopfront(3, true)], 'posidonos-h1 window': [580, 296, shopfront(4, false)], 'posidonos-h1 gable': [300, 550, gable],
    'posidonos-h1 name': [700, 72, cut(bricks, 'ΣΚΛΑΒΕΝΙΤΗΣ', 'plain', 0.92, '#dcdcd6', '#2b2a2a')], 'posidonos-h1 jgr': [110, 138, jgr],
    'posidonos-h1 self': [310, 55, (g, w, h) => { bricks(g, w, h); says(g, 'self', w * 0.2, h * 0.5, w * 0.36, 'plain', h * 0.8, '#e8c04a', 800), says(g, 'service', w * 0.65, h * 0.5, w * 0.6, 'plain', h * 0.8, '#e0952c', 800); }],
    'posidonos-h1 greek': greek,
  },
  glows: [['E', 1.95, 1.6, 3.4, 3, 2.6, 1.3]],
  street: [['clear', 'S', 5, 6, 7, 'tree'], ['clear', 'S', 15, 6, 7, 'tree'], ['mulberry', 'S', 1, 6.9, 0.6], ['lamp', 'S', 7.4, 2.5], ['lamp', 'S', 17.6, 2.5]],
};

const SEA = 0xa9cabf, CONCRETE = 0xb9b0a1, BLUE = 0x274a86;
const HG = 6.6, HF = 3.05, at = (k) => HG + HF * (k - 1), eight = [1, 2, 3, 4, 5, 6, 7, 8];
// the balconies are bowed, and step out once more towards the supermarket, while the wall behind them is straight
const BOW = [[0, 0.9], [4, 1.35], [8, 1.55], [10.6, 1.4], [11.6, 2.2], [15.7, 1.9]];
const EDGE = [[0, 0], ...BOW, [15.7, 0]], sides = EDGE.slice(1).map((p, i) => [`b${i}`, EDGE[i], p, Math.hypot(p[0] - EDGE[i][0], p[1] - EDGE[i][1])]);
const hotel = {
  name: 'posidonos-h1 hotel', at: AT, seed: 32201, levels: 9, gf: HG, fh: HF, back: 0, first: 1, sun: true, paint: CONCRETE, slab: [0.2, 0xcfcabd], flats: { rail: 'glass', iron: SEA, cloth: false },
  ring: [[-8.1, -16.3, 2], [13.1, -27.4, 2], [14, -25.7, 2], [21.8, -29.7, 2], [28.2, -17.6, 2], [-0.8, -2.4, 1]],
  frames: { H: { wall: 5 }, N: { wall: 0 }, M: { wall: 4 }, ...Object.fromEntries(sides.map(([n, from, to]) => [n, { wall: 5, from, to }])) },
  storeys: { 5: [[15.7, 'blind']] },
  // the pavement falls away before the hotel, and its door is reached over a ramp
  plain: [['H', 0, null, -1.5, HG, 0, CONCRETE], ['N', 0, null, -1.5, HG, 0, CONCRETE], ['M', 0, null, -1.5, HG, 0, CONCRETE]],
  panes: [...eight.flatMap((k) => [0.7, 4.6, 8.6, 12.5].map((u) => ['H', u, u + 2.5, at(k) + 0.05, at(k) + 2.3, 0.04, WINDOW, 0, 1, k])),
    ['H', 0.35, 2.3, 1.2, 3.4, 0.05, BIG, OFFICE], ['H', 0.35, 2.3, 4.5, 6.1, 0.05, BIG, OFFICE], ['H', 3, 7.9, 4.6, 6.1, 0.05, BIG, OFFICE, 3], ['H', 8.8, 15.3, 4.6, 6.1, 0.05, BIG, OFFICE, 4],
    ['H', 2.9, 5.3, 0.05, 3.2, 0.05, BIG, OFFICE, 2], ['H', 5.5, 7.9, 0.05, 3.2, 0.05, DOOR], ['H', 8.8, 15.3, 0.1, 3.3, 0.05, BIG, SMALL, 4]],
  boxes: [
    ...eight.flatMap((k) => [...sides.map(([n, , , long]) => [n, 0, long, at(k) - 0.2, at(k) + 0.06, -0.1, 0, 0xcfcabd]), ...[[3.93, 1.25], [7.93, 1.45], [11.6, 2.05]].map(([u, o]) => ['H', u, u + 0.12, at(k), at(k) + HF - 0.2, 0, o, 0xc9c2b4])]),
    ...sides.map(([n, , , long]) => [n, 0, long, 33, 33.2, -0.2, 0, 0xe4e6e2]), ...BOW.map(([u, o]) => ['H', Math.max(0, u - 0.12), Math.max(0.12, u), 30.9, 33, o - 0.2, o - 0.06, 0xe4e6e2]),
    ...[[0.35, 2.3], [3, 7.9], [8.8, 15.3]].flatMap(([a, z]) => [['H', a - 0.1, z + 0.1, 6.1, 6.24, 0, 0.12, BLUE], ['H', a - 0.1, z + 0.1, 4.42, 4.54, 0, 0.12, BLUE]]),
    ['H', 2.6, 8.4, 3.4, 4.55, 0, 3, 0xd9d8d1], ['H', 2.75, 3.05, 0, 3.4, 2.5, 2.8, 0xd9d8d1], ['H', 2.7, 8.4, -1.5, 0, 0, 3, 0xa8a399], ['H', 8.4, 15.7, 3.45, 4.3, 0, 1.2, 0xc2bcae], ['H', 0, 2.5, -1.5, 0.75, 2.6, 2.8, 0x9b958a], ['H', 2.5, 2.7, -1.5, 0.75, 0.1, 3.05, 0x9b958a],
    ...[3.5, 5.4, 7.3].map((u) => ['H', u, u + 0.06, 4.55, 8, 2.6, 2.66, 0xd4d6d6])],
  floors: eight.flatMap((k) => [['H', EDGE, at(k) + 0.03, true, 0xa9a294], ['H', EDGE, at(k) - 0.18, false, 0xc4bcad]]),
  rails: eight.flatMap((k) => sides.map(([n, , , long]) => [n, 0, long, at(k) + 0.06, 1, -0.05, 'glass', SEA])),
  hedges: [['H', 0.2, 2.3, 2.2, 0.8]],
  boards: [['H', 2.62, 8.38, 3.42, 4.53, 3.03, 'posidonos-h1 poseidon', 0.4], ['H', 8.6, 15.5, 3.5, 4.25, 1.23, 'posidonos-h1 pool', 0.3], ['H', 8.5, 9.4, 0.2, 2.9, 1.3, 'posidonos-h1 banner'],
    ...[[3.56, 'eu'], [5.46, 'greek'], [7.36, 'eu']].map(([u, n]) => ['H', u, u + 0.7, 6.4, 7.8, 2.63, `posidonos-h1 ${n}`])],
  pictures: {
    'posidonos-h1 poseidon': plate(640, 124, '#dddcd5', [['HOTEL', 0.24, 'plain', 42, '#55554f'], ['Poseidon', 0.67, 'plain', 72, '#55554f']]),
    'posidonos-h1 pool': [690, 76, cut((g, w, h) => ground(g, w, h, '#b9b3a6'), 'restaurant - pool - bar', 'plain', 0.78, '#eceae2', '#54514a')],
    'posidonos-h1 banner': [90, 270, (g, w, h) => { ground(g, w, h, '#2b62a8'); (g.fillStyle = '#a9cfe8'), g.fillRect(0, h * 0.2, w, h * 0.36), (g.fillStyle = '#eef4f8'); for (const y of [0.08, 0.3, 0.42, 0.7, 0.78]) g.fillRect(w * 0.15, h * y, w * 0.7, h * 0.04); }],
    'posidonos-h1 greek': greek,
    'posidonos-h1 eu': [60, 120, (g, w, h) => { ground(g, w, h, '#27479a'); (g.fillStyle = '#e8c93e'); for (let k = 0; k < 12; k++) g.fillRect(w / 2 + Math.cos(k * 0.5236) * 17 - 2, h / 2 + Math.sin(k * 0.5236) * 17 - 2, 4, 4); }],
  },
  glows: [['H', 5.4, 1.6, 3.4, 3, 2.4, 1.3], ['H', 12, 1.4, 3, 2.4, 2, 1]],
  street: [['clear', 'H', 3, 6, 6, 'tree'], ['clear', 'H', 12, 6, 6, 'tree']],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '6_52': { 32191: market, 32201: hotel } };
