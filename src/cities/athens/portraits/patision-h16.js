// Low bakery house on the corner of Πατησίων, patision-h16. Measured on Mapillary 204406748583367, 5238889879511874, 200855549040107, 192466989829073, 5351179428250736 and 766483321136002 (July 2022).
// The photographs place the house about a metre further back than the map does: what was measured is moved along with the corner, so that the wall stays in line with its neighbours.
import { BAKERY, BIG, DOOR, ground, says } from './draw.js';

const AT = [8, -3300];
const OCHRE = 0xc8ac7e, SAND = 0xcdb68f, CREAM = 0xd9cfb8, WOOD = 0x74452e, IRON = 0x4a4642, EAVE = 0x9c8a72;

const wash = (g, x, y, w, h, a, b) => { const f = g.createLinearGradient(x, y, x, y + h); f.addColorStop(0, a), f.addColorStop(1, b), (g.fillStyle = f), g.fillRect(x, y, w, h); };
const scribble = (g, x, y, w, col, lw) => { (g.strokeStyle = col), (g.lineWidth = lw), g.beginPath(), g.moveTo(x, y); for (let k = 1; k <= 14; k++) g.lineTo(x + (w * k) / 14, y + (k % 2 ? -lw : lw)); g.stroke(); };

const fascia = (long) => (g, w, h) => {
  ground(g, w, h, '#1b1718');
  const m = long ? w * 0.5 : w * 0.6;
  says(g, 'Φούρνος', long ? w * 0.34 : w * 0.44, h * (long ? 0.42 : 0.3), w * (long ? 0.17 : 0.3), 'brush', h * (long ? 0.42 : 0.34), '#e9e2d6');
  says(g, 'της', long ? w * 0.445 : w * 0.34, h * (long ? 0.62 : 0.62), w * 0.08, 'brush', h * 0.28, '#e9e2d6');
  says(g, 'Κυρά Φροσύνης', long ? w * 0.605 : m + w * 0.06, h * (long ? 0.5 : 0.62), w * (long ? 0.28 : 0.46), 'slab', h * (long ? 0.42 : 0.3), '#f3efe6', 800);
  scribble(g, w * 0.6, h * 0.84, w * 0.12, '#a9a196', 2);
  for (const [x, col] of long ? [[0.05, '#8a4a2a'], [0.09, '#6b2f1f'], [0.14, '#a3281c'], [0.8, '#b52a1c'], [0.83, '#a3281c'], [0.9, '#b98544'], [0.94, '#c99a58']] : [[0.06, '#5d4a35'], [0.13, '#75603f'], [0.88, '#7a3a22'], [0.94, '#94683a']]) (g.fillStyle = col), g.beginPath(), g.ellipse(w * x, h * 0.5, h * 0.24, h * 0.17, x * 9, 0, 7), g.fill();
};
const stripes = (g, w, h) => { ground(g, w, h, '#d3d0ca'); (g.fillStyle = '#1c1a20'); for (let k = 0; k < 17; k++) g.fillRect((w * k) / 17, 0, w / 34, h); };

function exchange(g, w, h) {
  const m = w / 4.3, Y = (y) => h - y * m;
  ground(g, w, h, '#cdb68f'), (g.strokeStyle = '#b59564'), (g.lineWidth = 3);
  for (const r of [0.12, 0.26, 0.4]) g.beginPath(), g.ellipse(m * 2.15, Y(3.1), m * 1.72, m * (0.95 + r), 0, Math.PI, 0), g.stroke();
  (g.fillStyle = '#16141c'), g.beginPath(), g.ellipse(m * 2.15, Y(3.1), m * 1.7, m * 0.95, 0, Math.PI, 0), g.fill();
  (g.fillStyle = '#26235e'), g.fillRect(m * 0.45, Y(3.35), m * 3.4, m * 3.25); (g.fillStyle = '#191744'); for (let y = Y(3.3); y < Y(0.12); y += 9) g.fillRect(m * 0.45, y, m * 3.4, 3);
  (g.fillStyle = '#c9c2b4'), g.fillRect(m * 0.45, Y(0.1), m * 3.4, m * 0.1);
  for (let k = 0; k < 5; k++) scribble(g, m * 1.8, Y(1.15 - 0.11 * k), m * 0.7, k % 2 ? '#d98b4a' : '#d8d2cc', 3);
  for (const [x, text, top] of [[0.02, 'ΣΥΝΑΛΛΑΓΜΑ', 3.3], [3.87, 'CHANGE', 4.6]]) {
    (g.fillStyle = '#1f1c5a'), g.fillRect(m * x, Y(top), m * 0.4, m * top);
    [...text].forEach((c, k) => says(g, c, m * (x + 0.2), Y(2.35 - 0.21 * k), m * 0.3, 'plain', m * 0.17, '#e8e6f0'));
  }
  (g.fillStyle = '#e8d9a0'), g.fillRect(m * 3.95, Y(4.4), m * 0.24, m * 0.28), (g.fillStyle = '#d9772f'), g.fillRect(m * 3.95, Y(2.75), m * 0.24, m * 0.14);
}
function portal(g, w, h) {
  const m = w / 2.5, Y = (y) => h - y * m;
  ground(g, w, h, '#cdb68f'); wash(g, 0, Y(3.95), w, m * 3.95, '#d8d6d0', '#b9b9b8');
  (g.fillStyle = '#d8d6d0'), g.beginPath(), g.moveTo(0, Y(3.9)), g.lineTo(0, Y(4.15)), g.lineTo(w / 2, Y(4.5)), g.lineTo(w, Y(4.15)), g.lineTo(w, Y(3.9)), g.fill();
  (g.strokeStyle = '#8f8c86'), (g.lineWidth = 4), g.beginPath(), g.moveTo(0, Y(4.1)), g.lineTo(w / 2, Y(4.44)), g.lineTo(w, Y(4.1)), g.stroke();
  (g.fillStyle = '#55585c'), g.beginPath(), g.moveTo(m * 1.05, Y(4.15)), g.lineTo(m * 1.45, Y(4.15)), g.lineTo(m * 1.36, Y(3.7)), g.lineTo(m * 1.14, Y(3.7)), g.fill();
  (g.fillStyle = '#8c8a86'), g.fillRect(m * 0.4, Y(3.5), m * 1.7, m * 3.4), (g.fillStyle = '#2b2d2e'), g.fillRect(m * 0.5, Y(3.42), m * 1.5, m * 3.2);
  (g.fillStyle = '#77776f'), g.fillRect(m * 0.5, Y(2.75), m * 1.5, 6), g.fillRect(m * 0.5, Y(0.75), m * 1.5, m * 0.55), g.fillRect(m * 1.21, Y(3.42), m * 0.08, m * 3.2);
  (g.strokeStyle = '#85857c'), (g.lineWidth = 3), g.beginPath(); for (let k = 1; k < 12; k++) g.moveTo(m * (0.5 + k * 0.125), Y(3.42)), g.lineTo(m * (0.5 + k * 0.125), Y(0.75)); g.stroke();
  for (const x of [0.86, 1.64]) for (const y of [1.75, 3.08]) g.beginPath(), g.arc(m * x, Y(y), m * 0.17, 0, 7), g.stroke();
  (g.fillStyle = '#c9c7c1'), g.fillRect(m * 0.3, Y(0.12), m * 1.9, m * 0.12);
}
/** A tall window shut with grey boards, in its cream surround with ears and a keystone. */
const shut = (wide) => (g, w, h) => {
  const m = w / wide; ground(g, w, h, '#d9d2c0');
  (g.fillStyle = '#c3b99f'), g.fillRect(0, 0, w, m * 0.06), g.fillRect(m * 0.27, m * 0.42, w - m * 0.54, h), wash(g, m * 0.32, m * 0.48, w - m * 0.64, h, '#77777a', '#8d8c8d');
  (g.fillStyle = '#66666a'), g.fillRect(w / 2 - 2, m * 0.48, 3, h), g.fillRect(m * 0.32, h * 0.52, w - m * 0.64, 3);
  (g.fillStyle = '#b0a68e'), g.fillRect(w / 2 - m * 0.1, 0, m * 0.2, m * 0.4);
};
function bay(g, w, h) {
  const m = w / 3.4; ground(g, w, h, '#cdbd98'); (g.fillStyle = '#ddd6c5'), g.fillRect(0, 0, w, m * 0.5);
  (g.fillStyle = '#b5a98d'); for (let x = 4; x < w; x += 14) g.fillRect(x, m * 0.06, 7, m * 0.12); g.fillRect(0, m * 0.46, w, 4);
  for (const [a, z] of [[0.45, 0.95], [1.25, 2.15], [2.45, 2.95]]) wash(g, m * a, m * 0.75, m * (z - a), h, '#737377', '#8b8a8c');
  for (const x of [0.25, 1.1, 2.3, 3.15]) { wash(g, m * (x - 0.13), m * 0.95, m * 0.26, h, '#dcd6c8', '#c6bfae'), (g.fillStyle = '#e4dfd2'), g.fillRect(m * (x - 0.2), m * 0.75, m * 0.4, m * 0.24); (g.fillStyle = '#a9a18e'); for (const d of [-0.06, 0, 0.06]) g.fillRect(m * (x + d) - 1, m * 1.02, 2, h); }
}
const banner = (back, ink, blot) => (g, w, h) => {
  wash(g, 0, 0, w, h, back[0], back[1]);
  for (let k = 0; k < 26; k++) (g.fillStyle = blot[k % blot.length]), g.beginPath(), g.ellipse(w * ((k * 0.381) % 1), h * (k % 2 ? 0.08 + 0.02 * (k % 5) : 0.84 + 0.02 * (k % 6)), 9, 6, k, 0, 7), g.fill();
  says(g, 'διαδρομές', w * 0.5, h * 0.48, w * 0.84, 'brush', h * 0.32, ink), scribble(g, w * 0.2, h * 0.72, w * 0.6, ink, 2);
};
function flag(g, w, h) { ground(g, w, h, '#d9c9b4'), wash(g, w * 0.08, h * 0.05, w * 0.84, h * 0.88, '#a83a30', '#8c2c28'); (g.strokeStyle = '#e3c79a'), (g.lineWidth = 5), g.beginPath(), g.arc(w / 2, h * 0.24, w * 0.24, 0, 7), g.stroke(); for (let k = 0; k < 7; k++) scribble(g, w * 0.32, h * (0.45 + 0.065 * k), w * 0.36, '#ecd9bd', 4); }
function rites(g, w, h) {
  ground(g, w, h, '#a3201f'), (g.fillStyle = '#e3bd3a'), g.fillRect(w * 0.02, h * 0.1, w * 0.13, h * 0.5);
  says(g, 'ΤΕΛΕΤΑΙ', w * 0.52, h * 0.34, w * 0.66, 'slab', h * 0.42, '#f0c93c'), scribble(g, w * 0.2, h * 0.7, w * 0.62, '#f0c93c', 4), scribble(g, w * 0.08, h * 0.88, w * 0.8, '#efe6da', 3);
}
function vent(g, w, h) { ground(g, w, h, '#2a2422'), (g.fillStyle = '#cfc8b8'), g.fillRect(0, 0, w * 0.26, h), (g.fillStyle = '#1b1a1a'), g.beginPath(), g.arc(w * 0.13, h * 0.5, h * 0.27, 0, 7), g.fill(), (g.fillStyle = '#4a3a34'), g.fillRect(w * 0.55, h * 0.1, w * 0.2, h * 0.8); }

const arc = ['C1', 'C2', 'C3'];
const balcony = (f, a, z) => [[f, a, z, 4.72, 4.95, 0, 0.95, SAND], [f, a + 0.35, a + 0.65, 4.4, 4.72, 0, 0.6, SAND], [f, z - 0.65, z - 0.35, 4.4, 4.72, 0, 0.6, SAND]];
const cooler = (f, u, y) => [f, u, u + 0.85, y, y + 0.6, 0.05, 0.4, 0xcfccc4];
const ends = [['N', 2, 0.1], ['N', 2, 10.8], ...[3.8, 7.2, 12.6, 16, 18.6, 22].map((u) => ['Z', 6, u])];
const house = {
  name: 'patision-h16 bakery', at: AT, seed: 23144, levels: 2, gf: 4.9, fh: 4.4, back: 0, first: 1, paint: OCHRE, slab: [0.2, SAND],
  ring: [[24.7, 3.8, 0], [22.9, 16.1, 0], [-1.7, 12.4, 1], [-0.03, 0.99, 1], [0.154, 0.558, 1], [0.528, 0.282, 1], [0.99, 0.234, 1]],
  // Frames count along the wall itself, so on wall 2 they begin 0.9 after N does.
  // N counts from where the corner would be if it were not round, as the photographs were measured
  frames: { N: { wall: 2, from: [-0.9, 0], to: [11.53, 0] }, C1: { wall: 3 }, C2: { wall: 4 }, C3: { wall: 5 }, Z: { wall: 6 }, L: { wall: 2, from: [3, 1], to: [5.6, 1.6] }, R: { wall: 2, from: [5.6, 1.6], to: [8.05, 1] },
    P: { wall: 6, from: [14.8, 1], to: [17, 1.7] }, Q: { wall: 6, from: [17, 1.7], to: [19.2, 1] }, F: { wall: 2, from: [0.15, 0.15], to: [0.15, 1.2] }, G: { wall: 2, from: [0.19, 1.2], to: [0.19, 0.15] },
    ...Object.fromEntries(ends.map(([, wall, u], k) => [`end${k}`, { wall, from: [u, 0], to: [u, 0.9] }])) },
  storeys: { 2: [[11.53, 'blind']], 3: [[0.47, 'blind', { tint: CREAM }]], 4: [[0.47, 'blind', { tint: CREAM }]], 5: [[0.47, 'blind', { tint: CREAM }]], 6: [[24, 'blind']] },
  worn: 0.35,
  plain: [['N', 0.9, null, -0.8, 4.9, 0, SAND], ...arc.map((f) => [f, 0, null, -0.8, 4.9, 0, SAND]), ['Z', 0, null, -0.8, 4.9, 0, SAND]],
  panes: [['N', 1.1, 1.95, 0.05, 2.9, 0.05, DOOR], ['N', 2.1, 4.1, 0.55, 2.95, 0.05, BIG, BAKERY], ['Z', 16.5, 19.1, 0.45, 3.3, 0.05, BIG, BAKERY], ['Z', 20, 23.7, 0.45, 3.3, 0.05, BIG, BAKERY, 2]],
  boxes: [
    ['N', 2.05, 4.15, 0, 0.55, 0, 0.1, WOOD], ['N', 1, 1.1, 0, 3.3, 0, 0.1, WOOD], ['N', 1.95, 2.1, 0, 3.3, 0, 0.1, WOOD], ['N', 4.1, 4.2, 0, 3.3, 0, 0.1, WOOD], ['N', 1.1, 4.1, 2.95, 3.3, 0, 0.09, WOOD],
    ['Z', 16.4, 19.2, 0, 0.45, 0, 0.1, WOOD], ['Z', 19.9, 23.8, 0, 0.45, 0, 0.1, WOOD], ...[16.4, 19.1, 19.9, 23.7].map((u) => ['Z', u, u + 0.1, 0.45, 3.35, 0, 0.1, WOOD]),
    ['Z', 19.25, 19.85, -0.8, 0.5, 0, 0.14, SAND],
    ['Z', 0, 24, 4.4, 4.6, 0, 0.12, CREAM], ['N', 0.9, 12.43, 4.41, 4.59, 0, 0.12, CREAM], ['Z', 0, 24, 8.75, 9.2, 0, 0.07, CREAM], ['N', 0.9, 12.43, 8.76, 9.19, 0, 0.07, CREAM],
    ['Z', 0, 24, 9.2, 9.42, -0.2, 0.95, EAVE], ['N', 0.9, 12.43, 9.2, 9.42, -0.2, 0.95, EAVE],
    ...balcony('N', 1, 11.7), ...balcony('Z', 3.8, 7.2), ...balcony('Z', 12.6, 16), ...balcony('Z', 18.6, 22),
    ['Z', 16.05, 16.17, 0, 9.2, 0, 0.14, SAND], ['N', 11.9, 12.02, 0, 9.2, 0, 0.14, 0xb9ab92],
    cooler('Z', 13.1, 3.75), cooler('Z', 14.1, 3.75), cooler('Z', 14.9, 2.3), cooler('N', 8.1, 2.75), ['Z', 5.95, 6.95, 0.9, 1.75, 0, 0.06, 0xc9c2b0],
    ['Z', 8, 8.9, 9.3, 10.9, -3.8, -3, 0xa06a50], ['Z', 15.4, 16.4, 9.3, 10.9, -3.8, -3, 0xa06a50],
  ],
  rounds: [['Z', 24, -0.9, 1.85, 9.2, 9.42, EAVE, 0, 90], ['Z', 24, -0.9, 1.02, 4.4, 4.6, CREAM, 0, 90], ['Z', 24, -0.9, 0.97, 8.75, 9.2, CREAM, 0, 90],
    ['N', 6.5, -6.8, 7.3, 4.95, 9.2, SAND, -21, 21], ['N', 6.5, -6.8, 8.2, 9.21, 9.43, EAVE, -20, 20]],
  rails: [['N', 1, 11.7, 4.95, 0.95, 0.9, 'ornate', 0x8b8880], ['Z', 3.8, 7.2, 4.95, 0.95, 0.9, 'ornate', IRON], ['Z', 12.6, 16, 4.95, 0.95, 0.9, 'ornate', IRON], ['Z', 18.6, 22, 4.95, 0.95, 0.9, 'ornate', IRON], ...ends.map(([f], k) => [`end${k}`, 0, 0.9, 4.95, 0.95, 0, 'ornate', f === 'N' ? 0x8b8880 : IRON])],
  boards: [
    ['N', 1, 4.35, 3.35, 4.1, 0.14, 'fasciaN', 0.12], ['Z', 16.25, 23.98, 3.4, 4.15, 0.14, 'fasciaZ', 0.12],
    ['N', 0.95, 4.4, 2.65, 3.3, 1.15, 'stripes', 0, 1], ['N', 0.95, 4.4, 2.42, 2.66, 1.16, 'stripes'],
    ['N', 4.4, 8.7, 0, 4.4, 0.05, 'exchange'], ['N', 8.95, 11.45, 0, 4.39, 0.06, 'portal'],
    ['N', 1.2, 3.8, 4.95, 8.6, 0.05, 'wide'], ['N', 8.95, 11.05, 4.95, 8.6, 0.05, 'wide'], ['N', 4.8, 8.2, 4.95, 8.75, 0.54, 'bay'],
    ...[[4.7, 6.4], [10, 11.7], [13.25, 14.95], [15.95, 17.65], [19.5, 21.2]].map(([a, z]) => ['Z', a, z, 4.95, 8.5, 0.05, 'slim']),
    ['L', 0, 2.66, 4.85, 6.75, 0, 'teal'], ['R', 0, 2.52, 4.85, 6.75, 0, 'teal'], ['P', 0, 2.3, 5.4, 7.2, 0, 'gold'], ['Q', 0, 2.3, 5.4, 7.2, 0, 'gold'], ['F', 0, 1.05, 5.2, 8.1, 0, 'flag'], ['G', 0, 1.05, 5.2, 8.1, 0, 'flag'],
    ['Z', 2.4, 5.7, 2.35, 3.4, 0.12, 'rites'], ['Z', 9.5, 12.3, 2.6, 3.5, 0.05, 'vent'],
  ],
  pictures: {
    fasciaN: [400, 90, fascia(false)], fasciaZ: [700, 68, fascia(true)], stripes: [340, 32, stripes], exchange: [430, 440, exchange], portal: [250, 450, portal],
    wide: [180, 253, shut(2.6)], slim: [120, 250, shut(1.7)], bay: [255, 285, bay], teal: [230, 175, banner(['#3f6b68', '#1c2a35'], '#e6efe9', ['#26443f', '#8f2f2a', '#1a2028'])], gold: [230, 180, banner(['#e9dfc0', '#dccb98'], '#6d5a3e', ['#8c6a35', '#5a4630', '#c7a75c'])],
    flag: [90, 250, flag], rites: [300, 96, rites], vent: [200, 64, vent],
  },
  glows: [['N', 2.6, 1.2, 3, 2.8, 1.8, 1.2], ['Z', 20.5, 1.2, 3.4, 2.4, 1.8, 1.2]],
  street: [['clear', 'Z', 10.4, 1.2, 1.5, 'tree'], ['clear', 'Z', 18.9, 1.4, 1.5, 'tree'], ...[-0.4, 3.5, 6.6, 8.2, 9.8].map((u) => ['bollard', 'N', u, 2.7]), ['basket', 'N', 4.5, 0.6]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '18_13': { 23144: house } };
