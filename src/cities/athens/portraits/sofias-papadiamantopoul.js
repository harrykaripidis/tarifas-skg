// Βασιλίσσης Σοφίας with Παπαδιαμαντοπούλου and Β. Μπένση, measured on panoramas of 2022 (Mapillary 745922479788359, 1207821156669958, 1079898812603517, 454245453278627, 139428502029885, 171110115436690,
// 2670957649704212, 2223536367807367, 280435067613171, 588674846054937) and, for what stands before the door on Παπαδιαμαντοπούλου, 304043221707038 of November 2021.
import { BIG, CAFE, DOOR, OFFICE, PHARMACY, WINDOW, ground, plate, says } from './draw.js';

const AT = [1518, -297], range = (n) => Array.from({ length: n }, (_, k) => k);
const long = (ring, i) => { const a = ring[i], b = ring[(i + 1) % ring.length]; return Math.hypot(a[0] - b[0], a[1] - b[1]); };
/** One column of windows, storey over storey. The picture of a window brings the wall round it along, in the colour of the house. */
const column = (gf, fh, n, wide = 2.8) => (f, u) => range(n).map((k) => [f, u - wide / 2, u + wide / 2, gf + k * fh + 0.05, gf + (k + 1) * fh - 0.1, 0.03, WINDOW, 0, 1, k + 1]);
const roller = (frame, slats, dark) => (g, w, h) => { ground(g, w, h, frame); (g.fillStyle = slats), g.fillRect(8, 8, w - 16, h - 16); (g.fillStyle = dark); for (let y = 12; y < h - 10; y += 6) g.fillRect(8, y, w - 16, 1.6); };

const CREAM = 0xe8dcbc, LEDGE = 0xd9ceb4, GF = 4.2, FH = 3.4, IRON = 0xd9d5c9, LEAF = 0x5f7a4a, up = (k) => GF + (k - 1) * FH, col = column(GF, FH, 5);
const eaves = (path) => [{ path, col: LEDGE, profile: [[0, 20.95], [0.5, 21.05], [0.55, 21.4], [0, 21.5]] }, { path, col: LEDGE, profile: [[0, 3.92], [0.16, 3.97], [0.16, 4.14], [0, 4.18]] }];

const M = [[28.5, 20.4, 2], [23.1, 22, 2], [24.5, 26.1, 2], [25.5, 31.2, 2], [26.1, 37.2, 2], [24.4, 45, 2], [22.2, 49.9, 2], [12.9, 64.5, 1], [-9.9, 43.3, 1], [10.7, 20.2, 1], [26.8, 15.7, 0]];
const block = {
  name: 'sofias-papadiamantopoul block', at: AT, seed: 7561, levels: 6, gf: GF, fh: FH, back: 0, first: 1, paint: CREAM, slab: [0.3, LEDGE], flats: { rail: 'bars', iron: IRON, cloth: false }, worn: 0.15,
  ring: M, frames: { S: { wall: 7 }, W: { wall: 8 }, N: { wall: 9 } },
  storeys: { 8: [[3.9, 'blind'], [15.3, 'flats', { deep: 1.3 }], [26.6, 'flats', { deep: 1.3 }], [long(M, 8), 'blind']], 9: [[6.7, 'flats', { deep: 0.5 }], [10.4, 'blind'], [13.8, 'flats', { deep: 1.1 }], [long(M, 9), 'blind']] },
  plain: ['S', 'W', 'N'].map((f) => [f, 0, null, -0.8, GF, 0, CREAM]),
  panes: [...col('W', 2.3), ...col('W', 28.6), ...col('N', 8.7), ...col('N', 15.2), ['W', 12, 16.6, 0, 2.9, 0.04, BIG, OFFICE, 2]],
  boxes: [['W', 11.7, 12, -0.6, 3.2, 0, 0.2, LEDGE], ['W', 16.6, 16.9, -0.6, 3.2, 0, 0.2, LEDGE], ['W', 11.7, 16.9, 2.95, 3.25, 0, 0.7, LEDGE], ['W', 0, 30.9, -0.8, 0.75, 0, 0.06, 0xb9b4a8], ['N', 6.9, 16.7, -0.8, 0.75, 0, 0.06, 0xaab0ba], ['N', 0, 0.35, -0.8, 3.9, 0, 0.12, LEDGE], ['N', 6.5, 6.9, -0.8, 3.9, 0, 0.12, LEDGE], ['N', 10.3, 11.1, 2.1, 2.7, 0, 0.35, 0xd6d6d0], ['N', 11.3, 12.2, 2.1, 2.8, 0, 0.35, 0xc4c5c0]],
  cloths: [['W', 4.4, 15.2, 14.05, 1.35, 0.5, 0x44547f], ['N', 2.6, 6, 17.5, 1.2, 0.9, 0xd6cbb6]], sun: true,
  rails: [['W', 3.2, 12.6, 0, 0.95, 3.3, 'bars', 0xd8d4c8], ['W', 15.8, 30.8, 0, 0.95, 3.3, 'bars', 0xd8d4c8], ['W', 0.3, 30.6, 21.5, 0.8, -0.25, 'bars', IRON], ['N', 0.2, 16.4, 21.5, 0.8, -0.25, 'bars', IRON], ['W', 4.4, 12, up(3) + 0.1, 1.15, 1.42, 'plant', LEAF], ['W', 4.6, 14.6, up(2) + 0.1, 0.95, 1.42, 'plant', 0x6f8a52], ['N', 0.4, 5.4, up(1) + 0.2, 1.6, 0.62, 'plant', LEAF]],
  sweeps: eaves([['N', 0], ['N'], ['W']]),
  street: [['clear', 'W', 26.4, 9, 2, 'tree'], ['clear', 'N', 1.9, 7.5, 2, 'tree'], ['clear', 'W', 8.2, 29.5, 6.5, 'tree'], ['clear', 'W', 5.2, 22, 5, 'tree'],
    ['orange', 'W', 4, 2.4, 1.3], ['orange', 'W', 29.4, 2, 1.2], ['fan', 'N', 14.4, 3, 0.3], ['bush', 'N', 11.6, 2.6, 1.1], ['scooter', 'N', 8.4, 5, 0], ['scooter', 'N', 10.6, 5, 0], ['scooter', 'N', 12.2, 5, 0]],
  hedges: [['W', 18, 30.5, 2.6, 1.3], ['N', 0.7, 5.8, 0.9, 0.6], ['N', 8, 16, 2.2, 0.6]],
  boards: [['N', 0.4, 6.45, 0, 3.75, 0.04, 'passage'], ...[1.6, 3.8].map((u) => ['W', u, u + 1.5, 1.2, 2.75, 0.05, 'shut']), ['W', 8.6, 10.1, 1.2, 2.75, 0.05, 'shut'], ...[18.4, 22.3].map((u) => ['W', u, u + 1.4, 1.2, 2.75, 0.05, 'brown']), ['W', 27.8, 29.3, 1.2, 2.75, 0.05, 'shut'], ...[7.9, 12.5, 14.9].map((u) => ['N', u, u + 1.6, 1.2, 2.75, 0.05, 'shut'])],
  pictures: {
    shut: [130, 130, roller('#efe9da', '#dcd6c8', '#bdb7a9')], brown: [120, 130, roller('#efe9da', '#a9763f', '#8a5d30')],
    // one looks through under the house into the yard, which has the sun in it
    passage: [420, 280, (g, w, h) => {
      ground(g, w, h, '#c9b283'); (g.fillStyle = '#8d8066'), g.fillRect(0, 0, w, h * 0.12), g.fillRect(w * 0.74, 0, w * 0.26, h);
      (g.fillStyle = '#e6cf95'), g.beginPath(), g.moveTo(w * 0.1, h * 0.16), g.lineTo(w * 0.7, h * 0.16), g.lineTo(w * 0.7, h * 0.9), g.lineTo(w * 0.3, h * 0.9), g.fill();
      (g.fillStyle = '#d8d0bf'), g.fillRect(w * 0.34, h * 0.34, w * 0.14, h * 0.24), (g.fillStyle = '#a79c84'), g.fillRect(w * 0.8, h * 0.3, w * 0.13, h * 0.32);
      (g.fillStyle = '#5e7443'); for (let k = 0; k < 26; k++) g.beginPath(), g.arc(w * (0.62 + 0.06 * Math.sin(k * 2.3)), h * (0.16 + 0.027 * k), 9, 0, 7), g.fill();
      (g.fillStyle = '#7d7768'), g.fillRect(0, h * 0.92, w, h * 0.08);
    }],
  },
  glows: [['W', 14.3, 1.2, 3, 1.8, 1.7, 1.3]],
};

const C = [[26.8, 15.7, 1], [41.9, 12, 0], [47.2, 28.1, 2], [42.7, 29.1, 2], [43.9, 34, 2], [49, 33.4, 2], [51.3, 40.9, 2], [45.3, 42.3, 2], [30.4, 39.3, 2], [31.7, 35.7, 2], [31.8, 32.4, 2], [31, 27.8, 2]];
const SHOPS = [[0.15, 3.75], [4.4, 8.05], [8.5, 11.75], [12.15, 15.2]];
function emblem(g, x, y, s) {
  (g.fillStyle = '#34332f'), g.fillRect(x - s, y - s * 0.5, s * 2, s * 1.1), g.beginPath(), g.arc(x, y - s * 0.5, s * 0.6, Math.PI, 0), g.fill();
  (g.fillStyle = '#d9d4c8'), g.beginPath(), g.arc(x, y + s * 0.25, s * 0.42, Math.PI, 0), g.lineTo(x + s * 0.42, y + s * 0.6), g.lineTo(x - s * 0.42, y + s * 0.6), g.fill();
  g.strokeStyle = '#34332f', g.lineWidth = 1.5, g.beginPath(), g.moveTo(x - s * 2.6, y), g.lineTo(x - s * 1.4, y), g.moveTo(x + s * 1.4, y), g.lineTo(x + s * 2.6, y), g.stroke();
}
const cafe = {
  name: 'sofias-papadiamantopoul ilision', at: AT, seed: 7560, levels: 6, gf: GF, fh: FH, back: 0, first: 1, paint: CREAM, slab: [0.3, LEDGE], flats: { rail: 'bars', iron: IRON, cloth: false }, worn: 0.15,
  ring: C, frames: { N: { wall: 0 } },
  storeys: { 0: [[3.4, 'blind'], [11.9, 'flats', { deep: 1.2 }], [long(C, 0), 'blind']] },
  plain: [['N', 0, null, -0.8, GF, 0, 0xcfc3a6]],
  panes: [...col('N', 1.9), ...col('N', 13.7), ...SHOPS.map(([a, z]) => ['N', a, z, 0.05, 2.75, 0.04, BIG, CAFE, 1])],
  boxes: [...SHOPS.flatMap(([a, z]) => [['N', a, z, 3.62, 3.78, 0, 0.3, 0xb9b3a4], ['N', a, z, -0.6, 0.5, 0.05, 0.1, 0x202123]]), ...[4.07, 8.27, 11.95, 15.3].map((u) => ['N', u - 0.2, u + 0.2, -0.4, 0.85, 0.35, 0.75, 0x26272a]), ['N', 8.08, 8.46, 2.58, 3.2, 0.02, 0.26, 0xc8202a]],
  rails: [['N', 0.3, 15.2, 21.5, 0.8, -0.25, 'bars', IRON], ['N', 4.2, 10.6, up(1) + 0.2, 1.5, 1.32, 'plant', LEAF], ['N', 4, 8, up(3) + 0.2, 1.3, 1.32, 'plant', LEAF]],
  sweeps: eaves([['N', 0], ['N']]),
  boards: [...SHOPS.map(([a, z]) => ['N', a, z, 2.62, 3.62, 0.22, 'awning', 0.25]), ['N', 8.08, 8.46, 2.58, 3.2, 0.29, 'illy', 0.5]],
  pictures: {
    awning: [400, 110, (g, w, h) => { ground(g, w, h, '#d9d4c8'); says(g, 'CAFE BISTROT', w / 2, 20, 150, 'plain', 19, '#34332f', 500), emblem(g, w / 2, 48, 11), says(g, 'ILiSION', w / 2, 83, 190, 'plain', 36, '#34332f', 900); }],
    illy: [50, 80, (g, w, h) => { ground(g, w, h, '#c8202a'); says(g, 'illy', w / 2, h / 2, 40, 'brush', 30, '#ffffff'); }],
  },
  glows: [['N', 2, 1.3, 2.8, 2.6, 1.9, 1.1], ['N', 6.2, 1.3, 2.8, 2.6, 1.9, 1.1], ['N', 10.1, 1.3, 2.8, 2.6, 1.9, 1.1], ['N', 13.7, 1.3, 2.8, 2.6, 1.9, 1.1]],
};

const STONE = 0xb59a83, ASHLAR = 0xbcae98, PALE = 0xd3d0ca, BLACK = 0x26262a, ROSE = 0xc58a68, P = [[60.1, -19.7, 0], [63.7, -7, 1], [36.4, 1, 1], [33.7, -1.3, 1], [31.2, -4.9, 1], [52.1, -27.8, 0]];
const PG = 4.9, PF = 3.6, AXES = [...[3.4, 7.5, 11.7, 15.9, 19.8, 24, 28].map((u, k) => ['W', u, k % 2]), ['K', 2.2, 1], ['D', 1.77, 0], ...[2.8, 7, 11.2, 15.4, 19.6, 23.8].map((u, k) => ['S', u, k % 2])];
/** Windows in frames of stone; every second one is a door to a small balcony, except right over the shops. */
const each = (fn) => AXES.flatMap(([f, u, odd]) => range(4).flatMap((k) => fn(f, u, PG + k * PF, odd && k > 0, k + 1)));
const ROUND = [['W', 0], ['W'], ['K'], ['D'], ['S']];
const pharmacy = {
  name: 'sofias-papadiamantopoul pharmacy', at: AT, seed: 10525, levels: 6, gf: PG, fh: PF, back: 1, first: 9, paint: PALE, worn: 0.15,
  ring: P, frames: { S: { wall: 1 }, D: { wall: 2 }, K: { wall: 3 }, W: { wall: 4 } },
  storeys: Object.fromEntries([1, 2, 3, 4].map((i) => [i, [[long(P, i), 'blind']]])),
  plain: ['S', 'D', 'K', 'W'].map((f) => [f, 0, null, -0.8, PG, 0, ASHLAR]),
  panes: [...each((f, u, y, door, k) => [[f, u - 0.8, u + 0.8, y + (door ? 0.05 : 0.85), y + 2.85, 0.12, BIG, OFFICE, 1, k]]), ['W', 19.4, 21.2, 0.9, 3.3, 0.05, BIG, PHARMACY], ['W', 21.35, 22.75, 0.4, 3.3, 0.05, DOOR], ['W', 22.9, 24.7, 0.9, 3.3, 0.05, BIG, PHARMACY], ['D', 0.6, 2.9, 0.7, 3.3, 0.05, BIG, PHARMACY], ...[2.8, 7, 11.2, 15.4, 19.6].map((u) => ['S', u - 1.1, u + 1.1, 0.7, 3.4, 0.05, BIG, OFFICE]), ['W', 0.9, 3.5, 0, 3.8, 0.05, BIG, OFFICE], ['W', 4.4, 7, 0, 3.8, 0.05, BIG, OFFICE]],
  boxes: [
    ...each((f, u, y, door) => [[f, u - 1.05, u + 1.05, y + (door ? 0 : 0.6), y + 3.08, 0, 0.09, STONE], ...(door ? [[f, u - 1.5, u + 1.5, y - 0.26, y, 0, 1, STONE], [f, u - 0.95, u + 0.95, y - 0.6, y - 0.26, 0, 0.6, STONE]] : [[f, u - 1.15, u + 1.15, y + 0.5, y + 0.62, 0, 0.2, STONE]])]),
    ...[['W', 9, 19], ['W', 25.1, 31], ['K', 0, 4.38], ['D', 0, 0.5], ['D', 3, 3.55], ['S', 0, 1.6], ['S', 21, 28.4]].flatMap(([f, a, z]) => range(5).map((k) => [f, a, z, 0.6 + k * 0.72, 0.64 + k * 0.72, 0, 0.02, 0x857866])),
    // the porch with the white pillars
    ['W', -0.05, 8.6, 3.85, 4.3, 0, 1, ASHLAR], ['W', 19.3, 24.8, -0.8, 0.4, 0, 1.4, 0xc9c3b8], ['W', 20.9, 23.1, -0.8, 0.05, 1.4, 2.4, 0xc9c3b8],
    // the cross stands across the pavement
    ['W', 27.1, 27.25, 6, 6.35, 0.6, 1.65, 0x2fc46a], ['W', 27.1, 27.25, 5.65, 6.7, 0.95, 1.3, 0x2fc46a], ['W', 27.13, 27.22, 6.15, 6.2, 0, 0.6, BLACK],
  ],
  rounds: [0.4, 4, 7.7].map((u) => ['W', u, 0.6, 0.32, -0.4, 3.85, 0xe6e2da]),
  rails: [...each((f, u, y, door) => (door ? [[f, u - 1.48, u + 1.48, y, 0.95, 0.97, 'ornate', BLACK]] : [])), ['W', 0, 8.6, 4.3, 0.8, 0.95, 'ornate', 0xc9bba4], ['W', 9.4, 13.4, 0.8, 7.6, 0.45, 'plant', 0x7d4a80], ['W', 23.4, 27, 0.75, 0.75, 2.75, 'bars', 0xb9bec0]],
  sweeps: [
    { path: ROUND, col: STONE, profile: [[0, 4.35], [0.22, 4.42], [0.22, 4.8], [0, 4.85]] }, { path: ROUND, col: 0xb7aa9a, profile: [[0, 18.85], [0.75, 18.98], [0.9, 19.35], [0, 19.45]] },
    { path: [['W', 25.9], ['W'], ['K'], ['D'], ['S', 9]], col: ROSE, profile: [[3, -0.6], [3.45, -0.6], [3.45, 1.45], [3, 1.45], [3, -0.6]] }, { path: [['W', 0], ['W', 18.6]], col: ROSE, profile: [[3, -0.6], [3.45, -0.6], [3.45, 1.45], [3, 1.45], [3, -0.6]] },
  ],
  street: [['cypress', 'W', 18.4, 1.5, 0.75], ['cypress', 'W', 25.7, 1.5, 0.75], ['thicket', 'D', 1.8, 1.9, 0.8]],
  hedges: [['W', 0.5, 17, 2.4, 1.3]],
  boards: [
    ['W', 19.35, 24.75, 3.38, 4.18, 0.09, 'long', 0.35], ['K', 0.5, 3.9, 3.4, 4.1, 0.06, 'long', 0.35], ['D', 0.3, 3.2, 3.42, 4.1, 0.06, 'long', 0.35], ['W', 26.7, 28.5, 0.7, 3.2, 0.05, 'red', 0.2], ['W', 12.9, 14.1, 0.2, 2.9, 0.05, 'door'], ['W', 16, 17.6, 0.5, 3.1, 0.05, 'list', 0.1], ['K', 1.2, 3.2, 0.7, 3.2, 0.05, 'red', 0.2], ['W', 23.4, 27, 0, 0.75, 2.75, 'ramp', 0.1],
    ...[1.4, 5.4, 9.4, 13.4, 28.4].map((u) => ['W', u, u + 2.4, 0.3, 1.3, 3.48, 'lattice']), ['K', 1, 3.4, 0.3, 1.3, 3.48, 'lattice'], ['S', 2, 4.4, 0.3, 1.3, 3.48, 'lattice'], ['S', 5.6, 8, 0.3, 1.3, 3.48, 'lattice'],
  ],
  pictures: {
    long: plate(560, 84, '#a88143', [['ΦΑΡΜΑΚΕΙΟΝ', 0.54, 'didot', 68, '#f6efdc']]), ramp: plate(400, 84, '#3f9a45', [['ΦΑΡΜΑΚΕΙΟ', 0.54, 'plain', 50, '#ffffff']]),
    red: [150, 200, (g, w, h) => { ground(g, w, h, '#8a7c6a'); (g.fillStyle = '#b3202c'), g.fillRect(10, 8, w - 20, h - 16); (g.fillStyle = '#7fa35a'), g.beginPath(), g.ellipse(w / 2, h * 0.62, w * 0.3, h * 0.2, 0, 0, 7), g.fill(); (g.fillStyle = '#efd9cf'); for (let k = 0; k < 4; k++) g.fillRect(w * 0.24, h * (0.16 + k * 0.05), w * (0.5 - 0.07 * k), 4); }],
    door: [110, 240, (g, w, h) => { ground(g, w, h, '#2f2a28'); (g.fillStyle = '#9c1f27'), g.fillRect(8, 8, w - 16, h - 8), (g.fillStyle = '#6f141b'), g.fillRect(w / 2 - 2, 8, 4, h); }],
    list: [130, 200, (g, w, h) => { ground(g, w, h, '#2f4038'); (g.fillStyle = '#9fb3a6'); for (let y = 24; y < h - 20; y += 14) g.fillRect(18, y, 50 + ((y * 7) % 42), 4); }],
    lattice: [230, 96, (g, w, h) => {
      ground(g, w, h, '#2f2c28'); g.strokeStyle = '#d3b48f', g.lineWidth = 13;
      g.strokeRect(5, 5, w - 10, h - 10); for (const k of [0, 1]) { const a = 8 + (k * w) / 2, z = a + w / 2 - 16; g.beginPath(), g.moveTo(a, 8), g.lineTo(z, h - 8), g.moveTo(z, 8), g.lineTo(a, h - 8), g.stroke(); } (g.fillStyle = '#d3b48f'), g.fillRect(w / 2 - 6, 0, 12, h);
    }],
  },
  glows: [['W', 22, 1.6, 3.6, 2.2, 2.1, 1.6], ['D', 1.7, 1.4, 2.6, 2.1, 2, 1.6]],
};

const RED = 0xa8483a, SAND = 0xd0d1c5, RG = 4.3, RF = 3.35, R = [[-58, 16.8, 0], [-68.5, 6.2, 2], [-64.8, 2.5, 2], [-69.6, -1.9, 2], [-63.1, -8.9, 2], [-60.7, -6.7, 2], [-52.1, -16, 2], [-55.7, -19.3, 0], [-49.3, -26.2, 1], [-32.9, -11.2, 1]], rcol = column(RG, RF, 5);
const red = {
  name: 'sofias-papadiamantopoul red', at: AT, seed: 1319, levels: 6, gf: RG, fh: RF, back: 0, first: 1, paint: SAND, slab: [0.32, 0xcfcabc], flats: { rail: 'bars', iron: 0xdcd8cc, cloth: false },
  ring: R, frames: { E: { wall: 9 }, N: { wall: 8 } },
  storeys: { 9: [[4.8, 'blind'], [14.3, 'flats', { deep: 1.3, tint: RED }], [23.8, 'blind'], [32.2, 'flats', { deep: 1.3, tint: RED }], [long(R, 9), 'blind']], 8: [[13, 'blind'], [18.8, 'flats', { deep: 1.2, tint: RED }], [long(R, 8), 'blind']] },
  plain: ['E', 'N'].map((f) => [f, 0, null, -0.8, RG, 0, 0xcbc6b8]),
  panes: [...[3.1, 16.8, 21.3, 34.8].flatMap((u) => rcol('E', u)), ...[3.8, 10.6].flatMap((u) => rcol('N', u)), ['E', 17.5, 20.5, 0, 2.8, 0.04, DOOR, 0, 2]],
  boxes: range(5).flatMap((k) => [2.6, 34.3].map((u) => ['E', u, u + 1.1, RG + k * RF + 0.2, RG + k * RF + 0.48, 0, 0.06, 0xaaa698])),
  cloths: [['E', 5, 14.1, 20.6, 1.3, 0.45, 0xd8d2c0], ['E', 5, 13.6, 17.25, 1.3, 0.6, 0xd8d2c0]], sun: true,
  rails: [['E', 1, 36, 21.4, 0.75, -0.6, 'bars', 0xcfcabc], ['N', 1, 21, 21.4, 0.75, -0.6, 'bars', 0xcfcabc]],
  sweeps: [{ path: [['E', 0], ['E'], ['N']], col: 0xcfcabc, profile: [[0, 20.9], [0.45, 21], [0.5, 21.35], [0, 21.45]] }, { path: [['E', 0], ['E'], ['N', 21]], col: 0xb3a48d, profile: [[4.6, -0.7], [4.95, -0.7], [4.95, 0.65], [4.6, 0.65], [4.6, -0.7]] }],
  // Oranges, though they are olives and the like: a mulberry stands bare in winter, and these never do. The two cypresses are the dark conifers of the park across the street, which no house there could carry.
  street: [...[[3, 1.4], [8, 1.6], [13.5, 1.4], [19, 1.6], [25, 1.7], [31, 1.5]].map(([u, s]) => ['orange', 'E', u, 2.7, s]), ...[[4, 1.5], [10, 1.6], [16, 1.5]].map(([u, s]) => ['orange', 'N', u, 2.7, s]), ['cypress', 'N', -1, 19.5, 1.6], ['cypress', 'N', 2, 20.5, 1.4]],
  hedges: [['E', 0.5, 37, 3.9, 1.9], ['N', 0, 20.5, 3.9, 1.9]],
  boards: [...[2.3, 6.5, 10.5, 24.6, 28.6, 34].map((u) => ['E', u, u + 1.6, 1.3, 2.9, 0.05, 'maroon']), ...[3, 9.8, 15].map((u) => ['N', u, u + 1.6, 1.3, 2.9, 0.05, 'maroon'])],
  pictures: { maroon: [130, 130, roller('#e4e0d4', '#6e3a34', '#552a26')] },
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '24_25': { 7561: block, 7560: cafe, 10525: pharmacy }, '23_25': { 1319: red } };
