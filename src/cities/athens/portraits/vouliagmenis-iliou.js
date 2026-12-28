// Λεωφόρος Βουλιαγμένης with Ηλία Ηλιού. Measured on Mapillary 1176361379861217, 2805390816434373, 1919583621762519, 5054211427981418, 182698644093565 (early 2022), 142323385069110, 172806351944512,
// 2176454562515933, 450533923654461, 612523120399536 and 747159066733489 (May 2022). See src/world/portrait.js for what the numbers are.
import { BIG, CAFE, DOOR, OFFICE, ground, plate, says } from './draw.js';

const AT = [-48, 1826];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const fade = (g, x, y, w, h, a, b) => { const f = g.createLinearGradient(x, y, x + w * 0.4, y + h); f.addColorStop(0, a), f.addColorStop(1, b), (g.fillStyle = f), g.fillRect(x, y, w, h); };

/** The same picture on a smaller canvas, for what nobody comes near: all pictures of a corner share one budget. */
const less = (k, [w, h, draw]) => [Math.round(w * k), Math.round(h * k), (g) => (g.scale(k, k), draw(g, w, h))];

/** Mirror glass in pale frames, with the sky in it above and the street below. */
const mirror = (cols, rows, seed) => (g, w, h) => {
  const r = dice(seed), a = w / cols, b = h / rows;
  for (let k = 0; k < cols; k++) for (let q = 0; q < rows; q++) {
    const low = q / rows, t = r() * 0.16 + low * 0.75;
    fade(g, k * a, q * b, a, b, `rgb(${120 - 80 * t},${170 - 95 * t},${215 - 100 * t})`, `rgb(${95 - 65 * t},${140 - 80 * t},${190 - 95 * t})`);
  }
  (g.fillStyle = '#c9d2d8'); for (let k = 0; k <= cols; k++) g.fillRect(k * a - 1, 0, 2.4, h); for (let q = 0; q <= rows; q++) g.fillRect(0, q * b - 1, w, 2.4);
};
/** Letters that nobody can read, as sprayed on shutters and pillars. */
const tag = (back, inks, seed, slats) => (g, w, h) => {
  const r = dice(seed); ground(g, w, h, back);
  if (slats) for (let y = 0; y < h; y += 7) (g.fillStyle = 'rgba(0,0,0,.22)'), g.fillRect(0, y, w, 2);
  g.lineCap = g.lineJoin = 'round';
  inks.forEach((col, k) => {
    let x = w * (0.08 + 0.12 * r()); const y = h * (0.45 + 0.3 * r()), q = h * 0.2;
    g.strokeStyle = col, g.lineWidth = k ? 3.5 : 8; g.beginPath(), g.moveTo(x, y);
    while (x < w * 0.86) { const d = q * (0.6 + r()); g.bezierCurveTo(x, y - q * 1.6 * r(), x + d, y - q * 1.8, x + d * 0.7, y + q * r()), (x += d); }
    g.stroke();
  });
};
const slats = (col, gap = 6) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = 'rgba(0,0,0,.28)'); for (let y = 0; y < h; y += gap) g.fillRect(0, y, w, gap * 0.35); };

const WHITE = 0xf2f1ee, STONE = 0xe9e8e5, ORANGE = 0xe0581e, LIME = 0x5fae2b, WINE = 0x7a1f3c;
const RIBS = [[3.5, 0x4aa3c4], [7.3, 0x2fa35c], [11.1, 0xe2bf2e], [14.9, 0xc94a94], [18.7, 0x3f9cc0], [22.5, 0x2fa35c], [26.3, 0xe6c42c]];
/** The flags on the hotel's window, in rounds. */
function flags(g, w, h) {
  ground(g, w, h, '#e4d22c'); const r = dice(9), C = ['#c8202c', '#1f4fa0', '#f3f1ea', '#1f8a4a', '#e88a1c', '#17181a'];
  for (let k = 0; k < 26; k++) {
    const x = w * (0.1 + 0.2 * (k % 5)) + 6 * r(), y = h * (0.1 + 0.17 * Math.floor(k / 5)) + (k % 2) * 8; if ((k * 7) % 5 === 1) continue;
    g.save(), g.beginPath(), g.arc(x, y, h * 0.072, 0, 7), g.clip();
    for (let q = 0; q < 3; q++) (g.fillStyle = C[Math.floor(6 * r())]), k % 2 ? g.fillRect(x - 20 + q * 11, y - 20, 11, 40) : g.fillRect(x - 20, y - 15 + q * 10, 40, 10);
    g.restore();
  }
}
function ibis(g, w, h) {
  ground(g, w, h, '#5fae2b'); (g.fillStyle = '#ffffff');
  says(g, 'ibis', w * 0.22, h * 0.5, w * 0.36, 'round', h * 0.66, '#fff', 800), says(g, 'STYLES', w * 0.68, h * 0.55, w * 0.48, 'plain', h * 0.4, '#fff', 600);
}
const pillow = (g, w, h) => { ground(g, w, h, '#5fae2b'); (g.fillStyle = '#3f8a1c'), g.beginPath(), g.roundRect(w * 0.1, h * 0.14, w * 0.8, h * 0.72, 14), g.fill(); says(g, 'ibis', w / 2, h * 0.52, w * 0.6, 'round', h * 0.4, '#fff', 800); };

const ibisHotel = {
  name: 'vouliagmenis-iliou ibis', at: AT, seed: 14180, levels: 5, gf: 4.6, fh: 3.3, back: 0, first: 9, paint: WHITE,
  ring: [[12.5, -57.7, 2], [14.7, -57.8, 2], [15.8, -52.6, 2], [14, -52.2, 2], [16.6, -38.8, 2], [18.9, -39.5, 2], [20.1, -35.6, 2], [22.7, -36.4, 1], [25.4, -25.6, 1], [20.5, -23.7, 1], [20.2, -26.7, 1], [3.3, -23.1, 1], [-1.4, -54.4, 1]],
  frames: { W: { wall: 11 } },
  storeys: { 11: [[31.65, 'blind', { tint: 0xe2e2e4 }]] },
  plain: [['W', 0, null, -0.8, 4.6, -3, 0x4a4648]],
  panes: [...[[0.4, 3.4], [4.6, 7.4], [8.4, 11.2], [12.3, 15], [16, 18.8], [19.8, 21.4]].map(([a, z]) => ['W', a, z, 0.1, 2.5, -2.94, BIG, OFFICE]), ['W', 23.6, 26, 0.05, 2.45, -2.6, DOOR],
    ...[1, 5, 9, 13, 17, 21, 25].map((a) => ['W', a, a + 3.6, 3.15, 4.4, -2.94, BIG, OFFICE])],
  boxes: [
    ['W', 0, 22.1, 2.5, 3.1, -3, -2.75, ORANGE], ['W', 27.5, 31, 2.5, 3.1, -3, -2.75, ORANGE], ['W', 21.5, 27.4, -0.4, 3.3, -3, -2.66, LIME],
    ['W', 0, 1.1, -0.8, 4.6, -3, 0, STONE], ['W', 30.9, 31.65, -0.8, 4.6, -3, 0, STONE],
    ...RIBS.flatMap(([u, col]) => [['W', u, u + 1, -0.8, 4.6, -0.9, 0, 0xb9bac2], ['W', u - 0.16, u - 0.02, 0, 4.6, -0.3, 0.08, col]]),
    // the long white sill over the pillars, the fins in colours and the blinds between them
    ['W', 1.8, 27.8, 4.55, 6, 0, 0.75, 0xeceaea], ['W', 27.8, 31.65, 4.55, 6, 0, 0.2, 0xeceaea], ['W', 0, 1.8, 4.55, 6, 0, 0.2, 0xeceaea], ['W', 0, 31.65, 17.6, 18.7, -0.3, 0.2, 0xeceaea], ['W', 27.4, 31, 18.7, 19.5, -3, -0.2, 0xd9d8d8],
    ...RIBS.flatMap(([u, col], k) => [['W', u - 0.3, u - 0.18, 7.5 - (k ? 0 : 0.9), 17.7, 0.05, 0.95, col], ['W', u + 0.12, u + 0.24, 7.5 - (k ? 0 : 0.9), 17.7, 0.05, 0.95, col], ...Array.from({ length: 13 }, (_, q) => ['W', u - 0.2, u + 0.14, 7.7 + q * 0.78, 7.98 + q * 0.78, 0.3, 0.8, col])]),
    ...RIBS.slice(0, 6).flatMap(([u], k) => [0, 1, 2].flatMap((s) => Array.from({ length: (k + s) % 3 ? 3 : 5 }, (_, q) => ['W', u + 0.26, u + 3.48, 10.3 + s * 3.2 - q * 0.32, 10.5 + s * 3.2 - q * 0.32, 0.25, 0.6, q % 2 ? WINE : 0x8f2f4e]))),
    ['W', 28, 31.65, 8, 8.06, 0, 0.03, 0xb4b4b8], ['W', 28, 31.65, 11.3, 11.36, 0, 0.03, 0xb4b4b8], ['W', 28, 31.65, 14.6, 14.66, 0, 0.03, 0xb4b4b8],
  ],
  floors: [['W', [[0, 0], [31.65, 0], [31.65, -3], [0, -3]], 4.55, false, 0xa65a34]],
  boards: [['W', 1.9, 27.7, 6.05, 7.45, 0.06, 'ribbon', 0.02], ...[9, 12.3, 15.6].flatMap((y) => [['W', 3.9, 26.2, y - 0.4, y + 1.5, 0.05, 'ribbon', 0.02], ['W', 28.2, 31, y, y + 1.25, 0.05, 'pane', 0.02], ['W', 0.4, 3, y, y + 1.25, 0.05, 'pane', 0.02]]), ['W', 28.2, 31, 6.1, 7.35, 0.22, 'pane', 0.02],
    ['W', 23.4, 26.5, 2.5, 3.25, -2.63, 'ibis', 0.8], ['W', 21.8, 22.4, 1.2, 1.8, -2.63, 'pillow', 0.8], ['W', 27.6, 30.8, 0.2, 2.45, -2.9, 'flags', 0.35], ['W', 9, 10.4, 1.75, 2.35, -2.7, 'yellow', 0.9]],
  pictures: { ribbon: [512, 36, (g, w, h) => { fade(g, 0, 0, w, h, '#a7c2bd', '#567672'); (g.fillStyle = '#d9dcda'); for (let k = 0; k <= 16; k++) g.fillRect((w * k) / 16 - 1.5, 0, 3, h); }], pane: [90, 40, (g, w, h) => { fade(g, 0, 0, w, h, '#a9bfc6', '#4b6068'); (g.fillStyle = '#e6e6e6'); for (const k of [0, 0.34, 0.67, 0.98]) g.fillRect(w * k, 0, 2.5, h); }],
    ibis: [310, 75, ibis], pillow: [70, 70, pillow], flags: less(0.7, [320, 225, flags]), yellow: plate(90, 40, '#f0b41c', [['ibis', 0.52, 'round', 26, '#ffffff']]) },
  glows: [['W', 25, -1.2, 4, 1.4, 2.2, 0.9], ['W', 29, -1, 3, 2.4, 2, 1], ['W', 14, -1, 4, 2.4, 1.6, 1]],
};

const glass = {
  name: 'vouliagmenis-iliou glass', at: AT, seed: 14179, levels: 6, gf: 4.2, fh: 3.3, back: 0, first: 9, paint: WHITE,
  ring: [[16.4, -25.9, 1], [17.3, -20.7, 1], [21.5, -21.3, 1], [23.1, -15.8, 1], [8.7, -11.4, 1], [8, -16.3, 1], [4.3, -15.1, 1], [3.3, -23.1, 1]],
  frames: { E: { wall: 2 }, S: { wall: 3 }, T: { wall: 4 }, K: { wall: 5 }, W: { wall: 6 } },
  storeys: { 2: [[5.73, 'blind']], 3: [[15.06, 'blind']], 4: [[4.95, 'blind']], 5: [[3.89, 'blind']], 6: [[8.06, 'blind']] },
  plain: [['S', 0, null, -0.8, 4.2, -3.6, 0xcfc8b8], ['W', 0, null, -0.8, 4.2, -2.4, 0x2b3a78], ['K', 0, null, -0.8, 4.2, -3, 0x2b3a78], ['T', 0, null, -0.8, 4.2, -0.6, 0xd6d4cf], ['E', 0, null, -0.8, 4.2, 0, 0xcfc8b8]],
  panes: [['S', 1.4, 5.1, 0.1, 2.9, -3.55, BIG, OFFICE]],
  boxes: [
    // the frame of stone that goes up through all storeys
    ...[[0, 1.15], [5.05, 5.75], [9.65, 10.35], [14.25, 15.06]].flatMap(([a, z]) => [['S', a, z, -0.8, 4.2, -0.9, 0.1, STONE], ['S', a, z, 4.2, 20.7, 0, 0.35, STONE]]), ['S', 0, 15.06, 19.6, 21.5, -0.3, 0.36, STONE], ['S', 1.1, 14.3, 4.05, 4.5, -0.3, 0.3, 0x8a8f94],
    ['W', 0, 0.7, -0.8, 20.7, 0, 0.3, STONE], ['W', 7.2, 8.06, -0.8, 20.7, 0, 0.3, STONE], ['W', 0, 8.06, 19.5, 21.2, -0.3, 0.31, STONE], ['K', 3.1, 3.89, -0.8, 4.2, -0.8, 0.02, STONE], ['K', 0, 0.7, -0.8, 4.2, -0.8, 0.02, STONE], ['K', 0, 3.89, 20.5, 21.2, -0.3, 0.05, STONE], ['T', 0, 4.95, 20.5, 21.2, -0.3, 0.05, STONE],
    ...[6.6, 9, 11.4, 13.8, 16.2, 18.6].flatMap((y) => [['K', 0, 3.89, y, y + 0.05, 0, 0.02, 0xa9a8a4], ['T', 0, 4.95, y, y + 0.05, 0, 0.02, 0xa9a8a4]]),
    // the beam of concrete over the cars at its side
    ['S', 15.06, 20, 3.5, 4.3, -1.2, 0.1, 0xdedcd6], ['S', 19.3, 20, -0.8, 3.5, -1.2, 0.1, 0xdedcd6],
  ],
  floors: [['S', [[0, 0], [15.06, 0], [15.06, -3.6], [0, -3.6]], 4.1, false, 0xc9c6be], ['W', [[0, 0], [8.06, 0], [8.06, -2.4], [0, -2.4]], 4.1, false, 0xc9c6be], ['K', [[0, 0], [3.89, 0], [3.89, -3], [0, -3]], 4.12, false, 0xc9c6be]],
  boards: [['S', 1.15, 5.05, 4.5, 19.6, 0.08, 'tall', 0], ['S', 5.75, 9.65, 4.5, 19.6, 0.08, 'tall', 0], ['S', 10.35, 14.25, 4.5, 19.6, 0.08, 'tall', 0], ['W', 0.7, 7.2, 4.3, 19.5, 0.08, 'wide', 0], ['K', 0.5, 3.6, 18.75, 20.1, 0.06, 'top', 0],
    ['W', 1, 6.9, 0, 3.5, -2.34, 'wild', 0], ['K', 0.7, 3.1, 0, 3.5, -2.94, 'blue', 0], ['S', 6.4, 9.4, 0.3, 2.2, -3.55, 'spray', 0], ['S', 10.6, 13.8, 0.3, 2, -3.55, 'spray2', 0], ['K', 3.2, 3.8, 2.2, 2.6, 0.05, 'street', 0]],
  pictures: { tall: less(0.75, [160, 520, mirror(4, 13, 4)]), wide: less(0.65, [220, 440, mirror(6, 11, 21)]), top: [110, 48, mirror(4, 1, 6)], wild: less(0.7, [330, 196, tag('#33427f', ['#e9ecee', '#1d1f24', '#6db5a6'], 15, true)]), blue: [90, 130, slats('#2b3a80')], spray: [210, 130, tag('#cfc8b8', ['#3f9a4b', '#17181a'], 8)], spray2: [220, 116, tag('#cfc8b8', ['#8a4aa0', '#c43a5c'], 31)],
    street: plate(80, 52, '#22479a', [['ΗΛΙΑ ΗΛΙΟΥ', 0.5, 'plain', 14, '#fff']]) },
};

const SLATE = 0x3b3d48, SLATE2 = 0x474a55, SHELL = 0xe8e6e2;
const square = (f, u, y, w = 1.6, h = 1.65) => [[f, u - 0.1, u + w + 0.1, y - 0.1, y + h + 0.1, 0, 0.05, 0xd7dade], [f, u, u + w, y, y + h, 0.07, 'win', 0]];
const HOLES = [...[1.2, 4, 6.8, 9.6, 12.4, 16.2, 19, 21.8, 24.6].flatMap((u) => [square('N', u, 9.5), square('N', u, 12.8)]), ...[1.4, 4, 8.6, 10.7, 13.2].flatMap((u) => [square('W', u, 6.3), square('W', u, 9.6), square('W', u, 12.9)]), square('N', 22.6, 6.3), square('N', 25, 6.3)];
function elta(at) {
  return (g, w, h) => { ground(g, w, h, '#20386f'); (g.fillStyle = '#e8b21e'), g.fillRect(4, h * 0.14, h * 0.72, h * 0.72), says(g, 'ΕΛΤΑ', 4 + h * 0.36, h * 0.5, h * 0.64, 'plain', h * 0.26, '#20386f');
    g.strokeStyle = '#d2452c', g.lineWidth = 3, g.beginPath(), g.arc(w * at - h * 3.1, h * 0.5, h * 0.24, 3.6, 6.4), g.stroke(); says(g, 'Ελληνικά Ταχυδρομεία', w * at, h * 0.54, w * 0.4, 'plain', h * 0.52, '#eef0f4', 500); };
}
const post = {
  name: 'vouliagmenis-iliou post', at: AT, seed: 4468, levels: 6, gf: 5.2, fh: 3.3, back: 1, first: 9, paint: SLATE,
  ring: [[37.6, 6.6, 1], [40.4, 15.4, 2], [36.7, 16.6, 2], [37.2, 18.2, 2], [25.5, 22, 2], [27.1, 27, 1], [16.5, 30.3, 1], [11.6, 15, 1]],
  frames: { N: { wall: 7 }, W: { wall: 6 } },
  storeys: { 7: [[27.32, 'blind']], 6: [[16.07, 'blind']] },
  plain: [['N', 0, 24.2, -0.8, 5.2, -1.6, 0x2f323c], ['W', 1.6, null, -0.8, 5.2, -3.1, 0x2f323c]],
  panes: [['W', 3.4, 7, 0.1, 2.5, -3.04, BIG, OFFICE, 2], ['N', 19.8, 23.2, 0.9, 2.4, -1.54, BIG, OFFICE]],
  boxes: [
    ...HOLES.map(([b]) => b),
    ['W', 0, 2.4, -0.8, 5.2, -1, 0.06, SLATE2], ['W', 7.4, 8.5, -0.8, 18.4, -0.9, 0.12, SLATE2], ['W', 15.1, 16.07, -0.8, 18.4, -1, 0.06, SLATE2], ['W', 0, 2.2, 5.2, 18.4, 0, 0.12, SLATE2], ['N', 26.3, 27.32, -0.8, 5.2, -1, 0.05, SLATE2], ['N', 0, 0.8, -0.8, 5.2, -1.6, 0, SLATE],
    // the long balcony of the first floor
    ['N', 0, 20.6, 5, 6.4, 0, 1.3, 0x3a3f50], ['N', 7.2, 7.4, 6.4, 15, 0, 0.12, 0xc9ccd0], ['N', 14.3, 14.5, 6.4, 18, 0, 0.12, 0xc9ccd0],
    // the two white boxes of the fourth floor, with the balcony next to them, and the roof
    ['N', 0, 14.2, 15, 16.5, 0, 1.7, SHELL], ['N', 0, 14.2, 18.1, 19.2, 0, 1.7, SHELL], ...[0, 6.9, 13.7].map((u) => ['N', u, u + 0.5, 16.5, 18.1, 0, 1.7, SHELL]), ['N', 14.5, 23.4, 16.2, 17.4, 0, 1.5, SHELL], ['N', 14.4, 27.32, 15, 18.5, 0, 0.03, 0xdad8d4], ['N', 14.2, 24, 21.5, 22.2, -1, 1.4, SHELL], ['W', 0, 16.07, 18.2, 18.7, -0.2, 0.2, SLATE2],
    ['W', 2.4, 15.1, 5.15, 5.3, 0, 0.05, 0x23262e],
  ],
  floors: [['W', [[0, 0], [16.07, 0], [16.07, -3.1], [0, -3.1]], 5.1, false, 0xb8a99c], ['N', [[0, 0], [24.3, 0], [24.3, -1.6], [0, -1.6]], 5.1, false, 0xb8a99c]],
  rails: [['N', 0, 20.6, 6.4, 0.85, 1.25, 'bars', 0xb9bdc4], ['N', 0.5, 13.7, 16.5, 0.7, 1.6, 'bars', 0x5d626c], ['N', 14.5, 23.4, 17.4, 0.5, 1.4, 'bars', 0xb9bdc4]],
  boards: [...HOLES.map(([, b]) => b), ...[1, 5, 9, 13.2].map((u) => ['N', u, u + 3.4, 0, 4.6, -1.54, 'tin', 0]), ['N', 17.2, 19.6, 0, 3.1, -1.54, 'tin', 0], ['W', 7.6, 11, 0, 3.05, -3.04, 'tin', 0], ['W', 11.6, 14.8, 0, 3.2, -3.04, 'sprayed', 0], ['N', 17.1, 24.1, 3.15, 3.85, -1.45, 'elta1', 0.7], ['W', 2.4, 11.2, 3.1, 3.8, -2.95, 'elta2', 0.7],
    ['N', 23.45, 24, 0.5, 1.7, -1.4, 'box', 0.05], ['W', 0.1, 2.3, 0.4, 2.2, 0.08, 'bills', 0], ['N', 23, 24.3, 11.2, 15, 0.16, 'let', 0], ['N', 0.6, 13.7, 16.55, 18.05, 0.06, 'dark', 0], ['N', 15, 22.6, 16.3, 18.1, 0.08, 'dark', 0]],
  pictures: { win: [64, 66, (g, w, h) => fade(g, 0, 0, w, h, '#a9bfd6', '#50698a')], tin: less(0.6, [170, 220, slats('#565350', 7)]), sprayed: less(0.7, [200, 190, tag('#8f8b86', ['#a8344c', '#2a2b2f'], 12, true)]), elta1: [560, 56, elta(0.45)], elta2: [600, 48, elta(0.4)], box: plate(44, 96, '#eab71c', [['ΕΛΤΑ', 0.25, 'plain', 14, '#20386f']]),
    bills: less(0.8, [220, 180, (g, w, h) => { tag('#474a55', ['#dfe1e6', '#b9bdc6'], 40)(g, w, h); [['#6b2a50', 0], ['#a9231d', 0.26], ['#77305a', 0.5], ['#cf2f7c', 0.76]].forEach(([c, x]) => { (g.fillStyle = c), g.fillRect(w * x, h * 0.52, w * 0.23, h * 0.36), (g.fillStyle = 'rgba(255,255,255,.6)'); for (let q = 0; q < 4; q++) g.fillRect(w * x + 6, h * (0.58 + 0.07 * q), w * 0.15, 2.5); }); }]),
    let: [80, 234, (g, w, h) => { ground(g, w, h, '#d9d3c8'); g.save(), g.translate(w * 0.42, h * 0.5), g.rotate(-Math.PI / 2), says(g, 'ΕΝΟΙΚΙΑΖΕΤΑΙ', 0, 0, h * 0.9, 'plain', 34, '#b3312a'), g.restore(); }], dark: [300, 48, (g, w, h) => { fade(g, 0, 0, w, h, '#50555c', '#24272c'); (g.fillStyle = '#d6d5d1'); for (let k = 1; k < 6; k++) g.fillRect((w * k) / 6, 0, 3, h); }] },
  glows: [['W', 5, -1.4, 3.4, 2, 2.1, 2], ['N', 21.4, -0.4, 3, 1.8, 2, 2]],
};

const AMBER = 0xd98a1e, LIMEWASH = 0xd6d1c9, SHUTTER = 0x6e3a30;
const oils = (g, w, h) => {
  ground(g, w, h, '#31284a'); says(g, 'ΛΙΠΑΝΤΙΚΑ', w * 0.2, h * 0.68, w * 0.34, 'plain', h * 0.42, '#e2a63a'), says(g, 'CHIEF OIL', w * 0.2, h * 0.24, w * 0.2, 'plain', h * 0.24, '#d2332a');
  (g.fillStyle = '#d2332a'), g.beginPath(), g.ellipse(w * 0.52, h * 0.48, w * 0.12, h * 0.24, 0, 0, 7), g.fill(), says(g, 'ΕΙΣΑΓΩΓΕΣ', w * 0.52, h * 0.13, w * 0.18, 'plain', h * 0.17, '#e9e4da'), says(g, 'ΠΑΡΜΑΚΛΗΣ', w * 0.52, h * 0.5, w * 0.2, 'plain', h * 0.24, '#f0c64a'), says(g, 'ΑΝΤΙΠΡΟΣΩΠΕΙΕΣ', w * 0.52, h * 0.86, w * 0.2, 'plain', h * 0.16, '#e9e4da');
  says(g, 'ΜΠΑΤΑΡΙΕΣ', w * 0.83, h * 0.38, w * 0.3, 'plain', h * 0.42, '#f1efe8'), says(g, 'ΠΑΝΤΟΣ ΤΥΠΟΥ', w * 0.83, h * 0.76, w * 0.3, 'plain', h * 0.26, '#f1efe8');
};
function garage(g, w, h) {
  ground(g, w, h, '#1f1618'); const r = dice(17);
  (g.fillStyle = '#efece2'), g.fillRect(0, 0, w, h * 0.13); ['VEGA', 'Dolan', 'PHŒNIX', 'BOSCH', 'DETA'].forEach((t, k) => says(g, t, w * (0.1 + 0.2 * k), h * 0.07, w * 0.16, 'plain', h * 0.09, k === 3 ? '#c8202c' : '#26304a'));
  for (let q = 0; q < 3; q++) for (let k = 0; k < 18; k++) (g.fillStyle = ['#d9d6cc', '#c33a2a', '#3a4f86', '#d8a02c', '#5a5c60'][Math.floor(5 * r())]), g.fillRect(w * 0.04 + (k * w) / 19.5, h * (0.36 + 0.2 * q) - 14 * r(), w * 0.036, h * 0.1 + 8);
  (g.fillStyle = '#b3241f'); for (let k = 0; k <= 5; k++) g.fillRect((w * k) / 5 - 5, h * 0.13, 10, h); g.fillRect(0, h * 0.13, w, 6), g.fillRect(0, h * 0.93, w, h * 0.07); says(g, 'MOTUL', w * 0.5, h * 0.24, w * 0.14, 'plain', h * 0.08, '#e9e4da');
}
const battery = {
  name: 'vouliagmenis-iliou batteries', at: AT, seed: 17848, levels: 2, gf: 4.4, fh: 3.7, back: 0, first: 9, paint: LIMEWASH,
  ring: [[-12.8, 27.4, 1], [-2.4, 25, 1], [0.7, 35.8, 1], [-10.7, 37.7, 1], [-11.7, 32, 1]],
  frames: { N: { wall: 0 }, E: { wall: 1 }, S: { wall: 2 } },
  storeys: { 0: [[10.67, 'blind']], 1: [[11.24, 'blind']], 2: [[11.55, 'blind', { tint: 0xb9a89a }]] },
  plain: [['E', 0, null, -0.8, 4.4, -2.6, 0xc46d1c], ['N', 0, null, -0.8, 4.4, 0, AMBER], ['S', 0, null, -0.8, 4.4, 0, 0xa89484]],
  panes: [],
  boxes: [
    ...[[0, 0.55], [2.1, 3.1], [6.4, 7.2], [10.5, 11.24]].map(([a, z]) => ['E', a, z, -0.8, 4.1, -0.6, 0.03, AMBER]), ['E', 0, 11.24, 3.95, 4.42, -0.5, 0.05, AMBER], ['E', 0, 0.3, -0.8, 4.4, -2.6, -0.5, AMBER], ['E', 10.95, 11.24, -0.8, 4.4, -2.6, -0.5, AMBER],
    ['E', 1.6, 11.24, 4.42, 4.68, 0, 1.25, 0xd9a052], ['E', 1.4, 11.24, 8, 8.35, 0, 1.45, 0xb9b3aa], ['E', 1.5, 11.2, 7.9, 8, 0, 1.4, 0x6d4039], ['E', 0, 11.24, 8.1, 8.75, -0.4, 0.02, LIMEWASH], ['N', 0, 10.67, 8.1, 8.9, -0.4, 0.03, LIMEWASH],
    ...[2.7, 4.8, 6.7, 9.1].map((u, k) => ['E', u, u + 1.35, k % 2 ? 5.35 : 4.7, 7.2, 0, 0.05, SHUTTER]), ...[2.7, 4.8, 6.7, 9.1].map((u) => ['E', u - 0.12, u + 1.47, 7.2, 7.32, 0, 0.09, 0xe6e2da]),
    ['E', 3.4, 4.2, 2.9, 3.6, -2.55, -2.2, 0xd6d4cc], ['E', 0.8, 1.1, 1, 4.4, 0, 0.1, 0xcfcac0], ['E', -1.5, 0.1, -0.2, 2.6, 0.5, 0.62, 0xdccb7a], ['N', 1.2, 4.6, 1, 2.9, 0, 0.03, 0x33241c],
  ],
  floors: [['E', [[0, 0], [11.24, 0], [11.24, -2.6], [0, -2.6]], 3.95, false, 0xb9782c]],
  rails: [['E', 1.6, 11.24, 4.68, 0.95, 1.2, 'ornate', 0xd8d3c9], ['E', 1.4, 11.24, 8.35, 0.95, 1.4, 'ornate', 0xd8d3c9]],
  boards: [['E', 4.6, 10.9, 2.75, 3.9, -2.5, 'oils', 0.35], ['E', 4.6, 10.9, 0, 2.7, -2.53, 'garage', 0.4], ['E', 0.8, 4.2, 0.9, 2.6, -2.5, 'faded', 0], ['E', 2.3, 2.9, 1, 3.1, 0.06, 'down1', 0], ['E', 6.5, 7.1, 1, 3.1, 0.06, 'down2', 0], ['E', -1.5, 0.1, -0.1, 2.55, 0.65, 'centre', 0],
    ['N', 0.2, 4.6, 3, 4.3, 0.06, 'batteries', 0.1], ['N', 1.1, 4.3, 4.6, 5.7, 0.04, 'black', 0], ['N', 5.2, 10.2, 0, 2.6, 0.05, 'pink', 0]],
  pictures: { oils: less(0.8, [690, 126, oils]), garage: less(0.62, [560, 240, garage]), faded: plate(240, 120, '#a8906c', [['ΜΠΑΤΑΡΙΕΣ', 0.3, 'plain', 34, '#8a3a2a'], ['ΛΙΠΑΝΤΙΚΑ', 0.66, 'plain', 34, '#8a3a2a']]),
    down1: [48, 168, (g, w, h) => { ground(g, w, h, '#2b1a1c'); g.save(), g.translate(w / 2, h / 2), g.rotate(-Math.PI / 2), says(g, 'ΑΥΤΟΚΙΝΗΤΩΝ', 0, 0, h * 0.92, 'plain', 25, '#e9e4da'), g.restore(); }], down2: [48, 168, (g, w, h) => { ground(g, w, h, '#2b1a1c'); g.save(), g.translate(w / 2, h / 2), g.rotate(-Math.PI / 2), says(g, 'ΜΠΑΤΑΡΙΕΣ', 0, 0, h * 0.9, 'plain', 30, '#d8332a'), g.restore(); }],
    centre: [140, 232, (g, w, h) => { ground(g, w, h, '#e4d489'); (g.fillStyle = '#d9cfc4'), g.fillRect(0, 0, w, h * 0.3); says(g, 'ΚΕΝΤΡΟ', w / 2, h * 0.08, w * 0.9, 'plain', 28, '#b52a22'), says(g, 'ΜΠΑΤΑΡΙΩΝ', w / 2, h * 0.21, w * 0.92, 'plain', 25, '#b52a22'), says(g, '100%', w / 2, h * 0.41, w * 0.8, 'plain', 40, '#c8301f'); [['BOSCH', '#c8202c'], ['DETA', '#26304a'], ['PHŒNIX', '#17181a']].forEach(([t, c], k) => { (g.fillStyle = '#f1efe8'), g.fillRect(4, h * (0.54 + 0.15 * k), w - 8, h * 0.12), says(g, t, w / 2, h * (0.605 + 0.15 * k), w * 0.8, 'plain', 23, c); }); }],
    batteries: less(0.7, plate(440, 130, '#4a2030', [['ΜΠΑΤΑΡΙΕΣ', 0.32, 'plain', 58, '#e9a93a'], ['ΠΑΝΤΟΣ ΤΥΠΟΥ', 0.74, 'plain', 44, '#e9e4da']])), black: [270, 92, tag('#d6d1c9', ['#17181a', '#17181a'], 5)], pink: less(0.7, [330, 170, tag('#d98a1e', ['#e3cfd2', '#b04a4a', '#efe9e4'], 23)]) },
  glows: [['E', 7.6, -1.2, 3.6, 2.4, 1.6, 1.1]],
};

const POLE = 0x6b8f74, BAR = 0x5b7d64;
/** The panels of the blind wall: every storey was painted by whoever lives there. */
const panels = (g, w, h) => {
  const r = dice(3), rows = ['#ead9b4', '#ecdcb2', '#e9d6ae', '#dfb9a0'];
  rows.forEach((c, k) => {
    const y = (h * k) / 4; (g.fillStyle = c), g.fillRect(0, y, w, h / 4); if (k === 2) (g.fillStyle = '#ecd27e'), g.fillRect(w * 0.5, y, w * 0.5, h / 4); if (k === 1) (g.fillStyle = '#e6d0ae'), g.fillRect(0, y, w * 0.47, h / 4);
    (g.fillStyle = '#8f8b84'), g.fillRect(0, y - 4, w, 9), (g.fillStyle = '#a79c8a'), g.fillRect(w * 0.41, y + h * 0.03, w * 0.05, h * 0.075);
    for (let q = 0; q < 60; q++) (g.fillStyle = `rgba(120,90,60,${0.04 + 0.08 * r()})`), g.fillRect(w * r(), y + h * 0.02, 3 + 9 * r(), h * 0.2 * r());
  });
  (g.fillStyle = '#c9b390'), g.fillRect(w * 0.47, 0, w * 0.025, h), (g.fillStyle = '#3a3530'), g.fillRect(w * 0.49, 0, w * 0.03, h * 0.16);
};
const wood = plate(330, 170, '#eceae4', []);
wood[2] = (g, w, h) => { ground(g, w, h, '#eceae4'); (g.fillStyle = '#c9302c'), g.fillRect(0, 0, w, h * 0.4); says(g, 'ΧΑΡΙΤΟΣ', w / 2, h * 0.21, w * 0.86, 'plain', h * 0.34, '#fff'), says(g, 'ΞΥΛΑ-ΚΑΡΒΟΥΝΑ-ΦΥΤΑ', w / 2, h * 0.56, w * 0.94, 'plain', h * 0.24, '#22242a'); (g.fillStyle = '#55585c'), g.fillRect(w * 0.15, h * 0.76, w * 0.7, 5), g.fillRect(w * 0.22, h * 0.88, w * 0.56, 5); };
const flats = {
  name: 'vouliagmenis-iliou flats', at: AT, seed: 19249, levels: 5, gf: 4.6, fh: 3.2, back: 0, first: 1, paint: 0xe3d9c6, slab: [0.4, 0xd9d4c9],
  ring: [[-13.5, -31.2, 1], [-10.6, -17, 1], [-23.8, -14.7, 1], [-25.3, -29.2, 1]],
  frames: { E: { wall: 0 }, S: { wall: 1 }, W: { wall: 2 } },
  storeys: { 0: [[1.2, 'blind'], [7.4, 'flats', { deep: 1.5, tint: 0xa8523c }], [13.6, 'flats', { deep: 1.5, tint: 0xa8523c }], [14.49, 'blind']], 1: [[13.4, 'blind']], 2: [[1, 'blind'], [13.4, 'flats'], [14.58, 'blind']] },
  plain: [['E', 0, null, -0.8, 4.6, -3, 0x3a3634], ['S', 0, null, -0.8, 4.6, 0, 0xddd8cc], ['W', 0, null, -0.8, 4.6, 0, 0xb8ad9c]],
  panes: [['E', 5.4, 7, 0.4, 3.2, -2.94, BIG, OFFICE], ['E', 7.3, 8.2, 0, 3.2, -2.94, DOOR], ['E', 8.5, 10.3, 0.7, 3.2, -2.94, BIG, OFFICE]],
  boxes: [
    ...[[0, 0.9], [4.1, 5], [9.6, 10.5], [13.7, 14.49]].map(([a, z]) => ['E', a, z, -0.8, 4.2, -0.8, 0.02, 0xc9bca6]), ['E', 0, 14.49, 4.1, 4.62, -0.6, 0, 0xb9ab97], ['E', 0, 0.2, -0.8, 4.6, -3, -0.7, 0xddd8cc], ['E', 14.3, 14.49, -0.8, 4.6, -3, -0.7, 0xddd8cc], ['S', 0, 13.4, 17.35, 17.75, -0.3, 0.04, 0xb5ab98],
    // the green pergola of the square, and behind its grilles the logs and the charcoal
    ...[-6, -2.6, 1, 4.6, 8.2, 11.8, 15].flatMap((u) => [2.6, 7.4].flatMap((o) => [['S', u, u + 0.16, -0.3, 3.3, o, o + 0.16, POLE], ['S', u + 0.62, u + 0.78, -0.3, 3.3, o, o + 0.16, POLE], ...[0.7, 1.4, 2.1].map((y) => ['S', u + 0.14, u + 0.64, y, y + 0.1, o + 0.03, o + 0.13, BAR])])),
    ...[2.55, 7.35].map((o) => ['S', -6.4, 16.2, 2.95, 3.12, o, o + 0.2, POLE]), ...Array.from({ length: 28 }, (_, k) => ['S', -6.2 + 0.8 * k, -6.1 + 0.8 * k, 3.12, 3.24, 2.2, 7.9, 0x5b4636]),
    ['S', 0.4, 12.6, 0, 2.2, 3.2, 6.6, 0x4d3527], ['S', 0.2, 12.8, 2.2, 2.42, 3, 6.9, 0xc95a22], ['S', 0.2, 12.8, 1.85, 2.2, 6.85, 6.95, 0xd4642a], ['S', 8.3, 12, 3.4, 3.5, 7.2, 7.3, 0x7d7b75], ['S', 8.5, 8.6, 3.1, 3.5, 7.2, 7.3, 0x7d7b75],
  ],
  cloths: [['E', 1.4, 7.2, 10.45, 1.6, 1, 0xd1603a], ['E', 7.7, 13.4, 10.45, 1.6, 1, 0xc4532f], ['E', 1.4, 7.2, 13.65, 1.6, 1.1, 0xcf7a34], ['E', 7.7, 13.4, 16.85, 1.6, 1.1, 0xc4532f], ['E', 1.4, 7.2, 16.85, 1.6, 0.9, 0xb9452c]], sun: true,
  floors: [['E', [[0, 0], [14.49, 0], [14.49, -3], [0, -3]], 4.12, false, 0xd6c8b2]],
  rails: [['S', 0, 13.4, 17.75, 0.8, -0.2, 'ornate', 0x4b4741]],
  hedges: [['E', 5.4, 6.8, -2.2, 0.8]],
  boards: [['S', 0.02, 13.38, 4.7, 17.35, 0.05, 'panels', 0], ['S', 8.4, 11.8, 3.5, 5.2, 7.35, 'wood', 0.1], ['S', 0.6, 12.4, 0.05, 2.15, 6.64, 'logs', 0.05], ['S', 7.6, 10.4, 0.45, 1.9, 6.9, 'coal', 0.05],
    ['E', 0.95, 5.3, 2.4, 3.9, -2.93, 'moto', 0.35], ['E', 0.95, 5.3, 0, 2.38, -2.93, 'bikes', 0.3], ['E', 10.8, 14.2, 0, 3.4, -2.93, 'shut', 0], ['E', 8.22, 8.48, 0.9, 3, -2.9, 'nikolas', 0.2], ['E', 9.6, 12.6, 3.2, 4.4, 0.2, 'photo', 0.2], ['E', 4.15, 4.95, 0.2, 3, 0.06, 'marks', 0], ['E', 9.65, 10.45, 0.2, 2.6, 0.06, 'marks2', 0]],
  pictures: { panels: less(0.62, [400, 380, panels]), wood,
    logs: less(0.8, [480, 86, (g, w, h) => { const r = dice(77); ground(g, w, h, '#241b16'); for (let k = 0; k < 700; k++) { const x = w * r(), y = h * (0.1 + 0.9 * r()), q = 1.8 + 2.6 * r(); (g.fillStyle = ['#7d5a3c', '#5f4229', '#8c6c4a', '#4a3221', '#3a2a1e'][k % 5]), g.beginPath(), g.ellipse(x, y, q * 1.2, q, 0, 0, 7), g.fill(); } (g.fillStyle = 'rgba(25,25,25,.6)'); for (let x = 0; x < w; x += 9) g.fillRect(x, 0, 1.5, h); for (let y = 0; y < h; y += 9) g.fillRect(0, y, w, 1.5); (g.fillStyle = '#c3c7c5'), g.fillRect(w * 0.3, h * 0.2, 60, h * 0.8); }]),
    coal: less(0.7, plate(260, 134, '#e6e3da', [['ΞΥΛΑ ΤΖΑΚΙΟΥ', 0.18, 'plain', 32, '#a3262a'], ['ΡΕΤΣΙΝΙΕΣ', 0.45, 'plain', 32, '#a3262a'], ['ΚΑΡΒΟΥΝΑ', 0.78, 'plain', 44, '#1d1f22']])),
    moto: less(0.8, plate(440, 150, '#1b1c1d', [['PYROS BAROUX', 0.3, 'plain', 60, '#4f9a3c'], ['MOTO WORKSHOP', 0.62, 'plain', 28, '#dfe0dc'], ['CUSTOMIZING · PARTS · TIG WELDING', 0.84, 'plain', 18, '#c9cac6']])),
    bikes: less(0.75, [340, 186, (g, w, h) => { fade(g, 0, 0, w, h, '#2a2b2d', '#101113'); (g.fillStyle = '#d6d6d2'), g.fillRect(w * 0.66, 0, w * 0.3, h * 0.96); (g.fillStyle = '#26282a'); for (let k = 0; k < 9; k++) g.fillRect(w * (0.68 + 0.032 * k), 0, 5, h); (g.fillStyle = '#e8e6df'), g.beginPath(), g.arc(w * 0.28, h * 0.42, 24, 0, 7), g.fill(), says(g, 'FUCHS', w * 0.28, h * 0.42, 44, 'plain', 14, '#b3241f'), says(g, 'AKRAPOVIČ', w * 0.24, h * 0.84, w * 0.4, 'plain', 24, '#eceae4'); g.strokeStyle = '#8e9092', g.lineWidth = 4; for (const x of [0.46, 0.58]) g.beginPath(), g.arc(w * x, h * 0.8, 17, 0, 7), g.stroke(); }]),
    shut: less(0.7, [230, 220, tag('#3d3a38', ['#8f2a30', '#1a1a1b'], 61, true)]), nikolas: [28, 200, (g, w, h) => { ground(g, w, h, '#ecebe6'); [...'PHOTO'].forEach((c, k) => says(g, c, w / 2, h * (0.1 + 0.19 * k), w, 'plain', 23, '#c2332d')); }], photo: less(0.7, plate(300, 120, '#e6e2d8', [['PHOTONIKOLAS', 0.3, 'plain', 36, '#c2332d'], ['DIGITAL CENTER', 0.62, 'plain', 28, '#c2332d']])),
    marks: [80, 280, tag('#a99d8a', ['#2a2826', '#3a3a58', '#2a2826'], 19)], marks2: [80, 240, tag('#a99d8a', ['#57504c', '#a03a48'], 52)] },
  glows: [['E', 3, -1.4, 3, 1.8, 1.9, 1.7], ['E', 8, -1.4, 3, 2.4, 2, 1.4]],
};

const PLASTER = 0xb9b7b1, LEMON = 0xe8c93c;
const yellow = {
  name: 'vouliagmenis-iliou yellow', at: AT, seed: 19248, levels: 5, gf: 5, fh: 3.3, back: 0, first: 9, paint: PLASTER,
  ring: [[-57.1, 5.1, 1], [-60.3, -4.1, 1], [-35, -12.7, 1], [-30.4, 0.6, 1], [-51.5, 7.8, 1], [-52.9, 3.7, 1]],
  frames: { N: { wall: 1 }, E: { wall: 2 }, S: { wall: 3 } },
  storeys: { 2: [[14.07, 'blind']], 3: [[22.3, 'blind', { tint: 0xe6e3da }]] },
  plain: [['E', 0, null, -0.8, 5, 0, PLASTER], ['S', 0, null, -0.8, 5, 0, 0xddd9ce], ['N', 0, null, -0.8, 5, 0, PLASTER]],
  panes: [...[1.2, 6.4, 11.6, 16.8].map((u) => ['S', u, u + 4.4, 0.2, 2.9, 0.04, BIG, CAFE]), ...[1.2, 6.4, 11.6, 16.8].map((u) => ['S', u, u + 4.4, 3.7, 4.9, 0.04, BIG, OFFICE])],
  boxes: [
    ...[0, 1, 2, 3].flatMap((k) => [['S', 0.5, 21.8, 5.1 + 3.3 * k, 6.25 + 3.3 * k, 0, 0.12, LEMON], ['S', 0, 22.3, 7.85 + 3.3 * k, 8.4 + 3.3 * k, 0, 0.1, 0xe6e3da]]), ...[0, 5.5, 10.9, 16.3, 21.8].map((u) => ['S', u, u + 0.5, -0.8, 18.2, 0, 0.2, 0xe6e3da]), ['S', 0, 22.3, 18.1, 18.9, -0.3, 0.14, 0xd9d5ca], ['E', 0, 14.07, 18.2, 18.9, -0.3, 0.03, 0xa6a49e],
    // the red wall of the café at its side, and the tables behind plants
    ['E', 3.2, 14.07, 4, 5.4, 0, 0.35, 0x9c3a30], ['E', 5, 14.07, -0.8, 4, 0, 0.3, 0x7c2a26], ['E', 3.1, 3.4, -0.4, 3.6, 3.6, 3.75, 0xd9d2c2], ['E', 9, 9.2, -0.4, 3, 3.6, 3.75, 0xd9d2c2], ['E', 13.8, 14, -0.4, 3, 3.6, 3.75, 0xd9d2c2], ['E', 1, 14, -0.4, 0.55, 3.7, 4.2, 0xcfc8ba],
  ],
  cloths: [['S', 0.6, 5.4, 3.6, 1.6, 0.8, 0xe6d28a], ['S', 6.1, 10.8, 3.6, 1.6, 0.8, 0xe6d28a], ['S', 11.5, 16.2, 3.6, 1.6, 0.8, 0xe6d28a], ['E', 0.1, 4.6, 4.5, 2, 0.9, 0xe6d28a, 0.06], ['E', 3.4, 9, 3.6, 3.4, 0.7, 0xe3cf9a, 0.36], ['E', 9.2, 14, 3.4, 3.4, 0.7, 0xe3cf9a, 0.36]],
  hedges: [['E', 1.2, 13.8, 3.95, 1.3]],
  boards: [...[0, 1, 2, 3].flatMap((k) => [0.55, 6.02, 11.42, 16.82].map((u) => ['S', u, u + 4.95, 6.25 + 3.3 * k, 7.85 + 3.3 * k, 0.05, 'band', 0.02])), ['E', 0.05, 13.9, 5.5, 18.1, 0.05, 'burnt', 0], ['S', 0.6, 5.4, 3.62, 4.6, 0.16, 'cafe', 0.5], ['E', 0.5, 4.4, 0, 3.4, 0.05, 'door', 0.3]],
  pictures: { band: [240, 78, (g, w, h) => { fade(g, 0, 0, w, h, '#8fa3ad', '#38464f'); (g.fillStyle = '#dcdad2'); for (let k = 0; k <= 5; k++) g.fillRect((w * k) / 5 - 2, 0, 4, h); }],
    burnt: less(0.68, [400, 364, (g, w, h) => {
      const r = dice(29); ground(g, w, h, '#b9b7b1'); fade(g, 0, h * 0.18, w * 0.62, h * 0.4, '#bfb0a4', '#c1b5aa'); (g.fillStyle = '#8f949c'), g.fillRect(0, h * 0.225, w * 0.62, 4);
      for (let k = 0; k < 90; k++) (g.fillStyle = `rgba(90,85,80,${0.03 + 0.05 * r()})`), g.fillRect(w * r(), h * r() * 0.6, 4 + 12 * r(), h * 0.4 * r());
      for (let k = 0; k < 520; k++) { const u = r(), v = (r() + r() - 1) * (0.05 + 0.07 * u); (g.fillStyle = `rgba(22,20,20,${0.05 + 0.07 * r()})`), g.beginPath(), g.ellipse(w * (0.4 + v), h * (0.58 + 0.42 * u), 3 + 7 * u, 10 + 16 * r(), 0, 0, 7), g.fill(); }
      g.strokeStyle = '#4a4949', g.lineWidth = 5, g.lineCap = g.lineJoin = 'round';
      for (const [y, n] of [[0.72, 5], [0.88, 3]]) for (let k = 0; k < n; k++) { const x = w * (0.05 + 0.062 * k), q = h * 0.09, a = r(), c = r(); g.beginPath(), g.moveTo(x, h * y - q * a * 0.5), g.lineTo(x + 5 + 5 * c, h * y + q * 0.5), g.lineTo(x + 10, h * y - q * 0.2 * c), g.lineTo(x + 15, h * y + q * 0.45), g.lineTo(x + 19, h * y - q * (0.3 + 0.4 * a)), k % 2 && g.lineTo(x + 6, h * y - q * 0.1), g.stroke(); }
      (g.fillStyle = '#26262a'); for (let k = 0; k < 9; k++) g.beginPath(), g.ellipse(w * (0.66 + 0.035 * k), h * (0.95 - 0.02 * (k % 3)), 9, 11 + 6 * r(), 0.4, 0, 7), g.fill();
    }]), cafe: plate(340, 70, '#3a3026', [['CAFE · SNACK', 0.52, 'plain', 38, '#f0dfae']]), door: [250, 216, (g, w, h) => { fade(g, 0, 0, w, h, '#4a4034', '#1c1814'); (g.fillStyle = '#d7cdb8'); for (const k of [0, 0.32, 0.65, 0.97]) g.fillRect(w * k, 0, 7, h); g.fillRect(0, h * 0.24, w, 5); }] },
  glows: [['S', 4, 1.4, 4, 2.4, 1.9, 1.1], ['E', 7, 2.4, 4.4, 2.2, 1.6, 0.9]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_34': { 14180: ibisHotel, 14179: glass, 4468: post, 17848: battery, 19249: flats, 19248: yellow } };

// All pictures of a street lie on one canvas: a line that runs over the edge of its own would show on somebody else's sign.
const inside = ([w, h, draw]) => [w, h, (g) => { g.save(), g.beginPath(), g.rect(0, 0, w, h), g.clip(), draw(g, w, h), g.restore(); }];
for (const p of Object.values(PORTRAITS).flatMap((houses) => Object.values(houses))) for (const k of Object.keys(p.pictures)) p.pictures[k] = inside(p.pictures[k]);
