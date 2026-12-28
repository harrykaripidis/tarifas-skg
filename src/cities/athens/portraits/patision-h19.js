// The Lidl of Πατησίων, a single house. Measured on Mapillary 1542496752800319, 937500280358253 and 2882057172094137 (all 12 February 2022).
// The map has one ring of 31 m, but the flats stand on its right two thirds only: the ring is cut there, and the low wing on the left is made of boxes.
import { BIG, OFFICE, SMALL, ground, plate, says } from './draw.js';

const AT = [64, -4550];
const PANEL = 0xb4b4c0, JOINT = 0x6d6d78, INNER = 0x74747d, PEACH = 0xd6b48a, SLAB = 0xcfcbc2, GREEN = 0x1c8763;

function louvres(g, w, h) {
  ground(g, w, h, '#2b2927');
  const n = 25, s = h / n;
  for (let k = 0; k < n; k++) (g.fillStyle = '#85807a'), g.fillRect(0, k * s, w, s * 0.42), (g.fillStyle = '#5a5652'), g.fillRect(0, (k + 0.42) * s, w, s * 0.16);
}
function lidl(g, w, h) {
  ground(g, w, h, '#17479a'); const c = w / 2;
  (g.fillStyle = '#d8232a'), g.beginPath(), g.arc(c, c, w * 0.455, 0, 7), g.fill();
  (g.fillStyle = '#ffe600'), g.beginPath(), g.arc(c, c, w * 0.425, 0, 7), g.fill();
  // drawn by hand: no face of the game has letters as heavy as these
  const y0 = h * 0.41, y1 = h * 0.58, bar = (x, y, a, b) => g.fillRect(w * x, y, w * a, b);
  g.fillStyle = '#17479a';
  for (const x of [0.13, 0.735]) bar(x, y0, 0.11, h * 0.035), bar(x + 0.025, y0, 0.06, y1 - y0), bar(x, y1 - h * 0.045, 0.165, h * 0.045), bar(x + 0.13, y1 - h * 0.08, 0.035, h * 0.08);
  bar(0.52, y0, 0.1, h * 0.17), g.beginPath(), g.ellipse(w * 0.61, (y0 + y1) / 2, w * 0.095, h * 0.085, 0, -Math.PI / 2, Math.PI / 2), g.fill();
  (g.fillStyle = '#ffe600'), g.beginPath(), g.ellipse(w * 0.605, (y0 + y1) / 2, w * 0.04, h * 0.05, 0, -Math.PI / 2, Math.PI / 2), g.fill();
  (g.fillStyle = '#d8232a'), g.beginPath(), g.arc(w * 0.41, h * 0.34, w * 0.045, 0, 7), g.fill();
  g.save(), g.translate(w * 0.41, h * 0.5), g.rotate(Math.PI / 4), g.fillRect(-w * 0.055, -w * 0.055, w * 0.11, w * 0.11), g.restore();
}
function offers(g, w, h) {
  ground(g, w, h, '#e9e6dc'), (g.fillStyle = '#c8322c'), g.fillRect(0, 0, w, h * 0.16);
  for (let k = 0; k < 9; k++) (g.fillStyle = ['#d8b53a', '#8a4a3a', '#5d86a8', '#6c9a58'][(k * 3) % 4]), g.fillRect(w * (0.07 + 0.31 * (k % 3)), h * (0.22 + 0.26 * Math.floor(k / 3)), w * 0.25, h * 0.2);
}
const pillars = [[-9.8, -9], [-0.85, -0.02], [6.6, 7.4], [14.1, 14.9], [20.85, 21.67]];

const house = {
  name: 'patision-h19 lidl', at: AT, seed: 17704, levels: 4, gf: 7.8, fh: 3.05, back: 0, first: 1, sun: true, paint: PEACH, slab: [0.24, SLAB],
  flats: { rail: 'bars', iron: 0xc9c6be, cloth: false },
  ring: [[18.95, -12.5, 2], [18.4, 8.4, 0], [0, 8.1, 1], [0.76, -13.58, 0]],
  frames: { N: { wall: 2 }, A: { wall: 2, from: [0, -3], to: [21.69, -3] }, left: { wall: 2, from: [0, 0], to: [0, -3] }, right: { wall: 2, from: [21.69, -3], to: [21.69, 0] } },
  storeys: { 2: [[0.6, 'blind'], [14.2, 'flats'], [20.8, 'flats'], [21.69, 'blind']] },
  plain: [['N', 0, null, 3.67, 7.8, 0, PANEL], ['A', 0, null, -0.8, 3.7, 0, INNER], ['left', 0, null, -0.8, 3.7, 0, INNER], ['right', 0, null, -0.8, 3.7, 0, INNER]],
  panes: [['A', 1.2, 5.8, 0, 2.6, 0.05, BIG, OFFICE, 3], ['A', 7.7, 13.8, 0, 2.6, 0.05, BIG, OFFICE, 4], ['A', 17.8, 21, 0, 2.7, 0.05, BIG, SMALL, 2]],
  boxes: [
    ['N', -9.8, -0.02, 3.67, 7.8, -18, 0, PANEL], ['N', -9.8, -0.02, -0.8, 3.7, -18, -3, INNER],
    ...pillars.map(([a, z]) => ['N', a, z, -0.8, 3.67, -0.8, 0, PANEL]),
    ...pillars.flatMap(([a, z]) => [0.9, 1.85, 2.8].map((y) => ['N', a, z, y, y + 0.03, 0, 0.012, JOINT])),
    ...[-5.7, -1.5, 3.1, 7.2, 11.3, 15.4].flatMap((u) => [['N', u, u + 0.03, 3.67, 4.5, 0, 0.012, JOINT], ['N', u, u + 0.03, 7.15, 7.8, 0, 0.012, JOINT]]),
    ...[4.5, 5.4, 6.3, 7.15].map((y) => ['N', -9.8, 1.1, y, y + 0.03, 0, 0.014, JOINT]), ...[-5.7, -1.5].map((u) => ['N', u, u + 0.03, 4.53, 7.15, 0, 0.012, JOINT]),
    ['N', 9.4, 12, 4.5, 7.15, 0, 0.28, 0x17479a], ['A', 1.1, 5.9, 2.6, 2.75, 0, 0.1, 0x2c2c30], ['A', 7.6, 13.9, 2.6, 2.75, 0, 0.1, 0x2c2c30],
    // the neighbour's ring leans in here, and its brick would show inside the arcade
    ['N', 21.2, 21.67, -0.8, 3.67, -3, -0.8, INNER],
    ['N', 0, 21.69, 16.95, 17.15, 0, 0.9, SLAB],
  ],
  floors: [['N', [[0, 0], [21.69, 0], [21.69, -3], [0, -3]], 3.66, false, 0x77757c]],
  cloths: [
    ['N', 7, 13.9, 10.6, 1.9, 1.7, GREEN], ['N', 0.8, 5.4, 10.6, 1.4, 0.4, 0x2c6650],
    ['N', 0.8, 6, 13.65, 1.4, 0.5, 0xbdb8ae], ['N', 6.8, 13.9, 13.65, 1.5, 0.5, GREEN], ['N', 14.5, 20.6, 13.65, 1.5, 0.6, 0x24745a],
    ['N', 0.8, 5.6, 16.7, 1.4, 0.4, 0x6b5a4c], ['N', 14.5, 17.6, 16.7, 1.4, 0.5, 0xc7a872],
  ],
  boards: [
    ...[[1.2, 5.3], [5.3, 9.4], [12, 16], [16, 20]].map(([a, z]) => ['N', a, z, 4.53, 7.13, 0.05, 'louvres']),
    ['N', 9.42, 11.98, 4.52, 7.13, 0.3, 'lidl', 0.8], ['A', 6.1, 7.2, 0.7, 2, 0.06, 'offers'], ['A', 11.1, 12, 1, 1.9, 0.1, 'green'],
    ['N', -8.6, -1.2, 0, 3, -2.94, 'shutter'],
  ],
  pictures: { shutter: [64, 240, (g, w, h) => { ground(g, w, h, '#6b6c70'); (g.fillStyle = '#4b4c50'); for (let y = 3; y < h; y += 9) g.fillRect(0, y, w, 3); }], louvres: [64, 300, louvres], lidl: [300, 306, lidl], offers: [120, 140, offers], green: plate(80, 80, '#6fae3c', [['~~~', 0.35, 'plain', 26, '#eef2e2'], ['~~~~', 0.65, 'plain', 22, '#eef2e2']]) },
  glows: [['A', 3.5, 1.2, 3, 2.6, 2, 1.2], ['A', 10.7, 1.2, 4, 2.6, 2, 1.2]],
  street: [
    ['clear', 'N', -5, 1.5, 6, 'stuff'], ['clear', 'N', 5, 1.5, 6, 'stuff'], ['clear', 'N', 16, 1.5, 6, 'stuff'],
    ...[2.9, 6.5, 14.2, 19.8].map((u) => ['mulberry', 'N', u, 1.3, 1]),
  ],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '18_8': { 17704: house } };
