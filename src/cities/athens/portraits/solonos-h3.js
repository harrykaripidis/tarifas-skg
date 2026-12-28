// Σόλωνος, the block of flats over the «Green» shirt shop (19_26/21898). Measured on Mapillary 318937350176020 and 295215316123822 (April 2022).
// The bronze frame with the glass wedge that the order speaks of is the next house to the right (19_26/21904 in the map), not this one.
// The straightened sheet shows this wall 1.4 times too small, since the camera stood farther off than its position says: the metres here are scaled so that the house fills its 13 m.
import { BIG, CLOTHES, SMALL, ground, says } from './draw.js';

const AT = [367, -234];
const GF = 4.15, FH = 3.2, W = 12.96;
const WALL = 0xeae0cb, MARBLE = 0xe2d8c3, PIER = 0xece3d0, SLAB = 0xbdb7aa, IRON = 0x8f8f8c;

/** Brown roller shutter in its pale surround; open: how much of the foot stays uncovered. */
const shutter = (open) => (g, w, h) => {
  ground(g, w, h, '#dedad0'); const b = w * 0.07, low = h * (1 - open);
  (g.fillStyle = '#2b3036'), g.fillRect(b, b, w - 2 * b, h - b);
  (g.fillStyle = '#51433b'), g.fillRect(b, b, w - 2 * b, low - b);
  (g.fillStyle = '#3a2f2a'); for (let y = b; y < low; y += 5) g.fillRect(b, y, w - 2 * b, 1.6);
  if (open) (g.fillStyle = '#d5d2ca'), g.fillRect(w / 2 - 3, low, 6, h - low), g.fillRect(b, low, 4, h - low), g.fillRect(w - b - 4, low, 4, h - low);
};
function gate(g, w, h) {
  ground(g, w, h, '#17181a'); (g.fillStyle = '#2c3134'), g.fillRect(w * 0.04, h * 0.03, w * 0.92, h * 0.15), g.fillRect(w * 0.06, h * 0.21, w * 0.41, h * 0.76), g.fillRect(w * 0.53, h * 0.21, w * 0.41, h * 0.76);
  (g.fillStyle = '#0d0e0f'); for (let x = w * 0.06; x < w * 0.95; x += w * 0.052) g.fillRect(x, h * 0.03, 3, h * 0.94);
  (g.fillStyle = '#0d0e0f'), g.fillRect(0, h * 0.55, w, 5), g.fillRect(w * 0.48, h * 0.18, w * 0.04, h);
  (g.fillStyle = '#8d8a80'), g.fillRect(w * 0.44, h * 0.56, 4, h * 0.12), g.fillRect(w * 0.55, h * 0.56, 4, h * 0.12);
}
function black(g, w, h) { ground(g, w, h, '#1b1c1e'); (g.fillStyle = '#8b8d8e'); for (let y = 0; y < 2; y++) for (let x = 0; x < 3; x++) g.fillRect(w * (0.3 + 0.15 * x), h * (0.27 + 0.05 * y), w * 0.09, h * 0.03); }
function pitch(g, w, h) {
  ground(g, w, h, '#1f2a22'); const f = g.createRadialGradient(w / 2, h * 0.55, 4, w / 2, h * 0.55, w * 0.46); f.addColorStop(0, '#6fd23c'), f.addColorStop(0.7, '#3c9a2a'), f.addColorStop(1, '#1f3a22');
  (g.fillStyle = f), g.beginPath(), g.ellipse(w / 2, h * 0.56, w * 0.44, h * 0.36, 0, 0, 7), g.fill();
  (g.strokeStyle = 'rgba(235,250,225,.55)'), (g.lineWidth = 2), g.beginPath(), g.ellipse(w / 2, h * 0.56, w * 0.3, h * 0.2, 0, 0, 7), g.stroke();
}
function green(g, w, h) {
  ground(g, w, h, '#121314'); (g.fillStyle = '#b9b49f'), g.beginPath(), g.ellipse(w / 2, h * 0.17, w * 0.02, h * 0.07, 0, 0, 7), g.fill();
  says(g, 'G R E E N', w / 2, h * 0.5, w * 0.5, 'plain', h * 0.32, '#eeece4'), says(g, 'the SHIRT', w / 2, h * 0.79, w * 0.3, 'plain', h * 0.16, '#cfccc2', 400);
}
function mosaic(g, w, h) { // the small tile figure on the pier, which people know the door by
  ground(g, w, h, '#ece3d0'); const s = w / 9, rows = ['..b...b..', '...b.b...', '..bbbbb..', '.bbrbrbb.', 'bbbbbbbbb', 'b.bbbbb.b', 'b.r...r.b', '...r.r...'];
  rows.forEach((r, y) => [...r].forEach((c, x) => { if (c !== '.') (g.fillStyle = c === 'b' ? '#2b3a5e' : '#b8372f'), g.fillRect(x * s, y * s, s - 1, s - 1); }));
}

const HOLES = [[1.65, 3, true], [4.3, 5.85, false], [7.05, 8.65, false], [9.9, 11.45, true]];
const floor = (k) => GF + FH * k;
const upper = [0, 1, 2];
const green21898 = {
  name: 'solonos-h3 green shirt', at: AT, seed: 21898, levels: 7, gf: GF, fh: FH, back: 3, first: 1, sun: true, paint: WALL, slab: [0.2, SLAB],
  ring: [[-3.3, -5.5, 1], [3.7, 5.4, 0], [-12.6, 16.1, 2], [-13.7, 14.4, 2], [-15.6, 15.6, 2], [-19.9, 9.1, 2], [-17.1, 7.3, 2], [-18.8, 4.7, 0]],
  frames: { N: { wall: 0 }, L: { wall: 0, from: [0.8, 0], to: [0.8, 1.05] }, R: { wall: 0, from: [12.1, 1.05], to: [12.1, 0] } },
  storeys: { 0: [[W, 'blind']] },
  flats: { rail: 'bars', iron: IRON, cloth: 0xc9c2b0 },
  worn: { N: 0.12 },
  plain: [['N', 0, null, -0.8, GF, 0, MARBLE]],
  panes: [['N', 0.8, 3.55, 0.12, 2.4, 0.05, BIG, SMALL], ['N', 9.42, 10.28, 0.05, 3.1, 0.05, BIG, CLOTHES], ['N', 10.36, 12.5, 0.12, 3.1, 0.05, BIG, CLOTHES]],
  boxes: [
    ['N', 0, 0.72, -0.8, 3.75, 0, 0.12, PIER], ['N', 3.6, 4.35, -0.8, 3.75, 0, 0.12, PIER], ['N', 8.65, 9.36, -0.8, 3.75, 0, 0.12, PIER], ['N', 12.55, W, -0.8, 3.75, 0, 0.12, PIER],
    ['N', 4.35, 8.65, 3.15, 3.75, 0, 0.12, PIER], ['N', 0.72, 3.6, 3.15, 3.75, 0, 0.12, PIER],
    ['N', 4.35, 8.65, -0.8, 0.14, 0, 0.45, 0xbab4a7], ['N', 4.35, 8.65, 0.14, 0.28, 0, 0.2, 0xc4beb1],
    ['N', 10.28, 10.36, 0, 3.1, 0, 0.1, 0x1b1c1d],
    ...upper.map((k) => ['N', 0.8, 12.1, floor(k) - 0.2, floor(k), 0, 1.05, SLAB]),
    ['N', 0, W, floor(3) - 0.2, floor(3) + 0.02, 0, 0.7, SLAB],
    ...[[3.25, floor(1) - 0.85], [6.05, floor(1) - 0.85], [8.75, floor(0) + 0.05], [11.55, floor(1) + 0.05]].map(([u, y]) => ['N', u, u + 0.75, y, y + 0.52, 0, 0.3, 0xd9d8d2]),
    ['N', 0.3, 0.4, 3.75, floor(3) - 0.2, 0, 0.1, 0xb5afa2],
  ],
  rails: upper.flatMap((k) => [['N', 0.8, 12.1, floor(k), 0.95, 1, 'bars', IRON], ['L', 0, 1.05, floor(k), 0.95, 0, 'bars', IRON], ['R', 0, 1.05, floor(k), 0.95, 0, 'bars', IRON]]),
  boards: [
    ...upper.flatMap((k) => HOLES.map(([a, z, door], n) => ['N', a, z, floor(k) + (door ? 0.02 : 0.85), floor(k) + 2.4, 0.05, k === 1 && n < 2 ? (door ? 'ajar' : 'half') : door ? 'tall' : 'short'])),
    ['N', 0.8, 3.55, 2.42, 3.12, 0.1, 'pitch', 0.35], ['N', 9.4, 12.52, 3.14, 3.98, 0.16, 'green', 0.3],
    ['N', 5.65, 7.4, 0.28, 2.75, 0.06, 'gate'], ['N', 4.5, 5.2, 0.28, 2.05, 0.06, 'black'], ['N', 3.75, 4.2, 1.15, 1.55, 0.14, 'mosaic'], ['N', 8.72, 9.24, 1.75, 2.15, 0.14, 'plaque'],
  ],
  pictures: {
    tall: [110, 180, shutter(0)], short: [120, 120, shutter(0)], ajar: [110, 180, shutter(0.55)], half: [120, 120, shutter(0.4)],
    gate: [190, 268, gate], black: [80, 200, black], pitch: [300, 76, pitch], green: [390, 105, green], mosaic: [72, 64, mosaic],
    plaque: [60, 46, (g, w, h) => { ground(g, w, h, '#8f8d87'); (g.fillStyle = '#c9c6bd'); for (const y of [0.25, 0.45, 0.65]) g.fillRect(w * 0.15, h * y, w * 0.7, 3); }],
  },
  street: [1.2, 3.9, 6, 8.2, 11].map((u) => ['bollard', 'N', u, 2]),
  glows: [['N', 11, 1.2, 2.8, 2.4, 1.9, 1.2]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '19_26': { 21898: green21898 } };
