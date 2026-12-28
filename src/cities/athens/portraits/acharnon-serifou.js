// Αχαρνών with Σερίφου. Measured on Mapillary 354625303392169, 407123287445375, 123292040303819, 389034282857146, 931308074212016, 989142311728303, 3624093337817477, 697938998187876, 1187680918705854, 139636605281211 (all February 2022).
// Most of these photographs lie about 4.5 m too far south on the map: every u here is already moved back, so it differs from what the straightened fronts show.
import { BIG, DOOR, OFFICE, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [-464, -3813];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const box = (g, x, y, w, h, col) => ((g.fillStyle = col), g.fillRect(x, y, w, h));
const roller = (col, dark) => (g, w, h) => { ground(g, w, h, col); for (let y = 3; y < h; y += 7) box(g, 0, y, w, 2, dark); };
/** Shelves full of small things behind glass, from `top` down. */
const shelves = (back, cols, rows, top, seed, bars) => (g, w, h) => {
  ground(g, w, h, back); const r = dice(seed), a = (h * (0.97 - top)) / rows;
  // the same few colours muted and in groups: strewn at random they looked like a bookshop
  for (let k = 0; k < rows; k++) {
    const y = h * top + a * k; box(g, 0, y + a * 0.9, w, 2, 'rgba(200,200,195,.45)');
    for (let x = 3; x < w - 8;) { const col = cols[Math.floor(r() * cols.length)], n = 3 + Math.floor(5 * r()), b = 3 + 3 * r(), t = a * (0.25 + 0.4 * r()); for (let i = 0; i < n && x < w - 6; i++, x += b + 1.5) box(g, x, y + a * 0.9 - t, b, t, col), box(g, x + b * 0.25, y + a * 0.9 - t - 3, b * 0.5, 3, '#8d8a86'); x += 3 + 9 * r(); }
  }
  const f = g.createLinearGradient(0, 0, w, h); f.addColorStop(0, 'rgba(30,34,38,.25)'), f.addColorStop(0.5, 'rgba(150,170,180,.22)'), f.addColorStop(1, 'rgba(20,22,26,.55)'), (g.fillStyle = f), g.fillRect(0, h * 0.06, w, h);
  for (let k = 0; k < 4; k++) box(g, w * (0.12 + 0.24 * k), h * 0.05, w * 0.1, 4, '#fff6dc');
  for (let k = 0; k <= bars; k++) box(g, (w * k) / bars - 3, 0, 6, h, '#c9ccca');
};
const scrawl = (g, x, y, s, col, seed, fat = 3) => { const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = fat), g.beginPath(), g.moveTo(x, y); for (let k = 1; k < 8; k++) g.quadraticCurveTo(x + s * (k - 0.5) * 0.3, y + s * (r() - 0.5) * 1.6, x + s * k * 0.3, y + s * (r() - 0.5) * 0.7); g.stroke(); };

function fruit(g, w, h) {
  ground(g, w, h, '#2c2a24'), box(g, 0, h * 0.05, w, h * 0.35, '#d9dcd2'); const r = dice(9), c = ['#e08a1e', '#6f9e34', '#d8c63a', '#b8322a', '#4d7f2c', '#e6b04a', '#8fb84a', '#d9621f'];
  for (let k = 0; k < 5; k++) box(g, w * (0.06 + 0.2 * k), h * 0.08, w * 0.08, 4, '#fffbe6');
  for (let row = 0; row < 5; row++) for (let k = 0; k < 6; k++) { const x = (w * k) / 6, y = h * (0.36 + 0.125 * row); box(g, x + 1, y + h * 0.07, w / 6 - 2, h * 0.045, row % 2 ? '#3a5f3c' : '#7a5a36'), (g.fillStyle = c[Math.floor(r() * 8)]); for (let i = 0; i < 9; i++) g.beginPath(), g.arc(x + (w / 6) * (0.12 + 0.095 * i), y + h * (0.03 + 0.045 * r()), 6, 0, 7), g.fill(); }
}
/** The brown frame with ears of the doughnut shop. */
const nanouMark = (g, x, y, a) => { (g.fillStyle = '#4a2a22'), g.beginPath(), g.ellipse(x, y, a * 0.3, a * 0.2, 0, 0, 7), g.fill(), box(g, x - a * 0.5, y - a * 0.12, a, a * 0.24, '#4a2a22'), (g.strokeStyle = '#c98a72'), (g.lineWidth = 2), g.strokeRect(x - a * 0.46, y - a * 0.09, a * 0.92, a * 0.18), says(g, 'NANOU', x, y + 1, a * 0.86, 'slab', a * 0.2, '#f3ece4'); };
function donuts(g, w, h) {
  ground(g, w, h, '#24282a'), box(g, 8, 8, w - 16, h - 16, '#39423f'), box(g, w * 0.44, 0, 6, h, '#b9bcba');
  nanouMark(g, w * 0.72, h * 0.18, w * 0.44); ['ΦΡΕΣΚΑ', 'ΑΥΘΕΝΤΙΚΑ', 'ΕΛΛΗΝΙΚΑ', 'DONUTS'].forEach((t, k) => says(g, t, w * 0.72, h * (0.33 + 0.055 * k), w * 0.42, 'plain', h * 0.05, '#f1efe9'));
  box(g, w * 0.5, h * 0.6, w * 0.44, h * 0.33, '#f2eee6'), (g.strokeStyle = '#b9763a'), (g.lineWidth = 17), g.beginPath(), g.arc(w * 0.72, h * 0.765, w * 0.12, 0, 7), g.stroke();
  box(g, w * 0.06, h * 0.6, w * 0.34, h * 0.3, '#6a6f6c');
}
const board = (back, edge, draw) => (g, w, h) => { ground(g, w, h, edge), box(g, 3, 3, w - 6, h - 6, back), draw(g, w, h); };

const GREEN = 0x1f7a5c, TEAL = 0x17967c, GREY = 0xa79f92, MARBLE = 0xc9c5bc;
const CORNER = 15.66;
const nanou = {
  name: 'acharnon-serifou nanou', at: AT, seed: 17593, levels: 6, gf: 4.1, fh: 3.05, back: 1, first: 1, sun: true, paint: GREY, slab: [0.2, 0xb5afa3], worn: 0.35,
  ring: [[-18.1, 20.4, 0], [-25.4, 21, 2], [-25.5, 17.8, 2], [-24.1, 17.8, 2], [-24.1, 14.5, 2], [-27.5, 14.5, 0], [-27.6, 3.6, 1], [-12.8, 4.1, 1], [-11.4, 19.7, 0]],
  frames: { S: { wall: 6 }, E: { wall: 7 }, south: { wall: 7, from: [15.1, 0.15], to: [15.1, 1.75] }, north: { wall: 7, from: [15.32, 1.75], to: [15.32, 0.15] } },
  flats: { rail: 'bars', iron: 0xa29c92, cloth: false },
  storeys: { 6: [[0.4, 'blind'], [5.4, 'flats'], [9, 'blind', { tint: 0xb9a78c }], [14.4, 'flats'], [14.81, 'blind']], 7: [[0.3, 'blind'], [5.4, 'flats'], [10.4, 'flats'], [15.3, 'flats'], [CORNER, 'blind']] },
  plain: [['E', 0, null, -0.8, 4.1, 0, 0x8d877c], ['S', 0, null, -0.8, 4.1, 0, 0xb7ac98, 0.4]],
  panes: [['S', 8.6, 10, 0, 2.6, 0.05, DOOR], ['S', 2.2, 5.6, 0.7, 2.8, 0.05, BIG, SMALL, 2]],
  boxes: [
    ['E', 14.7, CORNER, -0.8, 3.5, 0, 0.1, MARBLE], ['S', 0, 1.1, -0.8, 3.5, 0, 0.1, MARBLE], ['E', 7.05, 7.4, -0.8, 3.7, 0, 0.14, 0xb1aba0], ['E', 4.1, 4.5, -0.8, 3.7, 0, 0.14, 0xb1aba0], ['E', 11.75, 12.2, -0.8, 3.2, 0, 0.1, MARBLE],
    ['E', 15.12, 15.3, 3.0, 4.0, 0.15, 1.75, 0xa3242c], ['E', 12.2, 12.55, 3.05, 3.9, 0, 0.12, 0xb0672c], ['E', 14.7, 15.05, 3.05, 3.9, 0, 0.12, 0xb0672c],
    ['E', 11.3, 12.1, 3.2, 3.8, 0, 0.35, 0xc9c8c2], ['E', 4.5, 7, 0, 0.7, 0.1, 0.7, 0x5e4a35], ['E', 0.4, 4, 0, 0.7, 0.1, 0.8, 0x47553d],
  ],
  cloths: [['E', 0.4, 5.2, 6.95, 2, 1.5, 0xa9a69e], ['E', 6.7, 10.2, 6.95, 2, 1.5, GREEN], ['E', 10.7, 15.1, 6.95, 2, 1.5, GREEN], ['S', 0.6, 5.2, 6.95, 2, 1.4, GREEN], ['E', 0.4, 5.2, 13.05, 1.7, 1.2, TEAL], ['E', 10.7, 15.1, 16.1, 1.5, 1.3, 0xc6c4bd], ['S', 9.4, 14, 10, 1.7, 1.2, 0xc77b3c], ['E', 7.6, 9.6, 3.7, 0.7, 0.9, 0xb9b5aa]],
  boards: [['E', 0.3, 4.05, 0.1, 3, 0.07, 'fruit', 0.5], ['E', 0.2, 4.05, 3.05, 3.7, 0.16, 'market', 0.4], ['E', 4.55, 7, 0.1, 3, 0.07, 'fruit', 0.5], ['E', 4.45, 7.05, 3.05, 3.85, 0.16, 'meat', 0.5],
    ['E', 7.45, 9.6, 0.05, 2.7, 0.07, 'things', 0.25], ['E', 9.7, 11.7, 0.1, 2.75, 0.07, 'fruit', 0.5], ['E', 9.65, 11.75, 2.75, 3.25, 0.12, 'psilika', 0.4],
    ['E', 12.25, 14.65, 0.05, 3, 0.07, 'donuts', 0.3], ['E', 12.55, 14.7, 3.05, 3.95, 0.12, 'mark', 0.2], ['south', 0.03, 1.57, 3.05, 3.95, 0.03, 'side', 0.2], ['north', 0.03, 1.57, 3.05, 3.95, 0.03, 'side', 0.2], ['E', 14.75, 15.6, 1.2, 2.6, 0.12, 'tag']],
  pictures: {
    fruit: [300, 230, fruit], donuts: [230, 280, donuts], things: [180, 230, shelves('#4a4b49', ['#b4b0a5', '#7d8c96', '#a5584a', '#d3cdbd', '#5b6c5c'], 7, 0.12, 5, 3)],
    market: [340, 58, board('#123f31', '#23c06a', (g, w, h) => { says(g, 'ΕΛΛΗΝΙΚΑ', w * 0.22, h * 0.54, w * 0.38, 'plain', h * 0.52, '#e9efe8'), says(g, 'ΦΡΟΥΤΑ', w * 0.6, h * 0.54, w * 0.3, 'plain', h * 0.56, '#54e08c'), says(g, 'MARKET', w * 0.87, h * 0.56, w * 0.2, 'plain', h * 0.34, '#e8574c'); })],
    meat: [250, 77, board('#efb81c', '#c98f12', (g, w, h) => { says(g, 'ΚΡΕΟΠΩΛΕΙΟ', w * 0.42, h * 0.26, w * 0.74, 'plain', h * 0.32, '#a3281e'), box(g, w * 0.06, h * 0.5, w * 0.36, h * 0.36, '#3b2a18'), scrawl(g, w * 0.46, h * 0.68, 60, '#3b2a18', 7, 3), (g.fillStyle = '#5b2f1c'), g.beginPath(), g.ellipse(w * 0.86, h * 0.6, 20, 12, 0, 0, 7), g.fill(); })],
    psilika: plate(200, 48, '#9c1f4a', [['ΨΙΛΙΚΑ', 0.54, 'slab', 36, '#f2e3e8']]), mark: [215, 90, (g, w, h) => { ground(g, w, h, '#dedbd4'), nanouMark(g, w / 2, h / 2, w * 0.62); }],
    side: [160, 94, board('#8d8a86', '#a3242c', (g, w, h) => nanouMark(g, w / 2, h / 2, w * 0.84))], tag: [80, 130, (g, w, h) => { ground(g, w, h, '#c9c5bc'), box(g, 14, 4, 50, 22, '#23356e'), scrawl(g, 8, 60, 28, '#33343a', 3), scrawl(g, 10, 95, 27, '#33343a', 8); }],
  },
  glows: [['E', 2.2, 1.3, 3, 2.6, 1.9, 1.4], ['E', 5.8, 1.3, 2.4, 2.4, 1.9, 1.4], ['E', 10.7, 1.2, 2.2, 2, 1.8, 1.2]],
  // The pavements of the game are wider than the real ones (4 to 5 m): the row keeps to the kerb, not to the metres measured from the wall.
  street: [['clear', 'E', 10.5, 8.6, 2, 'tree'], ...[-10.4, -5.3, 0.5, 7.1, 13.5].map((u) => ['mulberry', 'E', u, 8.7, 1.5])],
};

const BLUE = 0x6d9fc0;
function sofia(g, w, h) { // the second letter has fallen off the real sign too
  ground(g, w, h, '#0e0e10'); const s = h * 0.72; (g.strokeStyle = '#4a4a48'), (g.lineWidth = 2), g.strokeRect(2, 2, w * 0.53, h - 4), g.strokeRect(w * 0.545, 2, w * 0.45, h - 4);
  [['K', 0.08], ['F', 0.31], ['E', 0.41], ['S', 0.61], ['O', 0.7], ['F', 0.79], ['I', 0.86], ['A', 0.94]].forEach(([t, x]) => says(g, t, w * x, h * 0.54, w * 0.1, 'slab', s, '#b9b6ae'));
}
const emblem = (g, w, h) => { ground(g, w, h, '#20272b'), (g.fillStyle = '#3f86b5'), g.beginPath(), g.moveTo(0, h * 0.98), g.lineTo(w / 2, h * 0.2), g.lineTo(w, h * 0.98), g.fill(), says(g, 'Beauty', w / 2, h * 0.24, w * 0.8, 'plain', h * 0.34, '#d9c04a', 800), says(g, 'Stores', w / 2, h * 0.54, w * 0.6, 'plain', h * 0.28, '#d9c04a', 800), says(g, 'ΚΑΛΛΥΝΤΙΚΑ', w / 2, h * 0.84, w * 0.78, 'plain', h * 0.2, '#c04a63', 800); };
const COSMETICS = ['#c2324a', '#e6dfe2', '#d98aa8', '#3b6f9a', '#e3c25a', '#7a3b5f', '#efefec', '#2f8a86'];
const beauty = {
  name: 'acharnon-serifou beauty', at: AT, seed: 16739, levels: 6, gf: 4.6, fh: 3, back: 1, first: 1, sun: true, paint: 0xcfc8ba, slab: [0.26, 0xdedad0],
  ring: [[16.3, -0.1, 1], [44.1, 6.8, 0], [41.6, 20.4, 2], [40.6, 19.9, 2], [40.1, 20.9, 2], [31.5, 18.8, 2], [32.1, 16.3, 2], [30, 16, 2], [30, 15.3, 2], [27.7, 14.8, 0], [13.6, 13.7, 0], [13.6, 12.3, 2], [12.8, 12.3, 1], [12.5, 2.3, 1]],
  frames: { S: { wall: 0 }, A: { wall: 12 }, C: { wall: 13 } },
  flats: { rail: 'bars', iron: 0x8b8274, cloth: false },
  storeys: { 0: [[0.6, 'blind'], [7.4, 'flats'], [14.4, 'flats'], [21.4, 'flats'], [28.3, 'flats'], [28.64, 'blind']], 12: [[0.2, 'blind'], [5, 'flats'], [9.8, 'flats'], [10, 'blind']], 13: [[4.49, 'flats']] },
  plain: [['S', 0, 22.4, -0.8, 4.6, 0, 0x8d8474, 0.4], ['S', 22.4, null, -0.8, 4.6, 0, BLUE], ['A', 0, null, -0.8, 4.6, 0, BLUE], ['C', 0, null, -0.8, 4.6, 0, BLUE]],
  panes: [['S', 18.5, 20.4, 0, 2.6, 0.05, DOOR], ['S', 18.4, 20.5, 3, 4.1, 0.05, WINDOW, 0, 3], ['S', 5, 6.6, 1, 2.6, 0.05, WINDOW, 0, 1, 1], ['S', 1.2, 2.8, 1, 2.6, 0.05, WINDOW, 0, 1, 1]],
  boxes: [
    ...[0, 4.1, 7, 9.55].map((u) => ['A', u, u + 0.43, -0.8, 3.85, 0, 0.16, 0x86b4d0]), ['C', 0, 0.4, -0.8, 3.85, 0, 0.16, 0x86b4d0], ['C', 4.09, 4.49, -0.8, 3.85, 0, 0.16, 0x86b4d0], ['S', 26, 26.3, -0.8, 3.85, 0, 0.16, 0x86b4d0], ['S', 28.3, 28.64, -0.8, 3.85, 0, 0.16, 0x86b4d0], ['S', 22.4, 22.7, -0.8, 4, 0, 0.16, 0x86b4d0],
    ['A', 0, 9.98, 3.85, 4.4, 0, 0.7, 0x1f62a0], ['C', 0, 4.49, 3.86, 4.39, 0, 0.7, 0x1f62a0], ['S', 11.7, 18.1, 2.65, 3.15, 0, 0.14, 0x8f8676], ['S', 17.9, 18.35, -0.8, 4.3, 0, 0.16, 0xa59b89], ['S', 11.6, 11.95, -0.8, 4.3, 0, 0.16, 0xa59b89],
    // two telephone booths back to back with the kerb
    ...[4.1, 4.9].flatMap((u) => [['A', u, u + 0.68, 0.75, 1.95, 5.6, 6.1, 0xd9bd1e], ['A', u + 0.24, u + 0.44, -0.1, 0.75, 5.75, 5.95, 0xc4a81a], ['A', u + 0.12, u + 0.56, 0.9, 1.6, 6.1, 6.12, 0x2f4a78]]),
  ],
  cloths: [['A', 0.4, 4.8, 7.5, 1.9, 1.5, 0xc99a5c], ['A', 5.2, 9.6, 10.5, 1.7, 1.4, 0xc99a5c], ['A', 0.4, 4.8, 10.5, 1.7, 1.4, 0xc99a5c], ['A', 0.4, 9.6, 13.5, 1.5, 1.2, 0xb7b4ad], ['S', 21.8, 28, 7.5, 1.4, 1.2, 0x8d7a5c], ['S', 1, 7, 10.5, 1.5, 1.2, 0x3e5a66], ['S', 8, 14, 13.5, 1.5, 1.2, 0x4c5b60]],
  boards: [
    ['A', 0.1, 4.95, 3.87, 4.38, 0.73, 'fascia', 0.35], ['A', 5, 9.9, 3.87, 4.38, 0.73, 'fascia', 0.35], ['C', 0.05, 4.44, 3.88, 4.37, 0.73, 'fascia', 0.35],
    ['A', 0.45, 4.08, 0.25, 3.82, 0.06, 'stock', 0.4], ['A', 4.55, 6.98, 0.25, 3.82, 0.06, 'stock', 0.4], ['A', 7.45, 9.53, 0.25, 3.82, 0.06, 'stock', 0.4], ['C', 0.42, 4.07, 0.05, 3.82, 0.06, 'stock', 0.4], ['S', 26.32, 28.28, 0.1, 3.82, 0.06, 'stock', 0.4],
    ['A', 4.6, 6.95, 2.4, 3.7, 0.2, 'emblem', 0.45], ['C', 1.1, 3.4, 2.4, 3.7, 0.2, 'emblem', 0.45], ['A', 4.12, 4.52, 1.2, 2.2, 0.19, 'poster'], ['A', 7.02, 7.42, 1.2, 2.2, 0.19, 'poster'],
    ['S', 23.9, 25.95, 0.2, 2.5, 0.06, 'mural'], ['S', 24.1, 25.8, 2.7, 3.7, 0.06, 'shutters'], ['S', 22.75, 23.85, 0.1, 3, 0.06, 'dark'], ['S', 20.7, 22.3, 0, 2.7, 0.06, 'dark'],
    ['S', 12, 17.85, 3.2, 4.2, 0.1, 'sofia'], ['S', 15.1, 17.8, 0, 2.6, 0.06, 'white'], ['S', 12, 14.9, 0, 2.6, 0.06, 'closed'],
  ],
  pictures: {
    fascia: [490, 52, (g, w, h) => { ground(g, w, h, '#1f62a0'), says(g, 'καλλυντικά', w / 2, h * 0.5, w * 0.7, 'plain', h * 0.86, '#ecd3e2', 800), box(g, 0, h - 5, w, 5, '#dfe7ec'); }],
    stock: [290, 260, shelves('#33302f', COSMETICS, 6, 0.36, 11, 2)], emblem: [230, 127, emblem], poster: [50, 120, (g, w, h) => { ground(g, w, h, '#eeebe6'), [8, 21, 34].forEach((x) => (box(g, x, 62, 9, 34, '#1d1a1f'), box(g, x + 2, 42, 5, 20, '#8a2f4b'))); }],
    mural: [170, 190, (g, w, h) => { ground(g, w, h, '#d9d8d3'), (g.fillStyle = '#7f7a76'), g.beginPath(), g.ellipse(w * 0.25, h * 0.45, 28, 48, 0, 0, 7), g.fill(), says(g, 'OK', w * 0.7, h * 0.5, 50, 'brush', 34, '#33343a'); }],
    shutters: [140, 82, (g, w, h) => { ground(g, w, h, '#5f8fb0'); for (const x of [8, 76]) box(g, x, 5, 56, h - 10, '#dcd6bf'), box(g, x + 10, 14, 36, h - 28, '#4a4a42'); }],
    dark: roll('#3b4650', '#262d34'), white: roll('#c3c4c2', '#a2a4a3'), sofia: [500, 85, sofia],
    closed: [200, 180, (g, w, h) => { ground(g, w, h, '#d2d1cc'); for (const [x, b] of [[0.03, 0.3], [0.36, 0.3], [0.69, 0.28]]) box(g, w * x, 8, w * b, h - 12, '#2c3134'); box(g, w * 0.4, h * 0.2, w * 0.22, h * 0.3, '#b9c7cc'), box(g, w * 0.69, h * 0.5, w * 0.28, 5, '#d2d1cc'); }],
  },
  rails: [['A', 0.3, 3.6, -0.1, 0.95, 8, 'bars', 0x2b2c2d], ['A', 6.6, 9.9, -0.1, 0.95, 8, 'bars', 0x2b2c2d]],
  glows: [['A', 2.3, 1.3, 3.4, 2.6, 2, 1.3], ['A', 7, 1.3, 3.4, 2.6, 2, 1.3], ['C', 2.2, 1.3, 3, 2.4, 2, 1.2]],
  street: [['clear', 'C', 5.2, 12.3, 2, 'tree'], ['mulberry', 'A', 9.7, 7.4, 1.5]],
};
function roll(a, b) { return [120, 130, roller(a, b)]; }

const CREAM = 0xd2ccbd, EURO = '#dfe01c';
const one = (g, x, y, a) => { (g.fillStyle = '#efeee6'), g.beginPath(), g.ellipse(x, y, a, a * 0.62, 0, 0, 7), g.fill(), says(g, '1', x, y, a, 'plain', a * 1.35, '#c9282d', 900); };
const RAGS = ['#33415f', '#7d2f3a', '#c9c4ba', '#2b2b30', '#8a8f98', '#5a6f8a', '#b06a72'];
function clothes(g, w, h) {
  ground(g, w, h, '#4c5252'), box(g, 0, 0, w, h * 0.3, '#7fa3a6'); const r = dice(23);
  for (let k = 0; k < 9; k++) box(g, w * (0.02 + 0.11 * k), h * (0.3 + 0.04 * r()), w * 0.085, h * 0.2, RAGS[Math.floor(r() * 7)]);
  for (let x = 4; x < w - 8; x += 8) box(g, x, h * 0.6, 7, h * (0.24 + 0.08 * r()), RAGS[Math.floor(r() * 7)]);
  box(g, 0, h * 0.585, w, 3, '#c9ccca'), box(g, w * 0.12, h * 0.52, w * 0.12, h * 0.06, '#eeeeea'), box(g, w * 0.6, h * 0.52, w * 0.12, h * 0.06, '#eeeeea');
}
const euro = {
  name: 'acharnon-serifou euro', at: AT, seed: 17268, levels: 6, gf: 4.3, fh: 3.05, back: 1, first: 1, sun: true, paint: CREAM, slab: [0.28, 0xd8d0bc],
  ring: [[37.8, -2.3, 1], [10.3, -9.3, 1], [4.8, -30.3, 2], [5.9, -30.5, 1], [5.7, -32.5, 0], [24.2, -31.6, 2], [25, -26.3, 2], [29.4, -25.3, 2], [29.8, -27.1, 2], [32.1, -26.1, 2], [32.5, -28.3, 2], [36.8, -27.3, 2], [36.6, -26.4, 2], [43, -25, 0], [41.2, -16.9, 2], [40.1, -17.4, 2], [39.3, -14.9, 2], [40.6, -14.7, 0]],
  frames: { S: { wall: 0 }, W: { wall: 1 }, N: { wall: 3 } },
  flats: { rail: 'bars', iron: 0xd5d5d0, cloth: false },
  storeys: { 0: [[0.2, 'blind'], [7.2, 'flats'], [14.2, 'flats'], [21.2, 'flats'], [28.1, 'flats'], [28.38, 'blind']], 1: [[0.4, 'blind'], [7.4, 'flats'], [14.4, 'flats'], [21.5, 'flats'], [21.71, 'blind']], 3: [[2.01, 'blind']] },
  plain: [['S', 0, null, -0.8, 4.3, 0, 0x9a948a], ['W', 0, null, -0.8, 4.3, 0, 0xa9a59c], ['N', 0, null, -0.8, 4.3, 0, 0xa9a59c]],
  panes: [['S', 8.9, 10.9, 0, 2.9, 0.05, BIG, OFFICE], ['S', 11.9, 13.7, 0, 3, 0.05, DOOR], ['S', 21.6, 25, 0.2, 2.6, 0.05, BIG, SMALL, 2]],
  boxes: [
    ...[0, 2.55, 5.35, 8.3, 11.1, 14].map((u) => ['S', u, u + 0.45, -0.8, 4, 0, 0.16, MARBLE]), ...[17.6, 21, 25.3, 27.9].map((u) => ['S', u, u + 0.45, -0.8, 4, 0, 0.12, 0xa8a296]),
    ...[5.4, 8.1, 9.6, 12.2, 14.7, 18.1, 21.2].map((u) => ['W', u, u + 0.45, -0.8, 4, 0, 0.16, MARBLE]), ['S', 8.9, 10.9, 3.1, 3.9, 0, 0.06, 0x3a3834], ['W', 0, 5.4, 3.3, 3.9, 0, 0.3, 0x5a5552],
  ],
  cloths: [
    ['W', 11.5, 14.4, 4, 1, 1.1, 0xd9d8d2], ['W', 14.9, 21.2, 4, 0.9, 1.1, 0xdcdad3], ['S', 25.4, 28.2, 3.1, 0.8, 1, 0xc4c6ca], ['S', 14.7, 17.4, 3.1, 0.7, 0.8, 0xa3342f], ['S', 18.1, 21, 3.4, 0.7, 0.8, 0x46604f],
    ['S', 14.6, 20.8, 7.2, 1.6, 1.3, 0x3a6a62], ['S', 0.6, 13.8, 7.2, 0.8, 0.4, 0x1f7a5c], ['S', 0.6, 13.8, 10.25, 0.9, 0.5, 0x2c7a62], ['S', 0.6, 7, 13.3, 1.5, 1.3, 0x9d8c70], ['S', 14.6, 27.8, 13.3, 1.5, 1.3, 0x55606a], ['S', 0.6, 13.8, 16.35, 1.6, 1.4, 0x9a8263],
    ['W', 14.8, 21.2, 10.25, 1.5, 1.2, 0x1f8a68], ['W', 7.8, 14, 13.3, 1.6, 1.3, 0x1f8a68], ['W', 14.8, 21.2, 7.2, 1, 0.6, 0x1f7a5c], ['W', 0.8, 7, 10.25, 1.5, 1.2, 0x2c7a62], ['W', 14.8, 21.2, 16.35, 1.5, 1.2, 0x1f8a68]],
  boards: [
    ['S', 0.47, 2.53, 2.2, 3.95, 0.12, 'jarral', 0.4], ['S', 3.02, 5.33, 2.1, 2.95, 0.12, 'euro', 0.4], ['S', 5.82, 8.28, 2.1, 2.95, 0.12, 'euro', 0.4], ['S', 0.47, 2.53, 0.05, 2.18, 0.06, 'bits', 0.4], ['S', 3.02, 5.33, 0.05, 2.08, 0.06, 'bits', 0.4], ['S', 5.82, 8.28, 0.05, 2.08, 0.06, 'bits', 0.4], ['S', 3.02, 5.33, 2.97, 3.95, 0.06, 'glass'], ['S', 5.82, 8.28, 2.97, 3.95, 0.06, 'glass'],
    ['S', 14.5, 17.5, 0, 2.4, 0.06, 'grey'], ['S', 18.1, 20.9, 0, 2.7, 0.06, 'grey'], ['S', 21.6, 25.2, 2.95, 3.5, 0.15, 'shoes', 0.1], ['S', 14.6, 16.4, 3.2, 3.65, 0.12, 'violet'],
    ['W', 0.1, 5.3, 0, 3.3, 0.06, 'red'], ['W', 5.9, 8.05, 0, 3.2, 0.06, 'tags'], ['W', 8.6, 12.15, 2.95, 4.05, 0.2, 'hair', 0.15], ['W', 10.1, 12.15, 0.05, 2.9, 0.06, 'glass', 0.1], ['W', 12.7, 14.65, 2.5, 2.9, 0.14, 'mini', 0.3], ['W', 12.7, 14.65, 0.05, 2.5, 0.06, 'bits', 0.35], ['W', 8.6, 9.55, 0, 2.7, 0.06, 'glass'],
    ['W', 15.2, 18.05, 0.05, 3.4, 0.06, 'rags', 0.35], ['W', 18.6, 21.15, 0.05, 3.4, 0.06, 'rags', 0.35],
  ],
  pictures: {
    jarral: [205, 175, (g, w, h) => { ground(g, w, h, EURO), says(g, 'JARRAL', w * 0.24, h * 0.52, w * 0.4, 'plain', 23, '#b3322c', 800), one(g, w * 0.6, h * 0.6, 31), says(g, 'Euro', w * 0.82, h * 0.6, w * 0.3, 'plain', 25, '#b3322c', 800), says(g, 'market', w * 0.8, h * 0.76, w * 0.34, 'plain', 21, '#b3322c', 800); }],
    euro: [235, 86, (g, w, h) => { ground(g, w, h, EURO), one(g, w * 0.5, h * 0.5, 33), says(g, 'by', w * 0.26, h * 0.55, 40, 'brush', 27, '#7a3f8c'), says(g, 'Euro', w * 0.77, h * 0.55, 62, 'brush', 29, '#7a3f8c'); }],
    bits: [220, 190, shelves('#3c3d3a', ['#cf4538', '#3f7fae', '#e0c23b', '#58a063', '#e8e5dd', '#d67aa2', '#5a4a86'], 6, 0.1, 31, 2)],
    glass: [60, 60, (g, w, h) => { ground(g, w, h, '#3d4646'), box(g, 6, 5, w - 12, h - 10, '#566260'), box(g, 14, 5, 9, h - 10, '#728080'); }], grey: roll('#85837e', '#5d5b57'),
    shoes: plate(340, 52, '#c9c8c4', [['ΥΠΟΔΗΜΑΤΑ', 0.55, 'slab', 40, '#7a2b35']]), violet: [150, 38, (g, w, h) => { ground(g, w, h, '#3b3f8c'), scrawl(g, 12, h / 2, 56, '#d8d8ea', 14, 3); }],
    red: [210, 133, (g, w, h) => { ground(g, w, h, '#9c1f2a'), box(g, 10, 24, 82, h - 24, '#2b2425'), box(g, 122, 24, 58, h - 24, '#6f7370'), box(g, 150, 45, 22, 34, '#d6d3cc'), scrawl(g, 124, 105, 22, '#30323a', 4, 2); }],
    tags: [140, 200, (g, w, h) => { ground(g, w, h, '#b7b6b0'), scrawl(g, 14, 60, 52, '#3b3d48', 5), scrawl(g, 20, 110, 48, '#4a5a8a', 12, 4), scrawl(g, 12, 155, 54, '#33343a', 19); }],
    // the awning hides the end of the first word in every photograph
    hair: [370, 114, (g, w, h) => { ground(g, w, h, '#d5d4d0'), says(g, 'Elit', w * 0.3, h * 0.38, w * 0.4, 'comic', h * 0.6, '#26262a'), says(g, 'hair design', w * 0.42, h * 0.8, w * 0.5, 'plain', h * 0.22, '#a07a9a'); }],
    mini: plate(200, 40, '#c9a92a', [['MINI MARKET', 0.55, 'plain', 27, '#3a4a2a']]), rags: [270, 260, clothes],
  },
  rails: [['W', 10, 18.5, -0.1, 0.95, 5.2, 'bars', 0x2b2c2d]],
  glows: [['S', 1.5, 1.2, 2.2, 2, 1.9, 1.3], ['S', 5.5, 1.2, 4, 2, 1.9, 1.3], ['W', 18, 1.2, 4.5, 2.4, 1.9, 1.2]],
  street: [['clear', 'W', -3.9, 11.6, 2, 'tree'], ['clear', 'W', 1.8, 12.1, 2, 'tree'], ['clear', 'W', 4.6, 12.3, 2, 'tree'], ['clear', 'W', 11.35, 12.2, 2, 'tree'], ['clear', 'W', 11.4, 2.7, 2, 'tree'], ['clear', 'W', 22, 5.2, 2, 'tree'], ['mulberry', 'W', 11.8, 4.6, 1.4], ['mulberry', 'W', 5.6, 4.6, 1.4], ['mulberry', 'W', -0.8, 4.6, 1.4]],
};

const WHITE = 0xd6d4ce;
const fiveStar = (g, w, h) => { ground(g, w, h, '#d6d4ce'), says(g, '5', w * 0.3, h * 0.45, 60, 'plain', h * 0.8, '#5fc83a', 900), says(g, 'star', w * 0.61, h * 0.66, w * 0.44, 'plain', h * 0.5, '#1f7fc4', 900), says(g, '★', w * 0.43, h * 0.2, 30, 'plain', h * 0.28, '#5fc83a'); };
function phones(g, w, h) {
  shelves('#2a2b2d', ['#e9e6dc', '#4a8fc0', '#d8b83c', '#3a3c42', '#b9bcc0', '#58a070'], 5, 0.42, 41, 2)(g, w, h); box(g, 0, 0, w, h * 0.4, '#1c1c1f');
  ['#23242b', '#2d3a34', '#1d1e24', '#3a3028', '#6b2230', '#27365e', '#22232a'].forEach((c, k) => { (g.fillStyle = c), g.beginPath(), g.ellipse(w * (0.09 + 0.137 * k), h * 0.2, w * 0.06, h * 0.13, 0, 0, 7), g.fill(), box(g, w * (0.05 + 0.137 * k), h * 0.24, w * 0.08, 3, '#75767c'); });
  box(g, 0, h * 0.62, w * 0.14, h * 0.38, '#8c8f98'), box(g, w * 0.86, h * 0.75, w * 0.14, h * 0.25, '#d890b0');
}
const star = {
  name: 'acharnon-serifou star', at: AT, seed: 9266, levels: 5, gf: 4.3, fh: 3.3, back: 0, first: 1, sun: true, paint: 0xaaa193, slab: [0.24, 0xc2bcb0], worn: 0.3,
  ring: [[-36.8, -12.1, 2], [-30, -13.9, 2], [-30.6, -15.9, 0], [-18.4, -19, 1], [-15.5, -7.8, 1], [-16.8, -3.7, 1], [-35, -4.4, 0]],
  frames: { E: { wall: 3 }, C: { wall: 4 }, S: { wall: 5 } },
  flats: { rail: 'bars', iron: 0xaaa79f, cloth: false },
  storeys: { 3: [[4.9, 'flats'], [9.4, 'flats'], [11.57, 'blind']], 4: [[4.3, 'flats']], 5: [[0.4, 'blind'], [6, 'flats'], [12, 'flats'], [17.8, 'flats'], [18.21, 'blind']] },
  plain: [['E', 0, 5.5, -0.8, 4.3, 0, WHITE], ['E', 5.5, null, -0.8, 4.3, 0, 0x7d766c, 0.4], ['C', 0, null, -0.8, 4.3, 0, WHITE], ['S', 0, null, -0.8, 4.3, 0, 0xcfccc5, 0.2]],
  panes: [...[0, 1, 2, 3].map((k) => ['E', 10, 11.3, 5.2 + 3.3 * k, 6.8 + 3.3 * k, 0.04, WINDOW, 0, 1, k + 1]), ['S', 2, 3.4, 0, 2.6, 0.05, DOOR]],
  boxes: [['E', 9.5, 9.85, -0.8, 4, 0, 0.12, 0x8d867b], ['E', 0, 11.5, 17.3, 17.5, 0, 0.5, 0xc2bcb0], ['C', 0, 4.3, 17.31, 17.49, 0, 0.5, 0xc2bcb0], ['E', 0, 5.45, 2.75, 4.1, 0, 0.14, WHITE], ['C', 0, 4.3, 2.76, 4.09, 0, 0.14, WHITE]],
  cloths: [['E', 0.2, 4.7, 13.95, 2, 1.5, TEAL], ['E', 5.1, 9.2, 13.95, 2, 1.5, TEAL], ['C', 0.2, 4.1, 13.95, 2, 1.5, TEAL], ['C', 0.2, 4.1, 17.25, 1.4, 1, TEAL], ['E', 0.3, 9.1, 17.25, 0.8, 0.4, 0x8a9a8e], ['C', 0.2, 4.1, 7.35, 0.9, 0.5, 0x2c7a62], ['E', 9.9, 11.5, 3.9, 1, 1.2, 0x8f8a94], ['S', 12.4, 17.4, 10.7, 1.7, 1.3, GREEN]],
  boards: [['E', 1.2, 4, 0.1, 2.72, 0.06, 'window', 0.25], ['C', 0.4, 3.8, 0.1, 2.72, 0.06, 'window', 0.25], ['E', 1.1, 3.7, 2.95, 3.82, 0.17, 'five', 0.3], ['C', 0.8, 3.4, 2.95, 3.82, 0.17, 'five', 0.3], ['S', 14.8, 17.7, 0.1, 2.72, 0.06, 'window', 0.25],
    ['E', 5.6, 9.45, 3.25, 4.02, 0.3, 'money', 0.4], ['E', 5.6, 9.45, 0.05, 3.25, 0.06, 'phones', 0.4], ['E', 9.95, 11.5, 0, 2.5, 0.06, 'shut'], ['S', 7.4, 13.4, 0.1, 2, 0.05, 'paint']],
  pictures: {
    five: [270, 90, fiveStar], phones: [270, 225, phones], shut: roll('#aaa69c', '#928e85'),
    money: [380, 76, (g, w, h) => { ground(g, w, h, '#c22c30'), box(g, 26, 0, w - 52, h, '#edebe7'), (g.fillStyle = '#d3282e'), g.beginPath(), g.arc(74, h / 2, 25, 0, 7), g.fill(), (g.strokeStyle = '#fff'), (g.lineWidth = 6), g.beginPath(), g.arc(74, h / 2, 12, 0.2, 5), g.stroke(), says(g, 'MoneyGram', 224, h * 0.52, 225, 'plain', 40, '#2a2a2c', 600); }],
    window: [230, 215, (g, w, h) => { ground(g, w, h, '#2f3a3c'), box(g, 0, 0, w, 24, '#4b5a5a'), box(g, w * 0.5, 0, 5, h, '#c9ccca'), box(g, w * 0.57, h * 0.3, w * 0.3, h * 0.6, '#5b8f7c'), box(g, w * 0.62, h * 0.38, w * 0.16, h * 0.2, '#cfd4cc'), says(g, '5star', w * 0.26, h * 0.42, w * 0.36, 'plain', 27, '#3f9fc0', 800), (g.fillStyle = '#8cc56a'), g.beginPath(), g.arc(w * 0.2, h * 0.72, 22, 0, 7), g.fill(), box(g, w * 0.3, h * 0.72, 30, 48, '#e4e2dc'); }],
    paint: [400, 127, (g, w, h) => { ground(g, w, h, '#cfccc5'); [['#d8c04a', 26], ['#3d6fa8', 15], ['#23304a', 5]].forEach(([c, f]) => { for (let k = 0; k < 4; k++) scrawl(g, 26 + 92 * k, h * 0.5, 38, c, 5 + k, f); }); }],
  },
  rails: [['C', 0.4, 3.9, -0.1, 0.95, 3.4, 'bars', 0x2b2c2d]],
  glows: [['E', 7.5, 1.2, 3.4, 2.4, 1.9, 1.3], ['E', 2.6, 1.2, 2.6, 1.8, 1.9, 1], ['C', 2.1, 1.2, 2.8, 1.8, 1.9, 1]],
  street: [['clear', 'E', 12, 13, 2, 'tree'], ['mulberry', 'E', 1.8, 4, 1.3], ['mulberry', 'E', 11.8, 4, 1.4]],
};

const RAW = 0x9a958b, floorsUp = [0, 1, 2, 3, 4, 5].map((k) => [4.3 + 2.8 * k, k > 2 ? 1.6 : 1.1]);
const ruin = { // never finished: holes for windows, and nobody behind them
  name: 'acharnon-serifou ruin', at: AT, seed: 16738, levels: 7, gf: 4.3, fh: 2.8, back: 0, first: 1, sun: false, paint: 0xa9a398, slab: [0.2, 0xb9b4a9], worn: 0.6,
  ring: [[24.5, 14.5, 2], [24.5, 23.5, 0], [13.4, 23.6, 1], [12.8, 14, 0]],
  frames: { A: { wall: 2 } },
  storeys: { 2: [[9.62, 'blind']] },
  plain: [['A', 0, null, -0.8, 4.3, 0, 0xa8a49b, 0.7]],
  boxes: [...floorsUp.flatMap(([y, o]) => [['A', 0.05, 9.55, y - 0.1, y + 0.12, 0, o, RAW], ['A', 0.05, 4.2, y + 0.12, y + 0.95, o - 0.12, o, y > 12 ? 0xdcd8cc : 0xb7b2a7], ['A', 5.6, 9.55, y + 0.12, y + 0.95, o - 0.12, o, y > 12 ? 0xdcd8cc : 0xb7b2a7]]), ['A', 0.05, 9.55, 21, 21.3, 0, 1.6, 0xdcd8cc]],
  boards: [...floorsUp.flatMap(([y]) => [['A', 0.4, 4, y + 0.14, y + 2.45, 0.05, 'hole'], ['A', 5.8, 9.2, y + 0.14, y + 2.45, 0.05, 'hole']]), ['A', 0.4, 1.35, 2.75, 4, 0.05, 'hole'], ['A', 1.7, 3.5, 2.75, 4, 0.05, 'hole'], ['A', 4.7, 7.4, 2.75, 4, 0.05, 'hole'], ['A', 7.8, 9.3, 2.75, 4, 0.05, 'hole'], ['A', 0.45, 1.4, 0.2, 2.05, 0.05, 'gate'], ['A', 1.75, 9.4, 0, 2.2, 0.05, 'wild'], ['A', 0.4, 7, 2.2, 2.7, 0.04, 'names']],
  pictures: {
    hole: [40, 40, (g, w, h) => { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#1b1a19'), f.addColorStop(1, '#4b4741'), (g.fillStyle = f), g.fillRect(0, 0, w, h); }],
    gate: [80, 155, (g, w, h) => { ground(g, w, h, '#4c4a46'); for (let x = 6; x < w; x += 12) box(g, x, 0, 3, h, '#7d7a74'); scrawl(g, 8, 60, 28, '#1d1d20', 6), scrawl(g, 8, 120, 28, '#d0cdc6', 9); }],
    wild: [480, 138, (g, w, h) => { roller('#9b9a97', '#86857f')(g, w, h); for (let k = 0; k < 5; k++) scrawl(g, 8 + 96 * k, h * 0.5, 40, '#4fae4a', 13 + k, 24), scrawl(g, 12 + 96 * k, h * 0.5, 40, '#1f2321', 13 + k, 8); box(g, w * 0.35, h * 0.2, 34, 52, '#c9c2c4'), box(g, w * 0.43, h * 0.28, 26, 38, '#b7a7b8'); }],
    names: [330, 25, (g, w, h) => { ground(g, w, h, '#a8a49b'); [6, 110, 170, 262].forEach((x, k) => scrawl(g, x, h / 2, 23, '#5b4a78', 3 + k * 5, 2)); }],
  },
  street: [['mulberry', 'A', 4, 7.4, 1.5], ['mulberry', 'A', 10, 7.4, 1.4]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '16_11': { 16739: beauty, 17593: nanou, 17268: euro, 9266: star, 16738: ruin } };
