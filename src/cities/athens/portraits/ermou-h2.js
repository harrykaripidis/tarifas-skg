// Ermou between Zakcret and Calzedonia, four houses. Measured on Mapillary 1384864393173015, 3021574348033937, 1803433454378799, 1188054266166378 (December 2025), 810101143790892, 1258906938352658, 6356285651117483 and 562389756099726 (June 2023).
// Ντέτσικας and pink woman stand on 15_26/14026, west of the side street: 14027 is the office block with Calzedonia, whatever lists say.
import { BIG, CLOTHES, DOOR, OFFICE, SHOP, ground, plate, says } from './draw.js';

const AT = [-683, -121];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const range = (n) => [...Array(n).keys()];
const upright = (w, h, back, col, text, face = 'plain') => [w, h, (g) => { ground(g, w, h, back); g.save(), g.translate(w / 2, h / 2), g.rotate(-Math.PI / 2), says(g, text, 0, 0, h * 0.9, face, w * 0.62, col, 800), g.restore(); }];

function sweets(g, w, h) {
  const m = w / 8.6, Y = (y) => h - y * m, r = dice(7); ground(g, w, h, '#1b1a1b');
  (g.fillStyle = '#cfc6b6'), g.fillRect(0, 0, 1.4 * m, h), (g.fillStyle = '#8f6a3c'), g.fillRect(0.25 * m, Y(2.7), 0.95 * m, 2.7 * m);
  (g.fillStyle = '#efece6'), g.fillRect(1.5 * m, 0, 0.85 * m, h); for (const y of [2.8, 2.1, 1.4]) (g.fillStyle = '#b5553f'), g.beginPath(), g.ellipse(1.92 * m, Y(y), 0.24 * m, 0.15 * m, 0, 0, 7), g.fill();
  (g.fillStyle = '#4a3527'), g.fillRect(2.6 * m, Y(2.4), 4.5 * m, 1.4 * m); for (let k = 0; k < 40; k++) (g.fillStyle = ['#d9b27a', '#b5553f', '#e8dcc6', '#7a4a2c'][k % 4]), g.fillRect((2.7 + 4.2 * r()) * m, Y(1.1 + 0.25 * (k % 4)), 0.16 * m, 0.12 * m);
  (g.fillStyle = '#d8d5cf'), g.fillRect(2.6 * m, Y(1), 4.5 * m, m);
  for (let k = 0; k < 4; k++) (g.fillStyle = '#f3f1ec'), g.beginPath(), g.arc((3 + 0.5 * k) * m, Y(2.65), 0.21 * m, 0, 7), g.fill(), (g.fillStyle = '#7d5a48'), g.beginPath(), g.arc((3 + 0.5 * k) * m, Y(2.65), 0.12 * m, 0, 7), g.fill();
  (g.fillStyle = '#e9eef2'), g.fillRect(5 * m, Y(3.2), 2 * m, 0.55 * m); for (let k = 0; k < 4; k++) (g.fillStyle = ['#3f78b8', '#6d9fd0', '#355f96', '#83b0d8'][k]), g.beginPath(), g.arc((5.28 + 0.48 * k) * m, Y(2.92), 0.19 * m, 0, 7), g.fill();
  for (let k = 0; k < 420; k++) (g.fillStyle = ['#7a3a3f', '#a5606a', '#c08a90', '#5a2b30'][k % 4]), g.fillRect((2.4 + 4.8 * r()) * m, Y(3.75 - 0.5 * r() - (k % 9 ? 0 : 0.5)), 5, 5);
  (g.fillStyle = '#f2f0ec'), g.fillRect(7.15 * m, 0, 1.45 * m, h);
  ['#d8432f', '#ee9a2d', '#f2cf3f', '#4fa66a', '#3f7fc0'].forEach((c, k) => { (g.strokeStyle = c), (g.lineWidth = 0.1 * m), g.beginPath(), g.arc(7.15 * m, Y(0.9), (1.25 - 0.1 * k) * m, -Math.PI / 2, 0), g.stroke(); });
  says(g, 'yum...me!!', 7.88 * m, Y(3.2), 1.35 * m, 'plain', 0.36 * m, '#26222c', 800);
}
const poster = (n) => (g, w, h) => {
  ground(g, w, h, '#dfe2dc'); (g.fillStyle = '#b9bdb6'), g.fillRect(w * 0.5, 0, 3, h), g.fillRect(0, h * 0.62, w, 3);
  const leaf = (x, y, s, c) => { g.fillStyle = c; for (let k = -1; k < 2; k++) g.beginPath(), g.ellipse(x + k * s * 0.5, y, s * 0.28, s * 0.75, k * 0.6, 0, 7), g.fill(); };
  if (n === 1) says(g, 'simply', w * 0.32, h * 0.2, w * 0.5, 'plain', h * 0.17, '#4f9a6c'), says(g, 'green', w * 0.72, h * 0.42, w * 0.45, 'plain', h * 0.17, '#4f9a6c'), says(g, 'Organic', w * 0.3, h * 0.8, w * 0.45, 'plain', h * 0.11, '#4c8fb5'), leaf(w * 0.78, h * 0.8, h * 0.12, '#58a9cf');
  else leaf(w * 0.27, h * 0.3, h * 0.24, '#c98f97'), leaf(w * 0.75, h * 0.3, h * 0.15, '#63ad72'), says(g, n ? 'Organic' : 'Yoga', w * 0.7, h * 0.8, w * 0.45, 'plain', h * 0.14, '#c77f86'), leaf(w * 0.2, h * 0.82, h * 0.1, '#54ab8a');
};

const CONCRETE = 0xb5a68c, FIN = 0xfbfaf7;
const bays = [[0.45, 2.85], [3.2, 5.55], [5.9, 8.2]];
const fins = {
  name: 'ermou-h2 fins', at: AT, seed: 22745, levels: 7, gf: 4, fh: 3.1, back: 0, first: 9, paint: CONCRETE, slab: [0.2, CONCRETE],
  ring: [[-3, 4, 1], [5.5, 5.3, 0], [3, 19, 0], [8.7, 21.3, 0], [7, 25.5, 2], [-5.4, 22.2, 0], [-4.9, 20.7, 0], [-6.7, 20.4, 0]],
  frames: { N: { wall: 0 } },
  storeys: { 0: [[8.6, 'blind']] },
  plain: [['N', 0, null, -0.8, 4, 0, 0x2a2829]],
  panes: range(5).flatMap((k) => bays.flatMap(([a, z]) => (k ? [['N', a, z, 8.15 + 3.1 * k, 10 + 3.1 * k, 0.04, BIG, OFFICE, 2, k + 2], ['N', a, z, 7.5 + 3.1 * k, 8.05 + 3.1 * k, 0.04, BIG, OFFICE, 2, k + 2]] : []))),
  boxes: [
    ...[0, 2.9, 5.6, 8.25].map((u) => ['N', u, u + 0.3, 7.2, 22.6, 0, 0.2, 0xa8926f]), ...range(5).map((k) => ['N', 0, 8.55, 7.1 + 3.1 * k, 7.38 + 3.1 * k, 0, 0.14, CONCRETE]),
    ['N', 0, 8.55, 3.8, 7.05, 0, 0.12, 0x9b9a96], ['N', 0, 8.55, 3.72, 3.86, 0, 0.75, 0x55534f],
    // each fin is cut in steps, for a box cannot bend: the wave runs along the front as well
    ...range(29).flatMap((k) => range(12).map((j) => ['N', 0.05 + k * 0.295, 0.15 + k * 0.295, 3.88 + j * 0.27, 4.15 + j * 0.27, 0.1, 0.74 + 0.2 * Math.sin(j * 0.5 + k * 0.24) - 0.02 * j, FIN])),
  ],
  boards: [['N', 0.02, 8.53, 0, 3.7, 0.06, 'eh2 sweets', 0.35], ...bays.map(([a, z], k) => ['N', a, z, 7.5, 10, 0.06, `eh2 poster ${k}`])],
  pictures: { 'eh2 sweets': [688, 296, sweets], ...Object.fromEntries(range(3).map((n) => [`eh2 poster ${n}`, [168, 175, poster(n)]])) },
  glows: [['N', 5, 1.2, 3.4, 2.8, 1.9, 1.2]],
  street: [['clear', 'N', 4, 2.5, 5, 'stuff']],
};

const CREAM = 0xe6dcc3, TRIM = 0xe2d8bf, STEEL = 0x7f868a, IRON = 0x25262a;
const logo = (g, x, y, r) => { (g.fillStyle = '#f0f0ee'), g.beginPath(), g.arc(x, y, r, 0, 7), g.fill(), (g.strokeStyle = '#c23a30'), (g.lineWidth = r * 0.22), g.beginPath(), g.moveTo(x - r * 0.45, y - r * 0.4), g.lineTo(x + r * 0.4, y - r * 0.4), g.lineTo(x - r * 0.4, y + r * 0.45), g.lineTo(x + r * 0.5, y + r * 0.45), g.stroke(); };
const zakcret = (g, w, h) => { ground(g, w, h, '#17181b'), logo(g, w * 0.12, h * 0.5, h * 0.34), says(g, 'ZAKCRET', w * 0.57, h * 0.4, w * 0.7, 'plain', h * 0.62, '#eeeeec', 900), says(g, 'SPORTS', w * 0.72, h * 0.84, w * 0.36, 'plain', h * 0.24, '#d8392e', 800); };
const flag = (g, w, h) => { ground(g, w, h, '#17181b'), logo(g, w * 0.5, h * 0.11, w * 0.3), g.save(), g.translate(w * 0.42, h * 0.58), g.rotate(-Math.PI / 2), says(g, 'ZAKCRET', 0, 0, h * 0.7, 'plain', w * 0.52, '#eeeeec', 900), says(g, 'SPORTS', h * 0.12, w * 0.38, h * 0.4, 'plain', w * 0.2, '#d8392e', 800), g.restore(); };
const screen = (g, w, h) => { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#2f6fe0'), f.addColorStop(0.5, '#cfe0f5'), f.addColorStop(1, '#6a58d8'), (g.fillStyle = f), g.fillRect(0, 0, w, h), logo(g, w * 0.5, h * 0.3, w * 0.2), says(g, 'ZAKCRET', w / 2, h * 0.55, w * 0.85, 'plain', w * 0.18, '#1b2750', 900); };
const joints = range(20).map((k) => 1.1 + 0.42 * k);
const eastBays = [0.7, 4, 7.4, 10.9, 14.4, 17.9, 21.2];
const sports = {
  name: 'ermou-h2 zakcret', at: AT, seed: 20656, levels: 3, gf: 5.6, fh: 4.2, back: 0, first: 9, paint: CREAM, slab: [0.2, TRIM],
  ring: [[-7.1, -5.7, 0], [-4.6, -19.8, 0], [1.2, -18.9, 2], [2.7, -30, 0], [7.5, -29.4, 1], [3.78, -5.09, 1], [3.3, -4.31, 1], [2.42, -4.1, 1]],
  frames: { E: { wall: 4 }, C: { wall: 5 }, K: { wall: 6 }, S: { wall: 7 }, west: { wall: 7, from: [9.3, 0.1], to: [9.3, 1.15] }, east: { wall: 7, from: [9.3, 1.15], to: [9.3, 0.1] }, low: { wall: 7, from: [8.95, 0.1], to: [8.95, 1.9] }, back: { wall: 7, from: [8.95, 1.9], to: [8.95, 0.1] } },
  storeys: { 4: [[24.6, 'blind']], 5: [[0.92, 'blind']], 6: [[0.91, 'blind']], 7: [[9.66, 'blind']] },
  plain: ['E', 'C', 'K', 'S'].map((f) => [f, 0, null, -0.8, 5.6, 0, CREAM]),
  panes: [
    ['S', 0.5, 4.3, 0.55, 3.75, 0.05, SHOP, CLOTHES, 2], ['S', 5.2, 7.35, 0.35, 3.75, 0.05, SHOP, CLOTHES],
    ...eastBays.map((u, k) => ['E', u, u + 2.2, k === 1 ? 0.1 : 0.55, 3.75, 0.05, k === 1 ? DOOR : SHOP, CLOTHES]),
    ...[0, 1].flatMap((k) => [...[0.55, 8.1].map((u) => ['S', u, u + 1.05, 6.6 + 4.2 * k, 8.7 + 4.2 * k, 0.05, BIG, OFFICE, 1, k + 1]), ...[2.7, 5.2].map((u) => ['S', u, u + 1.3, 5.75 + 4.2 * k, 8.7 + 4.2 * k, 0.05, BIG, OFFICE, 1, k + 1]), ...eastBays.map((u) => ['E', u + 0.5, u + 1.7, 6.5 + 4.2 * k, 8.7 + 4.2 * k, 0.05, BIG, OFFICE, 1, k + 1])]),
  ],
  boxes: [
    ...joints.flatMap((y) => [['S', 0, 9.66], ['K', 0, 0.91], ['C', 0, 0.92], ['E', 0, 24.6]].map(([f, a, z]) => [f, a, z, y, y + 0.03, 0, 0.02, 0x8d8268])),
    ...[['S', 0, 9.66], ['K', 0, 0.91], ['C', 0, 0.92], ['E', 0, 24.6]].flatMap(([f, a, z]) => [[f, a, z, -0.8, 0.5, 0, 0.09, 0xb4ab97], [f, a, z, 5.45, 5.72, 0, 0.2, TRIM], [f, a, z, 9.6, 9.85, 0, 0.16, TRIM], [f, a, z, 13.5, 14, 0, 0.45, TRIM], [f, a, z, 14, 14.18, -0.3, 0.55, 0xa9563c]]),
    ['S', 0.4, 4.4, 3.8, 4.2, 0, 0.45, STEEL], ['S', 5.1, 8.75, 3.8, 4.2, 0, 0.45, STEEL], ['E', 0.1, 10, 3.85, 4.25, 0, 0.6, STEEL], ['S', 5.2, 8.7, -0.4, 0.17, 0.09, 0.5, 0xc9c5bb],
    ...[0, 1].flatMap((k) => [['S', 1.9, 7.6, 5.5 + 4.2 * k, 5.74 + 4.2 * k, 0, 1.15, TRIM], ...[2.4, 4.6, 6.8].map((u) => ['S', u, u + 0.3, 4.95 + 4.2 * k + (k ? 0 : 0.35), 5.5 + 4.2 * k, 0, 0.85, TRIM]), ['E', 3.9, 13.6, 5.5 + 4.2 * k, 5.74 + 4.2 * k, 0, 1, TRIM]]),
    ['S', 9.26, 9.34, 6.6, 11.6, 0.1, 1.15, 0x17181b], ['S', 8.91, 8.99, 4.3, 4.95, 0.1, 1.9, 0x17181b],
  ],
  rails: [0, 1].flatMap((k) => [['S', 1.95, 7.55, 5.74 + 4.2 * k, 0.95, 1.1, 'ornate', IRON], ['E', 3.95, 13.55, 5.74 + 4.2 * k, 0.95, 0.95, 'ornate', IRON]]),
  boards: [
    ['S', 0.5, 8.7, 4.25, 5.4, 0.25, 'eh2 zakcret', 0.6], ['S', 7.45, 8.65, 0.5, 3.7, 0.07, 'eh2 screen', 0.8],
    ...['west', 'east'].map((f) => [f, 0, 1.05, 6.6, 11.6, 0.06, 'eh2 flag', 0.15]), ...['low', 'back'].map((f) => [f, 0, 1.8, 4.3, 4.95, 0.06, 'eh2 zakcret', 0.5]),
  ],
  pictures: { 'eh2 zakcret': [700, 100, zakcret], 'eh2 flag': [100, 476, flag], 'eh2 screen': [110, 290, screen] },
  glows: [['S', 2.4, 1.2, 3.4, 2.6, 2, 1.1], ['S', 7, 1.2, 3.2, 2.6, 2, 1.1]],
};

const DUST = 0xa89780, NAVY = 0x1c2433, rows = range(5).map((k) => 6 + 3.1 * k);
const staff = (g, w, h) => { ground(g, w, h, '#1a2130'), says(g, 'STAFF', w * 0.5, h * 0.36, w * 0.6, 'plain', h * 0.46, '#b9c0c9', 700), says(g, 'Gallery', w * 0.58, h * 0.76, w * 0.4, 'brush', h * 0.36, '#98a1ad'); };
const office = {
  name: 'ermou-h2 staff', at: AT, seed: 20637, levels: 6, gf: 6, fh: 3.1, back: 0, first: 9, paint: DUST, slab: [0.2, DUST], worn: 0.4,
  ring: [[17.5, -1.5, 0], [20.3, -17.3, 2], [27.6, -16, 2], [30.8, -15.1, 2], [30.5, -13.4, 2], [36.2, -12.5, 2], [36.5, -14.2, 0], [46, -12.6, 1], [43.1, 3.1, 1]],
  frames: { S: { wall: 8 }, E: { wall: 7 }, tattoo: { wall: 8, from: [0.5, 0.1], to: [0.5, 1.7] }, tattooBack: { wall: 8, from: [0.5, 1.7], to: [0.5, 0.1] } },
  storeys: { 7: [[15.97, 'blind']], 8: [[26.01, 'blind']] },
  plain: [['S', 0, null, -0.8, 6, 0, NAVY], ['E', 0, null, -0.8, 6, 0, 0x8d877c]],
  panes: [
    ['S', 1.2, 3, 0.1, 3, 0.05, DOOR], ['S', 7.6, 10.6, 0.3, 3, 0.05, SHOP, CLOTHES], ['S', 11.8, 15, 0, 2.9, 0.05, BIG, CLOTHES, 2], ['S', 16, 19.4, 0.1, 3.2, 0.05, SHOP, CLOTHES, 2], ['S', 20.1, 25, 0.6, 3.5, 0.05, SHOP, CLOTHES, 2], ['E', 0.8, 5.6, 0.6, 3.5, 0.05, SHOP, CLOTHES, 2],
    ['S', 3, 15.6, 4.5, 5.6, 0.05, BIG, OFFICE, 6, 1], ['S', 17.8, 25.2, 4.6, 5.5, 0.18, BIG, OFFICE, 4],
    ...rows.flatMap((y, k) => [['S', 0.3, 18.4, y + 1, y + 2.3, 0.04, BIG, OFFICE, 7, k + 1], ['S', 20.6, 23.6, y + 1, y + 2.3, 0.04, BIG, OFFICE, 2, k + 1], ['E', 1.5, 4.3, y + 1, y + 2.3, 0.04, BIG, OFFICE, 2, k + 1], ['E', 7.4, 13.6, y + 1, y + 2.3, 0.04, BIG, OFFICE, 3, k + 1]]),
  ],
  boxes: [
    ['S', 0, 17.4, 3.75, 4.1, 0, 1.4, 0x20242c], ['S', 17.2, 26, 3.9, 4.35, 0, 1.6, 0x4a4d50], ['E', 0, 7, 3.9, 4.35, 0, 1.6, 0x4a4d50], ['S', 17.4, 25.95, 4.36, 5.95, 0, 0.14, 0xd9d8d3],
    ...[0, 3.3, 6.8, 11, 15.3].map((u) => ['S', u, u + 0.6, -0.8, 3.75, 0, 0.2, NAVY]), ['S', 25.1, 25.95, -0.8, 3.9, 0, 0.25, 0xb7b8b6],
    ...rows.flatMap((y) => [['S', 0.1, 18.6, y + 0.85, y + 0.98, 0, 0.2, 0xb8a991], ['S', 0.1, 18.6, y + 2.32, y + 2.44, 0, 0.2, 0xb8a991], ['S', 20.4, 23.8, y + 0.85, y + 0.98, 0, 0.12, 0xb8a991]]),
    ['S', 0, 26, 21.5, 21.9, -0.2, 0.15, DUST],
    ...[[0, 1.6], [0, 5.2], [0, 8.4], [0, 11.7], [0, 22.2], [1, 3.6], [1, 7.2], [1, 10.1], [1, 13.6], [1, 14.6], [2, 10.4], [2, 14.2], [3, 0.8], [3, 3.6], [3, 6.8], [3, 15], [3, 21.2], [4, 5.5]].map(([k, u]) => ['S', u, u + 0.85, rows[k] + 0.5, rows[k] + 1.1, 0.2, 0.55, 0xd2d0c8]),
    ['S', 0.46, 0.54, 3, 3.5, 0.1, 1.7, 0x1a2c8a],
  ],
  boards: [
    ['S', 11.7, 15.1, 2.95, 3.7, 0.08, 'eh2 staff', 0.4], ['S', 4, 6.7, 3.05, 3.65, 0.08, 'eh2 staff', 0.3], ['S', 4.1, 6.6, 0, 2.9, 0.06, 'eh2 stickers'], ['S', 15.35, 15.95, 2.6, 3.2, 0.24, 'eh2 play', 0.3],
    ['S', 25.15, 25.9, 1.3, 3.75, 0.28, 'eh2 marnik'], ['S', 4, 7.6, 4.3, 5.8, 0.09, 'eh2 mesh'], ['tattoo', 0, 1.6, 3, 3.5, 0.06, 'eh2 tattoo', 0.9], ['tattooBack', 0, 1.6, 3, 3.5, 0.06, 'eh2 tattoo', 0.9],
  ],
  pictures: {
    'eh2 staff': [340, 75, staff], 'eh2 play': plate(70, 70, '#17181b', [['PL', 0.3, 'plain', 30, '#e8e6e0'], ['AY', 0.7, 'plain', 30, '#e8e6e0']]), 'eh2 marnik': upright(90, 290, '#d4d4d1', '#1b1b1c', 'marnik'), 'eh2 tattoo': plate(190, 60, '#1b2f9c', [['TATTOO', 0.32, 'plain', 28, '#bcd2ff'], ['PIERCING', 0.74, 'plain', 20, '#bcd2ff']]),
    'eh2 stickers': [220, 255, (g, w, h) => { ground(g, w, h, '#2b2a2c'); (g.fillStyle = '#c9c4bb'), g.fillRect(w * 0.1, h * 0.12, w * 0.5, h * 0.85); g.save(), g.translate(w * 0.35, h * 0.55), g.rotate(-Math.PI / 2), says(g, 'travel', 0, 0, h * 0.7, 'plain', w * 0.26, '#a2443a'), g.restore(); (g.strokeStyle = '#7f93a8'), (g.lineWidth = 4), g.beginPath(); for (let k = 0; k < 9; k++) g.lineTo(w * (0.68 + 0.26 * (k % 2)), h * (0.45 + 0.05 * k)); g.stroke(); }],
    'eh2 mesh': [230, 96, (g, w, h) => { ground(g, w, h, '#222833'); const r = dice(5); (g.strokeStyle = '#c6cacc'), (g.lineWidth = 7); for (let k = 0; k < 12; k++) g.beginPath(), g.arc(w * (0.1 + 0.8 * r()), h * (0.2 + 0.6 * r()), 8 + 12 * r(), 0, 4), g.stroke(); }],
  },
  glows: [['S', 13.4, 1.2, 3, 2.6, 2, 1], ['S', 22.6, 1.2, 4, 2.6, 2.2, 1.1]],
};

const PUTTY = 0xaea698, floors = range(6).map((k) => 5.2 + 2.95 * k);
const lingerie = (g, w, h) => { ground(g, w, h, '#3a2a22'); (g.fillStyle = '#5a4030'); for (let x = 0; x < w; x += 24) g.fillRect(x, 0, 12, h); says(g, 'CALZEDONIA', w / 2, h * 0.54, w * 0.9, 'plain', h * 0.6, '#f4f2ee', 800); };
const calzedonia = {
  name: 'ermou-h2 calzedonia', at: AT, seed: 14027, levels: 7, gf: 5.2, fh: 2.95, back: 0, first: 9, paint: PUTTY, slab: [0.2, PUTTY], worn: 0.3,
  ring: [[-21.8, 21.4, 0], [-34.1, 16.9, 1], [-27.3, 0, 1], [-18.9, 1.3, 1], [-19.7, 4.3, 1], [-17.3, 4.6, 2]],
  frames: { N: { wall: 2 }, W: { wall: 1 }, P: { wall: 3 }, Q: { wall: 4 } },
  storeys: { 1: [[18.22, 'blind']], 2: [[8.5, 'blind']], 3: [[3.1, 'blind']], 4: [[2.42, 'blind']] },
  plain: [['N', 0, null, -0.8, 5.2, 0, 0x4b443c], ['W', 0, null, -0.8, 5.2, 0, 0xc4baa6], ['P', 0, null, -0.8, 5.2, 0, 0x6d655a], ['Q', 0, null, -0.8, 5.2, 0, 0x6d655a]],
  panes: [
    ['N', 0.5, 1.5, 0.2, 4.4, 0.05, BIG, CLOTHES], ['N', 1.6, 2.6, 0, 2.7, 0.05, DOOR], ['N', 2.7, 3.7, 0.2, 4.4, 0.05, BIG, CLOTHES], ['N', 4.3, 5.7, 0, 2.9, 0.05, BIG, CLOTHES], ['N', 5.75, 7.6, 0.2, 2.9, 0.05, SHOP, CLOTHES], ['N', 4.3, 7.6, 3.65, 4.5, 0.05, BIG, CLOTHES, 2],
    ...floors.flatMap((y, k) => [['N', 0.2, 8.3, y + 1.1, y + 2.75, 0.04, BIG, OFFICE, 6, k + 1], ['W', 1.6, 6.4, y + 1.1, y + 2.6, 0.04, BIG, OFFICE, 3, k + 1], ['W', 9, 13.8, y + 1.1, y + 2.6, 0.04, BIG, OFFICE, 3, k + 1]]),
  ],
  boxes: [
    // the storeys stand out over the shops, which is what one sees of this house from a car
    ['N', 0, 8.5, 4.7, 6.25, 0, 0.9, PUTTY], ['N', 7.75, 8.45, -0.8, 4.7, 0, 0.9, 0xc4baa6], ['N', 3.8, 4.2, -0.8, 4.7, 0, 0.3, 0x8f8574], ['N', 0, 0.4, -0.8, 4.7, 0, 0.3, 0x8f8574],
    ...floors.slice(1).map((y) => ['N', 0, 8.5, y - 0.15, y + 1.05, 0, 0.16, PUTTY]), ...range(7).map((k) => ['N', 0.17 + 1.35 * k, 0.25 + 1.35 * k, 6.25, 22.7, 0, 0.12, 0x8b8f90]),
    ['N', 0, 8.5, 22.7, 23.2, -0.2, 0.2, PUTTY], ['W', 0, 18.2, 22.71, 23.19, -0.2, 0.15, PUTTY],
  ],
  boards: [['N', 4.25, 7.7, 2.95, 3.6, 0.12, 'eh2 calzedonia', 0.7], ['N', 0.45, 1.55, 2.8, 3.25, 0.1, 'eh2 med', 0.3], ['N', 2.65, 3.75, 2.8, 3.25, 0.1, 'eh2 med', 0.3], ['N', 7.8, 8.4, 0.5, 3.4, 0.94, 'eh2 calzedonia tall', 0.3]],
  pictures: { 'eh2 calzedonia': [380, 72, lingerie], 'eh2 med': plate(140, 58, '#8b6a35', [['MED', 0.54, 'plain', 38, '#1d1712']]), 'eh2 calzedonia tall': upright(70, 338, '#1b1b1c', '#efeeea', 'CALZEDONIA') },
  glows: [['N', 6, 1.4, 3, 2.6, 2, 1.1]],
  street: [['orange', 'N', -0.8, 1.4, 1.8]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '15_26': { 22745: fins, 20656: sports, 20637: office, 14027: calzedonia } };
