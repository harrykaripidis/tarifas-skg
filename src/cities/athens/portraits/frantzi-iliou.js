// Αμβροσίου Φραντζή with Ηλία Ηλιού and Πρόκνης. Measured on Mapillary 1125787265493040, 1710576359460043 (June 2023) and, for what those miss,
// 1174493163408762, 376238081350522, 1226502058148974, 448025830584314, 1259206028222054, 3820079518115742, 1199485707572709 (July 2022).
// The map draws the petrol station as tall houses: here 11483 is its shop and 11485 the white house beside it, and the roof stands on frames of its own over the forecourt.
import { BIG, CAFE, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [-365, 1928];
const five = [0, 1, 2, 3];

const BROWN = 0x59463b, TAN = '#a88d70';
/** Pressed metal panels under the windows, each a flat pyramid. */
const pressed = (n) => (g, w, h) => {
  const b = w / n;
  for (let k = 0; k < n; k++) {
    const x = k * b, c = [x + b / 2, h / 2], t = (col, ...p) => { (g.fillStyle = col), g.beginPath(), g.moveTo(...c); for (const q of p) g.lineTo(...q); g.fill(); };
    t('#c2a686', [x, 0], [x + b, 0]), t('#8d745b', [x, h], [x + b, h]), t(TAN, [x, 0], [x, h]), t('#9a8066', [x + b, 0], [x + b, h]);
    (g.fillStyle = '#4a3a31'), g.fillRect(x, 0, 3, h);
  }
};
const echo = (g, w, h) => { ground(g, w, h, '#2b3b86'), says(g, 'ΗΧΩ', w * 0.2, h * 0.54, w * 0.27, 'plain', h * 0.82, '#f2cf2e', 800), says(g, 'ΕΚΦΡΑΣΗ', w * 0.66, h * 0.54, w * 0.56, 'plain', h * 0.68, '#f1f1ee'); };
const echo2 = (g, w, h) => { ground(g, w, h, '#24508f'), says(g, 'ΗΧΩ', w / 2, h * 0.3, w * 0.55, 'plain', h * 0.5, '#f2cf2e', 800), says(g, 'ΕΚΦΡΑΣΗ', w / 2, h * 0.76, w * 0.86, 'plain', h * 0.4, '#f2cf2e'); };
const yellow = (g, w, h) => { ground(g, w, h, '#e3e38c'), says(g, 'ΗΧΩ', w / 2, h * 0.3, w * 0.55, 'plain', h * 0.32, '#24677f', 800), says(g, 'ΕΚΦΡΑΣΗ', w / 2, h * 0.56, w * 0.6, 'plain', h * 0.15, '#24677f'); (g.strokeStyle = '#d9d6cc'), (g.lineWidth = 7), g.strokeRect(0, 0, w, h); };
const billboard = (g, w, h) => {
  ground(g, w, h, '#26292d'); (g.strokeStyle = '#a9adb0'), (g.lineWidth = 5), g.strokeRect(0, 0, w, h);
  (g.fillStyle = '#e9ebea'), g.beginPath(), g.arc(w / 2, h * 0.24, w * 0.17, 0, 7), g.fill(), g.beginPath(), g.ellipse(w / 2, h * 0.45, w * 0.26, h * 0.022, 0, 0, 7), g.fill();
  says(g, 'HI-FI', w / 2, h * 0.61, w * 0.6, 'plain', h * 0.055, '#e9ebea'); ['Home Cinema', 'Projectors', 'TV'].forEach((t, k) => says(g, t, w / 2, h * (0.79 + 0.055 * k), w * 0.8, 'plain', h * 0.036, '#e9ebea'));
};
const hifi = {
  name: 'frantzi-iliou hifi', at: AT, seed: 30504, levels: 5, gf: 4.4, fh: 2.9, back: 0, first: 9, paint: BROWN, slab: [0.1, 0x4a3a31],
  ring: [[20.8, -26.5, 0], [23.3, -18.5, 1], [11.5, -14.8, 1], [10.1, -19.3, 1], [6.7, -18.2, 1], [5.6, -21.6, 0]],
  frames: { H: { wall: 1 }, B: { wall: 2 }, C: { wall: 3 }, W: { wall: 4 } },
  storeys: { 1: [[12.37, 'blind']], 2: [[4.71, 'blind']], 3: [[3.57, 'blind']], 4: [[3.57, 'blind']] },
  cloths: [],
  plain: [['H', 0, null, -0.8, 4.4, 0, 0x6b625b], ['B', 0, null, -0.8, 4.4, 0, 0x6b625b], ['C', 0, null, -0.8, 4.4, 0, 0xcfcbc1], ['W', 0, null, -0.8, 4.4, 0, 0xcfcbc1]],
  panes: [
    ...five.flatMap((k) => { const y = 5.5 + 2.9 * k; return [['H', 0.1, 12.2, y, y + 1.65, 0.95, WINDOW, OFFICE, 10, k + 1], ['W', 0.1, 3.5, y, y + 1.65, 0.05, WINDOW, OFFICE, 3, k + 1], ['C', 0.1, 3.4, y, y + 1.65, 0.05, WINDOW, OFFICE, 3, k + 1]]; }),
    ['H', 2.6, 8.9, 0.3, 2.8, 0.05, SHOP, SMALL, 4], ['H', 10.7, 12.2, 0.1, 2.9, 0.05, DOOR], ['B', 0.4, 4.4, 0.3, 2.8, 0.05, BIG, SMALL, 2], ['C', 0.5, 3.1, 0.3, 2.8, 0.05, BIG, SMALL],
  ],
  boxes: [
    ['H', 0, 12.35, 4.4, 16.2, 0, 0.9, BROWN], ['B', -0.05, 5.6, 4.4, 16.3, 0, 0.6, 0x3a3532],
    ...[0, 1.21, 2.42, 3.63, 4.84, 6.05, 7.26, 8.47, 9.68, 10.89, 12.2].map((u) => ['H', u, u + 0.1, 4.4, 16.2, 0.9, 1.04, 0x3d3029]), ...[0, 1.15, 2.3, 3.45].map((u) => ['W', u, u + 0.1, 4.4, 16, 0, 0.12, 0x3d3029]),
    ['H', 2.1, 2.5, -0.8, 2.95, 0, 0.12, 0xd8d5cc], ['H', 10.1, 10.6, -0.8, 4.4, 0, 0.15, 0xa3978a], ['W', 0, 3.55, -0.8, 0.75, 0, 0.1, 0xc3beb3],
    ...[1.5, 6, 10.8].flatMap((u) => [['H', u, u + 0.05, 16.2, 16.9, 0.8, 0.85, 0x3a3a3a], ['H', u - 0.15, u + 0.2, 16.85, 17, 0.8, 1.7, 0x3a3a3a]]),
  ],
  boards: [
    ...five.flatMap((k) => { const y = 4.42 + 2.9 * k; return [['H', 0.02, 12.3, y, y + 1.02, 0.94, 'press'], ['W', 0.02, 3.55, y, y + 1.02, 0.04, 'press3'], ['C', 0.02, 3.55, y, y + 1.02, 0.04, 'press3']]; }),
    ['H', 0.05, 8.9, 3, 4, 0.1, 'echo', 0.35], ['B', 0.05, 4.65, 3, 3.9, 0.1, 'echo', 0.35], ['W', 0.05, 3.5, 2.95, 4.15, 0.12, 'echo2', 0.35], ['W', 0.25, 3.3, 0.75, 2.8, 0.1, 'yellow', 0.12], ['H', 0.1, 2.05, 0.6, 2.8, 0.08, 'yellow', 0.12],
    ['H', 9.2, 9.9, 0.6, 3.1, 0.07, 'list'], ['B', 0.05, 5.5, 4.7, 16.1, 0.64, 'billboard', 0.15],
  ],
  pictures: { press: [500, 42, pressed(10)], press3: [150, 42, pressed(3)], echo: [700, 84, echo], echo2: [330, 112, echo2], yellow: [280, 190, yellow], billboard: [240, 500, billboard],
    list: [70, 250, (g, w, h) => { ground(g, w, h, '#26356f'); (g.fillStyle = '#e8e8ea'); for (let k = 0; k < 6; k++) g.fillRect(w * 0.15, h * (0.08 + 0.15 * k), w * 0.7, h * 0.05); }] },
  glows: [['H', 5.5, 1.3, 3, 4, 2, 1.1], ['W', 1.8, 1.2, 2.6, 1.8, 1.9, 0.9]],
  street: [['clear', 'H', 8, 11, 8.5, 'tree'], ['clear', 'H', 15, 1.5, 1.5, 'tree'], ['bollard', 'W', 0.9, 1.7], ['bollard', 'W', 2.1, 1.7],
    // the grove on the point between the two avenues, which belongs to no house of this corner
    ['mulberry', 'H', 2.3, 19.7, 1.5], ['mulberry', 'H', -1.4, 21.4, 1.5], ['mulberry', 'H', -4.3, 18.6, 1.4]],
};

const CREAM = 0xe9dba6;
const shutter = (g, w, h) => { ground(g, w, h, '#e8e6df'), (g.fillStyle = '#6b3b34'), g.fillRect(w * 0.07, h * 0.05, w * 0.4, h * 0.92), g.fillRect(w * 0.53, h * 0.05, w * 0.4, h * 0.92); (g.fillStyle = '#4c2925'); for (let y = h * 0.08; y < h * 0.95; y += 7) g.fillRect(w * 0.1, y, w * 0.34, 2.5), g.fillRect(w * 0.56, y, w * 0.34, 2.5); };
const gate = (g, w, h) => { ground(g, w, h, '#cfd6d6'), (g.fillStyle = '#92a5aa'), g.fillRect(w * 0.08, h * 0.05, w * 0.84, h * 0.95); (g.fillStyle = '#b9c8cb'); for (let k = 0; k < 6; k++) g.fillRect(w * (0.12 + 0.135 * k), h * 0.07, w * 0.06, h * 0.93); };
const low = {
  name: 'frantzi-iliou low', at: AT, seed: 30505, levels: 2, gf: 3.4, fh: 3.3, back: 0, first: 9, paint: CREAM, slab: [0.1, 0xdcd6c6],
  ring: [[11.9, -33.8, 0], [13.6, -29.2, 0], [11.5, -28.5, 0], [13.1, -24, 0], [5.6, -21.6, 2], [4.1, -20.8, 1], [0.9, -29.9, 0]],
  frames: { L: { wall: 5 }, G: { wall: 4 } },
  storeys: { 5: [[9.65, 'blind']], 4: [[1.7, 'blind']] },
  cloths: [], glows: [],
  plain: [['L', 0, 7.6, -0.8, 3.4, 0, 0xb3a593, 0.4], ['L', 7.6, null, -0.8, 3.4, 0, 0xd9d6cd], ['G', 0, null, -0.8, 3.4, 0, 0xd9d6cd]],
  panes: [['L', 8.1, 9.2, 3.9, 5.6, 0.04, WINDOW, 0, 1, 1]],
  boxes: [['L', 0.3, 7.7, 3.2, 3.42, 0, 1.1, 0xdcd8cc], ['L', 0, 9.6, 6.6, 7.1, 0, 0.12, 0xe0d5ac], ['L', 7.75, 8.6, 2.55, 3.1, 0, 0.35, 0xd6d6d0]],
  rails: [['L', 0.3, 7.7, 3.42, 1, 1.06, 'bars', 0xe6e4dc]],
  boards: [['L', 2, 3.4, 3.45, 5.8, 0.05, 'blind'], ['L', 5.4, 6.8, 3.45, 5.8, 0.05, 'blind'], ['L', 2, 3.3, 0, 2.45, 0.05, 'gate'], ['L', 4.7, 6, 0, 2.45, 0.05, 'gate'], ['L', 7.8, 8.9, 0, 2.3, 0.05, 'white']],
  pictures: { blind: [120, 200, shutter], gate: [120, 220, gate], white: plate(90, 190, '#dfe3e3', [['—', 0.5, 'plain', 20, '#8b9294']]) },
};

const GREY = 0x8d867e, DARK = 0x6c665f, NAVY = 0x2f343d;
const folding = (g, w, h) => { ground(g, w, h, '#2c3034'); for (let k = 0; k < 4; k++) { const x = w * (0.02 + 0.245 * k); (g.fillStyle = '#373e42'), g.fillRect(x + 6, h * 0.05, w * 0.245 - 12, h * 0.88), (g.fillStyle = 'rgba(205,215,215,.3)'), g.fillRect(x + 10, h * 0.1, w * 0.07, h * 0.34); (g.fillStyle = '#23272a'), g.fillRect(x + 4, h * 0.58, w * 0.24, 5); } };
const badge = (g, w, h) => {
  ground(g, w, h, '#2f343d'); (g.fillStyle = '#d9d6ce'), g.beginPath(), g.arc(w / 2, h / 2, h * 0.46, 0, 7), g.fill(), (g.fillStyle = '#24272c'), g.beginPath(), g.arc(w / 2, h / 2, h * 0.4, 0, 7), g.fill();
  (g.fillStyle = '#a5202a'), g.fillRect(w * 0.03, h * 0.36, w * 0.94, h * 0.28), says(g, 'συνάντηση', w / 2, h * 0.5, w * 0.88, 'brush', h * 0.25, '#f2efe8');
};
const hair = (g, w, h) => { ground(g, w, h, '#eef0ea'); (g.strokeStyle = '#4a7a5c'), (g.lineWidth = 5), g.strokeRect(3, 3, w - 6, h - 6); (g.fillStyle = '#24302a'), g.beginPath(), g.ellipse(w * 0.36, h * 0.45, w * 0.26, h * 0.34, -0.1, 0, 7), g.fill(), says(g, 'Hair', w * 0.34, h * 0.36, w * 0.4, 'brush', h * 0.34, '#f1f4ee'), says(g, 'Style', w * 0.4, h * 0.6, w * 0.3, 'brush', h * 0.2, '#f1f4ee'), says(g, 'ΚΟΜΜΩΤΗΡΙΟ', w * 0.76, h * 0.82, w * 0.4, 'plain', h * 0.1, '#33473b'); };
const salon = (g, w, h) => { ground(g, w, h, '#a9c2ac'), (g.fillStyle = '#7d9c86'), g.fillRect(0, h * 0.68, w, h * 0.32), (g.fillStyle = '#3f6b52'), g.beginPath(), g.ellipse(w * 0.45, h * 0.4, w * 0.26, h * 0.17, 0, 0, 7), g.fill(), says(g, 'Hair', w * 0.45, h * 0.4, w * 0.4, 'brush', h * 0.16, '#dfeadf'); (g.strokeStyle = '#dfe2da'), (g.lineWidth = 8), g.strokeRect(0, 0, w, h); };
const grille = (g, w, h) => { ground(g, w, h, '#3a3632'); (g.fillStyle = '#5b554e'); for (let y = 3; y < h; y += 9) g.fillRect(0, y, w, 3); };
const grill = {
  name: 'frantzi-iliou grill', at: AT, seed: 6879, levels: 2, gf: 4.7, fh: 3.6, back: 0, first: 9, paint: GREY, slab: [0.1, 0x8d867e],
  ring: [[-10.9, -36.6, 0], [-7.5, -38.3, 1], [-2.4, -19.8, 1], [-5.5, -18.4, 1], [-16.4, -30.1, 0]],
  frames: { P: { wall: 1 }, N: { wall: 2 }, F: { wall: 3 } },
  storeys: { 1: [[19.19, 'blind']], 2: [[3.4, 'blind']], 3: [[15.99, 'blind']] },
  plain: [['P', 0, null, -0.8, 4.7, 0, DARK], ['N', 0, null, -0.8, 4.7, 0, DARK], ['F', 0, null, -0.8, 4.7, 0, 0x948d84]],
  panes: [['F', 7.8, 10.6, 3.2, 4, 0.05, SHOP, CAFE], ['F', 11.9, 14.1, 3.2, 4, 0.05, SHOP, CAFE], ['P', 4.9, 6.9, 0.8, 2.4, 0.05, SHOP, CAFE], ['P', 4.9, 6.9, 3.1, 3.8, 0.05, SHOP, CAFE], ['N', 0.9, 2.4, 0, 2.45, 0.05, DOOR], ['F', 3.4, 4.3, 0, 2.8, 0.05, DOOR], ['P', 16.4, 17.4, 0, 2.3, 0.05, DOOR]],
  boxes: [
    ['F', 0, 17.3, 4.55, 4.8, 0, 1.5, 0xa19a90], ['N', -0.6, 4, 4.56, 4.79, 0, 1.5, 0xa19a90], ['P', -1, 8, 4.55, 4.8, 0, 1.3, 0x857e76],
    ['F', 7.4, 16.05, 2.5, 3.08, 0, 0.2, NAVY], ['N', -0.1, 3.5, 2.5, 3.08, 0, 0.2, NAVY], ['P', -0.1, 7.1, 2.5, 3.08, 0, 0.2, NAVY],
    ['F', 0, 15.95, 8.3, 8.55, -0.2, 0.08, 0x9a938a], ['P', 0, 19.1, 8.3, 8.55, -0.2, 0.08, 0x857e76], ['N', 0, 3.38, 8.3, 9.3, -0.2, 0.09, 0x9a938a],
    ...[[0, 1.6], [5.4, 8], [10.4, 12], [13.6, 15.9]].map(([a, z]) => ['F', a, z, 8.55, 9.2, -0.2, 0.1, 0x9a938a]), ['P', 0.05, 3, 8.55, 9.3, -0.2, 0.1, 0x857e76], ['P', 5, 12.8, 8.55, 9, -0.2, 0.1, 0x857e76],
    ['F', 3, 3.35, -0.8, 3, 0, 0.1, 0xb59a7b], ['F', 4.35, 4.7, -0.8, 3, 0, 0.1, 0xb59a7b], ['F', 3, 4.7, 2.85, 3.15, 0, 0.12, 0xb59a7b],
    ['P', 12.3, 15.4, 4.6, 4.8, 0, 0.9, 0x857e76], ['P', 12.3, 15.4, 4.8, 5.75, 0.82, 0.88, 0x9b6f4c], ['P', 14, 19, 3.5, 3.85, 0.1, 0.45, 0x77716a], ['F', 14.9, 15.7, 6.7, 7.3, 0, 0.35, 0xdcdcd6],
    ...[0.9, 1.7, 2.5].flatMap((y) => [['F', 14.4, 15.95, y, y + 0.04, 0, 0.02, 0x6a645d], ['F', 5.2, 7.3, y, y + 0.04, 0, 0.02, 0x6a645d]]),
  ],
  rails: [['F', 0, 17.2, 4.8, 0.85, 1.42, 'bars', 0x5f5a55], ['N', -0.6, 4, 4.8, 0.85, 1.42, 'bars', 0x5f5a55], ['P', -1, 8, 4.8, 0.85, 1.22, 'bars', 0x5f5a55]],
  cloths: [['F', 0.1, 3, 3.1, 1.2, 0.6, 0xe9e4c6]],
  boards: [
    ['F', 0.1, 2.95, 3.2, 4.4, 0.12, 'hair', 0.2], ['F', 0.2, 2.8, 0.1, 2.5, 0.06, 'salon', 0.1], ['F', 7.8, 10.6, 0, 2.45, 0.06, 'fold', 0.1], ['F', 11.9, 14.1, 0, 2.45, 0.06, 'fold', 0.1],
    ['N', 0.8, 2.5, 2.35, 3.45, 0.24, 'badge', 0.35], ['P', 0.4, 2, 2.35, 3.4, 0.24, 'badge', 0.35], ['F', 7.7, 10.1, 2.56, 3.02, 0.23, 'red', 0.5], ['P', 8.9, 10.9, 2.9, 3.8, 0.05, 'grille'],
    ...[0.3, 4.6, 8.6, 12.4].map((u) => ['F', u, u + 1.9, 4.9, 7.2, 0.05, 'blind']), ...[4.8, 8.6, 13.1, 15.8].map((u) => ['P', u, u + 1.7, 5.1, 7.2, 0.05, 'blind']), ['N', 0.8, 2.4, 4.9, 7.2, 0.05, 'blind'],
  ],
  pictures: { hair: [320, 135, hair], salon: [240, 220, salon], fold: [260, 230, folding], badge: [180, 116, badge], grille: [120, 54, grille], blind: [120, 200, shutter], red: plate(250, 48, '#2f343d', [['συνάντηση', 0.52, 'brush', 38, '#e0303a']]) },
  glows: [['F', 10.5, 1.4, 3, 3.6, 2, 1], ['N', 1.7, 1.2, 2.6, 1.6, 2, 1]],
  street: [['clear', 'F', 8.5, 9, 13.5, 'tree'], ['mulberry', 'F', 5, 1.6, 0.7]],
};

const CONC = 0xc6b89d, SLATS = 0x232325;
const crush = (small) => (g, w, h) => {
  ground(g, w, h, '#202022'); (g.fillStyle = '#343436'); for (let x = 2; x < w; x += 9) g.fillRect(x, 0, 3, h);
  const x = small ? w * 0.5 : w * 0.38, s = small ? 0.9 : 1; says(g, 'CRUSH', x, h * 0.27, w * 0.6, 'plain', h * 0.3 * s, '#f0efec', 800), says(g, 'coffee', x + h * 0.36, h * 0.54, w * 0.6, 'plain', h * 0.26 * s, '#f0efec'), says(g, 'Your everlasting crush...', small ? w * 0.6 : x + h * 1.25, h * 0.8, w * 0.7, 'plain', h * 0.13, '#e2e0db', 500);
};
const disc = (g, w, h) => { ground(g, w, h, '#b9ab91'); (g.fillStyle = '#efeeea'), g.beginPath(), g.arc(w / 2, h / 2, w * 0.48, 0, 7), g.fill(), says(g, 'CRUSH', w / 2, h * 0.43, w * 0.75, 'plain', h * 0.24, '#26262a', 800), says(g, 'coffee', w * 0.55, h * 0.64, w * 0.6, 'plain', h * 0.19, '#26262a'); };
const mural = (g, w, h) => {
  ground(g, w, h, '#b9b3a6'); (g.fillStyle = '#2f7f7d'), g.beginPath(), g.ellipse(w * 0.5, h * 0.35, w * 0.4, h * 0.16, -0.05, 0, 7), g.fill(); (g.strokeStyle = '#232528'), (g.lineWidth = 4);
  for (let k = 0; k < 46; k++) { const x = w * (0.05 + ((k * 37) % 90) / 100), y = h * (0.2 + ((k * 23) % 72) / 100); g.beginPath(), g.moveTo(x, y), g.lineTo(x + 14 * Math.sin(k), y - 22), g.lineTo(x + 18, y + 14 * Math.cos(k * 2)), g.stroke(); }
};
const coffee = {
  name: 'frantzi-iliou crush', at: AT, seed: 6257, levels: 4, gf: 5.4, fh: 3.3, back: 2, first: 9, paint: 0xd2bfa8, slab: [0.1, CONC],
  ring: [[-30.6, -17.8, 1], [-22.4, -9.2, 1], [-25.3, -6.1, 1], [-23.9, -2.3, 1], [-36.4, 1.1, 2], [-38.2, -2.7, 2], [-34.3, -6.4, 2], [-36, -12.5, 0]],
  frames: { N: { wall: 0 }, D: { wall: 1 }, E: { wall: 2 }, V: { wall: 3 }, X: { wall: 1, from: [-1.9, 3.7], to: [4.3, 0] } },
  storeys: { 0: [[11.88, 'blind']], 1: [[4.24, 'blind']], 2: [[4.05, 'blind']], 3: [[12.95, 'blind']] },
  cloths: [],
  plain: [['N', 0, null, -0.8, 5.4, 0, SLATS], ['D', 0, null, -0.8, 5.4, 0, SLATS], ['E', 0, null, -0.8, 5.4, 0, SLATS], ['V', 0, null, -0.8, 5.4, 0, 0xbab19f, 0.4]],
  panes: [['N', 0.6, 5.4, 0.6, 3.4, 0.05, BIG, CAFE, 3], ['N', 6, 11, 0.6, 3.4, 0.05, BIG, CAFE, 3], ['D', 0.5, 3.8, 0, 3.4, 0.05, BIG, CAFE, 3], ['E', 0.4, 3.5, 1, 3.3, 0.05, BIG, CAFE, 2], ['D', 0.7, 3.5, 5.6, 8.4, 0.04, WINDOW, 0, 2, 1], ['E', 0.8, 3, 5.6, 8.4, 0.04, WINDOW, 0, 1, 1], ['N', 2, 3.6, 6.2, 8.4, 0.04, WINDOW, 0, 1, 1], ['N', 7.4, 9.4, 5.6, 8.4, 0.04, WINDOW, 0, 1, 1], ['V', 2, 4, 5.6, 7.9, 0.04, WINDOW, 0, 1, 1], ['V', 7.5, 9.5, 5.6, 7.9, 0.04, WINDOW, 0, 1, 1]],
  boxes: [
    ...[[5.38, 1], [8.68, 1.05]].flatMap(([y, h]) => [
      ['N', 0, 11.85, y, y + 0.2, 0, 1.2, CONC], ['N', -0.5, 11.85, y, y + h, 1.2, 1.36, CONC], ['V', 0, 13, y, y + 0.2, 0, 1.2, CONC], ['V', 0, 13.3, y, y + h, 1.2, 1.36, CONC],
      ['X', 0, 7.18, y + 0.01, y + 0.21, 0, 1.2, CONC], ['X', -0.4, 7.7, y + 0.01, y + h - 0.01, 1.2, 1.35, CONC], ['N', -0.5, 11.85, y + 0.5, y + 0.54, 1.36, 1.38, 0x9d917a], ['X', -0.4, 7.7, y + 0.5, y + 0.54, 1.35, 1.37, 0x9d917a],
    ]),
    ['N', 0, 0.45, -0.8, 5.4, 0, 0.15, 0xb8ab93], ['N', 5.45, 5.95, -0.8, 3.5, 0, 0.15, 0xb8ab93], ['N', 11.05, 11.6, -0.8, 5.4, 0, 0.15, 0xb8ab93], ['D', 0.05, 0.4, -0.8, 3.45, 0, 0.12, 0xe6e4de], ['D', 3.85, 4.2, -0.8, 3.45, 0, 0.12, 0xe6e4de], ['E', 0.1, 3.9, -0.3, 0.12, 0, 0.6, 0xd0a93c],
  ],
  rounds: [['X', 1.6, 0.6, 0.27, -0.4, 5.4, CONC], ['V', 11.6, 0.8, 0.25, -0.4, 5.4, CONC], ['V', 7.6, 0.8, 0.25, -0.4, 5.4, CONC], ['V', 3.4, 0.8, 0.25, -0.4, 5.4, CONC], ['X', 1.6, 0.6, 0.29, -0.4, 3.2, 0xe9e8e3]],
  floors: [5.37, 8.67].map((y) => ['D', [[-1.9, 3.7], [1.2, 1.85], [4.3, 0], [0, 0]], y, false, 0xa89c85]),
  boards: [['N', 0.5, 11, 3.5, 5.3, 0.17, 'crush', 0.35], ['D', 0.05, 4.2, 3.5, 5.3, 0.14, 'crush2', 0.4], ['X', 1.15, 2.05, 4.3, 5.2, 0.92, 'disc', 0.3], ['V', 4.6, 10.6, 0.1, 3.6, 0.05, 'mural']],
  pictures: { crush: [600, 103, crush(false)], crush2: [350, 152, crush(true)], disc: [110, 110, disc], mural: [360, 210, mural] },
  glows: [['N', 5.5, 1.4, 3, 4.6, 2, 1.2], ['D', 2.1, 1.3, 3, 2.4, 2, 1.2]],
  street: [['clear', 'N', 5.5, 9.5, 9.5, 'tree'], ['clear', 'D', 3.2, 6.5, 2, 'tree'], ['clear', 'V', 10.5, 1.4, 1.8, 'tree'], ['planter', 'X', 3, 0.7], ['mulberry', 'N', 14.5, 1.9, 1]],
};

const WHITE = 0xe9e6de;
const strokes = (g, x, y, w, h, col) => { (g.fillStyle = col); for (let k = 0; k * h * 0.8 < w; k++) g.fillRect(x + k * h * 0.8, y + (k % 3) * h * 0.1, h * 0.5, h * (0.7 + 0.1 * (k % 2))); };
const parts = (g, w, h) => { ground(g, w, h, '#e2dfd6'), strokes(g, w * 0.05, h * 0.14, w * 0.88, h * 0.36, '#38383a'), strokes(g, w * 0.05, h * 0.62, w * 0.88, h * 0.2, '#b5562f'); };
const refills = (g, w, h) => { ground(g, w, h, '#eceae4'), says(g, 'FAST', w * 0.2, h * 0.42, w * 0.3, 'plain', h * 0.58, '#cf2f2b', 800), says(g, 'REFILLS', w * 0.64, h * 0.42, w * 0.52, 'plain', h * 0.58, '#2d79b8', 800), strokes(g, w * 0.08, h * 0.8, w * 0.8, h * 0.1, '#7d8a92'); };
const star = (g, w, h) => {
  ground(g, w, h, '#4e5654'), says(g, 'MERCEDES', w / 2, h * 0.24, w * 0.84, 'plain', h * 0.09, '#eceae4'); (g.strokeStyle = '#eceae4'), (g.lineWidth = 4), g.beginPath(), g.arc(w / 2, h * 0.39, w * 0.11, 0, 7);
  for (const a of [-90, 30, 150]) g.moveTo(w / 2, h * 0.39), g.lineTo(w / 2 + w * 0.11 * Math.cos((a * Math.PI) / 180), h * 0.39 + w * 0.11 * Math.sin((a * Math.PI) / 180)); g.stroke(); strokes(g, w * 0.12, h * 0.5, w * 0.74, h * 0.06, '#d9d6cd'), (g.lineWidth = 9), g.strokeRect(0, 0, w, h);
};
const pale = (g, w, h) => { ground(g, w, h, '#cfe0d8'), (g.fillStyle = '#6f3b37'), g.fillRect(0, 0, w, h * 0.12), (g.strokeStyle = '#e5e3dc'), (g.lineWidth = 9), g.strokeRect(0, 0, w, h); };
const brick = (g, w, h) => { ground(g, w, h, '#cbc8c2'); (g.fillStyle = '#aaa7a1'); for (let y = 0, k = 0; y < h; y += 12, k++) { g.fillRect(0, y, w, 1.5); for (let x = (k % 2) * 14; x < w; x += 28) g.fillRect(x, y, 1.5, 12); } };
const mercedes = {
  name: 'frantzi-iliou white', at: AT, seed: 11485, levels: 2, gf: 4.7, fh: 3.6, back: 0, first: 9, paint: WHITE, slab: [0.1, 0xe4e1d8],
  ring: [[-16.8, 30.1, 1], [-10.4, 23.7, 1], [-3.7, 30.5, 1], [-4.5, 31.3, 0], [-3, 32.7, 2], [-8.6, 38.3, 0]],
  frames: { M: { wall: 0 }, R: { wall: 1 } },
  storeys: { 0: [[9.05, 'blind']], 1: [[9.55, 'blind']] },
  cloths: [], glows: [],
  plain: [['M', 0, null, -0.8, 4.7, 0, 0xdedad0], ['R', 0, null, -0.8, 4.7, 0, 0xcbc8c2]],
  panes: [['M', 7.5, 8.3, 0, 2.2, 0.05, DOOR], ['M', 1.5, 2.3, 0.2, 3.3, 0.05, SHOP, SMALL], ['M', 4.5, 5.4, 0.1, 3.3, 0.05, SHOP, SMALL], ['M', 1.4, 2.7, 5, 7.2, 0.04, WINDOW, 0, 1, 1], ['M', 7.6, 8.9, 5, 7.2, 0.04, WINDOW, 0, 1, 1]],
  boxes: [['M', 1.3, 9.05, 4.3, 4.95, 0, 1.1, 0xe6e3da], ['M', 0, 9.05, 8.3, 8.7, -0.2, 0.04, WHITE], ['R', 0, 9.5, 8.3, 9, -0.2, 0.05, 0xcbc8c2], ['M', 0, 1.2, 8.7, 9.1, -0.2, 0.05, WHITE], ['M', 2.7, 4.3, 8.7, 9.1, -0.2, 0.05, WHITE], ['M', 6, 9.05, 8.7, 9.1, -0.2, 0.05, WHITE]],
  rails: [['M', 1.35, 9, 4.95, 0.5, 1.02, 'bars', 0x5b5852]],
  boards: [['M', 1.4, 5, 3.4, 4.25, 0.1, 'parts', 0.2], ['M', 5.2, 8.9, 3.4, 4.25, 0.1, 'refills', 0.25], ['M', 2.5, 4.35, 0.1, 3.3, 0.06, 'star', 0.1], ['M', 5.6, 7.2, 0.1, 3.3, 0.06, 'pale', 0.15], ['M', 1.3, 4.7, 7.5, 8.1, 0.05, 'name'],
    ['R', 0.05, 4.75, 0, 4.15, 0.04, 'brick'], ['R', 4.75, 9.5, 0, 4.15, 0.04, 'brick'], ['R', 0.05, 4.75, 4.15, 8.3, 0.04, 'brick'], ['R', 4.75, 9.5, 4.15, 8.3, 0.04, 'brick']],
  pictures: { parts: [320, 76, parts], refills: [330, 76, refills], star: [180, 310, star], pale: [140, 280, pale], name: plate(300, 52, '#e9e6de', [['MERCEDES', 0.52, 'plain', 44, '#5d8fae']]), brick: [280, 252, brick] },
};

const BLUE = 0x1f4488;
const flower = (g, x, y, r, col) => { (g.strokeStyle = col), (g.lineWidth = r * 0.2); for (let k = 0; k < 8; k++) g.beginPath(), g.ellipse(x + r * 0.62 * Math.cos((k * Math.PI) / 4), y + r * 0.62 * Math.sin((k * Math.PI) / 4), r * 0.36, r * 0.2, (k * Math.PI) / 4, 0, 7), g.stroke(); };
const band = (word) => (g, w, h) => {
  ground(g, w, h, '#1f4488'), (g.fillStyle = '#c9384a'), g.fillRect(0, h * 0.86, w, h * 0.14);
  if (word) flower(g, h * 0.7, h * 0.44, h * 0.34, '#f0f2f5'), says(g, 'AEGEAN', h * 2.7, h * 0.46, h * 2.9, 'plain', h * 0.56, '#f0f2f5', 800);
  else { (g.fillStyle = '#eef1f5'), g.beginPath(), g.moveTo(w * 0.62, h * 0.6), g.quadraticCurveTo(w * 0.66, h * 0.2, w * 0.72, h * 0.22), g.lineTo(w * 0.68, h * 0.62), g.fill(), strokes(g, w * 0.73, h * 0.3, w * 0.13, h * 0.3, '#eef1f5'), flower(g, w * 0.1, h * 0.44, h * 0.32, '#f0f2f5'); }
};
const prices = (g, w, h) => {
  ground(g, w, h, '#1f4488'); (g.fillStyle = '#eef0f2'), g.beginPath(), g.moveTo(0, 0), g.lineTo(w * 0.35, 0), g.lineTo(w * 0.7, h * 0.52), g.lineTo(0, h * 0.62), g.fill();
  says(g, 'AEGEAN', w * 0.5, h * 0.08, w * 0.8, 'plain', h * 0.09, '#8fb0dd', 800), (g.fillStyle = '#1f4488'), g.beginPath(), g.arc(w * 0.55, h * 0.33, w * 0.27, 0, 7), g.fill(), flower(g, w * 0.55, h * 0.33, w * 0.24, '#f0f2f5');
  ['1.732', '1.402'].forEach((t, k) => { (g.fillStyle = '#10151f'), g.fillRect(w * 0.42, h * (0.68 + 0.15 * k), w * 0.54, h * 0.12), says(g, t, w * 0.69, h * (0.745 + 0.15 * k), w * 0.5, 'plain', h * 0.1, '#eef1f5'); }); (g.fillStyle = '#c9384a'), g.fillRect(0, h * 0.97, w, h * 0.03);
};
const digits = plate(140, 90, '#15171b', [['1.757', 0.56, 'plain', 56, '#e8443c']]);
const long = 14.83;
const station = {
  name: 'frantzi-iliou petrol', at: AT, seed: 11483, levels: 1, gf: 5.4, fh: 3, back: 0, first: 9, paint: 0xd9d6cd, slab: [0.1, 0xcfcbc1],
  ring: [[12.3, 38.6, 0], [8.8, 42.2, 0], [7.9, 41.3, 0], [4.9, 44.4, 0], [-2.8, 36.8, 0], [-0.8, 34.8, 0], [-4.5, 31.3, 1], [0.1, 26.7, 1]],
  // Q is the edge of the big roof towards Φραντζή, I the one towards Ηλιού, K the same as Q from behind, T the price board by the far entrance.
  frames: { S: { wall: 7 }, O: { wall: 6 }, Q: { wall: 7, from: [20.5, 8.9], to: [25.4, -5.1] }, K: { wall: 7, from: [25.4, -5.1], to: [20.5, 8.9] }, I: { wall: 7, from: [9.3, 6.9], to: [20.5, 8.9] }, T: { wall: 7, from: [5.4, 12.2], to: [5.4, 10.8] } },
  storeys: { 6: [[6.5, 'blind']], 7: [[17.05, 'blind']] },
  cloths: [],
  plain: [['S', 0, null, -0.8, 5.4, 0, 0x5d5f66], ['O', 0, null, -0.8, 5.4, 0, 0x6a6c72]],
  panes: [['S', 1, 7.6, 0.2, 3.2, 0.05, BIG, SMALL, 4], ['S', 9, 15.6, 0.1, 3.4, 0.05, BIG, SMALL, 4], ['O', 1, 5.4, 0.1, 3.2, 0.05, BIG, SMALL, 3]],
  boxes: [
    ['S', -0.2, 9.3, 4.4, 5.9, 0, 6.9, BLUE], ['O', 0, 6.4, 4.4, 5.7, 0, 2.6, BLUE], ...[0.4, 4.6, 8.6].map((u) => ['S', u, u + 0.5, -0.8, 4.4, 6, 6.5, 0xd3cdbd]), ...[0.5, 5.4].map((u) => ['O', u, u + 0.5, -0.8, 4.4, 2, 2.5, 0xd3cdbd]),
    ['Q', 0, long, 6.5, 7.9, -0.3, 0, BLUE], ['I', 0, 11.38, 6.5, 7.9, -0.3, 0, BLUE], ...[3.6, 7.2, 10.8].map((u) => ['Q', u, u + 0.15, 6.1, 6.5, -9, -0.3, 0xa9adb3]), ['Q', 0.2, 14.6, 6.1, 6.25, -4, -3.85, 0xa9adb3], ['Q', 0.2, 14.6, 6.1, 6.25, -7.5, -7.35, 0xa9adb3],
    ['Q', 5.35, 6.65, 4.3, 7.8, 0.6, 1, BLUE], ['Q', 5.4, 6.6, 7.9, 8.8, 0.62, 0.98, 0x15171b], ['Q', 5.45, 5.7, -0.8, 7.9, 0.7, 0.9, 0x2b4fb0], ['Q', 6.3, 6.55, -0.8, 7.9, 0.7, 0.9, 0x2b4fb0],
    ['T', 0, 1.4, 2.6, 7.2, -0.15, 0.15, BLUE], ['T', 0.5, 0.9, -0.8, 2.6, -0.1, 0.1, 0x2b4fb0],
    ...[3, 7.2].flatMap((u) => [['S', u + 8, u + 8.8, -0.3, 1.7, 3.6, 4.2, 0xe5e5e2], ['S', u + 8, u + 8.8, 1.2, 1.72, 3.58, 4.22, BLUE]]),
  ],
  rounds: [...[0.3, 4.2, 9.4, 14].map((u) => ['Q', u, -0.25, 0.09, -0.4, 6.5, 0xd8d9d9]), ...[0.4, 5.5].map((u) => ['I', u, -0.25, 0.09, -0.4, 6.5, 0xd8d9d9]), ...[0.6, 1.6, 2.6].map((u) => ['Q', u, 0.5, 0.27, -0.3, 1, 0xe6e5e0])],
  floors: [[[9.3, 6.9], [20.5, 8.9], [17.05, 0], [9.3, 0]], [[20.5, 8.9], [22.95, 1.9], [25.4, -5.1], [17.05, 0]]].map((p) => ['S', p, 6.52, false, 0x2a3350]),
  boards: [['Q', 0, long, 6.5, 7.9, 0.03, 'avan', 0.45], ['I', 0, 11.38, 6.5, 7.9, 0.03, 'aegean', 0.45], ['S', 0, 9.2, 4.45, 5.85, 6.93, 'aegean', 0.45], ['O', 0.1, 6.3, 4.45, 5.65, 2.63, 'aegean', 0.4],
    ['Q', 5.38, 6.62, 4.35, 7.75, 1.03, 'prices', 0.5], ['K', long - 6.62, long - 5.38, 4.35, 7.75, -0.57, 'prices', 0.5], ['Q', 5.45, 6.55, 7.95, 8.75, 1.01, 'digits', 0.8], ['T', 0.04, 1.36, 2.7, 7.1, 0.18, 'prices', 0.5]],
  pictures: { avan: [700, 66, band(false)], aegean: [540, 66, band(true)], prices: [170, 460, prices], digits },
  glows: [['S', 13, 3, 4.5, 6, 3.4, 1.4], ['S', 4.5, 3.5, 3.6, 5, 3, 1.2]],
  street: [['bush', 'Q', 0.6, 0.5, 0.4], ['bush', 'Q', 1.6, 0.5, 0.4], ['bush', 'Q', 2.6, 0.5, 0.4], ['clear', 'S', 14, 6, 7, 'tree']],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '16_34': { 30504: hifi, 30505: low, 6879: grill, 6257: coffee, 11485: mercedes, 11483: station } };
