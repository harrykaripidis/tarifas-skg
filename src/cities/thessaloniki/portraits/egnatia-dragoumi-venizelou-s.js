// Εγνατία, south side from Ίωνος Δραγούμη to Βενιζέλου, measured on panoramas of 11 August 2026 (mapillary 857486143963014, 1438569451009765, 1752024622590066, 1031752479466727, 1053404180639990) and of 23 May 2026 (867315523053375).
import { BIG, CLOTHES, OFFICE, SMALL, ground, plate, says } from './draw.js';

const AT = [57, -522], up = (n, f) => Array.from({ length: n }, (_, k) => f(k)).flat();
/** The door of a house in few pieces: `entrance` of draw.js alone would take half of what a house may cost here. */
const gate = (f, a, z, h, wood, jamb, room = OFFICE) => ({
  boxes: [[f, a, a + 0.18, -0.4, h, 0, 0.28, jamb], [f, z - 0.18, z, -0.4, h, 0, 0.28, jamb], [f, a, z, h, h + 0.2, 0, 0.32, jamb], [f, a + 0.18, z - 0.18, -0.4, 0.5, 0.03, 0.12, wood], [f, (a + z) / 2 - 0.09, (a + z) / 2 + 0.09, 0.5, h, 0.03, 0.13, wood], [f, a + 0.18, z - 0.18, h * 0.76, h * 0.76 + 0.12, 0.03, 0.13, wood]],
  panes: [[f, a + 0.18, z - 0.18, 0.4, h, 0.04, BIG, room, 2]],
});

// ---- the corner of Βενιζέλου: the tailor behind the first floor's glass, balconies that go round the corner
const WALL = 0xd6cab0, G = 7.9, F = 3.05, Y = (k) => G + F * k, LN = 18.73, LE = 15.17, SLAB = 0xc9c3b4;
const suit = [96, 150, (g, w, h) => { ground(g, w, h, '#e6e9ef'), (g.fillStyle = '#2b3038'), g.beginPath(), g.moveTo(30, 40), g.lineTo(66, 40), g.lineTo(78, 100), g.lineTo(68, 104), g.lineTo(66, h), g.lineTo(32, h), g.lineTo(28, 104), g.lineTo(18, 98), g.fill(), (g.fillStyle = '#f2f2f0'), g.beginPath(), g.moveTo(41, 40), g.lineTo(55, 40), g.lineTo(48, 66), g.fill(), (g.fillStyle = '#23262c'), g.fillRect(46, 42, 4, 24); }];
const tailor = {
  name: 'egnatia-dragoumi-venizelou-s tailor', at: AT, seed: 29374, levels: 6, gf: G, fh: F, back: 0, first: 9, paint: WALL, worn: 0.45,
  ring: [[-1.3, -1.3, 1], [14.4, 8.9, 1], [6.2, 21.7, 0], [-6.6, 13.7, 2], [-3.5, 8.9, 2], [-6.4, 7.1, 0], [-4.9, 4.2, 0]], frames: { N: { wall: 0 }, E: { wall: 1 } }, storeys: { 0: [[LN, 'blind']], 1: [[LE, 'blind']] },
  plain: [['N', 0, null, -0.8, 4, 0, 0x4a4138], ['N', 0, null, 4, G, 0, 0xcfc09a], ['E', 0, null, -0.8, 4, 0, 0x5a5248], ['E', 0, null, 4, G, 0, 0xcfc09a]],
  panes: [
    ['N', 0.8, 4.4, 0.2, 2.4, 0.05, BIG, SMALL, 2], ['N', 5.2, 6.9, 0.2, 2.6, 0.05, BIG, SMALL, 1], ['N', 7.2, 8.1, 0, 2.2, 0.05, BIG, OFFICE, 1], ['N', 8.4, 10, 0.2, 2.6, 0.05, BIG, SMALL, 1], ['N', 10.8, 18.1, 0, 2.8, 0.05, BIG, SMALL, 4],
    ['N', 1.2, 4.9, 4.3, 6.7, 0.05, BIG, CLOTHES, 1, 1], ['N', 10.6, 13.2, 4.3, 6.7, 0.05, BIG, CLOTHES, 1, 1], ['N', 13.8, 17.5, 4.3, 6.7, 0.05, BIG, CLOTHES, 2, 1], ['E', 7.4, 10, 4.3, 6.7, 0.05, BIG, CLOTHES, 1, 1], ['E', 10.6, 13.6, 4.3, 6.7, 0.05, BIG, CLOTHES, 1, 1],
    ['E', 7.2, 10, 0.1, 2.5, 0.05, BIG, SMALL, 2], ['E', 10.8, 14.4, 0.2, 2.4, 0.05, BIG, SMALL, 2], ['E', 3.2, 6.6, 0.1, 2.5, 0.05, BIG, CLOTHES, 2],
    ...[2.8, 6.9, 9.4, 11.9, 15.6].map((u) => ['N', u, u + 1.5, 8.6, 10.5, 0.33, BIG, OFFICE, 2, 2]), ...[5.4, 9.6].map((u) => ['E', u, u + 1.5, 8.6, 10.5, 0.33, BIG, OFFICE, 2, 2]),
    ...up(4, (k) => [...[3.3, 7.4, 9.7, 14.3, 16].filter((_, n) => (n + k) % 2).map((u) => ['N', u, u + 1.2, Y(k + 1) + 0.25, Y(k + 1) + 2.4, 0.05, BIG, OFFICE, 1, k + 3]), ...[1, 6, 10.2].filter((_, n) => (n + k) % 2).map((u) => ['E', u, u + 1.2, Y(k + 1) + 0.25, Y(k + 1) + 2.4, 0.05, BIG, OFFICE, 1, k + 3])]),
  ],
  boxes: [
    ['N', -1.2, LN, 3.6, 4.05, 0, 1.6, 0xbab5a8], ['E', 0, LE + 1.6, 3.6, 4.05, 0, 1.6, 0xbab5a8], ['N', -0.8, LN, 7.65, 7.9, 0, 0.9, SLAB], ['E', 0, LE + 0.8, 7.65, 7.9, 0, 0.9, SLAB],
    ['N', 0, 0.75, -0.8, 3.6, 0, 0.12, 0xd2cdc0], ['N', 4.5, 5.1, -0.8, 3.6, 0, 0.12, 0xd2cdc0], ['N', 0.75, 4.5, 2.45, 3.6, 0, 0.1, 0xc6bb9f], ['N', 5.1, 10.3, 2.65, 3.6, 0, 0.1, 0xc6ac7c], ['N', 6.95, 8.3, 2.2, 3.35, 0, 0.2, 0x2a2420], ['N', 10.35, 10.7, -0.8, 3.6, 0, 0.14, 0x1d1b1a],
    ['E', 14.45, LE, -0.8, 3.6, 0, 0.12, 0xd2cdc0], ['E', 10.1, 10.7, -0.8, 3.6, 0, 0.12, 0xd2cdc0],
    // the ledge of the third floor goes round the whole house, the balconies above it only the corner
    ['N', -1, 18.2, Y(1) + 0.3, Y(1) + 0.95, 0, 1, SLAB], ['E', 0, LE + 1, Y(1) + 0.3, Y(1) + 0.95, 0, 1, SLAB],
    ...up(3, (k) => [['N', -1.1, 6, Y(k + 2) - 0.15, Y(k + 2) + 0.6, 0, 1.1, SLAB], ['E', 8.6, LE + 1.1, Y(k + 2) - 0.15, Y(k + 2) + 0.6, 0, 1.1, SLAB], ['N', 9.2, 11.3, Y(k + 2) - 0.15, Y(k + 2) + 0.6, 0, 0.8, SLAB], ['N', 13.6, 17.8, Y(k + 2) - 0.15, Y(k + 2) + 0.6, 0, 1, SLAB], ['E', 0, 3.6, Y(k + 2) - 0.15, Y(k + 2) + 0.6, 0, 1, SLAB]]),
    ['N', -0.6, LN, Y(5) - 0.1, Y(5) + 0.15, 0, 0.6, SLAB], ['E', 0, LE + 0.6, Y(5) - 0.1, Y(5) + 0.15, 0, 0.6, SLAB],
  ],
  cloths: [['N', 10.6, 18.5, 3.6, 0.9, 0.55, 0xcfc9bb], ['E', 7, 10.4, 3.7, 1.7, 0.8, 0x9f9582], ['E', 10.7, 14.9, 3.7, 1.7, 0.8, 0x9f9582], ['E', 2.6, 6.8, 3.7, 1.9, 1.1, 0xa79c88]],
  rails: up(3, (k) => [['N', -1.05, 5.95, Y(k + 2) + 0.6, 0.35, 1.05, 'bars', 0x4a4640], ['E', 8.65, LE + 1.05, Y(k + 2) + 0.6, 0.35, 1.05, 'bars', 0x4a4640]]),
  boards: [
    ...up(4, (k) => [...[3.3, 7.4, 9.7, 14.3, 16].filter((_, n) => (n + k + 1) % 2).map((u) => ['N', u, u + 1.2, Y(k + 1) + 0.25, Y(k + 1) + 2.4, 0.04, 'shut']), ...[1, 6, 10.2].filter((_, n) => (n + k + 1) % 2).map((u) => ['E', u, u + 1.2, Y(k + 1) + 0.25, Y(k + 1) + 2.4, 0.04, 'shut'])]),
    ['N', 5.5, 10, 4.2, 6.75, 0.09, 'poster', 0.4], ['E', 0.4, 3.4, 4.2, 6.75, 0.09, 'poster', 0.4], ['E', 3.8, 6.8, 4.2, 6.75, 0.09, 'poster', 0.4], ['N', 3.6, 7.4, 6.95, 7.45, 0.06, 'name'], ['E', 5, 8.8, 6.95, 7.45, 0.06, 'name'],
    ['N', 0.9, 4.3, 2.5, 3.5, 0.13, 'gold', 0.3], ['E', 7.3, 10.1, 2.95, 3.4, 0, 'vild', 0, 'cloth'], ['E', 11.2, 14.4, 2.95, 3.4, 0, 'vild', 0, 'cloth'], ['N', 11.4, 13.4, 2.85, 3.2, 0.12, 'fp', 0.4],
  ],
  pictures: {
    poster: [330, 186, (g, w, h) => { ground(g, w, h, '#e6e9ef'), g.save(), g.translate(26, 36), suit[2](g, 96, 150), g.restore(), says(g, 'EVLOGIMENOS', w * 0.67, 66, w * 0.54, 'didot', 29, '#3a3f48', 500), says(g, 'since 1968', w * 0.7, 94, w * 0.3, 'lady', 21, '#6a6f78', 500), (g.fillStyle = '#c9405a'), g.beginPath(), g.arc(w * 0.82, 150, 7, 0, 7), g.fill(), (g.fillStyle = '#2f62b8'), g.beginPath(), g.arc(w * 0.88, 150, 7, 0, 7), g.fill(); }],
    name: [260, 34, (g, w, h) => { ground(g, w, h, '#cfc09a'), says(g, 'ΕΥΛΟΓΗΜΕΝΟΣ', w * 0.36, 18, w * 0.68, 'didot', 27, '#3a342a'), says(g, 'από το 1968', w * 0.86, 20, w * 0.26, 'didot', 15, '#3a342a'); }],
    gold: [270, 80, (g, w, h) => { ground(g, w, h, '#c6bb9f'), (g.strokeStyle = '#a08a5a'), (g.lineWidth = 2), g.beginPath(), g.arc(80, 66, 56, Math.PI, 0), g.stroke(), (g.strokeStyle = '#b8902a'), (g.lineWidth = 7), g.beginPath(), g.arc(62, 48, 14, 0, 7), g.moveTo(112, 48), g.arc(97, 48, 14, 0, 7), g.stroke(), says(g, 'Vildiridis', 204, 52, 112, 'slab', 30, '#a87f1e'); }],
    vild: plate(230, 36, '#9f9582', [['Vildiridis', 0.52, 'slab', 31, '#3a342c']]), fp: plate(170, 30, '#3a322a', [['Fratelli Petridi', 0.52, 'thin', 22, '#ded6c4', 500]]),
    shut: [48, 86, (g, w, h) => { ground(g, w, h, '#d2c29b'), (g.fillStyle = '#6a4a3a'), g.fillRect(4, 4, w - 8, h - 4), (g.fillStyle = 'rgba(0,0,0,.28)'), g.fillRect(w / 2 - 1, 4, 2, h); for (let y = 8; y < h; y += 5) g.fillRect(6, y, w - 12, 2); }],
  },
  street: [-1.4, 5, 11.7, 18.5].map((u) => ['clear', 'N', u, 1.4, 1.5, 'tree']),
  glows: [['N', 2.6, 1.4, 3, 2.4, 2.1, 1.6], ['N', 14.4, 1.5, 4, 2.5, 2.2, 1.8], ['E', 12.4, 1.4, 3, 2.4, 2.1, 1.6], ['N', 8, 1.4, 2.6, 2.3, 2, 1.6]],
};

// ---- the old front of the hotel between new wings, a cube of blue glass on its roof
const PEARL = 0xe9e4df, PINK = 0xc7a39e, ASH = 0xa9adab, G1 = 5, F1 = 3.7, Z = (k) => G1 + F1 * k, W1 = 14.72, SLATE = 0x6d7484, T = Z(3);
const bay = (a, z) => [['N', a, z, G1 + 0.35, T - 0.55, 0, 0.7, PINK], ...up(3, (k) => [['N', a - 0.1, z + 0.1, Z(k) + 0.35, Z(k) + 0.55, 0, 0.82, PEARL]])];
const cube = {
  name: 'egnatia-dragoumi-venizelou-s ambotis', at: AT, seed: 23233, levels: 6, gf: G1, fh: F1, back: 2, first: 9, paint: ASH,
  ring: [[-13.7, -9.3, 1], [-1.3, -1.3, 0], [-4.9, 4.2, 2], [-7.7, 5.9, 2], [-12.1, 12.6, 2], [-21, 6.8, 2], [-18.4, 2.9, 2], [-19.9, 1.9, 2], [-17.9, -1.2, 0]], frames: { N: { wall: 0 } }, storeys: { 0: [[W1, 'blind']] },
  plain: [['N', 0, null, -0.8, G1, 0, SLATE]],
  panes: [
    ['N', 0.6, 5.6, 0, 4.7, 0.05, BIG, CLOTHES, 3], ['N', 9.2, 14.1, 0, 4.7, 0.05, BIG, CLOTHES, 3], ...up(3, (k) => [['N', 3.55, 5.55, Z(k) + 0.95, Z(k) + 2.75, 0.74, BIG, OFFICE, 3, k + 1], ['N', 9.35, 11.35, Z(k) + 0.95, Z(k) + 2.75, 0.74, BIG, OFFICE, 3, k + 1], ['N', 6.9, 7.95, Z(k) + 0.3, Z(k) + 2.8, 0.16, BIG, OFFICE, 1, k + 1]]),
    ...up(3, (k) => [['N', 3.2, 11.8, T + 1.4 + 2.95 * k, T + 4.2 + 2.95 * k, -0.95, BIG, OFFICE, 6, k + 5]]),
  ],
  boxes: [
    ['N', 2.75, 12.2, G1, T + 0.1, 0, 0.12, PEARL], ...bay(3.4, 5.7), ...bay(9.2, 11.5), ...up(3, (k) => [['N', 6.6, 8.25, Z(k) + 0.1, Z(k) + 0.25, 0, 0.75, PEARL]]), ['N', 5.8, 6.4, -0.8, G1, 0, 0.3, SLATE], ['N', 8.3, 9, -0.8, G1, 0, 0.3, SLATE],
    ['N', 0.3, 14.4, T, T + 4.2, -9, -2.2, 0x6f8a9c], ['N', 3, 12, T + 1.1, T + 10.6, -10, -1, 0x4a6f9a], ['N', 3.3, 11.7, T, T + 1.1, -9.5, -1.8, 0x7d7f7c], ...up(3, (k) => [['N', 2.95, 12.05, T + 4.15 + 2.95 * k, T + 4.35 + 2.95 * k, -1, -0.8, 0x2f3a44]]),
  ],
  rails: up(3, (k) => [['N', 6.65, 8.2, Z(k) + 0.25, 0.85, 0.7, 'ornate', 0x55595c], ['N', 0.65, 2.6, Z(k) + 0.15, 0.9, 0.1, 'bars', 0x5b6064], ['N', 12.3, 14.2, Z(k) + 0.15, 0.9, 0.1, 'bars', 0x5b6064]]),
  boards: [
    ...up(3, (k) => [['N', 0.6, 2.65, Z(k) + 0.1, Z(k) + 2.7, 0.04, 'loggia', 0.1], ['N', 12.25, 14.25, Z(k) + 0.1, Z(k) + 2.7, 0.04, 'loggia', 0.1]]), ['N', 0.35, 2.95, T + 0.1, T + 4.1, -2.18, 'dome'], ['N', 12.05, 14.35, T + 0.1, T + 4.1, -2.18, 'dome'], ['N', 4, 11, T + 10.65, T + 11.4, -1.1, 'ambotis', 0.5],
    ['N', 1.7, 3.8, 2.9, 3.55, 0.09, 'anel', 1], ['N', 3.9, 5.4, 0.3, 2.2, 0.09, 'pink', 0.9], ['N', 10.7, 12.5, 2.3, 2.8, 0.09, 'fibes', 0.6], ['N', 6.4, 8.3, 0, 4.6, 0.05, 'way', 0.3],
  ],
  pictures: {
    loggia: [80, 100, (g, w, h) => { ground(g, w, h, '#5e6465'), (g.fillStyle = '#7f8585'), g.beginPath(), g.moveTo(0, 0), g.lineTo(w, 0), g.lineTo(w - 14, 16), g.lineTo(14, 16), g.fill(), (g.fillStyle = '#3f6a8a'), g.fillRect(20, 24, 20, h), g.fillRect(43, 24, 20, h), (g.fillStyle = '#c3cbd0'), g.fillRect(40, 20, 3, h), g.fillRect(18, 20, 46, 3); }],
    dome: [100, 160, (g, w, h) => { ground(g, w, h, '#7f9aab'), (g.strokeStyle = '#4c5f6d'), (g.lineWidth = 1.5); for (let k = 1; k < 7; k++) g.beginPath(), g.moveTo((k * w) / 7, 0), g.lineTo((k * w) / 7, h), g.stroke(); for (let k = 1; k < 9; k++) g.beginPath(), g.moveTo(0, (k * h) / 9), g.lineTo(w, (k * h) / 9), g.stroke(); }],
    ambotis: plate(300, 34, '#2c4a78', [['AMBOTIS', 0.54, 'tech', 32, '#a9c4ea']]), anel: plate(180, 56, '#e9e4da', [['anel', 0.46, 'round', 52, '#3a3734', 500]]), fibes: plate(160, 44, '#1d1c1c', [['FIBES', 0.54, 'plain', 34, '#e4e0d8']]),
    pink: [70, 90, (g, w, h) => { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#d79ad2'), f.addColorStop(1, '#a85fb4'), (g.fillStyle = f), g.fillRect(0, 0, w, h); (g.fillStyle = '#e6d3ea'); for (let k = 0; k < 4; k++) g.fillRect(12, 14 + k * 17, 46 - (k % 2) * 14, 6); }],
    way: [110, 260, (g, w, h) => { ground(g, w, h, '#3a3a3c'), (g.fillStyle = '#77736c'), g.fillRect(w * 0.45, 0, w * 0.55, 150), (g.fillStyle = '#c9c2ae'); for (let k = 0; k < 3; k++) g.fillRect(58, 52 + k * 32, 9, 9), g.fillRect(84, 52 + k * 32, 9, 9); (g.fillStyle = '#8d8a84'), g.fillRect(0, 150, w, 8), (g.fillStyle = '#1d1c1c'), g.fillRect(12, 162, w - 24, h), (g.fillStyle = '#d8cfae'), g.fillRect(34, 172, 42, 4); }],
  },
  street: [['clear', 'N', 6.6, 2.1, 1.5, 'tree']],
  glows: [['N', 3, 1.7, 3.6, 2.6, 2.4, 2.1], ['N', 11.6, 1.7, 3.6, 2.6, 2.4, 2]],
};
export const PORTRAITS = { '21_24': { 29374: tailor, 23233: cube } };
