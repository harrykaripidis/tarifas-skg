// The south side of Τσιμισκή between Βογατσικού and Κούσκουρα, measured on panoramas of Sunday 9 August 2026 (mapillary 2123558648574502, 1766624951141353, 1949382569351025), what trees and shutters hide on photos of Thursday 7 June 2018 (497180615063238, 376253693721281, 280485843727384, 173792071208175).
import { BIG, CLOTHES, DOOR, OFFICE, SMALL, ground, plate, says } from './draw.js';

const AT = [370, 130], up = (n, f) => Array.from({ length: n }, (_, k) => f(k)).flat(), IRON = 0x3c3d3e;

// ---- the end of the cream house, with elegance below
const BUTTER = 0xe9dfc6, y1 = (k) => 6 + 3.2 * k;
const elegance = {
  name: 'tsimiski-vogatsikou-kouskoura-s elegance', at: AT, seed: 16051, levels: 5, gf: 6, fh: 3.2, back: 0, first: 9, paint: BUTTER, worn: 0.2,
  ring: [[11.1, 28, 2], [7, 25.5, 0], [16.47, 16.17, 1], [20.2, 19.5, 0]], frames: { T: { wall: 2 } }, storeys: { 2: [[5, 'blind']] },
  plain: [['T', 0, null, -0.8, 6, 0, 0xb9ab92]],
  panes: [['T', 0.4, 3.9, 0.15, 3, 0.05, BIG, CLOTHES, 2], ['T', 0.4, 3.9, 3.8, 5.2, 0.05, BIG, OFFICE, 2], ...up(4, (k) => [['T', 2.2, 3.3, y1(k) + 0.1, y1(k) + 2.4, 0.05, BIG, OFFICE, 2, k + 1]])],
  boxes: [['T', 4.1, 5, -0.4, 5.6, 0, 0.3, 0xcdbfa4], ['T', 0, 0.3, -0.4, 5.6, 0, 0.3, 0xcdbfa4], ['T', 0, 5, 5.5, 5.9, 0, 0.9, 0x6f6457], ...up(4, (k) => [['T', 1.5, 4, y1(k) - 0.15, y1(k) + 0.05, 0, 1, 0xeee5ce]]), ['T', 0, 5, 18.7, 19, 0, 0.7, 0x4d433b], ['T', 0, 5, 19, 19.7, -0.25, 0, BUTTER]],
  rails: up(4, (k) => [['T', 1.52, 3.98, y1(k) + 0.05, 0.9, 0.97, 'bars', IRON]]),
  boards: [['T', 0.5, 3.9, 3, 3.8, 0.09, 'name', 0.4]],
  pictures: { name: plate(320, 76, '#4e534c', [['elegance', 0.5, 'didot', 50, '#e6dfc9']]) },
  glows: [['T', 2.1, 1.4, 3, 2.4, 2, 1.8]],
};

// ---- the pale blue house with two tall pillars, over Diesel
const SKY = 0xd3dbe6, SNOW = 0xe9ecf0, y2 = (k) => 5.8 + 3.35 * k;
const diesel = {
  name: 'tsimiski-vogatsikou-kouskoura-s diesel', at: AT, seed: 16052, levels: 7, gf: 5.8, fh: 3.35, back: 1, first: 9, paint: SKY,
  ring: [[7, 25.5, 2], [2.9, 24.5, 2], [-0.8, 24.6, 2], [-1.5, 23.8, 2], [-2.2, 21.5, 2], [-2.1, 19.7, 2], [-0.5, 18.2, 2], [-1.3, 17.2, 0], [7.2, 8, 1], [16.47, 16.17, 0]], frames: { T: { wall: 8 } }, storeys: { 8: [[12.36, 'blind']] },
  plain: [['T', 0, 5.4, -0.8, 5.8, 0, 0x18181a], ['T', 5.4, null, -0.8, 5.8, 0, 0xcfcabd]],
  panes: [
    ['T', 1.2, 4.7, 0.1, 3.1, 0.05, BIG, CLOTHES, 2], ['T', 6.1, 7.6, 0.1, 3.3, 0.05, DOOR], ['T', 8.6, 11.8, 0.2, 3.3, 0.05, BIG, CLOTHES, 2],
    ...up(5, (k) => [['T', 1.1, 2.3, y2(k) + 0.1, y2(k) + 2.4, 0.05, BIG, OFFICE, 2, k + 1], ['T', 5.5, 6.8, y2(k) + 0.1, y2(k) + 2.5, 0.05, BIG, OFFICE, 2, k + 1], ['T', 9.8, 11, y2(k) + 0.1, y2(k) + 2.4, 0.05, BIG, OFFICE, 2, k + 1]]),
  ],
  boxes: [
    ['T', 5.4, 6, -0.4, 4, 0, 0.2, 0xb7a88c], ['T', 7.7, 8.4, -0.4, 4, 0, 0.2, 0xd8d3c6], ['T', 11.9, 12.36, -0.4, 4.3, 0, 0.2, 0xd8d3c6], ['T', -0.2, 12.36, 4.4, 4.7, 0, 1.6, 0xefeeea],
    ...[4, 7.1].map((u) => ['T', u, u + 1.1, 5.8, 22, 0, 0.5, SNOW]), ...up(4, (k) => [0.4, 8.9].map((u) => ['T', u, u + 2.6, y2(k) - 0.18, y2(k), 0, 0.95, SNOW])), ...[[0, 4], [8.2, 12.36]].map(([a, z]) => ['T', a, z, y2(4) - 0.2, y2(4), 0, 1, SNOW]), ['T', 0, 12.36, 22.3, 23.2, 0, 0.5, SNOW],
  ],
  rails: [...up(4, (k) => [...[0.4, 8.9].map((u) => ['T', u, u + 2.6, y2(k), 0.9, 0.92, 'ornate', IRON]), ['T', 5.12, 7.08, y2(k), 0.9, 0.4, 'ornate', IRON]]), ...[[0, 4], [8.2, 12.36]].map(([a, z]) => ['T', a, z, y2(4), 0.9, 0.97, 'ornate', IRON])],
  boards: [['T', 1.9, 3.1, 3.45, 3.85, 0.07, 'name', 0.9]],
  pictures: { name: [130, 44, (g, w, h) => { ground(g, w, h, '#18181a'), (g.fillStyle = '#e9e9e7'), g.fillRect(6, 4, w - 12, h - 8), says(g, 'DIESEL', w / 2, h * 0.54, w * 0.82, 'tight', 28, '#18181a'); }] },
  glows: [['T', 3, 1.4, 3, 2.6, 2, 1.6], ['T', 10.2, 1.4, 3, 2.4, 2, 1.7]],
};

// ---- the tall flats over Mobidec and The Body Shop
const bodyshop = {
  name: 'tsimiski-vogatsikou-kouskoura-s bodyshop', at: AT, seed: 16053, levels: 9, gf: 5.3, fh: 2.87, back: 1, first: 1, paint: 0xb3a99b, worn: 0.4, flats: { rail: 'bars', iron: 0xa8a59c, cloth: false },
  ring: [[-1.3, 17.2, 2], [-3.4, 19.9, 2], [-3.8, 22.5, 2], [-7.5, 23.7, 2], [-9.2, 22.3, 2], [-12.6, 24.2, 2], [-15.4, 23.6, 2], [-16, 19.9, 2], [-17.6, 17.8, 2], [-16.1, 14.8, 0], [-2.5, -0.5, 1], [7.2, 8, 0]], frames: { T: { wall: 10 } }, storeys: { 10: [[1.1, 'blind', { tint: 0xcfc7b8 }], [12.89, 'flats']] },
  plain: [['T', 0, 4.4, -0.8, 5.3, 0, 0xcfc6b4], ['T', 4.4, 8.8, -0.8, 5.3, 0, 0xb9b5a8], ['T', 8.8, null, -0.8, 5.3, 0, 0x1a211e]],
  panes: [['T', 0.2, 3, 0.1, 2.8, 0.05, BIG, CLOTHES, 2], ['T', 5.7, 7.8, 0.1, 2.9, 0.05, BIG, SMALL, 2], ['T', 9.2, 12.4, 0.2, 2.75, 0.05, BIG, SMALL, 3], ['T', 9.3, 12.4, 3.75, 4.7, 0.05, BIG, OFFICE, 2]],
  boxes: [['T', 3.1, 4.4, -0.4, 5, 0, 0.15, 0xd9d2c3], ['T', 4.4, 8.75, 3, 3.4, 0, 0.75, 0xe3e2dc], ['T', 8.8, 12.89, 2.85, 3.5, 0, 0.18, 0x1a211e], ['T', 8.75, 9.1, -0.4, 5, 0, 0.18, 0x1a211e], ['T', 12.5, 12.89, -0.4, 5, 0, 0.18, 0x1a211e]],
  boards: [['T', 0.1, 3, 2.9, 4.6, 0.07, 'gold', 0.2], ['T', 4.6, 8.6, 3.5, 4.9, 0.08, 'mobidec', 0.3], ['T', 5.6, 7.6, 3.03, 3.37, 0.78, 'small', 0.3], ['T', 9.9, 12.3, 2.95, 3.4, 0.21, 'body', 0.9]],
  pictures: {
    // rays of beige over the shutter and gold letters that cannot be read
    gold: [240, 140, (g, w, h) => { ground(g, w, h, '#cfc6b4'), (g.strokeStyle = '#a89c85'), (g.lineWidth = 9); for (const x of [-70, -25, 20, 220, 265, 310]) g.beginPath(), g.moveTo(x, 0), g.lineTo(x < 120 ? x + 80 : x - 80, h * 0.7), g.stroke(); (g.fillStyle = '#b9974f'), g.beginPath(), g.moveTo(98, 34), g.lineTo(142, 34), g.lineTo(120, 62), g.fill(); for (let k = 0; k < 9; k++) g.fillRect(58 + k * 14, 104, 9, 15); }],
    mobidec: [330, 115, (g, w, h) => { ground(g, w, h, '#a9b0a0'), says(g, 'M', w * 0.14, h * 0.5, 70, 'comic', 66, '#5d8a4c'), says(g, 'BiDEC', w * 0.64, h * 0.5, 190, 'comic', 66, '#5d8a4c'), (g.fillStyle = '#5d8a4c'), g.beginPath(), g.ellipse(w * 0.29, h * 0.52, 13, 21, 0.5, 0, 7), g.fill(); }],
    small: plate(170, 30, '#e3e2dc', [['MOBiDEC', 0.54, 'comic', 21, '#5c6b55']]), body: plate(250, 46, '#1a211e', [['THE BODY SHOP.', 0.54, 'plain', 29, '#eef0ee']]),
  },
  glows: [['T', 1.6, 1.4, 3, 2, 2, 1.7], ['T', 10.8, 1.4, 3, 2.4, 2, 1.7]],
};

// ---- the cream house with the bay in the middle, over a shop between brown pillars
const CREAM = 0xefe4c4, y4 = (k) => 5.1 + 3.68 * k, WOOD = 0x7b5434, LEAF = 0x4e5a50;
const bay = {
  name: 'tsimiski-vogatsikou-kouskoura-s bay', at: AT, seed: 16054, levels: 6, gf: 5.1, fh: 3.68, back: 0, first: 9, paint: CREAM, worn: 0.25,
  ring: [[-16.1, 14.8, 2], [-23.6, 7.8, 0], [-10.5, -7.5, 1], [-2.5, -0.5, 0]], frames: { T: { wall: 2 } }, storeys: { 2: [[10.63, 'blind']] },
  plain: [['T', 0, 1.35, -0.8, 5.1, 0, 0xded7c8], ['T', 1.35, null, -0.8, 5.1, 0, 0x26231f]],
  panes: [
    ['T', 0.2, 1.15, 0.05, 2.4, 0.05, DOOR], ['T', 2, 3.1, 0.2, 3.1, 0.05, BIG, SMALL, 1], ['T', 3.4, 6.3, 0.05, 3.1, 0.05, BIG, SMALL, 3], ['T', 6.8, 9.3, 0.2, 3.1, 0.05, BIG, SMALL, 2],
    ...up(5, (k) => [...[1.35, 8.1].map((u) => ['T', u, u + 1.15, y4(k) + 0.1, y4(k) + 2.5, 0.05, BIG, OFFICE, 2, k + 1]), ['T', 4.55, 6.05, y4(k) + 0.5, y4(k) + 2.6, k < 4 ? 0.88 : 0.05, BIG, OFFICE, 3, k + 1]]),
  ],
  boxes: [
    ...[[1.35, 1.95], [3.12, 3.38], [6.35, 6.75], [9.4, 10.63]].map(([a, z]) => ['T', a, z, -0.4, 3.7, 0, 0.25, WOOD]), ['T', 0, 10.63, 3.8, 4.15, 0, 1.6, 0xe9e5da], ['T', 3.7, 6.9, 4.9, y4(4), 0, 0.6, CREAM], ['T', 4.2, 6.4, 4.9, y4(4), 0.6, 0.84, CREAM],
    ...up(4, (k) => [0.6, 7.6].map((u) => ['T', u, u + 2.2, y4(k) - 0.18, y4(k), 0, 0.95, 0xe6dcc0])), ['T', 0, 10.63, y4(4) - 0.3, y4(4) + 0.1, 0, 1.1, 0xf0e9d4], ['T', 0, 10.63, 22.9, 23.5, 0, 0.55, 0xf0e9d4],
    ...[1.02, 2.52, 7.77, 9.27].map((u) => ['T', u, u + 0.32, y4(1), y4(3) + 2.5, 0, 0.06, LEAF]),
  ],
  rails: [...up(4, (k) => [0.6, 7.6].map((u) => ['T', u, u + 2.2, y4(k), 0.9, 0.92, 'ornate', IRON])), ['T', 3.7, 6.9, y4(4) + 0.1, 0.8, 1, 'ornate', IRON]],
  boards: [['T', 2.15, 2.9, 0.7, 2.3, 0.08, 'dots', 0.3], ['T', 7.4, 8.6, 1.3, 2.1, 0.08, 'paper']],
  pictures: { dots: [70, 150, (g, w, h) => { ground(g, w, h, '#3a2320'), (g.fillStyle = '#eceae6'); for (const y of [42, 106]) g.beginPath(), g.arc(35, y, 24, 0, 7), g.fill(); (g.fillStyle = '#a5322e'); for (const y of [35, 99]) g.fillRect(20, y, 30, 5), g.fillRect(23, y + 9, 24, 5); }], paper: [90, 60, (g, w, h) => { ground(g, w, h, '#d6d4cd'), (g.fillStyle = '#8d8b85'); for (let k = 0; k < 4; k++) g.fillRect(14, 12 + k * 11, 60 - 9 * (k % 2), 3); }] },
  glows: [['T', 4.9, 1.4, 3, 2.6, 2, 1.7], ['T', 8, 1.4, 3, 2.2, 2, 1.7]],
};

// ---- the flats over Zara Home
const SAND = 0xd9cba9;
const zara = {
  name: 'tsimiski-vogatsikou-kouskoura-s zara', at: AT, seed: 16055, levels: 8, gf: 4.3, fh: 2.9, back: 1, first: 1, paint: 0xd8d0bc, worn: 0.3, flats: { rail: 'bars', iron: 0xe6e3da, cloth: false },
  ring: [[-26.3, 10.9, 2], [-36.6, 2.1, 0], [-20.5, -16.3, 1], [-10.5, -7.5, 0]], frames: { T: { wall: 2 } }, storeys: { 2: [[1.1, 'blind', { tint: 0xece3c8 }], [13.32, 'flats']] },
  plain: [['T', 0, 7, -0.8, 4.3, 0, 0x3a2a1c], ['T', 7, null, -0.8, 4.3, 0, SAND]],
  panes: [['T', 0.3, 3, 0.15, 3, 0.05, BIG, SMALL, 2], ['T', 5.2, 6.5, 0.05, 2.7, 0.05, DOOR], ['T', 7.8, 9.8, 0.1, 2.8, 0.05, BIG, SMALL, 1], ['T', 10.5, 12.6, 0.1, 2.8, 0.05, BIG, SMALL, 2]],
  boxes: [['T', 3.1, 5.1, -0.4, 3.6, 0, 0.12, WOOD], ['T', 6.55, 7.1, -0.4, 3.6, 0, 0.12, WOOD], ['T', 7.1, 7.7, -0.4, 3.8, 0, 0.2, SAND], ['T', 9.9, 10.4, -0.4, 2.9, 0, 0.2, SAND], ['T', 12.7, 13.32, -0.4, 3.8, 0, 0.2, SAND], ['T', 0, 13.32, 3.85, 4.15, 0, 1.3, 0xb5ab95]],
  boards: [['T', 7.9, 12.5, 3, 3.7, 0.08, 'name', 0.3], ['T', 1.9, 2.8, 0.4, 2.9, 0.08, 'half', 0.3]],
  pictures: { name: plate(400, 60, '#d9cba9', [['Z A R A   H O M E', 0.54, 'didot', 36, '#8d7c57']]), half: plate(80, 215, '#dcd9d0', [['1+1', 0.34, 'fat', 38, '#8e2f33'], ['ΔΩΡΟ', 0.52, 'fat', 24, '#8e2f33']]) },
  glows: [['T', 1.7, 1.4, 3, 2, 2, 1.6], ['T', 8.8, 1.4, 3, 1.8, 2, 1.7], ['T', 11.6, 1.4, 3, 1.8, 2, 1.7]],
};

// ---- the white house with rounded balconies
const CHALK = 0xebe7dd, y6 = (k) => 5.7 + 2.9 * k;
const round = {
  name: 'tsimiski-vogatsikou-kouskoura-s round', at: AT, seed: 33, levels: 7, gf: 5.7, fh: 2.9, back: 1, first: 9, paint: CHALK, worn: 0.25,
  ring: [[-20.5, -16.3, 0], [-40.6, 6.5, 0], [-49.8, -1.6, 0], [-29.9, -24.6, 1]], frames: { T: { wall: 3 } }, storeys: { 3: [[12.54, 'blind']] },
  plain: [['T', 0, null, -0.8, 5.7, 0, 0xd8cfb8]],
  // what is behind the trees now is not to be seen: the three wide windows are those of 2018, when they stood empty
  panes: [...[[0.8, 3.6], [4.6, 7.4], [8.6, 11.6]].flatMap(([a, z]) => [['T', a, z, 0.4, 3.7, 0.05, BIG, SMALL, 2]]), ...up(5, (k) => [['T', 1.2, 3.6, y6(k) + 0.1, y6(k) + 2.3, 0.05, BIG, OFFICE, 3, k + 1], ['T', 4.9, 9, y6(k) + 0.85, y6(k) + 2.3, 0.45, BIG, OFFICE, 3, k + 1], ['T', 10, 11.6, y6(k) + 0.1, y6(k) + 2.3, 0.05, BIG, OFFICE, 2, k + 1]])],
  boxes: [
    ...[[3.7, 4.5], [7.5, 8.5], [11.7, 12.54]].map(([a, z]) => ['T', a, z, -0.4, 4.2, 0, 0.25, 0xd8cfb8]), ['T', 0, 12.54, 4.2, 4.6, 0, 1.2, 0xe2dbc8], ['T', 4.6, 9.3, 4.6, 20.2, 0, 0.42, CHALK],
    ...up(5, (k) => [['T', 1.3, 4.6, y6(k) - 0.2, y6(k) + 0.8, 0, 1.1, CHALK], ['T', 9.3, 11.2, y6(k) - 0.2, y6(k) + 0.8, 0, 1.1, CHALK]]), ['T', 0, 12.54, 20, 20.4, 0, 1.2, CHALK],
  ],
  rounds: up(5, (k) => [['T', 1.3, 0, 1.1, y6(k) - 0.2, y6(k) + 0.8, CHALK, -90, 0, undefined, 3], ['T', 11.2, 0, 1.1, y6(k) - 0.2, y6(k) + 0.8, CHALK, 0, 90, undefined, 3]]),
  boards: [], pictures: {},
  glows: [['T', 2.2, 1.4, 3, 2.2, 2, 1.5], ['T', 6, 1.4, 3, 2.2, 2, 1.5], ['T', 10.1, 1.4, 3, 2.2, 2, 1.5]],
};
export const PORTRAITS = { '22_27': { 16051: elegance, 16052: diesel, 16053: bodyshop, 16054: bay, 16055: zara, 33: round } };
