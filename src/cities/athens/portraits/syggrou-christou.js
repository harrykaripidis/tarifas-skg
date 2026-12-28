// Ανδρέα Συγγρού with Χρήστου Βυζάντιου. Measured on Mapillary 1622974232409897, 1496233511672905, 1877291666324872, 1561953175242937, 845567918428829, 4307397769541297, 4255610861424499, 868689589062754, 1323257865738226 and 2954105978312998 (November 2025).
// The map draws the walls to the edge of canopies and overhangs: two photographs of each corner agree that they stand one to two metres further back, so the rings are drawn in here.
import { BIG, CAFE, DOOR, MARKET, OFFICE, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [-844, 1340];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const up = (n, gf, fh, f) => Array.from({ length: n }, (_, k) => f(gf + fh * k, k + 1)).flat();
const roller = (col, dark) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2); };

const DARK = 0x4a4846, GREY = 0x6f6d69, SLAB = 0xb9b6ae, IRON = 0x4d4640, GOLD = '#ecbb4a';
const down = (text, w, h, back) => [w, h, (g) => { ground(g, w, h, back); const n = text.length; [...text].forEach((c, k) => c !== ' ' && (says(g, c, w / 2 + 2, (h * (k + 0.5)) / n + 2, w, 'slab', w * 0.8, '#3a3630'), says(g, c, w / 2, (h * (k + 0.5)) / n, w, 'slab', w * 0.8, GOLD))); }];
const louvre = (text) => (g, w, h) => {
  ground(g, w, h, '#55565a'); (g.fillStyle = '#a9acae'); for (let y = 1; y < h; y += 7) g.fillRect(0, y, w, 4);
  if (text) says(g, text, w * 0.5 + 2, h * 0.5 + 2, w * 0.72, 'slab', h * 0.5, '#2c2a26'), says(g, text, w * 0.5, h * 0.5, w * 0.72, 'slab', h * 0.5, '#dba637');
};
const bays = [0.6, 3.88, 7.16, 10.44, 13.72, 17];
const hotel = {
  name: 'syggrou-christou hotel', at: AT, seed: 27792, levels: 6, gf: 5.6, fh: 2.95, back: 0, first: 1, paint: 0x864030, slab: [0.2, SLAB],
  ring: [[-9.1, -30.4, 0], [4.4, -16.4, 1], [-2, -10.3, 1], [-16.3, -23.3, 1]],
  frames: { S: { wall: 1 }, X: { wall: 2 }, L: { wall: 3 } },
  storeys: { 1: [[8.841, 'blind']], 2: [[19.326, 'blind']], 3: [[10.112, 'blind']] },
  plain: ['S', 'X', 'L'].flatMap((f) => [[f, 0, null, -0.8, 3.85, 0, DARK], [f, 0, null, 3.85, 5.6, 0, 0x5f5d5a]]),
  panes: [
    ['X', 1.2, 6.2, 0.6, 3.1, 0.04, BIG, CAFE, 2], ['X', 7, 12, 0.6, 3.1, 0.04, BIG, CAFE, 2], ['X', 12.8, 18.6, 0.6, 3.1, 0.04, BIG, CAFE, 2],
    ['S', 0.4, 3.2, 0.3, 3.1, 0.04, BIG, CAFE], ['S', 3.6, 5, 0, 3, 0.04, DOOR], ['S', 5.4, 8.4, 0.9, 3.1, 0.04, BIG, CAFE],
    ['L', 2.4, 5.4, 0, 3, 0.04, BIG, OFFICE, 2], ['L', 6.6, 9.4, 0.8, 3, 0.04, BIG, CAFE],
    ...up(5, 5.6, 2.95, (y, n) => [...bays.slice(0, 5).map((u) => ['X', u + 0.7, u + 2.5, y + 0.1, y + 2.35, 0.04, WINDOW, 0, 1, n]), ['S', 2.4, 4.4, y + 0.1, y + 2.35, 0.04, WINDOW, 0, 1, n], ['S', 5.8, 7.8, y + 0.1, y + 2.35, 0.04, WINDOW, 0, 1, n],
      ['L', 1.9, 3.7, y + 0.1, y + 2.3, 0.04, WINDOW, 0, 1, n], ['L', 4.8, 5.5, y + 0.9, y + 2, 0.04, WINDOW, 0, 1, n], ['L', 7.4, 8.8, y + 0.8, y + 2.1, 0.34, BIG, OFFICE, 2]]),
  ],
  boxes: [
    ['X', -1.6, 21, 3.4, 3.85, 0, 1.7, 0xc9c7c1], ['S', 0, 8.8, 3.42, 3.83, 0, 1.68, 0xc9c7c1], ['L', 0, 10.1, 3.41, 3.84, 0, 1.75, 0xc9c7c1],
    ['L', 0.3, 11.6, 3.85, 5.15, 1.5, 1.62, 0x7d7f82], ['X', -1.5, 1.8, 3.85, 5.14, 1.45, 1.57, 0x7d7f82],
    ['X', 17.2, 19.33, 5.6, 21.4, 0, 0.3, GREY], ['S', -0.3, 1.7, 5.6, 21.39, 0, 0.3, GREY], ['X', 0, 0.5, 5.6, 20.4, 0, 0.3, GREY], ['L', 6, 10.1, 5.6, 20.41, 0, 0.3, 0x8b8883],
    ...up(6, 5.6, 2.95, (y) => [['X', 0.5, 17.2, y - 0.2, y, 0, 1.25, SLAB], ['S', 1.7, 8.8, y - 0.2, y, 0, 1.35, SLAB]]),
    ...up(5, 5.6, 2.95, (y) => [...bays.slice(1, 5).map((u) => ['X', u - 0.05, u + 0.05, y, y + 1.9, 0, 1.1, 0xc7c4bd]), ['L', 1.5, 4.2, y - 0.15, y + 0.12, 0, 0.9, 0xd0cdc5]]),
    ...bays.map((u) => ['X', u - 0.03, u + 0.03, 5.6, 22.1, 1.14, 1.2, IRON]), ...[1.8, 5.2, 8.7].map((u) => ['S', u - 0.03, u + 0.03, 5.6, 20.2, 1.24, 1.3, IRON]),
    ['X', 0.3, 17.3, 22.1, 22.3, -5, 1.4, 0x3b3632],
  ],
  rails: up(5, 5.6, 2.95, (y) => [['X', 0.6, 17.1, y, 1, 1.18, 'bars', IRON], ['S', 1.8, 8.75, y, 1, 1.28, 'bars', IRON], ['L', 1.55, 4.15, y + 0.12, 0.9, 0.85, 'bars', 0xd8d5cd]]).concat([['X', 0.6, 17.1, 20.35, 1, 1.18, 'bars', IRON], ['S', 1.8, 8.7, -0.1, 1, 3.8, 'bars', 0x272c26]]),
  boards: [['L', 0.4, 11.5, 3.88, 5.12, 1.65, 'sign', 0.35], ['X', -1.45, 1.75, 3.88, 5.12, 1.6, 'slats'], ['X', 17.6, 18.9, 12, 18.6, 0.33, 'hotel', 0.05], ['X', 17.5, 19, 18.9, 20.5, 0.33, 'crest', 0.05], ['S', 0.1, 1.3, 7.6, 20.4, 0.33, 'fix', 0.05]],
  pictures: { sign: [666, 76, louvre('HOTEL @ SYNGROU FIX')], slats: [96, 76, louvre('')], hotel: down('HOTEL', 65, 330, '#6f6d69'), fix: down('SYNGROU FIX', 54, 580, '#6f6d69'), crest: plate(60, 65, '#6f6d69', [['S', 0.5, 'brush', 60, GOLD]]) },
  street: [['pine', 'S', 5.55, 3.05, 1.6], ['planter', 'S', 1.6, 0.6], ['planter', 'S', 6.9, 0.6]],
  glows: [['L', 4, 1.2, 3, 2.4, 1.9, 1.1], ['S', 4.4, 1.2, 3.4, 2.8, 1.9, 1.1]],
};

const SPAN = 0x77726c, PALE = 0xd2cfc8, SAND = 0xaaa08c, FASCIA = 0xb8b1a6;
/** The curtain wall of one front: rows of glass, white bars between them. */
const glass = (f, len, n) => up(6, 5.2, 3.3, (y) => [[f, 0.1, len - 0.1, y + 1.05, y + 3.1, 0.04, BIG, OFFICE, n]]);
const bars = (f, len, n) => [...Array.from({ length: n + 1 }, (_, k) => [f, 0.02 + ((len - 0.1) * k) / n, 0.08 + ((len - 0.1) * k) / n, 5.2, 25, 0, 0.1, PALE]), ...up(6, 5.2, 3.3, (y) => [[f, 0, len, y + 0.98, y + 1.05, 0, 0.12, PALE]])];
const scrawl = (seed) => (g, w, h) => {
  ground(g, w, h, '#c9c4ba'); const r = dice(seed); (g.lineWidth = 3);
  for (let k = 0; k < 14; k++) { (g.strokeStyle = ['#23211f', '#4d4a58', '#b59a3a'][k % 3]), g.beginPath(); let x = w * (0.1 + 0.5 * r()), y = h * (0.2 + 0.7 * r()); g.moveTo(x, y); for (let j = 0; j < 7; j++) g.quadraticCurveTo(x + 20 * r() - 5, y - 24 * r() + 10, (x += 7), y + 16 * r() - 8); g.stroke(); }
};
/** The sky in the panes towards the avenue: by day they are pale there, and no room is seen behind them. */
function sky(g, w, h) {
  const r = dice(31), n = 22, b = w / n;
  for (let k = 0; k < n; k++) { const f = g.createLinearGradient(k * b, 0, k * b + b, h), c = r(); f.addColorStop(0, c < 0.12 ? '#2b2f33' : c < 0.55 ? '#b4c0c6' : '#94a5af'), f.addColorStop(1, c < 0.12 ? '#1c1f22' : c < 0.55 ? '#8d9da6' : '#c3cac9'), (g.fillStyle = f), g.fillRect(k * b, 0, b, h), (g.fillStyle = '#d2cfc8'), g.fillRect(k * b, 0, 2, h); }
}
const cellar = (tail) => (g, w, h) => { ground(g, w, h, '#b8b1a6'), says(g, 'Cellier', tail ? w * 0.22 : w * 0.5, h * 0.5, tail ? w * 0.34 : w * 0.8, 'brush', h * 0.85, '#a81d2c'); if (tail) says(g, 'wine • spirits • gifts', w * 0.7, h * 0.55, w * 0.5, 'plain', h * 0.38, '#a81d2c'); };
function arch(g, w, h) {
  ground(g, w, h, '#1b1a1a'), (g.fillStyle = '#2d2b2a'), g.fillRect(w * 0.62, h * 0.08, w * 0.34, h * 0.9);
  const door = (x, a, top, col) => ((g.fillStyle = col), g.beginPath(), g.moveTo(x, h * 0.96), g.lineTo(x, top + a / 2), g.arc(x + a / 2, top + a / 2, a / 2, Math.PI, 0), g.lineTo(x + a, h * 0.96), g.fill());
  door(w * 0.05, w * 0.52, h * 0.16, '#c9a45c'), door(w * 0.09, w * 0.44, h * 0.19, '#e9dcc0'); const r = dice(9);
  for (let k = 0; k < 26; k++) (g.fillStyle = ['#a4562f', '#7b8a5b', '#c08a3a', '#8a3b3b'][k % 4]), g.beginPath(), g.arc(w * (0.14 + 0.34 * r()), h * (0.34 + 0.56 * r()), 4 + 5 * r(), 0, 7), g.fill();
  (g.fillStyle = '#e8e5de'), g.fillRect(w * 0.72, h * 0.42, w * 0.13, h * 0.09);
}
function whisky(g, w, h) {
  ground(g, w, h, '#c98a1e'); const f = g.createLinearGradient(0, 0, w, 0); f.addColorStop(0, '#6b3d12'), f.addColorStop(0.5, '#e0a02a'), f.addColorStop(1, '#7a2e14'), (g.fillStyle = f), g.fillRect(8, 8, w - 16, h * 0.8);
  (g.fillStyle = '#1d1512'), g.fillRect(w * 0.14, h * 0.1, w * 0.26, h * 0.66), (g.fillStyle = '#f0b93a'); for (let k = 0; k < 9; k++) g.fillRect(w * 0.18, h * (0.13 + 0.07 * k), w * 0.18, 5);
  (g.fillStyle = '#a63a1c'), g.fillRect(w * 0.5, h * 0.12, w * 0.32, h * 0.42), (g.strokeStyle = '#ffd934'), (g.lineWidth = 11), g.beginPath(), g.moveTo(w * 0.5, h * 0.8), g.lineTo(w * 0.92, h * 0.5), g.stroke(), (g.fillStyle = '#c4581d'), g.fillRect(0, h * 0.84, w, h * 0.16);
}
function posters(g, w, h) {
  ground(g, w, h, '#2b2a2a'); const r = dice(21); for (const x of [0.03, 0.52]) { (g.fillStyle = '#8c7359'), g.fillRect(w * x, h * 0.06, w * 0.45, h * 0.88); for (let k = 0; k < 16; k++) (g.fillStyle = ['#b3573c', '#c9ad7c', '#6d7a4c', '#59392f'][k % 4]), g.beginPath(), g.ellipse(w * (x + 0.06 + 0.33 * r()), h * (0.16 + 0.68 * r()), 16, 11, r() * 3, 0, 7), g.fill(); }
}
const PILLARS = [[0, 1.1], [5.3, 6.5], [13.2, 14.4], [21.55, 22.75]];
const office = {
  name: 'syggrou-christou office', at: AT, seed: 27796, levels: 7, gf: 5.2, fh: 3.3, back: 0, first: 1, paint: SPAN, slab: [0.2, SPAN],
  ring: [[-14.24, -7.35, 1], [-16.2, -5.5, 1], [-12.8, -2, 1], [-29.4, 13.6, 2], [-40.9, -4.4, 1], [-24, -17.1, 1]],
  frames: { P: { wall: 0 }, B: { wall: 1 }, F: { wall: 2 }, G: { wall: 3 }, R: { wall: 4 }, C: { wall: 5 }, A: { wall: 2, from: [0, -4.88], to: [22.78, -4.88] }, end: { wall: 2, from: [0, 0], to: [0, -4.88] } },
  storeys: { 0: [[2.695, 'blind']], 1: [[4.88, 'blind']], 2: [[22.78, 'blind']], 3: [[21.36, 'blind']], 4: [[21.14, 'blind']], 5: [[13.796, 'blind']] },
  plain: [['P', 0, null, -0.8, 5.2, 0, 0x5b5650], ['A', 0, null, -0.8, 5.2, 0, 0x4f4b47], ['end', 0, null, -0.8, 5.2, 0, 0x9c968c], ['C', 0, null, -0.8, 5.2, 0, 0x5b5650], ['R', 0, null, -0.8, 5.2, 0, 0x6a645c], ['G', 0, 16.4, -0.8, 5.2, 0, SPAN]],
  panes: [
    ...glass('F', 22.78, 11), ...glass('C', 13.796, 7), ...glass('P', 2.695, 2), ...glass('R', 21.14, 10),
    ['A', 0.2, 22.6, 4, 5, 0.04, BIG, OFFICE, 11], ['C', 0.1, 13.6, 4, 5.1, 0.04, BIG, OFFICE, 7], ['P', 0.1, 2.6, 4, 5.1, 0.04, BIG, OFFICE, 1],
    ['A', 0.4, 4.6, 0.1, 3.1, 0.04, BIG, SMALL, 2], ['A', 5, 7.8, 0.1, 3.1, 0.04, BIG, MARKET], ['A', 11.3, 14, 0.1, 3.1, 0.04, BIG, MARKET], ['A', 17.2, 19.2, 0, 3.1, 0.04, SHOP, CAFE],
    ['R', 1, 8, 0.2, 3.4, 0.04, BIG, SMALL, 3], ['R', 9, 10.6, 0, 2.8, 0.04, DOOR], ['R', 11.6, 20, 0.2, 3.4, 0.04, BIG, OFFICE, 4],
  ],
  boxes: [
    ...bars('F', 22.78, 11), ...bars('C', 13.796, 7), ...bars('P', 2.695, 2), ...bars('R', 21.14, 10),
    ['B', 0, 4.88, 5.2, 25, 0, 0.05, SAND], ...up(6, 5.2, 3.3, (y) => [['B', 0, 4.88, y + 3.25, y + 3.3, 0.05, 0.065, 0x8d816b]]), ['B', 3.9, 4.7, 6.2, 6.9, 0.05, 0.5, 0xc9c6bd],
    ...PILLARS.map(([a, z]) => ['F', a, z, -0.8, 5.2, -1, -0.02, 0xc9c4ba]),
    ['A', 0, 22.78, 3.2, 3.95, 0, 0.25, FASCIA], ['P', -0.02, 2.95, 3.21, 3.94, 0, 0.26, FASCIA], ['C', -0.25, 13.7, 3.2, 3.95, 0, 0.25, FASCIA],
    ['A', 21, 22.78, 0, 3.2, 0, 0.05, 0x93a69d],
  ],
  floors: [['F', [[0, 0], [22.78, 0], [22.78, -4.9], [0, -4.9]], 5.18, false, 0xa79d8f]],
  boards: [
    ['A', 19.3, 21, 0, 3.15, 0.06, 'arch', 0.3], ['A', 19.4, 21, 3.24, 3.92, 0.28, 'cellier', 0.35], ['P', 0.5, 2.5, 0.1, 3.1, 0.06, 'whisky', 0.6], ['C', 0.1, 6.1, 3.24, 3.92, 0.28, 'long', 0.35],
    ['C', 0.2, 6.6, 0, 3.15, 0.06, 'shutter'], ['C', 7, 9.2, 3.24, 3.92, 0.28, 'orange', 0.2], ['C', 7, 9.2, 0, 3.1, 0.06, 'dim'], ['C', 9.8, 13.4, 0, 3.15, 0.06, 'dim'],
    ['A', 8.2, 11, 0.1, 3.1, 0.06, 'posters', 0.1], ['A', 14.3, 17, 0.1, 3.1, 0.06, 'posters', 0.1], ...[6, 10.6, 15.4].map((u) => ['A', u, u + 1.5, 3.24, 3.92, 0.28, 'fresh', 0.2]), ['A', 17.6, 18.8, 3.3, 3.8, 0.28, 'cafe', 0.9],
    ...PILLARS.slice(1).map(([a, z], k) => ['F', a + 0.03, z - 0.03, 0, 2.3, 0.01, k % 2 ? 'scrawl' : 'scribble']), ['B', 0.1, 0.95, 0, 2.3, 0.02, 'scribble'],
    ...[0, 1, 3, 4, 5].map((k) => ['F', 0.1, 22.68, 6.25 + 3.3 * k, 8.3 + 3.3 * k, 0.07, 'sky']), ['F', 21.65, 22.65, 3, 3.4, 0.02, 'plaque'], ['B', 0.05, 0.98, 3, 3.4, 0.03, 'plaque2'],
  ],
  pictures: {
    sky: [660, 60, sky], arch: [190, 350, arch], cellier: [170, 72, cellar(false)], long: [600, 68, cellar(true)], whisky: [200, 300, whisky], shutter: [200, 100, roller('#93a69d', '#7d9087')], dim: [120, 100, roller('#5a5753', '#403e3b')], orange: plate(110, 34, '#d9652a', []),
    posters: [280, 300, posters], fresh: plate(150, 68, '#b8b1a6', [['fresh', 0.5, 'plain', 56, '#5a4a63']]), cafe: plate(120, 50, '#2a1c1b', [['cafe', 0.5, 'plain', 42, '#ff4a3c']]), scrawl: [114, 230, scrawl(5)], scribble: [114, 230, scrawl(77)],
    plaque: plate(120, 48, '#1f4f8f', [['ΛΕΩΦΟΡΟΣ', 0.28, 'plain', 15, '#e8edf2'], ['ΑΝΔΡΕΑ ΣΥΓΓΡΟΥ', 0.7, 'plain', 15, '#e8edf2']]), plaque2: plate(120, 48, '#1f4f8f', [['ΧΡΗΣΤΟΥ', 0.28, 'plain', 15, '#e8edf2'], ['ΒΥΖΑΝΤΙΟΥ', 0.7, 'plain', 15, '#e8edf2']]),
  },
  rails: [['F', 6.5, 24, -0.1, 0.95, 4.8, 'bars', 0x3a2f2c]],
  street: [['clear', 'F', 1.8, 4.6, 1.8, 'tree']],
  glows: [['A', 20, 1.2, 3, 2.4, 1.9, 1.2], ['A', 12.5, 1.2, 3.4, 2.6, 1.9, 1], ['P', 1.4, 1.2, 2.6, 2, 1.9, 1.2]],
};

const RED = 0x8c1820, STONE = 0xa9a294;
/** The café's sign: a figure with a hat over its name. */
function hat(g, w, h) {
  ground(g, w, h, '#a8202a'), (g.fillStyle = '#ece9e2'), g.beginPath(), g.moveTo(3, h - 3), g.quadraticCurveTo(w * 0.1, 4, w / 2, 3), g.quadraticCurveTo(w * 0.9, 4, w - 3, h - 3), g.fill();
  (g.fillStyle = '#1a1919'), g.fillRect(w * 0.34, h * 0.08, w * 0.32, h * 0.16), g.fillRect(w * 0.24, h * 0.23, w * 0.52, h * 0.05), g.beginPath(), g.moveTo(w * 0.12, h * 0.76), g.lineTo(w * 0.36, h * 0.46), g.lineTo(w * 0.5, h * 0.62), g.lineTo(w * 0.64, h * 0.46), g.lineTo(w * 0.88, h * 0.76), g.fill(), says(g, 'IL TOTO', w / 2, h * 0.88, w * 0.8, 'plain', h * 0.14, '#1a1919', 800);
}
const toto = {
  name: 'syggrou-christou toto', at: AT, seed: 27794, levels: 6, gf: 5.3, fh: 2.95, back: 0, first: 1, sun: true, paint: 0xc2b59b, slab: [0.2, 0xb5ab97], flats: { rail: 'bars', iron: 0x8d877b, cloth: 0xc58a45 },
  ring: [[-9.1, -30.4, 1], [-0.4, -36.2, 0], [11.65, -23.75, 1], [4.4, -16.4, 0]],
  frames: { V: { wall: 0 }, T: { wall: 2 } },
  storeys: { 0: [[2.6, 'blind'], [9.4, 'flats'], [10.456, 'blind']], 2: [[1.4, 'blind'], [8, 'flats'], [10.324, 'blind']] },
  plain: [['T', 0, 5, -0.8, 5.3, 0, 0xd6d4ce], ['T', 5, null, -0.8, 5.3, 0, 0x57493f], ['V', 0, null, -0.8, 5.3, 0, 0x8b867c, 0.4]],
  panes: [
    ['T', 1.5, 4.3, 0.2, 2.8, 0.04, BIG, SMALL], ['T', 5.2, 8.6, 0, 3, 0.04, BIG, CAFE, 2],
    ['V', 0.3, 1.7, 0, 2.7, 0.04, DOOR], ['V', 2.7, 5, 0, 2.6, 0.04, SHOP, CAFE], ['V', 5.5, 7, 0, 2.7, 0.04, DOOR], ['V', 2.9, 4.8, 3.85, 4.75, 0.04, BIG, OFFICE, 3], ['V', 5.5, 7, 3.4, 4.6, 0.04, BIG, OFFICE, 2], ['V', 7.5, 9.5, 3.2, 4.6, 0.04, BIG, OFFICE, 2],
  ],
  boxes: [['T', 0, 10.3, 5.08, 5.3, 0, 1.5, STONE], ['V', 0, 10.45, 5.08, 5.3, 0, 1.6, STONE], ...[[2.15, 2.6], [5.05, 5.4], [7.05, 7.4], [9.7, 10.3]].map(([a, z]) => ['V', a, z, -0.8, 5.05, 0, 0.12, STONE]), ['V', 7.45, 8.45, 0, 2.9, 0, 0.06, 0x7fc0ae], ['V', 8.5, 9.6, 0, 2.9, 0, 0.06, 0x86c8b6]],
  cloths: [['T', 5.2, 10.1, 4.8, 1.4, 1, RED], ['T', 4.9, 10.2, 3.6, 2.3, 0.5, RED], ['V', 2.5, 5.2, 3.6, 1.2, 0.8, RED]],
  boards: [['T', 6.9, 8, 4.3, 5.7, 1.62, 'hat', 0.3], ['T', 8.75, 9.25, 0.3, 2.9, 0.08, 'name', 0.2], ['T', 9.3, 10.2, 0, 3, 0.06, 'mural'], ['V', 2.15, 2.6, 0.3, 2.7, 0.15, 'name', 0.2]],
  pictures: {
    hat: [120, 153, hat], name: [50, 260, (g, w, h) => { ground(g, w, h, '#1a1919'), g.save(), g.translate(w / 2, h / 2), g.rotate(-Math.PI / 2), says(g, 'IL TOTO', 0, 2, h * 0.9, 'plain', w * 0.8, '#ece9e2', 800), g.restore(); }],
    mural: [90, 300, (g, w, h) => { ground(g, w, h, '#d98a2b'); for (const [x, y, r, c] of [[0.2, 0.2, 40, '#2f8f9a'], [0.8, 0.45, 46, '#b8372c'], [0.25, 0.7, 44, '#2f8f9a'], [0.7, 0.92, 34, '#e8b84a']]) (g.fillStyle = c), g.beginPath(), g.ellipse(w * x, h * y, r, r * 1.3, 0.5, 0, 7), g.fill(); }],
  },
  rails: [['T', 0.2, 3.6, -0.1, 0.95, 3.8, 'bars', 0x3a3431], ['T', 8.4, 10.3, -0.1, 0.95, 3.8, 'bars', 0x3a3431]],
  street: [['orange', 'T', 4.6, 3.1, 1], ['planter', 'T', 0.8, 0.5]],
  glows: [['T', 7.4, 1.2, 3.4, 2.8, 1.9, 1.2], ['V', 3.9, 1.2, 2.6, 2.4, 1.8, 1.1]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '14_32': { 27792: hotel, 27796: office, 27794: toto } };
