// Βασιλίσσης Σοφίας with Λυκαονίας. Measured on Mapillary 589158799363645, 574338401023612 and 476834230534235 (May 2022), 697064084751955 (April 2022),
// and 1152395352190523, 668124391275757, 721568095498351, 440085534575905, 1141251006609613, 483381839995771 (December 2021).
// The shop's corner is notched in the ring because the real one is open there: its slabs reach out over the entrance and a round glass bay stands back under them.
import { BIG, DOOR, OFFICE, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [2124, -923];
const RUST = 0x5c3328, MESH = 0x37322f, DARK = 0x2b2e33, IRON = 0x2a2c2c, KERB = 0x2e2b2a, TILE = 0x74473a;
const GREEN = '#5fae3c';

const mesh = (cols) => (g, w, h) => {
  ground(g, w, h, '#36312e');
  for (let k = 0; k <= cols * 2; k++) (g.fillStyle = '#292523'), g.fillRect((w * k) / (cols * 2) - 1, 0, 2, h);
  for (let k = 0; k < cols; k++) for (const y of [0.14, 0.58]) {
    const x = w * ((k + 0.25) / cols), a = (w / cols) * 0.5, b = h * 0.27;
    (g.fillStyle = '#526275'), g.fillRect(x, h * y, a, b), (g.fillStyle = '#3a3d40');
    for (let i = 0; i <= 3; i++) g.fillRect(x + (a * i) / 3 - 1, h * y, 2, b);
    for (let i = 0; i <= 3; i++) g.fillRect(x, h * y + (b * i) / 3 - 1, a, 2);
  }
};
const louvre = (g, w, h) => { ground(g, w, h, '#33201b'); (g.fillStyle = '#663a2e'); for (let y = 2; y < h; y += 9) g.fillRect(0, y, w, 5); };
const triangle = (g, x, y, a) => {
  (g.fillStyle = '#e9ebe8'), g.beginPath(), g.moveTo(x, y - a * 0.62), g.lineTo(x + a, y + a * 0.5), g.lineTo(x - a, y + a * 0.5), g.fill();
  (g.fillStyle = GREEN), g.beginPath(), g.moveTo(x, y - a * 0.12), g.lineTo(x + a * 0.62, y + a * 0.5), g.lineTo(x - a * 0.62, y + a * 0.5), g.fill();
  for (const [text, s] of [['LEROY', -1], ['MERLIN', 1]]) g.save(), g.translate(x + s * a * 0.42, y - a * 0.02), g.rotate(s * 0.84), says(g, text, 0, 0, a * 0.72, 'plain', a * 0.19, '#2b3040', 800), g.restore();
};
const big = (g, w, h) => { ground(g, w, h, '#30353d'), (g.fillStyle = '#262a31'); for (let k = 1; k < 5; k++) g.fillRect((w * k) / 5, 0, 2, h); triangle(g, w * 0.5, h * 0.52, w * 0.37); };
const small = (g, w, h) => { ground(g, w, h, '#aeb9ba'), triangle(g, w / 2, h * 0.56, h * 0.6), (g.fillStyle = '#26292d'); for (let k = 0; k <= 5; k++) g.fillRect((w * k) / 5 - 2, 0, 4, h); };
const name = (g, w, h) => { ground(g, w, h, '#1f2326'), says(g, 'LEROY', w * 0.2, h * 0.54, w * 0.36, 'plain', h * 0.86, GREEN, 800), says(g, 'MERLIN', w * 0.7, h * 0.54, w * 0.55, 'plain', h * 0.86, GREEN, 800); };
const pale = (g, w, h) => { ground(g, w, h, '#9fa9a8'); (g.fillStyle = '#5d6769'); for (const x of [0.1, 0.38, 0.68]) for (let k = 0; k < 3; k++) g.fillRect(w * x, h * (0.25 + 0.2 * k), w * (0.2 - 0.04 * k), 5); (g.fillStyle = '#26292d'); for (let k = 0; k <= 4; k++) g.fillRect((w * k) / 4 - 2, 0, 4, h); };
const red = (g, w, h) => { ground(g, w, h, '#a9988c'); for (let k = 0; k < 16; k++) (g.fillStyle = ['#c9beb2', '#7d6257', '#b5432f', '#8f9896'][k % 4]), g.fillRect(((k * 53) % 100) * 0.01 * w, ((k * 29) % 60) * 0.01 * h, w * 0.14, h * 0.12); (g.fillStyle = '#c8192b'), g.fillRect(0, h * 0.68, w, h * 0.32), (g.fillStyle = '#f0e6e4'), g.fillRect(w * 0.08, h * 0.79, w * 0.3, h * 0.08), g.fillRect(w * 0.55, h * 0.75, w * 0.32, h * 0.16), (g.fillStyle = '#26292d'); for (let k = 0; k <= 3; k++) g.fillRect((w * k) / 3 - 2, 0, 4, h); };
const kioskTop = (g, w, h) => { ground(g, w, h, '#eceeea'), says(g, '500', w * 0.11, h * 0.36, w * 0.17, 'plain', h * 0.44, '#2b3040'), says(g, 'ΘΕΣΕΙΣ', w * 0.11, h * 0.76, w * 0.17, 'plain', h * 0.26, '#2b3040'), (g.fillStyle = '#2d3358'), g.fillRect(w * 0.23, h * 0.08, w * 0.19, h * 0.84), says(g, 'P', w * 0.325, h * 0.54, w * 0.15, 'plain', h * 0.7, '#fff', 800), says(g, 'ΕΒΡΟΥ 31', w * 0.7, h * 0.54, w * 0.5, 'plain', h * 0.6, '#2b3040'); };
const kioskSign = (g, w, h) => { ground(g, w, h, '#4b4f55'), (g.fillStyle = GREEN), g.fillRect(4, 4, w - 8, h * 0.4), g.fillRect(4, h * 0.78, w * 0.5, h * 0.19), (g.fillStyle = '#d5d9d6'), g.fillRect(w * 0.06, h * 0.12, w * 0.44, h * 0.64), triangle(g, w * 0.28, h * 0.46, h * 0.44), (g.fillStyle = '#2d3358'), g.fillRect(w * 0.53, h * 0.4, w * 0.45, h * 0.56), says(g, '»', w * 0.64, h * 0.5, w * 0.1, 'plain', h * 0.3, '#fff'), says(g, 'ΕΙΣΟΔΟΣ', w * 0.755, h * 0.69, w * 0.4, 'plain', h * 0.19, '#fff'), says(g, 'ΚΑΤΑΣΤΗΜΑΤΟΣ', w * 0.755, h * 0.87, w * 0.4, 'plain', h * 0.1, '#fff'); };

const GF = 8, FH = 7.7;
const slabs = [[7.9, 8.7], [15.3, 16.1], [22.9, 23.75]];
const shop = {
  name: 'sofias-lykaonias shop', at: AT, seed: 18307, levels: 3, gf: GF, fh: FH, back: 0, first: 9, paint: MESH, slab: [0.2, RUST],
  ring: [[2, 44.8, 0], [-13, 32, 1], [-1.21, 17.83, 1], [2.86, 21.53, 1], [6.37, 17.3, 1], [55.9, 62.3, 2], [43.7, 79.6, 0], [49.8, 87.5, 1], [46, 92.2, 2], [47, 95, 1], [31, 110.3, 1], [-14.5, 62.6, 0]],
  frames: { B: { wall: 1 }, S: { wall: 2 }, T: { wall: 3 }, L: { wall: 4 }, R: { wall: 7 }, Q: { wall: 9 }, O: { wall: 10 } },
  storeys: { 1: [[18.43, 'blind']], 2: [[5.5, 'blind']], 3: [[5.5, 'blind']], 4: [[66.92, 'blind']], 5: [[21.17, 'blind']], 7: [[6.02, 'blind']], 8: [[2.97, 'blind']], 9: [[22.14, 'blind']], 10: [[65.86, 'blind']] },
  plain: [...['B', 'S', 'T', 'L'].map((f) => [f, 0, null, -0.8, GF, 0, DARK]), ...['R', 'Q', 'O'].map((f) => [f, 0, null, -0.8, GF, 0, 0x8d8a84]), ...[11, 14.9, 18.7, 22.4].map((y) => ['L', 0, 47.1, y, y + 1, 0.12, 0xb9b7b1])],
  panes: [
    ['B', 0.3, 11.6, 0.3, 4.4, 0.04, BIG, OFFICE, 5], ['B', 0.3, 6.6, 5.6, 7.7, 0.04, BIG, OFFICE, 3], ['B', 12.6, 17.6, 0.3, 2.8, 0.04, BIG, OFFICE, 2],
    ['S', 0.2, 5.3, 0.1, 7.6, 0.04, BIG, OFFICE, 3], ['T', 0.2, 5.3, 3.2, 7.6, 0.04, BIG, OFFICE, 3], ['T', 1, 4.4, 0.1, 2.9, 0.05, DOOR],
    ['L', 47, 66.4, 0.5, 6.8, 0.04, BIG, OFFICE, 8], ['L', 2, 46.98, 1, 4.6, 0.04, BIG, SMALL, 10],
    ...[8.9, 12.7, 16.5, 20.1].map((y) => ['L', 0.6, 47.2, y, y + 2, 0.04, BIG, OFFICE, 14]),
    ...[2, 10, 17.6].flatMap((y) => [['O', 2, 64, y, y + 2, 0.04, BIG, OFFICE, 16], ['Q', 2, 20, y, y + 2, 0.04, BIG, OFFICE, 6]]),
  ],
  boxes: [
    ...slabs.flatMap(([a, z]) => [['B', -6.5, 19, a, z, -5.6, 1, RUST], ['L', 55.2, 66.9, a, z, 0, 1, RUST]]),
    ...[[0, 0.9], [11.6, 12.6], [17.9, 18.95]].map(([a, z]) => ['B', a, z, 8.7, 22.9, 0, 0.98, RUST]),
    ...[[55.2, 56], [60.5, 61.3], [66, 66.9]].map(([a, z]) => ['L', a, z, 8.7, 22.9, 0, 0.98, RUST]),
    ['L', 47, 55.18, 15.6, 23.9, 0, 1.3, DARK], ['L', 47, 55.18, 7.9, 15.6, 0, 0.9, RUST],
    ['B', -4.9, -4.4, -0.4, 7.9, -0.9, -0.4, 0x23262a], ['B', -0.1, 0.35, -0.4, 7.9, 0, 0.45, 0x23262a], ['B', 11.7, 12.2, -0.4, 7.9, 0, 0.4, 0x23262a], ['B', 17.9, 18.4, -0.4, 7.9, 0, 0.4, 0x23262a],
    ['B', -4.4, 6.9, 4.55, 5.4, 0.45, 0.7, 0x1f2326],
    ['B', 2, 18.4, -0.4, 0.85, 2.5, 2.75, 0xb7a894],
    ['B', 0.1, 0.8, -0.2, 1.5, 5.4, 6, 0xe0b21c],
    ['B', -5, -2.4, -0.3, 2.45, 3.8, 6, 0x5b5c5c], ['B', -5.5, -1.9, 2.4, 2.75, 3.3, 6.5, 0x4c9a35], ['B', -5.2, -2.2, 2.75, 3.05, 3.6, 6.2, 0xe4e4df], ['B', -4.85, -2.55, 3.05, 3.35, 3.9, 5.95, 0xe4e4df], ['B', -4.5, -2.9, 3.35, 3.65, 4.2, 5.6, 0xe4e4df], ['B', -5, -2.4, 3.65, 4.25, 4.75, 4.95, 0xeceeea],
  ],
  rounds: [['S', 5.5, 0, 3.6, 8.7, 15.3, 0x9fb2bd, 0, 90, BIG, 6, OFFICE, 1], ['S', 5.5, 0, 3.6, 16.1, 22.9, 0x9fb2bd, 0, 90, BIG, 6, OFFICE, 2]],
  rails: [['B', 2, 18.4, 0.85, 1.35, 2.62, 'bars', IRON], ['B', -5.6, -1.2, -0.1, 0.95, 6.9, 'bars', KERB]],
  boards: [
    ...[8.7, 16.1].flatMap((y) => [['B', 0.9, 11.6, y, y + 6.6, 0.06, 'mesh3'], ['B', 12.6, 17.9, y, y + 6.6, 0.06, 'mesh1'], ['L', 56, 60.5, y, y + 6.6, 0.06, 'mesh1'], ['L', 61.3, 66, y, y + 6.6, 0.06, 'mesh1']]),
    ['L', 47.2, 54.9, 15.9, 23.6, 1.34, 'big', 0.25], ['L', 47, 55.15, 8, 15.5, 0.94, 'louvre'],
    ['B', -4.3, 6.8, 4.58, 5.37, 0.74, 'name', 0.5], ['B', 6.9, 11.5, 5.7, 7.6, 0.07, 'pale', 0.2], ['B', 13, 17.4, 5.6, 7.7, 0.07, 'small', 0.3], ['B', 13.4, 17, 2.9, 5.2, 0.07, 'red', 0.3],
    ['B', -4.95, -2.45, 3.68, 4.22, 4.98, 'kioskTop', 0.2], ['B', -4.6, -2.8, 2.78, 3.5, 6.24, 'kioskSign', 0.1],
  ],
  pictures: { mesh3: [480, 300, mesh(3)], mesh1: [220, 280, mesh(1)], big: [400, 376, big], louvre: [180, 160, louvre], name: [620, 46, name], pale: [240, 100, pale], small: [264, 126, small], red: [240, 154, red], kioskTop: [290, 62, kioskTop], kioskSign: [240, 96, kioskSign] },
  glows: [['T', 2.7, 1.5, 3.4, 3.5, 2.6, 1.5], ['B', 5, 1.2, 3, 4, 2.4, 1.2]],
  street: [
    ['clear', 'B', -4.2, 5.7, 1.8, 'tree'], ['clear', 'B', 5.3, 6.1, 1.8, 'tree'], ['clear', 'B', 14.8, 6.7, 1.8, 'tree'], ['clear', 'B', -3.7, 4.9, 2.4],
    ...[-4, 4, 12, 20].map((u) => ['clear', 'B', u, 20, 5, 'tree']),
    ['orange', 'B', 1.8, 6, 0.7], ['orange', 'B', 6.4, 1.5, 1.3], ['orange', 'B', 9.4, 1.5, 1.1], ['bush', 'B', 4, 1.6, 0.9], ['bush', 'B', 12, 1.6, 0.9], ['bush', 'B', 14.6, 1.6, 1.2], ['bush', 'B', 17, 1.6, 1],
    ['scooter', 'B', 4.5, 5.8], ['scooter', 'B', 8, 5.8], ['scooter', 'B', 13, 5.8],
  ],
};

const WALL = '#d0c1b2', PLASTER = 0xd0c1b2;
const arch = (g, x, a, top, foot, dark = '#24262b') => { for (const [d, col] of [[a * 0.22, '#e2ddd3'], [0, dark]]) (g.fillStyle = col), g.beginPath(), g.moveTo(x - a / 2 - d, foot), g.lineTo(x - a / 2 - d, top + a / 2), g.arc(x, top + a / 2, a / 2 + d, Math.PI, 0), g.lineTo(x + a / 2 + d, foot), g.fill(); };
const sill = (g, w, h) => { (g.fillStyle = '#e2ddd3'), g.fillRect(w * 0.03, h * 0.93, w * 0.94, h * 0.05); };
const two = (g, w, h) => { ground(g, w, h, WALL); for (const x of [0.28, 0.72]) arch(g, w * x, w * 0.24, h * 0.1, h * 0.93); sill(g, w, h); };
const three = (g, w, h) => { ground(g, w, h, WALL); for (const [x, y] of [[0.2, 0.34], [0.5, 0.05], [0.8, 0.34]]) arch(g, w * x, w * 0.18, h * y, h * 0.93); sill(g, w, h); };
const porch = (g, w, h) => { ground(g, w, h, WALL); for (const x of [0.18, 0.5, 0.82]) arch(g, w * x, w * 0.2, h * 0.16, h); };
const bell = (g, w, h) => { ground(g, w, h, '#ddd6ca'), arch(g, w / 2, w * 0.42, h * 0.3, h * 0.78, '#8fa3b4'), (g.fillStyle = '#5a4a2c'), g.beginPath(), g.arc(w / 2, h * 0.55, w * 0.13, Math.PI, 0), g.fill(); };
/** A gable without steps that show: thin courses under the slope of the roof. */
const gable = (f, mid, half, y0, rise, o0, o1, n = 12) => Array.from({ length: n }, (_, k) => { const a = half * (1 - (k + 1) / n); return [f, mid - a, mid + a, y0 + (rise * k) / n, y0 + (rise * (k + 1)) / n, o0, o1, PLASTER]; }).filter(([, a, z]) => z - a > 0.05);
const church = {
  name: 'sofias-lykaonias church', at: AT, seed: 30754, levels: 1, gf: 5.5, fh: 3, back: 0, first: 9, paint: PLASTER, slab: [0.15, 0xddd6ca],
  ring: [[21.93, 0.95, 2], [34, 11.7, 2], [29, 17.3, 1], [17.03, 6.45, 1]],
  frames: { N: { wall: 0 }, E: { wall: 1 }, C: { wall: 2 }, F: { wall: 3 }, R: { wall: 2, from: [0, -3.7], to: [16.15, -3.7] }, P: { wall: 0, from: [0, -3.7], to: [16.15, -3.7] }, X: { wall: 3, from: [0, -8.45], to: [7.36, -8.45] }, Y: { wall: 1, from: [0, -7.7], to: [7.5, -7.7] } },
  storeys: {},
  plain: ['N', 'E', 'C', 'F'].map((f) => [f, 0, null, -0.8, 5.5, 0, PLASTER]),
  panes: [],
  boxes: [
    ['C', 0, 16.15, -0.6, 0.75, 0, 0.08, 0xddd6ca], ['C', 0, 5.75, 5.2, 5.5, 0, 0.3, 0xddd6ca], ['C', 11.1, 16.15, 5.2, 5.5, 0, 0.3, 0xddd6ca],
    ['C', 5.8, 11.1, 5.5, 7.4, -7, 0.02, PLASTER], ...gable('C', 8.45, 2.65, 7.4, 0.8, -7, 0.02, 8), ...gable('F', 3.7, 3.7, 5.5, 1.85, -0.4, 0),
    ['F', 0, 7.3, -0.8, 3.3, 0, 2.5, PLASTER],
    ['F', 5.9, 7.2, 5.5, 8.4, -0.5, 0.06, 0xddd6ca], ['F', 6.2, 6.9, 8.4, 8.75, -0.5, 0.06, 0xddd6ca], ['F', 6.51, 6.59, 8.75, 9.55, -0.26, -0.18, 0xd8d5cc], ['F', 6.3, 6.8, 9.15, 9.23, -0.26, -0.18, 0xd8d5cc],
    // the garden wall along the side street, with the posts of the gate
    ['C', -9.1, -6.2, -0.4, 0.8, -0.3, 0, 0xc4bbb0], ['C', -9.5, -8.8, -0.4, 2.7, -0.5, 0.2, 0xd2ccc2], ['C', -6.3, -5.7, -0.4, 2.7, -0.45, 0.15, 0xd2ccc2], ['C', -4, -3.4, -0.4, 2.7, -0.45, 0.15, 0xd2ccc2],
  ],
  cloths: [['R', -0.35, 16.3, 7.55, 4.15, 1.95, TILE], ['P', -0.15, 16.5, 7.55, 4.15, 1.95, TILE], ['X', -0.4, 7.5, 8.35, 3, 0.9, TILE], ['Y', -0.2, 7.9, 8.35, 3, 0.9, TILE], ['F', -0.2, 7.5, 4.3, 2.9, 1, TILE]],
  rails: [['C', -8.8, -6.3, 0.8, 1.5, -0.15, 'bars', IRON], ['C', -5.7, -4, 0, 2.2, -0.15, 'bars', IRON]],
  boards: [...[1.6, 4.6, 12.3].map((u) => ['C', u - 0.65, u + 0.65, 2.2, 3.6, 0.05, 'two']), ['C', 7.2, 9.7, 2.7, 5.1, 0.07, 'three'], ['F', 0.05, 7.25, 0, 3.1, 2.54, 'porch'], ['F', 5.95, 7.15, 5.9, 8.35, 0.1, 'bell']],
  pictures: { two: [130, 140, two], three: [240, 230, three], porch: [430, 186, porch], bell: [90, 184, bell] },
  street: [['clear', 'C', 1.6, 2.5, 1.5, 'tree'], ['clear', 'C', 9.1, 2.4, 1.5, 'tree'], ['clear', 'F', 4.3, 11.5, 2, 'tree']],
};

const YELLOW = 0xd8c29c, TRIM = 0xe3dac0;
const frieze = (g, w, h) => { ground(g, w, h, '#dccba4'); (g.strokeStyle = '#a9583f'), (g.lineWidth = 5); for (let k = 0; k < 6; k++) { const x = w * (0.1 + 0.155 * k); g.beginPath(), g.moveTo(x - 9, h * 0.85), g.lineTo(x, h * 0.5), g.lineTo(x + 10, h * 0.85), g.moveTo(x, h * 0.5), g.lineTo(x + 3, h * 0.2), g.moveTo(x - 10, h * 0.4), g.lineTo(x + 15, h * 0.42), g.stroke(); } };
const pairs = [2.2, 5.9, 9.6, 13.3, 17];
const school = {
  name: 'sofias-lykaonias yellow house', at: AT, seed: 15013, levels: 2, gf: 5, fh: 5.1, back: 0, first: 9, paint: YELLOW, slab: [0.25, TRIM],
  ring: [[20.3, -3.9, 1], [34.5, -19.4, 2], [33.4, -20.5, 1], [39.8, -27.5, 2], [41.3, -26.1, 1], [55.3, -41.5, 1], [75.3, -23.4, 0], [62.9, -9.8, 0], [68.8, -4.5, 2], [56.4, 9, 2], [51.2, 4.2, 2], [41.2, 15.1, 2]],
  frames: { G: { wall: 0 }, H: { wall: 2 }, I: { wall: 4 }, J: { wall: 5 }, K: { wall: 11 } },
  storeys: { 0: [[21.02, 'blind']], 1: [[1.56, 'blind']], 2: [[9.48, 'blind']], 3: [[2.05, 'blind']], 4: [[20.81, 'blind']], 5: [[26.97, 'blind']], 8: [[18.32, 'blind']], 9: [[7.08, 'blind']], 10: [[14.79, 'blind']], 11: [[28.25, 'blind']] },
  plain: ['G', 'H', 'I', 'J', 'K'].map((f) => [f, 0, null, -0.8, 5, 0, YELLOW]),
  panes: [
    ...pairs.flatMap((u) => [-1.3, 0.2].flatMap((d) => [['G', u + d, u + d + 1.1, 1.5, 3.9, 0.04, WINDOW, 0, 1, 0], ['G', u + d, u + d + 1.1, 5.9, 8.3, 0.04, WINDOW, 0, 1, 1]])),
    ...[1.6, 4.4, 7.2].flatMap((u) => [['H', u - 0.55, u + 0.55, 5.9, 8.3, 0.04, WINDOW, 0, 1, 1]]),
    ...[2.5, 6.5, 10.5, 14.5, 18.3].flatMap((u) => [['I', u - 0.55, u + 0.55, 1.5, 3.9, 0.04, WINDOW, 0, 1, 0], ['I', u - 0.55, u + 0.55, 5.9, 8.3, 0.04, WINDOW, 0, 1, 1]]),
    ...[3, 8, 13, 18, 23].map((u) => ['K', u - 0.55, u + 0.55, 5.9, 8.3, 0.04, WINDOW, 0, 1, 1]),
  ],
  boxes: [
    ...[['G', 21.02], ['H', 9.48], ['I', 20.81], ['J', 26.97], ['K', 28.25]].flatMap(([f, w]) => [[f, 0, w, 4.8, 5.15, 0, 0.18, TRIM], [f, 0, w, 9.55, 9.95, 0, 0.35, TRIM], [f, -0.1, w + 0.1, 9.95, 10.3, -0.2, 0.7, TILE]]),
    ...pairs.flatMap((u) => [['G', u - 1.75, u - 1.4, 5.15, 9.55, 0, 0.12, TRIM], ['G', u + 1.4, u + 1.75, 5.15, 9.55, 0, 0.12, TRIM], ['G', u - 1.4, u + 1.4, 5.65, 5.85, 0, 0.14, TRIM]]), ['G', 20.5, 21.02, -0.6, 9.55, 0, 0.12, TRIM],
    ['G', 0, 30.6, -0.4, 0.95, 4.5, 4.8, 0xc4b6aa], ['G', -0.2, 30.4, -0.3, 0.6, 3, 4.5, 0x5d6a40],
  ],
  rails: [['G', 0, 30.6, 0.95, 1.7, 4.65, 'bars', IRON], ['G', 0, 30.6, 0.95, 0.6, 4.62, 'ornate', IRON], ['G', 0, 30, -0.1, 0.95, 7.1, 'bars', KERB]],
  boards: pairs.map((u) => ['G', u - 1.38, u + 1.38, 8.55, 9.3, 0.05, 'frieze']),
  pictures: { frieze: [260, 70, frieze] },
  street: [
    ['clear', 'G', 8.9, 6.8, 2, 'tree'], ...[0, 8, 16, 24].map((u) => ['clear', 'G', u, 19, 5, 'tree']),
    ...[2, 6, 10, 14, 18].map((u) => ['orange', 'G', u, 3.4, 1]), ...[0.5, 8, 16, 20.5, 25.4].map((u) => ['bush', 'G', u, 3.7, 0.9]),
    // evergreens: the game's mulberries stand bare in winter, and the pepper trees at this corner never do
    ['orange', 'G', 22.8, 3.5, 1.6], ['pine', 'G', 26.4, 2.8, 0.8], ['pine', 'G', 29.6, 3.2, 0.9],
  ],
};

export const PORTRAITS = { '26_23': { 18307: shop, 30754: church, 15013: school } };
