// Πατησίων, the old low house with the grill room beside the church, corner patision-h10. Measured on Mapillary 1400170867062525, 331475405609190, 460245365837115 and 997072207569823 (February 2022).
// The solved places of these photographs lie 4.8 m too far south: they take the corner across the side street for this one. The house is therefore put at the corner of the map, which agrees with the places the camera itself noted.
// The map draws house and garden as one block. Only the north 12.4 m are built: 8 m of house in the ring, and 4.4 m of lean-to made of boxes, since a ring has one height only.
import { BIG, CAFE, ground, says } from './draw.js';

const AT = [40, -4302];
const WALL = 0xa5a7a6, PALE = 0xd6d4cb, NAVY = 0x14161e, TILE = 0x8d7a6c, IRON = 0x2b2a2a;
const cloth = (wide, words) => [Math.round(wide * 120), 36, (g, w, h) => { ground(g, w, h, '#1b1d27'); for (const [text, at, size] of words) says(g, text, w * at, h * 0.54, w * 0.6, 'didot', size, '#e9e8e4', 600); }];
const tiles = (g, w, h) => {
  ground(g, w, h, '#75675c');
  for (let x = 0; x < w; x += 16) (g.fillStyle = '#b39c89'), g.beginPath(), g.arc(x + 8, h * 0.62, 7, Math.PI, 0), g.fill(), (g.fillStyle = '#3f3833'), g.beginPath(), g.arc(x + 8, h * 0.7, 4.5, Math.PI, 0), g.fill();
  (g.fillStyle = '#c9c4b8'), g.fillRect(0, h * 0.74, w, h * 0.26);
};
function wide(g, w, h) {
  ground(g, w, h, '#24211f'); const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#3c3733'), f.addColorStop(1, '#1b1918'), (g.fillStyle = f), g.fillRect(8, 8, w - 16, h - 16);
  (g.fillStyle = '#e0b060'); for (const x of [0.2, 0.46, 0.74]) g.beginPath(), g.arc(w * x, h * 0.24, 4, 0, 7), g.fill();
  (g.fillStyle = '#c3c0bb'), g.fillRect(8, h * 0.56, w - 16, h * 0.4); (g.fillStyle = '#a9a6a1'); for (let y = 0.62; y < 0.94; y += 0.07) g.fillRect(8, h * y, w - 16, 1.5);
  (g.fillStyle = '#1c1b1b'); for (const x of [0, 0.5, 1]) g.fillRect(w * x - 5, 0, 10, h); g.fillRect(0, 0, w, 6);
}
function logo(g, w, h) {
  ground(g, w, h, '#8b8a86'); (g.strokeStyle = g.fillStyle = '#e4e3de'), (g.lineWidth = 5);
  for (const x of [0.2, 0.28, 0.36]) g.beginPath(), g.moveTo(w * x, h * 0.2), g.lineTo(w * x, h * 0.4), g.stroke();
  g.beginPath(), g.moveTo(w * 0.28, h * 0.4), g.lineTo(w * 0.28, h * 0.68), g.moveTo(w * 0.19, h * 0.4), g.lineTo(w * 0.37, h * 0.4), g.stroke();
  g.beginPath(), g.ellipse(w * 0.62, h * 0.46, w * 0.22, h * 0.06, 0, 0, 7), g.fill(), g.beginPath(), g.moveTo(w * 0.8, h * 0.46), g.lineTo(w * 0.93, h * 0.39), g.lineTo(w * 0.93, h * 0.53), g.fill();
  says(g, 'ΜΑΡΤΙΝΗΣ', w / 2, h * 0.79, w * 0.86, 'didot', w * 0.15, '#e4e3de', 600);
}
const steps = 22, wing = Array.from({ length: steps }, (_, k) => ['P', -4.4 + 0.2 * k, -4.2 + 0.2 * k, -0.8, 3.08 + (1.5 * k) / steps, -11, 0, WALL]);
const martinis = {
  name: 'patision-h10 martinis', at: AT, seed: 20550, levels: 1, gf: 4.8, fh: 3, back: 0, first: 9, paint: WALL, slab: [0.12, TILE],
  ring: [[-16.9, -13.9, 1], [0.6, -13, 1], [0.31, -5, 1], [-17.1, -5.6, 0]],
  frames: { N: { wall: 0 }, P: { wall: 1 }, S: { wall: 2 }, X: { wall: 1, from: [-4.4, -11], to: [-4.4, 0] } },
  storeys: {},
  plain: [['N', 0, null, -0.8, 4.8, 0, WALL, 0.3], ['P', 0, null, -0.8, 4.8, 0, WALL], ['S', 0, null, -0.8, 4.8, 0, WALL]],
  panes: [['P', 1.3, 2.5, 0, 2.7, 0.05, BIG, CAFE], ['P', 3.35, 4.7, 0, 2.7, 0.05, BIG, CAFE, 2], ['P', 5.35, 6.7, 0, 2.7, 0.05, BIG, CAFE, 2], ['N', 1, 2.6, 0.1, 2.6, 0.05, BIG, CAFE]],
  boxes: [
    ...wing, ['P', 0.7, 7.3, 4.8, 6.15, -11, -1, WALL],
    ...[[1, 1.28], [2.52, 2.8], [3.05, 3.33], [4.72, 5.32], [6.72, 6.95]].map(([a, z]) => ['P', a, z, -0.8, 2.75, 0, 0.14, PALE]),
    ['P', -4.4, -4.05, -0.8, 3, 0, 0.1, PALE], ['P', 6.98, 7.75, 0.1, 1.4, 0, 0.28, 0xb5b5ac], ['P', 0.9, 7, -0.8, 0.02, 0, 0.4, 0xb9b6ad],
    ...[2.92, 5.02, 7.35, -0.3].map((u) => ['P', u - 0.07, u + 0.07, 2.15, 2.4, 0.14, 0.26, 0x34332f]),
    ['P', -19.4, -4.4, -0.8, 0.4, -0.25, 0, 0xaaa396],
  ],
  rails: [['P', -19.4, -4.42, 0.4, 1.85, -0.12, 'bars', IRON]],
  cloths: [['S', 6.4, 17.4, 4.68, 4.45, 1.5, 0x555962, 0.05], ['P', -4.2, -0.3, 3.15, 1, 0.45, NAVY, 0.28], ['P', 0.65, 2.88, 3.25, 1, 0.5, NAVY, 0.28], ['P', 2.98, 4.88, 3.25, 1, 0.5, NAVY, 0.28], ['P', 5.02, 6.9, 3.25, 1, 0.5, NAVY, 0.28], ['N', 0.7, 2.9, 3.25, 1, 0.5, NAVY, 0.28], ['X', 5, 10.8, 3, 2.8, 0.6, NAVY, 0.3]],
  boards: [
    ['P', -3.75, -0.95, 0.1, 2.5, 0.05, 'wide', 0.12], ['P', -0.05, 0.85, 0.05, 2.3, 0.05, 'logo'],
    ['P', -4.2, -0.3, 2.43, 2.69, 1.1, 'long'], ...[[0.65, 2.88], [2.98, 4.88], [5.02, 6.9]].map(([a, z]) => ['P', a, z, 2.48, 2.74, 1.1, 'name']), ['X', 7, 9.4, 2.12, 2.38, 2.9, 'name'],
    ['P', 0, 8, 4.72, 4.95, 0.16, 'tiles'], ['N', 0, 8, 4.72, 4.95, 0.16, 'tiles'], ['P', 0.7, 7.3, 6.05, 6.28, -0.96, 'tiles'],
  ],
  pictures: { wide: [300, 250, wide], logo: [120, 280, logo], long: cloth(3.9, [['ΜΑΡΤΙΝΗΣ', 0.2, 25], ['από το 1969', 0.72, 21]]), name: cloth(2, [['ΜΑΡΤΙΝΗΣ', 0.5, 27]]), tiles: [640, 22, tiles] },
  glows: [['P', 4, 1.3, 3, 2.6, 1.9, 1]],
  street: [
    ['clear', 'P', 0, 2.5, 2.5, 'tree'], ['mulberry', 'P', 0.4, 2.7, 0.55], ['mulberry', 'P', -7.4, 2.7, 0.5], ['kiosk', 'P', -13, 1.8, 2.6],
    ...[-0.9, 2, 3.2, 7.1].map((u) => ['bollard', 'P', u, 3]),
    ...[-18, -15.5, -13, -10.5, -8].map((u) => ['thicket', 'P', u, -1.6, 0.4]), ['pine', 'P', -8, -8, 0.9], ['cypress', 'P', -15, -8, 1],
  ],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '18_9': { 20550: martinis } };
