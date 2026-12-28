// Βασιλέως Κωνσταντίνου with Αγίου Σπυρίδωνος in Παγκράτι. Measured on Mapillary 1262590454513270, 475531237311817, 1226927381482322, 1583618565373535 and 1166798323866509 (July 2022), 4714245632012852 and 399526715013092 (March 2022), 911572810239823 (May 2022), the market on 754230205737815 (February 2022, at night).
// The map puts the green strip of the avenue nearer to these houses than it is: the palms stand on the strip of the game, not at their measured distance, or they would be in the road.
import { BIG, DOOR, MARKET, OFFICE, SHOP, WINDOW, ground, says } from './draw.js';

const AT = [642, 477];
const RED = '#b3121f', PALE = 0xd8d3c7, MARBLE = 0xd9d6ce, IRON = 0x2c3a35, POLE = 0x2f5548;

/** Parapet of cast concrete: stars in square holes, the mark of the house at number 18. */
const stars = (n) => (g, w, h) => {
  ground(g, w, h, '#d8d3c7'); const b = w / n;
  for (let k = 0; k < n; k++) {
    const x = b * (k + 0.14), y = h * 0.2, a = b * 0.72, c = h * 0.6;
    (g.fillStyle = '#5c564c'), g.fillRect(x, y, a, c), (g.strokeStyle = '#cfc9bc'), (g.lineWidth = 2.2), g.beginPath();
    g.moveTo(x, y), g.lineTo(x + a, y + c), g.moveTo(x + a, y), g.lineTo(x, y + c), g.moveTo(x + a / 2, y), g.lineTo(x + a / 2, y + c), g.moveTo(x, y + c / 2), g.lineTo(x + a, y + c / 2), g.stroke();
  }
};
const strokes = (g, x, y, wide, col) => { g.fillStyle = col; for (let k = 0; k < wide; k += 9) g.fillRect(x + k, y, 6, 3); };
const logo = (g, x, y, s) => { g.fillStyle = '#f3ecec'; for (const [a, b] of [[0, 0], [1, 0], [0, 1], [2, 1], [1, 2]]) g.fillRect(x + a * s, y + b * s, s, s); };
function shopDoor(g, w, h) {
  ground(g, w, h, '#23282b'), (g.fillStyle = '#7d1019'), g.fillRect(0, h * 0.2, w * 0.4, h * 0.8);
  (g.fillStyle = '#b9bcbc'), g.fillRect(w * 0.4, h * 0.2, 6, h * 0.8), g.fillRect(w * 0.94, h * 0.2, 6, h * 0.8);
  (g.fillStyle = '#dfe6ea'), g.fillRect(w * 0.48, h * 0.42, w * 0.12, h * 0.17), g.fillRect(w * 0.74, h * 0.4, w * 0.1, h * 0.15), (g.fillStyle = '#2f62a8'), g.fillRect(w * 0.5, h * 0.45, w * 0.08, h * 0.09);
  (g.fillStyle = RED), g.fillRect(0, 0, w, h * 0.2), says(g, 'block', w * 0.27, h * 0.09, w * 0.3, 'plain', h * 0.12, '#f3e6e6'), strokes(g, w * 0.55, h * 0.14, w * 0.36, '#e3a5a8');
}
function shopWindow(g, w, h) {
  ground(g, w, h, '#2a3033'), (g.fillStyle = '#596468'), g.fillRect(w * 0.1, h * 0.25, w * 0.25, h * 0.55), (g.fillStyle = '#e9e6e2'), g.fillRect(w * 0.7, h * 0.24, w * 0.2, h * 0.3), (g.fillStyle = RED), g.fillRect(w * 0.7, h * 0.3, w * 0.2, h * 0.08);
  g.fillRect(0, 0, w, h * 0.19), g.fillRect(0, h * 0.84, w, h * 0.16), g.fillRect(0, 0, 6, h), g.fillRect(w - 6, 0, 6, h);
  says(g, 'block', w * 0.2, h * 0.09, w * 0.3, 'plain', h * 0.11, '#f3e6e6'), says(g, 'ΠΟΡΤΕΣ ΑΣΦΑΛΕΙΑΣ', w * 0.68, h * 0.07, w * 0.55, 'plain', h * 0.05, '#f3e6e6'), strokes(g, w * 0.42, h * 0.125, w * 0.5, '#e3a5a8'), strokes(g, w * 0.4, h * 0.92, w * 0.5, '#e3a5a8');
}
function panel(g, w, h) {
  ground(g, w, h, RED), logo(g, w * 0.05, h * 0.12, h * 0.12), says(g, 'block', w * 0.68, h * 0.3, w * 0.5, 'plain', h * 0.24, '#f3e6e6');
  says(g, 'ΠΟΡΤΕΣ', w * 0.68, h * 0.62, w * 0.5, 'plain', h * 0.13, '#f3e6e6'), says(g, 'ΑΣΦΑΛΕΙΑΣ', w * 0.68, h * 0.78, w * 0.5, 'plain', h * 0.13, '#f3e6e6'), strokes(g, w * 0.06, h * 0.92, w * 0.3, '#e3a5a8');
}
function covered(g, w, h) { ground(g, w, h, '#93a596'); (g.fillStyle = '#7d8f82'); for (let k = 1; k < 4; k++) g.fillRect((w * k) / 4, 0, 2, h); (g.strokeStyle = '#5b5f59'), (g.lineWidth = 6), g.strokeRect(0, 0, w, h); }
function entrance(g, w, h) { ground(g, w, h, '#22211f'); (g.fillStyle = '#4d514f'); for (const x of [0.12, 0.42, 0.7]) g.fillRect(w * x, h * 0.22, w * 0.2, h * 0.74); (g.strokeStyle = '#6d675a'), (g.lineWidth = 3), g.strokeRect(w * 0.05, h * 0.1, w * 0.9, h * 0.9), (g.fillStyle = '#b7ad8f'), g.fillRect(w * 0.64, h * 0.5, 4, h * 0.18); }
function shutter(g, w, h) { ground(g, w, h, '#c9c0ae'), (g.fillStyle = '#5e5243'), g.fillRect(8, 8, w - 16, h - 12); (g.fillStyle = '#4a4034'); for (let y = 14; y < h - 6; y += 7) g.fillRect(8, y, w - 16, 2); }
/** Shutters behind a grille of iron. */
function barred(g, w, h) { ground(g, w, h, '#c9c5b9'); (g.fillStyle = '#98948a'); for (let y = 5; y < h; y += 7) g.fillRect(0, y, w, 2); (g.fillStyle = '#3a3733'), g.fillRect(w / 2 - 2, 0, 4, h); for (let x = 3; x < w; x += 15) g.fillRect(x, 0, 3, h); g.fillRect(0, h * 0.12, w, 3), g.fillRect(0, h * 0.84, w, 3); }
const scrawl = (back) => (g, w, h) => {
  ground(g, w, h, back); (g.fillStyle = 'rgba(0,0,0,.12)'); for (let y = 6; y < h; y += 10) g.fillRect(0, y, w, 2);
  (g.strokeStyle = '#2a2a2c'), (g.lineWidth = 4), g.beginPath(), g.moveTo(w * 0.15, h * 0.7); for (let k = 0; k < 9; k++) g.quadraticCurveTo(w * (0.15 + 0.08 * k), h * (k % 2 ? 0.95 : 0.25), w * (0.22 + 0.08 * k), h * (k % 3 ? 0.45 : 0.75)); g.stroke();
};
const street = (text) => [150, 90, (g) => { ground(g, 150, 90, '#1f4a93'), says(g, text[0], 75, 30, 136, 'plain', 20, '#eef2f8'), says(g, text[1], 75, 60, 136, 'plain', 20, '#eef2f8'); }];

const up = [0, 1, 2, 3, 4, 5], F = 5.5, H = 3.2, D = 1.3;
const parapet = (f, a, z, name) => ({
  boxes: up.flatMap((k) => { const y = F + H * k; return [[f, a, z, y, y + 1, D - 0.1, D, PALE], [f, a, a + 0.1, y, y + 1, 0, D - 0.1, PALE], [f, z - 0.1, z, y, y + 1, 0, D - 0.1, PALE]]; }),
  boards: up.map((k) => [f, a, z, F + H * k, F + H * k + 1, D + 0.02, name]),
});
const front = parapet('K', 3, 18.5, 'starsLong'), side = parapet('S', 0.8, 7.6, 'starsShort');
const block = {
  name: 'konstantinou-spyridonos block', at: AT, seed: 22814, levels: 7, gf: F, fh: H, back: 0, first: 1, sun: true, paint: 0xc6b698, slab: [0.2, PALE],
  ring: [[13.2, 9.5, 1], [5.7, -0.5, 1], [23.1, -15.2, 0], [30.1, -5.1, 1]],
  frames: { S: { wall: 0 }, K: { wall: 1 }, B: { wall: 3 } },
  storeys: {
    0: [[0.8, 'blind'], [7.6, 'flats', { rail: 'none', cloth: false, deep: D }], [12.47, 'blind']],
    1: [[3, 'blind'], [18.5, 'flats', { rail: 'none', cloth: false, deep: D }], [22.82, 'blind']],
    3: [[22.27, 'blind']],
  },
  plain: [['S', 0, null, -0.8, F, 0, 0x94866f, 0.35], ['K', 0, null, 3, F, 0, 0x968871, 0.25], ['K', 0, null, -0.8, 3, 0, MARBLE, 0.3], ['B', 0, null, -0.8, F, 0, 0x94866f, 0.4]],
  panes: [
    ...up.flatMap((k) => { const y = F + H * k; return [['K', 19.1, 21.7, y, y + H - 0.02, 0.04, WINDOW, 0, 1, k + 1], ['K', 0.4, 2.9, y, y + H - 0.02, 0.04, WINDOW, 0, 1, k + 1], ['S', 8.3, 11.1, y, y + H - 0.02, 0.04, WINDOW, 0, 1, k + 1], ['B', 3, 5.8, y, y + H - 0.02, 0.04, WINDOW, 0, 1, k + 1], ['B', 14, 16.8, y, y + H - 0.02, 0.04, WINDOW, 0, 1, k + 1]]; }),
  ],
  boxes: [
    ...front.boxes, ...side.boxes,
    ['K', 10.8, 11.3, -0.8, 4, 0, 0.18, 0xcac6bd], ['K', 13.7, 14.2, -0.8, 4, 0, 0.18, 0xcac6bd], ['K', 11.3, 13.7, 3.6, 4, 0, 0.18, 0xcac6bd],
    ['S', 0.8, 1.9, 2.95, 3.7, 0, 0.35, 0xd6d4cc], ['S', 0.9, 1.8, 2.3, 2.85, 0, 0.32, 0xc4c1b8], ['S', 8.5, 9.6, 3.2, 3.85, 0, 0.35, 0xc4c1b8], ['S', 3.7, 4.2, 2, 2.4, 0, 0.03, 0x1d1b19], ['S', 8.6, 10.3, 0.9, 2.3, 0, 0.03, 0x57503f],
    ['K', 0, 22.82, 24.7, 24.95, 0, 0.5, PALE], ['S', 0, 12.47, 24.71, 24.94, 0, 0.4, PALE],
  ],
  cloths: [['K', 3.4, 9.4, F + H * 5 - 0.3, 1.2, 0.5, 0x2c7a5c], ['K', 3.4, 9, F + H * 4 - 0.3, 1.2, 0.5, 0x2f6d55], ['S', 1, 7.2, 24.4, 1.2, 0.5, 0x2c8a6c]],
  boards: [
    ...front.boards, ...side.boards, ...[[1.4, 3], [5, 6.2], [7.7, 9.2], [14.9, 16.5], [19.7, 21.3]].map(([a, z]) => ['K', a, z, 3.6, 5, 0.05, 'shutter']), ...[[0.7, 2.1], [4.6, 5.9], [8.3, 9.9]].map(([a, z]) => ['S', a, z, 3.95, 5.25, 0.05, 'shutter']),
    ['K', 0.5, 3.4, 0, 2.4, 0.05, 'covered'], ['K', 4.1, 6.8, 0, 2.4, 0.05, 'covered'], ['K', 7.6, 10.1, 0, 2.4, 0.05, 'covered'], ['K', 11.3, 13.7, 0, 3.6, 0.05, 'entrance'], ['K', 14.7, 16.8, 0, 2.3, 0.05, 'garage'],
    ['K', 17.5, 19.6, 0, 2.5, 0.06, 'shopDoor', 0.35], ['K', 20.45, 22.5, 0.15, 2.5, 0.06, 'shopWindow', 0.35], ['S', 0.85, 2.35, 0.8, 2.1, 0.06, 'panel'],
    ['S', 0.1, 0.6, 3.75, 4.05, 0.05, 'plateS'], ['K', 22.15, 22.65, 3.75, 4.05, 0.05, 'plateK'],
  ],
  pictures: {
    shutter: [150, 130, shutter], starsLong: [620, 40, stars(14)], starsShort: [272, 40, stars(7)], covered: [200, 180, covered], entrance: [240, 340, entrance], garage: [160, 170, (g, w, h) => { ground(g, w, h, '#aeb0ac'); (g.fillStyle = '#8f918d'); for (let y = 6; y < h; y += 12) g.fillRect(0, y, w, 2); }],
    shopDoor: [260, 325, shopDoor], shopWindow: [260, 305, shopWindow], panel: [195, 170, panel], plateS: street(['ΑΓΙΟΥ', 'ΣΠΥΡΙΔΩΝΟΣ']), plateK: street(['ΛΕΩΦΟΡΟΣ', 'ΒΑΣ. ΚΩΝΣΤΑΝΤΙΝΟΥ']),
  },
  floors: up.flatMap((k) => [['K', [[3, 0], [18.5, 0], [18.5, D - 0.02], [3, D - 0.02]], F + H * k - 0.23, false, 0x7c8a80], ['S', [[0.8, 0], [7.6, 0], [7.6, D - 0.02], [0.8, D - 0.02]], F + H * k - 0.23, false, 0x7c8a80]]),
  rounds: [['K', 13.9, 2.35, 0.11, -0.3, 8.6, POLE]],
  glows: [['K', 20, 1.2, 4, 2.6, 1.6, 0.8]],
  rails: [['K', 0.4, 9.4, -0.1, 0.95, 2.7, 'bars', IRON], ['K', 14.4, 21.8, -0.1, 0.95, 2.7, 'bars', IRON]],
  street: [
    ['mulberry', 'K', 0.5, 2, 0.75], ['mulberry', 'K', 5.4, 1.9, 0.75], ['orange', 'K', 10.6, 1.9, 0.6], ['lamp', 'K', 17.2, 2.3], ['clear', 'K', 13.5, 9.3, 3, 'tree'], ['clear', 'K', 2, 11.7, 0.8, 'tree'],
    ['palm', 'K', 5, 9.5, 1.05], ['fan', 'K', 8.5, 9.8, 1], ['palm', 'K', 12, 9.5, 1.05], ['fan', 'K', 15.6, 9.8, 1], ['palm', 'K', 19, 9.5, 1.05],
  ],
};

const G = 5.7, h = 3.1, PINK = 0xc4a188, CREAM = 0xe9d8ae, LEDGE = 0xcfae97;
const pink = {
  name: 'konstantinou-spyridonos pink', at: AT, seed: 22825, levels: 7, gf: G, fh: h, back: 0, first: 1, sun: true, paint: 0xdcbfa4, slab: [0.24, 0xe9e1d0],
  ring: [[-6.1, 37.4, 0], [-20.8, 26.7, 1], [1.2, 6.9, 1], [10.6, 18.4, 1]],
  frames: { K: { wall: 1 }, S: { wall: 2 }, B: { wall: 3 } },
  flats: { rail: 'ornate', iron: 0x4b453e, cloth: false },
  storeys: { 1: [[9.2, 'flats'], [13, 'blind', { tint: CREAM }], [29.64, 'flats']], 2: [[5, 'blind'], [14.83, 'flats']], 3: [[12.6, 'flats'], [25.25, 'flats']] },
  plain: [['K', 0, null, -0.8, G, 0, PINK, 0.15], ['S', 0, null, -0.8, G, 0, PINK, 0.25], ['B', 0, null, -0.8, G, 0, PINK, 0.25]],
  panes: [
    ...up.flatMap((k) => { const y = G + h * k; return [['K', 9.8, 12.4, y, y + h - 0.02, 0.04, WINDOW, 0, 1, k + 1], ['S', 1.1, 3.7, y, y + h - 0.02, 0.04, WINDOW, 0, 1, k + 1]]; }),
  ],
  boxes: [
    ['K', -0.06, 18.6, 1.9, 2.12, 0, 0.08, LEDGE], ['K', 23, 29.64, 1.9, 2.12, 0, 0.08, LEDGE], ['S', 0, 14.89, 1.91, 2.11, 0, 0.08, LEDGE],
    ['K', 9.2, 9.5, 2.12, G, 0, 0.07, LEDGE], ['K', 18.6, 19.2, -0.8, 5.1, 0, 0.12, 0xc3bdb4], ['K', 22, 22.8, -0.8, 5.1, 0, 0.12, 0xc3bdb4], ['K', 19.2, 22, 4.1, 5.1, 0, 0.12, 0xc3bdb4], ['K', 18.2, 23.2, 5.1, 5.28, 0, 0.9, 0xe9e1d0],
    ['K', 13.5, 14.4, 3.7, 4.3, 0, 0.35, 0xd6d4cc], ['K', 0, 29.64, 24.3, 24.55, 0, 0.8, 0xe9e1d0], ['S', 0, 14.83, 24.31, 24.54, 0, 0.8, 0xe9e1d0],
  ],
  cloths: [['K', 13.3, 21, G + 2 * h - 0.3, 1.5, 1.1, 0x1f8a63], ['K', 21.3, 29.3, G + 2 * h - 0.3, 1.5, 1.1, 0x23906a], ['K', 1.5, 6.8, G + 5 * h - 0.3, 1.2, 1, 0x1f9a6c]],
  boards: [
    ['K', 1.1, 4.7, 3, 4.9, 0.05, 'covered2'], ['K', 5.3, 9.1, 3, 4.9, 0.05, 'covered2'], ['S', 10.6, 13.8, 3, 4.9, 0.05, 'covered2'],
    ...[[2, 3.7], [6, 7.7], [9.2, 10.8], [11.6, 13], [14.9, 16.4], [25, 26.6], [27.8, 29.2]].map(([a, z]) => ['K', a, z, 0.1, 1.55, 0.06, 'barred']), ...[[6.4, 8.2], [10.8, 12.6]].map(([a, z]) => ['S', a, z, 0.1, 1.55, 0.06, 'barred']),
    ...[['K', 10.4, 11.9], ['K', 15, 16.6], ['K', 24.4, 26], ['K', 27.6, 29.2], ['S', 7.4, 9.2], ['S', 2, 3.6], ['B', 2, 4], ['B', 8, 10], ['B', 14, 16], ['B', 20, 22]].map(([f, a, z]) => [f, a, z, 3.1, 4.8, 0.05, 'shutter2']),
    ['K', 19.2, 22, 0, 4.1, 0.06, 'entrance2'], ['K', 1.3, 1.9, 2.3, 2.65, 0.05, 'plateK2'], ['S', 14.1, 14.7, 2.3, 2.65, 0.05, 'plateS2'],
  ],
  rounds: [['K', 6.6, 2.6, 0.11, -0.3, 8.6, POLE]],
  pictures: { covered2: [240, 126, covered], shutter2: [150, 130, shutter], barred: [150, 130, barred], entrance2: [240, 340, entrance], plateK2: street(['ΛΕΩΦΟΡΟΣ', 'ΒΑΣ. ΚΩΝΣΤΑΝΤΙΝΟΥ']), plateS2: street(['ΑΓΙΟΥ', 'ΣΠΥΡΙΔΩΝΟΣ']) },
  rails: [['K', 1.5, 18.8, -0.1, 0.95, 2.9, 'bars', IRON], ['K', 22.6, 29.4, -0.1, 0.95, 2.9, 'bars', IRON]],
  street: [
    ['orange', 'K', 11.3, 2.2, 1.1], ['orange', 'K', 17.6, 2.2, 0.6], ['mulberry', 'K', 24.5, 2.2, 0.8], ['lamp', 'K', 0.9, 2.3], ['lamp', 'K', 21, 2.4],
    ['clear', 'K', 5.6, 12.9, 0.8, 'tree'], ['palm', 'K', 3.4, 12.6, 1], ['palm', 'K', 11, 12.6, 1.05],
  ],
};

const across = {
  name: 'konstantinou-spyridonos across', at: AT, seed: 7822, levels: 7, gf: 4.8, fh: 3, back: 0, first: 1, sun: true, paint: 0xcfc8b6, slab: [0.22, 0xd6d1c4],
  ring: [[-45.5, -22.6, 1], [-33.6, -33.3, 1], [-19.9, -18.3, 1], [-31.7, -7.5, 0]],
  frames: { R: { wall: 0 }, L: { wall: 1 }, K: { wall: 2 } },
  flats: { rail: 'bars', iron: 0xb9b6ac },
  storeys: { 0: [[8, 'flats'], [15.99, 'flats']], 1: [[1.4, 'blind'], [10.4, 'flats'], [20.4, 'flats']], 2: [[14.4, 'flats'], [15.99, 'blind']] },
  plain: [['K', 0, null, -0.8, 4.8, 0, 0xbfb8a6, 0.4], ['L', 0, null, -0.8, 4.8, 0, 0xc6bda6, 0.3], ['R', 0, null, -0.8, 4.8, 0, 0xbfb8a6, 0.4]],
  panes: [
    ['K', 0.9, 2.6, 1.9, 4.2, 0.04, SHOP, OFFICE], ['L', 7, 8.6, 0, 2.6, 0.04, DOOR],
  ],
  boxes: [['K', 0, 15.99, 1.7, 1.86, 0, 0.1, 0xd6d1c4], ['K', 11.4, 13.1, 0.7, 1.5, 0, 0.03, 0x34302b], ['K', 15.2, 16.02, -0.8, 4.8, 0, 0.12, 0xd9d4c6], ['L', 2.4, 5.6, -0.6, 3.1, 0, 0.03, 0x4c463d], ['K', 0, 15.99, 22.8, 23.05, 0, 0.7, 0xd6d1c4]],
  boards: [...[['K', 4, 5.6], ['K', 6.9, 8.5], ['K', 11.7, 13.2], ['L', 0.5, 1.6]].map(([f, a, z]) => [f, a, z, 2.7, 4.1, 0.05, 'shutter3']), ['K', 0.3, 2.6, 0, 1.6, 0.05, 'scrawl'], ['K', 7.6, 9.5, 0, 1.6, 0.05, 'scrawl'], ['K', 13.4, 15, 0.1, 1.5, 0.05, 'scrawl2']],
  pictures: { shutter3: [150, 130, shutter], scrawl: [230, 160, scrawl('#9d998e')], scrawl2: [170, 150, scrawl('#bfb8a6')] },
};

/** The name after the first letters cannot be read on the photo: strokes stand for it. */
const market = (g, w, h) => {
  ground(g, w, h, '#c9c6b6'), says(g, 'MARKET', w * 0.13, h * 0.3, w * 0.2, 'plain', h * 0.3, '#4a4a40');
  (g.strokeStyle = '#34342e'), (g.lineWidth = h * 0.09), g.beginPath(), g.arc(w * 0.31, h * 0.45, h * 0.27, 0, Math.PI), g.closePath(), g.stroke(), g.beginPath(), g.arc(w * 0.31, h * 0.42, h * 0.14, Math.PI, 0), g.stroke();
  (g.fillStyle = '#34342e'); for (let k = 0; k < 7; k++) g.fillRect(w * (0.42 + 0.07 * k), h * (k % 3 ? 0.42 : 0.28), w * 0.045, h * (k % 3 ? 0.3 : 0.44));
};
const shop = {
  name: 'konstantinou-spyridonos market', at: AT, seed: 22846, levels: 6, gf: 4.8, fh: 2.96, back: 0, first: 1, sun: true, paint: 0xcdc3ae, slab: [0.22, 0xd9d4c7],
  ring: [[36.4, 10.9, 0], [22.1, 22.1, 1], [16.2, 13.2, 1], [28.4, 3, 0]],
  frames: { S: { wall: 1 }, B: { wall: 2 } },
  storeys: { 1: [[10.68, 'flats']], 2: [[7.9, 'flats'], [15.9, 'flats']] },
  plain: [['S', 0, null, -0.8, 4.8, 0, 0xb9b3a3, 0.2], ['B', 0, null, -0.8, 4.8, 0, 0xb9b3a3, 0.3]],
  panes: [['S', 2.4, 5.6, 0.1, 3, 0.05, BIG, MARKET], ['S', 6.6, 9.3, 0.9, 3, 0.05, SHOP, MARKET], ['B', 12, 15, 0.9, 3, 0.05, SHOP, MARKET]],
  boxes: [['S', 0, 10.68, 3.9, 4.6, 0, 0.12, 0xc9c6b6], ['B', 10.8, 15.9, 3.9, 4.6, 0, 0.12, 0xc9c6b6], ['S', 0.6, 1.8, -0.8, 3.9, 0, 0.1, 0xa8a496], ['S', 5.7, 6.4, -0.8, 3.9, 0, 0.1, 0xd2cebf]],
  cloths: [['S', 2.2, 10.4, 3.85, 1.7, 0.9, 0xb9bba6]],
  boards: [['S', 2.2, 7.6, 3.92, 4.58, 0.14, 'market', 0.3], ['B', 11, 15.7, 3.92, 4.58, 0.14, 'market', 0.3]],
  pictures: { market: [560, 68, market] },
  glows: [['S', 4.4, 1.2, 3.4, 2.6, 1.8, 1.4]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '20_28': { 22814: block, 22825: pink, 7822: across, 22846: shop } };
