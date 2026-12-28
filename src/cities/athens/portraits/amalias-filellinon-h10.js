// The glass office front over an arcade on Αμαλίας near Φιλελλήνων. Measured on Mapillary 162149896200634 and 750914976292431 (April 2022); 1370052874604888 (December 2025) shows it still the same, but too bright to measure.
// 191858753303415 is not used: it shows another crossing than the place it is filed under.
// Buses hide the arcade north of the first bay in every photo, so what stands there is plain dark glazing without names.
import { BIG, DOOR, OFFICE, ground, says } from './draw.js';

const AT = [-76, 94];
const WHITE = 0xe9ebec, FRAME = 0xe2e6e8, PALE = 0xbccbd2, DEEP = -4, LONG = 16.58;
const BAYS = [0, 1, 2, 3, 4].map((k) => 0.42 + 3.04 * k), FLOORS = [0, 1, 2, 3, 4].map((k) => 5.9 + 3.05 * k);
// The parapet panes were exchanged one by one over the years: no two bays are alike.
const PANELS = [[PALE, 0xcfd8da, PALE, 0x8fa3b0, 0x9aa9b2], [0xd4dbdc, PALE, 0xc9d3d6, 0xb0bfc7, 0xd9dcd9], null, [PALE, 0xd6dddd, 0x9db0bd, PALE, 0xcbc9bf], [0xc7d3d7, PALE, 0xd2d9da, 0xa7b7c0, PALE]];

function coloured(g, w, h) {
  const b = w / 3; ground(g, w, h, '#c9d2d4');
  (g.fillStyle = '#c98b58'), g.fillRect(4, h * 0.45, b - 8, h * 0.55);
  (g.fillStyle = '#e9dfc0'), g.fillRect(b + 4, 0, b - 8, h), (g.fillStyle = '#2f9a5c'), g.beginPath(), g.ellipse(b * 1.45, h * 0.5, b * 0.36, h * 0.46, 0, 0, Math.PI), g.fill();
  (g.fillStyle = '#d98a2e'); for (let k = 0; k < 6; k++) g.beginPath(), g.arc(b * (1.1 + 0.16 * k), h * 0.2, h * 0.12, 0, 7), g.fill();
  (g.fillStyle = '#d5742c'), g.fillRect(b * 2 + 4, 0, b - 8, h * 0.48), (g.fillStyle = '#f4ead8'); for (let k = 0; k < 5; k++) g.beginPath(), g.ellipse(b * (2.14 + 0.18 * k), h * 0.24, h * 0.17, h * 0.11, k, 0, 7), g.fill();
  (g.fillStyle = '#8e4a3c'), g.fillRect(b * 2 + 4, h * 0.52, b * 0.45, h * 0.48), (g.fillStyle = '#c78a4c'), g.fillRect(b * 2.5, h * 0.52, b * 0.47, h * 0.48);
}
function travel(g, w, h) {
  ground(g, w, h, '#ebe8e0');
  says(g, 'LETO', w * 0.17, h * 0.52, w * 0.27, 'plain', h * 0.62, '#2b2a2c', 800), says(g, 'TRAVEL SERVICE', w * 0.65, h * 0.42, w * 0.58, 'plain', h * 0.42, '#2b2a2c');
  (g.fillStyle = '#a8322c'), g.fillRect(w * 0.34, h * 0.76, w * 0.62, h * 0.07);
}
function grid(g, w, h) {
  ground(g, w, h, '#4d5553'); (g.fillStyle = 'rgba(190,205,205,.16)'), g.fillRect(0, 0, w * 0.4, h);
  (g.fillStyle = '#191a1b'); for (let k = 0; k <= 8; k++) g.fillRect((w * k) / 8 - 2, 0, 4, h); for (let k = 0; k <= 3; k++) g.fillRect(0, (h * k) / 3 - 2, w, 4);
}
function posters(g, w, h) {
  ground(g, w, h, '#c39a52'); (g.fillStyle = 'rgba(90,60,20,.25)'), g.fillRect(w * 0.45, 0, 3, h);
  (g.fillStyle = '#7e2326'), g.fillRect(w * 0.5, h * 0.05, w * 0.46, h * 0.45), (g.fillStyle = '#e6e2d8'), g.fillRect(w * 0.5, h * 0.52, w * 0.46, h * 0.42);
  (g.fillStyle = '#d9b9a4'); for (const y of [0.2, 0.28, 0.36, 0.43]) g.fillRect(w * 0.56, h * y, w * 0.34, h * 0.025);
  (g.fillStyle = '#c9a23a'), g.fillRect(w * 0.55, h * 0.68, w * 0.36, h * 0.18);
}

const glass = {
  name: 'amalias-filellinon-h10 glass', at: AT, seed: 17985, levels: 6, gf: 5.9, fh: 3.05, back: 0, first: 9, paint: WHITE, slab: [0.2, WHITE],
  ring: [[-2.1, 10.9, 0], [-21.4, 7.9, 2], [-18.9, -8.5, 0], [0.4, -5.5, 1]],
  frames: { E: { wall: 3 }, A: { wall: 3, from: [0, DEEP], to: [LONG, DEEP] }, south: { wall: 3, from: [0, 0], to: [0, DEEP] }, north: { wall: 3, from: [LONG, DEEP], to: [LONG, 0] } },
  storeys: { 3: [[LONG, 'blind']] },
  plain: [['A', 0, null, -0.8, 5.9, 0, 0x45433f], ['south', 0, null, -0.8, 5.9, 0, 0xb9b5ab], ['north', 0, null, -0.8, 5.9, 0, 0xb9b5ab]],
  panes: [
    ...FLOORS.flatMap((y, s) => BAYS.map((u) => ['E', u + 0.04, u + 3, y + 0.82, y + 2.97, 0.04, BIG, OFFICE, 2, s + 1])),
    ['A', 0.9, 3.2, 0, 2.4, 0.05, DOOR], ['A', 6, 10.3, 0.1, 2.9, 0.05, BIG, OFFICE, 2], ['A', 11.4, 15.6, 0.1, 2.9, 0.05, BIG, OFFICE, 2],
  ],
  boxes: [
    ['E', 0, LONG, 4.5, 5.9, -0.35, 0.22, WHITE], ['E', 0, LONG, 21.12, 22.65, -0.3, 0.16, WHITE],
    ...[[0, 0.75], [5.2, 5.75], [10.65, 11.2], [15.85, LONG]].map(([a, z]) => ['E', a, z, -0.8, 4.5, -0.65, 0, 0xd2cec4]),
    ...[...BAYS, 15.62].map((u) => ['E', u - 0.06, u + 0.06, 5.9, 21.12, 0, 0.12, FRAME]),
    ...BAYS.map((u) => ['E', u + 1.47, u + 1.57, 5.9, 21.12, 0, 0.1, FRAME]), ...FLOORS.map((y) => ['E', 0.42, 15.62, y + 2.4, y + 2.49, 0, 0.09, FRAME]),
    // The game's own street lamp has a globe; the avenue has old twin lanterns.
    ['E', 11.35, 12.25, 3.3, 3.36, 1.17, 1.23, 0x24302b], ...[11.2, 12.1].flatMap((u) => [['E', u, u + 0.3, 3.4, 3.8, 1.05, 1.35, 0xd9d8cc], ['E', u - 0.05, u + 0.35, 3.8, 3.9, 1, 1.4, 0x24302b]]),
    ...FLOORS.map((y) => ['E', 0.42, 15.62, y + 0.76, y + 0.84, 0, 0.09, FRAME]), ...FLOORS.slice(1).map((y) => ['E', 0.42, 15.62, y - 0.08, y + 0.03, 0, 0.09, FRAME]),
    ...PANELS.flatMap((row, s) => (row ?? [PALE, 0xd3dadb]).map((col, k) => ['E', BAYS[k] + 0.08, BAYS[k] + 2.96, FLOORS[s] + 0.05, FLOORS[s] + 0.75, 0, 0.05, col])),
  ],
  rounds: [['E', 11.8, 1.2, 0.13, -0.1, 0.7, 0x24302b], ['E', 11.8, 1.2, 0.06, 0.7, 3.7, 0x24302b]],
  floors: [['E', [[0, 0], [LONG, 0], [LONG, DEEP], [0, DEEP]], 4.48, false, 0xc4c0b6]],
  boards: [['E', 6.52, 15.56, 12.04, 12.75, 0.06, 'coloured'], ['A', 0.8, 3.3, 2.45, 2.9, 0.1, 'travel', 0.3], ['A', 0.8, 5.2, 2.95, 4.4, 0.06, 'grid'], ['A', 5.9, 10.4, 2.95, 4.4, 0.06, 'grid'], ['A', 11.3, 15.7, 2.95, 4.4, 0.06, 'grid'], ['A', 3.4, 5.2, 0.1, 2.45, 0.06, 'posters']],
  pictures: { coloured: [560, 44, coloured], travel: [300, 54, travel], grid: [400, 130, grid], posters: [190, 248, posters] },
  glows: [['A', 2.2, 1.2, 2.6, 2.2, 2, 1.1]],
  worn: 0.15,
  street: [['planter', 'E', 1.9, 0.4], ['planter', 'E', 3.5, 0.4]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_27': { 17985: glass } };
