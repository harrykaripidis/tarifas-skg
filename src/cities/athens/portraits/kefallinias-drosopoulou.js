// Κεφαλληνίας with Ιωάννου Δροσοπούλου in Κυψέλη. Measured on Mapillary 788702479482244 (June 2023), 754173782577863, 364145725911312, 153957800623486, 559445429256492 (July 2022),
// 589083009384613, 104444982212655, 166006415801405 (April 2022) and 119707193969454, 1771241949731210, 2255236777957052, 485693869685455 (February 2022).
// The places of these photos are up to 4 m out along the street: lengths are taken from the corner of the house, not from the ends of the wall.
import { BIG, CLOTHES, DOOR, OFFICE, SHOP, SMALL, WINDOW, ground, says } from './draw.js';

const AT = [-37, -2604];
// The street trees keep their leaves in the photos of February: 'orange', grown large, since the mulberry of the game is bare in winter.
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const roller = (col, dark) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2.5); };
const shutter = (g, w, h) => { ground(g, w, h, '#d9d3c6'); const a = w * 0.1; (g.fillStyle = '#4a3328'), g.fillRect(a, a, w - 2 * a, h - 1.6 * a); (g.fillStyle = '#6a4a39'); for (let y = a + 2; y < h - a; y += 6) g.fillRect(a + 2, y, w - 2 * a - 4, 3.4); };
const barred = (g, w, h) => { ground(g, w, h, '#25282a'); (g.fillStyle = '#6f7577'); for (let k = 0; k <= 9; k++) g.fillRect(0, (h - 4) * (k / 9), w, 3.5); for (const x of [0.02, 0.33, 0.65, 0.95]) g.fillRect(w * x, 0, 4, h); };

/** Fat sprayed shapes in a row: no letters on purpose, since what is written there is not ours to repeat. */
function spray(g, x, y, w, h, n, fill, edge, seed) {
  const r = dice(seed), b = w / n; g.lineJoin = 'round';
  for (let k = 0; k < n; k++) {
    const l = x + k * b, t = y + h * 0.16 * r(), d = y + h * (0.86 + 0.14 * r()), lean = b * (0.3 * r() - 0.15);
    const arm = b * (0.25 + 0.3 * r()), notch = h * (0.25 + 0.2 * r()), up = k % 2;
    g.beginPath(), g.moveTo(l + lean - b * 0.12, t), g.lineTo(l + b * 1.15 + lean, t + h * 0.08 * r()), g.lineTo(l + b * 1.02, t + notch * 0.6), g.lineTo(l + arm + b * 0.3, t + notch * (up ? 0.7 : 1.1)), g.quadraticCurveTo(l + b * 1.35, y + h * 0.5, l + b * 1.12 - lean, d), g.lineTo(l + b * 0.62, d - h * 0.05), g.lineTo(l + b * 0.5, d - notch * (up ? 1 : 0.5)), g.lineTo(l + b * 0.3, d), g.lineTo(l - b * 0.16, d - h * 0.03), g.quadraticCurveTo(l + arm * 0.7, y + h * 0.5, l + lean - b * 0.12, t);
    (g.fillStyle = fill[k % fill.length]), g.fill(), (g.strokeStyle = edge), (g.lineWidth = h * 0.045), g.stroke();
    (g.strokeStyle = 'rgba(255,255,255,.55)'), (g.lineWidth = h * 0.025), g.beginPath(), g.moveTo(l + lean + b * 0.1, t + h * 0.08), g.lineTo(l + b * 0.6, t + h * 0.09), g.stroke();
  }
}
function scrawl(g, x, y, w, h, col, seed) { const r = dice(seed); (g.strokeStyle = col), (g.lineWidth = 2.4), g.beginPath(), g.moveTo(x, y + h / 2); for (let k = 1; k < 9; k++) { const a = x + (w * k) / 9, up = y + h * 0.3 * r(), low = y + h * (0.7 + 0.3 * r()); g.bezierCurveTo(a - w * 0.02, up, a + w * 0.09, up, a, y + h * 0.5), g.bezierCurveTo(a - w * 0.07, low, a + w * 0.02, low, a + w * 0.04, y + h * 0.55); } g.stroke(); }
function plaster(g, w, h, seed) { ground(g, w, h, '#8d867b'); const r = dice(seed); for (let k = 0; k < 46; k++) (g.fillStyle = ['rgba(222,218,210,.4)', 'rgba(110,98,84,.22)', 'rgba(190,176,156,.4)'][k % 3]), g.fillRect(w * r() - 20, h * r() - 10, 20 + 70 * r(), 8 + 34 * r()); }
const vent = (g, x, y, w, h) => { (g.fillStyle = '#d5d1c6'), g.fillRect(x, y, w, h), (g.fillStyle = '#9d988c'); for (let k = 1; k < 9; k++) g.fillRect(x + 4, y + (h * k) / 9, w / 2 - 7, 2), g.fillRect(x + w / 2 + 3, y + (h * k) / 9, w / 2 - 7, 2); };
function wallWest(g, w, h) {
  plaster(g, w, h, 5); const m = w / 6.4;
  vent(g, 1 * m, h - 1.35 * m, 1.15 * m, 1.05 * m), vent(g, 3.55 * m, h - 1.35 * m, 1.15 * m, 1.05 * m);
  spray(g, 0.75 * m, h * 0.06, 3.1 * m, h * 0.38, 4, ['#3f9a5c', '#6b3f86', '#7a4a93', '#59367a'], '#1d1a22', 11), spray(g, 4.1 * m, h * 0.05, 2.2 * m, h * 0.42, 4, ['#cf4a3a', '#e6d9c6', '#d9583f'], '#8c2320', 23);
  (g.fillStyle = '#e2c33d'), g.beginPath(), g.arc(4.95 * m, h * 0.36, m * 0.24, 0, 7), g.fill(), scrawl(g, 0.05 * m, h * 0.15, 0.6 * m, h * 0.13, '#2a2730', 3), scrawl(g, 2.4 * m, h * 0.6, 0.8 * m, h * 0.15, '#c8713c', 8), scrawl(g, 4.9 * m, h * 0.62, 1.3 * m, h * 0.2, '#26242a', 31);
}
function wallNorth(g, w, h) {
  plaster(g, w, h, 9); const m = w / 10; for (const u of [1.1, 4.7, 7.9]) vent(g, u * m, h - 1.3 * m, 1.1 * m, m);
  spray(g, 0.1 * m, h * 0.3, 1.5 * m, h * 0.4, 3, ['#c9553c', '#b9b2a4'], '#7c2a22', 41), spray(g, 2.3 * m, h * 0.08, 2.3 * m, h * 0.82, 3, ['#dcc02c', '#e3cb45'], '#2b2718', 7), spray(g, 5.9 * m, h * 0.06, 1.8 * m, h * 0.84, 2, ['#4fa3bd', '#63b3c9'], '#1d4f66', 19), spray(g, 7.75 * m, h * 0.06, 1.6 * m, h * 0.36, 4, ['#d98aa0', '#e2a0b0'], '#8d2f4d', 29);
  scrawl(g, 4.7 * m, h * 0.2, m, h * 0.2, '#2b2930', 13), scrawl(g, 9.45 * m, h * 0.3, 0.45 * m, h * 0.5, '#2b2930', 17);
}
const streetName = (name) => (g, w, h) => { ground(g, w, h, '#1f4c9a'), (g.strokeStyle = '#e8ecf2'), (g.lineWidth = 2), g.strokeRect(3, 3, w - 6, h - 6), says(g, 'ΟΔΟΣ', w / 2, h * 0.27, w * 0.5, 'plain', h * 0.2, '#f0f3f7'), says(g, name, w / 2, h * 0.63, w * 0.88, 'plain', h * 0.28, '#f0f3f7'); };

const Y = (gf, fh, k) => gf + fh * (k - 1);
const EARTH = 0x9c8874, LIP = 0xb7ab99;
const graffiti = {
  name: 'kefallinias-drosopoulou graffiti', at: AT, seed: 27479, levels: 5, gf: 4.5, fh: 3.1, back: 1, first: 1, sun: true, paint: EARTH, slab: [0.2, LIP], worn: 0.4,
  flats: { rail: 'bars', iron: 0xb4b4ac, cloth: false },
  ring: [[20, 7.5, 0], [17.7, 19.3, 2], [14.3, 18.6, 2], [14.7, 16.6, 2], [13, 16.3, 2], [12.1, 20.6, 0], [1.4, 18.6, 1], [4.2, 4.4, 1]],
  frames: { W: { wall: 6 }, N: { wall: 7 } },
  storeys: { 6: [[0.5, 'blind'], [6.5, 'flats'], [7.3, 'blind'], [13.9, 'flats'], [14.46, 'blind']], 7: [[0.4, 'blind'], [5.6, 'flats'], [6.8, 'blind'], [10.9, 'flats'], [11.8, 'blind'], [15.6, 'flats'], [16.09, 'blind']] },
  plain: [['W', 0, null, -0.8, 4.5, 0, EARTH], ['N', 0, null, -0.8, 4.5, 0, EARTH]],
  panes: [['W', 7.5, 9.4, 0, 2.7, 0.05, DOOR], ['N', 3.2, 4.8, 0, 2.6, 0.05, DOOR]],
  boxes: [['W', 6.5, 10, 3.02, 3.2, 0, 1.1, LIP], ['W', 6.6, 7.3, -0.8, 3.02, 0, 0.1, 0x6f6052], ['W', 9.55, 10, -0.8, 3.02, 0, 0.1, 0x6f6052], ['W', 0, 14.46, 13.58, 13.78, 0, 0.8, LIP], ['N', 0, 16.09, 13.57, 13.77, 0, 0.8, LIP]],
  boards: [['W', 0.02, 6.42, 0, 2.2, 0.05, 'west'], ['N', 6, 16, 0, 2.2, 0.05, 'north'],
    ...[0.9, 3.5, 10.6].map((u) => ['W', u, u + 1.5, 2.35, 3.95, 0.07, 'shutter']), ...[0.8, 7, 10.6, 13.8].map((u) => ['N', u, u + 1.5, 2.35, 3.95, 0.07, 'shutter']),
    ['W', 0.12, 0.82, 3.05, 3.45, 0.06, 'drosopoulou'], ['N', 15.35, 16, 3.05, 3.45, 0.06, 'kefallinias']],
  pictures: { west: [672, 231, wallWest], north: [700, 154, wallNorth], shutter: [120, 128, shutter], drosopoulou: [150, 86, streetName('Ι. ΔΡΟΣΟΠΟΥΛΟΥ')], kefallinias: [150, 86, streetName('ΚΕΦΑΛΛΗΝΙΑΣ')] },
  street: [['orange', 'W', 6.2, 1.3, 1.4], ['orange', 'N', 11.4, 1.2, 1.35], ['orange', 'N', 5.4, 1.2, 1.4], ['orange', 'N', 0.6, 1.2, 1.35], ...[0.8, 2.6, 4.4].map((u) => ['bollard', 'W', u, 1.6]), ...[15.2, 13.4].map((u) => ['bollard', 'N', u, 1.6])],
};

const BROWN = 0x8b7665, SAND = 0xc2b49c, MUSTARD = 0xa8874f;
const fancy = (g, w, h) => {
  ground(g, w, h, '#bcd3da'); (g.fillStyle = '#b5382f'), g.beginPath(), g.moveTo(w * 0.14, h * 0.5), g.quadraticCurveTo(w * 0.5, h * 0.2, w * 0.86, h * 0.5), g.lineTo(w * 0.82, h * 0.78), g.quadraticCurveTo(w * 0.5, h * 0.52, w * 0.18, h * 0.78), g.fill();
  for (const [x, y] of [[0.17, 0.34], [0.27, 0.24], [0.73, 0.24], [0.83, 0.34]]) (g.fillStyle = '#cf4b3c'), g.beginPath(), g.arc(w * x, h * y, h * 0.1, 0, 7), g.fill(), (g.fillStyle = '#5d7f4e'), g.fillRect(w * x - 3, h * (y + 0.09), 7, 7);
  says(g, 'fancy junior', w / 2, h * 0.53, w * 0.58, 'slab', h * 0.2, '#f6ecd6');
};
const poster = (back, ink) => (g, w, h) => { ground(g, w, h, back), (g.fillStyle = ink); for (let k = 0; k < 6; k++) g.fillRect(w * 0.14, h * (0.12 + 0.13 * k), w * (k % 2 ? 0.55 : 0.72), h * (k ? 0.04 : 0.09)); };
const arcade = {
  name: 'kefallinias-drosopoulou arcade', at: AT, seed: 26229, levels: 6, gf: 4.3, fh: 3.05, back: 1, first: 1, sun: true, paint: BROWN, slab: [0.28, SAND], worn: 0.3,
  flats: { rail: 'bars', iron: 0x8b8a83, cloth: 0xc9c2b2, stripes: false },
  ring: [[-19.1, -1.8, 1], [-7.7, 0.4, 1], [-8.5, 4.4, 1], [-4.7, 5.1, 1], [-9, 27.6, 0], [-21.5, 25, 2], [-20, 17.4, 2], [-22.8, 16.8, 2]],
  frames: { N: { wall: 0 }, C: { wall: 1 }, J: { wall: 2 }, E: { wall: 3 }, A: { wall: 3, from: [0, -3.83], to: [22.97, -3.83] }, end: { wall: 3, from: [0, 0], to: [0, -3.83] } },
  storeys: { 0: [[0.3, 'blind'], [5.8, 'flats'], [11.3, 'flats'], [11.64, 'blind']], 1: [[4.08, 'blind']], 2: [[3.83, 'blind']], 3: [[0.3, 'blind'], [7.2, 'flats'], [14.2, 'flats'], [16.8, 'blind'], [22.7, 'flats'], [22.97, 'blind']] },
  plain: [['N', 0, null, -0.8, 4.3, 0, MUSTARD], ['C', 0, null, -0.8, 4.3, 0, MUSTARD], ['A', 0, null, -0.8, 4.3, 0, 0x8d7a5c], ['end', 0, null, -0.8, 4.3, 0, BROWN]],
  panes: [['N', 0.75, 4.6, 0.25, 2.4, 0.05, SHOP, CLOTHES, 2], ['N', 5.5, 8.1, 0.15, 3.4, 0.05, BIG, SMALL], ['N', 8.8, 11, 0.15, 3.4, 0.05, BIG, OFFICE], ['C', 0.6, 3.5, 0.25, 2.3, 0.05, SHOP, CLOTHES],
    ...[0.8, 5.3, 9.8, 14.3, 18.8].map((u, k) => ['A', u, u + 3.8, 0.15, 2.4, 0.05, BIG, k > 2 ? CLOTHES : OFFICE, 2]), ...[1, 2, 3, 4].flatMap((k) => [['C', 0.1, 1.7, Y(4.3, 3.05, k), Y(4.3, 3.05, k) + 2.75, 0.04, WINDOW, 0, 1, k], ['E', 14.4, 16.6, Y(4.3, 3.05, k), Y(4.3, 3.05, k) + 2.75, 0.04, WINDOW, 0, 1, k]])],
  boxes: [
    ...[0.05, 5.6, 11.1, 16.6, 22.15].map((u) => ['E', u, u + 0.77, -0.8, 4, -0.77, 0, SAND]), ['E', 0, 22.97, 3.95, 4.28, -0.35, 0.02, SAND],
    ...[0.8, 5.3, 9.8, 14.3, 18.8].map((u) => ['A', u, u + 3.8, 2.55, 3.9, 0, 0.06, 0x8c9a72]),
    ['N', 0, 0.65, -0.8, 4.28, 0, 0.12, SAND], ['N', 4.7, 5.4, -0.8, 4.28, 0, 0.12, BROWN], ['N', 8.2, 8.7, -0.8, 4.28, 0, 0.12, BROWN], ['N', 11.1, 11.64, -0.8, 4.28, 0, 0.12, BROWN], ['C', 0.6, 3.5, 3.4, 4.1, 0, 0.05, 0xd5d3ca],
    // the slabs of the storeys run round the inner corner as pale bands: that is how one knows the house from afar
    ...[1, 2, 3, 4, 5].flatMap((k) => { const y = Y(4.3, 3.05, k); return [['C', 0, 4.08, y - 0.27, y, 0, 0.1, SAND], ['J', 0, 3.7, y - 0.26, y - 0.01, 0, 0.1, SAND]]; }),
    ...[1, 2, 3, 4].map((k) => ['C', 1.9, 4, Y(4.3, 3.05, k) + 0.02, Y(4.3, 3.05, k) + 2.76, 0, 0.04, 0x5f4f45]), ...[1, 2, 3, 4].map((k) => ['J', 0.15, 3.6, Y(4.3, 3.05, k) + 0.02, Y(4.3, 3.05, k) + 2.76, 0, 0.04, 0x65544a]),
  ],
  floors: [['E', [[0, 0], [22.97, 0], [22.97, -3.85], [0, -3.85]], 4.27, false, 0xb0a48e]],
  boards: [['N', 0.8, 4.55, 2.5, 3.9, 0.08, 'fancy', 0.25], ['C', 0.7, 3.4, 2.4, 3.35, 0.08, 'fancy', 0.25], ['N', 4.0, 4.5, 1.5, 2.2, 0.09, 'yellow'], ['N', 4.0, 4.5, 0.6, 1.4, 0.09, 'red'], ['E', 17, 17.3, 1.1, 1.8, 0.02, 'red']],
  pictures: { fancy: [400, 150, fancy], yellow: [60, 84, poster('#d8bd2e', '#2b2a26')], red: [60, 90, poster('#c2432f', '#f0e2d0')] },
  street: [['orange', 'N', -0.4, 1.3, 1.2], ['orange', 'N', 5, 0.9, 1.4], ['orange', 'N', 10.2, 0.9, 1.4], ['cabinet', 'C', 2.6, 2.2], ['orange', 'E', 4, 0.6, 1.45], ['orange', 'E', 12.4, 0.6, 1.4], ['scooter', 'E', 19.5, 0.5, 90], ...[6, 8, 10, 14.5, 16.5, 18.2, 20.8, 22.3].map((u) => ['bollard', 'E', u, 0.9])],
  glows: [['N', 2.6, 1.2, 3, 2.4, 1.8, 1.2]],
};

const WHITE = 0xf3f2ed;
const white = {
  name: 'kefallinias-drosopoulou white', at: AT, seed: 29837, levels: 4, gf: 2.9, fh: 3.7, back: 0, first: 1, sun: true, paint: WHITE, slab: [0.2, WHITE], worn: 0.1,
  ring: [[23.7, -0.8, 1], [5.6, -4.6, 1], [8.9, -21.6, 0], [23.1, -19, 2], [23, -14.1, 2], [24.7, -13.9, 2], [23.3, -8.6, 2], [24.9, -8.2, 0]],
  frames: { S: { wall: 0 }, W: { wall: 1 } },
  storeys: { 0: [[18.4, 'blind']], 1: [[17.3, 'blind']] },
  plain: [['S', 0, null, -0.8, 2.9, 0, 0xebe9e2], ['W', 0, null, -0.8, 2.9, 0, 0xebe9e2]],
  panes: [
    ...[1, 2, 3].flatMap((k) => { const y = Y(2.9, 3.7, k), out = k > 1 ? 0.84 : 0.04, up = y + 3.4;
      return [['S', 1, 3.2, y, up, 0.04, WINDOW, 0, 1, k], ['S', 7.2, 9.6, y, up, out, WINDOW, 0, 1, k], ['S', 13.7, 16.1, y, up, 0.04, WINDOW, 0, 1, k], ['W', 14.2, 16.4, y, up, 0.04, WINDOW, 0, 1, k], ['W', 6, 10.6, y, up, out, WINDOW, 0, 2, k], ['W', 1.4, 3.6, y, up, 0.04, WINDOW, 0, 1, k]]; }),
    ['W', 11.9, 13.2, 0, 2.5, 0.05, DOOR]],
  boxes: [
    ['S', 5, 11.4, 6.6, 13.9, 0, 0.8, WHITE], ['W', 5.4, 11.2, 6.6, 13.9, 0, 0.8, WHITE], ['S', 0, 18.4, 13.72, 14, 0, 0.45, 0xd6d3c9], ['W', 0, 17.3, 13.73, 13.99, 0, 0.45, 0xd6d3c9], ['S', 4.9, 11.5, 13.7, 14.02, 0.4, 1.15, 0xd6d3c9], ['W', 5.3, 11.3, 13.7, 14.02, 0.4, 1.15, 0xd6d3c9],
    ['S', 0, 18.4, 2.72, 2.88, 0, 0.09, 0xd2cfc5], ['W', 0, 17.3, 2.72, 2.88, 0, 0.09, 0xd2cfc5], ['S', 0, 18.4, -0.8, 0.45, 0, 0.06, 0xc2beb3], ['W', 0, 11.8, -0.8, 0.45, 0, 0.06, 0xc2beb3], ['W', 13.3, 17.3, -0.8, 0.45, 0, 0.06, 0xc2beb3],
    ['S', 6.9, 9.9, 2.9, 3.05, 0, 0.5, 0xd2cfc5], ['S', 13.4, 16.4, 2.9, 3.05, 0, 0.5, 0xd2cfc5], ['S', 4.4, 4.6, 0.45, 6.6, 0, 0.12, 0xb9b6ac],
  ],
  rails: [['S', 6.95, 9.85, 3.05, 0.95, 0.46, 'bars', 0x5e6467], ['S', 13.45, 16.35, 3.05, 0.95, 0.46, 'bars', 0x5e6467]],
  boards: [...[1.3, 7.2, 13.7].map((u) => ['S', u, u + 2.1, 0.7, 2.4, 0.08, 'barred']), ...[1.5, 5.6, 9, 14.3].map((u) => ['W', u, u + 2, 0.7, 2.4, 0.08, 'barred'])],
  pictures: { barred: [160, 130, barred] },
  street: [['orange', 'W', 14, 0.9, 1.35], ['orange', 'W', 9.4, 0.9, 1.45], ['orange', 'W', 3.6, 0.9, 1.45], ['orange', 'S', 2.9, 1.1, 1.3], ['orange', 'S', 9.6, 1.1, 1.4], ['orange', 'S', 16.4, 1.1, 1.45], ['bollard', 'S', 0.8, 1.4], ['bollard', 'W', 16.4, 1.2]],
};

const MOCHA = 0x7f6e62, SLATE = 0x3b3d3e;
const estate = (g, w, h) => {
  ground(g, w, h, '#cfc6b4'); (g.strokeStyle = '#8a7a62'), (g.lineWidth = 3); const x = w * 0.13, s = h * 0.36;
  g.beginPath(), g.moveTo(x - s, h * 0.36), g.lineTo(x, h * 0.12), g.lineTo(x + s, h * 0.36), g.closePath(), g.stroke(); for (let k = 0; k < 5; k++) g.strokeRect(x - s * 0.85 + k * s * 0.38, h * 0.42, s * 0.16, h * 0.36); g.strokeRect(x - s, h * 0.82, 2 * s, h * 0.06);
  (g.fillStyle = '#aea48f'), g.fillRect(w * 0.255, 0, 3, h), says(g, 'ΔΙΑΧΕΙΡΙΣΗ ΑΚΙΝΗΤΩΝ', w * 0.63, h * 0.5, w * 0.68, 'plain', h * 0.34, '#7a6542');
};
const lattice = (g, w, h) => { ground(g, w, h, '#2b2523'); (g.fillStyle = '#54291c'); for (let k = 0; k <= 4; k++) g.fillRect((w - 9) * (k / 4), 0, 9, h); for (const y of [0, 0.06, 0.28, 0.35, 0.95]) g.fillRect(0, h * y, w, 7); for (let k = 0; k < 14; k++) g.fillRect((w * k) / 14, h * 0.29, 5, h * 0.06), g.fillRect((w * k) / 14, 0, 5, h * 0.06); };
const strokes = (g, w, h) => { ground(g, w, h, '#17181a'), scrawl(g, w * 0.16, h * 0.28, w * 0.68, h * 0.44, '#e8e8e4', 77); };
const low = (g, w, h) => { plaster(g, w, h, 21), (g.fillStyle = 'rgba(70,58,48,.6)'), g.fillRect(0, 0, w, h), scrawl(g, w * 0.08, h * 0.15, w * 0.3, h * 0.5, '#2c2b2e', 5), scrawl(g, w * 0.5, h * 0.3, w * 0.4, h * 0.5, '#3a3436', 15), scrawl(g, w * 0.36, h * 0.5, w * 0.2, h * 0.4, '#3c8f86', 25); };
const pale = (g, w, h) => { ground(g, w, h, '#a9b3bd'), (g.fillStyle = '#d5dade'), g.fillRect(w * 0.04, h * 0.1, w * 0.92, h * 0.45); for (let k = 0; k < 3; k++) (g.fillStyle = '#5b6f8c'), g.beginPath(), g.ellipse(w * (0.25 + 0.25 * k), h * 0.72, w * 0.07, h * 0.1, 0, 0, 7), g.fill(); scrawl(g, w * 0.15, h * 0.2, w * 0.6, h * 0.22, '#5a6f99', 6); };
const spots = [[7.3, 8.8], [10.6, 12.1]];
const estateHouse = {
  name: 'kefallinias-drosopoulou estate', at: AT, seed: 29183, levels: 5, gf: 4.1, fh: 3.2, back: 1, first: 1, sun: true, paint: MOCHA, slab: [0.22, 0x9a8d80], worn: 0.35,
  flats: { rail: 'ornate', iron: 0xc2c0b8, cloth: false },
  ring: [[1.3, -27.6, 1], [-2.7, -7.8, 1], [-19.1, -10.9, 1], [-15.4, -31.2, 2]],
  frames: { E: { wall: 0 }, S: { wall: 1 } },
  storeys: { 0: [[0.6, 'blind'], [6.8, 'flats'], [13.6, 'blind'], [19.8, 'flats'], [20.2, 'blind']], 1: [[0.4, 'blind'], [4.8, 'flats'], [12, 'blind'], [16.2, 'flats'], [16.73, 'blind']] },
  plain: [['E', 0, null, -0.8, 4.1, 0, SLATE], ['S', 0, 11.4, -0.8, 4.1, 0, MOCHA], ['S', 11.4, null, -0.8, 4.1, 0, 0xcdc4b2]],
  panes: [['S', 12.2, 16, 0.55, 2.85, 0.05, BIG, OFFICE], ['E', 0.75, 2.7, 0.55, 2.9, 0.05, BIG, OFFICE], ['E', 6.7, 9.2, 0.1, 3, 0.05, BIG, CLOTHES], ['E', 9.6, 11.6, 0.4, 3, 0.05, BIG, CLOTHES], ['E', 15.2, 18.4, 0.1, 2.9, 0.05, BIG, SMALL, 2]],
  boxes: [
    ['E', 0, 0.6, -0.8, 4.08, 0, 0.1, 0xcdc4b2], ['E', 2.75, 2.95, -0.8, 3.4, 0, 0.1, 0x222324], ['E', 6.35, 6.65, -0.8, 3.4, 0, 0.12, 0x4a2622], ['E', 6.65, 11.9, 3.02, 3.8, 0, 0.12, 0x4a2622], ['E', 9.22, 9.55, -0.8, 3.02, 0, 0.12, 0x4a2622], ['E', 11.62, 11.92, -0.8, 3.02, 0, 0.12, 0x4a2622],
    ['E', 15, 18.6, 3, 3.6, 0, 0.12, 0x2d3a63], ['E', 18.8, 19.5, -0.8, 4.05, 0, 0.14, 0x9c8f7d], ['S', 11.4, 11.7, -0.8, 4.08, 0, 0.1, 0xb9af9c],
    ['E', 6.85, 13.55, 10.28, 10.5, 0, 1.1, 0x9a8d80], ['S', 4.85, 11.95, 10.28, 10.5, 0, 1.1, 0x9a8d80], ['E', 0, 20.2, 13.46, 13.68, 0, 1.2, 0x9a8d80], ['S', 0, 16.73, 13.47, 13.67, 0, 1.2, 0x9a8d80],
    ['E', 7.2, 8.1, 4.5, 5.1, 0, 0.35, 0xd4d3cc], ['E', 9.2, 10.1, 5.6, 6.2, 0, 0.35, 0xd4d3cc],
  ],
  rails: [['E', 6.85, 13.55, 10.5, 0.95, 1.06, 'ornate', 0xc2c0b8], ['S', 4.85, 11.95, 10.5, 0.95, 1.06, 'ornate', 0xc2c0b8]],
  cloths: [['E', 2.95, 6.3, 3.75, 1.1, 0.75, 0x27292b]],
  boards: [['S', 11.75, 16.7, 2.98, 3.88, 0.1, 'estate', 0.12], ['S', 8.2, 10.9, 0, 3.1, 0.06, 'lattice'], ['S', 0.1, 7.9, 0, 1.45, 0.05, 'low'], ['S', 1, 2.7, 1.6, 3.3, 0.07, 'shutter'], ['S', 5, 6.7, 1.6, 3.3, 0.07, 'shutter'],
    ['E', 3.05, 6.25, 0, 2.95, 0.06, 'roller'], ['E', 6.75, 7.75, 3.15, 3.65, 0.16, 'strokes', 0.2], ['E', 12, 14.8, 2.85, 3.75, 0.2, 'pale'], ['E', 12.1, 14.7, 0, 2.8, 0.06, 'roller'],
    ...[1, 2, 3].flatMap((k) => { const y = Y(4.1, 3.2, k) + (k > 2 ? 0.75 : 0.9); return [...spots.map(([a, z]) => ['E', a, z, y, y + 1.6, 0.05, 'shutter']), ['S', 5.6, 7.1, y, y + 1.6, 0.05, 'shutter'], ['S', 9.6, 11.1, y, y + 1.6, 0.05, 'shutter']]; }).filter(([f, a, , y]) => !(f === 'E' && a === 7.3 && y < 5.2))],
  pictures: { estate: [560, 102, estate], lattice: [200, 230, lattice], low: [420, 78, low], shutter: [120, 128, shutter], roller: [160, 150, roller('#2a2826', '#171615')], strokes: [110, 55, strokes], pale: [300, 96, pale] },
  street: [['orange', 'E', 3, 1.5, 0.95], ['orange', 'E', 10.8, 1.4, 1.45], ['orange', 'E', 17.4, 1.4, 1.45], ['orange', 'S', 15.9, 1.5, 1], ['bush', 'S', 15.2, 1.5, 0.6], ['orange', 'S', 11.2, 1.5, 1.4], ['orange', 'S', 5, 1.5, 1.4], ...[1, 5, 7, 9, 12.8, 14.8].map((u) => ['bollard', 'E', u, 1.9]), ['planter', 'E', 2.85, 0.45], ['planter', 'E', 6.5, 0.45], ['bollard', 'S', 14, 1.9]],
  glows: [['S', 14, 1.2, 2.8, 2.4, 1.8, 0.9]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '17_16': { 27479: graffiti, 26229: arcade, 29837: white, 29183: estateHouse } };
