// Αμερικής with Βαλαωρίτου: four office houses. Measured on Mapillary 507881457544054, 487689506331994, 696961405048191, 359020819692795, 2155832367912918, 553456949443453, 534130228296340, 821885932267367, 401156268859629, 500175011646142, 2955107738040030 (March to August 2022).
// The cameras of these photos stand some metres off, so widths follow the map and only the proportions follow the photos.
import { BAKERY, BIG, CAFE, CLOTHES, DOOR, OFFICE, SHOP, SMALL, ground, plate, says } from './draw.js';

// All trees here kept their leaves in the photos of March, so they are of the evergreen kind though they bear no oranges.
const AT = [111, -338];
const steps = (n, f) => Array.from({ length: n }, (_, k) => f(k)).flat();

const SLATE = 0x3d4550, MILK = 0x9dadb8, CHROME = 0xb3babf, PALE = 0xa8a49b, BROWN = 0x3f2e29, PILLAR = 0x8d877d;
const glassRow = (k) => 4.6 + 3.1 * k;
function oxford(g, w, h) {
  ground(g, w, h, '#d9cda6'), says(g, 'α', w * 0.09, h * 0.62, w * 0.1, 'plain', h * 0.3, '#3b3a36'), says(g, 'OXFORD COMPANY', w * 0.55, h * 0.62, w * 0.78, 'plain', h * 0.24, '#3b3a36', 500);
  (g.fillStyle = '#26282a'), g.fillRect(0, h - 6, w, 6), g.fillRect(0, 0, 5, h), g.fillRect(w - 5, 0, 5, h);
}
const louvre = (g, w, h) => { ground(g, w, h, '#191a1c'); (g.fillStyle = '#303236'); for (let y = 4; y < h * 0.8; y += 9) g.fillRect(0, y, w, 3); (g.fillStyle = '#5c6066'), g.fillRect(0, h * 0.82, w, h * 0.18); };
const blue = {
  name: 'amerikis-h2 blue', at: AT, seed: 28987, levels: 6, gf: 4.6, fh: 3.1, back: 0, first: 9, sun: true, paint: SLATE, slab: [0.2, 0x7d858c],
  ring: [[-26.4, 4.1, 1], [-10.6, -6.5, 1], [4.3, 15.6, 0], [-8.9, 24.4, 2], [-14.5, 16, 2], [-17.2, 17.8, 0]],
  frames: {
    N: { wall: 0 }, V: { wall: 1 }, NA: { wall: 0, from: [2.6, -3.5], to: [18.97, -3.5] }, VA: { wall: 1, from: [0, -2.6], to: [23.15, -2.6] },
    ne: { wall: 0, from: [18.97, -3.5], to: [18.97, 0] }, ve: { wall: 1, from: [0, 0], to: [0, -2.6] },
  },
  storeys: { 0: [[18.97, 'blind']], 1: [[26.65, 'blind']] },
  plain: [['NA', 0, 11.6, -0.8, 4.6, 0, 0x3a3b3d], ['NA', 11.6, null, -0.8, 4.6, 0, 0xcdc3a4], ['VA', 0, null, -0.8, 4.6, 0, 0x37383a], ['ne', 0, null, -0.8, 4.6, 0, PILLAR], ['ve', 0, null, -0.8, 4.6, 0, PILLAR]],
  panes: [
    ...steps(5, (k) => [['N', 0.1, 18.9, glassRow(k) + 1.15, glassRow(k) + 2.75, 0.04, BIG, OFFICE, 11, k + 1], ['V', 0.1, 23.3, glassRow(k) + 1.15, glassRow(k) + 2.75, 0.04, BIG, OFFICE, 13, k + 1]]),
    ['NA', 0.15, 4.2, 0.05, 2.75, 0.05, BIG, CLOTHES, 2], ['NA', 4.4, 9.2, 0.05, 2.9, 0.05, BIG, CLOTHES, 3], ['NA', 9.5, 11.4, 0, 2.7, 0.05, DOOR],
    ['VA', 17.9, 23, 0.05, 2.75, 0.05, BIG, CLOTHES, 3], ['VA', 17.9, 23, 3.5, 4.5, 0.05, BIG, CLOTHES, 3], ['VA', 6.4, 11.6, 0.1, 3.2, 0.05, BIG, SMALL, 3], ['VA', 12.4, 16.8, 0.1, 3.2, 0.05, BIG, OFFICE, 2], ['VA', 1, 5.4, 0.1, 3.2, 0.05, BIG, CAFE, 2],
  ],
  boxes: [
    ...steps(5, (k) => { const y = glassRow(k); return [
      ['N', 0, 18.97, y - 0.32, y + 0.45, 0, 0.07, SLATE], ['N', 0, 18.97, y + 0.45, y + 1.15, 0, 0.05, MILK], ['V', 0, 23.4, y - 0.32, y + 0.45, 0, 0.07, 0x6d737a], ['V', 0, 23.4, y + 0.45, y + 1.15, 0, 0.05, k % 2 ? MILK : BROWN],
      ['N', 0, 18.97, y + 0.43, y + 0.48, 0, 0.1, CHROME], ['N', 0, 18.97, y + 1.12, y + 1.17, 0, 0.1, CHROME], ['V', 23.4, 26.65, y + 1.5, y + 1.54, 0, 0.12, 0x6c6962], ['V', 23.4, 26.65, y + 0.02, y + 0.06, 0, 0.12, 0x6c6962],
    ]; }),
    ...steps(12, (k) => [['N', Math.min(0.05 + 1.71 * k, 18.89), Math.min(0.13 + 1.71 * k, 18.97), 4.28, 20.1, 0, 0.13, CHROME]]),
    ...steps(14, (k) => [['V', 0.05 + 1.785 * k, 0.12 + 1.785 * k, 4.28, 20.1, 0, 0.13, 0x8f959a]]),
    ['V', 23.45, 26.65, 4.28, 20.1, 0, 0.1, PALE], ['V', 25, 25.05, 4.28, 20.1, 0, 0.12, 0x6c6962],
    ['N', 0, 18.97, 19.85, 20.25, 0, 0.16, SLATE], ['V', 0, 26.65, 19.86, 20.24, 0, 0.16, SLATE],
    ...[0.02, 8.7, 17.6].map((u) => ['N', u, u + 0.8, -0.8, 4.6, -0.8, -0.02, PILLAR]), ...[1, 6.4, 11.6, 16.8, 21.6].map((u) => ['V', u, u + 0.75, -0.8, 4.6, -0.7, -0.02, PILLAR]),
    ...[[2.2, 1], [4, 1], [9.4, 1], [2.4, 2], [12.6, 1], [15.8, 3], [8, 3]].map(([u, k]) => ['N', u, u + 0.9, glassRow(k) + 1.2, glassRow(k) + 1.8, 0.1, 0.6, 0xd3d1c8]),
    ...[[8, 0], [13.2, 0], [17.4, 1], [4.2, 1], [10.6, 2]].map(([u, k]) => ['V', u, u + 0.9, glassRow(k) + 1.2, glassRow(k) + 1.8, 0.1, 0.6, 0xcac8bf]),
  ],
  floors: [['N', [[0, 0], [18.97, 0], [18.97, -3.5], [0, -3.5]], 4.3, false, 0x55565a], ['V', [[0, 0], [23.15, 0], [23.15, -2.6], [0, -2.6]], 4.3, false, 0x55565a]],
  rails: [['N', 0.1, 18.8, 20.25, 0.9, 0, 'bars', 0x6a7075], ['V', 0.1, 26.5, 20.25, 0.9, 0, 'bars', 0x6a7075]],
  cloths: [['VA', 6, 16.9, 3.9, 2.4, 0.5, 0x33373a]],
  boards: [['NA', 0.15, 4.2, 2.8, 4.28, 0.06, 'oxford', 0.35], ['NA', 4.4, 9.2, 2.95, 4.28, 0.06, 'louvre'], ['VA', 17.9, 23, 2.78, 3.46, 0.07, 'oxford2', 0.35]],
  pictures: { oxford: [420, 154, oxford], oxford2: [420, 56, oxford], louvre: [240, 66, louvre] },
  glows: [['NA', 3, 1.2, 3, 2.4, 2.2, 1.1], ['VA', 20.4, 1.2, 3, 2.4, 2.2, 1.1]],
  street: [['orange', 'N', 5.6, 1.6, 1.35], ['orange', 'N', 11.4, 1.6, 1.5], ...[1.6, 3.6, 8.4, 14, 16.4].map((u) => ['bollard', 'N', u, 1.9])],
};

const WHITE = 0xd6d2c7, CONCRETE = 0xb9b4a8, SOFFIT = 0x3b3d42, WOOD = 0x9a5a2c;
const up = (k) => 4.6 + 3.1 * k;
const bays = [3.7, 7.1, 10.5, 13.9, 17.3];
const nBays = [3.2, 6.8, 10.4, 13.95];
function rizos(g, w, h) {
  ground(g, w, h, '#15130f'), says(g, 'RIZOS', w * 0.5, h * 0.12, w * 0.6, 'plain', h * 0.1, '#b79a5a', 500);
  for (let r = 0; r < 4; r++) { (g.fillStyle = '#4a3416'), g.fillRect(w * 0.08, h * (0.38 + 0.15 * r), w * 0.84, 4); for (let k = 0; k < 13; k++) (g.fillStyle = ['#c08a3e', '#7c4a24', '#d8c08a'][(k + r) % 3]), g.fillRect(w * (0.09 + 0.063 * k), h * (0.32 + 0.15 * r), w * 0.042, h * 0.055); }
  (g.fillStyle = '#5b5348'), g.fillRect(w * 0.49, h * 0.22, 5, h * 0.78);
}
const concrete = {
  name: 'amerikis-h2 concrete', at: AT, seed: 28992, levels: 5, gf: 4.6, fh: 3.1, back: 0, first: 9, sun: true, paint: WHITE, slab: [0.25, CONCRETE],
  // The outline of the map is that of the storey that hangs out: the wall below it stands back on both streets.
  ring: [[-1.46, -7.94, 1], [10.4, -15.5, 0], [21.7, 1.8, 0], [9.85, 9.46, 1]],
  frames: {
    N: { wall: 0 }, V: { wall: 3 }, NA: { wall: 0, from: [0, -2.5], to: [11.47, -2.5] }, VA: { wall: 3, from: [2.5, -2.6], to: [20.7, -2.6] },
    ne: { wall: 0, from: [0, 0], to: [0, -2.5] }, ve: { wall: 3, from: [20.7, -2.6], to: [20.7, 0] },
  },
  storeys: { 0: [[14.07, 'blind']], 3: [[20.7, 'blind']] },
  plain: [['NA', 0, 3.4, -0.8, 4.6, 0, 0xc9c4b6], ['NA', 3.4, null, -0.8, 4.6, 0, 0x3a2c22], ['VA', 0, null, -0.8, 4.6, 0, 0x40372f], ['ne', 0, null, -0.8, 4.6, 0, WHITE], ['ve', 0, null, -0.8, 4.6, 0, WHITE]],
  panes: [
    ...steps(4, (k) => [...[0, 1, 2].map((b) => ['N', nBays[b] + 0.1, nBays[b + 1] - 0.1, up(k) + 0.75, up(k) + 2.8, 0.04, BIG, OFFICE, 2, k + 1]), ...[0, 1, 2, 3].map((b) => ['V', bays[b] + 0.1, bays[b + 1] - 0.1, up(k) + 0.75, up(k) + 2.8, 0.04, BIG, OFFICE, 2, k + 1])]),
    ...steps(3, (k) => [['V', 2.3, 3.5, up(k) + 0.6, up(k) + 2.8, 0.04, BIG, OFFICE, 1, k + 1]]),
    ['NA', 0.9, 3.1, 0, 2.9, 0.05, SHOP, SMALL], ['NA', 3.8, 7.2, 0.9, 3.4, 0.05, SHOP, BAKERY, 2], ['NA', 7.6, 11.2, 0.9, 3.4, 0.05, SHOP, BAKERY, 2],
    ['VA', 0.3, 3.4, 0.9, 3.4, 0.05, SHOP, BAKERY, 2], ['VA', 3.7, 5, 0, 2.8, 0.05, DOOR], ['VA', 9.4, 12, 0, 2.9, 0.05, BIG, OFFICE, 2], ['VA', 12.6, 17.6, 0.1, 3, 0.05, SHOP, SMALL, 3],
  ],
  boxes: [
    ...steps(4, (k) => [['N', 3.1, 14.07, up(k), up(k) + 0.7, 0, 0.28, WHITE], ['V', 3.6, 17.4, up(k), up(k) + 0.42, 0, 0.3, WHITE], ['V', 3.65, 17.35, up(k) + 0.42, up(k) + 0.75, 0, 0.06, 0x6e7378]]),
    ...bays.map((u) => ['V', u - 0.08, u + 0.08, 4.9, 13.6, 0, 0.36, WHITE]), ...nBays.map((u) => ['N', u - 0.07, u + 0.07, 4.9, 13.6, 0, 0.32, WHITE]),
    ['N', 1.6, 14.07, 4.3, 4.95, 0, 1.4, CONCRETE], ['V', 0, 20.6, 4.3, 4.95, 0, 1.4, CONCRETE], ['N', 1.62, 14.07, 4.22, 4.3, 0, 1.36, SOFFIT], ['V', 0, 20.55, 4.22, 4.3, 0, 1.36, SOFFIT],
    ['N', 2.1, 15.15, 13.65, 14, 0, 2.2, WHITE], ['N', 2.12, 15.13, 13.56, 13.65, 0, 2.17, SOFFIT], ['N', 2.1, 15.15, 16.8, 17.4, 0, 2.2, WHITE], ['V', 0, 17.5, 13.65, 14, 0, 1.08, WHITE], ['V', 0, 17.48, 13.56, 13.65, 0, 1.05, SOFFIT], ['V', 0, 17.5, 16.8, 17.4, 0, 1.08, WHITE],
    ...[2.18, 6.45, 10.75].map((u) => ['N', u - 0.07, u + 0.07, 14, 16.8, 0, 2.15, WHITE]), ['N', 14.95, 15.13, 14, 16.8, 2, 2.18, WHITE], ...[3.7, 7.1, 10.5, 13.9, 17.42].map((u) => ['V', u - 0.07, u + 0.07, 14, 16.8, 0, 1.05, WHITE]),
    ...[3.3, 6.7, 10.2, 13.42].map((u) => ['N', u, u + 0.6, -0.8, 4.25, -0.65, -0.03, 0xc4bdad]), ...[3.7, 7.1, 10.5, 13.9, 17.3, 20].map((u) => ['V', u, u + 0.6, -0.8, 4.25, -0.65, -0.03, 0xc4bdad]),
    ['N', 3.95, 4.75, 3.1, 4, -0.5, -0.1, 0xb9b7ae], ['N', 7.35, 8.15, 2.9, 4.1, -0.5, -0.1, 0xb9b7ae], ['V', 13, 13.8, 8.6, 9.3, 0.1, 0.5, 0xd5d3ca],
    ['NA', 3.8, 11.3, 0.95, 1.05, 0.06, 0.5, WOOD], ['VA', 0.3, 3.4, 0.95, 1.05, 0.06, 0.5, WOOD], ...[4.4, 5.6, 6.8, 8.2, 9.4, 10.6].flatMap((u) => [['NA', u, u + 0.34, 0.7, 0.76, 0.75, 1.09, WOOD], ['NA', u + 0.03, u + 0.07, 0, 0.7, 0.9, 0.94, WOOD], ['NA', u + 0.27, u + 0.31, 0, 0.7, 0.9, 0.94, WOOD]]),
  ],
  rounds: [['N', 14.07, 0, 1.4, 4.3, 4.95, CONCRETE, 0, 90], ['N', 14.07, 0, 1.36, 4.22, 4.3, SOFFIT, 0, 90]],
  floors: [['N', [[0, 0], [14.07, 0], [14.07, -2.5], [0, -2.5]], 4.25, false, 0x6a665f], ['V', [[2.5, 0], [20.7, 0], [20.7, -2.6], [2.5, -2.6]], 4.25, false, 0x6a665f]],
  rails: [['N', 2.2, 15.05, 14, 0.9, 2.1, 'bars', 0xd6d2c7], ['V', 0, 17.4, 14, 0.9, 1, 'bars', 0xd6d2c7], ['N', 1.7, 14, 4.95, 0.45, 1.3, 'bars', 0xc9c9c4]],
  cloths: [['V', 0.8, 9.6, 3.7, 2.4, 0.35, 0x2b302f]],
  boards: [['NA', 8.4, 10.4, 3.5, 4.1, 0.07, 'bakers', 0.3], ['VA', 5.4, 8.9, 0, 3.7, 0.06, 'rizos', 0.3], ['N', 13.45, 13.99, 2.7, 3.05, 0, 'street']],
  pictures: { bakers: plate(220, 66, '#e6dfc4', [['The Bakers', 0.54, 'slab', 34, '#3a352b']]), rizos: [330, 350, rizos], street: plate(108, 70, '#24407a', [['ΟΔΟΣ', 0.2, 'plain', 14, '#eef0f4'], ['ΑΜΕΡΙΚΗΣ', 0.5, 'plain', 19, '#eef0f4'], ['AMERIKIS', 0.8, 'plain', 15, '#eef0f4']]) },
  glows: [['NA', 7.4, 1.3, 4, 2.4, 2.2, 1.2], ['VA', 3, 1.3, 3, 2.4, 2.2, 1.2]],
  street: [['orange', 'N', 6.6, 4.3, 1.2], ['orange', 'N', 10.4, 4.3, 1.4], ['orange', 'V', 15.6, 3.6, 1.8], ['orange', 'V', 4.6, 3.8, 0.9], ...[1.6, 3.6, 5.4, 8.4, 12.4].map((u) => ['bollard', 'N', u, 4.8])],
};

const BRONZE = 0xa2978b, INK = 0x1f1f22, CREAM = 0xd8cfb9;
const lift = (k) => 6 + 3.3 * k;
function boss(g, w, h) {
  const X = (u) => (u / 8.25) * w, Y = (y) => h - (y / 5.9) * h; ground(g, w, h, '#141416'), (g.fillStyle = '#24252a'), g.fillRect(0, 0, w, Y(5.1));
  for (const [a, z] of [[0.25, 2.8], [3, 5.2], [5.45, 8]]) {
    const f = g.createLinearGradient(X(a), Y(3), X(z), Y(0)); f.addColorStop(0, '#6b5238'), f.addColorStop(0.5, '#3a3029'), f.addColorStop(1, '#5a4a3a'), (g.fillStyle = f), g.fillRect(X(a), Y(2.95), X(z - a), Y(0.1) - Y(2.95));
    (g.strokeStyle = '#c9c6bd'), (g.lineWidth = 3), g.strokeRect(X(a) + 3, Y(4.85), X(z - a) - 6, Y(3.15) - Y(4.85));
  }
  for (const [u, col] of [[1.1, '#c3c04a'], [1.9, '#2b2e38'], [6.3, '#30343f'], [7.1, '#b9b3a4']]) (g.fillStyle = col), g.fillRect(X(u), Y(2.1), X(0.42), Y(0.9) - Y(2.1)), (g.fillStyle = '#ded9cd'), g.fillRect(X(u + 0.18), Y(2.3), X(0.08), Y(2.1) - Y(2.3));
  (g.fillStyle = '#c4c1b8'), g.fillRect(X(4.03), Y(2.9), 4, Y(0.1) - Y(2.9)), g.fillRect(X(4.16), Y(2.9), 4, Y(0.1) - Y(2.9));
  says(g, 'BOSS', X(4.1), Y(3.95), X(1.8), 'slab', h * 0.13, '#dcdad4'), says(g, 'HUGO BOSS', X(4.1), Y(3.42), X(1.7), 'plain', h * 0.034, '#dcdad4');
  says(g, 'BOSS', X(1.1), Y(0.55), X(1.1), 'plain', h * 0.07, '#f2f0ea', 800), says(g, 'BOSS', X(6.1), Y(0.55), X(1.1), 'plain', h * 0.07, '#f2f0ea', 800);
}
function poster(g, w, h) { // the photographs show models here: only their red light is kept
  ground(g, w, h, '#161113'); for (const x of [0.18, 0.6]) { const f = g.createRadialGradient(w * x, h * 0.45, 2, w * x, h * 0.45, h * 0.5); f.addColorStop(0, '#8e2a20'), f.addColorStop(1, 'rgba(22,17,19,0)'), (g.fillStyle = f), g.fillRect(0, 0, w, h); }
  says(g, 'BOSS', w * 0.66, h * 0.78, w * 0.6, 'plain', h * 0.3, '#f4f2ee', 800);
}
const bronze = {
  name: 'amerikis-h2 bronze', at: AT, seed: 30374, levels: 5, gf: 6, fh: 3.3, back: 0, first: 9, sun: true, paint: 0x4b4640, slab: [0.2, 0x6b645b],
  ring: [[-12.1, -16.1, 1], [-22.1, -9.4, 0], [-37.2, -32.1, 2], [-27.3, -38.7, 0]],
  frames: { N: { wall: 0 }, A: { wall: 0, from: [0, -4.2], to: [12.03, -4.2] }, R: { wall: 0, from: [12.03, -4.2], to: [12.03, 0] }, L: { wall: 0, from: [0, 0], to: [0, -4.2] } },
  storeys: { 0: [[12.03, 'blind']] },
  plain: [['A', 0, null, -0.8, 6, 0, 0x2b2b2d], ['R', 0, null, -0.8, 6, 0, CREAM], ['L', 0, null, -0.8, 6, 0, 0x5c5a57]],
  panes: [...steps(4, (k) => [['N', 0.1, 11.95, lift(k) + 1.45, lift(k) + 3.05, 0.04, BIG, OFFICE, 8, k + 1]]), ['A', 0.4, 3.4, 3.3, 4.7, 0.05, BIG, OFFICE, 2]],
  boxes: [
    ...steps(4, (k) => { const y = lift(k); return [['N', 0, 12.03, y + 0.05, y + 1.42, 0, 0.32, BRONZE], ['N', 0, 12.03, y + 0.48, y + 0.52, 0, 0.34, INK], ['N', 0, 12.03, y + 0.94, y + 0.98, 0, 0.34, INK], ['N', 0, 12.03, y + 3.05, y + 3.33, 0, 0.12, INK]]; }),
    ...[0, 2.95, 5.9, 8.85, 11.77].flatMap((u) => [['N', u, u + 0.09, 6, 19.3, 0, 0.5, 0x4a4540], ['N', u + 0.16, u + 0.25, 6, 19.3, 0, 0.5, 0x8d857b]]),
    ['N', 0, 12.03, 5.75, 6.05, -0.3, 0.36, INK], ['N', 0, 12.03, 19.2, 19.6, 0, 0.45, BRONZE],
    ['A', 3.6, 12, 5.1, 5.7, 0.08, 0.7, INK], ['A', 1.2, 3.3, -0.4, 2.6, 0, 0.03, 0x0d0d0e], ['A', 3.4, 3.7, -0.8, 5.9, 0, 0.25, 0x3a3a3c],
    ...[1.2, 2, 2.8, 3.6, 4.4, 5.2].map((y) => ['R', 0.05, 4.15, y, y + 0.04, 0, 0.02, 0x9f9681]),
    ...[1, 2.7, 4.4, 6.1, 7.8, 9.5, 11.2].map((u) => ['N', u, u + 0.16, 5.66, 5.72, -0.75, -0.6, 0xffdf9a]),
  ],
  floors: [['N', [[0, 0], [12.03, 0], [12.03, -4.2], [0, -4.2]], 5.74, false, 0xcfc4ae]],
  hedges: [['R', 0.5, 3.9, 0.55, 1.1]],
  boards: [['A', 3.72, 11.97, 0, 5.1, 0.07, 'boss', 0.35], ['R', 0.7, 3.8, 1.5, 3.1, 0.12, 'poster', 0.35]],
  pictures: { boss: [700, 433, boss], poster: [310, 160, poster] },
  glows: [['A', 7.8, 1.4, 4, 2.6, 2.4, 1.3]],
  street: [['orange', 'N', 0.6, 1.4, 1.4]],
};

const BRICK = 0x76574b;
const stripes = (g, w, h) => { ground(g, w, h, '#b9b5a9'); (g.fillStyle = '#77766f'); for (let x = 0; x < w; x += 28) g.fillRect(x, 0, 14, h); };
const valance = (g, w, h) => { ground(g, w, h, '#4e4d48'); for (let k = 0; k < 5; k++) says(g, 'TUTT’ITALIA', w * (0.1 + 0.2 * k), h * 0.54, w * 0.17, 'plain', h * 0.56, '#dcd9cd', 600); };
const rise = (k) => 4.6 + 3.45 * k;
const tutti = {
  name: 'amerikis-h2 tutti', at: AT, seed: 28982, levels: 5, gf: 4.6, fh: 3.45, back: 1, first: 9, sun: true, paint: 0xcdbfa8, slab: [0.2, 0xcbb79c],
  ring: [[26.9, 9.7, 2], [31.5, 16.8, 0], [18.8, 25, 1], [14.2, 17.9, 0]],
  frames: { W: { wall: 2 } },
  storeys: { 2: [[8.46, 'blind']] },
  plain: [['W', 0, null, -0.8, 4.6, 0, 0x2a2623]],
  panes: [...steps(3, (k) => [['W', 1.25, 4, rise(k) + 0.1, rise(k) + 3.35, 0.05, BIG, OFFICE, 2, k + 1], ['W', 4.45, 7.2, rise(k) + 0.1, rise(k) + 3.35, 0.05, BIG, OFFICE, 2, k + 1]]), ['W', 1.4, 5.2, 0.1, 2.9, 0.05, SHOP, CAFE, 3], ['W', 5.4, 7, 0, 2.7, 0.05, DOOR]],
  boxes: [
    ['W', 0, 1.2, -0.8, 14.1, 0, 0.35, BRICK], ['W', 7.26, 8.46, -0.8, 14.1, 0, 0.35, BRICK], ['W', 0, 8.46, 14.1, 15.3, 0, 0.35, BRICK],
    ['W', 4.02, 4.42, 4.6, 14.1, 0, 0.22, 0xb5bcc0], ...steps(3, (k) => [['W', 1.2, 7.26, rise(k) - 0.1, rise(k) + 0.1, 0, 0.12, 0x24272a], ['W', 1.2, 7.26, rise(k) + 1.7, rise(k) + 1.76, 0, 0.1, 0x24272a]]),
    ...[2.2, 4.2, 6.2].flatMap((u) => [['W', u, u + 0.9, 0.7, 0.76, 1.3, 2.2, 0xd9b9ab], ['W', u + 0.4, u + 0.5, 0, 0.7, 1.7, 1.8, 0x33302e]]),
  ],
  rails: [['W', 1.2, 4.4, 0, 1.4, 2.9, 'bars', 0x3a403e]],
  cloths: [['W', 1, 8.4, 4.5, 2.9, 1.4, 0x9b988d]],
  hedges: [['W', 0.6, 5.6, 3.3, 0.8]],
  boards: [['W', 1, 8.4, 3.12, 4.48, 0, 'stripes', 0, 'cloth'], ['W', 1, 8.4, 2.68, 3.1, 2.96, 'valance']],
  pictures: { stripes: [392, 80, stripes], valance: [700, 42, valance] },
  glows: [['W', 4.2, 1.4, 3.4, 2.6, 2, 1.2]],
  street: [['orange', 'W', 6.3, 4, 1.5]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '18_25': { 28987: blue, 28992: concrete, 30374: bronze, 28982: tutti } };
