// Πανεπιστημίου with Πεσμαζόγλου, measured on panoramas of April 2022 and November 2021 (Mapillary 959685358036796, 999419467372694, 5134032756673140, 1063933610838879, 107764441760452, 466370208359827, 497405031904922, 1286578015166693, 495290238983652, 743519240361277, 978702046182997, 1514743635586922, 1592161157833245, 1957557011098142, 155071093666576, 2279765008832610).
// The Αρσάκειο on the fourth corner is a famous building and has a model of its own. The jeweller's sign carries the names of persons, so it has strokes instead.
import { BIG, CAFE, DOOR, OFFICE, PHARMACY, SHOP, ground, plate, says } from './draw.js';

const AT = [-249, -665], WINDOW = 2, BAND = 6;
const range = (n) => Array.from({ length: n }, (_, k) => k);
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;

/** Iron bars before a dark window, with a round ornament in the middle. */
const grille = (g, w, h) => {
  ground(g, w, h, '#a18a68'), (g.fillStyle = '#1f2327'), g.fillRect(6, 6, w - 12, h - 6), (g.fillStyle = '#50585c');
  for (let x = 12; x < w - 8; x += 10) g.fillRect(x, 6, 4, h);
  for (const y of [0.1, 0.36, 0.64, 0.92]) g.fillRect(6, h * y, w - 12, 5);
  g.strokeStyle = '#5d666a', g.lineWidth = 5, g.beginPath(), g.ellipse(w / 2, h / 2, w * 0.15, h * 0.13, 0, 0, 7), g.stroke();
};
/** Slats let down over the whole window, in a stone frame. */
const slats = (frame, col, line) => (g, w, h) => {
  ground(g, w, h, frame), (g.fillStyle = 'rgba(40,30,20,.45)'), g.fillRect(w * 0.1, h * 0.06, w * 0.8, h * 0.9), (g.fillStyle = col), g.fillRect(w * 0.14, h * 0.09, w * 0.75, h * 0.87), (g.fillStyle = line);
  for (let y = h * 0.09; y < h * 0.95; y += 5) g.fillRect(w * 0.14, y, w * 0.75, 1.5);
};
const roller = (seed, inks) => (g, w, h) => {
  const r = dice(seed); ground(g, w, h, '#a5a49f'); for (let y = 0; y < h; y += 7) (g.fillStyle = '#7f7e7a'), g.fillRect(0, y, w, 2);
  if (!inks) return;
  (g.globalAlpha = 0.75), (g.fillStyle = inks[0]), g.fillRect(0, h * 0.42, w, h * 0.5), (g.globalAlpha = 1);
  g.lineCap = g.lineJoin = 'round';
  for (const [col, wide] of [[inks[1], 13], [inks[2], 5]]) {
    const q = dice(seed * 3); g.strokeStyle = col, g.lineWidth = wide, g.beginPath();
    for (let k = 0; k < 5; k++) { const x = w * (0.14 + 0.17 * k), y = h * 0.67; g.moveTo(x - 10, y - 24 - 8 * q()), g.bezierCurveTo(x + 34, y - 40 * q(), x - 34, y + 20 * q(), x + 14, y + 26), g.quadraticCurveTo(x + 24 * q(), y, x + 8, y - 26); }
    g.stroke();
  }
  for (let k = 0; k < 4; k++) (g.strokeStyle = inks[2]), (g.lineWidth = 2), g.beginPath(), g.moveTo(w * r(), h * 0.3), g.quadraticCurveTo(w * r(), h * (0.2 + 0.2 * r()), w * r(), h * 0.34), g.stroke();
};

const SAND = 0xc9b087, BROWN = 0xb0926a, STONE = 0xcdc6bc, WHITE = 0xe9e5da;
const FRONT = range(7).map((k) => 3.4 + 3.78 * k), SIDE = [3.8, 9.3, 13.2, 17.1, 21, 24.9, 29.3];
const both = (f) => [...FRONT.map((u, k) => f('P', u, k === 3)), ...SIDE.map((u, k) => f('S', u, k === 6))];
const alpha = {
  name: 'panepistimiou-pesmazoglou alpha', at: AT, seed: 24539, levels: 5, gf: 7, fh: 3.2, back: 0, first: 9, style: 5, paint: SAND,
  // the map lets it reach three metres out into Πεσμαζόγλου
  ring: [[-8, 14.5, 1], [8.5, 38.9, 0], [-15.6, 55, 2], [-21.3, 46.5, 2], [-23.8, 48.2, 2], [-34.6, 32.3, 1]],
  frames: { P: { wall: 0 }, S: { wall: 5 }, G: { wall: 0, from: [46, -5.5], to: [60, -5.5] } },
  storeys: { 0: [[29.45, 'blind']], 5: [[32.01, 'blind']] },
  plain: [['P', 0, null, -0.8, 7, 0, BROWN], ['S', 0, null, -0.8, 7, 0, BROWN]],
  panes: [],
  boxes: [
    ...[['P', 29.45], ['S', 32]].flatMap(([f, l]) => [[f, 0, l, -0.8, 2.1, 0, 0.14, STONE], [f, 0, l, 6.75, 7, 0, 0.22, SAND], [f, 0, l, 14.3, 14.55, 0, 0.16, SAND], [f, 0, l, 7, 7.25, 0, 0.1, SAND],
      ...range(8).map((k) => [f, 0, l, 2.3 + 0.56 * k, 2.33 + 0.56 * k, 0, 0.02, 0x86704f]),
      [f, 0.05, 1.7, 7.25, 14.3, 0, 0.12, SAND], [f, l - 1.7, l - 0.05, 7.25, 14.3, 0, 0.12, SAND]]),
    // pilasters over two storeys, short ones above
    ...FRONT.slice(1).flatMap((u) => [['P', u - 2.05, u - 1.47, 7.25, 13.6, 0, 0.16, 0xd0b88f], ['P', u - 2.12, u - 1.4, 13.6, 14.3, 0, 0.26, 0xd6c19b], ['P', u - 2.05, u - 1.47, 14.55, 17.6, 0, 0.1, 0xd0b88f]]),
    ...SIDE.slice(1).flatMap((u) => [['S', u - 2.15, u - 1.6, 7.25, 13.6, 0, 0.16, 0xd0b88f], ['S', u - 2.22, u - 1.53, 13.6, 14.3, 0, 0.26, 0xd6c19b], ['S', u - 2.15, u - 1.6, 14.55, 17.6, 0, 0.1, 0xd0b88f]]),
    ...both((f, u, door) => [f, u - 0.2, u + 0.2, 5.55, 6.4, 0, door ? 0.05 : 0.2, 0xc3a57a]), ...both((f, u, door) => [f, u - 1.15, u + 1.15, 2.45, 2.62, 0, door ? 0.05 : 0.2, 0xc3a57a]),
    // the marble round the doors
    ...[['P', FRONT[3]], ['S', SIDE[6]]].flatMap(([f, u]) => [[f, u - 2.1, u - 1.2, -0.7, 5.7, 0, 0.45, WHITE], [f, u + 1.2, u + 2.1, -0.7, 5.7, 0, 0.45, WHITE], [f, u - 2.25, u + 2.25, 5.7, 6.5, 0, 0.5, WHITE], [f, u - 2.5, u + 2.5, 6.5, 6.8, 0, 0.75, WHITE], [f, u - 2.2, u + 2.2, -0.7, 0.2, 0, 0.9, STONE]]),
    ['P', 0, 2.2, 19.8, 20.6, -2.2, 0, SAND], ['P', 27.25, 29.45, 19.8, 20.6, -2.2, 0, SAND],
  ],
  sweeps: [{ path: [['P', 0], ['P'], ['S', null]], col: 0xd2bc96, profile: [[0, 17.7], [0.2, 17.75], [0.25, 18.2], [1.15, 18.45], [1.2, 18.9], [0, 19]] }],
  boards: [
    ...both((f, u, door) => (door ? [f, u - 1.2, u + 1.2, 0.2, 5.7, 0.06, 'door', 0.1] : [f, u - 1, u + 1, 2.62, 5.45, 0.06, 'grille', 0.1])), ...FRONT.filter((_, k) => k !== 3).map((u) => ['P', u - 0.75, u + 0.75, 0.35, 1.35, 0.16, 'cellar']), ...SIDE.slice(0, 2).map((u) => ['S', u - 0.75, u + 0.75, 0.35, 1.7, 0.16, 'cellar']), ...SIDE.slice(2, 6).map((u) => ['S', u - 0.75, u + 0.75, 0.05, 1.85, 0.16, 'low']),
    ...both((f, u) => [f, u - 0.95, u + 0.95, 7.35, 9.95, 0.05, 'blind']), ...both((f, u) => [f, u - 0.95, u + 0.95, 10.9, 13.45, 0.05, 'blind']), ...both((f, u) => [f, u - 0.9, u + 0.9, 14.75, 16.95, 0.05, 'blind']),
    ['P', FRONT[3] - 1.9, FRONT[3] + 1.9, 5.8, 6.42, 0.52, 'name', 0.3], ['P', 0.1, 29.4, 17.05, 17.6, 0.05, 'teeth'], ['S', 0.1, 31.9, 17.05, 17.6, 0.05, 'teeth'],
  ],
  pictures: {
    grille: [130, 180, grille], blind: [96, 130, slats('#d3bb92', '#8b8f92', '#74787c')],
    cellar: [80, 54, (g, w, h) => { ground(g, w, h, '#1f2224'); (g.fillStyle = '#54585a'); for (let x = 4; x < w; x += 9) g.fillRect(x, 0, 3, h); }],
    low: [90, 108, (g, w, h) => { ground(g, w, h, '#33363a'); (g.fillStyle = '#14171a'); for (const x of [0.1, 0.55]) g.fillRect(w * x, 8, w * 0.35, h - 14); (g.fillStyle = '#8d8a72'); for (const x of [0.26, 0.71]) for (let y = 12; y < h - 14; y += 16) g.fillRect(w * x, y, 4, 9); }],
    door: [150, 340, (g, w, h) => { ground(g, w, h, '#2a2622'); g.strokeStyle = '#6b645a', g.lineWidth = 4; for (let x = 6; x < w; x += 15) g.strokeRect(x, 6, 1, h - 12); for (const y of [0.2, 0.62]) g.strokeRect(5, h * y, w - 10, h * 0.03); for (const x of [0.27, 0.73]) for (const y of [0.34, 0.5, 0.8]) g.beginPath(), g.arc(w * x, h * y, 20, 0, 7), g.stroke(); }],
    name: plate(380, 62, '#e9e5da', [['ALPHA BANK', 0.54, 'plain', 50, '#5d5b58']]),
    teeth: [1024, 18, (g, w, h) => { ground(g, w, h, '#c9b087'); (g.fillStyle = '#7d6748'); for (let x = 0; x < w; x += 16) g.fillRect(x, 3, 7, h - 3); }],
  },
  hedges: [['P', 5.5, 26.5, 6, 0.95]],
  street: [
    ['clear', 'P', -2.9, 7, 2, 'tree'], ['plane', 'P', 8, 4.9, 0.9], ['plane', 'P', 18.2, 5, 0.9],
    // the Αρσάκειο is no portrait, so what stands before it is measured from here: low bare trees behind its fence, no planes
    ['clear', 'P', 48.6, 7.1, 2, 'tree'], ['clear', 'P', 58.1, 7, 2, 'tree'],
    ...range(9).map((k) => ['thicket', 'P', 47 + 1.3 * k, 5.8, 0.27]), ['mulberry', 'G', 6.7, 1.6, 0.6],
    ...[5.4, 13.9, 22.4, 30.9].map((u) => ['clear', 'S', u, 4.3, 1.8, 'tree']),
    ...range(9).map((k) => ['bollard', 'S', 3.5 + 3 * k, 4]),
  ],
  glows: [],
};

const PALE = 0xe6d9bf, PINK = 0xc4998c, X0 = 1.5, WIDE = 20.1, T = (t) => X0 + WIDE * t;
const mansion = {
  name: 'panepistimiou-pesmazoglou mansion', at: AT, seed: 29035, levels: 8, gf: 4, fh: 3.5, back: 0, first: 9, style: 5, paint: 0xb58a7e,
  // the house of the map is the new one behind: the old mansion that it kept before it is made of boxes, eight metres deep
  ring: [[18.8, -48.7, 0], [22.5, -43, 0], [23.8, -43.9, 0], [28.8, -36.4, 0], [27.5, -35.6, 0], [31.6, -29.4, 2], [14.95, -18.45, 1], [2.05, -37.75, 0]],
  frames: { B: { wall: 6 }, F: { wall: 6, from: [0, 8], to: [23.21, 8] } },
  storeys: { 6: [[23.21, 'blind', { tint: 0x2c2b2d }]] },
  plain: [['B', 0, null, -0.8, 4, 0, 0x2c2b2d]],
  panes: [],
  boxes: [
    ...range(10).map((k) => ['B', 0, 23.2, 14 + 1.45 * k, 14.95 + 1.45 * k, 0, 0.35, 0xe7d8cd]),
    ['F', X0, T(1), -0.8, 14.2, -8, 0, PALE], ['F', T(0.33), T(0.67), -0.8, 14.2, 0, 0.35, PALE],
    // the modern joints on both sides, over the gates
    ['F', 0, X0, -0.8, 13, -8, -2.5, 0x5a6064], ['F', T(1), 23.21, -0.8, 13, -8, -2.5, 0x5a6064], ['F', 0, X0, 3.4, 4.9, -0.8, -0.3, PALE], ['F', T(1), 23.21, 3.4, 4.9, -0.8, -0.3, PALE],
    ...[[0.085, 0.325, 0], [0.675, 0.915, 0], [0.4, 0.6, 0.35]].flatMap(([a, z, o]) => [[1.9, 6.5], [8.7, 12.9]].flatMap(([lo, hi]) => [['F', T(a), T(z), lo, hi, o, o + 0.03, PINK], ...(lo > 5 ? range(7).map((k) => ['F', T(a), T(z), lo + 0.55 * k + 0.4, lo + 0.55 * k + 0.44, o, o + 0.05, 0xc08a7c]) : [])])),
    ...[0, 0.93].flatMap((a) => [['F', T(a), T(a + 0.07), -0.7, 13.2, 0, 0.2, PALE], ...range(16).map((k) => ['F', T(a), T(a + 0.07), 1.6 + 0.7 * k, 1.64 + 0.7 * k, 0.2, 0.22, 0xb3a68c])]),
    ...[0.34, 0.6].map((a) => ['F', T(a), T(a + 0.055), 1.8, 13.2, 0.35, 0.55, PALE]),
    ['F', T(0), T(1), -0.7, 1.75, 0, 0.28, 0xd8ccb4], ['F', T(0.32), T(0.68), -0.7, 1.75, 0.35, 0.65, 0xd8ccb4], ['F', T(0), T(1), 6.55, 7.4, 0, 0.32, PALE], ['F', T(0.32), T(0.68), 6.55, 7.4, 0.35, 0.68, PALE], ['F', T(0), T(1), 8.45, 8.7, 0, 0.28, PALE], ['F', T(0.32), T(0.68), 8.45, 8.7, 0.35, 0.62, PALE],
    ...[[0.205, 0], [0.795, 0], [0.5, 0.35]].flatMap(([t, o]) => [['F', T(t) - 1.25, T(t) + 1.25, 8.7, 11.7, o, o + 0.1, PALE], ['F', T(t) - 1.4, T(t) + 1.4, 11.7, 12, o, o + 0.35, PALE], ...(o ? [] : [['F', T(t) - 1.35, T(t) + 1.35, 2.2, 6.55, 0, 0.1, PALE], ['F', T(t) - 1.5, T(t) + 1.5, 6.3, 6.55, 0, 0.4, PALE]])]),
    ['F', T(0.5) - 1.5, T(0.5) + 1.5, -0.7, 6.3, 0.35, 0.5, PALE], ['F', T(0.5) - 1.15, T(0.5) + 1.15, 0, 3.4, 0.5, 0.56, 0x3b3633], ['F', T(0.5) - 2.3, T(0.5) + 2.3, -0.7, 0.9, 0.5, 1.2, 0xd8ccb4], ['F', T(0.5) - 2.4, T(0.5) + 2.4, 7.1, 7.42, 0.35, 1.5, PALE],
    ['F', T(0), T(1), 14.2, 15.2, -0.5, -0.05, PINK], ...[0, 0.33, 0.6, 0.93].map((a) => ['F', T(a), T(a + 0.07), 14.2, 15.9, -0.6, 0.02, PALE]), ['F', T(0.07), T(0.93), 15.2, 15.4, -0.55, 0, PALE],
  ],
  rounds: [0.425, 0.575].map((t) => ['F', T(t), 0.85, 0.27, 0.9, 6.5, 0xe0d5bf]),
  hedges: [['F', 0, 10.5, 6, 0.8], ['F', 11.7, 20.5, 6, 0.8]],
  street: [['clear', 'F', 9.3, 7.6, 2, 'tree'], ['plane', 'F', 7, 4.8, 1], ['plane', 'F', 16.5, 4.8, 1]],
  sweeps: [{ path: [['F', X0], ['F', T(1)]], col: PALE, profile: [[0, 13], [0.4, 13.2], [0.5, 13.55], [1.15, 13.8], [1.15, 14.15], [0, 14.25]] }],
  boards: [
    ...[0.205, 0.795].flatMap((t) => [['F', T(t) - 0.8, T(t) + 0.8, 2.6, 6.1, 0.12, 'grille'], ['F', T(t) - 0.75, T(t) + 0.75, 0.3, 1.4, 0.3, 'cellar'], ['F', T(t) - 0.8, T(t) + 0.8, 8.75, 11.3, 0.12, 'blind'], ['F', T(t) - 1.4, T(t) + 1.4, 7.42, 8.44, 0.1, 'balusters']]),
    ['F', T(0.5) - 0.8, T(0.5) + 0.8, 8.75, 11.3, 0.47, 'blind'], ['F', T(0.5) - 2.35, T(0.5) + 2.35, 7.42, 8.44, 1.45, 'balusters'], ['F', T(0.5) - 1.1, T(0.5) + 1.1, 3.5, 5.9, 0.52, 'grille'],
    ['F', 0.1, 1.4, 0, 3.4, -0.55, 'gate'], ['F', T(1) + 0.1, 23.1, 0, 3.4, -0.55, 'gate'],
  ],
  pictures: {
    grille: [130, 200, grille], blind: [96, 140, slats('#e6d9bf', '#cfc6ae', '#b0a78f')],
    cellar: [80, 54, (g, w, h) => { ground(g, w, h, '#24272a'); (g.fillStyle = '#555a5c'); for (let x = 4; x < w; x += 9) g.fillRect(x, 0, 3, h); }],
    balusters: [180, 66, (g, w, h) => { ground(g, w, h, '#8d7d68'); (g.fillStyle = '#e8dcc4'), g.fillRect(0, 0, w, 9), g.fillRect(0, h - 8, w, 8); for (let x = 10; x < w; x += 20) g.beginPath(), g.ellipse(x, h * 0.6, 6, 17, 0, 0, 7), g.fill(), g.fillRect(x - 3, 8, 6, h - 12); }],
    gate: [96, 250, (g, w, h) => { ground(g, w, h, '#6a5646'); g.strokeStyle = '#46392f', g.lineWidth = 4; for (const x of [6, w / 2 + 3]) for (const [a, z] of [[0.04, 0.4], [0.44, 0.96]]) g.strokeRect(x, h * a, w / 2 - 10, h * (z - a)); for (let x = 12; x < w; x += 9) g.strokeRect(x, h * 0.06, 1, h * 0.32); }],
  },
  glows: [],
};

const CLEAN = 0xe4e3de, SLABS = range(7).map((k) => 6.6 + 3.5 * k);
const temple = (g, w, h) => {
  ground(g, w, h, '#ddd3bd');
  g.lineWidth = 9, g.strokeStyle = '#b3a78c', (g.fillStyle = '#cbbfa5'), g.beginPath(), g.moveTo(6, h * 0.47), g.lineTo(w * 0.5, h * 0.05), g.lineTo(w - 6, h * 0.47), g.closePath(), g.fill(), g.stroke();
  (g.fillStyle = '#c6baa0'), g.fillRect(0, h * 0.52, w, h * 0.23);
  for (let k = 0; k < 6; k++) { const x = w * (0.02 + 0.165 * k); (g.fillStyle = '#a2967d'); for (const d of [0, 11, 22]) g.fillRect(x + d, h * 0.53, 6, h * 0.21); if (k < 5) (g.strokeStyle = '#a2967d'), (g.lineWidth = 4), g.beginPath(), g.arc(x + 54, h * 0.635, 17, 0, 7), g.stroke(); }
  (g.fillStyle = '#eee7d6'), g.fillRect(0, h * 0.76, w, h * 0.24), (g.fillStyle = '#6f685c'), g.beginPath(), g.arc(w * 0.13, h * 0.88, 13, 0, 7), g.fill();
  for (let k = 0; k < 14; k++) k !== 1 && k !== 3 && g.fillRect(w * 0.22 + k * 22, h * 0.84, 13, 4), k !== 3 && g.fillRect(w * 0.22 + k * 22, h * 0.84, 4, 21);
};
const jewels = (g, w, h) => {
  ground(g, w, h, '#17191b'), (g.fillStyle = '#4a4336'), g.fillRect(6, h * 0.66, w - 12, h * 0.24), g.strokeStyle = 'rgba(150,155,155,.35)', g.lineWidth = 1.5, g.beginPath();
  for (let x = -h; x < w; x += 10) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x + h, 0), g.lineTo(x, h); g.stroke();
};
const office = {
  name: 'panepistimiou-pesmazoglou office', at: AT, seed: 29039, levels: 7, gf: 6.6, fh: 3.5, back: 0, first: 9, style: 5, paint: CLEAN,
  ring: [[8.3, -14, 0], [17.2, -19.8, 2], [20, -15.6, 2], [25.2, -19.1, 2], [22.4, -23.3, 0], [30.5, -28.6, 0], [35, -21.8, 2], [36.6, -22.9, 2], [41, -16.1, 0], [31.5, -9.8, 2], [30.4, -11.4, 2], [25.1, -8, 2], [26.2, -6.3, 0], [18.13, 0.85, 1]],
  frames: { F: { wall: 13 }, in: { wall: 13, from: [6.5, -8], to: [12.5, -8] }, turn: { wall: 13, from: [6.5, -8], to: [6.5, 0] }, end: { wall: 13, from: [12.5, 0], to: [12.5, -8] } },
  storeys: { 13: [[17.81, 'blind']] },
  plain: [['F', 0, 6.5, -0.8, 5.8, 0, 0x4b5053], ['F', 12.5, null, -0.8, 5.7, 0, 0xddd3bd], ['F', 0, null, 5.7, 6.6, 0, CLEAN], ['in', 0, null, -0.8, 5.7, 0, 0x1b1c1e], ['turn', 0, null, -0.8, 5.7, 0, 0x2d3032], ['end', 0, null, -0.8, 5.7, 0, 0xddd3bd]],
  panes: [
    ...SLABS.slice(0, 6).map((y, k) => ['F', 0.3, 17.5, y + 0.55, y + 3.25, 0.03, BAND, OFFICE, 5, k + 1]),
    ['F', 5.4, 6.7, 0, 2.95, 0.04, DOOR], ['F', 1.2, 2.5, 0.1, 2.95, 0.04, SHOP, PHARMACY], ['turn', 4.6, 7.6, 0.1, 2.95, 0.06, BIG, PHARMACY], ['end', 0.7, 3.4, 0.5, 2.9, 0.06, BIG, 11],
  ],
  boxes: [
    ...SLABS.map((y) => ['F', 0, 17.8, y - 0.3, y + 0.5, 0, 0.4, CLEAN]), ...range(6).map((k) => ['F', Math.min(17.5, 0.02 + 3.5 * k), Math.min(17.8, 0.3 + 3.5 * k), 6.6, 27.3, 0, 0.32, CLEAN]),
    ...SLABS.slice(0, 6).map((y) => ['F', 0.3, 17.5, y + 1.45, y + 1.52, 0.04, 0.12, 0xd2d4d2]), ...SLABS.slice(0, 6).flatMap((y) => range(5).map((k) => ['F', 2 + 3.5 * k, 2.07 + 3.5 * k, y + 0.5, y + 3.2, 0.04, 0.12, 0xd2d4d2])),
    ['F', 0, 1, -0.8, 6.3, 0, 0.12, CLEAN], ['F', 0.95, 6.5, 3.35, 5.72, 0, 0.18, 0x4f5558], ['F', 0.9, 6.6, 2.95, 3.35, 0, 0.75, 0x6a7073],
    ['F', 12.5, 17.3, 2.95, 3.65, 0, 0.45, 0xe2d8c3], ['F', 12.5, 17.3, 3.65, 4.3, 0, 0.4, 0xd3c8b0], ['F', 12.4, 17.4, 4.3, 4.45, 0, 0.6, 0xefe9da], ...[12.5, 15.9].map((u) => ['F', u, u + 0.6, -0.7, 0.3, 0, 0.5, 0xefe9da]), ['F', 14.6, 15, -0.7, 0.5, 0, 0.3, 0xefe9da],
    // the bare walls of the arcade showed windows of flats: a thin skin hides them
    ['turn', 0, 8, -0.8, 5.68, 0, 0.03, 0x2d3032], ['end', 0, 8, -0.8, 5.68, 0, 0.03, 0xb5ab96], ['in', 0, 6, -0.8, 5.68, 0, 0.03, 0x1b1c1e],
    ['end', 0, 4, 2.95, 4.3, 0, 0.2, 0xd3c8b0],
    // the lamps in the ceiling are all one sees of the arcade by day
    ...range(5).flatMap((k) => [8, 10.8].map((u) => ['F', u, u + 0.45, 5.62, 5.7, -1.8 - 1.3 * k, -1.5 - 1.3 * k, 0xf4f1e4])),
  ],
  rounds: [12.8, 16.2].map((u) => ['F', u, 0.25, 0.19, 0.3, 2.95, 0xefe9da]),
  hedges: [['F', 4.5, 9.7, 6, 0.8], ['F', 12.7, 17.6, 6, 0.8]],
  street: [['plane', 'F', 7.1, 4.7, 1.2], ['plane', 'F', 13.3, 4.7, 1.2], ['bollard', 'F', 8.2, 0.4], ['bollard', 'F', 10.4, 0.4], ['bollard', 'F', 11.6, 4]],
  floors: [['F', [[6.5, 0], [12.5, 0], [12.5, -8], [6.5, -8]], 5.72, false, 0xd4d2cb]],
  boards: [['F', 1, 6.45, 3.4, 5.68, 0.2, 'pharmacy', 0.5], ['turn', 4.9, 7.9, 3.4, 5.6, 0.07, 'side', 0.4], ['F', 2.6, 5.3, 0.1, 2.9, 0.06, 'window', 0.4], ['F', 12.55, 17.3, 3, 5.65, 0.62, 'temple'], ['F', 13.15, 14.6, 0.35, 2.9, 0.06, 'jewels', 0.1], ['F', 15.05, 15.9, 0, 2.9, 0.06, 'jewels', 0.1], ['F', 16.6, 17.7, 0.35, 2.9, 0.06, 'jewels', 0.1], ['F', 6.6, 8.6, 6.36, 6.98, 0.42, 'theatre', 0.3]],
  pictures: {
    pharmacy: [560, 210, (g, w, h) => {
      ground(g, w, h, '#4f5558'), (g.fillStyle = '#62686b'); for (let x = 0; x < w; x += 62) g.fillRect(x, 0, 2, h);
      says(g, 'ΦΑΡΜΑΚΕΙΟ', w * 0.31, h * 0.27, 300, 'plain', 50, '#f3f4f2'), says(g, 'PHARMACY', w * 0.73, h * 0.62, 260, 'plain', 42, '#7be07c');
      (g.fillStyle = '#8fe04a'), g.fillRect(w * 0.29, h * 0.52, 17, 50), g.fillRect(w * 0.29 - 17, h * 0.52 + 17, 51, 16);
    }],
    side: plate(280, 210, '#3b3f42', [['ΦΑΡΜΑΚΕΙΟ', 0.3, 'plain', 42, '#e8e9e6']]),
    window: [260, 270, (g, w, h) => {
      ground(g, w, h, '#e9ebea'), (g.fillStyle = '#1f55a0'), g.fillRect(w * 0.4, 0, w * 0.6, h), (g.fillStyle = '#12243c'), g.fillRect(w * 0.47, h * 0.17, w * 0.45, h * 0.72);
      for (let k = 0; k < 14; k++) (g.fillStyle = ['#e8e4da', '#c9483f', '#7fb6a3', '#f0c97a'][k % 4]), g.fillRect(w * (0.5 + 0.1 * (k % 4)), h * (0.42 + 0.12 * Math.floor(k / 4)), 18, 22);
      (g.fillStyle = '#eef2f4'); for (const [x, y] of [[0.88, 0.22], [0.47, 0.5], [0.88, 0.74]]) g.beginPath(), g.arc(w * x, h * y, 20, 0, 7), g.fill();
    }],
    temple: [475, 265, temple], jewels: [120, 200, jewels], theatre: plate(210, 66, '#e4e3de', [['θέατρο', 0.5, 'round', 50, '#c02a2a']]),
  },
  glows: [['F', 4, 1.4, 3.4, 1.8, 2.2, 2], ['F', 9.5, -3, 3, 2.3, 2, 1.2]],
};

const PEACH = 0xd9b287, CREAM = 0xebe4d2, COLS = [2.05, 5.12, 7.9, 10.68, 13.75];
const shutters = {
  name: 'panepistimiou-pesmazoglou shutters', at: AT, seed: 29040, levels: 4, gf: 7.8, fh: 4.2, back: 0, first: 9, style: 5, paint: CREAM,
  ring: [[45.4, -14.8, 2], [47.6, -16.3, 0], [52.6, -8.8, 2], [50.4, -7.3, 2], [53.4, -2.7, 2], [47.6, 1.1, 2], [43.9, -4.6, 2], [38.4, -1, 2], [40.5, 2.3, 2], [33.8, 6.7, 2], [35, 8.6, 0], [26.9, 14, 1], [18.13, 0.85, 2], [43.5, -17.7, 2]],
  frames: { F: { wall: 11 } },
  storeys: { 11: [[15.81, 'blind']] },
  plain: [['F', 0, null, -0.8, 7.8, 0, PEACH]],
  panes: [],
  boxes: [
    ...range(12).flatMap((k) => [[0, 3.65], [12.15, 15.8]].map(([a, z]) => ['F', a, z, 0.9 + 0.55 * k, 0.94 + 0.55 * k, 0, 0.02, 0xa9865f])),
    ['F', 0.0, 15.79, -0.8, 0.75, 0, 0.1, 0xb9b0a2], ['F', 0.0, 15.79, 7.5, 7.85, 0, 0.25, CREAM],
    ...[3.74, 6.25, 9, 11.5].map((u) => ['F', u, u + 0.55, -0.7, 7.5, 0, 0.16, 0xddc09b]), ...[4.29, 9.54].map((u) => ['F', u, u + 1.96, 3.45, 4.75, 0, 0.05, 0xa64a42]), ['F', 6.8, 8.99, 4.1, 4.75, 0, 0.05, 0xa64a42],
    ['F', 6.57, 6.98, 0, 3.6, 0, 0.4, 0xe9e1d0], ['F', 8.81, 9.22, 0, 3.6, 0, 0.4, 0xe9e1d0], ['F', 6.39, 9.4, 3.6, 4.05, 0, 0.7, 0xe9e1d0], ['F', 6.98, 8.81, 2.35, 2.65, 0, 0.12, 0xe9e1d0],
    ...COLS.flatMap((u) => [8.55, 12.75].map((y) => ['F', u - 0.95, u + 0.95, y - 0.02, y + 0.16, 0, 0.3, 0xf3eee0])), ['F', 3.74, 15.52, 16.55, 16.85, 0, 1, 0xf3eee0], ...[4.2, 6.5, 9.3, 12.1, 14.8].map((u) => ['F', u - 0.16, u + 0.16, 15.9, 16.55, 0, 0.7, 0xf3eee0]),
    ...range(6).map((k) => ['F', 0.2 + 3 * k, 0.6 + 3 * k, 20.4, 23.1, -0.6, -0.2, 0xf1ece0]), ['F', 0.0, 15.79, 23.1, 23.35, -0.6, -0.3, 0x8d6a62], ...range(18).map((k) => ['F', 0.3 + 0.87 * k, 0.4 + 0.87 * k, 23.35, 23.5, -3, 0.5, 0x8d6a62]), ['F', 0.0, 15.79, 20.4, 21, -0.4, -0.05, CREAM],
  ],
  sweeps: [{ path: [['F', 0], ['F', null]], col: 0xf1ece0, profile: [[0, 19.75], [0.2, 19.8], [0.25, 20.05], [0.95, 20.2], [0.95, 20.45], [0, 20.5]] }],
  rails: [['F', 3.74, 15.52, 16.85, 0.95, 0.95, 'ornate', 0x2f2d2c]],
  boards: [
    ...COLS.flatMap((u) => [[8.7, 11.1], [12.9, 15.3], [16.9, 19.3]].map(([a, z]) => ['F', u - 0.8, u + 0.8, a, z, 0.05, 'red'])), ...[2.05, 13.75].map((u) => ['F', u - 0.7, u + 0.7, 4.95, 6.55, 0.05, 'red']), ...[[4.29, 6.25], [6.8, 9], [9.54, 11.5]].map(([a, z]) => ['F', a, z, 4.8, 6.9, 0.05, 'red']),
    ...[4.29, 9.54].map((u) => ['F', u, u + 1.96, 0.75, 3.45, 0.05, 'dark']), ['F', 6.98, 8.81, 0, 2.35, 0.05, 'dark'], ['F', 6.98, 8.81, 2.65, 3.6, 0.05, 'dark'], ...[2.05, 13.75].map((u) => ['F', u - 0.95, u + 0.95, 0, 3.4, 0.05, 'arch']),
  ],
  pictures: {
    red: [96, 140, slats('#ece5d3', '#8a5148', '#6d3d36')],
    dark: [130, 150, (g, w, h) => { ground(g, w, h, '#2b2323'); g.strokeStyle = '#54403a', g.lineWidth = 4, g.strokeRect(3, 3, w - 6, h - 6); for (let x = 14; x < w; x += 16) g.strokeRect(x, 3, 1, h - 6); }],
    arch: [110, 196, (g, w, h) => { ground(g, w, h, '#d9b287'); g.strokeStyle = '#a9865f', g.lineWidth = 2; for (let k = 0; k < 7; k++) { const a = Math.PI * (1.08 + 0.14 * k); g.beginPath(), g.moveTo(w / 2 + 44 * Math.cos(a), 60 + 44 * Math.sin(a)), g.lineTo(w / 2 + 90 * Math.cos(a), 60 + 90 * Math.sin(a)), g.stroke(); } (g.fillStyle = '#2a2624'), g.beginPath(), g.arc(w / 2, 60, 41, Math.PI, 0), g.lineTo(w / 2 + 41, h), g.lineTo(w / 2 - 41, h), g.fill(); g.strokeStyle = '#5a534c', g.lineWidth = 3; for (let x = -30; x < 40; x += 10) g.beginPath(), g.moveTo(w / 2 + x, 62 - Math.sqrt(1500 - x * x)), g.lineTo(w / 2 + x, h), g.stroke(); }],
  },
  hedges: [['F', 3.2, 12.4, 6, 0.8]],
  street: [['clear', 'F', 19.6, 7.4, 2, 'tree'], ['plane', 'F', 8.4, 4.7, 1.2], ['cabinet', 'F', 2.2, 6]],
  glows: [],
};

const BUTTER = 0xe6dcc0, FLOOR = (k) => 5.7 + 3.45 * k, BALCONIES = [[1.4, 5.8, 2], [8, 11, 1], [12.7, 15.8, 1]];
const pallas = {
  name: 'panepistimiou-pesmazoglou pallas', at: AT, seed: 29038, levels: 7, gf: 5.7, fh: 3.45, back: 0, first: 1, paint: BUTTER, slab: [0.2, BUTTER],
  ring: [[53, -19.8, 0], [71.2, 7.6, 1], [37.4, 29.9, 1], [26.9, 14, 0], [35, 8.6, 2], [36.8, 11.2, 2], [43.9, 6.5, 2], [42.5, 4.5, 2], [48.7, 0.4, 2], [50.6, 3.2, 2], [57.6, -1.4, 0], [47.6, -16.3, 2]],
  frames: { F: { wall: 2 }, C: { wall: 1 } },
  storeys: { 2: [[19.05, 'blind']], 1: [[2, 'blind'], [38, 'flats'], [40.49, 'blind']] },
  plain: [['F', 0, null, -0.8, 5.7, 0, 0xd9d0ba], ['C', 0, null, -0.8, 5.7, 0, 0xd2c8b2]],
  panes: [
    ...range(6).flatMap((k) => [...BALCONIES.map(([a, z, n]) => ['F', a + 0.5, z - 0.5, FLOOR(k) + 0.1, FLOOR(k) + 2.9, 0.03, WINDOW, 0, n, k + 1]), ['F', 16.7, 18.7, FLOOR(k) + 0.1, FLOOR(k) + 2.9, 0.03, WINDOW, 0, 1, k + 1]]),
    ['F', 15.6, 18.8, 0.1, 2.75, 0.04, BIG, CAFE], ['C', 0.4, 3.4, 0.1, 2.75, 0.04, BIG, CAFE],
  ],
  boxes: [
    ...range(5).flatMap((k) => BALCONIES.flatMap(([a, z]) => [['F', a, z, FLOOR(k + 1) - 0.12, FLOOR(k + 1) + 0.08, 0, 1.15, BUTTER], ...[a, z - 0.07].map((u) => ['F', u, u + 0.07, FLOOR(k + 1) + 0.08, FLOOR(k + 1) + 1.05, 0, 1.12, 0xcfc4a6])])),
    ['F', -0.02, 19.1, 5.15, 5.45, 0, 0.35, 0x5b4c44], ['C', 0, 40.4, 5.15, 5.45, 0, 0.35, 0x5b4c44], ['F', 0, 19.05, 26.1, 26.5, 0, 0.5, BUTTER],
    ...[0, 3.05, 6.5, 10.9, 15.15].map((u) => ['F', u, u + 0.35, -0.7, 5.1, 0, 0.14, 0xe9e2d2]), ['F', 18.75, 19.05, -0.7, 5.1, 0, 0.14, 0xe9e2d2], ['F', 0.35, 3.05, 4.55, 5.05, 0, 0.4, 0xc7bfae], ['F', 4.9, 6.45, 2.9, 3, 0, 0.6, 0x9fb23c],
  ],
  cloths: [['F', 0.35, 3.05, 2.95, 1.2, 0.35, 0xc9bfa8], ['F', 11.25, 15.1, 3, 0.8, 0.2, 0x149063], ['F', 15.2, 19, 4.95, 1.3, 1.5, 0x232a5c], ['C', 0.05, 4, 4.95, 1.3, 1.5, 0x232a5c]],
  rails: range(5).flatMap((k) => BALCONIES.map(([a, z]) => ['F', a, z, FLOOR(k + 1) + 0.08, 0.97, 1.13, 'bars', 0xcfc4a6])),
  boards: [
    ['F', 0.4, 3, 3.05, 4, 0.06, 'books', 0.3], ['F', 0.4, 3, 0, 2.95, 0.05, 'plainRoller'], ['F', 3.45, 6.45, 3, 4.95, 0.06, 'green', 0.3], ['F', 3.45, 6.45, 0, 2.85, 0.05, 'orange'], ['F', 6.9, 10.85, 4.62, 5.1, 0.06, 'megaron'], ['F', 6.9, 10.85, 0, 4.6, 0.05, 'arcade', 0.35],
    ['F', 11.3, 15.1, 3.1, 4.95, 0.12, 'mam', 0.5], ['F', 11.3, 15.1, 0, 2.95, 0.05, 'pink'], ['F', 15.7, 18.6, 3.52, 4.3, 1.42, 'stork', 0.4], ['C', 0.4, 3.5, 3.52, 4.3, 1.42, 'stork', 0.4],
    ...[4.6, 14.6, 24.6, 34.6].map((u) => ['C', u, u + 3.6, 0, 3.2, 0.05, 'plainRoller']), ...[9.6, 29.6].map((u) => ['C', u, u + 3.6, 0, 3.2, 0.05, 'orange']), ['C', 19.6, 23.2, 0, 3.2, 0.05, 'pink'],
  ],
  pictures: {
    plainRoller: [160, 170, roller(5)], pink: [260, 200, roller(23, ['#d58bb0', '#2a2430', '#efe6ec'])], orange: [220, 200, roller(41, ['#d98a4a', '#26457a', '#e9efe6'])],
    books: [260, 95, (g, w, h) => { ground(g, w, h, '#2b3553'), (g.fillStyle = '#b5332c'), g.fillRect(0, 0, 44, h), says(g, 'ΑΡΙΣΤΟΤΕΛΗΣ', w * 0.58, h * 0.4, 200, 'didot', 32, '#eceef0'), says(g, 'ΒΙΒΛΙΟΠΩΛΕΙΟ', w * 0.58, h * 0.76, 190, 'didot', 20, '#d98d84'); }],
    green: [300, 195, (g, w, h) => { ground(g, w, h, '#c9c5b8'), (g.fillStyle = '#3a4245'), g.fillRect(24, 14, w - 48, h * 0.5), (g.fillStyle = '#c9c5b8'); for (const x of [0.33, 0.5, 0.67]) g.fillRect(w * x, 14, 6, h * 0.5); (g.fillStyle = '#fbfbf7'), g.beginPath(); for (const [x, y, q] of [[-38, 0, 34], [0, -14, 38], [38, 0, 34], [0, 16, 36]]) g.moveTo(w / 2 + x + q, h * 0.6 + y), g.arc(w / 2 + x, h * 0.6 + y, q, 0, 7); g.fill(), (g.fillStyle = '#9ddf80'), g.fillRect(w * 0.18, h * 0.52, w * 0.64, 28); (g.fillStyle = '#e9f7df'); for (let k = 0; k < 8; k++) g.fillRect(w * 0.24 + k * 20, h * 0.55, 13, 16); }],
    megaron: plate(400, 48, '#d9d0ba', [['34   ΜΕΓΑΡΟΝ ΠΑΛΛΑΔΟΣ   34', 0.54, 'plain', 26, '#6e675c']]),
    arcade: [260, 300, (g, w, h) => { ground(g, w, h, '#9d9a92'); for (let y = 0; y < h * 0.4; y += 7) (g.fillStyle = '#6f6d68'), g.fillRect(0, y, w, y > h * 0.14 ? 4 : 2); (g.fillStyle = '#191919'), g.fillRect(10, h * 0.4, w - 20, h * 0.6), (g.fillStyle = '#5b574f'), g.beginPath(), g.moveTo(10, h), g.lineTo(w * 0.36, h * 0.8), g.lineTo(w * 0.64, h * 0.8), g.lineTo(w - 10, h), g.fill(), (g.fillStyle = '#c8b88e'), g.fillRect(w * 0.42, h * 0.56, w * 0.16, h * 0.24); }],
    mam: [400, 195, (g, w, h) => {
      ground(g, w, h, '#119a5a'), (g.fillStyle = '#b3262c'), g.beginPath(), g.moveTo(w, 0), g.lineTo(w * 0.74, 0), g.lineTo(w * 0.84, h * 0.5), g.lineTo(w * 0.7, h), g.lineTo(w, h), g.fill();
      says(g, 'Από το φούρνο η…', w * 0.32, h * 0.17, 210, 'brush', 24, '#f0b45a'), says(g, 'Μάμ', w * 0.33, h * 0.6, 230, 'brush', 104, '#f7efe0');
      (g.fillStyle = '#f0d9b0'), g.beginPath(), g.arc(w * 0.7, h * 0.26, 13, 0, 7), g.fill(), (g.fillStyle = '#f4f1ea'), g.fillRect(w * 0.68, h * 0.05, 18, 18), g.fillRect(w * 0.665, h * 0.34, 28, 50), (g.fillStyle = '#e9b04c'), g.fillRect(w * 0.64, h * 0.5, 92, 7);
    }],
    stork: [330, 90, (g, w, h) => { ground(g, w, h, '#232a5c'), says(g, 'Stork Time', w / 2, h * 0.4, 280, 'round', 50, '#f2f2ee'), says(g, 'ARTISAN COFFEE / ALL NATURAL SNACKS', w / 2, h * 0.8, 290, 'plain', 14, '#e4e5ea'); }],
  },
  glows: [['F', 17, 1.4, 3.2, 2.4, 2, 1.3], ['F', 9, 1, 2.6, 2, 1.8, 1.4]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '16_24': { 24539: alpha }, '17_24': { 29035: mansion, 29039: office, 29040: shutters, 29038: pallas } };
