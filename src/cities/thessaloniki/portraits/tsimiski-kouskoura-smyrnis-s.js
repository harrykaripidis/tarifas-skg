// The south side of Τσιμισκή between Κούσκουρα and Χρυσοστόμου Σμύρνης, measured on panoramas of Saturday 23 May and Sunday 9 August 2026 (mapillary 1304130951183909, 1025427903342784, 936703536082676, 1504744258091266), with photos of 7 June 2018 (482335036409070, 1390786031288285).
// The scaffold of May was gone in August.
import { BIG, CLOTHES, DOOR, OFFICE, SMALL, ground, plate, says } from './draw.js';

const AT = [480, 230], up = (n, f) => Array.from({ length: n }, (_, k) => f(k)).flat();

// ---- the grid of bare concrete with three scoops on top, over Μίλτος
const RAW = 0xb7b5ad, y1 = (k) => 7 + 2.75 * k, W1 = 9.89;
const miltos = {
  name: 'tsimiski-kouskoura-smyrnis-s miltos', at: AT, seed: 20489, levels: 8, gf: 7, fh: 2.75, back: 0, first: 9, paint: 0x8e8c86,
  ring: [[-25.4, -23.5, 0], [-36.2, -10.1, 2], [-43.8, -16.2, 0], [-32.9, -29.9, 1]], frames: { T: { wall: 3 } }, storeys: { 3: [[W1, 'blind']] },
  plain: [['T', 0, null, -0.8, 7, 0, 0x8d8b85]],
  panes: [['T', 0.25, 2.4, 0.1, 5.6, 0.05, BIG, CLOTHES, 1], ['T', 3, 7.8, 3.5, 5.7, 0.05, BIG, OFFICE, 3], ['T', 3, 7.8, 0.1, 2.5, 0.05, BIG, SMALL, 3], ...up(7, (k) => [['T', 0.2, 9.7, y1(k) + 0.45, y1(k) + 2.5, 0.05, BIG, OFFICE, 6, k + 1]])],
  boxes: [
    
    ...[0, 3.3, 6.6].flatMap((u) => [['T', u + 0.12, u + 3.17, 5.95, 6.9, 0, 1.9, 0xc4c2ba], ['T', u + 0.12, u + 3.17, 25.2, 26.9, 0.3, 1.9, 0xc4c2ba]]),
    ...[0, 3.18, 6.48, 9.65].map((u) => ['T', u, u + 0.24, 6.9, 26.3, 0, 1.25, RAW]), ...[1.15, 2.2, 4.45, 5.5, 7.75, 8.8].map((u) => ['T', u, u + 0.12, 6.9, 25.6, 0.5, 1, RAW]), ...up(6, (k) => [['T', 0, W1, y1(k + 1) - 0.2, y1(k + 1) + 0.12, 0, 1, RAW]]),
  ],
  boards: [['T', 3, 7.8, 2.5, 3.45, 0.08, 'name', 0.6]],
  pictures: { name: [420, 71, (g, w, h) => { ground(g, w, h, '#232425'), says(g, 'ΜΙΛΤΟΣ', w * 0.45, h * 0.52, w * 0.5, 'didot', 42, '#e9e6df'), (g.strokeStyle = '#8f8c86'), (g.lineWidth = 2), g.beginPath(), g.arc(w * 0.42, h * 1.5, h * 1.35, 4, 5.6), g.stroke(); }] },
  glows: [['T', 1.3, 1.6, 3, 1.8, 2.4, 1.6], ['T', 5.4, 1.4, 3, 2.4, 2, 1.7]],
};

// ---- the grey flats done up in 2026, with a blue shop on the left
const LEAD = 0x6d757b, BLUE = 0x1d407c;
const grey = {
  name: 'tsimiski-kouskoura-smyrnis-s grey', at: AT, seed: 24219, levels: 8, gf: 4.7, fh: 3.03, back: 0, first: 1, paint: 0xd9dad8, slab: [0.45, 0x858c90], flats: { rail: 'glass', iron: 0xc3cac9, cloth: false },
  ring: [[24.2, 48.1, 2], [17.6, 42.3, 2], [19.7, 40, 2], [17.2, 37.8, 0], [30.3, 22.2, 1], [39.8, 30.4, 2]], frames: { T: { wall: 4 } }, storeys: { 4: [[0.8, 'blind', { tint: LEAD }], [12, 'flats'], [12.55, 'blind', { tint: LEAD }]] },
  plain: [['T', 0, 3.4, -0.8, 4.7, 0, BLUE], ['T', 3.4, null, -0.8, 4.7, 0, 0x4a4b4a]],
  panes: [['T', 0.8, 2.9, 0.2, 2.8, 0.05, BIG, SMALL, 2], ['T', 4, 6.2, 0.2, 2.9, 0.05, BIG, CLOTHES, 1], ['T', 6.9, 9.2, 0.1, 2.9, 0.05, BIG, SMALL, 2], ['T', 9.5, 12, 0.1, 2.9, 0.05, BIG, SMALL, 2]],
  boxes: [['T', 0, 3.4, 2.9, 3.5, 0, 0.7, BLUE], ['T', 3.45, 3.9, -0.4, 4, 0, 0.2, 0xb9bab5], ['T', 6.3, 6.75, -0.4, 4, 0, 0.2, 0xb9bab5], ['T', 12.1, 12.55, -0.4, 4, 0, 0.2, 0xb9bab5], ['T', 6.75, 12.1, 3, 3.8, 0, 0.16, 0x232426], ['T', 0, 12.55, 4, 4.45, 0, 1.4, 0xc9cbc9], ['T', 0.45, 0.8, 4.45, 26.3, 0, 1.45, LEAD], ['T', 12, 12.35, 4.45, 26.3, 0, 1.45, LEAD]],
  boards: [['T', 11.3, 11.9, 2.9, 3.8, 0.5, 'small', 0.8]],
  // the names of the two dark shops are hidden by the trees in every picture
  pictures: { small: [54, 80, (g, w, h) => { ground(g, w, h, '#1b2340'), (g.fillStyle = '#eceef3'); for (let r = 0; r < 4; r++) for (let k = 0; k < 3; k++) g.fillRect(7 + k * 14, 10 + r * 17, 10, 10); }] },
  glows: [['T', 1.8, 1.4, 3, 2, 2, 1.8], ['T', 8, 1.4, 3, 2, 2, 1.8], ['T', 10.7, 1.4, 3, 2, 2, 1.8]],
};

// ---- Intersport, under white balconies
const WHITE = 0xe9e7e1;
const intersport = {
  name: 'tsimiski-kouskoura-smyrnis-s intersport', at: AT, seed: 24220, levels: 8, gf: 5, fh: 3, back: 0, first: 1, paint: 0xcfc9bf, slab: [0.4, WHITE], worn: 0.2, flats: { rail: 'bars', iron: 0xe0ded8, cloth: false },
  ring: [[14.9, 40.5, 2], [8.3, 35, 2], [12.7, 29.8, 2], [10.5, 28.1, 0], [21.8, 14.9, 1], [30.3, 22.2, 0]], frames: { T: { wall: 4 } }, storeys: { 4: [[10.7, 'flats'], [11.23, 'blind', { tint: 0x9a6a5c }]] },
  plain: [['T', 0, null, -0.8, 5, 0, WHITE]],
  panes: [['T', 0.4, 2.3, 0.05, 2.8, 0.05, BIG, 0, 3], ['T', 3.7, 5.9, 0.4, 3, 0.05, BIG, SMALL, 1], ['T', 6.1, 8.2, 0.05, 3, 0.05, BIG, CLOTHES, 2], ['T', 8.4, 10.6, 0.3, 3, 0.05, BIG, CLOTHES, 1]],
  boxes: [['T', 0, 2.6, 2.9, 4.2, 0, 0.12, 0x5d5b57], ['T', 2.6, 3.6, -0.4, 4.4, 0, 0.3, WHITE], ['T', 10.7, 11.23, -0.4, 4.4, 0, 0.3, WHITE], ['T', 3.6, 10.7, 3.1, 4, 0, 0.35, 0xf2f2f0], ['T', 0, 11.23, 4.4, 4.8, 0, 1.4, WHITE], ['T', 0, 11.23, 26, 26.9, 0, 1.4, WHITE]],
  boards: [['T', 3.65, 10.65, 3.14, 3.96, 0.38, 'name', 0.9], ['T', 3.9, 5.7, 0.6, 2.7, 0.08, 'screen', 0.8]],
  pictures: {
    name: [560, 66, (g, w, h) => { ground(g, w, h, '#f2f2f0'), says(g, 'INTER', w * 0.42, h * 0.54, 200, 'wide', 54, '#d3222f'), says(g, 'SPORT', w * 0.76, h * 0.54, 210, 'wide', 54, '#23306e'), (g.fillStyle = '#23306e'), g.beginPath(), g.moveTo(22, 14), g.lineTo(48, 14), g.lineTo(66, 34), g.lineTo(84, 14), g.lineTo(98, 14), g.lineTo(66, 56), g.fill(), (g.fillStyle = '#d3222f'), g.beginPath(), g.arc(66, 14, 8, 0, 7), g.fill(); }],
    screen: [120, 140, (g, w, h) => { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#3a6fb4'), f.addColorStop(0.6, '#8fb6a0'), f.addColorStop(1, '#2d3b46'), (g.fillStyle = f), g.fillRect(0, 0, w, h), (g.fillStyle = '#253043'); for (let k = 0; k < 5; k++) g.fillRect(10 + k * 22, 40 + 9 * (k % 3), 11, 52); }],
  },
  glows: [['T', 4.8, 1.4, 3, 2, 2, 1.8], ['T', 8.4, 1.4, 3, 3, 2, 1.8]],
};
export const PORTRAITS = { '22_27': { 20489: miltos }, '22_28': { 24220: intersport }, '23_28': { 24219: grey } };
