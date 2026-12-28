// Σοφοκλέους with Πεσμαζόγλου and Αριστείδου. Mapillary 1530617994844071, 799624633136800, 815489674854055, 641295585675454, 796954836732956 (December 2025), 1235864280432831 (2023), 565344478136109 and 2121129811394607 (April 2022).
// The map has the old stock exchange as a house of two storeys; the photographs show five and a roof far out over the street.
import { BIG, CAFE, OFFICE, SMALL, ground, says } from './draw.js';

const AT = [-412, -565];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const long = (ring, k) => { const a = ring[k], b = ring[(k + 1) % ring.length]; return Math.hypot(b[0] - a[0], b[1] - a[1]); };
const walls = (ring, list) => Object.fromEntries(list.map((k) => [k, [[long(ring, k), 'blind']]]));
/** A point of the map as u and o of a wall, for what stands askew to it. */
const seen = (ring, k) => { const a = ring[(k + 1) % ring.length], b = ring[k], l = long(ring, k), d = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; return ([x, z]) => [(x - a[0]) * d[0] + (z - a[1]) * d[1], -(x - a[0]) * d[1] + (z - a[1]) * d[0]]; };
const slats = (col, dark) => (g, w, h) => { ground(g, w, h, col); (g.fillStyle = dark); for (let y = 3; y < h; y += 7) g.fillRect(0, y, w, 2.5); };
const grille = (g, x, y, w, h, col, nx, ny, back = '#20242a') => { (g.fillStyle = back), g.fillRect(x, y, w, h), (g.fillStyle = col); for (let k = 0; k <= nx; k++) g.fillRect(x + (w * k) / nx - 1.5, y, 3, h); for (let k = 0; k <= ny; k++) g.fillRect(x, y + (h * k) / ny - 1.5, w, 3); };

/** A window with white leaves; blind: how far its brown shutter is down. */
const sash = (leaves, rows, blind = 0) => (g, w, h) => {
  ground(g, w, h, '#d9d7cf'); const a = (w - 6) / leaves;
  for (let k = 0; k < leaves; k++) for (let j = 0; j < rows; j++) (g.fillStyle = j ? '#2c343b' : '#46535e'), g.fillRect(3 + k * a + 3, 4 + (j * (h - 8)) / rows, a - 6, (h - 8) / rows - 3);
  if (blind) { (g.fillStyle = '#6b5a4a'), g.fillRect(3, 3, w - 6, h * blind), (g.fillStyle = '#4d4034'); for (let y = 6; y < h * blind; y += 6) g.fillRect(3, y, w - 6, 2); }
};
/** Most windows are painted; every fifth is a real one, so that at night some have light. */
const lit = (list) => list.filter((_, k) => k % 5 === 2).map(([f, a, b, y, z, , s]) => [f, a, b, y, z, 0.04, BIG, OFFICE, 2, s]);
const drawn = (list) => list.map((w, k) => [w, k]).filter(([, k]) => k % 5 !== 2).map(([[f, a, b, y, z, name], k]) => [f, a, b, y, z, 0.05, name === 'win' && k % 3 === 0 ? 'winb' : name]);

// --- the health fund of the bank's staff
const SAND = '#a99879', JOINT = '#7d6a4c', MARBLE = '#a3a8ac';
const stones = (g, w, h, seed) => {
  const r = dice(seed), row = h / 14; ground(g, w, h, SAND);
  for (let k = 0; k < 14; k++) for (let x = k % 2 ? -w * 0.17 : 0; x < w; x += w / 3) (g.fillStyle = ['#ae9d7f', '#a28f70', '#a99879', '#9c8a6b'][Math.floor(r() * 4)]), g.fillRect(x, k * row, w / 3, row), (g.fillStyle = JOINT), g.fillRect(x, k * row, w / 3, 2.5), g.fillRect(x, k * row, 2.5, row);
};
const wedge = (g, x, y, w, h) => { (g.strokeStyle = JOINT), (g.lineWidth = 2.5); for (let k = 0; k <= 5; k++) g.beginPath(), g.moveTo(x + (w * k) / 5, y), g.lineTo(x + w / 2 + (w * (k / 5 - 0.5)) * 1.35, y - h), g.stroke(); };
const bay = (door) => (g, w, h) => {
  const m = h / 6.2, Y = (y) => h - y * m; stones(g, w, h, door ? 5 : 3);
  (g.fillStyle = MARBLE), g.fillRect(0, Y(0.95), w, h);
  if (door) {
    (g.fillStyle = '#cdbd93'), g.fillRect(w * 0.16, Y(3.25), w * 0.68, 3.25 * m), (g.fillStyle = '#8c7a57'), g.fillRect(w * 0.12, Y(3.4), w * 0.76, m * 0.12);
    grille(g, w * 0.26, Y(2.95), w * 0.48, 2.85 * m, '#e6e6e0', 10, 6), (g.fillStyle = '#e6e6e0'), g.fillRect(w * 0.29, Y(2.4), w * 0.19, m * 0.55), g.fillRect(w * 0.52, Y(2.4), w * 0.19, m * 0.55);
  } else {
    wedge(g, w * 0.14, Y(3.75), w * 0.72, m * 0.55); grille(g, w * 0.14, Y(3.75), w * 0.72, 2.65 * m, '#e4e4de', 13, 12);
    (g.strokeStyle = '#f0f0ea'), (g.lineWidth = 5), g.beginPath(), g.ellipse(w / 2, Y(2.45), w * 0.1, m * 0.4, 0, 0, 7), g.stroke(), g.beginPath(), g.moveTo(w * 0.44, Y(2.2)), g.lineTo(w / 2, Y(2.75)), g.lineTo(w * 0.56, Y(2.2)), g.stroke();
    (g.fillStyle = '#b9bdbf'), g.fillRect(w * 0.08, Y(1.1), w * 0.84, m * 0.16), grille(g, w * 0.24, Y(0.75), w * 0.52, 0.5 * m, '#dcdcd6', 11, 2);
  }
};
const portal = (g, w, h) => {
  const m = h / 6.2, Y = (y) => h - y * m; stones(g, w, h, 9);
  (g.fillStyle = '#8f979d'), g.fillRect(w * 0.06, Y(4.35), w * 0.88, 4.35 * m), (g.fillStyle = '#a9b1b8'), g.fillRect(w * 0.09, Y(3.5), w * 0.15, 3.5 * m), g.fillRect(w * 0.76, Y(3.5), w * 0.15, 3.5 * m);
  (g.fillStyle = '#6f777d'), g.fillRect(w * 0.06, Y(3.55), w * 0.88, 4), g.fillRect(w * 0.06, Y(0.6), w * 0.18, 3), g.fillRect(w * 0.76, Y(0.6), w * 0.18, 3);
  says(g, 'ΤΑΜΕΙΟΝ ΥΓΕΙΑΣ ΠΡΟΣΩΠΙΚΟΥ', w / 2, Y(4.08), w * 0.8, 'plain', m * 0.2, '#30363a'), says(g, 'ΕΘΝΙΚΗΣ ΤΡΑΠΕΖΗΣ', w / 2, Y(3.8), w * 0.6, 'plain', m * 0.2, '#30363a');
  (g.fillStyle = '#cfc4a2'), g.fillRect(w * 0.26, Y(3.3), w * 0.48, 3.3 * m), grille(g, w * 0.32, Y(3.05), w * 0.36, 2.1 * m, '#e6e6e0', 8, 10), (g.fillStyle = '#dcdcd4'), g.fillRect(w * 0.32, Y(1), w * 0.36, 0.9 * m), (g.fillStyle = '#77736a'), g.fillRect(w * 0.497, Y(3.05), 3, 2.95 * m);
};
const gable = (g, w, h) => { ground(g, w, h, '#ab9c80'); for (const [k, c] of [[0, '#d0bf98'], [0.16, '#8d7b5a'], [0.24, '#b9a681']]) (g.fillStyle = c), g.beginPath(), g.moveTo(w * k, h * 0.92), g.lineTo(w / 2, h * (0.05 + k)), g.lineTo(w * (1 - k), h * 0.92), g.fill(); (g.fillStyle = '#d0bf98'), g.fillRect(0, h * 0.9, w, h * 0.1); };

const fundRing = [[-12.8, -25, 2], [-0.1, -22.5, 2], [0.7, -26.7, 2], [4.9, -25.9, 0], [1.7, -7.3, 1], [-15.8, -11.1, 0]];
const BAYS = [2.35, 5.5, 8.7, 11.9, 15.05], TRIM = 0xc3b189;
const FUNDW = (c) => [['S', c - 0.75, c + 0.75, 6.9, 9.6, 'win', 1], ['S', c - 0.85, c + 0.85, 12, 14, 'win', 3], ['S', c - 0.7, c + 0.7, 17.2, 18.9, 'win', 5]];
const fund = {
  name: 'sofokleous-pesmazoglou fund', at: AT, seed: 8899, levels: 6, gf: 6.2, fh: 2.7, back: 0, first: 9, paint: 0xab9c80, slab: [0.1, TRIM], worn: 0.25,
  ring: fundRing, frames: { S: { wall: 4 } }, storeys: walls(fundRing, [4]),
  plain: [['S', 0, null, -0.8, 6.2, 0, 0xa99879]],
  panes: BAYS.flatMap((c) => [...(c === 8.7 ? [['S', c - 0.8, c + 0.8, 4.75, 5.75, 0.1, BIG, OFFICE, 2]] : [['S', c - 0.95, c + 0.95, 4.35, 5.75, 0.1, BIG, OFFICE, 3]]), ...lit(FUNDW(c))]),
  boxes: [
    ['S', 0, 17.9, 6.05, 6.3, 0, 0.18, TRIM], ['S', 0.5, 13.45, 6.3, 6.55, 0, 1.4, TRIM], ['S', 0.5, 13.45, 6.55, 7.5, 1.22, 1.4, 0xb7a47e], ['S', 0.5, 0.68, 6.55, 7.5, 0, 1.22, 0xb7a47e], ['S', 13.27, 13.45, 6.55, 7.5, 0, 1.22, 0xb7a47e],
    ['S', 6.75, 10.65, 4.35, 4.62, 0, 0.6, 0x9aa1a6], ['S', 0, 17.9, 11.55, 11.75, 0, 0.12, TRIM],
    ...[0.8, 3.92, 7.1, 10.3, 13.47, 16.6].flatMap((u) => [['S', u - 0.35, u + 0.35, 11.75, 14.9, 0, 0.14, 0xbdaa84], ['S', u - 0.45, u + 0.45, 14.4, 14.9, 0.14, 0.24, 0xcab892]]),
    ['S', 0, 17.9, 15.9, 16.2, 0, 0.45, TRIM], ['S', 0, 17.9, 16.2, 16.55, 0, 0.8, 0xc9b78f], ['S', 0, 17.9, 19.45, 19.7, 0, 0.35, TRIM], ['S', 17.55, 17.68, 0, 19.4, 0, 0.14, 0xcfc9b8],
  ],
  boards: [...[2.35, 5.5, 11.9].map((c) => ['S', c - 1.55, c + 1.55, 0, 6.05, 0.05, 'bay']), ['S', 7.1, 10.3, 0, 6.05, 0.05, 'portal'], ['S', 13.5, 16.6, 0, 6.05, 0.05, 'gate'], ...BAYS.flatMap((c) => drawn(FUNDW(c))), ...BAYS.map((c) => ['S', c - 1.05, c + 1.05, 9.75, 10.75, 0.12, 'gable'])],
  pictures: { win: [76, 100, sash(2, 3)], winb: [76, 100, sash(3, 2)], bay: [270, 528, bay(false)], gate: [270, 528, bay(true)], portal: [300, 567, portal], gable: [120, 57, gable] },
  street: [...[0.8, 3, 5.2, 7.4, 9.6, 11.8, 14, 16.2].map((u) => ['bollard', 'S', u, 2.3]), ['scooter', 'S', 3.8, 1.7, 80], ['scooter', 'S', 11, 1.7, 100]],
};

// --- the old stock exchange
const PALE = 0xcfc3a3, BLUE = 0xbdb9b0, FOOT = 0xa09a8d;
const stockRing = [[4.1, -22, 2], [16.2, -30.1, 0], [24.9, -17.1, 1], [9.8, -7, 1], [8.5, -6.4, 1], [7.4, -6.2, 1], [1.7, -7.3, 0]];
const ROUND = [['L', 5.8], ['M', long(stockRing, 4)], ['R', long(stockRing, 3)], ['E', long(stockRing, 2)]];
/** A band that runs round the corner; longer at both ends, so that it closes where the walls turn. */
const band = (y0, y1, o, col) => ROUND.map(([f, l]) => [f, f === 'L' ? 0 : -o * 0.18, f === 'E' ? l : l + o * 0.18, y0, y1, 0, o, col]);
const STOCKW = [[6.3, 8.1, 1], [9.1, 11.6, 2], [12.8, 14.5, 3], [16.5, 17.9, 4]].flatMap(([a, b, k]) => [
  ...[4.9, 14.4].map((c) => ['E', c - 0.65, c + 0.65, a, b, 'sash', k]), ...[8.15, 9, 9.85, 10.7].map((c) => ['E', c - 0.3, c + 0.3, a, b, 'slim', k]),
  ['L', 0.95, 2.25, a, b, 'sash', k], ['M', 0.2, 0.93, a, b, 'slim', k], ['R', 0.3, 1.08, a, b, 'slim', k]]);
const stock = {
  name: 'sofokleous-pesmazoglou exchange', at: AT, seed: 8902, levels: 5, gf: 5.6, fh: 3.25, back: 0, first: 9, paint: PALE, slab: [0.1, 0xd9ceb0], worn: 0.2,
  ring: stockRing, frames: { E: { wall: 2 }, R: { wall: 3 }, M: { wall: 4 }, L: { wall: 5 } }, storeys: walls(stockRing, [2, 3, 4, 5]),
  plain: ROUND.flatMap(([f]) => [[f, 0, null, -0.8, 2.1, 0, FOOT, 0.4], [f, 0, null, 2.1, 5.6, 0, BLUE, 0.3]]),
  panes: lit(STOCKW),
  boxes: [
    ...band(5.4, 5.65, 0.4, 0xc4c0b7), ...band(11.95, 12.15, 0.2, 0xd9ceb0), ...band(15.3, 15.6, 0.3, 0xd9ceb0), ...band(15.6, 16, 0.6, 0xd4c8a8), ...band(18.35, 18.65, 1.5, 0xd8cdb2), ...band(-0.8, 0.45, 0.1, 0x9a9994),
    ...[[6.55, 7.55], [11.45, 12.45], [16.7, 17.6]].flatMap(([a, b]) => [['E', a, b, 5.65, 15.3, 0, 0.3, 0xd2c6a6], ['E', a - 0.1, b + 0.1, 14.3, 15.28, 0.3, 0.42, 0xddd2b6], ['E', a - 0.1, b + 0.1, 0.45, 5.4, 0, 0.35, 0xb8b4ab]]),
    ['E', 6.3, 12.7, 6.1, 6.35, 0, 0.55, 0xc2beb5], ['E', 7.55, 11.45, 5.65, 6.1, 0, 0.3, 0xbfbbb2],
    ...[8.52, 9.37, 10.22].map((u) => ['E', u, u + 0.12, 6.35, 14.6, 0.05, 0.25, PALE]),
    ['L', 4.4, 5.7, 5.65, 15.3, 0, 0.25, 0xd2c6a6], ['L', 3.4, 5.75, 0.45, 5.4, 0, 0.15, 0xbfbbb2],
    ['E', 4.1, 5.7, 8.8, 8.98, 0, 0.65, 0xd9ceb0], ['E', 13.6, 15.2, 8.8, 8.98, 0, 0.65, 0xd9ceb0],
    ['E', 2.8, 2.92, 0, 15.3, 0, 0.14, 0xa9adb0], ['L', 0.12, 0.25, 0, 15.3, 0, 0.14, 0xc9c9c2],
    ['L', 0.35, 2.75, 3.3, 3.55, 0, 0.16, 0xb8b5ae], ['E', 13, 15.7, 3.3, 3.55, 0, 0.16, 0xb8b5ae], ['E', 3.7, 5.9, 3.3, 3.55, 0, 0.16, 0xb8b5ae], ['E', 7.7, 11.3, 3.35, 3.6, 0, 0.16, 0xb8b5ae],
    ['M', 0, long(stockRing, 4), 3.5, 3.7, 0, 0.35, 0xb1b8be], ['R', 0, long(stockRing, 3), 3.5, 3.7, 0, 0.35, 0xb1b8be],
  ],
  rails: [['E', 4.15, 5.65, 8.98, 0.95, 0.6, 'ornate', 0x25282c], ['E', 13.65, 15.15, 8.98, 0.95, 0.6, 'ornate', 0x25282c], ['E', 7.8, 11.2, 9.1, 0.95, 0.27, 'ornate', 0x25282c]],
  boards: [
    ...drawn(STOCKW),
    ['L', 0.5, 2.6, 0.45, 3.3, 0.06, 'roller'], ['E', 13.25, 15.45, 0.45, 3.3, 0.06, 'roller'], ['E', 7.95, 11.05, 0.45, 3.35, 0.06, 'roller'], ['E', 4, 5.6, 0.45, 3.3, 0.06, 'roller'],
    ['L', 0.5, 2.6, 3.75, 5.2, 0.06, 'lights'], ['E', 13.25, 15.45, 3.75, 5.2, 0.06, 'lights'], ['E', 4, 5.6, 3.75, 5.2, 0.06, 'lights'], ['E', 7.7, 11.3, 4, 4.7, 0.06, 'teeth'],
    ['M', 0.1, 1.03, 0.6, 3.4, 0.06, 'grid'], ['R', 0.1, 1.28, 0.6, 3.4, 0.06, 'grid'], ['L', 4.1, 4.75, 3.5, 4.05, 0.18, 'street'],
  ],
  pictures: {
    sash: [76, 110, sash(3, 5)], slim: [38, 110, sash(1, 5)],
    roller: [180, 244, slats('#2b2926', '#191715')], grid: [110, 260, (g, w, h) => grille(g, 0, 0, w, h, '#7d7a72', 6, 13, '#25262a')],
    lights: [160, 110, (g, w, h) => { ground(g, w, h, '#23272d'); for (let k = 0; k < 4; k++) (g.fillStyle = '#5f605e'), g.fillRect((w - 14) * (k / 3), 0, 14, h); }],
    teeth: [260, 50, (g, w, h) => { ground(g, w, h, '#626361'); (g.fillStyle = '#2b2f35'); for (let k = 0; k < 9; k++) g.fillRect(w * (0.02 + 0.11 * k), h * 0.1, w * 0.07, h * 0.8); }],
    street: [90, 76, (g, w, h) => { ground(g, w, h, '#2a5da8'), says(g, 'ΟΔΟΣ', w / 2, h * 0.25, w * 0.8, 'plain', 13, '#eef2f6'), says(g, 'ΣΟΦΟΚΛΕΟΥΣ', w / 2, h * 0.52, w * 0.9, 'plain', 14, '#eef2f6'), says(g, 'SOFOKLEOUS', w / 2, h * 0.78, w * 0.8, 'plain', 11, '#eef2f6'); }],
  },
  street: [['clear', 'E', 2, 3, 2, 'tree'], ['clear', 'E', 10.5, 3.1, 2, 'tree'], ['bollard', 'R', 0.7, 3.4]],
};

// --- the block with the round corner, on columns
const HONEY = 0xdccda6, EDGE = 0xe6dab8, COL = 0xcbbb95;
const blockRing = [[-36.3, -4.2, 1], [-13.1, 0.4, 1], [-9.8, 2.2, 1], [-7.5, 5.7, 1], [-7, 9.4, 1], [-10.4, 26.3, 0], [-25.2, 23.3, 2], [-24.4, 19.4, 2], [-19.6, 20.4, 2], [-18.8, 16.6, 2], [-37.4, 12.9, 2], [-38.1, 16.4, 2], [-33.4, 17.4, 2], [-34.2, 21.5, 0], [-41.1, 20.1, 0]];
const at0 = seen(blockRing, 0), IN = [[-36.92, -1.06], [-14.7, 3.34], [-11.32, 5.71], [-10.24, 10.63], [-13.54, 25.67]].map(at0), OUT = blockRing.slice(0, 6).map(at0);
const GF = 4.6, FH = 3.15, CORNER = [['X', long(blockRing, 1)], ['Y', long(blockRing, 2)], ['Z', long(blockRing, 3)]], L0 = long(blockRing, 0), L4 = long(blockRing, 4);
const around = (y0, y1, o, col) => [['N', -0.1 * o, L0, y0, y1, 0, o, col], ...CORNER.map(([f, l]) => [f, -0.24 * o, l + 0.24 * o, y0, y1, 0, o, col]), ['W', 0, L4 + 0.24 * o, y0, y1, 0, o, col]];
const FLOORS = [0, 1, 2, 3, 4].map((k) => [k + 1, GF + FH * k]);
const NW = [[1.3, 0.4], [4, 0.75], [6.4, 0.5], [9, 0.8], [12, 0.8], [15, 0.8], [18.2, 0.8], [21.4, 0.8]], WW = [[15.8, 0.4], [13.3, 0.75], [10.2, 0.75], [7.6, 0.5], [4.9, 0.75], [2, 0.75]];
const wins = (f, list) => FLOORS.flatMap(([k, y]) => list.map(([c, a]) => [f, c - a, c + a, y + 0.9, y + 2.55, 'win', k]));
const small = (f, c) => FLOORS.slice(0, 3).flatMap(([, y]) => [[f, c - 1.1, c + 1.1, y - 0.05, y + 0.15, 0, 0.95, EDGE], [f, c - 1.1, c + 1.1, y + 0.8, y + 0.95, 0.8, 0.95, EDGE], ...[-1, -0.55, -0.1, 0.35, 0.85].map((d) => [f, c + d, c + d + 0.16, y + 0.15, y + 0.8, 0.8, 0.95, EDGE])]);
const posters = (g, w, h) => { ground(g, w, h, '#4a3a30'); const r = dice(41); for (let k = 0; k < 80; k++) { const x = w * (0.02 + 0.86 * r()), y = h * (0.12 + 0.66 * r()), a = 18 + 24 * r(), b = 24 + 26 * r(); (g.fillStyle = ['#d8d2c2', '#2b2b2e', '#b5382c', '#d6a637', '#55707d', '#e6e2d8'][Math.floor(r() * 6)]), g.fillRect(x, y, a, b), (g.fillStyle = 'rgba(40,40,40,.55)'), g.fillRect(x + 3, y + b * 0.6, a - 6, 3), g.fillRect(x + 3, y + b * 0.75, a - 10, 2); } };
const BLOCKW = [...wins('N', NW), ...wins('W', WW), ...CORNER.flatMap(([f, l]) => wins(f, [[l / 2, 0.95]]).slice(0, 4))];
const block = {
  name: 'sofokleous-pesmazoglou round', at: AT, seed: 2626, levels: 6, gf: GF, fh: FH, back: 0, first: 9, sun: true, paint: HONEY, slab: [0.1, EDGE],
  ring: blockRing, storeys: walls(blockRing, [0, 1, 2, 3, 4]),
  frames: { N: { wall: 0 }, X: { wall: 1 }, Y: { wall: 2 }, Z: { wall: 3 }, W: { wall: 4 },
    A: { wall: 0, from: IN[1], to: IN[0] }, B: { wall: 0, from: IN[2], to: IN[1] }, C: { wall: 0, from: IN[3], to: IN[2] }, D: { wall: 0, from: IN[4], to: IN[3] }, endN: { wall: 0, from: IN[0], to: OUT[0] }, endW: { wall: 0, from: OUT[5], to: IN[4] } },
  plain: [['A', 0, null, -0.8, GF, 0, 0x5a483c], ['B', 0, null, -0.8, GF, 0, 0x5a483c], ['C', 0, null, -0.8, GF, 0, 0x5a483c], ['D', 0, null, -0.8, GF, 0, 0x6b5b4a], ['endN', 0, null, -0.8, GF, 0, COL], ['endW', 0, null, -0.8, GF, 0, COL]],
  panes: [...lit(BLOCKW),
    ['A', 11.2, 17.6, 0.1, 2.7, 0.05, BIG, CAFE, 3], ['A', 18.4, 21.8, 0.1, 2.9, 0.05, BIG, SMALL, 2], ['D', 1, 5.6, 0.1, 2.9, 0.05, BIG, SMALL, 2], ['D', 9.4, 13.8, 0.1, 2.9, 0.05, BIG, SMALL, 2]],
  floors: [[1, 0, 0, 1], [2, 1, 1, 2], [3, 2, 2, 2], [4, 3, 2, 3], [5, 4, 3, 4]].map(([a, b, c, d]) => ['N', c === d ? [OUT[a], OUT[b], [(OUT[b][0] + IN[c][0]) / 2, (OUT[b][1] + IN[c][1]) / 2], IN[c]] : [OUT[a], OUT[b], IN[c], IN[d]], GF - 0.02, false, 0xb9a67c]),
  rounds: [['N', 3.1, -0.4, 0.3, -0.6, 4.2, COL], ['N', 0.1, -0.4, 0.3, -0.6, 4.2, COL], ['X', 0.05, -0.4, 0.3, -0.6, 4.2, COL], ['Y', 0.05, -0.4, 0.3, -0.6, 4.2, COL], ['Z', 0.05, -0.4, 0.3, -0.6, 4.2, COL]],
  boxes: [
    ...[6.1, 9.1, 12.1, 15.1, 18.1, 21.1, 23].flatMap((u) => [['N', u, u + 0.6, -0.8, 4.2, -0.65, -0.05, COL], ['N', u - 0.07, u + 0.67, 3.9, 4.1, -0.7, 0, 0x5f6653]]), ...[0.1, 3.4, 6.7, 10, 13.3].map((u) => ['W', u, u + 0.6, -0.8, 4.2, -0.65, -0.05, COL]),
    ['N', 0, L0, 4.2, GF, -0.65, 0, HONEY], ...CORNER.map(([f, l]) => [f, 0, l, 4.2, GF, -0.65, 0, HONEY]), ['W', 0, L4, 4.2, GF, -0.65, 0, HONEY],
    ...around(4.5, 4.8, 0.25, EDGE), ...around(17.05, 17.4, 0.6, EDGE), ...around(20.1, 20.35, 0.45, EDGE), ...small('N', 4), ...small('W', 13.3), ...small('W', 4.9),
    ...CORNER.flatMap(([f, l]) => [[f, -0.24, l + 0.24, 13.95, 14.2, 0, 1.05, EDGE], [f, -0.24, l + 0.24, 14.85, 15.02, 0.88, 1.05, EDGE], ...[0, 0.6, 1.2, 1.8, 2.4, 3, 3.6].map((u) => [f, u - 0.05, u + 0.25, 14.2, 14.85, 0.9, 1.03, EDGE]), [f, 0, 0.3, 17.4, 20.1, 0, 0.2, 0xf0ece0], [f, l - 0.3, l, 17.4, 20.1, 0, 0.2, 0xf0ece0]]),
    ['A', 11, 17.8, 2.8, 3.7, 0, 0.12, 0x9a9b95],
  ],
  boards: [...drawn(BLOCKW), ['A', 13.4, 15.9, 2.85, 3.65, 0.16, 'grig', 0.9], ['A', 0.6, 4.4, 0.2, 3, 0.05, 'posters'], ['C', 0.6, 4.4, 0.2, 3, 0.05, 'posters'], ['B', 0.3, 3.8, 0.2, 3, 0.05, 'posters'], ['A', 5.4, 8.6, 0.2, 3, 0.05, 'posters'], ['A', 9, 10.9, 0, 3, 0.05, 'dark'],
    ...CORNER.map(([f, l]) => [f, 0.32, l - 0.32, 17.42, 20.08, 0.05, 'loggia'])],
  pictures: { win: [84, 84, sash(3, 2)], winb: [84, 84, sash(3, 2, 0.55)], dark: [60, 90, slats('#2a2624', '#1c1918')], posters: [330, 243, posters], loggia: [60, 52, (g, w, h) => { ground(g, w, h, '#7c3b2a'); (g.fillStyle = '#4a221a'), g.fillRect(0, 0, w, h * 0.25), (g.fillStyle = '#d9c9a0'), g.fillRect(0, h * 0.72, w, h * 0.28); }],
    grig: [250, 80, (g, w, h) => { ground(g, w, h, '#8f908a'), (g.shadowColor = '#35ff5a'), (g.shadowBlur = 10), says(g, 'Γρηγόρης', w / 2, h * 0.52, w * 0.9, 'brush', 54, '#39f05c'), (g.shadowBlur = 0); }] },
  glows: [['A', 14.5, 1.4, 3.2, 2.8, 2.1, 1.2]],
  street: [['clear', 'W', 11.7, 1.5, 2, 'tree'], ['orange', 'W', 11.8, 1.6, 1.6], ['orange', 'W', 6, 1.6, 1.6], ...[10.6, 13.6, 17, 21.8].map((u) => ['orange', 'N', u, 1.3, 0.7])],
};

// --- the offices with the ribbons of glass
const SILVER = 0xaeb5c4, SLAB = 0xc4beb0, officeRing = [[52.1, 14.9, 2], [17.6, 38, 0], [12.3, 29.7, 0], [-1.1, 27.2, 1], [1.7, 13.1, 1], [35.7, -9.6, 2]];
const P = long(officeRing, 4), Q = long(officeRing, 3), DEEP = 3.6;
const seat = seen(officeRing, 4), turn = seat([1.7 + 3.2, 13.1 + 2.7]), far = seat([-1.1 + DEEP * 0.98, 27.2 + DEEP * 0.19]), nook = [0, -DEEP], foot = seat([-1.1, 27.2]);
const TIERS = [1, 2, 3, 4, 5, 6].map((k) => [k, 5.2 + 2.9 * (k - 1)]);
const SEG = (P - 6.25) / 5, glass = (k, y) => (k === 1 ? y + 0.1 : y + 1);
const offices = {
  name: 'sofokleous-pesmazoglou offices', at: AT, seed: 16092, levels: 7, gf: 5.2, fh: 2.9, back: 0, first: 9, paint: SILVER, slab: [0.1, 0x9a9ea8],
  ring: officeRing, storeys: walls(officeRing, [3, 4]),
  frames: { P: { wall: 4 }, Q: { wall: 3 }, A: { wall: 4, from: nook, to: turn }, B: { wall: 4, from: turn, to: far }, endP: { wall: 4, from: [0, 0], to: nook }, endQ: { wall: 4, from: far, to: foot } },
  plain: [['A', 0, null, -0.8, 5.2, 0, 0x3a322d], ['B', 0, null, -0.8, 5.2, 0, 0x3a322d], ['endP', 0, null, -0.8, 5.2, 0, 0x8d877b], ['endQ', 0, null, -0.8, 5.2, 0, 0x8d877b]],
  panes: [...TIERS.flatMap(([k, y]) => [...[0, 4].filter((n) => (k + n) % 3 === 0).map((n) => ['P', 6.2 + SEG * n, 6.2 + SEG * (n + 1), glass(k, y), y + 2.72, 0.04, BIG, OFFICE, 6, k]), ['P', 0.5, 5.6, y + 0.7, y + 2.4, 0.04, BIG, OFFICE, 3, k]]), ['A', 12.3, 24.8, 0.1, 2.75, 0.05, BIG, OFFICE, 5]],
  boxes: [
    ['P', 0, 16, 4.25, 5.2, 0, 1.2, SLAB], ['P', 16, P + 0.75, 4.25, 5.2, 0, 1.2, SLAB], ['Q', -0.75, Q, 4.25, 5.2, 0, 1.2, SLAB], ...[2.7, 10.4, 18, 25.7, 33.4, 39.8].map((u) => ['P', u, u + 0.95, -0.8, 5.1, -0.9, 0, 0xb9b2a3]), ...[6.2, 13.3].map((u) => ['Q', u, u + 0.95, -0.8, 5.1, -0.9, 0, 0xb9b2a3]),
    ...TIERS.slice(1).flatMap(([, y]) => [['P', 6, P + 0.1, y - 0.12, y + 1, 0, 0.16, SILVER], ['Q', -0.1, Q, y - 0.12, y + 1, 0, 0.16, SILVER]]), ['P', 6, P + 0.1, 22.4, 22.95, 0, 0.16, SILVER], ['Q', -0.1, Q, 22.4, 22.95, 0, 0.16, SILVER],
    ...[0, 1.95, 3.85, 5.7].map((u) => ['P', u, u + 0.35, 5.2, 22.6, 0, 0.3, 0xbab2a2]), ...TIERS.map(([, y]) => ['P', 0, 6, y - 0.1, y + 0.55, 0, 0.22, 0xb0a898]),
    ['A', 12.2, 24.9, 2.75, 2.85, 0, 0.14, 0xd8262b], ['A', 12.2, 24.9, 2.85, 3.3, 0, 0.1, 0x1c1c1f],
  ],
  floors: [['P', [[0, 0], [P, 0], turn, nook], 4.24, false, 0x9d978b], ['P', [[P, 0], foot, far, turn], 4.24, false, 0x9d978b]],
  rails: [['P', 0.1, P + 0.7, 5.2, 0.9, 1.12, 'bars', 0xc9ccd0], ['Q', -0.7, Q, 5.2, 0.9, 1.12, 'bars', 0xc9ccd0]],
  boards: [...TIERS.flatMap(([k, y]) => [...[0, 1, 2, 3, 4].filter((n) => n % 4 || (k + n) % 3).map((n) => ['P', 6.2 + SEG * n, 6.2 + SEG * (n + 1), glass(k, y), y + 2.72, 0.05, 'ribbon']), ...[0, 1].map((n) => ['Q', 0.05 + 7.1 * n, 7.15 + 7.1 * n, glass(k, y), y + 2.72, 0.05, 'ribbon'])]),
    ['A', 13.8, 16.3, 2.87, 3.28, 0.13, 'euro', 0.9], ['A', 20.6, 23.1, 2.87, 3.28, 0.13, 'euro', 0.9], ['A', 1, 11.8, 0, 4, 0.05, 'shut'], ['A', 25.4, 31, 0, 4, 0.05, 'shut'], ['A', 31.2, 36.6, 0, 4, 0.05, 'shut'], ['B', 0.6, 9, 0, 4, 0.05, 'shut']],
  pictures: {
    ribbon: [340, 84, (g, w, h) => { const r = dice(77); ground(g, w, h, '#23272d'); for (let k = 0; k < 7; k++) { const x = (w * k) / 7, f = g.createLinearGradient(x, 0, x + 20, h); f.addColorStop(0, ['#7fa3cc', '#6a8fbd', '#8fb0d2'][Math.floor(r() * 3)]), f.addColorStop(1, ['#3c5270', '#4a6280', '#33445c'][Math.floor(r() * 3)]), (g.fillStyle = f), g.fillRect(x + 2, 3, w / 7 - 4, h - 6); } }],
    shut: [260, 190, (g, w, h) => { slats('#1b1613', '#110d0b')(g, w, h); (g.fillStyle = '#0b0908'); for (let k = 0; k <= 3; k++) g.fillRect((w * k) / 3 - 3, 0, 6, h); }], euro: [260, 43, (g, w, h) => { ground(g, w, h, '#1c1c1f'), (g.fillStyle = '#e3262c'), g.beginPath(), g.arc(24, h / 2, 14, 0, 7), g.fill(), says(g, 'EUROBANK', w * 0.58, h * 0.54, w * 0.72, 'plain', 32, '#f4f4f4'); }] },
  glows: [['A', 18.5, 1.4, 4, 3, 2.1, 1.1]],
  street: [['mulberry', 'P', 14.4, 2.3, 0.75], ['mulberry', 'P', 7, 2.3, 0.5]],
};

export const PORTRAITS = { '16_24': { 8899: fund, 8902: stock, 2626: block, 16092: offices } };
