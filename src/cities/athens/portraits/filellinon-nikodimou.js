// Φιλελλήνων with Ναυάρχου Νικοδήμου and Σουρή, measured on panoramas of 2022 and December 2025 (Mapillary 141106298470441, 288256370038740, 746305686702844, 409867157346561,
// 1904131193812967, 1225554902815162, 879580558089940, 1508218006239090, 118060650879226, 848720951370543, 837858135531196). The wreaths of that December are left out. The upper floors of the hotel on Νικοδήμου are done as those on Φιλελλήνων, for no photograph shows them.
import { BAKERY, BIG, CAFE, DOOR, MARKET, OFFICE, SHOP, WINDOW, ground, plate, says } from './draw.js';

const AT = [-89, 227], FRENCH = 3, BAND = 6, HAIR = 10, BOOKS = 9;
const range = (n) => Array.from({ length: n }, (_, k) => k);
const shutter = (col, line) => [160, 140, (g, w, h) => { ground(g, w, h, col); for (let y = 0; y < h; y += 7) (g.fillStyle = line), g.fillRect(0, y, w, 2.5); }];

const IRON = 0x2c2a29, STONE = 0xb7a48c, CREAM = 0xe9e1d3, WHITE = 0xe9e6de, FLOORS = range(5).map((k) => 4.1 + k * 2.9);
function bakery(g, w, h) {
  ground(g, w, h, '#1d1a17');
  for (const y of [0.55, 0.72, 0.9]) {
    (g.fillStyle = '#cfc9bb'), g.fillRect(8, h * y, w - 16, 3);
    for (let x = 14; x < w - 14; x += 17) (g.fillStyle = ['#c98f45', '#a8652c', '#e2c48c', '#8a4a24'][Math.floor(x * 7 + y * 50) % 4]), g.beginPath(), g.ellipse(x + 5, h * y - 5, 8, 6, 0, Math.PI, 0), g.fill();
  }
  for (let k = 0; k < 4; k++) (g.fillStyle = '#ffe2a4'), g.beginPath(), g.arc(w * (0.15 + 0.23 * k), h * 0.2, 6, 0, 7), g.fill();
  (g.fillStyle = 'rgba(255,255,255,.08)'), g.fillRect(w * 0.3, 0, w * 0.2, h);
}
/** The mark of the café on its awning, a diamond with its name in it. */
function espresso(g, w, h) {
  ground(g, w, h, '#d8bda6'); g.strokeStyle = '#3a322c', g.lineWidth = 3;
  g.beginPath(), g.moveTo(w * 0.08, h * 0.3), g.lineTo(w * 0.5, h * 0.96), g.lineTo(w * 0.92, h * 0.3), g.stroke(), says(g, 'ESPRESSO', w / 2, h * 0.28, w * 0.7, 'plain', h * 0.32, '#3a322c'), says(g, 'BAR', w / 2, h * 0.6, w * 0.3, 'plain', h * 0.24, '#3a322c');
}
function swoosh(g, w, h) {
  ground(g, w, h, '#e2d3bf'); g.strokeStyle = '#2d2a28', g.lineWidth = 7, g.lineCap = 'round';
  g.beginPath(), g.moveTo(w * 0.1, h * 0.7), g.bezierCurveTo(w * 0.25, h * 0.1, w * 0.4, h * 0.2, w * 0.28, h * 0.65), g.bezierCurveTo(w * 0.3, h * 0.95, w * 0.5, h * 0.4, w * 0.55, h * 0.35), g.bezierCurveTo(w * 0.45, h * 0.9, w * 0.65, h * 0.9, w * 0.75, h * 0.35), g.quadraticCurveTo(w * 0.7, h * 1.05, w * 0.9, h * 0.7), g.stroke();
}
const flats = {
  name: 'filellinon-nikodimou flats', at: AT, seed: 31582, levels: 6, gf: 4.1, fh: 2.9, back: 0, first: 2, paint: CREAM, slab: [0.22, 0xe4ded2], flats: { rail: 'bars', iron: 0x8d8a83, cloth: false },
  ring: [[-33.7, -32, 2], [-5.2, -27.4, 1], [-9.1, -7.1, 1], [-36.8, -11.8, 0]],
  frames: { E: { wall: 1 }, S: { wall: 2 }, P: { wall: 0 } },
  storeys: { 0: [[14, 'blind', { worn: 0.5 }], [21, 'flats'], [28.87, 'blind']], 1: [[5.6, 'blind'], [18.6, 'flats', { deep: 2 }], [20.67, 'blind']], 2: [[8, 'flats', { deep: 1.7 }], [14.6, 'blind'], [22.6, 'flats', { deep: 1.7 }], [28.1, 'blind']] },
  plain: [['P', 0, null, -0.8, 4.1, 0, 0xa9a7a2, 0.5], ['E', 0, 18.2, -0.8, 4.1, 0, STONE], ['E', 18.2, null, -0.8, 4.1, 0, 0x8f8e8c], ['S', 0, null, -0.8, 4.1, 0, STONE]],
  panes: [
    ...FLOORS.flatMap((y, k) => [['E', 0.5, 5.4, y, y + 2.9, 0.03, WINDOW, 0, 2, k + 1], ['S', 8.4, 14.2, y, y + 2.9, 0.03, WINDOW, 0, 2, k + 1], ['S', 23.6, 27, y, y + 2.9, 0.03, WINDOW, 0, 1, k + 1]]),
    ['S', 2.9, 5, 0, 2.7, 0.04, SHOP, HAIR], ['S', 5.3, 7.1, 0.7, 2.7, 0.04, SHOP, HAIR], ['S', 8.9, 12.6, 0, 2.9, 0.04, DOOR],
    ['E', 0.9, 3.5, 0.2, 3, 0.04, BIG, BAKERY], ['E', 4.4, 6.8, 0.5, 3, 0.04, BIG, CAFE], ['E', 7.5, 8.6, 0.5, 3, 0.04, SHOP, CAFE], ['E', 9.1, 10.3, 0, 2.7, 0.04, DOOR], ['E', 11, 13.3, 0.1, 2.9, 0.04, BIG, BOOKS], ['E', 14, 15.7, 0.45, 3, 0.04, BIG, MARKET], ['E', 16, 18, 0.45, 3, 0.04, BIG, MARKET],
  ],
  boxes: [
    ['P', 1.4, 12.6, 3.15, 3.42, 0, 2.3, 0x1f5cab], ['P', 1.6, 4.7, -0.5, 0.9, 0.02, 2.1, 0x2a62ad], ['P', 1.6, 4.7, 0.9, 3.15, 0.02, 2.1, 0xe9bd1c], ['P', 1.9, 4.4, 1.25, 2.5, 2.08, 2.13, 0x9fb7bd], ['P', 12.2, 12.4, -0.5, 3.15, 2, 2.2, 0xe9bd1c], ['P', 4.75, 11, -0.5, 3.1, 0, 0.05, 0xe3b51d], ['P', 11, 16.8, -0.5, 2, 0, 0.05, 0x3fa53c], ['P', 6, 7, 0.4, 2.2, 0.05, 0.6, 0xd99a14],
    ...[0.1, 3.6, 6.9, 8.7].map((u) => ['E', u, u + 0.65, -0.7, 3.85, 0, 0.14, 0xc4b196]), ['E', 10.45, 10.95, -0.7, 3.4, 0, 0.18, 0x9a9b9d], ['E', 13.35, 13.85, -0.7, 3.4, 0, 0.18, 0x9a9b9d], ['E', 10.45, 13.85, 2.95, 3.4, 0, 0.18, 0xa3a4a6], ['E', 13.9, 18.1, 3.05, 3.5, 0, 0.12, 0x6b3524], ['E', 13.9, 18.1, -0.7, 0.4, 0, 0.12, 0xb5aca0],
    ...[2.3, 8.05, 12.85, 18.6, 23.3, 27.6].map((u) => ['S', u, u + 0.45, -0.7, 3.85, 0, 0.14, 0xc4b196]), ['S', 8.5, 12.85, 2.95, 3.7, 0, 0.1, 0xbf9f78], ['S', 13.4, 18.5, 2.75, 3.7, 0, 0.08, 0xe4e0d6],
    // what cools the shops hangs over their doors
    ...[[3.2, 3.2], [6.2, 3.2], [16, 3], [17.2, 3], [22.4, 3.05]].map(([u, y]) => ['S', u, u + 0.85, y, y + 0.6, 0.1, 0.42, 0xdcdad3]),
    ['S', 0, 30.05, 5.02, 5.14, 1.82, 1.98, WHITE], ['E', -1.98, 20.6, 5.02, 5.14, 1.82, 1.98, WHITE],
  ],
  cloths: [['S', 22.8, 30.1, 3.86, 1.35, 0.72, 0xd8bda6, 1.98], ['E', -1.9, 4.3, 3.86, 1.35, 0.72, 0xdcc3ad, 1.98], ['E', 4.4, 9.1, 3.86, 1.35, 0.72, 0xe2d3bf, 1.98], ['E', 9.2, 13.6, 3.86, 1.35, 0.72, 0xd0ab8f, 1.98], ['E', 13.7, 20.3, 3.86, 1.35, 0.72, 0x55524f, 1.98],
    ['E', 6.2, 12, 6.75, 1.5, 0.5, 0x3b3a39], ['E', 12.2, 18.3, 6.75, 1.5, 0.5, 0x3b3a39], ['E', 8, 18.4, 12.5, 1.7, 0.5, 0x2e3a35], ['S', 15, 22.3, 12.5, 1.6, 0.7, 0x2f6b4a]],
  rails: [['E', 1, 14, -0.1, 0.95, 3.1, 'bars', IRON], ['S', 0, 29.95, 4.2, 0.84, 1.9, 'bars', WHITE], ['E', -1.9, 20.6, 4.2, 0.84, 1.9, 'bars', WHITE]],
  sweeps: [{ path: [['S', 0], ['S'], ['E', null]], col: WHITE, profile: [[0, 3.82], [1.97, 3.88], [1.97, 4.2], [0, 4.22]] }, { path: [['S', 0], ['S'], ['E', null]], col: WHITE, profile: [[0, 18.5], [1.8, 18.55], [1.8, 18.85], [0, 18.9]] }],
  boards: [['P', 2.5, 6.5, 5.4, 7.6, 0.06, 'park', 0.05], ['P', 3.7, 5.1, 4.65, 5.2, 0.06, 'day', 0.3], ['S', 24.1, 27.5, 0.35, 3, 0.05, 'bakery', 0.4], ['S', 0.2, 2.1, 0, 2.8, 0.05, 'dark'], ['S', 13.5, 18.4, 0, 2.7, 0.06, 'dark'], ['S', 19.3, 23, 0, 3.1, 0.05, 'papered'], ['S', 23.35, 23.72, 1.1, 2.5, 0.16, 'offers'], ['S', 2.9, 5, 2.72, 3.12, 0.06, 'hair', 0.25],
    ['E', 13.75, 20.25, 2.9, 3.14, 3.37, 'alfa'], ['S', 25, 28, 3.22, 3.8, 0, 'espresso', 0, 'cloth'], ['E', 5.5, 8, 3.22, 3.8, 0, 'swoosh', 0, 'cloth']],
  pictures: {
    park: [420, 231, (g, w, h) => { ground(g, w, h, '#f0c020'), (g.fillStyle = '#1f4fa0'), g.fillRect(w / 2 - 26, 8, 52, 52), says(g, 'P', w / 2, 36, 46, 'plain', 46, '#f4f4f0'), says(g, 'ΣΤΑΘΜΟΣ ΑΥΤΟΚΙΝΗΤΩΝ', w / 2, h * 0.47, w * 0.94, 'plain', 38, '#1f4fa0'), says(g, 'ΣΥΝΤΑΓΜΑΤΟΣ', w / 2, h * 0.78, w * 0.94, 'plain', 56, '#1f4fa0'); }], day: plate(150, 58, '#c8202b', [['24h', 0.54, 'plain', 42, '#f6f3ee']]),
    bakery: [360, 260, bakery], dark: shutter('#2b2a2a', '#171717'), espresso: [240, 70, espresso], swoosh: [220, 70, swoosh],
    papered: [230, 190, (g, w, h) => { ground(g, w, h, '#b9ab8c'); (g.fillStyle = '#6f6452'); for (const x of [0, 0.62, 0.98]) g.fillRect(w * x, 0, 5, h); g.fillRect(0, h * 0.18, w, 4); (g.fillStyle = '#efeee8'), g.fillRect(w * 0.25, h * 0.5, 22, 16), g.fillRect(w * 0.78, h * 0.4, 20, 26); g.strokeStyle = '#b3392b', g.lineWidth = 4, g.strokeRect(w * 0.42, h * 0.42, 34, 46); }],
    offers: [44, 160, (g, w, h) => { for (const [k, c] of ['#d9d2c4', '#c9563f', '#d8c9a8', '#7f93a6'].entries()) (g.fillStyle = c), g.fillRect(0, (h * k) / 4, w, h / 4 - 4), (g.fillStyle = 'rgba(40,30,25,.5)'), g.fillRect(6, (h * k) / 4 + 22, w - 12, 5); }],
    hair: plate(240, 46, '#1b1b1c', [['THE HAIR CRAFTERS', 0.54, 'plain', 22, '#e9e7e1']]), alfa: plate(690, 27, '#4d4a48', [['ALFA SIGMA WINE SPIRITS CIGARS & MORE', 0.56, 'plain', 23, '#f1efe9']]),
  },
  glows: [['S', 25.8, 1.4, 3, 2.4, 1.9, 1.2], ['E', 2.4, 1.4, 3, 2.4, 1.9, 1.2], ['E', 12, 1.4, 2.6, 2, 2, 1.7], ['E', 16, 1.4, 3, 2.3, 1.9, 1.4]],
  street: [['orange', 'E', 10.7, 2.7, 1.6], ['lamp', 'E', 7.9, 2.65]],
};

const PINK = 0xc28a7a, TRIM = 0xc9c1b4, PLINTH = 0x77797c;
/** A window of the old house with the frame round it. */
const sash = (g, w, h) => {
  ground(g, w, h, '#c9c1b4'), (g.fillStyle = '#a79f92'), g.fillRect(9, 9, w - 18, h - 14), (g.fillStyle = '#d9d5ca'), g.fillRect(13, 13, w - 26, h - 20);
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#54636c'), f.addColorStop(1, '#23282b'), (g.fillStyle = f);
  for (const x of [0, 1]) for (const [y, t] of [[0.09, 0.2], [0.33, 0.3], [0.66, 0.27]]) g.fillRect(18 + x * (w / 2 - 14), h * y, w / 2 - 22, h * t);
};
const doorway = (leaf) => (g, w, h) => { ground(g, w, h, '#a4927a'), (g.fillStyle = '#5d5348'), g.fillRect(8, 9, w - 16, h), (g.fillStyle = leaf), g.fillRect(12, 13, w - 24, h), (g.fillStyle = 'rgba(0,0,0,.35)'), g.fillRect(w / 2 - 1, 13, 3, h), g.fillRect(18, h * 0.62, w - 36, 3); };
const WEST = [1.45, 4.35, 6.2, 8.05, 10.95], SOUTH = [1.7, 4.8, 7.9, 11, 14.1, 17.2], all = (f) => [...WEST.map((c, k) => f('W', c, k)), ...SOUTH.map((c, k) => f('S', c, k))];
const old = {
  name: 'filellinon-nikodimou mansion', at: AT, seed: 30899, levels: 3, gf: 4.3, fh: 4.3, back: 0, first: 9, style: 5, paint: PINK, worn: 0.35,
  // the photographs show it 1.8 m wider than the map does, at the cost of the house next door
  ring: [[9.6, -2.9, 1], [11.43, -15.17, 0], [21.5, -13, 0], [33.1, -10.8, 2], [32.2, -5.1, 0], [28.1, 1.1, 1]],
  frames: { W: { wall: 0 }, S: { wall: 5 } },
  storeys: { 0: [[12.41, 'blind']], 5: [[18.93, 'blind']] },
  plain: [['W', 0, null, -0.8, 2.2, 0, PLINTH], ['S', 0, null, -0.8, 2.2, 0, PLINTH], ['W', 0, null, 2.2, 4.3, 0, 0xa8937a], ['S', 0, null, 2.2, 4.3, 0, 0xa8937a]],
  panes: [],
  boxes: [
    ...[['W', 12.41], ['S', 18.93]].flatMap(([s, l]) => [[s, 0, l, 4.05, 4.4, 0, 0.22, TRIM], [s, 0, l, 8.35, 8.65, 0, 0.2, TRIM], [s, 0, l, 12.1, 12.45, 0, 0.2, TRIM], [s, s === 'W' ? 0 : -0.5, s === 'W' ? l + 0.5 : l, 12.55, 12.95, 0, 0.5, TRIM], [s, s === 'W' ? 0 : -0.62, s === 'W' ? l + 0.62 : l, 12.98, 13.2, -0.4, 0.62, 0x9c5a42], [s, 0, l, -0.8, 0.25, 0, 0.1, 0x8a8175]]),
    ...[['W', [0.02, 2.55, 5.05, 6.9, 9.25, 11.8]], ['S', [0.02, 2.95, 6.05, 9.15, 12.25, 15.35, 18.3]]].flatMap(([s, us]) => us.flatMap((u) => [[s, u, u + 0.5, 4.4, 8.35, 0, 0.14, TRIM], [s, u, u + 0.5, 8.65, 12.1, 0, 0.14, TRIM]])),
    ...all((s, c) => [s, c - 0.85, c + 0.85, 11.95, 12.1, 0, 0.26, TRIM]), ...all((s, c) => [s, c - 0.8, c + 0.8, 7.75, 7.9, 0, 0.2, TRIM]),
    ['W', 5.3, 9.7, -0.8, 1, 0, 0.03, 0xb7b3ab],
    // one long balcony on the top floor, two small ones under it
    ['W', 3.1, 9.3, 8.62, 8.8, 0, 0.95, TRIM], ...[3.35, 5.2, 7.05, 8.9].map((u) => ['W', u, u + 0.18, 8.15, 8.62, 0.1, 0.75, TRIM]), ...[4.35, 8.05].map((c) => ['W', c - 0.8, c + 0.8, 4.4, 4.54, 0, 0.5, TRIM]), ['S', 7, 11.9, 8.62, 8.8, 0, 0.95, TRIM],
  ],
  rails: [['W', 0.6, 10.6, -0.1, 0.95, 2.95, 'bars', IRON], ['W', 3.12, 9.28, 8.8, 0.95, 0.9, 'ornate', IRON], ['S', 7.02, 11.88, 8.8, 0.95, 0.9, 'ornate', IRON], ...[4.35, 8.05].map((c) => ['W', c - 0.78, c + 0.78, 4.54, 0.9, 0.46, 'ornate', IRON])],
  boards: [...[['W', 12.41], ['S', 18.93]].map(([s, l]) => [s, 0, l, 2.2, 4.05, 0.03, 'courses']), ...all((s, c) => [s, c - 0.7, c + 0.7, 8.85, 11.85, 0.05, 'sash']), ...all((s, c) => [s, c - 0.65, c + 0.65, 4.85, 7.7, 0.05, 'sash']),
    ...all((s, c, k) => [s, c - 0.65, c + 0.65, s === 'W' && k > 0 && k < 4 ? -0.1 : 0.45, 3.1, 0.06, s === 'W' && k === 2 ? 'door' : 'opening']), ['W', 5.05, 5.75, 1.7, 2.15, 0.11, 'scribble']],
  pictures: {
    sash: [90, 190, sash], door: [84, 200, doorway('#6d3a2e')], opening: [84, 180, doorway('#232425')],
    courses: [520, 78, (g, w, h) => { ground(g, w, h, '#ab967c'); (g.fillStyle = '#7d6c58'); for (let r = 0; r < 4; r++) { g.fillRect(0, r * 20, w, 2.5); for (let x = (r % 2) * 18; x < w; x += 36) g.fillRect(x, r * 20, 2.5, 20); } for (let k = 0; k < 30; k++) (g.fillStyle = 'rgba(50,40,32,.12)'), g.fillRect((k * 97) % w, (k * 31) % h, 34, 18); }],
    scribble: [90, 54, (g, w, h) => { ground(g, w, h, '#77797c'); g.strokeStyle = '#26262a', g.lineWidth = 4, g.beginPath(), g.moveTo(8, 40), g.bezierCurveTo(14, 0, 30, 20, 22, 44), g.bezierCurveTo(40, 8, 50, 10, 44, 42), g.bezierCurveTo(62, 6, 74, 20, 60, 34), g.lineTo(84, 30), g.stroke(); }],
  },
  street: [['orange', 'W', 3, 2.4, 1.4], ['lamp', 'W', 4.2, 2.45]],
};

const CONCRETE = 0xb9b3aa;
/** Curtains behind the bands of windows: they are what one sees of the offices from the street. */
const curtains = (cols) => [360, 66, (g, w, h) => { cols.forEach((c, k) => { (g.fillStyle = c), g.fillRect((w * k) / cols.length, 0, w / cols.length, h); }); (g.fillStyle = 'rgba(255,255,255,.12)'), g.fillRect(0, 0, w, h * 0.3); (g.fillStyle = '#d9d8d4'); for (let k = 0; k <= cols.length; k++) g.fillRect((w * k) / cols.length - 2.5, 0, 5, h); g.fillRect(0, 0, w, 4), g.fillRect(0, h - 4, w, 4); }];
const office = {
  name: 'filellinon-nikodimou office', at: AT, seed: 30894, levels: 7, gf: 5, fh: 2.85, back: 1, first: 9, paint: 0xc9c3ba, worn: { W: 0.45 },
  ring: [[35.4, -20.1, 2], [37.3, -19.5, 2], [36.4, -13, 2], [32.7, -13.5, 2], [32.1, -11, 0], [21.5, -13, 0], [11.43, -15.17, 1], [13.3, -25, 0]],
  frames: { W: { wall: 6 }, shop: { wall: 6, from: [0.3, -1.7], to: [9.7, -1.7] }, right: { wall: 6, from: [9.5, -1.7], to: [9.5, 0] }, left: { wall: 6, from: [0.5, 0], to: [0.5, -1.7] } },
  storeys: { 6: [[10.01, 'blind']] },
  plain: [['shop', 0, null, -0.6, 4.3, 0, 0x2f2a28], ['right', 0, null, -0.6, 4.3, 0, CONCRETE], ['left', 0, null, -0.6, 4.3, 0, CONCRETE], ['W', 0, null, 4.25, 5, 0, CONCRETE]],
  panes: [...[0, 1, 4].map((k) => ['W', 0.4, 9.6, 5.95 + k * 2.85, 7.55 + k * 2.85, 0.04, BAND, 0, 3, k + 1]), ['shop', 6.9, 9, 0, 2.7, 0.04, DOOR]],
  boxes: [...[0, 9.6].map((u) => ['W', u, u + 0.41, 5, 19.2, 0, 0.35, CONCRETE]), ...range(5).map((k) => ['W', 0.4, 9.6, 4.9 + k * 2.85, 5.9 + k * 2.85, 0, 0.26, k ? 0xc6c0b6 : CONCRETE]), ['W', 0, 10, 18.9, 19.3, 0, 0.45, CONCRETE], ...[0, 9.2].map((u) => ['W', u, u + 0.8, -0.7, 4.3, -1.6, 0.02, CONCRETE])],
  floors: [['W', [[0, 0], [10, 0], [10, -1.7], [0, -1.7]], 4.27, false, 0x8a847b]],
  boards: [['W', 0.4, 9.6, 11.65, 13.25, 0.06, 'pale'], ['W', 0.4, 9.6, 14.5, 16.1, 0.06, 'blue'], ['shop', 0.6, 2.4, 0, 2.6, 0.05, 'slats'], ['shop', 2.7, 6.7, 0, 2.6, 0.05, 'slats'], ['shop', 2.7, 6.7, 2.62, 3.5, 0.07, 'script', 0.2]],
  pictures: {
    pale: curtains(['#8fa5a6', '#a9bab8', '#9fb2b3', '#7f9698', '#a3b5b6', '#96aaab']), blue: curtains(['#2f3563', '#8890a8', '#2f3563', '#2f3563', '#8890a8', '#2f3563']), slats: shutter('#5a5552', '#2f2c2a'),
    // a name in red handwriting with a star, that no photograph shows clearly enough to read
    script: [400, 88, (g, w, h) => { ground(g, w, h, '#c9c4bb'); g.strokeStyle = '#a62a2a', g.lineWidth = 5, g.lineCap = 'round', g.beginPath(), g.moveTo(130, 60); for (let k = 0; k < 7; k++) g.bezierCurveTo(140 + k * 18, 8 + (k % 3) * 12, 150 + k * 18, 74, 152 + k * 18, 46); g.stroke(); (g.fillStyle = '#c22a2a'), g.beginPath(); for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + (k * Math.PI) / 5, r = k % 2 ? 6 : 15; g.lineTo(296 + r * Math.cos(a), 26 + r * Math.sin(a)); } g.fill(); (g.fillStyle = '#6d8796'), g.fillRect(70, 66, 200, 4); }],
  },
  street: [['orange', 'W', 1.6, 2.4, 1.6], ['palm', 'W', 5.6, 1, 0.3], ['palm', 'W', 6.6, 1, 0.3]],
  glows: [['W', 8, 0.8, 2, 1.6, 1.8, 1.4]],
};

const SAND = 0xe2d5bd, MARBLE = 0xeceae4, BRONZE = 0x5b4c3b, RUST = 0x8d4a3c;
const SIDES = [['E', 16.67, 4], ['N', 27.87, 7]];
const bays = (f) => SIDES.flatMap(([s, l, n]) => range(n).flatMap((k) => f(s, (k * l) / n, ((k + 1) * l) / n, k)));
const hotel = {
  name: 'filellinon-nikodimou hotel', at: AT, seed: 11056, levels: 7, gf: 6.3, fh: 3.1, back: 0, first: 9, style: 5, paint: SAND,
  ring: [[-10.1, 2.3, 1], [-12.5, 18.8, 1], [-28.8, 16.7, 1], [-36.8, 20.3, 2], [-38.7, 15.4, 2], [-36.7, 14.6, 2], [-36.4, 12.3, 2], [-38.3, 10.1, 2], [-37.5, -2.8, 1]],
  frames: { E: { wall: 0 }, S: { wall: 1 }, N: { wall: 8 } },
  storeys: { 0: [[16.67, 'blind']], 1: [[16.43, 'blind']], 8: [[27.87, 'blind']] },
  plain: [['E', 0, null, -0.8, 6.3, 0, 0xcfc2ab], ['N', 0, null, -0.8, 6.3, 0, 0xcfc2ab], ['S', 0, null, -0.8, 6.3, 0, SAND]],
  panes: [
    ...bays((s, a, z, k) => [[s, a + 0.35, z - 0.35, 0.35, 2.75, 0.04, BIG, s === 'E' && k === 1 ? OFFICE : CAFE, 1], [s, a + 0.35, z - 0.35, 3.8, 5.45, 0.04, BIG, OFFICE, 1]]),
    ...SIDES.flatMap(([s, l, n]) => range(6).map((k) => [s, 0.1, l - 0.1, 6.3 + k * 3.1, 9.3 + k * 3.1, 0.03, FRENCH, 0, n, k + 1])), ...range(6).map((k) => ['S', 0.5, 15.9, 6.3 + k * 3.1, 9.4 + k * 3.1, 0.03, WINDOW, 0, 4, k + 1]),
  ],
  boxes: [
    ...SIDES.flatMap(([s, l, n]) => [
      ...range(n + 1).map((k) => { const u = Math.min(l - 0.35, Math.max(0.35, (k * l) / n)); return [s, u - 0.33, u + 0.33, -0.8, 6.05, 0, 0.4, MARBLE]; }), [s, 0.1, l - 0.1, 3.3, 3.75, 0, 0.24, MARBLE], [s, 0.1, l - 0.1, -0.8, 0.32, 0, 0.24, MARBLE], [s, 0.1, l - 0.1, 2.78, 3.28, 0, 0.16, BRONZE],
      // the deep parapet of the first floor, and over it the grid of the rooms
      [s, 0, l, 6.05, 7.45, 0, 1.45, SAND], [s, 0.1, l - 0.1, 6.55, 6.63, 1.45, 1.47, 0x9b8c74], ...range(5).map((k) => [s, 0, l, 9.2 + k * 3.1, 9.5 + k * 3.1, 0, 1.3, SAND]), ...range(n + 1).map((k) => { const u = Math.min(l - 0.12, Math.max(0.12, (k * l) / n)); return [s, u - 0.12, u + 0.12, 9.5, 21.6, 0, 1.28, SAND]; }),
      ...range(4).map((k) => [s, 0.25, l - 0.25, 10.42 + k * 3.1, 10.52 + k * 3.1, 1.08, 1.16, 0xefeae0]),
    ]),
    ...bays((s, a, z) => [[s, z - 1, z - 0.9, 7.45, 8.7, 0.1, 1.2, 0xb0702f]]),
    ['E', 4.6, 8, 3.1, 3.18, 0.3, 1.7, 0x9fb0a4],
    // the end of the balconies towards the crossing is a blind wall that carries the mark of the hotel
    ['N', 0, 3.7, 7.4, 24.55, 0, 1.47, SAND],
  ],
  rails: [['E', 0.8, 12.8, -0.1, 0.95, 3.1, 'bars', IRON], ...SIDES.flatMap(([s, l]) => range(4).map((k) => [s, 0.25, l - 0.25, 9.5 + k * 3.1, 0.92, 1.1, 'bars', RUST]))],
  sweeps: [{ path: [['E', 0], ['E'], ['N', null]], col: SAND, profile: [[0, 24.55], [2, 24.7], [2, 25], [0, 25.05]] }],
  hedges: [['E', 1, 12.5, 2.6, 0.75]],
  boards: [['N', 0.7, 3.1, 7.75, 9.05, 1.53, 'mark', 0.05], ...bays((s, a, z, k) => (s === 'E' || k % 2 === 0 ? [[s, (a + z) / 2 - 1.2, (a + z) / 2 + 1.2, 2.8, 3.26, 0.2, 'name', 0.35]] : []))],
  pictures: { mark: [230, 125, (g, w, h) => {
    ground(g, w, h, '#e2d5bd');
    for (const [d, c] of [[7, '#6a4a3a'], [0, '#c26a48']]) for (const x of [0, 62]) { g.fillStyle = c; for (const s of [-1, 1]) g.beginPath(), g.moveTo(84 + x + d, 108 + d / 2), g.lineTo(84 + x + d + s * 52, 16 + d / 2), g.lineTo(84 + x + d + s * 24, 16 + d / 2), g.lineTo(84 + x + d, 66 + d / 2), g.fill(); }
  }], name: [250, 48, (g, w, h) => { ground(g, w, h, '#4d4032'); says(g, 'NEW', w * 0.36, h * 0.54, 110, 'fat', 40, '#e0ac55'), says(g, 'HOTEL', w * 0.74, h * 0.58, 90, 'plain', 24, '#efe8da'); }] },
  glows: [['E', 2.4, 1.4, 3, 2.4, 1.9, 1.2], ['E', 6.4, 1.6, 3, 2.4, 1.9, 1.2], ['E', 12.5, 1.4, 3.4, 2.4, 1.9, 1.2], ['N', 4, 1.4, 3.4, 2.4, 1.9, 1.2]],
  street: [['plane', 'E', 11.8, 2.6, 0.9], ['bollard', 'N', 1.5, 1.8], ['bollard', 'N', 4.5, 1.8]],
};

const BRICK = '#ab9579', RED = '#8a6350', DOME = 0x8d6a56, EAVE = 0x87594a;
/** Stone in courses with red brick between them, as both the church and its tower have it. */
const masonry = (g, w, h, m) => {
  ground(g, w, h, BRICK);
  for (let y = 0, r = 0; y < h; y += m * 0.36, r++) { (g.fillStyle = RED), g.fillRect(0, y, w, m * 0.07); for (let x = (r % 2) * m * 0.35; x < w; x += m * 0.7) (g.fillStyle = (r * 7 + Math.round(x)) % 3 ? 'rgba(110,78,60,.45)' : 'rgba(225,200,165,.25)'), g.fillRect(x, y, m * 0.06, m * 0.36); }
};
const arch = (g, m, h, u, wide, low, top, col) => { const r = (wide / 2) * m, x = u * m, y = h - top * m + r; g.fillStyle = col, g.beginPath(), g.moveTo(x - r, h - low * m), g.lineTo(x - r, y), g.arc(x, y, r, Math.PI, 0), g.lineTo(x + r, h - low * m), g.fill(); };
const twin = (g, m, h, u, wide, low, top) => { arch(g, m, h, u, wide + 0.5, low - 0.15, top + 0.45, RED), arch(g, m, h, u, wide + 0.1, low, top + 0.2, '#c7a888'); for (const s of [-1, 1]) arch(g, m, h, u + (s * wide) / 4, wide / 2 - 0.12, low + 0.1, top - 0.1, '#2b2623'); };
function facade(g, w, h) {
  const m = w / 18.8; masonry(g, w, h, m);
  for (const u of [3, 14.8]) twin(g, m, h, u, 1.7, 6.1, 8);
  arch(g, m, h, 8.9, 3.3, 5, 8.75, RED), arch(g, m, h, 8.9, 2.9, 5, 8.6, BRICK), twin(g, m, h, 8.9, 1.9, 5.3, 7.9);
  for (const [u, a] of [[8.9, 1.5], [16.9, 1.2]]) arch(g, m, h, u, a + 1, 0, 4, RED), arch(g, m, h, u, a + 0.4, 0, 3.7, '#cdb79c'), arch(g, m, h, u, a, 0, 3.5, '#33251f'), (g.fillStyle = '#5a2620'), g.fillRect((u - a / 2) * m, h - 2.7 * m, a * m, 2.7 * m);
  for (const y of [3, 4.7]) (g.fillStyle = 'rgba(125,62,45,.75)'), g.fillRect(0, h - y * m, 6.6 * m, m * 0.14), g.fillRect(11.4 * m, h - y * m, 4 * m, m * 0.14);
}
const church = {
  name: 'filellinon-nikodimou church', at: AT, seed: 4581, levels: 2, gf: 5.6, fh: 4.2, back: 0, first: 9, style: 5, paint: 0xab9579,
  ring: [[32.8, 21.7, 2], [19.3, 34.8, 2], [9.4, 24.7, 1], [22.9, 11.6, 1]],
  frames: { C: { wall: 2 }, W: { wall: 1 }, N: { wall: 3 }, B: { wall: 0 } },
  storeys: { 0: [[18.81, 'blind']], 1: [[14.14, 'blind']], 2: [[18.81, 'blind']], 3: [[14.14, 'blind']] },
  plain: ['C', 'W', 'N', 'B'].map((s) => [s, 0, null, -0.8, 5.6, 0, 0xa58c70]),
  panes: [],
  boxes: [
    ['C', 0, 18.8, 9.8, 10.05, -0.3, 0.35, EAVE], ['W', 0, 14.1, 9.8, 10.04, -0.3, 0.35, EAVE], ['N', 0, 14.1, 9.8, 10.04, -0.3, 0.35, EAVE],
    // the arms of the cross under the dome, their gables in steps
    ...range(4).map((k) => ['C', 6.9 + k * 0.5, 10.9 - k * 0.5, 10.05 + k * 0.4, 10.45 + k * 0.4, -14, 0.1, k % 2 ? 0x9f8468 : 0xab9579]), ...range(4).map((k) => ['W', 5 + k * 0.5, 9.1 - k * 0.5, 10.04 + k * 0.4, 10.44 + k * 0.4, -18.7, 0.1, k % 2 ? 0x9f8468 : 0xab9579]),
  ],
  rounds: [
    ['C', 9.4, -7.07, 4.7, 9.8, 12, 0xab9579], ['C', 9.4, -7.07, 4.95, 12, 12.2, EAVE],
    ...range(9).map((k) => ['C', 9.4, -7.07, 4.75, 10.4, 11.8, 0x2f2825, -128 + k * 30, -112 + k * 30]),
    ...range(7).map((k) => ['C', 9.4, -7.07, 4.75 * Math.cos((k * Math.PI) / 15), 12.2 + 2.5 * Math.sin((k * Math.PI) / 15), 12.2 + 2.5 * Math.sin(((k + 1) * Math.PI) / 15), DOME]),
  ],
  boards: [['C', 0, 18.8, 0, 9.8, 0.05, 'facade'], ['W', 0, 14.1, 0, 9.8, 0.05, 'facade'], ['N', 0, 14.1, 0, 9.8, 0.05, 'facade']],
  pictures: { facade: [640, 334, facade] },
  hedges: [['C', 2, 17, 10.6, 0.7]],
  street: [['palm', 'C', 9.8, 4.4, 0.7], ['bush', 'C', 6.5, 5, 1.1], ['bush', 'C', 13.5, 4.5, 1.2], ['orange', 'C', 16.8, 7, 1.6]],
};

function belfry(g, w, h) {
  const m = w / 4.79; masonry(g, w, h, m);
  for (const y of [5, 10.4, 17.6]) (g.fillStyle = '#d8bf9c'), g.fillRect(0, h - y * m, w, m * 0.3);
  arch(g, m, h, 2.4, 1.5, 0, 3.4, '#33251f'), twin(g, m, h, 2.4, 1.5, 6.4, 9.2), arch(g, m, h, 2.4, 3.6, 11.6, 16.6, RED); for (const u of [1.35, 2.4, 3.45]) arch(g, m, h, u, 0.85, 12, 15.6, '#2b2623');
}
const tower = {
  name: 'filellinon-nikodimou tower', at: AT, seed: 4580, levels: 4, gf: 5, fh: 5.3, back: 0, first: 9, style: 5, paint: 0xab9579,
  ring: [[10, 37.4, 2], [6.5, 40.7, 1], [3.2, 37.3, 1], [6.6, 34, 2]],
  frames: { A: { wall: 0 }, B: { wall: 1 }, C: { wall: 2 }, D: { wall: 3 } },
  storeys: { 0: [[4.81, 'blind']], 1: [[4.74, 'blind']], 2: [[4.74, 'blind']], 3: [[4.81, 'blind']] },
  plain: ['A', 'B', 'C', 'D'].map((s) => [s, 0, null, -0.8, 5, 0, 0xa58c70]),
  panes: [],
  boxes: [['C', -0.35, 5.1, 20.9, 21.25, -5.15, 0.35, 0xd8bf9c], ['C', 0.6, 4.15, 21.25, 23.4, -4.2, -0.6, 0xab9579], ['C', 0.35, 4.4, 23.4, 23.65, -4.45, -0.35, EAVE], ...range(6).map((k) => ['C', 0.6 + k * 0.29, 4.15 - k * 0.29, 23.65 + k * 0.35, 24 + k * 0.35, -4.2 + k * 0.29, -0.6 - k * 0.29, DOME])],
  boards: [...['A', 'B', 'C', 'D'].map((s) => [s, 0, 4.72, 0, 20.9, 0.05, 'belfry']), ['C', 1.3, 3.45, 21.3, 23.35, -0.55, 'bells'], ['B', 1.3, 3.45, 21.3, 23.35, -0.55, 'bells']],
  pictures: { belfry: [150, 654, belfry], bells: [70, 67, (g, w, h) => { ground(g, w, h, BRICK); for (const u of [0.55, 1.6]) arch(g, w / 2.15, h, u, 0.85, 0.1, 1.8, '#2b2623'); }] },
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_27': { 31582: flats, 30899: old, 30894: office, 11056: hotel, 4581: church }, '17_28': { 4580: tower } };
