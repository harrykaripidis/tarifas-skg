// Αθηνάς, the louvred office block with the bank in its arcade (map house 24214), beside the hotel with the glass canopy. Mapillary 2108943629643774, 1109367707809915, 1542179493684675, 3514085885409297 and 1588323155687900 (December 2025).
// The list of houses calls 24214 the hotel; the photographs put the hotel's arches and canopy on its southern neighbour, 24212, so neither is built here.
// Heights are worked out from one tilted photograph taken across the street: good to about half a metre.
import { BIG, DOOR, OFFICE, SMALL, ground, plate } from './draw.js';

const AT = [-671, -642];
const WHITE = 0xdedad0, MARBLE = 0xcbc2b2, RED = 0x9c4130, YELLOW = '#f2d21c';
const DEEP = 3.7, GF = 7.2, FH = 3.7, LONG = 27.56, BACK = 1;

const louvres = (light, dark, gap) => (g, w, h) => {
  ground(g, w, h, gap); const n = 20, b = w / n;
  for (let k = 0; k < n; k++) { const f = g.createLinearGradient(k * b, 0, (k + 1) * b, 0); f.addColorStop(0, light), f.addColorStop(0.62, dark), (g.fillStyle = f), g.fillRect(k * b, 0, b * 0.64, h); }
  (g.fillStyle = 'rgba(20,18,24,.35)'), g.fillRect(0, 0, w, h * 0.06);
};
const roller = (g, w, h) => { ground(g, w, h, '#6d6a65'); (g.fillStyle = '#4b4845'); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2.5); };
function notice(g, w, h) { // what it says cannot be read, only that it is red on white
  ground(g, w, h, '#f1efea'); (g.fillStyle = '#b5524a'); for (const [y, a] of [[0.2, 0.5], [0.42, 0.75], [0.6, 0.65], [0.78, 0.7]]) for (let k = 0; k < 6; k++) g.fillRect(w * (0.5 - a / 2 + (a * k) / 6), h * y, (w * a) / 8, h * 0.09);
}
function yellow(g, w, h) {
  ground(g, w, h, '#7d8078'); (g.fillStyle = YELLOW), g.fillRect(w * 0.08, h * 0.06, w * 0.84, h * 0.86);
  (g.strokeStyle = '#b9a51c'), (g.lineWidth = w * 0.05), g.beginPath(), g.arc(w * 0.5, h * 0.62, w * 0.2, 0, 7), g.stroke();
}
function pale(g, w, h) { ground(g, w, h, '#4e504e'); (g.fillStyle = '#b9c2bb'), g.fillRect(w * 0.05, h * 0.06, w * 0.9, h * 0.88); (g.fillStyle = 'rgba(255,255,255,.25)'), g.fillRect(w * 0.2, h * 0.06, w * 0.18, h * 0.88); }
function stop(g, w, h) { ground(g, w, h, '#d9772c'); (g.fillStyle = '#eceae4'), g.fillRect(w * 0.08, h * 0.05, w * 0.84, h * 0.9); (g.fillStyle = '#27406e'), g.fillRect(w * 0.16, h * 0.1, w * 0.68, h * 0.16); (g.fillStyle = '#8d8f92'); for (let k = 0; k < 6; k++) g.fillRect(w * 0.18, h * (0.36 + 0.08 * k), w * 0.6, h * 0.025); }

const quarter = LONG / 4;
const office = {
  name: 'athinas-h3 louvres', at: AT, seed: 24214, levels: 5, gf: GF, fh: FH, back: 1, first: 9, paint: WHITE, slab: [0.3, 0xd3cec3],
  ring: [[-11.2, -29.3, 2], [5.2, -26, 1], [-0.3, 1, 1], [-14.9, -1.8, 2], [-11.8, -16.6, 2], [-13.7, -17, 0]],
  frames: { G: { wall: 0 }, N: { wall: 1 }, H: { wall: 2 }, B: { wall: 3 }, C: { wall: 4 }, A: { wall: 1, from: [0, -DEEP], to: [LONG, -DEEP] }, T: { wall: 1, from: [0, -BACK], to: [LONG, -BACK] }, end: { wall: 1, from: [0, 0], to: [0, -DEEP] } },
  storeys: { 0: [[16.76, 'blind']], 1: [[LONG, 'blind']], 2: [[14.85, 'blind']], 3: [[15.1, 'blind']], 4: [[1.98, 'blind']] },
  plain: [['A', 0, null, -0.8, GF, 0, 0xb5aa98], ['end', 0, null, -0.8, GF, 0, 0xbfb8aa], ['G', DEEP, null, -0.8, GF, 0, WHITE], ['H', 0, null, -0.8, GF, 0, WHITE], ['B', 0, null, -0.8, GF, 0, WHITE], ['C', 0, null, -0.8, GF, 0, WHITE]],
  panes: [
    ['N', 8.55, 24.25, 7.4, 9.72, 0.74, BIG, OFFICE, 8, 1], ['T', 0.75, 26.7, 19.7, 21.7, 0.04, BIG, OFFICE, 11, 4], ['T', 0.75, 26.7, 23.2, 25.2, 0.04, BIG, OFFICE, 11, 4],
    ['A', 0.6, 26.9, 3.5, 4.8, 0.05, BIG, OFFICE, 10], ['A', 7.8, 9.2, 0.05, 2.7, 0.05, BIG, OFFICE], ['A', 12.4, 15.4, 0, 2.7, 0.05, DOOR, 0, 2], ['A', 24.9, 26.8, 0.1, 2.7, 0.05, BIG, SMALL],
  ],
  boxes: [
    ...[0.05, 3.65, 7.25, 10.85, 14.5, 18.2, 21.9, 25.6].map((u) => ['N', u, u + 0.75, -0.8, 5.2, -0.75, 0, MARBLE]),
    ['N', 0, LONG, 5.2, GF, -0.4, 0.06, WHITE], ['G', 0, DEEP, 5.2, GF, -0.4, 0, WHITE],
    ['N', 8.3, 24.5, 7.1, 10, 0, 0.7, RED], ['N', 8.2, 24.6, 9.8, 10.05, 0, 0.9, RED], ['N', 8.2, 24.6, 7.05, 7.3, 0, 0.9, RED],
    ...[1, 2, 3].map((k) => ['N', 0, LONG, GF + FH * k - 0.22, GF + FH * k + 0.22, 0, 0.3, 0xd8d3c8]),
    ['N', 0, LONG, 18.52, 19.3, -0.2, 0.06, WHITE],
    ['A', 0, 27.4, 2.75, 3.35, 0, 0.12, 0xcabfa6],
    // The two storeys that stand back have no balconies, as those the game makes would: a block of its own on the roof, far enough forward to hide the game's one.
    // That one is there because nothing may rise more than 5 m above the height the levels give.
    ['T', 0.3, 27.2, 18.2, 25.7, -9, 0, WHITE], ['T', 0.1, 27.4, 25.5, 25.8, -9.2, 0.6, 0xd3cec3],
    ...Array.from({ length: 12 }, (_, k) => ['T', 0.3 + 2.4 * k, 0.75 + 2.4 * k, 18.25, 25.5, 0, 0.28, 0xe6e3da]),
    ['N', 7.95, 8.05, 0, 3.6, 4.82, 4.89, 0x2473bd],
  ],
  floors: [['N', [[0, 0], [LONG, 0], [LONG, -DEEP], [0, -DEEP]], 5.18, false, 0xb9b2a5]],
  street: [['kiosk', 'N', 3.7, 3.7, 2.7], ['mulberry', 'N', 7.3, 4.8, 1], ['mulberry', 'N', 14.1, 4.8, 1.1], ['mulberry', 'N', 20.8, 4.8, 1], ['cabinet', 'N', 14.9, 3.6]],
  boards: [
    ...[0, 1, 2].flatMap((s) => [0, 1, 2, 3].map((k) => ['N', k * quarter, (k + 1) * quarter, GF + FH * s + 0.22, GF + FH * (s + 1) - 0.22, 0.05, k === 0 && s < 2 ? 'brown' : 'fins'])),
    ...[8.9, 12.7, 16.7, 22.5].map((u) => ['N', u, u + 1.25, 7.6, 8.9, 0.78, 'notice']),
    ...[1, 3, 5].map((k) => ['N', 8.65 + 1.9625 * k, 10.4 + 1.9625 * k, 7.5, 9.65, 0.76, 'drawn']),
    ['A', 0.5, 1.9, 2.8, 3.3, 0.15, 'bank', 0.4], ['A', 12.3, 14.5, 2.8, 3.3, 0.15, 'bank', 0.4], ['A', 22, 24.2, 2.8, 3.3, 0.15, 'bank', 0.4],
    ['A', 0.6, 3.4, 0, 2.7, 0.06, 'roller'], ['A', 4, 7.2, 0, 2.7, 0.06, 'roller'], ['A', 9.2, 10.6, 0.1, 2.7, 0.06, 'yellow'], ['A', 16.2, 18.4, 0, 2.7, 0.06, 'roller'], ['A', 19, 21.7, 0.1, 2.7, 0.06, 'pale'], ['A', 22.3, 24.4, 0.1, 2.7, 0.06, 'yellow'],
    ['N', 7.65, 8.35, 2.5, 3.5, 4.93, 'stop'],
  ],
  pictures: {
    fins: [340, 160, louvres('#dedbe0', '#a5a0aa', '#4a4650')], brown: [340, 160, louvres('#b5aca4', '#7f756e', '#38332f')], drawn: [90, 110, (g, w, h) => { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#8f9288'), f.addColorStop(1, '#c4bc9f'), (g.fillStyle = f), g.fillRect(0, 0, w, h); }], notice: [100, 104, notice], roller: [200, 170, roller], yellow: [150, 180, yellow], pale: [180, 170, pale], stop: [80, 114, stop],
    bank: plate(240, 56, YELLOW, [['Piraeus', 0.54, 'plain', 36, '#2b2a26']]),
  },
  glows: [['A', 13.9, 1.4, 3.2, 3, 2.2, 1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '15_24': { 24214: office } };
