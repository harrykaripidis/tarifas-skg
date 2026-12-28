// Σταδίου with Ιωάννου Παπαρηγοπούλου, measured on panoramas of 2022 and 2025 (Mapillary 3261260220720901, 858236460284453, 1185122577069097, 2699119183758154, 1899715190613796, 1259047109370000, 4138561139728031,
// 682324532770555, 503175491229314, 1697459717289875, 5252409294862883). The house with Calzedonia stood wrapped up for works in December 2025: it is shown as in 2022. The torn blue nets next to it have been there all along.
import { BIG, CAFE, CLOTHES, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [-232, -429];
/** More layers of the wall shader: a door to a balcony, a band of office windows, a window deep in its frame. */
const FRENCH = 3, BAND = 6;
const row = (n, f) => Array.from({ length: n }, (_, k) => f(k)).flat();
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

/* Σταδίου 30, with Zara */
const STONE = 0xe3ddd0, CREAM = 0xe2cd9c, IRON = 0x3a2a26, GREY = 0x9799a2;
const AXES = [2.35, 5.9, 9.35, 12.85], DOORWAY = 17.75;
const archHead = (deep) => (g, w, h) => {
  ground(g, w, h, '#ddd7ca'); const x = w / 2, y = h * 0.9, r = w * 0.31;
  (g.fillStyle = '#efe9dd'), g.beginPath(), g.arc(x, y, r * 1.42, Math.PI, 0), g.fill(), (g.strokeStyle = '#a69f92'), (g.lineWidth = 2); for (const k of [1.42, 1.3, 1.12]) g.beginPath(), g.arc(x, y, r * k, Math.PI, 0), g.stroke();
  (g.fillStyle = deep), g.beginPath(), g.arc(x, y, r, Math.PI, 0), g.fill(), g.fillRect(x - r, y, 2 * r, h - y);
  g.strokeStyle = '#8f8a80', g.lineWidth = 5; for (const k of [-0.66, -0.33, 0, 0.33, 0.66]) g.beginPath(), g.moveTo(x + k * r, h), g.lineTo(x + k * r, y - r * Math.sqrt(1 - k * k)), g.stroke();
  (g.fillStyle = '#b8b0a2'), g.fillRect(x - 8, y - r * 1.5, 16, r * 0.42), g.beginPath(), g.arc(w * 0.07, h * 0.2, 6, 0, 7), g.arc(w * 0.93, h * 0.2, 6, 0, 7), g.fill(), (g.fillStyle = '#9799a2'), g.fillRect(0, h * 0.95, w * 0.17, h), g.fillRect(w * 0.83, h * 0.95, w, h);
};
const arches = (f, us) => ({
  panes: us.map((u) => [f, u - 1.08, u + 1.08, -0.35, 2.9, 0.04, BIG, CLOTHES]),
  boxes: us.flatMap((u) => [[f, u - 1.72, u - 1.12, -0.8, 2.85, 0, 0.3, GREY], [f, u + 1.12, u + 1.72, -0.8, 2.85, 0, 0.3, GREY], [f, u - 1.78, u + 1.78, 5.05, 5.25, 0, 0.35, STONE]]),
  boards: us.map((u) => [f, u - 1.74, u + 1.74, 2.85, 5.05, 0.08, 'arch', 0.15]),
});
const stone = (f, u, w = 0.9) => row(8, (k) => [[f, u, u + w, 0.1 + k * 0.72, 0.7 + k * 0.72, 0, 0.14, STONE]]);
const upper = (f, us) => ({
  panes: us.flatMap((u) => [5.85, 10, 14.35].map((y, k) => [f, u - 0.6, u + 0.6, y, y + (k ? 2.35 : 2.6), 0.04, FRENCH, 0, 1, k + 1])),
  boxes: us.flatMap((u) => [...[5.85, 10, 14.35].flatMap((y, k) => { const t = y + (k ? 2.35 : 2.6); return [[f, u - 0.85, u - 0.6, y, t, 0, 0.12, STONE], [f, u + 0.6, u + 0.85, y, t, 0, 0.12, STONE], [f, u - 0.98, u + 0.98, t, t + 0.25, 0, 0.28, STONE]]; }), [f, u - 0.6, u + 0.6, 8.7, 8.88, 0, 0.24, STONE], [f, u - 0.25, u + 0.25, 8.88, 9.02, 0, 0.2, STONE], [f, u - 0.95, u + 0.95, 9.72, 9.9, 0, 0.75, STONE]]),
  rails: us.map((u) => [f, u - 0.93, u + 0.93, 9.9, 0.85, 0.72, 'ornate', IRON]),
});
const za = arches('S', AXES), zn = arches('N', row(8, (k) => [2.4 + k * 3.75])), zu = upper('S', AXES), nu = upper('N', row(8, (k) => [2.4 + k * 3.75]));
const cornices = (f, l) => [[f, 0, l, 5.3, 5.55, 0, 0.3, STONE], [f, 0, l, 9.35, 9.6, 0, 0.18, STONE], [f, 0, l, 13.5, 13.9, 0, 0.3, STONE], [f, 0, l, 17.15, 17.5, 0, 0.35, STONE], [f, 0, l, 17.95, 18.25, 0, 1, STONE], [f, 0, l, 18.25, 18.42, -0.2, 1.1, 0x94493c]];
const zara = {
  name: 'stadiou-paparigopoulou zara', at: AT, seed: 3768, levels: 4, gf: 5.6, fh: 4.2, back: 0, first: 9, style: 5, paint: CREAM,
  ring: [[14.9, -51.8, 0], [26.5, -34.6, 0], [0.1, -16.9, 1], [-11.5, -34.2, 1]],
  frames: { S: { wall: 2 }, N: { wall: 3 } }, storeys: { 2: [[20.83, 'blind']], 3: [[31.73, 'blind']] },
  plain: [['S', 0, null, -1.2, 5.6, 0, CREAM], ['N', 0, null, -1.2, 5.6, 0, CREAM]],
  panes: [...za.panes, ...zn.panes, ...zu.panes, ...nu.panes, ['S', DOORWAY - 0.95, DOORWAY + 0.95, -0.5, 2.5, 0.04, BIG, CLOTHES, 1], ...[[5.9, 2.5], [10, 2.35], [14.35, 2.35]].map(([y, h], k) => ['S', DOORWAY - 1.35, DOORWAY + 1.35, y, y + h, 0.04, FRENCH, 0, 2, k + 1])],
  boxes: [...za.boxes, ...zn.boxes, ...zu.boxes, ...nu.boxes, ...cornices('S', 20.83), ...cornices('N', 31.73), ...stone('S', 0, 0.55), ...stone('S', 14.7), ...stone('S', 19.95, 0.88), ...stone('N', 30.6),
    ...[0.05, 14.75, 19.95].map((u) => ['S', u, u + 0.8, 5.6, 17.2, 0, 0.12, STONE]), ['N', 30.8, 31.7, 5.6, 17.2, 0, 0.12, STONE], ...row(24, (k) => [['S', 0.4 + k * 0.87, 0.62 + k * 0.87, 17.5, 17.95, 0, 0.7, STONE]]),
    ['S', DOORWAY - 1.72, DOORWAY - 1, -0.8, 2.85, 0, 0.3, GREY], ['S', DOORWAY + 1, DOORWAY + 1.72, -0.8, 2.85, 0, 0.3, GREY], ['S', DOORWAY - 1.78, DOORWAY + 1.78, 5.05, 5.25, 0, 0.35, STONE], ['S', DOORWAY - 1, DOORWAY + 1, 2.5, 3, 0, 0.12, 0x8d877d],
    ...[[5.9, 8.4], [10, 12.35], [14.35, 16.7]].flatMap(([a, z]) => [['S', DOORWAY - 1.65, DOORWAY - 1.35, a, z, 0, 0.14, STONE], ['S', DOORWAY + 1.35, DOORWAY + 1.65, a, z, 0, 0.14, STONE], ['S', DOORWAY - 0.1, DOORWAY + 0.1, a, z, 0, 0.14, STONE], ['S', DOORWAY - 1.75, DOORWAY + 1.75, z, z + 0.25, 0, 0.28, STONE]]),
    // the long balcony of the first floor lies on brackets
    ['S', 4.7, 10.6, 5.62, 5.85, 0, 1.1, STONE], ...[5, 6.9, 8.4, 10.1].map((u) => ['S', u, u + 0.28, 5.2, 5.62, 0, 0.9, STONE]), ['S', 1.35, 3.35, 5.62, 5.85, 0, 0.8, STONE], ['S', 11.85, 13.85, 5.62, 5.85, 0, 0.8, STONE], ['S', 16, 19.5, 5.62, 5.85, 0, 0.8, STONE], ['S', 16, 19.5, 9.72, 9.92, 0, 0.6, STONE],
  ],
  rails: [...zu.rails, ...nu.rails, ['S', 4.75, 10.55, 5.85, 0.95, 1.06, 'ornate', IRON], ['S', 1.4, 3.3, 5.85, 0.95, 0.76, 'ornate', 0x5a2a26], ['S', 11.9, 13.8, 5.85, 0.95, 0.76, 'ornate', 0x5a2a26], ['S', 16.05, 19.45, 5.85, 0.95, 0.76, 'ornate', 0x5a2a26], ['S', 16.05, 19.45, 9.92, 0.85, 0.56, 'ornate', 0x5a2a26], ...[2.35, 12.85].map((u) => ['S', u - 0.93, u + 0.93, 14.35, 0.85, 0.35, 'ornate', IRON])],
  boards: [...za.boards, ...zn.boards, ['S', DOORWAY - 1.74, DOORWAY + 1.74, 2.99, 5.05, 0.08, 'arch', 0.15], ['S', DOORWAY - 0.85, DOORWAY + 0.85, 2.53, 2.97, 0.14, 'zara', 0.5], ['S', 5.2, 6.6, -0.15, 0.3, 0.09, 'low', 0.3], ['S', 12.1, 13.6, -0.15, 0.2, 0.09, 'home', 0.3]],
  pictures: { arch: [244, 154, archHead('#4d5b5e')], zara: plate(204, 53, '#8d877d', [['ZARA', 0.54, 'didot', 54, '#f6f5f0']]), low: plate(140, 45, '#6d7672', [['ZARA', 0.54, 'didot', 44, '#e9e8e2']]), home: plate(180, 42, '#6d7672', [['ZARA HOME', 0.54, 'didot', 28, '#e9e8e2']]) },
  glows: [['S', 17.75, 1.2, 3.4, 2.4, 2.1, 1.6], ['S', 9.3, 1.2, 3, 1.9, 1.8, 1.5]],
};

/* Σταδίου 28, the arcade of the cinema Αστόρ */
const SUNNY = 0xd8bf8e, PALE = 0xe0cfa6, SOOT = 0x5c5b5a, CANOPY = 0x24352c;
const WINDOWS = [1.75, 3.45, 5.15, 8.15, 9.85, 11.55, 14.55];
const lattice = (g, w, h) => { ground(g, w, h, '#d9c69e'); g.strokeStyle = '#7d6d50', g.lineWidth = 4; for (let x = h / 2; x < w; x += h) g.beginPath(), g.arc(x, h / 2, h * 0.27, 0, 7), g.moveTo(x - h * 0.42, h * 0.12), g.lineTo(x + h * 0.42, h * 0.88), g.moveTo(x + h * 0.42, h * 0.12), g.lineTo(x - h * 0.42, h * 0.88), g.stroke(); };
const passage = (g, w, h) => {
  ground(g, w, h, '#15130f');
  for (const [a, z, c] of [[0, 0.33, '#3b352b'], [1, 0.67, '#4a3c28']]) (g.fillStyle = c), g.beginPath(), g.moveTo(w * a, h * 0.1), g.lineTo(w * z, h * 0.38), g.lineTo(w * z, h * 0.74), g.lineTo(w * a, h), g.fill();
  (g.fillStyle = '#6f695f'), g.beginPath(), g.moveTo(0, h), g.lineTo(w * 0.33, h * 0.74), g.lineTo(w * 0.67, h * 0.74), g.lineTo(w, h), g.fill(); (g.fillStyle = '#cbbd9c'), g.fillRect(w * 0.42, h * 0.45, w * 0.16, h * 0.29);
  let k = 0; for (const c of ['#e6cf9b', '#c0473f', '#e9e2cf', '#d59a4c', '#7f9a86']) (g.fillStyle = c), g.fillRect(w * (0.72 + 0.05 * k), h * 0.5, w * 0.035, h * (0.2 + 0.03 * k)), k++;
  (g.fillStyle = '#ffeab5'); for (let i = 0; i < 4; i++) g.fillRect(w * (0.46 - 0.05 * i), h * (0.36 - 0.075 * i), w * (0.08 + 0.1 * i), 3 + i);
  (g.fillStyle = '#231d14'), g.fillRect(0, 0, w, h * 0.2), (g.strokeStyle = '#8b7a55'), (g.lineWidth = 3), g.strokeRect(6, 5, w - 12, h * 0.17), (g.fillStyle = '#a7956b'), g.beginPath(), g.ellipse(w / 2, h * 0.115, w * 0.14, h * 0.075, 0, 0, 7), g.fill(), g.stroke(), (g.fillStyle = '#6b5836'), g.beginPath(), g.ellipse(w / 2, h * 0.115, w * 0.09, h * 0.045, 0, 0, 7), g.fill();
};
const astor = {
  name: 'stadiou-paparigopoulou astor', at: AT, seed: 3756, levels: 6, gf: 5.9, fh: 3.45, back: 0, first: 9, style: 5, paint: SUNNY,
  ring: [[18.3, -29.2, 2], [20.3, -26.2, 2], [23.9, -28.6, 2], [21.9, -31.5, 2], [37.9, -42.2, 2], [45, -31.6, 2], [15.8, -12.1, 2], [17.6, -9.4, 0], [9, -3.7, 1], [0.1, -16.9, 0]],
  frames: { S: { wall: 8 } }, storeys: { 8: [[15.92, 'blind']] },
  plain: [['S', 0, null, -1.2, 4.7, 0, SOOT], ['S', 0, null, 4.7, 5.9, 0, 0xb7a988], ...row(5, (k) => [['S', 0.85, 6.05, 6.4 + k * 3.45, 9.1 + k * 3.45, 0.02, 0x9c8a66], ['S', 7.25, 12.45, 6.4 + k * 3.45, 9.1 + k * 3.45, 0.02, 0x9c8a66], ['S', 13.65, 15.4, 6.4 + k * 3.45, 9.1 + k * 3.45, 0.02, 0x9c8a66]])],
  panes: [['S', 0.25, 4.65, -0.7, 2.5, 0.04, BIG, CLOTHES, 2], ['S', 12.3, 15.7, -0.6, 2.7, 0.04, BIG, SMALL, 2], ...row(5, (k) => WINDOWS.map((u) => ['S', u - 0.52, u + 0.52, 7.05 + k * 3.45, 8.75 + k * 3.45, 0.05, WINDOW, 0, 1, k + 1]))],
  boxes: [
    ...row(5, (k) => [...[2.6, 4.3, 9, 10.7].map((u) => ['S', u - 0.16, u + 0.16, 6.4 + k * 3.45, 9.1 + k * 3.45, 0, 0.45, PALE]), ['S', 0, 15.92, 9.1 + k * 3.45, 9.35 + k * 3.45, 0, 0.5, PALE]]),
    ...[[0, 0.85], [6.05, 7.25], [12.45, 13.65], [15.4, 15.92]].map(([a, z]) => ['S', a, z, 5.9, 23.1, 0, 0.55, SUNNY]), ['S', 0, 15.92, 22.9, 23.3, 0, 0.75, PALE],
    ...[[4.75, 6.3], [10.7, 12.2]].map(([a, z]) => ['S', a, z, -1.2, 4.65, 0, 0.35, 0x7b7a78]), ['S', 15.72, 15.92, -1.2, 4.65, 0, 0.3, 0x7b7a78], ['S', 0, 0.2, -1.2, 4.65, 0, 0.3, 0x7b7a78],
    ['S', 0.2, 4.72, 2.55, 3.35, 0, 0.3, 0x161616], ['S', 12.25, 15.7, 2.75, 3.6, 0, 0.3, 0x141313], ['S', 12.45, 13.15, 2.3, 3.55, 0.3, 0.42, 0x141313],
    ['S', 0.05, 15.9, 4.55, 5.05, 0, 2.3, CANOPY], ['S', 0, 15.92, 5.05, 5.15, 0, 2.4, 0x55665a],
  ],
  cloths: [['S', 0.2, 4.9, 4.5, 1.5, 0.45, 0xd9d3c6, 0.4]],
  boards: [...row(5, (k) => [['S', 0.9, 6, 6.42 + k * 3.45, 7 + k * 3.45, 0.09, 'lattice'], ['S', 7.3, 12.4, 6.42 + k * 3.45, 7 + k * 3.45, 0.09, 'lattice']]), ['S', 0.3, 4.65, 2.6, 3.3, 0.32, 'calzedonia', 0.6], ['S', 6.3, 10.7, -0.75, 4.5, 0.05, 'passage', 0.55], ['S', 12.48, 13.12, 2.33, 3.52, 0.44, 'cream', 0.5]],
  pictures: { lattice: [204, 24, lattice], calzedonia: plate(480, 77, '#161616', [['CALZEDONIA', 0.55, 'plain', 56, '#f3f1ea']]), passage: [300, 358, passage],
    cream: [84, 156, (g, w, h) => { ground(g, w, h, '#141313'); g.save(), g.translate(w / 2, h * 0.58), g.rotate(-Math.PI / 2), says(g, 'DUST', 0, -14, h * 0.7, 'plain', 27, '#f1efe9'), says(g, 'CREAM', 0, 16, h * 0.7, 'plain', 27, '#f1efe9'), g.restore(), (g.fillStyle = '#d3222a'), g.fillRect(w * 0.3, 8, 11, 11), g.fillRect(w * 0.58, 8, 11, 11); }] },
  glows: [['S', 2.4, 1.4, 3.2, 2.3, 2.1, 1.7], ['S', 8.5, 1, 3.6, 2.3, 1.8, 1.1], ['S', 14, 1.4, 2.8, 2.3, 1.4, 1.2]],
};

/* Σταδίου 28α, an old block of flats behind torn nets, with Tezenis */
const YOLK = 0xcfbf86, RUST = 0x84412f, NET = [0x2b78c9, 0x3f8fdc, 0x2466ad];
const up = (k) => 8.5 + k * 3.35;
const planks = (g, w, h) => { const r = dice(17); ground(g, w, h, '#6d5638'); for (let y = 0; y < h; y += 13) { (g.fillStyle = ['#8a7048', '#a58a5c', '#5a452c', '#94794f'][Math.floor(r() * 4)]), g.fillRect(0, y, w, 11); for (let x = r() * 90; x < w; x += 70 + 90 * r()) (g.fillStyle = '#3c2e1d'), g.fillRect(x, y, 3, 11); } (g.fillStyle = '#4b4238'); for (let x = 20; x < w; x += 88) g.fillRect(x, 0, 6, h); };
const tezenis = {
  name: 'stadiou-paparigopoulou tezenis', at: AT, seed: 3759, levels: 6, gf: 8.4, fh: 3.35, back: 0, first: 9, style: 5, paint: YOLK,
  ring: [[20.9, -11.6, 2], [22, -10, 2], [37.8, -20.6, 2], [39.2, -18.7, 2], [46.7, -23.7, 2], [45.5, -25.4, 2], [48.1, -27.1, 2], [55.2, -16.6, 2], [29.1, 0.9, 2], [30.1, 2.5, 0], [18.5, 10.3, 1], [9, -3.7, 0]],
  frames: { S: { wall: 10 } }, storeys: { 10: [[16.92, 'blind']] },
  plain: [['S', 0, null, -1.2, 5.4, 0, 0xcfcac0], ['S', 0, null, 5.4, 8.4, 0, 0x7a6950], ['S', 5.6, 11.5, 8.5, 25, 0.02, 0x9b8c62]],
  panes: [...row(3, (k) => [['S', 4.75 + k * 3.15, 7.35 + k * 3.15, -0.6, 2.55, 0.05, BIG, CLOTHES]]), ['S', 14.6, 16.5, -0.6, 2.4, 0.04, SHOP, SMALL],
    ...row(5, (k) => [...[6.45, 8.55, 10.65].map((u) => ['S', u - 0.6, u + 0.6, up(k) + 0.1, up(k) + 2.5, 0.05, FRENCH, 0, 1, k + 1]), ...[3.4, 13.6].map((u) => ['S', u - 0.45, u + 0.45, up(k) + 0.6, up(k) + 2.4, 0.04, WINDOW, 0, 1, k + 1])])],
  boxes: [
    ...[4.2, 7.4, 10.55, 13.7].map((u) => ['S', u, u + 0.5, -1.2, 4.6, 0, 0.35, 0xe1ddd4]), ...row(3, (k) => [['S', 4.72 + k * 3.15, 7.38 + k * 3.15, 2.6, 3.45, 0, 0.42, 0x111111]]),
    ['S', 4, 14.4, 4.55, 5.4, 0, 1.5, 0xe9e7e2], ['S', 4, 14.4, 4.2, 4.55, 1.3, 1.45, 0x4a4a4a], ['S', 0, 4, 4.4, 5, 0, 2, CANOPY],
    ['S', 0.4, 16.5, 8.15, 8.45, 0, 1.25, 0xb9ab7e], ...row(9, (k) => [['S', 0.8 + k * 1.85, 1.1 + k * 1.85, 7.6, 8.15, 0, 0.9, 0xa8986c]]),
    ...row(4, (k) => [['S', 5.4, 11.7, up(k + 1) - 0.18, up(k + 1), 0, 0.7, 0xc4b57f]]), ...[5.3, 7.3, 9.4, 11.5].map((u) => ['S', u - 0.02, u + 0.32, 8.5, 24.2, 0, 0.35, 0xd6c88f]),
    ['S', 0, 16.92, 24.2, 24.55, 0, 0.5, 0xd6c88f], ['S', 0, 16.92, 25, 25.4, 0, 0.95, 0x8f8569], ['S', 0, 0.4, 8.5, 24.2, 0, 0.2, 0xd6c88f], ['S', 16.5, 16.92, 8.5, 24.2, 0, 0.2, 0xd6c88f],
  ],
  rails: [['S', 0.45, 16.45, 8.45, 0.95, 1.2, 'ornate', RUST], ...row(4, (k) => [['S', 5.45, 11.65, up(k + 1), 0.9, 0.67, 'ornate', RUST]]),
    ...[[0.3, 1.1, 8.9], [1.05, 2, 8.6], [2.9, 3.9, 8.7], [3.85, 4.6, 9.6], [6.9, 7.3, 13.2], [7.25, 7.7, 17.4], [9.9, 10.2, 10.4], [11.6, 12.5, 8.2], [12.4, 13.2, 8.8], [13.9, 14.7, 8.6], [15.3, 16.5, 9]].map(([a, z, y], k) => ['S', a, z, y, 25.3 - y, 1.3 + 0.04 * (k % 3), 'canvas', NET[k % 3]])],
  boards: [...row(3, (k) => [['S', 4.76 + k * 3.15, 7.34 + k * 3.15, 2.63, 3.42, 0.44, 'tezenis', 0.6]]), ['S', 0.5, 3.9, -0.6, 2.5, 0.06, 'poster', 0.1], ['S', 0.5, 3.9, 2.6, 3.9, 0.06, 'astor', 0.25], ['S', 1, 16, 5.6, 7.55, 0.06, 'planks']],
  pictures: {
    tezenis: [270, 83, (g, w, h) => { ground(g, w, h, '#111111'), says(g, 'TEZENIS', w / 2, h * 0.42, w * 0.86, 'plain', 48, '#f5f4f0', 900), says(g, 'underwear', w * 0.68, h * 0.8, w * 0.4, 'soft', 19, '#d9d8d4'); }],
    astor: plate(300, 115, '#1d2220', [['ΑΣΤΟΡ', 0.42, 'didot', 62, '#a9aaa3'], ['ΚΙΝΗΜΑΤΟΓΡΑΦΟΣ', 0.8, 'thin', 20, '#8b8d87']]),
    // a poster of the cinema: its shapes, without the film
    poster: [272, 248, (g, w, h) => { ground(g, w, h, '#1fa08a'); (g.fillStyle = '#d2543b'); for (const [x, y, a, b] of [[20, 26, 34, 20], [62, 20, 26, 26], [96, 26, 34, 20], [22, 58, 26, 22], [56, 56, 34, 24], [98, 60, 26, 20]]) g.fillRect(x, y, a, b); (g.fillStyle = '#173d38'), g.beginPath(), g.arc(w * 0.62, h * 0.38, 30, 0, 7), g.fill(), g.fillRect(w * 0.66, h * 0.52, 62, 38), g.fillRect(w * 0.74, h * 0.66, 7, 58), g.beginPath(), g.arc(w * 0.82, h * 0.33, 22, 0, 7), g.fill(), (g.fillStyle = '#e8ece6'), g.fillRect(w * 0.42, h * 0.87, w * 0.5, 16), g.beginPath(), g.moveTo(16, h * 0.6), g.lineTo(40, h * 0.68), g.lineTo(18, h * 0.76), g.fill(); }],
    planks: [450, 60, planks],
  },
  glows: [['S', 6, 1.4, 3, 2.4, 2.1, 1.9], ['S', 9.2, 1.4, 3, 2.4, 2.1, 1.9], ['S', 12.4, 1.4, 3, 2.4, 1.8, 1.6]],
};

/* Σταδίου 26, all glass, with a school */
const PANEL = 0xe3e1db;
/** The white gable of steel tubes on the glass. */
const gable = row(13, (k) => [-1, 1].map((s) => { const u = 6.95 + s * (0.1 + k * 0.215), y = 16.1 - k * 0.32; return ['S', u - 0.13, u + 0.13, y, y + 0.36, 0.42, 0.55, 0xf4f3ef]; }));
/** The bays of the wall shader do not mirror a blue sky as this glass does; those that stay have light at night. */
const lit = (c, k) => (c * 2 + k * 3) % 5 === 1;
const COLUMNS = [[1.7, 5], [5.45, 8.75], [9.2, 12.4]];
const delta = {
  name: 'stadiou-paparigopoulou delta', at: AT, seed: 3755, levels: 6, gf: 6.4, fh: 3.35, back: 0, first: 9, style: 5, paint: PANEL,
  ring: [[55, -14.2, 2], [57.7, -10.3, 2], [60.1, -11.9, 2], [65.3, -4.2, 0], [26.3, 21.9, 1], [18.5, 10.3, 2]],
  frames: { S: { wall: 4 } }, storeys: { 4: [[13.98, 'blind']] },
  plain: [['S', 0, null, -1.4, 3.3, 0, 0x201f1f], ['S', 0, null, 3.3, 6.4, 0, 0xc9c7c1]],
  panes: [...COLUMNS.flatMap(([a, z], c) => row(5, (k) => (lit(c, k) ? [['S', a, z, 6.4 + k * 3.2, 9.6 + k * 3.2, 0.04, BIG, OFFICE, 3, k + 1]] : []))), ['S', 1.7, 5.3, -0.7, 2.2, 0.05, BIG, OFFICE, 2], ['S', 6.2, 8.9, -0.8, 2.1, 0.05, BIG, OFFICE, 2], ['S', 9.9, 13.4, -0.7, 2.2, 0.05, BIG, OFFICE, 1]],
  boxes: [
    ...[[0, 1.6], [12.5, 13.98]].map(([a, z]) => ['S', a, z, 6.4, 23.1, 0, 0.4, 0xe9e2d3]), ...[5, 8.75].flatMap((u) => [['S', u, u + 0.18, 6.2, 22.6, 0, 0.42, 0xf0efeb], ['S', u + 0.27, u + 0.45, 6.2, 22.6, 0, 0.42, 0xf0efeb]]),
    ...row(5, (k) => [['S', 1.6, 12.5, 6.32 + k * 3.2, 6.5 + k * 3.2, 0, 0.16, 0xf0efeb], ['S', 1.6, 12.5, 7.3 + k * 3.2, 7.4 + k * 3.2, 0, 0.13, 0xf0efeb]]), ['S', 0, 13.98, 22.4, 23.15, 0, 0.45, 0xe9e2d3], ['S', -0.1, 13.98, 23.15, 23.45, 0, 1.1, 0xf0ece2],
    ...COLUMNS.flatMap(([a, z]) => [1, 2].map((k) => ['S', a + ((z - a) * k) / 3 - 0.05, a + ((z - a) * k) / 3 + 0.05, 6.4, 22.4, 0, 0.12, 0xf0efeb])), ...gable,
    // the ribs of the metal over the sign
    ...row(9, (k) => [['S', 1, 13.7, 4.78 + k * 0.17, 4.88 + k * 0.17, 0, 0.12, 0xdedcd6]]), ['S', 0.9, 13.98, 3.25, 4.7, 0, 0.5, 0x23201f], ['S', 0.9, 13.98, 4.7, 4.82, 0, 0.62, 0xf0efeb], ['S', 0.9, 13.98, 3.1, 3.25, 0, 0.62, 0xe4e2dd],
    ['S', 1, 5.6, 2.4, 3.1, 0, 0.9, 0x262424], ['S', 5.7, 13.8, 2.62, 3.05, 0, 0.8, 0xefe9e4], ...[1.2, 5.5, 9.2].map((u) => ['S', u, u + 0.55, -1.2, 2.6, 0, 0.25, 0x2a2828]), ['S', 0, 0.9, -1.2, 6.4, 0, 0.3, 0xe9e2d3],
  ],
  boards: [...COLUMNS.flatMap(([a, z], c) => row(5, (k) => (lit(c, k) ? [] : [['S', a, z, 6.4 + k * 3.2, 9.6 + k * 3.2, 0.05, 'sky']]))), ['S', 1.1, 10.6, 3.32, 4.62, 0.52, 'name', 0.6], ['S', 9.55, 10.55, 5.05, 6.05, 0.2, 'ring', 0.2], ['S', 5.8, 13.7, 2.64, 3.03, 0.83, 'red', 0.5], ['S', 1.1, 5.5, 2.45, 3.05, 0.93, 'shop', 0.4]],
  pictures: {
    sky: [120, 116, (g, w, h) => { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#a5cfe0'), f.addColorStop(0.55, '#6fa3bd'), f.addColorStop(1, '#487489'), (g.fillStyle = f), g.fillRect(0, 0, w, h); }],
    name: [700, 96, (g, w, h) => { ground(g, w, h, '#23201f'), says(g, 'ΙΕΚ ΔΕΛΤΑ', w * 0.36, h * 0.54, w * 0.68, 'plain', 82, '#f6f5f2', 900), says(g, '360', w * 0.85, h * 0.52, w * 0.26, 'thin', 84, '#f1f0ed'); }],
    ring: [100, 100, (g, w, h) => { ground(g, w, h, '#dedcd6'); g.strokeStyle = '#c8474d', g.lineWidth = 21, g.beginPath(), g.arc(w / 2, h / 2, 35, 0, 7), g.stroke(), (g.strokeStyle = '#e07b7c'), (g.lineWidth = 6), g.beginPath(), g.arc(w / 2 - 2, h / 2 - 2, 30, 2.6, 5.4), g.stroke(); }],
    // too small to be read on any photograph
    red: [500, 25, (g, w, h) => { ground(g, w, h, '#efe6e2'); g.fillStyle = '#cf3a33'; for (let x = 6, k = 0; x < w - 14; x += 13, k++) if (k % 8 !== 7) g.fillRect(x, 6 + (k % 3), 9, 14); }],
    shop: [330, 45, (g, w, h) => { ground(g, w, h, '#262424'); (g.fillStyle = '#e9e7e2'); for (const x of [0.7, 0.74, 0.79, 0.83]) g.fillRect(w * x, h * 0.3, 9, h * 0.42); (g.fillStyle = '#d3222a'), g.beginPath(), g.arc(w * 0.92, h / 2, 13, 0, 7), g.fill(); }],
  },
  glows: [['S', 3.4, 1.2, 3, 2, 2, 2], ['S', 7.5, 1.2, 3, 2, 2, 2], ['S', 11.6, 1.2, 3, 2, 2, 2]],
};

/* The pink house of Sugarfree, with its canopy of glass bricks */
const PINK = 0xddb7a4, TRIM = 0xd3c5aa, ORANGE = 0xbb5b3d, SAND = 0xa98a62, EDGE = 0xd9cba8;
const UP = { P: [1.85, 4.85, 7.75, 10.75], C: [1.43], S: [2.2, 4.7, 7.4] }, LONG = { P: 12.12, C: 2.85, S: 9.31 };
const shutters = (g, w, h) => { ground(g, w, h, '#2d5a53'), (g.fillStyle = '#22323a'), g.fillRect(w * 0.27, h * 0.05, w * 0.46, h * 0.95), (g.fillStyle = '#55737a'), g.fillRect(w * 0.31, h * 0.1, w * 0.17, h * 0.55), (g.fillStyle = '#2d5a53'), g.fillRect(w * 0.48, 0, w * 0.05, h), g.fillRect(w * 0.27, h * 0.3, w * 0.46, 4); for (const x of [0.03, 0.77]) { (g.fillStyle = '#1e423d'); for (let y = 6; y < h - 6; y += 5) g.fillRect(w * x, y, w * 0.2, 2); } };
const courses = (g, w, h) => { const r = dice(5); ground(g, w, h, '#a98a62'); for (let y = 0; y < 8; y++) for (let x = -r() * 60; x < w; x += 78) (g.fillStyle = ['#b2936a', '#a3845c', '#b89a72', '#9c7d57'][Math.floor(r() * 4)]), g.fillRect(x + 1, (y * h) / 8 + 1, 76, h / 8 - 2); (g.fillStyle = 'rgba(60,40,20,.35)'); for (let y = 0; y < 8; y++) g.fillRect(0, (y * h) / 8, w, 1.5); };
const heart = (g, x, y, s, col) => { (g.fillStyle = col), g.beginPath(), g.moveTo(x, y + s), g.bezierCurveTo(x - 1.5 * s, y - 0.1 * s, x - 0.8 * s, y - s, x, y - 0.25 * s), g.bezierCurveTo(x + 0.8 * s, y - s, x + 1.5 * s, y - 0.1 * s, x, y + s), g.fill(), g.beginPath(), g.arc(x - s * 0.1, y - s * 1.05, s * 0.3, 0, 7), g.fill(), (g.strokeStyle = col), (g.lineWidth = s * 0.16), g.beginPath(), g.moveTo(x - s * 1.3, y - s * 0.9), g.lineTo(x + s * 0.7, y - s * 0.2), g.moveTo(x - s * 1.2, y - s * 0.4), g.lineTo(x - s * 0.7, y - s * 0.9), g.stroke(); };
const all = (f) => Object.keys(UP).flatMap((s) => f(s, LONG[s], UP[s]));
const sugar = {
  name: 'stadiou-paparigopoulou sugarfree', at: AT, seed: 21251, levels: 5, gf: 6.2, fh: 3.35, back: 0, first: 9, style: 5, paint: PINK,
  // the map has no cut corner
  ring: [[-9.1, 30.9, 0], [-15.3, 21.4, 1], [-5.2, 14.7, 1], [-2.4, 15.25, 1], [2.9, 22.9, 0]],
  frames: { P: { wall: 1 }, C: { wall: 2 }, S: { wall: 3 } }, storeys: { 1: [[12.12, 'blind']], 2: [[2.85, 'blind']], 3: [[9.31, 'blind']] },
  plain: [...all((s) => [[s, 0, null, -1.3, 6.2, 0, SAND]]), ...all((s, l) => [[s, 0, l, 17.35, 19.05, 0.03, TRIM]]), ...all((s, l, us) => us.slice(1).map((u, k) => [s, us[k] + 0.75, u - 0.75, 17.55, 18.85, 0.05, ORANGE]))],
  panes: [...[1.85, 4.85, 7.75].map((u) => ['P', u - 1.1, u + 1.1, -0.1, 2.75, 0.07, BIG, CLOTHES, 1]), ['P', 10.1, 11.4, -0.4, 2.9, 0.07, DOOR], ['C', 0.75, 2.1, -0.5, 2.7, 0.07, BIG, CLOTHES, 1], ['S', 5.9, 8.4, -0.1, 2.75, 0.07, BIG, CLOTHES, 1], ['S', 2.7, 4.9, -0.1, 2.75, 0.07, BIG, CLOTHES, 1]],
  boxes: [
    // one storey over the canopy, two behind pilasters, one over the cornice
    ...all((s, l) => [[s, -0.15, l + 0.15, 16.6, 17.2, 0, 0.35, TRIM], [s, -0.3, l + 0.3, 17.2, 17.38, 0, 1.05, EDGE], [s, 0, l, 9.05, 9.25, 0, 0.12, TRIM], [s, 0, l, 19.05, 19.35, 0, 0.45, EDGE], [s, 0, l, 19.35, 20, -0.35, -0.02, EDGE]]),
    ...all((s, l, us) => [0, ...us.slice(1).map((u, k) => (us[k] + u) / 2 - 0.35), l - 0.5].map((u) => [s, u, Math.min(l, u + (u && u < l - 0.6 ? 0.7 : 0.5)), 9.3, 16.6, 0, 0.16, s === 'C' ? TRIM : 0xe0c0ae])),
    ...all((s, l, us) => us.flatMap((u) => [[s, u - 0.95, u + 0.95, 12.6, 13.35, 0, 0.12, TRIM], [s, u - 1.15, u + 1.15, 9.2, 9.42, 0, 0.95, EDGE], [s, u - 0.75, u + 0.75, 6.75, 6.9, 0, 0.15, TRIM]])),
    ...all((s, l) => [[s, -0.9, l + 0.9, 5.95, 6.3, 0, 2.4, EDGE], [s, 0, l, 5.75, 5.95, 0, 0.12, EDGE]]), ...[0.2, 3.35, 6.3, 9.25, 11.9].map((u) => ['P', u - 0.15, u + 0.15, 5.6, 5.95, 0, 2.2, EDGE]), ...[1, 3.45, 6, 8.7].map((u) => ['S', u - 0.15, u + 0.15, 5.6, 5.95, 0, 2.2, EDGE]),
  ],
  rails: [...all((s, l, us) => us.map((u) => [s, u - 1.12, u + 1.12, 9.42, 0.95, 0.92, 'ornate', 0x3b3b39])), ['C', -1.2, 3.6, 6.3, 0.8, 1.4, 'ornate', 0x3b3b39]],
  boards: [
    ...all((s, l) => [[s, 0, l, 2.98, 5.72, 0.03, s === 'C' ? 'cut' : 'courses']]), ...all((s, l, us) => us.flatMap((u) => [[s, u - 0.62, u + 0.62, 6.9, 8.6, 0.05, 'shutters'], [s, u - 0.65, u + 0.65, 9.45, 12.1, 0.05, 'shutters'], [s, u - 0.65, u + 0.65, 13.55, 15.7, 0.05, 'shutters'], [s, u - 0.62, u + 0.62, 17.55, 18.85, 0.08, 'shutters']])),
    ...[1.85, 4.85, 7.75].map((u) => ['P', u - 1.15, u + 1.15, 4.45, 5.4, 0.06, 'pale', 0.1]), ['P', 10.1, 11.4, 4.45, 5.4, 0.06, 'pale', 0.1], ['S', 2.7, 4.9, 4.45, 5.4, 0.06, 'pale', 0.1], ['S', 5.9, 8.4, 4.45, 5.4, 0.06, 'pale', 0.1],
    ['P', 2.9, 6.8, 3.05, 4.4, 0.09, 'sugar'], ['P', 10.12, 11.38, -0.38, 2.88, 0.1, 'leaves'], ['C', 0.75, 2.05, 2.95, 4.3, 0.09, 'heart'], ['S', 3, 6.9, 3.05, 4.4, 0.09, 'sugar'],
  ],
  // the glass bricks of the canopy, from below
  floors: [['P', [0.45, 3.6, 6.55, 9.5], 2.35], ['S', [-0.4, 1.3, 3.75, 6.3], 2.05], ['C', [-0.4, 1.6], 1.6]].flatMap(([f, us, w]) => us.map((u) => [f, [[u, 0.4], [u + w, 0.4], [u + w, 2.1], [u, 2.1]], 5.92, false, 0x8a918a])),
  pictures: {
    shutters: [80, 140, shutters], courses: [560, 126, courses], cut: [140, 126, courses], pale: [120, 50, (g, w, h) => { ground(g, w, h, '#7a8064'); const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#a6ad8d'), f.addColorStop(1, '#8b9276'), (g.fillStyle = f), g.fillRect(3, 3, w - 6, h - 6); }],
    sugar: [430, 149, (g, w, h) => { courses(g, w, h); says(g, 'Sugarfree', w / 2 + 3, h * 0.7 + 4, w * 0.93, 'brush', 96, '#5f4a30'), says(g, 'Sugarfree', w / 2, h * 0.7, w * 0.93, 'brush', 96, '#f3eee4'), heart(g, w * 0.47, h * 0.28, 20, '#f3eee4'); }],
    // the wrought iron of the front door of the flats: ears of leaves over dark glass
    leaves: [126, 326, (g, w, h) => {
      ground(g, w, h, '#26332f'), (g.fillStyle = '#46564f'), g.fillRect(8, 8, w - 16, h * 0.17), g.fillRect(8, h * 0.23, w - 16, h * 0.57);
      g.strokeStyle = '#17211e', g.lineWidth = 3; for (const x of [0.17, 0.39, 0.61, 0.83]) { g.beginPath(), g.moveTo(w * x, h * 0.23), g.lineTo(w * x, h * 0.8), g.stroke(); for (let y = 0.27; y < 0.78; y += 0.055) g.beginPath(), g.moveTo(w * (x - 0.09), h * y), g.quadraticCurveTo(w * (x - 0.07), h * (y + 0.05), w * x, h * (y + 0.06)), g.quadraticCurveTo(w * (x + 0.07), h * (y + 0.05), w * (x + 0.09), h * y), g.stroke(); }
      (g.fillStyle = '#17211e'), g.fillRect(w * 0.48, h * 0.22, 5, h * 0.78), g.beginPath(), g.ellipse(w / 2, h * 0.11, w * 0.4, h * 0.06, 0, 0, 7), g.stroke();
    }],
    heart: [140, 146, (g, w, h) => { courses(g, w, h), heart(g, w * 0.5, h * 0.52, 36, '#d6c8b0'); }],
  },
  glows: [['P', 3.4, 1.4, 3.2, 2.3, 2.1, 1.8], ['P', 7.7, 1.4, 3, 2.3, 2.1, 1.8], ['C', 1.4, 1.3, 3, 2.3, 2, 1.7], ['S', 7, 1.4, 3, 2.3, 2.1, 1.8]],
};

/* Παπαρηγοπούλου, the offices next to it, with the delicatessen Εκλεκτόν */
const MARBLE = 0xcfccc4, rib = (k) => 5.2 + k * 2.95;
const deli = {
  name: 'stadiou-paparigopoulou deli', at: AT, seed: 21246, levels: 9, gf: 5.2, fh: 2.95, back: 0, first: 9, style: 5, paint: MARBLE,
  ring: [[-15.3, 21.4, 0], [-9.1, 30.9, 0], [-3.2, 39.2, 2], [-5.2, 40.6, 2], [-4.4, 41.9, 2], [-10.3, 45.8, 2], [-9.2, 47.6, 2], [-12.5, 49.9, 2], [-26.8, 29.1, 1]],
  frames: { P: { wall: 8 } }, storeys: { 8: [[13.84, 'blind']] },
  plain: [['P', 0, null, -1.3, 3.9, 0, 0x26221f], ['P', 0, null, 3.9, 5.2, 0, 0xdedbd3]],
  panes: [['P', 0.9, 4.3, -0.2, 2.6, 0.05, BIG, CAFE, 2], ['P', 4.9, 9, -0.2, 2.6, 0.05, BIG, CAFE, 2], ['P', 9.6, 13.4, -0.4, 2.6, 0.05, BIG, CAFE, 2], ...row(2, (k) => [['P', 0.7, 13.2, rib(k) + 0.2, rib(k) + 2.7, 0.05, BIG, OFFICE, 4, k + 1]]), ...row(6, (k) => [['P', 0.7, 13.2, rib(k + 2) + 0.95, rib(k + 2) + 2.55, 0.05, BAND, 0, 5, k + 3]])],
  boxes: [
    ...row(6, (k) => [['P', 0, 13.84, rib(k + 2) - 0.15, rib(k + 2) + 0.9, 0, 0.32, 0xd9d6ce], ['P', 0.7, 13.2, rib(k + 2) + 0.9, rib(k + 2) + 0.98, 0, 0.5, 0xb9b6ae]]), ['P', 0, 13.84, rib(1) - 0.15, rib(1) + 0.18, 0, 0.25, 0xd9d6ce], ['P', 0, 0.65, 5.2, 28.8, 0, 0.35, 0xc3c0b8], ['P', 13.2, 13.84, 5.2, 28.8, 0, 0.35, 0xc3c0b8],
    ['P', 0, 13.84, 28.6, 28.95, 0, 0.6, 0xd9d6ce], ['P', 0, 13.84, 31, 31.2, 0.2, 0.5, 0xc9c6be], ...[0, 4.5, 9, 13.5].map((u) => ['P', u, u + 0.25, 28.8, 31, 0.2, 0.45, 0xc9c6be]),
    ['P', 0.3, 13.6, 3.55, 3.85, 0, 2.2, 0x47433f], ['P', 0.3, 13.6, 3.42, 3.5, 2.05, 2.2, 0xf3ead2], ['P', 0.7, 13.6, 2.7, 3.45, 0, 0.35, 0x1b1a19], ['P', 0, 0.7, -1.3, 3.9, 0, 0.3, 0xc3c0b8], ...[4.35, 9.05].map((u) => ['P', u, u + 0.5, -1.3, 2.7, 0, 0.3, 0x9c8263]),
  ],
  boards: [['P', 7.1, 10.4, 2.72, 3.42, 0.38, 'deli', 0.7], ['P', 1.1, 3.3, 2.72, 3.42, 0.38, 'pattern', 0.3], ['P', 5.9, 13.2, 4.2, 4.9, 0.04, 'megaron']],
  pictures: {
    deli: [340, 72, (g, w, h) => { ground(g, w, h, '#1b1a19'), says(g, 'εκλεκτόν', w / 2, h * 0.4, w * 0.8, 'soft', 50, '#f6e6c6'), says(g, 'deli grocery', w * 0.62, h * 0.86, w * 0.5, 'thin', 15, '#d9ccb2'); }],
    pattern: [220, 70, (g, w, h) => { ground(g, w, h, '#c9b98d'); g.strokeStyle = '#3a3021', g.lineWidth = 6; for (const [x, d] of [[h / 2, 0], [h * 1.55, 1], [h * 2.6, 0]]) for (let s = 8; s < h * 0.75; s += 13) g.beginPath(), d ? g.arc(x, h / 2, s * 0.7, 0, 7) : (g.moveTo(x - s, h / 2), g.lineTo(x, h / 2 - s), g.lineTo(x + s, h / 2), g.lineTo(x, h / 2 + s), g.closePath()), g.stroke(); }],
    megaron: plate(438, 42, '#dedbd3', [['ΜΕΓΑΡΟΝ', 0.54, 'thin', 34, '#6f6a62']]),
  },
  glows: [['P', 2.8, 1.6, 3.4, 2.5, 2.1, 1.4], ['P', 7, 1.6, 3.4, 2.5, 2.1, 1.4], ['P', 11.4, 1.6, 3.4, 2.5, 2.1, 1.4]],
};

/* Σταδίου 27, a white mansion half behind the trees */
const WHITE = 0xddd7c9, SHADE = 0xc9c2b2;
const columns = (us, y0, y1) => us.flatMap((u) => [['S', u - 0.2, u + 0.2, y0, y1, 0, 0.3, 0xe9e4d8], ['S', u - 0.3, u + 0.3, y1, y1 + 0.3, 0, 0.4, 0xe9e4d8], ['S', u - 0.28, u + 0.28, y0, y0 + 0.25, 0, 0.36, 0xe9e4d8]]);
const PILLARS = [0.4, 2.15, 3.9, 8.83, 10.58, 12.33], LIGHTS = [1.28, 3.03, 9.7, 11.45];
const mansion = {
  name: 'stadiou-paparigopoulou mansion', at: AT, seed: 21253, levels: 3, gf: 5.5, fh: 3.85, back: 0, first: 9, style: 5, paint: WHITE,
  ring: [[-9.1, 30.9, 0], [2.9, 22.9, 1], [10.1, 33.4, 0], [-1.9, 41.1, 0]],
  frames: { S: { wall: 1 } }, storeys: { 1: [[12.73, 'blind']] },
  plain: [['S', 0, null, -1.2, 5.5, 0, SHADE]],
  panes: [...[2.15, 6.37, 10.58].map((u) => ['S', u - 1.05, u + 1.05, -0.3, 2.6, 0.05, BIG, SMALL]), ...[5.7, 9.65].flatMap((y, k) => [...LIGHTS.map((u) => ['S', u - 0.5, u + 0.5, y, y + 2.5, 0.05, FRENCH, 0, 1, k + 1]), ['S', 5.2, 7.54, y, y + 2.5, 0.05, FRENCH, 0, 2, k + 1]])],
  boxes: [
    ...columns(PILLARS, 5.7, 8.5), ...columns(PILLARS, 9.6, 12.3), ...columns([4.85, 7.89], 9.6, 12.3), ['S', 0, 12.73, 5.2, 5.6, 0, 0.45, 0xe9e4d8], ['S', 0, 12.73, 8.85, 9.45, 0, 0.45, 0xe9e4d8], ['S', 0, 12.73, 12.65, 13, 0, 0.5, 0xe9e4d8], ['S', -0.1, 12.73, 13, 13.25, 0, 1.05, 0xefeadf], ...row(16, (k) => [['S', 0.25 + k * 0.8, 0.5 + k * 0.8, 12.65, 13, 0.5, 0.9, 0xe9e4d8]]),
    ...[0, 3.6, 8.5, 12.1].map((u) => ['S', u, u + 0.6, 13.25, 14.35, 0, 0.35, 0xe9e4d8]), ['S', 0, 4.2, 14.2, 14.4, -0.02, 0.4, 0xefeadf], ['S', 8.5, 12.7, 14.2, 14.4, -0.02, 0.4, 0xefeadf], ...[0, 1, 2, 3].map((k) => ['S', 4.5 + k * 0.42, 8.24 - k * 0.42, 13.25 + k * 0.3, 13.55 + k * 0.3, 0, 0.4, 0xe9e4d8]),
    ...[0.35, 4, 8.15, 11.8].map((u) => ['S', u, u + 0.6, -1, 4.9, 0, 0.25, 0xe9e4d8]), ['S', 0, 12.73, 4.9, 5.2, 0, 0.3, 0xe9e4d8],
  ],
  rails: [['S', 0.5, 3.8, 9.5, 0.95, 0.42, 'ornate', 0x4a4a48], ['S', 8.95, 12.2, 9.5, 0.95, 0.42, 'ornate', 0x4a4a48], ['S', 4.9, 7.8, 9.5, 0.95, 0.42, 'ornate', 0x4a4a48], ['S', 0.6, 3.6, 13.3, 0.9, 0.15, 'bars', 0xefeadf], ['S', 9.1, 12.1, 13.3, 0.9, 0.15, 'bars', 0xefeadf]],
  boards: [2.15, 6.37, 10.58].map((u) => ['S', u - 1.5, u + 1.5, 2.6, 4.75, 0.06, 'arch', 0.1]),
  pictures: { arch: [210, 150, archHead('#2f3f55')] },
  glows: [['S', 10.6, 1.2, 2.6, 2, 1.9, 1.6]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_25': { 3768: zara, 3756: astor, 3759: tezenis, 3755: delta, 21251: sugar, 21246: deli, 21253: mansion } };
