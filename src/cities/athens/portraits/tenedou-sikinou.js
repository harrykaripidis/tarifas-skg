// Τενέδου with Σικίνου in Κυψέλη. Measured on Mapillary 869775723998274, 2872213619752558 and 126534576580497 (July 2022), 279924587749080, 641199351218654, 207831275537943, 3440748182919864, 561447436147538 and 1316577399213475 (June 2023),
// and on 496773392034555, 686329415720511 and 1187502991653948 (February 2022) for the shops of Σικίνου.
// The photographs lie up to five metres off their place, so widths on the ground floor are shares of the front and not readings.
import { BIG, CAFE, DOOR, SHOP, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [296, -2925];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const shade = (g, x, y, w, h, a, b) => { const f = g.createLinearGradient(x, y, x + w * 0.4, y + h); f.addColorStop(0, a), f.addColorStop(1, b), (g.fillStyle = f), g.fillRect(x, y, w, h); };
const scrawl = (g, x, y, w, h, col, seed, thick = 2) => { const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = thick), g.beginPath(); for (let k = 0; k < 7; k++) { const a = x + (w * k) / 7; g.moveTo(a, y + h * r()), g.quadraticCurveTo(a + w * 0.12 * r(), y + h * r(), a + w * 0.13, y + h * r()), g.lineTo(a + w * 0.05, y + h * r()); } g.stroke(); };
const leaves = (g, w, h) => { ground(g, w, h, '#18230f'); const r = dice(23); for (let k = 0; k < 2600; k++) { const x = w * r(), y = h * r(), d = y / h; (g.fillStyle = ['#1a2710', '#26381a', '#334a21', '#43602b', '#1f2f16'][Math.floor(5 * r() * (1.1 - 0.5 * d))]), g.beginPath(), g.ellipse(x, y, 2.6, 1.3, 3 * r(), 0, 7), g.fill(); } };
const shutter = (frame, slat, gap) => (g, w, h) => { ground(g, w, h, frame), (g.fillStyle = slat), g.fillRect(8, 8, w - 16, h - 14), (g.fillStyle = gap); for (let y = 11; y < h - 8; y += 6) g.fillRect(8, y, w - 16, 1.8); g.fillRect(w / 2 - 1.5, 8, 3, h - 14); };
const street = (name) => [130, 74, (g, w, h) => { ground(g, w, h, '#24549a'), (g.strokeStyle = '#dfe6ee'), (g.lineWidth = 2), g.strokeRect(4, 4, w - 8, h - 8), says(g, name, w / 2, h * 0.4, w * 0.84, 'plain', 24, '#eef2f6'), says(g, name === 'ΤΕΝΕΔΟΥ' ? 'TENEDOU' : 'SIKINOU', w / 2, h * 0.74, w * 0.6, 'plain', 14, '#eef2f6'); }];
const roller = (col, dark) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2.5); };
/** Slab, railing and both ends of a balcony that runs on round a corner, which the balconies of the game do not. */
const slab = (f, a, z, y, out, col) => [f, a, z, y - 0.22, y, 0, out, col];

// ---- the block on the corner to the north-west
const PLASTER = 0xb39a80, EDGE = 0xc9bba6;
const painted = (wide, holes, seed) => (g, w, h) => {
  ground(g, w, h, '#74736f'); const m = w / wide, r = dice(seed);
  for (let k = 0; k < 9; k++) (g.fillStyle = `rgba(${k % 2 ? '150,148,142' : '88,86,82'},.25)`), g.fillRect(w * r(), h * r(), 50, 24);
  for (const [u, a, y0, y1] of holes) (g.fillStyle = '#c9c6bd'), g.fillRect((u - 0.08) * m, h - (y1 + 0.08) * m, (a + 0.16) * m, (y1 - y0 + 0.16) * m), (g.fillStyle = '#35383a'), g.fillRect(u * m, h - y1 * m, a * m, (y1 - y0) * m);
};
const lowS = (g, w, h) => {
  painted(13.25, [[4.1, 1.1, 0, 1.7], [5.8, 0.45, 0.4, 1.4], [6.6, 0.45, 0.4, 1.4], [7.4, 0.45, 0.4, 1.4], [10.6, 1.3, 0.1, 1.1], [0.9, 1.1, 0.3, 1.2]], 7)(g, w, h);
  scrawl(g, w * 0.4, h * 0.12, w * 0.1, h * 0.25, '#3a3a40', 3), scrawl(g, w * 0.52, h * 0.1, w * 0.09, h * 0.2, '#6a4a94', 5), scrawl(g, w * 0.62, h * 0.3, w * 0.12, h * 0.16, '#3f5a52', 8), scrawl(g, w * 0.9, h * 0.1, w * 0.08, h * 0.2, '#7a4f9c', 9);
  for (let k = 0; k < 4; k++) scrawl(g, w * 0.905, h * (0.4 + 0.14 * k), w * 0.075, h * 0.09, '#3c3c42', 11 + k, 1.6);
};
const lowE = (g, w, h) => {
  painted(13.96, [[9.4, 1.3, 0.2, 1.1]], 9)(g, w, h);
  scrawl(g, w * 0.09, h * 0.08, w * 0.09, h * 0.14, '#a2433c', 21, 3), scrawl(g, w * 0.08, h * 0.28, w * 0.13, h * 0.14, '#6f8fc0', 22, 4), scrawl(g, w * 0.11, h * 0.46, w * 0.12, h * 0.14, '#1f2023', 24, 5);
  (g.fillStyle = '#2f3a34'), g.fillRect(w * 0.025, h * 0.5, w * 0.06, h * 0.5);
  (g.fillStyle = '#3f8d94'), g.fillRect(w * 0.47, h * 0.1, w * 0.19, h * 0.62), scrawl(g, w * 0.48, h * 0.16, w * 0.17, h * 0.48, '#e08a35', 31, 9), scrawl(g, w * 0.48, h * 0.16, w * 0.17, h * 0.48, '#1f2a2c', 31, 3), scrawl(g, w * 0.75, h * 0.2, w * 0.2, h * 0.4, '#4a4a50', 35);
};
const beigeY = [4.2, 7.25, 10.3];
const beige = {
  name: 'tenedou-sikinou beige', at: AT, seed: 24084, levels: 5, gf: 4.2, fh: 3.05, back: 1, first: 1, paint: PLASTER, slab: [0.22, EDGE],
  ring: [[0.9, -18.3, 1], [-2.4, -4.7, 1], [-15.4, -6.9, 0], [-13.7, -17.5, 2], [-10.4, -17, 2], [-9.8, -20.2, 0]],
  frames: { E: { wall: 0 }, S: { wall: 1 } }, worn: 0.3,
  storeys: { 0: [[13.96, 'blind']], 1: [[13.25, 'blind']] },
  plain: [['E', 0, null, -0.8, 4.2, 0, 0xc0a68c], ['S', 0, null, -0.8, 4.2, 0, 0xc0a68c]],
  panes: [
    
    ['E', 4.2, 5.7, 0, 2.9, 0.08, DOOR], 
    ...beigeY.flatMap((y, k) => [['S', 0.55, 2.95, y, y + 3.03, 0.04, WINDOW, 0, 1, k + 1], ['S', 3.95, 6.25, y, y + 3.03, 0.04, WINDOW, 0, 1, k + 1], ['S', 8.75, 11.45, y, y + 3.03, 0.04, WINDOW, 0, 1, k + 1],
      ['E', 0.95, 3.65, y, y + 3.03, 0.04, WINDOW, 0, 1, k + 1], ['E', 4.55, 6.85, y, y + 3.03, 0.04, WINDOW, 0, 1, k + 1], ['E', 9.15, 11.85, y, y + 3.03, 0.04, WINDOW, 0, 1, k + 1]]),
  ],
  boxes: [
    ...beigeY.flatMap((y) => [slab('S', 6.9, 13.25, y, 1.15, EDGE), slab('E', -1.15, 4.3, y - 0.01, 1.15, EDGE), slab('E', 8.4, 13.2, y, 1.15, EDGE)]), slab('E', 4.3, 8.4, 4.19, 1.15, EDGE),
    ['S', -0.1, 13.6, 13.3, 13.55, 0, 0.45, EDGE], ['E', -0.45, 13.9, 13.31, 13.54, 0, 0.45, EDGE],
    ['S', 10.45, 12.15, 1.45, 1.7, 0, 0.3, 0xb9b5aa], ['S', 12.05, 12.85, 2.75, 3.35, 0.05, 0.45, 0xd9d6cc], ['E', 3.95, 4.2, 0, 3.6, 0, 0.14, 0xcfc4b0], ['E', 5.7, 5.95, 0, 3.6, 0, 0.14, 0xcfc4b0], ['E', 3.95, 5.95, 3.6, 3.85, 0, 0.14, 0xcfc4b0],
    ['S', 13.05, 13.17, 0, 4, 0, 0.12, 0x8f887d],
  ],
  rails: [...beigeY.flatMap((y) => [['S', 6.9, 14.3, y, 0.95, 1.1, 'bars', 0xc4c0b6], ['E', -1.1, y < 5 ? 13.2 : 4.3, y, 0.95, 1.1, 'bars', 0xc4c0b6], ...(y < 5 ? [] : [['E', 8.4, 13.2, y, 0.95, 1.1, 'bars', 0xc4c0b6]])])],
  cloths: [['S', 7.1, 13.2, 10.05, 1.5, 1.3, 0xc3b49c], ['S', 4.3, 5.9, 6.75, 0.8, 0.5, 0xcabfa8]],
  boards: [
    ['S', 1, 2.3, 2, 3.7, 0.09, 'shutter'], ['S', 5.7, 7.1, 2, 3.7, 0.09, 'shutter'], ['S', 10.6, 12, 1.75, 3.7, 0.09, 'shutter'], ['E', 1.4, 2.9, 1.95, 3.7, 0.09, 'shutter'], ['E', 7, 8.4, 2.05, 3.7, 0.09, 'shutter'], ['E', 10.6, 12, 2.05, 3.7, 0.09, 'shutter'],
    ['S', 0, 13.05, 0, 2.65, 0.04, 'lowS'], ['E', 0, 3.95, 0, 2.65, 0.04, 'lowE1'], ['E', 5.95, 13.96, 0, 2.65, 0.04, 'lowE2'],
    ['S', 12.35, 12.95, 3.42, 3.76, 0.05, 'nameT'], ['E', 0.35, 0.95, 3.2, 3.54, 0.05, 'nameS'],
    ...[[7, 8.3, 4, 5.4], [8.3, 9.9, 4.15, 5.6], [9.9, 11, 3.95, 5.3], [11, 12.6, 4.1, 5.75], [12.6, 14.1, 3.3, 5.5]].map(([a, z, y0, y1], k) => ['S', a, z, y0, y1, 1.2 + 0.03 * (k % 2), 'leaves']),
    ...[[-1, 0.4, 3.9, 5.5], [0.4, 1.6, 3.3, 5.4], [1.6, 3.4, 4, 5.6], [3.4, 5.6, 3.9, 5.2], [5.6, 7.4, 3.7, 5.3]].map(([a, z, y0, y1], k) => ['E', a, z, y0, y1, 1.2 + 0.03 * (k % 2), 'leaves']),
  ],
  pictures: { shutter: [110, 140, shutter('#cbbfa9', '#85888a', '#6d7073')], lowS: [640, 130, lowS], lowE1: [181, 122, (g, w, h) => lowE(g, 640, h)], lowE2: [367, 122, (g, w, h) => (g.translate(-273, 0), lowE(g, 640, h))], leaves: [220, 190, leaves], nameT: street('ΤΕΝΕΔΟΥ'), nameS: street('ΣΙΚΙΝΟΥ') },
  street: [['orange', 'E', 7.4, 1.4, 1.44], ['orange', 'E', 11.8, 1.4, 1.61]],
};

// ---- the tavern on the corner to the south-east
const YOLK = '#e6cd8c', BRICK = '#4b4a4e', RED = '#6d1420';
const bricks = (g, x, y, w, h) => { (g.fillStyle = BRICK), g.fillRect(x, y, w, h); (g.fillStyle = '#343337'); for (let k = 0; k < h; k += 6) g.fillRect(x, y + k, w, 1.5); };
/** what: [from, to, 'brick' or 'window' or 'door'], metres from the left; the brick ends in steps, as if the plaster had come off. */
const tavern = (wide, high, what, name) => (g, w, h) => {
  const m = w / wide, Y = (y) => h - y * m; ground(g, w, h, YOLK);
  for (const [a, z, kind] of what) {
    if (kind === 'brick') { bricks(g, a * m, Y(3), (z - a) * m, 3 * m); for (let k = 1; k < 5; k++) bricks(g, a * m, Y(3 + 0.13 * k), (z - a) * m * (1 - 0.2 * k), 0.14 * m); continue; }
    const low = kind === 'door' ? 0.05 : 0.6; if (low > 0.1) bricks(g, a * m, Y(low), (z - a) * m, low * m);
    (g.fillStyle = RED), g.fillRect(a * m, Y(2.95), (z - a) * m, (2.95 - low) * m); const n = Math.max(2, Math.round((z - a) / 1)), b = ((z - a) * m) / n;
    for (let k = 0; k < n; k++) shade(g, a * m + k * b + 4, Y(2.82), b - 8, (2.7 - low) * m, '#454c4c', '#141517'), (g.fillStyle = 'rgba(222,216,196,.22)'), g.fillRect(a * m + k * b + b * 0.62, Y(2.8), b * 0.09, (2.6 - low) * m);
  }
  if (name) says(g, name, 6.88 * m, Y(3.6), 1.6 * m, 'brush', m * 0.66, '#2f2724');
};
const entry = (g, w, h) => {
  ground(g, w, h, '#a0947e'); const r = dice(5); (g.strokeStyle = 'rgba(120,108,90,.5)'), (g.lineWidth = 1); for (let k = 0; k < 16; k++) g.beginPath(), g.moveTo(w * r(), h * r()), g.lineTo(w * r(), h * r()), g.stroke();
  for (const [a, z] of [[0.06, 0.4], [0.52, 0.9]]) { (g.fillStyle = '#6b5a42'), g.fillRect(w * a, h * 0.18, w * (z - a), h * 0.82); for (let k = 0; k < 3; k++) shade(g, w * (a + ((z - a) * k) / 3) + 3, h * 0.21, (w * (z - a)) / 3 - 6, h * 0.75, '#4a4b46', '#1a1a1b'); }
};
const tavernHouse = {
  name: 'tenedou-sikinou tavern', at: AT, seed: 16054, levels: 6, gf: 4.4, fh: 3, back: 1, first: 1, paint: 0xc2ad93, slab: [0.22, 0xcfc3b0],
  ring: [[20.2, 6.7, 0], [18.1, 17.3, 2], [16.5, 17.1, 2], [16.3, 18.7, 2], [14.6, 18.4, 2], [15.1, 16.7, 2], [12.1, 16.3, 2], [11.4, 19.6, 0], [0, 17.3, 1], [3.5, 4, 1]],
  frames: { W: { wall: 8 }, N: { wall: 9 } }, flats: { rail: 'bars', iron: 0xc9c6be, cloth: 0xc98f45 },
  storeys: { 8: [[0.3, 'blind'], [6.9, 'flats'], [13.4, 'flats'], [13.75, 'blind']], 9: [[0.4, 'blind'], [5.8, 'flats'], [11.2, 'flats'], [16.6, 'flats'], [16.91, 'blind']] },
  plain: [['W', 0, null, -0.8, 4.4, 0, 0xe0c787], ['N', 0, 8.5, -0.8, 4.4, 0, 0xb9ad97], ['N', 8.5, null, -0.8, 4.4, 0, 0xe0c787]],
  boxes: [
    ['N', 11.2, 12.4, 3.35, 4.1, 0.06, 0.55, 0xd6d2c6], ['N', 14.35, 14.5, 3.7, 3.95, 0.06, 0.2, 0x26231f], ['N', 16.6, 16.75, 3.7, 3.95, 0.06, 0.2, 0x26231f], ['N', 9, 9.2, 3.5, 3.75, 0.06, 0.2, 0x26231f],
  ],
  rails: [['N', 13.6, 16.2, -0.1, 0.95, 1.35, 'bars', 0x2f2d2b], ['W', 0.6, 2.8, -0.1, 0.95, 1.35, 'bars', 0x2f2d2b], ['N', 2.6, 3.4, -0.1, 0.95, 1.35, 'bars', 0x2c4a36], ['N', 5.2, 6, -0.1, 0.95, 1.35, 'bars', 0x2c4a36]],
  cloths: [['N', 11.4, 16.5, 7.1, 1.9, 1, 0xc7763c], ['W', 0.5, 6.7, 7.1, 1.9, 0.9, 0xc98f45]],
  boards: [
    ['N', 8.5, 16.9, 0, 4.15, 0.05, 'tavN', 0.05], ['W', 0, 13.7, 0, 4.15, 0.05, 'tavW', 0.05], ['N', 0.1, 8.4, 0, 3.6, 0.05, 'entry'], ['N', 11.25, 12.35, 3.4, 4.05, 0.57, 'fans'],
    ...[[11.4, 13, 3.9, 5.1], [13, 14.2, 4.2, 5.3], [14.2, 15.6, 3.8, 5.2], [15.6, 16.6, 4.1, 5.4]].map(([a, z, y0, y1], k) => ['N', a, z, y0, y1, 1.45 + 0.03 * (k % 2), 'leaves']),
  ],
  pictures: {
    tavN: [660, 326, tavern(8.4, 4.15, [[0, 0.7, 'brick'], [0.7, 5.2, 'window'], [5.2, 5.95, 'brick'], [5.95, 7.95, 'window'], [7.95, 8.4, 'brick']], 'Dίπορτο')],
    tavW: [620, 188, tavern(13.7, 4.15, [[0, 1.5, 'brick'], [1.6, 3.7, 'door'], [3.9, 7.5, 'window'], [7.5, 8.8, 'brick'], [8.8, 12.3, 'window'], [12.3, 13.7, 'brick']])],
    entry: [360, 156, entry], fans: [110, 65, (g, w, h) => { ground(g, w, h, '#bdb9ad'); for (const x of [0.27, 0.73]) (g.fillStyle = '#2b2d2e'), g.beginPath(), g.arc(w * x, h / 2, h * 0.4, 0, 7), g.fill(), (g.fillStyle = '#777975'), g.beginPath(), g.arc(w * x, h / 2, h * 0.12, 0, 7), g.fill(); }], leaves: [220, 190, leaves],
  },
  glows: [['N', 12.5, 1.2, 3, 2.6, 1.9, 1.1], ['W', 5.6, 1.2, 3, 2.6, 1.9, 1.1]],
  street: [['orange', 'W', 4.9, 1.4, 1.44], ['orange', 'W', 11.4, 1.4, 1.53]],
};

// ---- the brown house to the south-west, and the block that stands on the same number of the map beside it
const BROWN = 0xa88a72, PALE = 0xd8cdb0;
const brownFoot = (g, w, h) => { ground(g, w, h, '#76594a'); const r = dice(13); for (let k = 0; k < 14; k++) (g.fillStyle = 'rgba(60,45,38,.18)'), g.fillRect(w * r(), h * (0.4 + 0.5 * r()), 40, 30); scrawl(g, w * 0.8, h * 0.62, w * 0.15, h * 0.3, '#a63a94', 41, 9), scrawl(g, w * 0.8, h * 0.62, w * 0.15, h * 0.3, '#3a1d38', 41, 2), scrawl(g, w * 0.62, h * 0.1, w * 0.13, h * 0.35, '#2b2523', 43, 2.5), scrawl(g, w * 0.66, h * 0.66, w * 0.1, h * 0.2, '#7fb4bd', 45, 3), scrawl(g, w * 0.95, h * 0.2, w * 0.045, h * 0.3, '#241f1e', 47); };
// No higher than the brown house: what rises above the storeys of the house counts as floating, though the real block has six.
const paleY = [3.7, 6.8];
const brown = {
  name: 'tenedou-sikinou brown', at: AT, seed: 8417, levels: 3, gf: 3.7, fh: 3.1, back: 0, first: 1, paint: BROWN, slab: [0.18, 0x8f7a68],
  ring: [[-14.4, 17.1, 2], [-13.9, 15.8, 2], [-17.2, 15.5, 0], [-14.9, 2.1, 1], [-4.9, 3.4, 1], [-7.9, 18.1, 0]],
  frames: { N: { wall: 3 }, E: { wall: 4 } }, worn: 0.45,
  storeys: { 3: [[10.14, 'blind']], 4: [[15, 'blind']] },
  plain: [['N', 0, null, -0.8, 3.7, 0, 0x9c7e67], ['E', 0, null, -0.8, 3.7, 0, 0x9c7e67]],
  panes: [
    ['E', 7.4, 8.5, 0, 2.7, 0.08, DOOR], 
    ['N', 3.6, 4.7, 0, 2.6, 0.08, DOOR],
    ...[3.7, 6.8].flatMap((y, k) => [['E', 12.45, 14.55, y, y + 3.03, 0.04, WINDOW, 0, 1, k + 1], ['E', 9.25, 11.35, y, y + 3.03, 0.04, WINDOW, 0, 1, k + 1], ['E', 6.85, 8.95, y, y + 3.03, 0.04, WINDOW, 0, 1, k + 1], ['E', 4.15, 6.25, y, y + 3.03, 0.04, WINDOW, 0, 1, k + 1], ['E', 1.15, 3.25, y, y + 3.03, 0.04, WINDOW, 0, 1, k + 1], ['N', 0.45, 2.45, y, y + 3.03, 0.04, WINDOW, 0, 1, k + 1], ['N', 3.05, 5.05, y, y + 3.03, 0.04, WINDOW, 0, 1, k + 1]]),
    ...paleY.map((y, k) => ['N', 6.00, 9.70, y, y + 3.03, 0.12, WINDOW, 0, 2, k + 1]),
  ],
  boxes: [
    ...[3.7, 6.8].flatMap((y) => [slab('E', 12, 15, y, 0.85, 0x8f7a68), slab('N', -0.85, 5.2, y - 0.01, 0.85, 0x8f7a68)]), slab('E', 7, 11.2, 6.8, 0.85, 0x8f7a68),
    ['E', 0, 15.2, 9.85, 10.1, 0, 0.22, 0x8a705e], ['N', -0.2, 5.5, 9.86, 10.09, 0, 0.22, 0x8a705e],
    ['N', 5.5, 10.12, -0.8, 9.8, -0.5, 0.08, PALE], ...paleY.flatMap((y) => [slab('N', 5.55, 10.1, y, 1.25, 0xd3d0c6), ['N', 5.55, 10.1, y, y + 0.45, 1.17, 1.25, 0xd3d0c6]]), slab('N', 5.55, 10.12, 10.1, 0.4, 0xd3d0c6),
  ],
  rails: [...[3.7, 6.8].flatMap((y) => [['E', 12, 15.8, y, 0.95, 0.8, 'ornate', 0x55504a], ['N', -0.8, 5.2, y, 0.95, 0.8, 'ornate', 0x55504a]]), ['E', 7, 11.2, 6.8, 0.95, 0.8, 'ornate', 0x55504a], ...paleY.map((y) => ['N', 5.55, 10.1, y + 0.45, 0.5, 1.2, 'bars', 0xb9b8b2]),
    ['E', 12.95, 14.15, 0.9, 1.85, 0.16, 'bars', 0xb9b4a8], ['E', 9.65, 10.85, 0.9, 1.85, 0.16, 'bars', 0xb9b4a8], ['N', 0.95, 1.95, 0.9, 1.85, 0.16, 'bars', 0xb9b4a8]],
  boards: [['E', 13, 14.1, 0.95, 2.7, 0.09, 'shutter'], ['E', 9.7, 10.8, 0.95, 2.7, 0.09, 'shutter'], ['E', 4.6, 5.7, 0.95, 2.7, 0.09, 'shutter'], ['E', 1.6, 2.7, 0.95, 2.7, 0.09, 'shutter'], ['N', 1, 1.9, 0.95, 2.7, 0.09, 'shutter'], ['E', 8.7, 15, 0, 3.4, 0.04, 'foot'], ['N', 5.7, 8.2, 0, 3.3, 0.12, 'green'], ['N', 8.4, 9.9, 0, 3.1, 0.12, 'dark'], ['E', 14.2, 14.8, 2.95, 3.29, 0.06, 'nameS']],
  pictures: { shutter: [110, 170, shutter('#7a5f4d', '#cfcabd', '#4c4a47')], foot: [560, 302, brownFoot], green: [150, 190, roller('#3c4f48', '#2a3833')], dark: [100, 190, (g, w, h) => (ground(g, w, h, '#77736a'), shade(g, 8, 10, w - 16, h - 12, '#3d4242', '#1a1c1d'))], nameS: street('ΣΙΚΙΝΟΥ') },
  street: [['orange', 'E', 1.8, 1.4, 1.53], ['orange', 'E', 6.4, 1.4, 1.53]],
};

// ---- the yellow block to the north-east: an empty showroom, the black entrance and the café
const LEMON = 0xe2c78c, WOOD = 0x5b3a2c;
/** The empty showroom, with the red wall that stands in it. */
const showroom = (red) => (g, w, h) => {
  ground(g, w, h, '#5a5f5c'), shade(g, 5, 5, w - 10, h - 14, '#8b9088', '#3b3a36'); (g.fillStyle = '#4b4843'), g.fillRect(w * 0.08, h * 0.3, w * 0.34, h * 0.5), (g.fillStyle = '#25272a'), g.fillRect(w * 0.55, h * 0.32, w * 0.26, h * 0.14);
  if (red) (g.fillStyle = '#a3182a'), g.fillRect(w * 0.08, h * 0.05, w * 0.5, h * 0.88);
  (g.fillStyle = '#f0ead6'); for (let k = 0; k < 5; k++) g.fillRect(w * (0.14 + 0.18 * k), h * 0.07, 7, 3);
  (g.fillStyle = '#a5b3a6'), g.fillRect(w * 0.9, h * 0.04, w * 0.07, h * 0.92), (g.fillStyle = '#b89a58'), g.fillRect(5, h * 0.93, w - 10, h * 0.05);
  (g.fillStyle = 'rgba(255,255,255,.13)'), g.beginPath(), g.moveTo(w * 0.2, h), g.lineTo(w * 0.48, 0), g.lineTo(w * 0.62, 0), g.lineTo(w * 0.34, h), g.fill();
};
function marble(g, w, h) {
  ground(g, w, h, '#26282a'); const r = dice(19); (g.lineWidth = 1); for (let k = 0; k < 70; k++) (g.strokeStyle = `rgba(200,205,205,${0.08 + 0.16 * r()})`), g.beginPath(), g.moveTo(w * r(), h * r()), g.lineTo(w * r(), h * r()), g.stroke();
  const x = w * 0.23, a = w * 0.54, y = h * 0.2; (g.fillStyle = '#101112'), g.fillRect(x, y, a, h * 0.8), (g.fillStyle = '#cfc9b8'), g.fillRect(x, h * 0.78, a, h * 0.17);
  (g.strokeStyle = '#d6d1c0'), (g.lineWidth = 2.5); g.save(), g.beginPath(), g.rect(x, y, a, h * 0.58), g.clip(), g.beginPath(); for (let k = -8; k < 14; k++) g.moveTo(x + k * 22, y), g.lineTo(x + k * 22 + 70, h * 0.78), g.moveTo(x + k * 22 + 70, y), g.lineTo(x + k * 22, h * 0.78); g.stroke(), g.restore();
  (g.lineWidth = 6), g.strokeRect(x, y, a / 2, h * 0.76), g.strokeRect(x + a / 2, y, a / 2, h * 0.76), says(g, '49', w * 0.11, h * 0.3, w * 0.12, 'plain', 18, '#e7e5dc');
  (g.fillStyle = '#e4e2da'), g.fillRect(w * 0.1, h * 0.52, 10, 6), g.fillRect(w * 0.88, h * 0.55, 12, 18);
}
const cafeSign = (g, w, h) => { ground(g, w, h, '#f1f0ea'), (g.strokeStyle = '#8f8d86'), (g.lineWidth = 4), g.strokeRect(2, 2, w - 4, h - 4), says(g, 'ΚΑΦΕ - ΟΥΖΕΡΙ', w * 0.5, h * 0.2, w * 0.8, 'plain', h * 0.17, '#55565a'), says(g, 'ΤΟ..', w * 0.2, h * 0.47, w * 0.3, 'comic', h * 0.24, '#26272b'), says(g, 'μπέρδεμα ?', w * 0.52, h * 0.74, w * 0.88, 'comic', h * 0.34, '#26272b'); };
const cafeFront = (g, w, h) => { ground(g, w, h, '#b7ac95'); for (let k = 0; k < 3; k++) { shade(g, (w * k) / 3 + 5, h * 0.04, w / 3 - 10, h * 0.92, '#4b5450', '#1f2221'); (g.fillStyle = 'rgba(190,196,188,.35)'); for (let y = h * 0.6; y < h * 0.93; y += 7) g.fillRect((w * k) / 3 + 5, y, w / 3 - 10, 3); } says(g, 'ΚΑΦΕ ΟΥΖΕΡΙ', w * 0.5, h * 0.16, w * 0.27, 'plain', h * 0.07, '#e2e0d6'); };
const lemon = {
  name: 'tenedou-sikinou lemon', at: AT, seed: 23630, levels: 4, gf: 4, fh: 3.05, back: 1, first: 1, paint: LEMON, slab: [0.24, LEMON],
  ring: [[22.9, -14, 2], [22.2, -10.3, 2], [23.3, -10.1, 0], [22, -0.8, 1], [7, -3.8, 1], [9.4, -16.5, 0]],
  frames: { S: { wall: 3 }, W: { wall: 4 } },
  storeys: { 3: [[15.36, 'blind']], 4: [[12.96, 'blind']] },
  plain: [['S', 0, 6.6, -0.8, 4, 0, 0xdcd3cc], ['S', 6.6, 10.3, -0.8, 4, 0, 0x2a2c2e], ['S', 10.3, null, -0.8, 4, 0, 0xc6ae86], ['W', 0, null, -0.8, 4, 0, 0xdcd3cc]],
  panes: [
    ['S', 10.75, 12.1, 0, 2.55, 0.05, DOOR],
    ...[4, 7.05].flatMap((y, k) => [['S', 0.45, 3.35, y, y + 3.03, 0.04, WINDOW, 0, 1, k + 1], ['S', 4.75, 7.45, y, y + 3.03, 0.62, WINDOW, 0, 1, k + 1], ['S', 9.15, 11.85, y, y + 3.03, 0.62, WINDOW, 0, 1, k + 1], ['S', 12.15, 15.05, y, y + 3.03, 0.04, WINDOW, 0, 1, k + 1],
      ['W', 9.15, 12.25, y, y + 3.03, 0.04, WINDOW, 0, 1, k + 1], ['W', 5.75, 8.25, y, y + 3.03, 0.04, WINDOW, 0, 1, k + 1], ['W', 0.95, 3.45, y, y + 3.03, 0.04, WINDOW, 0, 1, k + 1]]),
  ],
  boxes: [
    ['S', 4.6, 12, 4, 10.4, 0, 0.58, LEMON], ['S', 4.6, 12, 3.76, 4, 0, 0.58, 0xd2b880],
    ...[4, 7.05].flatMap((y) => [slab('S', 0, 4.6, y, 1.2, 0xd9bf86), slab('W', 5, 14.15, y - 0.01, 1.2, 0xd9bf86), slab('S', 12, 15.3, y, 1.2, 0xd9bf86), ['S', -1.1, 4.6, y, y + 0.62, 1.08, 1.2, LEMON], ['W', 5, 14.07, y, y + 0.61, 1.08, 1.2, LEMON], ['W', 5, 5.12, y, y + 0.6, 0, 1.08, LEMON], ['S', 12, 15.3, y, y + 0.62, 1.08, 1.2, LEMON], ['S', 15.18, 15.3, y, y + 0.6, 0, 1.08, LEMON]]),
    ['S', -0.4, 15.3, 10.1, 10.38, 0, 0.7, 0xd9bf86], ['W', 0, 13.3, 10.11, 10.37, 0, 0.7, 0xd9bf86],
    ['W', 0.1, 12.9, -0.3, 0.15, 0, 0.6, 0x7d7c78], ['W', 0.1, 12.9, 0.15, 0.38, 0, 0.3, 0xb4b2ab],
    ['S', 10.55, 12.4, 2.7, 3.05, 0, 0.55, 0xd8d3c4], ['S', 11.4, 12.3, 3.05, 3.7, 0.05, 0.5, 0xb9b3a4], ['S', 6.95, 7.15, 2.75, 2.95, 0.05, 0.25, 0xf0ead6], ['S', 9.75, 9.95, 2.75, 2.95, 0.05, 0.25, 0xf0ead6],
  ],
  rails: [...[4, 7.05].flatMap((y) => [['S', -1.1, 4.6, y + 0.62, 0.38, 1.14, 'bars', WOOD], ['W', 5, 14.05, y + 0.62, 0.38, 1.14, 'bars', WOOD], ['S', 12, 15.3, y + 0.62, 0.38, 1.14, 'bars', WOOD]])],
  cloths: [['S', 12.3, 15.3, 3.5, 1.7, 0.7, 0xe6ddc6], ...[4, 7.05].flatMap((y) => [['S', 5.1, 7.1, y + 2.4, 0.6, 0.55, 0x7d5248, 0.6], ['S', 9.5, 11.5, y + 2.4, 0.6, 0.55, 0x7d5248, 0.6]])],
  boards: [
    ['S', 0.7, 3.6, 0.3, 3.5, 0.06, 'room', 0.05], ['S', 4.3, 6.5, 0.3, 3.5, 0.06, 'roomRed', 0.05], ['W', 0.5, 4, 0.38, 3.5, 0.06, 'room', 0.05], ['W', 4.7, 8, 0.38, 3.5, 0.06, 'room', 0.05], ['W', 8.7, 12.3, 0.38, 3.5, 0.06, 'room', 0.05],
    ['S', 6.62, 10.28, 0, 3.75, 0.05, 'marble'], ['S', 10.35, 11.35, 3.08, 3.72, 0.62, 'cafe', 0.4], ['S', 12.45, 15.1, 0.3, 2.75, 0.05, 'cafeFront', 0.12],
  ],
  pictures: { room: [290, 290, showroom(false)], roomRed: [200, 290, showroom(true)], marble: [340, 348, marble], cafe: [180, 116, cafeSign], cafeFront: [280, 258, cafeFront] },
  street: [['orange', 'W', 2.2, 1.4, 1.61], ['orange', 'W', 6.6, 1.4, 1.53], ['orange', 'W', 10.6, 1.4, 1.36]],
};

// ---- the block with the barber, down Σικίνου
const gate = (g, w, h) => { ground(g, w, h, '#1b1c1d'); (g.fillStyle = '#6d6c68'); for (let x = 3; x < w; x += 10) g.fillRect(x, 0, 4, h); g.fillRect(0, h * 0.45, w, 6), g.fillRect(0, 0, w, 6), g.fillRect(0, h - 8, w, 8); };
const barber = (g, w, h) => {
  ground(g, w, h, '#8b8a84'), shade(g, 6, h * 0.16, w - 12, h * 0.8, '#6e7466', '#23262a'); (g.fillStyle = '#2b2724'), g.fillRect(w * 0.12, h * 0.42, w * 0.3, h * 0.05), g.fillRect(w * 0.12, h * 0.56, w * 0.3, h * 0.05), (g.fillStyle = '#17181a'), g.fillRect(w * 0.55, h * 0.55, w * 0.13, h * 0.3), g.fillRect(w * 0.52, h * 0.7, w * 0.19, h * 0.06);
  (g.fillStyle = '#f4f6ee'), g.fillRect(w * 0.76, h * 0.24, w * 0.08, 5), (g.fillStyle = '#4e4f4d'), g.fillRect(w * 0.64, h * 0.16, 7, h * 0.8), g.fillRect(0, h * 0.95, w, h * 0.05), scrawl(g, w * 0.7, h * 0.3, w * 0.16, h * 0.14, '#d9dccf', 51, 1.5);
};
const letters = (g, w, h) => { ground(g, w, h, '#a5a39c'); [...'ΚΟΥΡΕΙΟ'].forEach((c, k) => says(g, c, w / 2, h * (0.09 + 0.137 * k), w * 0.8, 'plain', h * 0.115, '#2a2a2c', 800)); };
const orange = (g, w, h) => {
  ground(g, w, h, '#a03a1e'), shade(g, 6, h * 0.24, w - 12, h * 0.7, '#8f4a22', '#3a1c12'); (g.fillStyle = '#e2542a'), g.fillRect(0, 0, w, h * 0.17); const r = dice(61);
  for (let y = 0; y < 4; y++) { (g.fillStyle = '#d08a34'), g.fillRect(w * 0.08, h * (0.42 + 0.13 * y), w * 0.6, 4); for (let k = 0; k < 7; k++) (g.fillStyle = ['#e0b04e', '#3a2a22', '#c9c2b0', '#7d2a1c'][(k + y) % 4]), g.fillRect(w * (0.1 + 0.08 * k), h * (0.42 + 0.13 * y) - 14, 9, 8 + 6 * r()); }
};
const blue = (g, w, h) => { ground(g, w, h, '#23357c'), shade(g, w * 0.1, h * 0.06, w * 0.8, h * 0.88, '#3a4146', '#15181b'); (g.fillStyle = '#23357c'), g.fillRect(w * 0.48, 0, 8, h); for (const [x, y, c] of [[0.2, 0.3, '#d98a3a'], [0.3, 0.42, '#d8d4c4'], [0.6, 0.32, '#c9d2dc'], [0.62, 0.5, '#d98a3a']]) (g.fillStyle = c), g.fillRect(w * x, h * y, w * 0.14, h * 0.1); };
const GREY = 0xb3aea4;
const barberHouse = {
  name: 'tenedou-sikinou barber', at: AT, seed: 16052, levels: 6, gf: 4.3, fh: 3.05, back: 0, first: 1, paint: GREY, slab: [0.24, 0xd3d0c8],
  ring: [[9.9, 19.3, 2], [7.9, 29.1, 2], [7, 28.9, 2], [6.1, 32.8, 2], [7.8, 32.8, 2], [7.6, 31.8, 2], [14.3, 30.4, 0], [13.6, 36.7, 0], [15.9, 46.3, 2], [-4.6, 50.7, 1], [-6.1, 45.5, 1], [-2.1, 30.5, 2], [-3.4, 30.2, 1], [0, 17.3, 0]],
  frames: { W: { wall: 12 }, V: { wall: 10 }, U: { wall: 9 } }, flats: { rail: 'bars', iron: 0x4a4a4a, cloth: false },
  storeys: { 9: [[5.44, 'flats']], 10: [[7.7, 'flats'], [15.49, 'flats']], 12: [[6.6, 'flats'], [13.34, 'flats']] },
  plain: [['W', 0, null, -0.8, 4.3, 0, 0x9f9c95], ['V', 0, null, -0.8, 4.3, 0, 0x9f9c95], ['U', 0, null, -0.8, 4.3, 0, 0x9f9c95]],
  panes: [['V', 1, 4.4, 0.1, 3, 0.05, BIG, SMALL], ['V', 5.6, 7.2, 0, 2.7, 0.05, DOOR], ['V', 8.6, 12.4, 0.1, 3, 0.05, SHOP, CAFE, 2], ['U', 1, 4.4, 0.1, 3, 0.05, SHOP, SMALL]],
  boxes: [['W', 6.2, 6.8, -0.8, 4, 0, 0.12, 0xa5a39c], ['W', 10.1, 10.7, -0.8, 4, 0, 0.12, 0xa5a39c], ['W', 0.1, 2.6, 2.75, 3.85, 0, 0.5, 0x22337a]],
  boards: [['W', 0.15, 2.55, 0, 2.75, 0.05, 'blue', 0.1], ['W', 3, 6.1, 0, 2.9, 0.05, 'gate'], ['W', 6.85, 10.05, 0.1, 3.6, 0.05, 'barber', 0.35], ['W', 10.2, 10.6, 0.7, 2.9, 0.14, 'letters'], ['W', 10.75, 13.2, 0, 3.6, 0.05, 'orange', 0.35]],
  pictures: { blue: [200, 229, blue], gate: [220, 206, gate], barber: [280, 306, barber], letters: [44, 242, letters], orange: [214, 315, orange] },
  glows: [['W', 8.4, 1.2, 3, 2.6, 2, 1.1], ['W', 12, 1.2, 2.4, 2.4, 1.9, 1.3]],
  street: [['orange', 'W', 2.8, 1.4, 1.61], ['orange', 'W', 8, 1.4, 1.44], ['orange', 'W', 13, 1.4, 1.53]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '19_15': { 24084: beige, 16054: tavernHouse, 8417: brown, 23630: lemon, 16052: barberHouse } };
