// Κυψέλης with Λευκάδος and Ιθάκης. Measured on Mapillary 761716551829786, 185770703985269, 1283044852505799, 133750959359290, 778161080199668, 761966604955073, 442676924585172, 128603226551206 (July 2022),
// 157754616681411 (March 2022) and 381702436662720, 4952747254833222, 270065848619650, 1057334248178420, 718778372620091, 496124765292624 (February 2022) for what trees and cars hid in summer.
// The straightened photos lie up to 3 m beside the map, so shops are placed by their order and share of the front, not by the raw metres.
import { BIG, CAFE, DOOR, MARKET, OFFICE, SHOP, SMALL, WINDOW, ground, plate, says } from './draw.js';

const AT = [177, -2426];
const dice = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const slats = (g, x, y, w, h, col, dark, step = 7) => { (g.fillStyle = col), g.fillRect(x, y, w, h), (g.fillStyle = dark); for (let k = y + 3; k < y + h; k += step) g.fillRect(x, k, w, 2); };
/** Tags nobody can read. */
const scrawl = (g, seed, x, y, w, h, n, cols) => {
  const r = dice(seed);
  for (let k = 0; k < n; k++) {
    let a = x + w * r() * 0.85, b = y + h * (0.15 + 0.7 * r()); (g.strokeStyle = cols[k % cols.length]), (g.lineWidth = 1.5 + 2 * r()), g.beginPath(), g.moveTo(a, b);
    for (let j = 0; j < 7; j++) (a += 3 + 7 * r()), g.quadraticCurveTo(a - 5 * r(), b + 26 * (r() - 0.5), a, b + 18 * (r() - 0.5)); g.stroke();
  }
};
const bills = (g, seed, x, y, w, h, n) => { const r = dice(seed); for (let k = 0; k < n; k++) { const a = x + (w / n) * k, b = y + h * 0.12 * r(), c = (w / n) * 0.86; (g.fillStyle = ['#c22a24', '#e6e2d8', '#d9c92e', '#b9447e', '#d6d9dc', '#b3231f'][Math.floor(r() * 6)]), g.fillRect(a, b, c, h * 0.8); (g.fillStyle = 'rgba(20,20,24,.7)'); for (let j = 0; j < 4; j++) g.fillRect(a + c * 0.12, b + h * (0.1 + 0.16 * j), c * (0.4 + 0.35 * r()), h * 0.07); } };
const TAGS = ['#23252b', '#a3282c', '#2b2d33', '#4b3a7a'];

const crown = (g, x, y, s) => { (g.strokeStyle = '#d9b64a'), (g.lineWidth = s * 0.1), g.beginPath(); for (const a of [-0.9, -0.45, 0, 0.45, 0.9]) g.moveTo(x, y), g.quadraticCurveTo(x + a * s * 0.3, y - s * 0.5, x + a * s * 0.7, y - s * (1 - Math.abs(a) * 0.35)); g.stroke(); };
const salon = (g, x, y, w, h) => { (g.fillStyle = '#c9ccca'), g.fillRect(x, y, w, h), (g.fillStyle = '#4a4540'), g.fillRect(x + 4, y + 4, w - 8, h * 0.5), (g.fillStyle = '#d9b98a'); for (let k = 0; k < 3; k++) g.fillRect(x + w * (0.12 + 0.3 * k), y + h * 0.12, w * 0.14, h * 0.05); (g.fillStyle = '#8f9594'), g.fillRect(x + 4, y + h * 0.53, w - 8, h * 0.43); };
function queens(g, w, h) {
  ground(g, w, h, '#17161c'), crown(g, w * 0.36, h * 0.2, h * 0.1), says(g, "Queen's", w * 0.54, h * 0.26, w * 0.62, 'brush', h * 0.17, '#eceaf0', 400);
  salon(g, w * 0.08, h * 0.42, w * 0.66, h * 0.5), (g.fillStyle = '#e9ece9'), g.fillRect(w * 0.14, h * 0.71, w * 0.2, 3), g.fillRect(w * 0.14, h * 0.75, w * 0.26, 3), g.fillRect(w * 0.5, h * 0.72, w * 0.14, h * 0.03);
  (g.fillStyle = '#3c3f48'); for (let k = 0; k < 4; k++) g.fillRect(w * 0.79, h * (0.52 + 0.06 * k), w * 0.15, h * 0.045);
}
function nails(g, w, h) {
  ground(g, w, h, '#17161c'), says(g, 'HAIR', w * 0.17, h * 0.2, w * 0.2, 'slab', h * 0.13, '#eceaf0', 400), crown(g, w * 0.36, h * 0.15, h * 0.07), says(g, "Queen's", w * 0.43, h * 0.21, w * 0.24, 'brush', h * 0.11, '#eceaf0', 400), says(g, 'NAILS', w * 0.76, h * 0.19, w * 0.36, 'slab', h * 0.17, '#eceaf0', 400);
  salon(g, w * 0.03, h * 0.42, w * 0.2, h * 0.52), salon(g, w * 0.29, h * 0.42, w * 0.27, h * 0.5), salon(g, w * 0.62, h * 0.42, w * 0.32, h * 0.5);
}
function silent(g, w, h) {
  slats(g, 0, 0, w, h, '#8b8a87', '#62615f'); const r = dice(7);
  (g.lineWidth = h * 0.045), (g.strokeStyle = '#3e8fb4'); for (let k = 0; k < 9; k++) g.strokeRect(w * (0.03 + 0.105 * k), h * (0.04 + 0.03 * r()), w * 0.06, h * 0.17);
  for (let k = 0; k < 7; k++) { const x = w * (0.02 + 0.09 * k), t = h * (0.32 + 0.05 * r()), z = h * (0.7 + 0.08 * r()), d = w * 0.03 * (r() - 0.3); (g.fillStyle = '#e8e8e6'), g.beginPath(), g.moveTo(x + d, t), g.lineTo(x + w * 0.09 + d, t + 6 * r()), g.lineTo(x + w * 0.075, z), g.lineTo(x, z - 8 * r()), g.fill(), (g.strokeStyle = '#1d1e22'), (g.lineWidth = 4), g.stroke(), g.beginPath(), g.moveTo(x + w * 0.03 + d, t + h * 0.1), g.lineTo(x + w * (0.02 + 0.04 * r()), z - h * 0.09), g.stroke(); }
  for (let k = 0; k < 4; k++) (g.fillStyle = k % 2 ? '#c9682e' : '#77509a'), g.beginPath(), g.ellipse(w * (0.69 + 0.085 * k), h * 0.53, w * 0.05, h * 0.22, 0.3, 0, 7), g.fill(), (g.strokeStyle = '#23202b'), (g.lineWidth = 3), g.stroke();
}
const tags = (back, seed, paper) => (g, w, h) => { ground(g, w, h, back); if (paper) bills(g, seed, w * 0.55, h * 0.25, w * 0.4, h * 0.5, 4); scrawl(g, seed, 0, 0, w, h, 11, TAGS); };
function mural(g, w, h) {
  ground(g, w, h, '#d8c7a4'), scrawl(g, 5, w * 0.1, 0, w * 0.8, h * 0.4, 7, ['#2b2d33']);
  for (let k = 0; k < 4; k++) (g.fillStyle = '#7d55a0'), g.beginPath(), g.ellipse(w * (0.18 + 0.21 * k), h * 0.56, w * 0.11, h * 0.13, 0.4, 0, 7), g.fill(), (g.strokeStyle = '#d07b3a'), (g.lineWidth = 4), g.stroke(), (g.fillStyle = '#d5d4d0'), g.fillRect(w * (0.07 + 0.22 * k), h * 0.72, w * 0.17, h * 0.24), (g.strokeStyle = '#25262b'), g.strokeRect(w * (0.07 + 0.22 * k), h * 0.72, w * 0.17, h * 0.24);
}

const CREAM = 0xdccfb5, SOOT = 0x8d8a85;
const queen = {
  name: 'kypselis-leykados queens', at: AT, seed: 18438, levels: 7, gf: 5, fh: 2.95, back: 1, first: 1, sun: false, paint: 0xd8d2c6, slab: [0.24, 0xe2ded5], flats: { rail: 'bars', iron: 0x4d5563, cloth: 0xc9c4b8, stripes: false }, worn: 0.3,
  ring: [[-10.9, 13.8, 1], [-3.9, 7.9, 1], [-1.7, 10.1, 1], [1.6, 7.4, 1], [21.6, 22.2, 0], [12.6, 32.6, 2], [7.8, 27.3, 2], [6, 30.2, 2], [1.4, 26.6, 0], [-1.7, 23.3, 2], [-3.4, 21.9, 0]],
  frames: { F: { wall: 0 }, C: { wall: 1 }, Q: { wall: 2 }, H: { wall: 3 }, I: { wall: 0, from: [0, -3.1], to: [9.1, -3.1] }, end: { wall: 0, from: [9.1, -3.1], to: [9.1, 0] }, sign: { wall: 0, from: [0.4, 1.05], to: [0.4, 0.02] } },
  storeys: { 0: [[9.1, 'flats']], 1: [[3.1, 'blind']], 2: [[4.2, 'flats']], 3: [[8.3, 'flats'], [16.6, 'flats'], [24.9, 'flats']] },
  plain: [['Q', 0, null, -0.8, 5, 0, CREAM], ['H', 0, null, -0.8, 5, 0, 0xb9ad98], ['I', 0, null, -0.8, 5, 0, CREAM], ['end', 0, null, -0.8, 5, 0, CREAM]],
  panes: [['Q', 0.4, 2.9, 4, 4.85, 0.05, SHOP, SMALL], ['H', 19.6, 24.4, 3.95, 4.85, 0.05, BIG, OFFICE, 3], ['H', 15.2, 18.9, 0.2, 2.7, 0.05, BIG, SMALL, 2], ['H', 7.9, 10.6, 0.2, 2.8, 0.05, BIG, SMALL], ['H', 11.4, 14.6, 0.2, 2.8, 0.05, BIG, SMALL], ['H', 5.2, 7, 0, 2.7, 0.05, DOOR]],
  boxes: [
    ...[[0.05, 0.65], [4.75, 5.35], [8.5, 9.1]].flatMap(([a, z]) => [['F', a, z, 2.3, 4.72, -0.6, 0, CREAM], ['F', a - 0.02, z + 0.02, -0.8, 2.3, -0.62, 0.02, SOOT]]),
    ['F', 0, 9.1, 4.7, 5, -0.35, 0, CREAM], ['F', 0.28, 0.4, 3, 4.4, 0.02, 1.05, 0x17161c],
    ['H', 15, 19.1, 2.8, 3.5, 0, 0.25, 0x4a3328], ['H', 7.6, 14.8, 2.9, 3.5, 0, 0.2, 0x5f4a40], ['H', 14.8, 15, -0.8, 5, 0, 0.15, CREAM], ['H', 19.1, 19.28, -0.8, 5, 0, 0.15, CREAM], ['Q', 3.05, 3.75, 4.2, 4.75, 0, 0.35, 0xd5d5cf],
  ],
  floors: [['F', [[0, 0], [9.1, 0], [9.1, -3.1], [0, -3.1]], 4.98, false, 0xb8b0a2]],
  boards: [['sign', 0.04, 0.99, 3.04, 4.36, 0.03, 'hung', 0.15], ['Q', 0.02, 4.2, 0, 3.95, 0.06, 'queens', 0.12], ['H', 19.3, 24.95, 0, 3.9, 0.06, 'nails', 0.12], ['I', 0.5, 6, 0, 2.95, 0.06, 'silent'], ['end', 0.1, 2.4, 0, 2.7, 0.05, 'mural'], ['H', 0.6, 4.8, 0, 2.8, 0.05, 'roller']],
  pictures: { hung: [110, 150, (g, w, h) => { ground(g, w, h, '#17161c'), crown(g, w / 2, h * 0.34, h * 0.16), says(g, "Queen's", w / 2, h * 0.52, w * 0.86, 'brush', h * 0.26, '#eceaf0', 400); }], queens: [382, 360, queens], nails: [454, 320, nails], silent: [416, 232, silent], mural: [180, 200, mural], roller: [80, 80, (g, w, h) => slats(g, 0, 0, w, h, '#7a756c', '#55514a')] },
  street: [['bollard', 'F', 2.6, 1.6]],
  glows: [['Q', 2.1, 1.2, 3, 2.6, 1.9, 1], ['H', 22, 1.2, 3, 2.6, 1.9, 1]],
};

function bazaar(g, w, h) {
  ground(g, w, h, '#16161a'), (g.fillStyle = '#e2d21f'), g.beginPath(), g.moveTo(0, h * 0.2), g.lineTo(w * 0.5, 0), g.lineTo(0, 0), g.fill(), g.beginPath(), g.moveTo(w, h * 0.86), g.lineTo(w * 0.35, h), g.lineTo(w, h), g.fill();
  for (const [t, y, s, c] of [['GET READY!!!', 0.17, 0.05, '#e2d21f'], ['GRAND', 0.27, 0.12, '#f3f2ec'], ['BAZAAR', 0.39, 0.12, '#f3f2ec'], ['-80', 0.55, 0.2, '#e2d21f'], ['COMING', 0.71, 0.11, '#f3f2ec'], ['SOON!', 0.82, 0.11, '#f3f2ec']]) says(g, t, w / 2, h * y, w * 0.88, 'plain', h * s, c, 800);
}
function sport(g, w, h) {
  ground(g, w, h, '#1b1c20'), (g.fillStyle = '#e2d21f'), g.beginPath(), g.moveTo(w * 0.12, h * 0.18), g.lineTo(w * 0.05, h * 0.58), g.lineTo(w * 0.13, h * 0.58), g.lineTo(w * 0.09, h * 0.86), g.lineTo(w * 0.24, h * 0.42), g.lineTo(w * 0.16, h * 0.42), g.lineTo(w * 0.24, h * 0.18), g.fill();
  says(g, 'SPORTHERO', w * 0.62, h * 0.33, w * 0.68, 'plain', h * 0.3, '#f1f1ee', 800), says(g, 'OUTLET', w * 0.6, h * 0.68, w * 0.62, 'plain', h * 0.42, '#e2d21f', 800);
}
function bolt(g, w, h) { slats(g, 0, 0, w, h, '#a3a4a3', '#7c7d7d'), (g.strokeStyle = '#1b1c20'), (g.lineWidth = 9), g.beginPath(), g.moveTo(w * 0.05, h * 0.8); for (let k = 1; k < 10; k++) g.lineTo(w * 0.1 * k, h * (k % 2 ? 0.25 + 0.03 * k : 0.8)); g.stroke(), (g.strokeStyle = '#d8ca2c'), (g.lineWidth = 3), g.stroke(); }
const golden = (g, w, h) => { ground(g, w, h, '#dcd9c8'), says(g, 'GOLDEN', w * 0.6, h * 0.5, w * 0.3, 'plain', h * 0.6, '#8b8678', 800), says(g, 'GYM', w * 0.82, h * 0.54, w * 0.12, 'plain', h * 0.42, '#6f6b60', 400); };
function gymDoor(g, w, h) { ground(g, w, h, '#121113'), (g.strokeStyle = '#c99d3d'), (g.lineWidth = 3), g.beginPath(), g.arc(w / 2, h * 0.23, h * 0.09, 0, 7), g.moveTo(w * 0.47, h * 0.5), g.lineTo(w / 2, h * 0.33), g.lineTo(w * 0.53, h * 0.5), g.stroke(), says(g, 'GOLDEN', w / 2, h * 0.63, w * 0.7, 'plain', h * 0.16, '#d2a743'), says(g, 'GYM', w / 2, h * 0.78, w * 0.3, 'plain', h * 0.09, '#d2a743'); }

const LIME = 0xd9ccb3, SILL = 0x8f867a, RUST = 0x8e4a3c, STRIP = 0x66686b;
/** One of the narrow windows as high as the ground floor, with the sale poster in its foot. */
const strips = (f, us) => ({ boxes: us.map((u) => [f, u, u + 1.15, -0.8, 4.7, 0, 0.03, STRIP]), panes: us.map((u) => [f, u + 0.14, u + 1.01, 2.75, 4.55, 0.06, SHOP, OFFICE]), boards: us.map((u) => [f, u + 0.1, u + 1.05, 0.3, 2.45, 0.06, 'bazaar']) });
const inside = strips('A', [25, 27.8, 30.7, 33.4]), side = strips('L', [1.6, 6.1, 10.5]);
const gym = {
  name: 'kypselis-leykados gym', at: AT, seed: 8416, levels: 5, gf: 7.95, fh: 2.92, back: 1, first: 1, sun: true, paint: 0xe6e3dc, slab: [0.24, 0xcfc8ba], flats: { rail: 'bars', iron: 0x4a4340, cloth: 0x9a5a45, stripes: false },
  ring: [[62.9, -6.8, 0], [57, 0.5, 2], [49.7, -5.4, 2], [47.1, -2.3, 2], [36.3, -11.2, 2], [23.9, 0.1, 2], [29.5, 3.7, 2], [31.8, 0.1, 2], [35.2, 2.2, 2], [32.5, 6.2, 2], [41.2, 12.5, 0], [35.2, 21.1, 1], [9.8, 3.1, 1], [9.5, -3.4, 1], [36.8, -28.5, 2]],
  frames: { L: { wall: 11 }, P: { wall: 12 }, G: { wall: 13 }, A: { wall: 13, from: [0, -3], to: [35.67, -3] }, B: { wall: 12, from: [1.4, -3], to: [6.5, -3] }, end: { wall: 12, from: [6.5, -3], to: [6.5, 0] }, far: { wall: 13, from: [0, 0], to: [0, -3] } },
  storeys: { 11: [[2.6, 'blind'], [12, 'flats'], [21.5, 'flats'], [31.1, 'flats']], 12: [[6.5, 'blind']], 13: [[11, 'flats'], [22, 'flats'], [32.8, 'flats'], [37, 'blind']] },
  plain: [['L', 0, 16, -0.8, 5, 0, LIME, 0.35], ['L', 16, null, -0.8, 5, 0, 0x8d8a84], ['L', 0, null, 5, 7.95, 0, 0xb3a58e], ['P', 0, null, 5, 7.95, 0, 0xe6e3dc], ['G', 0, 33, 5, 7.95, 0, 0xcbbd9f], ['G', 33, null, 5, 7.95, 0, 0xe6e3dc], ['A', 0, null, -0.8, 5, 0, 0xbcae95, 0.35], ['B', 0, null, -0.8, 5, 0, 0xbcae95, 0.35], ['end', 0, null, -0.8, 5, 0, LIME], ['far', 0, null, -0.8, 5, 0, LIME]],
  panes: [
    ...inside.panes, ...side.panes, ['G', 0.6, 36.3, 6.15, 7.5, 0.04, SHOP, OFFICE, 14], ['P', 0.6, 6, 6.15, 7.5, 0.04, SHOP, OFFICE, 3], ['L', 0.6, 30.6, 6.15, 7.3, 0.04, SHOP, OFFICE, 12],
    ...[0, 1, 2].map((k) => ['P', 1.5, 4.7, 7.97 + 2.92 * k, 10.85 + 2.92 * k, 0.04, WINDOW, 0, 1, k + 1]),
    ['A', 12.2, 16.8, 0.3, 3.6, 0.05, BIG, SMALL, 2], ['A', 21.2, 23.4, 0, 2.2, 0.05, DOOR], ['A', 21.2, 23.4, 3.95, 4.7, 0.05, SHOP, OFFICE], ['A', 6.2, 11.2, 0.3, 3.6, 0.05, BIG, SMALL, 2], ['A', 0.6, 5.2, 0.3, 3.6, 0.05, BIG, SMALL, 2],
    ['L', 16.6, 26, 3.25, 4.85, 0.05, BIG, OFFICE, 4], ['L', 27.1, 30.8, 1.9, 4.85, 0.05, BIG, OFFICE, 3],
  ],
  boxes: [
    ...inside.boxes, ...side.boxes, ...[0.1, 5.3, 11.5, 17.7, 23.9, 30.1, 36.35].map((u) => ['G', u, u + 0.62, -0.8, 4.55, -0.62, 0, 0xe2d8c5]), ['P', 5.88, 6.48, -0.8, 4.55, -0.6, 0, 0xe2d8c5],
    ['G', 0, 37.07, 4.5, 5, -0.4, 0, 0xa39a8b], ['P', 0, 6.5, 4.5, 5, -0.4, 0, 0xe2d8c5], ['G', 0, 37.07, 5, 5.22, 0, 0.6, SILL], ['P', 0, 6.5, 5.02, 5.75, 0, 0.5, RUST], ['L', 0, 31.13, 5.03, 5.7, 0, 0.5, 0x6d5148],
    ['G', 9, 36.6, 5.24, 5.98, 0.1, 0.5, 0xdcd9c8], ['A', 17.4, 17.7, -0.8, 5, 0, 0.1, STRIP], ['A', 18.1, 20.7, 2.4, 2.8, 0, 0.1, 0xb9b6ae], ['L', 13.4, 15.7, 2.7, 4.8, 0, 0.05, 0x8b8a88],
  ],
  floors: [['G', [[0, 0], [37.07, 0], [35.67, -3], [0, -3]], 4.98, false, 0xb5ab99], ['P', [[0, 0], [6.5, 0], [6.5, -3], [1.4, -3]], 4.97, false, 0xb5ab99]],
  cloths: [['L', 16.2, 26.4, 3.2, 1.1, 1, 0x7f6a58], ['G', 12, 21.4, 13.5, 1.8, 1, 0x9c5a45], ['G', 22.6, 32.2, 10.6, 1.8, 0.9, 0xa8705a], ['G', 1, 10.4, 10.6, 1.8, 0.9, 0x95543f]],
  boards: [
    ...inside.boards, ...side.boards, ['B', 2, 5, 2.7, 3.85, 0.1, 'sport', 0.2], ['B', 2, 5, 0, 2.65, 0.06, 'bolt'], ['B', 0.1, 1.9, 0, 1.9, 0.05, 'tags'],
    ['G', 14.6, 21.6, 5.26, 5.96, 0.52, 'golden'], ['G', 23.4, 29.4, 5.26, 5.96, 0.52, 'spa'], ['G', 29.5, 36.4, 5.26, 5.96, 0.52, 'golden'], ['A', 21.1, 23.5, 2.2, 3.9, 0.1, 'gymDoor', 0.1],
    ['A', 26.2, 27.75, 0.1, 1.9, 0.05, 'tags'], ['A', 29, 30.65, 0.1, 1.9, 0.05, 'papers'], ['A', 31.9, 33.35, 0.1, 1.9, 0.05, 'tags'], ['A', 18.1, 20.7, 0, 2.3, 0.05, 'papers'],
    ['L', 2.9, 6, 0.1, 2, 0.05, 'papers'], ['L', 7.4, 10.4, 0.1, 2, 0.05, 'tags'], ['L', 11.8, 13.3, 0.1, 2, 0.05, 'papers'], ['L', 13.4, 15.7, 0, 2.65, 0.05, 'dark'], ['L', 16.6, 26, 0, 2.6, 0.05, 'dark'], ['L', 27.1, 30.8, 0, 1.85, 0.05, 'papers'],
    ['L', 16.3, 26.3, 2.3, 3.1, 0, 'bebe', 0, 'cloth'],
  ],
  pictures: {
    bazaar: [100, 226, bazaar], sport: [330, 126, sport], bolt: [250, 220, bolt], tags: [200, 180, tags('#d3c6ad', 11, false)], papers: [240, 170, tags('#d3c6ad', 23, true)], golden: [560, 56, golden], spa: plate(480, 56, '#dcd9c8', [['SPA • ΑΙΣΘΗΤΙΚΗ', 0.53, 'plain', 38, '#26272b']]), gymDoor: [200, 142, gymDoor],
    dark: [90, 60, (g, w, h) => slats(g, 0, 0, w, h, '#3b3735', '#26231f', 5)], bebe: plate(640, 52, '#7f6a58', [['BEBE            ΠΑΙΔΙΚΑ', 0.52, 'plain', 32, '#4a3b31']]),
  },
  street: [['scooter', 'G', 27.4, 0.7], ['scooter', 'G', 33.4, 0.7], ['scooter', 'G', 20.6, 0.7]],
  glows: [['A', 14.5, 1.4, 3.4, 2.6, 2, 0.7]],
};

const TEAL = '#2f5f62';
function bar(g, w, h) {
  ground(g, w, h, '#1b2022'); const r = dice(9);
  for (let k = 0; k < 16; k++) (g.fillStyle = ['#4a3a2c', '#5b4a38', '#2f3b3c'][k % 3]), g.fillRect(w * r(), h * (0.35 + 0.25 * r()), 16, 14);
  for (const x of [0.42, 0.52, 0.6, 0.8]) (g.fillStyle = '#f3c77c'), g.beginPath(), g.arc(w * x, h * (0.17 + 0.05 * r()), 8, 0, 7), g.fill();
  (g.fillStyle = TEAL), g.fillRect(0, 0, w, 8), g.fillRect(0, h * 0.36, w, 5); for (const x of [0, 0.35, 0.62, 0.985]) g.fillRect(w * x, 0, 7, h); g.fillRect(0, h * 0.64, w, h * 0.36);
  (g.fillStyle = '#b98a4e'), g.fillRect(0, h * 0.6, w, h * 0.045), (g.strokeStyle = '#a9d6c6'), (g.lineWidth = 4);
  for (const x of [0.06, 0.2, 0.42, 0.57, 0.7, 0.87]) { const a = w * x, b = w * 0.07; g.strokeRect(a, h * 0.5, b, h * 0.18), (g.fillStyle = '#a9d6c6'), g.fillRect(a - 2, h * 0.68, b + 4, 6), g.beginPath(), g.moveTo(a, h * 0.7), g.lineTo(a - 5, h), g.moveTo(a + b, h * 0.7), g.lineTo(a + b + 5, h), g.moveTo(a - 3, h * 0.88), g.lineTo(a + b + 3, h * 0.88), g.stroke(); }
}
function kypselaki(g, w, h) { ground(g, w, h, '#e3cb9c'), says(g, 'kypselaki', w * 0.52, h * 0.64, w * 0.42, 'brush', h * 0.42, '#3f7468', 700), (g.strokeStyle = '#5f8a80'), (g.lineWidth = 2), g.beginPath(), g.moveTo(w * 0.38, h * 0.38), g.quadraticCurveTo(w * 0.46, h * 0.28, w * 0.53, h * 0.36), g.stroke(), g.beginPath(), g.ellipse(w * 0.56, h * 0.29, 11, 7, -0.5, 0, 7), g.stroke(); }
function shelves(g, w, h) {
  ground(g, w, h, '#d9d5cb'); const r = dice(31);
  for (const [a, b] of [[0.01, 0.17], [0.21, 0.42], [0.44, 0.7], [0.73, 0.99]]) { (g.fillStyle = '#3a2f2a'), g.fillRect(w * a, h * 0.05, w * (b - a), h * 0.8); for (let y = 0; y < 5; y++) for (let x = w * a + 4; x < w * b - 9; x += 10) (g.fillStyle = ['#b5382e', '#d9b13b', '#e9e4d6', '#4f8a5c', '#3f6fa0', '#c9713a'][Math.floor(r() * 6)]), g.fillRect(x, h * (0.09 + 0.155 * y), 8, h * 0.1); }
}
function press(g, w, h) { ground(g, w, h, '#b3221f'); (g.fillStyle = '#2a2523'), g.fillRect(w * 0.06, h * 0.08, w * 0.5, h * 0.72), g.fillRect(w * 0.66, h * 0.08, w * 0.26, h * 0.9); const r = dice(3); for (let k = 0; k < 24; k++) (g.fillStyle = ['#d9d4c6', '#8fa8ba', '#c7b04a', '#c46a5a'][k % 4]), g.fillRect(w * (0.08 + 0.115 * (k % 4)), h * (0.1 + 0.115 * Math.floor(k / 4)), w * 0.09, h * 0.085 + 3 * r()); (g.fillStyle = '#c9251f'), g.fillRect(w * 0.3, h * 0.05, 7, h * 0.76); }
const lattice = (g, w, h) => { ground(g, w, h, '#2b2a28'), (g.strokeStyle = '#a7a49b'), (g.lineWidth = 2), g.beginPath(); for (let x = -h; x < w + h; x += 15) g.moveTo(x, 0), g.lineTo(x + h, h), g.moveTo(x, 0), g.lineTo(x - h, h); g.stroke(); };

const YOLK = 0xe3cda4, SLATE = 0x7d8088;
const cafe = {
  name: 'kypselis-leykados cafe', at: AT, seed: 19271, levels: 5, gf: 4.3, fh: 3.05, back: 1, first: 1, sun: true, paint: YOLK, slab: [0.22, 0xd9d4ca], flats: { rail: 'bars', iron: 0xb9b8b3, cloth: 0xe6e1d5, stripes: false },
  ring: [[3.1, -33.5, 1], [-2.1, -12.7, 1], [-17.4, -15.9, 0], [-12.9, -37, 2], [-10.3, -36.3, 0]],
  frames: { E: { wall: 0 }, S: { wall: 1 } },
  storeys: { 0: [[2.4, 'blind'], [8.6, 'flats'], [15, 'flats'], [21.4, 'flats']], 1: [[9.4, 'flats'], [15.6, 'blind']] },
  plain: [['S', 0, 9, -0.8, 4.3, 0, 0x9a9aa0], ['S', 9, null, -0.8, 4.3, 0, SLATE], ['E', 0, 6.4, -0.8, 4.3, 0, 0xe0dacb], ['E', 6.4, 16.8, -0.8, 4.3, 0, 0xa39c90], ['E', 16.8, null, -0.8, 4.3, 0, 0xcfcac0]],
  panes: [
    ...[0, 1, 2].map((k) => ['S', 12.5, 14.8, 4.32 + 3.05 * k, 7.33 + 3.05 * k, 0.04, WINDOW, 0, 1, k + 1]), ['S', 6.2, 7.2, 0, 2.6, 0.05, SHOP, MARKET],
    ['E', 0.5, 5.9, 0.1, 2.9, 0.05, BIG, CAFE, 3], ['E', 7, 8.5, 0, 2.7, 0.05, DOOR], ['E', 9, 11.1, 0.1, 2.6, 0.05, SHOP, SMALL], ['E', 17.3, 19.2, 0.9, 2.5, 0.05, SHOP, OFFICE], ['E', 19.8, 21, 0, 2.6, 0.05, DOOR],
  ],
  boxes: [['S', 0, 9.4, 3.95, 4.2, 0, 0.5, 0xbab7b2], ['S', 9.4, 15.6, 4.1, 4.3, 0, 0.12, 0xd9d4ca], ['S', 8.95, 9.25, -0.8, 3.9, 0, 0.1, SLATE], ['S', 14.75, 15.55, -0.8, 4.1, 0, 0.1, 0x8a8d96], ['E', 0, 0.45, -0.8, 4.1, 0, 0.1, 0x8a8d96], ['E', 6.45, 6.9, -0.8, 4.2, 0, 0.12, 0x8b867d], ['E', 0, 21.4, 4.08, 4.3, 0, 0.14, 0xd9d4ca], ['E', 16.6, 16.85, -0.8, 4.05, 0, 0.12, 0xb9b3a7], ['E', 13.4, 15.2, 4.5, 5.4, 1.32, 1.38, 0xe4e4e0]],
  cloths: [['S', 1.3, 6.4, 3.7, 1.5, 0.9, 0xeeeae0], ['S', 9.2, 14.9, 4, 1.6, 1.15, 0xe3cb9c], ['E', 0.3, 5.9, 4, 1.2, 0.9, 0xe3cb9c], ['E', 8.9, 11.2, 3.9, 1.2, 1, 0x3f86b8], ['E', 11.4, 14.8, 3.3, 1.3, 0.5, 0xd8ccb2]],
  boards: [['S', 9.35, 14.7, 0, 2.85, 0.06, 'bar', 0.25], ['S', 9.3, 14.8, 2.95, 3.9, 0, 'kypselaki', 0, 'cloth'], ['S', 1.5, 6, 0.15, 2.8, 0.06, 'shelves', 0.2], ['S', 7.4, 8.85, 0, 3.4, 0.06, 'blue'], ['S', 0.1, 1.35, 1.9, 3.1, 0.06, 'mini'], ['S', 0.2, 1.2, 0, 1.75, 0.06, 'blue'], ['S', 14.1, 14.7, 4.4, 4.8, 0.05, 'plaque'],
    ['E', 11.3, 13.8, 0, 2.75, 0.06, 'press', 0.12], ['E', 14, 16.4, 0, 2.7, 0.06, 'lattice'], ['E', 9, 11.1, 3, 3.8, 0, 'keys', 0, 'cloth']],
  pictures: { bar: [440, 234, bar], kypselaki: [440, 120, kypselaki], shelves: [360, 212, shelves], blue: [90, 170, (g, w, h) => slats(g, 0, 0, w, h, '#3d4a5b', '#28323f', 8)], plaque: [60, 40, (g, w, h) => { ground(g, w, h, '#24509a'), (g.fillStyle = '#dfe6f2'), g.fillRect(8, 9, 44, 5), g.fillRect(12, 20, 36, 7); }], press: [220, 242, press], lattice: [160, 180, lattice],
    mini: plate(130, 125, '#d9d9d6', [['Mini Market', 0.18, 'plain', 18, '#a5423c'], ['Ελληνικά', 0.36, 'plain', 14, '#a5423c'], ['Βουλγαρικά', 0.51, 'plain', 14, '#a5423c'], ['Ρωσικά', 0.66, 'plain', 14, '#a5423c'], ['Πολωνικά', 0.81, 'plain', 14, '#a5423c']]), keys: plate(230, 100, '#3f86b8', [['ΚΛΕΙΔΑΡΙΕΣ', 0.4, 'plain', 36, '#eaf2f7']]) },
  rounds: [[2.7, 2.7, 1.5], [5.1, 1.7, 1.25], [2.2, 5.3, 1.3]].flatMap(([u, o, r]) => [['E', u, o, 0.04, -0.4, 2.4, 0xd9d2c2], ['E', u, o, r, 2.2, 2.36, 0xf1ecdf], ['E', u, o, r * 0.68, 2.36, 2.5, 0xf1ecdf], ['E', u, o, r * 0.34, 2.5, 2.64, 0xf1ecdf]]),
  // The big trees of the terrace keep their leaves in the February photos, and a mulberry stands bare in the game's winter: hence large orange trees.
  street: [['clear', 'E', 4, 4, 4, 'tree'], ['clear', 'S', 5.7, 2.2, 2, 'tree'], ['orange', 'E', 0.6, 3.6, 1.8], ['orange', 'E', 5, 3.7, 1.9], ['orange', 'E', 6.7, 1.6, 1.4], ['orange', 'E', 12.2, 1.6, 0.9], ['orange', 'S', 5.7, 2.2, 1.15], ['planter', 'E', 1.8, 6.9], ['planter', 'E', 3.6, 6.9], ['bollard', 'E', 7.9, 3.4], ['bollard', 'E', 9.4, 3.4], ['bollard', 'E', 10.8, 3.4]],
  glows: [['S', 12, 1.3, 3.4, 2.8, 2, 1.4], ['E', 3, 1.5, 3.4, 3, 2, 1.2], ['S', 3.8, 1.2, 3, 2.4, 1.9, 1]],
};

function walled(g, w, h) { ground(g, w, h, '#a5a39e'), (g.fillStyle = '#2f86b4'), g.beginPath(), g.arc(w * 0.12, h * 0.5, h * 0.4, 0, 7), g.fill(), (g.fillStyle = '#a9d0d4'), g.fillRect(w * 0.45, h * 0.55, w * 0.5, h * 0.36), bills(g, 41, w * 0.04, h * 0.05, w * 0.92, h * 0.42, 6), scrawl(g, 8, 0, h * 0.4, w, h * 0.55, 8, ['#1c1d22']); }
const GRANITE = 0x33302f;
const granite = {
  name: 'kypselis-leykados granite', at: AT, seed: 19269, levels: 6, gf: 4.6, fh: 3, back: 1, first: 1, sun: true, paint: 0xe0dcd0, slab: [0.24, 0xe2ddd2], flats: { rail: 'bars', iron: 0xcdc8bd, cloth: 0xe3dfd4, stripes: false },
  ring: [[-17.4, -15.9, 1], [-29.7, -18.5, 0], [-27.7, -28.3, 2], [-26.2, -28, 2], [-25.6, -30.8, 2], [-26.8, -31, 0], [-24, -44.4, 2], [-19.4, -43.4, 2], [-20.5, -38.6, 2], [-12.9, -37, 0]],
  frames: { S: { wall: 0 } }, storeys: { 0: [[10.9, 'flats'], [12.55, 'blind']] },
  plain: [['S', 0, null, -0.8, 4.6, 0, GRANITE]],
  panes: [['S', 4.5, 7, 0, 2.6, 0.05, DOOR, 0, 2], ['S', 4.5, 7, 2.65, 4.3, 0.05, SHOP, OFFICE, 2], ['S', 7.6, 8.9, 0, 2.4, 0.05, SHOP, SMALL], ['S', 9, 11.8, 0.35, 2.75, 0.05, BIG, MARKET, 2], ['S', 0.2, 2.8, 2.7, 4.3, 0.05, BIG, OFFICE]],
  boxes: [['S', 7.6, 8.9, 2.4, 3, 0, 0.08, 0xd6a51f], ['S', 6.6, 7.5, 3.35, 4, 0, 0.45, 0xcfcabd], ['S', 7.6, 11.8, 3.05, 3.5, 0, 0.1, 0xa8402a], ['S', 7.7, 11.8, 3.6, 4.4, 0, 0.06, 0x44413f], ['S', 12.25, 12.5, -0.8, 4.6, 0, 0.14, 0xc4c1ba], ['S', 11.95, 12.05, 3.55, 4.4, 0.1, 1.2, 0xa63a30], ['S', 0, 12.55, 4.4, 4.6, 0, 0.1, 0x9b7f6c]],
  cloths: [['S', 6.3, 12, 3.55, 1.5, 0.65, 0x3c5a4c], ['S', 1, 9.8, 13.4, 1.7, 1.1, 0x9a9184]],
  boards: [['S', 0.1, 2.9, 0, 2.4, 0.06, 'walled']], pictures: { walled: [250, 200, walled] },
  street: [['clear', 'S', 6, 3, 2, 'tree'], ['orange', 'S', 5.4, 3, 1.8]],
  glows: [['S', 10, 1.2, 3, 2.4, 1.9, 1]],
};

const PINK = 0xc9a49a, ASH = 0xc9c5bb;
const garden = {
  name: 'kypselis-leykados garden', at: AT, seed: 18439, levels: 5, gf: 3.4, fh: 3.2, back: 1, first: 1, sun: true, paint: ASH, slab: [0.22, 0xd2cec4], flats: { rail: 'bars', iron: 0xa9aaa5, cloth: 0xcfcbbf, stripes: false }, worn: 0.35,
  ring: [[-21.4, 25.4, 1], [-10.2, 14.4, 0], [-3.4, 21.9, 0], [1.4, 26.6, 2], [2.6, 29.8, 2], [0.4, 33.8, 2], [-8.2, 37.9, 0], [-13.6, 32.6, 0]],
  frames: { K: { wall: 0 }, I: { wall: 0, from: [0, -1.5], to: [15.67, -1.5] }, l: { wall: 0, from: [0, 0], to: [0, -1.5] }, r: { wall: 0, from: [15.67, -1.5], to: [15.67, 0] } },
  storeys: { 0: [[0.4, 'blind'], [2.8, 'flats', { rail: 'wall', iron: 0xc9c5bb }], [9.2, 'flats'], [15.67, 'flats']] },
  plain: [['I', 0, null, -0.8, 3.4, 0, PINK, 0.4], ['l', 0, null, -0.8, 3.4, 0, ASH], ['r', 0, null, -0.8, 3.4, 0, ASH]],
  panes: [['I', 7.1, 8.4, 0, 2.5, 0.05, DOOR], ...[2.2, 3.8, 9.4, 11.6].map((u) => ['I', u, u + 1.1, 1.1, 2.5, 0.04, WINDOW, 0, 1, 1])],
  boxes: [['K', 0, 6.6, -0.8, 0.7, -0.2, 0, 0xb5b1a8], ['K', 8.6, 15.6, -0.8, 0.7, -0.2, 0, 0xb5b1a8], ['K', 0, 0.4, 0.7, 3.4, -0.4, 0, ASH], ['K', 6.62, 6.95, -0.8, 3.4, -0.3, 0, ASH], ['K', 15.2, 15.6, 0.7, 3.4, -0.4, 0, ASH]],
  floors: [['K', [[0, 0], [15.67, 0], [15.67, -1.5], [0, -1.5]], 3.38, false, 0xa9a59b]],
  rails: [['K', 0.45, 6.6, -0.1, 0.7, 0.6, 'bars', 0xb9b8b2], ['K', 8.6, 15.15, -0.1, 0.7, 0.6, 'bars', 0xb9b8b2]],
  pictures: {},
  boards: [],
  glows: [],
  hedges: [['I', 2, 5.6, 0.7, 1.5]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '18_17': { 18438: queen, 8416: gym, 19271: cafe, 19269: granite, 18439: garden } };
