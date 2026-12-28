// Σαρανταπόρου: the showrooms with the hairdresser, the house with the brick pillars and the cream villa. Measured on Mapillary 481903776355893, 497898187923248, 340306890792299, 1432756440401533, 1376054299446603 and 1918615068293008 (September 2020).
// Both houses on the north side stand 2.4 m behind the line of the map: two photographs from different places put their walls there, and the forecourt and the garden lie in between.
import { BIG, DOOR, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [4933, -2861];
const TILE = 0x6e3c2e, WHITE = 0xe9e5da, BRICK = 0x74493c, MARBLE = 0x4b2f2b, CREAM = 0xe2d5bb;
const shade = (g, x, y, w, h, a, b) => { const f = g.createLinearGradient(x, y, x + w * 0.4, y + h); f.addColorStop(0, a), f.addColorStop(1, b), (g.fillStyle = f), g.fillRect(x, y, w, h); };
const long = (ring, k) => Math.hypot(ring[(k + 1) % ring.length][0] - ring[k][0], ring[(k + 1) % ring.length][1] - ring[k][1]);

function tiles(g, w, h) {
  ground(g, w, h, '#a35a42');
  for (let y = 0; y < h; y += 12) for (let x = 0; x < w; x += 10) (g.fillStyle = ['#b0654a', '#9a523c', '#a9604a', '#8f4c38'][(x * 7 + y * 5) % 4]), g.fillRect(x, y, 7, 11), (g.fillStyle = '#6d3628'), g.fillRect(x + 7, y, 3, 12);
  (g.fillStyle = 'rgba(70,32,22,.55)'); for (let y = 11; y < h; y += 12) g.fillRect(0, y, w, 1.5);
}
function brick(g, w, h) {
  ground(g, w, h, '#c4b0a0');
  for (let y = 0, k = 0; y < h; y += 7, k++) for (let x = k % 2 ? -9 : 0; x < w; x += 18) (g.fillStyle = ['#9c5c49', '#a86a55', '#8d5141'][(k + x + 9) % 3]), g.fillRect(x, y, 16.5, 5.5);
}
function glass(g, w, h) {
  shade(g, 0, 0, w, h, '#6c7b78', '#23292a'), (g.fillStyle = 'rgba(205,220,220,.05)'), g.beginPath(), g.moveTo(w * 0.1, h), g.lineTo(w * 0.42, 0), g.lineTo(w * 0.66, 0), g.lineTo(w * 0.34, h), g.fill();
  (g.strokeStyle = '#8d8a84'), (g.lineWidth = 5), g.strokeRect(2, 2, w - 4, h - 4);
}
function office(g, w, h) {
  glass(g, w, h); says(g, 'ΤΕΛΕΤΑΙ', w * 0.42, h * 0.15, w * 0.55, 'slab', h * 0.1, '#e8e6df');
  (g.fillStyle = 'rgba(232,230,223,.7)'); for (let k = 0; k < 4; k++) g.fillRect(w * (0.26 + 0.03 * (k % 2)), h * (0.26 + 0.07 * k), w * 0.3, 3);
}
function ribs(g, w, h) { ground(g, w, h, '#e3ded1'); (g.fillStyle = '#c3bdae'); for (let x = 4; x < w; x += 13) g.fillRect(x, 0, 3, h); }
function blue(g, w, h) {
  ground(g, w, h, '#1f4596'), (g.strokeStyle = '#d8dfee'), (g.lineWidth = 2), g.strokeRect(4, 4, w - 8, h - 8);
  says(g, 'ΓΡΑΦΕΙΟ ΤΕΛΕΤΩΝ', w / 2, h * 0.22, w * 0.86, 'slab', h * 0.2, '#eef2f8'), says(g, 'ΧΕΡΙ ΘΕΟΥ', w / 2, h * 0.49, w * 0.7, 'slab', h * 0.25, '#eef2f8');
  (g.fillStyle = 'rgba(238,242,248,.75)'); for (const [y, a] of [[0.68, 0.8], [0.77, 0.72], [0.86, 0.6]]) for (let x = 0.5 - a / 2; x < 0.5 + a / 2; x += 0.07) g.fillRect(w * x, h * y, w * 0.05, h * 0.04);
}
function shutters(g, w, h) {
  ground(g, w, h, '#cdbd9f'); (g.fillStyle = '#a99878'); for (let y = 8; y < h - 6; y += 7) for (let k = 0; k < 4; k++) g.fillRect(w * (0.04 + 0.24 * k), y, w * 0.2, 3);
  (g.strokeStyle = '#8f7f62'), (g.lineWidth = 3), g.strokeRect(2, 2, w - 4, h - 4), g.fillRect(w / 2 - 1, 0, 2, h);
}
function gate(g, w, h) {
  ground(g, w, h, '#1d302e'); (g.strokeStyle = '#2b4340'), (g.lineWidth = 2); const b = w / 6;
  for (let k = 0; k < 6; k++) g.strokeRect(k * b + 3, 5, b - 6, h - 10), g.beginPath(), g.moveTo(k * b + 4, h - 6), g.lineTo(k * b + b / 2, h * 0.5), g.lineTo(k * b + b - 4, h - 6), g.stroke();
  (g.fillStyle = '#b9bcb6'), g.fillRect(b * 1.1, h * 0.4, b * 0.13, h * 0.16);
}

/** The showrooms: dark red panels behind the glass on the left, the black front of the hairdresser on the right. */
function showroom(g, w, h) {
  const m = w / 13.8, Y = (y) => h - y * (h / 4); shade(g, 0, 0, w, h, '#4d5553', '#1c2021');
  shade(g, 0, 0, 7.1 * m, h, '#6e5049', '#332725'); (g.fillStyle = '#8f948b'), g.fillRect(0.7 * m, 0, 1.5 * m, Y(3.05)), (g.fillStyle = '#4a2824'), g.fillRect(0, Y(3.05), 7.1 * m, 0.45 * m), g.fillRect(1.6 * m, Y(2.55), 4.6 * m, 0.7 * m);
  (g.fillStyle = 'rgba(128,136,130,.7)'), g.fillRect(0, Y(1.6), 7.1 * m, 1.6 * (h / 4));
  shade(g, 7.1 * m, 0, 2 * m, Y(2.6), '#9db4c4', '#3f4b45'), (g.fillStyle = '#111314'), g.fillRect(9.1 * m, Y(2.6), 4.7 * m, h), (g.fillStyle = '#8e908a'), g.fillRect(12.5 * m, Y(3.7), 0.6 * m, 1.2 * m);
  (g.fillStyle = '#dcdedb'), g.fillRect(7.15 * m, Y(2.55), 1.95 * m, 2.5 * (h / 4)), (g.strokeStyle = '#7f8583'), (g.lineWidth = 3), g.beginPath(), g.arc(8.12 * m, Y(1.95), 0.4 * m, 0.4, 5.6), g.stroke();
  says(g, 'A', 8.12 * m, Y(1.95), m * 0.6, 'plain', m * 0.42, '#3e4342'), says(g, 'AIAS', 8.12 * m, Y(1.3), m * 1.5, 'plain', m * 0.4, '#5d7f8b');
  (g.fillStyle = '#8e1f26'); for (const u of [11.5, 12, 12.5]) g.fillRect(u * m, Y(1), 0.38 * m, 0.55 * m);
  (g.fillStyle = '#d6d2c4'); for (const u of [10, 11.6, 12.2]) g.beginPath(), g.arc(u * m, Y(3.3), 0.1 * m, 0, 7), g.fill();
  (g.fillStyle = '#33383a'); for (const u of [0, 3.15, 4.2, 7.1, 9.15, 11, 13.72]) g.fillRect(u * m - 3, 0, 7, h); for (const y of [3.95, 3.08, 2.6]) g.fillRect(0, Y(y), w, 5); g.fillRect(0, h - 6, w, 6);
}
function roller(g, w, h) {
  ground(g, w, h, '#77716c'); (g.fillStyle = '#5a5551'); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2.5);
  (g.strokeStyle = '#d9d6d0'), (g.lineWidth = 3), g.beginPath(); for (let k = 0; k < 9; k++) g[k ? 'lineTo' : 'moveTo'](w * (0.14 + 0.09 * k), h * (k % 2 ? 0.44 : 0.24 + 0.02 * k)); g.stroke();
}

const ringS = [[17.3, 2.3, 1], [5.2, -10.6, 2], [19.6, -24.1, 0], [25.9, -17.6, 0], [25.1, -16.9, 0], [30.9, -10.7, 2], [27, -6.7, 0]];
const SAND = 0xcabfae;
const showrooms = {
  name: 'sarantaporou-h1 showrooms', at: AT, seed: 16729, levels: 7, gf: 4.7, fh: 3.05, back: 2, first: 1, sun: true, paint: 0xd9cfbd, slab: [0.6, SAND],
  flats: { rail: 'glass', iron: 0x5f6a66, cloth: 0xe2dccd, stripes: false },
  ring: ringS, frames: { N: { wall: 0 } },
  storeys: { 0: [[8.8, 'flats'], [long(ringS, 0), 'flats']] },
  plain: [['N', 0, null, -0.8, 4.7, 0, 0xc9b5a4]],
  panes: [['N', 14.65, 17, 2.5, 3.95, 0.05, BIG, SMALL]],
  boxes: [['N', 0, 17.67, 4.02, 4.6, 0, 0.22, 0x55322b], ['N', 0, 0.2, -0.8, 4.02, 0, 0.16, 0x7b7f80], ['N', 14.02, 14.6, -0.8, 4.02, 0, 0.16, 0xcdb9a8], ['N', 17.05, 17.65, -0.8, 4.02, 0, 0.16, 0xcdb9a8], ['N', 14.6, 17.05, 2.2, 2.5, 0, 0.12, 0x5c5855]],
  cloths: [['N', 9.2, 17.2, 7.2, 1.7, 0.9, 0xe2dccd], ['N', 0.4, 8.5, 10.25, 1.6, 0.6, 0xe2dccd], ['N', 9.2, 17.2, 10.25, 1.6, 0.9, 0xd9d2c2], ['N', 0.4, 8.5, 13.3, 1.6, 0.5, 0xe2dccd], ['N', 0.4, 17.2, 16.35, 1.5, 0.4, 0xd9d2c2]],
  boards: [['N', 0.2, 14, 0, 4, 0.06, 'sarantaporou-h1 glass', 0.12], ['N', 14.62, 17.03, 0, 2.2, 0.06, 'sarantaporou-h1 roller']],
  pictures: { 'sarantaporou-h1 glass': [700, 203, showroom], 'sarantaporou-h1 roller': [200, 180, roller] },
  street: [['clear', 'N', -3.8, 4, 1.5, 'tree'], ['clear', 'N', 15.2, 3.9, 1.5, 'tree'], ['bush', 'N', 1.8, 3.2, 1.2], ['bush', 'N', 7, 3.3, 1.5], ['bush', 'N', 13.3, 3.2, 1.3]],
  glows: [['N', 10.8, 1.3, 3, 2.6, 2, 1.2]],
};

const ringB = [[-3.66, 6.33, 1], [6.61, 17.43, 2], [-1.11, 24.57, 2], [-11.38, 13.47, 2]];
const MID = 7.55, TOP = 13.2, SLOPE = 0.5, EAVE = 9.2, STEP = 0.25;
// No wall can end in a slope, so the gable is a stair of boxes and the tiled edge before it covers the steps.
const gable = Array.from({ length: 16 }, (_, k) => {
  const y = EAVE + STEP * k, inner = Math.max(0, (TOP - y - STEP) / SLOPE), outer = (TOP - y) / SLOPE;
  return [['F', MID - Math.min(inner, 7.55), MID + Math.min(inner, 7.55), y, y + STEP, -10.4, 0, WHITE], ['F', MID - outer, MID - inner + 0.12, y - 0.12, y + STEP - 0.04, 0.02, 0.5, TILE], ['F', MID + inner - 0.12, MID + outer, y - 0.12, y + STEP - 0.04, 0.02, 0.5, TILE]].filter((b) => b[2] - b[1] > 0.05);
}).flat();
const bricks = {
  name: 'sarantaporou-h1 bricks', at: AT, seed: 32102, levels: 2, gf: 4.9, fh: 4.3, back: 0, first: 9, sun: false, paint: WHITE, slab: [0.2, WHITE],
  ring: ringB, frames: { F: { wall: 0 }, S: { wall: 3 }, right: { wall: 0, from: [MID, 0.55], to: [MID, -10.6] }, left: { wall: 0, from: [MID, -10.6], to: [MID, 0.55] } },
  storeys: Object.fromEntries([0, 1, 2, 3].map((k) => [k, [[long(ringB, k), 'blind']]])),
  plain: [['F', 0, null, -0.8, 4.9, 0, WHITE], ['S', 0, null, -0.8, 4.9, 0, WHITE]],
  panes: [['F', 3.45, 5.92, 0.05, 2.35, 0.05, BIG, SMALL], ['F', 6.46, 8.78, 0.9, 4.12, 0.05, BIG, SMALL], ['F', 9.37, 11.7, 0.12, 4.12, 0.05, BIG, SMALL], ['F', 12.29, 14.8, 0.12, 4.12, 0.05, BIG, SMALL], ['F', 3.55, 5.85, 3.15, 4.4, 0.05, WINDOW, 0, 2, 0], ['F', 3.4, 4.5, 5.1, 7.4, 0.04, WINDOW, 0, 1, 1], ['F', 6.8, 8.2, 5.1, 7.4, 0.04, WINDOW, 0, 1, 1], ['F', 9.5, 10.9, 5.1, 7.4, 0.04, WINDOW, 0, 1, 1], ['F', 6.6, 7.9, 9.75, 11.7, 0.04, WINDOW, 0, 1, 1], ['F', 3.7, 4.3, 9.5, 10.1, 0.04, WINDOW, 0, 1, 1], ['F', 10.2, 10.8, 9.5, 10.1, 0.04, WINDOW, 0, 1, 1], ['S', 2.5, 3.8, 6, 7.5, 0.04, WINDOW, 0, 1, 1]],
  boxes: [
    ...gable, ['F', -0.3, 15.4, 4.55, 5.1, 0, 1.6, WHITE], ['F', 4.9, 9.4, 9.05, 9.7, 0, 1.2, WHITE],
    ...[8.8, 11.72].map((u) => ['F', u, u + 0.55, -0.8, 4.15, 0, 0.16, MARBLE]), ['F', 6.44, 8.8, -0.8, 0.9, 0, 0.12, MARBLE], ['F', 9.35, 14.85, -0.8, 0.12, 0, 0.1, MARBLE],
    ['F', 4.4, 5.2, 8.1, 8.7, 0.02, 0.35, 0xd9d8d2], ['F', 11.4, 12.2, 8.2, 8.8, 0.02, 0.35, 0xd9d8d2], ['F', 12.4, 13.2, 8.2, 8.8, 0.02, 0.35, 0xd9d8d2],
    ['F', 15.3, 17.4, -0.8, 2.7, -0.9, -0.5, BRICK], ['F', 15.1, 17.7, 2.7, 2.95, -1.2, 0.2, TILE], ['F', 15.6, 16.6, 0, 2.2, -0.5, -0.46, 0x25302c], ['F', 17.4, 22.2, -0.8, 1.45, -0.8, -0.55, WHITE],
  ],
  rails: [['F', -0.25, 15.35, 5.1, 0.9, 1.54, 'ornate', 0x3a3d40], ['F', 4.95, 9.35, 9.7, 0.85, 1.14, 'ornate', 0x3a3d40]],
  boards: [
    ['right', 0, 11.15, EAVE - 0.05, TOP + 0.05, 8.1, 'sarantaporou-h1 tiles', 0, 8.1], ['left', 0, 11.15, EAVE - 0.05, TOP + 0.05, 8.1, 'sarantaporou-h1 tiles', 0, 8.1],
    ...[[0, 0.15, 2.3], [2.95, 3.42, 4.55], [5.95, 6.44, 4.55]].map(([a, z, y]) => ['F', a, z, 0, y, 0.08, 'sarantaporou-h1 brick']),
    ['F', 0.02, 2.93, 2.35, 4.5, 0.05, 'sarantaporou-h1 ribs'], ['F', 0.35, 2.4, 3, 3.95, 0.09, 'sarantaporou-h1 blue', 0.05], ['F', 0.17, 2.93, 0.05, 2.3, 0.05, 'sarantaporou-h1 office', 0.05],
    ['F', 15.3, 15.6, 0, 2.7, -0.47, 'sarantaporou-h1 brick'], ['F', 16.6, 17.4, 0, 2.7, -0.47, 'sarantaporou-h1 brick'],
  ],
  pictures: { 'sarantaporou-h1 tiles': [440, 360, tiles], 'sarantaporou-h1 brick': [50, 400, brick], 'sarantaporou-h1 ribs': [180, 130, ribs], 'sarantaporou-h1 blue': [260, 120, blue], 'sarantaporou-h1 office': [260, 212, office] },
  street: [['mulberry', 'F', -1.7, -0.3, 0.7], ['pine', 'F', 18.3, -2, 1.1]],
};

const ringV = [[-18.75, -6.14, 1], [-16.52, -3.71, 1], [-15.34, -4.79, 1], [-9.45, 1.61, 2], [-16.74, 8.31, 2], [-24.86, -0.52, 2]];
const villa = {
  name: 'sarantaporou-h1 villa', at: AT, seed: 32070, levels: 2, gf: 3.7, fh: 3.4, back: 0, first: 9, sun: false, paint: CREAM, slab: [0.2, CREAM],
  ring: ringV, frames: { P: { wall: 0 }, V: { wall: 2 }, L: { wall: 3 }, G: { wall: 5 }, front: { wall: 2, from: [-0.4, -4.95], to: [12.4, -4.95] }, rear: { wall: 2, from: [12.4, -4.95], to: [-0.4, -4.95] } },
  storeys: Object.fromEntries([0, 1, 2, 3, 4, 5].map((k) => [k, [[long(ringV, k), 'blind']]])),
  plain: [['V', 0, null, -0.8, 3.7, 0, CREAM], ['P', 0, null, -0.8, 3.7, 0, 0xd9cbb0], ['L', 0, null, -0.8, 3.7, 0, 0xe6dcc6], ['G', 0, null, -0.8, 3.7, 0, CREAM]],
  panes: [['P', 0.8, 1.8, 0.4, 2.6, 0.05, DOOR], ['P', 0.8, 2, 3.9, 6.1, 0.04, WINDOW, 0, 1, 1]],
  boxes: [
    ['V', 8.7, 12.05, 3.45, 4.3, -1.6, 0.05, CREAM], ['V', 8.65, 12.05, 6.5, 7.1, -1.6, 0, CREAM], ['V', 11.75, 12, -0.8, 6.5, -0.25, 0, CREAM], ['V', 8.7, 12, -0.8, 0.4, -1.6, 0.3, 0xc9b99c],
    ['V', 3.2, 7, 3.6, 3.95, 0, 1.1, 0xe8dfcc], ['V', 5.35, 7.1, 2.72, 2.84, 0, 0.35, 0xb98a72],
    ['V', -0.4, 12.4, 7.02, 7.16, -10.3, 0.45, 0x7d4636],
    ...[0, 1, 2, 3].map((k) => ['V', 0, 12, 7.16 + 0.3 * k, 7.46 + 0.3 * k, -4.95 - (3 - k) * 1.3 - 0.4, -4.95 + (3 - k) * 1.3 + 0.4, CREAM]),
    ['V', -5, 9, -0.8, 0.55, 2.85, 3.05, 0x75503f], ['V', 10, 12.9, -0.8, 0.55, 2.85, 3.05, 0x75503f], ['V', 9.9, 10, -0.8, 1.4, 2.83, 3.07, CREAM], ['V', 8.95, 9.05, -0.8, 1.4, 2.83, 3.07, CREAM],
    ['G', -5.3, 8, -0.8, 2.1, 3.2, 3.28, 0x1d302e],
  ],
  rails: [['V', 3.25, 6.95, 3.95, 0.85, 1.04, 'ornate', 0x33302e], ['V', 8.75, 11.95, 4.3, 0.35, 0, 'bars', 0x33302e], ['V', -5, 8.95, 0.55, 0.65, 2.95, 'bars', 0x2b2a2a], ['V', 10, 12.9, 0.55, 0.65, 2.95, 'bars', 0x2b2a2a], ['V', 9.06, 9.9, 0, 1.2, 2.95, 'bars', 0x2b2a2a]],
  boards: [
    ['front', 0, 12.8, 7.16, 8.5, 5.4, 'sarantaporou-h1 low', 0, 5.4], ['rear', 0, 12.8, 7.16, 8.5, 5.4, 'sarantaporou-h1 low', 0, 5.4],
    ['V', 5.5, 6.9, 1.2, 2.6, 0.06, 'sarantaporou-h1 shutters'], ['V', 5.2, 6.6, 3.97, 6.2, 0.06, 'sarantaporou-h1 shutters'], ['P', 2.2, 2.9, 1.1, 2.6, 0.06, 'sarantaporou-h1 shutters'],
    ['G', -5.3, 1.35, 0, 2.1, 3.3, 'sarantaporou-h1 gate'], ['G', 1.35, 8, 0, 2.1, 3.3, 'sarantaporou-h1 gate'], ['G', -2.2, -1.85, 1.65, 1.9, 3.33, 'sarantaporou-h1 six'],
  ],
  pictures: { 'sarantaporou-h1 low': [480, 220, tiles], 'sarantaporou-h1 shutters': [130, 160, shutters], 'sarantaporou-h1 gate': [440, 140, gate], 'sarantaporou-h1 six': plate(40, 30, '#2a559c', [['6', 0.54, 'plain', 24, '#f0f2f5']]) },
  street: [['cypress', 'V', 3.9, 2, 0.62], ['cypress', 'V', 4.7, 1.8, 0.66], ['cypress', 'V', 5.4, 2.1, 0.6], ['fan', 'V', 7.4, 1.6, 0.5], ['bush', 'V', 1.8, 2.2, 0.9], ['bush', 'V', -0.6, 2.2, 1], ['bush', 'V', -3, 2.2, 1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '37_15': { 16729: showrooms, 32102: bricks, 32070: villa } };
