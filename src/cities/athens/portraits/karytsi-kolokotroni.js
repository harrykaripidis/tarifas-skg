// Κολοκοτρώνη with Καρύτση, measured on panoramas of December 2025 and April 2022 (Mapillary 770594288652518, 1537989164084801, 836498085813879, 1643975143238585, 865069466507934, 2420288065056288, 759350366564851, 567811864694395, 685480576053144, 996475014335556, 1911755279761148).
// The banners that hung on the engineers' building in 2025 are left out: they are of a dispute that will end.
import { BAKERY, BIG, CAFE, CLOTHES, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [-261, -222];
/** More layers of the wall shader: doors to a balcony, a band of office windows. */
const FRENCH = 3, BAND = 6;
const range = (n) => Array.from({ length: n }, (_, k) => k);
const long = (r, i) => { const [a, b] = [r[i], r[(i + 1) % r.length]]; return Math.hypot(a[0] - b[0], a[1] - b[1]); };
const blind = (r, ...walls) => Object.fromEntries(walls.map((i) => [i, [[long(r, i), 'blind']]]));

/** Tags that nobody can read, on a wall or a pane of the colour `back`. */
const scrawl = (seed, back, inks, many) => (g, w, h) => {
  ground(g, w, h, back); let s = seed; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  g.lineCap = 'round', g.lineJoin = 'round';
  for (let k = 0; k < many; k++) {
    let x = w * (0.04 + 0.7 * r()), y = h * (0.3 + 0.6 * r()); const q = 7 + 17 * r();
    g.strokeStyle = inks[Math.floor(r() * inks.length)], g.lineWidth = 1.2 + 3.4 * r(), g.beginPath(), g.moveTo(x, y);
    for (let j = 0; j < 9; j++) g.quadraticCurveTo(x + q * (r() - 0.2), y + q * 2 * (r() - 0.5), (x += q * (0.2 + 0.5 * r())), (y += q * 1.6 * (r() - 0.5)));
    g.stroke();
  }
};

const CREAM = 0xd9c79c, PALE = 0xe6dcc4, DARK = 0x5a504c, GROOVE = 0xa8966d;
const RIB = { S: [8.7, 12.2, 15.8, 19.3], W: [5.7, 9.1, 12.5], E: [7.3, 13.1, 20.55, 26.7] };
const WINS = { S: [3.6, 7, 10.6, 14, 17.4, 20.9, 24.6], W: [0.9, 4, 7.4, 10.8, 14.2], E: [2.9, 5.8, 8.95, 11.65, 14.85, 18.2, 21.9, 25.2, 28.5] };
const eRing = [[34.6, -31.3, 1], [30.3, 0.3, 1], [2.7, -3.7, 1], [5.3, -21, 0], [18.8, -19.1, 2], [20.6, -33.2, 2]];
const LEN = { E: long(eRing, 0), S: long(eRing, 1), W: long(eRing, 2) }, SIDES = Object.keys(LEN);
const ROUND = [['E', 0], ['E'], ['S'], ['W']];
const engineers = {
  name: 'karytsi-kolokotroni engineers', at: AT, seed: 9695, levels: 4, gf: 7.4, fh: 3.35, back: 0, first: 9, style: 5, paint: PALE,
  ring: eRing, frames: { E: { wall: 0 }, S: { wall: 1 }, W: { wall: 2 } }, storeys: blind(eRing, 0, 1, 2),
  plain: SIDES.map((f) => [f, 0, null, -0.8, 7.4, 0, CREAM]),
  panes: [
    ...SIDES.flatMap((f) => WINS[f].flatMap((c) => [[0.55, 2.3], [3.75, 5.55], [7.1, 8.85]].map(([a, z], k) => [f, c - 0.75, c + 0.75, 7.4 + a, 7.4 + z, 0.03, WINDOW, 0, 1, k + 1]))),
    ...SIDES.flatMap((f) => WINS[f].filter((c) => f !== 'S' || Math.abs(c - 14) > 1).map((c) => [f, c - 0.65, c + 0.65, 5, 5.75, 0.04, BIG, OFFICE])),
    ['S', 9.7, 10.9, 0, 3.4, 0.04, SHOP, OFFICE], ['S', 16.4, 17.7, 0, 3.4, 0.04, SHOP, OFFICE], ['S', 13, 14.8, 0, 3.7, 0.12, DOOR],
    ...WINS.W.filter((c) => c < 5 || c > 13).map((c) => ['W', c - 0.7, c + 0.7, 0.7, 3.9, 0.04, BIG, OFFICE]),
  ],
  boxes: [
    // the joints of the plaster
    ...SIDES.flatMap((f) => [1.35, 2.7, 4.35, 6.2].map((y) => [f, 0, LEN[f], y, y + 0.05, 0, 0.02, GROOVE])),
    ...SIDES.flatMap((f) => RIB[f].map((u) => [f, u, u + 0.16, 0, 17.3, 0, 0.09, PALE])), ...SIDES.flatMap((f) => WINS[f].flatMap((c) => range(3).map((k) => [f, c - 0.95, c + 0.95, 7.85 + k * 3.28, 7.97 + k * 3.28, 0, 0.2, PALE]))),
    // the portal of grey marble
    ['S', 12, 13, -0.6, 6.95, 0, 0.12, DARK], ['S', 14.8, 15.8, -0.6, 6.95, 0, 0.12, DARK], ['S', 13, 14.8, 3.7, 6.95, 0, 0.12, DARK], ['S', 15.95, 16.15, 3, 3.6, 0.1, 0.45, 0x23211f],
    ...[7, 20.9].flatMap((c) => [10.95, 14.25].flatMap((y) => [['S', c - 1.55, c + 1.55, y - 0.2, y, 0, 1.15, PALE], ['S', c - 1.55, c + 1.55, y, y + 0.2, 1, 1.15, PALE], ['S', c - 1.55, c + 1.55, y + 0.75, y + 0.95, 1, 1.15, PALE], ...range(10).map((k) => ['S', c - 1.5 + k * 0.32, c - 1.38 + k * 0.32, y + 0.2, y + 0.75, 1.02, 1.12, PALE]), ['S', c - 1.55, c - 1.42, y, y + 0.95, 0, 1.15, PALE], ['S', c + 1.42, c + 1.55, y, y + 0.95, 0, 1.15, PALE]])),
    ['E', 13.95, 15.75, 0.1, 3.8, 0, 0.07, 0xe8e8e6],
  ],
  sweeps: [
    { path: ROUND, col: 0xddcfa9, profile: [[0, 6.95], [1.35, 7.1], [1.35, 7.3], [1.45, 7.32], [1.45, 7.5], [0, 7.62]] },
    { path: ROUND, col: 0xe3d9c0, profile: [[0, 17.1], [1.3, 17.35], [1.3, 17.62], [0, 17.7]] },
  ],
  street: [['clear', 'S', 5.2, 1, 1.5, 'tree'], ['pine', 'S', 3.4, 1.5, 0.75], ['mulberry', 'E', 11.7, 1.7, 0.75], ['mulberry', 'E', 16.9, 1.7, 0.75]],
  boards: [...[3.2, 6.8, 20.4, 24.2].map((c) => ['S', c - 0.65, c + 0.65, 0.8, 3.75, 0.04, 'dark']), ...WINS.E.slice(0, 4).map((c) => ['E', c - 0.6, c + 0.6, 0.7, 3.5, 0.04, 'dark']), ...[19, 23.5, 28.3].map((c) => ['E', c - 1.2, c + 1.2, 0.4, 3.8, 0.04, 'dark']),
    ['E', 14, 15.7, 0.12, 3.4, 0.09, 'slats'], ['S', 1.05, 2.2, 0.1, 1.65, 0.06, 'face'], ['S', 0.1, 2.4, 1.7, 3.2, 0.05, 'tags five'], ['S', 0.15, 0.85, 3.3, 3.65, 0.06, 'street name'], ['S', 12.2, 15.6, 5, 6.2, 0.14, 'inscription'], ['S', 18.7, 23.4, 0, 3.3, 0.06, 'mural'], ['S', 23.4, 27.2, 0, 3.3, 0.06, 'mural two'], ['W', 6.6, 8.2, 0.6, 3.9, 0.06, 'pane one'], ['W', 10, 11.6, 0.6, 3.9, 0.06, 'pane two'], ['W', 8.3, 9, 0, 2.5, 0.05, 'tags one'], ['W', 9.3, 9.95, 0, 2.5, 0.05, 'tags two'], ['W', 4.8, 6.5, 0, 2.3, 0.05, 'tags three'], ['S', 4.3, 5.9, 0, 1.3, 0.05, 'tags four']],
  pictures: {
    inscription: [300, 106, (g, w, h) => { ground(g, w, h, '#5a504c'); (g.fillStyle = '#8d8179'); for (const [y, l] of [[0.2, 0.3], [0.48, 0.8], [0.76, 0.66]]) for (let x = 0.5 - l / 2; x < 0.5 + l / 2; x += 0.042) g.fillRect(w * x, h * y, w * 0.026, h * 0.12); }],
    mural: [340, 239, (g, w, h) => {
      ground(g, w, h, '#8f9c8e'); (g.fillStyle = '#e2bf2c'), g.fillRect(0, h * 0.62, w, h * 0.38); g.lineJoin = 'round', g.lineWidth = 9, g.strokeStyle = '#15181a';
      for (const [x, c] of [[0.02, '#36b89c'], [0.32, '#e2bf2c'], [0.6, '#36b89c']]) { g.beginPath(), g.moveTo(w * x, h * 0.12), g.lineTo(w * (x + 0.14), h * 0.2), g.lineTo(w * (x + 0.16), h * 0.42), g.lineTo(w * (x + 0.3), h * 0.1), g.lineTo(w * (x + 0.34), h * 0.3), g.lineTo(w * (x + 0.2), h * 0.55), g.lineTo(w * (x + 0.35), h * 0.92), g.lineTo(w * (x + 0.2), h * 0.95), g.lineTo(w * (x + 0.1), h * 0.6), g.lineTo(w * (x + 0.02), h * 0.9), g.closePath(), (g.fillStyle = c), g.fill(), g.stroke(); }
    }],
    'mural two': [272, 236, (g, w, h) => { ground(g, w, h, '#d9c79c'); g.lineJoin = 'round', g.lineWidth = 9, g.strokeStyle = '#15181a'; (g.fillStyle = '#e8cf38'), g.beginPath(), g.moveTo(w * 0.06, h * 0.1), g.lineTo(w * 0.92, h * 0.06), g.lineTo(w * 0.88, h * 0.9), g.lineTo(w * 0.1, h * 0.96), g.closePath(), g.fill(), g.stroke(); (g.fillStyle = '#d9862e'), g.fillRect(w * 0.12, h * 0.6, w * 0.7, h * 0.3); (g.fillStyle = '#36b89c'), g.fillRect(w * 0.3, h * 0.3, w * 0.36, h * 0.3), g.strokeRect(w * 0.3, h * 0.3, w * 0.36, h * 0.3); }],
    // the glass of the empty floor lets nothing be seen of the rooms
    dark: [130, 260, (g, w, h) => { const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, '#1f2423'), f.addColorStop(0.5, '#0f1211'), f.addColorStop(1, '#191c1b'), (g.fillStyle = f), g.fillRect(0, 0, w, h); (g.fillStyle = 'rgba(200,205,195,.05)'), g.fillRect(w * 0.2, 0, w * 0.25, h); g.strokeStyle = '#9c998f', g.lineWidth = 7, g.strokeRect(3, 3, w - 6, h - 6); }],
    slats: [120, 200, (g, w, h) => { ground(g, w, h, '#b4b4b1'); (g.fillStyle = '#8a8b8a'); for (let y = 4; y < h; y += 8) g.fillRect(0, y, w, 2); }],
    face: [150, 202, (g, w, h) => {
      ground(g, w, h, '#4a1714'); const oval = (x, y, a, b, c) => { (g.fillStyle = c), g.beginPath(), g.ellipse(w * x, h * y, w * a, h * b, 0, 0, 7), g.fill(); };
      oval(0.5, 0.3, 0.46, 0.26, '#691b18'), oval(0.5, 0.56, 0.33, 0.38, '#331c12'), oval(0.56, 0.6, 0.2, 0.28, '#4d2c1c');
      for (const x of [0.35, 0.64]) oval(x, 0.47, 0.09, 0.03, '#efe6da'), oval(x, 0.47, 0.035, 0.03, '#17100d'), (g.fillStyle = '#21140f'), g.fillRect(w * (x - 0.11), h * 0.4, w * 0.22, 4);
      oval(0.5, 0.62, 0.07, 0.035, '#55291a'), oval(0.5, 0.76, 0.16, 0.045, '#7d2b2a'), oval(0.5, 0.755, 0.12, 0.02, '#f1ebe2');
      (g.fillStyle = '#691b18'), g.fillRect(0, h * 0.95, w, h * 0.05);
    }],
    'street name': plate(84, 42, '#1f4fa3', [['ΟΔΟΣ', 0.3, 'plain', 12, '#eef2f8'], ['ΚΟΛΟΚΟΤΡΩΝΗ', 0.68, 'plain', 12, '#eef2f8']]),
    'tags five': [230, 150, scrawl(12, '#a5966f', ['#c22f28', '#c22f28', '#1a1a1c', '#4a3a8c'], 11)],
    'pane one': [150, 300, (g, w, h) => { scrawl(5, '#4b4d4a', ['#d1502c', '#c5c8c6', '#3f7fc0', '#c5c8c6', '#d1502c', '#c9b43a'], 20)(g, w, h); (g.fillStyle = '#7d817c'), g.fillRect(0, 0, w, h * 0.22), (g.fillStyle = '#dcdcd8'), g.fillRect(0, h * 0.21, w, 6), g.fillRect(0, 0, 5, h), g.fillRect(w - 5, 0, 5, h); }],
    'pane two': [150, 300, (g, w, h) => { scrawl(77, '#454946', ['#a93f86', '#c5c8c6', '#c23a2c', '#c9b43a', '#c5c8c6'], 18)(g, w, h); (g.fillStyle = '#6f7d7c'), g.fillRect(0, 0, w, h * 0.22), (g.fillStyle = '#dcdcd8'), g.fillRect(0, h * 0.21, w, 6), g.fillRect(0, 0, 5, h), g.fillRect(w - 5, 0, 5, h); }],
    'tags one': [70, 250, scrawl(21, '#a5966f', ['#2b4fae', '#c23a2c', '#2f4a33', '#6a6a78'], 9)], 'tags two': [65, 250, scrawl(33, '#a5966f', ['#1a1a1c', '#1a1a1c', '#8b83a0'], 7)], 'tags three': [170, 230, scrawl(45, '#a5966f', ['#1a1a1c', '#4b8a4e', '#c23a2c', '#5a5fa8'], 11)], 'tags four': [160, 130, scrawl(58, '#a5966f', ['#26262a', '#c23a2c'], 7)],
  },
  glows: [],
};

const STONE = 0xb9b3a8, MASK = 0x222a28;
const barRing = [[-11, -23.7, 0], [0.1, -22.2, 1], [-2.3, -6, 1], [-13.5, -7.4, 0]];
const BAR = { S: [[0.35, 3.1], [3.9, 6.9], [7.5, 10.7]], E: [[0.4, 3.1], [3.7, 7], [7.6, 10.9], [11.5, 15.6]] };
const bays = (f) => Object.entries(BAR).flatMap(([s, l]) => l.map(([a, z], k) => f(s, a, z, k)));
const bar = {
  name: 'karytsi-kolokotroni bar', at: AT, seed: 17903, levels: 3, gf: 6.7, fh: 3.1, back: 0, first: 9, style: 5, paint: 0xcfc7b6,
  ring: barRing, frames: { E: { wall: 1 }, S: { wall: 2 } }, storeys: blind(barRing, 1, 2),
  plain: [['S', 0, null, -0.8, 6.7, 0, STONE], ['E', 0, null, -0.8, 6.7, 0, STONE]],
  panes: [
    ...bays((s, a, z, k) => [s, a, z, 0, 2.95, 0.05, BIG, CAFE, 1]), ...bays((s, a, z) => [s, a, z, 4.35, 5.85, 0.04, BIG, OFFICE, 1]),
    ...range(2).flatMap((k) => [...[1.6, 5.2, 9.3].map((c) => ['S', c - 0.85, c + 0.85, 7.6 + k * 3.1, 9.2 + k * 3.1, 0.03, WINDOW, 0, 1, k + 1]), ...[1.7, 5.4, 8.2, 11, 14.2].map((c) => ['E', c - 0.85, c + 0.85, 7.6 + k * 3.1, 9.2 + k * 3.1, 0.03, WINDOW, 0, 1, k + 1])]),
  ],
  boxes: [
    // the black lattice of the windows of the bar
    ...bays((s, a, z) => [[s, a, z, 2.95, 3.35, 0, 0.09, MASK], ...[0.75, 1.5, 2.2].map((y) => [s, a, z, y, y + 0.06, 0.05, 0.1, MASK]), ...range(5).map((k) => [s, a + ((z - a - 0.08) * k) / 4, a + ((z - a - 0.08) * k) / 4 + 0.08, 0, 2.95, 0.05, 0.11, MASK])]).flat(),
    ...bays((s, a, z) => [s, a, z, 0, 0.35, 0, 0.12, MASK]), ...bays((s, a, z) => [s, a - 0.05, z + 0.05, 4.22, 4.34, 0, 0.12, 0xc9c3b8]),
    ['S', 0.1, 9.9, 6.45, 7.45, 0, 1.15, 0xc4bdb0], ['E', 3.1, 12.4, 6.45, 7.45, 0, 0.95, 0xc4bdb0],
    ['S', 10.95, 11.05, 3.6, 6.9, 0.2, 0.85, 0xf0efec], ['E', 0.6, 0.7, 3.6, 6.9, 0.2, 0.85, 0xf0efec], ['E', 11.2, 15.6, 3.35, 4.25, 0, 0.8, 0x3a3c3e],
    ...bays((s, a, z) => [0.32, 0.68].flatMap((t) => { const u = a + (z - a) * t; return [[s, u - 0.015, u + 0.015, 3.79, 6.4, 0.7, 0.73, 0x2a2a2a]]; })).flat(),
    // the stools and tables on the pavement
    ...[1.6, 5, 8.6].flatMap((u) => [['S', u - 0.35, u + 0.35, 0.95, 1.02, 0.9, 1.5, 0xa9763f], ['S', u - 0.05, u + 0.05, 0, 0.95, 1.15, 1.25, 0x2a2623], ['S', u - 0.75, u - 0.42, 0, 0.66, 1, 1.35, 0x8d6236], ['S', u + 0.42, u + 0.75, 0, 0.66, 1, 1.35, 0x8d6236]]),
  ],
  rounds: bays((s, a, z) => [0.32, 0.68].map((t) => [s, a + (z - a) * t, 0.72, 0.2, 3.46, 3.79, 0xffe6b0])).flat(),
  // they are green in December, and the game's mulberry is bare then
  street: [['pine', 'S', 4.2, 2.5, 0.8], ['pine', 'S', 7.4, 2.6, 0.75]],
  boards: [['S', 7.55, 10.65, 0.4, 2.9, 0.12, 'chalk', 0.05], ['E', 3.15, 12.35, 6.5, 7.4, 0.97, 'college', 0.15], ['E', 11.25, 15.55, 3.4, 4.2, 0.82, 'unity', 0.6], ['S', 4.4, 6.4, 3.4, 4.15, 0.1, 'barley', 0.2], ['turnS', 0, 0.62, 3.7, 6.8, 0.03, 'banner'], ['turnE', 0, 0.62, 3.7, 6.8, 0.03, 'banner'], ['backS', 0, 0.62, 3.7, 6.8, 0.03, 'banner'], ['S', 0.42, 3.03, 0.4, 2.9, 0.12, 'chalk', 0.05]],
  pictures: {
    college: [690, 68, (g, w, h) => { ground(g, w, h, '#a3515e'); says(g, 'City', w * 0.05, h * 0.36, 46, 'plain', 25, '#f1e6e4'), says(g, 'College', w * 0.05, h * 0.72, 46, 'plain', 14, '#f1e6e4'), says(g, 'Προπτυχιακά & Μεταπτυχιακά', w * 0.36, h * 0.52, 300, 'plain', 25, '#f1e6e4'), says(g, 'City Unity College', w * 0.8, h * 0.52, 250, 'plain', 33, '#f1e6e4'); }],
    unity: plate(400, 74, '#26282a', [['City Unity', 0.54, 'plain', 50, '#f4f4f2']]), barley: plate(230, 86, '#8a6338', [['BARLEY', 0.32, 'slab', 30, '#33210f'], ['CARGO', 0.7, 'slab', 30, '#33210f']]),
    banner: [66, 330, (g, w, h) => { ground(g, w, h, '#f0efec'); g.save(), g.translate(w / 2, h * 0.45), g.rotate(-Math.PI / 2), says(g, 'City Unity', 0, 0, 220, 'plain', 40, '#3b3c40'), g.restore(); g.strokeStyle = '#8a8a8c', g.lineWidth = 3, g.beginPath(), g.arc(w / 2, h * 0.9, 14, 0, 7), g.stroke(); }],
    chalk: [270, 260, (g, w, h) => { ground(g, w, h, '#080c0b'); let s = 9; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; for (let y = 0; y < 5; y++) for (let x = 0; x < 6; x++) { (g.fillStyle = 'rgba(150,170,160,.03)'), g.fillRect(8 + x * 43, 8 + y * 50, 37, 43); g.strokeStyle = 'rgba(235,235,230,.85)', g.lineWidth = 3, g.beginPath(), g.moveTo(14 + x * 43, 30 + y * 50), g.quadraticCurveTo(20 + x * 43 + 14 * r(), 8 + y * 50 + 34 * r(), 38 + x * 43, 20 + y * 50 + 20 * r()), g.stroke(); } }],
  },
  glows: [['S', 2, 1.2, 3, 2.6, 2, 1.2], ['S', 8.5, 1.2, 3, 2.6, 2, 1.2], ['E', 5, 1.2, 3.4, 2.4, 1.8, 1.1], ['E', 11.5, 1.2, 3.4, 2.4, 1.8, 1.1]],
};
Object.assign(bar.frames, { turnS: { wall: 2, from: [11.05, 0.84], to: [11.05, 0.22] }, backS: { wall: 2, from: [10.95, 0.22], to: [10.95, 0.84] }, turnE: { wall: 1, from: [0.6, 0.22], to: [0.6, 0.84] } });

const LIME = 0xd3b98a;
const hallRing = [[-13.5, -7.4, 1], [-27, -9.1, 0], [-25.4, -20.4, 2], [-21.4, -24.2, 0], [-22.2, -38.7, 2], [-14.8, -37, 2], [-10.7, -25.9, 0]];
const hall = {
  name: 'karytsi-kolokotroni hall', at: AT, seed: 17902, levels: 5, gf: 7.3, fh: 3.4, back: 1, first: 9, style: 5, paint: 0xe6dcc0,
  ring: hallRing, frames: { S: { wall: 0 }, in: { wall: 0, from: [0.4, -2.6], to: [11.9, -2.6] }, right: { wall: 0, from: [11.9, -2.6], to: [11.9, 0] }, left: { wall: 0, from: [0.4, 0], to: [0.4, -2.6] } }, storeys: blind(hallRing, 0),
  plain: [['S', 0, 0.4, -0.8, 7.3, 0, LIME], ['S', 11.9, null, -0.8, 4.2, 0, 0xaaa59b], ['S', 11.9, null, 4.2, 7.3, 0, LIME], ['S', 0.4, 11.9, 3.9, 7.3, 0, LIME], ['in', 0, 3.4, -0.6, 4, 0, 0xb39a68], ['in', 3.4, null, -0.6, 4, 0, 0x1d1c1b], ['right', 0, null, -0.6, 4, 0, 0xa8a39a], ['left', 0, null, -0.6, 4, 0, 0xb39a68]],
  panes: [['in', 1.2, 3.2, 0.2, 3, 0.04, DOOR], ['in', 4, 11, 0.2, 3.5, 0.04, BIG, SMALL, 2], ...range(5).map((k) => ['S', 0.7 + k * 2.35, 2.4 + k * 2.35, 5.45, 6.6, 0.04, BIG, OFFICE]), ...range(3).map((k) => ['S', 0.8, 12.4, 7.9 + k * 3.4, 10 + k * 3.4, 0.03, WINDOW, 0, 5, k + 1])],
  boxes: [
    ['S', 2.9, 3.95, -0.7, 3.95, -1, 0.05, 0xb1aca2], ['S', 0.2, 12.2, 5.15, 5.33, 0, 0.5, LIME], ['S', 0, 13.6, 6.85, 7.15, 0, 0.55, 0xdccfae], ['S', 0.4, 11.9, -0.6, 0.18, -2.6, -0.2, 0xaba79f], ['S', 4, 11.85, 3.55, 3.75, 0, 0.75, 0xc9c4ba],
    // the lattice of the portico
    ...range(15).map((k) => ['in', 3.7 + k * 0.52, 3.76 + k * 0.52, 0.18, 3.7, 0.12, 0.18, 0x121213]), ...range(6).map((k) => ['in', 3.6, 11.4, 0.6 + k * 0.6, 0.66 + k * 0.6, 0.12, 0.18, 0x121213]),
    ['S', 0.6, 12.6, 7.5, 7.6, 0, 0.35, 0xefe6cf], ['S', 0.6, 12.6, 8.15, 8.27, 0.2, 0.35, 0xefe6cf], ...range(30).map((k) => ['S', 0.65 + k * 0.41, 0.79 + k * 0.41, 7.6, 8.15, 0.22, 0.33, 0xefe6cf]),
    ['S', 0, 11.6, 10.75, 11.75, 0, 1.35, 0xe8dcb8], ['S', 0, 13.6, 14.2, 14.5, 0, 0.5, 0xe8dcb8], ['S', 0, 13.6, 17.4, 17.7, 0, 0.7, 0xe8dcb8],
  ],
  floors: [['S', [[0.4, 0], [11.9, 0], [11.9, -2.6], [0.4, -2.6]], 3.92, false, 0x2a2a2a]],
  boards: [['S', 12, 13.3, 0, 2.2, 0.05, 'tags']], pictures: { tags: [130, 220, scrawl(91, '#aaa59b', ['#26262a', '#b5433a'], 5)] },
};

const PLASTER = 0xdfc698, PANEL = 0xd3a98c, MARBLE = 0xaaa497, IRON = 0x33383a;
const oldRing = [[-24.8, 0.8, 1], [-7.3, 3.4, 0], [-9.8, 11.1, 2], [-19.9, 9.4, 2], [-21.9, 13.5, 0], [-28.9, 11.4, 0]];
const FIVE = [3, 6, 8.9, 11.9, 14.9], PIERS = [0.1, 4.05, 6.9, 9.75, 12.95, 16];
/** A leaf of the oak door under its fanlight. */
const oak = (g, w, h) => {
  ground(g, w, h, '#a39c8e'); (g.fillStyle = '#1c1a18'), g.beginPath(), g.moveTo(w * 0.08, h), g.lineTo(w * 0.08, h * 0.26), g.arc(w / 2, h * 0.26, w * 0.42, Math.PI, 0), g.lineTo(w * 0.92, h), g.fill();
  g.strokeStyle = '#4b4a45', g.lineWidth = 3; for (let k = 1; k < 8; k++) g.beginPath(), g.moveTo(w / 2, h * 0.26), g.lineTo(w / 2 - w * 0.4 * Math.cos((k * Math.PI) / 8), h * 0.26 - w * 0.4 * Math.sin((k * Math.PI) / 8)), g.stroke();
  (g.fillStyle = '#4c2513'), g.fillRect(w * 0.08, h * 0.26, w * 0.84, h * 0.74);
  for (const x of [0.12, 0.53]) { (g.fillStyle = '#2a1d15'), g.fillRect(w * (x + 0.05), h * 0.32, w * 0.25, h * 0.32), (g.fillStyle = '#5e3019'), g.fillRect(w * (x + 0.04), h * 0.7, w * 0.27, h * 0.09), g.fillRect(w * (x + 0.04), h * 0.83, w * 0.27, h * 0.11); for (let y = 0.34; y < 0.63; y += 0.03) (g.fillStyle = '#6a4a35'), g.fillRect(w * (x + 0.05), h * y, w * 0.25, 1.5); }
  (g.fillStyle = '#35190c'), g.fillRect(w * 0.49, h * 0.26, 4, h);
};
const mansion = {
  name: 'karytsi-kolokotroni mansion', at: AT, seed: 23037, levels: 2, gf: 6.2, fh: 7.1, back: 0, first: 9, style: 5, paint: PLASTER,
  ring: oldRing, frames: { S: { wall: 0 } }, storeys: blind(oldRing, 0),
  plain: [['S', 0, null, -0.8, 6.2, 0, MARBLE]],
  panes: [['S', 1.7, 3.95, 0.7, 3.25, 0.04, BIG, CLOTHES], ['S', 4.8, 6.8, 0, 3.25, 0.04, BIG, CLOTHES], ['S', 1.7, 3.95, 4.05, 5.05, 0.04, BIG, OFFICE], ['S', 4.8, 6.8, 4.05, 5.05, 0.04, BIG, OFFICE], ['S', 10.45, 12.85, 0.2, 3.4, 0.04, BIG, SMALL], ['S', 13.55, 15.9, 0.2, 3.4, 0.04, BIG, SMALL], ['S', 10.45, 12.85, 4, 5.05, 0.04, BIG, OFFICE], ['S', 13.55, 15.9, 4, 5.05, 0.04, BIG, OFFICE], ...FIVE.map((c) => ['S', c - 0.6, c + 0.6, 6.55, 9.5, 0.04, FRENCH, 0, 1, 1])],
  boxes: [
    ...PIERS.map((u) => ['S', u, u + 0.62, -0.7, 5.35, 0, 0.2, 0xb8b1a3]), ...PIERS.map((u) => ['S', u - 0.06, u + 0.68, 5.1, 5.35, 0, 0.28, 0xc4bdae]), ['S', 1.7, 3.95, -0.6, 0.7, 0, 0.1, 0xdedbd2],
    ['S', 0, 17.6, 5.35, 5.75, 0, 0.3, 0xc9bda4], ['S', 0, 17.6, 5.75, 5.95, 0, 0.45, 0xd8c7a2],
    ['S', 4.4, 14.6, 5.98, 6.2, 0, 1.3, 0x8b8272], ...[5, 7.6, 11, 13.9].flatMap((u) => [['S', u, u + 0.28, 5.55, 5.98, 0.3, 1.15, 0xb8ad98], ['S', u, u + 0.28, 5.15, 5.6, 0.2, 0.65, 0xb8ad98]]),
    // each window of the upper floor in its frame, under its pediment
    ...FIVE.flatMap((c) => [['S', c - 1, c - 0.62, 6.35, 9.9, 0, 0.12, 0xead7ae], ['S', c + 0.62, c + 1, 6.35, 9.9, 0, 0.12, 0xead7ae], ['S', c - 1.1, c + 1.1, 9.55, 9.95, 0, 0.22, 0xead7ae], ['S', c - 1.2, c + 1.2, 9.95, 10.07, 0, 0.34, 0xead7ae], ['S', c - 0.85, c + 0.85, 10.07, 10.27, 0, 0.3, 0xead7ae], ['S', c - 0.5, c + 0.5, 10.27, 10.47, 0, 0.3, 0xead7ae], ['S', c - 0.18, c + 0.18, 10.47, 10.62, 0, 0.3, 0xead7ae]]),
    ...[0.15, 1.45, 4.35, 7.3, 10.25, 13.25, 16.25, 17.1].map((u) => ['S', u, u + 0.35, 6.2, 11.3, 0, 0.1, PANEL]),
    ['S', 0, 17.6, 11.3, 11.6, 0, 0.2, 0xead7ae], ['S', 0, 17.6, 12.3, 12.6, 0, 0.5, 0xead7ae], ['S', 0, 17.6, 12.6, 12.95, 0, 0.85, 0xead7ae], ...range(35).map((k) => ['S', 0.15 + k * 0.5, 0.37 + k * 0.5, 12.05, 12.3, 0, 0.42, 0xc9b184]), ...range(36).map((k) => ['S', 0.02 + k * 0.49, 0.26 + k * 0.49, 12.95, 13.3, 0.6, 0.82, 0xb0664a]),
  ],
  rails: [['S', 4.4, 14.6, 6.2, 1, 1.24, 'ornate', IRON]],
  street: [2.4, 4.5, 6.6, 10.8, 12.9].map((u) => ['bollard', 'S', u, 2.6]),
  boards: [['S', 7.5, 9.7, 0, 4.75, 0.14, 'oak'], ['S', 1.45, 7, 3.3, 3.95, 0.24, 'elephant', 0.2], ['S', 10.5, 12.8, 3.45, 3.95, 0.1, 'fabrics', 0.15], ['S', 13.6, 15.85, 3.45, 3.95, 0.1, 'script']],
  cloths: [['S', 1.4, 7.05, 3.3, 0.5, 0.05, 0x1b1c1e, 0.2]],
  pictures: { oak: [200, 430, oak], elephant: plate(600, 70, '#1b1c1e', [['ELEPHANT  &  CASTLE', 0.54, 'slab', 48, '#f1efe9']]), fabrics: plate(250, 54, '#b5ae9f', [['ωριάνα', 0.5, 'tech', 40, '#f6f4ee']]), script: [245, 54, (g, w, h) => { ground(g, w, h, '#b5ae9f'); g.strokeStyle = '#ece8de', g.lineWidth = 3, g.beginPath(), g.moveTo(20, 34); for (let x = 20; x < w - 24; x += 14) g.quadraticCurveTo(x + 5, 8 + (x % 5) * 3, x + 14, 32); g.stroke(); }] },
  glows: [['S', 3.5, 1.2, 3, 2.3, 2, 1.5], ['S', 13, 1.2, 3, 2.2, 1.9, 1.5]],
};

const RED = 0xb01f2a;
const giftRing = [[-7.3, 3.4, 1], [1.7, 4.9, 0], [-1.4, 16.7, 0], [-11.1, 15, 0]];
const gifts = {
  name: 'karytsi-kolokotroni gifts', at: AT, seed: 23036, levels: 4, gf: 4.6, fh: 3.05, back: 0, first: 9, style: 5, paint: 0xe0d3b4,
  ring: giftRing, frames: { S: { wall: 0 } }, storeys: blind(giftRing, 0), plain: [['S', 0, 2.2, -0.8, 4.6, 0, 0xc9b98c], ['S', 2.2, null, -0.8, 4.6, 0, RED]],
  panes: [['S', 0.4, 1.8, 0, 2.7, 0.04, DOOR], ['S', 2.7, 5.1, 0.4, 3, 0.04, BIG, SMALL], ['S', 5.7, 8.7, 0.4, 3, 0.04, BIG, SMALL], ['S', 0.9, 1.8, 5.05, 7.3, 0.04, FRENCH, 0, 1, 1], ['S', 7.85, 8.65, 5.05, 7.3, 0.04, FRENCH, 0, 1, 1], ['S', 0.9, 1.9, 8.4, 10.1, 0.04, WINDOW, 0, 1, 2], ['S', 7.85, 8.65, 8.4, 10.1, 0.04, WINDOW, 0, 1, 2], ...range(2).flatMap((k) => [3.15, 4.82, 6.5].map((c) => ['S', c - 0.82, c + 0.82, 5.3 + k * 3, 8.2 + k * 3, 0.54, WINDOW, 0, 1, k + 1]))],
  boxes: [['S', 2.3, 7.35, 5, 11.9, 0, 0.5, 0xe6dabd], ['S', 0, 9.12, 11.9, 12.15, 0, 0.75, 0xcbbca6], ['S', 0.05, 9.1, 4.62, 5, 0, 0.95, 0xd9ccae], ...[2.4, 5.15, 8.75].map((u) => ['S', u, u + 0.25, -0.6, 3.05, 0, 0.12, 0xf2f0ea]), ['S', 2.4, 9, 3.05, 3.2, 0, 0.2, 0xf2f0ea]],
  rails: [['S', 0.4, 2.2, 5, 0.9, 0.85, 'bars', 0x25282a], ['S', 7.45, 9, 5, 0.9, 0.85, 'bars', 0x25282a]],
  street: [['orange', 'S', 5.2, 2.5, 0.8], ['orange', 'S', 0, 2.5, 0.9]],
  boards: [['S', 2.4, 9, 3.22, 4.42, 0.1, 'red', 0.3], ['S', 2.75, 5.05, 0.45, 2.95, 0.07, 'things', 0.3], ['S', 5.75, 8.65, 0.45, 2.95, 0.07, 'things', 0.3], ['S', 2.6, 8.9, 12.3, 13.3, 0.05, 'peeling']],
  pictures: {
    // only the first word is clear in the photographs: the others stay strokes
    red: [560, 100, (g, w, h) => {
      ground(g, w, h, '#c3222b'); says(g, 'Λιανική', w * 0.3, h * 0.4, 130, 'plain', 27, '#f7ece8');
      (g.fillStyle = '#c9b92f'), g.beginPath(), g.moveTo(w * 0.5, h * 0.14), g.lineTo(w * 0.56, h * 0.62), g.lineTo(w * 0.44, h * 0.62), g.fill(), (g.fillStyle = '#3c7a3a'), g.fillRect(w * 0.485, h * 0.38, w * 0.03, h * 0.18);
      g.strokeStyle = '#f3e7e2', g.lineWidth = 4, g.lineCap = 'round'; for (const [x0, x1, y] of [[0.6, 0.84, 0.4], [0.18, 0.4, 0.78], [0.62, 0.82, 0.78]]) { g.beginPath(); for (let x = w * x0; x < w * x1; x += 17) g.moveTo(x, h * y + 7), g.quadraticCurveTo(x + 6, h * y - 15, x + 11, h * y + 6); g.stroke(); }
    }],
    things: [230, 250, (g, w, h) => { ground(g, w, h, '#3b2a28'); let s = 3; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; for (let y = 0.16; y < 1; y += 0.17) { (g.fillStyle = '#d8d2c8'), g.fillRect(0, h * y, w, 3); for (let x = 4; x < w - 14; x += 17) (g.fillStyle = ['#c8362f', '#e6c14a', '#3f7fae', '#e9e2d4', '#5d9a5b', '#c77a9a'][Math.floor(6 * r())]), g.fillRect(x, h * y - 17, 12, 17); } }],
    peeling: [320, 50, (g, w, h) => { ground(g, w, h, '#c9b8a2'); (g.fillStyle = '#c98f7c'), g.beginPath(), g.moveTo(w * 0.2, h * 0.3); for (const [x, y] of [[0.35, 0.15], [0.5, 0.35], [0.7, 0.2], [0.8, 0.6], [0.6, 0.85], [0.4, 0.7], [0.25, 0.8]]) g.lineTo(w * x, h * y); g.fill(); }],
  },
  glows: [['S', 5.8, 1.2, 3, 2.4, 1.8, 1.5]],
};

const GRID = 0xc0b7a5, CELL = 17.23 / 5;
const officeRing = [[1.7, 4.9, 1], [18.6, 8.5, 0], [15.9, 21.4, 0], [6, 19.8, 0], [-1.4, 16.7, 0]];
const offices = {
  name: 'karytsi-kolokotroni offices', at: AT, seed: 23041, levels: 7, gf: 5.4, fh: 2.95, back: 0, first: 9, style: 5, paint: GRID,
  ring: officeRing, frames: { S: { wall: 0 }, stoa: { wall: 0, from: [CELL * 2, -3], to: [CELL * 3, -3] }, l: { wall: 0, from: [CELL * 2 + 0.2, 0], to: [CELL * 2 + 0.2, -3] }, r: { wall: 0, from: [CELL * 3 - 0.2, -3], to: [CELL * 3 - 0.2, 0] } }, storeys: blind(officeRing, 0),
  plain: [['S', 0, CELL * 2, -0.8, 5.4, 0, GRID], ['S', CELL * 3, null, -0.8, 5.4, 0, GRID], ['S', CELL * 2, CELL * 3, 3.2, 5.4, 0, GRID], ['stoa', 0, null, -0.6, 3.3, 0, 0x2a2824], ['l', 0, null, -0.6, 3.3, 0, 0x9a9384], ['r', 0, null, -0.6, 3.3, 0, 0x9a9384]],
  panes: [...range(6).map((k) => ['S', 0.1, 17.15, 6.15 + k * 2.95, 8 + k * 2.95, 0.03, BAND, 0, 5, k + 1]), ['S', 0.35, CELL - 0.2, 0.15, 3.1, 0.04, BIG, CLOTHES, 1], ['S', CELL + 0.35, CELL * 2 - 0.2, 0.15, 3.1, 0.04, BIG, SMALL, 1], ['S', CELL * 4 + 0.2, CELL * 5 - 0.35, 0.15, 3.1, 0.04, BIG, CLOTHES, 1]],
  boxes: [
    ...range(6).map((k) => { const u = Math.min(17.23 - 0.36, Math.max(0, k * CELL - 0.18)); return ['S', u, u + 0.36, -0.7, 23, 0, 0.35, GRID]; }), ...range(7).map((k) => ['S', 0, 17.23, 5.3 + k * 2.95, 5.5 + k * 2.95, 0, 0.55, 0xcac2b1]), ['S', 0, 17.23, 3.2, 4, 0, 0.2, 0xc9c1b0], ['S', 0, 17.23, 22.9, 23.3, 0, 0.6, 0xcac2b1],
    ...range(5).filter((k) => k !== 2).map((k) => ['S', k * CELL + 0.3, k * CELL + CELL - 0.3, 4.15, 5.05, 0, 0.05, 0x3f3b35]),
    ...[[2.3, 1], [5.6, 2], [9, 4], [12.6, 1], [12.3, 3], [15.6, 2], [15.4, 5], [1.6, 4], [5.2, 5]].map(([u, k]) => ['S', u, u + 0.8, 5.55 + k * 2.95, 6.1 + k * 2.95, 0.5, 0.82, 0xdedcd5]), ['S', 15.6, 16.4, 4.3, 4.85, 0.05, 0.5, 0xdedcd5],
  ],
  street: [['clear', 'S', 3.2, 1, 1.6, 'tree'], ['orange', 'S', 3.4, 2.5, 1], ['orange', 'S', 0.8, 2.5, 1], ['bollard', 'S', 12.4, 2.5]],
  floors: [['S', [[CELL * 2, 0], [CELL * 3, 0], [CELL * 3, -3], [CELL * 2, -3]], 3.22, false, 0x6f6a5f]],
  boards: [['S', 0.4, 3.2, 3.25, 3.95, 0.22, 'badila', 0.1], ['S', CELL + 0.25, CELL * 2 - 0.25, 3.22, 4, 0.22, 'maps', 0.1], ['S', CELL * 2 + 0.2, CELL * 3 - 0.2, 3.3, 3.9, 0.22, 'stoa'], ['S', CELL * 3 + 0.2, CELL * 4 - 0.2, 0, 3.15, 0.05, 'shutter'], ['stoa', 0.3, 3.1, 0, 3, 0.05, 'inside', 0.35]],
  pictures: {
    badila: plate(300, 75, '#d8d1c1', [['BADILA', 0.54, 'tech', 42, '#38352f']]), maps: plate(320, 85, '#2b2c2e', [['Antique', 0.3, 'didot', 32, '#e6e2d8'], ['Maps & Prints', 0.7, 'didot', 32, '#e6e2d8']]), stoa: plate(320, 62, '#c9c1b0', [['ΣΤΟΑ ΚΟΛΟΚΟΤΡΩΝΗ', 0.54, 'plain', 25, '#77705f']]),
    shutter: [330, 340, (g, w, h) => {
      ground(g, w, h, '#26282a'); g.lineJoin = 'round', g.strokeStyle = '#e9e8e4', g.fillStyle = '#e9e8e4', g.lineWidth = 5;
      for (const [x, y, a, k] of [[0.2, 0.32, 0.13, -0.5], [0.72, 0.24, 0.17, 0.4], [0.3, 0.52, 0.12, 0.3], [0.82, 0.48, 0.12, -0.4]]) g.save(), g.translate(w * x, h * y), g.rotate(k), g.fillRect(-w * a, -h * 0.05, w * a * 2, h * 0.1), (g.fillStyle = '#26282a'), g.fillRect(-w * a * 0.7, -h * 0.012, w * a * 1.4, h * 0.024), (g.fillStyle = '#e9e8e4'), g.restore();
      for (const x of [0.24, 0.72]) for (const q of [0.13, 0.06]) g.beginPath(), g.arc(w * x, h * 0.78, w * q, 0, 7), g.stroke();
      g.beginPath(), g.moveTo(w * 0.24, h * 0.78), g.lineTo(w * 0.4, h * 0.64), g.lineTo(w * 0.62, h * 0.66), g.lineTo(w * 0.72, h * 0.78), g.lineTo(w * 0.46, h * 0.82), g.closePath(), g.stroke();
      for (const y of [0.08, 0.6, 0.94]) g.beginPath(), g.moveTo(0, h * y), g.lineTo(w, h * (y + 0.02)), g.stroke();
      (g.fillStyle = 'rgba(0,0,0,.35)'); for (let y = 0; y < h; y += 9) g.fillRect(0, y, w, 2.5);
    }],
    inside: [240, 256, (g, w, h) => { ground(g, w, h, '#2f2b25'); (g.fillStyle = '#ffe3a8'), g.fillRect(w * 0.1, h * 0.05, w * 0.8, 6), g.fillRect(w * 0.25, h * 0.16, w * 0.5, 4); (g.fillStyle = '#8b7a5c'), g.fillRect(w * 0.08, h * 0.35, w * 0.3, h * 0.5), g.fillRect(w * 0.64, h * 0.35, w * 0.28, h * 0.5), (g.fillStyle = '#d9c79c'), g.fillRect(w * 0.42, h * 0.3, w * 0.18, h * 0.6); }],
  },
  glows: [['S', 1.8, 1.2, 3, 2.4, 2.1, 1.5], ['S', 15.5, 1.2, 3, 2.4, 2.1, 1.5]],
};

const SAND = 0xcfbd98, TRAVERTINE = 0xc6bda9;
const wedgeRing = [[-39.3, 3.8, 1], [-37.7, -1.3, 1], [-24.8, 0.8, 0], [-30.1, 14.5, 1]];
const wedge = {
  name: 'karytsi-kolokotroni wedge', at: AT, seed: 23027, levels: 7, gf: 4.9, fh: 2.95, back: 0, first: 9, style: 5, paint: SAND,
  ring: wedgeRing, frames: { W: { wall: 0 }, S: { wall: 1 }, D: { wall: 3 } }, storeys: blind(wedgeRing, 0, 1, 3),
  plain: ['W', 'S', 'D'].map((f) => [f, 0, null, -0.8, 4.9, 0, TRAVERTINE]),
  panes: [
    ...range(6).flatMap((k) => [...[['S', [2, 5.2, 8.4, 11.4]], ['W', [2.7]], ['D', [2, 5.3, 8.6, 11.9]]].flatMap(([f, l]) => l.map((c) => [f, c - 0.75, c + 0.75, 5.9 + k * 2.95, 7.3 + k * 2.95, 0.03, WINDOW, 0, 1, k + 1]))]),
    ['S', 0.5, 4.4, 0.4, 2.9, 0.04, BIG, SMALL], ['S', 5.2, 7.3, 0, 2.9, 0.04, DOOR], ['S', 8, 10.3, 0.3, 2.9, 0.04, BIG, BAKERY], ['S', 10.9, 12.8, 0, 2.9, 0.04, BIG, BAKERY], ['W', 0.5, 4.8, 0.2, 2.9, 0.04, BIG, BAKERY], ['D', 1, 4.4, 0.3, 2.9, 0.04, BIG, SMALL], ['D', 5.2, 9, 0.3, 2.9, 0.04, BIG, OFFICE], ['D', 9.8, 13, 0.3, 2.9, 0.04, BIG, OFFICE],
    ...[[5.2, 7.3], [8, 10.3], [10.9, 12.8]].map(([a, z]) => ['S', a, z, 3.45, 4.4, 0.04, BIG, OFFICE]), ['W', 0.5, 4.8, 3.45, 4.4, 0.04, BIG, OFFICE],
  ],
  boxes: [['S', 0, 13.07, 4.75, 4.95, 0, 0.12, 0xd8cfba], ['W', 0, 5.34, 4.75, 4.95, 0, 0.12, 0xd8cfba], ['D', 0, 14.1, 4.75, 4.95, 0, 0.12, 0xd8cfba], ...['S', 'W', 'D'].map((f) => [f, 0, { S: 13.07, W: 5.34, D: 14.1 }[f], 22.4, 22.65, 0, 0.45, 0xd8cfba]), ['S', 0.45, 4.45, 3.35, 4.5, 0, 0.12, 0x6d7274], ...[2, 5.2, 8.4, 11.4].map((c) => ['S', c - 0.8, c + 0.8, 5.05, 5.75, 0, 0.1, 0xd8cfba])],
  boards: [['S', 0.5, 2.6, 3.4, 4.45, 0.14, 'orama', 0.35], ['S', 0.55, 4.35, 0.45, 2.88, 0.07, 'glasses', 0.4], ['S', 10.9, 12.75, 2.95, 3.4, 0.07, 'bakers', 0.1], ['W', 1.4, 3.9, 2.95, 3.4, 0.07, 'bakers', 0.1]],
  pictures: {
    orama: plate(230, 115, '#232526', [['ORAMA', 0.33, 'plain', 38, '#f2f2f0'], ['OPTICS', 0.68, 'plain', 38, '#f2f2f0']]), bakers: plate(220, 50, '#c6bda9', [['The Bakers', 0.52, 'didot', 32, '#35322c']]),
    glasses: [380, 243, (g, w, h) => { ground(g, w, h, '#c3cbcc'); for (let y = 0.24; y < 0.8; y += 0.14) { (g.fillStyle = '#f2f4f3'), g.fillRect(w * 0.3, h * y, w * 0.66, 4); for (let x = w * 0.31; x < w * 0.94; x += 22) { g.strokeStyle = ['#1f2225', '#5b3a24', '#33506f'][Math.round(x / 22) % 3], g.lineWidth = 2; for (const d of [0, 9]) g.beginPath(), g.arc(x + d, h * y - 6, 3.6, 0, 7), g.stroke(); } } (g.fillStyle = '#eef0ee'); for (let k = 0; k < 9; k++) g.beginPath(), g.arc(w * 0.03 * k, h * (0.95 - 0.08 * ((k * 3) % 5)), 20, 0, 7), g.fill(); }],
  },
  glows: [['S', 2.4, 1.2, 3, 2, 2.1, 2.1], ['S', 10.5, 1.2, 3, 2.4, 2, 1.4]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '16_26': { 17902: hall, 17903: bar, 23037: mansion, 23036: gifts, 23041: offices, 23027: wedge }, '17_26': { 9695: engineers } };
