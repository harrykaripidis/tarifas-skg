// Πειραιώς with Μακεδονίας in Ταύρος. Measured on Mapillary 214167277992049, 956196072204449, 764200108491888 and 547100844246577 (January 2023).
// The photos stand some metres off along Πειραιώς, so widths are fitted to the walls of the map and heights follow from the same scale.
import { BIG, CAFE, OFFICE, SMALL, ground, plate, says } from './draw.js';

const AT = [-3314, 883];
const roller = (col, dark) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += 6) g.fillRect(0, y, w, 2); };

const MARBLE = 0xcbc8c0, PALE = 0xd9d6cf, STEEL = 0x3b4f54;
// Bays of the big windows; the entrance and the glass tower stand between the fourth and the fifth.
const BAYS = [[2.6, 10.6], [12.6, 20.6], [22.4, 29.6], [31.3, 38.3], [47.2, 53.7], [54.7, 60.8]];
const SMALLS = [...Array.from({ length: 13 }, (_, k) => 1.5 + 2.92 * k), ...Array.from({ length: 6 }, (_, k) => 47.3 + 2.46 * k)];
const school = {
  name: 'peiraios-makedonias ekdda', at: AT, seed: 19932, levels: 7, gf: 6.4, fh: 3.45, back: 0, first: 9, paint: MARBLE, slab: [0.02, MARBLE],
  ring: [[48.5, -5.4, 1], [55.1, 4.6, 2], [55.8, 11.9, 1], [22.2, 63.9, 1], [17.3, 59.3, 1], [-2.8, 29.3, 1], [22.85, 11.95, 1]], // the long front is halved: everything on it has to lie within 20 m of a corner of the ring
  frames: { P: { wall: 6, from: [0, 0], to: [61.93, 0] }, M: { wall: 4 }, L: { wall: 0 }, K: { wall: 2 }, J: { wall: 3 } },
  storeys: { 0: [[11.98, 'blind']], 2: [[61.91, 'blind']], 3: [[6.72, 'blind']], 4: [[36.11, 'blind']], 5: [[30.97, 'blind']], 6: [[30.97, 'blind']] },
  plain: [['P', 0, null, -0.8, 6.4, 0, 0xc2bfb7], ['M', 0, null, -0.8, 6.4, 0, 0xc2bfb7], ['L', 0, null, -0.8, 6.4, 0, 0xc2bfb7], ['K', 0, null, -0.8, 6.4, 0, 0xc2bfb7], ['J', 0, null, -0.8, 6.4, 0, 0xc2bfb7]],
  panes: [
    ...BAYS.flatMap(([a, z]) => [['P', a, z, 2.3, 2.95, 0.04, BIG, OFFICE, 5], ['P', a, z, 24.9, 26.1, 0.04, BIG, OFFICE, 6, 6], ['P', (a + z) / 2 - 0.4, (a + z) / 2 + 0.4, 4.4, 5.1, 0.04, BIG, OFFICE]]),
    ...SMALLS.flatMap((u) => [3, 4, 5].map((k) => ['P', u, u + 1.15, 7.3 + 3.45 * (k - 1), 8.6 + 3.45 * (k - 1), 0.04, BIG, OFFICE, 1, k])),
    ...[39.7, 43.1].flatMap((u) => [0, 1, 2, 3].map((k) => ['P', u, u + 2.2, 11.8 + 2.8 * k, 14.5 + 2.8 * k, 0.94, BIG, OFFICE, 2, 2 + k])),
    ...[40, 42.2, 44.4].flatMap((u) => [['P', u, u + 0.8, 8.4, 9.2, 0.04, BIG, OFFICE, 1, 1], ['P', u, u + 0.8, 24.9, 25.6, 0.04, BIG, OFFICE, 1, 6]]),
    ['P', 40, 46.6, 0.2, 3.2, 0.05, BIG, OFFICE, 5],
    ...[3, 13, 23].flatMap((u) => [['M', u, u + 8, 2.3, 2.95, 0.04, BIG, OFFICE, 5]]),
    ...Array.from({ length: 9 }, (_, k) => 2.5 + 3.6 * k).flatMap((u) => [3, 4, 5].map((k) => ['M', u, u + 1.15, 7.3 + 3.45 * (k - 1), 8.6 + 3.45 * (k - 1), 0.04, BIG, OFFICE, 1, k])),
  ],
  boxes: [
    ...[[0, 2.6], [10.6, 12.6], [20.6, 22.4], [29.6, 31.3], [38.3, 39.6], [46.8, 47.2], [53.7, 54.7], [60.8, 61.8]].map(([a, z]) => ['P', a, z, -0.8, 6.1, 0, 0.2, PALE]),
    ['P', 0, 38.9, 6.1, 6.45, 0, 0.35, PALE], ['P', 46.5, 61.8, 6.1, 6.45, 0, 0.35, PALE], ['M', 0, 36.1, 6.1, 6.45, 0, 0.3, PALE],
    ['P', 39.6, 42, 11.7, 23.1, 0, 0.9, STEEL], ['P', 43, 45.4, 11.7, 23.1, 0, 0.9, STEEL], ['P', 42, 43, 11.7, 23.1, 0, 0.3, 0x66757a],
    ['P', 38, 47.4, 3.5, 4.3, 0, 2.6, 0xdedbd3], ['P', 38.2, 38.5, -0.8, 3.5, 2.1, 2.4, 0x8d9294], ['P', 46.9, 47.2, -0.8, 3.5, 2.1, 2.4, 0x8d9294],
    ['P', 39, 47, -0.8, 0.12, 0, 2.6, 0xb9b6ae],
    // the sign of the school stands on two posts of its own on the lawn
    ['P', 13, 13.3, -0.4, 4.2, 5, 5.25, 0xa9adb0], ['P', 15.7, 16, -0.4, 4.2, 5, 5.25, 0xa9adb0], ['P', 13.3, 15.7, 1, 4, 5.05, 5.2, 0xc9cccd],
  ],
  floors: [['P', [[48, 0.3], [61.5, 0.3], [61.5, 4.6], [48, 4.6]], 0.07, true, 0x4d7034], ['P', [[17, 0.3], [36.5, 0.3], [36.5, 4.6], [17, 4.6]], 0.07, true, 0x4d7034]],
  boards: [...BAYS.map(([a, z]) => ['P', a, z, 6.7, 12.8, 0.05, 'ekdda-grid', 0]), ...[3, 13, 23].map((u) => ['M', u, u + 8, 6.7, 12.8, 0.05, 'ekdda-grid', 0]), ['P', 38.05, 47.35, 3.55, 4.25, 2.63, 'ekdda-name', 0], ['P', 13.35, 15.65, 1.05, 3.95, 5.24, 'ekdda-post', 0]],
  pictures: {
    // blinds hang behind these panes in every photo, so they are pale and flat and show no room
    'ekdda-grid': [350, 290, (g, w, h) => { ground(g, w, h, '#34484c'); for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) (g.fillStyle = ['#7f9190', '#74878a', '#8b9a96', '#6b8086'][(i * 3 + j * 5 + ((i * j) % 3)) % 4]), g.fillRect((w * i) / 5 + 4, (h * j) / 4 + 4, w / 5 - 8, h / 4 - 8); (g.fillStyle = '#b9c4c1'); for (const i of [1, 3]) g.fillRect((w * i) / 5 + 7, h * 0.77, w / 5 - 14, h / 4 - 18); }],
    'ekdda-name': plate(700, 53, '#e2dfd7', [['ΕΘΝΙΚΟ ΚΕΝΤΡΟ ΔΗΜΟΣΙΑΣ ΔΙΟΙΚΗΣΗΣ & ΑΥΤΟΔΙΟΙΚΗΣΗΣ', 0.54, 'slab', 25, '#2c2d2e']]),
    'ekdda-post': [184, 232, (g, w, h) => { ground(g, w, h, '#d3d6d6'); says(g, 'εκδδα', w * 0.58, h * 0.13, w * 0.6, 'plain', 32, '#3a4348'); (g.fillStyle = '#3f6a63'), g.beginPath(), g.arc(w * 0.17, h * 0.13, 13, 0, 7), g.fill(); (g.fillStyle = '#8b9193'); for (const y of [0.3, 0.38, 0.52, 0.6, 0.74, 0.82]) g.fillRect(w * 0.1, h * y, w * (0.5 + y / 3), 5); (g.fillStyle = '#a9adb0'); for (const y of [0.24, 0.46, 0.68]) g.fillRect(0, h * y, w, 3); }],
  },
  rails: [['P', 34.8, 38.9, 0.1, 0.9, 2.7, 'bars', 0x9aa0a2]],
  street: [['clear', 'P', 13, 8, 7, 'tree'], ['clear', 'P', 2, 8, 7, 'tree'], ['bush', 'P', 50.6, 3.6, 0.7], ['bush', 'P', 54, 3.6, 1], ['bush', 'P', 57, 3.6, 1], ['bush', 'P', 29, 3.8, 1], ['bush', 'P', 34, 3.8, 1], ['bush', 'P', 20, 3.8, 0.9], ['mulberry', 'P', 31.5, 2.8, 0.5], ['mulberry', 'P', 26, 2.8, 0.5]],
  glows: [['P', 43.3, 2, 3, 5, 2.6, 1.2]],
};

const TAUPE = 0xa48d77, WHITE = 0xe9e6df;
const cafe = {
  name: 'peiraios-makedonias cafe', at: AT, seed: 10134, levels: 2, gf: 5.5, fh: 2.9, back: 0, first: 9, paint: 0xd8d2c6, slab: [0.02, WHITE],
  ring: [[-38.5, -18.7, 0], [-25.8, -27.4, 1], [-13.9, -12.4, 1], [-27.3, -2.2, 0]],
  frames: { N: { wall: 2 }, M: { wall: 1 } },
  storeys: { 1: [[19.15, 'blind']], 2: [[16.84, 'blind']] },
  plain: [['N', 0, null, -0.8, 5.5, 0, TAUPE], ['M', 0, 13.4, -0.8, 5.5, 0, TAUPE], ['M', 13.4, null, -0.8, 5.5, 0, 0xb3a697]],
  panes: [
    ['N', 1.2, 16.2, 0.05, 2.8, 0.05, BIG, CAFE, 7], ['N', 1.3, 16.4, 6, 7.8, 0.04, BIG, OFFICE, 8, 1],
    ['M', 1.2, 4.6, 0.05, 2.6, 0.05, BIG, CAFE, 2], ['M', 8, 12.6, 0.05, 2.7, 0.05, BIG, CAFE, 3], ['M', 0.6, 5.6, 6, 7.8, 0.04, BIG, OFFICE, 3, 1], ['M', 14, 17.8, 6.2, 7.5, 0.04, BIG, OFFICE, 3, 1], ['M', 14.2, 17.4, 0.1, 2.7, 0.05, BIG, SMALL, 2],
  ],
  boxes: [
    ['N', 0, 18.4, 5.3, 5.95, 0, 1.5, WHITE], ['N', 0, 18.4, 7.9, 8.5, 0, 1.5, WHITE], ['M', 0.02, 13.4, 5.31, 5.94, 0, 1.5, WHITE], ['M', 0.02, 13.4, 7.91, 8.49, 0, 1.5, WHITE],
    ['N', 0, 0.7, -0.8, 7.9, 0, 1.5, WHITE], ...[4.5, 8.6, 12.6].map((u) => ['N', u, u + 0.45, 5.95, 7.9, 1, 1.45, WHITE]), ['N', 16.4, 16.85, 5.95, 7.9, 1, 1.45, WHITE],
    ['N', 16.3, 16.86, -0.8, 3, 0, 0.12, 0xe3e1dc], ['M', 18.2, 19.15, -0.8, 8.3, 0, 0.2, 0x9c4a35],
  ],
  rails: [['N', 0.7, 18.3, 5.95, 0.75, 1.42, 'bars', 0xd6d5d0], ['M', 0, 13.3, 5.95, 0.75, 1.42, 'bars', 0xd6d5d0]],
  cloths: [['N', 0.8, 8.2, 3.6, 3, 0.8, 0xc9bda8], ['N', 8.5, 16.6, 3.6, 3, 0.8, 0xcfc4b0]],
  boards: [['N', 3.6, 6.8, 4.05, 5.15, 0.06, 'greg', 0], ['N', 11.2, 14.4, 4.05, 5.15, 0.06, 'greg', 0], ['M', 5, 8.2, 3.6, 4.7, 0.06, 'greg', 0]],
  // the letters of the real sign are a slanted hand in small letters, which no face of the game has: a leaning one comes nearest
  pictures: { greg: [352, 121, (g, w, h) => { ground(g, w, h, '#a48d77'); g.save(), g.transform(1, -0.07, -0.2, 1, w * 0.07, h * 0.1); for (const [d, col] of [[3, '#5d5a2c'], [0, '#c4e63c']]) says(g, 'Γρηγόρης', w / 2 + d, h * 0.5 + d, w * 0.8, 'comic', 70, col); g.restore(); }] },
  street: [['orange', 'N', -5, 4.5, 1], ['scooter', 'N', 10, 5.2, 0], ['scooter', 'N', 11.4, 5.2, 0], ['scooter', 'N', 13, 5.2, 0]],
  glows: [['N', 5, 1.4, 3, 3.4, 2, 1.4], ['N', 12, 1.4, 3, 3.4, 2, 1.4]],
};

const PINK = 0xdcc3b7, CHALK = 0xeeece6;
// The same roller shutters below and in the mezzanine, first on Πειραιώς, then along Μακεδονίας.
const FRONT = [[3.7, 5.7], [6.2, 8.4], [11.6, 14]], SIDE = [[2, 4.6], [6.6, 9.2], [11.2, 13.8], [15.8, 18.4], [20.4, 23], [25, 27.6], [30.4, 33]];
const shutters = (f, list) => list.flatMap(([a, z]) => [[f, a, z, 0, 2.75, 0.06, 'roll'], [f, a, z, 3.75, 4.95, 0.06, 'roll']]);
const bank = {
  name: 'peiraios-makedonias bank', at: AT, seed: 26247, levels: 5, gf: 5.4, fh: 3.05, back: 1, first: 9, paint: CHALK, slab: [0.02, CHALK],
  ring: [[-24.9, -50.7, 1], [-12.3, -58.3, 2], [6.2, -28.3, 1], [-6.4, -20.6, 1]],
  frames: { F: { wall: 2 }, S: { wall: 3 }, B: { wall: 0 } },
  storeys: { 0: [[14.72, 'blind']], 2: [[14.77, 'blind']], 3: [[35.33, 'blind', { tint: PINK }]] },
  plain: [['F', 0, null, -0.8, 5.4, 0, PINK], ['S', 0, null, -0.8, 5.4, 0, PINK], ['B', 0, null, -0.8, 5.4, 0, CHALK]],
  panes: [
    ['F', 7.6, 14.2, 9.2, 10.4, 0.04, BIG, OFFICE, 4, 2],
    ...[1, 2].flatMap((k) => [['S', 0.5, 17.4, 6 + 3.1 * k, 7.35 + 3.1 * k, 0.04, BIG, OFFICE, 12, k + 1], ['S', 17.8, 34.7, 6 + 3.1 * k, 7.35 + 3.1 * k, 0.04, BIG, OFFICE, 12, k + 1]]),
  ],
  boxes: [
    ['F', -1.2, 14.76, 5.1, 5.4, 0, 1.2, CHALK], ['S', 0, 35.28, 5.11, 5.39, 0, 1.2, CHALK],
    ['F', 0, 14.76, 2.85, 3.55, 0, 0.2, 0xe4e6e4], ['S', 0, 35.3, 2.85, 3.55, 0, 0.2, 0xe4e6e4],
    ['F', 0.6, 14.1, 11.6, 14.1, 0, 0.12, 0xdedad0], ['F', 0, 14.76, 8, 8.2, 0, 0.1, CHALK], ['F', 0, 14.76, 10.9, 11.1, 0, 0.1, CHALK],
    ['S', 0, 35.3, 7.6, 8.7, 0, 0.05, 0xe7d5ca],
  ],
  rails: [['F', 0, 14.76, 14.55, 0.9, -0.1, 'bars', 0xe6e6e2], ['S', 0, 35.3, 14.55, 0.9, -0.1, 'bars', 0xe6e6e2]],
  boards: [
    ['F', 0.6, 6.6, 6, 7.4, 0.05, 'blinds', 0], ['F', 7.6, 14.2, 6, 7.4, 0.05, 'blinds', 0], ...[0.5, 7.4, 14.3, 21.2, 28.1].map((u) => ['S', u, u + 6.6, 6, 7.35, 0.07, 'blinds', 0]),
    // the plot beside the bank is empty and closed with sheet metal in the line of the house
    ['F', 14.8, 30, 0, 2.3, -0.6, 'fence', 0],
    ...shutters('F', FRONT), ...shutters('S', SIDE), ['F', 0.5, 2, 0, 2.7, 0.08, 'atm', 0.4],
    ['F', 2.6, 11.2, 2.9, 3.5, 0.23, 'nbg', 0.1], ['S', 25, 33.6, 2.9, 3.5, 0.23, 'nbg', 0.1], ['S', 9, 17.6, 2.9, 3.5, 0.23, 'nbg', 0.1],
    ['F', 0.6, 6.6, 9.2, 10.4, 0.06, 'let', 0], ['F', 3.4, 11.4, 11.9, 13.8, 0.15, 'bicko', 0],
  ],
  pictures: {
    blinds: [300, 64, (g, w, h) => { ground(g, w, h, '#8f8a80'); for (let k = 0; k < 4; k++) (g.fillStyle = ['#d8d3c8', '#cfc9bd', '#dcd8cf', '#c9b9a2'][k]), g.fillRect((w * k) / 4 + 3, 3, w / 4 - 6, h - 6); (g.fillStyle = '#6f5a48'), g.fillRect(w * 0.76, h * 0.62, w * 0.22, h * 0.3); }],
    fence: [684, 104, (g, w, h) => { ground(g, w, h, '#c9cbc9'); (g.fillStyle = '#b3b6b5'); for (let x = 0; x < w; x += 9) g.fillRect(x, 0, 3, h); (g.lineCap = 'round'); const scrawl = (x, a, col, t) => { (g.strokeStyle = col), (g.lineWidth = t), g.beginPath(), g.moveTo(x, h * 0.7); for (let k = 1; k < 9; k++) g.lineTo(x + (a * k) / 9, h * (0.3 + 0.5 * (((k * 7) % 5) / 5))); g.stroke(); }; scrawl(40, 90, '#d98a4a', 4), scrawl(240, 110, '#2b2d30', 9), scrawl(262, 80, '#4a5a78', 5), scrawl(400, 200, '#2b2d30', 5); }],
    roll: [110, 130, roller('#a3a5a6', '#7d8083')],
    atm: [150, 270, (g, w, h) => { ground(g, w, h, '#14809a'); (g.fillStyle = '#d9e4e6'), g.fillRect(w * 0.2, h * 0.12, w * 0.6, h * 0.1); (g.fillStyle = '#1d2a30'), g.fillRect(w * 0.24, h * 0.34, w * 0.52, h * 0.2); (g.fillStyle = '#aeb9bc'), g.fillRect(w * 0.24, h * 0.58, w * 0.52, h * 0.1); }],
    nbg: [700, 49, (g, w, h) => { ground(g, w, h, '#e4e6e4'); says(g, 'ΕΘΝΙΚΗ ΤΡΑΠΕΖΑ', w * 0.23, h * 0.54, w * 0.42, 'plain', 32, '#3f6f7c'); says(g, 'NATIONAL BANK', w * 0.77, h * 0.54, w * 0.42, 'plain', 32, '#3f6f7c'); (g.fillStyle = '#14809a'), g.fillRect(w * 0.47, 1, w * 0.06, h - 2); (g.strokeStyle = '#e8f1f2'), (g.lineWidth = 3), g.beginPath(), g.arc(w * 0.5, h * 0.5, 13, 0, 7), g.stroke(); }],
    let: [360, 72, (g, w, h) => { ground(g, w, h, '#59605f'); (g.fillStyle = '#e4e0d8'), g.fillRect(w * 0.12, 4, w * 0.76, h - 8); says(g, 'ΕΝΟΙΚΙΑΖΕΤΑΙ', w * 0.5, h * 0.4, w * 0.7, 'plain', 36, '#b8382f'); (g.fillStyle = '#8f8a84'); for (let k = 0; k < 9; k++) g.fillRect(w * (0.17 + 0.075 * k), h * 0.72, w * 0.05, 7); }],
    bicko: [320, 76, (g, w, h) => { ground(g, w, h, '#dedad0'); says(g, 'BICKO', w / 2, h * 0.54, w * 0.9, 'plain', 68, '#cfc9bc', 800); }],
  },
  street: [['mulberry', 'F', 0.4, 4.4, 0.6], ['bush', 'F', 1.6, 4.4, 1], ['bush', 'F', 10, 4.2, 1], ['mulberry', 'F', 16.8, 4.4, 0.6], ...[4, 7, 11.5, 14].map((u) => ['bollard', 'F', u, 5.6])],
  glows: [['F', 1.3, 1, 1.6, 1.4, 1.8, 0.8]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '4_30': { 19932: school, 10134: cafe, 26247: bank } };
