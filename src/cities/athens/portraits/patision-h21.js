// Πατησίων, the petrol company's parking pavilion before the open-deck car park. Measured on Mapillary 587252589740349, 811379816910338 and 1390539424802086 (July 2022), and on 256379493357105, 444784260757001 and 3075669992697856 (February 2022) for the side street.
// The map gives this ring five storeys, but the photos show one: the tall car park is the next house, 23122, which begins behind it.
import { BIG, CAFE, DOOR, SHOP, SMALL, ground, says } from './draw.js';

const AT = [39, -3830];
const BLUE = '#1d5fae', BRICK = 0x98302f, CREAM = 0xdbd3c2;

const logo = (g, x, y, s, col, arrow) => {
  says(g, 'ελίν', x, y - s * 0.2, s * 2.2, 'plain', s * 0.8, col, 800);
  (g.fillStyle = arrow), g.beginPath(), g.moveTo(x - s * 0.75, y + s * 0.18), g.lineTo(x + s * 0.95, y + s * 0.12), g.lineTo(x + s * 0.35, y + s * 0.72), g.lineTo(x + s * 0.2, y + s * 0.36), g.fill();
};
const parking = (car) => (g, w, h) => {
  ground(g, w, h, BLUE), logo(g, w * (car ? 0.15 : 0.2), h * 0.48, h * 0.52, '#f4f7fa', '#dfeaf4');
  says(g, 'Parking', w * (car ? 0.5 : 0.66), h * 0.52, w * 0.56, 'plain', h * 0.56, '#f4f7fa');
  if (!car) return;
  (g.fillStyle = '#f4f7fa'), g.fillRect(w * 0.79, h * 0.5, w * 0.15, h * 0.22), g.fillRect(w * 0.81, h * 0.33, w * 0.1, h * 0.2), g.fillRect(w * 0.84, h * 0.18, w * 0.11, h * 0.08);
  (g.fillStyle = BLUE), g.fillRect(w * 0.825, h * 0.38, w * 0.07, h * 0.12);
  for (const x of [0.82, 0.91]) (g.fillStyle = '#f4f7fa'), g.beginPath(), g.arc(w * x, h * 0.74, h * 0.09, 0, 7), g.fill();
};
const big = (g, w, h) => { ground(g, w, h, '#e4e5e3'), (g.strokeStyle = '#2f64a6'), (g.lineWidth = 7), g.strokeRect(3, 3, w - 6, h - 6), logo(g, w / 2, h * 0.48, h * 0.55, '#1f3f78', '#2f6db4'); };
const letterP = (g, w, h) => { ground(g, w, h, '#eceef0'), (g.strokeStyle = '#34459a'), (g.lineWidth = w * 0.05), g.beginPath(), g.moveTo(w * 0.08, h * 0.26), g.lineTo(w / 2, h * 0.07), g.lineTo(w * 0.92, h * 0.26), g.stroke(), says(g, 'P', w / 2, h * 0.62, w, 'plain', h * 0.72, '#34459a', 800); };
const totem = (g, w, h) => {
  ground(g, w, h, '#1c67b8'), logo(g, w / 2, h * 0.13, w * 0.42, '#f4f7fa', '#dfeaf4');
  for (const [y, price] of [[0.25, '1.793'], [0.42, '1.920']]) (g.fillStyle = '#35b558'), g.fillRect(w * 0.06, h * y, w * 0.88, h * 0.045), (g.fillStyle = '#17478a'), g.fillRect(w * 0.06, h * (y + 0.05), w * 0.88, h * 0.105), says(g, price, w / 2, h * (y + 0.105), w * 0.82, 'plain', h * 0.09, '#f4f7fa');
  says(g, '24 ώρες', w / 2, h * 0.66, w * 0.8, 'plain', h * 0.05, '#f4f7fa'), says(g, 'Ανοικτό', w / 2, h * 0.73, w * 0.8, 'plain', h * 0.05, '#f4f7fa');
  (g.fillStyle = '#e2552d'), g.beginPath(), g.moveTo(w * 0.36, h * 0.79), g.lineTo(w * 0.68, h * 0.82), g.lineTo(w * 0.36, h * 0.85), g.fill();
};
const agfa = (words) => (g, w, h) => {
  ground(g, w, h, '#ddd8d0'), (g.fillStyle = '#c2322d'), g.fillRect(0, h * 0.62, w, h * 0.12), g.fillRect(0, h * 0.82, w, h * 0.18);
  for (const [text, x] of words) says(g, text, w * x, h * 0.34, w * 0.3, 'plain', h * 0.46, '#b52c2a', 800);
};
const courses = (g, x, y, w, h) => { (g.fillStyle = '#98302f'), g.fillRect(x, y, w, h), (g.fillStyle = 'rgba(60,12,14,.45)'); for (let k = 0, q = y; q < y + h; q += 9, k++) { g.fillRect(x, q, w, 1.5); for (let p = x + (k % 2) * 11; p < x + w; p += 22) g.fillRect(p, q, 1.5, 9); } };
const scribble = (g, x, y, wide, s, col) => { (g.strokeStyle = col), (g.lineWidth = 2.5), g.beginPath(), g.moveTo(x, y); for (let k = 1; k < wide / s; k++) g.quadraticCurveTo(x + (k - 0.2) * s, y + (k % 2 ? -s : s), x + k * s, y + ((k * 7) % 5 - 2) * s * 0.2); g.stroke(); };
const brick = (g, w, h) => { courses(g, 0, 0, w, h), scribble(g, w * 0.06, h * 0.4, w * 0.2, 13, 'rgba(235,215,210,.7)'); };
const pier = (g, w, h) => { courses(g, 0, 0, w, h); for (let k = 0; k < 6; k++) scribble(g, w * 0.25, h * (0.12 + 0.13 * k), w * 0.6, 11, 'rgba(240,228,224,.8)'); };
const bike = (g, x, y, s, col) => {
  for (const d of [-0.75, 0.75]) (g.strokeStyle = '#0b0c0d'), (g.lineWidth = s * 0.13), g.beginPath(), g.arc(x + d * s, y, s * 0.33, 0, 7), g.stroke();
  (g.fillStyle = '#3b3e41'), g.fillRect(x - s * 0.4, y - s * 0.3, s * 0.75, s * 0.35);
  (g.fillStyle = col), g.beginPath(), g.moveTo(x - s * 1.05, y - s * 0.75), g.lineTo(x - s * 0.2, y - s * 0.55), g.lineTo(x + s * 0.2, y - s * 0.85), g.lineTo(x + s * 0.7, y - s * 0.7), g.lineTo(x + s * 0.9, y - s * 0.4), g.lineTo(x + s * 0.3, y - s * 0.15), g.lineTo(x - s * 0.35, y - s * 0.35), g.fill();
  (g.strokeStyle = '#8d9194'), (g.lineWidth = s * 0.06), g.beginPath(), g.moveTo(x + s * 0.75, y), g.lineTo(x + s * 0.4, y - s * 1.1), g.stroke();
};
const showroom = (g, w, h) => {
  const f = g.createLinearGradient(0, 0, 0, h); f.addColorStop(0, '#59605e'), f.addColorStop(1, '#23282a'), (g.fillStyle = f), g.fillRect(0, 0, w, h);
  bike(g, w * 0.2, h * 0.8, h * 0.32, '#b3262c'), bike(g, w * 0.55, h * 0.8, h * 0.27, '#c9c9c4'), bike(g, w * 0.84, h * 0.8, h * 0.27, '#56b83a');
  (g.fillStyle = 'rgba(215,225,222,.1)'), g.beginPath(), g.moveTo(w * 0.3, h), g.lineTo(w * 0.42, 0), g.lineTo(w * 0.56, 0), g.lineTo(w * 0.44, h), g.fill();
  (g.strokeStyle = '#c4c4be'), (g.lineWidth = 6), g.strokeRect(2, 2, w - 4, h - 4);
};

const pavilion = {
  name: 'patision-h21 parking', at: AT, seed: 23123, levels: 1, gf: 5.2, fh: 3, back: 0, first: 1, paint: CREAM, slab: [0.2, CREAM],
  ring: [[12, -3.8, 0], [11.2, 7.4, 1], [4.5, 6.9, 1], [4.6, 3.9, 1], [0, 3.7, 1], [0.5, -4.1, 0]],
  // The canopy stands open to both streets, so the shop front under it needs frames of its own.
  frames: { S: { wall: 1 }, R: { wall: 2 }, C: { wall: 3 }, W: { wall: 4 }, A: { wall: 4, from: [0, -4.55], to: [7.75, -4.55] }, end: { wall: 4, from: [0, 0], to: [0, -4.55] }, T: { wall: 4, from: [7.99, -11.3], to: [10.6, -11.27] } },
  // Without an entry here the game puts its own brick house into the open canopy.
  storeys: { 1: [[6.72, 'blind']], 2: [[2.98, 'blind']], 3: [[4.61, 'blind']], 4: [[7.75, 'blind']] },
  plain: [['S', 0, null, -0.8, 4.05, 0, BRICK], ['S', 0, null, 4.05, 5.2, 0, CREAM], ['R', 0, null, -0.8, 4.05, 0, BRICK], ['R', 0, null, 4.05, 5.2, 0, CREAM, 0.3],
    ['A', 0, 0.8, -0.8, 5.2, 0, 0x57504c], ['A', 0.8, null, -0.8, 5.2, 0, 0x7c2628], ['end', 0, null, -0.8, 5.2, 0, 0x8a837b]],
  panes: [['A', 0.08, 0.74, 0, 2.5, 0.04, BIG, CAFE], ['A', 0.9, 1.7, 0, 2.35, 0.04, DOOR],
    ['A', 2.3, 6.3, 0.15, 1.7, 0.04, SHOP, SMALL, 2], ['A', 6.7, 7.7, 0.15, 1.7, 0.04, SHOP, SMALL], ['R', 0.05, 2.45, 0.15, 1.7, 0.04, SHOP, SMALL, 2],
    ['A', 2.3, 6.3, 2.8, 3.85, 0.04, BIG, SMALL, 2], ['A', 6.7, 7.7, 2.8, 3.85, 0.04, BIG, SMALL], ['R', 0.05, 2.45, 2.8, 3.85, 0.04, BIG, SMALL]],
  boxes: [['W', 0, 7.8, 4, 5.2, -0.3, 0, CREAM], ['C', 0.02, 4.6, 4, 5.19, -0.3, 0, CREAM],
    ['C', 0, 0.98, -0.4, 3.45, -0.3, 0.06, 0x1c67b8], ['C', 1.02, 1.1, -0.4, 4, -0.12, -0.04, 0xd5d5d0],
    ['S', -0.1, 6.7, -0.8, 1.25, 0, 0.95, BRICK]],
  floors: [['W', [[0, 0], [7.75, 0], [7.75, -4.6], [0, -4.6]], 4.02, false, 0x9a9287]],
  cloths: [['W', 2.4, 7.6, 4.05, 0.7, 0.75, 0xaeb0ad], ['C', 1.2, 4.5, 4.05, 1.5, 1.35, 0xe3e2dc]],
  hedges: [['S', 0.2, 6.4, 0.45, 1.65], ['S', 2.7, 4, 0.45, 2.4]],
  boards: [['W', 3.5, 7.5, 4.22, 5.12, 0.06, 'car', 0.6], ['C', 1.35, 4.5, 4.22, 5.12, 0.06, 'sign', 0.6], ['C', 0.05, 1.2, 4.15, 5.55, 0.07, 'P', 0.4], ['C', 0.02, 0.96, 0, 3.42, 0.09, 'totem', 0.5],
    ['A', 2.3, 7.7, 2.05, 2.65, 0.06, 'agfa'], ['R', 0.05, 2.5, 2.05, 2.65, 0.06, 'agfa2'], ['T', 0, 2.6, 5.35, 7, 0.06, 'big', 0.3],
    ['S', 0.45, 5.9, 1.3, 4, 0.05, 'showroom', 0.12], ['S', -0.08, 6.68, 0, 1.24, 0.98, 'brick'], ['R', 2.5, 2.96, 0, 4.03, 0.05, 'pier']],
  pictures: { car: [440, 99, parking(true)], sign: [346, 99, parking(false)], P: [115, 140, letterP], totem: [113, 410, totem], agfa: [540, 60, agfa([['AGFA ◆ FILM', 0.62], ['AGFA FOTO', 0.88]])], agfa2: [245, 60, agfa([['AGFA', 0.72]])], big: [208, 132, big], showroom: [545, 270, showroom], brick: [540, 99, brick], pier: [46, 403, pier] },
  glows: [['A', 4.5, 1.4, 3.4, 2.6, 2.4, 1]],
  street: [['clear', 'W', 1.5, 3, 2.2, 'stuff'], ['clear', 'W', 5, 3, 2.2, 'stuff'], ['clear', 'W', 8, 3, 1.8, 'stuff'],
    ...[1.2, 2.65, 4, 5.5, 6.9, 8.4].map((u) => ['bollard', 'W', u, 3.3]), ['bush', 'W', 0.5, 0.4, 1.2], ['scooter', 'W', 6.2, 0.7, 70]],
};

/** By piece of the map, and there by the number the map has for the house. */
export const PORTRAITS = { '18_11': { 23123: pavilion } };
