// Υμηττού, the low white house of «DAMES» (map house 22_31/13381). Mapillary 373839568143574 and 681258716303990 (February 2022), with 723682235612980 and 307573498100535 for the views along the avenue.
// The map gives it 7 storeys, the photographs show two. They also set the wall about 2.8 m farther from the cameras than the map does: sizes read off them are therefore taken 1.2 times.
import { BIG, CAFE, DOOR, WINDOW, ground } from './draw.js';

const AT = [1094, 1047];
const WHITE = 0xe9e8e4, BLACK = 0x1b1b1c, IRON = 0x232323;

// Drawn by hand: none of the game's faces has the fat stems and hairlines of this sign. Each letter stands in a box 100 high.
const LETTERS = [
  [94, (g) => { g.fillRect(0, 0, 50, 5), g.fillRect(0, 95, 50, 5), g.fillRect(12, 0, 26, 100); g.beginPath(), g.moveTo(38, 0), g.bezierCurveTo(112, 0, 112, 100, 38, 100), g.lineTo(38, 95), g.bezierCurveTo(74, 95, 74, 5, 38, 5), g.fill(); }],
  [100, (g) => { g.fillRect(0, 95, 32, 5), g.fillRect(52, 95, 48, 5), g.fillRect(24, 62, 44, 5); g.beginPath(), g.moveTo(44, 0), g.lineTo(56, 0), g.lineTo(92, 100), g.lineTo(62, 100), g.lineTo(42, 24), g.lineTo(19, 100), g.lineTo(13, 100), g.fill(); }],
  [126, (g) => { g.fillRect(0, 95, 32, 5), g.fillRect(80, 95, 46, 5), g.fillRect(2, 0, 38, 5), g.fillRect(90, 0, 36, 5), g.fillRect(14, 0, 6, 100), g.fillRect(90, 0, 26, 100); g.beginPath(), g.moveTo(14, 0), g.lineTo(42, 0), g.lineTo(68, 72), g.lineTo(90, 0), g.lineTo(94, 6), g.lineTo(62, 100), g.lineTo(54, 100), g.fill(); }],
  [84, (g) => { g.fillRect(0, 0, 80, 5), g.fillRect(0, 95, 84, 5), g.fillRect(12, 0, 26, 100), g.fillRect(38, 47, 26, 5), g.fillRect(61, 34, 4, 31); g.beginPath(), g.moveTo(52, 4), g.lineTo(80, 0), g.lineTo(80, 32), g.lineTo(76, 32), g.fill(); g.beginPath(), g.moveTo(52, 96), g.lineTo(84, 100), g.lineTo(84, 66), g.lineTo(80, 66), g.fill(); }],
  [74, (g) => {
    g.fillRect(63, 2, 4, 32), g.fillRect(5, 64, 4, 35); g.lineWidth = 7;
    g.beginPath(), g.moveTo(65, 32), g.bezierCurveTo(58, -4, 12, -4, 12, 26), g.stroke(), g.beginPath(), g.moveTo(66, 72), g.bezierCurveTo(66, 104, 14, 106, 7, 66), g.stroke();
    g.lineWidth = 23; g.beginPath(), g.moveTo(20, 20), g.bezierCurveTo(16, 54, 62, 44, 57, 80), g.stroke();
  }],
];
function dames(g, w, h) {
  ground(g, w, h, '#e9e8e4'); const m = w / 7.4, k = (m * 1.15) / 100, gap = (7.0 * m / k - 478) / 4;
  for (const [dx, dy, col] of [[0.07, 0.06, '#b4b6bc'], [0, 0, '#17171a']]) {
    let x = 0.2 * m + dx * m; (g.fillStyle = col), (g.strokeStyle = col);
    for (const [wide, draw] of LETTERS) g.save(), g.translate(x, h * 0.5 - 50 * k + dy * m), g.scale(k, k), draw(g), g.restore(), (x += (wide + gap) * k);
  }
}
const slats = (g, w, h) => { ground(g, w, h, '#111112'); for (let x = 4; x < w; x += 13) (g.fillStyle = x % 2 ? '#2b2a29' : '#232323'), g.fillRect(x, h * 0.05, 7, h * 0.95); (g.fillStyle = '#080808'), g.fillRect(w * 0.42, h * 0.1, w * 0.3, h * 0.9); };
const tiles = (g, w, h) => { ground(g, w, h, '#8d857b'); for (let x = 0; x < w; x += 12) (g.fillStyle = '#625b54'), g.fillRect(x, 0, 4, h), (g.fillStyle = '#aaa297'), g.fillRect(x + 6, 0, 3, h); (g.fillStyle = 'rgba(40,36,32,.45)'), g.fillRect(0, h * 0.48, w, 3); };

/** A hood of tiles on a thin white board, which is what one sees from below. */
const hoods = [[0.65, 2.5, 9.1], [3.85, 5.45, 9.65], [6.65, 8.3, 9.1], [8.4, 11.6, 9.75], [12.25, 13.75, 9.1]];
const balconies = [[3.5, 6.3], [8.8, 11.8]];
const house = {
  name: 'imittou-h9 dames', at: AT, seed: 13381, levels: 2, gf: 6, fh: 5, back: 0, first: 9, paint: WHITE, slab: [0.2, WHITE],
  ring: [[4.2, -2.5, 1], [-7.8, 5.4, 0], [-16.2, -7.2, 2], [-6.2, -13.8, 2], [-2.7, -8.5, 2], [-0.6, -9.8, 0]],
  frames: { N: { wall: 0 } },
  storeys: { 0: [[14.43, 'blind']], 2: [[11.95, 'blind']], 3: [[6.36, 'blind']], 4: [[2.47, 'blind']] },
  plain: [['N', 0, 1.05, -0.8, 3.2, 0, 0xa39b90, 0.7], ['N', 1.05, null, -0.8, 3.2, 0, BLACK], ['N', 0, null, 3.2, 6, 0, WHITE]],
  panes: [
    ['N', 1.5, 3.9, 1.3, 2.15, 0.05, BIG, CAFE], ['N', 1.5, 3.9, 2.25, 3.05, 0.05, BIG, CAFE], ['N', 4.3, 5.7, 0.9, 2.95, 0.05, BIG, CAFE], ['N', 5.8, 6.7, 0, 2.6, 0.05, DOOR], ['N', 9.9, 14.25, 0.15, 3.05, 0.05, BIG, CAFE, 4],
    ['N', 1.2, 2.35, 7.75, 9.05, 0.04, WINDOW, 0, 1, 1], ['N', 7, 8.05, 7.75, 9.05, 0.04, WINDOW, 0, 1, 1], ['N', 12.5, 13.55, 7.75, 9.05, 0.04, WINDOW, 0, 1, 1],
    ['N', 4.1, 5.2, 7.3, 9.45, 0.04, WINDOW, 0, 1, 1], ['N', 9.45, 10.55, 7.3, 9.45, 0.04, WINDOW, 0, 1, 1],
  ],
  boxes: [
    ['N', 0, 14.43, 3.2, 5.95, 0, 0.25, WHITE], ['N', 4.4, 11.8, 3.42, 6.8, 0, 1, WHITE],
    ['N', 0, 14.43, 10.85, 11.1, 0, 0.12, 0xd8d6d0], ['N', 14.1, 14.22, 5.95, 10.85, 0, 0.12, 0xd8d6d0],
    ['N', 2.8, 3.4, 8, 8.5, 0, 0.35, 0xc9c8c2], ['N', 8.3, 8.75, 8, 8.5, 0, 0.35, 0xc9c8c2],
    ...hoods.map(([a, z, y]) => ['N', a, z, y - 0.05, y, 0, 0.7, 0xd5d1c8]),
    ...balconies.flatMap(([a, z]) => [['N', a, z, 7.05, 7.25, 0, 0.9, WHITE], ['N', a + 0.3, z - 0.3, 6.82, 7.05, 0, 0.6, WHITE],
      ...[a, z - 0.04].flatMap((u) => [['N', u, u + 0.04, 8.2, 8.25, 0, 0.88, IRON], ...[0.2, 0.42, 0.64].map((o) => ['N', u, u + 0.03, 7.25, 8.2, o, o + 0.03, IRON])])]),
    // The pergola: posts and beams, and the canvas pushed back to the wall.
    ['N', 6.3, 14.35, 3.2, 3.36, 2.6, 2.72, BLACK], ...[6.3, 7.62, 8.94, 10.26, 11.58, 12.9, 14.25].map((u) => ['N', u, u + 0.1, 3.22, 3.34, 0.05, 2.6, BLACK]),
    ['N', 6.4, 14.25, 3.35, 3.4, 0.05, 1.6, 0x4a4947], ['N', 8.75, 8.87, -0.4, 3.2, 2.6, 2.72, BLACK], ['N', 14.23, 14.35, -0.4, 3.2, 2.6, 2.72, BLACK],
  ],
  rails: [...balconies.map(([a, z]) => ['N', a, z, 7.25, 1, 0.88, 'ornate', IRON]), ['N', 9.9, 14.2, 0, 0.9, 2.66, 'bars', IRON]],
  street: [['planter', 'N', 9.4, 2.2], ['planter', 'N', 12.4, 2.2]],
  boards: [['N', 4.4, 11.8, 3.42, 6.8, 1.02, 'dames', 0.2], ['N', 7.1, 9.6, 0, 3.1, 0.06, 'slats'], ...hoods.map(([a, z, y]) => ['N', a, z, y, y + 0.4, 0.72, 'tiles', 0, 0.66])],
  pictures: { dames: [666, 304, dames], slats: [200, 248, slats], tiles: [180, 50, tiles] },
  glows: [['N', 12, 1.4, 3, 2.6, 2, 1.2]],
};

export const PORTRAITS = { '22_31': { 13381: house } };
