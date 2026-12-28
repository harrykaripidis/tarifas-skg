// Σταδίου with Κολοκοτρώνη and Αμερικής, measured on panoramas of 2022 to 2025 (Mapillary 226146800118233, 407563841403315, 462868845616680, 838021747370759, 2079998425540878, 5441984125886816, 5760935607307095,
// 1194566498797396, 852141480794132, 1378362717001267, 803288379414698, 707350045502661). The white building stood behind scaffolding in December 2025: it is shown as in 2022 and 2023, before the works.
import { BIG, CAFE, CLOTHES, DOOR, OFFICE, PHARMACY, SHOP, SMALL, ground, plate, says } from './draw.js';

const AT = [-94, -222];
/** More layers of the wall shader: doors to a balcony, a band of office windows, a window deep in a concrete frame. */
const FRENCH = 3, BAND = 6, DEEP = 18, PLAIN = 2;
/** A shutter that is down. The game's own ones would all carry the same scribble here, side by side. */
const shutter = (tag, ink) => [192, 176, (g, w, h) => {
  ground(g, w, h, '#8d8c87'); for (let y = 0; y < h; y += 8) (g.fillStyle = '#6a6965'), g.fillRect(0, y, w, 3);
  if (tag) (g.strokeStyle = ink), (g.lineWidth = 5), (g.lineCap = 'round'), g.beginPath(), tag.forEach(([x, y], k) => (k ? g.quadraticCurveTo((tag[k - 1][0] + 0.05) * w, (y - 0.12) * h, x * w, y * h) : g.moveTo(x * w, y * h))), g.stroke();
}];
const range = (n) => Array.from({ length: n }, (_, k) => k);

const WHITE = 0xece8de, STUCCO = 0xa79e92, IRON = 0x33302e, SLATE = 0x4a4e54;
// the windows of each front in groups that are evenly spaced: [from, to, how many]
const BAYS = { S: [[0.12, 32.07, 9]], K: [[1.85, 12.5, 3], [12.95, 17.05, 2], [17.55, 27.95, 3]] };
const bays = (f) => Object.entries(BAYS).flatMap(([side, groups]) => groups.flatMap(([a, z, n]) => f(side, a, z, n)));
const each = (f) => bays((side, a, z, n) => (n === 2 ? [f(side, (a + z) / 2, 1.85)] : range(n).map((k) => f(side, a + ((k + 0.5) * (z - a)) / n, 1.05))));
const white = {
  name: 'stadiou-kolokotroni white', at: AT, seed: 27086, levels: 8, gf: 6.9, fh: 2.75, back: 0, first: 9, style: 5, paint: WHITE,
  ring: [[-6.5, 11.1, 1], [12.4, 39.6, 0], [-10.9, 55, 0], [-17.8, 44.6, 2], [-7, 37.5, 2], [-11.1, 31.3, 2], [-22.1, 38.5, 2], [-30, 26.5, 1]],
  frames: { S: { wall: 0 }, K: { wall: 7 } },
  storeys: { 0: [[34.2, 'blind']], 7: [[28.1, 'blind']] },
  plain: [['S', 0, 29.6, -0.8, 6.9, 0, 0xd5cfc4], ['S', 29.6, null, -0.8, 3.95, 0, 0xf2f1ec], ['S', 29.6, null, 3.95, 6.9, 0, 0xd5cfc4], ['K', 0, 5.75, -0.8, 3.95, 0, 0xf2f1ec], ['K', 0, 5.75, 3.95, 6.9, 0, STUCCO], ['K', 5.75, 18.2, -0.8, 6.9, 0, STUCCO], ['K', 18.2, null, -0.8, 6.9, 0, 0xc4b8a6]],
  panes: [
    ...bays((s, a, z, n) => [[s, a, z, 7, 10.4, 0.03, FRENCH, 0, n, 1], [s, a, z, 11.2, 14.3, 0.03, FRENCH, 0, n, 2], [s, a, z, 14.9, 17.7, 0.03, FRENCH, 0, n, 3], [s, a, z, 17.9, 20.7, 0.03, FRENCH, 0, n, 4], [s, a, z, 20.9, 23.7, 0.03, PLAIN, 0, n, 5]]),
    ['S', 0.6, 33.6, 24.3, 25.7, 0.04, BAND, 0, 10, 7], ['K', 1.2, 27.2, 24.3, 25.7, 0.04, BAND, 0, 8, 7],
    ['K', 1.7, 5.4, 0, 2.75, 0.04, BIG, SMALL, 1], ['K', 6.3, 8.4, 0.05, 3.1, 0.04, SHOP, CLOTHES], ['K', 8.9, 12.5, 0.05, 3.1, 0.04, BIG, CLOTHES], ['K', 13.8, 17.9, 0.05, 3.3, 0.04, BIG, CLOTHES], ['K', 18.8, 21.5, 0.05, 3.1, 0.04, BIG, SMALL], ['K', 22.7, 24.4, 0.3, 3.1, 0.04, SHOP, CLOTHES], ['K', 24.95, 27.9, 0.3, 3.1, 0.04, BIG, CLOTHES],
    ...[[1.7, 5.4], [6.3, 8.4], [8.9, 12.5], [22.7, 24.4], [24.95, 27.9]].map(([a, z]) => ['K', a, z, 4.2, 6, 0.04, BIG, CLOTHES]),
    ['S', 30.7, 33.4, 0, 2.75, 0.04, BIG, SMALL], ['S', 1.4, 4.8, 0.3, 3, 0.04, BIG, SMALL], ['S', 5.6, 7.2, 0, 3, 0.04, SHOP, SMALL], ['S', 8, 10.6, 0.3, 3, 0.04, BIG, SMALL],
    ['S', 12.4, 15.6, 4.4, 6, 0.04, BIG, CLOTHES], ['S', 25.6, 28.9, 0, 3.2, 0.04, BIG, CLOTHES], ['S', 21.6, 24.6, 4.4, 6, 0.04, BIG, CLOTHES], ['S', 25.6, 28.9, 4.4, 6, 0.04, BIG, CLOTHES],
  ],
  boxes: [
    ...[['S', 34.2], ['K', 28.1]].flatMap(([s, l]) => [[s, 0, l, 6.62, 6.98, 0, 0.95, WHITE], [s, 0, l, 10.45, 11.1, 0, 0.1, STUCCO], [s, 0, l, 23.85, 24.2, 0, 0.45, WHITE], [s, 0, l, 25.8, 26.15, 0, 0.75, WHITE]]),
    ...each((s, c, h) => [s, c - h - 0.35, c + h + 0.35, 11.1, 11.35, 0, 0.75, WHITE]), ...each((s, c, h) => [s, c - h - 0.3, c + h + 0.3, 14.3, 14.55, 0, 0.35, WHITE]), ...each((s, c, h) => [s, c - h - 0.25, c + h + 0.25, 20.72, 20.95, 0, 0.3, WHITE]),
    // the pillars of the first floor and of the attic
    ...range(10).map((k) => ['S', 0.02 + k * 3.55, 0.42 + k * 3.55, 6.98, 10.45, 0, 0.22, WHITE]), ...[0.3, 5.1, 8.7, 12.5, 17.1, 20.8, 24.2, 27.6].map((u) => ['K', u, u + 0.4, 6.98, 10.45, 0, 0.22, WHITE]),
    ...range(10).map((k) => ['S', 0.2 + k * 3.65, 0.5 + k * 3.65, 24.2, 25.8, 0, 0.3, WHITE]), ...range(9).map((k) => ['K', 0.3 + k * 3.35, 0.6 + k * 3.35, 24.2, 25.8, 0, 0.3, WHITE]),
    // white frames round the shop next to the corner
    ...[[6.1, 6.3], [8.4, 8.9], [12.5, 12.75]].map(([a, z]) => ['K', a, z, -0.7, 6.15, 0, 0.12, 0xf3f2ee]), ['K', 6.1, 12.75, 3.1, 4.2, 0, 0.16, 0xf3f2ee], ['K', 6.1, 12.75, 6, 6.2, 0, 0.12, 0xf3f2ee], ['K', 1.5, 5.6, 6, 6.18, 0, 0.12, 0xf3f2ee], ['K', 1.5, 1.7, 3.95, 6, 0, 0.12, 0xf3f2ee], ['K', 5.4, 5.6, 3.95, 6, 0, 0.12, 0xf3f2ee],
    ['K', 13.6, 18, 5.25, 5.85, 0, 0.6, SLATE], ['K', 13.6, 18, 4.3, 5.1, 0, 0.42, SLATE], ['K', 22.05, 22.2, 4.3, 5.6, 0.15, 1.05, 0x1d2a24],
    ['K', -0.05, 1.3, 3.2, 3.95, 0, 0.35, 0xd9d9d6],
    // the dark shop on Σταδίου, with its shutters down
    ['S', 11.9, 12.4, -0.7, 6.3, 0, 0.18, 0x74757b], ['S', 15.6, 16.6, -0.7, 6.3, 0, 0.18, 0x74757b], ['S', 20.4, 21.1, -0.7, 6.3, 0, 0.18, 0x74757b], ['S', 12.4, 20.4, 3.4, 4.4, 0, 0.14, 0x74757b], ['S', 12.4, 20.4, 6, 6.3, 0, 0.18, 0x74757b],
    ['S', 1.3, 4.9, 3.02, 3.8, 0, 0.14, 0xf4f3f0], ['S', 5.5, 7.3, 3.02, 3.8, 0, 0.14, 0xf4f3f0], ['S', 7.9, 10.7, 3.02, 3.8, 0, 0.14, 0xf4f3f0],
  ],
  cloths: [['K', 1.3, 5.6, 3, 1.4, 0.5, 0x17181a], ['S', 30.3, 33.9, 3, 1.5, 0.45, 0x17181a], ['K', 13.4, 18.1, 4.15, 0.9, 0.55, 0x85837f, 0.06], ['K', 18.7, 21.9, 3.75, 0.9, 0.4, 0x0f4a34], ['K', 22.5, 24.6, 3.8, 0.7, 0.35, 0xb3a690], ['K', 24.8, 28, 3.8, 0.7, 0.35, 0xb3a690]],
  rails: [
    ['S', 0, 34.2, 6.98, 1.05, 0.9, 'bars', 0xf1ede2], ['K', 0, 28.1, 6.98, 1.05, 0.9, 'bars', 0xdcd5c8], ...each((s, c, h) => [s, c - h - 0.33, c + h + 0.33, 11.35, 0.95, 0.72, 'bars', 0xf1ede2]),
    ...[15.1, 18.1].flatMap((y) => each((s, c, h) => [s, c - h + 0.1, c + h - 0.1, y, 0.85, 0.2, 'ornate', IRON])),
  ],
  boards: [
    ['K', 1.75, 5.35, 3.12, 3.85, 0.05, 'jcou', 0.3], ['S', 30.6, 33.5, 3.12, 3.7, 0.05, 'jcou', 0.3], ['K', 13.65, 17.95, 4.32, 5.08, 0.45, 'manetti', 0.3], ['K', 18.8, 21.5, 3.95, 5.6, 0.05, 'crown', 0.5], ['S', 30.6, 33.5, 4.3, 6, 0.05, 'grille'],
    ['S', 1.35, 4.85, 3.05, 3.77, 0.17, 'voda', 0.4], ['S', 7.95, 10.65, 3.05, 3.77, 0.17, 'voda', 0.4], ['S', 6, 6.8, 3.05, 3.77, 0.17, 'drop', 0.4], ['S', 1.4, 4.8, 4.4, 5.9, 0.05, 'grille'], ['S', 5.6, 7.2, 4.4, 5.9, 0.05, 'grille'], ['S', 8, 10.6, 4.4, 5.9, 0.05, 'grille'], ['S', 16.6, 20.4, 4.4, 6, 0.05, 'grille'],
    ['S', 12.9, 15.1, 3.42, 4.38, 0.16, 'roof', 0.1], ['S', 12.4, 15.6, 0, 3.4, 0.05, 'scrawled'], ['S', 16.6, 20.4, 0, 3.4, 0.05, 'shutter'], ['S', 21.6, 24.6, 0, 3.4, 0.05, 'scribbled'],
  ],
  pictures: {
    shutter: shutter(), scrawled: shutter([[0.2, 0.8], [0.3, 0.62], [0.33, 0.82], [0.44, 0.6], [0.47, 0.8], [0.62, 0.7], [0.55, 0.84], [0.8, 0.66]], '#2d2f38'), scribbled: shutter([[0.45, 0.72], [0.62, 0.58], [0.56, 0.86], [0.76, 0.6], [0.72, 0.84], [0.9, 0.78]], '#7a2f35'),
    jcou: [300, 62, (g, w, h) => { ground(g, w, h, '#f4f3ee'); says(g, 'J', w * 0.35, h * 0.52, 60, 'plain', 52, '#d8552a'), says(g, 'Cou', w * 0.55, h * 0.54, 120, 'plain', 46, '#2a2a2c'); }],
    manetti: plate(430, 76, '#4a4e54', [['Man&Manetti', 0.52, 'didot', 44, '#eeeeea']]),
    crown: [270, 165, (g, w, h) => {
      ground(g, w, h, '#3a4a4a'); const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, 'rgba(190,205,205,.5)'), f.addColorStop(1, 'rgba(60,70,60,.2)'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
      const x = w / 2, y = h * 0.5; (g.fillStyle = '#d9b45a'), g.beginPath(), g.moveTo(x - 17, y);
      for (const [a, c] of [[-26, -26], [-12, -10], [-13, -36], [-3, -12], [0, -42], [3, -12], [13, -36], [12, -10], [26, -26], [17, 0]]) g.lineTo(x + a, y + c);
      g.fill(), says(g, 'ROLEX', x, h * 0.72, w * 0.8, 'didot', 44, '#2fae7c');
    }],
    voda: plate(320, 66, '#f4f3f0', [['vodafone', 0.5, 'plain', 52, '#e1251b']]),
    drop: [72, 66, (g, w, h) => { ground(g, w, h, '#f4f3f0'); (g.fillStyle = '#e1251b'), g.beginPath(), g.arc(w / 2, h / 2, 25, 0, 7), g.fill(), (g.fillStyle = '#fff'), g.beginPath(), g.arc(w / 2 - 1, h / 2 + 5, 11, 0, 7), g.fill(), g.beginPath(), g.moveTo(w / 2 - 12, h / 2 + 4), g.quadraticCurveTo(w / 2 - 8, h / 2 - 17, w / 2 + 9, h / 2 - 16), g.lineTo(w / 2, h / 2 + 2), g.fill(); }],
    grille: [128, 64, (g, w, h) => { ground(g, w, h, '#8f8b86'); for (let y = 0; y < h; y += 6) (g.fillStyle = '#5d5a57'), g.fillRect(0, y, w, 2.5); }],
    // white letters on a red roof, which no photograph shows clearly enough to read
    roof: [220, 96, (g, w, h) => { ground(g, w, h, '#74757b'); (g.fillStyle = '#a81236'), g.beginPath(), g.moveTo(w * 0.04, h * 0.74), g.lineTo(w * 0.48, h * 0.08), g.lineTo(w * 0.96, h * 0.82), g.lineTo(w * 0.4, h * 0.86), g.fill(); g.strokeStyle = '#f3efe9', g.lineWidth = 7, g.lineCap = 'round', g.beginPath(), g.moveTo(w * 0.2, h * 0.7), g.lineTo(w * 0.27, h * 0.42), g.lineTo(w * 0.36, h * 0.42); for (let x = 0.34; x < 0.78; x += 0.055) g.moveTo(w * x, h * 0.68), g.quadraticCurveTo(w * (x + 0.012), h * 0.5, w * (x + 0.04), h * 0.66); g.stroke(); }],
  },
  glows: [['K', 3.5, 1.4, 3, 2.4, 2, 1.4], ['K', 10.5, 1.4, 3.2, 2, 2, 1.9], ['K', 16, 1.4, 3, 2, 1.9, 1.7], ['S', 3, 1.4, 3, 2.2, 1.9, 1.8], ['S', 32, 1.4, 2.8, 2.4, 2, 1.4]],
};

const MARBLE = 0xdad5c9, PILLARS = [0.3, 4.6, 8.9, 13, 17.1, 22.9, 26.9, 30.9, 35.25], CELL = 35.57 / 18;
const poster = (g, x, y, w, h, cols) => cols.forEach((c, k) => ((g.fillStyle = c), g.fillRect(x + (w * k) / cols.length, y, w / cols.length - 3, h)));
const grid = {
  name: 'stadiou-kolokotroni grid', at: AT, seed: 28335, levels: 8, gf: 6.1, fh: 2.95, back: 0, first: 9, style: 5, paint: 0xe2ddd2,
  ring: [[-12.3, -63, 2], [-9.2, -58.4, 2], [4.2, -67.1, 0], [14, -52.1, 2], [1.1, -43.7, 2], [7.7, -33.8, 0], [-6.3, -24.5, 1], [-25.1, -54.7, 2]],
  frames: { S: { wall: 6 }, E: { wall: 5 }, shops: { wall: 6, from: [0, -3.2], to: [35.57, -3.2] }, right: { wall: 6, from: [35.2, -3.2], to: [35.2, 0] }, left: { wall: 6, from: [0.35, 0], to: [0.35, -3.2] } },
  storeys: { 6: [[35.57, 'blind']], 5: [[16.8, 'blind', { tint: 0xf1efe9 }]] },
  plain: [['shops', 0, 4.6, -0.6, 5.35, 0, 0xcfc9bc], ['shops', 4.6, 13.1, -0.6, 5.35, 0, 0x232427], ['shops', 13.1, 17.1, -0.6, 5.35, 0, 0xc9c1b2], ['shops', 17.1, 22.9, -0.6, 5.35, 0, 0x17150f], ['shops', 22.9, 27, -0.6, 5.35, 0, 0x1a1918], ['shops', 27, null, -0.6, 5.35, 0, 0x6d1c1c], ['right', 0, null, -0.6, 5.35, 0, 0xb9b3a7], ['left', 0, null, -0.6, 5.35, 0, 0xb9b3a7], ['S', 0, null, 5.3, 6.1, 0, MARBLE], ['E', 0, null, -0.8, 6.1, 0, 0xf1efe9]],
  panes: [...range(7).map((k) => ['S', 0, 35.57, 6.1 + k * 2.95, 6.1 + (k + 1) * 2.95, 0.03, DEEP, 0, 18, k + 1]),
    ['shops', 0.6, 4.3, 0, 2.8, 0.04, BIG, PHARMACY], ['shops', 9.2, 12.8, 0, 2.8, 0.04, BIG, SMALL], ['shops', 13.4, 16.8, 0, 2.8, 0.04, BIG, SMALL], ['shops', 23.2, 26.7, 0, 3, 0.04, BIG, CAFE]],
  boxes: [
    ...range(19).flatMap((k) => [-0.24, 0.08].map((d) => { const u = Math.min(35.4, Math.max(0, k * CELL + d)); return ['S', u, u + 0.16, 6.1, 26.7, 0, 0.42, MARBLE]; })), ...range(8).map((k) => ['S', 0, 35.57, 6 + k * 2.95, 6.22 + k * 2.95, 0, 0.5, MARBLE]), ...range(7).map((k) => ['S', 0, 35.57, 6.22 + k * 2.95, 6.95 + k * 2.95, 0, 0.12, 0xe9e6de]),
    ...PILLARS.map((u) => ['S', Math.max(0, u - 0.3), Math.min(35.57, u + 0.3), -0.7, 5.3, -0.75, -0.02, MARBLE]), ...[22.9, 26.9].map((u) => ['S', u - 0.34, u + 0.34, 0, 2.6, -0.8, 0.03, 0xa9c04a]),
    ['shops', 13.2, 17, 2.85, 3.7, 0, 0.3, 0xf1f0ec], ['S', 4.75, 5.85, 3.05, 3.3, 0.1, 0.24, 0x1f9a55], ['S', 5.18, 5.43, 2.62, 3.73, 0.11, 0.23, 0x1f9a55],
  ],
  floors: [['S', [[0, 0], [35.57, 0], [35.57, -3.2], [0, -3.2]], 5.32, false, 0x8f8a80]],
  boards: [['shops', 27.3, 30.6, 0, 2.7, 0.05, 'shutter'], ['shops', 6.9, 13, 2.95, 4, 0.05, 'fixers', 0.35], ['shops', 4.9, 8.7, 0.2, 2.8, 0.05, 'posters', 0.2], ['shops', 13.2, 17, 2.88, 3.68, 0.32, 'germanos', 0.45], ['shops', 17.5, 22.5, 0, 4.6, 0.05, 'stoa', 0.3], ['shops', 23.6, 26.4, 3.1, 5.2, 0.05, 'gufo', 0.4], ['shops', 30.9, 35, 0.6, 3.3, 0.05, 'kepler', 0.25], ['S', 17.6, 22.4, 5.42, 5.88, 0.03, 'letters']],
  pictures: {
    shutter: shutter(),
    fixers: [520, 90, (g, w, h) => { ground(g, w, h, '#1b1c1f'); says(g, 'THE', w * 0.2, h * 0.53, 150, 'tech', 62, '#f0f0ee'), says(g, 'FIXERS', w * 0.65, h * 0.53, 290, 'tech', 62, '#2f8fd0'); }],
    posters: [260, 178, (g, w, h) => { ground(g, w, h, '#e7e6e1'); poster(g, 10, 14, w - 20, h * 0.42, ['#f6f6f3', '#3f93c4', '#f6f6f3']), poster(g, 10, h * 0.56, w - 20, h * 0.38, ['#2a2c30', '#dfe5e8', '#3f93c4', '#dfe5e8']); }],
    germanos: [400, 84, (g, w, h) => { ground(g, w, h, '#f3f2ee'); const f = g.createLinearGradient(0, h * 0.6, 0, h); f.addColorStop(0, '#f3f2ee'), f.addColorStop(1, '#5a63a8'), (g.fillStyle = f), g.fillRect(0, h * 0.6, w, h * 0.4); g.strokeStyle = '#d3222a', g.lineWidth = 12, g.beginPath(), g.arc(52, h * 0.47, 21, 0, 5.5), g.stroke(), (g.fillStyle = '#d3222a'), g.fillRect(48, h * 0.4, 28, 11); says(g, 'ΓΕΡΜΑΝΟΣ', w * 0.6, h * 0.47, 270, 'plain', 47, '#26284a'); }],
    stoa: [200, 184, (g, w, h) => {
      ground(g, w, h, '#1d1a15');
      for (const [a, z, c] of [[0, 0.32, '#4b4335'], [1, 0.68, '#3a2a1a']]) (g.fillStyle = c), g.beginPath(), g.moveTo(w * a, 0), g.lineTo(w * z, h * 0.3), g.lineTo(w * z, h * 0.72), g.lineTo(w * a, h), g.fill();
      (g.fillStyle = '#7b756a'), g.beginPath(), g.moveTo(0, h), g.lineTo(w * 0.32, h * 0.72), g.lineTo(w * 0.68, h * 0.72), g.lineTo(w, h), g.fill(), (g.fillStyle = '#b8b39f'), g.fillRect(w * 0.42, h * 0.42, w * 0.16, h * 0.3);
      for (let k = 0; k < 5; k++) (g.fillStyle = '#ffe7b0'), g.fillRect(w * (0.47 - 0.03 * k), h * (0.27 - 0.055 * k), w * (0.06 + 0.06 * k), 2 + k);
    }],
    gufo: [230, 172, (g, w, h) => {
      ground(g, w, h, '#151617'); g.strokeStyle = '#e9e9e6', g.lineWidth = 3, g.beginPath(), g.arc(w / 2, h / 2, h * 0.46, 0, 7), g.stroke();
      (g.fillStyle = '#ececea'), g.beginPath(), g.ellipse(w / 2, h * 0.38, 31, 34, 0, 0, 7), g.fill();
      for (const s of [-1, 1]) (g.fillStyle = '#151617'), g.beginPath(), g.arc(w / 2 + s * 13, h * 0.33, 11, 0, 7), g.fill(), (g.fillStyle = '#ececea'), g.beginPath(), g.arc(w / 2 + s * 13, h * 0.33, 5, 0, 7), g.fill(), g.beginPath(), g.moveTo(w / 2 + s * 10, h * 0.2), g.lineTo(w / 2 + s * 32, h * 0.12), g.lineTo(w / 2 + s * 28, h * 0.3), g.fill();
      says(g, 'IL GUFO CAFFE', w / 2, h * 0.72, 130, 'thin', 21, '#ececea');
    }],
    kepler: plate(330, 216, '#8e1f1f', [['KEPLER', 0.42, 'slab', 66, '#efe6de']]),
    letters: plate(420, 40, '#dad5c9', [['ΣΤΟΑ  ΜΙΧΑΗΛ  Κ.', 0.54, 'plain', 27, '#6f695f']]),
  },
  glows: [['S', 11, 0.6, 3, 1.8, 2, 2.1], ['S', 15, 0.6, 3, 2.2, 2, 1.7], ['S', 25, 0.6, 3, 2.4, 1.9, 1.2]],
};

/** What the fire of 2012 left, behind pipes and torn nets. */
const burnt = (seed) => (g, w, h) => {
  let s = seed; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#54432f'), f.addColorStop(0.5, '#3d2f22'), f.addColorStop(1, '#2a2019'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  for (let k = 0; k < 160; k++) (g.fillStyle = ['rgba(40,30,22,.35)', 'rgba(130,106,76,.3)', 'rgba(110,80,55,.4)'][k % 3]), g.fillRect(w * r(), h * r(), 8 + 34 * r(), 3 + 9 * r());
  const n = Math.round(w / 88);
  for (let y = 0; y < 3; y++) for (let k = 0; k < n; k++) {
    const x = ((k + 0.5) * w) / n, t = h * (0.05 + y * 0.33), H = h * 0.23;
    (g.fillStyle = '#5f503b'), g.fillRect(x - 24, t - 5, 48, H + 8), (g.fillStyle = '#14100c'), g.fillRect(x - 17, t, 34, H), (g.fillStyle = '#5d4a35'), r() < 0.5 && g.fillRect(x - 17, t + H * r(), 34, 5), (g.fillStyle = '#6b5b43'), g.fillRect(x - 32, t + H + 3, 64, 7);
  }
  for (let y = 0; y < 4; y++) (g.fillStyle = '#3c2f22'), g.fillRect(0, h * (0.31 + y * 0.33), w, 5);
};
const RUST = 0x4f3c30, HOARDING = 0x143a2a;
const pipes = [['A', 17.81], ['C', 5.03], ['S', 16.35]];
// the nets, torn into strips
const NETS = [['S', 0, 0.9, 3.2, 13.6], ['S', 0.8, 1.7, 5, 13.6], ['S', 1.6, 2.5, 8.2, 13.6], ['S', 6.2, 6.9, 7.6, 13.5], ['S', 10.1, 11.3, 4.2, 13.6], ['S', 11.2, 12.4, 3.3, 13.6], ['S', 12.3, 13.4, 5.6, 13.6], ['S', 13.4, 14.1, 9.1, 13.6], ['C', 0.2, 1.2, 3.4, 13.5], ['C', 1.1, 1.9, 7.2, 13.5], ['C', 3.9, 4.9, 4.4, 13.5],
  ['A', 0.1, 1.3, 3, 13.6], ['A', 1.2, 2, 8, 13.6], ['A', 5, 5.8, 6, 13.5], ['A', 9.2, 10.5, 4.6, 13.6], ['A', 10.4, 11.8, 3.6, 13.6], ['A', 11.7, 13, 6.5, 13.6], ['A', 16, 16.9, 5.5, 13.6], ['A', 16.8, 17.75, 3, 13.6]];
const ruin = {
  name: 'stadiou-kolokotroni ruin', at: AT, seed: 28297, levels: 3, gf: 4.6, fh: 4.1, back: 0, first: 9, style: 5, paint: 0x7d674c,
  // the map has only a corner of it: the rest is drawn after the photographs, between Σταδίου, Αμερικής and the house next door
  ring: [[22.6, -19.3, 1], [7.6, -9.7, 1], [2.6, -10.3, 1], [-6, -24.2, 0], [6.6, -32.6, 0], [12.5, -24, 2], [17.6, -27.1, 2]],
  frames: { A: { wall: 0 }, C: { wall: 1 }, S: { wall: 2 } },
  storeys: { 0: [[17.81, 'blind']], 1: [[5.03, 'blind']], 2: [[16.35, 'blind']] },
  plain: pipes.map(([f]) => [f, 0, null, -0.8, 4.6, 0, 0x4a3d30]),
  panes: [],
  boxes: pipes.flatMap(([f, l]) => { const n = Math.round(l / 2.3); return [
    ...range(n + 1).map((k) => { const u = Math.min(l - 0.08, (k * l) / n); return [f, u, u + 0.07, 0, 13.6 + 0.5 * (k % 2), 0.6, 0.67, RUST]; }), ...[4.6, 7.5, 10.4, 13.2].map((y) => [f, 0, l, y, y + 0.06, 0.6, 0.66, RUST]), ...[7.4, 10.3].map((y) => [f, 0.1, l - 0.1, y, y + 0.07, 0.12, 0.58, 0x8d7a5c]),
  ]; }).concat([['S', 3, 16.3, 2.9, 3.1, 0.1, 1.5, 0x3b3f3c]]),
  rails: NETS.map(([f, a, z, y0, y1], k) => [f, a, z, y0, y1 - y0, 0.7 + 0.03 * (k % 3), 'canvas', [0x17382a, 0x122e23, 0x1c4232][k % 3]]),
  sweeps: [{ path: [['S', 0], ['S'], ['C', null], ['A', null]], col: HOARDING, profile: [[0.86, -0.7], [0.86, 2.75], [0.78, 2.75]] }],
  boards: [['S', 0, 16.35, 4.6, 13.2, 0.04, 'burnt'], ['A', 0, 17.81, 4.6, 13.2, 0.04, 'burned'], ['C', 0, 5.03, 4.6, 13.2, 0.04, 'corner']],
  pictures: { burnt: [500, 262, burnt(11)], burned: [540, 262, burnt(29)], corner: [154, 262, burnt(5)] },
};

const SAND = 0xd9c6a4, BAND_RED = 0x8c5f55, STEP = 3.73;
const bank = {
  name: 'stadiou-kolokotroni bank', at: AT, seed: 28262, levels: 5, gf: 9, fh: 3.2, back: 0, first: 9, style: 5, paint: SAND,
  ring: [[24.9, -26.8, 2], [20, -34.3, 2], [15, -31, 2], [13, -34.1, 2], [27, -43.2, 2], [25.2, -46, 2], [22.8, -44.4, 2], [16.7, -53.8, 0], [25.5, -59.6, 0], [22.2, -64.6, 2], [35.7, -73.4, 2], [49.1, -53, 2], [54, -56.1, 0], [58.8, -48.7, 1]],
  frames: { A: { wall: 13 } }, storeys: { 13: [[40.36, 'blind']] },
  plain: [['A', 0, null, -0.8, 9, 0, SAND]],
  panes: [...range(4).flatMap((k) => [['A', 2.35, 21, 9.15 + k * 3.2, 12 + k * 3.2, 0.03, PLAIN, 0, 5, k + 1], ['A', 22.7, 37.6, 9.15 + k * 3.2, 12 + k * 3.2, 0.03, PLAIN, 0, 4, k + 1]]), ['A', 2.35, 28.4, 5.35, 7.35, 0.03, PLAIN, 0, 7, 1],
    ...[0, 3, 6].map((k) => ['A', 2.9 + k * STEP, 5.5 + k * STEP, 0, 4.7, 0.04, DOOR]), ['A', 29.6, 33.6, 0, 6.9, 0.04, BIG, OFFICE, 1]],
  boxes: [['A', 0, 40.3, 8.65, 8.98, 0, 0.35, BAND_RED], ['A', 0, 40.3, 7.4, 7.68, 0, 0.2, BAND_RED], ['A', 0, 29, 4.95, 5.2, 0, 0.12, BAND_RED], ...range(8).map((k) => ['A', 1.75 + k * STEP, 2.75 + k * STEP, -0.7, 4.95, 0, 0.35, SAND]), ['A', 33.7, 34.5, -0.7, 7.4, 0, 0.35, SAND], ['A', 39.2, 40.3, -0.7, 7.4, 0, 0.35, SAND], ['A', 0, 40.3, 21.6, 21.9, 0, 0.12, SAND]],
  boards: [...[1, 2, 4, 5].map((k) => ['A', 2.9 + k * STEP, 5.5 + k * STEP, 0, 4.7, 0.05, 'shutter']), ['A', 34.6, 39, 0, 4.3, 0.05, 'shutter'], ['A', 34.6, 39, 4.7, 6.9, 0.05, 'shutter'], ['A', 10.5, 30, 7.72, 8.6, 0.05, 'bank'], ['A', 0.35, 1.35, 0.7, 3.3, 0.05, 'banner']],
  pictures: { shutter: shutter(), bank: plate(680, 31, '#d9c6a4', [['ΤΡΑΠΕΖΑ   ΤΗΣ   ΕΛΛΑΔΟΣ', 0.54, 'plain', 27, '#7b6a58']]), banner: plate(64, 160, '#b5202c', [['Μουσείο', 0.72, 'plain', 15, '#f3e9e4']]) },
};

const BROWN = 0x2a231c;
const coffee = {
  name: 'stadiou-kolokotroni coffee', at: AT, seed: 27050, levels: 9, gf: 5.3, fh: 2.6, back: 0, first: 9, style: 5, paint: 0xebe7de,
  ring: [[12.4, 39.6, 1], [20.7, 52.1, 0], [11.8, 57.9, 2], [8, 52.2, 2], [4.2, 54.7, 2], [8, 60.4, 0], [0.6, 65.2, 0], [-4.3, 57.7, 0], [-7.7, 59.8, 0], [-10.9, 55, 0]],
  frames: { S: { wall: 0 } }, storeys: { 0: [[15, 'blind']] },
  plain: [['S', 0, 7.8, -0.8, 5.3, 0, 0xd9d5cb], ['S', 7.8, 10.4, -0.8, 5.3, 0, 0x57504a], ['S', 10.4, null, -0.8, 5.3, 0, BROWN], ['S', 0.5, 14.5, 23.6, 25.9, 0.03, 0xa94f55]],
  panes: [['S', 0.5, 6.9, 0.1, 3.1, 0.04, BIG, SMALL, 2], ['S', 8, 10.2, 0, 3.6, 0.04, DOOR], ['S', 10.8, 14.6, 0, 2.7, 0.04, BIG, CAFE, 1], ...range(6).map((k) => ['S', 0.4, 14.6, 8 + k * 2.6, 10.4 + k * 2.6, 0.03, BAND, 0, 4, k + 2]), ['S', 0.9, 14.1, 23.7, 25.2, 0.05, BAND, 0, 4, 8]],
  boxes: [['S', -0.05, 15, 4.95, 5.35, 0, 1.6, 0xdedad0], ...range(7).map((k) => ['S', 0.3, 14.7, 7.8 + k * 2.6, 8.45 + k * 2.6, 0, 0.3, 0xe4d9c8]), ['S', 0, 0.35, 5.35, 26.4, 0, 0.4, 0xebe7de], ['S', 14.65, 15, 5.35, 26.4, 0, 0.4, 0xebe7de], ['S', 0, 15, 26.1, 26.45, 0, 1.3, 0xefece4],
    ['S', 0.35, 7, 3.15, 4.35, 0, 0.16, 0x17181a], ['S', 7, 7.75, -0.7, 4.95, 0, 0.18, 0xd9d5cb], ['S', 10.5, 14.8, 2.9, 4.7, 0, 0.3, BROWN], ...[[3.2, 10.7], [6.4, 13.3], [9.6, 10.7], [12.2, 13.3], [1.2, 15.9], [8.3, 15.9], [11.6, 18.5], [4.9, 18.5]].map(([u, y]) => ['S', u, u + 0.8, y - 0.35, y + 0.2, 0.3, 0.62, 0xe3e1da])],
  rails: [['S', 0.1, 14.9, 5.35, 1.7, 1.45, 'bars', 0x8d8f8e], ['S', 0.1, 14.9, 5.35, 1.7, 1.35, 'bars', 0x9b9d9b]],
  cloths: [['S', 10.5, 14.8, 2.9, 1.1, 0.3, 0x241d17]],
  boards: [['S', 0.4, 6.95, 3.2, 4.3, 0.18, 'nova', 0.5], ['S', 10.55, 14.75, 2.95, 4.65, 0.32, 'island', 0.6]],
  pictures: {
    nova: plate(600, 100, '#17181a', [['NOVA', 0.54, 'tech', 76, '#eceef0']]),
    island: [420, 170, (g, w, h) => {
      ground(g, w, h, '#2a231c'); g.strokeStyle = '#e8a82a', g.lineWidth = 7, g.beginPath(), g.arc(-20, h * 0.35, 90, -0.6, 1.3), g.stroke();
      says(g, 'COFFEE', w * 0.4, h * 0.34, 210, 'fat', 50, '#f4f2ec'), says(g, 'ISLAND', w * 0.47, h * 0.68, 210, 'fat', 50, '#f4f2ec');
      for (let k = 0; k < 5; k++) { const a = -Math.PI / 2 + (k * 2 * Math.PI) / 5, x = w * 0.84 + 25 * Math.cos(a), y = h * 0.42 + 25 * Math.sin(a); (g.fillStyle = '#f2c31c'), g.beginPath(), g.ellipse(x, y, 27, 14, a, 0, 7), g.fill(), (g.strokeStyle = '#2a231c'), (g.lineWidth = 3), g.beginPath(), g.moveTo(w * 0.84 + 12 * Math.cos(a), h * 0.42 + 12 * Math.sin(a)), g.lineTo(w * 0.84 + 44 * Math.cos(a), h * 0.42 + 44 * Math.sin(a)), g.stroke(); }
    }],
  },
  glows: [['S', 3.6, 1.4, 3.4, 1.8, 2, 2.3], ['S', 12.6, 1.4, 3, 2.6, 2, 1.2]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_26': { 27086: white, 28297: ruin, 27050: coffee }, '17_25': { 28335: grid, 28262: bank } };
