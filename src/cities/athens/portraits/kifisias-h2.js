// President Hotel, Κηφισίας, by itself on the avenue. Measured on Mapillary 474523121014222, 1085216242263363, 496220155238527, 706550450346892, 321870159976163, 714493842890922 and 514791206875419 (all January 2022).
// The map has the tower alone. Its glass podium comes 4.5 m further out than the tower: found where the lines from two cameras to its corner cross. The walls are drawn in from the map's by the depth of the balconies, so that the white parapets lie on the line of the map.
import { DOOR, WINDOW, ground, says } from './draw.js';

const AT = [2547, -1517];
const WHITE = 0xe2ddd1, GLASS = 0x15171a, BROWN = 0x5b3a30, SHADE = 0x8a7b6b, POT = 0x1d1e20;
const GF = 9.3, FH = 2.93, FLOORS = 18, LONG = 31, STEP = 10.4;

function sign(g, w, h) {
  ground(g, w, h, '#e2ddd1');
  says(g, 'PRESIDENT HOTEL', w / 2 + 3, h * 0.55 + 3, w * 0.97, 'slab', h * 1.05, '#a39e94', 800);
  says(g, 'PRESIDENT HOTEL', w / 2, h * 0.55, w * 0.97, 'slab', h * 1.05, '#4c4d51', 800);
}
function drape(g, w, h) {
  ground(g, w, h, '#4a3324');
  for (let x = 0; x < w; x += 11) (g.fillStyle = x % 22 ? '#5d4230' : '#38261b'), g.fillRect(x, 0, 6, h);
}
/** The glass is so dark that by day it shows the street more than the lobby: the panes of the game would put a bright shop behind it. */
const dark = (n) => (g, w, h) => {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#1b1d20'), f.addColorStop(0.55, '#2b2a2a'), f.addColorStop(1, '#141517'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  for (let k = 0; k < n; k++) {
    const x = (w * k) / n, b = w / n;
    (g.fillStyle = 'rgba(150,165,180,.10)'), g.beginPath(), g.moveTo(x + b * 0.15, h), g.lineTo(x + b * 0.5, 0), g.lineTo(x + b * 0.75, 0), g.lineTo(x + b * 0.4, h), g.fill();
    (g.fillStyle = 'rgba(255,214,150,.55)'), g.fillRect(x + b * 0.3, h * 0.12, 7, 2), g.fillRect(x + b * 0.7, h * 0.16, 7, 2);
    (g.fillStyle = '#0a0b0c'), g.fillRect(x - 2, 0, 4, h);
  }
};

/** wall, from, to, how far the parapets stand out, windows in a row. The long walls are in two halves because the tests want every box near a corner of the house. */
const SIDES = [['E', 0, 10.06, 1.3, 4], ['F', 0, 11.44, 1.3, 4], ['S', 0, 22.2, 0.4, 8], ['S', 22.2, 44.4, 0.4, 8], ['B', 0, 23.3, 0.4, 8], ['B', 23.3, 46.5, 0.4, 8], ['W', 0, 21.5, 0.4, 7]];
const floors = [...Array(FLOORS).keys()];
const pots = [10.7, 12.8, 14.7, 17.1, 19.4, 24.1, 25.8, 26.8, 28.1, 29.2];
const halves = [[0, 22.2], [22.2, 44.4]];

const president = {
  name: 'kifisias-h2 president', at: AT, seed: 8267, levels: FLOORS + 1, gf: GF, fh: FH, back: 0, first: 1, paint: SHADE, slab: [0.2, WHITE],
  ring: [[3.02, -7.05, 1], [-3.05, 0.93, 2], [-1.25, 2.23, 1], [-8.05, 11.43, 2], [-45.5, -16.3, 2], [-32.64, -33.58, 1]],
  frames: { E: { wall: 0 }, T: { wall: 1 }, F: { wall: 2 }, B: { wall: 3 }, W: { wall: 4 }, S: { wall: 5 }, P: { wall: 2, from: [-9.2, 5.8], to: [21.8, 5.8] }, R: { wall: 2, from: [21.8, 5.8], to: [21.8, -2.2] } },
  storeys: { 0: [[10.06, 'blind']], 1: [[2.22, 'blind']], 2: [[11.44, 'blind']], 3: [[46.6, 'blind']], 4: [[21.54, 'blind']], 5: [[44.48, 'blind']] },
  plain: [['E', 0, null, -0.8, GF, 0, BROWN], ['T', 0, null, -0.8, GF, 0, BROWN], ['F', 0, null, -0.8, GF, 0, BROWN], ['S', 0, null, -1.5, 6.3, 0, GLASS], ['S', 0, null, 6.3, GF, 0, BROWN], ['B', 0, null, -0.8, GF, 0, BROWN], ['W', 0, null, -1.5, GF, 0, BROWN]],
  panes: [...SIDES.flatMap(([f, a, z, , n]) => floors.map((k) => [f, a + 0.15, z - 0.15, GF + FH * k + 0.1, GF + FH * k + 2.85, 0.04, WINDOW, 0, n, k + 1])), ['P', 20.6, 22.6, 0.2, 4.05, 0.07, DOOR]],
  boxes: [
    ...SIDES.flatMap(([f, a, z, o]) => floors.map((k) => [f, a === 0 && (f === 'S' || f === 'B') ? -1.3 : a, f === 'E' ? z + 0.4 : z, GF + FH * k, GF + FH * k + 1.5, 0, o, WHITE])),
    ['P', 0, STEP, -0.8, 4.2, -11, -1.2, GLASS], ['P', 0, STEP, 4.2, 6.65, -11, 0, GLASS], ['P', STEP, LONG, -0.8, 6.65, -7.9, 0, GLASS],
    ['P', 0, STEP, -0.8, 1.15, -1.2, -1.05, WHITE], ['P', STEP, LONG, -0.8, 0.2, 0, 0.12, WHITE],
    ['P', -0.1, STEP, 4.18, 4.95, -1.2, 0.1, WHITE], ['P', STEP, LONG + 0.15, 4.05, 4.98, -0.1, 0.25, WHITE], ['R', 0, 8, 4.2, 4.9, 0, 0.15, WHITE],
    ['P', -0.15, STEP, 6.6, 7.8, -11.1, 0.25, WHITE], ['P', STEP, LONG + 0.15, 6.6, 7.8, -7.95, 0.25, WHITE],
    ['P', STEP - 0.12, STEP + 0.08, -0.8, 6.6, -1.2, 0.14, 0x3a3835],
    ...halves.flatMap(([a, z]) => [['S', a, z, 4.2, 4.9, 0, 0.3, WHITE], ['S', a, z, 6.3, 7.8, 0, 0.4, WHITE], ['S', Math.max(a, 14), z, 2, 3.6, 0, 0.4, WHITE]]),
  ],
  rounds: pots.map((u) => ['P', u, 1, 0.36, -0.2, 0.55, POT]),
  boards: [
    ['P', 13.2, 24.6, 6.7, 7.74, 0.28, 'sign'], ['P', STEP + 0.12, 13, 0.22, 4.04, 0.07, 'drape'],
    ['P', 0.05, STEP - 0.15, 1.16, 4.17, -1.16, 'low', 0.12], ['P', 13, 20.5, 0.22, 4.04, 0.05, 'low', 0.12], ['P', 22.7, LONG - 0.05, 0.22, 4.04, 0.05, 'low', 0.12], ['R', 0.05, 7.9, 0, 4.18, 0.05, 'low', 0.12],
    ['P', 0.05, STEP - 0.15, 4.96, 6.59, 0.05, 'high', 0.15], ['P', STEP + 0.1, 20.7, 4.99, 6.59, 0.05, 'high', 0.15], ['P', 20.7, LONG - 0.05, 4.99, 6.59, 0.05, 'high', 0.15], ['R', 0.05, 7.9, 4.91, 6.59, 0.05, 'high', 0.15],
    ...[0, 1, 2, 3].map((k) => ['S', 0.1 + 11.05 * k, 11.1 + 11.05 * k, 4.91, 6.29, 0.05, 'high', 0.15]), ['S', 0.1, 6.9, 0, 4.19, 0.05, 'low', 0.12], ['S', 6.9, 13.9, 0, 4.19, 0.05, 'low', 0.12],
  ],
  pictures: { sign: [700, 64, sign], drape: [120, 190, drape], low: [480, 230, dark(4)], high: [600, 96, dark(5)] },
  street: [...pots.map((u) => ['bush', 'P', u, 1, 1.1]), ['palm', 'S', 27.2, 13.4, 0.7], ['mulberry', 'S', 23.4, 13.3, 1], ['orange', 'S', 30.7, 13.3, 0.8], ['orange', 'S', 34, 13.3, 0.8]],
  glows: [['P', 21.6, 1.4, 4, 3, 2.4, 1]],
};

export const PORTRAITS = { '28_20': { 8267: president } };
