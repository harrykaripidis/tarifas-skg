// Three neighbours on Βασιλέως Κωνσταντίνου. Mapillary 379406934388294, 3341022656120814, 970751603741754, 525890096003285 and 480361723426844 (July 2022), 185134767197272, 357841059822882, 382123623771064 and 328695825972506 (May 2022).
// The photos were taken some 3 m further from the walls, and 2 m further along, than their positions say: lengths read off the straightened fronts are therefore stretched by 1.28 here.
import { BIG, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [796, 350];
const GF = 5.8, FH = 3.1, TOP = GF + 6 * FH;
const floors = [0, 1, 2, 3, 4, 5].map((k) => [k, GF + FH * k]);

const slats = (col, dark) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 2; y < h; y += 6) g.fillRect(0, y, w, 2); };
const SHUTTER = [128, 96, slats('#6b4f43', '#4a352d')];
const pleats = (light, dark, n) => (g, w, h) => { const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, dark), f.addColorStop(0.35, light), f.addColorStop(1, light), (g.fillStyle = f), g.fillRect(0, 0, w, h), (g.fillStyle = 'rgba(20,30,40,.22)'); for (let k = 0; k <= n; k++) g.fillRect((w * k) / n - 1, 0, 2, h); };

function pyramids(g, w, h) {
  ground(g, w, h, '#b9a583'); const s = 10;
  for (let y = 0; y < h; y += s) for (let x = 0; x < w; x += s) (g.fillStyle = '#d8c7a4'), g.beginPath(), g.moveTo(x, y), g.lineTo(x + s, y), g.lineTo(x, y + s), g.fill(), (g.fillStyle = '#8f7d60'), g.fillRect(x, y + s - 2, s, 2);
}
/** The metal letters over the shop cannot be read for certain in any photo. */
function letters(g, w, h) {
  ground(g, w, h, '#ddd6c9'), (g.strokeStyle = '#55504a'), (g.lineWidth = 4), g.beginPath();
  for (let k = 0; k < 8; k++) { const x = w * (0.12 + 0.1 * k); g.moveTo(x, h * 0.25), g.lineTo(x, h * 0.75); if (k % 3) g.arc(x + 7, h * 0.58, 7, 0, 5); else g.lineTo(x + 11, h * 0.75); }
  g.stroke();
}
function lobby(g, w, h) {
  ground(g, w, h, '#1f1d1b'); (g.fillStyle = '#34302c'), g.fillRect(0, h * 0.75, w, h * 0.25);
  (g.fillStyle = '#b9702a'), g.fillRect(0, h * 0.6, w * 0.48, h * 0.1), g.fillRect(w * 0.55, h * 0.36, w * 0.28, h * 0.2);
  (g.fillStyle = '#8a4a24'), g.fillRect(w * 0.48, 0, w * 0.035, h * 0.95), g.fillRect(w * 0.84, 0, w * 0.03, h * 0.95);
  (g.fillStyle = 'rgba(200,215,220,.12)'), g.fillRect(w * 0.1, 0, w * 0.2, h);
}
const poster = (g, w, h) => { ground(g, w, h, '#cf6a3c'), (g.fillStyle = '#d9c3a4'), g.fillRect(w * 0.12, h * 0.08, w * 0.76, h * 0.84), (g.strokeStyle = '#c4552c'), (g.lineWidth = 5), g.beginPath(), g.moveTo(w * 0.2, h * 0.2), g.lineTo(w * 0.8, h * 0.8), g.moveTo(w * 0.8, h * 0.25), g.lineTo(w * 0.25, h * 0.75), g.stroke(); };

/** A balcony door or a window in a dark frame, with a pale curtain or blind behind it. */
const glazed = (n, pale) => (g, w, h) => { ground(g, w, h, '#33302d'); for (let k = 0; k < n; k++) { const x = (w * k) / n + 4, b = w / n - 8, f = g.createLinearGradient(x, 0, x + b, h); f.addColorStop(0, pale), f.addColorStop(1, '#5f6b6c'), (g.fillStyle = f), g.fillRect(x, 4, b, h - 8), (g.fillStyle = 'rgba(255,255,255,.18)'), g.fillRect(x + b * 0.2, 4, b * 0.2, h - 8); } };
const RED = 0x9a4c3a, CONCRETE = 0xb5a68b, PLASTER = 0xd9d0bf;
const thirds = [[0.15, 3.45], [3.65, 6.95], [7.15, 10.5]];
const rust = {
  name: 'vas-konstantinou-h1 rust', at: AT, seed: 20228, levels: 7, gf: GF, fh: FH, back: 0, first: 1, sun: true, paint: PLASTER, slab: [0.4, RED],
  ring: [[10.7, 1.7, 0], [10.7, 3.1, 0], [7.5, 7.1, 2], [2.6, 12, 0], [-6.2, 3.6, 1], [2, -3.3, 0]],
  frames: { R: { wall: 4 } },
  storeys: { 4: [[10.72, 'blind']] },
  plain: [['R', 0, null, -0.8, GF, 0, CONCRETE, 0.3]],
  panes: [
    ['R', 3.9, 5.7, 0.35, 2.3, 0.05, SHOP, SMALL], ['R', 7.2, 9.4, 0.1, 2.3, 0.05, SHOP, SMALL],
  ],
  boxes: [
    ...[[0, 0.45], [3.15, 3.6], [6.25, 6.9], [10.2, 10.7]].map(([a, z]) => ['R', a, z, -0.8, 5.4, 0, 0.4, CONCRETE]),
    ...[[0.45, 3.15], [3.6, 6.25], [6.9, 9.55]].flatMap(([a, z]) => [['R', a, z, 2.3, 2.78, 0, 0.2, 0xddd6c9], ['R', a, z, 2.78, 2.9, 0, 0.32, 0xc9b995], ['R', a, z, 2.9, 3.55, 0, 0.24, 0xb9a583], ['R', a, z, 3.55, 3.68, 0, 0.32, 0xc9b995]]),
    ['R', 9.55, 10.2, -0.8, 5.4, 0, 0.2, 0xc4b8a2], ['R', 3.8, 5.9, -0.4, 0.32, 0, 0.5, 0xcfc7b8],
    ...floors.flatMap(([, y]) => [
      ['R', 0, 10.7, y - 0.4, y + 0.02, 0, 1.5, RED],
      ...[3.5, 7].map((u) => ['R', u, u + 0.12, y + 0.02, y + 2.65, 0, 1.1, 0x64302b]),
      ...[0.05, 3.53, 7.03, 10.58].map((u) => ['R', u, u + 0.06, y, y + 2.7, 1.38, 1.44, 0xc9c4ba]),
      ['R', 0.05, 10.65, y + 0.95, y + 1.02, 1.36, 1.46, 0xcbb98f],
    ]),
    ['R', 0, 10.7, TOP - 0.35, TOP + 0.25, 0, 1.5, RED],
  ],
  rails: floors.map(([, y]) => ['R', 0.05, 10.65, y + 0.02, 0.93, 1.41, 'bars', 0x8d8577]),
  cloths: [
    ...[2, 3].flatMap((k) => thirds.map(([a, z]) => ['R', a, z, GF + FH * k + 2.66, 1.35, k === 2 ? 0.8 : 1.1, 0xe3d8b8])),
    ...thirds.map(([a, z]) => ['R', a, z, GF + FH * 5 + 2.66, 1.35, 0.9, 0xdcdcd4]),
  ],
  boards: [
    ['R', 0.5, 3.12, 0, 2.3, 0.06, 'vas-konstantinou-h1 lobby', 0.15], ['R', 7, 9.5, 2.32, 2.76, 0.22, 'vas-konstantinou-h1 letters'], ['R', 9.62, 10.12, 1.6, 2.4, 0.22, 'vas-konstantinou-h1 poster'],
    ...[[0.45, 3.15], [3.6, 6.25], [6.9, 9.55]].flatMap(([a, z]) => [['R', a, z, 2.92, 3.53, 0.26, 'vas-konstantinou-h1 pyramids'], ['R', a + 0.15, z - 0.15, 3.7, 5, 0.06, 'vas-konstantinou-h1 shutter']]),
    ...floors.flatMap(([k, y]) => thirds.map(([a], i) => ['R', a + 0.3, a + 1.6, y + 0.05, y + 2.3, 0.05, 'vas-konstantinou-h1 doors', (k + i) % 3 ? 0 : 0.2])),
    ...floors.flatMap(([, y]) => thirds.map(([a, z]) => ['R', a + 1.65, z - 0.15, y + 0.05, y + 2.3, 0.05, 'vas-konstantinou-h1 shutter'])),
  ],
  pictures: { 'vas-konstantinou-h1 doors': [120, 200, glazed(2, '#d9d8cf')], 'vas-konstantinou-h1 lobby': [300, 264, lobby], 'vas-konstantinou-h1 letters': [260, 46, letters], 'vas-konstantinou-h1 poster': [60, 96, poster], 'vas-konstantinou-h1 pyramids': [270, 60, pyramids], 'vas-konstantinou-h1 shutter': SHUTTER },
  street: [
    ...[0, 4, 8, 12].map((u) => ['clear', 'R', u, 10.9, 3, 'tree']),
    ['mulberry', 'R', 9.1, 1.3, 0.65], ['lamp', 'R', 6.4, 1.3], ['bush', 'R', 4.7, 0.8, 0.5],
  ],
  glows: [['R', 8.3, 1.3, 2.6, 2.2, 1.8, 1]],
};
rust.rails.push(['R', 0, 9.6, -0.1, 0.95, 1.75, 'bars', 0x4d4a3c]);

const WHITE = 0xf6f4ee, OCHRE = 0xd6c093, BAND = 0xcfc4ac, PIER = 0xa88674;
const posts = [0, 2.6, 6.1, 9.55, 12.6, 15.7, 19.1, 22.55];
const bays = posts.slice(1).map((z, i) => [posts[i] + 0.1, z]);
const screen = (k, i, name) => ['L', bays[i][0], bays[i][1], GF + FH * k + 0.95, GF + FH * (k + 1) - 0.27, 1.42, `vas-konstantinou-h1 ${name}`];
const cooler = (g, w, h) => { ground(g, w, h, '#d5d2c8'), (g.fillStyle = '#4a4a48'), g.beginPath(), g.arc(w * 0.4, h * 0.5, h * 0.38, 0, 7), g.fill(), (g.strokeStyle = '#a5a49e'), (g.lineWidth = 2); for (let r = 4; r < h * 0.38; r += 5) g.beginPath(), g.arc(w * 0.4, h * 0.5, r, 0, 7), g.stroke(); };
const scrawl = (g, w, h) => { ground(g, w, h, '#3f6b52'); (g.lineWidth = 3); ['#d8d5c8', '#c98a7a', '#1d2a24'].forEach((c, k) => { (g.strokeStyle = c), g.beginPath(), g.moveTo(w * 0.1, h * (0.3 + 0.2 * k)); for (let x = 1; x < 9; x++) g.lineTo(w * (0.1 + 0.1 * x), h * (0.3 + 0.2 * k + (x % 2 ? -0.12 : 0.1))); g.stroke(); }); };
const white = {
  name: 'vas-konstantinou-h1 white', at: AT, seed: 20232, levels: 7, gf: GF, fh: FH, back: 0, first: 1, sun: true, paint: WHITE, slab: [0.25, WHITE],
  ring: [[24.6, -15, 0], [23.5, -4.8, 2], [19.4, -5, 2], [18.6, 4.8, 0], [10.7, 3.1, 0], [10.7, 1.7, 0], [2, -3.3, 1], [20.2, -18.9, 0]],
  frames: { L: { wall: 6 } },
  storeys: { 6: [[23.98, 'blind']] },
  plain: [['L', 0, 1.9, -0.8, GF, 0, 0xd8ccb2, 0.4], ['L', 1.9, 21.9, -0.8, 2.9, 0, OCHRE, 0.5], ['L', 1.9, 21.9, 2.9, GF, 0, BAND, 0.3], ['L', 21.9, null, -0.8, GF, 0, 0xd9cdb0, 0.5]],
  panes: [
    ['L', 10, 12.5, 0, 2.3, 0.05, DOOR],
  ],
  boxes: [
    ['L', 1.9, 21.9, 2.86, 3.3, 0, 0.12, BAND], ['L', 17.7, 18.6, -0.4, 2.2, 0, 0.05, 0x2b3130], ['L', 9, 9.7, -0.4, 2.2, 0, 0.05, 0x9a6a35], ['L', 9.75, 12.75, 2.32, 2.6, 0, 0.1, 0x3a3632],
    ...[[4.7, 5], [6.6, 6.95], [9.6, 9.95], [12.35, 12.75], [15.2, 15.55], [18.3, 18.75]].map(([a, z]) => ['L', a, z, 3.3, 5.5, 0, 0.18, PIER]), ['L', 19.95, 21.9, 3.3, 5.5, 0, 0.14, 0xc2b699],
    ...[11.3, 12.8, 18.95].map((u) => ['L', u, u + 0.85, 2.95, 3.5, 0.12, 0.45, 0xd5d2c8]),
    ...floors.flatMap(([, y]) => [['L', 0, 22.6, y - 0.25, y + 0.02, 0, 1.5, WHITE], ['L', 0, 22.6, y + 0.02, y + 0.9, 1.38, 1.48, 0xfaf8f3], ['L', 0, 0.1, y + 0.02, y + 0.9, 0, 1.38, WHITE], ['L', 22.5, 22.6, y + 0.02, y + 0.9, 0, 1.38, WHITE]]),
    ['L', 0, 22.6, TOP - 0.25, TOP + 0.75, 0, 1.5, 0xfaf8f3],
    ...posts.map((u) => ['L', u, u + 0.09, GF, TOP + 0.75, 1.48, 1.58, 0xcfcfcb]),
  ],
  rails: [['L', 0, 23.9, -0.1, 0.95, 1.75, 'bars', 0x4d4a3c], ['L', 9.6, 15.3, TOP + 0.75, 0.6, 1.3, 'bars', 0xbdbdb8]],
  cloths: [[4, 'x'], [5, 'x'], [6, 'x']].map(([i]) => ['L', ...bays[i], GF + FH * 3 - 0.3, 1.3, 0.5, 0x8b8c8d]),
  boards: [
    ...[[10, 12.3], [5.1, 6.5]].map(([a, z]) => ['L', a, z, 3.35, 4.95, 0.06, 'vas-konstantinou-h1 pair', 0.15]),
    ...[[2.3, 3.3], [3.9, 5], [13.9, 15.2], [15.7, 17.2], [19.1, 20.4]].map(([a, z]) => ['L', a, z, 0.95, 2.2, 0.06, 'vas-konstantinou-h1 single']),
    ...floors.flatMap(([k, y]) => bays.map(([a, z], i) => ['L', a + 0.35, (k + i) % 3 ? a + 1.7 : z - 0.4, y + 0.05, y + 2.3, 0.05, 'vas-konstantinou-h1 pair', (k + i) % 4 ? 0 : 0.2])),
    ...[[2.2, 4.6], [7, 9.5], [12.8, 15.15], [15.6, 18.25], [18.8, 19.9]].map(([a, z]) => ['L', a, z, 3.35, 5, 0.06, 'vas-konstantinou-h1 roller']),
    ...[11.3, 12.8, 18.95].map((u) => ['L', u + 0.03, u + 0.82, 2.98, 3.47, 0.47, 'vas-konstantinou-h1 cooler']),
    ['L', 0.4, 1.7, 0, 1.1, 0.5, 'vas-konstantinou-h1 scrawl'],
    ...[0, 1, 2].map((i) => screen(5, i, 'green')), ...[1, 2].map((i) => screen(4, i, 'green')), ...[5, 6].map((i) => screen(4, i, 'dusk')),
    ...[1, 2, 3, 5, 6].map((i) => screen(3, i, 'blue')), screen(2, 3, 'blue'), ...[1, 5, 6].map((i) => screen(1, i, 'pale')),
  ],
  pictures: {
    'vas-konstantinou-h1 pair': [180, 150, glazed(2, '#dcdcd4')], 'vas-konstantinou-h1 single': [120, 110, glazed(1, '#c3cfc4')], 'vas-konstantinou-h1 roller': SHUTTER, 'vas-konstantinou-h1 cooler': [80, 50, cooler], 'vas-konstantinou-h1 scrawl': [130, 110, scrawl],
    'vas-konstantinou-h1 green': [128, 80, pleats('#3f8a68', '#2b6249', 7)], 'vas-konstantinou-h1 blue': [128, 80, pleats('#3d86ad', '#2c6485', 4)], 'vas-konstantinou-h1 dusk': [128, 80, pleats('#4d6480', '#35475e', 4)], 'vas-konstantinou-h1 pale': [128, 80, pleats('#9aa6c4', '#7683a3', 4)],
  },
  street: [
    ...[0, 4, 8, 12, 16, 20, 24].map((u) => ['clear', 'L', u, 10.9, 3, 'tree']),
    ['mulberry', 'L', 5.1, 1.3, 0.75], ['mulberry', 'L', 8.5, 1.3, 0.8], ['mulberry', 'L', 12.4, 1.3, 0.45], ['mulberry', 'L', 19.2, 1.3, 0.75], ['lamp', 'L', 1.2, 1.3], ['lamp', 'L', 13.9, 1.3],
  ],
};
white.boxes.push(['L', 0.4, 1.7, -0.3, 1.1, 0, 0.48, 0x3f6b52]);

const STONE = 0xf0eadf, STEEL = 0x4b4a4b, GREY = 0x6b6c70;
const rent = (g, w, h) => {
  ground(g, w, h, '#f1f1ec'), (g.fillStyle = '#3fb2cf'), g.fillRect(0, 0, w * 0.1, h), g.fillRect(w * 0.9, 0, w * 0.1, h);
  says(g, 'ΕΝΟΙΚΙΑΖΕΤΑΙ', w / 2, h * 0.24, w * 0.72, 'plain', h * 0.25, '#3c4144'), says(g, 'FOR RENT', w / 2, h * 0.53, w * 0.7, 'plain', h * 0.25, '#3c4144'), says(g, 'ΙΣΟΓΕΙΟ 200 τ.μ.', w / 2, h * 0.81, w * 0.7, 'plain', h * 0.17, '#6b7072', 400);
};
const flag = (...cols) => (g, w, h) => { cols.forEach((c, k) => ((g.fillStyle = c), g.fillRect((w * k) / cols.length, 0, w / cols.length + 1, h))); (g.fillStyle = 'rgba(0,0,0,.16)'); for (const x of [0.2, 0.55, 0.82]) g.fillRect(w * x, 0, w * 0.09, h); };
const crest = (g, w, h) => { ground(g, w, h, '#dcd4c5'), (g.fillStyle = '#6d6a66'), g.beginPath(), g.arc(w / 2, h / 2, w * 0.47, 0, 7), g.fill(), (g.strokeStyle = '#c9c4ba'), (g.lineWidth = 4), g.beginPath(), g.arc(w / 2, h / 2, w * 0.33, 0, 7), g.stroke(); };
const joints = (f, len) => [0.65, 1.3, 1.95, 2.6, 3.25, 3.9, 4.55, 5.2].map((y) => [f, 0, len, y, y + 0.025, 0, 0.012, 0xb3a999]);
/** Every storey has its slab, and halfway up the glass a second one like it. */
const shelves = (f, a, z) => floors.flatMap(([, y]) => [[f, a, z, y - 0.1, y + 0.18, 0, 1.4, STEEL], [f, a, z, y + 1.42, y + 1.6, 0.9, 1.4, STEEL], [f, a, z, y + 0.5, y + 0.56, 1.34, 1.4, 0x77736e], ...[0.3, 0.63, 0.97].map((t) => [f, a + (z - a) * t, a + (z - a) * t + 0.08, y + 0.18, y + 3, 0.95, 1.03, 0x77736e])]);
const office = {
  name: 'vas-konstantinou-h1 office', at: AT, seed: 20231, levels: 7, gf: GF, fh: FH, back: 0, first: 9, paint: STONE, slab: [0.2, STEEL],
  ring: [[2.6, 25.3, 1], [-10.3, 23.5, 1], [-19.2, 14.7, 1], [-6.2, 3.6, 0], [2.6, 12, 2], [0.9, 13.9, 2], [4.3, 14.5, 0]],
  frames: { S: { wall: 0 }, C: { wall: 1 }, O: { wall: 2 } },
  storeys: { 0: [[13.03, 'blind']], 1: [[12.52, 'blind']], 2: [[17.1, 'blind']] },
  plain: [['O', 0, null, -0.8, GF, 0, STONE], ['S', 0, null, -0.8, GF, 0, 0xd0bfa6], ['C', 0, 1.7, -0.8, GF, 0, STONE], ['C', 1.7, 11, -0.8, GF, 0, GREY], ['C', 11, null, -0.8, GF, 0, STONE]],
  panes: [
    ['O', 4.2, 6, 0, 2.6, 0.05, DOOR], ['O', 4.2, 6, 2.95, 4.75, 0.05, BIG, OFFICE], ['O', 8, 9.3, 0, 2.2, 0.05, BIG, OFFICE], ['O', 8, 9.3, 2.9, 4.75, 0.05, BIG, OFFICE], ['O', 11.4, 13.2, 0, 2.2, 0.05, BIG, OFFICE], ['O', 11.4, 13.2, 3.1, 4.75, 0.05, BIG, OFFICE],
    ['C', 1.8, 5.6, 0, 2.3, 0.05, BIG, OFFICE], ['C', 8.5, 10.3, 0, 3.7, 0.05, BIG, OFFICE],
    ...[[0.8, 2.4], [4.7, 6.1], [7.6, 9.6], [11, 12]].map(([a, z]) => ['S', a, z, 0, 3.3, 0.05, BIG, OFFICE]), ...[1, 2.6, 5, 7.3, 8.8, 11].map((u) => ['S', u, u + 0.65, 4.1, 5.5, 0.05, WINDOW, 0, 1, 1]),
    ...floors.flatMap(([k, y]) => [['O', 2.6, 16.3, y + 0.2, y + 2.95, 0.05, BIG, OFFICE, 10, k + 1], ['S', 0.6, 12.4, y + 0.2, y + 2.95, 0.05, BIG, OFFICE, 8, k + 1], ['C', 0.9, 10.9, y + 0.06, y + 3.04, 0.05, BIG, OFFICE, 8, k + 1]]),
    ['C', 0.9, 10.9, 4.75, GF - 0.04, 0.05, BIG, OFFICE, 8, 1],
  ],
  boxes: [
    ...joints('O', 17.1), ...joints('S', 13.03), ...shelves('O', 1.8, 16.5), ...shelves('S', 0.3, 12.7), ['O', 1.8, 16.5, TOP - 0.12, TOP + 0.15, 0, 1.4, STEEL], ['S', 0.3, 12.7, TOP - 0.12, TOP + 0.15, 0, 1.4, STEEL],
    ...floors.map(([, y]) => ['O', 1.8, 2.6, y + 0.18, y + 3, 0, 0.05, 0x9b8d86]), ...floors.map(([, y]) => ['C', 0.85, 10.95, y - 0.04, y + 0.06, 0, 0.12, 0x55585e]),
    ['O', 3.5, 6.7, 2.65, 2.85, 0, 1.3, STEEL], ['O', 3.55, 3.65, 1.3, 2.65, 0, 0.7, STEEL], ['O', 6.55, 6.65, 1.3, 2.65, 0, 0.7, STEEL], ['O', 8, 9.3, 2.2, 2.9, 0, 0.05, 0x8b8a88], ['O', 11.4, 13.2, 2.2, 3.1, 0, 0.05, 0x8b8a88],
    ['C', -0.5, 11.4, 4.35, 4.6, 0, 1.8, 0x7d7371], ['S', 0, 13, 3.6, 3.85, 0, 0.15, 0xc4b196],
    ['O', 11.3, 11.36, 5.9, 9.6, 1.5, 1.56, 0xb9b9b5], ['O', 12.3, 12.36, 5.9, 9.6, 1.5, 1.56, 0xb9b9b5],
  ],
  boards: [
    ['C', 2.1, 5.5, 2.3, 3.65, 0.08, 'vas-konstantinou-h1 rent'], ['O', 11.45, 13.15, 2.25, 3.05, 0.08, 'vas-konstantinou-h1 rent'], ['O', 12.6, 13.4, 4.85, 5.65, 0.05, 'vas-konstantinou-h1 crest'], ['O', 4.9, 5.3, 2.2, 2.5, 0.08, 'vas-konstantinou-h1 number'],
    ['O', 11.37, 11.95, 7.7, 9.5, 1.53, 'vas-konstantinou-h1 flag'], ['O', 12.37, 12.95, 7.7, 9.5, 1.53, 'vas-konstantinou-h1 blue flag'],
  ],
  pictures: { 'vas-konstantinou-h1 rent': [400, 158, rent], 'vas-konstantinou-h1 crest': [80, 80, crest], 'vas-konstantinou-h1 number': plate(52, 40, '#23262a', [['38', 0.54, 'plain', 32, '#d9d9d4']]), 'vas-konstantinou-h1 flag': [58, 180, flag('#27408f', '#e2b93a', '#b3322e')], 'vas-konstantinou-h1 blue flag': [58, 180, flag('#2b479c')] },
  rails: [['O', 5.9, 10.8, -0.1, 0.95, 1.75, 'bars', 0x4d4a3c]],
  street: [
    ...[0, 4, 8, 12, 16].map((u) => ['clear', 'O', u, 10.9, 3, 'tree']),
    ...[0, 1.3, 2.6, 4, 5.3].map((u) => ['bollard', 'O', u, 1.7]), ['lamp', 'O', 11.1, 1.3], ['mulberry', 'O', 13.4, 1.3, 0.55],
  ],
  glows: [['C', 3.7, 1.3, 3, 2.4, 1.8, 0.8]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '21_28': { 20228: rust, 20232: white, 20231: office } };
