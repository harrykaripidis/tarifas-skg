// Εργοτίμου with Ιοφώντος in Παγκράτι: the block of flats on the corner. Measured on Mapillary 1050498075856366, 1392076274619542, 1992429767610627 and 605958307769698 (May 2022),
// and on 1134281567134451, 750326456131195 and 119845930726001 (February 2022) for the side of Εργοτίμου, which cars hid later. See src/world/portrait.js for what the numbers are.
// The corner stands out over the pavement as far as the balconies do: the ring is therefore the ground floor, 1 m inside the outline of the map, and the blind parts above are boxes.
import { BIG, CAFE, DOOR, OFFICE, WINDOW, ground, says } from './draw.js';

const AT = [1322, 410];
const GF = 3.6, FH = 3.1, TOP = GF + 5 * FH;
const PLASTER = 0xd8d0c6, CREAM = 0xd6d2b6, YELLOW = '#d9b51c', IRON = 0xa9a69e, LINEN = 0xb9ad9b;
const up = [0, 1, 2, 3, 4];

const lattice = (back, low, bars) => (g, w, h) => {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, back), f.addColorStop(1, low), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  (g.strokeStyle = 'rgba(140,131,114,.6)'), (g.lineWidth = 1.3), g.beginPath();
  for (let x = -h; x < w + h; x += 17) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x, 0), g.lineTo(x - h, h);
  g.stroke(), (g.fillStyle = '#8a8272'); for (let k = 0; k <= bars; k++) g.fillRect((w - 6) * (k / bars), 0, 6, h);
  g.fillRect(0, 0, w, 5), g.fillRect(0, h - 6, w, 6);
};
const ribs = (col, dark, step) => (g, w, h) => { ground(g, w, h, col), (g.fillStyle = dark); for (let x = 0; x < w; x += step) g.fillRect(x, 0, step * 0.35, h); };
const roller = (g, w, h) => { ground(g, w, h, '#7d8a80'), (g.fillStyle = '#66736a'); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2.5); };
const awning = (g, w, h) => { ground(g, w, h, YELLOW), (g.fillStyle = '#b8960f'), g.fillRect(0, h * 0.9, w, h * 0.1), says(g, 'Κρητικά Προϊόντα', w * 0.6, h * 0.5, w * 0.42, 'brush', h * 0.62, '#f8f1cf'); };
const crete = (g, w, h) => {
  ground(g, w, h, '#e3bd1e'), says(g, 'EATCRETE', w * 0.5, h * 0.55, w * 0.36, 'plain', h * 0.52, '#a3201c', 800);
  // the small print at both ends cannot be read
  (g.fillStyle = '#5d4d12'); for (const x of [0.05, 0.75]) g.fillRect(w * x, h * 0.25, w * 0.19, h * 0.16), g.fillRect(w * (x + 0.02), h * 0.58, w * 0.15, h * 0.16);
};
const street = (name) => (g, w, h) => {
  ground(g, w, h, '#1f4fa0'), (g.strokeStyle = '#e8edf5'), (g.lineWidth = 2), g.strokeRect(3, 3, w - 6, h * 0.66), g.strokeRect(3, h * 0.72, w - 6, h * 0.25);
  says(g, 'ΟΔΟΣ', w / 2, h * 0.2, w * 0.5, 'plain', h * 0.2, '#f2f5fa'), says(g, name, w / 2, h * 0.48, w * 0.88, 'plain', h * 0.24, '#f2f5fa');
};

const cooler = (f, u, y) => [[f, u, u + 0.95, y, y + 0.65, 1, 1.36, 0xd3d0c6], [f, u + 0.4, u + 0.84, y + 0.1, y + 0.55, 1.36, 1.38, 0x6d6c67]];
const house = {
  name: 'ergotimou-h1 corner', at: AT, seed: 15478, levels: 6, gf: GF, fh: FH, back: 0, first: 1, sun: true, paint: 0xc4b094, slab: [0.18, 0xb3aa9b],
  ring: [[-11.6, -12.8, 2], [-5.7, -12, 2], [-3.4, -30.4, 0], [8.81, -28.92, 1], [5.43, -0.41, 1], [-12.78, -2.59, 0]],
  frames: { E: { wall: 3 }, S: { wall: 4 } },
  flats: { rail: 'bars', iron: IRON, cloth: LINEN, stripes: false },
  storeys: {
    3: [[3.8, 'blind'], [10.3, 'flats', { deep: 1 }], [16.8, 'flats', { deep: 1 }], [23.3, 'flats', { deep: 1 }], [28.71, 'blind']],
    4: [[5.7, 'flats', { deep: 1, cloth: 0x2c6b55 }], [18.34, 'blind']],
  },
  plain: [['E', 0, 18.9, -0.8, GF, 0, CREAM], ['E', 18.9, null, -0.8, GF, 0, 0x9a9890], ['S', 0, 5.3, -0.8, GF, 0, 0xb5aa92], ['S', 5.3, null, -0.8, GF, 0, CREAM]],
  panes: [
    ['E', 4.5, 7.1, 0, 2.9, 0.05, BIG, CAFE], ['E', 16.7, 18.7, 0, 2.8, 0.05, DOOR], ['E', 19.8, 22.4, 0, 2.7, 0.05, BIG, OFFICE], ['S', 0.1, 1.2, 0, 2.7, 0.05, DOOR],
    ...up.flatMap((k) => [['E', 0.5, 3.4], ['E', 24.6, 27.5], ['S', 7.9, 10.9], ['S', 14.4, 17.4]].map(([f, a, z]) => [f, a, z, GF + FH * k, GF + FH * (k + 1) - 0.02, 1.04, WINDOW, 0, 1, k + 1])),
  ],
  boxes: [
    ['E', -1, 3.8, GF, TOP + 0.5, 0, 1, PLASTER], ['E', 23.3, 28.7, GF, TOP + 0.5, 0, 1, PLASTER], ['S', 5.7, 18.34, GF, TOP + 0.5, 0, 1, PLASTER],
    ['E', 3.66, 3.78, 0, TOP, 1, 1.1, 0xc9c4b8],
    ['E', 3.95, 4.4, -0.8, GF, 0, 0.12, CREAM], ['E', 7.65, 8.2, -0.8, GF, 0, 0.12, CREAM], ['E', 11.85, 12.55, -0.8, GF, 0, 0.12, CREAM], ['E', 18.95, 19.6, -0.8, GF, 0, 0.12, 0x5f5e5b], ['E', 27.8, 28.7, -0.8, GF, 0, 0.12, 0xa7a59c],
    ['S', 5.3, 6.05, -0.8, GF, 0, 0.12, CREAM], ['S', 11.3, 12.1, -0.8, GF, 0, 0.12, CREAM], ['S', 17.3, 18.34, -0.8, GF, 0, 0.12, CREAM],
    ['E', 11.8, 12.6, 2.95, 3.5, 0.12, 0.45, 0xdad7ce], ['E', 11.88, 12.3, 3, 3.45, 0.45, 0.47, 0x6d6c67], ['E', 22.65, 23.25, 1.5, 2.2, 0, 0.05, 0x4c4e50], ['E', 23.8, 27.7, 2.9, 3.3, 0, 0.2, 0xb8572f],
    ...cooler('E', 0.35, GF + 0.35), ...cooler('E', 1.9, GF + FH + 0.3), ...cooler('S', 9.4, GF + 2 * FH + 0.3),
  ],
  rails: [['E', 3.9, 23.2, TOP + 0.1, 0.9, 0.7, 'bars', IRON]],
  cloths: [
    ...[1, 2, 3, 4].flatMap((k) => [[4, 10.1], [10.5, 16.6], [17, k > 2 ? 20 : 23]].map(([a, z]) => ['E', a, z, GF + FH * k - 0.22, 1.6, 0.95, LINEN])),
    ['E', 0.95, 2.95, GF + 2 * FH - 0.45, 1.1, 0.7, 0xd9d5c8, 1.05], ['S', 8.4, 10.4, GF + FH - 0.45, 1.1, 0.7, 0xd9d5c8, 1.05], ['S', 8.4, 10.4, GF + 2 * FH - 0.45, 1.1, 0.7, 0xd9d5c8, 1.05]],
  boards: [
    ['E', 0.4, 3.9, 0.3, 3, 0.06, 'dark'], ['E', 8.25, 11.8, 0.3, 3, 0.06, 'dark'], ['E', 12.6, 16.4, 0.2, 3, 0.06, 'green'], ['E', 23.9, 27.7, 0, 2.9, 0.06, 'roller'],
    ['S', 6.1, 11.25, 0.4, 3, 0.06, 'dark'], ['S', 12.15, 17.25, 0.4, 3, 0.06, 'dark'], ['S', 1.4, 5.25, 0, 3, 0.06, 'ribs'],
    ['E', -0.6, 3.8, 3.08, 3.55, 1.35, 'awning', 0, 0.3], ['S', 6, 11.3, 3.08, 3.55, 1.35, 'awning', 0, 0.3], ['S', 12.1, 17.6, 3.08, 3.55, 1.35, 'awning', 0, 0.3],
    ['E', 4.42, 7.6, 2.95, 3.45, 0.16, 'crete', 0.1], ['E', -0.85, 0.25, 4.3, 5, 1.03, 'iofontos'], ['S', 18.15, 19.15, 4.3, 5, 1.03, 'ergotimou'],
  ],
  pictures: {
    dark: [500, 262, lattice('#2b2925', '#4a463e', 3)], green: [400, 294, lattice('#6f8a82', '#8ba39a', 3)], ribs: [200, 100, ribs('#6d675d', '#4d4841', 10)], roller: [160, 160, roller],
    awning: [560, 56, awning], crete: [380, 60, crete], iofontos: [150, 95, street('ΙΟΦΩΝΤΟΣ')], ergotimou: [150, 95, street('ΕΡΓΟΤΙΜΟΥ')],
  },
  glows: [['E', 5.8, 1.3, 2.8, 2.4, 1.8, 1]],
  street: [['clear', 'S', 13.2, 4.7, 1.5, 'tree'], ['mulberry', 'S', 5.4, 4.2, 0.65]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '23_28': { 15478: house } };
