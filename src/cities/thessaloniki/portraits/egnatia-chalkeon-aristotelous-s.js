// Εγνατία, south side from Χαλκέων to Αριστοτέλους, at the lane to the market, measured on panoramas of 11 August 2026 (mapillary 1507299717867919, 1441155521177048, 3982361045391368, 27705298695831769), of 23 May 2026 (1532759951534941) and photos of 6 June 2018 (303205931383264, 279486593819693).
import { BIG, CAFE, CLOTHES, OFFICE, SMALL, ground, plate, says } from './draw.js';

const AT = [233, -400], up = (n, f) => Array.from({ length: n }, (_, k) => f(k)).flat();
/** The door of a house in few pieces: `entrance` of draw.js alone would take half of what a house may cost here. */
const gate = (f, a, z, h, wood, jamb, room = OFFICE) => ({
  boxes: [[f, a, a + 0.18, -0.4, h, 0, 0.28, jamb], [f, z - 0.18, z, -0.4, h, 0, 0.28, jamb], [f, a, z, h, h + 0.2, 0, 0.32, jamb], [f, a + 0.18, z - 0.18, -0.4, 0.5, 0.03, 0.12, wood], [f, (a + z) / 2 - 0.09, (a + z) / 2 + 0.09, 0.5, h, 0.03, 0.13, wood], [f, a + 0.18, z - 0.18, h * 0.76, h * 0.76 + 0.12, 0.03, 0.13, wood]],
  panes: [[f, a + 0.18, z - 0.18, 0.4, h, 0.04, BIG, room, 2]],
});

// ---- the red grid of offices over the shutters with the painted cups
const RED = 0x7c3a34, IVORY = 0xd3cec3, G = 5.6, F = 3, Y = (k) => G + F * k, WN = 12.4, WL = 17.24, way = gate('N', 2.1, 4, 2.9, 0x2c2724, 0x9c9484);
/** Dark shutters with a cup drawn on them in white. */
const cup = (dx) => [120, 150, (g, w, h) => { ground(g, w, h, '#37373a'), (g.fillStyle = '#2b2b2e'); for (let y = 0; y < h; y += 7) g.fillRect(0, y, w, 2); (g.fillStyle = '#d5d5d0'), g.beginPath(), g.moveTo(24 + dx, 78), g.lineTo(88 + dx, 78), g.quadraticCurveTo(84 + dx, 122, 56 + dx, 122), g.quadraticCurveTo(28 + dx, 122, 24 + dx, 78), g.fill(), g.beginPath(), g.ellipse(56 + dx, 130, 46, 7, 0, 0, 7), g.fill(), (g.strokeStyle = '#d5d5d0'), (g.lineWidth = 6), g.beginPath(), g.arc(92 + dx, 92, 11, -1.4, 1.6), g.stroke(), (g.lineWidth = 3); for (const x of [40, 56, 72]) g.beginPath(), g.moveTo(x + dx, 70), g.bezierCurveTo(x + dx - 9, 60, x + dx + 9, 52, x + dx, 40), g.stroke(); (g.strokeStyle = '#37373a'), (g.lineWidth = 3), g.beginPath(), g.arc(56 + dx, 98, 11, 0.2, 2.9), g.stroke(); }];
const grid = {
  name: 'egnatia-chalkeon-aristotelous-s red', at: AT, seed: 23174, levels: 7, gf: G, fh: F, back: 0, first: 9, paint: IVORY, worn: 0.25,
  ring: [[8.2, 20.5, 2], [5.6, 18.8, 2], [3.2, 22.6, 0], [-4.8, 17.6, 2], [4.7, 3.2, 1], [15.1, 10, 0]], frames: { N: { wall: 4 }, W: { wall: 3 } }, storeys: { 4: [[WN, 'blind']], 3: [[WL, 'blind']] },
  plain: [['N', 0, null, -0.8, G, 0, 0x8d877b, 0.5], ['W', 0, null, -0.8, G, 0, 0x8d877b, 0.5], ['N', 0, WN - 0.5, G, Y(6), 0.06, RED], ['W', 0.5, WL, G, Y(6), 0.06, RED]],
  panes: [...way.panes, ['N', 4.6, 6.9, 0.2, 2.6, 0.05, BIG, SMALL, 2], ...up(6, (k) => [['N', 0.1, WN - 0.6, Y(k) + 0.95, Y(k) + 2.85, 0.14, BIG, OFFICE, 8, k + 1], ['W', 0.6, WL - 0.1, Y(k) + 0.95, Y(k) + 2.85, 0.14, BIG, OFFICE, 11, k + 1]])],
  boxes: [
    ...way.boxes, ...[2.9, 5.9, 8.9].map((u) => ['N', u, u + 0.2, G, Y(6), 0, 0.35, 0x4a3f3a]), ['N', 0, WN - 0.5, Y(6) - 0.1, Y(6) + 0.4, 0, 0.2, RED], ['W', 0.5, WL, Y(6) - 0.1, Y(6) + 0.4, 0, 0.2, RED],
    ['N', WN - 0.6, WN + 0.25, G - 0.2, Y(6) + 0.45, -0.6, 0.25, IVORY], ['N', 0, WN + 1, 3.4, 4.1, 0, 1, IVORY], ['W', -1, 8.5, 3.4, 4.1, 0, 1, IVORY], ['N', 5, WN + 0.9, 4.1, 5.5, 0, 0.9, IVORY], ['W', 0, 5, 4.1, 5.2, 0, 0.9, 0xc5cdd4],
    ...[1.2, 4.05, 6.95, 9.15, 11.75].map((u) => ['N', u, u + 0.45, -0.8, 3.4, 0, 0.25, 0xa39c8e]), ...[0, 2.9, 5.9, 8.9].map((u) => ['W', u, u + 0.45, -0.8, 3.4, 0, 0.25, 0xa39c8e]),
  ],
  boards: [
    ['N', 7.45, 9.1, 0, 3.3, 0.07, 'cup'], ['N', 9.65, 11.7, 0, 3.3, 0.07, 'cups'], ['W', 0.5, 2.85, 0, 3.3, 0.07, 'cups'], ['W', 3.4, 5.85, 0, 3.3, 0.07, 'cup'], ['W', 6.4, 8.85, 0, 3.3, 0.07, 'cups'], ['N', 9.6, WN + 0.9, 4.15, 5.45, 0.92, 'ribs'], ['N', 5.8, 9.5, 4.25, 5.5, 0.95, 'journey', 0.15], ['W', 0.4, 4.6, 4.2, 5.1, 0.92, 'zorpio', 0.3], ['N', 4.5, 7, 2.65, 3.3, 0.1, 'gold', 0.9], ['N', 0.1, 1.2, 0.3, 2.9, 0.05, 'stone'],
  ],
  pictures: {
    cup: cup(0), cups: cup(6), stone: plate(30, 60, '#6f6a60', []), gold: [160, 44, (g, w, h) => { ground(g, w, h, '#b98a34'), (g.fillStyle = '#e6c878'), g.fillRect(8, 8, w - 16, 5), (g.fillStyle = '#7a5418'), g.fillRect(24, 22, 112, 9); }],
    ribs: [120, 60, (g, w, h) => { ground(g, w, h, '#c9ccd0'), (g.fillStyle = '#a3a9b0'); for (let y = 2; y < h; y += 8) g.fillRect(0, y, w, 3); }],
    journey: [260, 88, (g, w, h) => { ground(g, w, h, '#b9bcbe'), says(g, 'Ένα ταξίδι', w * 0.48, 30, w * 0.6, 'round', 31, '#4a4e52', 500), says(g, 'για τον καθένα!', w * 0.5, 64, w * 0.8, 'round', 31, '#4a4e52', 500); }],
    zorpio: [270, 58, (g, w, h) => { ground(g, w, h, '#c5d3e2'), (g.fillStyle = '#2f6fb4');
      for (let k = 0; k < 6; k++) g.fillRect(34 + k * 21, 13, 5, 32), g.fillRect(34 + k * 21, k % 2 ? 13 : 39, 15, 6);
      (g.fillStyle = '#d06a4a'), g.beginPath(), g.arc(w * 0.74, 28, 11, 0, 7), g.fill(), (g.fillStyle = '#8a97a6'), g.fillRect(w * 0.81, 18, 40, 5), g.fillRect(w * 0.81, 30, 32, 5); }],
  },
  glows: [['N', 5.8, 1.5, 2.8, 2.7, 2, 0.9]],
};

// ---- the yellow flats over the telephone shop
const BUTTER = 0xd9c690, G1 = 5.7, F1 = 3, W1 = 16.06, WE = 16, porch = gate('N', 10.4, 12.2, 2.9, 0x3a3430, 0x8f8676);
const phones = {
  name: 'egnatia-chalkeon-aristotelous-s phones', at: AT, seed: 5105, levels: 7, gf: G1, fh: F1, back: 0, first: 1, paint: BUTTER, worn: 0.15, slab: [0.35, 0xd3bd80], flats: { rail: 'bars', iron: 0xc9c9c2, cloth: false },
  ring: [[-2.2, -1.4, 2], [-11.1, 11.9, 0], [-24.5, 3, 0], [-15.6, -10.3, 1]], frames: { N: { wall: 3 }, E: { wall: 0 } }, storeys: { 3: [[1.1, 'blind'], [W1, 'flats']], 0: [[14.6, 'flats'], [WE, 'blind']] },
  plain: [['N', 0, null, -0.8, 3.5, 0, 0x2b2827], ['N', 0, null, 3.5, G1, 0, 0xb5a67c], ['E', 0, null, -0.8, 3.5, 0, 0x34302d], ['E', 0, null, 3.5, G1, 0, 0xc4b384]],
  panes: [...porch.panes, ['N', 0.5, 2.9, 0.1, 2.5, 0.05, BIG, SMALL, 2], ['N', 3.4, 5.4, 0.1, 2.5, 0.05, BIG, CLOTHES, 1], ['N', 6, 7.7, 0.1, 2.9, 0.05, BIG, SMALL, 1], ['N', 8.1, 10, 0.1, 2.5, 0.05, BIG, SMALL, 1], ['N', 12.6, 15.5, 0.1, 2.7, 0.05, BIG, CAFE, 2], ['N', 1, 15.4, 4.05, 5.3, 0.05, BIG, OFFICE, 8, 1], ['E', 9, 14.6, 4.05, 5.3, 0.05, BIG, OFFICE, 4, 1], ['E', 12, 15.4, 0.1, 2.5, 0.05, BIG, SMALL, 2], ['E', 4, 11, 0.1, 2.5, 0.05, BIG, CLOTHES, 4]],
  boxes: [
    ...porch.boxes, ['N', 0, W1, 3.35, 3.65, 0, 1.1, 0xb9b2a0], ['E', 0, WE + 1.1, 3.35, 3.65, 0, 1.1, 0xb9b2a0], ['N', -0.05, 5.7, 2.55, 3.35, 0, 0.4, 0x1c1a1b], ['E', 11.8, WE + 0.4, 2.55, 3.35, 0, 0.4, 0x1c1a1b], ['N', 7.8, 10.3, 2.55, 3.35, 0, 0.4, 0xdcdad4],
    ...[3, 5.55, 7.75, 15.6].map((u) => ['N', u, u + 0.4, -0.8, 3.35, 0, 0.25, 0x55504a]), ['N', 0, 0.45, -0.8, 2.55, 0, 0.3, 0xe4e4e2], ['N', 0, W1, G1 + 6 * F1 - 0.1, G1 + 6 * F1 + 0.3, 0, 1.3, 0xd3bd80], ['E', 0, WE + 1.3, G1 + 6 * F1 - 0.1, G1 + 6 * F1 + 0.3, 0, 1.3, 0xd3bd80],
  ],
  cloths: [['E', 4, 11, 3.3, 1.8, 0.9, 0xcfc6b0]],
  boards: [['N', 0.3, 3.2, 2.62, 3.28, 0.42, 'club', 1], ['N', 3.5, 5.6, 2.62, 3.28, 0.42, 'mystique', 1], ['E', 12.6, 15.5, 2.62, 3.28, 0.42, 'club', 1], ['N', 0, 3.8, 3.7, 4.55, 1, 'chrys', 0.2], ['E', 7.6, 16.9, 3.7, 4.55, 1.12, 'watches', 0.2], ['N', 8.4, 9.9, 2.65, 3.2, 0.42, 'pale', 0.4], ['N', 6.6, 9.6, 3.7, 4.45, 0.9, 'gold', 0.8], ['E', 5, 10.6, 0.1, 2.4, 0.08, 'mural']],
  pictures: {
    club: [250, 58, (g, w, h) => { ground(g, w, h, '#1c1a1b'), says(g, 'PHONE', w * 0.27, 27, w * 0.42, 'tech', 36, '#efeeea'), says(g, 'CLUB', w * 0.68, 27, w * 0.34, 'tech', 36, '#e2552f'), (g.fillStyle = '#9a9894'), g.fillRect(w * 0.55, 48, 76, 4), (g.fillStyle = '#e2552f'), g.beginPath(), g.arc(w * 0.92, 25, 7, 0, 7), g.fill(); }],
    mystique: plate(200, 60, '#1c1417', [['mystique', 0.5, 'brush', 46, '#f0608c']]),
    chrys: [380, 84, (g, w, h) => { ground(g, w, h, '#d9c43a'), says(g, 'ΑΓΟΡΑ ΧΡΥΣΑΦΙΚΩΝ', w / 2, 30, w * 0.92, 'plain', 36, '#26282e'), (g.fillStyle = '#2a4a94'), g.fillRect(0, 54, w, 30), says(g, 'ΕΓΝΑΤΙΑ', w * 0.3, 70, 130, 'plain', 21, '#e9ecf4'); }],
    watches: [560, 60, (g, w, h) => { ground(g, w, h, '#d9c43a'), says(g, 'ΧΡΥΣΑΦΙΚΩΝ · ΝΟΜΙΣΜΑΤΩΝ · ΩΡΟΛΟΓΙΩΝ', w / 2, 21, w * 0.94, 'plain', 29, '#26282e'), (g.fillStyle = '#2a4a94'), g.fillRect(0, 38, w, 22), says(g, 'ΟΡΟΦΟΣ', w * 0.78, 50, 90, 'plain', 17, '#e6d678'); }],
    pale: plate(120, 44, '#dcdad4', []), gold: [250, 62, (g, w, h) => { ground(g, w, h, '#d89a2a'), (g.fillStyle = '#5a3a94'), g.fillRect(0, 46, w, 16), (g.fillStyle = '#6a2320'), g.fillRect(24, 12, 90, 20), g.fillRect(126, 12, 98, 20); }],
    mural: [220, 90, (g, w, h) => { ground(g, w, h, '#3f6f8a'), (g.fillStyle = '#c9743a'), g.beginPath(), g.ellipse(60, 60, 44, 26, 0.2, 0, 7), g.fill(), (g.fillStyle = '#d8b84a'), g.beginPath(), g.ellipse(120, 30, 40, 20, -0.3, 0, 7), g.fill(), (g.fillStyle = '#7a3f6a'), g.beginPath(), g.ellipse(176, 58, 36, 28, 0, 0, 7), g.fill(), (g.fillStyle = '#4f8a5a'), g.fillRect(0, 74, w, 16); }],
  },
  glows: [['N', 1.7, 1.4, 2.8, 2.4, 2.4, 2.4], ['N', 4.4, 1.4, 2.2, 2.4, 1.6, 2], ['N', 9, 1.4, 2.4, 2.3, 2.2, 1.9], ['N', 14, 1.4, 2.8, 2.6, 2, 1.2], ['E', 13.6, 1.4, 2.6, 2.4, 2.3, 2.2]],
};
export const PORTRAITS = { '21_25': { 23174: grid, 5105: phones } };
